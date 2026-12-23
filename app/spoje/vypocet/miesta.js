// Miesta spojov: všetky dotyky tej istej dvojice prvkov pri sebe = jedno miesto. Miesto vie, čo je na čom, kde to je a ktoré iné miesta sú rovnaké (kl).
//   miesto {id: 'n5|v15' (viac miest tej istej dvojice '…#1'), druh: 'námetok na väzníku', popis: 'N5 na V15', kl (kľúč rovnakosti), k: [odkaz, odkaz] (prvé sa pripája a nesie značku), kusy: [a, b] (hlavné kusy), D: [dotyk], c: [x, y, z], o (obal), u (smer prvého v pôdoryse), konci: [a tam končí, b tam končí],
//     vys: 'd' | 'h' | 'hd' | '' (dotyk dole, hore, oboje), styk: 'hore' (leží na druhom) | 'celo' (končí na ňom čelom) | 'bok' (vedľa neho), tvar: 'bod' | 'dlzka' | 'vyska', dl: {P, u, S: [od, do]} (pri dĺžke – čiara dotyku), z: [od, do] (pri výške), tiche (dotyk, ktorý sám spoj nepotrebuje – nehlási sa)}
// Vlastník: tento súbor (KNOW-HOW, časom na server); zvonka miestaModelu(kusy, dotyky) → [miesto], miestoZDotykov(D, i?) → miesto (aj pre ručne vybratú dvojicu), menoKusu(kus, na?) → 'N5', nazov(kus, vnútri prvku?) → [prvý pád, na čom, čoho], vyskaKusu(kus) → 'h' | 'd' | 'v' | '', druhMiesta(a, b, tvar).
import {KONIEC, poradie} from './dotyky.js';
import {skal} from './priestor.js';

const DLHY = 900, SPOLU = 400, VEDLA = 60;      // mm: dlhší dotyk je spoj po dĺžke (po výške); dotyky dvojice bližšie ako SPOLU (stredy) alebo VEDLA (kraje) sú jedno miesto
// názov: [prvý pád, na (čom), (kus) čoho]; kusy klasického krovu a stropu majú vlastné mená
const NAZOV = {V: ['väzník', 'väzníku', 'väzníka'], N: ['námetok', 'námetku', 'námetku'], PN: ['nárožný väzník', 'nárožnom väzníku', 'nárožného väzníka'], K: ['krokva', 'krokve', 'krokvy'], KR: ['krokva', 'krokve', 'krokvy'], NK: ['nárožná krokva', 'nárožnej krokve', 'nárožnej krokvy'], UK: ['úžľabná krokva', 'úžľabnej krokve', 'úžľabnej krokvy'], P: ['väznica', 'väznici', 'väznice'], W: ['zavetrovací väzník', 'zavetrovacom väzníku', 'zavetrovacieho väzníka'], GL: ['rebrík', 'rebríku', 'rebríka'],
  DS: ['drevená stena', 'drevenej stene', 'steny'], ST: ['strop', 'strope', 'stropu'], VY: ['výmena', 'výmene', 'výmeny'], SL: ['stĺp', 'stĺpe', 'stĺpa'], NO: ['nosník', 'nosníku', 'nosníka'], PR: ['prút', 'prúte', 'prúta'], POM: ['pomúrnica', 'pomúrnici', 'pomúrnice'], STENA: ['stena', 'stene', 'steny'], ZAKLAD: ['základ', 'základe', 'základu']};
const CASTI = {krokva: NAZOV.K, 'väzný trám': ['väzný trám', 'väznom tráme', 'väzného trámu'], 'klieština': ['klieština', 'klieštine', 'klieštiny'], 'hambálok': ['hambálok', 'hambálku', 'hambálku'], 'stĺpik': ['stĺpik', 'stĺpiku', 'stĺpika'], 'stĺp': NAZOV.SL, vzpera: ['vzpera', 'vzpere', 'vzpery'], 'pásik': ['pásik', 'pásiku', 'pásika'], 'väznica': NAZOV.P, 'výmena': ['výmena', 'výmene', 'výmeny'], stropnica: ['stropnica', 'stropnici', 'stropnice'], 'čelná stropnica': ['čelná stropnica', 'čelnej stropnici', 'čelnej stropnice'], 'bočnica výlezu': ['bočnica výlezu', 'bočnici výlezu', 'bočnice výlezu'],
  stojka: ['stĺpik', 'stĺpiku', 'stĺpika'], prah: ['dolný prah', 'dolnom prahu', 'dolného prahu'], vrch: ['horný prah', 'hornom prahu', 'horného prahu'], preklad: ['preklad', 'preklade', 'prekladu'], parapet: ['parapetná priečka', 'parapetnej priečke', 'parapetnej priečky']};
