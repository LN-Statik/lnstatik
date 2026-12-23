// Nástroj Výstuž poľa v pohľade na stenu aj pri úprave steny v 3D: ukáž do poľa a klikni – vzpery sa vložia naraz; ten istý tvar druhý raz = preč, iný tvar ho vymení. Tab = ďalší tvar, číslo + Enter = cez koľko medzier medzi stĺpikmi. Každá vzpera je potom obyčajný kus steny s bodkami na koncoch.
// Vlastník: tento súbor; zvonka NASTROJ_VYSTUZ (rozhranie nástrojov v rez.js), riadkyVystuze(x, obnov) → riadky panela. Tvary, pole a miesta vzpier počíta model/vystuzPola.js.
import {h, s} from '../spolocne/ui.js';
import {pole, cast, dvojica, hodnota} from '../zakazka/polia.js';
import {VZORY, navrhVystuz} from '../model/vystuzPola.js';
import {pridajKus, zmazVlastny, predvolene} from '../model/kusySteny.js';
import {mm} from './kresba.js';

const O = {vzor: 'kriz', poli: 0, v: null, t: null}, meno = k => VZORY.find(q => q[0] === k)[1];      // platí do zatvorenia appky
export const NASTROJ_VYSTUZ = {
  navrh({x}, P, L) {
    const N = navrhVystuz(x, {...O, poli: L ? Math.max(1, Math.round(L)) : O.poli}, P); if (N.chyba) return N; const F = N.pole;
    return {skutocne: true, popis: N.rovnaka ? meno(O.vzor) + ' tu je – klik ho zmaže' : meno(O.vzor) + ' · ' + mm(F.s1 - F.s0) + ' × ' + mm(F.z1 - F.z0) + (N.info ? ' · ' + N.info : ''), koty: [[F.s0, F.s1]], kotyZ: x.tvar.z0 - 320,
      zmen: m => { const w = m.prvky.find(p => p.id === x.p.id); N.stare.forEach(id => zmazVlastny(w, id)); if (N.rovnaka) return {}; const I = N.kusy.map(k => pridajKus(w, k)); return {druh: 'diagonala', kus: I[0]}; }};
  },
  cislo: t => 'cez ' + t + (t === '1' ? ' medzeru' : +t < 5 ? ' medzery' : ' medzier'),
  tab() { O.vzor = VZORY[(VZORY.findIndex(q => q[0] === O.vzor) + 1) % VZORY.length][0]; },
};

const S = 30, V = 24, ikona = L => s('svg', {viewBox: `-2 -2 ${S + 4} ${V + 4}`, width: S + 4, height: V + 4, 'aria-hidden': 'true'}, s('path', {d: `M0 0V${V}M${S} 0V${V}M-2 0H${S + 2}M-2 ${V}H${S + 2}`, class: 'rz-vz-ram'}), s('path', {d: L.map(([a, b, c, d]) => `M${a * S} ${(1 - b) * V}L${c * S} ${(1 - d) * V}`).join(''), class: 'rz-vz'}));
export function riadkyVystuze(x, obnov) {
  const zmen = fn => { fn(O); obnov(); }, z = predvolene('di', 'vzpera', x.typ), hr = x.typ.h;
  return [cast('Výstuž poľa'), h('div', {trieda: 'rz-vzory'}, VZORY.map(([k, n, L]) => h('button', {type: 'button', trieda: O.vzor === k ? 'on' : '', title: n, 'aria-label': n, 'data-vystuz': k, onclick: () => zmen(o => { o.vzor = k; })}, ikona(L)))), hodnota('Tvar', meno(O.vzor)),
    pole('Cez medzier', O.poli || null, '', v => zmen(o => { o.poli = v ? Math.round(v) : 0; }), {prazdne: true, max: 20, placeholder: 'samo'}), dvojica('Šírka × hrúbka', [['šírka vzpery', O.v || z.v, v => zmen(o => { o.v = v === z.v ? null : v; }), {min: 10, max: 1000}], ['hrúbka vzpery', O.t || hr, v => zmen(o => { o.t = v >= hr ? null : v; }), {min: 1, max: 600}]])];
}
