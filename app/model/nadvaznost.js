// Ako strecha nadväzuje na čiaru väzby: kde sa láme (nárožie, úžľabie, hrebeň), o koľko musí byť hrubé drevo nižšie, aby bokom nepretŕčalo, a pokiaľ siaha námetok či krokvička.
//   Drevo šikmo pod rovinou alebo na nároží leží nižšie o pokles roviny na jeho boku (nárožný väzník na skutočných zákazkách má pätu nižšiu presne o toto).
// Vlastník: tento súbor (čistý výpočet); zvonka SKOK, rovinaNad(plochy, bod) → [a, b, c] | null, pokles(P, u, s, t, plochy) → mm, zlom(P, u, s, plochy) → smer hrany v pôdoryse | null,
//   prvyZlom(P, u, po, plochy) → {s, smer} | null, hrebeneVrcholu(P, u, s, plochy) → [smer…], skrat({prvky, typy, nad, pd}, a, b, t, predpona) → {a, b, rb?, nosny?} (koniec na boku nosného prvku alebo nárožia; nosny = id prvku),
//   NA_BOKU, nosnyPriKonci(prvky, typy, p, 'a' | 'b') → {d, smer, id} | null, drzStyky(m, fn) (zmena hrúbky nosného neodtrhne to, čo na ňom končí), naNosne(prvky, typy, p, nosne?) → prvok s koncami na bokoch nosných väzníkov | null, ukonciNa(prvky, typy, nosne) → [nové prvky] (námetky a nárožné, ktoré idú cez práve nakreslené nosné, a väzníky, ktoré v nich končia, skončia na ich boku), ukonceny({prvky, typy, podlazia}, p) → prvok | null (kam by mal siahať prvok, ktorý na nosnom nekončí), naNarozie(plochy, a, b) → [a, b].
import {odcitaj, jednotkovy, kolmy, plus, skalar, vektorovy, dlzka} from './rovina.js';
import {usekyStrechy, podklady} from './podklad.js';
import {uholSmeru} from './ukosy.js';
import {predpona, NOSNE, hrubkaVaznika} from './druhy.js';

const EPS = 0.5, KROK = 3, NAJKRATSI = 300, ZARADENIE = 60, BLIZKO = 60;      // mm
export const NA_BOKU = 2;      // mm: tak presne musí koniec ležať na boku iného väzníka, aby bol na ňom uložený
export const SKOK = 2;      // zvislý skok strechy (štít nad polvalbou) vyšší ako 2 × hrúbka dreva nie je pokles do boku, ale iná strecha
const vnutri = (B, p) => B.every((a, i) => { const b = B[(i + 1) % B.length], e = odcitaj(b, a); return vektorovy(e, odcitaj(p, a)) / (dlzka(e) || 1) >= -EPS; });      // plochy strechy sú vypuklé, proti smeru hodín
const desatina = v => Math.round(v * 10) / 10 + 0;      // koniec na boku iného prvku na 0,1 mm (celé mm by ho posunuli z nárožia)
const vyska = (r, p) => r[0] * p[0] + r[1] * p[1] + r[2];
export function rovinaNad(plochy, p) { let naj = null; for (const f of plochy) if (vnutri(f.body, p) && (!naj || vyska(f.rov, p) > vyska(naj, p))) naj = f.rov; return naj; }
export function pokles(P, u, s, t, plochy) { const n = kolmy(u), S = plus(P, u, s), r = rovinaNad(plochy, S); if (!r) return 0;
  const d = [-1, 1].map(z => { const q = plus(S, n, z * t / 2), b = rovinaNad(plochy, q), v = b ? vyska(r, S) - vyska(b, q) : 0; return v > SKOK * t ? 0 : v; }), m = Math.max(0, ...d); return m < 1 ? 0 : m; }
