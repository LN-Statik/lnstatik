// Úchopy prvkov krovu (väzník, väzba, väznica, panel) a nosníka: ležia na dreve, ktoré vidno (miestaDreva.js). Konce idú po jeho čiare; kurzor ďalej od nej kus otočí okolo druhého konca (24. 12. používateľ: „neviem otočiť väzník“). Stred posúva kolmo. Po posune aj otočení skončí na nosnom alebo na nároží znova to, čo tam končilo (posunKrovu.js). Napísané číslo = dĺžka toho, čo vidno / veľkosť posunu.
//   Pod kurzor príde koniec, ktorý vidno. Kam ho strecha alebo nosný väzník nepustí, tam ostane, popis povie prečo a model sa nezmení
//   (23. 12. používateľ: „ak som už niečo pridal a chcel upraviť, tam tiež boli nejaké chyby“ – ťahal sa skrytý koniec čiary a na dreve sa nedialo nič).
//   Koniec väzníka na odkvape: čiara ostane a zmení sa presah len tomuto kusu (vaznik.js); pri okraji strechy zasa platí presah strechy.
//   Koniec na inom väzníku je ako pri kreslení: väzník skončí na jeho boku; námetok a nárožný tiež a ich horný pás siaha, kam ukáže kurzor.
// Vlastník: tento súbor; volá ho uchopy.js. Zvonka uchopyKrovu(p, z, x?) → úchopy, navrhPrvkuKrovu(prvky, u, K, dĺžka, m?) → nové prvky, popisPrvkuKrovu(u, nové, {x, K, m, V}?) → text ku kurzoru.
import {odcitaj, jednotkovy, kolmy, plus, skalar, vektorovy, priesecnik, dlzka} from '../model/rovina.js';
import {miestaDreva} from '../model/miestaDreva.js';
import {predpona, PO_HRANE, PO_JEDNOM, KRATKE} from '../model/druhy.js';
import {drevaModelu} from '../model/dreva.js';
import {podklady, usekyStrechy, rozsah} from '../model/podklad.js';
import {nosnyPriKonci, naNosne, NA_BOKU} from '../model/nadvaznost.js';
import {PRESAH} from '../model/vaznik.js';
import {konceNaVaznikoch} from '../model/koniecKrokvy.js';
import {polovicny} from './kreslenieKrovu.js';
import {posunKusy} from './posunKrovu.js';

const NA_CIARE = 1.5, PRESNE = 2, PRI_KONCI = 150;     // mm: bod vedľa čiary kusa bližšie ako toto je na nej; koniec je pod kurzorom; tak ďaleko pred koniec a za koniec dreva sa pozrie, čo tam robí strecha (pri nároží končí drevo až pri boku nárožného)
const mm = v => Math.round(Math.abs(v)).toLocaleString('sk-SK') + ' mm', stred = p => [(p.a[0] + p.b[0]) / 2, (p.a[1] + p.b[1]) / 2], cele = q => q.map(Math.round), kopia = x => JSON.parse(JSON.stringify(x));
const smerVon = (p, k) => { const v = jednotkovy(odcitaj(p.b, p.a)); return k === 'b' ? v : [-v[0], -v[1]]; };
const naMm = (p, X) => predpona(p.tid) === 'PN' || PO_HRANE.has(predpona(p.tid)) ? X.map(v => Math.round(v * 10) / 10) : cele(X);      // na nároží a v úžľabí presnejšie: celé mm by ich z hrany strechy vychýlili
const hornyKoniec = (p, k) => k === 'b' && p.typ === 'vaznik' && ['N', 'PN'].includes(predpona(p.tid));      // námetok a nárožný končia hore na nosnom väzníku

