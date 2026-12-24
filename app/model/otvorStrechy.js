// Otvor v strešnej rovine pre komín alebo strešné okno: kde ležia výmeny a ktoré krokvy by cezeň išli.
//   Miestne súradnice roviny od stredu otvoru C: t = pôdorysne po spáde hore (smer g), w = vodorovne po odkvape (smer e), σ = po svahu (t / cos), hĺbka = kolmo pod rovinu.
//   Okno: otvor = rám a medzera okolo neho, kolmo na strechu. Komín: zvislý hranol a odstup dreva; dolná výmena sa hore posunie tak, aby odstup mala aj jej spodná hrana, pri hrebeni horná výmena nie je (krokvy tam skončia).
//   Komín cez hrebeň má otvor v oboch rovinách; cez nárožie a úžľabie len v tej, kde má stred (tam mu stojí v ceste nárožná krokva a tá sa neprerušuje).
// Vlastník: tento súbor (čistá geometria); zvonka rovina(rov) → {g, e, cos, sin, tan}, bodRoviny(R, zC, σ, hĺbka) → [t, z], obrysKomina(p) → pôdorys, otvory(prvky, krokva {ks, kv}, Pk) → [{id, vym, r (id strechy), rov, C, zC, …rovina, w0, w1 (šírka otvoru), r0, r1 (šírka, v ktorej krokva prekáža),
//   dole, vrch (σ okrajov rámu okna), rohy (obrys okna v pôdoryse), sD, sH (σ dolnej a hornej výmeny na strane otvoru; null = výmena tam nie je), bt × vv (prierez výmeny)}] alebo s chyba (okno mimo šikmej plochy alebo cez jej okraj), vyskaV(rovina, bod), vOtvore(o, základ väzby) → smer (1 krokva stúpa v smere väzby, −1 klesá) | 0 (neprekáža).
import {odcitaj, jednotkovy, kolmy, skalar, vektorovy, orez, plocha} from './rovina.js';
import {usekyStrechy} from './podklad.js';
import {rovinaNad} from './nadvaznost.js';
import {PO_HRANE} from './druhy.js';

const PRI_HREBENI = 150, ROVNOBEZNE = 0.02;      // mm: kratší kus krokvy nad hornou výmenou nevznikne; sin uhla, do ktorého krokva ide po spáde
export function rovina(rov) { const tan = Math.hypot(rov[0], rov[1]), cos = 1 / Math.hypot(1, tan), g = jednotkovy(rov); return {g, e: kolmy(g), tan, cos, sin: tan * cos}; }
export const bodRoviny = (R, zC, s, h) => [s * R.cos + h * R.sin, zC + s * R.sin - h * R.cos];
export const vyskaV = (r, p) => r[0] * p[0] + r[1] * p[1] + r[2];      // výška roviny r v bode p
const ta = (a, b) => a.every((v, i) => Math.abs(v - b[i]) < (i < 2 ? 1e-6 : 1));      // tá istá rovina
export const obrysKomina = p => { const f = (p.u || 0) * Math.PI / 180, u = [Math.cos(f), Math.sin(f)], n = kolmy(u), [a, b] = p.s.map(v => v / 2); return [[-a, -b], [a, -b], [a, b], [-a, b]].map(([x, y]) => [p.a[0] + u[0] * x + n[0] * y, p.a[1] + u[1] * x + n[1] * y]); };

