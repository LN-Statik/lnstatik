// Povrch materiálov v 3D počítaný priamo v grafickej karte – skrz celé teleso, preto kresba na hranách pokračuje a nikde sa neopakuje (23. 12. používateľ: „tie textúry si ešte raz prejdi… daj tomu fakt slušný výzor“):
//   drevo – letokruhy okolo drene (na bokoch vlákna, na čele oblúky), hrče a iný odtieň každej dosky · betón – jemné mraky a drobné póry · OSB – prekryté triesky · izolácia – drobné guľôčky peny · oceľ – žiarový zinok: kryštáliky, každý sa leskne trochu inak, a jemné stopy po valcovaní (24. 12. používateľ: „pre oceľ daj lepšiu štruktúru“). Zblízka je kresba ostrá, zďaleka splynie do farby (nič nemihoce).
//   Číslo dosky ide do karty bez prepočtu medzi bodmi (flat) – náhodné čísla z neho by inak na doske robili fľaky.
//   Doska pozná svoje osi z údaja drevo na každom bode: [po dĺžke, cez hrúbku, cez výšku (m), číslo dosky 0–1] – dáva ho doska.js a murivo3d.js. Teleso bez neho má len rovnú farbu.
// Vlastník: tento súbor; zvonka oziv(materiál, 'drevo' | 'beton' | 'osb' | 'pena' | 'ocel' | null) – pridá povrch aj tiene (tiene.js), cislo(dosky) → 0–1 z jej polohy.
import {TIENE} from './tiene.js';

