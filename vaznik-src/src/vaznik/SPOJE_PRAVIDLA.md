# Naučené pravidlá spojov (Väzník)

Každá pripomienka používateľa k spojom sa zapíše SEM, jej čísla do `spravidla.js` (objekt `SPP`).
Pred akoukoľvek zmenou osadzovania si tento súbor prečítaj; nové pravidlo pripíš do správnej sekcie s dátumom.
Novšie pravidlo má prednosť pred starším – staré vtedy uprav, nenechávaj protiklady.

## 0. Všeobecné zásady
- Opravu over na CELEJ zákazke (číselne: vytŕčanie, záber, kolízie, dosadnutie), nie len na jednom mieste.
- Keď pre spoj nie je dobrá poloha, radšej ho vynechaj a nahlás v Kontrole, než ho položiť na predvolené miesto mimo dreva.
- Nič nesmie vytŕčať z dreva ani prečnievať mimo pomúrnice.
- Kovanie nikdy nejde DO dreva ani DO plechu – leží na povrchu (na styčníkovom plechu o hrúbku plechu ďalej od dreva).
- Rovnaký spoj sa nekladie dvakrát na to isté miesto (duplikáty sa pri načítaní mažú) ani na susedné miesta toho istého väzníka.
- Montážnik nesmie nič lúštiť: jasné symboly, karty, kódy ako na výkrese.

## 1. Štandardné (automatické) spoje
- Štandardy začínajú prázdne, dopĺňame ich spolu jeden po druhom; staré textové pravidlá sa ignorujú.
- Situácie: kotvenie pomúrnice, pomúrnica koniec / stred / šikmý väzník, námetok kolmo / šikmo, rohové námetky, zavetrenie.
- Predvolené: A01 kotvenie pomúrnice; D02 obojstranné uholníky pri každom uložení spodného pásu na pomúrnicu; rohové námetky B03.
- Panel stručne („nikto nemá čas čítať romány“): riadok = situácia · symbol · počet; pod riadkom detaily a „Osadiť len tieto“.
- „Doplniť spoje“ = všetky miesta bez spoja; „Prepočítať automatické“ = automatické podľa pravidiel, ručné ostanú.
- Ručne preložený spoj = ručný, automatika ho neprepisuje.
- Detail nie je viazaný na druh uzla – dá sa použiť aj inde; kotvenie patrí len na pomúrnicu.
- Detaily dvojúrovňové (B03…): spodný a horný pás zvlášť (dve kliknutia); kusy dole a hore môžu byť rôzne.

## 2. Pomúrnica – kotvy (A01)
- A01 = rozperná kotva M12-180 (DOMAX PBK) + veľkoplošná podložka DIN 440 M12 namiesto štandardnej.
- Kotva v strede poľa (medzera medzi dvoma väzníkmi), po osi pomúrnice, naprieč na stred pomúrnice; aj pri šikmom nárožnom väzníku.
- Ľahká krytina = v každom poli, ťažká = v každom druhom.
- Najbližšie 80 mm od konca pomúrnice; za posledným väzníkom 300 mm; v krajnom poli kotva pri väzníku, keď za ním nie je miesto.
- Krajné pole už má kotvu v strede do 700 mm od konca → stačí tá (nie dve).
- Nadväzujúce úseky pomúrnice v jednej línii = jeden priebeh: pole cez styk úsekov má kotvu v strede, na styku nie sú „koncové“ kotvy.
- Väzník položený POZDĹŽ pomúrnice (štítový/bočný): kotva vedľa neho na voľnej časti s rezervou na uholník z boku; pri nedostatku miesta upozorniť.
- Rezerva kotiev na styky pomúrníc vo výpise: Σ dĺžka pomúrníc / 5 m × 2.
- Kotvy sa kladú len zhora.

