// Spoje na ploche: v pôdoryse značky natočené po svojom dreve (číslo pri nej ostáva vodorovne), v 3D kovanie na drevách a pri ňom malé značky (čo je za drevom, nevidno). Kreslia sa naraz, jeden tvar pre všetky rovnaké.
//   Veľkosť značky je pevná v modeli (STRANA mm); pri oddialení sa nezmenší pod NAJMENEJ px, v 3D má stále PX3 px. Pod značkou nič nie je – krov pod ňou ostane vidno (23. 12. používateľ: „tie podfarbenia pod symbolmi nedávajme“). Bledá = ponuka, červený krúžok okolo = nesedí, prázdny červený = miesto bez spoja (značky sú vtedy tlmené), vonkajší biely krúžok = vybratá, sivý = pod kurzorom.
// Vlastník: tento súbor; zvonka rozmiestniCisla(SP, L, V) (číslam pri značkách raz po prepočte nájde miesto; V = drevá), miestoZnaciek(L) → {body: [[x, y, uhol °]…], r (polovica značky), cisla: [ram čísla…]} (mm – kam sa popisy prvkov nepíšu), kresliSpoje(c) (c dáva model3d.js; c.spoje = {SP, L (značky na ploche), nahlad?: {g (miesto), kod, d? (ešte neuložený detail), uhol, r (osadenie)}}), znackyNaPloche(SP, Z) → značky, ktoré teraz vidno, znackaPod(L, {SP, SC, ev, plocha, telesa}) → značka pod kurzorom | null (v 3D aj klik na jej kovanie), znackyVOkne(L, SC, [x0, y0, x1, y1]) → značky.
import * as THREE from '../vendor/three.module.min.js';
import {znacka, dosahZnacky, rozmerCisla, CISLO_FARBA, CISLO_SIRKA} from './znacky.js';
import {tvarKovania, kusyKovania} from './tvaryKovania.js';
import {diel} from './diely.js';
import {miestaCisel, STRANA, POLOVICA} from './polohy.js';
import {ramPasu} from '../model/ramy.js';
import {naPlochu, podklad} from '../zakazka/farbyPlochy.js';

