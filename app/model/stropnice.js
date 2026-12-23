// Rozloženie stropníc do obrysu stropu (čistý výpočet v rovine stropu): s = vzdialenosť po smere stropníc, k = kolmo naň (mm).
//   Poradie: čelá → krajné stropnice → stropnice pri bokoch otvorov → raster → výmeny a skrátenie stropníc, ktoré otvor pretína. Bez statiky – len tvar.
//   Os rastra musí byť podopretá (stýkajú sa na nej dosky): keď ju kryje iná stropnica, ďalšia sa nepridá; keď jej niečo prekáža, dosadne tesne vedľa.
// Vlastník: tento súbor (KNOW-HOW, časom na server); zvonka rozlozStropnice({L (obrys [[s, k]…]), typ (strop.js), otvory [{id, s0, s1, k0, k1, sikmy}], ro (posun rastra), rk (raster od druhého kraja)})
//   → {J: [stropnice {k0, k1, s0, s1, kluc, v0?, v1? (koniec visí na výmene)}], W: [výmeny {s0, s1, k0, k1, kluc}], C: [čelá {a (roh), e (smer hrany), od, po, zn (strana dovnútra), kluc}], chyby: [{o (id otvoru), t}]}, miestoNapisu(J, prekazky [obrys…], stred [s, k]) → [s, k]
import {odcitaj, jednotkovy, kolmy, plus, skalar, vektorovy, priesecnik, plocha, dlzka, orez} from './rovina.js';

const E = 0.5, KRATKY = 100, ROVNO = 0.035;      // mm: rovnaká poloha; kratší zvyšok stropnice sa nerobí; hrana odklonená od stropníc najviac o 2° (sínus) je s nimi rovnobežná
const spolu = (a, b) => Math.min(a[1], b[1]) - Math.max(a[0], b[0]);      // dĺžka spoločnej časti dvoch úsekov

// úseky [od, do], kde je celý pás k0…k1 vnútri obrysu
function useky(L, k0, k1) {
  const naCiare = k => {
    const S = L.flatMap((a, i) => { const b = L[(i + 1) % L.length]; return a[1] > k !== b[1] > k ? [a[0] + (b[0] - a[0]) * (k - a[1]) / (b[1] - a[1])] : []; }).sort((a, b) => a - b);
    return S.flatMap((s, i) => i % 2 ? [[S[i - 1], s]] : []);
  };
  const prienik = (A, B) => A.flatMap(a => B.filter(b => spolu(a, b) > E).map(b => [Math.max(a[0], b[0]), Math.min(a[1], b[1])]));
  const ciary = [k0 + 0.01, k1 - 0.01, ...L.flatMap(q => [q[1] - 0.01, q[1] + 0.01]).filter(k => k > k0 && k < k1)];
  return ciary.map(naCiare).reduce(prienik);
}
// obrys odsadený dnu: hrana i o D[i]
function odsad(L, D) {
  const zn = Math.sign(plocha(L)) || 1, H = L.map((a, i) => { const e = jednotkovy(odcitaj(L[(i + 1) % L.length], a)); return {P: plus(a, kolmy(e), zn * D[i]), e}; });
  return H.map((h, i) => { const g = H[(i + H.length - 1) % H.length]; return priesecnik(g.P, g.e, h.P, h.e) || h.P; });
}

