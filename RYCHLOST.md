# Rýchle kreslenie krovu – ako sa kreslí, zásady, ako sa meria (23. – 24. 12. 2026)

Zadanie používateľa: nakresliť 20 rôznych striech, nájsť, kde kreslenie zdržuje, a spraviť na to riešenie. Prvé riešenie boli bledé ponuky (celý rad, valbový koniec, rovnaké rohy – Enter ich položil). Používateľ ich zrušil: 23. 12. „toto, že mi sem ponúkne takto dve rezivá, sa mi nepáči“, 24. 12. **„toto automatické veci daj preč.. skús to robiť tak, aby to nešlo automaticky, ale aby ručne to išlo rýchlo spraviť“** a prečo: „to automatické mi napríklad nedalo dobre tie vzdialenosti a vymazať či upraviť mi to trvalo dlhšie“. Potom poslal ukážku kreslenia, kde pod kurzorom vidno celý kus: „či by to nebolo lepšie“ – je, preto je takto.

## Ako sa rýchlo kreslí
1. Steny číslami, nástroj Strecha, klik do domu, Enter. Sklony, štíty a presahy v paneli.
2. Nástroj Väzník (alebo Väzba). Kým v projekte žiadny nie je, v paneli je „Ako naposledy“ – rozmery a rozostupy z posledného kreslenia na tomto počítači.
3. **Celý kus dvoma klikmi:** kdekoľvek nad strechou vidno pod kurzorom tenkou čiarou celý kus (väzník cez dom, námetok po nosný, nárožný po celej hrane, krokva od nosného hore). Dva kliky na tom istom mieste, alebo klik a Enter, ho položia. Klik, posun a klik = vlastné dva body ako vždy.
4. **Číslo ešte pred klikom:** pri kurzore je najprv vzdialenosť od najbližšieho suseda, potom od druhého, od rohu posledná (24. 12.: „väčšinou chcem zadávať skôr vzdialenosť od väzníka“). Napíš číslo, Tab = ďalšia miera, Enter = začiatok.
5. **Rovnomerne** (v paneli, vypnuté, kým si ho nezapneš): medzera medzi susedmi sa rozdelí na rovnaké diely, najviac po zadanom rastri; miesta sú len krížiky, na ktoré sa kurzor chytí.
6. Rad: v paneli alebo v lište zapni Rad, ťahaj ho a klikni (číslo + Enter = dĺžka). Vedľa vybratého väzníka vidno vzdialenosti k susedom, dajú sa prepísať.
7. Druhá strana domu: vyber a zrkadli.

## Zásady
- **Nič sa nepoloží ani nenavrhne samo.** Pomôcka ukáže miesto alebo celý kus pod kurzorom, položí ho klik. Čo appka nepozná, neskúša uhádnuť – výnimky (iné vzdialenosti, neobvyklý koniec) sú časté a oprava trvá dlhšie ako kreslenie.
- Celý kus vznikne tou istou cestou ako kus nakreslený dvoma bodmi (rovnaký koniec, úkos aj presah).
- Kus, ktorý na tom mieste už stojí, sa pod kurzorom neukáže.
- Všetky čísla sú v paneli nástroja, predvolené na jednom mieste (`PREDVOLENE` v `app/projekt/model.js`).
- Ponuka ostala len pri spojoch (spoj „aj na rovnakých“).

## Ako sa meria
- 17 skutočných striech z archívu a 3 vymyslené klasické krovy (v archíve žiadny nebol). V repe nie sú žiadne údaje o zákazkách.
- Program v skúšobni kreslí tie isté strechy skutočnými klikmi, číslami a klávesmi v appke pred zmenami a po nich a počíta úkony. Čas = klik 1,1 s · číslo s Enter 1,5 s · výber nástroja 1 s · klávesa 0,4 s · premyslenie kroku 1,5 s.
- Je to odhad z počtu úkonov, nie stopky: program výkres vopred pozná, človek bude pomalší pred aj po. Platí pomer, nie minúty. Pri meraní „po“ už boli v pamäti („Ako naposledy“) jeho obvyklé rozmery.
- Tabuľka je zo dňa, keď ešte boli ponuky – rozdiel pri valbách robili ony. Kreslenie celých kusov po zrušení ponúk takto zmerané nie je. Stráži ho `cd api && node test/rychle-kreslenie.test.mjs`.