// z = výška, keď prvok ešte nemá tvar; x = jeho drevo (dreva.js)
export function uchopyKrovu(p, z, x = null) {
  const M = miestaDreva(x) || {a: [...p.a, z], stred: [...stred(p), z], b: [...p.b, z]}, u = smerVon(p, 'b');
  const toci = p.typ !== 'panel' && !PO_JEDNOM.has(predpona(p.tid));      // nárožný a kusy po hrane strechy majú smer od nej
  return [['a', M.a, M.b, u], ['stred', M.stred, M.stred, kolmy(u)], ['b', M.b, M.a, u]].map(([k, B, pevny, smer]) => ({id: p.id, k, ...(toci && k !== 'stred' ? {toci} : {}), bod: B.slice(0, 2), os: B.slice(0, 2), pevny: pevny.slice(0, 2), dlzka: dlzka(odcitaj(M.b, M.a)), z: B[2], smer, krov: true}));
}

// nosný väzník, na ktorého boku koniec leží | null
function naBoku(prvky, m, p, k) { const n = nosnyPriKonci(prvky, m.typy, p, k); return n && Math.abs(n.d) <= NA_BOKU ? n : null; }
// čiara prvku natiahnutá od pevného konca dreva po vzdialenosť d
function natiahni(prvky, u, d, m) {
  const P = kopia(prvky), p = P.find(x => x.id === u.id); delete p[PRESAH[u.k]]; const X = plus(u.pevny, smerVon(p, u.k), d), typ = m && hornyKoniec(p, u.k) && m.typy.find(t => t.id === p.tid);
  if (!typ) { const bol = m && p.typ === 'vaznik' && naBoku(P, m, p, u.k); p[u.k] = naMm(p, X); if (bol) delete p['r' + u.k]; const n = m && p.typ === 'vaznik' && naNosne(P, m.typy, p); if (n) for (const k of [u.k, 'r' + u.k]) if (n[k] == null) delete p[k]; else p[k] = n[k]; return m && p.typ === 'krov' && KRATKE.has(predpona(p.tid)) ? konceNaVaznikoch({...m, prvky: P}, [p.id]) : P; }
  const n = polovicny({prvky: P.filter(q => q !== p), podlazia: m.podlazia}, m.typy, typ, p.a, X, p.pd), zaNosny = n.za != null && (n.rb == null || predpona(p.tid) === 'PN' || p.za > 0);      // šikmo na nosnom ide horný pás ďalej, len keď už išiel
  delete p.rb; delete p.za; Object.assign(p, {a: n.a, b: n.za == null ? naMm(p, n.b) : n.b}, n.rb != null ? {rb: n.rb} : {}, zaNosny ? {za: Math.max(0, n.za)} : {}); return P;
}
// kus otočený okolo pevného konca dreva tak, že koniec v ruke príde do vzdialenosti d v smere v; koniec, ktorý ležal na čiare obrysu strechy, ostane na nej
function otoc(prvky, u, v, d, m) {
  const P = kopia(prvky), p = P.find(x => x.id === u.id), v0 = smerVon(p, u.k), k2 = u.k === 'a' ? 'b' : 'a', kde = X => skalar(odcitaj(X, u.pevny), v0), hrany = P.filter(r => r.typ === 'strecha' && r.pd === p.pd).flatMap(r => r.body.map((A, i) => [A, r.body[(i + 1) % r.body.length]]));
  const naObrys = (X, s) => { const h = hrany.find(([A, B]) => { const e = odcitaj(B, A), L = dlzka(e), t = skalar(odcitaj(X, A), e) / L; return Math.abs(vektorovy(e, odcitaj(X, A))) / L < NA_CIARE && t > -NA_CIARE && t < L + NA_CIARE; }), Y = h && priesecnik(u.pevny, v, h[0], odcitaj(h[1], h[0])); return (Y || plus(u.pevny, v, s)).map(c => Math.round(c * 10) / 10); };
  const novy = {[u.k]: naObrys(p[u.k], d + kde(p[u.k]) - kde(u.bod)), [k2]: naObrys(p[k2], kde(p[k2]))}; if (skalar(odcitaj(novy[u.k], novy[k2]), v) < 1) return kopia(prvky); posunKusy({...m, prvky: P}, [p], () => Object.assign(p, novy)); return P;
}
// m = model (typy, podlažia); bez neho sa ťahá len čiara
export function navrhPrvkuKrovu(prvky, u, K, L, m = null) {
  const p = prvky.find(x => x.id === u.id); if (!p || !K) return kopia(prvky);
  if (u.k === 'stred') { const n = kolmy(smerVon(p, 'b')), d = skalar(odcitaj(K, u.bod), n), o = L != null ? (Math.sign(d) || 1) * L : d, P = kopia(prvky), q = P.find(x => x.id === u.id), posun = () => { q.a = cele(plus(q.a, n, o)); q.b = cele(plus(q.b, n, o)); }; if (m) posunKusy({...m, prvky: P}, [q], posun); else posun(); return P; }
  if (m && u.toci && Math.abs(vektorovy(smerVon(p, u.k), odcitaj(K, u.pevny))) > NA_CIARE) { const e = odcitaj(K, u.pevny); return dlzka(e) < 1 ? kopia(prvky) : otoc(prvky, u, jednotkovy(e), L != null ? L : dlzka(e), m); }
  const von = smerVon(p, u.k), kde = X => skalar(odcitaj(X, u.pevny), von), d = L != null ? L : kde(K), najmenej = kde(p[u.k === 'b' ? 'a' : 'b']) + 1; if (d < 1) return kopia(prvky);
  const skus = c => { const P = natiahni(prvky, u, Math.max(najmenej, c), m), M = m && miestaDreva(drevaModelu(P, m.typy, m.podlazia).find(x => x.p.id === u.id)); return {P, e: M ? kde(M[u.k]) : null}; };      // e = kde sa drevo naozaj skončí
  const horny = hornyKoniec(p, u.k); let c = d, N = skus(c);
  for (let i = 0; i < 3 && N.e != null && Math.abs(N.e - d) > PRESNE; i++) { const O = skus(c -= N.e - d), od = Math.abs(O.e - d); if (O.e == null ? !horny : od > PRESNE && !(horny && od < Math.abs(N.e - d) - 1)) break; N = O; }      // drevo presahuje za koniec čiary (za nosný väzník, úkos): čiara je o to kratšia
  for (let c = najmenej; horny && N.e == null && c < najmenej + 1500; c += 100) N = skus(c);      // najkratší námetok, aký sa dá postaviť
  if (N.e == null) return N.P;
  if (N.e < d - PRESNE) { const O = skus(N.e); if (O.e != null && Math.abs(O.e - N.e) <= PRESNE) N = O; }      // drevo sa skončilo skôr ako kurzor: ani čiara nejde ďalej
  if (p.typ === 'vaznik' && !horny) { const X = plus(u.pevny, von, d), E = plus(u.pevny, von, N.e), S = naOdkvape(prvky, u, X, m) || N.e > d + PRESNE && (naOdkvape(prvky, u, X, m, E) || naOdkvape(natiahni(prvky, u, d, m), u, X, m, E)); if (S) return S; }
  return Math.abs(N.e - kde(u.bod)) <= 1 ? kopia(prvky) : N.P;
}
// koniec väzníka, ktorý je na odkvape (len pri uložení s presahom): horný pás po bod X, najbližšie po vonkajší okraj krajnej podpery (musí na nej ležať celý); null = koniec na odkvape nie je alebo je X už bližšie k domu; tam ostane na okraji podpery len vtedy, keď by sa drevo aj tak predĺžilo až za ňu (koniec = bod, kde by skončilo)
function naOdkvape(prvky, u, X, m, koniec = null) {
  const P = kopia(prvky), p = P.find(q => q.id === u.id), i = u.k === 'b' ? 1 : 0; delete p[PRESAH[u.k]]; const x = drevaModelu(P, m.typy, m.podlazia).find(q => q.p.id === u.id), t = x && x.tvar; if (!t || !t.presah || !['sp', 'hp'].includes(t.uloz) || t.vnutorny[i] || !t.opory.length || nosnyPriKonci(P, m.typy, p, u.k)) return null;
  const N = t.W.N[i], okraj = N + (i ? 1 : -1) * t.presah.h[i]; if (t.presah.h[i] <= 1) return null;      // bez presahu, alebo je strecha pri odkvape prinízko a väzník sa skončí už pri stene
  const krajna = t.opory.reduce((a, o) => (i ? o.s1 > a.s1 : o.s0 < a.s0) ? o : a), podpera = i ? krajna.s1 : krajna.s0; const kde = q => skalar(odcitaj(q, p.a), x.u); let s = kde(X); if (i ? s < podpera : s > podpera) { if (!koniec || (i ? kde(koniec) < podpera - 1 : kde(koniec) > podpera + 1)) return null; s = podpera; }
  if (i ? s < okraj - 1 : s > okraj + 1) p[PRESAH[u.k]] = Math.round(i ? s - N : N - s); return P;
}

