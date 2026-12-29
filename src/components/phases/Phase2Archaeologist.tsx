'use client';

import { motion } from 'framer-motion';
import { PhaseShell } from '@/components/ui/PhaseShell';
import { TextReveal } from '@/components/effects/TextReveal';
import { CountUp } from '@/components/effects/CountUp';
import { PhaseTitleGraphic } from '@/components/effects/PhaseTitleGraphic';
import type { AchievementAnalysisResult } from '@/services/achievements';

interface Phase2ArchaeologistProps {
  achievements: AchievementAnalysisResult;
  review?: string;
}

export function Phase2Archaeologist({ achievements, review }: Phase2ArchaeologistProps) {
  const radius = 26;
  const circumference = 2 * Math.PI * radius;
  const completionClamped = Math.min(Math.max(achievements.averageCompletion, 0), 100);
  const strokeDashoffset = circumference - (completionClamped / 100) * circumference;
  const totalUnlocked = achievements.games.reduce((sum, g) => sum + g.unlockedAchievements, 0);

  return (
    <PhaseShell accent="amber">
      <TextReveal
        delay={0.05}
        className="flex items-center justify-between gap-3 pb-3 border-b border-white/10 shrink-0"
      >
        <span className="text-xs font-mono tracking-[0.16em] text-amber-400 uppercase truncate">
          PHASE 02 / 06 — ARCHAEOLOGIST
        </span>
        <span className="text-xs font-mono tracking-[0.15em] text-slate-400 uppercase shrink-0">
          Top 3 Titles
        </span>
      </TextReveal>

      <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar py-5 flex flex-col justify-center gap-5">
        <TextReveal delay={0.1} className="flex items-start justify-between gap-4 pb-4 border-b border-white/10">
          <div>
            <p className="text-xs font-mono tracking-[0.18em] text-slate-400 uppercase mb-1.5">
              Achievements Unlocked
            </p>
            <h2 className="text-5xl sm:text-6xl font-black tracking-tighter text-white leading-none">
              <CountUp value={totalUnlocked} />
            </h2>
          </div>
          <PhaseTitleGraphic
            phase={2}
            title={`${totalUnlocked}-${achievements.totalMasochistAchievements}`}
          />
        </TextReveal>

        {review && (
          <TextReveal delay={0.15}>
            <blockquote className="font-serif italic text-lg sm:text-xl text-slate-100 leading-relaxed border-l-2 border-amber-500/70 pl-4">
              &ldquo;{review}&rdquo;
            </blockquote>
          </TextReveal>
        )}

        <TextReveal delay={0.2} className="flex items-center justify-between gap-4 pt-4 border-t border-white/10 font-mono">
          <div className="flex items-center gap-4">
            <div className="relative w-16 h-16 flex items-center justify-center shrink-0">
              <svg className="w-16 h-16 -rotate-90" viewBox="0 0 64 64" aria-hidden="true">
                <circle
                  cx="32"
                  cy="32"
                  r={radius}
                  fill="none"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="3.5"
                />
                <motion.circle
                  cx="32"
                  cy="32"
                  r={radius}
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  initial={{ strokeDashoffset: circumference }}
                  animate={{ strokeDashoffset }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
                />
              </svg>
              <span className="absolute text-xs font-semibold text-amber-400">
                <CountUp value={achievements.averageCompletion} decimals={0} suffix="%" />
              </span>
            </div>
            <div>
              <span className="text-xs tracking-[0.14em] text-slate-400 uppercase block">
                Avg. Completion
              </span>
              <span className="text-base font-semibold text-white">
                Across analyzed titles
              </span>
            </div>
          </div>

          <div className="text-right shrink-0">
            <span className="text-xs tracking-[0.14em] text-slate-400 uppercase block">
              Ultra-Rare
            </span>
            <span className="text-2xl font-bold text-amber-400">
              <CountUp value={achievements.totalMasochistAchievements} />
            </span>
          </div>
        </TextReveal>

        <TextReveal delay={0.25} className="pt-4 border-t border-white/10">
          <p className="text-xs font-mono tracking-[0.18em] text-slate-400 uppercase mb-3">
            Excavated Titles
          </p>

          {achievements.games.length === 0 ? (
            <p className="font-serif italic text-slate-300 text-base">
              No games with visible achievement records found in this library.
            </p>
          ) : (
            <div className="space-y-3">
              {achievements.games.map((game) => (
                <div key={game.appid} className="space-y-1.5">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3
                      className={`text-sm sm:text-base font-medium truncate ${
                        game.isGhostPlayer ? 'line-through text-slate-400' : 'text-slate-100'
                      }`}
                    >
                      {game.name}
                    </h3>
                    <span className="text-xs font-mono text-amber-400 shrink-0">
                      {game.status === 'no_achievements'
                        ? 'No data'
                        : `${game.completionPercentage.toFixed(0)}% (${game.unlockedAchievements}/${game.totalAchievements})`}
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-amber-500 rounded-full"
                      style={{
                        width:
                          game.status === 'no_achievements'
                            ? '0%'
                            : `${Math.max(3, Math.min(100, game.completionPercentage))}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </TextReveal>
      </div>

      <TextReveal
        delay={0.3}
        className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono tracking-[0.16em] text-slate-400 uppercase shrink-0"
      >
        <span>Rarity &lt; 5%</span>
        <span>Next: Social Orbit</span>
      </TextReveal>
    </PhaseShell>
  );
}
