// Výber spôsobu obrázkom: roh stien, styk s vnútornou stenou, orámovanie okna a dverí. Nákres kreslí tá istá funkcia, ktorá skladá rám steny – ukážka je vždy presne to, čo sa postaví.
//   Za hotovými sú aj vlastné detaily (projektu aj z iných projektov na tomto počítači); „Upraviť“ otvorí vybratý v okne (app/detail/), „Nový“ začne prázdnym.
// Vlastník: tento súbor; zvonka mriezkaVzorov({druh: 'roh' | 'styk' | 'okno' | 'dvere', typ, hodnota (null = rôzne), detaily: {typy (projektu), S, prirad(m, kľúč), otvor(novy?)}}) → [mriežka nákresov, tlačidlá], riadokVzoru(názov, {…to isté, kluc? (rozbalený riadok, inak druh)}) → [riadok s názvom vybratého, po kliknutí aj mriežka], nazovVzoru(druh, kľúč, typy projektu?).
import {h, s} from '../spolocne/ui.js';
import {vsetkyDetaily} from '../model/rohySteny.js';
import {podorysDetailu} from '../model/podorysDetailu.js';
import {detailyPocitaca, doplnDetail} from './pamatStien.js';
import {vsetkyVzoryOtvoru} from '../model/ramOtvoru.js';
import {ramSteny} from '../model/ram.js';

const SIRKA = 50, VYSKA = 46;      // px
const druhDetailu = druh => druh === 'okno' || druh === 'dvere' ? 'otvor' : druh, vzory = (druh, typy) => druhDetailu(druh) === 'otvor' ? vsetkyVzoryOtvoru(typy) : vsetkyDetaily(druh, typy);
export const nazovVzoru = (druh, k, typy) => { const v = vzory(druh, typy).find(q => q[0] === k); return v ? v[1] : 'rôzne'; };
// nákres v mm (y hore) do okna SIRKA × VYSKA: steny = obrysy stien, drevo = kusy [mnohouholník…], slabe = kusy naležato v časti výšky
function nakres({x0, y0, x1, y1, steny = [], drevo = [], slabe = []}) {
  const k = Math.min(SIRKA / (x1 - x0), VYSKA / (y1 - y0)), ox = (SIRKA - (x1 - x0) * k) / 2, oy = (VYSKA - (y1 - y0) * k) / 2, d = L => L.map(B => 'M' + B.map(([x, y]) => (ox + (x - x0) * k).toFixed(2) + ' ' + (oy + (y1 - y) * k).toFixed(2)).join('L') + 'Z').join('');
  return s('svg', {viewBox: `0 0 ${SIRKA} ${VYSKA}`, width: SIRKA, height: VYSKA, 'aria-hidden': 'true'}, steny.length ? s('path', {d: d(steny), class: 'vzs-stena'}) : null, slabe.length ? s('path', {d: d(slabe), class: 'vzs-slabe'}) : null, s('path', {d: d(drevo), class: 'vzs-drevo'}));
}
const obd = (a, b, c, d) => [[a, b], [c, b], [c, d], [a, d]];
const kresli = {
  // pôdorys: stena, ktorá ide cez roh, je vodorovne dole (vnútorné líce hore), druhá na ňu dosadá; ležaté rozpery idú až po okraj nákresu
  roh: (K, t) => detail('roh', K, t, 0, t.h + 240, t.h + 240), styk: (K, t) => detail('styk', K, t, -t.h / 2 - 140, t.h / 2 + 140, (t.h + 280) * 0.9),
  okno: (k, t) => otvor(k, t, {d: 'okno', w: 620, h: 430, p: 380}), dvere: (k, t) => otvor(k, t, {d: 'dvere', w: 560, h: 830, p: 0}),
};
function detail(druh, K, t, x0, x1, y1) {
  const {kusy, os} = podorysDetailu(druh, K, [t, t]), B = q => obd(q.x0, q.y0, Math.min(x1, q.co === 'rozpery' && q.st === 1 ? x1 : q.x1), Math.min(y1, q.co === 'rozpery' && q.st === 2 ? y1 : q.y1)), L = kusy.filter(q => q.x0 < x1 && q.y0 < y1);
  return {x0, y0: 0, x1, y1, steny: [obd(x0, 0, x1, t.h), obd(os, t.h, os + t.h, y1)], drevo: L.filter(q => q.co === 'stlpik').map(B), slabe: L.filter(q => q.co !== 'stlpik').map(B)};
}
// pohľad na rám okolo otvoru (k = kľúč hotového spôsobu alebo kusy vlastného): skutočné prierezy typu, len menší otvor, aby bolo drevo v nákrese dosť hrubé
function otvor(k, t, o) { const L = 1340, v = 1240, {kusy} = ramSteny({typ: {...t, roz: L / 2, vrch: Math.min(t.vrch, 70), vrchn: 1, prahn: 1, pr: Math.max(70, Math.min(t.pr, 110)), prs: 0, ram: typeof k === 'string' ? {[o.d]: {v: k}} : undefined}, L0: 0, L1: L, v, otvory: [{id: 'o1', ...o, s: (L - o.w) / 2, ...(typeof k === 'string' ? {} : {K: k})}]}); return {x0: 0, y0: 0, x1: L, y1: v, drevo: kusy.map(q => q.B)}; }

