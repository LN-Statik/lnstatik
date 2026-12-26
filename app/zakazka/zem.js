// Zem modelového priestoru: matná tmavá plocha s veľmi jemnou sieťou, ktorá sa stráca bez hrany (25. 12. používateľ: „iba veľmi jemnú nerušivú sieť“, „cieľ je vzhľad, čo boli na tých mobilných telefónoch“). Žiadne tiene.
//   Plocha je pokojná a takmer rovnomerná, aby sa model dobre odlíšil (vzor z 25. 12. 17:00: biele auto na svetlej ploche).
//   Sieť sú len jemné bodky, všetky rovnaké („tá sieť vyzerá ako v starom cade“, „nedaj niektoré viac vysvietené.. vyzerá to ako na letisku“). Krok je v celom obraze jeden: 1 m, z diaľky 10 alebo 100 m; ďalej bodky plynulo zmiznú.
//   0, 0, 0 sú tri jednoduché ostré čiary X, Y, Z ako čiarka nad 3D („toto do stratena nedávaj“, „jednoduchá pekná ostrá.. toto chcem aj pre 0;0;0“). Na obrazovke sú vždy rovnako veľké.
//   V svetlom vzhľade je pohľad zhora čisto biely ako papier (26. 12. 11:56 „aby som kreslil veci tak, ako keby to išlo na papier“).
//   Kreslí sa ako pozadie za všetkým: model nikdy nezakryje – ani základy pod zemou, ani pohľad zospodu.
// Vlastník: tento súbor; zvonka zem() → {objekt (do scény – scena.js), siet(on) – bodky vidno / nevidno, svetlo zeme ostáva, vzhlad('tmavy' | 'svetly')}.
import * as THREE from '../vendor/three.module.min.js';
import {POMER} from './materialy.js';

// dva vzhľady: odtiene (osi sú hlboké sýte farby – rubínová, smaragdová, zafírová; na svetlej tmavšie) a ako veľmi vidno bodky (0 – 1). Plocha má od stredu po kraj takmer jeden tón, rohy sa nestmavujú (26. 12. „len to vyzeralo, ako keby na krajoch zhasli lampu“)
const VZHLAD = {
  tmavy: {uHore: '#131315', uObzor: '#141416', uZem: '#161618', uBodka: '#FFFFFF', uOsX: '#B81743', uOsY: '#0FA577', uOsZ: '#3A63F5', siet: 0.2},
  svetly: {uHore: '#E8E8EA', uObzor: '#E7E7E9', uZem: '#E5E5E7', uBodka: '#000000', uOsX: '#A5133B', uOsY: '#0A7D5A', uOsZ: '#1E44C8', siet: 0.24, papier: '#FFFFFF'}};      // papier = jediný tón pohľadu zhora, bez zrna
const TONY = ['uHore', 'uObzor', 'uZem'], FARBY = ['uBodka', 'uOsX', 'uOsY', 'uOsZ'], DLZKA = 46;      // px: dĺžka čiarok v 0, 0, 0
const SVETLO = 30;      // m: ako ďaleko od stredu je zem najsvetlejšia; z väčšej diaľky rastie s pohľadom, aby z nej nikdy nebol fľak
const HUSTO = [5, 20];      // px medzi bodkami: pod prvým ich nevidno, od druhého naplno

const VRCHOLY = `varying vec3 vBlizko, vDaleko;
void main() {
  mat4 I = inverse(projectionMatrix * viewMatrix); vec4 a = I * vec4(position.xy, -1., 1.), b = I * vec4(position.xy, 1., 1.);
  vBlizko = a.xyz / a.w; vDaleko = b.xyz / b.w; gl_Position = vec4(position.xy, 0., 1.);
}`;
const BODY = `varying vec3 vBlizko, vDaleko; uniform vec3 uHore, uObzor, uZem; uniform float uSvetlo, uSiet, uBod, uZrno; uniform vec2 uHusto, uOkno; uniform float uKrok; uniform vec3 uBodka, uOsX, uOsY, uOsZ; uniform vec2 uStred, uX, uY, uZ;
float zrno(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
// p = miesto na zemi (m), J = z metrov na body obrazovky, bod = koľko m zeme je jeden bod, k = krok (m), r = polomer (px); bodka je vždy okrúhla
float bodky(vec2 p, mat2 J, vec2 bod, float k, float r) { vec2 d = (fract(p / k - .5) - .5) * k; float h = k / max(bod.x, bod.y) * uBod; return (1. - smoothstep(r - .5, r + .5, length(J * d) / uBod)) * smoothstep(uHusto.x, uHusto.y, h / uBod); }
float ciarka(vec2 k) { vec2 q = gl_FragCoord.xy - uStred, d = k - uStred; float D = length(d); if (D < 4.) return 0.; d /= D; return clamp(uBod + .5 - abs(q.x * d.y - q.y * d.x), 0., 1.) * clamp(min(dot(q, d) + uBod, D - dot(q, d)) + .5, 0., 1.); }      // hrubá 2 px, ostrá po oboch koncoch
void main() {
  vec3 d = normalize(vDaleko - vBlizko), c = mix(uObzor, uHore, smoothstep(0., .55, abs(d.z)));
  float t = -vBlizko.z / d.z; vec2 p = vBlizko.xy + d.xy * t, bod = max(vec2(length(vec2(dFdx(p.x), dFdy(p.x))), length(vec2(dFdx(p.y), dFdy(p.y)))) * uBod, 1e-6);
  if (t > 0. && t < 1e5) {
    float r = length(p) / uSvetlo, jas = exp(-r * r) * smoothstep(0., .30, abs(d.z));
    mat2 J = inverse(mat2(dFdx(p), dFdy(p)));
    c = mix(mix(uObzor, uZem, jas), uBodka, uSiet * jas * bodky(p, J, bod, uKrok, .9));
  }
  c += uZrno * (zrno(gl_FragCoord.xy) + zrno(gl_FragCoord.yx + 7.) - 1.) / 255.;      // proti pásom v jemnom prechode
  if (uStred.x > -1e4) { c = mix(c, uOsX, ciarka(uX)); c = mix(c, uOsY, ciarka(uY)); c = mix(c, uOsZ, ciarka(uZ)); }
  gl_FragColor = vec4(c, 1.);
}`;

