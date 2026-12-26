# Pokyny pre prácu na repozitári

- Odpovedaj po slovensky. Najprv spraviť všetky zmeny z požiadavky (aj z viacerých správ), až potom nasadiť raz (tools_bump.sh, commit, push) – 13. 12. používateľ: „najprv zmeny a potom to daj iba raz nahrať“.
- PRAVIDLÁ POUŽÍVATEĽA NIKDY NEMENIŤ BEZ JEHO SÚHLASU (14. 12.): žiadne existujúce pravidlo ani jeho význam (aj „opravu“) neprepísať – najprv vysvetliť a navrhnúť, až po jeho „áno“ zmeniť. Nové veci len ako voľba, predvolene vypnutá. Skryté čísla v kóde nepoužívať potichu – dať do jeho nastavení.
- Heslá nikdy do kódu ani repa (ADMIN_PASSWORD je len v GitHub secrets / server/.dev.vars).

## PRÍSNE PRAVIDLO – DOBRÝ KÓD (21. 12. používateľ: „píš kód tak, aby bolo dobre… nechcem ti to od dnes pripomínať… zapíš si to ako jedno prísne pravidlo“)
Platí pri každom riadku, bez pripomínania. „Dobre“ znamená:
1. **Jedna vec = jeden vlastník.** Každá časť má svoj súbor a jasné rozhranie. Žiadne skryté prepojenia: neklikať na cudzie tlačidlá, nečítať cudzí panel z obrazovky, žiadne globálne premenné na spájanie častí.
2. **Najjednoduchšie riešenie, ktoré robí len to, čo má.** Krátke súbory, čitateľné mená, žiadne kópie, žiadne zbytky; čo sa nahradí, zmaže sa v tom istom kroku. Nič navyše.
3. **Vedieť, čo zmena ovplyvní** (`tools/vplyv.mjs`) skôr, než ju spravím; po zmene overiť (kontrola = 0, testy, snímka, meranie). „Hotovo“ až po overení – nikdy nehádať.
4. **Bezpečnosť a jadro prihlásenia sú nedotknuteľné**; nová časť nesmie mať vplyv na existujúce.
5. **Vylepšenia sa pýtam:** keď ma napadne, ako niečo zlepšiť mimo zadania, nespravím to potichu – krátko napíšem „napadlo ma … – môžem?“ a urobím to až po súhlase.

## KVALITA APPKY – rýchlosť, plynulosť, čistý dizajn, bezchybovosť (21. 12. používateľ: „už teraz si zapíš pravidlá… najviac, ako sa dá“)
- **Rýchlosť (ako program v PC):** načítať len to, čo obrazovka potrebuje (veľké časti až keď treba); počítať v prehliadači, server len ukladá a synchronizuje; nečakať na server tam, kde netreba (zobraziť hneď, doplniť potom); ťažké výpočty mimo hlavného vlákna. Každú novú časť zmerať (čas otvorenia, veľkosť) a pri spomalení nahlásiť.
- **Plynulosť:** nič neseká a neposkakuje; kreslí sa len pri zmene, najviac raz za snímok; žiadne stále bežiace slučky a časovače naprázdno; žiadne preblikávanie pri prepnutí (rozmer a poloha prvkov sa nemenia).
- **Čistý dizajn bez omáčok:** na obrazovke len to, čo človek práve potrebuje – žiadne vysvetľujúce poznámky, ozdoby, zbytočné texty a rámčeky; jeden štýl (rovnaké farby, písmo, odsadenia, ikony) všade; súmerne a zarovnane (zásady UI vyššie).
- **Bezchybovosť:** každá funkcia má test, každá nahlásená chyba dostane test; pred nahraním kontrola = 0 a všetky testy zelené; chyby v konzole prehliadača = 0; vstupy a odpovede servera sa vždy overujú; pri chybe appka ukáže zrozumiteľnú vetu, nikdy nespadne potichu.

## ROZDELENIE: OBAL vs. KNOW-HOW (21. 12. používateľ: „vedel by som im dať program aj na ich GitHub, ale v podstate len tú nedôležitú časť“)
- **Obal** (prehliadač: obrazovky, lišty, kreslenie, 2D/3D, súbory) – môže sa raz dať aj inej firme (len zhustený kód); nesmie obsahovať žiadne tvoje pravidlá ani postupy výpočtov.
- **Know-how** (výpočty statiky, pravidlá spojov, návrhy, licencie) – len na serveri používateľa, ako samostatná časť oddelená ako jadro prihlásenia. Obal posiela model, server vracia **výsledky, nie pravidlá**.
- Každá požiadavka na know-how overí reláciu / licenciu a počíta sa do limitu výpočtov. Stavať tak od začiatku pri spojoch aj statike, aby sa nič nemuselo prerábať.

