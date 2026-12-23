// Názvy drevených častí steny na obrazovke aj na výkrese – jedno miesto (23. 12. používateľ: „terminologické názvy si skús nájsť a aplikovať ich správne“). Odkiaľ sú: NAZVOSLOVIE.md.
//   V kóde majú kusy krátke kľúče (d.meno): stojka = stĺpik, vrch = horný prah, priecnik = rozpera.
// Vlastník: tento súbor (čisté údaje); zvonka NAZVY {kľúč: názov}, nazovKusa(drevo, stena x) → názov podľa úlohy (rohový, okenný, dverný stĺpik, stĺpik nad prekladom…).
export const NAZVY = {stojka: 'Stĺpik', prah: 'Dolný prah', vrch: 'Horný prah', preklad: 'Preklad', parapet: 'Parapetná priečka', priecnik: 'Rozpera', doska: 'Diagonála', vzpera: 'Vzpera', paska: 'Zavetrovacia páska', kus: 'Voľný kus'};
const VEDLA = {d: 'Stĺpik pod parapetom', h: 'Stĺpik nad prekladom'};
export function nazovKusa(d, x) {
  if (d.meno !== 'stojka') return NAZVY[d.meno]; const k = d.rucna ? ((x.p.st || []).find(q => q.id === d.rucna) || {}).z || d.kluc : d.kluc, [, id, cast] = /^(o\d+):(k?)[lp]\d*$/.exec(k) || [], o = id && (x.p.otvory || []).find(q => q.id === id);
  if (o) return cast ? (o.d === 'dvere' ? 'Dverný stĺpik' : 'Okenný stĺpik') : 'Stĺpik pod prekladom'; const vedla = /^r\d+([dh])$/.exec(k); if (vedla) return VEDLA[vedla[1]];
  const i = k === 'ka' ? 0 : k === 'kb' ? 1 : -1; return i < 0 ? NAZVY.stojka : x.rohy && x.rohy[i] ? 'Rohový stĺpik' : 'Krajný stĺpik';
}
