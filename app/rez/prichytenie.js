// Prichytenie v reze: rohy, hrany a osi všetkého reziva, stredy, priesečníky osí s hranami, pomúrnice a steny; zvislice / vodorovné z uzlov (22. 12. používateľ: „k hranám reziva, k osi alebo k hocijakým referenčným bodom“). V reze je stále zapnuté – bez nastavení (22. 12. používateľ: „v reze nechcem vidieť tie pomôcky“).
// Značky a poradie druhov sú rovnaké ako v pôdoryse (zakazka/prichytenie.js – chyt); body majú aj dôležitosť (0 = najvyššia), takže na jednom mieste sa chytí vždy ten istý (23. 12. používateľ: „záchytné body boli čudné a vždy iné.. hlavne ak som už niečo pridal“). Shift alebo Ctrl = rovno od posledného bodu, rovnako ako všade (zakazka/vodiace.js).
// Vlastník: tento súbor; zvonka cieleRezu(x) → C (všetko), cieleDiagonaly(x, {mimo?, rovno?, vRuke?}) → C (len dôležité body), bodRezu(C, {p, a, obr, mx, my, zamok}) → {p, druh, vod, popis?},
//   uzolNaPase(C, f, s, dosah, oproti) → to isté pre uzol, ktorý ide len po páse f(s) (oproti = druhé konce jeho prútov), lomPasu(C, l, s, z, dosah, U) → to isté pre lom pásu.
import {chyt, prienik} from '../zakazka/prichytenie.js';
import {bodPriKurzore, stopa, smerZamku} from '../zakazka/vodiace.js';
import {znackyUkosov} from '../model/znackyUkosov.js';
import {osiDreva} from './osi.js';
import {vyskaV} from '../model/pasy.js';
import {mm} from './kresba.js';

