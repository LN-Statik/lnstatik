// Stĺp: hranol na výšku. Stojí na podlahe podlažia a siaha po vrch stien, ak nemá vlastnú výšku.
//   prvok {id: 'sl1', typ: 'stlp', pd, hl, a: [x, y] (stred), s: [šírka po smere u, hĺbka] (mm), u (otočenie v pôdoryse, °), v? (výška, mm), od? (spodok nad podlahou, mm)}
// Vlastník: tento súbor; rozhranie: prvky.js. Zvonka STLP, vyskaStlpa(p, podlažie) → mm.
const RAD = Math.PI / 180, kladne = v => Number.isFinite(v) && v > 0;
export const vyskaStlpa = (p, pd) => p.v || pd.h - (p.od || 0);

export const STLP = {
  typ: 'stlp', vReze: true, pred: 'sl', meno: 'stĺp', druhy: [['stlp', 'stĺpy', 'Stavba', 'stlp']],
  platny(p) {
    if (!Array.isArray(p.a) || !p.a.every(Number.isFinite) || !Array.isArray(p.s) || p.s.length !== 2 || !p.s.every(kladne)) return false;
    if (!Number.isFinite(p.u)) p.u = 0; if (!kladne(p.v)) delete p.v; if (!Number.isFinite(p.od) || !p.od) delete p.od; return true;
  },
  body: p => [p.a],
  otoc: (p, uhol) => { p.u = ((p.u + uhol) % 180 + 180) % 180; },
  zrkadli: (p, f) => { const o = f([0, 0]), q = f([Math.cos(p.u * RAD), Math.sin(p.u * RAD)]); p.u = ((Math.atan2(q[1] - o[1], q[0] - o[0]) / RAD) % 180 + 180) % 180; },
  dreva: (prvky, typy, podlazia) => prvky.filter(p => p.typ === 'stlp').map(p => {
    const pd = podlazia.find(x => x.id === p.pd) || podlazia[0], z0 = pd.z + (p.od || 0), z1 = z0 + vyskaStlpa(p, pd), k = p.s[0] / 2, u = [Math.cos(p.u * RAD), Math.sin(p.u * RAD)], n = [-u[1], u[0]];
    if (z1 - z0 < 1) return {p, u, n, sirka: p.s[1], chyba: 'stĺp nemá výšku'};
    return {p, u, n, sirka: p.s[1], tvar: {S: [-k, k], H: [[-k, z1], [k, z1]], z0}, dreva: [{meno: 'stĺp', P: p.a, u, n, B: [[-k, z0], [k, z0], [k, z1], [-k, z1]], k0: -p.s[1] / 2, k1: p.s[1] / 2}]}; }),
};
