// Prichytenie na liste – rovnaké pri kreslení aj pri ťahaní úchopu: v pohľade na body toho, čo na ňom vidno (rohy, stredy, priesečníky, hrany), na papieri na rám listu, okraje pohľadov, tabuliek a pečiatky; vždy aj na kresbu v tej istej rovine.
//   R = pohľad alebo PAPIER (kresbaListu.js). Voľný bod sa zaokrúhli: v pohľade na celé mm modelu, na papieri na desatiny mm; chytený bod ostáva presný.
// Vlastník: tento súbor; zvonka chytanie(A) → {bod(R, px, py, {a, zamok, bez}) → {q, znak, vod}, poloha(R, kota, px, py, bez) → {q, znak, vod}, naPx(R, q)}; a = predošlý bod (kolmica, zámok 'x' | 'y'), bez = id ťahaného prvku (pri polohe kóty zoznam id jej reťaze), q = bod roviny R, znak a vod = značka a vodiace čiary [[bod, bod]…] pri kurzore.
import {osKoty} from '../model/kresbaTvary.js';
import {uroven} from '../model/koty.js';
import {odcitaj, plus} from '../model/rovina.js';
import {chyt} from '../zakazka/prichytenie.js';
import {PREDVOLENE} from '../model/vykresy/udaje.js';
import {PAPIER} from '../model/vykresy/kresbaListu.js';
import {cieleBodov, kVrcholu} from '../model/vykresy/body.js';
import {naPapier, zPapiera} from '../model/vykresy/pohlad.js';
import {ramListu} from '../model/vykresy/peciatka.js';
import {obdlznik} from '../model/vykresy/tvary.js';

const PX = 10, NAJVIAC = 40, VSETKO = {koncove: true, stredy: true, priesecnik: true, kolmo: true, hrany: true};      // px dosah; najviac hrán pri kurzore, ktorých priesečníky sa hľadajú
export function chytanie(A) {
  let ciele = null; const jePohlad = R => R !== PAPIER, naPx = (R, q) => A.naPx(naPapier(R, q)), naCele = (R, q) => { const d = jePohlad(R) ? 1 : PAPIER.m / 10; return q.map(v => Math.round(v / d) * d); };
  // body a hrany roviny R (pohľad raz pre každú zmenu modelu a listu)
  function cieleRoviny(R, bez) {
    if (ciele && ciele.R === R && ciele.v === A.verzia() && ciele.bez === bez) return ciele.C; const C = jePohlad(R) ? cieleBodov(A.G(R), R) : {body: [], hrany: [], kruhy: []}, hrana = (P, Q) => { C.hrany.push([P, Q, 0]); C.body.push([(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2, 0, 'stredy']); };
    if (!jePohlad(R)) for (const r of [ramListu(A.l()), ...A.vrstvy().filter(w => ['pohlad', 'tabulka', 'peciatka'].includes(w.typ)).map(w => w.ram)]) { const V = obdlznik(r).map(q => zPapiera(PAPIER, q)); V.forEach((P, i) => { C.body.push([...P, 0, 'koncove']); hrana(P, V[(i + 1) % 4]); }); }
    for (const p of A.l().prvky) if (p.id !== bez && p.body && (p.pd || null) === (jePohlad(R) ? R.id : null) && (p.typ === 'ciara' || p.typ === 'srafa')) p.body.forEach((q, i) => { C.body.push([...q, 0, 'koncove']); if (i) hrana(p.body[i - 1], q); });
    ciele = {R, v: A.verzia(), bez, C}; return C;
  }
  // priesečníky hrán pri kurzore (počítajú sa len tie, ktoré sú na dosah)
  function priesecniky(R, C, mx, my) {
    const out = [], N = C.hrany.filter(([P, Q]) => { const a = naPx(R, P), b = naPx(R, Q), e = odcitaj(b, a), L2 = e[0] * e[0] + e[1] * e[1] || 1, t = Math.max(0, Math.min(1, ((mx - a[0]) * e[0] + (my - a[1]) * e[1]) / L2)); return Math.hypot(mx - a[0] - e[0] * t, my - a[1] - e[1] * t) < PX; }).slice(0, NAJVIAC);
    N.forEach(([P, Q], i) => N.slice(i + 1).forEach(([S, T]) => { const e = odcitaj(Q, P), f = odcitaj(T, S), g = odcitaj(S, P), d = e[0] * f[1] - e[1] * f[0]; if (Math.abs(d) < 1e-6) return; const t = (g[0] * f[1] - g[1] * f[0]) / d, u = (g[0] * e[1] - g[1] * e[0]) / d; if (t > 0.001 && t < 0.999 && u > 0.001 && u < 0.999) out.push([P[0] + e[0] * t, P[1] + e[1] * t, 0, 'priesecnik']); })); return out;
  }
  return {
    naPx,
    bod(R, mx, my, {a = null, zamok = null, bez = null} = {}) {
      const p = zPapiera(R, A.zPx(mx, my)), C = cieleRoviny(R, bez), ch = chyt({...C, body: C.body.concat(priesecniky(R, C, mx, my))}, {p, a, typy: VSETKO, obr: q => naPx(R, q), mx, my, px: PX}); let q = ch ? ch.p : naCele(R, p), znak = ch ? ch.druh : null, vod = ch ? ch.vod : [];
      const V = ch && znak !== 'koncove' && jePohlad(R) && kVrcholu(C, q); if (V) { q = [V[0], V[1]]; znak = 'koncove'; }
      if (a && zamok) { const Z = ch && q; q = zamok === 'x' ? [q[0], a[1]] : [a[0], q[1]]; znak = Z ? 'vodiace' : null; vod = Z ? [[Z, q]] : []; } return {q, znak, vod};
    },
    // poloha čiary kóty: v rade s inými kótami pohľadu alebo v pevnom rozstupe od nich
    poloha(R, kota, mx, my, bez = []) {
      const p = zPapiera(R, A.zPx(mx, my)), {n, c} = osKoty(kota), X = q => plus(p, n, q - c), U = uroven(A.l().prvky.filter(q => q.typ === 'kota' && q.pd === R.id && !bez.includes(q.id)), kota, PREDVOLENE.rozKot * R.m, q => { const [x, y] = naPx(R, X(q)); return Math.hypot(x - mx, y - my); }, PX);
      if (!U) return {q: p, znak: null, vod: []}; const q = X(U.c); return {q, znak: U.zdroj ? 'vodiace' : null, vod: U.zdroj ? [[U.zdroj, q]] : []};
    },
  };
}
