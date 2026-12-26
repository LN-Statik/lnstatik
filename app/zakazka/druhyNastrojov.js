// Rýchle voľby nástroja: druh (ikona), rozmer (číslo) a poloha – líce steny, bod vloženia stĺpa, parapet okna, pánty dverí (23. 12. používateľ: „keď vyberiem prvok stena, tak musí byť rýchla voľba, akú stenu… a rozmery“, „ak stlačím Ctrl a točím kolieskom… šírku steny alebo že 300 (IPE)“).
//   Mení tie isté voľby ako pravý panel (kreslenie.moznosti). Ponúka vyrábané hrúbky, profily z tabuľky a bežné prierezy; iný rozmer sa dá napísať. Poradie druhov = bežné prvé (kým si ich používateľ nezvolí sám).
// Vlastník: tento súbor (len údaje, nič nekreslí); zvonka druhyMiesta(miesto) → [{k, n (názov), ik (ikona) | vzor: ['ciara' | 'srafa', kľúč], nastroj, volby (kľúč v moznosti), je(o), daj(o, minulé), pole(o) → čo si druh pamätá, prerus?}…],
//   aktDruh(miesto, nástroj, M) → druh | null, rozmery(druh, o, m) → {text, L: [{n, t? (doplnok), je, daj(o)}…], iny: {znak, daj(čísla) → fn(o) | null} | null} | null, poloha(druh, o) → {typ: 'lice' | 'bod' | 'parapet' | 'panty', akt, L: [[hodnota, názov]…], daj(o, v)} | null,
//   krokVolby(nástroj, M, m, 'rozmer' | 'poloha', ±1 | 0) → {zmen(M), popis} | null (koliesko na ploche), krokPrvku(prvok, m, ±1 | 0) → {zapis(model, prvok), popis} | null,
//   rozmeryPrvku(prvok, m) → {miesto, text, L: [{n, je, zapis(model, prvok), popis()}…], iny: (čísla) → zapis | null} | null a polohaPrvku(prvok) → ako poloha(), len zapis(model, prvok, v) namiesto daj | null (vybratý prvok).
import {MURIVO} from '../model/tvarnice.js';
import {zmenHrubku, zmenLic} from '../model/upravy.js';
import {PROFILY, profil, platnyMaterial} from '../model/profily.js';
import {vsetkyTypy} from '../model/typSteny.js';
import {vsetkyTypyStropov} from '../model/strop.js';
import {SDOSKA0, HRUBKY_KER} from '../model/stropDoska.js';
import {PONUKA} from '../model/otvory.js';
import {DRUHY_PREKLADU} from '../model/preklady.js';
import {DOSKA} from '../model/dosky.js';
import {ROZMERY} from '../model/stresneOkno.js';
import {ULOZENIA} from '../model/odkvap.js';
import {PODDRUHY, PO_JEDNOM} from '../model/druhy.js';
import {pisRozostup} from '../model/rad.js';
import {SKUPINY_CIAR} from '../model/typyCiar.js';
import {SKUPINY_SRAF} from '../model/srafy.js';
import {HRUBKY as HRUBKY_CIAR} from '../model/kresba.js';
import {LATKY} from '../prvky/stuzenie.js';
import {HRUBKY as HRUBKY_DOSIEK} from './doskyPanel.js';
import {rozTu} from './kreslenieKrovu.js';
import {BODY, STRED} from '../model/bodVlozenia.js';
import {miestoNastroja, KOTY} from './nastroje.js';

const mm = v => Math.round(v).toLocaleString('sk-SK'), desat = v => String(v).replace('.', ','), kopia = q => JSON.parse(JSON.stringify(q)), rovne = (a, b) => a.length === b.length && a.every((v, i) => v === b[i]), najblizsie = (L, v) => L.reduce((a, b) => Math.abs(b - v) < Math.abs(a - v) ? b : a);
const druh = (nastroj, k, n, ik, je, daj, x = {}) => ({nastroj, volby: nastroj, k, n, ik, je, daj, pole: () => null, ...x});

