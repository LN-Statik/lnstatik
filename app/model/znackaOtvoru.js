// Zaužívaná značka okna a dverí v pôdoryse (čiary v mm): okno = líca steny a sklo, dvere = krídlo a oblúk otvárania, posuvné = tabuľa vedľa otvoru so šípkou. Jeden výpočet pre plochu aj výkres.
//   Pohľad na stenu (23. 12. používateľ: „otvorom sprav niečo, z čoho bude hneď na prvý pohľad zrejmé, že je to otvor“): pole so sklom, rám, krídla, smer otvárania (čiary idú z rohov pri pántoch a stretnú sa pri kľučke – zvyklosť podľa DIN 1356, EN 12519), kľučka; priechod bez dverí má kríž.
// Vlastník: tento súbor (čistý výpočet); zvonka poleOtvoru(w, o) → obrys otvoru v stene, znackaOtvoru(w, o) → {ciary: [[A, B]…], symbol: [[A, B]…] (kreslí sa slabšie)}, pohladOtvoru(o) → {pole, ram: [obrys…], sklo: [obrys…], symbol: [[A, B]…], klucka: [[A, B]…]} (mm od ľavého dolného rohu otvoru), nazovOtvoru(o) → [názov s rozmerom, parapet | ''].
import {odcitaj, jednotkovy, kolmy, plus} from './rovina.js';

const naStene = w => { const u = jednotkovy(odcitaj(w.b, w.a)), n = kolmy(u); return (s, k) => plus(plus(w.a, u, s), n, k); }, OBLUK = 18, SKLO = 30, SIPKA = [260, 40, 90, 50];      // dieliky štvrtkruhu; mm: pol hrúbky skla, šípka posuvných dverí (dĺžka, od krídla, hrot)
export function poleOtvoru(w, o) { const bod = naStene(w), h = w.t / 2; return [bod(o.s, -h), bod(o.s + o.w, -h), bod(o.s + o.w, h), bod(o.s, h)]; }
export function znackaOtvoru(w, o) {
  const bod = naStene(w), h = w.t / 2, s0 = o.s, s1 = o.s + o.w, stred = (s0 + s1) / 2, pozdlz = (a, b, k) => [bod(a, k), bod(b, k)];
  if (o.d === 'okno') { const r = Math.min(SKLO, h / 3); return {ciary: [...[-h, h, -r, r].map(k => pozdlz(s0, s1, k)), ...(o.kr === 2 ? [[bod(stred, -r), bod(stred, r)]] : [])], symbol: []}; }
  if (o.kr === 's') { const k = o.str * (h + 40), d = o.zav === 'a' ? -1 : 1, a = s0 + d * o.w * 0.9, p = d > 0 ? a + o.w : a, [L, od, hrot, sirka] = SIPKA, X = bod(p + d * L, k); return {ciary: [pozdlz(a, a + o.w, k)], symbol: [...[s0, s1].map(x => [bod(x, -h), bod(x, h)]), [X, bod(p + d * od, k)], ...[sirka, -sirka].map(q => [X, bod(p + d * (L - hrot), k + q)])]}; }
  const ciary = [], symbol = []; if (o.kr !== 0) for (const [p, q, zav] of o.kr === 2 ? [[s0, stred, 'a'], [stred, s1, 'b']] : [[s0, s1, o.zav]]) {
    const [H, K] = zav === 'a' ? [p, q] : [q, p], r = Math.abs(q - p), d = Math.sign(K - H), oblo = i => { const f = i / OBLUK * Math.PI / 2; return bod(H + d * r * Math.sin(f), o.str * (h + r * Math.cos(f))); }; ciary.push([bod(H, o.str * h), bod(H, o.str * (h + r))]); for (let i = 0; i < OBLUK; i++) symbol.push([oblo(i), oblo(i + 1)]); }
  return {ciary, symbol};
}

const SKARA = 15, RAM = 60, KLUCKA = {z: 1050, l: 110, od: 60}, obd = (a, b, c, d) => [[a, b], [c, b], [c, d], [a, d]];      // mm: montážna škára, viditeľný profil rámu s krídlom, výška a dĺžka kľučky
export function pohladOtvoru({d, w, h, kr, zav}) {
  const okno = d === 'okno', r = Math.min(RAM, w / 8, h / 8), k = Math.min(SKARA, r / 3), pole = obd(0, 0, w, h), out = {pole, ram: [], sklo: [], symbol: [], klucka: []};
  if (!okno && kr === 0) return {...out, symbol: [[pole[0], pole[2]], [pole[1], pole[3]]]};      // priechod
  const x0 = k + r, x1 = w - k - r, z0 = okno ? k + r : 0, z1 = h - k - r, m = (x0 + x1) / 2, K = kr === 2 ? [[x0, m - r / 2, 'a'], [m + r / 2, x1, 'b']] : [[x0, x1, zav]]; out.ram.push(okno ? obd(k, k, w - k, h - k) : [[k, 0], [k, h - k], [w - k, h - k], [w - k, 0]]);
  for (const [a, b, z] of K) { out.sklo.push(obd(a, z0, b, z1)); if (kr === 0) continue; const s = (z0 + z1) / 2;
    if (kr === 's') { const e = z === 'a' ? [a + (b - a) * 0.3, a + (b - a) * 0.7] : [a + (b - a) * 0.7, a + (b - a) * 0.3], zn = Math.sign(e[1] - e[0]), t = Math.min(90, (b - a) / 8); out.symbol.push([[e[0], s], [e[1], s]], [[e[1], s], [e[1] - zn * t, s + t / 2]], [[e[1], s], [e[1] - zn * t, s - t / 2]]); continue; }
    const [panty, klucka] = z === 'a' ? [a, b] : [b, a], zn = Math.sign(panty - klucka); out.symbol.push([[panty, z0], [klucka, s]], [[panty, z1], [klucka, s]]);
    const zk = okno ? s : Math.min(KLUCKA.z, h / 2), x = klucka + zn * Math.min(KLUCKA.od, (b - a) / 6); if (!okno) out.klucka.push([[x, zk], [x + zn * Math.min(KLUCKA.l, (b - a) / 4), zk]], [[x, zk - 40], [x, zk + 40]]); }
  return out;
}
const mm = v => Math.round(v).toLocaleString('sk-SK');
export const nazovOtvoru = o => [(o.d === 'okno' ? 'Okno ' : o.kr === 0 ? 'Otvor ' : 'Dvere ') + mm(o.w) + ' × ' + mm(o.h), o.p > 0 ? 'parapet ' + mm(o.p) : ''];
