// Kresba (21. 12. používateľ: „funkcia kreslenia čiary… hrúbky, farby, typy čiar, mierka typu čiary… aj pre kruh či obdĺžnik“).
//   čiara / obdĺžnik: {typ: 'ciara', body: [[x, y]…], zavreta}  – obdĺžnik je uzavretá čiara so 4 bodmi
//   kruh:             {typ: 'kruh', s: [x, y], r}
//   uzavretá čiara a kruh môžu mať výplň: vypln {vzor ('plna' = farba, inak šrafa), roz, uhol, farba (null = ako čiara)} (23. 12. používateľ: „ak si vytvorím uzavretý objekt, chcem tomu vedieť dať filling alebo šrafu“) – ide s ňou pri každej úprave, kreslí sa pod čiarou
//   štýl (každý prvok): hrubka (mm na výkrese), farba (#RRGGBB), ciara (kľúč typu – typyCiar.js), mierka (typu čiary)
//   ďalšie (oblúk, šrafa, pomocná, kóty, popis, text, výšková kóta – 22. 12.): body + vlastnosti, tvar v kresbaTvary.js; text a kóty majú výšku písma vp (mm)
// Vlastník: tento súbor; zvonka STYL (predvolený), HRUBKY, FARBY, tvarKresby(nastroj, body, K), jeKresba(p), druhKresby(p), ciaryKresby(p) → [[[bod…], zavreta]…] (obrysy na výber a prichytenie; šrafa = jej obrys),
//   obsahKresby(p, sirka?) → tvar pred rozložením typu čiary, kresbaPrvku(p, sirka?) → {useky: [[a, b]…], plochy: [[bod…]…], vypln, texty, pomocne} – všetko, čo sa kreslí (typ čiary aj šrafa sú rozložené; sirka = šírka textu iným písmom – výkresy), vzorka(p) (kedy je vzor príliš drobný), dlzkaKresby(p), platnaKresba(p),
//   jeUzavreta(p) (dá sa vyplniť), vyplnKresby(p) → šrafa pod čiarou | null, vnutroKresby(p) → [obrys, ...diery] | null (klik dovnútra prvok vyberie), odSpodku(p, q) (poradie kreslenia: šrafy, vyplnené, ostatné), nazovCiary(p).
import {TVARY, tvar, sirkaTextu} from './kresbaTvary.js';
import {VZORY_SRAFY, hustotaSrafy} from './srafy.js';
import {TYPY, ciaryTypu, opakovanie, podielCiary} from './typyCiar.js';

export const HRUBKY = [0.13, 0.18, 0.25, 0.35, 0.5, 0.7, 1, 1.4, 2];      // mm (rad hrúbok čiar na výkresoch)
export const FARBY = ['#E6E9EE', '#9AA4AE', '#E5484D', '#F2D46B', '#5DCAA5', '#4A8CFF', '#AFA9EC'];      // bez oranžovej (zásady UI)
export const STYL = {hrubka: 0.25, farba: FARBY[0], ciara: 'plna', mierka: 20, vp: 150};
const KRUH_USEKY = 96, HRUBKA_VYPLNE = 0.13;

