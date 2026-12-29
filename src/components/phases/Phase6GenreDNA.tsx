'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { PhaseShell } from '@/components/ui/PhaseShell';
import { TextReveal } from '@/components/effects/TextReveal';
import { PhaseTitleGraphic } from '@/components/effects/PhaseTitleGraphic';

export interface PlaystyleAxis {
  label: string;
  value: number;
}

interface Phase6GenreDNAProps {
  axes: PlaystyleAxis[];
  dominantTrait: string;
  review?: string;
}

export function Phase6GenreDNA({ axes, dominantTrait, review }: Phase6GenreDNAProps) {
  const size = 200;
  const center = size / 2;
  const maxRadius = 68;
  const count = axes.length;

  const getPoint = (index: number, ratio: number) => {
    const angle = (Math.PI * 2 * index) / count - Math.PI / 2;
    return {
      x: center + Math.cos(angle) * maxRadius * ratio,
      y: center + Math.sin(angle) * maxRadius * ratio,
    };
  };

  const polygonPoints = axes
    .map((axis, i) => {
      const pt = getPoint(i, Math.max(0.12, axis.value / 100));
      return `${pt.x},${pt.y}`;
    })
    .join(' ');

  return (
    <PhaseShell accent="indigo">
      <TextReveal
        delay={0.05}
        className="flex items-center justify-between gap-3 pb-3 border-b border-white/10 shrink-0"
      >
        <span className="text-xs font-mono tracking-[0.16em] text-indigo-400 uppercase truncate">
          PHASE 06 / 06 — PLAYSTYLE DNA
        </span>
        <span className="text-xs font-mono tracking-[0.15em] text-slate-400 uppercase shrink-0">
          5 Axes
        </span>
      </TextReveal>

      <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar py-5 flex flex-col justify-center gap-5">
        <TextReveal delay={0.1} className="flex items-start justify-between gap-4 pb-4 border-b border-white/10">
          <div className="min-w-0">
            <p className="text-xs font-mono tracking-[0.18em] text-slate-400 uppercase mb-1.5">
              Dominant Signal
            </p>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-[1.02]">
              {dominantTrait}
            </h2>
          </div>
          <PhaseTitleGraphic phase={6} title={dominantTrait} />
        </TextReveal>

        {review && (
          <TextReveal delay={0.15}>
            <blockquote className="font-serif italic text-lg sm:text-xl text-slate-100 leading-relaxed border-l-2 border-indigo-500/70 pl-4">
              &ldquo;{review}&rdquo;
            </blockquote>
          </TextReveal>
        )}

        <TextReveal delay={0.2} className="pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-5 items-center">
          <div className="flex justify-center">
            <svg
              width="200"
              height="180"
              viewBox={`-36 -14 ${size + 72} ${size + 28}`}
              className="overflow-visible"
              aria-hidden="true"
            >
              {[0.33, 0.66, 1].map((ring) => (
                <polygon
                  key={ring}
                  points={axes
                    .map((_, i) => {
                      const pt = getPoint(i, ring);
                      return `${pt.x},${pt.y}`;
                    })
                    .join(' ')}
                  fill="none"
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth="1"
                />
              ))}

              {axes.map((axis, i) => {
                const end = getPoint(i, 1);
                const labelPt = getPoint(i, 1.3);
                return (
                  <g key={axis.label}>
                    <line
                      x1={center}
                      y1={center}
                      x2={end.x}
                      y2={end.y}
                      stroke="rgba(255,255,255,0.12)"
                      strokeWidth="1"
                    />
                    <text
                      x={labelPt.x}
                      y={labelPt.y}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      className="fill-slate-200 text-[11px] font-mono uppercase tracking-wider"
                    >
                      {axis.label}
                    </text>
                  </g>
                );
              })}

              <motion.polygon
                points={polygonPoints}
                fill="rgba(99, 102, 241, 0.28)"
                stroke="#818cf8"
                strokeWidth="2.2"
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: `${center}px ${center}px` }}
              />
            </svg>
          </div>

          <div className="space-y-2.5">
            {axes.map((axis) => (
              <div key={axis.label} className="space-y-1">
                <div className="flex items-center justify-between text-xs sm:text-sm font-mono">
                  <span className="text-slate-200 uppercase tracking-wider">{axis.label}</span>
                  <span className="text-indigo-400 font-semibold">{axis.value}%</span>
                </div>
                <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-indigo-500 rounded-full"
                    style={{ width: `${Math.max(4, axis.value)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </TextReveal>
      </div>

      <TextReveal
        delay={0.25}
        className="pt-4 border-t border-white/10 flex items-center justify-between shrink-0"
      >
        <span className="text-xs font-mono tracking-[0.16em] text-slate-400 uppercase">
          End of Archive
        </span>
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-mono font-semibold tracking-[0.15em] uppercase text-black bg-white hover:bg-slate-200 px-4 py-2 rounded-full transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Try Another</span>
        </Link>
      </TextReveal>
    </PhaseShell>
  );
}
