# Mapa novej appky LNStatik (od 20. 12. 2026)

Adresa: https://app.lnstatik.sk (GitHub Pages) · server: https://lnstatik-jadro.lnstatika.workers.dev (Cloudflare Worker)

```
index.html                  vstup; prísna CSP (len vlastné súbory, server jadra)
app/
  predcitanie.js            súbory pracovného prostredia, ktoré si prehliadač po prihlásení vypýta naraz (píše tools/predcitanie.mjs)
  start.js                  rám appky: bez relácie → prihlásenie; potom načítavanie (prostredie + zoznam projektov) a rovno pracovné prostredie; #/nastavenia
  verzia.js                 verzia programu (zapisuje ju tools/zmeny.mjs pri nasadení; ukazuje ju Správca projektu)
  jadro/                    ── JADRO PRIHLÁSENIA (prehliadač) – nič mimo neho nepozná token ani kľúč zariadenia
    api.js                  spojenie so serverom, token relácie (len v tejto karte), volaj() pre ostatných
    zariadenie.js           kľúč zariadenia (ECDSA P-256, nevytiahnuteľný, v IndexedDB), podpis výzvy
    obrazovka.js            prihlasovacie kroky: meno+heslo → overovacia appka / kód / čakanie na schválenie; zmena hesla
  obal/                     ── OBAL okolo plochy (25. 12.): lišty, kruh, panely. Nič o stavbe nevie – spýta sa V (zakazka/volba.js), čo má ukázať, a klik mu odovzdá; rovnaký v 3D, 2D, reze, detaile, reporte aj na /test
    obal.js                 poskladá časti a povie, kam patria · sleduj.js prekreslenie len pri zmene, tlačidlo lišty · volne.js koľko plochy lišty a panely zakrývajú (celý pohľad v 3D, 2D, reze, detaile a reporte) · obal.css ich vzhľad
    horna.js                horná lišta: znak LN s ponukou, ikony, príkaz presne v strede, vpravo späť a dopredu vedľa skladu · podlazia.js podlažia ako výťah pod znakom LN · karta.js zbalené Listy v reporte · kruh.js Základy, Stavba, Strecha, Spoje a stĺpec nástrojov nad ním
    lista.js                lišta zvoleného nástroja alebo vybratého prvku: materiál, druh, kruh s obrázkom a rozmerom (koliesko.js), za čo sa drží, úpravy, pomôcky · spodna.js 2D kreslenie (vľavo) a úpravy (vpravo), vždy na tých istých miestach · kraj.js pravý okraj: karty panela, len podlažie, celý dom (v reporte stĺpec Vložiť so slovami) · pohlady.js 3D, 2D, Report
    podklad.js              podklady spodných líšt: tmavý pod 2D kreslením, sklený pod prvkom, obtekajú oba kruhy · tvary.js ich tvar ako cesta (len výpočet)
    panely.js               ľavý a pravý vysúvací panel, vždy rovnako veľké · ikony.js všetky ikony obalu a nástrojov (jedna sada, farbu dáva miesto)
  priestor/                 SKÚŠOBNÁ STRÁNKA app.lnstatik.sk/test (25. 12., bez prihlásenia): ten istý obal a scéna, nič sa nestavia · priestor.js vstup · volba.js čo je zvolené · nastroje.js vymyslené druhy a rozmery · priestor.css
  vykresy/                  VÝKRESY = tretí priestor vedľa 2D a 3D (listy papiera, PDF); rozhodnutia a zdroje: VYKRESY.md; načíta sa až pri otvorení
    vykresy.js              list, pohľad na papier, výber, prekreslenie · platno.js papier ako SVG · mys.js výber a ťahanie · kresli.js nástroje · chytanie.js prichytenie · akcie.js zmeny listu
    upravyListu.js          úpravy na liste (posun, kópia, zrkadlenie, otočenie, predĺženie, odsadenie, rozdelenie) – výpočty spoločné s plochou
    lista.js                čo má obal ukázať, kým je otvorený report (vľavo listy, dole kreslenie, vpravo stĺpec Vložiť) · ponuky.js malé zoznamy pri stĺpci Vložiť (pôdorys, prvok, 3D, tabuľka) · listy.js ľavý panel, jediný v reporte: výkresy, nastavenia otvoreného výkresu alebo vybratého prvku, späť, PDF · nastavenia.js obsah tých nastavení · riadky.js jeho riadky navyše · pisanie.js písanie priamo na liste · obraz3d.js 3D pohľad ako obrázok · uloz.js PDF do súboru, logo · pripravene.js list spočítaný a nakreslený dopredu
    straz.js                stráž „výkres = 3D“: každý pohľad sa porovná s modelom, nesúlad sa ukáže hneď
  zakazka/                  obrazovka zákazky (#/zakazka/<číslo>)
    zakazka.js              spája časti: obal, scénu, kreslenie, rez, report a okná; otvorí súbor projektu, späť / dopredu (Ctrl+Z / Y), ukladanie po zmene (0,4 s)
    volba.js                čo je zvolené a čo má obal ukázať (V): časť kruhu, podlažia, nástroje, lišta, panely, príkaz; rez, detail a report sem dajú svoj priestor · volbyNastroja.js lišta nástroja a vybratého prvku: materiál → druh → rozmer → poloha · obrazokMiery.js obrázok umiestnenia a veľkosti v kruhu (čo na ňom je: udajeObrazka.js) · pomocky.js chytanie, rovno, po uhloch, vodiace čiary
    oznamenia.js            panely obalu: oznamenia.js čo čaká na schválenie a čo je zle · prehlad.js čo je nakreslené · poznamky.js poznámky uložené v projekte · karty pravého panela: podlaziePanel.js Podlažie · prvkyPanel.js Prvky · hladinyPanel.js Hladiny · kontrolaPanel.js kolízie a chyby, oprava jedným klikom
    zobrazenie.js           čo plocha ukazuje a čo sa dá vybrať: druhy (skryť, zamknúť, len tento), len podlažie, aktívne podlažie a hladina
    materialy.js            vzhľad prvkov ako v starej appke: priesvitná sivá stena, plná sivohnedá pomúrnica, priesvitná strecha, ostré hrany · farbyPlochy.js farby plochy v tmavom a svetlom vzhľade · zem.js sieť bodiek a os v 0, 0, 0
    povrchy.js              povrch dreva, betónu, OSB, peny a ocele počítaný v grafickej karte · textury.js bohatý vzhľad materiálov (druhá sada, chystá sa popri práci; obrázky v app/textury/ kreslí tools/textury.mjs)
    model3d.js              skladá scénu z modelu: čo a v akej farbe sa ukáže (výber, zvýraznenie, kolízie, náhľad); kreslia murivo3d.js steny a pomúrnice · krov3d.js drevo krovu a značky · stena3d.js drevené steny, okná, dvere · strop3d.js · strecha3d.js strešné roviny · kresba3d.js
    tvary.js                sklad hotových tvarov: čo sa nezmenilo, ostane v grafickej karte (rýchle prekreslenie)
    kreslenie.js            nástroje na ploche: body, číslo + Enter, prichytenie, orto, uhol, výber, úchopy, krok späť počas príkazu · kreslenieStien.js reťaz a obdĺžnik stien · uchopy.js úchopy stien a pomúrnic · hlasenie.js veta hore na ploche (aj s tlačidlom)
    ── časti kreslenia (každá má svoj súbor): uchopyNaPloche.js kde úchopy sú a ktorý je pod kurzorom · sipkyRohov.js šípky v rohoch stien · pisanieTextu.js políčko textu na ploche · kreslenieStrechy.js návrh strechy s pásom pri kurzore · celyDom.js strecha a strop
                            jedným klikom dovnútra domu · vyberoveOkno.js okno výberu · rovnakePrvky.js dvojklik = všetky rovnaké
    popisy3d.js             značky a popisy prvkov v pôdoryse: písmo, farba, dve podlažia nad sebou nie cez seba
    presahy.js              presahy strán a sklony plôch strechy priamo na ploche: drobné čísla (klik, píš) a ťahanie okraja
    sklad.js                okno Sklad: kupovaná dĺžka, deliace body, prepravná výška, prierezy, výkaz na projekt (provizórne)
    doska.js                drevo krovu a stien ako teleso v scéne (steny a hrany počíta model/telesoDreva.js)
    pasStrechy.js           pás pri kurzore po uzavretí obrysu strechy: sklon, presah, odkvap
    obrazokOdkvapu.js       skutočný rez okrajom strechy v paneli (krokva, HP, SP)
    uchopyStrechy.js        úchopy strechy: roh, hrana, zlúčenie rohov, pridanie bodu
    prichytenie.js          body a hrany na prichytenie (rohy, stredy, na čiaru) všetkých viditeľných prvkov vo svojej výške, aj pomúrnica · hranyPriKurzore.js všetko, čo pri kurzore vidno: rohy a hrany kusov a miesta, kde sa dva kusy krížia (tvary dáva model/hranyKusov.js)
    nastaveniaPomocok.js    okno nad pomôckami (pravé tlačidlo alebo podržanie prsta): na čo sa kurzor chytá a krok uhla
    projektKarta.js         nastavenia projektu (okno z domčeka): Stavba · Sneh · Vietor · Stále / Premenné zaťaženia · Skladby · Spoje
    skladbyKarta.js         skladby v nastaveniach projektu: zoznam, úprava vrstiev, poradie ťahaním
    ponukaSkladieb.js       ponuka skladieb s obrázkami (projekt, pripravené, uložené v počítači), tlačidlo so skladbou v paneli prvku
    obrazokSkladby.js       obrázok rezu skladbou
    oplastenie3d.js         dosky po kusoch, debnenie, obklad, laty a rošty na ploche
    doskyPanel.js           riadky panela pre dosky: strany, formát, kladenie, sponky (stena, väzník, nástroj, vrstva skladby)
    diagnostika.js          diagnostika (voľba v Umiestneniach): posledných 200 krokov + projekt do <číslo>-stav.json, zápis po zmene, chyba hneď
    kreslenieKrovu.js       väzník, priečna väzba, väznica: čiara + rad po kurzor (náhľad aj výsledok), chytenie úzkeho dreva v pôdoryse · celyKus.js celý kus z jedného miesta nad strechou (tenká čiara pod kurzorom, dva kliky) · zaciatokKrovu.js vzdialenosti pri prvom bode na odkvape (najprv od najbližšieho suseda, od rohu posledná) a rovnomerné miesta medzi susedmi · klavesyPloche.js klávesy patria ploche, keď sa myš vráti z panela
    pasPonuky.js            pás s ponukou spojov nad lištami
    pamatKrovu.js           rozmery a rozostupy krovu ako naposledy (tlačidlo v paneli)
    pravyKrov.js            pravý panel krovu: rad, typ (spoločný pre všetky kusy), odpojenie, rozostup, osadenie strechy, dosadnutie väznice
    pravyKlasika.js         riadky klasického krovu: časti väzby, hrebeň a koniec krokvy, rad s plnými väzbami, konce väznice
    uchopyKrovu.js          úchopy krovu v pôdoryse: konce po čiare, stred kolmo · posunKrovu.js kus posunutý nabok (úchop stredu, nový rozostup) skončí znova na nosnom väzníku, nároží, v úžľabí alebo v hrebeni
    krovSoStrechou.js       po úprave strechy (obrys, sklon, štít) sa nakreslený krov prispôsobí sám – volá ho model/stav.js pri každej zmene a ťahanie strechy už v náhľade · narozneSoStrechou.js nárožné, vejár a námetok pri kúte · uzlabneSoStrechou.js úžľabné a krokvy, ktoré pri úžľabí začínajú · strechaZaStenou.js stena sa posunula a strecha ostala → tlačidlo Posunúť strechu
    susedia.js              vzdialenosti vybratého prvku na ploche, dajú sa prepísať; kláves + otvorí pás s kópiami · okolieVybrateho.js odkiaľ sa berú (krov aj ostatné prvky) · kopieVedla.js nové kusy krovu · mieryNaLici.js prvý bod steny na líci: vzdialenosti na obe strany · cislaBodu.js voľný začiatok steny (od stien) a jej koniec (dĺžka, koľko ostáva po stenu) · mieryKladenia.js čísla pri kladení stĺpa, pätky, komína a otvoru, tabuľka pri kurzore
    uchopyCasti.js          úchopy časti venca a základu pozdĺž steny
    pravyStena.js           pravý panel drevenej steny: typ (skladba rámu, vrstvy) spoločný pre všetky jeho steny, raster, panely, značka · vzoryStien.js výber rohu, styku a orámovania obrázkom (aj vlastné) · pamatStien.js štýl steny a rozmery otvorov ako naposledy
    uchopyOtvorov.js        úchopy okna a dverí: posun po stene, šírka; kóty počas ťahania
    zasah.js                čo je pod kurzorom (kresba, teleso) a vo výberovom okne
    polia.js                spoločné riadky panelov (číslo, dvojica, prepínač, nadpis časti)
    stylKresby.js           riadky vzhľadu kresby v paneli (typ čiary, hrúbka, farba, šrafa) – plocha aj výkresy
    vzorkovnik.js           okno so skupinami typov čiar a šráf, ukážky vzorov
    oknoVedla.js            okno otvorené tlačidlom vedľa panela alebo pod tlačidlom (vzorkovník, látky, skladby)
    uchopyKresby.js         úchopy kresby: vrchol, stred úseku, stred a polomer kruhu
    ciary.js                všetky čiary na ploche (hrúbka v px, hladké) – materiál a objekty
    text3d.js               text na ploche (textúra z plátna ostrá pri každom priblížení); písmo v app/spolocne/pismo.js
    kusyDruhu.js            aké kusy model má podľa úrovní, druhov a značiek a ako sa volajú (karta Prvky, hľadanie podľa značky) · ovladacRiadku.js ukázať · len tento · zamknúť
    pravy.js                riadky nástroja alebo vybratých prvkov: úpravy idú dole (spodnyPanel.js), parametre vpravo · kartaPrvku.js poskladá z nich kartu Prvok a karty súčastí · bezVyberu.js karta Prvok, keď nie je nič vybraté
    pravyMurivo.js          panel murovanej steny: materiál, rady, veniec, preklady, základ
    beton3d.js              betón, preklady, základy a murované stropy na ploche · oblastKurzora.js uzavretá plocha pod kurzorom (šrafa)
    panel.js                okno nad plochou (panely aj Správca projektu): stmavenie, okno v strede, hlavička, ×, Esc, klik mimo
    spravca.js              Správca projektu: Projekt (údaje + nový projekt) · Otvoriť · Import · Umiestnenia · Licencie (len správca); bez projektu sa nedá zavrieť; verzia
    otvorit.js              karty Otvoriť (projekty .lns), Import (zákazka → .lns) a Umiestnenia (priečinky v PC)
    druhyNastrojov.js       čo sa pri ktorom nástroji ponúka: druhy, rozmery, polohy (údaje)
    kolieskoVolieb.js       Shift + koliesko = poloha (líce, bod vloženia), Ctrl + koliesko = ďalší rozmer
    stredMedzi.js           stred medzi dvoma prvkami pri kreslení a ťahaní (plocha aj výkres)
    vodiace.js              bod pri kurzore pri kreslení a ťahaní: prichytenie, pevný smer (orto, uhol, kolmica, os úchopu), Shift a Ctrl, vodiace čiary – plocha, výkres aj rez · prichytenieKrovu.js záchytné body krovu (obrys domu, strecha, nakreslený krov) s poradím dôležitosti
    nastroje.js             zoznam nástrojov po častiach (Základy, podlažie, Strecha, Kresba, Úpravy) v poradí, ako sa stavia – pre stĺpec, spodnú lištu aj príkaz
    koliesko.js             rozlíšenie kolieska myši a touchpadu (posun dvoma prstami / roztiahnutie prstov)
    prsty.js                pohľad prstami na tablete: jeden otáča, dva posúvajú, približujú a krútia; pero = ľavé tlačidlo myši, dlaň sa neráta (plochu zapína voľba dotyk v scena.js); prstyKresby = to isté pre rez, detail a report
    scena.js                pracovná plocha – jedna scéna (Z hore, m), pohľad 3D (otáčanie) a 2D (zhora); kreslí sa len pri zmene; klik, bod na rovine, zásah · celyPohlad.js celý model presne uprostred voľného miesta medzi lištami
    medze.js                rozumné medze pohľadu (model sa nedá odsunúť ani oddialiť preč) – scéna aj rez
    okolie.js               ako ďaleko je najbližší prvok v okolí kurzora (približovanie)
    chyby.js                zber nálezov kontroly (kolízie a chyby po sekciách) · strazca.js nová chyba hneď pri kreslení
  detail/                   okno detailu cez celú plochu: detail.js pohľad, myš, klávesy a uloženie (spoločné) · stenovy.js roh a styk drevených stien s kresba.js (pôdorys s doskami a kótami) a panely.js · otvorovy.js orámovanie okna a dverí s kresbaOtvoru.js (pohľad na stenu) a panelyOtvoru.js · riadky.js riadky panelov spoločné pre všetky
  rez/                      rez väzby = vlastný priestor cez plochu (dvojklik na väzník, väzbu, väznicu, drevenú stenu)
    stena.js                pohľad na drevenú stenu: rám s kótami a číslami kusov, úpravy stĺpikov a otvorov · stenaBok.js jeho nastavenia vpravo
    stenaKusy.js            kreslenie a úchopy prahu, prekladu, priečky, rozpery, diagonály a voľného kusu v pohľade na stenu · stenaKusyBok.js ich panel
    stenaVystuz.js          nástroj Výstuž poľa (jeden klik = celý tvar vzpier) a jeho panel
    osi.js                  osi reziva orezané na vlastné drevo
    tvarPasu.js             tvar celého pásu jedným klikom (rovný, špic, rovina, oblúk; horný aj oblúk) · podhladRezu.js spodný pás pre celú strechu (Platí pre), zmena v reze sa zapíše do strechy
    sumernost.js            os súmernosti: každá zmena aj na druhej strane (väzník aj priečna väzba)
    rez.js                  pohľad, nástroje (prút, zrkadliť, rovnomerné miesta, meranie), výber aj viacerých kusov · druhy.js úchopy a zmeny modelu · prichytenie.js · kresba.js · pudorys.js malý pôdorys
    presne.js               presné čísla pri bode v ruke (Tab) · kotaPis.js prepísanie kóty a sklonu klikom · mazanie.js Delete v reze
    info.js                 panel rezu a steny vpravo, časť Údaje: hodnoty a výpis kusov (klik ich vyberie) · bok.js časť Nastavenia nad ňou · rez.css vzhľad rezu, steny aj detailu
  prvky/                    obrazovka ďalších druhov prvkov a úprav (rozhranie v prvky.js): stlp.js · nosnik.js · komin.js · stresneOkno.js · prut.js · otvor.js okno a dvere · strop.js strop · usecka.js prvok medzi dvoma bodmi (voľný pás a veniec) · poKraji.js kreslenie po osi alebo po kraji · obdlznik.js body v strede a na bokoch (stĺp, pätka, komín, otvor v strope), otvor v strope, výlez; vymena.js = riadky výmeny v paneli komína a okna; premeny.js Posunúť, Kopírovať, Zrkadliť, Otočiť · poCiare.js Predĺžiť, Odsadiť, Rozdeliť · meranie.js
  model/                    ── MODEL (čisté výpočty v mm, bez kreslenia)
    rovina.js               rovinná geometria (priesečník, vypuklosť, orezanie polrovinou)
    steny.js                telesá stien a pomúrnic: roh L pokos, T, uzol (rovná dvojica prechádza, inak pokos medzi všetkými)
    pamat.js                pamäť výsledkov: rovnaké vstupy = hotový výsledok (tvar väzníka, rám steny, tvar strechy, telesá stien) – spoločný, nemeniť
    kostra.js               strecha z rovín pre ľubovoľný obrys, rôzne sklony a výšky odkvapu (stúpajúca hladina) · obrysDomu.js obrys domu zo stien (strecha jedným klikom)
    premena.js              posun, otočenie, zrkadlenie všetkých druhov prvkov · ciaraPrvku.js čiara prvku: predĺžiť, odsadiť, rozdeliť, spojiť
    kontrola.js             chyby pri kreslení po sekciách s opravou (medzery, krivé steny, obrys strechy, kóty) + kontrolaDrevodomu.js, kontrolaVaznikov.js, kontrolaKrovu.js
    urovne.js               úrovne stavby: Základy · podlažia · Strecha, čo na ktorej je a čo je jej podklad · podlazia.js zmeny podlaží (výška, kópia, presun, zmazanie)
    bodVlozenia.js          deväť bodov prierezu stĺpa a pätky · prekrytie.js dva pôdorysy cez seba · odlozene.js čo zo steny na čas zmizne a vráti sa
    ── drevodom (rozhodnutia, čísla a zdroje: DREVODOM.md) – KNOW-HOW, časom na server
    typSteny.js             typ drevenej steny (skladba rámu), predvolené typy a medze hodnôt
    ram.js                  rám jednej steny z pravidiel typu: konce, otvory, styky, raster, prah a vrch, chyby · rohySteny.js hotové detaily rohov a stykov · detailSteny.js zápis detailu a kde ležia jeho kusy · podorysDetailu.js pôdorys, drevo pod doskami, dutiny · upravyDetailu.js úpravy vlastného detailu · ramOtvoru.js druhy orámovania okna a dverí · detailOtvoru.js zápis orámovania a kde ležia jeho kusy · upravyOtvoru.js úpravy vlastného orámovania · osKusa.js od čoho sa kus meria a kam ho posunie ťahanie (spoločné) · vlastneDetaily.js vlastné detaily v projekte: kontrola, nový, kde je použitý (dôvody a zdroje: DETAILY_STENY.md)
    rolaSteny.js            obvodová / vnútorná a nosná / nenosná stena, drevená aj murovaná
    drevostena.js           drevené steny v modeli: rámy (s pamäťou), rohy, značky AW / IW, čísla kusov, panely, kontrola
    upravyRamu.js           ručné úpravy rámu (len odchýlky): stojka pridaná, posunutá, zrušená, vrátená
    kusySteny.js            vlastné prahy, preklady, priečky, rozpery, diagonály (doska, vzpera, páska) a voľné kusy steny: tvar, zárezy, preplátovanie, prerušené stĺpiky – KNOW-HOW
    vystuzPola.js           výstuž poľa steny: tvary (vzpera, dvojica, kríž, pásiky, kosoštvorec, mreža), ktoré pole a kam vzpery – KNOW-HOW
    nazvyDreva.js           názvy drevených častí steny (stĺpik, dolný a horný prah, rozpera…), zdroje NAZVOSLOVIE.md · kotySteny.js osové vzdialenosti, svetlé medzery a výšky na kóty steny
    stuzenieSteny.js        čo stenu drží proti zošikmeniu, návrh diagonál, rozpery pod styk dosiek – KNOW-HOW
    castiSteny.js           čo sa meria po čiare steny (otvory, vlastné stojky, rohy): obrátenie, rozdelenie, spojenie
    otvory.js               okná a dvere ako časť steny (murovanej aj drevenej); držia miesto pri zmene dĺžky
    miestoOtvoru.js         kam sa otvor zmestí a od čoho sa meria (roh, priečna stena, iný otvor)
    oplastenie.js           vrstvy steny podľa skladby alebo vlastného opláštenia: kam siahajú, m²
    dosky.js                OSB a preglejka v modeli: kde sú (stena, väzník, strop, strecha), kusy s číslami, sponky, súhrn
    vyskaDosky.js           ako doska sadne na výšku steny: celá, skrátená alebo so stykom; výšky, pri ktorých ostane celá – KNOW-HOW
    kladenie.js             rozloženie dosiek na ploche (škáry, prvý styk, otvory, šikmé kraje) a sponky na dreve – KNOW-HOW
    rezanie.js              rezný plán: z koľkých dosiek sa kusy narežú, šikmé proti sebe, odrezky a výrezy – KNOW-HOW
    vykazDosiek.js          výkaz dosiek a lát celého projektu (Sklad)
    latky.js                látky do skladieb: šrafa, hrúbka, objemová tiaž; čo z nich sa kreslí v modeli (drevo, OSB, preglejka)
    skladba.js              skladba konštrukcie po vrstvách, pripravené skladby, tiaž a popis (čísla: SKLADBY.md)
    skladbyProjektu.js      komu skladba v projekte patrí (typ steny, stropu, strecha), pridanie, zmena, zmazanie, premena starších
    tvarSkladby.js          rez skladbou so šrafami – obrázok v paneli, na karte aj na výkrese
    latovanie.js            laty, kontralaty a rošt zo skladby ako telesá v modeli
    strop.js                strop a otvor v strope ako prvky: typ, drevá, podpery, návrh pri kreslení; výlez medzi väzníkmi
    stropnice.js            rozloženie stropníc do obrysu: čelá, krajné, pri otvoroch, raster, výmeny
    ── murovaný dom (rozhodnutia, čísla a zdroje: MUROVANY.md) – KNOW-HOW, časom na server
    murivo.js               murovaná stena: materiál, veniec, preklady a základ ako časti steny, nosné steny, ich telesá · tvarnice.js materiály, hrúbky, moduly · veniec.js betón, výstuž, hmotnosť
    preklady.js             preklad nad otvorom podľa materiálu, hrúbky steny a svetlosti (druh, kusy, dĺžka, uloženie, izolácia)
    zaklady.js              základový pás pod stenou, pätka, základová doska; základová škára a nezámrzná hĺbka · stojiNa.js na čom stojí stena a stĺp: na podlahe, bez dosky až na základe
    castiPoStene.js         veniec a základ po častiach pozdĺž steny · liatyBeton.js ich časti ako samostatne vyberateľné prvky
    stropDoska.js           murovaný strop: železobetónová doska alebo keramické nosníky s vložkami, veniec v hrúbke stropu
    profily.js              oceľové profily a materiál nosníkov a stĺpov · otoceny.js obdĺžnik prvku otočený v pôdoryse (pätka, stĺp, otvor)
    kontrolaMuriva.js       čo na murovanej stavbe nesedí a prečo · vykazMuriva.js výkaz muriva, prekladov, betónu a výstuže
    ── stuženie väzníkov (druhy, čísla a zdroje: STUZENIA.md) – KNOW-HOW, časom na server
    stuzenie.js             štyri druhy latiek (PZDP, DZDiag, PZDiag, PZHP) po väzníkoch, cez ktoré idú: miesto, dĺžky, nadviazanie, výpis, čo nesedí
    kolizieLatiek.js        latky stuženia v priestore: prienik so stenou, iným drevom a medzi sebou
    obrys.js                spoločný obrys telies, ktoré sa dotýkajú – v styku stien bez plochy a čiary navyše (aj telesá rôznej výšky)
    strecha.js              strešné roviny z obrysu ľubovoľného tvaru (krídla, úžľabia): sklon / štít / polvalba pri hrane, presah; plochy ako vyberateľné časti
    podklad.js              čo je na čiare väzby nad ňou (strecha) a pod ňou (steny, pomúrnice)
    vaznik.js               väzník: tvar zo strešnej roviny a uloženia (pásy, uzly, výplň), značky
    rad.js                  rad rovnobežných kusov: rozostup ako číslo alebo zoznam polí (1000 5×840 1000), zvyšok na konci / v strede / rovnomerne
    valba.js                valbový koniec: strany a rohy, pokiaľ siaha nárožie · zmenaObrysu.js čo sa stalo s obrysom strechy (kam išiel roh a strana) · susedia.js čo je vedľa kusa krovu
    vzdialenosti.js         vzdialenosti prvku k okoliu v pôdoryse (steny, stĺpy, nosníky, základy, komín, otvor v strope) – osi alebo hrany
    kontrolaVaznikov.js     čo na väzníkoch nesedí a prečo: veta a tlačidlo s opravou · kontrolaPomurnic.js krov na murive bez pomúrnice
    predlzPom.js            pomúrnice vytiahnuté pod krajný väzník v presahu štítu
    styk.js                 styk diagonál na hrane pásu (kto ide celý, kto sa zareže, čo ide uzlom) – zmerané na skutočných väzníkoch
    tvarVaznika.js          tvar väzníka: pásy (lomy, presahy), uzly, výplň – automatická aj upravená v reze
    druhy.js                čo prvok krovu je podľa predpony typu: V · N · PN · K · KR · NK · P · W · GL
    podValbou.js            horný pás pod valbou: nižší vodorovný, šikmé ponad neho
    zarez.js                zárez vodorovného pásu pod valbou, aby diagonála dosadla celou plochou na šikmý (zmerané na výrobných súboroch: VAZNIKY.md)
    podhlad.js              spoločný tvar spodných pásov celej strechy: výška podľa vzdialenosti od stien, vo valbe sa zatvorí (V, PN aj N)
    patka.js                pätka zdvihnutého dolného pásu z jedného kusa · vyplnZlomov.js diagonála v každom zlome pásu aj pri vlastnej výplni · rovnomerne.js miesta rovnako ďaleko od seba, najviac po zadanom rastri (len ukázané – uzly v reze aj medzera medzi kusmi krovu)
    vyplnNametku.js         výplň námetku a nárožného väzníka podľa dĺžky (zmerané na výrobných dátach: VAZNIKY.md)
    tvarTypu.js             tvar typu väzníka upravený v reze (pásy, výplň) a návrat na automatický
    podStrechou.js          horný pás orezaný po všetkých rovinách nad sebou · schody.js dolný pás na stenách rôznej výšky
    nadvaznost.js           pokles pod rovinou, zlomy strechy, skrátenie námetku / nárožného prvku po nosný väzník alebo nárožie · zaNosnym.js pokiaľ ide ich horný pás za nosný a čo mu stojí v ceste · kutPresahu.js ktorý kus ide po odkvap v kúte dvoch krídel · koniecKrokvy.js krokva na väzníkoch skončí na boku väzníka, cez ktorý by išla; úžľabnú rozdelí medzi väzníky až tlačidlo
    ukosy.js                zvislé šikmé rezy koncov (nárožie, roh strechy) · znackyUkosov.js ich značky v reze a na výkrese · telesoDreva.js drevo ako uzavreté teleso (steny lícom von, hrany, objem)
    ciapka.js               delenie podľa prepravnej výšky: rezivá pod čiapkou
    delenie.js              delenie pásov na kusy z kupovaného reziva (4 970, 4 470 …) – KNOW-HOW, časom na server
    vykaz.js                výkaz reziva z modelu
    cislovanie.js           značky ako na výkresoch: rovnaký tvar = jedna značka, opačné úkosy .1 / .2, iný tvar = ďalšie číslo
    cisloPrvku.js           značka ostatných prvkov (S1…): číslo prvku alebo vlastná, ktorú napísal používateľ
    rovnakeKusy.js          čo sa mení spolu: kusy krovu s rovnakou značkou, ostatné sa nepohnú (typy sa podľa toho samy rozdelia)
    znacky.js               miesto značky väzby v pôdoryse (mimo stien a krížení)
    miestaDreva.js          kde má prvok bodky: konce a stred na jeho viditeľnom dreve · miestaZnaciek.js rozmiestnenie značiek tak, aby neležali na iných prvkoch, značkách spojov ani na sebe (plocha aj výkres) · ramy.js miesto, ktoré zaberá popis, značka alebo drevo, a ako hlboko sa prekrývajú
    znackyPrvkov.js         texty v pôdoryse: značka väzby (V1, V1a / V1b), steny (AW01), popis stropu – plocha aj výkresy · znackaOtvoru.js značka okna a dverí
    hranyStrechy.js         hrany strešných rovín s výškou (prichytenie, pôdorys na výkrese) · hranyKusov.js hrany, rohy a steny kusa zhora aj v priestore (chytanie na všetko, čo vidno)
    panel.js                panely v rovine strechy: zavetrovací väzník W, rebrík GL
    pasy.js                 lomené čiary pásov a orezanie dreva medzi ne
    odkvap.js               výška odkvapu od vrchu steny: krokva / HP / SP ↔ výška roviny (dz)
    kopia.js                kópie prvkov (C)
    pruty.js                prúty nakreslené v reze: konce na pásoch, orezanie v uzloch
    krov.js                 klasický krov (podklady a rozhodnutia: KROV.md): typy K, KR, NK, UK, P a zloženie; osadenie strechy, dosadnutie väznice
    vazba.js                tvar väzby a krokiev (zárez, koniec v presahu, hrebeň) · castiVazby.js hambálok, klieštiny, trám, stĺpiky, vzpery · vaznica.js väznica so stĺpikmi a pásikmi
    konceKrokiev.js         konce krokiev na nároží, v úžľabí a v hrebeni (kto ustúpi) · plneVazby.js plné a prázdne väzby v rade
    otvorStrechy.js         otvor v strešnej rovine pre komín a strešné okno · vymena.js prerušenie krokiev a výmeny · odstup.js drevo pri komíne · kominVStrope.js otvor v drevenom strope pre komín · podorysDreva.js pôdorys jedného dreva, prekryv a vzdialenosť
    podopretie.js           čo na čom leží: stĺp pod nosník, nosník pod krov, koniec nosníka v stene
    kontrolaKrovu.js        čo na krove nesedí a prečo: veta a tlačidlo s opravou (ukazuje ju okno kolízií)
    prierez.js              čo cudzie ide rovinou prvku (krokva nad väzníkom, nosný väzník, výmena, stĺp, komín, okno) – pre rez aj výkres; uhlopriečky a zvyšok pod rezom
    prvky.js                ďalšie druhy prvkov a ich spoločné rozhranie: stlp.js · nosnik.js · komin.js · stresneOkno.js · prut.js
    dreva.js                všetky drevá krovu v jednom tvare (kreslenie, výber, kontrola prienikov, rez), typy V / K / P
    stav.js                 jediné miesto, ktoré mení model; späť / dopredu (najviac 100 krokov)
    upravy.js               úpravy stien: posun konca (úchop), posun líca, hrúbka s lícom na mieste, os z líca, napojenie na roh líca inej steny – rohy ostávajú spojené
    kresba.js               kresba: čiara, obdĺžnik, kruh; štýl (hrúbka, farba, typ čiary s popisom, mierka typu), čiarky podľa vzoru
    koty.js                 kóty spolu: slabé čiary bez kríženia, úrovne a rozostup, reťaz
    kresbaTvary.js          oblúk, šrafa, pomocná, kóty (dĺžková, uhlová, polomer), popis, text, výšková kóta – čo sa z bodov kreslí
    typyCiar.js             typy čiar: vzory, značky, tvary (základné, stavba, terén, siete)
    srafy.js                šrafy materiálov podľa noriem (betón, murivo, drevo, izolácie, zemina, povrchy)
    oblast.js               najmenšia uzavretá plocha okolo bodu (šrafa klikom dovnútra)
    ── popisy prvkov (zvyklosti a zdroje: KRESBY.md)
    oznacenie.js            aké označenie patrí prvku a jeho častiam (veniec, preklad, základ, stena, drevo, oceľ, stuženie)
    kotvaPopisu.js          popis drží prvok: text sa prepíše po zmene modelu · miestoPopisu.js miesto bez prekrytia textov, kót a čiar
    pomurnica.js            pomúrnica ako samostatný prvok: naviazaná na stenu, po ručnej úprave vlastné kusy (posun, konce, rozdelenie, naviazanie späť)
    kolizie.js              všetky plné telesá modelu + kontrola prenikania (teleso v telese = chyba, s dôvodom)
    zmazanie.js             zmazanie vybratých prvkov (steny, strechy, kusy pomúrnice) – jeden vlastník pre Delete aj tlačidlo · rohObrysu.js pridanie a zmazanie rohu obrysu, či sa nekríži · zmazaneKusy.js kusy väzby zmazané v reze
    vykresy/                výkresy – čisté výpočty: udaje.js (čo je v projekte, formáty, mierky, čiary) · zdroj.js → podorys.js, prvok.js, priestor.js (geometria pohľadu; zakryvanie.js poradie, body.js body na kótovanie)
                            → pohlad.js, kresbaListu.js, tabulka.js (skladbyListu.js = skladby, doskyListu.js = nákres a výkaz dosiek, rezný plán, murivoListu.js = vence, preklady, základy a šrafy stien, stuzenieListu.js = čiary, rezy a výpis stuženia, popiskyCiar.js = značky pozdĺž čiar bez prekrytia, popisyListu.js = popisy prvkov na liste, oblastListu.js = hranice šrafy klikom), peciatka.js (tvary v mm papiera; styl.js vzhľad, pismo.js šírky textu, tvary.js) → list.js (vrstvy listu; miesto.js kam ich dať, nazov.js názov a mierka nad pohľadom) → obrazovka alebo pdf.js
  projekt/                  ── SÚBOR PROJEKTU (.lns) – vlastný tvar LNStatik, otvorí ho len appka
    zadanie.js              zadanie projektu (údaje karty Projekt) – kontrola hodnôt, súčet tiaže skladby; bez hodnôt z noriem
    subor.js                zbal / rozbal: hlavička „LNS“, verzia, SHA-256 (poškodenie), obsah gzip + premiešaný
    model.js                obsah projektu: podlažia, hladiny, prvky (stena, strecha); predvolené hodnoty na jednom mieste
    zakazky.js              zoznam zákaziek a projektov z priečinkov + údaje zo servera; pripravZoznam počas načítavania
    ulozisko.js             disk: nový projekt (priečinok „číslo názov“ + číslo.lns, nikdy neprepíše), import zákazky, otvorenie a uloženie súboru
  obrazovky/
    nastavenia.js           koliesko (len správca): Vitajte · Zariadenia (schváliť / zamietnuť / odobrať) · Skratky
  spolocne/
    okno.js                 vyskakovacie okno s formulárom (Zrušiť, Esc, klik mimo, chyba ako veta) – jediné pre celú appku
    pisanka.js              políčko na písanie textu priamo v kresbe (plocha aj výkres)
    priecinok.js            priečinky v PC: Projekty a Projekty LNStatik (.lns) (pamätá IndexedDB), zákazky do hĺbky 3 + súbor .lns v nich
    skratky.js              Skratky (nastavenia): pravé tlačidlo = Enter, pravé = posledný príkaz; pamätá tento počítač
    napoveda.js             nápoveda po ukázaní: text je v title („Názov – krok; krok“), jeden vlastník pre celú appku
    nacitanie.js            obrazovka načítavania po prihlásení (logo, pás priebehu, krok) – projekty sa ukážu až hotové
    ui.js                   h() – stavanie obrazovky len cez text (nikdy HTML z reťazca), ikony, QR ako SVG
    plynule.js              plynulé približovanie a posun pohľadu (plocha, rez, výkresy)
    ostre.js                ostré obrázky z čiar na každom monitore: hrúbka a rohy na celých bodoch, prekreslí ich pri zmene zväčšenia (ikony, kruh, obrázok v strede, drobné obrázky panelov)
    vzhlad.js               tmavý / svetlý vzhľad (pamätá počítač) · vzhlad.css farby, rozmery a písmo pre celú appku – jediné miesto, kde sa dajú zmeniť
    styl.css                spojí štýly častí (vzhlad, obal, zakazka/plocha.css, zakazka/panely.css, rez/rez.css, vykresy/vykresy.css) a má štýl prihlásenia, nastavení a okien
  spolocne/idb.js           trvalé úložisko v počítači (IndexedDB): priečinky, knižnica skladieb
  vendor/qrcode.js          qrcode-generator 1.4.4 (MIT) – QR pre overovaciu appku
  vendor/three.module.min.js knižnica three r170 (MIT) – 3D / 2D plocha zákazky
  vendor/ciary/              hrubé čiary z knižnice three r170 (MIT) – kresba
  vendor/RoomEnvironment.js  okolité svetlo z knižnice three r170 (MIT) – vzhľad prvkov v 3D
  vendor/pismo/              písmo Geist do PDF (OFL): súbory písma a šírky znakov; vyrobené z vendor/fonts
api/                        ── SERVER (Cloudflare Worker „lnstatik-jadro“)
  src/index.js              prijme požiadavku: povolený pôvod, veľkosť, JSON; pošle ju jadru alebo projektom; bezpečné hlavičky
  src/jadro/                ── JADRO PRIHLÁSENIA (server) – jediné s databázou lnstatik-jadro
    jadro.js                postup prihlásenia, relácie, zariadenia, zámky, správa (schvaľovanie)
    krypto.js               heslá (HMAC + PBKDF2), šifrovanie tajomstva appky (AES-GCM), porovnanie v konštantnom čase
    totp.js                 overovacia appka (RFC 6238)
    zariadenie.js           overenie podpisu zariadenia, odtlačok kľúča
  src/projekty.js           zoznam projektov (len čítanie databázy projektov „lnstatik“)
  migrations/               tabuľky jadra
  test/vykresy.test.mjs     výkresy: údaje, mierky, kóty, zakrývanie, pečiatka, PDF a postup v prehliadači (len výpočty: … vypocty) · kreslenie-listu.test.mjs kreslenie a úpravy na liste ako na ploche · nastroje-listu.test.mjs oblúk, pomocná čiara, meranie, uhlová kóta, polomer, rozdelenie · rozborPdf.mjs zachytí a rozoberie PDF pre testy
  test/jadro.test.mjs       39 kontrol servera vrátane útokov (npm test)
  test/appka.test.mjs       celý postup v prehliadači + snímky /tmp/appka-*.png
  test/krov.test.mjs        klasický krov: výpočty, celé strechy bez kolízií, kreslenie v skúšobni (--vypocty = bez prehliadača) · krov-modely.mjs vymyslené domy
  test/drevodom.test.mjs    drevodom: výpočty (rám, rohy, otvory, strop, vrstvy, kontroly) a skúška v skúšobni; len výpočty = `vypocty` · detaily-steny.test.mjs vlastné detaily rohu a styku: hotový ako vlastný = ten istý rám, okno detailu, pamäť počítača · detaily-otvoru.test.mjs vlastné orámovanie okien a dverí: to isté a tisíce náhodných úprav (drevo cez drevo, drevo v otvore) · ramovanie.test.mjs druhy rohov, stykov a orámovania, nástroje prah, preklad, priečka · uprava-steny.test.mjs kusy steny v pohľade na ňu · panely-rezu.test.mjs údaje vľavo, nastavenia vpravo
  test/nametky.test.mjs     námetok a krokva sa orežú k tomu, na čom končia · krov-detaily.test.mjs detaily krovu zo skutočných striech (koniec vnútri domu, väzník v ceste, úžľabná, krokva pri úžľabí) · cisla-krovu.test.mjs vzdialenosti pri začiatku, klávesy ploche, otočenie koncom (2D aj 3D)
  test/kreslenie-krovu.test.mjs orto vždy rovno, stále záchytné body, úchopy po svojej osi, body v reze · krov-so-strechou.test.mjs úpravy strechy po nakreslení krovu (valba, L, sedlo; v appke ťahanie, hlásenie, krok späť) · vkladanie.test.mjs okná, dvere a začiatok steny: stred, úseky, číslo na obe strany · chytanie.test.mjs chytanie na hrany, rohy a kríženia všetkého v 2D aj 3D · rychle-kreslenie.test.mjs celý kus dvoma klikmi, poradie vzdialeností, rovnomerné miesta (valbove-konce.mjs, kridlo.mjs a ciste.mjs postavia krov pre testy)
  test/lista.test.mjs       obal: poradie nástrojov, pevné miesta, stredy, panely, podlažia, materiál a rozmer v lište, koliesko so Shift a Ctrl, poznámky · ostrost.test.mjs ikony a čiary líšt ležia na bodoch obrazovky pri každom zväčšení · rozlozenie.test.mjs jedno rozloženie všade (3D, 2D, rez, stena, detail), report s listami a stĺpcom Vložiť, okienka pri paneli, vzhľad, prehľad, tablet prstom · prsty.test.mjs dva prsty, jeden prst, ťuknutie a pero v reze, detaile a reporte
  test/rez-uzly.test.mjs    zárez, úkosy, krajný a celý prút, rovnomerné miesta, výber viacerých v reze · rez-uprava.test.mjs úpravy bodov, presné čísla, Delete v reze · mazanie.test.mjs Delete na ploche a výkrese
  test/telesa.test.mjs      každé drevo je uzavreté teleso s presným objemom (kontrola-telies.mjs – aj po každom kroku diagnostiky) · vykres-prepnutie.test.mjs výkres bez čakania, 3D pohľad sa nepohne · prekrytie-listu.mjs čo sa na liste prekrýva
  test/model.test.mjs       výpočty modelu · oplastenie.test.mjs dosky, sponky, rezný plán · murivo.test.mjs murovaný dom · stoji-na.test.mjs stena a stĺp bez dosky po základ (3D, výkaz, výkresy) · stuzenie.test.mjs latky stuženia · kresby.test.mjs čiary, šrafy, texty · popisy.test.mjs označenie prvkov a miesto popisov · skladby.test.mjs skladby · uprava-steny.test.mjs priečniky, diagonály a úprava steny v 3D · subor.test.mjs súbor .lns · vazniky.test.mjs väzníky · upravy.test.mjs úpravy, kontrola a rýchle kreslenie (aj v skúšobni) · rychle.test.mjs rýchlo = pomaly a 3D = 2D · spoje.test.mjs spoje (spoje-modely.mjs)
  test/diagnostika.test.mjs náhodné, opakovateľné ovládanie celej appky ([krokov] [semeno] [behov]; REPORT=1 = len výkresy); akcie diagnostika-akcie.mjs, vymyslené domy domy.mjs
  test/priestor.test.mjs    skúšobná stránka /test: bez prihlásenia a spojenia, sieť, os, obal na rôznych veľkostiach okna, ovládanie myšou, prstami a perom
  test/skusobna.mjs         celá obrazovka zákazky bez prihlásenia a servera (pre testy a snímky) · server.mjs lokálny server jadra
tools/
  kontrola.mjs              stráži hranice jadra a bezpečnosť (pred nasadením 0 chýb)
  mena.mjs                  nedefinované a nepoužité mená, importy, ktoré v cieli nie sú (0 chýb)
  vplyv.mjs                 čo zmena súboru ovplyvní
  predcitanie.mjs           zoznamy súborov, ktoré si prehliadač vypýta naraz: prihlásenie v index.html, skúšobná stránka v test/index.html, prostredie v app/predcitanie.js (po pridaní súboru spustiť znova) · textury.mjs nakreslí obrázky textúr
  zmeny.mjs                 denník zmien ZMENY.md
test/                       skúšobná stránka app.lnstatik.sk/test: len vstupná stránka bez prihlásenia, kód je v app/priestor/ · sw.js vypne service worker po starej appke (jej kód je už len vo vetve stara-appka)
server/                     STARÝ server (frozen) – drží databázu projektov a dennú zálohu; nová appka ho nevolá
```

