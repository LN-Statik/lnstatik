// Murovaný strop: železobetónová doska alebo keramický strop z nosníkov a vložiek. Leží na najvyššej stene pod sebou; otvory v ňom (schodisko, komín) sú tie isté prvky otvorStropu. Dôvody a zdroje čísel: MUROVANY.md. Výstuž určuje statika.
//   sdoska {id: 'sd1', typ: 'sdoska', pd, hl, body: [[x, y]…] (vonkajší obrys), d: 'zb' | 'ker', v (celá hrúbka), nad (keramický: betón nad vložkami), roz (keramický: osová vzdialenosť nosníkov), u (smer nosníkov alebo hlavnej výstuže, °), od? (spodok nad vrchom stien), vs (výška vrchu stien pri kreslení – platí, keď pod doskou žiadna stena nie je), c (betón), ven? {iz (izolácia pred ním zvonka), n, d (pozdĺžne prúty), ds, as (strmienky)} (veniec v hrúbke stropu nad nosnými stenami – keramický strop ho má vždy)}
// Vlastník: tento súbor (KNOW-HOW, časom na server); rozhranie: prvky.js. Zvonka SDOSKA, SDOSKA0 {zb, ker}, HRUBKY_KER, vyskyDosky(p, prvky) → [spodok, vrch] nad podlahou podlažia, otvoryDosky(p, prvky) → [obrys…], castiDosky(p, prvky) → [vypuklý obrys…], podlahaNadDoskou(m, p) → {nad (vyššie podlažie), d (o koľko treba jeho podlahu zdvihnúť na vrch stropu), stoji (má tam steny)} | null, posunPodlahy(m, id, d) (podlažie aj všetky nad ním), poleNosnikov(p, prvky) → {nosniky: [{A, B (os v pôdoryse), L (dĺžka), svetlost}…], vlozky (kusov), dlhe (počet rozpätí, na ktoré sa nosník nevyrába)}.
import {cisloPrvku} from './cisloPrvku.js';
import {odcitaj, plus, plocha, poluhol, uholPo, vObryse} from './rovina.js';
import {platnaVystuz, VYSTUZ0} from './veniec.js';
import {lichobezniky} from './kladenie.js';
import {telesaStien} from './steny.js';
import {lokalne, obdlznikPrvku} from './otoceny.js';

export const SDOSKA0 = {zb: {d: 'zb', v: 200, u: 0, c: 'C25/30'}, ker: {d: 'ker', v: 250, nad: 60, roz: 625, u: 0, c: 'C25/30', ven: VYSTUZ0}}, HRUBKY_KER = [[190, 40], [210, 60], [230, 40], [250, 60], [270, 40], [290, 60]];      // celá hrúbka a betón nad vložkami 150 / 190 / 230
const ULOZENIE = 125, MODUL = 250, NAJKRATSI = 1500, NAJDLHSI = 8250, VLOZKA = 250, NOSNA = 150, NAJMENEJ = 200, SPAN = 300;      // mm: uloženie nosníka, krok jeho dĺžky, vyrábané dĺžky, dĺžka vložky; tenšia stena nie je nosná; menší strop; kratšie pole sa neráta
const bod = q => Array.isArray(q) && q.length === 2 && q.every(Number.isFinite), cislo = (v, a, b, z) => Number.isFinite(v) && v >= a && v <= b ? v : z;

export function vyskyDosky(p, prvky) { const V = prvky.filter(w => w.typ === 'stena' && w.pd === p.pd && [0, 0.5, 1].some(t => vObryse(p.body, plus(w.a, odcitaj(w.b, w.a), t)))).map(w => w.v), z = (V.length ? Math.max(...V) : p.vs) + (p.od || 0); return [z, z + p.v]; }
// steny, na ktorých doska leží (stred steny je pod ňou)
export const stenyPodDoskou = (p, prvky) => prvky.filter(w => w.typ === 'stena' && w.pd === p.pd && vObryse(p.body, plus(w.a, odcitaj(w.b, w.a), 0.5)));
export function podlahaNadDoskou(m, p) { const pd = m.podlazia.find(x => x.id === p.pd) || m.podlazia[0], nad = m.podlazia.filter(x => x.z > pd.z).sort((a, b) => a.z - b.z)[0]; return nad ? {nad, d: pd.z + vyskyDosky(p, m.prvky)[1] - nad.z, stoji: m.prvky.some(w => w.typ === 'stena' && w.pd === nad.id && vObryse(p.body, plus(w.a, odcitaj(w.b, w.a), 0.5)))} : null; }
export function posunPodlahy(m, id, d) { const z = m.podlazia.find(x => x.id === id).z; m.podlazia.filter(x => x.z >= z).forEach(x => { x.z = Math.round(x.z + d); }); }
export const otvoryDosky = (p, prvky) => prvky.filter(o => o.typ === 'otvorStropu' && o.pd === p.pd && vObryse(p.body, o.a)).map(obdlznikPrvku);
export const castiDosky = (p, prvky) => lichobezniky(p.body, otvoryDosky(p, prvky));

