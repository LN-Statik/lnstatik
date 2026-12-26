// Prichytenie na liste – rovnaké pri kreslení aj pri ťahaní úchopu: v pohľade na body toho, čo na ňom vidno (rohy, stredy, priesečníky, hrany), na papieri na rám listu, okraje pohľadov, tabuliek a pečiatky; vždy aj na kresbu v tej istej rovine a na pomocné čiary celého listu.
//   R = pohľad alebo PAPIER (kresbaListu.js). Voľný bod sa zaokrúhli: v pohľade na celé mm modelu, na papieri na desatiny mm; chytený bod ostáva presný.
//   Druhy prichytenia, orto, uhol, vodiace čiary, Shift a Ctrl sú tie isté ako na ploche (zakazka/vodiace.js, voľby kreslenie.pomocky).
// Vlastník: tento súbor; zvonka chytanie(A) → {bod(R, px, py, {a, zamok, bez, body, stopa}) → {q, znak, vod}, hrana(px, py) → [P, Q] v mm papiera | null (najbližšia hrana pod kurzorom), poloha(R, kota, px, py, bez) → {q, znak, vod}, naPx(R, q)}; a = predošlý bod, body = rozkreslené body, stopa = zapamätané chytené body, bez = id ťahaného prvku (pri polohe kóty zoznam id jej reťaze), q = bod roviny R, znak a vod = značka a vodiace čiary [[bod, bod]…] pri kurzore.
import {osKoty, bodyTvaru} from '../model/kresbaTvary.js';
import {ciaryKresby} from '../model/kresba.js';
import {uroven} from '../model/koty.js';
import {odcitaj, plus, priesecnik, naUsecke} from '../model/rovina.js';
import {bodPriKurzore, stopa as novaStopa, DOSAH} from '../zakazka/vodiace.js';
import {PREDVOLENE} from '../model/vykresy/udaje.js';
import {PAPIER, pomocnaNaListe} from '../model/vykresy/kresbaListu.js';
import {cieleBodov, kVrcholu} from '../model/vykresy/body.js';
import {naPapier, zPapiera} from '../model/vykresy/pohlad.js';
import {ramListu} from '../model/vykresy/peciatka.js';
import {obdlznik} from '../model/vykresy/tvary.js';