## HLAVNÉ PRAVIDLO APPKY: STAVIA POUŽÍVATEĽ, APPKA MU POMÁHA (24. 12. používateľ: „daj si nové pravidlo.. appka nemá fungovať tak, že ty mi automaticky postavíš všetko.. postaviť si to musím vedieť ja, ale to čo najjednoduchším, najrýchlejším a zároveň čo najkomplexnejším spôsobom.. aj tie rohové detaily.. ty si nejaké vytvoril ok.. ale chcem si vedieť tvoriť vlastné.. upraviť existujúce.. vedieť, ako fungujú veci.. nech má užívateľ čo najväčšiu kontrolu nad programom, akú sa len dá dosiahnuť“)
Platí pri každej novej funkcii aj pri tom, čo už v appke je:
1. **Nič sa nepostaví samo.** Pomôcka ukáže miesto, mieru alebo celý kus pod kurzorom; položí ho používateľ. Rýchlosť sa robí menším počtom klikov a čísel, nie hádaním za neho.
2. **Každý hotový vzor (detail rohu, styk, orámovanie, výplň, spoj, skladba, typ) sa dá otvoriť, upraviť a uložiť ako vlastný** – aj postaviť od nuly. Čo dodala appka, je len začiatok zoznamu, zapísané rovnakými údajmi ako vlastné; žiadny vzor nie je natvrdo v kóde.
3. **Vidno, z čoho to je.** Vzor ukáže svoje kusy, rozmery a od čoho sa merajú, tak aby z toho bolo jasné, prečo to vyzerá takto a čo sa zmení, keď číslo prepíše.
4. **Každé číslo a každé rozhodnutie appky sa dá prepísať** a prepísané platí, kým ho nezruší. Prázdne pole = platí hodnota, ktorú vidno bledo.
5. **Jednoduché navrchu, všetko dostupné.** Bežná práca je na pár klikov, zvyšok je o jedno rozbalenie ďalej – nikdy nie „to sa tu nedá“.

## Zámer a spôsob myslenia
Pred každým návrhom (UI, spoje, statika) si prečítaj `ZAMER.md` – čo chce používateľ dosiahnuť, ako rozmýšľa, aké limity rátať. Dopĺňaj ho, keď sa o jeho uvažovaní dozvieš niečo nové.

