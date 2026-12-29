'use client';

import { motion } from 'framer-motion';

interface PhaseTitleGraphicProps {
  phase: 1 | 2 | 3 | 4 | 5 | 6;
  title: string;
}

function hashTitle(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash * 31 + str.charCodeAt(i)) >>> 0;
  }
  return hash;
}

export function PhaseTitleGraphic({ phase, title }: PhaseTitleGraphicProps) {
  const seed = hashTitle(title || `phase-${phase}`);
  const rotation = seed % 45;
  const nodeCount = 3 + (seed % 4);

  if (phase === 1) {
    return (
      <motion.svg
        width="52"
        height="52"
        viewBox="0 0 56 56"
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.45 }}
        className="shrink-0"
        aria-hidden="true"
      >
        <circle cx="28" cy="28" r="24" fill="none" stroke="rgba(168,85,247,0.25)" strokeWidth="1" />
        <circle cx="28" cy="28" r="16" fill="none" stroke="rgba(168,85,247,0.45)" strokeWidth="1" strokeDasharray="3 3" />
        <polygon
          points="28,12 40,28 28,44 16,28"
          fill="rgba(168,85,247,0.14)"
          stroke="#a855f7"
          strokeWidth="1.25"
          transform={`rotate(${rotation} 28 28)`}
        />
        <circle cx="28" cy="28" r="3" fill="#c084fc" />
      </motion.svg>
    );
  }

  if (phase === 2) {
    return (
      <motion.svg
        width="52"
        height="52"
        viewBox="0 0 56 56"
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.45 }}
        className="shrink-0"
        aria-hidden="true"
      >
        <polygon
          points="28,5 48,16.5 48,39.5 28,51 8,39.5 8,16.5"
          fill="rgba(245,158,11,0.08)"
          stroke="rgba(245,158,11,0.45)"
          strokeWidth="1.25"
        />
        <polygon
          points="28,14 40,28 28,42 16,28"
          fill="rgba(245,158,11,0.18)"
          stroke="#f59e0b"
          strokeWidth="1.25"
          transform={`rotate(${rotation} 28 28)`}
        />
        <circle cx="28" cy="28" r="2.5" fill="#fbbf24" />
      </motion.svg>
    );
  }

  if (phase === 3) {
    const nodes = Array.from({ length: nodeCount }, (_, i) => {
      const angle = ((Math.PI * 2) / nodeCount) * i + (seed % 10) * 0.2;
      const r = 14 + ((seed >> i) % 8);
      return {
        x: 28 + Math.cos(angle) * r,
        y: 28 + Math.sin(angle) * r,
      };
    });

    return (
      <motion.svg
        width="52"
        height="52"
        viewBox="0 0 56 56"
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.45 }}
        className="shrink-0"
        aria-hidden="true"
      >
        <circle cx="28" cy="28" r="24" fill="none" stroke="rgba(6,182,212,0.18)" strokeWidth="1" strokeDasharray="2 3" />
        {nodes.map((n, i) => (
          <line
            key={i}
            x1="28"
            y1="28"
            x2={n.x}
            y2={n.y}
            stroke="rgba(6,182,212,0.4)"
            strokeWidth="1"
          />
        ))}
        <circle cx="28" cy="28" r="3.5" fill="#22d3ee" />
        {nodes.map((n, i) => (
          <circle
            key={i}
            cx={n.x}
            cy={n.y}
            r={i === 0 ? 2.5 : 1.8}
            fill={i % 2 === 0 ? '#22d3ee' : 'rgba(148,163,184,0.55)'}
          />
        ))}
      </motion.svg>
    );
  }

  if (phase === 4) {
    const waveHeight = 14 + (seed % 10);
    return (
      <motion.svg
        width="52"
        height="52"
        viewBox="0 0 56 56"
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.45 }}
        className="shrink-0"
        aria-hidden="true"
      >
        <circle cx="28" cy="28" r="24" fill="rgba(16,185,129,0.06)" stroke="rgba(16,185,129,0.3)" strokeWidth="1" />
        <path
          d={`M 9 36 Q 20 ${waveHeight}, 28 28 T 47 18`}
          fill="none"
          stroke="#10b981"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="28" cy="28" r="3" fill="#34d399" />
        <circle cx="47" cy="18" r="2.2" fill="rgba(52,211,153,0.65)" />
      </motion.svg>
    );
  }

  if (phase === 5) {
    return (
      <motion.svg
        width="52"
        height="52"
        viewBox="0 0 56 56"
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.45 }}
        className="shrink-0"
        aria-hidden="true"
      >
        <circle cx="28" cy="28" r="23" fill="rgba(244,63,94,0.08)" stroke="rgba(244,63,94,0.45)" strokeWidth="1.25" />
        <circle cx="28" cy="28" r="15" fill="none" stroke="rgba(244,63,94,0.28)" strokeWidth="1" strokeDasharray="4 3" />
        <circle cx="28" cy="28" r="7" fill="none" stroke="#f43f5e" strokeWidth="1.5" />
        <circle cx="28" cy="28" r="2.2" fill="#fb7185" />
      </motion.svg>
    );
  }

  return (
    <motion.svg
      width="52"
      height="52"
      viewBox="0 0 56 56"
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.45 }}
      className="shrink-0"
      aria-hidden="true"
    >
      <polygon
        points="28,5 50,21 42,47 14,47 6,21"
        fill="rgba(99,102,241,0.08)"
        stroke="rgba(99,102,241,0.4)"
        strokeWidth="1.2"
      />
      <polygon
        points="28,13 42,24 36,41 20,41 14,24"
        fill="rgba(99,102,241,0.2)"
        stroke="#818cf8"
        strokeWidth="1.25"
        transform={`rotate(${rotation / 2} 28 28)`}
      />
      <circle cx="28" cy="28" r="2.5" fill="#a5b4fc" />
    </motion.svg>
  );
}
