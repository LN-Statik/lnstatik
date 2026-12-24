// Pohľad na drevenú stenu – jeden z druhov okna Rez (rez.js: posun, priblíženie, výber, ťahanie, klávesy, malý pôdorys). Rám s číslami kusov a kótami ako na výrobnom výkrese, úpravy priamo v ňom.
//   Pozerá sa zvnútra (stena sa v okne zrkadlí podľa vonkajšej strany). Kóty (model/kotySteny.js): hore osové vzdialenosti stojok a pod nimi svetlé medzery, dole skrátené stojky, otvory a celá dĺžka, vľavo rám a osi priečnikov, vpravo výšky otvorov.
//   Každý kus, ktorým sa dá hýbať, má bodku (23. 12. používateľ: „mohli by mať body, čím by som ich vedel posúvať“, „daj ich menšie, nech to tam moc neruší“ – drobná, zväčší sa až pod kurzorom): chytiť, posunúť, pustiť; vybraté okno a dvere majú aj šírku, výšku a parapet. Ručné zmeny rámu: model/upravyRamu.js (modrý obrys), otvory: model/otvory.js.
// Vlastník: tento súbor; zvonka NASTROJE_STENY (tlačidlá v lište rezu), STENA (rovnaké rozhranie ako ostatné druhy v druhy.js, navyše vybraty(x, výber, steny) → (drevo) → je vybraté?, zrkadlo, okraj, kresli, prichyt, popis, zmaz, nastroje, panel, info – opis v rez.js). Panely: vpravo nastavenia stenaBok.js, vľavo údaje info.js.
import {s} from '../spolocne/ui.js';
import {siet, kota, kotaZ, text, mm} from './kresba.js';
import {cislaKusov} from '../model/drevostena.js';
import {daSaPosunut, rozsahKusu, pridajStojku, posunStojku, zmazKus, poleOtvoru, miestoStojky} from '../model/upravyRamu.js';
import {skupinaKusa} from '../model/nazvyDreva.js';
import {druhKusu, obalKusu, pridajKus, navrchuVKrizeni} from '../model/kusySteny.js';
import {kotySteny, susedneOsi} from '../model/kotySteny.js';
import {podlaPolohy, zmenOtvor, zmazOtvory, idOtvoru} from '../model/otvory.js';
import {miesto, potiahni} from '../model/miestoOtvoru.js';
import {vlozOtvor} from '../prvky/otvor.js';
import {panelSteny, zvonka} from './stenaBok.js';
import {infoSteny} from './info.js';
import {NASTROJE_KUSOV, uchopyKusu, chytKus, zmenaKusu, popisKusu} from './stenaKusy.js';
import {NASTROJ_VYSTUZ} from './stenaVystuz.js';

const RAD = 320, ZNAK = 6.4, KROK = 10, NAJMENEJ = 100, POD_CISLOM = 160, POD_VRCHOM = 13;      // mm: rozostup radov kót; px na číslicu; krok výšok otvoru; bodka pod číslom krátkej stojky; px: názov otvoru od jeho horného okraja
const zmesti = v => mm(v).length * ZNAK + 4, zrkadlo = x => zvonka() ? -x.von : x.von, stredna = d => { const [a, b] = rozsahKusu(d); return (a + b) / 2; };
const druh = druhKusu, DIAGONALY = {has: m => druhKusu({meno: m}) === 'diagonala'};
const otvor = (w, id) => (w.otvory || []).find(o => o.id === id), stena = (m, x) => m.prvky.find(p => p.id === x.p.id), kusSteny = (x, k) => x.dreva.find(d => d.kluc === k);

// uhol najdlhšej strany kusa na obrazovke (° na čitateľné číslo)
const sklonNaObrazovke = (B, X, Y) => { let naj = null; B.forEach((p, i) => { const q = B[(i + 1) % B.length], e = [X(q[0]) - X(p[0]), Y(q[1]) - Y(p[1])], L = Math.hypot(...e); if (!naj || L > naj.L) naj = {L, e}; }); const u = Math.atan2(naj.e[1], naj.e[0]) * 180 / Math.PI; return u > 90 ? u - 180 : u < -90 ? u + 180 : u; };
// čísla kusov sú spoločné pre celý projekt; počítajú sa raz pre ten istý model
let cisla = {V: null, C: null}; const cislaPre = V => { if (cisla.V !== V) cisla = {V, C: cislaKusov(V)}; return cisla.C; };

