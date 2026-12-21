// Kreslenie a výber na ploche (2D aj 3D): nástroje Výber · Stena · Strešná rovina.
//   Stena: klik = bod, steny idú za sebou; klik na prvý bod alebo Esc reťaz ukončí. Strecha: klik = bod obrysu, klik na prvý bod alebo Enter = hotovo.
//   Napísané číslo + Enter = bod v tej vzdialenosti (mm) v smere kurzora. Prichytenie na body prvkov, orto (aj so Shift), uhol po krokoch.
//   Výber: klik = prvok (Shift pridá / odoberie), Delete zmaže, Esc zruší.
// Vlastník: tento súbor (nástroj, rozpracované body, výber, možnosti nástrojov); model mení len cez stav.zmen.
// Zvonka kreslenie({…}) → {nastroj(k), aktivny(), moznosti, pomocky, nastav(fn), vybrane(), vyber(ids), naZmenu(f), zrus()}.
import * as THREE from '../vendor/three.module.min.js';
import {h} from '../spolocne/ui.js';
import {noveId, PREDVOLENE} from '../projekt/model.js';
import {obrysStrechy, plochyStrechy} from '../model/strecha.js';
import {skratky} from '../spolocne/skratky.js';

const M = 0.001, PRICHYT_PX = 10;
const cisloMm = n => Math.round(n).toLocaleString('sk-SK');

