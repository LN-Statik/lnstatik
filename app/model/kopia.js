// Kópie vybratých prvkov (22. 12. používateľ: „vytvor mi aj funkciu kopírovania… skratka C“): posunuté, otočené aj zrkadlené, jedna alebo celý rad.
// Kopírujú sa celé prvky: stena aj so svojou pomúrnicou, plocha strechy = celá strecha, väzby krovu ostanú v tom istom type; spoje idú s kópiou, keď sú v nej všetky ich drevá.
// Vlastník: tento súbor; zvonka kopirovatelne(prvky, ids) → [id], kopirujPrvky(prvky, ids, T | [T…]) → id nových (pridá ich do zoznamu; T = premena – premena.js, zoznam = viac kópií).
import {jePlocha, rozlozPlochu} from './strecha.js';
import {premen} from './premena.js';
import {spojeDriev, premenujDreva} from './spoj.js';

export const kopirovatelne = (prvky, ids) => { const c = new Set(ids.map(id => jePlocha(id) ? rozlozPlochu(id).strecha : id)); return prvky.filter(p => c.has(p.id) && p.typ !== 'spoj').map(p => p.id); };
export function kopirujPrvky(prvky, ids, T) {
  const cisla = new Map(), najdi = id => prvky.find(q => q.id === id), vzory = kopirovatelne(prvky, ids), spoje = spojeDriev(prvky, new Set(vzory)), nove = [];      // ďalšie voľné číslo každej predpony (s12 → s13)
  for (const p of prvky) { const [, a, n] = /^(\D+)(\d+)$/.exec(p.id) || []; if (a) cisla.set(a, Math.max(cisla.get(a) || 0, +n)); }
  const kopia = v => { const p = JSON.parse(JSON.stringify(najdi(v))), a = /^\D+/.exec(p.id)[0]; cisla.set(a, cisla.get(a) + 1); p.id = a + cisla.get(a); prvky.push(p); return p; };
  for (const t of [].concat(T)) { const M = new Map(vzory.map(v => [v, kopia(v).id])), L = [...M.values()]; for (const v of spoje) { const p = kopia(v); p.k = premenujDreva(p.k, M); } premen(prvky, L, t); nove.push(...L); }
  return nove;
}
