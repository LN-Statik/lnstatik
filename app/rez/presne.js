// Presné čísla pri bode rezu – kým je v ruke (tabuľka pri bode, Tab prepína riadky) aj keď je vybratý (pravý panel, prepísanie kóty). (23. 12. používateľ: „ťahám si tu bod… ako si viem nastaviť presnú nejaké dĺžky? poprípade aj sklon?“)
//   údaj {k, n (názov), v (hodnota), j? ('°', inak mm), os ('s' | 'z' = ktorú súradnicu číslo určí), min?, bod(v) → [s, z] | null, kam?(s) → [s, z]}: bod = kam má úchop ísť, aby údaj mal hodnotu v; kam = to isté miesto na páse posunuté na s
//   zlom pásu: vľavo · vpravo (vodorovne po susedný bod, ako na kóte), zdvih / pod strechou, sklony na obe strany · koniec pásu: presah, dĺžka kusa po páse · uzol: vľavo · vpravo · celý prút: horný koniec vľavo · vpravo · väznica: vľavo · vpravo · vrch nad stenou
//   koniec prúta: dĺžka osi a uhol od vodorovnej · delenie pásu: od začiatku · do konca · ťahadlo časti krovu: jeho hodnota
// Vlastník: tento súbor; zvonka udajeBodu(G, P = G.kde) → [údaj…] v mieste P, G = {x (väzba teraz), x0 a q (väzba a úchop, z ktorých sa zmena počíta), kde ([s, z], kde bod v x je), os (s osi súmernosti, keď je zapnutá)}; dajUdaj(G, k, v, skus(s, z) → x | null, drz? [k, v]) → [s, z] | null (drz = druhý údaj, ktorý má ostať: zdvih a sklon spolu určia aj miesto),
//   drzUdaje(G, P, zamok) → P (P z myši upravené tak, aby zafixované údaje sedeli), tabulkaPresne(U, {akt, pisane, zamok, posun}) → riadky pri kurzore, cisloU(u) → text, PRESNE (dosah chytania pri napísanom čísle).
import {h} from '../spolocne/ui.js';
import {vyskaV} from '../model/pasy.js';
import {mm} from './kresba.js';

export const PRESNE = -1;      // číslo platí presne, nič ho nepritiahne
const RAD = Math.PI / 180, sklon = (dz, ds) => Math.atan2(Math.abs(dz), Math.abs(ds)) / RAD;
const susedne = (L, s) => { const i = L.findIndex(q => Math.abs(q[0] - s) <= 2), j = i >= 0 ? i + 1 : L.findIndex(q => q[0] > s); return [L[(i >= 0 ? i : j) - 1], L[j]]; };
// so zapnutou súmernosťou je sused za osou náprotivok a hýbe sa s bodom: vzdialenosť medzi nimi je dvojnásobok vzdialenosti od osi, úsek medzi nimi je vždy vodorovný (24. 12. používateľ: „ak dám Enter, tak to skočí mimo“)
const naproti = (Q, {kde, os}) => os != null && !!Q && Math.abs(Q[0] - os) > 2 && Math.abs(Q[0] + kde[0] - 2 * os) <= 2;
const strany = (A, B, s, kam, G) => [[A, 'l', 'Vľavo', 1], [B, 'p', 'Vpravo', -1]].map(([Q, k, n, zn]) => Q && (naproti(Q, G) ? {k, n, v: Math.abs(s - G.os) * 2, os: 's', min: 1, kam, bod: v => kam(G.os + zn * v / 2)} : {k, n, v: zn * (s - Q[0]), os: 's', min: 1, kam, bod: v => kam(Q[0] + zn * v)}));
// miesto na lomenej čiare f, kde g prechádza nulou – najbližšie k s
function koren(g, od, po, s) {
  let naj = null; const K = 10, n = Math.max(1, Math.ceil((po - od) / K)); for (let i = 0, a = od, ga = g(a); i < n; i++) { const b = Math.min(po, od + (i + 1) * K), gb = g(b);
    if (ga * gb <= 0) { let [l, p, gl] = [a, b, ga]; for (let j = 0; j < 40; j++) { const m = (l + p) / 2, gm = g(m); if (gl * gm <= 0) p = m; else { l = m; gl = gm; } } if (naj == null || Math.abs(l - s) < Math.abs(naj - s)) naj = l; } a = b; ga = gb; } return naj;
}

