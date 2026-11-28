/* LNStatik – Cenová ponuka: údaje pre návrh, poznámka pre projektanta, podklady a nacenenie (náhrada Excelu CP_SK / CP_HU).
   Dáta sú v CP položke ako p.q = {d:{údaje strechy}, pnote, it:{položky}, ...}. Výstup (ponuka, objednávka) ide v jazyku trhu CP. */
(function(){
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const num=v=>{if(v===''||v==null)return NaN;const n=parseFloat(String(v).replace(/\s/g,'').replace(',','.'));return n};
const nz=v=>{const n=num(v);return isNaN(n)?0:n};
const c5=x=>Math.ceil(Math.round(x*1000)/1000/5)*5;            // CEILING(x,5)
const mr5=x=>Math.round(x/5)*5;                                 // MROUND(x,5)
const eur=(x,lg)=>{const neg=x<0;const [i,d]=Math.abs(Math.round(x*100)/100).toFixed(2).split('.');return (neg?'−':'')+i.replace(/\B(?=(\d{3})+(?!\d))/g,lg==='hu'?'.':'\u00a0')+','+d+' €'};
const eur0=x=>Math.round(x).toLocaleString('sk-SK')+' €';
const fmtN=(x,d)=>(Math.round(x*Math.pow(10,d||0))/Math.pow(10,d||0)).toLocaleString('sk-SK');
const can=k=>!window.AUTH||!AUTH.srv||AUTH.can(k);
const UI=()=>window.LANG==='hu'?2:1;
const lgOf=p=>p&&p.mk==='hu'?'hu':'sk';
const today=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
const dfmt=(s,lg)=>{if(!s)return '';const d=new Date(s+'T12:00');const p=n=>String(n).padStart(2,'0');return lg==='hu'?`${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())}`:`${p(d.getDate())}.${p(d.getMonth()+1)}.${d.getFullYear()}`};
const addDays=(s,n)=>{const d=new Date(s+'T12:00');d.setDate(d.getDate()+n);const p=x=>String(x).padStart(2,'0');return `${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())}`};

// ---------- číselníky (kľúč, SK, HU) ----------
const OPT={
  tvar:[['valba','valba','konty'],['sedlo','sedlo','nyereg'],['pult','pult','félnyereg'],['stan','stan','sátor'],['plocha','plochá','lapos'],['kombi','kombinovaná','kombinált'],['ine','iná','egyéb']],
  rimsa:[['spodny','spodný pás','dobozolt, vízszintes (nem látszó)'],['horny','horný pás','csüngő (ferde)'],['atika','atika','attika'],['statika','podľa statiky','statikai méretezés alapján']],
  horny:[['skridla','škridla (65 kg/m²)','cserép (65 kg/m²)'],['plech','plech (20 kg/m²)','fémlemez (20 kg/m²)'],['folia','fólia (20 kg/m²)','fólia (20 kg/m²)'],['strk','štrk (150 kg/m²)','kavics (150 kg/m²)'],['sendvic','sendvičový panel (30 kg/m²)','szendvicspanel (30 kg/m²)'],['ine','iné','egyéb']],
  spodny:[['s43','strop (43 kg/m²)','mennyezet (43 kg/m²)'],['s50','strop (50 kg/m²)','mennyezet (50 kg/m²)'],['nie','bez stropu','födém nélkül'],['ine','iné','egyéb']],
  an:[['nie','nie','nem'],['ano','áno','igen']],
  stit:[['valba','bez štítu','nincs oromfal'],['mur','murovaný štít','falazott oromfal'],['vaz','štítový väzník','oromfali tartó']],
  vyuz:[['povala','nevyužívaná povala','nem hasznosított padlástér'],['podkrovie','obytné podkrovie','beépített tetőtér']],
  deb:[['d25','Debnenie – dosky 25/100-150','Deszkázat 25/150',25],['d22','Debnenie – dosky 22/100-150','Deszkázat 22/150',22],['o15','Debnenie (OSB 3) 15 mm','Deszkázat (OSB 3) 15 mm',15],['o20','Debnenie (OSB 3) 20 mm','Deszkázat (OSB 3) 20 mm',20],['o25','Debnenie (OSB 3) 25 mm','Deszkázat (OSB 3) 25 mm',25]]
};
const ol=(k,v,lg)=>{const o=(OPT[k]||[]).find(x=>x[0]===v);return o?o[lg==='hu'?2:1]:''};

// časť 1 – údaje nevyhnutné pre návrh (* = povinné)
const DF=[
  {g:'Stavba',f:[['nazov','Názov stavby','t',1],['miesto','Miesto stavby','t',1],['parc','Parcelné číslo','t'],['rozmery','Pôdorysné rozmery (d × š)','t',0,'m']]},
  {g:'Geometria strechy',f:[['tvar','Tvar strechy','s',1],['sklon','Sklon strechy','n',1,'°'],['plocha','Pôdorysná plocha','n',1,'m²'],['vylozenie','Vyloženie od múru','n',1,'mm'],['rimsa','Tvar rímsy','s',1],['zsirka','Zaťažovacia šírka nosníkov','n',0,'mm','podľa statiky'],['stit','Štíty','s'],['vyuz','Priestor pod strechou','s']]},
  {g:'Zaťaženie',f:[['horny','Horný pás (krytina)','s',1],['hornyT','Krytina – popis','t'],['spodny','Spodný pás (strop)','s',1],['vietor','Vietor','n',0,'kg/m²','podľa miesta stavby'],['sneh','Sneh','n',0,'kg/m²','podľa miesta stavby'],['ulozny','Úložný priestor','s',1,'','','an'],['fv','Fotovoltika','s',1,'','','an'],['zine','Iné zaťaženie (technika, VZT…)','t']]}
];
const REQ=DF.flatMap(g=>g.f.filter(f=>f[3]===1).map(f=>f[0]));
const dget=(p,k)=>{const d=(p.q||{}).d||{};if(d[k]!==undefined&&d[k]!=='')return d[k];if(k==='nazov')return p.title||'';if(k==='miesto')return p.place||'';return ''};
const missing=p=>REQ.filter(k=>{const v=dget(p,k);return v===''||v==null});

// ---------- cenník (predvolené jednotkové ceny podľa trhu; admin ich mení v Šablónach → tsettings.cpPrice) ----------
const PRICE0={sk:{krov:25,ulozny:100,fvm2:1,bsh:1000,kvh:800,laty:0.6,deb:515,stit:28,podb:25,mont:6.5,mfol:3,mdeb:6.5,mstit:5,mopl:2,mkryt:1,doprava:1.8,zeriav:50,lerak:150},
              hu:{krov:28,ulozny:100,fvm2:1,bsh:1000,kvh:800,laty:0.6,deb:515,stit:28,podb:25,mont:8.5,mfol:3,mdeb:6.5,mstit:5,mopl:2,mkryt:1,doprava:2.2,zeriav:50,lerak:150}};
const PL=[['krov','Krov z väzníkov','€/m²'],['ulozny','Prirážka úložný priestor','€ paušál'],['fvm2','Prirážka fotovoltika','€/m²'],['bsh','BSH lepený hranol','€/m³'],['kvh','KVH hranol','€/m³'],['laty','Strešné laty 40/50','€/m'],['deb','Debnenie','€/m³'],['stit','Opláštenie štítového väzníka','€/m²'],['podb','Podbitie OSB 3','€/ks'],['mont','Montáž väzníkov (aj BSH/KVH)','€/m² · €/m'],['mfol','Montáž fólie a latovania','€/m²'],['mdeb','Montáž debnenia','€/m²'],['mstit','Montáž štítovej steny','€/m²'],['mopl','Montáž opláštenia','€/m²'],['mkryt','Montáž krytiny','€/m²'],['doprava','Doprava','€/km'],['zeriav','Autožeriav','€/h'],['lerak','Vykládka','€ paušál']];
const tset=()=>S.items.tsettings||{};
const priceOf=(lg,k)=>{const c=(tset().cpPrice||{})[lg]||{};return c[k]!=null&&c[k]!==''?+c[k]:PRICE0[lg][k]};
const BSH=[280,320,360,400,440,480],KVH=[[120,280],[140,140],[140,200],[140,240]];

// ---------- položky nacenenia ----------
// cat: MAT/PR; def: predvolený stav (in = v cene, opt = opcionálne, nie = uviesť „nie“, off = nepoužiť)
const IT=[
  {k:'krov',cat:'MAT',def:'in',sk:'Certifikovaný krov z priehradových väzníkov',hu:'Minőségtanúsított szeglemezes tetőszerkezet',
   sub:{sk:['- Nosníky z triedeného, sušeného, hobľovaného a moreného reziva C24 vr. statického výpočtu','- Pomúrnica z hobľovaného reziva, stuženie a zavetrenie vr. spojovacieho materiálu'],hu:['- Statikailag méretezett, C24 szilárdsági osztályú, gyalult, műszárított, védőszerrel kezelt faanyagból','- Talpszelemen, gyalult, műszárított; kötő- és rögzítőelemek; merevítés és szélrács']},
   unit:'m²',pk:'krov',q:c=>c.pl},
  {k:'bsh',cat:'MAT',def:'off',sk:'BSH lepený hranol',hu:'BSH rétegragasztott tartó',unit:'m',pk:'bsh',lens:'bsh'},
  {k:'kvh',cat:'MAT',def:'off',sk:'KVH konštrukčný hranol',hu:'KVH hossztoldott gerenda',unit:'m',pk:'kvh',lens:'kvh'},
  {k:'laty',cat:'MAT',def:'opt',sk:'Strešné laty 40/50',hu:'Cserép- és ellenléc anyagdíja, 40/50, impregnált',unit:'m',pk:'laty',q:c=>mr5(c.ps*5.8)},
  {k:'deb',cat:'MAT',def:'off',sk:'Debnenie',hu:'Deszkázat',unit:'m²',pk:'deb',q:c=>Math.round(c.ps*10)/10,deb:1},
  {k:'stit',cat:'MAT',def:'off',sk:'Opláštenie štítového väzníka',hu:'Oromfali tartók borítása OSB-vel',unit:'m²',pk:'stit',q:()=>0},
  {k:'podb',cat:'MAT',def:'off',sk:'Opláštenie podbitia (OSB 3)',hu:'Eresz borítása (OSB 3)',unit:'m²',pk:'podb',q:()=>0},
  {k:'kryt',cat:'MAT',def:'off',sk:'Strešná krytina',hu:'Tetőhéjazat',unit:'kpl',pk:null,q:()=>1,typ:1},
  {k:'odkv',cat:'MAT',def:'off',sk:'Odkvapový systém',hu:'Ereszcsatorna rendszer',unit:'kpl',pk:null,q:()=>1,typ:1},
  {k:'spoj',cat:'MAT',def:'off',sk:'Spojovací materiál',hu:'Kötő- és rögzítőelemek',unit:'kpl',pk:null,q:()=>1},
  {k:'mont',cat:'PR',def:'in',sk:'Montáž väzníkovej konštrukcie',hu:'Tetőszerkezet helyszíni szerelése szélmerevítéssel',unit:'m²',pk:'mont',q:c=>c.pl},
  {k:'mfol',cat:'PR',def:'off',sk:'Montáž fólie a strešného latovania',hu:'Tető fóliázása és lécezése',unit:'m²',pk:'mfol',q:c=>Math.ceil(c.ps)},
  {k:'mdeb',cat:'PR',def:'off',sk:'Montáž debnenia',hu:'Deszkázat szerelése',unit:'m²',pk:'mdeb',q:c=>Math.ceil(c.ps)},
  {k:'mstit',cat:'PR',def:'off',sk:'Montáž štítovej steny',hu:'Oromfal szerelése',unit:'m²',pk:'mstit',q:c=>c.stitM2},
  {k:'mopl',cat:'PR',def:'off',sk:'Montáž opláštenia',hu:'Borítás szerelése',unit:'m²',pk:'mopl',q:c=>c.podbM2},
  {k:'mkryt',cat:'PR',def:'off',sk:'Montáž strešnej krytiny',hu:'Tetőhéjazat szerelése',unit:'m²',pk:'mkryt',q:c=>Math.ceil(c.ps)},
  {k:'modk',cat:'PR',def:'off',sk:'Montáž odkvapového systému',hu:'Ereszcsatorna rendszer felszerelése',unit:'kpl',pk:null,q:()=>1},
  {k:'mine',cat:'PR',def:'off',sk:'Montáž',hu:'Szerelés',unit:'kpl',pk:null,q:()=>1,typ:1},
  {k:'doprava',cat:'PR',def:'in',sk:'Doprava',hu:'Szállítás, nyerges vontatóval 13,5 m-ig',unit:'km',pk:'doprava',q:c=>c.km},
  {k:'lerak',cat:'PR',def:'off',sk:'Vykládka',hu:'Lerakodás',unit:'kpl',pk:'lerak',q:()=>1},
  {k:'zeriav',cat:'PR',def:'opt',sk:'Autožeriav (v prípade prístupu kamióna vedľa objektu) – rameno 16 m',hu:'Daruzás (amennyiben megközelíthető az épület) – saját hidraulikus karral',unit:'h',pk:'zeriav',q:()=>2,min:100}
];

// ---------- výpočet ----------
function calc(p){const Q=p.q||{},lg=lgOf(p),d=Q.d||{},I=Q.it||{};
  const pl=nz(dget(p,'plocha')),sk=nz(dget(p,'sklon'));const ps=sk>0&&sk<89?pl/Math.cos(sk*Math.PI/180):pl;
  const c={pl,ps,km:nz(Q.km),stitM2:nz((I.stit||{}).qty),podbM2:nz((I.podb||{}).qty),bk:0};
  const rows={};let mat=0,pr=0,opt=0;
  const lensOf=(k)=>{const L=(I[k]||{}).len||{};if(k==='bsh')return BSH.map(h=>({n:`140/${h}`,m:nz(L[h]),v:0.14*h/1000*nz(L[h])}));return KVH.map(([b,h])=>({n:`${b}/${h}`,m:nz(L[b+'x'+h]),v:b/1000*h/1000*nz(L[b+'x'+h])}))};
  IT.forEach(t=>{const s=I[t.k]||{},st=s.st||t.def;let auto=0,qty=0,price=s.price!==undefined&&s.price!==''?nz(s.price):(t.pk?priceOf(lg,t.pk):0),base=0,label=t[lg],extra='';
    if(t.lens){const L=lensOf(t.k);qty=L.reduce((a,x)=>a+x.m,0);const vol=L.reduce((a,x)=>a+x.v,0);base=c5(vol*price);auto=qty;extra=vol;label=qty?`${t[lg]}, ${fmtN(qty,1)} m`:t[lg];if(st==='in'||st==='opt')c.bk+=qty}
    else{auto=t.q?t.q(c):0;qty=s.qty!==undefined&&s.qty!==''?nz(s.qty):auto;
      if(t.k==='krov'){base=c5(qty*price)+(dget(p,'ulozny')==='ano'?c5(priceOf(lg,'ulozny')):0)+(dget(p,'fv')==='ano'?c5(pl*priceOf(lg,'fvm2')):0)}
      else if(t.deb){const ty=OPT.deb.find(x=>x[0]===(s.ty||'d25'))||OPT.deb[0];const m3=qty*ty[3]/1000*1.2;base=c5(m3*price);extra=m3;label=ty[lg==='hu'?2:1]}
      else if(t.k==='podb'){const ks=Math.ceil(qty/3.125);base=c5(ks*price);extra=ks}
      else if(t.k==='laty'){base=c5(qty*price);label=qty?`${t[lg]}, ${fmtN(qty)} m`:t[lg]}
      else if(t.k==='doprava'){base=c5(c5(qty)*price*2)}
      else if(t.k==='mont'){base=c5(qty*price)+(c.bk?c5(c.bk*price):0)}
      else base=c5(qty*price);
      if(t.min&&base>0&&base<t.min)base=t.min}
    if(t.typ&&s.typ)label=`${t[lg]}, ${s.typ}`;if(s.label)label=s.label;
    const man=s.man!==undefined&&s.man!=='';const amt=Math.ceil((man?nz(s.man):base)+nz(s.add)-nz(s.disc));
    rows[t.k]={t,st,qty,auto,price,base,amt,label,extra,man,sub:t.sub?t.sub[lg]:null};
    if(st==='in'){if(t.cat==='MAT')mat+=amt;else pr+=amt}else if(st==='opt')opt+=amt});
  const sub=mat+pr,dE=nz(Q.disc),dP=nz(Q.discP),disc=dE+sub*dP/100,net=sub-disc,vat=Q.vat!==undefined&&Q.vat!==''?nz(Q.vat):(lg==='hu'?27:23),vatA=net*vat/100;
  return {lg,c,rows,mat,pr,sub,disc,dP,net,vat,vatA,gross:net+vatA,opt}}

// náklady krovu (hárok NÁKLADY): rezivo, plechy, výroba → odporúčaná jednotková cena
const CX={I:[8,1000],II:[6.5,800],III:[5,600]};
function cost(p){const K=(p.q||{}).cost||{},pl=nz(dget(p,'plocha'));const cx=CX[K.cx||'I']||CX.I;
  const rez=nz(K.rez),str=K.str!==undefined&&K.str!==''?nz(K.str):12.5,rc=K.rc!==undefined&&K.rc!==''?nz(K.rc):355,ks=nz(K.ks),kg=nz(K.kg),kc=K.kc!==undefined&&K.kc!==''?nz(K.kc):4,pom=nz(K.pom);
  const reziv=rez*(1+str/100)*rc,plech=kg*kc,pomoc=rez*0.15*300,pomur=pom*0.045*0.145*rc,spoj=Math.ceil(pl*0.85/10)*10,mat=reziv+plech+pomoc+pomur+spoj;
  const hp=Math.ceil(rez/(cx[0]/8))+1,hl=Math.ceil(ks/(cx[1]/8)/2)*2+1;const proj=pl*1.15,vyr=(2*hp+6*hl)*15.5,prace=proj+vyr,spolu=mat+prace;
  const rez6=K.rez6!==undefined&&K.rez6!==''?nz(K.rez6):6,zisk=K.zisk!==undefined&&K.zisk!==''?nz(K.zisk):6;const fin=spolu*(1+rez6/100)*(1+zisk/100);
  return {ok:rez>0&&pl>0,reziv,plech,pomoc,pomur,spoj,mat,proj,vyr,hp:2*hp,hl:6*hl,prace,spolu,fin,m2:pl?fin/pl:0}}

// ---------- ukladanie bez prekreslenia (aby sa nestrácal kurzor) ----------
const T={};
function persist(id){clearTimeout(T[id]);T[id]=setTimeout(()=>{const c=JSON.parse(JSON.stringify(S.items[id]||{}));delete c.id;if(typeof col!=='undefined'&&col)(Q[id]=(Q[id]||Promise.resolve()).then(()=>col.doc(id).set(c))).catch(()=>toast('Uloženie zlyhalo. Skús to znova.'))},500)}
function setPath(id,path,val){const o=JSON.parse(JSON.stringify(S.items[id]));o.q=o.q||{};let x=o.q;const P=path.split('.');P.slice(0,-1).forEach(k=>{x[k]=x[k]&&typeof x[k]==='object'?x[k]:{};x=x[k]});x[P[P.length-1]]=val;
  if(path==='d.miesto')o.place=val;S.items[id]=o;persist(id)}
const getPath=(p,path)=>path.split('.').reduce((a,k)=>a&&a[k],p.q||{});

// ---------- HTML editora ----------
const ed=p=>can('cp.edit');
const inp=(path,v,o={})=>`<input data-f="${path}" value="${esc(v)}"${o.ph?` placeholder="${esc(o.ph)}"`:''}${o.n?' inputmode="decimal"':''}${o.cls?` class="${o.cls}"`:''}${o.dis?' disabled':''}>`;
const selO=(path,k,v,o={})=>`<select data-f="${path}"${o.re?' data-re="1"':''}${o.dis?' disabled':''}><option value=""${!v?' selected':''}>—</option>${(OPT[k]||[]).map(x=>`<option value="${x[0]}"${x[0]===v?' selected':''} data-notr>${esc(x[UI()])}</option>`).join('')}</select>`;

function part1(id,p){const dis=!ed(p),miss=missing(p),show=S.cpqMiss===id;
  return `<section class="cpq-s" id="cpq1"><header><span class="cpq-n">1</span><div><h3>Údaje pre návrh</h3><small>Vypĺňa sa vždy – aj keď sa návrh nerobí.</small></div><span class="pjsp"></span><span class="cpq-st ${miss.length?'w':'ok'}" data-c="miss">${miss.length?`Chýba ${miss.length} z ${REQ.length}`:'Kompletné'}</span></header>
    <div class="cpq-dg">${DF.map(g=>`<div class="cpq-g"><h4>${g.g}</h4>${g.f.map(([k,l,ty,req,unit,ph,ok])=>{const v=dget(p,k);const bad=show&&req&&(v===''||v==null);
      if(k==='hornyT'&&dget(p,'horny')!=='ine')return '';
      const ctl=ty==='s'?selO('d.'+k,ok||k,v,{dis,re:k==='horny'}):inp('d.'+k,v,{ph:ph||'',n:ty==='n',dis});
      return `<label class="cpq-f${bad?' bad':''}" data-k="${k}"><span>${l}${req?'<i>*</i>':''}</span><div class="cpq-c">${ctl}${unit?`<em>${unit}</em>`:''}</div></label>`}).join('')}</div>`).join('')}</div>
    <div class="cpq-calc" data-c="geo">${geoTxt(p)}</div></section>`}
const geoTxt=p=>{const c=calc(p).c;return c.pl?`Plocha v sklone <b>${fmtN(c.ps,1)} m²</b> · laty cca <b>${fmtN(mr5(c.ps*5.8))} m</b>`:'Po zadaní plochy a sklonu sa dopočíta plocha v sklone a laty.'};

function part2(id,p){const v=(p.q||{}).pnote||'';return `<section class="cpq-s"><header><span class="cpq-n">2</span><div><h3>Poznámka pre projektanta</h3><small>Nepovinné – čo má projektant vedieť nad rámec údajov.</small></div></header>
  <textarea data-f="pnote" rows="3" placeholder="napr. investor chce strop v podkroví na výšku 2,6 m, pozor na komín v strede…"${ed(p)?'':' disabled'}>${esc(v)}</textarea></section>`}

function part3(id,p){setTimeout(()=>docs(id),0);return `<section class="cpq-s"><header><span class="cpq-n">3</span><div><h3>Podklady</h3><small>Výkresy, pôdorysy, rezy a fotky od zákazníka – ukladajú sa do priečinka Podklady v OneDrive.</small></div><span class="pjsp"></span>${can('files.upload')?`<label class="btn sm">Nahrať súbory<input type="file" multiple hidden onchange="CPQ.up('${id}',this.files);this.value=''"></label>`:''}</header>
  <div class="cpq-fs" id="cpqFs" ondragover="event.preventDefault();this.classList.add('drag')" ondragleave="this.classList.remove('drag')" ondrop="event.preventDefault();this.classList.remove('drag');CPQ.up('${id}',event.dataTransfer.files)"><p class="dim">Načítavam…</p></div></section>`}
const pdir=p=>pFolder(p)+'/Podklady';
async function docs(id){const b=document.getElementById('cpqFs'),p=S.items[id];if(!b||!p)return;if(!(typeof pFs==='function'&&pFs())){b.innerHTML='<p class="dim">OneDrive nie je pripojený.</p>';return}
  try{const it=await AUTH.listDir(pdir(p));const b2=document.getElementById('cpqFs');if(!b2)return;const f=(it||[]).filter(x=>x.file).sort((a,b)=>a.name.localeCompare(b.name,'sk'));
    b2.innerHTML=f.length?`<div class="pjfl">${f.map(x=>`<a class="pjfi" href="#" onclick="event.preventDefault();AUTH.openFile('${esc(pdir(p).replace(/'/g,"\\'"))}/${esc(x.name.replace(/'/g,"\\'"))}')"><svg viewBox="0 0 24 24"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/></svg><span>${esc(x.name)}</span><small>${x.lastModifiedDateTime?fd(String(x.lastModifiedDateTime).slice(0,10)):''}</small></a>`).join('')}</div>`:`<p class="dim">Zatiaľ žiadne podklady. ${can('files.upload')?'Pretiahni súbory sem alebo použi Nahrať súbory.':''}</p>`}
  catch(e){const b2=document.getElementById('cpqFs');if(b2)b2.innerHTML='<p class="dim">Priečinok Podklady sa nepodarilo načítať.</p>'}}
