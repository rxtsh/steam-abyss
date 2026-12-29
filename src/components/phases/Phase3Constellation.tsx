'use client';

import { PhaseShell } from '@/components/ui/PhaseShell';
import { TextReveal } from '@/components/effects/TextReveal';
import { CountUp } from '@/components/effects/CountUp';
import { PhaseTitleGraphic } from '@/components/effects/PhaseTitleGraphic';
import type { SocialConstellationResult } from '@/services/social';

interface Phase3ConstellationProps {
  social: SocialConstellationResult;
  review?: string;
}

export function Phase3Constellation({ social, review }: Phase3ConstellationProps) {
  const activeRatio =
    social.totalFriends > 0 ? Math.max(0, Math.min(100, 100 - social.dormantPercentage)) : 0;

  return (
    <PhaseShell accent="cyan">
      <TextReveal
        delay={0.05}
        className="flex items-center justify-between gap-3 pb-3 border-b border-white/10 shrink-0"
      >
        <span className="text-xs font-mono tracking-[0.16em] text-cyan-400 uppercase truncate">
          PHASE 03 / 06 — CONSTELLATION
        </span>
        <span className="text-xs font-mono tracking-[0.15em] text-slate-400 uppercase shrink-0">
          {social.status}
        </span>
      </TextReveal>

      <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar py-5 flex flex-col justify-center gap-5">
        <TextReveal delay={0.1} className="flex items-start justify-between gap-4 pb-4 border-b border-white/10">
          <div className="min-w-0">
            <p className="text-xs font-mono tracking-[0.18em] text-slate-400 uppercase mb-1.5">
              Social Archetype
            </p>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-[1.02]">
              {social.classification}
            </h2>
          </div>
          <PhaseTitleGraphic phase={3} title={social.classification} />
        </TextReveal>

        <TextReveal delay={0.15}>
          <blockquote className="font-serif italic text-lg sm:text-xl text-slate-100 leading-relaxed border-l-2 border-cyan-500/70 pl-4">
            &ldquo;{review || social.classificationDescription}&rdquo;
          </blockquote>
        </TextReveal>

        <TextReveal delay={0.2} className="pt-4 border-t border-white/10 space-y-3 font-mono">
          <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-cyan-500 rounded-full"
              style={{ width: `${social.totalFriends > 0 ? Math.max(4, activeRatio) : 0}%` }}
            />
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <span className="text-xs tracking-[0.14em] text-slate-400 uppercase block">
                In Orbit
              </span>
              <span className="text-2xl font-bold text-white">
                <CountUp value={social.totalFriends} />
              </span>
            </div>
            <div>
              <span className="text-xs tracking-[0.14em] text-slate-400 uppercase block">
                Active
              </span>
              <span className="text-2xl font-bold text-cyan-400">
                <CountUp value={social.activeCount} />
              </span>
            </div>
            <div>
              <span className="text-xs tracking-[0.14em] text-slate-400 uppercase block">
                Ghosts
              </span>
              <span className="text-2xl font-bold text-slate-300">
                <CountUp value={social.dormantCount} />
              </span>
            </div>
          </div>
        </TextReveal>

        {social.ancientBond && (
          <TextReveal delay={0.25} className="pt-4 border-t border-white/10 space-y-3">
            <p className="text-xs font-mono tracking-[0.18em] text-cyan-400 uppercase">
              Ancient Bond
            </p>
            <div className="flex items-center gap-4">
              {social.ancientBond.avatarfull && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={social.ancientBond.avatarfull}
                  alt={social.ancientBond.personaname}
                  className="w-12 h-12 rounded-full object-cover border border-cyan-500/40 shrink-0"
                />
              )}
              <div className="min-w-0">
                <p className="text-base font-semibold text-white truncate">
                  {social.ancientBond.personaname}
                </p>
                <p className="text-xs font-mono text-slate-300">
                  {social.ancientBond.yearsOfFriendship.toFixed(1)} years in orbit
                </p>
              </div>
            </div>
          </TextReveal>
        )}

        {social.topFriends.length > 1 && (
          <TextReveal delay={0.3} className="pt-4 border-t border-white/10">
            <p className="text-xs font-mono tracking-[0.18em] text-slate-400 uppercase mb-2.5">
              Longstanding Orbit
            </p>
            <div className="space-y-2">
              {social.topFriends.slice(1, 4).map((friend) => (
                <div
                  key={friend.steamid}
                  className="flex items-center justify-between text-sm font-mono gap-3"
                >
                  <span className="text-slate-200 truncate">{friend.personaname}</span>
                  <span className="text-slate-400 shrink-0">
                    {friend.yearsOfFriendship.toFixed(1)}y
                  </span>
                </div>
              ))}
            </div>
          </TextReveal>
        )}
      </div>

      <TextReveal
        delay={0.35}
        className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono tracking-[0.16em] text-slate-400 uppercase shrink-0"
      >
        <span>{social.dormantPercentage.toFixed(0)}% Dormant</span>
        <span>Next: Journey</span>
      </TextReveal>
    </PhaseShell>
  );
}
