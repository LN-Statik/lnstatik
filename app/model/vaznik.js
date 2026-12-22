// Väzník ako väzba (22. 12. používateľ: „áno väzba… áno A má byť hlavné kreslenie“): zvislý rez krovom postavený na čiare a→b v pôdoryse.
//   prvok {id, typ:'vaznik', pd, hl, a, b, tid} · typ (model.typy) {id:'V1', t (hrúbka), hp, dp, di (výšky: horný pás, dolný pás, diagonály), pole (najväčšie pole horného pásu), uzly?}
// Tvar sa neukladá – počíta sa zo strechy a stien: horná hrana horného pásu leží presne na strešnej rovine (drevo cez ňu nikdy nepretŕča),
// dolný pás je vodorovný a leží na pomúrnici (na najvyššej z krajných stien pod čiarou). Pri zmene sklonu alebo stien sa tvar prepočíta sám.
//   Uzly horného pásu = lomy strechy + delenie úsekov na rovnaké polia najviac po typ.pole; uzol dolného pásu v strede medzi nimi; výplň cik-cak, jediný uzol = zvislica,
//   vysoký koniec = koncová zvislica. Vlastné uzly (typ.uzly {n, h:[[úsek, podiel]…], d:[podiel…]}, z okna Rez) platia pri rovnakom počte úsekov strechy, inak automaticky.
//   Uloženie určuje strecha (r.uloz, odkvap.js): 'sp' = dolný pás ide až po okraj presahu, 'hp' = dolný pás končí na obryse stien a presahuje len horný pás; na vysokej strane presahuje vždy horný pás.
//   Strecha bez uloženia (staršie projekty) = väzník len po nakreslenú čiaru. Vlastná výplň typu (typ.pruty, nakreslená v reze – pruty.js) nahradí automatickú.
//   Prúty sa neprekrývajú: pás v lome po osi uhla, diagonály zvislým rezom v uzle a po líce pásov.
// Vlastník: tento súbor (čistý výpočet tvaru, bez statiky); zvonka vazniky(prvky, typy, podlazia) → [{p, typ, znacka, u, n, tvar | chyba}], typVaznika, platneTypyVaznikov, platnyVaznik, uzlyZTvaru, zoznamPrutov, radVazieb, rozostup, novyRozostup (rad platí aj pre väzby krovu).
//   dreva = prúty ako dosky v priestore (spoločný tvar dreva – dreva.js)
//   tvar = {z0 (spodok), S:[od, do] po čiare (celý), W (rozsah dolného pásu a osi pásov – pruty.js), H:[[s, z]…] (strecha), pruty:[{d:'hp'|'dp'|'di'|'zv', B:[[s, z]…]}], uzly:{h:[{s, z, pevny}], d:[{s, z}]}}; s = vzdialenosť od bodu a, z = absolútna výška (mm)
import {odcitaj, jednotkovy, kolmy, plus, skalar, vektorovy, dlzka, orez, plocha} from './rovina.js';
import {rozsah, usekyStrechy, naCiare, poOkraj, podklady, EPS} from './podklad.js';
import {platnePruty, telesaPrutov} from './pruty.js';

export const TYP_VAZNIKA = {t: 45, hp: 120, dp: 120, di: 80, pole: 2500};      // predvolený typ – všetko sa dá zmeniť v paneli
export const typVaznika = (typy, id) => (typy || []).find(t => t.id === id) || Object.assign({id: id || 'V1'}, TYP_VAZNIKA);

// ── kontrola pri otvorení súboru
const kladne = (v, z) => Number.isFinite(v) && v > 0 ? v : z, podiel = x => Number.isFinite(x) && x > 0 && x < 1;
export const platneTypyVaznikov = T => T.filter(t => t && /^V\d+$/.test(t.id)).map(t => { const o = {id: t.id}; for (const k of Object.keys(TYP_VAZNIKA)) o[k] = kladne(t[k], TYP_VAZNIKA[k]);
  const U = t.uzly; if (U && U.n > 0 && Array.isArray(U.h) && Array.isArray(U.d) && U.h.every(x => Array.isArray(x) && x[0] >= 0 && x[0] < U.n && podiel(x[1])) && U.d.every(podiel)) o.uzly = {n: U.n, h: U.h, d: U.d}; if (Array.isArray(t.pruty)) o.pruty = platnePruty(t.pruty); return o; });
