// Stav otvoreného projektu: jediné miesto, ktoré mení model. Každá zmena = jeden krok späť (najviac 100 krokov).
// Vlastník: tento súbor; zvonka stav(projekt) → {p, zmen(fn), udaje(fn), spat(), dopredu(), mozno(), naZmenu(cb) → odhlásenie}; fn dostane model a upraví ho.
const LIMIT = 100;

export function stav(projekt) {
  const spat = [], dopredu = [], posluchaci = [];
  const ozvi = () => posluchaci.forEach(f => f());
  const snimka = () => JSON.stringify(projekt.model);
  return {
    p: projekt,
    zmen(fn) { const pred = snimka(); fn(projekt.model); if (snimka() === pred) return; spat.push(pred); if (spat.length > LIMIT) spat.shift(); dopredu.length = 0; projekt.upraveny = new Date().toISOString(); ozvi(); },
    spat() { if (!spat.length) return; dopredu.push(snimka()); projekt.model = JSON.parse(spat.pop()); ozvi(); },
    dopredu() { if (!dopredu.length) return; spat.push(snimka()); projekt.model = JSON.parse(dopredu.pop()); ozvi(); },
    udaje(fn) { fn(projekt); projekt.upraveny = new Date().toISOString(); ozvi(); },      // názov, klient, miesto (nie je krok späť)
    mozno: () => ({spat: spat.length > 0, dopredu: dopredu.length > 0}),
    naZmenu(f) { posluchaci.push(f); return () => { const i = posluchaci.indexOf(f); if (i >= 0) posluchaci.splice(i, 1); }; },      // vráti odhlásenie (okná, ktoré sa zatvoria)
  };
}
