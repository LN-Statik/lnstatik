# Kresby, čiary, šrafy a popisy – odkiaľ to je

23. 12. používateľ: „typy čiar a šrafy si prejdi, chcem normálne stavebné všetko, čo len dokážeš nájsť“ · „ak kliknem na veniec, nech vie, že to je veniec, a dá mi k tomu príslušné označenie podľa noriem či betonárskych zvyklostí“ · „vo výkresoch pri popisoch dávaj pozor, aby sa nezakrývali a aby boli dobre čitateľné“.

## Typy čiar (`typyCiar.js`)
- Základné podľa ISO 128-2 / 128-20: čiarka 12 d, dlhá čiarka 24 d, medzera 3 d, bodka najviac 0,5 d (d = hrúbka čiary). Úsek začína aj končí čiarkou, v rohu sa čiarky stretnú.
- Izolácie, hydroizolácia, terén, oplotenie a stavebné značky: ČSN 01 3406 (výkresy pozemných stavieb – kreslenie), v STN ich má STN 01 3420.
- Siete s písmenom (V vodovod, K kanalizácia, P plyn, E elektrina…): zvyklosť situačných výkresov.
- Vzor je pevný v modeli (mm), pri približovaní nebeží; príliš drobný sa ukáže plný a slabší (`ciary.js`).

## Šrafy materiálov (`srafy.js`)
- Značky hmôt v reze: ČSN 01 3406 (oprava 1 z roku 2015), STN 01 3420: železobetón, prostý betón, murivo, drevo naprieč a pozdĺž, izolácie, zemina, násyp, štrk, piesok, kovy, sklo…
- Drevostavby (OSB, drevovláknitá doska, sadrokartón, fólie): norma ich nemá, sú zaužívané značky.
- Vrstvové vzory sa položia pozdĺž najdlhšej strany a izolácia vyplní celú hrúbku. Na papieri príliš hustá šrafa zredne.

## Označenie prvkov (`oznacenie.js`)
Prvý riadok čo to je a rozmer, ďalšie materiál, výstuž, uloženie. Čo projekt nevie, sa nepíše.
- Betón: „Betón C25/30“; úplné označenie podľa STN EN 206 je „STN EN 206 – C25/30 – XC2, XF2 (SK) – Cl 0,4 – Dmax16 – S3“ – stupeň prostredia a konzistencia sa doplnia ručne.
- Výstuž: „4 ø 12, strmienky ø 6 á 200, krytie 25 mm“ (zvyklosť výkresov výstuže, STN EN ISO 3766).
- Preklad: kusy × druh dĺžka, uloženie; veniec: šírka × výška, betón, výstuž; základ: šírka × výška, betón, základová škára.
- Drevo: značka prvku, prierez, trieda; oceľ: profil a trieda; stuženie: PZDP, DZDiag, PZDiag, PZHP a latka.

## Kde popis leží (`miestoPopisu.js`, `vykresy/popisyListu.js`, `vykresy/popiskyCiar.js`)
- Text nesmie ísť na iný text, kótu, tabuľku, pečiatku ani von z rámu; je to **pevná podmienka**, popis sa posunie na najbližšie voľné miesto. Čiara cez cudzí text je horšia než dlhšia čiara.
- „Popísať prvky“ dá popisy do stĺpcov vedľa pohľadu zoradené podľa výšky, čiary sa nekrížia; každé rozdielne označenie raz.
- Značka na čiare (stuženie) si nájde miesto pozdĺž čiary, kde neprekryje iný text, inú čiaru stuženia ani drevo.
- Popis drží prvok: keď sa prvok zmení, text sa prepíše sám; ručne prepísaný text sa odpojí. Prvok zmizol = na výkrese červený „?“.

## Zdroje
- ISO 128-2:2020 (čiary), STN EN ISO 128-20; prehľad typov čiar: hgf10.vsb.cz (učebné texty VŠB)
- ČSN 01 3406:2015/Opr. 1 (výkresy pozemných stavieb; oprava zverejnená na agentura-cas.cz), STN 01 3420:2008
- STN EN 206 + A2 (označenie betónu), STN EN ISO 3766 (výkresy výstuže)
