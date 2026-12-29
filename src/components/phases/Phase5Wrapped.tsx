'use client';

import { PhaseShell } from '@/components/ui/PhaseShell';
import { TextReveal } from '@/components/effects/TextReveal';
import { CountUp } from '@/components/effects/CountUp';
import { PhaseTitleGraphic } from '@/components/effects/PhaseTitleGraphic';

export interface YearWrappedData {
  gamesPlayedCount: number;
  totalHoursThisYear: number;
  isAllTimeFallback?: boolean;
  topGames: Array<{
    appid: number;
    name: string;
    hours: number;
  }>;
}

interface Phase5WrappedProps {
  wrapped: YearWrappedData;
  review?: string;
}

export function Phase5Wrapped({ wrapped, review }: Phase5WrappedProps) {
  const topGame = wrapped.topGames[0];
  const scopeLabel = wrapped.isAllTimeFallback ? 'All-Time Top' : '2026 Recap';

  return (
    <PhaseShell accent="rose">
      <TextReveal
        delay={0.05}
        className="flex items-center justify-between gap-3 pb-3 border-b border-white/10 shrink-0"
      >
        <span className="text-xs font-mono tracking-[0.16em] text-rose-400 uppercase truncate">
          PHASE 05 / 06 — {scopeLabel}
        </span>
        <span className="text-xs font-mono tracking-[0.15em] text-slate-400 uppercase shrink-0">
          Wrapped
        </span>
      </TextReveal>

      <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar py-5 flex flex-col justify-center gap-5">
        <TextReveal delay={0.1} className="flex items-start justify-between gap-4 pb-4 border-b border-white/10">
          <div className="min-w-0">
            <p className="text-xs font-mono tracking-[0.18em] text-slate-400 uppercase mb-1.5">
              Your #1 Obsession
            </p>
            {topGame ? (
              <div>
                <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-[1.02]">
                  {topGame.name}
                </h2>
                <p className="mt-1.5 text-xs font-mono text-rose-400 uppercase tracking-[0.14em]">
                  <CountUp value={topGame.hours} decimals={1} suffix=" hrs lifetime on Steam" />
                </p>
              </div>
            ) : (
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-300 leading-[1.02]">
                Radio Silence
              </h2>
            )}
          </div>
          <PhaseTitleGraphic phase={5} title={topGame?.name ?? 'wrapped'} />
        </TextReveal>

        {review && (
          <TextReveal delay={0.15}>
            <blockquote className="font-serif italic text-lg sm:text-xl text-slate-100 leading-relaxed border-l-2 border-rose-500/70 pl-4">
              &ldquo;{review}&rdquo;
            </blockquote>
          </TextReveal>
        )}

        <TextReveal delay={0.2} className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10 font-mono">
          <div>
            <span className="text-xs tracking-[0.14em] text-slate-400 uppercase block">
              {wrapped.isAllTimeFallback ? 'Games Played' : 'Played in 2026'}
            </span>
            <span className="text-2xl font-bold text-white">
              {wrapped.gamesPlayedCount}
            </span>
          </div>
          <div>
            <span className="text-xs tracking-[0.14em] text-slate-400 uppercase block">
              Total Hours
            </span>
            <span className="text-2xl font-bold text-rose-400">
              <CountUp value={wrapped.totalHoursThisYear} decimals={0} suffix="h" />
            </span>
          </div>
        </TextReveal>

        {wrapped.topGames.length > 0 && (
          <TextReveal delay={0.25} className="pt-4 border-t border-white/10">
            <p className="text-xs font-mono tracking-[0.18em] text-slate-400 uppercase mb-3">
              Heavy Rotation
            </p>
            <div className="space-y-3">
              {wrapped.topGames.slice(0, 3).map((game, idx) => {
                const maxHours = wrapped.topGames[0]?.hours || 1;
                const widthPct = Math.max(6, Math.round((game.hours / maxHours) * 100));
                return (
                  <div key={game.appid} className="space-y-1.5">
                    <div className="flex items-center justify-between text-sm font-mono gap-3">
                      <span className="text-slate-100 truncate">
                        <span className="text-rose-400 mr-2">0{idx + 1}</span>
                        {game.name}
                      </span>
                      <span className="text-slate-400 shrink-0">{game.hours.toFixed(0)}h</span>
                    </div>
                    <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-rose-500 rounded-full"
                        style={{ width: `${widthPct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </TextReveal>
        )}
      </div>

      <TextReveal
        delay={0.3}
        className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono tracking-[0.16em] text-slate-400 uppercase shrink-0"
      >
        <span>{scopeLabel}</span>
        <span>Next: Playstyle DNA</span>
      </TextReveal>
    </PhaseShell>
  );
}
