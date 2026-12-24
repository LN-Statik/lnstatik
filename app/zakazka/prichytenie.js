// Prichytenie (21. 12. používateľ: „nech viem chytať hocaké rohové a stredové body… rohy pomúrnice“, „vytvor viacero možných typov prichytení“).
// Ciele: body a hrany viditeľných prvkov, každý vo svojej výške (v 3D sa chytá tam, kde ho vidno; v 2D splynú).
// Druhy (TYPY_PRICHYTENIA, zapína / vypína ich používateľ v nastaveniach pomôcok):
//   koncove – konce osí a rohy telies (steny dole aj hore, pomúrnica, strecha, kresba) · stredy – stredy hrán · stred – stred kruhu · kvadrant – 4 body kruhu
//   priesecnik – priesečníky hrán · kolmo – päta kolmice z posledného bodu · dotycnica – dotyk ku kruhu z posledného bodu · hrany – bod na čiare
//   predlzenie – na predĺžení hrany za chyteným koncom · rovnobezne – smer rovnobežný s hranou, cez ktorú prešiel kurzor
//   Liaty betón (veniec, pás, múrik) sa chytá zvlášť od steny: rohy, hrany a os samotného betónu – vedľa neho je izolácia a iné líce steny (24. 12. používateľ: „voľný základ som nevedel zachytiť o stred základu“, „vo venci mám aj TI, takže sú rôzne miesta pre možnosti začatia kreslenia“).
// Vlastník: tento súbor; zvonka TYPY_PRICHYTENIA, nadDnom(ciele, výška | null) → ciele bez toho, čo je pod ňou, K_BETONU {nástroj alebo druh prvku: [druhy telies betónu, na ktoré sa kreslí]}, prichytenie(prvky, {viditelny, podlazie, bez, hore, konce(id) → [A, B] viditeľného dreva ([x, y, z?]) | null, betony (telesá murivo.js), priesecniky}) → {body: [[x, y, z, druh, poradie?]…], hrany: [[P, Q, z, vnutri?, poradie?, meranie?]…], kruhy, ciary: [[P, Q]…] (hrany, ktoré na ploche vidno ako čiaru – kresba a strecha)} (pri krove prichytenieKrovu.js; k obom pridá pri(mx, my) → {body, hrany} hranyPriKurzore.js), chyt(C, o) → {p, druh, vod, hrana, z (výška chyteného bodu v mm; rovnobežne ju nemá), len (len vidno – hranyPriKurzore.js), d (px)} | null, odRohu(hrany, {obr, mx, my, px, luc?, vnutri?}) → {E (bližší koniec hrany pod kurzorom), F (druhý), X (bod na nej), d (mm od E), z (výška)} | null, kolmicaOdHrany(hrany, a, p, blizko, px) → smer | null, prienik(hrana, hrana) → bod | null.
import {telesaStien} from '../model/steny.js';
import {telesaPom} from '../model/pomurnica.js';
import {ciaryKresby, jeKresba, druhKresby} from '../model/kresba.js';
import {kruhZ3} from '../model/kresbaTvary.js';
import {odcitaj, priesecnik, jednotkovy, plus, skalar} from '../model/rovina.js';
import {plochyStrechy} from '../model/strecha.js';
import {hranyRovin} from '../model/hranyStrechy.js';
import {JE_KROV} from '../model/dreva.js';
import {UI} from '../prvky/prvky.js';
import {osKusa} from '../model/veniec.js';

// [kľúč, názov, predvolene zapnuté]
export const TYPY_PRICHYTENIA = [['koncove', 'Koncové body a rohy', true], ['stredy', 'Stredy hrán', true], ['stred', 'Stred kruhu', true], ['kvadrant', 'Kvadranty kruhu', false],
  ['priesecnik', 'Priesečníky', true], ['kolmo', 'Kolmo', true], ['dotycnica', 'Dotyčnica ku kruhu', false], ['hrany', 'Na čiaru', true], ['predlzenie', 'Predĺženie', false], ['rovnobezne', 'Rovnobežne', false]];
