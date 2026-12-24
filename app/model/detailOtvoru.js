// Orámovanie okna a dverí zapísané údajmi: z akých kusov je, od čoho sa každý meria a odkiaľ pokiaľ siaha. Hotové spôsoby (ramOtvoru.js) aj vlastné sú zapísané rovnako – preto sa každý dá otvoriť, upraviť a uložiť ako vlastný (24. 12. používateľ: „chcem si vedieť tvoriť vlastné.. upraviť existujúce.. vedieť, ako fungujú veci“).
//   vlastné orámovanie je medzi typmi projektu (vlastneDetaily.js): {id: 'DO<číslo>', n (názov), K: [kus…]}
//   kus {i (číslo), co: 'stlpik' | 'priecka' (vodorovný kus nad alebo pod otvorom) | 'preklad',
//     stĺpik: s? ('l' | 'p' = len vľavo | vpravo od otvoru; chýba = na oboch stranách), od?, po? (hrana bližšie k otvoru | ďalej od neho), w ('b' šírka stĺpika | mm), n? (koľko vedľa seba smerom od otvoru), dolu?, hore? (odkiaľ pokiaľ na výšku; chýba = od dolného prahu po horný),
//     priečka a preklad: kon (kde končí na oboch stranách), konP? (vpravo inak), dolu?, hore? (na čom leží | pod čím je), v ('pa' priečka z typu steny | 'pr' výška prekladu | 'b' | mm; pri zadanom spodku aj vrchu najmenej toľko), n? (koľko na sebe), t? (hrúbka naprieč stenou: 'pr' = podľa typu steny | mm; chýba = celá), nt? (koľko ich je vedľa seba naprieč), l? ('von' | 'dnu' | 'stred')}
//   miesto {r, h?, o?}: po stene r = 'otvor' (hrana otvoru) | 'os' (stred otvoru) | číslo kusa (h: 'l' = jeho hrana bližšie k otvoru | 'p' = ďalej); na výšku r = 'prah' (vrch dolného prahu) | 'dole' | 'hore' (spodok | vrch otvoru) | 'vrch' (spodok horného prahu) | číslo kusa (h: 'd' = spodok | 'h' = vrch);
//     o = mm smerom von od toho, od čoho sa meria (záporné = doň: preklad zapustený do stĺpika)
//   Dva kusy nie sú na jednom mieste: kto prvý zaberie miesto, hovorí poradie (čo sa meria od iného kusa, ide až po ňom; preklad pred priečkou; inak podľa čísla) – ďalší dosadne na najbližšie voľné miesto vedľa. Na čo nad otvorom alebo pod ním miesto nie je, to sa vynechá.
//   Vodorovný kus, ktorý ide cez celý stĺpik, ho rozdelí na dva; keď ide len kúsok doň, stĺpik má zárez (ram.js). Ďalej ako po vonkajší bok priebežných stĺpikov pri sebe nejde.
// Vlastník: tento súbor (KNOW-HOW, časom na server); zvonka zostavOtvor(K, M) → {za, zb (pokiaľ siaha orámovanie bez priebežných stĺpikov), zvisle: [{i, k (kľúč), S: 'l' | 'p', s0, s1, z0, z1, priebezny, vnutri (nad alebo pod otvorom)}…], lezate: [{k, co, s0, s1, z0, z1, i, t?, strana?}…], polia: [{co: 'd' | 'h', s0, s1, z0, z1}…] (miesto na krátke stĺpiky podľa rastra), chyby: [veta…]},
//   polohaKusa(K, M, i) → {l, p: [bližšia, ďalšia hrana od otvoru] | null (kus na tej strane nie je), z: [spodok, vrch], je (má v stene miesto)} | null, prekazky(K, M, i, S) → [{u: [od, po], z: [spodok, vrch]}…] (čo kusu bráni: ostatné stĺpiky alebo vodorovné kusy a otvor, po stene od hrany otvoru na strane S; čo sa meria od neho, ide s ním), volne([a, b], zabrané, od, po) → najbližšie voľné miesto | null, rozsahStlpika(kus, [a, b] (kde má byť), vedľa otvoru?, polovica otvoru) → [od, po], lezi(kus) → vodorovný?, zrkadli(K) → kusy s vymenenou ľavou a pravou stranou, platneKusyOtvoru(K) (kontrola pri otvorení súboru).
//   M = {b, pa, pr (výška prekladu), prb, prn (preklad naprieč stenou podľa typu; prb 0 = celá hrúbka), h (hrúbka steny), x0, x1, dole, hore (otvor), zp, zv (voľná výška medzi prahmi)}
import {usecka, jedinecne} from './detailSteny.js';

