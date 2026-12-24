# Rýchle kreslenie krovu – ako sa kreslí, zásady ponúk, ako sa meria (23. 12. 2026)

Zadanie používateľa: nakresliť 20 rôznych striech, nájsť, kde kreslenie zdržuje, a spraviť na to riešenie. Z toho vyšlo: **ukáž miesto, appka ukáže zvyšok bledo, Enter = áno.** Bledý celý rad väzníkov pod kurzorom používateľ zrušil (23. 12.: „toto, že mi sem ponúkne takto dve rezivá, sa mi nepáči… to daj preč“) – ostali valbové konce a „aj na rovnakých miestach“; merané časy nižšie sú ešte s ním.

## Ako sa rýchlo kreslí
1. Steny číslami, nástroj Strecha, klik do domu, Enter. Sklony, štíty a presahy v paneli.
2. Nástroj Väzník (alebo Väzba). Kým v projekte žiadny nie je, v paneli je „Ako naposledy“ – rozmery a rozostupy z posledného kreslenia na tomto počítači.
3. Dva kliky zo steny na stenu = jeden väzník. V paneli alebo v lište zapni Rad, ťahaj ho a klikni (číslo + Enter = dĺžka). Vedľa vybratého väzníka vidno vzdialenosti k susedom – číslo sa dá prepísať, plus pridá ďalší.
4. K hotovým väzníkom sa ponúknu valbové konce naraz (nárožné, námetky, vejár, krokvy) → Enter. Číslo = prvý námetok od rohu.
5. Čo ponuka nepozná, nakresli raz v jednom rohu → „Aj na 3 rovnakých miestach“ → Enter.
6. Bez pomocných čiar: kurzor na stenu, číslo a Enter = začiatok tak ďaleko od bližšieho rohu; druhý klik stačí približne oproti, kus ide presne kolmo.

## Zásady ponúk
- Bledé = návrh, uloží ho len Enter alebo tlačidlo na páse. Klik kreslí ako vždy, pravé tlačidlo ponuku nikdy neprijme, Esc zruší najprv číslo a potom ponuku. Vypína sa v Skratkách.
- Čo je bledo, to sa uloží. Každý kus je samostatný a vznikne tou istou cestou ako nakreslený rukou; jeden Enter = jeden krok späť.
- Radšej menej kusov ako chyba: čo by išlo cez iný kus alebo by viselo, ponuka vynechá (`app/model/ciste.js`). Keby z radu ostalo menej ako polovica, neponúkne nič.
- Kus, ktorý na tom mieste už stojí, sa druhýkrát neponúkne.
- Všetky čísla sú v paneli nástroja, predvolené na jednom mieste (`PREDVOLENE` v `app/projekt/model.js`): prvý väzník 2 000 a prvá väzba 1 000 od steny valby, prvý námetok 1 200 od rohu.
- Ponuka sa počíta raz a pamätá sa, kým sa model nezmení.

## Ako sa meria
- 17 skutočných striech z archívu a 3 vymyslené klasické krovy (v archíve žiadny nebol). V repe nie sú žiadne údaje o zákazkách.
- Program v skúšobni kreslí tie isté strechy skutočnými klikmi, číslami a klávesmi v appke pred zmenami a po nich a počíta úkony. Čas = klik 1,1 s · číslo s Enter 1,5 s · výber nástroja 1 s · klávesa 0,4 s · premyslenie kroku 1,5 s.
- Je to odhad z počtu úkonov, nie stopky: program výkres vopred pozná, človek bude pomalší pred aj po. Platí pomer, nie minúty. Pri meraní „po“ už boli v pamäti („Ako naposledy“) jeho obvyklé rozmery.
- Každá zmena ponúk: `cd api && node test/ponuky.test.mjs`. Navyše hromadná skúška na náhodných domoch (13 tvarov po 60): 0 kusov cez seba, 0 pripomienok kontroly.

## Výsledok (kliky pred → po, koľkokrát rýchlejšie)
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

## Otvorenie projektu (24. 12.)
Používateľ: „pozri sa mi na to, že teraz po tvojich úpravách sa oneskorene objavujú či načítavajú prvky“. Namerané na jeho počítači pred opravou: textúry sa kreslili 1,5 s, karta pripravovala povrchy ďalších 1,2 s a súbory appky chodili v 27 kolách po sebe.
- **Model hneď, bohatý vzhľad potom:** projekt sa ukáže v jednoduchých farbách; textúry sa pripravia na pozadí a doplnia naraz (`textury.js`, `scena.js` odev). Stránka na ne nikdy nečaká.
- **Textúry sú hotové obrázky** (`app/textury/`, kreslí ich `tools/textury.mjs`), v prehliadači sa už nepočítajú.
- **Súbory naraz:** po prihlásení si prehliadač vypýta všetky súbory prostredia naraz (`app/predcitanie.js`); na prihlasovacej strane len jej vlastné. Zoznam stráži kontrola.
- **Tiene v 3D nie sú** (24. 12. používateľ: „tieto fľaky v 3D ma hnevajú“) – ubudli aj tri prechody kreslenia. Karta, ktorej bohatý vzhľad trvá nad 45 ms na snímok, dostane jednoduchý.
