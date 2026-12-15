// ================================================================== DATABÁZA SPOJOV (karta Väzník) – prostriedky a typy spojov
// Používateľ 10. 11. 2026: „databázu spojov chcem mať miesto, kde si to viem celé nastavovať; nový spoj sa dá použiť všade (spoločné), neskôr výkres detailu pre montáž“.
// Základ = katalóg z 1_SP_Gen_Pro2026.xlsm (hárky Detaily, Spojovaci, Kovanie, Doplnky). Úpravy kancelárie sa ukladajú do šablóny kancelárie (office().spj – data/sablony.json, spoločné pre všetky zákazky).
//   PROSTRIEDOK = jeden kus {id, sk, hu, g (sp spojovací / kov kovanie / dop doplnky), k druh tvaru (tht, klin, skr, kotva, tyc, hmoz, chem, mat, pod, uhol, spojka, pas, strm, patka, ine), d, l, a, b, w, h, t}
//   TYP SPOJA   = recept {id (kód A01…), g skupina, sym symbol, kd kde sa kladie (ul uloženie na pomúrnici, vv väzník na väzníku, zv zavetrenie na väzníku, *), sk popis, it [{pr, n}], pc [kusy s presnou polohou – editor typu]}
import {origSym} from './symorig.js';
import {office, officeSave, sklad} from '../rozhranie/zadanie.js';
// ------------------------------------------------------------------ párovanie so skladom Tectumu
export const skKey = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ø/g, '').replace(/[^a-z0-9]/g, '');
const SK_CAT = {tht: 'spoj', klin: 'spoj', skr: 'kot', kotva: 'kot', tyc: 'kot', hmoz: 'kot', chem: 'kot', mat: 'pod', pod: 'pod', plat: 'kov', uhol: 'kov', spojka: 'kov', pas: 'kov', strm: 'kov', patka: 'kov', ine: 'dop'};
export const skCatOf = p => p.g === 'dop' ? 'dop' : (SK_CAT[p.k] || (p.g === 'kov' ? 'kov' : 'spoj'));
// položka skladu k prostriedku: 1) ručne priradený kód, 2) zhodný názov (SK, Excel, HU), 3) rovnaký druh a rozmery
export function skOf(p) { const L = sklad().items || []; if (!p || !L.length) return null;
  if (p.skc) { const x = L.find(i => i.c === p.skc); if (x) return x; }
  const k = skKey(p.sk), kh = skKey(p.hu); let x = L.find(i => skKey(i.n) === k || skKey(i.xl) === k) || (kh && L.find(i => skKey(i.hu) === kh));
  if (x) return x;
  const d = i => i.d || {}, same = (a, b) => a != null && b != null && Math.abs(+a - +b) < .01;
  if (p.k === 'tht') x = L.find(i => i.sh === 'vrut' && (d(i).v || 'tanier') === 'tanier' && same(d(i).d, p.d) && same(d(i).l, p.l));
  else if (p.k === 'klin') x = L.find(i => i.sh === 'klinec' && same(d(i).d, p.d) && same(d(i).l, p.l));
  else if (p.k === 'kotva') x = L.find(i => i.sh === 'kotva' && same(d(i).M, p.d) && same(d(i).l, p.l) && !!d(i).chem === /chem/i.test(p.sk));
  else if (p.k === 'skr') x = L.find(i => i.sh === 'skrutka' && !d(i).v && same(d(i).M, p.d) && same(d(i).l, p.l));
  else if (p.k === 'tyc') x = L.find(i => i.sh === 'tyc' && same(d(i).M, p.d));
  else if (p.k === 'uhol') { const se = (String(p.id).match(/05-?(2\d)/) || [])[1] || (p.kpl4 ? '21' : ''); if (se) x = L.find(i => i.sh === 'uholnik' && String(i.xl || i.n || '').replace(/-/g, '_').includes('05_' + se)); }      /* 8. 12.: sortiment skladu – uholníky podľa série 05_2x */
  else if (p.k === 'spojka') x = L.find(i => i.sh === 'spojka');
  else if (p.k === 'pod') { const big = /440|veľk/i.test(p.id + ' ' + p.sk); x = L.find(i => i.sh === 'podlozka' && same(d(i).M, p.d) && !!d(i).big === big); }
  else if (p.k === 'mat') x = L.find(i => i.sh === 'matica' && same(d(i).M, p.d));
  return x || null; }
export const skStock = c => (sklad().stock || {})[c] || 0;
/* 12. 12. používateľ: Nastavenia → Sklad → Spoje – pri každom prostriedku „je na sklade“; pri symboloch sa ponúka len to, čo je na sklade.
   Predvolene: na sklade = spárované s položkou sortimentu z inventúry (.xls, ok = 1). Ručná voľba sa ukladá do kancelárie (office().spj.stk).
   Zdroj skladu je zatiaľ sklad Tectumu (sklad()); neskôr Odoo cez API – stačí vymeniť stockItem / stockQty. */
export const stockItem = p => skOf(p);
export const stockQty = p => { const x = stockItem(p); return x ? skStock(x.c) : 0; };
export const prStk = p => { const m = (((office() || {}).spj || {}).stk) || {}; if (m[p.id] != null) return !!m[p.id]; const x = stockItem(p); return !!(x && x.ok === 1); };
export function setPrStk(id, v) { const o = own(); o.stk = o.stk || {}; o.stk[id] = !!v; officeSave(); }

