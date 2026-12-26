// Stuženie väzníkov latkami – štyri druhy, ako ich značí výkres krovu (prevzaté z výkresov zákaziek, dôvody a zdroje: STUZENIA.md):
//   'dp' PZDP pozdĺžne dolného pásu (naplocho na jeho vrchu) · 'dd' DZDiag diagonálne diagonál (Ondrejove kríže: v každom poli dve latky, každá z inej strany diagonály) · 'pd' PZDiag pozdĺžne diagonál (v strede ich dĺžky) · 'hp' PZHP pozdĺžne horného pásu (na jeho spodku)
//   prvok {id: 'zs1', typ: 'stuz', pd, hl, d (druh), a, b ([x, y] – od prvého po posledný väzník, naprieč nimi), h (výška nad podlahou: ktorá diagonála, keď ich je pri čiare viac), str? (true = pozdĺžne zospodu diagonály, inak zvrchu), s: [hrúbka, šírka latky], tr (trieda dreva), dl (najdlhšia latka)}
//   Latka drží na každom väzníku, cez ktorý ide; dlhšia ako dl sa nadviaže vedľa predošlej cez jedno pole (dva väzníky). Kde sa väzníky posunú alebo zmenia, latky sa prepočítajú.
// Vlastník: tento súbor (KNOW-HOW, časom na server); rozhranie: prvky.js. Zvonka STUZ, STUZ0, DRUHY_STUZENIA [[kľúč, značka, názov, farba]…], druhStuzenia(d), tahStuzenia(p, V, z podlahy) → {K: [{x (väzník), t (poloha po čiare), s}…], latky: [{k (kontakty), L, d: drevo}…], chyby: [text]}, uzolPod(x, d, s, z) → {s, z} | null (na čom by latka v tomto väzníku držala), radVaznikov(V, x, bod v pôdoryse, druh) → [{x, t, s, bod}…] (rovnobežné vedľa seba, ktoré v tomto mieste majú na čom držať latku), volneMiestoLatky(x, druh, s, prierez, dlha?) → s (vedľa uzla), skladova(L) → mm (kus zaokrúhlený nahor po 250), vypisStuzenia(V) → [{d, znacka, a, b, tr, kusy: [[dĺžka, počet]…], bm}].
import {cisloPrvku} from './cisloPrvku.js';
import {odcitaj, jednotkovy, plus, skalar, vektorovy, dlzka, orez, plocha} from './rovina.js';

export const STUZ0 = {s: [30, 80], tr: 'C14', dl: 6000};
export const DRUHY_STUZENIA = [['dp', 'PZDP', 'pozdĺžne stuženie dolného pásu', '#2F6FD0'], ['dd', 'DZDiag', 'diagonálne stuženie diagonál (Ondrejove kríže)', '#D03A2C'], ['pd', 'PZDiag', 'pozdĺžne stuženie diagonál', '#E08A1E'], ['hp', 'PZHP', 'pozdĺžne stuženie horného pásu', '#3E9A4A']];
export const druhStuzenia = d => DRUHY_STUZENIA.find(q => q[0] === d) || DRUHY_STUZENIA[0];
const PRESAH = 20, VEDLA = 2, POLE = 3000, NAJMENSIE_POLE = 300, MEDZERA = 3, KROK = 250, NAJKRATSIA = 300;      // mm: latka za väzník; medzi latkami vedľa seba; najväčšia vzdialenosť väzníkov v rade; väzníky tesne pri sebe (zdvojené) kríž medzi sebou nemajú; čo sa ešte pribije bez podloženia; skladové dĺžky; kratšia diagonála sa krížom nestuží
const tri = (x, [s, z]) => [x.p.a[0] + x.u[0] * s, x.p.a[1] + x.u[1] * s, z], smer3 = (x, [s, z]) => [x.u[0] * s, x.u[1] * s, z], sk = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], od = (a, b) => a.map((v, i) => v - b[i]), pl = (a, v, k) => a.map((q, i) => q + v[i] * k), jed = v => { const l = Math.hypot(...v) || 1; return v.map(q => q / l); }, krat = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const jeVaznik = x => x.p.typ === 'vaznik' && x.tvar && x.dreva, zvisle = (B, s) => { const Z = []; B.forEach((P, i) => { const Q = B[(i + 1) % B.length]; if ((P[0] - s) * (Q[0] - s) > 0 || Math.abs(P[0] - Q[0]) < 1e-9) return; Z.push(P[1] + (Q[1] - P[1]) * (s - P[0]) / (Q[0] - P[0])); }); return Z.length > 1 ? [Math.min(...Z), Math.max(...Z)] : null; };

