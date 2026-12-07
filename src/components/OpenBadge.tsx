"use client";

import { useSyncExternalStore } from "react";
import { openStatus } from "@/lib/calc";

// Ticks once a minute; null on the server so SSR markup never disagrees with the client clock.
const sub = (cb: () => void) => {
  const id = setInterval(cb, 30000);
  return () => clearInterval(id);
};
const snap = () => Math.floor(Date.now() / 60000);
export const useNowMinute = () => useSyncExternalStore(sub, snap, () => null);

export function OpenBadge({ hours, className = "" }: { hours: [string, string][]; className?: string }) {
  const minute = useNowMinute();
  if (minute === null) return <span className={`inline-block h-7 w-28 rounded-full bg-surface ${className}`} aria-hidden />;
  const s = openStatus(hours, new Date(minute * 60000));
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold tabular-nums ${s.open ? "bg-matcha text-canvas" : "bg-surface text-muted"} ${className}`}
    >
      <span className={`size-1.5 rounded-full ${s.open ? "bg-canvas" : "bg-berry"}`} aria-hidden />
      {s.open ? "Open" : "Closed"} · {s.label}
    </span>
  );
}

/** ISO date `days` from now, for <input type="date" min>. Undefined during SSR. */
export function useIsoDateIn(days: number) {
  const m = useNowMinute();
  return m === null ? undefined : new Date(m * 60000 + days * 86400000).toISOString().slice(0, 10);
}
