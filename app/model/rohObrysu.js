// Rohy tvarov s obrysom (strecha, základová doska, stropy, šrafa, lomená čiara): pridanie a zmazanie rohu a či sa obrys nekríži sám so sebou.
//   Úchop rohu má meno r<i> (prvky, ktoré sa stavajú) alebo v<i> (kresba); hrana i ide z rohu i do ďalšieho.
// Vlastník: tento súbor (čistý výpočet); zvonka vlozRoh(prvky, id, i, bod) → nové prvky s rohom na hrane i (jej druh, sklon a presah majú obe časti), zmazRoh(prvky, úchop {id, k}) → true (roh zmizol – mení prvky) | false (nie je to roh alebo by tvar zanikol), krizi(body, uzavrety?) → či niektorá hrana pretína inú.
import {odcitaj, vektorovy} from './rovina.js';

const SPOLU = ['hrany', 'kl'];      // údaje, ktoré má prvok ku každej hrane
export function vlozRoh(prvky, id, i, bod) {
  return prvky.map(p => { if (p.id !== id) return p; const q = JSON.parse(JSON.stringify(p)); q.body.splice(i + 1, 0, bod.slice(0, 2).map(Math.round)); for (const k of SPOLU) if (Array.isArray(q[k])) q[k].splice(i + 1, 0, JSON.parse(JSON.stringify(q[k][i] ?? null))); return q; });
}
export function zmazRoh(prvky, u) {
  const [, druh, i] = /^([rv])(\d+)$/.exec(u.k) || [], p = druh && prvky.find(q => q.id === u.id); if (!p || !Array.isArray(p.body) || druh === 'v' && !['ciara', 'srafa'].includes(p.typ) || p.body.length <= (p.typ === 'ciara' && !p.zavreta ? 2 : 3)) return false;
  p.body.splice(+i, 1); for (const k of SPOLU) if (Array.isArray(p[k])) p[k].splice(+i, 1); return true;
}
const pretnu = (a, b, c, d) => { const f = (p, q, r) => vektorovy(odcitaj(q, p), odcitaj(r, p)); return f(a, b, c) * f(a, b, d) < 0 && f(c, d, a) * f(c, d, b) < 0; };
export function krizi(B, uzavrety = true) { const H = B.map((a, i) => [a, B[(i + 1) % B.length]]).slice(0, uzavrety ? B.length : B.length - 1); return H.some(([a, b], i) => H.some(([c, d], j) => j > i + 1 && pretnu(a, b, c, d))); }