// diagonála: os, smer nahor a jej dve dlhé hrany [{n (kolmica von), P (stred hrany), l0, l1 (rozsah po osi od P)}…]
function prut(d) { const E = d.B.map((P, i) => { const Q = d.B[(i + 1) % d.B.length], e = odcitaj(Q, P), l = dlzka(e); return {P, l, u: [e[0] / l, e[1] / l]}; }), naj = E.reduce((a, b) => b.l > a.l ? b : a), w = naj.u[1] < 0 || naj.u[1] === 0 && naj.u[0] < 0 ? naj.u.map(v => -v) : naj.u, n = [-w[1], w[0]], T = d.B.map(q => [skalar(q, w), skalar(q, n)]), [n0, n1] = [Math.min(...T.map(q => q[1])), Math.max(...T.map(q => q[1]))];
  const hrana = (k, zn) => { const na = T.filter(q => Math.abs(q[1] - k) < 1).map(q => q[0]), l0 = Math.min(...na), l1 = Math.max(...na), m = (l0 + l1) / 2; return {n: n.map(v => v * zn), P: [w[0] * m + n[0] * k, w[1] * m + n[1] * k], l: l1 - l0}; }; const m = (Math.min(...T.map(q => q[0])) + Math.max(...T.map(q => q[0]))) / 2, k = (n0 + n1) / 2; return {w, stred: [w[0] * m + n[0] * k, w[1] * m + n[1] * k], dl: Math.max(...T.map(q => q[0])) - Math.min(...T.map(q => q[0])), hrany: [hrana(n1, 1), hrana(n0, -1)]}; }
const PRUTY = new WeakMap(), pruty = x => { let P = PRUTY.get(x.dreva); if (!P) PRUTY.set(x.dreva, P = x.dreva.filter(d => d.meno === 'di' && !d.ram).map(prut)); return P; };
function diagonala(x, s, z) { let naj = null; for (const q of pruty(x)) { const e = odcitaj([s, z == null ? q.stred[1] : z], q.stred), t = Math.max(-q.dl / 2, Math.min(q.dl / 2, skalar(e, q.w))), v = z == null ? Math.abs(e[0]) : dlzka(odcitaj(e, [q.w[0] * t, q.w[1] * t])); if (!naj || v < naj.v) naj = {v, q}; } return naj && naj.v < DOSAH ? naj.q : null; }
const DOSAH = 600;      // mm: tak ďaleko od čiary sa diagonála ešte hľadá
// pás v mieste s: bod na jeho vrchu (dolný) alebo spodku (horný), smer po ňom a kolmica od dreva
function pas(x, meno, s) { for (const d of x.dreva) { if (d.meno !== meno || d.ram) continue; const q = [s - 10, s, s + 10].map(v => zvisle(d.B, v)); if (!q[1]) continue; const i = meno === 'dp' ? 1 : 0, a = q[0] || q[1], b = q[2] || q[1], v = jednotkovy([q[0] && q[2] ? 20 : 10, b[i] - a[i]]); return {P: [s, q[1][i]], v, n: meno === 'dp' ? [-v[1], v[0]] : [v[1], -v[0]]}; } return null; }
export function uzolPod(x, d, s, z = null) { if (d === 'dp' || d === 'hp') { const q = pas(x, d, s); return q && {s, z: q.P[1]}; } const q = diagonala(x, s, z); return q && {s: q.stred[0], z: q.stred[1]}; }
// rovnobežné väzníky v rade s väzníkom x, ktoré majú v mieste s čo stužiť; medzi susedmi najviac POLE
export function radVaznikov(V, x, bod, d) {
  const e = [-x.u[1], x.u[0]], R = V.filter(y => jeVaznik(y) && y.p.pd === x.p.pd && Math.abs(vektorovy(y.u, x.u)) < 0.02).map(y => { const n = [-y.u[1], y.u[0]], c = skalar(odcitaj(y.p.a, bod), n) / (skalar(e, n) || 1), Q = plus(bod, e, c); return {x: y, t: c, s: skalar(odcitaj(Q, y.p.a), y.u)}; }).filter(q => q.s >= q.x.tvar.S[0] && q.s <= q.x.tvar.S[1] && uzolPod(q.x, d, q.s)).sort((a, b) => a.t - b.t), i = R.findIndex(q => q.x.p.id === x.p.id); if (i < 0) return [];
  let j = i, k = i; while (j > 0 && R[j].t - R[j - 1].t <= POLE) j--; while (k < R.length - 1 && R[k + 1].t - R[k].t <= POLE) k++; return R.slice(j, k + 1).map(q => ({...q, bod: plus(bod, e, q.t)}));
}

