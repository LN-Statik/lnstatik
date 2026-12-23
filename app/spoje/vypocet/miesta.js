// Miesta spojov: všetky dotyky tej istej dvojice prvkov pri sebe = jedno miesto. Miesto vie, čo je na čom, kde to je a ktoré iné miesta sú rovnaké (kl).
//   miesto {id: 'n5|v15' (viac miest tej istej dvojice '…#1'), druh: 'námetok na väzníku', popis: 'N5 na V15', kl (kľúč rovnakosti), k: [odkaz, odkaz] (prvé sa pripája a nesie značku), kusy: [a, b] (hlavné kusy), D: [dotyk], c: [x, y, z], o (obal), u (smer prvého v pôdoryse), konci: [a tam končí, b tam končí],
//     vys: 'd' | 'h' | 'hd' | '' (dotyk dole, hore, oboje), tvar: 'bod' | 'dlzka' | 'vyska', dl: {P, u, S: [od, do]} (pri dĺžke – čiara dotyku), z: [od, do] (pri výške), tiche (dotyk, ktorý sám spoj nepotrebuje – nehlási sa)}
// Vlastník: tento súbor (KNOW-HOW, časom na server); zvonka miestaModelu(kusy, dotyky) → [miesto], miestoZDotykov(D, i?) → miesto (aj pre ručne vybratú dvojicu), menoKusu(kus) → 'N5', druhMiesta(a, b).
import {KONIEC} from './dotyky.js';

const DLHY = 900, SPOLU = 400, VEDLA = 60;      // mm: dlhší dotyk je spoj po dĺžke (po výške); dotyky dvojice bližšie ako SPOLU (stredy) alebo VEDLA (kraje) sú jedno miesto
// názov skupiny: [prvý pád, na (čom)]; kusy klasického krovu a stropu majú vlastné mená
const NAZOV = {V: ['väzník', 'väzníku'], N: ['námetok', 'námetku'], PN: ['nárožný väzník', 'nárožnom väzníku'], K: ['krokva', 'krokve'], KR: ['krokva', 'krokve'], NK: ['nárožná krokva', 'nárožnej krokve'], UK: ['úžľabná krokva', 'úžľabnej krokve'], P: ['väznica', 'väznici'], W: ['zavetrovací väzník', 'zavetrovacom väzníku'], GL: ['rebrík', 'rebríku'],
  DS: ['drevená stena', 'drevenej stene'], ST: ['strop', 'strope'], SL: ['stĺp', 'stĺpe'], NO: ['nosník', 'nosníku'], PR: ['prút', 'prúte'], POM: ['pomúrnica', 'pomúrnici'], STENA: ['stena', 'stene'], ZAKLAD: ['základ', 'základe']};
const CASTI = {krokva: ['krokva', 'krokve'], 'trám': ['trám', 'tráme'], 'klieština': ['klieština', 'klieštine'], 'hambálok': ['hambálok', 'hambálku'], 'stĺpik': ['stĺpik', 'stĺpiku'], 'stĺp': ['stĺp', 'stĺpe'], vzpera: ['vzpera', 'vzpere'], 'pásik': ['pásik', 'pásiku'], 'väznica': ['väznica', 'väznici'], 'výmena': ['výmena', 'výmene'], stropnica: ['stropnica', 'stropnici'], 'čelná stropnica': ['čelná stropnica', 'čelnej stropnici'], pata: ['pätný trám', 'pätnom tráme'],
  stojka: ['stojka', 'stojke'], prah: ['prah', 'prahu'], vrch: ['vrch steny', 'vrchu steny'], preklad: ['preklad', 'preklade'], parapet: ['parapet', 'parapete']};
const nazov = k => (k.skup === 'K' || k.skup === 'P' || k.skup === 'ST') && CASTI[k.cast] || NAZOV[k.skup] || CASTI[k.cast] || [k.cast || k.skup.toLowerCase(), k.cast || k.skup.toLowerCase()];
const HORE = new Set(['hp', 'krokva']), DOLE = new Set(['dp', 'trám']), VAZNIKY = new Set(['V', 'N', 'PN']), BEZ_VYSKY = new Set(['DS', 'ST', 'SL', 'NO', 'POM', 'STENA', 'ZAKLAD']);
const TICHE = new Set(['pomúrnica na pomúrnici', 'stena na stene', 'pomúrnica na väzníku']);

