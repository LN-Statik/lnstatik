// Kóty spolu (22. 12. používateľ: „ako stavebná… čiary nejdú cez seba… 250 mm od seba… reťazovo… začať presne v tej výške“).
//   pomocneKot(koty)  – slabé čiary k bodom tak, aby nešli cez iné kóty: spoločný bod má jednu čiaru, cez cudziu čiaru a číslo je medzera → Map(id → [[a, b]…])
//   sCislami(koty)    – čísla, ktoré sa medzi čiarky svojej kóty nezmestia, idú vyššie, aby sa neprekrývali → tie isté kóty, posunuté majú hore = o koľko radov (kreslí castiKoty)
//   uroven(…)         – výška novej kóty: na úrovni inej rovnobežnej kóty, o rozostup od nej, alebo násobok rozostupu od kótovaných bodov
//   vlozBod(…)        – ďalší bod reťaze: mimo reťaze pribudne kóta od najbližšieho konca, vnútri sa kóta rozdelí
//   vyrovnaj(p)       – bod polohy do stredu čiary kóty
//   rad(…), odstup(p), upravKotu(…), zmenSmer(…) – úpravy hotovej kóty (22. 12. používateľ: „chcem ju vedieť aj upraviť dodatočne“): kóty v jednom rade držia spolu
// Vlastník: tento súbor (čisté výpočty, mm); tvar jednej kóty je v kresbaTvary.js (castiKoty, osKoty).
import {castiKoty, osKoty, sirkaTextu} from './kresbaTvary.js';
import {odcitaj, plus, skalar, vektorovy, dlzka, jednotkovy} from './rovina.js';

const MEDZERA = 0.4;      // medzera v slabej čiare okolo cudzej kóty (× výška písma)
// intervaly I bez úseku [a, b]
const bez = (I, a, b) => I.flatMap(([x, y]) => b <= x || a >= y ? [[x, y]] : [[x, a], [b, y]].filter(([p, q]) => q - p > 1));

