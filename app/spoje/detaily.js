// Knižnica detailov: kód, na čo je a z čoho sa skladá. Kód má v zákazke jeden obsah – kto chce iné klince alebo iný rozmer, zmení všetky značky kódu, alebo vybraté dostanú ďalšie číslo.
//   detail {kod, n (názov), v ('h' hore · 'd' dole · 'hd' dole aj hore · '' – výplň značky), tvar ('bod' | 'dlzka' | 'vyska'), naco: [[miesto (miesta.js: druh), výška dotyku, koniec?, poradie?]…] (kam patrí; koniec true = len keď tam prvé drevo končí, false = len keď ide ďalej, 'celo' | 'bok' | 'hore' = len pri takom styku; pri viacerých detailoch platí prvý, ktorý tam sadne; poradie 2 = až keď bežný nesadne), kov: [časť…], rad? {po (najväčší rozostup), od (od konca)}, radNa? {miesto: rad} (iný rozostup na inom mieste), vl? (vlastný alebo zmenený v tejto zákazke)}
//   časť {t (tvar – diely.js), d (diel), n (počet), v? (výška), ako? (skrutka: 'bok' šikmo z boku · 'zhora' · 'rovno' cez jedno drevo do druhého), s? [[diel, počet na jeden kus]…] (klince, podložky)}
//   V projekte sú len zmenené a vlastné detaily (model.detaily) – ostatné sú tu.
// Vlastník: tento súbor; zvonka STANDARD, SKUPINY, vsetky(m) → [detail], detail(m, kod), obsah(d) → [[diel, počet]…], popisObsahu(d), dalsieCislo(m, pismeno), kodPre(m, d), rovnaky(m, d) → kód detailu s rovnakým obsahom, pridaj(m, d) → kód, zmen(m, kod, fn) (obsah kódu v celej zákazke), variant(m, kod, fn) → kód (len pre vybraté spoje), platneDetaily(L).
import {DIELY, diel} from './diely.js';

