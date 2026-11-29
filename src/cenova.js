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
const ed=p=>!p._ro&&can('cp.edit');
const inp=(path,v,o={})=>`<input data-f="${path}" value="${esc(v)}"${o.ph?` placeholder="${esc(o.ph)}"`:''}${o.n?' inputmode="decimal"':''}${o.cls?` class="${o.cls}"`:''}${o.dis?' disabled':''}>`;
const selO=(path,k,v,o={})=>`<select data-f="${path}"${o.re?' data-re="1"':''}${o.dis?' disabled':''}><option value=""${!v?' selected':''}>—</option>${(OPT[k]||[]).map(x=>`<option value="${x[0]}"${x[0]===v?' selected':''} data-notr>${esc(x[UI()])}</option>`).join('')}</select>`;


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
  const chip=(path,val,txt,cls)=>`<span class="cpq-ch${cls?' '+cls:''}${dis?' ro':''}" ${dis?'':`tabindex="0" role="button" title="Klikni a zmeň" onclick="CPQ.edit(this,'${id}','${path}','${String(val).replace(/'/g,'')}')" onkeydown="if(event.key==='Enter')this.click()"`}>${txt}</span>`;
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
const revS=r=>'REV'+String(r||0).padStart(2,'0');
const qno=p=>String(p.no||'')+'_'+revS((p.q||{}).rev);
const normNo=n=>{n=String(n||'');if(/_REV\d+$/.test(n))return n;const m=n.match(/^(.*?)_(\d+)$/);return m?m[1]+'_'+revS(+m[2]):n+'_'+revS(0)};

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

// ---------- verzie, kroky a prehľad ----------
const STEPS=[['d','Údaje pre návrh','podklady a údaje strechy'],['n','Nacenenie','položky a sumár'],['p','Poznámky','projektant a vlastné'],['r','Report a dokumenty','čo išlo klientovi']];
const dn=p=>(p.q||{}).done||{};
const okStep=(p,k)=>k==='d'?!missing(p).length:k==='n'?!!(dn(p).n||dn(p).s3)&&calc(p).net>0:k==='p'?!!dn(p).p:!!(dn(p).r||dn(p).s4||(p.q||{}).sent);
const isOpen=(p,k)=>k==='d'?true:k==='n'||k==='p'?okStep(p,'d'):okStep(p,'d')&&okStep(p,'n');
const stepNote=(p,k)=>{if(k==='d'){const m=missing(p).length;return m?`chýba ${m} z ${REQ.length}`:'kompletné'}if(k==='n'){const n=calc(p).net;return n?eur0(n)+(okStep(p,'n')?'':' · potvrď'):'—'}if(k==='p')return okStep(p,'p')?'hotové':'nepovinné';const Q=p.q||{};return Q.sent?'odoslané '+fd(Q.sent.at):(Q.docs||[]).length?'PDF vytvorené':'—'};
const ver_=p=>{const H=(p.qh||[]).map((h,i)=>({i,no:normNo(h.no),at:h.at,net:h.net,q:h.q,old:1}));return [...H,{i:'cur',no:qno(p),at:(p.q||{}).date||p.created||today(),q:p.q||{},cur:1}]};
const pv=(p,v)=>v.cur?p:{...p,q:v.q||{},_ro:true};
const SEL=()=>S.cpSel||(S.cpSel={});const STP=()=>S.cpStep||(S.cpStep={});
function selOf(id,p){const s=SEL()[id];if(s===undefined){const V=ver_(p);return V.length===1&&!okStep(p,'r')?'cur':null}if(s==='cur'||s===null)return s;return (p.qh||[])[s]?s:null}
function stepOf(id,p,sel){const key=id+'|'+sel,pp=sel==='cur'?p:pv(p,ver_(p).find(v=>v.i===sel)||{});let k=STP()[key];if(k&&isOpen(pp,k))return k;if(sel!=='cur')return 'n';return STEPS.map(x=>x[0]).find(x=>isOpen(pp,x)&&!okStep(pp,x)&&x!=='p')||'r'}
function rowsHtml(id,p){const V=ver_(p),sel=selOf(id,p);
  return V.map(v=>{const pp=pv(p,v),on=sel===v.i,net=v.cur?calc(p).net:v.net,Q=v.q||{},sent=Q.sent;
    return `<div class="cqr${on?' on':''}${v.cur?' cur':''}"><button class="cqr-pin" title="${on?'Zrušiť označenie (zobrazí sa prehľad)':'Prezerať túto ponuku'}" onclick="CPQ.sel('${id}',${on?'null':`'${v.i}'`})"><i>${on?'<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>':''}</i></button>
      <div class="cqr-id" onclick="CPQ.sel('${id}',${on?'null':`'${v.i}'`})"><b data-notr>${esc(v.no)}</b><small>${esc(fd(v.at))}${v.cur?' · aktuálna':''}</small></div>
      <div class="cqr-st">${STEPS.map(([k,n],ix)=>{const ok=okStep(pp,k),op=isOpen(pp,k),cs=on&&stepOf(id,p,v.i)===k;return `<button class="${ok?'ok':''}${cs?' cs':''}" ${op?`onclick="CPQ.go('${id}','${v.i}','${k}')"`:'disabled'}><i>${ok?'<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>':ix+1}</i><span>${n}<small>${esc(stepNote(pp,k))}</small></span></button>`}).join('<em></em>')}</div>
      <div class="cqr-tot"><b>${net?eur0(net):'—'}</b><small>${sent?'<span class="cq-sent">odoslané</span>':v.old?'uzavretá':'bez DPH'}</small></div></div>`}).join('')}
function cqHead(id,p){const sel=selOf(id,p),V=ver_(p);return `<div class="cq-top"><div><h3>Cenové ponuky</h3><small>${V.length===1?'Jedna ponuka':`${V.length} verzie`} · klikni na riadok a otvoríš ho, opätovným kliknutím ho zatvoríš a uvidíš prehľad.</small></div><span class="pjsp"></span>
  ${ed(p)?`<button class="btn sm" onclick="CPQ.ver('${id}')" ${okStep(p,'r')?'':'disabled title="Najprv vytvor PDF aktuálnej ponuky (krok 4)"'}>+ Nová verzia</button>`:''}${sel!==null?`<button class="btn sm" onclick="CPQ.sel('${id}',null)">Prehľad</button>`:''}<button class="btn sm${S.cpTab==='log'?' on':''}" onclick="S.cpTab=S.cpTab==='log'?'':'log';render()">Priebeh a súbory</button></div>`}
function view(id,p){p={...p,id};if(S.cpTab==='log')return {html:`<div class="cq">${cqHead(id,p)}<div class="cq-rows" id="cqRows">${rowsHtml(id,p)}</div></div>`,log:true};
  const sel=selOf(id,p);let body;
  if(sel===null)body=dash(id,p);
  else{const v=ver_(p).find(x=>x.i===sel)||ver_(p).pop();const pp=pv(p,v),k=stepOf(id,p,sel);setTimeout(()=>bind(id),0);
    body=`<div class="cpq" id="cpq" data-k="${k}" data-sel="${sel}">${v.old?`<div class="cq-ro">Prezeráš staršiu verziu <b data-notr>${esc(v.no)}</b> – len na čítanie. <button class="hlink" onclick="CPQ.sel('${id}','cur')">Prejsť na aktuálnu</button></div>`:''}${inner(id,pp,k)}</div>`}
  return {html:`<div class="cq">${cqHead(id,p)}<div class="cq-rows" id="cqRows">${rowsHtml(id,p)}</div>${body}</div>`,log:false}}
const inner=(id,p,k)=>(k==='d'?stepD(id,p):k==='n'?stepN(id,p):k==='p'?stepP(id,p):stepR(id,p))+navHtml(id,p,k);
function navHtml(id,p,k){const i=STEPS.findIndex(x=>x[0]===k),prev=STEPS[i-1],next=STEPS[i+1];const m=k==='d'?missing(p).length:0;const sel=p._ro?'':'cur';
  return `<div class="cpq-nav">${prev?`<button class="btn" onclick="CPQ.go('${id}',null,'${prev[0]}')">‹ ${prev[1]}</button>`:'<span></span>'}<span class="cpq-hint" data-c="hint">${k==='d'&&m&&!p._ro?`Vyplň ešte ${m} ${m===1?'údaj':m<5?'údaje':'údajov'} označené hviezdičkou.`:''}</span>${next?(p._ro?`<button class="btn" onclick="CPQ.go('${id}',null,'${next[0]}')">${next[1]} ›</button>`:`<button class="btn p" id="cpqNext" onclick="CPQ.next('${id}','${k}')">Ďalej: ${next[1]} ›</button>`):''}</div>`}
function next(id,k){const p=S.items[id];if(k==='d'&&missing(p).length){S.cpqMiss=id;re(id);toast('Vyplň údaje označené hviezdičkou');const e=document.querySelector('.cq-f.bad,.cq-tl.bad');if(e)e.scrollIntoView({behavior:'smooth',block:'center'});return}
  if(k==='n'&&!(calc(p).net>0)){toast('Ponuka zatiaľ nemá žiadnu cenu');return}
  if(!dn(p)[k])setPath(id,'done.'+k,true);const i=STEPS.findIndex(x=>x[0]===k);STP()[id+'|cur']=STEPS[i+1][0];render();const r=document.getElementById('cqRows');if(r)r.scrollIntoView({behavior:'smooth',block:'start'})}
function go(id,sel,k){if(sel!==null&&sel!==undefined)SEL()[id]=sel==='cur'?'cur':+sel;const s=selOf(id,S.items[id]);STP()[id+'|'+s]=k;render();const r=document.getElementById('cpq');if(r)r.scrollIntoView({behavior:'smooth',block:'start'})}
function sel(id,v){SEL()[id]=v===null?null:v==='cur'?'cur':+v;render()}

// ---------- krok 1: údaje pre návrh + podklady ----------
const ROOF={valba:'<path d="M3 17h18M6 17l3-7h6l3 7M9 10l3-3 3 3"/>',sedlo:'<path d="M3 17h18M5 17l7-9 7 9"/>',pult:'<path d="M3 17h18M5 17V9l14 4v4"/>',stan:'<path d="M3 17h18M5 17l7-10 7 10M12 7v10"/>',plocha:'<path d="M3 17h18M5 17v-6h14v6"/>',kombi:'<path d="M3 17h18M4 17l5-7 4 4 3-3 4 6"/>',ine:'<circle cx="12" cy="12" r="7"/><path d="M12 9v3M12 15h.01"/>'};
const KRYT={skridla:'<path d="M4 9h16M4 13h16M4 17h16M8 9v8M12 9v8M16 9v8"/>',plech:'<path d="M4 17V8M8 17V8M12 17V8M16 17V8M20 17V8M4 8h16"/>',folia:'<path d="M4 15c3-4 5 2 8-2s5 2 8-2"/>',strk:'<circle cx="7" cy="14" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="17" cy="15" r="1.6"/><circle cx="10" cy="16" r="1.2"/><circle cx="15" cy="11" r="1.2"/>',sendvic:'<rect x="4" y="8" width="16" height="9" rx="1"/><path d="M4 11h16M4 14h16"/>',ine:'<circle cx="12" cy="12" r="7"/><path d="M12 9v3M12 15h.01"/>'};
function tiles(id,p,k,opt,icons,cols){const v=dget(p,k),dis=!ed(p),bad=S.cpqMiss===id&&REQ.includes(k)&&!v;return `<div class="cq-tl${bad?' bad':''}" style="--c:${cols||4}">${(OPT[opt||k]||[]).map(x=>`<button type="button" class="${x[0]===v?'on':''}" ${dis?'disabled':`onclick="CPQ.pick('${id}','d.${k}','${x[0]===v?'':x[0]}')"`}>${icons&&icons[x[0]]?`<svg viewBox="0 0 24 24">${icons[x[0]]}</svg>`:''}<span data-notr>${esc(x[UI()])}</span></button>`).join('')}</div>`}
function yn(id,p,k){const v=dget(p,k),dis=!ed(p),bad=S.cpqMiss===id&&!v;return `<div class="cq-yn${bad?' bad':''}">${[['nie','Nie'],['ano','Áno']].map(([x,n])=>`<button type="button" class="${x===v?'on '+x:''}" ${dis?'disabled':`onclick="CPQ.pick('${id}','d.${k}','${x}')"`}>${n}</button>`).join('')}</div>`}
function fld(id,p,k,l,o={}){const v=dget(p,k),dis=!ed(p),bad=S.cpqMiss===id&&REQ.includes(k)&&(v===''||v==null);return `<label class="cq-f${bad?' bad':''}${o.w?' w':''}${o.n?' n':''}" data-k="${k}"><span>${l}${REQ.includes(k)?'<i>*</i>':''}</span><div class="cq-in">${inp('d.'+k,v,{ph:o.ph||'',n:o.n,dis})}${o.u?`<em>${o.u}</em>`:''}${o.chips&&!dis?`<div class="cq-chips">${o.chips.map(c=>`<button type="button" class="${String(v)===String(c)?'on':''}" onclick="event.preventDefault();CPQ.pick('${id}','d.${k}','${c}')">${c}</button>`).join('')}</div>`:''}</div></label>`}
function stepD(id,p){const miss=missing(p),c=calc(p).c,dis=!ed(p);const pct=Math.round((REQ.length-miss.length)/REQ.length*100);if(!p._ro)setTimeout(()=>docs(id),0);
  const box=(ic,t,sub,body,cls)=>`<section class="cq-box${cls?' '+cls:''}"><header><span class="cq-bi">${ic}</span><div><h4>${t}</h4>${sub?`<small>${sub}</small>`:''}</div></header>${body}</section>`;
  const I=s=>`<svg viewBox="0 0 24 24">${s}</svg>`;
  const R=(t,body)=>`<div class="cs-r"><h5>${t}</h5><div class="cs-b">${body}</div></div>`;
  const sg=(k,l,ic,req)=>`<div class="cs-s" data-k="${k}"><span>${l}${req?'<i>*</i>':''}</span>${tiles(id,p,k,k,ic,0)}</div>`;
  const yy=(k,l)=>`<div class="cs-s"><span>${l}<i>*</i></span>${yn(id,p,k)}</div>`;
  return `<div class="cq-d"><div class="cq-dm"><section class="cq-box cs">
    <header class="cs-h"><div><h4>Údaje pre návrh</h4><small data-c="dprog">${miss.length?`Vyplnené ${REQ.length-miss.length} z ${REQ.length}`:'Všetky povinné údaje sú vyplnené'}</small></div><div class="cq-bar"><i data-c="dbar" style="width:${pct}%"></i></div></header>
    ${R('Stavba',`<div class="cs-l4">${fld(id,p,'nazov','Názov stavby')}${fld(id,p,'miesto','Miesto stavby')}${fld(id,p,'parc','Parcelné č.')}${fld(id,p,'rozmery','Rozmery',{u:'m',ph:'12 × 9'})}</div>`)}
    ${R('Strecha',`${sg('tvar','Tvar',ROOF,1)}
      <div class="cs-l3">${fld(id,p,'sklon','Sklon',{n:1,u:'°',chips:[15,20,25,30,35,40,45]})}${fld(id,p,'plocha','Pôdorysná plocha',{n:1,u:'m²'})}${fld(id,p,'vylozenie','Vyloženie od múru',{n:1,u:'mm',chips:[0,300,500,700]})}</div>
      <div class="cs-fl">${sg('rimsa','Rímsa',null,1)}${sg('stit','Štíty',null)}${sg('vyuz','Pod strechou',null)}${fld(id,p,'zsirka','Zať. šírka',{n:1,u:'mm',ph:'statika'})}</div>
      <div class="cq-calc" data-c="geo">${geoTxt(p)}</div>`)}
    ${R('Zaťaženie',`${sg('horny','Krytina',KRYT,1)}${dget(p,'horny')==='ine'?`<div class="cs-l1">${fld(id,p,'hornyT','Popis krytiny',{w:1,ph:'napr. betónová škridla 50 kg/m²'})}</div>`:''}
      <div class="cs-fl">${sg('spodny','Strop',null,1)}${yy('ulozny','Úložný priestor')}${yy('fv','Fotovoltika')}</div>
      <div class="cs-l1">${fld(id,p,'zine','Iné zaťaženie',{w:1,ph:'technika, vzduchotechnika, solárne kolektory…'})}</div>`)}
  </section>
  </div>
  <div class="cq-ds"><section class="cq-box cq-pod"><header><span class="cq-bi">${I('<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 13h6M9 17h6"/>')}</span><div><h4>Podklady</h4><small>Výkresy, rezy, pôdorysy a fotky od zákazníka.</small></div></header>
    ${!p._ro&&can('files.upload')?`<label class="cq-drop" ondragover="event.preventDefault();this.classList.add('drag')" ondragleave="this.classList.remove('drag')" ondrop="event.preventDefault();this.classList.remove('drag');CPQ.up('${id}',event.dataTransfer.files)"><svg viewBox="0 0 24 24"><path d="M12 16V5M7 10l5-5 5 5M5 19h14"/></svg><b>Pretiahni súbory sem</b><small>alebo klikni a vyber z počítača</small><input type="file" multiple hidden onchange="CPQ.up('${id}',this.files);this.value=''"></label>`:''}
    <div class="cpq-fs" id="cpqFs"><p class="dim">${p._ro?'Podklady sú spoločné pre všetky verzie.':'Načítavam…'}</p></div></section></div></div>`}
