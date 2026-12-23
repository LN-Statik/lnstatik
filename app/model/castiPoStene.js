// Veniec a základ po častiach pozdĺž steny (23. 12. používateľ: „základy môžu byť aj stupňovité.. tak isto veniec môže mať niekde inú výšku aj inú šírku.. pozdĺž jednej steny“).
//   stena.ven a stena.zak sú údaje prvej časti (od bodu a); dalsie?: [{od (mm od bodu a, kde časť začína), …tie isté údaje}] podľa od – každá časť platí po začiatok ďalšej, posledná po koniec steny. Stena ostáva celá.
// Vlastník: tento súbor (čistý výpočet, údaje steny nemení – vráti nové); zvonka casti(h, L?) → [{i, od, do, q (údaje časti)}…], castV(h, s) → tá istá položka pre miesto s, rozdelV(h, s, L) → {h, i} | null (pri kraji časti sa rozdeliť nedá), bezCasti(h, i) → údaje bez časti i | null (bola jediná), posunHranicu(h, i, s, L) → údaje, kde časť i začína v mieste s (susedné časti ostanú dlhé aspoň NAJKRATSIA),
//   posunute(h, f, L) (nové miesta: s → f(s)), obratene(h, L), odrezane(h, od, po) (kus steny), spojene(h1, L1, h2), platneCasti(h, platny(q)).
const NAJKRATSIA = 100;      // mm: kratšia časť nemá zmysel
const kopia = q => JSON.parse(JSON.stringify(q)), udaje = ({dalsie, od, ...q}) => q, rovnake = (a, b) => JSON.stringify(udaje(a)) === JSON.stringify(udaje(b));
export const casti = (h, L = Infinity) => { const D = [h, ...(h.dalsie || [])]; return D.map((q, i) => ({i, od: i ? q.od : 0, do: i + 1 < D.length ? D[i + 1].od : L, q})); };
export const castV = (h, s) => casti(h).findLast(c => c.od <= s) || casti(h)[0];
// z častí [{od, q}] zoradených podľa od späť údaje steny; susedné rovnaké sa zlúčia
function zloz(C) { const out = []; for (const c of C) if (!out.length || !rovnake(out.at(-1).q, c.q)) out.push(c); const [p, ...D] = out; return {...kopia(udaje(p.q)), ...(D.length ? {dalsie: D.map(c => ({od: Math.round(c.od), ...kopia(udaje(c.q))}))} : {})}; }
export function rozdelV(h, s, L) {
  const c = casti(h, L).find(x => s >= x.od + NAJKRATSIA && s <= x.do - NAJKRATSIA); if (!c) return null; const n = kopia(h); n.dalsie = [...(n.dalsie || [])]; n.dalsie.splice(c.i, 0, {od: Math.round(s), ...kopia(udaje(c.q))}); return {h: n, i: c.i + 1};
}
export function posunHranicu(h, i, s, L) { const C = casti(h, L); if (!i || !C[i]) return h; const n = kopia(h); n.dalsie[i - 1].od = Math.round(Math.max(C[i - 1].od + NAJKRATSIA, Math.min(C[i].do - NAJKRATSIA, s))); return n; }
export function bezCasti(h, i) { const C = casti(h).filter(c => c.i !== i); return C.length ? zloz(C) : null; }
export const posunute = (h, f, L) => { if (!h || !h.dalsie) return h; const C = casti(h).map(c => ({...c, od: c.i ? f(c.od) : 0})); const zac = Math.max(0, C.findLastIndex(c => c.i && c.od < NAJKRATSIA)); return zloz(C.slice(zac).filter((c, j) => !j || c.od <= L - NAJKRATSIA)); };
export const obratene = (h, L) => !h || !h.dalsie ? h : zloz(casti(h, L).reverse().map(c => ({od: L - c.do, q: c.q})));
export const odrezane = (h, od, po) => !h ? h : zloz(casti(h, Infinity).filter(c => c.do > od + 1 && c.od < po - 1).map(c => ({od: Math.max(0, c.od - od), q: c.q})));
export const spojene = (h1, L1, h2) => zloz([...casti(h1), ...casti(h2).map(c => ({od: L1 + c.od, q: c.q}))]);
export function platneCasti(h, platny) {
  const D = Array.isArray(h.dalsie) ? h.dalsie.filter(c => c && typeof c === 'object' && Number.isFinite(c.od) && c.od >= NAJKRATSIA).sort((a, b) => a.od - b.od).filter((c, i, L) => !i || c.od - L[i - 1].od >= NAJKRATSIA) : []; return {...platny(h), ...(D.length ? {dalsie: D.map(c => ({od: Math.round(c.od), ...platny(c)}))} : {})};
}
