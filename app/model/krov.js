// Klasický krov (22. 12. používateľ: „áno väzba“, „teraz sprav časť krov“): priečna väzba (krokvy) na čiare a→b a väznica = väzba v druhom smere (pozdĺžna).
// NIČ SA NESPÁJA SAMO (22. 12. používateľ: „strechu si potrebujem vedieť poskladať tak, ako chcem, a chcem vedieť, čo pritom robím“): v type je presne to, čo na väzbe je; výšky sú čísla používateľa,
//   väznica sa po zmene strechy ani krokiev neposunie. Čo nesedí, ukáže kontrola prienikov (červené hrany + veta); osadenie strechy a dosadnutie väznice sú tlačidlá.
//   väzba   {id, typ:'krov', pd, hl, a, b, tid} · väznica {id, typ:'vaznica', pd, hl, a, b, tid, z (vrch nad vrchom stien podlažia)}
//   typ K1… {ks × kv krokva, zarez (na osadenie), kl klieštiny áno/nie, kls × klv (z oboch strán), klz (spodok nad vrchom stien), klm (svetlosť medzi klieštinami, 0 = krokva), tram, ts × tv, pruty? (nakreslené v reze – pruty.js)}
//   typ P1… {s × v väznica, stlpiky, ss × sv, prvy (os prvého a posledného stĺpika od konca), roz (najväčší rozostup), pata (nad vrchom stien), pasiky, ps × pv, pr (rameno)}
//   Krokva: horná hrana na strešnej rovine, až po okraj strechy (presah), v hrebeni zvislý rez; kde leží na pomúrnici alebo väznici, má zárez (najviac do polovice – hlbšie je to prienik). Len na úsekoch, ktoré v smere väzby stúpajú.
// Vlastník: tento súbor (tvar, bez statiky); zvonka TYP_KROVU, TYP_VAZNICE, typKrovu, platneTypyKrovu, krovy(prvky, typy, podlazia) → [{p, typ, u, n, sirka, dreva, tvar | chyba}],
//   osadenie(prvky, typ, podlazia, strecha) → výška odkvapu (dz), vyskaNaPomurnici(typ, sklon, zp, sp, zs, ss), dosadnutie(prvky, typy, podlazia, väznica) → z pod krokvami | null, hreben(prvky, podlazia, väznica) → vzdialenosť od hrebeňa | null.
import {odcitaj, jednotkovy, kolmy, plus, dlzka, orez, plocha} from './rovina.js';
import {presahHrany} from './strecha.js';
import {rozsah, usekyStrechy, naCiare, poOkraj, podklady, EPS} from './podklad.js';
import {platnePruty, telesaPrutov, uzlyPrutov} from './pruty.js';
import {posunuta, ciara} from './pasy.js';
import {pokles} from './nadvaznost.js';
import {predpona, KRATKE} from './druhy.js';
import {ocisluj} from './cislovanie.js';
import {smerUhla, dlzkaUkosu, rovinaRezu, koncePodlaObrysu} from './ukosy.js';

export const TYP_KROVU = {ks: 100, kv: 160, zarez: 30, kl: false, kls: 60, klv: 180, klz: 2000, klm: 0, tram: false, ts: 200, tv: 250};
export const KROKVICKA = {ks: 45, kv: 120, zarez: 0};      // nový typ krokvičky (KR, NK): jedna krokva na väzníkoch
export const TYP_VAZNICE = {s: 155, v: 185, stlpiky: false, ss: 160, sv: 160, prvy: 500, roz: 3500, pata: 0, pasiky: false, ps: 100, pv: 130, pr: 700};
const NULA = new Set(['klz', 'klm', 'zarez', 'prvy', 'pata']);      // hodnoty, ktoré smú byť 0
const typZ = (T, pismeno, id, vzor) => (T || []).find(t => t.id === id) || (T || []).find(t => predpona(t.id) === pismeno) || {id: pismeno + '1', ...vzor};
export const typKrovu = (typy, id) => typZ(typy, 'K', id, TYP_KROVU), typVaznice = (typy, id) => typZ(typy, 'P', id, TYP_VAZNICE);
export const platneTypyKrovu = T => T.filter(t => t && /^(K|KR|NK|P)\d+$/.test(t.id)).map(t => { const o = {id: t.id}; for (const [k, z] of Object.entries(predpona(t.id) !== 'P' ? TYP_KROVU : TYP_VAZNICE))
  o[k] = typeof z === 'boolean' ? (typeof t[k] === 'boolean' ? t[k] : z) : Number.isFinite(t[k]) && (t[k] > 0 || (t[k] === 0 && NULA.has(k))) ? t[k] : z; if (predpona(t.id) !== 'P' && Array.isArray(t.pruty)) o.pruty = platnePruty(t.pruty); return o; });

