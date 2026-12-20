// Diagnostika funkcií (20. 12.): prejde 2D/3D, panely, kreslenie, výber, späť, hladiny, skupiny, prichytenie, horné menu; vypíše OK / ZLE / chyby konzoly.
// Spustenie: CELOK=<celok.json> ZK=<zákazka> node vz.mjs "$PW" ./diagnostika.mjs  (alebo bez CELOK na zákazke zo servera)
import obnov from './obnov.mjs';
export default async function () {
  const ER = [], OK = [], BAD = []; p.on('pageerror', e => ER.push('JS ' + String(e.message).slice(0, 160))); p.on('console', m => { if (m.type() === 'error' && !/401|favicon|Failed to load resource|net::/.test(m.text())) ER.push('C ' + m.text().slice(0, 160)); });
  const chk = (n, c, info = '') => (c ? OK : BAD).push(n + (info ? ' (' + info + ')' : ''));
  if (process.env.CELOK) await obnov(); else { if (await p.$('input[name=p]')) { await p.evaluate(() => { document.querySelector('input[name=u]').value = ''; document.querySelector('input[name=p]').value = ''; }); await p.type('input[name=u]', 'ln'); await p.type('input[name=p]', process.env.PW); await p.click('.lgok'); await W(9000); } for (let i = 0; i < 90; i++) { if (await p.evaluate(() => !!(window.__vz && window.__vz.R && !window.__vz.busy))) break; await W(1000); } }
  await W(3000);
  const ev = (f, ...a) => p.evaluate(f, ...a);
  const to2 = async () => { if (!(await ev(() => !!document.querySelector('[data-top].on')))) { await ev(() => document.querySelector('[data-top]').click()); await W(4500); } };
  const to3 = async () => { if (await ev(() => !!document.querySelector('[data-top].on'))) { await p.mouse.click(240, 21); await W(7000); } };
  const tab = async k => { await p.evaluate(k => { if (!document.querySelector('.ws-main').classList.contains('vz-lp-' + k)) document.querySelector('.vz-lpt [data-lpt="' + k + '"]').click(); }, k); await W(1500); };
  const sub = async k => { await ev(k => { const b = document.querySelector('.vz-lpt [data-lps="' + k + '"]'); if (b) b.click(); }, k); await W(700); };
  const n0 = await ev(() => window.__vzk.drw.list().length);
  // 1 prepínanie 2D/3D
  await to2(); chk('2D otvorené', await ev(() => !!document.querySelector('.p2-bot') && !!document.querySelector('.dw-bar')));
  await to3(); chk('3D otvorené', await ev(() => !!document.querySelector('canvas')));
  // 1b spodná lišta v 3D celá (20. 12.: „v 3D chýba paleta“) a v 2D popisy hneď po prepnutí (20. 12.: „popisy s oneskorením“)
  chk('3D spodná lišta celá', await ev(() => { const v = s => [...document.querySelectorAll(s)].some(x => x.offsetWidth && x.querySelectorAll('button').length > 2); return v('.dw-bar') && v('.vz-bar') && v('.vz-visb'); }));
  { await ev(() => { window.__t2 = null; const t0 = performance.now(); const f = () => { if (document.querySelectorAll('.vz-ovl:not(.hid) svg text').length) { window.__t2 = performance.now() - t0; return; } if (performance.now() - t0 < 5000) requestAnimationFrame(f); }; document.querySelector('[data-top]').click(); requestAnimationFrame(f); }); await W(4500); const t2 = await ev(() => window.__t2); chk('2D popisy do 0,3 s po prepnutí', t2 != null && t2 < 300, t2 == null ? 'žiadne' : Math.round(t2) + ' ms');
    chk('strešná rovina jedna vrstva', await ev(() => { let n = 0; window.__vzk.scene.traverse(o => { if (!o.isMesh || !o.visible || !o.material || !o.material.transparent) return; const c = o.material.color && o.material.color.getHex(); if (c !== 0x8fb3d9) return; let q = o.parent; while (q) { if (!q.visible) return; q = q.parent; } n++; }); window.__rfn = n; return n <= 1; }), await ev(() => window.__rfn + ' vrstiev'));
    chk('lišta je jedna (bez kópie)', await ev(() => document.querySelectorAll('.ws-main .p2-bot').length === 1 && document.querySelectorAll('.ws-main .p2-visw').length === 1), await ev(() => document.querySelectorAll('.ws-main .p2-bot').length + '/' + document.querySelectorAll('.ws-main .p2-visw').length));
    await to3(); chk('3D spodná lišta po návrate', await ev(() => [...document.querySelectorAll('.vz-bar')].some(x => x.offsetWidth && x.querySelectorAll('button').length > 2))); }
  // 2 panel podlažia/prvky/hladiny
  await tab('h'); await sub('pod'); chk('panel podlažia', await ev(() => !!document.querySelector('.dw-lt')), ''); await sub('prv'); chk('panel prvky 3D', await ev(() => [...document.querySelectorAll('.lpx-pw')].some(x => x.offsetWidth)));
  await sub('hl'); chk('hladiny 3D', await ev(() => [...document.querySelectorAll('.lpx-hls')].some(x => x.offsetWidth && /Moje čiary/.test(x.innerText))));
  await tab('s'); chk('panel spoje 3D', await ev(() => document.querySelector('.ws-main').classList.contains('sp3')));
  await to2(); chk('panel spoje 2D', await ev(() => !window.__p2().pclosed));
  await tab('h'); await sub('prv'); chk('panel prvky 2D', await ev(() => [...document.querySelectorAll('.p2-prv .lpx-pw')].some(x => x.offsetWidth)));
  // 3 kreslenie steny v 3D + späť
  await to3(); await ev(() => window.__vzk.drw.setTool('stena')); await W(300); await p.mouse.click(1100, 760); await W(300); await p.mouse.click(1300, 760); await W(300); await p.keyboard.press('Escape'); await W(200); await p.keyboard.press('Escape'); await W(400);
  const n1 = await ev(() => window.__vzk.drw.list().length); chk('kreslenie steny', n1 === n0 + 1, n0 + '→' + n1);
  await p.keyboard.down('Control'); await p.keyboard.press('z'); await p.keyboard.up('Control'); await W(800); const n2 = await ev(() => window.__vzk.drw.list().length); chk('späť (Ctrl+Z)', n2 === n0, n2);
  // 4 výber kliknutím + Delete + Ctrl+Z
  await ev(() => { const d = window.__vzk.drw; const w = d.list().find(x => x.wall); d._sel(w.id); }); await W(600); chk('výber steny + pravý panel', await ev(() => window.__vzk.drw.sel().size === 1 && document.querySelector('.ws-main').classList.contains('vz-rp-t')));
  await p.mouse.move(900, 400); await p.keyboard.press('Delete'); await W(800); const n3 = await ev(() => window.__vzk.drw.list().length); chk('zmazať (Delete)', n3 === n0 - 1, n3);
  await p.keyboard.down('Control'); await p.keyboard.press('z'); await p.keyboard.up('Control'); await W(800); chk('späť po zmazaní', (await ev(() => window.__vzk.drw.list().length)) === n0);
  await p.keyboard.press('Escape'); await W(400);
  // 5 výber oknom v 2D
  await to2(); await p.mouse.click(400, 120); await W(300); await p.mouse.move(800, 400, {steps: 4}); const t0 = Date.now(); await p.mouse.click(1560, 940); const dt = Date.now() - t0; await W(800);
  const ns = await ev(() => window.__vzk.drw.sel().size); chk('výber oknom', ns > 0, ns + ' prvkov'); await p.keyboard.press('Escape'); await W(500);
  await sub('hl');
  // 6 hladiny – stav nový/zmazať
  const clk = async sel => { const r = await ev(sel => { const x = [...document.querySelectorAll(sel)].find(y => y.offsetWidth); if (!x) return null; const b = x.getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; }, sel); if (r) await p.mouse.click(...r); return !!r; };
  const nSt = async () => { await clk('.p2-prv [data-hso]'); await W(300); const n = await ev(() => document.querySelectorAll('.lpx-stm .lpx-stq').length); await clk('.p2-prv [data-hso]'); await W(300); return n; };
  const L0 = await nSt();
  await clk('.p2-prv [data-hso]'); await W(300); await clk('.lpx-stm [data-hsa="new"]'); await W(300); await p.keyboard.press('Enter'); await W(300);
  const L1 = await nSt(); chk('nový stav hladín', L1 === L0 + 1, L0 + '→' + L1);
  await clk('.p2-prv [data-hso]'); await W(300); await clk('.lpx-stm [data-hsa="del"]'); await W(300);
  chk('zmazať stav hladín', (await nSt()) === L0);
  await sub('prv');
  // 7 skupina oko/len/zámok
  const g = await ev(() => { const b = [...document.querySelectorAll('.p2-prv [data-pxe]')].find(x => x.offsetWidth); return b && b.dataset.pxe; });
  await ev(g => [...document.querySelectorAll('.p2-prv [data-pxe="' + g + '"]')].find(x => x.offsetWidth).click(), g); await W(600); chk('skryť skupinu ' + g, await ev(g => JSON.parse(localStorage.getItem('lnsm_grp_hid') || '[]').includes(g), g));
  await ev(g => [...document.querySelectorAll('.p2-prv [data-pxe="' + g + '"]')].find(x => x.offsetWidth).click(), g); await W(600); chk('zobraziť skupinu', !(await ev(g => JSON.parse(localStorage.getItem('lnsm_grp_hid') || '[]').includes(g), g)));
  // 8 prichytenie F3, uhol, mriežka 2D
  const s0 = await ev(() => window.__p2().snapOn); await p.mouse.move(900, 500); await p.keyboard.press('F3'); await W(300); chk('F3', (await ev(() => window.__p2().snapOn)) === !s0); await p.keyboard.press('F3'); await W(200);
  await ev(() => [...document.querySelectorAll('.p2-visw [data-vact="grid"]')].find(x => x.offsetWidth).click()); await W(400); chk('mriežka 2D', await ev(() => !!document.querySelector('.p2-grid'))); await ev(() => [...document.querySelectorAll('.p2-visw [data-vact="grid"]')].find(x => x.offsetWidth).click()); await W(300);
  // 9 horné menu
  for (const nm of ['Projekt', 'Prvky', 'Prierezy', 'Zaťažovacie stavy', 'Kombinácie', 'Spoje', 'Sklad', 'Protokoly']) {
    const ok = await p.evaluate(nm => { const b = [...document.querySelectorAll('button, a, span')].find(x => x.offsetWidth && x.textContent.trim() === nm && x.getBoundingClientRect().top < 40); if (!b) return false; b.click(); return true; }, nm); await W(1800);
    const vis = await ev(() => [...document.querySelectorAll('.sj-w, .ap-sheet, .vz-ovw, .tl-w, .ap-w, [class*="-ov"]')].filter(x => x.offsetWidth > 200).length);
    chk('menu ' + nm, ok && vis > 0, 'okien ' + vis);
    await p.keyboard.press('Escape'); await W(800); await ev(() => { const x = [...document.querySelectorAll('.sj-x, [data-jx], .ap-x')].find(y => y.offsetWidth); if (x) x.click(); }); await W(600);
  }
  console.log('OK ' + OK.length + ':\n  ' + OK.join('\n  '));
  console.log('ZLE ' + BAD.length + ':\n  ' + BAD.join('\n  '));
  console.log('ERR ' + (ER.length ? '\n  ' + [...new Set(ER)].join('\n  ') : 'žiadne'));
  console.log('druhý klik výberu oknom (vrátane prekreslenia):', dt, 'ms');
}
