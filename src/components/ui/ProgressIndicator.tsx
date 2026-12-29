'use client';

import { motion } from 'framer-motion';

interface ProgressIndicatorProps {
  total: number;
  current: number;
  onSelect?: (index: number) => void;
}

const ACCENT_COLORS = [
  'bg-slate-200', // Intro
  'bg-purple-500', // Phase 1
  'bg-amber-500', // Phase 2
  'bg-cyan-500', // Phase 3
  'bg-emerald-500', // Phase 4
  'bg-rose-500', // Phase 5
  'bg-indigo-500', // Phase 6
];

export function ProgressIndicator({ total, current, onSelect }: ProgressIndicatorProps) {
  return (
    <div className="flex items-center justify-center gap-2 py-4 px-6 z-20">
      {Array.from({ length: total }).map((_, idx) => {
        const isActive = idx === current;
        const activeColor = ACCENT_COLORS[idx] ?? 'bg-white';

        return (
          <button
            key={idx}
            type="button"
            onClick={() => onSelect?.(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            className="p-1 focus:outline-none cursor-pointer"
          >
            <motion.div
              className={`h-1 rounded-full transition-colors duration-300 ${
                isActive ? activeColor : 'bg-white/20 hover:bg-white/35'
              }`}
              animate={{
                width: isActive ? 28 : 8,
              }}
              transition={{
                type: 'spring',
                stiffness: 320,
                damping: 28,
              }}
            />
          </button>
        );
      })}
    </div>
  );
}
