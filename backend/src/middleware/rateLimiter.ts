import { createHash, timingSafeEqual } from "crypto";
import { Request, Response, NextFunction } from "express";
import prisma from "../lib/prisma";
import { env } from "../lib/env";

interface RateLimitOptions {
  /** Separates counters that belong to different endpoints. */
  name: string;
  windowMs: number;
  max: number;
  message: string;
}

const digest = (value: string) => createHash("sha256").update(value).digest();

function getClientIp(req: Request): string {
  const forwardedIp = req.header("x-client-ip");
  const secret = req.header("x-internal-secret");

  // Only the Next.js proxy knows the secret, so nobody else can choose their own IP.
  if (
    forwardedIp &&
    secret &&
    env.internalApiSecret &&
    timingSafeEqual(digest(secret), digest(env.internalApiSecret))
  ) {
    return forwardedIp;
  }
  return req.ip || req.socket.remoteAddress || "unknown";
}

/**
 * Counts hits in PostgreSQL. Serverless instances do not share memory, so an in-process
 * counter would reset on every cold start.
 */
async function countInDatabase(key: string, windowMs: number): Promise<number> {
  const now = Date.now();
  const resetAt = now + windowMs;

  const rows = await prisma.$queryRaw<{ count: number }[]>`
    INSERT INTO "RateLimit" ("key", "count", "resetAt")
    VALUES (${key}, 1, ${resetAt})
    ON CONFLICT ("key") DO UPDATE SET
      "count" = CASE WHEN "RateLimit"."resetAt" <= ${now} THEN 1 ELSE "RateLimit"."count" + 1 END,
      "resetAt" = CASE WHEN "RateLimit"."resetAt" <= ${now} THEN ${resetAt} ELSE "RateLimit"."resetAt" END
    RETURNING "count"`;

  // Occasionally clear expired counters so the table stays small.
  if (Math.random() < 0.02) {
    await prisma.rateLimit.deleteMany({ where: { resetAt: { lt: now } } });
  }
  return rows[0].count;
}

export function createRateLimiter({ name, windowMs, max, message }: RateLimitOptions) {
  const fallback = new Map<string, { count: number; resetAt: number }>();

  const countInMemory = (key: string): number => {
    const now = Date.now();
    for (const [storedKey, entry] of fallback) {
      if (entry.resetAt <= now) fallback.delete(storedKey);
    }
    const entry = fallback.get(key) ?? { count: 0, resetAt: now + windowMs };
    entry.count += 1;
    fallback.set(key, entry);
    return entry.count;
  };

  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    // Hash the address so visitor IPs are never stored.
    const key = `${name}:${digest(`${env.jwtSecret}:${getClientIp(req)}`).toString("hex")}`;

    let count: number;
    try {
      count = await countInDatabase(key, windowMs);
    } catch (error) {
      console.error("[Rate Limiter]: database counter unavailable, using in-memory counter.", error);
      count = countInMemory(key);
    }

    if (count > max) {
      res.setHeader("Retry-After", Math.ceil(windowMs / 1000));
      res.status(429).json({ success: false, error: message });
      return;
    }
    next();
  };
}
