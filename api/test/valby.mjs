// Vymyslené valbové strechy s väzníkmi: rad celých väzníkov a valbové konce tak, ako ich ponúkne appka (nárožné, námetky, vejár, krokvičky). Žiadne údaje zákaziek.
// Vlastník: tento súbor; zvonka valbovyKoniec({X, Y, u (sklon alebo sklony štyroch strán), uloz: 'sp' | 'hp', dz (zdvih strechy nad uložením), v (výšky štyroch stien), odkvapy (výšky odkvapov štyroch strán nad uložením), prvy, typy}) → model {podlazia, hladiny, typy, prvky}; tvary(m) → drevá, domL(typy, prvky) → dom v tvare L s úžľabím z rohu [7000, 7000], sklon 30° dookola (bez krovu), osadena(m) → ten istý model so strechou osadenou na steny.
import {drevaModelu, predvolenyTyp} from '../../app/model/dreva.js';
import {osadStrechu, nastavVyskuStrany} from '../../app/model/odkvap.js';
import {navrhKrovu} from '../../app/zakazka/kreslenieKrovu.js';
import {doplnModel} from '../../app/projekt/model.js';
import {doplnValbu} from './valbove-konce.mjs';

const KAM = {pd: 'p1', hl: 'h1'}; export const tvary = m => drevaModelu(m.prvky, m.typy, m.podlazia);
export function valbovyKoniec({X = 14000, Y = 8000, u = 30, uloz = 'sp', dz = 0, v = [], presah = 500, prvy = 2400, typy = [], odkvapy = null, o = {}} = {}) {
  const S = [[150, 150], [X - 150, 150], [X - 150, Y - 150], [150, Y - 150]], sklon = i => Array.isArray(u) ? u[i] : u;
  const m = {podlazia: [{id: 'p1', n: '1.NP', z: 0, h: 2800}], hladiny: [{id: 'h1', n: 'Hladina 1', vid: true, zam: false}], typy: JSON.parse(JSON.stringify(typy)), prvky: S.map((a, i) => ({id: 's' + (i + 1), typ: 'stena', ...KAM, a, b: S[(i + 1) % 4], t: 300, v: v[i] || 2755, ref: 'os', pom: {s: 145, v: 45}}))};
  const r = {id: 'r1', typ: 'strecha', ...KAM, body: [[0, 0], [X, 0], [X, Y], [0, Y]], hrany: S.map((_, i) => ({d: 'sklon', u: sklon(i)})), presah, uloz, dz: 0}; m.prvky.push(r); osadStrechu(m, r, uloz); r.dz += dz; if (odkvapy) odkvapy.forEach((e, i) => { if (e) nastavVyskuStrany(m, r, i, e); });
  if (!m.typy.some(t => /^V\d/.test(t.id))) m.typy.push(predvolenyTyp('vaznik'));
  const rad = navrhKrovu('vaznik', m, [[prvy, 0], [prvy, Y]], [X - prvy, Y / 2], {pred: 'V', roz: 1000, koniec: true}, KAM); m.typy = rad.typy; m.prvky = rad.platne();
  const P = doplnValbu(m, {roh: 1200, roz: 900, vejar: true, krokvicky: true, narozna: false, ...o}, KAM); if (P) { m.typy = P.typy; m.prvky = P.prvky; } return m;
}
export const osadena = m => { osadStrechu(m, m.prvky.find(p => p.typ === 'strecha'), 'sp'); return m; };
export const domL = (typy = [], prvky = []) => { const S = [[150, 150], [11850, 150], [11850, 6850], [6850, 6850], [6850, 11850], [150, 11850]]; return doplnModel({model: {podlazia: [{id: 'p1', n: '1.NP', z: 0, h: 2800}], hladiny: [{id: 'h1', n: 'Hladina 1', vid: true, zam: false}], typy, prvky: [...S.map((a, i) => ({id: 's' + (i + 1), typ: 'stena', ...KAM, a, b: S[(i + 1) % 6], t: 300, v: 2755, ref: 'os', pom: {s: 145, v: 45}})), {id: 'r1', typ: 'strecha', ...KAM, body: [[0, 0], [12000, 0], [12000, 7000], [7000, 7000], [7000, 12000], [0, 12000]], hrany: S.map(() => ({d: 'sklon', u: 30})), presah: 500, uloz: 'sp', dz: 0}, ...prvky]}}).model; };
