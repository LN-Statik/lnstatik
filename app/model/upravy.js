// Úpravy stien (mm) – čisté výpočty nad zoznamom prvkov; rohy ostávajú spojené (21. 12. používateľ: „rohy ostanú spojené“).
//   posunKoniec – koniec steny na nové miesto, konce napojených stien (ten istý bod, to isté podlažie) idú s ním
//   posunRovnobezne – stena o d kolmo (+ = doľava od smeru a→b); napojené steny sa predĺžia / skrátia po novú os (priesečník osí)
//   zmenHrubku – nová hrúbka; na mieste ostane os, ľavý alebo pravý líc podľa stena.ref ('os' | 'l' | 'p')
//   zmenLic – iný referenčný líc nakreslenej steny: doterajšia čiara (os / líc) ostane, stena sa preloží (rohy idú s ňou)
//   osZLica – os steny z bodov, ktoré používateľ klikal (os, ľavý alebo pravý líc); rohy reťaze cez priesečníky
// Vlastník: tento súbor; všetko mení prvky na mieste (volá sa vnútri stav.zmen).
import {odcitaj, jednotkovy, kolmy, plus, priesecnik, rovnake} from './rovina.js';

const TOL = 5;
const napojene = (prvky, w, P) => prvky.filter(o => o !== w && o.typ === 'stena' && o.pd === w.pd).flatMap(o => ['a', 'b'].filter(k => rovnake(o[k], P, TOL)).map(k => [o, k]));
const zaokruhli = p => [Math.round(p[0]), Math.round(p[1])];

export function posunKoniec(prvky, w, k, novy) {
  const stary = w[k].slice(), N = napojene(prvky, w, stary);
  w[k] = zaokruhli(novy); for (const [o, ko] of N) o[ko] = w[k].slice();
}

export function posunRovnobezne(prvky, w, d) {
  if (!d) return;
  const u = jednotkovy(odcitaj(w.b, w.a)), n = kolmy(u), A = w.a.slice(), B = w.b.slice();
  const nA = plus(A, n, d), nB = plus(B, n, d);
  for (const [P, nP] of [[A, nA], [B, nB]]) for (const [o, ko] of napojene(prvky, w, P)) {
    const druhy = ko === 'a' ? o.b : o.a, uo = jednotkovy(odcitaj(o.b, o.a)), X = priesecnik(druhy, uo, nP, u);
    o[ko] = zaokruhli(X || nP);      // rovnobežná (pokračovanie) – posunie sa s ňou
  }
  w.a = zaokruhli(nA); w.b = zaokruhli(nB);
}

export function zmenHrubku(prvky, w, t) {
  const posun = w.ref === 'l' ? (w.t - t) / 2 : w.ref === 'p' ? (t - w.t) / 2 : 0;      // ľavý líc = os + n·t/2 ostáva; pravý = os − n·t/2 ostáva
  w.t = t; posunRovnobezne(prvky, w, posun);
}

const odOsi = (ref, t) => ref === 'l' ? t / 2 : ref === 'p' ? -t / 2 : 0;      // kde je čiara steny od osi (+ = doľava)
export function zmenLic(prvky, w, ref) {
  const d = odOsi(w.ref || 'os', w.t) - odOsi(ref, w.t); w.ref = ref; posunRovnobezne(prvky, w, d);
}

// body = klikané body (reťaz), ref = 'os' | 'l' | 'p', t = hrúbka, zavreta = posledný bod = prvý → os reťaze (rovnaký počet bodov)
export function osZLica(body, ref, t, zavreta = false) {
  const d = ref === 'l' ? -t / 2 : ref === 'p' ? t / 2 : 0, n = body.length;
  if (!d || n < 2) return body.map(zaokruhli);
  const L = []; for (let i = 0; i < n - 1; i++) { const u = jednotkovy(odcitaj(body[i + 1], body[i])); L.push({P: plus(body[i], kolmy(u), d), u}); }
  if (zavreta) L.push(L[0]);
  return body.map((p, i) => {
    const pred = i > 0 ? L[i - 1] : zavreta ? L[L.length - 2] : null, za = i < L.length ? L[i] : null;
    if (pred && za && pred !== za) { const X = priesecnik(pred.P, pred.u, za.P, za.u); if (X) return zaokruhli(X); }
    const l = za || pred; return zaokruhli(plus(p, kolmy(l.u), d));
  });
}
