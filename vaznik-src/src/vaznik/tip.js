// 12. 12. 2026 používateľ: „páči sa mi rozpis pri ukázaní na symbol, ale v našom krajšom štýle“ –
// vlastná bublina namiesto bubliny prehliadača pre riadky knižnice (2D panel aj 3D knižnica).
const SEL = '.p2-side .sr[title], .p2-side .sr[data-tip], .sp-lib .sr[title], .sp-lib .sr[data-tip]';
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
let el = null, cur = null, T = 0;
function html(t) { const [l1, ...rest] = String(t).split('\n'), i = l1.indexOf(' · '), id = i > 0 && i < 8 ? l1.slice(0, i) : '', body = id ? l1.slice(i + 3) : l1;
  return `<div class="vzt-l1">${id ? `<b>${esc(id)}</b>` : ''}<span>${esc(body).replace(/ \+ /g, '<br>')}</span></div>${rest.filter(Boolean).map(r => `<div class="vzt-l2">${esc(r)}</div>`).join('')}`; }
function hide() { clearTimeout(T); if (el) el.classList.remove('on'); cur = null; }
function show(b) { const t = b.dataset.tip; if (!t) return; if (!el) { el = document.createElement('div'); el.className = 'vzt'; document.body.appendChild(el); }
  el.innerHTML = html(t); const side = b.closest('.p2-side, .sp-lib'), r = b.getBoundingClientRect(), sr = side ? side.getBoundingClientRect() : r;
  el.style.left = Math.round(sr.right + 10) + 'px'; el.style.top = '0px'; el.classList.add('on');
  const h = el.offsetHeight, y = Math.min(window.innerHeight - h - 8, Math.max(8, r.top + r.height / 2 - h / 2)); el.style.top = Math.round(y) + 'px'; }
document.addEventListener('pointerover', ev => { const b = ev.target.closest && ev.target.closest(SEL); if (!b) { if (cur) hide(); return; }
  if (b.hasAttribute('title')) { b.dataset.tip = b.getAttribute('title'); b.removeAttribute('title'); }      /* bez bubliny prehliadača */
  if (b === cur) return; cur = b; clearTimeout(T); T = setTimeout(() => { if (cur === b && b.isConnected) show(b); }, el && el.classList.contains('on') ? 0 : 350); });
document.addEventListener('pointerdown', hide, true); window.addEventListener('blur', hide); document.addEventListener('wheel', hide, {passive: true, capture: true});
