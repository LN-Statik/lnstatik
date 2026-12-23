// Pamäť stien na tomto počítači (23. 12. používateľ: „nech si viem prednastaviť štýl kreslenia steny… nech mi to už rovno robí s elementmi, ktoré najčastejšie používam“): typy drevených stien (rám, rohy, styky, orámovanie otvorov), naposledy kreslený typ a rozmery okien a dverí.
//   Zapíše sa, keď používateľ typ alebo rozmer zmení; nový projekt s nimi rovno začne (projekt/ulozisko.js). Hotové projekty sa nemenia.
// Vlastník: tento súbor; zvonka zapamatajTyp(typ), zapamatajNastroje(moznosti) (po zmene nastavení; zapíše sa, len keď je niečo iné), doplnNastroje(moznosti) (pri otvorení projektu).
import {posledneSteny, ulozSteny} from '../spolocne/skratky.js';

const OTVORY = ['okno', 'dvere'], ROZMER = ['w', 'h', 'p', 'kr'], vyber = o => Object.fromEntries(ROZMER.filter(k => o[k] != null).map(k => [k, o[k]]));
const zapis = fn => { const stare = posledneSteny(), nove = JSON.parse(JSON.stringify(stare)); fn(nove); if (JSON.stringify(stare) !== JSON.stringify(nove)) ulozSteny(nove); };
export const zapamatajTyp = t => { if (t) zapis(n => { const {skl, ...typ} = t; n.typy = {...n.typy, [t.id]: typ}; }); };      // skladba patrí projektu, nie počítaču
export const zapamatajNastroje = M => zapis(n => { n.tid = M.dstena.tid; n.otvory = Object.fromEntries(OTVORY.map(d => [d, {...vyber(M[d]), dnu: vyber(M[d].dnu)}])); });
export function doplnNastroje(M, typy) { const {tid, otvory = {}} = posledneSteny(); if (tid && typy.some(t => t.id === tid)) M.dstena.tid = tid; for (const d of OTVORY) if (otvory[d]) { Object.assign(M[d], vyber(otvory[d])); Object.assign(M[d].dnu, vyber(otvory[d].dnu || {})); } }
