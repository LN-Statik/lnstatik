// Pôdorys detailu rohu alebo styku: kde leží každý kus, na čom držia dosky a kam sa dá dostať izolácia. Stena, ktorá ide cez roh (priebežná), je vodorovne dole s vnútorným lícom hore, druhá na ňu dosadá zhora; mm, y nahor.
//   Kreslí sa podľa neho mriežka spôsobov (vzoryStien.js) aj okno detailu (app/detail/).
// Vlastník: tento súbor (čistý výpočet); zvonka podorysDetailu(druh, K, [typ steny 1, typ steny 2]) → {kusy: [{…kus z detailSteny.js, st, x0, y0, x1, y1}…], naPlan: {1, 2}(po stene, v hrúbke) → [x, y], zPlanu: {1, 2}(x, y) → [po stene, v hrúbke], steny: {1, 2: {x0, y0, x1, y1} (bez dĺžky – len hrúbka a začiatok)}},
//   miery(typ, hrúbka druhej steny) → vstup pre zostav, doskyDetailu(druh, K, T) → [{co (ktorá doska), mm (koľko dreva je pod jej okrajom), ok, x, y, vodorovne}…], dutiny(druh, K, T) → [{x0, y0, x1, y1, kde: 'zvonka' | 'nikde'}…] (miesta, kam sa izolácia zvnútra nedá vložiť).
import {zostav} from './detailSteny.js';

const E = 0.5, VZDIALENE = 400, NAJMENSIA = 15;      // mm; tak ďaleko za detailom je už bežná stena; užšia škára nie je dutina
export const miery = (T, t2) => ({b: T.b, h: T.h, roh: T.roh, tn: T.tn, t2});
export function podorysDetailu(druh, K, [A, B]) {
  const os = druh === 'styk' ? -B.h / 2 : 0, naPlan = {1: (s, v) => [s, v], 2: (s, v) => [os + v, A.h + s]}, zPlanu = {1: (x, y) => [x, y], 2: (x, y) => [y - A.h, x - os]};
  const kusy = [1, 2].flatMap(st => zostav(K, st, st === 1 ? miery(A, B.h) : miery(B, A.h)).map(q => { const [x0, y0] = naPlan[st](q.od, q.v0), [x1, y1] = naPlan[st](q.od + q.w, q.v1); return {...q, st, x0, y0, x1, y1}; }));
  return {kusy, naPlan, zPlanu, os};
}

// koľko dreva je pod okrajom dosky, ktorá sa končí v mieste s a ide smerom zn; pri líci v (0 = vonkajšie). Ležaté rozpery platia, ak líca dosahujú
function podDoskou(P, st, s, zn, v) {
  const Q = P.kusy.filter(q => q.st === st && Math.abs(v ? q.v1 - v : q.v0) < E), stoji = Q.filter(q => q.co !== 'rozpery' && q.co !== 'odrezky').map(q => [q.od, q.od + q.w]).filter(([a, b]) => zn > 0 ? a <= s + E && b > s + E : b >= s - E && a < s - E).map(([a, b]) => zn > 0 ? b - s : s - a);
  return stoji.length ? Math.max(...stoji) : Q.some(q => q.co === 'rozpery') ? 'rozpery' : 0;
}
export function doskyDetailu(druh, K, [A, B]) {
  const P = podorysDetailu(druh, K, [A, B]), polozka = (co, st, s, zn, v, uz) => { const mm = podDoskou(P, st, s, zn, v), [x, y] = P.naPlan[st](s, v); return {co, mm, ok: mm === 'rozpery' || mm >= uz - E, x, y, zn, vodorovne: st === 1}; };
  const maB = P.kusy.some(q => q.st === 2), dosad = (co, v) => maB ? [polozka(co, 2, 0, 1, v, B.uz)] : [];
  return druh === 'roh' ? [polozka('zvnútra, stena cez roh', 1, B.h, 1, A.h, A.uz), ...dosad('zvnútra, dosadajúca', B.h), polozka('zvonka, stena cez roh', 1, 0, 1, 0, A.uz), ...dosad('zvonka, dosadajúca', 0)]
    : [polozka('priebežná, vľavo', 1, -B.h / 2, -1, A.h, A.uz), polozka('priebežná, vpravo', 1, B.h / 2, 1, A.h, A.uz), ...dosad('dosadajúca, vľavo', 0), ...dosad('dosadajúca, vpravo', B.h)];
}

// dutiny v priebežnej stene pri detaile: sieť políčok medzi hranami dreva, zaplaví sa od miest, kam sa dá zvnútra
export function dutiny(druh, K, [A, B]) {
  const P = podorysDetailu(druh, K, [A, B]), L = P.kusy.filter(q => q.st === 1 && q.co === 'stlpik'), t = [druh === 'roh' ? 0 : -B.h / 2, druh === 'roh' ? B.h : B.h / 2], kraj0 = druh === 'roh' ? 0 : Math.min(t[0], ...L.map(q => q.od)) - VZDIALENE, kraj1 = Math.max(t[1], ...L.map(q => q.od + q.w)) + VZDIALENE;
  const hrany = Q => [...new Set(Q.map(v => Math.round(v * 10) / 10))].sort((a, b) => a - b), X = hrany([kraj0, kraj1, ...t, ...L.flatMap(q => [q.od, q.od + q.w])]).filter(x => x >= kraj0 && x <= kraj1), Y = hrany([0, A.h, ...L.flatMap(q => [q.v0, q.v1])]);
  const nx = X.length - 1, ny = Y.length - 1, stred = (Z, i) => (Z[i] + Z[i + 1]) / 2, plne = (i, j) => L.some(q => stred(X, i) > q.od && stred(X, i) < q.od + q.w && stred(Y, j) > q.v0 && stred(Y, j) < q.v1), kl = (i, j) => i * ny + j;
  const zaplav = Z => { const S = new Set(), F = Z.filter(([i, j]) => !plne(i, j)); while (F.length) { const [i, j] = F.pop(); if (i < 0 || j < 0 || i >= nx || j >= ny || S.has(kl(i, j)) || plne(i, j)) continue; S.add(kl(i, j)); F.push([i + 1, j], [i - 1, j], [i, j + 1], [i, j - 1]); } return S; };
  const stlpce = Array.from({length: nx}, (_, i) => i), dnu = zaplav([...stlpce.filter(i => stred(X, i) < t[0] || stred(X, i) > t[1]).map(i => [i, ny - 1]), ...Array.from({length: ny}, (_, j) => [nx - 1, j]), ...(druh === 'styk' ? Array.from({length: ny}, (_, j) => [0, j]) : [])]), von = zaplav(stlpce.map(i => [i, 0]));
  const hotove = new Set(dnu), out = []; for (const i of stlpce) for (let j = 0; j < ny; j++) { if (hotove.has(kl(i, j)) || plne(i, j)) continue; const S = zaplav([[i, j]]), C = [...S].map(k => [Math.floor(k / ny), k % ny]); S.forEach(k => hotove.add(k)); const q = {x0: Math.min(...C.map(c => X[c[0]])), x1: Math.max(...C.map(c => X[c[0] + 1])), y0: Math.min(...C.map(c => Y[c[1]])), y1: Math.max(...C.map(c => Y[c[1] + 1])), kde: von.has(kl(i, j)) ? 'zvonka' : 'nikde'}; if (q.x1 - q.x0 >= NAJMENSIA && q.y1 - q.y0 >= NAJMENSIA) out.push(q); }
  return out;
}