export const lezi = k => k.co !== 'stlpik';
const E = 0.3, MIN_KUS = 40, VYSKY = {prah: ['zp', 1], dole: ['dole', -1], hore: ['hore', 1], vrch: ['zv', -1]}, LEZATE = {3: 'pr', 4: 'np', 5: 'pa'};      // mm: rovnaká poloha; najkratší kus; kde je výška a kam ide kladné číslo; kľúče hotových kusov (ručné úpravy steny a názvy kusov sa na ne odvolávajú)
const mm = v => Math.round(v).toLocaleString('sk-SK'), cez = (a0, a1, b0, b1) => Math.min(a1, b1) - Math.max(a0, b0) > E, strany = k => k.s ? [k.s] : ['l', 'p'];

// poradie, v akom si kusy zaberajú miesto: čo sa meria od iného kusa, ide až po ňom
function poradie(K, polia) { const out = [], bol = new Set(), daj = k => { if (!k || bol.has(k)) return; bol.add(k); for (const m of polia) if (k[m] && typeof k[m].r === 'number') daj(K.find(q => q.i === k[m].r)); out.push(k); }; K.forEach(daj); return out; }
// najbližšie voľné miesto pre úsek [a, b] medzi zabranými v rozsahu od – po; null = nezmestí sa
export function volne([a, b], zabrane, od, po) { const w = b - a, je = x => x >= od - E && x + w <= po + E && !zabrane.some(([c, d]) => cez(x, x + w, c, d)); if (je(a)) return [a, b]; const C = [od, po - w, ...zabrane.flatMap(([c, d]) => [d, c - w])].filter(x => Number.isFinite(x) && je(x)); if (!C.length) return null; const x = C.reduce((p, q) => Math.abs(q - a) < Math.abs(p - a) - E ? q : p); return [x, x + w]; }