// ktoré kusy sú vybraté: jeden, všetky toho druhu alebo skupina z výpisu (celá či len jedno jej číslo) 
const vybraty = (x, v, V) => { const C = v.cislo ? cislaPre(V) : null; return d => !!v.druh && (v.skup ? skupinaKusa(d, x) === v.skup : druh(d) === v.druh) && (!v.kus || d.kluc === v.kus) && (!v.cislo || C.get(d) === v.cislo); };

function kresli(x, V, D, {vyber, filter, vsetky, nastroj}) {
  const {X, Y, k, zn} = V, t = x.tvar, [L0, L1] = t.S, w = x.p, out = [siet(V, zn > 0 ? L0 : L1, t.z0)], C = cislaPre(vsetky), mimo = d => filter && filter !== d ? ' mimo' : '', jeVybraty = vybraty(x, vyber, vsetky), O = podlaPolohy(w);
  const obd = (s0, s1, z0, z1, a) => s('rect', {x: Math.min(X(s0), X(s1)), y: Y(z1), width: Math.abs(s1 - s0) * k, height: Math.max(0, z1 - z0) * k, ...a}), zle = new Set(x.chyby.filter(c => c.o && !c.info).map(c => c.o));
  for (const o of O) out.push(obd(o.s, o.s + o.w, t.z0 + o.p, t.z0 + o.p + o.h, {class: 'rz-otvor ' + o.d + (vyber.druh === 'otvor' && (!vyber.kus || vyber.kus === o.id) ? ' on' : '') + (zle.has(o.id) ? ' zly' : '') + mimo('otvor'), 'data-druh': 'otvor', 'data-kus': o.id}), ...(o.h * k > 44 && o.w * k > 34 ? [text(o.d === 'okno' ? 'Okno' : o.kr === 0 ? 'Otvor' : 'Dvere', {x: X(o.s + o.w / 2), y: Y(t.z0 + o.p + o.h) + POD_VRCHOM, class: 'rz-otvor-n' + mimo('otvor')})] : []));      // názov pod horným okrajom, aby neležal na kótach
  // čo je pri druhom líci, je za stojkami (len čiarkovane cez ne); poradie podľa hĺbky
  const PORADIE = {prah: 0, vrch: 0, parapet: 1, nadpriecka: 1, preklad: 1, vlozka: 2, stojka: 2, priecnik: 3, vzpera: 3, kus: 4}, kNam = (zvonka() ? 1 : -1) * x.von, hlbka = d => Math.round((d.k0 + d.k1) / 2 * kNam), popisy = [], zleKusy = new Set(x.chyby.filter(c => c.k && !c.info).map(c => c.k)), body = B => B.map(q => X(q[0]).toFixed(1) + ',' + Y(q[1]).toFixed(1)).join(' ');
  const kriz = d => navrchuVKrizeni(d, x.dreva.indexOf(d), kNam < 0);
  for (const d of x.dreva.slice().sort((a, b) => hlbka(a) - hlbka(b) || PORADIE[a.meno] - PORADIE[b.meno] || kriz(a) - kriz(b))) { const k = druh(d); out.push(s('polygon', {points: body(d.B), class: 'rz-prut rz-vyber' + (d.rucna || d.vlastny ? ' rucna' : '') + (d.ocel ? ' ocel' : '') + (zleKusy.has(d.vlastny) ? ' zly' : '') + (jeVybraty(d) ? ' on' : '') + mimo(k), 'data-druh': k, 'data-kus': d.kluc}));
    const Z = d.B.map(q => q[1]), z = (Math.min(...Z) + Math.max(...Z)) / 2; popisy.push({t: String(C.get(d)), x: X(stredna(d)), y: Y(z), zvislo: d.meno === 'stojka' || d.meno === 'vlozka', dl: d.rozmer.L * k, uhol: k === 'diagonala' || d.meno === 'kus' ? sklonNaObrazovke(d.B, X, Y) : 0}); }
  for (const d of x.dreva) if (hlbka(d) < -1 && DIAGONALY.has(d.meno)) out.push(s('polygon', {points: body(d.B), class: 'rz-skryte'}));
  // číslo kusu leží na ňom (zvisle pri stojke); pri hustých stojkách sa striedajú vo výške, aby sa neprekrývali
  const pred = []; for (const p of popisy.sort((a, b) => a.x - b.x)) { if (p.dl < 16) continue; if (p.zvislo) { let i = 0; while (i < 4 && pred.some(q => Math.abs(q.x - p.x) < 12 && Math.abs(q.y - p.y + i * 20) < 18)) i++; if (i * 20 > p.dl / 2 - 8) i = 0; p.y -= i * 20; pred.push(p); }
    out.push(text(p.t, {x: p.x, y: p.y, class: 'rz-cislo', ...(p.zvislo || p.uhol ? {transform: `rotate(${p.zvislo ? -90 : p.uhol} ${p.x} ${p.y})`} : {})})); }
  // osi rastra: krátke značky pod prahom
  if (x.raster.length) out.push(s('path', {d: x.raster.map(a => `M${X(a)} ${Y(t.z0) + 3}v7`).join(''), class: 'rz-osa'}));
  const retaz = (S, y) => { const U = [L0, ...S, L1]; return U.slice(1).map((v, i) => kota(V, U[i], v, y, zmesti(v - U[i]))); }, R = kotySteny(x), vklada = nastroj in NASTROJE;      // pri vkladaní je na mieste spodných reťazí kóta náhľadu
  out.push(s('path', {d: R.osi.map(a => `M${X(a)} ${Y(t.vrch)}V${Y(t.vrch + 2 * RAD) + 5}`).join(''), class: 'rz-osa'}), ...retaz(R.osi, Y(t.vrch + 2 * RAD)), ...retaz(R.lica, Y(t.vrch + RAD)));
  if (R.kratke.length && !vklada) out.push(...retaz(R.kratke, Y(t.z0 - RAD))); if (R.otvory.length && !vklada) out.push(...retaz(R.otvory, Y(t.z0 - 2 * RAD))); out.push(kota(V, L0, L1, Y(t.z0 - 3 * RAD)));
  const lavy = Math.min(X(L0), X(L1)), pravy = Math.max(X(L0), X(L1)), vysky = (Z, px) => Z.slice(1).map((z, i) => z - Z[i] > 1 ? kotaZ(V, Z[i], z, px, zmesti(z - Z[i])) : null);
  out.push(...vysky(R.vysky, lavy - RAD * k), ...vysky([t.z0, t.vrch], lavy - 2 * RAD * k), ...(R.rozpery.length ? vysky([t.z0, ...R.rozpery, t.vrch], lavy - 3 * RAD * k) : [])); [...new Set(O.map(o => o.p + '|' + (o.p + o.h)))].slice(0, 4).forEach((q, i) => { const [p, h] = q.split('|').map(Number); out.push(...vysky([t.z0, ...(p > 0 ? [t.z0 + p] : []), t.z0 + h, t.vrch], pravy + (i + 1) * RAD * k)); });
  for (const o of O) { const z = t.z0 + o.p, px = Math.min(X(o.s), X(o.s + o.w)); if (o.w * k > 46) out.push(kota(V, o.s, o.s + o.w, Y(z + Math.min(220, o.h / 4)), zmesti(o.w))); if (o.h * k > 60 && o.w * k > 46) out.push(kotaZ(V, z, z + o.h, px + Math.min(26, o.w * k / 4), zmesti(o.h), true)); }
  if (!vklada) for (const q of D.uchopy(x, vyber, filter)) out.push(s('circle', {cx: X(q.s), cy: Y(q.z), r: q.tichy ? 1.4 : 3, class: 'rz-uzol ' + (q.tichy ? 'tichy' : 'obrys') + (vyber.uchop === q.kluc ? ' on' : ''), 'data-uzol': q.kluc}));
  return out.filter(Boolean);
}

