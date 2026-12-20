-- 20. 12. používateľ: prihlasovacie meno správcu je „l.nagy“, nie „ln“. Ak už konto „ln“ vzniklo, premenuje sa aj so zariadeniami, kódmi a záznamami.
PRAGMA defer_foreign_keys = true;
UPDATE zariadenia SET pouzivatel = 'l.nagy' WHERE pouzivatel = 'ln' AND NOT EXISTS (SELECT 1 FROM pouzivatelia WHERE login = 'l.nagy');
UPDATE relacie SET pouzivatel = 'l.nagy' WHERE pouzivatel = 'ln' AND NOT EXISTS (SELECT 1 FROM pouzivatelia WHERE login = 'l.nagy');
UPDATE zalozne_kody SET pouzivatel = 'l.nagy' WHERE pouzivatel = 'ln' AND NOT EXISTS (SELECT 1 FROM pouzivatelia WHERE login = 'l.nagy');
UPDATE listky SET pouzivatel = 'l.nagy' WHERE pouzivatel = 'ln' AND NOT EXISTS (SELECT 1 FROM pouzivatelia WHERE login = 'l.nagy');
UPDATE udalosti SET pouzivatel = 'l.nagy' WHERE pouzivatel = 'ln' AND NOT EXISTS (SELECT 1 FROM pouzivatelia WHERE login = 'l.nagy');
DELETE FROM pokusy WHERE kluc = 'm:ln';
UPDATE pouzivatelia SET login = 'l.nagy' WHERE login = 'ln' AND NOT EXISTS (SELECT 1 FROM pouzivatelia WHERE login = 'l.nagy');
