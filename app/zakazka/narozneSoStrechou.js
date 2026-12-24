// Kusy na nároží po zmene strechy: nárožný väzník a nárožná krokva si ľahnú na nové nárožie (vzdialenosť od neho ostane), krokva pokračuje za väzníkom rovnako ďaleko ako predtým a pred väzníkom vo vrchole sa obe zrežú; vejár sa natočí s nárožím a námetok ustúpi z kúta, do ktorého nárožný prišiel.
//   Nárožný, ktorý na nároží neleží, ale začína pri rohu, ide s rohom celý.
// Vlastník: tento súbor (súčasť krovSoStrechou.js); zvonka narozneKusy({…}) → {nanarozia(), natocVejar(x), zaKut(x)}; kusom hneď dopíše x.c (roh nárožného) a x.kRohu (roh, ku ktorému námetok patrí; −1 = žiadny).
import {odcitaj, kolmy, plus, skalar, vektorovy, dlzka} from '../model/rovina.js';
import {rohyValby, stranyStrechy, pokialNarozie, UZOL, ZA_KUTOM} from '../model/valba.js';

const PRI_NAROZI = 150, PRI_ROHU = 300, VO_VRCHOLE = 100, VEDLA = 5;      // mm: čiara leží na nároží; prvok začína pri rohu; koniec pri vrchole nárožia; vôľa medzi bokmi krokvy a námetku, pri ktorom leží
const desatina = q => q.map(v => Math.round(v * 10) / 10), rovnobezne = (u, v) => Math.abs(vektorovy(u, v)) < 0.02, na = (h, q) => skalar(h.v, odcitaj(q, h.P));