// bodky: vybratý kus má všetky svoje, ostatné kusy tichú na posun (počas ťahania ju nevidno); bodka tichého kusu vie, čo sa má vybrať
function uchopy(x, v, filter = null) {
  const moje = uchopyVybrateho(x, v); if (v.uchop) return moje; const je = new Set(moje.map(q => q.kluc)), daj = (druh, kus) => { if (filter && filter !== druh) return; for (const q of uchopyVybrateho(x, {druh, kus})) if (!je.has(q.kluc) && (druh !== 'otvor' || q.co === 'stred')) { je.add(q.kluc); moje.push({...q, tichy: true, vyber: {druh, kus}}); } };
  for (const d of x.dreva) if (d.vlastny || daSaPosunut(d)) daj(druh(d), d.vlastny || d.kluc); for (const o of x.p.otvory || []) daj('otvor', o.id); return moje;
}
// posun stojky; okno a dvere – stred (po stene), kraje (šírka), hlava a parapet (výška); čísla kusov sú v strede, bodka je pod nimi
function uchopyVybrateho(x, v) {
  const moj = v.kus && x.dreva.find(q => q.vlastny === v.kus); if (moj) return uchopyKusu(x, moj);
  if (v.druh === 'otvor' && v.kus) { const o = otvor(x.p, v.kus); if (!o) return []; const z = x.tvar.z0 + o.p, sm = o.s + o.w / 2, u = (co, s0, z0, volny, nazov) => ({kluc: o.id + ':' + co, otvor: o.id, co, s: s0, z: z0, volny, nazov});
    return [u('stred', sm, z + o.h / 2, false, 'Posun'), u('l', o.s, z + o.h / 2, false, 'Šírka'), u('p', o.s + o.w, z + o.h / 2, false, 'Šírka'), u('hore', sm, z + o.h, true, 'Výška'), ...(o.d === 'okno' ? [u('dole', sm, z, true, 'Parapet')] : [])]; }
  const d = v.druh === 'stojka' && v.kus && kusSteny(x, v.kus); if (!d || !daSaPosunut(d)) return []; const Z = d.B.map(q => q[1]), dole = Math.min(...Z), H = Math.max(...Z) - dole; return [{kluc: 'S:' + d.kluc, stojka: d.kluc, s: stredna(d), z: dole + H / 2 - Math.max(H * 0.1, Math.min(H * 0.35, POD_CISLOM)), volny: false, nazov: 'Posun'}];
}
// kam sa bod v ruke chytí: stojka na raster, k susedovi alebo do stredu poľa; výška otvoru na výšku susedných
function prichyt(x, q, [a, b], dosah) {
  if (q.vlastny) return chytKus(x, q, [a, b], dosah);
  if (q.stojka) { const d = kusSteny(x, q.stojka), [s0, s1] = d ? rozsahKusu(d) : [0, x.typ.b], w = s1 - s0, r = miestoStojky(x, a - w / 2, w, dosah, q.stojka); return {p: [r.s + w / 2, q.z], druh: r.popis ? 'hrany' : null, vod: [], popis: r.popis}; }
  if (q.co !== 'hore' && q.co !== 'dole') return {p: [a, q.z], druh: null, vod: []}; const {z0} = x.tvar;
  const I = (x.p.otvory || []).filter(o => o.id !== q.otvor).map(o => [x.tvar.z0 + o.p + (q.co === 'hore' ? o.h : 0), o]).filter(([z]) => Math.abs(z - b) <= dosah).sort((c, d) => Math.abs(c[0] - b) - Math.abs(d[0] - b))[0]; if (!I) return {p: [q.s, z0 + Math.round((b - z0) / KROK) * KROK], druh: null, vod: []};
  return {p: [q.s, I[0]], druh: 'vodiace', vod: [[[I[1].s + I[1].w / 2, I[0]], [q.s, I[0]]]], popis: 'rovnako ako vedľa'};
}
// zmena úchopom; vráti kľúč kusu, ktorý má ostať vybratý (posunutá stojka je odteraz vlastná)
function zmena(m, x, q, a, b, chytit) {
  const w = stena(m, x); if (!w) return false; if (q.vlastny) return zmenaKusu(w, x, q, a, b); if (q.stojka) { const d = kusSteny(x, q.stojka), [s0, s1] = rozsahKusu(d); return Math.abs(a - (s0 + s1) / 2) < 0.5 ? q.stojka : posunStojku(w, d, a - (s1 - s0) / 2); }
  const o = otvor(w, q.otvor), z = Math.round(b - x.tvar.z0); if (!o) return false;
  if (q.co === 'hore') zmenOtvor(w, o.id, y => { y.h = Math.max(NAJMENEJ, z - y.p); }); else if (q.co === 'dole') zmenOtvor(w, o.id, y => { const h = y.p + y.h; y.p = Math.max(0, Math.min(h - NAJMENEJ, z)); y.h = h - y.p; });
  else Object.assign(o, potiahni(miesto(m.prvky, m.typy, m.podlazia, w), o, q.co, a, {krok: KROK, strana: 0, stred: chytit, presne: !chytit})); return o.id;
}
// popis pri kurzore počas ťahania
function popis(x, q) {
  if (q.vlastny) return popisKusu(x, q);
  const [L0, L1] = x.tvar.S, od = (a, b) => mm(zrkadlo(x) > 0 ? a - L0 : L1 - b) + ' od kraja', o = q.otvor && otvor(x.p, q.otvor); if (o) return {stred: od(o.s, o.s + o.w), l: 'šírka ' + mm(o.w), p: 'šírka ' + mm(o.w), hore: 'výška ' + mm(o.h), dole: 'parapet ' + mm(o.p)}[q.co];
  const w = q.stojka && x.dreva.find(d => d.kluc === q.stojka || d.rucna && !x.dreva.some(e => e.kluc === q.stojka) && d.kluc === 'x' + Math.max(...(x.p.st || []).map(e => +e.id.slice(1)))); if (!w) return null; const {l, p} = susedneOsi(x, w); return '← ' + mm(zrkadlo(x) > 0 ? l : p) + ' · ' + mm(zrkadlo(x) > 0 ? p : l) + ' →';
}
// zmaže všetko, čo je vybraté (V = všetky steny – podľa nich sú čísla kusov)
function zmaz(m, x, v, V) { const w = stena(m, x); if (!w) return; if (v.druh === 'otvor') return zmazOtvory(m.prvky, v.kus ? [w.id + ':' + v.kus] : (w.otvory || []).map(o => idOtvoru(w, o))); const je = vybraty(x, v, V), L = x.dreva.filter(je); for (const k of new Set(L.map(d => d.kluc))) zmazKus(w, L.find(d => d.kluc === k)); }