// stručný prehľad CP pre projektanta (Môj panel – rozbalený riadok)
function brief(id){const p={...S.items[id],id},c=calc(p).c,Q=p.q||{},v=k=>dget(p,k);const miss=missing(p);
  const canP=!window.AUTH||!AUTH.srv||AUTH.admin||AUTH.can('wf.design');
  const kr=v('horny')==='ine'?v('hornyT'):ol('horny',v('horny'));
  const K=[[ol('tvar',v('tvar')),'tvar'],[v('sklon')?v('sklon')+'°':'','sklon'],[v('plocha')?v('plocha')+' m²':'','pôdorys'+(c.pl?` · ${fmtN(c.ps,0)} m² v sklone`:'')],[kr,'krytina'],[ol('spodny',v('spodny')),'strop'],[ol('rimsa',v('rimsa')),'rímsa'],[v('vylozenie')!==''?v('vylozenie')+' mm':'','vyloženie']].filter(x=>x[0]);
  const F=[v('ulozny')==='ano'?'úložný priestor':'',v('fv')==='ano'?'fotovoltika':'',v('zsirka')?'zaťaž. šírka '+v('zsirka')+' mm':'',v('stit')&&v('stit')!=='valba'?ol('stit',v('stit')):'',v('vyuz')==='podkrovie'?'obytné podkrovie':'',v('zine')].filter(Boolean);
  const pi=(k,l)=>`<label class="pbq-in"><span>${l}</span><input inputmode="decimal" value="${esc(v(k))}" placeholder="—" ${canP?`onchange="CPQ.set('${id}','d.${k}',this.value);toast('Uložené')"`:'disabled'}><em>kg/m²</em></label>`;
  setTimeout(()=>briefDocs(id),0);
  return `<div class="pbq">${miss.length?`<p class="pbb-warn">Obchodník ešte nevyplnil všetky údaje (chýba ${miss.length}).</p>`:''}
    <div class="pbq-k">${K.map(([a,b])=>`<div><b data-notr>${esc(a)}</b><small>${esc(b)}</small></div>`).join('')}</div>
    ${F.length?`<div class="pbq-f">${F.map(x=>`<span data-notr>${esc(x)}</span>`).join('')}</div>`:''}
    <div class="pbq-g"><div class="pbq-n"><h5>Poznámka od obchodníka</h5>${Q.pnote?`<p>${esc(Q.pnote).replace(/\n/g,'<br>')}</p>`:'<p class="dim">—</p>'}</div>
      <div><h5>Podklady</h5><div id="brd-${id}" class="pbb-fs"><p class="dim">Načítavam…</p></div></div>
      <div><h5>Doplníš ty</h5>${pi('vietor','Vietor')}${pi('sneh','Sneh')}</div></div></div>`}
async function briefDocs(id){const b=document.getElementById('brd-'+id),p=S.items[id];if(!b||!p)return;if(!(typeof pFs==='function'&&pFs())){b.innerHTML='<p class="dim">OneDrive nie je pripojený.</p>';return}
  try{const it=await AUTH.listDir(pdir(p));const b2=document.getElementById('brd-'+id);if(!b2)return;const f=(it||[]).filter(x=>x.file).sort((a,b)=>a.name.localeCompare(b.name,'sk'));
    b2.innerHTML=f.length?`<div class="pjfl">${f.map(x=>`<a class="pjfi" href="#" onclick="event.preventDefault();AUTH.openFile('${esc(pdir(p).replace(/'/g,"\\'"))}/${esc(x.name.replace(/'/g,"\\'"))}')"><svg viewBox="0 0 24 24"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/></svg><span>${esc(x.name)}</span></a>`).join('')}</div>`:'<p class="dim">Obchodník zatiaľ nenahral žiadne podklady.</p>'}
  catch(e){const b2=document.getElementById('brd-'+id);if(b2)b2.innerHTML='<p class="dim">Podklady sa nepodarilo načítať.</p>'}}
function projBox(id,p){const canP=!p._ro&&(!window.AUTH||!AUTH.srv||AUTH.admin||AUTH.can('wf.design'));const v=k=>dget(p,k);
  return `<section class="cq-box cq-proj"><header><span class="cq-bi"><svg viewBox="0 0 24 24"><path d="M4 20L20 4M4 20h16M4 20V4"/></svg></span><div><h4>Určí projektant</h4><small>Zaťaženie vetrom a snehom podľa miesta stavby – doplní projektant pri návrhu alebo pri projekte na odsúhlasenie.</small></div></header>
    ${canP?`<div class="cq-g2">${fld(id,p,'vietor','Vietor',{n:1,u:'kg/m²',ph:'podľa miesta stavby'})}${fld(id,p,'sneh','Sneh',{n:1,u:'kg/m²',ph:'podľa miesta stavby'})}</div>`
      :`<div class="cq-pv2"><div><span>Vietor</span><b>${v('vietor')?esc(v('vietor'))+' kg/m²':'doplní projektant'}</b></div><div><span>Sneh</span><b>${v('sneh')?esc(v('sneh'))+' kg/m²':'doplní projektant'}</b></div></div>`}</section>`}
const geoTxt=p=>{const c=calc(p).c;return c.pl?`<span>Plocha v sklone <b>${fmtN(c.ps,1)} m²</b></span><span>Laty cca <b>${fmtN(mr5(c.ps*5.8))} m</b></span>${dget(p,'sklon')?`<span>Výška hrebeňa pri šírke ${dget(p,'rozmery')?esc(dget(p,'rozmery')):'—'}</span>`:''}`:'Po zadaní plochy a sklonu sa dopočíta plocha v sklone a laty.'};

// ---------- krok 2: nacenenie po skupinách ----------
const GRP=[['kon','Konštrukcia krovu','krov,bsh,kvh','<path d="M2 19h20L12 5z"/><path d="M7 19l5-7 5 7M12 12v7"/>'],['dop','Strešné doplnky','laty,deb,stit,podb,kryt,odkv,spoj','<path d="M3 7h18M3 12h18M3 17h18"/>'],['mon','Montáž','mont,mfol,mdeb,mstit,mopl,mkryt,modk,mine','<path d="M14 5l5 5-9 9H5v-5z"/><path d="M12 7l5 5"/>'],['dpr','Doprava','doprava,lerak,zeriav','<path d="M2 6h12v10H2zM14 9h4l4 4v3h-8"/><circle cx="6" cy="17.5" r="1.8"/><circle cx="18" cy="17.5" r="1.8"/>']];
const gsum=(R,ks)=>ks.reduce((a,k)=>{const r=R.rows[k];if(r.st==='in')a.in+=r.amt;else if(r.st==='opt')a.opt+=r.amt;return a},{in:0,opt:0});
function itemRow(id,p,R,t,num){const Q=p.q||{},r=R.rows[t.k],s=(Q.it||{})[t.k]||{},pre='it.'+t.k+'.',dis=!ed(p),lg=R.lg,st=r.st,OP=S.cpqOpen||(S.cpqOpen={}),ok=OP[id+t.k];
  const seg=`<div class="cq-seg">${[['in','V cene'],['opt','Voliteľne']].map(([k,n])=>`<button type="button" class="${k===st?'on s-'+k:''}" ${dis?'disabled':`onclick="CPQ.st('${id}','${t.k}','${k}')"`}>${n}</button>`).join('')}${dis?'':`<button type="button" class="cq-x" title="Odobrať z ponuky" onclick="CPQ.st('${id}','${t.k}','off')"><svg viewBox="0 0 24 24"><path d="M7 7l10 10M17 7L7 17"/></svg></button>`}</div>`;
  let ex='';
  if(st!=='nie'&&t.lens){const L=s.len||{};ex=`<div class="cpq-lens">${(t.k==='bsh'?BSH.map(h=>[h,'140/'+h]):KVH.map(([b,h])=>[b+'x'+h,b+'/'+h])).map(([kk,n])=>`<label><span>${n}</span>${inp(pre+'len.'+kk,L[kk]||'',{n:1,ph:'0',dis})}<em>m</em></label>`).join('')}</div>`}
  if(st!=='nie'&&t.deb)ex=`<div class="cpq-ex"><select data-f="${pre}ty" data-re="1"${dis?' disabled':''}>${OPT.deb.map(x=>`<option value="${x[0]}"${x[0]===(s.ty||'d25')?' selected':''}>${esc(x[1])}</option>`).join('')}</select></div>`;
  if(st!=='nie'&&t.typ)ex=`<div class="cpq-ex">${inp(pre+'typ',s.typ||'',{ph:t.k==='mine'?'čo sa montuje':'typ, výrobca, farba…',dis})}</div>`;
  const panel=ok&&!dis?`<div class="cpq-adv"><label><span>+ pridaná hodnota</span>${inp(pre+'add',s.add||'',{n:1,ph:'0'})}<em>€</em></label><label><span>− zľava</span>${inp(pre+'disc',s.disc||'',{n:1,ph:'0'})}<em>€</em></label><label><span>cena ručne</span>${inp(pre+'man',s.man||'',{n:1,ph:fmtN(r.base)})}<em>€</em></label><label class="cpq-w"><span>vlastný text v ponuke</span>${inp(pre+'label',s.label||'',{ph:r.label})}</label>
    <label class="cpq-nie"><input type="checkbox" ${st==='nie'?'checked':''} onchange="CPQ.st('${id}','${t.k}',this.checked?'nie':'in')"> uviesť v ponuke s textom „${lg==='hu'?'nem':'nie'}“ (napr. montáž nie je v cene)</label>
    ${(!window.AUTH||!AUTH.srv||AUTH.admin)&&t.pk&&s.price!==undefined&&s.price!==''&&nz(s.price)!==priceOf(lg,t.pk)?`<button class="hlink" onclick="CPQ.toPrice('${id}','${t.k}')">uložiť ${fmtN(nz(s.price),2)} € ako cenníkovú cenu (${lg.toUpperCase()})</button>`:''}</div>`:'';
  const tg=dis?`<span class="cqa-stt s-${st}">${st==='opt'?'voliteľné':st==='nie'?'nie':'v cene'}</span>`:`<div class="cqa-tg">${[['in','v cene'],['opt','voliteľné']].map(([k,n])=>`<button type="button" class="${k===st?'on s-'+k:''}" onclick="CPQ.st('${id}','${t.k}','${k}')">${n}</button>`).join('')}</div>`;
  return `<div class="cqa-it st-${st}" data-k="${t.k}">${num?`<span class="cqa-ino">${num}</span>`:''}<div class="cqa-in"><b data-notr>${esc(s.label||t[UI()===2?'hu':'sk'])}</b>
    ${st==='nie'?`<div class="cqa-f"><i>v ponuke bude uvedené „${lg==='hu'?'nem':'nie'}“</i></div>`:`${ex}<div class="cqa-f cpq-fx" data-c="f.${t.k}">${fhtml(id,p,R,t)}</div>`}${panel}</div>
    ${tg}<div class="cqa-am" data-c="a.${t.k}">${st==='nie'?'<small>nie</small>':`${st==='opt'?'<small>voliteľné</small>':''}${eur0(r.amt)}`}</div>
    <div class="cqa-act">${dis?'':`<button class="cqa-ib${ok?' on':''}" title="Pridaná hodnota, zľava, ručná cena, text…" onclick="S.cpqOpen['${id+t.k}']=!S.cpqOpen['${id+t.k}'];CPQ.re('${id}')"><svg viewBox="0 0 24 24"><circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/></svg></button><button class="cqa-ib" title="Odobrať z ponuky" onclick="CPQ.st('${id}','${t.k}','off')"><svg viewBox="0 0 24 24"><path d="M7 7l10 10M17 7L7 17"/></svg></button>`}</div></div>`}
