# ZMENY – denník (posledné hore, najviac 60)
Keď niečo prestane fungovať: 1) pozri posledné záznamy, 2) „dotýka sa“ ukazuje, kde hľadať, 3) `git log -p -- <súbor>` ukáže presný kód.

## 2026-12-26 17:01 – Ostré ikony, kruh a obrázky na všetkých lištách a paneloch pri každom zväčšení stránky („musí to byť s vysokým rozlíšením, aby to bolo ostré a nie rozmazané“)
- Nové `app/spolocne/ostre.js`: hrúbka čiary je celý počet bodov obrazovky, rohy ležia presne na nich a pri zmene zväčšenia sa obrázky prekreslia. Ide cez neho `app/obal/ikony.js` (veľkosť ikony sa zadáva tu, nie štýlom), `kruh.js` (kreslí sa 1 : 1 podľa skutočnej veľkosti, predtým bol zväčšený o 18 %), `app/zakazka/obrazokMiery.js`, `vzorkovnik.js` a drobné obrázky v paneloch (polia, pravy, pravyKlasika, stylKresby, prut, nastavenia výkresu, detail). Dotýka sa: každá ikona a drobný obrázok v lištách, paneloch a reporte.
- `app/obal/obal.css`, `spolocne/vzhlad.css`: veľkosti a hrúbky ikon preč zo štýlov, žiara len pri znakoch priamo na modeli, zastávky podlaží presne na čiare.
- Kontrola (bod 16) stráži, aby veľkosť ikony nedával štýl; nová skúška `ostrost.test.mjs`. Hlavná skúška čaká na ustálený obraz plochy jedným spôsobom.
- Jadro prihlásenia a server bez zmeny.

## 2026-12-26 15:56 – Nový vzhľad celej appky podľa vybratej ukážky (Dva kruhy, prvky a lišta ako jedna sklená plocha okolo kruhu): obrázok umiestnenia a veľkosti v strede, tmavá lišta 2D, podlažia ako výťah; dole sa kreslí a upravuje, vpravo je tabuľka parametrov v kartách Prvok, Podlažie, Prvky, Hladiny a Kontrola; 2D, rez a stena na čisto bielom
- Obal: `app/obal/` – nové `podklad.js` (sklo stĺpca a lišty okolo kruhu), `podlazia.js` (podlažia ako výťah), `tvary.js`; prepísané `lista.js`, `koliesko.js`, `spodna.js`, `obal.css`, menšie zmeny horna, kraj, karta, volne, ikony; `app/spolocne/vzhlad.css` (tmavý aj svetlý vzhľad, čisto biele pozadie v 2D). Dotýka sa: každá obrazovka (3D, 2D, rez, stena, detail, report, /test) a každá veľkosť okna, tablet a telefón.
- Obrázok v kruhu: nové `app/zakazka/obrazokMiery.js` (kreslí), `udajeObrazka.js` (čo má ukázať – prierez, miesto čiary, úchop). Dotýka sa: Ctrl a Shift + koliesko pri kreslení, vložiť za roh alebo hranu.
- Úpravy prvku sú v spodnej lište (`app/zakazka/spodnyPanel.js`, zvyšok pod ···), vpravo je tabuľka jeho parametrov: označenie, materiál, funkcia, súčasti, výkaz (`kartaPrvku.js`, `pravy.js`, `pravyStena.js`, `pravyKrov.js`, `pravyMurivo.js`, `polia.js`, `app/prvky/`), bez výberu prehľad modelu (`bezVyberu.js`). Karty Podlažie, Prvky a Hladiny: `podlaziePanel.js`, `prvkyPanel.js`, `hladinyPanel.js`, `kusyDruhu.js`; zrušené stavbaPanel, urovneKarta, zoznamPrvkov, hladinyKarta. Dotýka sa: každý druh prvku, viac vybratých naraz, zámky, Len toto, Delete.
- Nové v modeli: vlastná značka prvku (`app/model/cisloPrvku.js`) a požiarna odolnosť; staré projekty sa otvoria bez zmeny. Dotýka sa: značky na výkresoch, výpisy, kontrola modelu.
- Opravy: číslo dĺžky väzníka, ktorý drží podpera, sa po prepísaní vráti na skutočnú dĺžku; sklad už nezalamuje čísla; nadpisy v paneli rezu nepresvitajú; veľkosť čísla v kruhu fungovala len v skúške, nie na webe (ochrana stránky) – stráži to kontrola a skúšobná stránka má tú istú ochranu ako web.
- Kontrola stráži navyše: každá farba použitá vo vzhľade existuje, žiadny vzhľad zapísaný priamo v prvku.
- Jadro prihlásenia a server bez zmeny.

## 2026-12-26 09:34 – Domček otvorí rovno nastavenia projektu, číslo vedľa neho projekt; výkres má v reporte vlastnú kartu; názvy pohľadov sú hore s mierkou pod nimi a dajú sa posúvať; 3D pohľad ukáže celý dom
- Domček a číslo: `app/zakazka/volba.js`, `zakazka.js`, `app/obal/horna.js` (slovo medzi ikonami) a `obal.css`; okno `projektKarta.js` má navyše kartu Spoje (`app/spoje/okno.js`) a dlhý obsah sa v ňom posúva; panel `domov.js` zrušený. Dotýka sa: horná lišta na každej obrazovke (príkaz ostáva v strede), skladby otvorené z nastavení prvku, výpis spojov.
- Report: `app/vykresy/listy.js` – výkres má vlastnú kartu, šípka vráti zoznam (nič sa nerozbaľuje pod riadkom).
- Názvy pohľadov: nové `app/model/vykresy/nazov.js` (kde názov stojí, ťahanie, chytanie), `list.js`, `miesto.js` (miesto je hore, nie dole), `popisyListu.js`, `udaje.js` (pohľad.kn), `app/vykresy/mys.js`, `nastavenia.js`, `akcie.js`. Dotýka sa: všetky listy vrátane starších (názov sa sám presunie nad pohľad, bez miesta ostane pod ním), PDF, vkladanie pohľadov a opláštenia na listy.
- Oprava: 3D pohľad na liste končil na podlahe – jeho okraj teraz obsiahne aj základy, nohy stien a vrstvy zo skladieb (`app/model/vykresy/priestor.js`, `pohlad.js`) a v „Ukázať“ sa dajú vypnúť. S čím sa teleso muriva zapína, má jedného vlastníka: `druhTelesa` v `app/model/murivo.js`.
- Oprava: výkaz dosiek pri veľmi vysokom krove (omylom napísaná výška stien) zastavil appku na minúty – sponky sa pre každú dosku rátajú len v mieste dosky (`app/model/kladenie.js`; výsledok rovnaký do 1 mm). Dotýka sa: opláštenie stien, väzníkov, stropov a striech, sponky na výkrese a vo výkaze.
- Oprava: nové zaťaženie v nastaveniach projektu je v projekte hneď také, aké bude po otvorení súboru (`app/zakazka/projektKarta.js`).
- Jadro prihlásenia a server bez zmeny.

