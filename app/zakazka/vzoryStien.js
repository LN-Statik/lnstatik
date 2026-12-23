// Výber spôsobu obrázkom: roh stien, styk s vnútornou stenou, orámovanie okna a dverí. Nákres kreslí tá istá funkcia, ktorá skladá rám steny – ukážka je vždy presne to, čo sa postaví.
// Vlastník: tento súbor; zvonka mriezkaVzorov({druh: 'roh' | 'styk' | 'okno' | 'dvere', typ, hodnota (null = rôzne), zmen(kľúč)}) → mriežka nákresov, riadokVzoru(názov, {…to isté, kluc? (rozbalený riadok, inak druh)}) → [riadok s názvom vybratého, po kliknutí aj mriežka], nazovVzoru(druh, kľúč).
import {h, s} from '../spolocne/ui.js';
import {ROHY, STYKY, zostavaRohu, zostavaStyku} from '../model/rohySteny.js';
import {VZORY_OTVORU} from '../model/ramOtvoru.js';
import {ramSteny} from '../model/ram.js';

const VZORY = {roh: ROHY, styk: STYKY, okno: VZORY_OTVORU, dvere: VZORY_OTVORU}, SIRKA = 50, VYSKA = 46;      // px
export const nazovVzoru = (druh, k) => { const v = VZORY[druh].find(q => q[0] === k); return v ? v[1] : 'rôzne'; };
// nákres v mm (y hore) do okna SIRKA × VYSKA: steny = obrysy stien, drevo = kusy [mnohouholník…], slabe = kusy naležato v časti výšky
function nakres({x0, y0, x1, y1, steny = [], drevo = [], slabe = []}) {
  const k = Math.min(SIRKA / (x1 - x0), VYSKA / (y1 - y0)), ox = (SIRKA - (x1 - x0) * k) / 2, oy = (VYSKA - (y1 - y0) * k) / 2, d = L => L.map(B => 'M' + B.map(([x, y]) => (ox + (x - x0) * k).toFixed(2) + ' ' + (oy + (y1 - y) * k).toFixed(2)).join('L') + 'Z').join('');
  return s('svg', {viewBox: `0 0 ${SIRKA} ${VYSKA}`, width: SIRKA, height: VYSKA, 'aria-hidden': 'true'}, steny.length ? s('path', {d: d(steny), class: 'vzs-stena'}) : null, slabe.length ? s('path', {d: d(slabe), class: 'vzs-slabe'}) : null, s('path', {d: d(drevo), class: 'vzs-drevo'}));
}
const obd = (a, b, c, d) => [[a, b], [c, b], [c, d], [a, d]];
const kresli = {
  // pôdorys: stena, ktorá ide cez roh, je vodorovne dole (vnútorné líce hore), druhá na ňu dosadá
  roh(k, {b, h: v, roh}) {
    const L = v + 240, P = zostavaRohu(k, {prva: true, b, h: v, roh, t2: v}), D = zostavaRohu(k, {prva: false, b, h: v, roh, t2: v}), R = P.find(q => q.rebrik);
    return {x0: 0, y0: 0, x1: L, y1: L, steny: [obd(0, 0, L, v), obd(0, v, v, L)], drevo: [...P.filter(q => !q.vlozky).map(q => obd(q.od, q.plocho ? v - b : 0, q.od + q.w, v)), ...D.map(q => obd(0, v + q.od, v, v + q.od + q.w))], slabe: [...P.filter(q => q.vlozky).map(q => obd(q.od, 0, q.od + q.w, v)), ...(R ? [obd(b, v - b, L, v)] : [])]};
  },
  styk(k, {b, h: v, tn}) { const L = v + 280, o = L / 2, {stlpy, rebrik} = zostavaStyku(k, {b, h: v, t2: v, tn}); return {x0: 0, y0: 0, x1: L, y1: L * 0.9, steny: [obd(0, 0, L, v), obd(o - v / 2, v, o + v / 2, L * 0.9)], drevo: [...stlpy.map(q => obd(o + q.od, q.plocho ? v - b : 0, o + q.od + q.w, v)), obd(o - v / 2, v, o + v / 2, v + b)], slabe: rebrik ? [obd(0, v - b, L, v)] : []}; },
  okno: (k, t) => otvor(k, t, {d: 'okno', w: 620, h: 430, p: 380}), dvere: (k, t) => otvor(k, t, {d: 'dvere', w: 560, h: 830, p: 0}),
};
// pohľad na rám okolo otvoru: skutočné prierezy typu, len menší otvor, aby bolo drevo v nákrese dosť hrubé
function otvor(k, t, o) { const L = 1340, v = 1240, {kusy} = ramSteny({typ: {...t, roz: L / 2, vrch: Math.min(t.vrch, 70), vrchn: 1, prahn: 1, pr: Math.max(70, Math.min(t.pr, 110)), prs: 0, ram: {[o.d]: {v: k}}}, L0: 0, L1: L, v, otvory: [{id: 'o1', ...o, s: (L - o.w) / 2}]}); return {x0: 0, y0: 0, x1: L, y1: v, drevo: kusy.map(q => q.B)}; }

const HOTOVE = new Map(), ikona = (druh, k, t) => { const kl = druh + k + JSON.stringify([t.b, t.h, t.roh, t.tn, t.trn, t.pr, t.pa, t.vrch, t.prah, t.prahDvere]); if (!HOTOVE.has(kl)) HOTOVE.set(kl, nakres(kresli[druh](k, t))); return HOTOVE.get(kl).cloneNode(true); };
export const mriezkaVzorov = ({druh, typ, hodnota, zmen}) => h('div', {trieda: 'rz-vzory vzs'}, VZORY[druh].map(([k, n, opis]) => h('button', {type: 'button', trieda: hodnota === k ? 'on' : '', title: n + ' – ' + opis, 'aria-label': n, ['data-vzor-' + druh]: k, onclick: () => zmen(k)}, ikona(druh, k, typ))));
let otvoreny = null;      // ktorý riadok je rozbalený
export function riadokVzoru(nazov, o) {
  const kluc = o.kluc || o.druh, je = otvoreny === kluc; return [h('div', {trieda: 'rp-r'}, h('span', {}, nazov), h('button', {type: 'button', trieda: 'rp-sel vzs-riadok' + (je ? ' on' : ''), 'aria-expanded': String(je), 'data-vzory': kluc, onclick: ev => { otvoreny = je ? null : kluc; const p = ev.target.closest('.rp'); if (p) p.dispatchEvent(new CustomEvent('obnov')); }}, o.hodnota == null ? 'rôzne' : nazovVzoru(o.druh, o.hodnota))), je ? mriezkaVzorov(o) : null].filter(Boolean);
}
