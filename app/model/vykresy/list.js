// Celý list ako vrstvy tvarov v poradí kreslenia – jediný zdroj pre obrazovku aj PDF. Pohľady sa počítajú len pri zmene toho, od čoho závisia (model, mierka, výrez, vzhľad); posun po liste nič neprepočíta.
//   vrstva {id, typ: 'ram' | 'pohlad' | 'kresba' | 'tabulka' | 'peciatka', o: [x, y] (kam sa tvary posunú), T: [tvary], orezane? + orez? ({r: [x0, y0, x1, y1], kruh} – tvary vnútri výrezu), ram: [x0, y0, x1, y1] (na papieri; na výber a miesto), obsah? a vyrez? (pohľad: tvaryPohladu a výrez v rovine), chyba?, stratena?, pomocna? (pomocná čiara – len na obrazovke), bunky?}
// Vlastník: tento súbor (čistý výpočet); zvonka skladac({retaze}) → {model(m, spoje?) – nastaví model a výsledok výpočtu spojov, Z() – zdroj, list({V, l, projekt}) → [vrstvy], obsah(V, v) → tvaryPohladu, okolieKot(V, v) → [vľavo, dole, vpravo, hore] (o koľko mm papiera vyčnievajú kóty pohľadu), novyList() – pred prepnutím na iný list}, nazovPohladu(Z, v) – automatický názov, mierkyListu(l) → [m…] (prvá = hlavná: tá, v ktorej je najviac pohľadov okrem detailov).
import {jeKresba, odSpodku} from '../kresba.js';
import {zdroj, klucModelu, menoPrvku} from './zdroj.js';
import {tvaryPohladu, tvaryNavrchu, vyrezPohladu, orezava} from './pohlad.js';
import {tvaryKresby, tvaryPomocnej, zListu, hrubka, PAPIER} from './kresbaListu.js';
import {sCislami} from '../koty.js';
import {podlaModelu} from './body.js';
import {tvaryRamu, peciatka, nadpis, hodnotyPolia, textMierok} from './peciatka.js';
import {tvaryTabulky} from './tabulka.js';
import {plochyListu, menoPlochy} from './doskyListu.js';
import {popisVrstvy} from '../skladba.js';
import {em, sirka} from './pismo.js';
import {zmensi, obal, text, cesta, spoj, obdlznik} from './tvary.js';

const POD = 3.5, STRATENA = '#D22F27';      // mm: medzera medzi pohľadom (a jeho kótami) a názvom; farba kóty, ktorej bod v modeli už nie je
export function nazovPohladu(Z, v) {
  if (v.det) return 'Detail ' + v.det.p; if (v.druh === '3d') return '3D pohľad'; if (v.druh === 'prvok') { if (v.dosky) { const p = plochyListu(Z).find(q => q.id === v.prvok && q.strana === v.dosky); return p ? menoPlochy(p) + ' – ' + popisVrstvy(p.v) : 'Opláštenie'; } const x = Z.telesa().krov.find(q => q.p.id === v.prvok); return x ? menoPrvku(x) : 'Prvok'; }
  const P = Z.pd(v.pd), S = Z.podlazia(), jeho = S.find(q => q.pd === P); if (v.rez < 0) return 'Základy' + (S.filter(q => q.zaklady != null).length > 1 ? ' – ' + P.n : ''); if (v.rez == null && jeho && jeho.strop && !jeho.krov && !v.skry.includes('sdoska')) return 'Strop nad ' + P.n; return v.rez == null && jeho && jeho.krov && !['vaznik', 'krov', 'strecha'].every(k => v.skry.includes(k)) ? 'Pôdorys krovu' + (S.filter(q => q.krov).length > 1 ? ' – ' + P.n : '') : 'Pôdorys ' + P.n;
}
export function mierkyListu(l) { const P = l.prvky.filter(p => p.typ === 'pohlad' && p.druh !== '3d'), hl = P.filter(p => !p.det).map(p => p.m), n = m => hl.filter(q => q === m).length, M = [...new Set((hl.length ? hl : P.map(p => p.m)))].sort((a, b) => n(b) - n(a)); return [...M.slice(0, 1), ...[...new Set(P.map(p => p.m))].filter(m => m !== M[0]).sort((a, b) => b - a)]; }
const vMiestach = (o, [x, y]) => o && [o[0] + x, o[1] + y, o[2] + x, o[3] + y];

