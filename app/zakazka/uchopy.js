// Úchopy vybratých stien a návrh zmeny počas ťahania – náhľad aj výsledok počíta tá istá funkcia (čo vidíš, to sa uloží).
//   Úchopy ležia na čiare steny (os, ľavý alebo pravý líc podľa stena.ref): konce = rohy tej čiary (priesečník s čiarou napojenej steny), stred = jej stred.
//   konce ('a', 'b'): predĺženie / skrátenie / otočenie; stred ('stred'): posun celej steny kolmo (napojené rohy idú s ňou)
// Strešná rovina: uchopyStrechy.js, kresba: uchopyKresby.js, krov: uchopyKrovu.js, okná a dvere: uchopyOtvorov.js, časti venca a základu: uchopyCasti.js, ostatné druhy: app/prvky/. Pomúrnica (id stena:m<i>): konce sa predlžujú po jej osi, stred ju posúva kolmo; prvá úprava ju prevezme od steny.
// Bod leží vždy na prvku, ktorý vidno (23. 12. používateľ: „tu sú bodky zase nejako divno… keď treba, aj pravidlo“; stráži test/body.test.mjs): na dreve krovu, na streche v jej výške, pri stene, ktorá končí na inej, na jej líci (vid).
// Vlastník: tento súbor; zvonka zoznamUchopov(prvky, vybrane, vybratelna(p, druh), zPrvku, T = {drevo(id) → prvok z dreva.js, teleso(id) → teleso steny, plochy(strecha) → jej roviny, casti() → vence a základy}) → [{id, k, bod, vid? (kde sa kreslí a chytá, keď inde ako bod), os, pevny, z, smer? (úchop ide len po tejto osi – orto a Shift ju nemenia), pom?}], ciaraSteny(prvky, w) → [A, B],
//   navrh(prvky, u, K, dlzka, sama, model) → nové prvky, popisNavrhu(prvky, u, novy, {x, K, m, V}?) (krov: drevo v náhľade, kurzor, model, všetky drevá).
import {odcitaj, jednotkovy, kolmy, skalar, plus, priesecnik, rovnake, dlzka as dlzkaV} from '../model/rovina.js';
import {posunKoniec, posunRovnobezne, odOsi} from '../model/upravy.js';
import {telesaStien} from '../model/steny.js';
import {jeDrevena} from '../model/typSteny.js';
import {jePom, rozlozId, prevezmi, posunKus, koniecKus} from '../model/pomurnica.js';
import {uchopyStrechy, navrhStrechy, popisStrechy} from './uchopyStrechy.js';
import {uchopyKresby, navrhKresby, popisKresby} from './uchopyKresby.js';
import {jeKresba, druhKresby} from '../model/kresba.js';
import {uchopyKrovu, navrhPrvkuKrovu, popisPrvkuKrovu} from './uchopyKrovu.js';
import {uchopyOtvorov, popisOtvoru} from './uchopyOtvorov.js';
import {uchopyCasti, navrhCasti, popisCasti} from './uchopyCasti.js';
import {JE_KROV} from '../model/dreva.js';
import {bodVObryse} from '../model/podorysDreva.js';
import {UI} from '../prvky/prvky.js';