// čo drží koniec dreva X, ktorý neleží na inom väzníku: okraj strechy, jej zlom alebo podpera pod ním
function coDrzi(prvky, p, k, X, m) {
  const von = smerVon(p, k), Pk = podklady(prvky, m.podlazia), nad = Pk.strechaNad(p.pd, X, von, -PRI_KONCI, PRI_KONCI), U = nad && usekyStrechy(X, von, -PRI_KONCI, PRI_KONCI, nad.plochy, -PRI_KONCI / 2), za = U && U[U.length - 1];
  if (za && za[1] < PRI_KONCI - 1) return 'po okraj strechy'; if (za && Math.abs(za[2] - U[0][2]) > 1e-6) return 'po zlom strechy';
  const o = Pk.opory(p.pd).find(o => rozsah(X, von, -PRI_KONCI, PRI_KONCI, o.B)); return o ? o.nosnik ? 'na nosníku' : o.pom ? 'na pomúrnici' : 'na stene' : '';
}
// x = drevo prvku v náhľade, K = kurzor, V = všetky drevá: dĺžka toho, čo vidno, na čom koniec leží a prečo ku kurzoru neprišiel
export function popisPrvkuKrovu(u, nove, {x = null, K = null, m = null, V = []} = {}) {
  const p = nove.find(q => q.id === u.id); if (!p) return ''; const M = miestaDreva(x), D = M && dlzka(odcitaj(M.b, M.a));
  if (u.k === 'stred') return x && x.chyba || 'posun ' + mm(skalar(odcitaj(stred(p), u.bod), kolmy(smerVon(p, 'b')))) + (D && Math.abs(D - u.dlzka) > PRESNE ? ' · dĺžka ' + mm(D) : '') + (m && m.prvky.length > nove.length ? ' · zanikne ' + (m.prvky.length - nove.length) + ' ks' : '');
  if (!M) return x && x.chyba || mm(dlzka(odcitaj(p[u.k], u.pevny))); const L = mm(D); if (!m) return L;
  const s0 = u.smer, s = smerVon(p, 'b'), uhol = Math.asin(Math.max(-1, Math.min(1, vektorovy(s0, s)))) * 180 / Math.PI; if (Math.abs(uhol) > 0.05) return L + ' · otočené o ' + (Math.round(Math.abs(uhol) * 10) / 10).toLocaleString('sk-SK') + '°';
  const von = smerVon(p, u.k), kde = X => skalar(odcitaj(X, u.pevny), von), stoji = K && kde(K) >= 1 && Math.abs(kde(K) - kde(M[u.k])) > PRESNE, na = p.typ === 'vaznik' && naBoku(nove, m, p, u.k), nosny = na && V.find(q => q.p.id === na.id), za = p.za > 0 && kde(M[u.k]) - kde(p[u.k]) > PRI_KONCI && u.k === 'b';
  const presah = p.typ === 'vaznik' && p[PRESAH[u.k]];
  return [L, Number.isFinite(presah) ? 'presah ' + (presah < 0 ? '−' : '') + mm(presah) + ' – len tento' : za ? 'horný pás ' + mm(p.za) + ' za väzník' : nosny && 'na ' + nosny.znacka, stoji && !(nosny && !za) && (coDrzi(nove, p, u.k, M[u.k], m) || kde(M[u.k]) > kde(K) && 'kratší nejde')].filter(Boolean).join(' · ');
}