async function up(id,files){const p=S.items[id];if(!p||!files||!files.length)return;try{for(const f of files)await AUTH.upload(pdir(p)+'/'+f.name,f);toast('Nahrané');docs(id)}catch(e){toast('Nahrávanie zlyhalo')}}

const STS=[['in','V cene'],['opt','Voliteľne'],['off','Nie']];const COMMON=['krov','bsh','kvh','laty','stit','mont','doprava','zeriav'];
function part4(id,p){const Q=p.q||{},R=calc(p),lg=R.lg,dis=!ed(p),showAll=S.cpqAll,adv=S.cpqAdv;
  const row=t=>{const r=R.rows[t.k],s=(Q.it||{})[t.k]||{};if(!showAll&&r.st==='off'&&!COMMON.includes(t.k))return '';const pre='it.'+t.k+'.';
    let mid='';
    if(t.lens){const L=s.len||{};mid=`<div class="cpq-lens">${(t.k==='bsh'?BSH.map(h=>[h,'140/'+h]):KVH.map(([b,h])=>[b+'x'+h,b+'/'+h])).map(([kk,n])=>`<label><span>${n}</span>${inp(pre+'len.'+kk,L[kk]||'',{n:1,ph:'0',dis})}<em>m</em></label>`).join('')}</div>`}
    if(t.deb)mid=`<div class="cpq-x">${`<select data-f="${pre}ty" data-re="1"${dis?' disabled':''}>${OPT.deb.map(x=>`<option value="${x[0]}"${x[0]===(s.ty||'d25')?' selected':''}>${esc(x[1])}</option>`).join('')}</select>`}<small data-c="x.${t.k}">${fmtN(r.extra,2)} m³</small></div>`;
    if(t.typ)mid=`<div class="cpq-x">${inp(pre+'typ',s.typ||'',{ph:'typ / popis',dis})}</div>`;
    if(t.k==='podb')mid=`<div class="cpq-x"><small data-c="x.podb">${fmtN(r.extra)} ks dosiek</small></div>`;
    if(t.k==='krov')mid=`<div class="cpq-x"><small>${dget(p,'ulozny')==='ano'?'+ prirážka úložný priestor ':''}${dget(p,'fv')==='ano'?'+ prirážka fotovoltika':''}</small></div>`;
    if(t.k==='doprava')mid=`<div class="cpq-x"><small>tam aj späť · ${priceOf(lg,'doprava')} €/km</small></div>`;
    const qtyCell=t.lens?`<span class="cpq-q" data-c="q.${t.k}">${fmtN(r.qty,1)}</span>`:`${inp(pre+'qty',s.qty!==undefined&&s.qty!==''?s.qty:'',{n:1,ph:fmtN(r.auto,1),dis,cls:'cpq-qi'})}`;
    return `<tr class="cpq-r st-${r.st}" data-k="${t.k}"><td><div class="cpq-seg${dis?' dis':''}">${STS.map(([k,n])=>`<button type="button" class="${k===r.st||(k==='off'&&r.st==='nie')?'on s-'+k:''}" ${dis?'disabled':`onclick="CPQ.st('${id}','${t.k}','${k}')"`}>${n}</button>`).join('')}</div>${adv&&r.st!=='in'&&r.st!=='opt'?`<label class="cpq-nie"><input type="checkbox" ${r.st==='nie'?'checked':''} ${dis?'disabled':''} onchange="CPQ.st('${id}','${t.k}',this.checked?'nie':'off')"> uviesť v ponuke „nie“</label>`:''}</td>
      <td class="cpq-lb"><b data-notr>${esc(t[UI()===2?'hu':'sk'])}</b>${mid}</td>
      <td class="cpq-qc">${qtyCell}<em>${t.unit}</em></td>
      ${adv?`<td>${inp(pre+'price',s.price!==undefined?s.price:'',{n:1,ph:fmtN(r.price,2),dis,cls:'cpq-pi'})}</td>
      <td>${inp(pre+'add',s.add||'',{n:1,ph:'+ €',dis,cls:'cpq-ai'})}</td>
      <td>${inp(pre+'disc',s.disc||'',{n:1,ph:'− €',dis,cls:'cpq-ai'})}</td>
      <td>${inp(pre+'man',s.man||'',{n:1,ph:fmtN(r.base),dis,cls:'cpq-mi'})}</td>`:''}
      <td class="cpq-amt" data-c="a.${t.k}">${r.st==='nie'?'<i>nie</i>':eur0(r.amt)}</td></tr>`};
  const grp=(cat,title)=>`<tr class="cpq-gh"><th colspan="${adv?8:4}">${title}</th></tr>${IT.filter(t=>t.cat===cat).map(row).join('')}`;
  const objO=objOf(p);
  return `<section class="cpq-s" id="cpq4"><header><span class="cpq-n">4</span><div><h3>Nacenenie</h3><small>Ako v Exceli – položky, množstvá, jednotkové ceny, pridaná hodnota a zľavy. Výstup ide v jazyku trhu: <b>${lg==='hu'?'maďarsky':'slovensky'}</b>.</small></div></header><div class="cpq-tools">
      <label class="cpq-tg"><input type="checkbox" ${showAll?'checked':''} onchange="S.cpqAll=this.checked;CPQ.re('${id}')"> ďalšie položky (debnenie, krytina, odkvap…)</label><label class="cpq-tg"><input type="checkbox" ${adv?'checked':''} onchange="S.cpqAdv=this.checked;CPQ.re('${id}')"> rozšírené úpravy cien</label><span class="pjsp"></span>${!window.AUTH||!AUTH.srv||AUTH.admin?`<button class="btn sm" onclick="CPQ.prices()">Cenník</button>`:''}</div>
    <p class="cpq-help">Pri každej položke vyber <b>V cene</b>, <b>Voliteľne</b> (zákazník si môže priplatiť) alebo <b>Nie</b>. Množstvá a ceny sa dopočítajú samé z údajov strechy a cenníka – sivé číslo je návrh, prepíš ho len keď treba.</p>
    <div class="cpq-hd">
      <label class="cpq-f"><span>Vzdialenosť (doprava)</span><div class="cpq-c">${inp('km',Q.km||'',{n:1,ph:'0',dis})}<em>km</em></div></label>
      <label class="cpq-f"><span>Platnosť ponuky</span><div class="cpq-c">${inp('valid',Q.valid||'',{n:1,ph:'30',dis})}<em>dní</em></div></label>
      <label class="cpq-f"><span>DPH</span><div class="cpq-c"><select data-f="vat"${dis?' disabled':''}>${[[lg==='hu'?27:23,(lg==='hu'?27:23)+' %'],[0,'0 % (prenesenie DPH)'],[lg==='hu'?23:27,(lg==='hu'?23:27)+' %']].map(([v,n])=>`<option value="${v}"${R.vat===v?' selected':''}>${n}</option>`).join('')}</select></div></label>
      <label class="cpq-f"><span>Kontaktná osoba</span><div class="cpq-c cpq-ro" data-notr>${esc((p.rep||{}).name||'—')}</div></label>
      <label class="cpq-f cpq-w2"><span>Poznámka viditeľná v ponuke</span><div class="cpq-c">${inp('vnote',Q.vnote||'',{ph:'napr. Doprava je počítaná pri vývoze 2 krovov súčasne.',dis})}</div></label>
    </div>
    <div class="cpq-tw"><table class="cpq-t${adv?' adv':''}"><thead><tr><th>V ponuke</th><th>Položka</th><th>Množstvo</th>${adv?'<th>Jedn. cena</th><th>Prid. hodnota</th><th>Zľava</th><th>Cena ručne</th>':''}<th>Spolu</th></tr></thead>
      <tbody>${grp('MAT','Materiál')}${grp('PR','Práca')}</tbody></table></div>
    <div class="cpq-sum">
      <div class="cpq-disc"><label class="cpq-f"><span>Zľava z celku</span><div class="cpq-c">${inp('disc',Q.disc||'',{n:1,ph:'0',dis})}<em>€</em></div></label><label class="cpq-f"><span>Zľava z celku</span><div class="cpq-c">${inp('discP',Q.discP||'',{n:1,ph:'0',dis})}<em>%</em></div></label><small class="cpq-warn" data-c="dwarn">${R.dP>8?'Zľava nad 8 % – treba schválenie.':''}</small><small class="cpq-warn" data-c="kwarn">${kmWarn(R)}</small></div>
      <dl><div><dt>Materiál</dt><dd data-c="t.mat">${eur0(R.mat)}</dd></div><div><dt>Práca</dt><dd data-c="t.pr">${eur0(R.pr)}</dd></div><div><dt>Zľava</dt><dd data-c="t.disc">${R.disc?'− '+eur0(R.disc):'—'}</dd></div><div class="b"><dt>Celkom bez DPH</dt><dd data-c="t.net">${eur(R.net,'sk')}</dd></div><div><dt data-c="t.vatl">DPH ${R.vat} %</dt><dd data-c="t.vat">${eur(R.vatA,'sk')}</dd></div><div class="b2"><dt>Celkom s DPH</dt><dd data-c="t.gross">${eur(R.gross,'sk')}</dd></div><div class="o"><dt>Voliteľné položky</dt><dd data-c="t.opt">${R.opt?eur0(R.opt):'—'}</dd></div></dl>
    </div>
    ${costHtml(id,p)}
    <details class="cpq-d"${Q.notes?' open':''}><summary>Poznámky v ponuke <small>(podmienky, záloha, záruka – predvolené podľa trhu)</small></summary><textarea data-f="notes" rows="8"${dis?' disabled':''} placeholder="">${esc(Q.notes!=null?Q.notes:NOTES[lg].join('\n'))}</textarea><small class="dim">Každý riadok = jedna odrážka. ${Q.notes!=null&&!dis?`<button class="hlink" onclick="CPQ.set('${id}','notes',null);CPQ.re('${id}')">obnoviť predvolené</button>`:''}</small></details>
    <details class="cpq-d"><summary>Objednávateľ a fakturačné údaje <small>(do objednávky)</small></summary><div class="cpq-bill">
      <label class="cpq-f"><span>Objednávateľ</span><div class="cpq-c cpq-ro" data-notr>${esc(p.client||'—')}</div></label>
      <label class="cpq-f"><span>Telefón</span><div class="cpq-c">${inp('ophone',Q.ophone!=null?Q.ophone:(objO.phone||''),{dis})}</div></label>
      <label class="cpq-f"><span>E-mail</span><div class="cpq-c">${inp('omail',Q.omail!=null?Q.omail:(objO.email||''),{dis})}</div></label>
      ${[['bn','Meno a priezvisko / firma'],['ba','Adresa'],['bm','Miesto, PSČ'],['bico',lg==='hu'?'Adószám':'IČO'],['bdic','DIČ'],['bicd','IČ DPH'],['bt','Telefónne číslo'],['be','E-mail']].map(([k,l])=>`<label class="cpq-f"><span>${l}</span><div class="cpq-c">${inp('bill.'+k,(Q.bill||{})[k]||'',{dis})}</div></label>`).join('')}
    </div></details>
    <div class="cpq-out"><div><b>Výstup</b><small>Číslo ponuky: <span data-notr>${esc(qno(p))}</span>${(Q.ver||[]).length?` · predchádzajúce verzie: ${(Q.ver||[]).map(v=>`${esc(v.no)} (${eur0(v.net)})`).join(', ')}`:''}</small></div><span class="pjsp"></span>
      <button class="btn sm" onclick="CPQ.prev('${id}','cp')">Náhľad ponuky</button><button class="btn sm" onclick="CPQ.pdf('${id}','obj')">Objednávka PDF</button>${ed(p)?`<button class="btn sm" onclick="CPQ.ver('${id}')">Nová verzia</button>`:''}<button class="btn sm p" onclick="CPQ.pdf('${id}','cp')">Ponuka PDF</button></div>
  </section>`}
