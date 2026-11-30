# Pokyny pre prácu na repozitári

- Odpovedaj po slovensky. Po každej zmene nasadiť (tools_bump.sh, commit, push).
- Heslá nikdy do kódu ani repa (ADMIN_PASSWORD je len v GitHub secrets / server/.dev.vars).

## Zásady UI (od používateľa)
- Cieľ: „jednoduchý a čistý softvér, ktorý dokáže spraviť mnoho“. Krátko, prehľadne, nič navyše.
- Tmavý režim je hlavný. V prehliadači / reporte žiadna oranžová. Prehliadač ukazuje len to, čo pochopí nie-programátor.
- Report = A4 prekrytie so záložkami, nie celoobrazovkové režimy.

## Väzník – spoje
Pred akoukoľvek zmenou osadzovania spojov si prečítaj `vaznik-src/src/vaznik/SPOJE_PRAVIDLA.md`.
Parametre sú v `vaznik-src/src/vaznik/spravidla.js` (SPP). Každú novú pripomienku používateľa zapíš do oboch, aby sa rovnaká chyba neopakovala.
Používateľ píše voľne a rôzne (hovorovo, s obrázkom, „toto vytŕča“) – vytiahni z toho podstatu, preformuluj na jasné technické pravidlo s číslom, kde sa dá, a to zapíš. Keď podstata nie je jasná, krátko sa opýtaj.
Zapisuj aj vlastné poučenia (čo pri ladení zlyhalo, ako to overiť) do sekcie „Poučenia z ladenia“ – nielen pravidlá od používateľa.
