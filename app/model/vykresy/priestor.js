// 3D pohľad na výkrese: rovnobežné premietanie zo zadaného smeru (azimut a náklon v stupňoch ako kamera plochy). Tu sa počíta len rovina pohľadu a čo sa má zmestiť – všetko, čo 3D nakreslí, aj základy, nohy stien pod podlahou a vrstvy zo skladieb; obrázok kreslí app/vykresy/obraz3d.js.
// Vlastník: tento súbor (čistý výpočet); zvonka SMERY ([kľúč, názov, azimut, náklon]), osi3d(smer) → {p (doprava), h (hore), k (ku kamere)}, geometria3d(Z, {smer, skry, pd}) → geometria pohľadu s vyrez (zdroj.js).
import {obalBodov} from './tvary.js';
import {plochyListu} from './doskyListu.js';
import {druhTelesa} from '../murivo.js';
import {vrstvySteny} from '../oplastenie.js';
import {drevoStrechy} from '../latovanie.js';
import {vModeli, jeKladena} from '../latky.js';
import {odcitaj, jednotkovy, kolmy, plus} from '../rovina.js';

export const SMERY = [['ls', 'Spredu zľava', -135, 30], ['ps', 'Spredu sprava', -45, 30], ['pz', 'Zozadu sprava', 45, 30], ['lz', 'Zozadu zľava', 135, 30], ['s', 'Spredu', -90, 0], ['z', 'Zozadu', 90, 0], ['l', 'Zľava', 180, 0], ['p', 'Sprava', 0, 0]];
const RAD = Math.PI / 180;
export function osi3d([az, el]) { const a = az * RAD, e = el * RAD, ca = Math.cos(a), sa = Math.sin(a), ce = Math.cos(e), se = Math.sin(e); return {p: [-sa, ca, 0], h: [-se * ca, -se * sa, ce], k: [ce * ca, ce * sa, se]}; }

// krajné body telies v priestore (mm): zvislý hranol; kus dreva alebo dosky
const bodyHranola = k => k.B.flatMap(q => [[...q, k.z0], [...q, k.z1]]);
function bodyDreva(d) { const {P, U, V, N} = d.ram || {P: [...d.P, 0], U: [...d.u, 0], V: [0, 0, 1], N: [...d.n, 0]}; return [d.k0, d.k1].flatMap(k => d.B.map(([s, v]) => [0, 1, 2].map(i => P[i] + U[i] * s + V[i] * v + N[i] * k))); }
// vrstvy zo skladieb, ktoré sú v modeli – to isté, čo kreslí zakazka/oplastenie3d.js → [{p, druh, body}]; počítajú sa raz na zmenu modelu
function vrstvy(Z) {
  if (Z.vrstvy3d) return Z.vrstvy3d; const {m} = Z, {krov, strechy} = Z.telesa(), skladby = m.zadanie && m.zadanie.skladby || [], PRV = new Map(m.prvky.map(p => [p.id, p])), out = plochyListu(Z).map(q => ({p: PRV.get(q.id), druh: 'opl', body: q.obrysy.flatMap(B => bodyDreva({ram: q.ram, B, k0: q.k0, k1: q.k1}))}));
  const daj = (p, v, body) => { if (vModeli(v.k) && !jeKladena(v.k)) out.push({p, druh: v.b ? 'laty' : 'opl', body}); };
  for (const x of krov) if (x.p.typ === 'stena' && x.konce) for (const q of vrstvySteny(x, krov, skladby)) { const w = x.p, u = jednotkovy(odcitaj(w.b, w.a)), n = kolmy(u), z0 = Z.pd(w.pd).z; daj(w, q.v, bodyHranola({B: q.S.flatMap(s => [q.d0, q.d1].map(d => plus(plus(w.a, u, s), n, q.zn * d))), z0, z1: z0 + w.v})); }
  for (const {p} of strechy) { const s = p.skl && skladby.find(q => q.id === p.skl), P = Z.pd(p.pd); if (s) for (const {v, dreva} of drevoStrechy(p, P.z + P.h + (p.dz || 0), krov, s)) if (dreva.length) daj(p, v, dreva.flatMap(bodyDreva)); }
  return Z.vrstvy3d = out;
}
export function geometria3d(Z, {smer, skry, pd}) {
  const {p, h} = osi3d(smer), na = ([x, y, z]) => [x * p[0] + y * p[1] + z * p[2], x * h[0] + y * h[1] + z * h[2]], {hranoly, murivo, krov, strechy} = Z.telesa(), skryte = new Set(skry), je = q => pd == null || Z.pd(q.pd) === Z.pd(pd), B = [], druhy = new Set();
  const daj = (druh, prvok, body) => { if (!je(prvok)) return; druhy.add(druh); if (!skryte.has(druh)) for (const q of body()) B.push(na(q)); };
  for (const k of hranoly) daj(k.druh, k.w, () => [k, ...(k.casti || []).filter(q => q.pata)].flatMap(bodyHranola));
  for (const k of murivo) daj(druhTelesa(k), k.w, () => bodyHranola(k));
  for (const x of krov) if (x.dreva) daj(x.druh, x.p, () => x.dreva.flatMap(bodyDreva));
  for (const s of strechy) daj('strecha', s.p, () => s.plochy.flatMap(f => f.body));
  for (const v of vrstvy(Z)) daj(v.druh, v.p, () => v.body);
  if (!druhy.size) return {chyba: 'V modeli ešte nič nie je.'}; const o = obalBodov(B); return o ? {kusy: [], body: [], vyrez: o, druhy, krov} : {kusy: [], body: [], vyrez: [0, 0, 1000, 1000], druhy, krov};
}