// odkiaľ pokiaľ smie stĺpik po stene: vedľa otvoru; krátky nad ním a pod ním ostane v jeho šírke (dvojica najviac po stred), kým ho používateľ nedá za hranu
export const rozsahStlpika = (k, [, b], vedla, pol) => vedla ? [0, Infinity] : [k.s ? -Infinity : -pol, b <= E ? 0 : Infinity];
// kde ktorý kus je: Z(i) = {chce, je: [spodok, vrch] | null} na výšku, P(i, S) = {chce, je: [bližšia, ďalšia hrana od otvoru]} po stene
function rozmiestni(K, M) {
  const {x0, x1, dole, hore, zp, zv} = M, pol = (x1 - x0) / 2, stred = (dole + hore) / 2, chyby = [], rozmer = v => v == null ? null : typeof v === 'string' ? M[v] : v, bez = new Set(), L = K.filter(lezi), kusL = i => L.find(k => k.i === i);
  // naprieč stenou: kus na inom líci neprekáža
  const hrubka = k => { const t = k.t === 'pr' ? M.prb : k.t, viac = k.t === 'pr' ? M.prn > 1 : k.nt > 1; return !t || t >= M.h || viac ? [0, M.h] : k.l === 'dnu' ? [M.h - t, M.h] : k.l === 'stred' ? [(M.h - t) / 2, (M.h + t) / 2] : [0, t]; };
  let V; const naVysku = m => { const o = m.o || 0; if (typeof m.r === 'string') { const [kde, zn] = VYSKY[m.r]; return M[kde] + zn * o; } const k = kusL(m.r), q = V.get(m.r); if (!k || !q) return null; return q.je ? m.h === 'd' ? q.je[0] - o : q.je[1] + o : naVysku({...(k.dolu || k.hore || {r: 'hore'}), o: 0}); };      // čo sa opieralo o vynechaný kus, klesne na jeho miesto
  const opieraSa = (k, i, bol = []) => !!k && !bol.includes(k) && [k.dolu, k.hore].some(m => m && typeof m.r === 'number' && (m.r === i || opieraSa(kusL(m.r), i, [...bol, k]))), nahor = [...L.filter(k => k.co === 'preklad'), ...L.filter(k => k.co !== 'preklad')];
  for (let znova = true; znova;) {
    znova = false; V = new Map(); chyby.length = 0; const dane = []; for (const k of poradie(nahor, ['dolu', 'hore'])) {
      const u = usecka(k.dolu ? naVysku(k.dolu) : null, k.hore ? naVysku(k.hore) : null, null, rozmer(k.v), k.n), chce = [u.od, u.od + u.w], nad = k.co === 'preklad' || (chce[0] + chce[1]) / 2 > stred, [od, po] = nad ? [hore, zv] : [zp, dole], h = hrubka(k), zabrane = dane.filter(q => cez(...q.h, ...h) && cez(...q.z, od, po)).map(q => q.z), q = {chce, je: null, nad, h, n: u.n}; V.set(k.i, q);
      if (bez.has(k.i) || !nad && dole <= zp + E || u.w <= E) continue; if (k.co === 'preklad' && (chce[1] > zv + E || chce[0] < hore - E)) { const ustupi = L.find(p => p.co !== 'preklad' && !bez.has(p.i) && opieraSa(k, p.i)); if (ustupi) { bez.add(ustupi.i); znova = true; break; } }      // priečka ustúpi prekladu
      q.je = volne(chce, zabrane, od, po); if (!q.je && !zabrane.length && (k.co === 'preklad' || !nad)) { q.je = [Math.max(chce[0], od), Math.min(chce[1], po)]; if (k.co === 'preklad') chyby.push('preklad je vyššie ako vrch steny (chýba ' + mm(u.w - po + od) + ')'); else if (po - od < u.w / u.n - E) chyby.push('pod parapetom nie je miesto na dolný prah'); if (q.je[1] - q.je[0] <= E) q.je = null; } else if (!q.je && k.co === 'preklad') chyby.push('preklad sa nad otvor nezmestí'); if (q.je) dane.push({z: q.je, h}); }
  }
  // stĺpiky
  const U = new Map(), dane = [], naStene = (m, S) => { const o = m.o || 0; if (m.r === 'os') return o - pol; const q = typeof m.r === 'number' && U.get(m.r + S); return q ? m.h === 'l' ? q.je[0] - o : q.je[1] + o : m.r === 'otvor' ? o : 0; };
  for (const k of poradie(K.filter(k => !lezi(k)), ['od', 'po'])) { const z = [k.dolu ? naVysku(k.dolu) : null, k.hore ? naVysku(k.hore) : null].map((q, i) => Math.max(zp, Math.min(zv, q == null ? [zp, zv][i] : q))), je = z[1] - z[0] >= MIN_KUS, vedla = cez(...z, dole, hore); V.set(k.i, {chce: z, je: je ? z : null});
    for (const S of strany(k)) { const u = usecka(k.od ? naStene(k.od, S) : null, k.po ? naStene(k.po, S) : null, null, rozmer(k.w), k.n), chce = [u.od, u.od + u.w], naS = ([a, b]) => S === 'l' ? [x0 - b, x0 - a] : [x1 + a, x1 + b], zabrane = dane.filter(q => cez(...q.z, ...z)).map(q => q.s), [od, po] = rozsahStlpika(k, chce, vedla, pol), s = je && u.w > E ? volne(naS(chce), zabrane, ...naS([od, po])) : null, q = s && (S === 'l' ? [x0 - s[1], x0 - s[0]] : [s[0] - x1, s[1] - x1]);
      U.set(k.i + S, {chce, je: q || chce, maMiesto: !!q, n: u.n, plny: !!q && !k.dolu && !k.hore && q[0] >= -E}); if (s) dane.push({s, z}); } }
  // vodorovné kusy: konce, najďalej po vonkajší bok prvých priebežných stĺpikov pri sebe
  const plne = S => K.filter(k => !lezi(k)).map(k => U.get(k.i + S)).filter(q => q && q.plny).map(q => q.je).sort((a, b) => a[0] - b[0]), kraj = Object.fromEntries(['l', 'p'].map(S => { const [prvy, ...dalsie] = plne(S); return [S, prvy ? [prvy[0], dalsie.reduce((a, q) => q[0] <= a + E ? Math.max(a, q[1]) : a, prvy[1])] : [Infinity, Infinity]]; }));
  for (const k of L) for (const S of ['l', 'p']) { const u = Math.min(naStene(S === 'p' && k.konP || k.kon, S), kraj[S][1]); U.set(k.i + S, {chce: [-pol, u], je: [-pol, u], maMiesto: !!V.get(k.i).je}); }
  // koľko miesta orámovanie zaberie popri otvore: po bližší bok prvého priebežného stĺpika, inak po najvzdialenejší kus
  const siaha = S => Math.max(0, ...K.map(k => [k, U.get(k.i + S)]).filter(([, q]) => q && q.maMiesto && !q.plny).map(([, q]) => Math.min(q.je[1], Math.max(0, kraj[S][0])))); return {Z: i => V.get(i), P: (i, S) => U.get(i + S) || null, hrubka, vedla: ['l', 'p'].map(siaha), chyby};
}
export function polohaKusa(K, M, i) { const R = rozmiestni(K, M), z = R.Z(i), [l, p] = ['l', 'p'].map(S => R.P(i, S)); return z ? {l: l && l.je, p: p && p.je, z: z.je || z.chce, je: !!z.je && [l, p].some(q => q && q.maMiesto)} : null; }
// meria sa kus j na danej osi (aj cez iné kusy) od kusa i?
export const zavisi = (K, j, i, polia, bol = []) => { if (j === i) return true; if (bol.includes(j)) return false; const k = K.find(q => q.i === j); return !!k && polia.some(m => k[m] && typeof k[m].r === 'number' && zavisi(K, k[m].r, i, polia, [...bol, j])); };
export function prekazky(K, M, i, S) {
  const k = K.find(q => q.i === i), polia = lezi(k) ? ['dolu', 'hore'] : ['od', 'po'], L = K.filter(q => !zavisi(K, q.i, i, polia)), R = rozmiestni(L, M), W = M.x1 - M.x0, h = R.hrubka(k), druha = S === 'l' ? 'p' : 'l', otvor = {u: [-W, 0], z: [M.dole, M.hore]};
  if (lezi(k)) return [otvor, ...L.filter(q => lezi(q) && R.Z(q.i).je && cez(...R.hrubka(q), ...h)).map(q => ({u: [-Infinity, Infinity], z: R.Z(q.i).je}))];
  return [otvor, ...L.filter(q => !lezi(q) && R.Z(q.i).je).flatMap(q => [S, druha].flatMap(T => { const p = R.P(q.i, T); return p && p.maMiesto ? [{u: T === S ? p.je : [-W - p.je[1], -W - p.je[0]], z: R.Z(q.i).je}] : []; }))];
}
export const zrkadli = K => K.map(k => k.s ? {...k, s: k.s === 'l' ? 'p' : 'l'} : k.konP ? {...k, kon: k.konP, konP: k.kon} : k);

