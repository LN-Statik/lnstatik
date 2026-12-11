// tvary väzníkov podľa typu (typy.js) – upozornenia v Kontrole; vypíše počet typov a upozornenia
export default async () => {
const r = await p.evaluate(() => { const R = window.__vaz.VZ.R; return {n: R.types.length, typ: R.types.filter(t => R.chk[t.mark].typ).map(t => t.mark + ': ' + R.chk[t.mark].typ.join('; '))}; });
console.log('TYPY', process.env.ZK, r.n, JSON.stringify(r.typ));
await p.evaluate(() => { document.querySelector('#ws-rep') && document.querySelector('#ws-rep').click(); }); await W(800);
const t = await p.evaluate(() => { const b = [...document.querySelectorAll('[data-rpk]')].find(x => x.dataset.rpk === 'chk'); if (b) b.click(); return !!b; }); await W(800);
console.log('chk tab', t, await p.evaluate(() => (document.querySelector('.vzk-chk') || {}).innerText ? document.querySelector('.vzk-chk').innerText.slice(0, 300) : 'nič'));

};