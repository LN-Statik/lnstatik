// Zem modelového priestoru: matná tmavá plocha s veľmi jemnou sieťou, ktorá sa stráca bez hrany (25. 12. používateľ: „iba veľmi jemnú nerušivú sieť“, „cieľ je vzhľad, čo boli na tých mobilných telefónoch“). Žiadne tiene.
//   Odtiene sú podľa jeho obrázka vežiaka na čiernej („omnoho menej unavujú oči“): skoro čierna do studenej bridlicovej, jemné svetlo na obzore, rohy tmavé.
//   Štvorec siete = 1 m. Z diaľky ostanú čiary po 10 m a po 100 m; ktoré by boli príliš husto, plynulo zmiznú (nič nebliká ani nebeží).
//   Kreslí sa ako pozadie za všetkým: model nikdy nezakryje – ani základy pod zemou, ani pohľad zospodu.
// Vlastník: tento súbor; zvonka zem() → {objekt (do scény – scena.js, voľba zem), siet(on) – čiary vidno / nevidno, svetlo zeme ostáva, vzhlad('tmavy' | 'svetly')}.
import * as THREE from '../vendor/three.module.min.js';
import {POMER} from '../zakazka/materialy.js';

// dva vzhľady: odtiene, o koľko sú rohy okna tmavšie a o koľko je čiara siete svetlejšia (+) alebo tmavšia (−) ako zem
const VZHLAD = {tmavy: {uHore: '#08080A', uObzor: '#2B2D30', uZem: '#191A1C', rohy: 0.46, siet: 0.032}, svetly: {uHore: '#F4F4F5', uObzor: '#ECECED', uZem: '#D5D6D8', rohy: 0.1, siet: -0.05}};
const SVETLO = 30;      // m: ako ďaleko od stredu je zem najsvetlejšia; z väčšej diaľky rastie s pohľadom, aby z nej nikdy nebol fľak
const HUSTO = [9, 34];      // px medzi čiarami: pod prvým ich nevidno, od druhého naplno

const VRCHOLY = `varying vec3 vBlizko, vDaleko;
void main() {
  mat4 I = inverse(projectionMatrix * viewMatrix); vec4 a = I * vec4(position.xy, -1., 1.), b = I * vec4(position.xy, 1., 1.);
  vBlizko = a.xyz / a.w; vDaleko = b.xyz / b.w; gl_Position = vec4(position.xy, 0., 1.);
}`;
const BODY = `varying vec3 vBlizko, vDaleko; uniform vec3 uHore, uObzor, uZem; uniform float uSvetlo, uSiet, uBod; uniform vec2 uHusto, uOkno; uniform float uRohy;
float zrno(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
// p = miesto na zemi (m), bod = koľko m zeme je jeden bod obrazovky, k = krok siete (m); čiara je vždy hrubá jeden bod
float siet(vec2 p, vec2 bod, float k) { vec2 b = bod / k, c = max(1. - abs(fract(p / k - .5) - .5) / b, 0.) * smoothstep(uHusto.x, uHusto.y, uBod / b); return max(c.x, c.y); }
void main() {
  vec3 d = normalize(vDaleko - vBlizko), c = mix(uObzor, uHore, smoothstep(0., .55, abs(d.z)));
  float t = -vBlizko.z / d.z; vec2 p = vBlizko.xy + d.xy * t, bod = max(vec2(length(vec2(dFdx(p.x), dFdy(p.x))), length(vec2(dFdx(p.y), dFdy(p.y)))) * uBod, 1e-6);
  if (t > 0. && t < 1e5) {
    float r = length(p) / uSvetlo, jas = exp(-r * r) * smoothstep(0., .30, abs(d.z));
    c = mix(uObzor, uZem, jas) + uSiet * jas * max(siet(p, bod, 1.), max(siet(p, bod, 10.), siet(p, bod, 100.)));
  }
  c *= 1. - uRohy * smoothstep(.45, 1.25, length((gl_FragCoord.xy / uOkno - .5) * vec2(1.9, 1.7)));
  c += (zrno(gl_FragCoord.xy) + zrno(gl_FragCoord.yx + 7.) - 1.) / 255.;      // proti pásom v jemnom prechode
  gl_FragColor = vec4(c, 1.);
}`;

export function zem() {
  const u = {uSvetlo: {value: SVETLO}, uSiet: {value: 0}, uBod: {value: POMER}, uHusto: {value: new THREE.Vector2(...HUSTO)}, uOkno: {value: new THREE.Vector2()}, uRohy: {value: 0}};
  let V, on = true; const siet = o => { on = o; u.uSiet.value = on ? V.siet : 0; };
  function vzhlad(k) { V = VZHLAD[k]; for (const f of ['uHore', 'uObzor', 'uZem']) u[f].value = new THREE.Color().setStyle(V[f], THREE.LinearSRGBColorSpace); u.uRohy.value = V.rohy; siet(on); }      // odtieň na obrazovke presne taký, aký je tu napísaný
  for (const f of ['uHore', 'uObzor', 'uZem']) u[f] = {value: null}; vzhlad('tmavy');
  const m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({uniforms: u, depthTest: false, depthWrite: false, toneMapped: false, vertexShader: VRCHOLY, fragmentShader: BODY}));
  m.frustumCulled = false; m.renderOrder = -10;
  m.onBeforeRender = (r, sc, k) => { r.getDrawingBufferSize(u.uOkno.value); u.uSvetlo.value = Math.max(SVETLO, k.isOrthographicCamera ? k.right - k.left : k.position.length()); m.material.uniformsNeedUpdate = true; };
  return {objekt: m, siet, vzhlad};
}
