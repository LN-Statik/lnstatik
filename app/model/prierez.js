// Čo cudzie ide zvislou rovinou prvku: drevo ostatných prvkov (krokva nad väzníkom, nosný väzník, výmena, stĺp…), komín a strešné okno. Rovnaké pre rez (app/rez) aj pohľad na výkrese (vykresy/prvok.js).
//   Kus, ktorý hrúbkou prvku prechádza, je rezaný v jeho osi. Prerezané drevo má uhlopriečky (25. 12. používateľ: „krokva prechádza nad väzník… takéto veci tam chcem vidieť“, „do pomúrnic daj (X)… režeme ním“); drevo rezané po dĺžke (stĺpik) ich nemá.
//   Šikmý kus leží na hrane prvku, nie v jeho osi – pod rezom vidno aj zvyšok až po to miesto (25. 12. používateľ: „ak režeme cez väzník v strede, tak by sme po správnosti zdola mali vidieť aj zrezanú časť ešte“).
// Vlastník: tento súbor (čistý výpočet); zvonka
//   kusVRovine(d, na, [h0, h1], O, [od, po]?) → {B (obrys), rez (naozaj rezaný; inak ho len vidno), h (vzdialenosť od oka), kriz (má uhlopriečky), pod (obrys aj so zvyškom pod rezom, keď kus na prvku leží | null)} | null; na([x, y, z]) → [vodorovne, zvislo, vzdialenosť od oka], h0 a h1 = líca prvku, O = obrysy jeho dreva, od a po = kde sa hľadá
//   uhlopriecky(B) → [[bod, bod], [bod, bod]] | []
//   prierezy(V, x, zPod?) → [{id, typ, mat ('drevo' alebo materiál), B, rez, kriz, pod, vedla (len sa dotýka boku)}] v súradniciach prvku x (od jeho začiatku, výška); V = drevaModelu(…), zPod = podlaha (čo je celé pod ňou, na rez nepatrí)
import {odcitaj, plus, skalar, vektorovy, plocha, vypuklyObal, vObryse} from './rovina.js';
import {telesoDreva} from './telesoDreva.js';
import {PRVKY} from './prvky.js';
import {JE_KROV} from './dreva.js';

const VIDNO = 0.5, PLOSKA = 25, DOTYK = 2, PRI_KONCI = 20, DOSADA = 3, ROVNOBEZNE = 0.02, NAPRIEC = 0.1;      // mm: menej ako toto do prvku len dosadá; mm²: menšia plôška sa nekreslí; mm: susedný kus sa dotýka boku; mm: nosný môže stáť tesne za koncom; mm: tak hlboko pod kusom musí byť drevo, na ktorom leží; sínus uhla rovnobežných; sínus uhla vlákien s rovinou rezu (asi 6°), pod ktorým je drevo rezané po dĺžke

// štvoruholník z rohu do rohu, pri zrezanom rohu medzi krajnými bodmi
export function uhlopriecky(B) {
  if (B.length < 4) return []; if (B.length === 4) return [[B[0], B[2]], [B[1], B[3]]];
  const X = B.map(q => q[0]), Y = B.map(q => q[1]), w = Math.max(...X) - Math.min(...X) || 1, v = Math.max(...Y) - Math.min(...Y) || 1, roh = (a, b) => B.reduce((n, q) => a * (q[0] - n[0]) / w + b * (q[1] - n[1]) / v > 1e-9 ? q : n);
  return [[roh(-1, -1), roh(1, 1)], [roh(-1, 1), roh(1, -1)]];
}
// smer vlákien v priestore = najdlhšia hrana obrysu dosky
function vlakna(d) {
  const [e, L] = d.B.reduce(([n, l], p, i) => { const q = odcitaj(d.B[(i + 1) % d.B.length], p), k = Math.hypot(...q); return k > l ? [q, k] : [n, l]; }, [[1, 0], 0]), [s, z] = [e[0] / (L || 1), e[1] / (L || 1)];
  return d.ram ? [0, 1, 2].map(i => d.ram.U[i] * s + d.ram.V[i] * z) : [d.u[0] * s, d.u[1] * s, z];
}

// leží kus na niektorom z obrysov O? (pod jeho najnižším miestom je drevo)
function lezi(B, O) { const dno = Math.min(...B.map(q => q[1])), S = B.filter(q => q[1] < dno + 1).map(q => q[0]), p = [(Math.min(...S) + Math.max(...S)) / 2, dno - DOSADA]; return O.some(o => vObryse(o, p)); }

