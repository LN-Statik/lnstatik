// Popisy prvkov v pôdoryse (značky stien a väzieb, prierez a raster stropu): písmo, farba a výber, čo sa napíše.
// Popisy dvoch podlaží nad sebou sa nepíšu cez seba: prednosť má aktívne podlažie, potom vyššie.
// Vlastník: tento súbor; zvonka PISMO (mm), kresliPopisy(c, aktívne podlažie) – c dáva model3d.js; popis v c.popisy = {q (text z model/znackyPrvkov.js), z (vrch prvku v mm), pd (podlažie)}.
import {textNaPloche} from './text3d.js';
import {naPlochu} from './farbyPlochy.js';
import {ramTextu, hlbka} from '../model/ramy.js';
import {sirkaTextu} from '../model/kresbaTvary.js';

export const PISMO = 220;
const FARBA = 0xD9C6A3, NAD = 100;      // mm nad vrchom prvku

export function kresliPopisy(c, aktivne) {
  const viac = new Set(c.popisy.map(x => x.pd.id)).size > 1, L = viac ? [...c.popisy].sort((a, b) => (b.pd.id === aktivne.id) - (a.pd.id === aktivne.id) || b.pd.z - a.pd.z) : c.popisy, hotove = [];
  for (const {q, z, pd} of L) { if (viac) { const r = ramTextu(q, sirkaTextu(q.t, q.vp)); if (hotove.some(h => h.pd !== pd.id && hlbka(h.r, r) > 0)) continue; hotove.push({pd: pd.id, r}); }
    c.objekt(c.daj('z' + JSON.stringify([q, z]), () => { const o = textNaPloche(q, z + NAD, naPlochu(FARBA)); o.userData.znacka = q.t; return o; })); }
}
