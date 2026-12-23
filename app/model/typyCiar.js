// Typy čiar (23. 12. používateľ: „hlavne typy čiar a šrafy si prejdi… chcem normálne stavebné, všetko, čo len dokážeš nájsť“): základné čiary (STN EN ISO 128), izolácie a stavebné značky (ČSN 01 3406), terén a pozemok, siete s písmenom. Zdroje: KRESBY.md.
//   typ = [kľúč, názov, na čo sa používa, vzor]; vzor = časti za sebou (mm pri mierke 1): číslo > 0 čiarka, 0 bodka, < 0 medzera, 'x' značka zo ZNAKY – alebo {tvar, …} = čiara vlastného tvaru (TVARY)
//   Vzor sa prispôsobí dĺžke: každý rovný úsek medzi rohmi začína aj končí čiarkou, v rohu sa čiarky stretnú (STN EN ISO 128); veľmi krátky úsek je plný. Značky majú stálu veľkosť, písmená sa čítajú zľava doprava.
// Vlastník: tento súbor (čistý výpočet); zvonka SKUPINY_CIAR [[názov, [typ…]]…], TYPY (všetky za sebou), typCiary(kľúč), ciaryTypu(kľúč, cesty [{B, zav}], mierka, najviac) → {ciary: [[bod…]…], plochy: [[bod…]…]} | null (priveľa kúskov), opakovanie(kľúč) → dĺžka vzoru (0 = plná), podielCiary(kľúč) → koľko z dĺžky je čiarka, ukazka(kľúč, dĺžka) → to isté po vodorovnej čiare, jednostranna(kľúč) (značky má len na jednej strane).
import {odcitaj, plocha} from './rovina.js';

const BODKA = 0.6, ROH = 20 * Math.PI / 180;      // dĺžka bodky; ostrejší zlom cesty je roh, miernejší patrí oblúku
const kruh = (r, n = 12, y = 0) => Array.from({length: n + 1}, (_, i) => [Math.cos(i / n * 2 * Math.PI) * r, y + Math.sin(i / n * 2 * Math.PI) * r]);

// ── písmená jedným ťahom (výška 6, šírka 4, stred 0, 0)
const O = Array.from({length: 13}, (_, i) => [2 * Math.sin(i / 6 * Math.PI), 3 * Math.cos(i / 6 * Math.PI)]);
const PISMENA = {
  V: [[[-2, 3], [0, -3], [2, 3]]], K: [[[-2, -3], [-2, 3]], [[2, 3], [-2, -0.4]], [[-0.7, 0.7], [2, -3]]], D: [[[-2, -3], [-2, 3], [0.4, 3], [2, 1.4], [2, -1.4], [0.4, -3], [-2, -3]]], P: [[[-2, -3], [-2, 3], [1, 3], [2, 2.1], [2, 0.7], [1, -0.2], [-2, -0.2]]],
  S: [[[2, 2], [1, 3], [-1, 3], [-2, 2], [-2, 1], [-1, 0.2], [1, -0.2], [2, -1], [2, -2], [1, -3], [-1, -3], [-2, -2]]], N: [[[-2, -3], [-2, 3], [2, -3], [2, 3]]], T: [[[-2, 3], [2, 3]], [[0, 3], [0, -3]]], H: [[[-2, 3], [-2, -3]], [[2, 3], [2, -3]], [[-2, 0], [2, 0]]], O: [O], R: [[[-2, -3], [-2, 3], [1, 3], [2, 2.1], [2, 0.7], [1, -0.2], [-2, -0.2]], [[0.2, -0.2], [2, -3]]],
};
const slovo = t => ({w: t.length * 5.6 + 0.4, pismo: true, L: [...t].flatMap((c, i) => PISMENA[c].map(q => q.map(([x, y]) => [x + (i - (t.length - 1) / 2) * 5.6, y])))});
// ── značky v čiare: w = koľko miesta zaberú, L = čiary, P = vyplnené plochy (x po čiare, y doľava od nej)
const SIKMO = 1.8, blok = (d, y0, y1) => [[-d / 2, y0], [d / 2, y0], [d / 2, y1], [-d / 2, y1]];
const ZNAKY = {
  x: {w: 0, L: [[[-SIKMO, -SIKMO], [SIKMO, SIKMO]], [[-SIKMO, SIKMO], [SIKMO, -SIKMO]]]}, X: {w: 3.6, L: [[[-SIKMO, -SIKMO], [SIKMO, SIKMO]], [[-SIKMO, SIKMO], [SIKMO, -SIKMO]]]}, o: {w: 3.2, L: [kruh(1.6)]}, '•': {w: 0, P: [kruh(0.9, 10, 1).slice(0, -1)]},
  '|': {w: 0, L: [[[0, -1.6], [0, 1.6]]]}, "'": {w: 0, L: [[[0, 0], [0, -2.4]]]}, '/': {w: 0, L: [[[-1.4, -2], [1.4, 2]]]}, zem: {w: 5, L: [[[-2.5, 0], [2.5, 0]], [[0, 0], [0, -1.8]], [[-2, -1.8], [2, -1.8]], [[-1.3, -2.8], [1.3, -2.8]], [[-0.6, -3.8], [0.6, -3.8]]]},
  '///': {w: 0, dole: true, L: [-1.8, 0, 1.8].map(x => [[x, 0], [x - 2.6, -2.6]])}, svahD: {w: 0, L: [[[0, 0], [0, -6]]]}, svahK: {w: 0, L: [[[0, 0], [0, -3]]]},
  ...Object.fromEntries(['V', 'K', 'S', 'D', 'P', 'NN', 'VN', 'VO', 'T', 'H', 'DR'].map(t => [t, slovo(t)])),
};

