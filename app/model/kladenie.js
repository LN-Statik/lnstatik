// Rozloženie dosiek (OSB, preglejka) na ploche s drevom pod ňou a ich prichytenie sponkami – rovnaké pre stenu, väzník, strop aj strechu. Počíta sa v rovine plochy (x vodorovne, y hore, mm).
//   plocha = {obrysy: [vypuklý obrys…] (spolu jedna plocha – aj lichobezniky(obrys)), diery: [[x0, y0, x1, y1]…], od: [x, y] (kde je styk dosiek)}, format = {f: [šírka, dĺžka] (doska stojí), vod (leží, rady sú vystriedané o polovicu), skara} – rozmery v mm
//   kus = {casti: [vypuklý obrys…], hrany: [[P, Q]…], r: [x0, y0, x1, y1], m2, cela (celá doska bez rezu), bunka: [stĺpec, rad], roh: [x, y] (kde by doska začínala)}; škára je len medzi doskami, na kraji plochy nie je; pás užší ako NAJUZSI sa nekladie (hrúbka dosky v rohu)
//   drevo = [{B: [[x, y]…]}] (kusy dreva pod plochou), sponky {okraj, pole (rozostupy), hrana (od okraja dosky)}: po okraji dosky na dreve hustejšie, na dreve uprostred dosky redšie; styk na spoločnom dreve má rad sponiek na každej doske.
// Vlastník: tento súbor (KNOW-HOW, časom na server); z koľkých dosiek sa kusy narežú, počíta rezanie.js; zvonka lichobezniky(obvod, diery?), rozloz(plocha, format) → [kus…], zaciatok(plocha, format, krok rastra) → od, sponky(kus, drevo, sp) → {body: [[x, y, na okraji?]…], bez: [[P, Q]…] (okraj dosky, pod ktorým nie je drevo)}, tvarKusa(kus, {f, vod, skara}) → kľúč rovnakého kusa, rozmerKusa(kus, {f, vod, skara}) → [šírka, výška] (strana, ktorá sa nereže, má celý rozmer dosky), SPONKY (predvolené).
import {orez, plocha, odcitaj, jednotkovy, vektorovy, skalar, dlzka} from './rovina.js';
import {obrys} from './obrys.js';

export const SPONKY = {okraj: 75, pole: 150, hrana: 15}, SKARA = 3;      // mm – odkiaľ sú, je v SKLADBY.md
const E = 0.5, NAJUZSI = 60, KROK = 20, OD_ROHU = 25, SKORO = 6;      // mm: rovnaká poloha; najužší kus; krok hľadania dreva pod doskou; prvá sponka od konca dreva a rohu dosky; okraj dosky pri okraji dreva
const PAS = 300, NOZICKA = 100;      // mm: užší pás na kraji steny a tenšia časť dosky vedľa otvoru sú nevýhodné
const medze = B => { const X = B.map(q => q[0]), Y = B.map(q => q[1]); return [Math.min(...X), Math.min(...Y), Math.max(...X), Math.max(...Y)]; };

// jednoduchý mnohouholník (aj s dierami) na zvislé lichobežníky (vypuklé časti)
export function lichobezniky(obvod, diery = []) {
  const S = [obvod, ...diery], X = [...new Set(S.flat().map(q => q[0]))].sort((a, b) => a - b), out = [];
  for (let i = 1; i < X.length; i++) { const [a, b] = [X[i - 1], X[i]]; if (b - a < E) continue; const H = S.flatMap(B => B.map((P, j) => [P, B[(j + 1) % B.length]])).flatMap(([P, Q]) => { const [L, R] = P[0] < Q[0] ? [P, Q] : [Q, P]; if (L[0] > a + 1e-6 || R[0] < b - 1e-6 || R[0] - L[0] < 1e-6) return []; const y = x => L[1] + (R[1] - L[1]) * (x - L[0]) / (R[0] - L[0]); return [[y(a), y(b)]]; }).sort((p, q) => p[0] + p[1] - q[0] - q[1]);
    for (let j = 1; j < H.length; j += 2) { const [d, h] = [H[j - 1], H[j]], T = [[a, d[0]], [b, d[1]], [b, h[1]], [a, h[0]]].filter((q, k, L) => dlzka(odcitaj(q, L[(k + 1) % L.length])) > 1e-6); if (T.length > 2 && Math.abs(plocha(T)) > 1) out.push(T); } }
  return out;
}

