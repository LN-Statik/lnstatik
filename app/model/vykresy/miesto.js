// Kam na list: najväčšie voľné miesto pre nový pohľad a najväčšia bežná mierka, ktorá sa doň zmestí; pri ťahaní prichytenie k okrajom, stredom a osiam iných pohľadov.
// Vlastník: tento súbor (čistý výpočet); zvonka navrhMiesta({l, vrstvy, s, v (mm modelu), nazov, pevna? (daná mierka), okolo? ([vľavo, dole, vpravo, hore] mm papiera – kam siahajú kóty pohľadu)}) → {m, stred: [x, y]}, NAZOV (mm: miesto na názov nad pohľadom), priestorListu(l) → [x0, y0, x1, y1] (miesto na pohľady), miestoTabulky({l, vrstvy, s, v}) → [x, y] (ľavý horný roh), doRadov(l, pec, veci) → miesta po listoch, prichyt(ram, ciele, dosah) → {d: [dx, dy], ciary: [[A, B]…]}, cielePohladu(l, vrstvy, id) → ciele.
import {ramListu} from './peciatka.js';
import {najblizsiaMierka} from './pohlad.js';
import {rozsir, prekryv} from './tvary.js';

export const NAZOV = 13;
const OKRAJ = 12, KRAJ = 20, NADPIS = 14, NAJMENEJ = 40, DALSI = 60, PRI_KOTE = 4;      // mm: voľno okolo pohľadu (kóty), od kraja, keď je miesta dosť (dva rady kót), pás názvu listu hore, menšie voľné miesto sa neberie; toľko musí vedľa ostať, aby sa tam zmestil ďalší pohľad; voľno za poslednou kótou
// všetky najväčšie voľné obdĺžniky v ráme medzi prekážkami
function volneMiesta([x0, y0, x1, y1], P) {
  const kraje = (a, b, L) => [...new Set([a, b, ...L.filter(v => v > a && v < b)])].sort((p, q) => p - q), X = kraje(x0, x1, P.flatMap(p => [p[0], p[2]])), Y = kraje(y0, y1, P.flatMap(p => [p[1], p[3]])), out = [];
  for (let i = 0; i < X.length; i++) for (let j = X.length - 1; j > i; j--) { if (X[j] - X[i] < NAJMENEJ) break; for (let k = 0; k < Y.length; k++) for (let h = Y.length - 1; h > k; h--) { if (Y[h] - Y[k] < NAJMENEJ) break; const r = [X[i], Y[k], X[j], Y[h]]; if (P.some(p => prekryv(r, p, 0.01))) continue; if (!out.some(o => o[0] <= r[0] && o[1] <= r[1] && o[2] >= r[2] && o[3] >= r[3])) out.push(r); break; } }
  return out;
}
export const priestorListu = l => { const [a, b, c, d] = ramListu(l); return [a, b, c, l.nadpis ? d - NADPIS : d]; };      // miesto na pohľady – pod názvom hore
const prekazky = vrstvy => vrstvy.filter(v => v.typ !== 'ram' && !v.pomocna).flatMap(v => [v.cely || v.ram, ...(v.nazov ? [v.nazov.ram] : [])].map(r => rozsir(r, v.typ === 'pohlad' ? 4 : 2)));
export function navrhMiesta({l, vrstvy, s, v, nazov = true, pevna = null, okolo = [0, 0, 0, 0]}) {
  const [ol, od, op, oh] = okolo.map(q => Math.max(OKRAJ, q + PRI_KOTE)), cely = priestorListu(l), nad = nazov ? NAZOV : 0, treba = r => Math.max(s / Math.max(1, r[2] - r[0] - ol - op), v / Math.max(1, r[3] - r[1] - od - oh - nad)), P = prekazky(vrstvy), V = volneMiesta(cely, P).map(r => ({r, t: treba(r)})).sort((a, b) => a.t - b.t || b.r[3] - a.r[3] || a.r[0] - b.r[0]);
  // bez iných pohľadov sa ráta celý rám nad pečiatkou; keď voľné miesto nestačí ani na mierku 1 : 500, pohľad ide do stredu listu v mierke podľa neho
  const naj = V[0] && V[0].t <= 500 ? V[0].r : cely, m = pevna || najblizsiaMierka(treba(naj)), [w, h] = [s / m, v / m];
  // keď vedľa ostane miesto na ďalší pohľad, ide k ľavému / hornému okraju voľného miesta, inak do jeho stredu
  return {m, stred: [naj[2] - naj[0] - ol - op - w >= DALSI ? naj[0] + Math.max(KRAJ, ol) + w / 2 : (naj[0] + ol + naj[2] - op) / 2, naj[3] - naj[1] - od - oh - nad - h >= DALSI ? naj[3] - nad - Math.max(KRAJ, oh) - h / 2 : (naj[1] + od + naj[3] - oh - nad) / 2]};
}
export function miestoTabulky({l, vrstvy, s, v}) {
  const cely = priestorListu(l), V = volneMiesta(cely, prekazky(vrstvy)).filter(r => r[2] - r[0] >= s + 10 && r[3] - r[1] >= v + 10).sort((a, b) => b[0] - a[0] || b[3] - a[3])[0]; return V ? [V[2] - s - 5, V[3] - 5] : [cely[0] + 10, cely[3] - 10];
}
// veci {s, v} do radov zhora zľava na čo najmenej listov: do radu ide vždy prvá, ktorá sa zmestí; pec = rám pečiatky, ktorú nič neprekryje → [[{i, x, y} (ľavý dolný roh)…]…] po listoch
export function doRadov(l, pec, veci) {
  const M = 5, MEDZI = 6, [x0, y0, x1, y1] = priestorListu(l), listy = []; let zvysok = veci.map((_, i) => i);
  while (zvysok.length) { const L = []; let y = y1 - M; listy.push(L);
    while (zvysok.length) { let x = x0 + M, vyska = 0; const zmesti = i => { const {s, v} = veci[i]; return y - v >= y0 + M && x + s <= (pec && y - v < pec[3] + M ? pec[0] : x1) - M; }; for (;;) { const i = zvysok.find(zmesti) ?? (L.length ? undefined : zvysok[0]); if (i === undefined) break; L.push({i, x, y: y - veci[i].v}); x += veci[i].s + MEDZI; vyska = Math.max(vyska, veci[i].v); zvysok = zvysok.filter(q => q !== i); } if (!vyska) break; y -= vyska + MEDZI; } }
  return listy;
}
// prichytenie ťahaného rámu: ciele {x: [[hodnota, bod]…], y: […]}; porovná sa ľavý okraj, stred a pravý okraj (dole, stred, hore) a pri rovnakej mierke aj spoločný počiatok (os) roviny
export function cielePohladu(l, vrstvy, id) {
  const x = [], y = [], r = ramListu(l), v = l.prvky.find(p => p.id === id), daj = ([a, b, c, d]) => { x.push([a, b, d], [(a + c) / 2, b, d], [c, b, d]); y.push([b, a, c], [(b + d) / 2, a, c], [d, a, c]); }; daj(r);
  for (const w of vrstvy) if (w.id !== id && w.typ !== 'ram' && w.typ !== 'kresba') { daj(w.ram); const p = l.prvky.find(q => q.id === w.id); if (v && p && p.typ === 'pohlad' && v.typ === 'pohlad' && p.m === v.m && p.druh === v.druh) { x.push([p.o[0], w.ram[1], w.ram[3], 'os']); y.push([p.o[1], w.ram[0], w.ram[2], 'os']); } }
  return {x, y};
}
export function prichyt(ram, o, C, dosah) {
  const [a, b, c, d] = ram, naj = (L, moje) => { let n = null; for (const t of L) for (const m of t[3] === 'os' ? [moje.os] : moje.L) { if (m == null) continue; const k = Math.abs(t[0] - m); if (k <= dosah && (!n || k < n.k - 1e-9)) n = {k, d: t[0] - m, t}; } return n; };
  const nx = naj(C.x, {L: [a, (a + c) / 2, c], os: o && o[0]}), ny = naj(C.y, {L: [b, (b + d) / 2, d], os: o && o[1]}), dx = nx ? nx.d : 0, dy = ny ? ny.d : 0;
  return {d: [dx, dy], ciary: [nx && [[nx.t[0], Math.min(nx.t[1], b + dy)], [nx.t[0], Math.max(nx.t[2], d + dy)]], ny && [[Math.min(ny.t[1], a + dx), ny.t[0]], [Math.max(ny.t[2], c + dx), ny.t[0]]]].filter(Boolean)};
}
