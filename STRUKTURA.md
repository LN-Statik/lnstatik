# Štruktúra kódu Väzníka (mapa – kde čo je)

Pred prácou prečítaj len skupinu, ktorej sa úloha týka. Kontrola mapy: `node tools/kod/mapa.mjs` (každý súbor musí byť tu zapísaný).

## Princíp (jedna veta)
Zákazka = **prvky appky** v `SP.drw` (väzníky, steny, strecha, prúty…) + typy väzníkov na serveri (`vt_load`) → `drwMerge` z nich postaví **model R** → ten istý R kreslí 2D aj 3D, z neho idú spoje, statika aj výstupy. Podklady (.ifc .json .dxf) sa čítajú **len raz** pri premene (NATIV.md).

## Tok dát
```
načítanie (app/nacitanie.js) ──► SP (spoje/stav.js: SPS.SP = drw, list, chk, …)
                                 └► R = drwMerge(SP.drw)  (model/prvky.js)
úprava prvku: model/kreslenie.js (drwTool) → SP.drw → drwMerge → R → app/scena3d.js (3D) + 2d/plan2d.js (2D)
spoje:        2D symboly (2d/plan2d.js, SPS.z2d) → spoje/spui.js (vrstva 3D, osadenie) → SP.list → spoje/vypis.js (sklad, montáž)
statika:      statika/vrstva3d.js (zaťaženie, sily, posúdenie, rez v 3D) + statika/* (výpočty, report); dáta prvkov (anaData) v spoje/spui.js
výstupy:      vystupy/* (tlač, protokoly, rezivo, sklad)
```

## Skupiny (priečinky v `vaznik-src/src/`)

### `main.js`, `spolocne/` – štart a server
| súbor | čo robí |
|---|---|
| `main.js` | vstup appky: prihlásenie, rola, otvorenie Väzníka |
| `spolocne/api.js` | volania servera (token, 401 → nové prihlásenie) |
| `spolocne/host.js` | zoznam zákaziek, predpony, rola zo servera |
| `spolocne/zadanie.js` | spoločná databáza spojov firmy (šablóna kancelárie) |
| `spolocne/rect.js` | `rectOf` – poloha plochy na obrazovke bez prepočtu stránky pri každom pohybe myši (proti sekaniu) |
| `spolocne/ikony.js` | jednotná sada ikon (NI, ni) – spodný dok, ľavý výber, zobrazenie (19. 12.) |

### `vaznik/app/` – kostra appky
| súbor | čo robí |
|---|---|
| `vaznik.js` | stav VZ, hlavička, stránka (draw), prepínanie 2D/3D, tabule (Spoje, Sklad, Protokoly, Tlač), rez a pôdorys do tlače |
| `nacitanie.js` | **načítanie zákazky**: A) prvky appky, B) jednorazová premena importu (natConvert), C) nový projekt; loadFinish = 2D, zaťaženie, zavetrenie, 3D, statika |
| `scena3d.js` | **3D scéna** (view3d → api3): drevo, steny, pomúrnica, strecha, kamera, výber oknom, rez, režimy, prepojenie na kreslenie a vrstvu spojov |
| `diag.js` | diagnostika (Ctrl+Shift+D → `<zákazka>-stav.json`) |
| `disk.js` | vlastný priečinok projektov (zdroj podkladov) |
| `tip.js` | bublina s popisom |
| `logo.js` | logo do výpisov |
| `lista.js` | výber Hladiny · Prvky strechy · Spoje vľavo v spodnom doku (variant 7, 19. 12.) – otvára panely pri ľavom okraji |

### `vaznik/model/` – prvky a model
| súbor | čo robí |
|---|---|
| `prvky.js` | **geometria prvkov**: väzníky (typy, osadenie podľa strechy), steny (os, hrúbka, výška – wallOf), strešné roviny, `drwMerge` (prvky → model R), `impWalls` (steny z importu pri premene) |
| `kreslenie.js` | **kresliaci nástroj** `drwTool`: výber, kreslenie, presun, kópia, zrkadlenie, úchopy, kóty, panel vlastností (2D aj 3D) |
| `natyp.js` | typy väzníkov z importu (`natFromIfc`), zostava väzníka z typu (`natAsm`), balenie na server, strecha z IFC (`natRoof`) |
| `ifc.js` | čítanie .ifc (len pri premene) |
| `ifcroof.js` | `buildRoofIfc` – stavba modelu R zo zostáv (používa sa vždy) |
| `prut.js` | rozmery prúta z telesa |
| `objekty.js` | objekty modelu (stena, väzník) – popis pri kliknutí |
| `skupiny.js` | skupiny prvkov podľa významu (2D, 3D, statika) |
| `prichytenie.js` | prichytenie, smery (ortho) a uhol – jedno nastavenie pre 2D aj 3D, okná s výberom v spodnej lište |
| `uchopy.js` | úchopy – jednotná práca s prvkami |
| `pomedit.js` | úprava pomúrnice v 3D |
| `zavetrenie.js`, `zavedit.js` | zavetrenie: druh a poloha / kreslenie a úpravy v 3D |