export const nazov = (k, kus = false) => (kus || k.skup === 'K' || k.skup === 'P' || k.skup === 'ST') && CASTI[k.cast] || NAZOV[k.skup] || CASTI[k.cast] || Array(3).fill(k.cast || k.skup.toLowerCase());
const HORE = new Set(['hp', 'krokva']), DOLE = new Set(['dp', 'väzný trám']), VAZNIKY = new Set(['V', 'N', 'PN']), VEDLA_SEBA = new Set(['V', 'N', 'PN', 'K', 'KR']), BEZ_VYSKY = new Set(['DS', 'ST', 'SL', 'NO', 'POM', 'STENA', 'ZAKLAD']);
const TICHE = new Set(['pomúrnica na pomúrnici', 'stena na stene', 'pomúrnica na väzníku', 'stropnica na stropnici', 'výmena na výmene', ...['zavetrovací väzník', 'rebrík'].flatMap(a => ['pomúrnici', 'stene', 'zavetrovacom väzníku', 'rebríku'].map(b => a + ' na ' + b))]);      // zavetrenie a rebrík držia na väzníkoch

// meno do vety: značka, pri múre a pomúrnici aj čo to je
export const menoKusu = (k, na = false) => k.skup === 'ZAKLAD' ? NAZOV.ZAKLAD[na ? 1 : 0] : ['POM', 'STENA', 'ST', 'VY', 'SL', 'NO', 'PR'].includes(k.skup) || (k.skup === 'K' || k.skup === 'P') && !['krokva', 'väznica'].includes(k.cast) ? nazov(k)[na ? 1 : 0] + ' ' + k.meno : k.meno;
export function druhMiesta(a, b, tvar) {
  const vnutri = a.jed === b.jed; if (!vnutri && a.skup === 'DS' && b.skup === 'DS') return tvar === 'dlzka' ? 'stena nad stenou' : 'roh a styk stien';
  if (a.skup === 'DS' && b.skup === 'ZAKLAD') return 'prah na základe'; if (a.id === b.id && a.cast === 'krokva' && b.cast === 'krokva') return 'krokvy v hrebeni'; if (a.skup === 'NK' && b.skup === 'NK') return 'nárožné krokvy vo vrchole';
  if (a.skup === 'STENA' && b.skup === 'STENA') return 'stena na stene'; const [p] = nazov(a, vnutri), [, q] = nazov(b, vnutri); return p + ' na ' + q;
}
const popisDvojice = (a, b, tvar) => a.id === b.id && a.cast === 'krokva' && b.cast === 'krokva' ? 'hrebeň ' + a.meno : a.id === b.id ? nazov(a, true)[0] + ' na ' + nazov(b, true)[1] + (b.skup === 'ST' ? '' : ' ' + a.meno) : a.skup === 'DS' && b.skup === 'DS' && tvar !== 'dlzka' ? a.meno + ' a ' + b.meno : a.skup === 'DS' && b.skup === 'ZAKLAD' ? 'prah ' + a.meno + ' na základe' : menoKusu(a) + ' na ' + menoKusu(b, true);

const stredO = o => o.map(q => (q[0] + q[1]) / 2), spolu = (a, b) => a.map((q, i) => [Math.min(q[0], b[i][0]), Math.max(q[1], b[i][1])]);
const blizko = (g, d) => Math.hypot(g.c[0] - d.c[0], g.c[1] - d.c[1]) < SPOLU || [0, 1].every(i => g.o[i][0] - VEDLA < d.o[i][1] && d.o[i][0] < g.o[i][1] + VEDLA);
const odKonca = (k, c) => { const t = (c[0] - k.P[0]) * k.u[0] + (c[1] - k.P[1]) * k.u[1]; return Math.min(t - k.S[0], k.S[1] - t); }, rozsahPo = (V, P, u) => { const T = V.map(q => (q[0] - P[0]) * u[0] + (q[1] - P[1]) * u[1]); return [Math.min(...T), Math.max(...T)]; };
const rohyO = o => [[o[0][0], o[1][0]], [o[0][1], o[1][0]], [o[0][1], o[1][1]], [o[0][0], o[1][1]]];
export const vyskaKusu = k => BEZ_VYSKY.has(k.skup) ? '' : HORE.has(k.cast) ? 'h' : DOLE.has(k.cast) ? 'd' : VAZNIKY.has(k.skup) ? 'v' : '';

