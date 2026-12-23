# Väzníky – výplň zmeraná na výrobných dátach

Pravidlá tvaru väzníka v appke a z čoho sú. Čísla sú počty kusov z výrobných súborov používateľa (len počty, žiadne údaje zákaziek).

## Námetok (N) a nárožný väzník (PN)
23. 12. používateľ: „námetky sa vygenerovali prečo takto divne?“ Zmerané na 469 námetkoch a 154 nárožných väzníkoch zo 41 zákaziek (`app/model/vyplnNametku.js`):
- **Krátky:** zvislica nad podperou a koncová zvislica pri nosnom väzníku – kým pole horného pásu medzi nimi nemá viac ako približne 1 500 mm.
- **Dlhší:** od podpery diagonála do stredu horného pásu a odtiaľ k päte koncovej zvislice.
- **Zdvihnutý koniec** (odkvap vyššie): zvislica nad podperou a diagonála od jej päty; krátky zdvihnutý má jednu diagonálu k vrchu koncovej zvislice.
- Nový kus **nepreberá ručne upravený tvar** zo starších pokusov, ktoré v projekte už nič nepoužíva. Tvar typu sa dá vrátiť tlačidlami „Výplň znova automaticky“ a „Pásy znova podľa strechy“.
- Dolný pás skrátený v reze tak, že **nedočiahne na nosný väzník**, nahlási kontrola (23. 12. používateľ: „sú tie neštandardné námetky… na to si sa pozrel?“) a jedným klikom vráti tvar podľa strechy všetkým kusom typu.

## Rôzne výšky odkvapov a typ s horným pásom
23. 12. používateľ: „over si, či sa bude kresliť správne, ak budú rôzne výšky okapov… prejdi si aj typ s horným pásom“.
- Zdvihnutý koniec, ktorého zvislica stojí na podpere alebo visí na nosnom väzníku, má diagonálu **od päty zvislice hore** k prvému uzlu horného pásu – takto to má 230 z 234 zdvihnutých koncov v 50 zákazkách.
- Zdvihnutý odkvap bez vlastnej zvislice ju dostane nad vonkajšou podperou (aspoň dvojnásobok šírky diagonály).
- Stráži `vazniky.test.mjs`: 720 rôznych odkvapov (výška, sklon, uloženie na SP aj HP) a 16 valieb – nič cez nič, každý uzol podopretý.

## Kreslenie a úprava (platí pre väzníky aj klasický krov)
23. 12. používateľ: „orto nie vždy fungovali, záchytné body boli čudné a vždy iné, hlavne ak som už niečo pridal a chcel upraviť“.
- **Orto je vždy rovno.** Bod pod kurzorom, ktorý leží vedľa, určí len dĺžku (vedie k nemu vodiaca čiara), smer nezmení. Nárožný, nárožná a úžľabná krokva idú po hrane strechy, orto ich nemení.
- **Záchytné body majú poradie** (`zakazka/prichytenieKrovu.js`): 1. rohy domu a čiary používateľa, 2. stredy strán, osi priečnych stien, hrebeň a nárožia, 3. líca, odkvap, podpery, 4. hotový krov (až pri druhom bode). To isté miesto kurzora chytí vždy ten istý bod, aj keď pribudnú väzníky. Číslo pri kurzore je vzdialenosť od rohu domu.
- **Vodiaca čiara** ide len z bodu, pri ktorom kurzor postál.
- **Ťahanie konca:** za kurzorom ide koniec, ktorý vidno. Kde ho niečo drží, ostane stáť a popis to povie (po okraj strechy, po zlom strechy, na pomúrnici, na PN1, kratší nejde) – model sa vtedy nezmení. Príliš krátky väzník sa neuloží.
- **Ťahanie stredu** posúva nabok; z čiar chytá len rovnobežné, susedný väzník nie.
- Stráži `kreslenie-krovu.test.mjs` (náhodné kurzory, celé dráhy koncov, obrazovka 2D aj 3D).

## Čo je OVERIŤ
Výplň je tvar, nie posudok – prierezy, styčníkové dosky a potrebu stuženia určí až statika.
