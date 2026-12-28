// src/components/ui/AccountAge.tsx
'use client';

import { useEffect, useState } from 'react';

export function AccountAge({ timecreated }: { timecreated: number | undefined }) {
  //Initialize as null to ensure server/client initial render matches (prevents hydration mismatch)
  const [days, setDays] = useState<number | null>(null);

  useEffect(() => {
    if (timecreated) {
      //Calculate relative time ONLY on the client, after mount
      const calculatedDays = Math.floor((Date.now() / 1000 - timecreated) / 86400);
      setDays(calculatedDays);
    }
  }, [timecreated]);

  //Show a deterministic fallback while the client hydrates
  if (days === null) {
    return (
      <span className="text-xs font-mono bg-purple-900/30 text-purple-300 px-2 py-1 rounded animate-pulse">
        Loading...
      </span>
    );
  }

  return (
    <span className="text-xs font-mono bg-purple-900/30 text-purple-300 px-2 py-1 rounded">
      {days} Days in the Abyss
    </span>
  );
}