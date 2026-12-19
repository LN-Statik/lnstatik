/* 19. 12. používateľ: „úplne vľavo lišta s výberom a na pravej strane k tejto lište budú pre daný výber možnosti“ –
   výber vľavo v spodnom doku (variant 7), len ikony: Hladiny (výšky podlaží), Prvky strechy, Spoje (tenká lišta symbolov). Funguje v 2D aj 3D. */
const IC = {
  h: '<path d="M3 6h14M3 10h14M3 14h14"/><circle cx="7" cy="6" r="1.6" fill="currentColor"/><circle cx="13" cy="10" r="1.6" fill="currentColor"/><circle cx="9" cy="14" r="1.6" fill="currentColor"/>',
  p: '<path d="M2 15 10 5l8 10zM6 15l4-5 4 5M10 5v10"/>',
  s: '<circle cx="10" cy="10" r="6.5"/><path d="M3.5 10h13M10 3.5v13"/>'};
const NM = {h: 'Hladiny – výšky podlaží', p: 'Prvky strechy', s: 'Spoje'};
const btn = k => `<button data-rl="${k}" title="${NM[k]}" aria-label="${NM[k]}"><svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">${IC[k]}</svg></button>`;

export function mountRail(main, host) {
  if (!main || main.querySelector('.vz-rail')) return;
  const el = document.createElement('div'); el.className = 'vz-rail';
  el.innerHTML = btn('h') + btn('p') + '<i></i>' + btn('s');      /* 19. 12. variant 7: vodorovne vľavo v spodnom doku */
  main.appendChild(el);
  ['pointerdown', 'wheel'].forEach(t => el.addEventListener(t, ev => ev.stopPropagation(), {passive: true}));
  const is2d = () => { const t = host.querySelector('[data-top]'); return !!(t && t.classList.contains('on')); };
  const P = () => (window.__p2 ? window.__p2() : null);
  const to2d = f => { if (is2d()) return f(); const t = host.querySelector('[data-top]'); if (t) t.click(); let n = 0; const w = () => { const q = P(); if (is2d() && q && q._ui) f(); else if (n++ < 40) setTimeout(w, 100); }; setTimeout(w, 100); };
  const sync = () => { const q = P(), d2 = is2d(); el.querySelectorAll('[data-rl]').forEach(b => { const k = b.dataset.rl; b.classList.toggle('on', k === 'h' ? !!document.querySelector('.dw-lt') : !!(q && d2 && ((k === 's' && !q.pclosed) || (k === 'p' && q.prv)))); }); };
  el.querySelectorAll('[data-rl]').forEach(b => b.onclick = () => { const k = b.dataset.rl;
    if (k === 'h') { const o = document.querySelector('.dw-lt [data-rx]'); if (o) { o.click(); sync(); return; } const q = P(); if (q && q._ui && is2d()) { if (q.prv) q._ui.prv(false); if (!q.pclosed) q._ui.lib(false); } const t = document.querySelector('[data-lvt]'); if (t) t.click(); sync(); return; }      /* tabuľka podlaží (kreslenie); druhý klik zavrie */
    if (k === 'p' && !is2d()) { const g = document.querySelector('[data-ansxo="g"]'); if (g) { g.click(); return; } }      /* v 3D skupiny prvkov pri lište zobrazenia */
    { const o = document.querySelector('.dw-lt [data-rx]'); if (o) o.click(); }      /* jedno otvorené naraz */
    to2d(() => { const q = P(); if (!q || !q._ui) return; if (k === 's') { const v = !!q.pclosed; if (v) q._ui.prv(false); q._ui.lib(v); } else { const v = !q.prv; if (v && !q.pclosed) q._ui.lib(false); q._ui.prv(v); } sync();      /* jedno otvorené naraz */ }); });
  sync(); const iv = setInterval(() => { if (el.isConnected) sync(); else clearInterval(iv); }, 500);
}
