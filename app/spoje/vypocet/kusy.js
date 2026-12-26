// Kusy modelu na hľadanie spojov: každé drevo, pomúrnica a stena ako vypuklé telesá s menom, skupinou a osou. Číta len spoločné tvary (dreva.js, kolizie.js), nový druh prvku sa sem dostane sám.
//   kus {ref: 'v5:dp' (prvok : časť, druhá rovnaká časť 'k3:krokva#1'; časť s vlastným kľúčom ho má v odkaze – 'st1:r5.0'), id (prvok alebo kus pomúrnice), jed (čo sa spája: celý prvok, pri krove a strope jeho kus), skup (čo to je), cast (meno kusu), i (poradie dreva v prvku), meno (značka do viet),
//     u (smer v pôdoryse), os (smer pozdĺž dreva v priestore, pri stene smer steny), P, S: [od, do] (os po smere u, celý prvok pri stene), zvisly, vnutro (spája sa aj vnútri prvku), t (hrúbka), pd (podlažie), dvere? [[od, do]…] (po osi steny), nad? (ten istý kus aj s doskou záklopu, zvyseny), R (roviny), v (vrcholy), o (obal)}
//   skup: V väzník · N námetok · PN nárožný · K väzba krokiev · KR krokva · NK nárožná a UK úžľabná krokva · P väznica · W zavetrovací · GL rebrík · DS drevená stena · ST strop · VY výmena v krove · SL stĺp · NO nosník · PR prút · POM pomúrnica · STENA murovaná stena · ZAKLAD (pod drevenými stenami a stĺpmi najnižšieho podlažia)
// Vlastník: tento súbor (KNOW-HOW, časom na server); zvonka kusyModelu(V, T, podlazia) → [kus] (V = drevaModelu, T = telesaModelu), okolo(kusy, obal, medzera) → kusy v okolí, podlaOdkazov(kusy) → Map odkaz → [kus] (odkaz spoja je prvok, jeho kus alebo 'zaklad')
import {cisloPrvku} from '../../model/cisloPrvku.js';
import {predpona} from '../../model/druhy.js';
import {plus3, vypukle, rovinyDosky, rovinyHranola, vrcholy, obal, vedla} from './priestor.js';

const SKUPINY = {stena: 'DS', strop: 'ST', otvorStropu: 'ST', stlp: 'SL', nosnik: 'NO', prut: 'PR', komin: 'VY', stresneOkno: 'VY'}, KROV = new Set(['vaznik', 'krov', 'vaznica', 'panel']), VNUTRO = new Set(['K', 'P', 'ST', 'VY']);      // v krove a strope sa spájajú aj kusy jedného prvku; väzník drží sám a rám steny je z dielne
const OKRAJ = 1000, HLBKA = 500;      // mm: základ okolo domu
const skupina = p => KROV.has(p.typ) ? predpona(p.tid) || p.typ : SKUPINY[p.typ] || p.typ;

