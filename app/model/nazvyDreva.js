// Názvy drevených častí steny na obrazovke aj na výkrese – jedno miesto (23. 12. používateľ: „terminologické názvy si skús nájsť a aplikovať ich správne“). Odkiaľ sú: NAZVOSLOVIE.md.
//   V kóde majú kusy krátke kľúče (d.meno): stojka = stĺpik, vrch = horný prah, priecnik = rozpera.
// Vlastník: tento súbor (čisté údaje); zvonka NAZVY {kľúč: názov}, nazovKusa(drevo, stena x) → názov podľa úlohy (rohový, okenný, dverný stĺpik, stĺpik nad prekladom…),
//   SKUPINY_KUSOV [[kľúč, názov]…] a skupinaKusa(drevo, stena x) → kľúč: kde v stene kus je – výpis kusov je podľa nich rozdelený (23. 12. používateľ: „prahy… stojky… nadokenné prvky… aby sa to ľahšie odsledovalo“).
export const NAZVY = {stojka: 'Stĺpik', prah: 'Dolný prah', vrch: 'Horný prah', preklad: 'Preklad', nadpriecka: 'Priečka nad otvorom', parapet: 'Parapetná priečka', vlozka: 'Vložka v rohu', priecnik: 'Rozpera', doska: 'Diagonála', vzpera: 'Vzpera', paska: 'Zavetrovacia páska', kus: 'Voľný kus'};
const VEDLA = {d: 'Stĺpik pod parapetom', h: 'Stĺpik nad prekladom'};
// pôvodný kľúč stĺpika (ručne posunutý si ho pamätá) a či je krátky: nad prekladom (h) alebo pod parapetom (d)
const povod = (d, x) => { const r = d.rucna && (x.p.st || []).find(q => q.id === d.rucna) || {}, k = r.z || d.kluc; return {k, vedla: r.p || (/^r\d+([dh])$/.exec(k) || /^o\d+:(d)[lp]$/.exec(k) || [])[1]}; };
export function nazovKusa(d, x) {
  if (d.meno !== 'stojka') return NAZVY[d.meno]; const {k, vedla} = povod(d, x), lezi = d.lezi ? ' naležato' : '', [, id, cast] = /^(o\d+):(k?)[lp]\d*$/.exec(k) || [], o = id && (x.p.otvory || []).find(q => q.id === id);
  if (o) return cast ? (o.d === 'dvere' ? 'Dverný stĺpik' : 'Okenný stĺpik') : 'Stĺpik pod prekladom'; if (vedla) return VEDLA[vedla];
  const i = /^ka\d*$/.test(k) ? 0 : /^kb\d*$/.test(k) ? 1 : -1; return (i < 0 ? /^t.+:\d+$/.test(k) ? 'Stĺpik pri styku' : NAZVY.stojka : x.rohy && x.rohy[i] ? 'Rohový stĺpik' : 'Krajný stĺpik') + lezi;
}
export const SKUPINY_KUSOV = [['prah', 'Prahy'], ['stlpik', 'Stĺpiky'], ['nad', 'Nad otvormi'], ['pod', 'Pod oknami'], ['rozpera', 'Rozpery'], ['vlozka', 'Vložky v rohu'], ['vystuz', 'Výstuž'], ['kus', 'Voľné kusy']];
const SKUPINA = {prah: 'prah', vrch: 'prah', preklad: 'nad', nadpriecka: 'nad', parapet: 'pod', priecnik: 'rozpera', vlozka: 'vlozka', doska: 'vystuz', vzpera: 'vystuz', paska: 'vystuz', kus: 'kus'};
export const skupinaKusa = (d, x) => SKUPINA[d.meno] || {h: 'nad', d: 'pod'}[povod(d, x).vedla] || 'stlpik';
