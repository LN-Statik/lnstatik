// Osi reziva v reze: každá sa končí v svojom dreve, nikdy neprečnieva do susedného (22. 12. používateľ).
// Vlastník: tento súbor; zvonka osiDreva(x, lenPruty) → [[A, B]…] (mm).
const kriz = (a, b) => a[0] * b[1] - a[1] * b[0], bod = (A, B, t) => [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t];
const dnu = (P, B) => { let d = false; for (let i = 0, j = B.length - 1; i < B.length; j = i++) if ((B[i][1] > P[1]) !== (B[j][1] > P[1]) && P[0] < (B[j][0] - B[i][0]) * (P[1] - B[i][1]) / (B[j][1] - B[i][1]) + B[i][0]) d = !d; return d; };
// časť úsečky vnútri obrysu [od, do] (0…1; najdlhšia súvislá) alebo null
function vnutri(A, B, O) {
  const r = [B[0] - A[0], B[1] - A[1]], T = [0, 1]; O.forEach((P, i) => { const Q = O[(i + 1) % O.length], s = [Q[0] - P[0], Q[1] - P[1]], d = kriz(r, s); if (Math.abs(d) < 1e-9) return; const w = [P[0] - A[0], P[1] - A[1]], t = kriz(w, s) / d, k = kriz(w, r) / d; if (t > 0 && t < 1 && k >= -1e-9 && k <= 1 + 1e-9) T.push(t); });
  T.sort((a, b) => a - b); let naj = null, od = null; for (let i = 1; i < T.length; i++) { if (T[i] - T[i - 1] < 1e-9) continue; if (dnu(bod(A, B, (T[i] + T[i - 1]) / 2), O)) { if (od == null) od = T[i - 1]; if (!naj || T[i] - od > naj[1] - naj[0]) naj = [od, T[i]]; } else od = null; }
  return naj;
}
export function osiDreva(x, lenPruty = false) {
  const orez = (A, B, D) => { let naj = null; for (const d of D) { const v = vnutri(A, B, d.B); if (v && (!naj || v[1] - v[0] > naj[1] - naj[0])) naj = v; } return naj && [bod(A, B, naj[0]), bod(A, B, naj[1])]; }, pevne = x.dreva.filter(d => d.i == null);
  return [...(lenPruty ? [] : x.tvar.osi || []).map(([A, B]) => orez(A, B, pevne)), ...x.dreva.filter((d, i) => d.os && x.dreva.findIndex(q => q.i === d.i && q.os) === i).map(d => orez(...d.os, [d]))].filter(Boolean);
}
