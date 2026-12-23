// Ručné úpravy rámu drevenej steny: pridať, posunúť, rozšíriť alebo zrušiť stojku a vrátiť ju podľa pravidiel. Ukladá sa len odchýlka od pravidiel, preto úprava prežije zmenu dĺžky steny aj posun otvorov.
//   stena.bez [kľúč] = zrušené kusy (ram.js), stena.st [{id, s, b, p?, z?}] = vlastné stojky: s bližší okraj od bodu a, b šírka, p ('d' | 'h') len kus pod parapetom / nad prekladom, z kľúč kusu, ktorý nahradila. Priečniky, diagonály a voľné kusy (stena.k) má kusySteny.js.
// Vlastník: tento súbor (mení stenu na mieste – vnútri stav.zmen alebo na kópii); zvonka jeUpravena(w), daSaPosunut(d), rozsahKusu(d) → [s0, s1], pridajStojku(w, s, b, p?) → kľúč, posunStojku(w, d, s) → kľúč, sirkaStojky(w, d, b) → kľúč, zmazKus(w, d), vratKus(w, d), vratVsetko(w),
//   poleOtvoru(x, s, z) → {o, p: 'd' | 'h' | null} | null (v poli ktorého otvoru bod leží), miestoStojky(x, s, b, dosah, bez?) → {s, popis} (chytí sa na raster, tesne k susedovi alebo do stredu poľa).
import {ramOtvoru} from './ramOtvoru.js';
import {zmazVlastny} from './kusySteny.js';

export const jeUpravena = w => !!((w.st && w.st.length) || (w.bez && w.bez.length) || (w.k && w.k.length));
const VEDLA = 300;      // mm: klik na preklad alebo parapet patrí krátkym stojkám pri ňom
export const daSaPosunut = d => d.meno === 'stojka' && !d.vlastny && !d.lezi && !/^o\d+:d?[lp]\d*$/.test(d.kluc);      // krátke stojky pri otvore ho držia, stojka naležato patrí k rohu alebo styku
export const rozsahKusu = d => { const S = d.B.map(q => q[0]); return [Math.min(...S), Math.max(...S)]; };
const cislo = w => 1 + (w.st || []).reduce((n, x) => Math.max(n, +x.id.slice(1) || 0), 0), pole = d => (/^r\d+([dh])$/.exec(d.kluc) || [])[1], bez = (w, k) => { if (!(w.bez || []).includes(k)) w.bez = (w.bez || []).concat([k]); };
const uprac = w => { if (w.st && !w.st.length) delete w.st; if (w.bez && !w.bez.length) delete w.bez; };

export function pridajStojku(w, s, b, p = null, z = null) { const x = {id: 'x' + cislo(w), s: Math.round(s), b, ...(p ? {p} : {}), ...(z ? {z} : {})}; w.st = (w.st || []).concat([x]); return x.id; }
// kus podľa pravidiel sa zruší a nahradí ho vlastná stojka; vlastná sa len zmení
function vlastna(w, d, fn) { const [s0, s1] = rozsahKusu(d); let x = d.rucna && (w.st || []).find(q => q.id === d.rucna); if (!x) { bez(w, d.kluc); const id = pridajStojku(w, s0, s1 - s0, pole(d), d.kluc); x = w.st.find(q => q.id === id); } fn(x); x.s = Math.round(x.s); return x.id; }
export const posunStojku = (w, d, s) => vlastna(w, d, x => { x.s = s; });
// šírka: koncová stojka ostane pri konci steny, ostatné okolo svojej osi
export const sirkaStojky = (w, d, b) => vlastna(w, d, x => { const z = x.z || d.kluc; x.s += z === 'ka' ? 0 : z === 'kb' ? x.b - b : (x.b - b) / 2; x.b = b; });
export function zmazKus(w, d) { if (d.vlastny) return zmazVlastny(w, d.vlastny); if (d.rucna) w.st = (w.st || []).filter(q => q.id !== d.rucna); else bez(w, d.kluc); uprac(w); }
export function vratKus(w, d) { const x = d.rucna && (w.st || []).find(q => q.id === d.rucna); if (!x) return; w.st = w.st.filter(q => q !== x); if (x.z) w.bez = (w.bez || []).filter(k => k !== x.z); uprac(w); }
export function vratVsetko(w) { delete w.st; delete w.bez; delete w.k; }

// pole otvoru = medzi priebežnými stojkami; p: pod parapetom, nad prekladom alebo v samotnom otvore (null), z0 – z1 = kde krátka stojka stojí
export function poleOtvoru(x, s, z) {
  const o = (x.p.otvory || []).find(q => { const k = ramOtvoru(x.typ, q).n * x.typ.b; return s > q.s - k && s < q.s + q.w + k; }); if (!o) return null;
  const q = x.polia.find(q => q.o === o.id && s > q.s0 && s < q.s1 && z > q.z0 - VEDLA && z < q.z1 + VEDLA); return {o, p: q ? q.co : null, ...(q ? {z0: q.z0, z1: q.z1} : {})};
}
export function miestoStojky(x, s, b, dosah, bezKusu = null) {
  const {typ} = x, K = x.dreva.filter(d => d.meno === 'stojka' && d.kluc !== bezKusu).map(rozsahKusu).sort((p, q) => p[0] - q[0]), [L0, L1] = x.tvar.S, stred = s + b / 2, l = Math.max(L0, ...K.filter(q => q[1] <= stred).map(q => q[1])), p = Math.min(L1, ...K.filter(q => q[0] >= stred).map(q => q[0]));
  const os = x.raster.reduce((a, r) => Math.abs(r - stred) < Math.abs(a - stred) ? r : a, Infinity), C = [[os - b / 2, 'raster ' + typ.roz], [l, 'tesne vedľa'], [p - b, 'tesne vedľa'], [(l + p - b) / 2, 'v strede poľa']].filter(q => Number.isFinite(q[0]) && Math.abs(q[0] - s) <= dosah).sort((a, c) => Math.abs(a[0] - s) - Math.abs(c[0] - s));
  return C.length ? {s: Math.round(C[0][0]), popis: C[0][1]} : {s: Math.round(Math.max(L0, Math.min(L1 - b, s))), popis: null};
}
