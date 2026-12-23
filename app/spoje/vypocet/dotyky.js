// Kde sa kusy modelu naozaj dotýkajú: dvojica telies s plochou dotyku (alebo hranou, keď drevo leží šikmo na druhom). Medzera do BLIZKO sa ráta tiež, ale vie sa o nej.
//   dotyk {a, b (kusy; a leží na b alebo na ňom končí), n (kolmica dotyku od b k a), c (stred), o (obal), r: [v pôdoryse, druhý rozmer] (veľkosť dotyku, mm), medzera (mm, 0 = dotýkajú sa)}
// Vlastník: tento súbor (KNOW-HOW, časom na server); zvonka dotyky(kusy) → [dotyk], DOTYK, BLIZKO (mm).
import {vrcholy, obal, vedla, odstup, skal, vekt, jedn, vnutri} from './priestor.js';

export const DOTYK = 3, BLIZKO = 15;      // mm: do DOTYK sa berie ako dotyk (zaokrúhlenie), do BLIZKO ako miesto s medzerou
const PLOCHA = 12, HRANA = 30, VZOREC = 1500;      // mm: užší dotyk je len roh; dotyk hranou musí byť aspoň taký dlhý; veľkosť políčka na hľadanie susedov
// kto je na kom, keď ležia vedľa seba: skorší v poradí je ten, čo sa pripája (námetok na väzník, krokva na nárožnú krokvu)
const PORADIE = ['GL', 'W', 'KR', 'K', 'N', 'NK', 'UK', 'PN', 'P', 'V', 'PR', 'ST', 'DS', 'NO', 'SL', 'POM', 'STENA', 'ZAKLAD'], poradie = k => { const i = PORADIE.indexOf(k.skup); return i < 0 ? 10.5 : i; };
const odKonca = (k, c) => { if (k.zvisly) return Math.min(c[2] - k.o[2][0], k.o[2][1] - c[2]); const t = (c[0] - k.P[0]) * k.u[0] + (c[1] - k.P[1]) * k.u[1]; return Math.min(t - k.S[0], k.S[1] - t); };
export const KONIEC = 150;      // mm: dotyk tak blízko konca kusa = kus tam končí
export const konci = (k, c) => odKonca(k, c) < KONIEC;

function dotyk(a, b) {
  const {d, n} = odstup(a.R, a.v, b.R, b.v); if (d > BLIZKO || !n) return null;
  const e = Math.max(DOTYK / 2, d / 2 + 0.75), P = vrcholy(a.R.concat(b.R), e); if (P.length < 4) return null;
  const o = obal(P), t = Math.abs(n[2]) > 0.95 ? [a.u[0], a.u[1], 0] : jedn(vekt([0, 0, 1], n)), w = jedn(vekt(n, t)), roz = v => { let x = Infinity, y = -Infinity; for (const p of P) { const q = skal(p, v); if (q < x) x = q; if (q > y) y = q; } return y - x; };
  const r = [roz(t), roz(w)], c = o.map(q => (q[0] + q[1]) / 2), uzky = Math.min(...r); if (Math.max(...r) < HRANA) return null; if (uzky < PLOCHA + e && !naHrane(a, b, c, n)) return null;
  // vrchný je na spodnom; vedľa seba ten, čo sa pripája, medzi rovnakými ten, ktorého čelo sa dotýka
  const celo = k => Math.abs(k.u[0] * n[0] + k.u[1] * n[1]), otoc = Math.abs(n[2]) > 0.5 ? n[2] < 0 : poradie(a) !== poradie(b) ? poradie(a) > poradie(b) : Math.abs(celo(a) - celo(b)) > 0.05 ? celo(b) > celo(a) : a.ref > b.ref || (a.ref === b.ref && a.i > b.i);
  return {...(otoc ? {a: b, b: a, n: [-n[0], -n[1], -n[2]]} : {a, b, n}), c, o, r, medzera: d > DOTYK ? Math.round(d) : 0};
}
// šikmé drevo na hrane druhého (krokva na rovnom páse alebo na pomúrnici): dotyk je len čiara – platí, keď je jedno naozaj nad druhým
const naHrane = (a, b, c, n) => Math.abs(n[2]) > 0.3 && [[a, b], [b, a]].some(([h, s]) => vnutri(h.R, [c[0], c[1], c[2] + 8], 1) && vnutri(s.R, [c[0], c[1], c[2] - 8], 1));

const smie = (a, b) => (a.id !== b.id || (a.vnutro && a.i !== b.i)) && !(a.skup === 'ZAKLAD' && !stojiNaZaklade(b)) && !(b.skup === 'ZAKLAD' && !stojiNaZaklade(a)), stojiNaZaklade = k => k.skup === 'DS' || k.skup === 'SL';
export function dotyky(K) {
  const G = new Map(), out = [], bolo = new Set(), velke = [];
  K.forEach((k, i) => { const [x, y] = k.o, X0 = Math.floor((x[0] - BLIZKO) / VZOREC), X1 = Math.floor((x[1] + BLIZKO) / VZOREC), Y0 = Math.floor((y[0] - BLIZKO) / VZOREC), Y1 = Math.floor((y[1] + BLIZKO) / VZOREC); if (k.skup === 'ZAKLAD') { velke.push(i); return; }
    for (let p = X0; p <= X1; p++) for (let q = Y0; q <= Y1; q++) { const s = p + ',' + q; (G.get(s) || G.set(s, []).get(s)).push(i); } });
  const skus = (i, j) => { const a = K[i], b = K[j]; if (!smie(a, b) || vedla(a.o, b.o, BLIZKO)) return; const s = i < j ? i * 1e5 + j : j * 1e5 + i; if (bolo.has(s)) return; bolo.add(s); const d = dotyk(a, b); if (d) out.push(d); };
  for (const L of G.values()) for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) skus(L[i], L[j]);
  for (const z of velke) K.forEach((_, i) => { if (i !== z) skus(i, z); });
  return out;
}