export const SKUPINY_CIAR = [
  ['Základné', [
    ['plna', 'plná', 'viditeľné hrany a obrysy', []], ['ciarkovana', 'čiarkovaná', 'zakryté hrany, nad rezom', [12, -3]], ['bodkociarkovana', 'bodkočiarkovaná', 'osi, súmernosť, roviny rezov', [24, -3, 0, -3]], ['bodkovana', 'bodkovaná', 'časti, ktoré projekt nerieši', [0, -3]],
    ['dvojbodkociarkovana', 'dvojbodkočiarkovaná', 'susedné časti, hranica pozemku', [24, -3, 0, -3, 0, -3]], ['ciarkovanaKratka', 'čiarkovaná krátka', 'jemné zakryté hrany', [6, -3]], ['ciarkovanaDlha', 'čiarkovaná dlhá', 'pôvodný stav, vrstevnice', [24, -6]], ['ciarkovanaRiedka', 'čiarkovaná riedka', 'pomocné rozdelenie', [12, -18]],
    ['bodkociarkovanaKratka', 'bodkočiarkovaná krátka', 'osi malých prvkov', [12, -3, 0, -3]], ['trojbodkociarkovana', 'trojbodkočiarkovaná', 'zvláštny význam podľa legendy', [24, -3, 0, -3, 0, -3, 0, -3]], ['ciarkaCiarka', 'dlhá a krátka čiarka', 'ochranné pásmo, stavenisko', [18, -3, 6, -3]], ['ciarkaDveKratke', 'dlhá a dve krátke', 'hranica etapy, územia', [24, -3, 6, -3, 6, -3]],
    ['zalomena', 'so zalomením', 'prerušenie pohľadu alebo rezu', {tvar: 'lom', per: 70}], ['volnaRuka', 'voľnou rukou', 'prerušenie dreva a muriva', {tvar: 'ruka', per: 8}]]],
  ['Stavba', [
    ['hydroizolacia', 'hydroizolácia', 'izolácia proti vode', {tvar: 'bloky', per: 15, d: 7}], ['izolaciaCiara', 'izolácia všeobecne', 'tenká izolácia bez rozlíšenia', {tvar: 'bloky', per: 5, d: 2.5}], ['izolaciaViac', 'viacvrstvová izolácia', 'dve a viac vrstiev izolácie', {tvar: 'dvojrad', per: 15, d: 7.5}], ['folia', 'fólia, geotextília', 'separačná, drenážna a výstužná vrstva', {tvar: 'bloky', per: 18, d: 2}],
    ['parozabrana', 'parozábrana', 'parotesná vrstva v skladbe', [10, -2, 0, -1.4, 0, -2]], ['izolaciaMakka', 'minerálna vlna', 'tenká mäkká tepelná izolácia', {tvar: 'slucky', per: 4}], ['vlnovka', 'tvrdá izolácia', 'tenká tvrdá a kročajová izolácia', {tvar: 'cikcak', per: 4}],
    ['siet', 'zváraná sieť', 'výstužná sieť v reze', [6, '•']], ['dvojita', 'dvojitá', 'škára, potrubie, dilatácia', {tvar: 'dvojita', per: 2}], ['zvar', 'zvar', 'zvar na oceľovom prvku', [1.6, '|']], ['burane', 'búrané', 'búrané a rušené konštrukcie', [9, -2.2, 'X', -2.2]], ['oblacik', 'obláčik', 'zmena na výkrese', {tvar: 'oblacik', per: 7}]]],
  ['Terén', [
    ['teren', 'upravený terén', 'povrch terénu v reze', [9, '///', 9]], ['terenPovodny', 'pôvodný terén', 'rastlý terén pred úpravou v reze', [7, -2, 2.4, '///', 2.4, -2]], ['svah', 'svah', 'hrana svahu, čiarky dolu svahom', [1.6, 'svahD', 3.2, 'svahK', 1.6]], ['plot', 'plot drôtený', 'oplotenie zo siete a drôtu', [7, 'x', 7]], ['plotDreveny', 'plot drevený', 'latkové a doskové oplotenie', [3, "'", 3]],
    ['plotPlny', 'plot murovaný', 'plné oplotenie, múr', {tvar: 'dvojita', per: 12, prieky: true}], ['zivyPlot', 'živý plot', 'zeleň v rade', {tvar: 'retiazka', per: 4}], ['zabradlie', 'zábradlie', 'zábradlie a stĺpiky', [8, 'o']], ['stavenisko', 'záber staveniska', 'dočasný záber, zariadenie staveniska', [12, '/', 12]]]],
  ['Siete', [
    ['voda', 'vodovod', 'vodovod a prípojka', [16, -1.5, 'V', -1.5]], ['kanal', 'kanalizácia', 'jednotná kanalizácia', [16, -1.5, 'K', -1.5]], ['splasky', 'splašková', 'splašková kanalizácia', [16, -1.5, 'S', -1.5]], ['dazd', 'dažďová', 'dažďová kanalizácia', [16, -1.5, 'D', -1.5]], ['plyn', 'plynovod', 'plynovod a prípojka', [16, -1.5, 'P', -1.5]], ['nn', 'elektrina NN', 'nízke napätie', [18, -1.5, 'NN', -1.5]],
    ['vn', 'elektrina VN', 'vysoké napätie', [18, -1.5, 'VN', -1.5]], ['osvetlenie', 'verejné osvetlenie', 'kábel verejného osvetlenia', [18, -1.5, 'VO', -1.5]], ['telekom', 'telekomunikácie', 'oznamovacie a optické vedenie', [16, -1.5, 'T', -1.5]], ['teplo', 'teplovod', 'teplovod, horúcovod', [16, -1.5, 'H', -1.5]], ['drenaz', 'drenáž', 'drenážne potrubie', [18, -1.5, 'DR', -1.5]], ['uzemnenie', 'uzemnenie', 'zemniaci pás bleskozvodu', [14, -1, 'zem', -1]]]],
];
export const TYPY = SKUPINY_CIAR.flatMap(([, L]) => L);
const PODLA = new Map(TYPY.map(t => [t[0], t])), sirka = c => typeof c === 'string' ? ZNAKY[c].w : c === 0 ? BODKA : Math.abs(c), spolu = V => V.reduce((s, c) => s + sirka(c), 0);
export const typCiary = k => PODLA.get(k) || TYPY[0];
export const opakovanie = k => { const V = typCiary(k)[3]; return Array.isArray(V) ? spolu(V) : V.per; };
export const podielCiary = k => { const V = typCiary(k)[3]; return Array.isArray(V) && V.length ? V.reduce((s, c) => s + (typeof c === 'number' && c >= 0 ? sirka(c) : 0), 0) / spolu(V) : 1; };
export const jednostranna = k => { const V = typCiary(k)[3]; return Array.isArray(V) ? V.some(c => ["'", 'svahD', '•', 'zem'].includes(c)) : V.tvar === 'oblacik'; };

