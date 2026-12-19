// ÚCHOPY – jeden spôsob práce s prvkami všade (17. 12. používateľ: „pokúsme sa vytvoriť takú prácu s prvkami, aby táto istá robota mohla byť využitá všade –
// aby sme sa museli učiť iba jeden typ práce“).
// Vybraný prvok (úsečka s hrúbkou) má tri úchopy: malý štvorček na každom konci a kosoštvorec v strede (ako v CAD).
//   • ťah za koniec = predĺžiť / skrátiť v smere prvku (Shift = koniec voľne); klik na úchop = ide s myšou do ďalšieho kliku ľavým; pravé tlačidlo alebo Esc zruší bez zmeny,
//   • ťah za stred  = posunúť celý prvok,
//   • Delete        = zmazať (rieši volajúci).
// Modul len kreslí úchopy (SVG nad 3D) a hlási ťah; súradnice, prichytávanie a uloženie rieši volajúci.
// U = uchopy(box, {down(h, ev), move(ev), up(ev)}); U.show([{id, A:[x,y], B:[x,y]}]) – body na obrazovke (px v boxe); U.ghost(polygón px | null, text, [x,y]); U.clear()
export function uchopy(box, cb) {
  box.querySelectorAll('.uc-ov').forEach(x => x.remove());      /* 17. 12. používateľ („ostala modrá čiara na obrazovke“): po prestavaní 3D žiadna stará vrstva */
  const NS = 'http://www.w3.org/2000/svg', sv = document.createElementNS(NS, 'svg'); sv.setAttribute('class', 'uc-ov'); box.appendChild(sv);
  /* 17. 12. používateľ: „kliknem a ťahám dovtedy, kým nekliknem znova“ – klik na úchop (bez pohybu) = prvok ide s myšou, druhý klik ho položí, Esc zruší; držanie a ťah funguje tiež */
  let drag = null, sticky = false;
  const f = v => v.toFixed(1);
  const finish = ev => { const d = drag; drag = null; sticky = false; typed = ''; sv.classList.remove('uc-drag'); window.removeEventListener('pointermove', wMove, true); window.removeEventListener('pointerdown', wDown, true); window.removeEventListener('mousedown', wDown, true); window.removeEventListener('contextmenu', wCtx, true); window.removeEventListener('keydown', wKey, true); cb.up && cb.up(d, ev); };
  const wMove = ev => { if (drag && (ev.buttons & 2)) { cancel(); return; } if (drag && sticky) cb.move && cb.move(ev); };
  const wCtx = ev => { if (!drag) return; ev.stopPropagation(); ev.preventDefault(); cancel(); };
  const cancel = () => { drag = null; sticky = false; typed = ''; sv.classList.remove('uc-drag'); window.removeEventListener('pointermove', wMove, true); window.removeEventListener('pointerdown', wDown, true); window.removeEventListener('mousedown', wDown, true); window.removeEventListener('contextmenu', wCtx, true); window.removeEventListener('keydown', wKey, true); const eat = e => { e.stopPropagation(); e.preventDefault(); }; window.addEventListener('contextmenu', eat, {capture: true, once: true}); window.addEventListener('pointerup', eat, {capture: true, once: true}); cb.cancel && cb.cancel(); };
  /* 17. 12. používateľ: „pravé tlačidlo alebo Esc = príkaz sa zruší bez zmeny, prijať len ľavým“ */
  const wDown = ev => { if (!drag) return; if (ev.button !== 0) { ev.stopPropagation(); ev.preventDefault(); try { sv.releasePointerCapture(ev.pointerId); } catch (e) { /* nič */ } cancel(); return; } if (!sticky) return; ev.stopPropagation(); ev.preventDefault(); const eat = e => { e.stopPropagation(); e.preventDefault(); }; window.addEventListener('click', eat, {capture: true, once: true}); window.addEventListener('pointerup', eat, {capture: true, once: true}); finish(ev); };      /* druhý klik len položí – nevyberie nič pod sebou */
  /* 18. 12. používateľ („nemal som pocit, že kreslím presne“): počas ťahu sa dá napísať presná dĺžka (číslo, Enter) – ako v CAD */
  let typed = '';
  const wKey = ev => { if (!drag) return; const k = ev.key; if (k === 'Escape') { ev.stopPropagation(); ev.preventDefault(); typed = ''; cancel(); return; }
    if (/^[0-9]$/.test(k) || k === ',' || k === '.' || (k === '-' && !typed)) { typed += k === ',' ? '.' : k; } else if (k === 'Backspace') typed = typed.slice(0, -1); else if (k === 'Enter') { ev.stopPropagation(); ev.preventDefault(); if (typed && cb.type) cb.type(typed, true); typed = ''; finish(ev); return; } else return;
    ev.stopPropagation(); ev.preventDefault(); cb.type && cb.type(typed, false); };
  sv.addEventListener('pointerdown', ev => { if (sticky) return; const t = ev.target.closest('[data-uh]'); if (!t) return; ev.stopPropagation(); ev.preventDefault(); drag = {h: t.dataset.uh, id: t.dataset.ui, x0: ev.clientX, y0: ev.clientY, mv: false}; try { sv.setPointerCapture(ev.pointerId); } catch (e) { /* nič */ } window.addEventListener('keydown', wKey, true); window.addEventListener('pointerdown', wDown, true); window.addEventListener('mousedown', wDown, true); window.addEventListener('contextmenu', wCtx, true); cb.down && cb.down(drag, ev); });      /* mousedown: pravé tlačidlo počas držania ľavého nedá pointerdown */
  sv.addEventListener('pointermove', ev => { if (drag && (ev.buttons & 2)) { ev.stopPropagation(); try { sv.releasePointerCapture(ev.pointerId); } catch (e) { /* nič */ } cancel(); return; } if (drag && !sticky) { ev.stopPropagation(); if (Math.hypot(ev.clientX - drag.x0, ev.clientY - drag.y0) > 3) drag.mv = true; cb.move && cb.move(ev); } });
  const up = ev => { if (!drag || sticky) return; ev.stopPropagation(); try { sv.releasePointerCapture(ev.pointerId); } catch (e) { /* nič */ }
    if (!drag.mv) { sticky = true; sv.classList.add('uc-drag'); window.addEventListener('pointermove', wMove, true); cb.sticky && cb.sticky(); return; }      /* klik bez pohybu – ťah pokračuje do ďalšieho kliku */
    finish(ev); };
  sv.addEventListener('pointerup', up); sv.addEventListener('pointercancel', up);
  let H = '', G = '', S = '', DC = '', HL = '';
  const draw = () => { sv.innerHTML = DC + HL + G + S + H; };
  return {
    show(items) { H = (items || []).map(it => { const m = [(it.A[0] + it.B[0]) / 2, (it.A[1] + it.B[1]) / 2];
      const r = p => [Math.round(p[0]) + 0.5, Math.round(p[1]) + 0.5];      /* ostré hrany – celé pixely */
      const a = r(it.A), b = r(it.B), c = r(m);
      /* 18. 12. používateľ (variant 9): úchopy takmer neviditeľné – slabá bodka na konci osi a v strede, roh nič; pod myšou malý dutý štvorec. Chytá sa do 8 px okolo bodu */
      const hd = (k, p, dot) => `<g class="uc-h" data-uh="${k}" data-ui="${it.id}"><rect class="uc-hit" x="${p[0] - 8}" y="${p[1] - 8}" width="16" height="16"/>${dot ? `<circle class="uc-dot" cx="${p[0]}" cy="${p[1]}" r="1.6"/>` : ''}<rect class="uc-hv" x="${p[0] - 3}" y="${p[1] - 3}" width="6" height="6"/></g>`;
      const cs = it.C ? Object.entries(it.C).map(([k, p]) => hd(k, r(p), false)).join('') : '';
      return `<g>${cs}${hd('A', a, true)}${hd('B', b, true)}${hd('M', c, true)}</g>`; }).join(''); draw(); },
    /* prichytenie: značka v bode (uzol = štvorček, hrana / os = krížik) a názov, ako v CAD */
    /* 18. 12. používateľ: „nevypisuj to, daj pomocné línie… precíznejšie a decentnejšie“ – prichytenie = malá značka + tenké pomocné čiary (bez textu); popis len ako tooltip */
    snap(P, label, kind, guides) { const g = (guides || []).map(([a, b]) => `<line class="uc-gd" x1="${f(a[0])}" y1="${f(a[1])}" x2="${f(b[0])}" y2="${f(b[1])}"/>`).join('');
      S = P ? g + (kind === 'uzol' ? `<rect class="uc-sn" x="${f(Math.round(P[0]) - 3.5)}" y="${f(Math.round(P[1]) - 3.5)}" width="7" height="7"><title>${label || ''}</title></rect>` : `<path class="uc-sn" d="M${f(P[0] - 4)} ${f(P[1] - 4)}L${f(P[0] + 4)} ${f(P[1] + 4)}M${f(P[0] + 4)} ${f(P[1] - 4)}L${f(P[0] - 4)} ${f(P[1] + 4)}"><title>${label || ''}</title></path>`) : ''; draw(); },
    ghost(P, txt, at, solid, ax) { if (!P) S = ''; let tx = '';
      if (txt && ax) { const dx = ax[1][0] - ax[0][0], dy = ax[1][1] - ax[0][1], l = Math.hypot(dx, dy) || 1; let n = [-dy / l, dx / l]; if (n[1] > 0) n = [-n[0], -n[1]]; const m = [(ax[0][0] + ax[1][0]) / 2 + n[0] * 22, (ax[0][1] + ax[1][1]) / 2 + n[1] * 22]; tx = `<text class="uc-num" x="${f(m[0])}" y="${f(m[1])}" text-anchor="middle" dominant-baseline="middle">${txt}</text>`; }      /* číslo nad prvkom (kolmo na os), nezakryté */
      else if (txt && at) tx = `<text class="uc-num" x="${f(at[0])}" y="${f(at[1])}">${txt}</text>`;
      G = P && P.length ? `<polygon class="${solid ? 'uc-gs' : 'uc-gh'}" points="${P.map(p => f(p[0]) + ',' + f(p[1])).join(' ')}"/>` + (ax ? `<line class="uc-ax" x1="${f(ax[0][0])}" y1="${f(ax[0][1])}" x2="${f(ax[1][0])}" y2="${f(ax[1][1])}"/>` : '') + tx : ''; draw(); },
    hl(P) { const v = P && P.length ? `<polygon class="uc-hl" points="${P.map(p => f(p[0]) + ',' + f(p[1])).join(' ')}"/>` : ''; if (v !== HL) { HL = v; draw(); } },      /* prvok pod myšou – ešte pred klikom */
    deco(svg) { if (svg !== DC) { DC = svg || ''; draw(); } },      /* pomocné čiary výkresu (napr. strešná rovina) */
    dragging: () => !!drag,
    clear() { H = G = S = ''; draw(); },
    dispose() { sv.remove(); }
  };
}
