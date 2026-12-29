import "server-only";

type Window = { count: number; resetsAt: number };

/**
 * Fixed-window counter held in this process's memory. That suits one Node server.
 * With several instances each keeps its own count; swap in a shared store if that matters.
 */
export function createRateLimiter({ limit, windowMs, maxKeys = 5000 }: { limit: number; windowMs: number; maxKeys?: number }) {
  const windows = new Map<string, Window>();

  /** Counts one use of `key`. Returns 0 if allowed, otherwise the seconds left to wait. */
  return function take(key: string): number {
    const now = Date.now();
    const current = windows.get(key);
    if (current && current.resetsAt > now) {
      if (current.count >= limit) return Math.ceil((current.resetsAt - now) / 1000);
      current.count++;
      return 0;
    }
    if (windows.size >= maxKeys) {
      for (const [k, w] of windows) if (w.resetsAt <= now) windows.delete(k);
      // Still full of live entries: drop the oldest so memory stays bounded.
      if (windows.size >= maxKeys) windows.delete(windows.keys().next().value!);
    }
    windows.delete(key);
    windows.set(key, { count: 1, resetsAt: now + windowMs });
    return 0;
  };
}
