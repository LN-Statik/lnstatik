// ================================================================== STATIKA – režim v 3D (zaťažovacie stavy ako v SCIA): plochy so zaťažením, reakcie na podperách, vstupy, výsledky
import * as THREE from 'three';
import {statCompute, TERR} from './statika.js';
import {SPS, spSaveStat} from './spui.js';
import {lib} from './spkat.js';
import {detailCalc, setFax} from './ec5.js';

const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const f2 = v => (Math.round(v * 100) / 100).toLocaleString('sk-SK', {minimumFractionDigits: 2}), f1 = v => (Math.round(v * 10) / 10).toLocaleString('sk-SK');
const CASES = [['g', 'G', 'Vlastná tiaž', 'stále'], ['s', 'S', 'Sneh', 'EN 1991-1-3'], ['wU', 'W−', 'Vietor – sanie', 'EN 1991-1-4'], ['wP', 'W+', 'Vietor – tlak', 'EN 1991-1-4'], ['co1', 'CO1', 'Zdvih: 1,0 G + 1,5 W−', 'EN 1990 (6.10)'], ['co2', 'CO2', 'Tlak: 1,35 G + 1,5 S + 0,9 W+', 'EN 1990 (6.10)']];

function label(txt, col, bg) { const cv = document.createElement('canvas'), g = cv.getContext('2d'), fs = 44; g.font = `600 ${fs}px Arial`; const w = Math.ceil(g.measureText(txt).width) + 28; cv.width = w; cv.height = fs + 20;
  g.fillStyle = bg || 'rgba(12,13,15,.82)'; g.beginPath(); g.roundRect ? g.roundRect(0, 0, w, fs + 20, 12) : g.rect(0, 0, w, fs + 20); g.fill(); g.fillStyle = col || '#fff'; g.font = `600 ${fs}px Arial`; g.textBaseline = 'middle'; g.fillText(txt, 14, (fs + 20) / 2 + 2);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; const sp = new THREE.Sprite(new THREE.SpriteMaterial({map: t, depthTest: false, transparent: true})); sp.scale.set(w / (fs + 20) * 0.32, 0.32, 1); sp.renderOrder = 30; return sp; }

