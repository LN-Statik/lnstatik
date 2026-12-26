// Tmavý alebo svetlý vzhľad celej appky (tmavý je hlavný): farby rozhrania sú vo vzhlad.css, farby plochy si k nim zmení scéna. Pamätá si to tento počítač.
// Vlastník: tento súbor; zvonka vzhlad() → 'tmavy' | 'svetly', zacniVzhlad() (raz pri štarte), prepniVzhlad(), naVzhlad(f(k)) → odhlásenie.
import {posledneVzhlad, ulozVzhlad} from './skratky.js';

const LISTA = {tmavy: '#151517', svetly: '#E6E6E8'}, posluchaci = [];      // farba lišty prehliadača na tablete
export const vzhlad = () => document.documentElement.dataset.vzhlad === 'svetly' ? 'svetly' : 'tmavy';
function nastav(k) { document.documentElement.dataset.vzhlad = k; const m = document.querySelector('meta[name=theme-color]'); if (m) m.setAttribute('content', LISTA[k]); }
export const zacniVzhlad = () => nastav(posledneVzhlad());
export function prepniVzhlad() { const k = vzhlad() === 'tmavy' ? 'svetly' : 'tmavy'; nastav(k); ulozVzhlad(k); posluchaci.slice().forEach(f => f(k)); }
export function naVzhlad(f) { posluchaci.push(f); return () => { const i = posluchaci.indexOf(f); if (i >= 0) posluchaci.splice(i, 1); }; }
