// Úchopy kresby: oblúk, kóty, popis, text, výšková kóta – ich body (začiatok, bod na oblúku, poloha kóty…); šrafa ako uzavretá čiara. Čiara / obdĺžnik – vrchol ('v<i>') sa posúva voľne (aj s bodmi iných čiar v tom istom mieste), stred úseku ('s<i>') posúva celý úsek; kruh – stred ('c') posúva kruh,
// bod na obvode ('o') mení polomer. Napísané číslo: vrchol = vzdialenosť od predošlého bodu, úsek = posun, obvod = polomer.
// Vlastník: tento súbor; zvonka uchopyKresby(p, z), navrhKresby(prvky, u, K, dlzka), popisKresby(u, novy).
import {odcitaj, jednotkovy, plus, dlzka, skalar} from '../model/rovina.js';
import {osKoty} from '../model/kresbaTvary.js';
import {upravKotu, odstup} from '../model/koty.js';

const stred = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], mm = v => Math.round(v).toLocaleString('sk-SK') + ' mm';
export function uchopyKresby(p, z) {
  const u = (k, bod, pevny) => ({id: p.id, k, bod, os: bod, pevny: pevny || bod, z, kresba: true});
  if (p.typ === 'kruh') return [u('c', p.s), u('o', [p.s[0] + p.r, p.s[1]], p.s)];
  const B = p.body, n = B.length, zav = p.zavreta || p.typ === 'srafa', U = B.map((b, i) => u('v' + i, b, i ? B[i - 1] : (p.typ === 'kota' ? B[1] : zav ? B[n - 1] : null)));
  if (p.typ === 'ciara' || p.typ === 'srafa') for (let i = 0; i < n - (zav ? 0 : 1); i++) U.push(u('s' + i, stred(B[i], B[(i + 1) % n])));      // ostatné (oblúk, kóty, texty…): len ich body
  return U;
}
export function navrhKresby(prvky, u, K, dl) {
  const P = JSON.parse(JSON.stringify(prvky)), p = P.find(x => x.id === u.id); if (!p || !K) return P;
  const r = q => q.map(Math.round), C = dl != null && u.k !== 's' ? plus(u.pevny, jednotkovy(odcitaj(K, u.pevny)), dl) : K;
  if (p.typ === 'kruh') { if (u.k === 'c') p.s = r(C); else p.r = Math.max(1, Math.round(dl != null ? dl : dlzka(odcitaj(K, p.s)))); return P; }
  const i = +u.k.slice(1), n = p.body.length;
  if (p.typ === 'kota') { upravKotu(P, p.id, i, i === 2 ? K : C, i === 2 ? dl : null); return P; }      // poloha drží celý rad, spoločný bod aj susednú kótu
  // body iných čiar v tom istom mieste idú s ťahaným bodom (21. 12. používateľ: „niektoré ostali spojené, niektoré nie“ → spájanie áno)
  const spolu = (A, N) => { for (const q of P) if (q !== p && q.typ === 'ciara') q.body.forEach((B, j) => { if (Math.abs(B[0] - A[0]) < 1 && Math.abs(B[1] - A[1]) < 1) q.body[j] = N.slice(); }); };
  const pohni = (j, N) => { spolu(p.body[j], N); p.body[j] = N; };
  if (u.k[0] === 'v') pohni(i, r(C));
  else { const d = dl != null ? plus([0, 0], jednotkovy(odcitaj(K, u.bod)), dl) : odcitaj(K, u.bod), a = p.body[i], b = p.body[(i + 1) % n]; pohni(i, r(plus(a, d))); pohni((i + 1) % n, r(plus(b, d))); }
  return P;
}
export function popisKresby(u, novy) {
  const p = novy.find(x => x.id === u.id); if (!p) return '';
  if (p.typ === 'kruh') return u.k === 'o' ? 'r ' + mm(p.r) : '';
  if (p.typ === 'kota') { const {u: s} = osKoty(p); return mm(u.k === 'v2' ? odstup(p) : Math.abs(skalar(odcitaj(p.body[1], p.body[0]), s))); }
  if (u.k[0] === 'v') return u.pevny !== u.bod ? mm(dlzka(odcitaj(p.body[+u.k.slice(1)], u.pevny))) : '';
  const i = +u.k.slice(1); return 'posun ' + mm(dlzka(odcitaj(stred(p.body[i], p.body[(i + 1) % p.body.length]), u.bod)));
}
