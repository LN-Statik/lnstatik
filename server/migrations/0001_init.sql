-- používatelia (prihlásenie iniciálami + vlastným 4-miestnym PIN), relácie, záznamy, hlásenia, audit
CREATE TABLE users (
  login TEXT PRIMARY KEY,          -- iniciály malými písmenami, napr. 'ln'
  name TEXT NOT NULL DEFAULT '',
  role TEXT NOT NULL DEFAULT 'vlastne',  -- predvoľba práv (len na zobrazenie)
  perms TEXT NOT NULL DEFAULT '{}',      -- JSON: konkrétne práva
  pin_hash TEXT,                   -- PBKDF2
  pin_salt TEXT,
  pin_enc TEXT,                    -- PIN zašifrovaný kľúčom servera (admin ho vidí)
  pw_hash TEXT,                    -- celé heslo (administrátor), napr. namiesto iniciál+PIN
  pw_salt TEXT,
  must_change INTEGER NOT NULL DEFAULT 1,  -- pri prvom prihlásení si nastaví vlastný PIN
  active INTEGER NOT NULL DEFAULT 1,
  failed INTEGER NOT NULL DEFAULT 0,
  locked_until INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL,
  last_login TEXT
);
CREATE TABLE sessions (
  token_hash TEXT PRIMARY KEY,
  login TEXT NOT NULL,
  expires_at INTEGER NOT NULL,
  created_at INTEGER NOT NULL,
  ua TEXT
);
CREATE INDEX sessions_login ON sessions(login);
CREATE TABLE items (
  id TEXT PRIMARY KEY,
  ws TEXT NOT NULL,                -- tectum | private
  kind TEXT NOT NULL,
  data TEXT NOT NULL,
  version INTEGER NOT NULL DEFAULT 1,
  updated_at TEXT NOT NULL,
  updated_by TEXT NOT NULL,
  deleted INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX items_ws ON items(ws, updated_at);
CREATE TABLE reports (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  at TEXT NOT NULL,
  login TEXT NOT NULL,
  type TEXT NOT NULL,              -- problem | napad | otazka
  text TEXT NOT NULL,
  page TEXT,
  status TEXT NOT NULL DEFAULT 'nove',   -- nove | riesi_sa | hotove | zamietnute
  note TEXT,
  updated_at TEXT
);
CREATE TABLE audit (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  at TEXT NOT NULL,
  login TEXT NOT NULL,
  item TEXT,
  action TEXT NOT NULL,
  detail TEXT
);
CREATE TABLE rate (
  k TEXT PRIMARY KEY,
  n INTEGER NOT NULL,
  reset_at INTEGER NOT NULL
);
