// Knižnica detailov: kód, názov a z čoho sa skladá (na čo je, hovorí vypocet/naco.js). Kód má v zákazke jeden obsah – kto chce iné klince alebo iný rozmer, zmení všetky značky kódu, alebo vybraté dostanú ďalšie číslo.
//   detail {kod, n (názov), v ('h' hore · 'd' dole · 'hd' dole aj hore · '' – výplň značky), tvar ('bod' | 'dlzka' | 'vyska'), kov: [časť…], rad? {po (najväčší rozostup), od (od konca)} (tvar po dĺžke), vl? (vlastný alebo zmenený v tejto zákazke)}
//   časť {t (tvar – diely.js), d (diel), n (počet), ako? (skrutka: 'bok' šikmo z boku · 'zhora' · 'rovno' cez jedno drevo do druhého), s? [[diel, počet na jeden kus]…] (klince, podložky)}
//   V projekte sú len zmenené a vlastné detaily (model.detaily) – ostatné sú tu.
// Vlastník: tento súbor; zvonka STANDARD, SKUPINY, vsetky(m) → [detail], detail(m, kod), obsah(d) → [[diel, počet]…], popisObsahu(d), dalsieCislo(m, pismeno), kodPre(m, d), rovnaky(m, d) → kód detailu s rovnakým obsahom, pridaj(m, d) → kód, zmen(m, kod, fn) (obsah kódu v celej zákazke), variant(m, kod, fn) → kód (len pre vybraté spoje), platneDetaily(L), najviacKusov(tvar).
import {DIELY, diel} from './diely.js';

