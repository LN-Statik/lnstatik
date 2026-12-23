// Kde sa kusy modelu naozaj dotýkajú: dvojica telies s plochou dotyku (alebo hranou, keď drevo leží šikmo na druhom). Medzera do BLIZKO sa ráta tiež, ale vie sa o nej.
//   dotyk {a, b (kusy; a leží na b alebo na ňom končí), n (kolmica dotyku od b k a), c (stred), o (obal), r: [v pôdoryse, druhý rozmer] (veľkosť dotyku, mm), medzera (mm, 0 = dotýkajú sa, záporná = idú cez seba), d (presná vzdialenosť, mm)}
// Vlastník: tento súbor (KNOW-HOW, časom na server); zvonka dotyky(kusy) → [dotyk], dotykMedzi(a, b) → dotyk | null, poradie(kus), konci(kus, bod), DOTYK, BLIZKO, KONIEC (mm).
import {vrcholy, obal, vedla, odstup, skal, vekt, jedn, vnutri} from './priestor.js';

export const DOTYK = 3, BLIZKO = 15, poradie = k => { const i = PORADIE.indexOf(k.skup); return i < 0 ? 10.5 : i; };      // mm: do DOTYK sa berie ako dotyk (zaokrúhlenie), do BLIZKO ako miesto s medzerou
const PLOCHA = 12, HRANA = 30, PRIENIK = 15, VZOREC = 1500, VELA = 2500;      // mm: užší dotyk je len roh; dotyk hranou musí byť aspoň taký dlhý; hlbšie zasahujú do seba len pri chybe modelu; veľkosť políčka na hľadanie susedov a koľko ich smie kus zabrať (väčší sa porovná so všetkými – omylom kilometrová stena výpočet nezastaví)
// kto je na kom, keď ležia vedľa seba a nie je to vidno: skorší v poradí je ten, čo sa pripája (námetok na väzník, krokva na nárožnú krokvu)
const PORADIE = ['GL', 'W', 'KR', 'K', 'N', 'NK', 'UK', 'PN', 'P', 'V', 'PR', 'VY', 'ST', 'DS', 'NO', 'SL', 'POM', 'STENA', 'ZAKLAD'];
const odKonca = (k, c) => { if (k.zvisly) return Math.min(c[2] - k.o[2][0], k.o[2][1] - c[2]); const t = (c[0] - k.P[0]) * k.u[0] + (c[1] - k.P[1]) * k.u[1]; return Math.min(t - k.S[0], k.S[1] - t); };
export const KONIEC = 150;      // mm: dotyk tak blízko konca kusa = kus tam končí
export const konci = (k, c) => odKonca(k, c) < KONIEC;

