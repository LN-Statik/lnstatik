// Rám listu a pečiatka (STN EN ISO 5457 a 7200). Mierka: všetky, keď sa zmestia celé, inak len hlavná – ostatné sú pri názvoch pohľadov (STN EN ISO 5455; 23. 12. používateľ: „mierka 1:100, 1:… nie je dobre riešené“). Polia sa vyplnia samy z projektu a z listu; čo používateľ prepíše, platí namiesto automatickej hodnoty, prázdne = znova automaticky.
//   'plna' = tabuľka 180 mm so všetkými údajmi, 'mala' = drobná v rohu bez rámika. Nepovinné polia (kontroloval, stupeň, revízia) sa ukážu, len keď sú vyplnené.
// Vlastník: tento súbor (čistý výpočet); zvonka hodnotyPolia({V, l, projekt, mierky}) → {pole: hodnota (ručná alebo automatická)}, ramListu(l) → [x0, y0, x1, y1], peciatka(V, l, H) → {T: [tvary], ram: [x0, y0, x1, y1], bunky: [{k (pole), r (obdĺžnik), v (výška písma)}]} | null, tvaryRamu(V, l), textMierok(mierky).
import {POLIA, menoListu} from './udaje.js';
import {em, doSirky, sirka} from './pismo.js';
import {cesta, text, obdlznik} from './tvary.js';

const SPOLOCNE = new Set(POLIA.filter(p => p[2]).map(p => p[0])), POPIS = Object.fromEntries(POLIA.map(([k, n]) => [k, n])), SIVA = '#5F6670';
const datum = iso => { const d = new Date(iso); return Number.isNaN(+d) ? '' : d.getDate() + '. ' + (d.getMonth() + 1) + '. ' + d.getFullYear(); };
export const textMierok = M => [...new Set(M)].map(m => '1:' + String(Math.round(m * 100) / 100).replace('.', ',')).join(', ');
function autoPolia({V, l, projekt, mierky}) {
  const st = ((projekt.model || {}).zadanie || {}).stavba || {};
  return {projekt: st.nazov || projekt.nazov || '', cislo: projekt.cislo || '', klient: projekt.klient || '', miesto: st.miesto || projekt.miesto || '', projektant: '', kontroloval: '', stupen: '', vykres: menoListu(l), mierka: textMierok(mierky), datum: datum(projekt.upraveny), revizia: ''};
}
export function hodnotyPolia(u) { const A = autoPolia(u), {V, l} = u; return {...Object.fromEntries(Object.keys(A).map(k => { const z = (SPOLOCNE.has(k) ? V.polia : l.polia)[k]; return [k, z || A[k]]; })), format: l.f === 'vlastny' ? Math.round(l.s) + ' × ' + Math.round(l.v) : l.f, list: Math.max(1, V.listy.findIndex(q => q.id === l.id) + 1) + ' / ' + Math.max(1, V.listy.length)}; }
export const ramListu = l => l.ram ? [l.okraj[0], l.okraj[1], l.s - l.okraj[1], l.v - l.okraj[1]] : [0, 0, l.s, l.v];

const STRED = 5, VELKY = 400;      // mm: strediace značky na listoch od A3
export function tvaryRamu(V, l) {
  if (!l.ram) return []; const [a, b, c, d] = ramListu(l), w = V.ciary[2], T = [cesta([obdlznik([a, b, c, d])], {zav: true, w})]; if (Math.max(l.s, l.v) < VELKY) return T;
  const x = l.s / 2, y = l.v / 2, k = o => Math.min(STRED, o); T.push(cesta([[[x, b], [x, b - k(b)]], [[x, d], [x, d + k(l.v - d)]], [[a, y], [a - k(a), y]], [[c, y], [c + k(l.s - c), y]]].filter(([p, q]) => p[0] !== q[0] || p[1] !== q[1]), {w})); return T;
}

