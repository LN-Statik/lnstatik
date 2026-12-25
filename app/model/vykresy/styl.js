// Vzhľad na papieri: každá trieda kusu má výplň, farbu čiary a hrúbku z troch hrúbok výkresu (tenká, stredná, hrubá – udaje.js). Dva štýly: čiernobielo a farebne. Hrúbky a výška písma sú v mm na papieri, preto sú rovnaké v každej mierke.
//   rezané rovinou (stenaRez, drevoRez…) výraznejšie, viditeľné tenko, nad rovinou rezu čiarkovane a bez výplne
// Vlastník: tento súbor; zvonka vzhladKusu(kus, m, styl, ciary) → [tvary] (rovina pohľadu, mm modelu), ciaraTriedy(trieda, styl) → {f, vz} (vzorka do tabuľky), SLABA (farba pomocných čiar kót).
import {cesta, obalBodov} from './tvary.js';
import {uhlopriecky} from '../prierez.js';
import {KROK} from '../znackyUkosov.js';

export const SLABA = '#8F8F8F';
const CIARKY = [1.6, 0.8], BODKOCIARKY = [3.2, 0.7, 0.4, 0.7], DLHE = [6, 1.2];      // mm: vzor čiarkovanej a bodkočiarkovanej
const KRIZ_OD = 1.2;      // mm na papieri: menší prierez dreva sa neprekrižuje (splynul by)
const HUSTO = 0.5;      // mm na papieri: hustejšie čiarky úkosu splynú
const POD_CIAROU = 1.4;      // mm: pás pod hranou dosky, za ktorou nie je drevo
const TRIEDY = {      // trieda: [výplň | null, farba čiary, hrúbka 0 | 1 | 2 | 3 = pás pod čiarou, vzor čiary?]
  cb: {stena: ['#FFFFFF', '#000000', 1], stenaRez: ['#D9D9D9', '#000000', 1], pom: ['#E3E3E3', '#000000', 0], pomRez: ['#FFFFFF', '#000000', 1], teleso: ['#FFFFFF', '#000000', 0], telesoRez: ['#D9D9D9', '#000000', 1],
    drevo: ['#FFFFFF', '#000000', 0], drevoHl: ['#FFFFFF', '#000000', 1], drevoRez: ['#FFFFFF', '#000000', 1], podRezom: [null, '#000000', 0], spoj: [null, '#000000', 0], ukos: [null, '#000000', 0], strecha: [null, '#000000', 0], otvor: [null, '#000000', 0], otvorPole: ['#DFE5EB', null, 0], telesoHl: ['#FFFFFF', '#000000', 1], podDoskou: [null, '#000000', 0, CIARKY], nadOtvorom: [null, '#000000', 0, BODKOCIARKY], doska: [null, '#000000', 2], sponka: [null, '#000000', 0], bezDreva: [null, '#B4B4B4', 3],
    stuzDp: [null, '#000000', 2], stuzDpRez: ['#FFFFFF', '#000000', 0], stuzDd: [null, '#000000', 2, CIARKY], stuzDdRez: ['#FFFFFF', '#000000', 0], stuzPd: [null, '#000000', 2, BODKOCIARKY], stuzPdRez: ['#FFFFFF', '#000000', 0], stuzHp: [null, '#000000', 2, DLHE], stuzHpRez: ['#FFFFFF', '#000000', 0]},
  farba: {stena: ['#F0F2F5', '#4B5663', 1], stenaRez: ['#D5DAE1', '#2F3742', 1], pom: ['#CFC8BE', '#6A6257', 0], pomRez: ['#CFC8BE', '#4E473D', 1], teleso: ['#EEF0F2', '#4B5663', 0], telesoRez: ['#D5DAE1', '#2F3742', 1],
    drevo: ['#F1DDB8', '#6B4F2A', 0], drevoHl: ['#F6E7CC', '#5B4426', 1], drevoRez: ['#E7C894', '#5B4426', 1], podRezom: [null, '#5B4426', 0], spoj: [null, '#5B4426', 0], ukos: [null, '#5B4426', 0], strecha: [null, '#7488A3', 0], otvor: [null, '#2F3742', 0], otvorPole: ['#CFE3F4', null, 0], telesoHl: ['#EEF0F2', '#2F3742', 1], podDoskou: [null, '#4B5663', 0, CIARKY], nadOtvorom: [null, '#8A3F22', 0, BODKOCIARKY], doska: [null, '#7A5A24', 2], sponka: [null, '#2F3742', 0], bezDreva: [null, '#E59A90', 3],
    stuzDp: [null, '#1F5FC4', 2], stuzDpRez: ['#1F5FC4', '#1F5FC4', 0], stuzDd: [null, '#D22F27', 2, CIARKY], stuzDdRez: ['#D22F27', '#D22F27', 0], stuzPd: [null, '#D98A1C', 2], stuzPdRez: ['#D98A1C', '#D98A1C', 0], stuzHp: [null, '#2F8F3E', 2], stuzHpRez: ['#2F8F3E', '#2F8F3E', 0]},
};

const uzsia = B => { const [a, b, c, d] = obalBodov(B); return Math.min(c - a, d - b); };
export const ciaraTriedy = (tr, styl) => ({f: TRIEDY[styl][tr][1], vz: TRIEDY[styl][tr][3] || null});
export function vzhladKusu(k, m, styl, ciary) {
  const [v, f, h, vz = null] = TRIEDY[styl][k.tr], w = ciary[h] || POD_CIAROU; if (k.nad) return [cesta(k.hrany || k.vypln, {zav: !k.hrany, w: ciary[0], f, vz: CIARKY})];
  if (!k.vypln) return [cesta(k.ciarky && KROK / m >= HUSTO ? k.hrany.concat(k.ciarky) : k.hrany, {w, f, vz})];      // čiarky úkosu len tam, kde by na papieri nesplynuli
  const T = k.hrany ? [cesta(k.vypln, {zav: true, v}), cesta(k.hrany, {w, f})] : [cesta(k.vypln, f ? {zav: true, v, w, f, diery: k.diery} : {zav: true, v})];
  if (k.kriz && uzsia(k.vypln[0]) / m > KRIZ_OD) T.push(cesta(uhlopriecky(k.vypln[0]), {w: ciary[0], f}));
  return T;
}
