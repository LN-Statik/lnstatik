# Väzníky – výplň zmeraná na výrobných dátach

Pravidlá tvaru väzníka v appke a z čoho sú. Čísla sú počty kusov z výrobných súborov používateľa (len počty, žiadne údaje zákaziek).

## Námetok (N) a nárožný väzník (PN)
23. 12. používateľ: „námetky sa vygenerovali prečo takto divne?“ Zmerané na 469 námetkoch a 154 nárožných väzníkoch zo 41 zákaziek (`app/model/vyplnNametku.js`):
- **Krátky:** zvislica nad podperou a koncová zvislica pri nosnom väzníku – kým pole horného pásu medzi nimi nemá viac ako približne 1 500 mm.
- **Dlhší:** od podpery diagonála do stredu horného pásu a odtiaľ k päte koncovej zvislice.
- **Zdvihnutý koniec** (odkvap vyššie): zvislica nad podperou a diagonála od jej päty; krátky zdvihnutý má jednu diagonálu k vrchu koncovej zvislice.
- Nový kus **nepreberá ručne upravený tvar** zo starších pokusov, ktoré v projekte už nič nepoužíva. Tvar typu sa dá vrátiť tlačidlami „Výplň znova automaticky“ a „Pásy znova podľa strechy“.

## Rôzne výšky odkvapov a typ s horným pásom
23. 12. používateľ: „over si, či sa bude kresliť správne, ak budú rôzne výšky okapov… prejdi si aj typ s horným pásom“.
- Zdvihnutý koniec, ktorého zvislica stojí na podpere alebo visí na nosnom väzníku, má diagonálu **od päty zvislice hore** k prvému uzlu horného pásu – takto to má 230 z 234 zdvihnutých koncov v 50 zákazkách.
- Zdvihnutý odkvap bez vlastnej zvislice ju dostane nad vonkajšou podperou (aspoň dvojnásobok šírky diagonály).
- Stráži `vazniky.test.mjs`: 720 rôznych odkvapov (výška, sklon, uloženie na SP aj HP) a 16 valieb – nič cez nič, každý uzol podopretý.

## Čo je OVERIŤ
Výplň je tvar, nie posudok – prierezy, styčníkové dosky a potrebu stuženia určí až statika.