const NAJMENEJ = 17, PX3 = 20, KLIK = 0.46, KLIK_PX = 8, KOV_PX = 3, CISLO_OD = 24, PRED = 0.25;      // mm, px, px; polomer kliku: podiel strany značky, najmenej px, pri kovaní px okolo neho; px, od ktorých je číslo pri značke čitateľné; m: o koľko je značka v 3D pred svojím miestom
const MM = STRANA / 20;      // mm modelu na jednotku značky
export function rozmiestniCisla(SP, L, V) { if (L.some(q => q.cislo && q.kam == null)) miestaCisel(L, {pol: STRANA * POLOVICA, cislo: q => q.cislo ? {r: dosahZnacky(SP.detail(q.kod)) * MM, m: rozmerCisla(q.cislo).map(v => v * MM)} : null, dreva: V.filter(x => x.tvar && x.p.a && x.sirka).map(x => ({pd: x.p.pd, R: ramPasu(x)}))}); }
export const miestoZnaciek = L => ({body: L.map(q => [q.x, q.y, q.uhol]), r: STRANA * POLOVICA, cisla: L.filter(q => q.ramC).map(q => q.ramC)});
const BIELA = '#F2F4F6', NAD = '#AEBBCB', CHYBA = '#E5484D';
// ── tvar značky: vyplnené plochy a čiary so šírkou ako trojuholníky v štvorci 1 × 1; jas = koľko z farby (výplň uholníkov je tlmená), biela = číslo
const jed = ([x, y]) => { const l = Math.hypot(x, y) || 1; return [x / l, y / l]; };
function pas(B, zavrety, w) {
  const n = B.length, L = [], P = [], h = w / 2; for (let i = 0; i < n; i++) { const b = B[i], a = zavrety || i ? B[(i - 1 + n) % n] : null, c = zavrety || i < n - 1 ? B[(i + 1) % n] : null, e = a && jed([b[0] - a[0], b[1] - a[1]]), f = c && jed([c[0] - b[0], c[1] - b[1]]), E = e || f, F = f || e;
    let N = [-E[1] - F[1], E[0] + F[0]]; const k = 2 / Math.max(0.5, N[0] * N[0] + N[1] * N[1]); N = [N[0] * k, N[1] * k]; const po = a && c ? [0, 0] : a ? [e[0] * h * 0.6, e[1] * h * 0.6] : [-f[0] * h * 0.6, -f[1] * h * 0.6]; L.push([b[0] + N[0] * h + po[0], b[1] + N[1] * h + po[1]]); P.push([b[0] - N[0] * h + po[0], b[1] - N[1] * h + po[1]]); }
  const T = []; for (let i = 0; i < (zavrety ? n : n - 1); i++) { const j = (i + 1) % n; T.push(L[i], P[i], P[j], L[i], P[j], L[j]); } return T;
}
const TVARY = new Map();
function tvarZnacky(d, cislo, kam) {
  const z = d ? znacka(d, cislo, kam) : {plochy: [], obrysy: [], ciary: []}, k = JSON.stringify(z); if (TVARY.has(k)) return TVARY.get(k); const poz = [], jas = [], biela = [], daj = (T, j, b = 0) => { for (const [x, y] of T) { poz.push(x / 20 - 0.5, 0.5 - y / 20, 0); jas.push(j); biela.push(b); } };
  for (const B of z.plochy) daj(B.slice(1, -1).flatMap((b, i) => [B[0], b, B[i + 2]]), z.kryt); for (const B of z.obrysy) daj(pas(B, true, 1.8), 1); for (const B of z.ciary) daj(pas(B, false, z.sirka), 1); for (const B of z.cislo || []) daj(pas(B, false, CISLO_SIRKA), 1, 1);
  const g = {position: new THREE.Float32BufferAttribute(poz, 3), jas: new THREE.Float32BufferAttribute(jas, 1), biela: new THREE.Float32BufferAttribute(biela, 1), farba: z.farba || BIELA}; TVARY.set(k, g); return g;
}
const STVOREC = new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, 1, 1, 0, -1, 1, 0], 3);
// ── kreslenie: farby presne tak, ako sú zadané (bez svetla a tónov); hrúbky a krúžky v px
const POLOHA = `attribute vec3 miesto; attribute vec2 smer; uniform float strana, najmenej, pevne, pred; uniform vec2 platno; varying float px;
  vec4 na(vec2 q, vec2 smer) { vec4 s = modelViewMatrix * vec4(miesto, 1.), k = projectionMatrix * s; px = pevne > 0. ? pevne : max(najmenej, strana * projectionMatrix[1][1] * platno.y * .5 / k.w); k.xy += vec2(q.x * smer.x - q.y * smer.y, q.x * smer.y + q.y * smer.x) * px * 2. / platno * k.w;
    if (pred > 0.) { vec4 h = projectionMatrix * (s + vec4(0., 0., pred, 0.)); k.z = h.z / h.w * k.w; } return k; }`;
