// Základy: pás pod stenou (časť steny – ide s ňou), voľný pás, pätka a základová doska (vlastné prvky). Výšky sa merajú od podlahy podlažia nadol. Dôvody a zdroje čísel: MUROVANY.md.
//   stena.zak {s (šírka pásu), v (výška pásu), z (vrch základu pod podlahou; null = sám – spodok základovej dosky, ktorá je nad ním), dt: [hrúbka, výška] | null (múrik z debniacich tvárnic medzi pásom a doskou), e (posun pásu od osi), c (betón)}
//   voľný pás {id: 'zp1', typ: 'zpas', pd, hl, a, b (os múrika) a tie isté údaje ako stena.zak} – odpojený od steny alebo nakreslený od pätky k pásu
//   pätka {id: 'pa1', typ: 'patka', pd, hl, a: [x, y] (stred), s: [šírka, hĺbka], u (°), v (výška), z (ako pás), c}
//   doska {id: 'zd1', typ: 'zdoska', pd, hl, body: [[x, y]…], v (hrúbka), z (vrch pod podlahou), c}
//   Základ nikdy nezasahuje do dosky nad ním (23. 12. používateľ: „základ je v doske.. nechápe model, že nad ním je doska“): bez zadanej výšky sa drží jej spodku, zadaná výška platí, len kým je pod ním. Pás končí na boku pätky.
// Vlastník: tento súbor (čistý výpočet); rozhranie: prvky.js. Zvonka ZPAS, PATKA, ZDOSKA, ZAKLAD0, PATKA0, ZDOSKA0, POD_PODLAHOU (mm), platnyZaklad(w), pasyZakladov(prvky) → [{p, i (časť pozdĺž steny – castiPoStene.js), q (údaje pásu), a, b}], telesaZakladov(prvky, zPod) → [{w, id, i, q, druh: 'zaklad' | 'dt', mat, B, z0, z1}], spodokZakladov(prvky) → mm pod podlahou | null (najnižšie miesto základov, výška úrovne Základy),
//   vrchZakladu(prvky, p, časť?) → mm pod podlahou, skara(q, vrch) → mm pod podlahou (základová škára), prehlb(q, vrch, mm pod podlahou), zalozenie(m) → {teren (terén pod podlahou), mraz (nezámrzná hĺbka)} (zadanie projektu),
//   odpojZaklad(m, id steny) → [id voľného pásu…] (z každej časti jeden), stenaNadPasom(prvky, p) → stena, ktorej základ to môže byť | null, stenaPriCiare(steny, p, blizko(w) mm), naviazZaklad(m, id pásu) → id steny | null.
import {odcitaj, jednotkovy, kolmy, plus, plocha, poluhol, uholPo, skalar, vektorovy, dlzka, mimo} from './rovina.js';
import {telesaStien} from './steny.js';
import {obdlznikPrvku} from './otoceny.js';
import {prekryvajuSa} from './prekrytie.js';
import {noveCislo} from './druhy.js';
import {casti, platneCasti} from './castiPoStene.js';

export const POD_PODLAHOU = 150;      // mm: kde je vrch základu, keď nad ním dosky niet – miesto na obvyklú dosku
export const ZAKLAD0 = {s: 500, v: 500, z: null, dt: [300, 500], e: 0, c: 'C16/20'}, PATKA0 = {s: [600, 600], v: 950, z: null, u: 0, c: 'C16/20'}, ZDOSKA0 = {v: 150, z: 0, c: 'C16/20'};
const BETON = /^C\d+\/\d+$/, bod = q => Array.isArray(q) && q.length === 2 && q.every(Number.isFinite), kladne = v => Number.isFinite(v) && v >= 20 && v < 2e4, vyska = z => Number.isFinite(z) && z !== POD_PODLAHOU ? z : null;
export const skara = (q, vrch) => vrch + (q.dt ? q.dt[1] : 0) + q.v, prehlb = (q, vrch, h) => { q.v = Math.ceil((h - skara(q, vrch) + q.v) / 50 - 1e-6) * 50; };      // po 50 mm
const ZALOZENIE0 = {teren: 300, mraz: 800};      // mm, kým to projekt neurčí inak (karta Projekt → Stavba)
export function zalozenie(m) { const s = (m.zadanie || {}).stavba || {}; return {teren: s.teren == null ? ZALOZENIE0.teren : s.teren, mraz: s.mraz == null ? ZALOZENIE0.mraz : s.mraz}; }
const udajePasu = q => ({s: kladne(q.s) ? q.s : ZAKLAD0.s, v: kladne(q.v) ? q.v : ZAKLAD0.v, z: vyska(q.z), dt: Array.isArray(q.dt) && q.dt.length === 2 && q.dt.every(kladne) ? q.dt.slice() : null, e: Number.isFinite(q.e) ? q.e : 0, c: BETON.test(q.c) ? q.c : ZAKLAD0.c});
export function platnyZaklad(w) { if (!w.zak || typeof w.zak !== 'object') return void delete w.zak; w.zak = platneCasti(w.zak, udajePasu); }