const vPase = (B, os, a, b) => orez(orez(B, os ? 0 : 1, os ? 1 : 0, -b), os ? 0 : -1, os ? -1 : 0, a), vPravouholniku = (B, [x0, y0, x1, y1]) => vPase(vPase(B, 0, x0, x1), 1, y0, y1);
// vypuklá časť bez dier: rozrežie sa po ich hranách a kúsky v dierach odpadnú
function bezDier(B, D) {
  const [x0, y0, x1, y1] = medze(B), L = D.filter(d => d[0] < x1 - E && d[2] > x0 + E && d[1] < y1 - E && d[3] > y0 + E); if (!L.length) return [B];
  const deli = (a, b, V) => [a, ...[...new Set(V)].filter(v => v > a + E && v < b - E).sort((p, q) => p - q), b], X = deli(x0, x1, L.flatMap(d => [d[0], d[2]])), Y = deli(y0, y1, L.flatMap(d => [d[1], d[3]])), out = [];
  for (let i = 1; i < X.length; i++) { const S = vPase(B, 0, X[i - 1], X[i]); if (S.length < 3) continue; for (let j = 1; j < Y.length; j++) { const mx = (X[i] + X[i - 1]) / 2, my = (Y[j] + Y[j - 1]) / 2; if (L.some(d => mx > d[0] && mx < d[2] && my > d[1] && my < d[3])) continue; const Q = vPase(S, 1, Y[j - 1], Y[j]); if (Q.length > 2 && Math.abs(plocha(Q)) > 1) out.push(Q); } }
  return out;
}
// dve časti sa dotýkajú hranou (nie len rohom)
function susedia(A, B) {
  for (let i = 0; i < A.length; i++) { const P = A[i], Q = A[(i + 1) % A.length], L = dlzka(odcitaj(Q, P)); if (L < 1) continue; const u = jednotkovy(odcitaj(Q, P)); for (let j = 0; j < B.length; j++) { const c = odcitaj(B[j], P), d = odcitaj(B[(j + 1) % B.length], P); if (Math.abs(vektorovy(u, c)) > 0.1 || Math.abs(vektorovy(u, d)) > 0.1) continue; const a = skalar(c, u), b = skalar(d, u); if (Math.min(L, Math.max(a, b)) - Math.max(0, Math.min(a, b)) > 1) return true; } }
  return false;
}
function suvisle(C) { const out = []; let zvysok = C.slice(); while (zvysok.length) { const G = [zvysok.shift()]; for (let i = 0; i < G.length; i++) zvysok = zvysok.filter(q => !susedia(G[i], q) || (G.push(q), false)); out.push(G); } return out; }

export function rozloz({obrysy, diery = [], od = [0, 0]}, {f, vod = false, skara = SKARA}) {
  const [w, h] = vod ? [f[1], f[0]] : f, g = skara / 2, M = obrysy.map(medze), [x0, y0, x1, y1] = [Math.min(...M.map(q => q[0])), Math.min(...M.map(q => q[1])), Math.max(...M.map(q => q[2])), Math.max(...M.map(q => q[3]))], out = [];
  for (let j = Math.floor((y0 - od[1] + E) / h); od[1] + j * h < y1 - E; j++) { const p = vod && Math.abs(j) % 2 ? w / 2 : 0;
    for (let i = Math.floor((x0 - od[0] - p + E) / w); od[0] + p + i * w < x1 - E; i++) { const X = od[0] + p + i * w, Y = od[1] + j * h, kraj = (v, o, zn) => Math.abs(v - o) < E ? v : v + zn * g, R = [kraj(X, x0, 1), kraj(Y, y0, 1), kraj(X + w, x1, -1), kraj(Y + h, y1, -1)], C = obrysy.flatMap((B, k) => M[k][0] < R[2] && M[k][2] > R[0] && M[k][1] < R[3] && M[k][3] > R[1] ? [vPravouholniku(B, R)] : []).filter(B => B.length > 2 && Math.abs(plocha(B)) > 1).flatMap(B => bezDier(B, diery));
      for (const G of suvisle(C)) { const r = medze(G.flat()), s = r[2] - r[0], v = r[3] - r[1]; if (Math.min(s, v) < NAJUZSI) continue; const m2 = G.reduce((a, B) => a + Math.abs(plocha(B)), 0) / 1e6; out.push({casti: G, hrany: obrys(G).flatMap(q => q.hrany), r, m2, cela: m2 * 1e6 > (w - skara) * (h - skara) - 100, bunka: [i, j], roh: [X, Y]}); } } }
  return out;
}

