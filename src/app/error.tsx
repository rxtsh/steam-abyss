'use client';

import Link from 'next/link';
import { PhaseShell } from '@/components/ui/PhaseShell';
import { AbyssParticles } from '@/components/effects/AbyssParticles';

export default function ErrorBoundary({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="relative w-screen h-screen bg-black flex items-center justify-center p-0 md:p-6 overflow-hidden">
      <AbyssParticles />
      <div className="relative z-10 w-full max-w-[640px] h-full md:h-[85vh]">
        <PhaseShell accent="neutral" className="bg-[#0A0A0F]/90 backdrop-blur-sm">
          <div className="flex items-center justify-between pb-3 border-b border-white/10 text-xs font-mono tracking-[0.16em] text-slate-400 uppercase shrink-0">
            <span>Signal Lost</span>
            <span>Error</span>
          </div>
          <div className="my-auto space-y-4 py-6">
            <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-white">
              The Abyss Stared Back.
            </h1>
            <p className="font-serif italic text-lg sm:text-xl text-slate-200 leading-relaxed">
              Something went wrong while fetching your Steam archive.
            </p>
            <div className="pt-4 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={reset}
                className="text-xs font-mono font-semibold tracking-[0.18em] uppercase text-black bg-white hover:bg-slate-200 px-5 py-3 rounded-full transition-colors cursor-pointer"
              >
                Retry
              </button>
              <Link
                href="/"
                className="text-xs font-mono tracking-[0.18em] uppercase text-slate-200 hover:text-white border border-white/20 hover:border-white/50 px-5 py-3 rounded-full transition-colors"
              >
                Home
              </Link>
            </div>
          </div>
          <div className="pt-4 border-t border-white/10 text-xs font-mono tracking-[0.16em] text-slate-400 uppercase shrink-0">
            Steam Abyss
          </div>
        </PhaseShell>
      </div>
    </div>
  );
}
