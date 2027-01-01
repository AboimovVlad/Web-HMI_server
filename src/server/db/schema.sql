CREATE TABLE users (
  id BIGSERIAL PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  user_name TEXT,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('admin', 'operator'))
);

CREATE TABLE refresh_tokens (
  id BIGSERIAL PRIMARY KEY,
  user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  token_hash TEXT NOT NULL UNIQUE,
  device_info TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS activity_logs (
  id BIGSERIAL PRIMARY KEY,
  status TEXT NOT NULL CHECK (status IN ('event', 'fault')),
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_activity_logs_created_at
  ON activity_logs (created_at DESC);

CREATE TABLE IF NOT EXISTS controller_state (
  controller_id TEXT PRIMARY KEY,
  control_mode TEXT NOT NULL DEFAULT 'AUTO' CHECK (control_mode IN ('AUTO', 'MANUAL')),
  sleep_enabled BOOLEAN NOT NULL DEFAULT TRUE,
  ramp_duration_ms INTEGER NOT NULL DEFAULT 3000 CHECK (ramp_duration_ms >= 0),
  last_payload JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);