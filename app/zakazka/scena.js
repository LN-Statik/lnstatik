// Pracovná plocha zákazky – JEDNA scéna (os Z hore, metre), dva pohľady na ňu:
//   3D: perspektíva · ľavé tlačidlo otáča, Ctrl + ľavé ťahanie = výberové okno (22. 12. používateľ; dookola vo všetkých smeroch, aj pohľad zospodu; okolo stredu modelu, keď ho vidno celý, inak okolo miesta pod kurzorom) · pravé / stredné posúva · koliesko približuje k bodu pod kurzorom
//   2D: pohľad zhora · ľavé ťahanie = výberové okno · stredné (koliesko) posúva · koliesko približuje k bodu pod kurzorom
//   touchpad (2D aj 3D): dva prsty posúvajú · roztiahnutie / stiahnutie prstov približuje k bodu pod kurzorom
// Vzhľad ako v starej appke: tmavé pozadie (kreslí ho stránka), jemná sieť 1 m, osi X / Y / Z v počiatku.
// Kreslí sa len pri zmene (žiadna stála slučka). Vlastník: tento súbor; zvonka scena(box, {zem (objekt namiesto siete 1 m – priestor/zem.js), naklon (rad, pohľad pri otvorení), dotyk (pohľad prstami na tablete – prsty.js), osi (vzhľad osí X, Y, Z – ciary.js)}) → {pohlad, mriezka, domov, zrus,
//   vrstva (skupina pre model, m), kresli(), naKreslenie(f), naKlik(f), naStlacenie(f), naTahanie(f), naKoliesko(f), naPravyKlik(f), naDvojklikKolieska(f), naPohyb(f), naOkno(f) (klik = stlačenie bez posunu), bodNaRovine(ev, z), luc(ev) → {o, d} (lúč pod kurzorom v mm), naObrazovku(v), premietac() (to isté pre veľa bodov), oko() → [x, y, z] (kamera 3D v mm), zasahy(ev, objekty), aktualnyPohlad(), kurzor(css)}.
import * as THREE from '../vendor/three.module.min.js';
import {POMER} from './materialy.js';
import {farbaCiary, useckyNaPloche} from './ciary.js';
import {druhKolieska, ctrlDrzany} from './koliesko.js';
import {hlbkyVOkoli} from './okolie.js';
import {OKRAJ, ODDIALENIE, drz, medzeModelu} from './medze.js';
import {ZAREZ, plynule} from '../spolocne/plynule.js';
import {prsty} from './prsty.js';
import {RoomEnvironment} from '../vendor/RoomEnvironment.js';

const FOV = 35, BLIZKO = 0.05, KLIK_PX = 4, RYCHLY_PX = 14, RYCHLY_MS = 250, DVOJKLIK_MS = 400, NAJVIAC_MS = 45;      // stlačenie a pustenie do 4 px = klik (nástroj); ďalej až otáčanie / posun – klik nič nepootočí. Pri rýchlej práci sa myš počas kliku pohne viac: do 14 px a 0,25 s je to stále klik, a to v mieste stlačenia. Dva kliky kolieskom do 0,4 s = dvojklik

const SLNKO = new THREE.Vector3(-0.28, -0.85, 0.6);      // odkiaľ svieti: strany prvkov majú rôzny jas, tiene sa nekreslia (24. 12. používateľ: „tieto fľaky v 3D ma hnevajú… nechcem to“)
const bezKarty = r => { const g = r.getContext(), e = g.getExtension('WEBGL_debug_renderer_info'); return !globalThis.__bohato && /swiftshader|llvmpipe|software|basic render/i.test(e ? g.getParameter(e.UNMASKED_RENDERER_WEBGL) : ''); };      // __bohato = skúška vzhľadu v testovacom prehliadači

