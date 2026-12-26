// Opláštenie doskami (OSB, preglejka) v modeli: kde dosky sú, ako sa na plochu rozložia, čím sa prichytia a z koľkých sa narežú (23. 12. používateľ: „výkaz s nákresom, ktorá stena bude pokrytá OSB, koľko OSB, ako na to OSB, sponkovanie“, „kreslenie OSB chcem vedieť robiť aj na väzníky“).
//   Odkiaľ sú: vrstva skladby steny, stropu a strechy (skladba.js), záklop typu stropu, alebo vlastné na jednej strane prvku: stena.op {von, dnu}, vaznik.op {l, p} (vľavo / vpravo od smeru a → b) = vrstva dosky | null (bez dosiek, aj keď ich skladba má).
//   vrstva dosky = vrstva skladby {k: 'osb' | 'preglejka', m, t, g} a navyše f? [šírka, dĺžka] (chýba = 1 250 a bežná dĺžka podľa výšky; na stene podľa rámu – vyskaDosky.js), vod? (dosky ležia), zac? (mm: prvý styk od kraja; chýba = sám), sp? [rozostup sponiek na okraji, v poli], skara?
//   plocha = {id (prvok), strana, druh: 'stena' | 'vaznik' | 'strop' | 'strecha', v (vrstva), nazov, ram {P, U, V, N} (rovina v priestore), k0, k1 (hrúbka po N), obrysy, diery, od, drevo [{B}] (v rovine), f, vod}
// Vlastník: tento súbor (čistý výpočet); zvonka DOSKA(látka?, hrúbka?) → nová vrstva, platneOplastenie(prvok) (pri otvorení súboru), formatDosky(v, výška | rám steny), ramDosky(stena, typ) → rám pre vyskaDosky.js, poleVaznika(x) → obrys poľa väzníka, plochyDosiek(m, V, prvok?) → [plocha…], kusyPlochy(p) → [kus] (kladenie.js), sponkyPlochy(p) → [{body, bez}] po kusoch, sponkyVrstvy(v) → {okraj, pole, hrana}, suhrnDosiek(plochy) → [{k, t, n, f, dosiek, m2, sponiek, sp ([rozostup na okraji, v poli] | null = rôzne), kusy: [{cislo, s, v, m2, tvar: 'sikmy' | 'vyrez' | null, pocet, kde}], plan (rezanie.js), narez (kusy plánu) a cisla (ich čísla)}], cislaDosiek(plochy) → Map a cisloKusa(Map, p, kus) → číslo (rovnaké kusy majú rovnaké), rozmerDosky(p, kus) → [šírka, výška] na výkres, tvarDosky(p, kus) → kľúč rovnakého kusa.
import {cisloPrvku} from './cisloPrvku.js';
import {odcitaj, jednotkovy, skalar, vektorovy, plocha as plochaB, orez} from './rovina.js';
import {vrstvaZ, strany, platnaVrstva} from './skladba.js';
import {latka, jeKladena} from './latky.js';
import {rozloz, zaciatok, sponky, lichobezniky, tvarKusa, rozmerKusa, SPONKY, SKARA} from './kladenie.js';
import {DLZKY, dlzkaDosky, radyDosiek} from './vyskaDosky.js';
import {vyskaPrahu, vyskaVrchu} from './typSteny.js';
import {rezPlan} from './rezanie.js';
import {vrstvySteny} from './oplastenie.js';
import {obdlznikPrvku, lokalne} from './otoceny.js';
import {plochyStrechy} from './strecha.js';
import {najdiSkladbu} from './skladbyProjektu.js';
import {pamat} from './pamat.js';

