// Kópie vybratých prvkov posunuté o vektor (22. 12. používateľ: „vytvor mi aj funkciu kopírovania… skratka C“).
// Kopírujú sa celé prvky: stena aj so svojou pomúrnicou, plocha strechy = celá strecha, väzby krovu ostanú v tom istom type.
// Vlastník: tento súbor; zvonka kopirovatelne(prvky, ids) → [id], kopirujPrvky(prvky, ids, [dx, dy]) → id nových (pridá ich do zoznamu).
import {jePlocha, rozlozPlochu} from './strecha.js';
import {posunPrvky} from './posun.js';

export const kopirovatelne = (prvky, ids) => { const c = new Set(ids.map(id => jePlocha(id) ? rozlozPlochu(id).strecha : id)); return prvky.filter(p => c.has(p.id)).map(p => p.id); };
export function kopirujPrvky(prvky, ids, d) {
  const cisla = new Map(), nove = [];      // ďalšie voľné číslo každej predpony (s12 → s13)
  for (const p of prvky) { const [, a, n] = /^(\D+)(\d+)$/.exec(p.id) || []; if (a) cisla.set(a, Math.max(cisla.get(a) || 0, +n)); }
  for (const id of kopirovatelne(prvky, ids)) { const p = JSON.parse(JSON.stringify(prvky.find(q => q.id === id))), a = /^\D+/.exec(id)[0]; cisla.set(a, cisla.get(a) + 1); p.id = a + cisla.get(a); prvky.push(p); nove.push(p.id); }
  posunPrvky(prvky, nove, d); return nove;
}
