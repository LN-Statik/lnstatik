export default async function () {
  await p.evaluate(() => { const b = document.querySelector('[data-ana]'); if (b) b.click(); }); await W(8000);
  const o = await p.evaluate(() => { const S = window.__stat, Rr = S.R(), D = S.anaData(); const e = D.find(x => x.tm === 'V11');
    return {braces: ((Rr.pmr && Rr.pmr.layout && Rr.pmr.layout.braces) || []).length, b0: JSON.stringify(((Rr.pmr && Rr.pmr.layout && Rr.pmr.layout.braces) || [])[0] || null).slice(0, 300), lay: Object.keys((Rr.pmr && Rr.pmr.layout) || {}), keys: Object.keys(Rr).slice(0, 40), sp: Object.keys(window.__sps.SP || {}).slice(0, 30), cont: (window.__sps.SP && window.__sps.SP.list || []).length}; });
  console.log('ZV', JSON.stringify(o));
}
