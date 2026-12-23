// Textúry murovacích materiálov v 3D: debniace tvárnice, keramika a pórobetón prekladov, tehly komína, oceľ (drevo, betón a OSB počíta povrchy.js) (23. 12. používateľ: „pre veniec, prievlaky, nosníky, základy, základové steny, preklady… daj nejakú mega dobre prepracovanú textúru… steny nech zostanú takto priehľadné“).
//   Kreslia sa v appke (žiadne obrázky zo siete), v skutočnej mierke a bez viditeľného opakovania na kraji; tá istá kresba dáva aj jemný povrch (póry, škáry, vlákna). Vyrobia sa až pri prvom otvorení 3D.
// Vlastník: tento súbor; zvonka oblec(MAT) (materiálom, ktoré textúru majú, ju nastaví a všetkým plným pridá povrch a tiene – raz), suradnice(geometria, {smer, zvislo, z0}?) → tá istá geometria so súradnicami textúry (m; smer = kadiaľ ide vlákno dreva, zvislo = stĺp, z0 = odkiaľ sa ukladajú rady tvárnic).
import * as THREE from '../vendor/three.module.min.js';
import {oziv} from './povrchy.js';

let sem = 7; const nahoda = () => (sem = (sem * 1103515245 + 12345) % 2147483648) / 2147483648;
const platno = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
// vrstva náhodných odtieňov n × m políčok, plynulá a na krajoch nadväzujúca (políčka za okrajom sú tie z druhej strany)
function sum(g, n, m, sila, tmavost = 128) {
  const {width: W, height: H} = g.canvas, O = 2, [c, k] = platno(n + 2 * O, m + 2 * O), D = k.createImageData(c.width, c.height), V = Array.from({length: n * m}, nahoda);
  for (let y = 0; y < c.height; y++) for (let x = 0; x < c.width; x++) { const v = V[(y - O + m) % m * n + (x - O + n) % n], i = (y * c.width + x) * 4, t = v < 0.5 ? 0 : 255; D.data[i] = D.data[i + 1] = D.data[i + 2] = t; D.data[i + 3] = Math.abs(v - 0.5) * 2 * 255 * tmavost / 128; }
  k.putImageData(D, 0, 0); g.save(); g.globalAlpha = sila; g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(c, -O * W / n, -O * H / m, c.width * W / n, c.height * H / m); g.restore();
}
// to isté na všetkých stranách, aby kresba cez okraj pokračovala
const dookola = (g, x, y, r, f) => { const {width: W, height: H} = g.canvas; for (const dx of [-W, 0, W]) for (const dy of [-H, 0, H]) if (x + dx > -r && x + dx < W + r && y + dy > -r && y + dy < H + r) { g.save(); g.translate(x + dx, y + dy); f(); g.restore(); } };
const zaklad = (w, h, t) => { const [, g] = platno(w, h); g.fillStyle = `rgb(${t},${t},${t})`; g.fillRect(0, 0, w, h); return g; };
function pory(g, n, od, po, sila) { for (let i = 0; i < n; i++) { const r = od + (po - od) * nahoda() ** 3, x = nahoda() * g.canvas.width, y = nahoda() * g.canvas.height, a = sila * (0.5 + nahoda() / 2), u = nahoda() * 3; dookola(g, x, y, r * 2, () => { g.rotate(u); g.scale(1, 0.75); g.fillStyle = `rgba(20,20,22,${a})`; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); g.strokeStyle = `rgba(255,255,255,${a * 0.5})`; g.lineWidth = r * 0.35; g.beginPath(); g.arc(0, 0, r * 1.05, 0.4, 2.7); g.stroke(); }); } }

