# Mapa novej appky LNStatik (od 20. 12. 2026)

Adresa: https://app.lnstatik.sk (GitHub Pages) · server: https://lnstatik-jadro.lnstatika.workers.dev (Cloudflare Worker)

```
index.html                  vstup; prísna CSP (len vlastné súbory, server jadra)
app/
  start.js                  rám appky: bez relácie → prihlásenie; inak hlavička + obrazovka podľa adresy (#/projekty, #/nastavenia)
  jadro/                    ── JADRO PRIHLÁSENIA (prehliadač) – nič mimo neho nepozná token ani kľúč zariadenia
    api.js                  spojenie so serverom, token relácie (len v tejto karte), volaj() pre ostatných
    zariadenie.js           kľúč zariadenia (ECDSA P-256, nevytiahnuteľný, v IndexedDB), podpis výzvy
    obrazovka.js            prihlasovacie kroky: meno+heslo → overovacia appka / kód / čakanie na schválenie; zmena hesla
  zakazka/                  obrazovka zákazky (#/zakazka/<číslo>)
    zakazka.js              spája lištu a plochu; pohľad 2D / 3D si pamätá karta
    lista.js                horná lišta (logo, číslo → zákazky, 2D/3D, panely Projekt … Tlač, späť/dopredu zatiaľ vypnuté)
    panel.js                okno panela v strede nad stmavenou plochou (×, Esc, klik mimo) – zatiaľ „Pripravujeme“; otvorený panel určuje zakazka.js
    dolna.js                dolná lišta – ostrovček pohľadu: mriežka · zobrazenie prvkov (zatiaľ vypnuté) · celý pohľad
    koliesko.js             rozlíšenie kolieska myši a touchpadu (posun dvoma prstami / roztiahnutie prstov)
    scena.js                pracovná plocha – jedna scéna three.js (Z hore, m), pohľad 3D (otáčanie) a 2D (zhora); kreslí sa len pri zmene
  projekt/                  ── SÚBOR PROJEKTU (.lns) – vlastný tvar LNStatik, otvorí ho len appka
    subor.js                zbal / rozbal: hlavička „LNS“, verzia, SHA-256 (poškodenie), obsah gzip + premiešaný
    model.js                obsah projektu (údaje + model prvkov), meno priečinka, platné číslo
    ulozisko.js             disk: nový projekt (priečinok „číslo názov“ + číslo.lns, nikdy neprepíše), otvorenie súboru zákazky
  obrazovky/
    projekty.js             výber zákazky: nacitajProjekty() pripraví údaje počas načítavania, projekty() ich ukáže; Nový projekt
    nastavenia.js           koliesko (len správca): Vitajte · Zariadenia (schváliť / zamietnuť / odobrať)
  spolocne/
    okno.js                 vyskakovacie okno s formulárom (Zrušiť, Esc, klik mimo, chyba ako veta) – jediné pre celú appku
    priecinok.js            priečinok projektov v PC (pamätá IndexedDB), zákazky do hĺbky 3 + súbor .lns v nich
    nacitanie.js            obrazovka načítavania po prihlásení (logo, pás priebehu, krok) – projekty sa ukážu až hotové
    roh.js                  spoločné časti lišty: logo s menu (Odhlásiť sa), pravý roh (obnoviť, celá obrazovka, koliesko s ohlásením)
    ui.js                   h() – stavanie obrazovky len cez text (nikdy HTML z reťazca), ikony, QR ako SVG
    styl.css                jeden štýl pre všetko
  vendor/qrcode.js          qrcode-generator 1.4.4 (MIT) – QR pre overovaciu appku
  vendor/three.module.min.js three.js r170 (MIT) – 3D / 2D plocha zákazky
api/                        ── SERVER (Cloudflare Worker „lnstatik-jadro“)
  src/index.js              prijme požiadavku: povolený pôvod, veľkosť, JSON; pošle ju jadru alebo projektom; bezpečné hlavičky
  src/jadro/                ── JADRO PRIHLÁSENIA (server) – jediné s databázou lnstatik-jadro
    jadro.js                postup prihlásenia, relácie, zariadenia, zámky, správa (schvaľovanie)
    krypto.js               heslá (HMAC + PBKDF2), šifrovanie tajomstva appky (AES-GCM), porovnanie v konštantnom čase
    totp.js                 overovacia appka (RFC 6238)
    zariadenie.js           overenie podpisu zariadenia, odtlačok kľúča
  src/projekty.js           zoznam projektov (len čítanie databázy projektov „lnstatik“)
  migrations/               tabuľky jadra
  test/jadro.test.mjs       39 kontrol servera vrátane útokov (npm test)
  test/appka.test.mjs       celý postup v prehliadači + snímky /tmp/appka-*.png
tools/
  kontrola.mjs              stráži hranice jadra a bezpečnosť (pred nasadením 0 chýb)
  vplyv.mjs                 čo zmena súboru ovplyvní
  zmeny.mjs                 denník zmien ZMENY.md
test/                       STARÁ appka zmrazená (app.lnstatik.sk/test) – kópia z vetvy stara-appka, s novou sa nemieša
server/                     STARÝ server (frozen) – drží databázu projektov a dennú zálohu; nová appka ho nevolá
```

## Toky
- **Prihlásenie:** výzva → podpis zariadenia + meno + heslo → (prvé: QR overovacej appky → kód → 10 záložných kódov) → známe zariadenie = relácia · nové = kód z appky → čaká → správca schváli s kódom → relácia.
- **Relácia:** token len v pamäti karty (sessionStorage), na serveri len odtlačok; 12 h najviac, 2 h nečinnosť; zamietnutie zariadenia ju ukončí.
- **Projekty:** obrazovka → volaj('/projekty') → server overí reláciu v jadre → projekty.js číta databázu projektov.
