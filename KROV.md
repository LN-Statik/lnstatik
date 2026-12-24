# Klasický krov – podklady a rozhodnutia (23. 12. 2026)

Čo je v appke, odkiaľ sú predvolené čísla a prečo sa krov správa tak, ako sa správa. Všetky čísla sa dajú zmeniť v pravom paneli; statika ani spoje tu nie sú.

Kreslenie, záchytné body a ťahanie koncov: `VAZNIKY.md` (platí rovnako).

## Pojmy → čo to je v appke
| Pojem | V appke |
|---|---|
| krokvová, hambálková sústava | Priečna väzba K (hambálok: jeden kus v osi alebo dva z bokov) |
| väznicová sústava, stojatá / ležatá stolica | väzba K so stĺpikmi (zvislé / „Päta k stene o“) + Pozdĺžna väzba P (väznica) |
| vešadlo, vzperadlo | väzba K: stĺpiky + vzpery „K stene“; sú len v rovine väzby |
| plná / prázdna väzba | dva typy K v jednom rade („Plná väzba každá n-tá“), dá sa zmeniť aj na hotovom rade |
| nárožná, úžľabná krokva | Druh Nárožná (NK), Úžľabná (UK): jeden klik na hranu strechy |
| námetková krokva | Druh Krokva (značka K1) so zárezom: jeden ťah = celý rad po nárožie alebo od úžľabia |
| polvalba | v appke dolná valba len po zadanú výšku, nad ňou štít (strecha.js); zložiť sa dá celá |
| výmena | tlačidlo „Vložiť výmenu“ na komíne alebo strešnom okne |
| nosník, prievlak | Nosník: drevo, oceľ, betón; nesie krokvy aj väzníky |

## Predvolené hodnoty a zdroje
| Hodnota | Číslo | Zdroj |
|---|---|---|
| komín nad strechou so sklonom nad 20° | 650 mm nad hrebeňom | bežná prax pri návrhu komínov [1]; prísnejšie ako vyhláška, ktorá pri zdroji do 0,3 MW žiada aspoň 0,6 m nad miestom vyústenia [2] |
| komín nad miernejšou strechou | 1 000 mm nad strechou pri komíne | [1] (plochá strecha 1 m nad jej rovinou alebo atikou) |
| odstup dreva od komína | 50 mm | návody výrobcov komínov [3] [4]; podľa vyhlášky odstup určuje výrobca, pri nehorľavej izolácii najmenej 10 mm [5] |
| medzera medzi strešným oknom a výmenou | 30 mm z každej strany | svetlosť medzi krokvami = šírka okna + 4 až 6 cm [6] |
| rozmery strešných okien v ponuke | 550 × 780 … 1 340 × 980 | katalógy výrobcov [7] [8] |
| spodok a vrch okna (len odporúčanie, appka nestráži) | spodok do 950, vrch od 2 200 nad podlahou | katalóg [7], odvolanie na DIN 5034-1 |
| zárez krokvy | 30 mm; najviac polovica výšky | tesárska prax hovorí o šestine až tretine výšky [9]; norma sa nenašla – **OVERIŤ**, preto je hranica číslo („Zárez najviac“) |
| nárožná krokva | o 40 mm širšia a vyššia ako krokva, znížená alebo skosená, neprerušuje sa výmenou | [10] – má byť vyššia, asi o polovicu; 40 mm je najmenej na dosadnutie námetkových celou plochou – výšku podľa statiky |
| rozostup plných väzieb | nie je predvolený (zadáva sa „každá n-tá“) | plné 4 až 5 m, prázdne 0,9 až 1,2 m [11]; iný zdroj 3,5 až 4,5 m [12] |
| hambálok | vypnutý | zmysel má pri krokvách nad 4,5 m, nad ním ostáva najviac 3,5 m [13] |
| uloženie nosníka v stene | 200 mm | bežná hodnota z praxe – **OVERIŤ** podľa steny a zaťaženia |

[1] https://www.estav.cz/cz/1894.zasady-pro-navrh-kominu
[2] vyhláška 248/2023 Z. z., príloha 9, bod 5.2.2 a) – https://static.slov-lex.sk/pdf/prilohy/SK/ZZ/2023/248/20230701_5554226-2.pdf; bod 5.2.1 odkazuje na STN EN 15287-1 (hodnoty normy sme nečítali – **OVERIŤ**); najmenšia výška komína nad terénom 4 m (plyn), 6 m (tuhé a kvapalné palivá)
[3] https://schiedel.com/downloads/sk-SK/Montážne návody/Montazny navod Schiedel STABIL 072021.pdf · [4] Schiedel UNI ADVANCED, návod na montáž
[5] vyhláška 401/2007 Z. z., § 14 ods. 8 – https://www.zakonypreludi.sk/zz/2007-401
[6] https://www.hausjournal.net/dachfenster-masse-sparrenabstand
[7] https://www.fakro.sk/att/Katalog_FAKRO_2022-06-20.pdf · [8] https://www.velux.co.uk/products/sizes
[9] https://www.woodworker.de, https://www.finehomebuilding.com (diskusie tesárov, nie norma)
[10] https://www.baunetzwissen.de/glossar/g/gratsparren-6623563
[11] https://www.ceskestavby.cz/clanky/strecha-stresni-krytina-tesarstvi-5545.html · [12] https://ss-graditeljska-zg.skole.hr/wp-content/uploads/sites/1145/2025/04/Krovista.pdf
[13] https://www.baunetzwissen.de/bauen-im-bestand/fachwissen/dach-konstruktion/kehlbalkendach---konstruktion-148254
Rozpätia sústav na porovnanie: https://www.fa.cvut.cz/fakulta/lide/15123-ustav-stavitelstvi-i/ov/jak-na-bakalarskou-praci/bp_053_kane_sikme_strechy_250227.pdf

