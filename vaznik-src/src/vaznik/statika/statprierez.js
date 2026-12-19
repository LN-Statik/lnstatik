// ================================================================== PRIEREZ A MATERIÁL PRÚTA (14. 12. 2026, používateľ: „pre prierez chcem mať možnosť otvoriť nastavenia –
// typ prierezu, rozmery, obrázok, prierezové charakteristiky, potom trieda a k nej vlastnosti“)
// Charakteristiky: vzorce pre obdĺžnik / zdvojený obdĺžnik / kruh. Vlastnosti tried: EN 338:2016 tab. 1 (rastené drevo C), EN 14080:2013 tab. 5 (lepené GL..h).
// Všetky hodnoty tried OVERIŤ v norme (STATIKA_PRAVIDLA – neoverené hodnoty označené).

export const SEC_T = {r: 'Obdĺžnik', r2: 'Zdvojený obdĺžnik', c: 'Kruh'};

/* [fm,k, ft,0,k, ft,90,k, fc,0,k, fc,90,k, fv,k] MPa · [E0,mean, E0,05, Gmean] MPa · [ρk, ρmean] kg/m³ · γM (EN 1995-1-1 tab. 2.3) */
export const MAT_T = {
  C14: [14, 7.2, 0.4, 16, 2.0, 3.0, 7000, 4700, 440, 290, 350, 1.3], C16: [16, 8.5, 0.4, 17, 2.2, 3.2, 8000, 5400, 500, 310, 370, 1.3],
  C18: [18, 10, 0.4, 18, 2.2, 3.4, 9000, 6000, 560, 320, 380, 1.3], C20: [20, 11.5, 0.4, 19, 2.3, 3.6, 9500, 6400, 590, 330, 400, 1.3],
  C22: [22, 13, 0.4, 20, 2.4, 3.8, 10000, 6700, 630, 340, 410, 1.3], C24: [24, 14.5, 0.4, 21, 2.5, 4.0, 11000, 7400, 690, 350, 420, 1.3],
  C27: [27, 16.5, 0.4, 22, 2.6, 4.0, 11500, 7700, 720, 360, 430, 1.3], C30: [30, 19, 0.4, 24, 2.7, 4.0, 12000, 8000, 750, 380, 460, 1.3],
  GL24h: [24, 19.2, 0.5, 24, 2.5, 3.5, 11500, 9600, 650, 385, 420, 1.25], GL28h: [28, 22.3, 0.5, 28, 2.5, 3.5, 12600, 10500, 650, 425, 460, 1.25],
  GL32h: [32, 25.6, 0.5, 32, 2.5, 3.5, 14200, 11800, 650, 440, 490, 1.25]};
export const MATS = Object.keys(MAT_T);
export const MAT_ROWS = [['fm,k', 'pevnosť v ohybe', 'MPa'], ['ft,0,k', 'ťah pozdĺž vlákien', 'MPa'], ['ft,90,k', 'ťah kolmo na vlákna', 'MPa'], ['fc,0,k', 'tlak pozdĺž vlákien', 'MPa'],
  ['fc,90,k', 'tlak kolmo na vlákna', 'MPa'], ['fv,k', 'šmyk', 'MPa'], ['E0,mean', 'modul pružnosti – priemer', 'MPa'], ['E0,05', 'modul pružnosti – 5 % kvantil', 'MPa'],
  ['Gmean', 'modul pružnosti v šmyku', 'MPa'], ['ρk', 'hustota – charakteristická', 'kg/m³'], ['ρmean', 'hustota – priemerná', 'kg/m³'], ['γM', 'súčiniteľ materiálu', '–']];
export const MAT_SRC = m => /^GL/.test(m) ? 'EN 14080:2013 tab. 5; γM EN 1995-1-1 tab. 2.3' : 'EN 338:2016 tab. 1; γM EN 1995-1-1 tab. 2.3';

