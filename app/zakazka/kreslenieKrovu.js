// Kreslenie krovu (22. 12. používateľ: „A má byť hlavné kreslenie“): väzník, priečna väzba aj väznica (pozdĺžna väzba) = čiara (2 body) a rad po kurzor.
// Náhľad aj výsledok počíta tá istá funkcia. Vlastník: tento súbor; model mení až kreslenie.js.
// Zvonka typNastroja(typy, druh, moznosti) → typ, navrhPanel(model, K, moznosti, {pd, hl}) → {id, prvky, typy, popis} | {chyba}, navrhKrovu(druh, model, body, K, moznosti, {pd, hl}) → {prvky, ids, typy, popis(krov), chyba(), platne()}, bodRadu(body, K, L) → bod v kolmej vzdialenosti L na strane K,
//   drevoPod(krov, [x, y], obr) → id prvku najviac DOSAH px od kurzora (v pôdoryse je drevo úzke).
import {radVazieb} from '../model/vaznik.js';
import {hreben, dosadnutie} from '../model/krov.js';
import {drevaModelu, typyDruhu, predvolenyTyp} from '../model/dreva.js';
import {odcitaj, jednotkovy, kolmy, plus, vektorovy, dlzka} from '../model/rovina.js';
import {PODDRUHY, RADI_SA, predpona, hrubkaVaznika, noveCislo} from '../model/druhy.js';
import {podklady} from '../model/podklad.js';
import {skrat, ukonciNa, naNosne, nosnyPriKonci, naNarozie, rovinaNad} from '../model/nadvaznost.js';
import {navrhPanelu} from '../model/panel.js';
import {noveId} from '../projekt/model.js';

const DOSAH = 6, PREDPONA = {vaznik: 'v', krov: 'k', vaznica: 'w', panel: 'n'}, mm = n => Math.round(n).toLocaleString('sk-SK') + ' mm';

// poddruh podľa vybratého typu alebo predpony v nastaveniach nástroja (o.pred); typ, ktorý ešte nie je v modeli, sa pridá
//   bez výberu sa berie posledný typ s pásmi podľa strechy; pás zlomený v reze sa na nový väzník sám neprenesie (22. 12. používateľ: „nakreslilo to väzník nie s rovným pásom, neviem prečo“)
const rovny = t => !(t.dl || t.hl || t.hk || t.dk), ZAKLAD = ['t', 'hp', 'dp', 'di', 'pole', 'kr', 'za'];
export const typNastroja = (typy, druh, o) => { const pred = o.pred || PODDRUHY[druh][0][0], L = typyDruhu(typy, druh, pred); const vyb = L.find(t => t.id === o.tid) || L.filter(rovny).pop(); if (vyb) return vyb;
  const P = predvolenyTyp(druh, pred), z = L[L.length - 1]; return z ? {...P, ...Object.fromEntries(ZAKLAD.filter(k => z[k] != null).map(k => [k, z[k]])), id: noveCislo(typy, pred)} : P; };
// námetok, nárožný väzník a krokvička: a je vždy dolu, nárožný prvok leží presne na nároží a koniec b sa skráti po nosný prvok alebo nárožie (nadvaznost.js)
function polovicny(m, typy, typ, a, b, pd) {
  const pred = predpona(typ.id); if (!RADI_SA.has(pred)) return {a, b}; const u = jednotkovy(odcitaj(b, a)), Pk = podklady(m.prvky, m.podlazia), nad = Pk.strechaNad(pd, a, u, 0, dlzka(odcitaj(b, a))); if (!nad) return {a, b};
  const S = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], r = rovinaNad(nad.plochy, S); if (r && r[0] * u[0] + r[1] * u[1] < -1e-6) [a, b] = [b, a]; if (pred === 'PN' || pred === 'NK') [a, b] = naNarozie(nad.plochy, a, b);
  const {nosny, ...k} = skrat({prvky: m.prvky, typy, nad, pd}, a, b, typ.t ? hrubkaVaznika(typ) : typ.ks, pred);
  return nosny && (pred === 'N' || pred === 'PN') ? {...k, za: Math.round(dlzka(odcitaj(b, a)) - dlzka(odcitaj(k.b, a)))} : k;
}
// panel v rovine strechy (zavetrovací väzník, rebrík): stačí jeden klik, miesto si nájde medzi väzníkmi
export function navrhPanel(m, K, o, {pd, hl}) {
  const typ = typNastroja(m.typy, 'panel', o), N = navrhPanelu({prvky: m.prvky, podlazia: m.podlazia, V: drevaModelu(m.prvky, m.typy, m.podlazia)}, K, pd, predpona(typ.id)); if (N.chyba) return N;
  const id = noveId(m.prvky, PREDPONA.panel); return {id, typy: m.typy.some(t => t.id === typ.id) ? m.typy : m.typy.concat([typ]), prvky: m.prvky.concat([{id, typ: 'panel', pd, hl, ...N, tid: typ.id}]), popis: typ.id + ' · ' + mm(dlzka(odcitaj(N.b, N.a)))};
}

