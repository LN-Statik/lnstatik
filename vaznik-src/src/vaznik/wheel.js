// koliesko myši vs. touchpad (3. 12. používateľ: „2 prsty na touchpade = posun vo výkrese aj v 3D“)
// touchpad: posun dvoma prstami = 'pan', roztiahnutie prstov (prehliadač posiela ctrlKey) = 'zoom'; koliesko myši = 'zoom'
let last = {t: 0, k: ''};
export function wheelKind(e) {
  const now = performance.now();
  if (e.ctrlKey) return (last = {t: now, k: 'pinch'}).k;
  if (now - last.t < 250 && last.k) { last.t = now; return last.k === 'pinch' ? 'pinch' : last.k; }      // jedno gesto sa neprepína
  const w = e.wheelDeltaY || 0, mouse = e.deltaMode !== 0 || (e.deltaX === 0 && e.deltaY !== 0 && ((w !== 0 && w % 120 === 0) || Math.abs(e.deltaY) % 100 === 0));      /* Windows: zárez kolieska = 100 px / 120 */
  return (last = {t: now, k: mouse ? 'zoom' : 'pan'}).k;
}
