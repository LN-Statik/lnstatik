// Čo sa na drevenej stene kótuje – jedno miesto pre pohľad na stenu, úpravu v 3D aj výkres (23. 12. používateľ: „chcem vidieť aj osové vzdialenosti prvkov“): osi zvislých drev, svetlé medzery medzi nimi, skrátené pri otvoroch, otvory a výšky.
// Vlastník: tento súbor (čistý výpočet); zvonka kotySteny(x) → {osi, lica (kraje zvislých drev po celej výške), kratke (kraje skrátených od prahu), otvory: [s…] (miesta po stene, bez jej koncov), vysky: [z…] (spodok, vlastné prahy, pod horným prahom, vrch), rozpery: [z…] (osi vodorovných medzi stĺpikmi, najviac ROZPIER rôznych)}, susedneOsi(x, d) → {l, p} (osová vzdialenosť po najbližšie zvislé drevo alebo kraj steny z každej strany kusa d).
import {podlaPolohy} from './otvory.js';
import {rozsahKusu} from './upravyRamu.js';
import {medziPrahmi, obalKusu} from './kusySteny.js';

const ROVNAKE = 1, PRI_OTVORE = 200, ROZPIER = 4, stred = ([a, b]) => (a + b) / 2, vyska = d => { const Z = d.B.map(q => q[1]); return [Math.min(...Z), Math.max(...Z)]; };
const rozne = (L, a, b) => [...new Set(L.map(v => Math.round(v * 2) / 2))].sort((p, q) => p - q).filter((v, i, A) => v > a + ROVNAKE && v < b - ROVNAKE && (!i || v - A[i - 1] > 0.4));
export function kotySteny(x) {
  const t = x.tvar, [L0, L1] = t.S, O = podlaPolohy(x.p), S = x.dreva.filter(d => d.meno === 'stojka').map(d => { const [a, b] = vyska(d), r = rozsahKusu(d), [zd, zh] = medziPrahmi(x.dreva, t, stred(r)); return {r, hore: b >= zh - ROVNAKE, dole: a <= zd + ROVNAKE}; }), prahy = x.dreva.filter(d => d.vlastny).flatMap(d => { const q = obalKusu(d.B); return d.meno === 'prah' ? [q.z1] : d.meno === 'vrch' ? [q.z0] : []; }), cele = S.filter(q => q.hore), pri = q => O.some(o => Math.abs(q.r[1] - o.s) < PRI_OTVORE && q.r[1] <= o.s + 1 || Math.abs(q.r[0] - o.s - o.w) < PRI_OTVORE && q.r[0] >= o.s + o.w - 1);
  return {osi: rozne(cele.map(q => stred(q.r)), L0, L1), lica: rozne(cele.flatMap(q => q.r), L0, L1), kratke: rozne(S.filter(q => q.dole && !q.hore && !pri(q)).flatMap(q => q.r), L0, L1), otvory: rozne(O.flatMap(o => [o.s, o.s + o.w]), L0, L1), vysky: [t.z0, ...rozne([...prahy, t.zv], t.z0, t.vrch), t.vrch], rozpery: rozne(x.dreva.filter(d => d.meno === 'priecnik').map(d => stred(vyska(d))), t.z0, t.vrch).slice(0, ROZPIER)};
}
export function susedneOsi(x, d) {
  const o = stred(rozsahKusu(d)), [z0, z1] = vyska(d), S = x.dreva.filter(q => q.meno === 'stojka' && q.kluc !== d.kluc).filter(q => { const [a, b] = vyska(q); return Math.min(b, z1) - Math.max(a, z0) > ROVNAKE; }).map(q => stred(rozsahKusu(q))), [L0, L1] = x.tvar.S;
  return {l: o - Math.max(L0, ...S.filter(v => v < o - 0.4)), p: Math.min(L1, ...S.filter(v => v > o + 0.4)) - o};
}
