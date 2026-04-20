-- Automator users table
-- Run this once against your Neon / Supabase Postgres database,
-- or let the API auto-create it on first request via ensureTablesExist().

CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS users (
  id          UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  email       TEXT        NOT NULL UNIQUE,
  name        TEXT        NOT NULL,
  company     TEXT        NOT NULL,
  token       UUID        NOT NULL UNIQUE DEFAULT gen_random_uuid(),
  plan        TEXT        NOT NULL DEFAULT 'trial',
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  expires_at  TIMESTAMPTZ NOT NULL DEFAULT (NOW() + INTERVAL '14 days')
);

CREATE INDEX IF NOT EXISTS users_email_idx ON users (email);
CREATE INDEX IF NOT EXISTS users_token_idx ON users (token);
