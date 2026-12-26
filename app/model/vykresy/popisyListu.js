// Popisy na výkrese (23. 12. používateľ: „vo výkresoch pri popisoch dávaj pozor, aby sa nezakrývali a aby boli dobre čitateľné“): čo je na pohľade pod kurzorom, označenie z modelu (oznacenie.js) a miesto, kde neprekryje iný text, kótu, tabuľku ani pečiatku a nevyjde z rámu.
//   Celý pohľad naraz (popisPohladu): každé rôzne označenie raz, v stĺpcoch vedľa pohľadu, zoradené podľa výšky šípky – odkazové čiary sa nekrížia.
// Vlastník: tento súbor (čistý výpočet); zvonka prvkyPod(G, v, bod, tol) → [{id, druh, cast?}] zhora nadol, castiPod(m, G, v, bod, tol) → [{id, c}…], prekazkyListu(vrstvy, bez = Set id) → {ramy, usecky} (mm papiera), novyPopis({Z, V, l, vrstvy, v, e, a, K}) → prvok bez id | null (a, K = šípka a koleno v rovine pohľadu, K nemusí byť voľné), popisPohladu({Z, V, l, vrstvy, v}) → [prvky bez id], prekryte(vrstvy) → [id popisov, ktoré sú cez iný text], rozostup({V, l, vrstvy}) (posunie ich na najbližšie voľné miesto).
import {vObryse, odcitaj, skalar, plocha} from '../rovina.js';
import {castiPrvku, idPrvku} from '../oznacenie.js';
import {volneMiesto, ramPopisu, cezSeba} from '../miestoPopisu.js';
import {sirka, em} from './pismo.js';
import {obalBodov, rohyTextu} from './tvary.js';
import {ramListu} from './peciatka.js';
import {naPapier, zPapiera, vidno, vyrezPohladu, ramPohladu} from './pohlad.js';

const kUsecke = ([P, Q], q) => { const e = odcitaj(Q, P), g = odcitaj(q, P), t = Math.max(0, Math.min(1, skalar(g, e) / (skalar(e, e) || 1))); return Math.hypot(g[0] - e[0] * t, g[1] - e[1] * t); };
export function prvkyPod(G, v, q, tol) {
  const skry = new Set(v.skry), out = []; for (let i = G.kusy.length - 1; i >= 0; i--) { const k = G.kusy[i]; if (k.znacka || k.kresba || k.napis || k.popisok || !vidno(k, v, skry)) continue; const V = k.oblast || k.vypln; let j = -1;
    if (V) { j = V.findIndex((B, n) => !(k.diery && n) && vObryse(B, q)); if (j < 0 || k.diery && V.slice(1).some(B => vObryse(B, q))) continue; } else if (!k.hrany.some(e => kUsecke(e, q) <= tol)) continue; out.push({id: k.idy && j >= 0 ? k.idy[j] : k.id, druh: k.druh, ...(k.cast ? {cast: k.cast} : {})}); }
  return out;
}
export function castiPod(m, G, v, q, tol) { const L = []; for (const h of prvkyPod(G, v, q, tol)) for (const c of castiPrvku(m, h.cast || idPrvku(h.id), h.druh)) { const id = c === 'stena' ? (h.cast || h.id).split(':')[0] : h.cast || idPrvku(h.id); if (!L.some(x => x.id === id && x.c === c)) L.push({id, c}); } return L; }

export function prekazkyListu(vrstvy, bez = new Set()) {
  const ramy = [], usecky = [], O = (r, [x, y]) => [r[0] + x, r[1] + y, r[2] + x, r[3] + y]; for (const w of vrstvy) { if (bez.has(w.id)) continue; if (w.typ === 'tabulka' || w.typ === 'peciatka') { ramy.push(w.ram); continue; }
    for (const q of [...(w.T || []), ...(w.orezane || [])]) if (q.t != null && q.t.trim()) ramy.push(O(obalBodov(rohyTextu(q)), w.o));
    if (w.typ === 'kresba' && (w.p.typ === 'kota' || w.p.typ === 'popis')) for (const q of w.T) if (q.cesty && q.w > 0 && !q.zav) for (const C of q.cesty) for (let i = 1; i < C.length; i++) usecky.push([[C[i - 1][0] + w.o[0], C[i - 1][1] + w.o[1]], [C[i][0] + w.o[0], C[i][1] + w.o[1]]]); }
  return {ramy, usecky};
}
const pismo = V => em(V.pismo[0]), styl = {hrubka: null, vp: null, farba: '#000000', ciara: 'plna'}, medzeListu = l => { const [a, b, c, d] = ramListu(l), o = 2; return [a + o, b + o, c - o, d - o]; };
const prvok = (v, e, a, K, t, mierka) => ({typ: 'popis', body: [a, K].map(q => q.map(x => Math.round(x))), t, e, ...styl, mierka, pd: v.id});
export function novyPopis({Z, V, l, vrstvy, v, e, a, K, mierka = 1}) { const t = Z.oznac(e); if (!t) return null; const k = volneMiesto({a: naPapier(v, a), K: naPapier(v, K), t, vp: pismo(V), prekazky: prekazkyListu(vrstvy), medze: medzeListu(l), sirka}); return prvok(v, e, a, zPapiera(v, k), t, mierka); }

