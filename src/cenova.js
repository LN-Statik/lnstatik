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
const dget=(p,k)=>{const d=(p.q||{}).d||{};if(d[k]!==undefined&&d[k]!=='')return d[k];if(k==='nazov')return String(p.title||'').replace(/_/g,' ');if(k==='miesto')return p.place||'';return ''};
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
  IT.forEach(t=>{const s=I[t.k]||{},st=s.st||t.def;let f='',auto=0,qty=0,price=s.price!==undefined&&s.price!==''?nz(s.price):(t.pk?priceOf(lg,t.pk):0),base=0,label=t[lg],extra='';
    if(t.lens){const L=lensOf(t.k);qty=L.reduce((a,x)=>a+x.m,0);const vol=L.reduce((a,x)=>a+x.v,0);base=c5(vol*price);auto=qty;extra=vol;f=qty?`${fmtN(qty,1)} m = ${fmtN(vol,3)} m³ × ${fmtN(price,2)} €/m³`:'zadaj dĺžky prierezov';label=qty?`${t[lg]}, ${fmtN(qty,1)} m`:t[lg];if(st==='in'||st==='opt')c.bk+=qty}
    else{auto=t.q?t.q(c):0;qty=s.qty!==undefined&&s.qty!==''?nz(s.qty):auto;
      if(t.k==='krov'){f=`${fmtN(qty,1)} m² × ${fmtN(price,2)} €/m²`+(dget(p,'ulozny')==='ano'?` + úložný priestor ${fmtN(priceOf(lg,'ulozny'))} €`:'')+(dget(p,'fv')==='ano'?` + fotovoltika ${fmtN(priceOf(lg,'fvm2'),2)} €/m²`:'');base=c5(qty*price)+(dget(p,'ulozny')==='ano'?c5(priceOf(lg,'ulozny')):0)+(dget(p,'fv')==='ano'?c5(pl*priceOf(lg,'fvm2')):0)}
      else if(t.deb){const ty=OPT.deb.find(x=>x[0]===(s.ty||'d25'))||OPT.deb[0];const m3=qty*ty[3]/1000*1.2;base=c5(m3*price);f=`${fmtN(qty,1)} m² → ${fmtN(m3,2)} m³ (+20 %) × ${fmtN(price,2)} €/m³`;extra=m3;label=ty[lg==='hu'?2:1]}
      else if(t.k==='podb'){const ks=Math.ceil(qty/3.125);base=c5(ks*price);f=`${fmtN(qty,1)} m² → ${ks} ks dosiek × ${fmtN(price,2)} €`;extra=ks}
      else if(t.k==='laty'){base=c5(qty*price);f=`${fmtN(qty)} m (plocha v sklone × 5,8) × ${fmtN(price,2)} €/m`;label=qty?`${t[lg]}, ${fmtN(qty)} m`:t[lg]}
      else if(t.k==='doprava'){base=c5(c5(qty)*price*2);f=`${fmtN(c5(qty))} km × 2 (tam aj späť) × ${fmtN(price,2)} €/km`}
      else if(t.k==='mont'){base=c5(qty*price)+(c.bk?c5(c.bk*price):0);f=`${fmtN(qty,1)} m² × ${fmtN(price,2)} €/m²`+(c.bk?` + BSH/KVH ${fmtN(c.bk,1)} m`:'')}
      else{base=c5(qty*price);f=`${fmtN(qty,1)} ${t.unit} × ${fmtN(price,2)} €`}
      if(t.min&&base>0&&base<t.min){base=t.min;f+=` (min. ${t.min} €)`}}
    if(t.typ&&s.typ)label=`${t[lg]}, ${s.typ}`;if(s.label)label=s.label;
    const man=s.man!==undefined&&s.man!=='';if(man)f='cena zadaná ručne';if(nz(s.add))f+=` + ${fmtN(nz(s.add))} €`;if(nz(s.disc))f+=` − zľava ${fmtN(nz(s.disc))} €`;const amt=Math.ceil((man?nz(s.man):base)+nz(s.add)-nz(s.disc));
    rows[t.k]={t,st,qty,auto,price,base,amt,label,extra,man,f,sub:t.sub?t.sub[lg]:null};
    if(st==='in'){if(t.cat==='MAT')mat+=amt;else pr+=amt}else if(st==='opt')opt+=amt});
  const sub=mat+pr,dE=nz(Q.disc),dP=nz(Q.discP),disc=dE+sub*dP/100,net=sub-disc,vat=Q.vat!==undefined&&Q.vat!==''?nz(Q.vat):(lg==='hu'?27:23),vatA=net*vat/100;
  return {lg,c,rows,mat,pr,sub,disc,dP,net,vat,vatA,gross:net+vatA,opt}}

