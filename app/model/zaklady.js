// Základy: pás pod stenou (časť steny – ide s ňou), pätka a základová doska (vlastné prvky). Výšky sa merajú od podlahy podlažia nadol. Dôvody a zdroje čísel: MUROVANY.md.
//   stena.zak {s (šírka pásu), v (výška pásu), z (vrch základu pod podlahou – hrúbka dosky nad ním), dt: [hrúbka, výška] | null (múrik z debniacich tvárnic medzi pásom a doskou), e (posun pásu od osi steny), c (betón)}
//   pätka {id: 'pa1', typ: 'patka', pd, hl, a: [x, y] (stred), s: [šírka, hĺbka], u (°), v (výška), z (vrch pod podlahou), c}
//   doska {id: 'zd1', typ: 'zdoska', pd, hl, body: [[x, y]…], v (hrúbka), z (vrch pod podlahou), c}
// Vlastník: tento súbor (čistý výpočet); rozhranie: prvky.js. Zvonka PATKA, ZDOSKA, ZAKLAD0, PATKA0, ZDOSKA0, platnyZaklad(w), telesaZakladov(steny, zPod) → [{w, id, druh: 'zaklad' | 'dt', mat, B, z0, z1}], skara(zak) → mm pod podlahou (základová škára), prehlb(zak, mm pod podlahou), zalozenie(m) → {teren (terén pod podlahou), mraz (nezámrzná hĺbka)} (zadanie projektu).
import {odcitaj, jednotkovy, kolmy, plus, plocha, poluhol, uholPo} from './rovina.js';
import {telesaStien} from './steny.js';
import {obdlznikPrvku} from './otoceny.js';

export const ZAKLAD0 = {s: 500, v: 500, z: 150, dt: [300, 500], e: 0, c: 'C16/20'}, PATKA0 = {s: [600, 600], v: 950, z: 150, u: 0, c: 'C16/20'}, ZDOSKA0 = {v: 150, z: 0, c: 'C16/20'};
const BETON = /^C\d+\/\d+$/, bod = q => Array.isArray(q) && q.length === 2 && q.every(Number.isFinite), kladne = v => Number.isFinite(v) && v >= 20 && v < 2e4;
export const skara = q => q.z + (q.dt ? q.dt[1] : 0) + q.v, prehlb = (q, h) => { q.v = Math.ceil((h - skara(q) + q.v) / 50 - 1e-6) * 50; };      // po 50 mm
const ZALOZENIE0 = {teren: 300, mraz: 800};      // mm, kým to projekt neurčí inak (karta Projekt → Stavba)
export function zalozenie(m) { const s = (m.zadanie || {}).stavba || {}; return {teren: s.teren == null ? ZALOZENIE0.teren : s.teren, mraz: s.mraz == null ? ZALOZENIE0.mraz : s.mraz}; }
export function platnyZaklad(w) {
  const q = w.zak; if (!q || typeof q !== 'object') return void delete w.zak;
  w.zak = {s: kladne(q.s) ? q.s : ZAKLAD0.s, v: kladne(q.v) ? q.v : ZAKLAD0.v, z: Number.isFinite(q.z) ? q.z : ZAKLAD0.z, dt: Array.isArray(q.dt) && q.dt.length === 2 && q.dt.every(kladne) ? q.dt.slice() : null, e: Number.isFinite(q.e) ? q.e : 0, c: BETON.test(q.c) ? q.c : ZAKLAD0.c};
}
// pásy a múriky sa v rohoch a stykoch spájajú rovnako ako steny; plytší dosadne na hlbší
export function telesaZakladov(steny, zPod) {
  const Z = steny.filter(w => w.zak); if (!Z.length) return []; const posun = (w, e) => { const n = kolmy(jednotkovy(odcitaj(w.b, w.a))); return {a: plus(w.a, n, e), b: plus(w.b, n, e)}; }, telesa = f => telesaStien(Z.map(w => ({id: w.id, typ: 'stena', pd: w.pd, a: w.a, b: w.b, pom: null, ...f(w)})));
  const P = telesa(w => ({t: w.zak.s, v: 1, ...(w.zak.e ? posun(w, w.zak.e) : {})})), D = telesa(w => ({t: w.zak.dt ? w.zak.dt[0] : 1, v: 1}));
  return Z.flatMap(w => { const {v, z, dt} = w.zak, h = zPod(w.pd) - z, d = h - (dt ? dt[1] : 0); return [{w, id: w.id, druh: 'zaklad', mat: 'beton', B: P.get(w.id).stena, z0: d - v, z1: d}, ...(dt ? [{w, id: w.id, druh: 'dt', mat: 'beton', B: D.get(w.id).stena, z0: d, z1: h}] : [])]; });
}

const hranol = (prvky, zPod, typ, B) => prvky.filter(p => p.typ === typ).map(p => { const z1 = zPod(p.pd) - p.z; return {w: p, id: p.id, druh: typ, mat: 'beton', B: B(p), z0: z1 - p.v, z1, sam: true}; });
const spolocne = (p, z) => { if (!kladne(p.v)) p.v = z.v; if (!Number.isFinite(p.z)) p.z = z.z; if (!BETON.test(p.c)) p.c = z.c; return true; };
export const PATKA = {
  typ: 'patka', pred: 'pa', meno: 'základová pätka', coho: 'základovej pätky', druhy: [['patka', 'základové pätky', 'Základy', 'patka']],
  platny(p) { if (!bod(p.a) || !Array.isArray(p.s) || p.s.length !== 2 || !p.s.every(kladne)) return false; p.u = Number.isFinite(p.u) ? poluhol(p.u) : 0; return spolocne(p, PATKA0); },
  body: p => [p.a], otoc: (p, a) => { p.u = poluhol(p.u + a); }, zrkadli: (p, f) => { p.u = poluhol(uholPo(p.u, f)); }, telesa: (prvky, zPod) => hranol(prvky, zPod, 'patka', obdlznikPrvku),
};
export const ZDOSKA = {
  typ: 'zdoska', pred: 'zd', meno: 'základová doska', coho: 'základovej dosky', druhy: [['zdoska', 'základové dosky', 'Základy', 'zdoska']],
  platny(p) { if (!Array.isArray(p.body) || p.body.length < 3 || !p.body.every(bod) || Math.abs(plocha(p.body)) < 4e4) return false; return spolocne(p, ZDOSKA0); },
  body: p => p.body, telesa: (prvky, zPod) => hranol(prvky, zPod, 'zdoska', p => p.body),
};