export function pomocneKot(koty) {
  const D = koty.map(p => ({id: p.id, vp: p.vp || 150, ...castiKoty(p)})), out = new Map(D.map(d => [d.id, []])), hotove = [];
  const S = D.flatMap(d => d.pomocne.map(s => ({d, s, L: dlzka(odcitaj(s[1], s[0]))}))).sort((x, y) => x.L - y.L);      // od najkratšej: bližšia kóta má čiaru k bodu, vzdialenejšia po ňu
  for (const {d, s: [P, Q], L} of S) {
    const v = jednotkovy(odcitaj(Q, P)), t = X => skalar(odcitaj(X, P), v), mimo = X => Math.abs(vektorovy(v, odcitaj(X, P))); let I = [[0, L]];
    for (const [a, b] of hotove.concat(D.filter(o => o !== d).flatMap(o => o.znacky))) if (mimo(a) < 1 && mimo(b) < 1) I = bez(I, Math.min(t(a), t(b)), Math.max(t(a), t(b)));      // tá istá priamka
    for (const o of D) { if (o === d) continue; const m = o.vp * MEDZERA;
      const [A, B] = o.hlavna, x = vektorovy(v, odcitaj(A, P)), y = vektorovy(v, odcitaj(B, P));
      if (x * y < 0) { const X = t(plus(A, odcitaj(B, A), x / (x - y))); I = bez(I, X - m, X + m); }      // cez čiaru inej kóty
      const T = priecka(o.ramText, P, v); if (T) I = bez(I, T[0] - m / 2, T[1] + m / 2); }      // cez číslo inej kóty
    out.get(d.id).push(...I.map(([a, b]) => [plus(P, v, a), plus(P, v, b)])); hotove.push([P, Q]);
  }
  return out;
}
// čísla v jednom rade (tá istá čiara a smer): kto sa zmestí, je pri čiare, ostatné v najbližšom voľnom rade nad ňou (23. 12. používateľ: „dávaj pozor, aby sa nezakrývali“)
const PRI_CISLE = 0.35, NAJVIAC_RADOV = 4;      // × výška písma: voľné miesto okolo čísla
export function sCislami(koty, sirka = sirkaTextu) {
  const G = new Map(), out = new Map(); for (const p of koty) { const {u, c} = osKoty(p), zn = u[0] < -1e-9 || Math.abs(u[0]) < 1e-9 && u[1] < 0 ? -1 : 1, k = [Math.round(zn * u[0] * 1e4), Math.round(zn * u[1] * 1e4), Math.round(zn * c)].join('|'), T = [0, 1].map(i => zn * skalar(p.body[i], u)), vp = p.vp || 150, w = sirka(castiKoty(p, sirka).text.t, vp); (G.get(k) || G.set(k, []).get(k)).push({id: p.id, s: (T[0] + T[1]) / 2, w, vp, zmesti: w + vp * PRI_CISLE <= Math.abs(T[1] - T[0])}); }
  for (const L of G.values()) { const rady = [[]], volne = (r, q) => !(rady[r] || []).some(o => Math.abs(o.s - q.s) < (o.w + q.w) / 2 + q.vp * PRI_CISLE); for (const q of L.filter(q => q.zmesti)) rady[0].push(q); for (const q of L.filter(q => !q.zmesti).sort((a, b) => a.s - b.s)) { let r = 1; while (r < NAJVIAC_RADOV && !volne(r, q)) r++; (rady[r] = rady[r] || []).push(q); out.set(q.id, r); } }
  return out.size ? koty.map(p => out.has(p.id) ? {...p, hore: out.get(p.id)} : p) : koty;
}
// kde priamka P + t·v prechádza vypuklým mnohouholníkom R: [t0, t1] alebo null
function priecka(R, P, v) {
  const T = []; for (let i = 0; i < R.length; i++) { const A = R[i], B = R[(i + 1) % R.length], x = vektorovy(v, odcitaj(A, P)), y = vektorovy(v, odcitaj(B, P)); if ((x < 0) !== (y < 0)) T.push(skalar(odcitaj(plus(A, odcitaj(B, A), x / (x - y)), P), v)); }
  return T.length > 1 ? [Math.min(...T), Math.max(...T)] : null;
}

