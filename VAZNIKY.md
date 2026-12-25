# Väzníky – výplň zmeraná na výrobných dátach

Pravidlá tvaru väzníka v appke a z čoho sú. Čísla sú počty kusov z výrobných súborov používateľa (len počty, žiadne údaje zákaziek).

## Námetok (N) a nárožný väzník (PN)
23. 12. používateľ: „námetky sa vygenerovali prečo takto divne?“ Zmerané na 469 námetkoch a 154 nárožných väzníkoch zo 41 zákaziek (`app/model/vyplnNametku.js`):
- **Krátky:** zvislica nad podperou a koncová zvislica pri nosnom väzníku – kým pole horného pásu medzi nimi nemá viac ako približne 1 500 mm.
- **Dlhší:** od podpery diagonála do stredu horného pásu a odtiaľ k päte koncovej zvislice.
- **Zdvihnutý koniec** (odkvap vyššie): zvislica nad podperou a diagonála od jej päty; krátky zdvihnutý má jednu diagonálu k vrchu koncovej zvislice.
- Nový kus **nepreberá ručne upravený tvar** zo starších pokusov, ktoré v projekte už nič nepoužíva. Tvar typu sa dá vrátiť tlačidlami „Výplň znova automaticky“ a „Pásy znova podľa strechy“.
- **Vždy sa oreže k nosnému a nárožnému** (24. 12.: „nemôže rezivo takto trčať do reziva“): horný pás, dolný pás aj zvislica skončia na jeho boku, pod uhlom úkosom – aj keď je čiara nakreslená ďalej alebo sa strecha zmení. Horný pás môže ísť ponad znížený nosný ďalej, keď sa klikne zreteľne za neho (150 mm a viac) alebo sa zadá „Horný pás za nosným“. Cez úžľabie námetok prechádza popod.
- Dolný pás skrátený v reze tak, že **nedočiahne na nosný väzník**, nahlási kontrola (23. 12. používateľ: „sú tie neštandardné námetky… na to si sa pozrel?“) a jedným klikom vráti tvar podľa strechy všetkým kusom typu.

## Rôzne výšky odkvapov a typ s horným pásom
23. 12. používateľ: „over si, či sa bude kresliť správne, ak budú rôzne výšky okapov… prejdi si aj typ s horným pásom“.
- Zdvihnutý koniec, ktorého zvislica stojí na podpere alebo visí na nosnom väzníku, má diagonálu **od päty zvislice hore** k prvému uzlu horného pásu – takto to má 230 z 234 zdvihnutých koncov v 50 zákazkách.
- Zdvihnutý odkvap bez vlastnej zvislice ju dostane nad vonkajšou podperou (aspoň dvojnásobok šírky diagonály).
- Stráži `vazniky.test.mjs`: 720 rôznych odkvapov (výška, sklon, uloženie na SP aj HP) a 16 valieb – nič cez nič, každý uzol podopretý.

## Uzly horného pásu pod valbou: zárez
23. 12. používateľ: „pozri si výkresy, mi to zväčša dávame vždy tak, že je zárez v hornom páse, aby diagonála netlačila kúsok reziva, ale aby pekne dosadla na celú plochu hrubšieho horného pásu“. Zmerané na výrobných súboroch 51 zákaziek (`app/model/zarez.js`):
- Zárez má **644 zo 666** uzlov, kde vodorovný pás prechádza pod šikmý. Prút ide až na spodnú hranu šikmého pásu, klin vodorovného sa zreže po jeho boku.
- Os prúta dosadá najviac v 0,55 výšky vodorovného pásu, zárez siaha najviac do 0,7 – appka dovolí 0,6 a 0,75, hlbší nespraví.
- Na uzle sa dá vypnúť (22 zo 666 uzlov ho nemá): šípka pri uzle alebo „Zárez v páse“ v paneli.
- Modrý bod šikmého pásu je na skutočnom rohu dreva, nie na priesečníku čiar (23. 12.: „ten modrý bod neviem, či je na dobrom mieste“).

