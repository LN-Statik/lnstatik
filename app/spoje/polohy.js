// Kde sa značky spojov nakreslia: pri svojom mieste, natočené po svojom dreve (nikdy hore nohami). Keď by sa prekryli, posunú sa len po tom dreve; čo potiahol používateľ, ostane, kde to dal.
//   polohy(V, prvky, {velkost (mm v modeli), rozostup (true), blede: [{kl, miesto, kod, body?}…] (návrhy a ponuka)}) → [{id (spoja) | kl (bledej), miesto, kod, i, x, y, z, uhol (°), po (o koľko sa posunula, mm), c: [x, y] (kde spoj naozaj je)}] · navrhy(V, kod?) → [{kl, miesto, kod, …návrh}…] (bledé značky všetkých návrhov)
// Vlastník: tento súbor (čistý výpočet, spoločný pre plochu aj výkres); V = výsledok sluzba.prepocitaj.
const KROK = 30, NAJDALEJ = 900, OD_KONCA = 60;      // mm: po akých krokoch sa hľadá voľné miesto, najďalej od spoja, od konca dreva
export const citatelny = a => { let u = ((a % 180) + 180) % 180; if (u > 90 + 1e-6) u -= 180; return Math.round(u * 100) / 100 + 0; };

export const navrhy = (V, kod = null) => V.miesta.flatMap(g => g.navrh.filter(x => !kod || x.kod === kod).map(x => ({...x, kl: 'm:' + g.id + ':' + x.kod, miesto: g.id})));

export function polohy(V, prvky, {velkost, rozostup = true, blede = []}) {
  const M = new Map(V.miesta.map(g => [g.id, g])), out = [], sit = new Map(), bunka = v => Math.floor(v / velkost), obsad = (x, y) => { const k = bunka(x) + ',' + bunka(y); (sit.get(k) || sit.set(k, []).get(k)).push([x, y]); };
  const volne = (x, y) => { for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (const q of sit.get(bunka(x) + i + ',' + (bunka(y) + j)) || []) if (Math.hypot(q[0] - x, q[1] - y) < velkost - 0.5) return false; return true; };
  const daj = (co, c, z, u, po, posun) => { const x = c[0] + u[0] * po - u[1] * (posun || 0), y = c[1] + u[1] * po + u[0] * (posun || 0); obsad(x, y); out.push({...co, x, y, z, uhol: citatelny(Math.atan2(u[1], u[0]) * 180 / Math.PI), po: Math.round(po), c: [c[0], c[1]]}); };
  const uloz = (co, c, z, u, rozsah) => { if (rozostup) for (let i = 0; i <= NAJDALEJ / KROK; i++) for (const zn of i ? [1, -1] : [1]) { const po = zn * i * KROK; if (i && rozsah && (po < rozsah[0] + OD_KONCA || po > rozsah[1] - OD_KONCA)) continue; if (volne(c[0] + u[0] * po, c[1] + u[1] * po)) return daj(co, c, z, u, po); } daj(co, c, z, u, 0); };
  // najprv to, čo sa nehýbe (potiahnuté rukou, kotvy na svojom mieste), potom ostatné spoje podľa čísla a nakoniec návrhy – bledá značka nikdy neodsunie plnú
  const S = prvky.filter(p => p.typ === 'spoj' && V.spoje[p.id]).sort((a, b) => +a.id.slice(1) - +b.id.slice(1)), smer = r => r.u || [1, 0], pevne = p => p.o || (V.spoje[p.id].body || []).length;
  for (const p of S) { const r = V.spoje[p.id]; if (!pevne(p)) continue; if (r.body && r.body.length) r.body.forEach((b, i) => daj({id: p.id, kod: p.kod, i}, b, b[2], smer(r), 0)); else daj({id: p.id, kod: p.kod, i: 0}, r.c, r.c[2], smer(r), p.o[0], p.o[1]); }
  for (const p of S) { const r = V.spoje[p.id], g = M.get(r.m); if (!pevne(p)) uloz({id: p.id, kod: p.kod, i: 0}, r.c, r.c[2] || 0, smer(r), g && g.po); }
  for (const {kl, miesto, kod, body} of blede) { const g = M.get(miesto); if (!g) continue; if (body && body.length) body.forEach((b, i) => daj({kl, miesto, kod, i}, b, b[2], g.u, 0)); else uloz({kl, miesto, kod, i: 0}, g.c, g.c[2], g.u, g.po); }
  return out;
}
