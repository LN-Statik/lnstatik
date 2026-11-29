// ================================================================== DATABÁZA SPOJOV (karta Väzník) – prostriedky a typy spojov
// Používateľ 10. 11. 2026: „databázu spojov chcem mať miesto, kde si to viem celé nastavovať; nový spoj sa dá použiť všade (spoločné), neskôr výkres detailu pre montáž“.
// Základ = katalóg z 1_SP_Gen_Pro2026.xlsm (hárky Detaily, Spojovaci, Kovanie, Doplnky). Úpravy kancelárie sa ukladajú do šablóny kancelárie (office().spj – data/sablony.json, spoločné pre všetky zákazky).
//   PROSTRIEDOK = jeden kus {id, sk, hu, g (sp spojovací / kov kovanie / dop doplnky), k druh tvaru (tht, klin, skr, kotva, tyc, hmoz, chem, mat, pod, uhol, spojka, pas, strm, patka, ine), d, l, a, b, w, h, t}
//   TYP SPOJA   = recept {id (kód A01…), g skupina, sym symbol, kd kde sa kladie (ul uloženie na pomúrnici, vv väzník na väzníku, zv zavetrenie na väzníku, *), sk popis, it [{pr, n}], pc [kusy s presnou polohou – editor typu]}
import {office, officeSave} from '../rozhranie/zadanie.js';