## 2026-12-26 07:39 – Report podľa používateľa: vľavo výkresy na celú výšku a pod otvoreným jeho nastavenia (dá sa zbaliť), vpravo namiesto ikon a panela stĺpec Vložiť s malým zoznamom, sivé okolie listu; v spodnej lište reportu ide všetko (oblúk, pomocná čiara, meranie, uhlová kóta, polomer, rozdeliť); pravý okraj a 3D · 2D · Report bez podkladu ako na /test; dva prsty na tablete aj v reze, detaile a reporte
- Report: `app/vykresy/listy.js` (jediný panel, vľavo), nové `nastavenia.js` (namiesto zrušeného bok.js), `lista.js`, `ponuky.js` (malý zoznam pri stĺpci Vložiť), `vykresy.js`, `vykresy.css`. Obal dostal `X.vlavo`, `X.okraj` a `kruh: false` (`app/zakazka/volba.js`, `app/obal/` karta, kraj, kruh). Dotýka sa: každá obrazovka s obalom (3D, 2D, rez, stena, detail), nastavenie listov v počítači (skratky.js, panel listy).
- Nástroje na liste: `kresli.js`, `upravyListu.js`, `chytanie.js`, `mys.js`, `app/model/vykresy/` body, kresbaListu, list, miesto, `app/model/kresbaTvary.js`, `app/prvky/meranie.js`. Dotýka sa: PDF (pomocné čiary v ňom nie sú), kóty zviazané s modelom, prichytenie ku kruhu, oblúku a pomocnej čiare aj na ploche.
- Prsty: `app/zakazka/prsty.js` (prstyKresby), `app/rez/rez.js`, `app/detail/detail.js`, `app/vykresy/vykresy.js`, `mys.js`.
- Vzhľad: pravý okraj a pohľady bez podkladu, časti panelov oddelené čiarou (`app/zakazka/panely.css`, `app/obal/obal.css`), sivé okolie listu (`app/spolocne/vzhlad.css`), značky prichytenia stred, kvadrant, dotyčnica, predĺženie a rovnobežne aj v reze a reporte (`app/rez/kresba.js`).
- Oprava: Upraviť v reze sa v reporte ponúka len pri tom, čo rez má (stĺp a nosník otvárali prázdny rez a appka ostala stáť) – `maRez` v `app/model/dreva.js`.
- Oprava: koniec dreva, ktorý orezáva takmer rovnobežná rovina, je vždy zavretý (`app/model/telesoDreva.js`, našlo náhodné ovládanie). Dotýka sa: všetko drevo v 3D, v reze aj na výkrese.
- Jadro prihlásenia a server bez zmeny.

## 2026-12-26 02:59 – Nové rozloženie v celej appke podľa /test: príkaz v strede hore, podlažia rozbaliteľné na panel, kruh s nástrojmi, 2D a úpravy v strede dole, jeden panel vpravo (nastavenia aj údaje), 3D / 2D / Report; svetlý vzhľad; opravy nájdené pri skúšaní
- Obal: nové `app/obal/` (horna, karta, kruh, lista, spodna, kraj, panely, pohlady, volne, sleduj, ikony, koliesko, obal.css) – spoločný pre ostrú appku aj /test; čo má ukázať, povie `app/zakazka/volba.js` (nové volbyNastroja, pomocky, stavbaPanel, domov, prehlad, oznamenia, poznamky, hladinyKarta, farbyPlochy). Zrušené lavy, dolna, lista, rychleVolby, prikaz, pomockyLista, stlpec spojov, ikonyK, ikonyStavby, ikonyTelesa, roh. Dotýka sa: každá obrazovka (3D, 2D, rez, stena, detail, report, spoje, nastavenia).
- Vzhľad: farby a rozmery len v `app/spolocne/vzhlad.css` (tmavý aj svetlý), štýly rozdelené (obal, plocha, panely, rez, vykresy); pozadie a sieť kreslí `app/zakazka/zem.js`, prsty a pero idú aj v ostrej appke (prsty.js).
- Panel vpravo: rez a stena majú nastavenia aj údaje v jednom (`rez/rez.js`, `rez/rez.css`), detail má Hotovo v hlavičke, okienka pri paneli `zakazka/oknoVedla.js`.
- Opravy: kóta presne 500 mm od šikmej čiary (`model/kresba.js`), meranie v pohľade na stenu (`rez/prichytenie.js`), zmena rozmeru kusa, ktorého typ ešte nie je v projekte (`model/rovnakeKusy.js`, `pravyKrov.js`), zub na šikmo odrezanom páse (`model/podStrechou.js`), dvojklik sa meria časom kliknutia (scena, rez, detail, vykresy, prsty).
- Jadro prihlásenia a server bez zmeny.

## 2026-12-25 20:27 – Nové prostredie (test): podlažia pod znakom, panely na celú výšku, dlhší príkaz, 2D a úpravy ako ikony úplne dole, v kruhu Základy, Stavba, Strecha a Spoje
- app/priestor/: nové podlazia; zmenené volba, nastroje, kresba, kruh, panely, ikony, priestor, priestor.css. Dotýka sa len /test, ostrej appky nie.

## 2026-12-25 20:11 – Nové prostredie (test): kruh a stĺpec na polovicu s krátkymi názvami, 2D kreslenie ako úplne spodná lišta vedľa 3D, nad ňou lišta prvku; hore názvy preč, domček späť, Sklad vpravo; priestor dole bez predelu
- app/priestor/: nové kresba; zmenené horna, kruh, lista, nastroje, volba, panely, ikony, priestor, priestor.css. Dotýka sa len /test, ostrej appky nie.

## 2026-12-25 19:57 – Nové prostredie (test): horná lišta s názvami a príkazom, kruh s nástrojmi vľavo dole, lišta nástroja vedľa 3D, pravý okraj a panely, Report namiesto Výkres
- app/priestor/: nové volba, nastroje, horna, kruh, lista, koliesko, panely, obrazky; zmenené priestor, pohlady, ikony, priestor.css; zrušený pas. Dotýka sa len /test, ostrej appky nie.

## 2026-12-25 17:43 – Nové prostredie: ikona mriežky E – bodky pri pohľade zboku
- app/priestor/ikony.js, test/index.html; ostrej appky sa netýka

## 2026-12-25 17:37 – Nové prostredie: nové poradie a menšie medzery ikon, znak mriežky, po obnovení sa vždy načíta nová verzia (tablet ukazoval starú)
- app/priestor (pas.js, ikony.js, priestor.css), test/index.html, tools (predcitanie.mjs, kontrola.mjs); ostrej appky sa netýka

## 2026-12-25 17:23 – Nové prostredie: späť krúžok pod zapnutou ikonou, na čiernom tá istá bordová ako na bielom
- app/priestor (pas.js, priestor.css, zem.js); ostrej appky sa netýka

## 2026-12-25 17:15 – Nové prostredie: LN na čiernom rovnako štíhle ako na bielom
- app/priestor/priestor.css; ostrej appky sa netýka

## 2026-12-25 17:12 – Nové prostredie: pokojné pozadie, bodky namiesto siete, ostré osi v 0,0,0, ikony bez podkladu, tmavší pás, prepínanie 3D / 2D / Výkres
- app/priestor (zem.js, pas.js, pohlady.js – nový, priestor.js, priestor.css), test/index.html; ostrej appky sa netýka

## 2026-12-25 16:54 – nové prostredie: pás v čiernej oddelený od priestoru odtieňom
- `app/priestor/priestor.css`, `test/index.html`, `DIZAJN.md` → pás v tmavom vzhľade #1E1E20, priestor bez zmeny

## 2026-12-25 16:43 – nové prostredie: ikony v páse o 20 % menšie
- `app/priestor/ikony.js, priestor.css`, `DIZAJN.md` → ikony 22 px, kruh zapnutej 34 px

## 2026-12-25 16:37 – nové prostredie: menšie ikony v páse, znak LN ostáva
- `app/priestor/ikony.js, priestor.css`, `DIZAJN.md` → ikony 28 px, kruh zapnutej 42 px

## 2026-12-25 16:29 – nové prostredie: skutočná čierna, sýta bordová aj na monitore so širším rozsahom farieb, väčšie a ostrejšie ikony v oboch vzhľadoch
- `app/priestor/ikony.js, priestor.css, zem.js, priestor.js`, `test/index.html`, `DIZAJN.md` → čierna #000 so svetlom v strede, ikony 32 px, bordová aj v zápise display-p3

## 2026-12-25 16:21 – nové prostredie: ostré ikony na počítači, znak LN uvoľní miesto krížiku iPadu v celej obrazovke
- `app/priestor/ikony.js, pas.js, priestor.css`, `DIZAJN.md` → hrany ikon a znaku na celých bodoch; na iPade v celej obrazovke sa znak LN skryje pod systémovým krížikom

