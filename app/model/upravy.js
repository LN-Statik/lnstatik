// Úpravy stien (mm) – čisté výpočty nad zoznamom prvkov; rohy ostávajú spojené (21. 12. používateľ: „rohy ostanú spojené“).
//   posunKoniec – koniec steny na nové miesto, konce napojených stien (ten istý bod, to isté podlažie) idú s ním; sama = ostanú na mieste
//   posunRovnobezne – stena o d kolmo (+ = doľava od smeru a→b); napojené steny (v rohu aj v strede – T) sa predĺžia / skrátia po svojej čiare po novú os, stena končí v ich priesečníku
//   zmenHrubku – nová hrúbka; na mieste ostane os, ľavý alebo pravý líc podľa stena.ref ('os' | 'l' | 'p')
//   zmenLic – iný referenčný líc nakreslenej steny: doterajšia čiara (os / líc) ostane, stena sa preloží (rohy idú s ňou)
//   osZLica – os steny z bodov, ktoré používateľ klikal (os, ľavý alebo pravý líc); rohy reťaze cez priesečníky
// Okná, dvere a vlastné stojky ostávajú pri zmene dĺžky steny v dome na svojom mieste (drzOtvory).
// Vlastník: tento súbor; všetko mení prvky na mieste (volá sa vnútri stav.zmen).
import {odcitaj, jednotkovy, kolmy, plus, skalar, priesecnik, rovnake} from './rovina.js';
import {drzOtvory} from './otvory.js';

const TOL = 5;
const napojene = (prvky, w, P) => prvky.filter(o => o !== w && o.typ === 'stena' && o.pd === w.pd).flatMap(o => ['a', 'b'].filter(k => rovnake(o[k], P, TOL)).map(k => [o, k]));
const zaokruhli = p => [Math.round(p[0]), Math.round(p[1])];

export function posunKoniec(prvky, w, k, novy, sama = false) {
  const stary = w[k].slice(), N = sama ? [] : napojene(prvky, w, stary);
  drzOtvory(prvky, () => { w[k] = zaokruhli(novy); for (const [o, ko] of N) o[ko] = w[k].slice(); });
}

export function posunRovnobezne(prvky, w, d) { if (d) drzOtvory(prvky, () => rovnobezne(prvky, w, d)); }
function rovnobezne(prvky, w, d) {
  const u = jednotkovy(odcitaj(w.b, w.a)), n = kolmy(u), L = skalar(odcitaj(w.b, w.a), u), A = w.a.slice(), B = w.b.slice(), nA = plus(A, n, d);
  const naNovej = o => { const uo = jednotkovy(odcitaj(o.b, o.a)); return druhy => priesecnik(druhy, uo, nA, u); };      // priesečník čiary napojenej steny s novou osou
  const koniec = (P, nP) => {      // koniec steny: napojené rohy sa po svojej čiare predĺžia / skrátia, stena končí v tom istom bode (rohy ostanú spojené)
    let novy = null;
    for (const [o, ko] of napojene(prvky, w, P)) { const X = naNovej(o)(ko === 'a' ? o.b : o.a); o[ko] = zaokruhli(X || nP); if (X && !novy) novy = o[ko].slice(); }
    return novy || zaokruhli(nP);
  };
  // steny napojené v strede (T): ich koniec ide po ich čiare na novú os
  const T = prvky.filter(o => o !== w && o.typ === 'stena' && o.pd === w.pd).flatMap(o => ['a', 'b'].filter(k => { const t = skalar(odcitaj(o[k], A), u);
    return t > TOL && t < L - TOL && Math.abs(skalar(odcitaj(o[k], A), n)) <= TOL; }).map(k => [o, k]));
  const nB = plus(B, n, d), na = koniec(A, nA), nb = koniec(B, nB);
  for (const [o, k] of T) { const X = naNovej(o)(k === 'a' ? o.b : o.a); if (X) o[k] = zaokruhli(X); }
  w.a = na; w.b = nb;
}

export function zmenHrubku(prvky, w, t) {
  const posun = w.ref === 'l' ? (w.t - t) / 2 : w.ref === 'p' ? (t - w.t) / 2 : 0;      // ľavý líc = os + n·t/2 ostáva; pravý = os − n·t/2 ostáva
  w.t = t; posunRovnobezne(prvky, w, posun);
}

export const odOsi = (ref, t) => ref === 'l' ? t / 2 : ref === 'p' ? -t / 2 : 0;      // kde je čiara steny od osi (+ = doľava)
export function zmenLic(prvky, w, ref) {
  const d = odOsi(w.ref || 'os', w.t) - odOsi(ref, w.t); w.ref = ref; posunRovnobezne(prvky, w, d);
}

// koniec k novej steny w klikol na roh líca (alebo koniec osi) voľného konca inej steny → obe osi sa stretnú v priesečníku (roh L)
// vráti [id, koniec] napojenej steny alebo null
export function napojNaRoh(prvky, w, k, klik) {
  const uw = jednotkovy(odcitaj(w.b, w.a));
  for (const o of prvky) {
    if (o === w || o.typ !== 'stena' || o.pd !== w.pd) continue;
    const u = jednotkovy(odcitaj(o.b, o.a)), n = kolmy(u);
    for (const ko of ['a', 'b']) {
      if (napojene(prvky, o, o[ko]).length || ![1, -1, 0].some(z => rovnake(plus(o[ko], n, z * o.t / 2), klik, TOL))) continue;
      const X = priesecnik(w.a, uw, o.a, u); if (!X) continue;
      drzOtvory(prvky, () => { o[ko] = zaokruhli(X); w[k] = zaokruhli(X); }); return [o.id, ko];
    }
  }
  return null;
}

// body = klikané body (reťaz), ref = 'os' | 'l' | 'p', t = hrúbka, zavreta = posledný bod = prvý → os reťaze (rovnaký počet bodov)
export function osZLica(body, ref, t, zavreta = false) {
  const d = -odOsi(ref, t), n = body.length;
  if (!d || n < 2) return body.map(zaokruhli);
  // nulový úsek (kurzor na poslednom bode) preberie smer suseda – inak by roh skočil na os
  const U = []; for (let i = 0; i < n - 1; i++) { const v = odcitaj(body[i + 1], body[i]); U.push(Math.hypot(v[0], v[1]) < 1 ? null : jednotkovy(v)); }
  for (let i = 1; i < U.length; i++) if (!U[i]) U[i] = U[i - 1];
  for (let i = U.length - 2; i >= 0; i--) if (!U[i]) U[i] = U[i + 1];
  if (!U[0]) return body.map(zaokruhli);
  const L = U.map((u, i) => ({P: plus(body[i], kolmy(u), d), u}));
  if (zavreta) L.push(L[0]);
  return body.map((p, i) => {
    const pred = i > 0 ? L[i - 1] : zavreta ? L[L.length - 2] : null, za = i < L.length ? L[i] : null;
    if (pred && za && pred !== za) { const X = priesecnik(pred.P, pred.u, za.P, za.u); if (X) return zaokruhli(X); }
    const l = za || pred; return zaokruhli(plus(p, kolmy(l.u), d));
  });
}
