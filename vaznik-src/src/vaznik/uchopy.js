// ÚCHOPY – jeden spôsob práce s prvkami všade (17. 12. používateľ: „pokúsme sa vytvoriť takú prácu s prvkami, aby táto istá robota mohla byť využitá všade –
// aby sme sa museli učiť iba jeden typ práce“).
// Vybraný prvok (úsečka s hrúbkou) má tri úchopy: štvorček na každom konci a krúžok v strede.
//   • ťah za koniec = predĺžiť / skrátiť v smere prvku (Shift = koniec voľne),
//   • ťah za stred  = posunúť celý prvok,
//   • Delete        = zmazať (rieši volajúci).
// Modul len kreslí úchopy (SVG nad 3D) a hlási ťah; súradnice, prichytávanie a uloženie rieši volajúci.
// U = uchopy(box, {down(h, ev), move(ev), up(ev)}); U.show([{id, A:[x,y], B:[x,y]}]) – body na obrazovke (px v boxe); U.ghost(polygón px | null, text, [x,y]); U.clear()
export function uchopy(box, cb) {
  const NS = 'http://www.w3.org/2000/svg', sv = document.createElementNS(NS, 'svg'); sv.setAttribute('class', 'uc-ov'); box.appendChild(sv);
  let drag = null;
  const f = v => v.toFixed(1);
  sv.addEventListener('pointerdown', ev => { const t = ev.target.closest('[data-uh]'); if (!t) return; ev.stopPropagation(); ev.preventDefault(); drag = {h: t.dataset.uh, id: t.dataset.ui}; try { sv.setPointerCapture(ev.pointerId); } catch (e) { /* nič */ } cb.down && cb.down(drag, ev); });
  sv.addEventListener('pointermove', ev => { if (drag) { ev.stopPropagation(); cb.move && cb.move(ev); } });
  const up = ev => { if (!drag) return; ev.stopPropagation(); const d = drag; drag = null; try { sv.releasePointerCapture(ev.pointerId); } catch (e) { /* nič */ } cb.up && cb.up(d, ev); };
  sv.addEventListener('pointerup', up); sv.addEventListener('pointercancel', up);
  let H = '', G = '';
  const draw = () => { sv.innerHTML = G + H; };
  return {
    show(items) { H = (items || []).map(it => { const m = [(it.A[0] + it.B[0]) / 2, (it.A[1] + it.B[1]) / 2];
      return `<g><rect data-uh="A" data-ui="${it.id}" x="${f(it.A[0] - 5)}" y="${f(it.A[1] - 5)}" width="10" height="10"/><rect data-uh="B" data-ui="${it.id}" x="${f(it.B[0] - 5)}" y="${f(it.B[1] - 5)}" width="10" height="10"/><circle data-uh="M" data-ui="${it.id}" cx="${f(m[0])}" cy="${f(m[1])}" r="5.5"/></g>`; }).join(''); draw(); },
    ghost(P, txt, at) { G = P && P.length ? `<polygon class="uc-gh" points="${P.map(p => f(p[0]) + ',' + f(p[1])).join(' ')}"/>` + (txt && at ? `<text class="uc-tx" x="${f(at[0])}" y="${f(at[1])}">${txt}</text>` : '') : ''; draw(); },
    dragging: () => !!drag,
    clear() { H = G = ''; draw(); },
    dispose() { sv.remove(); }
  };
}
