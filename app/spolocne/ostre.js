// Ostré obrázky z čiar na každom monitore (26. 12. 16:09 používateľ: „musí to byť s vysokým rozlíšením, aby to bolo ostré a nie rozmazané“). Rovná čiara je ostrá, len keď má hrúbku celý počet bodov obrazovky a jej okraje ležia presne na nich – preto sa každá ikona kreslí 1 : 1 a jej rohy sa zaokrúhlia na body.
//   Keď sa zmení zväčšenie stránky alebo monitor, obrázky sa prekreslia. Hrúbky pre štýly: premenné --c1 (tenká čiara) a --c2 (čiara ikon).
// Vlastník: tento súbor; zvonka hrubka(px) → hrúbka na celých bodoch, naBody(v, hrúbka) → najbližšie miesto pre stred takej čiary (0 = okraj plochy), cesta(d, {k (mierka), o (posun v mriežke), w (hrúbka)}) → tá istá cesta na bodoch, ostre(prvok, kresli) → prvok (kresli hneď a po zmene zväčšenia), obrazok(šírka, výška, …cesty) → svg z čiar 2 px (cesta s * na začiatku je plná, s - tenká, s ~ tenká a slabá).
import {s} from './ui.js';

const body = () => globalThis.devicePixelRatio || 1, ZDROJ = new WeakMap(), POCET = {M: 2, L: 2, H: 1, V: 1, Z: 0, A: 7, C: 6, S: 4, Q: 4}, z = v => Math.round(v * 1e3) / 1e3;
export const hrubka = w => Math.max(1, Math.round(w * body())) / body();
export const naBody = (v, w = 0) => { const m = body(), h = w * m / 2; return z((Math.round(v * m - h) + h) / m); };
const cisla = (c, t) => { if (c !== 'A') return (t.match(/-?\d*\.?\d+/g) || []).map(Number); const O = []; for (const m of t.matchAll(/(-?\d*\.?\d+)[\s,]*(-?\d*\.?\d+)[\s,]*(-?\d*\.?\d+)[\s,]*([01])[\s,]*([01])[\s,]*(-?\d*\.?\d+)[\s,]*(-?\d*\.?\d+)/g)) O.push(...m.slice(1).map(Number)); return O; };      // oblúk má dve číslice bez medzery
export function cesta(d, {k = 1, o = 0, w = hrubka(2)} = {}) {
  let p = [0, 0], zac = [0, 0], out = ''; const na = q => q.map(v => naBody((v + o) * k, w)), ide = q => { const P = na(q); out += P.join(' '); p = q; };
  for (const [, c, t] of d.matchAll(/([a-zA-Z])([^a-zA-Z]*)/g)) {
    const C = c.toUpperCase(), rel = c !== C, n = POCET[C], N = cisla(C, t); if (C === 'Z') { out += 'Z'; p = zac; continue; }
    for (let i = 0; i < N.length; i += n) { const q = N.slice(i, i + n), od = p, x = v => rel ? v + od[0] : v, y = v => rel ? v + od[1] : v;
      if (C === 'H' || C === 'V') { out += 'L'; ide(C === 'H' ? [x(q[0]), od[1]] : [od[0], y(q[0])]); continue; }
      const kon = [x(q[n - 2]), y(q[n - 1])]; if (C === 'M') { out += i ? 'L' : 'M'; if (!i) zac = kon; } else out += C;
      if (C === 'A') { const [a, b, e, f] = [...na(od), ...na(kon)], l = Math.hypot(kon[0] - od[0], kon[1] - od[1]), r = l ? Math.hypot(e - a, f - b) / l : k; out += `${z(q[0] * r)} ${z(q[1] * r)} ${q[2]} ${q[3]} ${q[4]} `; }      // polomer ide s koncami, aby kruh ostal kruhom
      if (C === 'C' || C === 'S' || C === 'Q') { const [a, b, e, f] = [...na(od), ...na(kon)]; for (let j = 0; j < n - 2; j += 2) { const zaciatok = C === 'C' && !j, [u, v] = [x(q[j]), y(q[j + 1])], [r, t] = zaciatok ? [od, [a, b]] : [kon, [e, f]]; out += `${z((u - r[0]) * k + t[0])} ${z((v - r[1]) * k + t[1])} `; } }      // riadiaci bod ide so svojím koncom
      ide(kon); } }
  return out;
}

function premenne() { const e = document.documentElement.style; e.setProperty('--c1', hrubka(1) + 'px'); e.setProperty('--c2', hrubka(2) + 'px'); }
let strazi = false;
function strazMierku() { strazi = true; premenne(); matchMedia(`(resolution: ${body()}dppx)`).addEventListener('change', () => { strazMierku(); for (const e of document.querySelectorAll('[data-ostre]')) ZDROJ.get(e)?.(); }, {once: true}); }
export function ostre(e, kresli) { if (!strazi) strazMierku(); e.setAttribute('data-ostre', ''); ZDROJ.set(e, kresli); kresli(); return e; }

export function obrazok(sirka, vyska, ...D) {
  const e = s('svg', {'aria-hidden': 'true', fill: 'none', stroke: 'currentColor'});
  return ostre(e, () => { const [w, v] = [naBody(sirka), naBody(vyska)]; for (const [k, h] of [['width', w], ['height', v], ['viewBox', `0 0 ${w} ${v}`]]) e.setAttribute(k, h);
    e.replaceChildren(...D.map(d => { const druh = /^[*~-]/.test(d) ? d[0] : '', hr = druh === '*' ? 0 : hrubka(druh ? 1 : 2); return s('path', {d: cesta(druh ? d.slice(1) : d, {w: hr}), ...(druh === '*' ? {fill: 'currentColor', stroke: 'none'} : {'stroke-width': hr, 'stroke-opacity': druh === '~' ? 0.5 : null})}); })); });
}
