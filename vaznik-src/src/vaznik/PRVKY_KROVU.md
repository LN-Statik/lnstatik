# Prvky krovu – čo je čo a ako ich spoznať (zákazky 2026)

Zdroj (12. 12. 2026): 19 zákaziek 26ZK…
- 17 exportov z Pamiru (.json: FRAMES_TABLE, TIMBER_TABLE, BRACING_TABLE, WALLS_TABLE),
- 16 súborov .mxf (rodina rámu, druhy prútov, podpery),
- 5 zákaziek s 3D modelom (.ifc) a pôdorysom (.dxf). Z nich je zistené, čo na čom leží (miesta spojov v programe).

Len súhrnné čísla, žiadne mená zákazníkov. Starší rozbor archívu 2025 (.pmr) je vo `VAZNIKY_TYPY.md`.

## Prvky podľa predpony

| Predpona | Čo to je | Pamir (rodina / typ) | .mxf rodina | Kde | Typický prierez | Na čom leží / kam sa pripája |
|---|---|---|---|---|---|---|
| **V** | hlavný väzník | Vazník / Valbový (256), Hlavní (79); 15× Výplň / Krokev (V ako 1 prút) | Hip, Truss | výroba | pásy 45×120, diagonály 45×70 | pomúrnica (ul); konce N, PN, O sa pripájajú naň |
| **N** | námetok (napájací väzník) | Vazník / Námětek | ClosedJack | výroba | 45×70 – 45×120 | jeden koniec na pomúrnici, druhý na **PN** (najčastejšie) alebo na **V**, zriedka na NK |
| **PN** | nárožák (nárožný väzník) | Vazník / Nárožák | Hipboard | výroba | 45×70 – 45×120 | pomúrnica v rohu, vysoký koniec na **V**; na PN končia N |
| **K** | krokva (1 prút) | Výplň / Krokev | Rafter | píla | 45×120 | krokvová spojka na boku **V** (kv), horný koniec na **NK** |
| **NK** | nárožná krokva (1 prút) | Výplň / Nárožní krokev | Hipboard (1 prút) | píla | 45×120 | v uhlopriečke; na vrchole NK ↔ NK, inak na V; končia na nej K |
| **W** | zavetrovací väzník (leží medzi väzníkmi) | Zavětrovací vazník – vertikální / HP / DP | TopChord-, StubEnd-, BottomChordBracingFrame | výroba | 45×70, 45×120 | medzi V, sklon 0°, dĺžka ≈ rozteč (855 – 960 mm) |
| **GL** | štítový rebrík | Štítový žebřík | GableEnd (prúty naplocho – „flatwise“) | výroba | 120×45, 170×45 | na štíte, bez podpier |
| **T** | priamopásový (plochý) väzník | Vazník / Přímopasý | Flat | výroba | 45×70 | rovné pásy, viac podpier |
| **O** | okapová fošňa – montáž | Výplň / Okapová fošna | – (nie je v .mxf) | montáž | 45×120 | na konci V, N alebo PN pri odkvape; O ↔ O v rohu |
| **OF** | okapová fošňa (píla) | Výplň / Okapová fošna | – | píla | 45×120 | ako O |
| **P** | prievlak (trám) | Trám a sloup / Trám | SupportBeam | píla | 140×140 – 140×320 (aj GL24h) | na stĺpoch / stenách, vodorovný |
| **PM** | prievlak – montáž | Trám a sloup / Trám | – | montáž | 70×45 | |
| **UK** | úžlabová krokva | Výplň / **Nárožní krokev** (Pamir nemá vlastný typ úžlabia) | – | montáž | 45×120 | na K, O alebo UK |
| **PK** | pomocná krokva | Výplň / Krokev, prút „Dolní pás“ | – | montáž | 45×70 | |
| **HK** | hrebeňová krokva | Výplň / Hřeben (v Pamire malými: `hk1`) | – | montáž | 45×120 | vodorovná pri hrebeni |
| **G** | trám (lepený) | Trám a sloup / Trám | – | – | 140×320 GL24h | na PN a N (1 zákazka) – **v tabuľke predpôn chýba** |
| **S / SM / PP** | stĺp / stĺp montáž / pomocná pomúrnica | – | – | | | v exportoch 2026 sa nevyskytli |

- Varianty: `.1` / `.2` znamená zrkadlový pár (N1.1 a N1.2 sú z oboch strán nárožia), `a` / `b` je ďalší variant. Predpona `2xT1` znamená dvojitý väzník (2 vrstvy).
- **Pozor, zmena oproti 2025:** v archíve 2025 bolo „O“ stĺp. Od 2026 je **O = okapová fošňa montáž** (Pamir: Okapová fošna). Stĺp je S / SM.
- „Kde“ podľa tabuľky predpôn: výroba = ide do výroby väzníkov, píla = rezivo na pílu, montáž = rieši sa na stavbe.

