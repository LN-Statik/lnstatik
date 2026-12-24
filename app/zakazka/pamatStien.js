// Pamäť stien na tomto počítači (23. 12. používateľ: „nech si viem prednastaviť štýl kreslenia steny… nech mi to už rovno robí s elementmi, ktoré najčastejšie používam“): typy drevených stien (rám, rohy, styky, orámovanie otvorov), vlastné detaily rohu, styku a orámovania, naposledy kreslený typ a rozmery okien a dverí.
//   Zapíše sa, keď používateľ typ alebo rozmer zmení; nový projekt s nimi rovno začne (projekt/ulozisko.js). Hotové projekty sa nemenia.
// Vlastník: tento súbor; zvonka zapamatajTyp(typ), zapamatajNastroje(moznosti) (po zmene nastavení; zapíše sa, len keď je niečo iné), doplnNastroje(moznosti) (pri otvorení projektu), zapamatajDetail(detail), zabudniDetail(id), detailyPocitaca(druh, typy) → [detail…] (ktoré v projekte ešte nie sú), doplnDetail(m, kľúč) (vlastný detail z počítača do projektu, ak v ňom chýba).
import {posledneSteny, ulozSteny} from '../spolocne/skratky.js';
import {druhDetailu} from '../model/detailSteny.js';
import {platneDetaily} from '../model/vlastneDetaily.js';

const NAJVIAC = 60, OTVORY = ['okno', 'dvere'], ROZMER = ['w', 'h', 'p', 'kr'], vyber = o => Object.fromEntries(ROZMER.filter(k => o[k] != null).map(k => [k, o[k]]));
const zapis = fn => { const stare = posledneSteny(), nove = JSON.parse(JSON.stringify(stare)); fn(nove); if (JSON.stringify(stare) !== JSON.stringify(nove)) ulozSteny(nove); };
export const zapamatajTyp = t => { if (t) zapis(n => { const {skl, ...typ} = t; n.typy = {...n.typy, [t.id]: typ}; }); };      // skladba patrí projektu, nie počítaču
// vlastné detaily: číslo detailu sa medzi projektmi neopakuje, preto je v pamäti každý raz, v poslednej podobe; najstaršie nad hranicou vypadnú
export const zapamatajDetail = t => { if (t) zapis(n => { const D = {...n.detaily}; delete D[t.id]; n.detaily = Object.fromEntries([...Object.entries(D), [t.id, {n: t.n, K: t.K}]].slice(-NAJVIAC)); }); }, zabudniDetail = id => zapis(n => { if (n.detaily) delete n.detaily[id]; });
const vPocitaci = () => platneDetaily(Object.entries(posledneSteny().detaily || {}).map(([id, t]) => ({...t, id})));
export const detailyPocitaca = (druh, typy) => vPocitaci().filter(t => druhDetailu(t.id) === druh && !typy.some(q => q.id === t.id));
export const doplnDetail = (m, k) => { if (!druhDetailu(k) || m.typy.some(t => t.id === k)) return; const t = vPocitaci().find(q => q.id === k); if (t) m.typy.push(t); };
export const zapamatajNastroje = M => zapis(n => { n.tid = M.dstena.tid; n.otvory = Object.fromEntries(OTVORY.map(d => [d, {...vyber(M[d]), dnu: vyber(M[d].dnu)}])); });
export function doplnNastroje(M, typy) { const {tid, otvory = {}} = posledneSteny(); if (tid && typy.some(t => t.id === tid)) M.dstena.tid = tid; for (const d of OTVORY) if (otvory[d]) { Object.assign(M[d], vyber(otvory[d])); Object.assign(M[d].dnu, vyber(otvory[d].dnu || {})); } }
