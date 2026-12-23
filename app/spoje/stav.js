// Spoje na obrazovke: posledný výsledok výpočtu a ponuka – bledé značky, ktoré Enter položí, vymení, zmení alebo zmaže. Model mení len cez stav.zmen; jedna akcia = jeden krok späť, aj Enter na 23 miestach.
//   Starý výsledok ostane, kým nie je nový (nič nebliká); čo používateľ práve položil, je vo výsledku hneď. Návrhy (A) nič nemažú, len doplnia bledo, čo chýba; hocičo iné ako Enter ponuku zahodí.
//   ponuka {druh: 'rovnake' | 'navrhy' | 'vymena' | 'uprava' | 'zmaz', text(n), kod?, polozky: [{kl, miesto | spoj, kod}…], vynechane: Set kl} · značka na ploche {kl, id (spoja) | miesto, kod | null (miesto bez spoja), cislo, pd, i, x, y, z, uhol, stav: 'plny' | 'bledy' | 'nie' (vynechaná) | 'bez', zle}
// Vlastník: tento súbor; zvonka VELKOST (mm), stavSpojov({stav, zobrazenie}) → {st (zapnute, navrhy, bez, rozostup, miesto), nastav(zmena), V(), hotovo() (výsledok patrí k terajšiemu modelu), detail(kód), skus(id miesta alebo spoja, detail) → osadenie | null (kým príde), skusDreva({k, b}, detail) → {miesto, …osadenie} | null, velkosti(id, detail) → [{d, preco}] | null, najdiVelkost(id | {k, b}, detail, poradie) → sľub prvej, ktorá sadne, drz() → pusti (okno, ktoré výsledok potrebuje), pripravene() → sľub, že je spočítané, znacky(), cislo() (mení sa s nimi), dielyZnacky(značka), dreva(značka | odkazy) → [id prvku…] (na zvýraznenie), popis(kl), ponuka() → {text, kod, n, zle: [[dôvod, počet]…], stala (návrhy A – platia, len keď nie je značka v ruke)} | null, prepni(kl), potvrd(lenVyslovna?), zahod() (výslovnú ponuku), zrus() (Esc: ponuka, krúžky, návrhy),
//   poloz(miesto, kód, {s, rad, novy}), polozNaDreva(odkazy, bod, kód, {s, rad, novy}), navrhy(kód), vymen(ids, kód), uprav(ids, fn, bezPonuky?), zmenKod(kód, fn), zmenVybrate(ids, fn), zmaz(ids), netreba(miesto | id spoja), naZmenu(f) → odhlásenie, chyba(), zavri()}.
import {vytvorSluzbu} from './sluzba.js';
import {zvyky, zapamataj} from './zvyky.js';
import {polohy, navrhy} from './polohy.js';
import {rovnake, rovnakeSpoje, naUrovni, uroven} from './hladanie.js';
import {detail, pridaj, zmen as zmenDetail, variant} from './detaily.js';
import {rozlis} from './znacky.js';
import {sMenom} from './novy.js';
import {novySpoj} from '../model/spoj.js';
import {noveId} from '../projekt/model.js';
import {zmazVybrate} from '../model/zmazanie.js';
import {rozostupZapnuty, zapniRozostup} from '../spolocne/skratky.js';

export const VELKOST = 240;      // mm v modeli: taká veľká je značka – bližšie k sebe dve nie sú
const POKOJ = 600;      // ms od poslednej zmeny modelu, kým sa spoje spočítajú v pozadí
const sklon = (n, jeden, dva, vela) => n === 1 ? jeden : n > 1 && n < 5 ? dva : vela, rovnakych = n => 'aj na ' + n + ' ' + (n === 1 ? 'rovnakom' : 'rovnakých');
const osadenie = ({diely = [], n = 1, s, body, preco = ''}) => ({diely, n, preco, ...(s ? {s} : {}), ...(body ? {body} : {})});