const NAJVIAC = 40;      // najviac hrán pri kurzore, ktorých priesečníky sa hľadajú
export function chytanie(A) {
  let ciele = null; const jePohlad = R => R !== PAPIER, naPx = (R, q) => A.naPx(naPapier(R, q)), naCele = (R, q) => { const d = jePohlad(R) ? 1 : PAPIER.m / 10; return q.map(v => Math.round(v / d) * d); };
  // body a hrany roviny R (pohľad raz pre každú zmenu modelu a listu)
  function cieleRoviny(R, bez) {
    if (ciele && ciele.R === R && ciele.v === A.verzia() && ciele.bez === bez) return ciele.C; const C = jePohlad(R) ? cieleBodov(A.G(R), R) : {body: [], hrany: [], kruhy: []}, hrana = (P, Q) => { C.hrany.push([P, Q, 0]); C.body.push([(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2, 0, 'stredy']); };
    if (!jePohlad(R)) for (const r of [ramListu(A.l()), ...A.vrstvy().filter(w => ['pohlad', 'tabulka', 'peciatka'].includes(w.typ)).map(w => w.ram)]) { const V = obdlznik(r).map(q => zPapiera(PAPIER, q)); V.forEach((P, i) => { C.body.push([...P, 0, 'koncove']); hrana(P, V[(i + 1) % 4]); }); }
    for (const p of A.l().prvky) {
      const pomocna = p.typ === 'pomocna', r = p.pd ? A.prvok(p.pd) || PAPIER : PAPIER, tu = r.id === R.id; if (p.id === bez || !tu && !pomocna) continue; const sem = q => tu ? q : zPapiera(R, naPapier(r, q));
      if (p.typ === 'ciara' || p.typ === 'srafa') { p.body.forEach((q, i) => { C.body.push([...q, 0, 'koncove']); if (i || p.zavreta || p.typ === 'srafa') hrana(p.body[(i || p.body.length) - 1], q); }); continue; }
      if (!pomocna && p.typ !== 'kruh' && p.typ !== 'obluk') continue; const T = bodyTvaru(p); C.body.push(...T.body.map(([x, y, d]) => [...sem([x, y]), 0, d])); C.kruhy.push(...T.kruhy.map(([s, k]) => [s, k, 0]));
      const B = pomocna ? pomocnaNaListe(p.body, r, A.l()) : p.typ === 'obluk' ? ciaryKresby(p)[0][0] : null; if (B) for (let i = 1; i < B.length; i++) C.hrany.push([sem(B[i - 1]), sem(B[i]), 0]);
    }
    ciele = {R, v: A.verzia(), bez, C}; return C;
  }
  // priesečníky hrán pri kurzore (počítajú sa len tie, ktoré sú na dosah)
  function priesecniky(R, C, mx, my) {
    const out = [], N = C.hrany.filter(([P, Q]) => naUsecke(naPx(R, P), naPx(R, Q), [mx, my])[1] < DOSAH).slice(0, NAJVIAC), dnu = (P, Q, X) => { const [t] = naUsecke(P, Q, X); return t > 0.001 && t < 0.999; };
    N.forEach(([P, Q], i) => N.slice(i + 1).forEach(([S, T]) => { const X = priesecnik(P, odcitaj(Q, P), S, odcitaj(T, S)); if (X && dnu(P, Q, X) && dnu(S, T, X)) out.push([...X, 0, 'priesecnik']); })); return out;
  }
  return {
    naPx,
    bod(R, mx, my, {a = null, zamok = null, bez = null, body = [], stopa = novaStopa()} = {}) {
      const C = cieleRoviny(R, bez), N = bodPriKurzore({...C, body: C.body.concat(priesecniky(R, C, mx, my), body.map(q => [q[0], q[1], 0, 'koncove']))}, {p: zPapiera(R, A.zPx(mx, my)), a, pomocky: A.K.pomocky, stopa, zdroje: body, zamok, obr: q => naPx(R, q), mx, my});
      const V = N.chytene && N.druh !== 'koncove' && jePohlad(R) && kVrcholu(C, N.p); if (V) return {q: [V[0], V[1]], znak: 'koncove', vod: []}; if (N.chytene || N.druh === 'hrany') return {q: N.p, znak: N.druh, vod: N.vod};
      const Z = [a, ...body, ...stopa.body, ...N.vod.map(w => w[0])].filter(Boolean), cele = naCele(R, N.p), q = N.p.map((v, i) => Z.some(z => Math.abs(z[i] - v) < 1e-6) ? v : cele[i]); return {q, znak: N.druh, vod: N.vod.map(([z]) => [z, q])};      // súradnica prevzatá z iného bodu ostáva presná
    },
    hrana(mx, my) { const v = A.pohladPod(mx, my), R = v && v.druh !== '3d' ? v : PAPIER; let naj = null; for (const [P, Q] of cieleRoviny(R, null).hrany) { const d = naUsecke(naPx(R, P), naPx(R, Q), [mx, my])[1]; if (d < DOSAH && (!naj || d < naj.d)) naj = {d, H: [P, Q]}; } return naj && naj.H.map(q => naPapier(R, q)); },
    // poloha čiary kóty: v rade s inými kótami pohľadu alebo v pevnom rozstupe od nich
    poloha(R, kota, mx, my, bez = []) {
      const p = zPapiera(R, A.zPx(mx, my)), {n, c} = osKoty(kota), X = q => plus(p, n, q - c), U = uroven(A.l().prvky.filter(q => q.typ === 'kota' && q.pd === R.id && !bez.includes(q.id)), kota, PREDVOLENE.rozKot * R.m, q => { const [x, y] = naPx(R, X(q)); return Math.hypot(x - mx, y - my); }, DOSAH);
      if (!U) return {q: p, znak: null, vod: []}; const q = X(U.c); return {q, znak: U.zdroj ? 'vodiace' : null, vod: U.zdroj ? [[U.zdroj, q]] : []};
    },
  };
}
