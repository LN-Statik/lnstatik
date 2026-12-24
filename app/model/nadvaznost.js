// Ako strecha nadväzuje na čiaru väzby: kde sa láme (nárožie, úžľabie, hrebeň), o koľko musí byť hrubé drevo nižšie, aby bokom nepretŕčalo, a pokiaľ siaha námetok či krokva.
//   Drevo šikmo pod rovinou alebo na nároží leží nižšie o pokles roviny na jeho boku (nárožný väzník na skutočných zákazkách má pätu nižšiu presne o toto).
// Vlastník: tento súbor (čistý výpočet); zvonka SKOK, plochaNad(plochy, bod) → plocha | null, rovinaNad(plochy, bod) → [a, b, c] | null, pokles(P, u, s, t, plochy) → mm, zlom(P, u, s, plochy) → smer hrany v pôdoryse | null,
//   prvyZlom(P, u, po, plochy, kde?, podUzlabim?) → {s, smer} | null (kde = miesto, ktorého kus strechy sa berie – podklad.js), hrebeneVrcholu(P, u, s, plochy) → [smer…], skrat({prvky, typy, nad, pd}, a, b, t, predpona) → {a, b, rb?, nosny?} (koniec na boku nosného prvku alebo nárožia; nosny = id prvku),
//   NA_BOKU, nosnyPriKonci(prvky, typy, p, 'a' | 'b') → {d, smer, id} | null, drzStyky(m, fn) (zmena hrúbky nosného neodtrhne to, čo na ňom končí), pozdlzSteny(väzník, obrys domu) → bool, naNosne(prvky, typy, p, nosne?, konce?) → prvok s koncami na bokoch nosných väzníkov | null, ukonciNa(prvky, typy, nosne) → [nové prvky] (námetky a nárožné, ktoré idú cez práve nakreslené nosné, a väzníky, ktoré v nich končia, skončia na ich boku), ukonceny({prvky, typy, podlazia}, p) → prvok | null (kam by mal siahať prvok, ktorý na nosnom nekončí), orezNaNosnom(prvky, typy, p, plochy) → {b, rb?} | null (námetok ide cez nosný – kde sa oreže), naBokuNarozia(prvky, typy, p, nad) → {a?, b?, ra?, rb?} | null (celý väzník s koncom na nároží), naNarozie(plochy, a, b) → [a, b], bokyNarozia(plochy, P, u) → [rovina, rovina] po oboch stranách hrany strechy, hranyStrechy(plochy) → [{A, B: [x, y, z] (A dolu), narozie: true | false (úžľabie)}] celé šikmé hrany medzi rovinami;
//   námetková krokva klasického krovu: poSpade(plochy, a, b, vedla?) → b, poRovine(plochy, a, b, zlom?) → {a, b, zlom}, dotiahni(plochy, a, b) → {a, b, na}.
import {odcitaj, jednotkovy, kolmy, plus, skalar, vektorovy, dlzka, vObryse} from './rovina.js';
import {usekyStrechy, podklady} from './podklad.js';
import {uholSmeru} from './ukosy.js';
import {predpona, NOSNE, POLOVICNE, PO_HRANE, hrubkaVaznika} from './druhy.js';

