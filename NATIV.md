# Prvky appky namiesto importu (19. 12., používateľ: „nech z toho vzniknú moje prvky… dxf, ifc a všetko ostatné je potom zbytočné“)

Rozhodnutia používateľa:
- Import sa JEDNORAZOVO premení na prvky appky; potom zákazka nepotrebuje .ifc / .dxf / .json.
- Väzník appky = presne to, čo príde z Pamiru (prúty, plechy) – „nech to vždy korešponduje“.
- Premeniť aj staré zákazky (26ZK157): automatické spoje sa spravia nanovo, ručné úpravy na väzníkoch z importu sa stratia (súhlasil).
- Pôvodný tvar steny z importu netreba (d.iw zrušiť) – stena = os, hrúbka, výška.

Stav 19. 12. (nasadené): premena beží pri otvorení zákazky (rola s právom zápisu), raz. Overené na 26ZK157 (lokálne):
- väzníky 84/84, odchýlka 0,03 mm; strecha = roviny z IFC (presne na vrchu horných pásov – profil V8/V14 0 mm); steny + 4 stĺpy ako steny appky; zavetrenie a podpery z uloženého modelu;
- statika (F5) rovnaké výsledky ako z importu (drobné rozdiely len kde pomúrnica podľa pravidiel appky);
- výber / posun / kópia / zmazanie / Ctrl+Z väzníka, dvojklik = statika väzníka; 2D: názvy prvkov, roviny bez prekrytia.
- 19. 12. upratovanie: stará cesta importu je z programu preč (steny z importu, strecha z Pamiru, vz_natoff). Zákazka bez SP.nat sa pri otvorení premení; pri „len čítanie“ len v pamäti (neuloží sa). Načítanie: `app/nacitanie.js`, geometria prvkov: `model/prvky.js`.

Kroky:
1. Väzník appky: `natyp.js` – typ (tvar v miestnych súradniciach, hranol = 2D obrys + z0/z1) + kus (poloha M z osi A–B).
   Overené: `node test/natyp_zhoda.mjs` – model z prvkov appky = model z IFC (84 ks, odchýlka 0,03 mm, typy zhodné).
   Ďalej: uloženie typov mimo spojov (server op vt_load / vt_save, gzip), kus v SP.drw {itr:1, tid, A, B, mark}, drwAsm → asmOfNat, ochrany v kreslení (d.itr).
2. Steny a stĺpy bez importu (stĺp = krátka stena; bez d.iw).
3. Strecha appky z obrysu a sklonov (zr 'val', výška na vrch horných pásov).
4. Zavetrenie, podpery (supports) – zatiaľ v uloženom modeli; neskôr vlastné prvky.
5. Načítanie zákazky s SP.nat = 1 bez podkladov; spoje a statika nanovo; 26ZK157.
