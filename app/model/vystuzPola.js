// Výstuž poľa drevenej steny jedným klikom (23. 12. používateľ k obrázku stužujúcich prvkov hrazdenej steny: „všetko, čo len vieš odčítať, nauč sa a aplikuj do appky“): vzpery medzi dvoma stĺpikmi a medzi prahmi, rozperami alebo parapetom.
//   Tvary: Kolb, Dřevostavby (Grada 2008), obr. 2.45, 2.48, 2.49, 2.175 a 2.178. Vzpera drží len tlak, preto patria v stene vždy proti sebe (s. 54 – 57); kedy stenu držia, povie stuzenieSteny.js.
//   Pole: hrazdená stena má stĺpiky 800 – 1 200 mm od seba (s. 56) a diagonála drží najlepšie do 65° (MEDZNY_UHOL). Pri hustejšom rastri sa preto vezme toľko medzier vedľa seba, aby pole malo aspoň 800 mm a vzpera nebola strmšia; stĺpiky vnútri poľa sa okolo vzpery prerušia. Pole neprejde cez okno ani tam, kde má hore alebo dole iné drevo. Pásiky sú pod 45° s ramenom najviac do polovice šírky a tretiny výšky poľa – len geometria, konce sa dajú potiahnuť.
// Vlastník: tento súbor (KNOW-HOW, časom na server); zvonka VZORY [[kľúč, názov, čiary v jednotkovom štvorci]…], poleSteny(x, [s, z], medzier (0 = samo), najmenej(výška) → mm) → {s0, s1, z0, z1, n} | {chyba},
//   navrhVystuz(x, {vzor, poli, v, t}, [s, z]) → {pole, kusy: [kus steny (kusySteny.js)…], stare: [id vzpier, ktoré v poli už sú], rovnaka (je tam už to isté)} | {chyba}.
import {obalKusu, MEDZNY_UHOL} from './kusySteny.js';

const E = 1, SIRKA_POLA = 800, TRETINA = 1 / 3, ROVNAKO = 5, STRMA = Math.tan((MEDZNY_UHOL[1] + 0.5) * Math.PI / 180);      // mm
export const VZORY = [
  ['vzpera', 'Vzpera', [[0, 0, 1, 1]]], ['dvojica', 'Dvojica proti sebe', [[0, 0, 0.5, 1], [1, 0, 0.5, 1]]], ['kriz', 'Ondrejský kríž', [[0, 0, 1, 1], [1, 0, 0, 1]]], ['pasiky', 'Pásiky v rohoch', [[0, 0.7, 0.3, 1], [1, 0.7, 0.7, 1]]],
  ['stvorec', 'Kosoštvorec', [[0, 0.5, 0.5, 1], [0.5, 1, 1, 0.5], [1, 0.5, 0.5, 0], [0.5, 0, 0, 0.5]]], ['krizStvorec', 'Kosoštvorec a kríž', [[0, 0, 1, 1], [1, 0, 0, 1], [0, 0.5, 0.5, 1], [0.5, 1, 1, 0.5], [1, 0.5, 0.5, 0], [0.5, 0, 0, 0.5]]],
  ['mreza', 'Mreža', [[0, TRETINA, 2 * TRETINA, 1], [TRETINA, 0, 1, 2 * TRETINA], [0, 2 * TRETINA, 2 * TRETINA, 0], [TRETINA, 1, 1, TRETINA]]]];
const LEZATE = new Set(['priecnik', 'parapet', 'preklad', 'nadpriecka', 'prah', 'vrch']);

