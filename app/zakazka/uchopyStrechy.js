// Úchopy strešnej roviny (21. 12. používateľ: „úchopy rohov a hrán“): roh ('r<i>') sa posúva voľne, hrana ('h<i>') sa posúva kolmo
// (oba jej rohy), okraj ('p<i>') mení presah strany (návrh v presahy.js); roh pustený na susedný roh sa s ním zlúči (bod sa uberie). Bod sa pridá tlačidlom pri hrane v pravom paneli (pridajBod).
// Vlastník: tento súbor; uprat(s) = zbytočné body obrysu preč; zvonka uchopyStrechy(strecha, z) → [{id, k, bod, os, pevny, z, strecha}], navrhStrechy(prvky, u, K, dlzka), popisStrechy(u, novy), pridajBod(strecha, i).
import {odcitaj, jednotkovy, kolmy, skalar, plus, rovnake, dlzka} from '../model/rovina.js';
import {presahHrany} from '../model/strecha.js';
import {bodPresahu} from './presahy.js';

const stred = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
export function uchopyStrechy(s, z) {
  const B = s.body, n = B.length;
  return B.flatMap((p, i) => { const q = B[(i + 1) % n];
    return [{id: s.id, k: 'r' + i, bod: p, os: p, pevny: B[(i - 1 + n) % n], z, strecha: true}, {id: s.id, k: 'h' + i, bod: stred(p, q), os: stred(p, q), pevny: stred(p, q), z, strecha: true},
      ...(presahHrany(s, i) > 0 ? [bodPresahu(s, i, z)].map(b => ({id: s.id, k: 'p' + i, bod: [b[0], b[1]], os: [b[0], b[1]], pevny: stred(p, q), z: b[2], strecha: true})) : [])]; });      // presah 0 = okraj je na hrane, zadá sa číslom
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
// bod, ktorý po úprave leží na priamke medzi susedmi (alebo na susednom bode) a obe jeho hrany majú rovnaké nastavenie, odpadne
// (21. 12. používateľ: „posunul som ju a teraz mám navyše body, ktoré by nemuseli byť“)
const rovnakaHrana = (x, y) => x.d === y.d && (x.d === 'stit' || x.u === y.u) && (x.d !== 'polvalba' || (x.pv || 0) === (y.pv || 0)) && x.p === y.p;
// (len body pri tom, čo sa práve posunulo – ručne pridaný bod na rovnej hrane inde ostane)
export function uprat(s, povodne = null) {
  const pohnuty = B => !povodne || !povodne.some(Q => Q[0] === B[0] && Q[1] === B[1]);
  for (let zmena = true; zmena && s.body.length > 3;) { zmena = false; const n = s.body.length;
    for (let i = 0; i < n; i++) { if (![(i - 1 + n) % n, i, (i + 1) % n].some(j => pohnuty(s.body[j]))) continue; const A = s.body[(i - 1 + n) % n], B = s.body[i], C = s.body[(i + 1) % n], h = (i - 1 + n) % n;
      const u = odcitaj(B, A), v = odcitaj(C, B), lu = Math.hypot(...u), lv = Math.hypot(...v);
      const navyse = lu < 1 || lv < 1 || (Math.abs(u[0] * v[1] - u[1] * v[0]) / (lu * lv) < 1e-4 && u[0] * v[0] + u[1] * v[1] > 0);
      if (navyse && rovnakaHrana(s.hrany[h], s.hrany[i])) { s.body.splice(i, 1); s.hrany.splice(i, 1); zmena = true; break; } } }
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
