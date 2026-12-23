// Čo je pri komíne: ktoré drevá sú bližšie ako jeho odstup alebo idú cezeň – v pôdoryse, v rozsahu výšok komína.
// Vlastník: tento súbor (čistý výpočet); zvonka drevaPri(komín, V, najviac = odstup) → [{x (prvok), d (drevo), v (vzdialenosť), krokva (krokva alebo námetková, ktorú preruší výmena)}], V = drevaModelu(…); komín, ktorý v ňom ešte nie je (práve sa kreslí), sa berie na celú výšku.
import {odcitaj, skalar, orez} from './rovina.js';
import {podorysDosky, vzdialenost} from './podorysDreva.js';
import {obrysKomina} from './otvorStrechy.js';
import {predpona} from './druhy.js';

// kus dreva v okolí komína: výšky sa berú len odtiaľ (dlhá krokva ide inde pod aj nad ním)
function okolo(d, K, D) { if (d.ram) return null; const S = K.map(q => skalar(odcitaj(q, d.P), d.u)), Q = orez(orez(d.B, 1, 0, -Math.max(...S) - D), -1, 0, Math.min(...S) - D); return Q.length < 3 ? null : {...d, B: Q}; }
export function drevaPri(p, V, najviac = p.odstup) {
  const x0 = V.find(x => x.p.id === p.id && !x.vymena && x.tvar), K = obrysKomina(p), D = najviac + 1, out = [], [z0, z1] = x0 ? [x0.tvar.z0, x0.tvar.H[0][1]] : [-Infinity, Infinity];
  for (const x of V) { if (x.p.id === p.id || !x.tvar || x.mat && x.mat !== 'drevo') continue; for (const d of x.dreva) { const q = okolo(d, K, D); if (!q) continue; const Z = q.B.map(b => b[1]); if (Math.min(...Z) >= z1 - 1 || Math.max(...Z) <= z0 + 1) continue; const v = vzdialenost(podorysDosky(q), K); if (v < najviac - 0.5) out.push({x, d, v, krokva: d.meno === 'krokva' && ['K', 'KR'].includes(predpona(x.p.tid)) && x.p.typ === 'krov'}); } }
  return out;
}
