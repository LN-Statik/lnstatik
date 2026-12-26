// Pohľad na liste: geometria roviny (zdroj.js) v mierke 1 : m ako tvary v mm papiera okolo bodu o (kde na papieri leží počiatok roviny) a operácie s pohľadom – mierka, posun, výrez, obsah pod výrezom.
//   Mierka je pevná: mení ju len zmenMierku; výrez ani posun ju nezmenia. Pri zmene mierky ostane na mieste stred výrezu a kresba viazaná na pohľad ide s ním (kóty mimo obrysu si držia odstup na papieri).
// Vlastník: tento súbor (čisté výpočty); zvonka naPapier(v, bod), zPapiera(v, bod), vyrezPohladu(G, v) → [x0, y0, x1, y1] (mm modelu), ramPohladu(G, v) → to isté na papieri, tvaryPohladu(Z, V, v) → {T (vnútri výrezu, okolo o), druhy, G, vlavo? (mm modelu: kde sa zľava začína nakreslený prvok – výrez má okolo neho voľný pás)} | {chyba}, tvaryNavrchu(G, V, v, výrez, {retaze, detaily}) → [tvary], orezava(v) (výrez sa oreže), vidno(kus, v, Set skrytých) (kus sa na pohľade kreslí),
//   zmenMierku(l, v, m, G), posunPohlad(v, d), posunObsah(v, d, G), zmenVyrez(v, c) (d = mm papiera, c = mm modelu), najblizsiaMierka(potrebná) → mierka zo zoznamu.
import {pomocneKot, sCislami, vyrovnaj} from '../koty.js';
import {RAD_CISEL} from '../kresbaTvary.js';
import {osKoty} from '../kresbaTvary.js';
import {textyPrvku} from '../znackyPrvkov.js';
import {rozmiestniZnacky} from '../miestaZnaciek.js';
import {prekazkyKresby} from '../miestoPopisu.js';
import {skalar} from '../rovina.js';
import {em, sirka} from './pismo.js';
import {cesta, zmensi, spoj, kruznica, obdlznik, miestoVKuse} from './tvary.js';
import {vzhladKusu} from './styl.js';
import {tvaryKresby, textNaPapieri, zModelu} from './kresbaListu.js';
import {maSpoje, znackySpojov, tvarySpojov} from './spoje.js';
import {popiskyCiar} from './popiskyCiar.js';
import {MIERKY, PREDVOLENE} from './udaje.js';

const r2 = v => Math.round(v * 1000) / 1000, OKOLO_STIEN = 4;      // mm na papieri: značky obvodových stien sú zvonka, patria do pohľadu
export const naPapier = (v, [x, y]) => [v.o[0] + x / v.m, v.o[1] + y / v.m], zPapiera = (v, [x, y]) => [(x - v.o[0]) * v.m, (y - v.o[1]) * v.m];
export const vidno = (k, v, skry) => !skry.has(k.druh) && !(k.znacka && skry.has(k.znacka.druh)) && !(k.patri && skry.has(k.patri)) && (!k.nad || !!v.nad);      // značka zmizne aj s prvkom, ktorému patrí
export function vyrezPohladu(G, v) {
  if (v.c) return v.c; if (G.vyrez) return G.vyrez; const skry = new Set(v.skry), K = G.kusy.filter(k => vidno(k, v, skry)), o = K.reduce((o, k) => k.o ? spoj(o, k.o) : o, null) || [0, 0, 1000, 1000];
  const e = K.some(k => k.znacka && k.znacka.p.typ === 'stena') ? OKOLO_STIEN * v.m : 0; return [o[0] - e, o[1] - e, o[2] + e, o[3] + e];
}
export const ramPohladu = (G, v) => { const c = vyrezPohladu(G, v); return [...naPapier(v, [c[0], c[1]]), ...naPapier(v, [c[2], c[3]])]; };
export const najblizsiaMierka = m => MIERKY.find(x => x >= m - 1e-6) || Math.ceil(m / 500) * 500;