## 2026-12-25 16:16 – nové prostredie: hlbšia čierna so svetlom v strede, pás najtmavší
- `app/priestor/zem.js, priestor.css`, `test/index.html`, `DIZAJN.md` → tmavý vzhľad: hlboká čierna bez nádychu, mäkké svetlo v strede; svetlý bez zmeny

## 2026-12-25 16:12 – nové prostredie: kontrast – pokojná plocha, ostré ikony, čistá čierna a neutrálna biela
- `app/priestor/zem.js, priestor.css, priestor.js` → odtiene oboch vzhľadov, ikony takmer biele na tmavom a takmer čierne na svetlom, viditeľnejšia sieť v tmavom
- `DIZAJN.md` → kontrast

## 2026-12-25 16:08 – nové prostredie: tmavšie farby príjemné pre oči, bordová, svetlý vzhľad na prepnutie, celá obrazovka
- `app/priestor/zem.js, priestor.css, priestor.js` → tmavý vzhľad skoro čierny, zapnuté je bordové, osi tlmené; druhý, svetlý vzhľad
- `app/priestor/pas.js, ikony.js` → tlačidlá celá obrazovka a tmavý / svetlý
- `CLAUDE.md, DIZAJN.md` → farby; nové prostredie sa skúša krátko; test `priestor`

## 2026-12-25 15:56 – nové prostredie: ľavý pás s ikonami, matná sivá ako na telefónoch so sýtou farbou, ovládanie prstami a perom na tablete
- `app/priestor/pas.js, ikony.js` (nové) → ľavý pás 64 px: znak, domov, oznámenia, prehľad, správy, dole nastavenia a oko (skryje a ukáže sieť); ostatné sa zatiaľ len prepínajú; plné ikony jednej sady
- `app/priestor/zem.js, priestor.js, priestor.css`, `test/index.html` → neutrálna matná sivá zmeraná na jeho obrázkoch telefónov, bez tieňov a zakrivení; sýta farba len na zapnutej ikone a na osiach
- `app/zakazka/prsty.js` (nové), `scena.js` → pohľad prstami: jeden otáča, dva posúvajú, približujú a krútia, dvojité ťuknutie = celý pohľad; pero ako ľavé tlačidlo myši, dlaň sa pri ňom neráta; zapína sa voľbou, ostrá appka ju nemá a kreslí bod po bode to isté
- `CLAUDE.md, DIZAJN.md, RIADENIE.md, STRUKTURA.md`; test `priestor` (pás, farby, prsty, pero)

## 2026-12-25 14:59 – app.lnstatik.sk/test: stará appka zmazaná, namiesto nej čistý tmavý 3D priestor s veľmi jemnou sieťou a osou v 0, 0, 0, bez prihlásenia
- `test/` → stará appka odtiaľ úplne preč (60 súborov, 3,3 MB; ostáva len vo vetve `stara-appka`); nová vstupná stránka bez prihlásenia, ktorá sa nevie spojiť so serverom; `sw.js` vypne service worker po starej appke
- `app/priestor/priestor.js, zem.js, priestor.css` (nové) → prázdny priestor: tá istá scéna a ovládanie ako v appke, vlastná zem s veľmi jemnou sieťou 1 / 10 / 100 m; pridáva sa sem len to, čo povie
- `app/zakazka/scena.js` → voliteľne iná zem a sklon pohľadu pri otvorení; ostrá appka kreslí bod po bode to isté ako predtým
- `tools/predcitanie.mjs, kontrola.mjs` → zoznam súborov aj pre novú stránku; kontrola stráži, že nesiaha na prihlásenie, projekty ani server
- `api/test/skusobna.mjs` → otvorenie ktorejkoľvek stránky (`stranka`) je spoločné; testy `priestor` (nový), `upravy`
- `CLAUDE.md, ZAMER.md, DIZAJN.md, STRUKTURA.md` → nové prostredie sa skladá po jednej veci

## 2026-12-25 11:23 – Väzník V4 mení len V4: čo má rovnakú značku, mení sa spolu, nič iné sa nepohne; Len tento dostane nové číslo
- `app/model/rovnakeKusy.js` (nové) → jediné miesto, ktoré vie, čo sa mení spolu: kusy s rovnakou značkou (V4), zvyšok so spoločnými údajmi ostane, ako bol; časť kusov jednej značky dostane nové číslo
- `app/model/cislovanie.js, dreva.js, plneVazby.js, kreslenieKrovu.js, pamatKrovu.js, ciapka.js, kontrolaVaznikov.js` → značka = obsah a tvar kusa, číslo nového kusa nikdy nevezme už nakreslené; .1 / .2 podľa ľavého a pravého úkosu (nie podľa poradia kreslenia); hlásenia menujú značku
- `app/zakazka/pravyKrov.js, pravyKlasika.js, pravy.js, kreslenie.js, model3d.js` → panel „V4 · 6 ks“ s voľbou Všetky V4 / Len tento, čo sa zmení spolu, má obrys v 2D aj 3D; čísla v nástroji platia len pre nové kusy, „Rovnaký ako“ vezme hotový
- `app/rez/bok.js, rez.js, info.js, druhy.js, pudorys.js`, `app/spolocne/styl.css` → to isté v reze väzníka
- `CLAUDE.md, ZAMER.md` → pravidlo „mení sa len to, čo má rovnakú značku“; testy `rovnake-kusy, vazniky, appka`

## 2026-12-25 05:36 – Rez ukáže všetko, čo pretína: krokva nad väzníkom, nosný väzník a pomúrnica s uhlopriečkami, pod šikmou krokvou aj zvyšok po pás
- `app/model/prierez.js` → jeden výpočet toho, čo cudzie ide rovinou prvku, pre rez aj výkres: krokva a pás nad väzníkom, nosný väzník, väznica, horný prah drevenej steny, výmena, stĺp; naprieč prerezané drevo má uhlopriečky, pod šikmým kusom je zvyšok po miesto, kde leží
- `app/rez/kresba.js, prichytenie.js, rez.js`, `app/spolocne/styl.css` → prerezané drevo svetlé s krížom (už nie tmavohnedé), kríž aj na pomúrnici; dá sa ho chytiť a prút výplne sa chytí presne pod krokvu
- `app/model/vykresy/prvok.js, styl.js`, `app/zakazka/obrazokOdkvapu.js`, `app/model/podklad.js` → to isté na výkrese a v obrázku odkvapu; pomúrnica pozdĺž väzby kríž nemá
- `app/model/rovina.js` → vypuklý obal a vzdialenosť od úsečky (presunuté z výkresov)
- `DIZAJN.md` → smer vzhľadu 25. 12.; testy `vazniky, rez-uzly`

## 2026-12-24 22:01 – šípky v reze prejdú všetky väzníky, nárožný povie, o koľko nesiaha po nosný
- `app/rez/pudorys.js` → šípky ‹ › v reze prejdú všetky väzníky v pevnom poradí (strecha, smer, vedľa seba); predtým sa triedilo podľa otvoreného a šípka skákala medzi dvoma
- `app/model/kontrolaVaznikov.js` → nárožný, ktorý po nosný nesiaha, povie o koľko („končí 829 pred nosným väzníkom“)
- testy `vazniky`

## 2026-12-24 21:38 – dvere v 3D zelené – farba vybratá z ukážky
- `app/zakazka/materialy.js` → krídlo dverí v 3D zelené (D z ukážky); testy `vkladanie`

