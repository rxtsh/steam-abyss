'use client';

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { PhaseShell } from '@/components/ui/PhaseShell';
import { TextReveal } from '@/components/effects/TextReveal';
import { AbyssParticles } from '@/components/effects/AbyssParticles';

export function SteamInputScreen() {
  const router = useRouter();
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    setLoading(true);
    setError(null);

    try {
      const res = await fetch(`/api/resolve-steam?input=${encodeURIComponent(input.trim())}`);
      const data = await res.json();

      if (!res.ok || !data.steamId) {
        setError(data.error || 'Could not resolve Steam profile.');
        setLoading(false);
        return;
      }

      router.push(`/?id=${encodeURIComponent(data.steamId)}`);
    } catch {
      setError('Network error while resolving Steam profile.');
      setLoading(false);
    }
  };

  return (
    <div className="relative w-screen h-screen bg-black flex items-center justify-center p-0 md:p-6 overflow-hidden">
      <AbyssParticles />

      <div className="relative z-10 w-full max-w-[640px] h-full md:h-[85vh]">
        <PhaseShell accent="neutral" className="bg-[#0A0A0F]/90 backdrop-blur-sm">
          <TextReveal
            delay={0.05}
            className="flex items-center justify-between pb-3 border-b border-white/10 text-xs font-mono tracking-[0.16em] text-slate-400 uppercase shrink-0"
          >
            <span>Archive // 2026</span>
            <span>Public Profiles</span>
          </TextReveal>

          <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar py-8 flex flex-col justify-center">
            <TextReveal delay={0.1}>
              <h1 className="text-6xl sm:text-7xl font-black tracking-tighter leading-[0.88] text-white uppercase">
                STEAM
                <br />
                ABYSS
              </h1>
            </TextReveal>

            <TextReveal delay={0.15}>
              <p className="mt-5 font-serif italic text-xl sm:text-2xl text-slate-300 max-w-md leading-snug">
                Enter a Steam profile URL, custom username, or 64-bit ID to excavate the archive.
              </p>
            </TextReveal>

            <TextReveal delay={0.2} className="mt-10">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="steam-input"
                    className="block text-xs font-mono tracking-[0.2em] text-slate-400 uppercase mb-3"
                  >
                    Profile URL or Username
                  </label>
                  <input
                    id="steam-input"
                    type="text"
                    value={input}
                    onChange={(e) => {
                      setInput(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="steamcommunity.com/id/gaben or gaben"
                    autoComplete="off"
                    spellCheck={false}
                    className="w-full bg-transparent border-b border-white/25 focus:border-white py-3 text-base sm:text-lg font-mono text-white placeholder:text-slate-500 focus:outline-none transition-colors"
                  />
                  {error && (
                    <p className="mt-2.5 text-xs font-mono text-red-400">{error}</p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    disabled={loading || !input.trim()}
                    className="group inline-flex items-center gap-3 text-xs font-mono font-semibold tracking-[0.18em] uppercase text-black bg-white hover:bg-slate-200 px-5 py-3 rounded-full transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <span>{loading ? 'Resolving...' : 'Enter the Abyss'}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </button>

                  <button
                    type="button"
                    onClick={() => router.push('/?id=76561199157397264')}
                    className="text-xs font-mono tracking-[0.15em] uppercase text-slate-300 hover:text-white border border-white/20 hover:border-white/50 px-4 py-3 rounded-full transition-colors cursor-pointer"
                  >
                    Try Sample (codet7)
                  </button>
                </div>
              </form>
            </TextReveal>
          </div>

          <TextReveal
            delay={0.25}
            className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono tracking-[0.16em] text-slate-400 uppercase shrink-0"
          >
            <span>6 Chapters</span>
            <span>Swipeable Monograph</span>
          </TextReveal>
        </PhaseShell>
      </div>
    </div>
  );
}
