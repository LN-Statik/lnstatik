// Kontrola telesa dreva: uzavretý plášť, kladný (a presný) objem, čiary len na jeho hranách. Používa telesa.test.mjs a po každom kroku diagnostika (beží aj v stránke).
// Vlastník: tento súbor; zvonka chybyTelesa(drevo, presne) → [čo je zle], chybyDriev(prvky z dreva.js) → prvá chyba | null.
import {telesoDreva, prietok, objem} from '../../app/model/telesoDreva.js';
import {orez, plocha} from '../../app/model/rovina.js';
import {vDreve} from '../../app/model/ukosy.js';

// objem dosky bez toho, aby sa použili jej steny: plocha obrysu medzi úkosmi, sčítaná po hrúbke
function objemRezmi(d, k0 = d.k0, k1 = d.k1, n = 400) {
  const R = (d.rezy || []).map(r => vDreve(r, d.P, d.u, d.n)).filter(r => Math.abs(r[0]) > 1e-6); let V = 0; for (let i = 0; i < n; i++) { const k = k0 + (k1 - k0) * (i + 0.5) / n; let B = d.B; for (const [x, y, z] of R) B = orez(B, x, 0, y * k - z); if (B.length > 2) V += Math.abs(plocha(B)); } return V * (k1 - k0) / n;
}
// čo je na telese zle: neuzavretý plášť (súčet plôch nie je nula alebo hrana patrí nepárnemu počtu stien), objem, čiara mimo rohov
export function chybyTelesa(d, presne = true) {
  const {steny, ciary} = telesoDreva(d), out = []; if (!steny.length) return ['žiadna stena']; const {von, plocha: S} = prietok(steny), V = objem(steny); if (Math.hypot(...von) > 1 + S * 1e-6) out.push('otvorené o ' + Math.round(Math.hypot(...von)) + ' mm²'); if (!(V > 0)) out.push('objem ' + Math.round(V));
  if (presne && !d.kruh && !d.zarezy && !d.skos) { const V0 = objemRezmi(d); if (Math.abs(V - V0) > 300 + V0 * 2e-4) out.push('objem ' + Math.round(V) + ' namiesto ' + Math.round(V0)); }
  if (!d.zarezy) { const H = new Map(), k = q => q.map(v => Math.round(v * 5 + 0.2371)).join(); for (const q of steny) q.V.forEach((A, i) => { const a = k(A), b = k(q.V[(i + 1) % q.V.length]); if (a !== b) { const kl = a < b ? a + '|' + b : b + '|' + a; H.set(kl, (H.get(kl) || 0) + 1); } }); const neparne = [...H.values()].filter(n => n % 2).length; if (neparne) out.push('hrany bez suseda: ' + neparne); }
  const rohy = steny.flatMap(q => q.V), daleko = ciary.flat().filter(A => !rohy.some(B => Math.hypot(A[0] - B[0], A[1] - B[1], A[2] - B[2]) < 0.5)).length; if (daleko) out.push('čiary mimo telesa: ' + daleko); if (steny.some(q => q.V.some(p => p.some(v => !Number.isFinite(v))))) out.push('neplatné číslo'); return out;
}
export function chybyDriev(V) { for (const x of V) for (const d of x.dreva || []) { const C = chybyTelesa(d, false); if (C.length) return x.p.id + ' ' + (d.meno || d.kluc || '') + ': ' + C.join(', '); } return null; }
