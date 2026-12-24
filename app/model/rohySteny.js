// Roh drevených stien a styk s vnútornou stenou: koľko stĺpikov tam je, kde stoja a ako sú otočené. Čo sa ako robí u nás aj inde a odkiaľ to je: DETAILY_STENY.md.
//   Roh: jedna stena ide cez roh (prvá), druhá na ňu dosadá. Za dosadajúcou stenou musí mať prvá drevo, na ktoré sa prichytí vnútorná doska – tým sa jednotlivé rohy líšia.
//   Predvolený je roh z troch kusov (23. 12. používateľ: „ten systém s troma reziva býva najčastejší u nás“).
//   Každý je zapísaný údajmi ako vlastný detail používateľa (detailSteny.js) – dá sa otvoriť a upraviť na vlastný. Je to len začiatok zoznamu.
// Vlastník: tento súbor (KNOW-HOW, časom na server); zvonka ROHY a STYKY [[kľúč, názov, opis, kusy]…], ROH0, STYK0 (predvolené), kusyDetailu('roh' | 'styk', kľúč, typy projektu?) → kusy (neznámy kľúč = predvolený), vsetkyDetaily(druh, typy) → [[kľúč, názov, opis, kusy]…] (aj vlastné projektu), jeDetail(druh, kľúč, typy) → bool.
import {druhDetailu} from './detailSteny.js';

// skratky zápisu: stĺpik na začiatku steny, drevo naležato pri vnútornom líci, miesta, od ktorých sa meria
const KRAJ = {r: 'kraj'}, ZA_STENOU = {r: 'stena', o: 'presah'}, L1 = {r: 'lic1', o: 'presah'}, L2 = {r: 'lic2', o: 'presah'}, za = i => ({r: i, h: 'p'}), pred = i => ({r: i, h: 'l'}), stlpik = (i, st, q) => ({i, st, co: 'stlpik', w: 'b', ...q}), NALEZATO = {v: 'b', l: 'dnu'}, KONIEC = i => stlpik(i, 2, {od: KRAJ});

export const ROH0 = 'tri', STYK0 = 'os';
export const ROHY = [
  ['tri', 'Z troch kusov', 'krajný stĺpik, druhý naležato pri vnútornom líci a stĺpik dosadajúcej steny; izolácia ide až do rohu', [stlpik(1, 1, {od: KRAJ}), stlpik(2, 1, {od: za(1), po: ZA_STENOU, w: 'h', ...NALEZATO}), KONIEC(3)]],
  ['medzera', 'S medzerou', 'krajný stĺpik a druhý kúsok od neho, medzi nimi izolácia', [stlpik(1, 1, {od: KRAJ}), stlpik(2, 1, {po: ZA_STENOU}), KONIEC(3)]],
  ['vlozky', 'S vložkami', 'dva stĺpiky a medzi nimi odrezky dreva', [stlpik(1, 1, {od: KRAJ}), stlpik(2, 1, {po: ZA_STENOU}), {i: 4, st: 1, co: 'odrezky', od: za(1), po: pred(2)}, KONIEC(3)]],
  ['plny', 'Stĺpiky pri sebe', 'stĺpiky zbité k sebe – najpevnejší, ale chladný roh', [stlpik(1, 1, {od: KRAJ, po: ZA_STENOU, n: 'po'}), KONIEC(3)]],
  ['rebrik', 'S rozperami', 'jeden stĺpik a ležaté rozpery, na ktoré sa prichytí vnútorná doska', [stlpik(1, 1, {od: KRAJ}), {i: 2, st: 1, co: 'rozpery', od: za(1), w: 'b', ...NALEZATO}, KONIEC(3)]],
  ['jeden', 'Jeden stĺpik', 'len krajný stĺpik; vnútornú dosku držia príchytky – najviac izolácie', [stlpik(1, 1, {od: KRAJ}), KONIEC(3)]],
  ['hranol', 'Hranol', 'hranol na konci oboch stien', [stlpik(1, 1, {od: KRAJ, w: 'roh'}), stlpik(3, 2, {od: KRAJ, w: 'roh'})]],
  ['spolocny', 'Spoločný stĺp', 'jeden hranol pre obe steny ako v hrazdenej stene; druhá stena krajný stĺpik nemá', [stlpik(1, 1, {od: KRAJ, w: 'h'})]],
];
export const STYKY = [
  ['os', 'Na osi', 'stĺpiky na osi pripojenej steny', [stlpik(1, 1, {str: {r: 'os'}, n: 'typ'}), KONIEC(3)]],
  ['kraje', 'Po krajoch', 'dva stĺpiky, ktoré trčia na oboch stranách pripojenej steny – majú sa kam prichytiť dosky', [stlpik(1, 1, {od: L1}), stlpik(2, 1, {po: L2}), KONIEC(3)]],
  ['plocho', 'Naležato', 'jeden stĺpik naležato pri líci za pripojenou stenou; izolácia ide popri ňom', [stlpik(1, 1, {str: {r: 'os'}, od: L1, po: L2, w: 'h', ...NALEZATO}), KONIEC(3)]],
  ['zliabok', 'Žliabok', 'dva stĺpiky po krajoch pripojenej steny a medzi nimi jeden naležato pri jej líci – drevo na dosky z oboch strán aj na pripojenú stenu', [stlpik(1, 1, {od: L1}), stlpik(2, 1, {po: L2}), {i: 4, st: 1, co: 'stlpik', od: za(1), po: pred(2), ...NALEZATO}, KONIEC(3)]],
  ['rebrik', 'Rozpery', 'ležaté rozpery medzi stĺpikmi, na ktoré sa pripojená stena prichytí', [{i: 1, st: 1, co: 'rozpery', od: L1, po: L2, ...NALEZATO}, KONIEC(3)]],
  ['nic', 'Bez stĺpika', 'pripojená stena drží len o prahy a dosky', [KONIEC(3)]],
];

const HOTOVE = {roh: ROHY, styk: STYKY}, PREDVOLENY = {roh: ROH0, styk: STYK0}, vlastne = (druh, typy) => (typy || []).filter(t => druhDetailu(t.id) === druh).map(t => [t.id, t.n, 'vlastný detail', t.K]);
// ten istý kľúč majú aj hotové detaily rohu a styku ('rebrik'), preto sa vždy pýta aj na druh
export const vsetkyDetaily = (druh, typy) => HOTOVE[druh].concat(vlastne(druh, typy)), jeDetail = (druh, k, typy) => vsetkyDetaily(druh, typy).some(q => q[0] === k);
export const kusyDetailu = (druh, k, typy) => { const L = vsetkyDetaily(druh, typy); return (L.find(q => q[0] === k) || L.find(q => q[0] === PREDVOLENY[druh]))[3]; };
