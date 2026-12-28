// src/lib/steam-api.ts
import { 
  PlayerSummariesResponse, 
  OwnedGamesResponse, 
  PlayerAchievementsResponse, 
  GlobalAchievementsResponse,
  FriendListResponse,
  RecentlyPlayedGamesResponse
} from '@/types/steam';

const STEAM_API_KEY = process.env.STEAM_API_KEY;
const BASE_URL = 'https://api.steampowered.com';

// Helper to handle fetch errors cleanly
async function fetchSteam<T>(url: string): Promise<T> {
  const response = await fetch(url, {
    cache: 'no-store', //  FIX: Tells Next.js to not cache this,
  });
  
  if (!response.ok) {
    throw new Error(`Steam API HTTP Error: ${response.status}`);
  }
  return response.json() as Promise<T>;
}


export async function getPlayerSummary(steamId: string) {
  const url = `${BASE_URL}/ISteamUser/GetPlayerSummaries/v2/?key=${STEAM_API_KEY}&steamids=${steamId}`;
  const data = await fetchSteam<PlayerSummariesResponse>(url);
  
  const player = data.response.players[0];
  if (!player || player.communityvisibilitystate !== 3) {
    throw new Error('PROFILE_PRIVATE');
  }
  return player;
}

export async function getOwnedGames(steamId: string) {
  const url = `${BASE_URL}/IPlayerService/GetOwnedGames/v1/?key=${STEAM_API_KEY}&steamid=${steamId}&include_appinfo=1&include_played_free_games=1`;
  const data = await fetchSteam<OwnedGamesResponse>(url);
  
  if (!data.response || !data.response.games) {
    throw new Error('GAME_DETAILS_PRIVATE');
  }
  
  return {
    gameCount: data.response.game_count,
    games: data.response.games,
  };
}

export async function getPlayerAchievements(steamId: string, appId: number) {
  const url = `${BASE_URL}/ISteamUserStats/GetPlayerAchievements/v1/?key=${STEAM_API_KEY}&steamid=${steamId}&appid=${appId}&l=english`;
  const data = await fetchSteam<PlayerAchievementsResponse>(url);
  
  // Handle the "Internal server error" or "Profile not public" quirk
  if (!data.playerstats || data.playerstats.success === false) {
    return null; // Gracefully return null instead of crashing
  }
  
  return data.playerstats.achievements || [];
}

export async function getGlobalAchievements(appId: number) {
  // Note: This endpoint does NOT require an API key!
  const url = `${BASE_URL}/ISteamUserStats/GetGlobalAchievementPercentagesForApp/v2/?gameid=${appId}&l=english`;
  
  try {
    const data = await fetchSteam<GlobalAchievementsResponse>(url);
    return data.achievementpercentages.achievements || [];
  } catch {
    return []; // Fallback if the game has no global stats
  }
}

export async function getFriendList(steamId: string) {
  const url = `${BASE_URL}/ISteamUser/GetFriendList/v1/?key=${STEAM_API_KEY}&steamid=${steamId}&relationship=friend`;
  
  try {
    const data = await fetchSteam<FriendListResponse>(url);
    return data.friendslist?.friends || [];
  } catch {
    return []; // Fallback if friend list is private
  }
}

export async function getRecentlyPlayedGames(steamId: string) {
  const url = `${BASE_URL}/IPlayerService/GetRecentlyPlayedGames/v1/?key=${STEAM_API_KEY}&steamid=${steamId}&count=10`;
  const data = await fetchSteam<RecentlyPlayedGamesResponse>(url);
  
  return {
    totalCount: data.response.total_count,
    games: data.response.games || [],
  };
}
// Batch fetching friend lists

export async function getBatchPlayerSummaries(steamIds: string[]) {
  if (steamIds.length === 0) return [];
  
  // Chunk into groups of 100 (Steam's max per request)
  const chunks: string[][] = [];
  for (let i = 0; i < steamIds.length; i += 100) {
    chunks.push(steamIds.slice(i, i + 100));
  }
  
  // Fetch all chunks in parallel
  const promises = chunks.map(async (chunk) => {
    const url = `${BASE_URL}/ISteamUser/GetPlayerSummaries/v2/?key=${STEAM_API_KEY}&steamids=${chunk.join(',')}`;
    const data = await fetchSteam<PlayerSummariesResponse>(url);
    return data.response.players;
  });
  
  const results = await Promise.all(promises);
  return results.flat(); // Flatten into a single array
}