// nástroje: navrh({m, x, o (voľby), V, dosah}, [s, z], napísané číslo) → {popis, chyba?, tvar: [s0, s1, z0, z1], koty: [[a, b]…], zmen(m) → kľúč nového kusu}
const NASTROJ_STOJKA = {navrh({x, V, dosah}, [a, z], L) {
  const b = x.typ.b, t = x.tvar, [L0, L1] = t.S, q = poleOtvoru(x, a, z); if (a < L0 - 200 || a > L1 + 200) return {chyba: 'Ukáž na stenu.'}; if (q && !q.p) return {chyba: 'V otvore stĺpik nemôže byť.'};
  const M = L != null ? {s: V.zn > 0 ? L0 + L : L1 - L - b} : miestoStojky(x, a - b / 2, b, dosah), p = q ? q.p : null; if (M.s < L0 - 1 || M.s + b > L1 + 1) return {chyba: 'Stĺpik je mimo steny.'};
  // pri vlastnom prahu, preklade alebo priečke je to krátky stĺpik od kusa pod kurzorom po kus nad ním
  const [zd, zh] = q ? [q.z0, q.z1] : [t.zp, t.zv], K = x.dreva.filter(d => d.vlastny && ['prah', 'vrch', 'preklad', 'parapet'].includes(d.meno)).map(d => obalKusu(d.B)).filter(k => k.s0 < M.s + b - 1 && k.s1 > M.s + 1), z0 = Math.max(zd, ...K.filter(k => (k.z0 + k.z1) / 2 <= z).map(k => k.z1)), z1 = Math.min(zh, ...K.filter(k => (k.z0 + k.z1) / 2 > z).map(k => k.z0)), kratky = z0 > zd || z1 < zh; if (z1 - z0 < 40) return {chyba: 'Na stĺpik tu nie je miesto.'};
  if (x.dreva.some(d => { if (d.meno !== 'stojka') return false; const [c, e] = rozsahKusu(d), Z = d.B.map(r => r[1]); return Math.min(e, M.s + b) - Math.max(c, M.s) > 1 && Math.min(Math.max(...Z), z1) - Math.max(Math.min(...Z), z0) > 1; })) return {chyba: 'Tu už stĺpik je.'};
  const od = V.zn > 0 ? M.s - L0 : L1 - M.s - b, vyska = v => v === t.zp ? 'd' : v === t.zv ? 'h' : Math.round(v - t.z0), c = M.s + b / 2; return {tvar: [M.s, M.s + b, z0, z1], kotyZ: t.z0 - RAD, koty: V.zn > 0 ? [[L0, M.s]] : [[M.s + b, L1]], popis: mm(od) + ' od kraja' + (M.popis ? ' · ' + M.popis : ''),
    zmen: m => ({druh: 'stojka', kus: kratky ? pridajKus(stena(m, x), {d: 'ku', m: 'stojka', a: [c, vyska(z0)], b: [c, vyska(z1)]}) : pridajStojku(stena(m, x), M.s, b, p)})}; }};
