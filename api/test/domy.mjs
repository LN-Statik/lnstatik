// Vymyslené domy zložitých tvarov na skúšky (L, T, U, Z, kríž, dvor, arkier, šikmé rohy…) – opakovateľné podľa semena, žiadne skutočné zákazky.
// Vlastník: tento súbor; zvonka TVARY {názov: r → obrys [[x, y]…] (mm, proti smeru hodín, vonkajší líc)}, nahoda(semeno), steny(obrys, t, pd, od) → steny po obryse, strecha(obrys, r, volby) → strecha s náhodnými sklonmi, dom(názov, semeno, volby) → model {podlazia, prvky, typy}, vnutri(bod, obrys).
import {odcitaj, jednotkovy, kolmy, plus, priesecnik} from '../../app/model/rovina.js';

export const nahoda = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const m = (r, a, b, k = 50) => Math.round((a + r() * (b - a)) / k) * k;
export const TVARY = {
  obdlznik: r => { const a = m(r, 6000, 16000), b = m(r, 5000, 10000); return [[0, 0], [a, 0], [a, b], [0, b]]; },
  L: r => { const a = m(r, 9000, 18000), b = m(r, 9000, 15000), c = m(r, 3500, a - 4000), d = m(r, 3500, b - 4000); return [[0, 0], [a, 0], [a, d], [c, d], [c, b], [0, b]]; },
  T: r => { const a = m(r, 12000, 18000), d = m(r, 5000, 8000), c1 = m(r, 2000, 4000), c2 = c1 + m(r, 4000, 6000), b = d + m(r, 2000, 6000); return [[0, 0], [c1, 0], [c1, -b + d], [c2, -b + d], [c2, 0], [a, 0], [a, d], [0, d]]; },
  U: r => { const a = m(r, 14000, 22000), w = m(r, 4000, 5500), b = m(r, 8000, 13000), d = m(r, 4500, 6500); return [[0, 0], [a, 0], [a, b], [a - w, b], [a - w, d], [w, d], [w, b], [0, b]]; },
  Z: r => { const a = m(r, 7000, 10000), b = m(r, 5000, 7000), p = m(r, 2000, a - 3500), c = m(r, 5000, 7000); return [[0, 0], [a, 0], [a, b], [p + a, b], [p + a, b + c], [p, b + c], [p, b], [0, b]]; },
  kriz: r => { const w = m(r, 5000, 7000), k = m(r, 2000, 4500), v = m(r, 2000, 4500), w2 = m(r, 5000, 7000); return [[0, 0], [k, 0], [k, -v], [k + w, -v], [k + w, 0], [2 * k + w, 0], [2 * k + w, w2], [k + w, w2], [k + w, w2 + v], [k, w2 + v], [k, w2], [0, w2]]; },
  schody: r => { const s = m(r, 1000, 2500), a = m(r, 5000, 7000), b = m(r, 6000, 9000); return [[0, 0], [a + 2 * s, 0], [a + 2 * s, b - 2 * s], [a + s, b - 2 * s], [a + s, b - s], [a, b - s], [a, b], [0, b]]; },
  arkier: r => { const a = m(r, 9000, 14000), b = m(r, 7000, 10000), x = m(r, 2000, 4000), h = m(r, 800, 1500); return [[0, 0], [x, 0], [x + h, -h], [x + h + 2000, -h], [x + 2 * h + 2000, 0], [a, 0], [a, b], [0, b]]; },
  zrezanyRoh: r => { const a = m(r, 8000, 14000), b = m(r, 7000, 11000), z = m(r, 1500, 3500), y = m(r, 1500, 3500); return [[0, 0], [a, 0], [a, b - y], [a - z, b], [0, b]]; },
  lichobeznik: r => { const a = m(r, 9000, 14000), b = m(r, 6000, 9000), x = m(r, 500, 2500), y = m(r, -2000, 2000); return [[0, 0], [a, 0], [a - x, b], [x / 2, b + y / 4]]; },
  sestuholnik: r => { const R = m(r, 4000, 7000); return [0, 1, 2, 3, 4, 5].map(i => [Math.round(R * Math.cos(i * Math.PI / 3)), Math.round(R * Math.sin(i * Math.PI / 3))]); },
  otocenyL: r => { const B = TVARY.L(r), f = r() * 1.2 + 0.1, c = Math.cos(f), s = Math.sin(f); return B.map(([x, y]) => [Math.round(x * c - y * s), Math.round(x * s + y * c)]); },
  sikmyL: r => { const a = m(r, 9000, 14000), d = m(r, 5000, 7000), k = m(r, 2000, 5000), w = m(r, 5000, 7000), v = m(r, 5000, 8000); return [[0, 0], [a, 0], [a, d], [w + k * 0.2, d], [w + k, d + v], [k, d + v]].map(q => q.map(Math.round)); },
};
export const ccw = B => B.reduce((s, p, i) => { const q = B[(i + 1) % B.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0) >= 0 ? B : [...B].reverse();
export const vnutri = (p, B) => { let v = false; for (let i = 0, j = B.length - 1; i < B.length; j = i++) if ((B[i][1] > p[1]) !== (B[j][1] > p[1]) && p[0] < (B[j][0] - B[i][0]) * (p[1] - B[i][1]) / (B[j][1] - B[i][1]) + B[i][0]) v = !v; return v; };
// obrys posunutý dovnútra o d
export const dnu = (B, d) => { const L = B.map((P, i) => { const u = jednotkovy(odcitaj(B[(i + 1) % B.length], P)); return {P: plus(P, kolmy(u), d), u}; }); return L.map((l, i) => { const h = L[(i - 1 + L.length) % L.length]; return priesecnik(h.P, h.u, l.P, l.u).map(Math.round); }); };
export function steny(B, t = 300, pd = 'p1', od = 1) { const O = dnu(B, t / 2); return O.map((a, i) => ({id: 's' + (od + i), typ: 'stena', pd, hl: 'h1', a, b: O[(i + 1) % O.length], t, v: 2755, ref: 'os', pom: {s: 145, v: 45}})); }
export function strecha(B, r, {stity = 0.3, rozne = 0.5, presahy = 0.3} = {}) {
  const u = m(r, 15, 45, 1), hrany = B.map(() => ({d: r() < stity ? 'stit' : 'sklon', u: r() < rozne ? u : m(r, 12, 50, 1), ...(r() < presahy ? {p: m(r, 0, 900)} : {})})); if (hrany.every(h => h.d === 'stit')) hrany[0].d = 'sklon';
  return {id: 'r1', typ: 'strecha', pd: 'p1', hl: 'h1', body: B, hrany, presah: m(r, 0, 900), uloz: ['sp', 'hp', 'krokva'][Math.floor(r() * 3)], dz: 0};
}
export function dom(tvar, semeno, o = {}) { const r = nahoda(semeno), B = ccw(TVARY[tvar](r)), t = [250, 300, 380, 450][Math.floor(r() * 4)]; return {obrys: B, r, podlazia: [{id: 'p1', n: '1.NP', z: 0, h: 2800}], typy: [], hladiny: [{id: 'h1', n: 'H', vid: true, zam: false, tlac: true, prieh: 0}], prvky: [...steny(B, t), strecha(B, r, o)]}; }
