// Tvar typu väzníka upravený v reze: pásy (lomy, výšky kusov, posunuté konce) a vlastná výplň. Bez nich sa tvar počíta podľa strechy a stien.
import {vratZmazane} from './zmazaneKusy.js';
// Vlastník: tento súbor (čistý výpočet); zvonka rovnePasy(t) (bez lomov a rôznych výšok kusov), vlastnePasy(t), vlastnyTvar(t) (posunuté konce pásov alebo vlastná výplň), pasyZnova(t), vyplnZnova(t) – vrátia pásy / výplň na automatické, menia typ na mieste.
const LOMY = ['hl', 'dl', 'hk', 'dk'], KONCE = ['hpv', 'hpp', 'dpv', 'dpp', 'hzv', 'hzp'], VYPLN = ['uzly', 'pruty', 'od', 'bzv', 'bzp'], ma = (t, K) => K.some(k => t[k] != null), zmaz = (t, K) => K.forEach(k => { delete t[k]; });
export const rovnePasy = t => !ma(t, LOMY), vlastnePasy = t => ma(t, LOMY.concat(KONCE)), vlastnyTvar = t => !!(t.pruty || t.uzly || t.bez) || ma(t, KONCE);
export const pasyZnova = t => { zmaz(t, LOMY.concat(KONCE)); vratZmazane(t, 'hp'); vratZmazane(t, 'dp'); }, vyplnZnova = t => { zmaz(t, VYPLN); vratZmazane(t, 'zv'); };
