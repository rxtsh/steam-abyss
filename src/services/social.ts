import { PlayerSummary } from '@/types/steam';
import { getFriendList, getBatchPlayerSummaries } from '@/lib/steam-api';

export interface EnrichedFriend {
  steamid: string;
  personaname: string;
  avatarfull: string;
  friendSince: number;
  lastLogoff: number | null;
  daysSinceLastOnline: number | null;
  yearsOfFriendship: number;
}

export interface SocialConstellationResult {
  totalFriends: number;
  ancientBond: EnrichedFriend | null;
  dormantCount: number;
  dormantPercentage: number;
  activeCount: number;
  classification: 'Lone Wolf' | 'Social Butterfly' | 'Cult Leader' | 'The Connector';
  classificationDescription: string;
  topFriends: EnrichedFriend[];
  status: 'analyzed' | 'private' | 'empty';
}

const TWO_YEARS_IN_DAYS = 730;
const SECONDS_PER_YEAR = 365 * 24 * 60 * 60;

export async function analyzeSocialConstellation(
  steamId: string
): Promise<SocialConstellationResult> {
  const friends = await getFriendList(steamId);

  if (friends.length === 0) {
    return {
      totalFriends: 0,
      ancientBond: null,
      dormantCount: 0,
      dormantPercentage: 0,
      activeCount: 0,
      classification: 'Lone Wolf',
      classificationDescription:
        'You walk the Abyss alone. A mysterious path, but a path nonetheless.',
      topFriends: [],
      status: 'empty',
    };
  }

  const friendSummaries = await getBatchPlayerSummaries(friends.map((f) => f.steamid));
  const summaryMap = new Map<string, PlayerSummary>();
  friendSummaries.forEach((summary) => summaryMap.set(summary.steamid, summary));

  const nowSeconds = Date.now() / 1000;
  const enrichedFriends: EnrichedFriend[] = friends.map((friend) => {
    const summary = summaryMap.get(friend.steamid);
    const yearsOfFriendship = (nowSeconds - friend.friend_since) / SECONDS_PER_YEAR;
    const lastLogoff = summary?.lastlogoff ?? null;
    const daysSinceLastOnline = lastLogoff
      ? Math.floor((nowSeconds - lastLogoff) / 86400)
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

  const sortedByAge = [...enrichedFriends].sort((a, b) => a.friendSince - b.friendSince);
  const ancientBond = sortedByAge[0];

  const dormantCount = enrichedFriends.filter(
    (f) => f.daysSinceLastOnline === null || f.daysSinceLastOnline > TWO_YEARS_IN_DAYS
  ).length;
  const dormantPercentage = (dormantCount / enrichedFriends.length) * 100;
  const activeCount = enrichedFriends.length - dormantCount;

  let classification: SocialConstellationResult['classification'];
  let classificationDescription: string;

  if (enrichedFriends.length < 5) {
    classification = 'Lone Wolf';
    classificationDescription =
      'You walk the Abyss alone. A mysterious path, but a path nonetheless.';
  } else if (enrichedFriends.length > 100) {
    classification = 'Cult Leader';
    classificationDescription = `You have amassed an army of ${enrichedFriends.length} allies. The Abyss trembles at your name.`;
  } else if (activeCount > dormantCount * 2) {
    classification = 'Social Butterfly';
    classificationDescription =
      'Your friends are active, engaged, and loyal. A true community builder.';
  } else {
    classification = 'The Connector';
    classificationDescription =
      'A balanced network of old bonds and new alliances. The Abyss respects your diplomacy.';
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
