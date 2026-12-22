// Väzník ako väzba (22. 12. používateľ: „áno väzba… áno A má byť hlavné kreslenie“): zvislý rez krovom postavený na čiare a→b v pôdoryse.
//   prvok {id, typ:'vaznik', pd, hl, a, b, tid} · typ (model.typy) {id:'V1', t (hrúbka), hp, dp, di (výšky: horný pás, dolný pás, diagonály), pole (najväčšie pole horného pásu), uzly?}
// Tvar sa neukladá – počíta sa zo strechy a stien: horná hrana horného pásu leží presne na strešnej rovine (drevo cez ňu nikdy nepretŕča),
// dolný pás je vodorovný a leží na pomúrnici (na najvyššej z krajných stien pod čiarou). Pri zmene sklonu alebo stien sa tvar prepočíta sám.
//   Uzly horného pásu = lomy strechy + delenie úsekov na rovnaké polia najviac po typ.pole; uzol dolného pásu v strede medzi nimi; výplň cik-cak, jediný uzol = zvislica,
//   vysoký koniec = koncová zvislica. Vlastné uzly (typ.uzly {n, h:[[úsek, podiel]…], d:[podiel…]}, z okna Rez) platia pri rovnakom počte úsekov strechy, inak automaticky.
//   Prúty sa neprekrývajú: pás v lome po osi uhla, diagonály zvislým rezom v uzle a po líce pásov.
// Vlastník: tento súbor (čistý výpočet tvaru, bez statiky); zvonka vazniky(prvky, typy, podlazia) → [{p, typ, znacka, u, n, tvar | chyba}], typVaznika, platneTypy, platnyVaznik, uzlyZTvaru.
//   tvar = {z0 (spodok), S:[od, do] po čiare, H:[[s, z]…] (strecha), pruty:[{d:'hp'|'dp'|'di'|'zv', B:[[s, z]…]}], uzly:{h:[{s, z, pevny}], d:[{s, z}]}}; s = vzdialenosť od bodu a, z = absolútna výška (mm)
import {odcitaj, jednotkovy, kolmy, plus, skalar, vektorovy, dlzka, orez, plocha} from './rovina.js';
import {plochyStrechy} from './strecha.js';
import {telesaStien} from './steny.js';
import {telesaPom} from './pomurnica.js';

export const TYP_VAZNIKA = {t: 45, hp: 120, dp: 120, di: 80, pole: 2500};      // predvolený typ – všetko sa dá zmeniť v paneli
const EPS = 0.5;
export const typVaznika = (typy, id) => (typy || []).find(t => t.id === id) || Object.assign({id: id || 'V1'}, TYP_VAZNIKA);

// ── kontrola pri otvorení súboru
const kladne = (v, z) => Number.isFinite(v) && v > 0 ? v : z, podiel = x => Number.isFinite(x) && x > 0 && x < 1;
export const platneTypy = T => (Array.isArray(T) ? T : []).filter(t => t && /^V\d+$/.test(t.id)).map(t => { const o = {id: t.id}; for (const k of Object.keys(TYP_VAZNIKA)) o[k] = kladne(t[k], TYP_VAZNIKA[k]);
  const U = t.uzly; if (U && U.n > 0 && Array.isArray(U.h) && Array.isArray(U.d) && U.h.every(x => Array.isArray(x) && x[0] >= 0 && x[0] < U.n && podiel(x[1])) && U.d.every(podiel)) o.uzly = {n: U.n, h: U.h, d: U.d}; return o; });
const bodOk = P => Array.isArray(P) && P.length === 2 && P.every(Number.isFinite);
export const platnyVaznik = p => bodOk(p.a) && bodOk(p.b) && dlzka(odcitaj(p.b, p.a)) >= 1 && typeof p.tid === 'string';

