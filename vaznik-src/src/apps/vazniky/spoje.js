// ================================================================== modul Väzníky – spojovacie prostriedky (montáž krovu)
// katalóg detailov = SP_Gen_Pro2026.xlsm (hárok Detaily) a značky zo šablóny SP_TEC.dwt (bloky A01 … I14)
// spoje sa nájdu automaticky z projektu Pamir (.pmr): uloženie na pomúrnicu, námetok ↔ väzník / nárožák, nárožák, krokva, stužidlá, čiapky, bežce, kotvenie pomúrnice
// výstupy ako v Exceli: výpis pre montáž (detail, popis, počet, prostriedky na 1 značku) a výpis pre sklad (súčty, balenie), SK aj HU
import {frameSeg} from './data.js';
import {solidsOf, planOf} from './geom3d.js';

// ------------------------------------------------------------------ názvy prostriedkov (SK, HU) – Spojovaci_TAB, Kovanie_TAB, Podlozka_TAB, Matica_TAB
export const ITEMS = {
  'Konvex Ø4,0-40': {sk: 'Konvex Ø4,0-40', hu: 'Bordásszeg Ø4,0-40', cat: 'sp', pack: 100, plyn: true},
  'Metrická skrutka M12': {sk: 'Metrická skrutka M12', hu: 'Metrikus csavar M12', cat: 'sp', pack: 10},
  'THT Ø6,0-100': {sk: 'THT Ø6,0-100', hu: 'Tányérfejű facsavar Ø6,0-100', cat: 'sp', pack: 10},
  'THT Ø6,0-120': {sk: 'THT Ø6,0-120', hu: 'Tányérfejű facsavar Ø6,0-120', cat: 'sp', pack: 10},
  'THT Ø6,0-180': {sk: 'THT Ø6,0-180', hu: 'Tányérfejű facsavar Ø6,0-180', cat: 'sp', pack: 10},
  'THT Ø8,0-120': {sk: 'THT Ø8,0-120', hu: 'Tányérfejű facsavar Ø8,0-120', cat: 'sp', pack: 10},
  'THT Ø8,0-160': {sk: 'THT Ø8,0-160', hu: 'Tányérfejű facsavar Ø8,0-160', cat: 'sp', pack: 10},
  'THT Ø8,0-180': {sk: 'THT Ø8,0-180', hu: 'Tányérfejű facsavar Ø8,0-180', cat: 'sp', pack: 10},
  'Kotva M10-180': {sk: 'Kotva M10-180', hu: 'Alapcsavar M10-180', cat: 'sp', pack: 8},
  'Kotva M12-180': {sk: 'Kotva M12-180', hu: 'Alapcsavar M12-180', cat: 'sp', pack: 8},
  'Závitová tyč M12': {sk: 'Závitová tyč M12 - 1 m', hu: 'Menetes szár M12 - 1 m', cat: 'sp', pack: 1},
  'Mosadzná rozperná kotva M12': {sk: 'Mosadzná rozperná kotva M12', hu: 'Sárgaréz dübel M12', cat: 'sp', pack: 1},
  'Chemické lepidlo': {sk: 'Chemické lepidlo', hu: 'Vegyi rögzítés', cat: 'sp', pack: 1},
  'Malý uhoľník | 05_21': {sk: 'Malý uhoľník | 05_21', hu: 'Kis vinkli | 05_21', cat: 'kov', pack: 10},
  'Stredný uhoľník | 05_22': {sk: 'Stredný uhoľník | 05_22', hu: 'Közepes vinkli | 05_22', cat: 'kov', pack: 10},
  'Veľký uhoľník | 05_23': {sk: 'Veľký uhoľník | 05_23', hu: 'Nagy vinkli | 05_23', cat: 'kov', pack: 10},
  'Krokvová spojka | 05_31': {sk: 'Krokvová spojka | 05_31', hu: 'Szarufa összekötő | 05_31', cat: 'kov', pack: 5, lr: true},
  'Zavetrovací pás | 40mm dl.0,3m': {sk: 'Zavetrovací pás | 40mm dl.0,3m', hu: 'Szalag | 40 mm dl.0,3 m', cat: 'kov', pack: 1},
  'Strmeň 50x135': {sk: 'Strmeň 50x135', hu: 'Gerendapapucs 50x135', cat: 'kov', pack: 1},
  'Veľká podložka M12': {sk: 'Veľká podložka M12', hu: 'Nagy alátét M12', cat: 'pod', pack: 8},
  'Matica M12': {sk: 'Matica M12', hu: 'Hatlapú anya M12', cat: 'mat', pack: 10},
};
// ------------------------------------------------------------------ detaily (značky) – SP_Gen_Pro2026 / Detaily: prostriedky na 1 značku
// sp = spojovací (klince, skrutky, kotvy), kov = kovanie, pod = podložka, mat = matica; skupina podľa vrstvy bloku v SP_TEC.dwt
// h = šrafovaná značka = spoj pri spodnom páse; bez šrafovania = pri hornom páse (dvojice B01/B02, C01/C02, D01/D02, D04/D05, E01/E02)
export const DETAILS = {
  A01: {g: 'A', sp: [['Kotva M12-180', 1]], pod: [['Veľká podložka M12', 1]]},
  A02: {g: 'A', sp: [['Závitová tyč M12', 1], ['Mosadzná rozperná kotva M12', 1]]},
  A03: {g: 'A', sp: [['Závitová tyč M12', 1], ['Chemické lepidlo', 1]]},
  B01: {g: 'B', sp: [['THT Ø6,0-100', 2]]},
  B02: {g: 'B', h: 1, sp: [['THT Ø6,0-100', 2]]},
  B03: {g: 'B', h: 1, sp: [['THT Ø6,0-120', 4]]},
  B04: {g: 'B', sp: [['THT Ø6,0-120', 2]]},
  C01: {g: 'C', sp: [['Konvex Ø4,0-40', 16]], kov: [['Zavetrovací pás | 40mm dl.0,3m', 2]]},
  C02: {g: 'C', h: 1, sp: [['Konvex Ø4,0-40', 8]], kov: [['Zavetrovací pás | 40mm dl.0,3m', 1]]},
  D01: {g: 'D', sp: [['Konvex Ø4,0-40', 16]], kov: [['Malý uhoľník | 05_21', 2]]},
  D02: {g: 'D', h: 1, sp: [['Konvex Ø4,0-40', 16]], kov: [['Malý uhoľník | 05_21', 2]]},
  D03: {g: 'D', h: 1, sp: [['Konvex Ø4,0-40', 32]], kov: [['Malý uhoľník | 05_21', 4]]},
  D04: {g: 'D', sp: [['Konvex Ø4,0-40', 8]], kov: [['Malý uhoľník | 05_21', 1]]},
  D05: {g: 'D', h: 1, sp: [['Konvex Ø4,0-40', 8]], kov: [['Malý uhoľník | 05_21', 1]]},
  D06: {g: 'D', h: 1, sp: [['Konvex Ø4,0-40', 16]], kov: [['Malý uhoľník | 05_21', 2]]},
  E01: {g: 'E', sp: [['Konvex Ø4,0-40', 8]], kov: [['Krokvová spojka | 05_31', 1]]},
  E02: {g: 'E', h: 1, sp: [['Konvex Ø4,0-40', 8]], kov: [['Krokvová spojka | 05_31', 1]]},
  F01: {g: 'F', sp: [['THT Ø6,0-120', 1]], attr: true}, F02: {g: 'F', sp: [['THT Ø6,0-120', 1]], attr: true}, F03: {g: 'F', sp: [['THT Ø6,0-120', 1]], attr: true},
  F04: {g: 'F', sp: [['THT Ø6,0-180', 1]], attr: true}, F05: {g: 'F', sp: [['THT Ø6,0-180', 1]], attr: true}, F06: {g: 'F', sp: [['THT Ø6,0-180', 1]], attr: true},
  F07: {g: 'F', sp: [['THT Ø6,0-120', 1]]}, F08: {g: 'F', sp: [['THT Ø6,0-180', 1]]},
  G01: {g: 'G', sp: [['THT Ø8,0-160', 2]]}, G02: {g: 'G', sp: [['THT Ø8,0-120', 2]]}, G03: {g: 'G', sp: [['Konvex Ø4,0-40', 8]]},
  I01: {g: 'I', sp: []},
};
export const GROUPS = {A: ['Kotvenie', 'Lehorgonyzás', '#6B4C9A'], B: ['THT skrutky', 'Tányérfejű csavarok', '#1F6FB2'], C: ['Zavetrovací pás', 'Szalag', '#8A6D00'], D: ['Uhoľníky', 'Vinklik', '#2E7D32'],
  E: ['Väznicová spojka', 'Szarufa összekötő', '#C0612B'], F: ['Zavetrovací väzník', 'Szélrács', '#B4485B'], G: ['Čiapka', 'Sapka', '#00897B'], H: ['Detail', 'Részlet', '#555'], I: ['Výnimočné', 'Egyedi', '#9E9E9E']};