export const DOSKA = (k = 'osb', t = 15) => ({...vrstvaZ(k), t});
export const formatDosky = (v, vyska = 0) => v.f || [1250, typeof vyska === 'object' ? dlzkaDosky(vyska) : DLZKY.find(d => d >= vyska - 1) || DLZKY[0]], ramDosky = (w, typ) => ({H: w.v, prah: vyskaPrahu(typ), vrch: vyskaVrchu(typ)});
const skaraDosky = v => v.skara == null ? SKARA : v.skara;
export const sponkyVrstvy = v => ({...SPONKY, ...(v.sp ? {okraj: v.sp[0], pole: v.sp[1]} : {})});
const RAM_ZVISLY = (P, u, zn) => ({P, U: [u[0], u[1], 0], V: [0, 0, 1], N: [-u[1] * zn, u[0] * zn, 0]});

// kontrola pri otvorení súboru: vlastné opláštenie steny a väzníka
export function platneOplastenie(p) {
  if (!p || p.op === undefined) return; const K = p.typ === 'vaznik' ? ['l', 'p'] : p.typ === 'stena' && p.tid ? ['von', 'dnu'] : [], o = {}; for (const k of p.op && typeof p.op === 'object' ? K : []) { const v = p.op[k]; if (v === null && p.typ === 'stena') o[k] = null; else if (v && jeKladena(v.k) && v.t > 0) o[k] = platnaVrstva(v); }
  if (Object.keys(o).length) p.op = o; else delete p.op;
}
// kde je prvý styk: zadaný od kraja plochy, inak najvýhodnejší na rastri dreva
const zacni = (p, krok = 0) => { const x0 = Math.min(...p.obrysy.flat().map(q => q[0])); p.od = p.v.zac != null ? [x0 + p.v.zac, p.od[1]] : razZ(JSON.stringify([p.obrysy, p.diery, p.od, p.f, p.vod, krok]), () => zaciatok(p, {f: p.f, vod: p.vod, skara: skaraDosky(p.v)}, krok)); return p; };
// v rohu dosky prekryjú aj koniec susednej steny – jej krajná stojka je drevo, na ktoré sa prichytia
function stenyDosiek(m, V, x) {
  const w = x.p, u = jednotkovy(odcitaj(w.b, w.a)), {z0} = x.tvar, r0 = x.raster.length ? x.raster[0] - x.smer * x.typ.roz : x.tvar.S[0], drevo = x.dreva.map(d => ({B: d.B.map(([s, z]) => [s, z - z0])}));
  return vrstvySteny(x, V, (m.zadanie || {}).skladby).filter(q => jeKladena(q.v.k)).map(q => { const [a, b] = [Math.min(...q.Sd), Math.max(...q.Sd)], roh = [[a, x.tvar.S[0]], [x.tvar.S[1], b]].filter(([c, d]) => d - c > 1).map(([c, d]) => ({B: [[c, 0], [d, 0], [d, w.v], [c, w.v]]})), useky = q.medzery.reduce((U, [p, r]) => U.flatMap(([c, d]) => r <= c || p >= d ? [[c, d]] : [[c, p], [r, d]]), [[a, b]]).filter(([c, d]) => d - c > 1), ram = ramDosky(w, x.typ), f = formatDosky(q.v, ram), R = radyDosiek(ram, q.v.vod ? f[0] : f[1]);      // dosky siahajú od R.od po R.po
    return zacni({id: w.id, strana: q.strana, druh: 'stena', v: q.v, nazov: x.znacka, ram: RAM_ZVISLY([...w.a, z0], u, q.zn), k0: q.d0, k1: q.d1, obrysy: useky.map(([c, d]) => [[c, R.od], [d, R.od], [d, R.po], [c, R.po]]), diery: (w.otvory || []).map(o => [o.s, o.p, o.s + o.w, o.p + o.h]), od: [r0, R.od], drevo: [...drevo, ...roh], f, vod: !!q.v.vod}, x.typ.roz); });
}
// pole väzníka (po čiare, nad spodkom): medzi vrchom horného a spodkom dolného pásu tam, kde sú oba
export function poleVaznika({tvar: t}) {
  const vyska = (L, s) => { let i = 1; while (i < L.length - 1 && L[i][0] < s) i++; const [a, b] = [L[i - 1], L[i]]; return a[1] + (b[1] - a[1]) * (s - a[0]) / ((b[0] - a[0]) || 1); }, s0 = Math.max(t.H[0][0], t.G[0][0]), s1 = Math.min(t.H[t.H.length - 1][0], t.G[t.G.length - 1][0]), lin = L => [[s0, vyska(L, s0)], ...L.filter(q => q[0] > s0 + 1 && q[0] < s1 - 1), [s1, vyska(L, s1)]].map(([s, z]) => [s, z - t.z0]);
  return [...lin(t.G), ...lin(t.H).reverse()].filter((q, i, L) => { const n = L[(i + 1) % L.length]; return Math.hypot(q[0] - n[0], q[1] - n[1]) > 1; });
}
function vaznikyDosiek(x) {
  const {p, u, tvar: t} = x, B = poleVaznika(x), drevo = x.dreva.filter(d => !d.vrstva).map(d => ({B: d.B.map(([s, z]) => [s, z - t.z0])})), hore = Math.max(...B.map(q => q[1])), od = Math.min(...B.map(q => q[0]));
  return ['l', 'p'].filter(k => p.op && p.op[k]).map(k => { const v = p.op[k]; return zacni({id: p.id, strana: k, druh: 'vaznik', v, nazov: x.znacka || p.tid, ram: RAM_ZVISLY([...p.a, t.z0], u, k === 'l' ? 1 : -1), k0: x.sirka / 2, k1: x.sirka / 2 + v.t, obrysy: lichobezniky(B), diery: [], od: [od, 0], drevo, f: formatDosky(v, hore > 3000 ? 0 : hore), vod: !!v.vod}); });
}
function stropyDosiek(m, x) {
  const s = x.typ.skl && najdiSkladbu(m, x.typ.skl), v = s ? strany(s).von[0] : x.typ.zaklop ? DOSKA('osb', x.typ.zaklop) : null; if (!v || !jeKladena(v.k) || !(v.t > 0)) return [];
  const {u, n, lok} = lokalne(x.p), B = x.p.body.map(lok), O = x.otvory.map(o => obdlznikPrvku(o).map(lok)).map(q => [Math.min(...q.map(c => c[0])), Math.min(...q.map(c => c[1])), Math.max(...q.map(c => c[0])), Math.max(...q.map(c => c[1]))]), z = x.tvar.vrch, P0 = x.p.body[0];
  // dosky idú dĺžkou naprieč stropnicami, rady vystriedané
  const drevo = x.dreva.map(d => { const A = lok(d.P), du = [skalar(d.u, u), skalar(d.u, n)], dn = [skalar(d.n, u), skalar(d.n, n)], S = d.B.map(q => q[0]), bod = (a, k) => [A[0] + du[0] * a + dn[0] * k, A[1] + du[1] * a + dn[1] * k], [a, b] = [Math.min(...S), Math.max(...S)]; return {B: [bod(a, d.k0), bod(b, d.k0), bod(b, d.k1), bod(a, d.k1)]}; }), Y = B.map(q => q[1]), X = B.map(q => q[0]);
  return [zacni({id: x.p.id, strana: 'hore', druh: 'strop', v, nazov: cisloPrvku(x.p), ram: {P: [...P0, z], U: [n[0], n[1], 0], V: [-u[0], -u[1], 0], N: [0, 0, 1]}, k0: 0, k1: v.t, ...otocene({obrysy: lichobezniky(B), diery: O, od: [Math.min(...X), Math.min(...Y) + (x.p.ro || 0)], drevo}), f: formatDosky(v), vod: v.vod !== undefined ? v.vod : true})];
}
// rovina stropu: x naprieč stropnicami, y po nich (dosky ležia dĺžkou po x)
const otocene = ({obrysy, diery, od, drevo}) => { const f = ([a, b]) => [b, -a], r = ([x0, y0, x1, y1]) => [y0, -x1, y1, -x0]; return {obrysy: obrysy.map(B => B.map(f)), diery: diery.map(r), od: [od[1], -od[0]], drevo: drevo.map(d => ({B: d.B.map(f)}))}; };
function strechyDosiek(m, r, V) {
  const s = najdiSkladbu(m, r.skl); if (!s) return []; const p = m.podlazia.find(q => q.id === r.pd) || m.podlazia[0], R = plochyStrechy(r, p.z + p.h + (r.dz || 0)); if (R.chyba) return []; let d = 0; const vrstvy = strany(s).von.map(v => { const k0 = d; d += v.t || 0; return {v, k0, k1: d}; }).filter(q => jeKladena(q.v.k) && q.v.t > 0); if (!vrstvy.length) return [];
  const F = new Map(); for (const f of R.plochy) (F.get(f.hrana) || F.set(f.hrana, []).get(f.hrana)).push(f);
  return [...F].flatMap(([hrana, L]) => { const [a, b] = L[0].rov, t = Math.hypot(a, b), h = Math.hypot(1, t), g = t > 1e-6 ? [a / t, b / t] : [1, 0], P = L[0].body[0], U = [g[1], -g[0], 0], W = [g[0] / h, g[1] / h, t / h], uv = q => { const e = [0, 1, 2].map(i => q[i] - P[i]); return [e[0] * U[0] + e[1] * U[1], e[0] * W[0] + e[1] * W[1] + e[2] * W[2]]; }, obrysy = L.map(f => f.body.map(uv)), X = obrysy.flat().map(q => q[0]), Y = obrysy.flat().map(q => q[1]);
    const nosne = V.filter(x => x.tvar && (x.p.typ === 'vaznik' || x.p.typ === 'krov') && Math.abs(vektorovy(x.u, g)) < 0.02).map(x => { const c = skalar(odcitaj(x.p.a, P), U), S = x.tvar.S.map(q => (skalar(odcitaj(x.p.a, P), g) + q * skalar(x.u, g)) * h).sort((q, w) => q - w); return {c, p: x.sirka / 2, S}; }).filter(q => q.c > Math.min(...X) - 1 && q.c < Math.max(...X) + 1).sort((q, w) => q.c - w.c);
    const drevo = nosne.flatMap(({c, p, S}) => obrysy.map(B => orez(orez(orez(orez(B, 1, 0, -c - p), -1, 0, c - p), 0, 1, -S[1]), 0, -1, S[0]))).filter(B => B.length > 2 && Math.abs(plochaB(B)) > 100).map(B => ({B}));
    return vrstvy.map(({v, k0, k1}) => zacni({id: r.id, strana: 'p' + hrana, druh: 'strecha', v, nazov: cisloPrvku(r) + ' · ' + (+hrana + 1), ram: {P, U, V: W, N: [-a / h, -b / h, 1 / h]}, k0, k1, obrysy, diery: [], od: [nosne.length ? nosne[0].c : Math.min(...X), Math.min(...Y)], drevo, f: formatDosky(v), vod: v.vod !== undefined ? v.vod : true})); });
}
export function plochyDosiek(m, V, prvok = null) {
  const je = p => !prvok || p.id === prvok; return [...V.flatMap(x => !x.tvar || !je(x.p) ? [] : x.p.typ === 'stena' && x.konce ? stenyDosiek(m, V, x) : x.p.typ === 'vaznik' && x.p.op ? vaznikyDosiek(x) : x.p.typ === 'strop' ? stropyDosiek(m, x) : []), ...m.prvky.filter(p => p.typ === 'strecha' && p.skl && je(p)).flatMap(r => strechyDosiek(m, r, V))];
}