## 2026-12-24 19:51 – podpera v reze väzníka, steny rovnako priehľadné bez farieb podľa materiálu, dvere tmavosivé, presné čísla pri voľnom začiatku a konci steny, pri strešnom okne a výleze
- `app/model/tvarVaznika.js, vazba.js, vaznica.js, podklad.js`, `app/rez/kresba.js, prichytenie.js, rez.js` → stena pod dolným pásom potiahnutým za nakreslený začiatok je podpera; v reze vidno každú stenu pod väzníkom, celú, a dá sa jej chytiť
- `app/zakazka/materialy.js, murivo3d.js, stena3d.js` → všetky steny rovnako sivé a priehľadné bez ohľadu na materiál (2D aj 3D); dvere v 3D tmavosivé
- `app/zakazka/cislaBodu.js` (nové), `kreslenie.js`, `app/model/vzdialenosti.js`, `app/prvky/nosnik.js, murivo.js, prut.js` → stena, nosník, voľný základ a veniec: začiatok voľne v miestnosti s číslami od stien, koniec s dĺžkou a medzerou po stenu (Tab); pätka bez základov sa meria od stien
- `app/prvky/stresneOkno.js, strop.js`, `app/zakazka/mieryKladenia.js, okolieVybrateho.js`, `app/model/otvorStrechy.js` → strešné okno: číslo po odkvape, Tab = výška spodku, hotovému sa vzdialenosť prepíše; výlez medzi väzníkmi poslúchne číslo; rozpísané číslo sa dá dopísať
- testy `vkladanie, volne-kreslenie, vazniky`; podrobne `git log a69321e..`

## 2026-12-24 16:37 – Vlastné detaily drevenej steny: rohy, styky a orámovanie okien a dverí sa dajú otvoriť, upraviť, uložiť ako vlastné alebo vytvoriť od nuly
- `app/detail/` (nové: `detail.js, stenovy.js, otvorovy.js, kresba.js, kresbaOtvoru.js, panely.js, panelyOtvoru.js, riadky.js`) → okno detailu cez celú plochu: roh a styk drevených stien v pôdoryse, orámovanie okna a dverí v pohľade; hotový sa prvou zmenou stane vlastným a platí tam, odkiaľ sa otvoril
- `app/model/detailSteny.js, detailOtvoru.js, osKusa.js, upravyDetailu.js, upravyOtvoru.js, vlastneDetaily.js, podorysDetailu.js` (nové) → detaily zapísané kusmi (od čoho sa ktorý meria), úpravy, kontrola pri otvorení súboru, kde sú použité
- `app/model/rohySteny.js, ramOtvoru.js, ram.js` → hotové rohy, styky a orámovania sú zapísané rovnako ako vlastné, rám ich skladá jednou cestou (na 60 000 náhodných stenách to isté ako predtým); nový styk Žliabok
- `app/model/drevostena.js, typSteny.js, upravyRamu.js, miestoOtvoru.js, nazvyDreva.js, kusySteny.js` → vlastné detaily v stene, v delení na panely, pri vkladaní okien a v názvoch kusov
- `app/zakazka/vzoryStien.js, pravyStena.js, pamatStien.js`, `app/prvky/otvor.js`, `app/rez/stenaBok.js`, `app/projekt/ulozisko.js` → „Upraviť“ a „Nový“ pod mriežkou, vlastné z iných projektov v ponuke
- testy `detaily-steny, detaily-otvoru` (nové), vlastné detaily aj vo `vykres-3d`; podrobne `git log c367c54..`

## 2026-12-24 15:21 – presné vkladanie okien, dverí a stien (vzdialenosti na obe strany, stred, úseky), okno a dvere v 3D odlíšené, chytanie hrán a krížení všade, krov bez automatických ponúk, stĺp a stena po základ, úpravy strechy s krovom
- `app/model/miestoOtvoru.js`, `app/prvky/otvor.js`, `app/zakazka/kreslenie.js, uchopyOtvorov.js`, `app/rez/stena.js` → okno a dvere: vzdialenosti na obe strany hneď pri vkladaní, číslo platí pre bližšiu, Tab = druhá strana; presne do stredu steny, medzery alebo úseku; „Rozdeliť stenu na … úsekov“; body iných prvkov sa pri nich nechytajú
- `app/zakazka/mieryNaLici.js` (nové), `mieryKladenia.js` → začiatok steny a nosníka na inej stene: to isté (obe strany, číslo, Tab, stred)
- `app/zakazka/materialy.js, stena3d.js, strop3d.js` → v 3D okno modré, dvere hnedé; pomocné čiary modré namiesto čiernych bodiek; pánty dverí = Shift + koliesko alebo ikona v lište
- `app/zakazka/hranyPriKurzore.js`, `app/model/hranyKusov.js`, `app/zakazka/celyKus.js` (nové), `kreslenie.js, prichytenie.js, prichytenieKrovu.js, vodiace.js` → chytiť sa dá hrán, rohov a krížení všetkého, čo vidno (2D aj 3D); rovná stena sa rohom stĺpika nenakriví; v 3D klik do domu s nástrojom Strecha vezme celý dom, nie spodok zadnej steny
- `app/zakazka/kreslenieKrovu.js, zaciatokKrovu.js, pravyKrov.js`; zmazané `ponuka.js, ponukyKrovu.js`, `app/model/rovnake.js` → celý kus krovu dvoma klikmi (voľba), čísla od najbližšieho kusa, „Rovnomerne“; automatické ponuky krovu preč
- `app/model/stojiNa.js` (nové), `stlp.js, steny.js`, `app/prvky/stlp.js`, `murivo3d.js` → stĺp a murovaná stena bez dosky siahnu po pätku alebo pás
- `app/model/zaNosnym.js, kutPresahu.js` (nové), `koniecKrokvy.js, nadvaznost.js, tvarVaznika.js, valba.js, vaznik.js, podValbou.js` → námetok, nárožný a úžľabný končia vždy na boku nosného; krokva k boku námetku; kút presahu
- `app/zakazka/krovSoStrechou.js, uzlabneSoStrechou.js` (nové), `uchopyKrovu.js, posunKrovu.js` → zmena strechy berie so sebou aj úžľabné kusy
- `app/model/ciste.js` → `api/test/ciste.mjs` (patrí testom)
- testy `vkladanie, chytanie, rychle-kreslenie, krov-detaily, stoji-na` (nové); podrobne `git log 3280413..`

## 2026-12-24 10:52 – vzdialenosti hneď pri kreslení krovu a presné číslo, námetok sa vždy oreže k nosnému a nárožnému, otočenie väzníka koncom, 3D bez tieňov, rez: celý prút, začiatok úkosu, rovnomerné miesta len ukázané
- `app/zakazka/zaciatokKrovu.js, klavesyPloche.js` (nové), `kreslenie.js, prichytenie.js, prichytenieKrovu.js, vodiace.js` → prvý bod na odkvape meria od rohu okraja strechy a od susedov, Tab + číslo; pomocná čiara roh nemá; v 3D je bod na hrane presne pod kurzorom (ukazovalo o 344 mm viac); klávesy patria ploche, keď sa myš vráti z panela
- `app/model/nadvaznost.js` (`orezNaNosnom`), `vaznik.js, tvarVaznika.js, kontrolaVaznikov.js`, `app/zakazka/krovSoStrechou.js, kreslenieKrovu.js, pravyKrov.js, pamatKrovu.js` → námetok a nárožný sa celý oreže po bok nosného, aj keď je čiara dlhšia alebo sa kus otočí a skopíruje; popod úžľabie pokračuje
- `app/model/koniecKrokvy.js` (nové), `kolizie.js` (`prienik`) → krokva na väzníkoch skončí na boku väzníka, ktorý ju nemá ako pustiť
- `app/zakazka/uchopyKrovu.js, kreslenie.js` → koniec potiahnutý nabok kus otočí okolo druhého konca; s orto drží smer
- `app/zakazka/tiene.js` (zmazané), `scena.js, model3d.js, povrchy.js, textury.js` → 3D bez tieňov
- `app/zakazka/susedia.js`, `styl.css` → pri čísle vzdialenosti už nie je „+“; nový kus otvorí klávesa +
- `app/rez/druhy.js, sumernost.js, presne.js, prichytenie.js, rez.js, kresba.js, bok.js`, `app/model/rovnomerne.js`, `skratky.js` → stred vybratého prúta posunie celý prút, chytí sa začiatok úkosu, rovnomerné miesta sa len ukážu (vzdialenosť v pravom paneli)
- `app/model/steny.js` → roh dvoch stien ostane plný, aj keď jedna presahuje po vonkajšie líce
- testy `nametky, cisla-krovu`; podrobne `git log 3d93a79..`

