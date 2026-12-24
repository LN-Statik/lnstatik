// Vlastné detaily projektu: roh a styk drevených stien (detailSteny.js) a orámovanie okna a dverí (detailOtvoru.js). Sú medzi typmi projektu, každý má číslo, ktoré sa medzi projektmi neopakuje – ten istý detail je preto v každom projekte ten istý.
// Vlastník: tento súbor; zvonka platneDetaily(typy) → skontrolované detaily, novyDetail(m, druh, kusy) → detail (zapísaný do m.typy), pouzitia(m, id) → [{typ, d?} | {w, kon} | {w, o}…] (typ steny, koniec steny, okno alebo dvere), pouziva(typ steny, id) → bool, nahrad(m, id, kľúč?) (všade namiesto neho hotový).
import {PREDPONY, druhDetailu, platneKusy} from './detailSteny.js';
import {platneKusyOtvoru} from './detailOtvoru.js';
import {ROH0, STYK0} from './rohySteny.js';

const MENO = {roh: 'Môj roh', styk: 'Môj styk', otvor: 'Moje orámovanie'}, VLASTNY = {roh: 'Vlastný roh', styk: 'Vlastný styk', otvor: 'Vlastné orámovanie'}, PREDVOLENY = {roh: ROH0, styk: STYK0, otvor: null}, POLE = {roh: 'rohT', styk: 'stT'}, OTVORY = ['okno', 'dvere'];      // otvor bez voľby = klasické orámovanie
export const platneDetaily = T => T.filter(t => t && druhDetailu(t.id) && Array.isArray(t.K)).map(t => { const druh = druhDetailu(t.id); return {id: t.id, n: typeof t.n === 'string' && t.n.trim() ? t.n.trim().slice(0, 40) : VLASTNY[druh], K: druh === 'otvor' ? platneKusyOtvoru(t.K) : platneKusy(druh, t.K)}; });
export function novyDetail(m, druh, K, cas = Date.now()) {
  const moje = m.typy.filter(t => druhDetailu(t.id) === druh), n = Math.max(cas, ...moje.map(t => +t.id.slice(2) + 1)), poradie = Math.max(0, ...moje.map(t => { const q = new RegExp('^' + MENO[druh] + ' (\\d+)$').exec(t.n); return q ? +q[1] : 0; })) + 1, t = {id: PREDPONY[druh] + n, n: MENO[druh] + ' ' + poradie, K: JSON.parse(JSON.stringify(K))}; m.typy.push(t); return t;
}
const vRame = (r, id) => !!r && r.v === id;
export const pouziva = (t, id) => t.rohT === id || t.stT === id || OTVORY.some(d => vRame((t.ram || {})[d], id));
export function pouzitia(m, id) {
  const druh = druhDetailu(id); if (druh === 'otvor') return [...m.typy.flatMap(t => OTVORY.filter(d => vRame((t.ram || {})[d], id)).map(d => ({typ: t.id, d}))), ...m.prvky.flatMap(w => (w.otvory || []).filter(o => vRame(o.ram, id)).map(o => ({w: w.id, o: o.id})))];
  return [...m.typy.filter(t => t[POLE[druh]] === id).map(t => ({typ: t.id})), ...m.prvky.flatMap(w => Object.entries(w.rt || {}).filter(q => q[1] === id).map(([kon]) => ({w: w.id, kon})))];
}
export function nahrad(m, id, kluc = PREDVOLENY[druhDetailu(id)]) {
  const druh = druhDetailu(id), ram = (o, k) => { const {v, ...r} = o[k]; if (kluc) r.v = kluc; if (Object.keys(r).length) o[k] = r; else delete o[k]; };
  for (const p of pouzitia(m, id)) { const t = p.typ && m.typy.find(t => t.id === p.typ), w = p.w && m.prvky.find(w => w.id === p.w); if (druh !== 'otvor') { if (t) t[POLE[druh]] = kluc; else w.rt[p.kon] = kluc; } else if (t) { ram(t.ram, p.d); if (!Object.keys(t.ram).length) delete t.ram; } else ram(w.otvory.find(o => o.id === p.o), 'ram'); }
}
