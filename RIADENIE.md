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

## Pracovná disciplína (1. 12., po rozbore s používateľom)
1. Robiť LEN to, čo používateľ povedal. Žiadne nové typy, režimy ani „vylepšenia“ navyše bez jeho súhlasu.
2. Jedna pripomienka = jedna malá zmena → test na celej zákazke → snímka TOHO ISTÉHO miesta, ktoré poslal → nasadiť → krátka správa.
3. Keď používateľ ukáže vzor („takto má byť“), zmena sa robí podľa vzoru, nie podľa vlastnej teórie.
4. Pred „opravené“ porovnať s jeho obrázkom; ak to nevyzerá ako vzor, nie je to opravené.
5. Po každej zmene algoritmu zmerať čas (test/cas3.mjs) a overiť, že sa nič iné nezmenilo.

## Chyby riadenia (nerobiť znova)
- 1. 12. – PREČO SME NENAPREDOVALI (rozbor):
  1. Overoval som kontrolou, ktorá nevidela to, čo používateľ: obálky prvkov namiesto skutočného tvaru, pomúrnica ako obdĺžnik namiesto štvoruholníka so šikmým koncom, kolízie cez osovo zarovnané kvádre. Hlásil som „opravené“, hoci v 3D to bolo zle. → Kontrola musí merať TÚ ISTÚ geometriu, ktorá sa kreslí; pri nesúlade s obrázkom používateľa najprv hľadať chybu v kontrole.
  2. Pridával som veci navyše (B05, rozšírené hľadanie) bez merania výkonu a bez kontroly vedľajších účinkov → 4 skrutky v páse, spomalené načítanie (desiatky sekúnd). → Po každej zmene algoritmu zmerať čas (test/cas3.mjs) a porovnať pred/po; nové funkcie len na požiadanie alebo po súhlase.
  3. Testoval som na umelých dátach (D02/B03 všade), nie na skutočných spojoch používateľa a nie v jeho pohľade. → Overiť aj snímkou toho istého miesta, ktoré poslal.
  4. Veľa zmien naraz, rýchlo, neskoro v noci → chyby z nepozornosti (`//` komentár dvakrát zhodil kód). → Menšie kroky, každý overiť a nasadiť zvlášť.
- Riadkový komentár `//` vložený doprostred jednoriadkového kódu zakomentoval zvyšok riadka → server sa nenasadil (1. 12.). Do jednoriadkového kódu len `/* */`; server pred pushom skontrolovať: `cd server && npx esbuild src/index.js --bundle --format=esm --platform=neutral --outfile=/tmp/chk.js` (node --check to nezachytil).
- Opravovať jedno miesto z obrázka bez kontroly celej zákazky.
- Testovať bez vymazania pamäte polôh (spL.vvReset()) – výsledky klamú.
