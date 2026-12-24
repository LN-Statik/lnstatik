// Čo na čom leží: kam má siahať stĺp (spodok dreva nad ním), ako vysoko má byť nosník pod krovom a pokiaľ ide koniec nosníka do steny. Len návrh – použije ho kreslenie alebo tlačidlo, samo sa nič neposunie.
// Vlastník: tento súbor (čistý výpočet); zvonka doSteny(prvky, nosník, podlažie, konce, telesá murivo.js) → {a, b}, nadStlpom(V, stĺp, spodok) → {z, x} | null (najnižšie vodorovné drevo nad ním), podKrovom(m, V, nosník) → výška vrchu nosníka (absolútna) | null; V = drevaModelu(…); BLIZKO.
import {odcitaj, jednotkovy, plus, dlzka, orez, vObryse, vektorovy} from './rovina.js';
import {rozsah} from './podklad.js';
import {telesaStien} from './steny.js';
import {podorysDreva} from './dreva.js';
import {vyskyNosnika} from './nosnik.js';
import {dosadnutie} from './krov.js';

export const BLIZKO = 200;      // mm: do takejto medzery majú prvky zrejme ležať na sebe (väčšia nie je chyba)
const PRI = 2, NAJMENEJ = 300, ROVNO = 2;      // mm: koniec pri líci steny je na nej; stĺp nižší ako NAJMENEJ sa nenavrhne; rozdiel výšky spodku dreva, ktorý je ešte vodorovný
// konce v stenách: od líca, cez ktoré nosník do steny vchádza, o ul ďalej (najviac po jej druhé líce); nosník nad stenou ostane, ako je nakreslený. Koniec položený na betón venca za izoláciou platí presne tam (24. 12. používateľ: „vo venci mám aj TI, takže sú rôzne miesta“)
const odKraja = (B, q) => Math.min(...B.map((a, i) => { const e = odcitaj(B[(i + 1) % B.length], a), t = Math.max(0, Math.min(1, ((q[0] - a[0]) * e[0] + (q[1] - a[1]) * e[1]) / (e[0] * e[0] + e[1] * e[1] || 1))); return dlzka(odcitaj(q, plus(a, e, t))); })), vnutri = (w, q) => Math.abs(vektorovy(jednotkovy(odcitaj(w.b, w.a)), odcitaj(q, w.a))) < w.t / 2 - PRI;      // vnutri = medzi lícami steny
export function doSteny(prvky, p, pd, konce = ['a', 'b'], betony = []) {
  const out = {a: p.a, b: p.b}, [z0, z1] = vyskyNosnika(p, pd), steny = prvky.filter(w => w.typ === 'stena' && w.pd === p.pd && pd.z + w.v > z0 + 1 && pd.z < z1 - 1); if (!steny.length || !p.ul) return out; const T = telesaStien(steny);
  for (const k of konce) { const K = p[k]; if (betony.some(t => t.druh === 'veniec' && T.has(t.w.id) && odKraja(t.B, K) < 1.5 && vnutri(t.w, K))) continue; const O = p[k === 'a' ? 'b' : 'a'], L = dlzka(odcitaj(K, O)); if (L < 1) continue; const u = jednotkovy(odcitaj(K, O));
    const R = steny.map(w => rozsah(O, u, -1, L + PRI, T.get(w.id).stena)).filter(r => r && r[1] - r[0] >= 0 && r[1] >= L - PRI && r[0] > 1).sort((a, b) => a[0] - b[0])[0]; if (!R) continue;
    const cele = steny.map(w => rozsah(O, u, 0, L + 2000, T.get(w.id).stena)).filter(r => r && Math.abs(r[0] - R[0]) < PRI).map(r => r[1]), s = Math.min(R[0] + p.ul, ...cele); out[k] = plus(O, u, s).map(Math.round); }
  return out;
}
// spodok dreva d v úseku s0…s1 jeho čiary: [najnižší, najvyšší bod spodnej hrany] alebo null
function spodokDreva(d, s0, s1) { const zd = s => { const Z = orez(orez(d.B, 1, 0, -s - 1), -1, 0, s - 1).map(q => q[1]); return Z.length ? Math.min(...Z) : null; }, a = zd(s0), b = zd(s1); return a == null || b == null ? null : [Math.min(a, b), Math.max(a, b)]; }
export function nadStlpom(V, p, z0) {
  let naj = null; for (const x of V) { if (!x.tvar || x.p.id === p.id) continue; for (const d of x.dreva) { if (d.ram || !vObryse(podorysDreva(d), p.a)) continue; const e = odcitaj(p.a, d.P), s = e[0] * d.u[0] + e[1] * d.u[1], r = spodokDreva(d, s - 20, s + 20); if (r && r[1] - r[0] <= ROVNO && r[0] > z0 + NAJMENEJ && (!naj || r[0] < naj.z)) naj = {z: r[0], x}; } }
  return naj;
}
// pod väzníkmi je to spodok ich dolného pásu, pod krokvami výška, v ktorej na nosníku ležia so zárezom typu
export function podKrovom(m, V, p) {
  const u = jednotkovy(odcitaj(p.b, p.a)), L = dlzka(odcitaj(p.b, p.a)), Z = []; for (const x of V) { if (x.p.typ !== 'vaznik' || !x.tvar || x.p.pd !== p.pd) continue; const d = vektorovy(u, x.u); if (Math.abs(d) < 0.1) continue; const e = odcitaj(x.p.a, p.a), s = vektorovy(e, x.u) / d, t = vektorovy(e, u) / d; if (s < 0 || s > L || t < x.tvar.S[0] || t > x.tvar.S[1]) continue; for (const q of x.dreva) { const r = spodokDreva(q, t - 20, t + 20); if (r) Z.push(r[0]); } }
  if (Z.length) return Math.min(...Z); if (!V.some(x => x.p.typ === 'krov' && x.tvar && x.p.pd === p.pd)) return null;
  const pd = m.podlazia.find(x => x.id === p.pd) || m.podlazia[0], z = dosadnutie(m.prvky.filter(q => q.id !== p.id), m.typy, m.podlazia, p, p.s[0]); return z == null ? null : pd.z + pd.h + z;
}
