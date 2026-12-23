// Texty značky väzby v pôdoryse (V1, K2…): čo a kde sa napíše – jeden výpočet pre plochu aj výkresy. Miesto na čiare a stranu určuje znacky.js.
// Vlastník: tento súbor (čistý výpočet); zvonka znackyVazby(x, V, {vp, od, okraj}) → [{t, p, u, vp, zar}] (V = všetky prvky krovu; vp = veľkosť písma, od = odstup od dreva, okraj = voľné miesto po stranách, mm).
import {plus} from './rovina.js';
import {miestoZnacky, stranaZnacky} from './znacky.js';

// pri dreve, pozdĺž neho, čitateľné zdola alebo sprava; delený väzník má dve: a = spodná časť, b = čiapka
export function znackyVazby(x, V, {vp, od, okraj}) {
  let f = Math.atan2(x.u[1], x.u[0]); if (f > Math.PI / 2 + 1e-6 || f <= -Math.PI / 2 + 1e-6) f += f > 0 ? -Math.PI : Math.PI;
  const d = x.sirka / 2 + od, C = x.tvar.ciapka && x.tvar.ciapka.H, n = [-Math.sin(f), Math.cos(f)], k = x.p.typ === 'panel' ? -vp / 2 : stranaZnacky(x, V, n) > 0 ? d : -d - vp;
  const text = (t, s) => ({t, p: plus(plus(x.p.a, x.u, s), n, k), u: f, vp, zar: 'stred'}), v = t => vp * 0.33 * t.length + okraj, prve = C ? x.znacka + 'a' : x.znacka, s = miestoZnacky(x, V, v(prve)); if (!C) return [text(prve, s)];
  return [text(prve, s), text(x.znacka + 'b', miestoZnacky(x, V, v(prve), [Math.max(C[0][0], s + 2 * v(prve)), C[C.length - 1][0]]))];
}
