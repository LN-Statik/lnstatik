// Prichytenie v reze: rohy, hrany a osi všetkého reziva, stredy, priesečníky osí s hranami, pomúrnice a steny; zvislice / vodorovné z uzlov (22. 12. používateľ: „k hranám reziva, k osi alebo k hocijakým referenčným bodom“). V reze je stále zapnuté – bez nastavení (22. 12. používateľ: „v reze nechcem vidieť tie pomôcky“).
// Značky a poradie druhov sú rovnaké ako v pôdoryse (zakazka/prichytenie.js – chyt). Shift alebo Ctrl = rovno od posledného bodu, rovnako ako všade (zakazka/vodiace.js).
// Vlastník: tento súbor; zvonka cieleRezu(x) → C (všetko), cieleDiagonaly(x) → C (len dôležité body), bodRezu(C, {p, a, obr, mx, my, zamok}) → {p, druh, vod, popis?},
//   uzolNaPase(C, f, s, dosah, oproti) → to isté pre uzol, ktorý ide len po páse f(s) (oproti = druhé konce jeho prútov), lomPasu(C, l, s, z, dosah, U) → to isté pre lom pásu.
import {chyt, prienik} from '../zakazka/prichytenie.js';
import {bodPriKurzore, stopa, smerZamku} from '../zakazka/vodiace.js';
import {osiDreva} from './osi.js';

const PX = 10, VOD_PX = 8, VSETKO = {koncove: true, stredy: true, priesecnik: true, kolmo: true, hrany: true};
const stred = (A, B) => [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];

export function cieleRezu(x) {
  const t = x.tvar, body = [], hrany = [], zvisle = [], vodiaci = P => { if (!zvisle.some(q => Math.abs(q[0] - P[0]) < 1)) zvisle.push(P); }, bod = (P, d) => body.push([P[0], P[1], 0, d]);
  const usecka = (A, B) => { bod(A, 'koncove'); bod(B, 'koncove'); bod(stred(A, B), 'stredy'); hrany.push([A, B, 0]); }, osi = osiDreva(x), uzly = x.dreva.filter(d => d.uz).flatMap(d => d.uz);
  uzly.forEach(P => { bod(P, 'koncove'); vodiaci(P); });      // uzly prútov (os môže byť posunutá vedľa)
  osi.forEach(([A, B]) => { hrany.push([A, B, 0]); bod(stred(A, B), 'stredy'); bod(A, 'koncove'); bod(B, 'koncove'); [A, B, stred(A, B)].forEach(vodiaci); });
  const zac = hrany.length; for (const d of x.dreva) d.B.forEach((P, i) => { const Q = d.B[(i + 1) % d.B.length]; if (Math.hypot(Q[0] - P[0], Q[1] - P[1]) > 1) usecka(P, Q); });
  for (const o of t.opory) { const w0 = o.w0 == null ? o.s0 : o.w0, w1 = o.w1 == null ? o.s1 : o.w1; usecka([o.s0, o.z], [o.s1, o.z]); usecka([w0, o.zs], [w1, o.zs]); [[o.s0, o.z], [o.s1, o.z], [(o.s0 + o.s1) / 2, o.z], [w0, o.zs], [w1, o.zs]].forEach(vodiaci); if (o.z > o.zs) for (const w of [w0, w1]) bod([w, o.z], 'priesecnik'); }      // kraj steny vo výške vrchu pomúrnice (22. 12. používateľ)
  for (const O of osi) for (const H of hrany.slice(zac)) { const X = prienik([...O, 0], H); if (X) bod(X, 'priesecnik'); }      // os prúta × hrana pásu
  return {body, hrany, kruhy: [], zvisle};
}

