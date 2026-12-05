# Podklady zákazky – čo z ktorého zistíme a ako ich porovnať

Strecha sa skladá ako lego zo všetkých podkladov. Každý podklad sa porovná s každým (`zdroje.js`) a výsledok je v Kontrole v časti „Podklady navzájom“.

## Podklady a čo dávajú
| Podklad | Kde | Čo z neho | Kód |
|---|---|---|---|
| Projekt Pamiru `.pmr` | 05_Statika/01_Pamir | tvar a rozmiestnenie väzníkov, steny, pomúrnice, stuženie | pamir.js |
| MXF | 06_Výroba | presné tvary vyrobených väzníkov a ich osadenie | mxf.js, mxsol.js |
| Výrobný výkres | 06_Výroba | pořezové schéma (dĺžky, uhly, prierezy), počty, dosky | vyroba.js |
| TrussList | 06_Výroba | počty, rozpätie, výška, sklon | vyroba.js |
| **Výkres krovu** | 06_Výroba („Výkres krovu“, HU „Tetőrajz“) → 05_Statika/10 („Návrh krovu … odsúhlasenie“, „Jóváhagyási terv“) → 02_CP („Návrh krovu k CP“, „Ajánlati terv“) | popis každého kusu s polohou a smerom, varianty .1/.2, sklony, poznámky (stĺpy a trámy: prierez, dĺžka, počet; prierez pomúrnice a krokiev; stuženie po kusoch; plocha), **rezy**: prečiarknutý obdĺžnik = prierez prvku vo svojej výške | vkrov.js |
| **Výkaz materiálu** | 06_Výroba/MaterialVazniky*.xlsx | počty po variantoch (N1.1 ×3, N1.2 ×4), vrstvy, kubatúra, plocha strechy, rezivo podľa prierezov | matxl.js |
| PLR výkres | 06_Výroba/PLR výkres.pdf | súpis vyrobených variantov: sklon, hrúbka, dĺžka, výška, počet (viacvrstvový = viac kusov) | vkrov.js parsePlr |
| Laser DXF | 06_Výroba/laser | tvar vyrobeného väzníka (zatiaľ sa nečíta) | – |

## PLATÍ
- Výkres krovu je pevný zdroj. Rezivo (G, O, P…) sa stavia podľa jeho poznámky (prierez, 1 kus), nie podľa .pmr (25ZK048 G3).
- Zarovnanie výkresu na model: popis leží na osi kusu rovnakého označenia a v jeho smere. Ležiaci W a rebrík GL majú popis v strede svojej plochy. Keď sú všetky väzníky rovnobežné, posun pozdĺž nich sa hľadá skenovaním.
- pdf.js delí popis na kúsky („V1“ + „1“ = V11). Slová v rovnakom smere, ktoré na seba nadväzujú, sa spoja. Popis vo vete („…podopretie väzníka T3“) nie je kus. Riadok sa pri veľkej medzere delí na úseky.
- **Výška v reze sa meria od vrchu pomúrnice** (sivý obdĺžnik …×45 v reze) = uloženie väzníkov = z 0 modelu. Kóty na výkrese bývajú od vrchu muriva (o 45 nižšie). 25ZK048 G3: kóta 387 od muriva = spodok −432 v modeli.
- Trám pod krokvami pri stene leží celý pred lícom steny. Krokva naň dosadá v líci steny (vrch trámu = spodok krokvy v líci).
- Stuženie na výkrese je po skladových dĺžkach: kus sa zaokrúhli nahor po 250 mm (2 001,99 → 2 250; 2 250,08 → 2 250). Dlhé kusy na mieru (19 940) sa porovnávajú presne (±100).
- Počty: výroba (materiál, TrussList, výrobný výkres, MXF) robí len väzníky. Kus, ktorý vo výrobe vôbec nie je (krokva z reziva), sa s ňou neporovnáva.

- PLR: rozmery sedia s obrysom MXF (25ZK046), ale nie vždy (25ZK050 V2: PLR 12 558 / 1 426, MXF 12 500 / 1 528). Kým nevieme, čo PLR meria, je rozdiel voči MXF len informácia (OVERIŤ). Bez MXF sa porovnáva s rámom .pmr a rozdiel je chyba.
- PLR stĺpce majú rôznu šírku (110 b. 26ZK071 … 199 b. 25ZK055): hodnoty sa berú len zo stĺpca, v ktorom stojí popis „n ks typ“ (začiatky riadkov Délka/hossz), inak sa čítal susedný typ (26ZK071, 25ZK072 – prehodené sklony a hrúbky). V 26ZK071 je dĺžka PLR ≈ dĺžka MXF / cos sklonu – PLR asi meria pozdĺž sklonu (OVERIŤ).
- Mierka výkresu krovu: pdf.js môže „MĚŘÍTKO 1:80“ rozdeliť na kúsky – hľadá sa aj v riadku hlavičky; s predvolenou 1:75 boli popisy 26ZK071 posunuté lineárne až o ±450 mm.
- .pmr: stena môže nemať ani jeden referenčný bod (26ZK138) – počiatok profilu sa vtedy berie zo začiatku najdlhšej hrany, inak padlo celé načítanie.

- Keď .pmr je starý návrh a výroba (MXF) je iná (25ZK027: návrh 16°, výroba 19,5°, iné typy):
  - väzník s doskami, ktorý výroba nemá, sa do strechy nedáva;
  - typ, ktorý je len vo výrobe, sa doplní z MXF;
  - typ s iným sklonom sa berie podľa MXF;
  - rezivo z návrhu ostáva, len ak ho na tom mieste ukazuje výkres krovu.

- Keď obrys stien .pmr nesedí s MXF (o viac ako 300 mm), steny a pomúrnice sa berú z MXF. Výška uloženia = najvyšší vrch steny pod dolnými pásmi + pomúrnica. Rozmiestnenie, roviny a stuženie z návrhu sa nepoužijú.

## Otvorené
- Prievlaky P sú v modeli na z = 0 ako väzníky, takže sa s nimi križujú (26ZK071 P2 × N14, N15; 26ZK147 P1/P2 × PN2) a v rohu na stĺpe sa dva prievlaky prekrývajú celým prierezom (26ZK147). Rez výkresu 26ZK165 má P1 vyššie než model. OVERIŤ s používateľom, kde má prievlak ležať (pod väzníkmi?) a ako sa stretávajú v rohu.
- Nárožný väzník PN a nárožná krokva NK ležia na jednej osi a prekrývajú sa (aj podľa osí v Podlaží); v 3D sa prenikajú o celú hrúbku. OVERIŤ: kreslí sa NK vedľa PN (príložka)?
- Prút „1“ pri päte (N, V väzníky 26ZK147, 26ZK071) končí 20 mm nad spodným pásom – OVERIŤ, či je to tak vo výrobe.
- 25ZK027: steny a uloženie sú už z MXF. Roviny strechy z výroby nie sú (MXF ich nemá), takže plocha v hlavičke sa neukazuje. Krokvy K1–K6, nárožné krokvy NK1–NK4 a O1–O3 sú len na výkrese krovu, model ich zatiaľ nemá. Stuženie je len na výkrese.
- 25ZK055: v 05_Statika nie je .pmr, návrh z 02_CP nesedí s výrobou (chýbajú N4, N5, NK1, O1, O2, PN2, V3, KV). Strechu treba poskladať podľa výkazu materiálu a výrobného výkresu.
- Laser DXF: čítať tvar vyrobeného kusu, keď nie je MXF.
- Rezy: väzníky (pásy v reze) zatiaľ nie, len rezivo s popisom pri priereze.
