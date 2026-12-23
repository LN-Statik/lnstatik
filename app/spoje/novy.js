// Nový detail skladaný na mieste: z akých kusov sa dá vybrať, čo k nim patrí (klince, podložky), ktorá veľkosť sa ponúkne ako prvá a ako sa detail volá, kým mu používateľ nedá svoje meno.
// Vlastník: tento súbor (čisté údaje a výpočty); zvonka KUSY [[tvar, názov]…], prazdnyDetail(miesto) → detail bez kusov, kodNoveho(m, detail) → jeho kód (keď taký už je, ten istý), pridajKus(detail, tvar, diel) (ten istý diel druhýkrát = viac kusov), novyKus(tvar, diel, tvar miesta) → časť detailu, zmenDiel(časť, diel) → časť, poradieVelkosti(tvar) → [diel…] (najprv, čo je v knižnici), menoDetailu(detail) → '2 uholníky 90 × 90 dole', sMenom(fn(detail)) → fn, ktorá udrží aj meno.
import {STANDARD, rovnaky, kodPre, najviacKusov} from './detaily.js';
import {VYBER, diel} from './diely.js';

export const KUSY = [['uholnik', 'Uholník'], ['spojka', 'Spojka'], ['strmen', 'Strmeň'], ['pas', 'Pás'], ['skrutka', 'Skrutka'], ['svornik', 'Svorník'], ['kotva', 'Kotva'], ['patka', 'Pätka']];
const klince = n => [['K4x40', n]], KLINCOV = {uholnik: 8, spojka: 8, strmen: 16, pas: 8}, KS = {uholnik: 2, pas: 2, skrutka: 2}, AKO = {bod: 'bok', dlzka: 'zhora', vyska: 'rovno'};      // koľko kusov sa ponúkne a ako ide skrutka: na styku dvoch driev z boku, po dĺžke steny zhora, v rohu stien z jednej do druhej
// podložky a matice podľa priemeru
const prislusenstvo = (t, p) => t === 'svornik' ? [['PO' + p, 2], ['MA' + p, 1]] : t === 'kotva' ? [['PO' + p, 1]] : t === 'patka' ? [['KO10x120', 4], ['PO10', 4]] : null;
export function novyKus(t, d, tvar = 'bod') { const s = KLINCOV[t] ? klince(KLINCOV[t]) : prislusenstvo(t, diel(d).p); return {t, d, n: tvar === 'dlzka' ? 1 : tvar === 'vyska' && t === 'skrutka' ? 5 : KS[t] || 1, ...(t === 'skrutka' ? {ako: AKO[tvar]} : {}), ...(s ? {s} : {})}; }
// iná veľkosť dielu; podložky a matice idú s priemerom, kým ich používateľ nezmenil
export function zmenDiel(k, id) { const vlastne = prislusenstvo(k.t, diel(k.d).p), s = vlastne && JSON.stringify(vlastne) === JSON.stringify(k.s) ? prislusenstvo(k.t, diel(id).p) : k.s; return {...k, d: id, ...(s ? {s} : {})}; }
export const poradieVelkosti = t => [...new Set([...STANDARD.flatMap(x => x.kov).filter(k => k.t === t && diel(k.d).t === t).map(k => k.d), ...VYBER[t]])];
export function pridajKus(d, t, id) { const k = novyKus(t, id, d.tvar), je = d.kov.find(x => x.d === id); if (je) je.n = Math.min(je.n + k.n, najviacKusov(t)); else d.kov.push(k); if (d.tvar === 'dlzka' && d.kov.length === 1 && !je) d.rad = {...RAD[t === 'kotva' ? 'kotva' : 'ine']}; }
const RAD = {kotva: {po: 2000, od: 200}, ine: {po: 625, od: 150}};
// výška podľa miesta: kde sa drevá dotýkajú (pri dotyku dole aj hore najprv dole)
export const prazdnyDetail = g => ({kod: '', n: '', v: (g.tvar || 'bod') !== 'bod' ? '' : g.vys === 'hd' ? 'd' : g.vys || '', tvar: g.tvar || 'bod', kov: [], ...(g.tvar === 'dlzka' ? {rad: {...RAD.ine}} : {})});

export const kodNoveho = (m, d) => rovnaky(m, d) || kodPre(m, d);

const sklon = (n, jeden, dva, vela) => n === 1 ? jeden : n + ' ' + (n < 5 ? dva : vela), velke = t => t[0].toUpperCase() + t.slice(1), KDE = {h: ' hore', d: ' dole', hd: ' dole aj hore'};
const MENO = {uholnik: (k, x) => sklon(k.n, 'uholník', 'uholníky', 'uholníkov') + ` ${x.a} × ${x.b}`, spojka: k => sklon(k.n, 'krokvová spojka', 'krokvové spojky', 'krokvových spojok'), strmen: (k, x) => sklon(k.n, 'strmeň', 'strmene', 'strmeňov') + ` ${x.w} × ${x.h}`, pas: k => k.n === 1 ? 'pás z jednej strany' : 'pás z oboch strán', patka: () => 'pätka stĺpa',
  skrutka: (k, x) => sklon(k.n, 'skrutka', 'skrutky', 'skrutiek') + ` Ø${x.p} × ${x.l}` + (k.ako === 'zhora' ? ' zhora' : k.ako === 'rovno' ? ' cez čelo' : ''), svornik: (k, x) => sklon(k.n, 'svorník', 'svorníky', 'svorníkov') + ` M${x.p} × ${x.l}`, kotva: (k, x) => sklon(k.n, 'kotva', 'kotvy', 'kotiev') + ` M${x.p} × ${x.l}`};
export function menoDetailu(d) {
  if (!d.kov.length) return ''; const casti = d.kov.map(k => { const x = diel(k.d), kl = (k.s || []).find(([id]) => diel(id).t === 'klinec'), meno = MENO[k.t] && x.t === k.t ? MENO[k.t](k, x) : x.n; return meno + (kl && KLINCOV[k.t] && kl[1] !== KLINCOV[k.t] ? `, ${kl[1]} ${kl[1] === 1 ? 'klinec' : kl[1] > 1 && kl[1] < 5 ? 'klince' : 'klincov'}` : ''); });
  const n = velke(casti.join(' a ') + (d.kov.every(k => k.t === 'strmen' || k.t === 'patka') ? '' : KDE[d.v] || '')); return n.length > 60 ? n.slice(0, 60).replace(/ \S*$/, '') : n;
}
// zmena obsahu: meno, ktoré si používateľ nevymyslel sám, ide s obsahom (z „2 uholníky dole“ s väčším uholníkom je „2 uholníky 90 × 90 dole“); pri pôvodnom obsahu sa vráti meno z knižnice
const obsah = d => JSON.stringify([d.v, d.tvar, d.kov]);
export const sMenom = fn => d => { const n = d.n, std = STANDARD.find(x => x.kod === d.kod), auto = n === menoDetailu(d) || (std && n === std.n); fn(d); if (d.n === n && auto) d.n = std && obsah(std) === obsah(d) ? std.n : menoDetailu(d); };
