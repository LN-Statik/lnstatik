// Vzdialenosti prvku v pôdoryse k tomu, čo je okolo neho (24. 12. používateľ: „celkovo si prejdi aj to voľné kreslenie iných prvkov.. lebo tam je to málo flexibilné a variabilné“): pri kladení sa podľa nich napíše presné miesto, pri vybratom prvku sa dajú prepísať.
//   Prvok s obdĺžnikom (stĺp, pätka, komín, otvor v strope) má štyri smery po svojich stranách, prvok od bodu k bodu (stena, nosník, voľný základ, voľný veniec) dva – kolmo na seba. V každom smere sa berie najbližší sused, ktorý stojí aspoň sčasti oproti nemu.
//   Otvor v strope má suseda aj v okraji stropu. Strešné okno sa meria po odkvape (stena, komín, iné okno alebo kraj plochy) a výškou spodku nad podlahou.
//   od = 'os': od osi prvku po líce steny alebo po os rovnakého prvku · od = 'hrana': od hrany po hranu (svetlá vzdialenosť).
// Krov má vlastné susedov (susedia.js). Vlastník: tento súbor (čistý výpočet); zvonka okolo(m, p, od, viditelny?(prvok, druh) → bool) → [{k (kľúč smeru), v (smer k susedovi), d (mm), id (sused), A, B (od – do), z? (výška, ak nie je na podlahe)}…; výška okna {k, v, d, meno, f (mm výšky na mm posunu), druha: true} nemá A, B], maOkolie(typ), OD0[typ] (ako sa meria predvolene), okoloBodu(m, pdId, K, viditelny, druh = 'stlp') → vzdialenosti samotného bodu (druh 'patka' = medzi základmi), vCeste(m, pdId, K, smer, viditelny, druh) → najbližšie, na čo by bod v tom smere narazil {d, B, id, typ} | null, uholOkolia(m, pdId, K) → natočenie najbližšej steny (° od −45 do 45) – prvok kladený pri šikmej stene stojí rovnobežne s ňou.
import {odcitaj, jednotkovy, kolmy, plus, skalar, vektorovy, dlzka, orez, vObryse} from './rovina.js';
import {obdlznikPrvku} from './otoceny.js';
import {telesaStien} from './steny.js';
import {pasyZakladov} from './zaklady.js';
import {rozsah} from './podklad.js';
import {oknoNaStreche, spodokOkna} from './stresneOkno.js';

export const OD0 = {stlp: 'os', patka: 'os', nosnik: 'os', zpas: 'os', zven: 'os', komin: 'hrana', otvorStropu: 'hrana', stresneOkno: 'hrana', stena: 'hrana'};
export const maOkolie = typ => typ in OD0;
const VEDLA = 100, DALEKO = 50000, SPOLU = 0.02, KDE = 0.32;      // mm: aspoň toľko musí byť sused oproti prvku; ďalej sa už nehľadá; sin uhla, pri ktorom sú dva dlhé prvky ešte rovnobežné; miesto čiary po dĺžke prvku (v strede je bodka na posúvanie)
const SUSEDIA = {stlp: ['stena', 'stlp', 'komin'], komin: ['stena', 'stlp', 'komin'], otvorStropu: ['stena', 'otvorStropu', 'komin'], stresneOkno: ['stena', 'stresneOkno', 'komin'], nosnik: ['stena', 'nosnik'], stena: ['stena'], patka: ['zaklad', 'patka'], zpas: ['zaklad', 'patka'], zven: ['stena', 'zven']}, NAHRADA = {patka: ['stena', 'stlp'], zpas: ['stena']}, BODOVE = new Set(['stlp', 'komin', 'otvorStropu', 'patka']);      // NAHRADA = kým nie sú iné základy, meria sa od stien nad nimi
const sirka = p => p.typ === 'stena' ? p.t : Array.isArray(p.s) ? p.s[0] : p.s, os2 = ({a, b}) => { const u = jednotkovy(odcitaj(b, a)); return {u, n: kolmy(u), L: dlzka(odcitaj(b, a))}; };
const pas = (a, b, s, e = 0) => { const n = kolmy(jednotkovy(odcitaj(b, a))); return [[a, -1], [b, -1], [b, 1], [a, 1]].map(([q, z]) => plus(q, n, e + z * s / 2)); };