export function zem() {
  const u = {uSvetlo: {value: SVETLO}, uSiet: {value: 0}, uBod: {value: POMER}, uZrno: {value: 1}, uHusto: {value: new THREE.Vector2(...HUSTO)}, uOkno: {value: new THREE.Vector2()}, uKrok: {value: 1}};
  let V, zhora = false, on = true; const siet = o => { on = o; u.uSiet.value = on ? V.siet : 0; }, farba = (k, f) => u[k].value.setStyle(f, THREE.LinearSRGBColorSpace);      // odtieň na obrazovke presne taký, aký je tu napísaný
  const tony = () => { const papier = zhora && V.papier; for (const k of TONY) farba(k, papier || V[k]); u.uZrno.value = papier ? 0 : 1; };
  function vzhlad(k) { V = VZHLAD[k]; for (const f of FARBY) farba(f, V[f]); tony(); siet(on); }
  for (const k of [...TONY, ...FARBY]) u[k] = {value: new THREE.Color()}; vzhlad('tmavy');
  for (const k of ['uStred', 'uX', 'uY', 'uZ']) u[k] = {value: new THREE.Vector2()};
  const V3 = new THREE.Vector3(), naBody = (k, x, y, z, u2) => { V3.set(x, y, z).project(k); u2.value.set((V3.x + 1) / 2 * u.uOkno.value.x, (V3.y + 1) / 2 * u.uOkno.value.y); };
  function osi(k) {      // čiarky majú rovnakú dĺžku na obrazovke, nech je pohľad akokoľvek ďaleko
    const hl = -V3.set(0, 0, 0).applyMatrix4(k.matrixWorldInverse).z; if (hl < k.near) { u.uStred.value.set(-1e5, 0); return; }
    const m = DLZKA * POMER / u.uOkno.value.y * (k.isOrthographicCamera ? (k.top - k.bottom) / k.zoom : 2 * hl * Math.tan(k.fov * Math.PI / 360)); naBody(k, 0, 0, 0, u.uStred); naBody(k, m, 0, 0, u.uX); naBody(k, 0, m, 0, u.uY); naBody(k, 0, 0, m, u.uZ);
    const S = u.uStred.value, dx = Math.round(S.x) - S.x, dy = Math.round(S.y) - S.y; for (const b of ['uStred', 'uX', 'uY', 'uZ']) { u[b].value.x += dx; u[b].value.y += dy; }      // na celých bodoch obrazovky, inak je čiara rozmazaná
  }
  function krok(k) {      // podľa toho, koľko m má bod obrazovky tam, kam sa pozeráme
    k.getWorldDirection(V3); const h = Math.abs(k.position.z), d = h / Math.max(Math.abs(V3.z), 0.15), bod = (k.isOrthographicCamera ? (k.top - k.bottom) / k.zoom : 2 * d * Math.tan(k.fov * Math.PI / 360)) / u.uOkno.value.y * POMER;
    u.uKrok.value = bod * HUSTO[0] * 1.6 < 1 ? 1 : bod * HUSTO[0] * 1.6 < 10 ? 10 : 100;
  }
  const m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({uniforms: u, depthTest: false, depthWrite: false, toneMapped: false, vertexShader: VRCHOLY, fragmentShader: BODY}));
  m.frustumCulled = false; m.renderOrder = -10;
  m.onBeforeRender = (r, sc, k) => { if (zhora !== !!k.isOrthographicCamera) { zhora = !zhora; tony(); } r.getDrawingBufferSize(u.uOkno.value); osi(k); krok(k); u.uSvetlo.value = Math.max(SVETLO, k.isOrthographicCamera ? k.right - k.left : k.position.length()); m.material.uniformsNeedUpdate = true; };
  return {objekt: m, siet, vzhlad};
}
