// Spojenie so serverom. Jediné miesto, ktoré pozná token relácie (drží sa len v tejto karte prehliadača, po zatvorení zmizne).
import {podpis} from './zariadenie.js';

const MIESTNE = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
export const API = MIESTNE && sessionStorage.getItem('lns_test_api') || 'https://lnstatik-jadro.lnstatika.workers.dev';   // iný server len pri skúšaní na vlastnom počítači
const TK = 'lns_relacia';

let pri401 = () => {};
export const priOdhlaseni = f => { pri401 = f; };
export const mamRelaciu = () => !!sessionStorage.getItem(TK);
export const ulozRelaciu = t => sessionStorage.setItem(TK, t);
export const zabudniRelaciu = () => sessionStorage.removeItem(TK);

export class ChybaServera extends Error { constructor(stav, sprava) { super(sprava); this.stav = stav; } }

export async function volaj(cesta, telo) {
  const h = {}; const t = sessionStorage.getItem(TK); if (t) h.Authorization = 'Bearer ' + t; if (telo) h['Content-Type'] = 'application/json';
  let r; try { r = await fetch(API + cesta, {method: telo ? 'POST' : 'GET', headers: h, body: telo ? JSON.stringify(telo) : undefined, cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer'}); }
  catch (e) { throw new ChybaServera(0, 'Server je nedostupný – skontroluj pripojenie'); }
  let j = {}; try { j = await r.json(); } catch (e) { /* prázdna odpoveď */ }
  if (r.status === 401 && t && !cesta.startsWith('/jadro/prihlasit')) { zabudniRelaciu(); pri401(); }
  if (!r.ok) throw new ChybaServera(r.status, j.chyba || 'Chyba ' + r.status);
  return j;
}

// požiadavka podpísaná týmto zariadením (vždy s novou výzvou servera)
export async function volajPodpisane(cesta, telo) { const {vyzva} = await volaj('/jadro/vyzva', {}); return volaj(cesta, Object.assign({}, telo, await podpis(vyzva))); }