// miesto na prvku, kam ukáže šípka: stred otvoru alebo najväčšieho kusa výplne, inak najdlhšej čiary
const tazisko = B => B.reduce((s, q) => [s[0] + q[0] / B.length, s[1] + q[1] / B.length], [0, 0]);
function stredKusa(k) {
  if (k.oblast) return tazisko(k.oblast[0]); if (!k.vypln) { const [P, Q] = k.hrany.reduce((n, e) => Math.hypot(...odcitaj(e[1], e[0])) > Math.hypot(...odcitaj(n[1], n[0])) ? e : n); return [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2]; }
  const V = k.diery ? k.vypln.slice(0, 1) : k.vypln, B = V.reduce((n, q) => Math.abs(plocha(q)) > Math.abs(plocha(n)) ? q : n), S = tazisko(B), dnu = q => vObryse(B, q) && !(k.diery && k.vypln.slice(1).some(D => vObryse(D, q))); return dnu(S) ? S : B.map((q, i) => [(q[0] * 3 + S[0] + B[(i + 1) % B.length][0] * 0.4) / 4.4, (q[1] * 3 + S[1] + B[(i + 1) % B.length][1] * 0.4) / 4.4]).find(dnu) || B[0];
}
// popisy v stĺpci: každý čo najbližšie k výške svojej šípky, bez prekrytia, v tom istom poradí (skupiny, ktoré by sa prekryli, sa rozložia okolo spoločného stredu); L zhora nadol {chce, hore, dole} → [y účiary]
function vStlpci(L, medzera, [spodok, vrch]) {
  const S = []; for (const x of L) { let b = {P: [{x, d: 0}], v: x.hore + x.dole, chce: x.chce, n: 1}; for (;;) { const a = S[S.length - 1], ya = a && a.chce, dolna = a && ya - a.P[a.P.length - 1].d - a.P[a.P.length - 1].x.dole; if (!a || dolna - medzera >= b.chce - b.P[0].d + b.P[0].x.hore) break; S.pop(); const od = a.P[a.P.length - 1].d + a.P[a.P.length - 1].x.dole + medzera + b.P[0].x.hore - b.P[0].d; b = {P: [...a.P, ...b.P.map(q => ({x: q.x, d: q.d + od}))], chce: (a.chce * a.n + (b.chce + od) * b.n) / (a.n + b.n), n: a.n + b.n}; } S.push(b); }
  const Y = S.flatMap(b => b.P.map(q => b.chce - q.d)); if (!Y.length) return Y; const naj = Math.max(0, spodok - (Y[Y.length - 1] - L[L.length - 1].dole)), hore = Math.min(0, vrch - (Y[0] + L[0].hore) - naj); return Y.map(y => y + naj + hore);
}
// dve čiary sa krížia → ich popisy si vymenia miesto (spolu sú potom kratšie, preto to raz skončí)
const strana = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]), krizia = (a, b, c, d) => strana(a, b, c) * strana(a, b, d) < 0 && strana(c, d, a) * strana(c, d, b) < 0;
function bezKrizenia(S, x, vysky) { for (let krok = 0; krok < 300; krok++) { const Y = vysky(S); let zmena = false; for (let i = 0; i < S.length && !zmena; i++) for (let j = i + 1; j < S.length; j++) if (krizia(S[i].A, [x, Y[i]], S[j].A, [x, Y[j]])) { [S[i], S[j]] = [S[j], S[i]]; zmena = true; break; } if (!zmena) break; } return S; }
const MEDZERA = 6, KRIZENIE = 8;      // mm papiera: stĺpec popisov od pohľadu a jeho kót; násobok výšky písma: o koľko ďalej radšej popis pôjde, než by jeho čiara krížila inú
export function popisPohladu({Z, V, l, vrstvy, v, mierka = 1}) {
  const G = Z.geometria(v), vp = pismo(V), M = new Map(), skry = new Set(v.skry); if (G.chyba) return []; const c = vyrezPohladu(G, v), hotove = new Set(l.prvky.filter(p => p.typ === 'popis' && p.pd === v.id).map(p => p.t));
  for (const k of G.kusy) { if (k.znacka || k.kresba || k.napis || k.popisok || !vidno(k, v, skry) || !k.vypln && !(k.hrany && k.hrany.length)) continue;
    for (const x of k.idy ? k.idy.map((id, j) => ({...k, id, vypln: [k.vypln[j]]})) : [k]) { const a = stredKusa(x); if (a[0] < c[0] || a[0] > c[2] || a[1] < c[1] || a[1] > c[3]) continue; const id = x.cast || idPrvku(x.id), [cast] = castiPrvku(Z.m, id, x.druh), e = cast && {id, c: cast}, t = e && Z.oznac(e); if (!t || hotove.has(t)) continue; const S = x.vypln ? Math.abs(plocha(x.vypln[0])) : 1, je = M.get(t); if (!je || S > je.S) M.set(t, {e, t, a, S}); } }
  // stĺpec vľavo a vpravo od pohľadu aj jeho kót; kam sa popis na šírku nezmestí, ide na druhú stranu
  const r = ramPohladu(G, v), prek = prekazkyListu(vrstvy), medze = medzeListu(l), okolo = vrstvy.filter(w => w.typ === 'kresba' && w.pohlad === v.id || w.id === v.id).flatMap(w => prekazkyListu([{...w, T: w.nazov ? w.T.filter(q => !w.nazov.T.includes(q)) : w.T}]).ramy), kraj = [Math.min(r[0], ...okolo.map(o => o[0])) - MEDZERA, Math.max(r[2], ...okolo.map(o => o[2])) + MEDZERA], stred = (r[0] + r[2]) / 2, ciary = [], out = [];
  const L = [...M.values()].map(x => { const A = naPapier(v, x.a), o = ramPopisu([0, 0], [1, 0], x.t, vp, sirka), w = o[2] - o[0], vojde = [kraj[0] - w >= medze[0], kraj[1] + w <= medze[2]], vlavo = A[0] < stred ? vojde[0] || !vojde[1] : !vojde[1] && vojde[0]; return {...x, A, vlavo, chce: A[1], hore: o[3], dole: -o[1]}; });
  for (const vlavo of [true, false]) { const kx = kraj[vlavo ? 0 : 1], S = bezKrizenia(L.filter(x => x.vlavo === vlavo).sort((p, q) => q.A[1] - p.A[1] || (vlavo ? p.A[0] - q.A[0] : q.A[0] - p.A[0])), kx, X => vStlpci(X, vp * 0.9, [medze[1], medze[3]])), Y = vStlpci(S, vp * 0.9, [medze[1], medze[3]]);
    S.forEach((x, i) => { const K = volneMiesto({a: x.A, K: [kx, Y[i]], t: x.t, vp, prekazky: prek, medze, sirka, cena: (_, q) => ciary.filter(c => krizia(x.A, q, ...c)).length * KRIZENIE * vp}); ciary.push([x.A, K]); prek.ramy.push(ramPopisu(x.A, K, x.t, vp, sirka)); prek.usecky.push([x.A, K]); out.push(prvok(v, x.e, x.a, zPapiera(v, K), x.t, mierka)); }); }
  return out;
}

