/* LNStatik – Môj panel pre projekciu: osobný blog + Fígle (tipy pre projektanta) */
(function(){
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const me=()=>(window.AUTH&&AUTH.me)||{};
const login=()=>me().login||'local';
const nid=()=>'pn'+Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const lg=()=>window.LANG==='hu'?'hu-HU':'sk-SK';
function when(s){const d=new Date(s);if(isNaN(d))return '';const t=new Date();const dd=Math.round((new Date(t.toDateString())-new Date(d.toDateString()))/864e5);
  if(dd===0)return 'dnes '+d.toLocaleTimeString(lg(),{hour:'2-digit',minute:'2-digit'});if(dd===1)return 'včera';if(dd<7)return d.toLocaleDateString(lg(),{weekday:'long'});return d.toLocaleDateString(lg(),{day:'numeric',month:'numeric',year:d.getFullYear()===t.getFullYear()?undefined:'numeric'})}

// ================= Osobný blog =================
const TYP={note:['Poznámka','M5 4h10l4 4v12H5z M14 4v5h5'],todo:['Úloha','M5 12l4 4 10-10'],idea:['Nápad','M9 18h6 M10 21h4 M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z']};
const COL=['','#4FB57F','#6FA3D8','#E0A867','#EE7B6A','#B07CD8'];
let CUR=null,BQ='',BF='';const T={};
const notes=()=>Object.entries(S.items).filter(([,v])=>v&&v.kind==='pnote'&&v.owner===login()).map(([id,v])=>({...v,id}));
function silent(id,o){S.items[id]=o;clearTimeout(T[id]);T[id]=setTimeout(()=>{const c=JSON.parse(JSON.stringify(S.items[id]||{}));delete c.id;if(!S.items[id])return;if(typeof col!=='undefined'&&col)(Q[id]=(Q[id]||Promise.resolve()).then(()=>col.doc(id).set(c))).catch(()=>toast('Uloženie zlyhalo. Skús to znova.'))},600)}
const icon=(d,c='')=>`<svg class="pbi ${c}" viewBox="0 0 24 24"><path d="${d}"/></svg>`;
function blog(){const all=notes();const q=BQ.toLowerCase();
  const L=all.filter(n=>(!BF||n.typ===BF||(BF==='open'&&n.typ==='todo'&&!n.done))&&(!q||(n.title+' '+n.text).toLowerCase().includes(q)))
    .sort((a,b)=>(!!b.pin-!!a.pin)||((a.typ==='todo'&&a.done)-(b.typ==='todo'&&b.done))||String(b.upd||b.at).localeCompare(String(a.upd||a.at)));
  if(CUR&&!S.items[CUR])CUR=null;const n=CUR?{...S.items[CUR],id:CUR}:null;
  const open=all.filter(x=>x.typ==='todo'&&!x.done).length;
  const chip=(k,t,c)=>`<button class="pbf ${BF===k?'on':''}" onclick="PNL.bf('${k}')">${t}${c!=null?` <em>${c}</em>`:''}</button>`;
  return `<div class="pblog ${n?'ed':''}"><div class="pbside">
    <div class="pbtop"><button class="btn p pbnew" onclick="PNL.add('note')">+ Nová poznámka</button><button class="btn pbq" title="Nová úloha" onclick="PNL.add('todo')">${icon(TYP.todo[1])}</button><button class="btn pbq" title="Nový nápad" onclick="PNL.add('idea')">${icon(TYP.idea[1])}</button></div>
    <input class="pnsr" placeholder="Hľadať v poznámkach…" value="${esc(BQ)}" oninput="PNL.bq(this.value)">
    <div class="pbfs">${chip('','Všetko',all.length)}${chip('note','Poznámky')}${chip('open','Úlohy',open)}${chip('idea','Nápady')}</div>
    <div class="pnl" id="pnl">${listHtml(L)}</div></div>
   <div class="pbmain">${n?editor(n):`<div class="pbempty">${icon(TYP.note[1])}<b>Tvoj osobný zápisník</b><span>Poznámky, úlohy a nápady vidíš len ty – nikto iný, ani administrátor.</span><button class="btn p" onclick="PNL.add('note')">Napísať prvú poznámku</button></div>`}</div></div>`}
function listHtml(L){if(!L.length)return `<p class="dim pbnone">${BQ||BF?'Nič sa nenašlo.':'Zatiaľ prázdne.'}</p>`;
  return L.map(x=>{const first=String(x.text||'').split('\n').find(l=>l.trim())||'';
    return `<button class="pbit ${CUR===x.id?'on':''} ${x.typ==='todo'&&x.done?'done':''}" style="--c:${x.color||'transparent'}" onclick="PNL.open('${x.id}')">
      ${x.typ==='todo'?`<span class="pbck ${x.done?'on':''}" onclick="event.stopPropagation();PNL.done('${x.id}')">${icon(TYP.todo[1])}</span>`:icon(TYP[x.typ||'note'][1],'pnti')}
      <span class="pbtx"><b>${esc(x.title||'Bez názvu')}</b><small>${esc(first.slice(0,90))}</small></span><span class="pbmeta">${x.pin?'<i class="pbpin">●</i>':''}<time>${esc(when(x.upd||x.at))}</time></span></button>`}).join('')}
function editor(n){return `<div class="pbed" style="--c:${n.color||'var(--line)'}">
   <div class="pbbar"><button class="btn sm pbbk" onclick="PNL.open(null)">‹ Späť</button>
    <div class="pbtyp">${Object.entries(TYP).map(([k,[t,d]])=>`<button class="${(n.typ||'note')===k?'on':''}" onclick="PNL.set('typ','${k}',1)" title="${t}">${icon(d)}<span>${t}</span></button>`).join('')}</div>
    <span class="pjsp"></span>
    <div class="pbcol">${COL.map(c=>`<button class="${(n.color||'')===c?'on':''}" style="--k:${c||'var(--line)'}" onclick="PNL.set('color','${c}',1)" title="Farba"></button>`).join('')}</div>
    <button class="btn sm ${n.pin?'on':''}" onclick="PNL.set('pin',${!n.pin},1)" title="Pripnúť hore">${n.pin?'Pripnuté':'Pripnúť'}</button>
    <button class="btn sm" onclick="PNL.rm('${n.id}')" title="Zmazať">Zmazať</button></div>
   ${n.typ==='todo'?`<button class="pbdone" onclick="PNL.done('${n.id}')"><span class="pbck ${n.done?'on':''}">${icon(TYP.todo[1])}</span>${n.done?'Hotovo':'Označiť ako hotové'}</button>`:''}
   <input class="pbtitle" placeholder="Nadpis" value="${esc(n.title||'')}" oninput="PNL.set('title',this.value)">
   <textarea class="pbtext" placeholder="Píš… (zoznam začni pomlčkou)" oninput="PNL.set('text',this.value);this.style.height='auto';this.style.height=this.scrollHeight+'px'">${esc(n.text||'')}</textarea>
   <div class="pbfoot dim">Vytvorené ${esc(when(n.at))}${n.upd?' · upravené '+esc(when(n.upd)):''} · ukladá sa samo</div></div>`}
function relist(){const el=document.getElementById('pnl');if(!el)return;const s=blog();const t=document.createElement('div');t.innerHTML=s;const nl=t.querySelector('#pnl');if(nl)el.innerHTML=nl.innerHTML}
function fit(){const t=document.querySelector('.pbtext');if(t){t.style.height='auto';t.style.height=t.scrollHeight+'px'}}

// ================= Fígle – tipy pre projektanta =================
const FIG0='2_Design/TECTUM/Fígle';const FIG_=()=>FIG0+'/'+SETS[curSet()][0];
let FP=0,FL=null,FDOC=null,FPG=1,FCUR=null;
const tbl=(h,r)=>`<table class="fgt"><thead><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${r.map(x=>`<tr>${x.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const P_PROJ=[
 {t:'Drevo – pevnostné triedy',k:'Materiál',h:()=>`<p class="fgl">Charakteristické hodnoty podľa EN 338 (rastlé drevo) a EN 14080 (lepené lamelové drevo). Pevnosti v N/mm², moduly v kN/mm², hustoty v kg/m³.</p>
  ${tbl(['','C16','C24','C30','GL24h','GL28h'],[
   ['f<sub>m,k</sub> ohyb','16','24','30','24','28'],['f<sub>t,0,k</sub> ťah ∥','8,5','14,5','19','19,2','22,3'],['f<sub>c,0,k</sub> tlak ∥','17','21','24','24','28'],
   ['f<sub>c,90,k</sub> tlak ⊥','2,2','2,5','2,7','2,5','2,5'],['f<sub>v,k</sub> šmyk','3,2','4,0','4,0','3,5','3,5'],
   ['E<sub>0,mean</sub>','8,0','11,0','12,0','11,5','12,6'],['E<sub>0,05</sub>','5,4','7,4','8,0','9,6','10,5'],['ρ<sub>k</sub>','310','350','380','385','425'],['ρ<sub>mean</sub>','370','420','460','420','460']])}
  <div class="fgbox"><b>Na čo myslieť</b><ul><li>Štandard krovov je <b>C24</b>, pri väčších rozponoch a väzniciach zvážiť <b>GL24h</b> – menší dotvarovanie a presné rozmery.</li><li>Tlak kolmo na vlákna (f<sub>c,90</sub>) rozhoduje pri uložení krokví na pomúrnicu – skontroluj dĺžku uloženia.</li><li>Pre KVH (hranoly) platí trieda C24, vlhkosť 15 ± 3 %.</li></ul></div>`},
 {t:'Súčinitele – k<sub>mod</sub>, γ<sub>M</sub>, k<sub>def</sub>',k:'Posudok',h:()=>`<p class="fgl">EN 1995-1-1, rastlé a lepené drevo. Návrhová hodnota: X<sub>d</sub> = k<sub>mod</sub> · X<sub>k</sub> / γ<sub>M</sub>.</p>
  ${tbl(['Trieda trvania zaťaženia','Príklad','TP 1, 2','TP 3'],[['stále','vlastná tiaž','0,60','0,50'],['dlhodobé','sklad','0,70','0,55'],['strednodobé','úžitkové zaťaženie','0,80','0,65'],['krátkodobé','sneh (podľa NA)','0,90','0,70'],['okamžité','vietor, mimoriadne','1,10','0,90']])}
  <div class="fgcols">${tbl(['γ<sub>M</sub>',''],[['rastlé drevo','1,30'],['lepené lamelové','1,25'],['LVL, preglejka','1,20'],['spoje','1,30']])}
  ${tbl(['k<sub>def</sub>','TP 1','TP 2','TP 3'],[['rastlé / lepené','0,60','0,80','2,00']])}</div>
  <div class="fgbox"><b>Triedy prostredia</b><ul><li><b>TP 1</b> – vykurovaný interiér (vlhkosť dreva ≤ 12 %).</li><li><b>TP 2</b> – kryté, nevykurované; bežný krov pod krytinou.</li><li><b>TP 3</b> – vonkajšie prostredie bez krytia, presahy krokví vystavené počasiu.</li><li>Pri kombinácii zaťažení rozhoduje k<sub>mod</sub> zaťaženia s <b>najkratším</b> trvaním.</li></ul></div>`},
 {t:'Priehyby a kombinácie',k:'Posudok',h:()=>`<p class="fgl">Odporúčané limity EN 1995-1-1, tab. 7.2 (presné hodnoty určuje národná príloha / dohoda s investorom).</p>
  ${tbl(['Prvok','w<sub>inst</sub>','w<sub>net,fin</sub>','w<sub>fin</sub>'],[['nosník na dvoch podperách','L/300 – L/500','L/250 – L/350','L/150 – L/300'],['konzola','L/150 – L/250','L/125 – L/175','L/75 – L/150']])}
  <div class="fgbox"><b>Kombinácie (EN 1990)</b><ul><li>MSÚ: <b>1,35 · G + 1,5 · Q<sub>1</sub> + 1,5 · ψ<sub>0</sub> · Q<sub>i</sub></b></li><li>ψ<sub>0</sub>: sneh 0,5 (do 1 000 m n. m.), vietor 0,6.</li><li>ψ<sub>2</sub>: sneh 0, vietor 0 → kvázi-stála kombinácia pre dotvarovanie je často len G.</li><li>w<sub>fin</sub> = w<sub>inst</sub> · (1 + k<sub>def</sub>) pre stále, w<sub>inst</sub> · (1 + ψ<sub>2</sub> · k<sub>def</sub>) pre premenné.</li></ul></div>
  <div class="fgbox g"><b>Rýchly odhad výšky krokvy</b><p>h ≈ L / 20 až L / 24 (L = vodorovné rozpätie medzi podperami). Len na prvé nacenenie – vždy over výpočtom.</p></div>`},
 {t:'Sneh a vietor',k:'Zaťaženie',h:()=>`<p class="fgl">EN 1991-1-3 a EN 1991-1-4. Hodnoty s<sub>k</sub> a v<sub>b,0</sub> vždy podľa mapy národnej prílohy pre danú lokalitu a nadmorskú výšku.</p>
  <div class="fgbox"><b>Sneh na streche</b><p class="fgf">s = μ<sub>1</sub> · C<sub>e</sub> · C<sub>t</sub> · s<sub>k</sub></p></div>
  ${tbl(['Sklon α','0° – 30°','30° – 60°','≥ 60°'],[['μ<sub>1</sub> (sedlová, pultová)','0,8','0,8 · (60 − α) / 30','0']])}
  <p class="fgl">C<sub>e</sub> = 1,0 bežná krajina, 0,8 veterná, 1,2 chránená · C<sub>t</sub> = 1,0. Pri snehových zábranách počítaj μ<sub>1</sub> = 0,8 aj nad 30°.</p>
  <div class="fgbox"><b>Vietor – základný tlak</b><p class="fgf">q<sub>b</sub> = ½ · ρ · v<sub>b</sub>² &nbsp;(ρ = 1,25 kg/m³)</p></div>
  ${tbl(['v<sub>b</sub> [m/s]','22','24','26','28','30'],[['q<sub>b</sub> [kN/m²]','0,30','0,36','0,42','0,49','0,56']])}
  <p class="fgl">Maximálny dynamický tlak q<sub>p</sub>(z) = c<sub>e</sub>(z) · q<sub>b</sub>. Pri nízkych strechách v otvorenom teréne (kat. II) je c<sub>e</sub> približne 1,9 – 2,4.</p>`},
 {t:'Vlastné tiaže a sklony krytín',k:'Zaťaženie',h:()=>`<p class="fgl">Orientačné hodnoty na nacenenie. Do výpočtu vždy podľa technického listu výrobcu.</p>
  ${tbl(['Krytina','g [kN/m²]','min. sklon (orient.)'],[['betónová škridla','0,45 – 0,55','22° (so zvýš. opatreniami menej)'],['pálená škridla','0,40 – 0,60','22° – 30°'],['prírodná bridlica','0,45 – 0,55','25°'],['plechová škridla (profil)','0,05 – 0,10','14°'],['falcovaný plech','0,05 – 0,08','3° – 7°'],['asfaltový šindeľ + debnenie','0,25 – 0,30','15°'],['extenzívna zelená strecha','1,00 – 1,50','podľa systému']])}
  ${tbl(['Vrstva','g [kN/m²]'],[['latovanie + kontralaty','0,05 – 0,08'],['debnenie 24 mm','0,12'],['minerálna vlna 200 mm','0,10 – 0,30'],['SDK podhľad + rošt','0,15 – 0,20'],['rastlé drevo (objemová)','4,2 – 5,0 kN/m³']])}`}
];
const box=(t,L,g)=>`<div class="fgbox${g?' g':''}"><b>${t}</b><ul>${L.map(x=>`<li>${x}</li>`).join('')}</ul></div>`;
const chk=(t,L)=>`<div class="fgbox"><b>${t}</b><ul class="fgchk">${L.map(x=>`<li>${x}</li>`).join('')}</ul></div>`;
const P_OBCH=[
 {t:'Obhliadka – na čo sa opýtať',k:'Klient',h:()=>`<p class="fgl">Čím viac zistíš na prvom stretnutí, tým rýchlejšie a presnejšie bude návrh aj cena.</p>
  ${chk('Stavba',['Novostavba alebo rekonštrukcia? Čo je pod strechou – obytné podkrovie, sklad, nič?','Rozmery pôdorysu, výška murív, hrúbka a materiál obvodových múrov','Je hotový veniec / pomúrnica? Kto ju robí?','Komíny, strešné okná, vikiere – koľko a kde'])}
  ${chk('Strecha',['Tvar: sedlová, valbová, pultová, mansardová, iná','Sklon (aj približne) a typ krytiny – rozhoduje o zaťažení','Presahy strechy – štít a odkvap','Zateplenie medzi / nad krokvami?'])}
  ${chk('Termíny a peniaze',['Kedy chce mať strechu hotovú – a je stavba na to pripravená?','Má projektovú dokumentáciu? Kto je projektant stavby?','Približný rozpočet – lepšie vedieť skôr ako neskôr'])}`},
 {t:'Podklady pre návrh',k:'Cenová ponuka',h:()=>`<p class="fgl">Bez týchto vecí projektant nemôže začať. Nahraj ich do CP do časti Údaje pre návrh.</p>
  ${chk('Minimum',['Pôdorys s rozmermi (aj ručný náčrt s kótami)','Rez alebo pohľad so sklonom a výškou hrebeňa','Lokalita stavby (mesto/obec) – kvôli snehu a vetru','Typ krytiny'])}
  ${chk('Ideálne navyše',['Projektová dokumentácia (PDF / DWG)','Fotky existujúceho stavu','Požiadavky na podkrovie – svetlá výška, vikiere, okná'])}
  ${box('Tip',['Čím presnejšie podklady, tým menej verzií CP. Jedna otázka navyše na obhliadke ušetrí týždeň neskôr.'],1)}`},
 {t:'Námietky a odpovede',k:'Predaj',h:()=>`<p class="fgl">Najčastejšie vety klientov a ako na ne pokojne odpovedať.</p>
  ${tbl(['Klient povie','Môžeš odpovedať'],[['„Je to drahé.“','Porovnajme, čo je v cene: návrh od statika, presne narezaný krov z výroby, rýchla montáž. Lacnejšie riešenie často znamená prácu navyše na stavbe.'],['„Iný mi to urobí lacnejšie.“','Pozrime sa spolu, či je ponuka porovnateľná – rezivo, spojovací materiál, doprava, montáž, statický výpočet.'],['„Nemám teraz čas sa rozhodnúť.“','Rozumiem. Ponuka platí do dátumu na CP – ozvem sa pár dní pred koncom platnosti.'],['„Potrebujem to hneď.“','Poviem ti reálny termín podľa plánu výroby. Radšej dodržaný termín ako sľub, ktorý nevyjde.']])}`},
 {t:'Od CP po zákazku',k:'Postup',h:()=>`<p class="fgl">Ako ide cenová ponuka cez aplikáciu, krok za krokom.</p>
  ${tbl(['Krok','Kto','Čo urobíš v aplikácii'],[['1. Založenie CP','obchodník','Nová CP – klient, lokalita, podklady'],['2. Návrh','projektant','Pošli na návrh – projektant príjme úlohu'],['3. Nacenenie','obchodník','Položky, ceny, verzia CP'],['4. Odoslanie','obchodník','Report a dokumenty – PDF klientovi'],['5. Odsúhlasenie','projektant','Po prijatí ponuky klientom'],['6. Zákazka','obchodník','Skopírovať CP do zákazky – dostane zákazkové číslo']])}
  ${box('Pamätaj',['Každá zmena ceny = nová verzia CP, nie prepisovanie starej.','Poznámky pre projektanta píš do CP, nie do správ – ostanú pri zákazke.'])}`}
];
const P_VYR=[
 {t:'Kontrola reziva',k:'Kvalita',h:()=>`<p class="fgl">Pred spracovaním skontroluj každú dodávku. Chybný kus je lacnejšie vyradiť pred rezaním.</p>
  ${chk('Pri príjme',['Trieda a rozmery sedia s dodacím listom','Vlhkosť KVH / hranolov orientačne 15 ± 3 % – vlhkomer','Bez hniloby, plesne a napadnutia hmyzom','Hrče, trhliny a krivosť v medziach triedy'])}
  ${box('Keď niečo nesedí',['Kus označ, odlož bokom a napíš do správy vedúcemu výroby.','Odfoť a pripni k zákazke – reklamácia sa potom rieši ľahšie.'],1)}`},
 {t:'Značenie a balenie dielov',k:'Expedícia',h:()=>`<p class="fgl">Dobre označený diel = rýchla montáž bez hľadania.</p>
  ${chk('Každý diel',['Číslo zákazky a pozícia podľa výkresu (napr. K12 – krokva 12)','Značka na rovnakom mieste, čitateľná aj po uložení','Spoje a otvory skontrolované podľa výkresu'])}
  ${chk('Balík',['Diely ukladaj v poradí montáže – posledné nakladať prvé','Prekladky medzi vrstvami, upnutie páskou','Zoznam dielov priložený k balíku'])}`},
 {t:'Bezpečnosť pri výrobe',k:'BOZP',h:()=>`<p class="fgl">Krátke pripomenutie pred každou zmenou.</p>
  ${chk('Pred prácou',['Ochranné okuliare, slúchadlá, pracovná obuv','Kontrola krytov a bŕzd na pílach','Odsávanie zapnuté, okolie stroja bez odrezkov'])}
  ${chk('Počas práce',['Nikdy neodstraňuj kryty za chodu','Dlhé kusy vždy vo dvojici alebo s podperou','Pri poruche stroj vypni a nahlás'])}`}
];
const P_SKL=[
 {t:'Príjem materiálu',k:'Sklad',h:()=>`<p class="fgl">Každý príjem rovnako – potom sedí aj inventúra.</p>
  ${chk('Postup',['Porovnaj dodací list s objednávkou – počty, rozmery, triedy','Skontroluj poškodenie a vlhkosť, pri probléme odfoť','Ulož na určené miesto, nie „zatiaľ niekam“','Zapíš príjem a pripni dodací list'])}`},
 {t:'Skladovanie reziva',k:'Sklad',h:()=>`<p class="fgl">Drevo pracuje – zle uložené sa skriví alebo navlhne.</p>
  ${chk('Pravidlá',['Nikdy priamo na zem – podklady z hranolov, rovina','Prekladky nad sebou v jednej línii, vzdialenosť orientačne 1 – 1,5 m','Zakryť proti dažďu, ale nechať vetrať zboku','Staršie kusy dopredu – prvé dnu, prvé von'])}`},
 {t:'Nakládka a expedícia',k:'Doprava',h:()=>`<p class="fgl">Náklad musí prísť na stavbu celý a v poradí montáže.</p>
  ${chk('Pred odjazdom',['Skontroluj zoznam dielov k zákazke','Ťažšie a dlhšie kusy dole, rovnomerne','Upínacie popruhy – každý balík zaistený','Presah nákladu označený, doklady v aute'])}`}
];
const P_VED=[
 {t:'Týždenný prehľad',k:'Vedenie',h:()=>`<p class="fgl">Na čo sa pozrieť raz za týždeň v aplikácii.</p>
  ${chk('Obchod',['Koľko CP je rozpracovaných a koľko u klienta','Ponuky, ktorým končí platnosť','Úspešnosť ponúk za posledné 3 mesiace'])}
  ${chk('Výroba a projekcia',['Návrhy čakajúce na projektanta','Zákazky po termíne alebo s termínom do 7 dní','Plán výroby na najbližšie 2 týždne'])}
  ${chk('Tím',['Nové hlásenia vo Vylepšeniach','Kto je preťažený – rozdelenie návrhov medzi projektantov'])}`},
 {t:'Dobrá porada za 15 minút',k:'Vedenie',h:()=>`<p class="fgl">Krátke porady nad tabuľou Projekty fungujú lepšie ako dlhé.</p>
  ${chk('Postup',['Čo sa od minulej porady dokončilo','Čo je zaseknuté a kto to odblokuje','Termíny na tento týždeň – kto, čo, dokedy','Záver napísať do správ alebo k zákazke'])}`}
];
const P_ALL=[
 {t:'Ako používať aplikáciu',k:'Všeobecné',h:()=>`<p class="fgl">Pár vecí, ktoré ušetria čas každý deň.</p>
  ${chk('Kancelária',['Správy – píš kolegom priamo v aplikácii, všetko ostane na jednom mieste','Osobný blog – tvoje poznámky a úlohy, nevidí ich nikto iný','Fígle – užitočné tipy pre tvoju prácu'])}
  ${chk('Keď niečo nefunguje',['Vylepšenia → + Nový – napíš, čo sa stalo a kde','Na mobile si stránku občas obnov, nech máš najnovšiu verziu'])}`}
];
const SETS={projekcia:['Projekcia',P_PROJ],obchod:['Obchod',P_OBCH],vyroba:['Výroba',P_VYR],sklad:['Sklad',P_SKL],vedenie:['Vedenie',P_VED],vseob:['Všeobecné',P_ALL]};
const setOfRole=r=>({admin:'projekcia',hlavny:'projekcia',projektant:'projekcia',obchodnik:'obchod',vyroba:'vyroba',sklad:'sklad',skladnik:'sklad',majitel:'vedenie',zakladatel:'vedenie'})[r]||'vseob';
let FSET=null,PAGES=P_PROJ;
const curSet=()=>{const m=me();return (m.admin&&FSET)||setOfRole(m.role)};

async function figList(){FL='load';try{const it=window.AUTH&&AUTH.listDir?await AUTH.listDir(FIG_()):null;FL=(it||[]).filter(x=>x.file&&/\.pdf$/i.test(x.name)).map(x=>({name:x.name,path:FIG_()+'/'+x.name,size:x.size}))}catch(e){FL=[]}render()}
function figle(){const cs=curSet();if(PAGES!==SETS[cs][1]){PAGES=SETS[cs][1];FP=0;FL=null;FCUR=null}if(FL===null&&window.LNS_SRV&&window.AUTH&&AUTH.ok)setTimeout(figList,0);
  const ext=Array.isArray(FL)?FL:[];const N=PAGES.length+ext.length;if(FP>=N)FP=0;const isExt=FP>=PAGES.length;const P=isExt?null:PAGES[FP],X=isExt?ext[FP-PAGES.length]:null;
  const adm=window.AUTH&&AUTH.admin;
  return `<div class="fg"><div class="fgside">${adm?`<div class="fgset">${Object.entries(SETS).map(([k,[n]])=>`<button class="${cs===k?'on':''}" onclick="PNL.fset('${k}')">${n}</button>`).join('')}</div>`:''}
    ${PAGES.map((p,i)=>`<button class="fgi ${FP===i?'on':''}" onclick="PNL.fp(${i})"><i>${i+1}</i><span><b>${p.t}</b><small>${p.k}</small></span></button>`).join('')}
    ${ext.length?'<div class="fgh">Nahrané PDF</div>'+ext.map((x,j)=>`<button class="fgi ${FP===PAGES.length+j?'on':''}" onclick="PNL.fp(${PAGES.length+j})"><i>PDF</i><span><b data-notr>${esc(x.name.replace(/\.pdf$/i,''))}</b><small>z OneDrive</small></span></button>`).join(''):''}
    ${adm?`<label class="btn sm fgup">Nahrať PDF stránky<input type="file" multiple accept=".pdf,application/pdf" hidden onchange="PNL.up(this.files);this.value=''"></label>`:''}</div>
   <div class="fgmain"><div class="fgbar"><button class="btn sm" onclick="PNL.fp(${(FP-1+N)%N})" title="Predchádzajúca (←)">‹</button><span class="fgn">${FP+1} / ${N}</span><button class="btn sm" onclick="PNL.fp(${(FP+1)%N})" title="Ďalšia (→)">›</button><span class="pjsp"></span>
     ${isExt?`<span class="dim" id="fgpg"></span>`:`<button class="btn sm" onclick="PNL.pdf()">Stiahnuť PDF</button>`}</div>
    ${isExt?`<div class="fgpdf" id="fgpdf"><p class="dim">Načítavam PDF…</p></div>`:`<div class="fgpage"><div class="fghd"><span>TECTUM · Fígle · ${SETS[curSet()][0]}</span><span>${FP+1}</span></div><h2>${P.t}</h2>${P.h()}<div class="fgft">Interná pomôcka pre projekciu – orientačné hodnoty, záväzný je vždy výpočet a platná norma s NA.</div></div>`}
   </div></div>`}
async function showPdf(){const X=(FL||[])[FP-PAGES.length];const box=document.getElementById('fgpdf');if(!X||!box)return;
  try{if(FCUR!==X.path){const b=await AUTH.download(X.path);let m=window._pdfjs;if(!m){m=await import(location.origin+'/vendor/pdfjs/pdf.min.mjs');m.GlobalWorkerOptions.workerSrc=location.origin+'/vendor/pdfjs/pdf.worker.min.mjs';window._pdfjs=m}
      FDOC=await m.getDocument({data:new Uint8Array(await b.arrayBuffer())}).promise;FCUR=X.path;FPG=1}
    const n=FDOC.numPages;const pg=document.getElementById('fgpg');if(pg)pg.innerHTML=`<button class="btn sm" onclick="PNL.pg(-1)">− strana</button> ${FPG} / ${n} <button class="btn sm" onclick="PNL.pg(1)">strana +</button>`;
    const p=await FDOC.getPage(FPG);const W=Math.min(box.clientWidth-8,820);const v0=p.getViewport({scale:1});const dpr=Math.min(devicePixelRatio||1,2);const v=p.getViewport({scale:W/v0.width*dpr});
    const c=document.createElement('canvas');c.width=v.width;c.height=v.height;c.style.width=W+'px';await p.render({canvasContext:c.getContext('2d'),viewport:v}).promise;box.innerHTML='';box.appendChild(c)}
  catch(e){box.innerHTML=`<p class="dim">PDF sa nepodarilo otvoriť: ${esc(e.message||'')}</p>`}}
document.addEventListener('keydown',e=>{if(!document.querySelector('.fg')||/INPUT|TEXTAREA|SELECT/.test((e.target||{}).tagName||'')||document.getElementById('mroot'))return;
  const N=PAGES.length+(Array.isArray(FL)?FL.length:0);if(e.key==='ArrowRight')PNL.fp((FP+1)%N);if(e.key==='ArrowLeft')PNL.fp((FP-1+N)%N)});

let LF=null;document.addEventListener('focusin',e=>{const t=e.target;LF=t&&t.classList&&(t.classList.contains('pbtitle')||t.classList.contains('pbtext'))?{c:t.className,s:t.selectionStart,id:CUR}:null});
window.PNL={blog,figle,
  after(){if(document.getElementById('fgpdf'))showPdf();fit();
    if(LF&&LF.id===CUR&&(!document.activeElement||document.activeElement===document.body)){const t=document.querySelector('.'+LF.c.split(' ')[0]);if(t){t.focus();try{t.setSelectionRange(LF.s,LF.s)}catch(e){}}}},
  add(typ){const id=nid();const at=new Date().toISOString();S.items[id]={kind:'pnote',owner:login(),typ,title:'',text:'',at};CUR=id;silent(id,S.items[id]);render();setTimeout(()=>{const t=document.querySelector('.pbtitle');if(t)t.focus()},30)},
  open(id){CUR=id;render()},
  set(k,v,re){if(!CUR||!S.items[CUR])return;const o={...S.items[CUR],[k]:v,upd:new Date().toISOString()};silent(CUR,o);if(re)render();else relist()},
  done(id){const o=S.items[id];if(!o)return;const n={...o,done:!o.done,upd:new Date().toISOString()};silent(id,n);render()},
  rm(id){const o=S.items[id];if(!o)return;if((o.title||o.text)&&!confirm('Zmazať túto poznámku?'))return;clearTimeout(T[id]);CUR=null;del(id)},
  bq(v){BQ=v;relist()},bf(k){BF=BF===k?'':k;render()},
  fset(k){FSET=k;render()},
  fp(i){FP=i;render();const m=document.querySelector('.fgmain');if(m&&m.getBoundingClientRect().top<0)m.scrollIntoView({block:'start'})},
  pg(d){if(!FDOC)return;FPG=Math.min(FDOC.numPages,Math.max(1,FPG+d));showPdf()},
  async up(files){if(!files||!files.length)return;toast('Nahrávam…');try{await AUTH.mkdir(FIG0).catch(()=>{});await AUTH.mkdir(FIG_()).catch(()=>{});for(const f of files)await AUTH.upload(FIG_()+'/'+f.name,f);toast('Nahrané');FL=null;render()}catch(e){toast('Nahrávanie zlyhalo')}},
  async pdf(){const P=PAGES[FP];if(!P||typeof htmlPdf!=='function')return;toast('Pripravujem PDF…');
    try{const b=await htmlPdf(`<div class="fgprint">${PAGES.map((p,i)=>`<div class="fgpage"><div class="fghd"><span>TECTUM · Fígle · ${SETS[curSet()][0]}</span><span>${i+1}</span></div><h2>${p.t}</h2>${p.h()}<div class="fgft">Interná pomôcka pre projekciu – orientačné hodnoty, záväzný je vždy výpočet a platná norma s NA.</div></div>`).join('')}</div>`);
      const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='TECTUM-Figle.pdf';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}catch(e){toast('PDF sa nepodarilo vytvoriť')}}
};

const css=document.createElement('style');css.textContent=`
.mph{display:flex;align-items:center;gap:16px;margin:4px 0 18px}.mphav{width:56px;height:56px;border-radius:50%;object-fit:cover;flex:none;display:flex;align-items:center;justify-content:center;background:#2F6B48;color:#fff;font-weight:700;font-size:20px;letter-spacing:.02em}
.mph h1{margin:0;font-size:26px;line-height:1.15}.mph p{margin:3px 0 0;color:var(--muted);font-size:14px}.mph .mphr{display:inline-flex;align-items:center;gap:6px}.mph .mphr:before{content:'';width:8px;height:8px;border-radius:50%;background:#4FB57F}
.mpt{display:flex;gap:4px;border-bottom:1px solid var(--line);margin-bottom:20px;overflow-x:auto;scrollbar-width:none}.mpt::-webkit-scrollbar{display:none}
.mpt button{all:unset;cursor:pointer;display:flex;align-items:center;gap:8px;padding:11px 16px 12px;font-size:14.5px;font-weight:550;color:var(--muted);border-bottom:2.5px solid transparent;margin-bottom:-1px;white-space:nowrap}
.mpt button:hover{color:var(--ink)}.mpt button.on{color:var(--ink);border-bottom-color:#4FB57F}.mpt svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.mpt em{font-style:normal;font-size:11px;font-weight:700;background:#4FB57F;color:#fff;border-radius:999px;padding:0 6px;line-height:18px}.mpt em:empty{display:none}
.pbi{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;flex:none}
.pblog{display:grid;grid-template-columns:320px minmax(0,1fr);gap:18px;align-items:start}
.pbside{display:flex;flex-direction:column;gap:10px;position:sticky;top:12px}.pbtop{display:flex;gap:6px}.pbnew{flex:1}.pbq{padding:0 10px!important;display:flex;align-items:center}
.pnsr{width:100%;box-sizing:border-box;border:1px solid var(--line);border-radius:10px;padding:9px 12px;font:inherit;font-size:14px;background:var(--surface);color:var(--ink)}
.pbfs{display:flex;gap:6px;flex-wrap:wrap}.pbf{all:unset;cursor:pointer;font-size:12.5px;padding:5px 11px;border-radius:999px;border:1px solid var(--line);color:var(--muted)}.pbf.on{background:#2F6B48;border-color:#2F6B48;color:#fff}.pbf em{font-style:normal;opacity:.7}
.pnl{display:flex;flex-direction:column;gap:2px;max-height:62vh;overflow:auto}.pbnone{padding:10px 4px;font-size:13.5px}
.pbit{all:unset;box-sizing:border-box;cursor:pointer;display:grid;grid-template-columns:22px minmax(0,1fr) auto;gap:10px;align-items:start;padding:10px 12px;border-radius:10px;box-shadow:inset 3px 0 0 var(--c)}
.pbit:hover{background:var(--hover)}.pbit.on{background:var(--hover)}.pbit .pnti{color:var(--muted);margin-top:1px}
.pbtx b{display:block;font-size:14px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.pbtx small{display:block;font-size:12.5px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:1px}
.pbit.done .pbtx b{text-decoration:line-through;color:var(--muted)}
.pbmeta{display:flex;align-items:center;gap:6px}.pbmeta time{font-size:11px;color:var(--muted);white-space:nowrap}.pbpin{font-style:normal;color:#4FB57F;font-size:9px}
.pbck{width:18px;height:18px;border:1.6px solid var(--muted);border-radius:6px;display:flex;align-items:center;justify-content:center;margin-top:1px}.pbck .pbi{width:13px;height:13px;stroke-width:2.6;opacity:0;color:#fff}.pbck.on{background:#4FB57F;border-color:#4FB57F}.pbck.on .pbi{opacity:1}
.pbmain{min-width:0}.pbempty{border:1.5px dashed var(--line);border-radius:16px;padding:60px 24px;display:flex;flex-direction:column;align-items:center;text-align:center;gap:8px;color:var(--muted);font-size:14px}.pbempty .pbi{width:40px;height:40px;stroke-width:1.2;opacity:.5}.pbempty b{color:var(--ink);font-size:17px}.pbempty .btn{margin-top:10px}
.pbed{background:var(--surface);border:1px solid var(--line);border-top:4px solid var(--c);border-radius:16px;padding:16px 22px 14px;min-height:56vh;display:flex;flex-direction:column}
.pbbar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding-bottom:10px;border-bottom:1px solid var(--line)}.pblog .pbbk{display:none}.pbbar .btn.on{background:#2F6B48;color:#fff;border-color:#2F6B48}
.pbtyp{display:flex;background:var(--hover);border-radius:10px;padding:3px}.pbtyp button{all:unset;cursor:pointer;display:flex;align-items:center;gap:6px;padding:5px 10px;border-radius:8px;font-size:12.5px;color:var(--muted)}.pbtyp button .pbi{width:15px;height:15px}.pbtyp button.on{background:var(--surface);color:var(--ink);box-shadow:0 1px 3px rgba(0,0,0,.12)}
.pbcol{display:flex;gap:5px}.pbcol button{all:unset;cursor:pointer;width:16px;height:16px;border-radius:50%;background:var(--k);box-shadow:inset 0 0 0 1px rgba(0,0,0,.12)}.pbcol button.on{outline:2px solid var(--ink);outline-offset:2px}
.pbdone{all:unset;cursor:pointer;align-self:flex-start;display:flex;align-items:center;gap:8px;font-size:13.5px;margin-top:12px;color:var(--muted)}
.pbtitle,.pbtext,.pbtitle:focus,.pbtext:focus{background:transparent!important;outline:none!important;border:0!important;box-shadow:none!important}.pbtitle{all:unset;display:block;font-size:24px;font-weight:650;margin:16px 0 6px;width:100%;color:var(--ink)}
.pbtext{all:unset;display:block;width:100%;white-space:pre-wrap;font-size:15px;line-height:1.65;min-height:38vh;color:var(--ink);flex:1}
.pbfoot{font-size:12px;margin-top:12px}
.fg{display:grid;grid-template-columns:270px minmax(0,1fr);gap:18px;align-items:start}
.fgside{display:flex;flex-direction:column;gap:3px;position:sticky;top:12px}.fgset{display:flex;flex-wrap:wrap;gap:4px;margin-bottom:10px;padding-bottom:10px;border-bottom:1px solid var(--line)}.fgset button{all:unset;cursor:pointer;font-size:12px;padding:4px 9px;border-radius:7px;color:var(--muted)}.fgset button:hover{color:var(--ink)}.fgset button.on{background:var(--hover);color:var(--ink);font-weight:600}
.fgchk{list-style:none;padding-left:0!important}.fgchk li{position:relative;padding-left:22px}.fgchk li:before{content:'';position:absolute;left:0;top:3px;width:12px;height:12px;border:1.5px solid #4FB57F;border-radius:3px}
.fgh{font-size:12px;color:var(--muted);margin:12px 10px 4px;font-weight:600}
.fgi{all:unset;box-sizing:border-box;cursor:pointer;display:grid;grid-template-columns:30px minmax(0,1fr);gap:10px;align-items:center;padding:9px 10px;border-radius:10px}.fgi:hover{background:var(--hover)}
.fgi i{font-style:normal;width:30px;height:30px;border-radius:8px;background:var(--hover);display:flex;align-items:center;justify-content:center;font-size:12.5px;font-weight:700;color:var(--muted)}.fgi.on{background:var(--hover)}.fgi.on i{background:#2F6B48;color:#fff}
.fgi b{display:block;font-size:13.5px;font-weight:600}.fgi small{font-size:12px;color:var(--muted)}.fgup{margin-top:10px;align-self:flex-start}
.fgmain{min-width:0}.fgbar{display:flex;align-items:center;gap:8px;margin-bottom:12px}.fgn{font-size:13px;color:var(--muted);min-width:44px;text-align:center}
.fgpage{background:#fff;color:#1d2420;width:100%;max-width:794px;aspect-ratio:794/1123;box-sizing:border-box;padding:46px 54px;border-radius:6px;box-shadow:0 12px 40px -18px rgba(0,0,0,.45),0 0 0 1px rgba(0,0,0,.06);display:flex;flex-direction:column;font-size:12.5px;line-height:1.5}
.fgprint .fgpage{overflow:hidden;border-radius:0;box-shadow:none;width:794px;height:1123px;max-width:none;aspect-ratio:auto;page-break-after:always}
.fghd{display:flex;justify-content:space-between;font-size:10.5px;color:#6a756f;border-bottom:2px solid #2F6B48;padding-bottom:8px;letter-spacing:.04em}
.fgpage h2{font-size:24px;margin:22px 0 6px;color:#14301f;font-weight:700}.fgl{color:#4f5a54;margin:6px 0 12px}
.fgt{width:100%;border-collapse:collapse;margin:6px 0 14px;font-size:12px}.fgt th{background:#eef4ef;color:#14301f;text-align:left;font-weight:650;padding:7px 9px}.fgt td{padding:6px 9px;border-bottom:1px solid #e3e8e4}.fgt td:not(:first-child),.fgt th:not(:first-child){text-align:center}
.fgcols{display:grid;grid-template-columns:1fr 1.4fr;gap:16px}
.fgbox{border-left:3px solid #4FB57F;background:#f6f9f7;padding:10px 14px;margin:6px 0 12px;border-radius:0 8px 8px 0}.fgbox b{color:#14301f}.fgbox ul{margin:6px 0 0;padding-left:18px}.fgbox li{margin:3px 0}.fgbox p{margin:5px 0 0}.fgbox.g{border-color:#E0A867;background:#fbf7f0}
.fgf{font-size:16px;font-weight:600;color:#14301f;letter-spacing:.01em}
.fgft{margin-top:auto;padding-top:10px;border-top:1px solid #e3e8e4;font-size:10.5px;color:#6a756f}
.fgpdf{background:var(--hover);border-radius:10px;padding:4px;display:flex;justify-content:center;min-height:300px;align-items:flex-start}.fgpdf canvas{border-radius:4px;box-shadow:0 6px 24px -12px rgba(0,0,0,.4)}.fgpdf p{padding:30px}
@media(max-width:600px){.mph{gap:12px;margin:0 0 10px}.mphav{width:40px;height:40px;font-size:15px}.mph h1{font-size:19px}.mph p{font-size:12.5px;margin-top:1px}.mpt{margin-bottom:12px}.mpt button{padding:8px 10px 10px;font-size:13.5px;gap:6px}.mpt svg{display:none}}
@media(max-width:1280px){.fg{grid-template-columns:1fr;gap:12px}.fgside{position:static;display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:4px}.fgset,.fgh,.fgup{grid-column:1/-1}.fgi{border:1px solid var(--line);padding:7px 9px}.fgi.on{border-color:#4FB57F}.fgpage{margin:0 auto}}
@media(max-width:860px){.pblog,.fg{grid-template-columns:1fr}.pbside,.fgside{position:static}.pblog.ed .pbside{display:none}.pblog .pbbk{display:inline-flex}.pblog:not(.ed) .pbmain{display:none}
 .fgside{flex-direction:row;overflow-x:auto;gap:6px}.fgi{grid-template-columns:30px auto;flex:none}.fgi small,.fgh{display:none}.fgpage{padding:24px 22px;aspect-ratio:auto}}
`;document.head.appendChild(css);
})();