const bodOk = P => Array.isArray(P) && P.length === 2 && P.every(Number.isFinite);
export const platnyVaznik = p => bodOk(p.a) && bodOk(p.b) && dlzka(odcitaj(p.b, p.a)) >= 1 && typeof p.tid === 'string';

function tvarVaznika(P, u, L, typ, nad, opory) {
  const {uloz} = nad.r, presahuje = uloz === 'sp' || uloz === 'hp', {hp, dp, di, pole} = typ; let U = presahuje ? poOkraj(P, u, L, nad) : usekyStrechy(P, u, 0, L, nad.plochy); if (!U || !U.length) return {chyba: 'Nad väzníkom nie je strešná rovina.'};
  // uloženie: vrch krajných stien (pomúrnic) pod čiarou – vyšší z nich
  const zS = s => { const k = U.find(x => s <= x[1]) || U[U.length - 1]; return k[2] * s + k[3]; };
  const K0 = Math.min(0, U[0][0]), K1 = Math.max(L, U[U.length - 1][1]), O = opory.map(o => naCiare(P, u, K0, K1, o)).filter(Boolean), L0 = O.length && O.reduce((a, b) => b.s0 < a.s0 ? b : a), P0 = O.length && O.reduce((a, b) => b.s1 > a.s1 ? b : a);
  const z0 = O.length ? Math.max(L0.z, P0.z) : nad.z;
  // konce: kde dolný pás končí na obryse stien (b0, b1), presahuje len horný pás
  const ob = presahuje && rozsah(P, u, K0, K1, nad.r.body), horny = (x, b, von, smer) => ob && Math.abs(b - von) > EPS && !(uloz === 'sp' && x[2] * smer > 1e-6) && zS(b) >= z0 + dp - 1;
  const p0 = horny(U[0], ob && ob[0], U[0][0], 1), p1 = horny(U[U.length - 1], ob && ob[1], U[U.length - 1][1], -1);
  // len časť, kde je strecha nad uložením (tam sa väzník končí špicou)
  U = U.map(([a, b, k, q]) => { if (Math.abs(k) > 1e-9) { const x = (z0 - q) / k; if (k > 0) { if (!p0) a = Math.max(a, x); } else if (!p1) b = Math.min(b, x); } else if (q <= z0) b = a; return [a, b, k, q]; });
  { let naj = [], K = []; for (const x of U.concat([[0, 0]])) { if (x[1] - x[0] > EPS) { if (K.length && x[0] - K[K.length - 1][1] > EPS) K = []; K.push(x); if (!naj.length || K[K.length - 1][1] - K[0][0] > naj[naj.length - 1][1] - naj[0][0]) naj = K; } else K = []; } U = naj.slice(); }
  if (!U.length) return {chyba: 'Strecha je nižšie ako uloženie väzníka.'};
  const T0 = U[0][0], T1 = U[U.length - 1][1], S0 = p0 ? ob[0] : T0, S1 = p1 ? ob[1] : T1, n = U.length, zv = x => hp * Math.hypot(1, x[2]), zd = z0 + dp, H = [[T0, U[0][2] * T0 + U[0][3]], ...U.map(x => [x[1], x[2] * x[1] + x[3]])];
  if (Math.max(...H.map(p => p[1])) - z0 < dp + Math.max(...U.map(zv))) return {chyba: 'Medzi stenou a strechou nie je miesto na väzník.'};
  const usek = s => Math.max(0, U.findIndex(x => s <= x[1] + EPS)), zH = s => { const x = U[usek(s)]; return x[2] * s + x[3]; }, zSpod = s => { const x = U[usek(s)]; return x[2] * s + x[3] - zv(x); };      // horná hrana, spodok horného pásu
  const lomU = i => { const a = U[i - 1], b = U[i]; const s = (b[3] - zv(b) - a[3] + zv(a)) / (a[2] - b[2]); return [s, a[2] * s + a[3] - zv(a)]; };      // spodný roh pásu v lome (os uhla)
  const spod = [[T0, H[0][1] - zv(U[0])], ...U.slice(1).map((_, i) => lomU(i + 1)), [T1, H[n][1] - zv(U[n - 1])]], pruty = [], pridaj = (d, B, os) => { if (B.length >= 3 && Math.abs(plocha(B)) > 100) pruty.push(os ? {d, B, os} : {d, B}); };
  const nadZ = (B, z) => orez(B, 0, -1, z), podPrv = (B, x) => orez(B, -x[2], 1, zv(x) - x[3]), od = (B, s) => orez(B, -1, 0, s), po = (B, s) => orez(B, 1, 0, -s);      // orezania: nad výškou z, pod spodkom pásu x, s ≥, s ≤
  // dolný pás: vodorovný, na koncoch zrezaný strechou
  { const X = new Set([S0, S1, ...U.slice(1).map(x => x[0]).filter(s => s > S0 && s < S1), ...U.flatMap(x => Math.abs(x[2]) > 1e-9 ? [(zd - x[3]) / x[2]] : []).filter(s => s > S0 && s < S1 && Math.abs(zH(s) - zd) < 1)]);
    const V = [...X].sort((a, b) => a - b).map(s => [s, Math.min(zd, zH(s))]).filter((p, i, A) => !(i && i < A.length - 1 && p[1] === zd && A[i - 1][1] === zd && A[i + 1][1] === zd)); pridaj('dp', [[S0, z0], [S1, z0], ...V.reverse()].filter((p, i, A) => dlzka(odcitaj(p, A[(i + 1) % A.length])) > EPS)); }
  // horný pás: nad dolným pásom sa oň opiera (rez vo výške zd), v presahu ide celý
  U.forEach((x, i) => { const vlavo = p0 && x[0] < S0, vpravo = p1 && x[1] > S1; if (!vlavo && !vpravo) return pridaj('hp', nadZ([spod[i], spod[i + 1], H[i + 1], H[i]], zd));
    const f = s => x[2] * s + x[3] - zv(x), kr = Math.abs(x[2]) > 1e-9 ? (zd - x[3] + zv(x)) / x[2] : null, a = vlavo ? [S0, f(S0)] : spod[i], b = vpravo ? [S1, f(S1)] : spod[i + 1], D = [];      // kr = kde spodok pásu pretína vrch dolného
    if (vlavo) D.push(spod[i], a); D.push([a[0], Math.max(a[1], zd)]); if (kr != null && kr > a[0] && kr < b[0]) D.push([kr, zd]); D.push([b[0], Math.max(b[1], zd)]); if (vpravo) D.push(b, spod[i + 1]);
    pridaj('hp', [...D, H[i + 1], H[i]].filter((p, j, A) => dlzka(odcitaj(p, A[(j + 1) % A.length])) > EPS)); });
  // koncové zvislice pri vysokých koncoch
  const miesto = s => zSpod(s) - zd, vys = [miesto(S0) > 2 * di, miesto(S1) > 2 * di], hrany = [vys[0] ? S0 + di : S0, vys[1] ? S1 - di : S1];
  const podPas = B => { const i0 = usek(Math.min(...B.map(p => p[0])) + EPS), i1 = usek(Math.max(...B.map(p => p[0])) - EPS); for (let i = i0; i <= i1; i++) B = podPrv(B, U[i]);
    for (const [j, v] of [[i0 - 1, i0], [i1 + 1, i1]]) if (U[j] && (j < v ? U[j][2] > U[v][2] : U[v][2] > U[j][2])) B = podPrv(B, U[j]); return B; };      // susedný pás zasahuje spodkom cez lom
  const stlpik = (a, b) => podPas([[a, zd], [b, zd], [b, 1e7], [a, 1e7]]);
  if (vys[0]) pridaj('zv', stlpik(S0, S0 + di)); if (vys[1]) pridaj('zv', stlpik(S1 - di, S1));
  // uzly horného pásu: lomy, vysoké konce, delenie úsekov
  const vlast = typ.uzly && typ.uzly.n === n ? typ.uzly : null, T = [];
  if (vys[0]) T.push({s: S0, pevny: true, konec: true});
  const useky = U.map(x => [Math.max(x[0], S0), Math.min(x[1], S1)]).map(([a, b]) => [a, Math.max(a, b)]);
  useky.forEach((x, i) => { const d = x[1] - x[0], k = Math.max(1, Math.ceil((d - 1) / pole)), F = vlast ? vlast.h.filter(q => q[0] === i).map(q => q[1]).sort((a, b) => a - b) : Array.from({length: k - 1}, (_, j) => (j + 1) / k);
    F.forEach(f => T.push({s: x[0] + d * f, usek: i, podiel: f})); if (i < n - 1) T.push({s: x[1], pevny: true}); });
  if (vys[1]) T.push({s: S1, pevny: true, konec: true});
  const TT = T.filter(t => t.konec || miesto(t.s) > di).map(t => ({...t, z: zH(t.s) - zv(U[usek(t.s)]) / 2})), D = TT.slice(1).map((t, i) => { const a = TT[i].s, f = vlast && vlast.d.length === TT.length - 1 ? vlast.d[i] : 0.5; return {s: a + (t.s - a) * f, z: z0 + dp / 2, od: a, po: t.s, podiel: f}; });
  const W = {S0, S1, z0, zd: z0 + dp / 2, zh: s => zH(s) - zv(U[usek(s)]) / 2, orez: B => podPas(nadZ(B, zd))};
  // výplň: diagonála medzi stredmi pásov, orezaná zvislo v uzloch a po líce pásov
  const diag = (t, d) => { const A = [t.s, t.z], B = [d.s, d.z], v = jednotkovy(odcitaj(B, A)), m = kolmy(v), k = di / 2, C = plus(A, v, -4 * hp), E = plus(B, v, 4 * dp); let Q = [plus(C, m, k), plus(C, m, -k), plus(E, m, -k), plus(E, m, k)]; if (plocha(Q) < 0) Q.reverse();
    Q = po(od(nadZ(Q, zd), Math.max(hrany[0], Math.min(t.s, d.s))), Math.min(hrany[1], Math.max(t.s, d.s))); if (Q.length >= 3) Q = podPas(Q); pridaj('di', Q, [A, B]); };
  if (typ.pruty) for (const x of telesaPrutov(typ.pruty, W)) { pridaj('di', x.B, x.os); pruty[pruty.length - 1].i = x.i; }
  else { D.forEach((d, i) => { diag(TT[i], d); diag(TT[i + 1], d); });
    if (TT.length === 1 && !TT[0].konec) pridaj('zv', stlpik(TT[0].s - di / 2, TT[0].s + di / 2), [[TT[0].s, TT[0].z], [TT[0].s, W.zd]]); }
  if (!typ.pruty) pruty.filter(x => x.os).forEach((x, i) => { x.i = i; });
  return {z0, S: [T0, T1], W, H, useky, pruty, uzly: typ.pruty ? uzlyPrutov(typ.pruty, W) : {h: TT, d: D, n}, opory: O};
}