// kóty prvku (reťaze hore, dole a celková dĺžka) – to isté, čo ukazuje rez; pri doskách styky a výšky radov, pri drevenej stene osi, medzery a otvory (G.retaze: hore a dole po radoch od prvku von)
function kotyUzlov(G, V, m, retaze, c) {
  const {x} = G, R = G.retaze, [S0, S1] = R ? R.S : x.tvar.S, [hore, dole] = (R ? [R.hore, R.dole] : retaze(x).map(q => [q])).map(L => L.filter(q => q.length)), vl = R ? [R.S[0], R.V[0], R.S[1], R.V[1]] : G.kusy.filter(k => k.vlastne).reduce((o, k) => spoj(o, k.o), null), roz = PREDVOLENE.rozKot * m, vp = em(V.pismo[0]) * m, spodok = Math.min(vl[1], c[1]);
  // rad na čiare 0 → posunutý na svoje miesto; čísla, ktoré sa medzi čiarky nezmestia, idú vyššie, preto ďalší rad môže byť ďalej než roz
  const rad = (U, a, b, zvislo) => sCislami([a, ...[...new Set(U.map(Math.round))].sort((p, q) => p - q).filter(s => s > a + 1 && s < b - 1), b].map((s, i, A) => i ? {id: i, typ: 'kota', smer: zvislo ? 'v' : 'h', vp, body: [A[i - 1], s, s].map(t => zvislo ? [0, t] : [t, 0])} : null).filter(Boolean), sirka), vyska = L => vp * (0.75 + RAD_CISEL * Math.max(0, ...L.map(p => p.hore || 0)) + 1), krok = L => Math.max(roz, vyska(L)), na = (L, d) => L.map(p => ({...p, body: (R || p.smer === 'v' ? V => V : G.zr)(p.body.map(q => p.smer === 'v' ? [d, q[1]] : [q[0], d]))}));
  const out = []; let z = vl[3] + roz; for (const U of hore) { const L = rad(U, S0, S1); out.push(...na(L, z)); z += krok(L); } z = spodok; for (const U of [...dole, []]) { const L = rad(U, S0, S1); z -= krok(L); out.push(...na(L, z)); }
  if (R) { z = vl[0] - roz; for (const U of [...(R.bok.length ? [R.bok] : []), []]) { const L = rad(U, vl[1], vl[3], true); out.push(...na(L, z)); z -= krok(L); } } return out;
}
// značka detailu na pôvodnom pohľade: obrys výrezu detailu a jeho písmeno; d = {p: písmeno, c: výrez, kruh}
function znackyDetailov(D, m, V) {
  const vp = em(V.pismo[1]) * m; return D.flatMap(({p, c, kruh}) => { const sx = (c[0] + c[2]) / 2, sy = (c[1] + c[3]) / 2, r = (c[2] - c[0]) / 2; return [cesta([kruh ? kruznica([sx, sy], r) : obdlznik(c)], {zav: true, w: V.ciary[1]}), ...textNaPapieri({t: p, p: kruh ? [sx + r * 0.75 + 0.8 * m, sy + r * 0.75 + 0.4 * m] : [c[2] + 0.8 * m, c[3] - vp * 0.7], vp, zar: 'vlavo'}, m, {rez: 600})]; }); }
