# Dizajn – princíp ukážok, ktoré používateľ schválil (21. 12.: „ten štýl, čo si robil pri týchto ukážkach, je dobrý… odlož si ten princíp“)

## Postup
1. Pri novej obrazovke alebo paneli najprv **ukážka** (obrázok v rozhovore), až po „áno“ kód.
2. Kód podľa ukážky **presne** – rozloženie, texty, poradie, šírky. Nič navyše (žiadny stĺpec „mm“, žiadne vysvetlivky), nič nevynechať.
3. Po zmene **snímka vedľa ukážky** a meranie (pravé okraje hodnôt zarovnané, šírka hodnôt 128 px) – test to stráži (`panel … ako schválená ukážka`).

## Smer vzhľadu (25. 12. používateľ poslal tri obrázky: „ide o to, aký pocit to dáva.. ako keby tá obrazovka mala 3D efekt.. veľmi čistý a jemný.. neni to len také, že tam je panel s okrajom, ale dáva to veľmi pekný tvar“)
- **Tvar robí svetlo, nie okraj.** Každá vrstva je o kúsok svetlejšia ako tá pod ňou, hore jemne nasvietená, pod ňou mäkký široký tieň. Panel tmavší ako plocha vyzerá ako diera s okrajom.
- **Pole na písanie je zatlačené dnu, tlačidlo vystupuje** – hneď vidno, čo sa nastavuje.
- **Farba má jeden význam:** vínová = čo je práve zapnuté. Bežný stav (vidno, odomknuté) farbu nemá; zvýrazní sa skôr to, čo je skryté alebo zamknuté.
- **Jednotný dizajn** (25. 12. používateľ: „hlavne nech je to jednotný dizajn .. nie že toto vyzerá takto potom hento zase inak“): všetky obrazovky – plocha, rez, výkresy, okná, správca, prihlásenie – sa skladajú z jednej sady dielov (doska, pásik, riadok, pole, tlačidlo, prepínač, ponuka). Súpis pred prerobením: 78 rôznych podkladov, 20 zaoblení, 29 tieňov.
- Návrhy A (mäkká) a B (technická) dostal 25. 12.; kým nevyberie, v appke sa vzhľad nemení.

## Panel (karta) – rozmery a farby
- Karta: pozadie `#16181B`, zaoblenie 14 px, odsadenie 12–16 px, písmo 12 px, sivý text `#8A96A3`.
- Nadpis: názov 13–14 px, hrubšie (650), biely `#F2F4F6` + **značka** prvku (S1, C1) v malom sivom štítku.
- Časti: malý nadpis VEĽKÝMI písmenami 10,5 px, riedko (0,08 em), sivý; nad ním tenká čiara `rgba(255,255,255,.06)` (prvá časť pod nadpisom bez čiary). Prepínač časti (napr. Pomúrnica) vpravo v nadpise.
- Riadok: **popis vľavo** (sivý), **hodnota vpravo** v „tablete“ šírky **128 px**, výška 28 px, zaoblenie 9 px, pozadie `rgba(255,255,255,.06)`, text `#E8EEF5` 12,5 px hrubší, na stred.
- Čo patrí k sebe, je v jednej tablete: `300 × 2800`, `145 × 45`, `0,5 · 20` (oddeľovač sivý).
- Len na čítanie (dĺžka): hodnota bez tablety, hrubšia, zarovnaná vpravo.
- Jednotka mm sa nepíše (jednotka appky); iná jednotka (°) malá sivá v tablete.
- Voľba z mála možností: segmenty cez celú šírku (Väzníky · Klasika · Vlastná); aktívny segment svetlejší.
- Ikony namiesto slov, keď je to jasné (os / ľavý / pravý líc); názov v bubline; aktívna ikona vo farbe, ktorú má na ploche (líc = bordová `#B03A48`).
- Farby: štvorčeky 16 px, zaoblenie 4 px, vybratý s bielym rámčekom; posledný = vlastná farba (dúha).
- Zoznam s ukážkami (typ čiary): **zvlášť vedľa panela**, každá položka = ukážka + názov + malý sivý popis.
- Zmazať: tlačidlo cez celú šírku s červeným obrysom.
- Prepínač: 28 × 16 px, zapnutý vínový `#8E2A40`.

- Posuvník (zvislý): tenký 8 px, bez šípok, tmavý polopriesvitný, pod kurzorom svetlejší – jeden pre celú appku (styl.css).