export function navrhKrovu(druh, m, body, K, o, {pd, hl}) {
  const typ = typNastroja(m.typy, druh, o), typy = m.typy.some(t => t.id === typ.id) ? m.typy : m.typy.concat([typ]);
  const a = body[0], b = body[1] || K, prvky = m.prvky.slice(), ids = [], hrubka = typ.t ? hrubkaVaznika(typ) : typ.ks || typ.s;
  let za = null;      // klik ďalej za nosným väzníkom = pokiaľ má ísť horný pás námetku a nárožného; celý rad ho má podľa prvého kusu
  if (dlzka(odcitaj(b, a)) >= 1) for (const [A, B] of body[1] ? radVazieb(a, b, K, o.roz, o.koniec, hrubka) : [[a, b]]) { const id = noveId(prvky, PREDPONA[druh]), p = {id, typ: druh, pd, hl, ...polovicny(m, typy, typ, A, B, pd), tid: typ.id}; if (dlzka(odcitaj(p.b, p.a)) < 1) continue; if (druh === 'vaznik' && predpona(typ.id) === 'V') Object.assign(p, naNosne(m.prvky, typy, p));      // koniec na inom väzníku skončí na jeho boku
    if (druh === 'vaznica') { const z = dosadnutie(m.prvky, typy, m.podlazia, p); p.z = z == null ? typ.v : z; }      // návrh výšky pri kreslení (pod krokvy, bez strechy na stenu); ďalej ju mení len používateľ
    const priamo = p.rb == null || predpona(typ.id) === 'PN'; if (za == null) za = priamo && p.za || 0; delete p.za; if (priamo && za > (typ.za || 0)) p.za = za;
    ids.push(id); prvky.push(p); }
  let ukoncene = 0; if (druh === 'vaznik') for (const q of ukonciNa(prvky, typy, prvky.filter(p => ids.includes(p.id)))) { prvky[prvky.findIndex(p => p.id === q.id)] = q; ukoncene++; }      // nezáleží, čo sa nakreslilo skôr; vidno to už v náhľade
  const nove = V => V.filter(x => ids.includes(x.p.id)), spocitaj = () => nove(drevaModelu(prvky, typy, m.podlazia));
  return {prvky, ids, typy, chyba: () => (spocitaj()[0] || {}).chyba || null,
    platne() { const zle = new Set(spocitaj().filter(x => x.chyba).map(x => x.p.id)); return prvky.filter(p => !zle.has(p.id)); },      // miesta radu mimo strechy sa vynechajú
    popis(V) { const N = nove(V); if (!N.length) return ''; if (N[0].chyba && !body[1]) return N[0].chyba;
      const nosne = druh === 'vaznik' && predpona(typ.id) === 'V' ? [...new Set(['a', 'b'].map(k => nosnyPriKonci(m.prvky, typy, N[0].p, k)).filter(Boolean).map(q => (V.find(x => x.p.id === q.id) || {}).znacka))].filter(Boolean) : [], sk = (nosne.length ? ' · na ' + nosne.join(', ') : '') + (ukoncene ? ' · ukončí na sebe ' + ukoncene + ' ks' : ''), za = ids.length === 1 && prvky.find(p => p.id === ids[0]).za; if (!body[1]) { const h = druh === 'vaznica' ? hreben(m.prvky, typy, m.podlazia, N[0].p) : null; return mm(dlzka(odcitaj(b, a))) + (h != null ? ' · od hrebeňa ' + mm(Math.abs(h)) : '') + (za ? ' · horný pás ' + mm(za) + ' za väzník' : '') + sk; }
      const d = Math.abs(vektorovy(jednotkovy(odcitaj(b, a)), odcitaj(K, a))), zv = o.roz ? Math.round(d % o.roz) : 0;
      return N.filter(x => x.tvar).length + ' ks · ' + mm(d) + (o.koniec && zv >= hrubka && d > o.roz ? ' · posledné pole ' + mm(zv).slice(0, -3) : '') + sk; }};
}
export function bodRadu([a, b], K, L) { const u = jednotkovy(odcitaj(b, a)); return plus(a, kolmy(u), (Math.sign(vektorovy(u, odcitaj(K, a))) || 1) * L).map(Math.round); }

export function drevoPod(V, [mx, my], obr) {
  let naj = DOSAH, id = null;
  for (const x of V) { const [A, B] = x.tvar.S.map(s => obr(plus(x.p.a, x.u, s), x.tvar.z0)), e = odcitaj(B, A), L2 = e[0] * e[0] + e[1] * e[1] || 1, t = Math.max(0, Math.min(1, ((mx - A[0]) * e[0] + (my - A[1]) * e[1]) / L2)), d = Math.hypot(mx - A[0] - e[0] * t, my - A[1] - e[1] * t); if (d < naj) { naj = d; id = x.p.id; } }
  return id;
}
