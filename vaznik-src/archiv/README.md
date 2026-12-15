# Archív – staré časti Väzníka (len na čítanie)

11. 12. 2026 používateľ: „daj všetko preč ako rezervu, čo si vieš prečítať, ako to bolo a fungovalo – ale program má robiť len to, čomu aktuálne slúži; staré veci ho nemajú ovplyvňovať, len ak si tak povieme. Nevymaž nič.“

Nič z tohto priečinka sa nebalí do programu (build berie len `src/`). Cesty sú rovnaké ako pôvodne v `src/` – vrátenie = presunúť súbor späť a znova ho importovať.

## Čo program robí teraz
Export Pamir (`<ZK>.ifc` + `<ZK>*.dxf` + `<ZK>.json`) → 2D pôdorys so symbolmi (pravidlá 2D) → Výkres A3 → 3D náhľad → Spojovací (Sklad, Montáž).

## Čo je tu a čo to robilo
| súbor | čo robil |
|---|---|
| `src/vaznik/vaznik_pred_upratanim.js` | celý `vaznik.js` pred upratovaním: starý loader (.pmr, MXF, výrobné PDF, TrussList, výkres krovu, výkaz materiálu), kópia modelu a porovnanie zmien, výkres väzníka (záložka Väzník), Kontrola a „podklady navzájom“, Výpis, Výstupy (pôdorys z modelu, stuženie, rezy, pílenie 6 m), skrytá 3D scéna pre pravidlá A z 3D, Statika |
| `src/apps/vazniky/pamir.js`, `results.js` | čítanie projektu Pamir `.pmr` (tvary, rozmiestnenie, steny, zavetrenie) a výsledkov |
| `src/vaznik/mxf.js` | čítanie výrobných dát Pamiru `.mxf` (prúty, dosky, osadenie) |
| `src/vaznik/mxsol.js` | väzníky v 3D podľa MXF (presne ako sa vyrobia) |
| `src/vaznik/model.js` | stavba modelu strechy z .pmr + MXF, kontrola `checkAll` proti MXF / pořezu / doskám (rozmery prúta sú teraz v `src/vaznik/prut.js`) |
| `src/vaznik/vyroba.js` | výrobný výkres a TrussList z PDF (dĺžky, uhly, dosky, počty) |
| `src/vaznik/vkrov.js` | výkres krovu (PDF) a .plr |
| `src/vaznik/matxl.js` | výkaz materiálu (.xlsx) |
| `src/vaznik/typy.js` | kontrola tvaru väzníka podľa typu (N, K, PN, NK…) |
| `src/vaznik/zdroje.js` | kontrola podkladov navzájom (pmr ↔ MXF ↔ PDF ↔ výkres krovu) |
| `src/vaznik/kopia.js` | uložená kópia modelu v 05_Statika/Tectum a porovnanie zmien |
| `src/vaznik/statika.js`, `statui.js` | statika väzníkov (EC5) a jej panel |
| `src/vaznik/vykres.js` | starý výkres spojov a DXF výstup z 3D |
| `src/podklady/pdfimport.js` | import PDF podkladov |
| `test/job.mjs`, `run.js`, `kontrola_podklady.mjs`, `kontrola_typy.mjs` | testy starého postupu |
| `src/vaznik/xlsxmini.js` | čítanie hárku .xlsx (import plechov z Excelu, 12. 12. – nahradené katalógom v appke) |
| `src/vaznik/vaznik_pred_kartami.js`, `src/ws_pred_kartami.css` | stav pred prestavbou na karty (12. 12.): report nad modelom (Spojovací · Rezivo · Plechy), ľavý zoznam väzníkov, prepínač 2D / Výkres / 3D v hlavičke |
- `src/vaznik/spset_nastavenia.js` – zloženie symbolu v Nastaveniach (12. 12. presunuté do tabule Spoje – `spojepanel.js`).
- `saf.js` – import SAF (.xlsx zo SCIA / Dlubal) do kreslenia; 15. 12. odložené (používateľ: „zatiaľ preč“).
