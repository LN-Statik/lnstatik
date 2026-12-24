// Bohatý vzhľad materiálov v 3D: kresba povrchov (povrchy.js), textúry muriva a tiene (tiene.js) (23. 12. používateľ: „pre veniec, prievlaky, nosníky, základy, základové steny, preklady… daj nejakú mega dobre prepracovanú textúru… steny nech zostanú takto priehľadné“).
//   Je to druhá sada tých istých materiálov: model sa ukáže hneď v jednoduchých a do bohatých sa prezlečie, keď sú obrázky aj karta pripravené (24. 12. používateľ: „oneskorene sa objavujú či načítavajú prvky“) – stránka na ne nečaká (scena.js odev).
//   Obrázky (app/textury, kreslí ich tools/textury.mjs) sú v skutočnej mierke, šedé – farbu dáva materiál; tá istá kresba je aj jemný povrch. Vybraté a práve kreslené ostáva jednoduché: nemá tieň z miesta, kde už nie je.
// Vlastník: tento súbor; zvonka bohate(MAT) → sľub {…MAT s bohatými materiálmi} (raz), suradnice(geometria, {smer, zvislo, z0}?) → tá istá geometria so súradnicami textúry (m; smer = kadiaľ ide vlákno dreva, zvislo = stĺp, z0 = odkiaľ sa ukladajú rady tvárnic).
import * as THREE from '../vendor/three.module.min.js';
import {oziv} from './povrchy.js';

// materiál → [obrázok, šírka a výška jedného opakovania (m), sila povrchu]
const OBRAZKY = {murik: ['tvarnice', 1, 0.5, 1.6], keram: ['keramika', 0.5, 0.25, 1.3], tehla: ['tehly', 0.6, 0.3, 1.4], porob: ['porobeton', 1.1, 1.1, 0.5]};
const POVRCHY = {drevo: ['drevo', 'dreveny', 'pom', 'stuzDp', 'stuzDd', 'stuzPd', 'stuzHp'], beton: ['beton', 'doska', 'zaklad'], osb: ['opl'], pena: ['izolacia'], ocel: ['ocel']};      // počítané v grafickej karte (povrchy.js)
const JEDNODUCHE = /^(vyber|kolizia|ponuka|zle|blede)/;
const obrazok = meno => new Promise((ok, nie) => { const o = new Image(); o.onload = () => ok(o); o.onerror = nie; o.src = new URL(`../textury/${meno}.webp`, import.meta.url).href; });
const textura = (o, w, h, farba) => { const t = new THREE.Texture(o); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / w, 1 / h); t.anisotropy = 8; if (farba) t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; return t; };
let sada = null;
export const bohate = MAT => sada || (sada = Promise.all(Object.entries(MAT).map(async ([k, m]) => {
  if (!m.isMeshStandardMaterial || m.transparent || JEDNODUCHE.test(k)) return [k, m]; const b = m.clone(); oziv(b, Object.keys(POVRCHY).find(p => POVRCHY[p].includes(k)) || null);
  if (OBRAZKY[k]) { const [meno, w, h, sila] = OBRAZKY[k], o = await obrazok(meno).catch(() => null); if (o) Object.assign(b, {map: textura(o, w, h, true), bumpMap: textura(o, w, h, false), bumpScale: sila}); }      // bez obrázka ostane hladký
  return [k, b];
})).then(Object.fromEntries));
// každý trojuholník podľa toho, kam sa pozerá: zvislá plocha vodorovne po svojej dĺžke a do výšky, vodorovná v pôdoryse; susedné kusy v jednej rovine preto na seba nadväzujú
export function suradnice(g, {smer = [1, 0], zvislo = false, z0 = 0} = {}) {
  const P = g.attributes.position.array, U = new Float32Array(P.length / 3 * 2), [sx, sy] = smer;
  for (let i = 0; i < P.length; i += 9) {
    const a = [P[i + 3] - P[i], P[i + 4] - P[i + 1], P[i + 5] - P[i + 2]], b = [P[i + 6] - P[i], P[i + 7] - P[i + 1], P[i + 8] - P[i + 2]], nx = a[1] * b[2] - a[2] * b[1], ny = a[2] * b[0] - a[0] * b[2], nz = a[0] * b[1] - a[1] * b[0], l = Math.hypot(nx, ny), hore = Math.abs(nz) > l * 1.5; let tx = l ? -ny / l : 1, ty = l ? nx / l : 0; if (tx * sx + ty * sy < -1e-6 || Math.abs(tx * sx + ty * sy) < 1e-6 && ty * sx - tx * sy < 0) { tx = -tx; ty = -ty; }
    for (let j = 0; j < 3; j++) { const x = P[i + 3 * j], y = P[i + 3 * j + 1], z = P[i + 3 * j + 2], k = (i / 3 + j) * 2, u = hore ? x * sx + y * sy : x * tx + y * ty, v = hore ? y * sx - x * sy : z - z0; U[k] = zvislo && !hore ? v : u; U[k + 1] = zvislo && !hore ? u : v; }
  }
  g.setAttribute('uv', new THREE.BufferAttribute(U, 2)); return g;
}
