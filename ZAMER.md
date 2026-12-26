# Zámer a spôsob myslenia (ako používateľ rozmýšľa – použiť pri každom návrhu)

## Cieľ produktu
- 20. 12. (zásadné): appka sa stavia **nanovo na čistom základe** – stará je odložená. Postupne, spolu, časť po časti. Najprv prihlásenie (najdôležitejšie, samostatné jadro, maximálne bezpečné), potom výber projektov, potom ďalšie. Kód „extrémne čistá logika“, aby nevznikali anomálie; pri každej zmene vedieť, čo ovplyvní.
- 20. 12.: zabezpečenie – meno + heslo, overovacia appka pri prvom prihlásení, appka si pamätá zariadenie; zmena zariadenia = ohlásenie a jeho schválenie. Nastavenia (koliesko) len správca; licencie neskôr.
- „Jednoduchý a čistý softvér, ktorý dokáže spraviť mnoho.“ Málo ovládacích prvkov na obrazovke, veľa schopností pod nimi.
- 20. 12.: usporiadanie obrazovky – vľavo panel s kartami (Podlažia + prvky strechy · Spoje · karta práve používaného nástroja alebo výberu = jeho nastavenia a údaje); dole tri ostrovy: vľavo modelovacie prvky, v strede pomocné (čiara, kóta, meranie, ortho, prichytenie), vpravo vždy zobrazenie. Druh prvku sa vyberá raz (pole Druh). Ikony prvkov: tenký biely okraj, farebné plochy.
- 20. 12.: vodorovné posuvníky nikde – nič sa nesmie posúvať do strán, obsah sa musí zmestiť.
- Ľahko použiteľný pre každého: projektant, montážnik, sklad, aj človek, ktorý nie je programátor. Každý vidí len to, čo potrebuje (Prehliadač vs. Pracovný režim).
- Nikto nemá čas čítať romány: krátke texty, symboly, jeden riadok = jedna vec, detail až na klik.
- Program má robiť prácu za človeka (automatické spoje, kontrola, výpisy), človek len potvrdí alebo opraví.

- 18. 12. (používateľ): z appky má byť časom **jedna komplexná appka na výrobné veci** – plnohodnotný nástroj na kreslenie výrobných a montážnych výkresov, spoje v nej, a jednoduché overenie statiky na prvkoch (kontrola výpočtových programov). 2D a 3D je jeden model: zmena v 2D sa musí ukázať v 3D a naopak, pri každom prvku. Všetko sa musí dať robiť **presne** (zadať číslo, prichytiť na bod), „musím mať pocit, že robím presne“ – ovládanie ako v 3D CADe (úchopy, predĺženie, posun / kópia o zadanú hodnotu).

- 18. 12.: prepínanie (os / hrana) pri ťahaní = Ctrl + koliesko myši, nie písmeno. Vzhľad stien ako v SketchUp videu: stena priesvitná, spodok (pôdorys steny) farebný. Pri štarte hladiny všetky zapnuté a zapnutý rýchly náhľad 1.

- 19. 12. (dohoda): 2D = ten istý 3D priestor zhora (kamera kolmo nadol, bez otáčania, ten istý panel a nástroje). Krok 1 hotový. Krok 2 hotový (výkres ako priehľadná vrstva nad 2D, pohľad riadi kamera, symboly v mm – pri oddialení sa zmenšia, myš patrí výkresu len nad jeho vecami / s jeho nástrojom); krok 3: tlač z nového 2D, starý pôdorys (dočasne „Výkres“) zrušiť. Starý 2D nástroj Stena v plan2d.js (drwWall) je vypnutý – pri kroku 2 zmazať.

- 19. 12. (opakované!): slovo „Pamir“ nesmie byť v programe nikde viditeľné (popisy, tipy, hlásenia, nastavenia). Pred nasadením: `grep -o '.\{50\}Pamir.\{30\}' vaznik/*.js | grep -v console` musí byť prázdne (okrem kľúča z IFC).

