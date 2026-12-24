// Mäkké tiene v 3D (23. 12. používateľ: „daj tomu fakt slušný výzor… keď to šéf uvidí, tak nech mu to vyrazí dych“): koľko oblohy z daného miesta vidno a či naň svieti slnko – kúty, vnútro krovu a škáry sú tmavšie, vonkajšie hrany svetlé.
//   Počíta sa z modelu, nie z obrazu: po zmene tvarov sa model raz nakreslí z 28 strán oblohy a zo strany slnka (len hĺbka, do dvoch textúr), pri otáčaní sa z nich už len číta. Preto nič nebliká, nečaká a pri stojacom obraze sa nerobí nič.
//   Tmavnú len kúty a miesta, kde sa kusy dotýkajú: čo je ďalej ako asi meter, oblohu nezakrýva, a tieň slnka je slabý a rozmazaný (24. 12. používateľ: „čo sú tie fľaky? ak je to tieň, tak to sprav trošku menej vrhajúce“ – každá strana oblohy predtým nechávala na doske vlastný pásik).
//   Tieň dávajú len plné telesá (priesvitná stena, strecha a sklo nie). Počítajú sa až s bohatým vzhľadom (textury.js); počítač bez grafickej karty ostane pri jednoduchom.
//   Po prvom výpočte sa raz zmeria, ako dlho trvá jeden obraz; keď je karta slabá (nad 45 ms), vráti sa jednoduchý vzhľad, aby sa model otáčal plynule.
// Vlastník: tento súbor; zvonka TIENE (uniformy a kód pre povrchy.js), tiene(renderer, naPomalu()) → {moze (karta to zvládne), zapni(), obnov(skupina, nakresli()) → true (počítalo sa), zrus()}.
import * as THREE from '../vendor/three.module.min.js';

const N = 28, STLPCOV = 7, RIADKOV = 4, DLAZDICA = 768, SLNKO = 2048, DOSAH = [0.2, 1.1], ROZMAZANIE = 3.2, OKRAJ = 3, NAJVIAC_MS = 45;      // strany oblohy, ich rozloženie v textúre, body jednej strany, body slnka; OKRAJ = body pri kraji dlaždice; DOSAH = m: bližšie telesá tienia naplno, za druhým číslom už nie; ROZMAZANIE = bodov medzi vzorkami slnka
export const SMER_SLNKA = new THREE.Vector3(-0.28, -0.85, 0.6).normalize();
// strany rovnomerne po celej guli (Fibonacciho špirála); zospodu prichádza svetlo od zeme
const STRANY = Array.from({length: N}, (_, i) => { const z = 1 - (2 * i + 1) / N, r = Math.sqrt(1 - z * z), f = i * Math.PI * (3 - Math.sqrt(5)); return new THREE.Vector3(r * Math.cos(f), r * Math.sin(f), z); });
const v4 = n => Array.from({length: n}, () => new THREE.Vector4());
const U = {uTiene: {value: 0}, tObloha: {value: null}, tSlnko: {value: null}, oS: {value: STRANY}, oU: {value: v4(N)}, oV: {value: v4(N)}, oW: {value: v4(N)}, sR: {value: v4(3)}, sS: {value: SMER_SLNKA}};
export const TIENE = {uniformy: U,
  hlava: `uniform float uTiene; uniform highp sampler2D tObloha; uniform highp sampler2DShadow tSlnko; uniform vec3 oS[${N}]; uniform vec4 oU[${N}], oV[${N}], oW[${N}], sR[3]; uniform vec3 sS;
float obloha(vec3 p, vec3 n) { float a = 0.0, b = 0.0; vec4 q = vec4(p, 1.0);
  for (int i = 0; i < ${N}; i++) { float w = dot(n, oS[i]); if (w <= 0.03) continue; vec2 t = (vec2(dot(q, oU[i]), dot(q, oV[i])) + vec2(float(i % ${STLPCOV}), float(i / ${STLPCOV}))) / vec2(${STLPCOV}.0, ${RIADKOV}.0); float d = (dot(q, oW[i]) - textureLod(tObloha, t, 0.0).r) / length(oW[i].xyz); a += w * (d <= 0.0 ? 1.0 : smoothstep(${DOSAH[0]}, ${DOSAH[1]}, d)); b += w; }
  return a / max(b, 0.001); }
float slnko(vec3 p) { vec4 q = vec4(p, 1.0); vec3 t = vec3(dot(q, sR[0]), dot(q, sR[1]), dot(q, sR[2])); float a = 0.0; for (int i = 0; i < 4; i++) for (int j = 0; j < 4; j++) a += textureLod(tSlnko, t + vec3((vec2(float(i), float(j)) - 1.5) * ${(ROZMAZANIE / SLNKO).toFixed(7)}, 0.0), 0.0); return a / 16.0; }`,
  // miesto o kúsok pred plochou, aby si netienila sama; tieň slnka nikdy nie je čierny – model má ostať čitateľný
  svetlo: `if (uTiene > 0.0) { vec3 nS = inverseTransformDirection(nonPerturbedNormal, viewMatrix), pS = vSvet + nS * 0.016; float ob = pow(obloha(pS, nS), 0.85), sl = mix(1.0, dot(nS, sS) > 0.0 ? slnko(pS) : 1.0, 0.34); ob = mix(1.0, mix(0.30, 1.08, ob), uTiene); sl = mix(1.0, sl, uTiene);
  reflectedLight.indirectDiffuse *= ob; reflectedLight.indirectSpecular *= ob; reflectedLight.directDiffuse *= sl; reflectedLight.directSpecular *= sl; }`};

