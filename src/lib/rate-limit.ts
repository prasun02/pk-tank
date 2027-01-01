interface RateLimitEntry {
  timestamps: number[];
}

const buckets = new Map<string, RateLimitEntry>();

/**
 * In-memory sliding-window rate limiter for API routes.
 * Protects public inquiry forms and admin login endpoints from abuse.
 */
export function checkRateLimit(
  key: string,
  maxRequests: number,
  windowMs: number
): { allowed: boolean; remaining: number; retryAfterSeconds: number } {
  const now = Date.now();
  const windowStart = now - windowMs;

  const entry = buckets.get(key) ?? { timestamps: [] };
  entry.timestamps = entry.timestamps.filter((ts) => ts > windowStart);

  if (entry.timestamps.length >= maxRequests) {
    const oldestInWindow = entry.timestamps[0] ?? now;
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldestInWindow + windowMs - now) / 1000)
    );
    buckets.set(key, entry);
    return { allowed: false, remaining: 0, retryAfterSeconds };
  }

  entry.timestamps.push(now);
  buckets.set(key, entry);

  // Periodic lightweight cleanup to prevent unbounded growth
  if (buckets.size > 2000) {
    for (const [k, v] of buckets.entries()) {
      const active = v.timestamps.filter((ts) => ts > windowStart);
      if (active.length === 0) buckets.delete(k);
    }
  }

  return {
    allowed: true,
    remaining: Math.max(0, maxRequests - entry.timestamps.length),
    retryAfterSeconds: 0,
  };
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  const realIp = request.headers.get("x-real-ip");
  if (realIp) return realIp.trim();
  return "local";
}

/**
 * Validates that public form submissions did not trip the honeypot or
 * submit impossibly fast (< 1.2s, common for automated bots).
 */
export function evaluateSpamSignals(
  honeypot: string | undefined,
  formStartedAt: number | undefined
): { isSpam: boolean; reason?: string } {
  if (honeypot && honeypot.trim().length > 0) {
    return { isSpam: true, reason: "honeypot" };
  }
  if (typeof formStartedAt === "number" && formStartedAt > 0) {
    const elapsedMs = Date.now() - formStartedAt;
    if (elapsedMs >= 0 && elapsedMs < 1200) {
      return { isSpam: true, reason: "too_fast" };
    }
  }
  return { isSpam: false };
}
