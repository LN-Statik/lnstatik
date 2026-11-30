# Pokyny pre prácu na repozitári

- Odpovedaj po slovensky. Po každej zmene nasadiť (tools_bump.sh, commit, push).
- Heslá nikdy do kódu ani repa (ADMIN_PASSWORD je len v GitHub secrets / server/.dev.vars).

## Zámer a spôsob myslenia
Pred každým návrhom (UI, spoje, statika) si prečítaj `ZAMER.md` – čo chce používateľ dosiahnuť, ako rozmýšľa, aké limity rátať. Dopĺňaj ho, keď sa o jeho uvažovaní dozvieš niečo nové.

## Zásady UI (od používateľa)
- Cieľ: „jednoduchý a čistý softvér, ktorý dokáže spraviť mnoho“. Krátko, prehľadne, nič navyše.
- Tmavý režim je hlavný. V prehliadači / reporte žiadna oranžová. Prehliadač ukazuje len to, čo pochopí nie-programátor.
- Report = A4 prekrytie so záložkami, nie celoobrazovkové režimy.

## Väzník – spoje
Pred akoukoľvek zmenou osadzovania spojov si prečítaj `vaznik-src/src/vaznik/SPOJE_PRAVIDLA.md`.
Parametre sú v `vaznik-src/src/vaznik/spravidla.js` (SPP). Každú novú pripomienku používateľa zapíš do oboch, aby sa rovnaká chyba neopakovala.
Používateľ píše voľne a rôzne (hovorovo, s obrázkom, „toto vytŕča“) – vytiahni z toho podstatu, preformuluj na jasné technické pravidlo s číslom, kde sa dá, a to zapíš. Keď podstata nie je jasná, krátko sa opýtaj.
Zapisuj aj vlastné poučenia (čo pri ladení zlyhalo, ako to overiť) do sekcie „Poučenia z ladenia“ – nielen pravidlá od používateľa.

## Väzník – statika
Pred akoukoľvek zmenou statiky si prečítaj `vaznik-src/src/vaznik/STATIKA_PRAVIDLA.md`. Rovnaký princíp učenia ako pri spojoch, ale s veľkým dôrazom na správnosť: rovnováha, ručný prepočet, článok normy pri každej hodnote, neoverené hodnoty označené OVERIŤ.

## Riadenie a mapa pravidiel
- `RIADENIE.md` – ako riadiť prácu, ktoré zručnosti použiť, čo sa osvedčilo.
- `vaznik-src/src/vaznik/PRAVIDLA_MAPA.md` – pravidlo → parameter → kód → kontrola (čo program naozaj vykonáva).

## Audit a opravy
- `node tools/audit.mjs` – hľadá zdvojenia, mŕtvy/zastaraný kód, ladiace zvyšky, CSS viackrát. Nálezy a stav v `AUDIT.md`. Nič nemazať naslepo – overiť použitie (aj v HTML reťazcoch a dynamických volaniach).

## Veľkosť a disk
- `node tools/size.mjs` – rozpočet veľkostí (balík, súbory, repo). Zásady a nálezy vo `VELKOST.md`: nič neukladať dvakrát, história vždy s limitom, OneDrive = disk používateľa.

## Mapa projektu (aby sa nemuselo hľadať)
- Tectum (hlavná app): `index.html`, `src/*.js` (klasické skripty; `src/sklad.js` = otvorenie Väzníka, výber zákazky, appMode; `src/server.js` = prihlásenie, BOOT loader, aktualizácie; `S.items`, `save(id,data)`, `tsettings` vo workspace 'tectum').
- Väzník: zdroj `vaznik-src/src/` (hlavné `vaznik/`), build `cd vaznik-src && npm run build` → výstup `vaznik/` (commituje sa).
  - `vaznik/vaznik.js` – hlavička, režimy, role (Prehliadač/Pracovný), 3D (view3d), report A4, pôdorys, načítanie.
  - `vaznik/spoje.js` – miesta spojov (ul = väzník na pomúrnici, vv = väzník na väzníku, zv = zavetrenie).
  - `vaznik/spui.js` – vrstva spojov v 3D, knižnica, automatické spoje (stdHtml/autoApply), vvScrew (THT), platesFitAll (uholníky), symboly, kontrola.
  - `vaznik/spgeo.js` – tvary kusov (typePc, typeShapes, pcResolve); `spkat.js` – katalóg typov (A01, B03, D02…).
  - `vaznik/statika.js`, `statui.js` – Statika; `vystupy.js` – výkresy a výpisy (A4); `ws.css` – štýly.
- Nasadenie: `./tools_bump.sh; git add -A; git commit; git push; sleep 45; gh run list -L 1` (GitHub Pages).
- Testy: `vaznik-src/test/README.md` (lokálne servery, prihlásenie, hotové kontroly spojov).
- Repo je VEREJNÉ: žiadne heslá, žiadne dáta zákaziek ani mená zákazníkov do repa.
