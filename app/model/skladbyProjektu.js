// Skladby v projekte: komu patria a ako sa menia. Skladbu (skladba.js) má typ drevenej steny a typ stropu (platí pre všetky ich steny a stropy), murovaná stena a strecha každá svoju – všade pole skl = id skladby.
//   Záklop stropu je vrstva hneď na stropniciach – jeho hrúbku (typ.zaklop, ráta s ňou poloha podlahy a spoje) drží skladba, keď ju typ má.
// Vlastník: tento súbor (mení model na mieste – vnútri stav.zmen); zvonka pridajSkladbu(M, vzor) → id (rovnaká sa nepridá druhý raz), upravSkladbu(M, id, fn(skladba)), odoberSkladbu(M, id), zosuladStropy(M) (po zmene skladby typu stropu),
//   jadroTypu(typ), jadroPrvku(m, p) → rozmer nosnej vrstvy | null, pouzitie(m, id) → [{n (kto), jadro}], tiazVProjekte(m, skladba) → kN/m², najdiSkladbu(m, id) → skladba | null, skladbaPrvku(m, p) (cez typ alebo vlastná) → skladba | null, premenVrstvy(m) (typy zo starších projektov: vrstvy zvonka a zvnútra → jedna skladba).
import {cisloPrvku} from './cisloPrvku.js';
import {platneSkladby, strany, tiaz} from './skladba.js';
import {jeDoska} from './latky.js';
import {vsetkyTypy, typSteny} from './typSteny.js';
import {typStropu, vsetkyTypyStropov} from './strop.js';
import {noveCislo} from './druhy.js';

const kopia = x => JSON.parse(JSON.stringify(x)), zoznam = m => (m.zadanie || {}).skladby || [];
export const najdiSkladbu = (m, id) => zoznam(m).find(s => s.id === id) || null;
export const skladbaPrvku = (m, p) => najdiSkladbu(m, p.typ === 'strop' ? typStropu(m.typy, p.tid).skl : p.typ === 'stena' && p.tid ? typSteny(m.typy, p.tid).skl : p.skl);
export const jadroTypu = t => ({t: t.h, b: t.b, roz: t.roz}), jadroPrvku = (m, p) => p.typ === 'strop' ? jadroTypu(typStropu(m.typy, p.tid)) : p.typ === 'stena' && p.tid ? jadroTypu(typSteny(m.typy, p.tid)) : null;

export function pridajSkladbu(M, vzor) {
  const L = zoznam(M), [n] = platneSkladby([{...kopia(vzor), id: noveCislo(L, 's')}]), je = L.find(s => s.n === n.n && s.d === n.d && JSON.stringify(s.vrstvy) === JSON.stringify(n.vrstvy)); if (je) return je.id; L.push(n); return n.id;
}
export function zosuladStropy(M) { for (const t of M.typy) { const s = /^ST/.test(t.id) && t.skl && najdiSkladbu(M, t.skl); if (!s) continue; const v = strany(s).von[0]; t.zaklop = v && jeDoska(v.k) ? v.t || 0 : 0; } }
export function upravSkladbu(M, id, fn) { const s = najdiSkladbu(M, id); if (s) { fn(s); zosuladStropy(M); } }
export function odoberSkladbu(M, id) { M.zadanie.skladby = zoznam(M).filter(s => s.id !== id); for (const x of [...M.typy, ...M.prvky]) if (x.skl === id) delete x.skl; for (const z of M.zadanie.stale) if (z.skladba === id) z.skladba = null; }

export function pouzitie(m, id) {
  const typy = [...vsetkyTypy(m.typy), ...vsetkyTypyStropov(m.typy)].filter(t => t.skl === id && m.prvky.some(p => p.tid === t.id)).map(t => ({n: t.n, jadro: jadroTypu(t)}));
  return typy.concat(m.prvky.filter(p => p.skl === id).map(p => ({n: cisloPrvku(p), jadro: p.typ === 'stena' ? {t: p.t} : null})));
}
export const tiazVProjekte = (m, s) => tiaz(s, (pouzitie(m, s.id)[0] || {}).jadro);

export function premenVrstvy(m) {
  const L = m.zadanie && Array.isArray(m.zadanie.skladby) ? m.zadanie.skladby : [], V = id => { const s = L.find(q => q && q.id === id); return s && Array.isArray(s.vrstvy) ? kopia(s.vrstvy) : []; };
  for (const t of Array.isArray(m.typy) ? m.typy : []) { if (!t || t.skl || !(t.von || t.dnu)) continue; const id = noveCislo(L, 's'); L.push({id, n: t.n || 'Stena', d: 'stena', vrstvy: [...V(t.von).reverse(), {jadro: true, t: t.h}, ...V(t.dnu)].map(v => /^osb/i.test(v.m) ? {k: 'osb', ...v, ...(t.dw > 0 && t.dh > 0 ? {f: [t.dw, t.dh]} : {})} : v)}); t.skl = id; }
}
