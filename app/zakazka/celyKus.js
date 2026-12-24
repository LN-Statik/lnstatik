// Celý kus krovu z jedného miesta nad strechou: tenká čiara ho ukáže už pod kurzorom, dva kliky na tom istom mieste (alebo klik a Enter) ho položia; klik, posun a klik = vlastné dva body
//   (24. 12. používateľ na bledé ponuky: „toto automatické veci daj preč.. skús to robiť tak, aby to nešlo automaticky, ale aby ručne to išlo rýchlo spraviť“; potom poslal video s takýmto kreslením: „či by to nebolo lepšie“).
//   Väzník a väzba: cez celý dom po spáde roviny pod kurzorom; nad trojuholníkovou rovinou valby rovnobežne s jej odkvapom (tak tam stojí nosný). Väznica: vodorovne po rovine. Námetok: od odkvapu po koniec roviny pod kurzorom (skráti ho nosný alebo nárožie, ako pri dvoch bodoch).
//   Krokva: od nosného pod kurzorom (s námetkom sa prekrýva rovnako pred ním ako za ním), bez neho od kurzora, hore po koniec roviny. Nárožný, nárožná a úžľabná krokva: celá hrana strechy najbližšie ku kurzoru. Z miesta na hrane domu alebo strechy ide kus kolmo na ňu.
// Vlastník: tento súbor (čistý výpočet); zvonka celyKus(m, typ, X (miesto), id podlažia) → {a, b, hrana: [P, Q] | null (na ktorej kus začína), z (výška strechy v a, mm)} | null, celaHrana({r, plochy}, K, narozie) → [a, b] | null (nárožie alebo úžľabie od rohu domu po jeho vrch), uzTam(m, typ, {a, b, pd}) → bool (kus by stál v hotovom rovnobežnom kuse), poStreche(m, a, b, id podlažia, z) → [[x, y, z]…] (čiara po povrchu strechy).
import {odcitaj, jednotkovy, kolmy, plus, skalar, vektorovy, dlzka, plocha, vObryse} from '../model/rovina.js';
import {podklady, usekyStrechy} from '../model/podklad.js';
import {plochaNad, hranyStrechy} from '../model/nadvaznost.js';
import {obrysyDomu} from '../model/obrysDomu.js';
import {predvolenyTyp, typyDruhu} from '../model/dreva.js';
import {predpona, hrubkaVaznika, PO_JEDNOM} from '../model/druhy.js';

const NA_HRANE = 2, DNU = 20, DALEKO = 1e5, SPAD = 1e-3, SPICKA = 0.1;      // mm: miesto leží na hrane; tak ďaleko dnu sa zisťuje rovina strechy; plochá strecha spád nemá (sklon); rovina, ktorá je hore užšia ako desatina odkvapu, je valba
const desatina = q => q.slice(0, 2).map(v => Math.round(v * 10) / 10), hrany = B => B.map((P, i) => [P, B[(i + 1) % B.length]]), naUsecke = (P, Q, K) => { const e = odcitaj(Q, P), t = Math.max(0, Math.min(1, skalar(odcitaj(K, P), e) / (skalar(e, e) || 1))); return plus(P, e, t); }, naHrane = (P, Q, X) => dlzka(odcitaj(naUsecke(P, Q, X), X)) <= NA_HRANE;

// obrysy, od ktorých sa krov kladie: líc domu a okraj strechy aj s presahom
const obrysy = (m, nad, pdId) => { const steny = m.prvky.filter(p => p.typ === 'stena' && p.pd === pdId); return [...(steny.length ? obrysyDomu(steny) : []), ...(nad ? [nad.r.body, nad.obrys || []] : [])].map(B => B.map(q => q.slice(0, 2))).filter(B => B.length > 2); };
// strana, na ktorej miesto X leží: {n (smer dnu), B (obrys)} | null; v rohu tá dlhšia
function strana(O, X) {
  let naj = null; for (const B of O) for (const [P, Q] of hrany(B)) { const L = dlzka(odcitaj(Q, P)); if (L < DNU || !naHrane(P, Q, X) || naj && naj.L >= L) continue; const k = kolmy(jednotkovy(odcitaj(Q, P))), zn = plocha(B) > 0 ? 1 : -1; naj = {L, n: [k[0] * zn, k[1] * zn], B}; } return naj;
}
export function celaHrana({r, plochy}, K, narozie) {
  const H = hranyStrechy(plochy).filter(h => h.narozie === narozie), vzd = h => dlzka(odcitaj(naUsecke(h.A.slice(0, 2), h.B.slice(0, 2), K), K)), h = H.sort((x, y) => vzd(x) - vzd(y))[0]; if (!h) return null;
  const roh = r.body.find(q => dlzka(odcitaj(q, h.A)) < dlzka(odcitaj(h.B, h.A)) && Math.abs(vektorovy(jednotkovy(odcitaj(h.B, h.A)), odcitaj(q, h.A))) < 1); return [desatina(roh || h.A), desatina(h.B)];
}
// rovina, ktorá sa hore zbieha do špičky (valba): jej horná hrana v smere v je oproti odkvapu krátka
function jeValba(f, v) { const Z = f.body.map(q => q[2]), sirka = z => { const S = f.body.filter(q => Math.abs(q[2] - z) < 1).map(q => skalar(q, v)); return Math.max(...S) - Math.min(...S); }; return sirka(Math.max(...Z)) < SPICKA * sirka(Math.min(...Z)); }
// kde čiara z X v smere u prvýkrát opustí obrys (mm) | Infinity
const kraj = (B, X, u) => hrany(B).reduce((naj, [P, Q]) => { const e = odcitaj(Q, P), d = vektorovy(u, e); if (Math.abs(d) < 1e-9) return naj; const w = odcitaj(P, X), t = vektorovy(w, e) / d, q = vektorovy(w, u) / d; return t > NA_HRANE && q >= 0 && q <= 1 ? Math.min(naj, t) : naj; }, Infinity);