## 3. Pomúrnica – uholníky (D02, D05, KPL 4)
- D02 = uholník z KAŽDEJ strany väzníka (jeden z jednej, druhý z druhej); na tú istú stranu len keď druhá strana naozaj nejde. D05 = z jednej strany.
- Spoj je navrhnutý na 2 uholníky → vždy 2 ks. Štandard 1/1 (jeden z každej strany); keď sa z jednej strany nezmestí, oba idú na druhú stranu (nie menej kusov). (30. 11.)
- Dva z tej istej strany: dvojica CENTROVANÁ na os pomúrnice (priesečník osí), nie prvý v strede a druhý odsunutý ku kraju. (30. 11.)
- CENTRICKY = DVOJICA SPOLU: oba uholníky pri priesečníku osi väzníka a osi pomúrnice, protiľahlé len ±10 mm od seba (striedačka klincov) – NIE každý zvlášť na stred pomúrnice (pri šikmom väzníku ich to rozhodilo ~150 mm od seba: „takto ďaleko určite nie“). Celé rameno musí ležať na pomúrnici. (1. 12.)
- Keď sa uholník z druhej strany nezmestí a oba idú na jednu stranu → Kontrola hlási „treba ŠIRŠIU POMÚRNICU (aspoň X mm)“ – používateľ: „takéto nie, treba dať najavo, že treba širšiu pomúrnicu“. (1. 12.)
- Väzník na rohu pomúrnice má dve miesta ul (jedno na každej pomúrnici, tá istá poloha) = JEDNO uloženie: rovnaký detail len raz (pri načítaní sa duplicita odstráni), inak 4 uholníky. (1. 12.)
- Statika: rameno A do väzníka (zvislé), rameno B do pomúrnice (vodorovné); stred dvojice na priesečníku osí väzníka a pomúrnice.
- Protiľahlé uholníky posunuté o polovicu rozostupu klincov (±10 mm pri rozostupe 40) → klince jednej strany idú medzi klince druhej; kolízia klincov = bližšie ako 15 mm.
- Dva uholníky z tej istej strany „takmer k sebe“ (šírka + 2 mm).
- Rozostupy klincov podľa EC5 tab. 8.2 × 0,7 (oceľ–drevo), min. 5d od hrán, 10d od konca.
- KPL 4: do väzníka najprv rady ďaleko od ohybu (7d), do pomúrnice najprv rady pri ohybe (páčenie pri zdvihu).
- Celé vodorovné rameno musí ležať na pomúrnici – posun pozdĺž pásu (nárožné väzníky cez roh pomúrnice); presah mimo pomúrnice neprípustný; čo najbližšie k stredu.
- Styčníkový plech NEVADÍ – konvexné klince sa cez plech nastrelia (30. 11.). Uholník na plechu leží o hrúbku plechu ďalej od dreva.
- D02 (uholníky) do námetku nepatria – pri vv len THT.
- Dosadnutie ramena sa overuje lúčom na skutočný povrch v mriežke 3×3 bodov, nie bodmi v obálke prvku (obálka púšťala body nad šikmo zrezaným rohom pomúrnice). (1. 12.)
- Posun uholníka na styčníkový plech (+1,2 mm) sa hodnotí už pri hľadaní polohy, nie až po ňom (po posune rameno presahovalo). (1. 12.)
- Prekrytie plechov podľa skutočných obdĺžnikov ramien; kontroluje sa aj so susednými väzníkmi (nárožie). (1. 12.)

