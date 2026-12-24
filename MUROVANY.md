# Murovaný dom – odkiaľ sú čísla

23. 12. používateľ: „možnosť kresliť murovaný dom – keramické preklady, nosníky, vence atď., aj základy“ · „nič od brucha, na všetko musí byť racionálne vysvetlenie“ · „statiku ešte nerob“.
Appka kreslí, meria, vypisuje a stráži nadväznosti. **Únosnosť neposudzuje** – výstuž, počet prekladov a rozmery základov určí statik; predvolené hodnoty sú obvyklé príklady a dajú sa prepísať.

## Steny (`tvarnice.js`)
- Hrúbky sú vyrábané rady: keramika 115–500, pórobetón 100–500, vápennopieskové 115–300, debniace tvárnice 150–500, plná tehla po 150, monolit od 150.
- Výškový modul 250 (keramika 249 + lôžko, pórobetón 249 + lôžko), plná tehla 75. Panel povie celé rady a zvyšok – zvyšok treba dorovnať alebo zmeniť výšku.
- Pevnosť muriva a malta sú len do popisu, kým ich nezadáš, nepíšu sa.

## Preklady (`preklady.js`) – vyberú sa podľa materiálu, hrúbky steny a svetlosti
| Druh | Rozmer | Dĺžky | Uloženie (najmenej) | Zdroj |
|---|---|---|---|---|
| keramický nosný | 70 × 238 | 1 000–3 500 po 250 | do 1 750: 125 · do 2 250: 200 · dlhší: 250 | technický list prekladu 7, asb.sk |
| keramický plochý | šírka steny × 71 | 1 000–3 000 po 250 | 125 | technický list; na steny do 150 |
| pórobetónový | 249 vysoký | 1 250–2 500 po 250 | do 1 750: 200 · dlhší: 250 | asb.sk, mplstavro.sk |
| železobetónový | výška násobok 50, aspoň 250 a svetlosť / 12 | podľa otvoru | 250 | OVERIŤ statikou |
| spolu s vencom | od nadpražia po veniec | podľa otvoru | 250 | keď je nadpražie priamo pod vencom |

- Kusov keramického prekladu vedľa seba: 500 → 5, 300 a 380 → 4, 240 → 3, 140 a 175 → 2 (obvyklé skladby výrobcov); v obvodovej stene je medzi prvým a ostatnými izolácia (zvyšok hrúbky).
- Izolácia pred železobetónovým prekladom v obvodovej stene 80 (tepelný most); užšia medzera než 30 sa neizoluje.
- Keď sa preklad na svetlosť nevyrába, ponúkne sa železobetónový. Preklady susedných otvorov cez seba = hlásenie (úzky pilier).

## Veniec (`veniec.js`)
- Predvolene výška 250, C20/25, 4 ø 12, strmienky ø 6 po 200, krytie 25, zvonka izolácia 80.
- Najmenej podľa EN 1996-1-1, 8.5.1.4: ťah 45 kN, výstuž aspoň 150 mm², aspoň dva prúty; 4 ø 12 = 452 mm².
- Vrch venca = vrch steny. V rohoch sa vence majú výškovo prekrývať aspoň 150, aby výstuž prešla (hlásenie s opravou). Nosná vnútorná stena sa ponúka od hrúbky 200 – OVERIŤ.
- Hmotnosť výstuže je bez presahov a kotvenia.
- **Izoláciu zvonka vidno v 3D** ako vlastnú svetložltú vrstvu (23. 12. používateľ: „nech v 3D vidím izoláciu vo venci, keď už tam má byť“), rovnako pri preklade; klik na ňu vyberie veniec alebo okno. Na výkrese má šrafu, keď rez ide vencom. Vo výkaze zatiaľ nie je.

## Strop (`stropDoska.js`)
- Železobetónová doska 200, C25/30 (obvyklé, OVERIŤ statikou).
- Keramický strop z nosníkov a vložiek: vložky 150 / 190 / 230 + betón 40 alebo 60 = 190 – 290; osovo 625 (500); nosníky 1 500–8 250 po 250; uloženie 125; vložka 250 dlhá; veniec v hrúbke stropu.
- Nosník pri otvore končí na jeho okraji (výmena); zvyšok dĺžky ide do steny.

