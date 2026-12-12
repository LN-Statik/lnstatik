# Archív – pôvodná appka Tectum

12. 12. 2026 používateľ: „toto má byť niečo samostatné… tú druhú appku daj do archívu a daj ju preč – Väzník musí ostať čistý, vyľahčený, len to, na čo slúži“.

Tu je celá pôvodná appka Tectum (projekty, CP, výroba, sklad, chat, sviatočné témy…), ktorá bola na koreňovej adrese
a Väzník sa v nej otváral ako okno. Nie je súčasťou programu – koreňová adresa teraz presmeruje rovno na Väzník (`vaznik/index.html`).

- `index.html`, `src/*.js`, `config.js`, `img/`, `sw.js` – appka Tectum (stav k 12. 12. 2026)
- `vendor/` – knižnice, ktoré používal len Tectum (MSAL, three.js pre sklad 3D, pdf.js, jszip, html2pdf…)

Väzník si od Tectumu bral zoznam zákaziek, rolu a predpony prvkov – teraz ich berie priamo zo servera (`vaznik-src/src/tectum/host.js`).
Server (`server/`) ostáva – je to spoločné API (prihlásenie, položky, knižnica spojov, sklad).
