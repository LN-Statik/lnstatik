// Z čoho je murovaná stena: vyrábané hrúbky, modul tvárnice, šrafa a druh prekladu. Zdroje: MUROVANY.md.
// Vlastník: tento súbor (KNOW-HOW, časom na server); zvonka MURIVO {kľúč: {n (názov), z (z čoho), hr (hrúbky, mm), modul [dĺžka, výška radu] (0 = bez modulu), srafa (srafy.js), preklad (preklady.js)}}, zMuriva(stena, mat | null) (zmení materiál steny; prvý materiál jej dá aj preklady), MALTY, rady(mat, výška) → {n (celých radov), zvysok (mm)} | null, tvarnic(mat, plocha v mm²) → ks | null.
export const MURIVO = {
  ker: {n: 'Keramické tvárnice', z: 'z keramických tvárnic', hr: [115, 140, 175, 200, 250, 300, 380, 440, 500], modul: [250, 250], srafa: 'tehla', preklad: 'kp'},
  por: {n: 'Pórobetón', z: 'z pórobetónových tvárnic', hr: [100, 125, 150, 200, 250, 300, 375, 450, 500], modul: [600, 250], srafa: 'porobeton', preklad: 'np'},
  vap: {n: 'Vápennopieskové', z: 'z vápennopieskových tvárnic', hr: [115, 150, 175, 200, 250, 300], modul: [250, 250], srafa: 'tvarnice', preklad: 'zb'},
  dt: {n: 'Debniace tvárnice', z: 'z debniacich tvárnic zaliatych betónom', hr: [150, 200, 250, 300, 400, 500], modul: [500, 250], srafa: 'debniace', preklad: 'zb'},
  teh: {n: 'Plná tehla', z: 'z plných pálených tehál', hr: [150, 300, 450, 600], modul: [0, 75], srafa: 'tehla', preklad: 'zb'},
  kam: {n: 'Kameň', z: 'z lomového kameňa', hr: [450, 500, 600, 800], modul: [0, 0], srafa: 'kamenne', preklad: 'zb'},
  zb: {n: 'Železobetón', z: 'zo železobetónu', hr: [150, 180, 200, 250, 300], modul: [0, 0], srafa: 'zelezobeton', preklad: null},
};
export function zMuriva(w, mat) { if (!mat) { delete w.mat; delete w.pk; } else { if (!w.mat) w.pk = true; w.mat = mat; } }
export const MALTY = ['M2,5', 'M5', 'M10', 'M15', 'tenkovrstvová', 'murovacia pena'];
export function rady(mat, v) { const r = MURIVO[mat] && MURIVO[mat].modul[1]; if (!r) return null; const n = Math.floor(v / r + 1e-6); return {n, zvysok: Math.round(v - n * r)}; }
export function tvarnic(mat, mm2) { const [a, b] = MURIVO[mat] ? MURIVO[mat].modul : [0, 0]; return a && b ? Math.ceil(mm2 / a / b - 1e-6) : null; }
