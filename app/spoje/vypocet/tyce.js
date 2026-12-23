// Kam idú skrutky, kotvy a svorníky: od hlavy cez jedno drevo do druhého. Stráži, že v druhom dreve držia (najmenej 6 priemerov) a netrčia z neho von.
//   Vstup je situácia S (kovanie.js; navyše body? = miesta na dotyku pri spoji po výške), výstup {diely: [{d, t, o: [x, y, z] (hlava), y (smer dnu), l (dĺžka)}…], preco ('' = sedí)}.
//   ako: 'bok' šikmo z boku prvého dreva (pri šikmom styku kolmo na druhé) · 'zhora' cez prvé do druhého · 'rovno' cez tenšie do hrubšieho.
// Vlastník: tento súbor (KNOW-HOW, časom na server); zvonka TYCE {tvar: (S, diel, n, ako) → {diely, preco}}.
import {skal, vekt, plus3, jedn} from './priestor.js';
import {chyba, dlzkaV, usek, vetaChyba} from './sedi.js';
import {menoKusu} from './miesta.js';
import {znak, opacna, posuny} from './plechy.js';

const DRZI = 6, KOTVA = 5, KOLMO = 0.35, VEDLA = 0.995, HROT = 3, UHLY = [45, 35, 25, 18, 12], MATICA = 20;      // × priemer: najmenej v druhom dreve, v murive; kosínus: bok kolmo na dotyk, drevá idú vedľa seba (skrutka 'rovno'); mm: o koľko smie trčať hrot; ° sklon skrutky z boku; mm: podložky s maticou
const malo = (k, drzi, hrubka) => { const x = (hrubka >= KOTVA * k.p ? Math.min(DRZI * k.p, hrubka - HROT) : DRZI * k.p) - drzi; return x > 1 ? x : 0; };      // v stojke alebo pomúrnici 45 skrutka Ø8 viac držať nemôže
const zaporne = v => [-v[0], -v[1], -v[2]], v = k => menoKusu(k, true);
const jeMurivo = k => k.skup === 'STENA' || k.skup === 'ZAKLAD';
const kratka = (co, k, drzi) => `${co} je krátka – na ${v(k)} drží len ${Math.max(0, Math.round(drzi))} mm`, trciVeta = (co, mm) => `${co} trčí ${Math.round(mm)} mm`;
const podiel = (n, i) => n === 1 ? 0.5 : 0.28 + 0.44 * i / (n - 1);      // rozdelenie po výške dotyku
// kde je na dotyku drevo oboch: [od, do] po smere t okolo stredu
function spolocne(S, t) { const a = usek(S.A, plus3(S.c, [S.n, 3]), t, 600), b = usek(S.B, plus3(S.c, [S.n, -3]), t, 600), r = [Math.max(a[0], b[0]), Math.min(a[1], b[1])]; return r[1] - r[0] > 5 ? r : [-10, 10]; }
// stred spoločného dreva v oboch smeroch dotyku (šikmá krokva sa dotýka len hranou – skrutka ide do stredu pomúrnice)
function stredDotyku(S) { let c = S.c; const kolmo = plus3(c, [S.n, -5]); for (const u of [jedn(Math.abs(S.n[2]) > 0.7 ? [S.a.u[0], S.a.u[1], 0] : vekt([0, 0, 1], S.n))]) { const r = usek(S.B, kolmo, u, 400), q = usek(S.A, plus3(c, [S.n, 5]), u, 400), a = Math.max(r[0], q[1] - q[0] > 1 ? q[0] : -Infinity), b = Math.min(r[1], q[1] - q[0] > 1 ? q[1] : Infinity); if (b - a > 1) c = plus3(c, [u, (a + b) / 2]); } return c; }

