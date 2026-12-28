// src/services/social.ts
import { Friend, PlayerSummary } from '@/types/steam';
import { getFriendList, getBatchPlayerSummaries } from '@/lib/steam-api';

export interface EnrichedFriend {
  steamid: string;
  personaname: string;
  avatarfull: string;
  friendSince: number; // Unix timestamp
  lastLogoff: number | null; // Unix timestamp (null if never logged in via API)
  daysSinceLastOnline: number | null;
  yearsOfFriendship: number;
}

export interface SocialConstellationResult {
  totalFriends: number;
  ancientBond: EnrichedFriend | null; // The oldest friendship
  dormantCount: number; // Friends offline for 2+ years
  dormantPercentage: number;
  activeCount: number;
  classification: 'Lone Wolf' | 'Social Butterfly' | 'Cult Leader' | 'The Connector';
  classificationDescription: string;
  topFriends: EnrichedFriend[]; // Top 5 oldest friendships
  status: 'analyzed' | 'private' | 'empty';
}

const TWO_YEARS_IN_DAYS = 730;

export async function analyzeSocialConstellation(
  steamId: string,
  accountAgeDays: number
): Promise<SocialConstellationResult> {
  // 1. Fetch friend list
  const friends = await getFriendList(steamId);
  
  if (friends.length === 0) {
    return {
      totalFriends: 0,
      ancientBond: null,
      dormantCount: 0,
      dormantPercentage: 0,
      activeCount: 0,
      classification: 'Lone Wolf',
      classificationDescription: 'You walk the Abyss alone. A mysterious path, but a path nonetheless.',
      topFriends: [],
      status: 'empty',
    };
  }

  // 2. Batch-fetch all friend details in optimized chunks
  const friendSteamIds = friends.map((f) => f.steamid);
  const friendSummaries = await getBatchPlayerSummaries(friendSteamIds);
  
  // Create a map for O(1) lookup: { steamid: PlayerSummary }
  const summaryMap = new Map<string, PlayerSummary>();
  friendSummaries.forEach((summary) => {
    summaryMap.set(summary.steamid, summary);
  });

  // 3. Enrich friends with combined data
  const enrichedFriends: EnrichedFriend[] = friends.map((friend) => {
    const summary = summaryMap.get(friend.steamid);
    const yearsOfFriendship = (Date.now() / 1000 - friend.friend_since) / (365 * 24 * 60 * 60);
    
    const lastLogoff = summary?.lastlogoff ?? null;
    const daysSinceLastOnline = lastLogoff 
      ? Math.floor((Date.now() / 1000 - lastLogoff) / 86400)
      : null;

    return {
      steamid: friend.steamid,
      personaname: summary?.personaname || 'Unknown Player',
      avatarfull: summary?.avatarfull || '',
      friendSince: friend.friend_since,
      lastLogoff,
      daysSinceLastOnline,
      yearsOfFriendship,
    };
  });

  // 4. Find the Ancient Bond (oldest friendship)
  const sortedByAge = [...enrichedFriends].sort((a, b) => a.friendSince - b.friendSince);
  const ancientBond = sortedByAge[0];

  // 5. Calculate Dormant Graveyard
  const dormantFriends = enrichedFriends.filter((f) => {
    if (f.daysSinceLastOnline === null) return true; // Never logged in via API = dormant
    return f.daysSinceLastOnline > TWO_YEARS_IN_DAYS;
  });

  const dormantCount = dormantFriends.length;
  const dormantPercentage = (dormantCount / enrichedFriends.length) * 100;
  const activeCount = enrichedFriends.length - dormantCount;

  // 6. Classify the user's social style
  let classification: SocialConstellationResult['classification'];
  let classificationDescription: string;

  if (enrichedFriends.length < 5) {
    classification = 'Lone Wolf';
    classificationDescription = 'You walk the Abyss alone. A mysterious path, but a path nonetheless.';
  } else if (enrichedFriends.length > 100) {
    classification = 'Cult Leader';
    classificationDescription = `You have amassed an army of ${enrichedFriends.length} allies. The Abyss trembles at your name.`;
  } else if (activeCount > dormantCount * 2) {
    classification = 'Social Butterfly';
    classificationDescription = 'Your friends are active, engaged, and loyal. A true community builder.';
  } else {
    classification = 'The Connector';
    classificationDescription = 'A balanced network of old bonds and new alliances. The Abyss respects your diplomacy.';
  }

  return {
    totalFriends: enrichedFriends.length,
    ancientBond,
    dormantCount,
    dormantPercentage,
    activeCount,
    classification,
    classificationDescription,
    topFriends: sortedByAge.slice(0, 5),
    status: 'analyzed',
  };
}