## Zásady UI (od používateľa)
- Cieľ: „jednoduchý a čistý softvér, ktorý dokáže spraviť mnoho“. Krátko, prehľadne, nič navyše.
- Tmavý režim je hlavný. V prehliadači / reporte žiadna oranžová. Prehliadač ukazuje len to, čo pochopí nie-programátor.
- Report = A4 prekrytie so záložkami, nie celoobrazovkové režimy.
- SYMETRIA A ZAROVNANIE (20. 12. používateľ, opakovane): ikony a prvky vždy na stred, súmerne, rovnaké odsadenia vľavo/vpravo a rovnaké medzery; oddeľovače v strede výšky. Nič sa nesmie lepiť na okraj (šípky výberov, ikony, text) – odsadenie od okraja rovnaké ako na druhej strane. Nič nesmie poskakovať: pri rozbalení/zbalení, prepnutí alebo otvorení ostávajú ikony na pevnom mieste (zmerať polohu pred a po). Po každej zmene vzhľadu zmerať (stred y = 0, ľavé = pravé odsadenie) a overiť snímkou.
- JEDEN ŠTÝL PRE VŠETKO (20. 12.): keď sa niečo prerobí do nového štýlu, prerobiť aj všetko, čo k tomu patrí (palety, zoznamy, hladiny, vyskakovacie okná). Podfarbenie / svietenie len pri aktivovanej veci, inak bez podfarbenia. Otvorené okno (zoznam, nastavenia) sa zatvorí klikom mimo; výnimka (22. 12. používateľ): karta Prvky / Hladiny v ľavej lište sa zatvára len svojou ikonou.
- NÁZVY INÝCH PROGRAMOV NIE (21. 12. používateľ: „nepíšeme do mojej appky názvy iných aplikácií či programov“): žiadny text v appke nespomína iné aplikácie ani programy (AutoCAD, Pamir, prehliadače, Microsoft…). Stráži `tools/kontrola.mjs` (bod 9). Poznámky v kóde môžu.
- 2D = 3D (21. 12. používateľ: „pre 3D platí to, čo pre 2D – ak niečo viem spraviť v 3D a dá sa to aj v 2D, sprav to“): každá funkcia plochy (výber, úchopy, úpravy, kreslenie, zvýraznenie, náhľad) funguje v 2D aj v 3D rovnako; test ju overí v oboch pohľadoch. VÝNIMKA (23. 12. používateľ: „v 3D nech viem kresliť len stenu… nastavovať stenu robím v reze či v pohľade“): kusy drevenej steny (stĺpiky, prahy, preklady, výstuž) sa upravujú len v pohľade na stenu; vybraté okno a dvere sa dajú nastaviť všade.
- PEVNÁ POLOHA LÍŠT (21. 12. používateľ: „nemám rád, ak lišty menia svoju veľkosť alebo pozíciu“): lišty a panely sa pri otvorení / skrytí iných častí ani po načítaní nepohnú a nezmenia veľkosť – overiť meraním v teste.
- NIČ OD BRUCHA (23. 12. používateľ: „nerobme s drevom nič len tak od brucha, na všetko musí byť racionálne vysvetlenie“): každé číslo a pravidlo pri dreve má dôvod – norma, výrobca, jeho skutočné výkresy alebo výpočet – zapísaný aj so zdrojom (DREVODOM.md, SKLADBY.md, KROV.md…). Čo dôvod nemá, do appky nejde, alebo je v dokumente označené OVERIŤ.
- VÝBER NEMENÍ PODSTATU PRVKU (21. 12. používateľ: „drevo nebolo priesvitné… sprav opatrenie“): výber, zvýraznenie pod kurzorom a ťahanie menia len farbu a obrys – plné ostane plné, priesvitné priesvitné. Stráži test nad všetkými druhmi prvkov.
- NOVÝ DRUH PRVKU = KAŽDÝ STAV OVERIŤ: pri novom prvku (alebo novom stave) skontrolovať snímkou všetky stavy – bežný, pod kurzorom, vybratý, ťahaný – v 2D aj 3D, a porovnať so starou appkou zmeranou za behu. Riešenie urobené pre iný druh prvku nepreberať naslepo.
- TELESO NIE V TELESE (21. 12. používateľ): okrem spojovacieho materiálu nič nesmie zasahovať do hmôt (rezivo v stene, pomúrnica cez pomúrnicu…). Prienik = chyba modelu (napr. nezadrapená krokva) – appka ho ukáže (červené hrany + dôvod v pravom paneli), kontrola `app/model/kolizie.js`. Každý nový druh telesa sa do nej zaradí a dostane dôvod prieniku.
- DIZAJN PODĽA UKÁŽKY (21. 12. používateľ: „spravil si mi ukážku… a do programu mi to spravíš inak – prečo?“): pred zmenou vzhľadu si prečítaj `DIZAJN.md`; čo schválil na ukážke, sa spraví presne tak a overí snímkou vedľa ukážky.
- UKÁŽKA = TO, ČO BUDE V APPKE (22. 12. používateľ: „ak mi dáš ukážku, tak takú, ktorú potom aj spravíš do appky… nie že mi niečo ukážeš a v appke to spravíš inak“): ukážku robiť zo skutočných ikon, písma, farieb a rozmerov appky (1 : 1, na snímke appky); neukazovať nič, čo sa tak nespraví. Po stavbe porovnať snímku s ukážkou bod po bode; odchýlku nahlásiť vopred, nie potichu.
- PANELY ROVNAKEJ VEĽKOSTI (22. 12. používateľ: „nechcem rôzne veľkosti panelov“): panely vedľa seba majú rovnakú výšku, zaoblenie, veľkosť tlačidiel a zarovnanie; šírka pevná.
- ČIARY NESMÚ BEHAŤ (22. 12. používateľ: „keď sa približujem či odďaľujem, tá bodka pobehuje… hoci akú čiaru, čo nie je plná… nemôže to behať“): vzor každej prerušovanej / bodkovanej čiary (kresba, kóty, vodiace) je pevný v modeli (mm), nikdy v px obrazovky; keď je pri oddialení príliš drobný, čiara sa ukáže plná a slabšia. Vlastník `app/zakazka/ciary.js`; stráži test.
- ÚDAJE A NASTAVENIA ZVLÁŠŤ (23. 12. používateľ: „panel rozdeľme na 2 časti… v jednej informatívne veci, v druhej prvky, ktorým sa dá nastaviť… aby som vedel hneď, čo sa nastavuje a čo nie“): v editoroch (pohľad na stenu, rez krovu) je vľavo panel len s údajmi a výpisom, vpravo len s nastaveniami; údaj sa nikdy nedáva medzi nastavenia. Nový editor rovnako. Stráži `panely-rezu.test.mjs`. **Od 25. 12.** (používateľ: „v ostrej verzii sme mali tabuľku s informáciami vľavo.. to nebude.. skombinuj to na pravej strane dokopy nejako“) sú obe časti v jednom pravom paneli: hore Nastavenia, pod čiarou Údaje s výpisom; stále platí, že sa nemiešajú.
- PANELY ČISTÉ (22. 12. používateľ: „tieto panely sa snažme udržať vždy čo najčistejšie od zbytočných bordelov… kolízia má mať svoju vlastnú funkciu a nemá sa miešať tam, kam sa miešať nemá“): panel vybratého prvku má len jeho nastavenia; hlásenia a kontroly (kolízie…) majú vlastné okno; zriedkavé voľby až po rozbalení „Ďalšie nastavenia“.
- POPISY SA NEZAKRÝVAJÚ (23. 12. používateľ: „vo výkresoch pri popisoch dávaj pozor, aby sa nezakrývali a aby boli dobre čitateľné“): žiadny text (popis, značka, kóta, tabuľka) nesmie ísť cez iný text ani cez čiaru, ktorú treba vidieť; miesto hľadá `miestoPopisu.js` a `vykresy/popiskyCiar.js`, stráži test. Nový druh textu na výkrese musí ísť cez ne.
- VODOROVNÉ POSUVNÍKY NIE (20. 12. používateľ: „vodorovné posuvníky nie!!!!“) – nikde v appke; obsah sa má zmestiť (zalomiť, zúžiť), nikdy nie vodorovne posúvať.
- BODKY VŽDY NA PRVKU (23. 12. používateľ: „bod na konci väzníka odišlo niekam, kam nechceme“, „tu sú bodky zase divno… sprav si diagnostiku, keď treba aj pravidlo“): bodka, ktorou sa prvok ťahá, leží na jeho viditeľnom tele (nie na čiare, z ktorej vznikol). Miesta počíta `app/model/miestaDreva.js`; nový druh prvku pridať do `api/test/body.test.mjs` (stráži všetky druhy v 2D aj 3D).
- SHIFT A CTRL VŠADE ROVNAKO (23. 12. používateľ): podržaný Shift alebo Ctrl = rovno v smere, kam ukazujem (vodorovne alebo zvislo). Rozdiel medzi nimi je len pri naviazaní na iný bod: Shift po jeho zvislicu, Ctrl po jeho úroveň. Vlastník `app/zakazka/vodiace.js`, stráži `rovno.test.mjs`.
- VÝKRES = PLOCHA (23. 12. používateľ: „tie pomocné veci, aby sa dalo rýchlo kresliť… posun, kópia a tieto veci nefungujú vo výkresovom priestore“): kreslenie, prichytenie, pomôcky, úpravy a klávesy sú na výkrese tie isté ako na ploche; nový nástroj kresby pridať do oboch.
- NÁPISY NEZAKRÝVAJÚ PRVKY (23. 12. používateľ: „nápisy zakrývajú prvky… ten roh je už mishung“): značky a názvy sa samy odsunú na voľné miesto pri svojom prvku; v tesnom rohu radšej ďalej s čiarkou než cez drevo.
- DREVO SA NESMIE DAŤ POMÝLIŤ (23. 12. používateľ: „krídlo, dvere a okná tam nedávaj, aby to nemýlilo, či je to ešte drevo alebo nie“): na výkrese a v pohľade na drevenú stenu je z čiar len to, čo je naozaj drevo alebo doska; otvor je podfarbené pole s nápisom. V 3D ostáva tabuľa a krídlo – „v 3D nechaj tak, ako bolo, tam sa mi to páčilo“; okno modré, dvere zelené, aby sa dali rozlíšiť (24. 12. používateľ: „obe sú takmer úplne priehľadné biele.. nech sa ľahšie zbadá, kde je čo“, „hnedá sa mi nepáči“; farbu vybral z ukážky).
- VÝKRES = 3D (23. 12. používateľ: „ak už niečo nakreslím v 3D, tak nech to potom je dobre a rovnako aj na výkresoch… na toto treba nejaká dobrá kontrola, ktorá bude veľmi prísna“): každý pohľad sa sám porovná s modelom (`app/vykresy/straz.js`), nesúlad sa nikdy nezatají. Nový druh prvku musí prejsť aj touto kontrolou.
- REZ UKÁŽE VŠETKO, ČO PRETÍNA (25. 12. používateľ: „krokva prechádza nad väzník… takéto veci tam chcem vidieť“, „nech má tento program aj nejaký pocit, že s ním robia inžinieri“): každé drevo, ktoré rovina rezu pretne, je nakreslené; naprieč prerezané má uhlopriečky (aj pomúrnica), po dĺžke nie; pod šikmým kusom vidno aj zvyšok po miesto, kde leží. V reze aj na výkrese rovnako, vlastník `model/prierez.js`; nový druh prvku sa tam ukáže tiež.
- NIČ, ČO NASTAVIL, SA NESTRATÍ POTICHU (23. 12.): zmena jednej veci nesmie zmazať ani prepísať inú, ktorú nastavil rukou (pomúrnica, veniec, výplň, zárez). Keď to inak nejde, povie sa to a dá sa to vrátiť.
- DELETE MAŽE VŠADE (23. 12. používateľ): čo je vybraté – kus v reze, roh, úsek pásu, časť venca, prvok na výkrese – to Delete zmaže; vlastník `model/zmazanie.js`, v reze `rez/mazanie.js`.
- SÚMERNOSŤ VIDNO (23. 12. používateľ: „ak je zapnutá symetria a vyberiem prvok, tak nech sa vyberie aj prvok na druhej strane“): čo sa zmení spolu, to sa aj spolu vyznačí. Shift + klik = viac kusov naraz.
- MENÍ SA LEN TO, ČO MÁ ROVNAKÚ ZNAČKU (25. 12. používateľ: „ak mám rovnaké väzníky V4.. tak sa bude meniť len to.. inak to potom nebude pre mňa kontrolovateľné“): rozmer vybratého kusa krovu platí pre všetky s rovnakou značkou (V4.1 a V4.2 je ten istý kus s opačnými úkosmi), alebo len pre vybraté („Len tento“ → nové číslo); nič iné sa nepohne a značky na výkrese ostanú. Kusy, ktoré sa zmenia spolu, sú vyznačené. Čísla v nástroji platia len pre kusy, ktoré sa ešte nakreslia. Slovo „typ“ sa pri krove na obrazovke nepoužíva. Vlastník `app/model/rovnakeKusy.js`, stráži `rovnake-kusy.test.mjs`; každá nová úprava kusa ide cez neho.
- TVAR VÄZNÍKA sa riadi `VAZNIKY.md` (diagonála v každom zlome, pätka z jedného kusa, zárez pod valbou, uzol ide vždy celý, krajný prút na hrane) – všetko zmerané na jeho výrobných súboroch.
- BEŽNÉ PO RUKE, OSTATNÉ SKRYTÉ (23. 12. používateľ: „bežne používané prvky budú vonku ako ikonky a ostatné, ak rozbalím… nech si viem navoliť“): najviac päť bežných druhov vonku, vyberá si ich sám; nástroje podľa otvorenej úrovne v poradí, ako sa stavia. (Od 25. 12. nové rozloženie: vonku sú v lište nástroja druhy zvoleného materiálu a naposledy použitý sa pamätá; hviezdička odpadla.)
- RÝCHLY VÝBER = PRIEREZY (24. 12. používateľ: „hlavná ikona nech ostane v tvare 3D.. ale pri rýchlom výbere chcem vidieť prierezy“): druhy vedľa nástroja sú rezy, nie telesá. (Do 25. 12.; v novom rozložení sú ikony jednoduché čiarové a druhy v lište slová – používateľ 25. 12. 19:14: „s nejakými takýmito jednoduchými ikonkami.. vedľa ikoniek sprava bude ich názov“.)
- KRESLENIE PO OSI ALEBO PO KRAJI (24. 12. používateľ: „neviem mu povedať, že to chcem ťahať po kraji“, „chcem vedieť vymieňať pomocou Shift“): každý prvok od bodu k bodu sa dá kresliť po osi aj po oboch krajoch, prepína Shift + koliesko; chytá sa na všetko, na čom môže ležať. Hotovému prvku sa dá bod pridať, posunúť aj zmazať.
- VOĽNÉ KRESLENIE = ČÍSLA (24. 12. používateľ: „voľné kreslenie iných prvkov… je málo flexibilné a variabilné, to sa rapídne musí vylepšiť“): každý prvok kladený klikom ukáže vzdialenosti k stenám (číslo, Tab, číslo), hotový ich má prepísateľné a rozmer sa mení bodom na boku; platí pre každý nový prvok (`MUROVANY.md`).
- STRECHA BERIE KROV SO SEBOU (24. 12. používateľ: „nakreslíš a potom sa pokúsiš upraviť strechu a čo všetko tam ostane zle“): zmena strechy prispôsobí nakreslený krov už v náhľade; čo nemá miesto, zmizne s hlásením a tlačidlom Vrátiť, nič sa samo nedokreslí. Vlastník `app/zakazka/krovSoStrechou.js`; nový druh kusa krovu pridať aj tam a vyskúšať na skutočných strechách.
- PODHĽAD JEDEN PRE STRECHU (24. 12. používateľ: „spodná hrana nárožáku aj námetkov musí končiť inde.. a oblúk by sa mal tiež zachovať“): tvar dolného pásu patrí streche, kusy si z neho berú svoj rez; vlastník `app/model/podhlad.js`.
- PRVKY HNEĎ (24. 12. používateľ: „oneskorene sa objavujú či načítavajú prvky“): model sa po otvorení ukáže hneď, ozdoby (textúry) sa doplnia na pozadí a nikdy ho nezdržia.
- 3D BEZ TIEŇOV (24. 12. používateľ: „tieto fľaky v 3D ma hnevajú.. nechcem to“; už 14. 12.: 3D „bez tieňov“): v 3D sa tiene nekreslia, tvar ukáže odtieň plôch a hrany.
- NÁMETOK SA VŽDY OREŽE (24. 12. používateľ: „ak námetok sa stretne takto pod uhlom s väzníkom alebo s nárožákom, tak sa má vždy orezať k nemu.. nemôže rezivo takto trčať do reziva“): celý – horný aj dolný pás aj zvislica; vlastník `app/model/nadvaznost.js` (`orezNaNosnom`), pre krokvu `koniecKrokvy.js`. Nový druh kusa, ktorý končí na inom, sa oreže rovnako.
- VZDIALENOSŤ UŽ PRI KRESLENÍ (24. 12. používateľ: „chcem mať dĺžku aj vtedy, keď kreslím s funkciou, a nie keď už väzník je v streche“): prvý aj druhý bod ukáže vzdialenosti od rohu a od suseda, číslo sa dá hneď napísať (Tab = ďalšia). Meria sa po hrane, po ktorej ide kurzor – pri krove od rohu okraja strechy. PORADIE (24. 12.: „väčšinou chcem zadávať skôr vzdialenosť od väzníka, potom možné iné hodnoty“): najprv od najbližšieho suseda, potom od druhého, od rohu posledná.
- PRI KURZORE LEN TO, ČOMU ROZUMIE (24. 12. používateľ: „vyskakujú nejaké čierne body, neviem aké načo“, „neviem nastaviť presne vzdialenosti“): čo sa kladie na stenu (okno, dvere, začiatok steny), ukáže vzdialenosti na obe strany, číslo platí pre bližšiu a Tab pre druhú; stred sa chytí presne. Pomocné čiary sú viditeľné aj na svetlom, samotné bodky sa neukazujú. Vlastníci `model/miestoOtvoru.js`, `zakazka/mieryNaLici.js`; stráži `vkladanie.test.mjs`.
- POMÔCKA UKÁŽE, NEROZHODNE (24. 12. používateľ: „automatické rozmiestnenie samé od seba nechcem“): nástroj na rozmiestnenie len ukáže záchytné miesta, prvky sám nepresunie. Rovnako medzera medzi kusmi krovu: „rozdeľ na časti tak, aby si dodržal raster max 1000“ – raster sa nastaví, miesta sú krížiky na chytenie.
- BLEDÉ PONUKY KROVU NIE (24. 12. používateľ: „toto automatické veci daj preč.. aby ručne to išlo rýchlo spraviť“): celý kus vidno tenkou čiarou pod kurzorom, dva kliky na tom istom mieste ho položia (`celyKus.js`, zásady: RYCHLOST.md).
- CHYTAŤ SA DÁ VŠETKO (24. 12. používateľ: „neviem sa chytiť teraz ani hrán ničoho.. všade, kde sa to dá využiť, to chcem mať“): rohy, hrany a kríženia všetkého, čo vidno, v 2D aj 3D, pri kreslení, posune, kópii aj kótach (`hranyPriKurzore.js`). Nový druh prvku sa musí dať chytiť tiež.
- ROZLOŽENIE JE JEDNO PRE CELÚ APPKU (25. 12. používateľ po skladaní na /test: „aplikuj to na normálnu verziu“): hore lišta s príkazom presne v strede, vľavo podlažia (dajú sa rozbaliť na panel s presnými nastaveniami) a dole kruh so stĺpcom nástrojov, dole v strede 2D a úpravy vždy na tých istých miestach, nad nimi lišta zvoleného nástroja, vpravo okraj a jeden panel. Platí v 3D, 2D, reze, na stene, v detaile aj v reporte; čo sa niekde nedá, je stlmené na svojom mieste. Vlastník `app/obal/`, čo ukázať vie `app/zakazka/volba.js`, farby a rozmery len `app/spolocne/vzhlad.css`; opis v `DIZAJN.md`, strážia `lista.test.mjs` a `rozlozenie.test.mjs`. **Od 26. 12.** má report podľa neho vľavo len panel s výkresmi („nech si viem otvoriť výkres 1 a tam budú pre ten daný výkres nastavenia v tom ľavom paneli“) a vpravo namiesto panela a ikon stĺpec Vložiť („tieto ikony nahraď tým vložiť“); horná a spodná lišta, príkaz a pohľady stoja tam, kde všade.
- NÁZVY PODĽA NORIEM A ZVYKLOSTÍ (23. 12. používateľ): odborné názvy len z `NAZVOSLOVIE.md` so zdrojom; nič si nevymýšľať.
- NIČ OD BRUCHA (23. 12. používateľ: „nerobme s drevom nič len tak od brucha, na všetko musí byť racionálne vysvetlenie“): každé číslo a pravidlo o dreve má dôvod (norma, výrobca, jeho výkres, výpočet) zapísaný so zdrojom, inak je označené OVERIŤ alebo v appke nie je.

