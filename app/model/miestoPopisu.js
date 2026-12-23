// Miesto pre popis bez prekrytia (23. 12. používateľ: „pri popisoch dávaj pozor, aby sa nezakrývali a aby boli dobre čitateľné“): text sa nesmie dostať na iný text, kótu ani na cudziu odkazovú čiaru a jeho čiara nesmie ísť cez cudzí text.
//   Kde je voľno, ostane popis presne tam, kam sa ukázalo; inak sa posunie na najbližšie voľné miesto. Jednotky sú tie, v ktorých je text (mm modelu alebo papiera).
// Vlastník: tento súbor (čistý výpočet); zvonka ramPopisu(a, K, text, vp, sirka?) → [x0, y0, x1, y1] (celý text aj s čiarou pod prvým riadkom), prekazkyKresby(prvky kresby, sirka?) → {ramy, usecky} (texty a čiary kót a popisov), volneMiesto({a (šípka), K (kam sa ukázalo), t, vp, prekazky, medze? [x0, y0, x1, y1], cena?(ram) (nižšia = lepšie miesto), sirka?}) → bod kolena, cezSeba(ram, prekazky) → bool.
import {kresbaPrvku} from './kresba.js';
import {sCislami} from './koty.js';
import {riadky, sirkaTextu} from './kresbaTvary.js';
import {RIADOK} from '../spolocne/pismo.js';

const ODSTUP = 0.35, KROK = 0.7, DOSAH = 60, SMEROV = 16, CEZ_TEXT = 60;      // násobky výšky písma: medzera okolo textu, krok a dosah hľadania, cena čiary cez cudzí text (viac ako celý dosah: cez text len vtedy, keď sa inak nedá)
const rozsir = ([a, b, c, d], m) => [a - m, b - m, c + m, d + m], prekryv = (a, b) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];
export function ramPopisu(a, K, t, vp, sirka = sirkaTextu) { const L = riadky(t), w = Math.max(...L.map(q => sirka(q || ' ', vp))) + vp * 0.4, d = K[0] >= a[0] ? 0 : -w; return [K[0] + d, K[1] - (L.length > 1 ? vp * (RIADOK * (L.length - 1) + 0.2) : 0), K[0] + d + w, K[1] + vp]; }
// úsečka zasahuje do obdĺžnika (Liang–Barsky)
function usecka([[x0, y0], [x1, y1]], [a, b, c, d]) { let t0 = 0, t1 = 1; const dx = x1 - x0, dy = y1 - y0; for (const [p, q] of [[-dx, x0 - a], [dx, c - x0], [-dy, y0 - b], [dy, d - y0]]) { if (Math.abs(p) < 1e-9) { if (q < 0) return false; continue; } const r = q / p; if (p < 0) t0 = Math.max(t0, r); else t1 = Math.min(t1, r); if (t0 > t1) return false; } return true; }
export function prekazkyKresby(P, sirka = sirkaTextu) {
  const ramy = [], usecky = []; for (const p of [...P.filter(q => q.typ !== 'kota'), ...sCislami(P.filter(q => q.typ === 'kota'), sirka)]) { if (!['kota', 'kotaU', 'kotaR', 'popis', 'text', 'vyska'].includes(p.typ)) continue; if (p.typ === 'popis') { ramy.push(ramPopisu(p.body[0], p.body[1], p.t, p.vp, sirka)); usecky.push([p.body[0], p.body[1]]); continue; }
    const O = kresbaPrvku(p, sirka); for (const {p: q, t, u = 0, vp, zar} of O.texty) { const w = sirka(t, vp), x0 = zar === 'stred' ? -w / 2 : zar === 'vpravo' ? -w : 0, c = Math.cos(u), s = Math.sin(u), R = [[x0, -vp * 0.2], [x0 + w, -vp * 0.2], [x0 + w, vp], [x0, vp]].map(([x, y]) => [q[0] + x * c - y * s, q[1] + x * s + y * c]); ramy.push([Math.min(...R.map(r => r[0])), Math.min(...R.map(r => r[1])), Math.max(...R.map(r => r[0])), Math.max(...R.map(r => r[1]))]); }
    if (p.typ === 'kota') usecky.push(...O.useky); }
  return {ramy, usecky};
}
export const cezSeba = (r, {ramy, usecky}) => ramy.some(q => prekryv(r, q)) || usecky.some(u => usecka(u, r));
export function volneMiesto({a, K, t, vp, prekazky, medze = null, cena = null, sirka = sirkaTextu}) {
  const zle = q => { const r = rozsir(ramPopisu(a, q, t, vp, sirka), vp * ODSTUP); return medze && (r[0] < medze[0] || r[1] < medze[1] || r[2] > medze[2] || r[3] > medze[3]) || cezSeba(r, prekazky); }, cezText = q => prekazky.ramy.filter(o => usecka([a, q], o)).length;      // čiara cez cudzí text je horšia ako dlhšia čiara; vyhnúť sa jej nedá, keď šípka ukazuje pod text
  if (!cena && !zle(K) && !cezText(K)) return K; let naj = null; for (let i = 0; i <= DOSAH; i++) { const d = i * KROK * vp; if (naj && naj.c <= d) break; for (let s = 0; s < (i ? SMEROV : 1); s++) { const u = s / SMEROV * 2 * Math.PI, q = [K[0] + Math.cos(u) * d, K[1] + Math.sin(u) * d]; if (Math.hypot(q[0] - a[0], q[1] - a[1]) < vp || zle(q)) continue; const c = d + cezText(q) * CEZ_TEXT * vp + (cena ? cena(ramPopisu(a, q, t, vp, sirka), q) : 0); if (!naj || c < naj.c) naj = {c, q}; } }
  return naj ? naj.q : K;
}