export function kreslenie({scena: SC, stav: S, zobrazenie: Z, m3, tip, plocha}) {
  let nastroj = 'vyber', body = [], kurzor = null, prichytene = false, pisane = '', posledny = null, poslednyPrikaz = null;
  const vybrane = new Set(), posluchaci = [];
  const moznosti = {stena: {t: PREDVOLENE.stena.t, v: null, pom: true, ps: PREDVOLENE.stena.pom.s, pv: PREDVOLENE.stena.pom.v}, strecha: Object.assign({}, PREDVOLENE.strecha)};
  const pomocky = {prichytenie: true, orto: false, uhol: false, krok: 30};
  const ozvi = () => posluchaci.forEach(f => f());

  // náhľad (rozpracovaný prvok, body, prichytenie)
  const nahlad = new THREE.Group(); SC.vrstva.add(nahlad);
  const ciary = new THREE.LineBasicMaterial({color: 0xE6E8EB}), plna = new THREE.MeshBasicMaterial({color: 0x4FD3E3, transparent: true, opacity: 0.35, depthWrite: false});
  const bodyM = new THREE.PointsMaterial({color: 0xE6E8EB, size: 7, sizeAttenuation: false}), prichM = new THREE.PointsMaterial({color: 0xE0B040, size: 11, sizeAttenuation: false});
  const v3 = ([x, y], z) => new THREE.Vector3(x * M, y * M, z * M);

  const pd = () => Z.podlazie(), stenaV = () => moznosti.stena.v || pd().h;
  const pracovnaZ = () => nastroj === 'strecha' ? pd().z + pd().h + (moznosti.strecha.dz || 0) : pd().z;

  // body, na ktoré sa dá prichytiť: konce stien a rohy striech (len viditeľné), rozpracované body
  function bodyPrichytenia() {
    const L = [];
    for (const p of S.p.model.prvky) {
      if (p.typ === 'stena' && Z.viditelny(p, 'stena')) { L.push(p.a, p.b); }
      if (p.typ === 'strecha' && Z.viditelny(p, 'strecha')) L.push(...p.body);
    }
    return L.concat(body);
  }
  function bodKurzora(ev) {
    const z = pracovnaZ(), v = SC.bodNaRovine(ev, z * M); if (!v) return null;
    let p = [v.x / M, v.y / M]; prichytene = false;
    const r = plocha.getBoundingClientRect(), mx = ev.clientX - r.left, my = ev.clientY - r.top;
    if (pomocky.prichytenie) { let naj = PRICHYT_PX; for (const q of bodyPrichytenia()) { const [sx, sy] = SC.naObrazovku(v3(q, z)), d = Math.hypot(sx - mx, sy - my); if (d < naj) { naj = d; p = q.slice(); prichytene = true; } } }
    const krok = pomocky.orto || ev.shiftKey ? 90 : pomocky.uhol ? pomocky.krok : 0;
    if (!prichytene && body.length && krok > 0) { const a = body[body.length - 1], dx = p[0] - a[0], dy = p[1] - a[1], L = Math.hypot(dx, dy), u = Math.round(Math.atan2(dy, dx) / (krok * Math.PI / 180)) * krok * Math.PI / 180; p = [a[0] + Math.cos(u) * L, a[1] + Math.sin(u) * L]; }
    return [Math.round(p[0]), Math.round(p[1])];      // na celé mm
  }
  // bod podľa napísanej dĺžky (v smere kurzora od posledného bodu)
  function bodZoCisla() { const a = body[body.length - 1], L = parseFloat(pisane.replace(',', '.')); if (!a || !kurzor || !(L > 0)) return null; const dx = kurzor[0] - a[0], dy = kurzor[1] - a[1], l = Math.hypot(dx, dy) || 1; return [Math.round(a[0] + dx / l * L), Math.round(a[1] + dy / l * L)]; }

  function kresliNahlad(ev) {
    nahlad.children.forEach(o => o.geometry && o.geometry.dispose()); nahlad.clear(); tip.hidden = true;
    if (nastroj === 'vyber') { SC.kresli(); return; }
    const z = pracovnaZ(), K = (pisane && bodZoCisla()) || kurzor, P = body.concat(K ? [K] : []);
    if (P.length) nahlad.add(new THREE.Points(new THREE.BufferGeometry().setFromPoints(body.map(b => v3(b, z))), bodyM));
    if (P.length > 1) nahlad.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(P.map(b => v3(b, z)).concat(nastroj === 'strecha' && P.length > 2 ? [v3(P[0], z)] : [])), ciary));
    if (nastroj === 'stena' && body.length && K) {      // teleso rozpracovanej steny
      const a = body[body.length - 1], dx = K[0] - a[0], dy = K[1] - a[1], L = Math.hypot(dx, dy);
      if (L > 1) { const g = new THREE.BoxGeometry(L * M, moznosti.stena.t * M, stenaV() * M), ms = new THREE.Mesh(g, plna); ms.position.set((a[0] + dx / 2) * M, (a[1] + dy / 2) * M, (z + stenaV() / 2) * M); ms.rotation.z = Math.atan2(dy, dx); nahlad.add(ms); }
    }
    if (K && prichytene && !pisane) nahlad.add(new THREE.Points(new THREE.BufferGeometry().setFromPoints([v3(K, z)]), prichM));
    if (ev && K && (body.length || pisane)) { const a = body[body.length - 1]; tip.textContent = pisane ? pisane + ' mm' : cisloMm(Math.hypot(K[0] - a[0], K[1] - a[1])) + ' mm'; const r = plocha.getBoundingClientRect(); tip.style.left = (ev.clientX - r.left + 16) + 'px'; tip.style.top = (ev.clientY - r.top + 14) + 'px'; tip.hidden = false; }
    SC.kresli();
  }
  const ukonci = () => { body = []; pisane = ''; kresliNahlad(posledny); };

  function pridajBod(p) {
    if (nastroj === 'stena') {
      if (body.length && Math.hypot(p[0] - body[body.length - 1][0], p[1] - body[body.length - 1][1]) < 1) return;
      if (body.length) { const a = body[body.length - 1], o = moznosti.stena;
        S.zmen(m => { m.prvky.push({id: noveId(m.prvky, 's'), typ: 'stena', pd: pd().id, hl: Z.hladina().id, a, b: p, t: o.t, v: stenaV(), pom: o.pom ? {s: o.ps, v: o.pv} : null}); }); }
      if (body.length > 1 && p[0] === body[0][0] && p[1] === body[0][1]) return ukonci();      // uzavretá reťaz
      body.push(p);
    } else if (nastroj === 'strecha') {
      if (body.length >= 3 && p[0] === body[0][0] && p[1] === body[0][1]) return dokonciStrechu();
      if (!body.some(b => b[0] === p[0] && b[1] === p[1])) body.push(p);
    }
    pisane = ''; kresliNahlad(posledny);
  }
  function dokonciStrechu() {
    const o = moznosti.strecha, B = obrysStrechy(body), s = {typ: 'strecha', pd: pd().id, hl: Z.hladina().id, body: B, hrany: B.map(() => ({d: 'sklon', u: o.u})), presah: o.presah, dz: o.dz};
    const R = plochyStrechy(s, 0); if (R.chyba) { hlasenie(R.chyba); return; }
    S.zmen(m => { m.prvky.push(Object.assign({id: noveId(m.prvky, 'r')}, s)); }); ukonci();
  }
  // krátka veta na ploche (chyba pri kreslení)
  let hlasT = 0, hlas = null; function hlasenie(t) { if (hlas) hlas.remove(); hlas = h('p', {trieda: 'zp-chyba', role: 'alert'}, t); plocha.append(hlas); clearTimeout(hlasT); hlasT = setTimeout(() => { hlas.remove(); hlas = null; }, 3500); }

  SC.naPohyb(ev => { posledny = ev; if (nastroj === 'vyber') return; kurzor = bodKurzora(ev); kresliNahlad(ev); });
  SC.naKlik(ev => {
    posledny = ev;
    if (nastroj === 'vyber') { const Z0 = SC.zasahy(ev, m3.objekty()), z = (SC.aktualnyPohlad() === '2d' && Z0.find(x => !x.object.userData.strecha)) || Z0[0], id = z && z.object.userData.id;      // v 2D má stena prednosť pred priesvitnou strechou nad ňou
      if (!ev.shiftKey) vybrane.clear(); if (id) { if (ev.shiftKey && vybrane.has(id)) vybrane.delete(id); else vybrane.add(id); } m3.vyber([...vybrane]); ozvi(); return; }
    const p = bodKurzora(ev); if (p) { kurzor = p; pridajBod(p); }
  });
  // Enter so Skratkou „pravé = Enter“ (aj klávesa): napísané číslo = bod; inak strecha hotová (aspoň 3 body) a príkaz skončí – aj počas ťahania steny (rozkreslený úsek sa zahodí)
  function enterUkonci() { const p = pisane && bodZoCisla(); if (p) { pridajBod(p); return; } if (nastroj === 'strecha' && body.length >= 3) dokonciStrechu(); A.nastroj('vyber'); }
  // pravé tlačidlo podľa Skratiek: počas príkazu = Enter a koniec príkazu, bez príkazu = posledný príkaz (ako v AutoCADe)
  SC.naPravyKlik(ev => { const V = skratky(); posledny = ev;
    if (nastroj !== 'vyber' && V.pravyEnter) enterUkonci();
    else if (nastroj === 'vyber' && V.pravyOpakuj && poslednyPrikaz) A.nastroj(poslednyPrikaz); });
  const klavesy = ev => {
    if (ev.target.closest && ev.target.closest('input, select, textarea') || document.querySelector('.ok, .zpn')) return;
    if (ev.key === 'F8') { ev.preventDefault(); A.nastav((_, P) => { P.orto = !P.orto; }); return; }      // F8 = orto zap / vyp (ako v AutoCADe)
    if (ev.key === 'Escape') { if (body.length) ukonci(); else if (nastroj !== 'vyber') A.nastroj('vyber'); else if (vybrane.size) A.vyber([]); return; }
    if (nastroj === 'vyber') { if ((ev.key === 'Delete' || ev.key === 'Backspace') && vybrane.size) { ev.preventDefault(); const ids = new Set(vybrane); A.vyber([]); S.zmen(m => { m.prvky = m.prvky.filter(p => !ids.has(p.id)); }); } return; }
    if (/^[0-9]$/.test(ev.key) || ((ev.key === ',' || ev.key === '.') && !/[.,]/.test(pisane))) { if (body.length) { pisane += ev.key; kresliNahlad(posledny); ev.preventDefault(); } return; }
    if (ev.key === 'Backspace' && pisane) { pisane = pisane.slice(0, -1); kresliNahlad(posledny); ev.preventDefault(); return; }
    if (ev.key === 'Enter') { ev.preventDefault(); if (skratky().pravyEnter) return enterUkonci(); const p = pisane && bodZoCisla(); if (p) pridajBod(p); else if (nastroj === 'strecha' && body.length >= 3) dokonciStrechu(); }
  };
  document.addEventListener('keydown', klavesy);
  // po zmene modelu (aj späť) vo výbere ostanú len existujúce prvky
  S.naZmenu(() => { const ids = new Set(S.p.model.prvky.map(p => p.id)); let zmena = false; for (const id of [...vybrane]) if (!ids.has(id)) { vybrane.delete(id); zmena = true; } if (zmena) { m3.vyber([...vybrane]); ozvi(); } });

  const A = {
    nastroj(k) { if (k === nastroj) return; nastroj = k; if (k !== 'vyber') poslednyPrikaz = k; body = []; pisane = ''; kurzor = null; if (k !== 'vyber') { vybrane.clear(); m3.vyber([]); } SC.kurzor(k === 'vyber' ? '' : 'crosshair'); kresliNahlad(null); ozvi(); },
    aktivny: () => nastroj, moznosti, pomocky,
    nastav(fn) { fn(moznosti, pomocky); kresliNahlad(posledny); ozvi(); },
    vybrane: () => [...vybrane],
    vyber(ids) { vybrane.clear(); ids.forEach(id => vybrane.add(id)); m3.vyber(ids); ozvi(); },
    naZmenu(f) { posluchaci.push(f); },
    zrus() { document.removeEventListener('keydown', klavesy); clearTimeout(hlasT); if (hlas) hlas.remove(); nahlad.children.forEach(o => o.geometry && o.geometry.dispose()); nahlad.removeFromParent(); },
  };
  return A;
}
