// Spoločný zoznam tvarov listu: kreslí sa z neho obrazovka (SVG) aj PDF, preto čo vidno, to sa vytlačí. Súradnice v mm papiera, os Y hore (ako v modeli aj v PDF).
//   čiara, plocha {cesty: [[[x, y]…]…], zav (uzavreté), w (hrúbka mm, 0 = bez čiary), f (farba čiary), v (farba výplne | null), vz (vzor čiarok v mm | null), rovne? (rovné konce čiar, inak zaoblené), diery? (prvá cesta obrys, ďalšie diery v ňom)}
//   text          {t, p: [x, y] (na účiari), em (veľkosť písma mm), u (uhol v rad), zar: 'vlavo' | 'stred' | 'vpravo', rez: 400 | 600, f}
//   obrázok       {obraz: kľúč, p: [x, y] (ľavý dolný roh), s, v (šírka a výška mm)}
// Vlastník: tento súbor (čisté výpočty); zvonka cesta, text, zmensi(T, m) – rovina pohľadu v mm modelu → mm papiera, obal(T) → [x0, y0, x1, y1] | null, spoj(obaly…), rozsir(o, d), prekryv(a, b), obdlznik([x0, y0, x1, y1]) → body, kruznica(stred, r) → body, naUsecke(P, Q, bod) → [poloha, vzdialenosť], naPapier(farba, cb) – farba z tmavej plochy na biely papier.
import {odcitaj, plocha, skalar} from '../rovina.js';
import {sirka} from './pismo.js';

// viac mnohouholníkov s jednou výplňou má rovnaký smer – prekryté miesto sa nevymaže a v styku nevidno čiaru; diera ide opačne
const smer = (B, kladny) => (plocha(B) < 0) === kladny ? [...B].reverse() : B, smery = (L, diery) => L.length > 1 ? L.map((B, i) => smer(B, !(diery && i))) : L;
export const cesta = (cesty, o = {}) => ({cesty: o.v ? smery(cesty, o.diery) : cesty, zav: false, w: 0, f: '#000000', v: null, vz: null, ...o});
export const text = (t, p, vel, o = {}) => ({t: String(t), p, em: vel, u: 0, zar: 'vlavo', rez: 400, f: '#000000', ...o});
export const obdlznik = ([a, b, c, d]) => [[a, b], [c, b], [c, d], [a, d]];
// najbližšie miesto úsečky P–Q k bodu q → [poloha 0…1, vzdialenosť]
export const naUsecke = (P, Q, q) => { const e = odcitaj(Q, P), g = odcitaj(q, P), t = Math.max(0, Math.min(1, skalar(g, e) / (skalar(e, e) || 1))); return [t, Math.hypot(g[0] - e[0] * t, g[1] - e[1] * t)]; };
export const kruznica = ([x, y], r, n = 96) => Array.from({length: n}, (_, i) => { const u = i / n * 2 * Math.PI; return [x + Math.cos(u) * r, y + Math.sin(u) * r]; });

const bodM = m => ([x, y]) => [x / m, y / m];
export const zmensi = (T, m) => T.map(q => q.cesty ? {...q, cesty: q.cesty.map(B => B.map(bodM(m)))} : q.t != null ? {...q, p: bodM(m)(q.p)} : q);

export const spoj = (...O) => O.filter(Boolean).reduce((a, b) => a ? [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[2], b[2]), Math.max(a[3], b[3])] : b, null);
export const rozsir = (o, d) => o && [o[0] - d, o[1] - d, o[2] + d, o[3] + d];
export const prekryv = (a, b, tol = 0) => Math.min(a[2], b[2]) - Math.max(a[0], b[0]) > tol && Math.min(a[3], b[3]) - Math.max(a[1], b[1]) > tol;
export const obalBodov = B => B.length ? B.reduce((o, [x, y]) => [Math.min(o[0], x), Math.min(o[1], y), Math.max(o[2], x), Math.max(o[3], y)], [Infinity, Infinity, -Infinity, -Infinity]) : null;
export const rohyTextu = q => { const s = sirka(q.t, q.em, q.rez), x0 = q.zar === 'stred' ? -s / 2 : q.zar === 'vpravo' ? -s : 0, c = Math.cos(q.u), n = Math.sin(q.u); return [[x0, -q.em * 0.2], [x0 + s, -q.em * 0.2], [x0 + s, q.em * 0.75], [x0, q.em * 0.75]].map(([x, y]) => [q.p[0] + x * c - y * n, q.p[1] + x * n + y * c]); };
export const obal = T => T.reduce((o, q) => spoj(o, q.cesty ? obalBodov(q.cesty.flat()) : q.t != null ? obalBodov(rohyTextu(q)) : [q.p[0], q.p[1], q.p[0] + q.s, q.p[1] + q.v]), null);

// kresba je na ploche appky svetlá (tmavé pozadie), na papieri musí byť tmavá: biela a sivé → čierna a tmavosivá, svetlé farby sa stmavia; cb = všetko čierne
const SVETLOST = 0.42;
export function naPapier(farba, cb = false) {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(farba.slice(i, i + 2), 16) / 255); if (cb) return '#000000'; const jas = 0.299 * r + 0.587 * g + 0.114 * b, sytost = Math.max(r, g, b) - Math.min(r, g, b);
  const k = sytost < 0.12 ? (jas > 0.5 ? 1 - jas : jas) : null, von = k != null ? [k, k, k].map(v => v < 0.2 ? 0 : v) : jas > SVETLOST ? [r, g, b].map(v => v * SVETLOST / jas) : [r, g, b];
  return '#' + von.map(v => Math.round(Math.max(0, Math.min(1, v)) * 255).toString(16).padStart(2, '0')).join('').toUpperCase();
}