## Zlomy, pätka a uzly
- **V každom zlome pásu je diagonála** (23. 12.: „tam, kde je zlom v spodnom páse, by mala byť tiež diagonála“) – aj pri vlastnej výplni. Styčníková doska tak chytí zlom aj prút. Pri oblúku nad 11 zlomov sa uzly len pritiahnu (OVERIŤ na skutočnom oblúkovom väzníku).
- **Pätka z jedného kusa** (23. 12.: „ak je tam iba kúsok reziva, to nie je dobre“): krátky vodorovný koniec zdvihnutého dolného pásu nad stenou nie je samostatný kus, šikmý pás ide až po koniec a na podpere má vodorovný zárez. Zárez najviac do polovice výšky pásu (STN EN 1995-1-1, 6.5.2; medza v národnej prílohe OVERIŤ).
- **Uzol ide vždy celý** (23. 12.: „ak sú 3 v jednom, tak nech to ide spolu… ak tam jednu nechcem, tak vymažem“): ťahanie bodu posunie všetky prúty, ktoré sa v ňom stretávajú; kto ide celý a kto sa zareže, sa pri tom nemení.
- **Krajná diagonála a koncová zvislica** majú bod na vonkajšej hrane (23. 12.: „pri krajnej diagonále majú bod na kraji… vedel som si to ku kraju pekne doladiť a presne osadiť“); ostatné prúty uzla sa oprú o ich vnútorný bok.
- **Rovnomerné miesta** (24. 12.: „iba naznačí, kde by boli symetrické body.. buď to využijem, alebo nie.. automatické rozmiestnenie samé od seba nechcem“): zapnuté ukážu na oboch pásoch značky, ktoré delia pole medzi pevnými miestami (konce, zlomy, podpery, koncová zvislica) na rovnaké diely približne po zadanej vzdialenosti. Dajú sa chytiť, výplň sa nemení (`app/model/rovnomerne.js`).
- **Celý prút** (24. 12.: „neviem naraz posunúť celý prvok, teda oba konce naraz“): bodka v strede vybratého prúta posunie oba konce po ich pásoch; čo je s ním v uzle, ide s ním; so súmernosťou aj druhá strana – uzol na osi sa rozdelí.
- **Začiatok úkosu** (24. 12.: „neviem sa chytiť konca úkosu“) je záchytné miesto pre prút, zvislicu aj meranie. Výplň ide najďalej po kratší bok zrezaného konca.
- **Úkosy** sa značia ako na výrobných výkresoch: pás od kratšieho boku po dlhší, šikmé čiarky = rez vidno spredu, vodorovné = rez je na zadnej strane (`app/model/znackyUkosov.js`).
- **Os súmernosti:** zmena, výber aj Delete platia pre obe strany a obe sa vyznačia; keď náprotivok nie je, vyznačí sa a zmení len jeden kus. Shift + klik = viac kusov naraz.
- **Delenie prepravnou výškou:** malý zvyšok nad delením čiapku nemá, väzník je hore rovno zrezaný a vrch sa doplní na stavbe – tak to má na výrobných výkresoch 5 typov (zvyšok 194 – 239 mm, 25 kusov); najnižšia skutočná čiapka má 350 mm. Panel povie, koľko vrchu ostalo bez čiapky, a „Deliť nižšie, s čiapkou“ nájde výšku, pri ktorej sa zloží.
- **Overené na skutočných strechách** (49 zákaziek, 2 300 väzníkov nakreslených na ich mieste): každý druh kusa spredu, zozadu aj v pôdoryse sedí s 3D (2 700 pohľadov, 7 miliónov bodov). Nový tvar alebo obmedzenie najprv vyskúšať na nich, až potom nahrať.
- Stráži `rez-uzly.test.mjs`, `rez-uprava.test.mjs`; zárez bol skúšaný na 1 080 väzníkoch rôznych valieb, nič cez nič.

## Podhľad: jeden tvar pre celú strechu
24. 12. používateľ: „zmenil som spodný pás väzníka.. potrebujem mať nejakú pomôcku, podľa čoho budem vedieť držať ten tvar aj pri ostatných väzníkoch.. lebo napríklad spodná hrana nárožáku aj námetkov musí končiť inde.. a oblúk by sa mal tiež zachovať“.
- Tvar dolného pásu môže patriť **celej streche** (rez → dolný pás → „Platí pre: Len V1 | Celú strechu“). Ukladá sa ako výška podľa vzdialenosti od steny, preto väzník, nárožný aj námetok končia presne na tej istej ploche stropu – nárožný má tie isté lomy, len √2-krát (podľa uhla) ďalej.
- Vzdialenosť od steny = výška pomocnej strechy so sklonom 45° nad líniou stien: pri rohu platí bližšia stena, v strede domu pokračuje posledná výška.
- Kus pásu kratší ako 600 mm sa spojí so susedným (najkratší kus, ktorý má na výrobných výkresoch zmysel, je v časti Pätka z jedného kusa); oblúk ostane oblúkom, len s menej kusmi.
- Typ, ktorý má mať pás iný, dostane „Len …“ – jeho vlastný tvar ostane uložený. Vlastník `app/model/podhlad.js`, stráži `podhlad.test.mjs`.

