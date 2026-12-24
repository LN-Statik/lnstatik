// Rovnomerné miesta na pásoch väzníka: kde by boli uzly, keby sa každé pole medzi pevnými miestami (konce pásu, zlomy, podpery, koncová zvislica) rozdelilo na rovnaké diely približne po zadanej vzdialenosti.
//   Sú to len záchytné miesta – výplň sa podľa nich sama nemení (24. 12. používateľ: „iba naznačí, kde by boli symetrické body.. buď to využijem, alebo nie.. automatické rozmiestnenie samé od seba nechcem“).
//   To isté na ploche medzi susednými kusmi krovu, tam je zadaná vzdialenosť najväčšia dovolená (24. 12. používateľ: „rozdeľ na časti tak, aby si dodržal raster max 1000 mm.. ale nech to viem nastaviť“).
// Vlastník: tento súbor (čistý výpočet); zvonka diely(d, po) → {n, d} (medzera d na n rovnakých dielov, žiadny väčší ako po), rovnomerneMiesta({S0, S1} (kraje výplne), {h: [s…], d: [s…]} (pevné miesta), po (mm)) → {h, d: [{s, n (koľko dielov má pole), d (dĺžka dielu)}…]}.
const SPOLU = 100;      // mm: dve pevné miesta bližšie pri sebe nerobia pole – platí to, ktoré je v zozname neskôr (špička valby pred zlomom pásu)
export const diely = (d, po) => { const n = Math.max(1, Math.ceil(d / po - 1e-6)); return {n, d: d / n}; };
export function rovnomerneMiesta({S0, S1}, pevne, po) {
  const pas = K => { const B = [S0, S1]; for (const s of [...K].reverse()) if (s > S0 && s < S1 && B.every(b => Math.abs(b - s) >= SPOLU)) B.push(s); B.sort((a, b) => a - b); return B.slice(1).flatMap((b, i) => { const a = B[i], n = Math.max(1, Math.round((b - a) / po)), d = (b - a) / n; return Array.from({length: n - 1}, (_, j) => ({s: a + d * (j + 1), n, d})); }); };
  return {h: pas(pevne.h), d: pas(pevne.d)};
}
