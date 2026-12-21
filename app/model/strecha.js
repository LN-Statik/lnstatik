// Strešné roviny zo strechy (mm). Strecha = vypuklý obrys (vonkajší líc stien) + pri každej hrane sklon alebo štít.
// Rovina hrany i stúpa od hrany dovnútra: z = z0 + vzdialenosť dovnútra · tg(uhol). Strecha = najnižšia z rovín (valba, sedlo, pult vzniknú samy).
// Presah: obrys sa posunie von o presah, roviny pokračujú (odkvap je o presah · tg(uhol) nižšie). Štítová hrana nemá rovinu – strecha tam končí zvislo.
// Vlastník: tento súbor; zvonka obrysStrechy(body) (poradie proti smeru hodín), plochyStrechy(strecha, z0) → {plochy:[{hrana, body:[[x,y,z]…]}], obrys} alebo {chyba}.
import {odcitaj, jednotkovy, kolmy, plus, skalar, plocha, vypukly, priesecnik, orez} from './rovina.js';

export function plochyStrechy(s, z0) {
  if (!s.body || s.body.length < 3) return {chyba: 'Strecha potrebuje aspoň 3 body obrysu.'};
  if (!vypukly(s.body) || plocha(s.body) <= 0) return {chyba: 'Obrys strechy musí byť vypuklý – tvar L alebo T nakresli ako dve strechy.'};
  const B = s.body, H = s.hrany;      // hrana i spája B[i] → B[i+1]; obrys je vždy proti smeru hodín (obrysStrechy)
  const n = B.length, E = B.map((P, i) => { const u = jednotkovy(odcitaj(B[(i + 1) % n], P)); return {P, u, dnu: kolmy(u)}; });      // pri CCW smeruje kolmica dovnútra
  const obrys = E.map((e, i) => priesecnik(plus(e.P, e.dnu, -s.presah), e.u, plus(E[(i + 1) % n].P, E[(i + 1) % n].dnu, -s.presah), E[(i + 1) % n].u));
  const tg = i => Math.tan((H[i] || {}).u * Math.PI / 180);
  const sklon = E.map((_, i) => H[i] && H[i].d === 'sklon' && H[i].u > 0 && H[i].u < 90 ? i : -1).filter(i => i >= 0);
  if (!sklon.length) return {chyba: 'Aspoň jedna hrana strechy musí mať sklon.'};
  // výška roviny i v bode: z0 + skalar(p − P_i, dnu_i) · tg_i = a·x + b·y + c
  const rov = i => { const e = E[i], t = tg(i); return [e.dnu[0] * t, e.dnu[1] * t, z0 - skalar(e.P, e.dnu) * t]; };
  const plochy = [];
  for (const i of sklon) {
    const ri = rov(i); let P = obrys;
    for (const j of sklon) { if (j === i || !P.length) continue; const rj = rov(j); P = orez(P, ri[0] - rj[0], ri[1] - rj[1], ri[2] - rj[2]); }      // tam, kde je rovina i najnižšia
    if (P.length >= 3) plochy.push({hrana: i, body: P.map(p => [p[0], p[1], ri[0] * p[0] + ri[1] * p[1] + ri[2]])});
  }
  return {plochy, obrys};
}

// nakreslený obrys v poradí proti smeru hodín (hrany sa číslujú v tomto poradí)
export const obrysStrechy = body => plocha(body) < 0 ? [...body].reverse() : body;
