/**
 * Simple in-memory IP-based rate limiter using a sliding window.
 *
 * KNOWN LIMITATION: In-memory state resets on cold starts and does not
 * share across Vercel function instances. This stops obvious scripted abuse
 * but is not bulletproof under distributed load. For production hardening,
 * replace with Vercel KV or Upstash Redis.
 *
 * Applied to POST /api/portfolio only.
 * Limit: 5 requests per IP per hour.
 */

const WINDOW_MS = 60 * 60 * 1000; // 1 hour
const MAX_REQUESTS = 5;

/**
 * @type {Map<string, number[]>}
 * Maps IP address → array of request timestamps within the window
 */
const store = new Map();

/**
 * Checks whether the given IP has exceeded the rate limit.
 * Prunes stale timestamps as a side effect.
 *
 * @param {string} ip
 * @returns {{ allowed: boolean, retryAfterSeconds: number }}
 */
export function checkRateLimit(ip) {
  const now = Date.now();
  const windowStart = now - WINDOW_MS;

  // Get existing timestamps, filter out ones older than the window
  const timestamps = (store.get(ip) ?? []).filter((t) => t > windowStart);

  if (timestamps.length >= MAX_REQUESTS) {
    // Oldest request in the window — when it expires, a new slot opens
    const oldest = timestamps[0];
    const retryAfterMs = oldest + WINDOW_MS - now;
    const retryAfterSeconds = Math.ceil(retryAfterMs / 1000);
    return { allowed: false, retryAfterSeconds };
  }

  // Record this request
  timestamps.push(now);
  store.set(ip, timestamps);

  // Periodically clean up the store to prevent memory growth
  // (runs a sweep roughly every 100 IPs added)
  if (store.size % 100 === 0) {
    for (const [key, times] of store.entries()) {
      const pruned = times.filter((t) => t > windowStart);
      if (pruned.length === 0) {
        store.delete(key);
      } else {
        store.set(key, pruned);
      }
    }
  }

  return { allowed: true, retryAfterSeconds: 0 };
}

/**
 * Extracts the real client IP from a Next.js request.
 * Handles Vercel's x-forwarded-for header.
 *
 * @param {Request} request
 * @returns {string}
 */
export function getClientIp(request) {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  return request.headers.get('x-real-ip') ?? 'unknown';
}
