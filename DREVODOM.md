# Drevodom – rozhodnutia, predvolené čísla a zdroje

**Bez statiky.** Appka kreslí tvar, kontroluje polohu a počíta kusy. Únosnosť, stabilitu ani kotvenie neposudzuje – to povie až statická časť. Na obrazovke sa to nepíše.
Všetky čísla nižšie sú predvolené hodnoty; v appke sú v pravom paneli (typ steny, typ stropu, nástroj) a dajú sa zmeniť. Zriedkavé sú po rozbalení „Ďalšie nastavenia“.

## Ako je to postavené
- **Drevená stena je obyčajná stena s typom** (`stena.tid`, typ v `model.typy`): reťaz stien, líce, úchopy, posun, strecha, odkvap aj podpery krovu fungujú bez výnimiek. Murovaná ↔ drevená sa prepne výberom typu.
- **Hrúbka steny = hrúbka rámu**, nie celej skladby. Pôdorysy na výkresoch kótujú rámy a krov leží na ráme. Vrstvy (skladby z karty Projekt) sú po stranách: v pôdoryse jemné čiary, v 3D vlastný druh „Opláštenie“ (na začiatku skrytý).
- **Rám sa vždy počíta z pravidiel typu**, do projektu sa ukladajú len odchýlky: `st` (vlastné stojky) a `bez` (zrušené kusy). Každý kus má stály kľúč (5. os rastra, priebežná stojka pri okne 1…), preto ručná úprava prežije zmenu dĺžky.
- **Okno a dvere sú časť steny** (`stena.otvory`), aj murovanej. Rozmer = svetlosť hrubého otvoru. Pri vkladaní sú pri kurzore vzdialenosti na obe strany: číslo platí pre bližšiu, Tab = druhá; v strede steny, medzery a úseku sa otvor chytí presne; „Rozdeliť stenu na n úsekov“ len ukáže miesta. Rohy a hrany iných prvkov sa pri tom nechytajú (24. 12.).
- **Panel = samostatná stena** s vlastnou značkou; „Rozdeliť na panely“ dlhú stenu rozdelí.
- **Strop** je vlastný druh prvku; otvor v ňom je samostatný prvok, ktorý patrí stropu, v ktorom má stred. Mimo stropu je to výlez medzi väzníkmi.
- Výpočty: `app/model/` typSteny, ram, drevostena, otvory, miestoOtvoru, upravyRamu, castiSteny, oplastenie, strop, stropnice. Obrazovka: `app/prvky/otvor.js`, `strop.js`, `app/zakazka/pravyStena.js`, `stena3d.js`, `strop3d.js`, `app/rez/stena.js`, `stenaBok.js`.

## Pravidlá rámu (vyčítané zo 41 výrobných výkresov dvoch domov)
1. **Rohy na tupo:** jedna stena ide cez roh, druhá na ňu dosadá. Pri kreslení ide cez roh dlhšia; voľba sa zapíše a sama sa už nezmení, prehodí ju červená šípka v rohu. Murovaná stena prechádza vždy.
2. **Konce:** roh podľa typu, na výber je osem spôsobov (`DETAILY_STENY.md`). Predvolený je **roh z troch kusov** (23. 12. používateľ: „ten systém s troma reziva býva najčastejší u nás“): krajný stĺpik, druhý naležato pri vnútornom líci a krajný stĺpik dosadajúcej steny. Jeho výrobné výkresy majú hranol 140 × 140 v oboch stenách – to je voľba **Hranol**. Inak bežná stojka.
3. **Raster 625** na osi stojky, od vonkajšieho rohu domu; stena, ktorá na roh len dosadá, ho začína až za hrúbkou prechádzajúcej. Dá sa zmeniť koniec aj posun. Od začiatku rastra sa skladá celý rám (aj delenie prahu a vrchu) – otočený alebo zrkadlený dom má preto presne otočený alebo zrkadlený rám.
4. **Os rastra musí byť krytá drevom** (stýkajú sa tam dosky). Ak ju kryje iná stojka, ďalšia sa nepridá; ak stojke niečo prekáža, dosadne tesne vedľa.
5. **Styk s vnútornou stenou:** predvolene dve stojky na jej osi; čo tam už stojí (koniec, stojka pri otvore), sa započíta a zvyšok sa pridá hneď vedľa. Ďalšie štyri spôsoby v `DETAILY_STENY.md`.
6. **Otvor:** predvolené klasické orámovanie (ďalších sedem v `DETAILY_STENY.md`, dá sa zmeniť v type aj pri jednom okne či dverách) – priebežná a krátka stojka z každej strany, preklad leží na krátkych stojkách, parapet je medzi nimi, nad a pod otvorom skrátené stojky v rastri. Prah ide aj cez dvere (vyreže sa na stavbe); dá sa vypnúť.
   **Nosník v stene** (23. 12.): pod nosníkom stojky po jeho šírke (najmenej jedna), z každej strany priebežná; čo mu stojí v ceste, sa pod ním skončí. Keď je nosník v rovine s vrchom steny, vrch sa na jeho šírku preruší; keď je pod ním, ostane celý. Pri rohu mu ustúpi stĺpik naležato aj odrezky, dosku tam chytia stojky pod nosníkom. Počet stojok pod nosníkom je podľa šírky, nie podľa zaťaženia – **OVERIŤ** staticky.
