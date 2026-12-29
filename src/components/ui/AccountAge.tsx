'use client';

import { useSyncExternalStore } from 'react';

const emptySubscribe = () => () => {};

export function AccountAge({ timecreated }: { timecreated: number | undefined }) {
  const days = useSyncExternalStore(
    emptySubscribe,
    () => (timecreated ? Math.floor((Date.now() / 1000 - timecreated) / 86400) : null),
    () => null
  );

  if (days === null) {
    return (
      <span className="text-xs font-mono tracking-[0.15em] text-slate-400 uppercase">
        —
      </span>
    );
  }

  return (
    <span className="text-xs font-mono tracking-[0.15em] text-slate-400 uppercase shrink-0">
      {days.toLocaleString()} Days
    </span>
  );
}