function grpHtml(id,p,R,g,gi){const ks=g[2].split(','),act=ks.filter(k=>R.rows[k].st!=='off'),off=ks.filter(k=>R.rows[k].st==='off'),sm=gsum(R,ks),dis=!ed(p);
  const GO=S.cqG||(S.cqG={}),open=!!GO[id+g[0]],addOpen=S.cqAdd===id+g[0];
  const forWhat=act.filter(k=>R.rows[k].st==='in').map(k=>IT.find(t=>t.k===k).sk.split(' (')[0].replace('Certifikovaný krov z priehradových väzníkov','krov z väzníkov')).join(', ');
  const n=act.length,optW=act.filter(k=>R.rows[k].st==='opt').map(k=>IT.find(t=>t.k===k).sk.split(' (')[0]).join(', ');
  return `<section class="cqa-g${open?' op':''}${n?'':' empty'}"><button type="button" class="cqa-gh" onclick="S.cqG['${id+g[0]}']=!S.cqG['${id+g[0]}'];CPQ.re('${id}')"><svg class="cqa-chev" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg><span class="cqa-gt"><b>${gi?`<span class="cqa-gno">${gi}.</span>`:''}${g[1]}</b></span><span class="cqa-gs"><b data-c="g.${g[0]}">${eur0(sm.in)}</b></span></button>
    ${open?`<div class="cqa-gb">${act.map((k,i)=>itemRow(id,p,R,IT.find(t=>t.k===k),gi?gi+'.'+(i+1):'')).join('')||'<p class="cqa-none">V tejto časti zatiaľ nič nenaceňuješ.</p>'}
      ${off.length&&!dis?`<div class="cqa-add"><button type="button" class="cqa-addb" onclick="event.stopPropagation();S.cqAdd=S.cqAdd==='${id+g[0]}'?null:'${id+g[0]}';CPQ.re('${id}')">+ Pridať položku</button>${addOpen?`<div class="cqa-menu" onclick="event.stopPropagation()">${off.map(k=>{const t=IT.find(x=>x.k===k);return `<button type="button" onclick="S.cqAdd=null;CPQ.st('${id}','${k}','in')">${esc(t.sk)}</button>`}).join('')}</div>`:''}</div>`:''}</div>`:''}</section>`}
function sumHtml(id,p,R){const Q=p.q||{},dis=!ed(p),lg=R.lg,tot=R.sub||1;
  return `<section class="cq-sum"><header><h4>Celkový sumár ponuky <span data-notr>${esc(qno(p))}</span></h4><small>Ponuka bude ${lg==='hu'?'v maďarčine':'v slovenčine'} · platnosť ${esc(Q.valid||30)} dní</small></header>
    <div class="cq-sg"><div class="cq-sb">${GRP.map(g=>{const sm=gsum(R,g[2].split(','));return `<div class="cq-sl"><span>${g[1]}</span><i><b style="width:${Math.round(sm.in/tot*100)}%"></b></i><em data-c="g2.${g[0]}">${eur0(sm.in)}</em></div>`}).join('')}
      <div class="cq-sl cq-sdisc"><span>Zľava z celku</span><div>${inp('disc',Q.disc||'',{n:1,ph:'0',dis})}<em>€</em>${inp('discP',Q.discP||'',{n:1,ph:'0',dis})}<em>%</em></div><em class="cpq-neg" data-c="t.disc">${R.disc?'− '+eur0(R.disc):''}</em></div>
      <small class="cpq-warn" data-c="dwarn">${R.dP>8?'Zľava nad 8 % – treba schválenie.':''}</small><small class="cpq-warn" data-c="kwarn">${kmWarn(R)}</small></div>
    <div class="cq-st2"><div><span>Celkom bez DPH</span><b data-c="t.net">${eur(R.net,'sk')}</b></div><div class="cq-vat"><span>DPH <select data-f="vat"${dis?' disabled':''}>${[[lg==='hu'?27:23,(lg==='hu'?27:23)+' %'],[0,'0 % (prenesenie)'],[lg==='hu'?23:27,(lg==='hu'?23:27)+' %']].map(([v,n])=>`<option value="${v}"${R.vat===v?' selected':''}>${n}</option>`).join('')}</select></span><b data-c="t.vat">${eur(R.vatA,'sk')}</b></div><div class="cq-gr"><span>Celkom s DPH</span><b data-c="t.gross">${eur(R.gross,'sk')}</b></div><div class="cq-op"><span>Voliteľné položky navyše</span><b data-c="t.opt">${R.opt?'+ '+eur0(R.opt):'—'}</b></div></div></div>
    <div data-c="pl">${plHtml(id,p)}</div></section>`}
function stepN(id,p){const R=calc(p);return `<div class="cq-n">${p._ro?'':!window.AUTH||!AUTH.srv||AUTH.admin?`<div class="cq-nt"><small>Množstvá a ceny (podčiarknuté) zmeníš kliknutím. ⋯ = pridaná hodnota, zľava, ručná cena.</small><span class="pjsp"></span><button class="btn sm" onclick="CPQ.prices()">Cenník a fotka</button></div>`:`<div class="cq-nt"><small>Množstvá a ceny (podčiarknuté) zmeníš kliknutím. ⋯ = pridaná hodnota, zľava, ručná cena.</small></div>`}
  <div class="cqa">${GRP.map((g,i)=>grpHtml(id,p,R,g,i+1)).join('')}${totHtml(id,p,R)}</div>${costHtml(id,p)}</div>`}
function totHtml(id,p,R){const Q=p.q||{},dis=!ed(p),lg=R.lg;
  return `<div class="cqa-t">${!dis||R.disc?`<div class="cqa-tr cqa-tdisc"><span>Zľava</span>${dis?'':`<span class="cqa-di">${inp('disc',Q.disc||'',{n:1,ph:'0',dis})}<em>€</em>${inp('discP',Q.discP||'',{n:1,ph:'0',dis})}<em>%</em></span>`}<b class="cpq-neg" data-c="t.disc">${R.disc?'− '+eur0(R.disc):'—'}</b></div>`:''}
   <div class="cqa-tw"><small class="cpq-warn" data-c="dwarn">${R.dP>8?'Zľava nad 8 % – treba schválenie.':''}</small><small class="cpq-warn" data-c="kwarn">${kmWarn(R)}</small></div>
   <div class="cqa-tr cqa-tg2"><span>Celkom bez DPH</span><b data-c="t.net">${eur(R.net,'sk')}</b></div>
   <div class="cqa-tr cqa-tv"><span>s DPH <select data-f="vat"${dis?' disabled':''}>${[[lg==='hu'?27:23,(lg==='hu'?27:23)+' %'],[0,'0 %'],[lg==='hu'?23:27,(lg==='hu'?23:27)+' %']].map(([v,n])=>`<option value="${v}"${R.vat===v?' selected':''}>${n}</option>`).join('')}</select></span><b data-c="t.gross">${eur(R.gross,'sk')}</b></div></div>`}
function stepP(id,p){const Q=p.q||{},dis=!ed(p),lg=lgOf(p);const ta=(path,v,rows,ph)=>`<textarea data-f="${path}" rows="${rows}" placeholder="${esc(ph)}"${dis?' disabled':''}>${esc(v||'')}</textarea>`;
  return `<div class="cq-p"><section class="cq-box"><header><span class="cq-bi"><svg viewBox="0 0 24 24"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M14 6l4 4"/></svg></span><div><h4>Pre projektanta</h4><small>Čo má projektant vedieť nad rámec údajov. Vidí to pri návrhu.</small></div></header>${ta('pnote',Q.pnote,5,'napr. investor chce strop v podkroví na výšku 2,6 m, pozor na komín v strede…')}</section>
    <section class="cq-box"><header><span class="cq-bi"><svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z"/><path d="M12 8v4l3 2"/></svg></span><div><h4>Vlastné poznámky</h4><small>Len pre teba a firmu – zákazník ich neuvidí (dohody, telefonáty, čo zákazník chce).</small></div></header>${ta('onote',Q.onote,5,'napr. zákazník porovnáva s konkurenciou, rozhodne sa do piatku…')}</section>
    <section class="cq-box cq-w"><header><span class="cq-bi"><svg viewBox="0 0 24 24"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/></svg></span><div><h4>Text v ponuke pre zákazníka</h4><small>Zobrazí sa v PDF ponuky.</small></div></header>
      <label class="cq-lb"><span>Poznámka v ponuke</span>${ta('vnote',Q.vnote,2,'napr. Doprava je počítaná pri vývoze 2 krovov súčasne.')}</label>
      <label class="cq-lb"><span>Podmienky (každý riadok = jedna odrážka) ${Q.notes!=null&&!dis?`<button class="hlink" onclick="CPQ.set('${id}','notes',null);CPQ.re('${id}')">obnoviť predvolené</button>`:''}</span><textarea data-f="notes" rows="8"${dis?' disabled':''}>${esc(Q.notes!=null?Q.notes:NOTES[lg].join('\n'))}</textarea></label>
      <label class="cq-lb cq-in2"><span>Platnosť ponuky</span>${inp('valid',Q.valid||'',{n:1,ph:'30',dis})}<em>dní</em></label></section></div>`}

// ---------- krok 4: report a dokumenty ----------
function stepR(id,p){const Q=p.q||{},R=calc(p),dis=!ed(p),lg=R.lg,objO=objOf(p),D=(Q.docs||[]).slice().reverse(),sent=Q.sent;if(!p._ro)setTimeout(()=>offDocs(id),0);
  return `<div class="cq-r"><section class="cq-hero"><div><small>Cenová ponuka <span data-notr>${esc(qno(p))}</span> · ${esc(fd(Q.date||today()))} · platná do ${esc(fd(addDays(Q.date||today(),nz(Q.valid)||30)))}</small><b>${eur(R.net,'sk')}</b><span>bez DPH · s DPH ${eur(R.gross,'sk')}${R.opt?` · voliteľné navyše ${eur0(R.opt)}`:''}</span></div>
      <div class="cq-ha"><button class="btn" onclick="CPQ.prevV('${id}','cp')">Náhľad</button>${p._ro?`<button class="btn p" onclick="CPQ.pdfV('${id}','cp')">Stiahnuť PDF</button>`:`<button class="btn p" onclick="CPQ.pdf('${id}','cp')">Ponuka PDF</button><button class="btn" onclick="CPQ.pdf('${id}','obj')">Objednávka PDF</button>`}</div>
      ${tset().cpPhoto&&!p._ro?`<label class="cpq-tg cq-ph2"><input type="checkbox" ${Q.noPhoto?'':'checked'} ${dis?'disabled':''} onchange="CPQ.set('${id}','noPhoto',!this.checked)"> s fotkou na prvej strane</label>`:''}</section>
    <div class="cq-r2"><section class="cq-box"><header><span class="cq-bi"><svg viewBox="0 0 24 24"><path d="M4 12l16-8-6 16-2-7z"/></svg></span><div><h4>Odoslanie klientovi</h4><small>Zaznač, kedy a ako ponuka odišla.</small></div></header>
      ${sent?`<div class="cq-sentb"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg><div><b>Odoslané ${esc(fd(sent.at))}</b><small>${esc(sent.how||'')}${sent.by?' · '+esc(sent.by):''}</small></div>${dis?'':`<button class="hlink" onclick="CPQ.unsend('${id}')">zrušiť</button>`}</div>`
        :dis?'<p class="dim">Neodoslané.</p>':`<div class="cq-sendf"><select id="cqHow"><option>e-mailom</option><option>osobne</option><option>poštou</option><option>cez WhatsApp / správu</option></select><input type="date" id="cqWhen" value="${today()}"><button class="btn p" onclick="CPQ.send('${id}')">Označiť ako odoslané</button></div>`}</section>
      <section class="cq-box"><header><span class="cq-bi"><svg viewBox="0 0 24 24"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/></svg></span><div><h4>Vytvorené dokumenty</h4><small>Každé vytvorené PDF tejto verzie.</small></div></header>
      ${D.length?`<div class="cq-docs">${D.map(d=>`<div><span class="cq-dk ${d.kind}">${d.kind==='obj'?'Objednávka':'Ponuka'}</span><b data-notr>${esc(d.no)}</b><small>${esc(fd(String(d.at).slice(0,10)))} ${esc(String(d.at).slice(11,16))}${d.by?' · '+esc(d.by):''}</small><em>${eur0(d.net||0)}</em></div>`).join('')}</div>`:'<p class="dim">Zatiaľ nevzniklo žiadne PDF.</p>'}</section></div>
    <section class="cq-box"><header><span class="cq-bi"><svg viewBox="0 0 24 24"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg></span><div><h4>Súbory v OneDrive – Ponuka</h4><small>Sem sa ukladajú PDF a sem patrí aj podpísaná objednávka.</small></div></header><div class="cpq-fs" id="cqOff"><p class="dim">${p._ro?'—':'Načítavam…'}</p></div></section>
    <details class="cpq-d"><summary>Objednávateľ a fakturačné údaje <small>(do objednávky)</small></summary><div class="cpq-bill">
      <label class="cpq-f"><span>Objednávateľ</span><div class="cpq-c cpq-ro" data-notr>${esc(p.client||'—')}</div></label>
      <label class="cpq-f"><span>Telefón</span><div class="cpq-c">${inp('ophone',Q.ophone!=null?Q.ophone:(objO.phone||''),{dis})}</div></label>
      <label class="cpq-f"><span>E-mail</span><div class="cpq-c">${inp('omail',Q.omail!=null?Q.omail:(objO.email||''),{dis})}</div></label>
      ${[['bn','Meno a priezvisko / firma'],['ba','Adresa'],['bm','Miesto, PSČ'],['bico',lg==='hu'?'Adószám':'IČO'],['bdic','DIČ'],['bicd','IČ DPH'],['bt','Telefónne číslo'],['be','E-mail']].map(([k,l])=>`<label class="cpq-f"><span>${l}</span><div class="cpq-c">${inp('bill.'+k,(Q.bill||{})[k]||'',{dis})}</div></label>`).join('')}
    </div></details></div>`}
async function offDocs(id){const b=document.getElementById('cqOff'),p=S.items[id];if(!b||!p)return;if(!(typeof pFs==='function'&&pFs())){b.innerHTML='<p class="dim">OneDrive nie je pripojený.</p>';return}const dir=pFolder(p)+'/Ponuka';
  try{const it=await AUTH.listDir(dir);const b2=document.getElementById('cqOff');if(!b2)return;const f=(it||[]).filter(x=>x.file).sort((a,b)=>String(b.lastModifiedDateTime||'').localeCompare(String(a.lastModifiedDateTime||'')));
    b2.innerHTML=f.length?`<div class="pjfl">${f.map(x=>`<a class="pjfi" href="#" onclick="event.preventDefault();AUTH.openFile('${esc(dir.replace(/'/g,"\\'"))}/${esc(x.name.replace(/'/g,"\\'"))}')"><svg viewBox="0 0 24 24"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/></svg><span>${esc(x.name)}</span><small>${x.lastModifiedDateTime?fd(String(x.lastModifiedDateTime).slice(0,10)):''}</small></a>`).join('')}</div>`:'<p class="dim">Priečinok je zatiaľ prázdny.</p>'}
  catch(e){const b2=document.getElementById('cqOff');if(b2)b2.innerHTML='<p class="dim">Priečinok Ponuka zatiaľ neexistuje.</p>'}}
function send(id){const how=(document.getElementById('cqHow')||{}).value||'',at=(document.getElementById('cqWhen')||{}).value||today();const me=(window.AUTH&&AUTH.me)||{};const o=JSON.parse(JSON.stringify(S.items[id]));o.q=o.q||{};o.q.sent={at,how,by:me.name||me.login||''};o.q.done={...(o.q.done||{}),r:true};
  if(o.status==='rozprac'||!o.status)o.status='poslana';o.log=[...(o.log||[]),{id:uid(),k:'stav',d:nowL(),t:`Ponuka ${qno(o)} odoslaná klientovi (${how})`}];save(id,o)}
