// Preklady nad otvormi murovanej steny – vyberú sa samy podľa materiálu, hrúbky steny a svetlosti otvoru (dôvody a zdroje: MUROVANY.md). Únosnosť sa neposudzuje.
//   Vlastný preklad otvoru: otvor.pk {d? (druh; chýba = podľa materiálu steny), n? (kusov vedľa seba), L? (dĺžka)}; celá stena naraz: stena.pk = true
//   druhy: 'kp' keramický nosný 70 × 238 · 'pl' keramický plochý 71 · 'np' pórobetónový 249 · 'zb' železobetónový monolitický · 'ven' vyliaty spolu s vencom · 'bez'
// Vlastník: tento súbor (KNOW-HOW, časom na server); zvonka DRUHY_PREKLADU, prekladOtvoru(stena, otvor, {von, L (dĺžka steny)}) → {o (id otvoru), d, n, b, h, L, ul (najmenšie uloženie), iz (izolácia, mm), z (spodok nad podlahou), z1, S: [od, po] (po stene), kusy: [[k0, k1]…] (naprieč stenou od osi), izolacia?: [k0, k1], chyba?} | null, prekladySteny(stena, {von, L}) → [preklad…] (aj susedné cez seba), prepniPreklad(stena, otvor, druh | null) → zapnutý (null = podľa steny; ten istý druhýkrát = zrušiť), druhPrekladu(stena, otvor) → druh | null.
import {MURIVO} from './tvarnice.js';
import {spodokVenca} from './veniec.js';
import {podlaPolohy} from './otvory.js';

export const DRUHY_PREKLADU = [['kp', 'Keramický nosný'], ['pl', 'Keramický plochý'], ['np', 'Pórobetónový'], ['zb', 'Železobetónový'], ['ven', 'Spolu s vencom'], ['bez', 'Bez prekladu']];
const E = 0.5, NAJTENSIA_IZ = 30, IZ_ZB = 80, UL_ZB = 250;      // mm: užšia medzera sa neizoluje; izolácia pred železobetónovým prekladom v obvodovej stene; uloženie monolitického
// dĺžky podľa modulu 250 a najmenšie uloženie podľa dĺžky
const RADY = {
  kp: {b: 70, h: 238, dlzky: [1000, 3500], ul: L => L <= 1750 ? 125 : L <= 2250 ? 200 : 250},
  pl: {b: 0, h: 71, dlzky: [1000, 3000], ul: () => 125},
  np: {b: 0, h: 249, dlzky: [1250, 2500], ul: L => L <= 1750 ? 200 : 250},
};
const dlzkaRadu = (r, w) => { for (let L = r.dlzky[0]; L <= r.dlzky[1]; L += 250) if (L - w >= 2 * r.ul(L) - E) return L; return null; };
const kusovKp = t => t >= 500 ? 5 : t >= 290 ? 4 : t >= 240 ? 3 : t >= 140 ? 2 : 1;      // počet podľa hrúbky steny; viac alebo menej určí statika
const vyskaZb = w => Math.max(250, Math.ceil(w / 12 / 50 - 1e-6) * 50);      // násobok 50, aspoň svetlosť / 12

