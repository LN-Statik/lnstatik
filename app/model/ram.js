// Rám jednej drevenej steny (čistý výpočet v rovine steny): s = vzdialenosť po stene od bodu a, z = výška od spodku steny (mm). Pravidlá podľa výrobných výkresov – DREVODOM.md.
//   Poradie: konce (roh podľa rohySteny.js) → otvory (orámovanie podľa ramOtvoru.js: priebežné stĺpiky, krátke pod prekladom, preklad, priečky nad a pod otvorom) → kapsy nosníkov (stojky pod nosníkom po jeho šírke, vedľa neho priebežné, vrch steny sa preruší, len keď doň nosník zasahuje) → ručné stojky → styk s vnútornou stenou (rohySteny.js) → raster → skrátené stojky nad a pod otvorom → rozpery za pripojenou stenou.
//   Raster je kvôli doskám: v každej osi musí byť pod stykom dosiek drevo. Ak ju už kryje iná stojka (aspoň typ.uz na obe strany), ďalšia sa nepridá; keď stojke niečo prekáža, dosadne tesne vedľa.
//   Roh má prednosť pred rastrom (23. 12. používateľ: „tento roh je takto dobre?“ – os rastra v ňom z troch kusov spravila dva stĺpiky pri sebe a medzeru): os, ktorá padne do rohu, stojku nedostane; dosky sa tam nestykujú (kladenie.js – pás užší ako 300 na kraji steny nenechá).
//   Skladá sa vždy od začiatku rastra (aj delenie prahu a poradie pri styku); raster od konca = zrkadlený vstup aj výsledok, preto má zrkadlená stena presne zrkadlený rám.
//   Každý kus má stály kľúč (r5 = 5. os rastra, o1:kl = priebežná stojka vľavo pri otvore o1, ka1 = druhý kus rohu pri bode a…) – ručná úprava (bez = zrušené kusy, st = vlastné stojky) preto prežije zmenu dĺžky steny aj otvorov.
// Vlastník: tento súbor (KNOW-HOW, časom na server); zvonka osiRastra(typ, L0, L1, r0, smer) → [os], ramSteny(x) → {kusy: [{k, meno, s0, s1, z0, z1, B (obrys [s, z] – prah a vrch s výrezmi), sirka?, strana?}], chyby: [{o? (id otvoru), t (veta), info?}], zp, zv, polia: [{o (id otvoru), co: 'd' | 'h', s0, s1, z0, z1}] (miesto na krátke stojky pod a nad otvorom), oblasti: [{o, s0, s1}] (otvor aj s tým, čo ho drží, po bližší bok priebežných stojok)}, stykyKusov(L, M, min, od) → miesta stykov, obratKluc(kľúč) → kľúč toho istého kusu v zrkadlenej stene.
//   x = {typ, L0, L1 (rozsah rámu po stene), v (výška), konce: ['volny' | 'styk' | 'roh' | {druh: 'roh' | 'styk', typ (ROHY, STYKY) alebo K (kusy vlastného detailu – detailSteny.js), prva (ide cez roh), t2 (hrúbka druhej steny)}, …], r0 (začiatok rastra), smer (1 | −1), T: [{id, s, t, typ? alebo K?, str? (na ktorej strane)}] (vnútorné steny), otvory: [{id, d, s, w, p, h, pr?, ram?, K? (kusy vlastného orámovania – detailOtvoru.js)}], st: [{id, s, b, p?}] (upravyRamu.js), bez: [kľúč], kapsy?: [{id (nosník), s0, s1, z0, z1}]}
import {vyskaPrahu, vyskaVrchu} from './typSteny.js';
import {ROH0, STYK0, kusyDetailu} from './rohySteny.js';
import {zostav} from './detailSteny.js';
import {ramOtvoru, kusyOtvoru, rozmeryOtvoru} from './ramOtvoru.js';
import {zostavOtvor, zrkadli} from './detailOtvoru.js';

const E = 0.3, MIN_KUS = 40, LICE = {von: 0, dnu: 1, stred: 2};      // mm: rovnaká poloha (menej ako pol milimetra, aby na hranici nerozhodlo zaokrúhlenie); kratší kus nad / pod otvorom sa nerobí
const mm = v => Math.round(v).toLocaleString('sk-SK');
const cez = (a0, a1, b0, b1) => Math.min(a1, b1) - Math.max(a0, b0) > E;