// kusy s tým istým kľúčom (stĺpik prerušený vzperou) sú jeden stĺpik
function stlpiky(x) { const G = new Map(); for (const d of x.dreva) if (d.meno === 'stojka') { const q = obalKusu(d.B), g = G.get(d.kluc); G.set(d.kluc, g ? {s0: Math.min(g.s0, q.s0), s1: Math.max(g.s1, q.s1), z0: Math.min(g.z0, q.z0), z1: Math.max(g.z1, q.z1)} : q); } return [...G.values()]; }
export function poleSteny(x, [s, z], medzier = 0, najmenej = () => SIRKA_POLA) {
  const t = x.tvar, [L0, L1] = t.S, zz = Math.max(t.zp + E, Math.min(t.zv - E, z)); if (s < L0 - 200 || s > L1 + 200) return {chyba: 'Ukáž na stenu.'}; const O = (x.p.otvory || []).map(o => ({s0: o.s, s1: o.s + o.w, z0: t.z0 + o.p, z1: t.z0 + o.p + o.h})); if (O.some(o => s > o.s0 && s < o.s1 && z > o.z0 && z < o.z1)) return {chyba: 'V okne ani dverách výstuž nemôže byť.'};
  // zvislé hranice vo výške kurzora; stĺpiky tesne vedľa seba sú jeden blok
  const Z = stlpiky(x).filter(q => q.z0 < zz && q.z1 > zz).sort((a, b) => a.s0 - b.s0), M = Z.slice(1).map((q, i) => ({s0: Math.max(...Z.slice(0, i + 1).map(r => r.s1)), s1: q.s0})).filter(q => q.s1 - q.s0 > 40); if (!M.length) return {chyba: 'Tu nie je pole medzi stĺpikmi.'};
  const i0 = M.reduce((n, q, i) => { const d = r => Math.max(r.s0 - s, s - r.s1, 0); return d(q) < d(M[n]) ? i : n; }, 0), vRozpati = (a, b) => D => D.s0 < b - E && D.s1 > a + E;
  // hore a dole: prah, rozpera, parapet alebo preklad, ktorý v poli je
  const lezi = [...x.dreva.filter(d => LEZATE.has(d.meno)).map(d => obalKusu(d.B)), ...O], medze = i => { const L = lezi.filter(vRozpati(M[i].s0, M[i].s1)); return [Math.max(t.zp, ...L.filter(q => q.z1 <= zz + E).map(q => q.z1)), Math.min(t.zv, ...L.filter(q => q.z0 >= zz - E).map(q => q.z0))]; }, [z0, z1] = medze(i0), sirka = najmenej(z1 - z0);
  const volna = i => i >= 0 && i < M.length && medze(i).every((q, j) => Math.abs(q - [z0, z1][j]) < ROVNAKO) && !O.some(o => o.z0 < z1 - E && o.z1 > z0 + E && vRozpati(M[i].s0, M[i].s1)(o));
  let a = i0, b = i0; const dost = () => medzier ? b - a + 1 >= medzier : M[b].s1 - M[a].s0 >= sirka - E; while (!dost()) { const vpravo = Math.abs(M[b].s1 - s) <= Math.abs(s - M[a].s0), [p, d] = vpravo ? [b + 1, a - 1] : [a - 1, b + 1], k = volna(p) ? p : volna(d) ? d : null; if (k == null) break; if (k > b) b = k; else a = k; }
  return {s0: M[a].s0, s1: M[b].s1, z0, z1, n: b - a + 1};
}

export function navrhVystuz(x, {vzor = 'vzpera', poli = 0, v = null, t = null} = {}, P) {
  const F = poleSteny(x, P, poli, h => vzor === 'pasiky' ? SIRKA_POLA : Math.max(SIRKA_POLA, h / STRMA) * (vzor === 'dvojica' ? 2 : 1)); if (F.chyba) return F; const T = x.tvar, w = F.s1 - F.s0, h = F.z1 - F.z0, vyska = z => Math.abs(z - T.zp) < E ? 'd' : Math.abs(z - T.zv) < E ? 'h' : Math.round((z - T.z0) * 10) / 10, bod = (a, b) => [Math.round((F.s0 + a * w) * 10) / 10, vyska(F.z0 + b * h)];      // desatina mm: rovnaké vzpery oboch polovíc poľa ostanú rovnaké aj pri nepárnej šírke
  let U = VZORY.find(q => q[0] === vzor)[2]; if (vzor === 'pasiky') { const r = Math.min(w / 2, h / 3), a = r / w, b = 1 - r / h; U = [[0, b, a, 1], [1, b, 1 - a, 1]]; } else if (vzor === 'vzpera' && P[0] < (F.s0 + F.s1) / 2) U = [[1, 0, 0, 1]];      // vrch vzpery je na strane kurzora
  const kusy = U.map(([a, b, c, d]) => ({d: 'di', dr: 'vzpera', ...(v ? {v} : {}), ...(t ? {t} : {}), a: bod(a, b), b: bod(c, d)}));
  const vys = z => z === 'd' ? T.zp : z === 'h' ? T.zv : T.z0 + z, dnu = ([s, z]) => s >= F.s0 - 3 && s <= F.s1 + 3 && vys(z) >= F.z0 - 3 && vys(z) <= F.z1 + 3, kluc = k => [k.a, k.b].map(q => q[0] + ':' + q[1]).sort().join('|'), stare = (x.p.k || []).filter(k => k.d === 'di' && k.dr === 'vzpera' && dnu(k.a) && dnu(k.b));
  const u = Math.atan2(h, w) * 180 / Math.PI, info = vzor === 'vzpera' || vzor === 'kriz' ? u < MEDZNY_UHOL[0] || u > MEDZNY_UHOL[1] ? 'sklon ' + Math.round(u) + '°, najlepšie drží pri 45 až 60°' : null : null;
  return {pole: F, kusy, stare: stare.map(k => k.id), rovnaka: stare.length === kusy.length && stare.map(kluc).sort().join() === kusy.map(kluc).sort().join(), info};
}
