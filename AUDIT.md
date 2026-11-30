# Audit kódu – nálezy a ich stav

Nástroj: `node tools/audit.mjs` (zdvojenia funkcií, nepoužité exporty, mŕtve funkcie, nedosiahnuteľný kód, ladiace zvyšky, CSS viackrát, dlhé súbory).
Nálezy sú PODOZRENIA. Každý sa overí (grep, použitie v HTML šablónach, dynamické volania window[...]) a až potom opraví (zručnosť `lns-oprava`).
Stav: `otvorené` → `overené` → `opravené` / `ponechať (dôvod)`.

## Prvý beh (30. 11. 2026) – 115 podozrení
| Skupina | Počet | Stav | Poznámka |
|---|---|---|---|
| nepoužité exporty | 23 | otvorené | časť v `apps/vazniky`, `krov/`, `3d/textures.js` – starší kód, overiť pred zmazaním |
| mŕtve funkcie | 36 | otvorené | `src/cenova.js` (11), `src/projekty.js` (4) – klasické skripty, môžu byť volané z HTML reťazcov |
| nedosiahnuteľný kód | 5 | otvorené | overiť (môže ísť o vnorené funkcie – falošný poplach) |
| CSS selektor viackrát | 7 | otvorené | `ws.css`: `.sp-lib` ×6, `.sp-ins` ×4, … – zlúčiť, staršie bloky prepisované novšími |
| známe | – | opravené | `vvScrew`: mŕtvy `return {P, D…}` za `return res` – odstrániť pri najbližšej úprave |

## Ďalšie nálezy
- spgeo.js HT0 = zastaraná kópia SEED_HT (bez B05) – opravené 1. 12. (htOf).
- esbuild: duplicitný kľúč `cDesc` v objekte (spui.js:788) – otvorené.

## Ladiace háčiky (zámerne ponechané)
- `window.__vvlog`, `window.__ullog`, `spL.vvSegs()`, `spL.vvReset()` – merania pre testy (`vaznik-src/test`). Bez nastavenia window.__… nič nerobia.
