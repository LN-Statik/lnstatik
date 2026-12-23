// Výplň a zlomy pásu (23. 12. používateľ: „tam, kde je zlom v spodnom páse, by mala byť tiež diagonála“ – styčníkový plech potom chytí zlom aj diagonály): vlastná výplň ide pri ťahaní zlomu s ním. Automatickú počíta tvarVaznika.js.
//   prúty, ktoré v zlome končia, sa posunú s ním · voľný uzol blízko nového miesta sa naň pritiahne · inak pribudne prút do vrcholu trojuholníka, v ktorého strane zlom leží (nikdy cez iný prút ani skoro po páse)
//   keď zlom prejde cez susedný uzol, výplň ostane na mieste a zlom dostane uzol podľa rovnakého pravidla
// Vlastník: tento súbor (čistý výpočet nad zoznamom prútov, pruty.js); zvonka vyplnKZlomu(P, o, s0 (staré miesto | null = nový zlom), s1) → P, rozdelUzol(P, o, stred, sL, sP) → P (zlom v strede sa rozdelil na dva), bezDvojitych(P) (bez rovnakých prútov a prútov z uzla do toho istého uzla),
//   o = {W (tvar.W), pas: 'd' | 'h', v (výška dreva nového prúta), podpory: [s…] (stredy podpier – tam má pás svoj uzol), zlomy: [s…] (ostatné zlomy pásu – ich uzly sa nepriťahujú), dz? (o koľko sa pás v mieste s1 zmenou dvihol), len? (uzly sa len pritiahnu, nový prút nepribudne – oblúk)}, MALO_ZLOMOV
import {rovnaky, bodKonca, NA_UZLE} from './pruty.js';

export const MALO_ZLOMOV = 11;      // oblúk do 12 kusov má prút v každom zlome; pri jemnejšom (kus pod 0,6 m na 8 m rozpätí) by sa plechy susedných uzlov prekrývali – tam sa uzly len pritiahnu (OVERIŤ na skutočnom oblúkovom väzníku)
const PRI_UZLE = 250;      // mm: uzol, ktorý sa k zlomu pritiahne – rovnako ako pri automatickej výplni
const MIN_SKLON = Math.tan(10 * Math.PI / 180);      // najplochejší prút
const naF = (W, s) => (s - W.N[0]) / (W.N[1] - W.N[0]), naS = (W, f) => W.N[0] + f * (W.N[1] - W.N[0]), je = (k, pas) => k[1][0] === pas, pri = (L, s, d) => L.some(q => Math.abs(q - s) <= d);
const uzly = (P, W, pas) => P.flatMap(p => [p.a, p.b]).filter(k => je(k, pas)).map(k => ({f: k[0], s: naS(W, k[0])})).sort((a, b) => a.s - b.s).filter((u, i, L) => !i || u.s - L[i - 1].s > 0.5);
export const bezDvojitych = P => P.filter((p, i) => !(p.a[1] === p.b[1] && Math.abs(p.a[0] - p.b[0]) < 1e-6) && !P.slice(0, i).some(q => (q.d || null) === (p.d || null) && rovnaky(q, p)));
const presun = (P, {W, pas}, kam) => bezDvojitych(P.map(p => { const r = {...p}; for (const [k, i] of [['a', 'b'], ['b', 'a']]) if (je(p[k], pas)) { const s = kam(naS(W, p[k][0]), naS(W, p[i][0])); if (s != null) r[k] = [naF(W, s), ...p[k].slice(1)]; } return r; }));
// kríži sa prút p s novým z bodu A (na páse pas) do bodu B na druhom? Medzi pásmi rozhodne poradie koncov (platí aj po zmene výšky pásu), pri voľnom konci poloha
const krizi = (p, [A, B], pas, X) => { const moj = je(p.a, pas) ? p.a : p.b, iny = moj === p.a ? p.b : p.a; if (!je(moj, pas) || iny[1] === 'z' || je(iny, pas)) return pretina([bodKonca(p.a, X), bodKonca(p.b, X)], [A, B]); const d = naS(X, moj[0]) - A[0], h = naS(X, iny[0]) - B[0]; return Math.abs(d) > 1 && Math.abs(h) > 1 && d * h < 0; };
const pretina = ([A, B], [C, D]) => { const o = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]), blizko = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]) < 1; return ![C, D].some(k => blizko(k, A) || blizko(k, B)) && o(A, B, C) * o(A, B, D) < 0 && o(C, D, A) * o(C, D, B) < 0; };      // spoločný uzol nie je kríženie