export function narozneKusy({r0, r, plochy0, plochy, Z, V, hrany, ine, zije, zrus, kratky, skonci, strana0, posun}) {
  const vedla = (L, c) => [L[(c - 1 + L.length) % L.length], L[c]], H0 = rohyValby({r: r0, plochy: plochy0}), H = rohyValby({r, plochy}), S = stranyStrechy(r), naNarozi = (q, h) => h && Math.abs(vektorovy(h.v, odcitaj(q, h.P))) < PRI_NAROZI && na(h, q) > 0, nove = c => { const i = Z.roh(c); return i == null ? null : H[i]; };
  for (const x of hrany) { x.c = H0.findIndex(h => naNarozi(x.p0.b, h) && Math.abs(vektorovy(h.v, odcitaj(x.p0.a, h.P))) < PRI_NAROZI && rovnobezne(h.v, x.u)); x.lezi = x.c >= 0; if (!x.lezi) x.c = r0.body.findIndex((q, i) => dlzka(odcitaj(q, x.p0.a)) < PRI_ROHU + 1.5 * Math.max(...vedla(Z.S0, i).map(e => e.p))); }      // začiatok pri rohu stien alebo pri rohu okraja strechy
  for (const x of ine) { const n = x.nosne.b, c = H0.findIndex(h => naNarozi(x.p0.b, h) && na(h, x.p0.b) < h.D - 1); x.kRohu = n && n.c >= 0 ? n.c : !n && x.pred !== 'KR' && c >= 0 ? c : -1; }

  // pokiaľ po nároží h rohu c (strany pred ním a za ním) siaha drevo hrubé t: po vrchol, alebo pred bok väzníka, ktorý vo vrchole stojí
  const pokial = (h, strany, vaz, kde, t) => strany.filter(e => e.sklon).map(e => { const T = plus(h.P, h.v, h.D), par = vaz.filter(x => rovnobezne(x.u, e.u) && (([a, b]) => skalar(odcitaj(T, a), odcitaj(b, a)) > 0 && skalar(odcitaj(T, b), odcitaj(a, b)) > 0)([x[kde].a, x[kde].b])).map(x => ({h: skalar(odcitaj(x[kde].a, e.A), e.n), t: x.sirka})).sort((a, b) => a.h - b.h); return pokialNarozie(h, e.n, par, t / 2); }).reduce((a, b) => b.D < a.D ? b : a);
  const inde = (h0, h) => dlzka(odcitaj(h0.P, h.P)) > 0.05 || dlzka(odcitaj(h0.v, h.v)) > 1e-4 || Math.abs(h0.D - h.D) > 0.5;
  return {
    nanarozia() {
      for (const x of hrany.filter(x => x.c >= 0)) { const {p, p0} = x, h0 = H0[x.c], h = nove(x.c); if (Z.roh(x.c) == null || x.lezi && !h) { zrus(x); continue; } if (!x.lezi) { posun(x, Z.posunRohu(x.c)); if (x.nosne.b) skonci(x); continue; }
        const [s0, s1] = [na(h0, p0.a), na(h0, p0.b)], bolo = pokial(h0, vedla(Z.S0, x.c), V, 'p0', x.sirka), je = pokial(h, vedla(S, Z.roh(x.c)), V.filter(zije), 'p', x.sirka), miesto = (s, k) => desatina(plus(plus(h.P, h.v, s), kolmy(h.v), vektorovy(h0.v, odcitaj(p0[k], h0.P))));
        x.h = h; x.t = Z.posunRohu(x.c); if (inde(h0, h)) { p.a = miesto(s0, 'a'); p.b = miesto(bolo.D - s1 < VO_VRCHOLE ? je.D - (bolo.D - s1) : s1, 'b'); } if (x.pred !== 'PN') continue; if (x.nosne.b) skonci(x);
        // horný pás za nosným: vlastný presah ostane, inak podľa typu, ale najviac po väzník vo vrchole
        const sam = p0.za >= 0 && !(bolo.presne && Math.abs(p0.za - Math.max(0, bolo.D - s1)) < 2), dosah = sam ? p0.za : x.typ.za || 0, volne = je.D - na(h, p.b); if (je.presne && dosah > volne) p.za = Math.max(0, Math.round(volne * 10) / 10); else if (!sam) delete p.za; }
      for (const x of hrany.filter(x => x.h && x.pred !== 'PN' && zije(x))) { const q = hrany.find(y => y.pred === 'PN' && y.c === x.c && zije(y)), medzera = q ? na(H0[x.c], x.p0.a) - na(H0[x.c], q.p0.b) : 0; if (medzera > 0) x.p.a = desatina(plus(q.p.b, x.h.v, medzera)); if (kratky(x, x.h.v)) zrus(x); }
    },
    // šikmý námetok vejára: jeho koniec na nároží ostane po dĺžke strany rovnako ďaleko od rohu, preto po otočení nárožia neprejde cez susedný námetok; bez nárožia nemá význam
    natocVejar(x) { const e = Z.S0[strana0(x)], h = nove(x.kRohu), h0 = H0[x.kRohu]; if (!e || !h0 || Math.abs(skalar(x.u, e.u)) < 0.05) return; if (!h) return void zrus(x); const k = skalar(h.v, e.u); if (Math.abs(k) < 0.1) return;
      const s = na(h0, x.p0.b), E0 = plus(plus(h0.P, h0.v, s), Z.posunRohu(x.kRohu)), E = plus(h.P, h.v, s * skalar(h0.v, e.u) / k); x.p.b = desatina(plus(x.p.b, odcitaj(E, E0))); },
    // námetok na nosnom, ku ktorému prišiel kút nosný × nárožný, ustúpi tesne zaň (tak ho kladie aj valbový koniec)
    zaKut(x) { const n = x.nosne.b; for (const q of hrany) { if (q.pred !== 'PN' || q.nosne.b !== n || !zije(q)) continue; const w = n.u, kut = k => { const u = odcitaj(q[k].b, q[k].a), d = vektorovy(u, w); return skalar(w, plus(q[k].a, u, vektorovy(odcitaj(n[k].a, q[k].a), w) / d)); }, od = k => skalar(w, x[k].b) - kut(k), d0 = od('p0'), d = od('p'); if (Math.abs(d) >= UZOL || Math.abs(d0) < UZOL) continue; const zn = Math.sign(d0), t = zn * ZA_KUTOM - d, priNom = ine.filter(y => y.pred === 'KR' && zije(y) && rovnobezne(y.u, x.u) && Math.abs(vektorovy(x.u, odcitaj(y.p0.a, x.p0.b))) < (x.sirka + y.sirka) / 2 + VEDLA && dlzka(odcitaj(y.p0.a, x.p0.b)) < PRI_ROHU + (x.typ.za || 0)); for (const y of [x, ...priNom]) posun(y, [w[0] * t, w[1] * t]);      // krokva leží vedľa svojho námetku
      if (ine.some(y => y !== x && y.nosne.b === n && zije(y) && Math.abs(skalar(w, y.p.b) - skalar(w, x.p.b)) < UZOL)) zrus(x); } },
  };
}
