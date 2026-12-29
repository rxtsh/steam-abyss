'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PhaseShell } from '@/components/ui/PhaseShell';
import { TextReveal } from '@/components/effects/TextReveal';

interface IntroCardProps {
  personaName: string;
  avatarUrl?: string;
}

const CHAPTERS = [
  { num: '01', label: 'The Abyss Oracle', dot: 'bg-purple-500' },
  { num: '02', label: 'Achievement Archaeologist', dot: 'bg-amber-500' },
  { num: '03', label: 'Social Constellation', dot: 'bg-cyan-500' },
  { num: '04', label: 'The Gaming Journey', dot: 'bg-emerald-500' },
  { num: '05', label: '2026 Recap', dot: 'bg-rose-500' },
  { num: '06', label: 'Playstyle DNA', dot: 'bg-indigo-500' },
];

export function IntroCard({ personaName, avatarUrl }: IntroCardProps) {
  return (
    <PhaseShell accent="neutral">
      <TextReveal
        delay={0.05}
        className="flex items-center justify-between pb-3 border-b border-white/10 text-xs font-mono tracking-[0.16em] text-slate-400 uppercase shrink-0"
      >
        <div className="flex items-center gap-2.5 min-w-0">
          {avatarUrl && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={avatarUrl}
              alt={personaName}
              className="w-7 h-7 rounded-full object-cover border border-white/25 shrink-0"
            />
          )}
          <span className="truncate text-slate-100">{personaName}</span>
        </div>
        <span className="shrink-0">00 / 06</span>
      </TextReveal>

      <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar py-6 flex flex-col justify-center">
        <TextReveal delay={0.1}>
          <p className="text-xs font-mono tracking-[0.22em] text-slate-400 uppercase mb-3">
            A Profile Monograph
          </p>
        </TextReveal>

        <TextReveal delay={0.15}>
          <h1 className="text-6xl sm:text-7xl font-black tracking-tighter leading-[0.88] text-white uppercase">
            STEAM
            <br />
            ABYSS
          </h1>
        </TextReveal>

        <TextReveal delay={0.2}>
          <p className="mt-5 font-serif italic text-xl sm:text-2xl text-slate-300 max-w-md leading-snug">
            Six chapters of obsession, silence, and time spent in the dark.
          </p>
        </TextReveal>

        <TextReveal delay={0.25} className="mt-8 pt-6 border-t border-white/10 space-y-2.5">
          {CHAPTERS.map((chapter) => (
            <div
              key={chapter.num}
              className="flex items-center gap-3 text-xs font-mono tracking-[0.14em] text-slate-300 uppercase"
            >
              <span className={`w-2 h-2 rounded-full shrink-0 ${chapter.dot}`} />
              <span className="text-slate-400">{chapter.num}</span>
              <span>{chapter.label}</span>
            </div>
          ))}
        </TextReveal>
      </div>

      <TextReveal
        delay={0.3}
        className="flex items-center justify-between pt-4 border-t border-white/10 shrink-0"
      >
        <span className="text-xs font-mono tracking-[0.16em] text-slate-400 uppercase">
          Swipe to enter
        </span>
        <motion.div
          animate={{ x: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="text-slate-200"
        >
          <ArrowRight className="w-4 h-4" />
        </motion.div>
      </TextReveal>
    </PhaseShell>
  );
}