## 2026-12-24 08:58 – podhľad jedným tvarom pre celú strechu (aj nárožné a námetky, oblúk ostane), voľné kreslenie s číslami od stien, úpravy strechy po nakreslení berú krov so sebou
- `app/model/podhlad.js` (nové), `tvarVaznika.js, vaznik.js`, `app/projekt/model.js`, `app/rez/podhladRezu.js` (nové), `rez.js, druhy.js, bok.js` → tvar dolného pásu môže patriť celej streche; každý kus si z neho berie svoj rez
- `app/model/vzdialenosti.js`, `app/zakazka/mieryKladenia.js, okolieVybrateho.js`, `app/prvky/obdlznik.js` (nové), `susedia.js, kreslenie.js, uchopyNaPloche.js, stlp.js, komin.js, zaklady.js, strop.js, stresneOkno.js` → čísla od stien pri kladení a okolo vybratého prvku, body na bokoch menia rozmer, natočenie podľa steny
- `app/zakazka/kreslenieKrovu.js, pravyKrov.js, druhyNastrojov.js, pravy.js, nastroje.js` → väzník, krokva a väznica po osi alebo po kraji, strecha z dvoch rohov
- `app/model/zmenaObrysu.js`, `app/zakazka/krovSoStrechou.js, narozneSoStrechou.js` (nové), `app/model/stav.js, valba.js`, `posunKrovu.js` → zmena strechy prispôsobí nakreslený krov, už v náhľade; čo nemá miesto, zmizne s hlásením a Vrátiť
- `app/zakazka/strechaZaStenou.js` (nové), `app/model/rohObrysu.js, kontrola.js`, `hlasenie.js, strazca.js` → posunutá stena ponúkne posun strechy
- `app/model/prekrytie.js` → kontrola vidí aj dva kusy v jednej čiare (predtým unikli); `app/model/ram.js` → stojka pri nosníku nejde do rohového stĺpika
- testy `podhlad, miery, krov-so-strechou`; podrobne `git log 7b78ea4..`

## 2026-12-24 01:15 – rýchlejšie otvorenie projektu (model hneď, vzhľad potom), vybratá stena vo svojej farbe, úprava rohov dosky, kreslenie po kraji a chytanie na betón, prierezy v rýchlom výbere, nová oceľ, jemné tiene, presné čísla v reze so súmernosťou
- `app/predcitanie.js` (nové, píše `tools/predcitanie.mjs`), `index.html`, `start.js` → súbory prostredia naraz až po prihlásení
- `app/zakazka/scena.js, model3d.js, textury.js, tiene.js, povrchy.js, materialy.js`, `app/textury/*.webp` (nové, kreslí `tools/textury.mjs`) → model hneď, textúry a tiene potom; jemné tiene; nová oceľ; vybratá stena vo svojej farbe
- `app/model/rohObrysu.js` (nové), `app/zakazka/uchopyNaPloche.js, kreslenie.js, uchopyStrechy.js`, `app/prvky/plocha.js` → rohy dosky, stropu a strechy: pridať, posunúť, zmazať; kreslenie obrysu len čiarami
- `app/prvky/poKraji.js` (nové), `nosnik.js, murivo.js`, `app/zakazka/prichytenie.js, druhyNastrojov.js, polia.js`, `app/model/podopretie.js` → voľný základ, veniec a nosník po osi alebo po kraji, chytanie na betón
- `app/spolocne/ikonyTelesa.js, ikonyStavby.js` → prierezy v rýchlom výbere
- `app/rez/presne.js, rez.js, bok.js` → číslo pri zapnutej súmernosti ostane, kde ho používateľ dal

## 2026-12-23 23:30 – Dávka 23. 12. večer: nová lišta (úrovne Základy / podlažie / Strecha, bežné druhy s hviezdičkou, Ctrl a Shift + koliesko), textúry, tiene a izolácia venca v 3D, rez väzníka (presné čísla Tab a klikom na kótu, uzol spolu, zárez dolného pásu, modrý bod na rohu, značky úkosov, krajná diagonála, Rovnomerne, symetria a Shift + klik), Delete všade, vzdialenosti a kópie väzníkov, stred medzi dvoma prvkami, základy a vence po častiach, výkres = 3D (silná kontrola), delenie väzníka podľa výrobných výkresov
- `app/zakazka/dolna.js, nastroje.js, druhyNastrojov.js, rychleVolby.js, koliesko.js, kolieskoVolieb.js` (časť nová), `app/spolocne/ikonyK.js, ikonyStavby.js, ikonyTelesa.js` → dolná lišta: tri slová, nástroje podľa úrovne, bežné druhy, koliesko
- `app/model/urovne.js, podlazia.js`, `app/zakazka/urovneKarta.js, zoznamPrvkov.js, zobrazenie.js, lavy.js` → úrovne Základy / podlažia / Strecha, zoznam prvkov po druhoch
- `app/zakazka/povrchy.js, textury.js, tiene.js` (nové), `materialy.js, scena.js, krov3d.js, murivo3d.js, beton3d.js` → vzhľad 3D: textúry, tiene, izolácia venca a prekladu
- `app/model/liatyBeton.js, castiPoStene.js, patka.js, veniec.js, zaklady.js, preklady.js, murivo.js`, `app/prvky/usecka.js, veniec.js, zaklady.js` → vence, základy a preklady (po častiach, voľné, izolácia, kolízie)
- `app/model/vyplnZlomov.js, zarez.js, ukosy.js, znackyUkosov.js, rovnomerne.js, zmazaneKusy.js, tvarVaznika.js, ciapka.js, delenie.js` → tvar väzníka: diagonála v zlome, zárez, konce dreva, delenie prepravnou výškou
- `app/rez/presne.js, kotaPis.js, mazanie.js` (nové), `rez.js, druhy.js, kresba.js, sumernost.js, tvarPasu.js` → rez väzníka
- `app/zakazka/susedia.js, kopieVedla.js, uchopyKrovu.js, posunKrovu.js`, `app/model/susedia.js, nadvaznost.js, odlozene.js` → vzdialenosti, kópie a posun väzníkov, kusy na nosnom sa prispôsobia
- `app/model/zmazanie.js`, `app/zakazka/kreslenie.js, uchopyCasti.js` → Delete maže vybratý kus všade
- `app/zakazka/stredMedzi.js` (nové), `vodiace.js, prichytenie.js` → stred medzi dvoma prvkami pri kreslení
- `app/model/vykresy/overenie.js`, `app/vykresy/straz.js` (nové), `zdroj.js, prvok.js, podorys.js, murivoListu.js, popisyListu.js` → výkres sa porovnáva s 3D, nezhoda sa ukáže
- `app/model/kontrolaPomurnic.js` (nové), `kontrola*.js, kolizie.js, prekrytie.js` → kontrola modelu
- podrobne: `git log 08f30b7..`

