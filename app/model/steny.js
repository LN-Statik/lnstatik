// Telesá stien a pomúrnic v pôdoryse (mm): obdĺžnik okolo osi a→b, konce upravené v styku s inou stenou toho istého podlažia.
// Styk: v rohu L pokos (21. 12. používateľ: „C pokos… v 2D či 3D bez označenia nech tam nie je šikmá hrana“ – tú skryje spoločný obrys, obrys.js);
// koniec steny na inej stene (T) končí na jej bližšom líci.
// Uzol (3 a viac stien v jednom bode, 21. 12. používateľ „B… takto ako som naznačil“): najrovnejšia dvojica (odklon do UZOL_ROVNA°) sa spojí pokosom
// a prechádza, ostatné končia na jej lícach až po jej vnútorný roh; bez rovnej dvojice pokos medzi všetkými (každá po uhlopriečky k susedným).
// Krátky kus dvojice (voľný koniec bližšie, než siaha dosadajúca stena, 22. 12. používateľ: „nová anomália spojenia rohu“): stena dosadne aj na jeho čelo, v rohu nie je medzera ani prienik.
// Steny v jednej priamke (pokračovanie) ostanú bez úpravy. Pomúrnica (os = os steny) sa spája rovnako, len so šírkami pomúrnic.
// Drevená stena (typSteny.js) sa v rohu nespája pokosom, ale na tupo: jedna ide cez roh, druhá na ňu dosadá – tá istá logika aj šípka ako pri pomúrniciach (stena.rohy[k] 'p' | 's', bez voľby prechádza dlhšia; murovaná prechádza vždy).
// Vlastník: tento súbor; zvonka telesaStien(steny) → Map(id → {stena:[body…], pom:[body…] | null}) (v uzle môže mať koniec viac bodov), rohyPomurnic a rohyDriev(steny) → skrátené konce, kde sa ukáže šípka,
//   koniecSteny(w, k, steny) → {druh: 'roh' | 'spoj' (pokračuje v priamke) | 'styk' (T) | 'volny', o: [steny], dlha? (ide cez roh)}, rozsahRamu(w, teleso) → [od, do] po stene, kam sa zmestí pravouhlý rám.
import {odcitaj, jednotkovy, kolmy, plus, skalar, vektorovy, priesecnik, rovnake, dlzka, orez} from './rovina.js';
import {jeDrevena} from './typSteny.js';
import {pamat} from './pamat.js';

// POKOS_MIN (21. 12. používateľ: „daj podľa teba najvhodnejšiu alternatívu“ → A): pri uhle medzi stenami ostrejšom ako POKOS_MIN° sa roh L nespraví pokosom –
// staršia stena (skôr v zozname) skončí rovno za novšou a novšia skončí na jej líci (bez dlhej špičky).
export const POKOS_MIN = 45;
const TOL = 5, UZOL_ROVNA = 20;      // mm – koniec steny sa „dotýka“ inej steny (zhoda bodov pri kreslení s prichytením je presná)
const rozneVysky = (w, o) => Math.abs(w.v - o.v) > 1;      // mm; steny jedného podlažia majú spoločnú pätu
// pomúrnica nižšej steny končí na múre vyššej steny, nie na jej pomúrnici (tá je vyššie)
const naLici = (w, o, cast) => cast === 'pom' && o.v > w.v + 1 ? 'stena' : cast;
// líc časti (stena / pomúrnica) na strane zn (+1 ľavý, −1 pravý od smeru a→b): vzdialenosť od osi steny; pomúrnica môže byť posunutá od osi (pom.e, 22. 12. používateľ)
const lic0 = (w, cast, zn) => cast === 'pom' && w.pom ? (w.pom.e || 0) + zn * w.pom.s / 2 : zn * w.t / 2;