export function uholOkolia(m, pdId, K) {
  let naj = null; for (const w of m.prvky) if (w.typ === 'stena' && w.pd === pdId) { const {u, L} = os2(w), s = Math.max(0, Math.min(L, skalar(odcitaj(K, w.a), u))), d = dlzka(odcitaj(K, plus(w.a, u, s))); if (!naj || d < naj.d - 1) naj = {d, u}; }
  if (!naj) return 0; const f = Math.atan2(naj.u[1], naj.u[0]) * 180 / Math.PI, r = Math.round((f - Math.round(f / 90) * 90) * 100) / 100; return Math.abs(r) < 0.05 ? 0 : r;
}
const okno = (m, p) => oknoNaStreche(m.prvky, m.typy, m.podlazia, p);
// čo na podlaží prvku stojí: {id, B (obrys), stred? (bodový), smer? (dlhý)}
const prekazky = (m, p, viditelny) => { const X = ktore(m, p, viditelny, SUSEDIA[p.typ]); return X.length || !NAHRADA[p.typ] ? X : ktore(m, p, viditelny, NAHRADA[p.typ]); };
function ktore(m, p, viditelny, druhy) {
  const P = m.prvky.filter(q => q.pd === p.pd && q.id !== p.id && (q.a || q.body)), steny = m.prvky.filter(q => q.typ === 'stena' && q.pd === p.pd), T = druhy.includes('stena') && telesaStien(steny);
  return P.flatMap(q => q.typ === 'stena' && T && viditelny(q, 'stena') ? [{id: q.id, B: T.get(q.id).stena, smer: os2(q).u}] : druhy.includes(q.typ) && viditelny(q, q.typ) ? q.typ === 'stresneOkno' ? [okno(m, q)].filter(o => !o.chyba).map(o => ({id: q.id, B: o.rohy, stred: q.a})) : [BODOVE.has(q.typ) ? {id: q.id, B: obdlznikPrvku(q), stred: q.a} : {id: q.id, B: pas(q.a, q.b, sirka(q)), stred: q.a, smer: os2(q).u}] : [])
    .concat(druhy.includes('zaklad') ? pasyZakladov(m.prvky.filter(q => q.pd === p.pd && q.id !== p.id && viditelny(q, 'zaklad'))).map(x => ({id: x.id, B: pas(x.a, x.b, x.q.s, x.q.e || 0), smer: os2(x).u, ...(x.p.typ === p.typ ? {stred: x.a} : {})})) : []);
}
// najbližší sused v smere v od stredu S; h = polovica prvku v tom smere, [l0, l1] = jeho rozsah kolmo naň, kde = miesto čiary v spoločnom rozsahu, stropy = obrysy, za ktorých okraj prvok nejde
function najblizsi(X, S, v, h, [l0, l1], od, kde, stropy = []) {
  const w = kolmy(v), na = q => { const e = odcitaj(q, S); return [skalar(e, v), skalar(e, w)]; }; let naj = null;
  for (const x of X) { const K = orez(orez(x.B.map(na), 0, 1, -l1), 0, -1, l0); if (K.length < 3) continue; const xs = K.map(q => q[0]), ys = K.map(q => q[1]), x0 = Math.min(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys); if (x0 < h - 0.5 || x0 > DALEKO || y1 - y0 < Math.min(VEDLA, (l1 - l0) / 2, Math.max(1, y1 - y0))) continue;
    if (naj && x0 >= naj.x0) continue; naj = {x0, id: x.id, y: kde == null ? Math.max(y0, Math.min(y1, 0)) : y0 + (y1 - y0) * kde, os: x.stred ? na(x.stred)[0] : null}; }
  for (const s of stropy) { const R = rozsah(S, v, 0, DALEKO, s.body); if (R && R[1] < DALEKO && R[1] >= h && (!naj || R[1] < naj.x0)) naj = {x0: R[1], id: s.id, y: 0, os: null}; }
  if (!naj) return null; const [z, ko] = od === 'os' ? [0, naj.os != null ? naj.os : naj.x0] : [h, naj.x0]; return {v, d: ko - z, id: naj.id, A: plus(plus(S, v, z), w, naj.y), B: plus(plus(S, v, ko), w, naj.y)};
}
export function okolo(m, p, od = OD0[p.typ], viditelny = () => true) {
  if (!maOkolie(p.typ)) return []; const X = prekazky(m, p, viditelny);
  if (p.typ === 'stresneOkno') { const o = okno(m, p), dl = p.s[1] / 2 * o.cos; if (o.chyba) return []; const plochy = o.plochy.filter(f => vObryse(f.body, p.a)).map(f => ({id: o.r, body: f.body}));
    return [['u', o.e], ['-u', [-o.e[0], -o.e[1]]]].flatMap(([k, v]) => { const N = najblizsi(X, p.a, v, p.s[0] / 2, [-dl, dl], od, null, plochy); return N ? [{k, ...N, z: o.zC}] : []; }).concat([{k: 'z', v: [-o.g[0], -o.g[1]], d: spodokOkna(o, m.podlazia.find(q => q.id === p.pd) || m.podlazia[0]), f: o.tan, meno: 'Nad podlahou', druha: true}]); }
  const stropy = p.typ === 'otvorStropu' ? m.prvky.filter(q => (q.typ === 'strop' || q.typ === 'sdoska') && q.pd === p.pd && vObryse(q.body, p.a)) : [];
  if (BODOVE.has(p.typ)) { const f = (p.u || 0) * Math.PI / 180, u = [Math.cos(f), Math.sin(f)], n = kolmy(u), [a, b] = p.s.map(q => q / 2); return [['u', u, a, b], ['-u', [-u[0], -u[1]], a, b], ['n', n, b, a], ['-n', [-n[0], -n[1]], b, a]].flatMap(([k, v, h, s]) => { const N = najblizsi(X, p.a, v, h, [-s, s], od, null, stropy); return N ? [{k, ...N}] : []; }); }
  const {u, n, L} = os2(p), R = X.filter(x => x.smer && Math.abs(vektorovy(x.smer, u)) < SPOLU), S = plus(p.a, u, L / 2); return [[1, n], [-1, [-n[0], -n[1]]]].flatMap(([k, v]) => { const N = najblizsi(R, S, v, sirka(p) / 2, [-L / 2, L / 2], od, k > 0 ? KDE : 1 - KDE); return N ? [{k, ...N}] : []; });
}
const BOD = 2;      // mm: bod sa meria ako stĺp takého rozmeru
export const okoloBodu = (m, pdId, K, viditelny, druh = 'stlp') => okolo(m, {typ: druh, id: null, pd: pdId, a: K, s: [BOD, BOD], u: uholOkolia(m, pdId, K)}, 'os', viditelny);
export function vCeste(m, pdId, K, smer, viditelny, druh = 'stlp') { const N = najblizsi(prekazky(m, {typ: druh, id: null, pd: pdId}, viditelny), K, smer, 0, [-BOD / 2, BOD / 2], 'hrana', null); return N && {...N, typ: (m.prvky.find(q => q.id === N.id) || {}).typ}; }
