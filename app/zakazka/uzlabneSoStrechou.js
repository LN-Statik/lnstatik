// Krokvy pri úžľabí po zmene strechy (24. 12. skúška úprav: úžľabná krokva po každej zmene zmizla a krokvy od úžľabia ostali krátke alebo dlhé).
//   Úžľabná a nárožná, ktorej hrana nezačína v rohu domu, si ľahne na tú istú hranu novej strechy (medzi tými istými stranami): dolu rovnako ďaleko od jej začiatku, hore od jej konca.
//   Keď je úžľabná z kusov medzi väzníkmi, rozdelí sa medzi ne znova; kus, ktorý tam nebol, nepribudne, ak bola rada kusov už predtým neúplná. Nerozdelená ostane jedna.
//   Krokva, ktorá pri úžľabí začína, začne rovnako ďaleko aj od nového.
// Vlastník: tento súbor (súčasť krovSoStrechou.js); zvonka hranyBezRohu({r0, r, plochy0, plochy, Z, hrany}) → {kusy (Set – o tieto sa postará), poloz({m0, m, ostali, zrus})}, natocenaNaVaznik({m0, m, r, plochy, prvky}, {p0, p}) (koniec nárožnej z rohu domu ostane na boku svojho väzníka), odUzlabia(plochy0, plochy, p0, p) (posunie začiatok krokvy p), stupa(plochy, p) → bool.
import {odcitaj, jednotkovy, kolmy, plus, skalar, vektorovy, dlzka} from '../model/rovina.js';
import {hranyStrechy, plochaNad, nosnyPriKonci, naNosne, NA_BOKU} from '../model/nadvaznost.js';
import {usekyStrechy} from '../model/podklad.js';
import {medziVaznikmi} from '../model/koniecKrokvy.js';
import {noveId} from '../projekt/model.js';

const NA_HRANE = 150, NA_ROHU = 5, VEDLA = 20, DOZADU = 3000, PRI_UZLABI = 600, UZLABIE = 0.02, TEN_ISTY = 60, PRI_VAZNIKU = 2000;      // mm: krokva leží na hrane; hrana ide cez roh domu; tak ďaleko od hrany sa zisťuje jej strana; dokiaľ sa za začiatkom krokvy hľadá úžľabie; krokva pri ňom začína; o koľko (sklon) je strecha za úžľabím strmšia; kus medzi tými istými väzníkmi; ako ďaleko sa hrana smie posunúť, aby koniec ostal na svojom väzníku
const desatina = q => q.map(v => Math.round(v * 10) / 10), na = (h, q) => skalar(h.v, odcitaj(q, h.A));
// šikmé hrany strechy a medzi ktorými stranami obrysu sú; roh = kde na hrane je roh domu (od neho sa meria začiatok krokvy, inak od začiatku hrany)
const popis = (F, r) => hranyStrechy(F).map(({A, B, narozie}) => { const a = A.slice(0, 2), b = B.slice(0, 2), v = jednotkovy(odcitaj(b, a)), S = plus(a, odcitaj(b, a), 0.5), strany = [1, -1].map(k => (plochaNad(F, plus(S, kolmy(v), k * VEDLA)) || {}).hrana); return {A: a, v, D: dlzka(odcitaj(b, a)), narozie, strany, roh: Math.max(0, ...r.body.filter(q => Math.abs(vektorovy(v, odcitaj(q, a))) < NA_ROHU).map(q => skalar(v, odcitaj(q, a))).filter(s => s < PRI_UZLABI * 3))}; });
const tie = (p, q) => p.slice().sort().join() === q.slice().sort().join();

// koniec k, ktorý bol na boku väzníka, bude na jeho boku aj na novej hrane h – ak k nemu hrana siaha
function naVaznik(m0, m, prvky, {p0, p}, k, h) {
  const n = nosnyPriKonci(m0.prvky, m0.typy, p0, k), v = n && Math.abs(n.d) <= NA_BOKU && prvky.find(q => q.id === n.id); if (!v) return; const w = jednotkovy(odcitaj(v.b, v.a)), sin = vektorovy(h.v, w), X = plus(h.A, h.v, vektorovy(odcitaj(v.a, h.A), w) / sin);
  if (na(h, X) < h.D + NA_HRANE && dlzka(odcitaj(X, p[k])) < PRI_VAZNIKU) Object.assign(p, naNosne(prvky, m.typy, {...p, [k]: X}, [v], [k]));
}

export function natocenaNaVaznik({m0, m, r, plochy, prvky}, x) {
  const h = popis(plochy, r).find(h => h.narozie && [x.p.a, x.p.b].every(q => Math.abs(vektorovy(h.v, odcitaj(q, h.A))) < NA_HRANE)); if (h) for (const k of ['a', 'b']) naVaznik(m0, m, prvky, x, k, h);
}

