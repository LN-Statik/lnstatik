// Zaužívaná značka okna a dverí v pôdoryse (čiary v mm): okno = líca steny a sklo, dvere = krídlo a oblúk otvárania, posuvné = tabuľa vedľa otvoru so šípkou. Jeden výpočet pre plochu aj výkres.
//   Pohľad na stenu: otvor je len podfarbené pole s názvom a rozmerom – bez krídel, rámu a kľučky (23. 12. používateľ: „krídlo, dvere a okná tam nedávaj, aby to nemýlilo, či je to ešte drevo alebo nie“).
// Vlastník: tento súbor (čistý výpočet); zvonka poleOtvoru(w, o) → obrys otvoru v stene, znackaOtvoru(w, o) → {ciary: [[A, B]…], symbol: [[A, B]…] (kreslí sa slabšie)}, nazovOtvoru(o) → [názov s rozmerom, parapet | ''].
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

const mm = v => Math.round(v).toLocaleString('sk-SK');
export const nazovOtvoru = o => [(o.d === 'okno' ? 'Okno ' : o.kr === 0 ? 'Otvor ' : 'Dvere ') + mm(o.w) + ' × ' + mm(o.h), o.p > 0 ? 'parapet ' + mm(o.p) : ''];