export function stavSpojov({stav, zobrazenie: Z}) {
  const S = stav.plocha, posluchaci = [], SK = new Map(), st = {zapnute: false, navrhy: false, bez: false, rozostup: rozostupZapnuty(), miesto: null};
  let V = null, sluzba = null, drzi = 0, stare = true, pyta = 0, prislo = 0, koniec = false, vlastna = false, chyba = '', pon = null, znacky = null, vsetky = null, cislo = 0, casovac = 0; const vynechaneNavrhy = new Set();
  const m = () => S.p.model, D = kod => detail(m(), kod), kody = () => new Map(m().prvky.filter(p => p.typ === 'spoj').map(p => [p.id, p.kod])), miesto = id => V && V.miesta.find(g => g.id === id);
  const zabudni = () => { znacky = vsetky = null; cislo++; }, ozvi = () => { zabudni(); posluchaci.slice().forEach(f => f()); };
  const zmen = fn => { vlastna = true; try { stav.zmen(fn); } finally { vlastna = false; } };

  // ── výpočet: hneď, keď je čo ukázať (režim Spoje, spoje v modeli alebo okno, ktoré ho potrebuje); inak v pozadí po chvíli pokoja, aby boli značky pri prepnutí na Spoje pripravené (23. 12. používateľ: „zobrazili sa s menším oneskorením“)
  const treba = () => st.zapnute || drzi > 0 || m().prvky.some(p => p.typ === 'spoj');
  function prepocitaj() { stare = true; clearTimeout(casovac); if (koniec) return; if (treba()) spocitaj(); else casovac = setTimeout(spocitaj, POKOJ); }
  function spocitaj() {
    stare = false; sluzba = sluzba || vytvorSluzbu(); const i = ++pyta;
    sluzba.prepocitaj(m(), zvyky()).then(v => { if (!v || koniec) return; prislo = i; for (const [id, r] of Object.entries(v.spoje)) if (!r.o && r.preco && V && V.spoje[id]) r.popis = V.spoje[id].popis; V = v; SK.clear(); chyba = ''; if (pon) { pon.polozky = pon.polozky.filter(x => x.spoj || miesto(x.miesto)); skusVsetky(pon); } if (st.miesto && !miesto(st.miesto)) st.miesto = null; ozvi(); }, () => { if (koniec) return; stare = true; chyba = 'Spoje sa nepodarilo spočítať.'; ozvi(); });
  }
  const odhlas = S.naZmenu(() => { if (!vlastna) pon = null; zabudni(); prepocitaj(); }); Z.naZmenu(zabudni);
  // ako by detail na mieste (alebo na mieste spoja) sadol; kým odpoveď nepríde, null – po nej sa ozve
  function skusaj(ids, d) {
    const k = typeof d === 'string' ? d : JSON.stringify(d), M = SK.get(k) || SK.set(k, new Map()).get(k), N = ids.filter(id => !M.has(id)); if (!N.length || !sluzba) return M; N.forEach(id => M.set(id, null));
    sluzba.skus(N, d).then(L => { if (koniec || SK.get(k) !== M) return; L.forEach(r => M.set(r.id, osadenie(r))); ozvi(); }, () => {}); return M;
  }
  const skus = (id, d) => skusaj([id], d).get(id) || null;
  // odpoveď výpočtu na otázku, ktorá sa pýta pri každom prekreslení (veľkosti dielu, drevá ukázané ručne): pýta sa raz, kým sa model nezmení
  const raz = (co, kluc, f) => { const k = co + JSON.stringify(kluc); if (!SK.has(k)) { SK.set(k, null); if (sluzba) f().then(r => { if (koniec || !SK.has(k)) return; SK.set(k, r); ozvi(); }, () => {}); } return SK.get(k); };
  const velkosti = (ciel, d) => typeof ciel === 'string' ? raz('v', [ciel, d.v, d.tvar, d.kov], () => sluzba.velkosti(ciel, d)) : null, skusDreva = ({k, b}, d) => raz('d', [k, b, d], () => sluzba.miesto({k, b, detail: d}));
  const zmena = (x, d) => d && x.rad ? {...d, rad: {...d.rad, ...x.rad}} : x.kod;
  const osad = x => x.diely ? x : x.kod ? skus(x.spoj || x.miesto, zmena(x, D(x.kod))) : null, skusVsetky = p => { const G = new Map(); for (const x of p.polozky) if (!x.diely && x.kod && p.druh !== 'zmaz' && p.druh !== 'uprava') { const d = zmena(x, D(x.kod)), k = JSON.stringify(d); (G.get(k) || G.set(k, {d, ids: []}).get(k)).ids.push(x.spoj || x.miesto); } G.forEach(({d, ids}) => skusaj(ids, d)); };

  // ── zápis do modelu: nový spoj je hneď aj vo výsledku, výpočet ho o chvíľu potvrdí
  function vloz(M, {g, k, kod, s, rad, r}) {
    const id = noveId(M.prvky, 'j'); M.prvky.push({id, ...novySpoj({kod, k: k || g.k, b: g.c, n: g.druh, pd: g.pd || Z.podlazie().id, hl: Z.hladina().id, s, rad})}); if (!V) return;
    const d = D(kod), q = miesto(g.id), ur = g.kl ? uroven(g, d) : null; V.spoje[id] = {m: q ? g.id : null, popis: g.popis, kl: g.kl || null, ur, c: g.c, o: g.o || null, u: g.u || null, tvar: g.tvar || 'bod', ...osadenie(r || {})};
    if (q) { q.spoje.push(id); q.chyba = ur === 'd' || ur === 'h' ? q.chyba.filter(x => x !== ur) : []; q.navrh = q.navrh.filter(x => { const y = D(x.kod); return y && q.chyba.includes(uroven(q, y)); }); }
  }
  function prijmi(M, L) { const nove = new Map(); for (const x of L) { const g = miesto(x.miesto); if (!g) continue; const k = x.novy && JSON.stringify(x.novy); if (k && !nove.has(k)) nove.set(k, pridaj(M, x.novy)); vloz(M, {g, kod: k ? nove.get(k) : x.kod, s: x.s0, rad: x.rad, r: osad(x)}); } }
  const zmenSpoje = (M, ids, fn) => { const I = new Set(ids); M.prvky.forEach(p => { if (p.typ === 'spoj' && I.has(p.id)) fn(p); }); };

  // ── ponuka
  //   (vždy len na jednom podlaží – čo nie je vidno, sa nemení)
  const tuNavrhy = kod => navrhy(V, kod).filter(x => miesto(x.miesto).pd === Z.podlazie().id), navrhyPonuka = () => vsetky || (vsetky = {druh: 'navrhy', stala: true, vynechane: vynechaneNavrhy, polozky: tuNavrhy(), text: n => n + ' ' + sklon(n, 'návrh', 'návrhy', 'návrhov'), uloz: prijmi, po: () => { st.navrhy = false; }});
  const ponuka = () => pon || (V && st.zapnute && st.navrhy ? navrhyPonuka() : null);
  function ponukni(p) { pon = p.polozky.length ? {vynechane: new Set(), ...p} : null; if (pon) skusVsetky(pon); ozvi(); }
  const zostava = p => p.polozky.filter(x => !p.vynechane.has(x.kl)), naSpoje = (ids, kod = null) => { const K = kody(); return ids.map(id => ({kl: id, spoj: id, kod: kod || K.get(id)})); };
  // spoje s tým istým kódom na rovnakých miestach, ktoré medzi nimi ešte nie sú
  const dalsie = ids => { if (!V) return []; const pd = new Set(m().prvky.filter(p => ids.includes(p.id)).map(p => p.pd)), P = m().prvky.filter(p => pd.has(p.pd)); return [...new Set(ids.flatMap(id => rovnakeSpoje(V, P, id)))].filter(id => !ids.includes(id)); };

  // položí detail na miesto a ponúkne rovnaké miesta; na obsadené sa pridá (nič nemaže), ten istý druhýkrát nie
  function poloz(g, kod, {s, rad, novy} = {}) {
    const d = novy || D(kod), K = kody(), tu = naUrovni(V, g, d).map(id => K.get(id)), iny = !g.navrh.some(x => x.kod === kod), nauc = () => { if (iny) zapamataj(g.kl, uroven(g, d), d, rad); };
    const L = rovnake(V, g.id, d, x => tu.length > 0 && !x.spoje.some(id => K.get(id) === kod) && x.spoje.some(id => tu.includes(K.get(id)))).filter(id => miesto(id).pd === g.pd);
    if (!tu.includes(kod)) { const r = skus(g.id, novy || zmena({rad, kod}, d)); pon = null; zmen(M => { if (novy) kod = pridaj(M, novy); vloz(M, {g, kod, s, rad, r}); }); }
    if (!L.length) { nauc(); return ozvi(); } ponukni({druh: 'rovnake', kod, polozky: L.map(id => ({kl: 'm:' + id + ':' + kod, miesto: id, kod, rad, s0: s})), text: rovnakych, uloz: prijmi, po: nauc});
  }
  // drevá ukázané dvoma klikmi: miesto dopočíta výpočet; keď sa nedotýkajú, spoj ostane tam, kam klikol, a povie prečo nesedí
  async function polozNaDreva(k, bod, kod, {s, rad, novy} = {}) {
    if (!sluzba) return; const r = await sluzba.miesto({k, b: bod, detail: novy || kod, s}).catch(() => null); if (koniec) return; const g = r && r.miesto, doma = g && miesto(g.id); if (doma) return poloz(doma, kod, {s, rad, novy});
    pon = null; zmen(M => { if (novy) kod = pridaj(M, novy); vloz(M, {g: g || {id: null, c: bod, popis: ''}, k, kod, s, rad, r: r || {}}); }); ozvi();
  }
  function vymen(ids, kod) {
    const L = naSpoje(ids, kod).filter(x => kody().get(x.spoj) !== kod); if (!L.length) return false; const stary = [...new Set(L.map(x => kody().get(x.spoj)))], zvysok = dalsie(L.map(x => x.spoj)), bod = D(kod).tvar !== 'dlzka';
    const uloz = (M, X) => { zmenSpoje(M, X.map(x => x.spoj), p => { p.kod = kod; if (bod) delete p.rad; }); if (V) for (const x of X) if (V.spoje[x.spoj]) Object.assign(V.spoje[x.spoj], osad(x) || {}); }, po = X => { for (const x of X) { const r = V.spoje[x.spoj], g = r && miesto(r.m); if (g) zapamataj(g.kl, uroven(g, D(kod)), D(kod)); } };
    ponukni({druh: 'vymena', kod, polozky: L, text: n => (n === 1 ? '' : n + '× ') + (stary.length === 1 ? stary[0] : 'spoj') + ' → ' + kod, uloz, po(X) { po(X); if (zvysok.length) ponukni({druh: 'vymena', kod, polozky: naSpoje(zvysok, kod), text: rovnakych, uloz, po}); }}); return true;
  }
  // zmena vybratých hneď, na rovnaké po Entri
  function uprav(ids, fn, bezPonuky = false) { const L = bezPonuky ? [] : dalsie(ids); pon = null; zmen(M => zmenSpoje(M, ids, fn)); ponukni({druh: 'uprava', polozky: naSpoje(L), text: rovnakych, uloz: (M, X) => zmenSpoje(M, X.map(x => x.spoj), fn)}); }
  function zmaz(ids) { const spoje = kody(), L = ids.every(id => spoje.has(id)) ? dalsie(ids) : []; pon = null; zmen(M => zmazVybrate(M, new Set(ids))); ponukni({druh: 'zmaz', polozky: naSpoje(L), text: n => 'zmazať aj ' + n + ' ' + sklon(n, 'rovnaký', 'rovnaké', 'rovnakých'), uloz: (M, X) => zmazVybrate(M, new Set(X.map(x => x.spoj)))}); }
  function zmenVybrate(ids, fn) { const kod = kody().get(ids[0]), L = dalsie(ids); let novy = kod; pon = null; zmen(M => { novy = variant(M, kod, sMenom(fn)); zmenSpoje(M, ids, p => { p.kod = novy; }); }); if (novy !== kod) ponukni({druh: 'vymena', kod: novy, polozky: naSpoje(L, novy), text: rovnakych, uloz: (M, X) => zmenSpoje(M, X.map(x => x.spoj), p => { p.kod = novy; })}); return novy; }
  // miesto, kde spoj netreba: jeho spoje preč a appka sa naň (ani na rovnaké) nepýta
  function netreba(id) { const g = miesto(id) || miesto((V && V.spoje[id] || {}).m); if (!g) return; pon = null; const I = new Set(g.spoje); zmen(M => { zmazVybrate(M, I); M.netreba = [...(M.netreba || []), g.k.slice()]; }); g.netreba = true; g.spoje = []; g.navrh = []; zapamataj(g.kl, null, null); st.miesto = null; ozvi(); }

  // ── čo je na ploche
  function vsetkyZnacky() {
    if (znacky || !V) return znacky || []; const P = new Map(m().prvky.filter(p => p.typ === 'spoj').map(p => [p.id, p])), p = ponuka(), M = new Map(V.miesta.map(g => [g.id, g])), X = new Map(p ? p.polozky.filter(x => x.spoj).map(x => [x.spoj, x]) : []), B = p ? p.polozky.filter(x => !x.spoj) : [], poKl = new Map(B.map(x => [x.kl, x]));
    const cisla = rozlis([...new Set([...[...P.values()].map(q => q.kod), ...(p ? p.polozky.map(x => x.kod) : [])])].sort().map(D).filter(Boolean)), nie = kl => p && p.vynechane.has(kl);
    znacky = polohy(V, [...P.values()], {velkost: VELKOST, rozostup: st.rozostup, blede: B.map(x => ({kl: x.kl, miesto: x.miesto, kod: x.kod, body: (osad(x) || {}).body}))}).map(q => { const x = q.id ? X.get(q.id) : poKl.get(q.kl), meni = x && !nie(x.kl), kod = q.id && !(meni && p.druh === 'vymena') ? q.kod : x.kod, r = q.id && !(meni && p.druh === 'vymena') ? V.spoje[q.id] : osad(x);
      return {...q, kl: q.kl || q.id, kod, cislo: cisla.get(kod) || '', pd: q.id ? P.get(q.id).pd : M.get(q.miesto).pd, ...(q.id ? {hl: P.get(q.id).hl} : {}), stav: q.id ? (meni ? 'bledy' : 'plny') : meni ? 'bledy' : 'nie', zle: !!(r && r.preco)}; });
    if (st.bez) for (const g of V.miesta) if (!g.tiche && !g.spoje.length && !B.some(x => x.miesto === g.id)) znacky.push({kl: 'b:' + g.id, miesto: g.id, kod: null, cislo: '', pd: g.pd, i: 0, x: g.c[0], y: g.c[1], z: g.c[2], uhol: 0, stav: g.netreba ? 'nie' : 'bez', zle: false});
    return znacky;
  }
  // kovanie značky (3D): položené z výsledku, bledé z ponuky
  function dielyZnacky(q) { const p = ponuka(), x = p && p.polozky.find(y => y.kl === q.kl), r = x && q.stav === 'bledy' && p.druh !== 'zmaz' && p.druh !== 'uprava' ? osad(x) : q.id ? V.spoje[q.id] : null; return r ? r.diely : []; }
  function popis(kl) { const q = vsetkyZnacky().find(x => x.kl === kl); if (!q) return ''; const p = ponuka(), x = p && p.polozky.find(y => y.kl === kl), r = q.id ? V.spoje[q.id] : null, o = q.stav === 'bledy' && x ? osad(x) || r : r, g = r || miesto(q.miesto); return [g.popis, q.kod, o && o.preco].filter(Boolean).join(' · '); }

  // prvky, ktoré spoj drží: kus pomúrnice sám, z ostatných celý prvok (kus väzby ani stojka sa samé zvýrazniť nedajú)
  const dreva = q => { const k = Array.isArray(q) ? q : q.id ? (m().prvky.find(p => p.id === q.id) || {k: []}).k : (miesto(q.miesto) || {k: []}).k; return [...new Set(k.map(r => /:m\d+$/.test(r) ? r : r.split(':')[0]))]; };

  prepocitaj();
  return {
    st, V: () => V, hotovo: () => !stare && prislo === pyta, dreva, detail: D, skus, skusDreva, velkosti, znacky: vsetkyZnacky, cislo: () => cislo, dielyZnacky, popis, poloz, polozNaDreva, vymen, uprav, zmaz, zmenVybrate, netreba, chyba: () => chyba, naZmenu(f) { posluchaci.push(f); return () => { const i = posluchaci.indexOf(f); if (i >= 0) posluchaci.splice(i, 1); }; },
    async najdiVelkost(ciel, d, poradie) { const L = typeof ciel === 'string' && sluzba ? await sluzba.velkosti(ciel, d).catch(() => []) : []; return poradie.find(id => L.some(x => x.d === id && !x.preco)) || poradie[0]; },
    nastav(x) { if (x.rozostup != null) zapniRozostup(x.rozostup); if (x.navrhy) { vynechaneNavrhy.clear(); pon = null; } if (x.bez || x.zapnute === false) pon = null; Object.assign(st, x); if (stare) prepocitaj(); ozvi(); },
    pripravene: () => !treba() || (!stare && prislo === pyta) ? Promise.resolve() : new Promise(ok => { const f = () => { if (chyba || (!stare && prislo === pyta)) { posluchaci.splice(posluchaci.indexOf(f), 1); ok(); } }; posluchaci.push(f); }),
    drz() { drzi++; if (stare) prepocitaj(); let raz = true; return () => { if (raz) { raz = false; drzi--; } }; },
    zmenKod(kod, fn) { pon = null; zmen(M => zmenDetail(M, kod, sMenom(fn))); ozvi(); },
    ponuka() { const p = ponuka(); if (!p) return null; const L = zostava(p), Z1 = new Map(); for (const x of L) { const r = p.druh === 'zmaz' || p.druh === 'uprava' ? null : osad(x); if (r && r.preco) Z1.set(r.preco, (Z1.get(r.preco) || 0) + 1); } return {text: p.text(L.length), kod: p.kod || null, n: L.length, zle: [...Z1].sort((a, b) => b[1] - a[1]), stala: !!p.stala}; },
    navrhy(kod) { ponukni({druh: 'navrhy', kod, polozky: tuNavrhy(kod), text: n => kod + ' na ' + n + ' ' + (n === 1 ? 'mieste' : 'miestach'), uloz: prijmi}); },
    prepni(kl) { const p = ponuka(); if (!p || !p.polozky.some(x => x.kl === kl)) return false; if (!p.vynechane.delete(kl)) p.vynechane.add(kl); ozvi(); return true; },
    potvrd(lenVyslovna = false) { const p = lenVyslovna ? pon : ponuka(); if (!p) return false; const L = zostava(p); pon = null; if (L.length) { zmen(M => p.uloz(M, L)); if (p.po) p.po(L); } ozvi(); return true; },
    zahod() { if (!pon) return false; pon = null; ozvi(); return true; },
    zrus() { if (pon) pon = null; else if (st.bez) { st.bez = false; st.miesto = null; } else if (st.navrhy && st.zapnute) st.navrhy = false; else return false; ozvi(); return true; },
    zavri() { koniec = true; clearTimeout(casovac); odhlas(); if (sluzba) sluzba.zavri(); },
  };
}