const doBunky = (kl, t, vel, najviac) => doSirky(kl === 'mierka' && sirka(t, vel, 600) > najviac ? t.split(', ')[0] : t, vel, najviac, 600);
// logo LN (rovnaký tvar ako v lište appky): L ako plocha, N ako hrubá čiara
const kriv = (a, k, b, n = 8) => Array.from({length: n}, (_, i) => { const t = (i + 1) / n, u = 1 - t; return [u * u * a[0] + 2 * u * t * k[0] + t * t * b[0], u * u * a[1] + 2 * u * t * k[1] + t * t * b[1]]; });
const L_TVAR = [[15.7, 0], [23.7, 0], [23.7, 28], ...kriv([23.7, 28], [23.7, 32], [27.7, 32]), [45.3, 32], [50.4, 40], [27.7, 40], ...kriv([27.7, 40], [15.7, 40], [15.7, 28])];
const N_CIARA = [[35.5, 28], [35.5, 11], ...kriv([35.5, 11], [35.5, 4], [42, 4]), ...kriv([42, 4], [45, 4], [47, 7]), [64.5, 32.5], ...kriv([64.5, 32.5], [67, 36], [70, 36]), ...kriv([70, 36], [71.5, 36], [71.5, 33]), [71.5, 0]];
const logoLN = ([x, y], vyska) => { const k = vyska / 40, r = B => B.map(([a, b]) => [x + (a - 15.7) * k, y + (40 - b) * k]); return [cesta([r(L_TVAR)], {zav: true, v: '#5E646B'}), cesta([r(N_CIARA)], {w: 8 * k, f: '#AA4256', rovne: true})]; };
const POMER_LN = 59.8 / 40;
function rozmerPng(u) { const b = atob(u.slice(u.indexOf(',') + 1, u.indexOf(',') + 45)), n = i => (b.charCodeAt(i) << 24 | b.charCodeAt(i + 1) << 16 | b.charCodeAt(i + 2) << 8 | b.charCodeAt(i + 3)) >>> 0; return [n(16) || 1, n(20) || 1]; }
// logo do obdĺžnika r, na stred (vodorovne) alebo vľavo
function logo(V, [x0, y0, x1, y1], stred = true) {
  if (V.logo === false) return []; const [a, b] = V.logo ? rozmerPng(V.logo) : [POMER_LN, 1], k = Math.min((x1 - x0) / a, (y1 - y0) / b), s = a * k, v = b * k, x = stred ? (x0 + x1 - s) / 2 : x0, y = (y0 + y1 - v) / 2;
  return V.logo ? [{obraz: 'logo', p: [x, y], s, v}] : logoLN([x, y], v);
}

