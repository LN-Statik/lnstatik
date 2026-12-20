# ZMENY – denník (posledné hore, najviac 60)
Keď niečo prestane fungovať: 1) pozri posledné záznamy, 2) „dotýka sa“ ukazuje, kde hľadať, 3) `git log -p -- <súbor>` ukáže presný kód.

## 2026-12-20 22:01 – spodná lišta a pravý ostrov: jeden kód pre 2D aj 3D (bez kópie); zbytky v kóde na 0 (15 premenných, 5 CSS); nástroje vplyv.mjs a zmeny.mjs
- `vaznik/2d/plan2d.js` → dotýka sa: ws.css, vaznik/app/tip.js, vaznik/spoje/paleta.js, vaznik/app/lista.js, vaznik/app/scena3d.js, vaznik/app/vaznik.js
- `vaznik/app/lista.js` → dotýka sa: vaznik/2d/plan2d.js, vaznik/app/scena3d.js, ws.css, vaznik/spoje/paleta.js, vaznik/model/kreslenie.js, vaznik/model/prichytenie.js
- `vaznik/app/scena3d.js` → dotýka sa: vaznik/app/lista.js, vaznik/model/kreslenie.js, ws.css
- `vaznik/model/kreslenie.js`
- `vaznik/model/prvky.js`
- `vaznik/spoje/paleta.js`
- `vaznik/spoje/spedit3d.js`
- `vaznik/spoje/spkat.js`
- `vaznik/spoje/spojepanel.js`
- `vaznik/spoje/spui.js`
- `vaznik/statika/statzat.js`
- `vaznik/statika/vrstva3d.js`
- `ws.css`
