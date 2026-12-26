// Názov pohľadu a pod ním jeho mierka, oba hrubo a od toho istého ľavého okraja (26. 12. používateľ: „nadpisi chcem horem.. mierka má ísť zarovnanie vlavo pod nadpis tiež hrubou a tie nadpisi chcem vedieť posúvať podľa potreby“).
//   Sám stojí nad pohľadom, začína sa tam, kde nakreslený prvok, nad kótami a kresbou, ktoré tam sú. Keď tam na liste nie je miesto (horný okraj, iný pohľad), stojí rovnako pod ním – nikdy nie cez niečo. Riadok na mierku je aj pri 3D pohľade, preto sú názvy pohľadov vedľa seba v jednej línii.
//   Kam ho používateľ posunie, tam pri pohľade ostane; vrátený na pôvodné miesto je znova sám.
//   pohľad.kn = [0 ľavý | 1 pravý okraj, 0 spodok | 1 vrch, dx, dy] – začiatok názvu od najbližších okrajov pohľadu (mm papiera), odstup preto drží aj po zmene mierky a výrezu
// Vlastník: tento súbor (čistý výpočet); zvonka nazovNaPapieri({V, v, meno, mierka ('' = bez), ram (pohľadu), vlavo (kde sa zľava začína kresba), svoje, cudzie: [[x0, y0, x1, y1]…] (čo je nakreslené pri pohľade a čo iné je na liste), medze (miesto na liste)}) → w.nazov = {T: [názov, mierka?] (okolo v.o), ram, bod (začiatok názvu na účiari), doma (ten istý bod, keby stál sám), nad, pod (výšky hneď nad a pod pohľadom), vlavo} – ostatné v mm papiera.
//   Z vrstvy pohľadu w (list.js): naNazve(w, bod papiera) → bool, prichytNazov(w, vrstvy, bod, dosah) → {bod, ciary}, posunNazov(v, w, bod) (mení pohľad na mieste).
import {em, sirka} from './pismo.js';
import {text} from './tvary.js';

const OD_POHLADU = 3.5, RIADKY = 1.8, DLZNE = 0.3, REZ = 600, ROVNAKE = 0.01;      // mm: medzera medzi pohľadom (jeho kótami) a názvom, medzi mierkou a názvom nad ňou; o koľko výšky písma sú nad písmenom dĺžne; mm: to isté miesto
const r2 = v => Math.round(v * 100) / 100;

export function nazovNaPapieri({V, v, meno, mierka, ram: c, vlavo, svoje, cudzie, medze}) {
  const [v0, v1] = V.pismo, e0 = em(v0), e1 = em(v1), s = Math.max(sirka(meno, e1, REZ), mierka ? sirka(mierka, e0, REZ) : 0), riadok = v0 + RIADKY, vrch = v1 * (1 + DLZNE), ramPri = ([x, y]) => [x, y - (mierka ? riadok : 0), x + s, y + vrch];
  const x0 = Math.max(medze[0], Math.min(vlavo, medze[2] - s)), cez = (r, y, o = 0) => { const q = ramPri([x0, y]); return r[0] < q[2] && r[2] > q[0] && r[1] - o < q[3] && r[3] + o > q[1]; }, volne = y => { const q = ramPri([x0, y]); return q[1] >= medze[1] && q[3] <= medze[3] && !cudzie.some(r => cez(r, y)); };
  let nad = c[3] + OD_POHLADU + riadok, pod = c[1] - OD_POHLADU - vrch; for (const r of [...svoje].sort((a, b) => a[1] - b[1])) if (cez(r, nad, OD_POHLADU)) nad = r[3] + OD_POHLADU + riadok; for (const r of [...svoje].sort((a, b) => b[3] - a[3])) if (cez(r, pod, OD_POHLADU)) pod = r[1] - OD_POHLADU - vrch;
  const doma = [x0, volne(nad) ? nad : volne(pod) ? pod : Math.min(nad, medze[3] - vrch)], bod = v.kn ? [c[v.kn[0] ? 2 : 0] + v.kn[2], c[v.kn[1] ? 3 : 1] + v.kn[3]] : doma, [x, y] = [bod[0] - v.o[0], bod[1] - v.o[1]];
  return {T: [text(meno, [x, y], e1, {rez: REZ}), ...(mierka ? [text(mierka, [x, y - riadok], e0, {rez: REZ})] : [])], ram: ramPri(bod), bod, doma, nad, pod, vlavo};
}
export const naNazve = (w, [x, y]) => { const r = w.nazov && w.nazov.ram; return !!r && x >= r[0] && x <= r[2] && y >= r[1] && y <= r[3]; };
// pri ťahaní: začiatok kresby, stred a pravý okraj pohľadu, hneď nad ním a hneď pod ním, začiatky a línie názvov iných pohľadov a pôvodné miesto
export function prichytNazov(w, vrstvy, [x, y], dosah) {
  const [a, b, c, d] = w.ram, {ram, doma, nad, pod, vlavo} = w.nazov, s = ram[2] - ram[0], ine = vrstvy.filter(q => q.id !== w.id && q.nazov).map(q => q.nazov), naj = (L, m) => L.filter(q => Math.abs(q[0] - m) <= dosah).sort((p, q) => Math.abs(p[0] - m) - Math.abs(q[0] - m))[0];
  const nx = naj([[doma[0], doma[0], b, d], [vlavo, vlavo, b, d], [(a + c - s) / 2, (a + c) / 2, b, d], [c - s, c, b, d], ...ine.map(q => [q.bod[0], q.bod[0], q.ram[1], q.ram[3]])], x), ny = naj([[doma[1]], [nad], [pod], ...ine.map(q => [q.bod[1], q.bod[1], q.ram[0], q.ram[2]])], y), X = nx ? nx[0] : x, Y = ny ? ny[0] : y;
  return {bod: [X, Y], ciary: [nx && [[nx[1], Math.min(Y, nx[2])], [nx[1], Math.max(Y, nx[3])]], ny && ny.length > 1 && [[Math.min(X, ny[2]), Y], [Math.max(X + s, ny[3]), Y]]].filter(Boolean)};
}
export function posunNazov(v, w, [x, y]) {
  const {doma} = w.nazov; if (Math.abs(x - doma[0]) < ROVNAKE && Math.abs(y - doma[1]) < ROVNAKE) { delete v.kn; return; } const [a, b, c, d] = w.ram, p = Math.abs(x - c) < Math.abs(x - a) ? 1 : 0, h = Math.abs(y - d) < Math.abs(y - b) ? 1 : 0; v.kn = [p, h, r2(x - (p ? c : a)), r2(y - (h ? d : b))];
}