// náklady krovu (hárok NÁKLADY): rezivo, plechy, výroba → odporúčaná jednotková cena
const CX={I:[8,1000],II:[6.5,800],III:[5,600]};
function cost(p){const K=(p.q||{}).cost||{},pl=nz(dget(p,'plocha'));const cx=CX[K.cx||'I']||CX.I;
  const rez=nz(K.rez),str=K.str!==undefined&&K.str!==''?nz(K.str):12.5,rc=K.rc!==undefined&&K.rc!==''?nz(K.rc):355,ks=nz(K.ks),kg=nz(K.kg),kc=K.kc!==undefined&&K.kc!==''?nz(K.kc):4,pom=nz(K.pom);
  const mr=K.mrez!==undefined&&K.mrez!==''?nz(K.mrez):rez*0.15,mc=K.mrc!==undefined&&K.mrc!==''?nz(K.mrc):300,pb=nz(K.pb)||45,ph=nz(K.ph)||145;const reziv=rez*(1+str/100)*rc,plech=kg*kc,pomoc=mr*mc,pomur=pom*pb/1000*ph/1000*rc,spoj=Math.ceil(pl*0.85/10)*10,mat=reziv+plech+pomoc+pomur+spoj;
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

const STS=[['in','V cene','<path d="M5 12.5l4.5 4.5L19 7.5"/>'],['opt','Voliteľne','<circle cx="12" cy="12" r="8.5"/><path d="M12 8v8M8 12h8"/>'],['off','Nie','<path d="M7 7l10 10M17 7L7 17"/>']];
const IIC={krov:'<path d="M2 19h20L12 5z"/><path d="M7 19l5-7 5 7M12 12v7"/>',bsh:'<rect x="3" y="8" width="18" height="8" rx="1"/><path d="M3 12h18"/>',kvh:'<rect x="3" y="8" width="18" height="8" rx="1"/><path d="M8 8v8M16 8v8"/>',laty:'<path d="M3 7h18M3 12h18M3 17h18"/>',deb:'<rect x="3" y="5" width="18" height="14" rx="1"/><path d="M3 9.5h18M3 14h18"/>',stit:'<path d="M3 20h18L12 6z"/><path d="M8 20v-5h8v5"/>',podb:'<path d="M3 9l9-5 9 5"/><path d="M3 9h18v3H3z"/>',kryt:'<path d="M3 11l9-7 9 7"/><path d="M5 10v9h14v-9"/><path d="M5 14h14"/>',odkv:'<path d="M3 7h18v3a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3z"/><path d="M17 13v7"/>',spoj:'<path d="M12 3v14M9 6h6M10 17l2 4 2-4"/>',mont:'<path d="M14 5l5 5-9 9H5v-5z"/><path d="M12 7l5 5"/>',mfol:'<path d="M3 10l9-6 9 6v9H3z"/><path d="M3 14h18"/>',mdeb:'<path d="M14 5l5 5-9 9H5v-5z"/>',mstit:'<path d="M14 5l5 5-9 9H5v-5z"/>',mopl:'<path d="M14 5l5 5-9 9H5v-5z"/>',mkryt:'<path d="M14 5l5 5-9 9H5v-5z"/>',modk:'<path d="M14 5l5 5-9 9H5v-5z"/>',mine:'<path d="M14 5l5 5-9 9H5v-5z"/>',doprava:'<path d="M2 6h12v10H2zM14 9h4l4 4v3h-8"/><circle cx="6" cy="17.5" r="1.8"/><circle cx="18" cy="17.5" r="1.8"/>',lerak:'<path d="M3 8l9-5 9 5v8l-9 5-9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',zeriav:'<path d="M5 21V4h3v17M3 21h8M8 5h13M8 5l5 4M18 5v6"/><path d="M16.5 11h3v2h-3z"/>'};
const iic=k=>`<svg viewBox="0 0 24 24">${IIC[k]||''}</svg>`;const COMMON=['krov','bsh','kvh','laty','stit','mont','doprava','zeriav'];
function fhtml(id,p,R,t){const r=R.rows[t.k],Q=p.q||{},s=(Q.it||{})[t.k]||{},lg=R.lg,dis=!ed(p);
  const chip=(path,val,txt,cls)=>`<span class="cpq-ch${cls?' '+cls:''}" ${dis?'':`tabindex="0" role="button" title="Klikni a zmeň" onclick="CPQ.edit(this,'${id}','${path}','${String(val).replace(/'/g,'')}')" onkeydown="if(event.key==='Enter')this.click()"`}>${txt}</span>`;
  const pre='it.'+t.k+'.',pc=t.pk?priceOf(lg,t.pk):0,chg=s.price!==undefined&&s.price!==''&&nz(s.price)!==pc;
  const P=u=>chip(pre+'price',fmtN(r.price,2).replace(/\s/g,''),`${fmtN(r.price,2)} ${u}`,chg?'chg':'')+(chg&&!dis?`<button class="cpq-rs" title="Vrátiť cenníkovú cenu ${fmtN(pc,2)}" onclick="CPQ.set('${id}','${pre}price','');CPQ.re('${id}')">↺ ${fmtN(pc,2)}</button>`:'');
  const qo=s.qty!==undefined&&s.qty!=='';const Qc=(u,d)=>chip(pre+'qty',fmtN(r.qty,d==null?1:d).replace(/\s/g,''),`${fmtN(r.qty,d==null?1:d)} ${u}`,qo?'chg':'')+(qo&&!dis?`<button class="cpq-rs" title="Vrátiť vypočítané množstvo" onclick="CPQ.set('${id}','${pre}qty','');CPQ.re('${id}')">↺ ${fmtN(r.auto,1)}</button>`:'');
  let h='';
  if(r.man)h=`cena zadaná ručne ${chip(pre+'man',s.man,eur0(nz(s.man)),'chg')}`;
  else if(t.lens)h=r.qty?`${fmtN(r.qty,1)} m → ${fmtN(r.extra,3)} m³ × ${P('€/m³')}`:'zadaj dĺžky prierezov vyššie';
  else if(t.deb)h=`${Qc('m²')} → ${fmtN(r.extra,2)} m³ (+20 % prekrytie) × ${P('€/m³')}`;
  else if(t.k==='podb')h=`${Qc('m²')} → ${fmtN(r.extra)} ks dosiek × ${P('€/ks')}`;
  else if(t.k==='doprava')h=`${chip('km',Q.km||'0',`${fmtN(nz(Q.km))} km`)} × 2 (tam aj späť) × ${P('€/km')}`;
  else if(t.k==='krov')h=`${Qc('m²')} × ${P('€/m²')}${dget(p,'ulozny')==='ano'?` <i>+ úložný priestor ${fmtN(priceOf(lg,'ulozny'))} €</i>`:''}${dget(p,'fv')==='ano'?` <i>+ fotovoltika ${fmtN(priceOf(lg,'fvm2'),2)} €/m²</i>`:''}`;
  else if(t.k==='mont')h=`${Qc('m²')} × ${P('€/m²')}${R.c.bk?` <i>+ BSH/KVH ${fmtN(R.c.bk,1)} m</i>`:''}`;
  else if(t.k==='laty')h=`${Qc('m',0)} × ${P('€/m')} <i>(plocha v sklone × 5,8)</i>`;
  else h=`${Qc(t.unit)} × ${P(t.unit==='kpl'?'€':'€/'+t.unit)}`;
  if(t.min&&!r.man&&r.base===t.min)h+=` <i>(min. ${t.min} €)</i>`;
  if(nz(s.add))h+=` <i>+ pridaná hodnota ${fmtN(nz(s.add))} €</i>`;if(nz(s.disc))h+=` <i>− zľava ${fmtN(nz(s.disc))} €</i>`;
  return h}
function part4(id,p){const Q=p.q||{},R=calc(p),lg=R.lg,dis=!ed(p),showAll=S.cpqAll,OP=S.cpqOpen||(S.cpqOpen={});
  const hidden=IT.filter(t=>!COMMON.includes(t.k)&&R.rows[t.k].st==='off');
  const row=t=>{const r=R.rows[t.k],s=(Q.it||{})[t.k]||{};if(!showAll&&r.st==='off'&&!COMMON.includes(t.k))return '';const pre='it.'+t.k+'.';const st=r.st==='nie'?'off':r.st,on=st!=='off',ok=OP[id+t.k];
    const seg=`<div class="cpq-st3${dis?' dis':''}">${STS.map(([k,n,ic])=>`<button type="button" class="${k===st?'on s-'+k:''}" ${dis?'disabled':`onclick="CPQ.st('${id}','${t.k}','${k}')"`}><svg viewBox="0 0 24 24">${ic}</svg><span>${n}</span></button>`).join('')}</div>`;
    let ex='';
    if(on&&t.lens){const L=s.len||{};ex=`<div class="cpq-lens">${(t.k==='bsh'?BSH.map(h=>[h,'140/'+h]):KVH.map(([b,h])=>[b+'x'+h,b+'/'+h])).map(([kk,n])=>`<label><span>${n}</span>${inp(pre+'len.'+kk,L[kk]||'',{n:1,ph:'0',dis})}<em>m</em></label>`).join('')}</div>`}
    if(on&&t.deb)ex=`<div class="cpq-ex"><select data-f="${pre}ty" data-re="1"${dis?' disabled':''}>${OPT.deb.map(x=>`<option value="${x[0]}"${x[0]===(s.ty||'d25')?' selected':''}>${esc(x[1])}</option>`).join('')}</select></div>`;
    if(on&&t.typ)ex=`<div class="cpq-ex">${inp(pre+'typ',s.typ||'',{ph:t.k==='mine'?'čo sa montuje':'typ, výrobca, farba…',dis})}</div>`;
    const panel=ok&&!dis?`<div class="cpq-adv"><label><span>+ pridaná hodnota</span>${inp(pre+'add',s.add||'',{n:1,ph:'0',dis})}<em>€</em></label><label><span>− zľava</span>${inp(pre+'disc',s.disc||'',{n:1,ph:'0',dis})}<em>€</em></label><label><span>cena ručne</span>${inp(pre+'man',s.man||'',{n:1,ph:fmtN(r.base),dis})}<em>€</em></label><label class="cpq-w"><span>vlastný text v ponuke</span>${inp(pre+'label',s.label||'',{ph:r.label,dis})}</label>
      ${!on?`<label class="cpq-nie"><input type="checkbox" ${r.st==='nie'?'checked':''} onchange="CPQ.st('${id}','${t.k}',this.checked?'nie':'off')"> uviesť v ponuke „${lg==='hu'?'nem':'nie'}“ (napr. montáž nie je v cene)</label>`:''}
      ${(!window.AUTH||!AUTH.srv||AUTH.admin)&&t.pk&&s.price!==undefined&&s.price!==''&&nz(s.price)!==priceOf(lg,t.pk)?`<button class="hlink" onclick="CPQ.toPrice('${id}','${t.k}')">uložiť ${fmtN(nz(s.price),2)} € ako cenníkovú cenu (${lg.toUpperCase()})</button>`:''}</div>`:'';
    return `<div class="cpq-it st-${st}${r.st==='nie'?' nie':''}" data-k="${t.k}"><div class="cpq-ic">${iic(t.k)}</div><div class="cpq-im"><div class="cpq-ih"><b data-notr>${esc(s.label||t[UI()===2?'hu':'sk'])}</b>${seg}</div>
      ${on?`${ex}<div class="cpq-fx" data-c="f.${t.k}">${fhtml(id,p,R,t)}</div>`:r.st==='nie'?`<div class="cpq-fx"><i>v ponuke bude uvedené „${lg==='hu'?'nem':'nie'}“</i></div>`:''}${panel}</div>
      <div class="cpq-ia"><div data-c="a.${t.k}">${on?`${st==='opt'?'<small>voliteľné</small>':''}${eur0(r.amt)}`:'<small>nie je v ponuke</small>'}</div>${dis?'':`<button class="cpq-more${ok?' on':''}" title="Pridaná hodnota, zľava, ručná cena…" onclick="S.cpqOpen['${id+t.k}']=!S.cpqOpen['${id+t.k}'];CPQ.re('${id}')"><svg viewBox="0 0 24 24"><circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/></svg></button>`}</div></div>`};
  const grp=(cat,title)=>`<div class="cpq-gt"><span>${title}</span><b data-c="t.${cat==='MAT'?'mat':'pr'}">${eur0(cat==='MAT'?R.mat:R.pr)}</b></div>${IT.filter(t=>t.cat===cat).map(row).join('')}`;
  const objO=objOf(p);
  return `<section class="cpq-s cpq-p4"><header><div><h3>Nacenenie</h3><small>Zapni, čo ponúkaš. Podčiarknuté čísla (množstvo, cena) zmeníš kliknutím. Ponuka bude <b>${lg==='hu'?'v maďarčine':'v slovenčine'}</b>.</small></div><span class="pjsp"></span>${!window.AUTH||!AUTH.srv||AUTH.admin?`<button class="btn sm" onclick="CPQ.prices()">Cenník a fotka</button>`:''}</header>
   <div class="cpq-pz"><div class="cpq-pcol">
    <div class="cpq-list">${grp('MAT','Materiál')}${grp('PR','Práca')}</div>
    ${hidden.length||showAll?`<button class="cpq-addmore" onclick="S.cpqAll=!S.cpqAll;CPQ.re('${id}')">${showAll?'Skryť nepoužité položky':`+ Ďalšie položky <small>${hidden.map(t=>t.sk.split(' (')[0]).slice(0,5).join(', ')}${hidden.length>5?'…':''}</small>`}</button>`:''}
    <div data-c="pl">${plHtml(id,p)}</div>
    ${costHtml(id,p)}
    <details class="cpq-d"${Q.notes?' open':''}><summary>Poznámky v ponuke <small>(podmienky, záloha, záruka – predvolené podľa trhu)</small></summary><textarea data-f="notes" rows="8"${dis?' disabled':''}>${esc(Q.notes!=null?Q.notes:NOTES[lg].join('\n'))}</textarea><small class="dim">Každý riadok = jedna odrážka. ${Q.notes!=null&&!dis?`<button class="hlink" onclick="CPQ.set('${id}','notes',null);CPQ.re('${id}')">obnoviť predvolené</button>`:''}</small></details>
    <details class="cpq-d"><summary>Objednávateľ a fakturačné údaje <small>(do objednávky)</small></summary><div class="cpq-bill">
      <label class="cpq-f"><span>Objednávateľ</span><div class="cpq-c cpq-ro" data-notr>${esc(p.client||'—')}</div></label>
      <label class="cpq-f"><span>Telefón</span><div class="cpq-c">${inp('ophone',Q.ophone!=null?Q.ophone:(objO.phone||''),{dis})}</div></label>
      <label class="cpq-f"><span>E-mail</span><div class="cpq-c">${inp('omail',Q.omail!=null?Q.omail:(objO.email||''),{dis})}</div></label>
      ${[['bn','Meno a priezvisko / firma'],['ba','Adresa'],['bm','Miesto, PSČ'],['bico',lg==='hu'?'Adószám':'IČO'],['bdic','DIČ'],['bicd','IČ DPH'],['bt','Telefónne číslo'],['be','E-mail']].map(([k,l])=>`<label class="cpq-f"><span>${l}</span><div class="cpq-c">${inp('bill.'+k,(Q.bill||{})[k]||'',{dis})}</div></label>`).join('')}
    </div></details>
   </div>
   <div class="cpq-side"><div class="cpq-sc">
    <div class="cpq-sr"><span>Materiál</span><b data-c="t.mat2">${eur0(R.mat)}</b></div><div class="cpq-sr"><span>Práca</span><b data-c="t.pr2">${eur0(R.pr)}</b></div>
    <div class="cpq-sr cpq-sd"><span>Zľava z celku</span><div>${inp('disc',Q.disc||'',{n:1,ph:'0',dis})}<em>€</em>${inp('discP',Q.discP||'',{n:1,ph:'0',dis})}<em>%</em></div></div>
    <div class="cpq-sr" data-c="t.discrow">${R.disc?`<span></span><b class="cpq-neg">− ${eur0(R.disc)}</b>`:''}</div>
    <div class="cpq-tt"><span>Celkom bez DPH</span><b data-c="t.net">${eur(R.net,'sk')}</b></div>
    <div class="cpq-sr"><span>DPH <select data-f="vat"${dis?' disabled':''}>${[[lg==='hu'?27:23,(lg==='hu'?27:23)+' %'],[0,'0 % (prenesenie)'],[lg==='hu'?23:27,(lg==='hu'?23:27)+' %']].map(([v,n])=>`<option value="${v}"${R.vat===v?' selected':''}>${n}</option>`).join('')}</select></span><b data-c="t.vat">${eur(R.vatA,'sk')}</b></div>
    <div class="cpq-sr cpq-g2"><span>Celkom s DPH</span><b data-c="t.gross">${eur(R.gross,'sk')}</b></div>
    <div class="cpq-sr cpq-o"><span>Voliteľné položky</span><b data-c="t.opt">${R.opt?'+ '+eur0(R.opt):'—'}</b></div>
    <small class="cpq-warn" data-c="dwarn">${R.dP>8?'Zľava nad 8 % – treba schválenie.':''}</small><small class="cpq-warn" data-c="kwarn">${kmWarn(R)}</small>
    <div class="cpq-sx"><label><span>Platnosť ponuky</span>${inp('valid',Q.valid||'',{n:1,ph:'30',dis})}<em>dní</em></label><label class="cpq-sv"><span>Poznámka v ponuke</span><textarea data-f="vnote" rows="2" placeholder="napr. Doprava je počítaná pri vývoze 2 krovov súčasne."${dis?' disabled':''}>${esc(Q.vnote||'')}</textarea></label></div>
   </div></div></div></section>`}
// ---------- výsledok obchodu: ako som predal ----------
function listCalc(p){const q=JSON.parse(JSON.stringify(p.q||{}));Object.values(q.it||{}).forEach(x=>{delete x.price;delete x.man;delete x.add;delete x.disc});q.disc='';q.discP='';return calc({...p,q})}
function plHtml(id,p){const R=calc(p),L=listCalc(p),C=cost(p),lg=R.lg,Q=p.q||{},I=Q.it||{};if(!(R.net>0))return '';
  const ch=[];IT.forEach(t=>{const r=R.rows[t.k],l=L.rows[t.k],s=I[t.k]||{};if(r.st!=='in')return;const d=r.amt-l.amt;if(!d)return;const why=[];
    if(s.man!==undefined&&s.man!=='')why.push('cena zadaná ručne');else if(s.price!==undefined&&s.price!==''&&t.pk)why.push(`${fmtN(nz(s.price),2)} € namiesto ${fmtN(priceOf(lg,t.pk),2)} €`);
    if(nz(s.add))why.push('pridaná hodnota');if(nz(s.disc))why.push('zľava');ch.push([t.sk,why.join(', '),d])});
  if(R.disc)ch.push(['Zľava z celku',R.dP?`${fmtN(R.dP,1)} %`:'',-R.disc]);
  const diff=R.net-L.net,pct=L.net?diff/L.net*100:0;
  const kr=R.rows.krov,krIn=kr.st==='in',zk=krIn&&C.ok?kr.amt-C.fin:null,zk0=krIn&&C.ok?kr.amt-C.spolu:null,mz=zk0!=null&&kr.amt?zk0/kr.amt*100:null;
  const v=zk!=null&&zk0<0?['bad','Strata na kroví','Predajná cena krovu nepokrýva ani náklady.']:zk!=null&&zk<0?['warn','Zisk pod plánom','Krov je predaný pod náklady s réžiou a ziskom.']:diff<0?['warn','Predané pod cenníkom',`O ${eur0(-diff)} (${fmtN(-pct,1)} %) menej, ako by bolo podľa cenníka.`]:diff>0?['ok','Predané nad cenníkom',`O ${eur0(diff)} (${fmtN(pct,1)} %) viac, ako by bolo podľa cenníka.`]:['ok','Predané podľa cenníka','Ceny zodpovedajú cenníku.'];
  return `<div class="cpq-pl2"><div class="cpq-plhd"><span class="cpq-vd ${v[0]}">${v[0]==='ok'?'<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>':v[0]==='bad'?'<svg viewBox="0 0 24 24"><path d="M7 7l10 10M17 7L7 17"/></svg>':'<svg viewBox="0 0 24 24"><path d="M12 7v6M12 17h.01"/></svg>'}</span><div><b>Ako som predal: ${v[1]}</b><small>${v[2]}</small></div></div>
    <div class="cpq-plg"><div><span>Podľa cenníka</span><b>${eur0(L.net)}</b></div><div><span>Predaná cena</span><b>${eur0(R.net)}</b></div><div class="${diff<0?'neg':diff>0?'pos':''}"><span>Rozdiel</span><b>${diff>0?'+':''}${eur0(diff)}</b></div>
      <div class="${zk0==null?'':zk0<0?'neg':'pos'}"><span>Zisk na kroví</span><b>${zk0==null?'—':eur0(zk0)}</b>${mz!=null?`<small>marža ${fmtN(mz,1)} %</small>`:''}</div></div>
    ${ch.length?`<div class="cpq-plc"><h5>Čo som zmenil oproti cenníku</h5>${ch.map(([n,w,d])=>`<div><span>${esc(n)}${w?` <i>${esc(w)}</i>`:''}</span><b class="${d<0?'neg':'pos'}">${d>0?'+':''}${eur0(d)}</b></div>`).join('')}</div>`:''}
    ${krIn&&!C.ok?`<p class="cpq-pln">Zisk na kroví sa ukáže po vyplnení <b>Kalkulácie nákladov krovu</b> (projektant z Pamiru: rezivo, plechy).</p>`:krIn?`<p class="cpq-pln">Náklady krovu ${eur0(C.spolu)} (materiál ${eur0(C.mat)}, projekcia ${eur0(C.proj)}, výroba ${eur0(C.vyr)}) · s réžiou a plánovaným ziskom ${eur0(C.fin)} · predané za ${eur0(kr.amt)}. Montáž a doprava sa porovnávajú len s cenníkom.</p>`:''}
  </div>`}
function edit(el,id,path,val){if(el.querySelector&&el.tagName==='INPUT')return;const i=document.createElement('input');i.className='cpq-chi';i.inputMode='decimal';i.dataset.f=path;i.value=String(val||'').replace(/\s/g,'');el.replaceWith(i);i.focus();i.select();
  i.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key==='Escape')i.blur()});i.addEventListener('blur',()=>setTimeout(()=>re(id),0))}
