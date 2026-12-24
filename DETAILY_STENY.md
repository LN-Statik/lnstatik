# Detaily drevenej steny – rohy, styky a orámovanie okien a dverí

23. 12. používateľ: „nájdi čo najviac typov riešenia rohových spojov… potom aj riešení okolo dvier… aj u nás, aj v zahraničí… čo ako sa robí, ako sa to robilo… a zapracuj do appky“. Všetko nižšie sa dá v appke vybrať obrázkom: v type steny pre všetky jej steny, pri jednom rohu, okne alebo dverách len tam. **Bez statiky** – či preklad a stĺpiky unesú, čo majú, povie až statická časť.
[K] = Kolb: Dřevostavby, Grada 2008 (kniha používateľa, len fakty so stranou). Kód: `app/model/rohySteny.js`, `ramOtvoru.js`, kreslí to `ram.js`; okno detailu `app/detail/`.

## O čo v rohu ide
Jedna stena ide cez roh, druhá na ňu dosadá. Zvonka má dosku kam prichytiť každá stena sama. Problém je **zvnútra**: za dosadajúcou stenou musí mať prechádzajúca stena drevo, na ktoré sa prichytí jej vnútorná doska. Rohy sa líšia len tým, ako sa to drevo do nej dostane a koľko miesta ostane pre izoláciu.

| v appke | z čoho je | kde a prečo |
|---|---|---|
| **Z troch kusov** (predvolený) | krajný stĺpik, druhý naležato pri vnútornom líci, tretí je krajný stĺpik dosadajúcej steny | U nás, v Česku, Nemecku a Švajčiarsku bežný ([K] s. 72 – 75, obr. 2.95 – 2.98 a 2.103), používateľ: „tento systém s troma reziva býva najčastejší u nás“. V USA ten istý roh volajú „California corner“. Izolácia ide až do rohu, obe dosky majú drevo. |
| S medzerou | krajný stĺpik, medzera, druhý stĺpik | Škandinávia: stĺpik, 60 mm medzera, druhý stĺpik. Izolácia do medzery musí ísť skôr, než sa stena zvonka zavrie. |
| S vložkami | dva stĺpiky a medzi nimi tri odrezky dreva | Starší roh ľahkých stien v USA. Pevný, ale dutina medzi odrezkami ostáva často prázdna. |
| Stĺpiky pri sebe | stĺpiky zbité k sebe od kraja až za dosadajúcu stenu | Kde treba veľa dreva (kotva, veľká sila z krovu). Najchladnejší roh. |
| S rozperami | jeden stĺpik a ležaté rozpery po 600 | USA, úsporné rámovanie: rozpery po 24″ naširoko k vnútornému lícu držia dosku, za nimi je izolácia. |
| Jeden stĺpik | len krajný stĺpik | USA: vnútornú dosku držia plechové príchytky. Najviac izolácie; len tam, kde roh neprenáša silu cez vnútornú dosku. |
| Hranol | hranol na konci oboch stien | Výrobné výkresy používateľa: 140 × 140 v oboch obvodových stenách. |
| Spoločný stĺp | jeden hranol pre obe steny | Hrazdená stena ([K] s. 54 – 57) a staré tesárske domy; vodorovné kusy oboch stien sú doň čapované. |

Druhý stĺpik (aj ten naležato) trčí spoza dosadajúcej steny o dve tretiny šírky stĺpika, pri 60 mm o 40: hrúbka dosiek susednej steny (15 – 27) a okraj na skrutku.

## Vlastné detaily (24. 12.)
Používateľ: „aj tie rohové detaily.. ty si nejaké vytvoril ok.. ale chcem si vedieť tvoriť vlastné.. upraviť existujúce.. vedieť, ako fungujú veci“. Hotové detaily sú preto zapísané rovnako ako vlastné – údajmi, nie výpočtom (`app/model/detailSteny.js`, `rohySteny.js`); test stráži, že hotový otvorený ako vlastný dá presne ten istý rám.
- **Otvorenie:** pod mriežkou spôsobov „Upraviť“ (vybratý) a „Nový“ (len krajné stĺpiky), v paneli steny aj v pohľade na stenu. Prvou zmenou hotového vznikne vlastný („Môj roh 1“) a hneď platí tam, odkiaľ sa otvoril – pre typ steny alebo len pre jeden roh či styk. Hotový sa nikdy nezmení.
- **Kus** = stĺpik, odrezky (krátke nad sebou) alebo ležaté rozpery; na výšku steny alebo naležato pri líci. Pamätá si, **od čoho sa meria**: kraj steny, druhá stena (pri styku ľavé a pravé líce a os), hrana iného kusa. Preto detail sedí aj na iných hrúbkach – „Vyskúšať na stenách“ to hneď ukáže.
- **Presah** = o koľko trčí drevo spoza druhej steny (⅔ šírky stĺpika, dôvod vyššie); pri ťahaní sa naň kus chytí a prázdne číslo v paneli znamená práve jeho.
- **Údaje vľavo:** koľko dreva je pod okrajom každej dosky (červené, keď menej ako „Okraj dosky“ v type steny) a dutiny, do ktorých sa izolácia dá vložiť len zvonka alebo vôbec.
- **Kde je uložený:** v projekte medzi typmi (`DR…` roh, `DT…` styk, `DO…` orámovanie okna a dverí; číslo sa medzi projektmi neopakuje) a v pamäti počítača – v inom projekte je v ponuke a výberom sa doň skopíruje.

