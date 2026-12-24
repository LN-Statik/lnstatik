// Začiatok kusa krovu na hrane pod kurzorom (odkvap, líc stien, čiara): od čoho sa meria a presné miesto podľa čísla
//   (24. 12. používateľ: „super že je to od rohu.. ale neviem presne zadať dĺžku“, „chcem mať dĺžku aj vtedy, keď kreslím s funkciou, a nie keď už väzník je v streche“).
//   Miery: od bližšieho rohu hrany, od najbližšieho rovnobežného kusa krovu, ktorý pri nej začína, a od kusa na druhej strane. Platí zvýraznená, Tab = ďalšia; číslo + Enter alebo klik = začiatok presne tam.
//   Od prvej číslice sa drží tej istej hrany a tých istých susedov, aj keď sa kurzor pohne.
// Vlastník: tento súbor (bez obrazovky okrem tabuľky ku kurzoru); zvonka zaciatokKrovu(druh() → typ kresleného prvku, drevá() → drevá modelu) → {miery(H (prichytenie.js odRohu)) → [{meno, d, O (od čoho), v (smer k začiatku), id? (sused), von? (kam je miesto na kótu – od susedov preč)}…], zacni(H) (od prvej číslice), pise(), miesto(číslo) → bod | null, dalsia() (Tab), riadky(H, písané, miesto podľa čísla) → tabuľka, zabudni(), zrus() (iný nástroj)}.
import {h} from '../spolocne/ui.js';
import {odcitaj, jednotkovy, kolmy, plus, skalar} from '../model/rovina.js';

const PRI_HRANE = 800, VEDLA = 100, mm = v => Math.round(v).toLocaleString('sk-SK');      // mm: sused začína najviac tak ďaleko od hrany a siaha aspoň tak ďaleko od nej
export function zaciatokKrovu(druh, dreva) {
  let L = null, akt = 0;      // L = miery od prvej číslice, akt = poradie miery, ktorú určí číslo
  function miery({X, E, F}) {
    if (L) return L; const w = jednotkovy(odcitaj(F, E)), n = kolmy(w), S = [null, null];
    for (const y of dreva()) { if (y.p.typ !== druh() || !y.tvar || Math.abs(skalar(y.u, w)) > 0.02) continue; const na = y.tvar.S.map(s => skalar(odcitaj(plus(y.p.a, y.u, s), X), n)), blizko = Math.min(...na.map(Math.abs)), k = Math.abs(na[0]) < Math.abs(na[1]) ? 0 : 1; if (na[0] * na[1] > 0 && blizko > PRI_HRANE || Math.max(...na.map(Math.abs)) < VEDLA) continue;
      const O = plus(X, w, skalar(odcitaj(plus(y.p.a, y.u, y.tvar.S[k]), X), w)), d = skalar(odcitaj(X, O), w), i = d > 0 ? 0 : 1; if (Math.abs(d) < 1) continue; if (!S[i] || Math.abs(d) < S[i].d) S[i] = {meno: 'Od ' + (y.znacka || y.p.tid), d: Math.abs(d), O, v: w.map(c => c * Math.sign(d)), von: n.map(c => -c * Math.sign(na[1 - k])), id: y.p.id}; }
    return [{meno: 'Od rohu', d: skalar(odcitaj(X, E), w), O: E, v: w}, ...S.filter(Boolean).sort((a, b) => a.d - b.d)];
  }
  const teraz = M => Math.min(akt, M.length - 1);
  return {
    miery, pise: () => !!L, zabudni() { L = null; }, zrus() { L = null; akt = 0; },
    zacni(H) { L = miery(H); },
    dalsia(H) { const M = miery(H); akt = (teraz(M) + 1) % M.length; },
    miesto(v) { const q = L && v >= 0 && L[teraz(L)]; return q ? plus(q.O, q.v, v) : null; },
    riadky(H, pisane, X) { const M = miery(H), i = teraz(M); return M.map((q, j) => h('div', {trieda: j === i ? 'on' : ''}, h('span', {}, q.meno), h('b', {}, j === i && pisane ? pisane : mm(X ? Math.abs(skalar(odcitaj(X, q.O), q.v)) : q.d)), h('kbd', {}, M.length > 1 && j === (i + 1) % M.length ? 'Tab' : ''))); },
  };
}
