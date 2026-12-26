// Údaje výkresov v projekte (model.vykresy) – listy a čo na nich je. Mení ich len obrazovka výkresov cez stav.zmen; pri otvorení súboru ich overí doplnModel.
//   vykresy {v: verzia údajov, ciary: [tenká, stredná, hrubá] (mm), pismo: [popisy, názvy] (výška mm), polia: {spoločné polia pečiatky zapísané ručne}, logo: null (logo appky) | false (bez loga) | 'data:image/png…', listy: [list]}
//   list    {id: 'l1', oz (označenie, napr. ST01; '' = bez), n (názov výkresu), f: 'A3' | 'vlastny', s, v (šírka, výška mm), ram, okraj: [vľavo, ostatné] (mm), pec: 'plna' | 'mala' | null, nadpis (názov veľkým hore), polia: {polia pečiatky len tohto listu}, prvky: […]} – súradnice v mm od ľavého dolného rohu
//   pohľad  {id: 'v1', typ: 'pohlad', druh: 'podorys' (pd, rez: mm nad podlahou (záporné = základy) | null = zhora, srafy? = šrafy materiálov) | 'prvok' (prvok: id) | '3d' (smer: [azimut, náklon] °), o: [x, y] (kde na papieri leží počiatok roviny pohľadu), m (mierka 1 : m), c: [x0, y0, x1, y1] (výrez v rovine pohľadu, mm modelu) | null = celý obsah,
//            kruh? (okrúhly výrez), skry: [skryté druhy], styl: 'cb' | 'farba', n: null (názov sám) | text | false (bez názvu), kn? (kam používateľ posunul názov – nazov.js), rm? (rámik výrezu), nad? (aj obrysy nad rezom), koty? (kóty uzlov pri prvku), dosky? (rozloženie dosiek na strane prvku – plocha.strana v dosky.js), det?: {z: id pôvodného pohľadu, p: písmeno, l?: id jeho listu, keď je detail na inom}, posl?: [x0, y0, x1, y1] (kde na papieri naposledy bol – keď jeho prvok z modelu zmizne)}
//   kresba  prvok ako v modeli (model/kresba.js – kota, text, popis, ciara, kruh, srafa, vyska…), pd = pohľad, na ktorý je viazaná (body v mm jeho roviny) alebo null = papier (body v stotinách mm); vp, roz a mierka typu čiary sú v mm na papieri; hrubka a vp null = podľa výkresu; kl = [kľúč bodu v modeli…] (body.js)
//   tabuľka {id: 'b1', typ: 'tabulka', druh: 'rezivo' | 'prvky' | 'spoje' | 'kovanie' | 'dosky' | 'rezny' | 'skladby' | 'murivo' | 'stuzenie', pd: podlažie | null = všetky, x, y (ľavý horný roh)}
// Vlastník: tento súbor; zvonka FORMATY, MIERKY, CIARY, PREDVOLENE, POLIA, novyVykres(), novyList(V, vzor?), kopiaListu(V, l), rozmer(format, naSirku), menoListu(l) → „ST01 - Názov“, zmenFormat(l, s, v, f), platneVykresy(v), JEDNOTKA (stotiny mm papiera), noveId.
import {platnaKresba, jeKresba, STYL} from '../kresba.js';
import {noveCislo} from '../druhy.js';

