// Oceľové profily pre nosníky a stĺpy: valcované I (IPE, HEA, HEB), U a duté (jakl, rúrka). Rozmery v mm, hmotnosť kg/m podľa EN 10365 a EN 10219; duté sa počítajú z rozmeru.
//   Prvok s materiálom (nosník, stĺp): mat 'drevo' | 'ocel' | 'beton', pf? (názov profilu; bez neho plný prierez s), c? (trieda betónu)
// Vlastník: tento súbor (čistý výpočet); zvonka MATERIALY [[kľúč, názov]…], platnyMaterial(p, naLezato) (mat, pf, c a rozmer podľa profilu), najblizsiProfil(výška, skupina) → názov, PROFILY [[skupina, [názov…]]…], profil(názov) → {n, tvar: 'I' | 'U' | 'J' (jakl) | 'R' (rúrka), h, b, tw, tf, kg} | null, plechy(p) → [{x0, x1, y0, y1}…] (prierez z pásnic a stojín, x naprieč, y na výšku, stred v 0, 0; zaoblenia sa nekreslia), kruh(d) → [[x, y]…] (rúrka a kruhový stĺp).
const I = {      // názov: [h, b, tw, tf, r, kg/m]
  'IPE 80': [80, 46, 3.8, 5.2, 5, 6], 'IPE 100': [100, 55, 4.1, 5.7, 7, 8.1], 'IPE 120': [120, 64, 4.4, 6.3, 7, 10.4], 'IPE 140': [140, 73, 4.7, 6.9, 7, 12.9], 'IPE 160': [160, 82, 5, 7.4, 9, 15.8], 'IPE 180': [180, 91, 5.3, 8, 9, 18.8], 'IPE 200': [200, 100, 5.6, 8.5, 12, 22.4], 'IPE 220': [220, 110, 5.9, 9.2, 12, 26.2],
  'IPE 240': [240, 120, 6.2, 9.8, 15, 30.7], 'IPE 270': [270, 135, 6.6, 10.2, 15, 36.1], 'IPE 300': [300, 150, 7.1, 10.7, 15, 42.2], 'IPE 330': [330, 160, 7.5, 11.5, 18, 49.1], 'IPE 360': [360, 170, 8, 12.7, 18, 57.1], 'IPE 400': [400, 180, 8.6, 13.5, 21, 66.3],
  'HEA 100': [96, 100, 5, 8, 12, 16.7], 'HEA 120': [114, 120, 5, 8, 12, 19.9], 'HEA 140': [133, 140, 5.5, 8.5, 12, 24.7], 'HEA 160': [152, 160, 6, 9, 15, 30.4], 'HEA 180': [171, 180, 6, 9.5, 15, 35.5], 'HEA 200': [190, 200, 6.5, 10, 18, 42.3], 'HEA 220': [210, 220, 7, 11, 18, 50.5], 'HEA 240': [230, 240, 7.5, 12, 21, 60.3], 'HEA 260': [250, 260, 7.5, 12.5, 24, 68.2], 'HEA 280': [270, 280, 8, 13, 24, 76.4], 'HEA 300': [290, 300, 8.5, 14, 27, 88.3],
  'HEB 100': [100, 100, 6, 10, 12, 20.4], 'HEB 120': [120, 120, 6.5, 11, 12, 26.7], 'HEB 140': [140, 140, 7, 12, 12, 33.7], 'HEB 160': [160, 160, 8, 13, 15, 42.6], 'HEB 180': [180, 180, 8.5, 14, 15, 51.2], 'HEB 200': [200, 200, 9, 15, 18, 61.3], 'HEB 220': [220, 220, 9.5, 16, 18, 71.5], 'HEB 240': [240, 240, 10, 17, 21, 83.2], 'HEB 260': [260, 260, 10, 17.5, 24, 93], 'HEB 280': [280, 280, 10.5, 18, 24, 103], 'HEB 300': [300, 300, 11, 19, 27, 117],
};
const U = {'UPN 80': [80, 45, 6, 8, 8, 8.64], 'UPN 100': [100, 50, 6, 8.5, 8.5, 10.6], 'UPN 120': [120, 55, 7, 9, 9, 13.4], 'UPN 140': [140, 60, 7, 10, 10, 16], 'UPN 160': [160, 65, 7.5, 10.5, 10.5, 18.8], 'UPN 180': [180, 70, 8, 11, 11, 22], 'UPN 200': [200, 75, 8.5, 11.5, 11.5, 25.3], 'UPN 220': [220, 80, 9, 12.5, 12.5, 29.4], 'UPN 240': [240, 85, 9.5, 13, 13, 33.2]};
const JAKL = [[60, 60, 4], [80, 80, 4], [80, 80, 5], [100, 100, 4], [100, 100, 5], [120, 120, 5], [120, 120, 6], [140, 140, 6], [150, 150, 6], [160, 160, 8], [200, 200, 8], [120, 80, 5], [160, 80, 5], [200, 100, 6]], RURKA = [[76, 4], [89, 4], [108, 5], [114, 5], [133, 5], [159, 6], [168, 6], [219, 6]], OCEL = 7850e-6;      // kg/mm² na meter