// ── tvary: dĺžka úseku L (mm pri mierke 1), zav = uzavretý úsek bez rohu → {L: [čiary], P: [plochy]} v súradniciach (po čiare, doľava)
const kusov = (L, per) => Math.max(1, Math.round(L / per)), rad = (n, f) => Array.from({length: n}, (_, i) => f(i));
const TVARY = {
  lom(L) { const n = kusov(L, 70), k = L / n; if (L < 8) return {L: [[[0, 0], [L, 0]]]}; return {L: [[[0, 0], ...rad(n, i => (i + 0.5) * k).flatMap(s => [[s - 2, 0], [s - 0.7, 4], [s + 0.7, -4], [s + 2, 0]]), [L, 0]]]}; },
  ruka(L) { const n = Math.max(6, Math.ceil(L * 1.5)); return {L: [rad(n + 1, i => { const s = i / n * L, u = Math.min(1, s / 2, (L - s) / 2); return [s, u * (0.45 * Math.sin(s * 0.8) + 0.3 * Math.sin(s * 0.33 + 1) + 0.18 * Math.sin(s * 2.1 + 2))]; })]}; },
  cikcak(L) { const n = Math.max(1, Math.round(L / 2)); return {L: [rad(n + 1, i => [L * i / n, i === 0 || i === n ? 0 : i % 2 ? 1.5 : -1.5])]}; },
  slucky(L) { const n = kusov(L, 4), k = L / n, m = 20; return {L: [rad(n * m + 1, i => { const f = i / m * 2 * Math.PI; return [i / m * k + k * 0.13 * Math.sin(2 * f), -2.2 * Math.cos(f)]; })]}; },
  retiazka(L) { const n = kusov(L, 4), k = L / n; return {L: rad(n, i => kruh(k / 2, 14).map(([x, y]) => [x + (i + 0.5) * k, y]))}; },
  oblacik(L) { const n = kusov(L, 7), k = L / n; return {L: [rad(n * 8 + 1, i => { const j = Math.min(n - 1, Math.floor(i / 8)), f = (i / 8 - j) * Math.PI; return [(j + 0.5) * k - Math.cos(f) * k / 2, -Math.sin(f) * 2.4]; })]}; },
  dvojita(L, zav, {prieky}) { const n = prieky ? kusov(L, 12) : 0; return {L: [[[0, 1], [L, 1]], [[0, -1], [L, -1]], ...rad(n ? n + 1 : 0, i => [[L * i / n, -1], [L * i / n, 1]])]}; },
  bloky(L, zav, {per, d}) { const n = zav ? kusov(L, per) : Math.max(1, Math.round((L - d) / per)), k = L / (zav ? n * per : n * per + d); return {L: [[[0, 0.9], [L, 0.9]], [[0, -0.9], [L, -0.9]]], P: rad(zav ? n : n + 1, i => blok(d * k, -0.9, 0.9).map(([x, y]) => [x + (i * per + d / 2) * k, y]))}; },
  dvojrad(L, zav, {per, d}) { const n = kusov(L, per), k = L / n / per; return {L: [1.8, 0, -1.8].map(y => [[0, y], [L, y]]), P: rad(n * 2, i => blok(d * k, i % 2 ? -1.8 : 0, i % 2 ? 0 : 1.8).map(([x, y]) => [x + (i + 0.5) * d * k, y]))}; },
};
// vzor z čiarok, medzier a značiek
function podlaVzoru(V, L, zav) {
  if (!V.length) return {L: [[[0, 0], [L, 0]]]}; const per = spolu(V), d0 = typeof V[0] === 'number' && V[0] >= 0 ? sirka(V[0]) : 0, n = zav ? kusov(L, per) : Math.max(0, Math.round((L - d0) / per)), out = {L: [], P: [], Z: []}; if (!n) return {L: [[[0, 0], [L, 0]]]};
  const k = L / (n * per + (zav ? 0 : d0)); let s = 0, od = null; const zatvor = () => { if (od != null && s > od) out.L.push([[od, 0], [s, 0]]); od = null; };
  for (let i = 0; i < n * V.length + (zav ? 0 : 1); i++) { const c = V[i % V.length], w = sirka(c) * k;
    if (typeof c === 'string') { if (w) zatvor(); out.Z.push({z: ZNAKY[c], s: s + w / 2}); } else if (c === 0) { zatvor(); out.L.push([[s + w / 2 - BODKA / 2, 0], [s + w / 2 + BODKA / 2, 0]]); } else if (c < 0) zatvor(); else if (od == null) od = s; s += w; }
  zatvor(); return out;
}
export const tvarCiary = (k, L, zav = false) => { const V = typCiary(k)[3]; return Array.isArray(V) ? podlaVzoru(V, L, zav) : TVARY[V.tvar](L, zav, V); };

