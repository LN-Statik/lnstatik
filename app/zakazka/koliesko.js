// Koliesko myši vs. touchpad (21. 12. používateľ: „posúvanie v 2D a 3D mi sprav pre touchpad“) – prepísané načisto zo starej appky.
//   touchpad: posun dvoma prstami → 'posun' · roztiahnutie / stiahnutie prstov (prehliadač posiela ctrlKey) → 'priblizenie'
//   koliesko myši → 'koliesko'; ctrlDrzany() → či je klávesa Ctrl naozaj stlačená (prsty na touchpade posielajú ctrlKey aj bez nej)
// Jedno gesto sa uprostred neprepne (udalosti do 250 ms od seba patria k tomu istému gestu).
let posledne = {cas: 0, druh: ''}, drzany = false; if (typeof window !== 'undefined') { for (const t of ['keydown', 'keyup']) window.addEventListener(t, ev => { if (ev.key === 'Control') drzany = t === 'keydown'; }, true); window.addEventListener('blur', () => { drzany = false; }); }
export const ctrlDrzany = () => drzany;
export function druhKolieska(ev) {
  const t = performance.now();
  if (ev.ctrlKey) return (posledne = {cas: t, druh: 'priblizenie'}).druh;
  if (t - posledne.cas < 250 && posledne.druh) { posledne.cas = t; return posledne.druh; }
  const w = ev.wheelDeltaY || 0;   // Windows: zárez kolieska = 120 (deltaY 100), touchpad posiela jemné hodnoty a často aj deltaX
  const mys = ev.deltaMode !== 0 || (ev.deltaX === 0 && ev.deltaY !== 0 && ((w !== 0 && w % 120 === 0) || Math.abs(ev.deltaY) % 100 === 0));
  return (posledne = {cas: t, druh: mys ? 'koliesko' : 'posun'}).druh;
}
