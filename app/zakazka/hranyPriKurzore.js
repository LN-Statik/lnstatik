// Chytanie na všetko, čo je na ploche vidno (24. 12. používateľ: „neviem sa chytiť teraz ani hrán ničoho.. toto nie len tu.. všade, kde sa to dá využiť, to chcem mať“): rohy, stredy a hrany kusov pri kurzore a miesta, kde sa dva kusy krížia.
//   Pôdorys: obrys kusa zhora; kríženie = priesečník obrysov dvoch kusov alebo obrysu s viditeľnou čiarou (odkvap, líc domu). 3D: skutočné hrany telies; kríženie = kde hrana jedného narazí na stenu druhého. Čo je v 3D za iným kusom, sa nechytá (priesvitné steny a strecha nič nezakrývajú).
//   Počítajú sa len kusy pri kurzore, preto na veľkosti modelu nezáleží. Základné body (osi, rohy domu, hrany strechy…) dáva prichytenie.js a prichytenieKrovu.js.
// Vlastník: tento súbor (čistý výpočet); zvonka kusyNaPloche({dreva, telesa, murivo, prvky} (telesá modelu z model3d.js), {viditelny(prvok, druh), zPod(id podlažia) → mm, v2d}) → [{p, D | B, z0, z1, stena?, priesvitny?}…] (všetko, čo má na ploche hrany, aj okná a dvere), hranyPriKurzore(kusy [{D | B, z0, z1, stena?, priesvitny?}…] (hranyKusov.js), {f (bod v mm → [px, px, hĺbka]), oko ([x, y, z] v mm | null = pôdorys), px (dosah), por (poradie medzi cieľmi, 0 = ako ostatné), ciary: [[P, Q]…] (viditeľné čiary, s ktorými sa hľadá kríženie)}, mx, my) → {body: [[x, y, z, druh, por, true]…], hrany: [[A, B, z, true, por, , true]…]} (rovnaké ako v prichytenie.js; posledné true = len vidno – nenakriví, čo ide rovno).
import {obal, zhora, vPriestore} from '../model/hranyKusov.js';
import {poleOtvoru} from '../model/znackaOtvoru.js';
import {druhTelesa} from '../model/murivo.js';

const NAJVIAC = 40, VIDITELNYCH = 6, TOL = 1, VEDLA = 0.02;      // hrán pri kurzore; v 3D stačí toľko najbližších, ktoré vidno; mm: dotyk; sin uhla, pri ktorom sú hrany ešte rovnobežné (nekrížia sa)
const minus = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], krat = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], kriz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], na = (A, B, t) => [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t];

// ako hlboko je bod q v mnohouholníku T (mm k najbližšej hrane; mimo neho záporné)
function hlbka(T, q) {
  let dnu = false, naj = Infinity; for (let i = 0, j = T.length - 1; i < T.length; j = i++) { const a = T[i], b = T[j], x = b[0] - a[0], y = b[1] - a[1], L2 = x * x + y * y, t = L2 ? Math.max(0, Math.min(1, ((q[0] - a[0]) * x + (q[1] - a[1]) * y) / L2)) : 0; naj = Math.min(naj, Math.hypot(q[0] - a[0] - x * t, q[1] - a[1] - y * t)); if (a[1] > q[1] !== b[1] > q[1] && q[0] < a[0] + (q[1] - a[1]) * x / y) dnu = !dnu; } return dnu ? naj : -naj;
}
// kde úsečka A→B pretne rovinnú stenu {V, T} aspoň vola mm od jej okraja → [t, bod] | null
function pretne(A, B, {V, T}, vola) {
  const e1 = minus(V[1], V[0]), e2 = minus(V[V.length - 1], V[0]), n = kriz(e1, e2), nn = krat(n, n), d = minus(B, A), k = krat(n, d); if (nn < 1e-6 || Math.abs(k) < 1e-9 * Math.sqrt(nn) * Math.hypot(...d)) return null;
  const t = krat(n, minus(V[0], A)) / k; if (!(t > -1e-9 && t < 1 + 1e-9)) return null; const X = na(A, B, t), w = minus(X, V[0]), a = krat(kriz(w, e2), n) / nn, b = krat(kriz(e1, w), n) / nn, t1 = T[1], t2 = T[T.length - 1];      // súradnice bodu v rovine steny z troch jej rohov
  return hlbka(T, [T[0][0] + a * (t1[0] - T[0][0]) + b * (t2[0] - T[0][0]), T[0][1] + a * (t1[1] - T[0][1]) + b * (t2[1] - T[0][1])]) >= vola ? [t, X] : null;
}
// prechádza úsečka A→B obalom kusa (zväčšeným o TOL)?
function cezObal(A, B, o) { let t0 = 0, t1 = 1; for (let i = 0; i < 3; i++) { const d = B[i] - A[i], lo = o[i] - TOL - A[i], hi = o[i + 3] + TOL - A[i]; if (Math.abs(d) < 1e-9) { if (lo > 0 || hi < 0) return false; continue; } t0 = Math.max(t0, Math.min(lo / d, hi / d)); t1 = Math.min(t1, Math.max(lo / d, hi / d)); if (t0 > t1) return false; } return true; }
// kríženie dvoch hrán v pôdoryse (dotyk koncom platí)
function kriziaSa([A, B], [C, D]) {
  const e = [B[0] - A[0], B[1] - A[1]], f = [D[0] - C[0], D[1] - C[1]], d = e[0] * f[1] - e[1] * f[0], le = Math.hypot(...e), lf = Math.hypot(...f); if (Math.abs(d) < VEDLA * le * lf) return null;
  const g = [C[0] - A[0], C[1] - A[1]], t = (g[0] * f[1] - g[1] * f[0]) / d, s = (g[0] * e[1] - g[1] * e[0]) / d; return t * le > -TOL && t * le < le + TOL && s * lf > -TOL && s * lf < lf + TOL ? na(A, B, t) : null;
}

