// Pätka zdvihnutého dolného pásu (23. 12. používateľ: „na ten špic koncový pozor… ak je tam iba kúsok reziva, to nie je dobre“): krátky vodorovný koniec nad stenou nie je samostatný kus. Šikmý pás ide v jednom kuse až po koniec väzníka a na podpere má vodorovný zárez, na ktorom leží.
//   Zlúči sa, keď po zreze ostane na konci aspoň polovica výšky pásu (zárez pri podpere nie hlbší ako polovica prierezu – STN EN 1995-1-1, 6.5.2; OVERIŤ medzu v národnej prílohe), alebo keď je vodorovný koniec kratší ako jeden krok reziva (500 – kratší kus sa z dosky nereže, delenie.js).
//   Dlhý vodorovný koniec (rovný podhľad presahu) ostáva vlastným kusom.
// Vlastník: tento súbor (čistá geometria); zvonka patka(G (spodná hrana pásu), dV (výšky kusov)) → {Gk (spodné hrany dosiek bez zárezu), dVk, zluc: [vľavo, vpravo]}, nadZarezom(Gh, G) → horná hrana pásu, ktorá nikde nejde pod podperu.
const KRATKY = 500, TOL = 1;

function zlucit(A, B, C, v) {      // A = koniec pásu, B = zlom nad stenou, C = ďalší bod
  if (Math.abs(A[1] - B[1]) > TOL) return false; const L = Math.abs(B[0] - A[0]), k = (C[1] - B[1]) / Math.abs(C[0] - B[0]); return k > 1e-3 && (v * Math.hypot(1, k) - L * k >= v / 2 || L < KRATKY);
}
const predlz = (A, B, C) => [A[0], B[1] + (C[1] - B[1]) * (A[0] - B[0]) / (C[0] - B[0])];
export function patka(G, dV) {
  const n = G.length - 1, zluc = [n > 1 && zlucit(G[0], G[1], G[2], dV[1]), n > 1 && zlucit(G[n], G[n - 1], G[n - 2], dV[n - 2])]; if (!zluc[0] && !zluc[1]) return {Gk: G, dVk: dV, zluc};
  const Gk = G.slice(), dVk = dV.slice(); if (zluc[1]) { Gk.splice(n - 1, 2, predlz(G[n], G[n - 1], G[n - 2])); dVk.pop(); } if (zluc[0]) { Gk.splice(0, 2, predlz(G[0], G[1], G[2])); dVk.shift(); } return {Gk, dVk, zluc};
}
export function nadZarezom(Gh, G) {
  const V = Gh.slice(), orez = (i, j, z) => { const [A, B] = [V[i], V[j]]; if (!(A[1] < z - 1e-6) || B[1] <= z) return; const s = A[0] + (B[0] - A[0]) * (z - A[1]) / (B[1] - A[1]); V[i] = [A[0], z]; V.splice(i ? i : 1, 0, [s, z]); };
  orez(0, 1, G[0][1]); orez(V.length - 1, V.length - 2, G[G.length - 1][1]); return V;
}