## Styk s vnútornou stenou
| v appke | z čoho je | kde a prečo |
|---|---|---|
| **Na osi** (predvolený) | stĺpiky na osi pripojenej steny | [K] obr. 2.99 a 2.100 jeden stĺpik, výkresy používateľa dva (počet je v type). |
| Po krajoch | dva stĺpiky, ktoré trčia po oboch stranách | Drevo pre vnútorné dosky z oboch strán; v USA bežný „T“ styk. |
| Naležato | jeden stĺpik naležato pri líci | Izolácia ide popri ňom; pripojená stena sa skrutkuje do plochy. |
| Žliabok | dva stĺpiky po krajoch a medzi nimi jeden naležato pri líci | Vopred zbitý kus z praxe v USA (videá nižšie): drevo na dosky z oboch strán a do ležatého sa skrutkuje pripojená stena. Izolácia za ním sa vkladá zvonka. |
| Rozpery | ležaté rozpery po 600 medzi stĺpikmi | USA, úsporné rámovanie; najmenej dreva v obvodovej stene. |
| Bez stĺpika | nič | Priečka drží o prahy (spojovací plech hore) a dosky; len nenosná. |

## Okolo okien a dverí
Diery v stene prerušia stĺpiky; čo niesli, musí preniesť **preklad** a cezeň stĺpiky po stranách. V nenosnej stene preklad netreba.

| v appke | z čoho je | kde a prečo |
|---|---|---|
| **Klasické** (predvolené) | priebežný stĺpik, krátky pod prekladom, preklad hneď nad otvorom | Výkresy používateľa aj väčšina sveta. |
| Zdvojené | dva krátke stĺpiky pod prekladom z každej strany | Široké otvory a veľké zaťaženie – uloženie prekladu je dlhšie. |
| Preklad hore | preklad pod horným prahom, nad otvorom len priečka a krátke stĺpiky | [K] s. 64 – 65, obr. 2.65; v USA tiež. Sila z krovu ide rovno do prekladu, nad otvorom sa dá meniť výška okna a drevo tam nenesie. |
| S priečkou | pod prekladom samostatná priečka s medzerou 10 | Nórsko: priečka drží okno, preklad sa nad ňou môže prehnúť a okno netlačí. |
| Zapustený | preklad zapustený 20 do priebežných stĺpikov, bez krátkych | Tesárske riešenie; stĺpik má zárez. **OVERIŤ** hĺbku zárezu staticky. |
| V kovaní | preklad v strmeňoch medzi priebežnými stĺpikmi | USA: ušetrí krátke stĺpiky, viac izolácie. |
| Bez prekladu | len priečky | Nenosná stena (v USA do 2,4 m stačí ležatá fošňa) a hrazdenie, kde je otvor medzi stĺpikmi. V nosnej stene, kde by chýbal stĺpik, to appka povie. |
| Všetko dvojité | dvojité stĺpiky aj priečky, bez prekladu | Staré ľahké steny v USA: hlava aj parapet z dvoch ležatých fošní. Široké otvory sa časom prehli, preto sa dnes preklad dáva na výšku. |

### Vlastné orámovanie (24. 12.)
Rovnako ako rohy: hotové spôsoby sú zapísané kusmi (`app/model/detailOtvoru.js`), „Upraviť“ a „Nový“ sú pod mriežkou pri okne, dverách aj pri type steny (tam platí pre všetky okná alebo dvere typu). Prvou zmenou vznikne „Moje orámovanie 1“.
- **Kusy:** stĺpik (na oboch stranách otvoru alebo na jednej), priečka a preklad. Po stene sa merajú od hrany alebo stredu otvoru a od iného kusa, na výšku od prahov, otvoru a iného kusa – preto to isté orámovanie sedí na každé okno, výšku steny aj hrúbku dreva; „Vyskúšať na otvore“ to hneď ukáže.
- **Čo spraví stena sama:** krátke stĺpiky podľa rastra nad a pod otvorom (medzi každé dva vodorovné kusy), zárez v stĺpiku, do ktorého kus kúsok ide, a rozdelenie stĺpika, cez ktorý ide celý (parapet až po priebežný stĺpik).
- **Dva kusy nie sú na jednom mieste:** ťahaný dosadne tesne vedľa, ostatné sa nepohnú. Kde pri inom otvore miesto nie je, kus sa vynechá a vo výpise je „nezmestí sa“ (pri dverách to, čo patrí pod okno).
- Vľavo a vpravo je pri pohľade na stenu **zvonka**.

