/* 20. 12. používateľ (návrh 2): prichytenie a kolmica sa dajú vyberať – okno s prepínačmi nad ikonou v spodnej lište;
   kreslenie podľa uhla – ikona uhla a číslo priamo v lište. Jedno nastavenie pre 2D aj 3D (pamätá sa v prehliadači). */
const K = 'lnsm_snap';
/* predvolené = ako to fungovalo doteraz; nové voľby (predĺženie, uhol) predvolene vypnuté */
const DEF = {on: true, ort: false, end: true, mid: true, int: true, per: true, nea: true, ext: false, hv: true, zv: true, par: true, kol: true, spad: true, ang: false, angV: 30};
export const SNP = (() => { let o = null; try { o = JSON.parse(localStorage.getItem(K) || 'null'); } catch (e) { /* nič */ } return Object.assign({}, DEF, o && typeof o === 'object' ? o : {}); })();
export const snpSave = () => { try { localStorage.setItem(K, JSON.stringify(SNP)); } catch (e) { /* nič */ } try { window.dispatchEvent(new Event('vz-snap')); } catch (e) { /* nič */ } };
export const angV = () => { const v = +SNP.angV; return v > 0 && v <= 90 ? v : 30; };

/* 2D: smer od bodu from k p zarovnaný na povolené smery (pri ortho: vodorovne/zvislo, rovnobežne/kolmo k prvku; pri uhle násobky uhla); null = voľne */
export const refOf = s => { if (!s || !s.a || !s.b) return null; const dx = s.b.x - s.a.x, dy = s.b.y - s.a.y, L = Math.hypot(dx, dy); return L > 1 ? [dx / L, dy / L] : null; };
export function dirSnap2(from, p, ortho, ref) { const A = []; if (ortho && SNP.hv) A.push(0, 90); if (ortho && ref) { const a0 = Math.atan2(ref[1], ref[0]) * 180 / Math.PI; if (SNP.par) A.push(a0); if (SNP.kol) A.push(a0 + 90); }      /* rovnobežne / kolmo k naposledy prejdenému prvku */ if (SNP.ang) { const s = angV(); for (let a = 0; a < 180 - 1e-6; a += s) A.push(a); } if (!A.length) return null;
  const dx = p.x - from.x, dy = p.y - from.y, L = Math.hypot(dx, dy); if (L < 1e-9) return {x: p.x, y: p.y}; let best = null;
  A.forEach(a => { const r = a * Math.PI / 180, u = [Math.cos(r), Math.sin(r)], t = dx * u[0] + dy * u[1], q = {x: from.x + u[0] * t, y: from.y + u[1] * t}, d = Math.hypot(q.x - p.x, q.y - p.y); if (!best || d < best.d) best = {d, q}; });
  return best.q; }
/* 3D: smery uhla v pôdoryse (násobky) */
export const angDirs = () => { if (!SNP.ang) return []; const s = angV(), D = []; for (let a = 0; a < 180 - 1e-6; a += s) { if (SNP.hv && Math.abs(a % 90) < 1e-6) continue; const r = a * Math.PI / 180; D.push([Math.round(a * 10) / 10 + '°', [Math.cos(r), Math.sin(r), 0]]); } return D; };