// uzly vlastnej výplne: konce prútov na horných a dolných pásoch
function uzlyPrutov(P, W) { const f = k => [...new Set(P.flatMap(p => [p.a, p.b]).filter(x => x[1] === k).map(x => x[0]))].sort((a, b) => a - b).map(x => { const s = W.S0 + x * (W.S1 - W.S0); return {s, z: k === 'h' ? W.zh(s) : W.zd, f: x}; }); return {h: f('h'), d: f('d'), vlastne: true}; }
// výplň typu ako zoznam prútov (pri prvej úprave v reze sa z automatickej stane vlastná)
export function zoznamPrutov(typ, t) { if (typ.pruty) return typ.pruty.map(p => ({...p})); const {S0, S1} = t.W, f = s => (s - S0) / (S1 - S0); return t.pruty.filter(x => x.os).map(x => ({a: [f(x.os[0][0]), 'h'], b: [f(x.os[1][0]), 'd'], v: typ.di})); }

export function vazniky(prvky, typy, podlazia) {
  const V = prvky.filter(p => p.typ === 'vaznik'); if (!V.length) return [];
  const {strechaNad, opory} = podklady(prvky, podlazia);
  const out = V.map(p => { const u = jednotkovy(odcitaj(p.b, p.a)), L = dlzka(odcitaj(p.b, p.a)), typ = typVaznika(typy, p.tid);
    const nad = strechaNad(p.pd, p.a, u, 0, L);
    const t = nad ? tvarVaznika(p.a, u, L, typ, nad, opory(nad.pd)) : {chyba: 'Nad väzníkom nie je strešná rovina.'};
    return Object.assign({p, typ, u, n: kolmy(u), sirka: typ.t}, t.chyba ? {chyba: t.chyba} : {tvar: t, dreva: t.pruty.map(m => ({P: p.a, u, n: kolmy(u), B: m.B, k0: -typ.t / 2, k1: typ.t / 2, meno: m.d, i: m.i}))}); });
  // značky: rovnaký typ a tvar (aj zrkadlový) = rovnaká značka; ďalší tvar toho istého typu V1a, V1b…
  const tvary = new Map();
  for (const x of out) { const D = tvary.get(x.typ.id) || tvary.set(x.typ.id, []).get(x.typ.id); if (!x.tvar) { x.znacka = x.typ.id; continue; }
    const k = kluc(x.tvar); let i = D.indexOf(k); if (i < 0) i = D.push(k) - 1; x.znacka = x.typ.id + (i ? pismeno(i) : ''); }
  return out;
}
const pismeno = i => i > 26 ? pismeno(Math.floor((i - 1) / 26)) + pismeno((i - 1) % 26 + 1) : String.fromCharCode(96 + i);
// tvar na celé 5 mm od svojho začiatku; menší z priameho a zrkadlového
function kluc(t) { const r = v => Math.round(v / 5), B = t.H.concat(t.uzly.h.map(q => [q.s, 0]), t.uzly.d.map(q => [q.s, 0]), t.pruty.filter(x => x.os).flatMap(x => x.os)), h = z => (z ? r(z - t.z0) : 0);
  const K = f => B.map(([s, z]) => r(f(s)) + ':' + h(z)).sort().join(); return [K(s => s - t.S[0]), K(s => t.S[1] - s)].sort()[0]; }

