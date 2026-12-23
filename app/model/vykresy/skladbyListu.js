// Skladby konštrukcií na liste: rez vrstvami so šrafami, názov s hrúbkou a zoznam vrstiev v poradí zvonka dnu alebo zhora nadol. Ukážu sa skladby použité v modeli; keď žiadna nie je, všetky z projektu.
// Vlastník: tento súbor (čistý výpočet); zvonka tvarySkladieb(Z, V) → {T: [tvary] (ľavý horný roh = 0, 0; nadol záporne), s, v} (mm papiera).
import {tvarSkladby} from '../tvarSkladby.js';
import {sJadrom, hrubka, popisVrstvy} from '../skladba.js';
import {pouzitie} from '../skladbyProjektu.js';
import {em, sirka} from './pismo.js';
import {cesta, text} from './tvary.js';

const OBR = [52, 36], MEDZERA = 5, RIADOK = 1.75, CISLO = 4.5, V_STLPCI = 3;      // mm: veľkosť rezu, medzera a miesto na číslo vrstvy; výška riadku = násobok písma; najviac skladieb pod sebou
const cislo = v => Math.round(v).toLocaleString('sk-SK');

export function tvarySkladieb(Z, V) {
  const vsetky = (Z.m.zadanie || {}).skladby || [], P = vsetky.map(s => [s, pouzitie(Z.m, s.id)]), L = P.some(q => q[1].length) ? P.filter(q => q[1].length) : P, h = V.pismo[0], vel = em(h), velN = em(V.pismo[1]), r = h * RIADOK, [w0, w1] = V.ciary, T = []; if (!L.length) return {T: [text('–', [0, -h], vel)], s: 10, v: h * 2};
  const B = L.map(([s, U]) => { const J = (U[0] || {}).jadro || null, R = sJadrom(s, J), nazov = (s.n || s.id.toUpperCase()) + ' – ' + cislo(hrubka(s, J)) + ' mm', riadky = R.map(v => popisVrstvy(v, s.d)); return {s, R, nazov, riadky, sir: OBR[0] + MEDZERA + Math.max(sirka(nazov, velN, 600) - OBR[0] - MEDZERA, CISLO + Math.max(...riadky.map(t => sirka(t, vel)))), vys: V.pismo[1] * 1.9 + Math.max(OBR[1], riadky.length * r)}; });
  let x = 0, y = 0, sir = 0, dno = 0; B.forEach((b, i) => { if (i && i % V_STLPCI === 0) { x += sir + MEDZERA * 2; y = 0; sir = 0; } blok(b, x, y); y -= b.vys + MEDZERA; sir = Math.max(sir, b.sir); dno = Math.min(dno, y + MEDZERA); }); return {T, s: x + sir, v: -dno};

  function blok({s, R, nazov, riadky}, x0, y0) {
    T.push(text(nazov, [x0, y0 - V.pismo[1] * 1.1], velN, {rez: 600})); const vrch = y0 - V.pismo[1] * 1.9, na = Q => Q.map(C => C.map(([a, b]) => [x0 + a, vrch - OBR[1] + b])), O = tvarSkladby(R, {druh: s.d || 'stena', s: OBR[0], v: OBR[1], roz: 3, najmenej: 1.1});
    for (const q of O) { const ciary = [...q.srafy, ...q.vlakna], hrube = q.ciary; if (ciary.length) T.push(cesta(na(ciary), {w: w0 * 0.75})); if (hrube.length) T.push(cesta(na(hrube), {w: w1})); if (q.plochy.length) T.push(cesta(na(q.plochy), {zav: true, v: '#000000'})); if (q.drevo.length) T.push(cesta(na(q.drevo), {zav: true, w: w1})); T.push(cesta(na([q.B]), {zav: true, w: w1})); }
    riadky.forEach((t, i) => { const y = vrch - r * i - h * 1.2; T.push(text(i + 1, [x0 + OBR[0] + MEDZERA, y], vel), text(t, [x0 + OBR[0] + MEDZERA + CISLO, y], vel)); });
  }
}
