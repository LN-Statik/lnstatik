# Riadenie práce (denník orchestrácie)

Čo sa osvedčilo pri riadení práce na LNS (ktoré zručnosti, v akom poradí, čo zlyhalo). Dopĺňa sa po každej väčšej úlohe.

## Zručnosti (pluginy) a na čo sú
- `lns-riadenie` – vstupný bod: rozhodne, čo sa robí a ktoré zručnosti použiť, dohliadne na koniec (overenie, zápis, nasadenie).
- `vaznik-spoje-ucenie` – pravidlá a učenie pri spojoch a statike (čítať / zapisovať SPOJE_PRAVIDLA.md, STATIKA_PRAVIDLA.md).
- `vaznik-pravidla-v-aplikacii` – aby program pravidlá naozaj používal (SPP, mapa pravidlo → kód → test).
- `lns-riadenie-ucenie` – učenie riadenia: zapisuje do tohto súboru, čo fungovalo.
- Iné: `frontend-design` (nový vzhľad), `dataviz` (grafy statiky).

## Osvedčené postupy
- Chyba „tu dobre, tu zle“ → najprv číselný rozklad skóre po miestach, potom porovnanie skupín (30. 11.: rohové námetky – chyba bola v partnerovi).
- Viac pripomienok naraz → spraviť, nasadiť, odpovedať po bodoch; nejasné do „Otvorené“ a jedna krátka otázka.
- Vizuálne overenie cez snímky je pomalé a zavádzajúce – číselné kontroly majú prednosť, snímka len na potvrdenie.

- Rozhodnutie pre používateľa (napr. dlhšia skrutka) → najprv ukážka pred/po s číslami (obrázok + záber), až potom rozhodnutie; test na type-kópii musí niesť aj úrovne (ht), inak klame (30. 11.).

## Pracovná disciplína (1. 12., po rozbore s používateľom)
1. Robiť LEN to, čo používateľ povedal. Žiadne nové typy, režimy ani „vylepšenia“ navyše bez jeho súhlasu.
2. Jedna pripomienka = jedna malá zmena → test na celej zákazke → snímka TOHO ISTÉHO miesta, ktoré poslal → nasadiť → krátka správa.
3. Keď používateľ ukáže vzor („takto má byť“), zmena sa robí podľa vzoru, nie podľa vlastnej teórie.
4. Pred „opravené“ porovnať s jeho obrázkom; ak to nevyzerá ako vzor, nie je to opravené.
5. Po každej zmene algoritmu zmerať čas (test/cas3.mjs) a overiť, že sa nič iné nezmenilo.

## Kontrola schopnosti pracovať (1. 12., na žiadosť používateľa)
Čo ma brzdí a návrh:
1. Príliš dlhá konverzácia – staršie detaily sa strácajú zo súhrnov → chyby z nepozornosti. → Novú tému začať v novom okne (pravidlá sú v repe a v zručnosti).
2. Testujem na lokálnej kópii 25WW22 z 29. 11. a s umelými spojmi (B03/D02 všade), nie na jeho aktuálnych spojoch a pravidlách → „u mňa dobre, u neho zle“. → Získať jeho aktuálne spoje (export z Väzníka) a testovať na nich.
3. spui.js má 252 kB v 1 314 riadkoch (79 riadkov nad 400 znakov, najdlhší 1 821) → ťažko sa v ňom presne upravuje, chyby pri vkladaní. → Mechanicky preformátovať (bez zmeny správania, overiť testami pred/po).
4. Výpočet polôh závisí od poradia a od 13 pamätí (VVC, VVS, SEGS, UFA, UPL, SIGC, UWIDE, localStorage…) → rovnaký uzol môže vyjsť inak, chyby sa ťažko hľadajú. → Postupne zjednodušiť na výpočet bez závislosti od poradia.
5. Vizuálne overenie: kamera v testoch sa ťažko mieri na miesto z jeho obrázka. → Skript „snímka podľa označenia väzníka“.
6. Príliš veľa zručností (8) → odporúčané zmazať lns-riadenie, lns-riadenie-ucenie, vaznik-pravidla-v-aplikacii.
7. Práca v noci a v rýchlosti → menšie kroky (pracovná disciplína vyššie).