// vlastné uzly typu z tvaru (okno Rez): druh 'h' | 'd', i = poradie uzla, s = nová poloha → uzly alebo null (pevný uzol, mimo susedov)
export function uzlyZTvaru(t, druh, i, s) {
  const h = t.uzly.h.map(q => ({...q})), d = t.uzly.d.map(q => q.podiel), sus = druh === 'h' ? [i ? h[i - 1].s : t.W.S0, i < h.length - 1 ? h[i + 1].s : t.W.S1] : [t.uzly.d[i].od, t.uzly.d[i].po];
  if (!(s > sus[0] + 1 && s < sus[1] - 1)) return null;
  const kraj = j => t.useky[j];
  if (druh === 'd') d[i] = (s - sus[0]) / (sus[1] - sus[0]); else { if (h[i].pevny) return null; const [a, b] = kraj(h[i].usek); if (!(s > a + 1 && s < b - 1)) return null; h[i].podiel = (s - a) / (b - a); }
  return {n: t.uzly.n, h: h.filter(q => !q.pevny).map(q => [q.usek, q.podiel]), d};
}
// ── rad väzníkov: rovnobežné čiary od prvej po bod K; roz = rozostup (null = len prvá a posledná), koniec = posledný presne pri K
export function radVazieb(a, b, K, roz, koniec, t) {
  const u = jednotkovy(odcitaj(b, a)), n = kolmy(u), d = vektorovy(u, odcitaj(K, a)), zn = Math.sign(d) || 1, D = Math.abs(d), P = [0];
  if (roz) for (let x = roz; x <= D + 1; x += roz) P.push(x);
  if ((koniec || !roz) && D - P[P.length - 1] >= t) P.push(D);
  const r = q => q.map(Math.round); return P.map(x => [r(plus(a, n, zn * x)), r(plus(b, n, zn * x))]);
}
// rovnobežné väzníky W (prvky) na nový rozostup – prvý ostáva; mení prvky na mieste
export function novyRozostup(W, roz) {
  const u = jednotkovy(odcitaj(W[0].b, W[0].a)), n = kolmy(u), Z = W.map(p => [skalar(odcitaj(p.a, W[0].a), n), p]).sort((x, y) => x[0] - y[0]), r = q => q.map(Math.round);
  if (Z[Z.length - 1][1] === W[0]) Z.reverse();      // kreslené opačným smerom
  const zn = Z.length > 1 && Z[1][0] < Z[0][0] ? -1 : 1;
  Z.forEach(([d, p], i) => { const o = Z[0][0] + zn * i * roz - d; p.a = r(plus(p.a, n, o)); p.b = r(plus(p.b, n, o)); });
}
// spoločný rozostup rovnobežných väzníkov: číslo, null = rôzny, undefined = nie sú rovnobežné alebo je len jeden
export function rozostup(W) {
  if (W.length < 2) return undefined; const u = jednotkovy(odcitaj(W[0].b, W[0].a)), n = kolmy(u); if (W.some(p => Math.abs(vektorovy(u, jednotkovy(odcitaj(p.b, p.a)))) > 1e-3)) return undefined;
  const Z = W.map(p => skalar(odcitaj(p.a, W[0].a), n)).sort((a, b) => a - b), R = Z.slice(1).map((z, i) => Math.round(z - Z[i])); return R.every(r => Math.abs(r - R[0]) <= 1) ? R[0] : null;
}