function toPrice(id,k){const p=S.items[id],lg=lgOf(p),t=IT.find(x=>x.k===k),v=nz(((p.q||{}).it||{})[k].price);const cur=JSON.parse(JSON.stringify(tset().cpPrice||{}));cur[lg]={...(cur[lg]||{}),[t.pk]:v};
  const base=S.items.tsettings||{ptpl:settings().ptpl,pcard:settings().pcard,ptplDef:settings().ptplDef,ptplDefCp:settings().ptplDefCp};save('tsettings',{...base,kind:'tsettings',cpPrice:cur});setPath(id,'it.'+k+'.price','');re(id);toast(`Cenník ${lg.toUpperCase()}: ${t.sk} = ${fmtN(v,2)} €`)}
const kmWarn=R=>{const r=R.rows.doprava;return r&&r.st==='in'&&r.amt>0&&r.amt<200?'Doprava pod 200 € – zvyčajne min. 200 €.':''};
const objOf=p=>{const n=String(p.client||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();return Object.values(S.items).find(v=>v&&v.kind==='objed'&&String(v.name||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim()===n)||{}};
const qno=p=>{const r=(p.q||{}).rev||0;return String(p.no||'')+(r?'_'+r:'')};

function costHtml(id,p){const K=(p.q||{}).cost||{},C=cost(p),dis=!ed(p),f=(k,l,u,ph)=>`<label class="cpq-f"><span>${l}</span><div class="cpq-c">${inp('cost.'+k,K[k]!==undefined?K[k]:'',{n:1,ph:ph||'',dis})}<em>${u}</em></div></label>`;
  return `<details class="cpq-d"${K.rez?' open':''}><summary>Kalkulácia nákladov krovu <small>(interná – vypĺňa projektant po návrhu z Pamiru)</small></summary>
    <div class="cpq-cost"><div class="cpq-cg">
      <label class="cpq-f"><span>Komplikovanosť</span><div class="cpq-c"><select data-f="cost.cx"${dis?' disabled':''}>${[['I','I – jednoduchá (sedlo)'],['II','II – veľa tvarov (valba)'],['III','III – veľa plechov (plochá)']].map(([v,n])=>`<option value="${v}"${(K.cx||'I')===v?' selected':''}>${n}</option>`).join('')}</select></div></label>
      <div class="cpq-cgh">Rezivo</div>${f('rez','Do výroby (väzníky)','m³')}${f('rc','Cena','€/m³','355')}${f('str','Stratné','%','12,5')}<span></span>${f('mrez','Montážne (stuženie, zavetrenie)','m³',fmtN(nz(K.rez)*0.15,2))}${f('mrc','Cena','€/m³','300')}
      <div class="cpq-cgh">Pomúrnica</div>${f('pom','Dĺžka','m')}<label class="cpq-f"><span>Profil</span><div class="cpq-c">${inp('cost.pb',K.pb||'',{n:1,ph:'45',dis})}<em>/</em>${inp('cost.ph',K.ph||'',{n:1,ph:'145',dis})}<em>mm</em></div></label>
      <div class="cpq-cgh">Styčníkové plechy</div>${f('ks','Počet','ks')}${f('kg','Hmotnosť','kg')}${f('kc','Cena','€/kg','4')}<span></span>
      <div class="cpq-cgh">Prirážky</div>${f('rez6','Réžia','%','6')}${f('zisk','Zisk','%','6')}
      <p class="cpq-pam">Údaje vypĺňa projektant z výstupu Pamiru. Neskôr sa sem bude dať načítať priamo export z Pamiru (Excel).</p>
    </div><div class="cpq-cr" data-c="cost">${costRes(id,p,C)}</div></div></details>`}
const costRes=(id,p,C)=>C.ok?`<dl><div><dt>Rezivo do výroby</dt><dd>${eur0(C.reziv)}</dd></div><div><dt>Montážne rezivo</dt><dd>${eur0(C.pomoc)}</dd></div><div><dt>Pomúrnica + plechy + spoj. mat.</dt><dd>${eur0(C.pomur+C.plech+C.spoj)}</dd></div><div><dt>Projekcia</dt><dd>${eur0(C.proj)}</dd></div><div><dt>Výroba (píla ${C.hp} h, lis ${C.hl} h)</dt><dd>${eur0(C.vyr)}</dd></div><div><dt>Spolu náklady</dt><dd>${eur0(C.spolu)}</dd></div><div class="b"><dt>S réžiou a ziskom</dt><dd>${eur0(C.fin)}</dd></div><div class="b2"><dt>Odporúčaná cena krovu</dt><dd>${fmtN(C.m2,2)} €/m²</dd></div></dl>${ed(p)?`<button class="btn sm" onclick="CPQ.useCost('${id}')">Použiť ako jednotkovú cenu krovu</button>`:''}`:'<p class="dim">Zadaj pôdorysnú plochu, rezivo (m³) a plechy – vypočíta sa náklad a odporúčaná cena za m².</p>';

// ---------- živý prepočet ----------
function refresh(id){const p=S.items[id];const root=document.getElementById('cpq');if(!p||!root)return;const R=calc(p),miss=missing(p);
  const set=(k,h)=>root.querySelectorAll(`[data-c="${k}"]`).forEach(e=>{if(e.innerHTML!==h)e.innerHTML=h});
  set('miss',miss.length?`Chýba ${miss.length} z ${REQ.length}`:'Kompletné');root.querySelectorAll('[data-c="miss"]').forEach(e=>e.className='cpq-st '+(miss.length?'w':'ok'));
  if(S.cpqMiss===id)root.querySelectorAll('.cpq-f[data-k]').forEach(e=>{const k=e.dataset.k;e.classList.toggle('bad',REQ.includes(k)&&!dget(p,k))});
  set('geo',geoTxt(p));
  IT.forEach(t=>{const r=R.rows[t.k];const st=r.st==='nie'?'off':r.st;set('a.'+t.k,st!=='off'?`${st==='opt'?'<small>voliteľné</small>':''}${eur0(r.amt)}`:'<small>nie je v ponuke</small>');{const fe=root.querySelector(`[data-c="f.${t.k}"]`);if(fe&&!fe.contains(document.activeElement))fe.innerHTML=fhtml(id,{...p,id},R,t)}set('q.'+t.k,fmtN(r.qty,1));if(t.deb)set('x.'+t.k,fmtN(r.extra,2)+' m³');if(t.k==='podb')set('x.podb',fmtN(r.extra)+' ks dosiek');
    const tr=root.querySelector(`.cpq-it[data-k="${t.k}"]`);if(tr){const qi=tr.querySelector('.cpq-qi');if(qi)qi.placeholder=fmtN(r.auto,1);const pi=tr.querySelector('.cpq-pi');if(pi)pi.placeholder=fmtN(r.price,2);const mi=tr.querySelector('.cpq-mi');if(mi)mi.placeholder=fmtN(r.base)}});
  set('t.mat',eur0(R.mat));set('t.pr',eur0(R.pr));set('t.mat2',eur0(R.mat));set('t.pr2',eur0(R.pr));set('t.discrow',R.disc?`<span></span><b class="cpq-neg">− ${eur0(R.disc)}</b>`:'');set('t.opt',R.opt?'+ '+eur0(R.opt):'—');set('t.net',eur(R.net,'sk'));set('t.vatl','DPH '+R.vat+' %');set('t.vat',eur(R.vatA,'sk'));set('t.gross',eur(R.gross,'sk'));set('t.opt',R.opt?eur0(R.opt):'—');
  set('dwarn',R.dP>8?'Zľava nad 8 % – treba schválenie.':'');set('kwarn',kmWarn(R));set('cost',costRes(id,p,cost(p)));set('pl',plHtml(id,{...p,id}));
  const tb=document.getElementById('cpqTabs');if(tb)tb.innerHTML=tabsInner(id,{...p,id},root.dataset.k);set('hint',root.dataset.k==='s1'&&miss.length?`Vyplň ešte ${miss.length} ${miss.length===1?'údaj':miss.length<5?'údaje':'údajov'} označené hviezdičkou.`:'');
  const ti=document.getElementById('cpqTi');if(ti)ti.textContent=miss.length?'chýbajú údaje pre návrh':R.net?Math.round(R.net).toLocaleString('sk-SK')+' € bez DPH':''}
const totPill=R=>R.net?`<b>${eur0(R.net)}</b> bez DPH`:'';
function bind(id){const root=document.getElementById('cpq');if(!root||root.dataset.b===id)return;root.dataset.b=id;
  const h=e=>{const el=e.target;const f=el.dataset&&el.dataset.f;if(!f)return;let v=el.value;setPath(id,f,v);
    if(el.dataset.re&&e.type==='change'){re(id);return}refresh(id)};
  root.addEventListener('input',h);root.addEventListener('change',e=>{if(e.target.tagName==='SELECT')h(e)})}
function re(id){const root=document.getElementById('cpq');const p=S.items[id];if(!root||!p)return;const y=scrollY;root.innerHTML=inner(id,{...p,id},root.dataset.k||'s1');scrollTo(0,y)}
// ---------- kroky (záložky podľa postupu) ----------
const STEPS=[['pod','Podklady'],['s1','Údaje pre návrh'],['s3','Nacenenie'],['s4','Ponuka pre zákazníka']];
const dn=p=>(p.q||{}).done||{};
const okStep=(p,k)=>k==='s1'?!missing(p).length:k==='s3'?!!dn(p).s3&&calc(p).net>0:k==='s4'?!!dn(p).s4:!!dn(p)[k];
const isOpen=(p,k)=>{if(k==='pod')return true;const i=STEPS.findIndex(x=>x[0]===k);return STEPS.slice(0,i).filter(x=>x[0]!=='pod').every(x=>okStep(p,x[0]))};
function tab(id,p){let t=S.cpTab;if(t&&STEPS.concat([['log']]).some(x=>x[0]===t)&&(t==='log'||isOpen(p,t)))return t;if(!dn(p).pod&&missing(p).length)return 'pod';const f=STEPS.filter(x=>x[0]!=='pod').find(x=>!okStep(p,x[0]));return f&&isOpen(p,f[0])?f[0]:'s4'}
const stepNote=(p,k)=>{if(k==='s1'){const m=missing(p).length;return m?`chýba ${m}`:'hotové'}if(k==='s3'){const n=calc(p).net;return okStep(p,'s3')?eur0(n):n?eur0(n)+' – potvrď':''}if(k==='s4')return dn(p).s4?'PDF vytvorené':'';if(k==='pod')return dn(p).pod?'otvorené vždy':'výkresy, fotky';return ''};
function tabsInner(id,p,t){return STEPS.map(([k,n],i)=>{const ok=okStep(p,k),op=isOpen(p,k);return `<button class="${t===k?'on':''}${ok?' ok':''}" ${op?`onclick="S.cpTab='${k}';render()"`:'disabled title="Najprv dokonči predchádzajúci krok"'}><i>${ok?'<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>':i+1}</i><span>${n}<small>${stepNote(p,k)}</small></span></button>`}).join('<em></em>')+`<span class="pjsp"></span><button class="cpq-tlog${t==='log'?' on':''}" onclick="S.cpTab='log';render()">Priebeh a súbory</button>`}
function histRows(id,p){const H=p.qh||[],old=((p.q||{}).ver||[]).filter(v=>!H.some(h=>h.no===v.no));
  const row=(h,i)=>`<div class="cpq-vrow old"><div class="cpq-vn"><b data-notr>${esc(h.no)}</b><small>${esc(fd(h.at))}</small></div><div class="cpq-steps"><div class="cpq-sx2">${STEPS.map(([k,n])=>`<span class="ok"><i><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></i>${n}${k==='s3'?`<small>${eur0(h.net)}</small>`:''}</span>`).join('<em></em>')}</div><span class="pjsp"></span>${h.q?`<button class="btn sm" onclick="CPQ.prevH('${id}',${i})">Náhľad</button><button class="btn sm" onclick="CPQ.pdfH('${id}',${i})">PDF</button>`:'<small class="dim">bez uložených údajov</small>'}</div></div>`;
  return old.map(v=>row(v,-1)).join('')+H.map(row).join('')}
const tabs=(id,p,t)=>{const hasH=(p.qh||[]).length||((p.q||{}).ver||[]).length;return `<div class="cpq-vers">${histRows(id,p)}<div class="cpq-vrow cur"><div class="cpq-vn"><b data-notr>${esc(qno(p))}</b><small>${hasH?'aktuálna verzia':'cenová ponuka'}</small></div><div class="cpq-steps" id="cpqTabs">${tabsInner(id,p,t)}</div></div>
  ${ed(p)?`<div class="cpq-vadd"><button class="cpq-addv" onclick="CPQ.ver('${id}')" ${dn(p).s4?'':'disabled title="Najprv vytvor PDF aktuálnej ponuky"'}>+ Nová verzia ponuky <small>${dn(p).s4?'zmena ceny alebo rozsahu – vznikne '+esc(String(p.no)+'_'+(((p.q||{}).rev||0)+1)):'dostupné po vytvorení PDF aktuálnej ponuky'}</small></button></div>`:''}</div>`};
function navHtml(id,p,k){const i=STEPS.findIndex(x=>x[0]===k),prev=STEPS[i-1],next=STEPS[i+1];const m=k==='s1'?missing(p).length:0;
  return `<div class="cpq-nav">${prev?`<button class="btn" onclick="S.cpTab='${prev[0]}';render();scrollTo(0,0)">‹ Späť</button>`:'<span></span>'}<span class="cpq-hint" data-c="hint">${k==='s1'&&m?`Vyplň ešte ${m} ${m===1?'údaj':m<5?'údaje':'údajov'} označené hviezdičkou.`:''}</span>${next?`<button class="btn p" id="cpqNext" onclick="CPQ.next('${id}','${k}')">Ďalej: ${next[1]} ›</button>`:''}</div>`}
function outHtml(id,p){const Q=p.q||{},R=calc(p),dis=!ed(p);return `<section class="cpq-s"><div class="cpq-fin"><div><small>Cena bez DPH</small><b>${eur(R.net,'sk')}</b><span>s DPH ${eur(R.gross,'sk')}${R.opt?` · voliteľné položky ${eur0(R.opt)}`:''}</span></div>
    <div class="cpq-fa"><button class="btn" onclick="CPQ.prev('${id}','cp')">Náhľad ponuky</button><button class="btn p" onclick="CPQ.pdf('${id}','cp')">Stiahnuť ponuku (PDF)</button><button class="btn" onclick="CPQ.pdf('${id}','obj')">Objednávka (PDF)</button></div></div>
  <div data-c="pl">${plHtml(id,p)}</div><div class="cpq-out"><small>Číslo ponuky: <b data-notr>${esc(qno(p))}</b></small><span class="pjsp"></span>${tset().cpPhoto?`<label class="cpq-tg"><input type="checkbox" ${Q.noPhoto?'':'checked'} ${dis?'disabled':''} onchange="CPQ.set('${id}','noPhoto',!this.checked)"> s fotkou</label>`:''}</div></section>`}
const inner=(id,p,k)=>(k==='pod'?part3(id,p):k==='s1'?part1(id,p)+part2(id,p):k==='s3'?part4(id,p):outHtml(id,p))+navHtml(id,p,k);
function html(id,p,k){k=k||tab(id,p);setTimeout(()=>bind(id),0);return `<div class="cpq" id="cpq" data-k="${k}">${inner(id,p,k)}</div>`}
function next(id,k){const p=S.items[id];if(k==='s1'&&missing(p).length){S.cpqMiss=id;re(id);toast('Vyplň údaje označené hviezdičkou');const e=document.querySelector('.cpq-f.bad');if(e)e.scrollIntoView({behavior:'smooth',block:'center'});return}
  if(k==='s3'&&!(calc(p).net>0)){toast('Ponuka zatiaľ nemá žiadnu cenu');return}
  if(!dn(p)[k])setPath(id,'done.'+k,true);const i=STEPS.findIndex(x=>x[0]===k);S.cpTab=STEPS[i+1][0];render();scrollTo(0,0)}

// ---------- výstup: ponuka / objednávka ----------
const SUP={sk:{n:'Tectum Novum a.s.',a:'Zemné 1195',m:'94122 Zemné',ico:'34126473',dic:'2020414781',icd:'SK2020414781',t:'+421 905 318 034',e:'info@tectum.sk',w:'www.tectum.sk'},
           hu:{n:'Tectum Novum a.s.',a:'Zemné 1195',m:'94122 Szlovákia',ico:'HU30542367-2-51',t:'+36 30 338 13 03',e:'info@tectumnovum.hu',w:'www.tectumnovum.hu'}};
const NOTES={sk:['Nutná stavebná pripravenosť pre montáž väzníkov: zhotovené stužujúce vence, prievlaky, preklady (CP uvažuje so ŽB vencom alebo ŽB stropnou doskou).','Dodávateľ krovu nezodpovedá za statiku spodnej stavby.','Bezbariérový prístup k stavbe a manipulačný priestor bez elektrických vedení potrebný pre montáž so žeriavom zabezpečuje objednávateľ.','5 ročná záruka na strešnú konštrukciu platí v prípade montáže certifikovanými montážnikmi dodávateľa.','V prípade výrazného zvyšovania cien stavebných materiálov si vyhradzujeme právo na úpravu cien.','Záloha vo výške 70 % celkovej ceny sa platí vopred pri objednaní, zvyšných 30 % po dokončení výroby, najneskôr 3 pracovné dni pred dodávkou.','Cenová ponuka nezahŕňa montáž latovania, strešnú fóliu, pokrývačské a klampiarske práce.'],
  hu:['A tetőszerkezet telepítésének feltétele egyenletes, megfelelő teherbírású és rögzítésre alkalmas fogadó felület (pl. vasbeton koszorú).','A nem általunk kivitelezett tartószerkezetek statikájáért cégünk nem vállal felelősséget.','Égéskésleltetéssel és lángmentesítéssel cégünk nem foglalkozik.','Az építkezés helyszínének nyerges vontatóval való akadálymentes megközelíthetőségét a megrendelő biztosítja.','Az általunk vállalt 10 év jótállás kizárólag saját, erre szakosodott szerelő csapataink által felszerelt tető esetében érvényes.','Az ár 70%-a szerződéskötéskor, a fennmaradó 30% a gyártás befejezése után, legkésőbb 3 munkanappal szállítás előtt fizetendő.','Az árváltoztatás jogát jelentős mértékű építőanyag áremelkedés esetére fenntartjuk.','Ajánlatunk a tető fóliázását, lécezését, tetőfedő és bádogos munkákat nem tartalmazza.']};
const TX={sk:{cp:'CENOVÁ PONUKA',obj:'OBJEDNÁVKA',date:'Dátum',valid:'Platnosť',site:'ÚDAJE STAVBY',cust:'OBJEDNÁVATEĽ',cont:'KONTAKTNÁ OSOBA',place:'Miesto stavby',parc:'Parcelné číslo',title:'VÄZNÍKOVÝ KROV',title2:'VÄZNÍKOVÝ KROV A STREŠNÁ KRYTINA',intro:'Cenová ponuka je vypracovaná na základe objednávateľom dodaných podkladov a vzťahuje sa výlučne na priloženú výkresovú dokumentáciu.',geo:'Geometrické údaje strechy',load:'Zaťaženie',
    g:['Tvar strechy','Sklon strechy','Pôdorysná plocha','Vyloženie od múru','Tvar rímsy','Zaťažovacia šírka nosníkov'],l:['Horný pás','Spodný pás','Vietor','Sneh','Úložný priestor','Fotovoltika'],bySite:'podľa miesta stavby',byStat:'podľa statiky',mat:'MATERIÁL',pr:'PRÁCA',tot:'celkom',notes:'POZNÁMKY',disc:'zľava',net:'celkom bez DPH',vat:'DPH',gross:'celkom s DPH',opt:'OPCIONÁLNE',optNet:'bez DPH',yes:'áno',no:'nie',bill:'Fakturačné údaje (prosím vyplňte)',sup:'Údaje dodávateľa',bl:['Meno a priezvisko','Adresa','Miesto, PSČ','IČO','DIČ','IČ DPH','Telefónne číslo','E-mail'],sl:['Obchodné meno','Adresa','Miesto','IČO','DIČ','IČ DPH','Telefónne číslo','E-mail'],plA:'Pôdorysná plocha strechy',sign:'Dátum a podpis objednávateľa',rc:'prenesenie daňovej povinnosti',cpT:'Cenová ponuka',objT:'Objednávka',roof:'Údaje strechy',work:'Stavba',dims:'Rozmery',desc:'Popis',amt:'Suma',optT:'Opcionálne',optCol:'Spolu bez DPH',payT:'Platobné podmienky',gdpr:'Vaše osobné údaje spracúvame v súlade s nariadením Európskeho parlamentu a Rady (EÚ) 2016/679 (GDPR).'},
  hu:{cp:'ÁRAJÁNLAT',obj:'MEGRENDELÉS',date:'Kelt.',valid:'Érvényes',site:'MUNKA',cust:'MEGRENDELŐ',cont:'ÜGYINTÉZŐ',place:'Helyszín',parc:'Helyrajzi szám',title:'SZEGLEMEZES TETŐSZERKEZET',title2:'SZEGLEMEZES TETŐSZERKEZET ÉS TETŐHÉJAZAT',intro:'Az ajánlat a rendelkezésünkre bocsájtott dokumentumok alapján készült és kizárólag a mellékelt tervrajzokra vonatkozik.',geo:'Geometriai adatok',load:'Terhelési adatok',
    g:['Tetőforma','Hajlásszög','Tető alapterülete','Ereszkilógás (tartófaltól)','Ereszkialakítás','Tartók távolsága'],l:['Felső öv','Alsó öv','Szélteher','Hóteher','Rakodótér','Napelem'],bySite:'statikai méretezés alapján',byStat:'statikai méretezés alapján',mat:'ANYAGDÍJ',pr:'MUNKADÍJ',tot:'összesen',notes:'MEGJEGYZÉSEK',disc:'Kedvezmény',net:'összesen nettó',vat:'ÁFA',gross:'összesen bruttó',opt:'OPCIONÁLIS',optNet:'nettó',yes:'igen',no:'nem',bill:'Számlázási adatok (kérjük kitölteni)',sup:'Szállító adatai',bl:['Név','Cím','Település, irányítószám','Adószám','–','–','Telefonszám','E-mail'],sl:['Cégnév','Cím','Település','Adószám','','','Telefonszám','E-mail'],plA:'Tető alapterülete',sign:'Dátum és a megrendelő aláírása',rc:'fordított adózás',cpT:'Árajánlat',objT:'Megrendelés',roof:'Tető adatai',work:'Munka',dims:'Méretek',desc:'Leírás',amt:'Összeg',optT:'Opcionális',optCol:'Összesen nettó',payT:'Fizetési feltételek',gdpr:'Tájékoztatjuk, hogy személyes adatait az Európai Parlament és a Tanács 2016. április 27-i (EU) 2016/679 rendelete (GDPR) alapján kezeljük.'}};
const cap=s=>s.charAt(0)+s.slice(1).toLowerCase();
function docHtml(p,kind){const R=calc(p),lg=R.lg,X=TX[lg],Q=p.q||{},S0=SUP[lg],r=p.rep||{},o=objOf(p),dt=Q.date||today(),dd=dfmt(dt,lg),vd=dfmt(addDays(dt,nz(Q.valid)||30),lg),no=qno(p);
  const v=(k,u,dflt)=>{const x=dget(p,k);return x===''||x==null?(dflt||''):x+(u?' '+u:'')};
  const geo=[ol('tvar',dget(p,'tvar'),lg),v('sklon','°'),v('plocha','m²'),v('vylozenie','mm','0 mm'),ol('rimsa',dget(p,'rimsa'),lg),v('zsirka','mm',X.byStat)];
  const hor=dget(p,'horny')==='ine'?(dget(p,'hornyT')||ol('horny','ine',lg)):ol('horny',dget(p,'horny'),lg);
  const load=[hor,ol('spodny',dget(p,'spodny'),lg),v('vietor','kg/m²',X.bySite),v('sneh','kg/m²',X.bySite),dget(p,'ulozny')==='ano'?X.yes:X.no,dget(p,'fv')==='ano'?X.yes:X.no];
  const items=cat=>IT.filter(t=>t.cat===cat).map(t=>R.rows[t.k]).filter(x=>x.st==='in'||x.st==='nie');
  const M=items('MAT'),P=items('PR'),O=IT.map(t=>R.rows[t.k]).filter(x=>x.st==='opt');
  const krytina=R.rows.kryt.st==='in',title=krytina?X.title2:X.title;const notesAll=(Q.notes!=null?String(Q.notes).split('\n'):NOTES[lg]).map(s=>s.trim()).filter(Boolean);
  const pay=notesAll.filter(n=>/70\s?%/.test(n)),notes=notesAll.filter(n=>!/70\s?%/.test(n));
  const dl=(L,V)=>`<div class="qdl">${L.map((l,i)=>l?`<div><div class="qdt">${l}</div><div class="qdd">${esc(V[i]||'—')}</div></div>`:'').join('')}</div>`;
  const pages=kind==='obj'?1:2;
  const foot=n=>`<div class="qft"><div class="q-fr"><span><b>${esc(S0.n)}</b> · ${esc(S0.a)}, ${esc(S0.m)} · ${lg==='hu'?'Adószám':'IČO'} ${esc(S0.ico)}${S0.icd?' · IČ DPH '+esc(S0.icd):''}</span><span class="q-pn">${n} / ${pages}</span></div><div class="q-fr"><span>${esc(S0.t)} · ${esc(S0.e)} · ${esc(S0.w)}</span></div><p>${X.gdpr}</p></div>`;
  const head=(big)=>`<div class="qhd ${big?'q-hb':'q-hs'}"><img src="vendor/brand/tectum.svg?v=3" alt=""><div class="q-dn"><span>${kind==='obj'?X.objT:X.cpT}</span><b>${esc(no)}</b></div></div>
    <div class="q-meta"><div><span>${X.date}</span><b>${dd}</b></div>${kind==='obj'?'':`<div><span>${X.valid}</span><b>${vd}</b></div>`}<div><span>${cap(X.cont)}</span><b>${esc(r.name||'')}</b></div><div><span>${lg==='hu'?'Telefon / e-mail':'Telefón / e-mail'}</span><b>${esc([r.phone,r.email||S0.e].filter(Boolean).join(' · '))}</b></div></div>`;
  const hero=`<div class="qsec q-hero"><div><div class="q-ey">${title}</div><div class="qh1">${esc(dget(p,'nazov'))}</div><p>${esc(dget(p,'miesto'))}${dget(p,'parc')?` · ${X.parc} ${esc(dget(p,'parc'))}`:''}${dget(p,'rozmery')?` · ${esc(dget(p,'rozmery'))} m`:''}</p><p class="q-cu">${cap(X.cust)}: <b>${esc(p.client||'—')}</b></p></div>
    <div class="q-pc"><span>${X.net}</span><b>${eur(R.net,lg)}</b><small>${X.gross} ${eur(R.gross,lg)}</small></div></div>`;
  const ph=tset().cpPhoto&&!Q.noPhoto?`<div class="q-ph"><img src="${tset().cpPhoto}" alt=""></div>`:'';
  const pg1=`<div class="q-pg">${head(1)}${hero}${ph}
    <div class="qsec q-tech"><div><div class="qh3">${X.geo}</div>${dl(X.g,geo)}</div><div><div class="qh3">${X.load}</div>${dl(X.l,load)}</div></div>
    ${Q.vnote?`<p class="q-vn">${esc(Q.vnote)}</p>`:''}
    <div class="qsec q-nt"><div class="qh3">${X.notes}</div><ul>${notes.map(n=>`<li>${esc(n)}</li>`).join('')}</ul></div>${foot(1)}</div>`;
  const line=(x,i)=>`<tr><td class="q-n">${String(i).padStart(2,'0')}</td><td><b>${esc(x.label)}</b>${x.sub&&x.st==='in'?x.sub.map(s=>`<div class="q-s">✓ ${esc(s.replace(/^-\s*/,''))}</div>`).join(''):''}</td><td class="q-a">${x.st==='nie'?`<i>${X.no}</i>`:eur(x.amt,lg)}</td></tr>`;
  let k=0;const sect=(t,L,sum)=>L.length?`<tbody><tr class="q-gh"><td colspan="2">${t}</td><td class="q-a">${eur(sum,lg)}</td></tr>${L.map(x=>line(x,++k)).join('')}</tbody>`:'';
  const vatTxt=R.vat?`${X.vat} ${R.vat} %`:`${X.vat} 0 % · ${X.rc}`;
  const bill=kind==='obj'?`<div class="qsec q-cards"><div><div class="qh3">${X.bill}</div>${dl(X.bl,[(Q.bill||{}).bn,(Q.bill||{}).ba,(Q.bill||{}).bm,(Q.bill||{}).bico,(Q.bill||{}).bdic,(Q.bill||{}).bicd,(Q.bill||{}).bt,(Q.bill||{}).be].map((x,i)=>X.bl[i]==='–'?'':x||' '))}</div><div><div class="qh3">${X.sup}</div>${dl(X.sl,[S0.n,S0.a,S0.m,S0.ico,S0.dic||'',S0.icd||'',S0.t,S0.e])}</div></div>`
    :`<div class="qsec q-cards q-c3"><div><div class="qh3">${X.cust}</div><b>${esc(p.client||'—')}</b><span>${esc(Q.ophone!=null?Q.ophone:(o.phone||''))}</span><span>${esc(Q.omail!=null?Q.omail:(o.email||''))}</span></div><div><div class="qh3">${X.site}</div><b>${esc(dget(p,'nazov'))}</b><span>${esc(dget(p,'miesto'))}</span><span>${esc(v('plocha','m²'))} · ${esc(v('sklon','°'))}</span></div><div><div class="qh3">${X.cont}</div><b>${esc(r.name||'')}</b><span>${esc(r.phone||'')}</span><span>${esc(r.email||S0.e)}</span></div></div>`;
  const pg2=`<div class="q-pg q-p2${kind==='obj'?' q-obj':''}">${head(kind==='obj')}${kind==='obj'?`<div class="qsec q-hero q-sm"><div><div class="q-ey">${title}</div><div class="qh1">${esc(dget(p,'nazov'))}</div><p>${esc(dget(p,'miesto'))} · ${X.plA} ${esc(v('plocha','m²'))}</p></div></div>`:''}${bill}
    <table class="q-pt"><thead><tr><td></td><td>${X.desc}</td><td class="q-a">${X.amt}</td></tr></thead>${sect(X.mat,M,R.mat)}${sect(X.pr,P,R.pr)}</table>
    <div class="qsec q-sum"><div class="q-lft">${O.length?`<div class="q-opt"><div class="qh3">${X.optT}</div>${O.map(x=>`<div><i></i><span>${esc(x.label)}</span><b>${eur(x.amt,lg)}</b></div>`).join('')}<small>${X.optCol}</small></div>`:''}${pay.length?`<div class="q-pay"><div class="qh3">${X.payT}</div>${pay.map(n=>`<p>${esc(n)}</p>`).join('')}</div>`:''}</div>
      <div class="q-tot">${R.disc?`<div><span>${X.disc}</span><b>−${eur(R.disc,lg)}</b></div>`:''}<div><span>${X.net}</span><b>${eur(R.net,lg)}</b></div><div><span>${vatTxt}</span><b>${eur(R.vatA,lg)}</b></div><div class="q-g"><span>${X.gross}</span><b>${eur(R.gross,lg)}</b></div></div></div>
    ${kind==='obj'?`<div class="qsec q-sg"><div><span>${X.sign}</span></div><div><span>${esc(S0.n)}</span></div></div>`:''}${foot(pages)}</div>`;
  return `<div class="cpdoc"><style>${DOCCSS}</style>${kind==='obj'?pg2:pg1+pg2}</div>`}
function trussSvg(sk,lbl){sk=Math.min(45,Math.max(12,sk||25));const W=690,H=228,L=520,x0=(W-L)/2+4,yb=184,h=Math.min(120,L/2*Math.tan(sk*Math.PI/180)),xa=x0,xb=x0+L,xm=x0+L/2,yt=yb-h;
  const P=(t)=>t<=.5?[xa+t*L,yb-2*t*h]:[xa+t*L,yb-2*(1-t)*h];
  const n=[[xa,yb],[xb,yb],[xm,yt],P(.25),P(.75),[xa+L/3,yb],[xa+2*L/3,yb]];
  const mem=[[0,2],[2,1],[0,1],[3,5],[5,2],[2,6],[6,4]];
  const ln=(a,b,w,c,o)=>`<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${o?`stroke-opacity="${o}"`:''}/>`;
  const one=(dx,dy,op)=>`<g transform="translate(${dx} ${dy})" opacity="${op}">${mem.map(([a,b])=>ln(n[a],n[b],a<3&&b<3?11:8,'#7a5a2e')).join('')}${mem.map(([a,b])=>ln(n[a],n[b],a<3&&b<3?8.5:5.5,'#e8d3a9')).join('')}${n.map(q=>`<rect x="${(q[0]-7).toFixed(1)}" y="${(q[1]-6).toFixed(1)}" width="14" height="12" rx="1.5" fill="#a9b0b6" stroke="#6f777d" stroke-width=".8"/>`).join('')}</g>`;
  let g='';for(let k=3;k>=1;k--)g+=one(k*15,-k*8,.12+0.1*(3-k));g+=one(0,0,1);
  const wall=(x)=>`<g><rect x="${x-16}" y="${yb+6}" width="32" height="30" fill="#eef0ec" stroke="#9aa39a" stroke-width="1"/>${[0,1,2].map(r=>`<line x1="${x-16}" y1="${yb+6+r*10}" x2="${x+16}" y2="${yb+6+r*10}" stroke="#c9cfc6" stroke-width=".8"/>`).join('')}<line x1="${x}" y1="${yb+6}" x2="${x}" y2="${yb+16}" stroke="#c9cfc6" stroke-width=".8"/><line x1="${x-8}" y1="${yb+16}" x2="${x-8}" y2="${yb+26}" stroke="#c9cfc6" stroke-width=".8"/><line x1="${x+8}" y1="${yb+16}" x2="${x+8}" y2="${yb+26}" stroke="#c9cfc6" stroke-width=".8"/><line x1="${x}" y1="${yb+26}" x2="${x}" y2="${yb+36}" stroke="#c9cfc6" stroke-width=".8"/></g>`;
  const R=62,ax=xa+R*Math.cos(sk*Math.PI/180),ay=yb-R*Math.sin(sk*Math.PI/180);
  const dim=`<g stroke="#286500" stroke-width="1" fill="none"><path d="M${xa+R} ${yb} A${R} ${R} 0 0 0 ${ax.toFixed(1)} ${ay.toFixed(1)}"/></g><text x="${xa+R+8}" y="${yb-10}" font-size="12" font-weight="600" fill="#286500" font-family="Geist,Arial,sans-serif">${sk}°</text>
    <g stroke="#7a837b" stroke-width=".9"><line x1="${xa-34}" y1="${yt}" x2="${xa-34}" y2="${yb}"/><line x1="${xa-40}" y1="${yt}" x2="${xa-28}" y2="${yt}"/><line x1="${xa-40}" y1="${yb}" x2="${xa-28}" y2="${yb}"/><line x1="${xa-34}" y1="${yt}" x2="${xm}" y2="${yt}" stroke-dasharray="2 3" stroke-opacity=".6"/><line x1="${xa}" y1="${yb+46}" x2="${xb}" y2="${yb+46}"/><line x1="${xa}" y1="${yb+40}" x2="${xa}" y2="${yb+52}"/><line x1="${xb}" y1="${yb+40}" x2="${xb}" y2="${yb+52}"/></g>
    <text x="${xm}" y="${yb+42}" text-anchor="middle" font-size="10" fill="#5d665e" font-family="Geist,Arial,sans-serif">${lbl.span}</text><text transform="translate(${xa-40} ${(yt+yb)/2}) rotate(-90)" text-anchor="middle" font-size="10" fill="#5d665e" font-family="Geist,Arial,sans-serif">${lbl.h}</text>`;
  return `<svg viewBox="0 0 ${W} ${H+10}" xmlns="http://www.w3.org/2000/svg">${g}${wall(xa)}${wall(xb)}${dim}</svg>`}
const DOCCSS=`.cpdoc table{width:100%!important;border-collapse:collapse!important;margin:0;background:none}.cpdoc td{border:0!important;background:none;font-size:inherit;color:inherit;padding:0;height:auto;text-align:left;vertical-align:top}
.cpdoc{font-family:Geist,"Segoe UI",Helvetica,Arial,sans-serif;color:#1b201c;background:#fff;-webkit-font-smoothing:antialiased}.cpdoc *{box-sizing:border-box}
.cpdoc .q-pg{width:794px;height:1123px;overflow:hidden;padding:44px 56px 0;position:relative;font-size:11px;line-height:1.45;background:#fff}
.cpdoc .qhd{display:flex;justify-content:space-between;align-items:flex-end}.cpdoc .qhd img{height:40px;display:block}.cpdoc .q-hs img{height:30px}
.cpdoc .q-dn{text-align:right}.cpdoc .q-dn span{display:block;font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:#286500;font-weight:600}.cpdoc .q-dn b{font-size:24px;font-weight:600;letter-spacing:-.01em}.cpdoc .q-hs .q-dn b{font-size:19px}
.cpdoc .q-meta{display:grid;grid-template-columns:1fr 1fr 1.2fr 1.8fr;gap:16px;margin-top:18px;padding:11px 0;border-top:1px solid #e3e6e1;border-bottom:1px solid #e3e6e1}.cpdoc .q-meta span{display:block;font-size:9px;color:#7a837b;margin-bottom:1px}.cpdoc .q-meta b{font-weight:500;font-size:10.5px}
.cpdoc .q-hero{display:grid;grid-template-columns:1fr 210px;gap:28px;align-items:end;margin:34px 0 18px}.cpdoc .q-ey{display:block;font-size:10px;letter-spacing:.1em;text-transform:uppercase;color:#7a837b;font-weight:500}
.cpdoc .q-hero .qh1{margin:6px 0 4px;font-size:30px;font-weight:600;letter-spacing:-.02em;line-height:1.1;color:#141814}.cpdoc .q-hero p{margin:0;color:#4d564e;font-size:12px}.cpdoc .q-hero .q-cu{margin-top:8px;font-size:11px}.cpdoc .q-hero .q-cu b{font-weight:600;color:#1b201c}
.cpdoc .q-hero.q-sm{grid-template-columns:1fr;margin:26px 0 14px}.cpdoc .q-hero.q-sm .qh1{font-size:22px}
.cpdoc .q-pc{background:#f3f6f0;border-radius:10px;padding:14px 16px;border-left:3px solid #286500}.cpdoc .q-pc span{display:block;font-size:9.5px;color:#5d665e}.cpdoc .q-pc b{display:block;font-size:20px;font-weight:600;letter-spacing:-.01em;margin:2px 0}.cpdoc .q-pc small{font-size:9.5px;color:#5d665e}
.cpdoc .q-ph{margin:4px 0 0;height:250px;border-radius:10px;overflow:hidden;background:#eef0ec}.cpdoc .q-ph img{width:100%;height:100%;object-fit:cover;display:block}.cpdoc .q-fig{margin:6px 0 0;padding:20px 24px 12px;background:linear-gradient(180deg,#f7f9f5,#fff);border:1px solid #edf0ea;border-radius:10px}.cpdoc .q-fig svg{display:block;width:100%;height:auto}
.cpdoc .qcap{display:flex;justify-content:center;gap:22px;margin-top:8px;font-size:10px;color:#5d665e}.cpdoc .qcap span+span::before{content:'';display:inline-block;width:4px;height:4px;border-radius:50%;background:#bfc6bd;margin:0 11px 2px -15px}
.cpdoc .qh3,.cpdoc .qh3{margin:0 0 8px;font-size:9.5px;letter-spacing:.12em;text-transform:uppercase;color:#286500;font-weight:600}
.cpdoc .q-tech{display:grid;grid-template-columns:1fr 1fr;gap:36px;margin-top:26px}.cpdoc .qdl{margin:0}.cpdoc .qdl>div{display:flex;justify-content:space-between;gap:12px;padding:5px 0;border-bottom:1px solid #eceee9}.cpdoc .qdt{color:#6b746c}.cpdoc .qdd{margin:0;font-weight:500;text-align:right}
.cpdoc .q-vn{margin:14px 0 0;padding:8px 12px;background:#fbf8ef;border-radius:6px;color:#5a4d23;font-size:10.5px}
.cpdoc .q-nt{margin-top:26px}.cpdoc .q-nt ul{margin:0;padding:0;list-style:none;columns:2;column-gap:32px}.cpdoc .q-nt li{break-inside:avoid;position:relative;padding-left:12px;margin:0 0 6px;color:#3e463f;font-size:10px}.cpdoc .q-nt li::before{content:'';position:absolute;left:0;top:6px;width:4px;height:4px;border-radius:50%;background:#286500}
.cpdoc .qft{position:absolute;left:56px;right:56px;bottom:20px;display:block;border-top:1px solid #e3e6e1;padding-top:8px;font-size:8.5px;color:#7a837b}.cpdoc .q-fr{display:flex;justify-content:space-between;gap:12px}.cpdoc .qft b{color:#3e463f;font-weight:600}.cpdoc .q-pn{color:#1b201c;font-weight:600}.cpdoc .qft p{margin:4px 0 0;font-size:7.5px;color:#a0a7a0}
.cpdoc .q-cards{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:24px 0 20px}.cpdoc .q-cards.q-c3{grid-template-columns:repeat(3,1fr)}.cpdoc .q-cards>div{background:#f6f7f4;border-radius:8px;padding:11px 13px}.cpdoc .q-cards b{display:block;font-size:11.5px;font-weight:600;margin-bottom:2px}.cpdoc .q-cards span{display:block;color:#5d665e;font-size:10px}.cpdoc .q-cards .qdl>div{border-color:#e6e9e3;padding:3px 0}
.cpdoc .q-pt thead td{font-size:9px;color:#7a837b;padding:0 0 6px;border-bottom:1px solid #1b201c!important}.cpdoc .q-pt .q-gh td{padding:16px 0 6px;font-size:9.5px;letter-spacing:.12em;text-transform:uppercase;color:#286500;font-weight:600;border-bottom:1px solid #d8ddd5!important}.cpdoc .q-pt .q-gh td.q-a{letter-spacing:0;text-transform:none;font-size:10px;color:#5d665e;font-weight:500}
.cpdoc .q-pt td{padding:8px 0;border-bottom:1px solid #eef0ec!important}.cpdoc .q-pt td.q-n{width:30px;color:#a0a7a0;font-variant-numeric:tabular-nums}.cpdoc .q-pt td b{font-weight:500}.cpdoc .q-pt .q-s{color:#6b746c;font-size:9.5px;margin-top:2px}.cpdoc .q-a{text-align:right!important;white-space:nowrap;width:120px;font-variant-numeric:tabular-nums}.cpdoc .q-pt td.q-a{font-weight:500}.cpdoc .q-pt i{color:#7a837b;font-style:normal}
.cpdoc .q-sum{display:grid;grid-template-columns:1fr 260px;gap:30px;margin-top:22px;align-items:start}.cpdoc .q-tot>div{display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid #eceee9;font-size:11px}.cpdoc .q-tot span{color:#5d665e}.cpdoc .q-tot b{font-weight:500;font-variant-numeric:tabular-nums}
.cpdoc .q-tot .q-g{margin-top:8px;border:0;background:#286500;color:#fff;border-radius:8px;padding:11px 14px}.cpdoc .q-tot .q-g span{color:#e4eedc}.cpdoc .q-tot .q-g b{font-weight:700;font-size:15px}
.cpdoc .q-opt{border:1px dashed #cfd6cb;border-radius:8px;padding:11px 13px}.cpdoc .q-opt>div{display:flex;align-items:center;gap:9px;padding:4px 0}.cpdoc .q-opt i{width:11px;height:11px;border:1.3px solid #7a837b;border-radius:2px;flex:none}.cpdoc .q-opt span{flex:1}.cpdoc .q-opt b{font-weight:600;font-variant-numeric:tabular-nums}.cpdoc .q-opt small{display:block;margin-top:4px;font-size:8.5px;color:#7a837b;text-align:right}
.cpdoc .q-pay{margin-top:14px;padding:2px 0 2px 12px;border-left:3px solid #286500}.cpdoc .q-pay p{margin:0;font-size:10.5px;color:#3e463f}
.cpdoc .q-sg{display:grid;grid-template-columns:1fr 1fr;gap:60px;margin-top:44px}.cpdoc .q-p2{height:auto;min-height:1123px;padding-bottom:96px}.cpdoc .q-obj .q-hero.q-sm{margin:18px 0 10px}.cpdoc .q-obj .q-cards{margin:12px 0 12px}.cpdoc .q-obj .q-cards .qdl>div{padding:2px 0}.cpdoc .q-obj .q-pt td{padding:6px 0}.cpdoc .q-obj .q-pt .q-gh td{padding:10px 0 5px}.cpdoc .q-sg div{border-top:1px solid #1b201c;padding-top:5px;text-align:center;color:#5d665e;font-size:9.5px}`;

// ---------- akcie ----------
function prev(id,kind){const p={...S.items[id],id};if(!guard(id))return;modal(`<div class="cpq-pv"><div class="cpq-pvh"><b>${kind==='obj'?'Objednávka':'Cenová ponuka'} · ${esc(qno(p))}</b><span class="pjsp"></span><button class="btn sm" onclick="CPQ.pdf('${id}','${kind}')">Stiahnuť a uložiť PDF</button><button class="btn sm" onclick="closeModal()">Zavrieť</button></div><div class="cpq-pvb"><div class="cpq-pvs">${docHtml(p,kind)}</div></div></div>`);const m=document.querySelector('#mroot .modal');if(m)m.classList.add('cpq-wide')}
function guard(id){const p=S.items[id];const m=missing(p);if(m.length){need(id);toast('Najprv vyplň údaje pre návrh (časť 1)');return false}return true}
async function pdf(id,kind){const p={...S.items[id],id};if(!guard(id))return;if(typeof htmlPdf!=='function'){toast('PDF sa nedá vytvoriť');return}
  toast('Vytváram PDF…');try{const blob=await htmlPdf(docHtml(p,kind));const name=`${qno(p)}_${kind==='obj'?(lgOf(p)==='hu'?'Megrendeles':'Objednavka'):(lgOf(p)==='hu'?'Arajanlat':'CP')}.pdf`;
    const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},2000);
    if(typeof pFs==='function'&&pFs()){try{await AUTH.upload(pFolder(p)+'/Ponuka/'+name,new File([blob],name,{type:'application/pdf'}));toast('PDF uložené aj do OneDrive → Ponuka')}catch(e){toast('PDF stiahnuté, do OneDrive sa nepodarilo uložiť')}}
    const o=JSON.parse(JSON.stringify(S.items[id]));o.q=o.q||{};o.q.done={...(o.q.done||{}),s4:true};o.log=[...(o.log||[]),{id:uid(),k:'pozn',d:nowL(),t:`${kind==='obj'?'Objednávka':'Ponuka'} ${qno(p)} – PDF (${eur0(calc(p).net)} bez DPH)`}];S.items[id]=o;persist(id);render()}
  catch(e){console.warn(e);toast('PDF sa nepodarilo vytvoriť')}}
