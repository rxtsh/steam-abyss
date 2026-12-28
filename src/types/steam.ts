// --- Phase 1: Vibe Check ---
export interface PlayerSummary {
  steamid: string;
  communityvisibilitystate: number; // 3 = Public, 1 = Private
  profilestate: number;
  personaname: string;
  profileurl: string;
  avatarfull: string;
  personastate: number;
  timecreated?: number; // Unix timestamp
  lastlogoff?: number;
}

export interface PlayerSummariesResponse {
  response: {
    players: PlayerSummary[];
  };
}

export interface OwnedGame {
  appid: number;
  name?: string;
  playtime_forever: number; // IN MINUTES
  playtime_2weeks?: number; // IN MINUTES
  img_icon_url?: string;
  rtime_last_played?: number; // Unix timestamp
  has_community_visible_stats?: boolean; 
}

export interface OwnedGamesResponse {
  response: {
    game_count: number;
    games: OwnedGame[];
  };
}

// --- Phase 2: Achievements ---
export interface PlayerAchievement {
  apiname: string;
  achieved: number; // 1 or 0
  unlocktime?: number; // Unix timestamp
  name?: string;
  description?: string;
}

export interface PlayerAchievementsResponse {
  playerstats: {
    steamID: string;
    gameName: string;
    success: boolean; // FALSE if game has no achievements or stats are private
    achievements?: PlayerAchievement[];
  };
}

export interface GlobalAchievementPercentage {
  name: string;
  percent: number;
}

export interface GlobalAchievementsResponse {
  achievementpercentages: {
    achievements: GlobalAchievementPercentage[];
  };
}

// --- Phase 3: Social ---
export interface Friend {
  steamid: string;
  relationship: string;
  friend_since: number; // Unix timestamp
}

export interface FriendListResponse {
  friendslist?: {
    friends: Friend[];
  };
}

// --- Phase 4: Recent Games ---
export interface RecentlyPlayedGamesResponse {
  response: {
    total_count: number;
    games?: {
      appid: number;
      name: string;
      playtime_2weeks: number;
      playtime_forever: number;
    }[];
  };
}