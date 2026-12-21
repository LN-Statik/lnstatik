// Zoznam zákaziek a projektov z priečinkov v tomto PC (Projekty + Projekty LNStatik .lns); klient a miesto sa doplnia zo servera podľa čísla.
// Vlastník: tento súbor; zvonka KLUCE, priecinky() → {projekty: {P, stav}, lns: {P, stav}}, zakazky(U) → zoznam, zoServera() → {pamat, cerstve},
//   pripravZoznam(priebeh) → {U, L, S} – všetko naraz počas obrazovky načítavania (Správca sa otvorí hotový).
import {volaj} from '../jadro/api.js';
import {vieVyberat, ulozeny, pristup, projektyZPriecinka, zluc} from '../spolocne/priecinok.js';

export const KLUCE = [['projekty', 'Projekty'], ['lns', 'Projekty LNStatik (.lns)']];
const SK = 'lns_pj';      // údaje zo servera na túto kartu

// priečinky a ich prístup; stav 'granted' | 'prompt' | 'denied' | 'chyba' | null (nezvolený)
export async function priecinky() { const U = {}; for (const [k] of KLUCE) { const P = vieVyberat() ? await ulozeny(k) : null; U[k] = {P, stav: P ? await pristup(P) : null}; } return U; }
export async function zakazky(U) {
  const L = []; for (const [k] of KLUCE) { const u = U[k]; if (u.stav !== 'granted') continue; try { L.push(await projektyZPriecinka(u.P)); } catch (e) { u.stav = 'chyba'; } }
  return zluc(...L);
}
// klient a miesto zo servera: hneď z pamäte karty, čerstvé údaje sľubom
export function zoServera() {
  let pamat; try { pamat = new Map(JSON.parse(sessionStorage.getItem(SK) || '[]').map(p => [p.cislo, p])); } catch (e) { pamat = new Map(); }
  const cerstve = volaj('/projekty').then(j => { try { sessionStorage.setItem(SK, JSON.stringify(j.projekty)); } catch (e) { /* nič */ } return new Map(j.projekty.map(p => [p.cislo, p])); }).catch(() => null);
  return {pamat, cerstve};
}

const ZE_SERVERA_MAX = 4000;      // najdlhšie čakanie na údaje zo servera; potom sa doplnia, keď prídu
export async function pripravZoznam(priebeh = () => {}) {
  const server = zoServera();
  priebeh(0.65, 'Hľadám priečinky projektov'); const U = await priecinky();
  priebeh(0.8, 'Čítam zoznam projektov'); const L = await zakazky(U);
  priebeh(0.92, 'Dopĺňam údaje zo servera'); const S = await Promise.race([server.cerstve, new Promise(r => setTimeout(() => r(null), ZE_SERVERA_MAX))]);
  return {U, L, S: S || server.pamat, cerstve: server.cerstve};
}
