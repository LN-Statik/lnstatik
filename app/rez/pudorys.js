// Vrch panela v reze: ktorá väzba to je, šípky ‹ › na susednú toho istého druhu a malý pôdorys, kde na dome stojí (klik na inú ju otvorí).
//   Poradie je pevné, aby sa šípkou dalo prejsť na každú: strecha za strechou, v nej rovnobežné vedľa seba, potom ďalší smer; steny idú po značkách.
// Vlastník: tento súbor; zvonka maly pôdorys: pudorys(model, V (všetky väzby druhu), id, naInu(id), spolu [id…] (menia sa s ňou – vyznačené), názov) → prvok, vPoradi(m, V) → V zoradené.
import {h, s} from '../spolocne/ui.js';
import {skalar, plus, kolmy, vObryse} from '../model/rovina.js';

const W = 246, H = 76, O = 6, podlaZnacky = (a, b) => a.znacka.localeCompare(b.znacka, 'sk', {numeric: true});
export function vPoradi(m, V) {
  if (V.some(q => q.p.typ === 'stena')) return V.slice().sort(podlaZnacky); const R = m.prvky.filter(p => p.typ === 'strecha');
  return V.map(q => { const opak = q.u[0] < -1e-6 || Math.abs(q.u[0]) <= 1e-6 && q.u[1] < 0, u = opak ? q.u.map(v => -v) : q.u, stred = plus(q.p.a, q.u, (q.tvar.S[0] + q.tvar.S[1]) / 2); return {q, k: [R.findIndex(r => vObryse(r.body, stred)), Math.round(Math.atan2(u[1], u[0]) * 180 / Math.PI), Math.round(skalar(stred, kolmy(u))), Math.round(skalar(stred, u))]}; })
    .sort((a, b) => { const i = a.k.findIndex((v, j) => v !== b.k[j]); return i < 0 ? podlaZnacky(a.q, b.q) : a.k[i] - b.k[i]; }).map(x => x.q);
}

export function pudorys(m, V, id, naInu, spolu = [], nazov = '') {
  const x = V.find(q => q.p.id === id), pd = x.p.pd, L = vPoradi(m, V.filter(q => q.p.pd === pd)), i = L.indexOf(x);
  const steny = m.prvky.filter(p => p.typ === 'stena' && p.pd === pd), strechy = m.prvky.filter(p => p.typ === 'strecha' && p.pd === pd), konce = q => q.tvar.S.map(v => plus(q.p.a, q.u, v)), B = [...steny.flatMap(w => [w.a, w.b]), ...strechy.flatMap(r => r.body), ...L.flatMap(konce)];
  const X = B.map(p => p[0]), Y = B.map(p => p[1]), x0 = Math.min(...X), x1 = Math.max(...X), y0 = Math.min(...Y), y1 = Math.max(...Y), k = Math.min((W - 2 * O) / Math.max(1, x1 - x0), (H - 2 * O) / Math.max(1, y1 - y0));
  const bod = p => (W / 2 + (p[0] - (x0 + x1) / 2) * k).toFixed(1) + ' ' + (H / 2 - (p[1] - (y0 + y1) / 2) * k).toFixed(1), usek = (a, b, trieda) => s('path', {d: `M${bod(a)}L${bod(b)}`, class: trieda});
  const na = j => L[j] ? () => naInu(L[j].p.id) : null, sipka = (t, j, nazov) => h('button', {type: 'button', title: nazov, 'aria-label': nazov, disabled: !L[j], onclick: na(j)}, t);
  return h('div', {trieda: 'rz-mini'}, h('header', {}, sipka('‹', i - 1, 'predchádzajúca'), h('span', {}, nazov + ' ' + x.znacka + ' ', h('b', {}, '· ' + (i + 1) + ' z ' + L.length)), sipka('›', i + 1, 'ďalšia')),
    s('svg', {viewBox: `0 0 ${W} ${H}`}, ...strechy.map(r => s('path', {d: 'M' + r.body.map(bod).join('L') + 'z', class: 'strecha'})), ...steny.map(w => usek(w.a, w.b, 'stena')),
      ...L.map(q => { const [a, b] = konce(q), g = s('g', {class: 'vazba' + (q === x ? ' on' : spolu.includes(q.p.id) ? ' spolu' : ''), 'data-vazba': q.p.id}, usek(a, b, 'dosah'), usek(a, b, 'ciara')); g.addEventListener('click', () => naInu(q.p.id)); return g; })));
}