// v 3D sa pri kreslení nad stenami (strecha, strop) nechytá, čo je pri podlahe: cez priesvitné steny a otvorený dom to síce vidno, ale kreslí sa hore – klik do domu by namiesto celého domu chytil spodok zadnej steny
export const nadDnom = (C, dno) => dno == null ? C : {...C, body: C.body.filter(q => q[2] == null || q[2] >= dno), hrany: C.hrany.filter(([P, Q, z]) => Math.max(P[2] == null ? z : P[2], Q[2] == null ? z : Q[2]) >= dno)};
export const K_BETONU = {nosnik: ['veniec'], veniec: ['veniec'], zven: ['veniec'], zaklad: ['zaklad', 'dt'], zpas: ['zaklad', 'dt'], patka: ['zaklad', 'dt'], zdoska: ['zaklad', 'dt']};
const CIARY = new Set(['ciara', 'srafa', 'pomocna', 'obluk', 'kruh']), NA_HRANE = 2, BEZ_ROHOV = 2e5, MAX_HRAN_PRIESECNIKY = 800, ROVNOBEZNE_STUPNE = 3;      // mm: bod na hrane (body sú na celé mm); dlhšia priamka je pomocná čiara – nemá rohy, od ktorých by sa meralo; priesečníky pri veľmi veľkých modeloch vynechá (rýchlosť); odchýlka smeru pre rovnobežnosť

const hranyObrysu = (B, zavrety = true) => B.slice(0, zavrety ? B.length : B.length - 1).map((P, i) => [P, B[(i + 1) % B.length]]);
const stred = ([P, Q]) => [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2];