const stredP = p => [(p.a[0] + p.b[0]) / 2, (p.a[1] + p.b[1]) / 2], os = p => { const u = jednotkovy(odcitaj(p.b, p.a)); return {u, n: kolmy(u), L: dlzka(odcitaj(p.b, p.a))}; };
const obdlznik = (P, u, n, od, po, k) => [plus(plus(P, u, od), n, -k), plus(plus(P, u, po), n, -k), plus(plus(P, u, po), n, k), plus(plus(P, u, od), n, k)];
// výška strechy (horná hrana) a sklon v bode s; useky = [od, do, sklon, posun]
const usekV = (U, s) => U.find(x => s <= x[1] + EPS) || U[U.length - 1], hore = (U, s) => { const x = usekV(U, s); return x[2] * s + x[3]; }, spodok = (U, s, kv) => { const x = usekV(U, s); return x[2] * s + x[3] - kv * Math.hypot(1, x[2]); };

// rezy strechou kolmo na väznicu v jej začiatku, strede a konci (väznica je v 0)
function rezyNad(p, typ, Pk) {
  const {u, n, L} = os(p), k = typ.s / 2, D = 1e5, nad = Pk.strechaNad(p.pd, stredP(p), n, -k, k); if (!nad) return [];
  return [1, L / 2, L - 1].map(s => usekyStrechy(plus(p.a, u, s), n, -D, D, nad.plochy)).filter(U => U && U[0][0] < -k && U[U.length - 1][1] > k);
}
// výška väznice, pri ktorej na nej krokvy ležia so zárezom typu (platí najnižší z rezov); null = nie je nad ňou strecha
export function dosadnutie(prvky, typy, podlazia, p) {
  const Pk = podklady(prvky, podlazia), typ = typVaznice(typy, p.tid), K = typKrovu(typy), k = typ.s / 2, R = rezyNad(p, typ, Pk); if (!R.length) return null;
  return Math.round(Math.min(...R.map(U => Math.min(spodok(U, -k, K.kv), spodok(U, k, K.kv)))) + K.zarez - Pk.pd(p.pd).z - Pk.pd(p.pd).h);
}
// vodorovná vzdialenosť hrebeňa od väznice (so znamienkom, v smere jej kolmice)
export function hreben(prvky, typy, podlazia, p) { const R = rezyNad(p, typVaznice(typy, p.tid), podklady(prvky, podlazia)), U = R[Math.floor(R.length / 2)]; if (!U) return null;
  let naj = U[0][0]; for (const x of U) if (hore(U, x[1]) > hore(U, naj) + EPS) naj = x[1]; return Math.round(naj * 10) / 10; }

