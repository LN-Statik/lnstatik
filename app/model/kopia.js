// Kópie vybratých prvkov (22. 12. používateľ: „vytvor mi aj funkciu kopírovania… skratka C“): posunuté, otočené aj zrkadlené, jedna alebo celý rad.
// Kopírujú sa celé prvky: stena aj so svojou pomúrnicou, plocha strechy = celá strecha, väzby krovu ostanú v tom istom type.
// Vlastník: tento súbor; zvonka kopirovatelne(prvky, ids) → [id], kopirujPrvky(prvky, ids, T | [T…]) → id nových (pridá ich do zoznamu; T = premena – premena.js, zoznam = viac kópií).
import {jePlocha, rozlozPlochu} from './strecha.js';
import {premen} from './premena.js';

export const kopirovatelne = (prvky, ids) => { const c = new Set(ids.map(id => jePlocha(id) ? rozlozPlochu(id).strecha : id)); return prvky.filter(p => c.has(p.id)).map(p => p.id); };
export function kopirujPrvky(prvky, ids, T) {
  const cisla = new Map(), vzory = kopirovatelne(prvky, ids).map(id => prvky.find(q => q.id === id)), nove = [];      // ďalšie voľné číslo každej predpony (s12 → s13)
  for (const p of prvky) { const [, a, n] = /^(\D+)(\d+)$/.exec(p.id) || []; if (a) cisla.set(a, Math.max(cisla.get(a) || 0, +n)); }
  for (const t of [].concat(T)) { const L = vzory.map(v => { const p = JSON.parse(JSON.stringify(v)), a = /^\D+/.exec(p.id)[0]; cisla.set(a, cisla.get(a) + 1); p.id = a + cisla.get(a); prvky.push(p); return p.id; }); premen(prvky, L, t); nove.push(...L); }
  return nove;
}