const SIRKA = 180;      // mm (ISO 7200)
function plna(V, l, H) {
  const [A, B, C, D] = [40, 84, 28, 28], hore = [['projekt', A, 0, B, 11, 3.5], ['cislo', A + B, 0, C + D, 11, 3.5], ['klient', A, 11, B / 2, 9, 2.5], ['miesto', A + B / 2, 11, B / 2, 9, 2.5], ['datum', A + B, 11, C, 9, 2.5], ['mierka', A + B + C, 11, D, 9, 2.5]];
  const dole = [['projektant', 0, 20, A, 11, 2.5], ['vykres', A, 20, B, 11, 3.5], ['format', A + B, 20, C, 11, 2.5], ['list', A + B + C, 20, D, 11, 2.5]], navyse = ['kontroloval', 'stupen', 'revizia'].some(k => H[k]) ? [['kontroloval', 0, 31, A, 9, 2.5], ['stupen', A, 31, B, 9, 2.5], ['revizia', A + B, 31, C + D, 9, 2.5]] : [];
  return {s: SIRKA, v: navyse.length ? 40 : 31, logo: [0, 0, A, 20], bunky: [...hore, ...dole, ...navyse]};
}
const NAZOV = {...POPIS, format: 'Formát', list: 'List'};
export function peciatka(V, l, H) {
  if (!l.pec) return null; const [rx0, ry0, rx1] = ramListu(l), T = [], w0 = V.ciary[0], w1 = V.ciary[1]; if (l.pec === 'mala') return mala(V, l, H, [rx0, ry0, rx1]);
  const P = plna(V, l, H), k = Math.min(1, (rx1 - rx0) / P.s), x = rx1 - P.s * k, y = ry0 + P.v * k, r = (a, b, s, v) => [x + a * k, y - (b + v) * k, x + (a + s) * k, y - b * k], ram = r(0, 0, P.s, P.v);
  T.push(cesta([obdlznik(ram)], {zav: true, v: '#FFFFFF', w: V.ciary[2]})); const [la, lb, ls, lv] = P.logo, lr = r(la + 5, lb + 4, ls - 10, lv - 8); T.push(...logo(V, lr));
  const deli = new Map(), ciara = (p, q) => deli.set(p.join() + q.join(), [p, q]), bunky = P.bunky.map(([kl, a, b, s, v, h]) => { const q = r(a, b, s, v); if (b > 0) ciara([q[0], q[3]], [q[2], q[3]]); if (a > 0) ciara([q[0], q[1]], [q[0], q[3]]);
    const t = doBunky(kl, H[kl] || '', em(h * k), (s - 3) * k); T.push(text(NAZOV[kl], [q[0] + 1.5 * k, q[3] - 1.3 * k - 1.6 * k], em(1.6 * k), {f: SIVA})); if (t.t) T.push(text(t.t, [q[0] + 1.5 * k, q[1] + 1.7 * k], t.em, {rez: 600})); return {k: kl, r: q, v: h * k}; });
  T.push(cesta([...deli.values()], {w: w1 > w0 ? w1 : w0})); return {T, ram, bunky};
}
// drobná pečiatka: logo s dátumom a tri stĺpce po dvoch riadkoch s tenkou čiarou medzi nimi
function mala(V, l, H, [rx0, ry0, rx1]) {
  const ST = [[['projektant', 26], ['cislo', 26]], [['projekt', 50], ['miesto', 50]], [['mierka', 24], ['list', 24]]], s = 14 + 26 + 50 + 24 + 3 * 4, v = 11, k = Math.min(1, (rx1 - rx0 - 6) / s), o = l.ram ? 3 : 8, x0 = rx1 - o - s * k, y0 = ry0 + o, T = [cesta([obdlznik([x0 - k, y0 - k, rx1 - o + k, y0 + (v + 1) * k])], {zav: true, v: '#FFFFFF'})], bunky = [];
  T.push(...logo(V, [x0, y0 + 5 * k, x0 + 12 * k, y0 + v * k])); { const d = doSirky(H.datum, em(1.8 * k), 14 * k); T.push(text(d.t, [x0 + 6 * k, y0 + 1.4 * k], d.em, {zar: 'stred'})); bunky.push({k: 'datum', r: [x0, y0, x0 + 13 * k, y0 + 4.5 * k], v: 1.8 * k}); }
  let x = x0 + 18 * k; for (const S of ST) { const sir = S[0][1] * k, stred = y0 + 5.5 * k; T.push(cesta([[[x, stred], [x + sir, stred]]], {w: V.ciary[0]})); S.forEach(([kl], i) => { const y = i ? y0 + 1.4 * k : stred + 1.4 * k, t = doBunky(kl, H[kl] || '', em(2 * k), sir - sirka(NAZOV[kl], em(1.7 * k)) - 3 * k); T.push(text(NAZOV[kl], [x, y], em(1.7 * k), {f: SIVA})); if (t.t) T.push(text(t.t, [x + sir, y], t.em, {zar: 'vpravo', rez: 600})); bunky.push({k: kl, r: i ? [x, y0, x + sir, stred] : [x, stred, x + sir, y0 + v * k], v: 2 * k}); }); x += sir + 4 * k; }
  return {T, ram: [x0 - k, y0 - k, rx1 - o + k, y0 + (v + 1) * k], bunky};
}
export const nadpis = (l, H) => { const [a, , c, d] = ramListu(l), t = doSirky(H.vykres, em(5), c - a - 16, 600); return [text(t.t, [a + 8, d - 13], t.em, {rez: 600})]; };