## 4. Námetok → väzník / nárožák (vv, THT)
- V spoji vv nie uholník, len THT.
- Montážny návod C01–C03: z boku námetku šikmo v pôdoryse do hostiteľa, 2 skrutky v páse nad sebou.
- Poloha sa hľadá na skutočnom dreve (lúč): strana × výška v páse × odsadenie od konca × uhol; bez vyčnievania.
- Vstup ďalej od zrezaného konca: 90–150 mm, prednostne 110 (tenký zrezaný koniec sa štiepi). (30. 11.)
- Hrot aspoň 6 mm pod povrchom dreva. (30. 11.)
- Skrutka nesmie prechádzať vzduchom: medzera medzi námetkom a hostiteľom po osi skrutky ≤ 2 mm; hlava musí dosadnúť na drevo (vstup nie vo vzduchu pri zrezanom konci) ≤ 2 mm. (30. 11. – používateľ si všimol skrutku „mimo dreva“)
- Keď bežná poloha nevyhovie, hľadať rozšírene: viac odsadení (90–190 mm) a sklon skrutky vo výške pásu ±10–30° (vodorovne preferované). (30. 11.)
- Záber v hostiteľovi ≥ 6·d.
- Horný pás je šikmý: výška v páse kolmo na os pásu, nie zvislo. (30. 11.)
- Námetok bez samostatného horného pásu (jeden prvok): horné THT vynechať. (30. 11.)
- Obe skrutky jedného pásu z tej istej strany námetku.
- Rohové námetky (dva do jedného miesta nárožáka z oboch strán): druhý námetok zrkadlovo; skrutky NA STRIEDAČKU po výške – A, nad ňou B, potom A, potom B; nikdy dve vedľa seba v rovnakej výške. (30. 11.)
- Koniec námetku = jeden uzol pre oba pásy.
- Na jednom mieste nikdy dva varianty toho istého detailu (B03 aj B05) – vznikli 4 skrutky v jednom páse. Automatika pri náhrade starý variant odstráni, pri načítaní ostane dlhší. (1. 12.)
- ŠABLÓNA (1. 12., používateľ poslal vzor „takto by to malo byť, všetko čo nie je takto je zle“): každý námetok 2 skrutky v páse z vonkajšej strany, vodorovne, ~45° v pôdoryse, ~110 mm od konca; rohová dvojica na striedačku po výške (A, B, A, B) v rozsahu 25–75 % výšky pásu (trochu bližšie k sebe). Žiadne sklony ani iné polohy navyše.
- Rohové námetky = len skutočná zrkadlová dvojica NÁMETKOV (N…) z druhej strany hostiteľa s podobným uhlom (cos ±0,15). Iné dvojice (napr. PN2 → N11) sú spoj, ktorý sme ešte neriešili – automatika ich nechá tak. (1. 12.)
- ROVNAKÝ UZOL = ROVNAKÉ SKRUTKY: podpis uzla (typ námetku > typ hostiteľa, úroveň, kus, uhol k hostiteľovi po 5°, partner, rola A/B) → prvé riešenie sa použije pri všetkých rovnakých uzloch (aj nevyhovujúce – vyzerá všade rovnako a označí ho Kontrola). (1. 12.)
- Oba pásy rovnakým princípom: výška skrutky v páse kolmo na os pásu v ráme prvku (dole bola svetová os z → skrutky sa zbiehali). (1. 12.)
- Keď šablóna na mieste nespĺňa pravidlá (záber, vzduch, vytŕčanie), program NEVYMÝŠĽA inú polohu ani iný typ – miesto označí v Kontrole a rozhodne používateľ. Automatická výmena za dlhší typ (B05) je vypnutá: „pridal si aj tam, kde to ešte neriešime“. (1. 12.)
- Skrutky toho istého spoja, rohovej dvojice aj VŠETKY skrutky v tom istom hostiteľovi od seba aspoň 5·d – nekrížia sa, hroty sa nestretávajú. (30. 11., rozšírené 1. 12.)
- Hrot nesmie vyjsť ani BOKOM: hrot posunutý o polomer + 1 mm do 4 strán musí ležať vnútri hostiteľa (na nároží sa drevo zužuje). (1. 12.)

## 5. Krokvová spojka (E01/E02)
- Dva plechy pod 90° so spoločnou hranou – horný na boku horného prvku, spodný na boku spodného; E01 horný / E02 spodný pás zrkadlovo.

## 6. Zavetrenie
- Modré = zavetrenie spodného pásu – Pamir ho dáva VŽDY naplocho; červené = zavetrenie diagonál. (10. 11.)

## 7. Symboly
- Tvar = čo spája, farba = čím, výplň = výška (obrys/plný/polovica), značky; písmeno kotvy (R rozperná, C chemická).
- V 3D: z diaľky malé, bližšie väčšie, pri samotnom spoji zmiznú (vidno skutočné kusy), ale ostanú klikateľné; tesne nad svojím spojom.
- Na pomúrnici všetky symboly v rovnakej výške nad pomúrnicou. (30. 11.)
- Námetok: rohová dvojica – symbol 330 mm od osi hostiteľa (súmerne); ostatné námetky 230 mm od konca; vždy 150–400 mm od miesta spoja, nikdy ďaleko mimo spoja. (1. 12.)
- Náhľad nového spoja oranžový aj so symbolom.
- Na výkrese: každý symbol rovnako veľký (≈ 3,6 mm), priamo na mieste spoja, pri strete odsunutý s odkazovou čiarou; nie príliš veľké.