// výsledok závisí len od plochy a dosky – pri kreslení inde sa nepočíta znova
const razK = pamat(600), razS = pamat(600), razZ = pamat(600), vstup = p => JSON.stringify([p.obrysy, p.diery, p.od, p.f, p.vod, p.v.skara]);
export const kusyPlochy = p => razK(vstup(p), () => rozloz(p, {f: p.f, vod: p.vod, skara: skaraDosky(p.v)}));
export const sponkyPlochy = p => razS(vstup(p) + JSON.stringify([p.drevo, p.v.sp]), () => kusyPlochy(p).map(k => sponky(k, p.drevo, sponkyVrstvy(p.v))));

export const rozmerDosky = (p, k) => rozmerKusa(k, {f: p.f, vod: p.vod, skara: skaraDosky(p.v)});
export const tvarDosky = (p, k) => tvarKusa(k, {f: p.f, vod: p.vod, skara: skaraDosky(p.v)});      // kľúč rovnakého kusa
const klucLatky = p => [p.v.k, p.v.t, p.f.join('×')].join('|'), klucKusa = (p, k) => klucLatky(p) + '|' + (p.vod ? 'v' : '') + tvarDosky(p, k);
export function cislaDosiek(plochy) { const M = new Map(); for (const p of plochy) for (const k of kusyPlochy(p)) { const kl = klucKusa(p, k); if (!M.has(kl)) M.set(kl, M.size + 1); } return M; }
export const cisloKusa = (C, p, k) => C.get(klucKusa(p, k));
// spolu za projekt po druhoch dosky: koľko celých dosiek treba (z plánu rezania), kusy s číslami, sponky
export function suhrnDosiek(plochy) {
  const naopak = ([x, y]) => [y, x];
  const G = new Map(), C = cislaDosiek(plochy); for (const p of plochy) { const kl = klucLatky(p), q = G.get(kl) || G.set(kl, {k: p.v.k, n: p.v.m || latka(p.v.k).n, t: p.v.t, f: p.f, m2: 0, sponiek: 0, sp: new Set(), L: [], C: [], kusy: new Map()}).get(kl), {okraj, pole} = sponkyVrstvy(p.v); q.sp.add(okraj + '|' + pole); q.m2 += plochaPlochy(p); kusyPlochy(p).forEach((k, i) => { q.sponiek += sponkyPlochy(p)[i].body.length; q.L.push({k, vod: p.vod}); const c = cisloKusa(C, p, k), rozmer = rozmerDosky(p, k); q.C.push(c); const z = q.kusy.get(c) || q.kusy.set(c, {cislo: c, s: rozmer[0], v: rozmer[1], m2: k.m2, tvar: k.hrany.some(([a, b]) => Math.abs(a[0] - b[0]) > 1 && Math.abs(a[1] - b[1]) > 1) ? 'sikmy' : tvarDosky(p, k).startsWith('[') ? 'vyrez' : null, pocet: 0, kde: new Set()}).get(c); z.pocet++; z.kde.add(p.nazov); }); }
  return [...G.values()].map(q => { const zvislo = q.L.map(({k, vod}) => vod ? {...k, r: [k.r[1], k.r[0], k.r[3], k.r[2]], casti: k.casti.map(B => B.map(naopak)), hrany: k.hrany.map(h => h.map(naopak))} : k), plan = rezPlan(zvislo, q.f); return {k: q.k, n: q.n, t: q.t, f: q.f, m2: q.m2, sponiek: q.sponiek, sp: q.sp.size === 1 ? [...q.sp][0].split('|').map(Number) : null, dosiek: plan.length, plan, narez: zvislo, cisla: q.C, kusy: [...q.kusy.values()].map(z => ({...z, kde: [...z.kde]}))}; });
}
// m² plochy bez otvorov (škáry medzi doskami sa neodrátajú)
const plochaPlochy = p => p.obrysy.reduce((a, B) => a + Math.abs(plochaB(B)) - p.diery.reduce((s, [x0, y0, x1, y1]) => { const D = orez(orez(orez(orez(B, 1, 0, -x1), -1, 0, x0), 0, 1, -y1), 0, -1, y0); return s + (D.length > 2 ? Math.abs(plochaB(D)) : 0); }, 0), 0) / 1e6;
