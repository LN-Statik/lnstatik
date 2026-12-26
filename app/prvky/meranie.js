// Meranie (23. 12.): klikaj body, pri kurzore je dĺžka úseku, rozdiel X / Y (v priestore aj výška) a uhol; od tretieho bodu aj súčet a plocha. Nič sa nezapisuje do modelu; Esc začne znova.
// Vlastník: tento súbor; zvonka popisMerania(body, vPriestore, naPapieri) → text (na papieri reportu mm papiera na desatiny a plocha v cm²), MERANIE (nástroj plochy).
const d3 = (A, B) => Math.hypot(B[0] - A[0], B[1] - A[1], (B[2] || 0) - (A[2] || 0));
const plocha = B => Math.abs(B.reduce((s, p, i) => { const q = B[(i + 1) % B.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0) / 2);
export function popisMerania(B, vPriestore, naPapieri = false) {
  const n = v => (naPapieri ? Math.round(v * 10) / 10 : Math.round(v)).toLocaleString('sk-SK'), mm = v => n(v) + ' mm', A = B[B.length - 2], K = B[B.length - 1], dx = Math.abs(K[0] - A[0]), dy = Math.abs(K[1] - A[1]), dz = Math.abs((K[2] || 0) - (A[2] || 0)), u = Math.atan2(dy, dx) * 180 / Math.PI;
  const vodorovne = dx >= 0.5 || dy >= 0.5, usek = [mm(d3(A, K)), vodorovne ? 'X ' + n(dx) : null, vodorovne ? 'Y ' + n(dy) : null, vPriestore && dz >= 1 ? 'výška ' + n(dz) : null, vodorovne ? u.toFixed(1).replace('.', ',') + '°' : null];
  if (B.length > 2) usek.push('spolu ' + mm(B.slice(1).reduce((s, q, i) => s + d3(B[i], q), 0)), 'plocha ' + (naPapieri ? n(plocha(B) / 100) + ' cm²' : (plocha(B) / 1e6).toFixed(2).replace('.', ',') + ' m²')); if (naPapieri) usek.push('na papieri');
  return usek.filter(Boolean).join(' · ');
}
export const MERANIE = {nastroje: {meranie: {priestor: true, bezCiary: true, navrh(c, body, K) { if (!body.length) return null; const B = [...body, K]; return {ciary: B.slice(1).map((q, i) => [B[i], q]), popis: popisMerania(B, c.pohlad === '3d')}; }}}};