// treba vymeniť poradie? Vrchný leží na spodnom (šikmé drevo, ktoré zospodu končí čelom, je na ňom – pásik na väznici); inak ten, čo tam čelom končí, je na tom, čo ide ďalej; potom podľa poradia skupín
const naDoske = (k, x) => k.nad && x.skup === 'DS' && x.o[2][0] > k.o[2][1] - 1 && x.o[2][0] < k.nad.o[2][1] + BLIZKO ? k.nad : k;      // stena stojí na záklope
const celo = (k, n) => { const m = Math.hypot(k.os[0], k.os[1]); return Math.abs(n[2]) > 0.5 || m < 0.2 ? Math.abs(skal(k.os, n)) : Math.abs(k.os[0] * n[0] + k.os[1] * n[1]) / m; };      // pri zvislom styku v pôdoryse, aby nezáležalo na sklone strechy
function opacne(a, b, n) {
  const ca = celo(a, n), cb = celo(b, n), sikmo = v => v > 0.25 && v < 0.95, hore = n[2] > 0;      // n ide od b k a
  if (Math.abs(n[2]) > 0.95) { const [ch, cd] = hore ? [ca, cb] : [cb, ca]; return sikmo(cd) && ch < 0.1 ? hore : !hore; }
  if (Math.max(ca, cb) > 0.6 && Math.min(ca, cb) < 0.4) return cb > ca; if (Math.abs(n[2]) > 0.5) return !hore;
  if (poradie(a) !== poradie(b)) return poradie(a) > poradie(b); if (Math.abs(ca - cb) > 0.05) return cb > ca; return a.ref > b.ref || (a.ref === b.ref && a.i > b.i);
}
export function dotykMedzi(a0, b0) {
  const a = naDoske(a0, b0), b = naDoske(b0, a0);
  const {d, n} = odstup(a.R, a.v, b.R, b.v); if (d > BLIZKO || !n) return null;
  const e = Math.max(DOTYK / 2, d / 2 + 0.75), P = vrcholy(a.R.concat(b.R), e); if (P.length < 4) return null;
  const o = obal(P), t = Math.abs(n[2]) > 0.95 ? [a.u[0], a.u[1], 0] : jedn(vekt([0, 0, 1], n)), w = jedn(vekt(n, t)), roz = v => { let x = Infinity, y = -Infinity; for (const p of P) { const q = skal(p, v); if (q < x) x = q; if (q > y) y = q; } return y - x; };
  const r = [roz(t), roz(w)], c = o.map(q => (q[0] + q[1]) / 2), uzky = Math.min(...r); if (Math.max(...r) < HRANA) return null; if (uzky < PLOCHA + e && !naHrane(a, b, c, n, 8 + Math.max(0, d))) return null;
  const otoc = opacne(a, b, n);
  return {...(otoc ? {a: b, b: a, n: [-n[0], -n[1], -n[2]]} : {a, b, n}), c, o, r, medzera: d > DOTYK || d < -PRIENIK ? Math.round(d) : 0, d: Math.max(0, d)};
}
// šikmé drevo na hrane druhého (krokva na rovnom páse alebo na pomúrnici): dotyk je len čiara – platí, keď je jedno naozaj nad druhým
const naHrane = (a, b, c, n, o) => Math.abs(n[2]) > 0.3 && [[a, b], [b, a]].some(([h, s]) => vnutri(h.R, [c[0], c[1], c[2] + o], 1) && vnutri(s.R, [c[0], c[1], c[2] - o], 1));

const smie = (a, b) => (a.id !== b.id || (a.vnutro && a.i !== b.i)) && !(a.skup === 'ZAKLAD' && !stojiNaZaklade(b)) && !(b.skup === 'ZAKLAD' && !stojiNaZaklade(a)), stojiNaZaklade = k => k.skup === 'DS' || k.skup === 'SL';
export function dotyky(K) {
  const G = new Map(), out = [], bolo = new Set(), velke = [];
  K.forEach((k, i) => { const [x, y] = k.o, X0 = Math.floor((x[0] - BLIZKO) / VZOREC), X1 = Math.floor((x[1] + BLIZKO) / VZOREC), Y0 = Math.floor((y[0] - BLIZKO) / VZOREC), Y1 = Math.floor((y[1] + BLIZKO) / VZOREC); if (k.skup === 'ZAKLAD' || (X1 - X0 + 1) * (Y1 - Y0 + 1) > VELA) { velke.push(i); return; }
    for (let p = X0; p <= X1; p++) for (let q = Y0; q <= Y1; q++) { const s = p + ',' + q; (G.get(s) || G.set(s, []).get(s)).push(i); } });
  const skus = (i, j) => { const a = K[i], b = K[j]; if (!smie(a, b) || vedla((a.nad || a).o, (b.nad || b).o, BLIZKO)) return; const s = i < j ? i * 1e5 + j : j * 1e5 + i; if (bolo.has(s)) return; bolo.add(s); const d = dotykMedzi(a, b); if (d) out.push(d); };
  for (const L of G.values()) for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) skus(L[i], L[j]);
  for (const z of velke) K.forEach((_, i) => { if (i !== z) skus(i, z); });
  return out;
}
