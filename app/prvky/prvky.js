// Obrazovka ďalších druhov prvkov (model: app/model/prvky.js): nástroj kreslenia, pravý panel a úchopy – jeden druh = jeden súbor v tomto priečinku.
//   {typ, nazov (nadpis panelu), panel(c, P (vybraté tohto druhu), zmiesane) → riadky (polia.js),
//    nastroje?: {kľúč z nastroje.js: {moznosti (predvolené voľby), panel(c) → riadky, vyska?(c) → mm (výška, v ktorej sa kreslí; inak podlaha), bezCiary? (náhľad bez spojnice bodov; aj funkcia volieb), obdlznik?(voľby) (dva rohy: číslo = šírka, Tab, výška),
//      navrh(c, body, K) → {prvky, typy?, ids (zvýrazniť), popis?, chyba?, koty? [[bod, bod, poloha čiary]…], hotovo (prvok je týmto bodom hotový), dalej? [body, od ktorých sa pokračuje]} | null (ešte treba ďalší bod),
//      enter?(c, body, K) → to isté (Enter bez čísla), cislo?(c, body, K, L) → to isté (napísané číslo + Enter, aj keď ešte nie je žiadny bod), tab?(o) (Tab zmení voľbu nástroja)}},
//    uchopy?(p, z, c) → [{id, k, bod, os, pevny, z}], navrhUchopu?(prvky, u, K, dĺžka) → nové prvky, popisUchopu?(u, novy) → text, vyskaUchopu?(p, podlažie) → mm (inak vrch stien),
//    ciele?(p, podlažie) → {body: [[x, y, z, druh]], hrany: [[P, Q, z]]} (prichytenie), dvojklik?(c, p)}
//   c: S, K, Z · m = model · pd, hl = aktívne podlažie a hladina · o = voľby nástroja · pohlad '2d' | '3d' · pod() = čo je pod kurzorom {id, bod: [x, y, z]} alebo null · luc() = lúč pod kurzorom {o, d} (mm) · chytene = bod K je prichytený
// Náhľad aj výsledok počíta tá istá funkcia navrh – čo vidno, to sa uloží. Vlastník: tento súbor (zoznam); zvonka UI (Map typ → popis), NASTROJE_PRVKOV {kľúč: nástroj}.
import {STLP_UI} from './stlp.js';
import {OTVOR_UI} from './otvor.js';
import {STROP_UI, OTVOR_STROPU_UI} from './strop.js';

const L = [STLP_UI, OTVOR_UI, STROP_UI, OTVOR_STROPU_UI];
export const UI = new Map(L.map(x => [x.typ, x]));
export const NASTROJE_PRVKOV = Object.fromEntries(L.flatMap(x => Object.entries(x.nastroje || {})));