## Chyby riadenia (nerobiť znova)
- 20. 12.: `classList.add/remove` vyvolá zmenu atribútu aj keď sa nič nemení → MutationObserver na tej istej triede beží dokola (stále prekresľovanie). Vo väzbách na MutationObserver používať `toggle(x, true/false)`. Nový diagnostický test `vaznik-src/test/diagnostika.mjs` púšťať pred nasadením (ZLE 0). V testoch klikať myšou (`p.mouse.click`), nie `element.click()` – inak sa obíde výber oknom a zatváranie okien klikom mimo.
- 19. 12. („vidím, že máš v hlave chaos… sprav si v kódoch poriadok“): po veľkých zmenách sa kód nahromadil (stará cesta importu vedľa novej, 370 kB uzáver, 5 skrytých nedefinovaných mien = pád pri kliknutí). → Po každom väčšom úseku: `tools/kod/kontrola.mjs` (0 chýb), `mrtvy.mjs`, mapa v `STRUKTURA.md`; staré cesty hneď vyhodiť, nie nechávať „pre istotu“. Pri hľadaní čítať len skupinu z mapy.
- 19. 12. (sekanie): pri pohybe myši nikdy nemerať rozloženie stránky (getBoundingClientRect, offsetHeight) – `rectOf` zo `spolocne/rect.js`; výpočty pri pohybe držať v pamäti (kľúč raz na pohyb, strom hrán na zásah lúčom). Grafika má vždy 6 rovín rezu, aby sa pri reze neprekladali programy.
- 13. 12.: „vycentruj“ som riešil len odstup textu od ikon a nepozrel som, či sú samotné ikony rovnaké (jedna mala iný okraj a menšiu kresbu). Pri zarovnaní vždy zmerať všetky prvky radu (getBoundingClientRect) a dorovnať veľkosť aj medzery, až potom ukázať.
- 13. 12. (vzhľad okien a knižnice – 6 kôl za sebou): príčina = (1) pokyn „ako v 3D, len menej priehľadné“ som vykonal podľa vlastného výkladu (tmavé, silne rozmazané) a nie podľa vzoru, ktorý sa mu páčil; (2) robil som viac zmien naraz (zjednotenie skla zmazalo mliečny pás, ktorý chcel nechať); (3) kontroloval som snímky nad čiernym 2D, kde rozmazanie nevidno, a „rovnaké“ len pohľadom; (4) všeobecné pravidlo .ap-sheet prebili konkrétnejšie staré pravidlá (.ap-sheet.ap-spo) – zmena sa na okná vôbec neprejavila a nevšimol som si to; (5) mazal som kód bez hľadania všetkých použití. Postup odteraz: vzor = snímka od používateľa (uložiť a porovnať vedľa seba, nad tým istým podkladom – nad modelom 3D); jedna vizuálna zmena naraz; overiť vypočítaný štýl na každom dotknutom okne (nie len prvom); pred mazaním grep celého súboru; nenasadiť, keď build alebo test hlási chybu.
- 1. 12. – PREČO SME NENAPREDOVALI (rozbor):
  1. Overoval som kontrolou, ktorá nevidela to, čo používateľ: obálky prvkov namiesto skutočného tvaru, pomúrnica ako obdĺžnik namiesto štvoruholníka so šikmým koncom, kolízie cez osovo zarovnané kvádre. Hlásil som „opravené“, hoci v 3D to bolo zle. → Kontrola musí merať TÚ ISTÚ geometriu, ktorá sa kreslí; pri nesúlade s obrázkom používateľa najprv hľadať chybu v kontrole.
  2. Pridával som veci navyše (B05, rozšírené hľadanie) bez merania výkonu a bez kontroly vedľajších účinkov → 4 skrutky v páse, spomalené načítanie (desiatky sekúnd). → Po každej zmene algoritmu zmerať čas (test/cas3.mjs) a porovnať pred/po; nové funkcie len na požiadanie alebo po súhlase.
  3. Testoval som na umelých dátach (D02/B03 všade), nie na skutočných spojoch používateľa a nie v jeho pohľade. → Overiť aj snímkou toho istého miesta, ktoré poslal.
  4. Veľa zmien naraz, rýchlo, neskoro v noci → chyby z nepozornosti (`//` komentár dvakrát zhodil kód). → Menšie kroky, každý overiť a nasadiť zvlášť.
