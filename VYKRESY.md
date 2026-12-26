# Výkresy – ako fungujú a prečo tak

Priestor **Výkres** je tretí pohľad vedľa 2D a 3D: biele listy papiera, na ktoré si človek voľne poskladá výkres z toho, čo nakreslil, a jedným klikom z nich spraví PDF. Nič sa nekreslí samo – žiadne automatické výrobné výkresy (23. 12. používateľ: „len nejaký priestor kde si voľne môžem vytvoriť výkres z toho čo nakreslím“).

## Ako sa s tým robí
1. **Pôdorys / Prvok / 3D** v stĺpci Vložiť na pravom okraji (26. 12.) → pohľad je na liste v najväčšej bežnej mierke, ktorá sa zmestí. Ťahaním sa posunie, chytá sa okrajov, stredov a osí iných pohľadov.
2. Dole to isté kreslenie ako na ploche: čiara, obdĺžnik, kruh, oblúk, šrafa, pomocná čiara (cez celý list, v PDF nie je), meranie (na papieri mm papiera, v pohľade mm modelu), kóty (aj uhlová, výšková a polomer), popis, text; **Detail** = stred a veľkosť v pohľade; **Tabuľka** = výkaz reziva alebo zoznam prvkov. Kreslí sa ako na ploche: prichytenie, orto (F8), uhol, Shift = rovno v smere kurzora, číslo + Enter, klik na prvý bod čiaru uzavrie, Ctrl + Z vráti posledný bod.
   **Posunúť (V), Kopírovať (C), Zrkadliť (Z), Otočiť (O), Predĺžiť, Odsadiť, Rozdeliť** – aj pohľad či tabuľka sa dá posunúť a kopírovať presne. Uzavretý tvar môže mať **výplň** (farba alebo šrafa).
3. Vľavo je zoznam výkresov; klik na výkres prejde na jeho kartu s nastaveniami, šípka vráti zoznam (26. 12.): **označenie výkresu** (ST01 – ide pred názov v pečiatke, v zozname aj v mene PDF; ďalší list pokračuje ST02), názov, formát, rám, pečiatka. V tom istom paneli má svoje nastavenia aj vybratý pohľad: mierka, čo ukázať, čiernobielo / farebne, názov, výrez.
4. **PDF** dole v ľavom paneli – tento list alebo všetky.