export function hranyBezRohu({r0, r, plochy0, plochy, Z, hrany}) {
  const H0 = popis(plochy0, r0), H = popis(plochy, r), kusy = new Set(), skupiny = new Map();
  for (const x of hrany) { if (x.pred === 'PN') continue; const h0 = H0.find(h => h.narozie === (x.pred === 'NK') && Math.abs(vektorovy(h.v, x.u)) < 0.02 && [x.p0.a, x.p0.b].every(q => Math.abs(vektorovy(h.v, odcitaj(q, h.A))) < NA_HRANE) && na(h, x.p0.b) > 0 && na(h, x.p0.a) < h.D); if (!h0 || x.pred === 'NK' && Z.S0.some(e => dlzka(odcitaj(e.A, h0.A)) < 2 * (e.p + NA_HRANE))) continue; kusy.add(x); (skupiny.get(h0) || skupiny.set(h0, []).get(h0)).push(x); }
  return {kusy, poloz({m0, m, ostali, zrus}) {
    for (const [h0, L] of skupiny) { const strany = h0.strany.map(i => i == null ? null : Z.roh(i)), h = H.find(q => q.narozie === h0.narozie && tie(q.strany, strany)); if (!h) { L.forEach(zrus); continue; }
      const nova = p0 => ({a: desatina(plus(h.A, h.v, h.roh - h0.roh + na(h0, p0.a))), b: desatina(plus(h.A, h.v, h.D - h0.D + na(h0, p0.b)))});
      if (L[0].pred !== 'UK' || L[0].typ.zarez > 0 || !L.some(x => ['a', 'b'].some(k => { const n = nosnyPriKonci(m0.prvky, m0.typy, x.p0, k); return n && Math.abs(n.d) <= NA_BOKU; }))) { for (const x of L) { Object.assign(x.p, nova(x.p0)); for (const k of ['a', 'b']) naVaznik(m0, m, ostali(), x, k, h); if (skalar(h.v, odcitaj(x.p.b, x.p.a)) < TEN_ISTY) zrus(x); } continue; }
      // rad kusov medzi väzníkmi: celá čiara od prvého po posledný sa rozdelí v starej aj v novej streche a polia sa spárujú podľa väzníkov
      const ids = new Set(L.map(x => x.p.id)), {ra: _, rb: __, ...vzor} = L[0].p0, S = L.flatMap(x => [na(h0, x.p0.a), na(h0, x.p0.b)]), cela = {...vzor, a: plus(h0.A, h0.v, Math.min(...S)), b: plus(h0.A, h0.v, Math.max(...S))}, rozdel = (M, prvky, p) => medziVaznikmi({...M, prvky: prvky.filter(q => !ids.has(q.id)).concat(p)}, p) || [{medzi: [null, null], konce: {a: p.a, b: p.b}}];
      const P0 = rozdel(m0, m0.prvky, cela), nov = {...vzor, ...nova(cela)}, P = skalar(h.v, odcitaj(nov.b, nov.a)) < TEN_ISTY ? [] : rozdel(m, ostali(), nov), pole = k => k.medzi.join(), stare = new Map(L.map(x => { const k = P0.find(q => Math.abs(na(h0, q.konce.a) - na(h0, x.p0.a)) < TEN_ISTY); return [k ? pole(k) : x.p.id, x]; })), uplne = P0.every(k => stare.has(pole(k))), volne = L.slice();
      const daj = (x, k) => { volne.splice(volne.indexOf(x), 1); delete x.p.ra; delete x.p.rb; Object.assign(x.p, k.konce); }, zvysok = P.filter(k => { const x = stare.get(pole(k)); if (x) daj(x, k); return !x; });
      if (uplne) for (const k of zvysok) if (volne.length) daj(volne[0], k); else m.prvky = m.prvky.concat({...vzor, id: noveId(m.prvky, 'k'), ...k.konce});
      volne.forEach(zrus); }
  }};
}

// kde na čiare krokvy začína rovina, po ktorej krokva stúpa, keď je tam úžľabie → vzdialenosť od jej začiatku (− = pred ním) | null
function uzlabie(plochy, p) {
  const u = jednotkovy(odcitaj(p.b, p.a)), s = DOZADU + dlzka(odcitaj(p.b, p.a)) * 0.75, U = usekyStrechy(plus(p.a, u, -DOZADU), u, 0, s + 1, plochy, s) || [], i = U.findIndex(x => x[0] <= s && x[1] >= s); return i > 0 && U[i][2] > U[i - 1][2] + UZLABIE ? U[i][0] - DOZADU : null;
}
// strecha pod krokvou niekde stúpa – inak po zmene nemá čo niesť
export const stupa = (plochy, p) => { const e = odcitaj(p.b, p.a); return (usekyStrechy(p.a, jednotkovy(e), 0, dlzka(e), plochy) || []).some(x => Math.abs(x[2]) > UZLABIE); };
export function odUzlabia(plochy0, plochy, p0, p) {
  const bolo = uzlabie(plochy0, p0), je = bolo != null && Math.abs(bolo) < PRI_UZLABI ? uzlabie(plochy, p) : null; if (je == null || Math.abs(je - bolo) < 0.5) return;
  p.a = desatina(plus(p.a, jednotkovy(odcitaj(p.b, p.a)), je - bolo)); delete p.ra;
}