## 2026-12-23 16:32 – Druhá dávka 23. 12.: kreslenie a úprava krovu bez prekvapení (orto, záchytné body, konce), drevené steny (rohy, orámovanie, výstuž, dosky podľa výšok), opláštenie OSB, stuženie, skladby, murovaný dom, šrafy a popisy, výkres s pomôckami; značky a texty bez podfarbenia a bez prekrytia, uzavreté drevo v 3D, čitateľné čísla v 3D, okná s krížikom
- `app/zakazka/vodiace.js, prichytenieKrovu.js, posunKrovu.js` (nové), `prichytenie.js, uchopyKrovu.js, kreslenie.js` → orto a záchytné body pri kreslení (plocha, výkres, rez), ťahanie koncov a stredov krovu
- `app/model/telesoDreva.js` (nové), `app/zakazka/doska.js` → tvar každého dreva v 3D (čelá, úkosy, zárezy)
- `app/zakazka/text3d.js, kresba3d.js` → čísla kót v 3D otočené k pohľadu
- `app/obrazovky/nastavenia.js`, `app/spolocne/styl.css` (.sp-telo, .sp-obsah, .ns-obsah) → okná Nastavenia a Správca projektu
- `app/model/ramy.js, miestaZnaciek.js` (nové), `app/spoje/polohy.js, znacky.js, plocha.js`, `app/model/vykresy/spoje.js` → značky spojov, čísla a popisy na ploche aj na výkrese
- `app/model/drevostena.js, rohySteny.js, ramOtvoru.js, rolaSteny.js, kusySteny.js, stuzenieSteny.js, vystuzPola.js, vyskaDosky.js` → drevené steny; `app/rez/stena*.js, info.js` → pohľad na stenu (údaje vľavo, nastavenia vpravo); `app/zakazka/pamatStien.js, vzoryStien.js` → štýl steny
- `app/model/oplastenie.js, dosky.js, kladenie.js, rezanie.js, vykazDosiek.js`, `app/prvky/oplastenie.js`, `app/zakazka/oplastenie3d.js` → dosky OSB a preglejka (steny, väzníky, stropy, strechy)
- `app/model/stuzenie.js, latky.js`, `app/prvky/stuzenie.js` → stuženie väzníkov (PZDP, DZDiag, PZDiag, PZHP)
- `app/model/skladba.js, skladbyProjektu.js, latovanie.js`, `app/zakazka/skladbyKarta.js` → skladby, laty a rošty
- `app/model/murivo.js, tvarnice.js, preklady.js, veniec.js, zaklady.js, stropDoska.js, profily.js, vykazMuriva.js`, `app/prvky/murivo.js, zaklady.js, stropDoska.js, material.js` → murovaný dom
- `app/model/srafy.js, typyCiar.js, oblast.js`, `app/zakazka/oblastKurzora.js, vzorkovnik.js` → šrafy, typy čiar, výplň (plocha aj výkres)
- `app/model/oznacenie.js, kotvaPopisu.js, miestoPopisu.js`, `app/prvky/popis.js` → popisy prvkov
- `app/vykresy/platno.js, pripravene.js, upravyListu.js, kresli.js, mys.js` → výkres: rýchle prepnutie, 3D pohľad stojí, úpravy a pomôcky ako na ploche
- `app/model/vyplnNametku.js, tvarTypu.js, kontrolaVaznikov.js` → výplň námetkov a nárožných, nález skráteného pásu
- `app/zakazka/pravy.js, lavy.js` → panely sa po výpočte spojov v pozadí neprekresľujú
- podrobne: `git log db86d0d..`

## 2026-12-23 07:13 – Veľká dávka 23. 12.: spoje (značka na drevá, Enter = aj na rovnakých, návrh, výmena, nový detail, výpis), drevodom, klasický krov, väzníky a rýchle kreslenie (celý rad, valbové konce, rovnaké miesta na Enter), strechy ľubovoľného tvaru a výšok, úpravy a kontrola s opravou, výkresy s PDF
- `app/spoje/` (nové) → tlačidlo spojov v ľavej lište, okno Spoje, Sklad, výkresy
- `app/prvky/` (nové) → stĺp, nosník, okno, dvere, komín, strop, strešné okno, prút, úpravy; rozhranie `prvky.js`
- `app/vykresy/`, `app/model/vykresy/` (nové) → priestor výkresov, PDF
- `app/model/drevostena.js, ram.js, strop.js, oplastenie.js` (nové) → drevené steny a stropy, kontrola, výkaz
- `app/model/kostra.js, strecha.js, odkvap.js` → všetky strechy; `krov.js, vaznik.js, tvarVaznika.js, valba.js, kridlo.js, rad.js, rovnake.js` → väzníky a krokvy
- `app/zakazka/kreslenie.js` rozdelené na menšie súbory; `ponuka.js, ponukyKrovu.js, pasPonuky.js` → Enter pri kreslení krovu
- `app/model/kontrola*.js`, `app/zakazka/strazca.js` → okno kontroly a hlásenie hneď pri kreslení
- podrobne: `git log ad0d770..`

## 2026-12-22 21:19 – Značky ako na výkresoch (.1/.2 = opačné úkosy); ťahanie v reze: jeden bod pod kurzorom aj pri koliesku, zvislo, rovný pás, kraj steny; nosný ukončí nárožné a námetky; horný pás námetku podľa kliku; ľavé otáča; dolná lišta s pomôckami
- `app/model/cislovanie.js`
- `app/model/krov.js`
- `app/model/nadvaznost.js`
- `app/model/styk.js`
- `app/model/vaznik.js`
- `app/rez/prichytenie.js`
- `app/rez/rez.js`
- `app/spolocne/styl.css`
- `app/zakazka/dolna.js`
- `app/zakazka/kreslenieKrovu.js`
- `app/zakazka/pravyKrov.js`
- `app/zakazka/scena.js`

## 2026-12-22 20:28 – Väzníky: valbový, námetok, nárožný, krokvičky, úkosy rohov, atika, delenie na čiapku, zavetrovacie W, rebrík GL, kusy 4 970, sklad reziva; decentné presahy a sklony, Ctrl + ťahanie otáča, výber oknom v 3D, čisté panely
- `app/model/ciapka.js`
- `app/model/delenie.js`
- `app/model/dreva.js`
- `app/model/druhy.js`
- `app/model/kolizie.js`
- `app/model/krov.js`
- `app/model/nadvaznost.js`
- `app/model/odkvap.js`
- `app/model/panel.js`
- `app/model/podValbou.js`
- `app/model/podklad.js`
- `app/model/strecha.js`
- `app/model/tvarVaznika.js`
- `app/model/ukosy.js`
- `app/model/vaznik.js`
- `app/model/vykaz.js`
- `app/model/znacky.js`
- `app/projekt/model.js`
- `app/projekt/ulozisko.js`
- `app/rez/bok.js`
- `app/rez/druhy.js`
- `app/rez/kresba.js`
- `app/rez/rez.js`
- `app/rez/tvarPasu.js`
- `app/spolocne/ikonyNastrojov.js`
- `app/spolocne/skratky.js`
- `app/spolocne/styl.css`
- `app/zakazka/dolna.js`
- `app/zakazka/doska.js`
- `app/zakazka/kolizieOkno.js`
- `app/zakazka/kreslenie.js`
- `app/zakazka/kreslenieKrovu.js`
- `app/zakazka/lavy.js`
- `app/zakazka/model3d.js`
- `app/zakazka/nastroje.js`
- `app/zakazka/obrazokOdkvapu.js`
- `app/zakazka/pravy.js`
- `app/zakazka/pravyKrov.js`
- `app/zakazka/presahy.js`
- `app/zakazka/scena.js`
- `app/zakazka/sklad.js`
- `app/zakazka/uchopyStrechy.js`
- `app/zakazka/zakazka.js`
- `app/zakazka/zasah.js`
- `app/zakazka/zobrazenie.js`

## 2026-12-22 18:56 – Značky väzieb v pôdoryse, roh stien s koncami na lícach, návrat po reťazi neskryje stenu, diagonála do zlomu pásu, kolízie: výraznejšie v pôdoryse + zoznam v lište
- `app/model/steny.js`
- `app/model/tvarVaznika.js`
- `app/spolocne/ikonyK.js`
- `app/spolocne/styl.css`
- `app/zakazka/dolna.js`
- `app/zakazka/kolizieOkno.js`
- `app/zakazka/kreslenie.js`
- `app/zakazka/materialy.js`
- `app/zakazka/model3d.js`
- `app/zakazka/pravy.js`
- `app/zakazka/zakazka.js`

