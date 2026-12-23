// Nové kusy krovu vedľa hotového: v zadanej vzdialenosti, alebo rovnomerne medzi ním a susedom (23. 12. používateľ: „nech viem ľahko zadať nový väzník v nejakej vzdialenosti už od druhého väzníka.. vytvoriť kópiu medzi väzníkmi rovnomerne“).
//   Kópia je ten istý typ; na novom mieste skončí tam, kde by skončila pri kreslení (posunKrovu.js), väzníku dá tvar strecha nad ním.
// Vlastník: tento súbor; zvonka vzdialenosti(text, počet) → [mm…] | null (text ako rozostup radu: „900“, „1000 5x840“), rovnomerne(d, n) → [mm…], kopieVedla(m, id, zn, [mm…]) → {prvky, ids}, posunNa(M, id, o) (posunie kus o o mm v smere kolmice – mení model).
import {odcitaj, jednotkovy, kolmy, plus} from '../model/rovina.js';
import {citajRozostup} from '../model/rad.js';
import {noveCislo} from '../model/druhy.js';
import {posunKusy} from './posunKrovu.js';

const NAJVIAC = 200, desatina = v => Math.round(v * 10) / 10, kolmica = p => kolmy(jednotkovy(odcitaj(p.b, p.a)));
const posun = (p, n, o) => () => { p.a = plus(p.a, n, o).map(desatina); p.b = plus(p.b, n, o).map(desatina); };
export function vzdialenosti(text, pocet = 1) {
  const r = citajRozostup(text); if (r == null) return null; const polia = Array.isArray(r) ? r : Array.from({length: Math.max(1, Math.min(NAJVIAC, Math.round(pocet) || 1))}, () => r); let d = 0; return polia.slice(0, NAJVIAC).map(v => d += v);
}
export const rovnomerne = (d, n) => Array.from({length: n}, (_, i) => d * (i + 1) / (n + 1));
export function kopieVedla(m, id, zn, D) {
  const M = {...m, prvky: JSON.parse(JSON.stringify(m.prvky))}, p = M.prvky.find(q => q.id === id), n = kolmica(p), ids = [];
  for (const d of D) { const q = {...JSON.parse(JSON.stringify(p)), id: noveCislo(M.prvky, /^\D+/.exec(p.id)[0])}; M.prvky.push(q); ids.push(q.id); posunKusy(M, [q], posun(q, n, zn * d)); }
  return {prvky: M.prvky, ids};
}
export function posunNa(M, id, o) { const p = M.prvky.find(q => q.id === id); posunKusy(M, [p], posun(p, kolmica(p), o)); }
