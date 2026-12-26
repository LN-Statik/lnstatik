// Čo sa dá s výkresmi spraviť (okrem ťahania myšou a kreslenia): vložiť pohľad, detail a tabuľku, zmeniť pohľad, kopírovať, zmazať, zarovnať, listy pridať, premenovať, presunúť. Každá akcia = jeden krok späť.
// Vlastník: tento súbor; zvonka akcie(A) → {…}; A = priestor výkresov (vykresy.js); dalsiePismeno(V) → voľné písmeno detailu.
import {novyList, kopiaListu, NAJ_OZNACENIE, zmenFormat, noveId, JEDNOTKA, MIERKY, PREDVOLENE} from '../model/vykresy/udaje.js';
import {vyrezPohladu, zmenMierku, posunPohlad} from '../model/vykresy/pohlad.js';
import {navrhMiesta, miestoTabulky, doRadov, NAZOV} from '../model/vykresy/miesto.js';
import {roznePlochy} from '../model/vykresy/doskyListu.js';
import {tvaryTabulky} from '../model/vykresy/tabulka.js';
import {popisPohladu, rozostup} from '../model/vykresy/popisyListu.js';
import {jeKresba} from '../model/kresba.js';
import {upravKotu, rad} from '../model/koty.js';

const r2 = v => Math.round(v * 100) / 100, PISMENA = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', DETAIL_MM = 70, KOPIA = [10, -10], MIERKA_DOSIEK = 50;      // mm: ako veľký je nový detail na papieri; o koľko sa odsunie kópia na tom istom liste; nákres dosiek 1 : 50
export const DETAIL = {najmensi: 5};
let schranka = null;      // odložené prvky (Ctrl + C) – platí aj po prepnutí listu
// písmeno ďalšieho detailu: prvé voľné z A, B … Z, A1, B1 …
export function dalsiePismeno(V) { const je = new Set(V.listy.flatMap(l => l.prvky).filter(p => p.det).map(p => p.det.p)); for (let i = 0; ; i++) { const x = [...PISMENA].map(z => z + (i || '')).find(z => !je.has(z)); if (x) return x; } }

