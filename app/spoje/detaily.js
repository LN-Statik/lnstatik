// Knižnica detailov: kód, na čo je a z čoho sa skladá. Kód má v zákazke jeden obsah – kto chce iné klince alebo iný rozmer, zmení všetky značky kódu, alebo vybraté dostanú ďalšie číslo.
//   detail {kod, n (názov), v ('h' hore · 'd' dole · 'hd' dole aj hore · '' – výplň značky), tvar ('bod' | 'dlzka' | 'vyska'), naco: [[miesto (miesta.js: druh), výška dotyku, koniec?]…] (kam patrí; koniec true = len keď tam prvé drevo končí, false = len keď ide ďalej), kov: [časť…], rad? {po (najväčší rozostup), od (od konca)}, vl? (vlastný alebo zmenený v tejto zákazke)}
//   časť {t (tvar – diely.js), d (diel), n (počet), v? (výška), ako? (skrutka: 'bok' šikmo z boku · 'zhora' · 'rovno' cez jedno drevo do druhého), s? [[diel, počet na jeden kus]…] (klince, podložky)}
//   V projekte sú len zmenené a vlastné detaily (model.detaily) – ostatné sú tu.
// Vlastník: tento súbor; zvonka STANDARD, SKUPINY, vsetky(m) → [detail], detail(m, kod), obsah(d) → [[diel, počet]…], popisObsahu(d), dalsieCislo(m, pismeno), rovnaky(m, d) → kód detailu s rovnakým obsahom, pridaj(m, d) → kód, zmen(m, kod, fn), platneDetaily(L).
import {DIELY, diel} from './diely.js';