const nowL=()=>{const d=new Date(),q=n=>String(n).padStart(2,'0');return `${d.getFullYear()}-${q(d.getMonth()+1)}-${q(d.getDate())}T${q(d.getHours())}:${q(d.getMinutes())}`};
function ver(id){const p={...S.items[id]};const R=calc(p);modal(`<h2>Nová verzia ponuky?</h2><p>Aktuálna ponuka <b data-notr>${esc(qno(p))}</b> (${eur0(R.net)} bez DPH) ostane uložená ako uzavretý riadok. Vznikne nová ponuka s číslom <b data-notr>${esc(String(p.no)+'_'+(((p.q||{}).rev||0)+1))}</b>. Údaje sa skopírujú – zmeníš len to, čo treba.</p><div class="mfoot"><div></div><div style="display:flex;gap:8px"><button class="btn" onclick="closeModal()">Zrušiť</button><button class="btn p" id="cpqv">Vytvoriť verziu</button></div></div>`);
  document.getElementById('cpqv').onclick=()=>{const o=JSON.parse(JSON.stringify(S.items[id]));o.q=o.q||{};o.qh=[...(o.qh||[]),{no:qno(o),at:(o.q.date||today()),net:R.net,q:JSON.parse(JSON.stringify(o.q))}];o.q.rev=(o.q.rev||0)+1;o.q.date=today();o.q.done={pod:true,s1:true};o.log=[...(o.log||[]),{id:uid(),k:'stav',d:nowL(),t:`Nová verzia ponuky ${qno(o)}`}];closeModal();S.cpTab='s3';save(id,o)}}