## NOVÁ APPKA (od 20. 12. – stavia sa nanovo, používateľ: „postavme kompletne spolu novú verziu appky na novo postavenom základe“)
Mapa: `STRUKTURA.md`. Stará appka je odložená vo vetve `stara-appka` (z ostrej verzie úplne vypnutá); kód z nej sa neprenáša naslepo – len po častiach, prepísané načisto.

### Jadro prihlásenia – najdôležitejšia časť (20. 12. používateľ: „postavené raz a dobre… maximálne bezpečne… nič, čo bude ďalej, nemôže mať naň vplyv“)
- Server: `api/src/jadro/` + vlastná databáza `lnstatik-jadro` (env.JADRO). Nikto iný do nej nesiaha; ostatné časti dostanú len overeného používateľa (`overRelaciu`).
- Prehliadač: `app/jadro/` – jediné miesto s tokenom relácie a kľúčom zariadenia. Obrazovky smú z jadra použiť len `volaj()`.
- Prihlásenie: meno + heslo (min. 12 znakov); pri prvom prihlásení povinne overovacia appka (TOTP) + 10 záložných kódov; každé nové / zmenené zariadenie (kľúč v prehliadači) potrebuje kód z appky a schválenie správcom (ohlásenie = číslo na koliesku); každé rozhodnutie správcu potvrdené kódom.
- Hranice (časy, počty pokusov) sú v `HRANICE` v jadre – meniť len so súhlasom používateľa.
- Koliesko (nastavenia) len pre správcu – overuje server, nie len skrytie tlačidla.
- Zmena jadra = len na výslovnú požiadavku používateľa, s testom `cd api && npm test` (útoky aj bežný postup) + `node test/appka.test.mjs` (celý postup v prehliadači).