## Úpravy strechy po nakreslení krovu
24. 12. používateľ: „že si to nakreslíš a potom sa pokúsiš upraviť strechu a čo všetko tam ostane zle“. Strecha berie krov so sebou (`app/zakazka/krovSoStrechou.js`), už v náhľade pri ťahaní:
- **Stred radu stojí**, zmení sa len pole pri posunutej strane; konce väzníkov skončia znova na svojej strane obrysu.
- **Nosný väzník valby** (končia na ňom len kusy jednej strany) a **krajný väzník pri štíte** (do 1 m) idú so svojou stranou; nárožné, vejár a námetky pri rohu so svojím rohom; prvý väzník za vnútorným rohom s ním, keď ho roh obišiel.
- **Nárožný** si ľahne na nové nárožie; keď je vo vrchole väzník, jeho horný pás končí pred ním. Námetok, ku ktorému prišiel kút nosný × nárožný, ustúpi 150 mm zaň – to isté pravidlo má valbový koniec.
- **Zmizne** len to, čo na streche nemá miesto (valba zmenená na štít, kus, ktorého miesto zabral posunutý): povie to hlásenie s tlačidlom Vrátiť. Chýbajúce väzníky sa samy nedokreslia.
- Strecha posunutá alebo otočená vcelku posunie aj krov; zavetrenie ostáva medzi svojimi väzníkmi, väznica tesne pod krokvami (vlastná výška sa nemení).
- **Posunutá stena strechu sama neťahá:** hore sa ukáže „strecha ostala“ s tlačidlom Posunúť strechu; po ňom ide strana strechy aj krov (`strechaZaStenou.js`).
- **Overené na 46 skutočných strechách** (1 100 úprav: každá strana ± 400 mm, každý sklon + 5°, každá valba na štít): kusov, ktoré boli predtým v poriadku a po úprave by mali chybu, je pri 96 % úprav nula; bez prispôsobenia to bolo 35 %. Zvyšok sú krátke výklenky a šikmé strany – tam appka chybu ukáže červenou.
- Stráži `krov-so-strechou.test.mjs`. Nový druh kusa krovu pridať aj sem.

## Kreslenie a úprava (platí pre väzníky aj klasický krov)
23. 12. používateľ: „orto nie vždy fungovali, záchytné body boli čudné a vždy iné, hlavne ak som už niečo pridal a chcel upraviť“.
- **Orto je vždy rovno.** Bod pod kurzorom, ktorý leží vedľa, určí len dĺžku (vedie k nemu vodiaca čiara), smer nezmení. Nárožný, nárožná a úžľabná krokva idú po hrane strechy, orto ich nemení.
- **Celý kus z jedného miesta** (24. 12., `celyKus.js`): nad strechou vidno pod kurzorom tenkou čiarou celý kus, dva kliky na tom istom mieste (alebo klik a Enter) ho položia; klik, posun a klik sú vlastné dva body. Väzník ide cez dom po spáde, pod valbou rovnobežne s jej odkvapom, námetok od odkvapu po nosný, nárožný a úžľabná po celej hrane, krokva od nosného hore.
- **Záchytné body majú poradie** (`zakazka/prichytenieKrovu.js`): 1. rohy domu a čiary používateľa, 2. stredy strán, osi priečnych stien, hrebeň a nárožia, 3. líca, odkvap, podpery, 4. hotový krov (až pri druhom bode), 5. hrany a kríženia všetkého, čo pri kurzore vidno (`hranyPriKurzore.js`). To isté miesto kurzora chytí vždy ten istý bod, aj keď pribudnú väzníky. Číslo pri kurzore je vzdialenosť od rohu hrany, po ktorej kurzor ide (pri krove okraj strechy).
- **Vodiaca čiara** ide len z bodu, pri ktorom kurzor postál.
- **Ťahanie konca:** za kurzorom ide koniec, ktorý vidno. Kde ho niečo drží, ostane stáť a popis to povie (po okraj strechy, po zlom strechy, na pomúrnici, na PN1, kratší nejde) – model sa vtedy nezmení. Príliš krátky väzník sa neuloží.
- **Otočenie** (24. 12.: „neviem otočiť väzník“): koniec potiahnutý ďalej od čiary kusa (viac ako 14 px) ho otočí okolo druhého konca; konce ostanú na okraji strechy a na nosnom, popis ukáže uhol. Orto smer drží.
- **Prvý bod na odkvape** ukáže vzdialenosť od najbližšieho väzníka, od druhého suseda a od rohu okraja strechy – v tomto poradí (24. 12.: „väčšinou chcem zadávať skôr vzdialenosť od väzníka“); Tab prepína, číslo + Enter alebo klik položí presne. „Rovnomerne“ v paneli ukáže krížiky, ktoré medzeru medzi susedmi rozdelia na rovnaké diely najviac po zadanom rastri. Meria sa po čiare, po ktorej ide kurzor – pomocná čiara roh nemá.
- **Ťahanie stredu** posúva nabok; kus sa bokom priloží k rovnobežnému kusu, lícu steny a okraju strechy.
- **Krokva k boku námetku** (24. 12.: „radšej to pridávanie sprav zjednodušene na bok, ale nie automaticky“): po oboch bokoch námetku je čiara, na ktorej sa ho krokva dotýka, a na nej miesto, kde má začať – pred nosným sa prekrýva rovnako ako horný pás námetku za ním.
- Stráži `kreslenie-krovu.test.mjs` (náhodné kurzory, celé dráhy koncov, obrazovka 2D aj 3D).