## Rozhodnutia
1. **Nič sa nespája samo.** Výšky väznice, klieštin, hambálka aj nosníka sú čísla. Dosadnutie, osadenie strechy, výmena, „Po okraj strechy“ a „Na stred medzi krokvy“ sú tlačidlá; návrh pri kreslení je vidno v náhľade. Čo nesedí, povie kolízia alebo veta z `kontrolaKrovu.js`.
2. **Nové vlastnosti typov sú vypnuté**, staré projekty majú drevo presne rovnaké (test porovnáva odtlačky s pôvodným kódom).
3. **Krokva na väzníkoch, alebo námetková?** Rozhoduje zárez typu: bez zárezu je to krokva na väzníkoch a ostane, ako je nakreslená – len koniec, ktorý by išiel cez väzník, skončí na jeho boku (24. 12. používateľ: „nemôže rezivo takto trčať do reziva“; `koniecKrokvy.js`); so zárezom patrí ku klasickému krovu – má zárez na celú šírku (cez roh ide šikmo) a konce sa jej orežú po ostatných krokvách. Nový typ sa zarezáva, keď strechu na podlaží nesú krokvy.
4. **Kto ustúpi v spoločnom konci:** čo cez miesto prechádza ďalej, ide celé; potom nárožná a úžľabná; krokva väzby a námetková skončia na ich boku; dve nárožné sa stretnú v osi uhla. Krokva tesne vedľa vrcholu strechy (za hrebeňom jej ostane menej ako 200 mm) cez vrchol neprechádza – nárožná s úžľabnou idú celé; zvyšok kratší ako 100 mm sa nerobí.
5. **Znížená nárožná** leží o pokles roviny na svojom boku nižšie; **skosená** má hranu v nároží a hore je zrezaná po oboch rovinách (rozmer v rezive ostáva celý).
6. **Zárez hlbší ako dovolený sa neurobí** – krokva ostane celá a ukáže sa prienik s dôvodom.
7. **Výmena** je kolmo na krokvy medzi najbližšími celými krokvami (na nárožnej šikmým rezom), prierez ako krokva. Pri komíne drží odstup aj jej spodná hrana. Keď je k hrebeňu bližšie ako 150 mm, horná výmena nie je a krokvy pri komíne končia. Komín má otvor v rovine, v ktorej stojí, cez hrebeň v oboch. Väzník ani nárožná krokva sa neprerušia.
8. **Stĺpik** väzby je od väzného trámu, inak od steny alebo nosníka pod ním, inak od „Päty nad stenou“. Na úrovni vrchu stien sa berie, že stojí na strope; vyššie bez podpery to kontrola povie.
9. **Nosník** je podperou ako stena. Keď je nižší ako koruna stien, nesie len krokvy – väzník by sa podľa neho uložil nízko.
10. **Strešné okno** si pamätá stred v pôdoryse a rozmer; výška nad podlahou vyplýva zo strechy (zadaná okno posunie po spáde), pri zmene sklonu ide okno s rovinou.
11. **Prút po drevo** sa oreže po prvom dreve, na ktoré pri konci narazí (500 mm pred koncom až 300 mm za ním).

## Úpravy po nakreslení
- Zmena sklonu, obrysu alebo výšky strechy vezme krov so sebou – pravidlá a skúšky sú vo `VAZNIKY.md` (Úpravy strechy po nakreslení krovu). Krokvy skončia znova na nároží, v úžľabí a v hrebeni, väzby na svojich stranách.
- Väznica, ktorá ležala tesne pod krokvami, leží pod nimi aj po zmene; výšku, ktorú zadal používateľ, appka nemení.

## Otvorené
- STN EN 15287-1 a STN 73 4201: presné hodnoty výšky komína nad strechou overiť v platnom znení.
- Murovaný štít až po strechu appka zatiaľ nemá (steny majú jednu výšku) – väznica cez štít sa kreslí s presahom, uloženie v murive sa nekontroluje.
- Polvalba s krátkou valbou hore (zrezaný štít) v tvare strechy nie je.
- Spoje a statika častí krovu sú samostatná úloha.