const priamka = w => { const u = jednotkovy(odcitaj(w.b, w.a)); return {P: plus(w.a, kolmy(u), odOsi(w.ref, w.t)), u}; };      // čiara steny (+ = doľava od smeru a→b)
// roh čiary steny na konci k: priesečník s čiarou jedinej napojenej steny, inak kolmo od konca osi
function rohCiary(prvky, w, k) {
  const L = priamka(w), N = prvky.filter(o => o !== w && o.typ === 'stena' && o.pd === w.pd && (rovnake(o.a, w[k], 5) || rovnake(o.b, w[k], 5)));
  if (N.length === 1) { const M = priamka(N[0]), X = priesecnik(L.P, L.u, M.P, M.u); if (X) return X; }
  return plus(w[k], kolmy(L.u), odOsi(w.ref, w.t));
}
export const ciaraSteny = (prvky, w) => [rohCiary(prvky, w, 'a'), rohCiary(prvky, w, 'b')];
const stred = (A, B) => [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
// miesto čiary na telese steny: murovaná končí na líci tej, na ktorú sa napája; drevená tam, kde jej rám (roh na tupo)
function naStene(w, p, T) { const x = jeDrevena(w) && T.drevo(w.id), t = T.teleso(w.id); if (!x || !x.tvar) return t && t.B.length > 2 ? bodVObryse(t.B, p) : p; const s = skalar(odcitaj(p, w.a), x.u); return plus(p, x.u, Math.max(x.tvar.S[0], Math.min(x.tvar.S[1], s)) - s); }

export const maSusednu = (prvky, u) => { const w = !u.pom && (u.k === 'a' || u.k === 'b') && prvky.find(x => x.id === u.id && x.typ === 'stena'); return !!w && prvky.some(o => o !== w && o.typ === 'stena' && o.pd === w.pd && (rovnake(o.a, w[u.k], 5) || rovnake(o.b, w[u.k], 5))); };

export function zoznamUchopov(prvky, vybrane, vybratelna, zSteny, T) {
  const steny = prvky.filter(p => p.typ === 'stena' && vybrane.has(p.id) && vybratelna(p, 'stena')).flatMap(w => {
    const [A, B] = ciaraSteny(prvky, w), S = stred(A, B), O = stred(w.a, w.b), z = zSteny(w);
    return [['a', A, w.a, B], ['stred', S, O, S], ['b', B, w.b, A]].map(([k, bod, os, pevny]) => ({id: w.id, k, bod, vid: naStene(w, bod, T), os, pevny, z, ...(k === 'stred' ? {smer: kolmy(jednotkovy(odcitaj(w.b, w.a)))} : {})}));      // pevny = od čoho sa meria (Shift / Ctrl, číslo)
  });
  // pomúrnica: konce (predĺženie po osi) a stred (posun kolmo); pri naviazanej os z jej tvaru (ako po prevzatí)
  const pom = [...vybrane].filter(jePom).flatMap(id => { const {stena, i} = rozlozId(id), w = prvky.find(p => p.id === stena); if (!w || !w.pom || !vybratelna(w, 'pom')) return [];
    const k = kusPom(prvky, w, i); if (!k) return []; const S = stred(k.a, k.b), z = zSteny(w) + k.v;      // na vrchu pomúrnice
    const v = jednotkovy(odcitaj(k.b, k.a)); return [['a', k.a, k.b], ['stred', S, S], ['b', k.b, k.a]].map(([kk, bod, pevny]) => ({id, k: kk, bod, os: bod, pevny, z, smer: kk === 'stred' ? kolmy(v) : v, pom: true}));
  });
  const strechy = prvky.filter(p => p.typ === 'strecha' && vybrane.has(p.id) && vybratelna(p, 'strecha')).flatMap(r => uchopyStrechy(r, zSteny(r), T.plochy(r)));
  const kresba = prvky.filter(p => jeKresba(p) && vybrane.has(p.id) && vybratelna(p, druhKresby(p))).flatMap(p => uchopyKresby(p, zSteny(p)));
  const krov = prvky.filter(p => JE_KROV(p.typ) && vybrane.has(p.id) && vybratelna(p, p.typ)).flatMap(p => uchopyKrovu(p, zSteny(p), T.drevo(p.id)));
  const vlastne = prvky.filter(p => UI.has(p.typ) && UI.get(p.typ).uchopy && vybrane.has(p.id) && vybratelna(p, p.typ)).flatMap(p => UI.get(p.typ).uchopy(p, zSteny(p), T.drevo(p.id)).map(u => ({...u, vlastny: p.typ})));
  const otvory = uchopyOtvorov(prvky.filter(p => p.typ === 'stena' && vybratelna(p, 'otvor')), vybrane, zSteny);
  return steny.concat(pom, strechy, kresba, krov, vlastne, otvory, uchopyCasti(prvky, vybrane, vybratelna, T));
}
// kus pomúrnice i steny w (pri naviazanej jej prevzatá podoba – na kópii, model sa nemení)
function kusPom(prvky, w, i) { if (w.pom.kusy) return w.pom.kusy[i]; const c = JSON.parse(JSON.stringify(w)); prevezmi(c, telesaStien(prvky.filter(p => p.typ === 'stena')).get(w.id).pom); return c.pom.kusy[0]; }

// K = bod kurzora na čiare steny (mm), dlzka = napísané číslo (mm) alebo null; vracia upravenú kópiu prvkov
// sama = koniec steny ide bez susednej (Tab pri ťahaní, 22. 12. používateľ: „predĺžiť stenu tak, aby vedľajšia stena s ňou nešla“) – susedná ostane a napojí sa na jej bok
export function navrh(prvky, u, K, dlzka, sama = false, model = null) {
  if (u.pom) return navrhPom(prvky, u, K, dlzka);
  if (u.strecha) return navrhStrechy(prvky, u, K, dlzka);
  if (u.kresba) return navrhKresby(prvky, u, K, dlzka);
  if (u.krov) return navrhPrvkuKrovu(prvky, u, K, dlzka, model);
  if (u.vlastny) return UI.get(u.vlastny).navrhUchopu(prvky, u, K, dlzka); if (u.cast) return navrhCasti(prvky, u, K, dlzka);
  const P = JSON.parse(JSON.stringify(prvky)), w = P.find(x => x.id === u.id); if (!w || !K) return P;
  if (u.k === 'stred') {
    const n = kolmy(jednotkovy(odcitaj(w.b, w.a))), d = skalar(odcitaj(K, u.bod), n);
    posunRovnobezne(P, w, dlzka != null ? Math.sign(d || 1) * dlzka : Math.round(d));
  } else {
    const smer = jednotkovy(odcitaj(K, u.pevny)), C = dlzka != null ? plus(u.pevny, smer, dlzka) : K;      // nový roh čiary steny
    // koniec osi tak, aby roh čiary bol presne v C (napojená stena sa pri tom otáča → pár krokov dorovnania)
    let X = odcitaj(C, odcitaj(u.bod, u.os));
    for (let i = 0; i < 6; i++) { const Q = JSON.parse(JSON.stringify(prvky)), q = Q.find(x => x.id === u.id); posunKoniec(Q, q, u.k, X, sama); const R = rohCiary(Q, q, u.k), e = odcitaj(C, R);
      if (Math.hypot(e[0], e[1]) < 0.5) break; X = plus(X, e); }
    posunKoniec(P, w, u.k, X, sama);
  }
  return P;
}
// popis pri kurzore: dĺžka čiary steny alebo posun
export function popisNavrhu(prvky, u, novy, naKrove) {
  if (u.strecha) return popisStrechy(u, novy);
  if (u.kresba) return popisKresby(u, novy);
  if (u.krov) return popisPrvkuKrovu(u, novy, naKrove);
  if (u.vlastny) return UI.get(u.vlastny).popisUchopu(u, novy);
  if (u.otvor) return popisOtvoru(u, novy); if (u.cast) return popisCasti(u, novy);
  if (u.pom) { const {stena, i} = rozlozId(u.id), w = novy.find(x => x.id === stena), k = w && w.pom && w.pom.kusy && w.pom.kusy[i]; if (!k) return '';
    return u.k === 'stred' ? 'posun ' + Math.round(Math.abs(skalar(odcitaj(stred(k.a, k.b), u.bod), kolmy(jednotkovy(odcitaj(k.b, k.a)))))).toLocaleString('sk-SK') + ' mm' : Math.round(dlzkaV(odcitaj(k.b, k.a))).toLocaleString('sk-SK') + ' mm'; }
  const w0 = prvky.find(x => x.id === u.id), w = novy.find(x => x.id === u.id); if (!w0 || !w) return '';
  if (u.k !== 'stred') { const [A, B] = ciaraSteny(novy, w); return Math.round(dlzkaV(odcitaj(B, A))).toLocaleString('sk-SK') + ' mm'; }
  const n = kolmy(jednotkovy(odcitaj(w0.b, w0.a))); return 'posun ' + Math.round(Math.abs(skalar(odcitaj(w.a, w0.a), n))).toLocaleString('sk-SK') + ' mm';
}

// pomúrnica: prvá úprava ju prevezme od steny (ďalej vlastná poloha)
function navrhPom(prvky, u, K, dlzka) {
  const P = JSON.parse(JSON.stringify(prvky)), {stena, i} = rozlozId(u.id), w = P.find(x => x.id === stena); if (!w || !w.pom || !K) return P;
  prevezmi(w, telesaStien(P.filter(p => p.typ === 'stena')).get(w.id).pom); const k = w.pom.kusy[i]; if (!k) return P;
  const v = jednotkovy(odcitaj(k.b, k.a)), L = dlzkaV(odcitaj(k.b, k.a));
  if (u.k === 'stred') { const d = skalar(odcitaj(K, u.bod), kolmy(v)); posunKus(k, dlzka != null ? Math.sign(d || 1) * dlzka : Math.round(d)); }
  else { const von = u.k === 'a' ? [-v[0], -v[1]] : v, d = skalar(odcitaj(K, u.bod), von); koniecKus(k, u.k, dlzka != null ? dlzka - L : Math.round(d)); }
  return P;
}
