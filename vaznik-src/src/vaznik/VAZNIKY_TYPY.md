# Typy väzníkov – čo znamená skratka a aký má tvar

Zdroj: archív 2025. 54 zákaziek, 1 437 typov a asi 3 600 osadených kusov, prečítaných z .pmr cez `readPamir` + `compactPamir`. Výsledky sú porovnané s návrhmi krovu, výrobnými výkresmi a TrussListami.
V kóde je to v `typy.js`: `TYPY`, `tvar`, `typCheck`, `typGuess`. Čísla sú v `SPP.typ`.
Sú tu len súhrnné údaje, žiadne mená zákazníkov.

## Čo je overené nezávisle (3. 12.)
Porovnanie s TrussListom (25WW22, 25ZK046, 25ZK050 – 51 spárovaných typov):
- **Sklony sedia** (±0,3°) vo všetkých typoch okrem jedného (25ZK046 V2: TrussList uvádza 89,9°). Pravidlá o sklonoch, na ktorých stojí kontrola, sú teda overené.
- **\* Dĺžky a výšky NIE sú rozpätie z TrussListu.** Moja „dĺžka“ je dĺžka dolného pásu. TrussList „Rozpětí“ je iná miera (napr. 25WW22 V8: dolný pás 8 700 mm, rozpätie 6 950 mm; N9: 2 853 mm a 1 980 mm). Čísla dĺžok a výšok v tabuľke sú len orientačné. OVERIŤ, čo presne TrussList berie ako rozpätie a výšku.
- Prierez GL 45 × 120 je prečítaný z .pmr (`th`). Proti výrobnému výkresu ešte OVERIŤ.
- Výrobný výkres nemá krokvy, výmeny ani rezivo (K, O…), takže tie sa nedajú overiť proti výrobe.

Pozor pri čítaní .pmr: `depth` je rozmer prútu v rovine rámu. Hrúbku má rám v `th` a `compactPamir` ju uloží len vtedy, keď nie je 45. Prierez = `depth` × `th` (3. 12.: GL bol omylom zapísaný ako 45 × 45, lebo som `th` nevypísal).

## Skratky (počet typov / kusov v archíve)
| Skratka | Čo to je | Typov | Kusov | Tvar (najčastejší) |
|---|---|---|---|---|
| V | hlavný väzník | 486 | 1 152 | **/-\\ valbový lichobežník** (157), **/\\ sedlový** (93), /- polovičný (45), - plochý (34), / pultový (31). Mená zrkadlových sú rovnaké (\\ = /). |
| N | napájací väzník (valba, kút) | 247 | 1 060 | **/** jeden šikmý horný pás, koncová zvislica pri vysokom konci (229 R, 11 LR), 2 diagonály, dĺžka dolného pásu 1,6 – 3,0 m (medián 2,3 m)* |
| K | krokva (1 prút) | 232 | 455 | jeden šikmý prút v sklone strechy |
| W | zavetrovací väzník – **leží** medzi väzníkmi (príznak `brace`, 146/146) | 146 | 315 | plochý, zvislice na oboch koncoch, výška ≈ osová vzdialenosť väzníkov (855 / 955) |
| PN | nárožný väzník | 79 | 160 | **/** + koncová zvislica (78/79), 4 diagonály, dĺžka dolného pásu 2,9 – 4,2 m* |
| NK | nárožná krokva (1 prút) | 59 | 122 | jeden šikmý prút v sklone nárožia |
| O | **2025: stĺp** (HU oszlop); **od 2026 = okapová fošňa montáž** (Pamir „Okapová fošna“, pozri `PRVKY_KROVU.md`) – overené výkresom 25ZK048: O1 140×140 dĺžka 2 648 (2 ks pod pergolou). Starší odhad „výmena“ bol zlý. | 60 | 73 | 1 prút |
| P | nosník / prievlak | 47 | 65 | 1 vodorovný prút, výška 200 – 360 (aj 45) |
| GL | štítový rebrík | 32 | 51 | plochý, zvislice + diagonály. Prúty **45 × 120**, v jednej zákazke 45 × 145 (45 v rovine rebríka, hrúbka `th` 120). |
| G | **trám / vzpera** (HU gerenda) – overené výkresom 25ZK048: G1 trám 140×140 na stĺpoch, G2 vzpery 100×140 1 000 mm, G3 trám 60×140 na stene pod krokvami | 17 | 33 | 1 prút |
| ST | stĺpik / stenový rám – OVERIŤ | 14 | 26 | |
| RI, OS, OP, U, T, KV | zriedkavé (1 – 3 zákazky) – OVERIŤ | | | U = malý pultový väzník, T = plochý väzník |

Varianty jedného typu:
- `.1` / `.2` znamená zrkadlový kus alebo inak orezaný kus (N1.1, N1.2).
- `a` / `b` / `c` je ďalší variant, napríklad `V3.1a`, `GL4b`.
- Výrobný výkres ich má ako samostatné listy. V .pmr je to jedno označenie.

## PLATÍ (overené na celom archíve)
- **Každá pracovná rovina má jeden sklon. Rôzne roviny môžu mať rôzny sklon** (valba, prístavba, iná časť budovy). V archíve mali V v 47 zo 47 zákaziek rovnaký sklon, ale na to sa nespoliehať: pracuje sa so sklonmi rovín, nie s jedným sklonom strechy (používateľ 3. 12.).
- **Dolný pás V, N aj PN je vždy vodorovný.** Platí pre 485 z 486 V, 247 z 247 N a 79 z 79 PN.
- **N a K majú sklon svojej roviny α.** Platí v 34 z 35 zákaziek. Výnimkou je valba s iným sklonom, pozri nižšie.
- **PN a NK majú sklon nárožia atan(tg α / √2).** Platí v 35 z 35 a v 28 z 29 zákaziek.
  - Príklady: 22° → 15,9°, 23° → 16,7°, 25° → 18,2°, 26° → 19,0°, 30° → 22,2°.
  - Pri dvoch rôznych sklonoch rovín (strecha 12°, valba 18°) je to atan(p·q / √(p² + q²)), kde p = tg α₁, q = tg α₂. Vychádza to 10,1°, presne ako v archíve.
