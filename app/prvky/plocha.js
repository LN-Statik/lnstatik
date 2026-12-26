// Prvok s vlastným obrysom na ploche (strop, základová doska…): kreslenie a úchopy. Klik dovnútra domu = celý dom, dva protiľahlé rohy (šírka, Tab, výška = presný rozmer) alebo klikaný obrys.
//   Klikaný obrys ukazuje len čiary a pri kurzore dĺžku strany; teleso sa ukáže, až keď sa uzavrie (24. 12. používateľ: „to obkreslenie bodmi základovej dosky vyzerá čudne“).
// Vlastník: tento súbor; zvonka kreslenieObrysu(postav(c, obrys, hotovo) → návrh | null) → {bezCiary, obrys, obdlznik, navrh, enter} (nástroj s voľbou sposob: 'obdl' | 'obrys'), sposobKreslenia(hodnota, daj) → riadok, UCHOPY_OBRYSU {uchopy, navrhUchopu, popisUchopu} (rohy a stredy hrán p.body), cieleObrysu(p, z) (prichytenie), rozmery(obrys) → text.
import {seg, dole} from '../zakazka/polia.js';
import {plus, odcitaj, jednotkovy, kolmy, skalar, dlzka} from '../model/rovina.js';
import {krizi} from '../model/rohObrysu.js';

const mm = v => Math.round(v).toLocaleString('sk-SK'), r = q => q.map(Math.round), stred = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
export const rozmery = B => [0, 1].map(i => { const X = B.map(q => q[i]); return mm(Math.max(...X) - Math.min(...X)); }).join(' × ');
export const sposobKreslenia = (hodnota, daj) => dole(seg('Kreslí sa', hodnota, [['obdl', 'Dva rohy'], ['obrys', 'Obrys']], daj, 'data-sposob'));
const KRIZI = {chyba: 'Obrys by sa krížil sám so sebou.'}, uzavri = (postav, c, B) => krizi(B) ? KRIZI : postav(c, B, true);
export const kreslenieObrysu = postav => ({
  bezCiary: o => o.sposob === 'obdl', obrys: o => o.sposob === 'obrys', obdlznik: o => o.sposob === 'obdl',
  navrh(c, body, K) {
    if (c.o.sposob === 'obdl') { const a = body[0], dom = !a && c.dom(); return a ? postav(c, [a, [K[0], a[1]], K, [a[0], K[1]]], true) : dom ? postav(c, dom, true) : null; }
    if (!body.length) return null; if (body.length > 2 && dlzka(odcitaj(K, body[0])) < 1) return uzavri(postav, c, body);
    const L = dlzka(odcitaj(K, body[body.length - 1])); return krizi(body.concat([K]), false) ? KRIZI : {popis: mm(L) + ' mm'};
  },
  enter: (c, body) => c.o.sposob === 'obrys' && body.length > 2 ? uzavri(postav, c, body) : null,
});
export const UCHOPY_OBRYSU = {      // rohy (r0…) a stredy hrán (h0…)
  uchopy: (p, z) => p.body.flatMap((q, i, B) => { const w = B[(i + 1) % B.length], S = stred(q, w); return [{id: p.id, k: 'r' + i, bod: q.slice(), os: q, pevny: B[(i + B.length - 1) % B.length].slice(), z}, {id: p.id, k: 'h' + i, bod: S, os: S.slice(), pevny: S.slice(), z}]; }),
  navrhUchopu(prvky, u, K, L) {
    const P = JSON.parse(JSON.stringify(prvky)), p = P.find(x => x.id === u.id); if (!p || !K) return P; const i = +u.k.slice(1), j = (i + 1) % p.body.length;
    if (u.k[0] === 'r') { p.body[i] = r(L != null ? plus(u.pevny, jednotkovy(odcitaj(K, u.pevny)), L) : K); return P; }
    const [a, b] = [p.body[i], p.body[j]], v = kolmy(jednotkovy(odcitaj(b, a))), d0 = skalar(odcitaj(K, u.bod), v), d = L != null ? (Math.sign(d0) || 1) * L : d0; p.body[i] = r(plus(a, v, d)); p.body[j] = r(plus(b, v, d)); return P;
  },
  popisUchopu(u, novy) {      // roh: dĺžky oboch strán, ktoré v ňom končia; hrana: o koľko sa posunula
    const p = novy.find(x => x.id === u.id); if (!p) return ''; const B = p.body, n = B.length, i = +u.k.slice(1), d = (a, b) => dlzka(odcitaj(a, b)); if (u.k[0] === 'r') return mm(d(B[i], B[(i + n - 1) % n])) + ' | ' + mm(d(B[i], B[(i + 1) % n])) + ' mm';
    const a = B[i], b = B[(i + 1) % n]; return 'posun ' + mm(Math.abs(skalar(odcitaj(stred(a, b), u.bod), kolmy(jednotkovy(odcitaj(b, a)))))) + ' mm';
  },
};
export function cieleObrysu(p, z) { const H = p.body.map((q, i, B) => [q, B[(i + 1) % B.length], z]); return {body: H.flatMap(([q, w]) => [[...q, z, 'koncove'], [...stred(q, w), z, 'stredy']]), hrany: H}; }