## Toky
- **Prihlásenie:** výzva → podpis zariadenia + meno + heslo → (prvé: QR overovacej appky → kód → 10 záložných kódov) → známe zariadenie = relácia · nové = kód z appky → čaká → správca schváli s kódom → relácia.
- **Relácia:** token len v pamäti karty (sessionStorage), na serveri len odtlačok; 12 h najviac, 2 h nečinnosť; zamietnutie zariadenia ju ukončí.
- **Projekty:** obrazovka → volaj('/projekty') → server overí reláciu v jadre → projekty.js číta databázu projektov.

## Spoje (`SPOJE.md`)
```
app/prvky/spoj.js          nástroj Spoj a jeho panel (rozhranie prvky.js) · oplastenie.js nástroj Opláštenie (klik na stenu alebo väzník) · stuzenie.js štyri nástroje stuženia
app/prvky/material.js      materiál, profil a betón – riadky panela · murivo.js nástroje Veniec, Preklad, Základ · stropDoska.js murovaný strop · zaklady.js pätka a základová doska · plocha.js obrys kreslený bodmi · popis.js popis prvku
app/model/spoj.js          prvok spoj: kód + drevá, ktoré spája (ide s nimi pri posune, kópii aj zrkadlení)
app/spoje/
  sluzba.js                JEDINÝ vchod k výpočtu (Promise, samostatné vlákno, záloha na hlavnom)
  detaily.js               knižnica detailov: kód, názov, obsah; zmena kódu, ďalšie číslo, „taký už máš“
  diely.js                 prostriedky (uholníky, strmene, skrutky, kotvy…): názov a rozmery
  znacky.js                tvary značiek – jeden zdroj pre stĺpec, plochu aj výkres
  stav.js                  spoje na obrazovke: výsledok výpočtu, ponuka (bledé značky, Enter), položiť, vymeniť, zmeniť, zmazať
  zoznam.js                ľavý panel Spoje: knižnica, legenda, počty a kontrola v jednom · rodiny.js rodiny detailov v stĺpci a ich značky v lište · ikona.js značka ako obrázok
  panel.js                 pravý panel spoja, značky v ruke, miesta bez spoja a nového detailu · novy.js skladanie nového detailu
  plocha.js                značky v pôdoryse a kovanie v 3D · tvaryKovania.js tvary kusov · ponuka.js pás „aj na rovnakých – Enter“
  okno.js                  výpis spojov (montáž) – karta Spoje v nastaveniach projektu: výpis, miesta bez spoja a čo nesedí
  hladanie.js              čo je pod myšou, čo je rovnaké, čo chýba a nesedí (hlavné vlákno, do 1 ms)
  polohy.js                kde sa značky a ich čísla nakreslia: po svojom dreve, bez prekrytia
  zvyky.js                 čo dáva používateľ na aké miesto (tento počítač)
  vypis.js                 počty detailov a materiálu
  vypocet/                 ── KNOW-HOW (neskôr server): index · worker · kusy · dotyky · miesta · kovanie · plechy · tyce · rady · sedi · navrh · naco · priestor
api/test/spoje.test.mjs    test spojov (vymyslené modely: spoje-modely.mjs)
```
