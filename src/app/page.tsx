// src/app/page.tsx (Top portion of DashboardContent)
import { Suspense } from 'react';
import { getPlayerSummary, getOwnedGames, getRecentlyPlayedGames } from '@/lib/steam-api';
import { calculateVibeCheck } from '@/services/vibe-check';
import { analyzeAchievements } from '@/services/achievements';
import { analyzeSocialConstellation } from '@/services/social';
import { analyzeJourney } from '@/services/journey';
import { generateAIAnalysis } from '@/services/ai-analyzer'; // 👈 NEW
import { AccountAge } from '@/components/ui/AccountAge';

async function DashboardContent({ steamId }: { steamId: string }) {
  const summary = await getPlayerSummary(steamId);
  const owned = await getOwnedGames(steamId);
  const recent = await getRecentlyPlayedGames(steamId);

  // 1. Get structured data
  const vibe = calculateVibeCheck(summary.timecreated ?? 0, owned.games);
  const achievements = await analyzeAchievements(steamId, owned.games);
  const social = await analyzeSocialConstellation(steamId, summary.timecreated ?? 0);
  const journey = await analyzeJourney(steamId, owned.games, recent.games);

  // 2. 🧠 THE MAGIC: Send structured data to Groq for creative synthesis
  const aiAnalysis = await generateAIAnalysis(vibe, achievements, social, journey);

  return (
    <div className="grid gap-6 max-w-2xl">
      {/* Phase 1: The AI Vibe Check */}
      <section className="bg-slate-900 p-6 rounded-xl border border-purple-900/50 shadow-lg shadow-purple-900/10 relative overflow-hidden">
        {/* Decorative background glow */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
        
        <div className="flex items-center justify-between mb-4 relative z-10">
          <h2 className="text-xl font-semibold text-purple-300">Phase 1: The Abyss Oracle</h2>
          <AccountAge timecreated={summary.timecreated} />
        </div>
        
        {/* AI Generated Class & Description */}
        <h3 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 mb-3 relative z-10">
          {aiAnalysis.gamingClass}
        </h3>
        <p className="text-slate-300 italic mb-6 relative z-10">"{aiAnalysis.vibeDescription}"</p>
        
        {/* New AI Insights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 relative z-10">
          <div className="bg-slate-950/50 p-4 rounded-lg border border-purple-900/30">
            <p className="text-purple-400 text-xs font-mono mb-1 flex items-center gap-2">
              👁️ HIDDEN TRAIT
            </p>
            <p className="text-sm text-slate-200">{aiAnalysis.hiddenTrait}</p>
          </div>
          <div className="bg-slate-950/50 p-4 rounded-lg border border-purple-900/30">
            <p className="text-purple-400 text-xs font-mono mb-1 flex items-center gap-2">
              🔮 ABYSSAL ADVICE
            </p>
            <p className="text-sm text-slate-200">{aiAnalysis.abyssalAdvice}</p>
          </div>
        </div>

        {/* Raw Stats Footer */}
        <div className="mt-6 pt-6 border-t border-slate-800 grid grid-cols-2 gap-4 text-sm relative z-10">
          <div>
            <p className="text-slate-500 mb-1">Total Games</p>
            <p className="text-xl font-semibold text-white">{vibe.totalGames}</p>
          </div>
          <div>
            <p className="text-slate-500 mb-1">Backlog Ratio</p>
            <p className={`text-xl font-semibold ${vibe.backlogRatio > 50 ? 'text-red-400' : 'text-green-400'}`}>
              {vibe.backlogRatio.toFixed(0)}%
            </p>
          </div>
        </div>
      </section>

      {/* ... Keep your existing Phase 2, 3, and 4 sections below this ... */}

      {/* Phase 2: Achievement Archaeologist */}
      <section className="bg-slate-900 p-6 rounded-xl border border-amber-900/50 shadow-lg shadow-amber-900/10">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-amber-300">Phase 2: Achievement Archaeologist</h2>
          <span className="text-xs font-mono bg-amber-900/30 text-amber-300 px-2 py-1 rounded">
            Top 3 Analyzed
          </span>
        </div>

        {achievements.games.length === 0 ? (
          <p className="text-slate-400 italic">No games with visible achievement stats found in your library.</p>
        ) : (
          <>
            <div className="flex gap-4 mb-6">
              <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 flex-1 text-center">
                <p className="text-slate-500 text-sm mb-1">Masochist Score</p>
                <p className="text-2xl font-bold text-amber-400">{achievements.totalMasochistAchievements}</p>
                <p className="text-xs text-slate-500 mt-1">Unlocked by &lt;5% of players</p>
              </div>
              <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 flex-1 text-center">
                <p className="text-slate-500 text-sm mb-1">Avg. Completion</p>
                <p className="text-2xl font-bold text-amber-400">{achievements.averageCompletion.toFixed(1)}%</p>
                <p className="text-xs text-slate-500 mt-1">Across analyzed games</p>
              </div>
            </div>

            <div className="space-y-3">
              {achievements.games.map((game) => (
                <div key={game.appid} className="bg-slate-950 p-4 rounded-lg border border-slate-800">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-semibold text-slate-200">{game.name}</h4>
                    <span className="text-xs font-mono text-slate-500">{game.playtimeHours.toFixed(1)} hrs</span>
                  </div>
                  
                  {game.status === 'no_achievements' ? (
                    <div className="flex items-center gap-2 text-slate-500 text-sm">
                      <span>👻</span>
                      <span>{game.isGhostPlayer ? 'Ghost Player: 50+ hours, 0 achievements.' : 'No achievement data available.'}</span>
                    </div>
                  ) : (
                    <div className="grid grid-cols-3 gap-2 text-sm">
                      <div>
                        <p className="text-slate-500 text-xs">Unlocked</p>
                        <p className="text-white font-medium">{game.unlockedAchievements} / {game.totalAchievements}</p>
                      </div>
                      <div>
                        <p className="text-slate-500 text-xs">Completion</p>
                        <p className="text-white font-medium">{game.completionPercentage.toFixed(0)}%</p>
                      </div>
                      <div>
                        <p className="text-slate-500 text-xs">Rare Unlocks</p>
                        <p className={`font-medium ${game.masochistCount > 0 ? 'text-amber-400' : 'text-slate-400'}`}>
                          {game.masochistCount}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </>
        )}
      </section>

      {/* Phase 3: Social Constellation */}
      <section className="bg-slate-900 p-6 rounded-xl border border-cyan-900/50 shadow-lg shadow-cyan-900/10">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-cyan-300">Phase 3: The Social Constellation</h2>
          <span className="text-xs font-mono bg-cyan-900/30 text-cyan-300 px-2 py-1 rounded">
            {social.classification}
          </span>
        </div>

        <p className="text-slate-400 italic mb-6">"{social.classificationDescription}"</p>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 text-center">
            <p className="text-slate-500 text-sm mb-1">Total Allies</p>
            <p className="text-2xl font-bold text-cyan-400">{social.totalFriends}</p>
          </div>
          <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 text-center">
            <p className="text-slate-500 text-sm mb-1">Active</p>
            <p className="text-2xl font-bold text-green-400">{social.activeCount}</p>
          </div>
          <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 text-center">
            <p className="text-slate-500 text-sm mb-1">Dormant</p>
            <p className="text-2xl font-bold text-slate-400">{social.dormantCount}</p>
            <p className="text-xs text-slate-500 mt-1">{social.dormantPercentage.toFixed(0)}% of list</p>
          </div>
        </div>

        {social.ancientBond && (
          <div className="bg-slate-950 p-4 rounded-lg border border-cyan-900/30 mb-4">
            <p className="text-xs text-cyan-400 font-mono mb-2">🏛️ THE ANCIENT BOND</p>
            <div className="flex items-center gap-3">
              <img 
                src={social.ancientBond.avatarfull} 
                alt={social.ancientBond.personaname}
                className="w-12 h-12 rounded-full border-2 border-cyan-900/50"
              />
              <div>
                <p className="font-semibold text-white">{social.ancientBond.personaname}</p>
                <p className="text-sm text-slate-400">
                  Allied for {social.ancientBond.yearsOfFriendship.toFixed(1)} years
                </p>
              </div>
            </div>
          </div>
        )}

        {social.topFriends.length > 1 && (
          <div>
            <p className="text-xs text-slate-500 font-mono mb-2">OLDEST ALLIANCES</p>
            <div className="space-y-2">
              {social.topFriends.slice(1, 5).map((friend) => (
                <div key={friend.steamid} className="flex items-center gap-3 text-sm">
                  <img 
                    src={friend.avatarfull} 
                    alt={friend.personaname}
                    className="w-8 h-8 rounded-full border border-slate-700"
                  />
                  <span className="text-slate-300 flex-1">{friend.personaname}</span>
                  <span className="text-slate-500 font-mono text-xs">
                    {friend.yearsOfFriendship.toFixed(1)} yrs
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Phase 4: The Gaming Journey */}
      <section className="bg-slate-900 p-6 rounded-xl border border-emerald-900/50 shadow-lg shadow-emerald-900/10">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-emerald-300">Phase 4: The Gaming Journey</h2>
          <span className="text-xs font-mono bg-emerald-900/30 text-emerald-300 px-2 py-1 rounded">
            Timeline Analysis
          </span>
        </div>

        {journey.status === 'no_data' ? (
          <p className="text-slate-400 italic">{journey.currentReality.overallContrast}</p>
        ) : (
          <>
            {/* Golden Era */}
            {journey.goldenEra && (
              <div className="bg-slate-950 p-4 rounded-lg border border-emerald-900/30 mb-4">
                <p className="text-xs text-emerald-400 font-mono mb-2">✨ THE GOLDEN ERA</p>
                <p className="text-lg font-semibold text-white mb-1">{journey.goldenEra.label}</p>
                <p className="text-sm text-slate-400">
                  You unlocked <span className="text-emerald-400 font-bold">{journey.goldenEra.unlockCount}</span> achievements in this month. The Abyss remembers.
                </p>
              </div>
            )}

            {/* First Steps */}
            {journey.firstSteps && (
              <div className="bg-slate-950 p-4 rounded-lg border border-emerald-900/30 mb-4">
                <p className="text-xs text-emerald-400 font-mono mb-2">👣 FIRST STEPS</p>
                <p className="text-sm text-slate-300 mb-1">
                  Your journey began on <span className="text-white font-semibold">{journey.firstSteps.date.toLocaleDateString()}</span>
                </p>
                <p className="text-sm text-slate-400">
                  First achievement: <span className="text-emerald-300">"{journey.firstSteps.achievementName}"</span> in <span className="text-white">{journey.firstSteps.gameName}</span>
                </p>
              </div>
            )}

            {/* Dormancy Periods */}
            {journey.dormancyPeriods.length > 0 && (
              <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 mb-4">
                <p className="text-xs text-slate-500 font-mono mb-2">🌑 DORMANCY PERIODS</p>
                <div className="space-y-2">
                  {journey.dormancyPeriods.slice(0, 3).map((period, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm">
                      <span className="text-slate-500">•</span>
                      <span className="text-slate-400">
                        {period.days} days offline ({period.start.toLocaleDateString()} → {period.end.toLocaleDateString()})
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Current Reality */}
            <div className="bg-slate-950 p-4 rounded-lg border border-emerald-900/30">
              <p className="text-xs text-emerald-400 font-mono mb-2">🎮 CURRENT REALITY</p>
              <p className="text-sm text-slate-300 mb-3">{journey.currentReality.overallContrast}</p>
              
              {journey.currentReality.recentGames.length > 0 && (
                <div className="space-y-2">
                  {journey.currentReality.recentGames.map((game, idx) => (
                    <div key={idx} className="flex justify-between items-center text-sm border-t border-slate-800 pt-2">
                      <span className="text-slate-300">{game.name}</span>
                      <div className="flex gap-3 text-xs">
                        <span className="text-emerald-400 font-mono">{game.playtime2Weeks.toFixed(1)}h (2w)</span>
                        <span className="text-slate-500 font-mono">{game.playtimeForever.toFixed(1)}h (all)</span>
                        <span className="text-slate-400 italic">{game.contrast}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </section>
    </div>
  );
}

function LoadingSkeleton() {
  return (
    <div className="grid gap-6 max-w-2xl animate-pulse">
      <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 h-64"></div>
      <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 h-80"></div>
      <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 h-96"></div>
      <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 h-[500px]"></div>
    </div>
  );
}

export default async function Home() {
  const steamId = "76561199622208667"; 

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 p-8 font-sans">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8 border-b border-slate-800 pb-6">
          <h1 className="text-4xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400">
            Steam Abyss
          </h1>
          <p className="text-slate-400">Deep dive analytics for profile: {steamId}</p>
        </div>

        <Suspense fallback={<LoadingSkeleton />}>
          <DashboardContent steamId={steamId} />
        </Suspense>
      </div>
    </main>
  );
}