// ── priamka a mnohouholník: rozsah s, kde čiara P + s·u leží v B (aj nevypuklý – od prvého po posledný bod), alebo null
function rozsah(P, u, L, B) {
  const n = kolmy(u), S = [];
  for (let i = 0; i < B.length; i++) { const a = odcitaj(B[i], P), b = odcitaj(B[(i + 1) % B.length], P), ya = skalar(a, n), yb = skalar(b, n), xa = skalar(a, u), xb = skalar(b, u);
    if (Math.abs(ya) <= EPS) S.push(xa); if (ya * yb < 0) S.push(xa + (xb - xa) * ya / (ya - yb)); }
  if (!S.length) return null; const od = Math.max(-EPS, Math.min(...S)), po = Math.min(L + EPS, Math.max(...S)); return po >= od ? [od, po] : null;
}
// strecha nad čiarou: úseky [s0, s1, sklon k, posun q] (z = k·s + q), spojité, bez zbytočných lomov; pri medzere najdlhší súvislý kus
function usekyStrechy(P, u, L, plochy) {
  const R = plochy.map(f => { const r = rozsah(P, u, L, f.body); return r && r[1] - r[0] > EPS ? [r[0], r[1], f.rov[0] * u[0] + f.rov[1] * u[1], f.rov[0] * P[0] + f.rov[1] * P[1] + f.rov[2]] : null; }).filter(Boolean).sort((a, b) => a[0] - b[0] || b[1] - a[1]);
  const kusy = []; let K = null;
  for (let [a, b, k, q] of R) {
    const po = K && K[K.length - 1]; if (po) { if (b <= po[1] + EPS) continue; a = Math.max(a, po[1]); }
    if (!po || a > po[1] + 2 || Math.abs(k * a + q - po[2] * a - po[3]) > 2) { kusy.push(K = [[a, b, k, q]]); continue; }
    if (Math.abs(k - po[2]) < 1e-6) po[1] = b; else K.push([a, b, k, q]);
  }
  return kusy.sort((A, B) => B[B.length - 1][1] - B[0][0] - A[A.length - 1][1] + A[0][0])[0] || null;
}

