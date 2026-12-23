# Spoje – rozhodnutia, kódy, model a výpočet (23. 12. 2026)

Základ je systém používateľa: značky v pôdoryse, kódy detailov, knižnica, legenda, výpis. Spoj nepatrí bodu, ale drevám: **vezmi značku, ukáž drevá, Enter = aj na rovnakých.** Bledé = návrh, plné = jeho. Nič sa nemaže samo.

## Pravidlá
- Návrh: najprv čo dal na rovnaké miesto v tejto zákazke → čo tam dával na svojom počítači (`zvyky.js`) → „na čo je“ z knižnice (`vypocet/naco.js`), prvý detail, ktorý tam naozaj sadne. V repe nie sú žiadne zvyky ani čísla z jeho výkresov.
- Kód má v zákazke jeden obsah. Iný obsah = zmena celého kódu (`zmen`) alebo ďalšie číslo pre vybraté (`variant`); keď taký detail už je, použije sa jeho kód.
- Nikdy neodmietne. Čo nesadne, je v „nesedí“ s krátkou vetou („chýba 12 mm pomúrnice“, „prekáža N5“, „skrutka trčí 7 mm“, „kotva je krátka – na stene S1 drží len 41 mm“, „hore sa nedotýkajú“, „drevá sa nedotýkajú“, „jedno z driev už nie je“).
- Zmazané drevo: spoj ostane červený. Keď na to isté miesto príde rovnaké drevo (znova nakreslený väzník, rozdelená stena), chytí sa ho sám. Kópia dreva bez opory = nové miesto bledo; kópia celku = spoje idú s ním. Zrkadlenie otočí aj stranu.
- Značka je len kresba a číslo vedľa nej, bez podfarbenia (plocha, 3D aj výkres). Stav ukazuje tenký krúžok okolo: červený = nesedí alebo bez spoja, biely = vybratá.
- „Netreba“ na jednom mieste platí pre všetky rovnaké.
- Tiché (nehlási sa ako bez spoja, spoj sa tam dá dať ručne): stena na stene, pomúrnica na pomúrnici, zavetrenie a rebrík na pomúrnici či stene, krokva vedľa konca námetku.
- Keď bežný detail nesadne, návrh skúsi náhradný (kratšia skrutka, jeden uholník namiesto dvoch). Overené na 13 skutočných strechách: 1 483 miest, 8 bez návrhu.

## Kódy, ktoré pribudli
| kód | čo | kam |
|---|---|---|
| B04 | 2× THT 8 × 120 šikmo z boku | vzpera, pásik, hambálok čelom, hrubšie nárožné krokvy |
| B06 | 5× THT 8 × 240 po výške | roh a styk drevených stien |
| B07 | 2× THT 8 × 160 šikmo z boku | hrebeň krokiev, stropnica na stene / pomúrnici / nosníku |
| B08 | THT 8 × 300 zhora, do 625, od konca 150 | stena nad stenou, stena na strope, čelná stropnica na stene |
| B09 | 2× THT 8 × 160 cez čelo | stropnica na čelnej stropnici |
| B10 | THT 6 × 80 rovno cez drevá vedľa seba, do 600, od konca 150 | dva väzníky alebo krokvy tesne vedľa seba |
| B11 | 4× THT 6 × 80 šikmo z boku, dole aj hore | vejár pri nároží, kde Ø6 × 100 prejde cez drevo von |
| B12 | 2× THT 6 × 80 šikmo z boku, hore | to isté pri krokvách a krátkych väzníkoch na nároží |
| F09 | THT 6 × 80 po rebríku, do 900, od konca 150 | rebrík vedľa väzníka |
| D07 | 2× stredný uholník s kotvou M10 | drevo priamo na murive alebo venci |
| H02 | strmeň 60 × 120, 16 klincov | stropnica na výmene, výmena na stropnici |
| H03 | pätka stĺpa 140, 4 kotvy M10 | stĺp na základe |
| I01, I02 | 1× THT 8 × 100 / 8 × 240 zhora | väznica na väzníku / krokva na pomúrnici, väznici, drevenej stene |
| I12, I13, I14 | svorník M12 × 180 / 240 / 280 | klieština, hambálok z boku |
Kotva prahu má bežný rozostup 1 200 (pomúrnica 2 000), nikdy nie je v dverách.

## Model
- prvok `spoj` (`app/model/spoj.js`): `{id: 'j1', typ: 'spoj', pd, hl, kod, k: [odkaz…], b: [x, y, z], n? (druh miesta), s? (strana 1 | −1), o? ([po dreve, kolmo] – potiahnutá značka), rad? {po, od, bez: [[x, y]…], navyse: [[x, y]…]}}`
- odkaz: `v5`, `s1:m0` (pomúrnica), `k3:krokva`, `st1:r5.0` (kus stropu), `s1:o1:pr` (kus rámu), `zaklad`
- `model.detaily` = zmenené a vlastné detaily, `model.netreba` = dvojice odkazov bez spoja. Projekt bez spojov nemá nič navyše.

## Výpočet (KNOW-HOW, neskôr server)
Vchod je len `app/spoje/sluzba.js` (stráži kontrola, bod 11); beží v samostatnom vlákne, bez neho na hlavnom.
`kusy.js` (drevá ako telesá) → `dotyky.js` (kde sa dotýkajú, kto je na kom) → `miesta.js` (miesto, meno, kľúč rovnakosti `kl`) → `kovanie.js` (`plechy.js`, `tyce.js`, `rady.js`, dôvody `sedi.js`) → `navrh.js` + `naco.js`; spolu `index.js`. Tvar výsledku je v hlavičke `index.js`.
Prehliadač: `detaily.js`, `diely.js`, `znacky.js`, `hladanie.js` (pod myšou, rovnaké, prehľad), `polohy.js` (značky bez prekrytia), `zvyky.js`, `vypis.js`.
Diel vo výsledku: `o` začiatok, `y`, `z` smery, `x = y × z`. Uholník: o = kút, y po prvom dreve, z po druhom. Skrutka, kotva, svorník: o = hlava, y dnu, l dĺžka. Spojka: o = ohyb, y k prvému drevu, z von z neho, m = líce druhého. Strmeň: o = stred dna, y hore, z po dreve. Pás: o = stred, y po páse, z von. Pätka: o = stred dna.

## Čo zatiaľ nie
Spoje v reze; styčníkové plechy vo väzníku a rám steny (z dielne) sa neponúkajú, dajú sa vybrať ručne po kusoch; statika kovania (len rozmery).
Test: `node api/test/spoje.test.mjs` (`vypocty` = bez prehliadača).
