// Tabuľky na liste: výkaz reziva, zoznam prvkov, spoje (legenda značiek so zložením a počtom), spojovací materiál, dosky a rezný plán (doskyListu.js), skladby (skladbyListu.js) a murivo (vykazMuriva.js) – počítajú sa z modelu, stĺpce sú široké podľa obsahu.
// Vlastník: tento súbor (čistý výpočet); zvonka TABULKY ([druh, názov]), tvaryTabulky(Z, V, t) → {T: [tvary] (ľavý horný roh = 0, 0; nadol záporne), s, v} (mm papiera).
import {vykazReziva} from '../vykaz.js';
import {vykazMuriva} from '../vykazMuriva.js';
import {riadkyStuzenia} from './stuzenieListu.js';
import {ciaraTriedy} from './styl.js';
import {em, sirka} from './pismo.js';
import {cesta, text, obdlznik} from './tvary.js';
import {tvaryZnacky, riadkySpojov, riadkyMaterialu} from './spoje.js';
import {tvarySkladieb} from './skladbyListu.js';
import {riadkyDosiek, tvaryRezu} from './doskyListu.js';

export const TABULKY = [['rezivo', 'Výkaz reziva'], ['prvky', 'Zoznam prvkov'], ['spoje', 'Spoje'], ['kovanie', 'Spojovací materiál'], ['dosky', 'Dosky OSB'], ['rezny', 'Rezný plán dosiek'], ['skladby', 'Skladby'], ['murivo', 'Výkaz muriva a betónu'], ['stuzenie', 'Stuženie']];
const cislo = (v, d = 0) => v.toLocaleString('sk-SK', {minimumFractionDigits: d, maximumFractionDigits: d}), PO_STRANACH = 2, RIADOK = 2.2, ZNACKA = 2, VZORKA = 14;      // mm; výška riadku a značka spoja = násobok výšky písma

