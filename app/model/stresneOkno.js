// Strešné okno v rovine strechy: rám a sklo na ploche, pod ním otvor cez krokvy. Krokvu, ktorá cezeň ide, preruší výmena (vymena.js), ktorú vloží používateľ.
//   prvok {id: 'so1', typ: 'stresneOkno', pd, hl, a: [x, y] (stred okna v pôdoryse), s: [šírka, výška po svahu], m (medzera medzi rámom a výmenou), vym?}. Rovinu si nájde nad bodom a – pri zmene sklonu ide okno s ňou.
//   Výška spodku nad podlahou sa neukladá (vyplýva zo strechy a miesta); zadaná okno posunie po spáde. Podlaha = podlažie, ku ktorému okno patrí.
// Vlastník: tento súbor (čistý výpočet); rozhranie: prvky.js. Zvonka STRESNE_OKNO, OKNO0 (predvolené hodnoty), ROZMERY [[šírka, výška]…] (ponuka v mm), oknoNaStreche(prvky, typy, podlazia, p) → otvor (otvorStrechy.js) | {chyba},
//   spodokOkna(o, podlažie) → mm nad podlahou, naVysku(o, podlažie, v) → nové a, medziKrokvy(o, V, šírka) → {a, svetlost} | null (stred poľa medzi krokvami; okno širšie ako pole aj os krokvy), cezKrokvy(o, V) → [prvky krovu a väzníky v otvore].
import {podklady} from './podklad.js';
import {otvory, bodRoviny} from './otvorStrechy.js';
import {krokvyPri, kusyVymen, platnaVymena} from './vymena.js';
import {typKrovu, krokvaVedla} from './krov.js';
import {plus} from './rovina.js';

export const OKNO0 = {s: [780, 1180], m: 30}, ROZMERY = [[550, 780], [550, 980], [660, 980], [660, 1180], [780, 980], [780, 1180], [780, 1400], [780, 1600], [940, 1180], [940, 1400], [1140, 1180], [1140, 1400], [1340, 980]];
const RAM = 60, NAD = 30, POD = 70;      // mm: šírka rámu, o koľko je nad a pod strešnou rovinou (len kresba)
const kladne = v => Number.isFinite(v) && v > 0, r1 = v => Math.round(v * 10) / 10;

export const oknoNaStreche = (prvky, typy, podlazia, p) => otvory([p], typKrovu(typy), podklady(prvky, podlazia))[0];
export const spodokOkna = (o, pd) => Math.round(o.zC + o.dole * o.sin - pd.z);
export const naVysku = (o, pd, v) => plus(o.C, o.g, (pd.z + v - (o.zC + o.dole * o.sin)) / o.tan).map(r1);
export function medziKrokvy(o, V, sirka) {
  const L = krokvyPri(o, V, 0), l = L.filter(q => q.w <= 0).pop(), p = L.find(q => q.w > 0); if (!l || !p) return null; const svetlost = p.c0 - l.c1, M = [(l.c1 + p.c0) / 2, ...(sirka > svetlost ? [l.w, p.w] : [])]; return {a: plus(o.C, o.e, M.sort((a, b) => Math.abs(a) - Math.abs(b))[0]).map(r1), svetlost: Math.round(svetlost)};
}
export const cezKrokvy = (o, V) => { const S = new Set(); for (let i = 0; i <= 8; i++) for (const q of krokvyPri(o, V, o.dole + (o.vrch - o.dole) * i / 8)) if (q.c1 > o.r0 + 1 && q.c0 < o.r1 - 1) S.add(q.x); return [...S]; };

export const STRESNE_OKNO = {
  typ: 'stresneOkno', vReze: true, pred: 'so', meno: 'strešné okno', druhy: [['stresneOkno', 'strešné okná', 'Krov', 'stresneOkno']],
  platny(p) { if (!Array.isArray(p.a) || !p.a.every(Number.isFinite) || !Array.isArray(p.s) || p.s.length !== 2 || !p.s.every(kladne)) return false; if (!Number.isFinite(p.m) || p.m < 0) p.m = OKNO0.m; platnaVymena(p); return true; },
  body: p => [p.a],
  dreva: (prvky, typy, podlazia, V) => { const O = prvky.filter(p => p.typ === 'stresneOkno'); if (!O.length) return []; const Pk = podklady(prvky, podlazia), K = typKrovu(typy);
    return O.flatMap(p => { const o = otvory([p], K, Pk)[0], zaklad = {p, u: o.g || [1, 0], n: o.e || [0, 1], sirka: p.s[0], mat: 'sklo'}; if (o.chyba) return [{...zaklad, chyba: o.chyba, dreva: []}];
      const s = p.s[0] / 2, v = p.s[1] / 2, ram = {P: [...o.C, o.zC], U: [o.g[0] * o.cos, o.g[1] * o.cos, o.sin], V: [...o.e, 0], N: [-o.g[0] * o.sin, -o.g[1] * o.sin, o.cos]}, kus = (meno, a, b, c, d, k0, k1) => ({meno, ram, B: [[a, c], [b, c], [b, d], [a, d]], k0, k1}), i = RAM;
      // rám zo štyroch kusov a sklo; do kontroly prienikov ide celý otvor okna až po spodok krokiev (doska)
      const dreva = [{...kus('rám', -v, -v + i, -s, s, -POD, NAD), doska: {P: o.C, u: o.g, n: o.e, B: [[-v, o.vv], [v, o.vv], [v, -NAD], [-v, -NAD]].map(([a, h]) => bodRoviny(o, o.zC, a, h)), k0: -s, k1: s}}, kus('rám', v - i, v, -s, s, -POD, NAD), kus('rám', -v + i, v - i, -s, -s + i, -POD, NAD), kus('rám', -v + i, v - i, s - i, s, -POD, NAD), kus('sklo', -v + i, v - i, -s + i, s - i, -10, 5)];
      const [t0, z0] = bodRoviny(o, o.zC, -v, 0), [t1, z1] = bodRoviny(o, o.zC, v, 0); return [{...zaklad, tvar: {S: [t0, t1], H: [[t0, z0], [t1, z1]], z0}, dreva}, ...kusyVymen([o], V, p, (...a) => krokvaVedla(prvky, typy, podlazia, ...a))]; }); },
};
