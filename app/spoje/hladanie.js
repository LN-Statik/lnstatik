// Hľadanie v spočítaných spojoch na hlavnom vlákne (rýchle, bez čakania): čo je pod myšou, čo je rovnaké, čo treba ukázať v stĺpci. Miesta a kľúč rovnakosti dodá sluzba.js.
//   najdi(V, bod, {tol, kod?, pd?, pocet?}) → [miesto…] od najlepšieho (bod [x, y] v pôdoryse alebo [x, y, z] v priestore; ďalšie sú pre Tab) · rovnake(V, id, detail, aj?(miesto)) → [id miest], kde je pre taký detail voľno (aj = kam sa smie pridať, hoci tam už niečo je) · rovnakeSpoje(V, prvky, id) → [id spojov] s tým istým kódom na rovnakých miestach
//   uroven(miesto, detail) → 'd' | 'h' | 'hd' | '*' (čo na ňom obsadí) · naUrovni(V, miesto, detail) → [id spojov], ktoré tam už sú · prehlad(V) → {bez: [id miesta] (ešte tam nič nie je), nesedi: [id spoja], navrhy: Map(kód → [id miesta])}
// Vlastník: tento súbor (čisté výpočty); V = výsledok sluzba.prepocitaj.
const doObalu = (q, [a, b]) => Math.max(a - q, 0, q - b), NAD = 100, INAM = 150;      // mm: v priestore sa klikne na povrch dreva, nie na styk pod ním; o toľko ďalej je miesto, kam detail v ruke nepatrí
function vzdialenost(g, p) {
  const z = p.length > 2 ? Math.max(0, doObalu(p[2], g.o[2]) - NAD) : 0; if (!g.dl) return Math.hypot(doObalu(p[0], g.o[0]), doObalu(p[1], g.o[1]), z);
  const {P, u, S} = g.dl, e = [p[0] - P[0], p[1] - P[1]], s = e[0] * u[0] + e[1] * u[1], k = (g.c[0] - P[0]) * -u[1] + (g.c[1] - P[1]) * u[0]; return Math.hypot(doObalu(s, S), Math.max(0, Math.abs(e[1] * u[0] - e[0] * u[1] - k) - 70), z);      // spoj po dĺžke: pás okolo čiary dotyku
}
// najbližšie, pri podobnej vzdialenosti to, kam detail v ruke patrí, potom menšie (uloženie väzníka pred kotvením celej pomúrnice)
export function najdi(V, bod, {tol, kod = null, pd = null, pocet = 8}) {
  const L = []; for (const g of V.miesta) { if (g.tiche && !g.spoje.length || (pd && g.pd !== pd)) continue; const d = vzdialenost(g, bod); if (d <= tol) L.push([d + (kod && g.navrh.some(x => x.kod === kod) ? 0 : INAM), g.dl ? 1 : 0, Math.hypot(g.c[0] - bod[0], g.c[1] - bod[1]), g]); }
  return L.sort((a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2]).slice(0, pocet).map(x => x[3]);
}
const treba = (g, d) => g.chyba.includes('*') || (d.v === 'd' || d.v === 'h' ? g.chyba.includes(d.v) : g.chyba.length > 1);      // úroveň, ktorú detail obsadí, je voľná
export const uroven = (g, d) => g.vys !== 'hd' || g.tvar !== 'bod' ? '*' : d.v === 'd' || d.v === 'h' ? d.v : 'hd';
export function naUrovni(V, g, d) { const u = uroven(g, d); return g.spoje.filter(id => { const x = V.spoje[id] && V.spoje[id].ur; return !x || x === u || !['d', 'h'].includes(u) || !['d', 'h'].includes(x); }); }
export function rovnake(V, id, detail, aj = () => false) { const g = V.miesta.find(x => x.id === id); return g ? V.miesta.filter(x => x.id !== id && x.kl === g.kl && !x.netreba && (treba(x, detail) || aj(x))).map(x => x.id) : []; }
export function rovnakeSpoje(V, prvky, id) { const sp = prvky.find(p => p.id === id), a = V.spoje[id]; return sp && a && a.kl ? prvky.filter(p => p.typ === 'spoj' && p.id !== id && p.kod === sp.kod && V.spoje[p.id] && V.spoje[p.id].kl === a.kl).map(p => p.id) : []; }
export function prehlad(V) {
  const navrhy = new Map(), bez = []; for (const g of V.miesta) { for (const x of g.navrh) (navrhy.get(x.kod) || navrhy.set(x.kod, []).get(x.kod)).push(g.id); if (!g.tiche && !g.netreba && !g.spoje.length) bez.push(g.id); }
  return {bez, nesedi: Object.keys(V.spoje).filter(id => V.spoje[id].preco), navrhy};
}