- **Napájací väzník leží v pôdoryse buď kolmo na odkvap (0°), alebo je to rohový pod 25°.**
  - Počty v archíve: 0° 791 kusov, 25° 194 kusov, 20° 40 kusov.
  - Rohový pod uhlom θ má sklon atan(tg α · cos θ). Pri 25° je to 0,906 · tg α (22° → 20,1°, 25° → 22,9°).
  - Typicky je to N1 v rohu valby.
- **Krokva K je vždy kolmo na odkvap (0°).** Nárožná krokva leží pod 45°.
- **Zavetrovací väzník W je jediný ležiaci typ.** Ležiaci kus bez W, alebo W, ktorý neleží, znamená chybu v označení.
- **Nárožný väzník aj napájací väzník majú koncovú zvislicu pri vysokom konci** (pri nárožáku / hrebeni). Výnimky sú 4 kusy N a 1 kus PN v jednej zákazke.
- Väzník na .pmr nemá previs v 395 zo 481 V. Previs robí predĺženie alebo krokva. Keď previs je, medián je 350 mm.

## Kontrola pri načítaní (`typCheck`, Kontrola → rozdiely, sivo „tvar: …“)
- Kontroluje vodorovný dolný pás, sklony N, K, PN a NK voči sklonom rovín (aj pri pootočení v pôdoryse a pri inom sklone valby), koncovú zvislicu, dĺžku dolného pásu N (do 3,5 m) a W ↔ ležiaci.
- Na celom archíve dáva 7 upozornení na 1 437 typov. Všetky sú skutočné výnimky: pergola v sklone 10°, kusy N bez koncovej zvislice, krokva v inom sklone.
- Je to len informácia. ✓ výrobnej kontroly to nemení.

## Odhad typu z tvaru (`typGuess`)
- Typ z tvaru bez označenia sedí v 1 235 z 1 281 prípadov (96 %).
- Mýli sa pri V, ktorý vyzerá ako N alebo PN (krátky zrezaný V so zvislicou), a pri krokvách s neobvyklým tvarom.
- Zatiaľ sa nepoužíva na prepis mien. Slúži na kontrolu a na budúce dopĺňanie kusov bez podkladov.

## Ďalej (na stavbu strechy z pôdorysu)
- Valba: rad V lichobežníkov (/-\) ide od valby po kroku s (≈ 1 000 – 1 090 mm).
  - Plochý vrch rastie o 2·s a výška klesá o s · tg α.
  - Príklad 25ZK020: plochý vrch 2 129 → 4 210 → 6 303, výška 2 401 → 1 934 → 1 471 (s · tg 25° = 485, namerané 467).
  - Platí to približne. OVERIŤ presne, či ide o hornú hranu alebo os pásu.
- N sú v rade kolmo na odkvap. V rohu sú rohové pod 25°. PN v uhlopriečke má sklon atan(tg α / √2).
- Všetky tieto pravidlá sa dajú overiť z pôdorysu a sklonu.

## Rozmiestnenie – ako sa väzníky kreslia (archív 2025, 50 budov s pravouhlým radom V; 3. 12.)
Zdroj: rozmiestnenie v .pmr a obrys stien. Polohy kusov z .pmr sedia s výkresom krovu na 4 zákazkách 231 z 231 (`zdroje.js`), takže ide o polohy z výkresov.
- **Rozteč V je na zákazke jedna**: 1 000 mm (23 budov), 950 (10), 900 (7), menej často 925, 875, 850, 800, 700, 600, 500. Pri krajoch sa rozteč skracuje, aby rad vyšiel na budovu (25ZK048: 609, 596, 867, potom 10× 1 000, potom 867, 596, 389). Rad je súmerný v 21 z 50 budov.
- „0“ v rade = dva kusy v jednej osi (viacvrstvový alebo delený väzník). „45 + 855“ = zdvojený väzník posunutý o hrúbku.
- **Sedlová strecha**: prvý a posledný V (štítový) má os 75 mm od vonkajšieho líca štítovej steny (14 a 13 budov).
- **Valbová strecha**: prvý lichobežník V je **asi 2 m od líca valbovej steny**. Medián je 2 050 mm, väčšina 1 900 – 2 300, a to bez ohľadu na šírku budovy (6,7 – 20 m). Zvyšok valby pokrývajú napájacie N a nárožný PN. Výnimky (4 900 mm) majú inú zostavu valby.
- **Konce V** presahujú líce steny o previs: najčastejšie 1 000, 900, 800, 750, 600 a 400 mm. 0 znamená bez previsu (previs robí krokva).
- **Napájacie N**:
  - Kolmé na V na valbovej stene: 519 kusov.
  - Rovnobežné s V pri rohoch: 168 kusov, sú posunuté voči rastru V, nepokračujú v ňom.
  - Rohové šikmé: 25° / 65° (104 a 104 kusov), menej 20° / 70° (22 a 22) a 10° / 80°.
- OVERIŤ: presné pravidlo krajných polí (ako sa delí zvyšok) a poloha N pri rohu voči nárožiu.