// miesto latky na väzníku (prierez hr × w naplocho na ploche v bode P, v = po ploche, n = od dreva) je voľné – nenarazí na iné drevo toho istého väzníka
function volno(x, P, v, n, [hr, w]) { return !x.dreva.some(d => { if (d.ram) return false; let B = d.B.map(q => { const e = odcitaj(q, P); return [skalar(e, v), skalar(e, n)]; }); for (const [a, b, c] of [[1, 0, -w / 2], [-1, 0, -w / 2], [0, 1, -hr], [0, -1, 0]]) { B = orez(B, a, b, c); if (B.length < 3) return false; } return Math.abs(plocha(B)) > TESNE; }); }
const TESNE = 60;      // mm²: dotyk v rohu nie je prekážka
// latka posunutá po páse o k (vedľa predošlej) na ňom ešte leží celou šírkou a nenarazí
function vedla(x, d, {P, v, n}, k, [hr, w]) { const Q = [P[0] + v[0] * k, P[1] + v[1] * k]; return [-1, 0, 1].every(j => { const q = pas(x, d, Q[0] + v[0] * j * w / 2); return q && Math.abs(skalar(odcitaj([Q[0] + v[0] * j * w / 2, Q[1] + v[1] * j * w / 2], q.P), n)) <= MEDZERA; }) && volno(x, Q, v, n, [hr, w]); }
// miesto na páse čo najbližšie k s, kde sa latka naplocho zmestí vedľa diagonál a uzlov; dlha = rad je dlhší ako jedna latka, vedľa má byť miesto na druhú
export function volneMiestoLatky(x, d, s, [hr, w], dlha = false) {
  for (let t = 0; t <= DOSAH; t += HLADA) for (const zn of t ? [1, -1] : [1]) { const q = pas(x, d, s + t * zn); if (q && volno(x, q.P, q.v, q.n, [hr, w + 2 * VOLA]) && vedla(x, d, q, 0, [hr, w]) && (!dlha || [1, -1].some(z => vedla(x, d, q, z * (w + VEDLA), [hr, w])))) return s + t * zn; } return s;
}
const VOLA = 5, HLADA = 5;      // mm medzi latkou a diagonálou; krok hľadania
// latka od kontaktu A po kontakt B (body v priestore na dreve), naplocho na ploche s kolmicou N; e = smer naprieč väzníkmi, bok = posun do šírky
function latka(p, A, B, N, za, bok = 0) { const [h, w] = p.s, U = jed(od(B, A)), n = jed(pl(N, U, -sk(N, U))), W = krat(n, U), c = Math.abs(skalar(U, jednotkovy(odcitaj(p.b, p.a)))) || 1, z = za / c, P = pl(pl(A, U, -z), W, bok), L = Math.hypot(...od(B, A)) + 2 * z; return {L, d: {meno: 'latka', ram: {P, U, V: W, N: n}, B: [[0, -w / 2], [L, -w / 2], [L, w / 2], [0, w / 2]], k0: 0, k1: h, rozmer: {a: Math.min(h, w), b: Math.max(h, w), L: Math.round(L)}}}; }
const meno = x => x.znacka || cisloPrvku(x.p), menaVaz = K => [...new Set(K.map(k => meno(k.x)))].join(', ');
export function tahStuzenia(p, V, z0) {
  const e = jednotkovy(odcitaj(p.b, p.a)), L = dlzka(odcitaj(p.b, p.a)), K = []; for (const x of V) { if (!jeVaznik(x) || x.p.pd !== p.pd) continue; const m = vektorovy(e, x.u); if (Math.abs(m) < 0.3) continue; const g = odcitaj(x.p.a, p.a), t = vektorovy(g, x.u) / m, s = vektorovy(g, e) / m; if (t < -x.sirka || t > L + x.sirka || s < x.tvar.S[0] || s > x.tvar.S[1]) continue; K.push({x, t, s}); } K.sort((a, b) => a.t - b.t);
  if (K.length < 2) return {K, latky: [], chyby: ['stuženie nejde cez dva väzníky']}; const T = p.d === 'dd' ? krize(p, K, z0) : pozdlzne(p, K, z0, e); return {K, ...T};
}
const zaVaznik = x => x.sirka / 2 + PRESAH;
// kríže: v každom poli dve latky, prvá na jednej a druhá na druhej strane diagonály; šikmá latka zaberie na diagonále viac než svoju šírku (šikmý rez cez hrúbku väzníka), preto končí ďalej od uzla
function krize(p, K, z0) {
  const Q = K.map(k => diagonala(k.x, k.s, p.h == null ? null : z0 + p.h)), pole = i => K[i + 1] ? K[i + 1].t - K[i].t : 0, jePole = i => i >= 0 && pole(i) >= NAJMENSIE_POLE, konce = K.map((k, i) => !Q[i] ? null : Q[i].hrany.map(h => { const w = Math.max(p.s[1], ...[i - 1, i].filter(jePole).map(j => { const q = h.l / pole(j); return p.s[1] * Math.hypot(1, q) + k.x.sirka * q; })); return [-1, 1].map(zn => { for (let m = h.l / 2 - w / 2; m > 0; m -= HLADA) { const P = [h.P[0] + Q[i].w[0] * m * zn, h.P[1] + Q[i].w[1] * m * zn]; if (volno(k.x, P, Q[i].w, h.n, [p.s[0], w])) return P; } return null; }); }));
  const zle = K.map((_, i) => !konce[i] || konce[i].some(([a, b]) => !a || !b || dlzka(odcitaj(a, b)) < NAJKRATSIA)), bez = K.filter((_, i) => zle[i]), latky = [];
  for (let i = 0; i + 1 < K.length; i++) { if (!jePole(i) || zle[i] || zle[i + 1]) continue; for (const j of [0, 1]) latky.push({k: [i, i + 1], ...latka(p, tri(K[i].x, konce[i][j][j ? 0 : 1]), tri(K[i + 1].x, konce[i + 1][j][j ? 1 : 0]), smer3(K[i].x, Q[i].hrany[j].n), Math.max(zaVaznik(K[i].x), zaVaznik(K[i + 1].x)))}); }
  return {latky, chyby: bez.length ? ['na ' + menaVaz(bez) + ' nie je diagonála, na ktorú by sa kríž pribil'] : []};
}
// pozdĺžna latka: cez čo najviac väzníkov naraz, ďalšia vedľa nej s presahom cez jedno pole; vedľa ide na tú stranu, kde je miesto
function pozdlzne(p, K, z0, e) {
  const chyby = [], C = K.map(({x, s}) => { if (p.d === 'pd') { const q = diagonala(x, s, p.h == null ? null : z0 + p.h); if (!q) return null; const hore = q.hrany[0].n[1] >= 0 ? 0 : 1, h = q.hrany[p.str ? 1 - hore : hore], m = k => volno(x, [h.P[0] + q.w[0] * k, h.P[1] + q.w[1] * k], q.w, h.n, p.s); return {x, P: tri(x, h.P), N: smer3(x, h.n), v: smer3(x, q.w), volno: m(0), vedla: k => Math.abs(k) + p.s[1] / 2 <= h.l / 2 && m(k)}; }
    const q = pas(x, p.d, s); return q && {x, P: tri(x, q.P), N: smer3(x, q.n), v: smer3(x, q.v), volno: volno(x, q.P, q.v, q.n, p.s), vedla: k => vedla(x, p.d, q, k, p.s)}; });
  const zle = K.filter((_, i) => C[i] && !C[i].volno), bez = K.filter((_, i) => !C[i]); if (zle.length) chyby.push('na ' + menaVaz(zle) + ' latka naráža na iné drevo väzníka'); if (bez.length) chyby.push('na ' + menaVaz(bez) + ' nemá latka na čom držať');
  const I = K.map((_, i) => i).filter(i => C[i]), vzd = (i, j) => Math.hypot(...od(C[j].P, C[i].P)), useky = []; for (let i = 0; i < I.length - 1;) { let j = i + 1; while (j + 1 < I.length && vzd(I[i], I[j + 1]) + 2 * (K[I[i]].x.sirka + PRESAH) <= p.dl) j++; useky.push([i, j]); if (j === I.length - 1) break; i = Math.max(i + 1, j - 1); }
  const krok = p.s[1] + VEDLA, bokom = zn => useky.every(([i, j], r) => r % 2 === 0 || I.slice(i, j + 1).every(k => C[k].vedla(zn * krok * (Math.sign(sk(krat(C[k].N, [...e, 0]), C[k].v)) || 1)))), strana = bokom(1) || !bokom(-1) ? 1 : -1; if (useky.length > 1 && !zle.length && !bokom(strana)) chyby.push('latka naráža – vedľa nej nie je miesto na nadviazanie');
  const latky = useky.map(([i, j], r) => { const a = I[i], b = I[j], q = latka(p, C[a].P, C[b].P, C[a].N, Math.max(zaVaznik(K[a].x), zaVaznik(K[b].x)), r % 2 ? strana * krok : 0); for (let m = i + 1; m < j; m++) { const c = C[I[m]], v = sk(od(c.P, q.d.ram.P), q.d.ram.N); if (Math.abs(v) > MEDZERA) chyby.push('na ' + meno(c.x) + (v < 0 ? ' je medzera ' : ' latka zasahuje o ') + Math.round(Math.abs(v)) + ' mm'); } return {k: I.slice(i, j + 1), ...q}; });
  return {latky, chyby: [...new Set(chyby)]};
}
export const skladova = L => Math.ceil(L / KROK - 1e-6) * KROK;
export function vypisStuzenia(V) {
  const M = new Map(); for (const x of V) { if (x.p.typ !== 'stuz') continue; const [a, b] = [Math.min(...x.p.s), Math.max(...x.p.s)], k = [x.p.d, a, b, x.p.tr].join('|'), q = M.get(k) || M.set(k, {d: x.p.d, znacka: druhStuzenia(x.p.d)[1], a, b, tr: x.p.tr, D: new Map(), bm: 0}).get(k); for (const d of x.dreva) { const L = skladova(d.rozmer.L); q.D.set(L, (q.D.get(L) || 0) + 1); q.bm += L; } }
  const poradie = DRUHY_STUZENIA.map(q => q[0]); return [...M.values()].map(({D, bm, ...q}) => ({...q, kusy: [...D].sort((x, y) => x[0] - y[0]), bm: Math.round(bm / 100) / 10})).sort((x, y) => poradie.indexOf(x.d) - poradie.indexOf(y.d) || x.a - y.a);
}