7. **Prah a vrch** vcelku; dlhšie než najdlhší kus sa delia, styky dvoch kusov nad sebou sa vystriedajú.
8. **Pohľad na stenu je zvnútra.** Kóty: hore všetky stojky, dole skrátené stojky, pod nimi otvory a celá dĺžka, vľavo prah–vrch, vpravo výšky otvorov. Rovnaké kusy (prierez, dĺžka, výrezy) majú jedno číslo v celom projekte.
9. **Značky** AW01… obvodové, IW01… vnútorné. Číslo sa drží steny; nová dostane ďalšie voľné, prečíslovať sa dá tlačidlom.

Overenie: steny oboch domov prepočítané v appke, zhoda polohy a rozmeru kusa 309 z 321 (do 2,5 mm) a 441 z 472 (do 6 mm); rozdiely sú ručne pridané alebo posunuté stojky, iné delenie prahu a raster posunutý o 4–8 mm. Osem stien nakreslených nástrojmi appky (kliky a čísla): 249 z 260 kusov na svojom mieste do 2,5 mm, 4 chýbajú (ručne pridané stojky), 7 stojok je posunutých o 4 – 6 mm.

## Predvolené čísla
| typ steny | Obvodová | Vnútorná | Vnútorná nosná |
|---|---|---|---|
| značka | AW | IW | IW |
| stojka | 60 × 140 | 45 × 120 | 60 × 140 |
| prah · vrch | 60 · 140 | 45 · 2 × 45 | 60 · 140 |
| roh | z troch kusov | z troch kusov | z troch kusov |
| hranol v rohu (keď je zvolený) | 140 | 45 | 60 |
| nosná | áno | nie | áno |
| preklad | 140, nad svetlosť 1 600 → 200 | 45 | 60 |
| parapet | 60 | 45 | 60 |
| najdlhší kus prahu a vrchu | 13 000 | 4 970 | 13 000 |

Spoločné: raster 625 · stojok pri styku 2 · krátkych stojok 1 · zapustenie 0 (jeden dom mal 5) · okraj dosky na stojke 20 (pri 45 mm stojke 14) · vystriedanie stykov 1 000 · najdlhší panel 12 500 · hmotnosť 470 kg/m³ (z výkresov) · doska 1 250 a dĺžka podľa výšky steny (nižšie), do hrúbky 40 sa vrstva ráta na dosky.

| strop | hodnota | | otvor | ponuka |
|---|---|---|---|---|
| stropnica | 60 × 240, raster 625 od kraja | | okno | 600 × 600 … 2 400 × 2 400; obvodová stena 1 200 × 1 500, parapet 900, vnútorná 900 × 1 200 |
| čelná stropnica | 60, vcelku po čele | | dvere | vnútorná stena 900 × 2 100 (700 – 1 000, dvojkrídlové 1 600), obvodová 1 100 × 2 400 – hore rovnako ako okná (dôvod: `DETAILY_STENY.md`) |
| výmena | 1 kus z každej strany otvoru | | schodisko | 900 × 2 600 |
| najmenšie uloženie | 40 | | komín | 500 × 500 |
| záklop | 22 | | výlez | 700 × 1 200 |