const kmWarn=R=>{const r=R.rows.doprava;return r&&r.st==='in'&&r.amt>0&&r.amt<200?'Doprava pod 200 € – zvyčajne min. 200 €.':''};
const objOf=p=>{const n=String(p.client||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();return Object.values(S.items).find(v=>v&&v.kind==='objed'&&String(v.name||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim()===n)||{}};
const qno=p=>{const r=(p.q||{}).rev||0;return String(p.no||'')+(r?'_'+r:'')};

function costHtml(id,p){const K=(p.q||{}).cost||{},C=cost(p),dis=!ed(p),f=(k,l,u,ph)=>`<label class="cpq-f"><span>${l}</span><div class="cpq-c">${inp('cost.'+k,K[k]!==undefined?K[k]:'',{n:1,ph:ph||'',dis})}<em>${u}</em></div></label>`;
  return `<details class="cpq-d"${K.rez?' open':''}><summary>Kalkulácia nákladov krovu <small>(interná – z údajov projektanta po návrhu: rezivo, plechy)</small></summary>
    <div class="cpq-cost"><div class="cpq-cg">
      <label class="cpq-f"><span>Komplikovanosť</span><div class="cpq-c"><select data-f="cost.cx"${dis?' disabled':''}>${[['I','I – jednoduchá (sedlo)'],['II','II – veľa tvarov (valba)'],['III','III – veľa plechov (plochá)']].map(([v,n])=>`<option value="${v}"${(K.cx||'I')===v?' selected':''}>${n}</option>`).join('')}</select></div></label>
      ${f('rez','Rezivo','m³')}${f('str','Stratné','%','12,5')}${f('rc','Cena reziva','€/m³','355')}${f('ks','Plechy','ks')}${f('kg','Plechy – hmotnosť','kg')}${f('kc','Cena plechov','€/kg','4')}${f('pom','Pomúrnica 45/145','m')}${f('rez6','Réžia','%','6')}${f('zisk','Zisk','%','6')}
    </div><div class="cpq-cr" data-c="cost">${costRes(id,p,C)}</div></div></details>`}
const costRes=(id,p,C)=>C.ok?`<dl><div><dt>Materiál</dt><dd>${eur0(C.mat)}</dd></div><div><dt>Projekcia</dt><dd>${eur0(C.proj)}</dd></div><div><dt>Výroba (píla ${C.hp} h, lis ${C.hl} h)</dt><dd>${eur0(C.vyr)}</dd></div><div><dt>Spolu náklady</dt><dd>${eur0(C.spolu)}</dd></div><div class="b"><dt>S réžiou a ziskom</dt><dd>${eur0(C.fin)}</dd></div><div class="b2"><dt>Odporúčaná cena krovu</dt><dd>${fmtN(C.m2,2)} €/m²</dd></div></dl>${ed(p)?`<button class="btn sm" onclick="CPQ.useCost('${id}')">Použiť ako jednotkovú cenu krovu</button>`:''}`:'<p class="dim">Zadaj pôdorysnú plochu, rezivo (m³) a plechy – vypočíta sa náklad a odporúčaná cena za m².</p>';

// ---------- živý prepočet ----------
function refresh(id){const p=S.items[id];const root=document.getElementById('cpq');if(!p||!root)return;const R=calc(p),miss=missing(p);
  const set=(k,h)=>root.querySelectorAll(`[data-c="${k}"]`).forEach(e=>{if(e.innerHTML!==h)e.innerHTML=h});
  set('miss',miss.length?`Chýba ${miss.length} z ${REQ.length}`:'Kompletné');root.querySelectorAll('[data-c="miss"]').forEach(e=>e.className='cpq-st '+(miss.length?'w':'ok'));
  if(S.cpqMiss===id)root.querySelectorAll('.cpq-f[data-k]').forEach(e=>{const k=e.dataset.k;e.classList.toggle('bad',REQ.includes(k)&&!dget(p,k))});
  set('geo',geoTxt(p));
  IT.forEach(t=>{const r=R.rows[t.k];set('a.'+t.k,r.st==='nie'?'<i>nie</i>':eur0(r.amt));set('q.'+t.k,fmtN(r.qty,1));if(t.deb)set('x.'+t.k,fmtN(r.extra,2)+' m³');if(t.k==='podb')set('x.podb',fmtN(r.extra)+' ks dosiek');
    const tr=root.querySelector(`tr[data-k="${t.k}"]`);if(tr){const qi=tr.querySelector('.cpq-qi');if(qi)qi.placeholder=fmtN(r.auto,1);const pi=tr.querySelector('.cpq-pi');if(pi)pi.placeholder=fmtN(r.price,2);const mi=tr.querySelector('.cpq-mi');if(mi)mi.placeholder=fmtN(r.base)}});
  set('t.mat',eur0(R.mat));set('t.pr',eur0(R.pr));set('t.disc',R.disc?'− '+eur0(R.disc):'—');set('t.net',eur(R.net,'sk'));set('t.vatl','DPH '+R.vat+' %');set('t.vat',eur(R.vatA,'sk'));set('t.gross',eur(R.gross,'sk'));set('t.opt',R.opt?eur0(R.opt):'—');
  set('dwarn',R.dP>8?'Zľava nad 8 % – treba schválenie.':'');set('kwarn',kmWarn(R));set('cost',costRes(id,p,cost(p)));
  const ti=document.getElementById('cpqTi');if(ti)ti.textContent=miss.length?'chýbajú údaje pre návrh':R.net?Math.round(R.net).toLocaleString('sk-SK')+' € bez DPH':''}
const totPill=R=>R.net?`<b>${eur0(R.net)}</b> bez DPH`:'';
function bind(id){const root=document.getElementById('cpq');if(!root||root.dataset.b===id)return;root.dataset.b=id;
  const h=e=>{const el=e.target;const f=el.dataset&&el.dataset.f;if(!f)return;let v=el.value;setPath(id,f,v);
    if(el.dataset.re&&e.type==='change'){re(id);return}refresh(id)};
  root.addEventListener('input',h);root.addEventListener('change',e=>{if(e.target.tagName==='SELECT')h(e)})}
function re(id){const root=document.getElementById('cpq');const p=S.items[id];if(!root||!p)return;const y=scrollY;root.innerHTML=inner(id,{...p,id});scrollTo(0,y)}
const inner=(id,p)=>part1(id,p)+part2(id,p)+part3(id,p)+part4(id,p);
function html(id,p){setTimeout(()=>bind(id),0);return `<div class="cpq" id="cpq">${inner(id,p)}</div>`}

// ---------- výstup: ponuka / objednávka ----------
const SUP={sk:{n:'Tectum Novum a.s.',a:'Zemné 1195',m:'94122 Zemné',ico:'34126473',dic:'2020414781',icd:'SK2020414781',t:'+421 905 318 034',e:'info@tectum.sk',w:'www.tectum.sk'},
           hu:{n:'Tectum Novum a.s.',a:'Zemné 1195',m:'94122 Szlovákia',ico:'HU30542367-2-51',t:'+36 30 338 13 03',e:'info@tectumnovum.hu',w:'www.tectumnovum.hu'}};
const NOTES={sk:['Nutná stavebná pripravenosť pre montáž väzníkov: zhotovené stužujúce vence, prievlaky, preklady (CP uvažuje so ŽB vencom alebo ŽB stropnou doskou).','Dodávateľ krovu nezodpovedá za statiku spodnej stavby.','Bezbariérový prístup k stavbe a manipulačný priestor bez elektrických vedení potrebný pre montáž so žeriavom zabezpečuje objednávateľ.','5 ročná záruka na strešnú konštrukciu platí v prípade montáže certifikovanými montážnikmi dodávateľa.','V prípade výrazného zvyšovania cien stavebných materiálov si vyhradzujeme právo na úpravu cien.','Záloha vo výške 70 % celkovej ceny sa platí vopred pri objednaní, zvyšných 30 % po dokončení výroby, najneskôr 3 pracovné dni pred dodávkou.','Cenová ponuka nezahŕňa montáž latovania, strešnú fóliu, pokrývačské a klampiarske práce.'],
  hu:['A tetőszerkezet telepítésének feltétele egyenletes, megfelelő teherbírású és rögzítésre alkalmas fogadó felület (pl. vasbeton koszorú).','A nem általunk kivitelezett tartószerkezetek statikájáért cégünk nem vállal felelősséget.','Égéskésleltetéssel és lángmentesítéssel cégünk nem foglalkozik.','Az építkezés helyszínének nyerges vontatóval való akadálymentes megközelíthetőségét a megrendelő biztosítja.','Az általunk vállalt 10 év jótállás kizárólag saját, erre szakosodott szerelő csapataink által felszerelt tető esetében érvényes.','Az ár 70%-a szerződéskötéskor, a fennmaradó 30% a gyártás befejezése után, legkésőbb 3 munkanappal szállítás előtt fizetendő.','Az árváltoztatás jogát jelentős mértékű építőanyag áremelkedés esetére fenntartjuk.','Ajánlatunk a tető fóliázását, lécezését, tetőfedő és bádogos munkákat nem tartalmazza.']};
const TX={sk:{cp:'CENOVÁ PONUKA',obj:'OBJEDNÁVKA',date:'Dátum',valid:'Platnosť',site:'ÚDAJE STAVBY',cust:'OBJEDNÁVATEĽ',cont:'KONTAKTNÁ OSOBA',place:'Miesto stavby',parc:'Parcelné číslo',title:'VÄZNÍKOVÝ KROV',title2:'VÄZNÍKOVÝ KROV A STREŠNÁ KRYTINA',intro:'Cenová ponuka je vypracovaná na základe objednávateľom dodaných podkladov a vzťahuje sa výlučne na priloženú výkresovú dokumentáciu.',geo:'Geometrické údaje strechy',load:'Zaťaženie',
    g:['Tvar strechy','Sklon strechy','Pôdorysná plocha','Vyloženie od múru','Tvar rímsy','Zaťažovacia šírka nosníkov'],l:['Horný pás','Spodný pás','Vietor','Sneh','Úložný priestor','Fotovoltika'],bySite:'podľa miesta stavby',byStat:'podľa statiky',mat:'MATERIÁL',pr:'PRÁCA',tot:'celkom',notes:'POZNÁMKY',disc:'zľava',net:'celkom bez DPH',vat:'DPH',gross:'celkom s DPH',opt:'OPCIONÁLNE',optNet:'bez DPH',yes:'áno',no:'nie',bill:'Fakturačné údaje (prosím vyplňte)',sup:'Údaje dodávateľa',bl:['Meno a priezvisko','Adresa','Miesto, PSČ','IČO','DIČ','IČ DPH','Telefónne číslo','E-mail'],sl:['Obchodné meno','Adresa','Miesto','IČO','DIČ','IČ DPH','Telefónne číslo','E-mail'],plA:'Pôdorysná plocha strechy',sign:'Dátum a podpis objednávateľa',rc:'prenesenie daňovej povinnosti',cpT:'Cenová ponuka',objT:'Objednávka',roof:'Údaje strechy',work:'Stavba',dims:'Rozmery',desc:'Popis',amt:'Suma',optT:'Opcionálne',optCol:'Spolu bez DPH',gdpr:'Vaše osobné údaje spracúvame v súlade s nariadením Európskeho parlamentu a Rady (EÚ) 2016/679 (GDPR).'},
  hu:{cp:'ÁRAJÁNLAT',obj:'MEGRENDELÉS',date:'Kelt.',valid:'Érvényes',site:'MUNKA',cust:'MEGRENDELŐ',cont:'ÜGYINTÉZŐ',place:'Helyszín',parc:'Helyrajzi szám',title:'SZEGLEMEZES TETŐSZERKEZET',title2:'SZEGLEMEZES TETŐSZERKEZET ÉS TETŐHÉJAZAT',intro:'Az ajánlat a rendelkezésünkre bocsájtott dokumentumok alapján készült és kizárólag a mellékelt tervrajzokra vonatkozik.',geo:'Geometriai adatok',load:'Terhelési adatok',
    g:['Tetőforma','Hajlásszög','Tető alapterülete','Ereszkilógás (tartófaltól)','Ereszkialakítás','Tartók távolsága'],l:['Felső öv','Alsó öv','Szélteher','Hóteher','Rakodótér','Napelem'],bySite:'statikai méretezés alapján',byStat:'statikai méretezés alapján',mat:'ANYAGDÍJ',pr:'MUNKADÍJ',tot:'összesen',notes:'MEGJEGYZÉSEK',disc:'Kedvezmény',net:'összesen nettó',vat:'ÁFA',gross:'összesen bruttó',opt:'OPCIONÁLIS',optNet:'nettó',yes:'igen',no:'nem',bill:'Számlázási adatok (kérjük kitölteni)',sup:'Szállító adatai',bl:['Név','Cím','Település, irányítószám','Adószám','–','–','Telefonszám','E-mail'],sl:['Cégnév','Cím','Település','Adószám','','','Telefonszám','E-mail'],plA:'Tető alapterülete',sign:'Dátum és a megrendelő aláírása',rc:'fordított adózás',cpT:'Árajánlat',objT:'Megrendelés',roof:'Tető adatai',work:'Munka',dims:'Méretek',desc:'Leírás',amt:'Összeg',optT:'Opcionális',optCol:'Összesen nettó',gdpr:'Tájékoztatjuk, hogy személyes adatait az Európai Parlament és a Tanács 2016. április 27-i (EU) 2016/679 rendelete (GDPR) alapján kezeljük.'}};
function docHtml(p,kind){const R=calc(p),lg=R.lg,X=TX[lg],Q=p.q||{},S0=SUP[lg],r=p.rep||{},o=objOf(p),dt=Q.date||today(),dd=dfmt(dt,lg),vd=dfmt(addDays(dt,nz(Q.valid)||30),lg),no=qno(p);
  const v=(k,u,dflt)=>{const x=dget(p,k);return x===''||x==null?(dflt||''):x+(u?' '+u:'')};
  const geo=[ol('tvar',dget(p,'tvar'),lg),v('sklon','°'),v('plocha','m²'),v('vylozenie','mm','0 mm'),ol('rimsa',dget(p,'rimsa'),lg),v('zsirka','mm',X.byStat)];
  const hor=dget(p,'horny')==='ine'?(dget(p,'hornyT')||ol('horny','ine',lg)):ol('horny',dget(p,'horny'),lg);
  const load=[hor,ol('spodny',dget(p,'spodny'),lg),v('vietor','kg/m²',X.bySite),v('sneh','kg/m²',X.bySite),dget(p,'ulozny')==='ano'?X.yes:X.no,dget(p,'fv')==='ano'?X.yes:X.no];
  const items=cat=>IT.filter(t=>t.cat===cat).map(t=>R.rows[t.k]).filter(x=>x.st==='in'||x.st==='nie');
  const M=items('MAT'),P=items('PR'),O=IT.map(t=>R.rows[t.k]).filter(x=>x.st==='opt');
  const krytina=R.rows.kryt.st==='in';const notesAll=(Q.notes!=null?String(Q.notes).split('\n'):NOTES[lg]).map(s=>s.trim()).filter(Boolean);
  const pay=notesAll.filter(n=>/70\s?%/.test(n)),notes=notesAll.filter(n=>!/70\s?%/.test(n));
  const kv=(L,V)=>L.map((l,i)=>l?`<tr><td>${l}:</td><td>${esc(V[i]||'')}</td></tr>`:'').join('');
  const line=x=>`<tr><td>${esc(x.label)}</td><td class="a">${x.st==='nie'?X.no:eur(x.amt,lg)}</td></tr>${x.sub&&x.st==='in'?x.sub.map(s=>`<tr class="s"><td>${esc(s)}</td><td></td></tr>`).join(''):''}`;
  const sect=(t,L,sum)=>L.length?`<tr class="bar"><td colspan="2">${t}</td></tr>${L.map(line).join('')}<tr class="st"><td>${X.tot}</td><td class="a">${eur(sum,lg)}</td></tr>`:'';
  const foot=`<div class="pf"><p>${X.gdpr}</p><div><span>${esc(S0.n)}</span><span>${esc(S0.w)}</span><span>${esc(S0.e)}</span><span>${esc(S0.t)}</span><span>${esc(S0.a)}, ${esc(S0.m)}</span><span>${lg==='hu'?'Adószám':'IČ DPH'}: ${esc(lg==='hu'?S0.ico:S0.icd)}</span></div></div>`;
  const pg1=`<div class="pg"><img class="lg1" src="vendor/brand/tectum.svg?v=3" alt=""><div class="t1"><span>${kind==='obj'?X.objT:X.cpT}</span><b>${esc(no)}</b></div>
    <div class="bar1">${X.roof}</div><table class="kv1">${kv([X.work,X.place,X.parc],[dget(p,'nazov'),dget(p,'miesto'),dget(p,'parc')])}${dget(p,'rozmery')?`<tr><td>${X.dims}:</td><td>${esc(dget(p,'rozmery'))} m</td></tr>`:''}</table>
    <div class="two"><div><div class="bar1">${X.geo}</div><table class="kv2">${kv(X.g,geo)}</table></div><div><div class="bar1">${X.load}</div><table class="kv2">${kv(X.l,load)}</table></div></div>
    ${Q.vnote?`<p class="vn">${esc(Q.vnote)}</p>`:''}
    <div class="art">${TRUSS}</div>
    <div class="bar1">${X.notes}</div><div class="nt">${notes.map(n=>`<p>${esc(n)}</p>`).join('')}</div>${foot}</div>`;
  const parties=`<div class="hd2"><img src="vendor/brand/tectum.svg?v=3" alt=""><div class="dts"><div><span>${X.date}</span><b>${dd}</b></div>${kind==='obj'?'':`<div><span>${X.valid}</span><b>${vd}</b></div>`}</div>
    <div class="pty"><h5>${X.cust}</h5><b>${esc(p.client||'')}</b><span>${esc(Q.ophone!=null?Q.ophone:(o.phone||''))}</span><span>${esc(Q.omail!=null?Q.omail:(o.email||''))}</span><h5>${X.cont}</h5><b>${esc(r.name||'')}</b><span>${esc(r.phone||'')}</span><span>${esc(r.email||S0.e)}</span></div></div>
    <h2 class="t2">${kind==='obj'?X.objT:X.cpT} # ${esc(no)}</h2><p class="sub2">${krytina?X.title2:X.title} · ${esc(dget(p,'nazov'))}${kind==='obj'?` · ${X.plA}: ${esc(v('plocha','m²'))}`:''}</p>`;
  const bill=kind==='obj'?`<div class="two bl"><div><div class="bar1">${X.bill}</div><table class="kv2">${kv(X.bl,[(Q.bill||{}).bn,(Q.bill||{}).ba,(Q.bill||{}).bm,(Q.bill||{}).bico,(Q.bill||{}).bdic,(Q.bill||{}).bicd,(Q.bill||{}).bt,(Q.bill||{}).be].map((x,i)=>X.bl[i]==='–'?'':x||'............................'))}</table></div><div><div class="bar1">${X.sup}</div><table class="kv2">${kv(X.sl,[S0.n,S0.a,S0.m,S0.ico,S0.dic||'',S0.icd||'',S0.t,S0.e])}</table></div></div>`:'';
  const vatTxt=R.vat?`${X.vat} ${R.vat}%`:`${X.vat} 0% (${X.rc})`;
  const pg2=`<div class="pg">${parties}${bill}<table class="pt"><tr class="th"><td>${X.desc}</td><td class="a">${X.amt}</td></tr>${sect(X.mat,M,R.mat)}${sect(X.pr,P,R.pr)}</table>
    <table class="tot">${R.disc?`<tr><td>${X.disc}</td><td>−${eur(R.disc,lg)}</td></tr>`:''}<tr><td>${X.net}</td><td>${eur(R.net,lg)}</td></tr><tr><td>${vatTxt}</td><td>${eur(R.vatA,lg)}</td></tr><tr class="g"><td>${X.gross}</td><td>${eur(R.gross,lg)}</td></tr></table>
    ${O.length?`<h3 class="op">${X.optT}</h3><table class="ot"><tr class="th"><td>${X.desc}</td><td class="a">${X.optCol}</td></tr>${O.map(x=>`<tr><td>${esc(x.label)}</td><td class="a">${eur(x.amt,lg)}</td></tr>`).join('')}</table>`:''}
    ${pay.length?`<div class="pay">${pay.map(n=>`<p>${esc(n)}</p>`).join('')}</div>`:''}
    ${kind==='obj'?`<div class="sg"><div><span>${X.sign}</span></div><div><span>${esc(S0.n)}</span></div></div>`:''}${foot}</div>`;
  return `<div class="cpdoc"><style>${DOCCSS}</style>${kind==='obj'?pg2:pg1+pg2}</div>`}
const TRUSS=`<svg viewBox="0 0 690 150" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="#4B7F2A" stroke-width="2.2" stroke-linejoin="round"><path d="M15 132 L345 18 L675 132 Z"/><path d="M15 132H675" stroke-width="3"/>${(()=>{let d='';const N=8,X=i=>15+i*660/N,Y=i=>132-(i<=N/2?i:N-i)*(114/(N/2));for(let i=1;i<N;i++){d+=`<path d="M${X(i)} 132 L${X(i)} ${Y(i)}"/>`;if(i<N/2)d+=`<path d="M${X(i)} 132 L${X(i+1)} ${Y(i+1)}"/>`;else if(i>N/2)d+=`<path d="M${X(i)} 132 L${X(i-1)} ${Y(i-1)}"/>`}return d})()}</g><g fill="#4B7F2A"><path d="M15 132l-9 14h18z"/><circle cx="675" cy="139" r="6"/><path d="M660 147h30" stroke="#4B7F2A" stroke-width="2"/></g></svg>`;
const DOCCSS=`.cpdoc table{width:100%!important;border-collapse:collapse!important;margin:0;background:none}.cpdoc td{border:0!important;background:none;font-size:inherit;color:inherit;padding:0;height:auto;text-align:left;vertical-align:top}
.cpdoc{font-family:Arial,Helvetica,sans-serif;color:#222;background:#fff}.cpdoc .pg{width:794px;height:1123px;overflow:hidden;box-sizing:border-box;padding:40px 52px 0;position:relative;font-size:11px;line-height:1.4;background:#fff}
.cpdoc .lg1{height:46px;display:block}.cpdoc .t1{margin:26px 0 18px;font-size:24px;display:flex;gap:44px}.cpdoc .t1 b{font-weight:400}
.cpdoc .bar1{background:#4B7F2A;color:#fff;font-weight:700;font-size:10.5px;letter-spacing:.04em;text-transform:uppercase;padding:5px 9px;margin:16px 0 8px}
.cpdoc .kv1 td{padding:2px 0;font-size:12px}.cpdoc .kv1 td:first-child{width:140px;padding-left:4px}
.cpdoc .two{display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-top:10px}.cpdoc .kv2 td{padding:2px 0;font-size:10.5px}.cpdoc .kv2 td:first-child{width:46%;padding-left:4px}
.cpdoc .vn{margin:10px 0 0 4px;font-style:italic;color:#444}.cpdoc .art{margin:18px 0 4px;padding:14px 10px;background:#f3f6ef;border-radius:3px}.cpdoc .art svg{width:100%;height:auto;display:block}
.cpdoc .nt p{margin:0 0 3px 4px;font-size:10.5px;color:#333}
.cpdoc .pf{position:absolute;left:52px;right:52px;bottom:18px;text-align:center;color:#888;font-size:8px}.cpdoc .pf p{margin:0 0 6px}.cpdoc .pf div{display:flex;justify-content:space-between;gap:8px;border-top:1px solid #ddd;padding-top:5px}
.cpdoc .hd2{display:grid;grid-template-columns:auto 1fr auto;gap:10px 30px;align-items:start}.cpdoc .hd2 img{height:30px;grid-column:1/-1}.cpdoc .dts{display:flex;gap:60px;grid-column:1/3}.cpdoc .dts span{display:block;color:#666}.cpdoc .dts b{font-weight:400}
.cpdoc .pty{grid-column:3;grid-row:2/4;min-width:200px}.cpdoc .pty h5{margin:0 0 2px;font-size:11px}.cpdoc .pty h5+b{font-weight:400}.cpdoc .pty b,.cpdoc .pty span{display:block}.cpdoc .pty span+h5{margin-top:10px}
.cpdoc .t2{font-size:22px;font-weight:400;margin:-40px 0 4px;width:60%}.cpdoc .sub2{margin:0 0 22px;color:#666;font-size:10.5px;width:60%}
.cpdoc .pt{margin-top:6px}.cpdoc .pt td,.cpdoc .ot td{padding:3px 2px}.cpdoc .th td{color:#333;padding:4px 2px;border-bottom:1px solid #ccc!important}.cpdoc .a{text-align:right!important;white-space:nowrap;width:120px}
.cpdoc .pt .bar td{background:#4B7F2A!important;color:#fff;font-weight:700;font-size:10px;letter-spacing:.04em;padding:3px 6px}.cpdoc .pt .s td{font-style:italic;color:#444;font-size:10px;padding-top:0}.cpdoc .pt .st td{font-weight:700;text-align:right;padding-bottom:6px}.cpdoc .pt .st td:first-child{padding-right:14px}
.cpdoc .tot{width:300px!important;margin:8px 0 0 auto}.cpdoc .tot td{padding:4px 6px;border-bottom:1px solid #4B7F2A!important}.cpdoc .tot td:last-child{text-align:right;white-space:nowrap}.cpdoc .tot .g td{font-weight:700;border-bottom:2px solid #4B7F2A!important}
.cpdoc .op{font-size:17px;font-weight:400;margin:26px 0 6px}.cpdoc .ot .th td{font-weight:700}.cpdoc .ot td.a{font-weight:700}
.cpdoc .pay{margin-top:30px;font-size:11px}.cpdoc .pay p{margin:0}.cpdoc .bl{margin:0 0 16px}
.cpdoc .sg{display:grid;grid-template-columns:1fr 1fr;gap:60px;margin-top:60px}.cpdoc .sg div{border-top:1px solid #333;padding-top:4px;text-align:center;color:#555;font-size:10px}`;

// ---------- akcie ----------
function prev(id,kind){const p={...S.items[id],id};if(!guard(id))return;modal(`<div class="cpq-pv"><div class="cpq-pvh"><b>${kind==='obj'?'Objednávka':'Cenová ponuka'} · ${esc(qno(p))}</b><span class="pjsp"></span><button class="btn sm" onclick="CPQ.pdf('${id}','${kind}')">Stiahnuť a uložiť PDF</button><button class="btn sm" onclick="closeModal()">Zavrieť</button></div><div class="cpq-pvb"><div class="cpq-pvs">${docHtml(p,kind)}</div></div></div>`);const m=document.querySelector('#mroot .modal');if(m)m.classList.add('cpq-wide')}
function guard(id){const p=S.items[id];const m=missing(p);if(m.length){need(id);toast('Najprv vyplň údaje pre návrh (časť 1)');return false}return true}
async function pdf(id,kind){const p={...S.items[id],id};if(!guard(id))return;if(typeof htmlPdf!=='function'){toast('PDF sa nedá vytvoriť');return}
  toast('Vytváram PDF…');try{const blob=await htmlPdf(docHtml(p,kind));const name=`${qno(p)}_${kind==='obj'?(lgOf(p)==='hu'?'Megrendeles':'Objednavka'):(lgOf(p)==='hu'?'Arajanlat':'CP')}.pdf`;
    const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},2000);
    if(typeof pFs==='function'&&pFs()){try{await AUTH.upload(pFolder(p)+'/Ponuka/'+name,new File([blob],name,{type:'application/pdf'}));toast('PDF uložené aj do OneDrive → Ponuka')}catch(e){toast('PDF stiahnuté, do OneDrive sa nepodarilo uložiť')}}
    const o=JSON.parse(JSON.stringify(S.items[id]));o.log=[...(o.log||[]),{id:uid(),k:'pozn',d:nowL(),t:`${kind==='obj'?'Objednávka':'Ponuka'} ${qno(p)} – PDF (${eur0(calc(p).net)} bez DPH)`}];S.items[id]=o;persist(id)}
  catch(e){console.warn(e);toast('PDF sa nepodarilo vytvoriť')}}
