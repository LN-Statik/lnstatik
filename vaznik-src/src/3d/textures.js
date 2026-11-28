// ================================================================== realistické materiály 3D: procedurálne PBR textúry (farba + normálová mapa + drsnosť)
// Konštrukcia: murivo podľa výrobcu (Porotherm, HELUZ, Ytong, PORFIX), betón s debnením, drevo KVH, EPS.
// Vizualizácia: fasádna omietka, pálená / betónová škridla, plechová krytina, tráva, tmavé rámy okien.
import * as THREE from 'three';
import {tplName} from '../prvky/templates.js';
import {LOOKS, normalFrom} from './texgen.js';

const texCache = {};
// textúry sa robia vo vlákne (texworker.js) – kým nie sú hotové, prvok má jednoliatu farbu; potom sa obrázok vymení a 3D prekreslí
let W = null;
const worker = () => { if (W !== null) return W; try { W = typeof OffscreenCanvas !== 'undefined' ? new Worker(new URL('./texworker.js', import.meta.url), {type: 'module'}) : false; } catch (e) { W = false; }
  if (W) { W.onmessage = e => { const r = e.data, T = texCache[r.look]; if (!T) return; if (r.err) { syncGen(r.look, T); return; } apply(T, r.c, r.n, r); }; W.onerror = () => { W = false; Object.keys(texCache).forEach(k => { if (!texCache[k].ready) syncGen(k, texCache[k]); }); }; }
  return W; };
function apply(T, c, n, g) {
  T.map.image = c; T.normal.image = n; [T.map, T.normal].forEach(q => { q.flipY = !(typeof ImageBitmap !== 'undefined' && c instanceof ImageBitmap); q.repeat.set(1 / g.TW, 1 / g.TH); q.needsUpdate = true; });
  T.rough = g.rough ?? 0.9; T.metal = g.metal || 0; T.ready = true;
  T.mats.forEach(m => { m.roughness = T.rough; m.metalness = T.metal; m.color.set('#ffffff'); m.needsUpdate = true; });
  window.dispatchEvent(new Event('lnsm-tex'));
}
function syncGen(look, T) { const g = LOOKS[look].gen(); apply(T, g.c, normalFrom(g.ch, g.ns || 2), g); }
const ph = () => { const c = document.createElement('canvas'); c.width = c.height = 2; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 2, 2); return c; };
const PH_COL = {porotherm: '#B8553A', heluz: '#C97A55', brick: '#BE6948', ytong: '#E6E4DD', porfix: '#D9D8CF', concrete: '#A9A8A3', dt: '#9EA1A3', slab: '#AEADA8', wood: '#CDA674', clt: '#E6CDA2', glulam: '#E2C392', kvh: '#D9B27A', door: '#B98B5A', truss: '#F0D8A6', nailplate: '#9AA3AA', eps: '#F2F2EC', lintel: '#C07050', plaster: '#EEEAE1', plasterIn: '#F4F2EE', tile: '#A4472E', tileGray: '#5B5E62', metal: '#3B4045', xps: '#F0C6CF', mw: '#D9C463', gravel: '#A39985', board: '#E4E0D8', floorTile: '#BDB4A7', parquet: '#C8A276', soil: '#8C7D68', grass: '#7C8C5C'};
function texOf(look) {
  if (texCache[look]) return texCache[look];
  const L = LOOKS[look]; if (!L || !L.gen) return null;
  const t = new THREE.Texture(ph()), nm = new THREE.Texture(ph());
  [t, nm].forEach(q => { q.wrapS = q.wrapT = THREE.RepeatWrapping; q.anisotropy = 8; q.needsUpdate = true; });
  t.colorSpace = THREE.SRGBColorSpace;
  const T = texCache[look] = {map: t, normal: nm, rough: 0.9, metal: 0, ready: false, mats: [], col: PH_COL[look] || '#C8C2BA'};
  const w = worker(); if (w) w.postMessage({look}); else syncGen(look, T);
  return T;
}

