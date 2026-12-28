// src/services/achievements.ts
import { OwnedGame, PlayerAchievement, GlobalAchievementPercentage } from '@/types/steam';
import { getPlayerAchievements, getGlobalAchievements } from '@/lib/steam-api';

export interface GameAchievementAnalysis {
  appid: number;
  name: string;
  playtimeHours: number;
  totalAchievements: number;
  unlockedAchievements: number;
  completionPercentage: number;
  masochistCount: number; // Achievements unlocked by < 5% of players
  isGhostPlayer: boolean; // > 50 hours played but 0 achievements
  status: 'analyzed' | 'hidden_stats' | 'no_achievements';
}

export interface AchievementAnalysisResult {
  games: GameAchievementAnalysis[];
  totalMasochistAchievements: number;
  averageCompletion: number;
}

export async function analyzeAchievements(steamId: string, games: OwnedGame[]): Promise<AchievementAnalysisResult> {
  // 1. Filter for games with visible stats, sort by playtime, take top 3
  const targetGames = games
    .filter((game) => game.has_community_visible_stats === true)
    .sort((a, b) => b.playtime_forever - a.playtime_forever)
    .slice(0, 3);

  if (targetGames.length === 0) {
    return { games: [], totalMasochistAchievements: 0, averageCompletion: 0 };
  }

  // 2. Fetch data for all target games in parallel for maximum performance
  const analysisPromises = targetGames.map(async (game): Promise<GameAchievementAnalysis> => {
    const playerAchievements = await getPlayerAchievements(steamId, game.appid);
    const globalAchievements = await getGlobalAchievements(game.appid);

    // Edge Case: Game has no achievements or stats are hidden
    if (!playerAchievements || playerAchievements.length === 0) {
      return {
        appid: game.appid,
        name: game.name || `Unknown Game (${game.appid})`,
        playtimeHours: game.playtime_forever / 60,
        totalAchievements: 0,
        unlockedAchievements: 0,
        completionPercentage: 0,
        masochistCount: 0,
        isGhostPlayer: game.playtime_forever > 3000, // 3000 mins = 50 hours
        status: 'no_achievements',
      };
    }

    // Create a map of global percentages for fast lookup: { "ACHIEVEMENT_NAME": 4.5 }
    const globalRarityMap = new Map<string, number>();
    globalAchievements.forEach((global) => {
      globalRarityMap.set(global.name, global.percent);
    });

    let masochistCount = 0;
    let unlockedCount = 0;

    playerAchievements.forEach((achievement) => {
      if (achievement.achieved === 1) {
        unlockedCount++;
        const rarity = globalRarityMap.get(achievement.apiname) ?? 100;
        if (rarity < 5.0) {
          masochistCount++;
        }
      }
    });

    const totalAchievements = playerAchievements.length;
    const completionPercentage = totalAchievements > 0 ? (unlockedCount / totalAchievements) * 100 : 0;
    const playtimeHours = game.playtime_forever / 60;

    return {
      appid: game.appid,
      name: game.name || `Unknown Game (${game.appid})`,
      playtimeHours,
      totalAchievements,
      unlockedAchievements: unlockedCount,
      completionPercentage,
      masochistCount,
      isGhostPlayer: playtimeHours > 50 && unlockedCount === 0,
      status: 'analyzed',
    };
  });

  const gamesAnalysis = await Promise.all(analysisPromises);

  // 3. Calculate aggregate stats
  const totalMasochistAchievements = gamesAnalysis.reduce((sum, game) => sum + game.masochistCount, 0);
  
  const analyzedGames = gamesAnalysis.filter((g) => g.status === 'analyzed');
  const averageCompletion = analyzedGames.length > 0 
    ? analyzedGames.reduce((sum, g) => sum + g.completionPercentage, 0) / analyzedGames.length 
    : 0;

  return {
    games: gamesAnalysis,
    totalMasochistAchievements,
    averageCompletion,
  };
}