// druh = riadok v ľavom paneli
const DRUH = {kotaU: 'kota', kotaR: 'kota', popis: 'text'};
export const jeKresba = p => !!p && (p.typ === 'ciara' || p.typ === 'kruh' || Object.hasOwn(TVARY, p.typ));
export const druhKresby = p => DRUH[p.typ] || p.typ;
export const nazovCiary = p => p.zavreta && p.body.length === 4 ? 'Obdĺžnik' : 'Čiara';
export const jePopis = p => ['kota', 'vyska', 'text'].includes(druhKresby(p));      // kóty, texty a popisy – v pôdoryse vždy navrchu
// tvar počas kreslenia: obdĺžnik z dvoch protiľahlých rohov, kruh zo stredu a bodu na obvode, čiara z bodov a kurzora;
// ostatné z kliknutých bodov a kurzora (kým nie sú všetky body, chýbajúce = kurzor)
export function tvarKresby(nastroj, body, K, t = 'Text') {
  const a = body[0] || (TVARY[nastroj] === 1 ? K : null); if (!a || !K) return null;      // jednobodové (text, výšková kóta) aj pred klikom
  if (nastroj === 'obdlznik') return {typ: 'ciara', body: [a, [K[0], a[1]], K, [a[0], K[1]]], zavreta: true};
  if (nastroj === 'kruh') return {typ: 'kruh', s: a, r: Math.round(Math.hypot(K[0] - a[0], K[1] - a[1]))};
  const typ = nastroj, n = TVARY[typ], B = body.concat([K]);
  if (n === undefined) return {typ: 'ciara', body: B, zavreta: false};
  if (typ === 'srafa') return B.length >= 3 ? {typ, body: B, vzor: 'sikma', roz: 100, uhol: 0} : {typ: 'ciara', body: B, zavreta: false};
  while (B.length < n) B.push(K.slice());
  const p = {typ, body: B.slice(0, n), t, ...(typ === 'text' ? {u: 0} : {})};
  if (typ === 'kota') { if (body.length < 2) return {typ: 'ciara', body: [a, K], zavreta: false}; p.smer = smerKoty(B[0], B[1], B[2]); }
  if ((typ === 'kotaU' && body.length < 3) || (typ === 'obluk' && body.length < 2)) return {typ: 'ciara', body: body.concat([K]), zavreta: false};
  return p;
}
// smer kóty podľa toho, kam je ťahaná poloha c (22. 12. používateľ: „jedna kóta musí dokázať, čo chcem“): blízko šikmej úsečky a–b
// (do vzdialenosti blizko, alebo v jej obdĺžniku a mimo pásov nad / vedľa) = zarovnaná 'z'; nad / pod = vodorovná 'h'; vedľa = zvislá 'v'
export function smerKoty(a, b, c, blizko = 0) {
  const x0 = Math.min(a[0], b[0]), x1 = Math.max(a[0], b[0]), y0 = Math.min(a[1], b[1]), y1 = Math.max(a[1], b[1]), dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1;
  const vonY = c[1] > y1 || c[1] < y0, vonX = c[0] > x1 || c[0] < x0, e = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], t = (c[0] - a[0]) * e[0] + (c[1] - a[1]) * e[1], d = Math.abs((c[0] - a[0]) * e[1] - (c[1] - a[1]) * e[0]);
  const sikma = Math.min(dx, dy) > L * 0.01;      // vodorovná / zvislá úsečka: zarovnaná je to isté
  if (sikma && t >= 0 && t <= L && (d <= blizko + 0.01 || vonX === vonY)) return 'z';      // + 0,01 mm: poloha chytená presne na hranicu má ostať zarovnaná (zaokrúhlenie počítača ju inak prevráti na vodorovnú)
  return vonY && !vonX ? 'h' : vonX && !vonY ? 'v' : dx >= dy ? 'h' : 'v';
}
export const obsahKresby = (p, sirka) => p.typ === 'ciara' || p.typ === 'kruh' ? {ciary: [{B: ciaryJednej(p)[0], zav: ciaryJednej(p)[1], vzor: true}], plochy: [], vypln: null, texty: [], pomocne: []} : tvar(p, sirka);
// lomené čiary prvku (na prichytenie a výber): kruh = mnohouholník s KRUH_USEKY úsekmi; text = obdĺžnik okolo
function ciaryJednej(p) {
  if (p.typ === 'kruh') return [Array.from({length: KRUH_USEKY}, (_, i) => { const u = i / KRUH_USEKY * 2 * Math.PI; return [p.s[0] + Math.cos(u) * p.r, p.s[1] + Math.sin(u) * p.r]; }), true];
  return [p.body, !!p.zavreta];
}
export const jeUzavreta = p => p.typ === 'kruh' || (p.typ === 'ciara' && !!p.zavreta && p.body.length > 2);
export const vyplnKresby = p => p.vypln && jeUzavreta(p) ? {typ: 'srafa', body: ciaryJednej(p)[0], ...p.vypln, farba: p.vypln.farba || p.farba, hrubka: HRUBKA_VYPLNE, ciara: 'plna', mierka: 1} : null;
export const vnutroKresby = p => p.typ === 'srafa' ? [p.body, ...(p.diery || [])] : vyplnKresby(p) ? [ciaryJednej(p)[0]] : null;
const spodok = p => p.typ === 'srafa' ? 2 : p.vypln ? 1 : 0;
export const odSpodku = (p, q) => spodok(q) - spodok(p);
export function ciaryKresby(p, sTextom = false) {
  if (p.typ === 'srafa') return [p.body, ...(p.diery || [])].map(B => [B, true]); const O = obsahKresby(p), L = O.ciary.map(c => [c.B, c.zav]).concat(O.plochy.map(B => [B, true]));
  if (sTextom) for (const t of O.texty) { const w = sirkaTextu(t.t, t.vp), c = Math.cos(t.u), s = Math.sin(t.u), x0 = t.zar === 'stred' ? -w / 2 : 0, r = ([x, y]) => [t.p[0] + x * c - y * s, t.p[1] + x * s + y * c];
    L.push([[[x0, 0], [x0 + w, 0], [x0 + w, t.vp], [x0, t.vp]].map(r), true]); }
  return L;
}
// čo sa kreslí: úseky čiar (čiarky, bodky a značky typu čiary aj čiary šrafy), vyplnené plochy a texty; priveľa kúskov = čiara ostane plná (nič sa nezasekne)
const hrany = (B, zav = false) => { const n = B.length, H = []; for (let i = 0; i < n - (zav ? 0 : 1); i++) H.push([B[i], B[(i + 1) % n]]); return H; };
export function kresbaPrvku(p, sirka) {
  const O = obsahKresby(p, sirka), S = O.ciary.filter(c => c.vzor), T = S.length && p.ciara !== 'plna' ? ciaryTypu(p.ciara, S, p.mierka) : null;
  return {...O, useky: O.ciary.filter(c => !c.vzor).flatMap(c => hrany(c.B, c.zav)).concat(T ? T.ciary.flatMap(B => hrany(B)) : S.flatMap(c => hrany(c.B, c.zav))), plochy: O.plochy.concat(T ? T.plochy : [])};
}
// najmenší rozostup vzoru čiary alebo šrafy (mm) a podiel čiar – keď je na obrazovke príliš drobný, kreslí sa plná slabšia čiara (pri šrafe podfarbená plocha); null = bez vzoru
export function vzorka(p) {
  if (p.typ === 'srafa') { const [k, podiel] = hustotaSrafy(p.vzor); return p.vzor === 'plna' ? null : {perioda: k * p.roz, podiel}; }
  const d = opakovanie(p.ciara) * p.mierka; return d && obsahKresby(p).ciary.some(c => c.vzor) ? {perioda: d, podiel: podielCiary(p.ciara)} : null;
}
export function dlzkaKresby(p) {
  if (p.typ === 'kruh') return 2 * Math.PI * p.r;
  if (p.typ !== 'ciara') return obsahKresby(p).ciary.filter(c => c.vzor).reduce((s, c) => s + dlzkaKresby({typ: 'ciara', body: c.B, zavreta: c.zav}), 0);
  const B = p.body, n = B.length; let L = 0; for (let i = 0; i < n - (p.zavreta ? 0 : 1); i++) { const a = B[i], b = B[(i + 1) % n]; L += Math.hypot(b[0] - a[0], b[1] - a[1]); }
  return L;
}
// popis viazaný na prvok: {id, c (časť – oznacenie.js), k? (krátky), m, p (miesto šípky – kotvaPopisu.js)}
const platnyOdkaz = e => { const bod = q => Array.isArray(q) && q.length === 2 && q.every(Number.isFinite); return e && typeof e.id === 'string' && /^[a-z]+$/.test(e.c || '') ? {id: e.id, c: e.c, ...(Number.isInteger(e.i) && e.i > 0 ? {i: e.i} : {}), ...(e.k === true ? {k: true} : {}), ...(bod(e.m) && bod(e.p) ? {m: e.m, p: e.p} : {})} : null; };
const FARBA = /^#[0-9A-Fa-f]{6}$/;
const platnaVypln = v => v && VZORY_SRAFY.some(([k]) => k === v.vzor) ? {vzor: v.vzor, roz: v.roz > 0 ? v.roz : 100, uhol: Number.isFinite(v.uhol) ? v.uhol : 0, farba: FARBA.test(v.farba || '') ? v.farba : null} : null;
// kontrola pri načítaní súboru: chybné hodnoty štýlu sa nahradia predvolenými, nezmyselný tvar = prvok sa zahodí (false)
export function platnaKresba(p) {
  const bod = q => Array.isArray(q) && q.length === 2 && q.every(Number.isFinite);
  const n = TVARY[p.typ], tvarOk = p.typ === 'kruh' ? bod(p.s) && p.r > 0 : Array.isArray(p.body) && p.body.every(bod) && (n ? p.body.length === n : p.body.length >= (p.typ === 'srafa' ? 3 : 2));
  if (!tvarOk) return false; if ('ur' in p && !['p', 's', 'z'].includes(p.ur)) delete p.ur;      // úroveň, v ktorej vznikla (urovne.js)
  if ((p.typ === 'text' || p.typ === 'popis') && !(typeof p.t === 'string' && p.t.trim())) return false;
  if ('e' in p) { const e = p.typ === 'popis' && platnyOdkaz(p.e); if (e) p.e = e; else delete p.e; }      // popis viazaný na prvok
  if (p.typ === 'kota' && !['h', 'v', 'z'].includes(p.smer)) p.smer = 'z';
  if ('os' in p && !(bod(p.os) && Math.abs(Math.hypot(...p.os) - 1) < 1e-3)) delete p.os;
  if (p.typ === 'srafa') { if (!VZORY_SRAFY.some(([k]) => k === p.vzor)) p.vzor = 'sikma'; if (!(p.roz > 0)) p.roz = 100; if (!Number.isFinite(p.uhol)) p.uhol = 0; if (p.diery && !(Array.isArray(p.diery) && p.diery.every(B => Array.isArray(B) && B.length > 2 && B.every(bod)))) delete p.diery; }
  if ('vypln' in p) { const v = jeUzavreta(p) && platnaVypln(p.vypln); if (v) p.vypln = v; else delete p.vypln; }
  if (p.typ === 'vyska' && !Number.isFinite(p.v)) p.v = 0;
  if (p.typ === 'text' && !Number.isFinite(p.u)) p.u = 0;
  if (!(p.vp > 0)) p.vp = STYL.vp;
  if (!HRUBKY.includes(p.hrubka)) p.hrubka = STYL.hrubka;
  if (!FARBA.test(p.farba || '')) p.farba = STYL.farba;
  if (!TYPY.some(([k]) => k === p.ciara)) p.ciara = STYL.ciara;
  if (!(p.mierka > 0)) p.mierka = STYL.mierka;
  return true;
}