export const SKUPINY = [['A', 'Kotvenie'], ['B', 'Skrutky'], ['C', 'Pás'], ['D', 'Uholníky'], ['E', 'Krokvová spojka'], ['F', 'Zavetrenie'], ['G', 'Čiapka'], ['H', 'Strmeň a pätka'], ['I', 'Ostatné']];
const KL = n => [['K4x40', n]], uh = n => [{t: 'uholnik', d: 'UH70', n, s: KL(8)}], sk = (d, n, ako) => [{t: 'skrutka', d, n, ako}], svor = d => [{t: 'svornik', d, n: 1, s: [['PO12', 2], ['MA12', 1]]}];
const D = (kod, n, v, kov, x) => ({kod, n, v, tvar: 'bod', kov, ...x}), rad = (po, od) => ({tvar: 'dlzka', rad: {po, od}}), VYSKA = {tvar: 'vyska'};
export const STANDARD = [
  D('A01', 'Kotva', '', [{t: 'kotva', d: 'KO12x180', n: 1, s: [['PO12', 1]]}], rad(2000, 200)),
  D('A02', 'Závitová tyč s kotvou', '', [{t: 'kotva', d: 'TY12', n: 1, s: [['HM12', 1], ['PO12', 1], ['MA12', 1]]}], rad(2000, 200)),
  D('A03', 'Závitová tyč s chémiou', '', [{t: 'kotva', d: 'TY16', n: 1, s: [['CHEM', 1], ['PO16', 1], ['MA16', 1]]}], rad(2000, 200)),
  D('B01', '2 skrutky hore', 'h', sk('T6x100', 2, 'bok')), D('B02', '2 skrutky dole', 'd', sk('T6x100', 2, 'bok')), D('B03', '4 skrutky, dole aj hore', 'hd', sk('T6x100', 4, 'bok')), D('B04', '2 skrutky Ø8 × 120', '', sk('T8x120', 2, 'bok')), D('B05', '4 skrutky Ø6 × 120', 'hd', sk('T6x120', 4, 'bok')),
  D('B06', 'Roh a styk stien', '', sk('T8x240', 5, 'rovno'), VYSKA), D('B07', '2 skrutky Ø8 × 160', '', sk('T8x160', 2, 'bok')), D('B08', 'Skrutka po dĺžke steny', '', sk('T8x300', 1, 'zhora'), rad(625, 150)), D('B09', '2 skrutky cez čelo', '', sk('T8x160', 2, 'rovno')),
  D('B10', 'Skrutky, drevá vedľa seba', '', sk('T6x80', 1, 'rovno'), rad(600, 150)), D('B11', '4 skrutky Ø6 × 80', 'hd', sk('T6x80', 4, 'bok')), D('B12', '2 skrutky Ø6 × 80', 'h', sk('T6x80', 2, 'bok')),
  D('C01', 'Pás z oboch strán', 'h', [{t: 'pas', d: 'PAS300', n: 2, s: KL(8)}]), D('C02', 'Pás z jednej strany', 'h', [{t: 'pas', d: 'PAS300', n: 1, s: KL(8)}]),
  D('D01', '2 uholníky hore', 'h', uh(2)), D('D02', '2 uholníky dole', 'd', uh(2)), D('D03', '4 uholníky', 'd', uh(4)), D('D04', 'Uholník hore', 'h', uh(1)), D('D05', 'Uholník dole', 'd', uh(1)), D('D06', '2 uholníky', 'hd', uh(2)),
  D('D07', '2 uholníky na murivo', '', [{t: 'uholnik', d: 'UH90', n: 2, s: [['K4x40', 4], ['KO10x120', 1]]}]),
  D('E01', 'Krokvová spojka hore', 'h', [{t: 'spojka', d: 'SPJ170', n: 1, s: KL(8)}]), D('E02', '2 krokvové spojky', 'd', [{t: 'spojka', d: 'SPJ170', n: 2, s: KL(8)}]),
  D('F01', 'Zavetrovací väzník bez dosky', '', [{t: 'skrutka', d: 'T6x120', n: 7, ako: 'rovno'}], VYSKA), D('F04', 'Zavetrovací väzník s doskou', '', [{t: 'skrutka', d: 'T6x180', n: 7, ako: 'rovno'}], VYSKA), D('F07', 'Skrutka po zavetrení', '', sk('T6x120', 1, 'rovno'), rad(900, 150)), D('F08', 'Po zavetrení cez dosku', '', sk('T6x180', 1, 'rovno'), rad(900, 150)), D('F09', 'Skrutka po rebríku', '', sk('T6x80', 1, 'rovno'), rad(900, 150)),
  D('G01', 'Čiapka, 2 skrutky Ø8 × 160', 'h', sk('T8x160', 2, 'bok')), D('G02', 'Čiapka, 2 skrutky Ø8 × 120', 'h', sk('T8x120', 2, 'bok')), D('G03', 'Čiapka, uholník', 'h', uh(1)),
  D('H01', 'Strmeň 50 × 135', 'd', [{t: 'strmen', d: 'ST50x135', n: 1, s: KL(16)}]), D('H02', 'Strmeň 60 × 120', 'd', [{t: 'strmen', d: 'ST60x120', n: 1, s: KL(16)}]), D('H03', 'Pätka stĺpa', 'd', [{t: 'patka', d: 'PAT140', n: 1, s: [['KO10x120', 4], ['PO10', 4]]}]),
  D('I01', 'Skrutka zhora Ø8 × 100', '', sk('T8x100', 1, 'zhora')), D('I02', 'Skrutka zhora Ø8 × 240', '', sk('T8x240', 1, 'zhora')), D('I12', 'Svorník M12 × 180', '', svor('SV12x180')), D('I13', 'Svorník M12 × 240', '', svor('SV12x240')), D('I14', 'Svorník M12 × 280', '', svor('SV12x280')),
];
const kopia = x => JSON.parse(JSON.stringify(x)), radKodu = (a, b) => a.kod[0] === b.kod[0] ? +a.kod.slice(1) - +b.kod.slice(1) : a.kod < b.kod ? -1 : 1;