function tvarVaznika(P, u, L, typ, plochy, opory, zNahradna) {
  const {hp, dp, di, pole} = typ; let U = usekyStrechy(P, u, L, plochy); if (!U) return {chyba: 'Nad väzníkom nie je strešná rovina.'};
  // uloženie: vrch krajných stien (pomúrnic) pod čiarou – vyšší z nich
  const zS = s => { const k = U.find(x => s <= x[1]) || U[U.length - 1]; return k[2] * s + k[3]; };
  const O = opory.map(o => { const r = rozsah(P, u, L, o.B); return r && {s0: r[0], s1: r[1], z: o.z}; }).filter(Boolean), L0 = O.length && O.reduce((a, b) => b.s0 < a.s0 ? b : a), P0 = O.length && O.reduce((a, b) => b.s1 > a.s1 ? b : a);
  const z0 = O.length ? Math.max(L0.z, P0.z) : zNahradna;
  // len časť, kde je strecha nad uložením (tam sa väzník končí špicou)
  U = U.map(([a, b, k, q]) => { if (Math.abs(k) > 1e-9) { const x = (z0 - q) / k; if (k > 0) a = Math.max(a, x); else b = Math.min(b, x); } else if (q <= z0) b = a; return [a, b, k, q]; });
  { let naj = [], K = []; for (const x of U.concat([[0, 0]])) { if (x[1] - x[0] > EPS) { if (K.length && x[0] - K[K.length - 1][1] > EPS) K = []; K.push(x); if (!naj.length || K[K.length - 1][1] - K[0][0] > naj[naj.length - 1][1] - naj[0][0]) naj = K; } else K = []; } U = naj.slice(); }
  if (!U.length) return {chyba: 'Strecha je nižšie ako uloženie väzníka.'};
  const S0 = U[0][0], S1 = U[U.length - 1][1], n = U.length, zv = x => hp * Math.hypot(1, x[2]), zd = z0 + dp, H = [[S0, U[0][2] * S0 + U[0][3]], ...U.map(x => [x[1], x[2] * x[1] + x[3]])];
  if (Math.max(...H.map(p => p[1])) - z0 < dp + Math.max(...U.map(zv))) return {chyba: 'Medzi stenou a strechou nie je miesto na väzník.'};
  const usek = s => Math.max(0, U.findIndex(x => s <= x[1] + EPS)), zH = s => { const x = U[usek(s)]; return x[2] * s + x[3]; }, zSpod = s => { const x = U[usek(s)]; return x[2] * s + x[3] - zv(x); };      // horná hrana, spodok horného pásu
  const lomU = i => { const a = U[i - 1], b = U[i]; const s = (b[3] - zv(b) - a[3] + zv(a)) / (a[2] - b[2]); return [s, a[2] * s + a[3] - zv(a)]; };      // spodný roh pásu v lome (os uhla)
  const spod = [[S0, H[0][1] - zv(U[0])], ...U.slice(1).map((_, i) => lomU(i + 1)), [S1, H[n][1] - zv(U[n - 1])]], pruty = [], pridaj = (d, B) => { if (B.length >= 3 && Math.abs(plocha(B)) > 100) pruty.push({d, B}); };
  const nad = (B, z) => orez(B, 0, -1, z), podPrv = (B, x) => orez(B, -x[2], 1, zv(x) - x[3]), od = (B, s) => orez(B, -1, 0, s), po = (B, s) => orez(B, 1, 0, -s);      // orezania: nad výškou z, pod spodkom pásu x, s ≥, s ≤
  // dolný pás: vodorovný, na koncoch zrezaný strechou
  { const X = new Set([S0, S1, ...U.slice(1).map(x => x[0]), ...U.flatMap(x => Math.abs(x[2]) > 1e-9 ? [(zd - x[3]) / x[2]] : []).filter(s => s > S0 && s < S1 && Math.abs(zH(s) - zd) < 1)]);
    const V = [...X].sort((a, b) => a - b).map(s => [s, Math.min(zd, zH(s))]).filter((p, i, A) => !(i && i < A.length - 1 && p[1] === zd && A[i - 1][1] === zd && A[i + 1][1] === zd)); pridaj('dp', [[S0, z0], [S1, z0], ...V.reverse()].filter((p, i, A) => dlzka(odcitaj(p, A[(i + 1) % A.length])) > EPS)); }
  U.forEach((_, i) => pridaj('hp', nad([spod[i], spod[i + 1], H[i + 1], H[i]], zd)));
  // koncové zvislice pri vysokých koncoch
  const miesto = s => zSpod(s) - zd, vys = [miesto(S0) > 2 * di, miesto(S1) > 2 * di], hrany = [vys[0] ? S0 + di : S0, vys[1] ? S1 - di : S1];
  const podPas = B => { const i0 = usek(Math.min(...B.map(p => p[0])) + EPS), i1 = usek(Math.max(...B.map(p => p[0])) - EPS); for (let i = i0; i <= i1; i++) B = podPrv(B, U[i]);
    for (const [j, v] of [[i0 - 1, i0], [i1 + 1, i1]]) if (U[j] && (j < v ? U[j][2] > U[v][2] : U[v][2] > U[j][2])) B = podPrv(B, U[j]); return B; };      // susedný pás zasahuje spodkom cez lom
  const stlpik = (a, b) => podPas([[a, zd], [b, zd], [b, 1e7], [a, 1e7]]);
  if (vys[0]) pridaj('zv', stlpik(S0, S0 + di)); if (vys[1]) pridaj('zv', stlpik(S1 - di, S1));
  // uzly horného pásu: lomy, vysoké konce, delenie úsekov
  const vlast = typ.uzly && typ.uzly.n === n ? typ.uzly : null, T = [];
  if (vys[0]) T.push({s: S0, pevny: true, konec: true});
  U.forEach((x, i) => { const d = x[1] - x[0], k = Math.max(1, Math.ceil((d - 1) / pole)), F = vlast ? vlast.h.filter(q => q[0] === i).map(q => q[1]).sort((a, b) => a - b) : Array.from({length: k - 1}, (_, j) => (j + 1) / k);
    F.forEach(f => T.push({s: x[0] + d * f, usek: i, podiel: f})); if (i < n - 1) T.push({s: x[1], pevny: true}); });
  if (vys[1]) T.push({s: S1, pevny: true, konec: true});
  const TT = T.filter(t => t.konec || miesto(t.s) > di).map(t => ({...t, z: zH(t.s) - zv(U[usek(t.s)]) / 2})), D = TT.slice(1).map((t, i) => { const a = TT[i].s, f = vlast && vlast.d.length === TT.length - 1 ? vlast.d[i] : 0.5; return {s: a + (t.s - a) * f, z: z0 + dp / 2, od: a, po: t.s, podiel: f}; });
  // výplň: diagonála medzi stredmi pásov, orezaná zvislo v uzloch a po líce pásov
  const diag = (t, d) => { const A = [t.s, t.z], B = [d.s, d.z], v = jednotkovy(odcitaj(B, A)), m = kolmy(v), k = di / 2, C = plus(A, v, -4 * hp), E = plus(B, v, 4 * dp); let Q = [plus(C, m, k), plus(C, m, -k), plus(E, m, -k), plus(E, m, k)]; if (plocha(Q) < 0) Q.reverse();
    Q = po(od(nad(Q, zd), Math.max(hrany[0], Math.min(t.s, d.s))), Math.min(hrany[1], Math.max(t.s, d.s))); if (Q.length >= 3) Q = podPas(Q); pridaj('di', Q); };
  D.forEach((d, i) => { diag(TT[i], d); diag(TT[i + 1], d); });
  if (TT.length === 1 && !TT[0].konec) pridaj('zv', stlpik(TT[0].s - di / 2, TT[0].s + di / 2));
  return {z0, S: [S0, S1], H, pruty, uzly: {h: TT, d: D, n}, opory: O.filter(o => Math.abs(o.z - z0) < 1)};
}