export function statUI(api, R, onClose) {
  const box = api.box, grp = new THREE.Group(); api.scene.add(grp);
  if (!SPS.SP.stat) SPS.SP.stat = {}; const ST = {cs: 'co1'};
  const el = document.createElement('div'); el.className = 'st-pan'; box.appendChild(el); ['pointerdown', 'wheel', 'keydown'].forEach(t => el.addEventListener(t, ev => ev.stopPropagation(), {passive: true}));
  let RES = null;
  const RdOf = key => { const Lb = lib(); let r = 0, any = false; SPS.SP.list.forEach(x => { if (x.key !== key || !x.t || !Lb.ty[x.t]) return; const E = detailCalc(Lb.ty[x.t], Lb); if (E) { r += E.Rd / 1000 * (x.n || 1); any = true; } }); return any ? r : null; };
  const clear = () => { grp.children.slice().forEach(o => { grp.remove(o); o.traverse(q => { if (q.geometry) q.geometry.dispose(); if (q.material) { if (q.material.map) q.material.map.dispose(); q.material.dispose(); } }); }); };
  const valF = (q, cs) => cs === 'co1' ? 1.0 * q.g + 1.5 * q.wU : cs === 'co2' ? 1.35 * q.g + 1.5 * q.s + 0.9 * q.wP : q[cs];
  function draw3d() { clear(); if (!RES) return; const cs = ST.cs;
    RES.faces.forEach(f => { if (f.plan.length < 3) return; const cx = f.plan.reduce((s, p) => s + p[0], 0) / f.plan.length, cy = f.plan.reduce((s, p) => s + p[1], 0) / f.plan.length, q = RES.qOf(cx, cy), v = valF(q, cs);
      const col = v < 0 ? 0xE23B2F : cs === 's' ? 0x9CC9FF : cs === 'g' ? 0xB0B5BC : 0x3E7BE0, sh = new THREE.Shape(f.plan.map(p => new THREE.Vector2(p[0], p[1]))), g = new THREE.ShapeGeometry(sh), a = g.attributes.position;
      for (let i = 0; i < a.count; i++) { const x = a.getX(i), y = a.getY(i); a.setXYZ(i, x / 1000, y / 1000, (f.z(x, y) + 160) / 1000); } g.computeVertexNormals();
      grp.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({color: col, transparent: true, opacity: 0.32, side: THREE.DoubleSide, depthWrite: false})));
      const lb = label((v > 0 ? '+' : '') + f2(v) + ' kN/m²', v < 0 ? '#FF8A80' : '#fff'); lb.position.set(cx / 1000, cy / 1000, (f.z(cx, cy) + 450) / 1000); grp.add(lb); });
    const key = cs === 'co1' ? 'co1' : cs === 'co2' ? 'co2' : cs === 'g' ? 'G' : cs === 's' ? 'S' : cs === 'wU' ? 'WU' : 'WP';
    RES.sup.forEach(s => { const v = s[key]; if (Math.abs(v) < 0.01) return; const up = v < 0, len = Math.min(2.2, 0.25 + Math.abs(v) * 0.28), at = s.c.at, o = new THREE.Vector3(at[0] / 1000, at[1] / 1000, at[2] / 1000 - (up ? 0 : len)), dir = new THREE.Vector3(0, 0, up ? 1 : 1);
      const Rd = RdOf(s.c.key), bad = cs === 'co1' && up && (Rd == null || -v > Rd);
      const col = up ? (bad ? 0xFF3B30 : 0xFF9F43) : 0x5AA2FF, ar = new THREE.ArrowHelper(up ? dir : dir, up ? o : o, len, col, Math.min(0.25, len * 0.3), 0.12); ar.renderOrder = 25; ar.traverse(q => { if (q.material) { q.material.depthTest = false; q.material.transparent = true; } }); grp.add(ar);
      const lb = label(f2(Math.abs(v)) + ' kN' + (bad ? ' !' : ''), bad ? '#FF8A80' : up ? '#FFC58A' : '#A9CBFF'); lb.scale.multiplyScalar(0.55); lb.position.set(at[0] / 1000, at[1] / 1000, at[2] / 1000 + (up ? len + 0.18 : 0.18)); grp.add(lb); });
    api.need(); }
  function compute() { setFax(SPS.SP.stat.fax); RES = statCompute(R, SPS.SP.stat, SPS.SP.kryt); }
  function panel() { const P = RES.P, W = RES.W, up = RES.sup.filter(s => s.up > 0.005).map(s => Object.assign(s, {Rd: RdOf(s.c.key)})).sort((a, b) => b.up - a.up), bad = up.filter(s => s.Rd == null || s.up > s.Rd);
    const inp = (k, lab, v, unit, step) => `<label><span>${lab}</span><input data-st="${k}" type="number" step="${step || 0.05}" value="${v}"><em>${unit}</em></label>`;
    el.innerHTML = `<div class="sth"><b>Statika</b><span>predbežné overenie – over v Pamire</span></div>
      <div class="stc">${CASES.map(([k, s, n, src]) => `<button data-cs="${k}" class="${ST.cs === k ? 'on' : ''}" title="${esc(n + ' · ' + src)}"><b>${s}</b><small>${esc(n)}</small></button>`).join('')}</div>
      <details class="sti"${ST.open ? ' open' : ''}><summary>Vstupy</summary>
        <label><span>Krytina</span><select data-st="kryt"><option value="l"${SPS.SP.kryt !== 't' ? ' selected' : ''}>ľahká</option><option value="t"${SPS.SP.kryt === 't' ? ' selected' : ''}>ťažká</option></select><em></em></label>
        ${inp('g', 'Vlastná tiaž strechy (v sklone)', f2(RES.g0).replace(',', '.'), 'kN/m²')}${inp('gc', 'Podhľad na dolnom páse', P.gc, 'kN/m²')}${inp('sk', 'Sneh sk (snehová oblasť)', P.sk, 'kN/m²')}${inp('vb', 'Vietor vb,0 (veterná oblasť)', P.vb, 'm/s', 1)}
        ${inp('fax', 'Klinec: fax,k deklarovaná (EN 14592)', SPS.SP.stat.fax || '', 'N/mm²', 0.1)}<div class="stv">${SPS.SP.stat.fax ? '' : 'prázdne = hladký klinec podľa EC5 (8.25) – veľmi na strane bezpečnosti; hodnotu nájdeš vo vyhlásení o parametroch klinca'}</div>
        <label><span>Kategória terénu</span><select data-st="tc">${Object.keys(TERR).map(k => `<option${P.tc === k ? ' selected' : ''}>${k}</option>`).join('')}</select><em></em></label>
        <div class="stv">výška strechy nad terénom h = ${f1(RES.h)} m · e = ${f1(RES.e / 1000)} m (okrajový pás e/10 = ${f2(RES.e / 10000)} m)<br>qp(h) = ${f2(W.qp)} kN/m² (ce = ${f2(W.ce)}) · cpi = +0,2 / −0,3<br>sanie: vnútro H/I, okraj F/G (tab. 7.4a, cpe,10) · sneh μ1 podľa sklonu</div></details>
      <div class="str"><div class="srh"><b>Zdvih na pomúrnici (CO1)</b><span class="${bad.length ? 'bad' : 'ok'}">${up.length ? (bad.length ? bad.length + ' ⚠ z ' + up.length : 'všetko ✓ (' + up.length + ')') : 'bez zdvihu ✓'}</span></div>
        ${up.length ? `<table><thead><tr><th>Väzník</th><th class="r">E<sub>d</sub></th><th class="r">R<sub>d</sub></th><th></th></tr></thead><tbody>${up.slice(0, 40).map(s => `<tr class="${s.Rd == null || s.up > s.Rd ? 'bad' : ''}" data-sk="${esc(s.c.key)}"><td>${esc(s.tm)}${s.edge ? ' <i>okraj</i>' : ''}</td><td class="r">${f2(s.up)}</td><td class="r">${s.Rd == null ? '–' : f2(s.Rd)}</td><td>${s.Rd == null ? 'bez spoja' : s.up > s.Rd ? '⚠' : '✓'}</td></tr>`).join('')}</tbody></table>` : '<div class="nn">Vlastná tiaž je väčšia ako sanie – podpery sa nedvíhajú.</div>'}
        <div class="nn">E<sub>d</sub> = zdvih v kN (CO1), R<sub>d</sub> = únosnosť spoja podľa EN 1995-1-1 (uhoľníky). Klik = ukázať v streche.</div></div>`;
    el.querySelectorAll('[data-cs]').forEach(b => b.onclick = () => { ST.cs = b.dataset.cs; panel(); draw3d(); });
    el.querySelector('details').ontoggle = e => { ST.open = e.target.open; };
    el.querySelectorAll('[data-st]').forEach(i => i.onchange = () => { const k = i.dataset.st; if (k === 'kryt') { SPS.SP.kryt = i.value; delete SPS.SP.stat.g; } else if (k === 'tc') SPS.SP.stat.tc = i.value; else { const v = parseFloat(String(i.value).replace(',', '.')); if (isFinite(v)) SPS.SP.stat[k] = v; }
      spSaveStat(); compute(); panel(); draw3d(); });
    el.querySelectorAll('[data-sk]').forEach(r => r.onclick = () => { const s = RES.sup.find(x => x.c.key === r.dataset.sk); if (s && api.focus) api.focus(s.c.at, 3); }); }
  compute(); panel(); draw3d();
  return {dispose: () => { clear(); api.scene.remove(grp); el.remove(); api.need(); }, refresh: () => { compute(); panel(); draw3d(); }};
}
