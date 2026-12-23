// Stuženie drevenej steny vo vlastnej rovine: čo ju drží (doska OSB alebo preglejka, diagonály) a kam diagonály dať, keď dosku nemá. Rozhodnutia a zdroje: DREVODOM.md.
// Vlastník: tento súbor (KNOW-HOW, časom na server); zvonka navrhDiagonal(x, {dr, v, t}) → [kus steny…] (kusySteny.js), coDrzi(x, plochy) → {dosky: [strana…], diagonaly: počet, drzi, text} (plochy = plochyDosiek tejto steny), priecnikyPodStyk(x, plochy) → [kus steny…], stuzenie(x) → {useky: [[od, do, ráta sa]], dlzka}.
import {useky} from './otvory.js';
import {obalKusu, medziPrahmi, polia, predvolene, MEDZNY_UHOL, DOBRY_UHOL} from './kusySteny.js';
import {sponkyPlochy} from './dosky.js';

const E = 0.3, TESNE = 40, NAJDALEJ = 7600, STRED = (DOBRY_UHOL[0] + DOBRY_UHOL[1]) / 2;      // mm; stojky tesne vedľa seba sú jeden blok; medzi stredmi susedných diagonál najviac 7,6 m; ° sklon, ku ktorému sa návrh blíži

// úseky steny medzi otvormi: do stuženia sa ráta len ten, ktorý má aspoň štvrtinu výšky steny (STN EN 1995-1-1, 9.2.4.2)
export function stuzenie(x) { const [L0, L1] = x.tvar.S, U = useky(x.p, L0, L1).map(([a, b]) => [a, b, b - a >= x.p.v / 4 - 0.5]); return {useky: U, dlzka: U.reduce((s, q) => s + (q[2] ? q[1] - q[0] : 0), 0)}; }

// čo stenu drží proti zošikmeniu: doska OSB / preglejka na niektorej strane (plochy z dosky.js), inak diagonály – samotné vzpery a dosky treba oboma smermi
export function coDrzi(x, plochy) {
  const D = (x.p.k || []).filter(q => q.d === 'di'), z = v => v === 'd' ? -1e9 : v === 'h' ? 1e9 : v, smer = ({a, b}) => (z(b[1]) - z(a[1])) * (b[0] - a[0]) > 0 ? 1 : -1, strany = [...new Set(plochy.map(p => p.strana))];
  return {dosky: strany, diagonaly: D.length, text: strany.length ? 'doska ' + strany.map(k => k === 'von' ? 'zvonka' : 'zvnútra').join(' aj ') : !D.length ? 'nič' : D.length + ' diagonál' + (D.length === 1 ? 'a' : D.length < 5 ? 'y' : '') + (new Set(D.map(smer)).size < 2 ? ' len jedným smerom' : ''), drzi: strany.length > 0 || new Set(D.map(smer)).size > 1};
}
// priečniky pod vodorovné styky dosiek, za ktorými nie je drevo (vysoká stena, dosky naležato): v každom poli jeden → [kus steny…]
export function priecnikyPodStyk(x, plochy) {
  const V = new Set(plochy.flatMap(p => sponkyPlochy(p).flatMap(s => s.bez)).filter(([A, B]) => Math.abs(A[1] - B[1]) < 1 && Math.abs(A[0] - B[0]) > 100).map(([A]) => Math.round(A[1]))), vysky = [...V].sort((a, b) => a - b).reduce((L, z) => { const p = L[L.length - 1]; if (p && z - p[p.length - 1] < x.typ.b) p.push(z); else L.push([z]); return L; }, []).map(L => Math.round((L[0] + L[L.length - 1]) / 2));
  const o = predvolene('pr', null, x.typ); return vysky.flatMap(z => polia(x, z, o.v).map(([a, b]) => ({d: 'pr', s: Math.round((a + b) / 2), z})));
}

// kde diagonály dať: pri oboch koncoch steny proti sebe (vo vrchu pri rohu, dole ďalej od neho), v dlhej stene aj medzi nimi, vždy v úseku bez otvoru a na stojkách; páska do kríža
export function navrhDiagonal(x, {dr = 'doska', v = null, t = null} = {}) {
  const {tvar: T, p: w} = x, [L0, L1] = T.S, [zd, zh] = medziPrahmi(x.dreva, T, (L0 + L1) / 2), H = zh - zd, S = x.dreva.filter(d => d.meno === 'stojka' && !d.vlastny).map(d => obalKusu(d.B)).filter(q => q.z1 - q.z0 > H * 0.9).sort((a, b) => a.s0 - b.s0).reduce((L, q) => { const p = L[L.length - 1]; if (p && q.s0 - p.s1 < TESNE) p.s1 = Math.max(p.s1, q.s1); else L.push({...q}); return L; }, []), ciel = H / Math.tan(STRED * Math.PI / 180), out = [], uhol = d => Math.atan2(H, d) * 180 / Math.PI, U = useky(w, L0, L1);
  const pridaj = (hore, dole) => { const o = {d: 'di', dr, ...(v ? {v} : {}), ...(t ? {t} : {})}; out.push({...o, a: [Math.round(dole), 'd'], b: [Math.round(hore), 'h']}); if (dr === 'paska') out.push({...o, a: [Math.round(hore), 'd'], b: [Math.round(dole), 'h']}); };
  // v úseku od začiatku (zn = 1) alebo od konca (−1): z rohu hore k stojke, pri ktorej je sklon najbližšie k stredu dobrého rozsahu
  const vUseku = ([a, b], zn) => { const V = S.filter(q => q.s0 >= a - E && q.s1 <= b + E); if (V.length < 2) return null; const od = zn > 0 ? V[0].s1 : V[V.length - 1].s0, K = V.map(q => zn > 0 ? q.s0 : q.s1).filter(s => zn * (s - od) > E && uhol(Math.abs(s - od)) >= MEDZNY_UHOL[0] && uhol(Math.abs(s - od)) <= MEDZNY_UHOL[1]).sort((p, q) => Math.abs(Math.abs(p - od) - ciel) - Math.abs(Math.abs(q - od) - ciel)); return K.length ? [od, K[0]] : null; };
  const vlavo = U.map(u => vUseku(u, 1)).find(Boolean), vpravo = [...U].reverse().map(u => vUseku(u, -1)).find(Boolean); if (vlavo) pridaj(...vlavo); if (vpravo && !(vlavo && dr !== 'paska' && Math.max(...vlavo) > Math.min(...vpravo) + E && dr === 'vzpera') && !(vlavo && dr === 'paska' && Math.abs(vlavo[0] - vpravo[1]) < 1)) pridaj(...vpravo);
  if (vlavo && vpravo) { const stred = q => (q[0] + q[1]) / 2, a = stred(vlavo), b = stred(vpravo), n = Math.ceil((b - a) / NAJDALEJ) - 1; for (let i = 1; i <= n; i++) { const s = a + (b - a) * i / (n + 1), K = U.flatMap(u => [vUseku([Math.max(u[0], s - ciel), u[1]], 1)]).filter(Boolean).sort((p, q) => Math.abs(stred(p) - s) - Math.abs(stred(q) - s))[0]; if (K) pridaj(...(i % 2 ? K : [K[1], K[0]])); } }
  return out;
}
