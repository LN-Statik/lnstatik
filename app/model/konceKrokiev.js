// Konce krokiev na nároží, v úžľabí, v hrebeni a pri inej krokve: kde krokva narazí na bok inej, tam sa oreže – zvislý rez v pôdoryse (ukosy.js).
//   Kto ustúpi: čo cez miesto prechádza ďalej, ide celé; v spoločnom konci ide nárožná a úžľabná, krokva väzby aj samostatná krokva skončí na ich bokoch; dve rovnako silné sa stretnú v osi uhla (dve nárožné v hrebeni).
//   Koniec so zadaným úkosom (ra, rb) sa neorezáva – ten má svoj rez; koniec na odkvape oreže len nárožná a úžľabná, ktorá pri ňom končí; krokvy na väzníkoch (typ bez zárezu) sa neorezávajú ani ostatné neorežú.
// Vlastník: tento súbor (čistá geometria v pôdoryse); zvonka cleny(Z) → [člen] (Z = základy väzieb, vazba.js), orezKonca(z, s, von, dnu, C, režim) → {s (kam siaha dlhší bok), rezy} | null (nič tam nie je) | {prazdna} (celá krokva je v inej)
//   (s je koniec na osi, von smer von po osi 1 alebo −1, dnu miesto na osi vnútri krokvy; režim 'hreben' = koniec sa stretne s druhou krokvou tej istej väzby, 'okraj' = koniec na odkvape alebo vo vrchole strechy: ďalej nejde a oreže ho len nárožná alebo úžľabná, ktorá je na tom mieste).
import {odcitaj, kolmy, skalar, vektorovy, plus, plocha, orez} from './rovina.js';
import {rovinaRezu, orezRezmi} from './ukosy.js';
import {PO_HRANE} from './druhy.js';

const DOSAH = 5, KONIEC = 10, ZONA = 600;      // mm: vôľa miesta konca; bližšie ku koncu člena = koniec v spoločnom bode; dĺžka krokvy, na ktorej sa hľadá, čo jej stojí v ceste
export const cleny = Z => Z.filter(z => !z.chyba && (!z.kratka || z.siroko)).flatMap(z => z.behy.map(([od, po]) => ({id: z.p.id, r: z.nad.r.id, P: z.p.a, u: z.u, n: z.n, h: z.typ.ks / 2, od, po, sila: PO_HRANE.has(z.pred) ? 2 : 1})));

export function orezKonca(z, s, von, dnu, C, rezim = null) {
  const {u, n, typ} = z, k = typ.ks / 2, E = plus(z.p.a, u, s), D = plus(z.p.a, u, dnu), sila = PO_HRANE.has(z.pred) ? 2 : 1, rezy = [], pouzite = new Set();
  const M = C.filter(q => q.id !== z.p.id && q.r === z.nad.r.id && Math.abs(vektorovy(u, q.u)) > 0.05).map(q => { const e = odcitaj(E, q.P), t = skalar(e, q.u); return {q, t, k: skalar(e, q.n), dnu: skalar(odcitaj(D, q.P), q.n), ide: t > q.od + KONIEC && t < q.po - KONIEC}; }).filter(m => m.dnu && (!rezim || m.q.sila > sila && (rezim === 'okraj' || m.ide)));
  // rez po boku člena na strane, kde je krokva (aj keď je kratšia ako polovica jeho hrúbky)
  const bok = m => { pouzite.add(m); const zn = Math.sign(m.dnu), v = [-zn * m.q.n[0], -zn * m.q.n[1]]; rezy.push({n: v, d: skalar(m.q.P, v) - m.q.h}); };
  for (const m of M) { const {q, t} = m, za = q.sila > 1 ? q.h : DOSAH; if (Math.abs(m.k) > q.h + DOSAH || t < q.od - za || t > q.po + za) continue;      // koniec nárožnej je šikmo zrezaný – siaha o kúsok ďalej ako jej os (aj pri veľmi krátkom hrebeni sa štyri nárožné stretnú)
    if (m.ide || q.sila > sila) bok(m); else if (q.sila === sila && sila === 2) { const w = plus([-u[0] * von, -u[1] * von], q.u, t > (q.od + q.po) / 2 ? -1 : 1); pouzite.add(m); rezy.push(rovinaRezu(E, Math.hypot(...w) < 1e-6 ? kolmy(u) : w, D)); } }
  // koniec krokvy v pôdoryse po orezaní; čo stojí hneď za koncom (väzba pri konci hrebeňa), oreže aj jeho špic. V hrebeni, na odkvape a tam, kde v tej istej čiare pokračuje iná (nárožná a za ňou úžľabná), sa krokva nepredĺži
  const vRade = C.some(q => { if (q.id === z.p.id || q.r !== z.nad.r.id || Math.abs(vektorovy(u, q.u)) > 0.05) return false; const e = odcitaj(E, q.P), t = skalar(e, q.u); return Math.abs(skalar(e, q.n)) < q.h && t > q.od - DOSAH && t < q.po + DOSAH && ((q.od + q.po) / 2 - t) * skalar(q.u, u) * von > 0; });
  const z0 = von > 0 ? Math.max(dnu, s - ZONA) : Math.min(dnu, s + ZONA), pas = po => [[z0, -k], [po, -k], [po, k], [z0, k]].map(([a, b]) => plus(plus(z.p.a, u, a), n, b)), koniec = () => rezy.length ? orezRezmi(pas(s + (rezim || vRade ? 0 : von * ZONA)), rezy) : pas(s);
  for (const m of M) { const {q} = m; if (pouzite.has(m) || !m.ide && q.sila <= sila || Math.sign(m.k) !== Math.sign(m.dnu)) continue; const c = skalar(q.n, q.P), t0 = skalar(q.u, q.P), Q = [[q.n, -c - q.h], [[-q.n[0], -q.n[1]], c - q.h], [q.u, -t0 - q.po - (q.sila > 1 ? q.h : 0)], [[-q.u[0], -q.u[1]], t0 + q.od]].reduce((X, [v, d]) => X.length < 3 ? X : orez(X, v[0], v[1], d), koniec()); if (Q.length > 2 && Math.abs(plocha(Q)) > 1) bok(m); }
  if (!rezy.length) return null; const B = koniec(); if (B.length < 3 || Math.abs(plocha(B)) < 1) return {prazdna: true}; const S = B.map(p => skalar(odcitaj(p, z.p.a), u)); return {s: von > 0 ? Math.max(...S) : Math.min(...S), rezy};
}
