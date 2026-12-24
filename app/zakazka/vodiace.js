// Bod pri kurzore pri kreslení a ťahaní – rovnako na ploche aj na výkrese (23. 12. používateľ: „vo výkresovom priestore nefungujú tie pomocné veci, aby sa dalo rýchlo kresliť“): prichytenie, orto a uhol, Shift a Ctrl, vodiace čiary.
//   Vodiace čiary (21. 12. používateľ: „pomocné nerušivé vodiace čiary… pomôcka s kolmicami“): vodorovne a zvislo z posledného bodu, z ostatných bodov reťaze a z bodov, pri ktorých kurzor postál (cez ktoré len preletel, tie nie – inak by to isté miesto raz chytalo a raz nie). Kurzor blízko čiary sa na ňu prichytí, pri dvoch na ich priesečník; pri danom smere na priesečník s ním.
//   Pevný smer (orto, uhol, kolmica od hrany, úchop, ktorý ide len po svojej osi) platí vždy: bod leží presne na ňom a chytený bod vedľa určí len dĺžku (23. 12. používateľ: „orto nie vždy fungovali“ – prichytenie k bodu ho kedysi zrušilo).
//   Podržaný Shift alebo Ctrl = rovno v smere, kam ukazujem – vodorovne alebo zvislo, čo je bližšie. Rozdiel medzi nimi je, len keď je pod kurzorom iný bod: Shift ide vodorovne po jeho zvislicu, Ctrl zvislo po jeho úroveň (23. 12. používateľ: „nech funguje, len ak sa chcem naviazať na nejaký iný bod… a to všade“).
// Vlastník: tento súbor (čistý výpočet); zvonka DOSAH (px, na ktoré sa chytá bod), stopa() → {body, smery, chytene({p, druh, hrana} | null, teraz?), zabudni()} (posledné body a smery hrán, pri ktorých kurzor postál; volá sa pri každom pohybe), krokUhla(pomocky) → ° (0 = ľubovoľne), zamokKlaves(ev) → 'x' (Shift) | 'y' (Ctrl) | null, smerZamku(zamok, dx, dy) → 'x' (ide sa vodorovne) | 'y' (zvislo) | null, zamkni(zamok, a, kurzor, bod, pri(X) → je tesne pri a) → {os: 'x' (vodorovne) | 'y', p},
//   bodPriKurzore(C, {p, a, pomocky, stopa, zdroje, krok, kolmy, os, zamok, chytat, kolmoPrv, luc, obr, mx, my}) → {p, druh (značka) | null, vod: [[zdroj, bod]…], chytene, z?} (C = ciele z prichytenie.js, a = predošlý bod, zdroje = body reťaze, kolmoPrv = krov a nosník: kolmica má prednosť a smer je presný na milimeter, kolmy = pevný smer od hrany, os = pevný smer úchopu (oboma stranami, Shift ani orto ho nemenia), luc = lúč pod kurzorom v 3D, obr = bod → [x, y] px).
import {priesecnik, jednotkovy, vektorovy} from '../model/rovina.js';
import {chyt} from './prichytenie.js';
import {stredMedzi} from './stredMedzi.js';