## 8. Kladenie a ovládanie v modelári
- Prichytenie citlivo (tolerancia v pixeloch), nie skok na stred z diaľky.
- Krok 5 mm od najbližšieho prvku, v tesnote 1 mm; kóty k prvkom okolo, vždy voľné.
- Klik mimo = zrušiť každý výber.
- Klik na drevený prvok = len jeho spoje / vhodné detaily; vybraté prvky plné, okolie priesvitné, čo nesúvisí veľmi slabo.
- Chybné spoje v celej streche červený „!“ viditeľný aj z diaľky; klik v zozname = ukázať v streche.

## 9. Výpisy
- Výpis pre montáž: karta na každý detail – obrázok, značka a kód ako na výkrese („chytí to do ruky a vidí: toto je toto“).
- Výpis do skladu: po skupinách, kód skladu, počet, políčko na odškrtnutie, súčty a podpisy.
- Knižnica: krátky popis „2× THT · Ø6,0-100“ + piktogram polohy (horný/spodný pás/diagonála), nie skratky.

## 10. Poučenia z ladenia (čo som sám zistil – nerobiť znova)
- Nikdy tichý náhradný tvar: keď výpočet polohy (vvScrew, platesFitAll) nenájde miesto, NEkresliť predvolenú polohu z typu – tá je mimo dreva. Vynechať / nahlásiť. (30. 11.: horné THT „do vzduchu“ pri námetku bez horného pásu)
- Na šikmom prvku (horný pás) merať polohu v ráme prvku (F.V = výška kolmo na os), nie zvislo vo svete – 150 mm od konca je pás inde. (30. 11.)
- Námetok, ktorý je jeden prvok (krátky), nemá c.zT – každý kód pre horný pás to musí ošetriť.
- Rohová dvojica = dva vv spoje na tom istom hostiteľovi bližšie ako 300 mm; rozhodnutia (strana, výška) robiť pre dvojicu spolu, inak vzniknú kríže.
- Polohy sú v pamäti (VVC, VVS, SEGS, UFA, GCACHE) – pri testoch volať spL.vvReset(), inak sa zmena neprejaví a test klame.
- Overovať číselne na celej zákazke: window.__vvlog (skóre, out, emb, fz, off) a spL.vvSegs() (vzdialenosti skrutiek), window.__ullog (uholníky). Obrázok z jedného miesta nestačí.
- „Kontrola“ (checkList) hlási len to, čo meria – vytŕčanie hrotu do 0,5 mm prešlo, hoci bolo vidno. Prahy brať prísne (tipCover).
- Pri hodnotení polôh: veľká penalizácia = neprípustné (vytŕča, mimo, kolízia), malé = vkus (uhol, odsadenie). Neprípustné nikdy nevyvažovať vkusom.

- Partner rohového námetku = zrkadlový námetok z DRUHEJ strany hostiteľa s podobným uhlom (a rovnakým typom), najbližší – nie „prvý do 300 mm“. Pri PN sa v jednom mieste stretajú 4 námetky (N1 aj N2 z oboch strán); prvý nájdený býval z tej istej strany alebo iný typ → zlá striedačka aj strana. Prečo boli niektoré rohy dobré: stretali sa tam presne dva námetky. (30. 11.)
- Diagnostika „prečo tu dobre a tu zle“: vypísať pre každé miesto rozklad skóre (sg, off, ang, emb, out, fz, hok, partner) a porovnať skupiny – rozdiel je takmer vždy v jednom vstupe (tu partner), nie v geometrii. (30. 11.)

- Návrh zmeny (iná skrutka, iný detail) dávať až po preverení VŠETKÝCH polôh podľa pravidiel a s dôkazom (čísla + obrázok). 30. 11. som navrhol THT 6×120 podľa obrázka, kde jedna skrutka išla 22 mm vzduchom – kontrola vzduchovej medzery vtedy neexistovala (woodAlong toleroval medzeru do 60 mm). (30. 11.)
- Diagnostika „čo bráni“: postupne uvoľniť po jednom pravidle (test/diag_n2.mjs) a sledovať záber – ukáže, ktoré pravidlo je limitujúce. (30. 11.)