// ------------------------------------------------------------------ druhy spojov (pravidlá: čo sa nájde v modeli → ktorá značka, koľko značiek na 1 spoj)
// popis SK/HU ako vo výpise pre montáž (Spojovací – tectum.xlsm)
export const RULES = [
  {id: 'kotva', code: 'A01', n: 1, sk: 'Kotvenie pomúrnice k vencu', hu: 'Talpszelemen rögzítése a koszorúhoz'},
  {id: 'vaz_pom', code: 'D02', n: 1, sk: 'Pripojenie väzníka k pomúrnici (obojstranne)', hu: 'Rácsostartók rögzítése a talpszelemenhez'},
  {id: 'vaz2_pom', code: 'D03', n: 1, sk: 'Pripojenie viacnásobného väzníka k pomúrnici', hu: 'Többrétegű rácsostartó rögzítése a talpszelemenhez'},
  {id: 'nam_pom', code: 'D02', n: 1, sk: 'Pripojenie námetku k pomúrnici', hu: 'Fióktartók rögzítése a talpszelemenhez'},
  {id: 'nar_pom', code: 'D02', n: 1, sk: 'Pripojenie nárožáku k pomúrnici', hu: 'Éltartók rögzítése a talpszelemenhez'},
  {id: 'nam_vaz_sp', code: 'D02', n: 1, sk: 'Pripojenie námetku k väzníku pri spodnom páse', hu: 'Fióktartók rögzítése a rácsostartóhoz - alsó öv'},
  {id: 'nam_vaz_hp', code: 'E01', n: 1, sk: 'Pripojenie námetku k väzníku pri hornom páse', hu: 'Fióktartók rögzítése a rácsostartóhoz - felső öv'},
  {id: 'nam_nar_sp', code: 'B02', n: 1, sk: 'Pripojenie námetku k nárožáku pri spodnom páse', hu: 'Fióktartók rögzítése az éltartóhoz - alsó öv'},
  {id: 'nam_nar_hp', code: 'B01', n: 1, sk: 'Pripojenie námetku k nárožáku pri hornom páse', hu: 'Fióktartók rögzítése az éltartóhoz - felső öv'},
  {id: 'nar_vaz', code: 'B03', n: 1, sk: 'Pripojenie nárožáku k väzníku pri spodnom aj hornom páse', hu: 'Éltartók rögzítése a rácsostartóhoz - alsó + felső öv'},
  {id: 'krokva', code: 'E01', n: 1, sk: 'Pripojenie krokvy k väzníku', hu: 'Szarufák rögzítése rácsostartóhoz'},
  {id: 'stuz', code: 'F07', n: 1, sk: 'Pripojenie zavetrovacieho väzníka k hornému pásu väzníka', hu: 'Ferde szélrács rögzítése a rácsostartókhoz'},
  {id: 'stuz_l', code: 'F01', n: 1, sk: 'Pripojenie ležiaceho zavetrovacieho väzníka k väzníku po dĺžke (THT á 600 mm)', hu: 'Szélrács rögzítése a rácsostartóhoz hosszában'},
  {id: 'stuz_v', code: 'F01', n: 1, cnt: 7, sk: 'Pripojenie vertikálneho zavetrovacieho väzníka k väzníku (min. 7 THT)', hu: 'Függőleges szélrács rögzítése a rácsostartókhoz'},
  {id: 'ciapka', code: 'G01', n: 1, sk: 'Pripojenie čiapky k väzníku zhora', hu: 'Sapka rögzítése a rácsostartóhoz felülről'},
  {id: 'bezec', code: 'B04', n: 1, sk: 'Pripojenie pozdĺžneho prvku (bežca) k väzníku zhora', hu: 'Hosszanti elem rögzítése a rácsostartóhoz felülről'},
  {id: 'rebrik', code: 'I01', n: 1, sk: 'Pripojenie rebríka k väzníku (doplniť prostriedky)', hu: 'Létraelem rögzítése rácsostartóhoz'},
];
export const ruleOf = (sp, id) => Object.assign({}, RULES.find(r => r.id === id), (sp && sp.rules && sp.rules[id]) || {});

