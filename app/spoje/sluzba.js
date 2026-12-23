// Jediný vchod k výpočtu spojov (hranica know-how – časom ho nahradí server). Vždy Promise; počíta samostatné vlákno, keď ho prehliadač nedovolí, hlavné vlákno.
// Kým sa počíta, čaká len najnovší model – staršie čakajúce prepočty dostanú null (netreba ich kresliť).
// Vlastník: tento súbor; zvonka vytvorSluzbu({vlakno?}) → {prepocitaj(model, zvyky) → výsledok | null, skus(ciele, detail), miesto({k, b, detail, s}), velkosti(cieľ, detail), vlakno() (beží v samostatnom vlákne?), zavri()}. Tvar výsledku: vypocet/index.js.
const POTREBNE = ['prvky', 'typy', 'podlazia', 'detaily', 'netreba'];

function vlaknoVypoctu(zlyhalo) {
  const w = new Worker(new URL('./vypocet/worker.js', import.meta.url), {type: 'module'}), caka = new Map(); let i = 0, zije = true;
  const koniec = () => { if (!zije) return; zije = false; w.terminate(); zlyhalo([...caka.values()]); caka.clear(); };
  w.onmessage = ({data}) => { const c = caka.get(data.i); if (!c) return; caka.delete(data.i); if (data.chyba) c.zle(new Error(data.chyba)); else c.ok(data.v); };
  w.onerror = koniec; w.onmessageerror = koniec;
  return {volaj: (co, v) => new Promise((ok, zle) => { caka.set(++i, {ok, zle, co, v}); w.postMessage({i, co, v}); }), zavri: () => { zije = false; w.terminate(); }};
}
// to isté na hlavnom vlákne: výpočet sa načíta, až keď treba
function hlavneVlakno() { let V = null; const nacitaj = () => V || (V = import('./vypocet/index.js').then(m => m.vytvorVypocet())); return {volaj: async (co, v) => { const x = await nacitaj(); await new Promise(r => setTimeout(r)); return x[co](v); }, zavri: () => {}}; }

export function vytvorSluzbu({vlakno = typeof Worker !== 'undefined'} = {}) {
  let P = null, bezi = false, caka = null, posledny = null, samostatne = false;
  const nahrada = nedokoncene => { samostatne = false; P = hlavneVlakno(); const znova = posledny && !nedokoncene.some(c => c.co === 'prepocitaj') ? P.volaj('prepocitaj', posledny) : Promise.resolve(); znova.then(() => nedokoncene.forEach(c => P.volaj(c.co, c.v).then(c.ok, c.zle))); };
  if (vlakno) try { P = vlaknoVypoctu(nahrada); samostatne = true; } catch (e) { P = null; } if (!P) P = hlavneVlakno();
  async function spusti(v, ok, zle) { bezi = true; posledny = v; try { ok(await P.volaj('prepocitaj', v)); } catch (e) { zle(e); } finally { bezi = false; if (caka) { const c = caka; caka = null; spusti(c.v, c.ok, c.zle); } } }
  return {
    prepocitaj: (model, zvyky = {}) => new Promise((ok, zle) => { const v = {m: Object.fromEntries(POTREBNE.filter(k => model[k]).map(k => [k, model[k]])), zvyky}; if (!bezi) return spusti(v, ok, zle); if (caka) caka.ok(null); caka = {v, ok, zle}; }),
    skus: (ciele, detail) => P.volaj('skus', {ciele, detail}), miesto: v => P.volaj('miesto', v), velkosti: (ciel, detail) => P.volaj('velkosti', {ciel, detail}),
    vlakno: () => samostatne, zavri: () => P.zavri(),
  };
}