function need(id){S.cpTab='s1';S.cpqMiss=id;if(S.proj!==id){S.proj=id}render();setTimeout(()=>{const e=document.getElementById('cpq1');if(e)e.scrollIntoView({behavior:'smooth',block:'start'})},50)}
function prevH(id,i){const p=S.items[id],h=(p.qh||[])[i];if(!h||!h.q)return;const pp={...p,id,q:h.q};modal(`<div class="cpq-pv"><div class="cpq-pvh"><b>Cenová ponuka · ${esc(h.no)} <small class="dim">(staršia verzia)</small></b><span class="pjsp"></span><button class="btn sm" onclick="CPQ.pdfH('${id}',${i})">Stiahnuť PDF</button><button class="btn sm" onclick="closeModal()">Zavrieť</button></div><div class="cpq-pvb"><div class="cpq-pvs">${docHtml(pp,'cp')}</div></div></div>`);const m=document.querySelector('#mroot .modal');if(m)m.classList.add('cpq-wide')}
async function pdfH(id,i){const p=S.items[id],h=(p.qh||[])[i];if(!h||!h.q)return;toast('Vytváram PDF…');try{const blob=await htmlPdf(docHtml({...p,id,q:h.q},'cp'));const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=`${h.no}_${lgOf(p)==='hu'?'Arajanlat':'CP'}.pdf`;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},2000)}catch(e){toast('PDF sa nepodarilo vytvoriť')}}
function useCost(id){const C=cost(S.items[id]);if(!C.ok)return;setPath(id,'it.krov.price',String(Math.round(C.m2*100)/100));re(id);toast('Jednotková cena krovu nastavená na '+fmtN(C.m2,2)+' €/m²')}
function shrink(file){return new Promise((ok,er)=>{const img=new Image();img.onload=()=>{const W=1600,sc=Math.min(1,W/img.width);const c=document.createElement('canvas');c.width=Math.round(img.width*sc);c.height=Math.round(img.height*sc);c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(img.src);ok(c.toDataURL('image/jpeg',.82))};img.onerror=er;img.src=URL.createObjectURL(file)})}
function prices(){if(window.AUTH&&AUTH.srv&&!AUTH.admin)return;const cur=JSON.parse(JSON.stringify(tset().cpPrice||{}));
  modal(`<h2>Cenník pre cenové ponuky</h2><p class="dim">Predvolené jednotkové ceny pri novom nacenení. V konkrétnej ponuke ich obchodník môže prepísať.</p><div class="cpq-pl"><div class="cpq-plh"><span></span><b>SK</b><b>HU</b><span></span></div>${PL.map(([k,n,u])=>`<label><span>${n}</span>${['sk','hu'].map(lg=>`<input data-lg="${lg}" data-k="${k}" inputmode="decimal" value="${esc((cur[lg]||{})[k]!=null?cur[lg][k]:'')}" placeholder="${PRICE0[lg][k]}">`).join('')}<em>${u}</em></label>`).join('')}</div>
   <div class="cpq-phs"><b>Fotka do ponuky</b><small class="dim">Fotografia vašej strechy alebo väzníkov – zobrazí sa na prvej strane každej ponuky. Bez fotky ostane strana bez obrázka.</small><div class="cpq-phr"><div class="cpq-phv" id="cpqphv">${tset().cpPhoto?`<img src="${tset().cpPhoto}">`:'<span class="dim">bez fotky</span>'}</div><label class="btn sm">Vybrať fotku<input type="file" accept="image/*" hidden id="cpqphf"></label><button class="btn sm" id="cpqphx">Odstrániť</button></div></div>
   <div class="mfoot"><div></div><div style="display:flex;gap:8px"><button class="btn" onclick="closeModal()">Zrušiť</button><button class="btn p" id="cpqps">Uložiť</button></div></div>`);
  let PH=tset().cpPhoto||'';
  document.getElementById('cpqphf').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{PH=await shrink(f);document.getElementById('cpqphv').innerHTML=`<img src="${PH}">`}catch(_){toast('Fotku sa nepodarilo načítať')}};
  document.getElementById('cpqphx').onclick=()=>{PH='';document.getElementById('cpqphv').innerHTML='<span class="dim">bez fotky</span>'};
  document.getElementById('cpqps').onclick=()=>{const o={sk:{},hu:{}};document.querySelectorAll('.cpq-pl input').forEach(i=>{const v=num(i.value);if(!isNaN(v))o[i.dataset.lg][i.dataset.k]=v});
    const base=S.items.tsettings||{ptpl:settings().ptpl,pcard:settings().pcard,ptplDef:settings().ptplDef,ptplDefCp:settings().ptplDefCp};save('tsettings',{...base,kind:'tsettings',cpPrice:o,cpPhoto:PH});closeModal();toast('Cenník uložený')}}

