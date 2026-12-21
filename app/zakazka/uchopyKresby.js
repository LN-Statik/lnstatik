// Úchopy kresby: čiara / obdĺžnik – vrchol ('v<i>') sa posúva voľne, stred úseku ('s<i>') posúva celý úsek; kruh – stred ('c') posúva kruh,
// bod na obvode ('o') mení polomer. Napísané číslo: vrchol = vzdialenosť od predošlého bodu, úsek = posun, obvod = polomer.
// Vlastník: tento súbor; zvonka uchopyKresby(p, z), navrhKresby(prvky, u, K, dlzka), popisKresby(u, novy).
import {odcitaj, jednotkovy, plus, dlzka} from '../model/rovina.js';

const stred = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], mm = v => Math.round(v).toLocaleString('sk-SK') + ' mm';
export function uchopyKresby(p, z) {
  const u = (k, bod, pevny) => ({id: p.id, k, bod, os: bod, pevny: pevny || bod, z, kresba: true});
  if (p.typ === 'kruh') return [u('c', p.s), u('o', [p.s[0] + p.r, p.s[1]], p.s)];
  const B = p.body, n = B.length, U = B.map((b, i) => u('v' + i, b, i ? B[i - 1] : (p.zavreta ? B[n - 1] : null)));
  for (let i = 0; i < n - (p.zavreta ? 0 : 1); i++) U.push(u('s' + i, stred(B[i], B[(i + 1) % n])));
  return U;
}
export function navrhKresby(prvky, u, K, dl) {
  const P = JSON.parse(JSON.stringify(prvky)), p = P.find(x => x.id === u.id); if (!p || !K) return P;
  const r = q => q.map(Math.round), C = dl != null && u.k !== 's' ? plus(u.pevny, jednotkovy(odcitaj(K, u.pevny)), dl) : K;
  if (p.typ === 'kruh') { if (u.k === 'c') p.s = r(C); else p.r = Math.max(1, Math.round(dl != null ? dl : dlzka(odcitaj(K, p.s)))); return P; }
  const i = +u.k.slice(1), n = p.body.length;
  if (u.k[0] === 'v') p.body[i] = r(C);
  else { const d = dl != null ? plus([0, 0], jednotkovy(odcitaj(K, u.bod)), dl) : odcitaj(K, u.bod); p.body[i] = r(plus(p.body[i], d)); p.body[(i + 1) % n] = r(plus(p.body[(i + 1) % n], d)); }
  return P;
}
export function popisKresby(u, novy) {
  const p = novy.find(x => x.id === u.id); if (!p) return '';
  if (p.typ === 'kruh') return u.k === 'o' ? 'r ' + mm(p.r) : '';
  if (u.k[0] === 'v') return u.pevny !== u.bod ? mm(dlzka(odcitaj(p.body[+u.k.slice(1)], u.pevny))) : '';
  const i = +u.k.slice(1); return 'posun ' + mm(dlzka(odcitaj(stred(p.body[i], p.body[(i + 1) % p.body.length]), u.bod)));
}
