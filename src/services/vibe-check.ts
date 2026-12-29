import { OwnedGame } from '@/types/steam';

export interface VibeCheckResult {
  accountAgeDays: number;
  totalGames: number;
  totalPlaytimeHours: number;
  backlogRatio: number;
  topGameDominance: number;
  gamingClass: string;
  vibeDescription: string;
}

export function computeAccountAgeDays(timecreated?: number): number {
  if (!timecreated) return 0;
  return Math.max(0, Math.floor((Date.now() / 1000 - timecreated) / 86400));
}

export function calculateVibeCheck(
  accountAgeDays: number,
  games: OwnedGame[]
): VibeCheckResult {
  const totalGames = games.length;
  const unplayedGames = games.filter((g) => g.playtime_forever === 0).length;
  const backlogRatio = totalGames > 0 ? (unplayedGames / totalGames) * 100 : 0;

  const totalPlaytimeMinutes = games.reduce((sum, game) => sum + game.playtime_forever, 0);
  const totalPlaytimeHours = totalPlaytimeMinutes / 60;

  const sortedGames = [...games].sort((a, b) => b.playtime_forever - a.playtime_forever);
  const topGameMinutes = sortedGames.length > 0 ? sortedGames[0].playtime_forever : 0;
  const topGameDominance = totalPlaytimeMinutes > 0 ? (topGameMinutes / totalPlaytimeMinutes) * 100 : 0;

  let gamingClass = 'The Enigma';
  let vibeDescription = 'Your gaming habits are a mystery to the Abyss.';

  if (totalGames < 5) {
    gamingClass = 'The Fresh Explorer';
    vibeDescription = 'Quality over quantity. You are just beginning your journey into the Abyss.';
  } else if (topGameDominance > 85 && totalPlaytimeHours > 100) {
    gamingClass = 'The Loyalty Cultist';
    vibeDescription = `You have found your home. Over ${topGameDominance.toFixed(0)}% of your life is dedicated to a single game.`;
  } else if (backlogRatio > 70 && totalGames > 50) {
    gamingClass = 'The Backlog Necromancer';
    vibeDescription = 'You buy games on sale and feel productive. The pile of shame grows, but you remain hopeful.';
  } else if (backlogRatio < 20 && totalPlaytimeHours > 50) {
    gamingClass = 'The Completionist';
    vibeDescription = "You don't just play games; you conquer them. Every pixel is accounted for.";
  } else if (totalGames > 30 && totalPlaytimeHours < 100) {
    gamingClass = 'The Serial Dabbler';
    vibeDescription = 'You try everything, master nothing. The demo is your natural habitat.';
  } else {
    gamingClass = 'The Balanced Voyager';
    vibeDescription = 'A healthy mix of new discoveries and trusted favorites. The Abyss approves.';
  }

  return {
    accountAgeDays,
    totalGames,
    totalPlaytimeHours,
    backlogRatio,
    topGameDominance,
    gamingClass,
    vibeDescription,
  };
}
