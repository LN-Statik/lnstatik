// Vymyslené valbové strechy s väzníkmi: rad celých väzníkov a valbové konce tak, ako ich ponúkne appka (nárožné, námetky, vejár, krokvičky). Žiadne údaje zákaziek.
// Vlastník: tento súbor; zvonka valbovyKoniec({X, Y, u (sklon alebo sklony štyroch strán), uloz: 'sp' | 'hp', dz (zdvih strechy nad uložením), v (výšky štyroch stien), odkvapy (výšky odkvapov štyroch strán nad uložením), prvy, typy}) → model {podlazia, hladiny, typy, prvky}; tvary(m) → drevá.
import {drevaModelu, predvolenyTyp} from '../../app/model/dreva.js';
import {osadStrechu, nastavVyskuStrany} from '../../app/model/odkvap.js';
import {navrhKrovu} from '../../app/zakazka/kreslenieKrovu.js';
import {ponukaValby} from '../../app/zakazka/ponukyKrovu.js';

const KAM = {pd: 'p1', hl: 'h1'}; export const tvary = m => drevaModelu(m.prvky, m.typy, m.podlazia);
export function valbovyKoniec({X = 14000, Y = 8000, u = 30, uloz = 'sp', dz = 0, v = [], presah = 500, prvy = 2400, typy = [], odkvapy = null, o = {}} = {}) {
  const S = [[150, 150], [X - 150, 150], [X - 150, Y - 150], [150, Y - 150]], sklon = i => Array.isArray(u) ? u[i] : u;
  const m = {podlazia: [{id: 'p1', n: '1.NP', z: 0, h: 2800}], hladiny: [{id: 'h1', n: 'Hladina 1', vid: true, zam: false}], typy: JSON.parse(JSON.stringify(typy)), prvky: S.map((a, i) => ({id: 's' + (i + 1), typ: 'stena', ...KAM, a, b: S[(i + 1) % 4], t: 300, v: v[i] || 2755, ref: 'os', pom: {s: 145, v: 45}}))};
  const r = {id: 'r1', typ: 'strecha', ...KAM, body: [[0, 0], [X, 0], [X, Y], [0, Y]], hrany: S.map((_, i) => ({d: 'sklon', u: sklon(i)})), presah, uloz, dz: 0}; m.prvky.push(r); osadStrechu(m, r, uloz); r.dz += dz; if (odkvapy) odkvapy.forEach((e, i) => { if (e) nastavVyskuStrany(m, r, i, e); });
  if (!m.typy.some(t => /^V\d/.test(t.id))) m.typy.push(predvolenyTyp('vaznik'));
  const rad = navrhKrovu('vaznik', m, [[prvy, 0], [prvy, Y]], [X - prvy, Y / 2], {pred: 'V', roz: 1000, koniec: true}, KAM); m.typy = rad.typy; m.prvky = rad.platne();
  const P = ponukaValby(m, {roh: 1200, roz: 900, vejar: true, krokvicky: true, narozna: false, ...o}, KAM); if (P) { m.typy = P.typy; m.prvky = P.prvky; } return m;
}