// telesá sa počítajú raz, kým sa niektorá stena nezmení (pýta sa na ne plocha, podpery väzieb, prichytenie aj kontroly); výsledok je spoločný – nemeniť
const telesaRaz = pamat(60);
export const telesaStien = steny => telesaRaz(JSON.stringify(steny), () => spocitajTelesa(steny));
function spocitajTelesa(steny) {
  const out = new Map();
  for (const w of steny) {
    const u = jednotkovy(odcitaj(w.b, w.a)), n = kolmy(u), sA = styk(w, 'a', u, steny), sB = styk(w, 'b', u, steny);
    const uA = vUzle(w, 'a', steny), uB = vUzle(w, 'b', steny);
    const teleso = cast => {
      const bod = (P, S, zn) => { const F = plus(P, n, lic0(w, cast, zn)); return (S && priesecnik(F, u, ...S(cast))) || F; };
      const A = uA ? uzol(w, 'a', uA, cast, steny) : [bod(w.a, sA, -1), bod(w.a, sA, 1)], B = uB ? uzol(w, 'b', uB, cast, steny) : [bod(w.b, sB, 1), bod(w.b, sB, -1)];
      return A.concat(B); };
    out.set(w.id, {stena: teleso('stena'), pom: w.pom ? teleso('pom') : null});
  }
  return out;
}