## Základy (`zaklady.js`)
- Pás 500 × 500, C16/20, na ňom múrik z debniacich tvárnic 300 × 500, doska 150 – spolu škára 1 150 pod podlahou.
- **Nezámrzná hĺbka 800** pod terénom (na Slovensku 800–1 300 podľa miesta a zeminy – zadaj v Projekt → Stavba → Založenie), terén 300 pod podlahou. Plytší základ = hlásenie s opravou „Prehĺbiť“. Vnútorné steny sa na mráz nekontrolujú.
- Pätka 600 × 600, výška 950 (aby bola pod nezámrznou hĺbkou), doska 150.

## Úrovne a časti pozdĺž steny
23. 12. používateľ: „základy môžu byť aj stupňovité… tak isto veniec môže mať niekde inú výšku aj inú šírku… pozdĺž jednej steny“ · „neviem, ako chytiť ten veniec“ · „podlažia sú dôležité… aj strecha by mala mať svoju úroveň“.
- Úrovne zdola: **Základy · podlažia · Strecha** (`urovne.js`). Lišta ukazuje len nástroje otvorenej úrovne; prvok patrí tam, kde sa stavia.
- **Veniec aj základový pás** patria stene, ale dajú sa vybrať samostatne; pozdĺž steny sa delia na časti s vlastným rozmerom a výškou (`castiPoStene.js`, `liatyBeton.js`). Oba môžu byť aj voľné, bez steny, a pás sa napojí na pätku.
- **Voľný pás, voľný veniec a nosník sa kreslia po osi alebo po kraji** (24. 12. používateľ: „neviem mu povedať, že to chcem ťahať po kraji, nie v strede“, „body ako aj pri líci steny.. chcem vedieť vymieňať pomocou Shift“): prepína panel, lišta aj Shift + koliesko (`prvky/poKraji.js`). Chytajú sa aj na betón venca a základu – roh, hranu a os, nielen na líce steny; pri venci s izoláciou je betón inde ako stena.
- **Kladenie s číslami** (24. 12. používateľ: „celkovo si prejdi aj to voľné kreslenie iných prvkov.. lebo tam je to málo flexibilné a variabilné“): stĺp, pätka, komín a otvor v strope ukážu pri kladení vzdialenosti k stenám a susedom; číslo, Tab, číslo, Enter = presné miesto, merané od osi alebo od hrany. Pri šikmej stene sa natočia podľa nej, Tab bez čísla otočí o 90°. Vybratý prvok má tie isté čísla okolo seba – dajú sa prepísať a „+“ spraví ďalší kus v napísanej vzdialenosti. Body na bokoch menia rozmer, protiľahlý bok ostáva (`vzdialenosti.js`, `mieryKladenia.js`, `okolieVybrateho.js`, `obdlznik.js`). Nový prvok kladený klikom ich dostane tiež; stráži `miery.test.mjs`.
  - Strešné okno: číslo = po odkvape (od steny, komína, iného okna alebo kraja plochy), Tab = výška spodku nad podlahou; s číslom sa na stred medzi krokvy nechytá. Rozpísané číslo sa dá dopísať, aj keď sa prvok na rozpísané miesto ešte nezmestí.
  - Stena, nosník, voľný základ a veniec, ktoré začínajú voľne v miestnosti: číslo, Tab, číslo = vzdialenosti od stien. Ďalší bod ukáže dĺžku a koľko ostáva po stenu, ktorá stojí v ceste (medzera na priechod); Tab prepne, čo platí pre číslo (`cislaBodu.js`). Kým nie sú základy, na ich úrovni sa meria od stien.
