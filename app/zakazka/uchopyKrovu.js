// Úchopy prvkov krovu (väzník, väzba, väznica, panel) a nosníka: ležia na dreve, ktoré vidno (miestaDreva.js). Konce idú po jeho čiare (dĺžka, smer ostáva), stred posúva kolmo. Napísané číslo = dĺžka toho, čo vidno / veľkosť posunu.
//   Horný koniec námetku a nárožného väzníka je ako druhý klik pri kreslení: drevo sa skráti po nosný väzník a horný pás siaha, kam ukáže.
// Vlastník: tento súbor; volá ho uchopy.js.
import {odcitaj, jednotkovy, kolmy, plus, skalar, dlzka} from '../model/rovina.js';
import {miestaDreva} from '../model/miestaDreva.js';
import {predpona} from '../model/druhy.js';
import {polovicny} from './kreslenieKrovu.js';

const mm = v => Math.round(Math.abs(v)).toLocaleString('sk-SK') + ' mm', stred = p => [(p.a[0] + p.b[0]) / 2, (p.a[1] + p.b[1]) / 2], r = q => q.map(Math.round), naNosnom = p => p.typ === 'vaznik' && ['N', 'PN'].includes(predpona(p.tid));
// z = výška, keď prvok ešte nemá tvar; x = jeho drevo (dreva.js)
export function uchopyKrovu(p, z, x = null) {
  const M = miestaDreva(x) || {a: [...p.a, z], stred: [...stred(p), z], b: [...p.b, z]};
  const u = jednotkovy(odcitaj(p.b, p.a)); return [['a', M.a, M.b, u], ['stred', M.stred, M.stred, kolmy(u)], ['b', M.b, M.a, u]].map(([k, B, pevny, smer]) => ({id: p.id, k, bod: B.slice(0, 2), os: B.slice(0, 2), pevny: pevny.slice(0, 2), z: B[2], smer, krov: true}));
}
// m = model (typy, podlažia) – pre námetok a nárožný väzník
export function navrhPrvkuKrovu(prvky, u, K, L, m = null) {
  const P = JSON.parse(JSON.stringify(prvky)), p = P.find(x => x.id === u.id); if (!p || !K) return P;
  const v = jednotkovy(odcitaj(p.b, p.a)), n = kolmy(v);
  if (u.k === 'stred') { const d = skalar(odcitaj(K, u.bod), n), o = L != null ? (Math.sign(d) || 1) * L : d; p.a = r(plus(p.a, n, o)); p.b = r(plus(p.b, n, o)); return P; }
  const von = u.k === 'b' ? v : [-v[0], -v[1]], d = L != null ? L : skalar(odcitaj(K, u.pevny), von); if (d < 1) return P; const X = plus(u.pevny, von, d);
  const typ = m && u.k === 'b' && naNosnom(p) && m.typy.find(t => t.id === p.tid); if (!typ) { p[u.k] = r(X); return P; }
  const k = polovicny({prvky: P.filter(q => q !== p), podlazia: m.podlazia}, m.typy, typ, p.a, X, p.pd); if (dlzka(odcitaj(k.b, k.a)) < 1) return P;
  delete p.rb; delete p.za; Object.assign(p, {a: k.a, b: k.za == null ? r(k.b) : k.b}, k.rb != null ? {rb: k.rb} : {}, k.za != null && (k.rb == null || predpona(p.tid) === 'PN') ? {za: Math.max(0, k.za)} : {}); return P;
}
export function popisPrvkuKrovu(u, novy) {
  const p = novy.find(x => x.id === u.id); if (!p) return ''; if (u.k === 'stred') return 'posun ' + mm(Math.abs(skalar(odcitaj(stred(p), u.bod), kolmy(jednotkovy(odcitaj(p.b, p.a))))));
  return mm(dlzka(odcitaj(u.k === 'b' && p.za > 0 ? plus(p.b, jednotkovy(odcitaj(p.b, p.a)), p.za) : p[u.k], u.pevny)));
}