export const SKUPINY = [['A', 'Kotvenie'], ['B', 'Skrutky'], ['C', 'Pás'], ['D', 'Uholníky'], ['E', 'Krokvová spojka'], ['F', 'Zavetrenie'], ['G', 'Čiapka'], ['H', 'Strmeň a pätka'], ['I', 'Ostatné']];
const KL = n => [['K4x40', n]], uh = (n, v) => [{t: 'uholnik', d: 'UH70', n, ...(v ? {v} : {}), s: KL(8)}], sk = (d, n, ako, v) => [{t: 'skrutka', d, n, ...(v ? {v} : {}), ako}], na = (L, v, k, poradie) => L.map(q => [q, v || '', ...(k == null && !poradie ? [] : [k == null ? null : k]), ...(poradie ? [poradie] : [])]);
const VAZ = ['väzník', 'námetok', 'nárožný väzník'], KRO = ['krokva', 'nárožná krokva'], POD = ['pomúrnici', 'drevenej stene', 'nosníku'], NAR = ['krokva na nárožnej krokve', 'krokva na úžľabnej krokve', 'krokva na nárožnom väzníku', 'nárožná krokva na krokve', 'nárožná krokva na väzníku', 'úžľabná krokva na väzníku', 'úžľabná krokva na krokve', 'nárožné krokvy vo vrchole', 'námetok na nárožnej krokve', 'väzník na nárožnej krokve', 'väzník na nárožnom väzníku'];
const SIK = ['vzpera na stĺpiku', 'vzpera na krokve', 'vzpera na väznom tráme', 'krokva na vzpere', 'pásik na stĺpiku', 'pásik na väznici', 'krokva na väznom tráme', 'väzný trám na krokve'], ZVI = ['klieština na krokve', 'klieština na stĺpiku', 'klieština na väznici'], D = (kod, n, v, naco, kov, x) => ({kod, n, v, tvar: 'bod', naco, kov, ...x}), krat = (A, B) => A.flatMap(a => B.map(b => a + ' na ' + b)), svor = d => [{t: 'svornik', d, n: 1, s: [['PO12', 2], ['MA12', 1]]}];
export const STANDARD = [
  D('A01', 'Kotva', '', na(['pomúrnica na stene', 'prah na základe', 'drevená stena na stene']), [{t: 'kotva', d: 'KO12x180', n: 1, s: [['PO12', 1]]}], {tvar: 'dlzka', rad: {po: 2000, od: 200}, radNa: {'prah na základe': {po: 1200, od: 200}}}),
  D('A02', 'Závitová tyč s kotvou', '', na(['pomúrnica na stene', 'prah na základe', 'drevená stena na stene']), [{t: 'kotva', d: 'TY12', n: 1, s: [['HM12', 1], ['PO12', 1], ['MA12', 1]]}], {tvar: 'dlzka', rad: {po: 2000, od: 200}, radNa: {'prah na základe': {po: 1200, od: 200}}}),
  D('A03', 'Závitová tyč s chémiou', '', [], [{t: 'kotva', d: 'TY16', n: 1, s: [['CHEM', 1], ['PO16', 1], ['MA16', 1]]}], {tvar: 'dlzka', rad: {po: 2000, od: 200}}),
  D('B01', '2 skrutky hore', 'h', na([...NAR, 'námetok na nárožnom väzníku', 'nárožný väzník na väzníku'], 'h'), sk('T6x100', 2, 'bok', 'h')),
  D('B02', '2 skrutky dole', 'd', na(['námetok na nárožnom väzníku', 'nárožný väzník na väzníku'], 'd'), sk('T6x100', 2, 'bok', 'd')),
  D('B03', '4 skrutky, dole aj hore', 'hd', na(['námetok na nárožnom väzníku', 'nárožný väzník na väzníku'], 'hd'), sk('T6x100', 4, 'bok', 'hd')),
  D('B04', '2 skrutky Ø8 × 120', '', [...na([...SIK, ...NAR]), ...na(['hambálok na krokve'], '', 'celo'), ...na(['hambálok na krokve', 'krokva na hambálku'], '', 'hore')], sk('T8x120', 2, 'bok')),
  D('B05', '4 skrutky Ø6 × 120', 'hd', [], sk('T6x120', 4, 'bok', 'hd')),
  D('B06', 'Roh a styk stien', '', na(['roh a styk stien']), sk('T8x240', 5, 'rovno'), {tvar: 'vyska'}),
  D('B07', '2 skrutky Ø8 × 160', '', [...na([...SIK, ...NAR, 'krokvy v hrebeni', ...krat(['stropnica'], POD)]), ...na(['drevená stena na stropnici'], '', null, 2), ...na(['hambálok na krokve'], '', 'celo'), ...na(['hambálok na krokve', 'krokva na hambálku'], '', 'hore')], sk('T8x160', 2, 'bok')),
  D('B08', 'Skrutka po dĺžke steny', '', na(['stena nad stenou', 'drevená stena na stropnici', 'drevená stena na čelnej stropnici', 'drevená stena na výmene', 'čelná stropnica na drevenej stene']), sk('T8x300', 1, 'zhora'), {tvar: 'dlzka', rad: {po: 625, od: 150}}),
  D('B09', '2 skrutky cez čelo', '', na(['stropnica na čelnej stropnici']), sk('T8x160', 2, 'rovno')),
  D('C01', 'Pás z oboch strán', 'h', na(['nárožná krokva na nárožnom väzníku'], 'h'), [{t: 'pas', d: 'PAS300', n: 2, s: KL(8)}]),
  D('C02', 'Pás z jednej strany', 'h', [], [{t: 'pas', d: 'PAS300', n: 1, s: KL(8)}]),
  D('D01', '2 uholníky hore', 'h', [], uh(2, 'h')),
  D('D02', '2 uholníky dole', 'd', [...na(krat(VAZ, POD), 'd'), ...na(krat(KRO, POD), '', null, 2)], uh(2, 'd')),
  D('D03', '4 uholníky', 'd', [], uh(4, 'd')),
  D('D04', 'Uholník hore', 'h', na(['krokva na väzníku'], 'h', true), uh(1, 'h')),
  D('D05', 'Uholník dole', 'd', na(['námetok na väzníku'], 'd'), uh(1, 'd')),
  D('D06', '2 uholníky', 'hd', [...na(['väzník na väzníku'], 'hd'), ...na(['stĺpik na väznom tráme', 'väznica na stĺpiku', 'väznica na stĺpe', 'nosník na stĺpe', 'výmena na väzníku', 'výmena na krokve', 'krokva na výmene', ...krat(['nosník', 'väznica'], ['pomúrnici', 'drevenej stene']), ...krat(['stĺp'], ['drevenej stene', 'nosníku', 'stropnici', 'čelnej stropnici'])])], uh(2)),
  D('D07', '2 uholníky na murivo', '', na(krat([...VAZ, ...KRO, 'väzný trám', 'nosník', 'väznica', 'stropnica', 'čelná stropnica'], ['stene'])), [{t: 'uholnik', d: 'UH90', n: 2, s: [['K4x40', 4], ['KO10x120', 1]]}]),
  D('E01', 'Krokvová spojka hore', 'h', [...na(['krokva na väzníku'], 'h', false), ...na(['námetok na väzníku'], 'h')], [{t: 'spojka', d: 'SPJ170', n: 1, v: 'h', s: KL(8)}]),
  D('E02', '2 krokvové spojky', 'd', [], [{t: 'spojka', d: 'SPJ170', n: 2, s: KL(8)}]),
  D('F01', 'Zavetrovací väzník bez dosky', '', [], [{t: 'skrutka', d: 'T6x120', n: 7, ako: 'rovno'}], {tvar: 'vyska'}),
  D('F04', 'Zavetrovací väzník s doskou', '', [], [{t: 'skrutka', d: 'T6x180', n: 7, ako: 'rovno'}], {tvar: 'vyska'}),
  D('F07', 'Skrutka po zavetrení', '', na(['zavetrovací väzník na väzníku']), sk('T6x120', 1, 'rovno'), {tvar: 'dlzka', rad: {po: 900, od: 150}}),
  D('F08', 'Skrutka po zavetrení cez dosku', '', [], sk('T6x180', 1, 'rovno'), {tvar: 'dlzka', rad: {po: 900, od: 150}}),
  D('G01', 'Čiapka, 2 skrutky Ø8 × 160', 'h', [], sk('T8x160', 2, 'bok')), D('G02', 'Čiapka, 2 skrutky Ø8 × 120', 'h', [], sk('T8x120', 2, 'bok')), D('G03', 'Čiapka, uholník', 'h', [], uh(1)),
  D('H01', 'Strmeň 50 × 135', 'd', [], [{t: 'strmen', d: 'ST50x135', n: 1, s: KL(16)}]),
  D('H02', 'Strmeň 60 × 120', 'd', na(['stropnica na výmene', 'výmena na stropnici']), [{t: 'strmen', d: 'ST60x120', n: 1, s: KL(16)}]),
  D('H03', 'Pätka stĺpa', 'd', na(['stĺp na základe', 'stĺp na stene']), [{t: 'patka', d: 'PAT140', n: 1, s: [['KO10x120', 4], ['PO10', 4]]}]),
  D('I01', 'Skrutka zhora Ø8 × 100', '', na(['väznica na väzníku', 'väznica na námetku', 'väznica na nárožnom väzníku']), sk('T8x100', 1, 'zhora')),
  D('I02', 'Skrutka zhora Ø8 × 240', '', na([...krat(KRO, POD), 'krokva na väznici', 'nárožná krokva na väznici']), sk('T8x240', 1, 'zhora')),
  D('I12', 'Svorník M12 × 180', '', [...na(ZVI), ...na(['hambálok na krokve'], '', 'bok')], svor('SV12x180')),
  D('I13', 'Svorník M12 × 240', '', [...na(ZVI), ...na(['hambálok na krokve'], '', 'bok')], svor('SV12x240')),
  D('I14', 'Svorník M12 × 280', '', [...na(ZVI), ...na(['hambálok na krokve'], '', 'bok')], svor('SV12x280')),
];
const kopia = x => JSON.parse(JSON.stringify(x)), radKodu = (a, b) => a.kod[0] === b.kod[0] ? +a.kod.slice(1) - +b.kod.slice(1) : a.kod < b.kod ? -1 : 1;