// väznica: pozdĺžna väzba – väznica, pod ňou stĺpiky po rozostupe a od nich pásiky (45°)
function tvarVaznice(p, typ, Pk) {
  const {u, n, L} = os(p), zS = Pk.pd(p.pd).z + Pk.pd(p.pd).h, z1 = zS + p.z, z0 = z1 - typ.v, dreva = [], D = (meno, B, h) => { if (B.length >= 3 && Math.abs(plocha(B)) > 100) dreva.push({meno, P: p.a, u, n, B, k0: -h / 2, k1: h / 2}); };
  D('väznica', [[0, z0], [L, z0], [L, z1], [0, z1]], typ.s);
  const S = [], zd = zS + typ.pata, g = typ.sv / 2;
  if (typ.stlpiky && z0 - zd > g) {
    const od = Math.min(Math.max(typ.prvy, g), L / 2), d = L - 2 * od, m = d < 2 * g ? 0 : Math.ceil(d / typ.roz - 1e-6); if (!m) S.push(L / 2); else for (let i = 0; i <= m; i++) S.push(od + d * i / m);
    for (const q of S) D('stĺpik', [[q - g, zd], [q + g, zd], [q + g, z0], [q - g, z0]], typ.ss);
    const w = typ.pv / Math.SQRT2; if (typ.pasiky) S.forEach((q, i) => { for (const zn of [-1, 1]) { const vedla = S[i + zn], miesto = vedla == null ? (zn > 0 ? L - q : q) : Math.abs(vedla - q) / 2; if (miesto < g + typ.pr + w || z0 - zd < typ.pr + w) continue;
      D('pásik', orez([[g, z0 - typ.pr - w], [g + typ.pr + w, z0], [g + typ.pr - w, z0], [g, z0 - typ.pr + w]].map(b => [q + b[0] * zn, b[1]]), 0, 1, -z0), typ.ps); } });
  }
  const opory = Pk.opory(Pk.pd(p.pd).id).map(o => naCiare(p.a, u, 0, L, o)).filter(Boolean);
  return {p, typ, u, n, sirka: typ.s, znacka: typ.id, dreva, tvar: {S: [0, L], osi: [[[0, z1 - typ.v / 2], [L, z1 - typ.v / 2]]], H: [[0, z1], [L, z1]], z0: S.length ? Math.min(zd, z0) : z0, z1, zv: z0, stlpiky: S, opory}};
}