- Riadkový komentár `//` vložený doprostred jednoriadkového kódu zakomentoval zvyšok riadka → server sa nenasadil (1. 12.). Do jednoriadkového kódu len `/* */`; server pred pushom skontrolovať: `cd server && npx esbuild src/index.js --bundle --format=esm --platform=neutral --outfile=/tmp/chk.js` (node --check to nezachytil).
- Opravovať jedno miesto z obrázka bez kontroly celej zákazky.
- Testovať bez vymazania pamäte polôh (spL.vvReset()) – výsledky klamú.

- 18. 12. (popoludnie, „prečo ti ide zrazu takto pomaly a zle to opravovanie?“): opravoval som naslepo na vlastnom zjednodušenom modeli, hádal, ktorý nástroj používateľ použil (rez statiky vs. štvorček kreslenia), a písal „overené“ bez jeho stavu (zaťaženie, úpravy). Výsledok: 10+ kôl na jednu krokvu. Teraz: prečítať `<zákazka>-stav.json` z jeho priečinka (Ctrl+Shift+D), zopakovať presne jeho kroky lokálne, opraviť, overiť snímkou toho istého miesta – až potom písať. Výber „v dosahu“ nikdy nepočítať z vzdialenosti kamery (v reze sú to metre) – vždy v pixeloch.
- 25. 12.: poslal obrázok s ľavým pásom a ja som z neho zobral aj farby, hoci minulou správou ukázal, že vzhľad má byť podľa telefónov. Opatrenie: z obrázka brať len to, na čo ním ukazuje (kde čo je); vzhľad určuje posledné, čo označil za cieľ.

## Stavba strechy z neúplných podkladov (3. 12., 25ZK055 a 25WW22 – používateľ: „takéto primitívne chyby sa nesmú udiať“)
- Žiadny kus z .pmr nesmie zmiznúť len preto, že nie je v MXF. Výroba (MXF, výrobný výkres) robí len väzníky – krokvy a výmeny z reziva (K2, K3, K4, K11, K12, O… v 25WW22) tam nie sú, ale na streche sú. Kus bez páru v MXF ostáva podľa .pmr, ak jeho typ nie je vo výrobnom výkrese. Ak typ vo výrobnom výkrese je, platí počet z výroby (25ZK046 V3: .pmr 12, výroba 10).
- Koniec rámu odhadnutý poslednou možnosťou (fb) sa overí dĺžkou typu: rám musí v pôdoryse merať toľko, koľko je široký jeho typ. Inak sa vyberie roh steny alebo odkvapu, ktorý dĺžke sedí a nie je obsadený rovnakým typom (25ZK055 PN1: koniec skočil do vedľajšieho rohu).
- Keď v 05_Statika nie je .pmr, berie sa návrh z 02_CP a program na to upozorní. Strechu treba aj tak postaviť čo najlepšie, lebo návrh dávame chalanom kvôli číslam.
- Princíp: keď niečo funguje na jednom mieste (nárožia v ostatných rohoch, krokvy K1 a K5–K10), over, či to isté pravidlo nevyrieši aj kus, ktorý zlyhal. Kontrola po každej zmene: počty typov na 25WW22, 25ZK046, 25ZK050, 25ZK055 proti výrobnému výkresu a výkresu krovu.
- Rezivo nikdy nelieta (25ZK048 pergola): kus reziva bez výšky v súbore (alebo s nezmyselnou výškou) sa dosadí na to, čo ho nesie – trám na stĺpy, trám pod krokvy, vzpera medzi stĺp a trám. Kontrola: na testovacích zákazkách nesmie ostať prvok, ktorý sa ničoho nedotýka.
- Tvary podľa typu (VAZNIKY_TYPY.md, archív 54 zákaziek): každá pracovná rovina má jeden sklon (roviny môžu mať rôzne – nikdy nepredpokladať jeden sklon strechy), N a K majú sklon svojej roviny, PN a NK sklon nárožia atan(tg α/√2), rohový N pod 25° má atan(tg α·cos 25°), dolný pás je vodorovný, W leží. Po načítaní to kontroluje `typCheck` (Kontrola, sivo „tvar: …“). Keď sa niečo z toho nesplní, je to prvý signál zle prečítaného kusu.
- Analýza z dát (3. 12., GL 45 × 45 a „rozpon“): tvrdenie odvodené z .pmr sa nesmie overiť tými istými dátami z .pmr. Každé číslo v dokumente treba porovnať s nezávislým zdrojom (TrussList, výrobný výkres, návrh krovu). Pri každom treba napísať, či je overené alebo je OVERIŤ. Pri .pmr treba vypísať všetky polia, ktoré veličinu tvoria (prierez = `depth` × `th`), a pomenovať veličinu tak, ako sa naozaj meria (dĺžka dolného pásu nie je rozpätie).
- Výkres krovu (návrh / Tetőrajz) je pevný zdroj a číta sa PRED .pmr (3. 12., 25ZK048):
  - popisy v pôdoryse dávajú počty a polohy,
  - rez dáva výšky a reťaz podpier (zem → stĺp → trám → krokva → trám na stene),
  - poznámky dávajú prierezy a dĺžky.
  - Každý kus musí sedieť na tom, čo ho podľa výkresu nesie. Výšku z .pmr berieme, len keď sedí s výkresom.
