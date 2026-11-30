// ================================================================== ÚNOSNOSŤ SPOJOV PODĽA EN 1995-1-1 (všeobecný, preukázateľný výpočet – používateľ 30. 11.)
// Predpoklady (vypisujú sa pri výsledku): drevo C24 (ρk = 350 kg/m³), trieda prostredia 1–2, krátkodobé zaťaženie (vietor) kmod = 0,9, γM = 1,3 (spoje),
// klince okrúhle fu = 600 MPa. Osová únosnosť klinca: ak výrobca nedeklaroval fax,k (EN 14592), počíta sa ako hladký klinec (8.3.2(6)) – na strane bezpečnosti.
export const EC5 = {rho: 350, kmod: 0.9, gM: 1.3, fu: 600, faxNail: null};
export const setFax = v => { EC5.faxNail = v > 0 ? v : null; };
const r1 = v => (Math.round(v * 10) / 10).toLocaleString('sk-SK'), r2 = v => (Math.round(v * 100) / 100).toLocaleString('sk-SK');

// klinec v spoji oceľ–drevo s tenkým plechom (t ≤ 0,5 d), jednostrižný; tpen = hĺbka v dreve
export function nailSteel(d, tpen, tSteel, faxDecl) {
  const {rho, fu} = EC5, L = [];
  const My = 0.3 * fu * Math.pow(d, 2.6); L.push(['My,Rk = 0,3 · fu · d^2,6', r1(My / 1000) + ' Nm', '(8.14)']);
  const fh = 0.082 * rho * Math.pow(d, -0.3); L.push(['fh,k = 0,082 · ρk · d^−0,3', r1(fh) + ' N/mm²', '(8.15)']);
  let fax, kpen = 1, smooth = !(faxDecl > 0);
  if (smooth) { fax = 20e-6 * rho * rho; kpen = tpen >= 12 * d ? 1 : tpen >= 8 * d ? tpen / (4 * d) - 2 : 0; L.push(['fax,k = 20·10⁻⁶ · ρk² (hladký klinec, výrobca nedeklaroval)', r2(fax) + ' N/mm²', '(8.25)']); if (kpen < 1) L.push(['hĺbka ' + r1(tpen) + ' mm < 12d → súčiniteľ (tpen / 4d − 2)', r2(kpen), '8.3.2(7)']); }
  else { fax = faxDecl; L.push(['fax,k – deklarované výrobcom (EN 14592)', r2(fax) + ' N/mm²', '']); }
  const Fax = fax * d * tpen * kpen; L.push(['Fax,Rk = fax,k · d · tpen' + (kpen < 1 ? ' · súčiniteľ' : ''), r1(Fax) + ' N', '(8.24)']);
  const J = 1.15 * Math.sqrt(2 * My * fh * d), rope = Math.min(Fax / 4, (smooth ? 0.15 : 0.5) * J);
  const Fv = Math.min(0.4 * fh * tpen * d, J + rope); L.push(['Fv,Rk = min(0,4·fh,k·t1·d ; 1,15·√(2·My,Rk·fh,k·d) + Fax,Rk/4)', r1(Fv) + ' N', '(8.9) tenký plech']);
  if (tSteel > 0.5 * d) L.push(['pozor: plech t = ' + r1(tSteel) + ' mm > 0,5 d – počítané ako tenký (na strane bezpečnosti)', '', '']);
  return {Fv, Fax, lines: L};
}

// ZDVIH (sanie vetra) na uhoľníkoch: zvislé rameno – klince v strihu do väzníka, vodorovné rameno – klince na vytiahnutie z pomúrnice
// R1 uhoľníka = min(nA · Fv,Rk ; nB · Fax,Rk); páčenie ramena (excentricita) sa neuvažuje – preto rozmiestnenie klincov v B pri ohybe
export function upliftAngles(ty, Lb, opt = {}) {
  const it = (ty.it || []).map(q => ({q, p: Lb.pr[q.pr]})).filter(o => o.p), U = it.filter(o => o.p.k === 'uhol'), N = it.find(o => o.p.k === 'klin');
  if (!U.length || !N) return null; const nU = U.reduce((a, o) => a + o.q.n, 0), nN = N.q.n, perLeg = Math.floor(nN / nU / 2); if (perLeg < 1) return null;
  const pr = U[0].p, np = N.p, d = np.d || 4, t = pr.t || 2, tpen = Math.min((np.l || 40) - t, opt.tWood || 45);
  const C = nailSteel(d, tpen, t, np.fax || EC5.faxNail), {kmod, gM} = EC5;
  const RA = perLeg * C.Fv, RB = perLeg * C.Fax, R1 = Math.min(RA, RB), Rk = nU * R1, Rd = Rk * kmod / gM;
  const lines = [['Uhoľník', `${nU}× ${pr.typ || pr.sk}`, ''], ['Klince', `${nN}× ${np.sk} → ${perLeg} na rameno`, ''], ['hĺbka klinca v dreve tpen = l − t', r1(tpen) + ' mm', ''], ...C.lines,
    ['zvislé rameno (do väzníka, strih): nA · Fv,Rk', r1(RA / 1000) + ' kN', ''], ['vodorovné rameno (do pomúrnice, vytiahnutie): nB · Fax,Rk', r1(RB / 1000) + ' kN', ''],
    ['R1,k jedného uhoľníka = min(…) – rozhoduje ' + (RB <= RA ? 'vytiahnutie z pomúrnice' : 'strih vo väzníku'), r2(R1 / 1000) + ' kN', ''], [`R1,k detailu = ${nU} · R1,k`, r2(Rk / 1000) + ' kN', ''],
    [`R1,d = kmod · R1,k / γM = ${EC5.kmod} · ${r2(Rk / 1000)} / ${EC5.gM}`, r2(Rd / 1000) + ' kN', '(2.17)']];
  return {Rk, Rd, gov: RB <= RA ? 'B' : 'A', smooth: !(np.fax > 0 || EC5.faxNail > 0), lines, np};
}

// výpočet pre typ detailu (zatiaľ uhoľníky; ostatné druhy sa doplnia)
export function detailCalc(ty, Lb) { return upliftAngles(ty, Lb); }
export const ec5Note = () => `C24 (ρk = ${EC5.rho} kg/m³) · trieda prostredia 1–2 · vietor kmod = ${EC5.kmod} · γM = ${EC5.gM} · klince fu = ${EC5.fu} MPa`;
