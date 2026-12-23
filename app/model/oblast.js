// Uzavretá oblasť okolo bodu v pôdoryse (šrafa jedným klikom dovnútra): z čiar, ktoré ju ohraničujú – steny, stĺpy a iné prvky, hrany strechy, čiary, kruhy a oblúky kresby – sa nájde najmenšia uzavretá plocha a diery v nej.
//   Čiary sa môžu križovať, končiť na sebe aj pokračovať ďalej; voľné konce sa neberú. Body bližšie než 1 mm sú jeden.
// Vlastník: tento súbor (čistý výpočet); zvonka oblasti([[P, Q]…]) → {najdi([x, y]) → {body: [[x, y]…], diery: [[[x, y]…]…]} | null}, hranicePodorysu(prvky, {viditelny(p, druh), telesa: [[obrys]…] navyše}) → [[P, Q]…].
import {odcitaj, dlzka, jednotkovy, plus, vektorovy, skalar, vObryse, plocha} from './rovina.js';
import {telesaStien} from './steny.js';
import {obrys} from './obrys.js';
import {ciaryKresby, jeKresba, druhKresby} from './kresba.js';

const TOL = 1.5, NAJMENSIA = 400;      // mm: bod na čiare; mm² najmenšia oblasť
export function oblasti(H) {
  const U = H.map(([a, b]) => [[a[0], a[1]], [b[0], b[1]]]).filter(([a, b]) => dlzka(odcitaj(b, a)) > TOL).map(([a, b]) => ({a, b, L: dlzka(odcitaj(b, a)), u: jednotkovy(odcitaj(b, a)), x0: Math.min(a[0], b[0]) - TOL, x1: Math.max(a[0], b[0]) + TOL, y0: Math.min(a[1], b[1]) - TOL, y1: Math.max(a[1], b[1]) + TOL, T: []})).sort((p, q) => p.x0 - q.x0);
  // kde sa úseky pretínajú alebo na seba dosadajú
  const naUseku = (p, q) => { const e = odcitaj(q, p.a), t = skalar(e, p.u); if (Math.abs(vektorovy(p.u, e)) < TOL && t > -TOL && t < p.L + TOL) p.T.push(t); };
  U.forEach((p, i) => { for (let j = i + 1; j < U.length && U[j].x0 <= p.x1; j++) { const q = U[j]; if (q.y0 > p.y1 || q.y1 < p.y0) continue; naUseku(p, q.a); naUseku(p, q.b); naUseku(q, p.a); naUseku(q, p.b); const d = vektorovy(p.u, q.u); if (Math.abs(d) < 1e-9) continue; const e = odcitaj(q.a, p.a), s = vektorovy(e, q.u) / d, t = vektorovy(e, p.u) / d; if (s > 0 && s < p.L && t > 0 && t < q.L) { p.T.push(s); q.T.push(t); } } });
  const uzly = [], kluc = new Map(), susedia = [], uzol = q => { const [x, y] = [Math.round(q[0]), Math.round(q[1])]; for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) { const k = kluc.get((x + i) + ',' + (y + j)); if (k !== undefined && dlzka(odcitaj(uzly[k], q)) < TOL) return k; } kluc.set(x + ',' + y, uzly.length); susedia.push(new Set()); return uzly.push([q[0], q[1]]) - 1; };
  for (const p of U) { const V = [0, ...p.T, p.L].map(t => Math.max(0, Math.min(p.L, t))).sort((s, t) => s - t).map(t => uzol(plus(p.a, p.u, t))); for (let i = 1; i < V.length; i++) if (V[i] !== V[i - 1]) { susedia[V[i]].add(V[i - 1]); susedia[V[i - 1]].add(V[i]); } }
  // slepé konce preč
  const konce = susedia.map((s, i) => i).filter(i => susedia[i].size === 1); while (konce.length) { const i = konce.pop(); for (const j of susedia[i]) { susedia[j].delete(i); if (susedia[j].size === 1) konce.push(j); } susedia[i].clear(); }
  // obchôdzka: pri každom uzle najbližšia hrana v smere hodín – vnútro oblasti je vľavo
  const smery = susedia.map((s, i) => [...s].sort((a, b) => Math.atan2(uzly[a][1] - uzly[i][1], uzly[a][0] - uzly[i][0]) - Math.atan2(uzly[b][1] - uzly[i][1], uzly[b][0] - uzly[i][0]))), hotove = new Set(), slucky = [];
  smery.forEach((L, i) => L.forEach(j => { if (hotove.has(i + '>' + j)) return; const S = []; let a = i, b = j; while (!hotove.has(a + '>' + b)) { hotove.add(a + '>' + b); S.push(a); const N = smery[b], k = N.indexOf(a); [a, b] = [b, N[(k - 1 + N.length) % N.length]]; } slucky.push(S.map(q => uzly[q])); }));
  const P = slucky.map(B => ({B, p: plocha(B)})), kladne = P.filter(q => q.p > NAJMENSIA).sort((a, b) => a.p - b.p), vonkajsie = P.filter(q => q.p < -NAJMENSIA);      // záporná = obrys celej súvislej skupiny čiar zvonka
  return {najdi(bod) {
    const F = kladne.find(q => vObryse(q.B, bod)); if (!F) return null; const vnutri = (B, q) => vObryse(B, q) && !B.some((a, i) => { const b = B[(i + 1) % B.length], e = odcitaj(b, a), L = dlzka(e) || 1, t = skalar(odcitaj(q, a), e) / L; return t > -TOL && t < L + TOL && Math.abs(vektorovy(e, odcitaj(q, a))) / L < TOL; });
    const D = vonkajsie.filter(q => -q.p < F.p && vnutri(F.B, q.B[0]) && !vObryse(q.B, bod)).sort((a, b) => a.p - b.p), diery = D.filter((q, i) => !D.slice(0, i).some(o => vnutri(o.B, q.B[0]))); return {body: rovno(F.B), diery: diery.map(q => rovno(q.B))};
  }};
}
// bez bodov na priamke, zaokrúhlené na mm
const rovno = B => { const R = B.filter((q, i) => { const a = B[(i - 1 + B.length) % B.length], b = B[(i + 1) % B.length], e = odcitaj(b, a), L = dlzka(e); return L < TOL || Math.abs(vektorovy(e, odcitaj(q, a))) / L > 0.3; }); return R.map(q => q.map(Math.round)); };

const hrany = (B, zav = true) => B.slice(0, zav ? B.length : -1).map((a, i) => [a, B[(i + 1) % B.length]]);
export function hranicePodorysu(prvky, {viditelny, telesa = []}) {
  const steny = prvky.filter(p => p.typ === 'stena' && viditelny(p, 'stena')), T = telesaStien(steny), H = [...obrys(steny.map(w => T.get(w.id).stena)).flatMap(q => q.hrany), ...telesa.flatMap(B => hrany(B))];
  // stena je prerušená oknom a dverami
  for (const w of steny) { const u = jednotkovy(odcitaj(w.b, w.a)), n = [-u[1], u[0]]; for (const o of w.otvory || []) for (const s of [o.s, o.s + o.w]) { const S = plus(w.a, u, s); H.push([plus(S, n, w.t / 2), plus(S, n, -w.t / 2)]); } }
  for (const p of prvky) if (jeKresba(p) && ['ciara', 'kruh', 'obluk', 'srafa'].includes(p.typ) && viditelny(p, druhKresby(p))) for (const [B, zav] of ciaryKresby(p)) H.push(...hrany(B, zav)); return H;
}