function tvarVazby(p, typ, Pk, vaznice) {
  const {u, n, L} = os(p), nad = Pk.strechaNad(p.pd, p.a, u, 0, L); if (!nad) return {chyba: 'Nad väzbou nie je strešná rovina.'};
  // krokvička (KR, NK) ide len medzi svojimi bodmi; po okraj strechy len tam, kde strecha hneď za bodom končí
  const kratka = KRATKE.has(predpona(typ.id)), smery = [p.ra, p.rb].map(f => f == null ? null : smerUhla(f)), uk = smery.map(v => v ? dlzkaUkosu(typ.ks, u, v) : 0);
  let U = poOkraj(p.a, u, L, nad); if (!U || !U.length) return {chyba: 'Nad väzbou nie je strešná rovina.'}; const okraj = Math.max(...nad.r.hrany.map((_, i) => presahHrany(nad.r, i))) * 1.5 + 50;
  U = U.map(x => [kratka && U[0][0] < -okraj || smery[0] ? Math.max(x[0], -uk[0]) : x[0], kratka && U[U.length - 1][1] > L + okraj || smery[1] ? Math.min(x[1], L + uk[1]) : x[1], x[2], x[3] - pokles(p.a, u, (x[0] + x[1]) / 2, typ.ks, nad.plochy)]).filter(x => x[1] - x[0] > EPS); if (!U.length) return {chyba: 'Nad väzbou nie je strešná rovina.'};
  const okr = koncePodlaObrysu(p.a, u, typ.ks, U[0][0], U[U.length - 1][1], nad.obrys || []); U[0][0] = okr.od; U[U.length - 1][1] = okr.po;
  const S0 = U[0][0], S1 = U[U.length - 1][1], {kv} = typ, stred = plus(p.a, u, (S0 + S1) / 2), ukosy = [0, 1].flatMap(i => smery[i] ? [rovinaRezu(i ? p.b : p.a, smery[i], stred)] : okr.rezy[i]);
  const steny = Pk.opory(nad.pd).map(o => naCiare(p.a, u, S0, S1, o)).filter(Boolean).sort((a, b) => a.s0 - b.s0);
  const V = vaznice.filter(x => x.tvar && x.p.pd === p.pd).map(x => { const k = x.sirka / 2, r = rozsah(p.a, u, S0, S1, obdlznik(x.p.a, x.u, x.n, 0, x.tvar.S[1], k)); return r && r[1] - r[0] > 1 ? {s0: r[0], s1: r[1], s: (r[0] + r[1]) / 2, z: x.tvar.z1, z0: x.tvar.zv, x} : null; }).filter(Boolean).sort((a, b) => a.s0 - b.s0);
  // zárez najviac do polovice krokvy; hlbšia podpora krokvu nezareže a ukáže sa ako prienik
  const zarez = o => o.z - Math.min(spodok(U, o.s0, kv), spodok(U, o.s1, kv)), opory = steny.concat(V).filter(o => zarez(o) <= kv / 2 * Math.hypot(1, usekV(U, (o.s0 + o.s1) / 2)[2]));
  const casti = [], pridaj = (meno, B, k0, k1) => { if (B.length >= 3 && Math.abs(plocha(B)) > 100) casti.push({meno, B, k0, k1, P: p.a, u, n, ...(meno === 'krokva' && ukosy.length ? {rezy: ukosy} : {})}); };
  // krokvy: spodná hrana = spodok krokvy zdvihnutý v miestach podpôr (zárez)
  const krokvy = U.filter(x => Math.abs(x[2]) > 1e-6);
  for (const [a, b, k, q] of krokvy) {
    const zp = kv * Math.hypot(1, k), f = s => k * s + q - zp, X = new Set([a, b]); for (const o of opory) for (const s of [o.s0, o.s1, (o.z + zp - q) / k]) if (s > a && s < b && s >= o.s0 - 1e-6 && s <= o.s1 + 1e-6) X.add(s);
    const R = [...X].sort((x, y) => x - y), D = [], bod = (s, z) => { const l = D[D.length - 1]; if (!l || Math.hypot(l[0] - s, l[1] - z) > 0.01) D.push([s, z]); };
    for (let i = 0; i < R.length - 1; i++) { const m = (R[i] + R[i + 1]) / 2, o = opory.filter(x => m > x.s0 && m < x.s1 && x.z > f(m)).sort((x, y) => y.z - x.z)[0]; bod(R[i], o ? o.z : f(R[i])); bod(R[i + 1], o ? o.z : f(R[i + 1])); }
    const kolmo = predpona(typ.id) === 'NK' && a === S0 && a > -1 && k > 0 ? a - kv * k / Math.hypot(1, k) : a, B = [...D, [b, k * b + q], [kolmo, k * kolmo + q]];      // nárožná krokvička začína kolmo na os – v priamke za nárožným väzníkom
    pridaj('krokva', B, -typ.ks / 2, typ.ks / 2);
  }
  if (!krokvy.length) return {chyba: 'V smere väzby strecha nestúpa – krokvy tu nevzniknú.'};
  const podStrechou = B => { for (const [, , k, q] of U) if (Math.abs(k) > 1e-6) B = orez(B, -k, 1, -q); return B; }, podKrokvou = B => { for (const [, , k, q] of krokvy) B = orez(B, -k, 1, kv * Math.hypot(1, k) - q); return B; };
  const osi = [], osVod = (B, z0, z1) => { const S = z => B.filter(q => Math.abs(q[1] - z) < 1).map(q => q[0]), A = [S(z0), S(z1)].filter(s => s.length > 1), k = f => A.reduce((a, s) => a + f(...s), 0) / A.length, z = (z0 + z1) / 2; if (A.length) osi.push([[k(Math.min), z], [k(Math.max), z]]); };      // os vodorovného dreva
  const zS = Pk.pd(p.pd).z + Pk.pd(p.pd).h, kraje = steny.length > 1 ? [steny[0], steny[steny.length - 1]] : null;
  if (typ.kl) { const z = zS + typ.klz, B = podStrechou([[S0, z], [S1, z], [S1, z + typ.klv], [S0, z + typ.klv]]), g = Math.max(typ.ks, typ.klm) / 2; pridaj('klieština', B, g, g + typ.kls); pridaj('klieština', B, -g - typ.kls, -g); osVod(B, z, z + typ.klv); }
  if (typ.tram && kraje) { const z = Math.max(kraje[0].zs, kraje[1].zs), x0 = kraje[0].pom ? kraje[0].s1 : kraje[0].s0, x1 = kraje[1].pom ? kraje[1].s0 : kraje[1].s1; const B = podKrokvou([[x0, z], [x1, z], [x1, z + typ.tv], [x0, z + typ.tv]]); pridaj('väzný trám', B, -typ.ts / 2, typ.ts / 2); osVod(B, z, z + typ.tv); }      // na stene medzi pomúrnicami
  // prúty nakreslené v reze: od osi krokvy alebo voľne, pod krokvou
  const W = {S0, S1, F: [S0, S1], N: [S0, S1], z0: zS, zd: null, zh: s => (hore(U, s) + spodok(U, s, kv)) / 2, na: {h: s => (hore(U, s) + spodok(U, s, kv)) / 2, hs: s => spodok(U, s, kv), hv: s => hore(U, s)}, orez: (B, q) => q.d === 'kl' ? podStrechou(B) : podKrokvou(B)};
  for (const x of telesaPrutov(typ.pruty || [], W)) { const d = typ.pruty[x.i].d, n = casti.length;
    if (d === 'kl') { const g = Math.max(typ.ks, typ.klm) / 2, h = x.s || typ.kls; pridaj('klieština', x.B, g, g + h); pridaj('klieština', x.B, -g - h, -g); } else pridaj(d === 'kr' ? 'krokva' : 'prút', x.B, -(x.s || typ.ks) / 2, (x.s || typ.ks) / 2);
    casti.slice(n).forEach(c => Object.assign(c, {i: x.i, os: x.os, uz: x.uz, styk: x.styk})); }
  const H = [[S0, hore(U, S0)], ...U.map(x => [x[1], x[2] * x[1] + x[3]])];
  return {tvar: {S: [S0, S1], W, H, osi: [...posunuta(H, -kv / 2), ...osi], uzly: uzlyPrutov(typ.pruty || [], W), vnutro: {hs: ciara(posunuta(H, -kv))}, z0: Math.min(...casti.flatMap(c => c.B.map(q => q[1]))), zU: kraje ? Math.max(kraje[0].z, kraje[1].z) : zS, zarez: steny.length ? Math.round(zarez(steny[0])) : null, opory: steny, vaznice: V}, dreva: casti};
}

