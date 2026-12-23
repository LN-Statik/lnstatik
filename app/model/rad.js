// Rad rovnobežných kusov (väzníky, väzby, nosníky): polohy podľa rozostupu, čiary radu a rozostup hotových kusov.
//   rozostup = číslo, alebo zoznam polí za sebou [1000, 840, 840…] (píše sa „1000 5x840 1000“; posledné pole sa opakuje). Skutočné strechy majú rady skoro vždy z dvoch – troch rôznych polí.
//   zvyšok dĺžky: 'koniec' = posledné pole kratšie · 'stred' = rovnaké polia od oboch krajov, zvyšok v strede · 'rovno' = rovnaké polia najviac po rozostupe
// Vlastník: tento súbor (čistý výpočet); zvonka polohy(D, {roz, koniec, zvysok}, t) → [0…D], radVazieb(a, b, K, roz, koniec, t, zvysok?) → [[a, b]…], novyRozostup(W, roz) (mení prvky na mieste), rozostup(W) → číslo | null (rôzny) | undefined (nie je rad), medzery(W) → [mm…], citajRozostup(text) → číslo | zoznam | null, pisRozostup(číslo | zoznam) → text.
import {odcitaj, jednotkovy, kolmy, plus, skalar, vektorovy} from './rovina.js';

const NAJVIAC = 400;      // polí v jednom zozname
const pole = (roz, i) => Array.isArray(roz) ? roz[Math.min(i, roz.length - 1)] : roz;

// polohy kusov na dĺžke D: prvý na 0; t = hrúbka kusu (bližšie pri sebe nemôžu byť). Bez rozostupu len prvý a posledný
export function polohy(D, {roz, koniec = false, zvysok = 'koniec'}, t) {
  if (D < t) return [0]; if (!roz) return [0, D]; const n = Math.max(1, Math.ceil(D / pole(roz, 0) - 1e-6)), jedno = !Array.isArray(roz) || roz.length === 1, P = [0];
  if (jedno && (zvysok === 'rovno' || (zvysok === 'stred' && n < 3))) return Array.from({length: n + 1}, (_, i) => D * i / n);
  if (jedno && zvysok === 'stred') { const r = pole(roz, 0); let m = n % 2 ? 1 : 2; if (m === 1 && D - (n - 1) * r < r / 2) m = 3; const kraj = (n - m) / 2, x = (D - (n - m) * r) / m; for (let i = 0; i < n; i++) P.push(P[i] + (i < kraj || i >= n - kraj ? r : x)); return P; }
  for (let i = 0, x = pole(roz, 0); x <= D + 1; x += pole(roz, ++i)) P.push(x);
  if (koniec && D - P[P.length - 1] >= t) P.push(D); return P;
}
// rovnobežné čiary od prvej a→b po bod K
export function radVazieb(a, b, K, roz, koniec, t, zvysok = 'koniec') {
  const u = jednotkovy(odcitaj(b, a)), n = kolmy(u), d = vektorovy(u, odcitaj(K, a)), zn = Math.sign(d) || 1, r = q => q.map(Math.round); return polohy(Math.abs(d), {roz, koniec, zvysok}, t).map(x => [r(plus(a, n, zn * x)), r(plus(b, n, zn * x))]);
}

const zoradene = W => { const n = kolmy(jednotkovy(odcitaj(W[0].b, W[0].a))); return {n, Z: W.map(p => [skalar(odcitaj(p.a, W[0].a), n), p]).sort((x, y) => x[0] - y[0])}; }, jeRad = W => { if (W.length < 2) return false; const u = jednotkovy(odcitaj(W[0].b, W[0].a)); return W.every(p => Math.abs(vektorovy(u, jednotkovy(odcitaj(p.b, p.a)))) <= 1e-3); };
// rovnobežné kusy W (prvky) na nový rozostup – prvý ostáva; mení prvky na mieste
export function novyRozostup(W, roz) {
  const {n, Z} = zoradene(W), r = q => q.map(Math.round); if (Z[Z.length - 1][1] === W[0]) Z.reverse();      // kreslené opačným smerom
  const zn = Z.length > 1 && Z[1][0] < Z[0][0] ? -1 : 1; let x = 0; Z.forEach(([d, p], i) => { const o = Z[0][0] + zn * x - d; p.a = r(plus(p.a, n, o)); p.b = r(plus(p.b, n, o)); x += pole(roz, i); });
}
export const medzery = W => { const {Z} = zoradene(W), D = Z.slice(1).map((z, i) => Math.round(z[0] - Z[i][0])); return Z[Z.length - 1][1] === W[0] ? D.reverse() : D; };
export function rozostup(W) { if (!jeRad(W)) return undefined; const R = medzery(W); return R.every(r => Math.abs(r - R[0]) <= 1) ? R[0] : null; }

// zápis: „950“ · „1000 5x840 1000“ (aj ×, * a oddelené +)
export function citajRozostup(text) {
  const T = String(text).trim().replace(/\s*([x×*])\s*/gi, 'x').split(/[\s+;]+/).filter(Boolean), out = []; if (!T.length) return null;
  for (const q of T) { const z = /^(?:(\d{1,3})x)?(\d+(?:[.,]\d+)?)$/i.exec(q); if (!z) return null; const v = parseFloat(z[2].replace(',', '.')), n = z[1] ? +z[1] : 1; if (!(v >= 1) || n < 1 || out.length + n > NAJVIAC) return null; for (let i = 0; i < n; i++) out.push(v); }
  return out.every(v => v === out[0]) && out.length === 1 ? out[0] : out;
}
export function pisRozostup(roz) {
  if (roz == null) return ''; const L = [].concat(roz), G = []; for (const v of L) { const g = G[G.length - 1]; if (g && g.v === v) g.n++; else G.push({v, n: 1}); }
  const c = v => String(Math.round(v * 10) / 10).replace('.', ','); return G.map(g => g.n > 1 ? g.n + '×' + c(g.v) : c(g.v)).join(' ');
}