function unsend(id){const o=JSON.parse(JSON.stringify(S.items[id]));delete o.q.sent;save(id,o)}

// ---------- prehľad všetkých verzií ----------
function dash(id,p){const V=ver_(p).map(v=>{const pp=pv(p,v),R=calc(pp),L=listCalc(pp),C=cost(pp),kr=R.rows.krov;return {...v,R,L,C,pp,prof:kr.st==='in'&&C.ok?kr.amt-C.spolu:null}});
  const f=V[0],l=V[V.length-1],d=l.R.net-f.R.net,days=Math.max(0,Math.round((new Date(today()+'T12:00')-new Date((f.at||today())+'T12:00'))/864e5));
  const sentV=V.filter(v=>(v.q||{}).sent),mx=Math.max(...V.map(v=>Math.max(v.R.net,v.L.net)),1);
  const kpi=(l2,b,s,cls)=>`<div class="${cls||''}"><span>${l2}</span><b>${b}</b>${s?`<small>${s}</small>`:''}</div>`;
  const W=Math.max(620,V.length*150),H=190,bw=Math.min(64,W/V.length*.4);
  const chart=`<svg viewBox="0 0 ${W} ${H+34}" class="cq-ch" preserveAspectRatio="xMidYMid meet">${[0,.5,1].map(t=>`<line x1="0" x2="${W}" y1="${H-t*H*.9}" y2="${H-t*H*.9}" stroke="currentColor" stroke-opacity=".08"/>`).join('')}
    ${V.map((v,i)=>{const cx=(i+.5)*W/V.length,h=v.R.net/mx*H*.9,lh=v.L.net/mx*H*.9,ph=v.prof!=null?Math.max(0,v.prof)/mx*H*.9:0;return `<g><rect x="${cx-bw/2}" y="${H-h}" width="${bw}" height="${h}" rx="8" style="fill:var(--qa)" fill-opacity="${v.cur?.95:.35}"/>${ph?`<rect x="${cx-bw*.22}" y="${H-ph}" width="${bw*.44}" height="${ph}" rx="4" style="fill:#c9f5b3" fill-opacity=".9"/>`:''}<line x1="${cx-bw/2-10}" x2="${cx+bw/2+10}" y1="${H-lh}" y2="${H-lh}" style="stroke:var(--qt)" stroke-opacity=".55" stroke-width="1.5" stroke-dasharray="3 4"/><text x="${cx}" y="${H-h-8}" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">${eur0(v.R.net)}</text><text x="${cx}" y="${H+16}" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">${esc(v.no)}</text><text x="${cx}" y="${H+30}" text-anchor="middle" font-size="10.5" fill="currentColor" fill-opacity=".55">${esc(fd(v.at))}</text></g>`}).join('')}</svg>`;
  const diffs=(a,b)=>{const out=[];IT.forEach(t=>{const x=a.R.rows[t.k],y=b.R.rows[t.k];const nm=t.sk.split(' (')[0].replace('Certifikovaný krov z priehradových väzníkov','Krov');
      if(x.st!==y.st){const S2={in:'v cene',opt:'voliteľné',off:'odobraté',nie:'„nie“'};out.push([nm,`${S2[x.st]} → ${S2[y.st]}`,y.st==='in'?y.amt:x.st==='in'?-x.amt:0]);return}
      if(y.st==='in'&&x.amt!==y.amt){const w=[];if(x.price!==y.price)w.push(`cena ${fmtN(x.price,2)} → ${fmtN(y.price,2)} €`);if(Math.abs(x.qty-y.qty)>.01)w.push(`množstvo ${fmtN(x.qty,1)} → ${fmtN(y.qty,1)}`);{const sx=((a.q||{}).it||{})[t.k]||{},sy=((b.q||{}).it||{})[t.k]||{};if(nz(sx.add)!==nz(sy.add))w.push('pridaná hodnota');if(nz(sx.disc)!==nz(sy.disc))w.push('zľava na položke');if((sx.man||'')!==(sy.man||''))w.push('ručná cena')}out.push([nm,w.join(', ')||'úprava ceny',y.amt-x.amt])}});
    if(a.R.disc!==b.R.disc)out.push(['Zľava z celku',`${eur0(a.R.disc)} → ${eur0(b.R.disc)}`,-(b.R.disc-a.R.disc)]);
    if(nz(dget(a.pp,'plocha'))!==nz(dget(b.pp,'plocha')))out.push(['Pôdorysná plocha',`${dget(a.pp,'plocha')} → ${dget(b.pp,'plocha')} m²`,null]);return out};
  const tl=V.map((v,i)=>{const prev=V[i-1],ch=prev?diffs(prev,v):[],dd=prev?v.R.net-prev.R.net:0,Q=v.q||{};
    return `<div class="cq-tlr${v.cur?' cur':''}"><i></i><div><div class="cq-tlh"><b data-notr>${esc(v.no)}</b><small>${esc(fd(v.at))}</small>${Q.sent?`<span class="cq-sent">odoslané ${esc(fd(Q.sent.at))}</span>`:''}<span class="pjsp"></span><b>${eur0(v.R.net)}</b>${prev?`<em class="${dd<0?'neg':dd>0?'pos':''}">${dd>0?'+':''}${eur0(dd)}</em>`:''}</div>
      ${prev?(ch.length?`<ul>${ch.map(([n,w,a])=>`<li><span>${esc(n)}</span><i>${esc(w)}</i>${a!=null&&a!==0?`<b class="${a<0?'neg':'pos'}">${a>0?'+':''}${eur0(a)}</b>`:''}</li>`).join('')}</ul>`:'<p class="dim">bez zmien v cene</p>'):`<p class="dim">Prvá ponuka · ${v.R.rows.krov.st==='in'?`krov ${fmtN(v.R.rows.krov.qty,1)} m² × ${fmtN(v.R.rows.krov.price,2)} €/m²`:''}</p>`}</div></div>`}).join('');
  const lp=l.prof,lm=lp!=null&&l.R.rows.krov.amt?lp/l.R.rows.krov.amt*100:null;
  return `<div class="cq-dash cq-qt"><div class="cq-qth"><span>Prehľad a vývoj ponuky</span></div><div class="cq-kpi">${kpi('Verzie ponuky',V.length,`${days} ${days===1?'deň':days<5?'dni':'dní'} od prvej`)}${kpi('Prvá ponuka',eur0(f.R.net),esc(f.no))}${kpi('Aktuálna ponuka',eur0(l.R.net),V.length>1?`<span class="${d<0?'neg':d>0?'pos':''}">${d>0?'+':''}${eur0(d)} od prvej</span>`:esc(l.no),'big')}${kpi('Oproti cenníku',`${l.R.net-l.L.net>0?'+':''}${eur0(l.R.net-l.L.net)}`,`cenník ${eur0(l.L.net)}`,l.R.net-l.L.net<0?'neg':'pos')}${kpi('Zisk na kroví',lp==null?'—':eur0(lp),lm!=null?`marža ${fmtN(lm,1)} %`:'po kalkulácii nákladov',lp==null?'':lp<0?'neg':'pos')}${kpi('Klient',sentV.length?`odoslané`:'neodoslané',sentV.length?esc(fd(sentV[sentV.length-1].q.sent.at)):'zatiaľ nič neodišlo',sentV.length?'pos':'')}</div>
    <div class="cq-dg"><section class="cq-box"><header><div><h4>Vývoj ceny</h4><small>stĺpec = cena bez DPH · svetlý pruh = zisk na kroví · prerušovaná čiara = cena podľa cenníka</small></div></header><div class="cq-chw">${chart}</div></section>
      <section class="cq-box"><header><div><h4>Ako som postupoval</h4><small>Čo sa menilo medzi verziami.</small></div></header><div class="cq-tl2">${tl}</div></section></div>
    <p class="cq-hint2">Klikni na riadok ponuky hore – otvoríš jej kroky. Opätovným kliknutím sa vrátiš sem.</p></div>`}

// ---------- živý prepočet ----------
function refresh(id){const p=S.items[id];const root=document.getElementById('cpq');if(!p||!root||root.dataset.sel!=='cur')return;const R=calc(p),miss=missing(p),pp={...p,id};
  const set=(k,h)=>root.querySelectorAll(`[data-c="${k}"]`).forEach(e=>{if(e.innerHTML!==h)e.innerHTML=h});
  set('dprog',miss.length?`Vyplnené ${REQ.length-miss.length} z ${REQ.length}`:'Všetky povinné údaje sú vyplnené');root.querySelectorAll('[data-c="dbar"]').forEach(e=>e.style.width=Math.round((REQ.length-miss.length)/REQ.length*100)+'%');
  if(S.cpqMiss===id)root.querySelectorAll('.cq-f[data-k]').forEach(e=>{const k=e.dataset.k;e.classList.toggle('bad',REQ.includes(k)&&!dget(p,k))});
  set('geo',geoTxt(p));
  IT.forEach(t=>{const r=R.rows[t.k];set('a.'+t.k,r.st==='nie'?'<small>nie</small>':`${r.st==='opt'?'<small>voliteľné</small>':''}${eur0(r.amt)}`);const fe=root.querySelector(`[data-c="f.${t.k}"]`);if(fe&&!fe.contains(document.activeElement))fe.innerHTML=fhtml(id,pp,R,t)});
  GRP.forEach(g=>{const sm=gsum(R,g[2].split(','));set('g.'+g[0],eur0(sm.in));set('g2.'+g[0],eur0(sm.in));set('go.'+g[0],sm.opt?'+ voliteľné '+eur0(sm.opt):'')});
  set('t.sub',eur0(R.sub));set('t.disc',R.disc?'− '+eur0(R.disc):'—');set('t.opt',R.opt?'+ '+eur0(R.opt):'—');set('t.net',eur(R.net,'sk'));set('t.vat',eur(R.vatA,'sk'));set('t.gross',eur(R.gross,'sk'));
  set('dwarn',R.dP>8?'Zľava nad 8 % – treba schválenie.':'');set('kwarn',kmWarn(R));set('cost',costRes(id,pp,cost(p)));set('pl',plHtml(id,pp));
  set('hint',root.dataset.k==='d'&&miss.length?`Vyplň ešte ${miss.length} ${miss.length===1?'údaj':miss.length<5?'údaje':'údajov'} označené hviezdičkou.`:'');
  const rw=document.getElementById('cqRows');if(rw&&!rw.contains(document.activeElement))rw.innerHTML=rowsHtml(id,pp)}
function bind(id){const root=document.getElementById('cpq');if(!root||root.dataset.b===id)return;root.dataset.b=id;
  const h=e=>{const el=e.target;const f=el.dataset&&el.dataset.f;if(!f||root.dataset.sel!=='cur')return;setPath(id,f,el.value);if(el.dataset.re&&e.type==='change'){re(id);return}refresh(id)};
  root.addEventListener('input',h);root.addEventListener('change',e=>{if(e.target.tagName==='SELECT')h(e)})}
function re(id){const p=S.items[id];if(!p)return;const y=scrollY;render();scrollTo(0,y)}
function pick(id,path,v){setPath(id,path,v);re(id)}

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
    const o=JSON.parse(JSON.stringify(S.items[id]));o.q=o.q||{};o.q.done={...(o.q.done||{}),s4:true};{const me=(window.AUTH&&AUTH.me)||{};o.q.docs=[...(o.q.docs||[]),{kind,no:qno(p),at:nowL(),net:calc(p).net,by:me.name||me.login||''}]}o.log=[...(o.log||[]),{id:uid(),k:'pozn',d:nowL(),t:`${kind==='obj'?'Objednávka':'Ponuka'} ${qno(p)} – PDF (${eur0(calc(p).net)} bez DPH)`}];S.items[id]=o;persist(id);render()}
  catch(e){console.warn(e);toast('PDF sa nepodarilo vytvoriť')}}
const nowL=()=>{const d=new Date(),q=n=>String(n).padStart(2,'0');return `${d.getFullYear()}-${q(d.getMonth()+1)}-${q(d.getDate())}T${q(d.getHours())}:${q(d.getMinutes())}`};
function ver(id){const p={...S.items[id]};const R=calc(p);modal(`<h2>Nová verzia ponuky?</h2><p>Aktuálna ponuka <b data-notr>${esc(qno(p))}</b> (${eur0(R.net)} bez DPH) ostane uložená ako uzavretý riadok. Vznikne nová ponuka s číslom <b data-notr>${esc(String(p.no)+'_'+(((p.q||{}).rev||0)+1))}</b>. Údaje sa skopírujú – zmeníš len to, čo treba.</p><div class="mfoot"><div></div><div style="display:flex;gap:8px"><button class="btn" onclick="closeModal()">Zrušiť</button><button class="btn p" id="cpqv">Vytvoriť verziu</button></div></div>`);
  document.getElementById('cpqv').onclick=()=>{const o=JSON.parse(JSON.stringify(S.items[id]));o.q=o.q||{};o.qh=[...(o.qh||[]),{no:qno(o),at:(o.q.date||today()),net:R.net,q:JSON.parse(JSON.stringify(o.q))}];o.q.rev=(o.q.rev||0)+1;o.q.date=today();o.q.done={pod:true,s1:true};o.log=[...(o.log||[]),{id:uid(),k:'stav',d:nowL(),t:`Nová verzia ponuky ${qno(o)}`}];closeModal();SEL()[id]='cur';STP()[id+'|cur']='n';save(id,o)}}
function need(id){SEL()[id]='cur';STP()[id+'|cur']='d';S.cpTab='';S.cpqMiss=id;if(S.proj!==id){S.proj=id}render();setTimeout(()=>{const e=document.getElementById('cpq1');if(e)e.scrollIntoView({behavior:'smooth',block:'start'})},50)}
function prevH(id,i){const p=S.items[id],h=(p.qh||[])[i];if(!h||!h.q)return;const pp={...p,id,q:h.q};modal(`<div class="cpq-pv"><div class="cpq-pvh"><b>Cenová ponuka · ${esc(normNo(h.no))} <small class="dim">(staršia verzia)</small></b><span class="pjsp"></span><button class="btn sm" onclick="CPQ.pdfH('${id}',${i})">Stiahnuť PDF</button><button class="btn sm" onclick="closeModal()">Zavrieť</button></div><div class="cpq-pvb"><div class="cpq-pvs">${docHtml(pp,'cp')}</div></div></div>`);const m=document.querySelector('#mroot .modal');if(m)m.classList.add('cpq-wide')}
async function pdfH(id,i){const p=S.items[id],h=(p.qh||[])[i];if(!h||!h.q)return;toast('Vytváram PDF…');try{const blob=await htmlPdf(docHtml({...p,id,q:h.q},'cp'));const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=`${h.no}_${lgOf(p)==='hu'?'Arajanlat':'CP'}.pdf`;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},2000)}catch(e){toast('PDF sa nepodarilo vytvoriť')}}
function prevV(id,kind){const s=selOf(id,S.items[id]);if(s!=='cur'&&s!==null)return prevH(id,s);prev(id,kind)}
function pdfV(id,kind){const s=selOf(id,S.items[id]);if(s!=='cur'&&s!==null)return pdfH(id,s);pdf(id,kind)}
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
document.addEventListener('click',()=>{if(S.cqAdd){S.cqAdd=null;const id=S.proj;if(id&&window.CPQ)CPQ.re(id)}});
window.CPQ={brief,view,sel,go,pick,send,unsend,prevV,pdfV,prevH,pdfH,edit,toPrice,next,_doc:(id,k)=>docHtml({...S.items[id],id},k),st,ready:p=>!missing(p).length,missing,need,re,set:(id,k,v)=>setPath(id,k,v),up,docs,prev,pdf,ver,useCost,prices,calc,tot:p=>calc(p).net};

