import { neon } from "@neondatabase/serverless";

export function getDb() {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL environment variable is not set.");
  }
  return neon(process.env.DATABASE_URL);
}

export async function ensureTablesExist() {
  const sql = getDb();
  await sql`
    CREATE TABLE IF NOT EXISTS users (
      id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      email       TEXT NOT NULL UNIQUE,
      name        TEXT NOT NULL,
      company     TEXT NOT NULL,
      token       UUID NOT NULL UNIQUE DEFAULT gen_random_uuid(),
      plan        TEXT NOT NULL DEFAULT 'trial',
      created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      expires_at  TIMESTAMPTZ NOT NULL DEFAULT (NOW() + INTERVAL '14 days')
    )
  `;
}