export function vsetky(m) { const V = new Map(((m && m.detaily) || []).map(d => [d.kod, {...d, vl: true}])); return [...STANDARD.filter(d => !V.has(d.kod)), ...V.values()].sort(radKodu); }
export const detail = (m, kod) => ((m && m.detaily) || []).find(d => d.kod === kod) || STANDARD.find(d => d.kod === kod) || null;
export function obsah(d) { const S = new Map(), pridaj = (id, n) => S.set(id, (S.get(id) || 0) + n); for (const k of d.kov || []) { pridaj(k.d, k.n); for (const [id, n] of k.s || []) pridaj(id, n * k.n); } return [...S].filter(q => q[1] > 0); }
export const popisObsahu = d => obsah(d).map(([id, n]) => n + '× ' + diel(id).n).join(' · ');
// podpis obsahu: rovnaké kovanie, počty, výška aj tvar = ten istý detail (rozostup kotiev si nesie spoj)
const podpis = d => JSON.stringify([d.tvar || 'bod', d.v || '', (d.kov || []).map(k => [k.t, k.d, k.n, k.v || '', k.ako || '', (k.s || []).map(q => q.join('×')).sort()])]);
export const rovnaky = (m, d) => { const x = vsetky(m).find(q => q.kod !== d.kod && podpis(q) === podpis(d)); return x ? x.kod : null; };
export const dalsieCislo = (m, pismeno) => { const N = vsetky(m).filter(d => d.kod[0] === pismeno).map(d => +d.kod.slice(1)); return pismeno + String(Math.max(0, ...N) + 1).padStart(2, '0'); };
// písmeno rodiny podľa toho, z čoho je
const RODINA = {kotva: 'A', skrutka: 'B', pas: 'C', uholnik: 'D', spojka: 'E', strmen: 'H', patka: 'H', svornik: 'I'};
// kód pre nový detail: svoj, keď je v zákazke voľný, inak ďalšie číslo v rodine
export const kodPre = (m, d) => d.kod && !detail(m, d.kod) ? d.kod : dalsieCislo(m, d.kod ? d.kod[0] : RODINA[((d.kov || [])[0] || {}).t] || 'I');
export function pridaj(m, d) { const kod = kodPre(m, d); m.detaily = [...(m.detaily || []), ...platneDetaily([{...kopia(d), kod}])]; return kod; }
export function zmen(m, kod, fn) { let d = (m.detaily || []).find(q => q.kod === kod); if (!d) { d = kopia(STANDARD.find(q => q.kod === kod)); m.detaily = [...(m.detaily || []), d]; } fn(d); const s = STANDARD.find(q => q.kod === kod); if (s && JSON.stringify(s) === JSON.stringify(d)) m.detaily = m.detaily.filter(q => q !== d); }

