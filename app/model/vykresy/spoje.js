// Spoje na výkrese: značky v pôdoryse a riadky tabuliek (spoje, spojovací materiál). Tvar značky, poloha aj počty sú tie isté ako na ploche (app/spoje/); výsledok výpočtu dodá obrazovka výkresov (Z.spoje).
//   Na papieri má značka stranu STRANA v mierke pohľadu, vždy medzi NAJMENSIA a NAJVACSIA mm; pod ňou je biely krúžok, aby ju čiary krovu neprekrývali. Čiernobielo je čierna, farebne vo svojej farbe; číslo pri nej je vždy vodorovne.
// Vlastník: tento súbor (čistý výpočet); zvonka maSpoje(Z, pd), znackySpojov(Z, pohľad) → {L: [{x, y, uhol, kod}…], strana, body, r} (kde značky ležia, mm modelu), tvaryZnacky(detail, číslo, stred, strana, {uhol °, styl, m}) → [tvary], tvarySpojov(Z, pohľad, znackySpojov, styl) → [tvary] (rovina pohľadu, mm modelu), riadkySpojov(Z, pd) → [{d, cislo, n, zlozenie, ks}], riadkyMaterialu(Z, pd) → [{n, ks}].
import {polohy} from '../../spoje/polohy.js';
import {znacka, rozlis, CISLO_SIRKA} from '../../spoje/znacky.js';
import {detail, popisObsahu} from '../../spoje/detaily.js';
import {vypis} from '../../spoje/vypis.js';
import {cesta, kruznica, naPapier} from './tvary.js';

const STRANA = 340, SYMBOL = 240 / 340, NAJMENSIA = 4.6, NAJVACSIA = 8, POD_NOU = 0.43, SEDA = '#A6A6A6';      // mm modelu; podiel, ktorý značka zo štvorca naozaj zaberá; mm na papieri
const spojePodlazia = (Z, pd) => Z.spoje ? Z.m.prvky.filter(p => p.typ === 'spoj' && Z.spoje.spoje[p.id] && Z.tlaci(p) && (pd == null || Z.pd(p.pd) === Z.pd(pd))) : [];
export const maSpoje = (Z, pd) => spojePodlazia(Z, pd).length > 0;
const svetlejsia = f => '#' + [1, 3, 5].map(i => Math.round(255 - (255 - parseInt(f.slice(i, i + 2), 16)) * 0.45).toString(16).padStart(2, '0')).join('');

// m = koľko mm roviny je mm papiera (hrúbka čiar je vždy na papieri)
export function tvaryZnacky(d, cislo, [x, y], strana, {uhol = 0, styl = 'cb', m = 1} = {}) {
  const z = znacka(d, cislo), u = uhol * Math.PI / 180, c = Math.cos(u), s = Math.sin(u), k = strana / 20, rovno = ([a, b]) => [x + (a - 10) * k, y + (10 - b) * k], bod = B => { const [p, q] = rovno(B); return [x + (p - x) * c - (q - y) * s, y + (p - x) * s + (q - y) * c]; }, w = v => v * k / m, f = styl === 'farba' ? naPapier(z.farba) : '#000000';
  return [cesta([kruznica([x, y], strana * POD_NOU, 32)], {zav: true, v: '#FFFFFF'}), ...(z.plochy.length ? [cesta(z.plochy.map(B => B.map(bod)), {zav: true, v: z.kryt < 1 ? (styl === 'farba' ? svetlejsia(f) : SEDA) : f})] : []), ...(z.obrysy.length ? [cesta(z.obrysy.map(B => B.map(bod)), {zav: true, w: w(1.8), f})] : []), ...(z.ciary.length ? [cesta(z.ciary.map(B => B.map(bod)), {w: w(z.sirka), f})] : []), ...(z.cislo ? [cesta(z.cislo.map(B => B.map(rovno)), {w: w(CISLO_SIRKA), f: '#000000'})] : [])];
}
const cislaKodov = (Z, P) => rozlis([...new Set(P.map(p => p.kod))].sort().map(k => detail(Z.m, k)).filter(Boolean));
export function znackySpojov(Z, v) {
  const strana = Math.max(NAJMENSIA, Math.min(NAJVACSIA, STRANA / v.m)) * v.m, hore = v.rez == null ? Infinity : Z.pd(v.pd).z + v.rez, L = polohy(Z.spoje, spojePodlazia(Z, v.pd), {velkost: strana * SYMBOL}).filter(q => q.z <= hore);      // v reze len spoje pod rovinou rezu
  return {L, strana, body: L.map(q => [q.x, q.y]), r: strana * POD_NOU};
}
export function tvarySpojov(Z, v, {L, strana}, styl) { const cisla = cislaKodov(Z, spojePodlazia(Z, v.pd)); return L.flatMap(q => { const d = detail(Z.m, q.kod); return d ? tvaryZnacky(d, cisla.get(q.kod), [q.x, q.y], strana, {uhol: q.uhol, styl, m: v.m}) : []; }); }
const zaVyber = (Z, pd) => vypis({...Z.m, prvky: spojePodlazia(Z, pd)}, Z.spoje || {spoje: {}});
export function riadkySpojov(Z, pd) { const cisla = cislaKodov(Z, spojePodlazia(Z, pd)); return zaVyber(Z, pd).detaily.map(q => { const d = detail(Z.m, q.kod); return {d, cislo: cisla.get(q.kod), n: q.n, zlozenie: popisObsahu(d), ks: q.ks}; }); }
export const riadkyMaterialu = (Z, pd) => zaVyber(Z, pd).material.flatMap(x => x.polozky.map(q => ({n: q.n, ks: q.ks})));
