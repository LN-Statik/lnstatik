// Prísna kontrola výkresu (23. 12. používateľ: „je dôležité, ak už niečo nakreslím v 3D, tak nech to potom je dobre a rovnako aj na výkresoch… to je tá pointa tejto appky“): pohľad na výkrese ukazuje presne to, čo je v 3D.
//   V bodoch po celej ploche pohľadu a v každom kuse zvlášť sa pustí lúč do telies, ktoré kreslí 3D (telesoDreva.js), a porovná sa s tým, čo je na tom mieste navrchu na výkrese: ten istý prvok, ten istý kus, rezaný alebo nie.
//   Od kreslenia výkresu (prvok.js, podorys.js) je nezávislá – nepoužíva jeho tvary, poradie ani obrysy, len výsledok.
//   Pohľad na prvok = to, čo je medzi lícami prvku, videné zvonka. Cudzie teleso, ktoré prvkom prechádza, je rezané v jeho osi; čo trčí k oku, je tiež rez; čo v ňom končí, vidno; drevo s prvkom rovnobežné tam nepatrí.
//   Pôdorys = zhora, alebo od výšky rezu dolu; základy len pri reze pod podlahou.
// Vlastník: tento súbor (čistý výpočet); zvonka overPohlad(Z, G, v, {bodov}?) → {bodov (koľko sa porovnalo), zle: [{p: [x, y] (rovina pohľadu), vykres, model (opis kusu alebo null), kolko}]}, vetaOverenia(zle, meno(id)) → veta pre človeka | null.
import {skalar, odcitaj, vektorovy} from '../rovina.js';
import {telesoDreva} from '../telesoDreva.js';
import {druhTelesa} from '../murivo.js';
import {menaKusov} from './body.js';
import {OKRAJ} from './prvok.js';

const TOL = 0.5, DOSADA = 0.1, KRAJ = 2.5, NAJMENEJ = 4, ROVNOBEZNE = 0.05, ZAKLADY = new Set(['zaklad', 'dt', 'patka', 'zdoska']), V_MURE = new Set(['veniec', 'preklad', 'izolacia']), OBALUJE = new Set(['stena', 'sdoska']);      // mm: hrúbka, ktorú vidno; menej ako DOSADA sa kus o prvok len opiera, medzi nimi (zaokrúhlená poloha) smie byť kreslený aj nie; pri čiare sa neporovnáva; menšia plôška sa nedá trafiť; sínus uhla. Veniec, preklad a ich izolácia sú v múre (v strope) namiesto neho – kde ide rez cez ne, musia byť vidno ony
const obal = B => { let a = Infinity, b = Infinity, c = -Infinity, d = -Infinity; for (const [x, y] of B) { if (x < a) a = x; if (y < b) b = y; if (x > c) c = x; if (y > d) d = y; } return [a, b, c, d]; };
const vnutri = (B, x, y) => { let dnu = false; for (let i = 0, j = B.length - 1; i < B.length; j = i++) { const a = B[i], b = B[j]; if ((a[1] > y) !== (b[1] > y) && x < a[0] + (y - a[1]) * (b[0] - a[0]) / (b[1] - a[1])) dnu = !dnu; } return dnu; };

