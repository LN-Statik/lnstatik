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
  const dock = () => { { const b0 = main.querySelector('.dw-bar'), r2 = b0 && b0.querySelector('.dw-r2:not(.dw-h)'); if (r2 && r2.offsetWidth) { r2.style.removeProperty('margin-left'); const R = r2.getBoundingClientRect(), M0 = main.getBoundingClientRect(); const dx = R.left < M0.left + 10 ? M0.left + 10 - R.left : R.right > M0.right - 10 ? M0.right - 10 - R.right : 0; if (dx) r2.style.setProperty('margin-left', dx + 'px'); } }      /* 20. 12.: ostrov volieb nevyjde za okraj obrazovky */ { const lt = document.querySelector('.dw-lt'), pv = main.querySelector('.p2-prv'); if (pv && !pv.hidden && pv.offsetParent && !main.classList.contains('vz-lpon')) { const top = lt && lt.offsetParent ? Math.round(lt.getBoundingClientRect().bottom - pv.offsetParent.getBoundingClientRect().top + 10) : 12; setI(pv, 'top', top + 'px'); setI(pv, 'max-height', 'calc(100% - ' + (top + 90) + 'px)'); } }      /* 20. 12.: prvky strechy pod tabuľkou podlaží (otvárajú sa spolu) */ const bar = main.querySelector('.dw-bar'), r1 = bar && bar.querySelector('.dw-r1'); if (!r1 || !bar.offsetWidth) return;      /* stredný ostrov medzi ľavým a pravým, 2D nástroje v ňom za 3D */
    const M = main.getBoundingClientRect(), pb = main.querySelector('.p2-bot'), on2 = !!(pb && pb.offsetWidth && main.querySelector('.p2')), bw = on2 ? pb.offsetWidth : 0;
    setI(bar, 'padding-right', '9px');      /* 20. 12. používateľ: vľavo modelovacie prvky, v strede pomocné (2D nástroje), vpravo zobrazenie – tri samostatné ostrovy */
    const rgt = on2 ? main.querySelector('.p2-visw:not(.vz-vis3)') : (main.querySelector('.vz-vis3:not([hidden])') || main.querySelector('.an-side.n')), Lx = (lp.offsetWidth ? lp.getBoundingClientRect().right : el.getBoundingClientRect().right) - M.left + 10, Rx = M.width - 12;      /* 20. 12. používateľ: „celé na stred, nie rozhádzané“ – tri ostrovy ako jedna skupina v strede medzi panelom a pravým okrajom */
    const gw = bar.offsetWidth + (on2 ? 10 + bw : 0) + (rgt && rgt.offsetWidth ? 10 + rgt.offsetWidth : 0), gx = Math.max(Lx, Lx + ((Rx - Lx) - gw) / 2);
    const w = bar.offsetWidth, x = gx, BP = bar.offsetParent ? bar.offsetParent.getBoundingClientRect() : M;
    setI(bar, 'left', Math.round(x + M.left - BP.left) + 'px');
    if (on2) { const P0 = pb.offsetParent ? pb.offsetParent.getBoundingClientRect() : M, R1 = r1.getBoundingClientRect(), B = bar.getBoundingClientRect();
      setI(pb, 'left', Math.round(B.right + 10 - P0.left) + 'px'); setI(pb, 'top', Math.round(B.top + (B.height - pb.offsetHeight) / 2 - P0.top) + 'px'); }
    if (rgt && rgt.offsetWidth) { const RP = rgt.offsetParent ? rgt.offsetParent.getBoundingClientRect() : M, xr = M.left + gx + bar.offsetWidth + (on2 ? 10 + bw : 0) + 10; setI(rgt, 'left', Math.round(xr - RP.left) + 'px'); setI(rgt, 'right', 'auto'); }
    /* 19. 12. používateľ: „spoje sú vidno cez ten pás“ – výkres 2D (nad 3D) sa pod lištou a jej voľbami vystrihne */
    const sv = main.querySelector('.vz-ovl .p2-svg'); if (sv) { if (!on2) { sv.style.clipPath = ''; return; } const S = sv.getBoundingClientRect(), Rs = [bar, bar.querySelector('.dw-r2'), lp, pb, lpt].filter(e => e && e.offsetWidth).map(e => e.getBoundingClientRect());
      const d = 'M0 0H' + Math.round(S.width) + 'V' + Math.round(S.height) + 'H0Z' + Rs.map(r => 'M' + Math.round(r.left - S.left) + ' ' + Math.round(r.top - S.top) + 'h' + Math.round(r.width) + 'v' + Math.round(r.height) + 'h' + -Math.round(r.width) + 'Z').join('');
      const cp = "path(evenodd, '" + d + "')"; if (sv.style.clipPath !== cp) sv.style.clipPath = cp; } };
  /* 19. 12. používateľ: jedna šípka Výber – v 2D zapne aj výber symbolov a čiar */
  main.addEventListener('click', ev => { if (ev.target.closest && ev.target.closest('.dw-bar [data-t="vyber"]')) { const s2 = main.querySelector('.p2-bot [data-tool="sel"]'); if (s2) s2.click(); } }, true);
  /* 19. 12. používateľ: panely rovnaké v 2D aj 3D – Materiál a Bloky vpravo hore aj v 3D (počty zo symbolov pôdorysu) */
  let sumK = null; const sum3 = () => { let w = main.querySelector('.vz-sum3'); const q = P(); if (is2d() || !q || !q.syms) { if (w) w.hidden = true; sumK = null; return; }
    const C = {}; q.syms.forEach(x => { C[x.n] = (C[x.n] || 0) + 1; }); const k = JSON.stringify(C); if (w && !w.hidden && k === sumK) return; sumK = k;
    if (!w) { w = document.createElement('div'); w.className = 'p2-sumw vz-sum3'; main.appendChild(w); ['pointerdown', 'wheel'].forEach(t => w.addEventListener(t, ev => ev.stopPropagation(), {passive: true})); }
    import('../spoje/spojepanel.js').then(m => { w.innerHTML = m.spojeSumHtml(C); w.hidden = false; }); };
  /* 20. 12. používateľ: „tento panel v 3D vymaž, má tam byť toto nové“ – v 3D ten istý pravý panel ako v 2D (karty vrstiev + celý pohľad); starý panel ostáva skrytý, jeho voľby sa ovládajú odtiaľto, menej časté pod „ďalšie“ */
  const V3T = [['HW', 'Steny a stĺpy', NI.lsten], ['HP', 'Pomúrnica', NI.lpom], ['SJ', 'Spoje', NI.lsym], ['NG', 'Mriežka', NI.a3ng], ['VW', 'Zobrazenie – rezivo / čiary', NI.a3rez]];
  const vI = ic => `<svg viewBox="0 0 20 20" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${ic}</svg>`;
  let v3K = null; const vis3 = () => { let w = main.querySelector('.vz-vis3'); const side = main.querySelector('.an-side.n'); main.classList.toggle('vz-v3on', !is2d() && !!side); main.classList.remove('vz-v3more');      /* 20. 12. používateľ: starý panel „vôbec nechcem“ – ani pod „ďalšie“ */ if (is2d() || !side) { if (w) w.hidden = true; v3K = null; return; }
    if (!w) { w = document.createElement('div'); w.className = 'p2-visw vz-vis3'; main.appendChild(w); ['pointerdown', 'wheel'].forEach(t => w.addEventListener(t, ev => ev.stopPropagation(), {passive: true})); w.addEventListener('click', ev => { const b = ev.target.closest('button'); if (!b) return; const k = b.dataset.v3;
      if (k === 'more') { main.classList.toggle('vz-v3more'); v3K = null; vis3(); return; } if (k === 'g') { const g = main.querySelector('.an-side.n [data-ansxo="g"]'); if (g) g.click(); v3K = null; return; } const t = main.querySelector('.an-side.n [data-ans="' + k + '"]'); if (t) t.click(); v3K = null; setTimeout(vis3, 60); }); }
    w.hidden = false; const st = k => { const b = side.querySelector('[data-ans="' + k + '"]'); return b ? b.classList.contains('on') : null; }, gO = !!side.querySelector('.an-sr.o [data-ansxo="g"]'), more = main.classList.contains('vz-v3more');
    const key = V3T.map(([k]) => st(k)).join() + gO + more; if (key === v3K) return; v3K = key;
    w.innerHTML = `<div class="p2-vis"><div class="vis-c">${V3T.filter(([k]) => st(k) !== null).map(([k, t, ic]) => `<button data-v3="${k}" class="${st(k) ? 'on' : ''}" title="${t} – zobraziť / skryť">${vI(ic)}</button>`).join('')}<button data-v3="g" class="${gO ? 'on' : ''}" title="Skupiny prvkov">${vI(NI.a3skup)}</button></div><div class="vis-b"><button data-v3="home" title="celý pohľad">${vI(NI.fit)}</button></div></div>`; };
  /* 20. 12. používateľ: ľavý panel v štýle Materiál/Bloky, hore karty (ako kniha spojov): Podlažia + prvky strechy · Spoje · karta práve používaného nástroja / výberu
     – nastavenia nástroja a údaje o vybratom prvku sú tu v tabuľke, nie nad strednou lištou */
  const TNM = {stena: ['stena', 'Stena'], stlp: ['stlp', 'Stĺp'], prut: ['prut', 'Prút'], vaznik: ['vaz', 'Väzník'], strecha: ['str', 'Strecha'], kopia: ['kop', 'Kópia'], presun: ['pres', 'Posun'], zrkadlo: ['zrk', 'Zrkadlo'], predlz: ['predl', 'Predĺžiť'], koniec: ['vyber', 'Úprava konca'], meraj: ['meraj', 'Meranie'], zaklad: ['zakl', 'Základy']};
  const lp = document.createElement('div'); lp.className = 'vz-lp'; main.appendChild(lp); const lpt = document.createElement('div'); lpt.className = 'vz-lpt'; main.appendChild(lpt); ['pointerdown', 'wheel'].forEach(t => lpt.addEventListener(t, ev => ev.stopPropagation(), {passive: true}));      /* rám panela je pod 2D vrstvou (obsah kariet nad ním), karty navrchu */ ['pointerdown', 'wheel'].forEach(t => lp.addEventListener(t, ev => ev.stopPropagation(), {passive: true}));
  let TAB = (() => { try { return localStorage.getItem('lnsm_lp_tab') || 'h'; } catch (e) { return 'h'; } })(), MAN = TAB === 't' ? 'h' : TAB, lpK = null, dynK = '';
  const DT = () => (window.__vzk && window.__vzk.drw) || null;
  const dyn = () => { const d = DT(), t = d && d.curTool ? d.curTool() : 'vyber', n = d && d.selSize ? d.selSize() : 0; if (t !== 'vyber') return TNM[t] ? {k: t, ic: TNM[t][0], nm: TNM[t][1]} : null; return n ? {k: 'sel', ic: 'vyber', nm: n === 1 ? 'Vybratý prvok' : 'Vybraté (' + n + ')'} : null; };
  const setTab = (k, man) => { if (man) MAN = k === 't' ? MAN : k; TAB = k; try { localStorage.setItem('lnsm_lp_tab', k === 't' ? MAN : k); } catch (e) { /* nič */ } lpK = null; apply(); };
  const apply = () => { const q = P(), d2 = is2d(), D = dyn(), dk = D ? D.k : '';
    if (dk !== dynK) { if (dk) TAB = 't'; else if (TAB === 't') TAB = MAN; dynK = dk; }      /* nový nástroj / výber → jeho karta; po skončení späť na poslednú zvolenú */
    if (TAB === 't' && !D) TAB = MAN;
    main.classList.toggle('vz-lp-h', TAB === 'h'); main.classList.toggle('vz-lp-s', TAB === 's'); main.classList.toggle('vz-lp-t', TAB === 't'); main.classList.add('vz-lpon');
    /* obsah kariet: podlažia + prvky strechy otvorené len na karte h, spoje len na karte s (len pri zmene karty alebo 2D/3D – zavretie krížikom sa rešpektuje) */
    const ck = TAB + (d2 ? 2 : 3); if (ck !== lp._ck) { lp._ck = ck; const lt = document.querySelector('.dw-lt [data-rx]');
    if (TAB === 'h') { if (!document.querySelector('.dw-lt')) { const t = document.querySelector('[data-lvt]'); if (t) t.click(); } if (d2 && q && q._ui && !q.prv) q._ui.prv(true); if (!d2) { const gO = document.querySelector('.an-sr.o [data-ansxo="g"]'); if (!gO) { const g = document.querySelector('.an-side.n [data-ansxo="g"]'); if (g) g.click(); } } }
    else { if (lt) lt.click(); if (d2 && q && q._ui && q.prv) q._ui.prv(false); if (!d2) { const gO = document.querySelector('.an-sr.o [data-ansxo="g"]'); if (gO) gO.click(); } }
    if (TAB === 's') { if (d2) { if (q && q._ui && q.pclosed) q._ui.lib(true); } else { main.classList.add('sp3'); const lib = main.querySelector('.vzk-sppal .sp-lib'); if (lib && lib.classList.contains('closed')) { const x = main.querySelector('.vzk-sppal [data-libx]'); if (x) x.click(); } } }
    else { if (d2) { if (q && q._ui && !q.pclosed) q._ui.lib(false); } else main.classList.remove('sp3'); } }
    const key = TAB + '|' + (D ? D.k + D.nm : ''); if (key === lpK) return; lpK = key;
    const tb = (k, ic, nm, on) => `<button data-lpt="${k}" class="${on ? 'on' : ''}" title="${nm}"><svg viewBox="0 0 20 20" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${NI[ic] || ''}</svg><span>${nm}</span></button>`;
    lpt.innerHTML = `<div class="lp-tabs">${TAB === 't' && D ? tb('t', D.ic, D.nm + ' – klik = späť na ' + (MAN === 's' ? 'spoje' : 'podlažia'), true) : TAB === 's' ? tb('s', 'spoj', 'Spoje – klik = podlažia', true) : tb('h', 'hlad', 'Podlažia a prvky strechy – klik = spoje', true)}</div>`;      /* 20. 12. používateľ: hore len jedna ikona, klik prepína podlažia ↔ spoje; pri nástroji / výbere ikona nástroja a jeho nastavenia */ if (!lp.firstChild) lp.innerHTML = '<div class="lp-tabs0"></div><div class="lp-body"></div>';
    lpt.querySelectorAll('[data-lpt]').forEach(b => b.onclick = () => { const k = b.dataset.lpt; setTab(k === 't' ? MAN : k === 'h' ? 's' : 'h', true); }); };
  /* poloha obsahu karty (cudzie panely sa posunú do tela ľavého panela) */
  const lpPos = () => { const b = lp.querySelector('.lp-body'); if (!b) return; const r = b.getBoundingClientRect(); document.documentElement.style.setProperty('--lpx', Math.round(r.left + 10) + 'px'); document.documentElement.style.setProperty('--lpy', Math.round(r.top + 8) + 'px'); document.documentElement.style.setProperty('--lpw', Math.round(r.width - 20) + 'px'); { const lt = document.querySelector('.dw-lt'); document.documentElement.style.setProperty('--lth', (lt && lt.getBoundingClientRect().height ? Math.round(lt.getBoundingClientRect().height + 14) : 0) + 'px'); } document.documentElement.style.setProperty('--lpb', Math.round(innerHeight - r.bottom + 8) + 'px'); };
  sync(); dock(); const iv = setInterval(() => { if (el.isConnected) { apply(); lpPos(); sync(); vis3(); dock(); sum3(); } else { clearInterval(iv); lp.remove(); lpt.remove(); } }, 300); addEventListener('resize', dock);
}