const EPS = 0.5, KROK = 3, NAJKRATSI = 150, ZARADENIE = 60, BLIZKO = 60, PRESAH = 1000, OD_OKRAJA = 100, STENA = 500, HREBEN = 25, ROVNO = 0.02;      // mm; STENA = najhrubšia obvodová stena, HREBEN = tak ďaleko od osi sa zisťuje, či je väzník pod hrebeňom, ROVNO = sklon, ktorý je ešte rovný
export const NA_BOKU = 2;      // mm: tak presne musí koniec ležať na boku iného väzníka, aby bol na ňom uložený
const ODKLON = Math.sin(30 * Math.PI / 180);      // väzník odklonený od vrstevnice strechy najviac o 30° je ešte pod valbou: krokvy idú cez neho naprieč, nie pozdĺž (skutočné domy majú valbu odklonenú o 1,3° aj o 11,3°)
export const SKOK = 2;      // zvislý skok strechy (štít nad polvalbou) vyšší ako 2 × hrúbka dreva nie je pokles do boku, ale iná strecha
const vnutri = (B, p) => B.every((a, i) => { const b = B[(i + 1) % B.length], e = odcitaj(b, a); return vektorovy(e, odcitaj(p, a)) / (dlzka(e) || 1) >= -EPS; });      // plochy strechy sú vypuklé, proti smeru hodín
const desatina = v => Math.round(v * 10) / 10 + 0;      // koniec na boku iného prvku na 0,1 mm (celé mm by ho posunuli z nárožia)
const vyska = (r, p) => r[0] * p[0] + r[1] * p[1] + r[2];
export function plochaNad(plochy, p) { let naj = null; for (const f of plochy) if (vnutri(f.body, p) && (!naj || vyska(f.rov, p) > vyska(naj.rov, p))) naj = f; return naj; }      // kde je ich viac nad sebou, najvyššia
export const rovinaNad = (plochy, p) => { const f = plochaNad(plochy, p); return f && f.rov; };
// strecha ide od bodu S (výška zS) smerom v do vzdialenosti d (výška zd) bez zvislého schodu
const bezSchodu = (S, v, d, zS, zd, plochy) => { const U = usekyStrechy(S, v, 0, d, plochy, 0), x = U && U[U.length - 1]; return !!U && Math.abs(U[0][3] - zS) < 2 && Math.abs(x[2] * d + x[3] - zd) < 2; };
export function pokles(P, u, s, t, plochy) { const n = kolmy(u), S = plus(P, u, s), r = rovinaNad(plochy, S); if (!r) return 0; const z = vyska(r, S);
  return Math.max(0, ...[-1, 1].map(zn => { const v = [n[0] * zn, n[1] * zn], q = plus(S, v, t / 2), b = rovinaNad(plochy, q), p = b ? z - vyska(b, q) : 0; return p >= 1 && bezSchodu(S, v, t / 2, z, z - p, plochy) ? p : 0; })); }      // za zvislým skokom (štít nad polvalbou) je iná strecha, nie pokles
export const bokyNarozia = (plochy, P, u) => [1, -1].map(z => rovinaNad(plochy, plus(P, kolmy(u), z * 20))).filter(Boolean);
// strecha pod dielom čiary stúpa len naprieč (väzník pod valbou); na dome, ktorý nie je presne pravouhlý, aj o kúsok pozdĺž – pás ide s ňou (24. 12. skutočný dom so stenami odklonenými o 1,3°: krokvy išli cez väzníky)
//   nie však na hrebeni: tam strecha klesá na obe strany a krokvy cez väzník nejdú (24. 12. skutočné prístrešky: väzník pod hrebeňom má pás v plnej výške)
export const podValbou = (P, u, s, plochy) => { const S = plus(P, u, s), r = rovinaNad(plochy, S), k = r ? Math.hypot(r[0], r[1]) : 0; return k > 0.05 && Math.abs(r[0] * u[0] + r[1] * u[1]) < k * ODKLON && [-HREBEN, HREBEN].some(d => { const q = plus(S, kolmy(u), d), v = rovinaNad(plochy, q); return v && vyska(v, q) > vyska(r, S) + EPS; }) ? k : 0; };
export function zlom(P, u, s, plochy) { const a = rovinaNad(plochy, plus(P, u, s - KROK)), b = rovinaNad(plochy, plus(P, u, s + KROK)); if (!a || !b) return null; const g = [a[0] - b[0], a[1] - b[1]]; return Math.hypot(...g) < 1e-6 ? null : kolmy(jednotkovy(g)); }
// smery hrebeňov (vodorovných zlomov) vo vrchole, kde nárožie končí: valba jeden, stanová strecha dva
export function hrebeneVrcholu(P, u, s, plochy) {
  const n = kolmy(u), F = d => [-1, 1].map(k => rovinaNad(plochy, plus(plus(P, u, s + d * 4 * KROK), n, k * KROK))), out = [];
  for (const a of F(-1)) for (const b of F(1)) { if (!a || !b) continue; const g = [a[0] - b[0], a[1] - b[1]]; if (Math.hypot(...g) < 1e-3) continue; const v = kolmy(jednotkovy(g)); if (Math.abs(a[0] * v[0] + a[1] * v[1]) < 1e-3 && Math.abs(vektorovy(u, v)) > 0.2 && !out.some(w => Math.abs(vektorovy(w, v)) < 0.02)) out.push(v); }
  return out;
}
// miesta na čiare, kde sa strecha láme alebo končí; podUzlabim = zlom, za ktorým stúpa strmšie, sa preskočí (námetok pod úžľabím pokračuje po nosný väzník)
//   rovný kúsok pred úžľabím nezastaví nič: krokva sa často kreslí už od väzníka za ním a patrí rovine, po ktorej stúpa
const zlomy = (P, u, po, plochy, kde = null, podUzlabim = false) => { const U = usekyStrechy(P, u, 0, po, plochy, kde) || []; return U.filter((x, i) => x[1] < po - 1 && !((podUzlabim || Math.abs(x[2]) < ROVNO) && U[i + 1] && U[i + 1][2] > x[2])).map(([, s]) => ({s, smer: zlom(P, u, s, plochy)})); };
export const prvyZlom = (...co) => zlomy(...co)[0] || null;

