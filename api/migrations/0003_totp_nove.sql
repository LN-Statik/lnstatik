-- 20. 12. používateľ: „ak naskenujem znova QR kód, chce mi vytvoriť nové konto“ – tajomstvo overovacej appky sa vytvorí raz a do potvrdenia sa už nemení
ALTER TABLE pouzivatelia ADD COLUMN totp_nove TEXT;
