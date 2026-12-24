// Kus vlastného detailu na jednej osi (po stene alebo na výšku): od čoho sa meria, kam ho ťahanie posunie a čoho sa chytí. Kus si nepamätá číslo, ale miesto – keď ho posuniem k hrane iného kusa, meria sa odvtedy od nej, a detail preto sedí aj na iných rozmeroch.
//   os = {strany: [začiatok, koniec, stred?] (mená polí kusa s miestami, napr. ['od', 'po', 'str'] alebo ['dolu', 'hore']), w: meno poľa s rozmerom | null (kus rozmer na tejto osi nemá), L: [{r, h?, s (mm na osi), zn (kam ide kladné číslo), nazov}…] (od čoho sa dá merať, prvé je základné), ine?: [{N (miesto z L), o, s, nazov}…] (ďalšie miesta na chytenie), q: {od, w} (kde kus je), w1 (mm: rozmer podľa zápisu, spolu so všetkými vedľa seba), zaklad (rozmer nového)}
// Vlastník: tento súbor (čistý výpočet; mení len kópiu kusa); zvonka zapis(miesto, o) → zápis do kusa, rovnake(miesto, zápis), hrana(os, strana) → mm, merane(k, os) → [{co (strana), m (zápis), M (miesto), X (kde je hrana), d (mm)}…], chyt(os, s0, w, dosah, strany?) → {s0, co, m, nazov} | null (kus od s0 široký w sa hranou alebo stredom chytí miesta),
//   posun(k, os, s0, chytene?) → k, tahajKraj(k, os, 0 | 1, s, chytene?) → k, zmenMiesto(k, os, co, zápis | null) → k, premeraj(k, os, i, pevne) (čo sa meralo od zmazaného kusa i, meria sa od najbližšieho pevného miesta).
const E = 0.5, kop = q => JSON.parse(JSON.stringify(q)), NAJMENEJ = 10;      // mm
export const rovnake = (a, m) => a.r === m.r && (a.h || null) === (m.h || null);
export const zapis = (N, o) => ({r: N.r, ...(N.h ? {h: N.h} : {}), ...(typeof o === 'string' ? {o} : Math.abs(o) >= E ? {o: Math.round(o * 10) / 10} : {})});
const pri = ({od, w}, j) => od + [0, w, w / 2][j];
export const hrana = (os, co) => pri(os.q, os.strany.indexOf(co));
export const merane = (k, os) => os.q ? os.strany.filter(c => k[c]).map(co => { const N = os.L.find(a => rovnake(a, k[co])), X = hrana(os, co); return N && {co, m: k[co], M: N, X, d: (X - N.s) * N.zn}; }).filter(Boolean) : [];

export function chyt(os, s0, w, dosah, strany = os.strany.slice(0, 2)) {
  const C = [...os.L.map(N => ({N, o: 0, s: N.s, nazov: N.nazov})), ...(os.ine || [])]; let naj = null;
  for (const {N, o, s, nazov} of C) for (const co of [...strany, ...(N.r === 'os' && strany.length > 1 && os.strany[2] ? [os.strany[2]] : [])]) { const x = pri({od: s0, w}, os.strany.indexOf(co)), d = Math.abs(x - s); if (d <= dosah && (!naj || d < naj.d - E)) naj = {d, s0: s0 + s - x, co, m: zapis(N, o), nazov}; }
  return naj && {s0: naj.s0, co: naj.co, m: naj.m, nazov: naj.nazov};
}
// rozmer kusa ako číslo – keď sa prestane naťahovať medzi dvoma miestami (keď medzi nimi nič nebolo, dostane základný)
const cislom = (os, w) => w >= NAJMENEJ ? Math.round(w) : Math.round(os.zaklad);
const ustal = (k, os, w) => { const [A, B] = os.strany; if (k[os.w] == null || k[A] && k[B] && k.n !== 'po') { if (k[os.w] == null || Math.abs(w) >= E) k[os.w] = cislom(os, w / (typeof k.n === 'number' ? k.n : 1)); } if (k.n === 'po') delete k.n; };
export function posun(k0, os, s0, chytene = null) {
  const k = kop(k0), {q, L, strany} = os, [A, B] = strany; if (!q) return k;
  if (k[A] && k[B]) { if (k[os.w] == null || k.n === 'po' || Math.abs(os.w1 - q.w) >= E) ustal(k, os, q.w); if (!chytene) delete k[B]; }
  if (chytene) { for (const c of strany) delete k[c]; k[chytene.co] = chytene.m; return k; }
  const co = strany.find(c => k[c]) || A, N = k[co] && L.find(a => rovnake(a, k[co])) || L[0], X = pri({od: s0, w: q.w}, strany.indexOf(co)); k[co] = zapis(N, (X - N.s) * N.zn); return k;
}
// ťahanie jedného kraja: druhý ostane na mieste; keď sa chytí, kus sa odteraz naťahuje medzi oboma miestami
export function tahajKraj(k0, os, ktory, s, chytene = null) {
  const k = kop(k0), {q, L, strany} = os; if (!q) return k; const co = strany[ktory], ina = strany[1 - ktory], stred = strany[2], pevny = ktory ? q.od : q.od + q.w, w = ktory ? s - pevny : pevny - s; if (w < NAJMENEJ) return k0;
  delete k.n; const naInej = k[ina]; if (chytene) { if (!naInej) { const od = k[co] || stred && k[stred], N = od && L.find(a => rovnake(a, od)) || L[0]; k[ina] = zapis(N, (pevny - N.s) * N.zn); } if (stred) delete k[stred]; k[co] = chytene.m; delete k[os.w]; return k; }
  k[os.w] = Math.round(w); if (naInej) { delete k[co]; if (stred) delete k[stred]; return k; } const c = k[co] || !stred ? co : stred, N = k[c] && L.find(a => rovnake(a, k[c])) || L[0], X = c === stred ? pevny + (ktory ? w : -w) / 2 : s; k[c] = zapis(N, (X - N.s) * N.zn); return k;
}
export function zmenMiesto(k0, os, co, m) {
  const k = kop(k0), {q, L, strany} = os, [A, B, stred] = strany, w = cislom(os, q ? q.w : 0);
  if (m) { if (co === stred) { delete k[A]; delete k[B]; } else if (stred) delete k[stred]; k[co] = m; if (k[os.w] == null && !(k[A] && k[B])) k[os.w] = w; } else { delete k[co]; if (k[os.w] == null) k[os.w] = w; if (!strany.some(c => k[c])) k[A] = zapis(L[0], q ? (q.od - L[0].s) * L[0].zn : 0); } if (k.n === 'po' && !(k[A] && k[B])) delete k.n; return k;
}
export function premeraj(k0, os, i, pevne) { const k = kop(k0); for (const co of os.strany) if (k[co] && k[co].r === i) { const X = os.q ? hrana(os, co) : 0, N = pevne.slice().sort((a, b) => Math.abs(a.s - X) - Math.abs(b.s - X))[0]; k[co] = zapis(N, (X - N.s) * N.zn); } return k; }
