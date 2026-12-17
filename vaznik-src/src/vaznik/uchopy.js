// ÚCHOPY – jeden spôsob práce s prvkami všade (17. 12. používateľ: „pokúsme sa vytvoriť takú prácu s prvkami, aby táto istá robota mohla byť využitá všade –
// aby sme sa museli učiť iba jeden typ práce“).
// Vybraný prvok (úsečka s hrúbkou) má tri úchopy: malý štvorček na každom konci a kosoštvorec v strede (ako v CAD).
//   • ťah za koniec = predĺžiť / skrátiť v smere prvku (Shift = koniec voľne); klik na úchop = ide s myšou do ďalšieho kliku, Esc zruší,
//   • ťah za stred  = posunúť celý prvok,
//   • Delete        = zmazať (rieši volajúci).
// Modul len kreslí úchopy (SVG nad 3D) a hlási ťah; súradnice, prichytávanie a uloženie rieši volajúci.
// U = uchopy(box, {down(h, ev), move(ev), up(ev)}); U.show([{id, A:[x,y], B:[x,y]}]) – body na obrazovke (px v boxe); U.ghost(polygón px | null, text, [x,y]); U.clear()
export function uchopy(box, cb) {
  const NS = 'http://www.w3.org/2000/svg', sv = document.createElementNS(NS, 'svg'); sv.setAttribute('class', 'uc-ov'); box.appendChild(sv);
  /* 17. 12. používateľ: „kliknem a ťahám dovtedy, kým nekliknem znova“ – klik na úchop (bez pohybu) = prvok ide s myšou, druhý klik ho položí, Esc zruší; držanie a ťah funguje tiež */
  let drag = null, sticky = false;
  const f = v => v.toFixed(1);
  const finish = ev => { const d = drag; drag = null; sticky = false; window.removeEventListener('pointermove', wMove, true); window.removeEventListener('pointerdown', wDown, true); window.removeEventListener('keydown', wKey, true); cb.up && cb.up(d, ev); };
  const wMove = ev => { if (drag && sticky) cb.move && cb.move(ev); };
  const wDown = ev => { if (!drag || !sticky) return; ev.stopPropagation(); ev.preventDefault(); const eat = e => { e.stopPropagation(); e.preventDefault(); }; window.addEventListener('click', eat, {capture: true, once: true}); window.addEventListener('pointerup', eat, {capture: true, once: true}); finish(ev); };      /* druhý klik len položí – nevyberie nič pod sebou */
  const wKey = ev => { if (drag && ev.key === 'Escape') { ev.stopPropagation(); ev.preventDefault(); drag = null; sticky = false; window.removeEventListener('pointermove', wMove, true); window.removeEventListener('pointerdown', wDown, true); window.removeEventListener('keydown', wKey, true); cb.cancel && cb.cancel(); } };
  sv.addEventListener('pointerdown', ev => { if (sticky) return; const t = ev.target.closest('[data-uh]'); if (!t) return; ev.stopPropagation(); ev.preventDefault(); drag = {h: t.dataset.uh, id: t.dataset.ui, x0: ev.clientX, y0: ev.clientY, mv: false}; try { sv.setPointerCapture(ev.pointerId); } catch (e) { /* nič */ } window.addEventListener('keydown', wKey, true); cb.down && cb.down(drag, ev); });
  sv.addEventListener('pointermove', ev => { if (drag && !sticky) { ev.stopPropagation(); if (Math.hypot(ev.clientX - drag.x0, ev.clientY - drag.y0) > 3) drag.mv = true; cb.move && cb.move(ev); } });
  const up = ev => { if (!drag || sticky) return; ev.stopPropagation(); try { sv.releasePointerCapture(ev.pointerId); } catch (e) { /* nič */ }
    if (!drag.mv) { sticky = true; window.addEventListener('pointermove', wMove, true); setTimeout(() => window.addEventListener('pointerdown', wDown, true), 0); return; }      /* klik bez pohybu – ťah pokračuje do ďalšieho kliku */
    finish(ev); };
  sv.addEventListener('pointerup', up); sv.addEventListener('pointercancel', up);
  let H = '', G = '', S = '', DC = '', HL = '';
  const draw = () => { sv.innerHTML = DC + HL + G + S + H; };
  return {
    show(items) { H = (items || []).map(it => { const m = [(it.A[0] + it.B[0]) / 2, (it.A[1] + it.B[1]) / 2];
      const r = p => [Math.round(p[0]) + 0.5, Math.round(p[1]) + 0.5];      /* ostré hrany – celé pixely */
      const a = r(it.A), b = r(it.B), c = r(m);
      return `<g><rect data-uh="A" data-ui="${it.id}" x="${a[0] - 3.5}" y="${a[1] - 3.5}" width="7" height="7"/><rect data-uh="B" data-ui="${it.id}" x="${b[0] - 3.5}" y="${b[1] - 3.5}" width="7" height="7"/><polygon class="uc-m" data-uh="M" data-ui="${it.id}" points="${c[0]},${c[1] - 4.5} ${c[0] + 4.5},${c[1]} ${c[0]},${c[1] + 4.5} ${c[0] - 4.5},${c[1]}"/></g>`; }).join(''); draw(); },
    /* prichytenie: značka v bode (uzol = štvorček, hrana / os = krížik) a názov, ako v CAD */
    snap(P, label, kind) { S = P ? (kind === 'uzol' ? `<rect class="uc-sn" x="${f(P[0] - 5)}" y="${f(P[1] - 5)}" width="10" height="10"/>` : `<path class="uc-sn" d="M${f(P[0] - 5)} ${f(P[1] - 5)}L${f(P[0] + 5)} ${f(P[1] + 5)}M${f(P[0] + 5)} ${f(P[1] - 5)}L${f(P[0] - 5)} ${f(P[1] + 5)}"/>`) + `<text class="uc-snt" x="${f(P[0] + 9)}" y="${f(P[1] - 8)}">${label || ''}</text>` : ''; draw(); },
    ghost(P, txt, at, solid) { if (!P) S = ''; G = P && P.length ? `<polygon class="${solid ? 'uc-gs' : 'uc-gh'}" points="${P.map(p => f(p[0]) + ',' + f(p[1])).join(' ')}"/>` + (txt && at ? `<text class="uc-tx" x="${f(at[0])}" y="${f(at[1])}">${txt}</text>` : '') : ''; draw(); },
    hl(P) { const v = P && P.length ? `<polygon class="uc-hl" points="${P.map(p => f(p[0]) + ',' + f(p[1])).join(' ')}"/>` : ''; if (v !== HL) { HL = v; draw(); } },      /* prvok pod myšou – ešte pred klikom */
    deco(svg) { if (svg !== DC) { DC = svg || ''; draw(); } },      /* pomocné čiary výkresu (napr. strešná rovina) */
    dragging: () => !!drag,
    clear() { H = G = S = ''; draw(); },
    dispose() { sv.remove(); }
  };
}