// strecha pod dielom čiary stúpa len naprieč (väzník pod valbou)
export const podValbou = (P, u, s, plochy) => { const r = rovinaNad(plochy, plus(P, u, s)); return !!r && Math.abs(r[0] * u[0] + r[1] * u[1]) < 1e-6 && Math.hypot(r[0], r[1]) > 0.05 ? Math.hypot(r[0], r[1]) : 0; };
export function zlom(P, u, s, plochy) { const a = rovinaNad(plochy, plus(P, u, s - KROK)), b = rovinaNad(plochy, plus(P, u, s + KROK)); if (!a || !b) return null; const g = [a[0] - b[0], a[1] - b[1]]; return Math.hypot(...g) < 1e-6 ? null : kolmy(jednotkovy(g)); }
// smery hrebeňov (vodorovných zlomov) vo vrchole, kde nárožie končí: valba jeden, stanová strecha dva
export function hrebeneVrcholu(P, u, s, plochy) {
  const n = kolmy(u), F = d => [-1, 1].map(k => rovinaNad(plochy, plus(plus(P, u, s + d * 4 * KROK), n, k * KROK))), out = [];
  for (const a of F(-1)) for (const b of F(1)) { if (!a || !b) continue; const g = [a[0] - b[0], a[1] - b[1]]; if (Math.hypot(...g) < 1e-3) continue; const v = kolmy(jednotkovy(g)); if (Math.abs(a[0] * v[0] + a[1] * v[1]) < 1e-3 && Math.abs(vektorovy(u, v)) > 0.2 && !out.some(w => Math.abs(vektorovy(w, v)) < 0.02)) out.push(v); }
  return out;
}
export function prvyZlom(P, u, po, plochy) { const U = usekyStrechy(P, u, 0, po, plochy), s = U && U[0][1]; return U && s < po - 1 ? {s, smer: zlom(P, u, s, plochy)} : null; }

