// Kusy väzby zmazané v reze (23. 12. používateľ: „pre hociktorý prvok, na ktorý viem kliknúť, chcem vedieť proste vymazať s Delete“): kus pásu, zvislica, krokva, jeden stĺpik… Diagonály a prúty sa mažú zo zoznamu výplne, tu je to, čo inak vzniká samo.
//   typ.bez = [[meno dreva, f, z]…]: f = poloha stredu kusu 0…1 medzi základnými bodmi väzby, z = jeho výška nad uložením (mm). Zmazaný je kus toho mena, ktorý v tej polohe leží (pri viacerých nad sebou ten, čo je výškou najbližšie; dvojica z bokov naraz) – preto to prežije zmenu rozpätia aj lomov.
//   Ostatné kusy sa nemenia: susedia ostanú, kde sú, drevo sa len nenakreslí, nevykáže a nemá spoje.
// Vlastník: tento súbor (čistý výpočet); zvonka platneZmazane(L), bezZmazanych(x) → tá istá väzba bez zmazaných drev (aj x.tvar.pruty), zmazKusy(typ, x, [drevo…]), vratZmazane(typ, meno?) → bol nejaký.
const MAX = 200, TOL = 1, stredB = B => { const S = B.map(q => q[0]), Z = B.map(q => q[1]); return [(Math.min(...S) + Math.max(...S)) / 2, (Math.min(...Z) + Math.max(...Z)) / 2, Math.min(...S), Math.max(...S)]; };
const zaklad = x => { const {W} = x.tvar, [a, b] = W ? W.N : x.tvar.S; return {naS: f => a + f * (b - a), naF: s => (s - a) / (b - a), z0: W ? W.z0 : x.tvar.z0}; };
export const platneZmazane = L => (Array.isArray(L) ? L : []).filter(q => Array.isArray(q) && q.length === 3 && typeof q[0] === 'string' && Number.isFinite(q[1]) && Math.abs(q[1]) <= 3 && Number.isFinite(q[2])).slice(0, MAX);

function vyradene(bez, D, {naS, z0}) {      // D = [{meno, B, i? (nakreslený prút – ten sa takto nemaže)}…] → indexy zmazaných
  const out = new Set(), stredy = D.map(d => stredB(d.B)); for (const [meno, f, z] of bez) { const s = naS(f), C = D.map((d, i) => i).filter(i => D[i].i == null && D[i].meno === meno && s > stredy[i][2] - TOL && s < stredy[i][3] + TOL), o = C.map(i => Math.abs(stredy[i][1] - z0 - z)), n = Math.min(...o); C.forEach((i, j) => { if (o[j] <= n + TOL) out.add(i); }); } return out;
}
export function bezZmazanych(x) {
  const bez = x.typ && x.typ.bez; if (!bez || !bez.length || !x.tvar || !x.dreva) return x; const Z = zaklad(x), von = vyradene(bez, x.dreva, Z), P = x.tvar.pruty, vonP = P && vyradene(bez, P.map(p => ({meno: p.d, B: p.B, i: p.i})), Z);
  return {...x, dreva: x.dreva.filter((_, i) => !von.has(i)), tvar: P ? {...x.tvar, pruty: P.filter((_, i) => !vonP.has(i))} : x.tvar};
}
export function zmazKusy(typ, x, D) { const {naF, z0} = zaklad(x); typ.bez = platneZmazane([...(typ.bez || []), ...D.map(d => { const [s, z] = stredB(d.B); return [d.meno, Math.round(naF(s) * 1e5) / 1e5, Math.round(z - z0)]; })]); }
export function vratZmazane(typ, meno = null) { const n = (typ.bez || []).length; typ.bez = (typ.bez || []).filter(q => meno && q[0] !== meno); if (!typ.bez.length) delete typ.bez; return (typ.bez || []).length < n; }
