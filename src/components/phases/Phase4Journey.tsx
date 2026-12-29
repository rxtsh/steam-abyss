'use client';

import { PhaseShell } from '@/components/ui/PhaseShell';
import { TextReveal } from '@/components/effects/TextReveal';
import { CountUp } from '@/components/effects/CountUp';
import { PhaseTitleGraphic } from '@/components/effects/PhaseTitleGraphic';
import type { JourneyResult } from '@/services/journey';

interface Phase4JourneyProps {
  journey: JourneyResult;
  review?: string;
}

export function Phase4Journey({ journey, review }: Phase4JourneyProps) {
  return (
    <PhaseShell accent="emerald">
      <TextReveal
        delay={0.05}
        className="flex items-center justify-between gap-3 pb-3 border-b border-white/10 shrink-0"
      >
        <span className="text-xs font-mono tracking-[0.16em] text-emerald-400 uppercase truncate">
          PHASE 04 / 06 — JOURNEY
        </span>
        <span className="text-xs font-mono tracking-[0.15em] text-slate-400 uppercase shrink-0">
          Timeline
        </span>
      </TextReveal>

      <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar py-5 flex flex-col justify-center gap-5">
        <TextReveal delay={0.1} className="flex items-start justify-between gap-4 pb-4 border-b border-white/10">
          <div className="min-w-0">
            <p className="text-xs font-mono tracking-[0.18em] text-slate-400 uppercase mb-1.5">
              Golden Era
            </p>
            {journey.goldenEra ? (
              <div>
                <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-[1.02]">
                  {journey.goldenEra.label}
                </h2>
                <p className="mt-1.5 text-xs font-mono text-emerald-400 uppercase tracking-[0.14em]">
                  <CountUp value={journey.goldenEra.unlockCount} suffix=" unlocks in peak month" />
                </p>
              </div>
            ) : (
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-300 leading-[1.02]">
                Uncharted
              </h2>
            )}
          </div>
          <PhaseTitleGraphic phase={4} title={journey.goldenEra?.label ?? 'Uncharted'} />
        </TextReveal>

        {review && (
          <TextReveal delay={0.15}>
            <blockquote className="font-serif italic text-lg sm:text-xl text-slate-100 leading-relaxed border-l-2 border-emerald-500/70 pl-4">
              &ldquo;{review}&rdquo;
            </blockquote>
          </TextReveal>
        )}

        {journey.firstSteps && (
          <TextReveal delay={0.2} className="pt-4 border-t border-white/10">
            <p className="text-xs font-mono tracking-[0.18em] text-emerald-400 uppercase mb-1.5">
              Origin Story
            </p>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              First unlock in <span className="text-white font-semibold">{journey.firstSteps.gameName}</span>
              {': '}
              <span className="font-serif italic text-slate-100">
                &ldquo;{journey.firstSteps.achievementName}&rdquo;
              </span>
            </p>
          </TextReveal>
        )}

        {journey.dormancyPeriods.length > 0 && (
          <TextReveal delay={0.25} className="pt-4 border-t border-white/10">
            <p className="text-xs font-mono tracking-[0.18em] text-slate-400 uppercase mb-3">
              Silence Intervals
            </p>
            <div className="relative pl-4 border-l border-emerald-500/35 space-y-2.5">
              {journey.dormancyPeriods.slice(0, 3).map((period, idx) => (
                <div key={idx} className="relative flex items-center justify-between text-xs sm:text-sm font-mono gap-3">
                  <span className="absolute -left-[21px] w-2 h-2 rounded-full bg-emerald-400" />
                  <span className="text-slate-200">
                    {new Date(period.start).getFullYear()} to {new Date(period.end).getFullYear()}
                  </span>
                  <span className="text-slate-400 shrink-0">{period.days}d dormant</span>
                </div>
              ))}
            </div>
          </TextReveal>
        )}

        <TextReveal delay={0.3} className="pt-4 border-t border-white/10">
          <div className="flex items-center justify-between gap-3 mb-2.5">
            <p className="text-xs font-mono tracking-[0.18em] text-slate-400 uppercase">
              Current Reality
            </p>
            <span className="text-xs font-mono text-emerald-400 truncate">
              {journey.currentReality.overallContrast}
            </span>
          </div>

          {journey.currentReality.recentGames.length === 0 ? (
            <p className="text-sm font-mono text-slate-400">No activity in the last 14 days.</p>
          ) : (
            <div className="space-y-2">
              {journey.currentReality.recentGames.slice(0, 3).map((game) => (
                <div key={game.name} className="flex items-center justify-between text-sm font-mono gap-3">
                  <span className="text-slate-100 truncate">{game.name}</span>
                  <span className="text-slate-400 shrink-0 text-xs uppercase">{game.contrast}</span>
                </div>
              ))}
            </div>
          )}
        </TextReveal>
      </div>

      <TextReveal
        delay={0.35}
        className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono tracking-[0.16em] text-slate-400 uppercase shrink-0"
      >
        <span>Timeline Excavated</span>
        <span>Next: 2026 Recap</span>
      </TextReveal>
    </PhaseShell>
  );
}