// ako sa zreže nárožná krokva vo vrchole valby: v rovine hrebeňa, na stanovej streche rovno – obe strany súmerne
const vrcholNarozia = (P, u, s, plochy) => { const X = hrebeneVrcholu(P, u, s, plochy); return X.length === 1 ? X[0] : X.length ? kolmy(u) : null; };
// koniec b sa skráti po bok prvého nosného väzníka alebo po bok nárožného prvku (nárožie / úžľabie strechy) – čo je na čiare skôr; šikmý styk dostane úkos rb (° v pôdoryse)
export function skrat({prvky, typy, nad, pd}, a, b, t, pred) {
  const u = jednotkovy(odcitaj(b, a)), L = dlzka(odcitaj(b, a)), K = [], daj = (s, smer, h, prvok = null) => { const sin = Math.abs(vektorovy(u, smer)); if (sin < 0.2) return; const c = s - h / 2 / sin; if (c > NAJKRATSI && c <= L + ZARADENIE) K.push({s: c, smer, prvok}); };
  if (POLOVICNE.has(pred)) for (const v of prvky) { if (v.typ !== 'vaznik' || v.pd !== pd || !NOSNE[pred].includes(predpona(v.tid))) continue;
    const w = jednotkovy(odcitaj(v.b, v.a)), d = vektorovy(u, w), e = odcitaj(v.a, a); if (Math.abs(d) < 0.2) continue; const s = vektorovy(e, w) / d, q = vektorovy(e, u) / d, za = Math.max(-q, q - dlzka(odcitaj(v.b, v.a))); if (za > PRESAH || za > Math.min(BLIZKO, t / 2 / Math.abs(d) - NA_BOKU) && nad && nad.r && vObryse(nad.r.body, plus(q < 0 ? v.a : v.b, w, q < 0 ? -BLIZKO : BLIZKO))) continue; daj(s, w, hrubka(typy, v, t), v.id); }      // za koncom väzníka je jeho drevo len v presahu strechy; vnútri domu sa väzník naozaj končí – aj ten, ktorý sa končí na boku tohto námetku a leží na ňom
  if (nad) for (const z of zlomy(a, u, L + t + ZARADENIE, nad.plochy, null, POLOVICNE.has(pred))) if (z.smer) daj(z.s, PO_HRANE.has(pred) ? vrcholNarozia(a, u, z.s, nad.plochy) || z.smer : z.smer, t);
  K.sort((x, y) => x.s - y.s); const k = K.find(x => x.prvok && x.s - K[0].s < ZARADENIE) || K[0]; if (!k) return {a, b};
  const out = {a, b: plus(a, u, k.s).map(desatina)}; if (Math.abs(skalar(u, k.smer)) > 0.02) out.rb = uholSmeru(k.smer); if (k.prvok) out.nosny = k.prvok; return out;
}
// koniec k väzníka p uloženého na inom väzníku alebo na námetku (T styk, strechy L a T; pri kúte dvoch krídel končia väzníky aj na námetku, ktorý ide k nárožnému): nosný, v ktorého dreve alebo najviac BLIZKO od neho koniec leží → {d (o koľko po čiare von je jeho bok, − = skrátiť), smer, id} | null
export function nosnyPriKonci(prvky, typy, p, k) {
  const NOSI = NOSNE[predpona(p.tid)] || ['V', 'N'], E = p[k], u = jednotkovy(odcitaj(E, p[k === 'b' ? 'a' : 'b'])), L = dlzka(odcitaj(p.b, p.a)); let naj = null;
  for (const v of prvky) { if (v === p || v.id === p.id || v.typ !== 'vaznik' || v.pd !== p.pd || !NOSI.includes(predpona(v.tid))) continue; const w = jednotkovy(odcitaj(v.b, v.a)), sin = vektorovy(u, w), e = odcitaj(v.a, E); if (Math.abs(sin) < 0.2) continue;
    const s = vektorovy(e, w) / sin, q = vektorovy(e, u) / sin, pol = hrubka(typy, v) / 2, d = s - pol / Math.abs(sin); if (Math.abs(s * sin) > pol + BLIZKO || q < -1 || q > dlzka(odcitaj(v.b, v.a)) + 1 || L + d < NAJKRATSI) continue; if (!naj || d < naj.d) naj = {d, smer: w, id: v.id}; }
  return naj;
}
// väzník v leží pozdĺž obvodovej steny (nad stĺpmi prístrešku je z neho prievlak): námetky a nárožné idú ponad neho až po odkvap, nekončia na ňom
export const pozdlzSteny = (v, B) => { const w = jednotkovy(odcitaj(v.b, v.a)); return B.some((A, i) => { const e = odcitaj(B[(i + 1) % B.length], A), s = [v.a, v.b].map(q => skalar(odcitaj(q, A), w)), t = [0, skalar(e, w)], d = vektorovy(jednotkovy(e), odcitaj(v.a, A)); return Math.abs(vektorovy(jednotkovy(e), w)) < 0.05 && d > -BLIZKO && d < STENA && Math.min(Math.max(...s), Math.max(...t)) - Math.max(Math.min(...s), Math.min(...t)) > BLIZKO; }); };
// zmena hrúbky nosného (fn): čo pred ňou končilo presne na jeho boku, skončí na boku aj po nej
export function drzStyky(m, fn) {
  const S = m.prvky.filter(p => p.typ === 'vaznik').flatMap(p => ['a', 'b'].map(k => [p.id, k, nosnyPriKonci(m.prvky, m.typy, p, k)]).filter(q => q[2] && Math.abs(q[2].d) <= NA_BOKU)); fn(m);
  for (const [id, k, n] of S) { const p = m.prvky.find(q => q.id === id), v = m.prvky.filter(q => q.id === n.id), z = p && v.length && nosnyPriKonci(v, m.typy, p, k); if (z && Math.abs(z.d) > 0.05) p[k] = plus(p[k], jednotkovy(odcitaj(p[k], p[k === 'b' ? 'a' : 'b'])), z.d).map(desatina); }
}
// oba konce väzníka po bok nosných → nový prvok (šikmý styk dostane úkos), alebo null, ak sa nič nemení; nosne = z ktorých prvkov
export function naNosne(prvky, typy, p, nosne = prvky, konce = ['a', 'b']) {
  const out = {...p}; let zmena = false; for (const k of konce) { const n = nosnyPriKonci(nosne, typy, p, k); if (!n || Math.abs(n.d) < 0.1) continue; const u = jednotkovy(odcitaj(p[k], p[k === 'b' ? 'a' : 'b'])); zmena = true;
    out[k] = plus(p[k], u, n.d).map(desatina); if (Math.abs(skalar(u, n.smer)) > 0.02) out['r' + k] = uholSmeru(n.smer); else delete out['r' + k]; }
  return zmena ? out : null;
}
const naKonci = (p, {b, rb}) => { const q = {...p, b}; delete q.rb; if (rb != null) q.rb = rb; return q; }, hrubka = (typy, p, t = 45) => hrubkaVaznika(typy.find(x => x.id === p.tid) || {t}, p) || t;
// celý väzník, ktorého koniec leží vnútri strechy na nároží: skončí na boku nárožného prvku (bez neho pol svojej hrúbky od nárožia), šikmo podľa neho → {a?, b?, ra?, rb?} | null (24. 12. skutočný dom: osem väzníkov trčalo do nárožnej krokvy)
export function naBokuNarozia(prvky, typy, p, nad) {
  const out = {}, B = nad.r.body, vnutri = E => vObryse(B, E) && B.every((A, i) => { const e = odcitaj(B[(i + 1) % B.length], A); return Math.abs(vektorovy(e, odcitaj(E, A))) / (dlzka(e) || 1) > OD_OKRAJA; }), H = [p.a, p.b].some(vnutri) ? hranyStrechy(nad.plochy).filter(h => h.narozie) : [];
  for (const k of ['a', 'b']) { const E = p[k], u = jednotkovy(odcitaj(E, p[k === 'b' ? 'a' : 'b'])); if (!vnutri(E)) continue;
    for (const {A, B: C, u: w} of H) { const sin = vektorovy(u, w), e = odcitaj(A, E); if (Math.abs(sin) < 0.2) continue; const s = vektorovy(e, w) / sin, q = vektorovy(e, u) / sin, X = plus(E, u, s); if (Math.abs(s) > BLIZKO + hrubka(typy, p) / 2 || q < 0 || q > dlzka(odcitaj(C, A))) continue;
      const n = prvky.find(v => v.id !== p.id && v.pd === p.pd && v.tid && ['PN', 'NK'].includes(predpona(v.tid)) && Math.abs(vektorovy(w, odcitaj(v.a, X))) < BLIZKO && Math.abs(vektorovy(w, jednotkovy(odcitaj(v.b, v.a)))) < 0.02 && skalar(odcitaj(X, v.a), odcitaj(X, v.b)) < 0), t = n ? n.typ === 'vaznik' ? hrubka(typy, n) : (typy.find(x => x.id === n.tid) || {}).ks || hrubka(typy, p) : hrubka(typy, p); out[k] = plus(E, u, s - t / 2 / Math.abs(sin)).map(desatina); out['r' + k] = uholSmeru(w); } }
  return Object.keys(out).length ? out : null;
}
export function ukonciNa(prvky, typy, nosne) {
  return prvky.filter(p => p.typ === 'vaznik' && !nosne.includes(p)).flatMap(p => { if (predpona(p.tid) === 'V') { const r = naNosne(prvky, typy, p, nosne); return r ? [r] : []; }
    const N = nosne.filter(v => v.pd === p.pd && pretina(p, v)); if (!N.length) return [];
    const r = skrat({prvky: N, typy, nad: null, pd: p.pd}, p.a, p.b, hrubka(typy, p), predpona(p.tid)); return r.nosny && dlzka(odcitaj(r.b, p.a)) < dlzka(odcitaj(p.b, p.a)) - 1 ? [naKonci(p, r)] : []; });
}
// námetok a nárožný, ktorého čiara ide cez nosný väzník (námetok aj cez nárožie strechy): kde sa celý oreže → {b, rb?} | null (nič mu nestojí v ceste)
//   (24. 12. používateľ: „ak námetok sa stretne takto pod uhlom s väzníkom alebo s nárožákom, tak sa má vždy orezať k nemu.. nemôže rezivo takto trčať do reziva“)
export function orezNaNosnom(prvky, typy, p, plochy) {
  const pred = predpona(p.tid), u = jednotkovy(odcitaj(p.b, p.a)), t = hrubka(typy, p), dalej = {a: p.a, b: plus(p.b, u, BLIZKO)}, N = prvky.filter(v => v !== p && v.id !== p.id && v.typ === 'vaznik' && v.pd === p.pd && NOSNE[pred].includes(predpona(v.tid)) && pretina(dalej, v));
  const {b, rb} = skrat({prvky: N, typy, nad: pred === 'N' ? {plochy} : null, pd: p.pd}, p.a, p.b, t, pred); return skalar(u, odcitaj(p.b, b)) > NA_BOKU ? {b, ...(rb == null ? {} : {rb})} : null;
}
const pretina = (p, v) => { const w = odcitaj(v.b, v.a), e = odcitaj(p.b, p.a), d = vektorovy(e, w); if (Math.abs(d) < 1) return false; const q = vektorovy(odcitaj(v.a, p.a), e) / d, s = vektorovy(odcitaj(v.a, p.a), w) / d; return q >= -1e-3 && q <= 1.001 && s > 0 && s < 1; };
const DALEKO = 3000;      // mm: tak ďaleko za koncom sa ešte hľadá nosný väzník
export function ukonceny(m, p) {
  const pred = predpona(p.tid); if (p.typ !== 'vaznik') return null; if (pred === 'V') return naNosne(m.prvky, m.typy, p); const u = jednotkovy(odcitaj(p.b, p.a)), L = dlzka(odcitaj(p.b, p.a)), t = hrubka(m.typy, p), nad = podklady(m.prvky, m.podlazia).strechaNad(p.pd, p.a, u, 0, L); if (!nad) return null;
  const N = m.prvky.filter(v => v !== p && v.typ === 'vaznik' && v.pd === p.pd && pretina({a: p.a, b: plus(p.a, u, L + DALEKO)}, v)), r = skrat({prvky: N, typy: m.typy, nad, pd: p.pd}, p.a, plus(p.a, u, L + DALEKO), t, pred); return r.nosny && dlzka(odcitaj(r.b, p.b)) > 1 ? naKonci(p, r) : null;
}
// nárožia a úžľabia vcelku: plochy strechy sú kúsky, jedna hrana môže byť na viac dielov a kúsok môže mať na jednej hrane nárožie aj obyčajný styk (nad polvalbou)
export function hranyStrechy(plochy) {
  const D = [], body = plochy.flatMap(f => f.body), diely = (A, B) => { const e = odcitaj(B, A), L = dlzka(e); return [0, 1, ...body.filter(q => Math.abs(vektorovy(e, odcitaj(q, A))) / L < 1).map(q => skalar(e, odcitaj(q, A)) / L / L).filter(t => t > 1 / L && t < 1 - 1 / L)].sort((x, y) => x - y).map(t => A.map((v, i) => v + (B[i] - v) * t)); };
  const pridaj = (A, B) => { if (dlzka(odcitaj(B, A)) < 1) return; const S = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], u = jednotkovy(odcitaj(B, A)), [r, q] = bokyNarozia(plochy, S, u); if (!r || !q || Math.hypot(r[0] - q[0], r[1] - q[1]) < 1e-6 || Math.abs(vyska(r, S) - vyska(q, S)) > 1) return;      // nad polvalbou je štít – roviny sa tam nestretnú
    const n = kolmy(u), z = [1, -1].map(zn => vyska(zn > 0 ? r : q, plus(S, n, zn * 20))); D.push({A, B, u, narozie: z[0] + z[1] < 2 * vyska(r, S)}); };
  for (const f of plochy) f.body.forEach((P, i) => { const Q = f.body[(i + 1) % f.body.length]; if (Math.abs(P[2] - Q[2]) < 1 || dlzka(odcitaj(Q, P)) < 1) return; const U = P[2] < Q[2] ? diely(P, Q) : diely(Q, P); for (let j = 1; j < U.length; j++) pridaj(U[j - 1], U[j]); });
  const out = []; for (const h of D.sort((x, y) => x.A[2] - y.A[2])) { const o = out.find(x => x.narozie === h.narozie && skalar(x.u, h.u) > 0.99999 && Math.abs(vektorovy(x.u, odcitaj(h.A, x.A))) < 2 && h.A[2] < x.B[2] + 2); if (!o) out.push(h); else if (h.B[2] > o.B[2]) o.B = h.B; }
  return out;
}
// čiara nárožného prvku nakreslená blízko nárožia (úžľabia) sa naň presne položí
export function naNarozie(plochy, a, b) {
  const u = jednotkovy(odcitaj(b, a)); let naj = null;
  for (const f of plochy) f.body.forEach((q, i) => { const A = q.slice(0, 2), B = f.body[(i + 1) % f.body.length].slice(0, 2), v = jednotkovy(odcitaj(B, A)), d = Math.abs(vektorovy(v, odcitaj(a, A))), c = skalar(u, v); if (Math.abs(q[2] - f.body[(i + 1) % f.body.length][2]) < 1 || d > BLIZKO || Math.abs(c) < 0.997) return; if (!naj || d < naj.d) naj = {A, v: c < 0 ? [-v[0], -v[1]] : v, d}; });
  if (!naj) return [a, b]; const na = q => plus(naj.A, naj.v, skalar(odcitaj(q, naj.A), naj.v)); return [na(a).map(desatina), na(b).map(desatina)];
}