// debniace tvárnice 500 × 250 na väzbu: vlastný odtieň každej, zapustené škáry
function tvarnice() {
  const g = zaklad(1024, 512, 214), W = 512, H = 256; for (const [n, s] of [[6, 0.10], [20, 0.10], [70, 0.12], [220, 0.16]]) sum(g, n * 2, n, s); sum(g, 1024, 512, 0.16);
  kusy(g, [[0, 0], [W, 0], [W / 2, H], [W * 1.5, H]], W, H, 7);
  pory(g, 420, 0.8, 3.4, 0.5); return g;
}
// kladené kusy: každý má vlastný odtieň, okolo je zapustená škára; K = [[x, y]…] ľavé horné rohy, w × h rozmer kusa, sk = šírka škáry (px)
function kusy(g, K, w, h, sk, {odtien = 0.10, skara = 0.6} = {}) {
  const {width: W, height: H} = g.canvas; for (const [x, y] of K) { const t = nahoda() < 0.5 ? 0 : 255, a = 0.02 + nahoda() * odtien; for (const dx of [0, -W]) for (const dy of [0, -H]) { if (x + dx + w < 0 || y + dy + h < 0) continue; g.save(); g.translate(x + dx, y + dy); g.fillStyle = `rgba(${t},${t},${t},${a})`; g.fillRect(0, 0, w, h); g.fillStyle = `rgba(22,16,14,${skara})`; g.fillRect(0, 0, w, sk); g.fillRect(0, 0, sk, h); g.fillStyle = `rgba(22,16,14,${skara * 0.35})`; g.fillRect(0, sk, w, sk * 0.45); g.fillRect(sk, 0, sk * 0.45, h); g.fillStyle = 'rgba(255,255,255,.14)'; g.fillRect(sk, h - 2, w - sk, 2); g.restore(); } }
}
const palena = (g, n) => { for (const [k, s] of [[5, 0.12], [14, 0.12], [50, 0.10], [180, 0.12]]) sum(g, k * n, k, s); };
// keramický preklad: tvarovky po 250 mm so škárou a pozdĺžnym ryhovaním
function keramika() {
  const g = zaklad(1024, 512, 220); palena(g, 2); for (let y = 10; y < 512; y += 44) { g.fillStyle = 'rgba(30,14,8,.42)'; g.fillRect(0, y, 1024, 11); g.fillStyle = 'rgba(30,14,8,.18)'; g.fillRect(0, y + 11, 1024, 4); g.fillStyle = 'rgba(255,255,255,.14)'; g.fillRect(0, y + 17, 1024, 3); }
  kusy(g, [[0, 0], [512, 0]], 512, 512, 9, {odtien: 0.12, skara: 0.7}); sum(g, 1024, 512, 0.12); pory(g, 130, 0.8, 2.6, 0.45); return g;
}
// murivo komína: tehly 290 × 65 na väzbu, škára 10 mm
function tehly() {
  const g = zaklad(1024, 512, 222), W = 512, H = 128; palena(g, 2); kusy(g, [0, 1, 2, 3].flatMap(r => [0, 1].map(i => [(i + (r % 2) / 2) * W, r * H])), W, H, 15, {odtien: 0.22, skara: 0.62}); sum(g, 1024, 512, 0.14); pory(g, 200, 0.8, 3, 0.45); return g;
}
// pórobetón: svetlý, drobné husté póry
function porobeton() { const g = zaklad(768, 768, 232); for (const [n, s] of [[4, 0.06], [11, 0.06], [60, 0.05], [220, 0.10]]) sum(g, n, n, s); sum(g, 768, 768, 0.10); pory(g, 1500, 0.6, 2, 0.4); return g; }
function ocel() { const g = zaklad(512, 512, 232); for (const [n, m, s] of [[4, 4, 0.08], [12, 9, 0.07], [6, 128, 0.06], [20, 512, 0.06]]) sum(g, n, m, s); sum(g, 512, 512, 0.06); return g; }

// materiál → [kresba, rozmer jedného opakovania (m), sila povrchu]
const DRUHY = {murik: [tvarnice, 1, 0.5, 1.6], keram: [keramika, 0.5, 0.25, 1.3], tehla: [tehly, 0.6, 0.3, 1.4], porob: [porobeton, 1.1, 1.1, 0.5], ocel: [ocel, 0.9, 0.9, 0.25]};
const POVRCHY = {drevo: ['drevo', 'dreveny', 'pom', 'vyberPom', 'stuzDp', 'stuzDd', 'stuzPd', 'stuzHp'], beton: ['beton', 'doska', 'zaklad'], osb: ['opl'], pena: ['izolacia']};      // počítané v grafickej karte (povrchy.js)
let hotove = false;
export function oblec(MAT) {
  if (hotove) return; hotove = true; const K = new Map(), daj = k => K.get(k) || (() => { const [f, w, h, p] = DRUHY[k], platno = f().canvas, t = farba => { const x = new THREE.CanvasTexture(platno); x.wrapS = x.wrapT = THREE.RepeatWrapping; x.repeat.set(1 / w, 1 / h); x.anisotropy = 8; if (farba) x.colorSpace = THREE.SRGBColorSpace; return x; }, q = {map: t(true), bumpMap: t(false), bumpScale: p}; K.set(k, q); return q; })();
  for (const k of Object.keys(DRUHY)) { Object.assign(MAT[k], daj(k)); MAT[k].needsUpdate = true; }
  for (const [k, m] of Object.entries(MAT)) if (m.isMeshStandardMaterial && !m.transparent) oziv(m, Object.keys(POVRCHY).find(p => POVRCHY[p].includes(k)) || null);
}
// každý trojuholník podľa toho, kam sa pozerá: zvislá plocha vodorovne po svojej dĺžke a do výšky, vodorovná v pôdoryse; susedné kusy v jednej rovine preto na seba nadväzujú
export function suradnice(g, {smer = [1, 0], zvislo = false, z0 = 0} = {}) {
  const P = g.attributes.position.array, U = new Float32Array(P.length / 3 * 2), [sx, sy] = smer;
  for (let i = 0; i < P.length; i += 9) {
    const a = [P[i + 3] - P[i], P[i + 4] - P[i + 1], P[i + 5] - P[i + 2]], b = [P[i + 6] - P[i], P[i + 7] - P[i + 1], P[i + 8] - P[i + 2]], nx = a[1] * b[2] - a[2] * b[1], ny = a[2] * b[0] - a[0] * b[2], nz = a[0] * b[1] - a[1] * b[0], l = Math.hypot(nx, ny), hore = Math.abs(nz) > l * 1.5; let tx = l ? -ny / l : 1, ty = l ? nx / l : 0; if (tx * sx + ty * sy < -1e-6 || Math.abs(tx * sx + ty * sy) < 1e-6 && ty * sx - tx * sy < 0) { tx = -tx; ty = -ty; }
    for (let j = 0; j < 3; j++) { const x = P[i + 3 * j], y = P[i + 3 * j + 1], z = P[i + 3 * j + 2], k = (i / 3 + j) * 2, u = hore ? x * sx + y * sy : x * tx + y * ty, v = hore ? y * sx - x * sy : z - z0; U[k] = zvislo && !hore ? v : u; U[k + 1] = zvislo && !hore ? u : v; }
  }
  g.setAttribute('uv', new THREE.BufferAttribute(U, 2)); return g;
}