// smer najdlhšej hrany obrysu = pozdĺž dreva
function smer(d, u) { let e = [1, 0], l = 0; d.B.forEach((a, i) => { const b = d.B[(i + 1) % d.B.length], m = Math.hypot(b[0] - a[0], b[1] - a[1]); if (m > l + 0.5) { l = m; e = [(b[0] - a[0]) / m, (b[1] - a[1]) / m]; } }); return d.ram ? plus3([0, 0, 0], [d.ram.U, e[0]], [d.ram.V, e[1]]) : [u[0] * e[0], u[1] * e[0], e[1]]; }
const hotovy = (k, R) => { const v = vrcholy(R); return v.length ? {...k, R, v, o: obal(v)} : null; };
// stropnica so záklopom: stena horného podlažia stojí na doske, preto má kus aj svoju podobu zvýšenú o dosku (nad)
function sDoskou(k, d, B, h) { if (!k || !h) return k; const z = k.o[2][1]; return {...k, nad: hotovy({...k, zvyseny: true}, rovinyDosky(d, B.map(q => q[1] > z - 0.1 ? [q[0], q[1] + h] : q)))}; }
export function kusyModelu(V, T, podlazia) {
  const out = [], pridaj = k => { if (k) out.push(k); }, ramy = new Set(), pocty = new Map();
  for (const x of V) { if (!x.dreva) continue; const skup = skupina(x.p), doska = skup === 'ST' && x.typ && x.typ.zaklop || 0, dvere = (skup === 'DS' && x.p.otvory || []).filter(o => !(o.p > 0)).map(o => [o.s, o.s + o.w]), id = x.p.id, meno = x.znacka || cisloPrvku(x.p); if (skup === 'DS') ramy.add(id);
    x.dreva.forEach((d, i) => { const q = id + ':' + d.meno, n = pocty.get(q) || 0; pocty.set(q, n + 1); const s = d.B.map(q => q[0]), m = d.ram ? Math.hypot(d.ram.U[0], d.ram.U[1]) : 1, u = d.u || (d.ram && m > 0.01 ? [d.ram.U[0] / m, d.ram.U[1] / m] : x.u);
      const ref = id + ':' + (d.kluc || d.meno + (n ? '#' + n : '')), os = smer(d, u), k = {ref, id, jed: VNUTRO.has(skup) ? ref : id, skup, cast: d.meno, i, meno, u: [u[0], u[1]], os: skup === 'DS' ? [x.u[0], x.u[1], 0] : os, P: d.ram ? d.ram.P : d.P, S: skup === 'DS' && x.tvar ? x.tvar.S : [Math.min(...s) * m, Math.max(...s) * m], zvisly: Math.abs(os[2]) > 0.9, vnutro: VNUTRO.has(skup), t: d.k1 - d.k0, pd: x.p.pd, ...(dvere.length ? {dvere} : {})};
      for (const B of vypukle(d.B)) pridaj(sDoskou(hotovy(k, rovinyDosky(d, B)), d, B, doska)); }); }
  for (const t of T) { const w = t.w; if (ramy.has(t.id) || !w.a || !w.b) continue; const L = Math.hypot(w.b[0] - w.a[0], w.b[1] - w.a[1]) || 1, pom = t.druh === 'pom';      // drevená stena je tu svojím rámom
    const u = [(w.b[0] - w.a[0]) / L, (w.b[1] - w.a[1]) / L], k = {ref: t.id, id: t.id, jed: t.id, skup: pom ? 'POM' : 'STENA', cast: '', i: 0, meno: cisloPrvku(w), u, os: [...u, 0], P: w.a, S: [0, L], zvisly: false, vnutro: false, t: 0, pd: w.pd};
    for (const c of t.casti || [t]) for (const B of vypukle(c.B)) pridaj(hotovy(k, rovinyHranola(B, c.z0, c.z1))); }
  pridaj(zaklad(podlazia, out)); return out;
}
// základ: vodorovná doska pod drevenými stenami a stĺpmi, ktoré stoja na najnižšej podlahe
function zaklad(podlazia, K) {
  const z = Math.min(...podlazia.map(p => p.z)), D = K.filter(k => (k.skup === 'DS' || k.skup === 'SL') && Math.abs(k.o[2][0] - z) < 1); if (!D.length) return null;
  const x0 = Math.min(...D.map(k => k.o[0][0])) - OKRAJ, x1 = Math.max(...D.map(k => k.o[0][1])) + OKRAJ, y0 = Math.min(...D.map(k => k.o[1][0])) - OKRAJ, y1 = Math.max(...D.map(k => k.o[1][1])) + OKRAJ;
  return hotovy({ref: 'zaklad', id: 'zaklad', jed: 'zaklad', skup: 'ZAKLAD', cast: '', i: 0, meno: '', u: [1, 0], os: [1, 0, 0], P: [x0, y0], S: [-1e6, 1e6], zvisly: false, vnutro: false, t: 0}, rovinyHranola([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], z - HLBKA, z));
}
export const okolo = (K, o, m) => K.filter(k => !vedla(k.o, o, m));
export function podlaOdkazov(K) { const M = new Map(), pridaj = (r, k) => (M.get(r) || M.set(r, []).get(r)).push(k); for (const k of K) { pridaj(k.id, k); if (k.ref !== k.id) pridaj(k.ref, k); } return M; }
