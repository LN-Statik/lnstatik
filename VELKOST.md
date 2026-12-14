# Veľkosť a udržateľnosť – rozpočet a nálezy

Cieľ (používateľ 30. 11.): program nesmie vytvárať obrovské súbory, appka nesmie prerásť do neudržateľna a hlavne nesmie zapĺňať disk (OneDrive sa synchronizuje na disk!).
Meranie: `node tools/size.mjs` (pred nasadením väčšej zmeny). Limity sú v nástroji (LIM) – meniť len vedome a zapísať sem prečo.

## Rozpočet
| Čo | Limit | Prečo |
|---|---|---|
| vaznik/app.js | 1,5 MB | načítanie na tablete, každé nasadenie ho pridá do histórie gitu |
| vaznik/app.css | 160 kB | |
| zdrojový súbor | 3000 riadkov / 200 kB | nad tým rozdeliť (údržba) |
| jeden súbor v repe | 1,5 MB | |
| repo na GitHube | 200 MB | GitHub Pages limit 1 GB, rezerva |
| súbory, ktoré app zapisuje do priečinka zákazky | ≤ 10 MB na zákazku, história obmedzená | OneDrive → disk používateľa |
| dáta v prehliadači (localStorage, cache SW) | len potrebné, staré verzie mazať | disk používateľa |

## Zásady
- Program zapisuje na disk / OneDrive len to, čo treba, komprimované (gzip), BEZ neobmedzenej histórie – história vždy s limitom (počet alebo vek), najstaršie preč.
- Nič neukladať dvakrát (rovnaký obsah = nezapisovať, porovnať odtlačok).
- Veľké knižnice (pdf.js, three) jedna kópia, načítať až keď treba (lazy).
- Generované výstupy (PDF, DXF) sa tvoria na požiadanie, neukladajú sa automaticky.
- Zdrojový súbor nad limitom rozdeliť podľa zodpovednosti, nie podľa počtu riadkov.

## Nálezy (30. 11. 2026)
| Nález | Riziko | Stav |
|---|---|---|
| `model_put` zapisuje do `05_Statika/Tectum/historia/` novú kópiu modelu pri každom načítaní zo zdrojových súborov – BEZ LIMITU (server/src/index.js) | rastie OneDrive → disk | opravené 30. 11. – do histórie len pri zmene podkladov (same), max. 10 najnovších, staršie sa mažú (server model_put) |
| pdf.worker.min.mjs dvakrát (vendor/pdfjs a vaznik/) – 2,7 MB | veľkosť repa | opravené 30. 11. – Väzník si balil vlastný pdf.js (npm pdfjs-dist) a kopíroval worker; teraz používa /vendor/pdfjs (tá istá verzia 4.10.38): −1,3 MB worker, −0,3 MB balík |
| každé nasadenie commitne minifikovaný app.js (~1,1 MB) → história gitu rastie (520 commitov, repo 25 MB) | dlhodobo veľkosť repa | sledovať; pri 150 MB zvážiť vydávanie balíka mimo histórie (GitHub Actions build) |
| história spojov v D1 (vazsph) | – | v poriadku: max. 60 verzií na zákazku |

- 14. 12.: Zákazky otvárané na PC z vlastného priečinka → kópia len troch podkladov (.ifc, .dxf, .json) do OneDrive `1_Projekty/Vyvoj/<zákazka>` (prepíše sa, bez histórie; nahráva sa len zmenený súbor), aby ich otvoril telefón. OneDrive = disk používateľa – pri veľa zákazkách priečinok Vyvoj občas upratať.
