// Spoločný obrys telies, ktoré sa dotýkajú (steny v rohu L, T, v priamke): v styku nesmie byť plocha ani čiara navyše
// (21. 12. používateľ: „spojenie rohov… zbytočná časť šrafy a v pôdoryse čiara, čo by tam nemala byť“).
//   hrany telesa sa rozdelia v miestach styku s inými telesami; časť hrany, za ktorou (o 1 mm von) je iné teleso, je vnútorná → nekreslí sa
//   zvislá hrana v rohu pôdorysu sa kreslí, len ak je tam skutočný roh spoločného obrysu (nie rovný líc)
// Vlastník: tento súbor; zvonka obrys(telesa) → pre každé teleso {hrany: [[P, Q]…] (vonkajšie časti hrán), rohy: [bod…] (zvislé hrany)}, vTelese(B, bod, tolerancia) → je bod v mnohouholníku alebo na jeho hrane?
// Telesá = mnohouholníky (mm) proti alebo v smere hodín (aj nevypuklé).
import {odcitaj, jednotkovy, kolmy, plus, plocha, vektorovy} from './rovina.js';

const EPS = 1e-6;
// bod vnútri mnohouholníka (aj nevypuklého – koniec steny v uzle) alebo na jeho hrane s toleranciou tol mm
export function vTelese(B, p, tol = 0.01) {
  let dnu = false;
  for (let i = 0, j = B.length - 1; i < B.length; j = i++) {
    const a = B[i], b = B[j], e = odcitaj(b, a), L = Math.hypot(e[0], e[1]) || 1, t = Math.max(0, Math.min(1, ((p[0] - a[0]) * e[0] + (p[1] - a[1]) * e[1]) / (L * L)));
    if (Math.hypot(p[0] - a[0] - e[0] * t, p[1] - a[1] - e[1] * t) <= tol) return true;
    if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < a[0] + (p[1] - a[1]) * e[0] / e[1]) dnu = !dnu;
  }
  return dnu;
}
// parametre t ∈ (0, 1), kde úsečka P→Q pretína hrany (alebo sa dotýka vrcholov) iného telesa
function rezy(P, Q, B) {
  const d = odcitaj(Q, P), out = [];
  for (let i = 0; i < B.length; i++) {
    const a = B[i], b = B[(i + 1) % B.length], e = odcitaj(b, a), den = vektorovy(d, e);
    if (Math.abs(den) > EPS) { const t = vektorovy(odcitaj(a, P), e) / den, s = vektorovy(odcitaj(a, P), d) / den; if (s > -EPS && s < 1 + EPS) out.push(t); }
    else for (const v of [a, b]) { const L2 = d[0] * d[0] + d[1] * d[1]; if (Math.abs(vektorovy(d, odcitaj(v, P))) < 0.01 * Math.sqrt(L2)) out.push(((v[0] - P[0]) * d[0] + (v[1] - P[1]) * d[1]) / L2); }      // zhodná priamka – konce druhej hrany
  }
  return out.filter(t => t > EPS && t < 1 - EPS);
}

export function obrys(telesa) {
  const O = telesa.map(B => { const X = B.map(p => p[0]), Y = B.map(p => p[1]); return [Math.min(...X) - 2, Math.max(...X) + 2, Math.min(...Y) - 2, Math.max(...Y) + 2]; }), blizko = (a, b) => a[0] < b[1] && b[0] < a[1] && a[2] < b[3] && b[2] < a[3];
  return telesa.map((B, j) => {
    const vedla = telesa.map((_, k) => k).filter(k => k !== j && blizko(O[j], O[k])), ine = vedla.map(k => telesa[k]), tu = [B, ...ine], zn = plocha(B) > 0 ? 1 : -1, hrany = [];
    for (let i = 0; i < B.length; i++) {
      const P = B[i], Q = B[(i + 1) % B.length], von = kolmy(jednotkovy(odcitaj(Q, P))).map(x => -x * zn);      // normála von z telesa
      const T = [0, 1, ...ine.flatMap(o => rezy(P, Q, o))].sort((a, b) => a - b);
      let posledna = null;      // zlučujú sa len susedné časti tej istej hrany
      for (let k = 0; k < T.length - 1; k++) {
        if (T[k + 1] - T[k] < EPS) continue;
        const M = plus(P, odcitaj(Q, P), (T[k] + T[k + 1]) / 2);
        if (ine.some(o => vTelese(o, plus(M, von, 1)))) { posledna = null; continue; }
        const A = plus(P, odcitaj(Q, P), T[k]), Bk = plus(P, odcitaj(Q, P), T[k + 1]);
        if (posledna) posledna[1] = Bk; else hrany.push(posledna = [A, Bk]);
      }
    }
    // zvislé hrany: vrcholy telesa, kde je roh spoločného obrysu (okolie bodu nie je rovne rozdelené na plné a prázdne)
    const rohy = B.filter(V => !vedla.some(k => k < j && telesa[k].some(W => Math.hypot(W[0] - V[0], W[1] - V[1]) < 0.5)) && (() => {      // spoločný vrchol (pokos) kreslí len prvé teleso – nie dvakrát cez seba
      const N = 16, plne = Array.from({length: N}, (_, i) => { const u = (i + 0.5) * 2 * Math.PI / N, p = [V[0] + Math.cos(u) * 2, V[1] + Math.sin(u) * 2]; return tu.some(o => vTelese(o, p)); });
      const pocet = plne.filter(Boolean).length, prechody = plne.filter((f, i) => f !== plne[(i + 1) % N]).length;
      return pocet > 0 && pocet < N && !(prechody === 2 && pocet === N / 2);
    })());
    return {hrany, rohy};
  });
}