export function krovy(prvky, typy, podlazia) {
  const K = prvky.filter(p => p.typ === 'krov'), W = prvky.filter(p => p.typ === 'vaznica'); if (!K.length && !W.length) return [];
  const Pk = podklady(prvky, podlazia), V = W.map(p => tvarVaznice(p, typVaznice(typy, p.tid), Pk));
  const out = K.map(p => { const {u, n} = os(p), typ = typKrovu(typy, p.tid); return Object.assign({p, typ, u, n, sirka: typ.ks, znacka: typ.id}, tvarVazby(p, typ, Pk, V)); }); ocisluj(out.filter(x => KRATKE.has(predpona(x.typ.id))), typy); return V.concat(out);
}

// výška strešnej roviny (v mieste 0), pri ktorej krokva sedí na pomúrnici (vrch zp, vonkajší okraj sp) so zárezom typu; do rohu steny (vrch zs, okraj ss) nesmie – zárez sa zmenší, najviac na nulu (22. 12. používateľ: „kolízia so stenou je tiež kolízia“)
export function vyskaNaPomurnici(typ, k, zp, sp, zs, ss) { const h = typ.kv * Math.hypot(1, k), v = zp - typ.zarez + h - k * sp; return Math.max(v, Math.min(v + typ.zarez, zs + h - k * ss)); }
// výška odkvapu nad stenou (dz), pri ktorej majú krokvy na pomúrnici práve zárez typu; najvyššia zo všetkých šikmých hrán, null = pod strechou nie je stena
export function osadenie(prvky, typ, podlazia, r) {
  const Pk = podklady(prvky, podlazia), O = Pk.opory(Pk.pd(r.pd).id), z0 = Pk.pd(r.pd).z + Pk.pd(r.pd).h; let dz = null;
  r.body.forEach((A, i) => { const B = r.body[(i + 1) % r.body.length], x = r.hrany[i]; if (!x || x.d === 'stit') return; const k = Math.tan(x.u * Math.PI / 180), dnu = kolmy(jednotkovy(odcitaj(B, A)));
    for (const f of [0.3, 0.5, 0.7]) { const P = plus(A, odcitaj(B, A), f), R = O.map(o => [rozsah(P, dnu, -600, 1500, o.B), o.z, rozsah(P, dnu, -600, 1500, o.stena), o.drevena ? -Infinity : o.zs]).filter(q => q[0] && q[0][1] - q[0][0] > 1).sort((a, b) => a[0][0] - b[0][0])[0]; if (!R) continue;
      const v = vyskaNaPomurnici(typ, k, R[1], R[0][0], R[3], R[2] ? R[2][0] : R[0][0]) - z0;
      if (dz == null || v > dz) dz = v; } });
  return dz == null ? null : Math.round(dz);
}
