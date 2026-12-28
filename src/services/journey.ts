// src/services/journey.ts
import { OwnedGame } from '@/types/steam';
import { getPlayerAchievements } from '@/lib/steam-api';

export interface JourneyResult {
  goldenEra: {
    month: number;
    year: number;
    unlockCount: number;
    label: string;
  } | null;
  firstSteps: {
    date: Date;
    gameName: string;
    achievementName: string;
  } | null;
  dormancyPeriods: Array<{
    start: Date;
    end: Date;
    days: number;
  }>;
  currentReality: {
    recentGames: Array<{
      name: string;
      playtime2Weeks: number;
      playtimeForever: number;
      contrast: string;
    }>;
    overallContrast: string;
  };
  status: 'analyzed' | 'no_data';
}

const SIX_MONTHS_IN_DAYS = 180;

export async function analyzeJourney(
  steamId: string,
  games: OwnedGame[],
  recentGames: Array<{ appid: number; name: string; playtime_2weeks: number; playtime_forever: number }>
): Promise<JourneyResult> {
  // 1. Fetch achievements for top 10 games (broader timeline than Phase 2)
  const targetGames = games
    .filter((game) => game.has_community_visible_stats === true)
    .sort((a, b) => b.playtime_forever - a.playtime_forever)
    .slice(0, 10);

  if (targetGames.length === 0) {
    return {
      goldenEra: null,
      firstSteps: null,
      dormancyPeriods: [],
      currentReality: {
        recentGames: [],
        overallContrast: 'No achievement data available to build a timeline.',
      },
      status: 'no_data',
    };
  }

  // 2. Fetch all achievements with timestamps in parallel
  const achievementPromises = targetGames.map(async (game) => {
    const achievements = await getPlayerAchievements(steamId, game.appid);
    return {
      gameName: game.name || `Unknown (${game.appid})`,
      achievements: achievements || [],
    };
  });

  const results = await Promise.all(achievementPromises);

  // 3. Flatten all unlocked achievements with timestamps
  const allUnlocks: Array<{
    timestamp: number;
    gameName: string;
    achievementName: string;
  }> = [];

  results.forEach(({ gameName, achievements }) => {
    achievements.forEach((achievement) => {
      if (achievement.achieved === 1 && achievement.unlocktime) {
        allUnlocks.push({
          timestamp: achievement.unlocktime,
          gameName,
          achievementName: achievement.name || achievement.apiname,
        });
      }
    });
  });

  if (allUnlocks.length === 0) {
    return {
      goldenEra: null,
      firstSteps: null,
      dormancyPeriods: [],
      currentReality: {
        recentGames: [],
        overallContrast: 'No achievement unlocks found to build a timeline.',
      },
      status: 'no_data',
    };
  }

  // 4. Sort chronologically
  allUnlocks.sort((a, b) => a.timestamp - b.timestamp);

  // 5. Find Golden Era (month with most unlocks)
  const monthCounts = new Map<string, { count: number; month: number; year: number }>();
  allUnlocks.forEach((unlock) => {
    const date = new Date(unlock.timestamp * 1000);
    const key = `${date.getFullYear()}-${date.getMonth()}`;
    const existing = monthCounts.get(key);
    if (existing) {
      existing.count++;
    } else {
      monthCounts.set(key, {
        count: 1,
        month: date.getMonth(),
        year: date.getFullYear(),
      });
    }
  });

  let goldenEra: JourneyResult['goldenEra'] = null;
  let maxCount = 0;
  monthCounts.forEach((data) => {
    if (data.count > maxCount) {
      maxCount = data.count;
      goldenEra = {
        month: data.month,
        year: data.year,
        unlockCount: data.count,
        label: new Date(data.year, data.month).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
      };
    }
  });

  // 6. Find First Steps (earliest unlock)
  const firstUnlock = allUnlocks[0];
  const firstSteps: JourneyResult['firstSteps'] = {
    date: new Date(firstUnlock.timestamp * 1000),
    gameName: firstUnlock.gameName,
    achievementName: firstUnlock.achievementName,
  };

  // 7. Find Dormancy Periods (gaps > 6 months)
  const dormancyPeriods: JourneyResult['dormancyPeriods'] = [];
  for (let i = 1; i < allUnlocks.length; i++) {
    const prev = allUnlocks[i - 1];
    const curr = allUnlocks[i];
    const daysBetween = (curr.timestamp - prev.timestamp) / 86400;
    
    if (daysBetween > SIX_MONTHS_IN_DAYS) {
      dormancyPeriods.push({
        start: new Date(prev.timestamp * 1000),
        end: new Date(curr.timestamp * 1000),
        days: Math.floor(daysBetween),
      });
    }
  }

  // 8. Build Current Reality contrast
  const recentGamesAnalysis = recentGames.map((recent) => {
    const allTimeGame = games.find((g) => g.appid === recent.appid);
    const allTimeHours = allTimeGame ? allTimeGame.playtime_forever / 60 : 0;
    const recentHours = recent.playtime_2weeks / 60;
    
    let contrast = '';
    if (allTimeHours > 100 && recentHours < 5) {
      contrast = 'Abandoned favorite';
    } else if (recentHours > 20 && allTimeHours < 50) {
      contrast = 'New obsession';
    } else if (recentHours > 0) {
      contrast = 'Still active';
    } else {
      contrast = 'Dormant';
    }

    return {
      name: recent.name,
      playtime2Weeks: recentHours,
      playtimeForever: allTimeHours,
      contrast,
    };
  });

  let overallContrast = '';
  if (recentGames.length === 0) {
    overallContrast = 'You are currently in a dormant phase. The Abyss awaits your return.';
  } else if (recentGames.length === 1) {
    overallContrast = `You are currently focused on a single game: ${recentGames[0].name}.`;
  } else {
    overallContrast = `You are actively playing ${recentGames.length} games in the last 14 days.`;
  }

  return {
    goldenEra,
    firstSteps,
    dormancyPeriods,
    currentReality: {
      recentGames: recentGamesAnalysis,
      overallContrast,
    },
    status: 'analyzed',
  };
}