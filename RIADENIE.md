# Riadenie práce (denník orchestrácie)

Čo sa osvedčilo pri riadení práce na LNS (ktoré zručnosti, v akom poradí, čo zlyhalo). Dopĺňa sa po každej väčšej úlohe.

## Zručnosti (pluginy) a na čo sú
- `lns-riadenie` – vstupný bod: rozhodne, čo sa robí a ktoré zručnosti použiť, dohliadne na koniec (overenie, zápis, nasadenie).
- `vaznik-spoje-ucenie` – pravidlá a učenie pri spojoch a statike (čítať / zapisovať SPOJE_PRAVIDLA.md, STATIKA_PRAVIDLA.md).
- `vaznik-pravidla-v-aplikacii` – aby program pravidlá naozaj používal (SPP, mapa pravidlo → kód → test).
- `lns-riadenie-ucenie` – učenie riadenia: zapisuje do tohto súboru, čo fungovalo.
- Iné: `frontend-design` (nový vzhľad), `dataviz` (grafy statiky).

## Osvedčené postupy
- Chyba „tu dobre, tu zle“ → najprv číselný rozklad skóre po miestach, potom porovnanie skupín (30. 11.: rohové námetky – chyba bola v partnerovi).
- Viac pripomienok naraz → spraviť, nasadiť, odpovedať po bodoch; nejasné do „Otvorené“ a jedna krátka otázka.
- Vizuálne overenie cez snímky je pomalé a zavádzajúce – číselné kontroly majú prednosť, snímka len na potvrdenie.

- Rozhodnutie pre používateľa (napr. dlhšia skrutka) → najprv ukážka pred/po s číslami (obrázok + záber), až potom rozhodnutie; test na type-kópii musí niesť aj úrovne (ht), inak klame (30. 11.).

## Chyby riadenia (nerobiť znova)
- Riadkový komentár `//` vložený doprostred jednoriadkového kódu zakomentoval zvyšok riadka → server sa nenasadil (1. 12.). Do jednoriadkového kódu len `/* */`; server pred pushom skontrolovať: `cd server && npx esbuild src/index.js --bundle --format=esm --platform=neutral --outfile=/tmp/chk.js` (node --check to nezachytil).
- Opravovať jedno miesto z obrázka bez kontroly celej zákazky.
- Testovať bez vymazania pamäte polôh (spL.vvReset()) – výsledky klamú.
