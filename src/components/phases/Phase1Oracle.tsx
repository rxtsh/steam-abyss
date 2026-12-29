'use client';

import { PhaseShell } from '@/components/ui/PhaseShell';
import { TextReveal } from '@/components/effects/TextReveal';
import { CountUp } from '@/components/effects/CountUp';
import { AccountAge } from '@/components/ui/AccountAge';
import { PhaseTitleGraphic } from '@/components/effects/PhaseTitleGraphic';
import type { VibeCheckResult } from '@/services/vibe-check';
import type { AIProfileAnalysis } from '@/services/ai-analyzer';

interface Phase1OracleProps {
  vibe: VibeCheckResult;
  aiAnalysis: AIProfileAnalysis;
  timecreated?: number;
}

export function Phase1Oracle({ vibe, aiAnalysis, timecreated }: Phase1OracleProps) {
  const playedRatio = Math.max(0, Math.min(100, 100 - vibe.backlogRatio));

  return (
    <PhaseShell accent="purple">
      <TextReveal
        delay={0.05}
        className="flex items-center justify-between gap-3 pb-3 border-b border-white/10 shrink-0"
      >
        <span className="text-xs font-mono tracking-[0.16em] text-purple-400 uppercase truncate">
          PHASE 01 / 06 — ORACLE
        </span>
        <AccountAge timecreated={timecreated} />
      </TextReveal>

      <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar py-5 flex flex-col justify-center gap-5">
        <TextReveal delay={0.1} className="flex items-start justify-between gap-4 pb-4 border-b border-white/10">
          <div className="min-w-0">
            <p className="text-xs font-mono tracking-[0.18em] text-slate-400 uppercase mb-1.5">
              Archetype
            </p>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-[1.02] text-white">
              {aiAnalysis.gamingClass}
            </h2>
          </div>
          <PhaseTitleGraphic phase={1} title={aiAnalysis.gamingClass} />
        </TextReveal>

        <TextReveal delay={0.15}>
          <blockquote className="font-serif italic text-lg sm:text-xl text-slate-100 leading-relaxed border-l-2 border-purple-500/70 pl-4">
            &ldquo;{aiAnalysis.vibeDescription}&rdquo;
          </blockquote>
        </TextReveal>

        <TextReveal delay={0.2} className="pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <p className="text-xs font-mono tracking-[0.16em] text-purple-400 uppercase mb-1">
              Hidden Trait
            </p>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              {aiAnalysis.hiddenTrait}
            </p>
          </div>
          <div>
            <p className="text-xs font-mono tracking-[0.16em] text-slate-400 uppercase mb-1">
              Abyssal Advice
            </p>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              {aiAnalysis.abyssalAdvice}
            </p>
          </div>
        </TextReveal>

        <TextReveal delay={0.25} className="pt-4 border-t border-white/10 space-y-3 font-mono">
          <div className="flex items-center justify-between text-xs text-slate-400 uppercase tracking-[0.14em]">
            <span>Played {playedRatio.toFixed(0)}%</span>
            <span>Backlog {vibe.backlogRatio.toFixed(0)}%</span>
          </div>
          <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-purple-500 rounded-full"
              style={{ width: `${Math.max(4, playedRatio)}%` }}
            />
          </div>
          <div className="grid grid-cols-3 gap-3 pt-1">
            <div>
              <span className="text-xs tracking-[0.14em] text-slate-400 uppercase block">
                Games
              </span>
              <span className="text-2xl font-bold text-white">
                <CountUp value={vibe.totalGames} />
              </span>
            </div>
            <div>
              <span className="text-xs tracking-[0.14em] text-slate-400 uppercase block">
                Hours
              </span>
              <span className="text-2xl font-bold text-white">
                <CountUp value={vibe.totalPlaytimeHours} decimals={0} />
              </span>
            </div>
            <div>
              <span className="text-xs tracking-[0.14em] text-slate-400 uppercase block">
                Backlog
              </span>
              <span className="text-2xl font-bold text-purple-400">
                <CountUp value={vibe.backlogRatio} suffix="%" />
              </span>
            </div>
          </div>
        </TextReveal>
      </div>

      <TextReveal
        delay={0.3}
        className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono tracking-[0.16em] text-slate-400 uppercase shrink-0"
      >
        <span>Soul Scanned</span>
        <span>Next: Achievements</span>
      </TextReveal>
    </PhaseShell>
  );
}
