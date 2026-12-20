/* 15. 12. používateľ: skupiny prvkov podľa významu – hotové (nevytvárajú sa ako hladiny v SCII), rovnaké v 2D, 3D aj statike.
   Kategórie a názvy predpôn podľa PRVKY_KROVU.md. */
const WNM = {vse: 'všeobecné steny', mur: 'murované steny', pb: 'pórobetón. steny', zb: 'ŽB steny', stlp: 'stĺpikové steny', clt: 'CLT steny'};      /* 20. 12. používateľ: v zozname všetky prvky projektu, aj steny */
const GRP_CAT = [['Steny', Object.keys(WNM).map(k => '#ST-' + k)], ['Pomúrnica', ['#PM']], ['Strešné roviny', ['#RF']], ['Väzníky', ['V', 'N', 'PN', 'W', 'GL', 'T']], ['Krov – píla', ['K', 'NK', 'UK', 'PK', 'HK', 'OF']], ['Okapové fošne', ['O']], ['Trámy a stĺpy', ['P', 'PM', 'G', 'S', 'SM', 'PP']], ['Drevostavba', ['SR']], ['Tesársky krov', ['KH', 'VD', 'VS', 'VH', 'KL', 'VT', 'KT', 'VM', 'SS', 'VE', 'VZ', 'PS']]];
export const PRE_NM = {...Object.fromEntries(Object.entries(WNM).map(([k, n]) => ['#ST-' + k, n])), '#RF': 'strešné roviny', '#PM': 'pomúrnica', SR: 'rámy drevených stien', KH: 'krokvy hlavnej väzby', VD: 'väznice dolné', VS: 'väznice stredné', VH: 'väznice hrebeňové', KL: 'kliešťiny', VT: 'väzné trámy', KT: 'krátčata', VM: 'výmeny', SS: 'stĺpiky sklopené', VE: 'vesadlá', VZ: 'vzpery', PS: 'pásiky', V: 'hlavné väzníky', N: 'námetky', PN: 'nárožáky', W: 'zavetrovacie väzníky', GL: 'štítové rebríky', T: 'priamopásové', K: 'krokvy', NK: 'nárožné krokvy', UK: 'úžlabové krokvy', PK: 'pomocné krokvy', HK: 'hrebeňové krokvy', OF: 'okapové fošne (píla)', O: 'okapové fošne', P: 'prievlaky', PM: 'prievlaky – montáž', G: 'trámy', S: 'stĺpy', SM: 'stĺpy – montáž', PP: 'pomocné pomúrnice'};
/* predpona z označenia: „N1.2“ → N, „2xT1“ → T */
export const preOf = m => { const r = String(m || '').match(/^(?:\d+x)?([A-Za-z]+)/); return r ? r[1].toUpperCase() : ''; };
/* kategórie s predponami, ktoré sú v zákazke (N = počty podľa predpony) */
export const grpCats = N => GRP_CAT.map(([n, L]) => [n, L.filter(p => N[p])]).concat([['Ostatné', Object.keys(N).filter(p => !GRP_CAT.some(([, L]) => L.includes(p)))]]).filter(([, L]) => L.length);
/* skryté skupiny – jedna množina pre 2D, 3D aj statiku (pamätá sa v prehliadači) */
export const grpHid = (() => { let S = null; return () => { if (S) return S; try { S = new Set(JSON.parse(localStorage.getItem('lnsm_grp_hid') || '[]')); } catch (e) { S = new Set(); } return S; }; })();
export const grpSave = () => { try { localStorage.setItem('lnsm_grp_hid', JSON.stringify([...grpHid()])); } catch (e) { /* nič */ } };
/* 20. 12. používateľ: zámok aj pri skupinách prvkov – zamknutá skupina sa nedá vybrať (2D aj 3D) */
export const grpLock = (() => { let S = null; return () => { if (S) return S; try { S = new Set(JSON.parse(localStorage.getItem('lnsm_grp_lock') || '[]')); } catch (e) { S = new Set(); } return S; }; })();
export const grpLockSave = () => { try { localStorage.setItem('lnsm_grp_lock', JSON.stringify([...grpLock()])); } catch (e) { /* nič */ } };
export const drwLocked = d => !!d && grpLock().size > 0 && grpLock().has(drwKey(d));
export const eyeSvg = on => `<svg width="15" height="15" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${on ? '<path d="M1.5 10S5 4 10 4s8.5 6 8.5 6-3.5 6-8.5 6S1.5 10 1.5 10z"/><circle cx="10" cy="10" r="2.6"/>' : '<path d="M3 3l14 14M8.4 4.2A8.6 8.6 0 0 1 10 4c5 0 8.5 6 8.5 6a14 14 0 0 1-2.6 3.2M5.2 5.9A14 14 0 0 0 1.5 10S5 16 10 16a8 8 0 0 0 3.5-.8"/>'}</svg>`;
/* nakreslené prvky (steny podľa druhu, strešné roviny, ostatné podľa predpony) */
export const wallKey = d => '#ST-' + (d.tw ? 'stlp' : (d.mat || 'mur'));
export const drwKey = d => d.wall ? wallKey(d) : d.roof ? '#RF' : preOf(d.mark || d.pre);
export const drwCounts = L => { const N = {}; (L || []).forEach(d => { if (!d) return; const k = drwKey(d); if (k) N[k] = (N[k] || 0) + 1; if (d.wall && !d.tw) N['#PM'] = (N['#PM'] || 0) + 1; }); return N; };      /* 20. 12. používateľ: pomúrnica je samostatný prvok */
export const grpMerge = (a, b) => { const N = Object.assign({}, a || {}); Object.entries(b || {}).forEach(([k, n]) => { N[k] = Math.max(N[k] || 0, n); }); return N; };
export const grpLbl = p => p[0] === '#' ? '' : p;
/* 20. 12. používateľ: zoznam PRVKY (2D aj 3D rovnako) – skupina = farebná bodka, názov, počet | oko · vybrať · len toto;
   šípka rozbalí rovnaké kusy (označenie + počet), vodiaca čiara vo farbe skupiny, medzera medzi skupinami */
