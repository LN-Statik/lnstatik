// Kam sadne plechové kovanie: uholník, krokvová spojka, strmeň, pás a pätka sa opierajú o drevo samo – hľadajú kút (alebo líce), kde majú za sebou celé drevo a pred sebou nič.
//   Vstup je situácia S (kovanie.js): {a, b (hlavné kusy), A, B (kusy prvého a druhých driev), K (všetko naokolo), n (kolmica líca druhého dreva), c (stred dotyku na ňom), stred ([x, y] stavby), strana (1 | −1 = ľavá alebo pravá strana prvého dreva, 0 = sama)}.
//   Výstup {diely: [{d, t, o: [x, y, z], y, z (jednotkové smery; x = y × z)}…], preco ('' = sedí)}. Uholník: o = kút, y po prvom dreve, z po druhom · spojka: o = ohyb, y hore, z = kolmica prvého dreva · strmeň: o = stred dna pri druhom dreve, y hore, z po prvom dreve · pás: o = stred, y po páse, z von · pätka: o = stred dna, y hore, z po stene stĺpa.
// Vlastník: tento súbor (KNOW-HOW, časom na server); zvonka PLECHY {tvar: (S, diel, n) → {diely, preco}}, strany(S) → [{s, q}], znak(s, kus), opacna(S) (vymenené drevá), posuny(m) → [0, 5, −5…].
import {skal, vekt, plus3, jedn, vystupuje} from './priestor.js';
import {VOLA, rameno, chyba, vetaChyba, vetaPrekaza} from './sedi.js';
import {menoKusu} from './miesta.js';

const KOLMO = 0.35, OD_OHYBU = 20, DALEKO = 260, MEDZI = 2, KRIVO = 'drevá nie sú na seba kolmé';      // mm: prvé klince od ohybu; najďalej od dotyku po bočné líce; medzera medzi dvoma uholníkmi vedľa seba
const NEMA = {cena: Infinity, preco: KRIVO, diely: []}, opak = s => [-s[0], -s[1], -s[2]], zvisle = s => Math.abs(s[2]) < KOLMO;
// 0, 5, −5, 10, −10… až po m
export const posuny = m => { const L = [0]; for (let i = 5; i <= m; i += 5) L.push(i, -i); return L; };
// strana prvého dreva: 1 = vľavo od jeho smeru (pri vodorovnom líci hore), −1 = opačná
export const znak = (s, k) => { const l = k.u[0] * s[1] - k.u[1] * s[0]; return Math.abs(l) > 0.3 ? Math.sign(l) : Math.abs(s[2]) > 0.3 ? Math.sign(s[2]) : Math.sign(k.u[0] * s[0] + k.u[1] * s[1]) || 1; };
// líca prvého dreva kolmé na dotyk, ku ktorým sa dá priložiť plech: s kolmica von, q vzdialenosť od stredu dotyku; najprv zvislé boky, potom čelá, nakoniec vrch a spodok
export function strany({a, A, n, c}) {
  const L = []; for (const r of a.R) { const s = [r[0], r[1], r[2]], q = -(skal(s, c) + r[3]); if (Math.abs(skal(s, n)) > KOLMO || q < 0 || q > DALEKO || chyba(A, plus3(c, [s, q + 3], [n, 15])) === 0) continue; L.push({s, q, r: (zvisle(s) ? 0 : 2) + (Math.abs(skal(s, a.os)) < KOLMO ? 0 : 1)}); }
  return L.sort((x, y) => x.r - y.r || Math.round(x.q - y.q) || znak(y.s, a) - znak(x.s, a));
}
// ako rozdeliť n kusov na dve strany: riadne (oproti sebe, jediný kus na vnútornú stranu), náhradne všetky na jednej strane vedľa seba
function rozlozenia(n, [p, d], w, S) {
  const rad = k => Array.from({length: k}, (_, i) => (i - (k - 1) / 2) * (w + MEDZI)), na = (x, k) => rad(k).map(po => [x, po]), dnu = d && skal(d.s, [S.stred[0] - S.c[0], S.stred[1] - S.c[1], 0]) > skal(p.s, [S.stred[0] - S.c[0], S.stred[1] - S.c[1], 0]) + 1 ? [d, p] : [p, d];
  if (S.strana) { const x = [p, d].find(q => q && znak(q.s, S.a) === S.strana); return {riadne: x ? [na(x, n)] : [], nahradne: []}; }
  if (n === 1 || !d) return {riadne: dnu.filter(Boolean).map(x => na(x, n)), nahradne: []}; return {riadne: [[...na(dnu[0], Math.ceil(n / 2)), ...na(dnu[1], Math.floor(n / 2))]], nahradne: dnu.map(x => na(x, n))};
}
const dvojice = L => { const out = [], P = L.slice(); while (P.length) { const p = P.shift(), i = P.findIndex(q => skal(q.s, p.s) < -0.9); out.push([p, i < 0 ? null : P.splice(i, 1)[0]]); } return out; };
const rozmer = (o, t) => Math.abs(t[0]) * (o[0][1] - o[0][0]) + Math.abs(t[1]) * (o[1][1] - o[1][0]) + Math.abs(t[2]) * (o[2][1] - o[2][0]);
const najblizsi = (K, p) => K.reduce((x, k) => { const v = vystupuje(k.R, p); return v < x[1] ? [k, v] : x; }, [K[0], Infinity])[0];
// najlepšie rozloženie: riadne, keď sadne celé; inak náhradné, keď sadne celé; inak riadne tam, kde chýba najmenej, aj s dôvodom
function najlepsie(R, poloz, max, hranica = Infinity) {
  let naj = null; for (const po of posuny(max)) { let zle = 0; const V = []; for (const [st, po1] of R) { const x = poloz(st, po + po1); V.push(x); zle += x.cena; if (zle >= Math.min(hranica, naj ? naj.cena : Infinity)) break; } if (V.length < R.length || zle >= Math.min(hranica, naj ? naj.cena : Infinity)) continue; naj = {cena: zle, V}; if (!zle) break; }
  return naj;
}
function vyber(S, L, n, w, poloz, max) {
  const P = dvojice(L).map(par => rozlozenia(n, par, w, S)); let naj = null;
  for (const {riadne} of P) for (const R of riadne) { const x = najlepsie(R, poloz, max); if (x && (!naj || x.cena < naj.cena)) naj = x; if (naj && !naj.cena) break; }
  if (naj && naj.cena) for (const {nahradne} of P) for (const R of nahradne) { const x = naj.cena && najlepsie(R, poloz, max, 0.01); if (x) naj = x; }
  if (!naj) return {diely: [], preco: KRIVO, cena: Infinity}; const zle = naj.V.reduce((p, x) => x.cena > p.cena ? x : p); return {diely: naj.V.flatMap(x => x.diely), preco: zle.cena ? zle.preco : '', cena: naj.cena};
}
const veta = (r1, a, r2, b) => { const p = r1.prekaza || r2.prekaza; return p ? vetaPrekaza(p) : r1.mm >= r2.mm ? vetaChyba(r1.mm, a) : vetaChyba(r2.mm, b); }, CENA_PREKAZKY = 50, cenaR = (r1, r2) => r1.mm + r2.mm + (r1.prekaza || r2.prekaza ? CENA_PREKAZKY : 0);