const farba = f => { const c = new THREE.Color(); c.setStyle(naPlochu(f), THREE.LinearSRGBColorSpace); return [c.r, c.g, c.b]; };      // hodnoty tak, ako sú napísané
const material = (d3, vertexShader, fragmentShader) => new THREE.ShaderMaterial({uniforms: {strana: {value: STRANA * 0.001}, najmenej: {value: NAJMENEJ}, pevne: {value: d3 ? PX3 : 0}, pred: {value: d3 ? PRED : 0}, platno: {value: new THREE.Vector2(1, 1)}, tlmena: {value: new THREE.Vector3()}, cislo: {value: new THREE.Vector3()}}, vertexShader, fragmentShader, transparent: true, depthWrite: false, depthTest: d3, toneMapped: false, side: THREE.DoubleSide});
const ZNAK = d3 => material(d3, POLOHA + `attribute float jas, biela, sila; attribute vec3 farba; uniform vec3 tlmena, cislo; varying vec4 f; void main() { f = vec4(mix(tlmena, mix(farba, cislo, biela), jas), sila); gl_Position = na(position.xy, biela > .5 ? vec2(1., 0.) : smer); if (biela > .5 && px < ${CISLO_OD}.) gl_Position = vec4(2., 2., 2., 1.); }`, 'varying vec4 f; void main() { gl_FragColor = f; }');
const KRUH = d3 => material(d3, POLOHA + 'attribute vec4 chyba, kruzok; varying vec4 v, r; varying vec2 q; void main() { v = chyba; r = kruzok; q = position.xy; gl_Position = na(position.xy * .62, smer); }',
  'varying vec4 v, r; varying vec2 q; varying float px; void main() { float d = length(q) * .62 * px, a = v.a * (1. - smoothstep(.5, 1.5, abs(d - px * .43))), o = r.a * (1. - smoothstep(.2, 1.3, abs(d - px * .5 - .4))); if (max(a, o) < .01) discard; gl_FragColor = vec4(mix(v.rgb, r.rgb, o), max(a, o)); }');