const ESC = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const ICS = {e: '<path d="M1.5 10S5 4 10 4s8.5 6 8.5 6-3.5 6-8.5 6S1.5 10 1.5 10z"/><circle cx="10" cy="10" r="2.6"/>', x: '<path d="M3 3l14 14M8.4 4.2A8.6 8.6 0 0 1 10 4c5 0 8.5 6 8.5 6a14 14 0 0 1-2.6 3.2M5.2 5.9A14 14 0 0 0 1.5 10S5 16 10 16a8 8 0 0 0 3.6-.9"/>',
  s: '<path d="M3 3h3M14 3h3v3M17 14v3h-3M6 17H3v-3M3 6v2M17 9v2"/><path d="M8 8l7 3-3 1-1 3z" fill="currentColor" fill-opacity=".25"/>', o: '<circle cx="10" cy="10" r="6.5"/><circle cx="10" cy="10" r="2.2" fill="currentColor"/>',
  l: '<rect x="5" y="9" width="10" height="7" rx="1.5"/><path d="M7 9V7a3 3 0 0 1 6 0v2"/>', r: '<path d="M7 5l5 5-5 5"/>', d: '<path d="M5 7l5 5 5-5"/>'};
const ic = (k, w = 14) => `<svg width="${w}" height="${w}" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="${k === 'r' || k === 'd' ? 2 : 1.5}" stroke-linecap="round" stroke-linejoin="round">${ICS[k]}</svg>`;
export const GRP_COL = {'#RF': '#8FB3D9', '#PM': '#C9A060', '#ST-vse': '#9AA6B2', '#ST-mur': '#4FD3E3', '#ST-pb': '#B8C4D0', '#ST-zb': '#8F9AA6', '#ST-stlp': '#D6B98C', '#ST-clt': '#C9A060'};
export const grpOrder = N => grpCats(N).flatMap(([, L]) => L);
/* 20. 12. používateľ: prvky rozdelené – STAVBA (steny, pomúrnica, drevostavba, trámy a stĺpy) a STRECHA (strešné roviny, väzníky, krov, fošne…) */
const STAVBA = new Set(['Steny', 'Pomúrnica', 'Drevostavba', 'Trámy a stĺpy']);
const grpPart = k => { const c = GRP_CAT.find(([, L]) => L.includes(k)); return c && STAVBA.has(c[0]) ? 'stavba' : 'strecha'; };
/* skupiny časti (stavba / strecha) zo zoznamu kľúčov */
export const partKeys = (keys, part) => keys.filter(k => grpPart(k) === part);
export function prvkyListHtml(G, opt = {}) {
  if (!G.length) return '<div class="lpx-h"><span></span><b>Prvky</b><span></span></div><div class="lpx-e">–</div>';
  const parts = [['stavba', 'Stavba'], ['strecha', 'Strecha']].map(([k, nm]) => [nm, G.filter(g => grpPart(g.k) === k)]).filter(([, L]) => L.length);
  /* 20. 12. používateľ (návrh 3): každá časť je jemne podfarbená kartička – nadpis vľavo, vpravo oko a „len toto“ pre celú časť */
  return parts.map(([nm, L], pi) => { const pk = grpPart(L[0].k), allH = L.every(g => g.hid); return `<div class="lpx-part lpx-card${pi ? ' lpx-part2' : ''}"><div class="lpx-gr lpx-ct"><span class="lpx-cv"></span><b class="lpx-nm lpx-ctn">${nm}</b><span class="lpx-n"></span><i class="lpx-sp"></i><span class="lpx-ics"><button data-pte="${pk}" class="${allH ? '' : 'on'}" title="${allH ? 'zobraziť' : 'skryť'} celú časť">${ic(allH ? 'x' : 'e')}</button><span></span><button data-ptl="${pk}" title="zobraziť len túto časť">${ic('o')}</button></span></div>` + prvkyRows(L, opt) + '</div>'; }).join('') + (opt.anyHid ? '<div class="lpx-all"><button data-pxa>zobraziť všetko</button></div>' : '');
}
function prvkyRows(G, opt) {
  return '<div class="lpx-pl">' + G.map(g => {
    const hd = !!g.hid, subs = g.subs || [], can = subs.length > 0;
    return `<div class="lpx-g${hd ? ' off' : ''}" style="--c:${g.col}"><div class="lpx-gr"><button class="lpx-cv" data-pxo="${ESC(g.k)}"${can ? '' : ' disabled'} title="${g.open ? 'zbaliť' : 'rozbaliť kusy'}">${can ? ic(g.open ? 'd' : 'r', 11) : ''}</button><span class="lpx-dot"></span><span class="lpx-nm" title="${ESC(g.nm)}">${ESC(g.nm)}</span><span class="lpx-n">${g.n}</span><i class="lpx-sp"></i><span class="lpx-ics"><button data-pxe="${ESC(g.k)}" class="${hd ? '' : 'on'}" title="${hd ? 'zobraziť' : 'skryť'}">${ic(hd ? 'x' : 'e')}</button>${(lk => `<button data-pxk="${ESC(g.k)}" class="${lk ? 'on lk' : ''}" title="${lk ? 'odomknúť' : 'zamknúť – nedá sa vybrať'}">${ic('l', 13)}</button>`)(grpLock().has(g.k))}<button data-pxl="${ESC(g.k)}" title="zobraziť len túto skupinu">${ic('o')}</button></span></div>`
      + (g.open && can ? '<div class="lpx-subs">' + subs.map(x => `<div class="lpx-sr${x.on ? ' on' : ''}"${x.sel ? ` data-pxm="${ESC(x.sel)}"` : ''} title="${ESC(x.t || x.m)}"><span class="lpx-nm"><b>${ESC(x.m)}</b></span><span class="lpx-n">${x.n}</span><i class="lpx-sp"></i><span class="lpx-ics">${x.sel ? `<button data-pxm="${ESC(x.sel)}" title="vybrať">${ic('s')}</button>` : ''}</span></div>`).join('') + '</div>' : '') + '</div>';
  }).join('') + '</div>';
}