## Nové prostredie (25. 12., app.lnstatik.sk/test)
- **Cieľ: „vzhľad, čo boli na tých mobilných telefónoch“** (poslal tri obrázky matného tmavého telefónu: „obrazovka takmer splýva s telefónom.. dáva to taký dobrý pocit a wau efekt“). Čím to je, zmerané: podložka a obrazovka majú takmer tú istú neutrálnu sivú (`#363636` a `#383838`, inde `#313131` a `#2D2D2D`), bez rámu a kariet; znaky sú plné a biele, ležia priamo na ploche; farebné je len 0,2 – 5 % obrazu a je to vždy jedna vec; písmo je buď veľké, alebo drobné; veľa prázdna.
- **Plocho:** „zakrivenie okraju je kvôli telefónu.. ty to tam nemusíš dávať“ – pás ani panely nemajú zakrivený okraj, tieň ani obrys, len vlastný odtieň sivej.
- **Farby príjemné pre oči** (25. 12. 15:59, obrázok vežiaka na čiernej: „omnoho menej unavujú oči a sú omnoho krajšie.. rob to tmavšie“): priestor je hlboká čierna bez nádychu – okolie `#131313`, hore `#0A0A0A`, v strede na zemi mäkké svetlo `#2B2B2B`, rohy do čiernej; pás `#0E0E0E`, ikony `#CDCFD2`, zapnuté biele `#ECEDEE`. Zmeraná sivá z telefónov (`#383838`) bola na tablete vyblednutá.
- **Zapnuté = bordová** `#9A3048` → `#7C2338` („peknú bordovú“; žiarivá rubínová „moc bije do očí“). Farba má byť sýta, ale hlboká, nie žiarivá. Osi tlmené: X `#C64F65`, Y `#4FA069`, Z `#4A86C8`.
- **Kontrast** (25. 12. „celkový ten kontrast si prejdi“, vzor biely telefón z 16:10 „mega čisté, mega pekné farby“): plocha pokojná a neutrálna, znaky na nej ostré – na svetlom takmer čierne, na tmavom takmer biele (aspoň 9 : 1), biela na bordovej aspoň 6 : 1, pás sa jemne líši od priestoru, sieť vidno, ale neruší.
- **Čierna** (16:15 „biela vyzerá celkom dobre.. ale tá čierna ešte nie je ono“): sivá hmla na obzore a pás svetlejší než priestor ju kazili. Pás je v oboch vzhľadoch svetlejší než priestor vedľa neho. „Tento dizajn musí byť fakt premakané.“
- Vzor pocitu je aj svetlý telefón z 16:01 („pekné sýte farby, úplne príjemnej štruktúry.. to isté chcem, len v tmavom“): takmer neutrálna plocha s mäkkým prechodom svetla, plné ikony, jedna hlboká červená. Svetlý vzhľad sa dá prepnúť („sprav aj v tejto bielej verzii.. nech sa to dá prepínať“) ikonou v páse; základ je tmavý.
- Sieť „iba veľmi jemná, nerušivá“: 1 m, z diaľky 10 a 100 m. V 0, 0, 0 je os, každé rameno 1 m. Hodnoty sú hore v `app/priestor/zem.js`.
- **Ľavý pás** 64 px, od vrchu po spodok. Poradie ikon podľa jeho obrázka: znak LN, domov, oznámenia, prehľad, správy, odspodu celá obrazovka, nastavenia, tmavý / svetlý vzhľad a mriežka (17:30; mriežka nemá oko, ale deväť bodiek pri pohľade zboku – 17:41 „A nie je zlé.. ale zatiaľ daj E“, vypnutá je stlmená; ikony po 48 px, pod LN väčšia medzera) (z toho obrázka sa berie len to, kde čo je – „farby odtiaľ nezober“). Ikony sú plné, z dvoch kusov s rovnakou medzerou (strecha nad domom, srdce pod zvonom). Zapnutá je biela na bordovom kruhu, kruh sa pri prepnutí presunie; názov sa ukáže vedľa pásu pod kurzorom, po ťuknutí na chvíľu.
- **Myš, prst aj pero:** „chcem si to skúšať aj na tablete.. aby sa dala používať aj applepen a aj posuny rukou, čo otočenia, nech sú korektné“. Každá nová vec musí ísť všetkými tromi: políčko aspoň 44 px, nič nesmie byť dostupné len prejdením kurzora. Jeden prst otáča, dva posúvajú, približujú a krútia, dvojité ťuknutie vráti pohľad.
- **Skutočná čierna a sýtosť** (16:25 „čierna je ešte stále.. farby sú vyblednuté a ikony málo ostré“; platí pred staršími hodnotami vyššie): okolie `#000`, pás `#1E1E20` (16:52 „na bielom je lišta pekne oddelená od priestoru.. na čiernom to tak nie je“ – oddeľuje ho odtieň, nie čiara ani tieň), svetlo v strede `#1E1E1F`; ikony biele, 22 px, kruh zapnutej 34 px (16:36 „super, teraz je to ok.. okrem LN daj tie ikony menšie“, 16:42 „o 20 % ešte menšie“). Jeho monitor má širší rozsah farieb a bežný zápis na ňom vybledne (namerané: poslaná `#922C44`, na snímke `#833644`), preto má bordová aj zápis pre široký rozsah (`display-p3`). Osi X `#E0405C`, Y `#3DB86C`, Z `#3D8FEE`.
- **Ostrosť** (16:15 „na počítači je to veľmi neostré“): jeho monitor má 1 bod = 1 px, preto rovné hrany ikon ležia na celých bodoch; novú ikonu pozrieť aj pri mierke 100 %. Na iPade kreslí v celej obrazovke systém vlastný krížik vľavo hore, vtedy sa tam znak LN skryje.
- **Po vzore bieleho auta** (17:00 „ako pekne vyzerá pozadie.. ako je model odlíšiteľný.. ikonky bez pozadia“; platí pred staršími bodmi vyššie): plocha takmer rovnomerná (svetlá `#E9E9E9`, tmavá `#151516`), pás biely / `#18181A` (17:04 „daj trošku tmavšie“); zapnutá ikona je biela na bordovom krúžku (17:19 „prečo tu bol doteraz krúžok a už to nie je krúžok?“). Bordová je na čiernom tá istá ako na bielom, nie červená (17:20 „na bielom je pekná bordová.. a na čiernom je to silná červená?“): `#B0163F` / `#A5133B`.
- **Bodky, nie čiary** („sieť vyzerá ako v starom cade.. a aj súradnice 0,0,0“): jemné a všetky rovnaké („niektoré viac vysvietené.. ako na letisku“); 0, 0, 0 sú tri ostré čiary 2 px bez miznutia, farby rubínová, smaragdová, zafírová (17:08 „červená, modrá a zelená je ok.. ale sprav to krajšie“) („nie je to plameň“, „pekná čiara nad 3D.. toto chcem aj pre 0;0;0“), na obrazovke vždy rovnako veľké.
- **3D · 2D · Výkres** vpravo dole, provizórne („ešte neviem presne, akú formu tomu dať“): len slová na ploche, nad zapnutým bordová čiarka. Výkres je zatiaľ prázdny list.
- **Rozloženie** (25. 12. 19:12 – 20:08; názvy Projekt … Protokoly hore si vyskúšal a dal preč, skladané po kúskoch na klikateľnom návrhu; platí pred bodmi o ľavom páse vyššie): hore lišta 48 px (znak, domov, oznámenia, prehľad, poznámky, vpravo príkaz, sklad, mriežka, vzhľad, nastavenia, celá obrazovka); vľavo dole **kruh** s časťami dookola v poradí, ako sa stavia (Základy, Stavba, Strecha, Spoje, Úpravy), v strede nástroj, ktorým sa kreslí; nad ním sa otvorí stĺpec nástrojov; vpravo od kruhu úplne dole **2D kreslenie, vždy po ruke**, a vedľa neho 3D / 2D / Report, nad tým lišta zvoleného nástroja (20:02); obe lišty spolu sú vysoké ako kruh; vpravo v strede výšky ikony, panely vždy 272 × 440.
- **Ikony nástrojov:** tenká čiara 1,5 px, bez výplní, čo najmenej ťahov, vpravo od ikony vždy názov („ikona nenapovedá, čomu slúži“; 14 hustých ikon vedľa seba = „čistý chaos“). Vonku len to, čo práve treba, ostatné v zozname. Kruh 88 px a stĺpec 80 px („toto je veľké.. max na polovicu terajšej šírky“ – 20:00), názov jedno krátke slovo, celý pod kurzorom; na dotyk 116 px a vyššie riadky.
- Žiadne veľké písmená („nie sme v kancelárii slepý“); zoznam sa otvára presne pod alebo nad svojím názvom, v strede; obrázok, za čo sa prvok drží, je všeobecný, nie podľa materiálu.
- Ďalšie veci pribudnú, až keď povie, čo kam dať.

