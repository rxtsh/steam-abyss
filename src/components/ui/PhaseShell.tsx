'use client';

import { ReactNode } from 'react';

export type PhaseAccent =
  | 'neutral'
  | 'purple'
  | 'amber'
  | 'cyan'
  | 'emerald'
  | 'rose'
  | 'indigo';

interface PhaseShellProps {
  accent?: PhaseAccent;
  children: ReactNode;
  className?: string;
}

const BORDER_MAP: Record<PhaseAccent, string> = {
  neutral: 'border-white/15',
  purple: 'border-purple-500/35',
  amber: 'border-amber-500/35',
  cyan: 'border-cyan-500/35',
  emerald: 'border-emerald-500/35',
  rose: 'border-rose-500/35',
  indigo: 'border-indigo-500/35',
};

const TOP_LINE_MAP: Record<PhaseAccent, string> = {
  neutral: 'from-transparent via-white/30 to-transparent',
  purple: 'from-transparent via-purple-500/70 to-transparent',
  amber: 'from-transparent via-amber-500/70 to-transparent',
  cyan: 'from-transparent via-cyan-500/70 to-transparent',
  emerald: 'from-transparent via-emerald-500/70 to-transparent',
  rose: 'from-transparent via-rose-500/70 to-transparent',
  indigo: 'from-transparent via-indigo-500/70 to-transparent',
};

export function PhaseShell({ accent = 'neutral', children, className = '' }: PhaseShellProps) {
  return (
    <div
      className={`relative w-full h-full bg-[#0A0A0F] border ${BORDER_MAP[accent]} rounded-none md:rounded-2xl p-6 sm:p-9 flex flex-col justify-between overflow-hidden ${className}`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r ${TOP_LINE_MAP[accent]}`}
      />
      {children}
    </div>
  );
}