const nowL=()=>{const d=new Date(),q=n=>String(n).padStart(2,'0');return `${d.getFullYear()}-${q(d.getMonth()+1)}-${q(d.getDate())}T${q(d.getHours())}:${q(d.getMinutes())}`};
function ver(id){const p={...S.items[id]};const R=calc(p);modal(`<h2>Nová verzia ponuky?</h2><p>Aktuálna verzia <b data-notr>${esc(qno(p))}</b> (${eur0(R.net)} bez DPH) sa zapíše do histórie a ďalšie PDF dostane číslo <b data-notr>${esc(String(p.no)+'_'+(((p.q||{}).rev||0)+1))}</b>. Dátum ponuky sa nastaví na dnes.</p><div class="mfoot"><div></div><div style="display:flex;gap:8px"><button class="btn" onclick="closeModal()">Zrušiť</button><button class="btn p" id="cpqv">Vytvoriť verziu</button></div></div>`);
  document.getElementById('cpqv').onclick=()=>{const o=JSON.parse(JSON.stringify(S.items[id]));o.q=o.q||{};o.q.ver=[...(o.q.ver||[]),{no:qno(o),at:today(),net:R.net}];o.q.rev=(o.q.rev||0)+1;o.q.date=today();closeModal();save(id,o)}}
