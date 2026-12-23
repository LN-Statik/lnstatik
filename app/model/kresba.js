// Kresba (21. 12. používateľ: „funkcia kreslenia čiary… hrúbky, farby, typy čiar, mierka typu čiary… aj pre kruh či obdĺžnik“).
//   čiara / obdĺžnik: {typ: 'ciara', body: [[x, y]…], zavreta}  – obdĺžnik je uzavretá čiara so 4 bodmi
//   kruh:             {typ: 'kruh', s: [x, y], r}
//   štýl (každý prvok): hrubka (mm na výkrese), farba (#RRGGBB), ciara (kľúč z TYPY), mierka (typu čiary)
//   ďalšie (oblúk, šrafa, pomocná, kóty, popis, text, výšková kóta – 22. 12.): body + vlastnosti, tvar v kresbaTvary.js; text a kóty majú výšku písma vp (mm)
// Vlastník: tento súbor; zvonka STYL (predvolený), HRUBKY, FARBY, TYPY, VZORY, tvarKresby(nastroj, body, K), jeKresba(p), druhKresby(p), ciaryKresby(p) → [[[bod…], zavreta]…],
//   obsahKresby(p, sirka?) → {ciary, plochy, texty}, useky(p, sirka?) → [[a, b]…] (čiarky typu čiary; sirka = šírka textu iným písmom – výkresy), dlzkaKresby(p), platnaKresba(p).
import {TVARY, VZORY_SRAFY, tvar, sirkaTextu} from './kresbaTvary.js';

export const HRUBKY = [0.13, 0.18, 0.25, 0.35, 0.5, 0.7, 1, 1.4, 2];      // mm (rad hrúbok čiar na výkresoch)
export const FARBY = ['#E6E9EE', '#9AA4AE', '#E5484D', '#F2D46B', '#5DCAA5', '#4A8CFF', '#AFA9EC'];      // bez oranžovej (zásady UI)
// typy čiar: kľúč, názov, krátky popis (na čo sa používa), vzor v mm pri mierke 1 (čiarka, medzera, čiarka, medzera…)
// poradie podľa toho, ako často sa v stavebnej praxi používajú (21. 12. používateľ: „najbežnejšie stavebné čiary… od najpoužívanejších“)
export const TYPY = [
  ['plna', 'plná', 'viditeľné hrany a obrysy', []],
  ['ciarkovana', 'čiarkovaná', 'zakryté hrany, konštrukcie nad rezom', [12, 3]],
  ['bodkociarkovana', 'bodkočiarkovaná', 'osi a stredové čiary', [24, 3, 0.6, 3]],
  ['bodkovana', 'bodkovaná', 'pomocné čiary', [0.6, 3]],
  ['dvojbodkociarkovana', 'dvojbodkočiarkovaná', 'hranica pozemku, susedné časti', [24, 3, 0.6, 3, 0.6, 3]],
  ['vlnovka', 'vlnovka', 'tepelná izolácia v reze', []],
  ['ciarkovanaKratka', 'čiarkovaná krátka', 'jemné zakryté hrany', [6, 3]],
  ['ciarkovanaDlha', 'čiarkovaná dlhá', 'búrané konštrukcie', [24, 6]],
  ['bodkociarkovanaKratka', 'bodkočiarkovaná krátka', 'osi malých prvkov', [12, 3, 0.6, 3]],
  ['ciarkaCiarka', 'dlhá a krátka čiarka', 'ochranné pásma, hranice', [18, 3, 6, 3]],
];
const VLNA = [4, 1.5];      // vlnovka: dĺžka vlny a výška kmitu (mm pri mierke 1)
export const VZORY = Object.fromEntries(TYPY.map(t => [t[0], t[3]]));
export const STYL = {hrubka: 0.25, farba: FARBY[0], ciara: 'plna', mierka: 20, vp: 150};
const KRUH_USEKY = 96, MAX_USEKOV = 20000;