## Výška steny a doska (23. 12. používateľ: „aké sú štandardné výšky drevených stien kvôli osadeniu OSB, podľa čoho sa dávajú, či režú OSB… nič len tak od brucha, na všetko musí byť racionálne vysvetlenie“)
**Najprv doska, potom výška.** Výrobcovia dávajú dosky na výšku podlažia v štyroch dĺžkach – 2 500, 2 650, 2 800 a 3 000 × 1 250 – práve preto, aby na stene nebol vodorovný styk. Steny sa navrhujú tak, aby na ne niektorá sadla celá.
- **Prečo bez vodorovného styku:** styk musí ležať na dreve (priečnik navyše), prichytený z oboch strán a prelepený kvôli vzduchotesnosti; dovolený je najviac jeden a únosnosť steny sa ním zmenší o šestinu.
- **Kam doska siaha:** musí byť prichytená na prah aj na vrch – práve cez ne sa sila z krovu dostane do dosky a z nej do základu. Stačí presah **30 mm** na každom: sponka 15 mm od kraja dosky (10 × hrúbka drôtu 1,5) a ďalších 15 mm od hrany dreva. Celý prah ani celý vrch zakrývať netreba a **pásik nad doskou stenu nestuží** (dáva sa len ako podklad, keď ho treba).
- **Pravidlo v appke** (`model/vyskaDosky.js`): 1. doska, ktorá dosiahne na prah aj vrch aspoň 30 mm a nie je dlhšia ako stena, ostane **celá**, presah sa rozdelí rovnako; 2. inak sa najbližšia dlhšia **skráti** na výšku steny; 3. pri stene vyššej ako 3 000 je **jeden styk** – vyberie sa dĺžka s najmenším odpadom a horný rad aspoň 300, pod styk patria priečniky. Panel ukáže, ako doska sadne, a výšku steny, pri ktorej ostane celá.

| výška steny, pri ktorej doska ostane celá | 2 500 | 2 650 | 2 800 | 3 000 |
|---|---|---|---|---|
| obvodová (prah 60, vrch 140) | 2 500 – 2 640 | 2 650 – 2 790 | 2 800 – 2 940 | 3 000 – **3 140** |
| vnútorná (prah 45, vrch 2 × 45) | 2 500 – 2 575 | 2 650 – 2 725 | 2 800 – 2 875 | 3 000 – 3 075 |