function st(id,k,v){setPath(id,'it.'+k+'.st',v);re(id)}
window.CPQ={prevH,pdfH,edit,toPrice,tab,tabs,next,_doc:(id,k)=>docHtml({...S.items[id],id},k),html,st,ready:p=>!missing(p).length,missing,need,re,set:(id,k,v)=>setPath(id,k,v),up,docs,prev,pdf,ver,useCost,prices,calc,tot:p=>calc(p).net};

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
.cpq-pcol .cpq-cost{grid-template-columns:1fr}.cpq-pcol .cpq-cr dl{max-width:420px}.cpq-pcol{min-width:0}
.cpq-pl2{margin-top:14px;border:1px solid var(--line);border-radius:12px;padding:14px 16px;background:color-mix(in srgb,var(--line2) 40%,var(--surface))}
.cpq-plhd{display:flex;align-items:center;gap:12px}.cpq-plhd b{display:block;font-size:15px}.cpq-plhd small{color:var(--muted);font-size:12.5px}
.cpq-vd{flex:none;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;color:#fff}.cpq-vd svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}.cpq-vd.ok{background:#3E9B5E}.cpq-vd.warn{background:#E0A33A}.cpq-vd.bad{background:#D0473B}
.cpq-plg{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:1px;margin-top:12px;border:1px solid var(--line2);border-radius:10px;overflow:hidden;background:var(--line2)}.cpq-plg>div{background:var(--surface);padding:9px 12px}.cpq-plg span{display:block;font-size:11.5px;color:var(--muted)}.cpq-plg b{font-size:17px;font-weight:700;font-variant-numeric:tabular-nums}.cpq-plg small{display:block;font-size:11.5px;color:var(--muted)}
.cpq-plg .pos b,.cpq-plc .pos{color:#3E9B5E}.cpq-plg .neg b,.cpq-plc .neg{color:#E2665A}
.cpq-plc{margin-top:12px}.cpq-plc h5{margin:0 0 4px;font-size:12px;font-weight:650;color:var(--ink2)}.cpq-plc>div{display:flex;justify-content:space-between;gap:10px;padding:5px 0;border-top:1px solid var(--line2);font-size:13px}.cpq-plc i{font-style:normal;color:var(--muted);font-size:12px}.cpq-plc b{font-variant-numeric:tabular-nums}
.cpq-pln{margin:10px 0 0;font-size:12.5px;color:var(--muted)}.cpq-pln b{color:var(--ink2)}
@media(max-width:700px){.cpq-plg{grid-template-columns:1fr 1fr}}
.cpq-pz{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:18px;align-items:start}.cpq-side{position:sticky;top:14px}
.cpq-sc{border:1px solid var(--line);border-radius:12px;padding:14px 16px;background:var(--surface);box-shadow:0 6px 24px -14px rgba(0,0,0,.4)}
.cpq-sr{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:6px 0;font-size:13px}.cpq-sr span{color:var(--muted);display:inline-flex;align-items:center;gap:6px}.cpq-sr b{font-weight:600;font-variant-numeric:tabular-nums}.cpq-sr:empty{display:none}
.cpq-sr select{height:26px;font-size:12px;padding:0 4px;border-radius:6px;width:auto}.cpq-neg{color:#E2665A}
.cpq-sd>div{display:flex;align-items:center;gap:4px}.cpq-sd input{width:62px;height:28px;font-size:12.5px;padding:0 7px;border-radius:6px;text-align:right}.cpq-sd em{font-style:normal;font-size:12px;color:var(--muted)}
.cpq-tt{margin:6px -16px;padding:10px 16px;border-top:1px solid var(--line2);border-bottom:1px solid var(--line2)}.cpq-tt span{display:block;font-size:12px;color:var(--muted)}.cpq-tt b{display:block;font-size:26px;font-weight:700;letter-spacing:-.02em;font-variant-numeric:tabular-nums}
.cpq-g2 b{font-size:15px}.cpq-o b{color:#6FA3D8}
.cpq-sx{margin-top:10px;padding-top:10px;border-top:1px solid var(--line2);display:flex;flex-direction:column;gap:8px}.cpq-sx label{display:flex;align-items:center;gap:6px;font-size:12.5px;color:var(--muted)}.cpq-sx label span{flex:1}.cpq-sx input{width:64px;height:28px;font-size:12.5px;padding:0 7px;border-radius:6px;text-align:right}.cpq-sx em{font-style:normal;font-size:12px}
.cpq-sv{flex-direction:column;align-items:stretch!important}.cpq-sv textarea{width:100%;box-sizing:border-box;font:inherit;font-size:12.5px;padding:7px 9px;border-radius:7px;resize:vertical}
.cpq-ch{cursor:pointer;color:var(--ink);font-weight:600;border-bottom:1.5px dashed color-mix(in srgb,var(--ink) 35%,transparent);padding:0 1px;border-radius:2px}.cpq-ch:hover,.cpq-ch:focus-visible{background:color-mix(in srgb,#4F86C6 18%,transparent);border-bottom-color:#4F86C6;outline:none}.cpq-ch.chg{color:#E0A33A;border-bottom-color:#E0A33A}
.cpq-chi{width:84px;height:26px;padding:0 6px;font-size:13px;border-radius:6px;display:inline-block;vertical-align:middle}
.cpq-rs{all:unset;cursor:pointer;font-size:11px;color:var(--muted);margin-left:4px;padding:0 4px;border-radius:4px}.cpq-rs:hover{color:var(--ink);background:var(--hover)}
.cpq-fx{font-size:13px;color:var(--muted);line-height:1.9}.cpq-fx i{font-style:normal;color:var(--muted)}.cpq-fx::before{content:''}
.cpq-more{all:unset;cursor:pointer;display:grid;place-items:center;width:28px;height:24px;border-radius:6px;color:var(--muted);margin:6px 0 0 auto}.cpq-more svg{width:16px;height:16px;fill:currentColor}.cpq-more:hover,.cpq-more.on{background:var(--hover);color:var(--ink)}
.cpq-adv .cpq-w{flex-basis:100%}.cpq-adv .cpq-w input{width:100%;max-width:420px}.cpq-adv em{font-style:normal}
.cpq-addmore{all:unset;box-sizing:border-box;cursor:pointer;display:block;width:100%;margin-top:8px;padding:11px 14px;border:1.5px dashed var(--line);border-radius:10px;font-size:13.5px;font-weight:600;color:var(--ink2)}.cpq-addmore:hover{border-color:var(--muted);color:var(--ink)}.cpq-addmore small{font-weight:400;color:var(--muted);margin-left:6px}
.cpq-it.nie{opacity:.85}
@media(max-width:1100px){.cpq-pz{grid-template-columns:1fr}.cpq-side{position:static;order:-1}}
.cpq-list{display:flex;flex-direction:column;gap:6px}.cpq-gt{display:flex;justify-content:space-between;align-items:baseline;margin:10px 2px 2px;font-size:12px;font-weight:650;color:var(--ink2);text-transform:none}.cpq-gt b{font-variant-numeric:tabular-nums}
.cpq-it{display:grid;grid-template-columns:40px minmax(0,1fr) 120px;gap:12px;align-items:start;padding:10px 12px;border:1px solid var(--line);border-radius:10px;background:var(--surface);transition:background .12s,border-color .12s}
.cpq-it.st-in{border-color:color-mix(in srgb,#3E9B5E 45%,var(--line));background:color-mix(in srgb,#3E9B5E 5%,var(--surface))}.cpq-it.st-opt{border-color:color-mix(in srgb,#6FA3D8 45%,var(--line));background:color-mix(in srgb,#6FA3D8 5%,var(--surface))}.cpq-it.st-off{padding:6px 12px;opacity:.7}
.cpq-ic{width:40px;height:40px;border-radius:9px;display:grid;place-items:center;background:var(--line2);color:var(--muted)}.cpq-ic svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.st-in .cpq-ic{background:rgba(62,155,94,.14);color:#3E9B5E}.st-opt .cpq-ic{background:rgba(111,163,216,.14);color:#6FA3D8}.st-off .cpq-ic{width:30px;height:30px;background:transparent}.st-off .cpq-ic svg{width:18px;height:18px}
.cpq-ih{display:flex;align-items:center;gap:10px 14px;flex-wrap:wrap;min-height:30px}.cpq-ih b{font-size:14px;font-weight:600;flex:1;min-width:180px}.st-off .cpq-ih b{font-weight:500;color:var(--muted)}
.cpq-st3{display:inline-flex;gap:4px}.cpq-st3 button{all:unset;cursor:pointer;display:inline-flex;align-items:center;gap:5px;height:28px;padding:0 10px;border-radius:7px;border:1px solid var(--line);font-size:12.5px;color:var(--muted);white-space:nowrap}.cpq-st3 button:hover{color:var(--ink);border-color:var(--muted)}.cpq-st3.dis button{cursor:default}
.cpq-st3 svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}.cpq-st3 button.on{font-weight:650;color:#fff}.cpq-st3 .s-in{background:#3E9B5E;border-color:#3E9B5E}.cpq-st3 .s-opt{background:#4F86C6;border-color:#4F86C6}.cpq-st3 .s-off{background:var(--muted);border-color:var(--muted);color:var(--surface)!important}
.cpq-ex{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:8px}.cpq-qq{display:inline-flex;align-items:center;gap:6px;font-size:12.5px;color:var(--muted)}.cpq-qq input{width:90px;height:32px;padding:0 9px;font-size:13.5px;border-radius:7px}.cpq-qq em{font-style:normal}.cpq-ex select,.cpq-ex>input{height:32px;max-width:260px;font-size:13px;padding:0 9px;border-radius:7px}
.cpq-fx{margin-top:6px;font-size:12px;color:var(--muted);font-variant-numeric:tabular-nums}
.cpq-ia{text-align:right;font-size:17px;font-weight:700;font-variant-numeric:tabular-nums;padding-top:4px;white-space:nowrap}.cpq-ia small{display:block;font-size:11px;font-weight:500;color:var(--muted)}.st-opt .cpq-ia{color:#6FA3D8}.st-off .cpq-ia{padding-top:6px}
.cpq-adv{display:flex;flex-wrap:wrap;gap:8px 14px;margin-top:8px;padding-top:8px;border-top:1px dashed var(--line2)}.cpq-adv label{display:inline-flex;align-items:center;gap:6px;font-size:11.5px;color:var(--muted)}.cpq-adv input{width:84px;height:30px;padding:0 8px;font-size:12.5px;border-radius:6px}.cpq-adv .cpq-nie input{width:auto;height:auto}
.cpq-lens{margin-top:8px}
@media(max-width:700px){.cpq-it{grid-template-columns:34px minmax(0,1fr);gap:8px 10px}.cpq-ia{grid-column:2;text-align:left;padding-top:0}.cpq-ic{width:34px;height:34px}.cpq-st3{width:100%}.cpq-st3 button{flex:1;justify-content:center;height:34px}.cpq-ih b{min-width:0;flex-basis:100%}}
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
.cpq-cost{display:grid;grid-template-columns:minmax(0,1fr) 320px;gap:20px}.cpq-cg{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:2px 18px;align-content:start}.cpq-cr .btn{margin-top:8px}.cpq-cgh{grid-column:1/-1;font-size:12px;font-weight:650;color:var(--ink2);margin-top:8px;padding-bottom:3px;border-bottom:1px solid var(--line2)}.cpq-pam{grid-column:1/-1;margin:8px 0 0;font-size:12px;color:var(--muted)}
.cpq-out{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:14px;padding-top:14px;border-top:1px solid var(--line2)}.cpq-out>div b{display:block;font-size:13.5px}.cpq-out small{color:var(--muted);font-size:12px}
.modal.cpq-wide{max-width:900px;padding:0;overflow:hidden}.cpq-pv{display:flex;flex-direction:column;max-height:88vh}.cpq-pvh{display:flex;align-items:center;gap:8px;padding:12px 16px;border-bottom:1px solid var(--line)}
.cpq-pvb{overflow:auto;background:#8a8d93;padding:18px;flex:1}.cpq-pvs{width:794px;margin:0 auto;transform-origin:top center}.cpq-pvs .q-pg{box-shadow:0 4px 24px rgba(0,0,0,.3);margin-bottom:16px}
.cpq-phs{margin-top:16px;padding-top:14px;border-top:1px solid var(--line2)}.cpq-phs small{display:block;margin:2px 0 8px}.cpq-phr{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.cpq-phv{width:180px;height:90px;border-radius:8px;overflow:hidden;background:var(--line2);display:grid;place-items:center}.cpq-phv img{width:100%;height:100%;object-fit:cover}
.cpq-pl{display:flex;flex-direction:column;gap:4px;max-height:60vh;overflow:auto}.cpq-pl label,.cpq-plh{display:grid;grid-template-columns:1fr 90px 90px 90px;gap:8px;align-items:center;font-size:13px}.cpq-pl input{height:32px}.cpq-pl em{font-style:normal;color:var(--muted);font-size:12px}.cpq-plh b{font-size:12px;color:var(--muted)}
.cpq-s>header .cpq-n{display:none}
.cpq-vers{display:flex;flex-direction:column;gap:8px}.cpq-vrow{display:grid;grid-template-columns:118px minmax(0,1fr);gap:10px;align-items:stretch}
.cpq-vn{display:flex;flex-direction:column;justify-content:center;padding:0 4px}.cpq-vn b{font-size:14px;font-weight:700;font-variant-numeric:tabular-nums}.cpq-vn small{font-size:11.5px;color:var(--muted)}.cpq-vrow.cur .cpq-vn b{color:#C0392B}
.cpq-vrow.old .cpq-steps{padding:6px 10px;background:transparent;opacity:.8}.cpq-sx2{display:flex;align-items:center;gap:0;flex-wrap:wrap}.cpq-steps .cpq-sx2 span{flex-direction:row;font-weight:500;line-height:1.2}.cpq-sx2 span{display:inline-flex;align-items:center;gap:7px;font-size:12.5px;color:var(--muted);padding:3px 6px}.cpq-sx2 i{width:20px;height:20px;border-radius:50%;display:grid;place-items:center;background:#3E9B5E;color:#fff}.cpq-sx2 i svg{width:11px;height:11px;fill:none;stroke:currentColor;stroke-width:2.8}.cpq-sx2 small{color:var(--ink2);font-weight:600}.cpq-sx2 em{width:12px;height:1.5px;background:var(--line)}
.cpq-vrow.old .btn{height:30px}.cpq-vrow.old .cpq-steps{align-items:center;gap:6px}.st-off .cpq-ia{display:flex;align-items:center;gap:6px;justify-content:flex-end}.st-off .cpq-more{margin:0}
.cpq-vadd{padding-left:128px}.cpq-addv{all:unset;box-sizing:border-box;cursor:pointer;width:100%;padding:9px 14px;border:1.5px dashed var(--line);border-radius:10px;font-size:13px;font-weight:600;color:var(--ink2)}.cpq-addv:hover:not([disabled]){border-color:var(--muted);color:var(--ink)}.cpq-addv[disabled]{cursor:not-allowed;opacity:.5}.cpq-addv small{font-weight:400;color:var(--muted);margin-left:6px}
@media(max-width:700px){.cpq-vrow{grid-template-columns:1fr;gap:4px}.cpq-vn{flex-direction:row;gap:8px;align-items:baseline}.cpq-vadd{padding-left:0}.cpq-sx2 span{font-size:0;gap:0}.cpq-sx2 span small{font-size:12px;margin-left:6px}}
.cpq-steps{display:flex;align-items:stretch;gap:0;border:1px solid var(--line);border-radius:12px;background:var(--surface);padding:6px;overflow-x:auto}
.cpq-steps>button{all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;gap:10px;padding:8px 12px;border-radius:9px;min-width:0;flex:0 1 auto;white-space:nowrap}.cpq-steps>button:hover:not([disabled]){background:var(--hover)}
.cpq-steps>button[disabled]{cursor:not-allowed;opacity:.45}.cpq-steps>button.on{background:color-mix(in srgb,#C0392B 10%,transparent)}
.cpq-steps i{flex:none;width:26px;height:26px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:12.5px;font-weight:700;border:1.5px solid var(--line);color:var(--muted)}.cpq-steps .on i{border-color:#C0392B;color:#C0392B}
.cpq-steps .ok i{background:#3E9B5E;border-color:#3E9B5E;color:#fff}.cpq-steps i svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
.cpq-steps span{display:flex;flex-direction:column;font-size:13.5px;font-weight:600;line-height:1.2}.cpq-steps small{font-size:11.5px;font-weight:500;color:var(--muted);margin-top:2px}.cpq-steps .ok small{color:#3E9B5E}
.cpq-steps em{flex:0 0 18px;align-self:center;height:1.5px;background:var(--line)}.cpq-steps .cpq-tlog{font-size:13px;color:var(--muted);font-weight:500;padding:8px 12px}.cpq-steps .cpq-tlog.on{color:var(--ink);background:var(--hover)}
.cpq-nav{display:flex;align-items:center;gap:12px;padding:4px 0}.cpq-nav .cpq-hint{flex:1;text-align:right;font-size:12.5px;color:#E0A33A}.cpq-nav .btn{min-width:120px}
.cpq-fin{display:flex;align-items:center;gap:20px;flex-wrap:wrap}.cpq-fin>div:first-child{flex:1;min-width:200px}.cpq-fin small{display:block;font-size:12px;color:var(--muted)}.cpq-fin b{display:block;font-size:30px;font-weight:700;letter-spacing:-.02em;margin:2px 0}.cpq-fin span{font-size:13px;color:var(--muted)}
.cpq-fa{display:flex;gap:8px;flex-wrap:wrap}.cpq-fa .btn{height:42px;padding:0 16px}
@media(max-width:700px){.cpq-steps em{display:none}.cpq-steps{gap:4px}.cpq-steps>button{flex:none;padding:6px 8px}.cpq-steps>button span{font-size:12.5px}.cpq-steps>button:not(.on):not(.cpq-tlog) span{display:none}.cpq-steps .pjsp{display:none}.cpq-nav{flex-wrap:wrap}.cpq-nav .cpq-hint{order:-1;flex-basis:100%;text-align:left}.cpq-nav .btn.p{margin-left:auto}}
.cpq-tabs{display:flex;gap:2px;border-bottom:1px solid var(--line);margin-top:-2px}.cpq-tabs button{all:unset;cursor:pointer;padding:9px 14px;font-size:14px;color:var(--muted);border-bottom:2px solid transparent;margin-bottom:-1px;display:inline-flex;align-items:center;gap:8px}.cpq-tabs button:hover{color:var(--ink)}.cpq-tabs button.on{color:var(--ink);font-weight:600;border-bottom-color:#C0392B}.cpq-tabs small{font-size:12px;color:var(--muted);font-weight:500}.cpq-tabs b{font-weight:650}
@media(max-width:1100px){.cpq-dg{grid-template-columns:1fr 1fr}.cpq-hd{grid-template-columns:1fr 1fr}.cpq-w2{grid-column:span 2}.cpq-sum,.cpq-cost{grid-template-columns:1fr}}
@media(max-width:700px){.cpq-tw{border:0;overflow:visible}.cpq-t,.cpq-t tbody{display:block;min-width:0!important}.cpq-t thead{display:none}.cpq-t tr.cpq-gh{display:block}.cpq-t tr.cpq-gh th{display:block;padding:12px 0 4px}
  .cpq-t tr.cpq-r{display:grid;grid-template-columns:1fr auto;gap:6px 10px;padding:10px 0;border-top:1px solid var(--line2)}.cpq-t tr.cpq-r td{border:0;padding:0!important}.cpq-t tr.cpq-r td:first-child,.cpq-t .cpq-lb{grid-column:1/-1}.cpq-lb b{padding-top:0}.cpq-lb{min-width:0}.cpq-amt{align-self:center;font-size:14px}
  .cpq-seg{display:flex}.cpq-seg button{flex:1;text-align:center;height:32px;line-height:32px;font-size:13px}.cpq-hd{grid-template-columns:1fr 1fr}.cpq-sum dl{order:-1}}
@media(max-width:700px){.cpq-dg,.cpq-bill,.cpq-cg{grid-template-columns:1fr}.cpq-s{padding:12px}.cpq-pvs{transform:scale(.45);margin-bottom:-600px}.cpq-disc{grid-template-columns:1fr 1fr}}
`;document.head.appendChild(css);
})();