## 2026-12-22 18:42 – Styk diagonál podľa skutočných väzníkov (uzol na hrane pásu, šípky na koncoch), diagonála do každej pomúrnice, tvary pásov (špic, rovina, oblúk), samostatné konce pásov, prichytenie len na dôležité body, približovanie k najbližšiemu prvku, Delete celého druhu
- `app/model/krov.js`
- `app/model/pruty.js`
- `app/model/styk.js`
- `app/model/tvarVaznika.js`
- `app/rez/bok.js`
- `app/rez/druhy.js`
- `app/rez/kresba.js`
- `app/rez/osi.js`
- `app/rez/prichytenie.js`
- `app/rez/rez.js`
- `app/rez/sumernost.js`
- `app/rez/tvarPasu.js`
- `app/spolocne/napoveda.js`
- `app/spolocne/styl.css`
- `app/zakazka/medze.js`
- `app/zakazka/okolie.js`
- `app/zakazka/scena.js`

## 2026-12-22 17:21 – Rez: body obrysu a uzlov, osi, prichytenie k drevu, os súmernosti, SP/HP/Diag so štandardným rozmerom, to isté pre väzby; rozumné medze pohľadu a otáčania; nápoveda v štýle appky; farby ikon podľa materiálu; lišta v strede
- `app/model/krov.js`
- `app/model/pasy.js`
- `app/model/pruty.js`
- `app/model/tvarVaznika.js`
- `app/model/vaznik.js`
- `app/rez/bok.js`
- `app/rez/druhy.js`
- `app/rez/kresba.js`
- `app/rez/prichytenie.js`
- `app/rez/rez.js`
- `app/rez/sumernost.js`
- `app/spolocne/ikonyK.js`
- `app/spolocne/ikonyNastrojov.js`
- `app/spolocne/napoveda.js`
- `app/spolocne/skratky.js`
- `app/spolocne/styl.css`
- `app/start.js`
- `app/zakazka/dolna.js`
- `app/zakazka/materialy.js`
- `app/zakazka/medze.js`
- `app/zakazka/nastroje.js`
- `app/zakazka/pravyKrov.js`
- `app/zakazka/prichytenie.js`
- `app/zakazka/scena.js`

## 2026-12-22 16:07 – Rez: výber a tvar pásov, filter, pomúrnica, pevné kóty, ťahanie klik – klik; presahy strechy na ploche; kopírovanie (C); odkvap pri SP od pomúrnice; strecha drží odkvap
- `app/model/kopia.js`
- `app/model/krov.js`
- `app/model/odkvap.js`
- `app/model/pasy.js`
- `app/model/podklad.js`
- `app/model/pomurnica.js`
- `app/model/pruty.js`
- `app/model/tvarVaznika.js`
- `app/model/vaznik.js`
- `app/rez/bok.js`
- `app/rez/druhy.js`
- `app/rez/kresba.js`
- `app/rez/prichytenie.js`
- `app/rez/rez.js`
- `app/spolocne/skratky.js`
- `app/spolocne/styl.css`
- `app/zakazka/kreslenie.js`
- `app/zakazka/nastroje.js`
- `app/zakazka/obrazokOdkvapu.js`
- `app/zakazka/pasStrechy.js`
- `app/zakazka/pravy.js`
- `app/zakazka/pravyKrov.js`
- `app/zakazka/presahy.js`
- `app/zakazka/schemaStrechy.js (zmazaný)`
- `app/zakazka/uchopyStrechy.js`

## 2026-12-22 15:39 – Zo Spojov na Model: karta Prvky / Hladiny sa hneď otvorí
- `app/zakazka/lavy.js`

## 2026-12-22 15:30 – Rez ako samostatný priestor s kreslením prútov; výška odkvapu od vrchu steny (krokva, HP, SP); otáčanie 3D dookola, priblíženie nad prázdnom; karta Prvky a zoskupenie; fialové hrany strechy
- `app/model/kolizie.js`
- `app/model/krov.js`
- `app/model/odkvap.js`
- `app/model/podklad.js`
- `app/model/pruty.js`
- `app/model/vaznik.js`
- `app/projekt/model.js`
- `app/rez/bok.js`
- `app/rez/druhy.js`
- `app/rez/kresba.js`
- `app/rez/prichytenie.js`
- `app/rez/pudorys.js`
- `app/rez/rez.js`
- `app/spolocne/ikonyK.js`
- `app/spolocne/plynule.js`
- `app/spolocne/styl.css`
- `app/zakazka/dolna.js`
- `app/zakazka/kreslenie.js`
- `app/zakazka/lavy.js`
- `app/zakazka/lista.js`
- `app/zakazka/materialy.js`
- `app/zakazka/obrazokOdkvapu.js`
- `app/zakazka/pasStrechy.js`
- `app/zakazka/pravy.js`
- `app/zakazka/pravyKrov.js`
- `app/zakazka/rez.js (zmazaný)`
- `app/zakazka/scena.js`
- `app/zakazka/zakazka.js`

## 2026-12-22 14:05 – Presah strechy pre každú stranu zvlášť (odkvap aj štít) – malý pôdorys v paneli strechy a pole pri ploche
- `app/model/krov.js`
- `app/model/strecha.js`
- `app/projekt/model.js`
- `app/spolocne/styl.css`
- `app/zakazka/pravy.js`
- `app/zakazka/schemaStrechy.js`
- `app/zakazka/uchopyStrechy.js`

## 2026-12-22 13:56 – Pomúrnice v rohu, ktorý nemá presne 90° (do 5°): skrátená končí kolmo bez prieniku do susednej – stena už nie je neprávom červená
- `app/model/steny.js`

## 2026-12-22 13:22 – Dolná lišta: karty Stavba a Krov so skupinami (tvar, konštrukcia, doplnky), nové technické 3D ikony, názvy Priečna / Pozdĺžna väzba, pripravený Nosník, Okno, Dvere, Komín, Stropný výlez, Strešné okno
- `app/model/kolizie.js`
- `app/spolocne/ikonyK.js`
- `app/spolocne/ikonyNastrojov.js`
- `app/spolocne/styl.css`
- `app/zakazka/dolna.js`
- `app/zakazka/lavy.js`
- `app/zakazka/nastroje.js`
- `app/zakazka/pravy.js`
- `app/zakazka/pravyKrov.js`
- `app/zakazka/zobrazenie.js`

## 2026-12-22 12:10 – Klasický krov: priečna väzba a väznica (pozdĺžna väzba) s vlastnými typmi a rezom, nič sa nespája samo; Tab = koniec steny samostatne; prichytenie na hrebeň a nárožia
- `app/model/dreva.js`
- `app/model/kolizie.js`
- `app/model/krov.js`
- `app/model/podklad.js`
- `app/model/posun.js`
- `app/model/upravy.js`
- `app/model/vaznik.js`
- `app/projekt/model.js`
- `app/spolocne/ikonyK.js`
- `app/spolocne/styl.css`
- `app/zakazka/kreslenie.js`
- `app/zakazka/kreslenieKrovu.js`
- `app/zakazka/kreslenieVaznika.js (zmazaný)`
- `app/zakazka/lavy.js`
- `app/zakazka/model3d.js`
- `app/zakazka/nastroje.js`
- `app/zakazka/pravy.js`
- `app/zakazka/pravyKrov.js`
- `app/zakazka/pravyVaznik.js (zmazaný)`
- `app/zakazka/prichytenie.js`
- `app/zakazka/rez.js`
- `app/zakazka/uchopy.js`
- `app/zakazka/uchopyKrovu.js`
- `app/zakazka/zakazka.js`
- `app/zakazka/zasah.js`
- `app/zakazka/zobrazenie.js`

## 2026-12-22 11:36 – Väzníky ako väzba (čiara, rad, spoločný typ, rez s uzlami), tvar zo strechy; strešná rovina len naznačená a všetky plochy rovnaké
- `app/model/kolizie.js`
- `app/model/posun.js`
- `app/model/vaznik.js`
- `app/projekt/model.js`
- `app/spolocne/styl.css`
- `app/zakazka/kreslenie.js`
- `app/zakazka/kreslenieVaznika.js`
- `app/zakazka/lavy.js`
- `app/zakazka/materialy.js`
- `app/zakazka/model3d.js`
- `app/zakazka/nastroje.js`
- `app/zakazka/polia.js`
- `app/zakazka/pravy.js`
- `app/zakazka/pravyVaznik.js`
- `app/zakazka/prichytenie.js`
- `app/zakazka/rez.js`
- `app/zakazka/uchopy.js`
- `app/zakazka/uchopyVaznika.js`
- `app/zakazka/zakazka.js`
- `app/zakazka/zasah.js`
- `app/zakazka/zobrazenie.js`