function novyPrut(P, {W, pas, v, dz = 0}, s1) {
  const X = {...W, F: W.N}, dolny = pas === 'd', [moj, druhy] = dolny ? ['dv', 'hs'] : ['hs', 'dv'], A = [s1, W.na[moj](s1) + dz], miesto = s => W.na.hs(s) - W.na.dv(s) + (s === s1 ? dolny ? -dz : dz : 0), U = uzly(P, W, pas), L = U.filter(u => u.s < s1).pop(), R = U.find(u => u.s > s1);
  const spojene = (u, t) => u && P.some(p => [[p.a, p.b], [p.b, p.a]].some(([a, b]) => je(a, pas) && je(b, dolny ? 'h' : 'd') && Math.abs(naS(W, a[0]) - u.s) < 1 && Math.abs(naS(W, b[0]) - t.s) < 1));
  const C = uzly(P, W, dolny ? 'h' : 'd').map(t => ({t, l: Math.abs(t.s - s1)})).filter(({t, l}) => { const m = Math.min(miesto(t.s), miesto(s1)); return m > v && m >= l * MIN_SKLON && !P.some(p => !p.d && krizi(p, [A, [t.s, W.na[druhy](t.s)]], pas, X)); }).map(({t, l}) => ({t, cena: l + (spojene(L, t) && spojene(R, t) ? 0 : 1e5)}));
  const naj = Math.min(...C.map(q => q.cena)); return C.filter(q => q.cena <= naj + 1).map(({t}) => ({a: [t.f, druhy], b: [naF(W, s1), moj], v}));      // dva rovnako ďaleko (stred súmerného väzníka) = na obe strany
}
export function vyplnKZlomu(P, o, s0, s1) {
  const U = uzly(P, o.W, o.pas).map(u => u.s), moje = s0 == null ? [] : U.filter(s => Math.abs(s - s0) <= NA_UZLE), na = L => presun(P, o, s => pri(L, s, 0.6) ? s1 : null);
  if (moje.length && !U.some(s => !moje.includes(s) && (s - s0) * (s - s1) < 0)) return na(moje);
  if (pri(U, s1, 1) || pri(o.podpory, s1, PRI_UZLE)) return P;
  const n = U.filter(s => Math.abs(s - s1) <= PRI_UZLE && !moje.includes(s) && !pri([...o.podpory, ...o.zlomy], s, NA_UZLE)).sort((a, b) => Math.abs(a - s1) - Math.abs(b - s1))[0];
  return n != null ? na([n]) : o.len ? P : P.concat(novyPrut(P, o, s1));
}
export function rozdelUzol(P, o, stred, sL, sP) {
  const {W, pas} = o, vStrede = k => je(k, pas) && Math.abs(naS(W, k[0]) - stred) <= NA_UZLE, zvisly = p => Math.abs(naS(W, p.a[0]) - naS(W, p.b[0])) < 1; if (!P.some(p => vStrede(p.a) || vStrede(p.b)) || uzly(P, W, pas).some(u => u.s > sL && u.s < sP && Math.abs(u.s - stred) > NA_UZLE)) return vyplnKZlomu(vyplnKZlomu(P, o, null, sL), o, null, sP);
  const Q = P.flatMap(p => { const k = ['a', 'b'].find(k => vStrede(p[k])); return k && zvisly(p) ? [sL, sP].map(s => ({...p, [k]: [naF(W, s), ...p[k].slice(1)]})) : [p]; });      // zvislý prút zo stredu = dva šikmé do nových zlomov
  return presun(Q, o, (s, druhy) => Math.abs(s - stred) > NA_UZLE ? null : druhy < stred ? sL : sP);
}
