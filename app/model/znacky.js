// Miesto značky väzby v pôdoryse (22. 12. používateľ: „nech to nie je nad stenou, či proste na takom mieste, kde sa môže zhoršiť čitateľnosť názvu“): na čiare väzby čo najbližšie k jej začiatku, mimo stien, lomov strechy a krížení s inými prvkami.
// Vlastník: tento súbor (čistý výpočet); zvonka znackyVazby(x, V, {vp, od, okraj}) → [{t, p, u, vp, zar}] texty (plocha aj výkresy), miestoZnacky(x, V, h) → s na čiare x (V = všetky prvky krovu, h = polovica dĺžky značky v mm, cast = len úsek [od, do]), stranaZnacky(x, V, n) → 1 | −1.
import {odcitaj, plus, vektorovy} from './rovina.js';
import {predpona} from './druhy.js';

const SIKME = new Set(['PN', 'NK']);      // pri stene ich obchádzajú značky námetkov – najdlhšie voľné miesto

// strana, na ktorej pri väzníku neleží zavetrovací panel (1 = vľavo od čítaného textu, −1 = vpravo); n = kolmica textu
export function stranaZnacky(x, V, n) { return V.some(y => { if (y.p.typ !== 'panel' || y.p.pd !== x.p.pd || Math.abs(vektorovy(x.u, y.u)) > 0.05) return false; const d = (y.p.a[0] - x.p.a[0]) * n[0] + (y.p.a[1] - x.p.a[1]) * n[1]; return d > 0 && d < y.p.w / 2 + 300; }) ? -1 : 1; }

export function miestoZnacky(x, V, h, cast = null) {
  const [a, b] = cast || x.tvar.S, zle = [], pridaj = (s, r) => zle.push([s - r - h, s + r + h]);
  for (const o of x.tvar.opory || []) pridaj((o.w0 + o.w1) / 2, Math.max(o.w1 - o.w0, o.s1 - o.s0) / 2);
  for (const q of (x.tvar.R || []).slice(1, -1)) pridaj(q[0], 40);
  for (const y of V) { if (y === x || !y.tvar || y.p.pd !== x.p.pd) continue; const d = vektorovy(x.u, y.u); if (Math.abs(d) < 0.05) continue;      // rovnobežné ležia vedľa
    const e = odcitaj(y.p.a, x.p.a), s = vektorovy(e, y.u) / d, t = vektorovy(e, x.u) / d, r = (y.sirka / 2 + 60) / Math.abs(d); if (t > y.tvar.S[0] - 100 && t < y.tvar.S[1] + 100) pridaj(s, r); }
  zle.sort((p, q) => p[0] - q[0]); const volne = []; let od = a + h; for (const [p, q] of zle) { if (p > od) volne.push([od, Math.min(p, b - h)]); od = Math.max(od, q); } if (od < b - h) volne.push([od, b - h]);
  if (cast) { const L = volne.filter(q => q[1] > q[0]); return L.length ? L[0][0] : (a + b) / 2; }
  const stena = (x.tvar.opory || []).map(o => o.w1).sort((p, q) => p - q)[0], dnu = volne.filter(q => q[1] > q[0] && (stena == null || q[1] > stena)); if (dnu.length) { if (!SIKME.has(predpona(x.p.tid))) return dnu[0][0]; const q = dnu.reduce((p, r) => r[1] - r[0] > p[1] - p[0] ? r : p); return (q[0] + q[1]) / 2; }
  const vsetky = volne.filter(q => q[1] > q[0]); return vsetky.length ? vsetky.sort((p, q) => (q[1] - q[0]) - (p[1] - p[0]))[0][0] : (a + b) / 2;
}

// texty značky: pri dreve, pozdĺž neho, čitateľné zdola alebo sprava; delený väzník má dve: a = spodná časť, b = čiapka. vp = veľkosť písma, od = odstup od dreva, okraj = voľné miesto po stranách (mm)
export function znackyVazby(x, V, {vp, od, okraj}) {
  let f = Math.atan2(x.u[1], x.u[0]); if (f > Math.PI / 2 + 1e-6 || f <= -Math.PI / 2 + 1e-6) f += f > 0 ? -Math.PI : Math.PI;
  const d = x.sirka / 2 + od, C = x.tvar.ciapka && x.tvar.ciapka.H, n = [-Math.sin(f), Math.cos(f)], k = x.p.typ === 'panel' ? -vp / 2 : stranaZnacky(x, V, n) > 0 ? d : -d - vp;
  const text = (t, s) => ({t, p: plus(plus(x.p.a, x.u, s), n, k), u: f, vp, zar: 'stred'}), v = t => vp * 0.33 * t.length + okraj, prve = C ? x.znacka + 'a' : x.znacka, s = miestoZnacky(x, V, v(prve)); if (!C) return [text(prve, s)];
  return [text(prve, s), text(x.znacka + 'b', miestoZnacky(x, V, v(prve), [Math.max(C[0][0], s + 2 * v(prve)), C[C.length - 1][0]]))];
}