// sieť 1 m je pozadie: nakreslí sa prvá a do hĺbky sa nezapíše, takže ju každé teleso prekryje – cez dosku ani cez základy nikdy nepresvitá (vlastné miešanie = medzi nepriesvitnými, tie sa kreslia skôr)
function siet1m() { const s = new THREE.GridHelper(60, 60, 0x3C4046, 0x2C2F34); s.rotation.x = Math.PI / 2; Object.assign(s.material, {blending: THREE.CustomBlending, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor, opacity: 0.22, depthWrite: false}); s.renderOrder = -1; return s; }

export function scena(box, {zem = null, naklon = 0.62, dotyk = false, osi = [{color: 0xE0605A}, {color: 0x7BC86C}, {color: 0x5B9BFF}]} = {}) {
  const r = new THREE.WebGLRenderer({antialias: true, alpha: true});
  r.setPixelRatio(POMER); r.setClearColor(0x000000, 0); box.append(r.domElement);
  const sc = new THREE.Scene();
  // svetlo ako v starej appke (zmerané 21. 12.): tóny ako na fotke, nebo / zem, slnko zboku (strany prvkov majú rôzny jas), jemné okolie
  r.toneMapping = THREE.NeutralToneMapping; r.toneMappingExposure = 1;
  sc.add(new THREE.HemisphereLight(0xD9E4F5, 0xA7B0BE, 0.8));
  const slnko = new THREE.DirectionalLight(0xFFF1E0, 2.3); slnko.position.copy(SLNKO).multiplyScalar(100); sc.add(slnko);
  { const pm = new THREE.PMREMGenerator(r); sc.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; sc.environmentIntensity = 0.45; pm.dispose(); }

  // sieť a osi v počiatku (0, 0, 0)
  const siet = zem || siet1m(); sc.add(siet);
  osi.forEach((o, i) => sc.add(useckyNaPloche([0, 0, 0.001, +(i === 0), +(i === 1), +(i === 2) + 0.001], farbaCiary(o))));

  // stav pohľadu: spoločný stred (cieľ); 3D = vzdialenosť a uhly, 2D = metre na pixel
  const ZACIATOK = {vzd: 30, azim: -Math.PI * 0.62, elev: naklon, mpp: 0.03};      // pohľad pri otvorení a „celý pohľad“ (kým nie je model, na ktorý sa dá zarovnať)
  const ciel = new THREE.Vector3(0, 0, 0), vrstva = new THREE.Group(); sc.add(vrstva);
  let pohlad = '3d', {vzd, azim, elev, mpp} = ZACIATOK, sirka = 1, vyska = 1;
  const k3 = new THREE.PerspectiveCamera(FOV, 1, BLIZKO, 2000); k3.up.set(0, 0, 1);
  const k2 = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 1000); k2.up.set(0, 1, 0);

  let hranice = null;      // obal modelu (m): čím ďalej je kamera od neho, tým ďalej začína vidieť – hĺbka je potom presnejšia a tenké veci cez seba nepresvitajú
  function nastavKameru() {
    if (pohlad === '3d') {
      const c = Math.cos(elev); k3.position.set(ciel.x + vzd * c * Math.cos(azim), ciel.y + vzd * c * Math.sin(azim), ciel.z + vzd * Math.sin(elev));
      k3.up.set(-Math.sin(elev) * Math.cos(azim), -Math.sin(elev) * Math.sin(azim), c);      // hore = smer rastúceho náklonu: dá sa prejsť cez vrch aj pod model (22. 12. používateľ: „neviem sa otočiť o 360°, len 180“)
      k3.near = hranice && !hranice.isEmpty() ? Math.min(2, Math.max(BLIZKO, hranice.distanceToPoint(k3.position) * 0.1)) : BLIZKO; k3.aspect = sirka / vyska; k3.lookAt(ciel); k3.updateProjectionMatrix(); k3.updateMatrixWorld();
    } else {
      const w = sirka * mpp / 2, h = vyska * mpp / 2; Object.assign(k2, {left: -w, right: w, top: h, bottom: -h});
      k2.position.set(ciel.x, ciel.y, 500); k2.lookAt(ciel.x, ciel.y, 0); k2.updateProjectionMatrix(); k2.updateMatrixWorld();
    }
  }
  let ziadost = 0; const poKresleni = new Set();
  const kresli = () => { if (ziadost) return; ziadost = requestAnimationFrame(() => { ziadost = 0; nastavKameru(); r.render(sc, pohlad === '3d' ? k3 : k2); if (jednoduchy && pohlad === '3d') zmeraj(); poKresleni.forEach(f => f()); }); };
  // prvý obraz v bohatom vzhľade sa raz zmeria; na slabej karte sa vráti jednoduchý, aby sa model otáčal plynule (čítanie bodu počká, kým karta obraz naozaj dokreslí)
  let jednoduchy = null; function zmeraj() { const vrat = jednoduchy, g = r.getContext(), raz = () => { r.render(sc, k3); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, new Uint8Array(4)); return performance.now(); }, t = raz(); jednoduchy = null; if (raz() - t > NAJVIAC_MS) vrat(); }
  // bohatý vzhľad sa chystá popri práci: karta si preloží jeho programy vedľa, model medzitým stojí v jednoduchých materiáloch a stránka na nič nečaká
  async function odev(slub, daj) {
    if (bezKarty(r)) return; const M = await slub, g = new THREE.BoxGeometry(), vzorky = new THREE.Group(); for (const m of Object.values(M)) if (m.isMeshStandardMaterial) vzorky.add(new THREE.Mesh(g, m));
    await r.compileAsync(vzorky, k3, sc); g.dispose(); if (!r.domElement.isConnected) return; daj(M); if (!globalThis.__bohato) jednoduchy = () => daj(null);
  }
  // plátno má presne toľko bodov, koľko ich má na monitore (pri mierke 125 % by inak zaokrúhlenie čiary rozmazalo)
  const rozmer = Z => { const b = box.getBoundingClientRect(), d = POMER === devicePixelRatio && Z && Z[0].devicePixelContentBoxSize && Z[0].devicePixelContentBoxSize[0]; sirka = Math.max(1, b.width); vyska = Math.max(1, b.height);
    if (d && Math.abs(d.inlineSize - sirka * POMER) < 2) r.setSize((d.inlineSize + 0.01) / POMER, (d.blockSize + 0.01) / POMER, false); else r.setSize(sirka, vyska, false); r.domElement.style.width = '100%'; r.domElement.style.height = '100%'; kresli(); };
  const ro = new ResizeObserver(rozmer); try { ro.observe(box, {box: 'device-pixel-content-box'}); } catch (e) { ro.observe(box); }      // staršie prehliadače presný rozmer nepoznajú

  // lúč spod kurzora; bod na vodorovnej rovine z (m) – aj pre približovanie k bodu (z = 0)
  const luc = new THREE.Raycaster(), rovina = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), ndc = new THREE.Vector2();
  const lucZ = ev => { const b = r.domElement.getBoundingClientRect(); ndc.set((ev.clientX - b.left) / b.width * 2 - 1, -((ev.clientY - b.top) / b.height) * 2 + 1); nastavKameru(); luc.setFromCamera(ndc, pohlad === '3d' ? k3 : k2); return luc; };
  function bodNaRovine(ev, z = 0) { rovina.constant = -z; const v = new THREE.Vector3(); return lucZ(ev).ray.intersectPlane(rovina, v) ? v : null; }
  const podKurzorom = ev => bodNaRovine(ev, 0);

  // ovládanie myšou
  let tah = null, stlacenie = () => null, tahanie = () => {}, dvojklikKolieska = () => {}, stredne = 0, kolieskoVolby = () => false, sk = 0, klik = () => {}, pravyKlik = () => {}, pohyb = () => {}, okno = () => {};
  const el = r.domElement, prst = ev => dotyk && ev.pointerType === 'touch';      // prsty majú vlastné pohyby (prsty.js), pero a myš idú tadiaľto
  el.addEventListener('contextmenu', ev => ev.preventDefault());
  // dvojklik kolieskom = celý pohľad (21. 12. používateľ); stredné tlačidlo prehliadač inak nepoužije (posúvanie stránky)
  // klik, ktorý platí už stlačením, môže otvoriť políčko – prehliadač mu nesmie zobrať kurzor
  el.addEventListener('mousedown', ev => { if (ev.button === 1 || (tah && tah.rezim === 'hned')) ev.preventDefault(); });
  el.addEventListener('pointerdown', ev => { if (prst(ev)) return; if (ev.button === 1) { const t = performance.now(); if (t - stredne < DVOJKLIK_MS) { stredne = 0; dvojklikKolieska(); } else stredne = t; } el.setPointerCapture(ev.pointerId); tah = {zmysel: Math.cos(elev) < 0 ? -1 : 1, x: ev.clientX, y: ev.clientY, x0: ev.clientX, y0: ev.clientY, otacaj: pohlad === '3d' && ev.button === 0 && !(ev.ctrlKey || ev.metaKey), okno: ev.button === 0 && (pohlad === '2d' || ev.ctrlKey || ev.metaKey), stoji: pohlad === '2d' && ev.button === 2, tlacidlo: ev.button, hlbka: hlbkaPod(ev), ev, cas: performance.now(), rezim: ev.button === 0 ? stlacenie(ev) : null}; if (tah.rezim === 'hned') klik(ev); });      // 2D: pravé = len klik
  el.addEventListener('pointermove', ev => {
    if (prst(ev)) return; if (!tah || tah.rezim === 'hned') { pohyb(ev); return; } if (!tah.zacal) { const d = Math.hypot(ev.clientX - tah.x0, ev.clientY - tah.y0); if (d <= KLIK_PX || (tah.tlacidlo !== 1 && d <= RYCHLY_PX && performance.now() - tah.cas < RYCHLY_MS)) return; tah.zacal = true; if (tah.rezim === 'tahaj') tahanie('zaciatok', tah.ev); }
    if (tah.rezim === 'tahaj') { pohyb(ev); return; }
    const dx = ev.clientX - tah.x, dy = ev.clientY - tah.y; tah.x = ev.clientX; tah.y = ev.clientY;
    const r0 = el.getBoundingClientRect(), obd = () => [tah.x0 - r0.left, tah.y0 - r0.top, ev.clientX - r0.left, ev.clientY - r0.top];
    if (tah.okno) { okno('pohyb', obd(), ev); return; } if (tah.stoji) return;
    if (tah.otacaj) { if (!tah.os) tah.os = osOtacania({clientX: tah.x0, clientY: tah.y0}); otoc(tah, dx, dy); }
    else posun(dx, dy, tah.hlbka);
  });
  // medze modelu sa pri ťahaní nemenia – stačí ich zistiť občas
  let med = null, medCas = 0; const medze = () => { const t = performance.now(); if (!med || t - medCas > 500) { med = medzeModelu(vrstva); medCas = t; } return med; };
  // otáčanie: bod, okolo ktorého sa točí, ostáva na obraze na mieste. Vidno celý model = jeho stred, inak miesto pod kurzorom – nikdy nie mimo modelu
  //   (22. 12. používateľ: „pre pootočenie si zobral ten vzdialený bod… robí obrovské pootočenie“ – točilo sa okolo stredu pohľadu, ktorý po približovaní ostal ďaleko)
  const osi3 = () => { const o = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()]; nastavKameru(); k3.matrixWorld.extractBasis(...o); return o; };
  const VIDNO = 1.35;      // roh modelu tesne za okrajom obrazu sa ešte ráta – pri otáčaní celého domu sa stred nemení
  function osOtacania(ev) { const m = medze(); nastavKameru(); const cely = m.rohy.every(q => { const p = q.clone().project(k3); return Math.abs(p.x) <= VIDNO && Math.abs(p.y) <= VIDNO && p.z < 1; });
    return osOkolo(cely ? m.stred.clone() : m.box.clampPoint(bodPriblizenia(ev), new THREE.Vector3())); }
  function otoc({os, zmysel}, dx, dy) { azim -= dx * 0.006 * zmysel; elev += dy * 0.006; drzOs(os); kresli(); }
  const osOkolo = P => { const d = ciel.clone().sub(P); return {P, d: osi3().map(o => d.dot(o))}; };
  function drzOs({P, d}) { const o = osi3(); ciel.copy(P); o.forEach((v, i) => ciel.addScaledVector(v, d[i])); }
  // stred pohľadu späť do hĺbky modelu (obraz sa nezmení) – aby prepnutie na 2D a posun prstami neskočili ďaleko
  function ukotvi() { if (pohlad !== '3d') return; const [, , z] = osi3(), H = medze().rohy.map(q => k3.position.clone().sub(q).dot(z)), h = Math.min(Math.max(vzd, 0.3, Math.min(...H)), Math.max(0.3, ...H)); ciel.addScaledVector(z, vzd - h); vzd = h; }
  // posun obrazu o dx, dy pixelov (ťahanie myšou aj dva prsty na touchpade) – bod pod kurzorom ide s ním
  // 3D: rýchlosť podľa hĺbky miesta, za ktoré sa ťahá (22. 12. používateľ: „občas sa to posúva dosť rýchlo“ – počítalo sa so stredom otáčania, ktorý môže byť ďaleko za modelom)
  //   kurzor v prázdne = to isté miesto ako pri približovaní: čo je najbližšie pri kurzore, inak stred modelu (23. 12. používateľ: „keď je kurzor na objekte, vtedy je fajn… v priestore je to pomalšie“)
  const hlbkaPod = ev => { if (pohlad !== '3d' || ev.button === 0) return null; const z = lucZ(ev).intersectObject(vrstva, true).find(x => x.object.isMesh && !x.object.userData.strecha), p = z ? z.point : bodPriblizenia(ev); return p ? Math.max(0.3, p.clone().sub(k3.position).dot(k3.getWorldDirection(new THREE.Vector3()))) : vzd; };
  function posun(dx, dy, hlbka = vzd) {
    if (pohlad === '3d') { const m = 2 * hlbka * Math.tan(FOV * Math.PI / 360) / vyska, [p, h, z] = osi3(), {stred, rohy} = medze(), v = k3.position.clone().sub(stred), hl = v.dot(z), pol = hl * Math.tan(FOV * Math.PI / 360) * OKRAJ;
      for (const [o, d, w] of [[p, -dx * m, pol * sirka / vyska], [h, dy * m, pol]]) { const t = v.dot(o), k = Math.max(...rohy.map(q => Math.abs(q.clone().sub(stred).dot(o)))) + w; ciel.addScaledVector(o, hl > 0.3 ? drz(t, t + d, -k, k) - t : d); } }
    else posun2(ciel.x - dx * mpp, ciel.y + dy * mpp);
    kresli();
  }
  function posun2(x, y) { const {min, max} = medze().box, w = sirka * mpp / 2 * OKRAJ, h = vyska * mpp / 2 * OKRAJ; ciel.x = drz(ciel.x, x, min.x - w, max.x + w); ciel.y = drz(ciel.y, y, min.y - h, max.y + h); }
  // bod, ku ktorému sa približuje: v 3D prvok modelu pod kurzorom (stena, strecha), inak zem; v 2D zem (21. 12.: „k stene sa neviem priblížiť, preskočí to“)
  // čo je v okolí kurzora bližšie, má prednosť pred tým, čo je za ním (22. 12. používateľ: „ak ukážem trošku mimo väzníka, tak ho už prekročí“ – bral sa bod na stene ďaleko za ním);
  // strešná rovina je len pomôcka – ráta sa, až keď pod kurzorom ani pri ňom nič iné nie je
  // kurzor v prázdne (22. 12. používateľ: „do prázdna vo vnútri väzníka sa to extrémne veľkým krokom približovalo“ – bral sa bod na zemi ďaleko za domom): hĺbka najbližšieho prvku v okolí kurzora,
  // inak stred modelu; zem len keď je bližšie
  const OKOLIE_PX = [15, 45, 110, 220], BLIZSIE = 0.95, PRED_PX = 110;      // px od kurzora; bližšie = aspoň o 5 % hĺbky; pred niečím sa hľadá len do 110 px
  function bodPriblizenia(ev) {
    if (pohlad !== '3d') return podKurzorom(ev);
    const vsetko = lucZ(ev).intersectObject(vrstva, true).filter(x => x.object.isMesh), priamo = vsetko.find(x => !x.object.userData.strecha), smer = k3.getWorldDirection(new THREE.Vector3()), hl = p => p.clone().sub(k3.position).dot(smer);
    const V = hlbkyVOkoli(vrstva, k3, OKOLIE_PX, ndc, sirka, vyska, priamo && priamo.object), max = priamo ? hl(priamo.point) * BLIZSIE : Infinity; let h = V.find((x, i) => x < max && !(priamo && OKOLIE_PX[i] > PRED_PX)); if (h == null) h = Infinity;
    if (h === Infinity && (priamo || vsetko[0])) return (priamo || vsetko[0]).point;
    if (h === Infinity) { const o = new THREE.Box3().setFromObject(vrstva), s = o.isEmpty() ? 0 : hl(o.getCenter(new THREE.Vector3())); h = s > 0.3 ? s : vzd; }
    const zem = podKurzorom(ev); if (zem && hl(zem) > 0) h = Math.min(h, Math.max(0.3, hl(zem)));
    const l = lucZ(ev).ray; return l.at(h / l.direction.dot(smer), new THREE.Vector3());
  }
  // priblíženie (f < 1 = bližšie): 3D – kamera ide po priamke k bodu p, stred otáčania ide s ňou; 2D – bod p ostáva pod kurzorom
  const najdalej = () => Math.max(60, medze().r * ODDIALENIE);
  function priblizenie(p, f) {
    if (pohlad === '3d') {
      nastavKameru(); const c = k3.position.clone(), smer = ciel.clone().sub(c).normalize();
      f = Math.min(f, 800 / vzd); if (!p) p = c.clone().addScaledVector(smer, vzd);
      const cn = c.clone().lerp(p, 1 - f), {stred} = medze(), dn = cn.distanceTo(stred); if (f > 1 && dn > najdalej() && dn > c.distanceTo(stred)) return;
      vzd = Math.max(0.3, vzd * f); ciel.copy(cn).addScaledVector(smer, vzd);
    } else { const n = drz(mpp, mpp * f, 0.0005, Math.min(2, najdalej() * 2 * Math.tan(FOV * Math.PI / 360) / vyska)), x = p ? p.x + (ciel.x - p.x) * n / mpp : ciel.x, y = p ? p.y + (ciel.y - p.y) * n / mpp : ciel.y; mpp = n; posun2(x, y); }
    kresli();
  }
  const naObrazovku = v => { nastavKameru(); const p = v.clone().project(pohlad === '3d' ? k3 : k2); return [(p.x + 1) / 2 * sirka, (1 - p.y) / 2 * vyska]; };      // px v plátne
  // dva prsty: bod B, ktorý bol medzi nimi, je po priblížení, otočení aj posune znova presne medzi nimi (x, y); jeden prst otáča, v 2D posúva
  if (dotyk) prsty(el, {
    zacni: (x, y) => ({os: pohlad === '3d' ? osOtacania({clientX: x, clientY: y}) : null, zmysel: Math.cos(elev) < 0 ? -1 : 1}), otoc: (O, dx, dy) => { if (O.os) otoc(O, dx, dy); else posun(dx, dy); },
    chyt(x, y) { PL.zastav(); return bodPriblizenia({clientX: x, clientY: y}); }, klik: ev => klik(ev), dvojtuk: () => dvojklikKolieska(),
    drz(B, x, y, f, u) {
      priblizenie(B, f); if (u && pohlad === '3d') { const os = osOkolo(B); azim += Math.sin(elev) < 0 ? -u : u; drzOs(os); }      // zospodu sa krúti opačne
      const {left, top} = el.getBoundingClientRect(), [a, b] = naObrazovku(B); posun(x - left - a, y - top - b, pohlad === '3d' ? Math.max(0.3, B.clone().sub(k3.position).dot(k3.getWorldDirection(new THREE.Vector3()))) : vzd);
    }});
  // koliesko myši: plynulé priblíženie (spolocne/plynule.js); bod sa určí pri prvom zárezu, pri pohnutí myši a na polceste k nemu znova
  let dobeh = null;
  const PL = plynule(f => { if (dobeh) priblizenie(pohlad === '3d' ? dobeh.p : podKurzorom(dobeh.ev), f); }, () => { dobeh = null; });
  function kolieskoPlynulo(ev, logf) { if (!dobeh || Math.hypot(ev.clientX - dobeh.ev.clientX, ev.clientY - dobeh.ev.clientY) > 3 || (dobeh.p && k3.position.distanceTo(dobeh.p) < dobeh.d / 2)) { const p = bodPriblizenia(ev); dobeh = {ev, p, d: p ? k3.position.distanceTo(p) : 0}; } PL.pridaj(logf); }
  const pusti = ev => { if (!tah || prst(ev)) return; if (el.hasPointerCapture(ev.pointerId)) el.releasePointerCapture(ev.pointerId); const T = tah, pustene = ev.type === 'pointerup'; tah = null; if (T.rezim === 'hned') return;
    if (T.rezim === 'tahaj' && T.zacal) return tahanie(pustene ? 'koniec' : 'zrus', ev);
    if (T.okno && T.zacal) { const r0 = el.getBoundingClientRect(); okno(pustene ? 'koniec' : 'zrus', [T.x0 - r0.left, T.y0 - r0.top, ev.clientX - r0.left, ev.clientY - r0.top], ev); }
    if (pustene && !T.zacal) { if (T.tlacidlo === 0) klik(T.ev); else if (T.tlacidlo === 2) pravyKlik(T.ev); } };      // pravé bez posunu = pravý klik (posun pravým ostáva)
  el.addEventListener('pointerup', pusti); el.addEventListener('pointercancel', pusti);
  el.addEventListener('wheel', ev => {
    ev.preventDefault(); const d = ev.deltaMode ? 33 : 1;
    const klaves = ev.shiftKey ? 'shift' : ev.ctrlKey && ctrlDrzany() ? 'ctrl' : null; if (klaves && kolieskoVolby(klaves, 0)) { sk += (ev.deltaY || ev.deltaX) * d; if (Math.abs(sk) >= 90) { kolieskoVolby(klaves, Math.sign(sk)); sk = 0; } return; }      // Shift / Ctrl + koliesko: krok po zárezoch (so Shiftom ho prehliadač posiela aj ako deltaX)
    const druh = druhKolieska(ev);
    if (druh === 'posun') { ukotvi(); posun(-ev.deltaX * d, -ev.deltaY * d); }
    else if (druh === 'priblizenie') priblizenie(bodPriblizenia(ev), Math.exp(Math.max(-0.5, Math.min(0.5, ev.deltaY * 0.01))));      // prsty: udalostí je veľa a malých – priamo
    else kolieskoPlynulo(ev, Math.max(-3, Math.min(3, ev.deltaY * d / 100)) * ZAREZ);      // deltaY 100 = jeden zárez
  }, {passive: false});

  rozmer();
  return {
    // prepnutie pohľadu: stred ostáva, mierka sa prenesie (to isté miesto v rovnakej veľkosti)
    pohlad(k) {
      if (k === pohlad || (k !== '2d' && k !== '3d')) return;
      const m = 2 * Math.tan(FOV * Math.PI / 360) / vyska;
      ukotvi(); if (k === '2d') { mpp = vzd * m; ciel.z = 0; } else vzd = Math.min(800, Math.max(0.5, mpp / m));
      pohlad = k; kresli();
    },
    hranice(o) { hranice = o; }, odev,
    mriezka(on) { siet.visible = !!on; kresli(); },      // sieť 1 m (osi ostávajú)
    // celý pohľad: na celý model (obal v m), inak začiatok
    // (dobiehajúce priblíženie kolieskom sa zastaví)
    domov(obal) { PL.zastav(); ({vzd, azim, elev, mpp} = ZACIATOK); if (obal && !obal.isEmpty()) { const c = obal.getCenter(new THREE.Vector3()), r0 = Math.max(1, obal.getSize(new THREE.Vector3()).length() / 2);
      ciel.copy(c); vzd = r0 / Math.sin(FOV * Math.PI / 360) * 1.1; mpp = r0 * 2.3 / Math.min(sirka, vyska); } else ciel.set(0, 0, 0); kresli(); },
    vrstva, kresli, bodNaRovine,
    luc(ev) { const {origin: o, direction: d} = lucZ(ev).ray; return {o: [o.x * 1000, o.y * 1000, o.z * 1000], d: [d.x, d.y, d.z]}; },
    naKreslenie(f) { poKresleni.add(f); return () => poKresleni.delete(f); },      // po každom prekreslení (políčko textu a kóty idú s obrazom); vráti odhlásenie
    naStlacenie(f) { stlacenie = f; },      // f(ev) pri stlačení ľavého → 'hned' (klik platí už stlačením), 'tahaj' (ťahanie patrí kresleniu: tahanie 'zaciatok' | 'koniec' | 'zrus', medzitým pohyb), null = ako vždy
    naTahanie(f) { tahanie = f; },
    naKlik(f) { klik = f; }, naKoliesko(f) { kolieskoVolby = f; },      // f('shift' | 'ctrl', 0) → true = koliesko s klávesou patrí kresleniu, f(…, ±1) = krok
    naPravyKlik(f) { pravyKlik = f; }, naDvojklikKolieska(f) { dvojklikKolieska = f; }, naPohyb(f) { pohyb = f; }, naOkno(f) { okno = f; },      // okno(stav 'pohyb' | 'koniec' | 'zrus', [x0, y0, x1, y1] px v plátne, ev)
    naObrazovku,
    premietac() { nastavKameru(); const k = pohlad === '3d' ? k3 : k2, e = new THREE.Matrix4().multiplyMatrices(k.projectionMatrix, k.matrixWorldInverse).elements;      // f(x, y, z v mm) → [px, px, hĺbka v m] – na veľa bodov naraz
      return (x, y, z) => { x *= 0.001; y *= 0.001; z *= 0.001; const w = e[3] * x + e[7] * y + e[11] * z + e[15]; return [((e[0] * x + e[4] * y + e[8] * z + e[12]) / w + 1) / 2 * sirka, (1 - (e[1] * x + e[5] * y + e[9] * z + e[13]) / w) / 2 * vyska, w]; }; },
    oko() { nastavKameru(); return k3.position.toArray().map(v => v * 1000); },
    zasahy(ev, objekty) { return lucZ(ev).intersectObjects(objekty, false); },      // všetko pod kurzorom, najbližšie prvé
    aktualnyPohlad: () => pohlad,
    smerPohladu: () => { const c = Math.cos(elev); return [Math.atan2(c * Math.sin(azim), c * Math.cos(azim)), Math.asin(Math.sin(elev))].map(v => v * 180 / Math.PI); },      // odkiaľ sa v 3D pozerá: [azimut, náklon] ° (pohľad na výkres)
    kurzor(css) { el.style.cursor = css || ''; },
    zrus() { ro.disconnect(); cancelAnimationFrame(ziadost); if (sc.environment) sc.environment.dispose(); PL.zastav(); r.dispose(); r.domElement.remove(); },
  };
}
