// Stĺp: hranol na výšku. Stojí na podlahe podlažia, bez dosky pod sebou na základe (stojiNa.js), a siaha po vrch stien, ak nemá vlastnú výšku.
//   prvok {id: 'sl1', typ: 'stlp', pd, hl, a: [x, y] (stred), s: [šírka po smere u, hĺbka] (mm), mat? ('ocel' | 'beton', inak drevo), pf? (oceľový profil), c? (trieda betónu), kruh? (okrúhly betónový, priemer = s[0]) – profily.js, u (otočenie v pôdoryse, °), v? (vrch nad spodkom od, inak nad podlahou, mm), od? (vlastný spodok nad podlahou, mm; chýba = sám)}
// Vlastník: tento súbor; rozhranie: prvky.js. Zvonka STLP, spodokStlpa(p, prvky), vrchStlpa(p, podlažie) → mm od podlahy, vyskaStlpa(p, podlažie, prvky) → mm.
import {uholPo, poluhol} from './rovina.js';
import {platnyMaterial, plechy, profil} from './profily.js';
import {podStlpom} from './stojiNa.js';
const RAD = Math.PI / 180, kladne = v => Number.isFinite(v) && v > 0;
export const spodokStlpa = (p, prvky) => p.od == null ? podStlpom(prvky, p) : p.od, vrchStlpa = (p, pd) => p.v ? (p.od || 0) + p.v : pd.h, vyskaStlpa = (p, pd, prvky) => vrchStlpa(p, pd) - spodokStlpa(p, prvky);

export const STLP = {
  typ: 'stlp', vReze: true, hranica: true, pred: 'sl', meno: 'stĺp', druhy: [['stlp', 'stĺpy', 'Stavba', 'stlp']],
  platny(p) {
    if (!Array.isArray(p.a) || !p.a.every(Number.isFinite) || !Array.isArray(p.s) || p.s.length !== 2 || !p.s.every(kladne)) return false;
    if (!Number.isFinite(p.u)) p.u = 0; if (!kladne(p.v)) delete p.v; if (!Number.isFinite(p.od)) delete p.od; platnyMaterial(p, false); return true;
  },
  body: p => [p.a],
  otoc: (p, uhol) => { p.u = poluhol(p.u + uhol); },
  zrkadli: (p, f) => { p.u = poluhol(uholPo(p.u, f)); },
  dreva: (prvky, typy, podlazia) => prvky.filter(p => p.typ === 'stlp').map(p => {
    const pd = podlazia.find(x => x.id === p.pd) || podlazia[0], z0 = pd.z + spodokStlpa(p, prvky), z1 = pd.z + vrchStlpa(p, pd), k = p.s[0] / 2, f = profil(p.pf), u = [Math.cos(p.u * RAD), Math.sin(p.u * RAD)], n = [-u[1], u[0]];
    if (z1 - z0 < 1) return {p, u, n, sirka: p.s[1], chyba: 'stĺp nemá výšku'};
    const kus = ({x0, x1, y0, y1}) => ({meno: 'stĺp', P: p.a, u, n, B: [[y0, z0], [y1, z0], [y1, z1], [y0, z1]], k0: x0, k1: x1, ...(p.kruh || f && f.tvar === 'R' ? {kruh: p.s[0]} : {})}), D = f && f.tvar !== 'R' ? plechy(f) : [{x0: -p.s[1] / 2, x1: p.s[1] / 2, y0: -k, y1: k}];      // kruh = zvislý valec, ostatné výpočty berú jeho štvorec
    return {p, u, n, sirka: p.s[1], ...(p.mat && p.mat !== 'drevo' ? {mat: p.mat} : {}), tvar: {S: [-k, k], H: [[-k, z1], [k, z1]], z0}, dreva: D.map(kus)}; }),
};