// vzhľad prvku: konštrukcia (materiál podľa výrobcu) alebo vizualizácia (fasáda, krytina)
const KLOOK = {omietka: 'plasterIn', omExt: 'plaster', nater: 'plasterIn', eps: 'eps', xps: 'xps', mw: 'mw', hydro: 'hydro', folia: 'folia', geo: 'geo', beton: 'slab', poter: 'slab', strk: 'gravel', drevo: 'kvh', dosky: 'board', krytina: 'metal', dlazba: 'floorTile', naslap: 'parquet'};
export function lookOf(e, mname, viz) {
  const m = mname || e.mat;
  if (typeof m === 'string' && m.startsWith('K:')) { const k = m.slice(2); return k === 'zb' ? 'concrete' : k === 'murivo' ? 'brick' : (KLOOK[k] || 'plasterIn'); }
  if (m === 'DT tvárnice') return 'dt';
  if (m === 'Sklo') return 'glass';
  if (m === 'Rám') return viz ? 'pvcDark' : 'pvc';
  if (m === 'Krídlo') return 'door';
  if (m === 'Krytina') return e.kryt === 'plech' ? 'metal' : e.kryt === 'betonova' ? 'tileGray' : e.kryt === 'plocha' ? 'slab' : viz || e.kryt === 'skridla' ? 'tile' : 'roof';
  if (viz) {
    if (m === 'Izolácia') return 'plaster';
    if (e.type === 'wall') return e.kind === 'vnu' || e.kind === 'pri' ? 'plasterIn' : 'plaster';
    if (m === 'Preklad') return 'plaster';
  }
  if (m === 'Izolácia') return e.type === 'izol' && /xps/i.test(e.mat || '') ? 'xps' : 'mw';      // d357: izolácia vo venci, medzi stenami, v preklade = minerálna vlna (XPS = ružová zrnitá)
  if (m === 'Preklad') return 'lintel';
  if (m === 'ŽB nosník' || m === 'Železobetón' || m === 'Betón') return e.type === 'slab' ? 'slab' : 'concrete';
  if (m === 'Drevo' && e.type === 'm3d') return /^GL/i.test(e.grade || 'GL') ? 'glulam' : 'kvh';
  if (m === 'Drevo' && (e.type === 'wall' || e.type === 'slab') && (/clt/i.test(String(e.tpl || '') + ' ' + tplName(e.tpl)) || e.type === 'slab' || (e.t >= 80 && e.t <= 300))) return 'clt';
  if (m === 'Ocel_platne') return 'nailplate';
  if (m === 'Drevo') return (e.type === 'beam' || e.type === 'col') && /-gl\b|gl24|duo|trio/i.test(String(e.tpl || '') + ' ' + ((e.p && e.p.prod) || '')) ? 'glulam' : e.kid || e.pm || e.kr === 'stu' || e.type === 'truss' || e.type === 'beam' || e.type === 'col' ? 'truss' : 'wood';      // d216: všetko rezivo (trámy, stĺpy, krov, väzníky) rovnakou textúrou; lepené / DUO-TRIO zvlášť      // krov zo strechy = rovnaké drevo ako okno Väzby a Väzníky
  if (m === 'Oceľ') return 'steel';
  const prod = String(((e.p && e.p.prod) || '') + ' ' + tplName(e.tpl)).toLowerCase();
  if (/porotherm/.test(prod)) return 'porotherm';
  if (/heluz/.test(prod)) return 'heluz';
  if (/ytong|silka/.test(prod)) return 'ytong';
  if (/porfix/.test(prod)) return 'porfix';
  if (m === 'Pórobetón') return 'ytong';
  return 'brick';
}

// d189: výber = jemný nádych (presný tenký obrys kreslí view3d.selOutline), prejdenie myšou ešte jemnejšie – textúra ostáva čitateľná
const SELC = new THREE.Color('#D9E6F7'), HOVC = new THREE.Color('#EEF3FB');      /* d465: výber len jemný modrastý nádych (používateľ: nič nemá zakrývať – výber = tenký modrý obrys) */
export function realMat(look, st) {
  const L = LOOKS[look] || LOOKS.brick, T = texOf(look);
  const p = {roughness: T ? T.rough : (L.rough ?? 0.9), metalness: T ? T.metal : (L.metal || 0), polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1};
  if (T) { Object.assign(p, {map: T.map, normalMap: T.normal, normalScale: new THREE.Vector2(1, 1)}); if (!T.ready) p.color = new THREE.Color(T.col); }
  else p.color = new THREE.Color(L.color);
  if (st === 'sel') p.color = SELC.clone(); else if (st === 'hov') p.color = HOVC.clone();
  if (st === 'ghost') Object.assign(p, {transparent: true, opacity: 0.22, depthWrite: false});
  if (L.glass) return new THREE.MeshPhysicalMaterial(Object.assign(p, {color: st === 'sel' ? SELC : new THREE.Color(L.color), transparent: true, opacity: st === 'ghost' ? 0.1 : 0.3, roughness: 0.03, metalness: 0, depthWrite: false, clearcoat: 1, envMapIntensity: 1.6}));
  const m = new THREE.MeshStandardMaterial(p); if (T && !T.ready && st !== 'sel' && st !== 'hov') T.mats.push(m); return m;
}
export const textured = look => !!(LOOKS[look] && LOOKS[look].gen);
export const lookTex = look => texOf(look);

// UV podľa polohy vo svete (1 jednotka = 1 m): zvislé plochy pozdĺž plochy × výška, vodorovné x × y
export function worldUV(g) {
  if (g.userData && g.userData.uv) return;
  const pos = g.attributes.position, nor = g.attributes.normal; if (!pos || !nor) return;
  const uv = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    const nx = nor.getX(i), ny = nor.getY(i), nz = nor.getZ(i), x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    if (Math.abs(nz) > 0.7) { uv[2 * i] = x; uv[2 * i + 1] = y; }
    else { const l = Math.hypot(nx, ny) || 1, tx = -ny / l, ty = nx / l; uv[2 * i] = x * tx + y * ty; uv[2 * i + 1] = z; }
  }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
}
// predpríprava textúr v nečinnosti po štarte (prvé prepnutie do KPS / Materiálov je potom okamžité)
export function warmTextures() {
  const L = Object.keys(LOOKS).filter(k => LOOKS[k].gen && !texCache[k]);
  const step = dl => { while (L.length && (!dl || dl.timeRemaining() > 8)) { texOf(L.shift()); if (!dl) break; } if (L.length) idle(step); };
  const idle = fn => (window.requestIdleCallback ? requestIdleCallback(fn, {timeout: 4000}) : setTimeout(() => fn(null), 200));
  idle(step);
}
