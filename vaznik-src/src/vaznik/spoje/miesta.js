// ================================================================== MIESTA SPOJOV – situácia každého miesta (jedna pravda pre 2D aj 3D)
// 12. 12. 2026 používateľ: „ak položíš nejaký spoj, musíš vedieť prečo to tam je a musí to mať fixnú polohu… symboly dávajú bodom význam;
// osádza sa v 2D a podľa 2D sa skladá 3D“. Miesto = kontakt z modelu (spoje.js contacts): ktorý prvok (tm), na čom (host), koniec / stred, bod a smer.
// Situácia (k) určuje, ktorý detail tam podľa pravidiel patrí. Predtým bola táto logika len vnútri 3D vrstvy (spui.js KIND) – teraz ju používa aj 2D.
import {SPP} from './spravidla.js';

/* R = model strechy (R.sol = kusy s osou u), C = zoznam miest (contacts(R) – pole sa môže meniť na mieste) */
export function situacie(R, C) {
  const VVP = new Map();
  // rovnaké / kolmé: uhol prvku a hostiteľa v pôdoryse
  const sub = c => { if (!c) return ''; if (c.kd === 'ul') return c.end ? 'kon' : 'str';
    if (c.kd === 'vv') { const p = c.key.split(':'), A = R.sol[+p[1]], H = R.sol[+p[3]]; if (!A || !H) return ''; const a = Math.acos(Math.min(1, Math.abs(A.u[0] * H.u[0] + A.u[1] * H.u[1]))) * 180 / Math.PI; return a > 70 ? 'kolmo' : 'sikmo'; } return ''; };
  // zrkadlová dvojica z druhej strany toho istého hostiteľa (rohové námetky N1.1 / N1.2 na nárožáku)
  const partner = c => { if (VVP.has(c.key)) return VVP.get(c.key); const hk = +c.key.split(':')[3], H = R.sol[hk], u = H && H.u ? [H.u[0], H.u[1]] : null;
    const side = q => u ? Math.sign(u[0] * q.X[1] - u[1] * q.X[0]) : 0, cosU = q => u ? Math.abs(u[0] * q.X[0] + u[1] * q.X[1]) / (Math.hypot(u[0], u[1]) || 1) : 0;
    let best = null; C.forEach(q => { if (q === c || q.kd !== 'vv' || +q.key.split(':')[3] !== hk) return; const dd = Math.hypot(q.at[0] - c.at[0], q.at[1] - c.at[1]); if (dd > SPP.vv.cornerDist) return;
      if (u && side(q) === side(c)) return; if (Math.abs(cosU(q) - cosU(c)) > SPP.vv.cornerCosTol) return; const sc = dd + 800 * Math.abs(cosU(q) - cosU(c)) + (q.tm === c.tm ? 0 : 150); if (!best || sc < best.sc) best = {sc, q}; });
    const r = best ? best.q : null; VVP.set(c.key, r); return r; };
  const kind = c => { if (c.kd === 'zw') return c.sub === 'v' ? 'zw|v' : 'zw|s';      /* zavetrovací väzník W (2. 12.) */
    if (c.kd === 'kv') return /^NK/i.test(c.tm || '') ? 'kv|nk' : 'kv';      /* nárožná krokva na valbovom nosníku: THT, nie krokvová spojka (1. 12.) */
    if (c.kd === 'ul') return c.pL != null && c.pL < SPP.ulk.shortMax ? 'ul|k' : c.he === 's' ? 'ul|s' : 'ul|' + (c.end ? 'e' : 'm');      /* krátka pomúrnica = 1 uholník (2. 12.) */
    if (c.kd === 'vv') {
      if (partner(c) && SPP.vv.cornerTm.test(c.tm || '')) return 'vv|r';      /* rohové = skutočná zrkadlová dvojica z druhej strany hostiteľa (1. 12.) */
      if (/^NK/i.test(c.tm || '') && /^NK/i.test(c.host || '')) return 'vv|nknk';      /* nárožné krokvy vo vrchole: 2× THT (1. 12.) */
      if (sub(c) === 'kolmo') return c.tm !== c.host && !/^(N|K)/i.test(c.host || '') && !/^(NK|K)\d/i.test(c.tm || '') ? 'vv|v' : 'vv|k';      /* námetok na prvý valbový nosník (1. 12.) */
      if (/^(PN|NK)/i.test(c.tm || '') && /^(N|K)\d/i.test(c.host || '')) return 'vv|o';      /* opačne nájdené miesto – spoj je už na námetku */
      if (/^PN/i.test(c.tm || '') && /^V\d/i.test(c.host || '')) { if (c.zT == null) { const hk = c.key.split(':')[3], dup = C.find(o => o !== c && o.kd === 'vv' && o.key.split(':')[3] === hk && /^PN/i.test(o.tm || '') && o.zT == null && Math.hypot(o.at[0] - c.at[0], o.at[1] - c.at[1], o.at[2] - c.at[2]) < 80); if (dup && C.indexOf(dup) < C.indexOf(c)) return 'vv|pnv2'; return 'vv|pnv'; } return 'vv|pn'; }      /* vrchol nárožáka: jeden spoj na bod (3. 12.) */
      if (/^NK/i.test(c.tm || '') && /^V\d/i.test(c.host || '')) return 'vv|nk';      /* nárožná krokva opretá o valbový väzník */
      if (/^K\d/i.test(c.tm || '') && /^NK/i.test(c.host || '')) return 'vv|knk';      /* krokva k nárožnej krokve: 2× THT (1. 12.) */
      return 'vv|s'; }
    return c.kd; };
  return {kind, partner, sub};
}
