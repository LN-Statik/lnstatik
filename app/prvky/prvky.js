// Obrazovka ďalších druhov prvkov (model: app/model/prvky.js): nástroj kreslenia, pravý panel a úchopy – jeden druh = jeden súbor v tomto priečinku.
//   {typ, nazov (nadpis panelu), panel(c, P (vybraté tohto druhu), zmiesane) → riadky (polia.js),
//    nastroje?: {kľúč z nastroje.js: {moznosti (predvolené voľby), panel(c) → riadky, vyska?(c) → mm (výška, v ktorej sa kreslí; inak podlaha), bezCiary? (náhľad bez spojnice bodov),
//      priestor?: true (kliknuté body aj K v navrh a enter sú [x, y, z]: výška chyteného bodu, bez chytenia výška, v ktorej sa kreslí; úchop s priestor: true dostane v 3D K tiež s výškou),
//      naStreche?: true (v 3D je kliknutý bod na strešnej rovine pod kurzorom, nie na pracovnej rovine; body prvkov sa nechytajú – miesto si nájde navrh; to isté vie úchop s naStreche: true),
//      rad?: true (tretí bod = koniec radu rovnobežných kusov: číslo je kolmá vzdialenosť od čiary),
//      navrh(c, body, K) → {prvky, typy?, ids (zvýrazniť), popis?, chyba?, hotovo (prvok je týmto bodom hotový), dalej? [body, od ktorých sa pokračuje]} | null (ešte treba ďalší bod),
//      enter?(c, body, K) → to isté (Enter bez čísla)}},
//    uchopy?(p, z, c) → [{id, k, bod, os, pevny, z}], navrhUchopu?(prvky, u, K, dĺžka) → nové prvky, popisUchopu?(u, novy) → text, vyskaUchopu?(p, podlažie, m) → mm (inak vrch stien),
//    ciele?(p, podlažie) → {body: [[x, y, z, druh]], hrany: [[P, Q, z]]} (prichytenie), dvojklik?(c, p)}
//   c: S, K, Z · m = model · pd, hl = aktívne podlažie a hladina · o = voľby nástroja · pohlad '2d' | '3d' · prichyt = zapnuté prichytenie · body = body, ktoré už sú kliknuté · dreva() = drevá modelu bez rozkresleného prvku (počítajú sa raz po zmene, nie pri každom pohybe) · pod() = čo je pod kurzorom {id, bod: [x, y, z]} alebo null
// Náhľad aj výsledok počíta tá istá funkcia navrh – čo vidno, to sa uloží. Vlastník: tento súbor (zoznam); zvonka UI (Map typ → popis), NASTROJE_PRVKOV {kľúč: nástroj}.
import {STLP_UI} from './stlp.js';
import {NOSNIK_UI} from './nosnik.js';
import {KOMIN_UI} from './komin.js';
import {STRESNE_OKNO_UI} from './stresneOkno.js';
import {PRUT_UI} from './prut.js';

const L = [STLP_UI, NOSNIK_UI, KOMIN_UI, STRESNE_OKNO_UI, PRUT_UI];
export const UI = new Map(L.map(x => [x.typ, x]));
export const NASTROJE_PRVKOV = Object.fromEntries(L.flatMap(x => Object.entries(x.nastroje || {})));