// ------------------------------------------------------------------ prostriedky (xlsm Spojovaci / Kovanie / Doplnky)
const P = (id, sk, hu, g, k, o = {}) => Object.assign({id, sk, hu, g, k}, o);
const tht = (d, l) => P('THT' + d + '-' + l, `THT Ø${d},0-${l}`, `Tányérfejű facsavar Ø${d},0-${l}`, 'sp', 'tht', {d, l});
const SEED_PR = [
  P('KONVEX4-40', 'Konvex Ø4,0-40', 'Bordásszeg Ø4,0-40', 'sp', 'klin', {d: 4, l: 40}),
  P('ANG4-50', 'Krúžkový klinec ANG Ø4,0-50 (ETA pre DMX)', 'Gyűrűs szeg ANG Ø4,0-50', 'sp', 'klin', {d: 4, l: 50}),
  ...[[6, 80], [6, 100], [6, 120], [6, 180], [8, 80], [8, 100], [8, 120], [8, 140], [8, 160], [8, 180], [8, 200], [8, 240], [8, 260], [8, 280], [8, 300], [8, 320], [8, 360], [8, 400]].map(([d, l]) => tht(d, l)),
  P('VGZ7-180', 'VGZ Ø7,0-180', 'VGZ Ø7,0-180', 'sp', 'tht', {d: 7, l: 180}),
  P('KOTVA10-180', 'Kotva M10-180', 'Alapcsavar M10-180', 'sp', 'kotva', {d: 10, l: 180}),
  P('KOTVA12-180', 'Rozperná kotva PBK M12×180 (DOMAX)', 'Feszítőhorgony PBK M12×180 (DOMAX)', 'sp', 'kotva', {d: 12, l: 180, pbk: 1, vyr: 'DOMAX', typ: 'PBK M12×180'}),
  P('POD440-12', 'Podložka DIN 440 M12 (veľkoplošná, pre drevo)', 'Alátét DIN 440 M12 (fához)', 'dop', 'pod', {d: 12, w: 44, t: 4}),      // DIN 440 R M12: d1 13,5 / d2 44 / s 4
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
  P('UHOL05-21', 'Uhoľník KPL 4 (DOMAX) 70×70×55×2,0', 'Szögvas KPL 4 (DOMAX) 70×70×55×2,0', 'kov', 'uhol', {a: 70, b: 70, w: 55, t: 2, kpl4: 1, vyr: 'DOMAX', typ: 'KPL 4'}),
  P('UHOL05-22', 'Stredný uhoľník 05_22', 'Sarokösszekötő (közepes)', 'kov', 'uhol', {a: 90, b: 90, w: 65, t: 2.5}),
  P('UHOL05-23', 'Veľký uhoľník 05_23', 'Sarokösszekötő (nagy)', 'kov', 'uhol', {a: 105, b: 105, w: 90, t: 3}),
  P('SPOJKA05-31', 'Krokvová spojka 05_31', 'Szarufa csatlakozó 05_31', 'kov', 'spojka', {a: 170, b: 35, w: 35, t: 2}),
  P('SPOJKA05-31L', 'Krokvová spojka DOMAX LK 1 (ľavá)', 'Szarufa csatlakozó DOMAX LK 1 (bal)', 'kov', 'spojka', {a: 170, b: 34.5, w: 34.5, t: 2, lr: 'L', lk: 1, al: 100}),      /* výkres 4661, ETA 22/0631: plech 2 mm, 2 ramená 100 × 34,5, spolu 170, 2 × 10 otvorov Ø5 */
  P('SPOJKA05-31P', 'Krokvová spojka DOMAX LK 2 (pravá)', 'Szarufa csatlakozó DOMAX LK 2 (jobb)', 'kov', 'spojka', {a: 170, b: 34.5, w: 34.5, t: 2, lr: 'P', lk: 1, al: 100}),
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
  T('A01', 'ul', [['KOTVA12-180', 1], ['POD440-12', 1]], 'rozperná kotva pomúrnice + podložka DIN 440'),
  T('A02', 'ul', [['TYC12-1M', 1], ['PODV12', 1], ['MAT12', 1], ['HMOZ12', 1]], 'závitová tyč + rozperná kotva'),
  T('A03', 'ul', [['TYC12-1M', 1], ['PODV12', 1], ['MAT12', 1], ['CHEM', 1]], 'závitová tyč + chemická kotva'),
  T('B01', '*', [['THT6-100', 2]], '2× THT Ø6,0-100 – horný pás'), T('B02', '*', [['THT8-120', 2]], '2× THT – spodný pás'),
  T('B03', '*', [['THT6-100', 4]], 'THT – spodný aj horný pás (2 dole, 2 hore)'), T('B04', '*', [['THT6-120', 2]], '2× THT Ø6,0-120 – spodný pás'), T('B05', '*', [['THT6-120', 4]], 'THT Ø6,0-120 – spodný aj horný pás (2 dole, 2 hore) – keď 6×100 nestačí'),
  T('C01', '*', [['KONVEX4-40', 16], ['PAS40', 2]], 'zavetrovací pás obojstranne'), T('C02', '*', [['KONVEX4-40', 8], ['PAS40', 1]], 'zavetrovací pás jednostranne'),
  T('D01', '*', [['KONVEX4-40', 16], ['UHOL05-21', 2]], '2 uhoľníky z oboch strán – horný pás'), T('D02', '*', [['KONVEX4-40', 16], ['UHOL05-21', 2]], '2 uhoľníky z oboch strán – spodný pás'),
  T('D03', '*', [['KONVEX4-40', 32], ['UHOL05-21', 4]], '4 uhoľníky – 2 z každej strany'), T('D04', '*', [['KONVEX4-40', 8], ['UHOL05-21', 1]], '1 uhoľník z jednej strany – horný pás'),
  T('D05', '*', [['KONVEX4-40', 8], ['UHOL05-21', 1]], '1 uhoľník z jednej strany – spodný pás'), T('D06', '*', [['KONVEX4-40', 16], ['UHOL05-21', 2]], '2 uhoľníky'),
  T('E01', '*', [['KONVEX4-40', 8], ['SPOJKA05-31', 1]], 'krokvová spojka – horný pás'), T('E02', '*', [['KONVEX4-40', 16], ['SPOJKA05-31', 2]], 'krokvová spojka – spodný pás'), T('E03', '*', [['KONVEX4-40', 8], ['SPOJKA05-31L', 1]], 'krokvová spojka DOMAX LK – ľavá / pravá (vo výpise polovica LK 1, polovica LK 2)'), T('E04', '*', [['KONVEX4-40', 8], ['SPOJKA05-31P', 1]], 'krokvová spojka LK 2 pravá – krokva na väzníku'),
  T('F01', 'zv', [['THT6-120', 7]], 'zavetrovací väzník bez OSB'), T('F02', 'zv', [['THT6-120', 7]], 'zavetrovací väzník bez OSB'), T('F03', 'zv', [['THT6-120', 7]], 'zavetrovací väzník bez OSB'),
  T('F04', 'zv', [['THT6-180', 7]], 'zavetrovací väzník s OSB'), T('F05', 'zv', [['THT6-180', 7]], 'zavetrovací väzník s OSB'), T('F06', 'zv', [['THT6-180', 7]], 'zavetrovací väzník s OSB'),
  T('F07', 'zv', [['THT6-120', 1]], 'zavetrenie – 1 THT'), T('F08', 'zv', [['THT6-180', 1]], 'zavetrenie – 1 THT cez OSB'),
  T('G01', '*', [['THT8-160', 2]], 'čiapka'), T('G02', '*', [['THT8-120', 2]], 'čiapka'), T('G03', '*', [['KONVEX4-40', 8], ['UHOL05-21', 1]], 'čiapka s uhoľníkom'),
  T('H01', '*', [['KONVEX4-40', 2], ['STRMV140-140', 1]], 'strmeň 140×140'), T('H02', '*', [['KONVEX4-40', 2], ['STRM50-135', 1]], 'strmeň 50×135'),
  T('H03', '*', [['KOTVA10-120', 4], ['PODM10', 8], ['PATKA', 2]], 'pätky stĺpa'), T('H04', '*', [['THT8-100', 1]], 'THT'), T('H05', '*', [['THT8-400', 2]], 'dlhé THT'),
  T('H06', '*', [['KOTVA10-120CHS', 2], ['PODV10', 2], ['STRMV140-140', 1]], 'strmeň na chemických kotvách'), T('H07', '*', [['KOTVA10-120CHS', 2], ['PODV10', 2], ['STRMV-MAX', 1]], 'veľký strmeň na kotvách'),
  T('H08', '*', [['STRMI-MAX', 1]], 'vnútorný strmeň'),
  T('I01', '*', [['THT8-100', 1]], ''), T('I02', '*', [['THT8-260', 1]], ''), T('I08', '*', [['KOTVA12-180', 1], ['PODV12', 1]], ''),
  T('I09', '*', [['MSKR10-120', 4], ['STRM50-135', 1], ['PODV10', 4], ['MAT10', 4]], 'strmeň na skrutkách'),
];