// ── druhy
const HRUBKY_STIEN = [100, 115, 125, 150, 175, 200, 250, 300, 380, 440, 500];      // stena bez materiálu
const murovana = k => druh('stena', k, MURIVO[k].n, 'stena-' + k, o => o.mat === k, (o, bolo) => { o.mat = k; o.t = bolo ? bolo.t : najblizsie(MURIVO[k].hr, o.t); }, {pole: o => ({t: o.t})});
// prierez nosníka a stĺpa: drevo, betón a skupiny oceľových profilov
const PRIEREZ = ['s', 'mat', 'pf', 'kruh', 'c'], skupina = pf => (PROFILY.find(([, L]) => L.includes(pf)) || [])[0], prierezu = o => o.mat === 'ocel' ? skupina(o.pf) || 'ocel' : o.mat === 'beton' ? (o.kruh ? 'kruh' : 'beton') : 'drevo';
const zPrierezu = (nastroj, k, n, nove) => druh(nastroj, k, n, nastroj + '-' + k, o => prierezu(o) === k, (o, bolo) => { for (const q of PRIEREZ) delete o[q]; Object.assign(o, kopia(bolo || nove)); platnyMaterial(o, nastroj === 'nosnik'); }, {pole: o => kopia(Object.fromEntries(PRIEREZ.filter(q => o[q] !== undefined).map(q => [q, o[q]])))});
const ocel = (nastroj, k, pf) => zPrierezu(nastroj, k, k, {mat: 'ocel', pf});
const sada = o => o.kde === 'dnu' ? o.dnu : o, kridla = (d, L) => L.map(([v, n]) => druh(d, String(v), n, d + '-' + v, o => o.kr === v, o => { o.kr = v; }));
const otvor = (nastroj, k, n, s) => druh(nastroj, k, n, 'otvor-' + k, o => o.d === k, (o, bolo) => { o.d = k; o.s = (bolo || s).slice(); }, {pole: o => o.s.slice()});
const sposob = (nastroj, L) => L.map(([v, n]) => druh(nastroj, v, n, nastroj + '-' + v, o => o.sposob === v, o => { o.sposob = v; }, {prerus: true}));
const krovu = nastroj => PODDRUHY[nastroj].map(([k, n]) => druh(nastroj, k, n, nastroj + '-' + k, o => (o.pred || PODDRUHY[nastroj][0][0]) === k, o => { if (o.pred === k) return; o.pred = k; o.tid = null; }));
const jediny = nastroj => [druh(nastroj, nastroj, '', nastroj, () => true, () => {})], ciary = nastroj => SKUPINY_CIAR.flatMap(q => q[1]).map(([k, n]) => druh(nastroj, k, n[0].toUpperCase() + n.slice(1), null, o => o.ciara === k, o => { o.ciara = k; }, {volby: 'kresba', vzor: ['ciara', k]}));
const poradie = (D, prve) => [...prve.map(k => D.find(d => d.k === k)), ...D.filter(d => !prve.includes(d.k))];
const DRUHY = {
  stena: [...['ker', 'por', 'dt', 'zb'].map(murovana), druh('dstena', 'dr', 'Drevená', 'stena-dr', () => true, () => {}), ...['vap', 'teh', 'kam'].map(murovana), druh('stena', 'x', 'Bez materiálu', 'stena-x', o => !o.mat, o => { o.mat = null; })],
  stlp: [zPrierezu('stlp', 'drevo', 'Drevo', {s: [140, 140]}), ocel('stlp', 'HEB', 'HEB 140'), ocel('stlp', 'Jakl', 'jakl 100 × 100 × 5'), ocel('stlp', 'Rúrka', 'rúrka ø133 × 5'), zPrierezu('stlp', 'beton', 'Betón', {mat: 'beton', s: [300, 300]}), zPrierezu('stlp', 'kruh', 'Betón okrúhly', {mat: 'beton', s: [300, 300], kruh: true}), ocel('stlp', 'HEA', 'HEA 140'), ocel('stlp', 'IPE', 'IPE 200'), ocel('stlp', 'UPN', 'UPN 140')],
  nosnik: [zPrierezu('nosnik', 'drevo', 'Drevo', {mat: 'drevo', s: [140, 200]}), ocel('nosnik', 'IPE', 'IPE 200'), ocel('nosnik', 'HEB', 'HEB 160'), zPrierezu('nosnik', 'beton', 'Betón', {mat: 'beton', s: [300, 400]}), ocel('nosnik', 'HEA', 'HEA 160'), ocel('nosnik', 'UPN', 'UPN 160'), ocel('nosnik', 'Jakl', 'jakl 100 × 100 × 5')],
  strop: [...[['zb', 'Železobetón'], ['ker', 'Keramický']].map(([k, n]) => druh('sdoska', k, n, 'strop-' + k, o => o.d === k, (o, bolo) => { for (const q of ['nad', 'roz', 'ven']) delete o[q]; Object.assign(o, kopia(bolo || SDOSKA0[k]), {u: o.u}); }, {pole: ({sposob: _, smer, ...o}) => kopia(o)})), druh('strop', 'dr', 'Drevený', 'strop-dr', () => true, () => {})],
  okno: kridla('okno', [[1, 'Jednokrídlové'], [2, 'Dvojkrídlové'], [0, 'Pevné']]), dvere: kridla('dvere', [[1, 'Jednokrídlové'], [2, 'Dvojkrídlové'], ['s', 'Posuvné'], [0, 'Otvor bez dverí']]),
  otvorStropu: [otvor('otvorStropu', 'schody', 'Schodisko', [2600, 900]), otvor('otvorStropu', 'komin', 'Pre komín', [500, 500]), otvor('vylez', 'vylez', 'Výlez', [1200, 700])],
  preklad: [['steny', 'Podľa steny', 'auto'], ...DRUHY_PREKLADU.filter(q => q[0] !== 'bez').map(q => [...q, q[0]])].map(([k, n, ik]) => druh('preklad', k, n, 'preklad-' + ik, o => o.d === k, o => { o.d = k; })),
  veniec: sposob('veniec', [['stena', 'V stene'], ['volny', 'Voľný']]), zaklad: sposob('zaklad', [['stena', 'Pod stenu'], ['volny', 'Voľný']]),
  oplast: HRUBKY_DOSIEK.map(([k, n, T]) => druh('oplast', k, n, 'oplast-' + (k === 'osb' ? 'osb' : 'pregl'), o => o.v.k === k, o => { o.v = {...o.v, ...DOSKA(k, T.includes(o.v.t) ? o.v.t : T[1])}; })),
  strecha: ULOZENIA.map(([k, , popis]) => druh('strecha', k, popis[0].toUpperCase() + popis.slice(1), 'ulozenie-' + k, o => o.uloz === k, o => { o.uloz = k; })), vaznik: krovu('vaznik'), krov: krovu('krov'), panel: krovu('panel'),
  stuz: [['stuzDp', 'Dolný pás'], ['stuzDd', 'Kríže na diagonálach'], ['stuzPd', 'Pozdĺžne diagonál'], ['stuzHp', 'Horný pás']].map(([k, n]) => druh(k, k, n, k, () => true, () => {})),
  ...Object.fromEntries(['komin', 'patka', 'zdoska', 'vaznica', 'prut', 'stresneOkno', 'kopia'].map(k => [k, jediny(k)])), ...Object.fromEntries(['ciara', 'obdlznik', 'kruh', 'obluk'].map(k => [k, ciary(k)])),
  srafa: poradie(SKUPINY_SRAF.flatMap(q => q[1]).map(([k, n]) => druh('srafa', k, n[0].toUpperCase() + n.slice(1), null, o => o.vzor === k, o => { o.vzor = k; }, {vzor: ['srafa', k]})), ['sikma', 'zelezobeton', 'tehla', 'drevoPriecne', 'izolacia']),
  kota: KOTY.map(([k, n]) => druh(k, k, n, k, () => true, () => {}, {volby: 'kresba'})),
};
export const druhyMiesta = miesto => DRUHY[miesto] || [];
export const aktDruh = (miesto, nastroj, M) => druhyMiesta(miesto).filter(d => d.nastroj === nastroj).find(d => d.je(M[d.volby])) || null;