// ------------------------------------------------------------------ prostriedky (xlsm Spojovaci / Kovanie / Doplnky)
const P = (id, sk, hu, g, k, o = {}) => Object.assign({id, sk, hu, g, k}, o);
const tht = (d, l) => P('THT' + d + '-' + l, `THT Ø${d},0-${l}`, `Tányérfejű facsavar Ø${d},0-${l}`, 'sp', 'tht', {d, l});
const SEED_PR = [
  P('KONVEX4-40', 'Konvex Ø4,0-40', 'Bordásszeg Ø4,0-40', 'sp', 'klin', {d: 4, l: 40}),
  ...[[6, 80], [6, 100], [6, 120], [6, 180], [8, 80], [8, 100], [8, 120], [8, 140], [8, 160], [8, 180], [8, 200], [8, 240], [8, 260], [8, 280], [8, 300], [8, 320], [8, 360], [8, 400]].map(([d, l]) => tht(d, l)),
  P('VGZ7-180', 'VGZ Ø7,0-180', 'VGZ Ø7,0-180', 'sp', 'tht', {d: 7, l: 180}),
  P('KOTVA10-180', 'Kotva M10-180', 'Alapcsavar M10-180', 'sp', 'kotva', {d: 10, l: 180}),
  P('KOTVA12-180', 'Kotva M12-180', 'Alapcsavar M12-180', 'sp', 'kotva', {d: 12, l: 180}),
  P('KOTVA12-180CH', 'Kotva M12-180 chemická', 'Alapcsavar M12-180 kémiai', 'sp', 'kotva', {d: 12, l: 180}),
  P('KOTVA12-280', 'Kotva M12-280', 'Alapcsavar M12-280', 'sp', 'kotva', {d: 12, l: 280}),
  P('KOTVA10-120', 'Kotva M10-120', 'Alapcsavar M10-120', 'sp', 'kotva', {d: 10, l: 120}),
  P('KOTVA10-120CHS', 'Kotva M10-120 chem. so sitkom', 'Alapcsavar M10-120 kémiai kosárral', 'sp', 'kotva', {d: 10, l: 120}),
  P('KOTVA10-120CH', 'Kotva M10-120 chemická', 'Alapcsavar M10-120 kémiai', 'sp', 'kotva', {d: 10, l: 120}),
  P('KOTVA16-125', 'Kotva M16-125', 'Alapcsavar M16-125', 'sp', 'kotva', {d: 16, l: 125}),
  P('KOTVA16-200', 'Kotva M16-200', 'Alapcsavar M16-200', 'sp', 'kotva', {d: 16, l: 200}),
  P('TYC12-1M', 'Závitová tyč M12-1m', 'Menetes szár M12 dl.1 m', 'sp', 'tyc', {d: 12, l: 1000}),
  P('HMOZ12', 'Mosadzná rozperná kotva M12', 'Sárgaréz dübel M12', 'sp', 'hmoz', {d: 12, l: 50}),
  P('CHEM', 'Chemické lepidlo', 'Vegyi rögzítés', 'sp', 'chem'),
  P('MSKR12', 'Metrická skrutka M12', 'Metrikus csavar M12', 'sp', 'skr', {d: 12, l: 120}),
  P('MSKR12-80', 'Metrická skrutka M12-80', 'Metrikus csavar M12-80', 'sp', 'skr', {d: 12, l: 80}),
  P('MSKR12-120', 'Metrická skrutka M12-120', 'Metrikus csavar M12-120', 'sp', 'skr', {d: 12, l: 120}),
  P('MSKR10-120', 'Metrická skrutka M10-120', 'Metrikus csavar M10-120', 'sp', 'skr', {d: 10, l: 120}),
  P('MSKR10-160', 'Metrická skrutka M10-160', 'Metrikus csavar M10-160', 'sp', 'skr', {d: 10, l: 160}),
  P('MSKR10-180', 'Metrická skrutka M10-180', 'Metrikus csavar M10-180', 'sp', 'skr', {d: 10, l: 180}),
  P('RAMHM12', 'Rámová hmoždienka M12 so šesťhrannou hlavou', 'Keretdübel M12 hatlapfejű', 'sp', 'hmoz', {d: 12, l: 120}),
  P('UHOL05-21', 'Malý uhoľník 05_21', 'Sarokösszekötő (kicsi)', 'kov', 'uhol', {a: 70, b: 70, w: 55, t: 2}),
  P('UHOL05-22', 'Stredný uhoľník 05_22', 'Sarokösszekötő (közepes)', 'kov', 'uhol', {a: 90, b: 90, w: 65, t: 2.5}),
  P('UHOL05-23', 'Veľký uhoľník 05_23', 'Sarokösszekötő (nagy)', 'kov', 'uhol', {a: 105, b: 105, w: 90, t: 3}),
  P('SPOJKA05-31', 'Krokvová spojka 05_31', 'Szarufa csatlakozó 05_31', 'kov', 'spojka', {a: 170, b: 35, w: 35, t: 2}),
  P('PAS40', 'Zavetrovací pás 40mm dl.0,3m', 'Merevítő szalag 40mm hossz-0,3m', 'kov', 'pas', {w: 40, l: 300, t: 2}),
  P('STRM50-135', 'Strmeň 50x135', 'Gerendapapucs 50x135', 'kov', 'strm', {w: 50, h: 135, t: 2}),
  P('STRM60-120', 'Strmeň 60x120', 'Gerendapapucs 60x120', 'kov', 'strm', {w: 60, h: 120, t: 2}),
  P('STRM100-135', 'Strmeň 100x135', 'Gerendapapucs 100x135', 'kov', 'strm', {w: 100, h: 135, t: 2}),
  P('STRMV140-140', 'Strmeň vonkajší 140x140', 'Külső gerendapapucs 140x140', 'kov', 'strm', {w: 140, h: 140, t: 2.5}),
  P('STRML140-140', 'Strmeň ľavý 140x140', 'Balos gerendapapucs 140x140', 'kov', 'strm', {w: 140, h: 140, t: 2.5}),
  P('STRMP140-140', 'Strmeň pravý 140x140', 'Jobbos gerendapapucs 140x140', 'kov', 'strm', {w: 140, h: 140, t: 2.5}),
  P('STRMV-MAX', 'Strmeň vonkajší najväčší', 'Gerendapapucs - legnagyobb külső', 'kov', 'strm', {w: 160, h: 200, t: 3}),
  P('STRMI-MAX', 'Strmeň vnútorný najväčší', 'Gerendapapucs - legnagyobb belső', 'kov', 'strm', {w: 160, h: 200, t: 3}),
  P('STRMI140-200', 'Strmeň vnútorný 140x200', 'Belső gerendapapucs 140x200', 'kov', 'strm', {w: 140, h: 200, t: 2.5}),
  P('STRML140-200', 'Strmeň ľavý 140x200', 'Balos gerendapapucs 140x200', 'kov', 'strm', {w: 140, h: 200, t: 2.5}),
  P('STRMP140-200', 'Strmeň pravý 140x200', 'Jobbos gerendapapucs 140x200', 'kov', 'strm', {w: 140, h: 200, t: 2.5}),
  P('PLAT100-8', 'Oceľová platňa 100×100×8', 'Acéllemez 100×100×8', 'kov', 'plat', {w: 100, h: 100, t: 8}),
  P('PLAT120-10', 'Oceľová platňa 120×120×10', 'Acéllemez 120×120×10', 'kov', 'plat', {w: 120, h: 120, t: 10}),
  P('PLAT140-10', 'Oceľová platňa 140×140×10', 'Acéllemez 140×140×10', 'kov', 'plat', {w: 140, h: 140, t: 10}),
  P('PATKA', 'Pätka stĺpa', 'Oszloptalp', 'kov', 'patka', {w: 140, h: 150, t: 4}),
  P('ZAVES350', 'Atyp. záves 350mm', 'Atipikus gerendapapucs 350mm', 'kov', 'strm', {w: 50, h: 350, t: 3}),
  P('ZAVES350M', 'Atyp. záves modifikovaný 350mm', 'Atipikus gerendapapucs módosított 350mm', 'kov', 'strm', {w: 50, h: 350, t: 3}),
  P('BKP135', 'Uholník BKP 135mm', 'Szögvas BKP 135mm', 'kov', 'uhol', {a: 135, b: 135, w: 60, t: 3}),
  ...[8, 10, 12, 14, 16, 18, 20, 22, 24, 27, 30].flatMap(m => [
    P('MAT' + m, 'Matica M' + m, 'Hatlapú anya M' + m, 'dop', 'mat', {d: m}),
    P('PODV' + m, 'Veľká podložka M' + m, 'Nagy alátét M' + m, 'dop', 'pod', {d: m, w: m * 3.7}),
    P('PODM' + m, 'Malá podložka M' + m, 'Kis alátét M' + m, 'dop', 'pod', {d: m, w: m * 2.1})]),
];