// tvary vnútri výrezu; závisia od modelu, mierky a vzhľadu, nie od výrezu ani miesta na liste – pri ťahaní sa nič neprepočítava
const DPI = 300, NAJ_PX = 4096, HRANA_PX = 3;      // čiara na kraji modelu je na obrázku celá, nie prerezaná napoly
export function tvaryPohladu(Z, V, v) {
  const G = Z.geometria(v); if (G.chyba) return {chyba: G.chyba}; const m = v.m, styl = v.styl === 'farba' ? 'farba' : 'cb', skry = new Set(v.skry), T = [], druhy = G.druhy || new Set(G.kusy.filter(k => !k.nad || v.nad).map(k => k.druh));
  if (v.druh === '3d') { const bod = m * 25.4 / DPI, g = G.vyrez.map((q, i) => q + (i < 2 ? -1 : 1) * HRANA_PX * bod), cely = Math.max(g[2] - g[0], g[3] - g[1]) / bod <= NAJ_PX - 2, c = (cely || !v.c ? g : v.c.map((q, i) => i < 2 ? Math.max(q, g[i]) : Math.min(q, g[i]))).map((q, i) => cely ? (i < 2 ? Math.floor : Math.ceil)(q / bod) * bod : q);      // body obrázka vždy v tej istej mriežke – čo sa nemení, je bod po bode rovnaké
    return {T: c[2] > c[0] && c[3] > c[1] ? [{obraz: JSON.stringify({smer: v.smer, skry: [...skry].sort(), styl, pd: v.pd || null, c, m}), m, p: [c[0] / m, c[1] / m], s: (c[2] - c[0]) / m, v: (c[3] - c[1]) / m}] : [], druhy, G}; }
  const vp = em(V.pismo[0]) * m, K = G.kusy.filter(k => vidno(k, v, skry)), koty = sCislami(K.filter(k => k.kresba && k.kresba.typ === 'kota').map(k => zModelu(k.kresba, m, V, styl === 'cb')[0]), sirka), hore = new Map(koty.map(q => [q.id, q.hore])), slabe = koty.length ? pomocneKot(koty) : new Map();
  const suSpoje = v.druh === 'podorys' && maSpoje(Z, v.pd), spoje = suSpoje && !skry.has('spoj') ? znackySpojov(Z, v) : undefined; if (suSpoje) druhy.add('spoj');
  // značky prvkov: pod žiadnou nesmie ležať cudzie drevo, iná značka, spoj ani kóta (miestaZnaciek.js)
  const miesto = {vp, od: 0.8 * m, okraj: 1.2 * m, spoje}, Zn = K.filter(k => k.znacka).flatMap(k => textyPrvku(k.znacka, G.krov, miesto).map(q => ({k, x: k.znacka, q}))), kde = new Map(); if (Zn.length) rozmiestniZnacky(Zn, {...miesto, krov: G.krov.filter(x => !skry.has(x.druh)), sirka: (t, h) => sirka(t, h / m, 600) * m, texty: prekazkyKresby(K.filter(k => k.kresba).map(k => zModelu(k.kresba, m, V, true)[0]), (t, h) => sirka(t, h / m) * m)}).forEach((q, i) => { const {k} = Zn[i]; kde.set(k, [...(kde.get(k) || []), q]); });
  for (const k of K) {
    if (k.znacka) for (const z of kde.get(k) || []) T.push(...textNaPapieri(z, m, {rez: 600}));
    else if (k.popisok) continue;      // naraz na konci, keď sú na mieste ostatné texty
    else if (k.kresba) { const [q, s] = zModelu(k.kresba, m, V, styl === 'cb'); T.push(...tvaryKresby(hore.get(q.id) ? {...q, hore: hore.get(q.id)} : q, m, {...s, pomocne: slabe.get(q.id)})); }
    else if (k.napis) T.push(...napisKusa(k.napis, m, vp));
    else { const [prvy, ...dalsie] = vzhladKusu(k, m, styl, V.ciary); T.push(...(v.srafy && k.srafa ? sosrafou(k, m, V, styl, prvy) : [prvy]), ...dalsie); } }
  if (spoje) T.push(...tvarySpojov(v, spoje, styl)); for (const z of popiskyCiar(K, T, m, vp, spoje)) T.push(...textNaPapieri(z, m, {rez: 600}));
  const telesa = K.filter(k => k.o && !k.kresba), vlastne = telesa.filter(k => k.vlastne); return {T: zmensi(T, m), druhy, G, vlavo: telesa.length ? Math.min(...(vlastne.length ? vlastne : telesa).map(k => k.o[0])) : null};
}
// rezaná hmota so šrafou materiálu: výplň, šrafa, obrys navrchu
function sosrafou(k, m, V, styl, prvy) {
  const S = k.vypln.flatMap(B => { const [q, s] = zModelu({typ: 'srafa', body: B, vzor: k.srafa, roz: 100, uhol: 0, hrubka: null, farba: '#E6E8EB', ciara: 'plna'}, m, V, styl === 'cb'); return tvaryKresby(q, m, {...s, w: V.ciary[0]}); }); return [prvy, ...S, ...(prvy.w ? [{...prvy, v: null}] : [])];
}
// nápis do plochy kusa: hlavný riadok (číslo dosky, názov otvoru) a pod ním ďalšie – vodorovne, užšie po viacerých riadkoch, alebo zvislo, kde sa zmestí; na malom kuse len hlavný
const RIADOK_NAPISU = 1.4;      // rozostup riadkov (násobok písma)
function napisKusa({t, pod, casti, uzsie = null}, m, vp) {      // uzsie = čoraz užšie rozloženia do riadkov
  const varianty = [pod ? [t, pod] : [t], ...(uzsie || [])]; for (const [R, u] of [0, Math.PI / 2].flatMap(u => varianty.map(R => [R, u]))) { const s = Math.max(...R.map((q, i) => sirka(q, vp / m, i ? 400 : 600))) * m + (uzsie ? 2 * vp : m), v = (RIADOK_NAPISU * R.length - 0.1) * vp, P = miestoVKuse(casti, u ? v : s, u ? s : v); if (!P) continue;
    const bod = d => u ? [P[0] + vp * 0.36 - d, P[1]] : [P[0], P[1] - vp * 0.36 + d]; return R.flatMap((q, i) => textNaPapieri({t: q, p: bod(vp * RIADOK_NAPISU * ((R.length - 1) / 2 - i)), vp, u}, m, i ? {} : {rez: 600})); }
  const P = miestoVKuse(casti, sirka(t, vp / m, 600) * m, vp); return P ? textNaPapieri({t, p: [P[0], P[1] - vp * 0.36], vp}, m, {rez: 600}) : [];
}
// tvary navrchu (nad výrezom): kóty uzlov, značky detailov, rámik výrezu
export function tvaryNavrchu(G, V, v, c, {retaze = null, detaily = []} = {}) {
  const m = v.m, N = []; if (v.koty && (G.retaze || G.x && retaze)) for (const q of kotyUzlov(G, V, m, retaze, c)) N.push(...tvaryKresby(q, m, {w: V.ciary[0], f: '#000000', tenka: V.ciary[0], pomocne: []}));
  N.push(...znackyDetailov(detaily, m, V)); if (v.rm || v.det) N.push(cesta([v.kruh ? kruznica([(c[0] + c[2]) / 2, (c[1] + c[3]) / 2], (c[2] - c[0]) / 2) : obdlznik(c)], {zav: true, w: V.ciary[v.det ? 1 : 0]})); return zmensi(N, m);
}
export const orezava = v => !!v.c || v.druh === 'prvok';