export const DOSAH = 10;
const BLIZKO = 8, BODOV = 5, SMEROV = 3, POSTAL = 150, DALEKO = 60, STRMO = 0.5, NA_SMERE = 2, BODOVE = new Set(['koncove', 'stredy', 'stred', 'kvadrant', 'priesecnik']), RAD = Math.PI / 180;      // px k vodiacej čiare; koľko posledných bodov a smerov sa pamätá; ms, kým kurzor pri bode postál; px od kurzora po miesto, kde smer pretne čiaru pod ním; sin uhla medzi nimi (čiara skoro v tom istom smere by koniec držala na jednom mieste, hoci sa kurzor po nej hýbe); mm
const zhodne = (a, b) => a[0] === b[0] && a[1] === b[1], rovnobezne = (a, b) => Math.abs(a[0] * b[1] - a[1] * b[0]) < 1e-6 * Math.hypot(...a) * Math.hypot(...b);
export function stopa() {
  let pri = null;      // {ch, od}: čoho sa kurzor drží a odkedy
  const pridaj = ({p, druh, hrana}) => { if (BODOVE.has(druh) && !S.body.some(q => zhodne(q, p))) S.body = S.body.concat([p.slice()]).slice(-BODOV); if (hrana && !S.smery.some(e => rovnobezne(e, hrana))) S.smery = S.smery.concat([hrana]).slice(-SMEROV); }, toIste = (a, b) => a.hrana && b.hrana ? rovnobezne(a.hrana, b.hrana) : a.druh === b.druh && zhodne(a.p, b.p);
  const S = {body: [], smery: [], zabudni() { S.body = []; S.smery = []; pri = null; },
    chytene(ch, teraz = performance.now()) { if (pri && teraz - pri.od >= POSTAL) pridaj(pri.ch); if (!ch) pri = null; else if (!pri || !toIste(pri.ch, ch)) pri = {ch, od: teraz}; }};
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

export function bodPriKurzore(C, {p, a = null, pomocky: P, stopa: S, zdroje = [], krok = krokUhla(P), kolmy = null, os = null, zamok = null, chytat = P.prichytenie, kolmoPrv = false, luc = null, obr, mx, my}) {
  const naObraze = (A, B) => { const [x, y] = obr(A), [u, v] = obr(B); return Math.hypot(x - u, y - v); }, hladaj = (q, X, Y, smer = null, lenVSmere = false) => chytat ? chyt(C, {p: q, a, typy: P.typy, obr, mx: X, my: Y, px: DOSAH, luc: q === p ? luc : null, smer, ziskane: S.body, smery: S.smery, kolmoPrv, lenVSmere}) : null;
  const smer = a && (os || !zamok && (kolmy || (krok > 0 ? smerKroku(a, p, krok) : null))); if (smer) return poSmere(smer, kolmy && !os ? 'kolmo' : null);
  const ch0 = hladaj(p, mx, my), vodi = () => P.vodiace ? vodiaca(p, {a: zdroje[zdroje.length - 1] || null, smer: null, zdroje: S.body.concat(zdroje), kolmo: P.typy.kolmo, obr, mx, my}) : null;
  // čo je pri kurzore len vidno (stĺpik v stene), nenakriví kus, ktorý ide rovno: keď je kurzor bližšie k vodiacej čiare, platí ona; pomocné čiary od takých rohov nevznikajú
  const rovno = ch0 && ch0.len && a && !zamok ? vodi() : null, ch = rovno && (([x, y]) => Math.hypot(x - mx, y - my))(obr(rovno.p)) <= ch0.d ? null : ch0; S.chytene(ch && ch.len ? null : ch);
  if (a && zamok) return podlaZamku(ch && BODOVE.has(ch.druh) ? ch.p : null);
  if (ch) return {p: ch.p, druh: ch.druh, vod: ch.vod, chytene: true, z: ch.z};
  const w = rovno || vodi() || medzi(p);
  return w ? {p: w.p, druh: w.druh, vod: w.vod, chytene: false} : {p, druh: null, vod: [], chytene: false};

  // stred medzi dvoma prvkami, medzi ktorými je kurzor; dosah v mm podľa smeru, ktorý v pohľade nie je skrátený – v šikmom 3D by sa inak chytalo z veľkej diaľky a inak ako v pôdoryse
  function medzi(q, smer = null) { if (!chytat || !P.typy.stredy) return null; const mm = 100, [X, Y] = obr(q), px = Math.max(...[[1, 0], [0, 1], [0.7, 0.7], [0.7, -0.7]].map(e => { const [x, y] = obr([q[0] + e[0] * mm, q[1] + e[1] * mm]); return Math.hypot(x - X, y - Y); })), M = px > 0 ? stredMedzi(C.hrany, q, BLIZKO * mm / px, smer) : null; return M && {...M, druh: 'stredy'}; }

  // po pevnom smere: bod alebo čiara na ňom (pri priemete kurzora aj priamo pod kurzorom – v 3D je hrebeň inde ako pracovná rovina), inak úroveň bodu pod kurzorom, vodiaca čiara alebo voľne
  function poSmere(smer, znacka) {
    const na = X => { const t = (X[0] - a[0]) * smer[0] + (X[1] - a[1]) * smer[1]; return [a[0] + smer[0] * t, a[1] + smer[1] * t]; }, q = na(p), [X, Y] = obr(q), leziNa = r => Math.hypot(r.p[0] - na(r.p)[0], r.p[1] - na(r.p)[1]) <= NA_SMERE, daleko = r => { const [x, y] = obr(r.p, r.z); return Math.hypot(x - mx, y - my) > DALEKO || !!r.hrana && Math.abs(vektorovy(jednotkovy(r.hrana), smer)) < STRMO; };
    let ch = hladaj(q, X, Y, smer, true), bod = null; if (!ch) { const r = hladaj(p, mx, my, smer); if (r && leziNa(r) && !daleko(r)) ch = r; else if (r && BODOVE.has(r.druh)) bod = r; } S.chytene(ch || bod);
    if (ch) return {p: kolmoPrv ? na(ch.p) : ch.p, druh: ch.druh === 'hrany' && znacka || ch.druh, vod: ch.vod, chytene: true, z: ch.z};
    if (bod) { const B = na(bod.p); if (naObraze(B, a) >= DOSAH) return {p: B, druh: 'vodiace', vod: [[bod.p, B]], chytene: false}; }
    const g = (P.vodiace ? vodiaca(q, {a, smer, zdroje: S.body.concat(zdroje), kolmo: false, obr, mx: X, my: Y}) : null) || medzi(q, smer); return {p: g ? g.p : q, druh: znacka || (g ? g.druh : null), vod: g ? g.vod : [], chytene: false};
  }

  // Shift / Ctrl: naviazané na chytený bod, inak rovno v smere kurzora – tam sa zastaví na čiare alebo vodiacej čiare, ktorú pretne pri kurzore
  function podlaZamku(bod) {
    const {os, p: q} = zamkni(zamok, a, p, bod, X => naObraze(X, a) < DOSAH); if (bod) return {p: q, druh: 'vodiace', vod: [[bod, q]], chytene: false};
    const e = os === 'x' ? [1, 0] : [0, 1], [X, Y] = obr(q), h = chytat && P.typy.hrany ? chyt(C, {p: q, a, typy: {hrany: true}, obr, mx: X, my: Y, px: DOSAH, smer: e}) : null, naOsi = h && Math.abs(os === 'x' ? h.p[1] - a[1] : h.p[0] - a[0]) < 1e-6 && naObraze(h.p, q) < DOSAH; if (naOsi) return {p: h.p, druh: 'hrany', vod: [], chytene: false};
    const g = P.vodiace ? vodiaca(q, {a, smer: e, zdroje: S.body.concat(zdroje), kolmo: false, obr, mx: X, my: Y}) : null; return g ? {p: g.p, druh: g.druh, vod: g.vod, chytene: false} : {p: q, druh: null, vod: [], chytene: false};
  }
}
