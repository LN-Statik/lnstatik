// Úpravy po čiare prvku (23. 12. používateľ: „dokončiť úpravy“): predĺžiť / skrátiť po hranicu, odsadiť, rozdeliť, spojiť.
//   Čiaru má stena (os), väzby krovu, prvky s koncami a, b (nosník…) a čiara kresby (lomená, aj uzavretá). Kruh sa dá len odsadiť.
//   Každá funkcia mení prvky na mieste (volá sa vnútri stav.zmen alebo na kópii pre náhľad) a vráti údaje pre popis, alebo {chyba: 'veta'}.
// Vlastník: tento súbor; zvonka maCiaru(p), predlzPo(prvky, id, klik, [H1, H2]) → {L}, odsad(prvky, id, d, typy) → {id}, vzdialenost(p, K) → so znamienkom (+ vľavo od smeru a → b), rozdel(prvky, id, K | dĺžka od začiatku, typy) → {ids, L1, L2} (stena aj s pomúrnicou, oknami a rámom), spojSteny(prvky, id1, id2) → true / false.
import {odcitaj, jednotkovy, kolmy, plus, skalar, priesecnik, dlzka, vektorovy, rovnake} from './rovina.js';
import {JE_KROV} from './dreva.js';
import {PRVKY} from './prvky.js';
import {osZLica, posunKoniec} from './upravy.js';
import {posunT, premen} from './premena.js';
import {kopirujPrvky} from './kopia.js';
import {noveCislo} from './druhy.js';
import {daSaRozdelit, rozdelCasti, spojCasti} from './castiSteny.js';
import {ocislujSteny} from './drevostena.js';

const NAJMENSI = 10, TOL = 5, zaokr = q => q.map(Math.round);      // kratší kus nevznikne (mm); odchýlka, ktorú appka berie ako ten istý bod
const usecka = p => (p.typ === 'stena' || (JE_KROV(p.typ) && p.typ !== 'panel') || PRVKY.has(p.typ)) && Array.isArray(p.a) && Array.isArray(p.b);
export const maCiaru = p => !!p && (usecka(p) || p.typ === 'ciara' || p.typ === 'kruh');
const hranyL = (B, zav) => B.slice(0, zav ? B.length : B.length - 1).map((P, i) => [P, B[(i + 1) % B.length]]);
const naUsecke = ([P, Q], K) => { const e = odcitaj(Q, P), L = dlzka(e) || 1, u = [e[0] / L, e[1] / L], t = Math.max(0, Math.min(L, skalar(odcitaj(K, P), u))), X = plus(P, u, t); return {t, L, u, X, d: dlzka(odcitaj(K, X))}; };
const najblizsia = (p, K) => hranyL(p.body, p.zavreta).map((h, i) => ({i, h, ...naUsecke(h, K)})).sort((a, b) => a.d - b.d)[0];

