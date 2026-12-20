import {NI} from '../../spolocne/ikony.js';
/* 19. 12. používateľ: „úplne vľavo lišta s výberom a na pravej strane k tejto lište budú pre daný výber možnosti“ –
   výber vľavo v spodnom doku (variant 7), len ikony: Hladiny (výšky podlaží), Prvky strechy, Spoje (tenká lišta symbolov). Funguje v 2D aj 3D. */
const IC = {h: NI.hlad, p: NI.prvk, s: NI.spoj};      /* nové jednotné ikony */
const NM = {h: 'Hladiny a prvky strechy', p: 'Prvky strechy', s: 'Spoje'};      /* 20. 12. používateľ: „domček daj preč, hladiny zlúč s prvkami“ */
const btn = k => `<button data-rl="${k}" title="${NM[k]}" aria-label="${NM[k]}"><svg viewBox="0 0 20 20" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${IC[k]}</svg></button>`;

export function mountRail(main, host) {
  if (!main || main.querySelector('.vz-rail')) return;
  const el = document.createElement('div'); el.className = 'vz-rail';
  el.innerHTML = btn('h') + '<i></i>' + btn('s');      /* 19. 12. variant 7: vodorovne vľavo v spodnom doku */
  main.appendChild(el);
  ['pointerdown', 'wheel'].forEach(t => el.addEventListener(t, ev => ev.stopPropagation(), {passive: true}));
  const is2d = () => { const t = host.querySelector('[data-top]'); return !!(t && t.classList.contains('on')); };
  const P = () => (window.__p2 ? window.__p2() : null);
  const to2d = f => { if (is2d()) return f(); const t = host.querySelector('[data-top]'); if (t) t.click(); let n = 0; const w = () => { const q = P(); if (is2d() && q && q._ui) f(); else if (n++ < 40) setTimeout(w, 100); }; setTimeout(w, 100); };
  const sync = () => { const q = P(), d2 = is2d(); el.querySelectorAll('[data-rl]').forEach(b => { const k = b.dataset.rl; b.classList.toggle('on', k === 'h' ? !!(document.querySelector('.dw-lt') || (q && d2 && q.prv) || (!d2 && document.querySelector('.an-sr.o [data-ansxo="g"]'))) : !d2 && k === 's' ? main.classList.contains('sp3') : !!(q && d2 && ((k === 's' && !q.pclosed) || (k === 'p' && q.prv)))); }); };
  el.querySelectorAll('[data-rl]').forEach(b => b.onclick = () => { const k = b.dataset.rl;
    if (k === 'h') { const q = P(), d2 = is2d(), lt = document.querySelector('.dw-lt [data-rx]'), gO = document.querySelector('.an-sr.o [data-ansxo="g"]'), open = !!(lt || (q && d2 && q.prv) || (!d2 && gO));      /* hladiny (výšky podlaží) a prvky strechy spolu; druhý klik zavrie oboje */
      if (open) { if (lt) lt.click(); if (q && q._ui && d2 && q.prv) q._ui.prv(false); if (!d2 && gO) gO.click(); sync(); return; }
      if (d2 && q && q._ui) { if (!q.pclosed) q._ui.lib(false); q._ui.prv(true); } else if (!d2) { main.classList.remove('sp3'); const g = document.querySelector('[data-ansxo="g"]'); if (g) g.click(); }
      const t = document.querySelector('[data-lvt]'); if (t) t.click(); sync(); return; }
    if (k === 'p' && !is2d()) { const g = document.querySelector('[data-ansxo="g"]'); if (g) { g.click(); return; } }      /* v 3D skupiny prvkov pri lište zobrazenia */
    { const o = document.querySelector('.dw-lt [data-rx]'); if (o) o.click(); }      /* jedno otvorené naraz */
    if (k === 's' && !is2d()) { const on = !main.classList.contains('sp3'); main.classList.toggle('sp3', on); const lib = main.querySelector('.vzk-sppal .sp-lib'); if (on && lib && lib.classList.contains('closed')) { const x = main.querySelector('.vzk-sppal [data-libx]'); if (x) x.click(); } sync(); return; }      /* 19. 12. používateľ: v 3D otvorí lištu spojov v 3D, neprepína do 2D */
    to2d(() => { const q = P(); if (!q || !q._ui) return; if (k === 's') { const v = !!q.pclosed; if (v) q._ui.prv(false); q._ui.lib(v); } else { const v = !q.prv; if (v && !q.pclosed) q._ui.lib(false); q._ui.prv(v); } sync();      /* jedno otvorené naraz */ }); });
  /* 19. 12. používateľ: nástroje 3D a 2D spolu v strede doku (medzi výberom vľavo a zobrazením vpravo) */
  const SETC = new WeakMap(), setI = (e, k, v) => { let m = SETC.get(e); if (!m) SETC.set(e, m = {}); if (m[k] === v) return; m[k] = v; e.style.setProperty(k, v, 'important'); };      /* 20. 12. („seká“): štýl sa mení len pri zmene */
  const dock = () => { { const lt = document.querySelector('.dw-lt'), pv = main.querySelector('.p2-prv'); if (pv && !pv.hidden && pv.offsetParent) { const top = lt && lt.offsetParent ? Math.round(lt.getBoundingClientRect().bottom - pv.offsetParent.getBoundingClientRect().top + 10) : 12; setI(pv, 'top', top + 'px'); setI(pv, 'max-height', 'calc(100% - ' + (top + 90) + 'px)'); } }      /* 20. 12.: prvky strechy pod tabuľkou podlaží (otvárajú sa spolu) */ const bar = main.querySelector('.dw-bar'), r1 = bar && bar.querySelector('.dw-r1'); if (!r1 || !bar.offsetWidth) return;      /* stredný ostrov medzi ľavým a pravým, 2D nástroje v ňom za 3D */
    const M = main.getBoundingClientRect(), pb = main.querySelector('.p2-bot'), on2 = !!(pb && pb.offsetWidth && main.querySelector('.p2')), bw = on2 ? pb.offsetWidth : 0;
    setI(bar, 'padding-right', on2 ? (bw + 18) + 'px' : '9px');
    const rgt = on2 ? main.querySelector('.p2-visw') : main.querySelector('.an-side.n'), Lx = el.getBoundingClientRect().right - M.left + 10, Rx = (rgt && rgt.offsetWidth ? rgt.getBoundingClientRect().left : M.right - 12) - M.left - 10;
    const w = bar.offsetWidth, x = Math.max(Lx, Math.min((Lx + Rx) / 2 - w / 2, Rx - w)), BP = bar.offsetParent ? bar.offsetParent.getBoundingClientRect() : M;
    setI(bar, 'left', Math.round(x + M.left - BP.left) + 'px');
    if (on2) { const P0 = pb.offsetParent ? pb.offsetParent.getBoundingClientRect() : M, R1 = r1.getBoundingClientRect(), B = bar.getBoundingClientRect();
      setI(pb, 'left', Math.round(B.right - 9 - bw - P0.left) + 'px'); setI(pb, 'top', Math.round(R1.top + (R1.height - pb.offsetHeight) / 2 - P0.top) + 'px'); }
    /* 19. 12. používateľ: „spoje sú vidno cez ten pás“ – výkres 2D (nad 3D) sa pod lištou a jej voľbami vystrihne */
    const sv = main.querySelector('.vz-ovl .p2-svg'); if (sv) { if (!on2) { sv.style.clipPath = ''; return; } const S = sv.getBoundingClientRect(), Rs = [bar, bar.querySelector('.dw-r2')].filter(e => e && e.offsetWidth).map(e => e.getBoundingClientRect());
      const d = 'M0 0H' + Math.round(S.width) + 'V' + Math.round(S.height) + 'H0Z' + Rs.map(r => 'M' + Math.round(r.left - S.left) + ' ' + Math.round(r.top - S.top) + 'h' + Math.round(r.width) + 'v' + Math.round(r.height) + 'h' + -Math.round(r.width) + 'Z').join('');
      const cp = "path(evenodd, '" + d + "')"; if (sv.style.clipPath !== cp) sv.style.clipPath = cp; } };
  /* 19. 12. používateľ: jedna šípka Výber – v 2D zapne aj výber symbolov a čiar */
  main.addEventListener('click', ev => { if (ev.target.closest && ev.target.closest('.dw-bar [data-t="vyber"]')) { const s2 = main.querySelector('.p2-bot [data-tool="sel"]'); if (s2) s2.click(); } }, true);
  /* 19. 12. používateľ: panely rovnaké v 2D aj 3D – Materiál a Bloky vpravo hore aj v 3D (počty zo symbolov pôdorysu) */
  let sumK = null; const sum3 = () => { let w = main.querySelector('.vz-sum3'); const q = P(); if (is2d() || !q || !q.syms) { if (w) w.hidden = true; sumK = null; return; }
    const C = {}; q.syms.forEach(x => { C[x.n] = (C[x.n] || 0) + 1; }); const k = JSON.stringify(C); if (w && !w.hidden && k === sumK) return; sumK = k;
    if (!w) { w = document.createElement('div'); w.className = 'p2-sumw vz-sum3'; main.appendChild(w); ['pointerdown', 'wheel'].forEach(t => w.addEventListener(t, ev => ev.stopPropagation(), {passive: true})); }
    import('../spoje/spojepanel.js').then(m => { w.innerHTML = m.spojeSumHtml(C); w.hidden = false; }); };
  sync(); dock(); const iv = setInterval(() => { if (el.isConnected) { sync(); dock(); sum3(); } else clearInterval(iv); }, 300); addEventListener('resize', dock);
}