export function akcie(A) {
  const pohlady = l => l.prvky.filter(p => p.typ === 'pohlad'), posledny = () => pohlady(A.l()).pop();
  // umiestni pohľad v so stredom výrezu na papieri v bode stred
  const naStred = (v, G, [x, y]) => { const c = vyrezPohladu(G, v); v.o = [r2(x - (c[0] + c[2]) / 2 / v.m), r2(y - (c[1] + c[3]) / 2 / v.m)]; };
  // vybraté prvky aj s kresbou, ktorá je na vybratých pohľadoch (kópie)
  const sKresbou = (l, ids) => { const S = new Set(ids); return JSON.parse(JSON.stringify(l.prvky.filter(p => S.has(p.id) || (jeKresba(p) && p.pd && S.has(p.pd))))); };
  const naList = (det, z, list, vlastny) => { det.z = z; if (list === vlastny) delete det.l; else det.l = list; };
  // pridá prvky L z listu odkial do listu l pod novými id → Map(staré id → nové); kresba bez svojho pohľadu sa nevloží, detail si pamätá list pôvodného pohľadu a kópia detailu dostane ďalšie písmeno
  function vlozDo(V, l, L, odkial, presun = false) {
    const nov = new Map(), je = new Set(L.map(p => p.id)); for (const p of L) { if (jeKresba(p) && p.pd && !je.has(p.pd) && l.id !== odkial) continue; const id = noveId(l.prvky, /^[a-z]+/.exec(p.id)[0]); nov.set(p.id, id); p.id = id; l.prvky.push(p); }
    for (const p of L) { if (jeKresba(p) && nov.has(p.pd)) p.pd = nov.get(p.pd); if (p.det) { const spolu = nov.has(p.det.z) && !p.det.l; naList(p.det, spolu ? nov.get(p.det.z) : p.det.z, spolu ? l.id : p.det.l || odkial, l.id); if (!spolu && !presun) p.det.p = dalsiePismeno(V); } } return nov;
  }
  const B = {
    vlozPohlad(co, pevna = null) {
      const z = posledny(), v = {typ: 'pohlad', o: [0, 0], m: 50, c: null, skry: ['pomocna'], styl: z ? z.styl : 'cb', n: null, ...co}; let G = A.G(v); if (G.chyba) { A.hlas(G.chyba); return null; }
      if (co.koty == null && G.x && G.x.p.typ === 'stena') { v.koty = true; if (G.x.von < 0) { v.obrat = true; G = A.G(v); } }      // drevená stena sa kótuje a vidno ju zvnútra ako na výrobnom výkrese
      // kóty pohľadu zaberú na papieri miesto podľa mierky, preto sa miesto hľadá dvakrát
      const c = vyrezPohladu(G, v), miesto = () => navrhMiesta({l: A.l(), vrstvy: A.vrstvy(), s: c[2] - c[0], v: c[3] - c[1], pevna, okolo: A.okolieKot(v)}); v.m = miesto().m; const {m, stred} = miesto(); v.m = m; naStred(v, G, stred); let id = null; A.zmen(l => { id = noveId(l.prvky, 'v'); l.prvky.push({id, ...v}); }); A.vyber([id]); return id;
    },
    // detail: tá istá rovina ako pôvodný pohľad, len výrez c a väčšia mierka; písmeno sa dá samo
    vlozDetail(v, c, kruh) {
      const p = dalsiePismeno(A.V()), naj = Math.max(c[2] - c[0], c[3] - c[1]) / DETAIL_MM, m = MIERKY.filter(x => x >= naj - 1e-6 && x < v.m)[0] || Math.max(1, Math.round(v.m / 2));
      const {id, o, posl, det, koty, kn, ...zdroj} = JSON.parse(JSON.stringify(v)); return B.vlozPohlad({...zdroj, c: c.map(Math.round), kruh: kruh || undefined, n: null, det: {z: v.id, p}}, m);
    },
    // každé rôzne označenie prvku na pohľade raz, vedľa pohľadu a bez prekrytia
    popisatPohlad(id) { const v = A.prvok(id), P = v ? popisPohladu({Z: A.Z(), V: A.V(), l: A.l(), vrstvy: A.vrstvy(), v, mierka: A.volby.styl.mierka}) : []; if (!P.length) return A.hlas('Na pohľade nie je čo popísať – všetko už popis má.'); const ids = []; A.zmen(l => P.forEach(p => { const n = noveId(l.prvky, 'k'); l.prvky.push({id: n, ...p}); ids.push(n); })); A.vyber(ids); },
    rozostupPopisy() { A.zmen(l => { rozostup({V: A.V(), l, vrstvy: A.vrstvy()}); }); },
    // celé opláštenie na nové listy (jeden krok späť): každá plocha raz s kótami a sponkami, výkaz a rezný plán
    vlozOplastenie() {
      const Z = A.Z(), P = roznePlochy(Z), pec = A.vrstvy().find(w => w.typ === 'peciatka'), m = MIERKA_DOSIEK, k = PREDVOLENE.rozKot, dole = k * 2; if (!P.length) return A.hlas('V modeli zatiaľ nie sú žiadne dosky.'); let prvy = null;
      const veci = [...P.map(p => { const p1 = {typ: 'pohlad', o: [0, 0], m, c: null, skry: [], styl: 'cb', n: null, druh: 'prvok', prvok: p.id, dosky: p.strana, koty: true}, G = A.G(p1), c = vyrezPohladu(G, p1), [s, v] = [(c[2] - c[0]) / m, (c[3] - c[1]) / m]; return {s: s + 2 * k, v: v + dole + (G.retaze.hore.length ? k : 0) + NAZOV, daj: (x, y) => { naStred(p1, G, [x + 2 * k + s / 2, y + dole + v / 2]); return p1; }}; }),
        ...['dosky', 'rezny'].map(druh => { const t = {typ: 'tabulka', druh, pd: null}, {s, v} = tvaryTabulky(Z, A.V(), t); return {s, v, daj: (x, y) => ({...t, x: r2(x), y: r2(y + v)})}; })];
      A.zmenV(V => doRadov(A.l(), pec && pec.ram, veci).forEach((L, i) => { const l = novyList(V, A.l()); l.n = 'Opláštenie' + (i ? ' ' + (i + 1) : ''); prvy = prvy || l.id; V.listy.push(l); for (const {i, x, y} of L) { const p = veci[i].daj(x, y); l.prvky.push({id: noveId(l.prvky, p.typ === 'pohlad' ? 'v' : 'b'), ...p}); } })); A.prepni(prvy);
    },
    vlozTabulku(druh) { const t = {typ: 'tabulka', druh, pd: null}, {s, v} = tvaryTabulky(A.Z(), A.V(), t), [x, y] = miestoTabulky({l: A.l(), vrstvy: A.vrstvy(), s, v}); let id = null; A.zmen(l => { id = noveId(l.prvky, 'b'); l.prvky.push({id, ...t, x: r2(x), y: r2(y)}); }); A.vyber([id]); },
    // zmena vybratých prvkov (panel): fn(prvok, list, geometria pohľadu)
    uprav(ids, fn) { const S = new Set(ids); A.zmen(l => l.prvky.filter(p => S.has(p.id)).forEach(p => fn(p, l, p.typ === 'pohlad' ? A.G(p) : null))); },
    mierka(ids, m) { B.uprav(ids, (p, l, G) => zmenMierku(l, p, m, G)); },
    posun(l, ids, [dx, dy]) {      // posunie prvky listu o mm; kresba viazaná na posúvaný pohľad ide s ním
      const S = new Set(ids), koty = new Set(); for (const p of l.prvky) { if (!S.has(p.id)) continue; if (p.typ === 'pohlad') { posunPohlad(p, [dx, dy]); if (p.posl) p.posl = p.posl.map((q, i) => q + (i % 2 ? dy : dx)); } else if (p.typ === 'tabulka') { p.x = r2(p.x + dx); p.y = r2(p.y + dy); }
        else if (jeKresba(p)) { if (p.pd && S.has(p.pd)) continue; const v = p.pd && l.prvky.find(q => q.id === p.pd), k = v ? v.m : JEDNOTKA, g = ([x, y]) => [Math.round(x + dx * k), Math.round(y + dy * k)];
          if (p.typ === 'kota') { if (!koty.has(p.id)) { rad(l.prvky, p.id).forEach(i => koty.add(i)); upravKotu(l.prvky, p.id, 2, g(p.body[2])); } continue; }      // kóta meria stále to isté, posunie sa len jej čiara (celá reťaz raz)
          if (p.s) p.s = g(p.s); if (p.body) p.body = p.body.map(g); if (p.diery) p.diery = p.diery.map(B => B.map(g)); delete p.kl; } } },
    // kópie prvkov (aj s kresbou na nich) v liste l na tom istom mieste → id kópií v poradí ids; list je rozpracovaný (náhľad aj uloženie)
    zdvoj(l, ids) { const nov = vlozDo(A.V(), l, sKresbou(l, ids), l.id); return ids.map(i => nov.get(i)).filter(Boolean); },
    // Ctrl + C odloží vybraté (aj s kresbou na pohľadoch), Ctrl + V vloží na otvorený list – na iný list presne na to isté miesto
    odloz(ids) { const l = A.l(), L = sKresbou(l, ids); if (!L.length) return false; schranka = {list: l.id, ids, L: JSON.stringify(L)}; return true; },
    vloz() { if (!schranka) return false; let nov; const {list, ids, L} = schranka; A.zmen((l, V) => { nov = vlozDo(V, l, JSON.parse(L), list); if (l.id === list) B.posun(l, [...nov.values()], KOPIA); }); A.vyber(ids.map(i => nov.get(i)).filter(Boolean)); return true; },
    // presun na iný list: detaily, ktoré na presunuté pohľady ukazujú, si nový list zapamätajú
    presun(ids, idL) {
      const odkial = A.l().id; let nov; A.zmenV(V => { const l = V.listy.find(q => q.id === odkial), L = sKresbou(l, ids), S = new Set(L.map(p => p.id)); nov = vlozDo(V, V.listy.find(q => q.id === idL), L, odkial, true); l.prvky = l.prvky.filter(p => !S.has(p.id));
        for (const q of V.listy) for (const p of q.prvky) if (p.det && nov.has(p.det.z) && (p.det.l || q.id) === odkial) naList(p.det, nov.get(p.det.z), idL, q.id); }); A.prepni(idL); A.vyber(ids.map(i => nov.get(i)).filter(Boolean)); },
    zmaz(ids) { const S = new Set(ids); A.vyber([]); A.zmen(l => { if (S.has('peciatka')) l.pec = null; l.prvky = l.prvky.filter(p => !S.has(p.id) && !(jeKresba(p) && p.pd && S.has(p.pd))); }); },
    // zarovnanie vybratých: 'l' | 'sx' | 'p' | 'h' | 'sy' | 'd' podľa prvého vybratého
    zarovnaj(ids, ako) { const W = ids.map(i => A.vrstva(i)).filter(w => w && w.typ !== 'kresba' && w.typ !== 'peciatka'), f = {l: r => r[0], p: r => r[2], sx: r => (r[0] + r[2]) / 2, d: r => r[1], h: r => r[3], sy: r => (r[1] + r[3]) / 2}[ako], x = 'lpsx'.includes(ako); if (W.length < 2) return; const ciel = f(W[0].ram); A.zmen(l => { for (const w of W.slice(1)) { const o = ciel - f(w.ram); B.posun(l, [w.id], x ? [o, 0] : [0, o]); } }); },
    // ── listy
    novyList() { let id; A.zmenV(V => { const l = novyList(V, A.l()); id = l.id; V.listy.push(l); }); A.prepni(id); },
    kopiaListu(idL) { let id; A.zmenV(V => { const i = V.listy.findIndex(l => l.id === idL), k = kopiaListu(V, V.listy[i]); id = k.id; V.listy.splice(i + 1, 0, k); }); A.prepni(id); },
    zmazList(idL) { const L = A.V().listy, i = L.findIndex(l => l.id === idL), dalsi = L[i + 1] || L[i - 1]; A.zmenV(V => { V.listy = V.listy.filter(l => l.id !== idL); }); A.prepni(dalsi ? dalsi.id : null); },
    presunList(idL, kam) { A.zmenV(V => { const i = V.listy.findIndex(l => l.id === idL), [l] = V.listy.splice(i, 1); V.listy.splice(kam, 0, l); }); },
    oznacenieListu(idL, t) { A.zmenV(V => { V.listy.find(l => l.id === idL).oz = t.trim().slice(0, NAJ_OZNACENIE); }); },
    nazovListu(idL, n) { A.zmenV(V => { V.listy.find(l => l.id === idL).n = n.slice(0, 80); }); },
    format(f, s, v) { const stredy = new Map(A.vrstvy().map(w => [w.id, [(w.ram[0] + w.ram[2]) / 2, (w.ram[1] + w.ram[3]) / 2]])); A.zmen(l => zmenFormat(l, s, v, f, stredy)); A.cely(); },
  };
  return B;
}
