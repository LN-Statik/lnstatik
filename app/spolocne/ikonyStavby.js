// Ikony nástrojov Stavba, ich druhov a prvkov v zozname: teleso (ikonyTelesa.js) premietnuté na štvorec 24 × 24 v troch tónoch – vrch svetlý, čelo stredné, bok tmavý.
// Vlastník: tento súbor; zvonka jeIkonaStavby(meno), ikonaStavby(meno, px) → svg.
import {s} from './ui.js';
import {TELESA} from './ikonyTelesa.js';

const MODRA = ['#D3E6FF', '#72A8F3', '#3F74BE'], OBRYS = '#101317', TMA = '#0B0D10', STRANA = 24, PLOCHA = 22.6, PRIEREZ = 20;
const FARBY = {h: MODRA, o: ['#75828F', '#535F6B', '#3E4852'], c: ['#F39A8E', '#DC554C', '#9E3632'], g: ['#D6E9FF', '#BBD9FF', '#8FBDF5'], n: [TMA, TMA, TMA]};      // [vrch, čelo, bok]
const MATERIAL = {drevo: ['#F3DDB4', '#DCB67F', '#A98352'], preglejka: ['#EBC79C', '#CDA06C', '#946C3F'], beton: ['#E8EDF2', '#B3BDC8', '#7B8793'], ocel: ['#D6E6FA', '#86AFE3', '#4F78AE'], tvarnica: ['#F2AB92', '#D5714F', '#97462D'], tehla: ['#D98A72', '#AE4E36', '#74301F'], porobeton: ['#FBF6DF', '#E4DAB2', '#AFA57C'], vapno: ['#F7F9FB', '#D3DAE1', '#97A2AD'], kamen: ['#CFC7B9', '#A1978A', '#6B6359'], izolacia: ['#F4EAB0', '#DCCB74', '#A6974A'], debnenie: ['#BFD4E2', '#83A5BB', '#54738A'], neurceny: ['#C2CAD3', '#8D98A4', '#5D6873'], ram: ['#F4F7FA', '#C9D3DE', '#8796A7']};
const TON = {t: 0, f: 1, s: 2, i: 2}, SKARA = {c: '#7C2422', h: '#2E5A9A'};
// pohľad: izometria; strešné dreva spredu, rebrík po spáde (v izometrii by sa skrivili)
const izo = ([x, y, z]) => [(x - y) * .866, (x + y) * .5 - z], spredu = ([x, y, z]) => [x - y * .4, -z + y * .4], poSpade = ([x, y, z]) => [(13 - x) * .62 + y * .74, (x - 13) * .7 + y * .34 - z * .9];
const jePrierez = k => /^(nosnik|stlp|preklad|strop|veniec|zaklad)-/.test(k), celne = ([x, , z]) => [x, -z];
const pohlad = k => jePrierez(k) ? celne : /^(vaznik|krov|prut|vaznik-[VN]|krov-(K|KR)|ulozenie-.*)$/.test(k) ? spredu : /^panel/.test(k) ? poSpade : izo;
const cis = v => String(Math.round(v * 100) / 100);

const hotove = new Map();      // meno → [[značka cesty]…] – počíta sa raz
function cesty(meno) {
  let C = hotove.get(meno); if (C) return C; const G = TELESA[meno](), P = pohlad(meno), B = G.flatMap(q => q.P || q.L).map(P), [X, Y] = [0, 1].map(i => B.map(b => b[i])), [x0, x1, y0, y1] = [Math.min(...X), Math.max(...X), Math.min(...Y), Math.max(...Y)], k = (jePrierez(meno) ? PRIEREZ : PLOCHA) / Math.max(x1 - x0, y1 - y0);
  const d = L => 'M' + L.map(q => { const [x, y] = P(q); return cis(STRANA / 2 + (x - (x0 + x1) / 2) * k) + ' ' + cis(STRANA / 2 + (y - (y0 + y1) / 2) * k); }).join('L');
  C = G.map(q => q.L ? {d: d(q.L), stroke: q.r === 'v' ? SKARA[q.m] || (MATERIAL[q.m] || MODRA)[2] : q.r === 'n' ? TMA : (MATERIAL[q.m] || FARBY[q.r])[0], 'stroke-width': q.w} : {d: [q.P, ...(q.D || [])].map(L => d(L) + 'z').join(''), 'fill-rule': q.D ? 'evenodd' : null, fill: (q.r === 'h' && MATERIAL[q.m] || FARBY[q.r])[TON[q.n]], stroke: OBRYS, 'stroke-width': .5});
  hotove.set(meno, C); return C;
}
export const jeIkonaStavby = meno => meno in TELESA;
export const ikonaStavby = (meno, px) => s('svg', {viewBox: '0 0 24 24', width: px, height: px, fill: 'none', 'stroke-linejoin': 'round', 'stroke-linecap': 'round', class: 'ik-n', 'aria-hidden': 'true'}, ...cesty(meno).map(a => s('path', a)));