// symbol do pôdorysu: tvar podľa skupiny, farba podľa skupiny, kód pri symbole
// ------------------------------------------------------------------ SYMBOLY SPOJOV (systém z SP_Gen / montážneho pôdorysu TECTUM)
// Každý detail má vlastný symbol: TVAR a FARBA podľa skupiny (A kotvenie ✕ zelená, B THT △ oranžová, D uhoľníky ⊕ modrofialová, E krokvová spojka ▯▯ fialová,
// F zavetrovací väzník ◇ žltá, G čiapka ✡/△/□ tyrkysová…), VÝPLŇ podľa polohy: obrys = zhora (hore), plný = zospodu (dole), polovica = hore aj dole,
// ZNAČKA: bočné čiarky = z oboch strán prúta, dvojitý = dva kusy nad sebou. Typ si môže symbol nastaviť vlastný (ty.sym).
export const SYM_COL = {A: '#1FA34A', B: '#EA5A0C', C: '#0B8FC7', D: '#5257A8', E: '#8E2AA8', F: '#E0A100', G: '#139E90', H: '#C62828', I: '#5B6B76'};
export const SYM_SHAPES = [['x', '✕ pomúrnica → podklad'], ['tri', '△ väzník → pomúrnica'], ['sq', '□ väzník → väzník'], ['dia', '◇ zavetrenie → väzník'], ['ring', '○ samostatný detail'], ['hex', '⬡ drevostavba'], ['circx', '⊕ kruh s krížom'], ['dblrect', '▯▯ dvojitý obdĺžnik'], ['star', '✡ hviezda'], ['bar', '▬ pás'], ['pent', '⬠ päťuholník']];
export const SYM_FILLS = [['line', 'obrys – horný pás'], ['full', 'plný – spodný pás'], ['half', 'polovica – oba pásy'], ['diag', 'šikmo – diagonála / výplň']];
export const SYM_MARKS = [['', 'bez značky'], ['bars', 'bočné čiarky – z oboch strán'], ['dbl', 'zdvojený – dva kusy nad sebou'], ['bars dbl', 'z oboch strán + dva kusy'], ['arrow', 'šípka – smer']];
const GSHAPE = {A: 'x', B: 'tri', C: 'bar', D: 'circx', E: 'dblrect', F: 'dia', G: 'star', H: 'pent', I: 'ring'};
// symboly podľa pôvodného SP (výpis kovania – montáž)
const SEED_SYM = {A01: ['x', 'line'], A02: ['x', 'line', 'bars'], A03: ['x', 'full'], B01: ['tri', 'line'], B02: ['tri', 'full'], B03: ['dia', 'half'], B04: ['tri', 'line', 'bars'], B05: ['dia', 'half', 'bars'],
  C01: ['bar', 'full'], C02: ['bar', 'line'], D01: ['circx', 'line'], D02: ['circx', 'full'], D03: ['circx', 'line', 'dbl'], D04: ['sq', 'line'], D05: ['sq', 'full'], D06: ['circx', 'half'],
  E01: ['dblrect', 'line'], E02: ['dblrect', 'full'], E03: ['dblrect', 'line'], E04: ['dblrect', 'line'], F01: ['dia', 'line', 'arrow'], F07: ['dia', 'line', 'dbl'], F08: ['dia', 'full', 'dbl'], G01: ['star', 'half'], G02: ['tri', 'full', 'bars'], G03: ['sq', 'full', 'bars']};
// ================================================================== NOVÁ SADA SYMBOLOV (29. 11. 2026) – symbol sa ODVODÍ z detailu, aby sa dal prečítať bez legendy:
//   TVAR = čo spája:  ✕ pomúrnica → podklad (kotvenie) · △ väzník → pomúrnica · □ väzník → väzník · ◇ zavetrenie → väzník · ○ samostatný detail · ⬡ drevostavba
//   FARBA = čím:      oranžová THT · indigová uhoľník / spojka s klincami · modrá pás · zelená kotva · červená svorník · fialová strmeň / pätka · sivá klince
//   VÝPLŇ = výška:    obrys = horný pás · plný = spodný pás · polovica (hore obrys, dole plná) = oba pásy · šikmá polovica = diagonála / výplňový prút
//   ZNAČKY:           bočné čiarky = z oboch strán prúta · zdvojený = dva kusy nad sebou (presný detail hovorí kód pri symbole)
export const SYM_FAM = {tht: ['#E2550A', 'THT skrutky'], uhol: ['#3F44A0', 'uhoľník / spojka + klince'], pas: ['#0A70B5', 'zavetrovací pás'], kotva: ['#1B8A3A', 'kotva / závitová tyč'], skr: ['#C21F1F', 'svorník (metrická skrutka)'], strm: ['#7A1E9E', 'strmeň / záves / pätka'], klin: ['#4C5860', 'klince']};
export const SYM_WHERE = {x: 'pomúrnica → podklad', tri: 'väzník → pomúrnica', sq: 'väzník → väzník', dia: 'zavetrenie → väzník', ring: 'samostatný detail', hex: 'drevostavba'};
export const CATS = [['std', 'Štandardné – takmer na každej streche'], ['cast', 'Menej časté'], ['spec', 'Špecifické'], ['dre', 'Drevostavby']];
export const catOf = t => t.cat || (t.wd ? 'dre' : 'ABCDEFG'.includes(t.g) ? 'std' : t.g === 'H' ? 'cast' : 'spec');
export const SYM_HT = [['d', 'spodný pás – plný'], ['h', 'horný pás – obrys'], ['hd', 'oba pásy – polovica'], ['x', 'diagonála / výplň – šikmo'], ['', 'podľa druhu miesta']];
export const htOf = t => t ? (t.ht != null && t.ht !== '' ? t.ht : SEED_HT[t.id] || '') : '';
const SEED_HT = {B01: 'h', B02: 'd', B03: 'hd', B04: 'd', B05: 'hd', E01: 'h', E02: 'd', E03: 'h', E04: 'h',      /* LK aj na hornom páse námetku na valbovom nosníku (1. 12.) */
  G01: 'h', G02: 'h', G03: 'h', F01: 'x', F02: 'x', F03: 'x', F04: 'x', F05: 'x', F06: 'x', D01: 'h', D04: 'h', D02: 'd', D05: 'd', D06: 'd', H04: 'hd', H05: 'hd', I01: 'hd', I02: 'hd'};