// najprv z boku prvého dreva, keď to nejde, z boku druhého (hore končí väzník na nárožnom, dole nárožný na väzníku)
function bok(S, k, n) { const x = zBoku(S, k, n); if (!x.preco) return x; const y = zBoku(opacna(S), k, n); return y.preco ? x : y; }
function zBoku(S, k, n) {
  const {a, c} = S, L = []; for (const r of a.R) { const s = [r[0], r[1], r[2]], q = -(skal(s, c) + r[3]), e = skal(s, S.n); if (Math.abs(skal(s, a.os)) > KOLMO || Math.abs(s[2]) > KOLMO || q < 0 || q > 260 || e < -KOLMO || e > VEDLA) continue; if (S.strana && znak(s, a) !== S.strana) continue; L.push({s, q, e}); }
  const sikme = L.filter(x => x.e > KOLMO), P = (sikme.length ? sikme : L).slice(0, 2), vysl = []; if (!P.length) return {diely: [], preco: 'skrutka sa nedá zaviesť z boku'};
  for (let i = 0; i < n; i++) { const {s, q, e} = P[i % P.length], t = jedn(vekt(S.n, s)), w = jedn(plus3(s, [S.n, -e])), sw = skal(s, w),      /* w = po líci druhého dreva k boku prvého */ r = spolocne(S, t), h = r[0] + (r[1] - r[0]) * podiel(n, i); let naj = null;
    for (const uhol of e > KOLMO ? [0] : UHLY) { const f = uhol * Math.PI / 180, dir = jedn(plus3([0, 0, 0], [S.n, -Math.cos(f)], [s, -Math.sin(f)])), ks = -skal(dir, s);
      for (const x of [0.5, 0.45, 0.55, 0.4, 0.6, 0.35, 0.65, 0.3, 0.7]) { const lam = k.l * x, P0 = plus3(c, [w, (q - lam * ks) / sw], [t, h]), dnu = dlzkaV(S.B, plus3(P0, [dir, 0.5]), dir), trci = k.l - lam - dnu, drzi = Math.min(k.l - lam, dnu), vA = Math.max(0, ...[0.02, 0.5, 0.96].map(j => chyba(S.A, plus3(P0, [dir, -lam * j - 1])))), cena = malo(k, drzi, dnu) + Math.max(0, trci - HROT) + Math.max(0, vA - 2 - S.d.d) * 50;
        if (!naj || cena < naj.cena - 0.01) naj = {cena, o: plus3(P0, [dir, -lam]), y: dir, preco: vA > 2 ? vetaChyba(vA, S.a) : trci > HROT ? trciVeta('skrutka', trci) : kratka('skrutka', S.b, drzi)}; if (!cena) break; } if (naj && !naj.cena) break; }
    vysl.push(naj); }
  return zhrn(vysl, k);
}
const zhrn = (V, k) => { const zle = V.reduce((p, x) => x.cena > p.cena ? x : p); return {diely: V.map(x => ({d: k.id, t: k.t, o: x.o, y: x.y, l: x.l || k.l})), preco: zle.cena > 0.5 ? zle.preco : ''}; };
// miesta na dotyku: po výške dané, inak rozdelené po výške (dĺžke) dotyku
function miesta(S, n, c) { if (S.body) return S.body; const t = Math.abs(S.n[2]) > 0.7 ? [S.a.u[0], S.a.u[1], 0] : [0, 0, 1]; if (n === 1) return [c]; const r = spolocne({...S, c}, t); return Array.from({length: n}, (_, i) => plus3(c, [t, r[0] + (r[1] - r[0]) * podiel(n, i)])); }
// od hlavy na vonkajšom líci jedného dreva cez neho do druhého
function cez(S, p, k, Z, D, smer, dnuSmie) { const g = S.d.d, dz = Z === S.A ? g + 0.5 : 0.5, dd = Z === S.A ? 0.5 : g + 0.5, l0 = dlzkaV(Z, plus3(p, [smer, -dz]), zaporne(smer)), lam = l0 && l0 + g, dnu = dlzkaV(D, plus3(p, [smer, dd]), smer), drzi = Math.min(k.l - lam, dnu), trci = dnuSmie ? 0 : k.l - lam - dnu; return {lam, dnu, drzi, cena: malo(k, drzi, dnu) + Math.max(0, trci - HROT) + (lam ? 0 : 300) + (dnu ? 0 : 300), trci, o: plus3(p, [smer, -lam]), y: smer}; }
function zhora(S, k, n) { const V = miesta(S, n, stredDotyku(S)).map(p => { const x = cez(S, p, k, S.A, S.B, zaporne(S.n), S.b.skup === 'DS'); return {...x, preco: !x.lam ? vetaChyba(1e4, S.a) : !x.dnu ? vetaChyba(1e4, S.b) : x.trci > HROT ? trciVeta('skrutka', x.trci) : kratka('skrutka', S.b, x.drzi)}; }); return zhrn(V, k); }
function rovno(S, k, n) {
  const w = jedn(vekt([0, 0, 1], S.n)), sirka = S.body ? S.d.r[0] / 2 - 20 : 0, V = miesta(S, n, S.c).map(p0 => { let naj = null; for (const po of posuny(sirka)) { const x = jedna(plus3(p0, [w, po])); if (!naj || x.cena < naj.cena) naj = x; if (!naj.cena) break; } return naj; });      // pri stene aj vedľa stredu – stojka tam nemusí byť v strede
  return zhrn(V, k); function jedna(p) { const x = cez(S, p, k, S.A, S.B, zaporne(S.n), false), y = cez(S, p, k, S.B, S.A, S.n, S.a.skup === 'DS'), z = x.cena <= y.cena ? x : y, [prve, druhe] = z === x ? [S.a, S.b] : [S.b, S.a], prazdne = z.lam ? z.dnu ? null : druhe : prve;
    return {...z, preco: prazdne ? (prazdne.skup === 'DS' ? `v ${prazdne.meno} tu nie je stojka` : vetaChyba(1e4, prazdne)) : z.trci > HROT ? trciVeta('skrutka', z.trci) : kratka('skrutka', druhe, z.drzi)}; }
}
const skrutka = (S, k, n, ako) => jeMurivo(S.b) ? {...(ako === 'bok' ? bok : zhora)(S, k, n), preco: 'skrutka v murive nedrží'} : (ako === 'zhora' ? zhora : ako === 'rovno' ? rovno : bok)(S, k, n);
// kotva cez prvé drevo do muriva alebo základu; závitová tyč sa reže na mieru
function kotva(S, k, n) {
  const V = miesta(S, n, stredDotyku(S)).map(p => { const l0 = dlzkaV(S.A, plus3(p, [S.n, S.d.d + 0.5]), S.n), lam = l0 && l0 + S.d.d, l = k.t === 'tyc' ? lam + 110 : k.l, drzi = Math.min(l - lam, dlzkaV(S.B, plus3(p, [S.n, -0.5]), zaporne(S.n))), cena = (lam ? 0 : 300) + Math.max(0, KOTVA * k.p - drzi); return {o: plus3(p, [S.n, lam]), y: zaporne(S.n), l, cena, preco: lam ? kratka('kotva', S.b, drzi) : vetaChyba(1e4, S.a)}; });
  const r = zhrn(V, k); return jeMurivo(S.b) ? r : {...r, preco: 'kotva patrí do muriva alebo základu'};
}
// svorník cez všetky drevá spoja
function svornik(S, k, n) {
  if (Math.abs(skal(S.a.os, S.n)) > 0.6) return {diely: [], preco: 'svorník nejde cez obe drevá'};
  const V = miesta(S, n, S.c).map(p => { const r = usek(S.vsetky, p, S.n, 1e4, S.d.d + 3), hrubka = r[1] - r[0], cena = Math.max(0, hrubka + MATICA - k.l); return {o: plus3(p, [S.n, r[1]]), y: zaporne(S.n), l: k.l, cena, preco: `svorník je krátky o ${Math.round(cena)} mm`}; }); return zhrn(V, k);
}
export const TYCE = {skrutka, kotva, svornik};
