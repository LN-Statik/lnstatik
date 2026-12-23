// Druhy väzieb podľa predpony typu (22. 12. používateľ: „nárožný väzník atď. tieto pojmy ešte chýbajú“). Prvok má typ kreslenia (vaznik, krov, vaznica), predpona jeho typu hovorí, čo to je.
//   V väzník · N námetok (polovičný väzník od steny po nosný väzník) · PN nárožný väzník (polovičný, na nároží) · K väzba krokiev · KR krokva (jedna, medzi dvoma bodmi: na väzníkoch pri nároží, v klasickom krove námetková) · NK nárožná a UK úžľabná krokva · P väznica · W zavetrovací väzník · GL rebrík (panel.js)
//   Názvy podľa jeho zoznamu predpôn zo starej appky (K krokva, NK nárožná krokva, N námetok, GL rebrík, W zavetrovací väzník); 23. 12. používateľ na „krokvička“: „pozor… krokva… over si to“
// Vlastník: tento súbor; zvonka PODDRUHY[typ prvku] = [[predpona, krátky názov na tlačidlo, návod]…], nazovDruhu(predpona) → celý názov (nadpisy, výpisy, popisy), predpona(idTypu), POLOVICNE, KRATKE (nejdú sami po okraj strechy), PO_HRANE (ležia na nároží alebo v úžľabí), PO_JEDNOM (na nároží a v úžľabí je len jeden – rad nemajú a smer im dá strecha), NOSNE (na čom končí), RADI_SA (predpony, ktorým sa koniec sám skráti), vrstvy(typ, prvok) → počet, hrubkaVaznika(typ, prvok) → mm, noveCislo(zoznam, predpona) → ďalšie id, znackaTypu(id) → ako sa typ ukazuje (KR1 → K1), rozlisKrokvy(model) (väzba a krokva nemajú to isté číslo).
export const PODDRUHY = {
  vaznik: [['V', 'Väzník', 'zo steny na stenu'], ['N', 'Námetok', 'od steny po nosný väzník; na nároží sa skráti sám'], ['PN', 'Nárožný', 'z rohu stien po nároží k nosnému väzníku']],
  krov: [['K', 'Väzba', 'krokvy zo steny na stenu'], ['KR', 'Krokva', 'jedna krokva medzi dvoma bodmi (na väzníkoch, námetková); na nároží sa skráti sama'], ['NK', 'Nárožná', 'krokva po nároží'], ['UK', 'Úžľabná', 'krokva po úžľabí']],
  vaznica: [['P', 'Väznica', '']],
  panel: [['W', 'Zavetrovací', 'klik medzi dva väzníky'], ['GL', 'Rebrík', 'klik na presah pri štíte']],
};
const CELE = {PN: 'Nárožný väzník', K: 'Väzba krokiev', NK: 'Nárožná krokva', UK: 'Úžľabná krokva', W: 'Zavetrovací väzník'};
export const nazovDruhu = pred => CELE[pred] || (Object.values(PODDRUHY).flat().find(x => x[0] === pred) || [])[1] || null;
export const predpona = id => (/^[A-Z]+/.exec(id || '') || [''])[0];
export const POLOVICNE = new Set(['N', 'PN']), KRATKE = new Set(['KR', 'NK', 'UK']), PO_HRANE = new Set(['NK', 'UK']), PO_JEDNOM = new Set(['PN', 'NK', 'UK']), RADI_SA = new Set(['N', 'PN', 'KR', 'NK', 'UK']), NOSNE = {N: ['V', 'PN'], PN: ['V']};
// strojený väzník: 2 a viac rovnakých vrstiev tesne vedľa seba (vr typu, alebo len tohto kusu); hrúbka = všetky vrstvy spolu
const VRSTIEV = 6;
export const vrstvy = (typ, p) => Math.max(1, Math.min(VRSTIEV, Math.round((p && p.vr) || (typ && typ.vr) || 1)));
export const hrubkaVaznika = (typ, p) => typ.t * vrstvy(typ, p);
// krokva sa značí K1 ako väzba krokiev (23. 12. používateľ: „K1 ok“) – v údajoch ostáva KR (iný druh kusa), čísla majú s väzbou spoločné, aby K1 nebolo na výkrese dvakrát
const SPOLOCNE = {K: 'KR?', KR: 'KR?'};
export const znackaTypu = id => String(id).replace(/^KR(?=\d)/, 'K');
export const noveCislo = (L, pred) => pred + (1 + L.reduce((n, x) => { const m = new RegExp('^(?:' + (SPOLOCNE[pred] || pred) + ')(\\d+)$').exec(x.id); return m ? Math.max(n, +m[1]) : n; }, 0));      // ďalšie voľné číslo typu / prvku
// väzba a krokva s tým istým číslom (staršie projekty): nové číslo dostane tá, ktorá v projekte nie je použitá, inak krokva
export function rozlisKrokvy(m) {
  for (const k of m.typy.filter(t => /^KR\d+$/.test(t.id))) { const v = m.typy.find(t => t.id === znackaTypu(k.id)); if (!v) continue; const je = t => m.prvky.some(p => p.tid === t.id), t = je(k) && je(v) || je(v) ? k : v, stare = t.id; t.id = noveCislo(m.typy, predpona(stare)); for (const p of m.prvky) if (p.tid === stare) p.tid = t.id; }
}