// p = nová kóta s polohou pod kurzorom; blizko(c) = vzdialenosť úrovne c od kurzora (px); px = dosah → {c, zdroj: bod inej kóty | null} alebo null
export function uroven(koty, p, roz, blizko, px) {
  const {u, n, c: cK} = osKoty(p), rozsah = q => { const T = [skalar(q.body[0], u), skalar(q.body[1], u)]; return [Math.min(...T), Math.max(...T)]; }, [t0, t1] = rozsah(p);
  const vyber = L => L.map(x => ({...x, d: blizko(x.c)})).filter(x => x.d <= px).sort((x, y) => x.d - y.d)[0] || null;
  const ine = koty.filter(q => Math.abs(vektorovy(u, osKoty(q).u)) < 1e-3).flatMap(q => {
    const E = castiKoty(q).konce, zdroj = E.sort((a, b) => dlzka(odcitaj(a, p.body[2])) - dlzka(odcitaj(b, p.body[2])))[0], c = skalar(zdroj, n), [s0, s1] = rozsah(q);
    return [{c, zdroj}].concat(s0 < t1 - 1 && s1 > t0 + 1 ? [{c: c + roz, zdroj}, {c: c - roz, zdroj}] : []); });      // o rozostup len od kóty, ktorá je vedľa
  const B = [skalar(p.body[0], n), skalar(p.body[1], n)], hi = Math.max(...B), lo = Math.min(...B), k = d => Math.max(1, Math.round(d / roz)) * roz;
  return vyber(ine) || vyber(cK > hi ? [{c: hi + k(cK - hi), zdroj: null}] : cK < lo ? [{c: lo - k(lo - cK), zdroj: null}] : []);
}
export function vyrovnaj(p) {
  const {u, n, c} = osKoty(p), t = (skalar(p.body[0], u) + skalar(p.body[1], u)) / 2, z = v => Math.round(v * 100) / 100;
  p.body[2] = plus([u[0] * t, u[1] * t], n, c).map(z); return p;
}
// pridá do reťaze kót ids bod q; vráti id novej kóty alebo null (bod v reťazi už je, alebo reťaz neexistuje)
export function vlozBod(prvky, ids, q, id) {
  const R = prvky.filter(p => ids.includes(p.id)); if (!R.length) return null;
  const {u, n} = osKoty(R[0]); if (R[0].smer === 'z') R.forEach(p => { p.os = p.os || u; });      // zarovnaná reťaz drží jeden smer
  const t = X => skalar(X, u), tq = t(q), K = R.flatMap(p => [0, 1].map(i => ({p, q: p.body[i], d: Math.abs(t(p.body[i]) - tq)}))).sort((a, b) => a.d - b.d);
  if (K[0].d < 1) return null;
  const vnutri = R.find(p => (t(p.body[0]) - tq) * (t(p.body[1]) - tq) < 0), vzor = vnutri || K[0].p, c = osKoty(vzor).c, nova = JSON.parse(JSON.stringify(vzor));
  nova.id = id; nova.body = [(vnutri ? vnutri.body[1] : K[0].q).slice(), q.slice(), [n[0] * c, n[1] * c]];
  if (vnutri) { nova.body = [q.slice(), vnutri.body[1].slice(), nova.body[2]]; vnutri.body[1] = q.slice(); vyrovnaj(vnutri); }
  prvky.push(vyrovnaj(nova)); return id;
}
// id kót v jednom rade s kótou id (ten istý smer a úroveň, spojené koncami)
export function rad(prvky, id) {
  const p = prvky.find(x => x.id === id), o = osKoty(p), kon = q => q.body.slice(0, 2).map(X => skalar(X, o.u));
  const L = prvky.filter(q => q.typ === 'kota' && q.pd === p.pd && Math.abs(vektorovy(osKoty(q).u, o.u)) < 1e-3 && Math.abs(skalar(q.body[2], o.n) - o.c) < 1), R = [p];
  for (let i = 0; i < R.length; i++) for (const q of L) if (!R.includes(q) && kon(q).some(a => kon(R[i]).some(b => Math.abs(a - b) < 1))) R.push(q);
  return R.map(q => q.id);
}
// vzdialenosť čiary kóty od bližšieho kótovaného bodu
export const odstup = p => { const {n, c} = osKoty(p); return Math.min(Math.abs(c - skalar(p.body[0], n)), Math.abs(c - skalar(p.body[1], n))); };
// i = 2: poloha čiary (celý rad), K = bod kurzora, dl = napísaný odstup alebo null; i = 0 | 1: kótovaný bod (aj susednej kóty v rade)
export function upravKotu(prvky, id, i, K, dl = null) {
  const p = prvky.find(x => x.id === id), R = rad(prvky, id).map(x => prvky.find(q => q.id === x)), {n} = osKoty(p);
  if (i === 2) { let c = skalar(K, n); const B = [skalar(p.body[0], n), skalar(p.body[1], n)]; if (dl != null) c = c >= (B[0] + B[1]) / 2 ? Math.max(...B) + dl : Math.min(...B) - dl;
    for (const q of R) { q.body[2] = [n[0] * c, n[1] * c]; vyrovnaj(q); } return; }
  const A = p.body[i].slice(); for (const q of R) { let zmena = false; for (const j of [0, 1]) if (dlzka(odcitaj(q.body[j], A)) < 1) { q.body[j] = K.map(Math.round); zmena = true; } if (zmena) vyrovnaj(q); }
}
export function zmenSmer(p, smer) { const d = odstup(p); p.smer = smer; delete p.os; const {n} = osKoty(p), c = Math.max(skalar(p.body[0], n), skalar(p.body[1], n)) + d; p.body[2] = [n[0] * c, n[1] * c]; vyrovnaj(p); }
