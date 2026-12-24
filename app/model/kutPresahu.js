// Väzníky v presahu pri kúte dvoch krídel (L, T, U): za úžľabím je už okraj druhého krídla, preto si každý ide svojím sklonom po svoj odkvap, aj kúsok popod susednú rovinu.
//   Kde sa tam dva krížia, celý väzník má prednosť pred námetkom, inak ustúpi ten, čo je už za úžľabím: skončí na boku druhého (24. 12. skutočné domy: námetok pri kúte začína na boku väzníka, ktorý ide po odkvap; predtým taký väzník presah nemal alebo pokračoval ešte dva metre po cudzom okraji).
// Vlastník: tento súbor (čistý výpočet); zvonka odkvapVaznika(P, u, L, nad) → {U (úseky strechy po odkvap väzníka – podklad.js), a, b (kde pri konci prejde úžľabie | null)} | null, medzeVKutoch(V, hrubka(p), nadKym(p, u, L)) → Map(id → {a?, b? (miesto na osi, kde koniec ustúpil druhému), ra?, rb? (úkos podľa neho, ° v pôdoryse)}).
import {odcitaj, jednotkovy, plus, skalar, vektorovy, vObryse, dlzka} from './rovina.js';
import {rozsah, poOkraj, EPS} from './podklad.js';
import {predpona} from './druhy.js';
import {uholSmeru} from './ukosy.js';

const KUT = 0.02;      // zmena sklonu, ktorá je už úžľabie
const zrkadlo = V => V.map(([a, b, k, q]) => [-b, -a, -k, q]).reverse(), maKut = B => B.some((b, i) => vektorovy(odcitaj(b, B[(i + B.length - 1) % B.length]), odcitaj(B[(i + 1) % B.length], b)) < 0);      // obrys strechy ide proti smeru hodín
// pravý koniec úsekov V (zn = −1: zrkadlený ľavý) → {j (prvý úsek za úžľabím), s (kde ho prejde), po (vlastný odkvap)} | null
function kut(P, u, L, nad, V, zn) {
  const B = nad.r.body, mimo = s => !vObryse(B, plus(P, u, zn * s)), kridlo = (a, b) => { const r = b - a > EPS && rozsah(P, u, a, b, B); return !!r && r[1] - r[0] > EPS; };      // krídlo = väzník ide ponad ďalšie krídlo, nekončí sa tu
  const j = V.findIndex((x, i) => i && V[i - 1][2] < -KUT && x[2] - V[i - 1][2] > KUT && mimo(x[0]) && !(zn > 0 ? kridlo(x[0], L) : kridlo(0, -x[0]))); if (j < 0) return null; const [, , k, q] = V[j - 1], s = V[j][0];
  const moja = nad.plochy.filter(f => Math.abs(f.rov[0] * u[0] + f.rov[1] * u[1] - zn * k) < 1e-6 && Math.abs(f.rov[0] * P[0] + f.rov[1] * P[1] + f.rov[2] - q) < 1), odkvap = Math.min(...moja.flatMap(f => f.body.map(b => b[2]))); return {j, s, po: Math.min(V[V.length - 1][1], Math.max(s, (odkvap - q) / k))};
}
const poKut = (V, K) => K ? [...V.slice(0, K.j - 1), [V[K.j - 1][0], K.po, V[K.j - 1][2], V[K.j - 1][3]]] : V;
export function odkvapVaznika(P, u, L, nad) {
  let a = null, b = null; const U = poOkraj(P, u, L, nad, null, V => { if (!maKut(nad.r.body)) return V; b = kut(P, u, L, nad, V, 1); const Z = zrkadlo(poKut(V, b)); a = kut(P, u, L, nad, Z, -1); return zrkadlo(poKut(Z, a)); }); return U && {U, a: a && -a.s, b: b && b.s};
}
export function medzeVKutoch(V, hrubka, nadKym) {
  const M = new Map(), K = V.flatMap(p => { const e = odcitaj(p.b, p.a), L = dlzka(e); if (L < 1) return []; const u = jednotkovy(e), nad = nadKym(p, u, L); if (!nad || !maKut(nad.r.body)) return []; const o = odkvapVaznika(p.a, u, L, nad); return o && o.U.length ? [{p, u, L, h: hrubka(p), od: o.U[0][0], po: o.U[o.U.length - 1][1], a: o.a, b: o.b, cely: predpona(p.tid) === 'V'}] : []; });
  // koniec k väzníka x ustúpi po bok y, ktorý križuje na mieste s
  const ustup = (x, k, s, y, sin) => { const m = M.get(x.p.id) || {}, d = y.h / 2 / sin, t = k === 'b' ? s - d : s + d; if (m[k] != null && (k === 'b' ? m[k] <= t : m[k] >= t)) return; m[k] = t; if (Math.abs(skalar(x.u, y.u)) > 0.02) m['r' + k] = uholSmeru(y.u); else delete m['r' + k]; M.set(x.p.id, m); };
  for (const x of K) for (const k of ['a', 'b']) { if (x[k] == null) continue; for (const y of K) { const sin = vektorovy(x.u, y.u); if (y === x || y.p.pd !== x.p.pd || Math.abs(sin) < 0.2) continue; const e = odcitaj(y.p.a, x.p.a), s = vektorovy(e, y.u) / sin, t = vektorovy(e, x.u) / sin, vedla = (z, w) => w.h / 2 / Math.abs(sin);
    if (k === 'b' ? s < x.b || s > x.po + vedla(x, y) : s > x.a || s < x.od - vedla(x, y)) continue; if (t < y.od - vedla(y, x) || t > y.po + vedla(y, x) || t > 0 && t < y.L) continue;      // križujú sa v presahu oboch
    if (x.cely && !y.cely) ustup(y, t > 0 ? 'b' : 'a', t, x, Math.abs(sin)); else ustup(x, k, s, y, Math.abs(sin)); } }
  return M;
}