// os pohľadu: bod v priestore (mm) → [x, y, h] (h = hĺbka od oka, menšia je bližšie), [h0, h1] = čo je vidno
function osPohladu(Z, G, v) {
  if (v.druh === 'podorys') { const P = Z.pd(v.pd); return {na: ([x, y, z]) => [x, y, -z], h0: v.rez == null ? -Infinity : -(P.z + v.rez + 0.01), h1: Infinity}; }
  const {x} = G, zn = v.obrat ? -1 : 1, R = x.dreva[0].ram && !x.dreva[0].doska ? x.dreva[0].ram : x.p.typ === 'panel' ? x.dreva[0].ram : null, os = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  if (R) return {na: q => { const e = [0, 1, 2].map(i => q[i] - R.P[i]); return [os(e, R.U), os(e, R.V), -os(e, R.N)]; }, h0: -Infinity, h1: Infinity, len: d => d.ram === R};
  const P = x.p.a || x.dreva[0].P, H = x.dreva.flatMap(d0 => { const d = d0.ram ? d0.doska : d0; if (!d || Math.abs(vektorovy(d.u, x.u)) > 1e-3) return []; const e = skalar(odcitaj(d.P, P), x.n), s = Math.sign(skalar(d.u, x.u)) || 1; return [e + s * d.k0, e + s * d.k1].map(k => zn * k); });
  return {na: q => { const e = [q[0] - P[0], q[1] - P[1]]; return [zn * skalar(e, x.u), q[2], zn * skalar(e, x.n)]; }, h0: Math.min(...H), h1: Math.max(...H)};
}
// steny telesa v rovine pohľadu: mnohouholník a hĺbka v bode (steny, na ktoré sa pozerá z boku, sa vynechajú)
function plosky(steny) {
  const out = []; for (const Q of steny) { const o = Q[0]; let n = [0, 0, 0]; for (let i = 1; i + 1 < Q.length; i++) { const a = [0, 1, 2].map(j => Q[i][j] - o[j]), b = [0, 1, 2].map(j => Q[i + 1][j] - o[j]); n = [n[0] + a[1] * b[2] - a[2] * b[1], n[1] + a[2] * b[0] - a[0] * b[2], n[2] + a[0] * b[1] - a[1] * b[0]]; }
    if (Math.abs(n[2]) < 1e-6 * Math.hypot(...n) || Math.abs(n[2]) < 1) continue; out.push({B: Q.map(q => [q[0], q[1]]), h: (x, y) => o[2] - (n[0] * (x - o[0]) + n[1] * (y - o[1])) / n[2]}); }
  return out;
}
const stenyHranola = ({B, z0, z1}) => [B.map(q => [q[0], q[1], z0]), B.map(q => [q[0], q[1], z1]), ...B.map((a, i) => { const b = B[(i + 1) % B.length]; return [[a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]]; })];

// všetky telesá, ktoré na pohľade môžu byť: {id, druh, kus, P: [plôška…], o: obal}
function telesa(Z, G, v, {na, h0, h1, len = null}) {
  const pdv = v.druh === 'podorys' ? Z.pd(v.pd) : Z.pd(G.x.p.pd), je = p => Z.pd(p.pd) === pdv, {hranoly, murivo, krov} = Z.telesa(), out = [], daj = (o, steny) => { const Q = steny.map(V => V.map(na)), P = plosky(Q); if (!P.length) return; const b = obal(P.flatMap(p => p.B)), H = Q.flat().map(q => q[2]); if (b[2] - b[0] > 0 && b[3] - b[1] > 0) out.push({...o, P, o: b, h: [Math.min(...H), Math.max(...H)]}); };      // h = odkiaľ pokiaľ siaha do hĺbky
  for (const x of krov) { if (!x.dreva || !x.tvar || x.p.typ === 'stuz' || !je(x.p)) continue; const N = menaKusov(x.dreva); x.dreva.forEach((d, i) => { if (len && !len(d)) return; const jeho = G.x && x.p.id === G.x.p.id, rovno = G.x && !len && Math.abs(vektorovy((d.doska || d).u || x.u, G.x.u)) <= ROVNOBEZNE; if (rovno && !jeho) return; daj({id: x.p.id, druh: x.druh, kus: N[i], vlastne: jeho && (rovno || !!len)}, telesoDreva(d).steny.map(q => q.V)); }); }
  // na pôdoryse podlažia nie je nič spod podlahy (zakrýva to ona), v reze základmi sú základy a steny, ktoré na nich stoja
  const podorys = v.druh === 'podorys', podPodlahou = podorys && v.rez != null && v.rez < 0, patri = k => !podorys || (podPodlahou ? ZAKLADY.has(k.druh) || k.druh === 'stena' : !ZAKLADY.has(k.druh));
  if (!len) for (const k0 of podorys ? hranoly.concat(murivo) : hranoly) if (je(k0.w) && patri(k0)) for (const k of k0.casti || [k0]) if (k.B && k.B.length > 2 && !(podorys && !podPodlahou && k.z1 <= pdv.z)) daj({id: k0.w.id, druh: k0.druh, pri: k0.pri, kus: '', murovane: true}, stenyHranola({...k0, ...k}));
  return out;
}
// mriežka obalov: v okolí bodu len kusy, ktoré ho môžu zakryť
function hladac(L) {
  const o = L.reduce((a, k) => [Math.min(a[0], k.o[0]), Math.min(a[1], k.o[1]), Math.max(a[2], k.o[2]), Math.max(a[3], k.o[3])], [Infinity, Infinity, -Infinity, -Infinity]), N = 40, kx = N / Math.max(1, o[2] - o[0]), ky = N / Math.max(1, o[3] - o[1]), G = new Map(), i = (v, a, k) => Math.max(0, Math.min(N - 1, Math.floor((v - a) * k)));
  L.forEach(k => { for (let x = i(k.o[0], o[0], kx); x <= i(k.o[2], o[0], kx); x++) for (let y = i(k.o[1], o[1], ky); y <= i(k.o[3], o[1], ky); y++) { const c = x * N + y; (G.get(c) || G.set(c, []).get(c)).push(k); } });
  return (x, y) => x < o[0] || x > o[2] || y < o[1] || y > o[3] ? [] : G.get(i(x, o[0], kx) * N + i(y, o[1], ky)) || [];
}