- **Sedí to na skutočných stenách používateľa:** obvodové majú v oboch domoch 3 140 (60 + 2 940 + 140) – presne najvyššia stena, na ktorú sadne doska 3 000 s presahom 30 a 30. Vnútorné nosné 3 120 (60 + 2 920 + 140) majú presah 40 a 40. Priečky 3 120 (45 + 2 985 + 90) sú o 20 mm nižšie ako obvodové a doska 3 000 na ich vrch nedosiahne – ako stužujúce s OSB by mohli mať najviac 3 075. (Dôvod zníženia o 20 mm výkresy neuvádzajú; pravdepodobne preto, aby na ne nedosadol krov.)
- **Prečo nie nižšie steny:** obytná miestnosť musí mať svetlú výšku aspoň 2 600 (STN 73 4301); k nej treba pripočítať podlahu a podhľad (spolu približne 150 – 300, odhad podľa bežných skladieb), preto rám 2 750 – 2 900 a viac, teda dosky 2 800 a 3 000. V USA je to to isté: stojka 92 5/8″ + tri dosky = 97 1/8″ a predávajú sa dosky 97 1/8″, 109 1/8″ a 121 1/8″, ktoré siahajú od spodku prahu po vrch steny bez styku.
- **Prečo stojka 60 a raster 625:** raster je polovica šírky dosky 1 250 – styk aj stred dosky je na stojke. Na styku dvoch dosiek treba 4 × 15 = **60 mm** dreva; na stojke 45 miesto pre oba rady sponiek nie je (appka to pri OSB povie). Priečky so stojkou 45 sú na sadrokartón.
- Zdroje: dĺžky a dôvod [Egger OSB 4 TOP](https://www.mta.cz/site/assets/files/1025/br_egger_osb_4_top.pdf), [Swiss Krono, program](https://www.kloepfer.de/klmedia/2018/artikelstamm_pdf/080_platten/krono/2025/bm_0005_osb-gesamtprogramm_de_1025.pdf) · najprv formát dosky, potom raster [Egger, Holzrahmenbau](https://digitale-planung.egger.services/grundlagen-im-holzbau/holzrahmenbau/) · jeden vodorovný styk, zmenšenie o 1/6, šírka dosky aspoň h/4, okraj 10 × d [HSBI, Holztafeln, DIN EN 1995-1-1/NA](https://www.hsbi.de/media/fachbereiche/campus-minden/ueber-uns/labore-lehrgebiete/labore/labor-konstruktiver-ingenieurbau/leporello/leporello-3-bemessungshilfen-fuer-holztafeln-nach-din-en-1995-1-1-2020-05-25.pdf) · voľné styky na stene nie [GHAD, kontrolný zoznam](https://www.ghad.de/fileadmin/sites/ghad/Technische_Informationen/Checkliste_Statik_f%C3%BCr_Ausf%C3%BChrende_und_Planer.pdf) · sponky a4,c = 10 d [STN EN 1995-1-1, tab. 8.3](https://cdn.shopify.com/s/files/1/1038/3444/files/en.1995.1.1.2004.pdf) · drevo najmenej 60 × 120, raster z dosky [BFW, skriptá pre tesárov](https://www.bfw-suedbaden.de/wp-content/uploads/2023/05/09_HRB_Skript.pdf) · svetlá výška 2 600 [Komora architektov](https://komarch.sk/spravy/co-je-nove-v-stn-73-4301-bytove-domy-odpovede-na-otazky-z-webinaru) · USA [Hansen](https://www.hansenpolebuildings.com/2022/10/why-pre-cut-studs-are-92-5-8-long/), [LP LongLength](https://assets.ctfassets.net/89s5b832f23c/4jxxLZTKJyr9285maFDWNC/61a50f53531d0a77f67dc3465bc320a4/LP_LongLength_XL_-_Installation_Instructions). Nemecký predpis o jednom styku a 1/6 je národná príloha; slovenská ho neuvádza – **OVERIŤ** statikom. Keď sila do kraja vchádza priamo, norma žiada 20 × d (30 mm od hrany dreva, spolu 45).

## Čo appka kontroluje (veta v paneli, červený obrys, funkcia `kontrola`)
Stena: otvor mimo steny, v rohu alebo tesne pri konci · otvory cez seba alebo bez miesta na stojky · preklad vyššie ako vrch · otvor v mieste pripojenej steny · stojky ďalej ako raster · stena dlhšia ako panel (oprava: Rozdeliť na panely) · žiadny úsek medzi otvormi nemá štvrtinu výšky (len informácia pre stuženie) · nosník v mieste otvoru · vodorovný styk dosiek bez dreva (oprava: Pridať priečniky) · styk dvoch dosiek na stojke užšej ako 60 · stena vnútri domu s typom obvodovej a naopak (oprava: zmeniť typ). Strop: stropnica bez dvoch podpier (oprava: Natiahnuť po steny, keď je strop nakreslený po os alebo vnútorný líc) · otvor šikmo alebo na kraji stropu · výlez cez väzník. Prieniky driev rieši spoločná kontrola kolízií; vrstvy a záklop do nej nejdú.

## Diagonály, rozpery a voľné kusy (23. 12. používateľ: „drevené steny ako sketchup… zvyknú byť v stenách aj diagonály, zisti kedy, kde, za akých okolností“)
Úprava steny po kusoch je v **pohľade na stenu** (dvojklik na stenu v 2D aj 3D); v 3D sa stena len kreslí a okno či dvere sa dajú nastaviť (23. 12. používateľ: „v 3D nech viem kresliť len stenu… nastavovať stenu robím v reze či v pohľade“). Každý kus sa dá vybrať, posunúť, zmazať a pridať, ukladá sa len odchýlka (`stena.k`, `model/kusySteny.js`).
- **Nástroje:** Stĺpik (medzi vlastným prahom, prekladom alebo priečkou je krátky) · Prah (klik dole = dolný, hore = horný; po celej stene, cez dvere a preklad sa preruší, ďalší sa kladie na predošlý) · Preklad a Priečka (od stĺpika po stĺpik, číslo = cez koľko medzier; stĺpiky v ceste sa prerušia) · Rozpera · Diagonála · Výstuž poľa · Voľný kus · Okno · Dvere.
- **Kedy treba diagonály:** keď stena nemá nosnú dosku. OSB alebo preglejka na ráme ju stužia samy (EN 1995-1-1, 9.2.4: úsek široký aspoň h/4); sadrokartón, mäkká drevovláknitá doska ani obklad sa za stuženie nerátajú. Obe výrobné sady stien používateľa (41 výkresov) diagonály nemajú – drží ich OSB. Dočasne sa dávajú aj pri preprave a montáži, kým stena nemá dosky.
- **Kde:** pri oboch koncoch steny, v úseku bez okna a dverí, ďalšie najviac po 7,6 m; vždy v dvojiciach proti sebe (vzpera prenáša len tlak, páska len ťah). Od prahu po vrch, sklon 45 – 60° od vodorovnej.
- **Druhy:** *doska* 25 × 120 zapustená do stĺpikov a oboch prahov pri líci (v USA „let-in brace“ 1×4, steny do 3 m) · *vzpera* na hrúbku rámu, stĺpiky sa okolo nej prerušia (hrazdenie) alebo ostanú celé a prerušená je vzpera · *oceľová páska* 40 × 2 na líci, vždy do kríža.
- **Výstuž poľa** (23. 12. používateľ poslal obrázok stužujúcich prvkov hrazdenej steny): jedným klikom vzpera, dvojica proti sebe, ondrejský kríž, pásiky v rohoch, kosoštvorec, kosoštvorec a kríž, mreža (Kolb [K], obr. 2.45, 2.48, 2.49, 2.175, 2.178). Pole = medzery medzi stĺpikmi od prahu po prah, alebo po rozperu, parapet či preklad; cez okno sa nerozšíri. Koľko medzier naraz: toľko, aby pole malo aspoň 800 mm (hrazdené stĺpiky sú 800 – 1 200 od seba, Kolb s. 56) a vzpera nebola strmšia ako 65°; číslo + Enter = vlastný počet.
- **Ako sa vzpery stretnú:** v spoločnom uzle na pokos v polovici uhla, pri stĺpiku a ležatom dreve podľa jeho líca; v krížení sú preplátované na polovicu hrúbky (Kolb obr. 2.48), na želanie sa druhá o prvú preruší. Rozpera ide od stĺpika po stĺpik, vzpera ju rozdelí a ostane po oboch stranách.
- **Návrh** (tlačidlo „Navrhnúť diagonály“): z rohu hore k stĺpiku, pri ktorom je sklon najbližšie k 52°; dlhá stena dostane aj strednú. **Rozpery pod styk dosiek** sa ponúknu, keď má vysoká stena vodorovný styk OSB bez dreva.
- **Kontrola:** diagonála cez okno alebo dvere, voľný kus v inom dreve, sklon mimo 35 – 65° pri diagonále cez celú výšku steny (poznámka), a keď je niektorá stena stužená, tak obvodové steny, ktoré stužené nie sú.
- Zdroje: [IRC 2018, R602.10 – LIB, zhrnutie APA](https://www.apawood.org) · [JLC – Bracing Walls](https://www.jlconline.com) · [NACHI – let-in bracing](https://www.nachi.org) · [Baunetz Wissen – Strebe, Fachwerk](https://www.baunetzwissen.de) · [TU Zvolen, KDS – stenové panely](https://kds.tuzvo.sk). Rozmery 25 × 120 a 40 × 2 sú bežné v praxi, únosnosť **OVERIŤ** staticky.

## Údaje viazané na smer steny (kto mení body a, b, musí ich prepočítať – `app/model/castiSteny.js`)
Okná a dvere (`s`, `zav`), vlastné stojky (`s`, `z`), priečniky, diagonály a voľné kusy (`k`), zrušené kusy (`bez`), `rohy` a začiatok rastra (`rk`, `ro`) sa merajú od bodu a.
- posun, otočenie, kópia celej steny: nič; kópia drevenej steny potrebuje novú značku (`delete c`, potom `ocislujSteny`)
- zrkadlenie s výmenou koncov: `obratCasti(w)`; strana otvárania (`str`) a vonkajšia strana (`von`) ostávajú
- rozdelenie: `daSaRozdelit(w, t)`, `rozdelCasti(p, q, t)`, potom `ocislujSteny` · spojenie: `spojCasti(p, q, kp, kq, Lp, Lq)` pred zmenou bodov; posun rastra a zrušené stojky ostanú časti, v ktorej raster začína
- zmena dĺžky: `drzOtvory(prvky, fn)` · samostatne vybraté okno alebo dvere: `premenOtvor(prvky, id, f)` (pri zrkadlení vymení pánty)
- strop: `otoc` a `zrkadli` v rozhraní prvkov; smer sa drží v 0 – 180° a `rk` (raster od druhého kraja) sa prepne tak, aby stropnice ostali na svojom mieste

## Z kníh a noriem používateľa (23. 12. „tu mám všetky dokumenty, čo mám k drevu, prejdi si ich a aplikuj z nich veci“)
[K] = Kolb: Dřevostavby, Grada 2008. Len fakty so stranou; dokumenty ostávajú u neho.
- **Rámová stena:** raster 400 – 700, prednostne 625; stĺpik 60 / 120 pre 1 – 2 podlažia; C24, vlhkosť 12 ± 2 % ([K] s. 64 – 65). Stĺpik 60 × 120 do výšky 2 750 pri rozstupe 650 ([K] s. 79). Appka: predvolený raster 625, stĺpik 60.
- **Inštalačný rošt** aspoň 30, lepšie 50 mm ([K] s. 68 – 69) – skladby steny.
- **Hrazdená stena:** vzpery len na tlak a v dvojiciach proti sebe, stĺpiky 800 – 1 200, prah naležato, rozpera v strede výšky ([K] s. 54 – 57) – nástroj Výstuž poľa.
- **Strop:** stropnice po 500 – 700 (625), do 5 m; štíhle (výška nad 2,5-násobok šírky) treba zaistiť proti preklopeniu ([K] s. 78). Rozpery alebo krížové vzpery medzi stropnicami appka zatiaľ nekreslí.
- **Dom drží**, keď má aspoň tri stužené steny, ktoré sa nestretnú v jednom bode, a tuhý strop ([K] s. 106). Appka zatiaľ kontroluje len steny jednotlivo.
- **Prah na základe:** malta 20 – 30 mm, rovinnosť ± 2 mm ([K] s. 82 – 83) – len poznámka, nekreslí sa.
- **Klince dosky** najviac 150 mm na okraji a 300 inde (STN EN 1995-1-1, 10.8.1) – spony v appke sú hustejšie.

## Zdroje
- **Výkresy používateľa** – pravidlá 1–9, prierezy, kóty, číslovanie, hmotnosť.
- **STN EN 1995-1-1**, stenové tabule: 9.2.4.2(2) do stuženia sa ráta len úsek široký aspoň h/4 (plná hodnota od h/2, odsek 4), 9.2.4.2(6) panel s otvorom sa neráta a časti vedľa neho sa berú zvlášť (9.2.4.3.1(3)), 9.2.4.2(11) svetlosť stojok najviac 100-násobok hrúbky dosky; stropné tabule 9.2.3.2; spoje opláštenia 10.8. [text normy](https://cdn.shopify.com/s/files/1/1038/3444/files/en.1995.1.1.2004.pdf)
- **Raster a styky dosiek:** rozostup rebier najviac 625, styky dosiek na stojke, vodorovný styk podložený. [Informationsdienst Holz, holzbau statik aktuell 05](https://informationsdienst-holz.de/fileadmin/Publikationen/4_holzbau_statik_aktuell/IDH_holzbau-statik-aktuell_05_Wandtafeln-mit-mehreren-Platten_2025-10.pdf) · raster 62,5 cm a bežné prierezy [Baunetz Wissen, Tafelbau](https://www.baunetzwissen.de/holz/fachwissen/holzbausysteme/tafelbau-rahmenbau-6983558)
- **Rezivo a dosky** (triedu dreva appka zatiaľ nerozlišuje, patrí k statike): triedy pevnosti [STN EN 338 z roku 2016](https://normy.normoff.gov.sk/norma/123154/nahlad), triedenie a označenie [STN EN 14081-1](https://blogs.napier.ac.uk/cwst/visual-grading-standards-and-en14081-1), OSB [STN EN 300 z roku 2007](https://normy.normoff.gov.sk/norma/102297/?lang=en)
- **Prah nad terénom** (appka ho nekreslí, len poznámka pre projekt; aj ÖNORM B 2320): 30 cm, so štrkom alebo rúrou 15 cm. [DIN 68800-2, Baunetz Wissen](https://www.baunetzwissen.de/holz/fachwissen/holzschutz/barrierefreier-uebergang-8605100) · [Holzforschung Austria, sokel](https://www.ghz-cham.de/files/downloads/Holz-Forschung-Austria-Richtlinie-Sockelanschluss-im-Holzhausbau.pdf)
- **Stavebnice drevodomov:** čo zostava obsahuje a ako sa opisuje rámová stena (prierez, rozstup, opláštenie). [EAD 340308-00-0203](https://nada.gov.sk/uploads/V%C3%BDstavba/EAD%20340308-00-0203_SK.pdf)
- **Dosky:** OSB 3 2 500 × 1 250, hrúbky 12–25. [Kronospan](https://kronospan.com/en_SK/products/view/kronobuild/osb/osb-3-699/) · v strope 18 mm po 625, 22 mm po 800, dilatačná škára 3 mm. [Použitie OSB v strope](https://palubky-vencl.cz/editor/image/stranky3_soubory/122/pouziti-osb-desek-ve-stropnich-konstrukcich_122.pdf)
- **Otvory:** dvere = krídlo + 100 [Sepos](https://www.sepos.cz/userfiles/download/doporucene%20rozmery%20stavebniho%20otvoru%20pro%20zarubne.pdf) · výlez 60–70 × 120–140 [Fakro](https://www.fakro.sk/att/LOCAL/CZECH/FAKRO_Pudni-schody.pdf)
- **Iné programy na drevodomy** (čo sa osvedčilo): typ steny ako skladba s pravidlami, druh konca steny – roh, styk, voľný, styk panelov, výkres panelu s výpisom. [Dietrich’s – rohy a styky](https://docs.dietrichs.com/docs-de-en/holzrahmenbau-kompendium/prinzipien-des-hrb-systems/anschluss-gleicher-und-verschiedener-wande/typen-fur-ecken-und-t-stosse) · [hsbWall](https://pdf.archiexpo.com/pdf/hsbsoft/hsbwall/60312-190443.html)

**OVERIŤ:** najmenšie uloženie stropnice 40 mm a šírka čelnej stropnice 60 mm sú z praxe, nie z normy · objemová tiaž OSB 7 kN/m³ v novej skladbe je podľa EN 1991-1-1, tab. A.3 z pamäti.

## Čo appka zatiaľ nerobí
Kotvenie a spoje rámu, uloženie do súborov na výrobu, výkres steny na papier (robí iná časť), šikmý horný okraj steny (štítová stena pod strechou), strešné a stropné panely, stuženie počítané na kN.
