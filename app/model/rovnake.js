// Rovnaké miesta strechy: rohy s tým istým uhlom, sklonmi a presahmi oboch strán. Čiara nakreslená pri jednom z nich sa prenesie k ostatným – otočená alebo zrkadlená.
// Vlastník: tento súbor (čistý výpočet); zvonka rovnakeMiesta(r, L) → [[{a, b}…]…] (pre každé miesto obrazy čiar L v ich poradí; čiara, ktorej koniec ležal na obryse a obraz neleží, je null). L = [{a, b}…].
import {odcitaj, jednotkovy, plus, skalar, vektorovy, dlzka} from './rovina.js';
import {presahHrany} from './strecha.js';

const NA_OBRYSE = 30;      // mm
const naObryse = (B, p) => B.some((A, i) => { const e = odcitaj(B[(i + 1) % B.length], A), L = dlzka(e) || 1, w = odcitaj(p, A), t = skalar(w, e) / L; return Math.abs(vektorovy(e, w)) / L < NA_OBRYSE && t > -NA_OBRYSE && t < L + NA_OBRYSE; });

export function rovnakeMiesta(r, L) {
  const B = r.body, N = B.length, S = B.map((A, i) => { const h = r.hrany[i]; return {u: jednotkovy(odcitaj(B[(i + 1) % N], A)), h, p: presahHrany(r, i)}; }), rovna = (x, y) => x.h.d === y.h.d && (x.h.d === 'stit' || Math.abs(x.h.u - y.h.u) < 0.05) && Math.abs(x.p - y.p) < 1 && (x.h.z || 0) === (y.h.z || 0) && (x.h.pv || 0) === (y.h.pv || 0);
  const roh = i => { const a = S[(i - 1 + N) % N], b = S[i]; return {P: B[i], a, b, e1: b.u, e2: [-a.u[0], -a.u[1]], w: vektorovy(a.u, b.u)}; };      // e1, e2 = smery oboch strán od rohu
  const od = q => B.map((P, i) => [dlzka(odcitaj(P, q)), i]).sort((x, y) => x[0] - y[0])[0], i = L.flatMap(l => [od(l.a), od(l.b)]).sort((x, y) => x[0] - y[0])[0][1], R = roh(i), d = vektorovy(R.e1, R.e2); if (Math.abs(d) < 0.05) return [];
  const out = []; for (let j = 0; j < N; j++) for (const zrk of [false, true]) { if (j === i && !zrk) continue; const Q = roh(j); if (Math.abs(Q.w - R.w) > 1e-3 || Math.abs(skalar(Q.e1, Q.e2) - skalar(R.e1, R.e2)) > 1e-3 || !(zrk ? rovna(R.a, Q.b) && rovna(R.b, Q.a) : rovna(R.a, Q.a) && rovna(R.b, Q.b))) continue;
    const [f1, f2] = zrk ? [Q.e2, Q.e1] : [Q.e1, Q.e2], T = p => { const e = odcitaj(p, R.P); return plus(plus(Q.P, f1, vektorovy(e, R.e2) / d), f2, vektorovy(R.e1, e) / d).map(v => Math.round(v * 10) / 10); };
    out.push(L.map(l => { const a = T(l.a), b = T(l.b); return ['a', 'b'].every(k => !naObryse(B, l[k]) || naObryse(B, k === 'a' ? a : b)) ? {a, b} : null; })); }
  return out;
}
