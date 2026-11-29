/* LNStatik – jednotný „nový štýl“ (podľa Domova a Kancelárie) pre ostatné časti: ploché panely bez rámikov, zlatý akcent pri výbere */
(function(){const css=document.createElement('style');css.textContent=`
html.dark #main :is(.panel,.pvtb,.pvt2,.zlc,.vytb,.sk-kpi,.sk-card,.tvc,.vydt,.vybl,.cs,.kcard,.wkc,.wkl,.crec2,.stw,.sttb){background:#131416!important;border-color:transparent!important;box-shadow:none!important}
html.dark #main :is(.panel,.zlc,.sk-card,.vydt,.vybl,.tvc,.sk-kpi,.pvt2,.pvtb){border-radius:16px!important}
html.dark #main :is(input:not([type=checkbox]):not([type=radio]):not([type=range]),select,textarea,label.pvq,label.vyq):not(.nwpage *):not(.home *){background:#0f1012!important;border-color:#1f2124!important}
html.dark #main :is(input,select,textarea):not(.nwpage *):not(.home *):focus{border-color:rgba(201,168,106,.45)!important;outline:none!important;box-shadow:none!important}
html.dark #main .btn:not(.p):not(.d):not(.q):not(.nwpage *):not(.home *){background:transparent!important;border:1px solid #25272b!important;color:var(--ink2)!important}
html.dark #main .btn:not(.p):not(.d):not(.q):not(.nwpage *):not(.home *):hover{background:rgba(255,255,255,.045)!important;color:var(--ink)!important}
html.dark #main .btn.p:not(.nwpage *):not(.home *){background:#ece9e2!important;border-color:#ece9e2!important;color:#151515!important}
html.dark #main .btn.p:not(.nwpage *):not(.home *):hover{background:#fff!important}
html.dark #main :is(.zltabs,.sk-tabs){border-bottom-color:#1d1f22!important}
html.dark #main :is(.zltabs,.sk-tabs) button.on{color:#e9dcc0!important;border-bottom-color:#c9a86a!important}
html.dark #main .pvfbtn.on,html.dark #main .pvfbtn[aria-pressed=true]{color:#e9dcc0!important;border-color:#c9a86a!important}
html.dark #main :is(.seg,.vyseg){background:#0f1012!important;border:1px solid #1d1f22;border-radius:10px!important}
html.dark #main :is(.seg,.vyseg) button{color:var(--muted)!important;background:none!important;box-shadow:none!important}
html.dark #main :is(.seg,.vyseg) button.on{background:#202125!important;color:#e9dcc0!important;box-shadow:none!important}
html.dark #main .tvc>svg,html.dark #main .tvc>.tvs{filter:invert(.9) hue-rotate(180deg) saturate(.8);opacity:.9}
html.dark #main .tvm span{background:#0f1012!important;border-color:#1d1f22!important}html.dark #main .tvm b{color:var(--ink)!important}
html.dark #main table th:not(.nwpage *):not(.home *){color:var(--muted)!important;font-weight:500!important}
html.dark #main :is(table td,table th):not(.nwpage *):not(.home *){border-color:#1c1e21!important}
html.dark #main h1{letter-spacing:-.015em}
html.dark #main .tag.ok{background:rgba(79,181,127,.1)!important}

/* Výroba – tmavá interaktívna tabuľa (smart board) */
@font-face{font-family:LNMarker;src:url(vendor/fonts/caveat-latin-ext-600-normal.woff2) format('woff2');unicode-range:U+0100-02AF,U+1E00-1EFF;font-weight:600;font-display:swap}
@font-face{font-family:LNMarker;src:url(vendor/fonts/caveat-latin-600-normal.woff2) format('woff2');font-weight:600;font-display:swap}
html body #main .vyw{position:relative!important;margin:4px 0 8px!important;border:14px solid #1b1c1f!important;border-bottom-width:34px!important;border-radius:16px!important;overflow:visible!important;color:#d9dbdf;
 background:radial-gradient(120% 90% at 20% 0%,rgba(120,150,200,.05),transparent 60%),#0e1013!important;
 box-shadow:inset 0 0 0 1px rgba(255,255,255,.04),inset 0 0 60px rgba(0,0,0,.5),0 0 0 1px #2a2c30,0 0 0 2px #0a0b0c,0 24px 48px rgba(0,0,0,.6)!important}
html body #main .vyw::before{content:"";position:absolute;top:-9px;left:50%;width:5px;height:5px;margin-left:-2.5px;border-radius:50%;background:#2c3036;box-shadow:inset 0 0 1px #5a6070}
html body #main .vyw::after{content:"";position:absolute;left:0;right:0;bottom:-28px;height:22px;background:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%22300%22%20height%3D%2222%22%20viewBox%3D%220%200%20300%2022%22%3E%3Cg%20fill%3D%22none%22%20stroke%3D%22%235f646c%22%20stroke-width%3D%221.4%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M14%2016l7-7%203%203-7%207h-3z%22/%3E%3Cpath%20d%3D%22M20%2010l3%203%22/%3E%3C/g%3E%3Ccircle%20cx%3D%2252%22%20cy%3D%2211%22%20r%3D%225%22%20fill%3D%22%237fb2ff%22/%3E%3Ccircle%20cx%3D%2270%22%20cy%3D%2211%22%20r%3D%225%22%20fill%3D%22%23ff8a7a%22/%3E%3Ccircle%20cx%3D%2288%22%20cy%3D%2211%22%20r%3D%225%22%20fill%3D%22%237ed29a%22/%3E%3Ccircle%20cx%3D%22106%22%20cy%3D%2211%22%20r%3D%225%22%20fill%3D%22%23f2d38a%22/%3E%3Cg%20fill%3D%22none%22%20stroke%3D%22%235f646c%22%20stroke-width%3D%221.4%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M130%2015l6-8h8l-6%208z%22/%3E%3Cpath%20d%3D%22M128%2017h14%22/%3E%3Cpath%20d%3D%22M160%206v10M155%2011h10%22/%3E%3Ccircle%20cx%3D%22185%22%20cy%3D%2211%22%20r%3D%224.5%22/%3E%3Cpath%20d%3D%22M188.5%2014.5l3%203%22/%3E%3C/g%3E%3Ctext%20x%3D%22292%22%20y%3D%2215%22%20text-anchor%3D%22end%22%20font-family%3D%22Inter%2CArial%22%20font-size%3D%229%22%20letter-spacing%3D%222%22%20fill%3D%22%234a4e55%22%3ETECTUM%20BOARD%3C/text%3E%3C/svg%3E") center/auto 22px no-repeat;pointer-events:none}
html body #main .vyw .vyg{background:transparent}
html body #main .vyw :is(.vyhc,.vywh){background:rgba(255,255,255,.015)!important;border-color:rgba(127,178,255,.12)!important}
html body #main .vyw .vywh{border-bottom:1.5px solid rgba(127,178,255,.32)!important}
html body #main .vyw .vywh b{font-family:LNMarker,'Segoe Print',cursive;font-size:23px;font-weight:600;color:#8fbcff;text-shadow:0 0 10px rgba(127,178,255,.25)}
html body #main .vyw .vywh.cur b{color:#ff9a8a;text-shadow:0 0 10px rgba(255,138,122,.25)}
html body #main .vyw .vywh span{color:#a3a8b0;font-size:13px}
html body #main .vyw .vywh em{color:#86d6a2;font-size:13px;font-weight:600;font-style:normal}
html body #main .vyw .vydl{border-color:rgba(255,255,255,.075)!important;background:rgba(255,255,255,.015)}
html body #main .vyw .vydl b{font-family:LNMarker,cursive;font-size:22px;font-weight:600;color:#ff9a8a}
html body #main .vyw .vydl.td b{text-decoration:underline wavy rgba(255,154,138,.55);text-underline-offset:4px}
html body #main .vyw .vyd{border-color:rgba(255,255,255,.075)!important;background:transparent!important;padding:9px 8px!important;gap:8px!important}
html body #main .vyw .vyd.td{background:rgba(242,211,138,.06)!important;box-shadow:inset 0 0 0 1.5px rgba(242,211,138,.35)}
html body #main .vyw .vyd.past{opacity:.72}
html body #main .vyw .vyd.ov{background:rgba(127,178,255,.07)!important}
html body #main .vyw .vydh span{color:#6c717a}
html body #main .vyw .vyadd{color:#8fbcff}
html body #main .vyw .vyln{border-color:rgba(255,255,255,.06)!important}
html body #main .vyw .vyk{background:linear-gradient(180deg,#1d2025,#17191d)!important;color:#e7e8ea!important;border:1px solid rgba(255,255,255,.05)!important;border-left:3px solid var(--cc)!important;border-radius:8px!important;box-shadow:0 2px 6px rgba(0,0,0,.45),0 0 0 1px rgba(0,0,0,.3)!important;transform:none}
html body #main .vyw .vyk:hover{transform:translateY(-1px);box-shadow:0 4px 14px rgba(0,0,0,.55),0 0 0 1px color-mix(in srgb,var(--cc) 45%,transparent)!important}
html body #main .vyw .vyk{font-size:13px!important;line-height:1.38!important;padding:8px 10px 8px 11px!important}
html body #main .vyw .vyk b,html body #main .vyw .vyk strong{font-size:14px;font-weight:650;color:#f4f5f6}
html body #main .vyw .vyk :is(small,.vysm,span:not(.vyt):not(.vyst)){color:#b4b8bf}
html body #main .vyw .vyst{border-color:rgba(255,255,255,.14)!important;color:#c3c7cd!important;background:transparent!important}
html body #main .vyw .vysum{font-family:LNMarker,cursive;font-size:17px;color:#86d6a2;text-align:right}
html body #main .vyw .vyev{background:color-mix(in srgb,var(--ec) 18%,#0d0f12)!important;border:1px solid color-mix(in srgb,var(--ec) 45%,transparent)!important;border-radius:6px!important}
html body #main .vyw .vyev span{color:color-mix(in srgb,var(--ec) 70%,#fff)!important;font-weight:600}
html body #main .vyw .vyhon{color:#7b8089}
html body #main .vyw .vyempty b{font-family:LNMarker,cursive;font-size:24px;color:#8fbcff}

/* Výroba – menej farieb: farba len pri tíme (okraj karty) a pri upozornení */
html body #main .vyw .vyk .vyt{background:rgba(255,255,255,.07)!important;color:#c9ccd1!important;font-weight:600;letter-spacing:.03em}
html body #main .vyw .vyk .vyk4 em{color:#9a9fa7!important}
html body #main .vyw .vywh b,html body #main .vyw .vywh.cur b{color:#e3e5e8!important;text-shadow:none!important}
html body #main .vyw .vywh.cur b{color:#f2d38a!important}
html body #main .vyw .vywh em{color:#a3a8b0!important}
html body #main .vyw .vywh{border-bottom-color:rgba(255,255,255,.12)!important}
html body #main .vyw .vydl b{color:#c3c7cd!important}
html body #main .vyw .vydl.td b{color:#f2d38a!important;text-decoration-color:rgba(242,211,138,.5)!important}
html body #main .vyw .vysum{color:#9a9fa7!important}
html body #main .vyw .vyev{background:rgba(255,255,255,.05)!important;border-color:rgba(255,255,255,.1)!important}
html body #main .vyw .vyev span{color:#b4b8bf!important;font-weight:500}
html body #main .vyw .vyadd{color:#9a9fa7!important}
html body #main .vyw .vywh.cur{border-top-color:rgba(242,211,138,.5)!important;box-shadow:none!important}
html body #main .vyw .vycap>i{background:#8a8f97!important}html body #main .vyw .vycap.hi>i{background:#d9a54a!important}html body #main .vyw .vycap.over>i{background:#d9776a!important}
html body #main .vyw .vyk .vyst{color:#b4b8bf!important}

/* Výpočty – plochý zoznam, tmavé schémy */
#main .xlwork{margin-bottom:14px}#main .xlwr{display:flex;align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid var(--line)}#main .xlwr:last-child{border-bottom:0}#main .xlwn{flex:1;min-width:0}#main .xlwn b{display:block;font-size:13.5px;font-weight:500}#main .xlwn small{font-size:11.5px;color:var(--muted)}
#main .crsk .xic{width:40px;height:30px}#main .xic .xi1{stroke:var(--ink2)}#main .xic .xi2{stroke:var(--muted)}#main .crow-b:hover .xic .xi1{stroke:var(--ink)}
html.dark #main .crows{border-top:0!important;gap:2px}
html.dark #main .crow{background:none!important;border:0!important;border-bottom:1px solid #1a1c1f!important;border-radius:0!important;padding:0!important;margin:0!important;box-shadow:none!important;outline:none!important}
html.dark #main .crow-b{background:none!important;border:0!important;border-radius:8px!important;padding:5px 8px!important;box-shadow:none!important;outline:none!important;grid-template-columns:40px minmax(0,1fr) 170px auto!important;gap:14px!important}
html.dark #main .crow-b:hover,html.dark #main .crow-b:focus-visible{background:rgba(255,255,255,.03)!important}
html.dark #main .crsk{width:40px!important;height:22px!important;background:none!important;border-radius:0!important;box-shadow:none!important}
html.dark #main .crsk svg:not(.xic){width:40px!important;height:22px!important;filter:invert(1) hue-rotate(180deg) saturate(.6) brightness(1.15)!important}
html.dark #main .crt small{display:none!important}
html.dark #main .crt b{font-size:13.5px!important;font-weight:500!important;color:var(--ink2)!important}
html.dark #main .crow-b:hover .crt b{color:var(--ink)!important}
html.dark #main .crn{font-size:11.5px!important;line-height:1.35}
html.dark #main .crsk svg{filter:invert(.86) hue-rotate(180deg) saturate(.7)}
html.dark #main .cxl2{background:transparent!important;border:0!important;color:#5f6268!important;font-size:11px!important;font-weight:500!important}
html.dark #main .crn{color:#8e9096!important}

/* Výpočty – panel Materiál (variant B) */
html body #main .ccat .ctree{background:none!important;border:0!important;box-shadow:none!important;padding:0 6px 0 0!important}
html body #main .ctree .cth{font-size:11.5px!important;font-weight:400!important;color:var(--muted)!important;opacity:.75;text-transform:none!important;letter-spacing:0!important;margin:0 0 8px 10px!important;padding:0!important}
html body #main .ctree .ctm{position:relative;display:flex!important;align-items:center;gap:11px!important;width:100%;padding:8px 10px!important;margin:0!important;background:none!important;border:0!important;border-radius:0!important;box-shadow:none!important;color:var(--ink2)!important;font-size:14px!important;font-weight:400!important}
html body #main .ctree .ctm:hover{color:var(--ink)!important}
html body #main .ctree .ctm.on,html body #main .ctree .ctm[aria-expanded=true]{color:var(--ink)!important;font-weight:600!important}
html body #main .ctree .ctm.on::before{content:"";position:absolute;left:0;top:9px;bottom:9px;width:2px;border-radius:2px;background:#c9a86a}
html body #main .ctree .ctm .cb{width:18px!important;height:18px!important;min-width:18px;background:none!important;border:0!important;box-shadow:none!important;color:var(--muted)!important;padding:0!important}
html body #main .ctree .ctm .cb svg{width:18px!important;height:18px!important;stroke-width:1.3!important}
html body #main .ctree .ctm.on .cb{color:var(--ink)!important}
html body #main .ctree .ctm .cct{margin-left:auto;font-size:11.5px!important;font-weight:400!important;color:var(--muted)!important;opacity:.6}
html body #main .ctree .ctm .cchev{display:none!important}

html body #main .ctree .ctg{margin:0 0 8px 19px!important;padding:2px 0 2px 10px!important;border-left:1px solid var(--line)!important;background:none!important;display:flex;flex-direction:column;gap:1px}
html body #main .ctree .ctgi{display:flex!important;align-items:center;justify-content:space-between;padding:5px 10px!important;margin:0!important;border-radius:7px!important;background:none!important;border:0!important;font-size:12.5px!important;font-weight:400!important;color:var(--muted)!important;opacity:.8}
html body #main .ctree .ctgi:hover{opacity:1;color:var(--ink2)!important}
html body #main .ctree .ctgi i{display:none!important}
html body #main .ctree .ctgi em{font-style:normal;font-size:11px!important;color:var(--muted)!important;opacity:.6}
html body #main .ctree .ctgi.on{opacity:1;background:rgba(255,255,255,.05)!important;color:#e9dcc0!important;font-weight:500!important}
html:not(.dark) body #main .ctree .ctgi.on{background:rgba(0,0,0,.05)!important;color:#7a5a20!important}
`;document.head.appendChild(css)})();