// ------------------------------------------------------------------ geometria v pôdoryse (mm Pamiru)
const sub = (a, b) => [a[0] - b[0], a[1] - b[1]], dot = (a, b) => a[0] * b[0] + a[1] * b[1], len = a => Math.hypot(a[0], a[1]);
function segX(a, b, c, d) { const r = sub(b, a), s = sub(d, c), den = r[0] * s[1] - r[1] * s[0]; if (Math.abs(den) < 1e-9) return null; const q = sub(c, a), t = (q[0] * s[1] - q[1] * s[0]) / den, u = (q[0] * r[1] - q[1] * r[0]) / den; return t >= -1e-6 && t <= 1 + 1e-6 && u >= -1e-6 && u <= 1 + 1e-6 ? {t, u, p: [a[0] + r[0] * t, a[1] + r[1] * t]} : null; }
const inPoly = (P, q) => { let r = false; for (let a = 0, b = P.length - 1; a < P.length; b = a++) if ((P[a][1] > q[1]) !== (P[b][1] > q[1]) && q[0] < (P[b][0] - P[a][0]) * (q[1] - P[a][1]) / (P[b][1] - P[a][1]) + P[a][0]) r = !r; return r; };
// časť úsečky a–b vnútri mnohouholníka → [t0, t1] alebo null
function clipSeg(a, b, P) { const T = [0, 1]; P.forEach((p, i) => { const x = segX(a, b, p, P[(i + 1) % P.length]); if (x) T.push(x.t); }); T.sort((x, y) => x - y); let best = null;
  for (let i = 0; i < T.length - 1; i++) { const m = (T[i] + T[i + 1]) / 2; if (T[i + 1] - T[i] > 1e-6 && inPoly(P, [a[0] + (b[0] - a[0]) * m, a[1] + (b[1] - a[1]) * m])) { if (best && Math.abs(best[1] - T[i]) < 1e-6) best[1] = T[i + 1]; else if (!best || T[i + 1] - T[i] > best[1] - best[0]) best = [T[i], T[i + 1]]; } }
  return best; }

