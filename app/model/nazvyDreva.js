// Názvy drevených častí steny na obrazovke aj na výkrese – jedno miesto (23. 12. používateľ: „terminologické názvy si skús nájsť a aplikovať ich správne“). Odkiaľ sú: NAZVOSLOVIE.md.
//   V kóde majú kusy krátke kľúče (d.meno): stojka = stĺpik, vrch = horný prah, priecnik = rozpera.
// Vlastník: tento súbor (čisté údaje); zvonka NAZVY {kľúč: názov}, nazovKusa(drevo, stena x) → názov podľa úlohy (rohový, okenný, dverný stĺpik, stĺpik nad prekladom…),
//   SKUPINY_KUSOV [[kľúč, názov]…] a skupinaKusa(drevo, stena x) → kľúč: kde v stene kus je – výpis kusov je podľa nich rozdelený (23. 12. používateľ: „prahy… stojky… nadokenné prvky… aby sa to ľahšie odsledovalo“).
export const NAZVY = {stojka: 'Stĺpik', prah: 'Dolný prah', vrch: 'Horný prah', preklad: 'Preklad', parapet: 'Parapetná priečka', priecnik: 'Rozpera', doska: 'Diagonála', vzpera: 'Vzpera', paska: 'Zavetrovacia páska', kus: 'Voľný kus'};
const VEDLA = {d: 'Stĺpik pod parapetom', h: 'Stĺpik nad prekladom'};
// pôvodný kľúč stĺpika (ručne posunutý si ho pamätá) a či je krátky: nad prekladom (h) alebo pod parapetom (d)
const povod = (d, x) => { const r = d.rucna && (x.p.st || []).find(q => q.id === d.rucna) || {}, k = r.z || d.kluc; return {k, vedla: r.p || (/^r\d+([dh])$/.exec(k) || [])[1]}; };
export function nazovKusa(d, x) {
  if (d.meno !== 'stojka') return NAZVY[d.meno]; const {k, vedla} = povod(d, x), [, id, cast] = /^(o\d+):(k?)[lp]\d*$/.exec(k) || [], o = id && (x.p.otvory || []).find(q => q.id === id);
  if (o) return cast ? (o.d === 'dvere' ? 'Dverný stĺpik' : 'Okenný stĺpik') : 'Stĺpik pod prekladom'; if (vedla) return VEDLA[vedla];
  const i = k === 'ka' ? 0 : k === 'kb' ? 1 : -1; return i < 0 ? NAZVY.stojka : x.rohy && x.rohy[i] ? 'Rohový stĺpik' : 'Krajný stĺpik';
}
export const SKUPINY_KUSOV = [['prah', 'Prahy'], ['stlpik', 'Stĺpiky'], ['nad', 'Nad otvormi'], ['pod', 'Pod oknami'], ['rozpera', 'Rozpery'], ['vystuz', 'Výstuž'], ['kus', 'Voľné kusy']];
const SKUPINA = {prah: 'prah', vrch: 'prah', preklad: 'nad', parapet: 'pod', priecnik: 'rozpera', doska: 'vystuz', vzpera: 'vystuz', paska: 'vystuz', kus: 'kus'};
export const skupinaKusa = (d, x) => SKUPINA[d.meno] || {h: 'nad', d: 'pod'}[povod(d, x).vedla] || 'stlpik';