// koniec k ('a' | 'b') steny w: null = rovný koniec, inak funkcia (časť) → [Q, v] = priamka líca druhej steny, na ktorej koniec leží
// roh, v ktorom konce nie sú v jednom bode (každá stena skončila na líci druhej – 22. 12. používateľ: „zase vyšla naša známa chyba“): osi sa stretnú kúsok za oboma koncami → roh L v ich priesečníku; rovnako, keď jedna presahuje až po vonkajšie líce a druhá začína v jej osi (inak by sa skrátili obe a roh ostal prázdny)
function rohVedla(w, k, von, o, uo, steny) {
  const P = w[k], volny = Q => !steny.some(s => s !== w && s !== o && s.pd === w.pd && (rovnake(s.a, Q, TOL) || rovnake(s.b, Q, TOL)));
  for (const kO of ['a', 'b']) { const Q = o[kO], X = priesecnik(P, von, Q, uo); if (!X || Math.hypot(X[0] - P[0], X[1] - P[1]) > w.t + o.t) continue; const dw = skalar(odcitaj(X, P), von), dO = skalar(odcitaj(X, Q), kO === 'b' ? uo : [-uo[0], -uo[1]]);
    if (Math.abs(dw) <= o.t / 2 + TOL && Math.abs(dO) <= w.t / 2 + TOL && (Math.min(dw, dO) >= -TOL || Math.max(dw, dO) <= TOL) && volny(P) && volny(Q)) return {kO, X}; }
  return null;
}
function styk(w, k, u, steny) {
  let P = w[k]; const von = k === 'b' ? u : [-u[0], -u[1]];      // smer von zo steny cez tento koniec
  for (const o of steny) {
    if (o === w || o.pd !== w.pd) continue;
    const uo = jednotkovy(odcitaj(o.b, o.a)), no = kolmy(uo);
    if (Math.abs(vektorovy(u, uo)) < 0.02) continue;      // rovnobežné: pokračovanie alebo súbežné steny
    const strana = Math.sign(skalar(no, von)) || 1;      // líc druhej steny na strane, kam w smeruje von
    const lic = zn => cast => [plus(o.a, no, lic0(o, cast, zn)), uo];      // pomúrnica bez pomúrnice na druhej stene končí na jej líci
    let kO = rovnake(o.a, P, TOL) ? 'a' : rovnake(o.b, P, TOL) ? 'b' : null; const vedla = kO ? null : rohVedla(w, k, von, o, uo, steny); if (vedla) { kO = vedla.kO; P = vedla.X; }
    if (kO) {      // roh L: pokos – obe steny končia na uhlopriečke z vnútorného do vonkajšieho rohu lícov (21. 12. používateľ)
      const dO = odcitaj(o[kO === 'a' ? 'b' : 'a'], P), dW = odcitaj(w[k === 'a' ? 'b' : 'a'], P), sw = Math.sign(skalar(kolmy(u), dO)) || 1, so = Math.sign(skalar(no, dW)) || 1;
      const drevo = jeDrevena(w) || jeDrevena(o), ine = rozneVysky(w, o), konci = ine ? w.v < o.v : steny.indexOf(w) > steny.indexOf(o);      // konci = ktorá stena končí na líci druhej
      if (!drevo && ostryUhol(dO, dW)) {      // ostrý uhol: novšia (nižšia) stena končí na líci staršej, staršia rovno za novšou
        if (konci) return lic(so);
        return cast => { const F = plus(w.a, kolmy(u), lic0(w, cast, sw));
          const s = Math.max(0, ...[1, -1].map(zn => { const X = priesecnik(F, u, plus(o.a, no, lic0(o, cast, zn)), uo); return X ? skalar(odcitaj(X, P), von) : 0; }));
          return [plus(P, von, s), kolmy(u)]; };
      }
      if (ine && !drevo) return () => lic(konci ? so : -so)('stena');      // rôzne vysoké steny: vyššia ide cez celý roh, nižšia (aj jej pomúrnica) končí na jej vnútornom líci – pokos by v rohu nad nižšou stenou nechal dieru
      return cast => {
        // pomúrnica v pravouhlom rohu L kolmo (21. 12. používateľ: „na stavbe to takto nikto nezarezáva“): druhá stena bez pomúrnice → až po jej vonkajší líc,
        // dve pomúrnice → jedna predĺžená (po vonkajší líc druhej), druhá skrátená (po jej vnútorný líc); ktorá je predĺžená, určí pom.rohy[k] ('p' | 's'), inak staršia.
        // V inom uhle (21. 12.: „v takomto prípade by to malo byť zošikmené“): dve pomúrnice pokosom, bez pomúrnice na druhej stene po jej vonkajší líc.
        // Drevená stena na tupo v každom uhle: rám je z kolmo rezaných kusov, preto končí tam, kde sa jeho prvý roh dotkne čiary druhej steny.
        const tupo = drevo && cast === 'stena'; if (tupo || cast === 'pom' && pravyUhol(dO, dW)) { const dlha = tupo ? prechadza(w, k, o, kO, steny) : !o.pom || predlzena(w, k, o, kO, steny), L0 = lic(dlha ? -so : so)(cast);
          // skrátená končí kolmo tam, kde sa jej prvý roh dotkne druhej (pri rohu 89° by inak roh zašiel pár mm do nej – 22. 12. používateľ: „prečo je označená, že je zle“)
          const X = dlha && !tupo ? [priesecnik(P, u, ...L0)] : [1, -1].map(zn => priesecnik(plus(P, kolmy(u), lic0(w, cast, zn)), u, ...L0)); if (X.every(Boolean)) return [plus(P, von, Math.min(...X.map(q => skalar(odcitaj(q, P), von)))), kolmy(u)]; }
        if (cast === 'pom' && !o.pom) return lic(-so)(cast);
        const roh = zn => priesecnik(plus(w.a, kolmy(u), lic0(w, cast, zn * sw)), u, plus(o.a, no, lic0(o, cast, zn * so)), uo);      // +1 vnútorný, −1 vonkajší roh
        const I = roh(1), V = roh(-1); return I && V ? [I, jednotkovy(odcitaj(V, I))] : lic(strana)(cast); };
    }
    if (rovnake(o.a, w[k === 'a' ? 'b' : 'a'], TOL) || rovnake(o.b, w[k === 'a' ? 'b' : 'a'], TOL)) continue;      // spojené druhým koncom (krátky kus v rohu) – nie je T
    // T: koniec na stene o (na osi, v nej alebo na jej líci) → bližší líc. Stena kreslená po líci (22. 12. používateľ: „ak sa chytám prednej hrany steny, nenapojí sa“):
    // stačí, že sa steny dotkne roh konca (os môže byť kúsok pred ňou)
    if (dotyk(w, P, u, o, uo)) return cast => lic(-strana)(naLici(w, o, cast));
  }
  return null;
}

