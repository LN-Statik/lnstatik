-- Jadro prihlásenia (samostatná databáza „lnstatik-jadro“). Iné časti appky do týchto tabuliek nepíšu ani ich nečítajú.

-- používatelia: heslo len ako odtlačok (PBKDF2 + soľ + tajný kľúč servera), tajomstvo overovacej appky zašifrované
CREATE TABLE pouzivatelia (
  login TEXT PRIMARY KEY,
  meno TEXT NOT NULL,
  rola TEXT NOT NULL CHECK (rola IN ('spravca', 'pouzivatel')),
  heslo_hash TEXT NOT NULL,
  heslo_sol TEXT NOT NULL,
  zmena_hesla INTEGER NOT NULL DEFAULT 0,
  totp_tajne TEXT,
  totp_posledny INTEGER NOT NULL DEFAULT 0,
  aktivny INTEGER NOT NULL DEFAULT 1,
  vytvoreny INTEGER NOT NULL
);

-- zariadenia: verejný kľúč počítača / prehliadača (súkromný kľúč neopustí zariadenie); nové zariadenie čaká na schválenie správcom
CREATE TABLE zariadenia (
  pouzivatel TEXT NOT NULL REFERENCES pouzivatelia(login) ON DELETE CASCADE,
  id TEXT NOT NULL,
  kluc TEXT NOT NULL,
  stav TEXT NOT NULL CHECK (stav IN ('caka', 'povolene', 'zamietnute')),
  popis TEXT NOT NULL DEFAULT '',
  ip TEXT NOT NULL DEFAULT '',
  krajina TEXT NOT NULL DEFAULT '',
  vytvorene INTEGER NOT NULL,
  rozhodnute INTEGER,
  rozhodol TEXT,
  naposledy INTEGER,
  PRIMARY KEY (pouzivatel, id)
);

-- relácie: v databáze len odtlačok tokenu
CREATE TABLE relacie (
  token_hash TEXT PRIMARY KEY,
  pouzivatel TEXT NOT NULL REFERENCES pouzivatelia(login) ON DELETE CASCADE,
  zariadenie TEXT NOT NULL,
  vytvorena INTEGER NOT NULL,
  posledna INTEGER NOT NULL,
  ip TEXT NOT NULL DEFAULT ''
);

-- krátkodobé lístky medzi krokmi prihlásenia (nastavenie overovacej appky, čakanie na schválenie)
CREATE TABLE listky (
  token_hash TEXT PRIMARY KEY,
  ucel TEXT NOT NULL CHECK (ucel IN ('totp', 'caka')),
  pouzivatel TEXT NOT NULL,
  zariadenie TEXT NOT NULL,
  data TEXT NOT NULL DEFAULT '',
  vyprsi INTEGER NOT NULL
);

-- jednorazové výzvy na podpis zariadením
CREATE TABLE vyzvy (
  nonce TEXT PRIMARY KEY,
  vyprsi INTEGER NOT NULL
);

-- neúspešné pokusy (podľa mena aj podľa adresy)
CREATE TABLE pokusy (
  kluc TEXT PRIMARY KEY,
  pocet INTEGER NOT NULL,
  od INTEGER NOT NULL,
  zamknute_do INTEGER NOT NULL DEFAULT 0
);

-- záložné kódy (pri strate mobilu / zariadenia), len odtlačky, každý raz
CREATE TABLE zalozne_kody (
  pouzivatel TEXT NOT NULL REFERENCES pouzivatelia(login) ON DELETE CASCADE,
  kod_hash TEXT NOT NULL,
  pouzity INTEGER,
  PRIMARY KEY (pouzivatel, kod_hash)
);

-- záznam udalostí (prihlásenia, nové zariadenia, schválenia)
CREATE TABLE udalosti (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  cas INTEGER NOT NULL,
  pouzivatel TEXT,
  typ TEXT NOT NULL,
  ip TEXT NOT NULL DEFAULT '',
  detail TEXT NOT NULL DEFAULT ''
);
CREATE INDEX udalosti_cas ON udalosti(cas);
