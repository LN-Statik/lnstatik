// Malý pôdorys v reze: kde väzba na dome stojí, klik alebo šípky ‹ › prejdú na susednú toho istého druhu.
// Vlastník: tento súbor; zvonka maly pôdorys: pudorys(model, V (všetky väzby druhu), id, naInu(id)) → prvok.
import {h, s} from '../spolocne/ui.js';
import {odcitaj, skalar, plus} from '../model/rovina.js';

const W = 246, H = 128, O = 8, podlaZnacky = (a, b) => a.znacka.localeCompare(b.znacka, 'sk', {numeric: true});      // drevené steny idú po značkách, väzby po dome

export function pudorys(m, V, id, naInu) {
  const x = V.find(q => q.p.id === id), pd = x.p.pd, L = V.filter(q => q.p.pd === pd).sort(x.p.typ === 'stena' ? podlaZnacky : (a, b) => skalar(odcitaj(a.p.a, x.p.a), x.n) - skalar(odcitaj(b.p.a, x.p.a), x.n)), i = L.indexOf(x);
  const steny = m.prvky.filter(p => p.typ === 'stena' && p.pd === pd), strechy = m.prvky.filter(p => p.typ === 'strecha' && p.pd === pd), konce = q => q.tvar.S.map(v => plus(q.p.a, q.u, v)), B = [...steny.flatMap(w => [w.a, w.b]), ...strechy.flatMap(r => r.body), ...L.flatMap(konce)];
  const X = B.map(p => p[0]), Y = B.map(p => p[1]), x0 = Math.min(...X), x1 = Math.max(...X), y0 = Math.min(...Y), y1 = Math.max(...Y), k = Math.min((W - 2 * O) / Math.max(1, x1 - x0), (H - 2 * O) / Math.max(1, y1 - y0));
  const bod = p => (W / 2 + (p[0] - (x0 + x1) / 2) * k).toFixed(1) + ' ' + (H / 2 - (p[1] - (y0 + y1) / 2) * k).toFixed(1), usek = (a, b, trieda) => s('path', {d: `M${bod(a)}L${bod(b)}`, class: trieda});
  const na = j => L[j] ? () => naInu(L[j].p.id) : null, sipka = (t, j, nazov) => h('button', {type: 'button', title: nazov, 'aria-label': nazov, disabled: !L[j], onclick: na(j)}, t);
  return h('div', {trieda: 'rz-mini'}, h('header', {}, sipka('‹', i - 1, 'predchádzajúca'), h('span', {}, x.znacka + ' ', h('b', {}, '· ' + (i + 1) + ' z ' + L.length)), sipka('›', i + 1, 'ďalšia')),
    s('svg', {viewBox: `0 0 ${W} ${H}`}, ...strechy.map(r => s('path', {d: 'M' + r.body.map(bod).join('L') + 'z', class: 'strecha'})), ...steny.map(w => usek(w.a, w.b, 'stena')),
      ...L.map(q => { const [a, b] = konce(q), g = s('g', {class: 'vazba' + (q === x ? ' on' : ''), 'data-vazba': q.p.id}, usek(a, b, 'dosah'), usek(a, b, 'ciara')); g.addEventListener('click', () => naInu(q.p.id)); return g; })));
}