// meno do vety: značka, pri múre a pomúrnici aj čo to je
export const menoKusu = (k, na = false) => k.skup === 'ZAKLAD' ? NAZOV.ZAKLAD[na ? 1 : 0] : ['POM', 'STENA', 'ST', 'SL', 'NO', 'PR'].includes(k.skup) ? nazov(k)[na ? 1 : 0] + ' ' + k.meno : k.meno;
export function druhMiesta(a, b, tvar) {
  if (a.skup === 'DS' && b.skup === 'DS') return tvar === 'dlzka' ? 'stena nad stenou' : 'roh a styk stien';
  if (a.skup === 'DS' && b.skup === 'ZAKLAD') return 'prah na základe'; if (a.id === b.id && a.cast === 'krokva' && b.cast === 'krokva') return 'krokvy v hrebeni'; if (a.skup === 'NK' && b.skup === 'NK') return 'nárožné krokvy vo vrchole';
  if (a.skup === 'STENA' && b.skup === 'STENA') return 'stena na stene'; const [p] = nazov(a), [, q] = nazov(b); return p + ' na ' + q;
}
const popisDvojice = (a, b, tvar) => a.id === b.id ? nazov(a)[0] + ' na ' + nazov(b)[1] + ' ' + a.meno : a.skup === 'DS' && b.skup === 'DS' && tvar !== 'dlzka' ? a.meno + ' a ' + b.meno : a.skup === 'DS' && b.skup === 'ZAKLAD' ? 'prah ' + a.meno + ' na základe' : menoKusu(a) + ' na ' + menoKusu(b, true);

const stredO = o => o.map(q => (q[0] + q[1]) / 2), spolu = (a, b) => a.map((q, i) => [Math.min(q[0], b[i][0]), Math.max(q[1], b[i][1])]);
const blizko = (g, d) => Math.hypot(g.c[0] - d.c[0], g.c[1] - d.c[1]) < SPOLU || [0, 1].every(i => g.o[i][0] - VEDLA < d.o[i][1] && d.o[i][0] < g.o[i][1] + VEDLA);
const odKonca = (k, c) => { const t = (c[0] - k.P[0]) * k.u[0] + (c[1] - k.P[1]) * k.u[1]; return Math.min(t - k.S[0], k.S[1] - t); }, rozsahPo = (V, P, u) => { const T = V.map(q => (q[0] - P[0]) * u[0] + (q[1] - P[1]) * u[1]); return [Math.min(...T), Math.max(...T)]; };
const rohyO = o => [[o[0][0], o[1][0]], [o[0][1], o[1][0]], [o[0][1], o[1][1]], [o[0][0], o[1][1]]];
const vyskaKusu = k => BEZ_VYSKY.has(k.skup) ? '' : HORE.has(k.cast) ? 'h' : DOLE.has(k.cast) ? 'd' : VAZNIKY.has(k.skup) ? 'v' : '';

