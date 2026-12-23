// Výmena pri komíne a strešnom okne: krokvy v otvore sa prerušia a ich konce nesú priečne drevá (výmeny) medzi najbližšími celými krokvami.
//   Vloží ju len používateľ (prvok.vym = {s?, v? (prierez, prázdne = ako krokva), zos? (krajné krokvy zdvojené zvonka)}); bez nej krokva cez otvor ostane a ukáže sa ako prienik.
//   Nárožná a úžľabná krokva ani väzník sa neprerušujú – výmena na nich môže skončiť (na nárožnej šikmým rezom).
// Vlastník: tento súbor (čistý výpočet); kde otvor je, hovorí otvorStrechy.js. Zvonka prerus(B, k, q, základ, otvory) → [[obrys krokvy, opretá hore na výmene], …], krokvyPri(o, V, σ) → [{w (os), c0, c1 (líca), d, x, rovno}] zľava doprava (o = otvor, V = drevá s hotovým krovom),
//   kusyVymen(otvory, V, p, vedla) → prvky v tvare dreva.js (volna = výmena nemá na niektorej strane krokvu), platnaVymena(p) (kontrola pri otvorení súboru).
import {odcitaj, skalar, vektorovy, plus, orez, plocha, vObryse} from './rovina.js';
import {bodRoviny, vOtvore, vyskaV} from './otvorStrechy.js';
import {rovinaRezu} from './ukosy.js';
import {prekryv, podorysDosky} from './podorysDreva.js';
import {predpona, PO_HRANE} from './druhy.js';

export function prerus(B, k, q, z, O) {
  let kusy = [[B, false]]; for (const o of O) { const d = o.vym ? vOtvore(o, z) : 0; if (!d || Math.abs(k - d * o.tan) > 1e-3 || Math.abs(q - vyskaV(o.rov, z.p.a)) > 2) continue;
    const a = d * o.cos, b = o.sin, c = -a * skalar(odcitaj(o.C, z.p.a), z.u) - b * o.zC;      // σ = a·s + b·z + c
    kusy = kusy.flatMap(([Q, h]) => [o.sD == null ? null : [orez(Q, a, b, c - o.sD + o.bt), h], o.sH == null ? null : [orez(Q, -a, -b, -c + o.sH + o.bt), true]]).filter(x => x && x[0].length > 2 && Math.abs(plocha(x[0])) > 100); }
  return kusy;
}