export function prekryte(vrstvy) { return vrstvy.filter(w => w.typ === 'kresba' && w.p.typ === 'popis').filter(w => { const T = w.T.filter(q => q.t != null && q.t.trim()).map(q => obalBodov(rohyTextu(q))), o = [Math.min(...T.map(q => q[0])) + w.o[0], Math.min(...T.map(q => q[1])) + w.o[1], Math.max(...T.map(q => q[2])) + w.o[0], Math.max(...T.map(q => q[3])) + w.o[1]]; return T.length && cezSeba(o, prekazkyListu(vrstvy, new Set([w.id]))); }).map(w => w.id); }
export function rozostup({V, l, vrstvy}) {
  const zle = prekryte(vrstvy), prek = prekazkyListu(vrstvy, new Set(zle)); for (const id of zle) { const p = l.prvky.find(q => q.id === id), w = vrstvy.find(q => q.id === id), v = p && l.prvky.find(q => q.id === p.pd); if (!p || !w) continue; const na = q => v ? naPapier(v, q) : q.map(x => x / 100), z = q => v ? zPapiera(v, q) : q.map(x => x * 100), vp = em(p.vp == null ? V.pismo[0] : p.vp), [a, K] = w.p.body.map(na), N = volneMiesto({a, K, t: p.t, vp, prekazky: prek, medze: medzeListu(l), sirka}); prek.ramy.push(ramPopisu(a, N, p.t, vp, sirka)); prek.usecky.push([a, N]); const d = odcitaj(z(N), w.p.body[1]); p.body[1] = [Math.round(p.body[1][0] + d[0]), Math.round(p.body[1][1] + d[1])]; }
  return zle.length;
}