export const SKUPINY = [['A', 'Kotvenie'], ['B', 'Skrutky'], ['C', 'Pás'], ['D', 'Uholníky'], ['E', 'Krokvová spojka'], ['F', 'Zavetrenie'], ['G', 'Čiapka'], ['H', 'Strmeň a pätka'], ['I', 'Ostatné']];
const KL = n => [['K4x40', n]], uh = (n, v) => [{t: 'uholnik', d: 'UH70', n, ...(v ? {v} : {}), s: KL(8)}], sk = (d, n, ako, v) => [{t: 'skrutka', d, n, ...(v ? {v} : {}), ako}], na = (L, v, k) => L.map(q => [q, v || '', ...(k == null ? [] : [k])]);
const VAZ = ['väzník', 'námetok', 'nárožný väzník'], POD = ['pomúrnici', 'stene', 'drevenej stene', 'nosníku'], D = (kod, n, v, naco, kov, x) => ({kod, n, v, tvar: 'bod', naco, kov, ...x}), krat = (A, B) => A.flatMap(a => B.map(b => a + ' na ' + b));
export const STANDARD = [
  D('A01', 'Kotva', '', na(['pomúrnica na stene', 'prah na základe']), [{t: 'kotva', d: 'KO12x180', n: 1, s: [['PO12', 1]]}], {tvar: 'dlzka', rad: {po: 2000, od: 200}}),
  D('A02', 'Závitová tyč s kotvou', '', [], [{t: 'kotva', d: 'TY12', n: 1, s: [['HM12', 1], ['PO12', 1], ['MA12', 1]]}], {tvar: 'dlzka', rad: {po: 2000, od: 200}}),
  D('A03', 'Závitová tyč s chémiou', '', [], [{t: 'kotva', d: 'TY16', n: 1, s: [['CHEM', 1], ['PO16', 1], ['MA16', 1]]}], {tvar: 'dlzka', rad: {po: 2000, od: 200}}),
  D('B01', '2 skrutky hore', 'h', na(['námetok na nárožnom väzníku', 'nárožný väzník na väzníku', 'nárožná krokva na väzníku', 'krokva na nárožnej krokve', 'krokva na úžľabnej krokve', 'krokva na nárožnom väzníku', 'námetok na nárožnej krokve', 'nárožné krokvy vo vrchole'], 'h'), sk('T6x100', 2, 'bok', 'h')),
  D('B02', '2 skrutky dole', 'd', [], sk('T6x100', 2, 'bok', 'd')),
  D('B03', '4 skrutky, dole aj hore', 'hd', na(['námetok na nárožnom väzníku', 'nárožný väzník na väzníku'], 'hd'), sk('T6x100', 4, 'bok', 'hd')),
  D('B04', '2 skrutky Ø8 × 120', '', na(['vzpera na stĺpiku', 'vzpera na krokve', 'vzpera na tráme', 'pásik na stĺpiku', 'pásik na väznici', 'krokva na tráme']), sk('T8x120', 2, 'bok')),
  D('B05', '4 skrutky Ø6 × 120', 'hd', [], sk('T6x120', 4, 'bok', 'hd')),
  D('B06', 'Roh a styk stien', '', na(['roh a styk stien']), sk('T8x240', 5, 'rovno'), {tvar: 'vyska'}),
  D('B07', '2 skrutky Ø8 × 160', '', [...na(['krokvy v hrebeni']), ...na(krat(['stropnica'], POD))], sk('T8x160', 2, 'bok')),
  D('B08', 'Skrutka po dĺžke steny', '', na(['stena nad stenou', 'drevená stena na strope', 'drevená stena na stropnici', 'drevená stena na čelnej stropnici', 'čelná stropnica na drevenej stene']), sk('T8x300', 1, 'zhora'), {tvar: 'dlzka', rad: {po: 625, od: 150}}),
  D('C01', 'Pás z oboch strán', 'h', na(['nárožná krokva na nárožnom väzníku'], 'h'), [{t: 'pas', d: 'PAS300', n: 2, s: KL(8)}]),
  D('C02', 'Pás z jednej strany', 'h', [], [{t: 'pas', d: 'PAS300', n: 1, s: KL(8)}]),
  D('D01', '2 uholníky hore', 'h', [], uh(2, 'h')),
  D('D02', '2 uholníky dole', 'd', na(krat(VAZ, POD), 'd'), uh(2, 'd')),
  D('D03', '4 uholníky', 'd', [], uh(4, 'd')),
  D('D04', 'Uholník hore', 'h', na(['krokva na väzníku'], 'h', true), uh(1, 'h')),
  D('D05', 'Uholník dole', 'd', na(['námetok na väzníku'], 'd'), uh(1, 'd')),
  D('D06', '2 uholníky', 'hd', [...na(['väzník na väzníku'], 'hd'), ...na(['stĺpik na tráme', 'väznica na stĺpiku', 'väznica na stĺpe', 'nosník na stĺpe', 'nosník na stene', 'nosník na pomúrnici', 'nosník na drevenej stene'])], uh(2)),
  D('E01', 'Krokvová spojka hore', 'h', [...na(['krokva na väzníku'], 'h', false), ...na(['námetok na väzníku'], 'h')], [{t: 'spojka', d: 'SPJ170', n: 1, v: 'h', s: KL(8)}]),
  D('E02', '2 krokvové spojky', 'd', [], [{t: 'spojka', d: 'SPJ170', n: 2, s: KL(8)}]),
  D('F01', 'Zavetrovací väzník bez dosky', '', [], [{t: 'skrutka', d: 'T6x120', n: 7, ako: 'rovno'}], {tvar: 'vyska'}),
  D('F04', 'Zavetrovací väzník s doskou', '', [], [{t: 'skrutka', d: 'T6x180', n: 7, ako: 'rovno'}], {tvar: 'vyska'}),
  D('F07', 'Skrutka po zavetrení', '', na(['zavetrovací väzník na väzníku']), sk('T6x120', 1, 'rovno'), {tvar: 'dlzka', rad: {po: 900, od: 150}}),
  D('F08', 'Skrutka po zavetrení cez dosku', '', [], sk('T6x180', 1, 'rovno'), {tvar: 'dlzka', rad: {po: 900, od: 150}}),
  D('G01', 'Čiapka, 2 skrutky Ø8 × 160', 'h', [], sk('T8x160', 2, 'bok')), D('G02', 'Čiapka, 2 skrutky Ø8 × 120', 'h', [], sk('T8x120', 2, 'bok')), D('G03', 'Čiapka, uholník', 'h', [], uh(1)),
  D('H01', 'Strmeň 50 × 135', 'd', [], [{t: 'strmen', d: 'ST50x135', n: 1, s: KL(16)}]),
  D('H02', 'Strmeň 60 × 120', 'd', na(['stropnica na výmene', 'výmena na stropnici']), [{t: 'strmen', d: 'ST60x120', n: 1, s: KL(16)}]),
  D('H03', 'Pätka stĺpa', 'd', na(['stĺp na základe']), [{t: 'patka', d: 'PAT140', n: 1, s: [['KO10x120', 4], ['PO10', 4]]}]),
  D('I01', 'Skrutka zhora Ø8 × 100', '', na(['väznica na väzníku', 'väznica na námetku']), sk('T8x100', 1, 'zhora')),
  D('I02', 'Skrutka zhora Ø8 × 240', '', na([...krat(['krokva', 'nárožná krokva'], POD), 'krokva na väznici']), sk('T8x240', 1, 'zhora')),
  D('I12', 'Svorník M12', '', na(['klieština na krokve', 'hambálok na krokve', 'krokva na klieštine', 'krokva na hambálku']), [{t: 'svornik', d: 'SV12x180', n: 1, s: [['PO12', 2], ['MA12', 1]]}]),
];
const kopia = x => JSON.parse(JSON.stringify(x)), radKodu = (a, b) => a.kod[0] === b.kod[0] ? +a.kod.slice(1) - +b.kod.slice(1) : a.kod < b.kod ? -1 : 1;