export const MATERIALY = [['drevo', 'Drevo'], ['ocel', 'Oceľ'], ['beton', 'Betón']];
const V = new Map(); for (const [n, [h, b, tw, tf, r, kg]] of Object.entries(I)) V.set(n, {n, tvar: 'I', h, b, tw, tf, r, kg}); for (const [n, [h, b, tw, tf, r, kg]] of Object.entries(U)) V.set(n, {n, tvar: 'U', h, b, tw, tf, r, kg});
for (const [h, b, t] of JAKL) { const n = 'jakl ' + h + ' × ' + b + ' × ' + t; V.set(n, {n, tvar: 'J', h, b, tw: t, tf: t, kg: Math.round((h * b - (h - 2 * t) * (b - 2 * t)) * OCEL * 10) / 10}); } for (const [d, t] of RURKA) { const n = 'rúrka ø' + d + ' × ' + t; V.set(n, {n, tvar: 'R', h: d, b: d, tw: t, tf: t, kg: Math.round(Math.PI * (d - t) * t * OCEL * 10) / 10}); }
export const PROFILY = [['IPE', 'IPE'], ['HEA', 'HEA'], ['HEB', 'HEB'], ['UPN', 'UPN'], ['Jakl', 'jakl'], ['Rúrka', 'rúrka']].map(([s, z]) => [s, [...V.keys()].filter(n => n.startsWith(z))]);
export const profil = n => V.get(n) || null;
export const najblizsiProfil = (h, skupina) => PROFILY.find(s => s[0] === skupina)[1].reduce((a, b) => Math.abs(V.get(b).h - h) < Math.abs(V.get(a).h - h) ? b : a);
// nosník má prierez [šírka, výška], stĺp [po smere u, kolmo]; pri profile sú rozmery jeho
export function platnyMaterial(p, nosnik) {
  if (!MATERIALY.some(x => x[0] === p.mat)) p.mat = 'drevo'; const f = p.mat === 'ocel' ? profil(p.pf) : null; if (!f || nosnik && f.tvar === 'R') delete p.pf; else p.s = nosnik ? [f.b, f.h] : [f.h, f.b];
  if (p.mat !== 'beton') delete p.c; else if (!/^C\d+\/\d+$/.test(p.c)) p.c = 'C25/30'; if (p.mat !== 'beton' || nosnik) delete p.kruh; else if (p.kruh) { p.kruh = true; p.s = [p.s[0], p.s[0]]; } else delete p.kruh;
  if (p.mat === 'drevo' && !nosnik) delete p.mat;      // drevený stĺp materiál nezapisuje (tak sú uložené aj staršie projekty)
}

const dva = (h, b, tf) => [{x0: -b / 2, x1: b / 2, y0: -h / 2, y1: -h / 2 + tf}, {x0: -b / 2, x1: b / 2, y0: h / 2 - tf, y1: h / 2}];      // spodná a horná pásnica
export const kruh = d => Array.from({length: 24}, (_, i) => { const a = Math.PI * i / 12; return [d / 2 * Math.cos(a), d / 2 * Math.sin(a)]; });
export function plechy({tvar, h, b, tw, tf}) {
  const P = dva(h, b, tf), y0 = -h / 2 + tf, y1 = h / 2 - tf; if (tvar === 'I') return [...P, {x0: -tw / 2, x1: tw / 2, y0, y1}]; if (tvar === 'U') return [...P, {x0: -b / 2, x1: -b / 2 + tw, y0, y1}];
  return [...P, {x0: -b / 2, x1: -b / 2 + tw, y0, y1}, {x0: b / 2 - tw, x1: b / 2, y0, y1}];
}