const SUM = `float h11(float n) { return fract(sin(n * 127.1) * 43758.5453); } float h31(vec3 p) { p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float sum(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(mix(h31(i), h31(i + vec3(1, 0, 0)), f.x), mix(h31(i + vec3(0, 1, 0)), h31(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(h31(i + vec3(0, 0, 1)), h31(i + vec3(1, 0, 1)), f.x), mix(h31(i + vec3(0, 1, 1)), h31(i + vec3(1, 1, 1)), f.x), f.y), f.z); }`;
const POVRCH = {
  drevo: {bod: 'attribute vec4 drevo; varying vec3 vDrevo; flat varying float vDoska;', bodTelo: 'vDrevo = drevo.xyz; vDoska = drevo.w;', plocha: `varying vec3 vDrevo; flat varying float vDoska; ${SUM}
vec3 povrch(vec3 c) { float s = vDoska; if (s <= 0.0 || s >= 1.0) return c; vec3 p = vDrevo; float px = max(length(dFdx(p)), length(dFdy(p)));
  vec2 q = p.yz - vec2((h11(s * 7.3) - 0.5) * 0.14, (h11(s * 3.1) - 0.5) * 0.06 + (h11(s * 9.7) > 0.5 ? 0.075 : -0.075));
  q += (vec2(sum(vec3(p.x * 0.7, s * 91.0, 3.0)), sum(vec3(p.x * 0.7, s * 53.0, 7.0))) - 0.5) * 0.055 + (vec2(sum(vec3(p.x * 2.6, p.yz * 8.0 + s * 17.0)), sum(vec3(p.x * 2.6 + 19.0, p.yz * 8.0 + s * 17.0))) - 0.5) * 0.010;
  float r = length(q), hrca = 0.0, okolo = 0.0;
  for (int i = 0; i < 2; i++) { float k = floor(p.x / 0.62 + float(i) - 0.5), a = h11(k * 3.7 + s * 71.0); if (a < 0.42) continue; float x0 = (k + 0.5 + (h11(k * 5.1 + s * 13.0) - 0.5) * 0.7) * 0.62, f = h11(k * 1.9 + s * 29.0) * 6.283; vec2 e = vec2(cos(f), sin(f)); float po = dot(q, e); if (po < 0.0) continue; float d = length(vec2((p.x - x0) * 0.8, q.x * e.y - q.y * e.x)), v = 0.005 + 0.085 * r * a; hrca = max(hrca, 1.0 - smoothstep(v * 0.75, v * 1.15, d)); okolo = max(okolo, exp(-d * d / (v * v * 5.0))); }
  float sirka = mix(0.0032, 0.0058, h11(s * 5.9)), t = r / sirka + okolo * 2.2 + sum(vec3(r * 70.0, s * 11.0, 0.0)) * 1.3, f = fract(t), leto = smoothstep(0.12, 0.90, f) * (1.0 - smoothstep(0.92, 1.0, f)); leto = mix(leto, 0.40, smoothstep(0.22, 0.75, px / sirka));
  float vlakno = mix(sum(vec3(p.x * 9.0, p.yz * 700.0)), 0.5, smoothstep(0.0002, 0.0009, px)), mrak = sum(vec3(p.x * 1.4, p.yz * 14.0 + s * 37.0)), ton = 1.0 + (h11(s * 17.7) - 0.5) * 0.20;
  c *= ton * vec3(1.0, 1.0 + (h11(s * 23.1) - 0.5) * 0.05, 1.0 + (h11(s * 31.9) - 0.5) * 0.12); c *= mix(vec3(1.07, 1.06, 1.04), vec3(0.74, 0.62, 0.47), leto * (0.62 + 0.25 * mrak)); c *= 0.95 + 0.10 * vlakno; c *= 0.95 + 0.10 * mrak;
  return mix(c, c * vec3(0.46, 0.33, 0.24), hrca * 0.85); }`},
  beton: {plocha: `${SUM}
vec3 povrch(vec3 c) { vec3 p = vSvet; float px = max(length(dFdx(p)), length(dFdy(p))), a = sum(p * 0.9) * 0.55 + sum(p * 2.7 + 11.0) * 0.30 + sum(p * 8.0 + 5.0) * 0.15, b = mix(sum(p * 60.0), 0.5, smoothstep(0.006, 0.02, px)) * 0.6 + mix(sum(p * 240.0), 0.5, smoothstep(0.0015, 0.005, px)) * 0.4; c *= 0.82 + 0.36 * a; c *= 0.945 + 0.11 * b;
  if (px < 0.004) { vec3 k = floor(p / 0.026), o = vec3(h31(k + 3.0), h31(k + 17.0), h31(k + 41.0)) - 0.5; float v = h31(k + 71.0), d = length((fract(p / 0.026) - 0.5 - o * 0.6) * 0.026), g = (v - 0.72) * 0.0085; if (g > 0.0) c *= 1.0 - 0.55 * (1.0 - smoothstep(g * 0.6, g, d)) * (1.0 - smoothstep(0.0015, 0.004, px)); }
  return c; }`},
  pena: {plocha: `${SUM}
vec3 povrch(vec3 c) { vec3 p = vSvet / 0.006; float px = max(length(dFdx(p)), length(dFdy(p))), d = 2.0; c *= 0.96 + 0.08 * sum(vSvet * 5.0); if (px > 0.8) return c;
  for (int x = -1; x < 2; x++) for (int y = -1; y < 2; y++) for (int z = -1; z < 2; z++) { vec3 k = floor(p) + vec3(x, y, z), o = vec3(h31(k + 3.0), h31(k + 17.0), h31(k + 41.0)); d = min(d, length(p - k - o)); }
  return c * mix(mix(1.05, 0.80, smoothstep(0.25, 0.85, d)), 0.98, smoothstep(0.35, 0.8, px)); }`},
  ocel: {plocha: `${SUM}
vec3 kvet = vec3(0.5); float ostre = 0.0;
vec3 povrch(vec3 c) { vec3 p = vSvet / 0.020 + (vec3(sum(vSvet * 90.0), sum(vSvet * 90.0 + 31.0), sum(vSvet * 90.0 + 67.0)) - 0.5) * 0.5; float px = max(length(dFdx(vSvet)), length(dFdy(vSvet))), a = 9.0, b = 9.0; vec3 id = vec3(0.0), stred = vec3(0.0);
  for (int x = -1; x < 2; x++) for (int y = -1; y < 2; y++) for (int z = -1; z < 2; z++) { vec3 k = floor(p) + vec3(x, y, z), s = k + vec3(h31(k + 3.0), h31(k + 17.0), h31(k + 41.0)); float d = length(p - s); if (d < a) { b = a; a = d; id = k; stred = s; } else b = min(b, d); }
  ostre = 1.0 - smoothstep(0.003, 0.010, px); kvet = mix(vec3(0.5), vec3(h31(id + 7.0), h31(id + 23.0), h31(id + 59.0)), ostre); vec3 smer = normalize(kvet - 0.4999); float lupen = sin(dot(p - stred, smer) * 46.0) * (1.0 - smoothstep(0.0006, 0.0022, px)), hranica = (1.0 - smoothstep(0.02, 0.09, b - a)) * ostre;
  return c * (0.92 + 0.16 * kvet.x + 0.030 * lupen + 0.05 * hranica) * (0.95 + 0.10 * sum(vSvet * 2.3)) * (0.985 + 0.03 * sum(vSvet * 400.0)); }`,
    drsnost: 'roughnessFactor = clamp(roughnessFactor + (kvet.y - 0.5) * 0.24, 0.12, 1.0);', normala: 'normal = normalize(normal + (kvet - 0.5) * 0.09 * ostre);'},
  osb: {plocha: `${SUM}
vec3 povrch(vec3 c) { vec3 n = normalize(cross(dFdx(vSvet), dFdy(vSvet))); vec2 q = abs(n.z) > 0.7 ? vSvet.xy : vec2(dot(vSvet.xy, normalize(vec2(-n.y, n.x) + 1e-5)), vSvet.z); float px = max(length(dFdx(q)), length(dFdy(q))), m = 0.5, naj = 0.0;
  for (int i = 0; i < 4; i++) { float u = float(i) * 0.83 + 0.2, z = float(i) * 7.7; vec2 w = mat2(cos(u), -sin(u), sin(u), cos(u)) * q / vec2(0.115, 0.017 + 0.004 * float(i)); w.x += h11(floor(w.y) + z) * 3.0; vec2 k = floor(w), f = abs(fract(w) - 0.5); float v = h31(vec3(k, z)); if (v > naj && f.x < 0.47 && f.y < 0.44) { naj = v; m = h31(vec3(k, z + 3.0)); } }
  m = mix(m, 0.5, smoothstep(0.012, 0.05, px)); return c * mix(vec3(0.70, 0.63, 0.53), vec3(1.20, 1.16, 1.08), m) * (0.96 + 0.08 * sum(vec3(q * 180.0, 1.0))); }`},
};
export function oziv(m, druh) {
  const {bod = '', bodTelo = '', plocha = '', drsnost = '', normala = ''} = POVRCH[druh] || {};
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, TIENE.uniformy); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vSvet; ' + bod).replace('#include <project_vertex>', '#include <project_vertex>\n#ifdef USE_INSTANCING\nvSvet = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;\n#else\nvSvet = (modelMatrix * vec4(transformed, 1.0)).xyz;\n#endif\n' + bodTelo);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vSvet; ' + TIENE.hlava + '\n' + plocha).replace('#include <map_fragment>', '#include <map_fragment>\n' + (druh ? 'diffuseColor.rgb = povrch(diffuseColor.rgb);' : '')).replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n' + drsnost).replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n' + normala).replace('#include <aomap_fragment>', '#include <aomap_fragment>\n' + TIENE.svetlo);
  };
  m.customProgramCacheKey = () => 'povrch ' + druh; m.needsUpdate = true;
}
// číslo dosky z jej polohy: tá istá doska má vždy tú istú kresbu, susedné rôznu
export function cislo(x, y, z) { const v = Math.sin(x * 12.9898 + y * 78.233 + z * 37.719) * 43758.5453; return 0.02 + 0.96 * (v - Math.floor(v)); }
