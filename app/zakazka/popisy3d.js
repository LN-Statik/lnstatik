// Popisy prvkov v pôdoryse (značky stien a väzieb, prierez a raster stropu): písmo, farba a výber, čo sa napíše.
// Popisy dvoch podlaží nad sebou sa nepíšu cez seba: prednosť má aktívne podlažie, potom vyššie.
// Vlastník: tento súbor; zvonka PISMO (mm), kresliPopisy(c, aktívne podlažie) – c dáva model3d.js; popis v c.popisy = {q (text z model/znackyPrvkov.js), z (vrch prvku v mm), pd (podlažie)}.
import {textNaPloche} from './text3d.js';
import {odcitaj, skalar} from '../model/rovina.js';

export const PISMO = 220;
const FARBA = 0xD9C6A3, NAD = 100, SIRKA = 0.33;      // SIRKA = polovica šírky písmena k veľkosti písma
const ram = ({t, p, u, vp}) => { const d = [Math.cos(u), Math.sin(u)], n = [-d[1], d[0]]; return {s: [p[0] + n[0] * vp / 2, p[1] + n[1] * vp / 2], osi: [[d, vp * SIRKA * t.length], [n, vp / 2]]}; };
const cezSeba = (A, B) => { const e = odcitaj(B.s, A.s), dosah = (R, os) => R.osi.reduce((s, [o, r]) => s + Math.abs(skalar(o, os)) * r, 0); return [...A.osi, ...B.osi].every(([os]) => Math.abs(skalar(e, os)) < dosah(A, os) + dosah(B, os)); };

export function kresliPopisy(c, aktivne) {
  const viac = new Set(c.popisy.map(x => x.pd.id)).size > 1, L = viac ? [...c.popisy].sort((a, b) => (b.pd.id === aktivne.id) - (a.pd.id === aktivne.id) || b.pd.z - a.pd.z) : c.popisy, hotove = [];
  for (const {q, z, pd} of L) { if (viac) { const r = ram(q); if (hotove.some(h => h.pd !== pd.id && cezSeba(h.r, r))) continue; hotove.push({pd: pd.id, r}); }
    c.objekt(c.daj('z' + JSON.stringify([q, z]), () => { const o = textNaPloche(q, z + NAD, FARBA); o.userData.znacka = q.t; return o; })); }
}