const bod = q => Array.isArray(q) && q.length === 2 && q.every(Number.isFinite), kladne = v => Number.isFinite(v) && v > 0;
export const STUZ = {
  typ: 'stuz', pred: 'zs', meno: 'stuženie', druhy: [['stuz', 'stuženie', 'Krov', 'stuzDd']],
  platny(p) { if (!bod(p.a) || !bod(p.b) || dlzka(odcitaj(p.b, p.a)) < 1) return false; if (!DRUHY_STUZENIA.some(q => q[0] === p.d)) p.d = 'dp'; if (!Array.isArray(p.s) || p.s.length !== 2 || !p.s.every(kladne)) p.s = STUZ0.s.slice(); if (!/^C\d\d$/.test(p.tr)) p.tr = STUZ0.tr; if (!(p.dl >= 1000)) p.dl = STUZ0.dl; if (!Number.isFinite(p.h)) delete p.h; if (p.str !== true) delete p.str; return true; },
  body: p => [p.a, p.b],
  dreva: (prvky, typy, podlazia, V) => prvky.filter(p => p.typ === 'stuz').map(p => { const pd = podlazia.find(q => q.id === p.pd) || podlazia[0], T = tahStuzenia(p, V, pd.z), u = jednotkovy(odcitaj(p.b, p.a)), zaklad = {p, u, n: [-u[1], u[0]], sirka: p.s[1], vzhlad: 'stuz' + p.d[0].toUpperCase() + p.d[1], chyby: T.chyby.map(t => ({t}))}; if (!T.latky.length) return {...zaklad, dreva: [], chyba: 'stuženie nemá na čom držať'};
    const Z = T.latky.flatMap(q => [q.d.ram.P[2], q.d.ram.P[2] + q.d.ram.U[2] * q.L]); return {...zaklad, ks: T.latky.length, vaznikov: T.K.length, dreva: T.latky.map(q => q.d), tvar: {S: [0, dlzka(odcitaj(p.b, p.a))], H: [[0, Math.max(...Z)], [dlzka(odcitaj(p.b, p.a)), Math.max(...Z)]], z0: Math.min(...Z), L: Math.max(...T.latky.map(q => q.L))}}; }),
  kontrola: (m, V) => V.filter(x => x.p.typ === 'stuz' && (x.chyba || x.chyby.length)).map(x => { const T = tahStuzenia(x.p, V, (m.podlazia.find(q => q.id === x.p.pd) || m.podlazia[0]).z), k = T.K[0], ide = /naráža/.test((x.chyby[0] || {}).t) && k && (x.p.d === 'dp' || x.p.d === 'hp') ? volneMiestoLatky(k.x, x.p.d, k.s, x.p.s, T.latky.length > 1) - k.s : 0, d = [k ? k.x.u[0] * ide : 0, k ? k.x.u[1] * ide : 0];
    return {ids: [x.p.id], text: 'Stuženie ' + druhStuzenia(x.p.d)[1] + ': ' + (x.chyba || x.chyby[0].t), ...(Math.abs(ide) > 1 ? {oprava: {n: 'Posunúť vedľa', fn: M => { const p = M.prvky.find(q => q.id === x.p.id); if (p) { p.a = plus(p.a, d).map(Math.round); p.b = plus(p.b, d).map(Math.round); } }}} : {})}; }),
};