// viditelny(prvok, druh), podlazie(id) → {z, h}; bez = id prvkov, ktorých hrany sa nechytajú (práve upravovaný); hore = hrany stien aj na korune (3D – v 2D by boli tie isté dvakrát)
export function prichytenie(prvky, {viditelny, podlazie, bez = new Set(), hore = false, konce = () => null, betony = [], priesecniky = true}) {
  const body = [], hrany = [], horne = [], kruhy = [], ciary = [];
  const pridaj = (B, z, zavrety = true, chytatHrany = true, id = null, {vnutri = false, stredHrany = stred} = {}) => {
    for (const P of B) body.push([P[0], P[1], z, 'koncove']);
    for (const H of hranyObrysu(B, zavrety)) { const S = stredHrany(H); body.push([S[0], S[1], z, 'stredy']); if (chytatHrany && !bez.has(id)) hrany.push([H[0], H[1], z, vnutri]); }
  };
  const steny = prvky.filter(p => p.typ === 'stena' && viditelny(p, 'stena')), T = telesaStien(steny);
  for (const w of steny) {
    const z0 = podlazie(w.pd).z, z1 = z0 + w.v, t = T.get(w.id);
    pridaj([w.a, w.b], z0, false, true, w.id); pridaj([w.a, w.b], z1, false, false);      // os dole a na korune (tam sa v 3D kreslí krov)
    pridaj(t.stena, z0, true, true, w.id); pridaj(t.stena, z1, true, false);      // telo dole (s hranami) a koruna
    if (hore && !bez.has(w.id)) for (const [P, Q] of [[w.a, w.b], ...hranyObrysu(t.stena)]) horne.push([P, Q, z1]);
    // pomúrnica (spodok a vrch): naviazaná presahuje v rohu len na jednej strane – jej stred je stred steny, inak by krokva medzi dvoma stenami stála šikmo (23. 12. diagnostika)
    const u = jednotkovy(odcitaj(w.b, w.a)), S = stred([w.a, w.b]), poStene = H => Math.abs(skalar(jednotkovy(odcitaj(H[1], H[0])), u)) > 0.9 ? plus(H[0], u, skalar(odcitaj(S, H[0]), u)) : stred(H);
    for (const k of telesaPom(w, t.pom)) for (const z of [z1, z1 + k.v]) pridaj(k.B, z, true, false, null, {stredHrany: k.kus ? stred : poStene});
  }
  for (const t of betony) { if (bez.has(t.w.id)) continue; const {a, b} = osKusa(t.B, jednotkovy(odcitaj(t.w.b, t.w.a)));
    for (const z of hore ? [t.z0, t.z1] : [t.z1]) { pridaj(t.B, z, true, z === t.z1); pridaj([a, b], z, false, z === t.z1); } }
  for (const r of prvky) {
    if (UI.has(r.typ) && UI.get(r.typ).ciele && viditelny(r, r.typ)) { const C = UI.get(r.typ).ciele(r, podlazie(r.pd), prvky); body.push(...C.body); if (!bez.has(r.id)) hrany.push(...C.hrany); }
    if (JE_KROV(r.typ) && viditelny(r, r.typ)) { const pd = podlazie(r.pd), z = pd.z + pd.h, K = konce(r.id) || [r.a, r.b]; if (hore) body.push(...K.map(q => [q[0], q[1], q[2] == null ? z : q[2], 'koncove'])); else pridaj(K, z, false, true, r.id, {vnutri: true}); }      // os väzníka, väzby, väznice – po koniec dreva, ktoré vidno; v 3D len konce na dreve, čiara osi je vnútri kusa
    if (r.typ === 'strecha' && viditelny(r, 'strecha')) { const pd = podlazie(r.pd); const z = pd.z + pd.h + (r.dz || 0); pridaj(r.body, z, true, false);
      for (const [P, Q, medzi] of hranyRovin(plochyStrechy(r, z).plochy || [])) { const zS = (P[2] + Q[2]) / 2, S = stred([P, Q]); body.push([P[0], P[1], P[2], 'koncove'], [Q[0], Q[1], Q[2], 'koncove'], [S[0], S[1], zS, 'stredy']); if (!bez.has(r.id)) { hrany.push([P, Q, zS, medzi]); ciary.push([P, Q]); } } }      // hrebeň, nárožia, úžľabia, odkvap
    if (jeKresba(r) && viditelny(r, druhKresby(r))) { if (!bez.has(r.id) && CIARY.has(r.typ)) ciary.push(...ciaryKresby(r).flatMap(([B, zavrety]) => hranyObrysu(B, zavrety)));
      const z = podlazie(r.pd).z, bod = (q, d) => body.push([q[0], q[1], z, d]);
      if (r.typ === 'kruh') { kruhy.push([r.s, r.r, z]); bod(r.s, 'stred'); for (const [dx, dy] of [[1, 0], [0, 1], [-1, 0], [0, -1]]) bod([r.s[0] + dx * r.r, r.s[1] + dy * r.r], 'kvadrant'); continue; }
      if (r.typ === 'ciara' || r.typ === 'srafa') { pridaj(r.body, z, r.typ === 'srafa' || r.zavreta, true, r.id); continue; }
      if (r.typ === 'obluk' || r.typ === 'pomocna') {      // oblúk: konce, stred oblúka a kruhu, hrany; pomocná: body a priamka
        const [B] = ciaryKresby(r)[0]; bod(r.body[0], 'koncove'); bod(r.body[r.body.length - 1], 'koncove');
        if (r.typ === 'obluk') { const k = kruhZ3(...r.body); bod(B[Math.floor(B.length / 2)], 'stredy'); if (k) { bod(k.s, 'stred'); kruhy.push([k.s, k.r, z]); } }
        if (!bez.has(r.id)) hranyObrysu(B, false).forEach(H => hrany.push([H[0], H[1], z]));
        continue; }
      bod(r.body[0], 'koncove');      // kóty, popisy, texty: len hlavný bod
    }
  }
  if (priesecniky && hrany.length <= MAX_HRAN_PRIESECNIKY) for (let i = 0; i < hrany.length; i++) for (let j = i + 1; j < hrany.length; j++) { const X = prienik(hrany[i], hrany[j]); if (X) body.push([X[0], X[1], hrany[i][2], 'priesecnik']); }
  return {body, hrany: hrany.concat(horne), kruhy, ciary};
}
// kolmica na hranu, na ktorej leží bod a, keď je k nej kurzor blízko (blizko(X) v px < px) → jednotkový smer | null: kus krovu od steny, odkvapu alebo nosného ide rovno, aj keď sa druhý bod neklikne presne
export function kolmicaOdHrany(hrany, a, p, blizko, px) {
  let naj = null; for (const [P, Q] of hrany) { const e = odcitaj(Q, P), L = Math.hypot(e[0], e[1]); if (L < 1) continue; const u = [e[0] / L, e[1] / L], w = odcitaj(a, P), t = w[0] * u[0] + w[1] * u[1]; if (Math.abs(u[0] * w[1] - u[1] * w[0]) > NA_HRANE || t < -NA_HRANE || t > L + NA_HRANE) continue;
    const n = [-u[1], u[0]], v = odcitaj(p, a), s = v[0] * n[0] + v[1] * n[1]; if (Math.abs(s) < 1) continue; const d = blizko([a[0] + n[0] * s, a[1] + n[1] * s]); if (d < px && (!naj || d < naj.d)) naj = {d, n: s > 0 ? n : [-n[0], -n[1]]}; }
  return naj && naj.n;
}
// miesto na hrane najbližšie k lúču pod kurzorom (0 … 1): v 3D je hrana v inej výške ako pracovná rovina a vzdialenejšia časť je na obrazovke kratšia (24. 12.: na odkvape v 3D ukazovalo o 344 mm viac)
function naLuci({o, d}, P, Q, z) { const zP = P[2] == null ? z : P[2], e = [Q[0] - P[0], Q[1] - P[1], (Q[2] == null ? z : Q[2]) - zP], w = [P[0] - o[0], P[1] - o[1], zP - o[2]], s = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], a = s(e, e), b = s(e, d), c = s(d, d), n = a * c - b * b; return n < 1e-9 * a * c ? 0 : Math.max(0, Math.min(1, (b * s(d, w) - c * s(e, w)) / n)); }
// miesto na hrane pod kurzorom merané od jej bližšieho rohu: na odkvape od rohu odkvapu, na stene od rohu steny (24. 12. používateľ: „to číslo od rohu neni dobré“); vnutri = aj osi väzníkov, hrebeň a nárožia (krov sa kladie len od stien a okrajov strechy)
export function odRohu(hrany, {obr, mx, my, px, vnutri = true, luc = null}) {
  let N = null; for (const [P, Q, z, vn, por = 0, M = [P, Q]] of hrany) { if (vn && !vnutri || Math.hypot(Q[0] - P[0], Q[1] - P[1]) > BEZ_ROHOV) continue; const a = obr(P, P[2] == null ? z : P[2]), b = obr(Q, Q[2] == null ? z : Q[2]), e = [b[0] - a[0], b[1] - a[1]], L2 = e[0] * e[0] + e[1] * e[1]; if (L2 < 1) continue; const t = Math.max(0, Math.min(1, ((mx - a[0]) * e[0] + (my - a[1]) * e[1]) / L2)), d = Math.hypot(mx - a[0] - e[0] * t, my - a[1] - e[1] * t); if (d < px && (!N || por < N.por || por === N.por && d < N.d)) N = {d, t, P, Q, z, por, M}; }
  if (!N) return null; const tN = luc ? naLuci(luc, N.P, N.Q, N.z) : N.t, X = [N.P[0] + (N.Q[0] - N.P[0]) * tN, N.P[1] + (N.Q[1] - N.P[1]) * tN], [E, F] = Math.hypot(X[0] - N.M[0][0], X[1] - N.M[0][1]) <= Math.hypot(X[0] - N.M[1][0], X[1] - N.M[1][1]) ? N.M : [N.M[1], N.M[0]], e = odcitaj(F, E), L = Math.hypot(e[0], e[1]); if (L < 1) return null; const d = ((X[0] - E[0]) * e[0] + (X[1] - E[1]) * e[1]) / L; return {E: [E[0], E[1]], F: [F[0], F[1]], X: [E[0] + e[0] / L * d, E[1] + e[1] / L * d], d: Math.abs(d), z: N.z};
}
// priesečník dvoch úsečiek vnútri oboch (nie v ich koncoch)
export function prienik([P, Q], [R, S]) {
  const e = odcitaj(Q, P), f = odcitaj(S, R), d = e[0] * f[1] - e[1] * f[0]; if (Math.abs(d) < 1e-9) return null;
  const g = odcitaj(R, P), t = (g[0] * f[1] - g[1] * f[0]) / d, s = (g[0] * e[1] - g[1] * e[0]) / d, E = 1e-6;
  return t > E && t < 1 - E && s > E && s < 1 - E ? [P[0] + e[0] * t, P[1] + e[1] * t] : null;
}