// kde začať: styk na dreve rastra (krok) tak, aby na kraji neostal úzky pás ani pri otvore tenká nožička a kusov bolo čo najmenej; pri rovnosti od začiatku plochy
export function zaciatok(plocha, format, krok) {
  const w = format.vod ? format.f[1] : format.f[0], n = krok > 0 ? Math.round(w / krok) : 1; if (n < 2 || Math.abs(n * krok - w) > 1) return plocha.od;
  const cena = K => K.reduce((a, k) => a + 0.1 + 2 * Math.max(0, 1 - Math.min(k.r[2] - k.r[0], k.r[3] - k.r[1]) / PAS) + (k.casti.length > 1 && k.casti.some(B => { const m = medze(B); return m[2] - m[0] < NOZICKA; }) ? 1 : 0), 0);
  return Array.from({length: n}, (_, i) => [plocha.od[0] + i * krok, plocha.od[1]]).map(od => ({od, c: cena(rozloz({...plocha, od}, format))})).reduce((a, b) => b.c < a.c - 1e-6 ? b : a).od;
}
// úseky, v ktorých priamka p + t · n leží v kuse
function rezKusa(kus, p, n) {
  const I = []; for (const B of kus.casti) { let a = -Infinity, b = Infinity, von = false; const zn = plocha(B) > 0 ? 1 : -1; for (let i = 0; i < B.length; i++) { const P = B[i], Q = B[(i + 1) % B.length], ex = (Q[0] - P[0]) * zn, ey = (Q[1] - P[1]) * zn, d = ex * n[1] - ey * n[0], c = ex * (p[1] - P[1]) - ey * (p[0] - P[0]); if (Math.abs(d) < 1e-9) { if (c < -1e-6) { von = true; break; } continue; } const t = -c / d; if (d > 0) a = Math.max(a, t); else b = Math.min(b, t); } if (!von && b - a > 1e-6) I.push([a, b]); }
  I.sort((x, y) => x[0] - y[0]); const out = []; for (const [a, b] of I) { const z = out[out.length - 1]; if (z && a <= z[1] + 0.1) z[1] = Math.max(z[1], b); else out.push([a, b]); } return out;
}
// os kusa dreva: najdlhšia hrana dáva smer, šírka je naprieč
function osDreva(B) { let naj = null; B.forEach((P, i) => { const e = odcitaj(B[(i + 1) % B.length], P), L = dlzka(e); if (!naj || L > naj.L) naj = {L, u: jednotkovy(e)}; }); const {u} = naj, n = [-u[1], u[0]], S = B.map(q => skalar(q, u)), N = B.map(q => skalar(q, n)); return {u, n, s0: Math.min(...S), s1: Math.max(...S), n0: Math.min(...N), n1: Math.max(...N)}; }

