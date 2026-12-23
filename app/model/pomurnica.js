// Pomúrnica ako samostatný prvok (21. 12. používateľ: „klik vyberie len ju… naviazaná na stenu, kým ju neupravím manuálne“; šírka, výška,
// posun od osi, predĺženie koncov, rozdelenie, naviazanie späť).
//   naviazaná:      stena.pom = {s, v, e?} – tvar z telies stien, e = posun od osi steny (+ k ľavému lícu; konce sa napájajú ďalej) (pokosy a uzly spolu so stenou), jeden kus
//   ručne upravená: stena.pom = {s, v, kusy: [{a, b, s, v, ka, kb}]} – vlastná os a→b (mm); ka / kb = smer čiary konca (pokos z rohu ostáva, rez je kolmý)
// Vlastník: tento súbor; zvonka idPom, idyPom, jePom, rozlozId, telesaPom, prevezmi, posunKus, koniecKus, rozdel, naviaz, platnaPom, POMURNICE [[kľúč, názov, {s, v}]…], pomPodStrechu(uloz) → {s, v} (predvolená podľa druhu strechy).
import {odcitaj, jednotkovy, kolmy, plus, skalar, priesecnik, dlzka} from './rovina.js';

const ODDEL = ':m';
// pomúrnica podľa druhu strechy (21. 12. používateľ: „145 × 45 pre väzníky, 140 × 140 pre klasiku“)
export const POMURNICE = [['vazniky', 'Väzníky', {s: 145, v: 45}], ['klasika', 'Klasika', {s: 140, v: 140}]], pomPodStrechu = uloz => ({...POMURNICE[uloz === 'krokva' ? 1 : 0][2]});
export const idPom = (w, i = 0) => w.id + ODDEL + i;
export const jePom = id => typeof id === 'string' && id.includes(ODDEL);
export const idyPom = w => !w.pom ? [] : w.pom.kusy ? w.pom.kusy.map((_, i) => idPom(w, i)) : [idPom(w)];
export const rozlozId = id => { const [stena, i] = id.split(ODDEL); return {stena, i: +i || 0}; };
const os = k => { const u = jednotkovy(odcitaj(k.b, k.a)); return {u, n: kolmy(u), L: dlzka(odcitaj(k.b, k.a))}; };

