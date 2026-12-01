// NAUČENÉ PRAVIDLÁ OSADZOVANIA SPOJOV – jedno miesto pre všetky parametre, ktoré vznikli z pripomienok používateľa.
// Každá pripomienka = nový / upravený parameter tu + riadok v SPOJE_PRAVIDLA.md (prečo, kedy, odkiaľ).
// Algoritmy (spui.js – vvScrew, platesFitAll, symboly…) čítajú hodnoty LEN odtiaľto, aby sa naučené nestratilo.

export const SPP = {
  // ---- THT skrutky námetok → väzník / nárožák (vv) ----
  vv: {
    offEnd: [90, 110, 130, 150],   // mm od zrezaného konca námetku, kde skrutka vstupuje (bližšie sa koniec štiepi – 30. 11.)
    offPref: 110,
    offExt: [90, 110, 130, 160, 190],   // rozšírené hľadanie, keď bežné nevyhovie
    tilts: [0, -10, 10, -20, 20],   // ° sklon skrutky vo výške pásu (rozšírené hľadanie); vodorovne preferované
    tiltPen: 4,
    tiltsAll: [0, -15, 15, -30, 30],   // 3. stupeň – väčšie sklony
    fzAll: [0.15, 0.35, 0.55, 0.75],   // 3. stupeň hľadania – celá výška pásu
    sidePen: 350,                  // obe skrutky jedného pásu z tej istej strany námetku
    outerSidePen: 450,             // rohová dvojica: skrutky z vonkajšej strany (k osi dvojice)                    // penalizácia za 1° sklonu                  // preferovaná vzdialenosť od konca
    tipCover: 6,                   // mm – hrot musí ostať aspoň toľko pod povrchom dreva (vytŕčal pri spodnom páse – 30. 11.)
    embMinD: 6,                    // záber v hostiteľovi aspoň 6 × priemer
    angMin: 20, angMax: 70, angPref: 45,   // uhol v pôdoryse k osi námetku
    fzMin: 0.2, fzMax: 0.8,        // výška v páse (podiel výšky pásu), kolmo na os pásu – horný pás je šikmý (30. 11.)
    cornerDist: 300,               // mm – dva námetky na tom istom hostiteľovi bližšie = rohová dvojica
    cornerStagger: true,           // rohové námetky: skrutky NA STRIEDAČKU po výške, A 1. a 3., B 2. a 4. (30. 11.)
    cornerFzStep: 0.04,            // tolerancia výšky pri striedačke
    skipTopIfNoChord: true,        // námetok bez samostatného horného pásu → horné THT vynechať (trčali do vzduchu – 30. 11.)
    minGapD: 5,                    // skrutky jedného spoja (aj rohovej dvojice) od seba aspoň 5 × d – nie dve tesne vedľa seba (30. 11.)
    gapMax: 2,                     // mm – skrutka nesmie prechádzať vzduchom medzi námetkom a hostiteľom (medzera po osi skrutky) (30. 11.)
    headGapMax: 2,                 // mm – hlava musí dosadnúť na drevo (vstup nie vo vzduchu pri zrezanom konci) (30. 11.)
    longer: {B03: 'B05'},          // automatika: keď typ na mieste nevyhovie pravidlám, dlhší variant (B03 6×100 → B05 6×120) (30. 11.)
    noAngle: true,                 // v spoji vv nie uholník, len THT (30. 11.)
  },
  // ---- uholníky na pomúrnici (ul) ----
  ul: {
    staggerMm: 10,                 // protiľahlé uholníky posunuté ±10 mm (pol rozostupu klincov 40 mm) – klince sa nestretnú
    nailClashMm: 15,               // klince z oboch strán bližšie ako 15 mm = kolízia
    nailClashPen: 300,             // penalizácia za každú dvojicu kolidujúcich klincov (predtým 60 – kolízie prechádzali, 1. 12.)
    nailThroughGangPlate: true,    // klince Konvex sa cez styčníkový plech nastrelia – plech nie je prekážka (30. 11.)
  },
  // ---- symboly v 3D ----
  sym: {
    vvFromHostAxis: 330,           // symbol námetku: 330 mm od OSI hostiteľa po osi námetku, nad spodným pásom → rohové dvojice súmerné (30. 11.)
    vvFromEnd: 230,                // ostatné námetky: symbol 230 mm od konca
    vvMin: 150, vvMax: 400,        // symbol vždy v tomto rozsahu od miesta spoja (1. 12.: symboly ďaleko mimo spoja)
    ulAbovePlate: 150,             // na pomúrnici všetky symboly v rovnakej výške nad pomúrnicou
  },
};
try { window.__spp = SPP; } catch (e) { /* test */ }
