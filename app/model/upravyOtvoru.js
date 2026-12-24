// Úpravy vlastného orámovania okna a dverí: pridať, posunúť, natiahnuť, zmeniť a zmazať kus. Kus si pamätá, od čoho sa meria (osKusa.js) – orámovanie preto sedí na každé okno, výšku steny aj hrúbku dreva.
// Vlastník: tento súbor (čistý výpočet, vstup nemení); zvonka – K = kusy, M = rozmery otvoru a steny (detailOtvoru.js), S = 'l' | 'p' (na ktorej strane otvoru sa ukazuje):
//   strana(kus, S) → strana, na ktorej kus naozaj je, miestaPoStene(K, M, i | null, S), miestaNaVysku(K, M, i | null) → [{r, h?, s (mm: po stene od hrany otvoru von, na výšku od spodku steny), zn, nazov}…] (od čoho sa dá merať), merane(K, M, i, S) → [{co, m, M (miesto), X, d}…] (podľa čoho kus leží), polohaNaOsi(K, M, i, S, hrana | null) → [od, po] | null (kde je kus na osi, po ktorej sa posúva, alebo kde je jeho hrana),
//   chyt(K, M, {i?, co? (hrana, inak celý kus), kus? (nový), S}, s, w, dosah) → {s0, co, m, nazov} | null, posun(K, M, i, S, s, chytene?) → K, tahaj(K, M, i, hrana, S, s, chytene?) → K, zmenMiesto(K, M, i, hrana, zápis | null, S) → K, uprav(K, i, zmeny (null = preč)) → K, zmaz(K, M, i) → K,
//   novy(K, M, {co, …}, S, u, z) → kus (kde by bol pri kurzore: stĺpik siaha medzi najbližšie vodorovné kusy, vodorovný po najbližší stĺpik), pridaj(K, M, kus, S, s, chytene?) → {K, i}.
import {polohaKusa, prekazky, volne, rozsahStlpika, zavisi, lezi, zostavOtvor} from './detailOtvoru.js';
import {novyKus} from './detailSteny.js';
import * as OS from './osKusa.js';

const E = 0.5, naraz = ([a, b], [c, d]) => Math.min(b, d) - Math.max(a, c) > E, kop = q => JSON.parse(JSON.stringify(q)), PO = ['od', 'po', 'kon', 'konP'], VYSKA = ['dolu', 'hore'];
export const cislo = (K, i) => K.findIndex(k => k.i === i) + 1, strana = (k, S) => !lezi(k) && k.s ? k.s : S;
export function miestaPoStene(K, M, i, S) {
  const L = [{r: 'otvor', s: 0, zn: 1, nazov: 'hrana otvoru'}, {r: 'os', s: (M.x0 - M.x1) / 2, zn: 1, nazov: 'stred otvoru'}];
  for (const k of K) { if (k.i === i || i != null && zavisi(K, k.i, i, PO)) continue; const q = polohaKusa(K, M, k.i)[S], n = 'kus ' + cislo(K, k.i); if (!q) continue; if (!lezi(k)) L.push({r: k.i, h: 'l', s: q[0], zn: -1, nazov: n}); L.push({r: k.i, h: 'p', s: q[1], zn: 1, nazov: n}); } return L;
}
export function miestaNaVysku(K, M, i) {
  const L = [{r: 'hore', s: M.hore, zn: 1, nazov: 'vrch otvoru'}, {r: 'dole', s: M.dole, zn: -1, nazov: 'spodok otvoru'}, {r: 'prah', s: M.zp, zn: 1, nazov: 'dolný prah'}, {r: 'vrch', s: M.zv, zn: -1, nazov: 'horný prah'}];
  for (const k of K) { if (!lezi(k) || k.i === i || i != null && zavisi(K, k.i, i, VYSKA)) continue; const [a, b] = polohaKusa(K, M, k.i).z, n = 'kus ' + cislo(K, k.i); L.push({r: k.i, h: 'd', s: a, zn: -1, nazov: n}, {r: k.i, h: 'h', s: b, zn: 1, nazov: n}); } return L;
}
const kusC = (K, i) => K.find(k => k.i === i), rozmer = (v, M) => typeof v === 'string' ? M[v] : v, pole = (k, co, S) => co === 'kon' && k.konP && S === 'p' ? 'konP' : co;
// os, na ktorej kus leží celý (stĺpik po stene, vodorovný na výšku), a os jednej jeho hrany
function osPolohy(K, M, k, S) { const i = k.i, pocet = typeof k.n === 'number' ? k.n : 1, P = i == null ? null : polohaKusa(K, M, i), q = P && (lezi(k) ? P.z : P[S]), kl = lezi(k) ? 'v' : 'w'; return {strany: lezi(k) ? VYSKA : ['od', 'po'], w: kl, L: lezi(k) ? miestaNaVysku(K, M, i) : miestaPoStene(K, M, i, S), q: q && {od: q[0], w: q[1] - q[0]}, w1: rozmer(k[kl], M) * pocet, zaklad: lezi(k) ? M.pa : M.b}; }
function osHrany(K, M, k, co, S) { const P = k.i == null ? null : polohaKusa(K, M, k.i), vyska = VYSKA.includes(co), X = P && (vyska ? P.z[VYSKA.indexOf(co)] : (P[S] || [0, 0])[1]); return {strany: [pole(k, co, S)], w: null, L: vyska ? miestaNaVysku(K, M, k.i) : miestaPoStene(K, M, k.i, S), q: P && {od: X, w: 0}}; }
const naOsiPolohy = (k, co) => lezi(k) ? VYSKA.includes(co) : co === 'od' || co === 'po';
const os = (K, M, k, co, S) => !co || naOsiPolohy(k, co) ? osPolohy(K, M, k, S) : osHrany(K, M, k, co, S);