const slaba = r => { const g = r.getContext(), e = g.getExtension('WEBGL_debug_renderer_info'); return r.capabilities.maxTextureSize < STLPCOV * DLAZDICA || /swiftshader|llvmpipe|software|basic render/i.test(e ? g.getParameter(e.UNMASKED_RENDERER_WEBGL) : ''); };

const cisto = {smer: new THREE.Vector4(), u: new THREE.Vector4(), v: new THREE.Vector4(), w: new THREE.Vector4()};
// pohľad zo strany D na kváder modelu: tri riadky, ktoré z bodu (m) spravia miesto v dlaždici (0–1) a hĺbku (0 = najbližšie k svetlu)
function pohladStrany(D, obal, bodov, [u, v, w]) {
  const X = Math.abs(D.z) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 0, 1), Y = new THREE.Vector3().crossVectors(D, X).normalize(); X.crossVectors(Y, D).normalize(); const O = [[X, u, 1], [Y, v, 1], [D, w, -1]];
  for (const [e, r, zn] of O) { let a = Infinity, b = -Infinity; for (let i = 0; i < 8; i++) { const s = e.x * (i & 1 ? obal.max.x : obal.min.x) + e.y * (i & 2 ? obal.max.y : obal.min.y) + e.z * (i & 4 ? obal.max.z : obal.min.z); a = Math.min(a, s); b = Math.max(b, s); }
    const kraj = zn < 0 ? 0.05 : (b - a) * OKRAJ / bodov; a -= kraj; b += kraj; const k = zn / (b - a); r.set(e.x * k, e.y * k, e.z * k, zn > 0 ? -a * k : -b * k); }      // hĺbka rastie smerom od svetla
}
function ciel(w, h, porovnat) {
  const t = new THREE.WebGLRenderTarget(w, h, {format: THREE.RedFormat, type: THREE.UnsignedByteType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter}); t.depthTexture = new THREE.DepthTexture(w, h, THREE.UnsignedShortType); if (porovnat) { t.depthTexture.compareFunction = THREE.LessEqualCompare; t.depthTexture.minFilter = t.depthTexture.magFilter = THREE.LinearFilter; } return t;      // porovnat = karta rovno povie, či je bod v tieni; inak sa číta hĺbka
}
export function tiene(r, naPomalu) {
  const skuska = globalThis.__tiene; U.uTiene.value = 0;      // __tiene = skúška vzhľadu v testovacom prehliadači
  if (slaba(r) && !skuska) return {moze: false, zapni() {}, obnov: () => false, zrus() {}};
  let T = null, kluc = '', zmerane = !!skuska, zap = false; const kamera = new THREE.Camera(), scena = new THREE.Scene(), latka = new THREE.ShaderMaterial({uniforms: {u: {value: cisto.u}, v: {value: cisto.v}, w: {value: cisto.w}}, side: THREE.DoubleSide, colorWrite: false, polygonOffset: true, polygonOffsetFactor: 1.5, polygonOffsetUnits: 2,
    vertexShader: 'uniform vec4 u, v, w; void main() { vec4 q = vec4(position, 1.0); gl_Position = vec4(2.0 * vec3(dot(q, u), dot(q, v), dot(q, w)) - 1.0, 1.0); }', fragmentShader: 'void main() { gl_FragColor = vec4(1.0); }'}), telo = new THREE.Mesh(new THREE.BufferGeometry(), latka); telo.frustumCulled = false; scena.add(telo);
  const nakresli = (kam, R, x, y, d) => { latka.uniforms.u.value = R[0]; latka.uniforms.v.value = R[1]; latka.uniforms.w.value = R[2]; latka.uniformsNeedUpdate = true; kam.viewport.set(x, y, d, d); kam.scissor.set(x, y, d, d); kam.scissorTest = true; r.setRenderTarget(kam); r.clear(true, true, false); r.render(scena, kamera); };
  return {moze: true, zapni() { zap = true; },
    // skupina = kreslený model; bez zmeny tvarov sa nerobí nič
    obnov(skupina, obraz) {
      if (!zap) return false; const G = skupina.children.filter(o => o.isMesh && !o.isInstancedMesh && !o.material.transparent && o.geometry.attributes.position), k = G.map(o => o.geometry.id).join(); if (k === kluc) return false; kluc = k; if (!G.length) { U.uTiene.value = 0; return true; }
      T = T || {obloha: ciel(STLPCOV * DLAZDICA, RIADKOV * DLAZDICA), slnko: ciel(SLNKO, SLNKO, true)}; let n = 0; for (const o of G) n += o.geometry.index ? o.geometry.index.count * 3 : o.geometry.attributes.position.array.length; const P = new Float32Array(n), obal = new THREE.Box3(); let i = 0;
      for (const o of G) { const A = o.geometry.attributes.position.array, I = o.geometry.index; if (I) for (const j of I.array) { P[i++] = A[3 * j]; P[i++] = A[3 * j + 1]; P[i++] = A[3 * j + 2]; } else { P.set(A, i); i += A.length; } if (!o.geometry.boundingBox) o.geometry.computeBoundingBox(); obal.union(o.geometry.boundingBox); }
      telo.geometry.dispose(); telo.geometry = new THREE.BufferGeometry(); telo.geometry.setAttribute('position', new THREE.BufferAttribute(P, 3)); const auto = r.autoClear; r.autoClear = false;
      STRANY.forEach((D, i) => { const R = [U.oU.value[i], U.oV.value[i], U.oW.value[i]]; pohladStrany(D, obal, DLAZDICA, R); nakresli(T.obloha, R, i % STLPCOV * DLAZDICA, Math.floor(i / STLPCOV) * DLAZDICA, DLAZDICA); }); pohladStrany(SMER_SLNKA, obal, SLNKO, U.sR.value); nakresli(T.slnko, U.sR.value, 0, 0, SLNKO);
      r.setRenderTarget(null); r.autoClear = auto; telo.geometry.dispose(); telo.geometry = new THREE.BufferGeometry(); U.tObloha.value = T.obloha.depthTexture; U.tSlnko.value = T.slnko.depthTexture; U.uTiene.value = 1;
      if (!zmerane) { zmerane = true; const g = r.getContext(), raz = () => { obraz(); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, new Uint8Array(4)); return performance.now(); }, t = raz(); if (raz() - t > NAJVIAC_MS) { zap = false; this.zrus(); naPomalu(); } } return true;      // čítanie bodu počká, kým karta obraz naozaj dokreslí
    },
    zrus() { if (T) for (const t of Object.values(T)) { t.depthTexture.dispose(); t.dispose(); } T = null; U.uTiene.value = 0; U.tObloha.value = U.tSlnko.value = null; latka.dispose(); },
  };
}
