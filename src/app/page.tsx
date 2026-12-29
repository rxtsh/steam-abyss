import { Suspense } from 'react';
import { getPlayerSummary, getOwnedGames, getRecentlyPlayedGames } from '@/lib/steam-api';
import { calculateVibeCheck, computeAccountAgeDays } from '@/services/vibe-check';
import { analyzeAchievements } from '@/services/achievements';
import { analyzeSocialConstellation } from '@/services/social';
import { analyzeJourney } from '@/services/journey';
import { generateAIAnalysis, AIProfileAnalysis } from '@/services/ai-analyzer';
import { getCached, setCached } from '@/lib/cache';
import { SwipeCarousel } from '@/components/ui/SwipeCarousel';
import { IntroCard } from '@/components/phases/IntroCard';
import { Phase1Oracle } from '@/components/phases/Phase1Oracle';
import { Phase2Archaeologist } from '@/components/phases/Phase2Archaeologist';
import { Phase3Constellation } from '@/components/phases/Phase3Constellation';
import { Phase4Journey } from '@/components/phases/Phase4Journey';
import { Phase5Wrapped, YearWrappedData } from '@/components/phases/Phase5Wrapped';
import { Phase6GenreDNA, PlaystyleAxis } from '@/components/phases/Phase6GenreDNA';
import { PrivateProfileGuide } from '@/components/phases/PrivateProfileGuide';
import { SteamInputScreen } from '@/components/phases/SteamInputScreen';

interface CachedProfilePayload {
  personaname: string;
  avatarfull: string;
  timecreated?: number;
  vibe: ReturnType<typeof calculateVibeCheck>;
  achievements: Awaited<ReturnType<typeof analyzeAchievements>>;
  social: Awaited<ReturnType<typeof analyzeSocialConstellation>>;
  journey: Awaited<ReturnType<typeof analyzeJourney>>;
  aiAnalysis: AIProfileAnalysis;
  wrapped: YearWrappedData;
  axes: PlaystyleAxis[];
  dominantTrait: string;
}

const STEAM_ID_REGEX = /^\d{17}$/;

