// Delenie pásov na kusy podľa kupovaného reziva (22. 12. používateľ: „kupujeme 5000… 30 mm je rezerva… deliace body po 500: 470, 970, 1470… nie 470 + 470, lebo sa reže iba z jedného konca“).
//   kus z celej dosky má najviac dl − rez (4970); kratší kus začína celým koncom dosky, preto sú rozumné dĺžky (dl − rez) − n × krok; jeden kus pásu je zvyšok na mieru. Kusy spája styčníkový plech.
//   Bez zadania sa vyberie delenie s najmenším počtom kusov, súmerné, s plechom mimo uzlov a dolný pás mimo stredu rozpätia; typ.sh / typ.sd = 'stred' (celý kus v strede pásu – 22. 12. používateľ: „tam ide úložný priestor“) alebo polohy zadané používateľom [[úsek pásu, dĺžka od jeho začiatku]…].
// Vlastník: tento súbor (čistý výpočet z tvaru – patrí ku know-how, dá sa presunúť na server); zvonka REZIVO (predvolené čísla), PRIEREZY, platneRezivo(r), platneSpoje(typ), dovolene(L, rezivo) → [dĺžky od konca], kusyPasu(L, uzly, rezivo, dolny, volba) → [dĺžky od začiatku], deleniePasov(x, rezivo) → [{pas, usek, ciapka, zac (začiatok pásu [s, z]), L, spoje: [{l, A, B (čiara rezu [s, z])}], kusy: [dĺžky]}].
export const REZIVO = {dl: 5000, rez: 30, krok: 500, uzol: 200};      // mm: kupovaná dĺžka, rezerva (nepresnosť dodávky a rez píly), krok deliacich bodov, plech najbližšie od uzla
export const PRIEREZY = [[45, 70], [45, 95], [45, 120], [45, 145], [45, 170], [45, 195], [25, 100], [32, 80]];      // provizórny sklad: rezivo zo skutočných výkazov
const kladne = (v, z) => Number.isFinite(v) && v > 0 ? v : z;
export function platneRezivo(r) { r = r || {}; const o = {}; for (const k of Object.keys(REZIVO)) o[k] = kladne(r[k], REZIVO[k]); if (r.rez === 0) o.rez = 0; if (o.rez >= o.dl) o.rez = REZIVO.rez; o.vyska = Number.isFinite(r.vyska) && r.vyska > 0 ? r.vyska : null;      // vyska = najväčšia prepravná výška väzníka (null = nestráži sa)
  o.prierezy = (Array.isArray(r.prierezy) ? r.prierezy : PRIEREZY).filter(q => Array.isArray(q) && q.length === 2 && q.every(v => Number.isFinite(v) && v > 0 && v < 2000)).slice(0, 100).map(q => q.slice()); return o; }
export function platneSpoje(t) { const o = {}; for (const k of ['sh', 'sd']) { if (t[k] === 'stred') o[k] = 'stred'; else if (Array.isArray(t[k])) { const L = t[k].filter(q => Array.isArray(q) && q.length === 2 && Number.isInteger(q[0]) && q[0] >= 0 && q[1] > 0 && q[1] < 1e5).slice(0, 50); if (L.length) o[k] = L; } } return o; }