export function vazniky(prvky, typy, podlazia) {
  const V = prvky.filter(p => p.typ === 'vaznik'); if (!V.length) return [];
  const pd = id => podlazia.find(x => x.id === id) || podlazia[0], steny = prvky.filter(p => p.typ === 'stena'), T = telesaStien(steny);
  const opory = steny.flatMap(w => { const z = pd(w.pd).z + w.v, K = telesaPom(w, T.get(w.id).pom); return K.length ? K.map(k => ({pd: pd(w.pd).id, B: k.B, z: z + k.v})) : [{pd: pd(w.pd).id, B: T.get(w.id).stena, z}]; });
  const strechy = prvky.filter(p => p.typ === 'strecha').map(s => ({pd: pd(s.pd).id, z: pd(s.pd).z + pd(s.pd).h, R: plochyStrechy(s, pd(s.pd).z + pd(s.pd).h + (s.dz || 0))})).filter(x => !x.R.chyba);
  const out = V.map(p => { const u = jednotkovy(odcitaj(p.b, p.a)), L = dlzka(odcitaj(p.b, p.a)), typ = typVaznika(typy, p.tid), moje = pd(p.pd).id;
    // strecha: najprv na podlaží väzníka, inak najnižšia nad ním; steny z podlažia tej strechy
    const nad = strechy.filter(x => x.R.plochy.some(f => { const r = rozsah(p.a, u, L, f.body); return r && r[1] - r[0] > EPS; })).sort((a, b) => (b.pd === moje) - (a.pd === moje) || a.z - b.z)[0];
    const t = nad ? tvarVaznika(p.a, u, L, typ, nad.R.plochy, opory.filter(o => o.pd === nad.pd), nad.z) : {chyba: 'Nad väzníkom nie je strešná rovina.'};
    return Object.assign({p, typ, u, n: kolmy(u)}, t.chyba ? {chyba: t.chyba} : {tvar: t}); });
  // značky: rovnaký typ a tvar (aj zrkadlový) = rovnaká značka; ďalší tvar toho istého typu V1a, V1b…
  const tvary = new Map();
  for (const x of out) { const D = tvary.get(x.typ.id) || tvary.set(x.typ.id, []).get(x.typ.id); if (!x.tvar) { x.znacka = x.typ.id; continue; }
    const k = kluc(x.tvar); let i = D.indexOf(k); if (i < 0) i = D.push(k) - 1; x.znacka = x.typ.id + (i ? pismeno(i) : ''); }
  return out;
}
const pismeno = i => i > 26 ? pismeno(Math.floor((i - 1) / 26)) + pismeno((i - 1) % 26 + 1) : String.fromCharCode(96 + i);
// tvar na celé 5 mm od svojho začiatku; menší z priameho a zrkadlového
function kluc(t) { const r = v => Math.round(v / 5), B = t.H.concat(t.uzly.h.map(q => [q.s, 0]), t.uzly.d.map(q => [q.s, 0])), h = z => (z ? r(z - t.z0) : 0);
  const K = f => B.map(([s, z]) => r(f(s)) + ':' + h(z)).sort().join(); return [K(s => s - t.S[0]), K(s => t.S[1] - s)].sort()[0]; }

// vlastné uzly typu z tvaru (okno Rez): druh 'h' | 'd', i = poradie uzla, s = nová poloha → uzly alebo null (pevný uzol, mimo susedov)
export function uzlyZTvaru(t, druh, i, s) {
  const h = t.uzly.h.map(q => ({...q})), d = t.uzly.d.map(q => q.podiel), sus = druh === 'h' ? [i ? h[i - 1].s : t.S[0], i < h.length - 1 ? h[i + 1].s : t.S[1]] : [t.uzly.d[i].od, t.uzly.d[i].po];
  if (!(s > sus[0] + 1 && s < sus[1] - 1)) return null;
  const kraj = j => [t.H[j][0], t.H[j + 1][0]];
  if (druh === 'd') d[i] = (s - sus[0]) / (sus[1] - sus[0]); else { if (h[i].pevny) return null; const [a, b] = kraj(h[i].usek); if (!(s > a + 1 && s < b - 1)) return null; h[i].podiel = (s - a) / (b - a); }
  return {n: t.uzly.n, h: h.filter(q => !q.pevny).map(q => [q.usek, q.podiel]), d};
}
// súvislý kus čiary väzníka v pôdoryse: obdĺžnik so šírkou t (mm)
export const podorysVaznika = x => { const [a, b] = x.tvar ? x.tvar.S : [0, dlzka(odcitaj(x.p.b, x.p.a))], k = x.typ.t / 2, B = s => plus(x.p.a, x.u, s); return [plus(B(a), x.n, -k), plus(B(b), x.n, -k), plus(B(b), x.n, k), plus(B(a), x.n, k)]; };

// ── rad väzníkov: rovnobežné čiary od prvej po bod K; roz = rozostup, koniec = posledný presne pri K
export function radVazieb(a, b, K, roz, koniec, t) {
  const u = jednotkovy(odcitaj(b, a)), n = kolmy(u), d = vektorovy(u, odcitaj(K, a)), zn = Math.sign(d) || 1, D = Math.abs(d), P = [0];
  for (let x = roz; x <= D + 1; x += roz) P.push(x);
  if (koniec && D - P[P.length - 1] >= t) P.push(D);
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
