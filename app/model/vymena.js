// Výmena pri komíne a strešnom okne: krokvy v otvore sa prerušia a ich konce nesú priečne drevá (výmeny) medzi najbližšími celými krokvami.
//   Vloží ju len používateľ (prvok.vym = {s?, v? (prierez, prázdne = ako krokva), zos? (krajné krokvy zdvojené zvonka)}); bez nej krokva cez otvor ostane a ukáže sa ako prienik.
//   Nárožná a úžľabná krokva ani väzník sa neprerušujú – výmena na nich môže skončiť (na nárožnej šikmým rezom).
// Vlastník: tento súbor (čistý výpočet); kde otvor je, hovorí otvorStrechy.js. Zvonka prerus(B, k, q, základ, otvory) → [[obrys krokvy, opretá hore na výmene], …], krokvyPri(o, V, σ) → [{w (os), c0, c1 (líca), d, x, rovno}] zľava doprava (o = otvor, V = drevá s hotovým krovom),
//   kusyVymen(otvory, V, p) → prvky v tvare dreva.js (volna = výmena nemá na niektorej strane krokvu), platnaVymena(p) (kontrola pri otvorení súboru).
import {odcitaj, skalar, vektorovy, plus, orez, plocha, vObryse} from './rovina.js';
import {bodRoviny, vOtvore, vyskaV} from './otvorStrechy.js';
import {rovinaRezu} from './ukosy.js';

export function prerus(B, k, q, z, O) {
  let kusy = [[B, false]]; for (const o of O) { const d = o.vym ? vOtvore(o, z) : 0; if (!d || Math.abs(k - d * o.tan) > 1e-3 || Math.abs(q - vyskaV(o.rov, z.p.a)) > 2) continue;
    const a = d * o.cos, b = o.sin, c = -a * skalar(odcitaj(o.C, z.p.a), z.u) - b * o.zC;      // σ = a·s + b·z + c
    kusy = kusy.flatMap(([Q, h]) => [o.sD == null ? null : [orez(Q, a, b, c - o.sD + o.bt), h], o.sH == null ? null : [orez(Q, -a, -b, -c + o.sH + o.bt), true]]).filter(x => x && x[0].length > 2 && Math.abs(plocha(x[0])) > 100); }
  return kusy;
}

// krokvy (aj horné pásy väzníkov) na vodorovnej čiare v mieste σ, v polovici výšky výmeny
export function krokvyPri(o, V, s0) {
  const [t, z] = bodRoviny(o, o.zC, s0, o.vv / 2), X = plus(o.C, o.g, t), out = [];
  for (const x of V) { if (x.p.typ !== 'krov' && x.p.typ !== 'vaznik' || !x.tvar) continue; for (const d of x.dreva) { if (d.meno !== 'krokva' && d.meno !== 'hp' || d.cast) continue; const sin = vektorovy(d.u, o.e), h = (d.k1 - d.k0) / 2; if (Math.abs(sin) < 0.05) continue;
    const e = odcitaj(plus(d.P, d.n, (d.k0 + d.k1) / 2), X), w = -vektorovy(e, d.u) / sin, s = -vektorovy(e, o.e) / sin; if (vObryse(d.B, [s, z])) out.push({w, c0: w - h / Math.abs(sin), c1: w + h / Math.abs(sin), d, x, rovno: Math.abs(sin) > 0.9998, X}); } }
  return out.sort((a, b) => a.w - b.w);
}
function vymeny(o, V) {
  const dreva = [], kraje = [], {bt, vv} = o, stred = (o.r0 + o.r1) / 2; let volna = false;
  for (const s0 of [o.sD == null ? null : o.sD - bt, o.sH]) { if (s0 == null) continue; const B = [[s0, vv], [s0 + bt, vv], [s0 + bt, 0], [s0, 0]].map(([s, h]) => bodRoviny(o, o.zC, s, h)), L = krokvyPri(o, V, s0 + bt / 2), l = L.filter(q => q.w < stred).pop(), p = L.find(q => q.w > stred); if (!l || !p) volna = true;
    const lice = (q, c) => rovinaRezu(plus(q.X, o.e, c), q.d.u, plus(q.X, o.e, stred)), rezy = [...(l && !l.rovno ? [lice(l, l.c1)] : []), ...(p && !p.rovno ? [lice(p, p.c0)] : [])], k0 = l ? l.rovno ? l.c1 : l.w : o.w0, k1 = p ? p.rovno ? p.c0 : p.w : o.w1;
    for (const [q, zn] of [[l, -1], [p, 1]]) if (q && q.rovno && q.d.meno === 'krokva' && !kraje.some(r => r.d === q.d)) kraje.push({d: q.d, zn});
    dreva.push({meno: 'výmena', P: o.C, u: o.g, n: o.e, B, k0, k1, ...(rezy.length ? {rezy} : {}), rozmer: {a: Math.round(Math.min(bt, vv)), b: Math.round(Math.max(bt, vv)), L: Math.round(k1 - k0)}}); }
  if (o.vym.zos) for (const {d, zn} of kraje) { const o1 = zn * (d.k1 - d.k0) * Math.sign(skalar(d.n, o.e)); dreva.push({...d, k0: d.k0 + o1, k1: d.k1 + o1}); }
  return {dreva, volna};
}
// ďalší kus toho istého prvku z dreva: spolu sa vyberie, v reziva sa ráta
export const kusyVymen = (O, V, p) => O.filter(o => o.C && !o.chyba && o.vym).map(o => ({o, ...vymeny(o, V)})).filter(x => x.dreva.length).map(({o, dreva, volna}) => { const T = dreva.filter(d => d.meno === 'výmena').flatMap(d => d.B), S = T.map(q => q[0]);
  return {p, u: o.g, n: o.e, sirka: o.w1 - o.w0, vymena: true, volna, dreva, tvar: {S: [Math.min(...S), Math.max(...S)], H: [T[3], T[2]], z0: Math.min(...T.map(q => q[1]))}}; });

const kladne = v => Number.isFinite(v) && v > 0;
export function platnaVymena(p) { if (!p.vym || typeof p.vym !== 'object') { delete p.vym; return; } const {s, v, zos} = p.vym; p.vym = {...(kladne(s) ? {s} : {}), ...(kladne(v) ? {v} : {}), ...(zos === true ? {zos} : {})}; }
