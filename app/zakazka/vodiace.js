// Bod pri kurzore pri kreslení a ťahaní – rovnako na ploche aj na výkrese (23. 12. používateľ: „vo výkresovom priestore nefungujú tie pomocné veci, aby sa dalo rýchlo kresliť“): prichytenie, orto a uhol, Shift a Ctrl, vodiace čiary.
//   Vodiace čiary (21. 12. používateľ: „pomocné nerušivé vodiace čiary… pomôcka s kolmicami“): vodorovne a zvislo z posledného bodu, z ostatných bodov reťaze a z bodov, ktorých sa kurzor chytil. Kurzor blízko čiary sa na ňu prichytí, pri dvoch na ich priesečník; pri danom smere na priesečník s ním.
//   Podržaný Shift alebo Ctrl = rovno v smere, kam ukazujem – vodorovne alebo zvislo, čo je bližšie. Rozdiel medzi nimi je, len keď je pod kurzorom iný bod: Shift ide vodorovne po jeho zvislicu, Ctrl zvislo po jeho úroveň (23. 12. používateľ: „nech funguje, len ak sa chcem naviazať na nejaký iný bod… a to všade“).
// Vlastník: tento súbor (čistý výpočet); zvonka DOSAH (px, na ktoré sa chytá bod), stopa() → {body, smery, chytene({p, druh, hrana}), zabudni()} (posledné chytené body a smery hrán), krokUhla(pomocky) → ° (0 = ľubovoľne), zamokKlaves(ev) → 'x' (Shift) | 'y' (Ctrl) | null, smerZamku(zamok, dx, dy) → 'x' (ide sa vodorovne) | 'y' (zvislo) | null, zamkni(zamok, a, kurzor, bod, pri(X) → je tesne pri a) → {os: 'x' (vodorovne) | 'y', p},
//   bodPriKurzore(C, {p, a, pomocky, stopa, zdroje, krok, kolmy, zamok, chytat, kolmoPrv, obr, mx, my}) → {p, druh (značka) | null, vod: [[zdroj, bod]…], chytene, z?} (C = ciele z prichytenie.js, a = predošlý bod, zdroje = body reťaze, kolmy = pevný smer od hrany, obr = bod → [x, y] px).
import {priesecnik} from '../model/rovina.js';
import {chyt} from './prichytenie.js';

export const DOSAH = 10;
const BLIZKO = 8, BODOV = 5, SMEROV = 3, BODOVE = new Set(['koncove', 'stredy', 'stred', 'kvadrant', 'priesecnik']), RAD = Math.PI / 180;      // px k vodiacej čiare; koľko posledných chytených bodov a smerov sa pamätá
const zhodne = (a, b) => a[0] === b[0] && a[1] === b[1], rovnobezne = (a, b) => Math.abs(a[0] * b[1] - a[1] * b[0]) < 1e-6 * Math.hypot(...a) * Math.hypot(...b);
export function stopa() {
  const S = {body: [], smery: [], zabudni() { S.body = []; S.smery = []; },
    chytene({p, druh, hrana}) { if (BODOVE.has(druh) && !S.body.some(q => zhodne(q, p))) S.body = S.body.concat([p.slice()]).slice(-BODOV); if (hrana && !S.smery.some(e => rovnobezne(e, hrana))) S.smery = S.smery.concat([hrana]).slice(-SMEROV); }};
  return S;
}
export const krokUhla = P => P.orto ? 90 : P.uhol ? P.krok : 0;
function smerKroku(a, p, krok) { const u = Math.round(Math.atan2(p[1] - a[1], p[0] - a[0]) / (krok * RAD)) * krok * RAD, c = Math.cos(u), s = Math.sin(u); return [Math.abs(c) < 1e-12 ? 0 : c, Math.abs(s) < 1e-12 ? 0 : s]; }

export const zamokKlaves = ev => ev.shiftKey ? 'x' : ev.ctrlKey ? 'y' : null, smerZamku = (zamok, dx, dy) => !zamok ? null : Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
// keby po naviazaní na bod nič neostalo (bod leží v tom istom smere), platí druhý smer
export function zamkni(zamok, a, kurzor, bod, pri) {
  const na = (os, q) => os === 'x' ? [q[0], a[1]] : [a[0], q[1]], os = bod ? pri(na(zamok, bod)) ? zamok === 'x' ? 'y' : 'x' : zamok : smerZamku(zamok, kurzor[0] - a[0], kurzor[1] - a[1]);
  return {os, p: na(os, bod || kurzor)};
}

