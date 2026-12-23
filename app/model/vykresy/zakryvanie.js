// Poradie pri pohľade zhora: vyšší kus sa kreslí neskôr a zakryje nižší. Pri šikmých drevách nestačí jedna výška na kus (krokva je pri odkvape nižšie a pri hrebeni vyššie ako väznica) –
//   dva kusy sa porovnajú tam, kde sa v pôdoryse naozaj prekrývajú.
//   kus má casti (vypuklé mnohouholníky pôdorysu proti smeru hodín), hore(bod) → výška vrchu v bode pôdorysu a z (výška na zoradenie nezávislých kusov)
// Vlastník: tento súbor (čistý výpočet); zvonka casti(B) → vypuklé časti pôdorysu, odSpodu(kusy) → kusy v poradí kreslenia, spolocnyBod(A, B) → bod spoločnej plochy | null, vnutri(casti, bod) → bool.
import {odcitaj, vektorovy, orez, plocha} from '../rovina.js';

const NAJMENEJ = 25, ROVNAKO = 0.2;      // mm²: menší prekryv je len dotyk; mm: rovnako vysoké kusy sa neporovnávajú
const vlavo = (a, b, p) => vektorovy(odcitaj(b, a), odcitaj(p, a));
export function casti(B) {      // vypuklý ostane, inak trojuholníky (odrezávanie uší)
  let P = (plocha(B) < 0 ? [...B].reverse() : B).filter((q, i, A) => Math.hypot(...odcitaj(q, A[(i + 1) % A.length])) > 0.01); const n = P.length; if (n < 3) return [];
  if (P.every((q, i) => vlavo(P[(i + n - 1) % n], q, P[(i + 1) % n]) >= -1)) return [P];
  const T = []; for (let k = 0; P.length > 3 && k < 1000; k++) { const m = P.length, i = P.findIndex((q, j) => { const a = P[(j + m - 1) % m], b = P[(j + 1) % m]; return vlavo(a, q, b) > 1e-6 && !P.some(r => r !== a && r !== q && r !== b && vlavo(a, q, r) >= 0 && vlavo(q, b, r) >= 0 && vlavo(b, a, r) >= 0); }); if (i < 0) break; T.push([P[(i + m - 1) % m], P[i], P[(i + 1) % m]]); P = P.filter((_, j) => j !== i); }
  return T.concat([P]);
}
const prienik = (A, C) => C.reduce((Q, p, i) => { if (Q.length < 3) return Q; const q = C[(i + 1) % C.length], e = odcitaj(q, p); return orez(Q, e[1], -e[0], e[0] * p[1] - e[1] * p[0]); }, A);
const stred = B => [B.reduce((s, p) => s + p[0], 0) / B.length, B.reduce((s, p) => s + p[1], 0) / B.length];
export const vnutri = (C, p, tol = 0.5) => C.some(B => B.every((a, i) => { const b = B[(i + 1) % B.length], e = odcitaj(b, a); return vektorovy(e, odcitaj(p, a)) >= -tol * Math.hypot(...e); }));
export function spolocnyBod(A, B) { for (const a of A) for (const b of B) { const Q = prienik(a, b); if (Q.length > 2 && Math.abs(plocha(Q)) > NAJMENEJ) return stred(Q); } return null; }

const ram = C => { const X = C.flat().map(q => q[0]), Y = C.flat().map(q => q[1]); return [Math.min(...X), Math.max(...X), Math.min(...Y), Math.max(...Y)]; };
export function odSpodu(K) {
  const R = K.map(k => ram(k.casti)), pod = K.map(() => []), I = K.map((_, i) => i).sort((a, b) => R[a][0] - R[b][0]);
  I.forEach((i, x) => { for (let y = x + 1; y < I.length; y++) { const j = I[y]; if (R[j][0] >= R[i][1]) break; if (R[j][2] >= R[i][3] || R[i][2] >= R[j][3]) continue;
    const q = spolocnyBod(K[i].casti, K[j].casti); if (!q) continue; const a = K[i].hore(q), b = K[j].hore(q); if (Math.abs(a - b) > ROVNAKO) (a > b ? pod[i] : pod[j]).push(a > b ? j : i); } });
  const hotove = new Uint8Array(K.length), out = [], daj = i => { if (hotove[i]) return; hotove[i] = 1; pod[i].forEach(daj); out.push(K[i]); };      // najprv všetko, čo je pod kusom; kruh (tri kusy navzájom cez seba) sa preruší
  K.map((_, i) => i).sort((a, b) => K[a].z - K[b].z || a - b).forEach(daj); return out;
}