// koniec P steny w (roh alebo os) leží na boku steny o, nie na jej konci
const dotyk = (w, P, u, o, uo) => { const L = skalar(odcitaj(o.b, o.a), uo), n = kolmy(u); return [0, 1, -1].some(zn => { const F = plus(P, n, zn * w.t / 2), t = skalar(odcitaj(F, o.a), uo); return t > TOL && t < L - TOL && Math.abs(vektorovy(uo, odcitaj(F, o.a))) <= o.t / 2 + TOL; }); };

// ktorá z dvoch pomúrnic v rohu je predĺžená: výslovná voľba na jednej z nich, inak staršia stena (skôr v zozname).
// Rozpor (obe 'p' alebo obe 's' – napr. po presune stien) rozhodne voľba staršej steny – vždy práve jedna predĺžená (22. 12. používateľ: „v rohu ešte stále anomália“)
// volba(stena) = kde má svoju voľbu (pomúrnica alebo drevená stena), inak = kto prechádza bez voľby
function predlzena(w, k, o, kO, steny, volba = x => x.pom && x.pom.rohy, inak = null) {
  const a = (volba(w) || {})[k], b = (volba(o) || {})[kO], starsia = steny.indexOf(w) < steny.indexOf(o);
  const pa = a ? a === 'p' : null, pb = b ? b === 's' : null;      // obe hovoria: „w je predĺžená“
  if (pa !== null && pb !== null && pa !== pb) return starsia ? pa : pb;
  return pa !== null ? pa : pb !== null ? pb : inak == null ? starsia : inak;
}
const dl = w => dlzka(odcitaj(w.b, w.a)), dlhsia = (w, o) => Math.abs(dl(w) - dl(o)) > 1 ? dl(w) > dl(o) : null;
const prechadza = (w, k, o, kO, steny) => jeDrevena(w) !== jeDrevena(o) ? !jeDrevena(w) : predlzena(w, k, o, kO, steny, x => x.rohy, dlhsia(w, o));
const PRAVY_TOL = 5;      // ° – roh sa berie ako pravouhlý (pomúrnice preplátované kolmo)
const pravyUhol = (d1, d2) => Math.abs(skalar(jednotkovy(d1), jednotkovy(d2))) < Math.sin(PRAVY_TOL * Math.PI / 180);
// pravouhlé rohy dvoch naviazaných pomúrnic: pre každý roh skrátená strana {w, k, o, kO} (tam sa ukáže šípka na predĺženie)
export function rohyPomurnic(steny) {
  const out = [];
  for (const w of steny) { if (!w.pom || w.pom.kusy) continue;
    for (const k of ['a', 'b']) { const P = w[k];
      for (const o of steny) { if (o === w || o.pd !== w.pd || !o.pom || o.pom.kusy || rozneVysky(w, o)) continue; const kO = rovnake(o.a, P, TOL) ? 'a' : rovnake(o.b, P, TOL) ? 'b' : null; if (!kO) continue;
        if (vUzle(w, k, steny)) continue;      // len roh dvoch stien (nie uzol)
        const dO = odcitaj(o[kO === 'a' ? 'b' : 'a'], P), dW = odcitaj(w[k === 'a' ? 'b' : 'a'], P);
        if (pravyUhol(dO, dW) && !predlzena(w, k, o, kO, steny)) out.push({w, k, o, kO}); } } }
  return out;
}
// to isté pre drevené steny: skrátený koniec v rohu dvoch drevených stien
export const rohyDriev = steny => steny.filter(jeDrevena).flatMap(w => ['a', 'b'].map(k => ({w, k, ...koniecSteny(w, k, steny)})).filter(x => x.druh === 'roh' && x.kO && jeDrevena(x.o[0]) && !x.dlha).map(x => ({w, k: x.k, o: x.o[0], kO: x.kO})));
const ostryUhol = (d1, d2) => Math.acos(Math.max(-1, Math.min(1, skalar(jednotkovy(d1), jednotkovy(d2))))) * 180 / Math.PI < POKOS_MIN - 1e-6;

