// Horný pás námetku a nárožného väzníka za nosným: pokiaľ siaha a ako sa skončí.
//   Najviac o typ.za; námetok len po bok nárožia (tam dostane úkos), nárožný po vrchol, kde sa s druhým stretne zvislým pokosom v rovine hrebeňa (tak sa vyrábajú).
//   Keď mu stojí v ceste väzník s pásom v plnej výške strechy (vo vrchole valby, na hrebeni prístrešku, v kúte pri úžľabí), skončí na jeho boku – zo skutočných domov 24. 12.: nárožné väzníky trčali cez väzník vo vrchole. Väzník, ktorý má pás znížený o krokvu, mu miesto necháva.
// Vlastník: tento súbor (čistý výpočet); zvonka zaNosnym(P, u, L, typ, plochy, uk, smer, stop?) → {Lh (koniec na osi), rezH: [rez] | null, vrchol?: true (zvislý koniec)}, stojiVCeste(p, u, L, typ (so svojím za), plochy, väzníky, vazba(prvok) → väzník s tvarom) → {s (jeho bok na osi), smer (° v pôdoryse)} | null.
import {odcitaj, kolmy, plus, skalar, vektorovy} from './rovina.js';
import {vyskaV} from './pasy.js';
import {smerUhla, uholSmeru, dlzkaUkosu, rovinaRezu} from './ukosy.js';
import {NA_BOKU, pokles, prvyZlom, hrebeneVrcholu, rovinaNad} from './nadvaznost.js';
import {predpona} from './druhy.js';

const NA_NAROZI = 150, DALEKO = 1e5, PO_BOK = 6, VYSKA = 2;      // mm: tak blízko osi nárožia je bok nárožného väzníka; PO_BOK × hrúbka = kam až sa za koncom hľadá zlom strechy; menší zásah do výšky je zaokrúhlenie

export function zaNosnym(P, u, L, typ, plochy, uk, smer, stop = null) {
  const K = poNarozie(P, u, L, typ, plochy, uk, smer), v = stop && smerUhla(stop.smer), e = stop && dlzkaUkosu(typ.t, u, v); if (!stop || K.Lh <= stop.s - e) return K;
  const dnu = plus(P, u, -DALEKO), z = predpona(typ.id) === 'PN' && prvyZlom(P, u, stop.s + PO_BOK * typ.t, plochy, null, true);      // pri vrchole sa nárožný aj tu stretne s druhým v rovine hrebeňa
  return {Lh: Math.min(K.Lh, stop.s + e), rezH: [...(K.rezH || []), rovinaRezu(plus(P, u, stop.s), v, dnu), ...(z && !K.vrchol ? hrebeneVrcholu(P, u, z.s, plochy).map(h => rovinaRezu(plus(P, u, z.s), h, dnu)) : [])], vrchol: true};
}
export function stojiVCeste(p, u, L, typ, plochy, V, vazba) {
  let naj = null; for (const v of V) { if (v.pd !== p.pd || predpona(v.tid) !== 'V') continue; const e = odcitaj(v.a, p.a), w = odcitaj(v.b, v.a), sin = vektorovy(u, w) / Math.hypot(...w); if (Math.abs(sin) < 0.2) continue; const s = vektorovy(e, w) / Math.hypot(...w) / sin; if (s < L || s > L + (typ.za || 0) + 2 * typ.t || naj && s > naj.s) continue;
    const x = vazba(v), T = x && x.tvar, q = vektorovy(e, u) / sin, bok = s - (x ? x.sirka : 0) / 2 / Math.abs(sin), S = plus(p.a, u, s), r = rovinaNad(plochy, S); if (!T || !r || bok < L - NA_BOKU || q < T.S[0] || q > T.S[1]) continue;
    const siroko = [-1, 0, 1].map(k => Math.max(T.S[0], Math.min(T.S[1], q + k * typ.t / 2 / Math.abs(sin)))), spodok = r[0] * S[0] + r[1] * S[1] + r[2] - pokles(p.a, u, s, typ.t, plochy) - typ.hp * Math.hypot(1, r[0] * u[0] + r[1] * u[1]); if (siroko.some(k => vyskaV(T.H, k) > spodok + VYSKA && vyskaV(T.R, k) - vyskaV(T.H, k) < Math.max(1, (x.typ.kr || 0) * Math.hypot(1, r[0], r[1]) - 1))) naj = {s: bok, smer: uholSmeru(x.u)}; }
  return naj;
}

function poNarozie(P, u, L, typ, plochy, uk, smer) {
  const Lx = L + Math.max(typ.za || 0, uk), dnu = plus(P, u, -DALEKO), z = prvyZlom(P, u, Lx + PO_BOK * typ.t, plochy, null, true); if (!z) return {Lh: Lx, rezH: null};      // dnu = pred začiatkom: pri krátkom námetku v rohu leží rez skôr ako líc steny
  if (predpona(typ.id) === 'PN') { const X = z.s <= Lx + 1 ? hrebeneVrcholu(P, u, z.s, plochy) : []; return X.length ? {Lh: z.s + (X.length === 1 ? dlzkaUkosu(typ.t, u, X[0]) : 0), rezH: X.map(v => rovinaRezu(plus(P, u, z.s), v, dnu)), vrchol: true} : {Lh: Math.min(Lx, z.s), rezH: null}; }
  if (!z.smer) return {Lh: Math.min(Lx, z.s), rezH: null};
  // námetok pod vrcholom valby: jeden bok dreva narazí na jedno nárožie, druhý na druhé alebo na hrebeň – koniec dostane rez z oboch strán
  const n = kolmy(u), Z = [-1, 1].map(k => { const E = plus(P, n, k * typ.t / 2), q = prvyZlom(E, u, Lx + PO_BOK * typ.t, plochy, null, true); return q && q.smer && Math.abs(skalar(q.smer, u)) > 0.02 ? {...q, E} : null; });
  const B = Z.filter(Boolean).concat(Z[0] && Z[1] ? [] : {...z, E: P}); if (B.length > 1 && Math.abs(vektorovy(B[0].smer, B[1].smer)) > 0.02) { const R = B.map(q => rovinaRezu(plus(q.E, u, q.s - typ.t / 2 / Math.abs(vektorovy(u, q.smer))), q.smer, dnu)).filter(r => skalar(r.n, plus(P, u, Lx)) + typ.t / 2 * Math.abs(skalar(r.n, n)) > r.d + 0.5); return {Lh: Math.min(Lx, ...R.map(r => (r.d - skalar(r.n, P)) / skalar(r.n, u))), rezH: R.length ? R : null}; }
  const sin = Math.abs(vektorovy(u, z.smer)), kNarozi = (z.s - L) * sin, naPN = smer && Math.abs(vektorovy(smer, z.smer)) < 0.02 && kNarozi > 0 && kNarozi < NA_NAROZI && Math.abs(kNarozi - typ.t / 2) > 1, bok = naPN ? L : z.s - typ.t / 2 / sin, e = dlzkaUkosu(typ.t, u, z.smer); return bok - e >= Lx ? {Lh: Lx, rezH: null} : {Lh: Math.min(naPN ? Infinity : Lx, bok + e), rezH: [rovinaRezu(plus(P, u, bok), z.smer, dnu)]};      // naPN = končí na boku nárožného väzníka inej hrúbky: horný pás tam, kde dolný
}