export function skladac({retaze = null} = {}) {
  let Z = null, kluc = null; const pamat = new Map();      // id pohľadu alebo tabuľky → {k (od čoho tvary závisia), O}
  // detaily pohľadu v z listu l – aj tie, ktoré sú na inom liste
  const detaily = (V, l, v) => V.listy.flatMap(q => q.prvky.filter(p => p.typ === 'pohlad' && p.det && p.c && p.det.z === v.id && (p.det.l || q.id) === l.id)).map(p => ({p: p.det.p, c: p.c, kruh: !!p.kruh}));
  const raz = (id, k, f) => { const je = pamat.get(id); if (je && je.k === k) return je.O; const O = f(); pamat.set(id, {k, O}); return O; };
  function obsah(V, v) { const {o, n, posl, c, kruh, det, rm, koty, ...bez} = v, k = JSON.stringify([bez, V.ciary, V.pismo, v.druh === '3d' && c]); return raz(v.id, k, () => tvaryPohladu(Z, V, v)); }
  function vrstvaPohladu(V, l, v, K) {
    const O = obsah(V, v); if (O.chyba) { const r = v.posl || [l.s / 2 - 40, l.v / 2 - 20, l.s / 2 + 40, l.v / 2 + 20]; return {id: v.id, typ: 'pohlad', o: [0, 0], ram: r, chyba: O.chyba, T: [cesta([obdlznik(r)], {zav: true, w: V.ciary[0], f: STRATENA, vz: [2, 1.5]}), text(O.chyba, [(r[0] + r[2]) / 2, (r[1] + r[3]) / 2 - 1], em(V.pismo[0]), {zar: 'stred', f: STRATENA})]}; }
    const vyrez = vyrezPohladu(O.G, v), navrchu = tvaryNavrchu(O.G, V, v, vyrez, {retaze, detaily: detaily(V, l, v)}), c = vyrez.map(q => q / v.m), ram = vMiestach(c, v.o), T = navrchu.slice(), vrstva = {id: v.id, typ: 'pohlad', o: v.o, T, orezane: O.T, orez: orezava(v) ? {r: c, kruh: !!v.kruh} : null, ram, obsah: O, vyrez};
    if (v.n !== false) { const meno = v.n || nazovPohladu(Z, v), mier = v.druh === '3d' ? '' : textMierok([v.m]), e1 = em(V.pismo[1]), e0 = em(V.pismo[0]), s1 = sirka(meno, e1, 600), s = s1 + (mier ? 3 + sirka(mier, e0) : 0), x0 = (c[0] + c[2]) / 2 - s / 2;
      const dolu = K.filter(q => q.pohlad === v.id && q.ram[0] < ram[2] && q.ram[2] > ram[0]).reduce((y, q) => Math.min(y, q.ram[1] - v.o[1]), Math.min(c[1], (obal(navrchu) || c)[1])), y = dolu - POD - V.pismo[1]; vrstva.nazov = [text(meno, [x0, y], e1, {rez: 600}), ...(mier ? [text(mier, [x0 + s1 + 3, y], e0)] : [])]; T.push(...vrstva.nazov); }
    vrstva.cely = vMiestach(spoj(c, obal(T)), v.o); return vrstva;
  }
  return {
    model(m, spoje = null) { const k = klucModelu(m); if (k !== kluc) { kluc = k; Z = zdroj(m); pamat.clear(); } else Z.m = m; if (Z.spoje !== spoje) { Z.spoje = spoje; pamat.clear(); } return Z; },
    Z: () => Z, obsah, okolieKot(V, v) { if (!v.koty) return [0, 0, 0, 0]; const G = Z.geometria(v), c = vyrezPohladu(G, v), o = obal(tvaryNavrchu(G, V, v, c, {retaze})); return o ? [c[0] / v.m - o[0], c[1] / v.m - o[1], o[2] - c[2] / v.m, o[3] - c[3] / v.m].map(q => Math.max(0, q)) : [0, 0, 0, 0]; }, novyList() { pamat.clear(); },      // iný list má pohľady s tými istými id
    list({V, l, projekt}) {
      const pohlady = l.prvky.filter(p => p.typ === 'pohlad'), H = hodnotyPolia({V, l, projekt, mierky: mierkyListu(l)});
      const vsetky = l.prvky.filter(jeKresba).sort(odSpodku).map(p0 => { const v = p0.pd && pohlady.find(q => q.id === p0.pd), G = v && Z.geometria(v), {p, stratena: bod} = v ? podlaModelu(G, p0) : {p: p0, stratena: false}, r = v || PAPIER; return {p, v, r, stratena: bod || !!p0.e && Z.oznac(p0.e) == null, q: zListu(p, r.m, V)}; });
      const koty = [...new Set(vsetky.map(x => x.r))].flatMap(r => sCislami(vsetky.filter(x => x.r === r && x.p.typ === 'kota').map(x => x.q), sirka)), hore = new Map(koty.map(q => [q.id, q.hore]));      // čísla kót v jednom rade sa neprekrývajú
      const K = vsetky.map(({p, v, r, stratena, q}) => { const f = stratena ? STRATENA : p.farba, pomocna = p.typ === 'pomocna', T = zmensi(pomocna ? tvaryPomocnej(p, r, l, V) : tvaryKresby(hore.get(p.id) ? {...q, hore: hore.get(p.id)} : q, r.m, {w: hrubka(p, V), f, tenka: V.ciary[0]}), r.m);
        if (stratena) T.filter(q => q.t != null).forEach(q => { q.t += ' ?'; }); return {id: p.id, typ: 'kresba', o: r.o, T, ram: vMiestach(obal(T), r.o), pohlad: v ? v.id : null, stratena, pomocna, p}; }).filter(w => w.ram);      // čiara, ktorá pri kreslení ešte nemá dĺžku, nič neukáže
      const P = pohlady.map(v => vrstvaPohladu(V, l, v, K)), B = l.prvky.filter(p => p.typ === 'tabulka').map(p => { const t = raz(p.id, JSON.stringify([p.druh, p.pd, V.ciary, V.pismo]), () => tvaryTabulky(Z, V, p)); return {id: p.id, typ: 'tabulka', o: [p.x, p.y], T: t.T, ram: [p.x, p.y - t.v, p.x + t.s, p.y]}; }), pec = peciatka(V, l, H);
      return [{id: 'ram', typ: 'ram', o: [0, 0], T: [...tvaryRamu(V, l), ...(l.nadpis ? nadpis(l, H) : [])], ram: [0, 0, l.s, l.v]}, ...P, ...K, ...B, ...(pec ? [{id: 'peciatka', typ: 'peciatka', o: [0, 0], T: pec.T, ram: pec.ram, bunky: pec.bunky}] : [])];
    },
  };
}
