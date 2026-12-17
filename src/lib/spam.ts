/**
 * Free, best-effort spam checks for the contact form. Used only inside the
 * submitDiscoveryRequest server function.
 */

/** A person cannot read and fill the form faster than this. */
export const MIN_FILL_TIME_MS = 3_000;

const WINDOW_MS = 10 * 60 * 1_000;
const MAX_PER_WINDOW = 5;
const MAX_TRACKED_CLIENTS = 5_000;

// shortcut: in-memory and per serverless instance, so limits reset on cold starts and are not
// shared between instances. Upgrade to a shared store (e.g. a Supabase table or KV) if abuse appears.
const recentByClient = new Map<string, number[]>();

/** Records one attempt for this client and reports whether it is over the limit. */
export function isRateLimited(clientKey: string, now = Date.now()): boolean {
  const recent = (recentByClient.get(clientKey) ?? []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    recentByClient.set(clientKey, recent);
    return true;
  }
  recent.push(now);
  recentByClient.set(clientKey, recent);

  // Keep memory bounded: drop the oldest client when the map grows too large.
  if (recentByClient.size > MAX_TRACKED_CLIENTS) {
    const oldest = recentByClient.keys().next().value;
    if (oldest !== undefined) recentByClient.delete(oldest);
  }
  return false;
}
