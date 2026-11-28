-- kontá, ktoré si ešte nenastavili vlastné heslo: dočasné heslo ruší, heslo si nastavia pri prvom prihlásení
UPDATE users SET pin_hash=NULL, pin_salt=NULL, pin_enc=NULL, must_change=0 WHERE must_change=1 AND pw_hash IS NULL;