### Diagnostika novej appky (21. 12. používateľ: „ukladať sám… posledných 200 krokov“)
- Správca → Umiestnenia → Diagnostika (priečinok); appka sama zapisuje `<číslo>-stav.json` (posledných 200 krokov + celý projekt). Pri chybe najprv tento súbor (device_list_dir / device_stage_files), chybu zopakovať na ňom, až potom opravovať. Ctrl+Shift+D nepoužívať (prehliadač si ju necháva).

### Zásady kódu novej appky
- Bez buildu: čisté ES moduly (`app/`), jeden súbor = jedna vec, krátko. Text do stránky vždy ako text (`h()`), nikdy HTML z reťazca. Žiadne systémové dialógy, žiadne knižnice tretích strán okrem nutných v `app/vendor/` (s licenciou).
- Pred nasadením: `node tools/kontrola.mjs` = 0 chýb (stráži hranice jadra a bezpečnosť), `node tools/mena.mjs` = 0 chýb (nedefinované a nepoužité mená), testy zelené (aj `diagnostika.test.mjs` = náhodné ovládanie celej appky), `node tools/zmeny.mjs "čo a prečo"`.
- Repo je VEREJNÉ: žiadne heslá, dáta projektov ani mená zákazníkov do repa (ani do testov).
- `test/` = NOVÉ PROSTREDIE OD NULY na app.lnstatik.sk/test (25. 12. používateľ: „daj mi úplne čisté tmavé prostredie pre 3D modelový priestor.. a postupne ti budem hovoriť, čo kam dáme“, „to staré vymažme už úplne.. a tam mi sprav tento modelovací priestor čistý.. zatiaľ bez prihlásenia sa“): v `test/` je len vstupná stránka, kód je v `app/priestor/`. Pridáva sa len to, čo povie, po jednej veci – nič navyše. Kým je bez prihlásenia, nesmie siahať na prihlásenie, projekty ani server (stráži kontrola, bod 7, a `priestor.test.mjs`). Ostrá appka sa tým nemení a neodkazuje naň. Stará appka je už len vo vetve `stara-appka`. **Od 25. 12. 20:32** (používateľ: „teraz máš jeden veľmi silný základ.. aplikuj to na normálnu verziu bez testu“) je toto rozloženie v ostrej appke; stránka /test používa ten istý obal (`app/obal/`) a slúži len na skúšanie rozloženia.
- VZHĽAD A OVLÁDANIE NOVÉHO PROSTREDIA (25. 12. používateľ: „cieľ je vzhľad, čo boli na tých mobilných telefónoch“, „dávaj pekné sýte farby“, „zakrivenie okraju.. nemusíš dávať“, „chcem si to skúšať aj na tablete.. applepen.. posuny rukou, čo otočenia, nech sú korektné“): tmavá, príjemná pre oči („omnoho menej unavujú oči.. rob to tmavšie“), bez obrysov, tieňov a zakrivení; farbu má len to, čo je zapnuté alebo vybraté – hlboká bordová, nie žiarivá; každá nová vec ide myšou, prstom aj perom a test ju overí aj dotykom. Podrobnosti `DIZAJN.md`, časť Nové prostredie.
- NOVÉ PROSTREDIE SKÚŠAŤ KRÁTKO (25. 12. používateľ: „menej testuj.. tu si iba poskladáme tvar a potom to prenesieme do normálnej appky.. neoplatí sa tu zatiaľ extrémne strácať čas“): pri zmene len v `app/priestor/` a `test/` stačí kontrola, `priestor.test.mjs` a jedna snímka. Všetky skúšky až pri prenose do ostrej appky alebo keď sa zmena dotkne jej súborov.
- Nasadenie: `git add -A; git commit; git push` → GitHub Pages (appka) + GitHub Actions `api.yml` (server, len pri zmene `api/`).