## Zo skutočných striech (24. 12.)
24. 12. boli v appke nakreslené všetky steny a väzníky z 21 zákaziek; kde to nesedelo, opravil sa tvar. Odkiaľ je ktoré pravidlo:
- **Koniec väzníka vnútri domu ostane, kde je nakreslený.** Predĺži sa po okraj strechy, len keď je pri obryse domu (do 600 mm) – inak sa väzník po vnútornú stenu natiahol o 2,8 m.
- **Kút dvoch krídel** (`kutPresahu.js`): každý kus ide po svoj odkvap; keď sa dva stretnú v presahu, ide ďalej celý väzník a námetok mu ustúpi, z dvoch námetkov ten, ktorý je pred úžľabím.
- **Horný pás za nosným** (`zaNosnym.js`) skončí na boku väzníka, ktorý mu stojí v ceste a má pás v plnej výške (vrchol valby, hrebeň prístrešku). Väzník so zníženým pásom mu miesto necháva.
- **Pod hrebeňom** má väzník pás v plnej výške; nižší o krokvu je len pod rovinou, ktorá stúpa naprieč, aj keď je dom odklonený od pravého uhla (skutočné 1,3° a 11,3°).
- **Väzník môže skončiť aj na námetku** (kút pri úžľabí). Väzník ležiaci pozdĺž steny (prievlak prístrešku) námetky nezastaví.
- **Úžľabná krokva na väzníkoch** je 45 × 120 bez zárezu. Na výkresoch je niekde z kusov medzi väzníkmi (148, 155, 163) a niekde vcelku cez niekoľko (047), preto ju appka nakreslí vcelku a rozdelí ju až tlačidlo „Rozdeliť medzi väzníky“.
- **Krokva pri úžľabí** začína 200 – 480 mm za ním; patrí rovine, po ktorej stúpa, a po zmene strechy začne rovnako ďaleko od nového úžľabia.
- **Horný pás za podperou:** niektoré väzníky majú dolný pás len po nosný a horný ide o 170 – 625 mm ďalej (013, 018, 019, 025, 039). Appka to sama nerobí; v reze sa horný pás potiahne za svoj koniec.
- Úpravy strechy po nakreslení krovu (922 skúšok na týchto strechách): chybu malo predtým 44 % úprav, teraz 14 %. Zvyšok sú najmä krokvy, ktoré po posune nedosahujú po nový okraj, a krátke výklenky.

## Čo vidno v reze (25. 12. používateľ, jeho náčrt)
- **Krokva a pás nad väzníkom**, nosný väzník na konci námetku a nárožného, väznica, pomúrnica a horný prah drevenej steny sú prerezané drevo s uhlopriečkami. Kreslí sa ich skutočný prierez – šikmo prechádzajúci kus je v reze širší a skosený.
- **Zvyšok pod rezom:** šikmá krokva leží na hrane pásu, nie v jeho strede. V strede hrúbky je preto vyššie o polovicu hrúbky × sklon (45 mm a 25° = 10 mm) a pod prierezom je tmavší kúsok až po pás. Kde kus na páse naozaj neleží, ostane medzera – hneď vidno chybu.
- **Prút výplne** sa chytí presne pod stred krokvy, ktorá na páse leží – odtiaľ ide zaťaženie do väzníka.

## Čo je OVERIŤ
Výplň je tvar, nie posudok – prierezy, styčníkové dosky a potrebu stuženia určí až statika.