// druh rámu: stužidlo / rebrík (ležiace), čiapka (nadstavený), bežec (len pás), krokva (1 prút), nárožák (šikmo k hlavnému smeru), námetok (koniec na boku iného rámu), väzník
export function frameKinds(V) {
  const P = V.pmr, byMark = Object.fromEntries(P.frames.map(f => [f.mark, f])), SOL = solidsOf(P), byK = new Map(SOL.map(s => [s.k, s]));
  const base = P.layout.frames.map((L, k) => { const F = byMark[L.tm], S = byK.get(k), sg = frameSeg(V, L), d = sub(sg[1], sg[0]), l = len(d) || 1; return {k, L, F, S, sg, u: [d[0] / l, d[1] / l], len: l}; }).filter(f => f.F && f.S);
  // hlavný smer väzníkov (najdlhšie rámy)
  const H = {}; base.forEach(f => { if (f.S.lie) return; const a = Math.round(((Math.atan2(f.u[1], f.u[0]) * 180 / Math.PI) % 90 + 90) % 90 / 5) * 5 % 90; H[a] = (H[a] || 0) + f.len; });
  const dom = +Object.keys(H).sort((a, b) => H[b] - H[a])[0] || 0;
  base.forEach(f => { const F = f.F, ek = String(f.L.ek || '').split('/'), a = ((Math.atan2(f.u[1], f.u[0]) * 180 / Math.PI - dom) % 90 + 90) % 90, diag = a > 15 && a < 75;
    f.ek = ek; f.ply = f.S.ply || 1; f.z = f.S.z || 0;
    if (f.S.lie) f.kind = F.brace ? 'stuz' : 'rebrik';
    else if (F.brace) f.kind = 'stuz_v';
    else if (F.members.length && F.members.every(m => /pás/.test(m.kind || '')) && new Set(F.members.map(m => m.kind)).size === 1) f.kind = 'bezec';
    else if (f.z > 300) f.kind = 'ciapka';
    else if (diag) f.kind = 'nar';
    else if (F.members.length === 1) f.kind = 'krokva';
    else f.kind = 'vaz'; });
  // námetok: aspoň jeden koniec leží na osi iného (nerovnobežného) stojaceho rámu – podľa polohy, nie podľa zápisu konca
  const st = base.filter(f => !f.S.lie && !f.F.brace);
  const onAxis = (f, P) => st.some(h => { if (h === f || Math.abs(dot(h.u, f.u)) > 0.97) return false; const d = sub(h.sg[1], h.sg[0]), l = len(d) || 1, t = dot(sub(P, h.sg[0]), d) / l / l; if (t < 0.01 || t > 0.99) return false; return len(sub(P, [h.sg[0][0] + d[0] * t, h.sg[0][1] + d[1] * t])) < 260; });
  base.forEach(f => { f.side = [0, 1].map(ix => f.ek[ix] === 'side' || (!f.S.lie && onAxis(f, f.sg[ix]))); if (f.kind === 'vaz' && f.side.some(Boolean)) f.kind = 'nam'; });
  return {frames: base, dom};
}