## Strážne pravidlá (21. 12. – nahrádzajú zručnosti strážcov lns-strazca / lns-oprava / lns-velkost / lns-riadenie; používateľ: „čo považuješ za nutné, daj si ako pravidlo“)
- **Každá nová funkcia = nový test** v `api/test/appka.test.mjs` (alebo `jadro.test.mjs`); každá nahlásená chyba = test, ktorý ju chytí. Testy musia byť zelené pred každým nahraním.
- **Nič nemazať naslepo:** pred zmazaním overiť použitie (aj v reťazcoch a v testoch). Mŕtvy kód hneď preč – história je v gite.
- **Zdvojenie = chyba:** dve miesta, ktoré robia to isté, sa hneď zlúčia do jedného vlastníka.
- **Disk a prehliadač:** zapisovať len pri zmene, každá história s limitom, nič neukladať dvakrát; OneDrive = disk používateľa – jeho súbory meniť alebo mazať len s jeho súhlasom. Citlivé veci nikdy do localStorage (stráži kontrola).
- **Veľkosť:** súbor nad ~400 riadkov rozdeliť podľa zodpovednosti; knižnice tretích strán len nutné, s licenciou v `app/vendor/`.
- **Keď používateľ musel niečo opakovať:** jedno poučenie (jedna veta s dátumom) do `RIADENIE.md`, aby sa to nezopakovalo.