// teleso kusu: obdĺžnik okolo osi, konce na čiarach ka / kb
function telesoKusu(k) {
  const {u, n} = os(k), h = k.s / 2, koniec = (P, smer) => [-1, 1].map(zn => priesecnik(plus(k.a, n, zn * h), u, P, smer) || plus(P, n, zn * h));
  const [a1, a2] = koniec(k.a, k.ka || n), [b1, b2] = koniec(k.b, k.kb || n);
  return [a1, a2, b2, b1];
}
// všetky kusy pomúrnice steny w: [{id, B, s, v, kus}] (kus = null pri naviazanej); B pri naviazanej = teleso z telesaStien
export function telesaPom(w, telesoNaviazanej) {
  if (!w.pom) return [];
  if (!w.pom.kusy) return [{id: idPom(w), B: telesoNaviazanej, s: w.pom.s, v: w.pom.v, kus: null}];
  return w.pom.kusy.map((k, i) => ({id: idPom(w, i), B: telesoKusu(k), s: k.s, v: k.v, kus: k}));
}
// prvá ručná úprava: naviazaná pomúrnica sa prevezme ako vlastný kus (tvar aj pokosy ostanú, ako boli)
export function prevezmi(w, telesoNaviazanej) {
  if (!w.pom || w.pom.kusy) return;
  const u = jednotkovy(odcitaj(w.b, w.a)), L = dlzka(odcitaj(w.b, w.a)), B = telesoNaviazanej, t = p => skalar(odcitaj(p, w.a), u);
  const A = B.filter(p => t(p) < L / 2), Bk = B.filter(p => t(p) >= L / 2);
  const koniec = E => { const smer = jednotkovy(odcitaj(E[E.length - 1], E[0])); return {smer, P: priesecnik(w.a, u, E[0], smer) || E[0]}; };
  const ka = koniec(A), kb = koniec(Bk), zaokr = p => [Math.round(p[0]), Math.round(p[1])];
  w.pom.kusy = [{a: zaokr(ka.P), b: zaokr(kb.P), s: w.pom.s, v: w.pom.v, ka: ka.smer, kb: kb.smer}];
}
// posun kusu kolmo na os (+ = doľava od smeru a→b)
export function posunKus(k, d) { const {n} = os(k); k.a = plus(k.a, n, d).map(Math.round); k.b = plus(k.b, n, d).map(Math.round); }
// predĺženie konca 'a' | 'b' o d (− = skrátenie); kus nesmie zaniknúť
export function koniecKus(k, kon, d) {
  const {u, L} = os(k); if (L + d < 10) d = 10 - L;
  if (kon === 'a') k.a = plus(k.a, u, -d).map(Math.round); else k.b = plus(k.b, u, d).map(Math.round);
}
// rozdelenie kusu i vo vzdialenosti t od začiatku (predvolene v strede); rez kolmý na os
export function rozdel(w, i, t) {
  const k = w.pom && w.pom.kusy && w.pom.kusy[i]; if (!k) return false;
  const {u, n, L} = os(k), d = t == null ? L / 2 : t; if (!(d > 5 && d < L - 5)) return false;
  const X = plus(k.a, u, d).map(Math.round);
  w.pom.kusy.splice(i, 1, Object.assign({}, k, {b: X, kb: n}), Object.assign({}, k, {a: X.slice(), ka: n}));
  return true;
}
// rozmer kusov (k = 's' šírka, 'v' výška); naviazaná ostáva naviazaná
export function rozmerPom(prvky, ids, k, v) { for (const id of ids) { const {stena, i} = rozlozId(id), w = prvky.find(p => p.id === stena), x = w && w.pom && (w.pom.kusy ? w.pom.kusy[i] : w.pom); if (x) x[k] = v; } }
export function naviaz(w) { if (w.pom) delete w.pom.kusy; }
// kontrola pri načítaní súboru: chybné kusy sa zahodia (pomúrnica ostane naviazaná)
export function platnaPom(w) {
  const bod = p => Array.isArray(p) && p.length === 2 && p.every(Number.isFinite), smer = p => p == null || bod(p);
  if (w.pom && 'e' in w.pom && !(Number.isFinite(w.pom.e) && Math.abs(w.pom.e) < 1e5)) delete w.pom.e;      // posun od osi steny (mm, + = k ľavému lícu)
  if (w.pom && w.pom.rohy) { const r = w.pom.rohy; w.pom.rohy = Object.fromEntries(['a', 'b'].filter(k => r[k] === 'p' || r[k] === 's').map(k => [k, r[k]])); }      // voľba v rohu: 'p' predĺžená, 's' skrátená
  if (w.pom && w.pom.kusy && !(Array.isArray(w.pom.kusy) && w.pom.kusy.length && w.pom.kusy.every(k => k && bod(k.a) && bod(k.b) && k.s > 0 && k.v > 0 && smer(k.ka) && smer(k.kb)))) delete w.pom.kusy;
}
// zmazanie vybratých kusov pomúrnice (ids); naviazaná alebo posledný kus = stena bez pomúrnice
export function zmazPom(prvky, ids) {
  const P = [...ids].filter(jePom).map(rozlozId).sort((x, y) => y.i - x.i);
  for (const {stena, i} of P) { const w = prvky.find(p => p.id === stena); if (!w || !w.pom) continue;
    if (!w.pom.kusy || w.pom.kusy.length <= 1) w.pom = null; else w.pom.kusy.splice(i, 1); }
}