// krokvy (aj horné pásy väzníkov) na vodorovnej čiare v mieste σ a hĺbke h (inak v polovici výšky výmeny)
export function krokvyPri(o, V, s0, h = o.vv / 2) {
  const [t, z] = bodRoviny(o, o.zC, s0, h), X = plus(o.C, o.g, t), out = [];
  for (const x of V) { if (x.p.typ !== 'krov' && x.p.typ !== 'vaznik' || !x.tvar) continue; for (const d of x.dreva) { if (d.meno !== 'krokva' && d.meno !== 'hp' || d.cast) continue; const sin = vektorovy(d.u, o.e), pol = (d.k1 - d.k0) / 2; if (Math.abs(sin) < 0.05) continue;
    const e = odcitaj(plus(d.P, d.n, (d.k0 + d.k1) / 2), X), w = -vektorovy(e, d.u) / sin, s = -vektorovy(e, o.e) / sin; if (vObryse(d.B, [s, z])) out.push({w, c0: w - pol / Math.abs(sin), c1: w + pol / Math.abs(sin), d, x, rovno: Math.abs(sin) > 0.9998}); } }
  return out.sort((a, b) => a.w - b.w);
}
// nárožná alebo úžľabná krokva, ktorej by výmena prešla do boku (aj keď skôr leží na krokve vedľa nej): rez po jej líci na strane otvoru
function rezyPoHranach(V, B, stred) { return V.filter(x => x.p.typ === 'krov' && x.tvar && PO_HRANE.has(predpona(x.p.tid))).flatMap(x => x.dreva.filter(d => d.meno === 'krokva' && prekryv(podorysDosky(d), B)).map(d => { const w = skalar(odcitaj(stred, d.P), d.n), zn = Math.sign(w) || 1; return rovinaRezu(plus(d.P, d.n, zn > 0 ? d.k1 : d.k0), d.u, stred); })); }
const OKRAJ = 2;      // mm: krokva, ktorá zasahuje čo len do rohu prierezu výmeny, ju už zastaví
// kde výmena na strane zn (−1 vľavo, 1 vpravo) končí: na líci najbližšej krokvy po spáde (na = krokva), inak pri osi nárožnej – tú presne oreže rezyPoHranach
function koniec(L, stred, zn) { const S = L.filter(q => zn * (q.w - stred) > 0), k = S.filter(q => q.rovno).map(q => ({na: q, k: zn > 0 ? q.c0 : q.c1})).sort((a, b) => zn * (a.k - b.k))[0], h = S.filter(q => !q.rovno).sort((a, b) => zn * (b.w - a.w))[0]; return k && (!h || zn * k.k <= zn * h.w) ? k : h ? {k: h.w} : null; }
function vymeny(o, V, vedla) {
  const dreva = [], kraje = [], {bt, vv} = o, stred = (o.r0 + o.r1) / 2, bod = (t, w) => plus(plus(o.C, o.g, t), o.e, w); let volna = false;
  for (const s0 of [o.sD == null ? null : o.sD - bt, o.sH]) { if (s0 == null) continue; const B = [[s0, vv], [s0 + bt, vv], [s0 + bt, 0], [s0, 0]].map(([s, h]) => bodRoviny(o, o.zC, s, h)), L = [[bt / 2, vv / 2], ...[OKRAJ, bt - OKRAJ].flatMap(s => [OKRAJ, vv - OKRAJ].map(h => [s, h]))].flatMap(([s, h]) => krokvyPri(o, V, s0 + s, h)), l = koniec(L, stred, -1), p = koniec(L, stred, 1); if (!l || !p) volna = true;
    const k0 = l ? l.k : o.w0, k1 = p ? p.k : o.w1, T = B.map(q => q[0]), [t0, t1] = [Math.min(...T), Math.max(...T)], S = bod((t0 + t1) / 2, stred), rezy = rezyPoHranach(V, [bod(t0, k0), bod(t1, k0), bod(t1, k1), bod(t0, k1)], S);
    for (const [q, zn] of [[l, -1], [p, 1]]) if (q && q.na && q.na.d.meno === 'krokva' && !kraje.some(r => r.x === q.na.x)) kraje.push({x: q.na.x, d: q.na.d, zn});
    dreva.push({meno: 'výmena', P: o.C, u: o.g, n: o.e, B, k0, k1, ...(rezy.length ? {rezy} : {}), rozmer: {a: Math.round(Math.min(bt, vv)), b: Math.round(Math.max(bt, vv)), L: Math.round(k1 - k0)}}); }
  if (o.vym.zos) for (const {x, d, zn} of kraje) dreva.push(...vedla(x, d, zn * (d.k1 - d.k0) * Math.sign(skalar(d.n, o.e))));
  return {dreva, volna};
}
// ďalší kus toho istého prvku z dreva: spolu sa vyberie, v reziva sa ráta; vedla(x, d, posun) → drevá krokvy hneď vedľa krokvy d prvku x (krov.js)
export const kusyVymen = (O, V, p, vedla) => O.filter(o => o.C && !o.chyba && o.vym).map(o => ({o, ...vymeny(o, V, vedla)})).filter(x => x.dreva.length).map(({o, dreva, volna}) => { const T = dreva.filter(d => d.meno === 'výmena').flatMap(d => d.B), S = T.map(q => q[0]);
  return {p, u: o.g, n: o.e, sirka: o.w1 - o.w0, vymena: true, volna, dreva, tvar: {S: [Math.min(...S), Math.max(...S)], H: [T[3], T[2]], z0: Math.min(...T.map(q => q[1]))}}; });

const kladne = v => Number.isFinite(v) && v > 0;
export function platnaVymena(p) { if (!p.vym || typeof p.vym !== 'object') { delete p.vym; return; } const {s, v, zos} = p.vym; p.vym = {...(kladne(s) ? {s} : {}), ...(kladne(v) ? {v} : {}), ...(zos === true ? {zos} : {})}; }