// ako sa koniec k steny w pripája k ostatným (tie isté podmienky ako telesá vyššie)
export function koniecSteny(w, k, steny) {
  const u = jednotkovy(odcitaj(w.b, w.a)), von = k === 'b' ? u : [-u[0], -u[1]], P = w[k], V = vUzle(w, k, steny);
  if (V) { const [a, b, odklon] = najrovnejsia(smeryUzla(P, V)); return !dvojicaPrejde(V, odklon) ? {druh: 'roh', o: V.slice(1)} : a.o === w || b.o === w ? {druh: 'spoj', o: [a.o === w ? b.o : a.o]} : {druh: 'styk', o: [a.o, b.o]}; }
  for (const o of steny) { if (o === w || o.pd !== w.pd) continue; const uo = jednotkovy(odcitaj(o.b, o.a)), kO = rovnake(o.a, P, TOL) ? 'a' : rovnake(o.b, P, TOL) ? 'b' : null; if (Math.abs(vektorovy(u, uo)) < 0.02) { if (kO) return {druh: 'spoj', o: [o]}; continue; }
    const r = kO || (rohVedla(w, k, von, o, uo, steny) || {}).kO; if (r) return {druh: 'roh', o: [o], kO: r, dlha: prechadza(w, k, o, r, steny)}; const druhy = w[k === 'a' ? 'b' : 'a']; if (!rovnake(o.a, druhy, TOL) && !rovnake(o.b, druhy, TOL) && dotyk(w, P, u, o, uo)) return {druh: 'styk', o: [o]}; }
  return {druh: 'volny', o: []};
}
// keď susedia odrežú krátku stenu celú na jednu stranu (ostrý roh), na druhej strane platí koniec jej osi
export function rozsahRamu(w, B) {
  const L = dl(w); if (L < 1) return [0, 0]; const u = jednotkovy(odcitaj(w.b, w.a)), S = B.map(p => skalar(odcitaj(p, w.a), u)), kraj = (naj, q, inak) => q.length ? naj(...q) : inak;
  return [kraj(Math.max, S.filter(s => s < L / 2), 0), kraj(Math.min, S.filter(s => s >= L / 2), L)];
}

// steny s koncom na tom istom mieste ako koniec k steny w (uzol = aspoň 3 steny spolu), inak null
//   Osi nemusia ísť do jedného bodu: stena inej hrúbky zarovnaná lícom má os vedľa (24. 12. zo skutočných domov: 25 až 95 mm) – patrí do uzla, kým jej koniec leží v dreve tenšej z oboch; každá si nechá svoju os
//   (inak by sa dve navzájom skrátili a roh ostal prázdny). Krátky kus medzi dvoma rohmi, ktorého oba konce by padli do uzla, uzly nespája.
const spolu = (P, w, o, k) => dlzka(odcitaj(o[k], P)) <= Math.min(w.t, o.t) / 2, obaja = (P, o) => ['a', 'b'].every(k => dlzka(odcitaj(o[k], P)) <= o.t / 2 + TOL);
function vUzle(w, k, steny) {
  const P = w[k], I = steny.filter(o => o !== w && o.pd === w.pd), presne = I.filter(o => rovnake(o.a, P, TOL) || rovnake(o.b, P, TOL)); if (presne.length >= 2) return [w, ...presne];
  if (obaja(P, w)) return null; const N = I.filter(o => spolu(P, w, o, 'a') || spolu(P, w, o, 'b')); return N.length >= 2 && !N.some(o => obaja(P, o)) ? [w, ...N] : null;
}
// steny uzla P zoradené podľa smeru von (K = vlastný koniec osi); najrovnejšia dvojica z nich a jej odklon od priamky (°)
const smeryUzla = (P, V) => V.map(o => { const zA = dlzka(odcitaj(o.a, P)) <= dlzka(odcitaj(o.b, P)), K = zA ? o.a : o.b, d = jednotkovy(odcitaj(zA ? o.b : o.a, K)); return {o, d, K, m: kolmy(d), zA, uhol: Math.atan2(d[1], d[0])}; }).sort((x, y) => x.uhol - y.uhol);
function najrovnejsia(R) { let a = null, b = null, naj = 1e9;
  for (let x = 0; x < R.length; x++) for (let y = x + 1; y < R.length; y++) { const odk = Math.abs(180 - Math.acos(Math.max(-1, Math.min(1, skalar(R[x].d, R[y].d)))) * 180 / Math.PI); if (odk < naj) { naj = odk; a = R[x]; b = R[y]; } }
  return [a, b, naj]; }