// ── námetková krokva klasického krovu
const SPAD = 0.1, KRAJ = 20, ZA_KLIKOM = 300, DOTIAHNI = 1500, JE_NA = 5;      // sin odchýlky od spádu (asi 6°); mm: ako ďaleko od konca sa berie rovina, o koľko môže klik minúť zlom, do akej vzdialenosti sa koniec dotiahne, kedy na zlome leží
// čiara nakreslená takmer po spáde ide presne po ňom (klik na šikmé nárožie by inak skrivil celý rad) → nový koniec b; vedla = najviac toľko mm smie koniec minúť spád (inak uhol SPAD)
export function poSpade(plochy, a, b, vedla = Infinity) { const u = jednotkovy(odcitaj(b, a)), L = dlzka(odcitaj(b, a)); for (const [X, zn] of [[a, 1], [b, -1]]) { const r = rovinaNad(plochy, plus(X, u, zn * KRAJ)), k = r ? r[0] * u[0] + r[1] * u[1] : 0; if (Math.abs(k) < 0.01) continue; const g = jednotkovy([r[0] * Math.sign(k), r[1] * Math.sign(k)]); return Math.abs(vektorovy(u, g)) < SPAD && Math.abs(vektorovy(u, g)) * L <= vedla ? plus(a, g, L * skalar(u, g)).map(Math.round) : b; } return b; }
// krokva ide po rovine strechy, na ktorej leží jej koniec pri odkvape alebo v hrebeni: hore po nárožie či hrebeň, dolu po úžľabie. Na bok nárožnej ju oreže tvar (konceKrokiev.js) – aj keď sa nárožná nakreslí neskôr
//   prvá v rade určí, ktoré konce idú po zlom strechy (zlom = [a, b]); ostatné v rade ho nájdu samy, preto majú každá svoju dĺžku → {a, b, zlom}
export function poRovine(plochy, a, b, zlom = null) {
  const u = jednotkovy(odcitaj(b, a)), u1 = [-u[0], -u[1]]; for (const [X, von] of [[a, u], [b, u1]]) { const P = plus(X, von, KRAJ), r = rovinaNad(plochy, P), k = r ? r[0] * u[0] + r[1] * u[1] : 0; if (Math.abs(k) < 0.01) continue; if (k < 0) return poRovine(plochy, b, a, zlom);
    const kon = (K, smer, i) => { const d = skalar(odcitaj(K, P), smer), z = prvyZlom(P, smer, zlom && zlom[i] ? 1e5 : d + ZA_KLIKOM, plochy, 0); return z && (z.smer && (!zlom || zlom[i] || z.s < d) || z.s < d) ? [plus(P, smer, z.s).map(desatina), !!z.smer] : [K, false]; }, [A, za] = kon(a, u1, 0), [B, zb] = kon(b, u, 1); return {a: A, b: B, zlom: [za, zb]}; }
  return {a, b};
}
// konce hotovej krokvy na najbližšom nároží, hrebeni alebo úžľabí jej roviny (po posune alebo zmene rozostupu) → {a, b, na: [a, b] (koniec na zlome leží)}
export function dotiahni(plochy, a, b) {
  const S = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], u = jednotkovy(odcitaj(b, a)), [A, B] = [[a, -1], [b, 1]].map(([K, zn]) => { const v = [u[0] * zn, u[1] * zn], d = dlzka(odcitaj(K, S)), z = prvyZlom(S, v, d + DOTIAHNI, plochy, 0); return z && z.smer && Math.abs(z.s - d) < DOTIAHNI ? {P: plus(S, v, z.s).map(desatina), na: Math.abs(z.s - d) < JE_NA} : {P: K, na: false}; }); return {a: A.P, b: B.P, na: [A.na, B.na]};
}
