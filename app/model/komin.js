// Komín: zvislý hranol od podlahy po výšku nad strechou. Odstup od dreva je číslo prvku; krokvy v jeho mieste preruší výmena (vymena.js), ktorú vloží používateľ.
//   prvok {id: 'ko1', typ: 'komin', pd, hl, a: [x, y] (stred), s: [šírka po smere u, hĺbka], u (otočenie, °), od? (spodok nad podlahou), nad? 'h' (hrebeň) | 's' (strecha pri komíne) – odkiaľ sa výška meria, v? (o koľko je vrch vyššie), odstup, vym? (vymena.js)}
//   Bez vlastných čísel (KROV.md): strecha nad 20° → 650 mm nad hrebeňom, inak 1 000 mm nad strechou pri komíne.
// Vlastník: tento súbor (čistý výpočet); rozhranie: prvky.js. Zvonka KOMIN, KOMIN0 (predvolené hodnoty), NAD (predvolené výšky), vyskaKomina(p, podlažie, Pk) → {z0, z1, nad ('h' | 's' – platí), v (platí)}.
import {podklady} from './podklad.js';
import {rovinaNad} from './nadvaznost.js';
import {otvory, obrysKomina, vyskaV} from './otvorStrechy.js';
import {kusyVymen, platnaVymena} from './vymena.js';
import {typKrovu, krokvaVedla} from './krov.js';
import {STLP} from './stlp.js';

export const KOMIN0 = {s: [400, 400], u: 0, odstup: 50}, NAD = {h: 650, s: 1000};
const STRMA = Math.tan(20 * Math.PI / 180), RAD = Math.PI / 180, kladne = v => Number.isFinite(v) && v > 0;
export function vyskaKomina(p, pd, Pk) {
  const nad = Pk.strechaNad(p.pd, p.a, [1, 0], -1, 1), z0 = pd.z + (p.od || 0), v = od => p.v == null ? NAD[od] : p.v; if (!nad) return {z0, z1: pd.z + pd.h + v('s'), nad: 's', v: v('s')};      // bez strechy od vrchu stien
  const R = [p.a, ...obrysKomina(p)].map(q => [q, rovinaNad(nad.plochy, q)]).filter(q => q[1]), od = p.nad || (R.some(q => Math.hypot(q[1][0], q[1][1]) > STRMA) ? 'h' : 's');
  return {z0, z1: Math.max(...(od === 'h' ? nad.plochy.flatMap(f => f.body.map(q => q[2])) : R.map(([q, r]) => vyskaV(r, q)))) + v(od), nad: od, v: v(od)};
}

export const KOMIN = {
  typ: 'komin', vReze: true, hranica: true, pred: 'ko', meno: 'komín', druhy: [['komin', 'komíny', 'Stavba', 'komin']],
  platny(p) {
    if (!Array.isArray(p.a) || !p.a.every(Number.isFinite) || !Array.isArray(p.s) || p.s.length !== 2 || !p.s.every(kladne)) return false;
    if (!Number.isFinite(p.u)) p.u = 0; if (!Number.isFinite(p.od) || !p.od) delete p.od; if (p.nad !== 'h' && p.nad !== 's') delete p.nad; if (!Number.isFinite(p.v)) delete p.v; if (!Number.isFinite(p.odstup) || p.odstup < 0) p.odstup = KOMIN0.odstup; platnaVymena(p); return true;
  },
  body: STLP.body, otoc: STLP.otoc, zrkadli: STLP.zrkadli,
  dreva: (prvky, typy, podlazia, V) => { const K = prvky.filter(p => p.typ === 'komin'); if (!K.length) return []; const Pk = podklady(prvky, podlazia);
    return K.flatMap(p => { const {z0, z1} = vyskaKomina(p, Pk.pd(p.pd), Pk), k = p.s[0] / 2, u = [Math.cos(p.u * RAD), Math.sin(p.u * RAD)], n = [-u[1], u[0]], zaklad = {p, u, n, sirka: p.s[1], mat: 'tehla'}; if (z1 - z0 < 1) return [{...zaklad, chyba: 'Komín nemá výšku.', dreva: []}];
      return [{...zaklad, tvar: {S: [-k, k], H: [[-k, z1], [k, z1]], z0}, dreva: [{meno: 'komín', P: p.a, u, n, B: [[-k, z0], [k, z0], [k, z1], [-k, z1]], k0: -p.s[1] / 2, k1: p.s[1] / 2}]}, ...(p.vym ? kusyVymen(otvory([p], typKrovu(typy), Pk), V, p, (...a) => krokvaVedla(prvky, typy, podlazia, ...a)) : [])]; }); },
};