export function vsetky(m) { const V = new Map(((m && m.detaily) || []).map(d => [d.kod, {...d, vl: true}])); return [...STANDARD.filter(d => !V.has(d.kod)), ...V.values()].sort(radKodu); }
export const detail = (m, kod) => ((m && m.detaily) || []).find(d => d.kod === kod) || STANDARD.find(d => d.kod === kod) || null;
export function obsah(d) { const S = new Map(), pridaj = (id, n) => S.set(id, (S.get(id) || 0) + n); for (const k of d.kov || []) { pridaj(k.d, k.n); for (const [id, n] of k.s || []) pridaj(id, n * k.n); } return [...S].filter(q => q[1] > 0); }
export const popisObsahu = d => obsah(d).map(([id, n]) => n + '× ' + diel(id).n).join(' · ');
// podpis obsahu: rovnaké kovanie, počty, výška aj tvar = ten istý detail (rozostup kotiev si nesie spoj)
const podpis = d => JSON.stringify([d.tvar || 'bod', d.v || '', (d.kov || []).map(k => [k.t, k.d, k.n, k.ako || '', (k.s || []).map(q => q.join('×')).sort()])]);
export const rovnaky = (m, d) => { const x = vsetky(m).find(q => q.kod !== d.kod && podpis(q) === podpis(d)); return x ? x.kod : null; };
export const dalsieCislo = (m, pismeno) => { const N = vsetky(m).filter(d => d.kod[0] === pismeno).map(d => +d.kod.slice(1)); return pismeno + String(Math.max(0, ...N) + 1).padStart(2, '0'); };
// písmeno rodiny podľa toho, z čoho je
const RODINA = {kotva: 'A', skrutka: 'B', pas: 'C', uholnik: 'D', spojka: 'E', strmen: 'H', patka: 'H', svornik: 'I'};
// kód pre nový detail: svoj, keď je v zákazke voľný, inak ďalšie číslo v rodine
export const kodPre = (m, d) => d.kod && !detail(m, d.kod) ? d.kod : dalsieCislo(m, d.kod ? d.kod[0] : RODINA[((d.kov || [])[0] || {}).t] || 'I');
export function pridaj(m, d) { const kod = kodPre(m, d); m.detaily = [...(m.detaily || []), ...platneDetaily([{...kopia(d), kod}])]; return kod; }
export function zmen(m, kod, fn) { let d = (m.detaily || []).find(q => q.kod === kod); if (!d) { d = kopia(STANDARD.find(q => q.kod === kod)); m.detaily = [...(m.detaily || []), d]; } fn(d); const s = STANDARD.find(q => q.kod === kod); if (s && JSON.stringify(s) === JSON.stringify(d)) m.detaily = m.detaily.filter(q => q !== d); }

const cele = (v, a, b) => Number.isInteger(v) && v >= a && v <= b, TVARY = new Set(['uholnik', 'spojka', 'strmen', 'pas', 'patka', 'skrutka', 'kotva', 'svornik']);
// najviac kusov jedného dielu na spoj (viac sa nikam nezmestí, je to preklep)
export const najviacKusov = t => t === 'skrutka' || t === 'kotva' ? 40 : 12;
const cast = k => k && TVARY.has(k.t) && DIELY.has(k.d) && cele(k.n, 1, 999) ? {t: k.t, d: k.d, n: Math.min(k.n, najviacKusov(k.t)), ...(['bok', 'zhora', 'rovno'].includes(k.ako) ? {ako: k.ako} : {}), ...(Array.isArray(k.s) ? {s: k.s.filter(q => Array.isArray(q) && DIELY.has(q[0]) && cele(q[1], 0, 200)).map(q => [q[0], q[1]])} : {})} : null;
// vybraté spoje dostanú iný obsah: keď taký detail už je, jeho kód, inak ďalšie číslo v rodine
export function variant(m, kod, fn) { const d = kopia(detail(m, kod)); delete d.vl; fn(d); const uz = rovnaky(m, {...d, kod: ''}); return uz || pridaj(m, d); }

const platnyRad = r => ({po: r && r.po >= 100 && r.po <= 2e4 ? r.po : 1000, od: r && r.od >= 0 && r.od <= 5000 ? r.od : 200});
// kontrola pri otvorení projektu: nezmyselný detail sa zahodí, chýbajúce sa doplní
export function platneDetaily(L) {
  const je = new Set(); return (Array.isArray(L) ? L : []).map(d => { if (!d || !/^[A-Z]\d{2,3}$/.test(d.kod) || je.has(d.kod)) return null; const kov = (Array.isArray(d.kov) ? d.kov : []).map(cast).filter(Boolean); if (!kov.length) return null; je.add(d.kod);
    const o = {kod: d.kod, n: typeof d.n === 'string' ? d.n.slice(0, 60) : d.kod, v: ['h', 'd', 'hd'].includes(d.v) ? d.v : '', tvar: ['dlzka', 'vyska'].includes(d.tvar) ? d.tvar : 'bod', kov};
    if (o.tvar === 'dlzka') o.rad = platnyRad(d.rad); return o; }).filter(Boolean);
}