// ── rozmery: jedno číslo alebo dvojica; text = čo svieti v lište
const jedno = (L, akt, zapis, {j = '', min = 1, max = Infinity} = {}) => ({text: desat(akt) + j, L: L.map(v => ({n: desat(v) + j, je: v === akt, daj: o => zapis(o, v)})), iny: {znak: j || 'mm', daj: ([v]) => v >= min && v <= max ? o => zapis(o, v) : null}});
const dvojica = (L, akt, zapis, min = 20) => ({text: akt.map(mm).join(' × '), L: L.map(v => ({n: v.map(mm).join(' × '), je: rovne(v, akt), daj: o => zapis(o, v.slice())})), iny: {znak: '×', daj: ([a, b = a]) => a >= min && b >= min ? o => zapis(o, [a, b]) : null}});
const styri = L => L.map(v => [v, v]), kratko = pf => pf.replace(/^jakl /, '').replace(/^rúrka /, '').replace(/ × /g, '×'), vlastne = L => ({...L, iny: null});
const rozostupov = (o, k, jeden, L) => ({text: !o.rad ? jeden : k == null ? (o.roz ? 'po ' + mm(o.roz) : 'dve') : 'po ' + pisRozostup(rozTu(o, k)), L: [{n: jeden, je: !o.rad, daj: q => { q.rad = false; }}, ...L.map(v => ({n: v == null ? 'dve krajné' : 'po ' + mm(v), je: !!o.rad && (k == null ? o.roz : rozTu(o, k)) === v, daj: q => { q.rad = true; if (k == null) q.roz = v; else q.rozy = {...q.rozy, [k]: v}; }}))], iny: {znak: 'mm', daj: ([v]) => v >= 50 ? q => { q.rad = true; if (k == null) q.roz = v; else q.rozy = {...q.rozy, [k]: v}; } : null}});
const prierezy = (d, o) => { const zapis = (q, s) => { q.s = s; delete q.pf; platnyMaterial(q, d.nastroj === 'nosnik'); }; if (o.mat !== 'ocel') return o.kruh ? jedno([200, 250, 300, 350, 400], o.s[0], (q, v) => { q.s = [v, v]; }, {min: 50}) : dvojica(o.mat === 'beton' ? (d.nastroj === 'stlp' ? [...styri([200, 250, 300, 350, 400]), [250, 400], [300, 500]] : [[250, 300], [300, 300], [300, 400], [300, 500]]) : d.nastroj === 'stlp' ? styri([100, 120, 140, 160, 180, 200]) : [[100, 160], [120, 200], [140, 200], [140, 240], [160, 240], [200, 280]], o.s, zapis);
  const sk = skupina(o.pf); if (!sk) return dvojica([], o.s, zapis); return vlastne({text: sk === 'Jakl' || sk === 'Rúrka' ? kratko(o.pf) : o.pf, L: PROFILY.find(q => q[0] === sk)[1].map(pf => ({n: sk === 'Jakl' || sk === 'Rúrka' ? kratko(pf) : pf.slice(sk.length + 1), t: desat(profil(pf).kg) + ' kg/m', je: pf === o.pf, daj: q => { q.pf = pf; platnyMaterial(q, d.nastroj === 'nosnik'); }}))}); };