export function symFam(ty, L) { const it = (ty.it || []).map(q => ({q, p: (L || lib()).pr[q.pr]})).filter(o => o.p), has = k => it.some(o => o.p.k === k);
  if (has('kotva') || has('tyc') || has('hmoz') || has('chem')) return 'kotva'; if (has('skr')) return 'skr'; if (has('strm') || has('patka')) return 'strm';
  if (has('uhol') || has('spojka')) return 'uhol'; if (has('pas')) return 'pas'; if (has('tht')) return 'tht'; return 'klin'; }
function symAuto(ty, L) { L = L || lib(); const fam = symFam(ty, L), it = (ty.it || []).map(q => ({q, p: L.pr[q.pr]})).filter(o => o.p), n = k => it.filter(o => k.includes(o.p.k)).reduce((a, o) => a + o.q.n, 0);
  const shape = ty.wd ? 'hex' : fam === 'kotva' ? 'x' : ty.kd === 'ul' ? 'tri' : ty.kd === 'vv' ? 'sq' : ty.kd === 'zv' ? 'dia' : 'ring';
  const ht = ty.ht != null && ty.ht !== '' ? ty.ht : SEED_HT[ty.id] || (ty.kd === 'zv' ? 'd' : ty.kd === '*' ? 'hd' : 'd');
  const plate = n(['uhol', 'spojka', 'pas']), rods = n(['tht']); let mark = '';
  if (plate >= 2) mark = 'bars'; if (plate >= 4) mark += (mark ? ' ' : '') + 'dbl';
  const tag = fam === 'kotva' ? (it.some(o => o.p.k === 'chem' || /chem/i.test(o.p.sk || '')) ? 'C' : it.some(o => o.p.k === 'hmoz') ? 'R' : '') : '';
  return {shape, fill: {d: 'full', h: 'line', hd: 'half', x: 'diag'}[ht] || 'full', mark, tag, col: SYM_FAM[fam][0], fam}; }
// varianta: poradie medzi typmi, ktoré by mali rovnaký symbol (zobrazí sa malé číslo)
let IDXC = {k: '', m: {}};
function symIdx(ty, L) { L = L || lib(); const T = typeList(L), k = T.map(t => t.id + JSON.stringify(t.it) + t.kd + (t.ht || '') + JSON.stringify(t.sym || 0)).join('|');
  if (IDXC.k !== k) { const m = {}, by = {}; T.forEach(t => { if (t.sym && Object.keys(t.sym).length) return; const S = symAuto(t, L), key = S.shape + S.fill + S.mark + S.col + S.tag; (by[key] = by[key] || []).push(t.id); });
    Object.values(by).forEach(ids => { if (ids.length > 1) ids.forEach((id, i) => { m[id] = i + 1; }); }); IDXC = {k, m}; }
  return IDXC.m[ty.id] || 0; }
export const symSet = () => (((office() || {}).spj || {}).symSet) || 'orig';
export function setSymSet(v) { const o = own(); o.symSet = v; officeSave(); }
export function symOf(ty) { if (!ty) return {shape: 'ring', fill: 'line', mark: '', col: SYM_COL.I};
  const o = ty.sym || {}; if (o.shape || o.fill || o.col) { const A = ty.it ? symAuto(ty) : {shape: 'ring', fill: 'line', mark: '', col: SYM_COL.I}; return {shape: o.shape || A.shape, fill: o.fill || A.fill, mark: o.mark != null ? o.mark : A.mark, col: o.col || A.col, idx: o.idx || 0}; }
  if (!ty.it) { const g = ty.g || String(ty.id || 'I')[0]; return {shape: GSHAPE[g] || 'ring', fill: 'line', mark: '', col: SYM_COL[g] || '#333'}; }
  const A = symAuto(ty); A.idx = symIdx(ty); return A; }
void SEED_SYM;
// SVG symbolu v strede (x, y), polomer r
/* symbol detailu projektu: červený krúžok s číslom; šrafa len v prstenci okolo (číslo ostane čisté) – obrys = horný pás, šrafa dookola = spodný, šrafa dole = oba */
/* 12. 12. používateľ (variant A): krúžok bez šrafovania – prázdny (horný pás) / plný (spodný) / polovica (oba); číslo z boku vpravo hore; sýta bordová */
export function projSym(ht, num, x, y, r, colOver) { const c = colOver || '#D81E48', f = v => v.toFixed(2), R = r * .78, sw = f(Math.max(.5, r * .13));
  const cx = x - r * .12, half = ht === 'hd' ? `<path d="M${f(cx - R)} ${f(y)} A${f(R)} ${f(R)} 0 0 0 ${f(cx + R)} ${f(y)} Z" fill="${c}"/>` : '';
  const body = `<circle class="pj" cx="${f(cx)}" cy="${f(y)}" r="${f(R)}" fill="${ht === 'd' ? c : '#fff'}" fill-opacity="${ht === 'd' ? 1 : .9}" stroke="${c}" stroke-width="${sw}"/>${half}${ht === 'hd' ? `<circle cx="${f(cx)}" cy="${f(y)}" r="${f(R)}" fill="none" stroke="${c}" stroke-width="${sw}"/>` : ''}`;
  return `${body}<text x="${f(cx + R * .78)}" y="${f(y - R * .62)}" font-family="Arial,Helvetica,sans-serif" font-size="${f(r * (num > 9 ? .74 : .88))}" font-weight="700" fill="${c}">${num == null ? '+' : num}</text>`; }
