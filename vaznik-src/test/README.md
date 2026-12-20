# Testy Väzníka (lokálne, prehliadač bez okna)

Žiadne heslá ani dáta zákaziek v repe. Repo je VEREJNÉ.

## Príprava (raz v novej session)
1. `cd vaznik-src/test && npm i` (puppeteer-core, wrangler) – Chrome: `/usr/bin/google-chrome`.
2. Dáta zákaziek do `/tmp/vzdata/<ZK>/` (súbory `<ZK>.pmr`, `<ZK>.mxf`, `<ZK>_vyrobni_vykres.pdf`, `<ZK>-TrussList.Pdf`).
   Získať od používateľa (priložiť alebo cez prepojený počítač – priečinok `1_Projekty/<zákazka>/05_Statika/01_Pamir` a `06_Výroba`).
   Voliteľne `/tmp/vzdata/names.json` = `{"25WW22": "25WW22_SK_RD_…"}` (celé názvy priečinkov).
3. Lokálne heslo len z `server/.dev.vars` (nie je v repe; ak chýba, vytvor lokálne testovacie, NIKDY produkčné).

## Spustenie
```
vaznik-src/test/up.sh
cd vaznik-src/test
PW="$(grep -h ADMIN_PASSWORD ../../server/.dev.vars | cut -d= -f2- | tr -d '"')"
ZK=25WW22 timeout 250 node vz.mjs "$PW" ./kontrola_vv.mjs
```
`vz.mjs` sa prihlási cez vlastné prihlásenie Väzníka (Tectum bol zmazaný), otvorí zákazku (appka začína v 2D) a spustí skript. Prehliadač otvára 3D, Pracovný 2D. Staré testy (.pmr, MXF, Kontrola) sú v `vaznik-src/archiv/test/`. Globálne: `p` (puppeteer page), `W(ms)`, `clk(text)`, `mod(kd, i, dist, dir)`.
V stránke: `window.__vzk` (api3, `spL` = vrstva spojov), `window.__sps` (stav spojov), `window.__vz`, `window.__st`.

## Testovacia sada (bez prehliadača)
`node sada.mjs 25WW22 25ZK046 25ZK048 25ZK050 25ZK027 25ZK079 25ZK063 25WW16 25ZK072 25ZK020` – každá zákazka sa postaví ako v programe (`job.mjs`) a vypíšu sa všetky kontroly „Podklady navzájom“. Dáta v `/tmp/vzdata/<ZK>/`: `<ZK>.pmr`, `<ZK>.mxf`, `<ZK>_vyrobni_vykres.pdf`, `<ZK>-TrussList.Pdf`, `vk.pdf`, `mat.xlsx`, `plr.pdf`, voliteľne `<ZK>.dxf` (pôdorys z Pamiru). Pred nasadením zmeny musí byť výsledok rovnaký alebo lepší (3. 12.: 70 / 85).

`node strecha.mjs 26ZK117 26ZK119 …` – 10 nezávislých kontrol strechy (5. 12.): popisy Podlažia ↔ model (počty, polohy), dĺžky typov ↔ osi Podlažia, väzník na 2 podporách, výška uloženia, prienik kusov v 3D, styky prútov vo väzníku, rozostupy, sklony JSON ↔ horné pásy, plocha strechy, rovnaké typy. Okrem súborov vyššie potrebuje `Podlazi1.dxf` a `<ZK>.json`. Spoje proti ručnému výkresu: `node porovnaj_sp.mjs 26ZK037 …` (percento na mieste, VERB=1 zoznam rozdielov), `sp_situacie.mjs` / `sp_geo.mjs` (kde a ako používateľ dáva daný detail), `sp_obraz.mjs <ZK> x y r` (obrázok: čierne používateľ, červené appka); SM.dwg → SM.json: `/home/claude/dwgtool/tojson.mjs` (npm @mlightcad/libredwg-web). Obrázky na overenie nálezu: `podorys_svg.mjs` (pôdorys okolia), `vaznik_svg.mjs` (rám väzníka).

## Hotové kontroly
- `diagnostika.mjs` (20. 12.) – prejde celú appku: 2D/3D, panely, kreslenie, výber, späť, zmazať, výber oknom, hladiny a stavy, skupiny, F3, mriežka, horné menu; vypíše OK / ZLE / chyby konzoly. Pred nasadením musí byť ZLE 0 a chyby žiadne.
- `okna.mjs` (20. 12.) – okná a panely pri 2D↔3D, kartách, spojoch, výbere, oknách s výberom: hlási PREBLIKNUTIE a POSKOČENIE (po snímkach). Pred nasadením „bez preblikávania a poskakovania“.
- `plynulost.mjs` (20. 12.) – čas načítania a najdlhšie úlohy pri 2D↔3D (bez GPU sú časy vyššie – porovnávať len verzie medzi sebou).
- `kontrola_vv.mjs` – THT pri námetkoch: skóre, vytŕčanie (out < −tipCover), záber, výška, odsadenie (cez `window.__vvlog`).
- `kontrola_vzdialenosti.mjs` – B03 všade, najmenšie vzdialenosti skrutiek na tom istom hostiteľovi (`spL.vvSegs()`).
- `kontrola_ul.mjs` – uholníky na pomúrnici, centrovanie dvojice z jednej strany (`window.__ullog`).
- `pohlad_zhora.mjs` – snímka rohovej dvojice zhora / zboku (Priesvitné).

## Zásady
- Pred meraním `spL.vvReset()` (pamäť polôh), inak test ukazuje staré výsledky.
- Prepínač Prehliadač / Pracovný je zrušený (3. 12.) – projektant je vždy v pracovnom režime.
- Meraj celú zákazku, nie jedno miesto. Výsledok zapíš do SPOJE_PRAVIDLA.md (Poučenia z ladenia).

## Export Pamiru (.ifc + .dxf + .json) – od 11. 12.
Do `/tmp/vzdata/<ZK>/` daj `<ZK>.ifc`, `e.dxf`, `e.json` (mock ich podá ako `Export Pamir/…`). Test: `ZK=26ZK153 node vz.mjs "$PW" ./ifc_nacitanie.mjs`.

## Stav používateľa 1 : 1 (19. 12.)
Používateľ má zapnutú diagnostiku (Ctrl+Shift+D). Do jeho priečinka Claude sa zapisuje `<zákazka>-stav.json` (po každom kroku) a `<zákazka>-celok.json` (všetko: nastavenia prehliadača, výkresy 2D so symbolmi, odpovede servera – spoje, prvky, typy väzníkov, knižnica). Súbor sa načíta cez zariadenie (device_stage_files) a obnoví lokálne:
`CELOK=/mnt/user-data/uploads/Claude/26ZK157-celok.json /tmp/run157.sh ./obnov.mjs` → lokálny prehliadač a server majú presne jeho stav. Dáta nikdy do repa.
