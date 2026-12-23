// Rovnomerne rozmiestnené uzly výplne (23. 12. používateľ: „chýbala funkcia, napríklad nejako vedieť rovnomerne rozmiestniť diagonály“).
//   Na mieste ostanú zlomy pásov a podpery; pri časti prútov aj jej krajné uzly, pri celej výplni sú krajom horného pásu jeho konce. Uzly medzi nimi dostanú rovnaké vzdialenosti. Zvislý prút ostane zvislý – jeho dolný uzol ide s horným a delí dolný pás ako pevný bod.
// Vlastník: tento súbor (čistý výpočet); zvonka rozmiestni(P (výplň, f medzi obrysmi stien), W, I (poradia prútov), {h: [s…], d: [s…]} (zlomy a podpery), cele (všetky prúty)) → nová výplň | null (niet čo posunúť).
import {bodKonca, NA_UZLE} from './pruty.js';

const TOL = 3;      // mm: ten istý uzol, zvislý prút
const PAS = {hs: 'h', dv: 'd'};
export function rozmiestni(P, W, I, pevne, cele) {
  const D = {...W, F: W.N}, s = k => bodKonca(k, D)[0], U = {hs: [], dv: []}, moje = new Set(I), uzol = k => PAS[k[1]] && U[k[1]].find(u => Math.abs(u.s - s(k)) <= TOL), pri = (L, x) => L.some(q => Math.abs(q - x) <= NA_UZLE);
  P.forEach((p, i) => { if (!moje.has(i) || p.d) return; for (const c of ['a', 'b']) if (PAS[p[c][1]] && !uzol(p[c])) U[p[c][1]].push({s: s(p[c]), nove: null}); }); for (const L of Object.values(U)) L.sort((a, b) => a.s - b.s);
  const drz = u => { if (u && u.nove == null) u.nove = u.s; }; U.hs.concat().forEach(u => pri(pevne.h, u.s) && drz(u)); U.dv.forEach(u => pri(pevne.d, u.s) && drz(u)); if (!cele) for (const L of Object.values(U)) { drz(L[0]); drz(L[L.length - 1]); } else { drz(U.dv[0]); drz(U.dv[U.dv.length - 1]); }
  const zvisle = P.filter((p, i) => moje.has(i) && !p.d && PAS[p.a[1]] && PAS[p.b[1]] && p.a[1] !== p.b[1] && Math.abs(s(p.a) - s(p.b)) <= TOL).map(p => [p.a, p.b].sort((a, b) => (a[1] < b[1]) - (a[1] > b[1])).map(uzol)); for (const [h, d] of zvisle) if (d.nove != null) h.nove = d.nove;      // [horný, dolný]
  // voľné uzly medzi dvoma pevnými na rovnaké polia
  const rozloz = (L, kraje) => { const B = [...kraje.map(q => ({s: q, nove: q})), ...L].sort((a, b) => a.s - b.s); for (let i = 0; i < B.length; i++) { if (B[i].nove != null) continue; let j = i; while (j < B.length && B[j].nove == null) j++; const [a, b] = [B[i - 1], B[j]]; if (a && b) for (let k = i; k < j; k++) B[k].nove = a.nove + (b.nove - a.nove) * (k - i + 1) / (j - i + 1); i = j; } L.forEach(u => { if (u.nove == null) u.nove = u.s; }); };
  rozloz(U.hs, cele ? [W.S0, W.S1, ...pevne.h.filter(q => !pri(U.hs.map(u => u.s), q))] : []); for (const [h, d] of zvisle) if (d.nove == null) d.nove = h.nove; rozloz(U.dv, []);
  if (![...U.hs, ...U.dv].some(u => Math.abs(u.nove - u.s) > 0.5)) return null; const f = x => (x - W.N[0]) / (W.N[1] - W.N[0]), kon = k => { const u = uzol(k); return u ? [f(u.nove), ...k.slice(1)] : k; }; return P.map(p => p.d ? p : {...p, a: kon(p.a), b: kon(p.b)});
}