export function symSvgT(ty, x, y, r, colOver, noIdx) { if (ty && ty.proj) return projSym(ty.ht || 'h', ty.num, x, y, r, colOver);
  if (ty && ty.tpl) return projSym(ty.ht, null, x, y, r, colOver);
  if (ty && symSet() === 'orig' && !(ty.sym && Object.keys(ty.sym).length)) { const o = origSym(ty.id, x, y, r, colOver); if (o) return o; }
  const S = symOf(ty), col = colOver || S.col, f = n => n.toFixed(2), sw = Math.max(.9, r * .22), id = 'h' + Math.random().toString(36).slice(2, 7);
  const st = `stroke="${col}" stroke-width="${f(sw)}" stroke-linejoin="round" stroke-linecap="round"`, fill = S.fill === 'full' ? `fill="${col}" fill-opacity=".7"` : S.fill === 'half' || S.fill === 'diag' ? `fill="url(#${id})"` : 'fill="#fff" fill-opacity=".85"';
  const defs = S.fill === 'half' || S.fill === 'diag' ? `<defs><linearGradient id="${id}" x1="0" y1="0" x2="${S.fill === 'diag' ? 1 : 0}" y2="1"><stop offset=".5" stop-color="#fff" stop-opacity=".85"/><stop offset=".5" stop-color="${col}" stop-opacity=".7"/></linearGradient></defs>` : '';
  const P = a => a.map(([u, v]) => f(x + u * r) + ',' + f(y + v * r)).join(' '); let g = '';
  const shape = (sx, sy, k = 1) => { const Q = a => a.map(([u, v]) => f(sx + u * r * k) + ',' + f(sy + v * r * k)).join(' ');
    switch (S.shape) {
      case 'x': return `<line x1="${f(sx - r * k * .85)}" y1="${f(sy - r * k * .85)}" x2="${f(sx + r * k * .85)}" y2="${f(sy + r * k * .85)}" ${st.replace(/stroke-width="[^"]*"/, `stroke-width="${f(sw * 1.6)}"`)}/><line x1="${f(sx - r * k * .85)}" y1="${f(sy + r * k * .85)}" x2="${f(sx + r * k * .85)}" y2="${f(sy - r * k * .85)}" ${st.replace(/stroke-width="[^"]*"/, `stroke-width="${f(sw * 1.6)}"`)}/>` + (S.fill === 'full' ? `<circle cx="${f(sx)}" cy="${f(sy)}" r="${f(r * k * .3)}" fill="${col}"/>` : '');
      case 'tri': return `<polygon points="${Q([[0, -1], [.95, .75], [-.95, .75]])}" ${fill} ${st}/>`;
      case 'dia': return `<polygon points="${Q([[0, -1], [.72, 0], [0, 1], [-.72, 0]])}" ${fill} ${st}/>` + (S.fill === 'half' ? `<line x1="${f(sx - r * k * .72)}" y1="${f(sy)}" x2="${f(sx + r * k * .72)}" y2="${f(sy)}" ${st}/>` : '');
      case 'circx': return `<circle cx="${f(sx)}" cy="${f(sy)}" r="${f(r * k * .9)}" ${fill} ${st}/><line x1="${f(sx - r * k * .9)}" y1="${f(sy)}" x2="${f(sx + r * k * .9)}" y2="${f(sy)}" ${st}/><line x1="${f(sx)}" y1="${f(sy - r * k * .9)}" x2="${f(sx)}" y2="${f(sy + r * k * .9)}" ${st}/>`;
      case 'sq': return `<rect x="${f(sx - r * k * .75)}" y="${f(sy - r * k * .75)}" width="${f(r * k * 1.5)}" height="${f(r * k * 1.5)}" ${fill} ${st}/>`;
      case 'dblrect': return `<rect x="${f(sx - r * k * .6)}" y="${f(sy - r * k)}" width="${f(r * k * .55)}" height="${f(r * k * 1.4)}" ${fill} ${st}/><rect x="${f(sx + r * k * .05)}" y="${f(sy - r * k * .4)}" width="${f(r * k * .55)}" height="${f(r * k * 1.4)}" ${fill} ${st}/>`;
      case 'star': return `<polygon points="${Q([[0, -1], [.87, .5], [-.87, .5]])}" ${fill} ${st}/><polygon points="${Q([[0, 1], [.87, -.5], [-.87, -.5]])}" ${fill} ${st}/>`;
      case 'bar': return `<rect x="${f(sx - r * k)}" y="${f(sy - r * k * .35)}" width="${f(r * k * 2)}" height="${f(r * k * .7)}" ${fill} ${st}/>`;
      case 'hex': return `<polygon points="${Q([0, 1, 2, 3, 4, 5].map(i => { const a = i * Math.PI / 3; return [Math.cos(a) * .95, Math.sin(a) * .95]; }))}" ${fill} ${st}/>`;
      case 'pent': return `<polygon points="${Q([0, 1, 2, 3, 4].map(i => { const a = -Math.PI / 2 + i * 2 * Math.PI / 5; return [Math.cos(a), Math.sin(a)]; }))}" ${fill} ${st}/>`;
      default: return `<circle cx="${f(sx)}" cy="${f(sy)}" r="${f(r * k * .85)}" ${fill} ${st}/>`; } };
  const MK = String(S.mark || '').split(' ');
  if (MK.includes('dbl')) g = shape(x, y - r * .5, .62) + shape(x, y + r * .55, .62); else g = shape(x, y);
  // písmeno kotvy (R rozperná, C chemická) vpravo ako na pôvodných symboloch; číslo varianty malé v strede tvaru (len keď je inak rovnaký symbol)
  if (S.tag) g += `<text x="${f(x + r * 1.45)}" y="${f(y + r * .38)}" font-family="Arial,sans-serif" font-size="${f(r * 1.05)}" font-weight="700" text-anchor="middle" fill="${col}">${S.tag}</text>`;
  if (S.idx && !noIdx) { const cy = S.shape === 'tri' ? y + r * .3 : y, inv = S.fill === 'full'; g += `<text x="${f(x)}" y="${f(cy + r * .3)}" font-family="Arial,sans-serif" font-size="${f(r * (S.shape === 'tri' ? .78 : .9))}" font-weight="700" text-anchor="middle" fill="${col}" stroke="#fff" stroke-width="${f(r * .22)}" paint-order="stroke">${S.idx}</text>`; void inv; }
  if (MK.includes('bars')) g += `<line x1="${f(x - r * 1.35)}" y1="${f(y - r * .7)}" x2="${f(x - r * 1.35)}" y2="${f(y + r * .7)}" ${st}/><line x1="${f(x + r * 1.35)}" y1="${f(y - r * .7)}" x2="${f(x + r * 1.35)}" y2="${f(y + r * .7)}" ${st}/>`;
  if (MK.includes('arrow')) g += `<path d="M${f(x - r * 1.6)} ${f(y + r * .7)}V${f(y - r * .8)}M${f(x - r * 1.95)} ${f(y - r * .4)}L${f(x - r * 1.6)} ${f(y - r * .85)}L${f(x - r * 1.25)} ${f(y - r * .4)}" ${st} fill="none"/>`;
  void P; return defs + g; }