export function sponky(kus, drevo, {okraj, pole, hrana} = SPONKY) {
  const body = [], [x0, y0, x1, y1] = kus.r, blizko = (x, y, d) => body.some(q => Math.abs(q[0] - x) < d && Math.abs(q[1] - y) < d), O = drevo.filter(d => { const m = medze(d.B); return m[0] < x1 && m[2] > x0 && m[1] < y1 && m[3] > y0; }).map(d => ({...osDreva(d.B), casti: [d.B]}));
  for (const T of O) { const rady = new Map(), U = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].map(q => skalar(q, T.u)), koniec = Math.min(T.s1, Math.max(...U) + KROK);      // rad = kde na šírke dreva sponky idú: kľúč → {na (poloha naprieč), okraj, S: [po dĺžke…]}; dlhé drevo sa prejde len pod doskou
    for (let s = T.s0 + KROK / 2 + KROK * Math.max(0, Math.floor((Math.min(...U) - T.s0) / KROK) - 1); s < koniec; s += KROK) { const p = [T.u[0] * s, T.u[1] * s], D = rezKusa(T, p, T.n)[0]; if (!D) continue; for (const [a, b] of rezKusa(kus, p, T.n)) { const l = Math.max(a, D[0]), h = Math.min(b, D[1]); if (h - l < 8) continue;
        const L = []; if (a > D[0] - SKORO) L.push(['l', l + Math.min(hrana, (h - l) / 2), true]); if (b < D[1] + SKORO) L.push(['h', h - Math.min(hrana, (h - l) / 2), true]); if (L.length === 2 && h - l < 3 * hrana) L.splice(0, 2, ['l', (l + h) / 2, true]); if (!L.length) L.push(['s', (l + h) / 2, false]);
        for (const [k, na, kraj] of L) (rady.get(k) || rady.set(k, {okraj: kraj, S: []}).get(k)).S.push([s, na]); } }
    for (const {okraj: kraj, S} of rady.values()) for (let i = 0; i < S.length;) { let j = i; while (j + 1 < S.length && S[j + 1][0] - S[j][0] < KROK * 1.5 && Math.abs(S[j + 1][1] - S[j][1]) < 30) j++; const od = S[i][0] - KROK / 2 + OD_ROHU, po = S[j][0] + KROK / 2 - OD_ROHU, od0 = i, na = s => S[Math.max(od0, Math.min(j, od0 + Math.round((s - S[od0][0]) / KROK)))][1]; i = j + 1; if (po < od) continue;
      const n = Math.max(1, Math.ceil((po - od) / (kraj ? okraj : pole))); for (let k = 0; k <= n; k++) { const s = od + (po - od) * k / n, c = na(s), x = T.u[0] * s + T.n[0] * c, y = T.u[1] * s + T.n[1] * c; if (!blizko(x, y, OD_ROHU)) body.push([Math.round(x), Math.round(y), kraj]); } } }
  return {body, bez: nepodlozene(kus, O)};
}
// časti okraja dosky, pod ktorými nie je drevo (vodorovný styk bez podložky, koniec dosky mimo stojky)
function nepodlozene(kus, O) {
  const out = []; for (const [P, Q] of kus.hrany) { const L = dlzka(odcitaj(Q, P)); if (L < NAJUZSI) continue; const u = jednotkovy(odcitaj(Q, P)), n = [-u[1], u[0]], m = Math.max(1, Math.round(L / KROK)), stred = [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2], dnu = [1, -1].find(z => kus.casti.some(B => rezKusa({casti: [B]}, [stred[0] + n[0] * z * 2, stred[1] + n[1] * z * 2], u).some(([a, b]) => a < 0 && b > 0))) || 1; let od = null;
    for (let i = 0; i <= m; i++) { const t = L * (i + 0.5) / m, X = [P[0] + u[0] * t + n[0] * dnu * 12, P[1] + u[1] * t + n[1] * dnu * 12], je = i === m || O.some(T => rezKusa(T, X, T.n).some(([a, b]) => a <= 0 && b >= 0)); if (!je && od == null) od = L * i / m; if (je && od != null) { const po = L * i / m; if (po - od > 100) out.push([[P[0] + u[0] * od, P[1] + u[1] * od], [P[0] + u[0] * po, P[1] + u[1] * po]]); od = null; } } }
  return out;
}

// rozmer na výkres a do výkazu: čo sa nereže, je celý rozmer dosky (škára je medzi doskami, nie odrezaná)
export function rozmerKusa({r}, {f, vod = false, skara = SKARA}) { const cely = (v, d) => v > d - skara - 1 ? d : v, [w, h] = vod ? [f[1], f[0]] : f; return [cely(r[2] - r[0], w), cely(r[3] - r[1], h)]; }
// rovnaké kusy: rozmer a tvar od ľavého dolného rohu
export function tvarKusa(k, F) {
  const D = F.vod ? [F.f[1], F.f[0]] : F.f, R = rozmerKusa(k, F).map(Math.round); if (k.casti.length === 1 && k.casti[0].length === 4 && Math.abs(k.m2 * 1e6 - (k.r[2] - k.r[0]) * (k.r[3] - k.r[1])) < 100) return R.join('×');
  const od = i => { const a = k.r[i], b = k.r[i + 2]; return R[i] === D[i] ? v => v - a < E ? 0 : b - v < E ? D[i] : Math.round(v - k.roh[i]) : v => Math.round(v - a); }, x = od(0), y = od(1);      // strana, ktorá sa nereže, od kraja dosky
  return JSON.stringify(k.hrany.map(h => h.map(q => [x(q[0]), y(q[1])]).sort((a, b) => a[0] - b[0] || a[1] - b[1])).sort((a, b) => a[0][0] - b[0][0] || a[0][1] - b[0][1] || a[1][0] - b[1][0] || a[1][1] - b[1][1]));
}
