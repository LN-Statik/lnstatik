// Prvok s obdĺžnikom okolo stredu (stĺp z dreva a betónu, pätka, komín, otvor v strope): bod v strede ho posúva, body na bokoch menia rozmer – protiľahlý bok ostáva na mieste, číslo = nový rozmer.
//   Boky sa ukážu, až keď je prvok na obrazovke dosť veľký, aby sa nemiešali so stredom (uchopyNaPloche.js, bok: true).
// Vlastník: tento súbor; zvonka uchopyObdlznika({stred (kľúč úchopu v strede), min (najmenší rozmer), boky?(p) → či sa dá meniť rozmer}) → {uchopy, navrhUchopu, popisUchopu} do rozhrania prvku (prvky.js).
import {lokalne} from '../model/otoceny.js';
import {plus, odcitaj, jednotkovy, skalar, dlzka} from '../model/rovina.js';

const mm = v => Math.round(v).toLocaleString('sk-SK'), cele = q => q.map(Math.round);
export const uchopyObdlznika = ({stred, min, boky = () => true}) => ({
  uchopy(p, z) { const jeden = (k, B, pevny, x) => ({id: p.id, k, bod: B, os: B.slice(), pevny, z, ...x}), S = jeden(stred, p.a.slice(), p.a.slice()); if (!boky(p)) return [S];
    const {bod} = lokalne(p), [l, w] = p.s; return [S, ...[['s1', l / 2, 0], ['s0', -l / 2, 0], ['k1', 0, w / 2], ['k0', 0, -w / 2]].map(([k, s, q]) => jeden(k, bod(s, q), bod(-s, -q), {bok: true}))]; },
  navrhUchopu(prvky, u, K, L) { const P = JSON.parse(JSON.stringify(prvky)), p = P.find(x => x.id === u.id); if (!p || !K) return P;
    if (u.k === stred) { p.a = cele(L != null ? plus(u.pevny, jednotkovy(odcitaj(K, u.pevny)), L) : K); return P; }
    const v = jednotkovy(odcitaj(u.bod, u.pevny)), d = Math.max(min, Math.round(L != null ? L : skalar(odcitaj(K, u.pevny), v))); p.s[u.k[0] === 's' ? 0 : 1] = d; p.a = cele(plus(u.pevny, v, d / 2)); return P; },
  popisUchopu(u, novy) { const p = novy.find(x => x.id === u.id); return !p ? '' : u.k === stred ? 'posun ' + mm(dlzka(odcitaj(p.a, u.pevny))) + ' mm' : mm(p.s[0]) + ' × ' + mm(p.s[1]); },
});
