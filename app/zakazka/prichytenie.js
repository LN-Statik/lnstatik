// Prichytenie (21. 12. používateľ: „nech viem chytať hocaké rohové a stredové body… nevedel som chytiť rohy pomúrnice“):
// body a hrany viditeľných prvkov, každý vo svojej výške (v 3D sa chytá tam, kde ho vidno; v 2D splynú).
//   koncove = konce osí a rohy telies (steny dole aj hore, pomúrnica, strecha, kresba), stredy = stredy hrán (a stred kruhu),
//   hrany = bod na čiare (líca a osi stien, hrany pomúrnice, kresba).
// Vlastník: tento súbor; zvonka TYPY_PRICHYTENIA, prichytenie(prvky, {viditelny, podlazie, bez}) → {body: [[x, y, z, druh]…], hrany: [[P, Q, z]…]}.
import {telesaStien} from '../model/steny.js';
import {telesaPom} from '../model/pomurnica.js';
import {ciaryKresby, jeKresba} from '../model/kresba.js';

export const TYPY_PRICHYTENIA = [['koncove', 'Koncové body a rohy'], ['stredy', 'Stredy'], ['hrany', 'Na čiaru']];

const hranyObrysu = (B, zavrety = true) => B.slice(0, zavrety ? B.length : B.length - 1).map((P, i) => [P, B[(i + 1) % B.length]]);
const stred = ([P, Q]) => [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2];

// viditelny(prvok, druh), podlazie(id) → {z, h}; bez = id prvkov, ktorých hrany sa nechytajú (práve upravovaný)
export function prichytenie(prvky, {viditelny, podlazie, bez = new Set()}) {
  const body = [], hrany = [];
  const pridaj = (B, z, zavrety = true, chytatHrany = true, id = null) => {
    for (const P of B) body.push([P[0], P[1], z, 'koncove']);
    for (const H of hranyObrysu(B, zavrety)) { const S = stred(H); body.push([S[0], S[1], z, 'stredy']); if (chytatHrany && !bez.has(id)) hrany.push([H[0], H[1], z]); }
  };
  const steny = prvky.filter(p => p.typ === 'stena' && viditelny(p, 'stena')), T = telesaStien(steny);
  for (const w of steny) {
    const z0 = podlazie(w.pd).z, z1 = z0 + w.v, t = T.get(w.id);
    pridaj([w.a, w.b], z0, false, true, w.id);      // os
    pridaj(t.stena, z0, true, true, w.id); pridaj(t.stena, z1, true, false);      // telo dole (s hranami) a koruna
    for (const k of telesaPom(w, t.pom)) { pridaj(k.B, z1, true, false); pridaj(k.B, z1 + k.v, true, false); }      // pomúrnica (spodok a vrch)
  }
  for (const r of prvky) {
    if (r.typ === 'strecha' && viditelny(r, 'strecha')) { const pd = podlazie(r.pd); pridaj(r.body, pd.z + pd.h + (r.dz || 0), true, false); }
    if (jeKresba(r) && viditelny(r, r.typ)) {
      const z = podlazie(r.pd).z;
      if (r.typ === 'kruh') { body.push([r.s[0], r.s[1], z, 'stredy']); for (const [dx, dy] of [[1, 0], [0, 1], [-1, 0], [0, -1]]) body.push([r.s[0] + dx * r.r, r.s[1] + dy * r.r, z, 'koncove']); }
      const [B, zav] = ciaryKresby(r);
      if (r.typ === 'kruh') { if (!bez.has(r.id)) hrany.push(...hranyObrysu(B, true).map(([P, Q]) => [P, Q, z])); }
      else pridaj(B, z, zav, true, r.id);
    }
  }
  return {body, hrany};
}
