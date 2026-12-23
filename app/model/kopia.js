// Kópie vybratých prvkov (22. 12. používateľ: „vytvor mi aj funkciu kopírovania… skratka C“): posunuté, otočené aj zrkadlené, jedna alebo celý rad.
// Kopírujú sa celé prvky: stena aj so svojou pomúrnicou a otvormi (drevená dostane novú značku), okno a dvere bez steny = ďalší otvor v tej istej stene, plocha strechy = celá strecha, väzby krovu ostanú v tom istom type; spoje idú s kópiou, keď sú v nej všetky ich drevá.
// Vlastník: tento súbor; zvonka kopirovatelne(prvky, ids) → [id], kopirujPrvky(prvky, ids, T | [T…], typy) → id nových (pridá ich do zoznamu; T = premena – premena.js, zoznam = viac kópií).
import {jePlocha, rozlozPlochu} from './strecha.js';
import {premen} from './premena.js';
import {jeOtvor, rozlozOtvor, najdiOtvor, kopirujOtvor} from './otvory.js';
import {ocislujSteny} from './drevostena.js';
import {spojeDriev, premenujDreva} from './spoj.js';
import {premenujPopis} from './kotvaPopisu.js';

const ciele = ids => new Set(ids.map(id => jePlocha(id) ? rozlozPlochu(id).strecha : id)), sameOtvory = (prvky, ids) => { const c = ciele(ids); return ids.filter(id => jeOtvor(id) && !c.has(rozlozOtvor(id).stena) && najdiOtvor(prvky, id)); };      // otvory, ktorých stena sa nekopíruje
export const kopirovatelne = (prvky, ids) => { const c = ciele(ids); return prvky.filter(p => c.has(p.id) && p.typ !== 'spoj').map(p => p.id).concat(sameOtvory(prvky, ids)); };
export function kopirujPrvky(prvky, ids, T, typy = []) {
  const cisla = new Map(), c = ciele(ids), vzory = prvky.filter(p => c.has(p.id) && p.typ !== 'spoj'), S = new Set(spojeDriev(prvky, new Set(vzory.map(p => p.id)))), spoje = prvky.filter(p => S.has(p.id)), otvory = sameOtvory(prvky, ids), nove = [];      // ďalšie voľné číslo každej predpony (s12 → s13)
  for (const p of prvky) { const [, a, n] = /^(\D+)(\d+)$/.exec(p.id) || []; if (a) cisla.set(a, Math.max(cisla.get(a) || 0, +n)); }
  const kopia = v => { const p = JSON.parse(JSON.stringify(v)), a = /^\D+/.exec(p.id)[0]; cisla.set(a, cisla.get(a) + 1); p.id = a + cisla.get(a); if (p.typ === 'stena') delete p.c; prvky.push(p); return p; };
  for (const t of [].concat(T)) { const M = new Map(vzory.map(v => [v.id, kopia(v).id])), L = [...M.values()]; for (const v of spoje) { const p = kopia(v); p.k = premenujDreva(p.k, M); } for (const p of prvky) if (p.typ === 'popis' && L.includes(p.id)) premenujPopis(p, M); premen(prvky, L, t); nove.push(...L, ...otvory.map(id => kopirujOtvor(prvky, id, t.f)).filter(Boolean)); }
  ocislujSteny(prvky, typy); return nove;
}
