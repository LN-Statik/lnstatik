/* vektory 3D (mm) – malé spoločné pomôcky */
// ------------------------------------------------------------------ vektory
export const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
export const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], norm = v => { const l = Math.hypot(...v) || 1; return v.map(x => x / l); };
export const rotAx = (v, k, ang) => { const c = Math.cos(ang), s = Math.sin(ang), kv = cross(k, v), kd = dot(k, v); return [0, 1, 2].map(i => v[i] * c + kv[i] * s + k[i] * kd * (1 - c)); };