- 19. 12.: pozadie 2D aj 3D = o kúsok tmavšie ako ukážka C (#1A1C1E → #0E0F10). Pri spustení všetky hladiny zapnuté a odomknuté, rýchle náhľady 1/2/3 nezapnuté (nepoužíva ich; nahrádza 12. 12. a 18. 12.). V 2D sa ukazujú len symboly výkresu – 3D symboly spojov (kolieska) nie („symbol navyše“, v starom Výkrese neboli).

- 19. 12. (opakované, „mega chyba“): strešná rovina leží na hornej hrane väzníkov – drevo nikdy nepretŕča cez rovinu. Výber v 2D/3D = celý prvok (V8…), okno zľava celý vnútri, sprava dotyk; vybrané modré, ostatné sa NEstlmia (ako CAD); Esc zruší.

- 19. 12.: cieľ = plnohodnotný 3D modelár prepojený s 2D (ako Allplan). Import sa JEDNORAZOVO premení na prvky appky (rozhodol). Hotové (19. 12.): celá zákazka sa premení na prvky appky (NATIV.md) – potom sa .ifc/.dxf/.json nečítajú; pôvodný tvar stien sa neukladá (používateľ: „pôvodnú stenu zabudni“).

## Ako rozmýšľa (a ako mu navrhovať)
1. **Najprv cieľ, potom riešenie.** Pri každej požiadavke si ujasni: čo má človek na stavbe / v kancelárii dosiahnuť? (napr. „montážnik chytí výpis do ruky a hneď vie: toto je toto a idem na to“). Navrhuj podľa cieľa, nie podľa doslovného znenia.
2. **Pozná limity praxe.** Stavba, materiál, norma, čas ľudí: drevo sa na konci štiepi, uholník sa musí zmestiť na pomúrnicu, klince sa cez plech nastrelia, na stavbe dajú uholníky takmer k sebe. Pri návrhu vždy povedz, aký limit to obmedzuje (fyzika, norma, výroba, montáž, výkon programu) a čo z toho plynie.
3. **Myšlienka, nie pixel.** Často ukáže smer („myšlienka má byť iba dodržaná“) – vystihni princíp, detaily dotiahni sám rozumne.
4. **Prax pred teóriou, ale statika je posvätná.** Vzhľad a pohodlie sa dajú ladiť; správnosť statiky nie – tam radšej konzervatívne, kontrolovateľne, s normou.
5. **Rovnaké veci rovnako.** Rovnaké spoje majú vyzerať a byť osadené rovnako (súmerne, jednotne) – nepravidelnosť pôsobí ako chyba.
6. **Celok, nie jedno miesto.** Keď ukáže jednu chybu, myslí tým všetky podobné miesta. Opravuj systém.
7. **Plynulosť je funkcia.** Sekanie, dvojité načítanie, skákanie panelov = chyba rovnako ako zlý výpočet. Program musí byť ľahký (aj na tablete).
8. **Učiť sa.** Raz povedané sa nemá opakovať – pravidlá sa zapisujú (SPOJE_PRAVIDLA.md, STATIKA_PRAVIDLA.md) a program ich používa.
9. **Kreslí, potom mení.** (24. 12.) Dom sa počas práce mení – strecha sa posunie, valba je zrazu štít. Čo na zmenenom stojí, má ísť za ním samo a hneď to vidno; čo sa nedá, appka povie, nič nestratí potichu a nič si nedomyslí.

- 15. 12. **Jeden princíp pre celý program**: strecha z Pamiru aj nakreslená v programe je ten istý model (prvky, prúty, prierezy, steny s pomúrnicou). Každá nová funkcia musí fungovať na oboch bez výnimiek – nakreslené sa preto prevádza na rovnaký tvar ako import z Pamiru.
- 15. 12. Appka má zvládnuť aj klasický tesársky krov (ateliér – Župný dom, krov ABC zo SCIA): kreslenie tesárskych prvkov a načítanie SAF; ďalší krok je priestorová statika takého krovu.
- 15. 12. Kreslenie ako SCIA, ale bez zadávania rovín (rovina sa odvodí z prvého bodu). Musí pôsobiť presne, „nie ako detská hračka“: kríž namiesto kurzora, značky prichytenia, mm, uhly, súradnice, písanie čísel.
- 18. 12. Nikdy okná prehliadača (prompt / confirm / alert) – „takéto základné tabuľky nie, rob všetko v štýle appky“: zadanie a potvrdenie priamo v riadku / paneli. Často používané veci majú byť po ruke na lište, nie schované v inom okne.
- 15. 12. Nikde žiadny horizontálny posuvník (report, panely, okná) – obsah sa zalomí alebo zmenší; nič nesmie byť orezané ani nalepené na okraj panela; ikony v pásoch vždy na stred.

## Pri návrhoch pre spoje a statiku
- Začni otázkou „čo má tento spoj / výpočet zabezpečiť“ (prenos zdvihu, montovateľnosť, kontrolovateľnosť) a „čo ho obmedzuje“ (rozmery dreva, plechy, prístup náradím, norma, dĺžka skrutky).
- Ponúkni JEDNO odporúčané riešenie + krátko alternatívu, keď existuje skutočný kompromis. Žiadne dlhé zoznamy.
- Automatika s rozumným predvoleným nastavením, ručná zmena vždy možná a rešpektovaná.
- Výsledok musí byť overiteľný: v spojoch kontrola (vytŕčanie, záber, kolízie), v statike rovnováha, ručný prepočet, článok normy.
- UI: jedno tlačidlo pre bežnú vec („Doplniť spoje“, „Osadiť len tieto“), pokročilé schované pod ozubeným kolieskom.


## Plánované (od používateľa 1. 12.)
- Úpravy krovu priamo v programe: predĺžiť / skrátiť / rozrezať pomúrnicu, pridať / odobrať prvky – „nech si to viem kompletne preupraviť“.
  - Rez pomúrnice = dve samostatné pomúrnice; konce sa ťahajú zvlášť, aby vznikol úsek bez pomúrnice (1. 12.). Esc režim nevypína, len odznačí.
  - Pomúrnica: krok 5 mm od najbližšieho líca (Shift 1 mm), prichytenie k lícam iných pomúrnic (L, T; Alt = voľne), šírka 120/145/170/195 a dvojmo vedľa seba, bez rozdielu oproti Pamiru (1. 12.).
  - Zavetrenie (2. 12.): režim ako pri pomúrnici – klik na väzník = začiatok latky, druhý klik = koniec (prichytenie do roviny väzníka a ku koncom latiek, Shift voľne), výber latky, ťahanie konca, profil 30×80/40×100, Delete, ↻ opakovať na ďalšie väzníky. Úpravy = vrstva nad Pamirom (SP.zav).
  - Zavetrenie: latka sa musí dať pribiť na každý väzník (fotka zo stavby) – pri vybranej latke stav v každom väzníku (✓ / medzera / zasahuje), „⇕ dosadnúť“ a automatické dosadnutie po nakreslení.
  - Zavetrenie: 4 typy (modrá spodný pás, červená diagonály, žltá pozdĺžne diagonál, zelená horný pás) – typ sa vyberie pred kreslením (prichytenie len na tie prúty, vodorovné typy držia výšku), dá sa zmeniť pri latke; profil podľa typu v SPP.zav.prof.
- Stuženie (zavetrenie): Pamir ho kreslí zle a v 3D je tam, kde nemá byť – chce ho vedieť opraviť, nakresliť, vymazať, pridať.

- 15. 12. Smer statiky: časom chce strechu (konštrukciu) vytvárať priamo v programe. Zatiaľ sa učíme podľa Pamiru (výsledky, postupy) a čo najviac aj od SCIA, Dlubal a podobných – čím viac sa od nich naučíme, tým lepší program. Zaťaženie cez zaťažovacie panely (roviny strechy) ako v SCII: zaťaženie sa zadáva na panel, na prúty sa rozráta až pri posúdení väzníka.

- 15. 12. Cieľ programu: funkcie, ktoré sú už hotové a len sa používajú – nič sa nestavia od nuly (najväčšia chyba SCIE: všetko si človek musí postaviť sám). Pri práci viac užitočné ako časovo márne. Schválené smery: skupiny prvkov podľa významu (namiesto hladín, hotové z predpôn), inteligentné výbery (podobné, nevyhovujúce, pod panelom, podľa prierezu), knižnica prierezov naplnená z modelu s priradením k prvkom, nastaviť raz – platí všade (2D, 3D, statika, report, výkaz, Sklad).

## Umiestnenia projektov (2. 12.)
- Každý používateľ si na svojom počítači nastaví vlastný priečinok projektov (len čítanie) a priečinok výstupov. Program a servery sú moje, ale k projektom iných ľudí nemám mať prístup – priečinky ostávajú v prehliadači (IndexedDB), na server sa neposielajú.
- Výstupy (výkresy, výpisy) sa budú ukladať zvlášť exportom do priečinka výstupov – zatiaľ len nastavenie.
- Smer appky: dnes väzník + spoje, neskôr kreslenie klasického krovu, väzníkov a drevených konštrukcií.

## Názov a vzhľad (3. 12.)
- Program sa volá **LNholz** – je to môj program, nie Tectum. Vlastný vzhľad: hlboká čierna, tlmená vínová (#8E2A40 / #D47A88), vrstevnice ako pri prihlásení, logo LN (sivé L, vínové N). Žiadny „tectumácky“ vzhľad (zelená, medená, tri lomky). Firemná appka Tectum ostáva po svojom – na nej mi nezáleží.
- (12. 12.) Väzník je samostatná appka – čistý, vyľahčený, len to, na čo slúži. Tectum dal do archívu („toto má byť niečo samostatné“); nič z inej appky nesmie bežať a zaťažovať PC. Prihlásenie a načítavanie má ostať presne ako v pôvodnej appke (vrstevnice, Sign in, Remember me, malé LN) – len bez kolieska nastavení a bez svetla v strede (fľak v karte mu vadil).
- (12. 12.) V rozhraní neuvádzať zdroje údajov („z Pamiru“ a pod.) – len samotné hodnoty.

## Najprv 2D, potom 3D (3. 12.)
- Dnes: Excel + GstarCAD – výkres je 100 % istý, pomalé je kreslenie symbolov a čítanie blokov cez makro. Kolegovia skripty ani makrá nezvládnu.
- Smer: „vymakať 2D“ – pôdorys z DXF priamo v appke (Pôdorys → 2D z DXF), symboly navrhne program, ľudia ich pridajú / odoberú / upravia, počty ako v Exceli, DXF späť do CADu. 3D príde časom (spoje do 3D podľa 2D, náhľad – smie byť aj nepresné, pôdorys musí byť dobre).
- Excel nemá byť zvlášť – jeho výstupy pôjdu do appky. Výstupy Excelu (zo zákaziek): V_Sklad (kovanie / spojovací / doplnky, počet + s rezervou) a V_Montaz (ID, popis spoja SK/HU, ks, spojovací, spájací) → PDF „SM-sklad“ a „Kötőelemek – szerelés“ / „spojovací“. Nový generátor 1_SP_Gen_Pro2026: počty blokov z DWG × hárok Detaily.
- Sklad ≠ detaily (3. 12.): Excel rátal spojovací podľa blokov (detaily), ale do skladu písali vlastné množstvá s rezervou – nikdy sa nerovnali. V appke preto 2 stĺpce: výpočet zo symbolov | do skladu (zadá človek, prázdne = výpočet).
- Nová logika (3. 12. večer): zákazka sa načíta ako doteraz (3D + všetky podklady) a k tomu pôdorys DXF z Pamiru (vždy správny). Spoje sa robia a učia v pôdoryse (Pôdorys → Spoje (DXF) je predvolený), 3D je len pomôcka a bude sa podľa 2D dopĺňať postupne. Priorita: všetko, čo sa robilo v CADe a Exceli, urobiť v appke.
- Statika zatiaľ vypnutá (3. 12.) – `STAT_ON = false` vo vaznik.js; kód ostáva.
- Len pracovný priestor (3. 12.): prepínač Prehliadač zrušený, režim Spoje premenovaný na „3D“.
- Po načítaní strechy sa otvorí 2D (pôdorys), vľavo 2D, vpravo 3D; Tab prepína (3. 12.).
- Report: prvá záložka Spojovací (Sklad s rezervou, Montáž, Sortiment) – počty zo symbolov 2D, ako Excel (V_Sklad, V_Montaz, A1_S…A4_S) (3. 12.).
- Sklad a Montáž v reporte Spojovací vyzerajú ako staré PDF z Excelu (SM-sklad, spojovací / Kötőelemek-szerelés); S rezervou je voľný text (napr. 22Ľ+22P, 2x 1,2m) (3. 12.).
- Sklad a Montáž v reporte Spojovací podľa Excelu 1_SP_Gen (3. 12.): sklad = Kovanie / Spojovací materiál / Doplnky, výpočet sivo, Počet a Poznámky zapíše sklad, Vydané dňa, Vystavil; montáž = Detail | Symbol | Počet | rozpis na 1 symbol (spájacie + ● kovanie).
- Zatiaľ vypnuté (3. 12.): 3D, report Väzník / Výpis / Výstupy / Kontrola a pohľady pôdorysu z modelu – prepínače `V3D_ON`, `REP_ON` (a `STAT_ON`) vo vaznik.js; kód ostáva, true = vrátiť. Automatické detaily z 3D bežia ďalej na skrytej scéne.
- Smer (3. 12. večer): to, čo robil v CADe a Exceli, spraviť jednoduchou appkou – rýchlejšie kreslenie, výpis aj ukladanie; 3D je zatiaľ bokom (veľa práce, málo času). Hlavička: 2D (DXF + pracovná plocha) | Výkres (A3 so symbolmi, legenda, rozpiska, tlač/PDF).
- Priority (3. 12.): 1. ručné kreslenie – DXF sa musí dobre natiahnuť; 2. veľmi pohodlné vkladanie blokov (nie prichytávanie na hocijaké body ako v CADe).
- Načítanie zatiaľ len DXF (3. 12.): `DXF_ONLY = true` vo vaznik.js – Pamir, MXF, PDF sa nečítajú, model sa nestavia; hlavička z názvu priečinka, m² pôdorys z obrysu osí kusov v DXF (25ZK046: 214,9 vs 219,1 z Pamiru).

- (4. 12.) Chce jednu spoločnú dohodu názvov prvkov (predpony GL, K, N, NK, OF, P, PN, S, T, V, W, PM, SM, HK, UK, PK, O, PP) platnú pre všetky jeho appky – rovnaká tabuľka ako v appke dodacích listov (píla / výroba / názov / HU, zoznam OSB-BSH-KVH).

- (4. 12.) Hranica práce: statik dáva exaktné technické výstupy (čo a koľko presne ide – prvky, spoje, pomúrnica, stuženie, porezový plán), nie výdajku/sklad/ceny; výstupy majú byť také, aby ich výroba a sklad použili bez pátrania vo výkresoch. Rozdelenie prvkov (píla / výroba / voľné rezivo) podľa tabuľky Skratiek, výnimky voliteľné na zákazke.

- (8. 12.) Sklad: inventúru sledovať nechce („ťažko sledovať nejakú inventúru“) – chce len, aby výpisy obsahovali to, čo sklad naozaj vedie. Zoznam skladu (.xls z účtovníctva) sa načíta raz v Tectum → Sklad → Materiál; výpis do skladu potom ukáže kartu a názov zo skladu alebo „sklad nevedie“. Množstvá a ceny sa neprenášajú.

- (11. 12.) Hlavný podklad zákazky = export Pamiru v jednom priečinku: <ZK>.ifc (3D presne ako v Pamire), <ZK>*.dxf (pôdorys aj so zavetrením), <ZK>.json. Keď je .ifc, .pmr / MXF / výrobné PDF sa nečítajú; starý postup ostáva len pre zákazky bez .ifc.

- (11. 12.) Zavetrenie v pôdoryse 2D je vo vlastnej hladine „Zavetrenie“ – pri každom načítaní zákazky vypnutá, zapína sa v Hladinách.

- (11. 12.) Pomúrnica: v IFC nie je. O tom, či na stene je a akú má šírku, rozhoduje pás v pôdoryse DXF, výška je z JSON. Pri načítaní sa porovná dĺžka aj kubatúra: JSON ↔ výkres ↔ 3D (do 5 - (11. 12.) Pomúrnica: v IFC nie je. O tom, či na stene je a akú má šírku, rozhoduje pás v pôdoryse DXF, výška je z JSON. Pri načítaní sa porovná dĺžka aj kubatúra: JSON ↔ výkres ↔ 3D (do 5 percent). Výsledok je v Podkladoch.
- (11. 12.) Načítavajú sa už len 3 podklady (.ifc, .dxf, .json). Bez .ifc zákazka neotvorí a program napíše, čo chýba. Nastavený vlastný priečinok projektov má vždy prednosť; keď chýba povolenie, program o neho požiada a nepadá na server.
- 19. 12. 2026: archív zmazaný so súhlasom („staré môžeš zmazať“) – staré veci sú len v histórii gitu. Predtým 11. 12.: staré veci nemajú ovplyvňovať program – odložiť do archívu a vracať len na jeho pokyn.
- 11. 12. 2026 (nastavenia): oddeliť definíciu (predpona, názov, HU – upraviteľné) od voľby (predpona + názov len na čítanie, pri tom len Áno/Nie na pílu); voľba musí byť čitateľná na prvý pohľad.
- 11. 12. 2026: Píla a výroba má dve časti – Vždy (pevné pre každú zákazku) a Podľa projektu (predvolené, v zákazke sa dá zmeniť); Prvky na samostatnej karte.
- 11. 12. 2026 (zásada UI): „čo najprehľadnejšie, bez zbytočností, vždy len pointa“ – žiadne vysvetľujúce texty, podnadpisy ani pätičky; voľby jedným slovom (farba = stav).
- Nastavenia → Rezivo → Píla a výroba: Montáž (voľba Píla/Výroba podľa projektu) hore, Výroba (vždy píla aj výroba, bez voľby) dole; presun šípkou.
- Nastavenia → Rezivo: poradie ťahaním; skupina = bublina bez nadpisu (jemne oddelená karta), vytvorí sa „+ skupina“, prvky sa do nej natiahnu.
- 12. 12. 2026: tabuľka Rezivo v nastaveniach = firemné štandardné pomenovania prvkov (každý z výkresu hneď vie, čo prvok je). Píla = prvok sa len oreže; Výroba = ďalšie opracovanie / lis so styčníkovými plechmi. V Pamire sa prvky budú pomenúvať podľa toho, či idú na pílu – prejaví sa to v .BVX (súbor pre pílu).
- Report Rezivo (vedľa Spojovacieho): všetky prvky strechy z .json, rozdelené podľa tabuľky – Na pílu / Nejde na pílu / Pomenovanie nie je v tabuľke; riadok = predpona.
- .BVX sa načíta pri zákazke (nepovinný 4. podklad) len na kontrolu: či prvky, ktoré naozaj išli na pílu, sedia s tabuľkou (stĺpec BVX v Rezive).
- 12. 12. 2026: zloženie symbolu (aký spojovací materiál a koľko na 1 symbol) sa nastavuje v Nastavenia → Spoje (variant 1); je to firemný štandard, platí hneď pre všetky zákazky. Report v rohu = len náhľad a tlač.
- 12. 12. 2026: Nastavenia → Sklad (Spoje · Styčníkové plechy · Rezivo). Spoje: všetky prostriedky, pri každom „Sklad“ (predvolene podľa inventúry); pri symboloch sa ponúka len to, čo je na sklade. Plechy: stály sklad priamo v appke (katalóg prenesený z hárku „Tectum plechy“, Excel sa už nenačítava, nastavuje sa tu), Sklad = kupujeme na firmu; plech v projekte mimo sortimentu = chyba na opravu. Rezivo: vlastná skladová zásoba (rezivo, trieda, označenie, dĺžka, kusy), odpis k projektu. Sklad bude neskôr v Odoo cez API.
- Report Plechy: styčníkové plechy zákazky (.json CONNECTORS_TABLE: GAUGE + MATERIAL_NAME) proti katalógu; mimo sortimentu = červene, treba opraviť.
- 12. 12. 2026 – nová kostra appky: karty ako hárky v Exceli: Zákazky (výber/prepínanie) | ✓ podklady (len ikona) | Kontrola (najprv – až potom spoje) | Spoje (2D / 3D / Výkres; panel symbolov s popisom alebo len symboly) | Protokoly (zatiaľ neaktívne) | Tlač (zoznam dokumentov vľavo, náhľad vpravo). Bez zvolenej zákazky je rozhranie vidieť, karty sú prázdne. Neskôr sa appka presunie do Odoo (vlastná aplikácia).
- 12. 12.: appka = len výber zákazky a modelový priestor (2D/3D). Všetko ostatné (Spoje, Sklad, Protokoly, Tlač) je v hlavičke a otvára sa ako tabuľa nad modelom, nie ako zvlášť strana. Kontrola patrí k ikone ✓ podkladov. Spoje = jedno miesto s prehľadom o všetkom (bilancia materiálu, symboly, zloženie) – nie štandardné nastavenia. Protokoly = len nastavenia, nie PDF.
- 12. 12.: neštandardné detaily (strmene, svorníky…) sú vždy špecifické pre projekt – vytvárajú sa za behu: položím bloky, Esc, hneď zadám zloženie; číslo je dôležitý identifikátor (nič ho nesmie zakrývať). Ľavá lišta má byť bez posúvania.
- (12. 12.) Spoje: žiadne hádanie a žiadne pravidlá typu „do 200 mm už niečo je, tak nič“. Každý symbol stojí na konkrétnom mieste spoja (ktorý prvok, na ktorom, koniec / stred), má pevnú polohu a dôvod (pravidlo). „Už tam je“ = to isté miesto, nie vzdialenosť. Symboly dávajú bodom strechy význam. Osádza sa v 2D; 3D sa skladá z 2D symbolov a musí sedieť.

- 13. 12.: Pamir kreslí všetko ako steny (aj stĺpy pod nosníkmi, komín) a stenu delí pri inej výške (terasa) – v kresbe má byť stena taká, ako je v skutočnosti; opravovať opatrne, nič nevymýšľať. Používa sa len zo 4 podkladov (IFC, JSON, pôdorys DXF, BVX); iný podklad len po dohode.
- 13. 12.: všetky okná, panely a lišty majú jedno sklo (tmavé, rozmazané, menej priehľadné – premenné --glass-* vo ws.css); nové okno dostane to isté, nie vlastnú farbu. Prepínač 2D / 3D ako zaoblený prepínač s posuvným výberom.
- 13. 12.: okno samé priehľadnejšie sklo (--glass-bg .72), ale kde je popis (tabuľky, bloky, riadky, malé okná s textom) menej priehľadné (--glass-txt .88).
- 13. 12.: horná lišta – vľavo logo (klik = menu s odhlásením), číslo zákazky bez šípky, bodka stavu (podklady a kontrola), 2D/3D; v strede Spoje · Sklad · Protokoly ako záložky s bordovou čiarou, čiarka, bordové Tlač; vpravo m² a ikony bez rámikov.
- 13. 12.: Tlač v lište = len ikonka (hárok so šípkou: hárok sivý, šípka bordová) v strede širšieho obdĺžnika so slabučkým sivým podfarbením – nič výrazné.
- 13. 12.: plocha v hlavičke (návrh 18): „257 | 238 m²“ = v sklone | v pôdoryse, celé čísla, význam pri prejdení myšou; odstup od ikon rovnaký ako medzi ikonami.
- 13. 12.: zaťaženia a iné údaje zákazky (plocha, sklon, väzníky, pomúrnica…) sú v Nastavenia → Údaje strechy, nie ako ikonka v dolnej lište.
- 13. 12.: steny a väzníky majú byť objekty prepojené medzi 2D a 3D (klik = údaje, spoj vie, kam patrí) – základ, aby sa nad nimi dali ľahko stavať ďalšie systémy spojov. Úpravy stien a väzníkov zatiaľ nie (zdroj je Pamir).
- 13. 12.: pôdorys (2D) – vybraný štýl 2B: tlmené tmavé steny (#1B1E23, prievlak #141619), bordová pomúrnica (#34191F, lem #9C3D50), krov utlmený teak #2E2721 (os čiarkovaná), popisy #574D43, obrys strechy #33373D, nárožia #1E2023 – krov viditeľný, ale neruší; steny #15171B s priesvitnosťou 50 % (prievlak #101215, obrys #22262C), pomúrnica #2A161B s lemom #6E2C3A, priesvitnosť 10 % – menej výrazné; symboly s tmavým lemom a vždy v mierke; obrys strechy a nárožia ostávajú pôvodné (dvojbodkočiarka). Súhrn ≡ ukazuje aj prvky strechy, klik ich označí.
- 13. 12.: v appke (texty, tabuľky, hlásenia) sa nikde nespomína Pamir ani iný softvér – len „export strechy“, „pôvodná“ a pod.
- 13. 12.: všetko v lištách (hlavička, spodné nástroje 2D/3D, knižnica) na jednej osi – zarovnanie overovať meraním nakreslených pixelov, nie rámčekov. Súhrn ≡ má pevné výšky častí podľa obvyklého obsahu (Materiál 35 %, Bloky 20 %, Prvky strechy 45 %).
- 13. 12.: nikde posúvanie do šírky; zvislé posúvače tenké, bez šípok.
- 13. 12.: okno zloženia bloku (Spoje) – moderné sklo, skupiny ako nadpisy, rovnaký prostriedok v jednom riadku (polohy sa rozbalia), bez tabuľkových rámikov; pri posúvaní zoznamu nezmizne.
- 13. 12.: klik na spoj v okne Spoje otvorí LIST spoja (ako nový hárok v Exceli, záložky dole): hore popis, pod tým spojovací materiál, pod tým veľmi detailné pravidlá ukladania v 2D. Automatický spoj sa ladí po jednom spoji (začíname D02), nie všeobecnými pravidlami.
- 13. 12.: Detail spoja v ľavej časti Spoje – hore popis, pod ním priradenie spojovacieho, pod tým nastavenia na kartách (Kde ho kladie A, Poloha symbolu). Pri otvorenom detaile je „Do skladu“ stiahnuté na kraj (úzky pás, klik ho rozbalí).
- 13. 12.: Nastavenia spoja majú byť všeobecné pravidlá pre všetky bloky, nie situácie pre jeden spoj. Prvá karta = Kríženie (ktorý prvok s ktorým). Karty pridávať po jednej.
- 13. 12.: Detail spoja: pod obrázkom a popisom hneď lišta kariet – 1. Spojovací (priradenie), 2. Kríženie (pravidlá zoskupené podľa prvku, s ktorým sa kríži; to isté pravidlo nejde dvakrát).
- 13. 12.: Nasadzovať raz na konci – najprv spraviť všetky zmeny (aj z viacerých správ), potom jeden commit a push; GitHub Pages zverejňuje pomaly.
- 13. 12.: Opravy, z ktorých sa dá spraviť pravidlo, najprv NAVRHNÚŤ (čo by pravidlo robilo, kde bude nastavenie) – používateľ prijme alebo upraví, až potom spraviť a nasadiť.
- 14. 12.: Žiadne pravidlá určené programom „za neho“ – každé pravidlo (aj definícia, napr. čo je koncová podpora, tolerancie, odstupy) musí byť viditeľné a nastaviteľné v jeho pravidlách (karty spoja / Špeciálne). Skryté čísla v kóde nahradiť nastavením.
- 14. 12.: Existujúce pravidlá a ich význam nikdy nemeniť bez súhlasu – najprv vysvetliť a navrhnúť, zmeniť až po „áno“.

- 14. 12.: Načítanie zákazky môže trvať dlhšie – 3D sa postaví ešte počas načítania (krok „Príprava 3D“), 2D sa otvorí až potom; prepnutie do 3D má byť hneď. Pri každom prepnutí do 3D sú označenia detailov (symboly nad spojmi) vypnuté, zapnú sa tlačidlom.
- 14. 12.: Načítavanie má byť plynulé – čiara bez skokov a zastavení (dĺžka krokov podľa posledného načítania, animácia beží aj počas ťažkých výpočtov). Platí pre každé načítavanie v programe.
- 14. 12.: 3D vzhľad – jedno pozadie (grafit #1B1D21, bez výberu), len Plné a Priesvitné (Kontrola zrušená), bez tieňov. Plné = reálne a príjemné: smrekové drevo, každý väzník nepatrne iný odtieň, tmavšia pomúrnica, pokojné murivo, zavetrenie v tlmených farbách druhu. Priesvitné = prehľad o spojovacom: krov ako tmavosivý tieň s jemnými obrysmi, kovanie plné a výrazné. Prepínač 2D / 3D reaguje už pri stlačení myši.
- 14. 12. (prepísané): 3D Plné = svetlé štúdio (jemný sivý prechod), čisté smrekové drevo s veľmi jemnou kresbou, hladká svetlá omietka, BEZ základovej dosky (používateľ ju nechce), zavetrenie farebné podľa druhu, stlmené (pastelové, bez kresby dreva); plné farby v režime zavetrenia, jemný opar. Priesvitné = tmavé pozadie, krov plný v tmavej bridlicovej, spojovací materiál vždy navrchu. Používateľovi vadili výrazné textúry a chaos – menej je viac.
- 14. 12.: 3D Plné – drevo ako hobľovaný smrek (jemné rovné vlákna, nie vlnovky – „tapeta“ sa nepáčila), teplé svetlo / studené odvrátené strany. Stmavnutie kútov (AO) skúšané a ZRUŠENÉ – po zastavení kamery naskočilo, robilo škvrny a čierny fľak. Otáčanie nesmie sekať. Krokvy a iné neväzníkové prvky (jeden prút bez plechov) zelenkavé ako impregnované (variant E), pomúrnica tmavohnedá. Steny z pórobetónových tvárníc 600 × 250, stĺpy (pôdorys ≤ 600 × 600) a nosníky (stena so zvýšeným spodkom) z pohľadového betónu.
- 14. 12.: Zobrazenie „Priesvitné“ premenované na „Spojovací“ (nebolo priesvitné). Krov, pomúrnica, steny plné v pokojnej sivej (svetlá/tmavá podľa pozadia, nie biela – oči), steny viditeľné kvôli kotvám, kovanie vo farbe svojho detailu (ako symbol) a vždy navrchu. Pozadie sa vyberá rovnako pre Plné aj Spojovací.
- 14. 12. Tri časti appky (prepínač hore): 2D = pôdorys, spoje a všeobecný pracovný priestor; 3D = náhľad strechy a spoje; väzník = kompletne časť pre statiku – „ako keby som si do appky implementoval SCIU“ (vlastný modelový priestor: analytický model bez dreva a textúr, neskôr zaťaženie, výpočet, výsledky, správa).
- 14. 12.: Panel vlastností (statika) – žiadne dlhé vysvetľujúce poznámky v paneli („takéto popisy prosím nie“); vysvetlenie najviac ako tooltip. Voľby, ktoré sa nezmestia do riadka, dať ako zoznam pod seba (nie orezaný prepínač). Uzol bez podpery = len tlačidlo „Pridať podperu“, nastavenia posunov až po pridaní. Pri koncepte UI stačia všeobecné/orientačné hodnoty.
- 14. 12.: Žiadne vysvetľujúce nápisy a podtituly typu „statický výpočet – … PREDBEŽNÉ, kým ho neoverí statik“ v oknách; ak treba, len krátka značka OVERIŤ pri hodnote. Okná (tabule) ako Spoje v 2D: v strede, podľa obsahu, priesvitné; plné len karty pod textom.
- 14. 12.: Okná / tabule majú PEVNÚ veľkosť – pri prepínaní záložiek sa nesmú rozťahovať ani zmenšovať (Nastavenia 1180 × 900 px, obsah sa posúva vnútri). Štandard pre nové okná.
- (14. 12.) Spodná lišta šetrí miesto: akcie ako ikonky s popisom v bubline (napr. Podpery podľa pravidiel).
- 16. 12. (rezivo a výroba): uvažuje rezivom 5 m, kus max. 4970 (dodávka ±5 mm, pílenie); styky dáva po 0,5 m (470, 970…) tam, kde kus pri preprave nie je bez opory; radšej nechá rezervu a zarežú na stavbe (nárožná krokva +250–350), než by kus vyšiel kratší. Dva kusy nesmú byť nikdy cez seba – model = výrobný výkres.

- 19. 12. rozloženie: úplne vľavo úzka lišta s výberom (Hladiny · Prvky strechy · Spoje), vedľa nej možnosti; vpravo Materiál a Bloky (do polovice) a pod nimi zobrazenie ako v SCIA; dole nástroje 3D vľavo a 2D vpravo. Automatické spoje a hladiny DXF dostanú miesto neskôr.

- 20. 12.: veľmi citlivý na súmernosť a zarovnanie (ikony na stred, rovnaké okraje). Nový štýl očakáva hneď aj na všetkom súvisiacom – nemusí to vymenúvať. Svieti len to, čo je zapnuté; sivé podfarbenia nechce. Vyskakovacie okná sa majú zatvárať klikom mimo.
- 20. 12.: 2D a 3D bez rozdielov – ľavý panel (prvky, hladiny, stavy) aj spodná lišta majú byť v oboch rovnaké; čo je v paneli, nemá byť znova v lište. Stavy hladín pomenované, ľubovoľne veľa (výber + menu).
- 22. 12. KROV – SPOLOČNÝ ZÁKLAD = VÄZBA (súhlas používateľa): zvislý rez krovom na čiare v pôdoryse; väzník aj plná / prázdna väzba klasického krovu sú druhy väzby s rovnakým kreslením (čiara → rad), rovnakým editorom (rez) a typom spoločným pre kusy (25. 12. zmenené: spolu sa menia len kusy s rovnakou značkou, typ je len úložisko a používateľ ho nevidí). Hlavné je kreslenie po väzbách; celá strecha naraz a samostatné prvky len ako pomôcky neskôr. Začína sa väzníkmi, spoje sú druhá úloha (v uzloch väzby).
- 25. 12. ZNAČKA = ČO SA MENÍ SPOLU: „ak mám rovnaké väzníky V4.. tak sa bude meniť len to.. inak to potom nebude pre mňa kontrolovateľné“. Pojem „typ V3“ popri značke V4 ho mýlil – na obrazovke je len značka.
- 22. 12. Strešná rovina je len pomôcka – stačí vidieť tvar, nesmie rušiť. Dôležité sú drevené prvky pod ňou a spoje.
- 22. 12. NIČ SA NESPÁJA SAMO: „strechu si potrebujem vedieť poskladať tak, ako chcem, a chcem vedieť, čo pritom robím“. Väznica = väzba v druhom smere (vlastný typ, stĺpiky, pásiky, rez), nie automatický doplnok. Appka môže výšku navrhnúť pri kreslení alebo ponúknuť tlačidlo (osadiť, dosadnúť), ale hotové prvky sama nepresúva ani nepridáva; čo nesedí, ukáže červeno.
- 22. 12. VÝŠKA ODKVAPU sa meria od vrchu steny (±0,000 často nemá zadanú, má len pôdorys so stenami a popis strechy); zadáva sa pri kreslení strechy. Pri väzníku je najčastejší presah dolným pásom (SP), pri klasickom krove presahuje krokva.
- 22. 12. REZ je samostatný priestor: vojde sa doň len dvojklikom, hore svieti značka väzby, prepnutím na 2D / 3D zmizne; pomôcky pôdorysu (prichytenie, orto, mriežka, podlažia) v ňom nechce vidieť. Časom tam bude kresliť presne a pozerať statiku.
- 22. 12. REZ – ÚPRAVA TVARU: v reze si chce tvarovo upraviť hocičo (pásy, diagonály, pomúrnicu). Panel ukazuje len nastavenia toho, na čo klikne; bez výberu nič navyše. Posúva sa klik – klik (bez držania tlačidla), nitkový kríž všade, kóty držia pevné miesto. Zmena sa hneď prejaví v 2D aj 3D a nesmie nechať anomáliu (strecha si pri zmene pomúrnice alebo pásu drží svoj odkvap).
- 22. 12. Presahy strán strechy nastavuje priamo na ploche (číslo pri strane, ťahanie okraja), nie v paneli. Odkvap pri SP meria od hornej hrany pomúrnice.
- 22. 12. V reze kreslí vo väzníku SP / HP / Diag a každý druh má vlastný štandardný rozmer; čo ide pri väzníku, čaká aj pri väzbách. Pohľad ho nesmie „hodiť“ ďaleko od nakresleného.
- 22. 12. STYK DIAGONÁL: „rezivá vždy idú k sebe, nie sú odsadené“. Uzol je na vnútornej hrane pásu; strmší prút ide celý a uzlom jeho hrana, druhému ide uzlom os a zareže sa po boku prvého (zmerané na výrobnom modeli, 141 zo 160 dvojíc; výnimky sa nastavia šípkami na konci prúta). Horný a dolný koniec pásu sa ťahajú samostatne.
- 22. 12. DO KAŽDEJ POMÚRNICE IDE DIAGONÁLA (len vo veľmi málo prípadoch nie); na výrobnom modeli je uzol nad stredom každej podpory, aj vnútornej. Spodný pás býva rovný, do špica, s rovinou aj oblúkový, horný aj oblúkový. Pri kreslení diagonál prichytávať len na dôležité body.
- 22. 12. PRVKY VALBOVEJ STRECHY na skutočných projektoch (4 zákazky): V = väzníky; valbové V majú vodorovný horný pás nižšie a šikmé pásy cezeň krátko presahujú; N = námetky (polovičný väzník: päta na stene, zvislica pri nosnom väzníku, horný pás za ňu presahuje; malé majú len zvislice, väčšie jednu dvojicu diagonál); PN = nárožné polo-väzníky (menší sklon, šikmo na roh); K / NK = krokvičky k nárožiu. Úkosy (zrezanie dreva pri styku na nárožie, úžľabie) sa majú navrhnúť samy, s možnosťou pridať ich ručne.
- 22. 12. ROHY VALBOVEJ STRECHY – logika rezov (zmerané na výrobných dátach pre pílu a výkresoch): (1) nárožné drevo je nižšie o pokles roviny na svojom boku (45 mm, 35° → 11 mm), nie zrezané zhora; (2) čo končí na nároží (námetok, krokvička, šikmý pás valbového väzníka), má zvislý rez v smere nárožia, obe pásy rovnako; (3) námetok, ktorý končí pri nosnom väzníku, má spodný pás rovný a horný ide za neho (~240 mm); (4) nárožný väzník: spodný pás v rohu strechy dva úkosy do špica, pri nosnom jeden, horný pás ide po ďalší väzník a končí kolmo na svoju os; nárožná krokvička naň nadväzuje v priamke a na hrebeni má rez v smere hrebeňa.
- 22. 12. VALBOVÝ VÄZNÍK: vodorovný pás je nižšie o výšku krokvičky (120 / cos sklonu) a pokles na boku, jeho konce sú zrezané po spodnej hrane šikmých pásov; šikmé idú ponad až k nárožiu.
- 22. 12. DELENIE VÝŠKOU: spodná časť „a“ do prepravnej výšky (Maďarsko 2 700, Slovensko ~3 000 podľa trasy), čiapka „b“ stojí na rezivách 70 × 45 naležato po ~1,1 m, bez styčníkového plechu so spodnou; malá čiapka môže byť bez reziva.
- 22. 12. KUSY PÁSOV: kupuje sa 5 000, rezerva 30 → 4 970; ďalej po 500 (470, 970 …), reže sa len z jedného konca, jeden kus je na mieru. Spodný pás niekedy celý kus v strede (úložný priestor, najväčší moment).
- 22. 12. ATIKA: plochá strecha ~1,15°, krajná zvislica ide cez horný pás do výšky atiky (napr. 1 155 od spodku); po stranách rámy s OSB.
- 22. 12. W a GL: zavetrovací väzník leží naplocho medzi dvomi väzníkmi (955 pri rozostupe 1 000) od steny po hrebeň, pri stene zvislý rám; rebrík GL ide od prvého väzníka ponad štítový, ktorý je preto nižší o výšku rebríka, a nesie presah.
- 22. 12. PANELY ČISTÉ, čísla na ploche drobné a sivé. V 3D otáča ľavé tlačidlo, Ctrl + ľavé ťahanie označuje oknom. Druhy prvkov, ktoré na podlaží nie sú, sú zbalené.
- 22. 12. ZNAČKY: .1 / .2 = ten istý prvok s úkosmi na opačnú stranu (v ľavom a pravom rohu); iný tvar má vlastné číslo; a / b = spodná časť a čiapka.
- 22. 12. ŤAHANIE V REZE: pred očami len jeden bod (kurzor sa pri ťahu skryje, bod je presne pod ním aj po točení kolieskom); chytá sa len na to, čo má pre daný bod zmysel, a popis povie na čo (zvislo, rovný pás, kraj steny, na uložení).
- 22. 12. Nosný väzník nakreslený neskôr ukončí nárožné a námetky na sebe (vidno v náhľade); námetok má horný pás tak ďaleko, kam klikne.
- 23. 12. SPOJE – VLASTNÝ SYSTÉM: „nechcem byť závislý na bodoch… program má byť závislý na mne“. Spoj patrí drevám, ktoré ukáže, nie bodu, ktorý nájde program; appka len ponúka (bledo) a Enter = aj na rovnakých miestach. Spoj musí byť jasne definovaný (značka = jeden obsah), aby ho pochopil každý; výpočty patria na server. Chce vychádzať zo svojho osvedčeného systému zo starej appky, len čo najlepšie vylepšeného.
- 23. 12. DREVODOM je ďalšia celá časť appky (steny, otvory, stropy podľa jeho výkresov a noriem), kreslí sa rovnako ako ostatné.
- 23. 12. VÝKRESY: voľný priestor, kde si z nakresleného poskladá výkres sám (ako v CAD-e, len rozumnejšie); automatické výrobné výkresy zatiaľ nie.
- 23. 12. CHYBY PRI KRESLENÍ má appka zachytiť hneď a po častiach (stavba, drevodom, strecha, väzníky, krov, kresba, kóty): krátka veta s dôvodom, oprava jedným klikom, nič sa neopraví samo.
- 23. 12. RÝCHLOSŤ KRESLENIA: „aby tá rýchlosť ma tam neobmedzovala“ – kreslenie strechy sa meria klikmi a časom na skutočných strechách; čo sa opakuje (rohy, konce, rady), má ísť jedným potvrdením.
- 23. 12. STRECHY: musí sa dať nakresliť hocijaký tvar, rôzne sklony aj výšky odkvapov, aj extrémne prípady. Keď diagnostika nájde problém, rovno ho vyriešiť.
- 23. 12. DREVENÁ STENA AKO SKETCHUP: chce chytať a posúvať jednotlivé kusy, vidieť osové vzdialenosti a pridávať výstuž; v modeli len drevo a dosky (ostatné vrstvy sú zaťaženie). „Mi vyrábame drevo a aj to predávame.“ Miesto na to je pohľad na stenu; v 3D sa stena len kreslí a nastavuje sa okno alebo dvere.
- 23. 12. ŠTÝL STENY: chce si raz nastaviť, z čoho a ako sa stena skladá (roh, styk, orámovanie otvorov), a potom len kresliť – „nech mi to už rovno robí s elementmi, ktoré najčastejšie používam“. Predvolené má byť to, čo je bežné na Slovensku; ostatné spôsoby na výber obrázkom.
- 23. 12. BODKY majú pomáhať, nie rušiť: drobné, výrazné až pod kurzorom.
- 23. 12. JEHO DOKUMENTY O DREVE (normy, knihy) sú na čítanie: z nich sa berú fakty so stranou, dokumenty ostávajú u neho a do repa nejdú.
- 23. 12. VÝKRESY označuje ST01, ST02… – označenie zadáva zvlášť a je predponou názvu. Slovenský okraj je 5 mm dookola.
- 23. 12. ZOZNAMY (spoje): čo vidí v zozname, chce vedieť na modeli vyznačiť a zmazať.
- 23. 12. EDITORY (stena, krov): chce na prvý pohľad vidieť, čo sa dá nastaviť a čo je len údaj – preto údaje vľavo a nastavenia vpravo.
- 23. 12. ZNAČKY A TEXTY nesmú zakrývať drevo ani seba navzájom: pozerá sa na strechu, značka je len doplnok. Radšej menšia alebo vedľa než s podfarbením.
- 23. 12. KRESLENIE BEZ PREKVAPENÍ: to isté miesto má vždy chytiť ten istý bod a pri úprave sa má hýbať to, čo vidno; keď to nejde, program má povedať prečo.
- 24. 12. POMÔCKY: chce vidieť možnosti (záchytné miesta, vzdialenosti) a rozhodnúť sám – „buď to využijem, alebo nie“. Čo je však štandardný detail (námetok orezaný k nárožnému), to má appka spraviť sama a hneď celé: „toto je štandardný detail.. neviem, prečo sa nevytvorila sama“.
- 24. 12. KONTROLA „TELESO V TELESE“ sa mu osvedčila („je mega dobrá“) – červená mu hneď ukáže, kde to nesedí; nič, čo robí appka sama, ju nesmie vyvolať.
- 24. 12. ČÍSLO MÁ BYŤ PRI RUKE VŽDY: pri kreslení, pri začiatku aj na hotovom kuse; navyše len to, čo pri tom treba (dĺžka áno, „+“ na nový kus nie).
- 24. 12. **STAVIA ON, APPKA POMÁHA** (hlavné pravidlo, celé znenie v CLAUDE.md): „appka nemá fungovať tak, že ty mi automaticky postavíš všetko.. postaviť si to musím vedieť ja, ale čo najjednoduchším, najrýchlejším a zároveň čo najkomplexnejším spôsobom“. Chce vlastné detaily (roh steny ako príklad), upravovať hotové a vedieť, ako veci fungujú. Pri každom návrhu sa opýtať: vie si to postaviť, zmeniť a pochopiť sám?
- 24. 12. AUTOMATIKA MU BERIE ČAS, keď sa netrafí: „to automatické mi nedalo dobre tie vzdialenosti a vymazať či upraviť mi to trvalo dlhšie“. Zrýchľovať počtom klikov, poradím čísel a záchytnými miestami.
- 24. 12. UČÍ SA Z VIDEÍ iných (kreslenie väzníka, drevené steny) a posiela ich ako vzor spôsobu, nie na kópiu. Čo sa z nich zobralo, je v DETAILY_STENY.md a RYCHLOST.md.
- 25. 12. NOVÉ PROSTREDIE SKLADÁ ON, PO JEDNEJ VECI: celý hotový návrh obrazovky odmietol („nepáči sa mi to, ale nevadí.. dalo mi to pár nápadov“) a chce začať od úplne prázdneho tmavého priestoru: „postupne ti budem hovoriť, čo kam dáme“. Teda neukazovať naraz celú obrazovku; spraviť jednu vec, ktorú povedal, a počkať na ďalšiu. Na otázku „prečo sa to robí tak“ chce najprv odpoveď, nie hneď zmenu.
- 26. 12. JEDNO MIESTO NA NASTAVENIA: v reporte zrušil pravý panel – výkres sa otvorí vľavo a tam sú aj jeho nastavenia; vpravo má byť len to, čo sa vkladá, slovom, nie ikonou. Zoznam má byť malý, pri mieste, kde klikol, a po výbere zmiznúť. Časti panela chce rozoznať na prvý pohľad.
- 26. 12. TVORBA A ÚDAJE SÚ DVE RÔZNE VECI: dole chce mať poruke to, čím sa kreslí a upravuje, vpravo podrobné údaje prvku „ako keby pre BIM“. Obrázok má niečo povedať (za čo sa prvok drží, aký je veľký, ako ďaleko je sused), nie len zdobiť. Vzhľad vyberá z viacerých hotových ukážok a potom z nich skladá: jednu si vezme celú a z inej jednu vec.