// koncové stojky a stojky pri otvore si v zrkadlenej stene vymenia strany; ostatné kľúče sa rátajú od začiatku rastra a nemenia sa
export const obratKluc = k => k.replace(/^k([ab])(?=$|[\d:])/, (_, z) => 'k' + (z === 'a' ? 'b' : 'a')).replace(/^(o\d+:(?:[kd]|x\d+)?)([lp])(\d*(?::h\d*)?)$/, (_, z, s, i) => z + (s === 'l' ? 'p' : 'l') + i);
export function ramSteny({smer = 1, ...x}) {
  if (smer > 0) return poskladaj(x); const c = x.L0 + x.L1, {r0 = x.L1, konce = ['volny', 'volny'], T = [], otvory = [], st = [], bez = [], kapsy = []} = x;
  const R = poskladaj({...x, r0: c - r0, konce: [konce[1], konce[0]], T: T.map(w => ({...w, s: c - w.s})), otvory: otvory.map(o => ({...o, s: c - o.s - o.w, ...(o.K ? {K: zrkadli(o.K)} : {})})), st: st.map(q => ({...q, s: c - q.s - q.b})), bez: bez.map(obratKluc), kapsy: kapsy.map(q => ({...q, s0: c - q.s1, s1: c - q.s0, zrk: true}))});
  const obrat = q => ({...q, s0: c - q.s1, s1: c - q.s0}); return {...R, polia: R.polia.map(obrat), oblasti: (R.oblasti || []).map(obrat), kusy: R.kusy.map(q => ({...q, k: obratKluc(q.k), s0: c - q.s1, s1: c - q.s0, B: q.B.map(([s, z]) => [c - s, z]).reverse()}))};
}
function poskladaj({typ: t, L0, L1, v, konce = ['volny', 'volny'], r0 = L0, T = [], otvory = [], st = [], bez = [], kapsy = []}) {
  const b = t.b, zp = vyskaPrahu(t), zv = v - vyskaVrchu(t), kusy = [], chyby = [], preco = new Set(bez), chyba = (o, text, info) => chyby.push({...(o ? {o: o.id} : {}), t: text, ...(info ? {info} : {})});
  if (L1 - L0 < b || zv - zp < MIN_KUS) return {kusy, polia: [], oblasti: [], chyby: [{t: L1 - L0 < b ? 'stena je kratšia ako stĺpik' : 'stena je nižšia ako dolný a horný prah spolu'}], zp, zv};
  const plne = [], stojka = (k, s0, s1, z0 = zp, z1 = zv, navyse) => { const x = {k, meno: 'stojka', s0, s1, z0, z1, ...navyse}; if (!preco.has(k)) kusy.push(x); return x; }, plna = (k, s0, s1, navyse) => { const x = stojka(k, s0, s1, zp, zv, navyse); if (!preco.has(k)) plne.push(x); return x; };

  // 1. konce: v rohu zostava podľa druhu rohu, inak jedna stojka; na krátkej stene, kde sa obe nezmestia, len krajné stojky
  //   ploche = miesta, kam sa celá stojka nezmestí [s0, s1, kusy] (stojky naležato, odrezky v rohu), rebriky = miesta, za ktorými prídu rozpery
  const ploche = [], rebriky = [], vHrubke = (q, dnu = 1) => q.v == null ? {} : {sirka: q.v, strana: q.l === 'stred' ? LICE.stred : q.l === 'von' ? 1 - dnu : dnu, ...(q.lo ? {odLica: q.lo} : {})}, lezata = (k, s0, w, q, dnu) => { const x = stojka(k, s0, s0 + w, zp, zv, vHrubke(q, dnu)); if (!preco.has(k)) ploche.push([s0, s0 + w, [x]]); };
  //   os rastra, ktorá padne na stojku naležato pri pripojenej stene, dostane celú stojku (zvonka je na nej styk dosiek); zvyšok miesta vedľa nej: [[s0, s1]…]
  const osi = osiRastra(t, L0, L1, r0, 1), okoloOsi = (s0, s1, miestoPre) => osi.reduce((U, [i, a]) => { if (!cez(a - b / 2, a + b / 2, s0, s1)) return U; const p = miestoPre(a - b / 2); if (p == null) return U; plna('r' + i, p, p + b); return U.flatMap(([c, d]) => cez(c, d, p, p + b) ? [[c, p], [p + b, d]] : [[c, d]]); }, [[s0, s1]]).filter(([c, d]) => d - c >= MIN_KUS - E);
  const M = t2 => ({b, h: t.h, roh: t.roh, tn: t.tn, t2}), zostava = k => { const q = typeof k === 'string' ? {druh: k, prva: true} : k; return q.druh === 'roh' ? zostav(q.K || kusyDetailu('roh', q.typ || t.rohT || ROH0), q.prva ? 1 : 2, M(q.t2 || t.h)) : q.K ? zostav(q.K, 2, M(q.t2 || t.h)) : [{od: 0, w: b}]; }, sirka = Z => Math.max(0, ...Z.filter(q => q.co !== 'rozpery').map(q => q.od + q.w)), L = L1 - L0;
  let Z = konce.map(zostava); if (sirka(Z[0]) + sirka(Z[1]) > L) Z = L < 2 * b ? [[{od: 0, w: b}], []] : [[{od: 0, w: b}], [{od: 0, w: b}]];
  Z.forEach((C, i) => C.forEach((q, j) => { const s0 = i ? L1 - q.od - q.w : L0 + q.od, kluc = j => (i ? 'kb' : 'ka') + (j || ''), k = kluc(j); if (q.co === 'odrezky') return odrezky(k, s0, q); if (q.co === 'rozpery') return rebriky.push({k: kluc(j - 1), od: s0, po: s0 + q.w, q, dnu: 1}); if (q.v != null) return lezata(k, s0, q.w, q); plna(k, s0, s0 + q.w); }));
  const kraj0 = L0 + sirka(Z[0]), kraj1 = L1 - sirka(Z[1]), vRohu = a => a <= kraj0 + E || a >= kraj1 - E;
  // odrezky medzi dvoma stojkami: dole, hore a rovnomerne medzi nimi
  function odrezky(k, s0, q) { const H = zv - zp, v = Math.min(q.dl, H / q.ks), Z = Array.from({length: q.ks}, (_, i) => zp + (q.ks > 1 ? (H - v) * i / (q.ks - 1) : (H - v) / 2)).map((z, i) => ({k: k + ':' + i, meno: 'vlozka', s0, s1: s0 + q.w, z0: z, z1: z + v, ...vHrubke(q)})); kusy.push(...Z); if (Z.some(x => !preco.has(x.k))) ploche.push([s0, s0 + q.w, Z]); }

  // 2. otvory: len tie, ktoré sa do steny naozaj zmestia; z čoho je orámovanie, hovoria jeho kusy (detailOtvoru.js): [za, zb] = otvor aj s tým, čo ho drží, po bližší bok priebežných stojok, polia = miesta na krátke stojky
  const O = []; for (const o of [...otvory].sort((p, q) => p.s - q.s)) { const R = ramOtvoru(t, o), K = o.K || kusyOtvoru(R), N = {...rozmeryOtvoru(t, o), zp, zv}, {x0, x1, dole, hore} = N, Q = zostavOtvor(K, N), pred = O[O.length - 1];
    if (x0 < L0 - E || x1 > L1 + E) { chyba(o, 'otvor je mimo steny'); continue; } if (Q.za < kraj0 - E || Q.zb > kraj1 + E) { chyba(o, 'otvor je príliš blízko konca steny – nezmestí sa stĺpik'); continue; }
    if (pred && x0 < pred.x1 - E) { chyba(o, 'otvory idú cez seba'); continue; } if (pred && Q.za < pred.zb - E) { chyba(o, 'otvory sú príliš blízko pri sebe – nezmestia sa stĺpiky'); continue; }
    if (hore > zv + E) { chyba(o, 'otvor je vyšší ako stena'); continue; } if (!K.some(k => k.co === 'preklad') && t.nos !== false && osi.some(([, a]) => a > x0 && a < x1)) chyba(o, 'v nosnej stene je otvor bez prekladu');
    Q.chyby.forEach(v => chyba(o, v)); O.push({o, R, x0, x1, dole, hore, ...Q}); }
  O.forEach((q, i) => { const dalsi = O[i + 1], pred = O[i - 1], id = q.o.id + ':', vlavo = pred ? pred.konc : kraj0, vpravo = dalsi ? dalsi.za : kraj1;
    // priebežné stojky pri otvore; tesne pri konci steny ich nahradí koncová, medzi dvoma otvormi môže byť spoločná
    const jeMiesto = x => x.S === 'l' ? x.s0 >= vlavo - E : x.s1 <= vpravo + E, S = q.zvisle.filter(x => x.priebezny && jeMiesto(x)).map(x => [x, plna(id + x.k, x.s0, x.s1)]); q.konc = Math.max(q.zb, ...S.filter(([x]) => x.S === 'p').map(([x]) => x.s1)); if (dalsi && q.konc === q.zb && dalsi.za - q.zb < b - E) chyba(q.o, 'medzi otvormi nie je miesto na priebežný stĺpik', true);
    for (const x of q.zvisle) if (!x.priebezny && !x.vnutri) { const y = stojka(id + x.k, x.s0, x.s1, x.z0, x.z1); S.push([x, y]); if (!preco.has(y.k) && (x.s0 < q.za - E || x.s1 > q.zb + E)) ploche.push([x.s0, x.s1, [y]]); }      // krátka za priebežnou: celá stojka na jej mieste stáť nemôže
    // vodorovné kusy: ktorý ide do stojky, má v nej zárez; ktorý ide cez ňu celú, ju rozdelí; kde stojka nie je, skončí na jej mieste
    for (const x of q.lezate) { const stoji = Q => S.some(([y]) => y.S === Q && y.priebezny && cez(y.s0, y.s1, x.s0, x.s1)), s0 = stoji('l') ? x.s0 : Math.max(x.s0, q.za), s1 = stoji('p') ? x.s1 : Math.min(x.s1, q.zb); if (s1 - s0 < MIN_KUS) continue; kusy.push({k: id + x.k, meno: x.co, s0, s1, z0: x.z0, z1: x.z1, ...(x.t ? {sirka: x.t, strana: x.strana} : {})});
      x.kde = [s0, s1]; for (const [y, z] of S.slice()) { if (!cez(z.s0, z.s1, s0, s1) || !cez(z.z0, z.z1, x.z0, x.z1) || Math.min(z.s1, s1) - Math.max(z.s0, s0) < z.s1 - z.s0 - E) continue; const z1 = z.z1; z.z1 = x.z0; if (z1 - x.z1 >= MIN_KUS) S.push([y, stojka(z.k + ':h', z.s0, z.s1, x.z1, z1)]); if (z.z1 - z.z0 < MIN_KUS && kusy.includes(z)) kusy.splice(kusy.indexOf(z), 1); } }
    for (const x of q.lezate) if (x.kde) for (const [y, z] of S) { const [s0, s1] = x.kde; if (!cez(z.s0, z.s1, s0, s1) || !cez(z.z0, z.z1, x.z0, x.z1)) continue; if (!y.priebezny && (z.z1 <= x.z1 + E || z.z0 >= x.z0 - E)) { if (z.z1 <= x.z1 + E) z.z1 = x.z0; else z.z0 = x.z1; continue; } const Z = z.zaseky = z.zaseky || [], str = z.s0 < s0 ? 1 : 0; if (!Z.some(q => q[0] === str && Math.abs(q[1] - x.z0) < E)) Z.push([str, x.z0, x.z1, Math.min(z.s1, s1) - Math.max(z.s0, s0)]); } });

  // 2b. nosník v stene: pod ním stojky po jeho šírke (najmenej jedna), nad ním do vrchu steny tiež; priebežná stojka, ktorá mu stojí v ceste, sa pod ním skončí, stojka naležato a odrezky v rohu mu ustúpia (dosku tam chytia stojky pod nosníkom). Q = pole nosníka [q0, q1]
  const Q = []; for (const x of kapsy) { if (x.z1 <= zp + E || x.z0 >= v - E || x.s1 <= L0 + E || x.s0 >= L1 - E) continue; const o = O.find(p => cez(p.za, p.zb, x.s0, x.s1)); if (o) { chyba(o.o, 'v mieste otvoru je nosník – má byť na preklade alebo vedľa'); continue; }
    const n = Math.max(1, Math.floor((x.s1 - x.s0 + E) / b)), od = Math.max(L0, Math.min(L1 - n * b, (x.s0 + x.s1 - n * b) / 2)), po = od + n * b, z = {...x, q0: Math.min(od, Math.max(L0, x.s0)), q1: Math.max(po, Math.min(L1, x.s1)), pod: [od, po]}; if (Q.some(p => cez(p.q0, p.q1, z.q0, z.q1))) continue;
    const cesta = plne.filter(p => cez(p.s0, p.s1, z.q0, z.q1)); for (const p of cesta) { plne.splice(plne.indexOf(p), 1); p.z1 = Math.min(zv, x.z0); if (p.z1 - p.z0 < MIN_KUS) kusy.splice(kusy.indexOf(p), 1); } for (const p of ploche.filter(p => cez(p[0], p[1], z.q0, z.q1))) { ploche.splice(ploche.indexOf(p), 1); p[2].forEach(y => { if (kusy.includes(y)) kusy.splice(kusy.indexOf(y), 1); }); } Q.push(z);
    for (let i = 0; i < n; i++) { const s = od + i * b, k = x.id + ':' + (x.zrk ? n - 1 - i : i); if (x.z0 - zp >= MIN_KUS && !cesta.some(p => cez(p.s0, p.s1, s, s + b))) stojka(k + 'd', s, s + b, zp, Math.min(zv, x.z0)); if (zv - x.z1 >= MIN_KUS) stojka(k + 'h', s, s + b, x.z1, zv); }
    for (const [k, s] of [[x.zrk ? 'kp' : 'kl', z.q0 - b], [x.zrk ? 'kl' : 'kp', z.q1]]) if (s >= L0 - E && s + b <= L1 + E && ![...plne.concat(cesta).map(p => [p.s0, p.s1]), ...ploche, ...O.map(p => [p.za, p.zb]), ...Q.filter(p => p !== z).map(p => [p.q0, p.q1])].some(([p, q]) => cez(p, q, s, s + b))) plna(x.id + ':' + k, s, s + b); }

  // 3. skrátené stojky v poli otvoru: pod parapetom medzi krátkymi stojkami, nad prekladom medzi priebežnými
  const kratke = [], kratka = (P, k, s, w, navyse) => { const s0 = Math.max(P.s0, Math.min(P.s1 - w, s)); if (P.s1 - P.s0 < w - E || kratke.some(x => x.P === P && cez(x.s0, x.s1, s0, s0 + w))) return; if (!preco.has(k)) kratke.push({P, s0, s1: s0 + w}); stojka(k, s0, s0 + w, P.z0, P.z1, navyse); };
  const obsadene = () => [...plne.map(x => [x.s0, x.s1]), ...ploche, ...O.map(q => [q.za, q.zb]), ...Q.map(q => [q.q0, q.q1])], volne = (s, w) => s >= L0 - E && s + w <= L1 + E && !obsadene().some(([p, q]) => cez(p, q, s, s + w));
  // najbližšie voľné miesto pre drevo šírky w, ktoré malo začínať v s (tesne vedľa toho, čo prekáža)
  const vedla = (s, w, najviac) => { if (volne(s, w)) return s; const K = obsadene().flatMap(([p, q]) => [p - w, q]).filter(x => Math.abs(x - s) <= najviac + E && volne(x, w)).sort((x, y) => { const d = Math.abs(x - s) - Math.abs(y - s); return Math.abs(d) > E ? d : x - y; }); return K.length ? K[0] : null; };      // pri rovnosti bližšie k začiatku rastra

  // vlastné stojky orámovania pod parapetom alebo nad prekladom: každý vodorovný kus, ktorý ide cez ne, ich rozdelí
  for (const q of O) for (const x of q.zvisle) if (x.vnutri) q.lezate.filter(y => cez(y.s0, y.s1, x.s0, x.s1)).reduce((U, y) => U.flatMap(([a, c]) => cez(a, c, y.z0, y.z1) ? [[a, y.z0], [y.z1, c]].filter(([d, e]) => e - d >= MIN_KUS) : [[a, c]]), [[x.z0, x.z1]]).forEach(([z0, z1], j) => {
    const k = q.o.id + ':' + x.k + (j ? ':h' + (j > 1 ? j : '') : ''), P = q.polia.find(P => cez(P.z0, P.z1, z0, z1) && cez(P.s0, P.s1, x.s0, x.s1)); if (P && !preco.has(k)) kratke.push({P, s0: x.s0, s1: x.s1}); stojka(k, x.s0, x.s1, z0, z1); });

  // 4. ručné stojky (kľúč = ich id): v poli otvoru sa rozdelia na kus pod parapetom a nad prekladom
  for (const x of st) { const q = O.find(p => cez(p.za, p.zb, x.s, x.s + x.b)); if (q) { for (const P of q.polia) if ((!x.p || x.p === P.co) && cez(P.s0, P.s1, x.s, x.s + x.b)) kratka(P, x.id, x.s, x.b, {rucna: x.id}); continue; }
    if (x.s < L0 - E || x.s + x.b > L1 + E) { chyba(null, 'ručne pridaný stĺpik je mimo steny'); continue; } if (!volne(x.s, x.b)) chyba(null, 'ručne posunutý stĺpik ide cez iný (' + mm(x.s - L0) + ' od začiatku rastra)'); plna(x.id, x.s, x.s + x.b, {rucna: x.id}); }

  // 5. styk s vnútornou stenou: zostava podľa druhu styku; čo už v jej šírke stojí (koniec, stojka pri otvore), sa započíta
  for (const w of [...T].sort((p, q) => p.s - q.s)) { const f0 = Math.max(L0, w.s - w.t / 2), f1 = Math.min(L1, w.s + w.t / 2), q = O.find(p => cez(p.x0, p.x1, f0, f1)); if (q) { chyba(q.o, 'vnútorná stena sa pripája v mieste otvoru'); continue; }
    const K = w.K || kusyDetailu('styk', w.typ || t.stT || STYK0), C = zostav(K, 1, M(w.t)), dnu = w.str === 0 ? 0 : 1, naOsi = K.filter(q => q.st === 1).every(q => q.str && q.str.r === 'os' && q.co === 'stlpik' && q.v == null && q.w === 'b' && !q.od && !q.po); if (!C.length) continue;
    if (!naOsi) { C.forEach((q, i) => { const s0 = w.s + q.od, k = n => 't' + w.id + ':' + (C.length > 1 && n ? i + '.' + n : i + n); if (q.co === 'rozpery') return rebriky.push({k: 't' + w.id, od: s0, po: s0 + q.w, q, dnu}); if (q.co === 'odrezky') return volne(s0, q.w) ? odrezky(k(0), s0, q) : null;
        if (q.v != null) { if (volne(s0, q.w)) okoloOsi(s0, s0 + q.w, p => vedla(p, b, b)).forEach(([c, d], n) => lezata(k(n), c, d - c, q, dnu)); else chyba(null, 'za pripojenou stenou nie je miesto na stĺpik naležato', true); return; }
        if (plne.some(y => y.s0 <= s0 + E && y.s1 >= s0 + q.w - E)) return; const s = vedla(s0, q.w, q.w); if (s != null) plna(k(0), s, s + q.w); }); continue; }
    const tu = plne.filter(x => Math.min(x.s1, f1) - Math.max(x.s0, f0) >= Math.min(x.s1 - x.s0, f1 - f0) / 2 - E).sort((p, r) => p.s0 - r.s0), chyba0 = C.length - tu.reduce((n, x) => n + Math.max(1, Math.floor((x.s1 - x.s0 + E) / b)), 0); if (chyba0 <= 0) continue;
    // n stojok na osi steny, alebo hneď vedľa toho, čo tam stojí: na strane bližšie k osi (pri rovnosti k začiatku rastra), keď tam nie je miesto, na druhej
    const daj = n => { const d = n * b, K = tu.length ? [Math.min(...tu.map(x => x.s0)) - d, Math.max(...tu.map(x => x.s1))] : [w.s - d / 2], [l, p] = K.map(x => Math.abs(x + d / 2 - w.s)); if (p < l - E) K.reverse();
      const s = K.map(x => vedla(x, d, w.t)).find(x => x != null); if (s != null) for (let i = 0; i < n; i++) plna('t' + w.id + ':' + i, s + i * b, s + (i + 1) * b); return s != null; }; for (let n = chyba0; n > 0 && !daj(n);) n--; }

  // 6. raster: zlúčené pásy dreva (dotýkajúce sa stojky) a či kryjú os
  const pasy = P => { const S = P.slice().sort((p, q) => p[0] - q[0]), out = []; for (const [p, q] of S) { const z = out[out.length - 1]; if (z && p <= z[1] + E) z[1] = Math.max(z[1], q); else out.push([p, q]); } return out; }, kryje = (P, a) => pasy(P).some(([p, q]) => a - p >= t.uz - E && q - a >= t.uz - E);
  for (const [i, a] of osi) { if (vRohu(a)) continue; const P = plne.map(x => [x.s0, x.s1]).concat(Q.map(x => x.pod)), q = O.find(p => a >= p.za - t.uz - E && a <= p.zb + t.uz + E);
    if (!q) { if (kryje(P, a)) continue; const s = vedla(a - b / 2, b, b); if (s != null) plna('r' + i, s, s + b); continue; }
    q.polia.forEach((F, j) => { const drevo = P.concat([...q.zvisle.filter(x => !x.priebezny && !x.vnutri && cez(x.z0, x.z1, F.z0, F.z1)), ...kratke.filter(x => x.P === F)].map(x => [x.s0, x.s1])); if (F.s1 - F.s0 >= b && !kryje(drevo, a)) kratka(F, 'r' + i + F.co + (q.polia.slice(0, j).filter(x => x.co === F.co).length || ''), a - b / 2, b); });
    // os tesne pri priebežnej stojke, ale mimo poľa otvoru: treba celú stojku z druhej strany
    if ((a < q.za - E || a > q.zb + E) && !kryje(P.concat([[q.za, q.zb]]), a)) { const s = vedla(a - b / 2, b, b); if (s != null) plna('r' + i, s, s + b); } }

  // 6b. rozpery naležato za pripojenou stenou alebo v rohu: v každej medzere medzi stojkami, do ktorej siaha
  for (const {k, od, po, q, dnu} of rebriky) { const P = [...plne.map(x => [x.s0, x.s1]), ...ploche, ...O.map(q => [q.za, q.zb]), ...Q.map(q => [q.q0, q.q1])].sort((p, q) => p[0] - q[0]); let n = 0, l = L0; const M = []; for (const [p, r] of [...P, [L1, L1]]) { if (p - l >= MIN_KUS) M.push([l, p]); l = Math.max(l, r); }
    const po1 = q.roz || t.rb; for (const [p, r] of M) if (cez(p, r, od, po)) for (let z = zp + po1 / 2; z <= zv - t.h / 2 + E; z += po1) kusy.push({k: k + ':r' + n++, meno: 'priecnik', s0: p, s1: r, z0: z - t.h / 2, z1: z + t.h / 2, ...vHrubke(q, dnu)}); }

  // 7. prah a vrch po celej dĺžke, delené na kusy; styky susedných kusov nad sebou sa vystriedajú; prah sa cez dvere preruší, len keď to typ alebo dvere chcú
  const dvere = O.filter(q => q.dole <= zp + E && !q.R.prah), useky = dvere.reduce((U, q) => U.flatMap(([p, r]) => q.x0 > p && q.x1 < r ? [[p, q.x0], [q.x1, r]] : [[p, r]]), [[L0, L1]]);
  for (let j = 0; j < t.prahn; j++) useky.forEach(([p, r], u) => delene(r - p, t, j % 2).forEach(([c, d], i) => kusy.push({k: 'prah' + j + '.' + u + '.' + i, meno: 'prah', s0: p + c, s1: p + d, z0: j * t.prah, z1: (j + 1) * t.prah})));
  for (let j = 0; j < t.vrchn; j++) { const z0 = zv + j * t.vrch, z1 = z0 + t.vrch, U = Q.filter(q => q.z1 > z0 + E && q.z0 < z1 - E).reduce((U, q) => U.flatMap(([p, r]) => q.s1 <= p || q.s0 >= r ? [[p, r]] : [[p, q.s0], [q.s1, r]].filter(([c, d]) => d - c >= MIN_KUS)), [[L0, L1]]);
    U.forEach(([p, r], u) => delene(r - p, t, (t.vrchn - 1 - j) % 2).forEach(([c, d], i) => kusy.push({k: 'vrch' + j + '.' + (U.length > 1 ? u + '.' : '') + i, meno: 'vrch', s0: p + c, s1: p + d, z0, z1}))); }

  // 8. zapustenie stojok: stojka je dlhšia o zapustenie, vodorovný kus má výrez
  const S = kusy.filter(x => x.meno === 'stojka'), H = kusy.filter(x => x.meno !== 'stojka'), zap = t.zap, vyrez = new Map(H.map(x => [x, {dole: [], hore: []}]));
  if (zap > 0) for (const x of S) for (const y of H) { if (!cez(x.s0, x.s1, y.s0, y.s1) || y.sirka) continue; if (Math.abs(x.z0 - y.z1) < E) { vyrez.get(y).hore.push([x.s0, x.s1]); x.dolu = true; } if (Math.abs(x.z1 - y.z0) < E && y.meno !== 'preklad') { vyrez.get(y).dole.push([x.s0, x.s1]); x.hor = true; } }
  for (const x of S) { if (x.dolu) x.z0 -= zap; if (x.hor) x.z1 += zap; delete x.dolu; delete x.hor; const zas = p => (x.zaseky || []).filter(q => q[0] === p).sort((q, r) => q[1] - r[1]); x.B = [[x.s0, x.z0], [x.s1, x.z0], ...zas(1).flatMap(([, a, c, z]) => [[x.s1, a], [x.s1 - z, a], [x.s1 - z, c], [x.s1, c]]), [x.s1, x.z1], [x.s0, x.z1], ...zas(0).reverse().flatMap(([, a, c, z]) => [[x.s0, c], [x.s0 + z, c], [x.s0 + z, a], [x.s0, a]])]; delete x.zaseky; }
  for (const x of H) x.B = sVyrezmi(x, vyrez.get(x), zap);

  // 9. kontrola rozostupu (chýbajúca stojka po ručnej úprave): pole medzi stojkami, v ktorom nie je otvor; stojka smie kryť os rastra aj krajom (uz), roh sa berie ako celok. Pole pri rohu smie byť o kúsok širšie: os rastra, ktorá padne do rohu, stojku nemá, a jej pole siaha najviac po túto os (roz − b/2 svetlosti)
  const P = [...plne, ...Q.map(q => ({s0: q.q0, s1: q.q1})), ...[[L0, kraj0], [kraj1, L1]].filter(([p, q]) => q - p > E && plne.some(x => cez(x.s0, x.s1, p, q))).map(([s0, s1]) => ({s0, s1}))].sort((p, q) => p.s0 - q.s0), krajne = x => x.s0 < kraj0 - E || x.s1 > kraj1 + E; P.slice(1).forEach((x, i) => { const y = P[i]; if (x.s0 - y.s1 > t.roz - (krajne(x) || krajne(y) ? b / 2 : 2 * Math.min(t.uz, b / 2)) + E && !O.some(q => q.za >= y.s1 - E && q.zb <= x.s0 + E)) chyba(null, 'stĺpiky sú od seba ' + mm((x.s0 + x.s1 - y.s0 - y.s1) / 2) + ' – viac ako raster ' + mm(t.roz)); });
  return {kusy: kusy.filter(x => !preco.has(x.k)), chyby, zp, zv, polia: O.flatMap(q => q.polia.map(P => ({o: q.o.id, ...P}))), oblasti: O.map(q => ({o: q.o.id, s0: q.za, s1: q.zb}))};
}