## Rozhodnutia (čo má byť rozumnejšie než inde)
- **Mierku mení len pole mierky.** Koliesko približuje papier, ťahanie okraja mení výrez, dvojklik do pohľadu posúva obsah – mierka ostane vždy. Inde sa výrezy musia zamykať [1] alebo sa mierka pri zmene okna stratí [2].
- **Pri ťahaní okraja vidno aj zvyšok pohľadu** (slabo), aby bolo jasné, čo sa dá ukázať; „Celý obsah“ vráti všetko v tej istej mierke [3].
- **Hrúbky čiar, výška písma, rozstup kót a vzor čiar sú v mm na papieri** – rovnaké v každej mierke, na jednom mieste pre celý výkres. Žiadne mierky popisov, tabuľky pier ani okno tlače [4].
- **Pečiatka sa vyplní sama** z projektu a z listu (mierky, dátum, číslo listu). Prepísané pole platí, prázdne = znova samo. Pri viacerých mierkach sa vypíšu všetky, keď sa zmestia celé, inak len hlavná (23. 12. používateľ: „1:… nie je dobre riešené“); každý pohľad má svoju pri názve [5][8].
- **Názov je nad pohľadom, mierka hneď pod ním od toho istého ľavého okraja, oboje hrubo** (26. 12. 08:45 používateľ: „nadpisi chcem horem.. mierka má ísť zarovnanie vľavo pod nadpis tiež hrubou a tie nadpisi chcem vedieť posúvať podľa potreby“). Sám ide nad kóty, ktoré tam sú; keď hore nie je miesto (horný okraj listu, iný pohľad), stojí rovnako pod pohľadom, nikdy nie cez niečo. Názvy pohľadov vedľa seba sú v jednej línii, aj keď 3D pohľad mierku nemá. Ťahá sa sám (aj s mierkou), chytá sa okrajov a stredu pohľadu a názvov iných pohľadov; posunutý drží pri najbližšom okraji aj po zmene mierky a výrezu a „Názov na pôvodné miesto“ ho vráti. Vlastník `model/vykresy/nazov.js`.
- **3D pohľad je vždy celý:** jeho okraj obsiahne všetko, čo 3D nakreslí – aj základy, nohy stien pod podlahou a vrstvy zo skladieb (26. 12. 08:45 „po posunutí dole hranice sa tam nedorobil koniec domu“); každý druh sa dá v „Ukázať“ vypnúť. Stráži `vykres-3d.test.mjs`.
- **Kóta patrí k pohľadu**, ukazuje skutočné mm modelu a ide za prvkom, ktorý meria. Keď bod v modeli zmizne, sčervenie a má otáznik. Zmiznutý prvok nechá na liste rámik s vetou.
- **Výkres = 3D** (23. 12. používateľ: „ak už niečo nakreslím v 3D, tak nech to potom je dobre a rovnako aj na výkresoch… na toto treba nejaká dobrá kontrola, ktorá bude veľmi prísna“): každý pohľad otvoreného listu sa sám porovná s 3D (`app/vykresy/straz.js`), pred PDF všetky. Nesúlad svieti na liste, zapíše sa do diagnostiky a PDF sa uloží len po potvrdení; potichu sa nič neopravuje.
- **Úkosy** na pohľade na väzník sa značia ako na jeho výrobných výkresoch (`model/znackyUkosov.js`); čiarky sa kreslia, len keď sú na papieri od seba aspoň 0,5 mm.
- **Čo vidno, to sa vytlačí:** obrazovka aj PDF sa kreslia z jedného zoznamu tvarov v mm papiera, tým istým písmom.
- **3D pohľad stojí na mieste:** pri prepnutí častí v „Ukázať“ ostane starý obrázok presne tam, kde bol, kým nie je hotový nový – nič sa nenaťahuje ani neposkočí (23. 12. používateľ).
- **Značky spojov a texty nemajú biele pozadie** a navzájom sa nezakrývajú; keď niet miesta, menšia značka alebo číslo ide vedľa.
- **Zoznam listov je pri každom otvorení rozbalený** (23. 12. používateľ), zbalí sa šípkou.
- **Okno a dvere na pohľade drevenej steny** sú len podfarbené pole s názvom a rozmerom – bez rámu, krídel a kľučky (23. 12. používateľ: „hneď na prvý pohľad zrejmé, že je to otvor“ a „krídlo, dvere a okná tam nedávaj, aby to nemýlilo, či je to ešte drevo alebo nie“). Rovnako v okne steny; v 3D ostáva tabuľa a krídlo, okno modrasté a dvere sivé („v 3D nechaj tak, ako bolo“).
- Prvý list vznikne až prvou zmenou; starý projekt bez výkresov sa neotvorí inak.

## Predvolené hodnoty (`app/model/vykresy/udaje.js`, všetky sa dajú zmeniť v paneli)
| čo | hodnota | odkiaľ |
|---|---|---|
| formát | A3 na šírku; A4–A0, vlastný | ISO 5457 [6]; jeho doterajšie výkresy |
| rám | 5 mm dookola (dá sa zmeniť v paneli listu), strediace značky (na A4 nie – rozhodnutie) | používateľ 23. 12.: „na Slovensku je štandard 5 mm okraj dookola“; ISO 5457 [6] má 20 a 10 mm |
| pečiatka | plná 180 mm vpravo dole, alebo malá v rohu | ISO 7200 [7]; malá = podľa jeho výkresov |
| čiary | jemné 0,13 / 0,25 / 0,5; stredné 0,18 / 0,35 / 0,7; hrubé 0,25 / 0,5 / 1 mm | pomer 1 : 2 : 4 ISO 128 [9]; jemné = ako na jeho výkresoch |
| písmo | popisy 2,5 mm, názvy 3,5 mm (výška veľkých písmen) | rad ISO 3098, bežné použitie [10] |
| mierky | 1 : 1, 2, 5, 10, 20, 50, 100, 200, 500, 1000 | ISO 5455 [8] |
| | 1 : 15, 25, 30, 40, 75, 150, 250 a ľubovoľná vlastná | bežné v stavbe; 1 : 75 a 1 : 25 používa |
| rozstup kót | 8 mm na papieri | rozhodnutie (písmo 2,5 mm + medzera) |
| rez pôdorysu | 1000 mm nad podlahou | rozhodnutie (prejde oknami aj dverami) |