// dĺžky kusov z dosky, kratšie ako pás dlhý L
export function dovolene(L, r) { const M = r.dl - r.rez, out = []; for (let d = M; d > 0; d -= r.krok) if (d < L) out.push(d); return out; }
// delenie pásu dlhého L (vnútri kusov do M); uzly = vzdialenosti uzlov od začiatku
export function kusyPasu(L, uzly, r, dolny = false, volba = null) {
  const M = r.dl - r.rez; if (L <= M + 0.5) return []; const n = Math.ceil((L - 0.5) / M), D = dovolene(L, r);
  if (volba === 'stred' && L <= 3 * M) return [(L - M) / 2, (L + M) / 2].map(Math.round);
  const moznosti = [], pridaj = K => { const S = []; let s = 0; for (const k of K.slice(0, -1)) S.push(s += k); if (K.every(k => k > 0 && k <= M + 0.5)) moznosti.push({K, S}); };
  if (n === 2) for (const d of D) { pridaj([d, L - d]); pridaj([L - d, d]); }
  else { const plne = Array(Math.max(0, n - 3)).fill(M); for (const a of D) for (const b of D) { const z = L - a - b - plne.reduce((x, y) => x + y, 0); pridaj([a, ...plne, z, b]); } }
  if (!moznosti.length) { const S = []; for (let s = M; s < L - 1; s += M) S.push(s); return S; }
  const zle = ({K, S}) => S.reduce((a, s) => { const d = Math.min(...uzly.map(q => Math.abs(q - s)), 1e4); return a + (d < r.uzol ? 1e4 + (r.uzol - d) * 10 : Math.min(d, 1000) / 2) + (dolny && Math.abs(s - L / 2) < L / 8 ? 3000 : 0); }, 0)
    + (n > 2 ? Math.abs(K[0] - K[K.length - 1]) * 2 : 0) + (Math.min(...K) < r.krok * 2 ? 2000 : 0);
  return moznosti.sort((a, b) => zle(a) - zle(b))[0].S.map(Math.round);
}

// pásy väzníka x (aj čiapky): každý rovný úsek zvlášť, dĺžka po vonkajšej hrane
export function deleniePasov(x, r) {
  if (!x.tvar || !x.tvar.W) return []; const t = x.tvar, out = [], jeKus = (pas, i) => !x.typ.bez || x.dreva.some(d => d.meno === pas && d.kus === i);      // zmazaný kus pásu nemá spoje; dolný pás ide po hranách dosiek (Gk – bez zárezu na podpere, patka.js), usek = poradie v G
  const cast = (T, C, pas, vysky, volba, ciapka) => C.slice(1).forEach((B, j) => { let A = C[j]; const i = j + (pas === 'dp' ? T.prvyKus : 0); if (!ciapka && !jeKus(pas, i)) return; const zn = pas === 'hp' ? -1 : 1, sp = pas === 'hp' && (T.spicky || []).filter(q => q.useky.includes(i)); for (const q of sp || []) if (q.vlavo) B = [q.s, q.z]; else A = [q.s, q.z];
    for (const q of pas === 'dp' && T.schod || []) if (q.nizsi === i + 1) { if (q.vpravo) A = [q.kraj, A[1]]; else B = [q.kraj, B[1]]; }      // nižší pás ide popod schod až k stene
    const e = [B[0] - A[0], B[1] - A[1]], L = Math.hypot(...e), u = [e[0] / L, e[1] / L], m = [-u[1] * zn, u[0] * zn], U = [...T.uzly.h, ...T.uzly.d].filter(q => (pas === 'hp') === T.uzly.h.includes(q)).map(q => (q.s - A[0]) * u[0] + (q.z - A[1]) * u[1]).filter(l => l > 0 && l < L);
    const vl = Array.isArray(volba) ? volba.filter(q => q[0] === i && q[1] < L).map(q => q[1]).sort((a, b) => a - b) : null, S = vl && vl.length ? vl : kusyPasu(L, U, r, pas === 'dp', C.length === 2 ? volba : null); if (!S.length) return;
    out.push({pas, usek: i, ciapka, L: Math.round(L), zac: A, spoje: S.map(l => { const P = [A[0] + u[0] * l, A[1] + u[1] * l]; return {l, A: P, B: [P[0] + m[0] * vysky[i], P[1] + m[1] * vysky[i]]}; }), kusy: [...S, L].map((s, j) => Math.round(s - (j ? S[j - 1] : 0)))}); });
  cast(t, t.H, 'hp', t.vysky.hp, x.typ.sh, false); cast(t, t.Gk, 'dp', t.vysky.dp, x.typ.sd, false);
  if (t.ciapka && t.ciapka.H) { cast(t.ciapka, t.ciapka.H, 'hp', t.ciapka.vysky.hp, null, true); cast(t.ciapka, t.ciapka.Gk, 'dp', t.ciapka.vysky.dp, null, true); }
  return out;
}
