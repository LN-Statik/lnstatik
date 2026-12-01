# Mapa: pravidlo → parameter → kód → kontrola

Každé pravidlo zo SPOJE_PRAVIDLA.md / STATIKA_PRAVIDLA.md, ktoré program vykonáva, má tu riadok. Pravidlo bez riadku = program ho ešte NEpoužíva.

| Pravidlo | Parameter (SPP) | Kód | Kontrola |
|---|---|---|---|
| THT 90–150 mm od zrezaného konca, pref. 110 | vv.offEnd, vv.offPref | spui.js vvScrew | test/kontrola_vv.mjs (off) |
| Hrot ≥ 6 mm pod povrchom | vv.tipCover | spui.js vvScrew | kontrola_vv (out < −6) |
| Záber v hostiteľovi ≥ 6d | vv.embMinD | spui.js vvScrew | kontrola_vv (emb) |
| Rohové námetky na striedačku | vv.cornerStagger, cornerFzStep | spui.js vvScrew | kontrola_vv (fz) |
| Partner rohového = zrkadlový z druhej strany | vv.cornerDist | spui.js vvPartner | kontrola_vv (pa) |
| Skrutky jedného spoja ≥ 5d od seba | vv.minGapD | spui.js vvScrew (clash) | test/kontrola_vzdialenosti.mjs |
| Bez horného pásu → horné THT vynechať | vv.skipTopIfNoChord | spui.js typeShapesFit, checkList | kontrola_vv (žiadne null) |
| Horný pás – výška kolmo na os | – (geometria) | spui.js vvScrew (lo[1]) | kontrola_vv |
| Vzduch ≤ 2 mm, hlava na dreve | vv.gapMax, vv.headGapMax | spui.js vvScrew | kontrola_vv (gap, t0) |
| Rozšírené hľadanie (odsadenie, sklon, celá výška) | vv.offExt, tilts, tiltsAll, fzAll | spui.js vvScrew (search 1–3) | brute_n2.mjs / brute2.mjs |
| Typ nevyhovuje → dlhší variant | vv.longer | spui.js autoApply + vvOk | osadit_rohove.mjs |
| Hrot nevyjde bokom (polomer + 1 mm) | vv.sideClear | spui.js vvScrew sideOk | dbg_side.mjs |
| 5d medzi všetkými skrutkami v hostiteľovi | vv.minGapD | spui.js vvScrew (clash) | kontrola_vzdialenosti.mjs |
| Symbol námetku 330 mm od osi hostiteľa | sym.vvFromHostAxis | spui.js vvSymP | test/pohlad_zhora.mjs |
| Dva uholníky z jednej strany centrované | – | spui.js platesFitAll | test/kontrola_ul.mjs |
| Protiľahlé uholníky ±10 mm | ul.staggerMm (zatiaľ natvrdo 10 v tgtOf) | spui.js platesFitAll | – (doplniť) |
| Kolízia klincov < 15 mm | ul.nailClashMm (zatiaľ natvrdo) | spui.js platesFitAll | – (doplniť) |
| Symboly na pomúrnici v rovnakej výške | sym.ulAbovePlate (zatiaľ natvrdo 150) | spui.js addSym | – |

## Dlh (pravidlá zapísané, ale kód ich neberie zo SPP)
- ul.staggerMm, ul.nailClashMm, sym.ulAbovePlate – prepojiť na SPP.
- Statika: zatiaľ bez SPP – zaviesť `stpravidla.js` pri prvej zmene statiky.
