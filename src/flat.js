/* LNStatik – jednotný „nový štýl“ (podľa Domova a Kancelárie) pre ostatné časti: ploché panely bez rámikov, zlatý akcent pri výbere */
(function(){const css=document.createElement('style');css.textContent=`
html.dark #main :is(.panel,.pvtb,.pvt2,.zlc,.vytb,.sk-kpi,.sk-card,.tvc,.vydt,.vybl,.cs,.kcard,.wkc,.wkl,.ccat .ctree,.crow-b,.crec2,.stw,.sttb){background:#131416!important;border-color:transparent!important;box-shadow:none!important}
html.dark #main :is(.panel,.zlc,.sk-card,.vydt,.vybl,.tvc,.sk-kpi,.pvt2,.pvtb){border-radius:16px!important}
html.dark #main :is(input:not([type=checkbox]):not([type=radio]):not([type=range]),select,textarea,label.pvq,label.vyq){background:#0f1012!important;border-color:#1f2124!important}
html.dark #main :is(input,select,textarea):focus{border-color:rgba(201,168,106,.45)!important;outline:none!important;box-shadow:none!important}
html.dark #main .btn:not(.p):not(.d):not(.q){background:transparent!important;border:1px solid #25272b!important;color:var(--ink2)!important}
html.dark #main .btn:not(.p):not(.d):not(.q):hover{background:rgba(255,255,255,.045)!important;color:var(--ink)!important}
html.dark #main .btn.p{background:#ece9e2!important;border-color:#ece9e2!important;color:#151515!important}
html.dark #main .btn.p:hover{background:#fff!important}
html.dark #main :is(.zltabs,.sk-tabs){border-bottom-color:#1d1f22!important}
html.dark #main :is(.zltabs,.sk-tabs) button.on{color:#e9dcc0!important;border-bottom-color:#c9a86a!important}
html.dark #main .pvfbtn.on,html.dark #main .pvfbtn[aria-pressed=true]{color:#e9dcc0!important;border-color:#c9a86a!important}
html.dark #main :is(.seg,.vyseg){background:#0f1012!important;border:1px solid #1d1f22;border-radius:10px!important}
html.dark #main :is(.seg,.vyseg) button{color:var(--muted)!important;background:none!important;box-shadow:none!important}
html.dark #main :is(.seg,.vyseg) button.on{background:#202125!important;color:#e9dcc0!important;box-shadow:none!important}
html.dark #main .tvc>svg,html.dark #main .tvc>.tvs{filter:invert(.9) hue-rotate(180deg) saturate(.8);opacity:.9}
html.dark #main .tvm span{background:#0f1012!important;border-color:#1d1f22!important}html.dark #main .tvm b{color:var(--ink)!important}
html.dark #main table th{color:var(--muted)!important;font-weight:500!important}
html.dark #main :is(table td,table th){border-color:#1c1e21!important}
html.dark #main h1{letter-spacing:-.015em}
html.dark #main .tag.ok{background:rgba(79,181,127,.1)!important}

/* Výroba – tabuľa ako skutočná interaktívna/biela tabuľa */
@font-face{font-family:LNMarker;src:url(vendor/fonts/caveat-latin-ext-600-normal.woff2) format('woff2');unicode-range:U+0100-02AF,U+1E00-1EFF;font-weight:600;font-display:swap}
@font-face{font-family:LNMarker;src:url(vendor/fonts/caveat-latin-600-normal.woff2) format('woff2');font-weight:600;font-display:swap}
html body #main .vyw{position:relative!important;margin:4px 0 52px!important;border-radius:0!important;overflow:visible!important;color:#2a2d33;
 background:linear-gradient(115deg,rgba(255,255,255,.6) 0 14%,rgba(255,255,255,0) 14.2% 58%,rgba(255,255,255,.28) 58.2% 61%,rgba(255,255,255,0) 61.2%),linear-gradient(170deg,#fcfcfa 0%,#f2f3f0 55%,#e8eae7 100%)!important;
 border:11px solid #b6bbc1!important;border-image:linear-gradient(145deg,#eceef0,#a2a7ad 28%,#dadde0 52%,#8f949b 78%,#cdd0d4) 1!important;box-shadow:inset 0 0 0 1px rgba(0,0,0,.08),inset 0 2px 6px rgba(0,0,0,.12),inset 0 0 40px rgba(120,130,140,.1),0 0 0 1px #6f747b,0 22px 44px rgba(0,0,0,.55)!important}

html body #main .vyw::after{content:"";position:absolute;left:50%;bottom:-46px;width:420px;max-width:80%;height:34px;transform:translateX(-50%);background:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%22420%22%20height%3D%2234%22%20viewBox%3D%220%200%20420%2034%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22t%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23d7dade%22/%3E%3Cstop%20offset%3D%22.5%22%20stop-color%3D%22%23aeb3b9%22/%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%238b9097%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath%20d%3D%22M4%206h412l-6%2022H10z%22%20fill%3D%22url%28%23t%29%22/%3E%3Cpath%20d%3D%22M4%206h412%22%20stroke%3D%22%23eef0f2%22%20stroke-width%3D%221.5%22/%3E%3Cg%20transform%3D%22translate%2840%204%29%22%3E%3Crect%20width%3D%2270%22%20height%3D%2211%22%20rx%3D%225%22%20fill%3D%22%231f4fa8%22/%3E%3Crect%20x%3D%2258%22%20width%3D%2222%22%20height%3D%2211%22%20rx%3D%223%22%20fill%3D%22%23163a7d%22/%3E%3Crect%20x%3D%222%22%20y%3D%222%22%20width%3D%2250%22%20height%3D%222%22%20rx%3D%221%22%20fill%3D%22%23fff%22%20opacity%3D%22.35%22/%3E%3C/g%3E%3Cg%20transform%3D%22translate%28130%206%29%20rotate%28-3%29%22%3E%3Crect%20width%3D%2266%22%20height%3D%2211%22%20rx%3D%225%22%20fill%3D%22%23c43a2f%22/%3E%3Crect%20x%3D%2254%22%20width%3D%2222%22%20height%3D%2211%22%20rx%3D%223%22%20fill%3D%22%23962a22%22/%3E%3Crect%20x%3D%222%22%20y%3D%222%22%20width%3D%2246%22%20height%3D%222%22%20rx%3D%221%22%20fill%3D%22%23fff%22%20opacity%3D%22.35%22/%3E%3C/g%3E%3Cg%20transform%3D%22translate%28214%204%29%20rotate%282%29%22%3E%3Crect%20width%3D%2268%22%20height%3D%2211%22%20rx%3D%225%22%20fill%3D%22%232f8a4e%22/%3E%3Crect%20x%3D%2256%22%20width%3D%2222%22%20height%3D%2211%22%20rx%3D%223%22%20fill%3D%22%23226a3b%22/%3E%3C/g%3E%3Cg%20transform%3D%22translate%28310%200%29%22%3E%3Crect%20width%3D%2274%22%20height%3D%2216%22%20rx%3D%223%22%20fill%3D%22%232a2c30%22/%3E%3Crect%20y%3D%2212%22%20width%3D%2274%22%20height%3D%226%22%20rx%3D%222%22%20fill%3D%22%237a5a3a%22/%3E%3Crect%20x%3D%224%22%20y%3D%223%22%20width%3D%2266%22%20height%3D%222%22%20fill%3D%22%23fff%22%20opacity%3D%22.12%22/%3E%3C/g%3E%3C/svg%3E") center/contain no-repeat;pointer-events:none;filter:drop-shadow(0 4px 6px rgba(0,0,0,.4))}
html body #main .vyw .vyg{background:transparent}
html body #main .vyw :is(.vyhc,.vywh){background:transparent!important;border-color:rgba(40,60,110,.22)!important}
html body #main .vyw .vywh{border-bottom:2px solid rgba(31,79,168,.35)!important}
html body #main .vyw .vywh b{font-family:LNMarker,'Segoe Print','Comic Sans MS',cursive;font-size:23px;font-weight:600;color:#1f4fa8;letter-spacing:.01em}
html body #main .vyw .vywh.cur b{color:#c43a2f}
html body #main .vyw .vywh span{color:#5b6068;font-family:LNMarker,cursive;font-size:17px}
html body #main .vyw .vywh em{color:#2f8a4e;font-family:LNMarker,cursive;font-size:17px;font-style:normal}
html body #main .vyw .vydl{border-color:rgba(40,60,110,.14)!important;color:#c43a2f}
html body #main .vyw .vydl b{font-family:LNMarker,cursive;font-size:22px;font-weight:600;color:#c43a2f}
html body #main .vyw .vydl.td b{text-decoration:underline wavy rgba(196,58,47,.6);text-underline-offset:4px}
html body #main .vyw .vyd{border-color:rgba(40,60,110,.13)!important;background:transparent!important}
html body #main .vyw .vyd.td{background:rgba(255,228,110,.16)!important}
html body #main .vyw .vyd.past{opacity:.62}
html body #main .vyw .vyd.ov{background:rgba(31,79,168,.07)!important}
html body #main .vyw .vydh span{color:#7a7f87}
html body #main .vyw .vyadd{color:#1f4fa8}
html body #main .vyw .vyln{border-color:rgba(40,60,110,.15)!important}
html body #main .vyw .vyk{background:#fffef9!important;color:#25282d!important;border:0!important;border-left:4px solid var(--cc)!important;border-radius:3px!important;padding:9px 8px 7px 9px!important;box-shadow:0 1px 1.5px rgba(0,0,0,.2),0 4px 8px rgba(0,0,0,.08)!important;transform:rotate(-.35deg)}
html body #main .vyw .vyd .vyk:nth-child(even){transform:rotate(.3deg)}
html body #main .vyw .vyk:hover{transform:rotate(0) translateY(-1px);box-shadow:0 2px 3px rgba(0,0,0,.22),0 8px 16px rgba(0,0,0,.12)!important}
html body #main .vyw .vyk::before{content:"";position:absolute;top:-5px;left:50%;width:11px;height:11px;margin-left:-5.5px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff 0 12%,var(--cc) 40%,color-mix(in srgb,var(--cc) 70%,#000) 100%);box-shadow:0 1px 2px rgba(0,0,0,.35);z-index:2}
html body #main .vyw .vyk *{color:inherit}
html body #main .vyw .vyk .vylate{color:#fff!important}
html body #main .vyw .vyk :is(small,.vysm,span:not(.vyt):not(.vyst)){color:#5d626a}
html body #main .vyw .vyst{border-color:rgba(0,0,0,.14)!important;color:#5d626a!important;background:transparent!important}
html body #main .vyw .vysum{font-family:LNMarker,cursive;font-size:17px;color:#2f8a4e;text-align:right}
html body #main .vyw .vyev{background:color-mix(in srgb,var(--ec) 34%,#fff)!important;border:0!important;border-radius:2px!important;box-shadow:0 1px 2px rgba(0,0,0,.15);opacity:.92}
html body #main .vyw .vyev span{color:#2a2d33!important;font-weight:600}
html body #main .vyw .vyhon{color:#7a7f87}
html body #main .vyw .vyempty{color:#4a4f57}
html body #main .vyw .vyempty b{font-family:LNMarker,cursive;font-size:24px;color:#1f4fa8}
html body #main .vyw .vycap{background:rgba(0,0,0,.08)!important}
`;document.head.appendChild(css)})();
