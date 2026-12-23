// Výplň námetku a nárožného väzníka (polovičný väzník: päta na stene, koncová zvislica na nosnom väzníku). Pravidlo je zmerané na výrobných súboroch 41 skutočných zákaziek – 469 námetkov, 154 nárožných (23. 12. používateľ: „námetky sa vygenerovali prečo takto divne?“):
//   Horný pás má medzi podopretiami najviac pole typu (vo výrobe do ~1 500 mm). Kým to stačí, sú v ňom len zvislice – nad podporou a koncová.
//   Dlhší: horný pás na rovnaké polia, z podpory diagonála do prvého horného uzla, ďalej cik-cak a z posledného uzla k päte koncovej zvislice. Pri dolnom páse od steny, kde sa pásy pri podpore dotýkajú, prvá diagonála nie je.
//   Pásy sa na začiatku nedotýkajú (zdvihnutá päta): nad podporou je zvislica, polia sa rátajú od nej a diagonála ide od jej päty; krátky má jednu k vrchu koncovej zvislice.
// Vlastník: tento súbor (čistý výpočet); zvonka VYROBNE_POLE, vyplnNametku({od, po (rozsah, kde sú oba pásy), di, zac, kon (má na začiatku / na konci vlastnú zvislicu), dotyk (pásy sa na začiatku dotýkajú), podpory [s…] (kde je nad nimi miesto, zľava), pole, miesto(s) (výška medzi pásmi)})
//   → {h: [{s, konec?}…] horné uzly, spoje: [[s dolného uzla, [poradie horného uzla…]]…]}.
export const VYROBNE_POLE = 1500;
const TOLERANCIA = 1.04, PRI_UZLE = 200, NAJSTRMSIA = 3;      // vo výrobe ešte 3 050 na dve polia; mm: uzol tesne pri podpore leží rovno nad ňou; tan 72° – strmšia diagonála sa nerobí
export function vyplnNametku({od, po, di, zac, kon, dotyk, podpory, pole, miesto}) {
  const h = [], spoje = [], daj = (s, o = {}) => h.push({s, ...o}) - 1, c = podpory.length ? podpory[0] : null, k = po - di; let dalsie = podpory.slice(1);
  if (!kon) return c == null ? {h, spoje} : {h: [{s: c}], spoje: [[c, [0]]]};      // nízky koniec: len zvislica nad podporou
  const zvislica = !dotyk && c != null, a = zvislica ? c : od, pata = zvislica ? c : zac ? od + di : null, hore = zvislica ? [daj(c)] : [], L = po - a;
  if (pata == null && Math.max(c == null ? L : c - od, c == null ? 0 : po - c) <= pole) { if (c != null) spoje.push([c, [daj(c)]]); }
  else if (pata != null && L <= pole) { const d = miesto(k) < NAJSTRMSIA * (k - pata) ? [daj(k, {konec: true})] : []; if (hore.length + d.length) spoje.push([pata, [...hore, ...d]]); }
  else { const n = Math.max(1, Math.ceil(L / (pole * TOLERANCIA)) - 1), S = Array.from({length: n}, (_, i) => a + L * (i + 1) / (n + 1)); if (pata == null && c != null && Math.abs(c - S[0]) < PRI_UZLE) S[0] = c;
    const U = S.map(s => daj(s)); if (pata != null) spoje.push([pata, [...hore, U[0]]]); else if (c != null && c <= S[0]) spoje.push([c, [U[0]]]); else if (c != null) dalsie = podpory;
    for (let i = 1; i < n; i++) spoje.push([(S[i - 1] + S[i]) / 2, [U[i - 1], U[i]]]); spoje.push([k, [U[n - 1]]]); }
  // ďalšie podpory (priečka pod námetkom): pritiahnu si dolný uzol medzi dvoma hornými, inak majú prút do najbližšieho horného
  for (const s of dalsie) { const q = spoje.find(([d, T]) => T.length === 2 && d !== pata && s > h[T[0]].s && s < h[T[1]].s); if (q) q[0] = s; else if (h.length && !spoje.some(([d]) => Math.abs(d - s) < PRI_UZLE)) spoje.push([s, [h.reduce((m, x, i) => Math.abs(x.s - s) < Math.abs(h[m].s - s) ? i : m, 0)]]); }
  return {h, spoje};
}