export function miestoZDotykov(D, i = 0) {
  // hlavný dotyk = najväčší; pri väzníkoch radšej pás než výplň
  const vaha = d => d.r[0] * d.r[1] * (['v'].includes(vyskaKusu(d.a)) || vyskaKusu(d.b) === 'v' ? 0.2 : 1), H = D.reduce((p, d) => vaha(d) > vaha(p) ? d : p), {a, b} = H, o = D.map(d => d.o).reduce(spolu), c = stredO(o);
  const V = [...new Set(D.flatMap(d => [vyskaKusu(d.a), vyskaKusu(d.b)]))], vys = (V.includes('h') ? 'h' : '') + (V.includes('d') ? 'd' : ''), konci = [a, b].map(k => (!k.zvisly || k.skup === 'DS') && k.skup !== 'ZAKLAD' && Math.min(...D.filter(d => d.a.id === k.id || d.b.id === k.id).map(d => odKonca(k, d.c))) < KONIEC);
  // po dĺžke: dotyk dlhší ako DLHY v pôdoryse; po výške: drevené steny a stĺpy vedľa seba
  const nosny = b.skup === 'ZAKLAD' ? a : a.skup === 'POM' || a.skup === 'DS' ? a : b, sD = rozsahPo(D.flatMap(d => rohyO(d.o)), nosny.P, nosny.u), dlhy = sD[1] - sD[0] > DLHY && D.some(d => Math.abs(d.n[2]) > 0.5 || a.skup === 'W' || a.skup === 'GL'), vz = o[2][1] - o[2][0], vysoky = !dlhy && vz > DLHY && (a.skup === 'DS' || b.skup === 'DS' || a.skup === 'SL');
  const tvar = dlhy ? 'dlzka' : vysoky ? 'vyska' : 'bod', cs = Math.abs(a.u[0] * b.u[0] + a.u[1] * b.u[1]), uhol = cs > 0.99 || b.skup === 'ZAKLAD' ? 'r' : cs < 0.09 ? 'k' : 's', druh = druhMiesta(a, b, tvar), vnutri = a.id === b.id, k = vnutri ? [a.ref, b.ref] : [a.id, b.id];
  const kl = [druh, (konci[0] ? '|' : '-') + (konci[1] ? '|' : '-'), vys || '-', uhol, tvar].join(' ');
  return {id: k.join('|') + (i ? '#' + i : ''), druh, popis: popisDvojice(a, b, tvar), kl, k, kusy: [a, b], D, c, o, u: a.u, konci, vys: vys === 'hd' ? 'hd' : vys, uhol, tvar, ...(dlhy ? {dl: {P: nosny.P, u: nosny.u, S: sD, nosny}} : {}), ...(vysoky ? {z: o[2].slice()} : {}), ...(TICHE.has(druh) || a.skup === 'POM' && b.skup === 'STENA' && a.meno !== b.meno ? {tiche: true} : {})};      // pomúrnica preložená cez roh leží aj na susednej stene
}

// dvojica: pri rôznych prvkoch celé prvky, vnútri jednej väzby kusy
const dvojica = d => d.a.id === d.b.id ? d.a.ref + '|' + d.b.ref : [d.a.id, d.b.id].sort().join('|');
export function miestaModelu(D) {
  const G = new Map(); for (const d of D) { const q = dvojica(d), L = G.get(q) || G.set(q, []).get(q), naj = L.filter(g => blizko(g, d)); if (!naj.length) { L.push({D: [d], o: d.o, c: d.c}); continue; }
    const g = naj[0]; g.D.push(d); g.o = spolu(g.o, d.o); for (const x of naj.slice(1)) { g.D.push(...x.D); g.o = spolu(g.o, x.o); L.splice(L.indexOf(x), 1); } g.c = stredO(g.o); }
  const M = []; for (const L of G.values()) { L.sort((p, q) => p.c[0] - q.c[0] || p.c[1] - q.c[1]).forEach((g, i) => M.push(miestoZDotykov(g.D, i))); }
  const Z = zluc(M); poloha(Z); return Z;
}
// drevo na rohu dvoch pomúrnic (nárožný väzník) = jedno uloženie
function zluc(M) {
  const out = [], pri = new Map(); for (const g of M) { const o = g.kusy[1].skup === 'POM' && g.tvar === 'bod' && g.kusy[0].skup !== 'POM' && (pri.get(g.k[0]) || pri.set(g.k[0], []).get(g.k[0])); const h = o && o.find(x => [0, 1].every(i => x.o[i][0] - VEDLA < g.o[i][1] && g.o[i][0] < x.o[i][1] + VEDLA)); if (o && !h) o.push(g); if (!h) { out.push(g); continue; }
    const z = miestoZDotykov(h.D.concat(g.D)); Object.assign(h, z, {id: h.id, popis: h.popis + ' a ' + g.kusy[1].meno, k: [...h.k, g.k[1]], kl: h.kl.replace(/ bod$/, ' roh bod')}); }
  return out;
}
// uloženie na stene: krajné a stredné podpery väzníka nie sú rovnaké miesta (na strednej stene spoj často nie je)
function poloha(M) {
  const G = new Map(); for (const g of M) if (g.tvar === 'bod' && ['POM', 'STENA', 'DS'].includes(g.kusy[1].skup) && g.kusy[0].skup !== 'ST') { const L = G.get(g.k[0]) || G.set(g.k[0], []).get(g.k[0]); L.push(g); }
  for (const L of G.values()) { const {P, u} = L[0].kusy[0], s = g => (g.c[0] - P[0]) * u[0] + (g.c[1] - P[1]) * u[1]; L.sort((a, b) => s(a) - s(b)); L.slice(1, -1).forEach(g => { g.kl += ' stred'; g.popis += ' (stredná)'; }); }
}