// ---------- štýly ----------
const css=document.createElement('style');css.textContent=`
.cpq{display:flex;flex-direction:column;gap:14px}
.cpq-s{border:1px solid var(--line);border-radius:12px;background:var(--surface);padding:14px 18px 16px}
.cpq-s>header{display:flex;align-items:center;gap:12px;margin-bottom:12px;flex-wrap:wrap}.cpq-s>header h3{margin:0;font-size:15px;font-weight:650}.cpq-s>header small{display:block;color:var(--muted);font-size:12.5px;margin-top:1px}
.cpq-n{flex:none;width:26px;height:26px;border-radius:50%;display:grid;place-items:center;font-size:13px;font-weight:700;color:#fff;background:var(--qa,#2f8a12)}
.cpq-st{font-size:12px;font-weight:600;padding:2px 9px;border-radius:10px;border:1px solid}.cpq-st.w{color:#E0A33A;border-color:rgba(224,163,58,.5);background:rgba(224,163,58,.1)}.cpq-st.ok{color:#3E9B5E;border-color:rgba(62,155,94,.5);background:rgba(62,155,94,.1)}
.cpq-dg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px 22px}.cpq-g h4{margin:0 0 6px;font-size:12px;font-weight:650;color:var(--ink2);padding-bottom:5px;border-bottom:1px solid var(--line2)}
.cpq-f{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);align-items:center;gap:8px;padding:3px 0;font-size:13px;margin:0}.cpq-f>span{color:var(--muted);font-size:12.5px;line-height:1.25}.cpq-f>span i{color:var(--qa,#2f8a12);font-style:normal;margin-left:2px}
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
.cpq-ch.ro{border-bottom:0;cursor:default;background:none!important}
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
.cpq-sum .b2,.cpq-cr .b2{background:color-mix(in srgb,var(--qa,#2f8a12) 12%,transparent)}.cpq-sum .b2 dt,.cpq-sum .b2 dd,.cpq-cr .b2 dt,.cpq-cr .b2 dd{color:var(--ink);font-weight:700}.cpq-sum .o dd{color:#6FA3D8}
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
.cpq-vn{display:flex;flex-direction:column;justify-content:center;padding:0 4px}.cpq-vn b{font-size:14px;font-weight:700;font-variant-numeric:tabular-nums}.cpq-vn small{font-size:11.5px;color:var(--muted)}.cpq-vrow.cur .cpq-vn b{color:var(--qa,#2f8a12)}
.cpq-vrow.old .cpq-steps{padding:6px 10px;background:transparent;opacity:.8}.cpq-sx2{display:flex;align-items:center;gap:0;flex-wrap:wrap}.cpq-steps .cpq-sx2 span{flex-direction:row;font-weight:500;line-height:1.2}.cpq-sx2 span{display:inline-flex;align-items:center;gap:7px;font-size:12.5px;color:var(--muted);padding:3px 6px}.cpq-sx2 i{width:20px;height:20px;border-radius:50%;display:grid;place-items:center;background:#3E9B5E;color:#fff}.cpq-sx2 i svg{width:11px;height:11px;fill:none;stroke:currentColor;stroke-width:2.8}.cpq-sx2 small{color:var(--ink2);font-weight:600}.cpq-sx2 em{width:12px;height:1.5px;background:var(--line)}
.cpq-vrow.old .btn{height:30px}.cpq-vrow.old .cpq-steps{align-items:center;gap:6px}.st-off .cpq-ia{display:flex;align-items:center;gap:6px;justify-content:flex-end}.st-off .cpq-more{margin:0}
.cpq-vadd{padding-left:128px}.cpq-addv{all:unset;box-sizing:border-box;cursor:pointer;width:100%;padding:9px 14px;border:1.5px dashed var(--line);border-radius:10px;font-size:13px;font-weight:600;color:var(--ink2)}.cpq-addv:hover:not([disabled]){border-color:var(--muted);color:var(--ink)}.cpq-addv[disabled]{cursor:not-allowed;opacity:.5}.cpq-addv small{font-weight:400;color:var(--muted);margin-left:6px}
@media(max-width:700px){.cpq-vrow{grid-template-columns:1fr;gap:4px}.cpq-vn{flex-direction:row;gap:8px;align-items:baseline}.cpq-vadd{padding-left:0}.cpq-sx2 span{font-size:0;gap:0}.cpq-sx2 span small{font-size:12px;margin-left:6px}}
.cpq-steps{display:flex;align-items:stretch;gap:0;border:1px solid var(--line);border-radius:12px;background:var(--surface);padding:6px;overflow-x:auto}
.cpq-steps>button{all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;gap:10px;padding:8px 12px;border-radius:9px;min-width:0;flex:0 1 auto;white-space:nowrap}.cpq-steps>button:hover:not([disabled]){background:var(--hover)}
.cpq-steps>button[disabled]{cursor:not-allowed;opacity:.45}.cpq-steps>button.on{background:color-mix(in srgb,var(--qa,#2f8a12) 10%,transparent)}
.cpq-steps i{flex:none;width:26px;height:26px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:12.5px;font-weight:700;border:1.5px solid var(--line);color:var(--muted)}.cpq-steps .on i{border-color:var(--qa,#2f8a12);color:var(--qa,#2f8a12)}
.cpq-steps .ok i{background:#3E9B5E;border-color:#3E9B5E;color:#fff}.cpq-steps i svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
.cpq-steps span{display:flex;flex-direction:column;font-size:13.5px;font-weight:600;line-height:1.2}.cpq-steps small{font-size:11.5px;font-weight:500;color:var(--muted);margin-top:2px}.cpq-steps .ok small{color:#3E9B5E}
.cpq-steps em{flex:0 0 18px;align-self:center;height:1.5px;background:var(--line)}.cpq-steps .cpq-tlog{font-size:13px;color:var(--muted);font-weight:500;padding:8px 12px}.cpq-steps .cpq-tlog.on{color:var(--ink);background:var(--hover)}
.cpq-nav{display:flex;align-items:center;gap:12px;padding:4px 0}.cpq-nav .cpq-hint{flex:1;text-align:right;font-size:12.5px;color:#E0A33A}.cpq-nav .btn{min-width:120px}
.cpq-fin{display:flex;align-items:center;gap:20px;flex-wrap:wrap}.cpq-fin>div:first-child{flex:1;min-width:200px}.cpq-fin small{display:block;font-size:12px;color:var(--muted)}.cpq-fin b{display:block;font-size:30px;font-weight:700;letter-spacing:-.02em;margin:2px 0}.cpq-fin span{font-size:13px;color:var(--muted)}
.cpq-fa{display:flex;gap:8px;flex-wrap:wrap}.cpq-fa .btn{height:42px;padding:0 16px}
@media(max-width:700px){.cpq-steps em{display:none}.cpq-steps{gap:4px}.cpq-steps>button{flex:none;padding:6px 8px}.cpq-steps>button span{font-size:12.5px}.cpq-steps>button:not(.on):not(.cpq-tlog) span{display:none}.cpq-steps .pjsp{display:none}.cpq-nav{flex-wrap:wrap}.cpq-nav .cpq-hint{order:-1;flex-basis:100%;text-align:left}.cpq-nav .btn.p{margin-left:auto}}
.cpq-tabs{display:flex;gap:2px;border-bottom:1px solid var(--line);margin-top:-2px}.cpq-tabs button{all:unset;cursor:pointer;padding:9px 14px;font-size:14px;color:var(--muted);border-bottom:2px solid transparent;margin-bottom:-1px;display:inline-flex;align-items:center;gap:8px}.cpq-tabs button:hover{color:var(--ink)}.cpq-tabs button.on{color:var(--ink);font-weight:600;border-bottom-color:var(--qa,#2f8a12)}.cpq-tabs small{font-size:12px;color:var(--muted);font-weight:500}.cpq-tabs b{font-weight:650}
.cq{display:flex;flex-direction:column;gap:12px}
.cq-top{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.cq-top h3{margin:0;font-size:16px;font-weight:650}.cq-top small{color:var(--muted);font-size:12.5px}.cq-top .btn.on{background:var(--hover)}
.cq-rows{display:flex;flex-direction:column;gap:6px}
.cqr{display:grid;grid-template-columns:34px 128px minmax(0,1fr) 130px;align-items:center;gap:10px;padding:8px 12px 8px 8px;border:1px solid var(--line);border-radius:12px;background:var(--surface);transition:border-color .15s,box-shadow .15s}
.cqr:hover{border-color:color-mix(in srgb,var(--muted) 60%,var(--line))}.cqr.on{border-color:var(--qa,#2f8a12);box-shadow:0 0 0 3px color-mix(in srgb,var(--qa,#2f8a12) 14%,transparent)}
.cqr-pin{all:unset;cursor:pointer;display:grid;place-items:center;width:34px;height:34px}.cqr-pin i{width:20px;height:20px;border-radius:6px;border:2px solid var(--line);display:grid;place-items:center;transition:all .15s}.cqr-pin:hover i{border-color:var(--muted)}
.cqr.on .cqr-pin i{background:var(--qa,#2f8a12);border-color:var(--qa,#2f8a12);color:#fff}.cqr-pin svg{width:13px;height:13px;fill:none;stroke:currentColor;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.cqr-id{cursor:pointer;min-width:0}.cqr-id b{display:block;font-size:14px;font-weight:700;font-variant-numeric:tabular-nums}.cqr-id small{font-size:11.5px;color:var(--muted)}.cqr.cur .cqr-id b{color:var(--qa,#2f8a12)}
.cqr-st{display:flex;align-items:center;min-width:0;overflow-x:auto;scrollbar-width:none}.cqr-st::-webkit-scrollbar{display:none}
.cqr-st>button{all:unset;cursor:pointer;display:flex;align-items:center;gap:8px;padding:5px 9px;border-radius:9px;white-space:nowrap;flex:none}.cqr-st>button:hover:not([disabled]){background:var(--hover)}.cqr-st>button[disabled]{cursor:not-allowed;opacity:.4}
.cqr-st>button.cs{background:color-mix(in srgb,var(--qa,#2f8a12) 12%,transparent)}
.cqr-st i{flex:none;width:24px;height:24px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:12px;font-weight:700;border:1.5px solid var(--line);color:var(--muted)}.cqr-st .cs i{border-color:var(--qa,#2f8a12);color:var(--qa,#2f8a12)}.cqr-st .ok i{background:#3E9B5E;border-color:#3E9B5E;color:#fff}
.cqr-st i svg{width:13px;height:13px;fill:none;stroke:currentColor;stroke-width:2.8;stroke-linecap:round;stroke-linejoin:round}
.cqr-st span{display:flex;flex-direction:column;font-size:13px;font-weight:600;line-height:1.2}.cqr-st small{font-size:11px;font-weight:500;color:var(--muted);margin-top:1px}.cqr-st .ok small{color:#3E9B5E}
.cqr-st em{flex:0 0 12px;height:1.5px;background:var(--line)}
.cqr-tot{text-align:right}.cqr-tot b{display:block;font-size:16px;font-weight:700;font-variant-numeric:tabular-nums}.cqr-tot small{font-size:11.5px;color:var(--muted)}
.cq-sent{display:inline-block;font-size:11px;font-weight:650;color:#3E9B5E;background:rgba(62,155,94,.12);border-radius:5px;padding:0 6px;line-height:18px}
.cq-ro{padding:9px 14px;border-radius:10px;background:color-mix(in srgb,#E0A33A 12%,transparent);color:var(--ink2);font-size:13px}
/* kompaktný formulár údajov pre návrh */.cq .cs{padding:0!important;overflow:hidden}.cq .cs-h{display:flex;align-items:center;gap:16px;padding:12px 16px!important;margin:0!important;border-bottom:1px solid var(--line)}.cq .cs-h>div:first-child{flex:1}.cq .cs-h small{font-size:12px}.cq .cs-r{display:grid;grid-template-columns:96px minmax(0,1fr);gap:12px;padding:12px 16px;border-bottom:1px solid var(--line2)}.cq .cs-r:last-child{border-bottom:0}.cq .cs-r>h5{margin:7px 0 0;font-size:12.5px;font-weight:650;color:var(--ink2)}.cq .cs-b{display:flex;flex-direction:column;gap:10px;min-width:0}.cq .cs-l4{display:grid;grid-template-columns:2fr 1.3fr 1fr 1fr;gap:8px}.cq .cs-l3{display:flex;flex-wrap:wrap;gap:10px 22px;align-items:flex-end}.cq .cs-l1{display:grid}.cq .cs-fl{display:flex;flex-wrap:wrap;gap:10px 18px;align-items:flex-end}.cq .cs .cq-f{gap:3px}.cq .cs .cq-f>span,.cq .cs-s>span{font-size:11.5px;font-weight:550;color:var(--muted)}.cq .cs-s>span i{color:var(--qa,#2f8a12);font-style:normal;margin-left:2px}.cq .cs-s{display:flex;flex-direction:column;gap:3px;min-width:0}.cq .cs .cq-in{gap:6px;flex-wrap:nowrap}.cq .cs .cq-in input{height:32px;font-size:13.5px;padding:0 9px;border-radius:7px}.cq .cs .cq-f.n .cq-in input{flex:0 0 72px;width:72px}.cq .cs .cq-in em{min-width:0}.cq .cs .cq-chips{flex-wrap:nowrap;margin-left:4px}.cq .cs .cq-chips button{padding:3px 7px;font-size:11.5px}.cq .cs .cq-tl{display:inline-flex!important;flex-wrap:wrap;gap:0;border:1px solid var(--line);border-radius:8px;overflow:hidden;width:max-content;max-width:100%}.cq .cs .cq-tl button{background:none;transform:none!important;flex-direction:row;min-height:30px;padding:0 11px;gap:6px;border:0;border-left:1px solid var(--line);border-radius:0;font-size:12.5px;white-space:nowrap}.cq .cs .cq-tl button:first-child{border-left:0}.cq .cs .cq-tl svg{width:16px;height:16px}.cq .cs .cq-tl button.on{box-shadow:none;color:var(--ink);font-weight:650;background:color-mix(in srgb,var(--qa,#2f8a12) 16%,transparent)}.cq .cs .cq-tl.bad{border-color:#E0A33A}.cq .cs .cq-yn{gap:0;border:1px solid var(--line);border-radius:8px;overflow:hidden;width:max-content}.cq .cs .cq-yn button{background:none;flex:none;height:30px;line-height:30px;padding:0 14px;border:0;border-radius:0;font-size:12.5px}.cq .cs .cq-yn button+button{border-left:1px solid var(--line)}.cq .cs .cq-yn.bad{border-color:#E0A33A}.cq .cs .cq-calc{padding:6px 10px;font-size:12px}.cq .cs .cq-bar{flex:0 0 160px}@media(max-width:760px){.cq .cs-r{grid-template-columns:1fr;gap:6px;padding:10px 12px}.cq .cs-r>h5{margin:0} .cs-l4{grid-template-columns:1fr 1fr}.cq .cs-l3{grid-template-columns:1fr}.cq .cs .cq-chips{flex-wrap:wrap}.cq .cs .cq-in{flex-wrap:wrap} .cs .cq-tl{display:flex!important;width:auto}.cq .cs .cq-tl button{background:none;transform:none!important;flex:1 1 auto;justify-content:center}.cq .cs .cq-bar{flex-basis:80px}}.cq .cs .cq-yn button.on.ano{box-shadow:none;background:color-mix(in srgb,var(--qa,#2f8a12) 16%,transparent)}.cq .cs .cq-in input{height:32px;font-size:13.5px;border-radius:7px}.cq .cq-qt{margin-top:34px;gap:14px!important}.cq .cq-qth{display:flex;align-items:center;gap:12px;font-size:11.5px;font-weight:600;color:var(--muted)}.cq .cq-qth::after{content:"";flex:1;height:1px;background:var(--line2)}.cq .cq-qt .cq-kpi{border:0;background:none;border-radius:0}.cq .cq-qt .cq-kpi>div{padding:2px 14px;border-left:1px solid var(--line2)!important;border-top:0!important}.cq .cq-qt .cq-kpi>div:first-child{padding-left:0;border-left:0!important}.cq .cq-qt .cq-kpi b,.cq-qt .cq-kpi .big b{font-size:15px;font-weight:650}.cq .cq-qt .cq-kpi span,.cq-qt .cq-kpi small{font-size:11px}.cq .cq-qt .cq-box{background:none;border:0;border-top:1px solid var(--line2);border-radius:0;padding:12px 0 0!important}.cq .cq-qt .cq-box h4{font-size:13px!important;font-weight:600;color:var(--ink2)}.cq .cq-qt .cq-box header small{font-size:11px}.cq .cq-qt .cq-dg{gap:28px}.cq .cq-qt .cq-ch{max-height:180px;opacity:.85}.cq .cq-qt .cq-tl2{font-size:12.5px}.cq .cq-qt .cq-hint2{font-size:11.5px;opacity:.8}@media(max-width:760px){.cq .cq-qt .cq-kpi>div{padding:8px 10px!important}.cq .cq-qt .cq-kpi>div:nth-child(odd){padding-left:0!important;border-left:0!important}}.cq .cq-qt .cq-kpi,.cq .cq-qt .cq-box{box-shadow:none!important;background:none!important}.cq .cq-qt .cq-kpi>div{background:none!important}.cq .cq-qt .cq-chw{max-width:560px}.cq-box{border:1px solid var(--line);border-radius:12px;background:var(--surface);padding:14px 16px}.cq-box>header{display:flex;align-items:center;gap:11px;margin-bottom:12px}.cq-box h4{margin:0;font-size:14.5px;font-weight:650}.cq-box header small{display:block;color:var(--muted);font-size:12.5px;margin-top:1px}
.cq-bi{flex:none;width:34px;height:34px;border-radius:9px;display:grid;place-items:center;background:color-mix(in srgb,var(--qa,#2f8a12) 11%,transparent);color:var(--qa,#2f8a12)}.cq-bi svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.cq-d{display:grid;grid-template-columns:minmax(0,1fr) 320px;gap:14px;align-items:start}.cq-dm{display:flex;flex-direction:column;gap:12px;min-width:0}.cq-ds{position:sticky;top:14px}
.cq-prog{display:flex;align-items:center;gap:18px;padding:12px 16px;border:1px solid var(--line);border-radius:12px;background:var(--surface)}.cq-prog>div:first-child{flex:1}.cq-prog b{display:block;font-size:14px}.cq-prog small{font-size:12.5px;color:var(--muted)}
.cq-bar{flex:0 0 200px;height:8px;border-radius:4px;background:var(--line2);overflow:hidden}.cq-bar i{display:block;height:100%;background:linear-gradient(90deg,#E0A33A,#3E9B5E);border-radius:4px;transition:width .3s}
.cq-g2,.cq-g3,.cq-g4{display:grid;gap:12px 16px}.cq-g2{grid-template-columns:repeat(2,minmax(0,1fr))}.cq-g3{grid-template-columns:repeat(3,minmax(0,1fr))}.cq-g4{grid-template-columns:repeat(4,minmax(0,1fr))}.cq-g2+.cq-sub,.cq-sub+.cq-g3,.cq-g3+.cq-sub,.cq-sub+.cq-sub,.cq-sub+.cq-g4,.cq-g4+.cq-g2,.cq-g3+.cq-calc,.cq-g3+.cq-g3{margin-top:14px}
.cq-f{display:flex;flex-direction:column;gap:5px;margin:0;min-width:0}.cq-f>span,.cq-sub>span{font-size:12px;font-weight:550;color:var(--muted)}.cq-f>span i,.cq-sub>span i{color:var(--qa,#2f8a12);font-style:normal;margin-left:2px}
.cq-in{display:flex;align-items:center;gap:6px}.cq-in input{flex:1;min-width:0;height:38px;padding:0 11px;font-size:14.5px;border-radius:8px}.cq-in em{font-style:normal;font-size:12.5px;color:var(--muted);min-width:24px}
.cq-f.bad .cq-in input{border-color:#E0A33A;background:rgba(224,163,58,.08)}.cq-f.bad>span{color:#E0A33A}
.cq-chips{display:flex;flex-wrap:wrap;gap:4px}.cq-chips button{all:unset;cursor:pointer;font-size:11.5px;padding:2px 8px;border-radius:12px;border:1px solid var(--line);color:var(--muted)}.cq-chips button:hover{color:var(--ink);border-color:var(--muted)}.cq-chips button.on{color:#fff;background:var(--qa,#2f8a12);border-color:var(--qa,#2f8a12)}
.cq-sub{display:flex;flex-direction:column;gap:6px;min-width:0}
.cq-tl{display:grid;grid-template-columns:repeat(var(--c),minmax(0,1fr));gap:6px}.cq-tl button{all:unset;box-sizing:border-box;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;min-height:44px;padding:8px 6px;border:1.5px solid var(--line);border-radius:10px;font-size:12.5px;text-align:center;color:var(--ink2);line-height:1.2;transition:all .12s}
.cq-tl button:hover:not([disabled]){border-color:var(--muted);color:var(--ink)}.cq-tl button.on{border-color:var(--qa,#2f8a12);background:color-mix(in srgb,var(--qa,#2f8a12) 10%,transparent);color:var(--ink);font-weight:650}.cq-tl button[disabled]{cursor:default}
.cq-tl svg{width:30px;height:30px;fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round;opacity:.8}.cq-tl button.on svg{color:var(--qa,#2f8a12);opacity:1}
.cq-tl.bad button{border-color:color-mix(in srgb,#E0A33A 55%,var(--line))}
.cq-yn{display:flex;gap:6px}.cq-yn button{all:unset;cursor:pointer;flex:1;text-align:center;height:38px;line-height:38px;border:1.5px solid var(--line);border-radius:9px;font-size:13.5px;color:var(--ink2)}.cq-yn button:hover:not([disabled]){border-color:var(--muted)}.cq-yn button.on.ano{border-color:#3E9B5E;background:rgba(62,155,94,.12);color:var(--ink);font-weight:650}.cq-yn button.on.nie{border-color:var(--muted);background:var(--line2);color:var(--ink);font-weight:650}.cq-yn.bad button{border-color:color-mix(in srgb,#E0A33A 55%,var(--line))}
.cq-calc{display:flex;flex-wrap:wrap;gap:6px 18px;padding:9px 12px;border-radius:9px;background:var(--line2);font-size:12.5px;color:var(--muted)}.cq-calc b{color:var(--ink);font-weight:650}
.pbq{display:flex;flex-direction:column;gap:12px}.pbq-k{display:flex;flex-wrap:wrap;gap:8px}.pbq-k>div{padding:8px 12px;border:1px solid var(--line);border-radius:10px;background:var(--surface);min-width:92px}.pbq-k b{display:block;font-size:15px;font-weight:650}.pbq-k small{font-size:11.5px;color:var(--muted)}
.pbq-f{display:flex;flex-wrap:wrap;gap:6px}.pbq-f span{font-size:12.5px;padding:3px 10px;border-radius:12px;background:rgba(224,163,58,.13);color:#E0A33A;font-weight:600}
.pbq-g{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1.2fr) minmax(0,.9fr);gap:18px}.pbq-g h5{margin:0 0 6px;font-size:12px;font-weight:650;color:var(--muted)}.pbq-n p{margin:0;font-size:13.5px;line-height:1.5}
.pbq-in{display:flex;align-items:center;gap:8px;font-size:12.5px;margin:0 0 6px}.pbq-in span{width:44px;color:var(--muted)}.pbq-in input{width:80px;height:30px;padding:0 8px;border-radius:7px;font-size:13px}.pbq-in em{font-style:normal;color:var(--muted);font-size:12px}
@media(max-width:800px){.pbq-g{grid-template-columns:1fr}}
.pbb-warn{margin:0;padding:8px 12px;border-radius:8px;background:rgba(224,163,58,.12);color:#E0A33A;font-size:13px}.pbb-c>.pbb-pj{display:block;justify-content:normal}.pbb-pj{margin-top:10px;padding-top:8px;border-top:1px dashed var(--line)}.pbb-pj h6{margin:0 0 6px;font-size:11.5px;color:var(--muted);font-weight:600}.pbb-in{display:flex;align-items:center;gap:8px;font-size:12.5px;margin:4px 0}.pbb-in span{flex:1;color:var(--muted)}.pbb-in input{width:130px;height:30px;padding:0 8px;border-radius:7px;font-size:13px}.pbb-in em{font-style:normal;color:var(--muted);font-size:12px}.pbb-nt p{margin:0;font-size:13px;line-height:1.5}.pbb-fs .pjfl{grid-template-columns:1fr!important}
.cq-proj{border-style:dashed}.cq-pv2{display:grid;grid-template-columns:1fr 1fr;gap:12px}.cq-pv2 span{display:block;font-size:12px;color:var(--muted)}.cq-pv2 b{font-size:14px;font-weight:600}
.cq-drop{display:flex;flex-direction:column;align-items:center;gap:3px;padding:20px 12px;border:2px dashed var(--line);border-radius:12px;cursor:pointer;text-align:center;transition:all .15s;margin-bottom:10px}.cq-drop:hover,.cq-drop.drag{border-color:#4F86C6;background:rgba(79,134,198,.08)}
.cq-drop svg{width:28px;height:28px;fill:none;stroke:#4F86C6;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}.cq-drop b{font-size:13.5px}.cq-drop small{font-size:12px;color:var(--muted)}
.cq-pod .pjfl{grid-template-columns:1fr!important}
.cq-n{display:flex;flex-direction:column;gap:12px}.cq-nt{display:flex;align-items:center;gap:10px}.cq-nt small{font-size:12.5px;color:var(--muted)}
.cq-grp{border:1px solid var(--line);border-radius:14px;background:var(--surface);overflow:hidden}.cq-grp>header{display:flex;align-items:center;gap:12px;padding:12px 16px;background:color-mix(in srgb,var(--line2) 60%,var(--surface));border-bottom:1px solid var(--line2)}
.cq-grp h4{margin:0;font-size:15px;font-weight:650}.cq-grp header small{display:block;font-size:12px;color:var(--muted);margin-top:1px}
.cq-gi{flex:none;width:38px;height:38px;border-radius:10px;display:grid;place-items:center;background:var(--surface);border:1px solid var(--line);color:var(--ink2)}.cq-gi svg{width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.cq-gs{text-align:right}.cq-gs b{display:block;font-size:19px;font-weight:700;font-variant-numeric:tabular-nums}.cq-gs small{font-size:11.5px;color:#6FA3D8}
.cq-grp.empty>header{border-bottom:0}.cq-grp.empty .cq-gs b{color:var(--muted);font-weight:500;font-size:15px}
.cq-it{display:grid;grid-template-columns:34px minmax(0,1fr) 130px;gap:12px;align-items:start;padding:12px 16px;border-top:1px solid var(--line2)}.cq-grp>header+.cq-it{border-top:0}
.cq-ii{width:34px;height:34px;border-radius:9px;display:grid;place-items:center;background:rgba(62,155,94,.12);color:#3E9B5E}.cq-ii svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}.st-opt .cq-ii{background:rgba(111,163,216,.14);color:#6FA3D8}.st-nie .cq-ii{background:var(--line2);color:var(--muted)}
.cq-ih{display:flex;align-items:center;gap:8px 12px;flex-wrap:wrap;min-height:32px}.cq-ih b{font-size:14px;font-weight:600;flex:1;min-width:180px}
.cq-seg{display:inline-flex;align-items:center;gap:3px;background:var(--line2);border-radius:9px;padding:3px}.cq-seg button{all:unset;cursor:pointer;height:26px;line-height:26px;padding:0 10px;border-radius:6px;font-size:12.5px;color:var(--muted);white-space:nowrap}.cq-seg button:hover:not([disabled]){color:var(--ink)}
.cq-seg button.on{background:var(--surface);color:var(--ink);font-weight:650;box-shadow:0 1px 2px rgba(0,0,0,.25)}.cq-seg button.s-in{color:#3E9B5E}.cq-seg button.s-opt{color:#4F86C6}
.cq-seg .cq-x{width:26px;padding:0;display:grid;place-items:center}.cq-x svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round}.cq-seg .cq-x:hover{color:#E2665A!important}
.cq-ia{text-align:right;font-size:17px;font-weight:700;font-variant-numeric:tabular-nums;padding-top:4px;white-space:nowrap}.cq-ia small{display:block;font-size:11px;font-weight:500;color:var(--muted)}.st-opt .cq-ia{color:#6FA3D8}
.cq-addc{display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding:10px 16px;border-top:1px dashed var(--line2)}.cq-addc>span{font-size:12px;color:var(--muted);margin-right:2px}
.cq-addc button{all:unset;cursor:pointer;display:inline-flex;align-items:center;gap:6px;height:28px;padding:0 10px;border:1px dashed var(--line);border-radius:14px;font-size:12.5px;color:var(--ink2)}.cq-addc button:hover{border-style:solid;border-color:#3E9B5E;color:var(--ink)}.cq-addc svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.cq-sum{border:1px solid color-mix(in srgb,var(--qa,#2f8a12) 35%,var(--line));border-radius:14px;background:var(--surface);padding:16px 18px}.cq-sum>header{margin-bottom:12px}.cq-sum h4{margin:0;font-size:16px;font-weight:700}.cq-sum header small{font-size:12.5px;color:var(--muted)}
.cq-sg{display:grid;grid-template-columns:minmax(0,1fr) 320px;gap:22px;align-items:start}
.cq-sl{display:grid;grid-template-columns:200px minmax(0,1fr) 100px;align-items:center;gap:12px;padding:7px 0;border-bottom:1px solid var(--line2);font-size:13px}.cq-sl>span{color:var(--ink2)}.cq-sl>i{height:8px;background:var(--line2);border-radius:4px;overflow:hidden}.cq-sl>i b{display:block;height:100%;background:#4F86C6;border-radius:4px}.cq-sl>em{font-style:normal;text-align:right;font-weight:650;font-variant-numeric:tabular-nums}
.cq-sdisc>div{display:flex;align-items:center;gap:4px}.cq-sdisc input{width:70px;height:30px;font-size:13px;padding:0 8px;border-radius:7px;text-align:right}.cq-sdisc div em{font-style:normal;font-size:12px;color:var(--muted)}
.cq-st2{border:1px solid var(--line2);border-radius:12px;overflow:hidden}.cq-st2>div{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:9px 14px;border-top:1px solid var(--line2);font-size:13px}.cq-st2>div:first-child{border-top:0;flex-direction:column;align-items:flex-start;gap:2px}
.cq-st2>div:first-child span{font-size:12px;color:var(--muted)}.cq-st2>div:first-child b{font-size:28px;font-weight:700;letter-spacing:-.02em;font-variant-numeric:tabular-nums}.cq-st2 span{color:var(--muted);display:inline-flex;align-items:center;gap:6px}.cq-st2 b{font-weight:650;font-variant-numeric:tabular-nums}
.cq-st2 select{height:26px;font-size:12px;padding:0 4px;border-radius:6px;width:auto}.cq-gr{background:color-mix(in srgb,var(--qa,#2f8a12) 10%,transparent)}.cq-gr b{font-size:16px}.cq-gr span{color:var(--ink)!important;font-weight:650}.cq-op b{color:#6FA3D8}
.cq-p{display:grid;grid-template-columns:1fr 1fr;gap:12px}.cq-p .cq-w{grid-column:1/-1}.cq-p textarea,.cq-lb textarea{width:100%;box-sizing:border-box;font:inherit;font-size:13.5px;padding:10px 12px;border-radius:9px;resize:vertical}
.cq-lb{display:flex;flex-direction:column;gap:5px;margin:0 0 12px}.cq-lb>span{font-size:12px;font-weight:550;color:var(--muted)}.cq-in2{flex-direction:row;align-items:center;gap:8px}.cq-in2 input{width:80px;height:34px;padding:0 9px;border-radius:7px}.cq-in2 em{font-style:normal;font-size:12.5px;color:var(--muted)}
.cq-r{display:flex;flex-direction:column;gap:12px}.cq-r2{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.cq-hero{display:flex;align-items:center;gap:16px 24px;flex-wrap:wrap;padding:18px 20px;border:1px solid var(--line);border-radius:14px;background:linear-gradient(120deg,color-mix(in srgb,var(--qa,#2f8a12) 10%,var(--surface)),var(--surface) 60%)}.cq-hero>div:first-child{flex:1;min-width:240px}
.cq-hero small{display:block;font-size:12.5px;color:var(--muted)}.cq-hero b{display:block;font-size:32px;font-weight:700;letter-spacing:-.02em;margin:3px 0}.cq-hero span{font-size:13px;color:var(--muted)}.cq-ha{display:flex;gap:8px;flex-wrap:wrap}.cq-ha .btn{height:42px;padding:0 16px}.cq-ph2{flex-basis:100%}
.cq-sentb{display:flex;align-items:center;gap:12px;padding:10px 12px;border-radius:10px;background:rgba(62,155,94,.1)}.cq-sentb>svg{width:24px;height:24px;flex:none;fill:none;stroke:#3E9B5E;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}.cq-sentb>div{flex:1}.cq-sentb b{display:block;font-size:14px}.cq-sentb small{font-size:12px;color:var(--muted)}
.cq-sendf{display:flex;gap:8px;flex-wrap:wrap}.cq-sendf select,.cq-sendf input{height:38px;width:auto;flex:1;min-width:130px;border-radius:8px;padding:0 10px}
.cq-docs>div{display:grid;grid-template-columns:auto auto 1fr auto;gap:10px;align-items:center;padding:7px 0;border-top:1px solid var(--line2);font-size:13px}.cq-docs>div:first-child{border-top:0}.cq-docs small{color:var(--muted);font-size:12px}.cq-docs em{font-style:normal;font-weight:650;font-variant-numeric:tabular-nums}
.cq-dk{font-size:11px;font-weight:650;padding:0 7px;border-radius:5px;line-height:19px;background:rgba(79,134,198,.14);color:#4F86C6}.cq-dk.obj{background:rgba(62,155,94,.14);color:#3E9B5E}
.cq-dash{display:flex;flex-direction:column;gap:12px}
.cq-kpi{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));border:1px solid var(--line);border-radius:14px;background:var(--surface);overflow:hidden}.cq-kpi>div{padding:12px 16px;border-left:1px solid var(--line2);min-width:0}.cq-kpi>div:first-child{border-left:0}
.cq-kpi span{display:block;font-size:11.5px;color:var(--muted)}.cq-kpi b{display:block;font-size:19px;font-weight:700;font-variant-numeric:tabular-nums;margin:2px 0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.cq-kpi small{font-size:11.5px;color:var(--muted)}.cq-kpi .big b{font-size:22px}
.cq-kpi .pos b,.pos{color:#3E9B5E}.cq-kpi .neg b,.neg{color:#E2665A}.cq-kpi small .pos,.cq-kpi small .neg{font-weight:650}
.cq-dg{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:12px;align-items:start}.cq-chw{overflow-x:auto}.cq-ch{width:100%;min-width:420px;height:auto;max-height:300px;display:block;color:var(--ink)}
.cq-tl2{display:flex;flex-direction:column}.cq-tlr{display:grid;grid-template-columns:18px minmax(0,1fr);gap:10px;position:relative;padding-bottom:12px}.cq-tlr>i{width:12px;height:12px;border-radius:50%;background:var(--line);margin-top:4px;position:relative;z-index:1;border:2px solid var(--surface);box-shadow:0 0 0 1.5px var(--line)}.cq-tlr.cur>i{background:var(--qa,#2f8a12);box-shadow:0 0 0 1.5px var(--qa,#2f8a12)}
.cq-tlr::before{content:'';position:absolute;left:7px;top:14px;bottom:0;width:1.5px;background:var(--line2)}.cq-tlr:last-child::before{display:none}
.cq-tlh{display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:13px}.cq-tlh small{color:var(--muted)}.cq-tlh em{font-style:normal;font-weight:650;font-size:12.5px}
.cq-tlr ul{list-style:none;margin:6px 0 0;padding:0}.cq-tlr li{display:flex;gap:8px;align-items:baseline;font-size:12.5px;padding:3px 0;border-top:1px dashed var(--line2)}.cq-tlr li span{font-weight:550}.cq-tlr li i{flex:1;font-style:normal;color:var(--muted)}.cq-tlr li b{font-variant-numeric:tabular-nums}.cq-tlr p{margin:4px 0 0;font-size:12.5px}
.cq-hint2{margin:0;text-align:center;font-size:12.5px;color:var(--muted)}
@media(max-width:1100px){.cq-d{grid-template-columns:1fr}.cq-ds{position:static;order:-1}.cq-sg,.cq-dg{grid-template-columns:1fr}.cq-kpi{grid-template-columns:repeat(3,minmax(0,1fr))}.cq-kpi>div:nth-child(4){border-left:0}.cq-kpi>div:nth-child(n+4){border-top:1px solid var(--line2)}.cqr{grid-template-columns:34px 110px minmax(0,1fr) 110px}}
@media(max-width:700px){.cqr{grid-template-columns:30px minmax(0,1fr) auto;gap:6px 8px}.cqr-st{grid-column:1/-1;order:3}.cqr-st span{display:none}.cqr-st .cs span{display:flex}
  .cq-g3,.cq-g4{grid-template-columns:1fr 1fr}.cq-tl{grid-template-columns:repeat(3,minmax(0,1fr))!important}.cq-p,.cq-r2{grid-template-columns:1fr}.cq-it{grid-template-columns:30px minmax(0,1fr);gap:8px 10px}.cq-ia{grid-column:2;text-align:left}.cq-ih b{flex-basis:100%;min-width:0}
  .cq-sl{grid-template-columns:1fr auto}.cq-sl>i{display:none}.cq-kpi{grid-template-columns:1fr 1fr}.cq-kpi>div:nth-child(n){border-left:1px solid var(--line2);border-top:1px solid var(--line2)}.cq-kpi>div:nth-child(odd){border-left:0}.cq-kpi>div:nth-child(-n+2){border-top:0}.cq-bar{flex-basis:90px}.cq-prog{gap:10px}}
@media(max-width:1100px){.cpq-dg{grid-template-columns:1fr 1fr}.cpq-hd{grid-template-columns:1fr 1fr}.cpq-w2{grid-column:span 2}.cpq-sum,.cpq-cost{grid-template-columns:1fr}}
@media(max-width:700px){.cpq-tw{border:0;overflow:visible}.cpq-t,.cpq-t tbody{display:block;min-width:0!important}.cpq-t thead{display:none}.cpq-t tr.cpq-gh{display:block}.cpq-t tr.cpq-gh th{display:block;padding:12px 0 4px}
  .cpq-t tr.cpq-r{display:grid;grid-template-columns:1fr auto;gap:6px 10px;padding:10px 0;border-top:1px solid var(--line2)}.cpq-t tr.cpq-r td{border:0;padding:0!important}.cpq-t tr.cpq-r td:first-child,.cpq-t .cpq-lb{grid-column:1/-1}.cpq-lb b{padding-top:0}.cpq-lb{min-width:0}.cpq-amt{align-self:center;font-size:14px}
  .cpq-seg{display:flex}.cpq-seg button{flex:1;text-align:center;height:32px;line-height:32px;font-size:13px}.cpq-hd{grid-template-columns:1fr 1fr}.cpq-sum dl{order:-1}}
@media(max-width:700px){.cpq-dg,.cpq-bill,.cpq-cg{grid-template-columns:1fr}.cpq-s{padding:12px}.cpq-pvs{transform:scale(.45);margin-bottom:-600px}.cpq-disc{grid-template-columns:1fr 1fr}}
/* ===== TECTUM štýl pre cenové ponuky: čierna / grafit / zelená ===== */
.cq{--qa:#2F6B48;--qa2:#3A7A55;--qag:transparent;--qs:#ffffff;--qs2:#f6f8f5;--qb:rgba(18,28,16,.09);--qb2:rgba(18,28,16,.06);--qt:#141a13;--qm:#6d776b;--qh:rgba(47,107,72,.06);--qsh:0 1px 2px rgba(10,20,8,.05),0 8px 24px -16px rgba(10,20,8,.18)}
html.dark .cq{--qa:#5E9A72;--qa2:#6FAA82;--qag:transparent;--qs:#121614;--qs2:#0c0f0d;--qb:rgba(255,255,255,.07);--qb2:rgba(255,255,255,.045);--qt:#e9eee8;--qm:#848e85;--qh:rgba(94,154,114,.08);--qsh:inset 0 1px 0 rgba(255,255,255,.035),0 18px 40px -24px rgba(0,0,0,.9)}
.cqa{border:1px solid var(--qb);border-radius:12px;background:var(--qs);overflow:hidden;margin-bottom:14px}
.cqa-g+.cqa-g{border-top:1px solid var(--qb)}
.cqa-gh{all:unset;box-sizing:border-box;cursor:pointer;width:100%;display:grid;grid-template-columns:16px minmax(0,1fr) auto;gap:12px;align-items:center;padding:11px 18px}
.cqa-gh:hover{background:var(--qb2)}.cqa-chev{width:16px;height:16px;fill:none;stroke:var(--qm);stroke-width:2;stroke-linecap:round;stroke-linejoin:round;transition:transform .15s}.cqa-g.op .cqa-chev{transform:rotate(90deg)}
.cqa-gi{width:28px;height:28px;border-radius:7px;background:var(--qb2);display:flex;align-items:center;justify-content:center}.cqa-gi svg{width:16px;height:16px;fill:none;stroke:var(--qt);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;opacity:.8}
.cqa-gt{min-width:0}.cqa-gt b{display:block;font-size:14px;font-weight:650;color:var(--qt)}.cqa-gt small{display:block;font-size:12px;color:var(--qm);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:1px}
.cqa-gn{font-size:12px;color:var(--qm);white-space:nowrap}
.cqa-gs{text-align:right;white-space:nowrap}.cqa-gs b{display:block;font-size:15px;font-weight:700;color:var(--qt);font-variant-numeric:tabular-nums}.cqa-gs small{display:block;font-size:11.5px;color:var(--qm);margin-top:1px}
.cqa-g.empty .cqa-gs b{color:var(--qm);font-weight:500}
.cqa-gb{border-top:1px solid var(--qb2);background:var(--qs2);padding:4px 0 10px}
.cqa-it{display:grid;grid-template-columns:minmax(0,1fr) auto 110px 60px;gap:12px;align-items:start;padding:10px 18px 10px 62px;position:relative}
.cqa-it+.cqa-it:before{content:'';position:absolute;left:62px;right:18px;top:0;border-top:1px solid var(--qb2)}
.cqa-in{min-width:0}.cqa-in>b{display:block;font-size:13.5px;font-weight:600;color:var(--qt)}.cqa-f{font-size:12.5px;color:var(--qm);margin-top:3px}.cqa-f i{font-style:normal}
.cqa-it.st-opt .cqa-in>b{color:var(--qm)}
.cqa-tg{display:flex;border:1px solid var(--qb);border-radius:7px;overflow:hidden;margin-top:1px}.cqa-tg button{all:unset;cursor:pointer;font-size:11.5px;padding:3px 9px;color:var(--qm);white-space:nowrap}.cqa-tg button+button{border-left:1px solid var(--qb)}.cqa-tg button:hover{color:var(--qt)}
.cqa-tg button.on{background:var(--qb2);color:var(--qt);font-weight:600}.cqa-tg button.on.s-in{color:var(--qa)}
.cqa-stt{font-size:11.5px;color:var(--qm);margin-top:3px}.cqa-stt.s-in{color:var(--qa)}
.cqa-am{text-align:right;font-size:14px;font-weight:650;color:var(--qt);font-variant-numeric:tabular-nums;white-space:nowrap;margin-top:1px}.cqa-am small{display:block;font-size:10.5px;font-weight:500;color:var(--qm)}.cqa-it.st-opt .cqa-am{color:var(--qm)}
.cqa-act{display:flex;gap:2px;justify-content:flex-end}.cqa-ib{all:unset;cursor:pointer;width:26px;height:26px;border-radius:6px;display:flex;align-items:center;justify-content:center;color:var(--qm)}.cqa-ib:hover,.cqa-ib.on{background:var(--qb);color:var(--qt)}.cqa-ib svg{width:15px;height:15px;fill:currentColor;stroke:currentColor;stroke-width:1.8;stroke-linecap:round}.cqa-ib svg path{fill:none}
.cqa-gno{color:var(--qm);font-weight:600;margin-right:7px;font-variant-numeric:tabular-nums}
.cqa-ino{position:absolute;left:20px;top:11px;width:30px;text-align:right;font-size:12px;font-weight:600;color:var(--qm);font-variant-numeric:tabular-nums}
.cqa-none{margin:8px 18px 4px 62px;font-size:12.5px;color:var(--qm)}
.cqa-add{position:relative;padding:6px 18px 0 62px}.cqa-addb{all:unset;cursor:pointer;font-size:12.5px;font-weight:600;color:var(--qa);padding:5px 8px;margin-left:-8px;border-radius:6px}.cqa-addb:hover{background:var(--qh)}
.cqa-menu{position:absolute;left:54px;top:100%;z-index:40;min-width:260px;max-width:min(420px,86vw);max-height:300px;overflow:auto;background:var(--qs);border:1px solid var(--qb);border-radius:10px;box-shadow:0 16px 40px -16px rgba(0,0,0,.5);padding:4px}
.cqa-menu button{all:unset;box-sizing:border-box;cursor:pointer;width:100%;display:block;padding:7px 10px;border-radius:7px;font-size:12.5px;color:var(--qt)}.cqa-menu button:hover{background:var(--qb2)}
.cqa-t{border-top:1px solid var(--qb);background:var(--qb2);padding:6px 0}
.cqa-tr{display:flex;align-items:center;gap:12px;padding:7px 18px;font-size:13.5px}.cqa-tr>span:first-child{flex:1;color:var(--qm);display:flex;align-items:center;gap:8px}.cqa-tr b{font-variant-numeric:tabular-nums;font-weight:650;color:var(--qt);white-space:nowrap;min-width:110px;text-align:right}
.cqa-tr select{height:26px;font-size:12px;padding:0 4px;border-radius:6px;width:auto!important;max-width:150px}
.cqa-di{display:flex;align-items:center;gap:4px}.cqa-di input{width:74px!important;height:28px;text-align:right;font-size:13px}.cqa-di em{font-style:normal;font-size:12px;color:var(--qm);margin-right:6px}
.cqa-tw{padding:0 18px}.cqa-tw small:empty{display:none}.cqa-tw small{display:block;font-size:12px;margin:0 0 4px}
.cqa-tg2{padding-top:10px;padding-bottom:2px}.cqa-tg2>span:first-child{color:var(--qt)!important;font-weight:650;font-size:14.5px}.cqa-tg2 b{font-size:18px;font-weight:750}.cqa-tv{padding-top:0;padding-bottom:10px}.cqa-tv b{font-weight:500;color:var(--qm)}
.cqa-top b{color:var(--qm);font-weight:500}
@media(max-width:760px){.cqa-tr{padding:7px 12px;flex-wrap:wrap}.cqa-tdisc .cqa-di{order:3;width:100%}.cqa-tr b{min-width:0}.cqa-tw{padding:0 12px}}
.cqa-tot{display:flex;justify-content:space-between;align-items:center;padding:13px 18px;border-top:1px solid var(--qb);background:var(--qb2)}.cqa-tot span{font-size:13px;color:var(--qm)}.cqa-tot b{font-size:17px;font-weight:750;color:var(--qt);font-variant-numeric:tabular-nums}
.cqa .cpq-adv{margin-top:8px}
.cq .cq-sum{border-color:var(--qb)!important;box-shadow:none!important}.cq .cq-sl i b{background:var(--qm)!important;opacity:.55}.cq .cq-gr{background:var(--qb2)!important}.cq .cq-gr b{color:var(--qt)!important}
@media(max-width:760px){.cqa-gh{grid-template-columns:14px minmax(0,1fr) auto;gap:10px;padding:12px 12px}.cqa-gi,.cqa-gn{display:none}.cqa-gs b{font-size:15px}
 .cqa-ino{left:4px;top:11px;width:26px}.cqa-it{grid-template-columns:minmax(0,1fr) auto;padding:10px 12px 10px 36px;gap:6px 10px}.cqa-it+.cqa-it:before{left:36px;right:12px}.cqa-tg{grid-column:1;justify-self:start}.cqa-am{grid-row:1;grid-column:2}.cqa-act{grid-row:2;grid-column:2}
 .cqa-add{padding-left:36px}.cqa-menu{left:28px}.cqa-none{margin-left:36px}}
.cq{color:var(--qt)}
.cq .cq-box,.cq .cq-grp,.cq .cq-sum,.cq .cqr,.cq .cq-prog,.cq .cq-kpi,.cq .cq-hero,.cq .cpq-d{background:var(--qs);border:1px solid var(--qb);border-radius:18px;box-shadow:var(--qsh)}
html.dark .cq .cq-box,html.dark .cq .cq-grp,html.dark .cq .cq-sum,html.dark .cq .cqr,html.dark .cq .cq-prog,html.dark .cq .cq-kpi,html.dark .cq .cpq-d{background:linear-gradient(180deg,#151a17,#111412)}
.cq .cq-top h3{font-size:18px;letter-spacing:-.01em}.cq .cq-top small,.cq small,.cq .dim{color:var(--qm)}
.cq .btn{border-radius:10px;border-color:var(--qb);background:var(--qs)}.cq .btn:hover{border-color:color-mix(in srgb,var(--qa) 50%,var(--qb))}
html .cq .btn.p{background:#2F6B48;border-color:#2F6B48;color:#fff;box-shadow:none}html.dark .cq .btn.p{background:#3D7556;border-color:#3D7556;color:#fff;box-shadow:none}html.dark .cq .btn.p{color:#08130a}html .cq .btn.p:hover,html.dark .cq .btn.p:hover{background:var(--qa2);border-color:var(--qa2)}
.cq input,.cq select,.cq textarea{background:var(--qs2);border:1px solid var(--qb);border-radius:10px;color:var(--qt);transition:border-color .15s,box-shadow .15s}
.cq input:focus,.cq select:focus,.cq textarea:focus{outline:none;border-color:var(--qa);box-shadow:0 0 0 3px color-mix(in srgb,var(--qa) 20%,transparent)}
/* riadky verzií */
.cq .cqr{padding:10px 14px 10px 10px}.cq .cqr:hover{border-color:color-mix(in srgb,var(--qa) 35%,var(--qb))}
.cq .cqr.on{border-color:color-mix(in srgb,var(--qa) 60%,var(--qb));box-shadow:inset 3px 0 0 var(--qa),var(--qsh)}
.cq .cqr-pin i{border-radius:7px;border-color:var(--qb)}.cq .cqr.on .cqr-pin i{background:var(--qa);border-color:var(--qa);box-shadow:0 0 14px var(--qag)}html.dark .cq .cqr.on .cqr-pin i{color:#08130a}
.cq .cqr.cur .cqr-id b{color:var(--qa)}
.cq .cqr-st i{border-color:var(--qb);background:var(--qs2)}.cq .cqr-st .ok i{background:var(--qa);border-color:var(--qa);box-shadow:0 0 12px -2px var(--qag)}html.dark .cq .cqr-st .ok i{color:#08130a}
.cq .cqr-st .ok small{color:var(--qa)}.cq .cqr-st>button.cs{background:var(--qh);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--qa) 40%,transparent)}.cq .cqr-st .cs i{border-color:var(--qa);color:var(--qa)}
.cq .cqr-st em{background:var(--qb)}.cq .cqr-st .ok.cs i{color:#fff;border-color:var(--qa)}html.dark .cq .cqr-st .ok.cs i{color:#08130a}.cq .cq-sent{color:var(--qa);background:var(--qh)}
/* boxy, hlavičky, ikony */
.cq .cq-box{padding:18px 20px}.cq .cq-box h4,.cq .cq-grp h4{font-size:15px;letter-spacing:-.005em}
.cq .cq-bi,.cq .cq-gi{background:var(--qh);color:var(--qa);border:1px solid color-mix(in srgb,var(--qa) 22%,transparent);border-radius:11px}
html.dark .cq .cq-bi,html.dark .cq .cq-gi{box-shadow:0 0 18px -8px var(--qag)}
.cq .cq-prog{padding:14px 20px}.cq .cq-bar{height:6px;background:var(--qb2)}.cq .cq-bar i{background:linear-gradient(90deg,var(--qa),var(--qa2));box-shadow:0 0 12px var(--qag)}
/* dlaždice a voľby */
.cq .cq-tl button{border:1px solid var(--qb);background:var(--qs2);border-radius:14px;min-height:76px;padding:12px 6px;color:var(--qm)}
.cq .cq-tl button:hover:not([disabled]){border-color:color-mix(in srgb,var(--qa) 45%,var(--qb));color:var(--qt);transform:translateY(-1px)}
.cq .cq-tl button.on{border-color:var(--qa);background:var(--qh);color:var(--qt);box-shadow:0 0 0 1px var(--qa),0 0 26px -10px var(--qag)}
.cq .cq-tl svg{width:34px;height:34px;stroke-width:1.4}.cq .cq-tl button.on svg{color:var(--qa);filter:drop-shadow(0 0 6px var(--qag))}
.cq .cq-tl:not(:has(svg)) button{min-height:46px}
.cq .cq-yn button{border:1px solid var(--qb);background:var(--qs2);border-radius:12px;height:44px;line-height:44px}.cq .cq-yn button.on.ano{border-color:var(--qa);background:var(--qh);box-shadow:0 0 0 1px var(--qa),0 0 22px -10px var(--qag)}
.cq .cq-chips button{border-color:var(--qb);border-radius:999px;padding:3px 10px}.cq .cq-chips button.on{background:var(--qa);border-color:var(--qa);box-shadow:0 0 12px -2px var(--qag)}html.dark .cq .cq-chips button.on{color:#08130a}
.cq .cq-in input{height:44px;font-size:15px;border-radius:12px}.cq .cq-f>span,.cq .cq-sub>span{color:var(--qm);font-weight:500}.cq .cq-f>span i,.cq .cq-sub>span i{color:var(--qa)}
.cq .cq-calc{background:var(--qh);border:1px solid color-mix(in srgb,var(--qa) 18%,transparent);border-radius:12px}.cq .cq-calc b{color:var(--qa)}
.cq .cq-drop{border:1.5px dashed color-mix(in srgb,var(--qa) 40%,var(--qb));border-radius:16px;background:var(--qh);padding:26px 14px}.cq .cq-drop svg{stroke:var(--qa);filter:drop-shadow(0 0 8px var(--qag))}.cq .cq-drop:hover,.cq .cq-drop.drag{border-color:var(--qa);background:color-mix(in srgb,var(--qa) 12%,transparent)}
/* nacenenie */
.cq .cq-grp>header{background:transparent;border-bottom:1px solid var(--qb2);padding:16px 20px}.cq .cq-gs b{font-size:21px;letter-spacing:-.01em}.cq .cq-gs small{color:var(--qa)}
.cq .cq-it{border-top:1px solid var(--qb2);padding:14px 20px}.cq .cq-ii{background:var(--qh);color:var(--qa);border-radius:10px}
.cq .st-opt .cq-ii{background:rgba(120,140,160,.12);color:#9fb0c2}.cq .st-opt .cq-ia,.cq .cq-gs small,.cq .cq-op b{color:#9fb0c2}
.cq .cq-seg{background:var(--qs2);border:1px solid var(--qb2);border-radius:11px}.cq .cq-seg button.on{background:var(--qs);box-shadow:0 1px 3px rgba(0,0,0,.25),inset 0 0 0 1px var(--qb)}.cq .cq-seg button.s-in{color:var(--qa)}.cq .cq-seg button.s-opt{color:#9fb0c2}
.cq .cq-addc{border-top:1px dashed var(--qb)}.cq .cq-addc button{border-color:var(--qb);background:var(--qs2)}.cq .cq-addc button:hover{border-color:var(--qa);color:var(--qt);box-shadow:0 0 14px -6px var(--qag)}
.cq .cpq-ch{border-bottom-color:color-mix(in srgb,var(--qa) 55%,transparent)}.cq .cpq-ch:hover,.cq .cpq-ch:focus-visible{background:var(--qh);border-bottom-color:var(--qa)}
.cq .cq-sum{border-color:color-mix(in srgb,var(--qa) 30%,var(--qb));padding:20px 22px}.cq .cq-sum h4{font-size:17px}
.cq .cq-sl>i{background:var(--qb2)}.cq .cq-sl>i b{background:linear-gradient(90deg,var(--qa),var(--qa2));box-shadow:0 0 10px var(--qag)}
.cq .cq-st2{border-color:var(--qb);border-radius:16px;background:var(--qs2)}.cq .cq-st2>div{border-color:var(--qb2)}.cq .cq-gr{background:linear-gradient(90deg,color-mix(in srgb,var(--qa) 18%,transparent),transparent)}
.cq .cq-st2>div:first-child b{font-size:30px}
.cq .cpq-pl2{background:var(--qs2);border-color:var(--qb);border-radius:16px}.cq .cpq-plg{border-color:var(--qb2);background:var(--qb2);border-radius:14px}.cq .cpq-plg>div{background:var(--qs)}
.cq .cpq-vd.ok{background:var(--qa);box-shadow:0 0 18px -2px var(--qag)}
.cq .pos,.cq .cq-kpi .pos b,.cq .cpq-plg .pos b,.cq .cpq-plc .pos{color:var(--qa)}
/* report */
.cq .cq-hero{background:radial-gradient(120% 140% at 0% 0%,color-mix(in srgb,var(--qa) 16%,transparent),transparent 55%),var(--qs);padding:22px 24px}.cq .cq-hero b{font-size:36px}
.cq .cq-sentb{background:var(--qh);border:1px solid color-mix(in srgb,var(--qa) 25%,transparent);border-radius:14px}.cq .cq-sentb>svg{stroke:var(--qa)}
.cq .cq-dk{background:rgba(120,140,160,.14);color:#9fb0c2}.cq .cq-dk.obj{background:var(--qh);color:var(--qa)}
/* prehľad */
.cq .cq-kpi{border-radius:18px}.cq .cq-kpi>div{border-color:var(--qb2);padding:16px 18px}.cq .cq-kpi b{font-size:21px;letter-spacing:-.01em}
.cq .cq-tlr.cur>i{background:var(--qa);box-shadow:0 0 0 1.5px var(--qa),0 0 12px var(--qag)}.cq .cq-tlr::before{background:var(--qb)}
.cq .cq-ro{background:var(--qh);border:1px solid color-mix(in srgb,var(--qa) 25%,transparent);border-radius:12px}
.cq .cpq-nav .btn{height:44px;border-radius:12px;min-width:150px}
.cq .cq-nt small{color:var(--qm)}
.cq .cpq-d{padding:2px 18px}.cq .cpq-d[open]{padding-bottom:16px}
`;document.head.appendChild(css);
})();