// čo má otvor zadané: vlastný druh, inak podľa materiálu steny; bez = null
export function druhPrekladu(w, o) { const vl = o.pk || {}, mat = MURIVO[w.mat], d = vl.d || ((w.pk || o.pk) && mat ? mat.preklad : null); return d === 'bez' ? null : d || null; }
export function prepniPreklad(w, o, d) { const je = druhPrekladu(w, o); if (je && (o.pk ? o.pk.d || null : null) === d) { if (w.pk) o.pk = {d: 'bez'}; else delete o.pk; return false; } if (d) o.pk = {d}; else if (w.pk) delete o.pk; else o.pk = {}; return true; }
export function prekladOtvoru(w, o, {von = 0, L: dlzkaSteny = Infinity} = {}) {
  const vl = o.pk || {}; let d = druhPrekladu(w, o); if (!d) return null; const t = w.t, z = o.p + o.h, sv = spodokVenca(w, o.s, o.s + o.w);
  if (!vl.d && d === 'kp' && t <= 150) d = 'pl'; if (RADY[d] && !dlzkaRadu(RADY[d], o.w)) d = 'zb'; if (!vl.d && sv != null && z >= sv - E) d = 'ven';      // širší otvor, než na aký sa preklady vyrábajú; nadpražie je priamo spodok venca
  const r = RADY[d], ul = L => r ? r.ul(L) : UL_ZB, L = vl.L && vl.L > o.w ? vl.L : r ? dlzkaRadu(r, o.w) : Math.ceil((o.w + 2 * UL_ZB) / 50) * 50, h = d === 'ven' ? Math.max(0, (sv == null ? w.v : sv) - z) : r ? r.h : vyskaZb(o.w);
  // naprieč stenou: pri obvodovej prvý kus zvonka, izolácia a ostatné k vnútornému lícu; inak kusy pri sebe v strede
  let b = r && r.b || (d === 'np' && t > 375 ? t / 2 : d === 'np' || d === 'pl' ? t : t - (von && t >= 290 ? IZ_ZB : 0)), n = r ? vl.n || (d === 'kp' ? kusovKp(t) : Math.max(1, Math.round(t / b))) : 1; n = Math.max(1, Math.min(n, Math.floor((t + E) / b))); const iz = t - n * b, s = von || 1, kusy = [], izolovat = von && iz >= NAJTENSIA_IZ, poprek = ([p, q]) => s > 0 ? [p, q] : [-q, -p];
  if (izolovat && d === 'kp') { kusy.push([t / 2 - b, t / 2]); for (let i = 0; i < n - 1; i++) kusy.push([-t / 2 + i * b, -t / 2 + (i + 1) * b]); } else if (izolovat) kusy.push([-t / 2, -t / 2 + n * b]); else for (let i = 0; i < n; i++) kusy.push([(i - n / 2) * b, (i + 1 - n / 2) * b]);
  // dĺžka rovnako na obe strany, pri konci steny sa preklad posunie, kým má najmenšie uloženie
  const m = ul(L), presah = (L - o.w) / 2, vlavo = Math.min(presah, Math.max(0, o.s)), vpravo = Math.min(L - o.w - vlavo, Math.max(0, dlzkaSteny - o.s - o.w)), S = [o.s - Math.min(L - o.w - vpravo, Math.max(0, o.s)), o.s + o.w + vpravo];
  const strop = sv == null ? w.v : sv, chyba = d !== 'ven' && z + h > strop + E ? (sv == null ? 'preklad ' + h + ' sa nad otvor nezmestí – do vrchu steny je ' + Math.round(strop - z) : 'medzi otvorom a vencom je ' + Math.round(strop - z) + ', preklad potrebuje ' + h) : o.s - S[0] < m - E || S[1] - o.s - o.w < m - E ? 'na uloženie prekladu chýba miesto – treba ' + m + ' z každej strany' : null;
  return {o: o.id, d, n: kusy.length, b, h, L, ul: m, iz: izolovat ? Math.round(iz) : 0, z, z1: z + h, S, kusy: kusy.map(poprek), ...(izolovat ? {izolacia: poprek(d === 'kp' ? [-t / 2 + (n - 1) * b, t / 2 - b] : [-t / 2 + n * b, t / 2])} : {}), ...(chyba ? {chyba, veniec: d !== 'ven' && sv != null && z + h > sv + E} : {})};
}
export function prekladySteny(w, o) {
  const P = podlaPolohy(w).map(x => prekladOtvoru(w, x, o)).filter(Boolean); P.forEach((p, i) => { const q = P[i + 1]; if (q && !p.chyba && q.S[0] < p.S[1] - E && q.z < p.z1 - E && p.z < q.z1 - E) p.chyba = 'preklady susedných otvorov idú cez seba – pilier medzi nimi je ' + Math.round(w.otvory.find(x => x.id === q.o).s - w.otvory.find(x => x.id === p.o).s - w.otvory.find(x => x.id === p.o).w); }); return P;
}