/* okná s prepínačmi */
const svg = (p, w = 16) => `<svg viewBox="0 0 20 20" width="${w}" height="${w}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const IC = {end: '<path d="M3 16L14 5"/><rect x="11.5" y="2.5" width="5" height="5" fill="currentColor" fill-opacity=".25"/>', mid: '<path d="M2 15L18 5"/><path d="M10 6.5l3 5h-6z" fill="currentColor" fill-opacity=".25"/>',
  int: '<path d="M3 4l14 12M17 4L3 16"/>', per: '<path d="M3 16h14M10 16V4"/><path d="M10 12h3v4"/>', nea: '<path d="M3 15L17 5"/><circle cx="10" cy="10" r="2.5"/>', ext: '<path d="M3 15L11 9"/><path d="M11 9l7-5" stroke-dasharray="1.5 2"/>',
  hv: '<path d="M5 3v12h12"/>', zv: '<path d="M10 17V3M7 6l3-3 3 3"/>', par: '<path d="M3 13L13 3M7 17L17 7"/>', kol: '<path d="M3 17L15 5"/><path d="M7 7l6 6"/>', spad: '<path d="M3 6l14 9"/><path d="M13 15h4v-4"/>'};
export const SNP_ROWS = {snapOn: ['Prichytenie', 'on', [['end', 'koniec'], ['mid', 'stred'], ['int', 'priesečník'], ['per', 'kolmo'], ['nea', 'na prvku'], ['ext', 'predĺženie']]],
  ortho: ['Smery', 'ort', [['hv', 'vodorovne / zvislo'], ['zv', 'zvislo hore (3D)'], ['par', 'rovnobežne s prvkom'], ['kol', 'kolmo k prvku'], ['spad', 'v spáde strechy (3D)']]]};
const SW = on => `<i class="snp-sw${on ? ' on' : ''}"></i>`;
export function snpPopHtml(k) { const R = SNP_ROWS[k]; if (!R) return ''; const [nm, mk, L] = R;
  return `<div class="snp-pop" data-snp="${k}"><div class="snp-h" data-snk="${mk}"><b>${nm}</b><span>${k === 'ortho' ? 'vynútiť (F8)' : 'zapnuté (F3)'}</span>${SW(SNP[mk])}</div>${L.map(([q, n]) => `<div class="snp-r${SNP[mk] || k === 'ortho' ? '' : ' dim'}" data-snk="${q}">${svg(IC[q])}<span>${n}</span>${SW(SNP[q])}</div>`).join('')}</div>`; }
/* otvorí / zavrie okno nad tlačidlom b (host = oblasť, kam sa vloží); onChange po každej zmene */
export function snpPopToggle(b, host, onChange) { const k = b.dataset.tg; const old = document.querySelector('.snp-pop'); const same = old && old.dataset.snp === k; if (old) old.remove(); document.querySelectorAll('[data-tg].pop').forEach(x => x.classList.remove('pop')); if (same) return false; b.classList.add('pop');
  const w = document.createElement('div'); w.innerHTML = snpPopHtml(k); const m = w.firstChild; if (!m) return false; host.appendChild(m);
  const place = () => { const r = b.getBoundingClientRect(), o = (m.offsetParent || host).getBoundingClientRect(); m.style.left = Math.round(r.left + r.width / 2 - o.left - m.offsetWidth / 2) + 'px'; m.style.top = Math.round(r.top - o.top - m.offsetHeight - 12) + 'px'; }; place();
  ['pointerdown', 'wheel'].forEach(t => m.addEventListener(t, ev => ev.stopPropagation(), {passive: true}));
  m.addEventListener('click', ev => { const r = ev.target.closest('[data-snk]'); if (!r) return; ev.stopPropagation(); const q = r.dataset.snk; SNP[q] = !SNP[q]; snpSave(); const n = document.createElement('div'); n.innerHTML = snpPopHtml(k); m.innerHTML = n.firstChild.innerHTML; if (onChange) onChange(q); });
  const out = ev => { if (!m.isConnected) { document.removeEventListener('pointerdown', out, true); return; } if (m.contains(ev.target) || (b.isConnected ? b : document.querySelector('[data-tg="' + k + '"]:not([hidden])') || b).contains(ev.target)) return; m.remove(); document.querySelectorAll('[data-tg].pop').forEach(x => x.classList.remove('pop')); document.removeEventListener('pointerdown', out, true); };
  setTimeout(() => document.addEventListener('pointerdown', out, true), 0); return true; }
/* uhol v lište: ikona (zapnúť / vypnúť) + číslo */
export const ANG_IC = svg('<path d="M3 16h14"/><path d="M3 16L14 5"/><path d="M9 16a6 6 0 0 0-1.8-4.2"/>', 20);
export const angHtml = () => `<span class="snp-ang"><button data-snang class="ic${SNP.ang ? ' on' : ''}" title="kresliť podľa uhla – zapnúť / vypnúť (aj násobky uhla)">${ANG_IC}</button><input data-snangv value="${angV()}" inputmode="decimal" maxlength="5" title="uhol v stupňoch – klikni a píš, Enter"><b>°</b></span>`;
export function angWire(root, onChange) { root.querySelectorAll('[data-snang]').forEach(b => b.onclick = ev => { ev.stopPropagation(); SNP.ang = !SNP.ang; snpSave(); root.querySelectorAll('[data-snang]').forEach(x => x.classList.toggle('on', SNP.ang)); if (onChange) onChange(); });
  root.querySelectorAll('[data-snangv]').forEach(i => { i.onpointerdown = ev => ev.stopPropagation(); const ok = () => { const v = parseFloat(String(i.value).replace(',', '.')); if (v > 0 && v <= 90) { SNP.angV = Math.round(v * 100) / 100; SNP.ang = true; snpSave(); } i.value = angV(); root.querySelectorAll('[data-snang]').forEach(x => x.classList.toggle('on', SNP.ang)); if (onChange) onChange(); };
    i.onkeydown = ev => { ev.stopPropagation(); if (ev.key === 'Enter') { ok(); i.blur(); } if (ev.key === 'Escape') { i.value = angV(); i.blur(); } }; i.onchange = ok; i.onfocus = () => i.select(); }); }
/* F3 = prichytenie, F8 = vynútiť smery – platí všade (2D, výkres nad 3D, 3D), mimo písania do políčok */
if (typeof document !== 'undefined' && !window.__snpKeys) { window.__snpKeys = 1; document.addEventListener('keydown', ev => { if (ev.key !== 'F3' && ev.key !== 'F8') return; if (/INPUT|TEXTAREA|SELECT/.test((ev.target || {}).tagName || '')) return; ev.preventDefault(); const k = ev.key === 'F3' ? 'on' : 'ort'; SNP[k] = !SNP[k]; snpSave(); const m = document.querySelector('.snp-pop'); if (m) { const n = document.createElement('div'); n.innerHTML = snpPopHtml(m.dataset.snp); m.innerHTML = n.firstChild.innerHTML; } }); }
