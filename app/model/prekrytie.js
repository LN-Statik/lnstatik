// Dva pôdorysy (mnohouholníky v mm) idú cez seba – nielen sa dotýkajú hranou alebo rohom.
// Vlastník: tento súbor (čistý výpočet); zvonka prekryvajuSa(A, B) → bool.
import {odcitaj, vektorovy, dlzka, vObryse} from './rovina.js';

const TOL = 1;      // mm – menšie presahy sú zaokrúhlenie
const vzdialenostOdHrany = (B, p) => Math.min(...B.map((a, i) => { const b = B[(i + 1) % B.length], e = odcitaj(b, a), L2 = e[0] * e[0] + e[1] * e[1] || 1, t = Math.max(0, Math.min(1, ((p[0] - a[0]) * e[0] + (p[1] - a[1]) * e[1]) / L2)); return Math.hypot(p[0] - a[0] - e[0] * t, p[1] - a[1] - e[1] * t); }));
const hlboko = (B, p) => vObryse(B, p) && vzdialenostOdHrany(B, p) > TOL;
// hrany p1p2 a q1q2 sa pretínajú vo vnútri oboch (nie dotyk ani súbežnosť)
function krizuju(p1, p2, q1, q2) {
  const u = odcitaj(p2, p1), v = odcitaj(q2, q1), Lu = dlzka(u), Lv = dlzka(v); if (Lu < TOL || Lv < TOL) return false;
  const d1 = vektorovy(v, odcitaj(p1, q1)) / Lv, d2 = vektorovy(v, odcitaj(p2, q1)) / Lv, d3 = vektorovy(u, odcitaj(q1, p1)) / Lu, d4 = vektorovy(u, odcitaj(q2, p1)) / Lu;
  return ((d1 > TOL && d2 < -TOL) || (d1 < -TOL && d2 > TOL)) && ((d3 > TOL && d4 < -TOL) || (d3 < -TOL && d4 > TOL));
}
const stred = B => [B.reduce((s, p) => s + p[0], 0) / B.length, B.reduce((s, p) => s + p[1], 0) / B.length], sHranami = B => B.flatMap((p, i) => { const q = B[(i + 1) % B.length]; return [p, [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]]; });      // rohy a stredy hrán: dva rovnako vysoké kusy v jednej čiare majú rohy jeden na hrane druhého, dovnútra siaha len stred čela
export function prekryvajuSa(A, B) {      // pôdorysy (mm) idú cez seba, nielen sa dotýkajú
  if (sHranami(A).some(p => hlboko(B, p)) || sHranami(B).some(p => hlboko(A, p)) || hlboko(B, stred(A)) || hlboko(A, stred(B))) return true;
  return A.some((a, i) => B.some((b, j) => krizuju(a, A[(i + 1) % A.length], b, B[(j + 1) % B.length])));
}
