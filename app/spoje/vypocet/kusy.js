// Kusy modelu na hľadanie spojov: každé drevo, pomúrnica a stena ako vypuklé telesá s menom, skupinou a osou. Číta len spoločné tvary (dreva.js, kolizie.js), nový druh prvku sa sem dostane sám.
//   kus {ref: 'v5:dp' (prvok : časť, druhá rovnaká časť 'k3:krokva#1'), id (prvok alebo kus pomúrnice), skup (čo to je), cast (meno kusu), i (poradie dreva v prvku), meno (značka do viet), u (smer v pôdoryse), P, S: [od, do] (os po smere u, celý prvok pri stene), zvisly, vnutro (spája sa aj vnútri prvku), t (hrúbka), R (roviny), v (vrcholy), o (obal)}
//   skup: V väzník · N námetok · PN nárožný · K väzba krokiev · KR krokvička · NK nárožná a UK úžľabná krokva · P väznica · W zavetrovací · GL rebrík · DS drevená stena · ST strop · SL stĺp · NO nosník · PR prút · POM pomúrnica · STENA murovaná stena · ZAKLAD (pod drevenými stenami a stĺpmi najnižšieho podlažia)
// Vlastník: tento súbor (KNOW-HOW, časom na server); zvonka kusyModelu(V, T, podlazia) → [kus] (V = drevaModelu, T = telesaModelu), okolo(kusy, obal, medzera) → kusy v okolí, jePrvok(kus, odkaz) → patrí kus odkazu spoja?
import {predpona} from '../../model/druhy.js';
import {vypukle, rovinyDosky, rovinyHranola, vrcholy, obal, vedla} from './priestor.js';

const SKUPINY = {stena: 'DS', strop: 'ST', stlp: 'SL', nosnik: 'NO', prut: 'PR'}, KROV = new Set(['vaznik', 'krov', 'vaznica', 'panel']), VNUTRO = new Set(['K', 'P']);      // v krove sa spájajú aj kusy jednej väzby; väzník drží sám a rám steny je z dielne
const ZVISLE = new Set(['stojka', 'stĺp', 'stĺpik']), OKRAJ = 1000, HLBKA = 500;      // mm: základ okolo domu
const skupina = p => KROV.has(p.typ) ? predpona(p.tid) || p.typ : SKUPINY[p.typ] || p.typ;
export const jePrvok = (k, r) => k.id === r || k.ref === r;

const hotovy = (k, R) => { const v = vrcholy(R); return v.length ? {...k, R, v, o: obal(v)} : null; };
export function kusyModelu(V, T, podlazia) {
  const out = [], pridaj = k => { if (k) out.push(k); }, ramy = new Set();
  for (const x of V) { if (!x.dreva) continue; const skup = skupina(x.p), id = x.p.id, meno = x.znacka || id.toUpperCase(), kolky = {}; if (skup === 'DS') ramy.add(id);
    x.dreva.forEach((d, i) => { const n = kolky[d.meno] = (kolky[d.meno] == null ? -1 : kolky[d.meno]) + 1, s = d.B.map(q => q[0]), m = d.ram ? Math.hypot(d.ram.U[0], d.ram.U[1]) : 1, u = d.u || (d.ram && m > 0.01 ? [d.ram.U[0] / m, d.ram.U[1] / m] : x.u);
      const k = {ref: id + ':' + d.meno + (n ? '#' + n : ''), id, skup, cast: d.meno, i, meno, u: [u[0], u[1]], P: d.ram ? d.ram.P : d.P, S: skup === 'DS' && x.tvar ? x.tvar.S : [Math.min(...s) * m, Math.max(...s) * m], zvisly: ZVISLE.has(d.meno), vnutro: VNUTRO.has(skup), t: d.k1 - d.k0};
      for (const B of vypukle(d.B)) pridaj(hotovy(k, rovinyDosky(d, B))); }); }
  for (const t of T) { const w = t.w; if (ramy.has(t.id) || !w.a || !w.b) continue; const L = Math.hypot(w.b[0] - w.a[0], w.b[1] - w.a[1]) || 1, pom = t.druh === 'pom';      // drevená stena je tu svojím rámom
    const k = {ref: t.id, id: t.id, skup: pom ? 'POM' : 'STENA', cast: '', i: 0, meno: pom ? t.id.split(':')[0].toUpperCase() : t.id.toUpperCase(), u: [(w.b[0] - w.a[0]) / L, (w.b[1] - w.a[1]) / L], P: w.a, S: [0, L], zvisly: false, vnutro: false, t: 0};
    for (const c of t.casti || [t]) for (const B of vypukle(c.B)) pridaj(hotovy(k, rovinyHranola(B, c.z0, c.z1))); }
  pridaj(zaklad(podlazia, out)); return out;
}
// základ: vodorovná doska pod drevenými stenami a stĺpmi, ktoré stoja na najnižšej podlahe
function zaklad(podlazia, K) {
  const z = Math.min(...podlazia.map(p => p.z)), D = K.filter(k => (k.skup === 'DS' || k.skup === 'SL') && Math.abs(k.o[2][0] - z) < 1); if (!D.length) return null;
  const x0 = Math.min(...D.map(k => k.o[0][0])) - OKRAJ, x1 = Math.max(...D.map(k => k.o[0][1])) + OKRAJ, y0 = Math.min(...D.map(k => k.o[1][0])) - OKRAJ, y1 = Math.max(...D.map(k => k.o[1][1])) + OKRAJ;
  return hotovy({ref: 'zaklad', id: 'zaklad', skup: 'ZAKLAD', cast: '', i: 0, meno: '', u: [1, 0], P: [x0, y0], S: [-1e6, 1e6], zvisly: false, vnutro: false, t: 0}, rovinyHranola([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], z - HLBKA, z));
}
export const okolo = (K, o, m) => K.filter(k => !vedla(k.o, o, m));
