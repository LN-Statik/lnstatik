// Otočený prvok v pôdoryse (otvor v strope, pätka, strop so smerom): miestne súradnice a obdĺžnik okolo stredu.
// Vlastník: tento súbor (čisté výpočty); zvonka lokalne(p, počiatok = p.a alebo prvý bod p.body) → {u (smer p.u), n (kolmo doľava), lok(bod) → [s po smere u, k kolmo], bod(s, k) → bod}, obdlznikPrvku({a: stred, s: [po smere u, kolmo], u: °}) → štyri rohy proti smeru hodín.
import {odcitaj, kolmy, plus, skalar} from './rovina.js';

const RAD = Math.PI / 180;
export function lokalne(p, O = p.a || p.body[0]) {
  const u = [Math.cos(p.u * RAD), Math.sin(p.u * RAD)], n = kolmy(u);
  return {u, n, lok: q => { const e = odcitaj(q, O); return [skalar(e, u), skalar(e, n)]; }, bod: (s, k) => plus(plus(O, u, s), n, k)};
}
export const obdlznikPrvku = p => { const {bod} = lokalne(p), [l, w] = p.s; return [bod(-l / 2, -w / 2), bod(l / 2, -w / 2), bod(l / 2, w / 2), bod(-l / 2, w / 2)]; };