const cele = (v, a, b) => Number.isInteger(v) && v >= a && v <= b, TVARY = new Set(['uholnik', 'spojka', 'strmen', 'pas', 'patka', 'skrutka', 'kotva', 'svornik']);
const cast = k => k && TVARY.has(k.t) && DIELY.has(k.d) && cele(k.n, 1, 99) ? {t: k.t, d: k.d, n: k.n, ...(['h', 'd', 'hd'].includes(k.v) ? {v: k.v} : {}), ...(['bok', 'zhora', 'rovno'].includes(k.ako) ? {ako: k.ako} : {}), ...(Array.isArray(k.s) ? {s: k.s.filter(q => Array.isArray(q) && DIELY.has(q[0]) && cele(q[1], 0, 200)).map(q => [q[0], q[1]])} : {})} : null;
// vybraté spoje dostanú iný obsah: keď taký detail už je, jeho kód, inak ďalšie číslo v rodine
export function variant(m, kod, fn) { const d = kopia(detail(m, kod)); delete d.vl; fn(d); const uz = rovnaky(m, {...d, kod: ''}); return uz || pridaj(m, d); }

const rad = r => ({po: r && r.po >= 100 && r.po <= 2e4 ? r.po : 1000, od: r && r.od >= 0 && r.od <= 5000 ? r.od : 200});
// kontrola pri otvorení projektu: nezmyselný detail sa zahodí, chýbajúce sa doplní
export function platneDetaily(L) {
  const je = new Set(); return (Array.isArray(L) ? L : []).map(d => { if (!d || !/^[A-Z]\d{2,3}$/.test(d.kod) || je.has(d.kod)) return null; const kov = (Array.isArray(d.kov) ? d.kov : []).map(cast).filter(Boolean); if (!kov.length) return null; je.add(d.kod);
    const o = {kod: d.kod, n: typeof d.n === 'string' ? d.n.slice(0, 60) : d.kod, v: ['h', 'd', 'hd'].includes(d.v) ? d.v : '', tvar: ['dlzka', 'vyska'].includes(d.tvar) ? d.tvar : 'bod', naco: (Array.isArray(d.naco) ? d.naco : []).filter(q => Array.isArray(q) && typeof q[0] === 'string').map(q => q.slice(0, 4)), kov};
    if (o.tvar === 'dlzka') { o.rad = rad(d.rad); const R = Object.entries(d.radNa && typeof d.radNa === 'object' ? d.radNa : {}); if (R.length) o.radNa = Object.fromEntries(R.map(([k, r]) => [k, rad(r)])); } return o; }).filter(Boolean);
}