// ── cesta → úseky medzi rohmi; oblúk (mierne zlomy) je jeden úsek, uzavretá cesta bez rohu sa opakuje dokola
function useky({B, zav}) {
  const P = B.filter((q, i) => i === 0 || Math.hypot(q[0] - B[i - 1][0], q[1] - B[i - 1][1]) > 1e-6); if (zav && P.length > 1 && Math.hypot(P[0][0] - P[P.length - 1][0], P[0][1] - P[P.length - 1][1]) < 1e-6) P.pop(); const n = P.length; if (n < 2) return [];
  const uhol = i => { const a = odcitaj(P[i], P[(i - 1 + n) % n]), b = odcitaj(P[(i + 1) % n], P[i]); return Math.abs(Math.atan2(a[0] * b[1] - a[1] * b[0], a[0] * b[0] + a[1] * b[1])); }, rohy = P.map((_, i) => i).filter(i => (zav || i > 0 && i < n - 1) && uhol(i) > ROH);
  if (!zav) { const R = [0, ...rohy, n - 1]; return R.slice(1).map((e, i) => ({P: P.slice(R[i], e + 1), zav: false})); }
  if (!rohy.length) return [{P: [...P, P[0]], zav: true}];
  return rohy.map((r, i) => { const e = rohy[(i + 1) % rohy.length] + (i + 1 === rohy.length ? n : 0); return {P: Array.from({length: e - r + 1}, (_, j) => P[(r + j) % n]), zav: false}; });
}
// miesto na ceste: s po nej, k doľava; čiara cez zlomy oblúka dostane aj jeho body
function naCeste({P, zav}, okolo) {      // okolo = ako blízko zlomu sa smer plynule mení (značka pri posune neskočí na smer vedľajšieho úseku)
  const D = [0]; for (let i = 1; i < P.length; i++) D.push(D[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); const L = D[D.length - 1], N = P.slice(1).map((q, i) => { const e = odcitaj(q, P[i]), l = D[i + 1] - D[i] || 1; return [e[0] / l, e[1] / l]; });
  const usek = s => { let a = 0, b = N.length - 1; while (a < b) { const m = (a + b + 1) >> 1; if (D[m] <= s) a = m; else b = m - 1; } return a; }, vrchol = i => { const u = N[Math.max(0, i - 1)], v = N[Math.min(N.length - 1, i)], x = -(u[1] + v[1]), y = u[0] + v[0], l = Math.hypot(x, y) || 1; return [x / l, y / l]; };
  const naUseku = i => N[zav ? (i + N.length) % N.length : i], priZlome = (u, v, t) => { const x = (u[0] + v[0]) / 2 * (1 - t) + u[0] * t, y = (u[1] + v[1]) / 2 * (1 - t) + u[1] * t, l = Math.hypot(x, y) || 1; return [x / l, y / l]; };
  const smer = s => { const i = usek(Math.max(0, Math.min(L, s))), u = N[i], l = D[i + 1] - D[i], h = Math.min(okolo, l / 2), a = s - D[i], b = D[i + 1] - s, pred = naUseku(i - 1), za = naUseku(i + 1); return pred && a < h ? priZlome(u, pred, Math.max(0, a / h)) : za && b < h ? priZlome(u, za, Math.max(0, b / h)) : u; };
  const bod = ([s, k]) => { const i = usek(Math.max(0, Math.min(L, s))), u = N[i], d = s - D[i], v = k ? smer(s) : u; return [P[i][0] + u[0] * d - v[1] * k, P[i][1] + u[1] * d + v[0] * k]; };
  return {L, zav, bod, smer, ciara(Q) { const out = [bod(Q[0])]; for (let i = 1; i < Q.length; i++) { const [a, b] = [Q[i - 1], Q[i]]; if (b[0] > a[0]) for (let j = usek(a[0]) + 1; j < P.length - 1 && D[j] < b[0] - 1e-9; j++) if (D[j] > a[0] + 1e-9) { const k = a[1] + (b[1] - a[1]) * (D[j] - a[0]) / (b[0] - a[0]), n = vrchol(j); out.push([P[j][0] + n[0] * k, P[j][1] + n[1] * k]); } out.push(bod(b)); } return out; }};
}
export function ciaryTypu(k, cesty, mierka, najviac = 20000) {
  const C = cesty.flatMap(c => useky(c).map(u => ({...naCeste(u, 2 * mierka), von: c.zav && plocha(c.B) < 0 ? -1 : 1}))), per = opakovanie(k) * mierka, V = typCiary(k)[3], casti = Array.isArray(V) ? V.length : {slucky: 20, ruka: 12, oblacik: 8, retiazka: 14}[V.tvar] || 4; if (per && C.reduce((s, c) => s + c.L, 0) / per * casti > najviac) return null;
  const out = {ciary: [], plochy: []}, m = q => q.map(([s, y]) => [s * mierka, y * mierka]);
  for (const c of C) { if (c.L < 1e-6) continue; const T = tvarCiary(k, c.L / mierka, c.zav), zn = V.tvar === 'oblacik' ? c.von : 1, o = zn < 0 ? q => q.map(([s, y]) => [s, -y]) : q => q; for (const q of T.L) out.ciary.push(c.ciara(o(m(q)))); for (const q of T.P || []) out.plochy.push(c.ciara([...m(q), m(q)[0]]).slice(0, -1));
    // značky: písmená vždy čitateľné zľava doprava, čiarky terénu vždy nadol; ostatné v smere kreslenia (vpravo od neho)
    for (const {z, s} of T.Z || []) { const u = c.smer(s * mierka), obrat = (z.pismo || z.dole) && (u[0] < -1e-9 || Math.abs(u[0]) < 1e-9 && u[1] < 0) ? -1 : 1, S = c.bod([s * mierka, 0]), b = ([x, y]) => { const p = x * obrat * mierka, q = y * obrat * mierka; return [S[0] + u[0] * p - u[1] * q, S[1] + u[1] * p + u[0] * q]; }; for (const q of z.L || []) out.ciary.push(q.map(b)); for (const q of z.P || []) out.plochy.push(q.map(b)); } }
  return out;
}
export const ukazka = (k, L) => ciaryTypu(k, [{B: [[0, 0], [L, 0]], zav: false}], 1);
