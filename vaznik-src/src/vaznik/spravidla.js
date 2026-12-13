// NAUČENÉ PRAVIDLÁ OSADZOVANIA SPOJOV – jedno miesto pre všetky parametre, ktoré vznikli z pripomienok používateľa.
// Každá pripomienka = nový / upravený parameter tu + riadok v SPOJE_PRAVIDLA.md (prečo, kedy, odkiaľ).
// Algoritmy (spui.js – vvScrew, platesFitAll, symboly…) čítajú hodnoty LEN odtiaľto, aby sa naučené nestratilo.

export const SPP = {
  // ---- tvary väzníkov podľa typu (archív 2025: 54 zákaziek, 1 450 typov – VAZNIKY_TYPY.md) ----
  typ: {
    uhol: 1.5,     // ° – tolerancia sklonu: N, K = sklon svojej roviny (každá rovina má jeden sklon, roviny môžu mať rôzne); PN, NK = atan(tg α / √2) (archív 100 % zákaziek s jedným sklonom)
    plochy: 0.03,  // sklon dy/dx pod touto hodnotou = vodorovný prút (dolný pás V / N / PN je vždy vodorovný)
    nMax: 3500,    // mm – napájací väzník N dlhší je neobvyklý (archív p90 2 970, max ~3 400)
    nRot: [0, 20, 25], // ° – pootočenie napájacieho väzníka v pôdoryse bez rozmiestnenia: rovnobežne alebo rohové pod 25° (archív: 0° 791×, 25° 194×, 20° 40×)
  },
  // ---- krátka pomúrnica ----
  ulk: {
    shortMax: 800,   // mm – kus pomúrnice kratší = krátka pomúrnica (pod štítovým väzníkom) → 1 uholník z VNÚTORNEJ strany, zvonka štítu ide OSB (2. 12., používateľ) – OVERIŤ hranicu
  },
  // ---- kotva pomúrnice A01 ----
  a01: {
    edgeD: 3,   // os kotvy najmenej 3·d od okraja pomúrnice – EN 1995-1-1 čl. 8.5.1.1, tab. 8.4 (skrutky/svorníky, nezaťažený okraj a4,c = 3d); 2. 12. „kotva veľmi na kraji reziva“
  },
  // ---- krokva na väzníku (kv) ----
  kv: {
    noHost: /^W\d*/i,   // 2. 12. (25ZK050): W = zavetrovací vertikálny väzník – krokva sa s ním nespája (žiadna krokvová spojka)
  },
  // ---- ZAVETROVACÍ VÄZNÍK W – štandardný detail (2. 12., návrh schválený „sprav a uvidíme potom“; firma doteraz „na oko“) – všetko OVERIŤ statikom ----
  zw: {
    step: 300, min: 2, max: 5,   // zvislý W: 1 THT Ø6×120 z vonkajšieho líca susedného V cez V do krajnej zvislice W (2. 12.: z opačnej strany) na každých 300 mm výšky zvislice, aspoň 2, najviac 5 – OVERIŤ
    top: 1,                      // + 1 THT na každom konci zvislo zhora cez horný pás W do krajnej zvislice (2. 12.: „nie šikmo, cez horný pás zhora nadol“) – OVERIŤ
    uhol: 'UHOL05-21', kl: 4,    // dole 1 KPL 4 na každej krajnej zvislici z vnútornej strany W, 2×4 klince (EN 14545 / ETA 22/0631 – OVERIŤ únosnosť)
    span: 1000, endOff: 100,     // šikmý / vodorovný W: THT v mieste styku pásu s väzníkom, najviac každých 1000 mm, 100 mm od konca styku – OVERIŤ
    gapMax: 30,                  // mm – pás W sa „dotýka“ väzníka, keď medzera do jeho líca ≤ 30
    tht: 'THT6-120', thtGab: 'THT6-180',   // ležiaci W prvý od štítu (pod OSB) dlhšia skrutka (F08); zvislý W vždy 120 – 180 by prešla cez V o 65 mm – OVERIŤ
  },
  // ---- zavetrenie kreslené v 3D (2. 12.) ----
  zav: {
    ext: 100,   // mm presah latky za väzník na každom konci (používateľ: „automatické predĺženie aspoň 100 mm“) – OVERIŤ s normou / výrobcom
    prof: {sp: [30, 80], dg: [40, 100], pd: [40, 100], hp: [30, 80]},   // predvolený profil podľa typu (2. 12., návrh schválený „daj to takto“) – OVERIŤ
  },
  // ---- THT skrutky námetok → väzník / nárožák (vv) ----
  vv: {
    earUp: 60,                     // horné THT cez uško nárožáka: cieľová výška 60 mm nad hornou hranou spodného pásu (predtým −20) – „vyššie“ (3. 12., 25ZK055)
    offEnd: [90, 110, 130, 150],   // mm od zrezaného konca námetku, kde skrutka vstupuje (bližšie sa koniec štiepi – 30. 11.)
    offPref: 110,
    offExt: [90, 110, 130, 160, 190],   // rozšírené hľadanie, keď bežné nevyhovie
    tilts: [0, -10, 10, -20, 20],   // ° sklon skrutky vo výške pásu (rozšírené hľadanie); vodorovne preferované
    tiltPen: 4,
    offFine: [90, 100, 110, 120, 135, 150, 170, 190], tiltsFine: [0, -10, 10, -15, 15, -20, 20, -30, 30, -40, 40], fzFine: [0.15, 0.25, 0.35, 0.45, 0.55, 0.65, 0.75, 0.85],   // 4. stupeň
    tiltsAll: [0, -15, 15, -30, 30],   // 3. stupeň – väčšie sklony
    fzAll: [0.15, 0.35, 0.55, 0.75],   // 3. stupeň hľadania – celá výška pásu
    sidePen: 350,                  // obe skrutky jedného pásu z tej istej strany námetku
    outerSidePen: 450,             // rohová dvojica: skrutky z vonkajšej strany (k osi dvojice)                    // penalizácia za 1° sklonu                  // preferovaná vzdialenosť od konca
    tipCover: 6,                   // mm – hrot musí ostať aspoň toľko pod povrchom dreva (vytŕčal pri spodnom páse – 30. 11.)
    embMinD: 6,                    // záber v hostiteľovi aspoň 6 × priemer
    angMin: 20, angMax: 70, angPref: 45,   // uhol v pôdoryse k osi námetku
    fzMin: 0.2, fzMax: 0.8,        // výška v páse (podiel výšky pásu), kolmo na os pásu – horný pás je šikmý (30. 11.)
    cornerDist: 300,               // mm – dva námetky na tom istom hostiteľovi bližšie = rohová dvojica
    cornerCosTol: 0.15,            // rohová dvojica: uhly oboch námetkov k hostiteľovi sa líšia najviac o toto (cos) – inak to nie je rohová dvojica (1. 12.)
    cornerTm: /^N\d/,             // rohové námetky = len námetky (N1, N2…); PN2 → N11 je iný spoj, ktorý sme ešte neriešili (1. 12.)
    cornerStagger: true,
    fzLo: 0.25, fzHi: 0.75,        // striedačka v rozsahu výšky pásu – skrutky trochu bližšie k sebe (1. 12.)           // rohové námetky: skrutky NA STRIEDAČKU po výške, A 1. a 3., B 2. a 4. (30. 11.)
    cornerFzStep: 0.04,            // tolerancia výšky pri striedačke
    skipTopIfNoChord: true,        // námetok bez samostatného horného pásu → horné THT vynechať (trčali do vzduchu – 30. 11.)
    minGapD: 5,                    // skrutky jedného spoja, rohovej dvojice aj VŠETKY v tom istom hostiteľovi od seba aspoň 5 × d (30. 11., rozšírené 1. 12.)
    gapMax: 2,                     // mm – skrutka nesmie prechádzať vzduchom medzi námetkom a hostiteľom (medzera po osi skrutky) (30. 11.)
    headGapMax: 2,                 // mm – hlava musí dosadnúť na drevo (vstup nie vo vzduchu pri zrezanom konci) (30. 11.)
    longer: {},                    // VYPNUTÉ 1. 12. (používateľ: „pridal si aj tam kde to ešte neriešime“) – automatika nemení typ; nevyhovujúce miesto sa len označí v Kontrole
    stages: 1,                     // 1 = len šablóna (vodorovne, striedačka, 45°); rozšírené hľadanie dávalo nepravidelné polohy – „všetko čo nie je takto je zle“ (1. 12.)
    sideClear: 1,                  // mm nad polomer skrutky – bočný odstup hrotu od povrchu (1. 12.)
    noAngle: true,                 // v spoji vv nie uholník, len THT (30. 11.)
  },
  // ---- uholníky na pomúrnici (ul) ----
  ul: {
    overTol: 2.5,                  // uholník smie presahovať hranu dreva o 2,5 mm na každú stranu (používateľ 1. 12.: „daj tú toleranciu 2,5 mm na oba strany“)
    staggerMm: 10,                 // protiľahlé uholníky posunuté ±10 mm (pol rozostupu klincov 40 mm) – klince sa nestretnú
    // kolízia klincov z oboch strán: EC5 8.3.1.1(7) – pri t − t2 ≤ 4d sa hroty nesmú prekrývať → rozstup ako v jednej skupine: pozdĺž a1 = 0,7·10d (28 mm) ALEBO výškovo a2 = 0,7·5d (14 mm); (predtým 15 mm – odhad bez normy, 1. 12.)
    nailClashPen: 300,             // penalizácia za každú dvojicu kolidujúcich klincov (predtým 60 – kolízie prechádzali, 1. 12.)
    fitStep: 5, fitRange: 200,     // dvojica D02 do stredu rozsahu pozdĺž väzníka, kde celé ramená ležia na pomúrnici – krok a dosah hľadania v mm (3. 12., nárožák 25ZK055)
    nailThroughGangPlate: true,    // klince Konvex sa cez styčníkový plech nastrelia – plech nie je prekážka (30. 11.)
  },
  // ---- symboly v 3D ----
  sym: {
    vvFromHostAxis: 330,           // symbol námetku: 330 mm od OSI hostiteľa po osi námetku, nad spodným pásom → rohové dvojice súmerné (30. 11.)
    vvFromEnd: 230,                // ostatné námetky: symbol 230 mm od konca
    vvMin: 150, vvMax: 400,        // symbol vždy v tomto rozsahu od miesta spoja (1. 12.: symboly ďaleko mimo spoja)
    ulAbovePlate: 150,             // na pomúrnici všetky symboly v rovnakej výške nad pomúrnicou
  },
  // ---- pôdorys 2D (4. 12.): šírka pásu prvkov P a G, keď export Pamiru (JSON) prierez nemá ----
  p2d: {sirkaP: 140, sirkaG: 120, symMinPx: 0},      // symMinPx = symbol v 2D najmenej toľko px na obrazovke; 0 = vždy v mierke (13. 12. používateľ: symboly nezväčšovať); mm – OVERIŤ podľa JSON zákazky (TIMBER_TABLE THICKNESS)
  // ---- 2D symbol na mieste spoja (12. 12.): poloha a natočenie podľa výkresu používateľa (SM.dwg 26ZK153, symboly spárované s miestami z 3D).
  //      kľúč „detail@situácia“; dx = pozdĺž prvku (X miesta), dy = naprieč (Y), r = natočenie voči smeru prvku (°). Čo tu nie je = v bode spoja, r 0.
  // ---- 2D detail podľa toho, ČO sa o ČO opiera (12. 12., výkres používateľa 26ZK153): situácia|prvok→hostiteľ (predpony) → detaily; má prednosť pred všeobecným pravidlom situácie
  det2d: {
    'vv|v|O→V': ['B02'], 'vv|v|O→O': ['B02'],      // okapová fošňa na valbovom väzníku / v rohu na fošni: B02 (4×)
    'vv|v|V→V': ['D06'],                           // väzník opretý o valbový väzník: D06 (7×)
    'vv|s|N→NK': ['B01'],                          // námetok na nárožnej krokve: B01 (1×) – OVERIŤ na ďalších zákazkách
    'ul|stit': ['D05'],                            // štítový väzník (leží nad štítovou stenou, zvonka OSB): 1 uholník zvnútra – D05 (4×: V1, V11)
  },
  /* 13. 12. používateľ: „ukladaj len symboly, v ktorých si si na 100 % istý“ – detail@situácia, ktoré na výkrese 26ZK153 sedeli všetky. Ostatné (D02 koniec, E01 krokvová spojka, F07/F01 W, A01, C01, D04) až po vysvetlení. */
  /* 13. 12. oprava stien v pôdoryse 2D (steny2d.js): tol = zhoda čiar [mm], kon = koniec pomúrnice ešte „pri rohu“ [mm], pravy = odchýlka od 90° pre roh L [°], sikmy = pod týmto uhlom je to šev v priamke [°], sipka = max. strana šípky Pamiru [mm], sipkaPar = hroty dvojice od seba [mm]; komín (typ steny v JSON) sa nespája */
  steny: {on: true, tol: 2, kon: 400, pravy: 10, sikmy: 10, sipka: 250, sipkaPar: 300, stlp: 600, uroven: 20, prichyt: 10},      /* stlp = stena kratšia = stĺp (nespája sa) [mm]; uroven = vrch stien v rovnakej úrovni ± [mm]; prichyt = roh steny bližšie ako toľko mm k rohu inej steny sa naň prichytí (drobnosti z Pamiru) */
  isty: ['B01@vv|knk', 'B01@vv|s', 'B01@vv|nknk', 'B02@vv|v', 'B03@vv|r', 'B03@vv|pn', 'D02@ul|m', 'D02@ul|s', 'D05@ul|stit', 'D05@vv|v', 'D06@vv|v', 'E01@vv|v'],
  ostry: 32,      // ° – námetok k nárožáku pod menším uhlom = ostrý (rohový N1)
  stit: {tol: 60},      // mm – väzník je štítový, keď jeho os je v páse rovnobežnej steny (polovica hrúbky steny + tol)
  sym2d: {
    'D02@ul|m': {dx: 0, dy: 0, r: -90}, 'D02@ul|e': {dx: 0, dy: 0, r: -90}, 'D02@ul|s': {dx: 0, dy: 0, r: -90}, 'D02@zw|s': {dx: 22, dy: 0, r: 0}, 'D05@ul|stit': {dx: 0, dy: 45, r: -90},      // 48× presne v bode uloženia
    'E01@kv': {dx: 29, dy: 8, r: -90}, 'E01@vv|v': {dx: 51, dy: 7, r: -90},      // 15× / 5×
    'B01@vv|knk': {dx: -22, dy: 0, r: 0}, 'B01@vv|nknk': {dx: -22, dy: 0, r: 135}, 'B01@vv|s': {dx: -23, dy: 0, r: 0},
    'B03@vv|r': {dx: -119, dy: 0, r: -90}, 'B03@vv|r|ostry': {dx: -159, dy: 0, r: -90},      /* rohový N1 pod ostrým uhlom k nárožáku (~20°): ďalej, aby sa dvojica neprekrývala (111 mm od seba) */ 'B03@vv|pn': {dx: -87, dy: 0, r: -90},
    'D05@vv|v': {dx: -23, dy: 44, r: -90}, 'D06@vv|v': {dx: -30, dy: 53, r: 90},
    'B02@vv|v': {dx: 0, dy: 0, r: -90}, 'F07@zw|s': {dx: -105, dy: 2, r: 90}, 'F01@zw|v': {dx: 4, dy: -321, r: 0}, 'C01@vv|s': {dx: 177, dy: -168, r: 0},
  },
};
try { window.__spp = SPP; } catch (e) { /* test */ }
