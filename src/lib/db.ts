import "server-only";
import { Pool, type QueryResult, type QueryResultRow } from "pg";

const globalForPg = globalThis as typeof globalThis & {
  vayuPgPool?: Pool;
};

export function getPool(): Pool {
  if (globalForPg.vayuPgPool) return globalForPg.vayuPgPool;

  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL is not configured.");
  }

  const pool = new Pool({
    connectionString,
    max: 10,
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 5_000,
    ssl:
      process.env.DATABASE_SSL === "true"
        ? { rejectUnauthorized: false }
        : undefined,
  });

  pool.on("error", (error) => {
    // Never log the connection string or query parameters.
    console.error("Unexpected PostgreSQL pool error:", error.message);
  });

  globalForPg.vayuPgPool = pool;
  return pool;
}

export async function query<T extends QueryResultRow>(
  text: string,
  params: unknown[] = [],
): Promise<QueryResult<T>> {
  return getPool().query<T>(text, params);
}