// koniec na strane kliknutia (keď hranica prvok pretína), inak ten, ktorý je k hranici bližšie
export function predlzPo(prvky, id, klik, [H1, H2]) {
  const p = prvky.find(x => x.id === id), v = odcitaj(H2, H1); if (!p || !maCiaru(p)) return {chyba: 'Tento prvok sa nedá predĺžiť ani skrátiť.'};
  if (p.typ === 'kruh' || p.zavreta) return {chyba: 'Uzavretý tvar sa nedá skrátiť.'};
  if (usecka(p)) { const u = jednotkovy(odcitaj(p.b, p.a)), L = dlzka(odcitaj(p.b, p.a)), X = priesecnik(p.a, u, H1, v); if (!X) return {chyba: 'Hranica je rovnobežná s prvkom.'};
    const t = skalar(odcitaj(X, p.a), u), tk = skalar(odcitaj(klik, p.a), u), k = t > 1 && t < L - 1 ? (tk < t ? 'a' : 'b') : t <= 1 ? 'a' : 'b', nova = k === 'a' ? L - t : t; if (nova < NAJMENSI) return {chyba: 'Z prvku by nič neostalo.'};
    if (p.typ === 'stena') posunKoniec(prvky, p, k, X, true); else p[k] = zaokr(X); return {L: nova}; }
  // lomená čiara: skráti sa v najbližšom priesečníku na strane kliknutia, inak sa predĺži krajný úsek
  const B = p.body, H = hranyL(B), k0 = najblizsia(p, klik), miesto = (i, t) => H.slice(0, i).reduce((s, [P, Q]) => s + dlzka(odcitaj(Q, P)), t), tk = miesto(k0.i, k0.t);
  const X = H.map(([P, Q], i) => { const u = jednotkovy(odcitaj(Q, P)), L = dlzka(odcitaj(Q, P)), x = priesecnik(P, u, H1, v), t = x && skalar(odcitaj(x, P), u); return x && t > 0.5 && t < L - 0.5 ? {i, x, m: miesto(i, t)} : null; }).filter(Boolean).sort((a, b) => Math.abs(a.m - tk) - Math.abs(b.m - tk))[0];
  if (X) p.body = tk < X.m ? [zaokr(X.x), ...B.slice(X.i + 1)] : [...B.slice(0, X.i + 1), zaokr(X.x)];
  else { const kon = [[B[1], B[0], 0], [B[B.length - 2], B[B.length - 1], B.length - 1]].map(([z, d, i]) => { const u = jednotkovy(odcitaj(d, z)), x = priesecnik(d, u, H1, v); return x && skalar(odcitaj(x, d), u) > 0 ? {i, x, d: dlzka(odcitaj(klik, d))} : null; }).filter(Boolean).sort((a, b) => a.d - b.d)[0];
    if (!kon) return {chyba: 'Čiara k tejto hranici nemieri.'}; B[kon.i] = zaokr(kon.x); }
  return {L: hranyL(p.body).reduce((s, [P, Q]) => s + dlzka(odcitaj(Q, P)), 0)};
}
// vzdialenosť bodu K od čiary prvku (kruh: + von)
export function vzdialenost(p, K) {
  if (p.typ === 'kruh') return dlzka(odcitaj(K, p.s)) - p.r;
  const [P, Q] = usecka(p) ? [p.a, p.b] : najblizsia(p, K).h; return vektorovy(jednotkovy(odcitaj(Q, P)), odcitaj(K, P));
}
// rovnobežná kópia vo vzdialenosti d (+ vľavo od smeru a → b, pri kruhu von); lomená čiara s rohmi cez priesečníky
export function odsad(prvky, id, d, typy = []) {
  const p = prvky.find(x => x.id === id); if (!p || !maCiaru(p)) return {chyba: 'Tento prvok sa nedá odsadiť.'}; if (Math.abs(d) < 1) return {chyba: 'Vzdialenosť je nulová.'};
  if (p.typ === 'kruh' && p.r + d < 1) return {chyba: 'Kruh by zanikol.'};
  const [novy] = kopirujPrvky(prvky, [id], posunT([0, 0]), typy), q = prvky.find(x => x.id === novy);
  if (usecka(q)) premen(prvky, [novy], posunT(kolmy(jednotkovy(odcitaj(q.b, q.a))).map(v => v * d)));
  else if (q.typ === 'kruh') q.r = Math.round(q.r + d);
  else { const Z = !!q.zavreta, B = osZLica(Z ? q.body.concat([q.body[0]]) : q.body, d > 0 ? 'p' : 'l', 2 * Math.abs(d), Z); q.body = Z ? B.slice(0, -1) : B; }
  return {id: novy};
}
// kusy pomúrnice, ktoré používateľ upravil: rozdelia sa v tom istom mieste ako stena
function kusyPom(kusy, a, u, t) {
  const vlavo = [], vpravo = []; for (const k of kusy) { const [s0, s1] = [k.a, k.b].map(q => skalar(odcitaj(q, a), u)); if (Math.max(s0, s1) <= t + 1) { vlavo.push(k); continue; } if (Math.min(s0, s1) >= t - 1) { vpravo.push(k); continue; }
    const X = zaokr(plus(k.a, odcitaj(k.b, k.a), (t - s0) / (s1 - s0))), n = kolmy(u), A = {...k, b: X, kb: n}, B = {...k, a: X.slice(), ka: n}; (s0 < s1 ? vlavo : vpravo).push(A); (s0 < s1 ? vpravo : vlavo).push(B); }
  return [vlavo, vpravo];
}
export function rozdel(prvky, id, kde, typy = []) {
  const p = prvky.find(x => x.id === id); if (!p || !maCiaru(p) || p.typ === 'kruh') return {chyba: 'Tento prvok sa nedá rozdeliť.'};
  if (usecka(p)) { const u = jednotkovy(odcitaj(p.b, p.a)), L = dlzka(odcitaj(p.b, p.a)), t = typeof kde === 'number' ? kde : skalar(odcitaj(kde, p.a), u); if (t < NAJMENSI || t > L - NAJMENSI) return {chyba: 'Tu sa rozdeliť nedá – je to na konci prvku.'}; if (p.typ === 'stena' && !daSaRozdelit(p, t)) return {chyba: 'Tu je okno alebo dvere – rozdeľ stenu vedľa.'};
    const X = zaokr(plus(p.a, u, t)), pred = /^\D+/.exec(p.id)[0], q = JSON.parse(JSON.stringify(p)); q.id = noveCislo(prvky, pred); q.a = X; delete q.ra; delete q.hpv; p.b = X.slice(); delete p.rb; delete p.hpp;
    if (p.pom) { const r = p.pom.rohy || {}; p.pom.rohy = r.a ? {a: r.a} : {}; q.pom.rohy = r.b ? {b: r.b} : {}; if (p.pom.kusy) { const [K1, K2] = kusyPom(p.pom.kusy, p.a, u, t); [[p, K1], [q, K2]].forEach(([w, K]) => { if (K.length) w.pom.kusy = K; else delete w.pom.kusy; }); } for (const w of [p, q]) if (!Object.keys(w.pom.rohy).length) delete w.pom.rohy; }
    if (p.typ === 'stena') rozdelCasti(p, q, t); prvky.splice(prvky.indexOf(p) + 1, 0, q); ocislujSteny(prvky, typy); return {ids: [p.id, q.id], L1: t, L2: L - t}; }
  const B = p.body, H = hranyL(B, p.zavreta), dl = H.map(([P, Q]) => dlzka(odcitaj(Q, P))), k = typeof kde === 'number' ? (() => { let t = kde, i = 0; while (i < H.length - 1 && t > dl[i]) t -= dl[i++]; return {i, X: plus(H[i][0], jednotkovy(odcitaj(H[i][1], H[i][0])), t)}; })() : najblizsia(p, kde), X = zaokr(k.X);
  if (p.zavreta) { p.zavreta = false; p.body = [X, ...B.slice(k.i + 1), ...B.slice(0, k.i + 1), X.slice()].filter((b, i, L) => !i || !rovnake(b, L[i - 1], 0.5)); return {ids: [p.id], L1: dl.reduce((a, b) => a + b, 0), L2: 0}; }      // uzavretá sa v mieste otvorí
  const L1 = dl.slice(0, k.i).reduce((a, b) => a + b, 0) + dlzka(odcitaj(X, H[k.i][0])), L = dl.reduce((a, b) => a + b, 0); if (L1 < 1 || L1 > L - 1) return {chyba: 'Tu sa rozdeliť nedá – je to na konci čiary.'};
  const bez = L => L.filter((b, i) => !i || !rovnake(b, L[i - 1], 0.5)), q = {...JSON.parse(JSON.stringify(p)), id: noveCislo(prvky, /^\D+/.exec(p.id)[0]), body: bez([X.slice(), ...B.slice(k.i + 1).map(b => b.slice())])}; p.body = bez([...B.slice(0, k.i + 1), X]); prvky.splice(prvky.indexOf(p) + 1, 0, q); return {ids: [p.id, q.id], L1, L2: L - L1};
}
// dve steny v jednej priamke s rovnakými vlastnosťami a spoločným koncom → jedna (tá prvá); inak nič
export function spojSteny(prvky, id1, id2) {
  const [p, q] = [id1, id2].map(id => prvky.find(x => x.id === id)); if (!p || !q || p === q || p.typ !== 'stena' || q.typ !== 'stena') return false;
  const rovnaka = k => JSON.stringify(k(p)) === JSON.stringify(k(q)); if (!rovnaka(w => [w.pd, w.t, w.v, w.tid || null, w.pom ? [w.pom.s, w.pom.v] : null]) || [p, q].some(w => w.pom && w.pom.kusy)) return false;
  for (const kp of ['a', 'b']) for (const kq of ['a', 'b']) { if (!rovnake(p[kp], q[kq], TOL)) continue; const dp = p[kp === 'a' ? 'b' : 'a'], dq = q[kq === 'a' ? 'b' : 'a'], u = jednotkovy(odcitaj(dq, dp)); if (Math.abs(vektorovy(u, odcitaj(p[kp], dp))) > 1 || skalar(odcitaj(p[kp], dp), u) < 0 || skalar(odcitaj(dq, p[kp]), u) < 0) continue;
    spojCasti(p, q, kp, kq, dlzka(odcitaj(p.b, p.a)), dlzka(odcitaj(q.b, q.a))); p[kp] = dq.slice(); if (p.pom) { const r = {...p.pom.rohy, [kp]: ((q.pom || {}).rohy || {})[kq === 'a' ? 'b' : 'a']}; if (!r[kp]) delete r[kp]; if (Object.keys(r).length) p.pom.rohy = r; else delete p.pom.rohy; } prvky.splice(prvky.indexOf(q), 1); return true; }
  return false;
}
