// Riadky panela pre prah, preklad, priečku, rozperu (kľúč priecnik), diagonálu a voľný kus steny: nastavenia nástroja a vybratého kusu (rovnaké v pohľade na stenu).
// Vlastník: tento súbor; zvonka jeKusom(nástroj), riadkyNastrojaKusu(k, x, obnov) → riadky, riadkyVlastneho({x, d, zmen(fn(kus)), doKriza()}) → riadky (d = drevo steny s vlastny).
import {pole, dvojica, seg, cast, hodnota, prepinac, tlacidlo} from '../zakazka/polia.js';
import {DRUHY_DIAGONAL, predvolene, uholOsi, DOBRY_UHOL} from '../model/kusySteny.js';
import {nazovKusa} from '../model/nazvyDreva.js';
import {VOLBY, osKusu} from './stenaKusy.js';
import {mm} from './kresba.js';

const DRUH = {prah: 'vo', preklad: 'vo', parapet: 'vo', priecnik: 'pr', diagonala: 'di', kus: 'ku'}, NOVY = {prah: 'Nový prah', preklad: 'Nový preklad', parapet: 'Nová priečka', priecnik: 'Nová rozpera', diagonala: 'Nová diagonála', kus: 'Nový kus'}, STRANY = [['von', 'Zvonka'], ['dnu', 'Zvnútra']];
export const jeKusom = k => k in DRUH;
// šírka v rovine steny × hrúbka kolmo na ňu; prázdna hrúbka = celá hrúbka rámu
const rozmer = (o, z, h, zmen) => dvojica('Šírka × hrúbka', [['šírka kusu', o.v || z.v, v => zmen(q => { q.v = v; }), {min: 10, max: 1000}], ['hrúbka kusu', o.t || z.t || h, v => zmen(q => { if (v >= h && !z.t) delete q.t; else q.t = v; }), {min: 1, max: 600}]]);
const poloha = (o, zmen) => seg('Poloha', o.str || 's', [['s', 'Stred'], ...STRANY], v => zmen(q => { if (v === 's') delete q.str; else q.str = v; }), 'data-poloha');
function riadkyDiagonaly(o, z, h, zmen) {
  return [seg('Druh', o.dr, DRUHY_DIAGONAL, v => zmen(q => { q.dr = v; delete q.v; delete q.t; delete q.cez; if (v === 'vzpera') delete q.str; else q.str = q.str || 'von'; }), 'data-druh-diag'), rozmer(o, z, h, zmen), o.dr === 'vzpera' ? seg('Stĺpiky v ceste', o.cez || 'kus', [['kus', 'Prerušiť'], ['stojky', 'Nechať celé']], v => zmen(q => { if (v === 'stojky') q.cez = v; else delete q.cez; }), 'data-cez') : seg('Strana', o.str || z.str, STRANY, v => zmen(q => { q.str = v; }), 'data-strana')];
}
export function riadkyNastrojaKusu(k, x, obnov) {
  const o = VOLBY[k], z = predvolene(DRUH[k], o.dr || k, x.typ), h = x.typ.h, zmen = fn => { fn(o); obnov(); };
  return [cast(NOVY[k]), ...(k === 'diagonala' ? [...riadkyDiagonaly(o, z, h, zmen), o.dr === 'paska' ? null : prepinac('Do kríža', o.kriz, v => zmen(q => { q.kriz = v; }))] : [rozmer(o, z, h, zmen), (o.t || h) < h ? poloha(o, zmen) : null, k === 'priecnik' ? prepinac('Celý rad', o.rad, v => zmen(q => { q.rad = v; })) : null])].filter(Boolean);
}
export function riadkyVlastneho({x, d, cislo, zmen, doKriza}) {
  const k = (x.p.k || []).find(q => q.id === d.vlastny); if (!k) return []; const z = predvolene(k.d, k.dr || k.m, x.typ), h = x.typ.h, {a, b, L} = d.rozmer, vaha = hodnota('Hmotnosť', (a * b * L / 1e9 * (d.ocel ? 7850 : x.typ.hm)).toFixed(1).replace('.', ',') + ' kg'), out = [cast(nazovKusa(d, x) + ' č. ' + cislo)];
  if (k.d === 'pr') return [...out, rozmer(k, z, h, zmen), (k.t || h) < h ? poloha(k, zmen) : null, pole('Výška osi', k.z, 'mm', v => zmen(q => { q.z = v; }), {min: 0, max: 1e5}), hodnota('Dĺžka', mm(L)), vaha].filter(Boolean);
  const [A, B] = osKusu(x, k), u = uholOsi(A, B), sklon = hodnota('Sklon', u.toFixed(1).replace('.', ',') + '°'); if (k.d === 'di' && (u < DOBRY_UHOL[0] - 0.5 || u > DOBRY_UHOL[1] + 0.5)) sklon.title = 'najlepšie drží pri 45 až 60°';
  if (k.d === 'vo') { const pol = (k.v || z.v) / 2, a = Math.min(A[0], B[0]), konce = (n, i) => pole(n, i ? x.tvar.S[1] - Math.max(A[0], B[0]) : a - x.tvar.S[0], 'mm', v => zmen(q => { q[(q.a[0] < q.b[0]) === !i ? 'a' : 'b'][0] = Math.round(i ? x.tvar.S[1] - v : x.tvar.S[0] + v); }), {min: 0, max: 1e5}); return [...out, rozmer(k, z, h, zmen), (k.t || h) < h ? poloha(k, zmen) : null, pole('Výška spodku', A[1] - pol - x.tvar.z0, 'mm', v => zmen(q => { const n = Math.round(v + pol); q.a[1] = q.b[1] = n; }), {min: 0, max: 1e5}), konce('Od začiatku steny', 0), konce('Od konca steny', 1), hodnota('Dĺžka', mm(L)), vaha].filter(Boolean); }
  if (k.d === 'ku') return [...out, rozmer(k, z, h, zmen), (k.t || h) < h ? poloha(k, zmen) : null, sklon, hodnota('Dĺžka', mm(L)), vaha].filter(Boolean);
  const druha = (x.p.k || []).some(q => q.d === 'di' && q.id !== k.id && Math.abs(q.a[0] - k.b[0]) < 2 && Math.abs(q.b[0] - k.a[0]) < 2); return [...out, ...riadkyDiagonaly(k, z, h, zmen), sklon, hodnota('Dĺžka', mm(L)), vaha, k.dr === 'vzpera' && (k.kriz || d.zarezy) ? seg('V krížení', k.kriz || 'plat', [['plat', 'Preplátovaná'], ['prerus', 'Prerušená']], v => zmen(q => { if (v === 'prerus') q.kriz = v; else delete q.kriz; }), 'data-kriz') : null, druha ? null : tlacidlo('Doplniť do kríža', 'data-do-kriza', doKriza)].filter(Boolean);
}