const nastrojOtvoru = d => ({tab: o => { o.druha = !o.druha; }, navrh({m, x, o, dosah}, [a], L) { const N = vlozOtvor(m, x.p, {d, o, strana: 0, str: -x.von, s: a, L, dosah}); if (N.chyba) return N; const {s: s0, w, p, h} = N.o, z = x.tvar.z0 + p;
  return {tvar: [s0, s0 + w, z, z + h], kotyZ: x.tvar.z0 - RAD, koty: [[N.D.l.s, s0], [s0, s0 + w], [s0 + w, N.D.p.s]], popis: N.popis, zmen: M => { M.prvky = vlozOtvor(M, stena(M, x), {d, o, strana: 0, str: -x.von, s: s0 + w / 2, presne: true}).prvky; return {druh: 'otvor', kus: N.o.id}; }}; }});
const NASTROJE = {...NASTROJE_KUSOV, vystuz: NASTROJ_VYSTUZ, stojka: NASTROJ_STOJKA, okno: nastrojOtvoru('okno'), dvere: nastrojOtvoru('dvere')};

// nástroje steny v lište: [kľúč, ikona, návod, krátky názov]
export const NASTROJE_STENY = [
  ['stojka', 'rezStojka', 'Stĺpik – klikni miesto; chytá sa na raster a k susedným; číslo + Enter = vzdialenosť od kraja', 'Stĺpik'],
  ['prah', 'rezPrah', 'Prah – klik dole pridá dolný, klik hore horný; ide po celej stene, cez dvere sa preruší; číslo + Enter = dĺžka od bližšieho konca', 'Prah'],
  ['preklad', 'rezPreklad', 'Preklad – klikni do poľa medzi stĺpikmi; stĺpiky v ceste sa prerušia; číslo + Enter = cez koľko medzier', 'Preklad'],
  ['parapet', 'rezParapet', 'Parapetná priečka – klikni do poľa medzi stĺpikmi; stĺpiky v ceste sa prerušia; číslo + Enter = cez koľko medzier', 'Priečka'],
  ['priecnik', 'rezPriecnik', 'Rozpera – klikni do poľa medzi stĺpikmi; Tab = celý rad; číslo + Enter = výška', 'Rozpera'],
  ['diagonala', 'rezDiagonala', 'Diagonála – klikni roh pri dolnom prahu a potom pri hornom; Tab = do kríža; číslo + Enter = vodorovná dĺžka', 'Diag'],
  ['vystuz', 'rezVystuz', 'Výstuž poľa – klikni do poľa medzi stĺpikmi; Tab = ďalší tvar; druhý klik ju zmaže; číslo + Enter = cez koľko medzier', 'Výstuž'],
  ['kus', 'rezKus', 'Voľný kus – klikni dva body; Shift = rovno; číslo + Enter = dĺžka', 'Kus'],
  ['okno', 'okno', 'Okno – klikni miesto; číslo + Enter = vzdialenosť od bližšej strany; Tab = od druhej', 'Okno'],
  ['dvere', 'dvere', 'Dvere – klikni miesto; číslo + Enter = vzdialenosť od bližšej strany; Tab = od druhej', 'Dvere']];
export const STENA = {
  skupiny: [['stojka', 'Stĺpiky'], ['preklad', 'Preklady'], ['nadpriecka', 'Priečky nad otvorom'], ['parapet', 'Parapetné priečky'], ['priecnik', 'Rozpery'], ['vlozka', 'Vložky'], ['diagonala', 'Diagonály'], ['kus', 'Voľné kusy'], ['prah', 'Dolný prah'], ['vrch', 'Horný prah'], ['otvor', 'Okná a dvere']], druhDreva: druh, spodok: x => x.tvar.z0, retaze: () => [[], []],
  zrkadlo, okraj: {hore: 2 * RAD + 230, dole: 3 * RAD + 120, boky: 4 * RAD}, pocet: (x, k) => k === 'otvor' ? (x.p.otvory || []).length : new Set(x.dreva.filter(d => druh(d) === k).map(d => d.kluc)).size,
  vybraty, kresli, uchopy, prichyt, zmena, popis, zmaz, zmazUchop() {}, nastroje: NASTROJE, panel: panelSteny, info: o => infoSteny({...o, vybrate: o.x.dreva.filter(vybraty(o.x, o.vyber, o.vsetky))}),
};