- Program podklady našiel, ale nepoužil (3. 12.: výkres krovu, výkaz materiálu, laser DXF). Pravidlo: každý nájdený podklad sa musí aj prečítať a porovnať. Tvrdiť „kontrolujem všetko“ smiem, len keď je každý podklad v časti „Podklady navzájom“ (PODKLADY.md).
- Pri čítaní výšky z výkresu najprv nájdi, odkiaľ kóta meria. 25ZK048: kóta 387 meria od muriva, nie od uloženia. Bez toho som si vymyslel vrub krokvy 45 mm, ktorý tam nie je.
- 13. 12.: Keď používateľ povie „čiara po pravej strane“, zväčši jeho výrez a nájdi presne tú čiaru – nemeniť susedné prvky (zmazal som omylom podčiarknutie aktívnej záložky).
- 13. 12.: Nový príznak miesta (napr. ax = priesečník osí) overiť na všetkých druhoch miest (ul, vv, kv) – pri vv bolo zlé znamienko a K × NK sa „nestretli“ nikde.
- 14. 12.: Nikdy nemeniť význam pravidla, ktoré používateľ nastavil, bez jeho súhlasu – aj „oprava“ sa najprv navrhne ako voľba. (Zmenil som „koniec na inom = koncová“ bez pýtania.)
- 14. 12.: tmavé sklo (#pg .ap-sheet table) sa prenieslo aj na biely list v Tlači – pri nových tmavých pravidlách vždy vyňať papier (.sht, .spv-sheet) a pozrieť všetky listy Tlače.
- 14. 12.: ten istý data-atribút (data-sgf) v dvoch kartách – handler jednej karty sa navesil aj na polia druhej. Nové atribúty vždy s jedinečnou predponou karty; pred pridaním grep.
- 16. 12.: Pri kreslených väzníkoch najprv porovnať čísla s Pamirom (dump prútov z IFC 26ZK157/166 vedľa nášho dumpu – `nakreslene.mjs` na kópii jeho zákazky) a až potom meniť; snímka toho istého miesta pred „hotové“. Používateľ musel 3× hovoriť „chýbajú orezania“, kým som sa pozrel na jeho dáta.
- 16. 12.: Tvrdil som, že Pamir v IFC kusy nezarezáva (pozrel som len rozsah súradníc). Pravda: rezy v pôdoryse tam sú (vrcholy na prednej a zadnej strane kusu sa líšia). Tvrdenie o cudzích dátach overiť na surových vrcholoch, nie na súhrne.
- 18. 12.: posun v 2D som overil len číslami (súradnice sedeli), ale nepozrel snímku po akcii – podklad pôdorysu (šrafa, strecha) ostal starý a 3D sa neprestavalo. Pri každej akcii, ktorá mení model: snímka 2D aj 3D PO akcii, nielen dáta.
- 18. 12.: 2D a 3D sa pri prepínaní len skrývajú (fast2d / fast3d) – každá zmena modelu musí tieto skratky zrušiť (podpis SP.drw, VZ._3dDirty). Pri novej funkcii, ktorá mení model, skúsiť zmenu v jednom pohľade a pozrieť ostatné (2D, 3D, rez).
- 19. 12.: používateľ musel opakovať „slovo Pamir nechcem vidieť“ – do UI som písal „(Pamir)“ pri novom kóde. Kontrola zostaveného balíka (grep v vaznik/*.js) pred každým nasadením.
- 19. 12.: používateľ opakoval „sieťku do nuly“ – kreslenie malo vlastnú sieť v rovine podlažia (druhá sieť, tlačidlo ju neskrylo). Jedna vec = jeden objekt v scéne; po zmene kontrolovať počet GridHelperov.
- 19. 12.: výber a strešnú rovinu som overoval len „funguje“ (číslo v stave), nie ako to vidí používateľ – výber oknom bral prúty, zvýraznenie celé väzníky; rovina bola pod pásmi. Overovať snímkou presne jeho postup (krok za krokom zo stav.json, jeho mierka) a porovnať, čo je zvýraznené / kde je rovina voči drevu.
- 19. 12.: npm run build kontrolovať cez 'grep -i error' (nie ' error') – esbuild hlási [ERROR] a chybné zostavenie sa inak nevšimne. Strešnú rovinu meriať číslom: pre každý prvok najvyšší bod dreva – rovina (lúč zhora); drevo v modeli nemá raycast (volať Mesh.prototype.raycast).
- 19. 12.: „dlhšie práce a horší program“ – menil som viac vecí naraz a overoval číslom, ktoré nemeralo to, čo vidí používateľ (rovina: zdvih podľa rohov kvádrov, nie podľa vrchu pásov; výber: stlmenie ostatných namiesto zvýraznenia vybraného). Pred zmenou si napísať, ako má výsledok vyzerať jeho očami, a merať presne to (profil drevo/rovina pozdĺž väzníka, snímka jeho pohľadu).
- 21. 12.: nahral som zmenu, hoci jeden test zlyhal (príkaz nahrávania na výsledku testov nezávisel). Odteraz sa nahráva len reťazou podmienenou výsledkom: grep -q 'ZLE 0' na výpise testov && kontrola && git push.
- 21. 12.: dvakrát som vložil poznámku // doprostred riadku a vypol tým zvyšok kódu; kontrola syntaxe to neodhalila (node --check bral súbory ako CommonJS). Oprava: kontrola kontroluje ako ES moduly; poznámky dávať len na koniec riadku alebo na samostatný riadok.
- 21. 12.: poznámku // som tretíkrát vložil skriptom na koniec časti príkazu (vypla zvyšok). Pravidlo: pri úprave skriptom dávať poznámku VŽDY na samostatný riadok nad kód.
- 21. 12.: pri „ako v starej appke“ najprv zmerať starú appku za behu (materiál, poloha), nie čítať kód – kód mal viac režimov a pomúrnicu som najprv dal do steny a potom s kresbou dreva, obe zle.
- 21. 12.: vybratá pomúrnica bola priesvitná – prebral som výber stien (priesvitný) pre všetky prvky a overil len steny. Opatrenie: pravidlá „Výber nemení podstatu prvku“ a „Nový druh prvku = každý stav overiť“ v CLAUDE.md + test nad všetkými druhmi.
- 21. 12.: plné telesá (pomúrnica) vyzerali priehľadne – plochy telies v smere hodín boli otočené dnu (od začiatku); pri priesvitných stenách to nebolo vidno. Opatrenie: test „všetky plochy lícom von“ a snímka zblízka pri každom plnom prvku.
- 21. 12.: štvrtýkrát poznámka doprostred riadku (zmazanie prestalo mazať). Opatrenie: kontrola bod 10 hľadá kód za poznámkou; poznámky vkladať VŽDY na samostatný riadok.
- 21. 12.: Panel som spravil inak než schválenú ukážku (stĺpec „mm“, užšie hodnoty, iné popisy). Poučenie: kód presne podľa ukážky, potom snímka vedľa ukážky + test zarovnania (DIZAJN.md).
- 21. 12. (znova): pred stavbou podľa ukážky prejsť ukážku bod po bode (riadok, hlavička, popisy, ikony) a porovnať snímku s ňou – nie len „podobne“.
- 23. 12.: pri zlučovaní piatich vetiev ostal v kóde názov, ktorý nikto nevytvoril (kontrola syntaxe ho nevidí). Opatrenie: `tools/mena.mjs` (nedefinované a nepoužité mená) pred každým uložením spojenia.
- 23. 12.: hotové výsledky v pamäti držali odkaz na body modelu – po posune a kroku späť mohol byť tvar zlý. Opatrenie: skúšobňa spoločné výsledky zmrazí a každý, kto ich mení, spadne v teste.
- 23. 12.: celý test appky bežal nad súbormi, ktoré som práve menil. Opatrenie: dlhé testy len v oddelenej kópii (vlastný worktree).
- 23. 12.: zmena skladania scény (model3d.js) pokazila 3D obrázok na výkrese, lebo som pustil len test drevodomu. Opatrenie: po zmene spoločného súboru najprv `node tools/vplyv.mjs`, potom testy všetkých častí, ktoré ho používajú.
- 23. 12.: pády nájde náhodné klikanie, ale nesprávne výsledky až skúšky „to isté inak“: rýchlo = pomaly = 3D (`rychle.test.mjs`) a hromadné kreslenie vymyslených domov cez ponuky (`ponuky.test.mjs`, `spoje.test.mjs`). Nový nástroj pridať do všetkých troch.
- 23. 12.: výkres dostal vlastné kreslenie bez pomôcok, úprav a chytania na rozkreslené body – používateľ ich musel pýtať štyrikrát. Opatrenie: spoločný základ (`vodiace.js`, `premena.js`) pre plochu aj výkres a pravidlo „Výkres = plocha“.
- 23. 12.: námetky mali divný tvar, lebo nový kus potichu prevzal ručne upravený tvar zo starších pokusov. Opatrenie: typ s vlastným tvarom sa novým kusom nepredvolí, keď ho nič v projekte nepoužíva; tvar sa dá vrátiť tlačidlom.
- 23. 12.: bodky som overil na stenách, nie na všetkých druhoch prvkov (väzník, drevená stena, strecha). Opatrenie: `body.test.mjs` meria každý druh v 2D aj 3D.
- 23. 12.: test appky a jadra sa púšťa z priečinka `api` – inak nenájde nastavenie skúšobnej databázy.
- 23. 12.: úpravu kusov steny som postavil v 3D aj v pohľade na stenu a používateľ ju v 3D nechcel (zahodená časť dňa). Opatrenie: nový spôsob ovládania najprv jednou snímkou a vetou „kde to chceš mať“, až potom stavať celý.
- 23. 12.: úchopy koncov väzníka som overil, či ležia na dreve, ale nie, či sa po ťahu drevo naozaj zmení – ťahal sa skrytý koniec čiary. Opatrenie: test prejde každým úchopom celú dráhu a meria to, čo vidno (`kreslenie-krovu.test.mjs`).
- 23. 12.: biele podfarbenie som odstránil na výkrese a to isté tmavé na ploche si musel používateľ pýtať zvlášť. Opatrenie: keď niečo odmietne na jednom mieste, hneď prejsť všetky miesta, kde to je.
- 23. 12.: duté konce reziva v rohu valby neodhalil žiadny test, lebo merali len obrysy. Opatrenie: každé teleso sa kontroluje ako uzavreté (`kontrola-telies.mjs`) v testoch aj po každom kroku diagnostiky.
- 23. 12.: chybný tvar námetkov v jeho projekte som poznal, ale appka ho nehlásila a používateľ sa naň musel pýtať druhýkrát. Opatrenie: čo nájdem v jeho projekte, tomu hneď pridať nález do kontroly s opravou a povedať mu to.
- 23. 12.: posuvník cez krížik sa v testoch nedal vidieť, lebo skúšobný prehliadač posuvníky nekreslí. Opatrenie: test ich ráta z rozmerov (`okna.test.mjs`).
- 23. 12.: pätku zdvihnutého pásu som v tvare nechal ako krátky kúsok reziva, lebo výpočet bol „správny“ – používateľ to hneď videl. Opatrenie: každý kus kratší ako 500 mm v navrhnutom tvare je podozrivý a má mať dôvod z výrobných súborov.
- 23. 12.: zárez pod valbou, úkosy a krajnú diagonálu mal používateľ na každom svojom výkrese, a predsa ich musel pýtať. Opatrenie: pred tvarom väzníka najprv spočítať, ako to vyzerá v jeho výrobných súboroch (počet uzlov, hĺbky, konce), až potom kresliť vlastné riešenie.
- 23. 12.: test appky ostal pozadu za novou lištou a úrovňami (28 nezhôd naraz). Opatrenie: po zmene ovládania pustiť `appka.test.mjs` v ten istý deň, nie až pred nahraním.
- 23. 12.: obrázok od používateľa som si najprv vyložil nesprávne (vybratá vzpera, nie stena). Opatrenie: pri obrázku najprv pomenovať, čo je na ňom farebné a kde, až potom hľadať príčinu.
- 23. 12.: obmedzenie „čiapka musí mať miesto na oba pásy“ vyzeralo rozumne a testy prešli, ale na skutočných väzníkoch by pokazilo 27 kusov – malý zvyšok sa v praxi nechá bez čiapky. Opatrenie: každú zmenu tvaru väzníka pustiť aj na skutočné strechy a porovnať počet zhodných kusov pred a po.
- 24. 12.: bohatý vzhľad 3D som pozrel len z diaľky a na rýchlom počítači – na jeho projekte bolo vidno pásy tieňov a prvky sa ukázali neskoro. Opatrenie: každú zmenu vzhľadu pozrieť aj zblízka na veľkej rovnej ploche a zmerať čas otvorenia skutočného projektu pred nahraním a po ňom.
- 24. 12.: nový nástroj (doska, voľný základ, nosník) prešiel testami, lebo som ho skúšal len jednou cestou. Opatrenie: pri každom prvku prejsť začiatok na všetkom, na čom môže ležať, kreslenie po osi aj po kraji, a úpravu hotového (pridať, posunúť, zmazať bod) v 2D aj 3D.
- 24. 12.: strešné okno stratilo bod na posúvanie a test bodov to nevidel, lebo skúšobné okno malo údaj, ktorý skutočné nemá. Opatrenie: skúšobný prvok má presne tie údaje, ktoré mu dá nástroj; chyba v konzole prehliadača teraz ukáže aj miesto, odkiaľ prišla.
- 24. 12.: úpravu strechy po nakreslení krovu som neskúšal vôbec, hoci ju robí každý deň. Opatrenie: pri každej novej veci skúsiť aj postup „nakreslím a potom zmením to, na čom to stojí“ – stena, strecha, podlažie.
- 24. 12.: do 3D som pridal tiene, hoci v `ZAMER.md` je od 14. 12. „bez tieňov“ – používateľ ich musel odmietnuť dvakrát. Opatrenie: pred novým vzhľadom najprv vyhľadať v `ZAMER.md` a `DIZAJN.md`, či o tom už nerozhodol.
- 24. 12.: „Rovnomerne rozmiestniť“ som spravil tak, že prvky presunie samo; chcel len vidieť, kde by boli. Opatrenie: pri pomôcke na rozmiestnenie najprv ukázať miesta, zmenu nechať na ňom.
- 24. 12.: číslo „od rohu“ som skúšal na dome bez pomocných čiar a s okrajom v línii stien – na jeho projekte ukázalo 499 986 mm. Opatrenie: každé meranie skúsiť aj na jeho projekte s pomocnými čiarami a s presahom strechy.
- 24. 12.: bledé ponuky krovu odmietol 23. 12. (celý rad) aj 24. 12. (valbové konce) – prvý raz som zrušil len tú, na ktorú ukázal. Opatrenie: keď odmietne jeden prípad automatiky, prejsť a navrhnúť na zrušenie všetky rovnakého druhu naraz.
- 24. 12.: skúška 3D klikala na miesto vo výške steny, hoci človek ukazuje na strechu – test prešiel, no v appke by sa bod chytil inde. Opatrenie: v 3D skúšať kliky na to, čo na tom mieste naozaj vidno.
- 26. 12.: pravému okraju a prepínaču 3D · 2D · Report som pri prenose do ostrej appky pridal podklad, ktorý na schválenej ukážke nebol, a nepovedal to – používateľ to hneď videl. Opatrenie: po prenose porovnať snímku s ukážkou bod po bode a odchýlku povedať pred nahraním; stráži `rozlozenie.test.mjs`.
- 26. 12.: spodná lišta v reporte mala šesť sivých ikon, ktoré tam pred novým rozložením boli alebo ich čakal. Opatrenie: pri prestavbe obrazovky vypísať, čo sa na nej dalo predtým, a nič z toho nenechať stlmené bez vysvetlenia.
- 26. 12.: `mena.mjs` nevidí, že súbor si pýta niečo, čo druhý už neponúka – report sa potichu neotvoril. Opatrenie: po premenovaní toho, čo súbor ponúka, vždy raz otvoriť obrazovku, ktorá ho používa.
