// Spoje na výkrese: značky v pôdoryse a riadky tabuliek (spoje, spojovací materiál). Tvar značky, poloha aj počty sú tie isté ako na ploche (app/spoje/); výsledok výpočtu dodá obrazovka výkresov (Z.spoje).
//   Na papieri má značka stranu STRANA v mierke pohľadu, vždy medzi NAJMENSIA a NAJVACSIA mm. Pozadie nemá – krov pod ňou ostane vidno (23. 12. používateľ: „pri symboloch nedaj to biele pozadie, zakrýva to veľkú časť strechy“). Čiernobielo je čierna, farebne vo svojej farbe; číslo pri nej je vždy vodorovne.
// Vlastník: tento súbor (čistý výpočet); zvonka maSpoje(Z, pd), znackySpojov(Z, pohľad) → {L: [{x, y, uhol, kod, d, cislo, kam}…], strana, body, r, cisla (kde značky a ich čísla ležia – miestaZnaciek.js)} (mm modelu), tvaryZnacky(detail, číslo, stred, strana, {uhol °, styl, m, kam (miesto čísla okolo)}) → [tvary], tvarySpojov(pohľad, znackySpojov, styl) → [tvary] (rovina pohľadu, mm modelu), riadkySpojov(Z, pd) → [{d, cislo, n, zlozenie, ks}], riadkyMaterialu(Z, pd) → [{n, ks}].
import {polohy, miestaCisel, STRANA, VELKOST, POLOVICA} from '../../spoje/polohy.js';
import {znacka, rozlis, dosahZnacky, stredCisla} from '../../spoje/znacky.js';
import {ramPasu} from '../ramy.js';
import {detail, popisObsahu} from '../../spoje/detaily.js';
import {vypis} from '../../spoje/vypis.js';
import {cesta, text, naPapier} from './tvary.js';
import {em, sirka} from './pismo.js';

const NAJMENSIA = 3.4, NAJVACSIA = 8, CISLO = 1.8, SEDA = '#A6A6A6';      // mm na papieri: štvorec značky, výška čísla pri nej
const spojePodlazia = (Z, pd) => Z.spoje ? Z.m.prvky.filter(p => p.typ === 'spoj' && Z.spoje.spoje[p.id] && Z.tlaci(p) && (pd == null || Z.pd(p.pd) === Z.pd(pd))) : [];
export const maSpoje = (Z, pd) => spojePodlazia(Z, pd).length > 0;
const svetlejsia = f => '#' + [1, 3, 5].map(i => Math.round(255 - (255 - parseInt(f.slice(i, i + 2), 16)) * 0.45).toString(16).padStart(2, '0')).join('');

// m = koľko mm roviny je mm papiera (hrúbka čiar je vždy na papieri)
export function tvaryZnacky(d, cislo, [x, y], strana, {uhol = 0, styl = 'cb', m = 1, kam = 0} = {}) {
  const z = znacka(d), u = uhol * Math.PI / 180, c = Math.cos(u), s = Math.sin(u), k = strana / 20, rovno = ([a, b]) => [x + (a - 10) * k, y + (10 - b) * k], bod = B => { const [p, q] = rovno(B); return [x + (p - x) * c - (q - y) * s, y + (p - x) * s + (q - y) * c]; }, w = v => v * k / m, f = styl === 'farba' ? naPapier(z.farba) : '#000000';
  return [...(z.plochy.length ? [cesta(z.plochy.map(B => B.map(bod)), {zav: true, v: z.kryt < 1 ? (styl === 'farba' ? svetlejsia(f) : SEDA) : f})] : []), ...(z.obrysy.length ? [cesta(z.obrysy.map(B => B.map(bod)), {zav: true, w: w(1.8), f})] : []), ...(z.ciary.length ? [cesta(z.ciary.map(B => B.map(bod)), {w: w(z.sirka), f})] : []), ...(cislo ? [cisloPri(d, cislo, [x, y], strana, m, kam)] : [])];
}
const rozmer = (cislo, m) => [sirka(cislo, em(CISLO), 600) * m, CISLO * m], dosah = (d, strana) => dosahZnacky(d) * strana / 20;
function cisloPri(d, cislo, [x, y], strana, m, kam) { const [w, h] = rozmer(cislo, m), [a, b] = stredCisla(kam, [w, h], dosah(d, strana)); return text(cislo, [x + a, y + b - h / 2], em(CISLO), {zar: 'stred', rez: 600}); }
const cislaKodov = (Z, P) => rozlis([...new Set(P.map(p => p.kod))].sort().map(k => detail(Z.m, k)).filter(Boolean));
export function znackySpojov(Z, v) {
  const strana = Math.max(NAJMENSIA, Math.min(NAJVACSIA, STRANA / v.m)) * v.m, hore = v.rez == null ? Infinity : Z.pd(v.pd).z + v.rez, P = spojePodlazia(Z, v.pd), cisla = cislaKodov(Z, P), L = polohy(Z.spoje, P, {velkost: strana * VELKOST / STRANA}).filter(q => q.z <= hore).map(q => ({...q, d: detail(Z.m, q.kod), cislo: cisla.get(q.kod) || ''})).filter(q => q.d);      // v reze len spoje pod rovinou rezu
  miestaCisel(L, {pol: strana * POLOVICA, cislo: q => q.cislo ? {r: dosah(q.d, strana), m: rozmer(q.cislo, v.m)} : null, dreva: Z.telesa().krov.filter(x => x.tvar && x.p.a && x.sirka && Z.pd(x.p.pd) === Z.pd(v.pd)).map(x => ({R: ramPasu(x)}))}); return {L, strana, body: L.map(q => [q.x, q.y, q.uhol]), r: strana * POLOVICA, cisla: L.filter(q => q.ramC).map(q => q.ramC)};
}
export const tvarySpojov = (v, {L, strana}, styl) => L.flatMap(q => tvaryZnacky(q.d, q.cislo, [q.x, q.y], strana, {uhol: q.uhol, styl, m: v.m, kam: q.kam}));
const zaVyber = (Z, pd) => vypis({...Z.m, prvky: spojePodlazia(Z, pd)}, Z.spoje || {spoje: {}});
export function riadkySpojov(Z, pd) { const cisla = cislaKodov(Z, spojePodlazia(Z, pd)); return zaVyber(Z, pd).detaily.map(q => { const d = detail(Z.m, q.kod); return {d, cislo: cisla.get(q.kod), n: q.n, zlozenie: popisObsahu(d), ks: q.ks}; }); }
export const riadkyMaterialu = (Z, pd) => zaVyber(Z, pd).material.flatMap(x => x.polozky.map(q => ({n: q.n, ks: q.ks})));
