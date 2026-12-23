# Stuženie väzníkov – odkiaľ to je

23. 12. používateľ: „stuženie pri väzníkoch si pozri v starej appke aj vo výkresoch krovu v zákazkách, používali sme 4 typy“ · „statiku ešte nerob“.
Appka stuženie **kreslí, stráži, či má latka na čom držať, a vypíše**. Ktorý prút treba stužiť a koľkými klincami, určí až statika.

## Štyri druhy (značky a farby sú z výkresov krovu)
| Značka | Čo to je | Kde latka leží | Na výkrese |
|---|---|---|---|
| PZDP | pozdĺžne stuženie dolného pásu | naplocho na jeho vrchu | modrá |
| DZDiag | diagonálne stuženie diagonál (Ondrejove kríže) | v každom poli dve latky, každá z inej strany diagonály | červená čiarkovaná |
| PZDiag | pozdĺžne stuženie diagonál | v strede dĺžky diagonály, zvrchu alebo zospodu | oranžová |
| PZHP | pozdĺžne stuženie horného pásu | na jeho spodku | zelená |

Zdroj: legenda „Značenie stuženia“ a „Výpis stuženia“ na výkresoch krovu zákaziek 26ZK102, 26ZK083, 26WW23.

## Čísla a prečo
- **Latka 30 × 80 C14** (na jeho výkresoch „min. prierez 30/80“), ponuka aj 25 × 100 C24 (tiež z jeho výkresov). 25 × 100 je zároveň najmenší prierez, ktorý na stuženie väzníkov žiada NHBC Standards 7.2.9.
- **Najdlhšia latka 6 000**, ďalšia ide **vedľa** predošlej s presahom **cez jedno pole** = drží ju dvojica väzníkov. Tak je to na jeho výkresoch (presah asi 1,6 m pri poli 1 m) a rovnako to píše NHBC 7.2.9 – styk preplátovaním cez aspoň dva väzníky.
- **Dĺžky vo výpise nahor po 250 mm** – tak ich píše jeho „Výpis stuženia“ (1x750, 19x1250, 44x1500…).
- **PZDiag v strede diagonály**: podpora v strede skracuje vzpernú dĺžku prúta na polovicu (EN 1995-1-1, 9.2.5.2).
- **DZDiag končí ďalej od uzla než latka kolmá na väzník**: šikmá latka zaberie na diagonále svoju šírku / cos uhla a ešte posun cez hrúbku väzníka; počíta sa zo skutočného uhla, aby nenarazila na pás ani na inú diagonálu.
- **Zdvojené väzníky** (bližšie než 300 mm) medzi sebou kríž nemajú. Rad končí, kde sú väzníky ďalej než 3 m od seba.
- Latka presahuje krajný väzník o 20 mm (aby klinec nebol v konci dreva).
- Na páse latka sama uhne uzlu: posunie sa na najbližšie miesto, kde leží celou šírkou a nenarazí na diagonálu.
- Pribitie z noriem (nekreslí sa, len pre výrobu a montáž): dva klince 3,35 × 65 na každom väzníku (NHBC 7.2.9). OVERIŤ statikou.

## Čo appka stráži
- latka na niektorom väzníku nemá na čom držať · je pod ňou medzera nad 3 mm alebo doň zasahuje · naráža na diagonálu či uzol (oprava „Posunúť vedľa“) · vedľa nej nie je miesto na nadviazanie · ide cez stenu, komín, stĺp, iný väzník alebo inú latku (`kolizieLatiek.js`).
- Stuženie je pri otvorení projektu skryté (11. 12. používateľ), nástroj ho ukáže sám; vypínač je v ľavom paneli.
- Väzník sa posunie alebo zmení → latky sa prepočítajú samy.

## Zdroje
- Výkresy krovu 26ZK102, 26ZK083, 26WW23.
- NHBC Standards 7.2.9: https://nhbc-standards.co.uk/7-roofs/7-2-pitched-roofs/7-2-9-bracing-for-trussed-rafter-roofs/
- Kríž cez diagonály sa pretína v strede ich dĺžky: https://learninglab.rmit.edu.au/Toolbox/buildright/content/bcgbc4010a/12_roof_systems/05_roof_trusses_bracing/page_007.htm
- EN 1995-1-1, 9.2.5.2 (podopretie tlačeného prúta) a 9.2.5.3 (stuženie sústavy väzníkov).