export function vsetky(m) { const V = new Map(((m && m.detaily) || []).map(d => [d.kod, {...d, vl: true}])); return [...STANDARD.filter(d => !V.has(d.kod)), ...V.values()].sort(radKodu); }
export const detail = (m, kod) => ((m && m.detaily) || []).find(d => d.kod === kod) || STANDARD.find(d => d.kod === kod) || null;
export function obsah(d) { const S = new Map(), pridaj = (id, n) => S.set(id, (S.get(id) || 0) + n); for (const k of d.kov || []) { pridaj(k.d, k.n); for (const [id, n] of k.s || []) pridaj(id, n * k.n); } return [...S].filter(q => q[1] > 0); }
export const popisObsahu = d => obsah(d).map(([id, n]) => n + '× ' + diel(id).n).join(' · ');
// podpis obsahu: rovnaké kovanie, počty, výška aj tvar = ten istý detail
const podpis = d => JSON.stringify([d.tvar || 'bod', d.v || '', (d.kov || []).map(k => [k.t, k.d, k.n, k.v || '', k.ako || '', (k.s || []).map(q => q.join('×')).sort()]), d.tvar === 'bod' ? null : d.rad || null]);
export const rovnaky = (m, d) => { const x = vsetky(m).find(q => q.kod !== d.kod && podpis(q) === podpis(d)); return x ? x.kod : null; };
export const dalsieCislo = (m, pismeno) => { const N = vsetky(m).filter(d => d.kod[0] === pismeno).map(d => +d.kod.slice(1)); return pismeno + String(Math.max(0, ...N) + 1).padStart(2, '0'); };
// písmeno rodiny podľa toho, z čoho je
const RODINA = {kotva: 'A', skrutka: 'B', pas: 'C', uholnik: 'D', spojka: 'E', strmen: 'H', patka: 'H', svornik: 'I'};
export function pridaj(m, d) { const kod = dalsieCislo(m, d.kod ? d.kod[0] : RODINA[((d.kov || [])[0] || {}).t] || 'I'), n = {...kopia(d), kod}; delete n.vl; m.detaily = [...(m.detaily || []), n]; return kod; }
export function zmen(m, kod, fn) { let d = (m.detaily || []).find(q => q.kod === kod); if (!d) { d = kopia(STANDARD.find(q => q.kod === kod)); m.detaily = [...(m.detaily || []), d]; } fn(d); const s = STANDARD.find(q => q.kod === kod); if (s && JSON.stringify(s) === JSON.stringify(d)) m.detaily = m.detaily.filter(q => q !== d); }

const cele = (v, a, b) => Number.isInteger(v) && v >= a && v <= b, TVARY = new Set(['uholnik', 'spojka', 'strmen', 'pas', 'patka', 'skrutka', 'kotva', 'svornik']);
const cast = k => k && TVARY.has(k.t) && DIELY.has(k.d) && cele(k.n, 1, 99) ? {t: k.t, d: k.d, n: k.n, ...(['h', 'd', 'hd'].includes(k.v) ? {v: k.v} : {}), ...(['bok', 'zhora', 'rovno'].includes(k.ako) ? {ako: k.ako} : {}), ...(Array.isArray(k.s) ? {s: k.s.filter(q => Array.isArray(q) && DIELY.has(q[0]) && cele(q[1], 0, 200)).map(q => [q[0], q[1]])} : {})} : null;
// kontrola pri otvorení projektu: nezmyselný detail sa zahodí, chýbajúce sa doplní
export function platneDetaily(L) {
  const je = new Set(); return (Array.isArray(L) ? L : []).map(d => { if (!d || !/^[A-Z]\d{2,3}$/.test(d.kod) || je.has(d.kod)) return null; const kov = (Array.isArray(d.kov) ? d.kov : []).map(cast).filter(Boolean); if (!kov.length) return null; je.add(d.kod);
    const o = {kod: d.kod, n: typeof d.n === 'string' ? d.n.slice(0, 60) : d.kod, v: ['h', 'd', 'hd'].includes(d.v) ? d.v : '', tvar: ['dlzka', 'vyska'].includes(d.tvar) ? d.tvar : 'bod', naco: (Array.isArray(d.naco) ? d.naco : []).filter(q => Array.isArray(q) && typeof q[0] === 'string').map(q => q.slice(0, 3)), kov};
    if (o.tvar === 'dlzka') { const r = d.rad || {}; o.rad = {po: r.po >= 100 && r.po <= 2e4 ? r.po : 1000, od: r.od >= 0 && r.od <= 5000 ? r.od : 200}; } return o; }).filter(Boolean);
}