## Systém zmien – vedieť, čo zmena ovplyvní (20. 12. používateľ: „musíš vedieť s čím je to prepojené… a kde hľadať hneď chybu“)
- Pred zmenou: `node tools/vplyv.mjs <súbor>` – kto súbor používa a ktoré iné súbory siahajú na tie isté prvky stránky. Tie skontrolovať tiež.
- Pred nasadením: `node tools/zmeny.mjs "čo a prečo"` – zápis do `ZMENY.md` (čo sa zmenilo, čoho sa to dotýka).
- Pri chybe najprv `ZMENY.md` (posledné záznamy = podozriví) + Ctrl+Shift+D stav, až potom hľadať inde.
- Jedna vec = jeden vlastník v kóde (napr. spodná lišta: vyrába 2D, 3D len prepína). Kópie a „zálohy“ HTML nerobiť; čo sa nahradí, zmazať v tom istom kroku.

## STARÁ APPKA (vetva `stara-appka`) – pravidlá nižšie platia pre jej časti, keď sa budú prenášať do novej appky
Súbory a nástroje, na ktoré sa odvolávajú, sú len v tej vetve.

## Väzník – spoje
- Pred zmenou spojov: `vaznik-src/src/vaznik/SPOJE_PRAVIDLA.md` – časť PLATÍ TERAZ (len téma, ktorej sa úloha týka) a VZORY. Čísla v `spravidla.js` (SPP).
- Pracovná disciplína: robiť len to, čo používateľ povedal; jedna pripomienka = jedna malá zmena → test na celej zákazke → snímka toho istého miesta → nasadiť. „Hotové“ až keď to vyzerá ako jeho vzor.
- Po práci: nové pravidlo = jedna veta do PLATÍ TERAZ (protirečiace staré prepísať); musel niečo opakovať = jedno poučenie do HISTÓRIA A POUČENIA. Inak nezapisovať nič.
- Používateľ píše voľne, s obrázkom – vytiahni podstatu; keď nie je jasná, krátko sa opýtaj.