// všetky spoje: [{rule, code, at: [x, y] mm Pamiru, n (značiek), cnt (prostriedkov na značku pri F), frame, host}]
export function findJoints(V) {
  const sp = V.sp || {}, {frames} = frameKinds(V), J = [], WS = (V.pmr.layout.walls || []).filter(w => w.sup);
  const add = (rule, at, f, host, extra) => { const R = ruleOf(sp, rule); if (R.off) return; J.push(Object.assign({rule, code: R.code, n: R.n || 1, cnt: R.cnt, at, frame: f && f.L.tm, host: host && host.L.tm, fk: f ? f.k : null, hk: host ? host.k : null}, extra || {})); };
  const stand = frames.filter(f => !f.S.lie && f.kind !== 'stuz_v');
  // 1) uloženie na pomúrnicu: os rámu prechádza nosnou stenou (každé uloženie zvlášť)
  stand.forEach(f => { if (f.kind === 'ciapka' || f.kind === 'bezec') return;
    WS.forEach(w => { const c = clipSeg(f.sg[0], f.sg[1], w.poly); if (!c || (c[1] - c[0]) * f.len < 20) return; const m = (c[0] + c[1]) / 2, at = [f.sg[0][0] + (f.sg[1][0] - f.sg[0][0]) * m, f.sg[0][1] + (f.sg[1][1] - f.sg[0][1]) * m];
      add(f.kind === 'nar' ? 'nar_pom' : f.kind === 'nam' ? 'nam_pom' : f.ply >= 2 ? 'vaz2_pom' : 'vaz_pom', at, f); }); });
  // 2) koniec na boku iného rámu (námetok, nárožák, krokva): hostiteľ = rám, ktorého os je pri konci
  const hostOf = (f, P) => { let best = null, bd = 1e9; stand.forEach(h => { if (h === f) return; const d = sub(h.sg[1], h.sg[0]), l = len(d) || 1, t = dot(sub(P, h.sg[0]), d) / l / l; if (t < -0.02 || t > 1.02) return;
      const q = [h.sg[0][0] + d[0] * t, h.sg[0][1] + d[1] * t], dd = len(sub(P, q)); if (dd < bd) { bd = dd; best = h; } }); return bd < 260 ? best : null; };
  stand.forEach(f => { if (f.kind === 'ciapka' || f.kind === 'bezec') return; [0, 1].forEach(ix => { if (!f.side[ix]) return; const P = f.sg[ix], h = hostOf(f, P); if (!h) return;
    if (f.kind === 'nar') add('nar_vaz', P, f, h);
    else if (f.kind === 'krokva') add('krokva', P, f, h);
    else { const o = f.sg[1 - ix], dl = len(sub(o, P)) || 1, Q = [P[0] + (o[0] - P[0]) / dl * 250, P[1] + (o[1] - P[1]) / dl * 250];      // značka horného pásu posunutá po ráme, aby neprekrývala spodnú
      if (h.kind === 'nar') { add('nam_nar_sp', P, f, h); add('nam_nar_hp', Q, f, h); } else { add('nam_vaz_sp', P, f, h); add('nam_vaz_hp', Q, f, h); } } }); });
  // 3) ležiace rámy, čiapky, bežce: každé križovanie s väzníkom pod nimi
  const trusses = stand.filter(f => f.kind === 'vaz' || f.kind === 'nam' || f.kind === 'nar');
  frames.forEach(f => { if (!['stuz', 'rebrik', 'ciapka', 'bezec'].includes(f.kind)) return;
    const hull = planOf(f.S).out; if (!hull || hull.length < 3) return;
    trusses.forEach(h => { if (h === f) return;
      if (Math.abs(dot(h.u, f.u)) > 0.97) { if (!f.S.lie) return;      // ležiaci rám rovnobežne s väzníkom: prilieha po dĺžke → 1 značka, skrutky po dĺžke styku
        const nn = [-h.u[1], h.u[0]], o = dot(h.sg[0], nn), side = hull.map(p => dot(p, nn) - o); if (Math.min(...side) > 120 || Math.max(...side) < -120) return;
        const al = hull.map(p => dot(sub(p, h.sg[0]), h.u)), a0 = Math.max(0, Math.min(...al)), a1 = Math.min(h.len, Math.max(...al)); if (a1 - a0 < 200) return;
        const st = (sp.stuzS || 0.6) * 1000, m = (a0 + a1) / 2; add(f.kind === 'stuz' ? 'stuz_l' : f.kind, [h.sg[0][0] + h.u[0] * m, h.sg[0][1] + h.u[1] * m], f, h, f.kind === 'stuz' ? {cnt: Math.ceil((a1 - a0) / st) + 1} : null); return; }
      const c = clipSeg(h.sg[0], h.sg[1], hull); if (!c || (c[1] - c[0]) * h.len < 10) return;
      const m = (c[0] + c[1]) / 2; add(f.kind, [h.sg[0][0] + (h.sg[1][0] - h.sg[0][0]) * m, h.sg[0][1] + (h.sg[1][1] - h.sg[0][1]) * m], f, h); }); });
  // 4) zvislé stužidlá: spoj s každým väzníkom, ktorého sa dotýka
  frames.filter(f => f.kind === 'stuz_v').forEach(f => trusses.forEach(h => { if (Math.abs(dot(h.u, f.u)) > 0.97) return; const x = segX(f.sg[0], f.sg[1], h.sg[0], h.sg[1]); if (x) { add('stuz_v', x.p, f, h); return; }
    const d = sub(h.sg[1], h.sg[0]), l = len(d) || 1; for (const P of f.sg) { const t = dot(sub(P, h.sg[0]), d) / l / l; if (t > 0 && t < 1 && len(sub(P, [h.sg[0][0] + d[0] * t, h.sg[0][1] + d[1] * t])) < 150) { add('stuz_v', P, f, h); break; } } }));
  // 5) kotvenie pomúrnice: kotvy po dĺžke každej nosnej steny, rozteč podľa Tab. A1.1 (1 m ťažká krytina, 2 m ľahká), aj na koncoch
  const s = Math.max(200, (sp.anchor || 1) * 1000);
  WS.forEach(w => { const P = w.poly; let bi = 0, bl = 0; P.forEach((p, i) => { const l = len(sub(P[(i + 1) % P.length], p)); if (l > bl) { bl = l; bi = i; } });
    const a = P[bi], b = P[(bi + 1) % P.length], d = sub(b, a), u = [d[0] / bl, d[1] / bl], c = P.reduce((t, p) => [t[0] + p[0] / P.length, t[1] + p[1] / P.length], [0, 0]), off = dot(sub(c, a), [-u[1], u[0]]);
    const n = Math.ceil((bl - 200) / s) + 1; for (let i = 0; i < n; i++) { const t = n === 1 ? bl / 2 : 100 + (bl - 200) * i / (n - 1); add('kotva', [a[0] + u[0] * t - u[1] * off, a[1] + u[1] * t + u[0] * off], null, null); } });
  return J;
}