export const FORMATY = {A4: [210, 297], A3: [297, 420], A2: [420, 594], A1: [594, 841], A0: [841, 1189]};      // STN EN ISO 5457
export const MIERKY = [1, 2, 5, 10, 15, 20, 25, 30, 40, 50, 75, 100, 150, 200, 250, 500, 1000];      // STN EN ISO 5455 + v stavbe bežné 15, 25, 30, 40, 75, 150, 250
export const CIARY = [['jemne', 'Jemné', [0.13, 0.25, 0.5]], ['stredne', 'Stredné', [0.18, 0.35, 0.7]], ['hrube', 'Hrubé', [0.25, 0.5, 1]]];      // skupiny čiar STN EN ISO 128 (pomer 1 : 2 : 4)
export const PREDVOLENE = {ciary: CIARY[0][2], pismo: [2.5, 3.5], format: 'A3', okraj: [5, 5], rozKot: 8, srafa: 3, vzor: 0.25};      // mm; okraj 5 dookola (23. 12. používateľ: „na Slovensku je štandard 5 mm okraj dookola“), písmo STN EN ISO 3098, rozstup kót a šráf na papieri, mierka vzoru čiar (dĺžky vzoru = násobky hrúbky čiary)
export const JEDNOTKA = 100;      // kresba na papieri sa počíta v stotinách mm – výpočty kresby a kót rátajú s celými číslami
// polia pečiatky (STN EN ISO 7200): kľúč, popis, spoločné pre všetky listy
export const POLIA = [['projekt', 'Projekt', true], ['cislo', 'Číslo', true], ['klient', 'Klient', true], ['miesto', 'Miesto', true], ['projektant', 'Projektant', true], ['kontroloval', 'Kontroloval', true], ['stupen', 'Stupeň', true], ['vykres', 'Výkres', false], ['mierka', 'Mierka', false], ['datum', 'Dátum', false], ['revizia', 'Revízia', false]];
export {noveCislo as noveId};

export const rozmer = (f, naSirku) => { const [a, b] = FORMATY[f]; return naSirku ? [b, a] : [a, b]; };
const VERZIA = 2, OKRAJ_V1 = '20,10';      // listy z verzie 1 mali predvolený okraj 20 a 10 mm – prejdú na terajší
export const novyVykres = () => ({v: VERZIA, ciary: PREDVOLENE.ciary.slice(), pismo: PREDVOLENE.pismo.slice(), polia: {}, logo: null, listy: []});
// označenie výkresu ide pred jeho názov všade, kde sa píše (pečiatka, názov hore, súbor PDF, zoznam) – 23. 12. používateľ: „výkresom zvyknem dávať označenia, napr. ST01… nech to dá ako predponu pred názov“
export const NAJ_OZNACENIE = 12, menoListu = l => l.oz ? l.oz + ' - ' + l.n : l.n;
// ďalší list pokračuje v číslovaní: ST01 → ST02 (najbližšie voľné); bez čísla na konci ostane prázdne
function dalsieOznacenie(V, oz) {
  const m = /^(.*?)(\d+)$/.exec(oz || ''); if (!m) return ''; const je = new Set(V.listy.map(l => l.oz)); for (let n = +m[2] + 1; ; n++) { const t = m[1] + String(n).padStart(m[2].length, '0'); if (!je.has(t)) return t.slice(0, NAJ_OZNACENIE); }
}
// nový list prevezme formát, rám a pečiatku z posledného (alebo zadaného) listu
export function novyList(V, vzor = V.listy[V.listy.length - 1]) {
  const [s, v] = rozmer(PREDVOLENE.format, true), z = vzor || {f: PREDVOLENE.format, s, v, ram: true, okraj: PREDVOLENE.okraj, pec: 'plna', nadpis: false}, id = noveCislo(V.listy, 'l');
  return {id, oz: dalsieOznacenie(V, z.oz), n: 'Výkres ' + id.slice(1), f: z.f, s: z.s, v: z.v, ram: z.ram, okraj: z.okraj.slice(), pec: z.pec, nadpis: z.nadpis, polia: {}, prvky: []};
}
export const kopiaListu = (V, l) => ({...JSON.parse(JSON.stringify(l)), id: noveCislo(V.listy, 'l'), oz: dalsieOznacenie(V, l.oz), n: (l.n + ' – kópia').slice(0, 80)});
// zmena formátu: rozloženie ostane rovnomerné – stredy vecí sa posunú pomerne k novej veľkosti, mierky sa nemenia (kresba na papieri ide so stredom listu, viazaná s pohľadom)
export function zmenFormat(l, s, v, f, stredy) {
  const kx = s / l.s, ky = v / l.v, pos = ([x, y]) => [x * (kx - 1), y * (ky - 1)], r = q => Math.round(q * 100) / 100;
  for (const p of l.prvky) { if (p.typ === 'pohlad') { const [dx, dy] = pos(stredy.get(p.id) || p.o); p.o = [r(p.o[0] + dx), r(p.o[1] + dy)]; } else if (p.typ === 'tabulka') { const [dx, dy] = pos(stredy.get(p.id) || [p.x, p.y]); p.x = r(p.x + dx); p.y = r(p.y + dy); }
    else if (!p.pd) { const [dx, dy] = pos((stredy.get(p.id) || [l.s / 2, l.v / 2])).map(d => d * JEDNOTKA), g = ([x, y]) => [Math.round(x + dx), Math.round(y + dy)]; if (p.s) p.s = g(p.s); if (p.body) p.body = p.body.map(g); if (p.diery) p.diery = p.diery.map(B => B.map(g)); } }
  Object.assign(l, {s, v, f});
}

