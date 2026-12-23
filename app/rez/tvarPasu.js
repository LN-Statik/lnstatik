// Tvar celého pásu jedným klikom (22. 12. používateľ: „spodný pás zvykne vyzerať aj takto… aby to išlo ľahko urobiť“, „niekedy treba spraviť oblúkový spodný pás alebo aj horný“).
//   Dolný leží na stenách a dvíha sa až medzi nimi: rovný · do špica · s vodorovnou časťou v strede · oblúk. Horný: podľa strechy · oblúk pod ňou (nikdy nad strešnú rovinu).
//   Zapisuje sa ako obyčajné lomy typu (dl, hl), takže body sa dajú ďalej ťahať; iný tvar = null (žiadna voľba nesvieti). Oblúk = kruhový, z rovných kusov s lomami na oblúku.
// Vlastník: tento súbor; zvonka TVARY[pás], tvarPasu(x, pás) → {tvar, zdvih, sirka, kusy} | null (nedá sa – jedna podpera alebo pás so schodom po stenách), nastavTvarPasu(m, x, pás, {tvar, zdvih?, sirka?, kusy?}).
import {vyskaV} from '../model/pasy.js';
import {typVModeli, fZ, vyplnZlomov} from './druhy.js';

export const TVARY = {dp: [['rovny', 'Rovný'], ['spic', 'Špic'], ['rovina', 'Rovina'], ['obluk', 'Oblúk']], hp: [['rovny', 'Podľa strechy'], ['obluk', 'Oblúk']]};
const TOL = 2, KUSY = 8, MAX_KUSOV = 24, na = (v, k) => Math.max(k, Math.round(v / k) * k), LOMY = {dp: 'dl', hp: 'hl'}, parne = n => Math.max(2, Math.min(MAX_KUSOV, 2 * Math.round(n / 2)));
// kruhový oblúk nad tetivou dĺžky 2c, zdvih h: výška v mieste u od stredu
const obluk = (c, h) => { const R = (c * c + h * h) / (2 * h); return u => Math.sqrt(Math.max(0, R * R - u * u)) - (R - h); };

function rozsah(x, pas) {
  if (pas === 'dp') { const O = x.tvar.opory; if (O.length < 2 || x.tvar.Gz.length > 2) return null; const l = Math.min(...O.map(o => o.s1)), p = Math.max(...O.map(o => o.s0)); return p - l > 400 ? [l, p] : null; }
  const H = x.tvar.H; return [H[0][0], H[H.length - 1][0]];
}
// lomy tvaru: [miesto, d]; d = zdvih dolného pásu alebo o koľko je horný pod strechou
function lomyTvaru(x, pas, [l, p], {tvar, zdvih, sirka, kusy}) {
  const s = (l + p) / 2; if (tvar === 'rovny') return []; if (tvar === 'spic') return [[l, 0], [s, zdvih], [p, 0]]; if (tvar === 'rovina') return [[l, 0], [s - sirka / 2, zdvih], [s + sirka / 2, zdvih], [p, 0]];
  const c = (p - l) / 2, y = obluk(c, Math.min(zdvih, c)), S = Array.from({length: kusy - 1}, (_, i) => l + (p - l) * (i + 1) / kusy); if (pas === 'dp') return [[l, 0], ...S.map(q => [q, y(q - s)]), [p, 0]];
  const R = x.tvar.Rh, a = vyskaV(R, l), b = vyskaV(R, p); return [...S, ...R.map(q => q[0]).filter(q => q > l + 1 && q < p - 1 && !S.some(z => Math.abs(z - q) <= 1))].sort((u, v) => u - v).map(q => [q, vyskaV(R, q) - (a + (b - a) * (q - l) / (p - l) + y(q - s))]);
}
// najväčší zdvih horného oblúka, pri ktorom je celý pod strechou
function najviac(x, M, kusy) { let a = 1, b = (M[1] - M[0]) / 2; for (let i = 0; i < 30; i++) { const h = (a + b) / 2; if (lomyTvaru(x, 'hp', M, {tvar: 'obluk', zdvih: h, kusy}).every(q => q[1] >= -0.5)) a = h; else b = h; } return a; }

export function tvarPasu(x, pas) {
  const M = rozsah(x, pas); if (!M) return null; const [l, p] = M, L = p - l, s = (l + p) / 2, {N} = x.tvar.W, B = (x.typ[LOMY[pas]] || []).map(([f, d]) => [N[0] + f * (N[1] - N[0]), d]).sort((a, b) => a[0] - b[0]);
  const navrh = {zdvih: pas === 'dp' ? na(L / 10, 50) : Math.floor(najviac(x, M, KUSY)), sirka: na(L / 4, 100), kusy: KUSY}; if (!B.length) return {tvar: 'rovny', ...navrh};
  const sedi = o => { const V = lomyTvaru(x, pas, krajne, o); return V.length === B.length && V.every((q, i) => Math.abs(q[0] - B[i][0]) <= TOL && Math.abs(q[1] - B[i][1]) <= TOL); }, krajne = pas === 'dp' ? [B[0][0], B[B.length - 1][0]] : M, stredna = pas === 'dp' ? Math.max(...B.map(b => b[1])) : vyskaV(x.tvar.H, s) - (vyskaV(x.tvar.Rh, l) + vyskaV(x.tvar.Rh, p)) / 2;
  const kandidati = [...(pas === 'dp' ? [{tvar: 'spic', zdvih: stredna}, ...(B.length === 4 ? [{tvar: 'rovina', zdvih: stredna, sirka: Math.round(B[2][0] - B[1][0])}] : [])] : []), ...(stredna > 1 ? Array.from({length: MAX_KUSOV / 2 - 1}, (_, i) => ({tvar: 'obluk', zdvih: stredna, kusy: 4 + 2 * i})) : [])], T = kandidati.find(sedi);
  return T ? {...navrh, ...T, zdvih: Math.round(T.zdvih)} : {tvar: null, ...navrh};
}
export function nastavTvarPasu(m, x, pas, zmena) {
  const S = tvarPasu(x, pas), t = typVModeli(m, x), k = LOMY[pas]; if (!S) return; delete t[pas[0] + 'k']; const o = {...S, ...zmena}; if (o.tvar === 'rovny') { delete t[k]; return; }
  let M = rozsah(x, pas); if (pas === 'dp' && S.tvar && S.tvar !== 'rovny') { const F = t.dl.map(q => q[0]), {N} = x.tvar.W; M = [Math.min(...F), Math.max(...F)].map(f => N[0] + f * (N[1] - N[0])); }      // krajné lomy ostanú, kde ich používateľ má
  o.kusy = o.tvar === 'obluk' ? Math.max(4, parne(o.kusy)) : 0; o.sirka = Math.max(100, Math.min(M[1] - M[0] - 200, o.sirka)); o.zdvih = Math.max(1, Math.min(o.zdvih, (M[1] - M[0]) / 2, pas === 'hp' ? najviac(x, M, o.kusy) : Infinity));
  const L = lomyTvaru(x, pas, M, o), {N} = x.tvar.W, stare = (x.typ[k] || []).map(b => N[0] + b[0] * (N[1] - N[0])); t[k] = L.map(([s, d]) => [fZ(x, s), Math.round(Math.max(0, d) * 10) / 10]);
  vyplnZlomov(x, t, pas, L.filter(q => !stare.some(s => Math.abs(s - q[0]) <= 1)).map(q => [null, q[0]]));      // vlastná výplň dostane uzol aj do nových zlomov
}