## Výsledok s ponukami, 23. 12. (kliky pred → po, koľkokrát rýchlejšie)
| strecha | kliky | rýchlejšie |
|---|---|---|
| sedlo strmé, 3× nosník pod hrebeňom | 53 → 40 | 1,3× |
| sedlo s čiapkami | 35 → 23 | 1,4× |
| sedlo s rebríkmi | 37 → 28 | 1,2× |
| pult, dve budovy | 69 → 51 | 1,3× |
| sedlo dvoch šírok, čiapky | 65 → 48 | 1,2× |
| L so štítmi a valbovým rohom | 100 → 56 | 1,6× |
| valba malá | 50 → 10 | 3,5× |
| valba s krokvami | 75 → 7 | 5,4× |
| valba s čiapkami | 88 → 35 | 2,1× |
| valba veľká, 2× nosné | 124 → 27 | 3,4× |
| valba s prístreškom | 83 → 18 | 3,1× |
| prístavok | 48 → 20 | 1,8× |
| valba, väzníky v dvoch smeroch | 91 → 46 | 1,6× |
| L plytká | 138 → 56 | 2,0× |
| L | 113 → 29 | 2,9× |
| T strmá | 180 → 87 | 1,4× |
| zložitý obrys, veľká | 213 → 80 | 1,9× |
| klasika: sedlo | 24 → 16 | 1,6× |
| klasika: valba | 28 → 12 | 1,9× |
| klasika: L s úžľabím | 35 → 14 | 1,9× |
| **spolu 20 striech** | **1653 → 703** | **1,9×** |

Najviac času zaberali presné začiatky a pomocné čiary, rady s rôznymi rozostupmi a valbové konce (nárožné, námetky, krokvy v každom rohu zvlášť). Pomalé ostávajú zložité obrysy a strmé T, kde sa časť kusov kladie po jednom.

## Chytanie (24. 12.)
Používateľ: „neviem sa chytiť teraz ani hrán ničoho.. toto nie len tu.. všade, kde sa to dá využiť, to chcem mať“ a krížiace sa kusy so štyrmi rohmi: „to sú body, ktorých sa chcem vedieť chytiť“.
- Chytá sa na všetko, čo pri kurzore vidno: rohy, stredy a hrany kusov, stien, základov, okien a miesta, kde sa dva kusy krížia. V 3D na skutočné hrany; čo je za iným kusom, nie.
- Najprv vždy to, od čoho sa krov kladie (steny, okraj strechy, nosný), až potom ostatné hrany.
- Ťahaný kus sa bokom priloží k rovnobežnému kusu, lícu steny a okraju strechy.
- Namerané na dome so 120 kusmi: pohyb myši 0,8 ms v pôdoryse a 1,8 ms v 3D (limit v teste 8 ms).

## Otvorenie projektu (24. 12.)
Používateľ: „pozri sa mi na to, že teraz po tvojich úpravách sa oneskorene objavujú či načítavajú prvky“. Namerané na jeho počítači pred opravou: textúry sa kreslili 1,5 s, karta pripravovala povrchy ďalších 1,2 s a súbory appky chodili v 27 kolách po sebe.
- **Model hneď, bohatý vzhľad potom:** projekt sa ukáže v jednoduchých farbách; textúry sa pripravia na pozadí a doplnia naraz (`textury.js`, `scena.js` odev). Stránka na ne nikdy nečaká.
- **Textúry sú hotové obrázky** (`app/textury/`, kreslí ich `tools/textury.mjs`), v prehliadači sa už nepočítajú.
- **Súbory naraz:** po prihlásení si prehliadač vypýta všetky súbory prostredia naraz (`app/predcitanie.js`); na prihlasovacej strane len jej vlastné. Zoznam stráži kontrola.
- **Tiene v 3D nie sú** (24. 12. používateľ: „tieto fľaky v 3D ma hnevajú“) – ubudli aj tri prechody kreslenia. Karta, ktorej bohatý vzhľad trvá nad 45 ms na snímok, dostane jednoduchý.