## Ukážky v rozhovore
- Ukážka je zo skutočných častí appky (ikony z `ikonyK.js`, farby a rozmery zo `styl.css`, 1 : 1 na snímke appky) – ukázať len to, čo sa presne tak spraví (22. 12.).
- Rovnaké farby a rozmery ako appka (tmavé karty, tablety, segmenty), viac variant vedľa seba s krátkym popisom pod každou; pri geometrii (steny, rohy) skutočne vypočítaný tvar, nie od oka.
- Ikony nástrojov Stavba (23. 12. používateľ vybral návrh 1 „Modré pridávam, červené vyrezávam“): každá je malé teleso premietnuté v troch tónoch (vrch svetlý, čelo stredné, bok tmavý) v tmavom okolí – **modré je to, čo tým nástrojom pridám, červené to, čo vyrežem** (okno, dvere, otvor). Kreslí ich `spolocne/ikonyStavby.js` z tvarov `ikonyTelesa.js`; nová ikona = nové teleso tam, nikdy vlastný obrázok. Druhy v rýchlych voľbách majú skutočnú farbu materiálu.
- Poradie nástrojov (23. 12.: „najprv hlavné prvky… potom otvory… potom nosníky… potom doplnky“): hlavné | otvory | nosníky, veniec, komín | doplnky; ukazujú sa len tie, ktoré patria otvorenej úrovni (Základy, podlažie, Strecha).
- Názov nástroja musí presne hovoriť, čo s ním robím (22. 12.): Priečna väzba (krokvy), Pozdĺžna väzba (väznica so stĺpikmi), Nosník (trám, prievlak, preklad). Krov je názov celku, nie nástroja.