const typov = (T, o, text, n) => vlastne({text: text(T.find(t => t.id === o.tid) || T[0]), L: T.map(t => ({n: n(t), t: text(t), je: t.id === o.tid, daj: q => { q.tid = t.id; }}))}), naS = (q, s) => { q.s = s; };
const ROZMER = {
  stena: (d, o) => jedno(o.mat ? MURIVO[o.mat].hr : HRUBKY_STIEN, o.t, (q, v) => { q.t = v; }, {min: 20}), dstena: (d, o, m) => typov(vsetkyTypy(m.typy), o, t => t.pred + ' ' + t.h, t => t.n), stlp: prierezy, nosnik: prierezy,
  sdoska: (d, o) => o.d === 'ker' ? vlastne(jedno(HRUBKY_KER.map(q => q[0]), o.v, (q, v) => { [q.v, q.nad] = HRUBKY_KER.find(x => x[0] === v); })) : jedno([150, 180, 200, 220, 250], o.v, (q, v) => { q.v = v; }, {min: 50, max: 1000}), strop: (d, o, m) => typov(vsetkyTypyStropov(m.typy), o, t => t.b + ' × ' + t.h, t => t.n),
  ...Object.fromEntries(['okno', 'dvere'].map(k => [k, (d, o) => { const s = sada(o); return {...dvojica(PONUKA[k].map(q => q.slice(0, 2)), [s.w, s.h], (q, [w, h]) => { const r = PONUKA[k].find(x => x[0] === w && x[1] === h); Object.assign(sada(q), {w, h}, r ? {p: r[2]} : {}); }, 100)}; }])),
  otvorStropu: (d, o) => dvojica(o.d === 'komin' ? [[500, 500], [600, 600], [800, 500]] : [[2600, 900], [2800, 1000], [3000, 1000]], o.s, naS, 200), vylez: (d, o) => dvojica([[1200, 600], [1200, 700], [1400, 700]], o.s, naS, 200), komin: (d, o) => dvojica([...styri([320, 380, 400, 500]), [600, 400]], o.s, naS, 100),
  veniec: (d, o) => o.sposob === 'volny' ? dvojica([[200, 250], [250, 250], [300, 250], [300, 300]], [o.volny.s, o.volny.v], (q, [s, v]) => { Object.assign(q.volny, {s, v}); }, 50) : jedno([200, 250, 300, 400], o.v.v, (q, v) => { q.v.v = v; }, {min: 50}), zaklad: (d, o) => dvojica([[400, 500], [500, 500], [600, 500], [600, 800]], [o.v.s, o.v.v], (q, [s, v]) => { Object.assign(q.v, {s, v}); }, 50),
  patka: (d, o) => dvojica(styri([500, 600, 800, 1000]), o.s, naS, 100), zdoska: (d, o) => jedno([150, 200, 250], o.v, (q, v) => { q.v = v; }, {min: 50}), oplast: (d, o) => vlastne(jedno(HRUBKY_DOSIEK.find(q => q[0] === o.v.k)[2], o.v.t, (q, t) => { q.v = {...q.v, ...DOSKA(q.v.k, t)}; })),
  strecha: (d, o) => jedno([15, 18, 20, 22, 25, 27, 30, 35, 38, 40, 45], o.u, (q, v) => { q.u = v; }, {j: '°', min: 0, max: 80}), vaznik: (d, o) => PO_JEDNOM.has(d.k) ? null : rozostupov(o, d.k, 'jeden', [800, 900, 1000, 1200]), krov: (d, o) => PO_JEDNOM.has(d.k) ? null : rozostupov(o, d.k, 'jedna', [800, 900, 1000, 1200]), vaznica: (d, o) => rozostupov(o, null, 'jedna', [null, 2000, 2500, 3000]),
  prut: (d, o) => dvojica([[80, 80], [100, 140], [120, 120], [140, 140]], o.s, naS), stresneOkno: (d, o) => dvojica(ROZMERY, o.s, naS, 200), kopia: (d, o) => jedno([1, 2, 3, 4, 5, 6, 8, 10], o.n, (q, v) => { q.n = Math.round(v); }, {min: 1, max: 200}), srafa: (d, o) => jedno([50, 75, 100, 150, 200, 300], o.roz, (q, v) => { q.roz = v; }), ...Object.fromEntries(['stuzDp', 'stuzDd', 'stuzPd', 'stuzHp'].map(k => [k, (d, o) => vlastne({text: o.s.join(' × '), L: LATKY.map(([, n, s, tr]) => ({n, je: rovne(s, o.s), daj: q => { q.s = s.slice(); q.tr = tr; }}))})])),
  ...Object.fromEntries(['ciara', 'obdlznik', 'kruh', 'obluk'].map(k => [k, (d, o) => vlastne(jedno(HRUBKY_CIAR, o.hrubka, (q, v) => { q.hrubka = v; }))])),
};
export const rozmery = (d, o, m) => d && ROZMER[d.nastroj] ? ROZMER[d.nastroj](d, o, m) : null;