export function celyKus(m, typ, X, pdId) {
  const pred = predpona(typ.id), Pk = podklady(m.prvky, m.podlazia), nad0 = Pk.strechaNad(pdId, X, [1, 0], -DNU, DNU); if (PO_JEDNOM.has(pred)) { const h = nad0 && celaHrana(nad0, X, pred !== 'UK'); return h && {a: h[0], b: h[1], hrana: null, z: 0}; }
  const O = obrysy(m, nad0, pdId), s = strana(O, X), S = s ? plus(X, s.n, DNU) : X, nad = Pk.strechaNad(pdId, S, [1, 0], -1, 1), f = nad && plochaNad(nad.plochy, S), g = f ? Math.hypot(f.rov[0], f.rov[1]) : 0, u = g > SPAD ? [f.rov[0] / g, f.rov[1] / g] : null;
  const vyska = q => { const x = nad && (plochaNad(nad.plochy, q) || plochaNad(nad.plochy, plus(q, odcitaj(S, q), DNU / (dlzka(odcitaj(S, q)) || 1)))) || f; return x ? x.rov[0] * q[0] + x.rov[1] * q[1] + x.rov[2] : 0; }, hotovo = (a, b) => ({a: desatina(a), b: desatina(b), hrana: O.flatMap(hrany).find(([P, Q]) => naHrane(P, Q, a)) || null, z: vyska(a)});
  if (pred === 'N' || pred === 'KR') { if (!u || s && skalar(u, s.n) < 0.9) return null; const U = usekyStrechy(S, u, -DALEKO, DALEKO, nad.plochy, 0), x = U && U.find(q => q[0] <= 0 && q[1] >= 0); if (!x) return null; const b = plus(S, u, x[1]); if (pred === 'N') return hotovo(s ? X : plus(S, u, x[0]), b);      // od štítu námetok nejde
    let od = null; for (const v of m.prvky) { if (v.pd !== pdId || !v.tid || predpona(v.tid) !== 'V') continue; const e = odcitaj(v.b, v.a), sin = vektorovy(u, e) / dlzka(e); if (Math.abs(sin) < 0.2) continue; const w = odcitaj(v.a, S), t = vektorovy(w, e) / dlzka(e) / sin, q = vektorovy(w, u) / sin; if (q < 0 || q > dlzka(e)) continue; const T = m.typy.find(y => y.id === v.tid), pol = hrubkaVaznika(T, v) / 2 / Math.abs(sin), n = typyDruhu(m.typy, 'vaznik', 'N').pop() || predvolenyTyp('vaznik', 'N'), z = t - pol - (n.za || 0); if (z <= DNU && t > x[0] && (od == null || z > od)) od = z; }
    return hotovo(od == null ? X : plus(S, u, od), b); }
  const B = s ? s.B : O.slice().reverse().find(q => vObryse(q, X)); if (!B) return null; const v = s ? s.n : u && (pred === 'P' || jeValba(f, kolmy(u)) ? kolmy(u) : u); if (!v) return null;
  const [d1, d2] = [s ? 0 : kraj(B, X, [-v[0], -v[1]]), kraj(B, X, v)]; if (!(d1 + d2 < DALEKO)) return null; const [p, q] = [plus(X, v, -d1), plus(X, v, d2)]; return d1 <= d2 ? hotovo(p, q) : hotovo(q, p);
}
export function uzTam(m, typ, p) {
  const u = jednotkovy(odcitaj(p.b, p.a)), L = dlzka(odcitaj(p.b, p.a)), T = new Map(m.typy.map(t => [t.id, t])), hrubka = (t, q) => t.t ? hrubkaVaznika(t, q) : t.ks || t.s || 0; return m.prvky.some(q => { const t = q.a && q.b && q.pd === p.pd && T.get(q.tid); if (!t || predpona(q.tid) !== predpona(typ.id)) return false;
    const vola = (hrubka(typ, p) + hrubka(t, q)) / 2 - NA_HRANE; if ([q.a, q.b].some(k => Math.abs(vektorovy(u, odcitaj(k, p.a))) > vola)) return false; const [a, b] = [q.a, q.b].map(k => skalar(u, odcitaj(k, p.a))).sort((x, y) => x - y); return Math.min(b, L) - Math.max(a, 0) > L / 2; });
}
// čiara a → b po povrchu strechy (v 3D leží na nej): body [x, y, z] v mm; mimo strechy vo výške z
export function poStreche(m, a, b, pdId, z = 0) {
  const e = odcitaj(b, a), L = dlzka(e); if (L < 1) return []; const u = jednotkovy(e), nad = podklady(m.prvky, m.podlazia).strechaNad(pdId, a, u, 0, L), U = nad && usekyStrechy(a, u, 0, L, nad.plochy); if (!U) return [a, b].map(q => [q[0], q[1], z]);
  return [...U.map(x => [x[0], x]), [U[U.length - 1][1], U[U.length - 1]]].map(([s, x]) => [...plus(a, u, s), x[2] * s + x[3]]);
}