export function zostavOtvor(K, M) {
  const {x0, x1, dole, hore, zp, zv} = M, R = rozmiestni(K, M), [l, p] = R.vedla, za = x0 - l, zb = x1 + p, lezate = [], zvisle = [];
  for (const k of K) { const Z = R.Z(k.i); if (!Z.je) continue;
    if (lezi(k)) { const n = Z.n, v = (Z.chce[1] - Z.chce[0]) / n, t0 = k.t === 'pr' ? M.prb : k.t, t = t0 && t0 < M.h ? t0 : null, nt = t ? k.t === 'pr' ? M.prn : k.nt || 1 : 1, s0 = x0 - R.P(k.i, 'l').je[1], s1 = x1 + R.P(k.i, 'p').je[1], odspodu = !!k.dolu; if (s1 - s0 < MIN_KUS) continue;
      for (let j = 0; j < n; j++) { const a = odspodu ? Z.je[0] + j * v : Z.je[1] - (j + 1) * v, z0 = Math.max(a, Z.je[0]), z1 = Math.min(a + v, Z.je[1]); if (z1 - z0 > E) for (let i = 0; i < nt; i++) lezate.push({k: (LEZATE[k.i] || 'x' + k.i) + (j * nt + i || ''), co: k.co === 'preklad' ? 'preklad' : Z.nad ? 'nadpriecka' : 'parapet', i: k.i, s0, s1, z0, z1, ...(t ? {t, strana: nt > 1 ? i : k.l === 'dnu' ? 1 : k.l === 'stred' ? 2 : 0} : {})}); } continue; }
    const Q = strany(k).map(S => [S, R.P(k.i, S)]).filter(([, q]) => q.maMiesto), n = Q.length ? Q[0][1].n : 0; for (let j = 0; j < n; j++) for (const [S, q] of Q) { const w = (q.je[1] - q.je[0]) / n, u = q.je[0] + j * w, s0 = S === 'l' ? x0 - u - w : x1 + u, vnutri = q.je[0] < -E, kl = k.i === 1 && q.plny ? 'k' + S + (j || '') : k.i === 2 && !q.plny && !vnutri ? S + j : k.i === 6 && vnutri ? 'd' + S + (j || '') : 'x' + k.i + S + (j || ''); zvisle.push({i: k.i, k: kl, S, s0, s1: s0 + w, z0: Z.je[0], z1: Z.je[1], priebezny: q.plny, vnutri}); } }
  // preklad musí na oboch stranách ležať na stĺpiku, byť doň zapustený alebo sa oň aspoň boku opierať (kovanie)
  const drzi = (q, S) => zvisle.some(x => x.S === S && Math.min(x.s1, q.s1) - Math.max(x.s0, q.s0) > -1 && x.z0 < q.z0 && x.z1 > q.z0 - 1); if (lezate.some(q => q.co === 'preklad' && !['l', 'p'].every(S => drzi(q, S)))) R.chyby.push('preklad nemá na čom ležať');
  // miesto na krátke stĺpiky: medzi dvoma vodorovnými kusmi (aj prahmi), ktoré nie sú pri sebe; po stranách ho ohraničujú konce kusov a stĺpiky vedľa otvoru. Medzera medzi priečkou a prekladom, ktorý sa od nej meria, ostane prázdna – je tam preto, aby sa preklad o okno neoprel
  const polia = [], H = [{z0: -Infinity, z1: zp, s0: -Infinity, s1: Infinity}, ...lezate.map(q => ({...q, s0: Math.max(q.s0, za), s1: Math.min(q.s1, zb)})), {z0: dole, z1: hore, otvor: true}, {z0: zv, z1: Infinity, s0: -Infinity, s1: Infinity}].sort((a, b) => a.z0 - b.z0 || a.z1 - b.z1), medzera = (q, pod) => q.co === 'preklad' && ((K.find(k => k.i === q.i).dolu || {}).r === pod.i); let pod = H[0];
  for (const q of H.slice(1)) { if (q.z0 - pod.z1 >= MIN_KUS && !q.otvor && !pod.otvor && !medzera(q, pod)) { const V = zvisle.filter(x => !x.priebezny && !x.vnutri && cez(x.z0, x.z1, pod.z1, q.z0)), s0 = Math.max(pod.s0, q.s0, ...V.filter(x => x.S === 'l').map(x => x.s1)), s1 = Math.min(pod.s1, q.s1, ...V.filter(x => x.S === 'p').map(x => x.s0)); if (s1 - s0 > E && Number.isFinite(s1 - s0)) polia.push({co: q.z0 <= dole + E ? 'd' : 'h', s0, s1, z0: pod.z1, z1: q.z0}); } if (q.z1 > pod.z1) pod = q; }
  return {za, zb, zvisle, lezate, polia, chyby: R.chyby};
}