Ďalšie voľby pri hotovom spôsobe: priebežné stĺpiky 1 – 2, krátke 0 – 3, parapetné priečky 1 – 2, krajné stĺpiky pod parapetom (v USA „cripples“ pri krajoch), dolný prah cez dvere vcelku alebo prerušený, výška prekladu.

## Ako sa to robilo
- **Hrazdená stena:** stĺpy a medzi nimi parapetná a nadokenná priečka čapované do nich; otvor je pole medzi stĺpmi, preklad netreba. Roh = spoločný stĺp.
- **Tesársky rám v Severnej Amerike:** rohové stĺpy 8 × 8″ (200 × 200).
- **„Balloon frame“ (od 30. rokov 19. storočia):** stĺpiky cez dve podlažia, v rohu 4 × 4″ alebo 4 × 6″, pri otvoroch a v rohoch zdvojené, hlava a parapet z dvoch kusov, nad otvorom širším ako 3 stopy (0,9 m) vzpery.
- **Dnešná rámová stena:** stĺpiky na výšku podlažia, preklad na výšku, tuhosť dáva doska (OSB).
- **Úsporné rámovanie (USA, od 70. rokov):** menej dreva = viac izolácie: roh z dvoch stĺpikov, rozpery pri styku, preklad len kde treba.

## Okná a dvere: obvodová a vnútorná stena
23. 12. používateľ: „kvôli výške okien a dverí by sme mali rozoznávať obvodové a vnútorné steny… a kvôli statike nosné a nenosné“. Na jeho výrobných výkresoch to vychádza presne tak:

| (mm od spodku steny) | dom 1 (steny 3 140) | dom 2 (steny 3 140) |
|---|---|---|
| obvodové: horná hrana okien aj vstupných a terasových dverí | 2 600 | 2 473 – 2 475 |
| parapet bežného okna | 1 100 | 1 073 (nízke 673) |
| pásové okno pod stropom | 2 000, výška 600 | 1 773, výška 700 |
| vnútorné dvere | 700 / 800 / 900 × 2 220 | 800 / 900 × 2 230 |

- V obvodovej stene sú teda všetky otvory hore **v jednej výške**, vnútorné dvere sú nižšie. Appka preto drží dve sady rozmerov (Obvodová / Vnútorná), sama vezme tú, ku ktorej patrí stena pod kurzorom, a zapamätá si posledné čísla.
- **Prečo 2 220:** stavebný otvor dverí je 2 020 od čistej podlahy (krídlo 1 970) a šírka krídlo + 100; zvyšných 200 je podlaha. Rovnako parapet 1 100 = 900 + 200. Výšky v appke sa zatiaľ merajú od spodku steny, podlahu si treba prirátať.
- Predvolené: obvodová okno 1 200 × 1 500 s parapetom 900 a dvere 1 100 × 2 400 (hore rovnako), vnútorná dvere 900 × 2 100.
- **Obvodová / vnútorná:** drevená podľa typu, murovaná podľa toho, z ktorej strany je dom. **Nosná / nenosná:** drevená podľa typu (Obvodová a Vnútorná nosná áno, Vnútorná nie), murovaná obvodová vždy a vnútorná od 200 mm; dá sa prepnúť. Zatiaľ podľa toho appka ponúka veniec a základ a stráži otvor bez prekladu; statika to použije ďalej.