// druh = riadok v ľavom paneli
const DRUH = {kotaU: 'kota', kotaR: 'kota', popis: 'text'};
export const jeKresba = p => !!p && (p.typ === 'ciara' || p.typ === 'kruh' || Object.hasOwn(TVARY, p.typ));
export const druhKresby = p => DRUH[p.typ] || p.typ;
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
  if (sikma && t >= 0 && t <= L && (d <= blizko || vonX === vonY)) return 'z';
  return vonY && !vonX ? 'h' : vonX && !vonY ? 'v' : dx >= dy ? 'h' : 'v';
}
export const obsahKresby = (p, sirka) => p.typ === 'ciara' || p.typ === 'kruh' ? {ciary: [{B: ciaryJednej(p)[0], zav: ciaryJednej(p)[1], vzor: true}], plochy: [], texty: [], pomocne: []} : tvar(p, sirka);
// lomené čiary prvku (na prichytenie a výber): kruh = mnohouholník s KRUH_USEKY úsekmi; text = obdĺžnik okolo
function ciaryJednej(p) {
  if (p.typ === 'kruh') return [Array.from({length: KRUH_USEKY}, (_, i) => { const u = i / KRUH_USEKY * 2 * Math.PI; return [p.s[0] + Math.cos(u) * p.r, p.s[1] + Math.sin(u) * p.r]; }), true];
  return [p.body, !!p.zavreta];
}
export function ciaryKresby(p, sTextom = false) {
  const O = obsahKresby(p), L = O.ciary.map(c => [c.B, c.zav]).concat(O.plochy.map(B => [B, true]));
  if (sTextom) for (const t of O.texty) { const w = sirkaTextu(t.t, t.vp), c = Math.cos(t.u), s = Math.sin(t.u), x0 = t.zar === 'stred' ? -w / 2 : 0, r = ([x, y]) => [t.p[0] + x * c - y * s, t.p[1] + x * s + y * c];
    L.push([[[x0, 0], [x0 + w, 0], [x0 + w, t.vp], [x0, t.vp]].map(r), true]); }
  return L;
}
// úseky na kreslenie: plná = hrany lomenej čiary; prerušovaná = čiarky podľa vzoru × mierka, vzor plynule pokračuje cez vrcholy
// (priveľa čiarok, napr. drobný vzor na veľmi dlhej čiare, sa kreslí plnou – nič sa nezasekne)
export function useky(p, sirka) {
  const hrany = (B, zav) => { const n = B.length, H = []; for (let i = 0; i < n - (zav ? 0 : 1); i++) H.push([B[i], B[(i + 1) % n]]); return H; };
  const O = obsahKresby(p, sirka), plne = O.ciary.filter(c => !c.vzor).flatMap(c => hrany(c.B, c.zav)), H = O.ciary.filter(c => c.vzor).flatMap(c => hrany(c.B, c.zav));
  if (p.ciara === 'vlnovka') return plne.concat(vlnovka(H, p.mierka));
  const V = (VZORY[p.ciara] || []).map(v => v * p.mierka), per = V.reduce((a, b) => a + b, 0), L = H.reduce((s, [a, b]) => s + Math.hypot(b[0] - a[0], b[1] - a[1]), 0);
  if (!per || L / per * V.length / 2 > MAX_USEKOV) return plne.concat(H);
  const out = plne; let j = 0, zost = V[0];      // j = časť vzoru (párne = čiarka), zost = koľko z nej ešte ostáva
  for (const [a, b] of H) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]); let t = 0; const bod = u => [a[0] + (b[0] - a[0]) * u / L, a[1] + (b[1] - a[1]) * u / L];
    while (t < L) { const k = Math.min(L, t + zost); if (j % 2 === 0) out.push([bod(t), bod(k)]); zost -= k - t; t = k; if (zost <= 1e-9) { j = (j + 1) % V.length; zost = V[j]; } }
  }
  return out;
}
// vlnovka (izolácia): kľukatá čiara okolo každej hrany, kmit kolmo na hranu
function vlnovka(H, mierka) {
  const [L0, A0] = VLNA.map(v => v * mierka), out = [];
  for (const [a, b] of H) { const L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < 1e-9) continue; const u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n = [-u[1], u[0]], k = Math.max(1, Math.round(L / L0 * 2));
    if (k > MAX_USEKOV) { out.push([a, b]); continue; }
    let P = a; for (let i = 1; i <= k; i++) { const t = L * i / k, s = i === k ? 0 : (i % 2 ? A0 : -A0), Q = [a[0] + u[0] * t + n[0] * s, a[1] + u[1] * t + n[1] * s]; out.push([P, Q]); P = Q; } }
  return out;
}
// opakovanie vzoru typu čiary (mm) a podiel čiarok; null = plná čiara alebo prvok bez čiary s typom
export function vzorka(p) {
  if (!obsahKresby(p).ciary.some(c => c.vzor)) return null; if (p.ciara === 'vlnovka') return {perioda: VLNA[0] * p.mierka, podiel: 1};
  const V = VZORY[p.ciara] || [], s = V.reduce((a, b) => a + b, 0); return s ? {perioda: s * p.mierka, podiel: V.filter((_, i) => i % 2 === 0).reduce((a, b) => a + b, 0) / s} : null;
}
export function dlzkaKresby(p) {
  if (p.typ === 'kruh') return 2 * Math.PI * p.r;
  if (p.typ !== 'ciara') return obsahKresby(p).ciary.filter(c => c.vzor).reduce((s, c) => s + dlzkaKresby({typ: 'ciara', body: c.B, zavreta: c.zav}), 0);
  const B = p.body, n = B.length; let L = 0; for (let i = 0; i < n - (p.zavreta ? 0 : 1); i++) { const a = B[i], b = B[(i + 1) % n]; L += Math.hypot(b[0] - a[0], b[1] - a[1]); }
  return L;
}
// kontrola pri načítaní súboru: chybné hodnoty štýlu sa nahradia predvolenými, nezmyselný tvar = prvok sa zahodí (false)
export function platnaKresba(p) {
  const bod = q => Array.isArray(q) && q.length === 2 && q.every(Number.isFinite);
  const n = TVARY[p.typ], tvarOk = p.typ === 'kruh' ? bod(p.s) && p.r > 0 : Array.isArray(p.body) && p.body.every(bod) && (n ? p.body.length === n : p.body.length >= (p.typ === 'srafa' ? 3 : 2));
  if (!tvarOk) return false;
  if ((p.typ === 'text' || p.typ === 'popis') && !(typeof p.t === 'string' && p.t.trim())) return false;
  if (p.typ === 'kota' && !['h', 'v', 'z'].includes(p.smer)) p.smer = 'z';
  if ('os' in p && !(bod(p.os) && Math.abs(Math.hypot(...p.os) - 1) < 1e-3)) delete p.os;
  if (p.typ === 'srafa') { if (!VZORY_SRAFY.some(([k]) => k === p.vzor)) p.vzor = 'sikma'; if (!(p.roz > 0)) p.roz = 100; if (!Number.isFinite(p.uhol)) p.uhol = 0; }
  if (p.typ === 'vyska' && !Number.isFinite(p.v)) p.v = 0;
  if (p.typ === 'text' && !Number.isFinite(p.u)) p.u = 0;
  if (!(p.vp > 0)) p.vp = STYL.vp;
  if (!HRUBKY.includes(p.hrubka)) p.hrubka = STYL.hrubka;
  if (!/^#[0-9A-Fa-f]{6}$/.test(p.farba || '')) p.farba = STYL.farba;
  if (!TYPY.some(([k]) => k === p.ciara)) p.ciara = STYL.ciara;
  if (!(p.mierka > 0)) p.mierka = STYL.mierka;
  return true;
}
