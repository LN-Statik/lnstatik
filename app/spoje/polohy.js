// Kde sa značky spojov nakreslia: pri svojom mieste, natočené po svojom dreve (nikdy hore nohami). Keď by sa prekryli, posunú sa po tom dreve; keď na ňom miesto nie je, tesne vedľa neho. Čo potiahol používateľ, ostane, kde to dal.
//   polohy(V, prvky, {velkost (mm v modeli), rozostup (true), blede: [{kl, miesto, kod, body?}…] (návrhy a ponuka)}) → [{id (spoja) | kl (bledej), miesto, kod, i, x, y, z, uhol (°), po (o koľko sa posunula, mm), c: [x, y] (kde spoj naozaj je)}] · navrhy(V, kod?) → [{kl, miesto, kod, …návrh}…] (bledé značky všetkých návrhov)
//   miestaCisel(L, {pol (polovica značky), cislo(q) → {r (polomer značky), m: [šírka, výška]} | null, dreva: [{pd, R}…]}) – malé číslo na prvé miesto okolo značky, kde neleží na inej značke, čísle ani dreve; doplní q.kam (index miesta – znacky.js) a q.ramC (kde číslo je – model/ramy.js); všetko v mm · STRANA (štvorec značky v modeli), VELKOST (bližšie k sebe dve nie sú), POLOVICA (polovica viditeľnej značky ku strane)
// Vlastník: tento súbor (čistý výpočet, spoločný pre plochu aj výkres); V = výsledok sluzba.prepocitaj.
import {ram, hlbka} from '../model/ramy.js';
import {MIEST, stredCisla} from './znacky.js';

export const STRANA = 340, VELKOST = 240, POLOVICA = 0.345;
const KROK = 30, NAJDALEJ = 900, OD_KONCA = 60;      // mm: po akých krokoch sa hľadá voľné miesto, najďalej od spoja, od konca dreva
export const citatelny = a => { let u = ((a % 180) + 180) % 180; if (u > 90 + 1e-6) u -= 180; return Math.round(u * 100) / 100 + 0; };

export const navrhy = (V, kod = null) => V.miesta.flatMap(g => g.navrh.filter(x => !kod || x.kod === kod).map(x => ({...x, kl: 'm:' + g.id + ':' + x.kod, miesto: g.id})));

export function polohy(V, prvky, {velkost, rozostup = true, blede = []}) {
  const M = new Map(V.miesta.map(g => [g.id, g])), out = [], sit = new Map(), bunka = v => Math.floor(v / velkost), obsad = (x, y) => { const k = bunka(x) + ',' + bunka(y); (sit.get(k) || sit.set(k, []).get(k)).push([x, y]); };
  const volne = (x, y) => { for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (const q of sit.get(bunka(x) + i + ',' + (bunka(y) + j)) || []) if (Math.hypot(q[0] - x, q[1] - y) < velkost - 0.5) return false; return true; };
  const daj = (co, c, z, u, po, posun) => { const x = c[0] + u[0] * po - u[1] * (posun || 0), y = c[1] + u[1] * po + u[0] * (posun || 0); obsad(x, y); out.push({...co, x, y, z, uhol: citatelny(Math.atan2(u[1], u[0]) * 180 / Math.PI), po: Math.round(po), c: [c[0], c[1]]}); };
  const uloz = (co, c, z, u, rozsah) => { if (rozostup) for (const vedla of [0, velkost, -velkost]) for (let i = 0; i <= NAJDALEJ / KROK; i++) for (const zn of i ? [1, -1] : [1]) { const po = zn * i * KROK; if (i && rozsah && (po < rozsah[0] + OD_KONCA || po > rozsah[1] - OD_KONCA)) continue; if (volne(c[0] + u[0] * po - u[1] * vedla, c[1] + u[1] * po + u[0] * vedla)) return daj(co, c, z, u, po, vedla); } daj(co, c, z, u, 0); };
  // najprv to, čo sa nehýbe (potiahnuté rukou, kotvy na svojom mieste), potom ostatné spoje podľa čísla a nakoniec návrhy – bledá značka nikdy neodsunie plnú
  const S = prvky.filter(p => p.typ === 'spoj' && V.spoje[p.id]).sort((a, b) => +a.id.slice(1) - +b.id.slice(1)), smer = r => r.u || [1, 0], pevne = p => p.o || (V.spoje[p.id].body || []).length;
  for (const p of S) { const r = V.spoje[p.id]; if (!pevne(p)) continue; if (r.body && r.body.length) r.body.forEach((b, i) => daj({id: p.id, kod: p.kod, i}, b, b[2], smer(r), 0)); else daj({id: p.id, kod: p.kod, i: 0}, r.c, r.c[2], smer(r), p.o[0], p.o[1]); }
  for (const p of S) { const r = V.spoje[p.id], g = M.get(r.m); if (!pevne(p)) uloz({id: p.id, kod: p.kod, i: 0}, r.c, r.c[2] || 0, smer(r), g && g.po); }
  for (const {kl, miesto, kod, body} of blede) { const g = M.get(miesto); if (!g) continue; if (body && body.length) body.forEach((b, i) => daj({kl, miesto, kod, i}, b, b[2], g.u, 0)); else uloz({kl, miesto, kod, i: 0}, g.c, g.c[2], g.u, g.po); }
  return out;
}

const NA_ZNACKE = 10, NA_DREVE = 1;      // cena miesta čísla: prekrytá značka alebo iné číslo, drevo
export function miestaCisel(L, {pol, cislo, dreva = []}) {
  const hotove = []; for (const q of L) { const c = cislo(q); if (!c) continue; const {r, m} = c, dosah = r + Math.hypot(...m) + pol * 1.5, vedla = ({s, r: d}, po) => Math.hypot(s[0] - q.x, s[1] - q.y) < dosah + (po ? d : 0);
    const okolo = [...L.filter(o => o !== q && o.pd === q.pd).map(o => ram([o.x, o.y], o.uhol * Math.PI / 180, pol)), ...hotove.filter(h => h.pd === q.pd).map(h => h.R)].filter(R => vedla(R)).map(R => ({R, c: NA_ZNACKE})).concat(dreva.filter(o => o.pd === q.pd && vedla(o.R, true)).map(({R}) => ({R, c: NA_DREVE}))); let naj = null;
    for (let i = 0; i < MIEST && !(naj && !naj.cena); i++) { const [x, y] = stredCisla(i, m, r), R = ram([q.x + x, q.y + y], 0, m[0] / 2, m[1] / 2), cena = okolo.reduce((s, o) => { const h = hlbka(R, o.R); return h > 0 ? s + o.c * (1 + Math.min(1, h / m[1])) : s; }, 0); if (!naj || cena < naj.cena - 1e-6) naj = {cena, i, R}; }
    q.kam = naj.i; q.ramC = naj.R; hotove.push({pd: q.pd, R: naj.R}); }
}
