import "server-only";
import { createHash } from "node:crypto";
import { db } from "@/lib/db";
import { trustedClientIp } from "@/lib/security";

const WINDOW_MS = 15 * 60 * 1000;
let nextCleanup = 0;

async function consume(key: string, limit: number, windowMs: number, now: Date) {
  const digest = createHash("sha256").update(key).digest("hex");
  const expires = new Date(now.getTime() + windowMs);
  const rows = await db.$queryRaw<{ count: number }[]>`
    INSERT INTO "login_rate_buckets" ("key", "count", "expiresAt") VALUES (${digest}, 1, ${expires})
    ON CONFLICT ("key") DO UPDATE SET
      "count" = CASE WHEN "login_rate_buckets"."expiresAt" <= ${now} THEN 1 ELSE LEAST("login_rate_buckets"."count" + 1, 100000) END,
      "expiresAt" = CASE WHEN "login_rate_buckets"."expiresAt" <= ${now} THEN ${expires} ELSE "login_rate_buckets"."expiresAt" END
    RETURNING "count"`;
  return rows[0].count <= limit;
}

export async function consumeLoginAttempt(email: string, headers: Pick<Headers, "get">): Promise<boolean> {
  const now = new Date();
  if (now.getTime() >= nextCleanup) {
    await db.loginRateBucket.deleteMany({ where: { expiresAt: { lte: now } } });
    nextCleanup = now.getTime() + 60_000;
  }
  const ip = trustedClientIp(headers);
  // Account limits survive instance changes and do not depend on client-supplied IPs.
  const source = await consume(ip ? `ip:${ip}` : "untrusted-ingress", ip ? 30 : 60, 60_000, now);
  if (!source) return false;
  return consume(`account:${email}`, 5, WINDOW_MS, now);
}