### `vaznik/2d/` – výkres 2D
| súbor | čo robí |
|---|---|
| `plan2d.js` | **2D výkres**: model zhora, symboly spojov, hladiny (zámky), výber oknom, čiary, kóty, výkres A3 |
| `dxf2d.js` | čítanie / zápis DXF |
| `draw2d.js` | pomôcky kreslenia (prichytenie, priesečníky) |
| `osad2d.js` | návrh symbolov v pôdoryse |
| `navrh2d.js` | návrh symbolov z miest spojov |
| `blok2d.js` | bloky symbolov z výkresu používateľa |
| `steny2d.js` | spojenie rohov stien a pomúrnic (pri premene) |
| `symorig.js` | pôvodné symboly Tectum (vektor) |

### `vaznik/3d/` – 3D geometria a ovládanie
| súbor | čo robí |
|---|---|
| `geom3d.js` | presná 3D geometria strechy (bez Three.js) |
| `layer3d.js` | telesá do 3D (solidGeo, plechy, komíny) |
| `nav3d.js`, `wheel.js` | ovládanie kamery, myš / touchpad |

### `vaznik/spoje/` – spoje
| súbor | čo robí |
|---|---|
| `stav.js` | **stav spojov SPS**, načítanie / uloženie na server, krok späť / dopredu |
| `spui.js` | **vrstva spojov v 3D** `spLayer3d` (veľký uzáver – časti nižšie) |
| `paleta.js` | paleta vpravo, editor štandardných spojov, automatické spoje |
| `vypis.js` | výpis prostriedkov (sklad, montáž), databáza spojov |
| `obrazky.js` | ikony symbolov, náhľady typov a kusov, rám prvku |
| `spojepanel.js` | tabuľa Spoje (tlačidlo v hlavičke) |
| `spoje.js` | miesta spojov (`contacts`), pomúrnica (`platesOf`), výpis |
| `miesta.js` | situácia miesta (jedna pravda pre 2D aj 3D) |
| `spkat.js` | databáza typov a prostriedkov, symboly |
| `spgeo.js` | 3D tvar kusov, typy z kusov |
| `spedit3d.js` | presné kladenie kusov v 3D |
| `spravidla.js` | **SPP** – čísla pravidiel osadzovania |
| `platechk.js`, `plechy0.js` | styčníkové plechy (kontrola, katalóg) |
| `krovhw.js` | katalóg spojovacieho materiálu |
| `vec.js` | vektory 3D |

**`spui.js` – časti uzáveru `spLayer3d`** (hľadaj nadpis): ZAOSTRENIE · MODELÁR · DETAIL PODĽA VZDIALENOSTI · KONTROLA · NÁSTROJ POMÚRNICA · ZAVETRENIE · UHOĽNÍK / SPOJKA · PRVKY V OKOLÍ · STYČNÍKOVÉ PLECHY · UHOĽNÍKY NA POMÚRNICI · KOTVENIE POMÚRNICE · THT V UZLE NÁMETKU · KROKVOVÁ SPOJKA · UPRATANIE.
Statika v 3D je oddelená v `statika/vrstva3d.js` (volá sa z `spLayer3d` ako `_st = statVrstva3d(_sv)`: `_sv` = čo statika potrebuje zo spojov, `_st` = čo spoje volajú zo statiky).

### `vaznik/statika/` – statika
| súbor | čo robí |
|---|---|
| `statzat.js` | zaťažovacie stavy, kombinácie |
| `statsolve.js` | rovinný prútový výpočet |
| `statvietor.js` | vietor – oblasti na streche |
| `statprierez.js` | prierez a materiál |
| `ec5.js` | únosnosť spojov EN 1995 |
| `statreport.js` | report statiky (tlač) |
| `vrstva3d.js` | **statika v 3D**: zaťaženie na modeli, vnútorné sily, posúdenie, plechy, priehyb, prenos síl, podpery, výkres v reze (úchopy, kóty), kreslenie statiky |

### `vaznik/vystupy/` – výstupy a nastavenia
| súbor | čo robí |
|---|---|
| `tlac.js` | tabuľa Tlač (zoznam dokumentov, náhľad) |
| `vystupy.js` | výkresy a výpisy na tlač |
| `protokoly.js` | tabuľa Protokoly |
| `rezivo.js` | výpis reziva |
| `skset.js` | Nastavenia → Sklad |
| `predpony.js` | Nastavenia → predpony prvkov |
| `kontrola.js` | kontrola projektu (✓ v hlavičke) |

## Pravidlá udržiavania
- Nový kód patrí do skupiny podľa toho, **čo robí** (nie podľa toho, odkiaľ sa volá). Novú funkciu nepridávať do `vaznik.js` ani `spui.js`, ak má vlastnú skupinu.
- Súbor nad ~150 kB rozdeliť: `node tools/kod/rozdel.mjs <súbor> <nový> a-b "hlavička"` (importy doplní sám); časť veľkej funkcie (uzáveru): `vytiahni.mjs` + `importy.mjs`.
- Každý nový súbor začína jedným riadkom: SKUPINA – čo robí. Potom zapísať do tejto mapy.
- Pred nasadením: `node tools/kod/kontrola.mjs` = 0 chýb (nedefinované mená sú pád appky), `node tools/kod/mrtvy.mjs` (nepoužitý kód preč), `node tools/kod/mapa.mjs`.
- Staré veci sa nenechávajú „pre istotu“ v programe – história je v gite (archív zmazaný 19. 12.).
