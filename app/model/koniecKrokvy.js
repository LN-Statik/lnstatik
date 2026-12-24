// Krokva a nárožná krokva na väzníkoch (typ bez zárezu – krov.js): kde by jej koniec išiel cez iné drevo, tam sa skráti (24. 12. zo skutočných striech: 155 krokiev začína za väzníkom, ktorý ich nemá ako pustiť).
//   Pri úžľabí a na konci valby má väzník horný pás v plnej výške strechy – krokva skončí na jeho boku. Kde má pás znížený (nosný, pod valbou), krokva leží na ňom a nič sa nemení.
//   Krokva pri nárožnej alebo úžľabnej krokve skončí na jej boku, šikmo podľa nej; medzi dvoma (vrchol valby) rovno, čo najbližšie k obom – tak je to aj na skutočných výkresoch.
//   Úžľabná krokva cez viac väzníkov ostane, ako je nakreslená; na kusy medzi nimi (pásy tam idú v plnej výške strechy) ju rozdelí až používateľ tlačidlom.
//   Nárožná a úžľabná krokva nakreslená od miesta, kde je na tej istej hrane iná alebo nárožný väzník, začne na ich konci (v jednej čiare).
// Vlastník: tento súbor (čistý výpočet); zvonka konceNaVaznikoch({prvky, typy, podlazia}, ids) → prvky (skrátené krokvy sú nové objekty, ostatné tie isté), medziVaznikmi({prvky, typy, podlazia}, úžľabná) → [{medzi: [id, id] (väzníky, null = koniec čiary), konce: {a, b, ra?, rb?}}] kusy medzi väzníkmi | null (žiadny jej nestojí v ceste), rozdelUzlabnu(m, id) → [id kusov] (mení m; prázdne = niet čo deliť), ustupNovym(m, nové ids) → prvky (krokvy, cez ktoré práve prišiel nový alebo posunutý kus, sa skrátia tak, ako keby sa kreslili po ňom).
import {odcitaj, plus, skalar, vektorovy, dlzka} from './rovina.js';
import {drevaModelu} from './dreva.js';
import {prienik} from './kolizie.js';
import {vyskaV} from './pasy.js';
import {smerUhla, uholSmeru} from './ukosy.js';
import {predpona, KRATKE, PO_HRANE, PO_JEDNOM} from './druhy.js';
import {noveId} from '../projekt/model.js';

const PRI_KONCI = 400, NAJKRATSIA = 150, DOTYK = 1, VYSKA = 2;      // mm: najďalej od konca krokvy, kde sa ešte skráti (ďalej je to chyba kresby); kratšia krokva nemá zmysel – ostane, ako je nakreslená (najkratšia na skutočných strechách má 220); zaokrúhlenie; o toľko môže byť pás vyššie ako spodok krokvy na ňom
const desatina = v => Math.round(v * 10) / 10 + 0, naKazdyMm = (von, smer) => skalar(smer, von) / vektorovy(von, smer);      // o koľko je priamka v smere smer ďalej na každý mm naprieč

// o koľko drevo krokvy presahuje za jej koniec (odkvapový koniec je kolmý na krokvu, nie zvislý)
const precnieva = (x, von) => { const S = x.dreva.flatMap(d => d.B.map(q => q[0])); return Math.max(0, skalar(von, x.u) > 0 ? Math.max(...S) - x.tvar.S[1] : x.tvar.S[0] - Math.min(...S)); };
// bok dreva y, ktorý stojí koncu E krokvy x v ceste (smer von) → {id, d (ako ďaleko od E, − = krokva ide cezeň), sklon (šikmosť boku), smer, trci (krokva doň naozaj zasahuje)} | null; dl = dĺžka krokvy
function bok(x, y, E, dl, von) {
  const sin = vektorovy(von, y.u), e = odcitaj(y.p.a, E), hrana = PO_JEDNOM.has(predpona(y.p.tid));
  if (Math.abs(sin) < 0.02) { const T = y.p.typ === 'vaznik' ? y.tvar.S : y.dreva.flatMap(d => d.B.map(q => q[0])), S = [Math.min(...T), Math.max(...T)].map(s => skalar(plus(e, y.u, s), von)); return PO_HRANE.has(predpona(x.p.tid)) && hrana && Math.abs(vektorovy(von, e)) < (x.sirka + y.sirka) / 2 - DOTYK && Math.max(...S) > -DOTYK && Math.min(...S) < -DOTYK ? {id: y.p.id, d: Math.min(...S) - (y.p.typ === 'vaznik' ? 0 : precnieva(x, von)), trci: true} : null; }      // v jednej čiare
  if (Math.abs(sin) < 0.2 || y.p.typ !== 'vaznik' && predpona(x.p.tid) !== 'KR') return null;
  const s = vektorovy(e, y.u) / sin, q = vektorovy(e, von) / sin, d = s - y.sirka / 2 / Math.abs(sin), vedla = x.sirka / Math.abs(sin), [od, po] = y.tvar.S; if (d > x.sirka || s < -Math.min(PRI_KONCI, dl / 2) || q < od - vedla || q > po + vedla) return null;
  const trci = !!prienik(x, y), spodok = () => vyskaV(x.tvar.vnutro.hs, Math.max(x.tvar.S[0], Math.min(x.tvar.S[1], skalar(odcitaj(plus(E, von, s), x.p.a), x.u)))); return trci || hrana || vyskaV(y.tvar.H, Math.max(od, Math.min(po, q))) > spodok() + VYSKA ? {id: y.p.id, d, sklon: naKazdyMm(von, y.u), smer: y.u, trci} : null;
}
// koniec k skrátený tak, aby nezasahoval do žiadneho: šikmo podľa niektorého z nich alebo rovno – čo nechá krokvu najdlhšiu
function skrateny(p, x, k, V, kvoli) {
  const von = k === 'b' ? x.u : [-x.u[0], -x.u[1]], L = dlzka(odcitaj(x.p.b, x.p.a)), D = x.dreva.flatMap(d => d.B.map(q => q[0])), od = Math.max(0, Math.min(...D)), po = Math.min(L, Math.max(...D)), E = plus(x.p.a, x.u, k === 'a' ? od : po);      // krokva nakreslená až spoza úžľabia má drevo len od neho
  const B = V.map(y => bok(x, y, E, po - od, von)).filter(Boolean); if (!B.some(q => q.trci && (!kvoli || kvoli.has(q.id)))) return p;
  const kam = sklon => Math.min(...B.map(q => q.d - (q.smer ? Math.abs(sklon - q.sklon) * x.sirka / 2 : 0))), r = 'r' + k; if (kam(p[r] == null ? 0 : naKazdyMm(von, smerUhla(p[r]))) > -0.1) return p;
  const naj = [{sklon: 0}, ...B.filter(q => q.smer && Math.abs(q.sklon) > 0.02)].reduce((a, b) => kam(b.sklon) > kam(a.sklon) + DOTYK ? b : a), {[r]: _, ...n} = p; return {...n, [k]: plus(E, von, Math.min(0, kam(naj.sklon))).map(desatina), ...(naj.smer ? {[r]: uholSmeru(naj.smer)} : {})};
}