export function kusVRovine(d, na, [h0, h1], O, [od, po] = [-Infinity, Infinity]) {
  const D = d.ram ? d.doska : d; if (D) { const S = D.B.map(q => q[0]), R = [Math.min(...S), Math.max(...S)].flatMap(s => [D.k0, D.k1].map(k => na([...plus(plus(D.P, D.u, s), D.n, k), 0]))), mimo = (i, a, b) => R.every(q => q[i] <= a) || R.every(q => q[i] >= b); if (mimo(2, h0 + VIDNO, h1 - VIDNO) || mimo(0, od, po)) return null; }      // rýchle vylúčenie
  const F = telesoDreva(d).steny.map(q => q.V.map(na)), H = F.flat().map(q => q[2]), a = Math.min(...H), b = Math.max(...H); if (!F.length || b <= h0 + VIDNO || a >= h1 - VIDNO) return null; const cez = a <= h0 + VIDNO && b >= h1 - VIDNO;
  const v = h => F.flatMap(B => B.flatMap((p, i) => { const q = B[(i + 1) % B.length]; return (p[2] < h) === (q[2] < h) ? [] : [[p[0] + (q[0] - p[0]) * (h - p[2]) / (q[2] - p[2]), p[1] + (q[1] - p[1]) * (h - p[2]) / (q[2] - p[2])]]; }));      // kde steny telesa pretínajú rovinu
  const B = vypuklyObal(cez ? v((h0 + h1) / 2) : [...F.flat().filter(q => q[2] >= h0 && q[2] <= h1), ...v(h0), ...v(h1)]); if (B.length < 3 || Math.abs(plocha(B)) < PLOSKA) return null;
  const rez = cez || a < h0 - VIDNO, dno = L => Math.min(...L.map(q => q[1])), lice = cez ? [v(h0 + VIDNO), v(h1 - VIDNO)].filter(L => L.length > 2 && dno(L) < dno(B) - 1).sort((p, q) => dno(p) - dno(q))[0] : null, pod = lice && vypuklyObal([...B, ...lice]);
  return {B, rez, h: rez ? h0 - 1 : a, kriz: rez && Math.abs(na(vlakna(d))[2] - na([0, 0, 0])[2]) > NAPRIEC, pod: pod && lezi(pod, O) ? pod : null};
}

export function prierezy(V, x, zPod = -Infinity) {
  const t = x.tvar, [od, po] = t.S, w = x.sirka / 2, O = x.dreva.filter(d => !d.ram).map(d => d.B), krov = JE_KROV(x.p.typ), moje = new Set([...(t.stenyPod || t.opory || []).map(o => o.nosnik), ...(t.vaznice || []).map(v => v.x.p.id)].filter(Boolean)), nula = x.p.a, na = q => { const e = odcitaj(q, nula); return [skalar(e, x.u), q[2], skalar(e, x.n)]; };
  return V.flatMap(y => {
    if (y === x || y.p.id === x.p.id || !y.tvar || !y.dreva || moje.has(y.p.id) && y.p.typ === 'nosnik') return []; const P = PRVKY.get(y.p.typ), svoj = !!(P && P.vReze); if (!svoj && (!krov || y.p.typ === 'stena' && y.p.pd !== x.p.pd)) return [];
    return y.dreva.flatMap(d0 => {
      const d = d0.ram ? d0.doska : d0, rovno = d && Math.abs(vektorovy(x.u, d.u)) < ROVNOBEZNE; if (moje.has(y.p.id) && d0.meno === 'väznica') return [];      // väznica pod väzbou sa kreslí ako jej podpera
      let q; if (rovno) { if (!svoj) return []; q = vedla(d, x, w + DOTYK); } else q = kusVRovine(d0, na, [-w, w], O, [od - PRI_KONCI, po + PRI_KONCI]); if (!q) return [];
      const S = q.B.map(b => b[0]), mat = y.mat || 'drevo'; if (Math.max(...S) < od - PRI_KONCI || Math.min(...S) > po + PRI_KONCI || Math.max(...q.B.map(b => b[1])) <= zPod) return []; return [{id: y.p.id, typ: y.p.typ, mat, B: q.B, rez: !!q.rez, kriz: !!q.kriz && mat === 'drevo', pod: q.pod || null, vedla: !!q.vedla}]; }); });
}
// doska rovnobežná s väzbou: jej obrys, keď je v rovine väzby alebo sa jej dotýka z boku
function vedla(d, x, bok) { const e = odcitaj(x.p.a, d.P), k = skalar(e, d.n), s0 = skalar(e, d.u), zn = Math.sign(skalar(x.u, d.u)); return k < d.k0 - bok || k > d.k1 + bok ? null : {B: d.B.map(q => [zn * (q[0] - s0), q[1]]), rez: true, vedla: k < d.k0 + 1 || k > d.k1 - 1}; }