// keď sú dotyky tej istej dvojice raz tak a raz onak (nárožný väzník končí na väzníku dole, hore končí väzník na ňom), platí poradie skupín
const opacny = d => ({...d, a: d.b, b: d.a, n: [-d.n[0], -d.n[1], -d.n[2]]});
function zhodne(D) { const p = D[0].a.jed, [x, y] = [D[0].a, D[0].b]; if (D.every(d => d.a.jed === p) || !D.every(d => [x.jed, y.jed].includes(d.a.jed) && [x.jed, y.jed].includes(d.b.jed))) return D; const prvy = poradie(x) <= poradie(y) ? x.jed : y.jed; return D.map(d => d.a.jed === prvy ? d : opacny(d)); }
export function miestoZDotykov(D0, i = 0) {
  const D = zhodne(D0);
  // hlavný dotyk = najväčší; pri väzníkoch radšej pás než výplň
  const vaha = d => d.r[0] * d.r[1] * (['v'].includes(vyskaKusu(d.a)) || vyskaKusu(d.b) === 'v' ? 0.2 : 1), H = D.reduce((p, d) => vaha(d) > vaha(p) ? d : p), {a, b} = H, o = D.map(d => d.o).reduce(spolu), c = stredO(o);
  const V = [...new Set(D.flatMap(d => [vyskaKusu(d.a), vyskaKusu(d.b)]))], vys = (V.includes('h') ? 'h' : '') + (V.includes('d') ? 'd' : ''), konci = [a, b].map(k => (!k.zvisly || k.skup === 'DS') && k.skup !== 'ZAKLAD' && Math.min(...D.filter(d => d.a.jed === k.jed || d.b.jed === k.jed).map(d => odKonca(k, d.c))) < KONIEC);
  // po dĺžke: dotyk dlhší ako DLHY v pôdoryse (aj dva väzníky alebo krokvy tesne vedľa seba); po výške: drevené steny a stĺpy vedľa seba
  const nosny = b.skup === 'ZAKLAD' ? a : a.skup === 'POM' || a.skup === 'DS' ? a : b, cs = Math.abs(a.u[0] * b.u[0] + a.u[1] * b.u[1]), dvaja = cs > 0.99 && VEDLA_SEBA.has(a.skup) && VEDLA_SEBA.has(b.skup), sD = rozsahPo(D.flatMap(d => rohyO(d.o)), nosny.P, nosny.u), dlhy = sD[1] - sD[0] > DLHY && D.some(d => Math.abs(d.n[2]) > 0.5 || dvaja || a.skup === 'W' || a.skup === 'GL'), vz = o[2][1] - o[2][0], vysoky = !dlhy && vz > DLHY && (a.skup === 'DS' || b.skup === 'DS' || a.skup === 'SL');
  const tvar = dlhy ? 'dlzka' : vysoky ? 'vyska' : 'bod', uhol = cs > 0.99 || b.skup === 'ZAKLAD' ? 'r' : cs < 0.09 ? 'k' : 's', druh = druhMiesta(a, b, tvar), k = a.jed === b.jed ? [a.ref, b.ref] : [a.jed, b.jed];
  const styk = Math.abs(H.n[2]) > 0.95 ? 'hore' : Math.abs(skal(a.os, H.n)) > 0.5 ? 'celo' : Math.abs(H.n[2]) > 0.5 ? 'hore' : 'bok', kl = [druh, (konci[0] ? '|' : '-') + (konci[1] ? '|' : '-'), vys || '-', uhol, styk, tvar].join(' ');
  return {id: k.join('|') + (i ? '#' + i : ''), druh, popis: popisDvojice(a, b, tvar), kl, k, kusy: [a, b], D, c, o, u: a.u, konci, vys, uhol, styk, tvar, ...(dlhy ? {dl: {P: nosny.P, u: nosny.u, S: sD, nosny}} : {}), ...(vysoky ? {z: o[2].slice()} : {}), ...(TICHE.has(druh) || (druh === 'väzný trám na pomúrnici' && styk === 'celo') || (druh === 'krokva na námetku' && styk === 'bok') || a.skup === 'POM' && b.skup === 'STENA' && a.meno !== b.meno ? {tiche: true} : {})};      // krokvička vedľa konca námetku drží na väzníku; pomúrnica preložená cez roh leží aj na susednej stene
}