export function polohaNaOsi(K, M, i, S, co) { const k = kusC(K, i), {q, strany} = os(K, M, k, co, strana(k, S)); return q ? co && q.w ? strany[0] === co ? [q.od, q.od] : [q.od + q.w, q.od + q.w] : [q.od, q.od + q.w] : null; }
export function merane(K, M, i, S0) {
  const k = kusC(K, i), S = strana(k, S0), L = OS.merane(k, osPolohy(K, M, k, S)); return L.concat(...(lezi(k) ? ['kon'] : VYSKA).map(co => OS.merane(k, osHrany(K, M, k, co, S))));
}
export const chyt = (K, M, {i = null, co = null, kus = null, S}, s, w, dosah) => { const k = kus || kusC(K, i), O = os(K, M, k, co, strana(k, S)); return OS.chyt(O, s, co ? 0 : w, dosah, co ? [naOsiPolohy(k, co) ? co : O.strany[0]] : undefined); };
const uprac = n => { if (!lezi(n)) for (const [m, r] of [['dolu', 'prah'], ['hore', 'vrch']]) if (n[m] && n[m].r === r && !n[m].o) delete n[m]; return n; }, zmen = (K, i, fn) => K.map(k => k.i === i ? uprac(fn(k)) : kop(k));      // stĺpik od prahu po prah je priebežný
// ostatné kusy sa nepohnú: posúvaný dosadne na najbližšie voľné miesto vedľa nich
export function posun(K, M, i, S0, s, chytene = null) {
  const k = kusC(K, i), S = strana(k, S0), P = polohaKusa(K, M, i), l = lezi(k), q = l ? P.z : P[S], w = q[1] - q[0], pol = (M.x1 - M.x0) / 2, nad = k.co === 'preklad' || s + w / 2 > (M.dole + M.hore) / 2, Z = prekazky(K, M, i, S).filter(x => l || naraz(x.z, P.z)).map(x => l ? x.z : x.u);
  const v = volne([s, s + w], Z, ...(l ? nad ? [M.hore, M.zv] : [M.zp, M.dole] : rozsahStlpika(k, [s, s + w], naraz(P.z, [M.dole, M.hore]), pol))); if (v && Math.abs(v[0] - s) > E) { s = v[0]; chytene = chyt(K, M, {i, S}, s, w, 1); } return zmen(K, i, k => OS.posun(k, osPolohy(K, M, k, S), s, chytene));
}
// hrana: stĺpika bližšia a ďalšia mení šírku, spodná a vrchná dĺžku; vodorovného spodná a vrchná mení výšku, koniec dĺžku. Ťahaná hrana jednej zo strán mení len ju pri kuse, ktorý ich nemá rovnaké
//   ďalej ako po susedný kus, otvor a prahy nejde
export function tahaj(K, M, i, co, S0, s, chytene = null) {
  const k0 = kusC(K, i), S1 = strana(k0, S0), P = polohaKusa(K, M, i), vyska = VYSKA.includes(co), l = lezi(k0), hore = co === 'hore' || co === 'po', Z = co === 'kon' ? [] : prekazky(K, M, i, S1).filter(x => l || (vyska ? naraz(x.u, P[S1]) : naraz(x.z, P.z))).map(x => vyska ? x.z : x.u).concat(vyska ? [[-Infinity, M.zp], [M.zv, Infinity]] : []), kraj = vyska ? P.z[hore ? 1 : 0] : P[S1][hore ? 1 : 0];
  const medza = hore ? Math.min(Infinity, ...Z.map(q => q[0]).filter(x => x >= kraj - E)) : Math.max(-Infinity, ...Z.map(q => q[1]).filter(x => x <= kraj + E)); if (hore ? s > medza + E : s < medza - E) { s = medza; chytene = chyt(K, M, {i, co, S: S1}, s, 0, 1); }
  return zmen(K, i, k => { const S = strana(k, S0); if (naOsiPolohy(k, co)) { const O = osPolohy(K, M, k, S); return OS.tahajKraj(k, O, O.strany.indexOf(co), s, chytene); } const O = osHrany(K, M, k, co, S), n = kop(k), f = O.strany[0], N = k[f] && O.L.find(a => OS.rovnake(a, k[f])) || nablizku(O.L, s); n[f] = chytene ? chytene.m : OS.zapis(N, (s - N.s) * N.zn); return n; });
}
const nablizku = (L, s) => L.filter(a => typeof a.r === 'string').sort((a, b) => Math.abs(a.s - s) - Math.abs(b.s - s))[0];
export const zmenMiesto = (K, M, i, co, m, S0 = 'l') => zmen(K, i, k => { const S = strana(k, S0); if (naOsiPolohy(k, co)) return OS.zmenMiesto(k, osPolohy(K, M, k, S), co, m); const n = kop(k), f = pole(k, co, S); if (m) n[f] = m; else if (co === 'kon') n[f] = {r: 'otvor'}; else delete n[f]; return n; });
export const uprav = (K, i, zmeny) => zmen(K, i, k => { const n = kop(k); for (const [c, v] of Object.entries(zmeny)) if (v == null || v === '') delete n[c]; else n[c] = v; if (!lezi(n) && n.w == null && !(n.od && n.po)) n.w = 'b'; if (lezi(n) && n.v == null && !(n.dolu && n.hore)) n.v = n.co === 'preklad' ? 'pr' : 'pa'; return n; });
// zmazaný kus: čo sa meralo od neho, ostane na mieste a meria sa od najbližšieho pevného miesta
export function zmaz(K, M, i) {
  const pevne = L => L.filter(a => typeof a.r === 'string'); return K.filter(k => k.i !== i).map(k0 => { let k = k0; const S = strana(k, 'l'); for (const co of [null, ...(lezi(k) ? ['kon', ...(k.konP ? ['konP'] : [])] : VYSKA)]) { const T = co === 'konP' ? 'p' : S, O = co ? osHrany(K, M, k0, co === 'konP' ? 'kon' : co, T) : osPolohy(K, M, k0, S); k = OS.premeraj(k, O, i, pevne(O.L)); } return uprac(kop(k)); });
}

