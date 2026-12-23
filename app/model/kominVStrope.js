// Komín cez drevený strop: otvor v strope okolo komína aj s jeho odstupom od dreva. Stropnice prerušia a výmeny doplní strop.js.
// Vlastník: tento súbor; zvonka vlozOtvor(m, komín, strop) (nový otvor; ten, v ktorom už komín stojí, sa len prispôsobí).
import {lokalne, obdlznikPrvku} from './otoceny.js';
import {obrysKomina} from './otvorStrechy.js';
import {vObryse} from './rovina.js';
import {noveCislo} from './druhy.js';

const NAJMENSI = 200;      // mm: menší otvor strop nepozná
export function vlozOtvor(m, komin, strop) {
  const {lok, bod} = lokalne(strop, strop.body[0]), L = obrysKomina(komin).map(lok), R = [0, 1].map(i => [Math.min(...L.map(q => q[i])), Math.max(...L.map(q => q[i]))]);      // strany rovnobežné so stropnicami
  const o = {a: bod(...R.map(([a, b]) => (a + b) / 2)).map(Math.round), s: R.map(([a, b]) => Math.max(NAJMENSI, Math.ceil(b - a - 1e-6 + 2 * komin.odstup))), u: strop.u};
  const je = m.prvky.find(q => q.typ === 'otvorStropu' && q.pd === strop.pd && vObryse(obdlznikPrvku(q), o.a)); if (je) Object.assign(je, o); else m.prvky.push({id: noveCislo(m.prvky, 'so'), typ: 'otvorStropu', pd: strop.pd, hl: strop.hl, ...o, d: 'komin'});
}
