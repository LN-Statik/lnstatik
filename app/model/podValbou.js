// Horný pás väzníka pod valbou: vodorovný pás (na dome, ktorý nie je pravouhlý, mierne šikmý ako strecha nad ním) leží nižšie o krokvu, ktorá cezeň prejde, a šikmé pásy idú ponad jeho kraje až po nárožie (zmerané na výrobných výkresoch).
// Vlastník: tento súbor (čistá geometria v reze); zvonka znizena(U) → {C: lomená čiara hornej hrany, spicky: [{s, z (kde by sa stretli strechy), uzol: [s, z], vlavo (šikmý pás je vľavo), k, q}]} (U = [od, do, sklon, posun, o koľko nižšie, je nižšie o krokvu?, je pod valbou?]; špička = šikmý pás stúpa k vodorovnému pod valbou; pod hrebeňom nie je),
//   orezVyskou(C, z) (tá istá čiara, ak je celá nižšie), dlhsiPas(B, špička, výška pásu, vpravo, P, u, t, smer nárožia) → {B, rez}, obdlznikPasu(B, vlavo, vpravo) (vodorovný pás na koncoch so špičkou bez pokosu) a kratsiPas(B, špička, výška šikmého pásu).
import {plus, orez, vektorovy} from './rovina.js';
import {dlzkaUkosu, rovinaRezu} from './ukosy.js';

const ROVNAKO = 1, ROVINA = 1e-6;      // mm; sklon, ktorý je ešte vodorovný
export function znizena(U) {
  const z = (x, s) => x[2] * s + x[3] - x[4], od = U[0][0], po = U[U.length - 1][1], L = U.slice(); let X;
  // rôzne znížené úseky sa stretnú v priesečníku svojich čiar (pri úžľabí, kde pás klesá k vodorovnému, je to za zlomom strechy), rovnako znížené v zlome
  const styk = (a, b) => (Math.abs(a[4] - b[4]) > ROVNAKO || a[1] !== b[0]) && Math.abs(a[2] - b[2]) > ROVINA ? (b[3] - b[4] - a[3] + a[4]) / (a[2] - b[2]) : (a[1] + b[0]) / 2;
  for (;;) { X = L.slice(1).map((b, i) => styk(L[i], b)); const d = L.map((_, i) => (i < X.length ? X[i] : po) - (i ? X[i - 1] : od)), i = d.indexOf(Math.min(...d)); if (d[i] >= 1 || L.length < 2) break; L.splice(i, 1); }      // úsek, na ktorý medzi susedmi neostalo miesto, sa vynechá
  const C = [[od, z(L[0], od)], ...X.map((x, i) => [x, Math.min(z(L[i], x), z(L[i + 1], x))]), [po, z(L[L.length - 1], po)]];
  // špička: šikmý pás stúpa k nižšie položenému vodorovnému a presiahne ho až po zlom strechy
  const spicky = X.flatMap((x, i) => { const [a, b] = [L[i], L[i + 1]], vlavo = b[4] > a[4], m = vlavo ? a : b, v = vlavo ? b : a, s = vlavo ? a[1] : b[0]; return Math.abs(a[4] - b[4]) > ROVNAKO && (v[5] || v[6] && Math.abs(v[2]) < ROVINA) && (vlavo ? m[2] - Math.max(0, v[2]) > ROVINA : m[2] - Math.min(0, v[2]) < -ROVINA) ? [{s, z: z(m, s), uzol: C[i + 1], vlavo, k: m[2], q: m[3] - m[4]}] : []; });
  return {C, spicky};
}
export function orezVyskou(C, z) {
  if (Math.max(...C.map(p => p[1])) <= z + ROVNAKO) return C; const out = [];
  C.forEach((p, i) => { const a = C[i - 1]; if (a && (a[1] - z) * (p[1] - z) < 0) { const f = (z - a[1]) / (p[1] - a[1]); out.push([a[0] + (p[0] - a[0]) * f, z]); } if (p[1] <= z || !i || i === C.length - 1) out.push([p[0], Math.min(p[1], z)]); });
  return out.filter((p, i, A) => !i || p[0] - A[i - 1][0] > 1e-6);
}
// kus pásu B = [dole vľavo, dole vpravo, hore vpravo, hore vľavo] (tvarVaznika.js); mení sa len koniec pri špičke, druhý koniec si nechá svoj styk so susedom
export function dlhsiPas([dl, dp, hp, hl], {s, k, q}, v, vpravo, P, u, t, smer) {
  const zn = vpravo ? 1 : -1, sin = smer ? Math.abs(vektorovy(u, smer)) : 0, bok = sin > 0.2 ? s - zn * t / 2 / sin : s, S = sin > 0.2 ? bok + zn * dlzkaUkosu(t, u, smer) : s, dole = [S, k * S + q - v * Math.hypot(1, k)], hore = [S, k * S + q];
  return {B: vpravo ? [dl, dole, hore, hl] : [dole, dp, hp, hore], rez: sin > 0.2 ? rovinaRezu(plus(P, u, bok), smer, plus(P, u, (vpravo ? hl : hp)[0])) : null};
}
export function obdlznikPasu([dl, dp, hp, hl], vlavo, vpravo) { const a = Math.min(dl[0], hl[0]), b = Math.max(dp[0], hp[0]), k = (hp[1] - hl[1]) / (hp[0] - hl[0]) || 0, po = ([s, z], kam, ano) => ano ? [kam, z + k * (kam - s)] : [s, z]; return [po(dl, a, vlavo), po(dp, b, vpravo), po(hp, b, vpravo), po(hl, a, vlavo)]; }
export const kratsiPas = (B, {k, q}, v) => orez(B, -k, 1, -(q - v * Math.hypot(1, k)));      // časť pod spodnou hranou šikmého pásu
