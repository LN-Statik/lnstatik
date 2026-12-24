// Väznica = pozdĺžna väzba: väznica, pod ňou stĺpiky po rozostupe a od stĺpikov pásiky k väznici.
//   Päta stĺpika je vo výške typu (pata nad stenou), alebo (typ.nao) na tom, čo je pod ňou: väzný trám, stena s pomúrnicou, nosník. Pásiky idú aj od stĺpikov plných väzieb, ktoré väznicu nesú (castiVazby.js).
//   Pásik: rameno pr po väznici a prz po stĺpiku (0 = rovnaké, 45°).
// Vlastník: tento súbor (tvar, bez statiky); zvonka tvarVaznice(p, typ, Pk, Z) → {p, typ, u, n, sirka, znacka, dreva, tvar}; Z = základy väzieb (vazba.js),
//   presahyVaznice(prvky, podlazia, p) → {steny: [a, b] (o koľko idú konce za vonkajšie líce krajných stien, záporné = nedosiahnu ich) | null, strecha: [a, b] (o koľko sú konce od okraja strechy) | null}, predlz(p, a, b) (konce o toľko mm von).
import {plocha, orez, plus, odcitaj, skalar, vektorovy, vObryse} from './rovina.js';
import {naCiare, podCiarou, rozsah, podklady} from './podklad.js';
import {osPrvku} from './vazba.js';

const POD = 100;      // mm: podpera vyššie ako takto pod väznicou nie je podpera stĺpika
// miesto, kde čiaru väznice križuje väzba z: [poloha na väznici, poloha na väzbe, sin uhla] alebo null
function krizenie(p, u, L, z) { const d = vektorovy(u, z.u); if (Math.abs(d) < 0.1) return null; const e = odcitaj(z.p.a, p.a), s = vektorovy(e, z.u) / d, t = vektorovy(e, u) / d; return s >= 0 && s <= L ? [s, t, Math.abs(d)] : null; }

export function tvarVaznice(p, typ, Pk, Z) {
  const {u, n, L} = osPrvku(p), pd = Pk.pd(p.pd), zS = pd.z + pd.h, z1 = zS + p.z, z0 = z1 - typ.v, dreva = [], D = (meno, B, h) => { if (B.length >= 3 && Math.abs(plocha(B)) > 100) dreva.push({meno, P: p.a, u, n, B, k0: -h / 2, k1: h / 2}); };
  D('väznica', [[0, z0], [L, z0], [L, z1], [0, z1]], typ.s);
  const S = [], g = typ.sv / 2, moje = Z.filter(z => !z.chyba && Pk.pd(z.p.pd).id === pd.id), opory = Pk.opory(pd.id, true);
  const pata = q => { if (!typ.nao) return zS + typ.pata; const P = plus(p.a, u, q), T = opory.flatMap(o => vObryse(o.B, P) ? [o.z] : vObryse(o.stena, P) ? [o.zs] : []);
    for (const z of moje) if (z.tram) { const e = odcitaj(P, z.p.a), t = skalar(e, z.u); if (Math.abs(skalar(e, z.n)) <= z.typ.ts / 2 && t > z.tram.x0 && t < z.tram.x1) T.push(z.tram.z1); }
    const pod = T.filter(z => z < z0 - POD); return pod.length ? Math.max(...pod) : zS + typ.pata; };
  if (typ.stlpiky && z0 - (zS + typ.pata) > g) {
    const od = Math.min(Math.max(typ.prvy, g), L / 2), d = L - 2 * od, m = d < 2 * g ? 0 : Math.ceil(d / typ.roz - 1e-6); if (!m) S.push(L / 2); else for (let i = 0; i <= m; i++) S.push(od + d * i / m);
    for (const q of S) { const zd = pata(q); D('stĺpik', [[q - g, zd], [q + g, zd], [q + g, z0], [q - g, z0]], typ.ss); } }
  if (typ.pasiky) {
    const vazby = moje.filter(z => z.typ.stl && z.kraje).flatMap(z => { const k = krizenie(p, u, L, z); return k && k[1] > z.kraje[0].s0 && k[1] < z.kraje[1].s1 ? [{q: k[0], g: z.typ.sts / 2 / k[2], zd: z.tram ? z.tram.z1 : zS + z.typ.stp}] : []; });
    const N = S.map(q => ({q, g, zd: pata(q)})).concat(vazby).sort((a, b) => a.q - b.q), rz = typ.prz || typ.pr, l = Math.hypot(typ.pr, rz), wv = typ.pv / 2 * l / typ.pr, wh = typ.pv / 2 * l / rz;
    N.forEach(({q, g, zd}, i) => { for (const zn of [-1, 1]) { const vedla = N[i + zn], miesto = vedla == null ? (zn > 0 ? L - q : q) : Math.abs(vedla.q - q) / 2; if (miesto < g + typ.pr + wh || z0 - zd < rz + wv) continue;
      D('pásik', orez([[g, z0 - rz - wv], [g + typ.pr + wh, z0], [g + typ.pr - wh, z0], [g, z0 - rz + wv]].map(b => [q + b[0] * zn, b[1]]), 0, 1, -z0), typ.ps); } }); }
  return {p, typ, u, n, sirka: typ.s, znacka: typ.id, dreva, tvar: {S: [0, L], osi: [[[0, z1 - typ.v / 2], [L, z1 - typ.v / 2]]], H: [[0, z1], [L, z1]], z0: Math.min(z0, ...(S.length ? S.map(pata) : [])), z1, zv: z0, stlpiky: S, opory: opory.map(o => naCiare(p.a, u, 0, L, o)).filter(Boolean), stenyPod: podCiarou(p.a, u, 0, L, opory)}};
}

export function presahyVaznice(prvky, podlazia, p) {
  const Pk = podklady(prvky, podlazia), {u, L} = osPrvku(p), D = 1e5, O = Pk.opory(Pk.pd(p.pd).id).filter(o => !o.nosnik).map(o => naCiare(p.a, u, -D, D, o)).filter(Boolean), nad = Pk.strechaNad(p.pd, p.a, u, 0, L), R = nad && nad.obrys && rozsah(p.a, u, -D, D, nad.obrys);
  return {steny: O.length > 1 ? [Math.round(Math.min(...O.map(o => o.w0))), Math.round(L - Math.max(...O.map(o => o.w1)))] : null, strecha: R ? [Math.round(R[0]), Math.round(L - R[1])] : null};
}
export function predlz(p, a, b) { const {u} = osPrvku(p); [p.a, p.b] = [plus(p.a, u, -a).map(Math.round), plus(p.b, u, b).map(Math.round)]; }
