// Začiatok kusa krovu na hrane pod kurzorom (odkvap, líc stien, čiara): od čoho sa meria a presné miesto podľa čísla
//   (24. 12. používateľ: „super že je to od rohu.. ale neviem presne zadať dĺžku“, „chcem mať dĺžku aj vtedy, keď kreslím s funkciou, a nie keď už väzník je v streche“).
//   Miery: od najbližšieho rovnobežného kusa krovu, ktorý pri hrane začína, od kusa na druhej strane a od bližšieho rohu hrany (24. 12. používateľ: „väčšinou chcem zadávať skôr vzdialenosť od väzníka, potom možné iné hodnoty“). Platí zvýraznená, Tab = ďalšia; číslo + Enter alebo klik = začiatok presne tam.
//   Medzera, v ktorej je kurzor, sa dá rozdeliť na rovnaké diely, žiadny väčší ako zadaný raster – miesta sa len ukážu a dajú sa chytiť.
//   Od prvej číslice sa drží tej istej hrany a tých istých susedov, aj keď sa kurzor pohne.
// Vlastník: tento súbor (bez obrazovky okrem tabuľky ku kurzoru); zvonka zaciatokKrovu(druh() → typ kresleného prvku, drevá() → drevá modelu) → {miery(H (prichytenie.js odRohu)) → [{meno, d, O (od čoho), v (smer k začiatku), id? (sused), von? (kam je miesto na kótu – od susedov preč)}…], zacni(H) (od prvej číslice), pise(), miesto(číslo) → bod | null, dalsia() (Tab), delenie(H, po) → {n, d (dĺžka dielu), miesta: [bod…]} (medzera od suseda po suseda; kde sused nie je, po roh hrany), riadky(H, písané, miesto podľa čísla, delenie?) → tabuľka, zabudni(), zrus() (iný nástroj)}.
import {odcitaj, jednotkovy, kolmy, plus, skalar} from '../model/rovina.js';
import {diely} from '../model/rovnomerne.js';
import {riadokMiery} from './mieryKladenia.js';

const PRI_HRANE = 800, VEDLA = 100, mm = v => Math.round(v).toLocaleString('sk-SK');      // mm: sused začína najviac tak ďaleko od hrany a siaha aspoň tak ďaleko od nej
export function zaciatokKrovu(druh, dreva) {
  let L = null, akt = 0;      // L = miery od prvej číslice, akt = poradie miery, ktorú určí číslo
  // najbližší sused smerom k rohu E a smerom k F
  function susedia({X, E, F}) {
    const w = jednotkovy(odcitaj(F, E)), n = kolmy(w), S = [null, null];
    for (const y of dreva()) { if (y.p.typ !== druh() || !y.tvar || Math.abs(skalar(y.u, w)) > 0.02) continue; const na = y.tvar.S.map(s => skalar(odcitaj(plus(y.p.a, y.u, s), X), n)), blizko = Math.min(...na.map(Math.abs)), k = Math.abs(na[0]) < Math.abs(na[1]) ? 0 : 1; if (na[0] * na[1] > 0 && blizko > PRI_HRANE || Math.max(...na.map(Math.abs)) < VEDLA) continue;
      const O = plus(X, w, skalar(odcitaj(plus(y.p.a, y.u, y.tvar.S[k]), X), w)), d = skalar(odcitaj(X, O), w), i = d > 0 ? 0 : 1; if (Math.abs(d) < 1) continue; if (!S[i] || Math.abs(d) < S[i].d) S[i] = {meno: 'Od ' + (y.znacka || y.p.tid), d: Math.abs(d), O, v: w.map(c => c * Math.sign(d)), von: n.map(c => -c * Math.sign(na[1 - k])), id: y.p.id}; }
    return S;
  }
  const miery = H => L || [...susedia(H).filter(Boolean).sort((a, b) => a.d - b.d), {meno: 'Od rohu', d: skalar(odcitaj(H.X, H.E), jednotkovy(odcitaj(H.F, H.E))), O: H.E, v: jednotkovy(odcitaj(H.F, H.E))}];
  const teraz = M => Math.min(akt, M.length - 1);
  return {
    miery, pise: () => !!L, zabudni() { L = null; }, zrus() { L = null; akt = 0; },
    zacni(H) { L = miery(H); },
    delenie(H, po) { const w = jednotkovy(odcitaj(H.F, H.E)), [A, B] = susedia(H).map((s, i) => s ? s.O : i ? H.F : H.E), {n, d} = diely(skalar(odcitaj(B, A), w), po); return {n, d, miesta: Array.from({length: n - 1}, (_, i) => plus(A, w, d * (i + 1)))}; },
    dalsia(H) { const M = miery(H); akt = (teraz(M) + 1) % M.length; },
    miesto(v) { const q = L && v >= 0 && L[teraz(L)]; return q ? plus(q.O, q.v, v) : null; },
    riadky(H, pisane, X, R = null) { const M = miery(H), i = teraz(M); return M.map((q, j) => riadokMiery(q.meno, j === i && pisane ? pisane : mm(X ? Math.abs(skalar(odcitaj(X, q.O), q.v)) : q.d), {akt: j === i, tab: M.length > 1 && j === (i + 1) % M.length})).concat(R ? [riadokMiery('Rovnomerne', R.n + ' × ' + mm(R.d))] : []); },
  };
}