// osi rastra vnútri steny: [poradie od začiatku rastra, miesto]
export function osiRastra(t, L0, L1, r0, smer) { const O = []; for (let i = 1; i < 400; i++) { const a = r0 + smer * i * t.roz; if (smer > 0 ? a >= L1 : a <= L0) break; if (a > L0 && a < L1) O.push([i, a]); } return O; }

// vodorovný kus s výrezmi pre zapustené stojky (obrys proti smeru hodín od ľavého dolného rohu)
function sVyrezmi({s0, s1, z0, z1}, {dole, hore}, zap) {
  const orez = L => L.map(([p, q]) => [Math.max(p, s0), Math.min(q, s1)]).filter(([p, q]) => q - p > E).sort((p, q) => p[0] - q[0]), zub = (L, z, o) => L.flatMap(([p, q]) => [[p, z], [p, z + o], [q, z + o], [q, z]]);
  const D = [[s0, z0], ...zub(orez(dole), z0, zap), [s1, z0]], H = [[s1, z1], ...zub(orez(hore), z1, -zap).reverse(), [s0, z1]], B = D.concat(H);
  return B.filter((p, i) => { const q = B[(i + B.length - 1) % B.length]; return Math.abs(p[0] - q[0]) > 1e-6 || Math.abs(p[1] - q[1]) > 1e-6; });
}