const PX = 10, VOD_PX = 8, POLE = 600, MIESTO = 100, NA_PASE = 30, VSETKO = {koncove: true, stredy: true, priesecnik: true, kolmo: true, hrany: true};      // POLE = mm: v kratšom poli sa stred nechytá; MIESTO = mm: kraj pásov, medzi ktorými je menej, prút nemá; NA_PASE = mm: kus, ktorého spodok je od vrchu pásu najviac toľko, na ňom leží
const stred = (A, B) => [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
// začiatok úkosu = kde končí kratší bok kusa (24. 12. používateľ: „neviem sa chytiť konca úkosu“): [[s, [bod hore, bod dolu], pás]…]
const ukosy = x => x.dreva.flatMap(d => znackyUkosov(d).filter(q => q.hrana).map(q => [q.hrana[0][0], q.hrana, d.meno]));

const prerezane = x => (x.ine || []).filter(q => q.rez && !q.vedla);
// stredy cudzích kusov, ktoré ležia na hornom páse (nie nižšie ani vyššie)
const krokvyNaPase = x => prerezane(x).flatMap(q => { const S = q.B.map(P => P[0]), s = (Math.min(...S) + Math.max(...S)) / 2, dno = Math.min(...(q.pod || q.B).map(P => P[1])), H = x.tvar.H; return q.kriz && s > H[0][0] && s < H[H.length - 1][0] && Math.abs(dno - vyskaV(H, s)) < NA_PASE ? [s] : []; });

export function cieleRezu(x) {
  const t = x.tvar, body = [], hrany = [], zvisle = [], vodiaci = P => { if (!zvisle.some(q => Math.abs(q[0] - P[0]) < 1)) zvisle.push(P); }, bod = (P, d, por = d === 'stredy' ? 2 : 1) => body.push([P[0], P[1], 0, d, por]);
  const usecka = (A, B) => { bod(A, 'koncove'); bod(B, 'koncove'); bod(stred(A, B), 'stredy', 3); hrany.push([A, B, 0, false, 1]); }, osi = osiDreva(x), uzly = x.dreva.filter(d => d.uz).flatMap(d => d.uz);
  uzly.forEach(P => { bod(P, 'koncove', 0); vodiaci(P); });      // uzly prútov (os môže byť posunutá vedľa)
  osi.forEach(([A, B]) => { hrany.push([A, B, 0, false, 0]); bod(stred(A, B), 'stredy'); bod(A, 'koncove', 0); bod(B, 'koncove', 0); [A, B, stred(A, B)].forEach(vodiaci); });
  for (const [, B] of ukosy(x)) for (const P of B) { bod(P, 'koncove', 0); vodiaci(P); }
  const zac = hrany.length; for (const d of x.dreva) d.B.forEach((P, i) => { const Q = d.B[(i + 1) % d.B.length]; if (Math.hypot(Q[0] - P[0], Q[1] - P[1]) > 1) usecka(P, Q); });
  for (const o of t.stenyPod || []) { const w0 = o.w0 == null ? o.s0 : o.w0, w1 = o.w1 == null ? o.s1 : o.w1; usecka([o.s0, o.z], [o.s1, o.z]); usecka([w0, o.zs], [w1, o.zs]); [[o.s0, o.z], [o.s1, o.z], [(o.s0 + o.s1) / 2, o.z], [w0, o.zs], [w1, o.zs]].forEach(vodiaci); if (o.z > o.zs) for (const w of [w0, w1]) bod([w, o.z], 'priesecnik'); }      // kraj steny vo výške vrchu pomúrnice (22. 12. používateľ)
  for (const q of prerezane(x)) q.B.forEach((P, i) => { usecka(P, q.B[(i + 1) % q.B.length]); vodiaci(P); });      // krokva nad pásom, nosný väzník, väznica… (24. 12. používateľ: „všade, kde sa to dá využiť, to chcem mať“)
  for (const O of osi) for (const H of hrany.slice(zac)) { const X = prienik([...O, 0], H); if (X) bod(X, 'priesecnik'); }      // os prúta × hrana pásu
  return {body, hrany, kruhy: [], zvisle};
}

// diagonála a prút: len body, na ktorých záleží (22. 12. používateľ: „nech sa neviem prichytávať na 1000 bodoch… na pomúrnici, vo vrchole a takýchto dôležitých“) – všetko na vnútorných hranách pásov / krokiev:
//   uzly, miesto pod krokvou, ktorá na hornom páse leží (25. 12. používateľ: „z krokvy ide zaťaženie do väzníka“), vrchol a lomy, kraje pásov (krajnému prútu ide uzlom vonkajšia hrana – pruty.js), nad stredom pomúrnic (väzník), pod väznicou a stredy polí medzi koncami, lomami a podperami (nie medzi uzlami – pribúdali by a mizli s každým prútom); zvislica z nich na druhý pás; mimo bodov ide koniec po hrane pásu, medzi pásmi voľne alebo na os iného dreva
//   stred medzi dvoma susednými uzlami (23. 12. používateľ: „medzi dvoma prvkami by som mohol vedieť nájsť stred“) – chytí sa ako posledný, takže dôležitejším bodom neprekáža; začiatok úkosu pásu · mimo = uzly v ruke [{k, s}…]: stred sa hľadá medzi ich susedmi · rovno = rovnomerné miesta (model/rovnomerne.js), keď sú zapnuté · vRuke = koncová zvislica, ktorá sa práve ťahá
export function cieleDiagonaly(x, {mimo = [], rovno = null, vRuke = null} = {}) {
  const t = x.tvar, W = t.W, body = [], hrany = [], zvisle = [];
  // koncová zvislica stojí na páse: prút môže začať až v rohu pri nej (22. 12. používateľ: „neviem sa zachytiť o hranu reziva, len o koniec“)
  let [od, po] = [W.S0, W.S1]; for (const d of x.dreva) if (d.meno === 'zv' && d !== vRuke) { const s = d.B.map(p => p[0]), a = Math.min(...s), b = Math.max(...s); if (a + b < od + po) od = Math.max(od, b); else po = Math.min(po, a); }
  for (const [k, C] of Object.entries(t.vnutro)) {
    const f = W.na[k], vnutri = L => L.filter(s => s > od && s < po), S = [od, ...vnutri(C.map(p => p[0])), po], uzly = vnutri(t.uzly[k[0]].filter(q => q.k === k).map(q => q.s)), opory = vnutri(k === 'dv' ? t.opory.map(o => (o.s0 + o.s1) / 2) : (t.vaznice || []).map(v => v.s)), krokvy = k === 'dv' ? [] : vnutri(krokvyNaPase(x)), bez = (L, M) => L.filter((s, i) => ![...M, ...L.slice(0, i)].some(q => Math.abs(q - s) <= 1)), UK = ukosy(x).filter(([s, , pas]) => pas[0] === k[0] && s >= od - 1 && s <= po + 1).map(([s]) => s);
    for (let i = 1; i < S.length; i++) if (S[i] - S[i - 1] > 1) hrany.push([[S[i - 1], f(S[i - 1] + 1e-6)], [S[i], f(S[i] - 1e-6)], 0]);
    const U = bez(uzly, []), H = bez([...S.slice(1, -1), ...[od, po].filter((s, i) => s !== [W.S0, W.S1][i] || W.na.hs && W.na.dv && W.na.hs(s) - W.na.dv(s) > MIESTO), ...UK], U), O = bez([...opory, ...krokvy], [...U, ...H]); for (const [L, por] of [[U, 0], [H, 1], [O, 2]]) L.forEach(s => { body.push([s, f(s), 0, 'koncove', por, UK.some(u => Math.abs(u - s) <= 1) ? 'začiatok úkosu' : null]); zvisle.push([s, f(s), null, por]); });
    const M = [od, ...uzly.filter(s => !mimo.some(q => q.k === k && Math.abs(q.s - s) <= 1)), po].sort((a, b) => a - b); M.forEach((s, i) => { if (i && s - M[i - 1] > POLE / 2) { const m = (s + M[i - 1]) / 2; body.push([m, f(m), 0, 'stredy', 4, 'stred medzi uzlami']); } });
    for (const q of rovno && rovno[k[0]] || []) body.push([q.s, f(q.s), 0, 'stredy', 2, q.n + ' × ' + mm(q.d)]);
    [...S, ...opory].sort((a, b) => a - b).forEach((s, i, A) => { if (i && s - A[i - 1] > POLE) { const m = (s + A[i - 1]) / 2; body.push([m, f(m), 0, 'stredy', 3]); } });
  }
  for (const [A, B] of osiDreva(x, !!t.vnutro.dv)) hrany.push([A, B, 0]);
  return {body, hrany, kruhy: [], zvisle, naPasoch: s => s > od && s < po ? Object.keys(t.vnutro).map(k => [s, W.na[k](s)]) : [], dnu: ([s, z]) => { s = Math.max(od, Math.min(po, s)); const h = W.na.hs, d = W.na.dv; return [s, h && z >= (W.hd || h)(s) ? h(s) : d ? Math.max(d(s), z) : z]; }};      // v kline pod valbou až na šikmý pás (zarez.js)
}

const BODY = new Set(['koncove', 'stredy', 'priesecnik', 'kolmo']);
export function bodRezu(C, {p, a, obr, mx, my, zamok}) {
  if (C.dnu) { p = C.dnu(p); [mx, my] = obr(p); }      // kurzor v páse = na jeho hrane
  const px = P => { const [X, Y] = obr(P); return Math.hypot(X - mx, Y - my); };
  if (a && zamok && C.naPasoch && smerZamku(zamok, p[0] - a[0], p[1] - a[1]) === 'y') { const X = C.naPasoch(a[0]).filter(q => Math.abs(q[1] - a[1]) > 1).sort((q, r) => Math.abs(q[1] - p[1]) - Math.abs(r[1] - p[1]))[0]; if (X) return zvislo(X, a); }      // prút výplne: zvislo až na pás
  if (a && zamok) return bodPriKurzore(C, {p, a, pomocky: {prichytenie: true, typy: VSETKO}, stopa: stopa(), zamok, obr, mx, my});
  // zvislica uzla na druhom páse je dôležitejšia ako stred poľa, ktorý sa od nej nedá rozoznať
  const hladaj = typy => { const r = chyt(C, {p, a, typy, obr, mx, my, px: PX}); if (!r) return {p, druh: null, vod: []}; const b = BODY.has(r.druh) && C.body.find(q => q[5] && q[0] === r.p[0] && q[1] === r.p[1]); return b ? {...r, popis: b[5]} : r; }, v0 = hladaj(VSETKO), v = v0.druh === 'stredy' && C.zvisle.some(q => Math.abs(q[0] - v0.p[0]) > 1 && (v0.popis && Math.abs(obr(q)[0] - mx) < PX || (v0.popis || (q[3] || 0) <= 1) && Math.abs(obr(q)[0] - obr(v0.p)[0]) < PX)) ? hladaj({...VSETKO, stredy: false}) : v0;
  // zvislo nad / pod druhým koncom, na hrane pásu
  if (a && C.naPasoch) { const X = C.naPasoch(a[0]).filter(q => Math.abs(q[1] - a[1]) > 1).sort((q, r) => px(q) - px(r))[0]; if (X && px(X) < PX && !(BODY.has(v.druh) && px(v.p) < px(X))) return zvislo(X, a); }
  if (BODY.has(v.druh)) return v;
  // zvislice (a z posledného bodu aj vodorovná): na osi pásu priesečník s ňou, inak najbližšia z každého smeru
  const Z = a ? [a, ...C.zvisle] : C.zvisle, por = q => q === a ? -1 : q[3] || 0, lepsi = (n, q, d) => d < VOD_PX && (!n || por(q) < por(n.q) || por(q) === por(n.q) && d < n.d), sam = n => n && !(por(n.q) > 0 && Z.some(q => por(q) < por(n.q) && Math.abs(obr(q)[0] - obr(n.q)[0]) < PX)) ? n : null; let nx = null, nz = null;      // sam = pri tejto zvislici nie je dôležitejšia, od ktorej sa bez priblíženia nedá rozoznať
  if (v.druh === 'hrany' && Math.abs(v.hrana[0]) > 1e-6) { if (a && Math.abs(v.hrana[1]) > 1e-6) { const X = [v.p[0] + (a[1] - v.p[1]) * v.hrana[0] / v.hrana[1], a[1]], d = px(X); if (d < PX) return {p: X, druh: 'vodiace', vod: [[a, X]], popis: 'vodorovne'}; }      // v rovnakej výške ako prvý koniec (klieština, hambálok)
    for (const q of Z) { const X = [q[0], v.p[1] + (q[0] - v.p[0]) * v.hrana[1] / v.hrana[0]], d = px(X); if (lepsi(nx, q, d)) nx = {q, d, X}; } nx = sam(nx); return nx ? {p: nx.X, druh: 'vodiace', vod: [[nx.q, nx.X]]} : v; }
  if (v.druh) return v;
  for (const q of Z) { const X = [q[0], p[1]], Y = [p[0], q[1]], dx = px(X), dz = px(Y); if (lepsi(nx, q, dx)) nx = {q, d: dx}; if (q === a && dz < VOD_PX) nz = {q, d: dz}; }
  nx = sam(nx); const P = [nx ? nx.q[0] : p[0], nz ? nz.q[1] : p[1]]; return {p: P, druh: nx || nz ? 'vodiace' : null, vod: [nx, nz].filter(Boolean).map(n => [n.q, P])};
}
const zvislo = (X, a) => ({p: X, druh: 'vodiace', vod: [[a, X]], popis: 'zvislo'});
export function uzolNaPase(C, f, s, dosah, oproti) {
  const na = q => [q, f(q)], naj = (L, por = () => 0) => L.filter(q => Math.abs(q[0] - s) <= dosah).sort((a, b) => por(a) - por(b) || Math.abs(a[0] - s) - Math.abs(b[0] - s))[0];
  // dôležitejší bod má prednosť; čo je od neho bližšie ako dosah, sa bez priblíženia nechytí
  const K = [...C.body.filter(q => Math.abs(f(q[0]) - q[1]) < 1).map(q => [q[0], q[1], q[5] || null, q[4] || 0]), ...C.zvisle.map(q => [q[0], q[1], q[2], (q[3] || 0) + 0.5])], B0 = naj(K, q => q[3] || 0), O = naj(oproti), B = B0 && B0[3] && K.some(q => q[3] < B0[3] - 0.5 && Math.abs(q[0] - B0[0]) <= dosah && Math.abs(q[0] - B0[0]) > 1) ? null : B0; if (O && !(B && Math.abs(B[0] - s) < Math.abs(O[0] - s) - 1)) return zvislo(na(O[0]), O);
  return B ? {p: na(B[0]), druh: 'vodiace', popis: typeof B[2] === 'string' ? B[2] : null, vod: Math.abs(B[1] - f(B[0])) > 1 ? [[B, na(B[0])]] : []} : {p: na(Math.round(s)), druh: null, vod: []};
}
// lom pásu sa chytá len na to, čo má pri ňom zmysel: rovný pás (lom zmizne), výška susedných lomov a uloženia, poloha uzlov, krajov stien a pomúrnic a zrkadla ostatných lomov (22. 12. používateľ: „ak chcem spraviť rovno ten pás, ide to dosť ťažko… neviem, čo to chytá“)
//   l = {A, B} susedné body pásu, zaklad(s) = výška strechy / uloženia, menoZ; zvisle = [[s, z, názov]…]; U = ostatné lomy [[s, z]…]; tak nájde aj spoločný bod – kraj steny a vrch pomúrnice
export function lomPasu(C, {A, B, zaklad, menoZ, zvisle}, s, z, dosah, U) {
  const q = zvisle.concat(C.zvisle.map(v => [...v.slice(0, 2), 'uzol'])).filter(v => Math.abs(v[0] - s) <= dosah && v[0] > A[0] && v[0] < B[0]).sort((a, b) => Math.abs(a[0] - s) - Math.abs(b[0] - s))[0], S = q ? q[0] : Math.round(s), rovno = A[1] + (B[1] - A[1]) * (S - A[0]) / (B[0] - A[0]);
  const V = [[rovno, 'rovný pás', [[A, B]]], [zaklad(S), menoZ, []], ...U.map(u => [u[1], 'ako susedný lom', [[u, [S, u[1]]]]])].map((v, i) => [...v, Math.abs(v[0] - z) - (i ? 0 : 1)]).filter(v => v[3] <= dosah).sort((a, b) => a[3] - b[3])[0];
  const p = [S, V ? V[0] : Math.round(z)]; return {p, druh: V || q ? 'vodiace' : null, vod: [...(V ? V[2] : []), ...(q && q[1] != null ? [[q, p]] : [])], popis: [q && q[2], V && V[1]].filter(Boolean).join(' · ') || null};
}