// koniec b sa skráti po bok prvého nosného väzníka alebo po bok nárožného prvku (nárožie / úžľabie strechy) – čo je na čiare skôr; šikmý styk dostane úkos rb (° v pôdoryse)
export function skrat({prvky, typy, nad, pd}, a, b, t, pred) {
  const u = jednotkovy(odcitaj(b, a)), L = dlzka(odcitaj(b, a)), K = [], daj = (s, smer, h, prvok = null) => { const sin = Math.abs(vektorovy(u, smer)); if (sin < 0.2) return; const c = s - h / 2 / sin; if (c > NAJKRATSI && c <= L + ZARADENIE) K.push({s: c, smer, prvok}); };
  if (pred === 'N' || pred === 'PN') for (const v of prvky) { if (v.typ !== 'vaznik' || v.pd !== pd || !NOSNE[pred].includes(predpona(v.tid))) continue;
    const w = jednotkovy(odcitaj(v.b, v.a)), d = vektorovy(u, w), e = odcitaj(v.a, a); if (Math.abs(d) < 0.2) continue; const s = vektorovy(e, w) / d, q = vektorovy(e, u) / d; if (q < -1e3 || q > dlzka(odcitaj(v.b, v.a)) + 1e3) continue; daj(s, w, hrubka(typy, v, t), v.id); }
  const z = nad && prvyZlom(a, u, L + t + ZARADENIE, nad.plochy); if (z && z.smer) daj(z.s, z.smer, t);
  K.sort((x, y) => x.s - y.s); const k = K.find(x => x.prvok && x.s - K[0].s < ZARADENIE) || K[0]; if (!k) return {a, b};
  const out = {a, b: plus(a, u, k.s).map(desatina)}; if (Math.abs(skalar(u, k.smer)) > 0.02) out.rb = uholSmeru(k.smer); if (k.prvok) out.nosny = k.prvok; return out;
}
// koniec k väzníka p uloženého na inom väzníku (T styk, strechy L a T): nosný, v ktorého dreve alebo najviac BLIZKO od neho koniec leží → {d (o koľko po čiare von je jeho bok, − = skrátiť), smer, id} | null
export function nosnyPriKonci(prvky, typy, p, k) {
  const NOSI = NOSNE[predpona(p.tid)] || ['V'], E = p[k], u = jednotkovy(odcitaj(E, p[k === 'b' ? 'a' : 'b'])), L = dlzka(odcitaj(p.b, p.a)); let naj = null;
  for (const v of prvky) { if (v === p || v.id === p.id || v.typ !== 'vaznik' || v.pd !== p.pd || !NOSI.includes(predpona(v.tid))) continue; const w = jednotkovy(odcitaj(v.b, v.a)), sin = vektorovy(u, w), e = odcitaj(v.a, E); if (Math.abs(sin) < 0.2) continue;
    const s = vektorovy(e, w) / sin, q = vektorovy(e, u) / sin, pol = hrubka(typy, v) / 2, d = s - pol / Math.abs(sin); if (Math.abs(s * sin) > pol + BLIZKO || q < -1 || q > dlzka(odcitaj(v.b, v.a)) + 1 || L + d < NAJKRATSI) continue; if (!naj || d < naj.d) naj = {d, smer: w, id: v.id}; }
  return naj;
}
// zmena hrúbky nosného (fn): čo pred ňou končilo presne na jeho boku, skončí na boku aj po nej
export function drzStyky(m, fn) {
  const S = m.prvky.filter(p => p.typ === 'vaznik').flatMap(p => (NOSNE[predpona(p.tid)] ? ['b'] : ['a', 'b']).map(k => [p.id, k, nosnyPriKonci(m.prvky, m.typy, p, k)]).filter(q => q[2] && Math.abs(q[2].d) <= NA_BOKU)); fn(m);
  for (const [id, k, n] of S) { const p = m.prvky.find(q => q.id === id), v = m.prvky.filter(q => q.id === n.id), z = p && v.length && nosnyPriKonci(v, m.typy, p, k); if (z && Math.abs(z.d) > 0.05) p[k] = plus(p[k], jednotkovy(odcitaj(p[k], p[k === 'b' ? 'a' : 'b'])), z.d).map(desatina); }
}
// oba konce väzníka po bok nosných → nový prvok (šikmý styk dostane úkos), alebo null, ak sa nič nemení; nosne = z ktorých prvkov
export function naNosne(prvky, typy, p, nosne = prvky) {
  const out = {...p}; let zmena = false; for (const k of ['a', 'b']) { const n = nosnyPriKonci(nosne, typy, p, k); if (!n || Math.abs(n.d) < 0.1) continue; const u = jednotkovy(odcitaj(p[k], p[k === 'b' ? 'a' : 'b'])); zmena = true;
    out[k] = plus(p[k], u, n.d).map(desatina); if (Math.abs(skalar(u, n.smer)) > 0.02) out['r' + k] = uholSmeru(n.smer); else delete out['r' + k]; }
  return zmena ? out : null;
}
const naKonci = (p, {b, rb}) => { const q = {...p, b}; delete q.rb; if (rb != null) q.rb = rb; return q; }, hrubka = (typy, p, t = 45) => hrubkaVaznika(typy.find(x => x.id === p.tid) || {t}, p) || t;
export function ukonciNa(prvky, typy, nosne) {
  return prvky.filter(p => p.typ === 'vaznik' && !nosne.includes(p)).flatMap(p => { if (predpona(p.tid) === 'V') { const r = naNosne(prvky, typy, p, nosne); return r ? [r] : []; }
    const N = nosne.filter(v => v.pd === p.pd && pretina(p, v)); if (!N.length) return [];
    const r = skrat({prvky: N, typy, nad: null, pd: p.pd}, p.a, p.b, hrubka(typy, p), predpona(p.tid)); return r.nosny && dlzka(odcitaj(r.b, p.a)) < dlzka(odcitaj(p.b, p.a)) - 1 ? [naKonci(p, r)] : []; });
}
const pretina = (p, v) => { const w = odcitaj(v.b, v.a), e = odcitaj(p.b, p.a), d = vektorovy(e, w); if (Math.abs(d) < 1) return false; const q = vektorovy(odcitaj(v.a, p.a), e) / d, s = vektorovy(odcitaj(v.a, p.a), w) / d; return q >= -1e-3 && q <= 1.001 && s > 0 && s < 1; };
const DALEKO = 3000;      // mm: tak ďaleko za koncom sa ešte hľadá nosný väzník
export function ukonceny(m, p) {
  const pred = predpona(p.tid); if (p.typ !== 'vaznik') return null; if (pred === 'V') return naNosne(m.prvky, m.typy, p); const u = jednotkovy(odcitaj(p.b, p.a)), L = dlzka(odcitaj(p.b, p.a)), t = hrubka(m.typy, p), nad = podklady(m.prvky, m.podlazia).strechaNad(p.pd, p.a, u, 0, L); if (!nad) return null;
  const N = m.prvky.filter(v => v !== p && v.typ === 'vaznik' && v.pd === p.pd && pretina({a: p.a, b: plus(p.a, u, L + DALEKO)}, v)), r = skrat({prvky: N, typy: m.typy, nad, pd: p.pd}, p.a, plus(p.a, u, L + DALEKO), t, pred); return r.nosny && dlzka(odcitaj(r.b, p.b)) > 1 ? naKonci(p, r) : null;
}
// čiara nárožného prvku nakreslená blízko nárožia (úžľabia) sa naň presne položí
export function naNarozie(plochy, a, b) {
  const u = jednotkovy(odcitaj(b, a)); let naj = null;
  for (const f of plochy) f.body.forEach((q, i) => { const A = q.slice(0, 2), B = f.body[(i + 1) % f.body.length].slice(0, 2), v = jednotkovy(odcitaj(B, A)), d = Math.abs(vektorovy(v, odcitaj(a, A))), c = skalar(u, v); if (Math.abs(q[2] - f.body[(i + 1) % f.body.length][2]) < 1 || d > BLIZKO || Math.abs(c) < 0.997) return; if (!naj || d < naj.d) naj = {A, v: c < 0 ? [-v[0], -v[1]] : v, d}; });
  if (!naj) return [a, b]; const na = q => plus(naj.A, naj.v, skalar(odcitaj(q, naj.A), naj.v)); return [na(a).map(desatina), na(b).map(desatina)];
}