- Pred záverom „nedá sa“ vždy úplné prehľadanie (spL.vvBrute, test/brute2.mjs) – obmedzené hľadanie dvakrát viedlo k zlému záveru. (1. 12.)
- Duplicitné tabuľky sú pasca: HT0 v spgeo.js bola kópia SEED_HT bez B05 → nový typ sa správal ako „len spodný pás“. Jeden zdroj (htOf). (1. 12.)
- Skúška typu (vvOk) nesmie zanechať skrutky v pamäti (SEGS/VVC) – inak skúšaný typ koliduje so sebou samým. (1. 12.)

- Osovo zarovnané kvádre (Box3) na šikmé prvky NEPOUŽÍVAŤ na kolízie – pri 45° väzníku sa „prekrývajú“ vždy a algoritmus potom zvolí horšiu polohu. (1. 12.)

- Výkon: lúče a kolízie len s prvkami / skrutkami v okolí miesta (nearEls), hľadanie uholníka hrubo→jemne, polohy THT sa pamätajú medzi načítaniami (localStorage, kľúč = zákazka + SPP + strecha + verzia algoritmu 'alg4' – pri zmene vvScrew zvýšiť). Prvé načítanie ~7 s, ďalšie okamžite. (1. 12.)

- Bočný test lúčmi rovnobežnými s osou cez woodAlong NEFUNGUJE: posunutý lúč štartuje vnútri vlastného dreva, „hrúbka námetku“ vyjde 0 a všetko sa javí ako vytŕčajúce. Správne: bod hrotu posunúť a testovať, či leží vnútri hostiteľa (parita priesečníkov). (1. 12.)

- 2D bod pomúrnice (P0.A = [x, y]) mínus 3D bod = NaN → skóre NaN → výber polohy sa potichu pokazí. Pri platesOf vždy doplniť z: [A[0], A[1], 0]. Overiť, že meranie nevracia null/NaN. (1. 12.)

## Otvorené (čaká na upresnenie)
- Šablóna THT nevyhovuje na 25WW22 pri N2 → PN1/PN3 a PN2 → N11 (28 skrutiek, záber −20 až 33 mm) – označené v Kontrole, čaká na rozhodnutie používateľa. (1. 12.)
- 1. 12. (snímky používateľa, 01:57) – ďalší postup po jednom, každé s overením snímkou TOHO ISTÉHO miesta:
  1. VYRIEŠENÉ 1. 12. ráno – bočné vytŕčanie hrotu (test bodu vnútri hostiteľa), rozostup 5d pre všetky skrutky v hostiteľovi, 4. stupeň jemného hľadania pre zostávajúce zlé miesta.
  3. Uholníky pri šikmom väzníku: jeden uholník zrejme čiastočne pod väzníkom / zvislé rameno nie na líci – overiť polohu zvislého ramena voči skutočnému lícu väzníka (lúčom), nielen dosadnutie vodorovného.
- PN2 → N11 (vv:20, vv:32): po zrýchlení hľadania záber 4–30 mm v spodnom pase – hrubšia mriežka stratila dobré polohy; vyriešiť cieleným jemným hľadaním len pre zlé miesta. (1. 12.)
- Uholníky na rohoch pomúrnice (ul:0:22, 11:12, 29:12): po oprave tvaru pomúrnice 1 bod z 9 vo vzduchu + prekrytie so susedným miestom toho istého väzníka (dve miesta ul jedného väzníka pri rohu – v praxi má byť jedno uloženie). (1. 12.)
- Klince uholníkov z oboch strán bližšie než 15 mm pozdĺž pásu: 9 miest na 25WW22 (N1 na pomúrnici, PN pri nároží) – aj po zvýšení penalizácie; preveriť úplným prehľadaním. (1. 12.)
- VYRIEŠENÉ 1. 12.: N2 → PN1 / PN3 (25WW22) – úplné prehľadanie (~128 000 polôh: výška, strana, 90–220 mm, uhol 10–85°, sklon ±45°): 6×100 pri ≥ 90 mm = 0 vyhovujúcich polôh; 6×120 = 691 vyhovujúcich, aj dvojice ≥ 5d. Automatika dáva B05 (6×120), záber 37–41 mm. (Predošlý záver „6×120 nepomôže“ bol chybný – obmedzené hľadanie.)
- PN2 → N11 (vv:32, 25WW22) spodný pás: aj s B05 záber 31 mm, hoci úplné prehľadanie našlo pre 6×100 polohu so záberom 50 mm (uhol 70°, sklon −15°) – bežné hľadanie ju nenájde. Preveriť.