// pásy pod stenami aj voľné – v rohoch a stykoch sa spájajú rovnako ako steny; plytší dosadne na hlbší
export const pasyZakladov = prvky => prvky.flatMap(p => { if (p.typ === 'zpas') return [{p, q: p, i: 0, id: p.id, a: p.a, b: p.b}]; if (p.typ !== 'stena' || !p.zak) return []; const L = dlzka(odcitaj(p.b, p.a)), u = jednotkovy(odcitaj(p.b, p.a)), miesto = s => s <= 0 ? p.a : s >= L ? p.b : plus(p.a, u, s); return casti(p.zak, L).filter(c => c.do > c.od).map(c => ({p, q: c.q, i: c.i, id: p.id + '#' + c.i, a: miesto(c.od), b: miesto(c.do)})); });
function tvaryPasov(P) {
  const posun = (x, e) => { const n = kolmy(jednotkovy(odcitaj(x.b, x.a))); return {a: plus(x.a, n, e), b: plus(x.b, n, e)}; }, telesa = f => { const T = telesaStien(P.map(x => ({id: x.id, typ: 'stena', pd: x.p.pd, a: x.a, b: x.b, pom: null, v: 1, ...f(x)}))); return x => T.get(x.id).stena; };
  return {pas: telesa(x => ({t: x.q.s, ...(x.q.e ? posun(x, x.q.e) : {})})), murik: telesa(x => ({t: x.q.dt ? x.q.dt[0] : 1}))};
}
// spodok najhrubšej dosky nad pôdorysom B (mm pod podlahou); bez dosky −∞
const spodokDosky = (prvky, pd, B) => prvky.reduce((z, d) => d.typ === 'zdoska' && d.pd === pd && prekryvajuSa(d.body, B) ? Math.max(z, d.z + d.v) : z, -Infinity);
const vrch = (z, spodok) => z != null ? Math.max(z, spodok) : spodok > -Infinity ? spodok : POD_PODLAHOU;
export function vrchZakladu(prvky, p, i = 0) {
  if (p.typ === 'patka') return vrch(p.z, spodokDosky(prvky, p.pd, obdlznikPrvku(p)));
  const P = pasyZakladov(prvky), x = P.find(q => q.p.id === p.id && q.i === i); if (!x) return POD_PODLAHOU; const T = tvaryPasov(P); return vrch(x.q.z, spodokDosky(prvky, p.pd, (x.q.dt ? T.murik : T.pas)(x)));
}
export function telesaZakladov(prvky, zPod) {
  const P = pasyZakladov(prvky); if (!P.length) return []; const T = tvaryPasov(P), patky = prvky.filter(p => p.typ === 'patka').map(p => ({pd: p.pd, B: obdlznikPrvku(p)}));
  const bezPatiek = (B, pd) => patky.reduce((L, k) => k.pd !== pd ? L : L.flatMap(q => prekryvajuSa(q, k.B) ? mimo(q, k.B) : [q]), [B]);
  return P.flatMap(x => { const {p, q} = x, Bd = T.murik(x), Bp = T.pas(x), h = zPod(p.pd) - vrch(q.z, spodokDosky(prvky, p.pd, q.dt ? Bd : Bp)), d = h - (q.dt ? q.dt[1] : 0), daj = (druh, B, z0, z1) => bezPatiek(B, p.pd).map(K => ({w: p, id: p.id, i: x.i, q, druh, mat: druh === 'dt' ? 'murik' : 'zaklad', B: K, z0, z1}));
    return [...daj('zaklad', Bp, d - q.v, d), ...(q.dt ? daj('dt', Bd, d, h) : [])]; });
}

export function spodokZakladov(prvky) { const Z = [...telesaZakladov(prvky, () => 0).map(t => -t.z0), ...prvky.filter(p => p.typ === 'patka').map(p => skara(p, vrchZakladu(prvky, p))), ...prvky.filter(p => p.typ === 'zdoska').map(p => p.z + p.v)]; return Z.length ? Math.max(...Z) : null; }