// nosníky medzi nosnými stenami: osi po roz od kraja, svetlosť medzi lícami stien, dĺžka = svetlosť + 2 × uloženie na najbližší vyrábaný násobok 250; pri otvore končí na jeho okraji (výmena), zvyšok dĺžky ide do steny
export function poleNosnikov(p, prvky) {
  if (p.d !== 'ker') return {nosniky: [], vlozky: 0, dlhe: 0}; const {lok, bod: von} = lokalne(p), L = p.body.map(lok), K = L.map(q => q[1]), k0 = Math.min(...K), k1 = Math.max(...K), steny = prvky.filter(w => w.typ === 'stena' && w.pd === p.pd && w.t >= NOSNA), T = steny.length ? telesaStien(prvky.filter(w => w.typ === 'stena')) : new Map(), S = steny.map(w => T.get(w.id).stena.map(lok)), O = otvoryDosky(p, prvky).map(B => B.map(lok));
  const rez = (B, k) => { const S = []; B.forEach((a, i) => { const b = B[(i + 1) % B.length]; if ((a[1] > k) !== (b[1] > k)) S.push(a[0] + (b[0] - a[0]) * (k - a[1]) / (b[1] - a[1])); }); S.sort((x, y) => x - y); return S.flatMap((s, i) => i % 2 ? [[S[i - 1], s]] : []); }, nosniky = []; let vlozky = 0, dlhe = 0;
  const pocet = Math.max(1, Math.round((k1 - k0) / p.roz)), od = k0 + ((k1 - k0) - (pocet - 1) * p.roz) / 2; for (let i = 0; i < pocet; i++) { const k = od + i * p.roz; let V = rez(L, k).map(([a, b]) => [a, b, false, false]); for (const [H, naStene] of [[S, true], [O, false]]) for (const B of H) for (const [a, b] of rez(B, k)) V = V.flatMap(([c, d, zc, zd]) => b <= c || a >= d ? [[c, d, zc, zd]] : [[c, a, zc, naStene], [b, d, naStene, zd]].filter(([x, y]) => y - x > 1));
    for (const [a, b, za, zb] of V) { const sv = b - a, ul = (za ? ULOZENIE : 0) + (zb ? ULOZENIE : 0); if (sv < SPAN) continue; const dl = Math.max(NAJKRATSI, Math.ceil((sv + ul) / MODUL - 1e-6) * MODUL); if (dl > NAJDLHSI) dlhe++; const od = za === zb ? (a + b - dl) / 2 : za ? b - dl : a; nosniky.push({A: von(od, k), B: von(od + dl, k), L: dl, svetlost: Math.round(sv)}); vlozky += Math.ceil(sv / VLOZKA - 1e-6); } }
  return {nosniky, vlozky, dlhe};
}
export const SDOSKA = {
  typ: 'sdoska', pred: 'sd', meno: 'stropná doska', coho: 'stropnej dosky', druhy: [['sdoska', 'murované stropy', 'Stavba', 'sdoska']],
  platny(p) {
    if (!Array.isArray(p.body) || p.body.length < 3 || !p.body.every(bod) || Math.abs(plocha(p.body)) < NAJMENEJ * NAJMENEJ) return false; const z = SDOSKA0[p.d === 'ker' ? 'ker' : 'zb']; p.d = z.d;
    p.v = cislo(p.v, 50, 1000, z.v); p.vs = cislo(p.vs, 0, 1e5, 2800); p.u = Number.isFinite(p.u) ? poluhol(p.u) : 0; if (!/^C\d+\/\d+$/.test(p.c)) p.c = z.c; if (!Number.isFinite(p.od) || !p.od) delete p.od; if (p.d === 'ker') { p.nad = cislo(p.nad, 30, 200, z.nad); p.roz = cislo(p.roz, 300, 1000, z.roz); } else { delete p.nad; delete p.roz; } if (p.ven || p.d === 'ker') p.ven = platnaVystuz({...z.ven, ...p.ven}); else delete p.ven; return true;
  },
  body: p => p.body, otoc: (p, a) => { p.u = poluhol(p.u + a); }, zrkadli: (p, f) => { p.u = poluhol(uholPo(p.u, f)); },
  telesa: (prvky, zPod) => prvky.filter(p => p.typ === 'sdoska').map(p => { const [z0, z1] = vyskyDosky(p, prvky).map(z => zPod(p.pd) + z); return {w: p, id: p.id, druh: 'sdoska', mat: 'beton', B: p.body, z0, z1, sam: true, diery: otvoryDosky(p, prvky), casti: castiDosky(p, prvky).map(B => ({B, z0, z1}))}; }),
  kontrola: m => m.prvky.filter(p => p.typ === 'sdoska').flatMap(p => { const N = poleNosnikov(p, m.prvky), zac = 'Strop ' + cisloPrvku(p) + ': '; return N.dlhe ? [{ids: [p.id], text: zac + 'rozpätie je väčšie, než na aké sa keramické nosníky vyrábajú (nosník najviac 8 250 mm)'}] : []; }),
};