// ------------------------------------------------------------------ typy spojov (xlsm Detaily; skupiny podľa legendy výkresu spojov)
export const GROUPS = [['A', 'Kotvenie'], ['B', 'THT skrutky'], ['C', 'Zavetrovací pás'], ['D', 'Uhoľníky'], ['E', 'Krokvová spojka'], ['F', 'Zavetrovací väzník'], ['G', 'Čiapka'], ['H', 'Detail'], ['I', 'Výnimočné']];
export const KD = {ul: 'väzník na pomúrnici', vv: 'väzník na väzníku', zv: 'zavetrenie na väzníku', '*': 'kdekoľvek'};
const T = (id, kd, it, sk) => ({id, g: id[0], kd, it: it.map(([pr, n]) => ({pr, n})), sk: sk || ''});
const SEED_TY = [
  T('A01', 'ul', [['KOTVA12-180', 1], ['PODV12', 1]], 'kotva pomúrnice'),
  T('A02', 'ul', [['TYC12-1M', 1], ['PODV12', 1], ['MAT12', 1], ['HMOZ12', 1]], 'závitová tyč + rozperná kotva'),
  T('A03', 'ul', [['TYC12-1M', 1], ['PODV12', 1], ['MAT12', 1], ['CHEM', 1]], 'závitová tyč + chemická kotva'),
  T('B01', 'ul', [['THT6-100', 2]], 'THT do pomúrnice'), T('B02', 'ul', [['THT8-120', 2]], 'THT do pomúrnice'),
  T('B03', 'ul', [['THT6-100', 4]], 'THT do pomúrnice'), T('B04', 'ul', [['THT6-120', 2]], 'THT do pomúrnice'),
  T('C01', 'ul', [['KONVEX4-40', 16], ['PAS40', 2]], 'zavetrovací pás obojstranne'), T('C02', 'ul', [['KONVEX4-40', 8], ['PAS40', 1]], 'zavetrovací pás jednostranne'),
  T('D01', 'ul', [['KONVEX4-40', 16], ['UHOL05-21', 2]], '2 uhoľníky'), T('D02', 'vv', [['KONVEX4-40', 16], ['UHOL05-21', 2]], '2 uhoľníky'),
  T('D03', 'ul', [['KONVEX4-40', 32], ['UHOL05-21', 4]], '4 uhoľníky'), T('D04', 'ul', [['KONVEX4-40', 8], ['UHOL05-21', 1]], '1 uhoľník'),
  T('D05', 'vv', [['KONVEX4-40', 8], ['UHOL05-21', 1]], '1 uhoľník'), T('D06', 'vv', [['KONVEX4-40', 16], ['UHOL05-21', 2]], '2 uhoľníky'),
  T('E01', 'ul', [['KONVEX4-40', 8], ['SPOJKA05-31', 1]], 'krokvová spojka'), T('E02', 'ul', [['KONVEX4-40', 16], ['SPOJKA05-31', 2]], '2 krokvové spojky'),
  T('F01', 'zv', [['THT6-120', 7]], 'zavetrovací väzník bez OSB'), T('F02', 'zv', [['THT6-120', 7]], 'zavetrovací väzník bez OSB'), T('F03', 'zv', [['THT6-120', 7]], 'zavetrovací väzník bez OSB'),
  T('F04', 'zv', [['THT6-180', 7]], 'zavetrovací väzník s OSB'), T('F05', 'zv', [['THT6-180', 7]], 'zavetrovací väzník s OSB'), T('F06', 'zv', [['THT6-180', 7]], 'zavetrovací väzník s OSB'),
  T('F07', 'zv', [['THT6-120', 1]], 'zavetrenie – 1 THT'), T('F08', 'zv', [['THT6-180', 1]], 'zavetrenie – 1 THT cez OSB'),
  T('G01', 'vv', [['THT8-160', 2]], 'čiapka'), T('G02', 'vv', [['THT8-120', 2]], 'čiapka'), T('G03', 'vv', [['KONVEX4-40', 8], ['UHOL05-21', 1]], 'čiapka s uhoľníkom'),
  T('H01', '*', [['KONVEX4-40', 2], ['STRMV140-140', 1]], 'strmeň 140×140'), T('H02', '*', [['KONVEX4-40', 2], ['STRM50-135', 1]], 'strmeň 50×135'),
  T('H03', '*', [['KOTVA10-120', 4], ['PODM10', 8], ['PATKA', 2]], 'pätky stĺpa'), T('H04', '*', [['THT8-100', 1]], 'THT'), T('H05', '*', [['THT8-400', 2]], 'dlhé THT'),
  T('H06', '*', [['KOTVA10-120CHS', 2], ['PODV10', 2], ['STRMV140-140', 1]], 'strmeň na chemických kotvách'), T('H07', '*', [['KOTVA10-120CHS', 2], ['PODV10', 2], ['STRMV-MAX', 1]], 'veľký strmeň na kotvách'),
  T('H08', '*', [['STRMI-MAX', 1]], 'vnútorný strmeň'),
  T('I01', '*', [['THT8-100', 1]], ''), T('I02', '*', [['THT8-260', 1]], ''), T('I08', '*', [['KOTVA12-180', 1], ['PODV12', 1]], ''),
  T('I09', '*', [['MSKR10-120', 4], ['STRM50-135', 1], ['PODV10', 4], ['MAT10', 4]], 'strmeň na skrutkách'),
];