// ── základ steny ↔ voľný pás (23. 12. používateľ: „nikde nie je, že odpoj základ od steny“)
export function odpojZaklad(m, id) { const w = m.prvky.find(p => p.id === id); if (!w || !w.zak) return []; const ids = pasyZakladov([w]).map(({q: {dalsie, od, ...q}, a, b}) => { const p = {id: noveCislo(m.prvky, 'zp'), typ: 'zpas', pd: w.pd, hl: w.hl, a: a.map(Math.round), b: b.map(Math.round), ...JSON.parse(JSON.stringify(q))}; m.prvky.push(p); return p.id; }); delete w.zak; return ids; }
// stena rovnobežná s čiarou prvku p, ktorá s ňou ide aspoň na polovici svojej dĺžky a je od nej najviac blizko(w) mm
export function stenaPriCiare(steny, p, blizko) {
  const u = jednotkovy(odcitaj(p.b, p.a)), n = kolmy(u), L = dlzka(odcitaj(p.b, p.a)); let naj = null;
  for (const w of steny) { if (w.pd !== p.pd || Math.abs(vektorovy(jednotkovy(odcitaj(w.b, w.a)), u)) > 0.02) continue; const [s, r] = [w.a, w.b].map(q => skalar(odcitaj(q, p.a), u)).sort((a, b) => a - b), spolu = Math.min(L, r) - Math.max(0, s), d = Math.abs(skalar(odcitaj(w.a, p.a), n)); if (d <= blizko(w) && spolu > (r - s) / 2 && (!naj || spolu > naj.spolu)) naj = {spolu, w}; }
  return naj && naj.w;
}
export const stenaNadPasom = (prvky, p) => stenaPriCiare(prvky.filter(w => w.typ === 'stena' && !w.zak), p, () => p.s / 2);
export function naviazZaklad(m, id) {
  const p = m.prvky.find(q => q.id === id), w = p && stenaNadPasom(m.prvky, p); if (!w) return null; const {s, v, z, dt, e, c} = p, zn = Math.sign(skalar(odcitaj(p.b, p.a), odcitaj(w.b, w.a))) || 1; w.zak = {s, v, z, dt, e: e * zn || 0, c}; m.prvky = m.prvky.filter(q => q !== p); return w.id;
}

const hranol = (prvky, zPod, typ, mat, B, hlbka) => prvky.filter(p => p.typ === typ).map(p => { const z1 = zPod(p.pd) - hlbka(p); return {w: p, id: p.id, druh: typ, mat, B: B(p), z0: z1 - p.v, z1, sam: true}; });
const spolocne = (p, z) => { if (!kladne(p.v)) p.v = z.v; p.z = z.z == null ? vyska(p.z) : Number.isFinite(p.z) ? p.z : z.z; if (!BETON.test(p.c)) p.c = z.c; return true; };
export const ZPAS = {
  typ: 'zpas', pred: 'zp', meno: 'základový pás', coho: 'základového pásu', druhy: [],      // v zozname a v zobrazení je spolu so základmi stien (druh zaklad)
  platny(p) { if (!bod(p.a) || !bod(p.b) || dlzka(odcitaj(p.b, p.a)) < 10) return false; Object.assign(p, udajePasu(p)); return true; },
  body: p => [p.a, p.b], zrkadli: p => { p.e = -p.e || 0; },
};
export const PATKA = {
  typ: 'patka', pred: 'pa', meno: 'základová pätka', coho: 'základovej pätky', druhy: [['patka', 'základové pätky', 'Základy', 'patka']],
  platny(p) { if (!bod(p.a) || !Array.isArray(p.s) || p.s.length !== 2 || !p.s.every(kladne)) return false; p.u = Number.isFinite(p.u) ? poluhol(p.u) : 0; return spolocne(p, PATKA0); },
  body: p => [p.a], otoc: (p, a) => { p.u = poluhol(p.u + a); }, zrkadli: (p, f) => { p.u = poluhol(uholPo(p.u, f)); }, telesa: (prvky, zPod) => hranol(prvky, zPod, 'patka', 'zaklad', obdlznikPrvku, p => vrchZakladu(prvky, p)),
};
export const ZDOSKA = {
  typ: 'zdoska', pred: 'zd', meno: 'základová doska', coho: 'základovej dosky', druhy: [['zdoska', 'základové dosky', 'Základy', 'zdoska']],
  platny(p) { if (!Array.isArray(p.body) || p.body.length < 3 || !p.body.every(bod) || Math.abs(plocha(p.body)) < 4e4) return false; return spolocne(p, ZDOSKA0); },
  body: p => p.body, telesa: (prvky, zPod) => hranol(prvky, zPod, 'zdoska', 'doska', p => p.body, p => p.z),
};