// ── kontrola pri otvorení súboru: neznáme preč, chýbajúce doplniť, nezmysel zahodiť
const cislo = (v, z, min = -1e9, max = 1e9) => Number.isFinite(v) && v >= min && v <= max ? v : z, text = (v, z, max = 80) => typeof v === 'string' ? v.slice(0, max) : z, dvoje = q => Array.isArray(q) && q.length === 2 && q.every(Number.isFinite), idOk = (v, p) => typeof v === 'string' && new RegExp('^' + p + '\\d{1,6}$').test(v);
const polia = (o, spolocne) => Object.fromEntries(POLIA.filter(([k, , sp]) => sp === spolocne && o && typeof o[k] === 'string').map(([k]) => [k, o[k].slice(0, 120)]));
const LOGO = /^data:image\/png;base64,[A-Za-z0-9+/=]+$/, NAJLOGO = 4e5;
function platnyPohlad(p) {
  if (!dvoje(p.o) || !(p.m > 0)) return null; const o = {id: p.id, typ: 'pohlad', druh: p.druh, o: p.o.slice(), m: cislo(p.m, 50, 0.01, 1e5)};
  if (p.druh === 'podorys') { if (typeof p.pd !== 'string') return null; o.pd = p.pd; o.rez = cislo(p.rez, null, -1e5, 1e5); if (p.srafy) o.srafy = true; } else if (p.druh === 'prvok') { if (typeof p.prvok !== 'string') return null; o.prvok = p.prvok; if (/^(von|dnu|l|p|hore|p\d+)$/.test(p.dosky || '')) o.dosky = p.dosky; } else if (p.druh === '3d') { if (!dvoje(p.smer)) return null; o.smer = p.smer.slice(); if (typeof p.pd === 'string') o.pd = p.pd; } else return null;
  o.c = Array.isArray(p.c) && p.c.length === 4 && p.c.every(Number.isFinite) && p.c[2] > p.c[0] && p.c[3] > p.c[1] ? p.c.slice() : null; o.skry = Array.isArray(p.skry) ? p.skry.filter(k => typeof k === 'string').slice(0, 60) : []; o.styl = p.styl === 'farba' ? 'farba' : 'cb'; o.n = p.n === false ? false : text(p.n, null); if (Array.isArray(p.kn) && p.kn.length === 4 && p.kn.every(Number.isFinite) && p.kn.slice(0, 2).every(q => q === 0 || q === 1)) o.kn = p.kn.slice();
  for (const k of ['kruh', 'rm', 'nad', 'koty', 'obrat']) if (p[k] === true) o[k] = true; if (o.kruh && !o.c) delete o.kruh; if (p.det && typeof p.det.z === 'string' && typeof p.det.p === 'string') { o.det = {z: p.det.z, p: p.det.p.slice(0, 3)}; if (idOk(p.det.l, 'l')) o.det.l = p.det.l; } if (Array.isArray(p.posl) && p.posl.length === 4 && p.posl.every(Number.isFinite)) o.posl = p.posl.slice(); return o;
}
function platnaListova(p) {      // kresba: tvar a štýl overí kresba.js; prázdne hrubka / vp / farba (= podľa výkresu) ostanú prázdne
  const podla = {}; for (const k of ['hrubka', 'vp']) if (p[k] == null) podla[k] = null; const vp = p.vp, q = {...p, hrubka: p.hrubka == null ? STYL.hrubka : p.hrubka, vp: p.vp == null ? 1 : p.vp, farba: p.farba || '#000000', mierka: p.mierka > 0 ? p.mierka : PREDVOLENE.vzor}; if (!platnaKresba(q)) return null; if (!(vp == null || vp > 0)) podla.vp = null;
  Object.assign(q, podla); q.pd = typeof p.pd === 'string' ? p.pd : null; if (!Array.isArray(p.kl)) delete q.kl; else q.kl = p.kl.slice(0, 4).map(platnyKluc); return q;
}
// kľúč bodu (body.js)
function platnyKluc(k) { const cele = (o, z) => o && typeof o.p === 'string' && z.every(q => Number.isInteger(o[q]) && o[q] >= 0); if (!cele(k, ['i', 'n'])) return null; const zaklad = q => ({p: q.p, ...(typeof q.k === 'string' ? {k: q.k.slice(0, 40)} : {}), i: q.i, n: q.n}), o = zaklad(k); if (cele(k, ['j']) && Number.isFinite(k.t)) { o.j = k.j; o.t = k.t; if (cele(k.x, ['i', 'n', 'j'])) o.x = {...zaklad(k.x), j: k.x.j}; } return o; }
const DRUH = {pohlad: ['v', platnyPohlad], tabulka: ['b', p => Number.isFinite(p.x) && Number.isFinite(p.y) && ['rezivo', 'prvky', 'spoje', 'kovanie', 'dosky', 'rezny', 'skladby', 'murivo', 'stuzenie'].includes(p.druh) ? {id: p.id, typ: 'tabulka', druh: p.druh, pd: text(p.pd, null), x: p.x, y: p.y} : null]};
function platnyList(l, v1) {
  if (!l || !idOk(l.id, 'l')) return null; const s = cislo(l.s, 420, 50, 5000), v = cislo(l.v, 297, 50, 5000), f = FORMATY[l.f] ? l.f : 'vlastny', okraj = dvoje(l.okraj) && l.okraj.every(q => q >= 0 && q < 100) && !(v1 && l.okraj.join() === OKRAJ_V1) ? l.okraj.slice() : PREDVOLENE.okraj.slice(), videne = new Set();
  const prvky = (Array.isArray(l.prvky) ? l.prvky : []).slice(0, 5000).map(p => { if (!p || typeof p.id !== 'string' || videne.has(p.id)) return null; const q = DRUH[p.typ] ? idOk(p.id, DRUH[p.typ][0]) && DRUH[p.typ][1](p) : jeKresba(p) ? platnaListova(p) : null; if (q) videne.add(p.id); return q || null; }).filter(Boolean), pohlady = new Set(prvky.filter(p => p.typ === 'pohlad').map(p => p.id));
  return {id: l.id, oz: text(l.oz, '', NAJ_OZNACENIE), n: text(l.n, 'Výkres') || 'Výkres', f, s, v, ram: l.ram !== false, okraj, pec: l.pec === null || l.pec === 'mala' ? l.pec : 'plna', nadpis: l.nadpis === true, polia: polia(l.polia, false), prvky: prvky.filter(p => !jeKresba(p) || p.pd == null || pohlady.has(p.pd))};
}
export function platneVykresy(x) {
  const o = x && typeof x === 'object' ? x : {}, trojica = (q, z, n) => Array.isArray(q) && q.length === n && q.every(v => v > 0 && v < 100) ? q.slice() : z.slice(), videne = new Set();
  return {v: VERZIA, ciary: trojica(o.ciary, PREDVOLENE.ciary, 3), pismo: trojica(o.pismo, PREDVOLENE.pismo, 2), polia: polia(o.polia, true), logo: o.logo === false ? false : typeof o.logo === 'string' && o.logo.length < NAJLOGO && LOGO.test(o.logo) ? o.logo : null,
    listy: (Array.isArray(o.listy) ? o.listy : []).slice(0, 200).map(l => platnyList(l, !(o.v >= VERZIA))).filter(l => l && !videne.has(l.id) && videne.add(l.id))};
}