function vodiaca(p, {a, smer, zdroje, kolmo, obr, mx, my}) {
  const px = X => { const [x, y] = obr(X); return Math.hypot(x - mx, y - my); }, Z = zdroje.filter(q => !(smer && a && zhodne(q, a)));
  if (a && !smer && kolmo) {      // päta kolmice z posledného bodu na vodiacu čiaru
    let K = null; for (const q of Z) for (const X of [[a[0], q[1]], [q[0], a[1]]]) { if (Math.hypot(X[0] - a[0], X[1] - a[1]) < 1) continue; const d = px(X); if (d < DOSAH && (!K || d < K.d)) K = {q, X, d}; }
    if (K) return {p: K.X, vod: [[K.q, K.X]], druh: 'kolmo'};
  }
  const naj = {x: null, y: null}; for (const q of Z) for (const os of ['x', 'y']) {      // 'x' = zvislá čiara x = q.x, 'y' = vodorovná y = q.y
    const X = smer ? priesecnik(a, smer, q, os === 'x' ? [0, 1] : [1, 0]) : os === 'x' ? [q[0], p[1]] : [p[0], q[1]]; if (!X) continue; const d = px(X); if (d < BLIZKO && (!naj[os] || d < naj[os].d)) naj[os] = {q, d, X}; }
  if (naj.x && naj.y && !smer) { const X = [naj.x.q[0], naj.y.q[1]]; return {p: X, vod: [[naj.x.q, X], [naj.y.q, X]], druh: 'vodiace'}; }
  const b = [naj.x, naj.y].filter(Boolean).sort((m, n) => m.d - n.d)[0]; return b ? {p: b.X, vod: [[b.q, b.X]], druh: 'vodiace'} : null;
}

export function bodPriKurzore(C, {p, a = null, pomocky: P, stopa: S, zdroje = [], krok = krokUhla(P), kolmy = null, zamok = null, chytat = P.prichytenie, kolmoPrv = false, obr, mx, my}) {
  const smer = kolmy || (a && krok > 0 ? smerKroku(a, p, krok) : null), ch = chytat ? chyt(C, {p, a, typy: P.typy, obr, mx, my, px: DOSAH, smer, ziskane: S.body, smery: S.smery, kolmoPrv, lenVSmere: !!kolmy}) : null; if (ch) S.chytene(ch);
  if (a && zamok) return podlaZamku(ch && BODOVE.has(ch.druh) ? ch.p : null);
  if (ch) return {p: ch.p, druh: ch.druh, vod: ch.vod, chytene: true, z: ch.z};
  if (smer) { const L = Math.hypot(p[0] - a[0], p[1] - a[1]); p = [a[0] + smer[0] * L, a[1] + smer[1] * L]; }
  const w = P.vodiace ? vodiaca(p, {a: smer ? a : zdroje[zdroje.length - 1] || null, smer, zdroje: S.body.concat(zdroje), kolmo: P.typy.kolmo, obr, mx, my}) : null, druh = kolmy ? 'kolmo' : null;
  return w ? {p: w.p, druh: druh || w.druh, vod: w.vod, chytene: false} : {p, druh, vod: [], chytene: false};

  // Shift / Ctrl: naviazané na chytený bod, inak rovno v smere kurzora – tam sa zastaví na čiare alebo vodiacej čiare, ktorú pretne pri kurzore
  function podlaZamku(bod) {
    const px = (A, B) => { const [x, y] = obr(A), [u, v] = obr(B); return Math.hypot(x - u, y - v); }, {os, p: q} = zamkni(zamok, a, p, bod, X => px(X, a) < DOSAH); if (bod) return {p: q, druh: 'vodiace', vod: [[bod, q]], chytene: false};
    const e = os === 'x' ? [1, 0] : [0, 1], [X, Y] = obr(q), h = chytat && P.typy.hrany ? chyt(C, {p: q, a, typy: {hrany: true}, obr, mx: X, my: Y, px: DOSAH, smer: e}) : null, naOsi = h && Math.abs(os === 'x' ? h.p[1] - a[1] : h.p[0] - a[0]) < 1e-6 && px(h.p, q) < DOSAH; if (naOsi) return {p: h.p, druh: 'hrany', vod: [], chytene: false};
    const g = P.vodiace ? vodiaca(q, {a, smer: e, zdroje: S.body.concat(zdroje), kolmo: false, obr, mx: X, my: Y}) : null; return g ? {p: g.p, druh: g.druh, vod: g.vod, chytene: false} : {p: q, druh: null, vod: [], chytene: false};
  }
}