// starý podpis (skupina) – ponechaný kvôli kompatibilite
export function symSvg(g, x, y, r, col) { return symSvgT({id: g + '01', g}, x, y, r, col); }
// ------------------------------------------------------------------ knižnica = základ + úpravy kancelárie (office().spj = {pr: {id: zmena|null}, ty: {id: zmena|null}})
const clone = o => JSON.parse(JSON.stringify(o));
let LREV = 0, LIBC = null;      // knižnica sa skladá len po zmene (predtým pri každom volaní – stovky krát pri prekreslení)
const own = () => { LREV++; const O = office(); if (!O.spj) O.spj = {pr: {}, ty: {}}; O.spj.pr = O.spj.pr || {}; O.spj.ty = O.spj.ty || {}; return O.spj; };
// VERZIE DETAILOV: zákazka si pamätá verziu detailu, s ktorou bola navrhnutá (SP.tys) – keď sa detail v databáze prepíše, stará zákazka ostáva na svojej verzii, kým ju niekto neaktualizuje
let JOBTY = null; export function setJobTy(m) { JOBTY = m && Object.keys(m).length ? m : null; LREV++; }
export const jobTy = () => JOBTY || {};
/* ZAVETROVACÍ VÄZNÍK W (2. 12.): F01–F06 majú na zákazke skutočný počet THT podľa W (rovnaký počet = rovnaký detail) + 2 KPL 4 s 2×4 klincami – výpisy aj listy detailov */
let ZWTY = null, ZWK = 'null'; export function setZwTy(m) { const k = JSON.stringify(m || null); if (k === ZWK) return; ZWK = k; ZWTY = m && Object.keys(m).length ? m : null; LREV++; }
export function lib(base) { const O = office(); if (LIBC && LIBC.O === O && LIBC.j === JOBTY && LIBC.b === !!base && LIBC.r === LREV) return LIBC.v; const v = lib0(base); LIBC = {O, j: JOBTY, b: !!base, r: LREV, v}; return v; }
function lib0(base) {
  const o = (office() || {}).spj || {}, pr = {}, ty = {};
  SEED_PR.forEach(p => { pr[p.id] = clone(p); }); SEED_TY.forEach(t => { ty[t.id] = clone(t); });
  Object.entries(o.pr || {}).forEach(([id, v]) => { if (v === null) delete pr[id]; else pr[id] = Object.assign(pr[id] || {id}, v, {own: true}); });
  Object.entries(o.ty || {}).forEach(([id, v]) => { if (v === null) delete ty[id]; else ty[id] = Object.assign(ty[id] || {id, g: id[0] || 'I', kd: '*', it: [], sk: ''}, v, {own: true}); });
  if (JOBTY && !base) Object.entries(JOBTY).forEach(([id, v]) => { ty[id] = Object.assign({}, v, {job: true, newer: ty[id] ? ty[id].ver || 1 : 0}); });
  if (PROJTY) Object.entries(PROJTY).forEach(([id, v]) => { ty[id] = Object.assign({g: 'H', kd: '*', it: [], sk: ''}, v, {proj: true}); });
  if (ZWTY && !base) Object.entries(ZWTY).forEach(([id, v]) => { if (ty[id] && !(o.ty || {})[id]) ty[id] = Object.assign({}, ty[id], v); });      /* len nezmenený základný detail (vlastný detail kancelárie sa neprepisuje) */
  // A01: štandardná podložka rozpernej kotvy sa mení za veľkoplošnú drevársku DIN 440 – von ide 1 kotva + 1 podložka DIN 440 (používateľ 30. 11., tak aj v SP_Gen)
  if (ty.A01 && pr['POD440-12']) { const it = (ty.A01.it || []).map(q => q.pr === 'PODV12' ? Object.assign({}, q, {pr: 'POD440-12'}) : q); if (it.some((q, i) => q !== ty.A01.it[i])) ty.A01 = Object.assign({}, ty.A01, {it, pc: (ty.A01.pc || []).map(q => Object.assign({}, q, {acc: (q.acc || []).map(a => a.pr === 'PODV12' ? Object.assign({}, a, {pr: 'POD440-12'}) : a)}))}); }
  return {pr, ty};
}
/* 12. 12. používateľ: E04 zlúčená do E03 (LK ľavá aj pravá, pol napol); zavetrovací väzník len s číslom 1 – F02, F03, F05, F06 preč */
export const TY_ALIAS = {E04: 'E03'};
/* v knižnici (ľavá lišta) sa neukazujú: F02/F03/F05/F06 – číslo zavetrovacieho sa dáva samo podľa počtu THT; červené H01–H08 – nahradené detailmi projektu;
   zelené I01/I02/I08/I09 – ostávajú v programe (staré výkresy), nový vlastný štandardný detail sa pridá cez „+“ */