const MAT = {'2d': {znak: ZNAK(false), kruh: KRUH(false)}, '3d': {znak: ZNAK(true), kruh: KRUH(true)}};
const velkost = new THREE.Vector2();
function naraz(zaklad, polia, n, mat, poradie) {
  const g = new THREE.InstancedBufferGeometry(); for (const k of ['position', 'jas', 'biela']) if (zaklad[k]) g.setAttribute(k, new THREE.BufferAttribute(zaklad[k].array, zaklad[k].itemSize)); for (const [k, [pole, kolko]] of Object.entries(polia)) g.setAttribute(k, new THREE.InstancedBufferAttribute(new Float32Array(pole), kolko)); g.instanceCount = n;
  const o = new THREE.Mesh(g, mat); o.frustumCulled = false; o.renderOrder = poradie; o.raycast = () => {}; o.userData.nekonecna = true; o.onBeforeRender = r => { r.getSize(velkost); mat.uniforms.platno.value.copy(velkost); mat.uniformsNeedUpdate = true; }; return o;
}
const ZIADNA = [0, 0, 0, 0], SILA = {plny: 1, bledy: 0.42, nie: 0.14, bez: 0};
// vzhľad značky podľa stavu: farba, sila (bledosť), červený krúžok (nesedí, chýba) a vonkajší krúžok (vybratá, pod kurzorom)
const vzhlad = (q, f, vyb, nad, tlmene) => ({farba: farba(f), sila: SILA[q.stav] * (tlmene ? 0.35 : 1), chyba: q.stav === 'bez' || q.zle && q.stav !== 'nie' ? [...farba(CHYBA), q.stav === 'bledy' ? 0.6 : 1] : ZIADNA, kruzok: vyb ? [...farba(BIELA), 1] : nad ? [...farba(NAD), 1] : q.kod || q.stav === 'bez' ? ZIADNA : [...farba(NAD), 0.35]});
const smer = u => [Math.cos(u * Math.PI / 180), Math.sin(u * Math.PI / 180)];
function kresliZnacky(c, L) {
  const D3 = c.pohlad !== '2d', mat = MAT[D3 ? '3d' : '2d'], U = mat.znak.uniforms; U.tlmena.value.set(...farba(podklad(!D3))); U.cislo.value.set(...farba(CISLO_FARBA)); const G = new Map(), kruhy = {miesto: [], smer: [], chyba: [], kruzok: []};
  for (const q of L) { const t = tvarZnacky(q.kod && (q.d ? {...q.d, kod: q.kod} : c.spoje.SP.detail(q.kod)), q.cislo, q.kam), x = vzhlad(q, t.farba, q.id && c.vyber(q.id), q.nad || c.nad(q.kl), c.spoje.SP.st.bez && q.kod && !q.nad), m = [q.x * 0.001, q.y * 0.001, q.z * 0.001], s = D3 ? [1, 0] : smer(q.uhol); kruhy.miesto.push(...m); kruhy.smer.push(...s); kruhy.chyba.push(...x.chyba); kruhy.kruzok.push(...x.kruzok);
    if (!q.kod) continue; const g = G.get(t) || G.set(t, {n: 0, miesto: [], smer: [], farba: [], sila: []}).get(t); g.n++; g.miesto.push(...m); g.smer.push(...s); g.farba.push(...x.farba); g.sila.push(x.sila); }
  if (!L.length) return []; return [naraz({position: STVOREC}, {miesto: [kruhy.miesto, 3], smer: [kruhy.smer, 2], chyba: [kruhy.chyba, 4], kruzok: [kruhy.kruzok, 4]}, L.length, mat.kruh, 20), ...[...G].map(([t, g]) => naraz(t, {miesto: [g.miesto, 3], smer: [g.smer, 2], farba: [g.farba, 3], sila: [g.sila, 1]}, g.n, mat.znak, 21))];
}
// ── kovanie v 3D: podľa stavu značky (vybraté, nesedí, bledé), každý tvar raz
function kresliKovanie(c, L) {
  const G = new Map(); for (const [diely, mat] of L) for (const d of diely) for (const {k, M} of kusyKovania(d)) { const q = mat + k; (G.get(q) || G.set(q, {k, mat, M: []}).get(q)).M.push(M); }
  return [...G.values()].map(({k, mat, M}) => { const o = new THREE.InstancedMesh(tvarKovania(k), c.MAT[mat], M.length); M.forEach((x, i) => o.setMatrixAt(i, x)); o.frustumCulled = false; o.raycast = () => {}; o.userData.nekonecna = true; return o; });
}
export function kresliSpoje(c) {
  if (!c.spoje) return; const {SP, L, nahlad} = c.spoje, N = nahlad ? [{kl: 'nahlad', kod: nahlad.kod, d: nahlad.d, cislo: '', x: nahlad.g.c[0], y: nahlad.g.c[1], z: nahlad.g.c[2], uhol: nahlad.uhol, stav: 'plny', zle: !!(nahlad.r && nahlad.r.preco), nad: true}] : [];
  const Z = L.concat(N), klucZ = c.pohlad + SP.st.bez + JSON.stringify(Z.map(q => [q.kod, q.d, q.cislo, q.kam, q.x, q.y, q.z, q.uhol, q.stav, q.zle, !!(q.id && c.vyber(q.id)), !!(q.nad || c.nad(q.kl))])); for (const o of c.daj('zn' + klucZ, () => kresliZnacky(c, Z))) c.objekt(o); if (c.pohlad === '2d') return;
  const raz = new Set(), K = L.filter(q => q.kod && q.stav !== 'nie' && !raz.has(q.kl) && raz.add(q.kl)), stav = q => q.stav === 'bledy' ? 'bledeKovanie' : c.vyber(q.id) ? 'vyberKovania' : q.zle ? 'zleKovanie' : 'kovanie';
  const kluc = 'kov' + SP.cislo() + JSON.stringify(K.map(q => [q.kl, stav(q)])); for (const o of c.daj(kluc, () => kresliKovanie(c, K.map(q => [SP.dielyZnacky(q), stav(q)])))) c.objekt(o);
  if (nahlad && nahlad.r) for (const o of c.daj('kovn' + JSON.stringify(nahlad.r), () => kresliKovanie(c, [[nahlad.r.diely, nahlad.r.preco ? 'zleKovanie' : 'kovanie']]))) c.objekt(o);
}
// ── čo teraz vidno a čo je pod kurzorom
//   v pôdoryse len spoje aktívneho podlažia (značky dvoch podlaží by boli cez seba); v režime Spoje sú značky vidno vždy
export const znackyNaPloche = (SP, Z) => SP.znacky().filter(q => (Z.st.pohlad !== '2d' || q.pd === Z.podlazie().id) && (SP.st.zapnute ? !Z.st.lenPodlazie || q.pd === Z.podlazie().id : Z.viditelny(q, 'spoj')));
const polomer = (f, d3) => { const p = d3 ? PX3 : Math.max(NAJMENEJ, STRANA * Math.abs(f(0, 1000, 0)[1] - f(0, 0, 0)[1]) / 1000); return Math.max(KLIK_PX, p * KLIK); };
export function znackaPod(L, {SP, SC, ev, plocha, telesa}) {
  if (!L.length) return null; const r = plocha.getBoundingClientRect(), mx = ev.clientX - r.left, my = ev.clientY - r.top, d3 = SC.aktualnyPohlad() === '3d', f = SC.premietac(); let naj = polomer(f, d3), out = null, hl = null;
  // v 3D: čo je za drevom, sa nechytí (priesvitný múr a strecha nezakrývajú)
  const vidno = w => { if (!d3) return true; if (w < 0.05) return false; if (hl == null) { const z = SC.zasahy(ev, telesa).find(k => !k.object.material.transparent); hl = z ? f(z.point.x * 1000, z.point.y * 1000, z.point.z * 1000)[2] : Infinity; } return w - PRED <= hl; };
  for (const q of L) { const [x, y, w] = f(q.x, q.y, q.z), d = Math.hypot(x - mx, y - my); if (d < naj && vidno(w)) { naj = d; out = q; } }
  if (out || !d3) return out; naj = KOV_PX; const raz = new Set(), naMm = (a, A) => Math.max(...[[100, 0, 0], [0, 100, 0], [0, 0, 100]].map(e => { const B = f(a[0] + e[0], a[1] + e[1], a[2] + e[2]); return Math.hypot(B[0] - A[0], B[1] - A[1]); })) / 100;      // kovanie: hlava skrutky alebo ramená plechu
  for (const q of L) { if (!q.kod || raz.has(q.kl)) continue; raz.add(q.kl); for (const x of SP.dielyZnacky(q)) for (const [a, b, sirka] of ramena(x)) { const A = f(...a), B = f(...b), e = [B[0] - A[0], B[1] - A[1]], t = Math.max(0, Math.min(1, ((mx - A[0]) * e[0] + (my - A[1]) * e[1]) / (e[0] * e[0] + e[1] * e[1] || 1))), d = Math.hypot(mx - A[0] - e[0] * t, my - A[1] - e[1] * t) - sirka * naMm(a, A); if (d < naj && vidno(A[2])) { naj = d; out = q; } } }
  return out;
}
// časti dielu, na ktoré sa dá kliknúť: [od, do, polovica šírky v mm]
function ramena(x) { const po = (v, l) => x.o.map((c, i) => c + v[i] * l), k = diel(x.d); return x.t === 'uholnik' ? [[x.o, po(x.y, k.a), k.w / 2], [x.o, po(x.z, k.b), k.w / 2]] : x.t === 'spojka' ? [[x.o, po(x.y, k.l / 2), k.w], [x.o, po(x.y, -k.l / 2), k.w]] : x.t === 'pas' ? [[po(x.y, -k.l / 2), po(x.y, k.l / 2), k.w / 2]] : x.t === 'strmen' || x.t === 'patka' ? [[x.o, po(x.y, k.h), k.w / 2]] : [[x.o, x.o, (k.p || 8) * 1.5]]; }
export function znackyVOkne(L, SC, [x0, y0, x1, y1]) { const f = SC.premietac(); return L.filter(q => { const [x, y] = f(q.x, q.y, q.z); return x >= x0 && x <= x1 && y >= y0 && y <= y1; }); }
