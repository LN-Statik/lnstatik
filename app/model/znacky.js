// Miesto značky väzby v pôdoryse (22. 12. používateľ: „nech to nie je nad stenou, či proste na takom mieste, kde sa môže zhoršiť čitateľnosť názvu“): na čiare väzby čo najbližšie k jej začiatku, mimo stien, lomov strechy, krížení s inými prvkami a miest, kde väzba nemá drevo.
// Vlastník: tento súbor (čistý výpočet); zvonka miestoZnacky(x, V, h, cast?, obsadene?) → s na čiare x (V = všetky prvky krovu, h = polovica dĺžky značky v mm, cast = len úsek [od, do], obsadene = [[s, polovica]…] – kde pri čiare už niečo je napísané), stranaZnacky(x, V, n) → 1 | −1.
import {odcitaj, vektorovy} from './rovina.js';
import {predpona} from './druhy.js';

const SIKME = new Set(['PN', 'NK']);      // pri stene ich obchádzajú značky námetkov – najdlhšie voľné miesto

// strana, na ktorej pri väzníku neleží zavetrovací panel (1 = vľavo od čítaného textu, −1 = vpravo); n = kolmica textu
export function stranaZnacky(x, V, n) { return V.some(y => { if (y.p.typ !== 'panel' || y.p.pd !== x.p.pd || Math.abs(vektorovy(x.u, y.u)) > 0.05) return false; const d = (y.p.a[0] - x.p.a[0]) * n[0] + (y.p.a[1] - x.p.a[1]) * n[1]; return d > 0 && d < y.p.w / 2 + 300; }) ? -1 : 1; }

export function miestoZnacky(x, V, h, cast = null, obsadene = []) {
  const [a, b] = cast || x.tvar.S, zle = [], pridaj = (s, r) => zle.push([s - r - h, s + r + h]);
  for (const [s, r] of obsadene) pridaj(s, r); for (const o of x.tvar.opory || []) pridaj((o.w0 + o.w1) / 2, Math.max(o.w1 - o.w0, o.s1 - o.s0) / 2);
  for (const q of (x.tvar.R || []).slice(1, -1)) pridaj(q[0], 40);
  for (const [od, po] of x.tvar.medzery || []) pridaj((od + po) / 2, (po - od) / 2);      // značka patrí ku krokve, nie do prázdneho miesta medzi nimi
  for (const y of V) { if (y === x || !y.tvar || !y.p.a || y.p.pd !== x.p.pd) continue; const d = vektorovy(x.u, y.u);      // strop a otvor v ňom čiaru nemajú
    if (Math.abs(d) < 0.05) continue;      // rovnobežné ležia vedľa
    const e = odcitaj(y.p.a, x.p.a), s = vektorovy(e, y.u) / d, t = vektorovy(e, x.u) / d, r = (y.sirka / 2 + 60) / Math.abs(d); if (t > y.tvar.S[0] - 100 && t < y.tvar.S[1] + 100) pridaj(s, r); }
  zle.sort((p, q) => p[0] - q[0]); const volne = []; let od = a + h; for (const [p, q] of zle) { if (p > od) volne.push([od, Math.min(p, b - h)]); od = Math.max(od, q); } if (od < b - h) volne.push([od, b - h]);
  if (cast) { const L = volne.filter(q => q[1] > q[0]); return L.length ? L[0][0] : (a + b) / 2; }
  const stena = (x.tvar.opory || []).map(o => o.w1).sort((p, q) => p - q)[0], dnu = volne.filter(q => q[1] > q[0] && (stena == null || q[1] > stena)); if (dnu.length) { if (!SIKME.has(predpona(x.p.tid))) return dnu[0][0]; const q = dnu.reduce((p, r) => r[1] - r[0] > p[1] - p[0] ? r : p); return (q[0] + q[1]) / 2; }
  const vsetky = volne.filter(q => q[1] > q[0]); return vsetky.length ? vsetky.sort((p, q) => (q[1] - q[0]) - (p[1] - p[0]))[0][0] : (a + b) / 2;
}