// ── poloha: kde na prvku je kurzor (Shift + koliesko)
const LICE = [['os', 'os'], ['l', 'ľavé líce'], ['p', 'pravé líce']], lice = o => ({typ: 'lice', akt: o.ref || 'os', L: LICE, daj: (q, v) => { q.ref = v; }}), bod = o => ({typ: 'bod', akt: o.bod == null ? STRED : o.bod, L: BODY, daj: (q, v) => { if (v === STRED) delete q.bod; else q.bod = v; }});
const PARAPETY = [0, 600, 900, 1200, 1500], parapet = o => { const p = sada(o).p; return {typ: 'parapet', akt: p, L: (PARAPETY.includes(p) ? PARAPETY : [...PARAPETY, p].sort((a, b) => a - b)).map(v => [v, 'parapet ' + mm(v)]), daj: (q, v) => { sada(q).p = v; }}; }, KRAJE = [['os', 'os'], ['l', 'ľavý kraj'], ['p', 'pravý kraj']], kraj = o => o.sposob === 'stena' ? null : {typ: 'lice', akt: o.kraj || 'os', L: KRAJE, daj: (q, v) => { if (v === 'os') delete q.kraj; else q.kraj = v; }};      // kraj = voľný pás, voľný veniec, nosník, väzník, krokvy, väznica
const PANTY = [['l', 'pánty vľavo'], ['p', 'pánty vpravo']], panty = o => o.kr === 1 ? {typ: 'panty', akt: o.ruka, L: PANTY, daj: (q, v) => { q.ruka = v; }} : null;
const krajKrovu = o => PO_JEDNOM.has(o.pred) ? null : kraj(o), POLOHA = {vaznik: krajKrovu, krov: krajKrovu, vaznica: krajKrovu, stena: lice, dstena: lice, stlp: bod, patka: bod, komin: bod, otvorStropu: bod, vylez: bod, okno: parapet, dvere: panty, nosnik: kraj, zaklad: kraj, veniec: kraj};
export const poloha = (d, o) => d && POLOHA[d.nastroj] ? POLOHA[d.nastroj](o) : null;

