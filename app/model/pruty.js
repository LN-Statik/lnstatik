// Prúty nakreslené v reze (22. 12. používateľ: „časom tam chcem vedieť kresliť presne“): zoznam patrí typu väzby (V1…, K1…), takže platí pre všetky jej kusy.
//   prút {a: [f, k, z], b: [f, k, z], v (výška dreva), s? (šírka – len krov)}; f = poloha 0…1 medzi základnými bodmi väzby (na inom rozpätí sa prispôsobí; za nimi aj mimo 0…1),
//   k = na čom koniec leží: 'h' os horného pásu / krokvy · 'd' os dolného pásu · 'z' voľný bod vo výške z (mm nad základom)
// Prúty sa neprekrývajú: v spoločnom uzle ich delí zvislica (proti sebe), bok zvislého prútu alebo os uhla; koniec na inom prúte sa oreže po jeho líce.
// Vlastník: tento súbor (čistý výpočet); zvonka platnePruty(P), bodKonca(k, W), telesaPrutov(P, W) → [{i, os:[A, B], v, B}], koniecZBodu([s, z], W), presunUzol(P, k, f0, f1), rovnaky(p, q).
//   W: S0 a S1 = rozsah dolného pásu, zh = výška osi horného pásu v mieste s, zd = výška osi dolného pásu v mieste s alebo null, F = základné body uložených polôh, N = nových polôh, z0 = základ, orez = oreže teleso po pásy
import {odcitaj, jednotkovy, kolmy, plus, skalar, dlzka, orez, plocha} from './rovina.js';

const TOL = 1, MAX = 200, F = 1e-6;
const koniecOk = k => Array.isArray(k) && Number.isFinite(k[0]) && Math.abs(k[0]) <= 3 && (k[1] === 'h' || k[1] === 'd' || (k[1] === 'z' && Number.isFinite(k[2])));
export const platnePruty = P => P.filter(p => p && koniecOk(p.a) && koniecOk(p.b) && p.v > 0).slice(0, MAX).map(p => ({a: p.a, b: p.b, v: p.v, ...(p.s > 0 ? {s: p.s} : {})}));
export const bodKonca = ([f, k, z], W) => { const s = W.F[0] + f * (W.F[1] - W.F[0]); return [s, k === 'h' ? W.zh(s) : k === 'd' && W.zd ? W.zd(s) : W.z0 + (z || 0)]; };
export function koniecZBodu([s, z], W) { const f = (Math.max(W.S0, Math.min(W.S1, s)) - W.N[0]) / (W.N[1] - W.N[0]); return Math.abs(z - W.zh(s)) <= TOL ? [f, 'h'] : W.zd && Math.abs(z - W.zd(s)) <= TOL ? [f, 'd'] : [f, 'z', Math.round(z - W.z0)]; }
const rovnakyKoniec = (a, b) => a[1] === b[1] && Math.abs(a[0] - b[0]) < F && (a[1] !== 'z' || Math.abs(a[2] - b[2]) < TOL);
export const rovnaky = (p, q) => (rovnakyKoniec(p.a, q.a) && rovnakyKoniec(p.b, q.b)) || (rovnakyKoniec(p.a, q.b) && rovnakyKoniec(p.b, q.a));
export const presunUzol = (P, k, f0, f1) => P.map(p => { const q = {...p}; for (const c of ['a', 'b']) if (p[c][1] === k && Math.abs(p[c][0] - f0) < F) q[c] = [f1, ...p[c].slice(1)]; return q; });

const blizko = (A, B) => dlzka(odcitaj(A, B)) <= TOL;
// časť obrysu, kde (p − N) · n ≥ d
const drz = (B, N, n, d = 0) => orez(B, -n[0], -n[1], skalar(N, n) + d);

export function telesaPrutov(P, W) {
  const O = P.map((p, i) => { const A = bodKonca(p.a, W), B = bodKonca(p.b, W); return {i, p, A, B, u: jednotkovy(odcitaj(B, A)), L: dlzka(odcitaj(B, A))}; });
  return O.filter(o => o.L > TOL).map(o => {
    const k = o.p.v / 2, n = kolmy(o.u), rezy = []; let vA = 0, vB = 0;      // vA, vB = predĺženie za uzol (oreže ho pás alebo sused)
    for (const [N, von, kon] of [[o.A, o.u, 'a'], [o.B, [-o.u[0], -o.u[1]], 'b']]) {      // von = smer od uzla po prúte
      let ide = o.p[kon][1] !== 'z';
      for (const q of O) { if (q === o || q.L <= TOL) continue; const spol = blizko(q.A, N) ? q.u : blizko(q.B, N) ? [-q.u[0], -q.u[1]] : null;
        if (spol) { ide = true; const zv = v => Math.abs(v[0]) < 1e-3, pasy = o.p[kon][1] !== 'z';
          if (pasy && zv(von) && !zv(spol)) continue;      // zvislý prút v uzle pásu ide celý, šikmé dosadnú na jeho boky
          if (pasy && zv(spol) && !zv(von)) rezy.push([N, [Math.sign(von[0]), 0], q.p.v / 2]);
          else if (pasy && von[0] * spol[0] < 0) rezy.push([N, [Math.sign(von[0]), 0], 0]);
          else { const d = odcitaj(von, spol); if (dlzka(d) > 1e-6) rezy.push([N, jednotkovy(d), 0]); }
          continue; }
        const e = odcitaj(N, q.A), t = skalar(e, q.u), m = kolmy(q.u), od = skalar(e, m); if (t > TOL && t < q.L - TOL && Math.abs(od) <= TOL) { const zn = Math.sign(skalar(von, m)); if (zn) { ide = true; rezy.push([q.A, [m[0] * zn, m[1] * zn], q.p.v / 2]); } }      // koniec v poli iného prútu
      }
      if (ide) { const d = 4 * o.p.v + 500; if (kon === 'a') vA = d; else vB = d; }
    }
    const C = plus(o.A, o.u, -vA), E = plus(o.B, o.u, vB); let B = [plus(C, n, -k), plus(E, n, -k), plus(E, n, k), plus(C, n, k)];
    for (const [N, m, d] of rezy) if (B.length >= 3) B = drz(B, N, m, d);
    if (B.length >= 3) B = W.orez(B);
    return {i: o.i, os: [o.A, o.B], v: o.p.v, s: o.p.s, B};
  }).filter(x => x.B.length >= 3 && Math.abs(plocha(x.B)) > 100);
}