// ------------------------------------------------------------------ súhrny
const nm = (it, lang) => (ITEMS[it] ? ITEMS[it][lang] : it);
export function detailText(code, lang, cnt) { const D = DETAILS[code]; if (!D) return ''; const q = (k, x) => (D.attr && k === 'sp' && cnt ? cnt : x);
  const sp = (D.sp || []).map(([it, x]) => `${q('sp', x)}x ${nm(it, lang)}`), pm = [...(D.pod || []), ...(D.mat || [])].map(([it, x]) => `${x}x ${nm(it, lang)}`), kv = (D.kov || []).map(([it, x]) => `${x}x ${nm(it, lang)}`);
  return [sp.concat(pm).join('  +  '), kv.join(', ')].filter(Boolean).join('   ●   '); }
// výpis pre montáž: riadok na druh spoja
export function montaz(V, J = findJoints(V)) {
  const sp = V.sp || {}, rows = new Map();
  J.forEach(j => { const k = j.rule + '|' + j.code + '|' + (j.cnt || ''); const r = rows.get(k) || {rule: j.rule, code: j.code, cnt: j.cnt, ks: 0, at: []}; r.ks += j.n; r.at.push(j.at); rows.set(k, r); });
  Object.entries(sp.extra || {}).forEach(([k, e]) => { if (e && e.code && e.ks) rows.set('x|' + k, {rule: null, code: e.code, cnt: e.cnt, ks: e.ks, at: [], sk: e.sk, hu: e.hu, extra: k}); });
  const out = [...rows.values()]; out.forEach(r => { const R = r.rule ? ruleOf(sp, r.rule) : r; r.sk = R.sk; r.hu = R.hu; r.ks += (sp.adj && sp.adj[r.rule]) || 0; });
  return out.filter(r => r.ks > 0).sort((a, b) => a.code.localeCompare(b.code) || (a.sk || '').localeCompare(b.sk || ''));
}
// výpis pre sklad: súčty prostriedkov, zaokrúhlenie na balenie, plyn do klincovačky (1 bombička ≈ 1250 klincov)
export function sklad(V, rows = montaz(V)) {
  const sp = V.sp || {}, T = {};
  rows.forEach(r => { const D = DETAILS[r.code]; if (!D) return; ['sp', 'kov', 'pod', 'mat'].forEach(c => (D[c] || []).forEach(([it, x]) => { const q = D.attr && c === 'sp' && r.cnt ? r.cnt : x; T[it] = (T[it] || 0) + q * r.ks; })); });
  const list = Object.entries(T).map(([it, n]) => { const I = ITEMS[it] || {cat: 'sp', pack: 1}, pk = (sp.pack && sp.pack[it]) || I.pack || 1, tot = (sp.tot && sp.tot[it]) || Math.ceil(n / pk) * pk;
    return {it, cat: I.cat, n, tot, lr: I.lr ? [Math.ceil(n / 2 / 5) * 5, Math.ceil(n / 2 / 5) * 5] : null}; });
  const nails = list.filter(x => ITEMS[x.it] && ITEMS[x.it].plyn).reduce((t, x) => t + x.n, 0), per = sp.plyn || 1250;
  const doplnky = nails ? [{it: 'Plyn', cat: 'dop', n: Math.ceil(nails / per), tot: Math.ceil(nails / per)}] : [];
  const by = c => list.filter(x => x.cat === c).sort((a, b) => a.it.localeCompare(b.it, 'sk', {numeric: true}));
  return {kov: by('kov'), sp: by('sp'), dop: by('pod').concat(by('mat'), doplnky)};
}
export const itemName = nm;