// symbol do pôdorysu: tvar podľa skupiny, farba podľa skupiny, kód pri symbole
export const SYM_COL = {A: '#7B3FA0', B: '#1F5FA8', C: '#2E7D4F', D: '#C62828', E: '#B8860B', F: '#00838F', G: '#6D4C41', H: '#D84315', I: '#455A64'};
export function symSvg(g, x, y, r, col) { col = col || SYM_COL[g] || '#333'; const s = (a) => `stroke="${col}" stroke-width="${a || 1.2}" fill="none" vector-effect="non-scaling-stroke"`, f = n => n.toFixed(1);
  switch (g) {
    case 'A': return `<rect x="${f(x - r)}" y="${f(y - r)}" width="${f(2 * r)}" height="${f(2 * r)}" ${s()}/><line x1="${f(x - r)}" y1="${f(y - r)}" x2="${f(x + r)}" y2="${f(y + r)}" ${s()}/><line x1="${f(x - r)}" y1="${f(y + r)}" x2="${f(x + r)}" y2="${f(y - r)}" ${s()}/>`;
    case 'B': return `<line x1="${f(x - r)}" y1="${f(y - r)}" x2="${f(x + r)}" y2="${f(y + r)}" ${s(1.6)}/><line x1="${f(x - r)}" y1="${f(y + r)}" x2="${f(x + r)}" y2="${f(y - r)}" ${s(1.6)}/>`;
    case 'C': return `<polygon points="${f(x)},${f(y - r)} ${f(x + r)},${f(y + r * 0.8)} ${f(x - r)},${f(y + r * 0.8)}" ${s()}/>`;
    case 'D': return `<path d="M${f(x - r)} ${f(y - r)}V${f(y + r)}H${f(x + r)}" ${s(1.6)}/>`;
    case 'E': return `<polygon points="${f(x)},${f(y - r)} ${f(x + r)},${f(y)} ${f(x)},${f(y + r)} ${f(x - r)},${f(y)}" ${s()}/>`;
    case 'F': return `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" ${s()}/><line x1="${f(x - r)}" y1="${f(y)}" x2="${f(x + r)}" y2="${f(y)}" ${s()}/>`;
    case 'G': return `<path d="M${f(x - r)} ${f(y + r * 0.6)}L${f(x)} ${f(y - r)}L${f(x + r)} ${f(y + r * 0.6)}" ${s(1.6)}/>`;
    case 'H': return `<polygon points="${[0, 1, 2, 3, 4].map(i => { const a = -Math.PI / 2 + i * 4 * Math.PI / 5; return f(x + r * Math.cos(a)) + ',' + f(y + r * Math.sin(a)); }).join(' ')}" ${s()}/>`;
    default: return `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" ${s()}/><circle cx="${f(x)}" cy="${f(y)}" r="${f(r * 0.4)}" fill="${col}"/>`;
  }
}

