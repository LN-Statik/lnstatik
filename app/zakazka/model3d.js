// Model projektu na ploche (jedna scéna pre 2D aj 3D): steny, pomúrnice, strešné roviny. Model v mm, scéna v m.
// Prestavia sa pri každej zmene modelu alebo zobrazenia (modely sú malé – jednoduché a bez chýb). Vzhľad (materiály, hrany) je v materialy.js.
// Vlastník: tento súbor; zvonka model3d(scena, stav, zobrazenie) → {objekty() (dajú sa vybrať), vyber(ids), nad(id), docasne(prvky, zvyrazni, typy?), krov() (drevá na ploche aj s náhľadom), dreva() (drevá modelu bez náhľadu), pohlad(k), obal(ids?) (celý model alebo len tieto prvky), zrus()}.
//   docasne = náhľad počas úpravy / kreslenia: plocha ukáže tieto prvky namiesto modelu (zvýraznené ako vybraté); null = späť na model.
import * as THREE from '../vendor/three.module.min.js';
import {obrys} from '../model/obrys.js';
import {textNaPloche} from './text3d.js';
import {telesaModelu, kolizieTelies} from '../model/kolizie.js';
import {plochyStrechy, idPlochy} from '../model/strecha.js';
import {drevaModelu} from '../model/dreva.js';
import {plus} from '../model/rovina.js';
import {VZHLAD} from './materialy.js';
import {dosky} from './doska.js';
import {miestoZnacky, stranaZnacky} from '../model/znacky.js';
import {deleniePasov} from '../model/delenie.js';
import {jeKresba, druhKresby, jePopis} from '../model/kresba.js';
import {pomocneKot} from '../model/koty.js';
import {farbaCiary, useckyNaPloche, lomena} from './ciary.js';
import {objektyKresby} from './kresba3d.js';
import {murivo, kresliSteny} from './stena3d.js';
import {kresliStropy} from './strop3d.js';
import {rozsahRamu} from '../model/steny.js';

const M = 0.001;      // mm → m
const BEZ_TVARU = 200;      // mm: polovica štvorca, ktorý ukazuje prvok bez tvaru (okno mimo strechy)
const NEPLATNA = farbaCiary({color: 0xE5484D, depthTest: false, transparent: true, toneMapped: false});      // obrys strechy, z ktorého sa strecha nedá spraviť

// zvislý hranol: pôdorys B (mm, vypuklý), od z0 po z1 (mm); každá plocha samostatne = ostré hrany.
// O = spoločný obrys so susednými telesami {hrany, rohy}: boky a čiary len na vonkajších častiach hrán, zvislé čiary len v rohoch obrysu.
// Vracia {plochy: geometria, ciary: súradnice čiar hrán}.
export function hranol(B, z0, z1, O) {      // export len pre test (plochy lícom von)
  const P = [], C = [], tri = (...V) => V.forEach(([x, y, z]) => P.push(x * M, y * M, z * M)), ciara = (a, b) => C.push(a[0] * M, a[1] * M, a[2] * M, b[0] * M, b[1] * M, b[2] * M);
  // plochy vždy lícom von (21. 12.: telesá stien idú v smere hodín – plochy boli otočené dnu, plné teleso vyzeralo priehľadne)
  const V = B.map(([x, y]) => new THREE.Vector2(x, y)), protiHod = THREE.ShapeUtils.area(V) > 0;      // vrch a spodok – aj nevypuklý (koniec v uzle)
  for (let [i, j, k] of THREE.ShapeUtils.triangulateShape(V, [])) { if (THREE.ShapeUtils.area([V[i], V[j], V[k]]) < 0) [j, k] = [k, j]; tri([...B[i], z1], [...B[j], z1], [...B[k], z1]); tri([...B[i], z0], [...B[k], z0], [...B[j], z0]); }
  for (let [a, b] of O.hrany) { ciara([...a, z0], [...b, z0]); ciara([...a, z1], [...b, z1]); if (!protiHod) [a, b] = [b, a]; tri([...a, z0], [...b, z0], [...b, z1]); tri([...a, z0], [...b, z1], [...a, z1]); }
  for (const r of O.rohy) ciara([...r, z0], [...r, z1]);
  const plochy = new THREE.BufferGeometry(); plochy.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); plochy.computeVertexNormals();      // bez zdieľaných bodov – rohy ostré
  return {plochy, ciary: C};
}
// rovinný vypuklý mnohouholník v priestore (mm)
function plosa(B) {
  const P = B.flatMap(([x, y, z]) => [x * M, y * M, z * M]), I = []; for (let i = 1; i < B.length - 1; i++) I.push(0, i, i + 1);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g;
}

