// Sedí kovanie? Za každým ramenom, pásom a skrutkou musí byť drevo a pred nimi nič. Keď nie, vráti krátku vetu prečo („chýba 12 mm pomúrnice“, „prekáža N5“).
// Vlastník: tento súbor (KNOW-HOW, časom na server); zvonka VOLA (mm, o ktoré smie kovanie presahovať hranu dreva), chyba(kusy, bod) → mm bez dreva (0 = drevo tam je), rameno(kusy, všetko, kút, x, y, von, [šírka], [dĺžka]) → {mm, prekaza}, dlzkaV(kusy, bod, smer) → mm dreva od bodu bez prerušenia,
//   usek(kusy, bod, smer, najviac, diera) → [od, do] (drevo okolo bodu na obe strany; medzera do diera sa ráta ako dotyk), vetaChyba(mm, kus), vetaPrekaza(kus).
import {plus3, vystupuje, usecka} from './priestor.js';
import {menoKusu, nazov} from './miesta.js';

export const VOLA = 5;      // mm na každú stranu (uholník široký 55 na páse 45)
const POD = 1.5, NAD = 4, DIERA = 2;      // mm: ako hlboko pod povrchom sa skúša drevo, ako vysoko nad ním prekážka, medzera medzi kusmi, ktorá sa ráta ako dotyk
export const chyba = (K, p) => { let m = Infinity; for (const k of K) { const v = vystupuje(k.R, p); if (v < m) m = v; if (m <= 0) return 0; } return m; };
export const vetaChyba = (mm, k) => `chýba ${mm > 999 ? '' : Math.max(1, Math.round(mm)) + ' mm '}${nazov(k)[2]}`, vetaPrekaza = k => 'prekáža ' + menoKusu(k);
// rovinné rameno na povrchu: z bodu O po smere x (šírka od x0 do x1) a y (dĺžka od y0 do y1), von = od dreva
export function rameno(K, ine, O, x, y, von, [x0, x1], [y0, y1]) {
  let mm = 0, prekaza = null; const xs = (x0 + x1) / 2; for (const a of [x0, x1]) for (const b of [y0, (y0 + y1) / 2, y1]) { const p = plus3(O, [x, a], [y, b]); mm = Math.max(mm, chyba(K, plus3(p, [von, -POD])));
    if (!prekaza) { const q = plus3(p, [x, Math.sign(xs - a) * VOLA], [von, NAD]), k = ine.find(j => vystupuje(j.R, q) < -0.5); if (k) prekaza = k; } }
  return {mm, prekaza};
}
// drevo na priamke okolo bodu p v smere v: spojí kusy, medzi ktorými je najviac DIERA; [0, 0] = pri bode drevo nie je
export function usek(K, p, v, max = 1e4, diera = DIERA) {
  const U = K.map(k => usecka(k.R, p, v)).filter(Boolean).sort((a, b) => a[0] - b[0]); let naj = null; for (const u of U) { if (naj && u[0] <= naj[1] + diera) naj[1] = Math.max(naj[1], u[1]); else { if (naj && naj[1] >= -diera && naj[0] <= diera) break; naj = u.slice(); } }
  return naj && naj[1] >= -diera && naj[0] <= diera ? [Math.max(-max, naj[0]), Math.min(max, naj[1])] : [0, 0];
}
export const dlzkaV = (K, p, v) => Math.max(0, usek(K, p, v)[1]);
