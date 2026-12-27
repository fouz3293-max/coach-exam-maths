const WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_FAILURES = 5;

const failureBuckets = new Map<string, number[]>();

function prune(timestamps: number[], nowMs: number): number[] {
  const cutoff = nowMs - WINDOW_MS;
  return timestamps.filter((ts) => ts >= cutoff);
}

export function isRateLimited(key: string, nowMs = Date.now()): boolean {
  const list = prune(failureBuckets.get(key) ?? [], nowMs);
  failureBuckets.set(key, list);
  return list.length >= MAX_FAILURES;
}

export function recordAuthFailure(key: string, nowMs = Date.now()): void {
  const list = prune(failureBuckets.get(key) ?? [], nowMs);
  list.push(nowMs);
  failureBuckets.set(key, list);
}

export function clearAuthFailures(key: string): void {
  failureBuckets.delete(key);
}
