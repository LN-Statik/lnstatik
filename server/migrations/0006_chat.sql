ALTER TABLE users ADD COLUMN phone TEXT;
ALTER TABLE users ADD COLUMN email TEXT;
CREATE TABLE IF NOT EXISTS messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  at TEXT NOT NULL,
  from_login TEXT NOT NULL,
  to_login TEXT NOT NULL,
  text TEXT NOT NULL,
  read_at TEXT
);
CREATE INDEX IF NOT EXISTS msg_pair ON messages(from_login, to_login, id);
CREATE INDEX IF NOT EXISTS msg_to ON messages(to_login, read_at);
