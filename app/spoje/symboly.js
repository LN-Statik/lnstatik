// Symboly spojov pre ľavú lištu (21. 12. používateľ vybral „J4 – stĺpec podľa režimu“). Zatiaľ len kostra na prípravu:
// tvar = čo spája, farba = čím, výplň = výška (ako v starej appke). Zloženie a pravidlá kladenia sem nepatria – prídu zo servera.
// Vlastník: tento súbor; zvonka SKUPINY_SPOJOV a symbolSpoja(kod, px).
import {s} from '../spolocne/ui.js';

const ZEL = '#5BC88A', THT = '#E5707E', PAS = '#5B9BF0', UHO = '#A98BF5', SPJ = '#D78BE0';
const ciara = (d, f, w = 1.8) => ['path', {d, fill: 'none', stroke: f, 'stroke-width': w}];
const plocha = (d, f, o = 1) => ['path', {d, fill: f, 'fill-opacity': o, stroke: f, 'stroke-width': 1.8}];
const KRIZ = 'M4 4l12 12M16 4 4 16', TROJ = 'M10 4 16 15H4z', KRUH = 'M10 4a6 6 0 1 0 0 12 6 6 0 0 0 0-12z', OSI = 'M10 4v12M4 10h12';

// [kód, popis (titulok), kreslenie 20 × 20]
export const SKUPINY_SPOJOV = [
  ['Kotvenie', [['A01', '1× kotva', [ciara(KRIZ, ZEL, 2)]]]],
  ['THT skrutky', [
    ['B01', '2× THT', [ciara(TROJ, THT)]],
    ['B02', '2× THT', [plocha(TROJ, THT)]],
    ['B03', '4× THT', [ciara('M10 3l4 7-4 7-4-7z', THT), plocha('M14 10l-4 7-4-7z', THT)]]]],
  ['Zavetrovací pás', [['C01', '2× pás', [ciara('M4 5l5 5-5 5M10 5l5 5-5 5', PAS)]]]],
  ['Uhoľníky', [
    ['D01', '2× uhoľník', [ciara(KRUH, UHO), ciara(OSI, UHO, 1.4)]],
    ['D02', '2× uhoľník', [plocha(KRUH, UHO, 0.45), ciara(OSI, UHO, 1.4)]],
    ['D04', '1× uhoľník', [ciara('M4.5 4.5h11v11h-11z', UHO)]]]],
  ['Krokvové spojky', [['E01', '1× spojka', [ciara('M8 3v13h4', SPJ, 2), ciara('M8 7h3', SPJ, 1.4)]]]]
];

export function symbolSpoja(kod, px = 20) {
  const n = SKUPINY_SPOJOV.flatMap(([, L]) => L).find(x => x[0] === kod);
  return s('svg', {width: px, height: px, viewBox: '0 0 20 20', 'aria-hidden': 'true'}, ...(n ? n[2] : []).map(([t, v]) => s(t, v)));
}