function need(id){S.cpTab='cp';S.cpqMiss=id;if(S.proj!==id){S.proj=id}render();setTimeout(()=>{const e=document.getElementById('cpq1');if(e)e.scrollIntoView({behavior:'smooth',block:'start'})},50)}
function useCost(id){const C=cost(S.items[id]);if(!C.ok)return;setPath(id,'it.krov.price',String(Math.round(C.m2*100)/100));re(id);toast('Jednotková cena krovu nastavená na '+fmtN(C.m2,2)+' €/m²')}
function prices(){if(window.AUTH&&AUTH.srv&&!AUTH.admin)return;const cur=JSON.parse(JSON.stringify(tset().cpPrice||{}));
  modal(`<h2>Cenník pre cenové ponuky</h2><p class="dim">Predvolené jednotkové ceny pri novom nacenení. V konkrétnej ponuke ich obchodník môže prepísať.</p><div class="cpq-pl"><div class="cpq-plh"><span></span><b>SK</b><b>HU</b><span></span></div>${PL.map(([k,n,u])=>`<label><span>${n}</span>${['sk','hu'].map(lg=>`<input data-lg="${lg}" data-k="${k}" inputmode="decimal" value="${esc((cur[lg]||{})[k]!=null?cur[lg][k]:'')}" placeholder="${PRICE0[lg][k]}">`).join('')}<em>${u}</em></label>`).join('')}</div>
   <div class="mfoot"><div></div><div style="display:flex;gap:8px"><button class="btn" onclick="closeModal()">Zrušiť</button><button class="btn p" id="cpqps">Uložiť</button></div></div>`);
  document.getElementById('cpqps').onclick=()=>{const o={sk:{},hu:{}};document.querySelectorAll('.cpq-pl input').forEach(i=>{const v=num(i.value);if(!isNaN(v))o[i.dataset.lg][i.dataset.k]=v});
    const base=S.items.tsettings||{ptpl:settings().ptpl,pcard:settings().pcard,ptplDef:settings().ptplDef,ptplDefCp:settings().ptplDefCp};save('tsettings',{...base,kind:'tsettings',cpPrice:o});closeModal();toast('Cenník uložený')}}