## Z videí, ktoré poslal používateľ (24. 12.)
Len fakty; [V1] = lekcia o rohoch a stykoch, [V2] = novinky programu na steny, [V3] = časti steny s otvormi, [V4] = základy rámovania (odkazy v zdrojoch).
- **Priebežná a dosadajúca stena** [V1]: najprv určiť, ktorá ide cez roh. **Vrchný z dvoch horných prahov** patrí najprv dosadajúcej a siaha cez priebežnú až po jej vonkajšie líce, potom sa doplní na priebežnej – tak sú steny hore zviazané. Rovnako vnútorná stena na obvodovej [V1, V2, V4]. Dolný prah vždy drží podlaha.
- **Roh** [V1]: drevo na dosku z oboch strán a prístup pre izoláciu zvnútra. Tretí kus naležato to spĺňa; štvorstĺpikový roh s odrezkami nechá dutinu, do ktorej sa po opláštení nedá dostať – chladné miesto. Dva stĺpiky a príchytky na dosku = ešte viac izolácie.
- **Styk T** [V1, V4]: stĺpik naležato širší ako pripojená stena (na každej strane asi 25 mm na skrutku), rozpery po 600, alebo **žliabok** – dva stĺpiky a medzi nimi jeden naležato pri vnútornom líci.
- **Vlastné riešenia rohu a styku** [V2]: zoznam, v ktorom má každé názov, podmienku (hrúbky stien), zostavu pre jednu aj druhú stenu a kóty od čoho do čoho; dá sa skopírovať, upraviť a zoradiť. Rohové stĺpiky môžu mať iný prierez než ostatné.
- **Raster** [V3]: osi sa nemenia ani vtedy, keď stĺpik vyjde hneď vedľa priebežného pri okne – kvôli doskám. [V2] má na výber aj raster, ktorý sa pri každom otvore začne znova.
- **Poradie rozmeriavania** [V4]: najprv priebežné stĺpiky pri otvoroch, potom raster.
- **Priečniky proti krúteniu stĺpikov** [V4] sa dávajú striedavo v dvoch výškach (asi 1 070 a 1 370), aby sa dali klincovať priamo do čela; nie sú nutné, stenu spevnia.
- **Drevo pre dosky** [V4]: pri každom vnútornom rohu na obe strany a na strope pozdĺž steny, s ktorou idú väzníky rovnobežne.
- **Výroba panelov** [V2]: kusy, ktoré sa pribíjajú až na stavbe (prahy cez roh), sú označené zvlášť; otvory na popruhy na zdvíhanie v hornom prahu; plocha a hmotnosť steny na výkrese; v hrubej stene stĺpik z dvoch kusov (vonkajší a vnútorný).

## OVERIŤ
Zapustenie prekladu 20 mm · počet krátkych stĺpikov podľa zaťaženia · medzera nad priečkou 10 mm je z nórskej praxe pre bežné rozpätia, pri širokých otvoroch ju určí priehyb prekladu.

## Čo sa našlo a appka to zatiaľ nekreslí
Škatuľový preklad (stĺpiky a pásy opláštené doskou) · preklad v čelnej stropnici · preklad s izoláciou medzi dvoma fošňami (dva kusy vedľa seba appka vie, izoláciu medzi nimi nie) · vzpery nad starým širokým otvorom ako jeden prvok (dajú sa nakresliť cez Výstuž poľa).

## Zdroje
- **Rohy:** [K] s. 72 – 75 · [This Old House, rámovanie rohu](https://www.thisoldhouse.com/walls/frame-a-corner) · [JLC, ktorý roh je najlepší](https://www.jlconline.com/how-to/framing/best-corner-framing_o) · [PNNL, izolovaný roh](https://basc.pnnl.gov/resource-guides/advanced-framing-insulated-corners) · [Byggahus, švédsky roh](https://www.byggahus.se/forum/no/threads/ytterveggshjorne.74712/) · APA M400, roh z dvoch stĺpikov
- **Styky:** [K] obr. 2.99 a 2.100 · [PNNL, izolovaný styk stien](https://basc.pnnl.gov/resource-guides/advanced-framing-insulated-interiorexterior-wall-intersections)
- **Otvory:** [K] s. 64 – 65 · [Fine Homebuilding, správny preklad pre každú stenu](https://www.finehomebuilding.com/2016/11/17/right-header-every-wall) · PNNL, izolované preklady a úsporné rámovanie otvorov · SINTEF, drevené domy (priečka oddelená od prekladu)
- **História:** [Encyclopedia of the Great Plains, balloon frame](https://plainshumanities.unl.edu/encyclopedia/doc/egp.arc.056.html) · príručky tesárstva z prelomu 19. a 20. storočia · [K] s. 54 – 57
- **Videá od používateľa:** [V1] [rohy a styky stien](https://www.youtube.com/watch?v=PKlSDZ0XBI4) · [V2] video o novinkách programu na drevené steny 2026.2 (súbor od používateľa) · [V3] [časti steny s otvormi](https://www.youtube.com/watch?v=c7_q1WdVhTw) · [V4] [základy rámovania](https://www.youtube.com/watch?v=y8W7KbJTg7A)
- **Rozmery dverí:** cenník Sapeli 2024 a tabuľka Sepos (krídlo + 100, výška 2 020 od čistej podlahy) · 41 výrobných výkresov používateľa
