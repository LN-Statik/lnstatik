// Komu patrí klávesnica, keď je myš na ploche: pole v paneli, v ktorom sa už dopísalo, sa uloží a klávesy pustí; to isté prepínač a výber zo zoznamu
//   (24. 12. používateľ: „neviem presne zadať dĺžku“ – číslo išlo do poľa, na ktoré predtým klikol v paneli). Pole, na ktoré sa len kliklo, na číslo čaká ďalej.
// Vlastník: tento súbor; zvonka klavesyPloche() → {pohyb(ev) (myš sa pohla nad plochou), zrus()}.
const DALEKO = 30, POHOV = 250;      // px a ms od poslednej klávesy v poli: drobný pohyb myši počas písania nie je návrat na plochu
export function klavesyPloche() {
  let pred = '', pisal = 0, od = null;
  const naPole = ev => { pred = ev.target.value; od = null; }, klaves = ev => { if (ev.target.matches && ev.target.matches('input, textarea')) { pisal = performance.now(); od = null; } };
  document.addEventListener('focusin', naPole); document.addEventListener('keydown', klaves, true);
  return {
    pohyb(ev) { const e = document.activeElement; if (!e || !e.matches || !e.matches('input, select, textarea')) return; const volba = e.matches('select, [type=checkbox], [type=radio]'); od = od || [ev.clientX, ev.clientY];
      if (volba || e.value !== pred && performance.now() - pisal > POHOV && Math.hypot(ev.clientX - od[0], ev.clientY - od[1]) > DALEKO) e.blur(); },
    zrus() { document.removeEventListener('focusin', naPole); document.removeEventListener('keydown', klaves, true); },
  };
}
