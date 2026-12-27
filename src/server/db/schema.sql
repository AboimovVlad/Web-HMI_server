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
  device_info TEXT NOT NULL,
  expires_at TIMESTAMPTZ NOT NULL
);

CREATE TABLE components (
  code TEXT PRIMARY KEY, -- CONV_1..5, FLAP_1..2, CHUTE_1..2
  name TEXT NOT NULL,
  kind TEXT NOT NULL CHECK (kind IN ('conveyor', 'flap', 'chute')),
  initial_state JSONB NOT NULL DEFAULT '{}'::jsonb
);

CREATE TABLE activity_logs (
  id BIGSERIAL PRIMARY KEY,
  component_code TEXT REFERENCES components(code) ON DELETE SET NULL,
  status TEXT NOT NULL CHECK (status IN ('event', 'error', 'resolved')),
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