// styky kusov na dĺžke L, keď je kus najviac M dlhý: čo najviac celých kusov od začiatku, najkratší aspoň min; od = druhá vrstva nad prvou – jej styky sú od prvej ďaleko aspoň od (0 = prvá vrstva)
export function stykyKusov(L, M, min, od = 0) {
  if (L <= M + E) return []; const rad = (n, prvy) => Array.from({length: n - 1}, (_, i) => prvy + i * M), n = Math.ceil((L - E) / M), rozsah = k => [Math.max(min, L - (k - 1) * M), Math.min(M, L - (k - 2) * M - min)], [p0, q0] = rozsah(n), A = q0 >= p0 ? rad(n, q0) : rad(n + 1, rozsah(n + 1)[1]); if (!od) return A;
  let naj = null; for (const k of [n, n + 1, n + 2]) { const [p, q] = rozsah(k); if (q < p) continue; for (const x of [p, ...A.flatMap(y => [y - od, y + od]), q]) { if (x < p - E || x > q + E) continue; const B = rad(k, x), d = Math.min(...B.flatMap(y => A.map(z => Math.abs(y - z)))); if (d >= od - E) return B; if (!naj || d > naj.d) naj = {B, d}; } }
  return naj ? naj.B : A;
}
const delene = (L, t, druha) => { const S = [0, ...stykyKusov(L, t.kus, t.roz, druha ? t.sty : 0), L]; return S.slice(1).map((x, i) => [S[i], x]); };