// najprv nárožné a úžľabné, potom krokvy, ktoré na nich končia; kvoli = len kvôli týmto kusom (Set), inak kvôli všetkým
export function konceNaVaznikoch(m, ids, kvoli = null) { const P = new Map(m.prvky.map(p => [p.id, p])), hrany = ids.filter(id => PO_HRANE.has(predpona((P.get(id) || {}).tid))), ine = ids.filter(id => !hrany.includes(id)), prvky = hrany.length ? skratene(m, hrany, kvoli) : m.prvky; return ine.length ? skratene({...m, prvky}, ine, kvoli) : prvky; }
function skratene({prvky, typy, podlazia}, ids, kvoli) {
  const D = drevaModelu(prvky, typy, podlazia), V = D.filter(y => y.tvar && (y.p.typ === 'vaznik' || PO_HRANE.has(predpona(y.p.tid)) && !ids.includes(y.p.id))), nove = new Map();
  for (const x of D) { if (!ids.includes(x.p.id) || !x.tvar || !KRATKE.has(predpona(x.p.tid)) || x.typ.zarez > 0) continue; const T = V.filter(y => y.p.pd === x.p.pd), p = skrateny(skrateny(x.p, x, 'a', T, kvoli), x, 'b', T, kvoli); if (p !== x.p && skalar(odcitaj(p.b, p.a), x.u) >= NAJKRATSIA) nove.set(p.id, p); }
  return nove.size ? prvky.map(p => nove.get(p.id) || p) : prvky;
}
export function medziVaznikmi({prvky, typy, podlazia}, p) {
  const D = drevaModelu(prvky, typy, podlazia), x = D.find(y => y.p === p); if (!x || !x.tvar || predpona(p.tid) !== 'UK' || x.typ.zarez > 0) return null; const L = dlzka(odcitaj(p.b, p.a)), K = [];
  for (const y of D) { if (y.p.typ !== 'vaznik' || !y.tvar || y.p.pd !== p.pd) continue; const sin = vektorovy(x.u, y.u), e = odcitaj(y.p.a, p.a); if (Math.abs(sin) < 0.2) continue; const s = vektorovy(e, y.u) / sin, pol = y.sirka / 2 / Math.abs(sin); if (s > 0 && s < L && prienik(x, y)) K.push({id: y.p.id, od: s - pol, po: s + pol, r: Math.abs(skalar(x.u, y.u)) > 0.02 ? uholSmeru(y.u) : null}); }
  if (!K.length) return null; K.sort((a, b) => a.od - b.od); const bod = s => plus(p.a, x.u, s).map(desatina), uhol = (k, r) => r == null ? {} : {[k]: r}, Z = [{id: null, po: 0, r: p.ra}, ...K], V = [...K, {id: null, od: L, r: p.rb}];
  const kratky = i => V[i].od - Z[i].po < (i === 0 && x.tvar.S[0] > -DOTYK || i === K.length && x.tvar.S[1] < L + DOTYK ? PRI_KONCI : NAJKRATSIA);      // kúsok za krajným väzníkom je len presah kresby, ak nejde po odkvap
  return Z.flatMap((z, i) => kratky(i) ? [] : [{medzi: [z.id, V[i].id], konce: {a: z.po ? bod(z.po) : p.a, b: i < K.length ? bod(V[i].od) : p.b, ...uhol('ra', z.r), ...uhol('rb', V[i].r)}}]);
}
export function rozdelUzlabnu(m, id) {
  const p = m.prvky.find(q => q.id === id), K = p && medziVaznikmi(m, p); if (!K || !K.length) return []; const {ra: _, rb: __, ...q} = JSON.parse(JSON.stringify(p)); delete p.ra; delete p.rb; Object.assign(p, K[0].konce);
  return [id, ...K.slice(1).map(k => { const n = {...q, id: noveId(m.prvky, 'k'), ...k.konce}; m.prvky.push(n); return n.id; })];
}
export function ustupNovym(m, nove) {
  const N = new Set(nove), T = new Map(m.typy.map(t => [t.id, t])), K = m.prvky.filter(p => !N.has(p.id) && p.typ === 'krov' && KRATKE.has(predpona(p.tid)) && !((T.get(p.tid) || {}).zarez > 0)); return K.length ? konceNaVaznikoch(m, K.map(p => p.id), N) : m.prvky;
}
