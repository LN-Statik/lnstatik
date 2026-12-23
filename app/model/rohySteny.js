// Roh drevených stien a styk s vnútornou stenou: koľko stĺpikov tam je, kde stoja a ako sú otočené. Čo sa ako robí u nás aj inde a odkiaľ to je: DETAILY_STENY.md.
//   Roh: jedna stena ide cez roh (prvá), druhá na ňu dosadá. Za dosadajúcou stenou musí mať prvá drevo, na ktoré sa prichytí vnútorná doska – tým sa jednotlivé rohy líšia.
//   Predvolený je roh z troch kusov (23. 12. používateľ: „ten systém s troma reziva býva najčastejší u nás“).
// Vlastník: tento súbor (KNOW-HOW, časom na server); zvonka ROHY a STYKY [[kľúč, názov, opis]…], ROH0, STYK0 (predvolené), zostavaRohu(kľúč, {prva, b, h, roh, t2}) → [{od (od konca steny), w, plocho? (naležato pri vnútornom líci), vlozky? (odrezky medzi susednými), rebrik? (rozpery po ďalší stĺpik)}…],
//   zostavaStyku(kľúč, {b, h, t2, tn}) → {stlpy: [{od (od osi pripojenej steny), w, plocho?}…], rebrik?: [od, po]}, presah(b) (o koľko trčí stĺpik spoza pripojenej steny); b × h = stĺpik (šírka v stene × hĺbka), t2 = hrúbka druhej steny po tejto.

export const ROH0 = 'tri', STYK0 = 'os';
export const ROHY = [
  ['tri', 'Z troch kusov', 'krajný stĺpik, druhý naležato pri vnútornom líci a stĺpik dosadajúcej steny; izolácia ide až do rohu'],
  ['medzera', 'S medzerou', 'krajný stĺpik a druhý kúsok od neho, medzi nimi izolácia'],
  ['vlozky', 'S vložkami', 'dva stĺpiky a medzi nimi odrezky dreva'],
  ['plny', 'Stĺpiky pri sebe', 'stĺpiky zbité k sebe – najpevnejší, ale chladný roh'],
  ['rebrik', 'S rozperami', 'jeden stĺpik a ležaté rozpery, na ktoré sa prichytí vnútorná doska'],
  ['jeden', 'Jeden stĺpik', 'len krajný stĺpik; vnútornú dosku držia príchytky – najviac izolácie'],
  ['hranol', 'Hranol', 'hranol na konci oboch stien'],
  ['spolocny', 'Spoločný stĺp', 'jeden hranol pre obe steny ako v hrazdenej stene; druhá stena krajný stĺpik nemá'],
];
export const STYKY = [
  ['os', 'Na osi', 'stĺpiky na osi pripojenej steny'],
  ['kraje', 'Po krajoch', 'dva stĺpiky, ktoré trčia na oboch stranách pripojenej steny – majú sa kam prichytiť dosky'],
  ['plocho', 'Naležato', 'jeden stĺpik naležato pri líci za pripojenou stenou; izolácia ide popri ňom'],
  ['rebrik', 'Rozpery', 'ležaté rozpery medzi stĺpikmi, na ktoré sa pripojená stena prichytí'],
  ['nic', 'Bez stĺpika', 'pripojená stena drží len o prahy a dosky'],
];

export const presah = b => Math.round(b * 2 / 3);
export function zostavaRohu(typ, {prva, b, h, roh, t2}) {
  if (typ === 'hranol') return [{od: 0, w: roh}]; if (!prva) return typ === 'spolocny' ? [] : [{od: 0, w: b}]; const po = t2 + presah(b), dva = [{od: 0, w: b}, {od: Math.max(b, po - b), w: b}];
  if (typ === 'tri') return [{od: 0, w: b}, {od: b, w: Math.max(h, po - b), plocho: true}]; if (typ === 'medzera') return dva; if (typ === 'vlozky') return dva[1].od > b ? [...dva, {od: b, w: dva[1].od - b, vlozky: true}] : dva;
  if (typ === 'plny') return Array.from({length: Math.ceil((po - 0.5) / b)}, (_, i) => ({od: i * b, w: b})); if (typ === 'rebrik') return [{od: 0, w: b, rebrik: true}]; return typ === 'spolocny' ? [{od: 0, w: h}] : [{od: 0, w: b}];
}
export function zostavaStyku(typ, {b, h, t2, tn}) {
  const k = t2 / 2 + presah(b); if (typ === 'nic') return {stlpy: []}; if (typ === 'rebrik') return {stlpy: [], rebrik: [-k, k]}; if (typ === 'plocho') { const w = Math.max(h, 2 * k); return {stlpy: [{od: -w / 2, w, plocho: true}]}; }
  if (typ === 'kraje' && 2 * k >= 2 * b) return {stlpy: [{od: -k, w: b}, {od: k - b, w: b}]}; const n = typ === 'kraje' ? 2 : tn; return {stlpy: Array.from({length: n}, (_, i) => ({od: (i - n / 2) * b, w: b}))};
}
