// Úchopy prvkov krovu (väzník, väzba, väznica): konce idú po jeho čiare (dĺžka, smer ostáva), stred posúva kolmo. Napísané číslo = dĺžka / veľkosť posunu.
// Vlastník: tento súbor; volá ho uchopy.js.
import {odcitaj, jednotkovy, kolmy, plus, skalar, dlzka} from '../model/rovina.js';

const mm = v => Math.round(Math.abs(v)).toLocaleString('sk-SK') + ' mm', stred = p => [(p.a[0] + p.b[0]) / 2, (p.a[1] + p.b[1]) / 2], r = q => q.map(Math.round);
export const uchopyKrovu = (p, z) => [['a', p.a, p.b], ['stred', stred(p), stred(p)], ['b', p.b, p.a]].map(([k, bod, pevny]) => ({id: p.id, k, bod: bod.slice(), os: bod, pevny: pevny.slice(), z, krov: true}));
export function navrhPrvkuKrovu(prvky, u, K, L) {
  const P = JSON.parse(JSON.stringify(prvky)), p = P.find(x => x.id === u.id); if (!p || !K) return P;
  const v = jednotkovy(odcitaj(p.b, p.a)), n = kolmy(v);
  if (u.k === 'stred') { const d = skalar(odcitaj(K, u.bod), n), o = L != null ? (Math.sign(d) || 1) * L : d; p.a = r(plus(p.a, n, o)); p.b = r(plus(p.b, n, o)); return P; }
  const von = u.k === 'b' ? v : [-v[0], -v[1]], d = L != null ? L : skalar(odcitaj(K, u.pevny), von); if (d >= 1) p[u.k] = r(plus(u.pevny, von, d));
  return P;
}
export function popisPrvkuKrovu(u, novy) { const p = novy.find(x => x.id === u.id); if (!p) return ''; return u.k === 'stred' ? 'posun ' + mm(dlzka(odcitaj(stred(p), u.bod))) : mm(dlzka(odcitaj(p.b, p.a))); }