// diagonála a prút: len body, na ktorých záleží (22. 12. používateľ: „nech sa neviem prichytávať na 1000 bodoch… na pomúrnici, vo vrchole a takýchto dôležitých“) – všetko na vnútorných hranách pásov / krokiev:
//   uzly, vrchol a lomy, nad stredom pomúrnic (väzník), pod väznicou, stredy medzi nimi; zvislica z nich na druhý pás; mimo bodov ide koniec po hrane pásu, medzi pásmi voľne alebo na os iného dreva
export function cieleDiagonaly(x) {
  const t = x.tvar, W = t.W, body = [], hrany = [], zvisle = [];
  // koncová zvislica stojí na páse: prút môže začať až v rohu pri nej (22. 12. používateľ: „neviem sa zachytiť o hranu reziva, len o koniec“)
  let [od, po] = [W.S0, W.S1]; for (const d of x.dreva) if (d.meno === 'zv') { const s = d.B.map(p => p[0]), a = Math.min(...s), b = Math.max(...s); if (a + b < od + po) od = Math.max(od, b); else po = Math.min(po, a); }
  for (const [k, C] of Object.entries(t.vnutro)) {
    const f = W.na[k], D = C.filter(p => p[0] > od && p[0] < po), S = [od, ...D.map(p => p[0]), po], P = D.map(p => p[0]).concat(t.uzly[k[0]].filter(q => q.k === k).map(q => q.s), k === 'dv' ? t.opory.map(o => (o.s0 + o.s1) / 2) : (t.vaznice || []).map(v => v.s)).filter(s => s > od && s < po).sort((a, b) => a - b).filter((s, i, A) => !i || s - A[i - 1] > 1);
    for (let i = 1; i < S.length; i++) if (S[i] - S[i - 1] > 1) hrany.push([[S[i - 1], f(S[i - 1] + 1e-6)], [S[i], f(S[i] - 1e-6)], 0]);
    for (const s of [od, po]) if (s !== W.S0 && s !== W.S1) P.push(s);
    P.forEach(s => { body.push([s, f(s), 0, 'koncove']); zvisle.push([s, f(s)]); }); for (const Q of [S, [od, ...P.filter(s => s > od && s < po), po]]) Q.forEach((s, i, A) => { if (i && s - A[i - 1] > 600) { const m = (s + A[i - 1]) / 2; body.push([m, f(m), 0, 'stredy']); } });
  }
  for (const [A, B] of osiDreva(x, !!t.vnutro.dv)) hrany.push([A, B, 0]);
  return {body, hrany, kruhy: [], zvisle, naPasoch: s => s > od && s < po ? Object.keys(t.vnutro).map(k => [s, W.na[k](s)]) : [], dnu: ([s, z]) => { s = Math.max(od, Math.min(po, s)); const h = W.na.hs, d = W.na.dv; return [s, Math.min(h ? h(s) : z, d ? Math.max(d(s), z) : z)]; }};
}

