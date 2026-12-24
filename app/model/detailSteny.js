// Detail rohu a styku drevených stien zapísaný údajmi: z akých kusov je a od čoho sa každý meria. Hotové detaily (rohySteny.js) aj vlastné sú zapísané rovnako – preto sa každý dá otvoriť, upraviť a uložiť ako vlastný
//   (24. 12. používateľ: „aj tie rohové detaily.. ty si nejaké vytvoril ok.. ale chcem si vedieť tvoriť vlastné.. upraviť existujúce.. vedieť, ako fungujú veci“).
//   vlastný detail je medzi typmi projektu (vlastneDetaily.js): {id: 'DR1' (roh) | 'DT1' (styk), n (názov), K: [kus…]}
//   kus {i (číslo v detaile), st: 1 (roh: stena, ktorá ide cez roh; styk: priebežná) | 2 (dosadajúca), co: 'stlpik' | 'odrezky' (krátke kusy pod sebou) | 'rozpery' (ležaté medzi stĺpikmi),
//        od?, po?, str?: miesto, kde kus po stene začína, kam siaha a kde má stred – {r, h?, o?}: r = 'kraj' (koniec steny) | 'stena' (roh: vzdialenejšie líce dosadajúcej steny) | 'os' | 'lic1' | 'lic2' (styk: os a líca pripojenej steny) | číslo iného kusa (h: 'l' | 'p' = jeho hrana bližšie k začiatku | ďalej), o = mm smerom von od toho, od čoho sa meria | 'presah',
//        w?: rozmer po stene ('b' šírka stĺpika | 'h' jeho hĺbka | 'roh' hranol z typu steny | mm; chýba = od – po; keď je zadané od aj po aj w, kus je široký aspoň w a siaha aspoň po), n?: koľko vedľa seba (číslo | 'typ' = podľa typu steny | 'po' = toľko, aby siahali po miesto po),
//        v?: rozmer v hrúbke steny ('b' | 'h' | mm; chýba = celá hrúbka), l?: 'von' | 'dnu' | 'stred' (pri ktorom líci; pri styku je dnu líce, na ktoré stena dosadá), lo? (mm od neho), ks?, dl? (odrezky: koľko a aké dlhé), roz? (rozpery: rozostup; chýba = z typu)}
//   Dva kusy nie sú na jednom mieste: neskorší, ktorý by sa so skorším prekryl, dosadne vedľa neho.
// Vlastník: tento súbor (KNOW-HOW, časom na server); zvonka zostav(K, stena 1 | 2, {b, h, roh, t2 (hrúbka druhej steny po tejto), tn}) → [{i, od (roh: od konca steny; styk: od osi), w, co, v (mm | null), l, lo, v0, v1 (odkiaľ pokiaľ v hrúbke steny od vonkajšieho líca), ks, dl, roz}…], presah(b) (o koľko trčí drevo spoza druhej steny, aby sa mala kam prichytiť doska), PREDPONY, druhDetailu(id) → 'roh' | 'styk' | 'otvor' | null, platneKusy(druh, K) (kontrola pri otvorení súboru), usecka(…), novyKus(K, údaje) → kus, ODREZKY.
export const PREDPONY = {roh: 'DR', styk: 'DT', otvor: 'DO'}, ODREZKY = {ks: 3, dl: 300};      // odrezky dole, v strede a hore, dĺžka 300 mm
const MIESTA = {roh: {1: ['kraj', 'stena'], 2: ['kraj']}, styk: {1: ['os', 'lic1', 'lic2'], 2: ['kraj']}};
// úsečka kusa z miest (mm | null) a rozmeru jedného: a = začiatok, c = koniec, s = stred, w = rozmer (null = od začiatku po koniec), n = koľko ich je za sebou → {od, w (spolu), n}
export function usecka(a, c, s, w, pocet) {
  const n = pocet === 'po' ? a != null && c != null && w ? Math.max(1, Math.ceil((c - a - E) / w)) : 1 : pocet || 1; let W = w == null ? null : w * n;
  if (s != null) { W = Math.max(W || 0, a == null ? 0 : 2 * (s - a), c == null ? 0 : 2 * (c - s)); return {od: s - W / 2, w: W, n}; } if (a != null) { if (c != null && pocet == null) W = Math.max(W || 0, c - a); return {od: a, w: W || 0, n}; } W = W || 0; return {od: (c || 0) - W, w: W, n};
}
const E = 0.5, ROZMERY = ['b', 'h', 'roh'], LICA = ['von', 'dnu', 'stred'], DRUHY = ['stlpik', 'odrezky', 'rozpery'], NAJVIAC = 40, MEDZE = [10, 2000];      // mm: zaokrúhlenie; kusov v detaile; rozmer kusa
export const druhDetailu = id => { const q = /^(D[RTO])\d+$/.exec(id || ''); return q ? Object.keys(PREDPONY).find(k => PREDPONY[k] === q[1]) : null; };
export const presah = b => Math.round(b * 2 / 3);