function udaje(Z, t) {      // {hlava, riadky (bunka = text, značka spoja {d, cislo} alebo vzorka čiary {ciara: trieda}), sucet?, zar: 'l' | 'p' po stĺpcoch}
  if (t.druh === 'spoje') return {hlava: ['', 'Kód', 'Spoj', 'Zloženie jedného', 'Kusov'], zar: 'llllp', riadky: riadkySpojov(Z, t.pd).map(q => [q, q.d.kod, q.n, q.zlozenie, cislo(q.ks)])};
  if (t.druh === 'kovanie') return {hlava: ['Materiál', 'Kusov'], zar: 'lp', riadky: riadkyMaterialu(Z, t.pd).map(q => [q.n, cislo(q.ks)])};
  if (t.druh === 'dosky') return {hlava: ['Číslo', 'Doska', 'Rozmer', 'Kusov', 'm²', 'Kde'], zar: 'plppp' + 'l', riadky: riadkyDosiek(Z, t.pd).map(q => [q.spolu ? '' : cislo(q.cislo), q.n, q.rozmer, cislo(q.pocet), cislo(q.m2, 1), q.kde])};
  if (t.druh === 'prvky') return {hlava: ['Značka', 'Prvok', 'Kusov', 'Dĺžka × výška × hrúbka'], zar: 'llpp', riadky: Z.prvky(t.pd).map(p => [p.znacka || '–', p.nazov, cislo(p.pocet), p.rozmer.map(v => cislo(v)).join(' × ')])};
  if (t.druh === 'stuzenie') return {hlava: ['', 'Značka', 'Stuženie', 'Latka', 'Kusy (mm)', 'Spolu (m)'], zar: 'lllllp', riadky: riadkyStuzenia(Z, t.pd).map(q => [{ciara: 'stuz' + q.d[0].toUpperCase() + q.d[1]}, q.znacka, q.nazov, q.latka, q.kusy, cislo(q.bm, 1)])};
  if (t.druh === 'murivo') { const q = v => v ? cislo(v[0], v[1] === 'ks' || v[1] === 'kg' ? 0 : 1) + ' ' + v[1] : ''; return {hlava: ['', 'Položka', 'Rozmer', 'Objem (m³)', 'Kusov'], zar: 'llppp', riadky: vykazMuriva(Z.m, t.pd).flatMap(s => s.L.map((x, i) => [i ? '' : s.n, x.n, q(x.rozmer), x.objem ? cislo(x.objem, 2) : '', q(x.pocet)]))}; }
  const X = Z.telesa().krov.filter(x => t.pd == null || Z.pd(x.p.pd) === Z.pd(t.pd)), R = vykazReziva(X, Z.m.rezivo), m3 = r => r.a * r.b * r.bm / 1e6, spolu = f => R.reduce((s, r) => s + f(r), 0);
  return {hlava: ['Prierez', 'Kusov', 'Dĺžka spolu (m)', 'Objem (m³)'], zar: 'lppp', riadky: R.map(r => [cislo(r.a) + ' × ' + cislo(r.b), cislo(r.kusov), cislo(r.bm, 1), cislo(m3(r), 2)]), sucet: R.length > 1 ? ['Spolu', cislo(spolu(r => r.kusov)), cislo(spolu(r => r.bm), 1), cislo(spolu(m3), 2)] : null};
}
export function tvaryTabulky(Z, V, t) {
  if (t.druh === 'skladby') return tvarySkladieb(Z, V); if (t.druh === 'rezny') return tvaryRezu(Z, V, t.pd);
  const {hlava, riadky, sucet, zar} = udaje(Z, t), h = V.pismo[0], vel = em(h), r = h * RIADOK, [w0, w1] = V.ciary, nazov = TABULKY.find(q => q[0] === t.druh)[1], vysNazvu = V.pismo[1] * 2;
  const vsetky = [[hlava, 600], ...(riadky.length ? riadky : [hlava.map((_, i) => i ? '' : '–')]).map(q => [q, 400]), ...(sucet ? [[sucet, 600]] : [])], S = hlava.map((_, i) => Math.max(...vsetky.map(([q, rez]) => q[i].ciara ? VZORKA : q[i].d ? h * ZNACKA : sirka(q[i], vel, rez))) + 2 * PO_STRANACH), s = S.reduce((a, b) => a + b, 0), T = [];
  T.push(text(nazov, [0, -V.pismo[1] * 1.2], em(V.pismo[1]), {rez: 600})); let y = -vysNazvu; const vrch = y, spodok = y - r * vsetky.length; T.push(cesta([obdlznik([0, spodok, s, vrch])], {zav: true, v: '#FFFFFF'}));
  vsetky.forEach(([q, rez], j) => { let x = 0; q.forEach((b, i) => { const p = zar[i] === 'p'; if (b.ciara) T.push(cesta([[[x + PO_STRANACH, y - r / 2], [x + S[i] - PO_STRANACH, y - r / 2]]], {w: V.ciary[2], ...ciaraTriedy(b.ciara, 'farba')})); else if (b.d) T.push(...tvaryZnacky(b.d, b.cislo, [x + S[i] / 2, y - r / 2], h * ZNACKA)); else if (b) T.push(text(b, [p ? x + S[i] - PO_STRANACH : x + PO_STRANACH, y - r / 2 - h / 2], vel, {rez, zar: p ? 'vpravo' : 'vlavo'})); x += S[i]; }); y -= r; if (j < vsetky.length - 1) T.push(cesta([[[0, y], [s, y]]], {w: j === 0 || (sucet && j === vsetky.length - 2) ? w1 : w0})); });
  let x = 0; const zvisle = S.slice(0, -1).map(v => (x += v, [[x, vrch], [x, spodok]])); T.push(cesta(zvisle, {w: w0}), cesta([obdlznik([0, spodok, s, vrch])], {zav: true, w: w1})); return {T, s, v: vysNazvu + r * vsetky.length};
}
