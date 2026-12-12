/* Tectum – Sklad: katalóg materiálu, zásoby, pohyby, výpisy projektov (spojovací materiál, kovanie, rezivo)
   Jeden spoločný systém pre projekciu, výrobu, sklad, montáž aj administratívu:
   – katalóg (skat): každá položka má kód, názov SK/HU, kľúč z Excelu SP (xl) a tvar pre 3D náhľad
   – pohyby (smov): príjem, výdaj na zákazku, vrátenie, odpis, inventúra – len pridávať, nikdy neprepisovať
   – výpis projektu (pbom): detaily A01…, koľkokrát sú v projekte a z čoho sa skladajú + rezivo */
(function(){
const E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const can=k=>!(window.AUTH&&AUTH.srv)||AUTH.can(k);
const canEdit=()=>can('skl.edit')||can('vyr.edit');
const canCat=()=>can('skl.cat');
const canBom=()=>canEdit()||can('zk.edit')||can('wf.design');
const me=()=>(window.AUTH&&AUTH.me)||{login:'local',name:'Ja'};
const N=(v,d=0)=>{const x=Number(v);return isFinite(x)?x.toLocaleString('sk-SK',{maximumFractionDigits:d,minimumFractionDigits:0}):'–'};
const dt=s=>{const d=new Date(s);return isNaN(d)?'':d.toLocaleDateString('sk-SK',{day:'numeric',month:'numeric',year:'numeric'})+' '+d.toLocaleTimeString('sk-SK',{hour:'2-digit',minute:'2-digit'})};
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[|()]/g,' ').replace(/\s+/g,' ').trim();

// ---------- kategórie a tvary ----------
const CATS=[['kov','Kovanie','uholníky, strmene, pásy, pätky'],['spoj','Vruty a klince','THT, VGZ, konvex'],['kot','Kotvy a skrutky','kotvy, metrické skrutky, závitové tyče'],['pod','Podložky a matice',''],['rez','Rezivo','KVH, BSH, laty'],['dop','Doplnky a chémia','lepidlá, plyn, ostatné']];
const UNITS={ks:'ks',m:'m',m2:'m²',bal:'bal',m3:'m³'};
const TYPES={in:['Príjem','+'],out:['Výdaj na zákazku','−'],ret:['Vrátenie zo zákazky','+'],scrap:['Odpis','−'],inv:['Inventúra','±']};
const sign=(t,q)=>t==='in'||t==='ret'?q:t==='inv'?q:-q;

// ---------- knižnica typov prvkov (na pridávanie a ikony) ----------
// k: kľúč ikony (vendor/sklad-ico/k.png), f: polia formulára, nm: názov z rozmerov, L: dĺžka sa dá zadať viackrát (vytvorí viac položiek)
const LIB=[
 ['spoj','vrut-tanier','Vrut s tanierovou hlavou (THT)','vrut',{v:'tanier',d:8,l:120},['d','l'],o=>`THT Ø${fmtD(o.d)}-${o.l}`,1],
 ['spoj','vrut-zapust','Vrut so zápustnou hlavou','vrut',{v:'zapust',d:6,l:100},['d','l'],o=>`Vrut zápustný Ø${fmtD(o.d)}×${o.l}`,1],
 ['spoj','vrut-hex','Vrut so šesťhrannou hlavou (DIN 571)','vrut',{v:'hex',d:10,l:120},['d','l'],o=>`Vrut 6-hranný Ø${fmtD(o.d)}×${o.l}`,1],
 ['spoj','vgz','Celozávitový vrut (VGZ)','vgz',{d:7,l:180},['d','l'],o=>`VGZ Ø${fmtD(o.d)}-${o.l}`,1],
 ['spoj','klinec-konvex','Kotviaci klinec (konvex)','klinec',{v:'konvex',d:4,l:40},['d','l'],o=>`Konvex Ø${fmtD(o.d)}-${o.l}`,1],
 ['spoj','klinec-hladky','Klinec hladký / do klincovačky','klinec',{v:'hladky',d:3.1,l:90},['d','l'],o=>`Klinec Ø${fmtD(o.d)}×${o.l}`,1],
 ['spoj','sponka','Sponka do sponkovačky','sponka',{w:12,l:40},['w','l'],o=>`Sponka ${o.w}/${o.l}`,1],
 ['spoj','kolik','Oceľový kolík','kolik',{d:12,l:160},['d','l'],o=>`Kolík Ø${fmtD(o.d)}×${o.l}`,1],
 ['kot','skrutka','Metrická skrutka (šesťhranná)','skrutka',{M:12,l:120},['M','l'],o=>`Metrická skrutka M${o.M}-${o.l}`,1],
 ['kot','skrutka-vratova','Vratová skrutka (DIN 603)','skrutka',{v:'vratova',M:10,l:120},['M','l'],o=>`Vratová skrutka M${o.M}×${o.l}`,1],
 ['kot','kotva','Rozperná kotva (klinová)','kotva',{M:12,l:180},['M','l'],o=>`Kotva M${o.M}-${o.l}`,1],
 ['kot','kotva-chem','Chemická kotva (závitová tyč)','kotva',{chem:1,M:12,l:180},['M','l'],o=>`Kotva M${o.M}-${o.l} chemická`,1],
 ['kot','betvrut','Skrutka do betónu','betvrut',{d:10,l:100},['d','l'],o=>`Skrutka do betónu Ø${fmtD(o.d)}×${o.l}`,1],
 ['kot','tyc','Závitová tyč','tyc',{M:12,l:1000},['M','l'],o=>`Závitová tyč M${o.M}-${o.l/1000}m`,1],
 ['kot','hmozd','Mosadzná rozperná kotva','hmozd',{M:12,l:60},['M'],o=>`Mosadzná rozperná kotva M${o.M}`],
 ['kot','hmozd-plast','Rámová / plastová hmoždinka','hmozd',{v:'plast',d:10,l:100},['d','l'],o=>`Hmoždinka Ø${fmtD(o.d)}×${o.l}`,1],
 ['pod','matica','Matica šesťhranná','matica',{M:12},['M'],o=>`Matica M${o.M}`],
 ['pod','matica-spoj','Spojovacia (predlžovacia) matica','matica',{v:'spoj',M:12,l:36},['M','l'],o=>`Spojovacia matica M${o.M}×${o.l}`],
 ['pod','matica-samo','Samoistiaca matica (s nylonom)','matica',{v:'samo',M:12},['M'],o=>`Samoistiaca matica M${o.M}`],
 ['pod','matica-krid','Krídlová matica','matica',{v:'krid',M:10},['M'],o=>`Krídlová matica M${o.M}`],
 ['pod','matica-kup','Klobúková (uzatváracia) matica','matica',{v:'kup',M:12},['M'],o=>`Klobúková matica M${o.M}`],
 ['pod','podlozka','Podložka malá (DIN 125)','podlozka',{M:12},['M'],o=>`Malá podložka M${o.M}`],
 ['pod','podlozka-big','Podložka veľká (DIN 9021)','podlozka',{v:'big',big:1,M:12},['M'],o=>`Veľká podložka M${o.M}`],
 ['pod','podlozka-stv','Podložka štvorcová do dreva (DIN 436)','podlozka',{v:'stv',M:12},['M'],o=>`Štvorcová podložka M${o.M}`],
 ['pod','podlozka-per','Pružná (pérová) podložka','podlozka',{v:'per',M:12},['M'],o=>`Pérová podložka M${o.M}`],
 ['kov','bulldog','Hmoždík Bulldog (ozubený krúžok)','bulldog',{d:62},['d'],o=>`Bulldog Ø${o.d}`],
 ['kov','uholnik','Uholník','uholnik',{a:90,b:90,w:65,t:2.5},['a','b','w'],o=>`Uholník ${o.a}×${o.b}×${o.w}`],
 ['kov','uholnik-rib','Uholník s výstuhou','uholnik',{a:105,b:105,w:90,t:3,rib:1},['a','b','w'],o=>`Uholník s výstuhou ${o.a}×${o.b}×${o.w}`],
 ['kov','strmen','Strmeň (trámová botka)','strmen',{b:100,h:140},['b','h'],o=>`Strmeň ${o.b}×${o.h}`],
 ['kov','strmen-in','Strmeň vnútorný','strmen',{b:100,h:140,inner:1},['b','h'],o=>`Strmeň vnútorný ${o.b}×${o.h}`],
 ['kov','pas','Perforovaný / zavetrovací pás','pas',{w:40,l:300},['w','l'],o=>`Zavetrovací pás ${o.w} mm, dl. ${o.l} mm`],
 ['kov','spojka','Krokvová spojka','spojka',{l:170,w:32},['l','w'],o=>`Krokvová spojka ${o.l}`],
 ['kov','patka','Pätka stĺpa','patka',{b:140},['b'],o=>`Pätka stĺpa ${o.b}`],
 ['kov','styc','Styčníková doska (s tŕňmi)','styc',{w:76,l:152},['w','l'],o=>`Styčníková doska ${o.w}×${o.l}`],
 ['kov','skoba','Tesárska skoba','skoba',{d:10,l:200},['d','l'],o=>`Tesárska skoba ${o.d}/${o.l}`],
 ['rez','hranol','KVH hranol','hranol',{b:60,h:160,gr:'C24',typ:'kvh'},['b','h','gr'],o=>`KVH ${o.gr||'C24'} ${o.b}×${o.h}`],
 ['rez','rezivo','Rezivo (sušené / surové)','hranol',{b:100,h:160,gr:'S10',typ:'rez'},['b','h','gr'],o=>`Rezivo ${o.gr||'S10'} ${o.b}×${o.h}`],
 ['rez','bsh','BSH lepené lamelové drevo','hranol',{b:120,h:240,gr:'GL24h',typ:'bsh'},['b','h','gr'],o=>`BSH ${o.gr||'GL24h'} ${o.b}×${o.h}`],
 ['rez','duo','DUO / TRIO hranol','hranol',{b:100,h:200,gr:'C24',typ:'duo'},['b','h','gr'],o=>`${+o.b>=160&&+o.b>+o.h*.9?'TRIO':'DUO'} ${o.gr||'C24'} ${o.b}×${o.h}`],
 ['rez','osb','OSB doska','hranol',{t:18,typ:'osb',gr:'OSB/3'},['t','gr'],o=>`${o.gr||'OSB/3'} ${o.t} mm`],
 ['rez','pregl','Preglejka','hranol',{t:18,typ:'pregl',gr:'brezová'},['t','gr'],o=>`Preglejka ${o.gr||'brezová'} ${o.t} mm`],
 ['dop','kartusa','Chemické lepidlo (kartuša)','kartusa',{},[],o=>`Chemické lepidlo`],
 ['dop','plyn','Plyn do klincovačky','plyn',{},[],o=>`Plyn do klincovačky`]];
const fmtD=v=>String(v).replace('.',',').replace(/^(\d+)$/,'$1,0');
const FL={d:['Priemer Ø','mm'],l:['Dĺžka','mm'],M:['Závit M',''],w:['Šírka','mm'],a:['Rameno a','mm'],b:['Šírka b','mm'],h:['Výška h','mm'],gr:['Trieda / druh',''],t:['Hrúbka','mm']};
// kľúč ikony pre položku katalógu
function icoKey(x){const d=x.d||{},sh=x.sh;if(!sh)return '';if(sh==='hranol')return ({kvh:'hranol',rez:'rezivo',bsh:'bsh',duo:'duo',osb:'osb',pregl:'pregl'})[rezTyp(x)];const v=d.v||(sh==='podlozka'&&d.big?'big':sh==='kotva'&&d.chem?'chem':sh==='uholnik'&&d.rib?'rib':sh==='strmen'&&d.inner?'in':'');
  const k=sh==='vrut'?'vrut-'+(v||'tanier'):sh==='klinec'?'klinec-'+(v||'konvex'):v?sh+'-'+v:sh;return LIB.some(t=>t[1]===k)?k:sh}
// ikona reziva podľa prierezu (b×h) a druhu – izometrický hranol: čelo s letokruhmi (jarné/letné drevo, trhlina), vlákna „katedrály“ na ploche, hrče, zrazené hrany;
// BSH: lamely s vlastnými letokruhmi, škárami lepenia a zubovými spojmi, medová farba
let RZN=0;
function rezIco(b,h,gr,cls,typ){b=+b||60;h=+h||160;gr=String(gr||'C24');typ=typ||(/GL/i.test(gr)?'bsh':'kvh');const id='rz'+(++RZN),bsh=typ==='bsh'||typ==='duo',duo=typ==='duo',raw=typ==='rez',sm=Math.max(b,h)<=60&&Math.min(b,h)<=50,dos=Math.min(b,h)<=30&&Math.max(b,h)>=90;
  if(dos&&h>b){const t=b;b=h;h=t}
  let sd=(b*31+h*17)%9973;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
  const dx=.8,dy=-.46,W=60,H=60,mx=Math.max(b,h),s=(14+30*Math.pow(Math.min(mx,400)/400,.6))/mx,w=b*s,hh=h*s;
  const L=Math.min((W-4-w)/dx,(H-4-hh)/-dy,34),x0=(W-(w+L*dx))/2,y0=(H-(hh-L*dy))/2-L*dy;
  const f=v=>v.toFixed(2),P=a=>a.map(p=>f(p[0])+','+f(p[1])).join(' ');
  const A=[x0,y0],B=[x0+w,y0],C=[x0+w,y0+hh],D=[x0,y0+hh],o=p=>[p[0]+L*dx,p[1]+L*dy];
  const PAL={bsh:{e:'#D49A4E',e2:'#CB9046',t:'#EDC27E',t2:'#F7DAA3',s:'#DDA75C',s2:'#C99048',r:'#9E6326',g:'#B9803D',k:'#7A4A1C',ln:'#6E4216'},
    duo:{e:'#E6CD8E',e2:'#DCC07C',t:'#F4E6B8',t2:'#FFF6DA',s:'#EAD49E',s2:'#DCC287',r:'#B3954F',g:'#CDB273',k:'#8C7034',ln:'#8A6E34'},
    rez:{e:'#C9A777',e2:'#B8946A',t:'#D9BE92',t2:'#E6CFA8',s:'#CDB088',s2:'#BB9C73',r:'#94714A',g:'#A9875E',k:'#6F5232',ln:'#77593A'},
    kvh:{e:'#E2C08A',e2:'#D2AD74',t:'#F2DEB4',t2:'#FBEFD6',s:'#E6CC9A',s2:'#D6B985',r:'#AD8550',g:'#C8A673',k:'#86602F',ln:'#8E6A3A'}};
  const pal=PAL[typ]||(sm?PAL.rez:PAL.kvh);
  let end='',top='',side='',over='';
  // ---- čelo: letokruhy (každý krúžok = široké jarné + tenké tmavé letné drevo), mierne zvlnené
  const ringsAt=(cx,cy,r0,dr,n,clipW)=>{let q='';for(let k=0;k<n;k++){const r=r0+k*dr,wob=dr*.18;let d='';for(let i=0;i<=36;i++){const a=i/36*Math.PI*2,rr=r+Math.sin(a*3+k)*wob*rnd();d+=(i?'L':'M')+f(cx+Math.cos(a)*rr)+','+f(cy+Math.sin(a)*rr*.96)}
    q+=`<path d="${d}Z" stroke="${pal.r}" stroke-width="${f(Math.max(.3,dr*.22))}" opacity="${f(.55+.35*rnd())}"/>`}return q};
  if(bsh){const n=duo?(b>=160&&b>h*.9?3:2):Math.max(3,Math.round(h/40)),lh=hh/n;for(let i=0;i<n;i++){const yy=y0+i*lh,cx=x0+w*(.15+.7*rnd()),cy=yy+(i%2?-lh*.9:lh*1.9);
      end+=`<rect x="${f(x0)}" y="${f(yy)}" width="${f(w)}" height="${f(lh)}" fill="${i%2?pal.e:pal.e2}"/>`;
      end+=`<g clip-path="url(#${id}l${i})" fill="none">${ringsAt(cx,cy,lh*.6,lh*.42,8)}</g>`;over+=`<clipPath id="${id}l${i}"><rect x="${f(x0)}" y="${f(yy)}" width="${f(w)}" height="${f(lh)}"/></clipPath>`;
      if(i){end+=`<line x1="${f(x0)}" y1="${f(yy)}" x2="${f(x0+w)}" y2="${f(yy)}" stroke="${pal.ln}" stroke-width=".55"/>`;side+=`<line x1="${f(x0+w)}" y1="${f(yy)}" x2="${f(x0+w+L*dx)}" y2="${f(yy+L*dy)}" stroke="${pal.ln}" stroke-width=".45" opacity=".85"/>`}
      // zubový spoj lamely na boku (každá lamela inde)
      const t=.2+.6*rnd(),px=x0+w+L*dx*t,py=yy+L*dy*t;let d=`M${f(px)},${f(py)}`;for(let k=0;k<4;k++)d+=` l${k%2?-1.1:1.1},${f(lh/4)}`;side+=`<path d="${d}" stroke="${pal.k}" stroke-width=".35" fill="none" opacity=".75"/>`;
      // vlákna na boku lamely
      for(let k=1;k<3;k++){const y=yy+lh*k/3;side+=`<path d="M${f(x0+w)},${f(y)} q${f(L*dx*.5)},${f(L*dy*.5+(rnd()-.5)*1.2)} ${f(L*dx)},${f(L*dy)}" stroke="${pal.g}" stroke-width=".35" fill="none" opacity=".6"/>`}}}
  else{const cx=x0+w*(.3+.4*rnd()),cy=y0+hh*(1.15+.5*rnd()),R=Math.hypot(w,hh);end+=`<rect x="${f(x0)}" y="${f(y0)}" width="${f(w)}" height="${f(hh)}" fill="url(#${id}e)"/>`;
    end+=`<g fill="none">${ringsAt(cx,cy,hh*.25,R/10,16)}</g>`;
    if(!sm){const a=-Math.PI/2+(rnd()-.5)*.8,l=Math.min(w,hh)*.35;end+=`<path d="M${f(cx+Math.cos(a)*(cy-y0-hh))},${f(y0+hh)} l${f(Math.cos(a)*l*.5)},${f(-l*.6)} l${f(Math.cos(a)*l*.3+.4)},${f(-l*.4)}" stroke="${pal.k}" stroke-width=".55" fill="none" opacity=".8"/>`}
    // horná plocha: „katedrály“ (tangenciálny rez) – vnorené oblúky pozdĺž vlákien
    for(let k=0;k<4;k++){const c=.25+.5*rnd(),t0=.15+.2*k,sz=.18+.08*k,ax=x0+w*c,ay=y0;const p1=[ax-w*sz*.5,ay],tip=[ax+L*dx*(t0+.3),ay+L*dy*(t0+.3)],p2=[ax+w*sz*.5,ay];
      top+=`<path d="M${f(p1[0]+L*dx*t0)},${f(p1[1]+L*dy*t0)} Q${f(tip[0]-w*sz*.4)},${f(tip[1])} ${f(tip[0])},${f(tip[1])} Q${f(tip[0]+w*sz*.2)},${f(tip[1]+.3)} ${f(p2[0]+L*dx*t0)},${f(p2[1]+L*dy*t0)}" stroke="${pal.g}" stroke-width=".45" fill="none" opacity=".75"/>`}
    for(let k=1;k<5;k++){const t=k/5,u=[x0+w,y0+hh*t];side+=`<path d="M${f(u[0])},${f(u[1])} q${f(L*dx*.5)},${f(L*dy*.5+(rnd()-.5)*1.4)} ${f(L*dx)},${f(L*dy)}" stroke="${pal.g}" stroke-width=".4" fill="none" opacity=".6"/>`}
    // hrče (tmavý okraj, svetlejší stred) na boku a na ploche
    if(!sm){const kn=(px,py,rx,ry)=>`<ellipse cx="${f(px)}" cy="${f(py)}" rx="${f(rx)}" ry="${f(ry)}" fill="${pal.k}" opacity=".75"/><ellipse cx="${f(px)}" cy="${f(py)}" rx="${f(rx*.55)}" ry="${f(ry*.5)}" fill="${pal.r}"/>`;
      const t=.35+.4*rnd(),v=.3+.4*rnd();side+=kn(x0+w+L*dx*t,y0+hh*v+L*dy*t,1.1,1.6);const t2=.2+.5*rnd();top+=kn(x0+w*.6+L*dx*t2,y0+L*dy*t2,1.5,.7);
      if(!dos&&!raw){const tf=.55+.2*rnd(),px=x0+w+L*dx*tf,py=y0+L*dy*tf;let d=`M${f(px)},${f(py)}`;for(let k=0;k<6;k++)d+=` l${k%2?-1:1},${f(hh/6)}`;side+=`<path d="${d}" stroke="${pal.k}" stroke-width=".35" fill="none" opacity=".6"/>`}}}
  // surové rezivo: stopy po píle (priečne oblúky) a tmavšie hrany
  if(raw){for(let k=0;k<6;k++){const t=.08+.16*k+rnd()*.06,c=(rnd()-.5)*2;top+=`<path d="M${f(x0+L*dx*t)},${f(y0+L*dy*t)} q${f(w*.5)},${f(1.4+c)} ${f(w)},${f(c*.3)}" stroke="${pal.k}" stroke-width="${f(.25+rnd()*.25)}" fill="none" opacity="${f(.2+rnd()*.2)}"/>`;
    const t2=.1+.15*k+rnd()*.05;side+=`<path d="M${f(x0+w+L*dx*t2)},${f(y0+L*dy*t2)} q${f(1.3+c)},${f(hh*.5)} ${f(c*.4)},${f(hh)}" stroke="${pal.k}" stroke-width="${f(.25+rnd()*.2)}" fill="none" opacity="${f(.18+rnd()*.18)}"/>`}
    side+=`<path d="M${f(x0+w)},${f(y0+hh)} l${f(L*dx)},${f(L*dy)}" stroke="#7A5E3C" stroke-width="1.6" opacity=".25"/>`}
  // BSH: vlákna a lesk na hornej ploche
  if(bsh)for(let k=1;k<6;k++){const t=k/6;top+=`<path d="M${f(x0+w*t)},${f(y0)} q${f(L*dx*.5)},${f(L*dy*.5+(rnd()-.5))} ${f(L*dx)},${f(L*dy)}" stroke="${pal.g}" stroke-width=".4" fill="none" opacity=".6"/>`}
  const ch=Math.min(1.2,Math.min(w,hh)*.06);   // zrazená hrana – svetlá linka
  return `<svg class="sk-ico ${cls||''}" viewBox="0 0 ${W} ${H}" aria-hidden="true"><defs>${over}<linearGradient id="${id}t" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="${pal.t}"/><stop offset="1" stop-color="${pal.t2}"/></linearGradient>
<linearGradient id="${id}s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${pal.s}"/><stop offset="1" stop-color="${pal.s2}"/></linearGradient><radialGradient id="${id}e" cx=".4" cy="1.1" r="1.2"><stop offset="0" stop-color="${pal.e2}"/><stop offset="1" stop-color="${pal.e}"/></radialGradient>
<clipPath id="${id}c"><polygon points="${P([A,B,C,D])}"/></clipPath><clipPath id="${id}tc"><polygon points="${P([A,B,o(B),o(A)])}"/></clipPath><clipPath id="${id}sc"><polygon points="${P([B,C,o(C),o(B)])}"/></clipPath></defs>
<polygon points="${P([A,B,o(B),o(A)])}" fill="url(#${id}t)"/><g clip-path="url(#${id}tc)">${top}</g>
<polygon points="${P([B,C,o(C),o(B)])}" fill="url(#${id}s)"/><g clip-path="url(#${id}sc)">${side}</g>
<g clip-path="url(#${id}c)">${end}</g>
<polyline points="${P([o(A),o(B),o(C)])}" fill="none" stroke="${pal.ln}" stroke-width=".5" stroke-linejoin="round" opacity=".8"/>
<line x1="${f(A[0])}" y1="${f(A[1])}" x2="${f(o(A)[0])}" y2="${f(o(A)[1])}" stroke="${pal.ln}" stroke-width=".5" opacity=".8"/>
<line x1="${f(B[0])}" y1="${f(B[1]+ch*.3)}" x2="${f(o(B)[0])}" y2="${f(o(B)[1]+ch*.3)}" stroke="#FFF6E2" stroke-width="${f(ch)}" opacity=".55"/>
<line x1="${f(C[0])}" y1="${f(C[1])}" x2="${f(o(C)[0])}" y2="${f(o(C)[1])}" stroke="${pal.ln}" stroke-width=".55" opacity=".8"/>
<polygon points="${P([A,B,C,D])}" fill="none" stroke="${pal.ln}" stroke-width=".6" stroke-linejoin="round"/></svg>`}
function rezTyp(x){const d=x.d||{},n=String(x.n||'')+' '+(d.gr||'');if(d.typ)return d.typ;if(/OSB/i.test(n))return 'osb';if(/pregl|plywood|rétegelt/i.test(n))return 'pregl';if(/\bDUO\b|\bTRIO\b/i.test(n))return 'duo';if(/BSH|GL\d/i.test(n))return 'bsh';if(/KVH/i.test(n))return 'kvh';return 'rez'}
// doska (OSB / preglejka): naplocho ležiaca tabuľa; OSB – lisované triesky v rôznych smeroch a odtieňoch, preglejka – svetlá dyha s kresbou a vrstvy na hrane
function dosIco(typ,t,cls){t=+t||18;const id='ds'+(++RZN),f=v=>v.toFixed(2);let sd=(t*131+(typ==='osb'?7:3))%9973;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
  const W=60,H=60,ax=[.8,.46],ay=[-.8,.34],a=40,b=26,th=Math.max(2.2,Math.min(6,t*.22)),ox=30-(a*ax[0]+b*ay[0])/2,oy=16;
  const p=(u,v,z)=>[ox+u*ax[0]+v*ay[0],oy+u*ax[1]+v*ay[1]+z],P=A=>A.map(q=>f(q[0])+','+f(q[1])).join(' ');
  const T=[p(0,0,0),p(a,0,0),p(a,b,0),p(0,b,0)],F1=[p(0,b,0),p(a,b,0),p(a,b,th),p(0,b,th)],F2=[p(a,0,0),p(a,b,0),p(a,b,th),p(a,0,th)];
  let top='',e1='',e2='';const osb=typ==='osb';
  const C=osb?{t:'#D6AE6A',e:'#B98A47',e2:'#A77A3C',ln:'#7A5526'}:{t:'#EEDDBA',e:'#E2CB9C',e2:'#D7BE8C',ln:'#9C8257'};
  if(osb){const cols=['#C99A52','#E3BE7C','#B9843F','#D8AC64','#EED29A','#AF7E3E','#CFA35E'];for(let i=0;i<150;i++){const u=rnd()*a,v=rnd()*b,l=2.5+rnd()*4,wd=.7+rnd()*1.1,ang=(rnd()-.5)*(i%3?0.5:3.1),c=p(u,v,0);
      const dxu=Math.cos(ang)*l,dvu=Math.sin(ang)*l,q1=[c[0]+dxu*ax[0]*.5+dvu*ay[0]*.5,c[1]+dxu*ax[1]*.5+dvu*ay[1]*.5],q2=[c[0]-dxu*ax[0]*.5-dvu*ay[0]*.5,c[1]-dxu*ax[1]*.5-dvu*ay[1]*.5];
      top+=`<line x1="${f(q1[0])}" y1="${f(q1[1])}" x2="${f(q2[0])}" y2="${f(q2[1])}" stroke="${cols[i%cols.length]}" stroke-width="${f(wd)}" stroke-linecap="round" opacity=".9"/>`}
    for(let i=0;i<26;i++){const u=rnd(),q=[F1[3][0]+(F1[2][0]-F1[3][0])*u,F1[3][1]+(F1[2][1]-F1[3][1])*u];e1+=`<line x1="${f(q[0])}" y1="${f(q[1]-th*.5)}" x2="${f(q[0]+.8+rnd())}" y2="${f(q[1]-th*.5+(rnd()-.5)*th*.6)}" stroke="#8F6630" stroke-width=".4" opacity=".7"/>`}
    top+=`<text x="${f(p(a*.35,b*.55,0)[0])}" y="${f(p(a*.35,b*.55,0)[1])}" font-size="3.4" font-family="sans-serif" font-weight="700" fill="#2F5D9E" opacity=".55" transform="rotate(25 ${f(p(a*.35,b*.55,0)[0])} ${f(p(a*.35,b*.55,0)[1])})">OSB/3</text>`}
  else{for(let k=0;k<7;k++){const v0=b*(.1+.12*k);let d='';for(let i=0;i<=12;i++){const u=a*i/12,q=p(u,v0+Math.sin(i*.8+k)*1.2,0);d+=(i?'L':'M')+f(q[0])+','+f(q[1])}top+=`<path d="${d}" stroke="#CDB68C" stroke-width=".45" fill="none" opacity=".8"/>`}
    const n=Math.max(5,Math.round(t/1.5)),stp=th/n;for(let i=1;i<n;i++){[[F1,'e1'],[F2,'e2']].forEach(([F,k])=>{const y1=F[3][1]-th+i*stp,y2=F[2][1]-th+i*stp,l=`<line x1="${f(F[3][0])}" y1="${f(F[0][1]+i*stp)}" x2="${f(F[2][0])}" y2="${f(F[1][1]+i*stp)}" stroke="${i%2?'#B89A68':'#F2E3C4'}" stroke-width="${f(stp*.55)}"/>`;if(k==='e1')e1+=l;else e2+=l})}}
  return `<svg class="sk-ico ${cls||''}" viewBox="0 0 ${W} ${H}" aria-hidden="true"><defs><clipPath id="${id}t"><polygon points="${P(T)}"/></clipPath><clipPath id="${id}a"><polygon points="${P(F1)}"/></clipPath><clipPath id="${id}b"><polygon points="${P(F2)}"/></clipPath></defs>
<polygon points="${P(F1)}" fill="${C.e}"/><g clip-path="url(#${id}a)">${e1}</g><polygon points="${P(F2)}" fill="${C.e2}"/><g clip-path="url(#${id}b)">${e2}</g>
<polygon points="${P(T)}" fill="${C.t}"/><g clip-path="url(#${id}t)">${top}</g>
<polygon points="${P(T)}" fill="none" stroke="${C.ln}" stroke-width=".5" stroke-linejoin="round"/><polyline points="${P([F1[3],F1[2],F2[3]])}" fill="none" stroke="${C.ln}" stroke-width=".5"/><line x1="${f(F1[2][0])}" y1="${f(F1[2][1])}" x2="${f(F1[1][0])}" y2="${f(F1[1][1])}" stroke="${C.ln}" stroke-width=".5"/><line x1="${f(F1[3][0])}" y1="${f(F1[3][1])}" x2="${f(F1[0][0])}" y2="${f(F1[0][1])}" stroke="${C.ln}" stroke-width=".5"/><line x1="${f(F2[3][0])}" y1="${f(F2[3][1])}" x2="${f(F2[0][0])}" y2="${f(F2[0][1])}" stroke="${C.ln}" stroke-width=".5"/></svg>`}
const libIco=(t,cls='')=>t[3]==='hranol'?icoImg({sh:'hranol',d:t[4],n:t[2]},cls):`<img class="${cls}" src="vendor/sklad-ico/${t[1]}.png" alt="" loading="lazy">`;
const icoImg=(x,cls='')=>{if(x.sh==='hranol'&&x.d){const t=rezTyp(x);if(t==='osb'||t==='pregl')return dosIco(t,x.d.t||18,cls);if(x.d.b&&x.d.h)return rezIco(x.d.b,x.d.h,x.d.gr,cls,t)}const k=icoKey(x);return k?`<img class="sk-ico ${cls}" src="vendor/sklad-ico/${k}.png" alt="" loading="lazy" onerror="this.style.visibility='hidden'">`:`<span class="sk-ico ${cls}"></span>`};

// ---------- predvolený katalóg (zo spoločného Excelu SP + rezivo) ----------
function seed(){const L=[];let n={};const add=(cat,pre,o)=>{n[pre]=(n[pre]||0)+1;L.push({c:pre+'-'+String(n[pre]).padStart(3,'0'),cat,u:'ks',...o})};
  const K=[['Malý uhoľník | 05_21','Malý uhoľník','Sarokösszekötő (kicsi)','uholnik',{a:50,b:50,w:35,t:2}],['Stredný uhoľník | 05_22','Stredný uhoľník','Sarokösszekötő (közepes)','uholnik',{a:70,b:70,w:55,t:2}],['Veľký uhoľník | 05_23','Veľký uhoľník','Sarokösszekötő (nagy)','uholnik',{a:90,b:90,w:65,t:2.5}],
   ['Krokvová spojka | 05_31','Krokvová spojka','Szarufa csatlakozó','spojka',{l:170,w:32,t:2}],['Zavetrovací pás | 40mm dl.0,3m','Zavetrovací pás 40 mm, dl. 0,3 m','Merevítő szalag 40mm, 0,3m','pas',{l:300,w:40,t:2}],
   ['Strmeň 50x135','Strmeň 50×135','Gerendapapucs 50x135','strmen',{b:50,h:135}],['Strmeň 60x120','Strmeň 60×120','Gerendapapucs 60x120','strmen',{b:60,h:120}],['Strmeň 100x135','Strmeň 100×135','Gerendapapucs 100x135','strmen',{b:100,h:135}],
   ['Strmeň vonkajší 140x140','Strmeň vonkajší 140×140','Külső gerendapapucs 140x140','strmen',{b:140,h:140}],['Strmeň ľavý 140x140','Strmeň ľavý 140×140','Balos gerendapapucs 140x140','strmen',{b:140,h:140,side:'l'}],['Strmeň pravý 140x140','Strmeň pravý 140×140','Jobbos gerendapapucs 140x140','strmen',{b:140,h:140,side:'r'}],
   ['Pätka stĺpa','Pätka stĺpa','Oszloptalp','patka',{b:140}],['Atyp. záves 350mm','Atypický záves 350 mm','Atipikus gerendapapucs 350mm','strmen',{b:80,h:350}],['Atyp. záves modifikovaný 350mm ','Atypický záves modifikovaný 350 mm','Atipikus gerendapapucs módosított 350mm','strmen',{b:80,h:350}],
   ['Strmeň vonkajší najväčší','Strmeň vonkajší najväčší','Gerendapapucs - legnagyobb külső','strmen',{b:160,h:240}],['Strmeň vnútorný najväčší','Strmeň vnútorný najväčší','Gerendapapucs - legnagyobb belső','strmen',{b:160,h:240,inner:1}],['Strmeň vnútorný 140x200','Strmeň vnútorný 140×200','Belső gerendapapucs 140x200','strmen',{b:140,h:200,inner:1}],
   ['Uholník BKP 135mm','Uholník BKP 135 mm','BKP sarokösszekötő 135mm','uholnik',{a:135,b:90,w:65,t:2.5,rib:1}],['Strmeň ľavý 140x200','Strmeň ľavý 140×200','Balos gerendapapucs 140x200','strmen',{b:140,h:200,side:'l'}],['Strmeň pravý 140x200','Strmeň pravý 140×200','Jobbos gerendapapucs 140x200','strmen',{b:140,h:200,side:'r'}]];
  K.forEach(([xl,n,hu,sh,d])=>add('kov','KV',{xl,n,hu,sh,d}));
  const SP=[['Konvex Ø4,0-40','Bordásszeg Ø4,0-40'],['THT Ø6,0-80','Tányérfejű facsavar Ø6,0-80'],['THT Ø6,0-100','Tányérfejű facsavar Ø6,0-100'],['THT Ø6,0-120','Tányérfejű facsavar Ø6,0-120'],['THT Ø6,0-180','Tányérfejű facsavar Ø6,0-180'],
   ...[80,100,120,140,160,180,200,240,260,280,300,320,360,400].map(l=>['THT Ø8,0-'+l,'Tányérfejű facsavar Ø8,0-'+l]),['VGZ Ø7,0-180','VGZ Ø7,0-180']];
  SP.forEach(([xl,hu])=>{const m=xl.match(/Ø(\d+),(\d)-(\d+)/);const d={d:+(m[1]+'.'+m[2]),l:+m[3]};add('spoj','SP',{xl,n:xl,hu,sh:/Konvex/.test(xl)?'klinec':/VGZ/.test(xl)?'vgz':'vrut',d,pack:/Konvex/.test(xl)?250:50})});
  const KT=[['Metrická skrutka M12','Metrikus csavar M12'],['Metrická skrutka M12-80','Metrikus csavar M12-80'],['Metrická skrutka M12-120','Metrikus csavar M12-120'],['Metrická skrutka M10-120','Metrikus csavar M10-120'],['Metrická skrutka M10-160','Metrikus csavar M10-160'],['Metrická skrutka M10-180','Metrikus csavar M10-180'],
   ['Kotva M10-120','Alapcsavar M10-120'],['Kotva M10-180','Alapcsavar M10-180'],['Kotva M12-180','Alapcsavar M12-180'],['Kotva M12-280','Alapcsavar M12-280'],['Kotva M16-125','Alapcsavar M16-125'],['Kotva M16-200','Alapcsavar M16-200'],
   ['Kotva M12-180 chemická','Kémiai alapcsavar M12-180'],['Kotva M10-120 chemická','Kémiai alapcsavar M10-120'],['Kotva M10-120 chem. so sitkom','Alapcsavar M10-120 kémiai kosárral'],['Závitová tyč M12-1m','Menetes szár M12 dl.1 m'],['Mosadzná rozperná kotva M12','Sárgaréz dübel M12'],['Rámová hmoždienka M12 so šesťhrannou hlavou','Keretdübel M12 hatlapfejű']];
  KT.forEach(([xl,hu])=>{const m=xl.match(/M(\d+)(?:-(\d+))?/);const M=m?+m[1]:12;let l=m&&m[2]?+m[2]:120;if(/tyč/.test(xl))l=1000;
    add('kot','KT',{xl,n:xl,hu,sh:/skrutka/.test(xl)?'skrutka':/tyč/.test(xl)?'tyc':/Mosadz|hmoždien/.test(xl)?'hmozd':'kotva',d:{M,l,chem:/chem/.test(xl)?1:0}})});
  [8,10,12,14,16,18,20,22,24,27,30].forEach(M=>add('pod','PD',{xl:'Veľká podložka M'+M,n:'Veľká podložka M'+M,hu:'Nagy alátét M'+M,sh:'podlozka',d:{M,big:1}}));
  [8,10,12,14,16,18,20,22,24,27,30].forEach(M=>add('pod','PD',{xl:'Malá podložka M'+M,n:'Malá podložka M'+M,hu:'Kis alátét M'+M,sh:'podlozka',d:{M}}));
  [8,10,12,14,16,18,20,22,24,27,30].forEach(M=>add('pod','MT',{xl:'Matica M'+M,n:'Matica M'+M,hu:'Hatlapú anya M'+M,sh:'matica',d:{M}}));
  [[60,120],[60,140],[60,160],[60,180],[60,200],[60,240],[80,120],[80,160],[80,200],[80,240],[100,100],[100,200],[120,120],[120,240],[140,140],[160,160]].forEach(([b,h])=>add('rez','RZ',{n:`KVH C24 ${b}×${h}`,hu:`KVH C24 ${b}x${h}`,sh:'hranol',u:'m',d:{b,h,gr:'C24'},min:0}));
  [[120,200],[120,240],[140,240],[140,280],[160,320],[200,400]].forEach(([b,h])=>add('rez','RZ',{n:`BSH GL24h ${b}×${h}`,hu:`BSH GL24h ${b}x${h}`,sh:'hranol',u:'m',d:{b,h,gr:'GL24h'},min:0}));
  [[30,50,'Strešná lata'],[40,60,'Strešná lata'],[50,50,'Kontralata'],[24,100,'Doska']].forEach(([b,h,t])=>add('rez','RZ',{n:`${t} ${b}×${h}`,hu:`${t} ${b}x${h}`,sh:'hranol',u:'m',d:{b,h,gr:'S10'},min:0}));
  [[80,160],[100,200],[120,240],[160,160]].forEach(([b,h])=>add('rez','RZ',{n:`DUO C24 ${b}×${h}`,hu:`DUO C24 ${b}x${h}`,sh:'hranol',u:'m',d:{b,h,gr:'C24',typ:'duo'},min:0}));
  [[100,160],[120,200],[140,140]].forEach(([b,h])=>add('rez','RZ',{n:`Rezivo S10 ${b}×${h}`,hu:`Fűrészáru S10 ${b}x${h}`,sh:'hranol',u:'m',d:{b,h,gr:'S10',typ:'rez'},min:0}));
  [12,15,18,22].forEach(t=>add('rez','RZ',{n:`OSB/3 ${t} mm`,hu:`OSB/3 ${t} mm`,sh:'hranol',u:'m2',d:{t,gr:'OSB/3',typ:'osb'},min:0}));
  [18,21].forEach(t=>add('rez','RZ',{n:`Preglejka brezová ${t} mm`,hu:`Rétegelt lemez ${t} mm`,sh:'hranol',u:'m2',d:{t,gr:'brezová',typ:'pregl'},min:0}));
  add('dop','DP',{xl:'Chemické lepidlo',n:'Chemické lepidlo (kartuša)',hu:'Vegyi rögzítés',sh:'kartusa',d:{}});
  add('dop','DP',{xl:'Plyn',n:'Plyn do klincovačky',hu:'Gázpatron',sh:'plyn',d:{}});
  return L}

// ---------- dáta ----------
const KID='skl-katalog';
function cat(){const o=S.items[KID];return o&&Array.isArray(o.items)?o.items:SEED||(SEED=seed())}let SEED=null;
const byCode=c=>cat().find(x=>x.c===c);
const akey=s=>norm(s).replace(/ø/g,'').replace(/[^a-z0-9]/g,'');
function findItem(name){if(!name)return null;const n=norm(name);const L=cat();const k=akey(name);return L.find(x=>norm(x.xl)===n)||L.find(x=>norm(x.n)===n)||L.find(x=>norm(x.hu)===n)||L.find(x=>norm(x.c)===n)||(k?L.find(x=>akey(x.xl)===k||akey(x.n)===k||akey(x.hu)===k):null)||null}
const moves=()=>Object.entries(S.items).filter(([,v])=>v&&v.kind==='smov').map(([id,v])=>({...v,id})).sort((a,b)=>String(b.at).localeCompare(String(a.at)));
function stock(){const m={};moves().forEach(x=>{m[x.c]=(m[x.c]||0)+sign(x.t,+x.q||0)});return m}
const projs=()=>Object.entries(S.items).filter(([,v])=>v&&v.kind==='proj'&&v.typ!=='cp'&&v.no&&v.ws!=='private').map(([id,v])=>({...v,id})).sort((a,b)=>String(b.no).localeCompare(String(a.no)));
const bomId=pid=>'pbom-'+pid;
const bom=pid=>S.items[bomId(pid)]||null;
// čo projekt potrebuje: detaily × počet + položky navyše + rezivo (v metroch)
function need(b){const m={},miss=[];if(!b)return {m,miss};
  (b.det||[]).forEach(d=>(d.it||[]).forEach(i=>{const q=(+d.n||0)*(+i.q||0);if(!q)return;if(i.c&&byCode(i.c))m[i.c]=(m[i.c]||0)+q;else miss.push({name:i.name||i.c,q,sym:d.s})}));
  (b.extra||[]).forEach(i=>{const q=+i.q||0;if(!q)return;if(i.c&&byCode(i.c))m[i.c]=(m[i.c]||0)+q;else miss.push({name:i.name||i.c,q})});
  (b.tim||[]).forEach(t=>{const it=timberItem(t);const q=(+t.n||0)*(+t.l||0)/1000;if(!q)return;if(it)m[it.c]=(m[it.c]||0)+q;else miss.push({name:`rezivo ${t.b}×${t.h}`,q,u:'m'})});
  return {m,miss}}
function timberItem(t){const L=cat().filter(x=>x.cat==='rez');return L.find(x=>x.d&&+x.d.b===+t.b&&+x.d.h===+t.h&&(!t.gr||!x.d.gr||norm(x.d.gr)===norm(t.gr)))||L.find(x=>x.d&&+x.d.b===+t.b&&+x.d.h===+t.h)||null}
// koľko už bolo na projekt vydané (výdaj − vrátenie)
function issued(pid){const m={};moves().forEach(x=>{if(x.proj!==pid)return;if(x.t==='out')m[x.c]=(m[x.c]||0)+(+x.q||0);else if(x.t==='ret')m[x.c]=(m[x.c]||0)-(+x.q||0)});return m}
// rezervované = čo projekty ešte potrebujú a zatiaľ nebolo vydané
function reserved(){const r={};projs().forEach(p=>{const b=bom(p.id);if(!b||b.closed)return;const {m}=need(b),is=issued(p.id);for(const c in m){const left=m[c]-(is[c]||0);if(left>0)r[c]=(r[c]||0)+left}});return r}
const unit=it=>UNITS[(it||{}).u]||'ks';
const qfmt=(q,it)=>N(q,unit(it)==='m'?1:0)+' '+unit(it);
function saveCat(items,sv){const o=S.items[KID];save(KID,{kind:'skat',items,sv:sv||(o&&o.sv)||2,upd:new Date().toISOString()})}
function addMove(o){const id='mv-'+uid();save(id,{kind:'smov',at:new Date().toISOString(),by:me().login,byn:me().name||me().login,...o});return id}

// ---------- pomocné UI ----------
const ICO={kov:'<path d="M4 20V8h6v6h10v6z"/>',spoj:'<path d="M12 3v14M9 3h6M10 17l2 4 2-4"/>',kot:'<path d="M12 2v16M8 6h8M8 18h8M10 22h4"/>',pod:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>',rez:'<path d="M3 8l9-4 9 4-9 4zM3 8v8l9 4 9-4V8M12 12v8"/>',dop:'<path d="M8 3h8v4l-2 2v12h-4V9L8 7z"/>'};
const ico=c=>`<svg class="sk-ci" viewBox="0 0 24 24">${ICO[c]||ICO.dop}</svg>`;
function dd(id,label,val,opts,on){const cur=(opts.find(o=>o[0]===val)||opts[0]||['',''])[1];const op=window._skDD===id;
  return `<div class="sk-dd${op?' op':''}${val?' on':''}"><button type="button" onclick="event.stopPropagation();window._skDD=window._skDD==='${id}'?null:'${id}';render()"><span>${label}</span><b>${E(cur)}</b><svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5"/></svg></button>
   ${op?`<div class="sk-ddm" onclick="event.stopPropagation()">${opts.map(([k,n])=>`<button type="button" class="${k===val?'on':''}" onclick="window._skDD=null;${on.replace(/\$V/g,`'${String(k).replace(/'/g,"\\'")}'`)}">${E(n)}${k===val?'<i>✓</i>':''}</button>`).join('')}</div>`:''}</div>`}
document.addEventListener('click',()=>{if(window._skDD){window._skDD=null;render()}});

// ---------- hlavný pohľad ----------
const TABS=[['prehlad','Prehľad'],['katalog','Materiál'],['vypisy','Zákazky'],['pohyby','Pohyby'],['inventura','Inventúra'],['db','Databáza']];
let SEEDED=false;
window.vSklad=function(){const T=S.skT||'prehlad';
  // doplnenie nových druhov materiálu do existujúceho katalógu (DUO/TRIO, rezivo, OSB, preglejka) – raz
  {const o=S.items[KID];if(o&&Array.isArray(o.items)&&!(o.sv>=2)&&canCat()&&!SEEDED){SEEDED=true;setTimeout(()=>{const L=o.items.slice(),have=new Set(L.map(x=>norm(x.n)));seed().filter(x=>x.cat==='rez'&&x.d&&['duo','rez','osb','pregl'].includes(x.d.typ)&&!have.has(norm(x.n))).forEach(x=>{L.push({...x,c:nextCode('RZ',L)})});saveCat(L,2)},400)}}if(!SEEDED&&!S.items[KID]&&canCat()&&window.AUTH&&AUTH.ok&&Object.keys(S.items).length){SEEDED=true;setTimeout(()=>{if(!S.items[KID])saveCat(seed())},400)}
  if(S.skP&&T==='vypisy')return wrap(T,vBom(S.skP));
  return wrap(T,T==='katalog'?vCat():T==='db'?vDb():T==='vypisy'?vBoms():T==='pohyby'?vMoves():T==='inventura'?vInv():vHome())};
function wrap(T,body){const acts=canEdit()?`<button class="btn" onclick="SKLD.move('in')">+ Príjem</button><button class="btn" onclick="SKLD.move('out')">− Výdaj</button>`:'';
  return `<div class="sk"><div class="sk-hd"><div><h1>Sklad</h1></div><div class="sk-ha">${acts}</div></div>
   <div class="sk-tabs">${TABS.map(([k,n])=>`<button class="${T===k?'on':''}" onclick="S.skT='${k}';S.skP=null;render()">${n}</button>`).join('')}</div>${body}</div>`}

// ---------- prehľad ----------
const vyrOf=pid=>{let r=null;for(const v of Object.values(S.items))if(v&&v.kind==='vyr'&&v.pid===pid&&!v.done){if(!r||(v.date||'9')<(r.date||'9'))r=v}return r};
const bomState=(pid,st)=>{const b=bom(pid);if(!b)return {k:'none',n:0};const {m}=need(b),is=issued(pid);let left=0,miss=0;for(const c in m){const l=m[c]-(is[c]||0);if(l>0.0001){left++;if((st[c]||0)<l)miss++}}return {k:b.closed?'closed':!left?'done':miss?'miss':Object.keys(is).length?'part':'ready',n:miss,left}};
const BST={none:['bez výpisu','mut'],ready:['materiál je na sklade','ok'],part:['čiastočne vydané','warn'],miss:['chýba','bad'],done:['vydané','ok'],closed:['uzavretý','mut']};
const ddm=d=>{if(!d)return '';const x=new Date(d+'T12:00');return `${x.getDate()}. ${x.getMonth()+1}.`};
const DNS=['ne','po','ut','st','št','pi','so'];
function vHome(){const L=cat(),st=stock(),rs=reserved();const low=L.filter(x=>{const f=(st[x.c]||0)-(rs[x.c]||0);return x.min?f<x.min:f<0}).sort((a,b)=>((st[a.c]||0)-(rs[a.c]||0))-((st[b.c]||0)-(rs[b.c]||0)));
  const T=new Date().toISOString().slice(0,10);const lim=new Date(Date.now()+21*864e5).toISOString().slice(0,10);
  const V=Object.values(S.items).filter(v=>v&&v.kind==='vyr'&&!v.done&&v.pid&&S.items[v.pid]&&((v.date&&v.date<=lim)||(!v.date))).sort((a,b)=>(a.date?0:1)-(b.date?0:1)||String(a.date||a.month||'').localeCompare(String(b.date||b.month||'')));
  const seen=new Set(),prod=V.filter(v=>!seen.has(v.pid)&&seen.add(v.pid)).slice(0,14);
  const mv=moves().slice(0,8);const mo=moves().filter(x=>String(x.at).slice(0,7)===T.slice(0,7)).length;
  const kpi=(n,l,cls,fn)=>`<button class="sk2k" onclick="${fn}"><b class="${cls||''}">${n}</b><span>${l}</span></button>`;
  return `<div class="sk2kp">${kpi(prod.length,'zákaziek na výrobu','','S.skT=\'vypisy\';render()')}${kpi(low.length,'treba doobjednať',low.length?'bad':'','S.skT=\'katalog\';S.skLow=true;S.skQ=\'\';render()')}${kpi(L.length,'položiek v katalógu','','S.skT=\'katalog\';S.skLow=false;render()')}${kpi(mo,'pohybov tento mesiac','','S.skT=\'pohyby\';render()')}</div>
   <div class="sk2g"><section class="sk2c"><header><h3>Na výrobu</h3><span>zákazky z plánu výroby a stav ich materiálu</span></header>
     ${prod.length?prod.map(v=>{const p={...S.items[v.pid],id:v.pid},bs=bomState(v.pid,st),late=v.date&&v.date<T;const d=v.date?new Date(v.date+'T12:00'):null;
       return `<button class="sk2r" onclick="SKLD.openBom('${v.pid}')"><span class="sk2d${late?' late':''}">${d?`<b>${ddm(v.date)}</b><small>${DNS[d.getDay()]}</small>`:`<b>—</b><small>zásobník</small>`}</span><span class="sk2n"><b>${E(pnm(p))}</b><small>${E(p.no)}${v.area?' · '+E(v.area)+' m²':''}</small></span><i class="sk2s ${BST[bs.k][1]}">${bs.k==='miss'?`chýba ${bs.n} ${bs.n===1?'položka':bs.n<5?'položky':'položiek'}`:BST[bs.k][0]}</i></button>`}).join(''):'<p class="sk2e">Vo výrobe nie je nič naplánované na najbližšie 3 týždne.</p>'}
   </section>
   <div class="sk2col"><section class="sk2c"><header><h3>Doobjednať</h3><span>${low.length?low.length+' '+(low.length===1?'položka':low.length<5?'položky':'položiek'):''}</span>${low.length?`<button class="btn sm" onclick="SKLD.order()">Zoznam na objednávku</button>`:''}</header>
     ${low.length?low.slice(0,10).map(x=>{const fr=(st[x.c]||0)-(rs[x.c]||0);return `<button class="sk2r sm" onclick="SKLD.item('${x.c}')"><span class="sk2i">${icoImg(x,'sm')}</span><span class="sk2n"><b>${E(x.n)}</b><small>${x.c}${x.min?' · minimum '+qfmt(x.min,x):rs[x.c]?' · rezervované '+qfmt(rs[x.c],x):''}</small></span><span class="sk2q ${fr<0?'bad':'warn'}">${qfmt(fr,x)}</span></button>`}).join('')+(low.length>10?`<button class="sk2more" onclick="S.skT='katalog';S.skLow=true;render()">Všetkých ${low.length} ›</button>`:''):'<p class="sk2e">Všetko je nad minimom.</p>'}</section>
    <section class="sk2c"><header><h3>Posledné pohyby</h3><button class="sk2more in" onclick="S.skT='pohyby';render()">Všetky ›</button></header>
     ${mv.length?mv.map(x=>{const it=byCode(x.c)||{n:x.c};const q=sign(x.t,+x.q||0);const pr=x.proj&&S.items[x.proj];return `<div class="sk2r sm nob"><i class="sk2t t-${x.t}">${TYPES[x.t]?TYPES[x.t][1]:''}</i><span class="sk2n"><b>${E(it.n)}</b><small>${E(dt(x.at))}${pr?' · '+E(pr.no):''}${x.note?' · '+E(x.note):''}</small></span><span class="sk2q ${q<0?'neg':'pos'}">${q>0?'+':''}${qfmt(q,it)}</span></div>`}).join(''):'<p class="sk2e">Zatiaľ žiadne pohyby.</p>'}</section></div></div>`}
function orderDlg(){const L=cat(),st=stock(),rs=reserved();const low=L.filter(x=>{const f=(st[x.c]||0)-(rs[x.c]||0);return x.min?f<x.min:f<0});
  const rows=low.map(x=>{const f=(st[x.c]||0)-(rs[x.c]||0);const q=Math.max(0,(x.min||0)-f);return [x.c,x.n,q,unit(x)]});
  const txt=rows.map(r=>`${r[0]}\t${r[1]}\t${N(r[2],r[3]==='m'?1:0)} ${r[3]}`).join('\n');
  modal(`<h2>Zoznam na objednávku</h2><p class="dim">Množstvo doplní zásobu na minimum, vrátane materiálu rezervovaného na zákazky.</p><div class="sk2ol">${rows.map(r=>`<div><span>${E(r[0])}</span><b>${E(r[1])}</b><em>${N(r[2],r[3]==='m'?1:0)} ${E(r[3])}</em></div>`).join('')}</div>
    <div class="mfoot"><div></div><div style="display:flex;gap:8px"><button class="btn" onclick="closeModal()">Zavrieť</button><button class="btn p" id="sk2cp">Skopírovať</button></div></div>`);
  document.getElementById('sk2cp').onclick=()=>{navigator.clipboard.writeText(txt).then(()=>toast('Skopírované – vlož do e-mailu alebo Excelu'),()=>toast('Kopírovanie zlyhalo'))}}
const pnm=p=>{const n=String((window.PJ&&PJ.util&&PJ.util.fname?PJ.util.fname(p):p.name)||''),no=String(p.no||'');return (n.startsWith(no)?n.slice(no.length):n).replace(/^[\s_\-–]+/,'').replace(/_/g,' ')||no};
function mvRow(x){const it=byCode(x.c)||{n:x.c};const p=x.proj&&S.items[x.proj];const q=sign(x.t,+x.q||0);
  return `<div class="sk-tr sk-mv"><span class="sk-mt t-${x.t}">${TYPES[x.t]?TYPES[x.t][0]:x.t}</span><span class="sk-nm"><a href="#" class="sk-ln" onclick="event.preventDefault();SKLD.item('${E(x.c)}')">${E(it.n)}</a>${p?` <small>· <a href="#" class="sk-ln" title="Otvoriť projekt" onclick="event.preventDefault();S.proj='${E(x.proj)}';go('projekty')">${E(p.no)}</a></small>`:''}${x.note?` <small>· ${E(x.note)}</small>`:''}</span><span class="sk-q ${q<0?'neg':'pos'}">${q>0?'+':''}${qfmt(q,it)}</span><span class="sk-min">${E(dt(x.at))} · ${E(x.byn||x.by||'')}</span></div>`}

// ---------- katalóg ----------
// podkapitoly v kategórii podľa druhu prvku
const SUBN={uholnik:'Uholníky',strmen:'Strmene',pas:'Pásy',spojka:'Spojky',patka:'Pätky stĺpov',styc:'Styčníkové dosky',skoba:'Skoby',bulldog:'Hmoždíky Bulldog',vrut:'Vruty',vgz:'Celozávitové vruty',klinec:'Klince',sponka:'Sponky',kolik:'Kolíky',
  kotva:'Kotvy',skrutka:'Skrutky',tyc:'Závitové tyče',betvrut:'Skrutky do betónu',hmozd:'Hmoždinky',matica:'Matice',podlozka:'Podložky',kartusa:'Chémia',plyn:'Plyn',
  kvh:'KVH',rez:'Rezivo, laty, dosky',bsh:'BSH',duo:'DUO / TRIO',osb:'OSB',pregl:'Preglejka'};
const subOf=x=>x.sh==='hranol'?rezTyp(x):(x.sh||'_');const subName=k=>SUBN[k]||'Ostatné';
function subs(C){const m={};cat().filter(x=>x.cat===C).forEach(x=>{const k=subOf(x);m[k]=(m[k]||0)+1});const ord=Object.keys(SUBN);return Object.entries(m).sort((a,b)=>(ord.indexOf(a[0])+1||99)-(ord.indexOf(b[0])+1||99))}
function vCat(){const C=S.skC||'kov',q=norm(S.skQ||''),st=stock(),rs=reserved();
  const SB=subs(C),sb=SB.some(([k])=>k===S.skS)?S.skS:'';const _st=S.skLow?stock():{},_rs=S.skLow?reserved():{};const L=cat().filter(x=>(S.skLow?(()=>{const f=(_st[x.c]||0)-(_rs[x.c]||0);return x.min?f<x.min:f<0})():q?norm(x.c+' '+x.n+' '+(x.hu||'')+' '+(x.xl||'')).includes(q):x.cat===C&&(!sb||subOf(x)===sb)));
  const lowChip=S.skLow?`<div class="sk-lowc">Zobrazené: len položky pod minimom (${L.length}) <button onclick="S.skLow=false;render()">✕ Zrušiť</button></div>`:'';
  return `<div class="sk-cat"><div class="sk-cats"><input class="sk-q" placeholder="Hľadať kód alebo názov…" value="${E(S.skQ||'')}" oninput="S.skQ=this.value;clearTimeout(window._skq);window._skq=setTimeout(()=>{render();const i=document.querySelector('.sk-q');if(i){i.focus();i.setSelectionRange(i.value.length,i.value.length)}},220)">
     ${CATS.map(([k,n,s])=>`<button class="${!q&&!S.skLow&&C===k?'on':''}" onclick="S.skC='${k}';S.skS='';S.skQ='';S.skLow=false;render()">${ico(k)}<span><b>${n}</b><small>${cat().filter(x=>x.cat===k).length} položiek</small></span></button>${!q&&C===k&&SB.length>1?`<div class="sk-subs"><button class="${!sb?'on':''}" onclick="S.skS='';render()">Všetko</button>${SB.map(([kk,nn])=>`<button class="${sb===kk?'on':''}" onclick="S.skS='${kk}';render()">${E(subName(kk))}<i>${nn}</i></button>`).join('')}</div>`:''}`).join('')}
     ${canCat()?`<button class="sk-addc" onclick="SKLD.add('${C}')">+ Pridať: ${E((CATS.find(c=>c[0]===C)||[0,''])[1])}</button><label class="sk-addc" title="zoznam skladu z účtovníctva (.xls) – program potom vypisuje len to, čo na sklade vedieme">Načítať sortiment skladu (.xls)<input type="file" accept=".xls" hidden onchange="SKLD.impSort(this.files[0]);this.value=''"></label>`:''}</div>
    <section class="sk-tab">${lowChip}<div class="sk-th sk-ci2"><span></span><span>Kód</span><span>Názov</span><span class="r">Na sklade</span><span class="r">Rezervované</span><span class="r">Voľné</span></div>
     ${L.map(x=>{const s=st[x.c]||0,r=rs[x.c]||0,f=s-r;return `<button class="sk-row sk-ci2" onclick="SKLD.item('${x.c}')"><span>${icoImg(x)}</span><span class="sk-code">${x.c}</span><span class="sk-nm"><b>${E(x.n)}</b>${x.loc?`<small>${E(x.loc)}</small>`:''}</span><span class="r">${qfmt(s,x)}</span><span class="r dim">${r?qfmt(r,x):'–'}</span><span class="r"><b class="${f<0?'bad':x.min&&f<x.min?'warn':''}">${qfmt(f,x)}</b></span></button>`}).join('')||'<p class="dim sk-empty">Nič sa nenašlo.</p>'}</section></div>`}

// ---------- databáza: všetky bežné prvky v štandardných rozmeroch; hviezdička = firemný štandard (obľúbené) → položka je v Materiáli ----------
const DX=(o,k,v)=>o.flatMap(a=>v.map(x=>({...a,[k]:x})));const DR=(k,v)=>v.map(x=>({[k]:x}));
const DBS={'vrut-tanier':DX(DX([{}],'d',[6,8,10,12]),'l',[60,80,100,120,140,160,180,200,220,240,260,280,300,350,400]).filter(o=>o.l>=o.d*8),
  'vrut-zapust':DX(DX([{}],'d',[4,4.5,5,6,8]),'l',[30,40,50,60,70,80,100,120,140,160,200,240]).filter(o=>o.l>=o.d*6&&o.l<=o.d*40),
  'vrut-hex':DX(DX([{}],'d',[8,10,12]),'l',[60,80,100,120,140,160,180,200,240]),
  vgz:DX(DX([{}],'d',[7,9,11,13]),'l',[100,140,180,220,260,300,340,380,430,480,530,600]).filter(o=>o.l>=o.d*14),
  'klinec-konvex':DX(DX([{}],'d',[4,6]),'l',[35,40,50,60,75,100]).filter(o=>o.d===4?o.l<=75:o.l>=60),
  'klinec-hladky':DX(DX([{}],'d',[2.8,3.1,3.4]),'l',[50,63,75,90]),
  sponka:DX(DX([{}],'w',[10.6,12]),'l',[25,32,40,50]),
  kolik:DX(DX([{}],'d',[8,10,12,16,20,24]),'l',[80,100,120,140,160,180,200,240,280,320]).filter(o=>o.l>=o.d*6),
  skrutka:DX(DX([{}],'M',[8,10,12,16,20,24]),'l',[40,60,80,100,120,140,160,180,200,220,240,260,280,300]).filter(o=>o.l>=o.M*3),
  'skrutka-vratova':DX(DX([{}],'M',[8,10,12,16]),'l',[60,80,100,120,140,160,180,200,240]),
  kotva:DX(DX([{}],'M',[8,10,12,16,20]),'l',[75,100,120,140,160,180,220,250,300]).filter(o=>o.l>=o.M*7),
  'kotva-chem':DX(DX([{}],'M',[8,10,12,16,20,24]),'l',[110,130,160,190,220,260,300]),
  betvrut:DX(DX([{}],'d',[7.5,10,12,14]),'l',[60,80,100,120,150,200,250,300]),
  tyc:DX(DX([{}],'M',[6,8,10,12,14,16,20,24]),'l',[1000,2000,3000]),
  hmozd:DR('M',[6,8,10,12,16]),'hmozd-plast':DX(DX([{}],'d',[8,10,14]),'l',[60,80,100,120,140,160,200]),
  matica:DR('M',[6,8,10,12,14,16,20,24,27,30]),'matica-spoj':DR('M',[8,10,12,16,20,24]).map(o=>({...o,l:o.M*3})),'matica-samo':DR('M',[6,8,10,12,16,20]),'matica-krid':DR('M',[6,8,10,12]),'matica-kup':DR('M',[8,10,12,16]),
  podlozka:DR('M',[6,8,10,12,14,16,20,24,27,30]),'podlozka-big':DR('M',[6,8,10,12,16,20,24]),'podlozka-stv':DR('M',[10,12,16,20,24]),'podlozka-per':DR('M',[6,8,10,12,16,20]),
  bulldog:DR('d',[50,62,75,95,117]),
  uholnik:[[40,40,40],[50,50,35],[60,60,45],[70,70,55],[90,90,65],[105,105,90],[120,120,90],[150,150,65]].map(([a,b,w])=>({a,b,w})),
  'uholnik-rib':[[70,70,55],[90,90,65],[105,105,90],[150,150,90],[170,170,90]].map(([a,b,w])=>({a,b,w})),
  strmen:[[40,110],[46,138],[50,135],[60,100],[60,120],[60,160],[70,125],[80,120],[80,150],[80,180],[100,140],[100,160],[100,200],[120,160],[120,200],[140,180],[140,200],[160,200],[160,240],[200,200],[200,240]].map(([b,h])=>({b,h})),
  'strmen-in':[[60,120],[80,150],[100,140],[100,200],[120,200],[140,200],[160,200],[200,240]].map(([b,h])=>({b,h})),
  pas:DX(DX([{}],'w',[20,25,40,60,80]),'l',[300,500,1000,10000,25000]),
  spojka:[[170,32],[210,32],[250,35],[290,35],[330,35]].map(([l,w])=>({l,w})),
  patka:DR('b',[70,90,100,120,140,160,200]),
  styc:[[52,104],[76,152],[102,152],[127,229],[152,254]].map(([w,l])=>({w,l})),
  skoba:DX(DX([{}],'d',[8,10,12]),'l',[150,200,250,300,400]),
  hranol:[[40,60],[60,80],[60,100],[60,120],[60,140],[60,160],[60,180],[60,200],[60,220],[60,240],[80,80],[80,100],[80,120],[80,140],[80,160],[80,180],[80,200],[80,220],[80,240],[100,100],[100,120],[100,140],[100,160],[100,200],[100,240],[120,120],[120,140],[120,160],[120,200],[120,240],[140,140],[140,160],[140,200],[140,240],[160,160],[160,200],[160,240],[200,200]].map(([b,h])=>({b,h,gr:'C24'})),
  rezivo:[[25,100],[25,150],[30,50],[40,60],[50,50],[50,80],[50,100],[50,150],[60,80],[60,120],[60,160],[80,80],[80,160],[100,100],[100,160],[100,200],[120,120],[120,200],[140,140],[160,160]].map(([b,h])=>({b,h,gr:'S10'})),
  bsh:[[80,160],[100,200],[100,240],[120,200],[120,240],[120,280],[140,240],[140,280],[140,320],[160,240],[160,320],[160,360],[180,360],[200,200],[200,400],[200,480],[240,480]].map(([b,h])=>({b,h,gr:'GL24h'})),
  duo:[[80,120],[80,160],[80,200],[100,160],[100,200],[100,240],[120,200],[120,240],[140,200],[160,160],[160,200],[200,200],[200,240]].map(([b,h])=>({b,h,gr:'C24'})),
  osb:DR('t',[8,10,12,15,18,22,25]).map(o=>({...o,gr:'OSB/3'})),pregl:DR('t',[6,9,12,15,18,21,24,27]).map(o=>({...o,gr:'brezová'})),kartusa:[{}],plyn:[{}]};
let DBC=null;function dbAll(){if(DBC)return DBC;DBC=[];LIB.forEach(t=>{const [kat,k,label,sh,def,fields,nm]=t;(DBS[k]||[{}]).forEach(o=>{const d={...def,...o};const n=nm(d);DBC.push({k,n,cat:kat,sh,d,u:kat==='rez'?(d.typ==='osb'||d.typ==='pregl'?'m2':'m'):'ks',t:label})})});return DBC}
function dbFav(){const m=new Map();cat().forEach(x=>m.set(norm(x.n),x));return m}
function dbUsed(c){if(moves().some(m=>m.c===c))return 'má pohyby v sklade';const re=new RegExp('"'+c.replace(/[-]/g,'\\-')+'"');return Object.values(S.items).some(v=>v&&v.kind==='pbom'&&re.test(JSON.stringify(v)))?'je vo výpise projektu':''}
function dbToggle(i){if(!canCat()){toast('Firemný štandard môže meniť len správca skladu');return}const x=dbAll()[i];if(!x)return;const F=dbFav(),ex=F.get(norm(x.n)),L=cat().slice();
  if(ex){const why=dbUsed(ex.c);if(why){toast(`${ex.c} sa nedá odobrať – ${why}`);return}saveCat(L.filter(y=>y.c!==ex.c));toast('Odobraté z firemného štandardu')}
  else{const pre=x.cat==='pod'?(x.sh==='matica'?'MT':'PD'):PRE[x.cat];L.push({c:nextCode(pre,L),n:x.n,cat:x.cat,u:x.u,sh:x.sh,d:x.d,min:0});saveCat(L);toast('Pridané do firemného štandardu (Materiál)')}
  render()}
function vDb(){const all=dbAll(),F=dbFav(),C=S.skDC||'kov',q=norm(S.skDQ||''),fl=S.skDF||'all';
  const inC=all.map((x,i)=>({x,i})).filter(o=>o.x.cat===C);const subOfD=x=>x.sh==='hranol'?x.d.typ:x.sh;const SBm={};inC.forEach(o=>{const k=subOfD(o.x);SBm[k]=(SBm[k]||0)+1});const ord=Object.keys(SUBN);const SB=Object.entries(SBm).sort((a,b)=>(ord.indexOf(a[0])+1||99)-(ord.indexOf(b[0])+1||99));
  const sb=SB.some(([k])=>k===S.skDS)?S.skDS:'';
  const L=(q?all.map((x,i)=>({x,i})).filter(o=>norm(o.x.n+' '+o.x.t).includes(q)):inC.filter(o=>!sb||subOfD(o.x)===sb)).filter(o=>fl==='all'||(fl==='fav')===F.has(norm(o.x.n)));
  const nF=all.filter(x=>F.has(norm(x.n))).length,MAX=400;
  return `<div class="sk-cat"><div class="sk-cats"><input class="sk-q sk-dq" placeholder="Hľadať v databáze (napr. THT 8, M12, strmeň 100)…" value="${E(S.skDQ||'')}" oninput="S.skDQ=this.value;clearTimeout(window._skq);window._skq=setTimeout(()=>{render();const i=document.querySelector('.sk-dq');if(i){i.focus();i.setSelectionRange(i.value.length,i.value.length)}},220)">
     ${CATS.map(([k,n])=>`<button class="${!q&&C===k?'on':''}" onclick="S.skDC='${k}';S.skDS='';S.skDQ='';render()">${ico(k)}<span><b>${n}</b><small>${all.filter(x=>x.cat===k).length} v databáze · ${all.filter(x=>x.cat===k&&F.has(norm(x.n))).length} ★</small></span></button>${!q&&C===k&&SB.length>1?`<div class="sk-subs"><button class="${!sb?'on':''}" onclick="S.skDS='';render()">Všetko</button>${SB.map(([kk,nn])=>`<button class="${sb===kk?'on':''}" onclick="S.skDS='${kk}';render()">${E(subName(kk))}<i>${nn}</i></button>`).join('')}</div>`:''}`).join('')}</div>
    <section><div class="sk-dbh"><div class="sk-seg">${[['all','Všetko'],['fav','★ Firemný štandard'],['no','Neoznačené']].map(([k,n])=>`<button class="${fl===k?'on':''}" onclick="S.skDF='${k}';render()">${n}</button>`).join('')}</div><span class="dim">${L.length} položiek · vo firemnom štandarde ${nF}</span></div>
     <div class="sk-tab"><div class="sk-th sk-dbr"><span></span><span>Názov</span><span>Typ</span><span class="r">Kód v sklade</span><span></span></div>
     ${L.slice(0,MAX).map(({x,i})=>{const f=F.get(norm(x.n));return `<div class="sk-row sk-dbr${f?' fav':''}"><span>${icoImg(x)}</span><span class="sk-nm"><b>${E(x.n)}</b></span><span class="dim sk-dbt">${E(x.t)}</span><span class="r sk-code">${f?f.c:''}</span><span class="r"><button class="sk-star${f?' on':''}" title="${f?'Odobrať z firemného štandardu':'Pridať do firemného štandardu (zobrazí sa v Materiáli)'}" onclick="SKLD.dbT(${i})" ${canCat()?'':'disabled'}><svg viewBox="0 0 24 24"><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/></svg></button></span></div>`}).join('')||'<p class="dim sk-empty">Nič sa nenašlo.</p>'}
     ${L.length>MAX?`<p class="dim sk-empty">Zobrazených prvých ${MAX} – spresni hľadanie.</p>`:''}</div></section></div>`}

// ---------- detail položky ----------
function itemDlg(c){const x=byCode(c);if(!x)return;const st=stock(),rs=reserved(),s=st[c]||0,r=rs[c]||0;const mv=moves().filter(m=>m.c===c).slice(0,10);
  const dims=Object.entries(x.d||{}).filter(([k,v])=>v!==''&&v!=null&&!['chem','big','inner','rib','side'].includes(k)).map(([k,v])=>`${({d:'Ø',l:'dĺžka',M:'závit M',a:'rameno a',b:'šírka b',h:'výška h',w:'šírka',t:'hrúbka',gr:'trieda'})[k]||k} ${v}${typeof v==='number'&&k!=='M'?' mm':''}`).join(' · ');
  modal(`<div class="sk-it"><div class="sk-ith"><div><small class="sk-code">${x.c}</small><h2>${E(x.n)}</h2>${x.hu?`<p class="dim" data-notr>HU: ${E(x.hu)}</p>`:''}</div><button class="btn sm" onclick="closeModal()">Zavrieť</button></div>
   <div class="sk-itg"><div class="sk-3d" id="sk3d"><p class="dim">Načítavam 3D…</p></div>
    <div><div class="sk-kv"><div><span>Na sklade</span><b>${qfmt(s,x)}</b></div><div><span>Rezervované</span><b>${qfmt(r,x)}</b></div><div><span>Voľné</span><b class="${s-r<0?'bad':''}">${qfmt(s-r,x)}</b></div><div><span>Minimum</span><b>${x.min?qfmt(x.min,x):'–'}</b></div></div>
     <dl class="sk-dl">${dims?`<dt>Rozmery</dt><dd>${E(dims)}</dd>`:''}<dt>Kategória</dt><dd>${E((CATS.find(k=>k[0]===x.cat)||[0,''])[1])}</dd>${x.pack?`<dt>Balenie</dt><dd>${x.pack} ${unit(x)}</dd>`:''}${x.loc?`<dt>Umiestnenie</dt><dd>${E(x.loc)}</dd>`:''}${x.xl?`<dt>Názov v Exceli SP</dt><dd data-notr>${E(x.xl)}</dd>`:''}${x.sup?`<dt>Dodávateľ</dt><dd>${E(x.sup)}</dd>`:''}</dl>
     <div class="sk-ia">${canEdit()?`<button class="btn sm" onclick="SKLD.move('in','${c}')">+ Príjem</button><button class="btn sm" onclick="SKLD.move('out','${c}')">− Výdaj</button><button class="btn sm" onclick="SKLD.move('scrap','${c}')">Odpis</button>`:''}${canCat()?`<button class="btn sm" onclick="SKLD.edit('${c}')">Upraviť</button>`:''}</div></div></div>
   <h3 class="sk-h3">Posledné pohyby</h3>${mv.length?`<div class="sk-tl">${mv.map(mvRow).join('')}</div>`:'<p class="dim">Zatiaľ žiadne pohyby.</p>'}</div>`);
  setTimeout(()=>{const el=document.getElementById('sk3d');if(el&&window.SK3D)SK3D.item(el,x)},30)}

function editDlg(c){const x=c?byCode(c):{c:'',n:'',cat:S.skC||'kov',u:'ks',sh:'',d:{},min:0};if(!x)return;const d=x.d||{};
  modal(`<h2>${c?'Upraviť položku':'Nová položka'}</h2><form id="skf"><div class="fr"><div class="f" style="max-width:140px"><label>Kód</label><input name="c" value="${E(x.c)}" ${c?'disabled':''} placeholder="napr. KV-021" required></div><div class="f"><label>Názov</label><input name="n" value="${E(x.n)}" required></div></div>
   <div class="fr"><div class="f"><label>Názov po maďarsky</label><input name="hu" value="${E(x.hu||'')}"></div><div class="f"><label>Názov v Exceli SP / LNS (na import)</label><input name="xl" value="${E(x.xl||'')}"></div></div>
   <div class="fr"><div class="f"><label>Kategória</label><select name="cat">${CATS.map(([k,n])=>`<option value="${k}" ${x.cat===k?'selected':''}>${n}</option>`).join('')}</select></div><div class="f"><label>Jednotka</label><select name="u">${Object.entries(UNITS).map(([k,n])=>`<option value="${k}" ${x.u===k?'selected':''}>${n}</option>`).join('')}</select></div><div class="f"><label>Minimálna zásoba</label><input name="min" type="number" step="any" value="${x.min||0}"></div></div>
   <div class="fr"><div class="f"><label>Typ prvku (ikona a 3D)</label><select name="sh"><option value="">—</option>${LIB.map(t=>`<option value="${t[1]}" ${icoKey(x)===t[1]?'selected':''}>${E(t[2])}</option>`).join('')}</select></div>
    <div class="f"><label>Rozmery (napr. b=140 h=200 alebo d=8 l=120 alebo M=12 l=180)</label><input name="d" value="${E(Object.entries(d).map(([k,v])=>k+'='+v).join(' '))}"></div></div>
   <div class="fr"><div class="f"><label>Umiestnenie v sklade</label><input name="loc" value="${E(x.loc||'')}" placeholder="napr. regál B2"></div><div class="f"><label>Balenie (ks v balení)</label><input name="pack" type="number" value="${x.pack||''}"></div><div class="f"><label>Dodávateľ</label><input name="sup" value="${E(x.sup||'')}"></div></div>
   <div class="mfoot"><div></div><div style="display:flex;gap:8px"><button type="button" class="btn" onclick="closeModal()">Zrušiť</button><button class="btn p">Uložiť</button></div></div></form>`);
  const f=document.getElementById('skf');f.onsubmit=e=>{e.preventDefault();const code=(c||f.c.value).trim().toUpperCase();if(!c&&byCode(code)){toast('Tento kód už existuje');return}
    const dd={};String(f.d.value).split(/[\s,;]+/).forEach(p=>{const m=p.match(/^(\w+)=(.+)$/);if(m)dd[m[1]]=isNaN(+m[2])?m[2]:+m[2]});
    const lt=LIB.find(t=>t[1]===f.sh.value);if(lt){if(lt[4].v)dd.v=lt[4].v;else delete dd.v;['big','chem','rib','inner','typ'].forEach(k=>{if(lt[4][k])dd[k]=lt[4][k];else delete dd[k]})}
    const o={...x,c:code,n:f.n.value.trim(),hu:f.hu.value.trim(),xl:f.xl.value.trim(),cat:f.cat.value,u:f.u.value,min:+f.min.value||0,sh:lt?lt[3]:'',d:dd,loc:f.loc.value.trim(),pack:+f.pack.value||0,sup:f.sup.value.trim()};
    const L=cat().slice();const i=L.findIndex(y=>y.c===code);if(i>=0)L[i]=o;else L.push(o);saveCat(L);closeModal();toast('Uložené')}}

// ---------- pridať prvky (z knižnice typov) ----------
const PRE={kov:'KV',spoj:'SP',kot:'KT',rez:'RZ',dop:'DP'};
function nextCode(pre,L){let n=0;L.forEach(x=>{const m=String(x.c).match(new RegExp('^'+pre+'-(\\d+)$'));if(m)n=Math.max(n,+m[1])});return pre+'-'+String(n+1).padStart(3,'0')}
let ADDK='',ADDQ='';
function addDlg(k0){if(!canCat()){toast('Katalóg môže meniť len správca skladu');return}if(k0!==undefined)ADDK=k0||'';const q=norm(ADDQ),KN=(CATS.find(c=>c[0]===ADDK)||[0,''])[1];
  const groups=CATS.filter(([k])=>!ADDK||k===ADDK).map(([k,n])=>[k,n,LIB.filter(t=>t[0]===k&&(!q||norm(t[2]).includes(q)))]).filter(g=>g[2].length);
  modal(`<div class="sk-add"><div class="sk-ith"><div><h2>Pridať prvky${KN?': '+E(KN):' do katalógu'}</h2><p class="dim">Vyber typ prvku – potom zadáš rozmery. Viac dĺžok naraz oddeľ čiarkou.${ADDK?` <a href="#" onclick="SKLD.add('');return false">Zobraziť všetky typy</a>`:''}</p></div><button class="btn sm" onclick="closeModal()">Zavrieť</button></div>
   <input class="sk-q" placeholder="Hľadať typ (vrut, matica, kotva, strmeň…)" value="${E(ADDQ)}" oninput="SKLD._aq(this.value)">
   <div id="skag">${groups.map(([k,n,L])=>`${ADDK?'':`<div class="sk-agh">${n}</div>`}<div class="sk-ag">${L.map(t=>`<button onclick="SKLD.addType('${t[1]}')">${libIco(t)}<span>${E(t[2])}</span></button>`).join('')}</div>`).join('')||'<p class="dim">Nič sa nenašlo.</p>'}</div>
   <div class="sk-agf"><button class="hlink" onclick="SKLD.edit()">alebo pridať vlastnú položku ručne ›</button></button></div>`)}
function addTypeDlg(key){const t=LIB.find(x=>x[1]===key);if(!t)return;const [kat,k,label,sh,def,fields,nm,multi]=t;
  const fld=f=>{const [lab,u]=FL[f];const dv=def[f]!=null?def[f]:'';return `<div class="f"><label>${lab}${u?' ['+u+']':''}${multi&&f==='l'?' – viac hodnôt oddeľ čiarkou':''}${f==='M'?' – aj viac, napr. 10, 12, 16':''}</label><input name="${f}" value="${E(String(dv))}" ${f==='gr'?'':'inputmode="decimal"'} oninput="SKLD._prev()"></div>`};
  modal(`<div class="sk-add"><div class="sk-ith"><div style="display:flex;gap:14px;align-items:center">${libIco(t,"sk-aico")}<div><small class="dim">${E((CATS.find(c=>c[0]===kat)||[])[1]||'')}</small><h2>${E(label)}</h2></div></div><button class="btn sm" onclick="SKLD.add()">‹ Späť</button></div>
   <form id="ska"><div class="fr">${fields.map(fld).join('')}</div>
   <div class="fr"><div class="f"><label>Jednotka</label><select name="u">${Object.entries(UNITS).map(([kk,n])=>`<option value="${kk}" ${(kat==='rez'?(def.typ==='osb'||def.typ==='pregl'?'m2':'m'):'ks')===kk?'selected':''}>${n}</option>`).join('')}</select></div><div class="f"><label>Minimálna zásoba</label><input name="min" type="number" step="any" value="0"></div><div class="f"><label>Balenie (ks)</label><input name="pack" type="number" value=""></div><div class="f"><label>Umiestnenie</label><input name="loc" placeholder="napr. regál B2"></div></div>
   <label class="sk-lbl">Vytvorí sa:</label><div id="skap" class="sk-ap"></div>
   <div class="mfoot"><div></div><div style="display:flex;gap:8px"><button type="button" class="btn" onclick="closeModal()">Zrušiť</button><button class="btn p">Pridať do katalógu</button></div></div></form></div>`);
  const f=document.getElementById('ska');
  const rows=()=>{const vals={};fields.forEach(x=>{const raw=String(f[x].value).trim();vals[x]=x==='gr'?[raw]:raw.split(/[;,\s]+/).filter(Boolean).map(v=>+v.replace(',','.')).filter(v=>v>0)});
    let combos=[{}];fields.forEach(x=>{const vs=vals[x].length?vals[x]:[def[x]];combos=combos.flatMap(c=>vs.map(v=>({...c,[x]:v})))});
    const L=cat().slice();return combos.map(o=>{const d={...def,...o};delete d.gr;if(o.gr)d.gr=o.gr;const n=nm(o);const pre=kat==='pod'?(sh==='matica'?'MT':'PD'):PRE[kat];const dup=L.find(x=>norm(x.n)===norm(n));const c=dup?dup.c:nextCode(pre,L);if(!dup)L.push({c});return {c,n,d,dup:!!dup}})};
  SKLD._prev=()=>{const R=rows();document.getElementById('skap').innerHTML=R.map(r=>`<div class="${r.dup?'dup':''}"><span class="sk-code">${r.c}</span><span>${E(r.n)}</span>${r.dup?'<i>už je v katalógu</i>':''}</div>`).join('')};SKLD._prev();
  f.onsubmit=e=>{e.preventDefault();const R=rows().filter(r=>!r.dup);if(!R.length){toast('Všetky už sú v katalógu');return}
    const L=cat().slice();R.forEach(r=>L.push({c:r.c,n:r.n,cat:kat,u:f.u.value,sh,d:r.d,min:+f.min.value||0,pack:+f.pack.value||0,loc:f.loc.value.trim()}));saveCat(L);closeModal();toast(`Pridané: ${R.length} ${R.length===1?'položka':R.length<5?'položky':'položiek'}`);S.skT='katalog';S.skC=kat;S.skQ='';render()}}

// ---------- pohyb (príjem / výdaj / odpis / vrátenie) ----------
function moveDlg(t,c,pid){if(!canEdit()){toast('Na pohyby v sklade nemáš oprávnenie');return}
  const L=cat();const P=projs();const it=c?byCode(c):null;
  modal(`<h2>${TYPES[t][0]}</h2><form id="skm"><div class="f"><label>Materiál</label><input name="it" list="skml" value="${it?E(it.c+' · '+it.n):''}" placeholder="kód alebo názov" required autocomplete="off"><datalist id="skml">${L.map(x=>`<option value="${E(x.c+' · '+x.n)}">`).join('')}</datalist></div>
   <div class="fr"><div class="f"><label>Množstvo</label><input name="q" type="number" step="any" min="0" required></div>${t==='out'||t==='ret'?`<div class="f"><label>Zákazka</label><select name="p" ${t==='out'||t==='ret'?'required':''}><option value="">— vyber —</option>${P.map(p=>`<option value="${p.id}" ${p.id===pid?'selected':''}>${E(p.no)} · ${E(pnm(p))}</option>`).join('')}</select></div>`:''}</div>
   <div class="f"><label>${t==='in'?'Dodací list / dodávateľ':t==='scrap'?'Dôvod odpisu':'Poznámka'}</label><input name="note" ${t==='scrap'?'required':''}></div>
   <div class="mfoot"><div></div><div style="display:flex;gap:8px"><button type="button" class="btn" onclick="closeModal()">Zrušiť</button><button class="btn p">Uložiť</button></div></div></form>`);
  const f=document.getElementById('skm');setTimeout(()=>(it?f.q:f.it).focus(),30);
  f.onsubmit=e=>{e.preventDefault();const code=String(f.it.value).split(' · ')[0].trim().toUpperCase();const x=byCode(code)||findItem(f.it.value);if(!x){toast('Taký materiál v katalógu nie je');return}
    const q=+f.q.value;if(!(q>0)){toast('Zadaj množstvo');return}
    if((t==='out'||t==='scrap')&&q>(stock()[x.c]||0))toast('Pozor: na sklade je menej, ako vydávaš – zásoba pôjde do mínusu');
    const pr=f.p?f.p.value:'';addMove({t,c:x.c,q,proj:pr||undefined,no:pr?(S.items[pr]||{}).no:undefined,note:f.note.value.trim()});closeModal();toast(TYPES[t][0]+' uložený')}}

// ---------- pohyby ----------
function vMoves(){const F=S.skMF||(S.skMF={t:'',q:''});const q=norm(F.q);
  const L=moves().filter(x=>(!F.t||x.t===F.t)&&(!q||norm(x.c+' '+((byCode(x.c)||{}).n||'')+' '+(x.no||'')+' '+(x.note||'')+' '+(x.byn||'')).includes(q)));
  return `<div class="sk-fbar"><input class="sk-q" placeholder="Hľadať materiál, zákazku, poznámku…" value="${E(F.q)}" oninput="S.skMF.q=this.value;clearTimeout(window._skq);window._skq=setTimeout(()=>{render();const i=document.querySelector('.sk-fbar .sk-q');if(i){i.focus();i.setSelectionRange(i.value.length,i.value.length)}},220)">
    ${dd('mt','Typ',F.t,[['','Všetky'],...Object.entries(TYPES).map(([k,v])=>[k,v[0]])],"S.skMF.t=$V;render()")}<span class="pjsp"></span><button class="btn sm" onclick="SKLD.csv()">Export pre účtovníctvo (CSV)</button></div>
   <section class="sk-card sk-pad0">${L.length?`<div class="sk-tl">${L.slice(0,300).map(mvRow).join('')}</div>`:'<p class="dim sk-empty">Žiadne pohyby.</p>'}</section>`}
function csv(){const L=moves();const rows=[['Dátum','Typ','Kód','Materiál','Množstvo','Jednotka','Zákazka','Poznámka','Kto']].concat(L.map(x=>{const it=byCode(x.c)||{};return [dt(x.at),(TYPES[x.t]||[x.t])[0],x.c,it.n||'',String(sign(x.t,+x.q||0)).replace('.',','),unit(it),x.no||'',x.note||'',x.byn||x.by||'']}));
  const s='\ufeff'+rows.map(r=>r.map(v=>`"${String(v).replace(/"/g,'""')}"`).join(';')).join('\r\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([s],{type:'text/csv;charset=utf-8'}));a.download='sklad-pohyby-'+new Date().toISOString().slice(0,10)+'.csv';a.click()}

// ---------- inventúra ----------
function vInv(){const C=S.skIC||'kov',st=stock(),D=S.skInv||(S.skInv={});const L=cat().filter(x=>x.cat===C);const nCh=Object.keys(D).length;
  return `<div class="sk-fbar">${dd('ic','Kategória',C,CATS.map(([k,n])=>[k,n]),"S.skIC=$V;render()")}<span class="pjsp"></span>${nCh?`<span class="dim">${nCh} ${nCh===1?'zmena':'zmien'} pripravených</span>`:''}${canEdit()?`<button class="btn p sm" ${nCh?'':'disabled'} onclick="SKLD.invSave()">Uložiť inventúru</button>`:''}</div>
   <p class="dim sk-hint">Spočítaj, čo naozaj leží na sklade, a zapíš skutočný stav. Rozdiel sa uloží ako inventúrny pohyb – nič sa neprepisuje, história ostáva.</p>
   <section class="sk-tab"><div class="sk-th sk-inv"><span>Kód</span><span>Názov</span><span class="r">Podľa systému</span><span class="r">Skutočne</span><span class="r">Rozdiel</span></div>
   ${L.map(x=>{const s=st[x.c]||0,v=D[x.c];const df=v==null?null:v-s;return `<div class="sk-row sk-inv"><span class="sk-code">${x.c}</span><span class="sk-nm"><b>${E(x.n)}</b></span><span class="r">${qfmt(s,x)}</span><span class="r"><input type="number" step="any" value="${v==null?'':v}" placeholder="${N(s,1)}" ${canEdit()?'':'disabled'} onchange="SKLD.inv('${x.c}',this.value)"></span><span class="r ${df?df<0?'bad':'pos':''}">${df==null?'':(df>0?'+':'')+qfmt(df,x)}</span></div>`}).join('')}</section>`}

// ---------- výpisy projektov ----------
function vBoms(){const st=stock();const q=norm(S.skBQ||'');const U=window.PJ&&PJ.util;const fin=p=>U&&U.stageOf?U.stageOf(p)==='done':false;
  const P=projs().filter(p=>S.skBAll||!fin(p)||bom(p.id));
  const L=P.filter(p=>!q||norm(p.no+' '+pnm(p)).includes(q)).map(p=>{const b=bom(p.id),bs=bomState(p.id,st),v=vyrOf(p.id);return {p,b,bs,v,nd:b?(b.det||[]).length:0}})
    .sort((a,b)=>(a.v&&a.v.date?0:a.v?1:2)-(b.v&&b.v.date?0:b.v?1:2)||String((a.v||{}).date||'').localeCompare(String((b.v||{}).date||''))||String(b.p.no).localeCompare(String(a.p.no)));
  const nf=projs().filter(fin).length;
  return `<div class="sk-fbar"><input class="sk-q" placeholder="Hľadať zákazku…" value="${E(S.skBQ||'')}" oninput="S.skBQ=this.value;clearTimeout(window._skq);window._skq=setTimeout(()=>{render();const i=document.querySelector('.sk-fbar .sk-q');if(i){i.focus();i.setSelectionRange(i.value.length,i.value.length)}},220)"><label class="sk2tg"><input type="checkbox" ${S.skBAll?'checked':''} onchange="S.skBAll=this.checked;render()"> aj ukončené (${nf})</label><span class="pjsp"></span><button class="btn sm" onclick="SKLD.fmt()">Formát pre LNholz</button></div>
   <section class="sk-tab sk2bl"><div class="sk-th sk2bh"><span>Expedícia</span><span>Zákazka</span><span>Detaily</span><span>Materiál</span></div>
   ${L.map(({p,bs,v,nd})=>`<button class="sk-row sk2bh" onclick="SKLD.openBom('${p.id}')"><span class="sk2d sm${v&&v.date&&v.date<new Date().toISOString().slice(0,10)?' late':''}">${v?(v.date?`<b>${ddm(v.date)}</b>`:'<small>zásobník</small>'):'<small>—</small>'}</span><span class="sk2n"><b>${E(pnm(p))}</b><small>${E(p.no)}</small></span><span class="dim">${nd||'–'}</span><span><i class="sk2s ${BST[bs.k][1]}">${bs.k==='miss'?`chýba ${bs.n} ${bs.n===1?'položka':bs.n<5?'položky':'položiek'}`:BST[bs.k][0]}</i></span></button>`).join('')||'<p class="dim sk-empty">Žiadne zákazky.</p>'}</section>`}
function vBom(pid){const p=S.items[pid];if(!p){S.skP=null;return vBoms()}const b=bom(pid)||{det:[],tim:[],extra:[]};const st=stock(),is=issued(pid);const {m,miss}=need(b);const ed=canBom()&&!b.closed;
  const lines=Object.entries(m).map(([c,q])=>({c,q,it:byCode(c),iss:is[c]||0})).sort((a,b)=>CATS.findIndex(k=>k[0]===a.it.cat)-CATS.findIndex(k=>k[0]===b.it.cat)||a.c.localeCompare(b.c));
  const left=lines.reduce((a,l)=>a+(l.q-l.iss>0.0001?1:0),0);
  const tm={};(b.tim||[]).forEach(t=>{const k=`${t.b}×${t.h}${t.gr?' '+t.gr:''}`;tm[k]=tm[k]||{bm:0,m3:0};const bm=(+t.n||0)*(+t.l||0)/1000;tm[k].bm+=bm;tm[k].m3+=bm*(+t.b||0)*(+t.h||0)/1e6});
  return `<div class="sk-bh"><button class="btn sm" onclick="S.skP=null;render()">‹ Výpisy</button><div class="sk-bt"><small class="sk-code">${E(p.no)}</small><h2>${E(pnm(p))}</h2>${b.src?`<p class="dim">Zdroj: ${E(b.src)}${b.file?' · '+E(b.file):''}${b.at?' · '+E(dt(b.at)):''}</p>`:''}</div>
    <div class="sk-ba">${ed?`<label class="btn sm">Import z Excelu SP<input type="file" accept=".xlsm,.xlsx" hidden onchange="SKLD.impXl('${pid}',this.files[0]);this.value=''"></label><label class="btn sm">Import z LNholz<input type="file" accept=".json,.lns,.txt" hidden onchange="SKLD.impLns('${pid}',this.files[0]);this.value=''"></label>`:''}<button class="btn sm" onclick="SKLD.print('${pid}')">Tlač pre montáž</button></div></div>
   <section class="sk-card sk-pad0"><div class="sk-sh"><h3>Detaily spojov</h3><span class="dim">symbol z výkresu × počet v projekte</span><span class="pjsp"></span>${ed?`<button class="btn sm" onclick="SKLD.det('${pid}')">+ Detail</button>`:''}</div>
    ${(b.det||[]).length?`<div class="sk-dl2">${b.det.map((d,i)=>`<div class="sk-det"><button class="sk-sym" onclick="SKLD.view3d('${pid}',${i})" title="3D náhľad detailu">${E(d.s)}<small>3D</small></button><div class="sk-dn"><b>${N(d.n)}×</b> ${d.note?`<span class="dim">${E(d.note)}</span>`:''}<div class="sk-comp">${(d.it||[]).map(i=>{const it=i.c&&byCode(i.c);return `<span class="${it?'':'bad'}" title="${it?E(it.c):'nie je v katalógu'}">${N(i.q)}× ${E(it?it.n:i.name||i.c)}</span>`}).join('')}</div></div>${ed?`<div class="sk-da"><button class="btn sm" onclick="SKLD.det('${pid}',${i})">Upraviť</button></div>`:''}</div>`).join('')}</div>`:`<p class="dim sk-empty">Zatiaľ žiadne detaily. ${ed?'Načítaj výpis z Excelu SP alebo z LNholz, prípadne pridaj detail ručne.':''}</p>`}</section>
   <section class="sk-card sk-pad0"><div class="sk-sh"><h3>Rezivo</h3><span class="dim">pozície z LNholz</span><span class="pjsp"></span>${ed?`<button class="btn sm" onclick="SKLD.tim('${pid}')">+ Riadok</button>`:''}</div>
    ${(b.tim||[]).length?`<div class="sk-tab0"><div class="sk-th sk-tm"><span>Pozícia</span><span>Profil</span><span class="r">Dĺžka</span><span class="r">Ks</span><span class="r">Spolu</span><span class="r">m³</span></div>${b.tim.map((t,i)=>{const bm=(+t.n||0)*(+t.l||0)/1000;return `<button class="sk-row sk-tm" ${ed?`onclick="SKLD.tim('${pid}',${i})"`:''}><span><b>${E(t.pos||'')}</b>${t.note?` <small class="dim">${E(t.note)}</small>`:''}</span><span>${t.b}×${t.h} ${E(t.gr||'')}${timberItem(t)?'':' <small class="bad">nie je v katalógu</small>'}</span><span class="r">${N(t.l)} mm</span><span class="r">${N(t.n)}</span><span class="r">${N(bm,1)} m</span><span class="r">${N(bm*t.b*t.h/1e6,3)}</span></button>`}).join('')}
     <div class="sk-tsum">${Object.entries(tm).map(([k,v])=>`<span><b>${k}</b> ${N(v.bm,1)} m · ${N(v.m3,3)} m³</span>`).join('')}<span><b>Spolu</b> ${N(Object.values(tm).reduce((a,v)=>a+v.m3,0),3)} m³</span></div></div>`:'<p class="dim sk-empty">Žiadne rezivo vo výpise.</p>'}</section>
   <section class="sk-card sk-pad0"><div class="sk-sh"><h3>Materiál spolu na zákazku</h3><span class="dim">${left?`${left} ${left===1?'položka čaká':'položiek čaká'} na výdaj`:lines.length?'všetko vydané':''}</span><span class="pjsp"></span>${canEdit()&&left?`<button class="btn p sm" onclick="SKLD.issue('${pid}')">Vydať zo skladu</button>`:''}${canEdit()&&Object.keys(is).length?`<button class="btn sm" onclick="SKLD.ret('${pid}')">Vrátiť nepoužité</button>`:''}${ed?`<button class="btn sm" onclick="SKLD.extra('${pid}')">+ Položka navyše</button>`:''}</div>
    ${lines.length?`<div class="sk-tab0"><div class="sk-th sk-ln"><span>Kód</span><span>Materiál</span><span class="r">Treba</span><span class="r">Vydané</span><span class="r">Na sklade</span><span></span></div>${lines.map(l=>{const rest=l.q-l.iss,s=st[l.c]||0;return `<div class="sk-row sk-ln"><span class="sk-code">${l.c}</span><span class="sk-nm sk-nmi">${icoImg(l.it,'sm')}<b>${E(l.it.n)}</b></span><span class="r">${qfmt(l.q,l.it)}</span><span class="r ${l.iss>=l.q-0.0001?'pos':''}">${l.iss?qfmt(l.iss,l.it):'–'}</span><span class="r ${rest>0.0001&&s<rest?'bad':''}">${qfmt(s,l.it)}</span><span class="r">${rest>0.0001?(s<rest?`<i class="sk-st bad">chýba ${qfmt(rest-s,l.it)}</i>`:'<i class="sk-st info">pripravené</i>'):'<i class="sk-st ok">✓ vydané</i>'}</span></div>`}).join('')}</div>`:'<p class="dim sk-empty">Výpis je prázdny.</p>'}
    ${miss.length?`<div class="sk-warn"><b>Nespárované s katalógom</b> – doplň položku do katalógu (pole „Názov v Exceli SP / LNS“) alebo uprav detail:<ul>${miss.map(x=>`<li>${E(x.name)} · ${N(x.q,1)} ${x.u||'ks'}${x.sym?' · detail '+E(x.sym):''}</li>`).join('')}</ul></div>`:''}</section>
   ${ed&&bom(pid)?`<div class="sk-foot"><button class="btn sm" onclick="SKLD.close('${pid}')">Uzavrieť výpis</button><button class="btn sm q" onclick="SKLD.clear('${pid}')">Vymazať výpis</button></div>`:b.closed&&canBom()?`<div class="sk-foot"><span class="dim">Výpis je uzavretý.</span><button class="btn sm" onclick="SKLD.reopen('${pid}')">Znova otvoriť</button></div>`:''}`}

function saveBom(pid,fn){const cur=bom(pid)||{kind:'pbom',proj:pid,det:[],tim:[],extra:[]};const o=JSON.parse(JSON.stringify(cur));o.kind='pbom';o.proj=pid;o.no=(S.items[pid]||{}).no;fn(o);o.upd=new Date().toISOString();save(bomId(pid),o)}

function detDlg(pid,i){const b=bom(pid)||{det:[]};const d=i!=null?b.det[i]:{s:'',n:1,it:[{c:'',q:1}]};const L=cat().filter(x=>x.cat!=='rez');
  const row=(x)=>{const it=x.c&&byCode(x.c);return `<div class="sk-dr"><input name="ic" list="skdl" value="${E(it?it.c+' · '+it.n:x.name||'')}" placeholder="materiál"><input name="iq" type="number" step="any" value="${x.q||''}" placeholder="ks"><button type="button" class="btn sm" onclick="this.parentNode.remove()">×</button></div>`};
  modal(`<h2>${i!=null?'Upraviť detail':'Nový detail'}</h2><form id="skd"><div class="fr"><div class="f" style="max-width:130px"><label>Symbol</label><input name="s" value="${E(d.s)}" placeholder="A01" required></div><div class="f" style="max-width:150px"><label>Počet v projekte</label><input name="n" type="number" value="${d.n||0}"></div><div class="f"><label>Poznámka pre montáž</label><input name="note" value="${E(d.note||'')}" placeholder="napr. väznica – stĺp"></div></div>
   <label class="sk-lbl">Z čoho sa detail skladá (na 1 kus)</label><div id="skdr">${(d.it||[]).map(row).join('')}</div><button type="button" class="btn sm" onclick="document.getElementById('skdr').insertAdjacentHTML('beforeend',SKLD._row())">+ Materiál</button>
   <datalist id="skdl">${L.map(x=>`<option value="${E(x.c+' · '+x.n)}">`).join('')}</datalist>
   <div class="mfoot"><div>${i!=null?`<button type="button" class="btn q" onclick="SKLD.detDel('${pid}',${i})">Zmazať detail</button>`:''}</div><div style="display:flex;gap:8px"><button type="button" class="btn" onclick="closeModal()">Zrušiť</button><button class="btn p">Uložiť</button></div></div></form>`);
  SKLD._row=()=>row({c:'',q:1});
  const f=document.getElementById('skd');f.onsubmit=e=>{e.preventDefault();const it=[...f.querySelectorAll('.sk-dr')].map(r=>{const v=r.querySelector('[name=ic]').value,q=+r.querySelector('[name=iq]').value;const x=byCode(String(v).split(' · ')[0].trim().toUpperCase())||findItem(v);return x?{c:x.c,q}:{name:v,q}}).filter(x=>(x.c||x.name)&&x.q);
    const nd={s:f.s.value.trim().toUpperCase(),n:+f.n.value||0,note:f.note.value.trim(),it};saveBom(pid,o=>{o.det=o.det||[];if(i!=null)o.det[i]=nd;else o.det.push(nd);o.det.sort((a,b)=>String(a.s).localeCompare(String(b.s)))});closeModal()}}

function timDlg(pid,i){const b=bom(pid)||{tim:[]};const t=i!=null?b.tim[i]:{pos:'',b:60,h:160,l:4000,n:1,gr:'C24'};
  modal(`<h2>${i!=null?'Upraviť rezivo':'Nový riadok reziva'}</h2><form id="skt"><div class="fr"><div class="f"><label>Pozícia</label><input name="pos" value="${E(t.pos)}" placeholder="napr. K1 – krokva"></div><div class="f"><label>Trieda</label><input name="gr" value="${E(t.gr||'')}" placeholder="C24"></div></div>
   <div class="fr"><div class="f"><label>Šírka b [mm]</label><input name="b" type="number" value="${t.b}"></div><div class="f"><label>Výška h [mm]</label><input name="h" type="number" value="${t.h}"></div><div class="f"><label>Dĺžka [mm]</label><input name="l" type="number" value="${t.l}"></div><div class="f"><label>Kusov</label><input name="n" type="number" value="${t.n}"></div></div>
   <div class="f"><label>Poznámka</label><input name="note" value="${E(t.note||'')}"></div>
   <div class="mfoot"><div>${i!=null?`<button type="button" class="btn q" onclick="SKLD.timDel('${pid}',${i})">Zmazať riadok</button>`:''}</div><div style="display:flex;gap:8px"><button type="button" class="btn" onclick="closeModal()">Zrušiť</button><button class="btn p">Uložiť</button></div></div></form>`);
  const f=document.getElementById('skt');f.onsubmit=e=>{e.preventDefault();const nt={pos:f.pos.value.trim(),gr:f.gr.value.trim(),b:+f.b.value,h:+f.h.value,l:+f.l.value,n:+f.n.value,note:f.note.value.trim()};saveBom(pid,o=>{o.tim=o.tim||[];if(i!=null)o.tim[i]=nt;else o.tim.push(nt)});closeModal()}}

function extraDlg(pid){const L=cat();modal(`<h2>Položka navyše</h2><p class="dim">Materiál, ktorý nie je v žiadnom detaile (napr. plyn, chemické lepidlo, rezerva).</p><form id="ske"><div class="f"><label>Materiál</label><input name="it" list="skel" required autocomplete="off"><datalist id="skel">${L.map(x=>`<option value="${E(x.c+' · '+x.n)}">`).join('')}</datalist></div><div class="fr"><div class="f"><label>Množstvo</label><input name="q" type="number" step="any" required></div><div class="f"><label>Poznámka</label><input name="note"></div></div>
  <div class="mfoot"><div></div><div style="display:flex;gap:8px"><button type="button" class="btn" onclick="closeModal()">Zrušiť</button><button class="btn p">Pridať</button></div></div></form>`);
  const f=document.getElementById('ske');f.onsubmit=e=>{e.preventDefault();const x=byCode(String(f.it.value).split(' · ')[0].trim().toUpperCase())||findItem(f.it.value);if(!x){toast('Taký materiál v katalógu nie je');return}saveBom(pid,o=>{o.extra=o.extra||[];o.extra.push({c:x.c,q:+f.q.value,note:f.note.value.trim()})});closeModal()}}

// výdaj všetkého, čo ešte nebolo vydané
function issue(pid){const b=bom(pid);if(!b)return;const {m}=need(b),is=issued(pid),st=stock();const L=Object.entries(m).map(([c,q])=>({c,it:byCode(c),q:Math.round((q-(is[c]||0))*1000)/1000})).filter(x=>x.q>0);if(!L.length){toast('Všetko je už vydané');return}
  const short=L.filter(x=>(st[x.c]||0)<x.q);
  modal(`<h2>Vydať zo skladu na ${E((S.items[pid]||{}).no)}</h2><p class="dim">Zapíše sa výdaj každej položky na túto zákazku. Množstvo môžeš pred uložením upraviť.</p><form id="ski"><div class="sk-iss">${L.map(x=>`<label><span class="sk-code">${x.c}</span><span>${E(x.it.n)}</span><input name="${x.c}" type="number" step="any" value="${x.q}"><em>${unit(x.it)}</em>${(st[x.c]||0)<x.q?`<i class="bad">na sklade ${qfmt(st[x.c]||0,x.it)}</i>`:''}</label>`).join('')}</div>
   ${short.length?`<p class="sk-warn">${short.length} ${short.length===1?'položky':'položiek'} je na sklade menej – zásoba pôjde do mínusu (doplní sa príjmom).</p>`:''}
   <div class="mfoot"><div></div><div style="display:flex;gap:8px"><button type="button" class="btn" onclick="closeModal()">Zrušiť</button><button class="btn p">Vydať</button></div></div></form>`);
  const f=document.getElementById('ski');f.onsubmit=e=>{e.preventDefault();let n=0;L.forEach(x=>{const q=+f[x.c].value;if(q>0){addMove({t:'out',c:x.c,q,proj:pid,no:(S.items[pid]||{}).no,note:'výdaj podľa výpisu'});n++}});closeModal();toast(`Vydané: ${n} ${n===1?'položka':n<5?'položky':'položiek'}`)}}
function retDlg(pid){const is=issued(pid);const L=Object.entries(is).filter(([,q])=>q>0).map(([c,q])=>({c,q,it:byCode(c)||{n:c}}));
  modal(`<h2>Vrátiť nepoužitý materiál</h2><p class="dim">Zapíš, čo sa zo zákazky vrátilo späť na sklad.</p><form id="skr"><div class="sk-iss">${L.map(x=>`<label><span class="sk-code">${x.c}</span><span>${E(x.it.n)} <small class="dim">vydané ${qfmt(x.q,x.it)}</small></span><input name="${x.c}" type="number" step="any" min="0" max="${x.q}" placeholder="0"><em>${unit(x.it)}</em></label>`).join('')}</div>
   <div class="mfoot"><div></div><div style="display:flex;gap:8px"><button type="button" class="btn" onclick="closeModal()">Zrušiť</button><button class="btn p">Uložiť vrátenie</button></div></div></form>`);
  const f=document.getElementById('skr');f.onsubmit=e=>{e.preventDefault();let n=0;L.forEach(x=>{const q=+f[x.c].value;if(q>0){addMove({t:'ret',c:x.c,q,proj:pid,no:(S.items[pid]||{}).no,note:'vrátené zo zákazky'});n++}});closeModal();toast(n?'Vrátenie uložené':'Nič sa nevracia')}}

// ---------- import: Excel SP (.xlsm) ----------
async function readXlsx(file){await need2();const zip=await JSZip.loadAsync(file);const txt=p=>zip.file(p)?zip.file(p).async('string'):Promise.resolve('');
  const P=new DOMParser(),X=s=>P.parseFromString(s,'application/xml');
  const wb=X(await txt('xl/workbook.xml')),rels=X(await txt('xl/_rels/workbook.xml.rels'));const ss=[...X(await txt('xl/sharedStrings.xml')).getElementsByTagName('si')].map(si=>[...si.getElementsByTagName('t')].map(t=>t.textContent).join(''));
  const rmap={};[...rels.getElementsByTagName('Relationship')].forEach(r=>rmap[r.getAttribute('Id')]=r.getAttribute('Target'));
  const sheets={};for(const sh of wb.getElementsByTagName('sheet')){const rid=sh.getAttribute('r:id')||sh.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships','id');let t=rmap[rid]||'';t=t.replace(/^\/?xl\//,'');sheets[sh.getAttribute('name')]='xl/'+t}
  const col=r=>{let n=0;for(const ch of r.replace(/\d+/g,''))n=n*26+ch.charCodeAt(0)-64;return n-1};
  const read=async name=>{if(!sheets[name])return [];const d=X(await txt(sheets[name]));const out=[];for(const row of d.getElementsByTagName('row')){const r=+row.getAttribute('r')-1,arr=[];for(const c of row.getElementsByTagName('c')){const ref=c.getAttribute('r'),t=c.getAttribute('t'),v=c.getElementsByTagName('v')[0];let val=v?v.textContent:'';if(t==='s')val=ss[+val]||'';else if(t==='inlineStr')val=[...c.getElementsByTagName('t')].map(x=>x.textContent).join('');else if(t!=='str'&&val!==''&&!isNaN(+val))val=+val;arr[col(ref)]=val}out[r]=arr}return out};
  return {read,names:Object.keys(sheets)}}
async function need2(){if(window.JSZip)return;await new Promise((res,rej)=>{const s=document.createElement('script');s.src='vendor/jszip.min.js';s.onload=res;s.onerror=rej;document.head.appendChild(s)})}
async function impXl(pid,file){if(!file)return;try{toast('Načítavam Excel…');const W=await readXlsx(file);const R=await W.read('Detaily');if(!R.length)throw new Error('V súbore nie je hárok Detaily');
    // hlavička tabuľky: riadok s „Spojovací“ a „Kovanie“
    const hi=R.findIndex(r=>r&&r.includes('Spojovací')&&r.includes('Kovanie'));if(hi<0)throw new Error('Nenašiel som hlavičku tabuľky detailov');const H=R[hi];
    const cS=H.indexOf('BID')>=0?H.indexOf('BID'):2,cN=H.indexOf('Count'),cSp=H.indexOf('Spojovací'),cK=H.indexOf('Kovanie'),cP=H.indexOf('Podložka'),cM=H.indexOf('Matica');
    const pairs=[[cSp-2,cSp],[cK-2,cK],[cP-1,cP],[cM-1,cM]];
    // počty blokov z DWG (hárok GCAD), ak v Detailoch chýbajú
    const G={};(await W.read('GCAD')).forEach((r,i)=>{if(i&&r&&/^[A-Z]\d{2}$/.test(String(r[0]||'')))G[r[0]]=+r[1]||0});
    const det={};for(let i=hi+1;i<R.length;i++){const r=R[i];if(!r)continue;const s=String(r.find(v=>/^[A-Z]\d{2}$/.test(String(v||'')))||'');if(!s)continue;
      const d=det[s]||(det[s]={s,n:0,it:[]});const n=+r[cN]||G[s]||0;if(n>d.n)d.n=n;
      pairs.forEach(([qc,nc])=>{const nm=String(r[nc]||'').trim(),q=+r[qc]||0;if(!nm||nm==='0'||!q)return;const x=findItem(nm);const k=x?x.c:nm;const ex=d.it.find(y=>(y.c||y.name)===k);if(ex)ex.q+=q;else d.it.push(x?{c:x.c,q}:{name:nm,q})})}
    const L=Object.values(det).filter(d=>d.it.length).sort((a,b)=>a.s.localeCompare(b.s));if(!L.length)throw new Error('V Exceli nie sú vyplnené žiadne detaily');
    const zero=L.filter(d=>!d.n).length;
    saveBom(pid,o=>{o.det=L;o.src='Excel SP';o.file=file.name;o.at=new Date().toISOString()});
    toast(`Načítaných ${L.length} detailov${zero?` – ${zero} má počet 0 (doplň z výkresu)`:''}`)}
  catch(e){console.warn(e);toast('Import zlyhal: '+(e.message||e))}}

// ---------- import: sortiment skladu (.xls z účtovníctva) ----------
/* 8. 12. používateľ: „aby sme vedeli vypisovať to, čo na sklade aj máme“ – bez sledovania inventúry: zo zoznamu skladu sa berie len
   ČO na sklade vedieme (číslo karty, názov). Spárované položky katalógu dostanú ok=1 + kartu, nové sa pridajú, ostatné ok=0 (nevedieme). Rezivo sa nemení. */
/* čítanie starého Excelu .xls (BIFF8 v OLE kontajneri) – len hodnoty buniek, bez knižnice */
function readXls(buf){const u8=new Uint8Array(buf),dv=new DataView(u8.buffer,u8.byteOffset,u8.byteLength);
  const u16=o=>dv.getUint16(o,true),u32=o=>dv.getUint32(o,true),i32=o=>dv.getInt32(o,true);
  if(u32(0)!==0xE011CFD0)throw new Error('Nie je to súbor .xls');
  const ss=1<<u16(30),ms=1<<u16(32),sec=n=>512+n*ss,cut=u32(56);
  const difat=[];for(let i=0;i<109;i++){const v=u32(76+i*4);if(v<0xFFFFFFFA)difat.push(v)}
  for(let d=u32(68),n=u32(72);n-->0&&d<0xFFFFFFFA;){for(let i=0;i<ss/4-1;i++){const v=u32(sec(d)+i*4);if(v<0xFFFFFFFA)difat.push(v)}d=u32(sec(d)+ss-4)}
  const fat=[];difat.forEach(s=>{for(let i=0;i<ss/4;i++)fat.push(u32(sec(s)+i*4))});
  const chain=(s,F)=>{const r=[];for(let g=0;s<0xFFFFFFFA&&g<1e6;g++){r.push(s);s=F[s]}return r};
  const big=(s,size)=>{const out=new Uint8Array(size);let o=0;for(const c of chain(s,fat)){const n=Math.min(ss,size-o);if(n<=0)break;out.set(u8.subarray(sec(c),sec(c)+n),o);o+=n}return out};
  const dirB=big(u32(48),chain(u32(48),fat).length*ss),dd=new DataView(dirB.buffer),E=[];
  for(let o=0;o+128<=dirB.length;o+=128){const nl=dd.getUint16(o+64,true);let nm='';for(let i=0;i<nl/2-1;i++)nm+=String.fromCharCode(dd.getUint16(o+i*2,true));E.push({nm,t:dirB[o+66],s:dd.getUint32(o+116,true),z:dd.getUint32(o+120,true)})}
  const wb=E.find(e=>e.t===2&&/^(Workbook|Book)$/i.test(e.nm));if(!wb)throw new Error('V súbore .xls nie je zošit');
  let W;if(wb.z>=cut)W=big(wb.s,wb.z);else{const root=E[0],mini=big(root.s,root.z),mf=[];chain(u32(60),fat).forEach(s=>{for(let i=0;i<ss/4;i++)mf.push(u32(sec(s)+i*4))});W=new Uint8Array(wb.z);let o=0;for(const c of chain(wb.s,mf)){const n=Math.min(ms,wb.z-o);W.set(mini.subarray(c*ms,c*ms+n),o);o+=n}}
  const w=new DataView(W.buffer),sst=[],sheets=[];let cur=null,nBof=0;
  const rk=v=>{let x;if(v&2)x=v>>2;else{const b=new DataView(new ArrayBuffer(8));b.setUint32(4,v&0xFFFFFFFC,true);x=b.getFloat64(0,true)}return v&1?x/100:x};
  const put=(r,c,v)=>{if(!cur)return;(cur[r]||(cur[r]=[]))[c]=v};
  const str=(o,end)=>{const n=w.getUint16(o,true),f=W[o+2];o+=3;let s='';for(let i=0;i<n&&o<end;i++){if(f&1){s+=String.fromCharCode(w.getUint16(o,true));o+=2}else s+=String.fromCharCode(W[o++])}return s};
  for(let p=0;p+4<=W.length;){const t=w.getUint16(p,true),l=w.getUint16(p+2,true),o=p+4;
    if(t===0x00FC){const parts=[[o,o+l]];let q=o+l;while(q+4<=W.length&&w.getUint16(q,true)===0x003C){const l2=w.getUint16(q+2,true);parts.push([q+4,q+4+l2]);q+=4+l2}
      let pi=0,x=parts[0][0]+8;const need=()=>{if(x>=parts[pi][1]&&pi<parts.length-1){pi++;x=parts[pi][0];return true}return false};const cnt=w.getUint32(o+4,true);
      for(let k=0;k<cnt&&pi<parts.length;k++){need();const n=w.getUint16(x,true);x+=2;need();let f=W[x++];let runs=0,ext=0;if(f&8){runs=w.getUint16(x,true);x+=2}if(f&4){ext=w.getUint32(x,true);x+=4}
        let s='';for(let i=0;i<n;i++){if(x>=parts[pi][1]){pi++;if(pi>=parts.length)break;x=parts[pi][0];f=(f&~1)|(W[x++]&1)}if(f&1){s+=String.fromCharCode(w.getUint16(x,true));x+=2}else s+=String.fromCharCode(W[x++])}
        let skip=runs*4+ext;while(skip>0&&pi<parts.length){const a=Math.min(skip,parts[pi][1]-x);x+=a;skip-=a;if(skip>0){pi++;if(pi<parts.length)x=parts[pi][0]}}sst.push(s)}
      p=q;continue}
    if(t===0x0809){if(nBof++>0){cur=[];sheets.push(cur)}}
    else if(t===0x000A){cur=null}
    else if(t===0x00FD)put(w.getUint16(o,true),w.getUint16(o+2,true),sst[w.getUint32(o+6,true)]);
    else if(t===0x0203)put(w.getUint16(o,true),w.getUint16(o+2,true),w.getFloat64(o+6,true));
    else if(t===0x027E)put(w.getUint16(o,true),w.getUint16(o+2,true),rk(w.getUint32(o+6,true)));
    else if(t===0x00BD){const r=w.getUint16(o,true),c0=w.getUint16(o+2,true),k=(l-6)/6;for(let i=0;i<k;i++)put(r,c0+i,rk(w.getUint32(o+4+i*6+2,true)))}
    else if(t===0x0204)put(w.getUint16(o,true),w.getUint16(o+2,true),str(o+6,o+l));
    else if(t===0x0006&&w.getUint16(o+12,true)!==0xFFFF)put(w.getUint16(o,true),w.getUint16(o+2,true),w.getFloat64(o+6,true));
    p=o+l}
  return sheets.map(S=>Array.from(S,r=>r?Array.from(r,v=>v==null?'':v):[]))}
/* názov položky skladu → druh a rozmery (rovnaké sh/d ako katalóg) */
function skParse(nm){const u=String(nm||'').toUpperCase().replace(/(\d),(\d)/g,'$1.$2').replace(/\s+/g,' '),n=s=>+s,side=/\sĽ(\s|$)/.test(u)?'l':/\sP(\s|$)/.test(u)?'r':'';let m;
  if((m=u.match(/\bTHT(?:\/TBS)?\s+(\d+(?:\.\d+)?)\s*X\s*(\d+)/))||(m=u.match(/TANIER\s+(\d+(?:\.\d+)?)\s*X\s*(\d+)/)))return {cat:'spoj',sh:'vrut',d:{d:n(m[1]),l:n(m[2])}};
  if(/KONVEX/.test(u)&&!/PLYN/.test(u)&&(m=u.match(/(\d+)\s*MM/)))return {cat:'spoj',sh:'klinec',d:{d:4,l:n(m[1])}};
  if(/PLYN/.test(u))return {cat:'dop',sh:'plyn',d:{}};
  if(/CHEMICK/.test(u))return {cat:'dop',sh:'kartusa',d:{}};
  if((m=u.match(/\b(VGZ|VGS)\s+(\d+)\s*X\s*(\d+)/)))return {cat:'spoj',sh:'vgz',d:{d:n(m[2]),l:n(m[3])}};
  if((m=u.match(/UHOLNIK\s+KP\w*.*?(\d+)\s*X\s*(\d+)\s*X\s*(\d+)\s*X\s*(\d+(?:\.\d+)?).*?05-(2\d)/)))return {cat:'kov',sh:'uholnik',d:{w:n(m[1]),a:n(m[2]),b:n(m[3]),t:n(m[4])},ser:'05_'+m[5]};
  if(/KROKVOVA SPOJKA/.test(u)&&(m=u.match(/(\d+)\s*X\s*(\d+)\s*X\s*(\d+(?:\.\d+)?)/)))return {cat:'kov',sh:'spojka',d:{l:n(m[1]),w:n(m[2]),t:n(m[3])},ser:'05_31',side:/LK1/.test(u)?'l':'r'};
  if(/^STRMEN/.test(u)&&((m=u.match(/(\d+)\s*X\s*(\d+)\s*(?:MM|X|\s|$)/))||(m=u.match(/-\s*(\d+)\/(\d+)\s*MM/)))){const d={b:n(m[1]),h:n(m[2])};if(/VN[UÚ]T/.test(u))d.inner=1;if(side)d.side=side;return {cat:'kov',sh:'strmen',d}}
  if(/^PATKA/.test(u))return {cat:'kov',sh:'patka',d:{}};
  if(/^KOTVA\s+MOSADZ/.test(u)&&(m=u.match(/M\s*(\d+)/)))return {cat:'kot',sh:'hmozd',d:{M:n(m[1]),l:120}};
  if(/^KOTVA/.test(u)&&(m=u.match(/(?:M|O|\s)\s*(\d+)\s*X\s*(\d+)/)))return {cat:'kot',sh:'kotva',d:{M:n(m[1]),l:n(m[2]),chem:0}};
  if(/DIN\s*93[13]/.test(u)&&(m=u.match(/M\s*(\d+)\s*X\s*(\d+)/)))return {cat:'kot',sh:'skrutka',d:{M:n(m[1]),l:n(m[2])}};
  if(/^ZAVITOVA TYC/.test(u)&&(m=u.match(/M\s*(\d+)/)))return {cat:'kot',sh:'tyc',d:{M:n(m[1]),l:1000}};
  if(/^MATICA PRESNA/.test(u)&&(m=u.match(/M\s*(\d+)/)))return {cat:'pod',sh:'matica',d:{M:n(m[1])}};
  if(/^PODLOZ/.test(u)&&(m=u.match(/M\s*(\d+)/)))return {cat:'pod',sh:'podlozka',d:/VE[LĽ]KOPL|DIN\s*(440|9021)/.test(u)?{M:n(m[1]),big:1}:{M:n(m[1])}};
  return null}
/* položka skladu ↔ položka katalógu: rovnaký druh a rozmery (uholníky a spojky podľa série 05_xx) */
function skSame(p,x){if(p.sh!==x.sh)return false;const a=p.d,b=x.d||{},eq=(k,t=0)=>a[k]==null||b[k]==null?a[k]==b[k]:Math.abs(+a[k]-+b[k])<=t;
  if(p.ser)return String(x.xl||x.n||'').replace(/-/g,'_').includes(p.ser);
  if(p.sh==='vrut'||p.sh==='klinec'||p.sh==='vgz')return eq('d',.01)&&eq('l');
  if(p.sh==='kotva')return eq('M')&&eq('l')&&!b.chem;
  if(p.sh==='skrutka')return eq('M')&&eq('l');
  if(p.sh==='tyc'||p.sh==='matica')return eq('M');
  if(p.sh==='hmozd')return eq('M')&&/mosadz/i.test(x.n||'');
  if(p.sh==='podlozka')return eq('M')&&!!a.big===!!b.big;
  if(p.sh==='strmen')return eq('b',2)&&eq('h',2)&&(a.side||'')===(b.side||'')&&!!a.inner===!!b.inner;
  return p.sh==='plyn'||p.sh==='kartusa'}

const skNm=p=>{const d=p.d,f=v=>String(v).replace('.',',');return p.sh==='vrut'?`THT Ø${f(d.d.toFixed(1))}-${d.l}`:p.sh==='klinec'?`Konvex Ø4,0-${d.l}`:p.sh==='vgz'?`Celozávitová skrutka Ø${d.d}-${d.l}`:p.sh==='kotva'?`Kotva M${d.M}-${d.l}`:p.sh==='skrutka'?`Metrická skrutka M${d.M}-${d.l}`:p.sh==='tyc'?`Závitová tyč M${d.M}-1m`:p.sh==='matica'?`Matica M${d.M}`:p.sh==='podlozka'?`${d.big?'Veľká':'Malá'} podložka M${d.M}`:p.sh==='hmozd'?`Mosadzná rozperná kotva M${d.M}`:p.sh==='strmen'?`Strmeň ${d.inner?'vnútorný ':d.side==='l'?'ľavý ':d.side==='r'?'pravý ':''}${d.b}×${d.h}`:null};
const kgLast=(k,sn)=>{const I=k.map((_,i)=>i).sort((a,b)=>/\bkg\b/i.test(sn[a])-/\bkg\b/i.test(sn[b]));return {k:I.map(i=>k[i]).join('; '),sn:I.map(i=>sn[i]).join(' | ')}};      /* balené v ks pred „kg“ */
async function impSort(file){if(!file)return;if(!canCat()){toast('Sortiment môže načítať len správca skladu');return}
  try{const R=readXls(await file.arrayBuffer())[0]||[];const hi=R.findIndex(r=>r.some(v=>/^Čís\.?\s*karty/i.test(String(v))));if(hi<0)throw new Error('V súbore nie je stĺpec „Čís. karty“');
    const H=R[hi],cK=H.findIndex(v=>/karty/i.test(v)),cN=H.findIndex(v=>/^Názov/i.test(v));
    const L=cat().map(x=>({...x})),hit=new Map(),add=[],skip=[];
    R.slice(hi+1).forEach(r=>{const k=String(r[cK]||'').trim(),nm=String(r[cN]||'').replace(/\s+/g,' ').trim();if(!/^\d+,\d+$/.test(k)||!nm||/^CENOV/i.test(nm))return;const p=skParse(nm);if(!p){skip.push(nm);return}
      const x=L.find(x=>x.cat!=='rez'&&skSame(p,x))||add.find(a=>a.sh===p.sh&&skSame(p,a));const e=x?hit.get(x)||(hit.set(x,{k:[],sn:[]}),hit.get(x)):null;
      if(x){e.k.push(k);e.sn.push(nm)}else{const a={cat:p.cat,sh:p.sh,d:p.d,u:'ks',n:skNm(p)||nm,min:0,_k:[k],_sn:[nm]};add.push(a);hit.set(a,{k:a._k,sn:a._sn})}});
    const off=L.filter(x=>x.cat!=='rez'&&!hit.has(x));
    modal(`<h2>Sortiment skladu</h2><p class="dim">${E(file.name)} – berie sa len to, čo na sklade vedieme (číslo karty a názov). Množstvá ani ceny sa neprenášajú.</p>
      <div class="sk-imp"><p><b>${hit.size-add.length}</b> položiek katalógu je na sklade · <b>${add.length}</b> nových sa pridá · <b>${off.length}</b> v katalógu, ale na sklade ich nevedieme${skip.length?` · ${skip.length} riadkov sa netýka spojov (palety, farby…)`:''}</p>
      ${off.length?`<details><summary>Nevedieme na sklade (${off.length})</summary><p class="dim">${off.map(x=>E(x.n)).join(', ')}</p></details>`:''}
      ${add.length?`<details><summary>Pridá sa (${add.length})</summary><p class="dim">${add.map(x=>E(x.n)).join(', ')}</p></details>`:''}</div>
      <div class="mfoot"><div></div><div style="display:flex;gap:8px"><button class="btn" onclick="closeModal()">Zrušiť</button><button class="btn p" id="skimpok">Prevziať</button></div></div>`);
    document.getElementById('skimpok').onclick=()=>{const out=L.map(x=>{if(x.cat==='rez')return x;const e=hit.get(x);return e?{...x,ok:1,...kgLast(e.k,e.sn)}:{...x,ok:0,k:'',sn:''}});
      add.forEach(a=>{const pre=a.cat==='pod'?(a.sh==='matica'?'MT':'PD'):PRE[a.cat];out.push({c:nextCode(pre,out),cat:a.cat,u:'ks',n:a.n,sh:a.sh,d:a.d,min:0,ok:1,...kgLast(a._k,a._sn)})});
      saveCat(out);closeModal();toast(`Sortiment prevzatý: ${hit.size} položiek na sklade, ${off.length} nevedieme`);render()}}
  catch(e){console.warn(e);toast('Načítanie zlyhalo: '+(e.message||e))}}

// ---------- import: LNS väzník (JSON) ----------
const FMT={format:'lns-vypis',version:1,project:{no:'26ZK119',name:'SK_RD_Rybár_Tvrdošovce'},
  details:[{sym:'A01',count:12,note:'kotvenie pomúrnice',items:[{name:'Kotva M12-180',qty:1},{name:'Veľká podložka M12',qty:1}]},{sym:'D01',count:24,items:[{code:'SP-001',qty:16},{name:'Malý uhoľník | 05_21',qty:2}]}],
  timber:[{pos:'K1',note:'krokva',b:60,h:160,length:5200,count:28,grade:'C24'},{pos:'P1',note:'pomúrnica',b:140,h:140,length:4000,count:6,grade:'C24'}],
  extra:[{name:'Plyn',qty:2}]};
async function impLns(pid,file){if(!file)return;try{const j=JSON.parse(await file.text());if(j.format&&j.format!=='lns-vypis')throw new Error('Neznámy formát súboru');
    const mapIt=i=>{const x=(i.code&&byCode(String(i.code).toUpperCase()))||findItem(i.name);return x?{c:x.c,q:+i.qty||0}:{name:i.name||i.code,q:+i.qty||0}};
    const det=(j.details||[]).map(d=>({s:String(d.sym||'').toUpperCase(),n:+d.count||0,note:d.note||'',it:(d.items||[]).map(mapIt).filter(x=>x.q)}));
    const tim=(j.timber||[]).map(t=>({pos:t.pos||'',note:t.note||'',b:+t.b,h:+t.h,l:+(t.length||t.l),n:+(t.count||t.n),gr:t.grade||t.gr||''}));
    const extra=(j.extra||[]).map(mapIt).filter(x=>x.q);
    const p=S.items[pid]||{};if(j.project&&j.project.no&&p.no&&String(j.project.no)!==String(p.no)&&!confirm(`Súbor je pre zákazku ${j.project.no}, nie ${p.no}. Načítať aj tak?`))return;
    saveBom(pid,o=>{if(det.length)o.det=det;if(tim.length)o.tim=tim;if(extra.length)o.extra=extra;o.src='LNholz';o.file=file.name;o.at=new Date().toISOString()});
    toast(`Načítané: ${det.length} detailov, ${tim.length} riadkov reziva`)}catch(e){toast('Import zlyhal: '+(e.message||e))}}
function fmtDlg(){modal(`<h2>Výmenný formát pre LNholz</h2><p class="dim">Program LNholz môže uložiť výpis do jednoduchého súboru JSON a ten sa tu načíta tlačidlom <b>Import z LNholz</b> pri zákazke. Materiál sa páruje podľa kódu (napr. SP-001) alebo podľa názvu z katalógu / Excelu SP.</p>
  <pre class="sk-pre">${E(JSON.stringify(FMT,null,2))}</pre><ul class="sk-ul"><li><b>details</b> – symboly detailov z výkresu, počet v projekte a materiál na 1 kus</li><li><b>timber</b> – rezivo: profil b×h v mm, dĺžka v mm, počet kusov, trieda</li><li><b>extra</b> – materiál mimo detailov (plyn, lepidlo…)</li></ul>
  <div class="mfoot"><div></div><div style="display:flex;gap:8px"><button class="btn" onclick="SKLD.fmtDl()">Stiahnuť vzorový súbor</button><button class="btn p" onclick="closeModal()">OK</button></div></div>`)}

// ---------- tlač pre montáž ----------
async function printBom(pid){const p=S.items[pid],b=bom(pid);if(!p||!b){toast('Výpis je prázdny');return}toast('Pripravujem PDF…');
  const imgs=[];for(const d of b.det||[]){try{imgs.push(window.SK3D?await SK3D.snap(d,byCode):'')}catch(e){imgs.push('')}}
  const {m}=need(b);const lines=Object.entries(m).map(([c,q])=>({c,q,it:byCode(c)}));
  const css=`<style>.mp{width:794px;font-family:Geist,system-ui,sans-serif;color:#1d2420;font-size:12px}.mp .pg{width:794px;min-height:1123px;box-sizing:border-box;padding:40px 46px;page-break-after:always}.mp h1{font-size:22px;margin:0 0 2px}.mp .hd{display:flex;justify-content:space-between;border-bottom:2px solid #2F6B48;padding-bottom:10px;margin-bottom:16px}.mp .dg{display:grid;grid-template-columns:1fr 1fr;gap:12px}.mp .dc{border:1px solid #dfe5e0;border-radius:8px;padding:10px;break-inside:avoid}.mp .dc h3{margin:0;font-size:20px;display:flex;justify-content:space-between}.mp .dc h3 small{font-size:13px;color:#4f5a54}.mp .dc{max-height:318px;overflow:hidden}.mp .dc ul{margin:4px 0 0;padding-left:16px}.mp .dc img{width:100%;height:140px;object-fit:contain;background:#f4f6f4;border-radius:6px;margin:6px 0}.mp .dc li{margin:2px 0}.mp table{width:100%;border-collapse:collapse}.mp td,.mp th{padding:5px 6px;border-bottom:1px solid #e3e8e4;text-align:left}.mp th{background:#eef4ef}.mp .ck{width:16px;height:16px;border:1.5px solid #2F6B48;border-radius:3px;display:inline-block}</style>`;
  const head=`<div class="hd"><div><h1>Spojovací materiál – montáž</h1><div>${E(p.no)} · ${E(pnm(p))}</div></div><div style="text-align:right">TECTUM NOVUM<br>${new Date().toLocaleDateString('sk-SK')}</div></div>`;
  const cards=(b.det||[]).map((d,i)=>`<div class="dc"><h3>${E(d.s)} <small>${N(d.n)}× v projekte</small></h3>${imgs[i]?`<img src="${imgs[i]}">`:''}${d.note?`<div>${E(d.note)}</div>`:''}<ul>${(d.it||[]).map(x=>{const it=x.c&&byCode(x.c);return `<li>${N(x.q)}× ${E(it?it.n:x.name)}</li>`}).join('')}</ul></div>`);
  const pages=[];for(let i=0;i<cards.length;i+=6)pages.push(`<div class="pg">${head}<div class="dg">${cards.slice(i,i+6).join('')}</div></div>`);
  pages.push(`<div class="pg">${head}<h2>Materiál spolu</h2><table><tr><th></th><th>Kód</th><th>Materiál</th><th>Množstvo</th></tr>${lines.map(l=>`<tr><td><span class="ck"></span></td><td>${l.c}</td><td>${E(l.it.n)}</td><td>${qfmt(l.q,l.it)}</td></tr>`).join('')}</table></div>`);
  try{const blob=await htmlPdf(`<div class="mp">${css}${pages.join('')}</div>`);const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=`${p.no}_spojovaci_montaz.pdf`;a.click()}catch(e){toast('PDF sa nepodarilo vytvoriť')}}

// ---------- LNS Väzník v Tectume: spoje v 3D → výpis zákazky ----------
// základný katalóg Väzníka (prostriedky a typy spojov zo SP Excelu); úpravy kancelárie sú v databáze spojov (vaz-kniznica → spj)
const VZ={"pr":{"KONVEX4-40":"Konvex Ø4,0-40","THT6-80":"THT Ø6,0-80","THT6-100":"THT Ø6,0-100","THT6-120":"THT Ø6,0-120","THT6-180":"THT Ø6,0-180","THT8-80":"THT Ø8,0-80","THT8-100":"THT Ø8,0-100","THT8-120":"THT Ø8,0-120","THT8-140":"THT Ø8,0-140","THT8-160":"THT Ø8,0-160","THT8-180":"THT Ø8,0-180","THT8-200":"THT Ø8,0-200","THT8-240":"THT Ø8,0-240","THT8-260":"THT Ø8,0-260","THT8-280":"THT Ø8,0-280","THT8-300":"THT Ø8,0-300","THT8-320":"THT Ø8,0-320","THT8-360":"THT Ø8,0-360","THT8-400":"THT Ø8,0-400","VGZ7-180":"VGZ Ø7,0-180","KOTVA10-180":"Kotva M10-180","KOTVA12-180":"Rozperná kotva PBK M12×180 (DOMAX)","KOTVA12-180CH":"Kotva M12-180 chemická","KOTVA12-280":"Kotva M12-280","KOTVA10-120":"Kotva M10-120","KOTVA10-120CHS":"Kotva M10-120 chem. so sitkom","KOTVA10-120CH":"Kotva M10-120 chemická","KOTVA16-125":"Kotva M16-125","KOTVA16-200":"Kotva M16-200","TYC12-1M":"Závitová tyč M12-1m","HMOZ12":"Mosadzná rozperná kotva M12","CHEM":"Chemické lepidlo","MSKR12":"Metrická skrutka M12","MSKR12-80":"Metrická skrutka M12-80","MSKR12-120":"Metrická skrutka M12-120","MSKR10-120":"Metrická skrutka M10-120","MSKR10-160":"Metrická skrutka M10-160","MSKR10-180":"Metrická skrutka M10-180","RAMHM12":"Rámová hmoždienka M12 so šesťhrannou hlavou","UHOL05-21":"Uhoľník KPL 4 (DOMAX) 70×70×55×2,0","UHOL05-22":"Stredný uhoľník 05_22","UHOL05-23":"Veľký uhoľník 05_23","SPOJKA05-31":"Krokvová spojka 05_31","PAS40":"Zavetrovací pás 40mm dl.0,3m","STRM50-135":"Strmeň 50x135","STRM60-120":"Strmeň 60x120","STRM100-135":"Strmeň 100x135","STRMV140-140":"Strmeň vonkajší 140x140","STRML140-140":"Strmeň ľavý 140x140","STRMP140-140":"Strmeň pravý 140x140","STRMV-MAX":"Strmeň vonkajší najväčší","STRMI-MAX":"Strmeň vnútorný najväčší","STRMI140-200":"Strmeň vnútorný 140x200","STRML140-200":"Strmeň ľavý 140x200","STRMP140-200":"Strmeň pravý 140x200","PLAT100-8":"Oceľová platňa 100×100×8","PLAT120-10":"Oceľová platňa 120×120×10","PLAT140-10":"Oceľová platňa 140×140×10","PATKA":"Pätka stĺpa","ZAVES350":"Atyp. záves 350mm","ZAVES350M":"Atyp. záves modifikovaný 350mm","BKP135":"Uholník BKP 135mm","MAT8":"Matica M8","PODV8":"Veľká podložka M8","PODM8":"Malá podložka M8","MAT10":"Matica M10","PODV10":"Veľká podložka M10","PODM10":"Malá podložka M10","MAT12":"Matica M12","PODV12":"Veľká podložka M12","PODM12":"Malá podložka M12","MAT14":"Matica M14","PODV14":"Veľká podložka M14","PODM14":"Malá podložka M14","MAT16":"Matica M16","PODV16":"Veľká podložka M16","PODM16":"Malá podložka M16","MAT18":"Matica M18","PODV18":"Veľká podložka M18","PODM18":"Malá podložka M18","MAT20":"Matica M20","PODV20":"Veľká podložka M20","PODM20":"Malá podložka M20","MAT22":"Matica M22","PODV22":"Veľká podložka M22","PODM22":"Malá podložka M22","MAT24":"Matica M24","PODV24":"Veľká podložka M24","PODM24":"Malá podložka M24","MAT27":"Matica M27","PODV27":"Veľká podložka M27","PODM27":"Malá podložka M27","MAT30":"Matica M30","PODV30":"Veľká podložka M30","PODM30":"Malá podložka M30"},"ty":{"A01":[["KOTVA12-180",1],["PODV12",1]],"A02":[["TYC12-1M",1],["PODV12",1],["MAT12",1],["HMOZ12",1]],"A03":[["TYC12-1M",1],["PODV12",1],["MAT12",1],["CHEM",1]],"B01":[["THT6-100",2]],"B02":[["THT8-120",2]],"B03":[["THT6-100",4]],"B04":[["THT6-120",2]],"C01":[["KONVEX4-40",16],["PAS40",2]],"C02":[["KONVEX4-40",8],["PAS40",1]],"D01":[["KONVEX4-40",16],["UHOL05-21",2]],"D02":[["KONVEX4-40",16],["UHOL05-21",2]],"D03":[["KONVEX4-40",32],["UHOL05-21",4]],"D04":[["KONVEX4-40",8],["UHOL05-21",1]],"D05":[["KONVEX4-40",8],["UHOL05-21",1]],"D06":[["KONVEX4-40",16],["UHOL05-21",2]],"E01":[["KONVEX4-40",8],["SPOJKA05-31",1]],"E02":[["KONVEX4-40",16],["SPOJKA05-31",2]],"F01":[["THT6-120",7]],"F02":[["THT6-120",7]],"F03":[["THT6-120",7]],"F04":[["THT6-180",7]],"F05":[["THT6-180",7]],"F06":[["THT6-180",7]],"F07":[["THT6-120",1]],"F08":[["THT6-180",1]],"G01":[["THT8-160",2]],"G02":[["THT8-120",2]],"G03":[["KONVEX4-40",8],["UHOL05-21",1]],"H01":[["KONVEX4-40",2],["STRMV140-140",1]],"H02":[["KONVEX4-40",2],["STRM50-135",1]],"H03":[["KOTVA10-120",4],["PODM10",8],["PATKA",2]],"H04":[["THT8-100",1]],"H05":[["THT8-400",2]],"H06":[["KOTVA10-120CHS",2],["PODV10",2],["STRMV140-140",1]],"H07":[["KOTVA10-120CHS",2],["PODV10",2],["STRMV-MAX",1]],"H08":[["STRMI-MAX",1]],"I01":[["THT8-100",1]],"I02":[["THT8-260",1]],"I08":[["KOTVA12-180",1],["PODV12",1]],"I09":[["MSKR10-120",4],["STRM50-135",1],["PODV10",4],["MAT10",4]]}};
function vazOpen(pid){const p=pid&&S.items[pid];VZPID=p&&p.no?pid:null;if(p&&p.no){try{localStorage.setItem('lnsm_vzk',String(p.no).toUpperCase())}catch(e){}}      /* bez zákazky = výber zákazky vo Väzníku */
  let o=document.getElementById('vazov');if(o)o.remove();o=document.createElement('div');o.id='vazov';
  o.innerHTML=`<div class="vzld">${window.LNBG?LNBG():''}<div class="vzlb"><i></i></div></div><iframe onload="setTimeout(()=>{document.documentElement.classList.remove('vz-wait');const b=document.getElementById('bootov');if(b)b.remove();const l=this.parentNode&&this.parentNode.querySelector('.vzld');if(l){l.classList.add('out');setTimeout(()=>l.remove(),350)}},350)" src="vaznik/index.html?zk=${encodeURIComponent(p&&p.no?p.no:'')}&pick=${p&&p.no?0:1}&t=${Date.now().toString(36)}" title="LNholz" allow="fullscreen" allowfullscreen></iframe>`;
  document.body.appendChild(o);document.documentElement.classList.add('vz-on')}
function vazReload(){const f=document.querySelector('#vazov iframe');if(!f)return;const zk=localStorage.getItem('lnsm_vzk')||'';f.src=`vaznik/index.html?zk=${encodeURIComponent(zk)}&_=${Date.now().toString(36)}`}
function vazClose(){const o=document.getElementById('vazov');if(o)o.remove();document.documentElement.classList.remove('vz-on');render()}
// ---------- režim „len Krov 3D“ (používateľ 30. 11.): po prihlásení sa otvorí iba Väzník; admin dostane voľbu Pokračovať (Enter) / Nastavenia ----------
let VZSOLO=false;const appMode=()=>(S.items.tsettings||{}).appMode||'vaz';
function vazSolo(){return VZSOLO?{admin:false}:null}
function vzGate(){if(window.__vzGated||!window.AUTH||!AUTH.srv||!AUTH.ok)return;window.__vzGated=true;try{localStorage.setItem('lns_am',appMode())}catch(e){}if(appMode()!=='vaz'){document.documentElement.classList.remove('vz-wait');const b=document.getElementById('bootov');if(b&&!(window.BOOT_ON&&BOOT_ON())){b.classList.add('out');setTimeout(()=>b.remove(),320)}return}VZSOLO=true;vazOpen()}      /* aj admin rovno do Krov 3D; nastavenia = koliesko na prihlasovacej obrazovke */
function setAppMode(m){const base=typeof tset==='function'?tset():(S.items.tsettings||{});save('tsettings',{...base,kind:'tsettings',appMode:m})}
function gateDlg(set){let o=document.getElementById('vzgate');if(o)o.remove();o=document.createElement('div');o.id='vzgate';const m=appMode();
  o.innerHTML=set?`<div class="vg"><h2>Nastavenia</h2><p>Po prihlásení otvoriť pre celú firmu:</p><div class="vgo"><label><input type="radio" name="vgm" value="vaz"${m==='vaz'?' checked':''}><span><b>Len Krov 3D</b><small>každý uvidí iba 3D zákaziek</small></span></label><label><input type="radio" name="vgm" value="tectum"${m!=='vaz'?' checked':''}><span><b>Tectum aplikácia</b><small>celá aplikácia ako doteraz</small></span></label></div><div class="vgb"><button class="btn pri" data-vg="save">Uložiť a pokračovať</button><button class="btn" data-vg="tec">Otvoriť Tectum len teraz</button></div></div>`
   :`<div class="vg"><h2>Krov 3D</h2><p>Firma je v režime Krov 3D.</p><div class="vgb"><button class="btn pri" data-vg="go" autofocus>Pokračovať <small>Enter</small></button><button class="btn" data-vg="set">Nastavenia</button></div></div>`;
  document.body.appendChild(o);const close=()=>{o.remove();document.removeEventListener('keydown',kd)};
  const go=()=>{close();if(appMode()==='vaz'){VZSOLO=true;vazOpen()}else{VZSOLO=false;render()}};
  const kd=e=>{if(e.key==='Enter'&&!set){e.preventDefault();go()}};document.addEventListener('keydown',kd);
  o.querySelectorAll('[data-vg]').forEach(b=>b.onclick=()=>{const a=b.dataset.vg;if(a==='go')go();else if(a==='set'){close();gateDlg(true)}else if(a==='tec'){close();VZSOLO=false;render()}else if(a==='save'){const v=(o.querySelector('[name=vgm]:checked')||{}).value||'vaz';if(v!==appMode())setAppMode(v);go()}});
  const f=o.querySelector('[data-vg=go],[data-vg=save]');if(f)f.focus()}
window.vzGate=vzGate;
let VZPID=null;addEventListener('message',e=>{if(e.origin!==location.origin||!e.data||e.data.type!=='lnsvaz-take'||!VZPID||!document.getElementById('vazov'))return;if(!canBom()){toast('Na úpravu výpisu nemáš oprávnenie');return}vazTake(VZPID)});
async function vazTake(pid){const p=S.items[pid];if(!p)return;try{const zk=String(p.no).toUpperCase();
    const [sp,lib]=await Promise.all([SRV.apiJ('/vaz',{method:'POST',json:{op:'sp_load',zk},quiet:true}),SRV.apiJ('/vaz/kniznica').catch(()=>({}))]);
    const d=sp&&sp.data;if(!d||!Array.isArray(d.list)||!d.list.length){toast('Vo Väzníku zatiaľ nie sú uložené žiadne spoje');return}
    const own=(lib&&lib.spj)||{},PR={...VZ.pr},TY={};for(const k in VZ.ty)TY[k]=VZ.ty[k];
    for(const k in own.pr||{}){const v=own.pr[k];if(v===null)delete PR[k];else if(v&&v.sk)PR[k]=v.sk}
    for(const k in own.ty||{}){const v=own.ty[k];if(v===null)delete TY[k];else if(v&&Array.isArray(v.it))TY[k]=v.it.map(i=>[i.pr,+i.n||0])}
    const SM=d.skmap||{};const mapPr=(id,q)=>{if(SM[id]&&byCode(SM[id]))return {c:SM[id],q};const ow=(own.pr||{})[id];if(ow&&ow.skc&&byCode(ow.skc))return {c:ow.skc,q};const nm=PR[id]||id;const x=findItem(nm);return x?{c:x.c,q}:{name:nm,q}};
    const cnt={},ex={};d.list.forEach(e=>{if(e.t)cnt[e.t]=(cnt[e.t]||0)+1;else if(e.pr){ex[e.pr]=(ex[e.pr]||0)+1;(e.acc||[]).forEach(a=>{ex[a.pr]=(ex[a.pr]||0)+(+a.n||1)})}});
    const det=Object.keys(cnt).sort().map(t=>({s:t,n:cnt[t],it:(TY[t]||[]).map(([pr,n])=>mapPr(pr,n)),note:TY[t]?'':'typ spoja nie je v databáze Väzníka'}));
    const extra=Object.entries(ex).map(([pr,q])=>({...mapPr(pr,q),note:'z 3D (jednotlivý prostriedok)'}));
    {let kv=0;det.forEach(x=>x.it.forEach(i=>{const it=i.c?byCode(i.c):null;if(/konvex/i.test((it&&it.n)||i.name||''))kv+=i.q*x.n}));Object.entries(ex).forEach(([pr,q])=>{if(/konvex/i.test(PR[pr]||pr))kv+=q});if(kv){const pl=Math.ceil(kv/1250);const x=findItem('Plyn')||cat().find(i=>/^plyn/i.test(i.n));extra.push(x?{c:x.c,q:pl,note:'plyn do klincovačky – 1 náplň na 1250 konvexov'}:{name:'Plyn do klincovačky',q:pl,note:'1 náplň na 1250 konvexov'})}}
    if(bom(pid)&&(bom(pid).det||[]).length&&!confirm('Výpis zákazky už má detaily. Nahradiť ich spojmi z LNholz?'))return;
    saveBom(pid,o=>{o.det=det;o.extra=extra;o.src='LNholz (3D)';o.file='';o.at=new Date().toISOString()});
    const unm=[...det.flatMap(x=>x.it),...extra].filter(x=>!x.c).length;
    toast(`Prevzaté: ${det.length} ${det.length===1?'typ spoja':'typov spojov'}, ${d.list.length} ${d.list.length<5?'spoje':'spojov'} v 3D`+(unm?` · ${unm} ${unm===1?'položka nie je':'položky nie sú'} v katalógu skladu`:''));vazClose();SKLD.openBom(pid)}
  catch(e){toast('Prevzatie zlyhalo: '+(e.message||e))}}

// ---------- verejné akcie ----------
// Väzník – zoznam zákaziek a rola (všetci = prehliadač, projekcia / admin / oprávnenie vaz.edit = môže prepnúť na pracovný režim)
function vazList(){return projs().map(p=>({id:p.id,no:String(p.no),t:p.title||'',c:p.client||'',pl:p.place||'',st:p.status||'',d:String(p.created||'').slice(0,10)}))}
function vazRole(){try{const A=window.AUTH;if(!A||!A.srv)return 'pro';if(A.admin||(A.me&&A.me.perms||[]).includes('vaz.edit'))return 'pro';const pp=(window.PEOPLE||{})[A.me&&A.me.login];return pp&&String(pp.dept||'').split(/[,;\s]+/).includes('projekcia')?'pro':'view'}catch(e){return 'view'}}
function vazPick(no){const p=projs().find(x=>String(x.no).toUpperCase()===String(no).toUpperCase());VZPID=p?p.id:null;try{localStorage.setItem('lnsm_vzk',String(no).toUpperCase())}catch(e){}}
window.SKLD={impSort,vazPfxGet:()=>S.items.vazpfx||null,vazPfxSave:d=>save('vazpfx',{...d,kind:'vazlib'}),order:orderDlg,dbT:dbToggle,vaz:vazOpen,vazList,vazRole,vazPick,vazSolo,gate:gateDlg,vazClose,vazReload,vazTake,add:addDlg,addType:addTypeDlg,_aq(v){ADDQ=v;clearTimeout(window._skaq);window._skaq=setTimeout(()=>{addDlg();const i=document.querySelector('.sk-add .sk-q');if(i){i.focus();i.setSelectionRange(i.value.length,i.value.length)}},200)},item:itemDlg,edit:c=>{if(!canCat()){toast('Katalóg môže meniť len správca skladu');return}editDlg(c)},move:moveDlg,csv,
  openBom(pid){S.skT='vypisy';S.skP=pid;if(S.view!=='sklad')go('sklad');else render();scrollTo(0,0)},
  det:detDlg,tim:timDlg,extra:extraDlg,issue,ret:retDlg,impXl,impLns,print:printBom,fmt:fmtDlg,
  fmtDl(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(FMT,null,2)],{type:'application/json'}));a.download='lns-vypis-vzor.json';a.click()},
  detDel(pid,i){if(!confirm('Zmazať tento detail?'))return;saveBom(pid,o=>o.det.splice(i,1));closeModal()},
  timDel(pid,i){saveBom(pid,o=>o.tim.splice(i,1));closeModal()},
  close(pid){saveBom(pid,o=>o.closed=new Date().toISOString());toast('Výpis je uzavretý')},reopen(pid){saveBom(pid,o=>delete o.closed)},
  clear(pid){if(!confirm('Vymazať celý výpis tejto zákazky? Pohyby v sklade ostanú.'))return;del(bomId(pid))},
  view3d(pid,i){const b=bom(pid);const d=b&&b.det[i];if(!d)return;modal(`<div class="sk-it"><div class="sk-ith"><div><small class="sk-code">${E((S.items[pid]||{}).no)}</small><h2>Detail ${E(d.s)} <span class="dim">· ${N(d.n)}× v projekte</span></h2></div><button class="btn sm" onclick="closeModal()">Zavrieť</button></div><div class="sk-3d big" id="sk3d"><p class="dim">Načítavam 3D…</p></div><div class="sk-comp big">${(d.it||[]).map(x=>{const it=x.c&&byCode(x.c);return `<span>${N(x.q)}× ${E(it?it.n:x.name)}</span>`}).join('')}</div>${d.note?`<p>${E(d.note)}</p>`:''}<p class="dim">Ťahaním otáčaš, kolieskom alebo dvoma prstami približuješ.</p></div>`);setTimeout(()=>{const el=document.getElementById('sk3d');if(el&&window.SK3D)SK3D.detail(el,d,byCode)},30)},
  inv(c,v){const D=S.skInv||(S.skInv={});if(v===''||v==null)delete D[c];else D[c]=+v;render()},
  invSave(){const D=S.skInv||{},st=stock();let n=0;const note='Inventúra '+new Date().toLocaleDateString('sk-SK');for(const c in D){const df=Math.round((D[c]-(st[c]||0))*1000)/1000;if(df){addMove({t:'inv',c,q:df,note});n++}}S.skInv={};toast(n?`Inventúra uložená – ${n} ${n===1?'rozdiel':'rozdielov'}`:'Bez rozdielov – nič sa nemenilo');render()},
  // pre Projekty: krátky súhrn výpisu
  summary(pid){const b=bom(pid);if(!b)return null;const {m}=need(b),is=issued(pid),st=stock();let left=0,miss=0;for(const c in m){const l=m[c]-(is[c]||0);if(l>0.0001){left++;if((st[c]||0)<l)miss++}}return {det:(b.det||[]).length,lines:Object.keys(m).length,left,miss,closed:!!b.closed}},
  catalog:cat,byCode,stock,lib:LIB};

const css=document.createElement('style');css.textContent=`
.sk-hd{display:flex;align-items:flex-start;gap:16px;margin-bottom:14px}.sk-hd h1{margin:0}.sk-hd p{margin:4px 0 0}.sk-ha{margin-left:auto;display:flex;gap:8px;flex-wrap:wrap}
.sk-tabs{display:flex;gap:2px;border-bottom:1px solid var(--line);margin-bottom:16px;overflow-x:auto;scrollbar-width:none}.sk-tabs::-webkit-scrollbar{display:none}
.sk-tabs button{all:unset;cursor:pointer;padding:9px 14px 10px;font-size:14px;font-weight:550;color:var(--muted);border-bottom:2.5px solid transparent;margin-bottom:-1px;white-space:nowrap}.sk-tabs button:hover{color:var(--ink)}.sk-tabs button.on{color:var(--ink);border-bottom-color:#4FB57F}
.sk-kpi{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border:1px solid var(--line);border-radius:12px;background:var(--surface);margin-bottom:14px}.sk-kpi>div,.sk-kpi>button{padding:12px 16px;border-left:1px solid var(--line2)}.sk-kpi>button{all:unset;box-sizing:border-box;padding:12px 16px;border-left:1px solid var(--line2);cursor:pointer;border-radius:0}.sk-kpi>button:hover{background:var(--hover)}.sk-kpi>:first-child{border-left:0}.sk-lowc{display:flex;gap:10px;align-items:center;padding:8px 12px;background:#fdf3e1;color:#7a4b00;font-size:12.5px;border-bottom:1px solid var(--line2)}.sk-lowc button{margin-left:auto;font-size:12px;background:none;border:0;color:inherit;cursor:pointer;text-decoration:underline}.sk-ln{color:inherit;text-decoration:none}.sk-ln:hover{text-decoration:underline}.sk-kpi span{display:block;font-size:12px;color:var(--muted)}.sk-kpi b{font-size:22px;font-weight:650;font-variant-numeric:tabular-nums}
.sk-g2{display:grid;grid-template-columns:1fr 1fr;gap:14px;align-items:start}
.sk-card{border:1px solid var(--line);border-radius:12px;background:var(--surface);padding:14px 16px;margin-bottom:14px}.sk-card h3{margin:0 0 8px;font-size:14.5px}.sk-pad0{padding:0}
.sk-empty{padding:12px 16px;margin:0;font-size:13.5px}
.sk-tl{display:flex;flex-direction:column}.sk-tr{all:unset;box-sizing:border-box;display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:4px 12px;align-items:center;padding:8px 4px;border-top:1px solid var(--line2);cursor:pointer;font-size:13px}.sk-tr:first-child{border-top:0}.sk-tr:hover{background:var(--hover)}
.sk-tr .sk-min{grid-column:2/4;font-size:11.5px;color:var(--muted)}.sk-card.sk-pad0 .sk-tr{padding:9px 16px}.sk-mv{cursor:default}.sk-mv:hover{background:none}
.sk-code{font-size:11.5px;font-weight:650;color:var(--muted);font-variant-numeric:tabular-nums;letter-spacing:.02em}
.sk-nm{min-width:0}.sk-nm b{font-weight:550}.sk-nm small{color:var(--muted)}
.sk-q{font-variant-numeric:tabular-nums;font-weight:600;white-space:nowrap}.bad{color:#EE7B6A!important}.warn{color:#E0A33A!important}.pos{color:#4FB57F}.neg{color:var(--ink)}
.sk-mt{font-size:11px;font-weight:650;padding:2px 7px;border-radius:5px;background:var(--line2);white-space:nowrap}.sk-mt.t-in,.sk-mt.t-ret{color:#4FB57F}.sk-mt.t-out{color:#6FA3D8}.sk-mt.t-scrap{color:#EE7B6A}.sk-mt.t-inv{color:#E0A33A}
.sk-cat{display:grid;grid-template-columns:250px minmax(0,1fr);gap:14px;align-items:start}
.sk-cats{display:flex;flex-direction:column;gap:2px;position:sticky;top:12px}.sk-cats>button{all:unset;cursor:pointer;display:flex;gap:10px;align-items:center;padding:8px 10px;border-radius:9px}.sk-cats>button:hover,.sk-cats>button.on{background:var(--hover)}.sk-cats>button.on b{color:var(--ink)}
.sk-dbh{display:flex;align-items:center;gap:14px;margin-bottom:10px;flex-wrap:wrap}.sk-seg{display:inline-flex;border:1px solid var(--line);border-radius:9px;overflow:hidden}.sk-seg button{all:unset;cursor:pointer;padding:6px 12px;font-size:13px;color:var(--muted)}.sk-seg button+button{border-left:1px solid var(--line)}.sk-seg button.on{background:var(--hover);color:var(--ink);font-weight:600}
.sk-dbr{display:grid;grid-template-columns:48px minmax(0,1.4fr) minmax(0,1fr) 90px 48px;gap:10px;align-items:center}.sk-dbr.fav .sk-nm b{color:var(--ink)}.sk-dbt{font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.sk-star{all:unset;cursor:pointer;width:32px;height:32px;display:inline-flex;align-items:center;justify-content:center;border-radius:8px}.sk-star:hover{background:var(--hover)}.sk-star svg{width:19px;height:19px;fill:none;stroke:var(--muted);stroke-width:1.6;stroke-linejoin:round}.sk-star.on svg{fill:#D9A93A;stroke:#D9A93A}.sk-star:disabled{cursor:default}
@media(max-width:900px){.sk-dbr{grid-template-columns:40px minmax(0,1fr) auto 40px}.sk-dbt{display:none}}
.sk-subs{display:flex;flex-direction:column;gap:1px;margin:2px 0 6px 40px;border-left:1px solid var(--line);padding-left:6px}.sk-subs button{all:unset;cursor:pointer;display:flex;justify-content:space-between;gap:8px;font-size:12.5px;color:var(--muted);padding:4px 8px;border-radius:7px}.sk-subs button:hover{background:var(--hover);color:var(--ink)}.sk-subs button.on{color:var(--ink);font-weight:600;background:var(--hover)}.sk-subs i{font-style:normal;font-size:11px;opacity:.7}
.sk-cats b{display:block;font-size:13.5px;font-weight:600}.sk-cats small{font-size:11.5px;color:var(--muted)}.sk-ci{width:20px;height:20px;flex:none;fill:none;stroke:var(--muted);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
input.sk-q{width:100%;box-sizing:border-box;height:36px;border:1px solid var(--line);border-radius:9px;padding:0 12px;font:inherit;font-size:13.5px;background:var(--surface);color:var(--ink);margin-bottom:8px;font-weight:400}
.sk-addc{all:unset;cursor:pointer;font-size:13px;font-weight:600;color:#4FB57F;padding:8px 10px}
.sk-tab,.sk-tab0{border:1px solid var(--line);border-radius:12px;background:var(--surface);overflow:hidden}.sk-tab0{border:0;border-radius:0;border-top:1px solid var(--line2)}
.sk-th,.sk-row{display:grid;grid-template-columns:90px minmax(0,1fr) 110px 110px 110px;gap:12px;align-items:center;padding:9px 16px}.sk-th{font-size:11.5px;color:var(--muted);font-weight:600;background:var(--line2)}
.sk-row{all:unset;box-sizing:border-box;width:100%;display:grid;grid-template-columns:90px minmax(0,1fr) 110px 110px 110px;gap:12px;align-items:center;padding:9px 16px;border-top:1px solid var(--line2);font-size:13px;cursor:pointer}.sk-row:hover{background:var(--hover)}div.sk-row{cursor:default}div.sk-row:hover{background:none}
.sk-row .sk-nm small{display:block;font-size:11.5px}.r{text-align:right;font-variant-numeric:tabular-nums}
.sk-inv input{width:100px;height:30px;text-align:right;box-sizing:border-box}
.sk-bl{grid-template-columns:100px minmax(0,1fr) 80px 150px 140px}.sk-tm{grid-template-columns:minmax(0,1.2fr) minmax(0,1fr) 90px 60px 90px 80px}.sk-ln{grid-template-columns:80px minmax(0,1fr) 100px 100px 100px 150px}
.sk-st{font-style:normal;font-size:11.5px;font-weight:600;padding:2px 8px;border-radius:999px;background:var(--line2);color:var(--muted);white-space:nowrap}.sk-st.info{color:#6FA3D8}.sk-st.warn{color:#E0A33A}.sk-st.ok{color:#4FB57F}.sk-st.bad{color:#EE7B6A}
.sk-fbar{display:flex;gap:10px;align-items:center;margin-bottom:12px;flex-wrap:wrap}.sk-fbar input.sk-q{max-width:340px;margin:0}.sk-hint{font-size:12.5px;margin:-4px 0 12px}
.sk-dd{position:relative}.sk-dd>button{all:unset;cursor:pointer;display:flex;align-items:center;gap:6px;height:34px;padding:0 10px 0 12px;border:1px solid var(--line);border-radius:9px;background:var(--surface);font-size:13px}.sk-dd>button span{color:var(--muted)}.sk-dd>button b{font-weight:600}.sk-dd>button svg{width:14px;height:14px;fill:none;stroke:var(--muted);stroke-width:2}.sk-dd.op>button,.sk-dd.on>button{border-color:#4FB57F}
.sk-ddm{position:absolute;top:calc(100% + 4px);left:0;min-width:180px;z-index:60;background:var(--surface);border:1px solid var(--line);border-radius:10px;box-shadow:0 14px 34px -14px rgba(0,0,0,.5);padding:4px}.sk-ddm button{all:unset;box-sizing:border-box;cursor:pointer;width:100%;display:flex;gap:8px;padding:7px 10px;border-radius:7px;font-size:13px;white-space:nowrap}.sk-ddm button:hover{background:var(--hover)}.sk-ddm button.on{font-weight:600}.sk-ddm i{font-style:normal;color:#4FB57F;margin-left:auto}
.sk-bh{display:flex;align-items:flex-start;gap:14px;margin-bottom:14px;flex-wrap:wrap}.sk-bt{flex:1;min-width:200px}.sk-bt h2{margin:0;font-size:20px}.sk-bt p{margin:3px 0 0;font-size:12.5px}.sk-ba{display:flex;gap:6px;flex-wrap:wrap}
.sk-sh{display:flex;align-items:center;gap:10px;padding:12px 16px;flex-wrap:wrap}.sk-sh h3{margin:0}.sk-sh .dim{font-size:12.5px}
.sk-dl2{border-top:1px solid var(--line2)}.sk-det{display:grid;grid-template-columns:62px minmax(0,1fr) auto;gap:12px;align-items:center;padding:10px 16px;border-top:1px solid var(--line2)}.sk-det:first-child{border-top:0}
.sk-sym{all:unset;cursor:pointer;width:54px;height:48px;border-radius:9px;background:var(--line2);display:flex;flex-direction:column;align-items:center;justify-content:center;font-weight:750;font-size:15px;letter-spacing:.02em}.sk-sym small{font-size:9.5px;font-weight:700;color:#4FB57F;letter-spacing:.06em}.sk-sym:hover{background:var(--hover);box-shadow:inset 0 0 0 1px #4FB57F}
.sk-dn b{font-size:14px}.sk-comp{display:flex;flex-wrap:wrap;gap:4px 14px;margin-top:3px;font-size:12.5px;color:var(--muted)}.sk-comp span{white-space:nowrap}.sk-comp.big{font-size:13.5px;color:var(--ink);margin:10px 0}
.sk-tsum{display:flex;flex-wrap:wrap;gap:6px 18px;padding:10px 16px;border-top:1px solid var(--line2);font-size:12.5px;color:var(--muted);background:var(--line2)}.sk-tsum b{color:var(--ink)}
.sk-warn{margin:0;padding:10px 16px;border-top:1px solid var(--line2);font-size:12.5px;color:#E0A33A}.sk-warn ul{margin:4px 0 0;padding-left:18px;color:var(--ink2)}
.sk-foot{display:flex;gap:8px;justify-content:flex-end;align-items:center;margin-top:-4px}
.modal:has(.sk-it){max-width:920px}.sk-it{width:100%}.sk-ith{display:flex;justify-content:space-between;gap:12px;align-items:flex-start;margin-bottom:12px}.sk-ith h2{margin:2px 0 0}.sk-ith p{margin:2px 0 0;font-size:12.5px}
.sk-itg{display:grid;grid-template-columns:1.1fr 1fr;gap:16px}.sk-3d{position:relative;height:300px;border-radius:12px;background:radial-gradient(circle at 50% 35%,#3a3f45,#1b1d20);overflow:hidden;display:flex;align-items:center;justify-content:center;touch-action:none}.sk-3d.big{height:min(56vh,460px)}.sk-3d canvas{display:block;width:100%!important;height:100%!important}.sk-3d .dim{color:#aaa}
.sk-kv{display:grid;grid-template-columns:1fr 1fr;gap:1px;background:var(--line2);border:1px solid var(--line2);border-radius:10px;overflow:hidden}.sk-kv>div{background:var(--surface);padding:8px 12px}.sk-kv span{display:block;font-size:11.5px;color:var(--muted)}.sk-kv b{font-size:16px;font-variant-numeric:tabular-nums}
.sk-dl{display:grid;grid-template-columns:auto 1fr;gap:4px 12px;font-size:13px;margin:12px 0}.sk-dl dt{color:var(--muted)}.sk-dl dd{margin:0}
.sk-ia{display:flex;gap:6px;flex-wrap:wrap}.sk-h3{font-size:14px;margin:16px 0 6px}
.sk-lbl{display:block;font-size:12.5px;color:var(--muted);margin:6px 0}.sk-dr{display:grid;grid-template-columns:minmax(0,1fr) 90px auto;gap:6px;margin-bottom:6px}
.sk-iss{display:flex;flex-direction:column;max-height:50vh;overflow:auto;border:1px solid var(--line2);border-radius:10px}.sk-iss label{display:grid;grid-template-columns:70px minmax(0,1fr) 90px 26px;gap:8px;align-items:center;padding:7px 10px;border-top:1px solid var(--line2);font-size:13px}.sk-iss label:first-child{border-top:0}.sk-iss input{height:30px;text-align:right}.sk-iss em{font-style:normal;color:var(--muted);font-size:12px}.sk-iss i{grid-column:2/5;font-style:normal;font-size:11.5px}
.sk-ico{width:34px;height:34px;object-fit:contain;display:block}.sk-ico.sm{width:26px;height:26px;flex:none}.sk-nmi{display:flex;align-items:center;gap:8px}
.sk-ci2{grid-template-columns:44px 80px minmax(0,1fr) 110px 110px 110px!important}
.modal:has(.sk-add){max-width:880px}.sk-add .sk-q{margin:4px 0 10px}.sk-agh{font-size:12px;font-weight:650;color:var(--muted);margin:12px 2px 6px}
.sk-ag{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:8px}.sk-ag button{all:unset;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:6px;padding:10px 8px;border:1px solid var(--line);border-radius:12px;text-align:center;font-size:12.5px;line-height:1.3;background:var(--surface)}
.sk-ag button:hover{border-color:#4FB57F;background:var(--hover)}.sk-ag img{width:72px;height:72px;object-fit:contain}.sk-agf{margin-top:14px;text-align:right}
.sk-aico{width:64px;height:64px;object-fit:contain;background:var(--line2);border-radius:12px}
.sk-ap{border:1px solid var(--line2);border-radius:10px;max-height:200px;overflow:auto}.sk-ap>div{display:grid;grid-template-columns:80px minmax(0,1fr) auto;gap:10px;padding:7px 12px;border-top:1px solid var(--line2);font-size:13px}.sk-ap>div:first-child{border-top:0}.sk-ap .dup{opacity:.55}.sk-ap i{font-style:normal;font-size:11.5px;color:#E0A33A}
#vzgate{position:fixed;inset:0;z-index:1600;background:rgba(8,9,11,.82);backdrop-filter:blur(6px);display:grid;place-items:center}#vzgate .vg{width:min(420px,90vw);background:var(--surface,#16171A);border:1px solid var(--line,#26282C);border-radius:16px;padding:24px;box-shadow:0 30px 80px -30px rgba(0,0,0,.8)}#vzgate h2{margin:0 0 6px;font-size:20px}#vzgate p{margin:0 0 16px;color:var(--muted,#8B929B);font-size:13.5px}#vzgate .vgb{display:flex;flex-direction:column;gap:8px}#vzgate .vgb .btn{width:100%;justify-content:center;min-height:44px}#vzgate .vgb small{opacity:.6;margin-left:8px;font-size:11px}#vzgate .vgo{display:flex;flex-direction:column;gap:8px;margin-bottom:16px}#vzgate .vgo label{display:flex;gap:10px;align-items:flex-start;padding:10px 12px;border:1px solid var(--line,#26282C);border-radius:12px;cursor:pointer}#vzgate .vgo label:has(input:checked){border-color:#4FB57F}#vzgate .vgo input{margin-top:3px;accent-color:#4FB57F}#vzgate .vgo b{display:block;font-size:14px}#vzgate .vgo small{color:var(--muted,#8B929B);font-size:12px}
#vazov .vzld{position:absolute;inset:0;z-index:2;background:radial-gradient(ellipse 1100px 800px at 50% 45%,#131315,#08080A 72%);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:26px;transition:opacity .35s}#vazov .vzld.out{opacity:0;pointer-events:none}#vazov .vzld img{width:min(300px,62vw)}#vazov .vzld p{margin:0;color:#8B929B;font-size:13px}#vazov .vzld .lnbg{position:absolute}#vazov .vzlb{position:relative;width:min(200px,46vw);height:2px;border-radius:2px;background:rgba(255,255,255,.06);overflow:hidden}#vazov .vzlb i{display:block;height:100%;width:40%;border-radius:2px;background:linear-gradient(90deg,transparent,#8E2A40,#D47A88);animation:vzlb 1.1s ease-in-out infinite}@keyframes vzlb{0%{transform:translateX(-100%)}100%{transform:translateX(260%)}}
#vazov{position:fixed;inset:0;z-index:1500;background:var(--bg,#111);display:flex;flex-direction:column;padding-top:env(safe-area-inset-top)}#vazov iframe{flex:1;border:0;width:100%;background:#0B0B0D}
.vz-bar{display:flex;align-items:center;gap:12px;padding:8px 14px calc(8px);padding-top:calc(8px + env(safe-area-inset-top));background:var(--surface);border-bottom:1px solid var(--line)}.vz-bar b{font-size:14px}.vz-bar .dim{font-size:13px}
html.vz-on body{overflow:hidden}
.sk-pre{background:var(--line2);border-radius:10px;padding:12px;font-size:11.5px;max-height:44vh;overflow:auto;white-space:pre}.sk-ul{font-size:13px;padding-left:18px}
@media(max-width:900px){.sk-subs{flex-direction:row;flex-wrap:wrap;margin:4px 0;border:0;padding:0;width:100%}.sk-subs button{border:1px solid var(--line);padding:4px 9px}.sk-g2,.sk-cat,.sk-itg{grid-template-columns:1fr}.sk-cats{position:static;flex-direction:row;flex-wrap:wrap}.sk-cats>button{padding:6px 8px}.sk-cats small{display:none}.sk-kpi{grid-template-columns:1fr 1fr}.sk-kpi>div:nth-child(3){border-left:0}.sk-kpi>div:nth-child(n+3){border-top:1px solid var(--line2)}}
@media(max-width:700px){.sk-ci2{grid-template-columns:40px minmax(0,1fr) auto!important}.sk-ci2>.sk-code{display:none}.sk-ci2>span:first-child{grid-row:1/3}.sk-ci2>.sk-nm{grid-column:2!important}.sk-ci2>.r{grid-column:3!important}.sk-hd{flex-wrap:wrap}.sk-ha{margin-left:0}.sk-th{display:none}.sk-row{grid-template-columns:minmax(0,1fr) auto!important;gap:2px 10px;padding:10px 12px}.sk-row>*:nth-child(1){grid-column:1}.sk-row>.sk-nm{grid-column:1}.sk-row>.r{grid-column:2;grid-row:1/3}.sk-row>.r~.r{display:none}.sk-ln>.r:last-child,.sk-bl>span:nth-child(4){display:block!important;grid-column:1/3;grid-row:auto;text-align:left}
 .sk-det{grid-template-columns:54px minmax(0,1fr);padding:10px 12px}.sk-da{grid-column:1/3}.sk-sh{padding:10px 12px}.sk-3d{height:240px}}

/* sklad – nový prehľad */
html body main#main:has(.sk){max-width:1400px}
.sk2kp{display:flex;flex-wrap:wrap;gap:8px;margin:4px 0 14px}
.sk2k{all:unset;cursor:pointer;display:flex;align-items:baseline;gap:8px;padding:10px 16px;border-radius:12px;background:#131416;transition:background .12s}.sk2k:hover{background:#18191c}
.sk2k b{font-size:20px;font-weight:600;font-variant-numeric:tabular-nums}.sk2k b.bad{color:#e08a7e}.sk2k span{font-size:12.5px;color:var(--muted)}
.sk2g{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:14px;align-items:start}.sk2col{display:flex;flex-direction:column;gap:14px}
.sk2c{border-radius:16px;background:#131416;padding:6px 8px 8px}
.sk2c header{display:flex;align-items:center;gap:10px;padding:10px 10px 8px}.sk2c header h3{margin:0;font-size:14.5px;font-weight:600}.sk2c header span{flex:1;font-size:12px;color:var(--muted)}
.sk2r{all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;gap:12px;width:100%;padding:8px 10px;border-radius:10px;transition:background .12s}.sk2r:hover{background:rgba(255,255,255,.035)}.sk2r.nob{cursor:default}.sk2r.nob:hover{background:none}.sk2r.sm{padding:6px 10px}
.sk2d{width:52px;flex:none;display:flex;flex-direction:column;align-items:center;line-height:1.15;padding:4px 0;border-radius:8px;background:rgba(255,255,255,.035)}.sk2d b{font-size:13px;font-weight:600;font-variant-numeric:tabular-nums}.sk2d small{font-size:10.5px;color:var(--muted)}.sk2d.late{background:rgba(224,138,126,.12)}.sk2d.late b{color:#e08a7e}
.sk2d.sm{width:auto;background:none;align-items:flex-start;padding:0}
.sk2n{flex:1;min-width:0;display:flex;flex-direction:column}.sk2n b{font-size:13.5px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.sk2n small{font-size:11.5px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.sk2s{font-style:normal;font-size:11.5px;padding:3px 9px;border-radius:7px;white-space:nowrap;flex:none}.sk2s.ok{color:#9fd8b0;background:rgba(126,210,154,.1)}.sk2s.warn{color:#e4c48a;background:rgba(215,183,121,.1)}.sk2s.bad{color:#f0a196;background:rgba(224,138,126,.12)}.sk2s.mut{color:var(--muted);background:rgba(255,255,255,.04)}
.sk2i{width:30px;height:30px;flex:none;display:grid;place-items:center}.sk2i .sk-ico,.sk2i svg{width:28px!important;height:28px!important}
.sk2q{font-size:13px;font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap}.sk2q.bad,.sk2q.neg{color:#e08a7e}.sk2q.warn{color:#e4c48a}.sk2q.pos{color:#8fd0a0}
.sk2t{width:22px;height:22px;border-radius:6px;flex:none;display:grid;place-items:center;font-style:normal;font-size:13px;font-weight:600;background:rgba(255,255,255,.05);color:var(--ink2)}.sk2t.t-in,.sk2t.t-ret{color:#8fd0a0}.sk2t.t-out,.sk2t.t-scrap{color:#e08a7e}
.sk2e{margin:4px 10px 10px;font-size:12.5px;color:var(--muted)}
.sk2more{all:unset;cursor:pointer;display:block;margin:4px auto 2px;font-size:12px;color:#c9a96a;padding:4px 10px;border-radius:7px}.sk2more:hover{background:rgba(255,255,255,.04)}.sk2more.in{margin:0 0 0 auto}
.sk2ol{display:flex;flex-direction:column;gap:2px;max-height:50vh;overflow:auto;margin:10px 0 16px}.sk2ol div{display:grid;grid-template-columns:70px minmax(0,1fr) auto;gap:12px;padding:6px 4px;border-bottom:1px solid rgba(255,255,255,.05);font-size:13px}.sk2ol span{color:var(--muted);font-variant-numeric:tabular-nums}.sk2ol em{font-style:normal;font-weight:600}
.sk2bh{grid-template-columns:90px minmax(0,1fr) 80px 200px!important}
.sk2tg{display:inline-flex!important;flex:none!important;width:auto!important;white-space:nowrap;align-items:center;gap:6px;font-size:12.5px;color:var(--muted);margin-left:12px;cursor:pointer}.sk2tg input{accent-color:#d7b779;width:15px!important;height:15px;flex:none;margin:0}
/* materiál – hustejšie riadky */
html body #main .sk .sk-row{padding-top:5px!important;padding-bottom:5px!important;min-height:0}html body #main .sk .sk-row .sk-ico{width:26px!important;height:26px!important}
@media(max-width:1000px){.sk2g{grid-template-columns:1fr}}
`;document.head.appendChild(css);
})();
