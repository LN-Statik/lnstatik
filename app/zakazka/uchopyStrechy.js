// Úchopy strešnej roviny (21. 12. používateľ: „úchopy rohov a hrán“): roh ('r<i>') sa posúva voľne, hrana ('h<i>') sa posúva kolmo
// (oba jej rohy), okraj ('p<i>') mení presah strany (návrh v presahy.js); roh pustený na susedný roh sa s ním zlúči (bod sa uberie). Bod sa pridá tlačidlom pri hrane v pravom paneli (pridajBod).
//   Body sú na streche vo výške, v akej v tom mieste naozaj je (strana s vlastnou výškou, štít).
// Vlastník: tento súbor; zvonka uchopyStrechy(strecha, z, plochy) → [{id, k, bod, os, pevny, z, strecha}], navrhStrechy(prvky, u, K, dlzka), popisStrechy(u, novy), pridajBod(strecha, i).
import {odcitaj, jednotkovy, kolmy, skalar, plus, rovnake, dlzka} from '../model/rovina.js';
import {presahHrany, uprat} from '../model/strecha.js';
import {rovinaNad} from '../model/nadvaznost.js';
import {bodPresahu} from './presahy.js';

const stred = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
export function uchopyStrechy(s, z0, plochy) {
  const B = s.body, n = B.length, vyska = p => { const r = rovinaNad(plochy, p); return r ? r[0] * p[0] + r[1] * p[1] + r[2] : z0; };
  return B.flatMap((p, i) => { const q = B[(i + 1) % n], smer = kolmy(jednotkovy(odcitaj(q, p)));
    return [{id: s.id, k: 'r' + i, bod: p, os: p, pevny: B[(i - 1 + n) % n], z: vyska(p), strecha: true}, {id: s.id, k: 'h' + i, bod: stred(p, q), os: stred(p, q), pevny: stred(p, q), z: vyska(stred(p, q)), smer, strecha: true},
      ...(presahHrany(s, i) > 0 ? [bodPresahu(s, i, z0)].map(b => ({id: s.id, k: 'p' + i, bod: [b[0], b[1]], os: [b[0], b[1]], pevny: stred(p, q), z: b[2], smer, strecha: true})) : [])]; });      // presah 0 = okraj je na hrane, zadá sa číslom
}
export function navrhStrechy(prvky, u, K, dl) {
  const P = JSON.parse(JSON.stringify(prvky)), s = P.find(x => x.id === u.id); if (!s || !K) return P;
  const P0 = s.body.map(b => b.slice());
  const n = s.body.length, i = +u.k.slice(1), r = p => p.map(Math.round);
  if (u.k[0] === 'r') {
    const C = dl != null ? plus(u.pevny, jednotkovy(odcitaj(K, u.pevny)), dl) : K; s.body[i] = r(C);
    const j = [(i - 1 + n) % n, (i + 1) % n].find(j => rovnake(s.body[j], s.body[i], 1));      // roh na susednom rohu = zlúčiť
    if (j != null && n > 3) { s.body.splice(i, 1); s.hrany.splice(j === (i - 1 + n) % n ? i : (i - 1 + n) % n, 1); }
  } else {
    const a = s.body[i], b = s.body[(i + 1) % n], nr = kolmy(jednotkovy(odcitaj(b, a))), d0 = skalar(odcitaj(K, u.bod), nr), d = dl != null ? Math.sign(d0 || 1) * dl : d0;
    s.body[i] = r(plus(a, nr, d)); s.body[(i + 1) % n] = r(plus(b, nr, d));
  }
  uprat(s, P0); return P;
}
export function popisStrechy(u, novy) {
  const s = novy.find(x => x.id === u.id); if (!s) return '';
  const i = +u.k.slice(1), mm = v => Math.round(v).toLocaleString('sk-SK') + ' mm';
  if (u.k[0] === 'p') return 'presah ' + mm(presahHrany(s, i));
  if (u.k[0] === 'r') return s.body[i] ? mm(dlzka(odcitaj(s.body[i], u.pevny))) : '';
  const n = s.body.length, a = s.body[i], b = s.body[(i + 1) % n]; return 'posun ' + mm(Math.abs(skalar(odcitaj(stred(a, b), u.bod), kolmy(jednotkovy(odcitaj(b, a))))));
}
// nový bod v strede hrany i (hrana sa rozdelí, obe časti majú jej sklon / štít)
export function pridajBod(s, i) {
  const n = s.body.length, a = s.body[i], b = s.body[(i + 1) % n];
  s.body.splice(i + 1, 0, stred(a, b).map(Math.round)); s.hrany.splice(i + 1, 0, Object.assign({}, s.hrany[i]));
}