## Väzník – statika
Pred akoukoľvek zmenou statiky si prečítaj `vaznik-src/src/vaznik/STATIKA_PRAVIDLA.md`. Rovnaký princíp učenia ako pri spojoch, ale s veľkým dôrazom na správnosť: rovnováha, ručný prepočet, článok normy pri každej hodnote, neoverené hodnoty označené OVERIŤ.

## Iné záznamy (len keď treba)
- `RIADENIE.md` – rozbor chýb a pracovná disciplína. `PRAVIDLA_MAPA.md` – kde je pravidlo v kóde (nepovinné udržiavať).

## Audit a opravy
- `node tools/audit.mjs` – hľadá zdvojenia, mŕtvy/zastaraný kód, ladiace zvyšky, CSS viackrát. Nálezy a stav v `AUDIT.md`. Nič nemazať naslepo – overiť použitie (aj v HTML reťazcoch a dynamických volaniach).

- `node tools/kod/css-cistic.mjs [--zapis]` – vyradí mŕtve CSS pravidlá a prepísané vlastnosti do `archiv/css/*.txt` (20. 12. používateľ: staré kódy preč, archív len ako poznámkový blok – appka ho nečíta). Overiť porovnaním snímok pred/po.

## Veľkosť a disk
- `node tools/size.mjs` – rozpočet veľkostí (balík, súbory, repo). Zásady a nálezy vo `VELKOST.md`: nič neukladať dvakrát, história vždy s limitom, OneDrive = disk používateľa.

## Mapa projektu (aby sa nemuselo hľadať)
- Väzník je samostatná appka (koreňová adresa presmeruje na `vaznik/index.html`, vlastné prihlásenie; zákazky, rola a predpony zo servera cez `vaznik-src/src/spolocne/host.js`). Pôvodný Tectum a staré časti Väzníka boli zmazané 19. 12. (súhlas používateľa) – sú len v histórii gitu; `server/` = spoločné API.
- Väzník: zdroj `vaznik-src/src/` rozdelený do skupín (app, model, 2d, 3d, spoje, statika, vystupy, spolocne) – **mapa kde čo je: `STRUKTURA.md`** (čítaj len skupinu, ktorej sa úloha týka). Build `cd vaznik-src && npm run build` → výstup `vaznik/` (commituje sa).
  - Model zákazky = prvky appky v `SP.drw` + typy väzníkov na serveri (`NATIV.md`); podklady sa čítajú len raz pri premene.
  - `vaznik/PRVKY_KROVU.md` – čo je čo v krove; `VAZNIKY_TYPY.md` – tvary väzníkov z archívu 2025.
- Upratovanie kódu (19. 12. používateľ: „sprav si v kódoch poriadok… aby si sa rýchlo vedel orientovať“): `node tools/kod/kontrola.mjs` (skryté chyby = 0), `node tools/kod/mrtvy.mjs` (nepoužitý kód preč), `node tools/kod/rozdel.mjs` (rozdelenie veľkého súboru s importmi), `vytiahni.mjs` + `importy.mjs` (časť veľkej funkcie do vlastného súboru), `node tools/kod/mapa.mjs` (STRUKTURA.md sedí). Pred každým nasadením kontrola = 0.
- Nasadenie: `./tools_bump.sh; git add -A; git commit; git push; sleep 45; gh run list -L 1` (GitHub Pages).
- Skúšobná adresa /test ZRUŠENÁ (18. 12., používateľ: „zruš ten test, robme to v ostrom“) – nasadzuje sa priamo do ostrej verzie.
- Diagnostika (18. 12., 19. 12. aj `<zákazka>-celok.json` = všetko, obnova `vaznik-src/test/obnov.mjs`): používateľ má v ostrej verzii Ctrl+Shift+D = vybraný priečinok, kam sa po každom kroku zapisuje `<zákazka>-stav.json` (verzia, pohľad, kamera, posledných 40 krokov, celý stav zákazky). Pri chybe najprv prečítať tento súbor cez zariadenie (device_list_dir / device_stage_files), chybu zopakovať lokálne na tomto stave (vaznik-src/test, lokálne servery) a až po overení snímkou písať „hotovo“. Nikdy nehádať, čo klikal.
- Rýchlosť vs. chyby (18. 12., dohoda s používateľom): lokálne prostredie sa nespúšťa zakaždým odznova (servery a prehliadač bežia, medzi skúškami len obnoviť), ale každá zmena sa overí na jeho stave. Hotové skúšobné scenáre nepoužívať namiesto skutočného postupu (bojí sa chýb) – len ako doplnok. Aj vzhľadovú zmenu overiť snímkou. Viac drobností naraz áno, ale každú overiť zvlášť, nasadiť raz.
- Dáta zákaziek používateľa na testy: `/home/claude/vzdata/<ZK>/` (= /tmp/vzdata), nakreslené `sp.json`; test `SRC=26ZK000 ZK=NONE0000 NO3D=1 node vz.mjs "$PW" ./nakreslene.mjs` → snímky /tmp/nk; `node vaznik-src/test/prekryv.mjs /tmp/vzdata/<ZK>/sp.json` = kusy cez seba (musí byť 0). Nikdy do repa.
- Testy: `vaznik-src/test/README.md` (lokálne servery, prihlásenie, hotové kontroly spojov).
- Repo je VEREJNÉ: žiadne heslá, žiadne dáta zákaziek ani mená zákazníkov do repa.