// najrovnejšia dvojica prechádza uzlom; rôzne hrubé alebo vysoké steny len v jednej priamke, inak pokos medzi všetkými
const dvojicaPrejde = (V, odklon) => odklon < 1 || odklon <= UZOL_ROVNA && V.every(o => o.t === V[0].t && !rozneVysky(o, V[0]));
// koniec steny w v uzle: body od jej pravého po ľavý líc (vzhľadom na smer von z uzla)
function uzol(w, k, V, cast, steny) {
  const P = w[k], R = smeryUzla(P, V), stred = L => L.reduce((s, r) => plus(s, r.K, 1 / L.length), [0, 0]);
  const fo = (r, s) => { const c = naLici(w, r.o, cast); return r.zA ? lic0(r.o, c, s) : -lic0(r.o, c, -s); };      // líc v smere von z uzla (pri konci b je smer steny opačný)
  const lic = (r, s) => [plus(r.K, r.m, fo(r, s)), r.d];      // s = +1 ľavý, −1 pravý líc (pri pohľade von z uzla)
  const roh = (r, s, q, t) => priesecnik(...lic(r, s), ...lic(q, t));
  const i = R.findIndex(r => r.o === w), me = R[i], n = R.length;
  // koniec B (body od pravého po ľavý líc) orezaný pokosom so susednou stenou q: čiara cez oba spoločné rohy lícov
  const poPokos = (B, q) => { const z = Math.sign(vektorovy(me.d, q.d)), X = roh(me, z, q, -z), Y = roh(me, -z, q, z); if (!z || !X || !Y || skalar(me.d, q.d) < -0.999) return B; const v = jednotkovy(odcitaj(X, Y)), D = 1e5, F = [plus(plus(P, me.m, fo(me, 1)), me.d, D), plus(plus(P, me.m, fo(me, -1)), me.d, D)];
    const m = kolmy(v), zn = Math.sign(skalar(odcitaj(F[0], X), m)) || 1, O = orez([...B, ...F], -m[0] * zn, -m[1] * zn, skalar(X, m) * zn), kon = O.filter(p => skalar(odcitaj(p, P), me.d) < D / 2); if (kon.length < 2) return B;
    const od = O.findIndex((p, k) => skalar(odcitaj(p, P), me.d) < D / 2 && skalar(odcitaj(O[(k - 1 + O.length) % O.length], P), me.d) >= D / 2); return O.slice(od).concat(O.slice(0, od)).slice(0, kon.length); };
  const [a, b, naj] = najrovnejsia(R);
  if (dvojicaPrejde(V, naj)) {
    // roh dvojice na strane s líca a (= strana −s líca b); rôzne široké steny skoro v jednej priamke by mali spoločný roh ďaleko – vtedy má každá svoj líc až po os medzi nimi
    const S0 = stred([a, b]), os = Math.abs(vektorovy(a.d, b.d)) > 1e-6 ? jednotkovy(plus(a.d, b.d)) : a.m, c = (s, x) => { const X = roh(a, s, b, -s); return X && Math.hypot(...odcitaj(X, S0)) < 2 * Math.max(a.o.t, b.o.t) ? X : priesecnik(...lic(x, x === a ? s : -s), S0, os); };
    if (me === a) return [c(-1, a), c(1, a)];
    if (me === b) return [c(1, b), c(-1, b)];
    const s = Math.sign(vektorovy(a.d, me.d)) || 1, C = c(s, a), D = c(s, b);      // strana dvojice, kde je táto stena; C, D = roh na líci a, b
    const zasah = f => { const F = lic(me, f), X = [[a, s, C], [b, -s, D]].map(([r, t, Q]) => { const Y = priesecnik(...F, ...lic(r, t)); return Y && skalar(odcitaj(Y, Q), r.d) >= -0.5 ? Y : null; }).filter(Boolean);
      return X.length ? X.reduce((p, q) => skalar(odcitaj(q, P), me.d) > skalar(odcitaj(p, P), me.d) ? q : p) : plus(P, me.m, fo(me, f)); };
    const H1 = zasah(-1), H2 = zasah(1), naInej = (X, r, t) => Math.abs(vektorovy(r.d, odcitaj(X, plus(r.K, r.m, fo(r, t))))) < 0.5;
    // za voľným koncom krátkeho kusu r dvojice: po jeho čele až po líce tejto steny
    const obid = (X, f) => { for (const [r, t] of [[a, s], [b, -s]]) {
      const kon = r.o[r.zA ? 'b' : 'a'], L = skalar(odcitaj(kon, r.K), r.d); if (!naInej(X, r, t) || skalar(odcitaj(X, r.K), r.d) <= L + 0.5 || steny.some(o => o !== r.o && o.pd === w.pd && (rovnake(o.a, kon, TOL) || rovnake(o.b, kon, TOL)))) continue;
      const E1 = plus(plus(r.K, r.m, fo(r, t)), r.d, L), E2 = plus(plus(r.K, r.m, fo(r, -t)), r.d, L), Y = priesecnik(...lic(me, f), ...lic(r, -t)), Z = priesecnik(...lic(me, f), E1, r.m);
      if (Y && skalar(odcitaj(Y, r.K), r.d) > L) return [E1, E2, Y]; if (Z) return [E1, Z]; }      // celé čelo krátkeho kusu, alebo len časť čela (kus trčí z rohu)
      return [X]; };
    const K1 = obid(H1, -1).reverse(), K2 = obid(H2, 1);
    const S = rovnake(C, D, 0.5) ? [C] : naInej(H1, a, s) ? [C, D] : [D, C], K = naInej(H1, a, s) === naInej(H2, a, s) ? [...K1, ...K2] : [...K1, ...S, ...K2];
    return [R[(i - 1 + n) % n], R[(i + 1) % n]].reduce((B, q) => q === a || q === b ? B : poPokos(B, q), K);      // vedľajšia stena na tej istej strane dvojice: medzi nimi pokos
  }
  // pokos medzi všetkými: k susedným stenám po uhlopriečky, v strede bod uzla (pri medzere nad 180° rovný koniec)
  // vonkajší roh (medzera nad 180°) sa vyplní ako v rohu dvoch stien; len pri veľmi ostrom uhle (medzera nad 360° − POKOS_MIN) je koniec rovný; pomúrnica rôzne vysokých stien tiež
  const medzera = (a, b) => { const f = (Math.atan2(vektorovy(a.d, b.d), skalar(a.d, b.d)) * 180 / Math.PI + 360) % 360; return f < 1e-6 ? 360 : f; }, p = R[(i - 1 + n) % n], q = R[(i + 1) % n], roh180 = (a, b, r) => { const f = medzera(a, b); return f <= 180 + 1e-6 || f <= 360 - POKOS_MIN && !(cast === 'pom' && rozneVysky(w, r.o)); }, vlavo = roh180(me, q, q), vpravo = roh180(p, me, p);
  const os = r => Math.abs(vektorovy(me.d, r.d)) > 1e-6 ? jednotkovy(plus(me.d, r.d)) : me.m, U = stred(R), blizky = (X, r, s) => X && Math.hypot(...odcitaj(X, U)) < 3 * Math.max(me.o.t, r.o.t) ? X : priesecnik(...lic(me, s), U, os(r));      // roh ďaleko za uzlom (skoro priamka, rôzne hrúbky): každá stena po os medzi nimi
  return [(vpravo && blizky(roh(p, 1, me, -1), p, -1)) || plus(P, me.m, fo(me, -1)), U, (vlavo && blizky(roh(me, 1, q, -1), q, 1)) || plus(P, me.m, fo(me, 1))];
}
