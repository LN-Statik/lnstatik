// Farby kresby na ploche podľa vzhľadu appky: na tmavej ploche sú čiary svetlé, na svetlej tmavé – biela čiara sa ukáže čierna a naopak, v projekte ostane jej farba, aká je.
// Vlastník: tento súbor; zvonka farbyPlochy('tmavy' | 'svetly') (prefarbí materiály, ktoré sa menia), preSvetlu(materiál, farba na svetlej) → ten istý materiál, naPlochu(farba) → farba, ktorou sa na ploche práve kreslí, podklad(zhora) → farba plochy (tlmené výplne značiek); v svetlom je pohľad zhora biely ako papier.
import {Color, SRGBColorSpace} from '../vendor/three.module.min.js';

const MENI = [], C = new Color(), SIVA = 0.35, SVETLA = 0.55; let svetla = false;      // MENI = [materiál, na tmavej, na svetlej]; sýtosť, pod ktorou je farba sivá, a jas, od ktorého by na svetlej ploche zanikla
export const preSvetlu = (m, f) => { MENI.push([m, m.color.getHex(), f]); return m; };
export function naPlochu(f) { if (!svetla) return f; const {h, s, l} = C.set(f).getHSL({}, SRGBColorSpace); return l <= SVETLA ? f : '#' + C.setHSL(h, s, s < SIVA ? 1 - l : l * SVETLA, SRGBColorSpace).getHexString(); }
export const podklad = zhora => svetla ? zhora ? '#FFFFFF' : '#E6E6E8' : '#151517';
export function farbyPlochy(k) { svetla = k === 'svetly'; for (const [m, t, s] of MENI) m.color.setHex(svetla ? s : t); }