/* charakteristiky prierezu (mm): A, Iy (os y vodorovná – ohyb v rovine väzníka), Iz, Wy, Wz, iy, iz, It (krútenie), vlastná tiaž g [kN/m] pri ρmean */
export function secProps(s, mat) { const t = s.t || 'r', b = +s.b || 0, h = +s.h || 0, g = +s.g || 0, d = +s.d || 0; let A, Iy, Iz, It, ymax, zmax;
  if (t === 'c') { A = Math.PI * d * d / 4; Iy = Iz = Math.PI * d ** 4 / 64; It = Math.PI * d ** 4 / 32; ymax = zmax = d / 2; }
  else { const n = t === 'r2' ? 2 : 1, bb = Math.min(b, h), hh = Math.max(b, h), r = hh / bb, be = (1 / 3) * (1 - 0.63 / r + 0.052 / r ** 5);      /* It obdĺžnika ≈ β·h·b³ (St. Venant) */
    A = n * b * h; Iy = n * b * h ** 3 / 12; Iz = t === 'r2' ? 2 * (h * b ** 3 / 12 + b * h * ((b + g) / 2) ** 2) : h * b ** 3 / 12; It = n * be * hh * bb ** 3; zmax = h / 2; ymax = t === 'r2' ? b + g / 2 : b / 2; }
  const M = MAT_T[mat] || MAT_T.C24;
  return {A, Iy, Iz, Wy: Iy / zmax, Wz: Iz / ymax, iy: Math.sqrt(Iy / A), iz: Math.sqrt(Iz / A), It, g: A * 1e-6 * M[10] * 9.81 / 1000}; }

/* obrázok prierezu s kótami (SVG) */
export function secSvg(s) { const t = s.t || 'r', b = +s.b || 45, h = +s.h || 95, g = +s.g || 0, d = +s.d || 100, W = 200, H = 170, st = 'stroke="#9CC3FF" stroke-width="1.5" fill="rgba(156,195,255,.14)"', tx = 'fill="#B8C2CC" font-size="11" text-anchor="middle"', ax = 'stroke="#5C6670" stroke-dasharray="4 3"';
  const bw = t === 'c' ? d : t === 'r2' ? 2 * b + g : b, bh = t === 'c' ? d : h, k = Math.min(120 / bw, 120 / bh), w = bw * k, hh = bh * k, x0 = (W - w) / 2, y0 = (H - hh) / 2 - 6;
  let sh = t === 'c' ? `<circle cx="${W / 2}" cy="${y0 + hh / 2}" r="${w / 2}" ${st}/>` : t === 'r2' ? `<rect x="${x0}" y="${y0}" width="${b * k}" height="${hh}" ${st}/><rect x="${x0 + (b + g) * k}" y="${y0}" width="${b * k}" height="${hh}" ${st}/>` : `<rect x="${x0}" y="${y0}" width="${w}" height="${hh}" ${st}/>`;
  const dimB = t === 'c' ? `d = ${d}` : t === 'r2' ? `2 × ${b} + ${g}` : `b = ${b}`;
  return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${sh}<line x1="${x0 - 14}" y1="${y0 + hh / 2}" x2="${x0 + w + 14}" y2="${y0 + hh / 2}" ${ax}/><line x1="${W / 2}" y1="${y0 - 10}" x2="${W / 2}" y2="${y0 + hh + 10}" ${ax}/>
    <text x="${x0 + w + 20}" y="${y0 + hh / 2 + 4}" fill="#5C6670" font-size="10">y</text><text x="${W / 2 + 6}" y="${y0 - 2}" fill="#5C6670" font-size="10">z</text>
    <text x="${W / 2}" y="${y0 + hh + 24}" ${tx}>${dimB}</text>${t === 'c' ? '' : `<text x="${x0 - 8}" y="${y0 + hh / 2 - 6}" fill="#B8C2CC" font-size="11" text-anchor="end">h = ${h}</text>`}</svg>`; }
