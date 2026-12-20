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

## Diagnostika a upratovanie (20. 12. 2026, požiadavka používateľa)
- **Funkcie:** `vaznik-src/test/diagnostika.mjs` – 28 kontrol (2D/3D, panely, kreslenie, výber, späť, zmazanie, výber oknom, hladiny a stavy, skupiny, F3, mriežka, horné menu) na 26ZK000 aj 26ZK157: ZLE 0, chyby konzoly žiadne.
- **Plynulosť – opravené:**
  - ľavá lišta sa sama prekresľovala stále dokola (`classList.add/remove` vyvolá zmenu aj bez zmeny → MutationObserver → znova): nečinnosť 317 → ~150 ms CPU za 5 s;
  - výber oknom: dvojité prekreslenie (selRect aj barUpd), susedstvo stien pri každej stene, hľadanie materiálu stien v celej scéne pri každej stene, geometria prvkov nanovo pri každom výbere → druhý klik 413 → ~100–230 ms (bez GPU);
  - únik pamäte pri prepínaní 2D ↔ 3D (poslucháči okna držali staré pôdorysy) – po 6 prepnutiach 2,5× viac prvkov → teraz stálo.
- **Mŕtvy a starý kód preč:** staré okno Hladiny v 2D (tlačidlo bolo skryté) aj s rýchlymi náhľadmi 1/2/3 a ponukou, staré tlačidlá zobrazenia vpravo dole (vis-b), okno „Zobrazenie 3D“ a jeho väzby v lište, nepoužité premenné (59 → 18, zvyšok môže mať vedľajší účinok), 126 mŕtvych CSS pravidiel a 4 prepísané vlastnosti (archív `archiv/css/`). Snímky pred / po pixelovo rovnaké.
- **Ponechané (overiť s používateľom):** voľba „oprava stien“ (P.wfix) bola len v starom okne Hladiny – teraz bez ovládača, platí posledné nastavenie.