export function overPohlad(Z, G, v, {bodov = 1500} = {}) {
  if (!G || G.chyba || v.druh === '3d' || v.dosky || !G.kusy) return {bodov: 0, zle: []}; const os = osPohladu(Z, G, v), {h0, h1} = os, dotyk = v.druh === 'podorys' ? 0 : DOSADA, skry = new Set(v.skry || []);
  const T = telesa(Z, G, v, os).filter(t => !skry.has(druhTelesa(t))).map(t => ({...t, cez: !t.vlastne && Number.isFinite(h0) && Number.isFinite(h1) && (t.murovane || t.h[0] <= h0 + TOL && t.h[1] >= h1 - TOL), trci: Number.isFinite(h0) && t.h[0] < h0 - TOL})), naModeli = hladac(T), K = G.kusy.map((k, i) => ({k, i})).filter(({k}) => k.vypln && !k.nad && k.tr !== 'otvorPole' && k.druh !== 'stuz' && !skry.has(k.druh)).map(({k, i}) => ({k, i, o: obal(k.vypln.flat())})), naVykrese = hladac(K);
  // čo je v bode vidno v 3D: každé teleso, ktoré tam je, s hĺbkou; [0] = najbližšie k oku (rez je vždy vpredu); ostatné sú za ním
  const os0 = (h0 + h1) / 2, model = (x, y) => { const out = []; let hrana = 0; for (const t of naModeli(x, y)) { if (x < t.o[0] || x > t.o[2] || y < t.o[1] || y > t.o[3]) continue; const H = []; for (const p of t.P) if (vnutri(p.B, x, y)) H.push(p.h(x, y)); if (H.length % 2) return undefined; H.sort((a, b) => a - b); const o = {id: t.id, druh: t.druh, kus: t.kus, murovane: t.murovane};
    for (let i = 0; i < H.length; i += 2) { const [a, b] = [H[i], H[i + 1]]; if (t.cez) { if (a >= os0 + TOL || b <= os0 - TOL) continue; if (a > os0 - TOL || b < os0 + TOL) hrana |= a > os0 - TOL ? 1 : 2; else hrana = 3; out.push({...o, h: h0 - 1, po: h1, rez: true}); break; } if (!t.vlastne && a < h0 - TOL && b > h0 + dotyk && b <= h0 + TOL + DOSADA) return undefined; const od = Math.max(a, h0), po = Math.min(b, h1); if (po - od <= TOL && !(a < h0 - TOL && b > h0 + dotyk)) continue; const rez = !t.vlastne && t.trci; out.push({...o, h: rez ? h0 - 1 : od, po, rez}); break; } }
    return hrana === 1 || hrana === 2 ? undefined : (out.some(o => o.rez && V_MURE.has(o.druh)) ? out.filter(o => !(o.rez && OBALUJE.has(o.druh))) : out).sort((a, b) => a.h - b.h); };      // rovina presne po líci telesa (len z jednej strany) – môže byť kreslené aj nie
  // čo je v bode navrchu na výkrese
  const kryje = (k, x, y) => k.diery ? vnutri(k.vypln[0], x, y) && !k.vypln.slice(1).some(B => vnutri(B, x, y)) : k.vypln.some(B => vnutri(B, x, y));
  const vykres = (x, y) => { let naj = null; for (const q of naVykrese(x, y)) if ((!naj || q.i > naj.i) && kryje(q.k, x, y)) naj = q; if (!naj) return null; const {k} = naj, j = k.vypln.findIndex(B => vnutri(B, x, y)); return {id: k.idy ? k.idy[j] : k.id, druh: k.telo || k.druh, kus: (k.kus || '').replace(/r\d+$/, ''), rez: /Rez$/.test(k.tr) && !k.vlastne, murovane: /^(stena|pom|teleso)/.test(k.tr)}; };
  const taky = (a, b) => a.murovane || b.murovane ? !!a.murovane === !!b.murovane && a.druh === b.druh : a.id === b.id && a.kus === b.kus && (v.druh === 'podorys' || !!a.rez === !!b.rez), kluc = q => q ? [q.id, q.kus, q.rez ? 'rez' : ''].join(' ') : '';
  // dve telesá v tom istom mieste (nárožné dosadá na nosný rohom) = navrchu môže byť ktorékoľvek z nich
  const rovnake = (A, b) => !A.length || !b ? !A.length && !b : A.some((a, i) => (!i || a.h <= A[0].h + 1.5 || A[0].po != null && a.h < A[0].po - TOL) && taky(a, b));
  const vsetko = [...T.filter(t => !t.murovane || v.druh !== 'podorys').map(t => t.o), ...K.map(q => q.o)], O = v.druh === 'prvok' && G.vyrez ? G.vyrez.map((q, i) => q + (i < 2 ? OKRAJ : -OKRAJ)) : vsetko.reduce((a, o) => [Math.min(a[0], o[0]), Math.min(a[1], o[1]), Math.max(a[2], o[2]), Math.max(a[3], o[3])], [Infinity, Infinity, -Infinity, -Infinity]); let n = 0; const Z1 = new Map();
  const skus = (x, y) => { const A = model(x, y); if (A === undefined) return; const a = A[0] || null, b = vykres(x, y); n++; if (rovnake(A, b)) return; const ka = kluc(a), kb = kluc(b); for (const [dx, dy] of [[KRAJ, 0], [-KRAJ, 0], [0, KRAJ], [0, -KRAJ]]) { const c = model(x + dx, y + dy); if (c === undefined || kluc(c[0] || null) !== ka || kluc(vykres(x + dx, y + dy)) !== kb) return; }      // tesne pri čiare
    const k = ka + '|' + kb, je = Z1.get(k); if (je) je.kolko++; else Z1.set(k, {p: [x, y], vykres: b, model: a, kolko: 1}); };
  // mriežka s posunutými radmi (nepadne na raster stĺpikov) a v každom kuse aspoň tri body
  const sx = O[2] - O[0], sy = O[3] - O[1]; if (!(sx > 0 && sy > 0)) return {bodov: 0, zle: []}; const krok = Math.sqrt(sx * sy / Math.max(100, bodov)); for (let j = 0, y = O[1] + krok * 0.37; y < O[3]; y += krok, j++) for (let x = O[0] + krok * (0.29 + j * 0.618 % 1); x < O[2]; x += krok) skus(x, y);
  const vKuse = B => { const [a, b, c, d] = obal(B); if (Math.min(c - a, d - b) < NAJMENEJ) return; for (const [f, g] of [[0.5, 0.5], [0.23, 0.31], [0.81, 0.67], [0.04, 0.5], [0.96, 0.5], [0.5, 0.06], [0.5, 0.94]]) { const x = a + (c - a) * f, y = b + (d - b) * g; if (vnutri(B, x, y) && x > O[0] && x < O[2] && y > O[1] && y < O[3]) skus(x, y); } };
  for (const t of T) if (!t.murovane) t.P.forEach(p => vKuse(p.B)); for (const q of K) q.k.vypln.forEach(vKuse);
  return {bodov: n, zle: [...Z1.values()].sort((a, b) => b.kolko - a.kolko)};
}

const TELO = {stena: 'stena', pom: 'pomúrnica', veniec: 'veniec', preklad: 'preklad', izolacia: 'izolácia', sdoska: 'strop', zaklad: 'základový pás', dt: 'základová stena', patka: 'základová pätka', zdoska: 'základová doska'};
const opis = (q, meno) => q ? (q.murovane && TELO[q.druh] ? TELO[q.druh] + ' ' : '') + meno(q.id) + (q.kus ? ' (' + q.kus.replace(/(\d+)\/\d+$/, ' $1') + (q.rez ? ', rezaný' : '') + ')' : '') : 'nič';
export const vetaOverenia = (zle, meno) => zle.length ? 'nesedí s 3D na ' + zle.length + (zle.length === 1 ? ' mieste' : ' miestach') + ' – na výkrese ' + opis(zle[0].vykres, meno) + ', v 3D ' + opis(zle[0].model, meno) : null;