async function DashboardContent({ steamId }: { steamId: string }) {
  if (!STEAM_ID_REGEX.test(steamId)) {
    return <SteamInputScreen />;
  }

  const cacheKey = `steam-abyss:profile:${steamId}`;
  let payload = await getCached<CachedProfilePayload>(cacheKey);

  if (!payload) {
    let summary;
    let owned;
    let recent;

    try {
      summary = await getPlayerSummary(steamId);
      owned = await getOwnedGames(steamId);
      recent = await getRecentlyPlayedGames(steamId);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'UNKNOWN';
      const reason =
        message === 'PROFILE_PRIVATE' || message === 'GAME_DETAILS_PRIVATE'
          ? message
          : 'UNKNOWN';
      return <PrivateProfileGuide steamId={steamId} reason={reason} />;
    }

    const accountAgeDays = computeAccountAgeDays(summary.timecreated);

    const vibe = calculateVibeCheck(accountAgeDays, owned.games);
    const [achievements, social, journey] = await Promise.all([
      analyzeAchievements(steamId, owned.games),
      analyzeSocialConstellation(steamId),
      analyzeJourney(steamId, owned.games, recent.games),
    ]);
    const aiAnalysis = await generateAIAnalysis(vibe, achievements, social, journey);

    const startOf2026Seconds = Math.floor(Date.UTC(2026, 0, 1) / 1000);
    const playedIn2026 = owned.games
      .filter((g) => (g.rtime_last_played ?? 0) >= startOf2026Seconds && g.playtime_forever > 0)
      .sort((a, b) => b.playtime_forever - a.playtime_forever);

    const isAllTimeFallback = playedIn2026.length === 0;
    const wrappedSource = isAllTimeFallback
      ? owned.games
          .filter((g) => g.playtime_forever > 0)
          .sort((a, b) => b.playtime_forever - a.playtime_forever)
      : playedIn2026;

    const wrapped: YearWrappedData = {
      gamesPlayedCount: wrappedSource.length,
      totalHoursThisYear: wrappedSource.reduce((sum, g) => sum + g.playtime_forever / 60, 0),
      isAllTimeFallback,
      topGames: wrappedSource.slice(0, 3).map((g) => ({
        appid: g.appid,
        name: g.name ?? `App ${g.appid}`,
        hours: g.playtime_forever / 60,
      })),
    };

    const axes: PlaystyleAxis[] = [
      { label: 'Focus', value: Math.min(100, Math.round(vibe.topGameDominance * 1.4)) },
      { label: 'Hoarding', value: Math.min(100, Math.round(vibe.backlogRatio)) },
      { label: 'Completion', value: Math.min(100, Math.round(achievements.averageCompletion)) },
      { label: 'Social', value: Math.min(100, Math.round(100 - social.dormantPercentage)) },
      { label: 'Endurance', value: Math.min(100, Math.round((vibe.totalPlaytimeHours / 1500) * 100)) },
    ];
    const dominantAxis = [...axes].sort((a, b) => b.value - a.value)[0];

    payload = {
      personaname: summary.personaname,
      avatarfull: summary.avatarfull,
      timecreated: summary.timecreated,
      vibe,
      achievements,
      social,
      journey,
      aiAnalysis,
      wrapped,
      axes,
      dominantTrait: dominantAxis.label,
    };

    await setCached(cacheKey, payload);
  }

  const slides = [
    <IntroCard key="intro" personaName={payload.personaname} avatarUrl={payload.avatarfull} />,
    <Phase1Oracle
      key="phase-1"
      vibe={payload.vibe}
      aiAnalysis={payload.aiAnalysis}
      timecreated={payload.timecreated}
    />,
    <Phase2Archaeologist
      key="phase-2"
      achievements={payload.achievements}
      review={payload.aiAnalysis.phase2Review}
    />,
    <Phase3Constellation
      key="phase-3"
      social={payload.social}
      review={payload.aiAnalysis.phase3Review}
    />,
    <Phase4Journey
      key="phase-4"
      journey={payload.journey}
      review={payload.aiAnalysis.phase4Review}
    />,
    <Phase5Wrapped
      key="phase-5"
      wrapped={payload.wrapped}
      review={payload.aiAnalysis.phase5Review}
    />,
    <Phase6GenreDNA
      key="phase-6"
      axes={payload.axes}
      dominantTrait={payload.dominantTrait}
      review={payload.aiAnalysis.phase6Review}
    />,
  ];

  return <SwipeCarousel slides={slides} />;
}

function LoadingSkeleton() {
  return (
    <div className="w-screen h-screen bg-black flex flex-col items-center justify-center p-0 md:p-6">
      <div className="w-full max-w-[640px] h-full md:h-[85vh] bg-[#0A0A0F] border border-white/15 rounded-none md:rounded-2xl p-6 sm:p-9 flex flex-col justify-between">
        <div className="flex justify-between pb-3 border-b border-white/10 text-xs font-mono tracking-[0.16em] text-slate-400 uppercase">
          <span>Steam Abyss</span>
          <span>Loading</span>
        </div>

        <div className="space-y-4">
          <div className="h-3 w-28 bg-white/10 rounded animate-pulse" />
          <div className="h-12 w-3/4 bg-white/10 rounded animate-pulse" />
          <div className="h-5 w-1/2 bg-white/5 rounded animate-pulse" />
        </div>

        <div className="pt-4 border-t border-white/10 flex items-center justify-between">
          <span className="text-xs font-mono tracking-[0.2em] text-slate-400 uppercase animate-pulse">
            Excavating archive...
          </span>
          <span className="w-2 h-2 rounded-full bg-purple-500 animate-ping" />
        </div>
      </div>
    </div>
  );
}

async function PageContent({
  searchParams,
}: {
  searchParams: Promise<{ id?: string }>;
}) {
  const { id } = await searchParams;

  if (!id) {
    return <SteamInputScreen />;
  }

  return <DashboardContent steamId={id} />;
}

export default function Home({
  searchParams,
}: {
  searchParams: Promise<{ id?: string }>;
}) {
  return (
    <main className="w-screen h-screen bg-black text-slate-100 overflow-hidden">
      <Suspense fallback={<LoadingSkeleton />}>
        <PageContent searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
