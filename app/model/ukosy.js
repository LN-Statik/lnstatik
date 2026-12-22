// Úkosy (22. 12. používateľ: „niektoré úkosy sa dokázali navrhnúť samy… hlavne pri námetkoch, nárožákoch“): zvislý šikmý rez konca dreva v pôdoryse, aby presne dosadlo na bok iného prvku alebo skončilo v rohu strechy.
//   rez = polrovina v pôdoryse {n: [nx, ny], d}: drevo ostáva, kde n · p ≤ d. Drevo (doska z dreva.js) nesie svoje rezy v poli rezy.
// Vlastník: tento súbor (čistá geometria); zvonka smerUhla(°), uholSmeru([x, y]) → 0…180°, rovinaRezu(bod, smer, dnu) → rez, orezRezmi(B, rezy), vDreve(rez, P, u, n) → [α, β, γ] (α·s + β·k ≤ γ), dlzkaUkosu(t, u, smer) → o koľko siaha dlhší bok za os, koncePodlaObrysu(P, u, t, od, po, obrys) → {rezy: [začiatok[], koniec[]], od, po}.
import {odcitaj, jednotkovy, kolmy, skalar, vektorovy, plus, orez} from './rovina.js';

const NEPATRNY = 1, OKOLIE = 150;      // mm: menší rozdiel dĺžky bokov sa nezrezáva; ako ďaleko od konca sa hľadá hrana odkvapu
export const smerUhla = f => [Math.cos(f * Math.PI / 180), Math.sin(f * Math.PI / 180)];
export const uholSmeru = v => { const f = Math.atan2(v[1], v[0]) * 180 / Math.PI; return Math.round(((f % 180) + 180) % 180 * 1000) / 1000; };
export function rovinaRezu(bod, smer, dnu) { let n = kolmy(jednotkovy(smer)); if (skalar(odcitaj(dnu, bod), n) > 0) n = [-n[0], -n[1]]; return {n, d: skalar(bod, n)}; }
export const orezRezmi = (B, rezy) => (rezy || []).reduce((Q, r) => Q.length < 3 ? Q : orez(Q, r.n[0], r.n[1], -r.d), B);
export const vDreve = (r, P, u, n) => [skalar(r.n, u), skalar(r.n, n), r.d - skalar(r.n, P)];
export function dlzkaUkosu(t, u, smer) { const v = jednotkovy(smer), sin = Math.abs(vektorovy(u, v)); return sin < 0.05 ? 0 : t / 2 * Math.abs(skalar(u, v)) / sin; }

// koniec na odkvape: hrany obrysu strechy, ktoré drevo hrubé t pri svojom konci pretína šikmo (roh strechy = dve hrany); od / po sa predĺži po dlhší bok
export function koncePodlaObrysu(P, u, t, od, po, obrys) {
  const n = kolmy(u), stred = plus(P, u, (od + po) / 2), out = {rezy: [[], []], od, po};
  obrys.forEach((A, i) => { const B = obrys[(i + 1) % obrys.length], Q = [A, B].map(q => { const e = odcitaj(q, P); return [skalar(e, u), skalar(e, n)]; }), [[s0, k0], [s1, k1]] = Q; if (Math.abs(k1 - k0) < 1e-6) return;
    const a = Math.max(-t / 2, Math.min(k0, k1)), b = Math.min(t / 2, Math.max(k0, k1)); if (b - a < 1) return;      // hrana neprechádza cez drevo
    const s = k => s0 + (s1 - s0) * (k - k0) / (k1 - k0), S = [s(a), s(b)], c = Math.abs(S[0] - od) < Math.abs(S[0] - po) ? 0 : 1, kon = c ? po : od; if (Math.abs(S[1] - S[0]) < NEPATRNY || S.some(x => Math.abs(x - kon) > OKOLIE)) return;
    out.rezy[c].push(rovinaRezu(A, odcitaj(B, A), stred)); if (c) out.po = Math.max(out.po, ...S); else out.od = Math.min(out.od, ...S); });
  return out;
}
