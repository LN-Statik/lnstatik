// Čo je pri komíne: ktoré drevá sú bližšie ako jeho odstup alebo idú cezeň – v pôdoryse, v rozsahu výšok komína.
// Vlastník: tento súbor (čistý výpočet); zvonka vzdialenost(A, B) → mm medzi vypuklými pôdorysmi (0 = prekrývajú sa), drevaPri(komín, V, najviac = odstup) → [{x (prvok), d (drevo), v (vzdialenosť), krokva (krokva alebo námetková, ktorú preruší výmena)}], V = drevaModelu(…); komín, ktorý v ňom ešte nie je (práve sa kreslí), sa berie na celú výšku.
import {odcitaj, vektorovy, skalar, dlzka, orez, plocha} from './rovina.js';
import {podorysDreva} from './dreva.js';
import {obrysKomina} from './otvorStrechy.js';
import {predpona} from './druhy.js';

const kHrane = (B, p) => Math.min(...B.map((a, i) => { const b = B[(i + 1) % B.length], e = odcitaj(b, a), t = Math.max(0, Math.min(1, skalar(odcitaj(p, a), e) / (skalar(e, e) || 1))); return Math.hypot(p[0] - a[0] - e[0] * t, p[1] - a[1] - e[1] * t); }));
const prienik = (A, B) => B.reduce((Q, a, i) => { if (Q.length < 3) return Q; const e = odcitaj(B[(i + 1) % B.length], a), zn = plocha(B) > 0 ? 1 : -1; return dlzka(e) < 1e-6 ? Q : orez(Q, zn * e[1], -zn * e[0], -zn * (e[1] * a[0] - e[0] * a[1])); }, A);
export function vzdialenost(A, B) { if (A.length < 3 || B.length < 3) return Infinity; const P = prienik(A, B); if (P.length > 2 && Math.abs(plocha(P)) > 1) return 0; return Math.min(...A.map(p => kHrane(B, p)), ...B.map(p => kHrane(A, p))); }

// kus dreva v okolí komína: výšky sa berú len odtiaľ (dlhá krokva ide inde pod aj nad ním)
function okolo(d, K, D) { if (d.ram) return null; const S = K.map(q => skalar(odcitaj(q, d.P), d.u)), Q = orez(orez(d.B, 1, 0, -Math.max(...S) - D), -1, 0, Math.min(...S) - D); return Q.length < 3 ? null : {...d, B: Q}; }
export function drevaPri(p, V, najviac = p.odstup) {
  const x0 = V.find(x => x.p.id === p.id && !x.vymena && x.tvar), K = obrysKomina(p), D = najviac + 1, out = [], [z0, z1] = x0 ? [x0.tvar.z0, x0.tvar.H[0][1]] : [-Infinity, Infinity];
  for (const x of V) { if (x.p.id === p.id || !x.tvar || x.mat && x.mat !== 'drevo') continue; for (const d of x.dreva) { const q = okolo(d, K, D); if (!q) continue; const Z = q.B.map(b => b[1]); if (Math.min(...Z) >= z1 - 1 || Math.max(...Z) <= z0 + 1) continue; const v = vzdialenost(podorysDreva(q), K); if (v < najviac - 0.5) out.push({x, d, v, krokva: d.meno === 'krokva' && ['K', 'KR'].includes(predpona(x.p.tid)) && x.p.typ === 'krov'}); } }
  return out;
}