## Prúty vnútri väzníka (kódy v IFC a v TIMBER_TABLE)
- **O1, O2…** = horný pás (1 021 / 1 021),
- **U1, U2…** = dolný pás (614 / 614),
- **1, 2, 3…** = diagonály, koncové zvislice a vodorovné prúty („obecný pás“),
- **P** = príložka.

Kód „O“ prútu teda **nie je** predpona O (okapová fošňa). Prvok (väzník) je v IFC `IFCELEMENTASSEMBLY` s označením (V1, N2.1…) a jeho prúty sú `IFCMEMBER` s kódmi O / U / čísla.

## Tvar a sklon (2026)
- **V**: rozpätie (dĺžka dolného pásu) 0,7 – 13,8 m, medián 9,1 m. Sklon roviny: 22°, 23°, 25°, 27°, 30°. Prevažujú lichobežníky (Hip) s 2 – 3 podperami.
- **N**: 0,9 – 4,9 m, medián 2,3 m. Prúty: 1 horný pás, 1 dolný pás, 1 koncová zvislica a 1 – 2 diagonály. Sklon roviny, alebo zmenšený pri rohovom N pod uhlom (napr. 20,1° pri 22°).
- **PN, NK, UK**: sklon nárožia atan(tg α / √2): 22° → 15,9°, 23° → 16,7°, 25° → 18,2°, 27° → 19,8°.
- **K**: 1 prút, sklon roviny, 0,5 – 4,3 m.
- **W, T, GL, P**: sklon 0°.

## Na čom čo leží (3D, 5 zákaziek, spoje, ktoré program našiel)
- **Na pomúrnici (ul)**: iba V, N a PN. K a NK na pomúrnici nesedia.
- **Väzník na väzníku (vv)**:
  - N → PN je najčastejšie (4 – 26 na zákazku, podľa počtu nároží),
  - N → V (5 – 18),
  - PN → V (1 – 6), PN ↔ PN (vrchol nárožia),
  - NK ↔ NK (vrchol nárožných krokiev), K → NK (4 – 12),
  - O → V, N, PN, O.
- **Krokvová spojka (kv)**: K → V (18 – 36 na zákazku), zriedka K → N alebo NK → V.
- **Stuženie (zv)**: najviac na V, ďalej na K, NK, PN a N.
- Nárožie: na PN pri každom rohu končia **dva N1 a dva N2** (z oboch strán), teda 4 spoje B03.

## Stuženie (BRACING_TABLE) – názov z Pamiru ↔ druh v programe
| Pamir typ | Názov latky | Druh | Farba |
|---|---|---|---|
| Diagonální ztužení diagonál (489) | DZDiag | dg | červená |
| Podélné DP (101) | PZDP | sp – spodný pás, vždy naplocho | modrá |
| Podélné ztužení diagonál (35) | PZDiag | pd | oranžová |
| Podélné HP (1) | PZHP | hp – horný pás | zelená |

Prierez: 25×100 C24 alebo 30×80 C14. V IFC sú latky `IFCBUILDINGELEMENTPROXY` s menom DZDiag, PZDP alebo PZDiag.

## Steny a pomúrnica (WALLS_TABLE)
- Typy: vonkajšia stena (232), vnútorná nosná (23), komín (36).
- Pomúrnica (šírka × výška): 145×45 (122), 300×45 (24), 300×24 (9), 170×45 (7), 400×24 (3). Prázdne (124) = stena bez pomúrnice (napr. komín, kratučké úseky).

## Pôdorys (.dxf z Pamiru)
- Vrstva **Väzníky_1.NP**: osi kusov (LINE) a ich označenia (TEXT, napr. V5, N2.1, PN1.2, K14, NK3, O2).
- Vrstva **Standard**: steny a pomúrnica (LWPOLYLINE so šrafou HATCH) a čiary latiek stuženia.

## Styčníkové plechy
- V IFC sú to `IFCPLATE`, meno = katalógové číslo (510, 813, 1010, 1015…).
- Najčastejšie: 1015, 0813, 0510, 1010, 1320.

## OVERIŤ
- G (lepený trám 140×320) chýba v tabuľke predpôn – doplniť? (1 zákazka).
- HK v Pamire malými písmenami (`hk1`) – predpony sa porovnávajú bez ohľadu na veľkosť, OK.
- UK má v Pamire typ „Nárožní krokev“ – rozlíšiť len podľa predpony.
- PK: prút je v Pamire „Dolní pás“ 45×70 – overiť, kde leží.