export const LIB_HIDE = new Set(['F02', 'F03', 'F05', 'F06', 'H01', 'H02', 'H03', 'H04', 'H05', 'H06', 'H07', 'H08', 'H09', 'I01', 'I02', 'I03', 'I04', 'I05', 'I06', 'I07', 'I08', 'I09']);
/* DETAILY PROJEKTU (12. 12. používateľ): neštandardné detaily len pre jednu zákazku (strmeň, svorníky…), číslované 1, 2, 3… – uložené pri zákazke (2D) */
let PROJTY = null; export function setProjTy(m) { PROJTY = m && Object.keys(m).length ? m : null; LREV++; }
export const projTy = () => PROJTY || {};
export const tyAlias = id => TY_ALIAS[id] || id;
export const typeList = L => Object.values(L.ty).filter(t => !TY_ALIAS[t.id]).sort((a, b) => a.id.localeCompare(b.id, 'sk', {numeric: true}));
// pravidlá automatického návrhu spojov (druh miesta → typ spoja), spoločné pre firmu
export const getRules = () => Object.assign({}, ((office() || {}).spj || {}).rules || {});
/* 13. 12. používateľ: pravidlá ukladania v 2D pri spoji – kladie ho tlačidlo A v situácii (r2d) a poloha symbolu (s2d); spoločné pre kanceláriu */
export const getR2d = () => Object.assign({}, ((office() || {}).spj || {}).r2d || {});
export const getS2d = () => Object.assign({}, ((office() || {}).spj || {}).s2d || {});
/* 13. 12. používateľ: Kríženie – pri spoji sa nastaví, ktorý prvok sa môže krížiť s ktorým (dvojice predpôn, napr. „V×POM“); nenastavené = podľa pravidiel */
export const getKr = () => Object.assign({}, ((office() || {}).spj || {}).kr || {});
/* 13. 12. používateľ: Stretnutie – pri spoji a dvojici z Kríženia presnejšie, kde sa stretávajú: {ax: len priesečník osí, pos: 'e' koniec | 'm' mimo konca} */
export const getSt = () => Object.assign({}, ((office() || {}).spj || {}).st || {});
export function setSt(t, pr, v) { const o = own(); o.st = o.st || {}; const S = o.st[t] = Object.assign({}, o.st[t]); if (!v || (!v.ax && !v.pos && !v.ext && !v.low && !v.who && !v.free)) delete S[pr]; else S[pr] = v; if (!Object.keys(S).length) delete o.st[t]; officeSave(); }
/* 13. 12. používateľ: spoj sa dá vypnúť pre automatické ukladanie (tlačidlo A) – zoznam Spoje */
export const getAoff = () => Object.assign({}, ((office() || {}).spj || {}).aoff || {});
export function setAoff(t, off) { const o = own(); o.aoff = o.aoff || {}; if (off) o.aoff[t] = true; else delete o.aoff[t]; officeSave(); }
/* 13. 12. používateľ: Natočenie – pri spoji a dvojici z Kríženia: symbol podľa osi prvku (ref = predpona) + uhol (r, °) */
export const getRo = () => Object.assign({}, ((office() || {}).spj || {}).ro || {});
export function setRo(t, pr, v) { const o = own(); o.ro = o.ro || {}; const S = o.ro[t] = Object.assign({}, o.ro[t]); if (!v || (!v.ref && v.r == null && !v.dx && !v.dy && !v.ang)) delete S[pr]; else S[pr] = v; if (!Object.keys(S).length) delete o.ro[t]; officeSave(); }
/* 13. 12. používateľ: Špeciálne – pri spoji: join = spojiť osi dotýkajúcich sa pomúrnic, dup = jeden spoj v jednom mieste (tolerancia mm) */
/* 13. 12. používateľ: Špeciálne platí naraz pre všetky spoje (spj.spg); staré nastavenie pri jednom spoji (spj.sp) sa prevezme */
export const getSp = () => { const s = (office() || {}).spj || {}; return Object.assign({}, s.spg || Object.values(s.sp || {})[0] || {}); };
export function setSp(v) { const o = own(); o.spg = Object.assign({}, v || {}); delete o.sp; officeSave(); }
/* 13. 12. používateľ: Zlúčenie spojov – keď na jednom mieste vyjdú spoje a aj b, dá sa namiesto nich c (napr. B01 horný + B02 spodný = B03) */
export const getCmb = () => ((((office() || {}).spj || {}).cmb) || []).map(x => Object.assign({}, x));
export function setCmb(L) { const o = own(); if (L && L.length) o.cmb = L; else delete o.cmb; officeSave(); }
/* 13. 12. používateľ: Segment – hlavný prvok, prvky, ktoré ho pretínajú, a ako sa do úsekov medzi nimi kladie spoj (napr. kotvy na pomúrnici medzi väzníkmi) */
export const getSg = () => Object.assign({}, ((office() || {}).spj || {}).sg || {});
export function setSg(t, L) { const o = own(); o.sg = o.sg || {}; if (L && L.length) o.sg[t] = L; else delete o.sg[t]; officeSave(); }
export function setKr(t, a) { const o = own(); o.kr = o.kr || {}; if (a == null) delete o.kr[t]; else o.kr[t] = [...new Set(a)]; officeSave(); }
export function setR2d(k, v) { const o = own(); o.r2d = o.r2d || {}; if (v == null) delete o.r2d[k]; else o.r2d[k] = !!v; officeSave(); }
export function setS2d(k, v) { const o = own(); o.s2d = o.s2d || {}; if (v == null) delete o.s2d[k]; else o.s2d[k] = v; officeSave(); }
/* 14. 12. používateľ: PRAVIDLÁ VÄZNÍKOV (Nastavenia → Väzníky) – rola prvkov, kedy aká podpera v statickom modeli, ktorý prvok sa napája na ktorý; spoločné pre kanceláriu.
   Podpery: prvé pravidlo (zhora), ktoré sedí na situáciu a predponu, rozhodne. Situácie: ul1 / ul2 = uloženie na pomúrnici (prvé / ďalšie po dĺžke prvku), uls = stredná podpora na pomúrnici,
   vv = prvok na inom väzníku (zavesenie), kv = krokva na väzníku. Napájanie: ak má prvok pravidlá, podpera vznikne len na nosnom prvku z nich. */
