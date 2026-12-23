// 3D pohľad výkresu ako obrázok: ten istý model na ploche (zakazka/model3d.js) nakreslený mimo obrazovky na biely papier rovnobežným premietaním, 300 bodov na palec. Grafická plocha sa po každom obrázku uvoľní.
//   Kľúč obrázka (model/vykresy/pohlad.js) = JSON {smer, skry, styl, pd, c: [x0, y0, x1, y1] (rovina pohľadu, mm modelu), m}. Obrázky sa kreslia po jednom, hotové ostávajú v pamäti; po zmene modelu sa kreslia znova a kým nový nie je hotový, platí starý.
// Vlastník: tento súbor; zvonka obrazky3d({model() → model}) → {url(kľúč) → data:… | null (ešte sa kreslí), pixely(kľúč) → {s, v, rgb}, naHotovy(f | null), zabudni() (model sa zmenil), zastav() (výkres sa zavrel; hotové ostanú)}.
import * as THREE from '../vendor/three.module.min.js';
import {model3d} from '../zakazka/model3d.js';
import {PX_NA_PAPIERI} from '../zakazka/materialy.js';
import {osi3d} from '../model/vykresy/priestor.js';

const M = 0.001, NAJ_PX = 4096, V_PAMATI = 24;
function nakresli(model, {smer, skry, styl, pd, c, m}) {
  const S = {p: {model}, naZmenu() {}}, skryte = new Set(skry), hl = p => model.hladiny.find(x => x.id === p.hl) || model.hladiny[0], P0 = id => model.podlazia.find(x => x.id === id) || model.podlazia[0];
  const Z = {st: {pohlad: '3d', kolizie: false, vzhlad: styl === 'farba' ? 'papierFarba' : 'papier'}, naZmenu() {}, vybratelny: () => false, viditelny: (p, druh) => !skryte.has(druh) && !['ciara', 'kruh', 'obluk', 'srafa', 'pomocna', 'kota', 'vyska', 'text'].includes(druh) && hl(p).vid !== false && hl(p).tlac !== false && (pd == null || P0(p.pd) === P0(pd))};
  const vrstva = new THREE.Group(), m3 = model3d({vrstva, kresli() {}}, S, Z), {p, h, k} = osi3d(smer), v3 = q => new THREE.Vector3(...q), sx = (c[2] - c[0]) * M, sy = (c[3] - c[1]) * M, px = Math.min(PX_NA_PAPIERI / m, NAJ_PX / Math.max(c[2] - c[0], c[3] - c[1]));
  const s = Math.max(1, Math.round((c[2] - c[0]) * px)), v = Math.max(1, Math.round((c[3] - c[1]) * px)), platno = document.createElement('canvas'), r = new THREE.WebGLRenderer({canvas: platno, antialias: true, preserveDrawingBuffer: true});
  try {
    r.setPixelRatio(1); r.setSize(s, v, false); r.setClearColor(0xFFFFFF, 1); const sc = new THREE.Scene(); sc.add(vrstva, new THREE.AmbientLight(0xFFFFFF, 2.1)); const svetlo = new THREE.DirectionalLight(0xFFFFFF, 1.1); svetlo.position.copy(v3(k)).addScaledVector(v3(p), -0.7).addScaledVector(v3(h), 0.9); sc.add(svetlo);
    // kamera mieri proti smeru k; hĺbka len taká, aká je potrebná (presné zakrývanie hrán)
    const o = m3.obal(), hlbky = [0, 1, 2, 3, 4, 5, 6, 7].map(i => new THREE.Vector3(i & 1 ? o.max.x : o.min.x, i & 2 ? o.max.y : o.min.y, i & 4 ? o.max.z : o.min.z).dot(v3(k))), blizko = Math.max(...hlbky) + 1, daleko = Math.min(...hlbky) - 1;
    const kam = new THREE.OrthographicCamera(-sx / 2, sx / 2, sy / 2, -sy / 2, 0, Math.max(1, blizko - daleko)); kam.up.copy(v3(h)); kam.position.copy(v3(p)).multiplyScalar((c[0] + c[2]) / 2 * M).addScaledVector(v3(h), (c[1] + c[3]) / 2 * M).addScaledVector(v3(k), blizko); kam.lookAt(kam.position.clone().sub(v3(k))); kam.updateMatrixWorld();
    r.render(sc, kam); const kopia = document.createElement('canvas'); kopia.width = s; kopia.height = v; kopia.getContext('2d', {willReadFrequently: true}).drawImage(platno, 0, 0); return kopia;
  } finally { m3.zrus(); r.dispose(); r.forceContextLoss(); }
}

export function obrazky3d({model}) {
  let hotove = new Map(), stare = new Map(), casovac = 0, naHotovy = null; const rad = [];
  function dalsi() { casovac = 0; const k = rad.shift(); if (!k) return; if (!hotove.has(k)) { hotove.set(k, nakresli(model(), JSON.parse(k)).toDataURL('image/png')); if (hotove.size > V_PAMATI) hotove.delete(hotove.keys().next().value); stare.delete(k); if (naHotovy) naHotovy(k); } if (rad.length) casovac = setTimeout(dalsi, 0); }
  return {
    url(k) { if (hotove.has(k)) return hotove.get(k); if (!rad.includes(k)) rad.push(k); if (!casovac) casovac = setTimeout(dalsi, 30); return stare.get(k) || null; },
    // do PDF v plnom rozlíšení; takmer biele pozadie = čistý papier
    pixely(k) { const c = nakresli(model(), JSON.parse(k)), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data, rgb = new Uint8Array(c.width * c.height * 3); for (let i = 0, j = 0; i < d.length; i += 4) { const biela = d[i] + d[i + 1] + d[i + 2] > 758; for (let q = 0; q < 3; q++) rgb[j++] = biela ? 255 : d[i + q]; } return {s: c.width, v: c.height, rgb}; },
    naHotovy(f) { naHotovy = f; }, zabudni() { stare = new Map([...stare, ...hotove].slice(-V_PAMATI)); hotove = new Map(); rad.length = 0; }, zastav() { clearTimeout(casovac); casovac = 0; rad.length = 0; },
  };
}