## Ako je to postavené
- Údaje sú v `model.vykresy` (popis v hlavičke `udaje.js`), menia sa len cez `stav.zmen` – späť a dopredu platia aj tu; pri otvorení ich overí `platneVykresy`.
- `app/model/vykresy/` sú čisté výpočty: `zdroj` (model raz pre všetky pohľady) → `podorys`, `prvok`, `priestor` (geometria roviny pohľadu) → `pohlad`, `kresbaListu`, `tabulka`, `peciatka` (tvary v mm papiera) → `list` (vrstvy listu) → obrazovka alebo `pdf`.
- `app/vykresy/` je obrazovka: `platno` kreslí, `mys` vyberá a ťahá, `kresli` sú nástroje, `chytanie` prichytenie pre oboje, `akcie` zmeny listu, `bok` panel. Načíta sa až pri prvom otvorení.
- Pohľady kreslia len spoločné tvary (`telesaModelu`, `drevaModelu`), preto sa nový druh prvku na výkrese objaví sám. Kam patrí v „Ukázať“, hovorí `druh` v `zdroj.js`.
- Pôdorys: kusy odspodu nahor; dva kusy sa porovnajú tam, kde sa naozaj prekrývajú (šikmá krokva nad väznicou). Rezané murivo je jedna plocha.
- Pri posune a priblížení sa nič nepočíta; pri zmene sa prepočítajú len pohľady otvoreného listu, ktorých sa týka.
- PDF píše vlastný malý zapisovač: vložené písmo (Geist, licencia OFL v `app/vendor/pismo`), text sa dá hľadať a kopírovať, mierka 1 : 1 voči papieru, záložky listov, pri pohľadoch mierka na meranie. 3D pohľad je obrázok, 300 bodov na palec.

## Zmerané (vymyslený dom 11 × 8,5 m a radový dom 39 × 10 m, 30 stien, 40 väzníkov)
- PDF prekreslené pri 600 bodoch na palec: odkvap 12 500 mm v mierke 1 : 75 → 12 500,0 mm; strana 420 × 297 mm; rám 5 a 415 mm.
- Veľký dom: otvorenie priestoru 160 ms prvý raz, potom do 70 ms; výpočet jednej snímky pri ťahaní pohľadu 1–3 ms, pri kótovaní 2–3 ms (najviac 10); uloženie zmeny 6–23 ms.

## Zatiaľ nie je
- Pečiatka: projektant sa vypĺňa v každom projekte raz (z iného projektu sa nepreberá).
- Meranie priamo v prehliadači PDF je v súbore pripravené, ale v žiadnom prehliadači neoverené.

## Zdroje
[1] autodesk.com/blogs/autocad/lock-autocad-viewports-tuesday-tips-with-frank · [2] forums.sketchup.com/t/scale-of-drawing-lost-when-resizing-window/347232 · [3] forums.sketchup.com/t/when-resizing-viewports-see-all-of-the-model-see-rest-of-model-to-know-how-far-to-resize-viewport/116847 · [4] forums.autodesk.com/t5/autocad-forum/viewport-scale/m-p/10310307
[5] help.autodesk.com/cloudhelp/2026/ENU/Revit-WhatsNew (mierka v pečiatke pri viacerých mierkach) · [6] ISO 5457:1999 · [7] ISO 7200 (is.11665.2010) · [8] ISO 5455:1979, čl. 4.2 a 5.1 · [9] ISO 128-23:1999 · [10] blog.draftsperson.net/text-heights-in-drawings
Normy sú čítané z verejných ukážok ISO (cdn.standards.iteh.ai, law.resource.org); slovenské vydania STN EN ISO neboli k dispozícii – čísla článkov OVERIŤ.