// kontrola pri otvorení súboru: nezmyselný kus alebo číslo preč
const cislo = (v, [a, b]) => Number.isFinite(v) && v >= a && v <= b, MEDZE = [10, 3000], DRUHY = ['stlpik', 'priecka', 'preklad'];
function platnyKus(k, cisla) {
  if (!k || typeof k !== 'object' || !Number.isInteger(k.i) || k.i < 1 || !DRUHY.includes(k.co)) return null; const ina = m => cisla.has(m.r) && m.r !== k.i, posun = m => cislo(m.o, [-5000, 5000]) && m.o ? {o: m.o} : {};
  const poStene = m => !m || typeof m !== 'object' || !(m.r === 'otvor' || m.r === 'os' || ina(m)) ? null : {r: m.r, ...(typeof m.r === 'number' ? {h: m.h === 'l' ? 'l' : 'p'} : {}), ...posun(m)}, naVysku = m => !m || typeof m !== 'object' || !(m.r in VYSKY || ina(m)) ? null : {r: m.r, ...(typeof m.r === 'number' ? {h: m.h === 'd' ? 'd' : 'h'} : {}), ...posun(m)};
  const o = {i: k.i, co: k.co}, daj = (kl, v) => { if (v) o[kl] = v; }, pocet = v => Number.isInteger(v) && v > 1 && v <= 9; daj('dolu', naVysku(k.dolu)); daj('hore', naVysku(k.hore)); if (!lezi(k)) for (const [m, r] of [['dolu', 'prah'], ['hore', 'vrch']]) if (o[m] && o[m].r === r && !o[m].o) delete o[m]; if (pocet(k.n)) o.n = k.n;
  if (!lezi(k)) { if (k.s === 'l' || k.s === 'p') o.s = k.s; daj('od', poStene(k.od)); daj('po', poStene(k.po)); if (!o.od && !o.po) o.od = {r: 'otvor'}; if (k.w === 'b' || cislo(k.w, MEDZE)) o.w = k.w; if (o.w == null && !(o.od && o.po)) o.w = 'b'; return o; }
  o.kon = poStene(k.kon) || {r: 'otvor'}; daj('konP', poStene(k.konP)); if (['pa', 'pr', 'b'].includes(k.v) || cislo(k.v, MEDZE)) o.v = k.v; if (!o.dolu && !o.hore) o.dolu = {r: 'hore'}; if (o.v == null && !(o.dolu && o.hore)) o.v = k.co === 'preklad' ? 'pr' : 'pa';
  if (k.t === 'pr' || cislo(k.t, MEDZE)) o.t = k.t; if (typeof o.t === 'number' && pocet(k.nt)) o.nt = Math.min(3, k.nt); if (['von', 'dnu', 'stred'].includes(k.l)) o.l = k.l; return o;
}
export const platneKusyOtvoru = K => { const L = jedinecne(K), cisla = new Set(L.map(k => k.i)); return L.map(k => platnyKus(k, cisla)).filter(Boolean); };