export const VZR_SIT = [['ul1', 'Na pomúrnici – prvé uloženie', 'prvé miesto, kde prvok leží na pomúrnici (po dĺžke prvku)'], ['ul2', 'Na pomúrnici – ďalšie uloženia', 'každé ďalšie uloženie na pomúrnici'], ['uls', 'Na pomúrnici – stredná podpora', 'pomúrnica pod prvkom mimo jeho konca'], ['vv', 'Na inom väzníku', 'prvok leží / visí na inom väzníku – reakcia ide do neho ako bremeno'], ['kv', 'Krokva na väzníku', 'krokva uložená na väzníku']];
export const VZR_ROL = [['nos', 'nosný', 'nesie iné prvky – počíta sa až po nich'], ['zav', 'zavesený', 'leží na inom prvku – počíta sa skôr'], ['sam', 'samostatný', 'prostý nosník / krokva'], ['ztu', 'stuženie', 'nepočíta sa']];
export const VZR_DEF = {v: 1, el: {V: {rola: 'nos'}, T: {rola: 'nos'}, PN: {rola: 'nos'}, N: {rola: 'zav'}, K: {rola: 'sam'}, NK: {rola: 'sam'}, UK: {rola: 'sam'}, HK: {rola: 'sam'}, PK: {rola: 'sam'}, GL: {rola: 'sam'}, W: {rola: 'ztu'}, O: {rola: 'ztu'}, OF: {rola: 'ztu'}},
  sup: [{id: 's1', on: true, sit: 'ul1', pre: '*', typ: 'k', ucel: 'jedno pevné uloženie – prenesie vodorovné sily'}, {id: 's2', on: true, sit: 'ul2', pre: '*', typ: 'p', ucel: 'ostatné uloženia posuvné – bez vodorovného napätia od teploty a vlhkosti'},
    {id: 's3', on: true, sit: 'uls', pre: '*', typ: 'p', ucel: 'stredná podpora len zvislo'}, {id: 's4', on: true, sit: 'vv', pre: '*', typ: 'p', ucel: 'zvislá podpera na nosnom väzníku – reakcia ide do neho'}, {id: 's5', on: true, sit: 'kv', pre: '*', typ: 'p', ucel: 'krokva na väzníku – zvislo'}],
  con: [{id: 'c1', on: true, pre: 'N', host: 'V', ako: 'zav', ucel: 'námetok visí na hlavnom väzníku'}, {id: 'c2', on: true, pre: 'N', host: 'PN', ako: 'zav', ucel: 'námetok na nárožáku'}, {id: 'c3', on: true, pre: 'PN', host: 'V', ako: 'zav', ucel: 'nárožák na hlavnom väzníku'},
    {id: 'c4', on: true, pre: 'K', host: 'V', ako: 'ulo', ucel: 'krokva uložená na väzníku'}, {id: 'c5', on: true, pre: 'NK', host: 'PN', ako: 'ulo', ucel: 'nárožná krokva na nárožáku'}]};
export const getVzr = () => { const v = ((office() || {}).spj || {}).vzr; return JSON.parse(JSON.stringify(v && v.sup ? v : VZR_DEF)); };
/* 14. 12.: styčníkové plechy – tabuľky únosností v Nastaveniach → Plechy (predvolené z platechk.js PLT_DEF, OVERIŤ podľa ETA) */
export const getPlt = def => { const v = ((office() || {}).spj || {}).plt, o = JSON.parse(JSON.stringify(v && v.typ && v.v >= def.v ? v : def));      /* v2 = parametre normy (15. 12.) */ if (o.def === undefined) o.def = def.def; return o; };
export function setPlt(v) { const o = own(); o.plt = JSON.parse(JSON.stringify(v)); officeSave(); }
export function setVzr(v) { const o = own(); o.vzr = JSON.parse(JSON.stringify(v)); officeSave(); }
export function saveRules(r) { const o = own(); o.rules = Object.assign({}, r); officeSave(); }
export function saveType(t, bump) { const o = own(); const c = clone(t); delete c.own; delete c.job; delete c.newer; const old = lib(true).ty[t.id];
  if (bump && old) { c.ver = (old.ver || 1) + 1; c.hist = (old.hist || []).concat([{ver: old.ver || 1, it: old.it, pc: old.pc, t: Date.now()}]).slice(-6); c.hist.forEach(h => { if (h.pc === undefined) delete h.pc; }); }
  else if (!old) c.ver = c.ver || 1; o.ty[t.id] = c; LREV++; officeSave(); }      /* 12. 12.: lib(true) vyššie uložil starý stav do medzipamäte – po zmene ju zneplatniť (inak sa zmena ukázala až na druhý klik) */
export function delType(id) { const o = own(); if (SEED_TY.some(t => t.id === id)) o.ty[id] = null; else delete o.ty[id]; officeSave(); }
export function savePr(p) { const o = own(); const c = clone(p); delete c.own; o.pr[p.id] = c; officeSave(); }
export function delPr(id) { const o = own(); if (SEED_PR.some(p => p.id === id)) o.pr[id] = null; else delete o.pr[id]; officeSave(); }
export function resetType(id) { const o = own(); delete o.ty[id]; officeSave(); }
export const isSeedType = id => SEED_TY.some(t => t.id === id);
export const PR_KINDS = [['tht', 'THT skrutka'], ['klin', 'klinec / konvex'], ['skr', 'metrická skrutka'], ['kotva', 'kotva'], ['tyc', 'závitová tyč'], ['hmoz', 'hmoždinka / rozperná kotva'], ['chem', 'chemické lepidlo'],
  ['mat', 'matica'], ['pod', 'podložka'], ['plat', 'oceľová platňa'], ['uhol', 'uhoľník'], ['spojka', 'krokvová spojka'], ['pas', 'pás'], ['strm', 'strmeň / záves'], ['patka', 'pätka stĺpa'], ['ine', 'iné']];
export const PR_GROUPS = [['sp', 'Spojovací materiál'], ['kov', 'Kovanie'], ['dop', 'Doplnky']];

// ------------------------------------------------------------------ používanie prostriedkov naprieč zákazkami (knižnica: Ostatné → Používané / Nepoužité)
export const useOf = id => ((((office() || {}).spj || {}).use || {})[id] || []).length;
export function noteUse(ids, zk) { const O = office(); if (!O || !zk) return; const sp = O.spj || (O.spj = {pr: {}, ty: {}}), U = sp.use || (sp.use = {}); let ch = false;
  ids.forEach(id => { const a = U[id] || (U[id] = []); if (!a.includes(zk)) { a.push(zk); if (a.length > 60) a.shift(); ch = true; } }); if (ch) officeSave(); }

// názov ako v Exceli 1_SP_Gen (sklad / montáž – 3. 12. používateľ, vzor „Výpis kovania a spojovacieho materiálu – sklad“): „Malý uholník | 05_21“, „Krokvová spojka | 05_31“, „Konvex Ø4,0-40“, „THT Ø6,0-100“, „Kotva M12-180“, „Veľká podložka M12“
const XLN = {'UHOL05-21': 'Malý uholník | 05_21', 'UHOL05-22': 'Stredný uholník | 05_22', 'UHOL05-23': 'Veľký uholník | 05_23', 'SPOJKA05-31': 'Krokvová spojka | 05_31', 'PAS40': 'Zavetrovací pás | 40mm dl.0,3m'};
export function xlName(p, hu) { if (!p) return ''; if (hu) return p.hu || p.sk; if (p.xl) return p.xl;      /* 12. 12.: maďarský výstup vždy z názvu HU (vlastný názov skladu xl len pre SK) */ if (XLN[p.id]) return XLN[p.id];
  if (p.k === 'kotva' && p.d && p.l) return 'Kotva M' + p.d + '-' + p.l;
  if (p.k === 'pod' && p.d) return 'Veľká podložka M' + p.d;
  return p.sk; }
