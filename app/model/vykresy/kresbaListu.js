// Kresba na výkrese: čiary, šrafy, kóty, popisy a texty – tie, čo sú v modeli (v pôdoryse), aj tie, čo sa kreslia priamo na list. Tvar počíta model/kresba.js a kresbaTvary.js, tu sa len prevedú mm papiera (výška písma, rozstup šrafy, vzor čiar) do roviny pohľadu.
//   Kresba na papieri má body v stotinách mm (JEDNOTKA) – je to rovina s „mierkou“ 1 : 100, preto pre ňu platia tie isté výpočty.
//   Pomocná čiara je len pomôcka pri kreslení: bledá, od okraja listu po okraj, chytá sa na ňu v každom pohľade aj na papieri a v PDF nie je (v pohľadoch sú pomocné čiary modelu predvolene skryté).
// Vlastník: tento súbor (čisté výpočty); zvonka tvaryKresby(p, m, {w, f, tenka, pomocne}) → [tvary] v rovine (p má už vp, roz a mierka v mm roviny), textNaPapieri({t, p, vp, u, zar}, m, {f, rez, podklad}), zModelu(p, m, pismo) → prvok modelu pre výkres, zListu(p, m, V) → prvok listu pre výpočet tvaru, pomocnaNaListe(body, rovina, l) → [bod, bod] roviny | null (mimo listu), tvaryPomocnej(p, rovina, l, V), hrubka(p, V), PAPIER (rovina papiera).
import {kresbaPrvku, vzorka, vyplnKresby, STYL} from '../kresba.js';
import {em, sirka, cisty} from './pismo.js';
import {cesta, text, naPapier} from './tvary.js';
import {SLABA} from './styl.js';
import {JEDNOTKA} from './udaje.js';

const NAJDROBNEJSI = 1.2, NAJHUSTEJSIA = 0.45, RIEDKA = '#D9D9D9', POMOCNA = '#7FA3DC', BEZ_TYPU = new Set(['kota', 'kotaU', 'kotaR', 'popis', 'text', 'vyska']), MEDZERA = 0.25;      // mm papiera: kratší vzor čiar sa zväčší, hustejšia šrafa zriedi; podfarbenie namiesto priveľa čiar; farba pomocnej čiary; voľné miesto okolo textu
export const PAPIER = {o: [0, 0], m: JEDNOTKA};

// text s bielym podkladom – číslo ani značka sa nestratí v čiarach pod nimi
export function textNaPapieri({t, p, vp, u = 0, zar = 'stred'}, m, {f = '#000000', rez = 400, podklad = true} = {}) {
  t = cisty(t); const vel = vp / m, s = sirka(t, vel, rez) * m, x0 = zar === 'stred' ? -s / 2 : 0, g = MEDZERA * m, c = Math.cos(u), n = Math.sin(u), r = ([x, y]) => [p[0] + x * c - y * n, p[1] + x * n + y * c];
  return [...(podklad && t.trim() ? [cesta([[[x0 - g, -g * 0.6], [x0 + s + g, -g * 0.6], [x0 + s + g, vp * 0.74 + g], [x0 - g, vp * 0.74 + g]].map(r)], {zav: true, v: '#FFFFFF'})] : []), text(t, p, vel, {u, zar, f, rez})];
}
export function tvaryKresby(p, m, {w, f, tenka, pomocne = null}) {
  const q = p.t != null ? {...p, t: p.t.split('\n').map(cisty).join('\n')} : p, O = kresbaPrvku(q, sirka), U = O.useky, S = pomocne || O.pomocne, spodok = vyplnKresby(p);
  return [...(spodok ? tvaryKresby(spodok, m, {w: tenka, f: p.vypln.farba || f, tenka}).map(t => ({...t, spodok: true})) : []), ...(O.vypln ? [cesta(O.vypln.S, {zav: true, v: O.vypln.k < 1 ? RIEDKA : f, diery: true})] : []), ...(S.length ? [cesta(S, {w: tenka, f: SLABA})] : []), ...(O.plochy.length ? [cesta(O.plochy, {zav: true, v: f})] : []), ...(U.length ? [cesta(U, {w, f})] : []), ...O.texty.flatMap(t => textNaPapieri(t, m, {f}))];
}
export function pomocnaNaListe([a, b], r, l) {
  const d = [b[0] - a[0], b[1] - a[1]]; if (!d[0] && !d[1]) return null; const [X, Y] = [l.s, l.v].map((k, i) => [0, k].map(v => ((v - r.o[i]) * r.m - a[i]) / d[i]).sort((p, q) => p - q)), od = Math.max(X[0], Y[0]), po = Math.min(X[1], Y[1]);      // zvislá a vodorovná čiara má v jednom smere medze ±∞
  return od < po ? [od, po].map(t => [a[0] + d[0] * t, a[1] + d[1] * t]) : null;
}
export function tvaryPomocnej(p, r, l, V) { const B = pomocnaNaListe(p.body, r, l); return B ? [cesta([B], {w: V.ciary[0], f: POMOCNA})] : []; }
const riedsia = (z, m) => z ? 2 ** Math.max(0, Math.ceil(Math.log2(NAJHUSTEJSIA * m / z.perioda))) : 1;      // koľkokrát riedšia musí byť šrafa, aby sa na papieri nezliala
// prvok kresby z modelu: výška písma podľa výkresu (väčšie písmo v modeli ostane pomerne väčšie), farba na biely papier, príliš drobný vzor čiar sa zväčší
export function zModelu(p, m, V, cb) {
  const q = {...p, vp: (p.vp || STYL.vp) / STYL.vp * em(V.pismo[0]) * m}, z = vzorka(q), v = vyplnKresby(p); if (v) q.vypln = {...q.vypln, roz: v.roz * riedsia(vzorka(v), m), farba: cb && v.vzor === 'plna' ? RIEDKA : naPapier(v.farba, cb)}; if (z && p.typ === 'srafa') q.roz *= riedsia(z, m); else if (z && z.perioda / m < NAJDROBNEJSI * 2) q.mierka *= NAJDROBNEJSI * 2 * m / z.perioda;
  return [q, {w: BEZ_TYPU.has(p.typ) ? V.ciary[0] : p.hrubka, f: naPapier(p.farba, cb), tenka: V.ciary[0]}];
}
export const hrubka = (p, V) => p.hrubka == null ? V.ciary[BEZ_TYPU.has(p.typ) || p.typ === 'srafa' ? 0 : 1] : p.hrubka;
export const zListu = (p, m, V) => ({...p, vp: em(p.vp == null ? V.pismo[0] : p.vp) * m, ...(p.roz ? {roz: p.roz * m} : {}), ...(p.vypln ? {vypln: {...p.vypln, roz: p.vypln.roz * m}} : {}), mierka: p.mierka * m});