const ZAKLAD = new Set(['zaklad', 'dt']), PRIESVITNE = new Set(['stena', 'sdoska']);      // veniec a preklady sú v pôdoryse len naznačené (čiarkovane)
export function kusyNaPloche({dreva, telesa, murivo, prvky}, {viditelny, zPod, v2d}) {
  const hranol = (p, druh, {B, z0, z1}) => ({p, B, z0, z1, ...(PRIESVITNE.has(druh) ? {priesvitny: true} : {})});
  return [...dreva.filter(x => x.dreva && x.dreva.length && viditelny(x.p, x.p.typ === 'stena' ? 'dstena' : x.p.typ)).map(x => ({p: x.p, D: x.dreva, stena: x.p.typ === 'stena'})), ...telesa.filter(k => viditelny(k.w, k.druh)).flatMap(k => [k, ...(v2d ? [] : (k.casti || []).filter(q => q.pata))].map(q => hranol(k.w, k.druh, q))),
    ...murivo.filter(k => (!v2d || ZAKLAD.has(k.druh)) && viditelny(k.w, druhTelesa(k))).map(k => hranol(k.w, k.druh, k)),
    ...prvky.filter(w => w.typ === 'stena' && w.otvory && viditelny(w, 'otvor')).flatMap(w => w.otvory.map(o => ({p: w, B: poleOtvoru(w, o), z0: zPod(w.pd) + o.p, z1: zPod(w.pd) + o.p + o.h, priesvitny: true})))];
}

export function hranyPriKurzore(kusy, {f, oko = null, px, por = 0, ciary = []}, mx, my) {
  const naObr = q => f(q[0], q[1], q[2] || 0), kKurzoru = q => { const [x, y, w] = naObr(q); return w > 0 ? Math.hypot(x - mx, y - my) : Infinity; };
  const pri = k => { const [a, b, c, d, e, g] = obal(k); let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity; for (let i = 0; i < 8; i++) { const [x, y, w] = f(i & 1 ? d : a, i & 2 ? e : b, i & 4 ? g : c); if (!(w > 0)) return false; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; } return mx > x0 - px && mx < x1 + px && my > y0 - px && my < y1 + px; };
  // hrana pri kurzore: vzdialenosť v px, miesto na nej najbližšie ku kurzoru a kúsok hrany, ktorý je na dosah; v perspektíve je stred čiary na obrazovke inde ako v skutočnosti
  const priKurzore = ([A, B]) => { const a = naObr(A), b = naObr(B); if (!(a[2] > 0 && b[2] > 0)) return null; const x = b[0] - a[0], y = b[1] - a[1], L2 = x * x + y * y, t = L2 ? Math.max(0, Math.min(1, ((mx - a[0]) * x + (my - a[1]) * y) / L2)) : 0, d = Math.hypot(a[0] + x * t - mx, a[1] + y * t - my); if (d >= px) return null;
    const miesto = q => { const s = Math.max(0, Math.min(1, q)); return na(A, B, L2 ? s / b[2] / ((1 - s) / a[2] + s / b[2]) : 0); }, o = L2 ? 2 * px / Math.sqrt(L2) : 1; return {A, B, d, X: miesto(t), od: miesto(t - o), po: miesto(t + o)}; };
  const K = kusy.filter(pri), H = K.flatMap(k => (oko ? vPriestore(k) : zhora(k)).hrany.map(priKurzore).filter(Boolean).map(h => ({...h, k}))).sort((p, q) => p.d - q.d).slice(0, NAJVIAC), body = [];
  const bod = (q, druh) => { const d = kKurzoru(q); if (d < px) body.push({d, b: [q[0], q[1], q[2], druh, por, true]}); }, hrana = h => [h.A, h.B, h.A[2], true, por, undefined, true];
  if (!oko) {
    for (const k of K) { const Z = zhora(k); Z.rohy.forEach(q => bod(q, 'koncove')); Z.stredy.forEach(q => bod(q, 'stredy')); }
    const C = ciary.map(priKurzore).filter(Boolean); H.forEach((h, i) => { for (const g of [...H.slice(i + 1).filter(g => g.k !== h.k), ...C]) { const X = kriziaSa([h.A, h.B], [g.A, g.B]); if (X) bod(X, 'priesecnik'); } });
    return {body: body.map(q => q.b), hrany: H.map(hrana)};
  }
  for (const h of H) { bod(h.A, 'koncove'); bod(h.B, 'koncove'); bod(na(h.A, h.B, 0.5), 'stredy'); for (const k of K) if (k !== h.k && cezObal(h.od, h.po, obal(k))) for (const s of vPriestore(k).steny) { const r = pretne(h.od, h.po, s, -TOL); if (r) bod(r[1], 'priesecnik'); } }
  // zakryté = na polpriamke od oka stojí skôr stena iného kusa alebo toho istého z druhej strany; steny, na ktorých bod leží, ho nezakrývajú
  const plne = K.filter(k => !k.priesvitny), vidno = X => { const l = Math.hypot(...minus(X, oko)); return !plne.some(k => cezObal(oko, X, obal(k)) && vPriestore(k).steny.some(s => { const r = pretne(oko, X, s, TOL); return r && (1 - r[0]) * l > TOL; })); };
  const viditelne = (L, kde, co) => { const out = []; for (const q of L) { if (out.length >= VIDITELNYCH) break; if (vidno(kde(q))) out.push(co(q)); } return out; };
  return {body: viditelne(body.sort((p, q) => p.d - q.d), q => q.b, q => q.b), hrany: viditelne(H, h => h.X, hrana)};
}