const BODY = new Set(['koncove', 'stredy', 'priesecnik', 'kolmo']);
export function bodRezu(C, {p, a, obr, mx, my, zamok}) {
  if (C.dnu) { p = C.dnu(p); [mx, my] = obr(p); }      // kurzor v páse = na jeho hrane
  const px = P => { const [X, Y] = obr(P); return Math.hypot(X - mx, Y - my); };
  if (a && zamok && C.naPasoch && smerZamku(zamok, p[0] - a[0], p[1] - a[1]) === 'y') { const X = C.naPasoch(a[0]).filter(q => Math.abs(q[1] - a[1]) > 1).sort((q, r) => Math.abs(q[1] - p[1]) - Math.abs(r[1] - p[1]))[0]; if (X) return zvislo(X, a); }      // prút výplne: zvislo až na pás
  if (a && zamok) return bodPriKurzore(C, {p, a, pomocky: {prichytenie: true, typy: VSETKO}, stopa: stopa(), zamok, obr, mx, my});
  const v = chyt(C, {p, a, typy: VSETKO, obr, mx, my, px: PX}) || {p, druh: null, vod: []};
  // zvislo nad / pod druhým koncom, na hrane pásu
  if (a && C.naPasoch) { const X = C.naPasoch(a[0]).filter(q => Math.abs(q[1] - a[1]) > 1).sort((q, r) => px(q) - px(r))[0]; if (X && px(X) < PX && !(BODY.has(v.druh) && px(v.p) < px(X))) return zvislo(X, a); }
  if (BODY.has(v.druh)) return v;
  // zvislice (a z posledného bodu aj vodorovná): na osi pásu priesečník s ňou, inak najbližšia z každého smeru
  const Z = a ? [a, ...C.zvisle] : C.zvisle; let nx = null, nz = null;
  if (v.druh === 'hrany' && Math.abs(v.hrana[0]) > 1e-6) { for (const q of Z) { const X = [q[0], v.p[1] + (q[0] - v.p[0]) * v.hrana[1] / v.hrana[0]], d = px(X); if (d < VOD_PX && (!nx || d < nx.d)) nx = {q, d, X}; } return nx ? {p: nx.X, druh: 'vodiace', vod: [[nx.q, nx.X]]} : v; }
  if (v.druh) return v;
  for (const q of Z) { const X = [q[0], p[1]], Y = [p[0], q[1]], dx = px(X), dz = px(Y); if (dx < VOD_PX && (!nx || dx < nx.d)) nx = {q, d: dx}; if (q === a && dz < VOD_PX) nz = {q, d: dz}; }
  const P = [nx ? nx.q[0] : p[0], nz ? nz.q[1] : p[1]]; return {p: P, druh: nx || nz ? 'vodiace' : null, vod: [nx, nz].filter(Boolean).map(n => [n.q, P])};
}
const zvislo = (X, a) => ({p: X, druh: 'vodiace', vod: [[a, X]], popis: 'zvislo'});
export function uzolNaPase(C, f, s, dosah, oproti) {
  const na = q => [q, f(q)], naj = L => L.filter(q => Math.abs(q[0] - s) <= dosah).sort((a, b) => Math.abs(a[0] - s) - Math.abs(b[0] - s))[0];
  const O = naj(oproti), B = naj([...C.body.filter(q => Math.abs(f(q[0]) - q[1]) < 1), ...C.zvisle]); if (O && !(B && Math.abs(B[0] - s) < Math.abs(O[0] - s) - 1)) return zvislo(na(O[0]), O);
  return B ? {p: na(B[0]), druh: 'vodiace', popis: typeof B[2] === 'string' ? B[2] : null, vod: Math.abs(B[1] - f(B[0])) > 1 ? [[B, na(B[0])]] : []} : {p: na(Math.round(s)), druh: null, vod: []};
}
// lom pásu sa chytá len na to, čo má pri ňom zmysel: rovný pás (lom zmizne), výška susedných lomov a uloženia, poloha uzlov, krajov stien a pomúrnic a zrkadla ostatných lomov (22. 12. používateľ: „ak chcem spraviť rovno ten pás, ide to dosť ťažko… neviem, čo to chytá“)
//   l = {A, B} susedné body pásu, zaklad(s) = výška strechy / uloženia, menoZ; zvisle = [[s, z, názov]…]; U = ostatné lomy [[s, z]…]; tak nájde aj spoločný bod – kraj steny a vrch pomúrnice
export function lomPasu(C, {A, B, zaklad, menoZ, zvisle}, s, z, dosah, U) {
  const q = zvisle.concat(C.zvisle.map(v => [...v.slice(0, 2), 'uzol'])).filter(v => Math.abs(v[0] - s) <= dosah && v[0] > A[0] && v[0] < B[0]).sort((a, b) => Math.abs(a[0] - s) - Math.abs(b[0] - s))[0], S = q ? q[0] : Math.round(s), rovno = A[1] + (B[1] - A[1]) * (S - A[0]) / (B[0] - A[0]);
  const V = [[rovno, 'rovný pás', [[A, B]]], [zaklad(S), menoZ, []], ...U.map(u => [u[1], 'ako susedný lom', [[u, [S, u[1]]]]])].map((v, i) => [...v, Math.abs(v[0] - z) - (i ? 0 : 1)]).filter(v => v[3] <= dosah).sort((a, b) => a[3] - b[3])[0];
  const p = [S, V ? V[0] : Math.round(z)]; return {p, druh: V || q ? 'vodiace' : null, vod: [...(V ? V[2] : []), ...(q && q[1] != null ? [[q, p]] : [])], popis: [q && q[2], V && V[1]].filter(Boolean).join(' · ') || null};
}
