// Typ drevenej steny (skladba rámu): z čoho je rám a podľa akých pravidiel sa skladá. Drevená stena je obyčajná stena s typom (stena.tid = 'DS1') – hrúbka steny je hrúbka rámu, vrstvy (skladby z karty Projekt) sú po jeho stranách.
//   typ {id:'DS1', n (názov), pred ('AW' obvodová | 'IW' vnútorná – začiatok značky), b × h (stojka: šírka v stene × hĺbka = hrúbka rámu), roz (raster osí), rohT (druh rohu – ROHY v rohySteny.js), roh (šírka hranola v rohu, keď je roh z hranola), stT (druh styku s vnútornou stenou – STYKY), tn (stojok na osi styku), rb (rozostup rozpier za pripojenou stenou alebo v rohu), nos (nosná stena), ram? ({okno, dvere} – orámovanie otvorov, ramOtvoru.js),
//     prah × prahn, vrch × vrchn (výška kusu × počet na sebe), pr (výška prekladu), prs (nad touto svetlosťou platí prv; 0 = neplatí), prv, prb (šírka prekladu; 0 = celá hrúbka steny), prn (počet prekladov vedľa seba), trn (krátke stojky pod prekladom na každej strane), pa (výška parapetu),
//     prahDvere (prah ide aj cez dvere – vyreže sa po osadení), zap (zapustenie stojok do prahu a vrchu), uz (najmenšie uloženie okraja dosky na stojke), kus (najdlhší kus prahu a vrchu), sty (o koľko sú vystriedané styky dvoch kusov na sebe), pan (najdlhší panel), hm (kg/m³), skl? (skladba celej steny – skladbyProjektu.js)}
// Predvolené typy a čísla: DREVODOM.md. Vlastník: tento súbor (čisté údaje); zvonka TYPY_STIEN, POLIA (čo je v type a v akých medziach), jeDrevena(w), druhSteny(w) → 'stena' | 'dstena', typSteny(typy, id), vsetkyTypy(typy) → typy projektu aj predvolené, platneTypyStien(T),
//   vyskaPrahu(t), vyskaVrchu(t), vyskaPrekladu(t, otvor).
import {idSkladby} from './skladba.js';
import {ROHY, STYKY, ROH0, STYK0} from './rohySteny.js';
import {platnyRam} from './ramOtvoru.js';

export const PREDPONA_STENY = 'DS';
const SPOLOCNE = {roz: 625, prahn: 1, rohT: ROH0, stT: STYK0, tn: 2, rb: 600, nos: true, prb: 0, prn: 1, trn: 1, prahDvere: true, zap: 0, uz: 20, sty: 1000, pan: 12500, hm: 470};
export const TYPY_STIEN = [
  {id: 'DS1', n: 'Obvodová', pred: 'AW', ...SPOLOCNE, b: 60, h: 140, roh: 140, prah: 60, vrch: 140, vrchn: 1, pr: 140, prs: 1600, prv: 200, pa: 60, kus: 13000},
  {id: 'DS2', n: 'Vnútorná', pred: 'IW', ...SPOLOCNE, nos: false, b: 45, h: 120, uz: 14, roh: 45, prah: 45, vrch: 45, vrchn: 2, pr: 45, prs: 0, prv: 90, pa: 45, kus: 4970},
  {id: 'DS3', n: 'Vnútorná nosná', pred: 'IW', ...SPOLOCNE, b: 60, h: 140, roh: 60, prah: 60, vrch: 140, vrchn: 1, pr: 60, prs: 0, prv: 140, pa: 60, kus: 13000},
];
// číselné polia: [najmenej, najviac, celé číslo?]
export const POLIA = {b: [20, 400], h: [40, 600], roz: [200, 2500], roh: [20, 600], tn: [0, 4], rb: [200, 2000], prah: [20, 300], prahn: [1, 3], vrch: [20, 400], vrchn: [1, 3], pr: [20, 600], prs: [0, 2e4], prv: [20, 800], prb: [0, 600], prn: [1, 3], trn: [0, 3], pa: [20, 300], zap: [0, 40], uz: [0, 60], kus: [1000, 2e4], sty: [0, 3000], pan: [1000, 3e4], hm: [100, 1200]};

export const jeDrevena = w => !!w && w.typ === 'stena' && typeof w.tid === 'string';
export const druhSteny = w => jeDrevena(w) ? 'dstena' : 'stena';
export const vyskaPrahu = t => t.prah * t.prahn, vyskaVrchu = t => t.vrch * t.vrchn;
// výška prekladu nad otvorom: vlastná (otvor.pr), inak podľa typu a svetlosti
export const vyskaPrekladu = (t, o) => o.pr || (t.prs && o.w > t.prs ? t.prv : t.pr);

export const vsetkyTypy = typy => { const M = (typy || []).filter(t => /^DS\d+$/.test(t.id)); return [...TYPY_STIEN.filter(p => !M.some(t => t.id === p.id)), ...M].sort((a, b) => +a.id.slice(2) - +b.id.slice(2)); };
export const typSteny = (typy, id) => { const T = vsetkyTypy(typy); return T.find(t => t.id === id) || T[0]; };

// kontrola pri otvorení súboru: chýbajúce a nezmyselné hodnoty nahradí predvolený typ (obvodová, pri neznámom type)
export const platneTypyStien = T => T.filter(t => t && /^DS\d+$/.test(t.id)).map(t => {
  const z = TYPY_STIEN.find(p => p.id === t.id) || TYPY_STIEN[t.pred === 'IW' ? 1 : 0], o = {...z, id: t.id, n: typeof t.n === 'string' && t.n.trim() ? t.n.slice(0, 40) : z.n, pred: t.pred === 'IW' || t.pred === 'AW' ? t.pred : z.pred};
  for (const [k, [min, max]] of Object.entries(POLIA)) if (Number.isFinite(t[k]) && t[k] >= min && t[k] <= max) o[k] = t[k];
  for (const k of ['prahDvere', 'nos']) if (typeof t[k] === 'boolean') o[k] = t[k]; if (ROHY.some(r => r[0] === t.rohT)) o.rohT = t.rohT; if (STYKY.some(r => r[0] === t.stT)) o.stT = t.stT;
  const ram = Object.fromEntries(['okno', 'dvere'].map(d => [d, platnyRam((t.ram || {})[d])]).filter(q => q[1])); if (Object.keys(ram).length) o.ram = ram; const skl = idSkladby(t.skl); if (skl) o.skl = skl;
  return o; });