// dvojica: celé prvky, pri krove a strope ich kusy
const dvojica = d => [d.a.jed, d.b.jed].sort().join('|');
export function miestaModelu(D) {
  const G = new Map(); for (const d of D) { const q = dvojica(d), L = G.get(q) || G.set(q, []).get(q), naj = L.filter(g => blizko(g, d)); if (!naj.length) { L.push({D: [d], o: d.o, c: d.c}); continue; }
    const g = naj[0]; g.D.push(d); g.o = spolu(g.o, d.o); for (const x of naj.slice(1)) { g.D.push(...x.D); g.o = spolu(g.o, x.o); L.splice(L.indexOf(x), 1); } g.c = stredO(g.o); }
  const M = []; for (const L of G.values()) { L.sort((p, q) => p.c[0] - q.c[0] || p.c[1] - q.c[1]).forEach((g, i) => M.push(miestoZDotykov(g.D, i))); }
  const Z = zluc(M); poloha(Z); podlozene(Z); hranou(Z); return Z;
}
// drevo na rohu dvoch pomúrnic (nárožný väzník) = jedno uloženie; dvojica klieštin z oboch strán krokvy = jedno miesto (svorník ide cez všetky tri)
function zluc(M) {
  const out = [], pri = new Map(); for (const g of M) { const [a, b] = g.kusy, par = a.id === b.id && a.cast !== b.cast && Math.abs(g.D[0].n[2]) < 0.1 && a.t && Math.abs(skal2(a.u, b.u)) > 0.99, roh = b.skup === 'POM' && g.tvar === 'bod' && a.skup !== 'POM', kluc = roh ? g.k[0] : par ? b.ref + '|' + a.cast : null, blizky = par ? PAR : VEDLA;
    const o = kluc && (pri.get(kluc) || pri.set(kluc, []).get(kluc)), h = o && o.find(x => [0, 1, 2].every(i => x.o[i][0] - blizky < g.o[i][1] && g.o[i][0] < x.o[i][1] + blizky)); if (o && !h) o.push(g); if (!h) { out.push(g); continue; }
    const z = miestoZDotykov(h.D.concat(g.D)), novy = g.k.find(r => !h.k.includes(r)); Object.assign(h, z, {id: h.id, k: novy ? [...h.k, novy] : h.k, popis: roh ? h.popis + ' a ' + b.meno : h.popis, kl: h.kl.replace(/ bod$/, roh ? ' roh bod' : ' pár bod')}); }
  return out;
}
const PAR = 260, skal2 = (a, b) => a[0] * b[0] + a[1] * b[1];      // mm: tak ďaleko od seba sú kusy z oboch strán dreva
// uloženie na stene: krajné a stredné podpery väzníka nie sú rovnaké miesta (na strednej stene spoj často nie je)
function poloha(M) {
  const G = new Map(); for (const g of M) if (g.tvar === 'bod' && ['POM', 'STENA', 'DS'].includes(g.kusy[1].skup) && g.kusy[0].skup !== 'ST') { const L = G.get(g.k[0]) || G.set(g.k[0], []).get(g.k[0]); L.push(g); }
  for (const L of G.values()) { const {P, u} = L[0].kusy[0], s = g => (g.c[0] - P[0]) * u[0] + (g.c[1] - P[1]) * u[1], X = L.map(s), a = Math.min(...X), b = Math.max(...X); L.forEach((g, i) => { if (X[i] - a > SPOLU && b - X[i] > SPOLU) { g.kl += ' stred'; g.popis += ' (stredná)'; } }); }
}
// kus väzby sa hranou dotkne aj susedného kusu, hoci hneď vedľa poriadne sedí inde (päta vzpery na väznom tráme a špička krokvy) – to nie je ďalší spoj
const UZKY = 30, OVELA = 6;
function hranou(M) {
  const V = M.filter(g => g.tvar === 'bod' && g.kusy[0].id === g.kusy[1].id), plocha = g => Math.max(...g.D.map(d => d.r[0] * d.r[1])), tenky = g => g.D.every(d => Math.min(d.r[0], d.r[1]) < UZKY);
  for (const g of V) if (tenky(g) && V.some(h => h !== g && !tenky(h) && h.k.some(r => g.k.includes(r)) && Math.hypot(h.c[0] - g.c[0], h.c[1] - g.c[1]) < SPOLU && Math.abs(h.c[2] - g.c[2]) < SPOLU && plocha(h) > OVELA * plocha(g))) g.tiche = true;
}
// stena, ktorá stojí po celej dĺžke na čele alebo na stropnici, nepotrebuje spoj aj do každej priečnej stropnice
function podlozene(M) { const S = new Set(M.filter(g => g.tvar === 'dlzka' && g.kusy[0].skup === 'DS' && g.kusy[1].skup === 'ST').map(g => g.k[0])); for (const g of M) if (g.tvar === 'bod' && S.has(g.k[0]) && g.kusy[1].skup === 'ST') g.tiche = true; }
