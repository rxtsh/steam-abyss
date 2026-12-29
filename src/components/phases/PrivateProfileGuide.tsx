'use client';

import Link from 'next/link';
import { ArrowLeft, Lock } from 'lucide-react';
import { PhaseShell } from '@/components/ui/PhaseShell';
import { TextReveal } from '@/components/effects/TextReveal';
import { AbyssParticles } from '@/components/effects/AbyssParticles';

interface PrivateProfileGuideProps {
  steamId: string;
  reason: 'PROFILE_PRIVATE' | 'GAME_DETAILS_PRIVATE' | 'UNKNOWN';
}

export function PrivateProfileGuide({ steamId, reason }: PrivateProfileGuideProps) {
  const isGameDetails = reason === 'GAME_DETAILS_PRIVATE';

  return (
    <div className="relative w-screen h-screen bg-black flex items-center justify-center p-0 md:p-6 overflow-hidden">
      <AbyssParticles />

      <div className="relative z-10 w-full max-w-[640px] h-full md:h-[85vh]">
        <PhaseShell accent="neutral" className="bg-[#0A0A0F]/90 backdrop-blur-sm">
          <TextReveal
            delay={0.05}
            className="flex items-center justify-between pb-3 border-b border-white/10 text-xs font-mono tracking-[0.16em] text-slate-400 uppercase shrink-0"
          >
            <span>Access Denied</span>
            <span className="truncate ml-4">ID // {steamId}</span>
          </TextReveal>

          <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar py-6 flex flex-col justify-center gap-6">
            <TextReveal delay={0.1} className="flex items-center gap-3 text-amber-400">
              <Lock className="w-5 h-5 shrink-0" />
              <span className="text-xs font-mono tracking-[0.18em] uppercase">
                {isGameDetails ? 'Game Details Are Private' : 'Steam Profile Is Private'}
              </span>
            </TextReveal>

            <TextReveal delay={0.15}>
              <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-white leading-tight">
                The Abyss Cannot See You.
              </h1>
              <p className="mt-3 font-serif italic text-lg sm:text-xl text-slate-200 leading-relaxed">
                Steam hides your library and playtime by default. Make your data public for 30 seconds so we can read it.
              </p>
            </TextReveal>

            <TextReveal delay={0.2} className="pt-4 border-t border-white/10 space-y-3">
              <p className="text-xs font-mono tracking-[0.18em] text-slate-400 uppercase">
                How to unlock your profile
              </p>
              <ol className="space-y-2.5 font-mono text-sm text-slate-200">
                <li>
                  <span className="text-white font-semibold mr-2">01.</span>
                  Open Steam → Click your profile name → <span className="text-white">Edit Profile</span>
                </li>
                <li>
                  <span className="text-white font-semibold mr-2">02.</span>
                  Go to <span className="text-white">Privacy Settings</span> on the left menu
                </li>
                <li>
                  <span className="text-white font-semibold mr-2">03.</span>
                  Set <span className="text-white">My Profile</span> to <span className="text-emerald-400">Public</span>
                </li>
                <li>
                  <span className="text-white font-semibold mr-2">04.</span>
                  Set <span className="text-white">Game Details</span> to <span className="text-emerald-400">Public</span>
                </li>
              </ol>
            </TextReveal>

            <TextReveal delay={0.25} className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={`/?id=${encodeURIComponent(steamId)}`}
                className="inline-flex items-center gap-2 text-xs font-mono font-semibold tracking-[0.18em] uppercase text-black bg-white hover:bg-slate-200 px-5 py-3 rounded-full transition-colors"
              >
                Try Again
              </a>
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.18em] uppercase text-slate-200 hover:text-white border border-white/20 hover:border-white/50 px-5 py-3 rounded-full transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Different Profile</span>
              </Link>
            </TextReveal>
          </div>

          <TextReveal
            delay={0.3}
            className="pt-4 border-t border-white/10 text-xs font-mono tracking-[0.16em] text-slate-400 uppercase shrink-0"
          >
            You can switch back to private anytime after.
          </TextReveal>
        </PhaseShell>
      </div>
    </div>
  );
}
