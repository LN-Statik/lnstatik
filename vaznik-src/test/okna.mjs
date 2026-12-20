// Okná a panely (20. 12., požiadavka používateľa „test okien – preblikávanie, plynulosť“): pri každej akcii sa po snímkach sleduje,
// ktoré panely sú vidieť a kde. Hlási: PREBLIKNUTIE (panel sa ukázal a do 600 ms zmizol, alebo zmizol a vrátil sa) a POSKOČENIE (panel zmenil polohu / veľkosť viac ako raz).
// Spustenie: CELOK=<celok.json> ZK=<zákazka> node vz.mjs "$PW" ./okna.mjs   (alebo bez CELOK na zákazke zo servera)
import obnov from './obnov.mjs';
export default async function () {
  if (process.env.CELOK) await obnov(); else { if (await p.$('input[name=p]')) { await p.evaluate(() => { document.querySelector('input[name=u]').value = ''; document.querySelector('input[name=p]').value = ''; }); await p.type('input[name=u]', 'ln'); await p.type('input[name=p]', process.env.PW); await p.click('.lgok'); await W(9000); } for (let i = 0; i < 90; i++) { if (await p.evaluate(() => !!(window.__vz && window.__vz.R && !window.__vz.busy))) break; await W(1000); } }
  await W(3000);
  const SEL = '.vz-lp, .vz-lpt, .dw-lt, .p2-prv, .an-sr.o .an-fly, .p2-side, .sp-lib, .p2-sumw, .vz-sumt, .dw-bar, .p2-bot, .p2-visw, .dw-r2, .lpx-stm, .snp-pop, .an-side.n, .p2-sb';
  const rec = async (nm, act, wait = 2500) => {
    await p.evaluate(SEL => { window.__ok = []; const t0 = performance.now(); const f = () => { const m = {}, cnt = {}; document.querySelectorAll(SEL).forEach(e => { const c = getComputedStyle(e); if (!e.offsetWidth || e.hidden || c.display === 'none' || c.visibility === 'hidden' || +c.opacity === 0) return; const r = e.getBoundingClientRect(); const b = (e.className || '').toString().split(' ').slice(0, 3).join('.'); cnt[b] = (cnt[b] || 0) + 1; const k = b + '#' + cnt[b]; m[k] = Math.round(r.left) + ',' + Math.round(r.top) + ' ' + Math.round(r.width) + 'x' + Math.round(r.height); }); window.__ok.push([Math.round(performance.now() - t0), m]); if (performance.now() - t0 < 3500) requestAnimationFrame(f); }; f(); }, SEL);
    await act(); await W(wait);
    const F = await p.evaluate(() => window.__ok); const keys = new Set(); F.forEach(([, m]) => Object.keys(m).forEach(k => keys.add(k))); const out = [];
    keys.forEach(k => { const seq = F.map(([t, m]) => [t, m[k] || null]); const vis = seq.map(x => !!x[1]); let changes = 0; for (let i = 1; i < vis.length; i++) if (vis[i] !== vis[i - 1]) changes++;
      const first = vis[0], last = vis[vis.length - 1];
      if (changes >= 2) { let on = null; for (let i = 1; i < seq.length; i++) { if (vis[i] && !vis[i - 1]) on = seq[i][0]; if (!vis[i] && vis[i - 1] && on != null && seq[i][0] - on < 600) out.push('PREBLIKNUTIE ' + k + ' ' + (seq[i][0] - on) + ' ms'); } if (first === last && !out.some(x => x.includes(k))) out.push('PREBLIKNUTIE ' + k + ' (zmizlo a vrátilo sa)'); }
      const pos = [...new Set(seq.filter(x => x[1]).map(x => x[1]))]; if (pos.length > 2) out.push('POSKOČENIE ' + k + ' ' + pos.length + '× : ' + pos.slice(0, 4).join(' → ')); });
    console.log((out.length ? '✗ ' : '✓ ') + nm + (out.length ? '\n    ' + out.join('\n    ') : '')); return out.length; };
  const ev = (f, ...a) => p.evaluate(f, ...a);
  const clk = async sel => { const r = await ev(sel => { const x = [...document.querySelectorAll(sel)].find(y => y.offsetWidth); if (!x) return null; const b = x.getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; }, sel); if (r) await p.mouse.click(...r); return !!r; };
  const to2 = () => ev(() => document.querySelector('[data-top]').click()), to3 = () => p.mouse.click(240, 21);
  let bad = 0;
  if (!(await ev(() => !!document.querySelector('[data-top].on')))) { await to2(); await W(4500); }
  await ev(() => { if (!document.querySelector('.ws-main').classList.contains('vz-lp-h')) document.querySelector('.vz-lpt [data-lpt="h"]').click(); }); await W(1500);
  for (const k of ['pod', 'prv', 'hl']) bad += await rec('2D karta ' + k, () => clk('.vz-lpt [data-lps="' + k + '"]'));
  bad += await rec('2D → 3D (karta Podlažia)', to3, 6000);
  for (const k of ['pod', 'prv', 'hl']) bad += await rec('3D karta ' + k, () => clk('.vz-lpt [data-lps="' + k + '"]'));
  bad += await rec('3D → 2D', to2, 5000);
  bad += await rec('2D karta Spoje', () => clk('.vz-lpt [data-lpt="s"]'));
  bad += await rec('2D spoje rozbaliť', () => clk('.vz-lpt [data-lpm="wide"]'));
  bad += await rec('2D spoje zbaliť', () => clk('.vz-lpt [data-lpm="slim"]'));
  bad += await rec('2D Materiál otvoriť/zavrieť', () => clk('.vz-sumt'));
  bad += await rec('2D → 3D (karta Spoje)', to3, 6000);
  bad += await rec('3D → 2D (karta Spoje)', to2, 5000);
  bad += await rec('2D karta Podlažia', () => clk('.vz-lpt [data-lpt="h"]'));
  bad += await rec('2D výber steny', () => ev(() => { const d = window.__vzk.drw; const w = d.list().find(x => x.wall); if (w) d._sel(w.id); }));
  bad += await rec('2D Esc', () => p.keyboard.press('Escape'));
  bad += await rec('2D okno prichytenia', () => clk('.p2-bot [data-tg="snapOn"]'));
  bad += await rec('2D zavrieť okno klikom mimo', () => p.mouse.click(900, 500));
  bad += await rec('2D stavy hladín', async () => { await clk('.vz-lpt [data-lps="hl"]'); await W(600); await clk('[data-hso]'); });
  bad += await rec('2D stavy zavrieť', () => p.mouse.click(900, 500));
  console.log('OKNÁ: ' + (bad ? bad + ' nálezov' : 'bez preblikávania a poskakovania'));
}