// ── operácie s pohľadom (menia pohľad na mieste)
export const posunPohlad = (v, [dx, dy]) => { v.o = [r2(v.o[0] + dx), r2(v.o[1] + dy)]; };
export const zmenVyrez = (v, c) => { v.c = c && c.map(Math.round); };
// obsah sa posunie pod výrezom, rám výrezu na papieri ostane
export function posunObsah(v, [dx, dy], G) { const c = vyrezPohladu(G, v), x = Math.round(dx * v.m), y = Math.round(dy * v.m); v.c = [c[0] - x, c[1] - y, c[2] - x, c[3] - y].map(Math.round); posunPohlad(v, [x / v.m, y / v.m]); }
export function zmenMierku(l, v, m, G) {
  const c = G.chyba ? v.c || [0, 0, 0, 0] : vyrezPohladu(G, v), k = m / v.m, s = [(c[0] + c[2]) / 2, (c[1] + c[3]) / 2], P = naPapier(v, s), rohy = obdlznik(c); v.m = m; v.o = [r2(P[0] - s[0] / m), r2(P[1] - s[1] / m)];
  for (const p of l.prvky) { if (p.pd !== v.id || !p.body) continue;
    if (p.typ === 'kota') { const {n, c: ur} = osKoty(p), R = rohy.map(q => skalar(q, n)), lo = Math.min(...R), hi = Math.max(...R), nova = ur > hi ? hi + (ur - hi) * k : ur < lo ? lo - (lo - ur) * k : ur; p.body[2] = [n[0] * nova, n[1] * nova]; vyrovnaj(p); }
    else if (p.typ === 'popis') p.body[1] = p.body[1].map((q, i) => Math.round(p.body[0][i] + (q - p.body[0][i]) * k)); }
}