- Základ sa drží **spodku dosky nad ním** – do dosky nikdy nezasahuje.
- **Bez dosky siaha murovaná stena aj stĺp až po základ** (24. 12. používateľ na návrh: „toto je dobrý nápad“; `stojiNa.js`). Kde pod nimi v úrovni podlahy doska nie je, idú dolu po najvyššie z toho, čo tam je: nižšia doska, základová stena, pás, pätka.
  - Dôvod: medzera medzi podlahou a základom (150 – miesto na dosku) by v skutočnosti nebola prázdna; stĺp by visel nad pätkou a výkaz muriva by bol menší.
  - Výška steny, okien a dverí sa meria od podlahy ako doteraz, vrch stĺpa sa nepohne. Panel stĺpa ukáže skutočnú dĺžku; „Spodok nad podlahou“ prázdny = sám, zadané číslo (aj 0) platí presne.
  - Stena ide dolu len nad pásom, ktorý pod ňou naozaj je (vlastný alebo voľný v jej smere). Priečka bez základu ostane na podlahe, aj keď cez ňu cudzí pás ide. Pri stupňovitom páse má stena tie isté stupne.
  - Drevená stena stojí na podlahe – prah a dĺžky stĺpikov by sa inak zmenili samy.
  - V 3D je to jeden múr bez čiary v úrovni podlahy, pod dverami vidno prah. Na pôdoryse podlažia sa časť pod podlahou nekreslí, v reze základmi áno.
- Betón liaty naraz (pás, pätka, veniec v rohu) je jeden kus: v styku nie je hrana ani prienik.
- **Všetky steny sú rovnako sivé a priehľadné**, nech sú z čohokoľvek (24. 12. používateľ: „tie farby stien podľa materiálov nechcem.. tú priehľadnosť nechaj pri všetkých tú všeobecnú“); materiál je v paneli steny. Povrchy v 3D (drevo, betón, OSB, tvárnice, oceľ) sú počítané, bez obrázkov z internetu a bez tieňov.
- Krov na murive bez pomúrnice nahlási **Kontrola modelu** a doplní ju na celý obvod (23. 12.: „nemal som pomúrnicu“).
- Stĺp a pätka sa kreslia za stred, hranu alebo roh (`bodVlozenia.js`); v modeli ostáva vždy stred.

## Oceľ a betón (`profily.js`)
- IPE, HEA, HEB, UPN podľa EN 10365 (rozmery a kg/m), jakle a rúrky podľa EN 10219.

## Zdroje
- Preklady: https://www.wienerberger.sk/content/dam/wienerberger/slovakia/marketing/documents-magazines/technical/technical-product-info-sheet/wall/Porotherm_KP_7.pdf · https://www.asb.sk/stavebnictvo/realizacia-stavieb/montazny-postup-keramicky-preklad · https://mplstavro.sk/katalog-produktov/preklad-kp-7-1250mm-238/ · https://www.asb.sk/stavebnictvo/realizacia-stavieb/nosny-preklad-z-porobetonu · https://mplstavro.sk/katalog-produktov/preklad-nosny-1750x249x375/ · https://dobrastrecha.webnode.sk/tehly-a-kominy/ytong/preklady/
- Veniec: https://storefrontapi.commerce.xella.com/medias/sys_master/root/h94/h45/8857497436190/Prirucka-Statika-SK/Prirucka-Statika-SK.pdf · https://www.asb.sk/stavebnictvo/realizacia-stavieb/problematicke-detaily-hrubej-stavby-5-stuzujuci-veniec · https://www.domztehly.sk/betonovy-veniec-rady-zo-stavby/
- Strop: https://www.heluz.sk/files/obecne/navody/1189286-montazny-navod-keramicke-stropy-heluz-miako.PDF · https://asb.sk/stavebnictvo/strop-a-podlaha/stropny-system/keramicke-stropy
- Základy: https://www.asb.sk/stavebnictvo/realizacia-stavieb/zalozenie-na-zakladovych-pasoch · https://www.stavmat.sk/zalozenie-na-zakladovych-pasoch/ · https://inpeks.sk/blog/aky-hlboky-zakladovy-pas-na-dom/ · https://inpeks.sk/blog/debnenie-zakladovych-pasov/
- Tvárnice: https://www.pezinske-tehelne.sk/wp-content/uploads/2019/10/Technicka-prirucka.pdf · https://www.domztehly.sk/2019/03/11/ako-vybrat-tehly-na-obvodove-murivo/ · https://storefrontapi.commerce.xella.com/medias/sys_master/root/h07/h26/8857523814430/prirucka-pre-projektovanie-ytong/prirucka-pre-projektovanie-ytong.pdf