// značka väzby v pôdoryse (22. 12. používateľ: „označenie väzníkov mi chýba v pôdoryse“): pri dreve, pozdĺž neho, čitateľná zdola alebo sprava; miesto bez stien a krížení hľadá model/znacky.js. Delený väzník má dve: a = spodná časť, b = čiapka
const ZNACKA = {vp: 220, od: 60, okraj: 90, farba: 0xD9C6A3}, POD_DREVO = 60;      // mm; v pôdoryse je hrana strechy kúsok pod vrchom dreva, inak by naň kreslila čiaru
function znackaVazby(x, V) {
  let f = Math.atan2(x.u[1], x.u[0]); if (f > Math.PI / 2 + 1e-6 || f <= -Math.PI / 2 + 1e-6) f += f > 0 ? -Math.PI : Math.PI;
  const d = x.sirka / 2 + ZNACKA.od, z = x.tvar.vrch || Math.max(...x.tvar.H.map(q => q[1])), C = x.tvar.ciapka && x.tvar.ciapka.H;
  const strana = stranaZnacky(x, V, [-Math.sin(f), Math.cos(f)]), text = (t, s) => { const p = plus(x.p.a, x.u, s), k = x.p.typ === 'panel' ? -ZNACKA.vp / 2 : strana > 0 ? d : -d - ZNACKA.vp, o = textNaPloche({p: [p[0] - Math.sin(f) * k, p[1] + Math.cos(f) * k], t, vp: ZNACKA.vp, u: f, zar: 'stred'}, z + 100, ZNACKA.farba); o.userData.znacka = t; return o; };
  const v = t => ZNACKA.vp * 0.33 * t.length + ZNACKA.okraj, prve = C ? x.znacka + 'a' : x.znacka, s = miestoZnacky(x, V, v(prve)); if (!C) return [text(prve, s)];
  return [text(prve, s), text(x.znacka + 'b', miestoZnacky(x, V, v(prve), [Math.max(C[0][0], s + 2 * v(prve)), C[C.length - 1][0]]))];
}

