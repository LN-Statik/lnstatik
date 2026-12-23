// 3D pohľad na výkrese: rovnobežné premietanie zo zadaného smeru (azimut a náklon v stupňoch ako kamera plochy). Tu sa počíta len rovina pohľadu a čo sa má zmestiť; obrázok kreslí app/vykresy/obraz3d.js.
// Vlastník: tento súbor (čistý výpočet); zvonka SMERY ([kľúč, názov, azimut, náklon]), osi3d(smer) → {p (doprava), h (hore), k (ku kamere)}, geometria3d(Z, {smer, skry, pd}) → geometria pohľadu s vyrez (zdroj.js).
import {obalBodov} from './tvary.js';

export const SMERY = [['ls', 'Spredu zľava', -135, 30], ['ps', 'Spredu sprava', -45, 30], ['pz', 'Zozadu sprava', 45, 30], ['lz', 'Zozadu zľava', 135, 30], ['s', 'Spredu', -90, 0], ['z', 'Zozadu', 90, 0], ['l', 'Zľava', 180, 0], ['p', 'Sprava', 0, 0]];
const RAD = Math.PI / 180;
export function osi3d([az, el]) { const a = az * RAD, e = el * RAD, ca = Math.cos(a), sa = Math.sin(a), ce = Math.cos(e), se = Math.sin(e); return {p: [-sa, ca, 0], h: [-se * ca, -se * sa, ce], k: [ce * ca, ce * sa, se]}; }

export function geometria3d(Z, {smer, skry, pd}) {
  const {p, h} = osi3d(smer), na = ([x, y, z]) => [x * p[0] + y * p[1] + z * p[2], x * h[0] + y * h[1] + z * h[2]], {hranoly, krov, strechy} = Z.telesa(), skryte = new Set(skry), je = q => pd == null || Z.pd(q.pd) === Z.pd(pd), B = [], druhy = new Set();
  const daj = (druh, prvok, body) => { if (!je(prvok)) return; druhy.add(druh); if (!skryte.has(druh)) B.push(...body().map(na)); };
  for (const k of hranoly) daj(k.druh, k.w, () => k.B.flatMap(q => [[...q, k.z0], [...q, k.z1]]));
  for (const x of krov) if (x.dreva) daj(x.p.typ, x.p, () => x.dreva.flatMap(d => d.ram ? [d.k0, d.k1].flatMap(t => d.B.map(([s, v]) => [0, 1, 2].map(i => d.ram.P[i] + d.ram.U[i] * s + d.ram.V[i] * v + d.ram.N[i] * t))) : [d.k0, d.k1].flatMap(t => d.B.map(([s, z]) => [d.P[0] + d.u[0] * s + d.n[0] * t, d.P[1] + d.u[1] * s + d.n[1] * t, z]))));
  for (const s of strechy) daj('strecha', s.p, () => s.plochy.flatMap(f => f.body));
  if (!druhy.size) return {chyba: 'V modeli ešte nič nie je.'}; const o = obalBodov(B); return o ? {kusy: [], body: [], vyrez: o, druhy, krov} : {kusy: [], body: [], vyrez: [0, 0, 1000, 1000], druhy, krov};
}