- Hrany strešnej roviny (22. 12., fialová bola „moc výrazná“): tmavšia sivá #737C87 – rovnako v 2D, 3D, reze aj obrázku odkvapu; plocha strechy len naznačená (0,08).
- Rez: modré body = obrys na vonkajšej hrane, červené = spoločné uzly výplne na vnútornej hrane pásu, šípky na koncoch prúta (v osi = celý / zarezaný, po bokoch = tá hrana ide uzlom); výber body nemení, modré a červené sú rovnako výrazné; osi reziva jemné modré (22. 12.).
- Dolná lišta v strede celej plochy, ľavý panel končí nad ňou (22. 12.). Lišta nemení šírku ani miesto svojich častí – dlhší zoznam ide do okna nad tlačidlom.
- Nápoveda (22. 12.): názov tučne, pod ním najviac 3–4 krátke kroky, klávesy ako štítky; žiadna tabuľka prehliadača.
- Čísla na ploche (presahy, sklony strechy – 22. 12. používateľ: „menej nápadne a decentne“): 11 px, sivé, bez pozadia, pozdĺž hrany ako kóta; rozsvietia sa až pod kurzorom.
- Dolná lišta 1220 × 52 „Tri slová“ (23. 12. vybral používateľ): Výber · Stavba · Kresba · Úpravy | nástroje | rýchle voľby | pomôcky a pohľad. Rýchle voľby = najviac 5 bežných druhov ako ikony (vyberá si ich hviezdičkou), rozmer a poloha; Ctrl + koliesko = ďalší rozmer, Shift + koliesko = ďalšia poloha. Prichytenie, orto, uhol a mriežka sú vo vyskakovacej lište nad jednou ikonou. Stráži `lista.test.mjs`.
- Rýchle voľby = prierezy (24. 12. používateľ: „hlavná ikona nech ostane v tvare 3D ako veniec či nosník.. ale pri rýchlom výbere chcem vidieť prierezy“): nástroj v lište je teleso, druhy vedľa neho sú rez – tvar profilu, rozmer v pomere, materiál farbou (`ikonyTelesa.js`, `ikonyStavby.js`).
- Vybratá stena, strop a základ si nechajú farbu svojho materiálu, len sú plnšie (24. 12. používateľ: „keď označím stenu, tak už nevidím, že by bola oranžová“).
- 3D je bez tieňov (24. 12. používateľ: „tieto fľaky v 3D ma hnevajú.. nechcem to“). Tvar ukáže rozdielny odtieň plôch podľa smeru a hrana kusa; na rovnej ploche nesmie byť žiadny pás ani fľak. Stráži `volne-kreslenie.test.mjs`.
- **Značky, čísla a popisy nemajú podfarbenie** – ani biele na papieri, ani tmavé na ploche (23. 12. používateľ: „zakrýva to veľkú časť strechy“, „nedávajme ich tam“). Čitateľnosť rieši miesto: číslo stojí vedľa svojej značky, popisy sa značkám aj sebe vyhnú (`model/ramy.js`), text cez text je chyba. Stav spoja je tenký krúžok okolo značky: červený = nesedí alebo chýba, biely = vybratá.
- **Okno s krížikom:** nadpis stojí a posúva sa len obsah pod ním, takže posuvník ani text nikdy nie je pod krížikom (23. 12. používateľ: „X je v posuníku… to je chyba“). Krížik je v každom okne na tom istom mieste. Stráži `okna.test.mjs` (všetky okná, vysoká aj nízka obrazovka).
- **Čísla v 3D** sú otočené k pohľadu, na obrazovke vždy rovnako veľké (20 px), pozdĺž svojej čiary a nad ňou, s tmavým obrysom písmen – nie s podfarbením (23. 12. používateľ: „tie čísla v 3D by si mohol urobiť čitateľnejším“). Kde sa číslo nezmestí, tam sa zmenší a potom zmizne. V pôdoryse ležia v rovine ako na výkrese. Stráži `koty3d.test.mjs`.