// nový kus pri kurzore: u = mm od hrany otvoru von (na strane S), z = výška
export function novy(K, M, udaje, S, u, z) {
  const Z = zostavOtvor(K, M), x = S === 'l' ? M.x0 - u : M.x1 + u, cislom = q => ({r: q.i, h: q.h});
  if (udaje.co === 'stlpik') { const H = Z.lezate.filter(q => x > q.s0 - E && x < q.s1 + E), pod = H.filter(q => q.z1 <= z + E).sort((a, b) => b.z1 - a.z1)[0], nad = H.filter(q => q.z0 >= z - E).sort((a, b) => a.z0 - b.z0)[0], vOtvore = u < 0, dolu = pod ? cislom({i: pod.i, h: 'h'}) : vOtvore && z > M.hore ? {r: 'hore'} : null, hore = nad ? cislom({i: nad.i, h: 'd'}) : vOtvore && z < M.dole ? {r: 'dole'} : null; return {w: 'b', ...udaje, ...(dolu ? {dolu} : {}), ...(hore ? {hore} : {})}; }
  const V = Z.zvisle.filter(q => q.S === S && q.z0 < z && q.z1 > z && !q.vnutri).map(q => ({...q, u: S === 'l' ? M.x0 - q.s1 : q.s0 - M.x1})).filter(q => q.u >= u - E).sort((a, b) => a.u - b.u)[0]; return {v: udaje.co === 'preklad' ? 'pr' : 'pa', ...(udaje.co === 'preklad' ? {t: 'pr'} : {}), ...udaje, kon: V ? {r: V.i, h: 'l'} : u > E ? {r: 'otvor', o: Math.round(u)} : {r: 'otvor'}};
}
export function pridaj(K, M, kus, S, s0, chytene = null) { const k = novyKus(K, kus), O = osPolohy(K, M, {...k, i: null}, S), N = nablizku(O.L, s0); k[chytene ? chytene.co : O.strany[0]] = chytene ? chytene.m : OS.zapis(N, (s0 - N.s) * N.zn); return {K: posun(kop(K).concat([k]), M, k.i, S, s0, chytene), i: k.i}; }
