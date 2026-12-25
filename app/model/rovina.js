// Rovinná geometria (mm) – body [x, y]. Len čisté výpočty, bez kreslenia.
export const odcitaj = (a, b) => [a[0] - b[0], a[1] - b[1]];
export const dlzka = v => Math.hypot(v[0], v[1]);
export const jednotkovy = v => { const l = dlzka(v) || 1; return [v[0] / l, v[1] / l]; };
export const kolmy = v => [-v[1], v[0]];      // otočený o +90°
export const plus = (a, v, k = 1) => [a[0] + v[0] * k, a[1] + v[1] * k];
export const skalar = (a, b) => a[0] * b[0] + a[1] * b[1];
export const vektorovy = (a, b) => a[0] * b[1] - a[1] * b[0];
export const rovnake = (a, b, tol = 1) => Math.abs(a[0] - b[0]) <= tol && Math.abs(a[1] - b[1]) <= tol;
// priesečník priamok P + s·u a Q + t·v (null pri rovnobežných)
export function priesecnik(P, u, Q, v) { const d = vektorovy(u, v); if (Math.abs(d) < 1e-9) return null; const s = vektorovy(odcitaj(Q, P), v) / d; return plus(P, u, s); }
// najbližšie miesto úsečky P–Q k bodu q → [poloha 0…1, vzdialenosť]
export const naUsecke = (P, Q, q) => { const e = odcitaj(Q, P), g = odcitaj(q, P), t = Math.max(0, Math.min(1, skalar(g, e) / (skalar(e, e) || 1))); return [t, Math.hypot(g[0] - e[0] * t, g[1] - e[1] * t)]; };
// plocha so znamienkom (+ = proti smeru hodín)
export const plocha = B => B.reduce((s, p, i) => s + vektorovy(p, B[(i + 1) % B.length]), 0) / 2;
// bod vnútri mnohouholníka (aj nevypuklého)
export function vObryse(B, p) { let dnu = false; for (let i = 0, j = B.length - 1; i < B.length; j = i++) { const a = B[i], b = B[j]; if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < a[0] + (p[1] - a[1]) * (b[0] - a[0]) / (b[1] - a[1])) dnu = !dnu; } return dnu; }
// vypuklý mnohouholník (bez troch bodov na priamke)
export function vypukly(B) { if (B.length < 3) return false; let zn = 0; for (let i = 0; i < B.length; i++) { const a = B[i], b = B[(i + 1) % B.length], c = B[(i + 2) % B.length], k = vektorovy(odcitaj(b, a), odcitaj(c, b)); if (Math.abs(k) < 1e-6) return false; const s = Math.sign(k); if (zn && s !== zn) return false; zn = s; } return true; }
// orezanie mnohouholníka polrovinou f(p) = a·x + b·y + c ≤ 0 (Sutherland–Hodgman)
export function orez(B, a, b, c) {
  const f = p => a * p[0] + b * p[1] + c, out = [];
  for (let i = 0; i < B.length; i++) { const P = B[i], Q = B[(i + 1) % B.length], fp = f(P), fq = f(Q);
    if (fp <= 1e-9) out.push(P); if ((fp < -1e-9 && fq > 1e-9) || (fp > 1e-9 && fq < -1e-9)) { const t = fp / (fp - fq); out.push([P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t]); } }
  return out;
}
// spoločná časť mnohouholníka A a vypuklého B
export function prienik(A, B) { const zn = plocha(B) > 0 ? 1 : -1; let C = A; for (let i = 0; i < B.length && C.length > 2; i++) { const P = B[i], Q = B[(i + 1) % B.length], a = (Q[1] - P[1]) * zn, b = (P[0] - Q[0]) * zn; C = orez(C, a, b, -(a * P[0] + b * P[1])); } return C.length > 2 ? C : []; }
// časť vypuklého pôdorysu B mimo vypuklého P → kusy vedľa seba (bez prekrytia)
export function mimo(B, P) { const zn = plocha(P) > 0 ? 1 : -1, out = []; let R = B; for (let i = 0; i < P.length && R.length > 2; i++) { const a = P[i], b = P[(i + 1) % P.length], n = [(b[1] - a[1]) * zn, (a[0] - b[0]) * zn], c = skalar(n, a), von = orez(R, -n[0], -n[1], c); if (von.length > 2 && Math.abs(plocha(von)) > 1) out.push(von); R = orez(R, n[0], n[1], -c); } return out; }
// vypuklý obal bodov proti smeru hodín; vrcholy, ktoré ležia na spojnici susedov (do ROVNO mm), sa vynechajú. Body sa najprv zarovnajú na tisícinu mm – dva skoro rovnaké by obal pripravili o roh
const ROVNO = 0.2, tisicina = v => Math.round(v * 1000) / 1000;
export function vypuklyObal(B) {
  const P = [...new Map(B.map(q => [tisicina(q[0]), tisicina(q[1])]).map(q => [q.join(), q])).values()].sort((a, b) => a[0] - b[0] || a[1] - b[1]), pol = L => { const o = []; for (const p of L) { while (o.length > 1 && vektorovy(odcitaj(o[o.length - 1], o[o.length - 2]), odcitaj(p, o[o.length - 2])) <= 1e-6) o.pop(); o.push(p); } return o.slice(0, -1); };
  const V = [...pol(P), ...pol([...P].reverse())]; for (let i = 0; i < V.length && V.length > 3;) { const a = V[(i + V.length - 1) % V.length], b = V[(i + 1) % V.length]; if (naUsecke(a, b, V[i])[1] < ROVNO) V.splice(i, 1); else i++; } return V;
}
// smer priamky v ° v rozsahu 0–180; zaokrúhlený, aby sa opakovaným otáčaním ani uložením nemenil
export const poluhol = u => Math.round((((u % 180) + 180) % 180) * 1e6) / 1e6 % 180;
// uhol smeru (°), ktorý mal pred premenou f(bod) → bod uhol u; meria sa na dlhej úsečke, lebo premena body zaokrúhľuje
export function uholPo(u, f) { const a = u * Math.PI / 180, e = odcitaj(f([Math.cos(a) * 1e6, Math.sin(a) * 1e6]), f([0, 0])); return Math.round(Math.atan2(e[1], e[0]) * 180e6 / Math.PI) / 1e6; }
