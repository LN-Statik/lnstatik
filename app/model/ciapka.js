// Čiapka deleného väzníka: rezivá položené na spodnej časti, na ktorých stojí, a rozdelenie podľa prepravnej výšky.
//   Rezivá (70 × 45 naležato) idú kolmo cez všetky rovnobežné delené väzníky: krajné hneď za pätou horného pásu, medzi nimi najviac po ROZ (na výrobných výkresoch 1,1 m).
// Vlastník: tento súbor; zvonka PREPRAVA (bežné výšky), rozdelVysku(m, x, výška?) (väzník a všetky, ktoré sa menia s ním, rozdelí v zadanej výške, alebo nižšie, kým sa nad delením zloží čiapka), bezCiapky(x) → koľko mm vrchu nad delením ostalo bez čiapky | 0, vyskaKusu(x) → výška najvyššej časti (mm), rezivaPod(m, V, x) → [{a, b, z}] (nové čiary väzníc), pridajReziva(m, V, x).
import {plus, skalar, odcitaj} from './rovina.js';
import {noveCislo} from './druhy.js';
import {typyKusa} from './rovnakeKusy.js';
import {drevaModelu} from './dreva.js';

export const PREPRAVA = [2700, 3000];      // Maďarsko do 2700, Slovensko okolo 3000 podľa trasy (22. 12. používateľ)
const ROZ = 1200, REZIVO = {s: 70, v: 45}, VOLA = 5, KROK = 10;      // mm
export const vyskaKusu = x => { const t = x.tvar, dno = Math.min(...t.G.map(p => p[1])), c = t.ciapka; return Math.round(Math.max(c ? t.ciapka.zc - dno : t.vrch - dno, c && c.vrch ? c.vrch - c.zc : 0)); };

export const bezCiapky = ({tvar: t}) => t.ciapka && t.ciapka.chyba ? Math.round(Math.max(...t.R.map(p => p[1])) - t.ciapka.zc) : 0;
export function rozdelVysku(m, x0, vyska = null) {
  const [t] = typyKusa(m, x0), {id} = x0.p, P = m.prvky.filter(q => q.id === id || q.typ === 'stena' || q.typ === 'strecha'), del = vyska || t.del; if (t.pod == null) t.pod = REZIVO.v;
  for (t.del = del; t.del > 0; t.del = Math.ceil(t.del / KROK - 1) * KROK) { const x = drevaModelu(P, m.typy, m.podlazia).find(q => q.p.id === id); if (x && x.tvar && x.tvar.ciapka && !x.tvar.ciapka.chyba) return; } t.del = del;
}
export function rezivaPod(m, V, x) {
  const D = V.filter(y => y.tvar && y.tvar.ciapka && y.tvar.ciapka.pod > 0 && y.tvar.ciapka.H && y.p.pd === x.p.pd && Math.abs(Math.abs(skalar(y.u, x.u)) - 1) < 1e-3), kde = y => { const d = skalar(odcitaj(y.p.a, x.p.a), x.u), zn = Math.sign(skalar(y.u, x.u)), {zc, H, vysky} = y.tvar.ciapka;
    const pata = (a, b, v) => { const k = Math.max(0.05, Math.abs((b[1] - a[1]) / (b[0] - a[0]))); return (v * Math.hypot(1, k) + REZIVO.v) / k; }, n = H.length - 1, S = [H[0][0] + pata(H[0], H[1], vysky.hp[0]), H[n][0] - pata(H[n - 1], H[n], vysky.hp[n - 1])].map(s => d + zn * s).sort((p, q) => p - q); return {y, od: S[0] + VOLA, po: S[1] - VOLA, n: skalar(odcitaj(y.p.a, x.p.a), x.n), zc, z: zc + y.tvar.ciapka.pod}; };
  const K = D.map(kde).filter(k => k.po - k.od > REZIVO.s).sort((a, b) => a.n - b.n); if (!K.length) return []; const s = REZIVO.s / 2, od = Math.min(...K.map(k => k.od)) + s, po = Math.max(...K.map(k => k.po)) - s, n = Math.max(1, Math.ceil((po - od) / ROZ)), pd = m.podlazia.find(q => q.id === x.p.pd) || m.podlazia[0];
  return Array.from({length: n + 1}, (_, i) => od + (po - od) * i / n).flatMap(q => { const L = K.filter(k => k.od <= q - s + 1 && k.po >= q + s - 1 && Math.abs(k.z - K[0].z) < 1); if (!L.length) return []; const t = x.sirka / 2, b = c => plus(plus(x.p.a, x.u, q), x.n, c).map(Math.round); return [{a: b(L[0].n - t), b: b(L[L.length - 1].n + t), z: Math.round(L[0].z - pd.z - pd.h)}]; });
}
export function pridajReziva(m, V, x) {
  const R = rezivaPod(m, V, x); if (!R.length) return 0; let t = m.typy.find(q => /^P\d+$/.test(q.id) && q.s === REZIVO.s && q.v === REZIVO.v && !q.stlpiky); if (!t) m.typy.push(t = {id: noveCislo(m.typy, 'P'), ...REZIVO, stlpiky: false, ss: 160, sv: 160, prvy: 500, roz: 3500, pata: 0, pasiky: false, ps: 100, pv: 130, pr: 700});
  for (const r of R) m.prvky.push({id: noveCislo(m.prvky, 'w'), typ: 'vaznica', pd: x.p.pd, hl: x.p.hl, ...r, tid: t.id}); return R.length;
}