export function rozlozStropnice({L, typ, otvory, ro = 0, rk = false}) {
  const {b, celo} = typ, zn = Math.sign(plocha(L)) || 1, chyby = [], C = [], W = []; let J = [];
  const hrany = L.map((a, i) => { const v = odcitaj(L[(i + 1) % L.length], a), e = jednotkovy(v); return {a, e, dl: dlzka(v), rovno: Math.abs(e[1]) < ROVNO}; });
  const dnu = odsad(L, hrany.map(h => h.rovno ? 0 : celo));      // stropnice končia pri čelách
  const cez = (x, k0, k1, s0, s1) => spolu([x.k0, x.k1], [k0, k1]) > E && spolu([x.s0, x.s1], [s0, s1]) > E;
  const pridaj = (k, [s0, s1], kluc) => { if (J.some(x => cez(x, k, k + b, s0, s1))) return false; J.push({k0: k, k1: k + b, s0, s1, kluc}); return true; };

  // 1. čelá na hranách naprieč stropnicami; v rohu dvoch čiel sa druhé začína až za hrúbkou prvého
  if (celo) hrany.forEach((h, i) => {
    if (h.rovno) return; const g = hrany[(i + L.length - 1) % L.length];
    C.push({a: h.a, e: h.e, od: g.rovno ? 0 : celo * (1 + Math.abs(skalar(h.e, g.e))) / Math.max(0.2, Math.abs(vektorovy(h.e, g.e))), po: h.dl, zn, kluc: 'c' + i});
  });
  // 2. krajné stropnice pozdĺž hrán, ktoré sú s nimi rovnobežné
  if (typ.kraj) hrany.forEach((h, i) => {
    if (!h.rovno) return; const k = zn * h.e[0] > 0 ? h.a[1] : h.a[1] - b, od = Math.min(h.a[0], h.a[0] + h.e[0] * h.dl);
    useky(dnu, k, k + b).filter(U => spolu(U, [od, od + h.dl]) > 10).forEach((U, j) => pridaj(k, U, 'k' + i + '.' + j));
  });
  // 3. stropnica tesne pri každom boku otvoru
  for (const o of otvory) {
    if (o.sikmy) { chyby.push({o: o.id, t: 'otvor nie je rovnobežný so stropnicami'}); continue; }
    for (const [k, bok] of [[o.k0 - b, 'l'], [o.k1, 'p']]) { const U = useky(dnu, k, k + b).find(q => q[0] <= o.s0 + E && q[1] >= o.s1 - E); if (U) pridaj(k, U, o.id + ':' + bok); }
  }
  // 4. raster osí od kraja
  const K = L.map(q => q[1]), kM = Math.min(...K), kX = Math.max(...K);
  for (let i = 1; i * typ.roz + ro < kX - kM; i++) {
    const d = i * typ.roz + ro; if (d <= 0) continue;
    const os = rk ? kX - d : kM + d, k = os - b / 2, U = useky(dnu, k, k + b);
    (U.length ? U : useky(dnu, os - 1, os + 1)).forEach((pole, j) => {
      const vCeste = J.filter(x => cez(x, k, k + b, ...pole)); if (vCeste.some(x => os - x.k0 >= typ.uz - E && x.k1 - os >= typ.uz - E)) return;
      const miesta = [k, ...vCeste.flatMap(x => rk ? [x.k0 - b, x.k1] : [x.k1, x.k0 - b])].filter(q => Math.abs(q - k) <= b + E).sort((p, q) => Math.abs(p - k) - Math.abs(q - k));
      miesta.some(q => { const V = useky(dnu, q, q + b).find(x => spolu(x, pole) > KRATKY); return V && pridaj(q, V, 'r' + i + '.' + j); });
    });
  }
  // 5. výmeny medzi najbližšími celými stropnicami; čo otvor pretína, sa skráti a visí na nich
  for (const o of otvory) {
    if (o.sikmy) continue;
    const s0 = o.s0 - typ.vym * b, s1 = o.s1 + typ.vym * b, cele = J.filter(x => x.s0 <= s0 + E && x.s1 >= s1 - E);
    const l = Math.max(...cele.filter(x => x.k1 <= o.k0 + E).map(x => x.k1)), p = Math.min(...cele.filter(x => x.k0 >= o.k1 - E).map(x => x.k0));
    if (!Number.isFinite(l) || !Number.isFinite(p)) { chyby.push({o: o.id, t: 'otvor zasahuje na kraj stropu – výmena nemá na čom visieť'}); continue; }
    const pretina = x => cez(x, o.k0, o.k1, s0, s1), zvysky = x => [...(s0 - x.s0 >= KRATKY ? [{...x, s1: s0, kluc: x.kluc + 'a', v1: true}] : []), ...(x.s1 - s1 >= KRATKY ? [{...x, s0: s1, kluc: x.kluc + 'b', v0: true}] : [])];
    J = J.filter(x => !pretina(x)).concat(J.filter(pretina).flatMap(zvysky));
    for (let j = 0; j < typ.vym; j++) W.push({s0: o.s0 - (j + 1) * b, s1: o.s0 - j * b, k0: l, k1: p, kluc: o.id + ':v' + j}, {s0: o.s1 + j * b, s1: o.s1 + (j + 1) * b, k0: l, k1: p, kluc: o.id + ':w' + j});
  }
  return {J, W, C, chyby};
}

// kam dať nápis: do poľa medzi dvoma susednými stropnicami, kde nezavadzia otvor ani stena, čo najbližšie k stredu stropu
const NAPIS = {dlzka: 2500, vyska: 300};      // mm: väčšie voľné miesto už nápisu nepomôže
export function miestoNapisu(J, prekazky, stred) {
  const rady = [...new Set(J.map(x => x.k0))].sort((a, b) => a - b).map(k => { const R = J.filter(x => x.k0 === k); return {k0: k, k1: R[0].k1, s0: Math.min(...R.map(x => x.s0)), s1: Math.max(...R.map(x => x.s1))}; });
  const volne = rady.slice(1).flatMap((p, i) => {
    const l = rady[i]; let U = [[Math.max(l.s0, p.s0), Math.min(l.s1, p.s1)]];
    for (const B of prekazky) { const S = orez(orez(B, 0, 1, -p.k0), 0, -1, l.k1).map(q => q[0]); if (S.length) U = U.flatMap(([a, b]) => [[a, Math.min(b, ...S)], [Math.max(a, ...S), b]]).filter(([a, b]) => b > a); }
    return U.map(([a, b]) => { const kraj = Math.min(NAPIS.dlzka, b - a) / 2, bod = [Math.max(a + kraj, Math.min(b - kraj, stred[0])), (l.k1 + p.k0) / 2]; return {bod, miesta: Math.min(1, (b - a) / NAPIS.dlzka) * Math.min(1, (p.k0 - l.k1) / NAPIS.vyska), d: dlzka(odcitaj(bod, stred))}; });
  });
  return volne.length ? volne.reduce((m, x) => x.miesta > m.miesta + 0.01 || (x.miesta > m.miesta - 0.01 && x.d < m.d) ? x : m).bod : stred;
}