export function model3d(SC, S, Z) {
  const skupina = new THREE.Group(); SC.vrstva.add(skupina);
  let vybrane = new Set(), vybratelne = [], obal = new THREE.Box3(), {MAT, HRANA} = VZHLAD['3d'], docasneP = null, zvyrazni = new Set(), nadId = null;
  const pridaj = (g, material, hrana, id, ciary, strecha = false) => { const ms = new THREE.Mesh(g, material); ms.userData.id = id; ms.userData.strecha = strecha; skupina.add(ms); if (ciary.length) skupina.add(useckyNaPloche(ciary, hrana)); return ms; };
  // priehľadnosť hladiny (vlastnosť hladiny v ľavej lište): materiál sa skopíruje s menšou nepriehľadnosťou (kópie sa opakovane používajú)
  const KOPIE = new Map();
  const priesvitny = (mat, pr) => { if (!pr) return mat; const k = mat.uuid + '|' + pr; let c = KOPIE.get(k);
    if (!c) { c = mat.clone(); c.transparent = true; c.opacity = (mat.opacity == null ? 1 : mat.opacity) * (1 - pr / 100); c.depthWrite = false; KOPIE.set(k, c); } return c; };
  // telesá, väzníky a prieniky sa počítajú len pri zmene modelu alebo náhľadu, nie pri každom pohybe kurzora
  let vypocet = null, docasneT = null, zaklad = null;      // zaklad = výpočet samotného modelu (návrat z náhľadu ho nepočíta znova)
  const spocitaj = (prvky, typy) => { const m = S.p.model, vsetky = telesaModelu(prvky, id => (m.podlazia.find(x => x.id === id) || m.podlazia[0]).z), V = drevaModelu(prvky, typy, m.podlazia); return {vsetky, V, kol: new Set(Z.st.kolizie ? kolizieTelies(vsetky, V).flatMap(k => [k.a, k.b]) : [])}; };
  const vypocetModelu = () => zaklad || (zaklad = spocitaj(S.p.model.prvky, S.p.model.typy)), pocitaj = () => vypocet || (vypocet = docasneP ? spocitaj(docasneP, docasneT || S.p.model.typy) : vypocetModelu());
  function prestav() {
    skupina.children.forEach(o => o.geometry && o.geometry.dispose()); skupina.clear(); vybratelne = []; obal = new THREE.Box3();
    const m = S.p.model, pd = id => m.podlazia.find(x => x.id === id) || m.podlazia[0], prvky = docasneP || m.prvky, vyber = id => vybrane.has(id) || zvyrazni.has(id);
    const prieh = p => { const x = m.hladiny.find(y => y.id === p.hl) || m.hladiny[0]; return (x && x.prieh) || 0; };
    const {vsetky, V, kol} = pocitaj(), kusy = vsetky.filter(k => Z.viditelny(k.w, k.druh));      // kolízne telesá majú červené hrany
    // spoločný obrys len pri stenách (súvislé murivo); pomúrnica má každý kus s vlastným obrysom – v rohu vidno, ako je rozdelená (22. 12. používateľ)
    const skup = new Map(); for (const k of kusy) { const kl = k.sam || k.druh === 'pom' ? k.id : [k.druh, k.w.pd, k.z0, k.z1].join('|'); (skup.get(kl) || skup.set(kl, []).get(kl)).push(k); }
    for (const G of skup.values()) { const O = obrys(G.map(k => k.B));
      G.forEach((k, i) => { const vyb = vyber(k.id), Ok = vyb ? obrys([k.B])[0] : O[i], {plochy, ciary} = k.casti ? murivo(k, Ok, Z.st.pohlad) : hranol(k.B, k.z0, k.z1, Ok);      // vybratá stena celá (aj šikmá hrana pokosu), inak spoločný obrys
        const pr = prieh(k.w), ms = pridaj(plochy, priesvitny(vyb ? (k.druh === 'pom' ? MAT.vyberPom : MAT.vyber) : MAT[k.druh], pr), priesvitny(vyb ? HRANA.vyber : kol.has(k.id) ? HRANA.kolizia : k.id === nadId ? HRANA.nad : HRANA[k.druh], pr), k.id, ciary); if (Z.vybratelny(k.w, k.druh)) vybratelne.push(ms); }); }
    for (const x of V) { if (x.p.typ === 'stena' || x.obrys || !Z.viditelny(x.p, x.p.typ)) continue; const id = x.p.id, pr = prieh(x.p);
      if (!x.tvar) { const P = pd(x.p.pd), z = (P.z + P.h) * M, B = x.p.b ? [x.p.a, x.p.b] : [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [x.p.a[0] + a * BEZ_TVARU, x.p.a[1] + b * BEZ_TVARU]); skupina.add(lomena(B.map(b => new THREE.Vector3(b[0] * M, b[1] * M, z)), NEPLATNA, 998, !x.p.b)); continue; }      // bez strechy nad sebou: červená čiara, pri prvku na jednom bode štvorec
      const {plochy, ciary} = dosky(x, x.p.typ === 'vaznik' ? deleniePasov(x, m.rezivo).flatMap(q => q.spoje) : []), ms = pridaj(plochy, priesvitny(vyber(id) ? (x.mat === 'sklo' ? MAT.vyberSkla : MAT.vyberPom) : kol.has(id) && MAT.kolizia ? MAT.kolizia : MAT[x.mat] || MAT.drevo, pr), priesvitny(vyber(id) ? HRANA.vyberDreva : kol.has(id) ? HRANA.kolizia : id === nadId ? HRANA.nadDreva : HRANA[x.mat] || HRANA.drevo, pr), id, ciary); if (Z.vybratelny(x.p, x.p.typ)) vybratelne.push(ms);
      if (Z.st.pohlad === '2d' && x.znacka) skupina.add(...znackaVazby(x, V)); }
    const C = {prvky, V, skladby: m.zadanie && m.zadanie.skladby, pohlad: Z.st.pohlad, viditelny: Z.viditelny, vyber, zle: id => kol.has(id), nad: nadId, MAT, HRANA, z: w => pd(w.pd).z, rozsah: w => rozsahRamu(w, vsetky.find(k => k.id === w.id).B), text: o => skupina.add(o),
      pridaj(g, mat, hrana, id, ciary, w, druh, pod = false) { const pr = prieh(w); if (!g) return skupina.add(useckyNaPloche(ciary, priesvitny(hrana, pr))); const ms = pridaj(g, priesvitny(mat, pr), priesvitny(hrana, pr), id, ciary, pod); ms.userData.pod = pod; if (Z.vybratelny(w, druh)) vybratelne.push(ms); }};
    kresliSteny(C); kresliStropy(C);      // drevené steny, okná a dvere, stropy a ich otvory (pod = v pôdoryse klik prepadne na to pod ním)
    for (const s of prvky.filter(p => p.typ === 'strecha')) {
      if (!Z.viditelny(s, 'strecha')) continue; const P = pd(s.pd), R = plochyStrechy(s, P.z + P.h + (s.dz || 0));
      if (R.chyba) { const z = (P.z + P.h + (s.dz || 0)) * M; skupina.add(lomena(s.body.map(b => new THREE.Vector3(b[0] * M, b[1] * M, z)), NEPLATNA, 998, true)); continue; }      // neplatný obrys (pri úprave): červený obrys namiesto zmiznutej strechy
      const vybS = vyber(s.id), podDrevo = Z.st.pohlad === '2d' ? POD_DREVO : 0;
      // kúsky jednej roviny majú spoločný obrys – čiary len na hranách rovín (odkvap, hrebeň, nárožie, úžľabie), nie medzi kúskami
      const G = new Map(); for (const f of R.plochy) (G.get(f.hrana) || G.set(f.hrana, []).get(f.hrana)).push(f);
      for (const F of G.values()) { const O = obrys(F.map(f => f.body.map(p => [p[0], p[1]])));
        F.forEach((f, i) => { const v = q => [q[0] * M, q[1] * M, (f.rov[0] * q[0] + f.rov[1] * q[1] + f.rov[2] - podDrevo) * M], c = O[i].hrany.flatMap(([a, b]) => [...v(a), ...v(b)]);
          const id = idPlochy(s, f.hrana), vyb = vybS || vyber(id), nad = s.id === nadId || id === nadId;      // plocha je samostatne vyberateľná časť strechy
          const ms = pridaj(plosa(f.body), priesvitny(vyb ? MAT.vyberStrechy : MAT.strecha, prieh(s)), priesvitny(vyb ? HRANA.vyber : nad ? HRANA.nad : HRANA.strecha, prieh(s)), id, c, true); if (Z.vybratelny(s, 'strecha')) vybratelne.push(ms); }); }
    }
    const slabe = new Map(m.podlazia.flatMap(x => [...pomocneKot(prvky.filter(c => c.typ === 'kota' && pd(c.pd) === x && Z.viditelny(c, 'kota')))]));      // slabé čiary kót nejdú cez iné kóty
    for (const c of prvky.filter(jeKresba)) { if (!Z.viditelny(c, druhKresby(c))) continue;      // kresba: výber a zvýraznenie menia len farbu
      for (const o of objektyKresby(c, pd(c.pd).z, vyber(c.id) ? 'vyber' : c.id === nadId ? 'nad' : null, {pomocne: slabe.get(c.id), vrch: Z.st.pohlad === '2d' && jePopis(c)})) { o.userData.id = c.id; o.userData.nekonecna = c.typ === 'pomocna'; o.material = priesvitny(o.material, prieh(c)); skupina.add(o); } }
    obal.makeEmpty(); for (const o of skupina.children) if (!o.userData.nekonecna) obal.expandByObject(o);      // pomocná priamka (±500 m) nemení celý pohľad
    SC.kresli();
  }
  S.naZmenu(() => { vypocet = zaklad = null; prestav(); }); let ukKol = Z.st.kolizie; Z.naZmenu(() => { if (ukKol !== Z.st.kolizie) { ukKol = Z.st.kolizie; vypocet = zaklad = null; } prestav(); }); prestav();
  return {
    objekty: () => vybratelne,
    krov: () => (vypocet ? vypocet.V : []),      // väzníky, väzby a väznice tak, ako sú práve na ploche (aj náhľad)
    dreva: () => vypocetModelu().V,      // drevá modelu bez náhľadu
    vyber(ids) { vybrane = new Set(ids); prestav(); },
    nad(id) { if (id === nadId) return; nadId = id || null; prestav(); },      // prvok pod kurzorom (svetlejší obrys)
    docasne(prvky, ids = [], typy = null) { if (!prvky && !docasneP) return; vypocet = null; docasneP = prvky; docasneT = prvky && typy; zvyrazni = new Set(prvky ? ids : []); prestav(); },
    pohlad(k) { ({MAT, HRANA} = VZHLAD[k]); prestav(); },      // 2D a 3D majú iný vzhľad (ako v starej appke)
    obal: ids => { if (!ids) return obal.clone(); const o = new THREE.Box3(), je = new Set(ids); skupina.children.forEach(q => { if (q.isMesh && je.has(q.userData.id)) o.expandByObject(q); }); return o.isEmpty() ? obal.clone() : o; },
    zrus() { skupina.children.forEach(o => o.geometry && o.geometry.dispose()); skupina.removeFromParent(); },
  };
}