// ------------------------------------------------------------------ knižnica = základ + úpravy kancelárie (office().spj = {pr: {id: zmena|null}, ty: {id: zmena|null}})
const clone = o => JSON.parse(JSON.stringify(o));
const own = () => { const O = office(); if (!O.spj) O.spj = {pr: {}, ty: {}}; O.spj.pr = O.spj.pr || {}; O.spj.ty = O.spj.ty || {}; return O.spj; };
export function lib() {
  const o = (office() || {}).spj || {}, pr = {}, ty = {};
  SEED_PR.forEach(p => { pr[p.id] = clone(p); }); SEED_TY.forEach(t => { ty[t.id] = clone(t); });
  Object.entries(o.pr || {}).forEach(([id, v]) => { if (v === null) delete pr[id]; else pr[id] = Object.assign(pr[id] || {id}, v, {own: true}); });
  Object.entries(o.ty || {}).forEach(([id, v]) => { if (v === null) delete ty[id]; else ty[id] = Object.assign(ty[id] || {id, g: id[0] || 'I', kd: '*', it: [], sk: ''}, v, {own: true}); });
  return {pr, ty};
}
export const typeList = L => Object.values(L.ty).sort((a, b) => a.id.localeCompare(b.id, 'sk', {numeric: true}));
// pravidlá automatického návrhu spojov (druh miesta → typ spoja), spoločné pre firmu
export const getRules = () => Object.assign({}, ((office() || {}).spj || {}).rules || {});
export function saveRules(r) { const o = own(); o.rules = Object.assign({}, r); officeSave(); }
export function saveType(t) { const o = own(); const c = clone(t); delete c.own; o.ty[t.id] = c; officeSave(); }
export function delType(id) { const o = own(); if (SEED_TY.some(t => t.id === id)) o.ty[id] = null; else delete o.ty[id]; officeSave(); }
export function savePr(p) { const o = own(); const c = clone(p); delete c.own; o.pr[p.id] = c; officeSave(); }
export function delPr(id) { const o = own(); if (SEED_PR.some(p => p.id === id)) o.pr[id] = null; else delete o.pr[id]; officeSave(); }
export function resetType(id) { const o = own(); delete o.ty[id]; officeSave(); }
export const isSeedType = id => SEED_TY.some(t => t.id === id);
export const PR_KINDS = [['tht', 'THT skrutka'], ['klin', 'klinec / konvex'], ['skr', 'metrická skrutka'], ['kotva', 'kotva'], ['tyc', 'závitová tyč'], ['hmoz', 'hmoždinka / rozperná kotva'], ['chem', 'chemické lepidlo'],
  ['mat', 'matica'], ['pod', 'podložka'], ['plat', 'oceľová platňa'], ['uhol', 'uhoľník'], ['spojka', 'krokvová spojka'], ['pas', 'pás'], ['strm', 'strmeň / záves'], ['patka', 'pätka stĺpa'], ['ine', 'iné']];
export const PR_GROUPS = [['sp', 'Spojovací materiál'], ['kov', 'Kovanie'], ['dop', 'Doplnky']];