// kút je medzi bokom prvého a lícom druhého dreva; keď tam plech nesadne, skúsi sa opačný (väznica na stĺpiku: bok stĺpika a spodok väznice)
export const opacna = S => { const n = opak(S.n), r = S.a.R.reduce((p, q) => skal(q, n) > skal(p, n) ? q : p), m = [r[0], r[1], r[2]]; return {...S, a: S.b, b: S.a, A: S.B, B: S.A, n: m, c: plus3(S.c, [m, -(skal(r, S.c) + r[3])])}; };
function uholnik(S, k, n) { const x = doKuta(S, k, n); if (!x.preco) return x; const y = doKuta(opacna(S), k, n); return y.cena < x.cena ? y : x; }
function doKuta(S, k, n) {
  const w = k.w / 2 - VOLA, poloz = ({s, q}, po) => { const t = jedn(vekt(S.n, s)), z = jedn(plus3(s, [S.n, -skal(s, S.n)])), O = plus3(S.c, [s, q], [t, po]), r1 = rameno(S.A, S.K, O, t, S.n, s, [-w, w], [OD_OHYBU, k.a - VOLA]), r2 = rameno(S.B, S.K, O, t, z, S.n, [-w, w], [OD_OHYBU, k.b - VOLA]);
    return {cena: cenaR(r1, r2), preco: veta(r1, S.a, r2, najblizsi(S.B, plus3(O, [z, k.b / 2]))), diely: [{d: k.id, t: 'uholnik', o: O, y: S.n, z: s}]}; };
  const L = strany(S); return L.length ? vyber(S, L, n, k.w, poloz, rozmer(S.o, jedn(vekt(S.n, L[0].s))) / 2 + k.w / 2) : {diely: [], preco: KRIVO, cena: Infinity};
}
// zvislé líca druhého dreva, na ktoré príde spodná polovica spojky
function lica2(S) { if (zvisle(S.n)) return [{m: S.n, q: 0}]; return S.b.R.map(r => ({m: [r[0], r[1], r[2]], q: -(skal(r, S.c) + r[3])})).filter(x => zvisle(x.m) && Math.abs(skal(x.m, S.b.os)) < KOLMO && x.q >= 0 && x.q < DALEKO); }
function spojka(S, k, n) {
  const Z = [0, 0, 1], H = k.l / 2, L = strany(S).filter(x => zvisle(x.s)), M = lica2(S); if (!L.length || !M.length) return {diely: [], preco: KRIVO}; const kriz = !zvisle(S.n);
  const skus = (st, po) => { let naj = NEMA; for (const {m, q} of M) { if (Math.abs(skal(m, st.s)) > KOLMO) continue; for (const zn of kriz ? [1] : [1, -1]) { const O = plus3(S.c, [st.s, st.q], [m, q], [Z, po]), r1 = rameno(S.A, S.K, O, Z, m, st.s, zn > 0 ? [10, H - 8] : [8 - H, -10], [5, k.w - VOLA]), r2 = rameno(S.B, S.K, O, Z, st.s, m, zn > 0 ? [8 - H, -10] : [10, H - 8], [5, k.w - VOLA]), cena = cenaR(r1, r2);
    if (cena < naj.cena) naj = {cena, preco: veta(r1, S.a, r2, S.b), diely: [{d: k.id, t: 'spojka', o: O, y: [0, 0, zn], z: st.s, m}]}; if (!cena) return naj; } } return naj; };
  return vyber(S, L, n, k.w, skus, kriz ? 20 : 60);
}
// drevo visí v strmeni: prvé tam končí čelom na zvislom líci druhého
function strmen(S, k) {
  const {a, b, n} = S; if (!zvisle(n) || Math.abs(skal(a.os, n)) < 0.9) return {diely: [], preco: Math.abs(skal(a.os, n)) < 0.4 ? menoKusu(a) + ' tu nekončí' : KRIVO};
  const s = jedn(vekt([0, 0, 1], n)), L = a.R.filter(r => Math.abs(skal(r, s)) > 0.95).map(r => Math.abs(skal(r, S.c) + r[3])), sirka = L.reduce((x, y) => x + y, 0), stred = S.c, dno = Math.min(...S.A.filter(q => q.ref === a.ref).map(q => { let z = stred[2]; while (vystupuje(q.R, plus3([stred[0], stred[1], z - 1], [n, 5])) <= 0.5 && stred[2] - z < 600) z -= 1; return z; })), O = [stred[0], stred[1], dno];
  const diely = [{d: k.id, t: 'strmen', o: O, y: [0, 0, 1], z: n}]; if (sirka > k.w + 3) return {diely, preco: `strmeň ${k.w} je úzky na ${Math.round(sirka)}`}; if (sirka < k.w - 12) return {diely, preco: `strmeň ${k.w} je široký na ${Math.round(sirka)}`};
  let mm = 0, prekaza = null; for (const zn of [1, -1]) { const r = rameno(S.B, S.K.filter(q => q.jed !== a.jed), plus3(O, [s, zn * k.w / 2]), [0, 0, 1], [s[0] * zn, s[1] * zn, 0], n, [8, k.h - 5], [6, 32]); mm = Math.max(mm, r.mm); prekaza = prekaza || r.prekaza; }
  return {diely, preco: prekaza ? vetaPrekaza(prekaza) : mm ? vetaChyba(mm, b) : ''};
}
// pás na spoločnom boku oboch driev, cez dotyk; smer si nájde podľa toho, kde má dosť dreva na oboch stranách
function pas(S, k, n) {
  const L = strany(S).filter(x => x.r === 0); if (!L.length) return {diely: [], preco: KRIVO}; const H = k.l / 2 - 12;
  const poloz = ({s, q}, po) => { const p = plus3(S.c, [s, q]); if (!S.B.some(b => b.R.some(r => skal(r, s) > 0.995 && Math.abs(skal(r, p) + r[3]) < 4))) return {cena: 400, preco: 'boky driev nie sú v jednej rovine', diely: [{d: k.id, t: 'pas', o: p, y: S.n, z: s}]};
    const e = jedn(plus3(S.n, [s, -skal(S.n, s)])), f = vekt(s, e); let naj = null; for (const uhol of [0, 15, -15, 30, -30, 45, -45, 60, -60, 75, -75]) { const x = uhol * Math.PI / 180, y = plus3([0, 0, 0], [e, Math.cos(x)], [f, Math.sin(x)]), O = plus3(p, [f, po]), r1 = rameno(S.A, S.K, O, vekt(y, s), y, s, [-k.w / 2 + VOLA, k.w / 2 - VOLA], [H / 3, H]), r2 = rameno(S.B, S.K, O, vekt(y, s), opak(y), s, [-k.w / 2 + VOLA, k.w / 2 - VOLA], [H / 3, H]), cena = cenaR(r1, r2);
      if (!naj || cena < naj.cena) naj = {cena, preco: veta(r1, S.a, r2, S.b), diely: [{d: k.id, t: 'pas', o: O, y, z: s}]}; if (!cena) break; } return naj; };
  return vyber(S, L, n, k.w, poloz, 40);
}
function patka(S, k) {
  const {a, n} = S; if (n[2] < 0.9 || !a.zvisly) return {diely: [], preco: 'pätka patrí pod stĺp'}; const st = strany(S), roz = st.filter(x => Math.abs(skal(x.s, st[0].s)) > 0.9).reduce((x, y) => x + y.q, 0);
  return {diely: [{d: k.id, t: 'patka', o: S.c, y: n, z: st.length ? st[0].s : [1, 0, 0]}], preco: roz > k.w + 5 ? `pätka ${k.w} je úzka na ${Math.round(roz)}` : ''};
}
export const PLECHY = {uholnik, spojka, strmen, pas, patka};
