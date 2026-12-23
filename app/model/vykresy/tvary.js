// Spoločný zoznam tvarov listu: kreslí sa z neho obrazovka (SVG) aj PDF, preto čo vidno, to sa vytlačí. Súradnice v mm papiera, os Y hore (ako v modeli aj v PDF).
//   čiara, plocha {cesty: [[[x, y]…]…], zav (uzavreté), w (hrúbka mm, 0 = bez čiary), f (farba čiary), v (farba výplne | null), vz (vzor čiarok v mm | null), rovne? (rovné konce čiar, inak zaoblené), diery? (prvá cesta obrys, ďalšie diery v ňom)}
//   text          {t, p: [x, y] (na účiari), em (veľkosť písma mm), u (uhol v rad), zar: 'vlavo' | 'stred' | 'vpravo', rez: 400 | 600, f}
//   obrázok       {obraz: kľúč, p: [x, y] (ľavý dolný roh), s, v (šírka a výška mm)}
// Vlastník: tento súbor (čisté výpočty); zvonka cesta, text, zmensi(T, m) – rovina pohľadu v mm modelu → mm papiera, obal(T) → [x0, y0, x1, y1] | null, spoj(obaly…), rozsir(o, d), prekryv(a, b), obdlznik([x0, y0, x1, y1]) → body, kruznica(stred, r) → body, naUsecke(P, Q, bod) → [poloha, vzdialenosť], miestoVKuse(časti, s, v) → stred nápisu | null, vypuklyObal(body) → mnohouholník, naPapier(farba, cb) – farba z tmavej plochy na biely papier.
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
// vypuklý obal bodov proti smeru hodín; vrcholy, ktoré ležia na spojnici susedov (do ROVNO mm), sa vynechajú. Body sa najprv zarovnajú na tisícinu mm – dva skoro rovnaké by obal pripravili o roh
const ROVNO = 0.2, tisicina = v => Math.round(v * 1000) / 1000;
export function vypuklyObal(B) {
  const P = [...new Map(B.map(q => [tisicina(q[0]), tisicina(q[1])]).map(q => [q.join(), q])).values()].sort((a, b) => a[0] - b[0] || a[1] - b[1]), pol = L => { const o = []; for (const p of L) { while (o.length > 1 && (o[o.length - 1][0] - o[o.length - 2][0]) * (p[1] - o[o.length - 2][1]) - (o[o.length - 1][1] - o[o.length - 2][1]) * (p[0] - o[o.length - 2][0]) <= 1e-6) o.pop(); o.push(p); } return o.slice(0, -1); };
  const V = [...pol(P), ...pol([...P].reverse())]; for (let i = 0; i < V.length && V.length > 3;) { const a = V[(i + V.length - 1) % V.length], b = V[(i + 1) % V.length]; if (naUsecke(a, b, V[i])[1] < ROVNO) V.splice(i, 1); else i++; } return V;
}
export const rohyTextu = q => { const s = sirka(q.t, q.em, q.rez), x0 = q.zar === 'stred' ? -s / 2 : q.zar === 'vpravo' ? -s : 0, c = Math.cos(q.u), n = Math.sin(q.u); return [[x0, -q.em * 0.2], [x0 + s, -q.em * 0.2], [x0 + s, q.em * 0.75], [x0, q.em * 0.75]].map(([x, y]) => [q.p[0] + x * c - y * n, q.p[1] + x * n + y * c]); };
// miesto pre nápis s × v v ploche z vypuklých častí: celý obdĺžnik vnútri, čo najbližšie k ťažisku; null = nezmestí sa
export function miestoVKuse(casti, s, v) {
  const r = obalBodov(casti.flat()), A = casti.map(B => Math.abs(plocha(B))), N = A.reduce((a, b) => a + b, 0) || 1, T = casti.reduce((t, B, i) => { const [x, y] = taziskoB(B); return [t[0] + x * A[i] / N, t[1] + y * A[i] / N]; }, [0, 0]), je = (x, y) => casti.some(B => vnutri(B, x, y)), cely = ([x, y]) => [-1, 0, 1].every(i => [-1, 0, 1].every(j => je(x + i * s / 2, y + j * v / 2))); if (cely(T)) return T;
  let naj = null; for (let i = 1; i < MRIEZKA; i++) for (let j = 1; j < MRIEZKA; j++) { const q = [r[0] + (r[2] - r[0]) * i / MRIEZKA, r[1] + (r[3] - r[1]) * j / MRIEZKA], l = Math.hypot(q[0] - T[0], q[1] - T[1]); if ((!naj || l < naj.l) && cely(q)) naj = {l, q}; } return naj && naj.q;
}
const MRIEZKA = 24, taziskoB = B => { let a = 0, x = 0, y = 0; B.forEach((P, i) => { const Q = B[(i + 1) % B.length], c = P[0] * Q[1] - Q[0] * P[1]; a += c; x += (P[0] + Q[0]) * c; y += (P[1] + Q[1]) * c; }); return a ? [x / 3 / a, y / 3 / a] : B[0]; };
const vnutri = (B, x, y) => { const zn = plocha(B) > 0 ? 1 : -1; return B.every((P, i) => { const Q = B[(i + 1) % B.length]; return zn * ((Q[0] - P[0]) * (y - P[1]) - (Q[1] - P[1]) * (x - P[0])) >= -1e-9 * zn * zn; }); };
export const obal = T => T.reduce((o, q) => spoj(o, q.cesty ? obalBodov(q.cesty.flat()) : q.t != null ? obalBodov(rohyTextu(q)) : [q.p[0], q.p[1], q.p[0] + q.s, q.p[1] + q.v]), null);

// kresba je na ploche appky svetlá (tmavé pozadie), na papieri musí byť tmavá: biela a sivé → čierna a tmavosivá, svetlé farby sa stmavia; cb = všetko čierne
const SVETLOST = 0.42;
export function naPapier(farba, cb = false) {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(farba.slice(i, i + 2), 16) / 255); if (cb) return '#000000'; const jas = 0.299 * r + 0.587 * g + 0.114 * b, sytost = Math.max(r, g, b) - Math.min(r, g, b);
  const k = sytost < 0.12 ? (jas > 0.5 ? 1 - jas : jas) : null, von = k != null ? [k, k, k].map(v => v < 0.2 ? 0 : v) : jas > SVETLOST ? [r, g, b].map(v => v * SVETLOST / jas) : [r, g, b];
  return '#' + von.map(v => Math.round(Math.max(0, Math.min(1, v)) * 255).toString(16).padStart(2, '0')).join('').toUpperCase();
}