export function zostav(K, st, M) {
  const L = K.filter(k => k.st === st), hotove = new Map(), pocita = new Set(), rozmer = v => typeof v === 'string' ? M[v] : v, out = [];
  // mm na stene: kde leží to, od čoho sa meria, a kladné číslo ide od neho von
  const miesto = m => { const o = m.o === 'presah' ? presah(M.b) : m.o || 0; if (typeof m.r === 'number') { const q = kus(m.r); return q ? m.h === 'l' ? q.od - o : q.od + q.w + o : o; } return {kraj: o, stena: M.t2 + o, os: o, lic1: -M.t2 / 2 - o, lic2: M.t2 / 2 + o}[m.r]; };
  // celý kus (aj viac vedľa seba) ako {od, w}; kus, na ktorý sa pýta sám seba dokola, sa neráta
  function kus(i) {
    if (hotove.has(i)) return hotove.get(i); const k = L.find(q => q.i === i); if (!k || pocita.has(i)) return null; pocita.add(i);
    const q = {k, ...usecka(...[k.od, k.po, k.str].map(m => m ? miesto(m) : null), k.w == null ? null : rozmer(k.w), k.n === 'typ' ? M.tn : k.n)}; pocita.delete(i); hotove.set(i, q); return q;
  }
  const vHrubke = k => { const v = k.v == null ? null : rozmer(k.v); if (v == null || v >= M.h) return [0, M.h]; const lo = Math.min(k.lo || 0, M.h - v); return k.l === 'von' ? [lo, lo + v] : k.l === 'stred' ? [(M.h - v) / 2, (M.h + v) / 2] : [M.h - lo - v, M.h - lo]; };
  for (const k of L) { const q = kus(k.i), hr = vHrubke(k); if (k.co !== 'rozpery') for (const p of out) if (p.co !== 'rozpery' && Math.min(p.od + p.w, q.od + q.w) - Math.max(p.od, q.od) > E && Math.min(p.hr[1], hr[1]) - Math.max(p.hr[0], hr[0]) > E) { const kam = p.od + p.w; if (k.w == null) q.w -= kam - q.od; q.od = kam; }
    if (q.w <= E) continue; const jeden = q.w / q.n, plny = hr[1] - hr[0] >= M.h - E; for (let j = 0; j < q.n; j++) out.push({i: k.i, od: q.od + j * jeden, w: jeden, co: k.co, v: plny ? null : hr[1] - hr[0], l: plny ? null : k.l || 'dnu', lo: plny ? 0 : k.lo || 0, hr, ...(k.co === 'odrezky' ? {ks: k.ks || ODREZKY.ks, dl: k.dl || ODREZKY.dl} : {}), ...(k.co === 'rozpery' ? {roz: k.roz || null} : {})}); }
  return out.map(({hr, ...q}) => ({...q, v0: hr[0], v1: hr[1]}));
}

// kontrola pri otvorení súboru: nezmyselný kus alebo číslo preč
const cislo = (v, [a, b]) => Number.isFinite(v) && v >= a && v <= b, rozmerKusa = v => ROZMERY.includes(v) || cislo(v, MEDZE);
function platnyKus(k, druh, cisla) {
  if (!k || typeof k !== 'object' || !Number.isInteger(k.i) || k.st !== 1 && k.st !== 2 || !DRUHY.includes(k.co)) return null;
  const miesto = m => !m || typeof m !== 'object' || !(MIESTA[druh][k.st].includes(m.r) || cisla.has(m.r) && m.r !== k.i) ? null : {r: m.r, ...(typeof m.r === 'number' ? {h: m.h === 'l' ? 'l' : 'p'} : {}), ...(m.o === 'presah' ? {o: 'presah'} : cislo(m.o, [-5000, 5000]) && m.o ? {o: m.o} : {})};
  const o = {i: k.i, st: k.st, co: k.co}; for (const m of ['od', 'po', 'str']) { const q = miesto(k[m]); if (q) o[m] = q; } if (!o.od && !o.po && !o.str) o.od = {r: MIESTA[druh][k.st][0]}; if (rozmerKusa(k.w)) o.w = k.w; if (o.w == null && !(o.od && o.po)) o.w = 'b';
  if (k.n === 'typ' || k.n === 'po' && o.od && o.po || Number.isInteger(k.n) && k.n > 1 && k.n <= 9) o.n = k.n; if (rozmerKusa(k.v)) o.v = k.v; if (LICA.includes(k.l)) o.l = k.l; if (cislo(k.lo, [0, 1000]) && k.lo) o.lo = k.lo;
  if (k.co === 'odrezky') { if (Number.isInteger(k.ks) && k.ks >= 1 && k.ks <= 20) o.ks = k.ks; if (cislo(k.dl, [40, 5000])) o.dl = k.dl; } if (k.co === 'rozpery' && cislo(k.roz, [100, 5000])) o.roz = k.roz; return o;
}
export const jedinecne = K => K.slice(0, NAJVIAC).filter((k, i, L) => k && L.findIndex(q => q && q.i === k.i) === i);
export const platneKusy = (druh, K) => { const L = jedinecne(K), cisla = new Set(L.map(k => k.i)); return L.map(k => platnyKus(k, druh, cisla)).filter(Boolean); };
export const novyKus = (K, udaje) => ({i: 1 + Math.max(0, ...K.map(k => k.i)), ...udaje});