// chytenie pri kurzore: p = bod pod kurzorom, a = posledný bod (alebo null), typy = zapnuté druhy, obr(bod, z) → [x, y] px, mx, my = kurzor, px = dosah, luc = {o, d} lúč pod kurzorom v mm (len v 3D),
// smer = smer kreslenia z bodu a pri orte / uhle (alebo null), ziskane = chytené body (pre predĺženie), smery = smery chytených hrán (pre rovnobežnosť), kolmoPrv = kolmica má prednosť pred rohom a stredom (väzník, krokva, väznica – roh kúsok vedľa by ich nakrivil), lenVSmere = smer je kolmica od hrany (kolmicaOdHrany): bod vedľa nej sa nechytá
export function chyt(C0, {p, a, typy, obr, mx, my, px, luc = null, smer = null, ziskane = [], smery = [], kolmoPrv = false, lenVSmere = false}) {
  const pri = C0.pri && C0.pri(mx, my), C = pri ? {...C0, body: C0.body.concat(pri.body), hrany: C0.hrany.concat(pri.hrany)} : C0;      // čo je pri kurzore vidno
  const vyskaH = (P, Q, z, t) => P[2] == null || Q[2] == null ? z : P[2] + (Q[2] - P[2]) * t;      // výška v mieste t hrany alebo jej predĺženia (šikmá hrana strechy)
  const blizko = (X, z) => { const [sx, sy] = obr(X, z); return Math.hypot(sx - mx, sy - my); }, mimoSmeru = X => lenVSmere && Math.abs((X[0] - a[0]) * smer[1] - (X[1] - a[1]) * smer[0]) > NA_HRANE;
  let naj = px, najPor = Infinity, out = null; const kandidat = (X, z, druh, vod = [], por = 0, len = false) => { if (mimoSmeru(X)) return; const d = blizko(X, z); if (d < px && (por < najPor || por === najPor && d < naj)) { naj = d; najPor = por; out = {p: X, druh, vod, z, len, d}; } };
  const kolmo = () => { if (a && typy.kolmo) for (const [P, Q, z] of C.hrany) { const e = odcitaj(Q, P), L2 = e[0] * e[0] + e[1] * e[1]; if (L2 < 1) continue; const t = ((a[0] - P[0]) * e[0] + (a[1] - P[1]) * e[1]) / L2;
    const K = t < 0 ? P : t > 1 ? Q : null, vonku = K && ziskane.some(g => Math.hypot(g[0] - K[0], g[1] - K[1]) < 1);      // mimo hrany len na predĺženie z chyteného konca
    if (t >= 0 && t <= 1 || vonku) { const X = [P[0] + e[0] * t, P[1] + e[1] * t]; if (Math.hypot(X[0] - a[0], X[1] - a[1]) >= 1) kandidat(X, vyskaH(P, Q, z, t), 'kolmo', vonku ? [[K, X]] : []); } } };
  if (kolmoPrv) kolmo(); if (out) return out;
  for (const q of C.body) if (typy[q[3]]) kandidat([q[0], q[1]], q[2], q[3], [], q[4], q[5]);
  // bod, ktorý je na obrazovke tesne pri dôležitejšom, sa od neho nedá rozoznať – chytí sa až po priblížení
  if (out && najPor) { const [x, y] = obr(out.p, out.z); if (C.body.some(q => q[4] < najPor && typy[q[3]] && !mimoSmeru(q) && (([u, v]) => Math.hypot(u - x, v - y) < px)(obr(q, q[2])))) out = null; }
  // roh toho, čo je pri kurzore len vidno (stĺpik v stene), ustúpi kolmici z posledného bodu, keď je kurzor bližšie k nej – inak by sa rovná stena nakrivila
  if (out && out.len && a) { const roh = out; out = null; najPor = Infinity; kolmo(); if (!out || out.d > roh.d) out = roh; }
  if (out) return out;
  kolmo();
  if (a && typy.dotycnica) for (const [s, r, z] of C.kruhy) { const d = Math.hypot(a[0] - s[0], a[1] - s[1]); if (d <= r) continue;
    const f = Math.atan2(a[1] - s[1], a[0] - s[0]), al = Math.acos(r / d); for (const zn of [1, -1]) kandidat([s[0] + r * Math.cos(f + zn * al), s[1] + r * Math.sin(f + zn * al)], z, 'dotycnica'); }
  if (out) return out;
  if (typy.hrany) { let H = null, nh = px;
    let nPor = Infinity; for (const [P, Q, z, , por = 0, , len] of C.hrany) { const e = odcitaj(Q, P), L2 = e[0] * e[0] + e[1] * e[1]; if (L2 < 1) continue; const t = luc ? naLuci(luc, P, Q, z) : Math.max(0, Math.min(1, ((p[0] - P[0]) * e[0] + (p[1] - P[1]) * e[1]) / L2)), X = [P[0] + e[0] * t, P[1] + e[1] * t], zX = vyskaH(P, Q, z, t), d = blizko(X, zX); if (lenVSmere) { const Y = priesecnik(a, smer, P, e); if (!Y || blizko(Y, zX) >= px) continue; } if (d < px && (por < nPor || por === nPor && d < nh)) { nh = d; nPor = por; H = {P, Q, e, X, z, zX, len}; } }      // rovnobežná hrana kolmicu nepretne
    if (H) { const Y = a && smer ? priesecnik(a, smer, H.P, H.e) : null, tY = Y ? ((Y[0] - H.P[0]) * H.e[0] + (Y[1] - H.P[1]) * H.e[1]) / (H.e[0] * H.e[0] + H.e[1] * H.e[1]) : 0; return {p: Y || H.X, druh: 'hrany', vod: [], hrana: H.e, z: Y ? vyskaH(H.P, H.Q, H.z, tY) : H.zX, len: H.len, d: nh}; } }
  if (typy.predlzenie && ziskane.length) for (const [P, Q, z] of C.hrany) for (const [K, D] of [[Q, P], [P, Q]]) {      // za koncom K (chytený), smerom od D
    if (!ziskane.some(g => Math.hypot(g[0] - K[0], g[1] - K[1]) < 1)) continue;
    const e = odcitaj(K, D), L2 = e[0] * e[0] + e[1] * e[1]; if (L2 < 1) continue; const t = ((p[0] - K[0]) * e[0] + (p[1] - K[1]) * e[1]) / L2; if (t <= 0) continue;
    const X = [K[0] + e[0] * t, K[1] + e[1] * t], Y = a && smer ? priesecnik(a, smer, K, e) : null; kandidat(Y || X, vyskaH(K, D, z, Y ? -Math.hypot(Y[0] - K[0], Y[1] - K[1]) / Math.sqrt(L2) : -t), 'predlzenie', [[K, Y || X]]);
  }
  if (out) return out;
  if (a && typy.rovnobezne && !smer) { const v = odcitaj(p, a), L = Math.hypot(v[0], v[1]); if (L > 1) for (const e of smery) { const l = Math.hypot(e[0], e[1]), u = [e[0] / l, e[1] / l], c = (v[0] * u[0] + v[1] * u[1]) / L;
    if (Math.abs(c) >= Math.cos(ROVNOBEZNE_STUPNE * Math.PI / 180)) { const s = Math.sign(c) * L; return {p: [a[0] + u[0] * s, a[1] + u[1] * s], druh: 'rovnobezne', vod: [[a, [a[0] + u[0] * s, a[1] + u[1] * s]]]}; } } }
  return null;
}