const HOTOVE = new Map(), NAJVIAC = 200, ikona = (druh, k, K, t) => { const kl = druh + (K ? JSON.stringify(K) : k) + JSON.stringify([t.b, t.h, t.roh, t.tn, t.trn, t.pr, t.pa, t.vrch, t.prah, t.prahDvere]); if (!HOTOVE.has(kl)) { if (HOTOVE.size >= NAJVIAC) HOTOVE.clear(); HOTOVE.set(kl, nakres(kresli[druh](K || k, t))); } return HOTOVE.get(kl).cloneNode(true); };
export function mriezkaVzorov({druh, typ, hodnota, detaily}) {
  const L = vzory(druh, detaily.typy).concat(detailyPocitaca(druhDetailu(druh), detaily.typy).map(t => [t.id, t.n, 'vlastný detail z iného projektu', t.K])), zvol = k => detaily.S.zmen(m => { doplnDetail(m, k); detaily.prirad(m, k); });
  const G = h('div', {trieda: 'rz-vzory vzs'}, L.map(([k, n, opis, K]) => h('button', {type: 'button', trieda: hodnota === k ? 'on' : '', title: n + ' – ' + opis, 'aria-label': n, ['data-vzor-' + druh]: k, onclick: () => zvol(k)}, ikona(druh, k, K, typ))));
  return [G, h('div', {trieda: 'vzs-dole'}, hodnota == null ? null : h('button', {type: 'button', trieda: 'pk-odkaz', 'data-uprav-detail': druh, onclick: () => detaily.otvor(false)}, 'Upraviť'), h('button', {type: 'button', trieda: 'pk-odkaz', 'data-novy-detail': druh, onclick: () => detaily.otvor(true)}, 'Nový'))];
}
let otvoreny = null;      // ktorý riadok je rozbalený
export function riadokVzoru(nazov, o) {
  const kluc = o.kluc || o.druh, je = otvoreny === kluc; return [h('div', {trieda: 'rp-r'}, h('span', {}, nazov), h('button', {type: 'button', trieda: 'rp-sel vzs-riadok' + (je ? ' on' : ''), 'aria-expanded': String(je), 'data-vzory': kluc, onclick: ev => { otvoreny = je ? null : kluc; const p = ev.target.closest('.rp'); if (p) p.dispatchEvent(new CustomEvent('obnov')); }}, o.hodnota == null ? 'rôzne' : nazovVzoru(o.druh, o.hodnota, o.detaily.typy))), ...(je ? mriezkaVzorov(o) : [])];
}
