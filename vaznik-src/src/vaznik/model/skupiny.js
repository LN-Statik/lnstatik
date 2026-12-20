/* 15. 12. používateľ: skupiny prvkov podľa významu – hotové (nevytvárajú sa ako hladiny v SCII), rovnaké v 2D, 3D aj statike.
   Kategórie a názvy predpôn podľa PRVKY_KROVU.md. */
const WNM = {vse: 'všeobecné steny', mur: 'murované steny', pb: 'pórobetónové steny', zb: 'železobetónové steny', stlp: 'stĺpikové steny', clt: 'CLT steny'};      /* 20. 12. používateľ: v zozname všetky prvky projektu, aj steny */
const GRP_CAT = [['Steny', Object.keys(WNM).map(k => '#ST-' + k)], ['Strešné roviny', ['#RF']], ['Väzníky', ['V', 'N', 'PN', 'W', 'GL', 'T']], ['Krov – píla', ['K', 'NK', 'UK', 'PK', 'HK', 'OF']], ['Okapové fošne', ['O']], ['Trámy a stĺpy', ['P', 'PM', 'G', 'S', 'SM', 'PP']], ['Drevostavba', ['SR']], ['Tesársky krov', ['KH', 'VD', 'VS', 'VH', 'KL', 'VT', 'KT', 'VM', 'SS', 'VE', 'VZ', 'PS']]];
export const PRE_NM = {...Object.fromEntries(Object.entries(WNM).map(([k, n]) => ['#ST-' + k, n])), '#RF': 'nakreslené strešné roviny', SR: 'rámy drevených stien', KH: 'krokvy hlavnej väzby', VD: 'väznice dolné', VS: 'väznice stredné', VH: 'väznice hrebeňové', KL: 'kliešťiny', VT: 'väzné trámy', KT: 'krátčata', VM: 'výmeny', SS: 'stĺpiky sklopené', VE: 'vesadlá', VZ: 'vzpery', PS: 'pásiky', V: 'hlavné väzníky', N: 'námetky', PN: 'nárožáky', W: 'zavetrovacie väzníky', GL: 'štítové rebríky', T: 'priamopásové', K: 'krokvy', NK: 'nárožné krokvy', UK: 'úžlabové krokvy', PK: 'pomocné krokvy', HK: 'hrebeňové krokvy', OF: 'okapové fošne (píla)', O: 'okapové fošne', P: 'prievlaky', PM: 'prievlaky – montáž', G: 'trámy', S: 'stĺpy', SM: 'stĺpy – montáž', PP: 'pomocné pomúrnice'};
/* predpona z označenia: „N1.2“ → N, „2xT1“ → T */
export const preOf = m => { const r = String(m || '').match(/^(?:\d+x)?([A-Za-z]+)/); return r ? r[1].toUpperCase() : ''; };
/* kategórie s predponami, ktoré sú v zákazke (N = počty podľa predpony) */
export const grpCats = N => GRP_CAT.map(([n, L]) => [n, L.filter(p => N[p])]).concat([['Ostatné', Object.keys(N).filter(p => !GRP_CAT.some(([, L]) => L.includes(p)))]]).filter(([, L]) => L.length);
/* skryté skupiny – jedna množina pre 2D, 3D aj statiku (pamätá sa v prehliadači) */
export const grpHid = (() => { let S = null; return () => { if (S) return S; try { S = new Set(JSON.parse(localStorage.getItem('lnsm_grp_hid') || '[]')); } catch (e) { S = new Set(); } return S; }; })();
export const grpSave = () => { try { localStorage.setItem('lnsm_grp_hid', JSON.stringify([...grpHid()])); } catch (e) { /* nič */ } };
export const eyeSvg = on => `<svg width="15" height="15" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${on ? '<path d="M1.5 10S5 4 10 4s8.5 6 8.5 6-3.5 6-8.5 6S1.5 10 1.5 10z"/><circle cx="10" cy="10" r="2.6"/>' : '<path d="M3 3l14 14M8.4 4.2A8.6 8.6 0 0 1 10 4c5 0 8.5 6 8.5 6a14 14 0 0 1-2.6 3.2M5.2 5.9A14 14 0 0 0 1.5 10S5 16 10 16a8 8 0 0 0 3.5-.8"/>'}</svg>`;
/* nakreslené prvky (steny podľa druhu, strešné roviny, ostatné podľa predpony) */
export const wallKey = d => '#ST-' + (d.tw ? 'stlp' : (d.mat || 'mur'));
export const drwKey = d => d.wall ? wallKey(d) : d.roof ? '#RF' : preOf(d.mark || d.pre);
export const drwCounts = L => { const N = {}; (L || []).forEach(d => { if (!d) return; const k = drwKey(d); if (k) N[k] = (N[k] || 0) + 1; }); return N; };
export const grpMerge = (a, b) => { const N = Object.assign({}, a || {}); Object.entries(b || {}).forEach(([k, n]) => { N[k] = Math.max(N[k] || 0, n); }); return N; };
export const grpLbl = p => p[0] === '#' ? '' : p;
