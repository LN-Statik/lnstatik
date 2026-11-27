/* LNStatik – výpočty cez Excel v OneDrive (fáza 1: test).
   Otvorenie: app.lnstatik.sk/#excel
   Postup: šablóna z 3_Template → kópia do 3_Template/_vypocty → zápis vstupov do pomenovaných buniek
   → prepočet v Excel Online → PDF z OneDrive (rovnaká tlač ako Excel). Vzorce nikdy neopustia OneDrive. */
(function(){
const TPL='3_Template/Kotvenie ETICS steny.xlsx';
const OUT='3_Template/_vypocty';
const FIELDS=[['objekt','Objekt'],['akcia','Akcia'],['b','b – šírka objektu [m]'],['d','d – hĺbka objektu [m]'],['h','h – výška objektu [m]']];
const RESULTS=['n_A1','n_B1','n_A2','n_B2','ok_all','chyb'];
let busy=false,tplId=null,pdfUrl=null;
const $=s=>document.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const G=(p,o)=>AUTH.graph(p,o);
const J=async r=>{if(!r.ok){let t='';try{t=(await r.json()).error.message}catch(e){t=r.statusText}throw new Error(r.status+' '+t)}return r.status===204?null:r.json()};
const wb=(id,s)=>`/me/drive/items/${id}/workbook`+s;
const nm=n=>`/names/${encodeURIComponent(n)}/range`;

function css(){if($('#xl-css'))return;const s=document.createElement('style');s.id='xl-css';s.textContent=`
#xl{position:fixed;inset:0;z-index:9999;background:#F6F7F8;color:#1F2328;font:14px/1.4 Geist,system-ui,sans-serif;display:grid;grid-template-columns:340px 1fr}
#xl aside{border-right:1px solid #D9DCE0;padding:18px 18px 24px;overflow:auto;background:#fff}
#xl h1{font-size:17px;margin:0 0 2px;font-weight:600}#xl .sub{color:#6B7280;font-size:12px;margin-bottom:16px}
#xl table{width:100%;border-collapse:collapse;font-size:13px}#xl td{padding:3px 0;vertical-align:middle}
#xl td:first-child{color:#4B5563;padding-right:8px}#xl input{width:100%;box-sizing:border-box;border:1px solid #C9CDD2;background:#FFF9DB;padding:3px 6px;font:inherit;border-radius:2px}
#xl input:focus{outline:2px solid #2B6CB0;outline-offset:-1px}
#xl button{margin-top:14px;width:100%;padding:8px;border:0;border-radius:3px;background:#1F2328;color:#fff;font:inherit;font-weight:600;cursor:pointer}
#xl button[disabled]{opacity:.5;cursor:wait}#xl .ghost{background:#E5E7EB;color:#1F2328;font-weight:500}
#xl .log{margin-top:16px;font:12px/1.5 ui-monospace,Consolas,monospace;color:#374151;white-space:pre-wrap}
#xl .res td:last-child{text-align:right;font-variant-numeric:tabular-nums;font-weight:600}
#xl .err{color:#B42318}#xl .res a{color:#2B6CB0;font-weight:500;margin-left:4px}#xl main{display:flex;align-items:center;justify-content:center;color:#9CA3AF}
#xl iframe{width:100%;height:100%;border:0;background:#525659}#xl .x{position:absolute;top:10px;right:14px;text-decoration:none;color:#6B7280;font-size:13px}
@media(max-width:800px){#xl{grid-template-columns:1fr;grid-template-rows:auto 70vh}}`;document.head.appendChild(s)}

function log(t,cls){const l=$('#xl-log');if(l)l.insertAdjacentHTML('beforeend',`<div class="${cls||''}">${esc(t)}</div>`)}

async function open(){
  css();if($('#xl'))return;
  const d=document.createElement('div');d.id='xl';
  d.innerHTML=`<aside><h1>Kotvenie ETICS – steny</h1><div class="sub">Test výpočtu cez Excel v OneDrive</div>
   <table>${FIELDS.map(([k,l])=>`<tr><td>${l}</td><td><input data-n="${k}"></td></tr>`).join('')}</table>
   <button id="xl-go" disabled>Prepočítať a vytvoriť PDF</button>
   <button id="xl-diag" class="ghost">Diagnostika súborov</button>
   <table class="res" id="xl-res" style="margin-top:14px"></table>
   <div class="log" id="xl-log"></div></aside><main id="xl-main">PDF sa zobrazí tu</main><a class="x" href="#">Zavrieť ✕</a>`;
  document.body.appendChild(d);
  d.querySelector('.x').onclick=e=>{e.preventDefault();close();history.replaceState(null,'',location.pathname)};
  $('#xl-go').onclick=run;$('#xl-diag').onclick=diag;
  try{
    log('Hľadám šablónu…');const t0=performance.now();
    const it=await AUTH.item(TPL);if(!it)throw new Error('Šablóna nenájdená: '+TPL);tplId=it.id;
    // načítaj aktuálne hodnoty zo šablóny (len čítanie, bez relácie)
    for(const [k] of FIELDS){const r=await J(await G(wb(tplId,nm(k))+'?$select=values'));const i=d.querySelector(`[data-n="${k}"]`);if(i)i.value=r.values[0][0]}
    log(`Šablóna načítaná (${((performance.now()-t0)/1000).toFixed(1)} s)`);$('#xl-go').disabled=false;
  }catch(e){log('Chyba: '+e.message,'err');console.error(e)}
}
function close(){const d=$('#xl');if(d)d.remove();if(pdfUrl){URL.revokeObjectURL(pdfUrl);pdfUrl=null}}

async function run(){
  if(busy)return;busy=true;const btn=$('#xl-go');btn.disabled=true;$('#xl-log').innerHTML='';$('#xl-res').innerHTML='';
  const T=performance.now(),dt=()=>((performance.now()-T)/1000).toFixed(1)+' s';
  try{
    // 1) kópia šablóny
    await AUTH.mkdir(OUT);
    const stamp=new Date().toISOString().slice(0,19).replace(/[:T]/g,'-');
    const name=`ETICS steny ${stamp}.xlsx`;
    const blob=await (await G(`/me/drive/items/${tplId}/content`)).blob();
    const up=await AUTH.putFile(`${OUT}/${name}`,blob,'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    const f=await AUTH.item(`${OUT}/${name}`);if(!f)throw new Error('Kópia sa nevytvorila');
    log(`1. Kópia vytvorená – ${dt()}`);
    // 2) relácia + zápis vstupov
    const ses=await J(await G(wb(f.id,'/createSession'),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({persistChanges:true})}));
    const H={'Content-Type':'application/json','workbook-session-id':ses.id};
    for(const i of document.querySelectorAll('#xl [data-n]')){const v=i.value.trim();const num=v!==''&&!isNaN(v.replace(',','.'));
      await J(await G(wb(f.id,nm(i.dataset.n)),{method:'PATCH',headers:H,body:JSON.stringify({values:[[num?Number(v.replace(',','.')):v]]})}))}
    log(`2. Vstupy zapísané – ${dt()}`);
    // 3) prepočet + výsledky
    await J(await G(wb(f.id,'/application/calculate'),{method:'POST',headers:H,body:JSON.stringify({calculationType:'Full'})}));
    const res=[];for(const k of RESULTS){try{const r=await J(await G(wb(f.id,nm(k))+'?$select=values,text',{headers:H}));res.push([k,r.text[0][0]])}catch(e){res.push([k,'?'])}}
    $('#xl-res').innerHTML=res.map(([k,v])=>`<tr><td>${esc(k)}</td><td>${esc(v)}</td></tr>`).join('');
    // tlač = len výpočtový hárok (Excel tlačí aktívny hárok; konverzia OneDrive tlačí všetky viditeľné)
    await J(await G(wb(f.id,`/worksheets/${encodeURIComponent('Podklady')}`),{method:'PATCH',headers:H,body:JSON.stringify({visibility:'Hidden'})}));
    await G(wb(f.id,'/closeSession'),{method:'POST',headers:H});
    log(`3. Prepočítané v Exceli – ${dt()}`);
    // 4) PDF (OneDrive konverzia = tlač Excelu); po uložení relácie chvíľu trvá, kým sa súbor zapíše
    let pdf=null;for(let a=0;a<6&&!pdf;a++){if(a)await new Promise(r=>setTimeout(r,2500));
      const r=await G(`/me/drive/items/${f.id}/content?format=pdf`);if(r.ok)pdf=await r.blob();else log(`   PDF ešte nie je pripravené (${r.status}), skúšam znova…`)}
    if(!pdf)throw new Error('PDF sa nepodarilo vytvoriť');
    log(`4. PDF hotové – ${dt()}  (${Math.round(pdf.size/1024)} kB)`);
    if(pdfUrl)URL.revokeObjectURL(pdfUrl);pdfUrl=URL.createObjectURL(new Blob([pdf],{type:'application/pdf'}));
    $('#xl-main').innerHTML=`<iframe src="${pdfUrl}"></iframe>`;
    log(`Súbor: ${OUT}/${name}`);
  }catch(e){log('Chyba: '+e.message,'err');console.error(e)}
  busy=false;btn.disabled=false;
}

const DIAG=[['Šablóna (pôvodná)',TPL],['1 – bez kamery','3_Template/_diag/1_bez_kamery.xlsx'],['2 – bez vodoznaku','3_Template/_diag/2_bez_vodoznaku.xlsx'],['3 – bez oboch','3_Template/_diag/3_bez_oboch.xlsx']];
async function showPdf(id,label){const T=performance.now();$('#xl-main').innerHTML='Vytváram PDF…';
  const r=await G(`/me/drive/items/${id}/content?format=pdf`);if(!r.ok){$('#xl-main').textContent='PDF chyba '+r.status;return}
  const b=await r.blob();if(pdfUrl)URL.revokeObjectURL(pdfUrl);pdfUrl=URL.createObjectURL(new Blob([b],{type:'application/pdf'}));
  $('#xl-main').innerHTML=`<iframe src="${pdfUrl}"></iframe>`;log(`PDF ${label}: ${((performance.now()-T)/1000).toFixed(1)} s`)}
async function diag(){
  if(busy)return;busy=true;$('#xl-log').innerHTML='';const res=$('#xl-res');res.innerHTML='<tr><td colspan="2"><b>Úprava s uložením (Excel Online)</b></td></tr>';
  await AUTH.mkdir('3_Template/_diag/_kopie');
  for(const [label,path0] of DIAG){let st='',path=path0;try{const src=await AUTH.item(path0);if(!src)throw new Error('súbor nenájdený');
      // úprava s uložením – na kópii, aby sa originál nezmenil
      path='3_Template/_diag/_kopie/'+path0.split('/').pop();const bl=await (await G(`/me/drive/items/${src.id}/content`)).blob();
      await AUTH.putFile(path,bl,'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
      const it=await AUTH.item(path);
      const ses=await J(await G(wb(it.id,'/createSession'),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({persistChanges:true})}));
      const H={'Content-Type':'application/json','workbook-session-id':ses.id};
      await J(await G(wb(it.id,nm('h')),{method:'PATCH',headers:H,body:JSON.stringify({values:[[15]]})}));
      const r=await J(await G(wb(it.id,nm('n_A1'))+'?$select=text',{headers:H}));
      await G(wb(it.id,'/closeSession'),{method:'POST',headers:H});st=`✔ ide (n=${r.text[0][0]})`;
      res.insertAdjacentHTML('beforeend',`<tr><td>${esc(label)}</td><td>${esc(st)} <a href="#" data-pdf="${it.id}" data-l="${esc(label)}">PDF</a></td></tr>`)}
    catch(e){res.insertAdjacentHTML('beforeend',`<tr><td>${esc(label)}</td><td class="err">✘ ${esc(String(e.message).slice(0,40))}</td></tr>`);
      try{const it=await AUTH.item(path);if(it)res.lastElementChild.lastElementChild.insertAdjacentHTML('beforeend',` <a href="#" data-pdf="${it.id}" data-l="${esc(label)}">PDF</a>`)}catch(x){}}}
  res.querySelectorAll('[data-pdf]').forEach(a=>a.onclick=e=>{e.preventDefault();showPdf(a.dataset.pdf,a.dataset.l)});
  busy=false}

function check(){if(location.hash!=='#excel'){close();return}
  if(!window.AUTH||!AUTH.ok||!AUTH.graph||!AUTH.fsOk||!AUTH.fsOk()){setTimeout(check,400);return}open()}
addEventListener('hashchange',check);addEventListener('load',check);
})();