function otvorOkna(p, nad, prierez) {
  const rov = rovinaNad(nad.plochy, p.a); if (!rov || Math.hypot(rov[0], rov[1]) < 0.01) return {chyba: 'Okno nie je na šikmej ploche strechy.'}; const R = rovina(rov), [s, v] = p.s, m = p.m, zC = vyskaV(rov, p.a);
  const o = {...R, rov, C: p.a, zC, w0: -s / 2 - m, w1: s / 2 + m, r0: -s / 2, r1: s / 2, dole: -v / 2, vrch: v / 2, sD: -v / 2 - m, sH: v / 2 + m, ...prierez};
  const roh = (w, x) => [0, 1].map(i => p.a[i] + R.e[i] * w + R.g[i] * x * R.cos), rohy = [[-s / 2, -v / 2], [s / 2, -v / 2], [s / 2, v / 2], [-s / 2, v / 2]].map(q => roh(...q)); if (rohy.some(q => { const r = rovinaNad(nad.plochy, q); return !r || Math.abs(vyskaV(r, q) - vyskaV(rov, q)) > 1; })) return {...o, chyba: 'Okno sa na plochu strechy nezmestí.'};
  return naHrebeni({...o, rohy}, nad.plochy);
}
function otvoryKomina(p, nad, prierez) {
  const B = obrysKomina(p), out = [], videne = [], stred = rovinaNad(nad.plochy, p.a), g0 = stred && Math.hypot(stred[0], stred[1]) > 0.01 ? rovina(stred).g : null; for (const f of nad.plochy) { if (Math.hypot(f.rov[0], f.rov[1]) < 0.01 || videne.some(r => ta(r, f.rov))) continue; videne.push(f.rov); const R = rovina(f.rov); if (g0 && !ta(f.rov, stred) && skalar(R.g, g0) > -0.999) continue; const wt = q => { const d = odcitaj(q, p.a); return [skalar(d, R.e), skalar(d, R.g)]; }, K = B.map(wt), w0 = Math.min(...K.map(q => q[0])) - p.odstup, w1 = Math.max(...K.map(q => q[0])) + p.odstup, t0 = Math.min(...K.map(q => q[1])), t1 = Math.max(...K.map(q => q[1]));
    const kusy = nad.plochy.filter(x => ta(x.rov, f.rov)).map(x => { let Q = x.body.map(wt); for (const [a, b, c] of [[1, 0, -w1], [-1, 0, w0], [0, 1, -t1 - p.odstup], [0, -1, t0 - p.odstup]]) Q = Q.length > 2 ? orez(Q, a, b, c) : Q; return Q; }).filter(Q => Q.length > 2 && Math.abs(plocha(Q)) > 1); if (!kusy.length) continue;
    out.push(naHrebeni({...R, rov: f.rov, C: p.a, zC: vyskaV(f.rov, p.a), w0, w1, r0: w0, r1: w1, sD: (t0 - p.odstup - prierez.vv * R.sin) / R.cos, sH: (t1 + p.odstup) / R.cos, ...prierez}, nad.plochy)); }
  return out;
}
// výmena je len tam, kde za ňou krokva ešte pokračuje v tej istej rovine
function naHrebeni(o, plochy) {
  let dole = -Infinity, hore = Infinity; for (const w of [o.w0, (o.w0 + o.w1) / 2, o.w1]) { const P = [0, 1].map(i => o.C[i] + o.e[i] * w), U = (usekyStrechy(P, o.g, -1e5, 1e5, plochy, 0) || []).filter(x => Math.abs(x[2] - o.tan) < 1e-6 && Math.abs(x[3] - vyskaV(o.rov, P)) < 1); if (!U.length) continue; dole = Math.max(dole, U[0][0] / o.cos); hore = Math.min(hore, U[U.length - 1][1] / o.cos); }
  return {...o, sD: o.sD - o.bt < dole + PRI_HREBENI ? null : o.sD, sH: o.sH + o.bt > hore - PRI_HREBENI ? null : o.sH};
}
export function otvory(prvky, T, Pk) {
  return prvky.filter(p => p.typ === 'komin' || p.typ === 'stresneOkno').flatMap(p => { const nad = Pk.strechaNad(p.pd, p.a, [1, 0], -1, 1), v = p.vym || {}, prierez = {bt: v.s || T.ks, vv: v.v || T.kv}, zaklad = {id: p.id, typ: p.typ, vym: p.vym || null}; if (!nad) return [{...zaklad, chyba: p.typ === 'komin' ? null : 'Nad oknom nie je strešná rovina.'}];
    return (p.typ === 'komin' ? otvoryKomina(p, nad, prierez) : [otvorOkna(p, nad, prierez)]).map(o => ({...zaklad, r: nad.r.id, plochy: nad.plochy, ...o})); });
}
// krokva v páse otvoru, v tej istej rovine a po spáde; nárožná a úžľabná sa výmenou neprerušuje
export function vOtvore(o, z) {
  if (!o.C || o.chyba || PO_HRANE.has(z.pred) || !z.nad || z.nad.r.id !== o.r || Math.abs(vektorovy(z.u, o.g)) > ROVNOBEZNE) return 0; const w = skalar(odcitaj(z.p.a, o.C), o.e), h = z.typ.ks / 2; return w + h > o.r0 + 1 && w - h < o.r1 - 1 ? Math.sign(skalar(z.u, o.g)) : 0;
}