## 2026-12-22 11:13 – Krátky kus steny v rohu troch stien: končí rovno a šikmá stena dosadne aj na jeho čelo (bez prieniku a medzery)
- `app/model/steny.js`

## 2026-12-22 11:03 – Dolná lišta: názvy režimov bližšie s jemným oddeľovačom, Úpravy ako samostatný režim (Posunúť; Kopírovať, Zrkadliť, Otočiť pripravené)
- `app/spolocne/ikonyK.js`
- `app/spolocne/styl.css`
- `app/zakazka/nastroje.js`

## 2026-12-22 10:56 – Kóta: menšia šikmá čiarka a presah do boku, slabšia pomocná čiara; vzor čiar pevný v modeli (nebehá pri priblížení); text a popis sa píše priamo na ploche (dvojklik); poradie nástrojov kót
- `app/model/kresba.js`
- `app/model/kresbaTvary.js`
- `app/spolocne/styl.css`
- `app/zakazka/ciary.js`
- `app/zakazka/kresba3d.js`
- `app/zakazka/kreslenie.js`
- `app/zakazka/nastroje.js`
- `app/zakazka/pravy.js`
- `app/zakazka/scena.js`

## 2026-12-22 10:30 – Kóty: jeden nástroj (vodorovná / zvislá / zarovnaná podľa ťahu, Tab), bodkované pomocné čiary; kresba z pôdorysu len v 2D; popisy a kóty navrchu; ostrý text pri každom priblížení; čiara pod popisom podľa skutočnej šírky textu; 3D posun podľa hĺbky chyteného miesta
- `app/model/kresba.js`
- `app/model/kresbaTvary.js`
- `app/spolocne/ikonyK.js`
- `app/spolocne/pismo.js`
- `app/zakazka/ciary.js`
- `app/zakazka/kresba3d.js`
- `app/zakazka/kreslenie.js`
- `app/zakazka/model3d.js`
- `app/zakazka/nastroje.js`
- `app/zakazka/pravy.js`
- `app/zakazka/scena.js`
- `app/zakazka/text3d.js`
- `app/zakazka/zakazka.js`
- `app/zakazka/zobrazenie.js`

## 2026-12-22 10:13 – Kóty stavebné (krátke značky, slabé čiary k bodom bez kríženia), reťazové kótovanie, rozostup a úroveň podľa iných kót, úprava hotovej kóty (rad drží spolu, odstup, ďalšie body); všetky čiary na ploche hladké s hrúbkou v px
- `app/model/koty.js`
- `app/model/kresba.js`
- `app/model/kresbaTvary.js`
- `app/spolocne/skratky.js`
- `app/zakazka/ciary.js`
- `app/zakazka/kresba3d.js`
- `app/zakazka/kreslenie.js`
- `app/zakazka/materialy.js`
- `app/zakazka/model3d.js`
- `app/zakazka/nastroje.js`
- `app/zakazka/pravy.js`
- `app/zakazka/scena.js`
- `app/zakazka/uchopyKresby.js`

## 2026-12-22 09:41 – Dolná lišta V2: jeden panel pevnej šírky, režimy Model · Kresba · Kóty, bordová čiara pod aktívnym; príkazové pole hore na ploche; pravidlá o ukážkach a rovnakých paneloch
- `app/spolocne/ikonyK.js`
- `app/spolocne/styl.css`
- `app/zakazka/dolna.js`
- `app/zakazka/nastroje.js`
- `app/zakazka/prikaz.js`
- `app/zakazka/zakazka.js`

## 2026-12-22 09:13 – Pomúrnica: posun od osi (ostáva naviazaná, konce napojené), obrys kusov v rohu; šrafy: zoznam 13 druhov vrátane stavebných; dvojklik = všetky rovnaké prvky; podlažie prvku v pravom paneli; posun steny bez šípok; počty prvkov pri neznámom podlaží
- `app/model/kresba.js`
- `app/model/kresbaTvary.js`
- `app/model/pomurnica.js`
- `app/model/steny.js`
- `app/zakazka/kreslenie.js`
- `app/zakazka/lavy.js`
- `app/zakazka/materialy.js`
- `app/zakazka/model3d.js`
- `app/zakazka/pravy.js`

## 2026-12-22 08:37 – Kresba: oblúk, šrafa, pomocná, kóty (dĺžková, zarovnaná, uhlová, polomer), popis, text, výšková kóta v paletách dolnej lišty, 2D aj 3D; riadky prvkov a hladín oko · len tento · zámok; ikony stena S4, pomúrnica P3, strecha; podlažia v režime spojov sa rozbalia; pomúrnice v rohu bez medzery pri rozpore voľby; T napojenie steny kreslenej po líci; krajšia klikateľná šípka
- `app/model/kresba.js`
- `app/model/kresbaTvary.js`
- `app/model/posun.js`
- `app/model/steny.js`
- `app/spolocne/ikonyK.js`
- `app/spolocne/styl.css`
- `app/zakazka/dolna.js`
- `app/zakazka/kresba3d.js`
- `app/zakazka/kreslenie.js`
- `app/zakazka/lavy.js`
- `app/zakazka/model3d.js`
- `app/zakazka/pravy.js`
- `app/zakazka/prichytenie.js`
- `app/zakazka/text3d.js`
- `app/zakazka/uchopy.js`
- `app/zakazka/uchopyKresby.js`
- `app/zakazka/zakazka.js`
- `app/zakazka/zobrazenie.js`

## 2026-12-21 23:34 – Pomúrnice: šikmý roh pokos, pravý preplátovanie, červené šípky prepínajú; kolmo na vodiacu čiaru; ľavá lišta J4 (Model/Spoje, symboly spojov – kostra), karta Prvky·Hladiny len pre aktívne podlažie, prepínače a rozbalenie podľa ukážky A
- `app/model/steny.js`
- `app/spoje/symboly.js`
- `app/spolocne/ikonyK.js`
- `app/spolocne/styl.css`
- `app/zakazka/kreslenie.js`
- `app/zakazka/lavy.js`
- `app/zakazka/pravy.js`
- `app/zakazka/prichytenie.js`

## 2026-12-21 22:38 – Pomúrnice v rohu L kolmo (predĺžená/skrátená, voľba v paneli pomúrnice); úchop steny pustený na roh inej steny = roh L; čiary so spoločným bodom sa ťahajú spolu; ľavá lišta: rozbalenie podlaží, podlažia zhora nadol, počty len v rozbalení, ikony až pod kurzorom; vlastnosti hladiny (tlač, priehľadnosť – použije sa na ploche); plávajúce okná tmavé priesvitné
- `app/model/pomurnica.js`
- `app/model/steny.js`
- `app/projekt/model.js`
- `app/spolocne/styl.css`
- `app/zakazka/kresba3d.js`
- `app/zakazka/kreslenie.js`
- `app/zakazka/lavy.js`
- `app/zakazka/model3d.js`
- `app/zakazka/pravy.js`
- `app/zakazka/uchopyKresby.js`

## 2026-12-21 22:02 – Karta Projekt: stavba, sneh, vietor, stále a premenné zaťaženia, skladby (vrstvy, súčet, knižnica v počítači); spoločné IndexedDB úložisko; stav.naZmenu vracia odhlásenie
- `app/model/stav.js`
- `app/projekt/model.js`
- `app/projekt/zadanie.js`
- `app/spolocne/idb.js`
- `app/spolocne/priecinok.js`
- `app/spolocne/styl.css`
- `app/zakazka/projektKarta.js` → dotýka sa: app/obrazovky/nastavenia.js, app/spolocne/styl.css, app/zakazka/spravca.js
- `app/zakazka/zakazka.js`