function zlom(G, [s, z]) {
  const {x, q, kde} = G;
  if (q.naLome != null) { const v0 = vyskaV(x.tvar.Rh, q.naLome); return [{k: 'd', n: 'Pod strechou', v: Math.max(0, v0 - z), os: 'z', min: 0, bod: v => [q.naLome, v0 - v]}]; }      // roh pod valbou sa dá len znížiť (druhy.js)
  const hp = q.pas === 'hp', zaklad = u => vyskaV(x.tvar[hp ? 'Rh' : 'Gz'], u), d = hp ? zaklad(s) - z : z - zaklad(s), kam = u => [u, hp ? zaklad(u) - d : zaklad(u) + d], [A, B] = susedne(x.tvar[hp ? 'H' : 'G'], kde[0]);
  const uhol = (k, n, Q) => Q && !naproti(Q, G) && {k, n, v: sklon(z - Q[1], s - Q[0]), j: '°', os: 'z', min: -89, bod: v => Math.abs(v) < 89 ? [s, Q[1] + (Math.abs(z - Q[1]) < 0.5 ? hp ? -1 : 1 : Math.sign(z - Q[1])) * Math.tan(v * RAD) * Math.abs(s - Q[0])] : null};      // sklon ide na tú stranu, na ktorú už ide; záporný ju otočí
  return [...strany(A, B, s, kam, G), {k: 'd', n: hp ? 'Pod strechou' : 'Zdvih', v: d, os: 'z', min: hp ? 0 : -1e4, bod: v => [s, hp ? zaklad(s) - v : zaklad(s) + v]}, uhol('ul', 'Sklon vľavo', A), uhol('up', 'Sklon vpravo', B)];
}
function koniec({x, q}, [s]) {
  if (!x.tvar.presah) return []; const C = x.tvar[q.pas === 'hp' ? 'H' : 'G'], {N} = x.tvar.W, i = q.kon, K = i ? C[C.length - 1] : C[0], S = i ? C[C.length - 2] : C[1], zn = i ? 1 : -1, na1 = Math.hypot(K[0] - S[0], K[1] - S[1]) / Math.abs(K[0] - S[0]);      // dĺžka po páse na 1 mm vodorovne
  return [{k: 'pr', n: 'Presah', v: zn * (s - N[i]), os: 's', min: -1e5, bod: v => [N[i] + zn * v, q.z]}, {k: 'dl', n: 'Dĺžka kusa', v: zn * (s - S[0]) * na1, os: 's', min: 1, bod: v => [S[0] + zn * v / na1, q.z]}];
}
function koniecPruta({x, q, kde}, [s, z]) {
  const d = x.dreva.find(t => t.i === q.i), Q = d && d.uz && d.uz[q.k === 'a' ? 1 : 0], {na, S0, S1} = x.tvar.W; if (!Q) return []; const f = Object.values(na).find(g => g && Math.abs(g(kde[0]) - kde[1]) <= 1.5), L = Math.hypot(s - Q[0], z - Q[1]), zs = Math.sign(s - Q[0]) || 1, naPase = g => { const u = koren(g, S0, S1, s); return u == null ? null : [u, f(u)]; };      // koniec na páse ostane na páse
  return [{k: 'dl', n: 'Dĺžka', v: L, os: 's', min: 1, bod: v => f ? naPase(u => Math.hypot(u - Q[0], f(u) - Q[1]) - v) : [Q[0] + (s - Q[0]) * v / L, Q[1] + (z - Q[1]) * v / L]},
    {k: 'u', n: 'Uhol', v: sklon(z - Q[1], s - Q[0]), j: '°', os: 'z', min: 0, bod: v => v > 90 ? null : f ? naPase(u => (u - Q[0]) * zs < 0 ? NaN : sklon(f(u) - Q[1], u - Q[0]) - v) : [Q[0] + zs * L * Math.cos(v * RAD), Q[1] + (z < Q[1] ? -1 : 1) * L * Math.sin(v * RAD)]}];
}
export function udajeBodu(G, P = G.kde) {
  const {x, q, x0, kde} = G, t = x.tvar, [s, z] = P, rad = K => [[t.S[0]], ...K.sort((a, b) => a - b).map(v => [v]), [t.S[1]]]; let U = [];
  if (q.prut) U = koniecPruta(G, P); else if (q.cely) { const K = q.konce.find(k => k[1][0] === 'h') || q.konce[0]; if (K) { const d = s - q.s, u0 = K[0] + d; U = strany(...susedne(rad(t.uzly[K[1][0]].map(u => u.s)), u0), u0, u => [q.s + u - K[0], z], {...G, os: null}); } } else if (q.uzol) { const f = t.W.na[q.uzol]; U = strany(...susedne(rad(t.uzly[q.uzol[0]].map(u => u.s)), kde[0]), s, u => [u, f(u)], G); }
  else if (q.vaznica) { const w = t.vaznice.find(v => v.x.p.id === q.kluc), z0 = q.z - q.vrch; U = w ? [...strany(...susedne(rad(t.vaznice.map(v => v.s)), w.s), s, u => [u, z], G), {k: 'vrch', n: 'Vrch nad stenou', v: z - z0, os: 'z', min: -1e5, bod: v => [s, z0 + v]}] : []; }
  else if (q.vlastnost) { const v0 = x0.typ[q.vlastnost], [a, b] = q.smer; U = [{k: 'hod', n: q.nazov, v: v0 + a * (s - q.s) + b * (z - q.z), os: b ? 'z' : 's', min: 0, bod: v => b ? [q.s, q.z + (v - v0) / b] : [q.s + (v - v0) / a, q.z]}]; }
  else if (q.spoj) { const {l, L} = q.spoj, m = l + (s - q.s) / q.sm, kam = v => [q.s + (v - l) * q.sm, q.z]; U = [{k: 'od', n: 'Od začiatku', v: m, os: 's', min: 1, bod: kam}, {k: 'do', n: 'Do konca', v: L - m, os: 's', min: 1, bod: v => kam(L - v)}]; }
  else if (q.zv != null) { const {S0, S1, na} = t.W; U = strany([S0], [S1], s, u => [u, na[q.na](u)], G); }      // koncová zvislica: od krajov pásu
  else if (q.kon != null) U = koniec(G, P); else if (q.pas) U = zlom(G, P);
  return U.filter(Boolean);
}
const udaj = (G, k, P) => udajeBodu(G, P).find(u => u.k === k);
// Zmena jedného čísla môže posunúť suseda (prvé zdvihnutie pásu pridá zlomy pri stenách), preto sa počíta z nového stavu, kým hodnota nesedí.
export function dajUdaj(G, k, v, skus, drz = null) {
  let kde = null; for (let i = 0; i < 5; i++) { const u = udaj(G, k), w = drz && udaj(G, drz[0]), ok = (q, c) => Math.abs(q.v - c) < (q.j ? 0.005 : 0.5); if (!u || v < u.min) return kde; if (kde && ok(u, v) && (!w || ok(w, drz[1]))) return kde;
    let B = u.bod(v); if (w && G.q.pas) { const [A, C] = susedne(G.x.tvar[G.q.pas === 'hp' ? 'H' : 'G'], G.kde[0]), na = s => (udaj(G, drz[0], [s, G.kde[1]]) || w).bod(drz[1]), s = koren(s => { const P = na(s), r = P && udaj(G, k, P); return r ? r.v - v : NaN; }, A[0] + 1, C[0] - 1, G.kde[0]); B = s == null ? null : na(s); }
    const y = B && B.every(Number.isFinite) && skus(...B); if (!y) return kde; G = {...G, x: y, kde: B}; kde = B; } return kde;
}
export function drzUdaje(G, P, zamok) { const Z = [...zamok].map(([k, v]) => [udaj(G, k), v]).filter(([u]) => u).sort(([a], [b]) => a.os < b.os ? -1 : 1); if (Z.length > 1) return G.kde; for (const [u, v] of Z) { const B = udaj(G, u.k, P).bod(v); if (B) P = B; } return P; }      // dva údaje určia miesto celé
export const cisloU = u => u.j ? (Math.round(u.v * 10) / 10 || 0).toLocaleString('sk-SK', {minimumFractionDigits: 1}) + '°' : mm(u.v);
// riadky pri bode v ruke: prvý je posun (číslo rovno z klávesnice), Tab ide na ďalší (pri ňom je značka klávesu); napísané číslo je v aktívnom riadku, zafixované riadky svietia
export const tabulkaPresne = (U, {akt, pisane, zamok, posun}) => [{n: 'Posun', t: mm(posun)}, ...U.map(u => ({n: u.n, t: cisloU(u), j: u.j, pevny: zamok.has(u.k)}))].map((r, i, R) => h('div', {trieda: (i === akt ? 'on' : '') + (r.pevny ? ' pevny' : '')}, h('span', {}, r.n), h('b', {}, i === akt && pisane ? pisane + (r.j || '') : r.t), h('kbd', {}, i && i === (akt + 1) % R.length ? 'Tab' : '')));
