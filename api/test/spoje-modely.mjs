// Vymyslené modely na skúšky spojov: valbová strecha na väzníkoch, sedlo s krokvami, drevodom na dve podlažia so stropom. Rozmery nie sú zo žiadnej zákazky.
// Vlastník: tento súbor; zvonka valba(), sedlo(volby), drevodom(casti) (casti = moduly drevodomu, keď v appke sú), plnaVazba(casti), zmes(m) → {V, T}, steny(L, B, pom), kopia.
import {predvolenyTyp, drevaModelu} from '../../app/model/dreva.js';
import {telesaModelu} from '../../app/model/kolizie.js';
import {navrhKrovu} from '../../app/zakazka/kreslenieKrovu.js';
import {osadStrechu} from '../../app/model/odkvap.js';
import {platneRezivo} from '../../app/model/delenie.js';

export const kopia = x => JSON.parse(JSON.stringify(x)), KAM = {pd: 'p1', hl: 'h1'};
const stena = (id, a, b, x = {}) => ({id, typ: 'stena', ...KAM, a, b, t: 300, v: 2755, ref: 'os', pom: {s: 145, v: 45}, ...x});
export const steny = (L, B, x) => { const t = 150; return [['s1', [t, t], [L - t, t]], ['s2', [L - t, t], [L - t, B - t]], ['s3', [L - t, B - t], [t, B - t]], ['s4', [t, B - t], [t, t]]].map(([id, a, b]) => stena(id, a, b, x)); };
const zaklad = (L, B, hrany, x) => { const m = {podlazia: [{id: 'p1', n: '1.NP', z: 0, h: 2800}], hladiny: [{id: 'h1', n: 'Hladina 1', vid: true, zam: false}], rezivo: platneRezivo(), typy: [], prvky: [...steny(L, B, x), {id: 'r1', typ: 'strecha', ...KAM, body: [[0, 0], [L, 0], [L, B], [0, B]], hrany, presah: 500, uloz: 'sp', dz: 0}]}; return m; };
const kresli = m => (druh, pred, a, b, K, roz) => { const N = navrhKrovu(druh, m, K ? [a, b] : [a], K || b, {pred, roz, koniec: false}, KAM); m.typy = N.typy; m.prvky = N.platne(); };
// valba: nosné a skrátené väzníky, nárožné, námetky z oboch strán, krokvičky a nárožné krokvy
export function valba(L = 18000, B = 11000) {
  const m = zaklad(L, B, [0, 1, 2, 3].map(() => ({d: 'sklon', u: 35}))); m.typy = [predvolenyTyp('vaznik'), predvolenyTyp('vaznik', 'N'), predvolenyTyp('vaznik', 'PN'), predvolenyTyp('krov', 'KR'), predvolenyTyp('krov', 'NK'), predvolenyTyp('panel', 'W')]; osadStrechu(m, m.prvky[4]); const kres = kresli(m);
  for (const [x0, zn] of [[0, 1], [L, -1]]) { const X = d => x0 + zn * d; kres('vaznik', 'V', [X(2300), 0], [X(2300), B]); kres('vaznik', 'V', [X(3300), 0], [X(3300), B]); for (const [y0, zy] of [[0, 1], [B, -1]]) kres('vaznik', 'PN', [X(3000), y0 + zy * 3000], [X(0), y0]);
    kres('vaznik', 'N', [X(0), 1000], [X(3000), 1000], [X(0), B - 1000], 1000); for (const d of [1000, 2000]) { kres('vaznik', 'N', [X(d), 0], [X(d), 3000]); kres('vaznik', 'N', [X(d), B], [X(d), B - 3000]); }
    for (const [y0, zy] of [[0, 1], [B, -1]]) kres('krov', 'NK', [X(3400), y0 + zy * 3400], [X(5500), y0 + zy * 5500]); for (const y of [4045, 5045, 6045]) kres('krov', 'KR', [X(2100), y], [X(7000), y]); }
  kres('vaznik', 'V', [4300, 0], [4300, B], [L - 4300, 0], 1000); return m;
}
// sedlo: krokvy na pomúrnici (s × v), rad po metri
export function sedlo({L = 8000, B = 7000, u = 35, pom = {s: 145, v: 45}} = {}) { const m = zaklad(L, B, [{d: 'sklon', u}, {d: 'stit', u}, {d: 'sklon', u}, {d: 'stit', u}], {pom}); m.typy = [predvolenyTyp('krov')]; osadStrechu(m, m.prvky[4], 'krokva'); kresli(m)('krov', 'K', [500, 0], [500, B], [L - 500, 0], 1000); return m; }
export const rad = kresli;
export function zmes(m) { const pod = id => m.podlazia.find(x => x.id === id) || m.podlazia[0]; return {V: drevaModelu(m.prvky, m.typy, m.podlazia), T: telesaModelu(m.prvky, id => pod(id).z)}; }

// drevodom: dve podlažia (obvod DS1, vnútorné DS3 a DS2), dvere, strop medzi nimi; vrch prízemia a strop sú na seba
export function drevodom({ocislujSteny}, {strop = true, L = 9000, B = 7000} = {}) {
  const k = 70, h = 2800, hs = strop ? 262 : 0, ds = (id, a, b, pd, tid = 'DS1', x = {}) => stena(id, a, b, {pd, tid, t: tid === 'DS2' ? 120 : 140, v: h, pom: null, ...x});
  const m = {podlazia: [{id: 'p1', n: '1.NP', z: 0, h}, {id: 'p2', n: '2.NP', z: h + hs, h}], hladiny: [{id: 'h1', n: 'Hladina 1', vid: true, zam: false}], rezivo: platneRezivo(), typy: [], prvky: ['p1', 'p2'].flatMap((pd, i) => [ds(`s${i}1`, [k, k], [L - k, k], pd, 'DS1', {otvory: [{id: 'o1', d: 'dvere', s: 2500, w: 1000, p: 0, h: 2100}]}), ds(`s${i}2`, [L - k, k], [L - k, B - k], pd), ds(`s${i}3`, [L - k, B - k], [k, B - k], pd), ds(`s${i}4`, [k, B - k], [k, k], pd), ds(`s${i}5`, [4500, k], [4500, B - k], pd, 'DS3')])};
  if (strop) m.prvky.push({id: 'st1', typ: 'strop', ...KAM, body: [[0, 0], [L, 0], [L, B], [0, B]], u: 90, tid: 'ST1'}); ocislujSteny(m.prvky, m.typy); return m;
}