// ── koliesko na ploche: Ctrl = ďalší rozmer, Shift = ďalšia poloha (0 = len či sa dá)
export function krokVolby(nastroj, M, m, co, z) {
  const miesto = miestoNastroja(nastroj), d = aktDruh(miesto, nastroj, M) || druhyMiesta(miesto).find(q => q.nastroj === nastroj); if (!d) return null; const o = M[d.volby];
  if (co === 'poloha') { const p = poloha(d, o); if (!p) return null; const n = p.L.length, [v, popis] = p.L[(Math.max(0, p.L.findIndex(q => q[0] === p.akt)) + z + n) % n]; return {zmen: Q => p.daj(Q[d.volby], v), popis}; }
  const R = rozmery(d, o, m); if (!R || R.L.length < 2) return null; const i = R.L.findIndex(q => q.je), j = i < 0 ? 0 : Math.max(0, Math.min(R.L.length - 1, i + z)), daj = R.L[j].daj, Q = kopia(M); daj(Q[d.volby]); return {zmen: X => daj(X[d.volby]), popis: (d.n && d.k !== 'x' ? d.n + ' ' : '') + rozmery(d, Q[d.volby], m).text};
}

// ── to isté pre vybraté prvky (spodný panel; Ctrl + koliesko): tie isté ponuky, zapisujú sa do prvku v modeli
const dajPrierez = (q, o, nosnik) => { for (const x of PRIEREZ) delete q[x]; Object.assign(q, kopia(Object.fromEntries(PRIEREZ.filter(x => o[x] !== undefined).map(x => [x, o[x]])))); platnyMaterial(q, nosnik); };
const jedenUdaj = k => ({volby: kopia, zapis: (M, q, o) => { q[k] = o[k]; }}), tyc = nosnik => ({volby: p => kopia({...p, mat: p.mat || 'drevo'}), zapis: (M, q, o) => dajPrierez(q, o, nosnik)});
const PRVOK = {stena: {volby: p => p.tid ? null : {mat: p.mat || null, t: p.t}, zapis: (M, q, o) => zmenHrubku(M.prvky, q, o.t)}, stlp: tyc(false), nosnik: tyc(true), sdoska: {volby: kopia, zapis: (M, q, o) => { q.v = o.v; if (o.nad != null) q.nad = o.nad; }}, zdoska: jedenUdaj('v'), ...Object.fromEntries(['patka', 'komin', 'prut', 'stresneOkno', 'otvorStropu'].map(k => [k, jedenUdaj('s')]))};
export function rozmeryPrvku(p, m) {
  const X = PRVOK[p.typ], o = X && X.volby(p), d = o && druhyMiesta(miestoNastroja(p.typ)).find(q => (q.nastroj === p.typ || p.typ === 'otvorStropu') && q.je(o)), R = d && rozmery(d, o, m); if (!R) return null;
  const uprav = daj => q => { const x = X.volby(q); daj(x); return x; }, sDruhom = t => (d.n && d.k !== 'x' && !t.startsWith(d.n) ? d.n + ' ' : '') + t, zapis = daj => (M, q) => X.zapis(M, q, uprav(daj)(q));
  return {miesto: miestoNastroja(d.nastroj), text: R.text, L: R.L.map(r => ({n: r.n, je: r.je, zapis: zapis(r.daj), popis: () => sDruhom(rozmery(d, uprav(r.daj)(p), m).text)})), iny: R.iny && (c => { const daj = R.iny.daj(c); return daj && zapis(daj); })};
}
export const polohaPrvku = p => p.typ === 'stena' ? {typ: 'lice', akt: p.ref || 'os', L: LICE, zapis: (M, q, v) => zmenLic(M.prvky, q, v)} : null;
export function krokPrvku(p, m, z) { const R = rozmeryPrvku(p, m); if (!R || R.L.length < 2) return null; const i = R.L.findIndex(q => q.je), q = R.L[i < 0 ? 0 : Math.max(0, Math.min(R.L.length - 1, i + z))]; return {popis: q.popis(), zapis: q.zapis}; }
