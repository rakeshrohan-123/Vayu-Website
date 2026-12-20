import "server-only";
import { query } from "@/lib/db";

const WINDOW_SECONDS = 10 * 60;
const MAX_ATTEMPTS = 8;

type RateLimitRow = {
  count: number;
  window_start: Date;
};

export type RateLimitResult = {
  allowed: boolean;
  retryAfterSeconds: number;
};

/**
 * Fixed-window rate limit stored in PostgreSQL so it holds across server
 * instances. The key is an irreversible hash of the client IP.
 */
export async function checkRateLimit(key: string): Promise<RateLimitResult> {
  const { rows } = await query<RateLimitRow>(
    `insert into rate_limits (key, window_start, count)
     values ($1, to_timestamp(floor(extract(epoch from now()) / $2) * $2), 1)
     on conflict (key, window_start)
     do update set count = rate_limits.count + 1
     returning count, window_start`,
    [key, WINDOW_SECONDS],
  );

  const row = rows[0];
  const windowEnd =
    new Date(row.window_start).getTime() + WINDOW_SECONDS * 1000;

  return {
    allowed: row.count <= MAX_ATTEMPTS,
    retryAfterSeconds: Math.max(
      1,
      Math.ceil((windowEnd - Date.now()) / 1000),
    ),
  };
}
