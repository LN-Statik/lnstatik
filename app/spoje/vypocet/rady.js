// Spoj po dĺžke: kam na čiare dotyku prídu kotvy alebo skrutky. V poli medzi drevami vždy do stredu poľa, od jednej k druhej najviac rad.po; pole pri konci sa ráta, až keď je dlhšie ako rad.od. Pri dverách je z oboch strán vždy jedna.
// Vlastník: tento súbor (KNOW-HOW, časom na server); zvonka polohy({useky: [[od, do]…] (kde sa drevá dotýkajú), prekazky: [[od, do]…] (čo na čiare stojí), rad: {po, od}, bez?: [s] (zrušené), navyse?: [s] (pridané)}) → [s], rovnomerne([od, do], n) → [s], zjednot(úseky, medzera) → [[od, do]…].
const NAJMENEJ = 120, UZKE = 40, KRATKY = 300, BLIZKO = 150, OKRAJ = 40;      // mm: užšie pole nestačí na kotvu; na priečnom dreve (kratší dotyk ako KRATKY) stačí UZKE; zrušená alebo pridaná je to isté miesto; pridaná najmenej tak ďaleko od dreva

export const rovnomerne = ([a, b], n) => Array.from({length: n}, (_, i) => n === 1 ? (a + b) / 2 : a + (b - a) * i / (n - 1));
export function zjednot(U, m = 5) { const out = []; for (const [a, b] of U.slice().sort((x, y) => x[0] - y[0])) { const z = out[out.length - 1]; if (z && a <= z[1] + m) z[1] = Math.max(z[1], b); else out.push([a, b]); } return out; }
// polia úseku medzi prekážkami: [od, do, je pri konci celého radu?]
function polia([a, b], P, S) { const out = []; let od = a; for (const [x, y] of P) { if (y <= od || x >= b) continue; if (x > od) out.push([od, x, od <= S[0]]); od = Math.max(od, y); } if (od < b) out.push([od, b, b >= S[1] || od <= S[0]]); return out; }
// z možných miest čo najmenej tak, aby medzi susednými nebolo viac ako po; prvé a posledné vždy
function redsie(V, po) { if (!V.length) return []; const L = [V[0]]; let i = 0; while (i < V.length - 1) { let j = i + 1; while (j + 1 < V.length && V[j + 1] - V[i] <= po + 1) j++; L.push(V[j]); i = j; } return L; }
export function polohy({useky, prekazky = [], rad, bez = [], navyse = []}) {
  const U = zjednot(useky), P = zjednot(prekazky, 0), S = [U[0][0], U[U.length - 1][1]], kratke = [], L = [];
  for (const [a, b] of U) { const F = polia([a, b], P, S); if (b - a < KRATKY && U.length > 1) { const f = F.filter(q => q[1] - q[0] >= UZKE).sort((x, y) => y[1] - y[0] - x[1] + x[0])[0]; if (f) kratke.push((f[0] + f[1]) / 2); continue; }
    if (F.length === 1 && F[0][0] === a && F[0][1] === b) { const c = a + rad.od, d = b - rad.od; L.push(...(d - c < 1 ? [(a + b) / 2] : rovnomerne([c, d], Math.max(2, Math.ceil((d - c) / rad.po) + 1)))); continue; }
    L.push(...redsie(F.filter(([x, y, kraj]) => y - x >= (kraj ? Math.max(NAJMENEJ, rad.od) : NAJMENEJ)).map(([x, y]) => (x + y) / 2), rad.po)); }
  L.push(...redsie(kratke, rad.po)); const N = L.filter(s => !bez.some(q => Math.abs(q - s) < BLIZKO));
  for (const s of navyse) if (!N.some(q => Math.abs(q - s) < BLIZKO) && U.some(([a, b]) => s > a + OKRAJ && s < b - OKRAJ) && !P.some(([a, b]) => s > a - OKRAJ && s < b + OKRAJ)) N.push(s);
  return N.sort((a, b) => a - b);
}
