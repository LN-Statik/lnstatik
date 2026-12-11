// podklady navzájom (zdroje.js): vypíše všetky kontroly a odfotí Kontrolu – ZK=… node vz.mjs "$PW" ./kontrola_podklady.mjs (výkres krovu = /tmp/vzdata/<ZK>/vk.pdf, materiál = mat.xlsx)
export default async () => {
const r = await p.evaluate(() => { const R = window.__vaz.VZ.R; return {zdr: (R.zdr && R.zdr.checks || []).map(c => (c.ok ? '✓ ' : '✗ ') + c.co + ' | ' + c.det)}; });
console.log(r.zdr.join('\n'));
await p.evaluate(() => document.querySelector('#ws-rep') && document.querySelector('#ws-rep').click()); await W(800);
await p.evaluate(() => { const b = [...document.querySelectorAll('[data-rpk]')].find(x => x.dataset.rpk === 'chk'); b && b.click(); }); await W(900);
await p.screenshot({path: '/tmp/vk/ui_' + process.env.ZK + '.png'}); };