function st(id,k,v){setPath(id,'it.'+k+'.st',v);re(id)}
window.CPQ={_doc:(id,k)=>docHtml({...S.items[id],id},k),html,st,ready:p=>!missing(p).length,missing,need,re,set:(id,k,v)=>setPath(id,k,v),up,docs,prev,pdf,ver,useCost,prices,calc,tot:p=>calc(p).net};

// ---------- štýly ----------
const css=document.createElement('style');css.textContent=`
.cpq{display:flex;flex-direction:column;gap:14px}
.cpq-s{border:1px solid var(--line);border-radius:12px;background:var(--surface);padding:14px 18px 16px}
.cpq-s>header{display:flex;align-items:center;gap:12px;margin-bottom:12px;flex-wrap:wrap}.cpq-s>header h3{margin:0;font-size:15px;font-weight:650}.cpq-s>header small{display:block;color:var(--muted);font-size:12.5px;margin-top:1px}
.cpq-n{flex:none;width:26px;height:26px;border-radius:50%;display:grid;place-items:center;font-size:13px;font-weight:700;color:#fff;background:#C0392B}
.cpq-st{font-size:12px;font-weight:600;padding:2px 9px;border-radius:10px;border:1px solid}.cpq-st.w{color:#E0A33A;border-color:rgba(224,163,58,.5);background:rgba(224,163,58,.1)}.cpq-st.ok{color:#3E9B5E;border-color:rgba(62,155,94,.5);background:rgba(62,155,94,.1)}
.cpq-dg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px 22px}.cpq-g h4{margin:0 0 6px;font-size:12px;font-weight:650;color:var(--ink2);padding-bottom:5px;border-bottom:1px solid var(--line2)}
.cpq-f{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);align-items:center;gap:8px;padding:3px 0;font-size:13px;margin:0}.cpq-f>span{color:var(--muted);font-size:12.5px;line-height:1.25}.cpq-f>span i{color:#C0392B;font-style:normal;margin-left:2px}
.cpq-c{display:flex;align-items:center;gap:6px;min-width:0}.cpq-c input,.cpq-c select{height:32px;min-width:0;flex:1;padding:0 9px;font-size:13px;border-radius:7px}.cpq-c em{font-style:normal;font-size:12px;color:var(--muted);white-space:nowrap;min-width:30px}
.cpq-f.bad .cpq-c input,.cpq-f.bad .cpq-c select{border-color:#E0A33A;background:rgba(224,163,58,.08)}.cpq-f.bad>span{color:#E0A33A}
.cpq-ro{height:32px;font-weight:550}
.cpq-calc{margin-top:10px;font-size:12.5px;color:var(--muted)}.cpq-calc b{color:var(--ink2);font-weight:600}
.cpq-s textarea{width:100%;box-sizing:border-box;font:inherit;font-size:13.5px;padding:9px 11px;border-radius:8px;resize:vertical}
.cpq-fs{min-height:56px;border:1px dashed var(--line);border-radius:10px;padding:8px}.cpq-fs.drag{border-color:#4F7FD8;background:rgba(79,127,216,.08)}
.cpq-tg{display:inline-flex;align-items:center;gap:6px;font-size:12.5px;color:var(--muted);cursor:pointer}.cpq-tg input{width:auto;margin:0}
.cpq-hd{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px 18px;margin-bottom:12px}.cpq-hd .cpq-f{grid-template-columns:1fr}.cpq-hd .cpq-f>span{font-size:11.5px}.cpq-w2{grid-column:span 4}
.cpq-tw{overflow-x:auto;border:1px solid var(--line2);border-radius:10px}
.cpq-t{width:100%;border-collapse:collapse;font-size:13px;min-width:860px}.cpq-t th{font-size:11.5px;font-weight:550;color:var(--muted);text-align:left;padding:7px 8px;background:var(--line2);white-space:nowrap}
.cpq-t td{padding:5px 8px;border-top:1px solid var(--line2);vertical-align:top}.cpq-t tr.cpq-gh th{background:transparent;color:var(--ink2);font-size:12px;font-weight:650;padding-top:12px;border-top:1px solid var(--line2)}
.cpq-t input,.cpq-t select{height:30px;font-size:12.5px;padding:0 7px;border-radius:6px;width:100%;box-sizing:border-box}
.cpq-seg{display:inline-flex;background:var(--line2);border-radius:8px;padding:2px;gap:2px}.cpq-seg button{all:unset;cursor:pointer;padding:0 9px;height:26px;line-height:26px;border-radius:6px;font-size:12px;color:var(--ink2);white-space:nowrap}.cpq-seg button:hover{color:var(--ink)}.cpq-seg.dis button{cursor:default}
.cpq-seg button.on{background:var(--surface);font-weight:650;box-shadow:0 1px 2px rgba(0,0,0,.25)}.cpq-seg button.s-in{color:#3E9B5E}.cpq-seg button.s-opt{color:#6FA3D8}.cpq-seg button.s-off{color:var(--muted)}
.cpq-nie{display:flex;align-items:center;gap:5px;font-size:11px;color:var(--muted);margin-top:4px}.cpq-nie input{width:auto!important;height:auto!important;margin:0}
.cpq-tools{display:flex;align-items:center;gap:8px 18px;flex-wrap:wrap;margin:-4px 0 8px}.cpq-help{margin:-4px 0 12px;font-size:12.5px;color:var(--muted);line-height:1.45}.cpq-help b{color:var(--ink2)}.cpq-t:not(.adv){min-width:620px}.cpq-lb b{display:block;font-weight:550;padding-top:6px}.cpq-lb{min-width:240px}
.cpq-qc{white-space:nowrap}.cpq-qc input{width:80px!important;display:inline-block}.cpq-qc em{font-style:normal;font-size:11.5px;color:var(--muted);margin-left:5px}.cpq-q{display:inline-block;padding-top:6px;font-variant-numeric:tabular-nums}
.cpq-pi,.cpq-mi{width:84px!important}.cpq-ai{width:70px!important}
.cpq-amt{text-align:right;font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap;padding-top:11px!important}.cpq-amt i{font-weight:500;color:var(--muted)}
.cpq-r.st-off,.cpq-r.st-nie{opacity:.5}.cpq-r.st-off .cpq-amt{color:var(--muted);font-weight:400}.cpq-r.st-opt .cpq-amt{color:#6FA3D8}.cpq-r.st-opt .cpq-amt::before{content:'voliteľné ';font-size:10.5px;font-weight:500}
.cpq-x{display:flex;align-items:center;gap:8px;margin-top:4px}.cpq-x select,.cpq-x input{max-width:260px}.cpq-x small{color:var(--muted);font-size:11.5px}
.cpq-lens{display:flex;flex-wrap:wrap;gap:4px 10px;margin-top:5px}.cpq-lens label{display:inline-flex;align-items:center;gap:4px;font-size:11.5px;color:var(--muted)}.cpq-lens input{width:62px!important}.cpq-lens em{font-style:normal}
.cpq-sum{display:grid;grid-template-columns:1fr 320px;gap:20px;margin-top:14px;align-items:start}.cpq-disc{display:grid;grid-template-columns:repeat(2,minmax(0,200px));gap:4px 16px}.cpq-disc .cpq-f{grid-template-columns:1fr}.cpq-disc .cpq-f>span{font-size:11.5px}.cpq-warn{grid-column:1/-1;color:#E0A33A;font-size:12px}.cpq-warn:empty{display:none}
.cpq-sum dl,.cpq-cr dl{margin:0;border:1px solid var(--line2);border-radius:10px;overflow:hidden}.cpq-sum dl>div,.cpq-cr dl>div{display:flex;justify-content:space-between;gap:10px;padding:6px 12px;border-top:1px solid var(--line2);font-size:13px}.cpq-sum dl>div:first-child,.cpq-cr dl>div:first-child{border-top:0}
.cpq-sum dt,.cpq-cr dt{color:var(--muted)}.cpq-sum dd,.cpq-cr dd{margin:0;font-variant-numeric:tabular-nums;font-weight:550}.cpq-sum .b,.cpq-cr .b{font-weight:650}.cpq-sum .b dt,.cpq-cr .b dt{color:var(--ink)}
.cpq-sum .b2,.cpq-cr .b2{background:color-mix(in srgb,#C0392B 12%,transparent)}.cpq-sum .b2 dt,.cpq-sum .b2 dd,.cpq-cr .b2 dt,.cpq-cr .b2 dd{color:var(--ink);font-weight:700}.cpq-sum .o dd{color:#6FA3D8}
.cpq-d{margin-top:12px;border:1px solid var(--line2);border-radius:10px;padding:0 12px}.cpq-d>summary{cursor:pointer;padding:10px 0;font-size:13.5px;font-weight:600}.cpq-d>summary small{font-weight:400;color:var(--muted)}.cpq-d[open]{padding-bottom:12px}
.cpq-bill{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:2px 22px}
.cpq-cost{display:grid;grid-template-columns:minmax(0,1fr) 320px;gap:20px}.cpq-cg{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:2px 18px;align-content:start}.cpq-cr .btn{margin-top:8px}
.cpq-out{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:14px;padding-top:14px;border-top:1px solid var(--line2)}.cpq-out>div b{display:block;font-size:13.5px}.cpq-out small{color:var(--muted);font-size:12px}
.modal.cpq-wide{max-width:900px;padding:0;overflow:hidden}.cpq-pv{display:flex;flex-direction:column;max-height:88vh}.cpq-pvh{display:flex;align-items:center;gap:8px;padding:12px 16px;border-bottom:1px solid var(--line)}
.cpq-pvb{overflow:auto;background:#8a8d93;padding:18px;flex:1}.cpq-pvs{width:794px;margin:0 auto;transform-origin:top center}.cpq-pvs .pg{box-shadow:0 4px 24px rgba(0,0,0,.3);margin-bottom:16px}
.cpq-pl{display:flex;flex-direction:column;gap:4px;max-height:60vh;overflow:auto}.cpq-pl label,.cpq-plh{display:grid;grid-template-columns:1fr 90px 90px 90px;gap:8px;align-items:center;font-size:13px}.cpq-pl input{height:32px}.cpq-pl em{font-style:normal;color:var(--muted);font-size:12px}.cpq-plh b{font-size:12px;color:var(--muted)}
.cpq-tabs{display:flex;gap:2px;border-bottom:1px solid var(--line);margin-top:-2px}.cpq-tabs button{all:unset;cursor:pointer;padding:9px 14px;font-size:14px;color:var(--muted);border-bottom:2px solid transparent;margin-bottom:-1px;display:inline-flex;align-items:center;gap:8px}.cpq-tabs button:hover{color:var(--ink)}.cpq-tabs button.on{color:var(--ink);font-weight:600;border-bottom-color:#C0392B}.cpq-tabs small{font-size:12px;color:var(--muted);font-weight:500}.cpq-tabs b{font-weight:650}
@media(max-width:1100px){.cpq-dg{grid-template-columns:1fr 1fr}.cpq-hd{grid-template-columns:1fr 1fr}.cpq-w2{grid-column:span 2}.cpq-sum,.cpq-cost{grid-template-columns:1fr}}
@media(max-width:700px){.cpq-tw{border:0;overflow:visible}.cpq-t,.cpq-t tbody{display:block;min-width:0!important}.cpq-t thead{display:none}.cpq-t tr.cpq-gh{display:block}.cpq-t tr.cpq-gh th{display:block;padding:12px 0 4px}
  .cpq-t tr.cpq-r{display:grid;grid-template-columns:1fr auto;gap:6px 10px;padding:10px 0;border-top:1px solid var(--line2)}.cpq-t tr.cpq-r td{border:0;padding:0!important}.cpq-t tr.cpq-r td:first-child,.cpq-t .cpq-lb{grid-column:1/-1}.cpq-lb b{padding-top:0}.cpq-lb{min-width:0}.cpq-amt{align-self:center;font-size:14px}
  .cpq-seg{display:flex}.cpq-seg button{flex:1;text-align:center;height:32px;line-height:32px;font-size:13px}.cpq-hd{grid-template-columns:1fr 1fr}.cpq-sum dl{order:-1}}
@media(max-width:700px){.cpq-dg,.cpq-bill,.cpq-cg{grid-template-columns:1fr}.cpq-s{padding:12px}.cpq-pvs{transform:scale(.45);margin-bottom:-600px}.cpq-disc{grid-template-columns:1fr 1fr}}
`;document.head.appendChild(css);
})();
