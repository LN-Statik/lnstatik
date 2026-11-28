/* Tectum – 3D náhľad spojovacích prostriedkov, kovania a celých detailov (three.js, načíta sa až pri otvorení) */
(function(){
let T=null,OC=null,RE=null,ENV=null;
async function lib(){if(T)return;T=await import(location.origin+'/vendor/three/three.module.min.js');OC=(await import(location.origin+'/vendor/three/OrbitControls.js')).OrbitControls;try{RE=(await import(location.origin+'/vendor/three/RoomEnvironment.js')).RoomEnvironment}catch(e){}}
// ---------- materiály ----------
const MAT={};function mat(k){if(MAT[k])return MAT[k];const P={zinc:{color:0xc3c9cf,metalness:.85,roughness:.32},steel:{color:0x9aa1a8,metalness:.9,roughness:.38},yellow:{color:0xd9c26a,metalness:.85,roughness:.3},brass:{color:0xc9a24a,metalness:.95,roughness:.28},
  wood:{color:0xd9b27c,metalness:0,roughness:.75},black:{color:0x2a2d31,metalness:.4,roughness:.5},red:{color:0xc8423c,metalness:.1,roughness:.5},nyl:{color:0x3b6fd6,metalness:0,roughness:.45},plast:{color:0xe8e4da,metalness:0,roughness:.6},grey:{color:0x80868c,metalness:.2,roughness:.6},bright:{color:0xdfe3e6,metalness:.95,roughness:.18},bluez:{color:0xb9c6d6,metalness:.85,roughness:.3},gascan:{color:0xd23a2f,metalness:.35,roughness:.35},blk:{color:0x1e2023,metalness:.1,roughness:.7}}[k]||{color:0x999999};
  return MAT[k]=new T.MeshStandardMaterial(P)}
const M=(g,m)=>{const o=new T.Mesh(g,mat(m));o.castShadow=true;o.receiveShadow=true;return o};
const G=()=>new T.Group();
// skrutkovica (závit) ako tenká špirála okolo driku
function thread(r,len,pitch,m){const turns=Math.max(2,Math.floor(len/pitch));const pts=[];for(let i=0;i<=turns*24;i++){const a=i/24*Math.PI*2;pts.push(new T.Vector3(Math.cos(a)*r,-i/24*pitch,Math.sin(a)*r))}
  return M(new T.TubeGeometry(new T.CatmullRomCurve3(pts),turns*24,Math.max(.35,r*.18),6,false),m)}
// doska s otvormi (kovanie)
function plate(w,h,t,holes,m){const s=new T.Shape();s.moveTo(-w/2,-h/2);s.lineTo(w/2,-h/2);s.lineTo(w/2,h/2);s.lineTo(-w/2,h/2);s.closePath();
  (holes||[]).forEach(([x,y,r])=>{const p=new T.Path();p.absarc(x,y,r,0,Math.PI*2,true);s.holes.push(p)});
  const g=new T.ExtrudeGeometry(s,{depth:t,bevelEnabled:false,curveSegments:14});g.translate(0,0,-t/2);return M(g,m||'zinc')}
function grid(w,h,step,r,margin){const H=[];const nx=Math.max(1,Math.floor((w-2*margin)/step)+1),ny=Math.max(1,Math.floor((h-2*margin)/step)+1);const ox=-(nx-1)*step/2,oy=-(ny-1)*step/2;for(let i=0;i<nx;i++)for(let j=0;j<ny;j++)H.push([ox+i*step,oy+j*step,r]);return H}
const hexPrism=(w,h,m,hole)=>{const s=new T.Shape();for(let i=0;i<6;i++){const a=i/6*Math.PI*2+Math.PI/6,R=w/2/Math.cos(Math.PI/6);i?s.lineTo(Math.cos(a)*R,Math.sin(a)*R):s.moveTo(Math.cos(a)*R,Math.sin(a)*R)}s.closePath();
  if(hole){const p=new T.Path();p.absarc(0,0,hole,0,Math.PI*2,true);s.holes.push(p)}const g=new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:true,bevelSize:w*.04,bevelThickness:w*.04,bevelSegments:1,curveSegments:16});g.rotateX(-Math.PI/2);return M(g,m)};
function ring(ro,ri,t,m){const s=new T.Shape();s.absarc(0,0,ro,0,Math.PI*2,false);const p=new T.Path();p.absarc(0,0,ri,0,Math.PI*2,true);s.holes.push(p);const g=new T.ExtrudeGeometry(s,{depth:t,bevelEnabled:false,curveSegments:32});g.rotateX(-Math.PI/2);return M(g,m)}

// skutočný závit: plocha valca, ktorej polomer sleduje skrutkovicu (profil pílovitý/trojuholníkový); voliteľne zúžený hrot
function threadGeo(rc,dep,len,pitch,o={}){const seg=o.seg||28,per=Math.max(4,Math.min(10,Math.floor(1400*pitch/len))),rows=Math.ceil(len/pitch*per),tip=o.tip||0,saw=o.saw;
  const P=[],I=[];for(let j=0;j<=rows;j++){const y=-len*j/rows;for(let i=0;i<=seg;i++){const a=i/seg*Math.PI*2;let f=((-y/pitch-i/seg)%1+1)%1;let pr=saw?(f<.75?f/.75:(1-f)/.25):1-Math.abs(2*f-1);pr=Math.pow(pr,1.6);
    let r=rc+dep*pr;const fade=o.run?Math.min(1,(-y)/(o.run)):1;r=rc+dep*pr*fade;if(tip&&-y>len-tip){const k=(len+y)/tip;r=r*k+rc*.08*(1-k)}P.push(Math.cos(a)*r,y,Math.sin(a)*r)}}
  for(let j=0;j<rows;j++)for(let i=0;i<seg;i++){const a=j*(seg+1)+i,b=a+seg+1;I.push(a,b,a+1,b,b+1,a+1)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();return g}
const TH=(rc,dep,len,pitch,m,o)=>M(threadGeo(rc,dep,len,pitch,o),m);
// hviezdicové vybranie Torx (tmavé, tesne nad hlavou)
function torx(R,y,m){const s=new T.Shape();for(let i=0;i<=12;i++){const a=i/12*Math.PI*2,r=i%2?R*.62:R;const x=Math.cos(a)*r,z=Math.sin(a)*r;i?s.lineTo(x,z):s.moveTo(x,z)}const g=new T.ShapeGeometry(s,6);g.rotateX(-Math.PI/2);const o=new T.Mesh(g,mat(m||'black'));o.position.y=y;return o}
function lathe(pts,m,seg){return M(new T.LatheGeometry(pts.map(p=>new T.Vector2(p[0],p[1])),seg||40),m)}

// ---------- drevo: procedurálne textúry (rezivo, KVH, BSH, DUO/TRIO, OSB, preglejka) ----------
const WPAL={kvh:['#E8C996','#D4AE74','#B08550'],rez:['#CDAA78','#B9946A','#8F6C45'],bsh:['#E0A85E','#C98E45','#9A6125'],duo:['#EBD39A','#DDC383','#B3954F']};
function cvs(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
function rng(seed){let s=seed%2147483647||7;return()=>(s=s*16807%2147483647)/2147483647}
function woodTyp(d){if(d.typ)return d.typ;const n=String(d.kind||'')+' '+(d.gr||'');if(/OSB/i.test(n))return 'osb';if(/pregl/i.test(n))return 'pregl';if(/\bDUO\b|\bTRIO\b/i.test(n))return 'duo';if(/BSH|GL\d/i.test(n))return 'bsh';if(/KVH/i.test(n))return 'kvh';return 'rez'}
// čelo: letokruhy; lam = počet lamiel (0 = masív)
function endTex(typ,b,h,lam,seed){const P=WPAL[typ],R=rng(seed),k=512/Math.max(b,h),W=Math.round(b*k),H=Math.round(h*k);return cvs(W,H,(x,W,H)=>{
  const ring=(cx,cy,n,dr,y0,y1)=>{x.save();x.beginPath();x.rect(0,y0,W,y1-y0);x.clip();x.fillStyle=P[0];x.fillRect(0,y0,W,y1-y0);
    for(let i=n;i>0;i--){const r=i*dr;const g=x.createRadialGradient(cx,cy,Math.max(0,r-dr),cx,cy,r);g.addColorStop(0,P[0]);g.addColorStop(.72,P[1]);g.addColorStop(.86,P[2]);g.addColorStop(1,P[0]);x.fillStyle=g;x.beginPath();x.ellipse(cx,cy,r,r*(.94+R()*.08),R()*.2,0,Math.PI*2);x.fill()}x.restore()};
  if(lam){const lh=H/lam;for(let i=0;i<lam;i++){ring(W*(.15+.7*R()),i*lh+(i%2?-lh*.8:lh*1.8),40,lh*.16+R()*3,i*lh,(i+1)*lh);if(i){x.fillStyle='rgba(80,45,15,.85)';x.fillRect(0,i*lh-1.5,W,3)}}}
  else{ring(W*(.3+.4*R()),H*(1.1+.5*R()),60,Math.max(W,H)/28,0,H);if(typ!=='rez'||R()>.3){x.strokeStyle='rgba(70,45,20,.7)';x.lineWidth=2.5;x.beginPath();const sx=W*(.3+.4*R());x.moveTo(sx,H);x.lineTo(sx+(R()-.5)*20,H*.72);x.lineTo(sx+(R()-.5)*30,H*.6);x.stroke()}}
  x.fillStyle='rgba(255,255,255,.05)';x.fillRect(0,0,W,H)})}
// bok / plocha: vlákna pozdĺž dĺžky, „katedrály“, hrče, škáry lamiel, stopy po píle
function sideTex(typ,wid,lam,seed,top){const P=WPAL[typ],R=rng(seed),W=1024,H=Math.max(64,Math.round(1024*wid/800));return cvs(W,H,(x,W,H)=>{x.fillStyle=P[0];x.fillRect(0,0,W,H);
  for(let i=0;i<90;i++){const y=R()*H;x.strokeStyle=`rgba(${typ==='bsh'?'140,85,30':'150,110,60'},${.12+R()*.25})`;x.lineWidth=.6+R()*1.6;x.beginPath();x.moveTo(0,y);for(let X=0;X<=W;X+=64)x.lineTo(X,y+Math.sin(X/180+i)*3*R());x.stroke()}
  if(top&&!lam)for(let k=0;k<5;k++){const cx=R()*W,cy=H*(.2+.6*R());for(let r=1;r<7;r++){x.strokeStyle=`rgba(150,105,55,${.35-r*.03})`;x.lineWidth=1.2;x.beginPath();x.ellipse(cx,cy,30+r*28,6+r*H*.06,0,Math.PI*.5,Math.PI*1.5);x.stroke()}}
  if(!lam&&typ!=='duo')for(let k=0;k<2+R()*2;k++){const cx=R()*W,cy=H*(.15+.7*R()),r=4+R()*8;const g=x.createRadialGradient(cx,cy,0,cx,cy,r*2);g.addColorStop(0,'#6B4420');g.addColorStop(.45,'#8E6030');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.beginPath();x.ellipse(cx,cy,r*2,r*1.2,0,0,Math.PI*2);x.fill()}
  if(typ==='kvh'&&!top){const fx=W*(.3+.4*R());x.strokeStyle='rgba(100,70,35,.6)';x.lineWidth=1.3;x.beginPath();for(let y=0,k=0;y<=H;y+=H/8,k++)x.lineTo(fx+(k%2?10:-10),y);x.stroke()}
  if(lam&&!top){const lh=H/lam;for(let i=1;i<lam;i++){x.fillStyle='rgba(80,45,15,.8)';x.fillRect(0,i*lh-1.5,W,3)}for(let i=0;i<lam;i++){const fx=W*(.1+.8*R());x.strokeStyle='rgba(100,60,25,.55)';x.lineWidth=1.2;x.beginPath();for(let y=i*lh,k=0;y<=(i+1)*lh;y+=lh/6,k++)x.lineTo(fx+(k%2?7:-7),y);x.stroke()}}
  if(typ==='rez')for(let X=0;X<W;X+=18+R()*20){x.strokeStyle=`rgba(90,65,40,${.08+R()*.1})`;x.lineWidth=1.5;x.beginPath();x.moveTo(X,0);x.quadraticCurveTo(X+8,H/2,X,H);x.stroke()}})}
function osbTex(seed){const R=rng(seed);return cvs(1024,1024,(x,W,H)=>{x.fillStyle='#C9A060';x.fillRect(0,0,W,H);const C=['#D9B272','#BE8E4C','#E8C890','#B07C3E','#CFA25E','#F0D49E','#A87538'];
  for(let i=0;i<5200;i++){const cx=R()*W,cy=R()*H,l=28+R()*60,w=7+R()*12,a=(i%3?0:Math.PI/2)+(R()-.5)*.9;x.save();x.translate(cx,cy);x.rotate(a);x.fillStyle=C[i%C.length];x.globalAlpha=.85;x.fillRect(-l/2,-w/2,l,w);x.globalAlpha=.25;x.strokeStyle='#6E4A1E';x.lineWidth=.8;x.strokeRect(-l/2,-w/2,l,w);x.restore()}
  x.globalAlpha=.55;x.fillStyle='#2F5D9E';x.font='bold 54px sans-serif';x.save();x.translate(300,520);x.rotate(-.05);x.fillText('OSB/3  EN 300',0,0);x.restore();x.globalAlpha=1})}
function osbEdge(){return cvs(512,64,(x,W,H)=>{x.fillStyle='#B88C4E';x.fillRect(0,0,W,H);const R=rng(77);for(let i=0;i<600;i++){x.fillStyle=['#9C7038','#D3AA68','#8A602C'][i%3];x.fillRect(R()*W,R()*H,6+R()*12,1.5+R()*2.5)}})}
function plyTex(){const R=rng(31);return cvs(1024,1024,(x,W,H)=>{x.fillStyle='#E6CB98';x.fillRect(0,0,W,H);for(let i=0;i<70;i++){const y=R()*H;x.strokeStyle=`rgba(160,120,65,${.18+R()*.3})`;x.lineWidth=1+R()*2.5;x.beginPath();x.moveTo(0,y);for(let X=0;X<=W;X+=40)x.lineTo(X,y+Math.sin(X/120+i)*10*R());x.stroke()}
  for(let k=0;k<4;k++){const cx=R()*W,cy=R()*H;x.fillStyle='rgba(150,110,60,.35)';x.beginPath();x.ellipse(cx,cy,10,5,0,0,Math.PI*2);x.fill()}})}
function plyEdge(t){const n=Math.max(5,Math.round(t/1.5));return cvs(512,128,(x,W,H)=>{for(let i=0;i<n;i++){x.fillStyle=i%2?'#B8955E':'#F0DDB4';x.fillRect(0,i*H/n,W,H/n+1);x.fillStyle='rgba(90,60,30,.5)';x.fillRect(0,i*H/n,W,1.2)}})}
const WM=(map,o={})=>new T.MeshStandardMaterial({map,color:o.c||0xbdb3a3,roughness:o.r||.8,metalness:0,envMapIntensity:.55});
function wood3d(d){const typ=woodTyp(d),seed=Math.round((+d.b||0)*31+(+d.h||0)*17+(+d.t||0)*7)+1;
  if(typ==='osb'||typ==='pregl'){const t=+d.t||18,A=800,B=500,osb=typ==='osb';const top=osb?osbTex(seed):plyTex(),ed=osb?osbEdge():plyEdge(t);
    const eA=ed.clone();eA.needsUpdate=true;eA.wrapS=T.RepeatWrapping;eA.repeat.set(3,1);const eB=ed.clone();eB.needsUpdate=true;eB.wrapS=T.RepeatWrapping;eB.repeat.set(2,1);
    const m=[WM(eB),WM(eB),WM(top,{r:osb?.85:.6}),WM(top),WM(eA),WM(eA)];const g=new T.BoxGeometry(A,Math.max(t,6),B);const o=new T.Mesh(g,m);o.castShadow=o.receiveShadow=true;return o}
  const b=+d.b||60,h=+d.h||160,L=Math.max(700,Math.max(b,h)*4.5),lam=typ==='bsh'?Math.max(3,Math.round(h/40)):typ==='duo'?(b>=160&&b>h*.9?3:2):0;
  const end=endTex(typ,b,h,lam,seed),sd=sideTex(typ,h,lam,seed+3,false),tp=sideTex(typ,b,0,seed+9,true);
  // BoxGeometry poradie: +x,-x,+y,-y,+z,-z ; dĺžka pozdĺž x
  const m=[WM(end),WM(end),WM(tp),WM(tp),WM(sd),WM(sd)];const o=new T.Mesh(new T.BoxGeometry(L,h,b),m);o.castShadow=o.receiveShadow=true;o.rotation.y=-.5;return o}

// ---------- tvary ----------
const SH={
  vrut(d){const D=d.d||8,L=d.l||120,v=d.v||'tanier',m=v==='hex'?'zinc':'yellow',g=G(),tl=Math.min(L*.62,Math.max(L*.45,D*6));
    if(v==='zapust'){g.add(lathe([[0,0],[D*.98,0],[D*.98,-D*.08],[D*.36,-D*.62],[0,-D*.62]],m,40));for(let i=0;i<8;i++){const r=M(new T.BoxGeometry(D*.06,D*.4,D*.16),m);const a=i/8*Math.PI*2;r.position.set(Math.cos(a)*D*.55,-D*.36,Math.sin(a)*D*.55);r.rotation.y=-a;r.rotation.z=.75;g.add(r)}g.add(torx(D*.36,.02))}
    else if(v==='hex'){const h=hexPrism(D*1.55,D*.62,m);h.position.y=D*.06;g.add(h);g.add(lathe([[0,0],[D*1.22,0],[D*1.22,-D*.16],[D*.36,-D*.24],[0,-D*.24]],m,40))}
    else{g.add(lathe([[0,D*.22],[D*.95,D*.18],[D*1.25,D*.06],[D*1.25,-D*.04],[D*.9,-D*.2],[D*.36,-D*.42],[0,-D*.42]],m,48));for(let i=0;i<10;i++){const a=i/10*Math.PI*2,r=M(new T.BoxGeometry(D*.5,D*.08,D*.08),m);r.position.set(Math.cos(a)*D*.75,-D*.2,Math.sin(a)*D*.75);r.rotation.y=-a;g.add(r)}g.add(torx(D*.42,D*.225))}
    const sl=L-tl;const sh=M(new T.CylinderGeometry(D*.36,D*.36,sl,20),m);sh.position.y=-sl/2;g.add(sh);
    const th=TH(D*.3,D*.2,tl,D*.55,m,{tip:D*1.3,saw:true,run:D*.6});th.position.y=-sl;g.add(th);return g},
  vgz(d){const D=d.D||d.d||7,L=d.l||180,g=G();g.add(lathe([[0,0],[D*.62,0],[D*.64,-D*.08],[D*.58,-D*.95],[D*.36,-D*1.05],[0,-D*1.05]],'zinc',36));g.add(torx(D*.36,.02));
    const th=TH(D*.33,D*.17,L-D*1.05,D*.6,'zinc',{tip:D*1.4,saw:true,run:D*.5});th.position.y=-D*1.05;g.add(th);return g},
  klinec(d){const D=d.d||4,L=d.l||40,v=d.v||'konvex',m=v==='hladky'?'steel':'bright',g=G();g.add(lathe([[0,D*.3],[D*1.05,D*.3],[D*1.18,D*.18],[D*1.18,0],[D*.7,-D*.05],[D*.5,-D*.4],[0,-D*.4]],m,40));
    const pts=[[0,-D*.4],[D*.5,-D*.4]];const r0=D*.5,ring0=v==='hladky'?L:D*3;pts.push([r0,-ring0]);
    if(v!=='hladky'){for(let y=ring0;y<L-D*1.8;y+=D*.42){pts.push([r0*.8,-(y+.01)],[r0*1.1,-(y+D*.4)],[r0*.8,-(y+D*.41)])}}
    pts.push([r0,-(L-D*1.6)],[D*.06,-L],[0,-L]);g.add(lathe(pts,m,22));return g},
  sponka(d){const W=d.w||12,L=d.l||40,r=.55,g=G();const top=M(new T.CylinderGeometry(r,r,W-r*2,10),'zinc');top.rotation.z=Math.PI/2;g.add(top);
    [-1,1].forEach(s=>{const e=M(new T.SphereGeometry(r,10,8),'zinc');e.position.x=s*(W/2-r);g.add(e);const leg=M(new T.CylinderGeometry(r,r,L-2.2,10),'zinc');leg.position.set(s*(W/2-r),-(L-2.2)/2,0);g.add(leg);
      const tp=M(new T.ConeGeometry(r,2.2,4),'zinc');tp.rotation.x=Math.PI;tp.rotation.y=Math.PI/4;tp.position.set(s*(W/2-r),-L+1.1,0);tp.scale.x=.55;g.add(tp)});
    g.rotation.y=.5;return g},
  kolik(d){const D=d.d||12,L=d.l||160,c=D*.12;return lathe([[0,0],[D/2-c,0],[D/2,-c],[D/2,-L+c],[D/2-c,-L],[0,-L]],'bright',36)},
  skrutka(d){const D=d.M||12,L=d.l||120,g=G(),p=D<=8?D*.16:D*.145;
    if(d.v==='vratova'){g.add(lathe([[0,D*.55],[D*.6,D*.5],[D*1.0,D*.3],[D*1.18,0],[0,0]],'zinc',40));const sq=M(new T.BoxGeometry(D,D*.62,D),'zinc');sq.position.y=-D*.31;g.add(sq)}
    else{const h=hexPrism(D*1.6,D*.65,'zinc');g.add(h);const c=M(new T.CylinderGeometry(D*.76,D*.76,D*.04,6),'zinc');c.position.y=D*.66;c.rotation.y=Math.PI/6;g.add(c)}
    const tl=Math.min(L,D*2+6+(L>125?6:0)),sl=L-tl,y0=d.v==='vratova'?-D*.62:0;if(sl>0){const sh=M(new T.CylinderGeometry(D*.5,D*.5,sl,24),'zinc');sh.position.y=y0-sl/2;g.add(sh)}
    const th=TH(D*.43,D*.08,tl,p,'zinc',{seg:32});th.position.y=y0-sl;g.add(th);const ch=M(new T.CylinderGeometry(D*.43,D*.36,D*.08,24),'zinc');ch.position.y=y0-L-D*.04;g.add(ch);return g},
  betvrut(d){const D=d.d||10,L=d.l||100,g=G();const h=hexPrism(D*1.35,D*.55,'bluez');h.position.y=D*.08;g.add(h);g.add(lathe([[0,0],[D*1.12,0],[D*1.12,-D*.12],[D*.4,-D*.2],[0,-D*.2]],'bluez',40));
    const th=TH(D*.38,D*.16,L-D*.2,D*1.0,'bluez',{tip:D*.9,saw:true,seg:24});th.position.y=-D*.2;g.add(th);const th2=TH(D*.38,D*.06,L-D*.6,D*1.0,'bluez',{seg:24});th2.position.y=-D*.7;th2.rotation.y=Math.PI;g.add(th2);return g},
  matica(d){const D=d.M||12,v=d.v||'hex',ch=o=>{const c=M(new T.CylinderGeometry(D*.81,D*.81,D*.02,6),'zinc');c.rotation.y=Math.PI/6;return c};
    const inner=(h,y)=>{const t=TH(D*.43,D*.07,h,D*.15,'steel',{seg:24});t.material=new T.MeshStandardMaterial({color:0x8f969d,metalness:.9,roughness:.4,side:T.BackSide});t.position.y=y+h;return t};
    if(v==='spoj'){const g=G(),H=d.l||D*3;g.add(hexPrism(D*1.6,H,'zinc',D*.5));g.add(inner(H,0));return g}
    if(v==='kup'){const g=G();g.add(hexPrism(D*1.6,D*.8,'zinc',0));g.add(lathe([[0,D*1.45],[D*.38,D*1.4],[D*.66,D*1.18],[D*.76,D*.9],[D*.76,D*.8],[0,D*.8]],'zinc',36));return g}
    if(v==='samo'){const g=G();g.add(hexPrism(D*1.6,D*.82,'zinc',D*.5));g.add(lathe([[D*.5,D*.82],[D*.78,D*.82],[D*.78,D*1.22],[D*.7,D*1.3],[D*.5,D*1.3]],'zinc',36));const n=ring(D*.66,D*.44,D*.26,'nyl');n.position.y=D*1.02;g.add(n);g.add(inner(D*.82,0));return g}
    if(v==='krid'){const g=G();g.add(lathe([[D*.45,0],[D*.95,0],[D*.95,D*.12],[D*.62,D*.9],[D*.45,D*.9]],'zinc',36));
      [-1,1].forEach(s=>{const sh=new T.Shape();sh.moveTo(0,0);sh.bezierCurveTo(D*.7,D*.1,D*1.35,D*.5,D*1.3,D*1.25);sh.bezierCurveTo(D*1.25,D*1.6,D*.75,D*1.5,D*.55,D*1.05);sh.lineTo(0,D*.6);sh.closePath();
        const w=M(new T.ExtrudeGeometry(sh,{depth:D*.18,bevelEnabled:true,bevelSize:D*.04,bevelThickness:D*.04,bevelSegments:2,curveSegments:16}),'zinc');w.position.set(s*D*.5,D*.05,-D*.09);if(s<0){w.scale.x=-1}g.add(w)});return g}
    const g=G();g.add(hexPrism(D*1.6,D*.8,'zinc',D*.5));g.add(inner(D*.8,0));return g},
  podlozka(d){const D=d.M||12,v=d.v||(d.big?'big':'');
    if(v==='stv'){const s=D*3.4;const g=plate(s,s,D*.35,[[0,0,D*.55]],'zinc');g.rotation.x=-Math.PI/2;return g}
    if(v==='per'){const ro=D*.88,ri=D*.52,t=D*.22,seg=64,P=[],I=[],gap=.12,rise=t*1.1;for(let i=0;i<=seg;i++){const a=gap+i/seg*(Math.PI*2-2*gap),y=i/seg*rise;[[ri,0],[ro,0],[ro,t],[ri,t]].forEach(([r,h])=>P.push(Math.cos(a)*r,y+h,Math.sin(a)*r))}
      for(let i=0;i<seg;i++)for(let k=0;k<4;k++){const a=i*4+k,b=i*4+(k+1)%4,c=a+4,dd=b+4;I.push(a,c,b,b,c,dd)}const gg=new T.BufferGeometry();gg.setAttribute('position',new T.Float32BufferAttribute(P,3));gg.setIndex(I);gg.computeVertexNormals();
      const m=M(gg,'zinc');m.material=new T.MeshStandardMaterial({color:0xc3c9cf,metalness:.85,roughness:.32,side:T.DoubleSide});return m}
    return ring(v==='big'?D*1.5:D,D*.54,v==='big'?D*.25:D*.17,'zinc')},
  bulldog(d){const D=d.d||62,g=G();const r=ring(D/2,D*.2,1.2,'zinc');g.add(r);for(let i=0;i<16;i++){const a=i/16*Math.PI*2;const t=M(new T.ConeGeometry(D*.045,D*.14,4),'zinc');t.position.set(Math.cos(a)*D*.44,(i%2?1:-1)*D*.07,Math.sin(a)*D*.44);if(i%2===0)t.rotation.x=Math.PI;g.add(t)}return g},
  styc(d){const w=d.w||76,l=d.l||152,t=1.2,g=G();const H=[];const tp=[];for(let x=-w/2+7;x<=w/2-6;x+=9.5)for(let y=-l/2+8;y<=l/2-8;y+=13){H.push([x,y]);tp.push([x,y])}
    const s=new T.Shape();s.moveTo(-w/2,-l/2);s.lineTo(w/2,-l/2);s.lineTo(w/2,l/2);s.lineTo(-w/2,l/2);s.closePath();H.forEach(([x,y])=>{const p=new T.Path();p.moveTo(x-.7,y-5.5);p.lineTo(x+.7,y-5.5);p.lineTo(x+.7,y+5.5);p.lineTo(x-.7,y+5.5);p.closePath();s.holes.push(p)});
    const pg=new T.ExtrudeGeometry(s,{depth:t,bevelEnabled:false});const pl=M(pg,'zinc');g.add(pl);
    tp.forEach(([x,y])=>[-1,1].forEach(k=>{const ts=new T.Shape();ts.moveTo(-.7,0);ts.lineTo(.7,0);ts.lineTo(.2,7);ts.lineTo(-.2,7);ts.closePath();const tg=new T.ExtrudeGeometry(ts,{depth:t*.9,bevelEnabled:false});const m=M(tg,'zinc');m.rotation.x=Math.PI/2;m.position.set(x+(k>0?1.6:-1.6),y+k*5.2,t);g.add(m)}));
    g.rotation.x=-Math.PI/2.4;g.rotation.z=.35;return g},
  skoba(d){const L=d.l||200,D=d.d||10,a=D*.5,g=G(),leg=D*7;const top=M(new T.BoxGeometry(L-D,a*2,a*2),'black');top.material=mat('steel');g.add(top);
    [-1,1].forEach(s=>{const k=M(new T.BoxGeometry(a*2,a*2,a*2),'steel');k.position.x=s*(L/2-D/2);g.add(k);const lg=G();const b=M(new T.BoxGeometry(a*2,leg-D*2,a*2),'steel');b.position.y=-(leg-D*2)/2;lg.add(b);
      const tp=M(new T.ConeGeometry(a*1.41,D*2,4),'steel');tp.rotation.x=Math.PI;tp.rotation.y=Math.PI/4;tp.position.y=-leg+D;lg.add(tp);lg.position.set(s*(L/2-D/2),-a,0);if(s>0)lg.rotation.y=Math.PI/2;g.add(lg)});return g},
  kotva(d){const D=d.M||12,L=d.l||180,g=G();const mm=d.chem?'yellow':'zinc',tl=L*(d.chem?.97:.5);const th=TH(D*.43,D*.07,tl,D*.15,mm,{seg:28});g.add(th);if(L-tl>0){const rod=M(new T.CylinderGeometry(D*.47,D*.47,L-tl,20),mm);rod.position.y=-tl-(L-tl)/2;g.add(rod)}
    if(!d.chem){const sl=M(new T.CylinderGeometry(D*.58,D*.58,D*1.6,20),'steel');sl.position.y=-L+D*1.4;g.add(sl);const cone=M(new T.CylinderGeometry(D*.5,D*.62,D*.6,20),'steel');cone.position.y=-L+D*.3;g.add(cone)}
    else{const tip=M(new T.ConeGeometry(D*.48,D,20),'yellow');tip.rotation.x=Math.PI;tip.position.y=-L-D*.4;g.add(tip)}
    const w=ring(D*1.1,D*.54,D*.18,'zinc');w.position.y=-D*1.0;g.add(w);const n=hexPrism(D*1.6,D*.8,'zinc',D*.5);n.position.y=-D*.82;g.add(n);return g},
  tyc(d){const D=d.M||12,L=320;return TH(D*.43,D*.07,L,D*.15,'zinc',{seg:28})},
  hmozd(d){const D=d.M||d.d||12,L=d.l||100,g=G();
    if(d.v==='plast'){const pts=[[0,D*.1],[D*.95,D*.1],[D*.95,0],[D*.5,0]];for(let y=D*.6;y<L-D;y+=D*.55)pts.push([D*.5,-y],[D*.62,-(y+D*.35)],[D*.46,-(y+D*.38)]);pts.push([D*.4,-L],[0,-L]);g.add(lathe(pts,'plast',24));
      [0,1].forEach(i=>{const sl=M(new T.BoxGeometry(D*1.26,L*.5,D*.05),'grey');sl.position.y=-L*.6;sl.rotation.y=i*Math.PI/2;g.add(sl)});return g}
    const sl=lathe([[D*.5,0],[D*.62,0],[D*.62,-L*.62],[D*.5,-L*.62]],'zinc',32);g.add(sl);[0,1,2].forEach(i=>{const c=M(new T.BoxGeometry(D*.12,L*.32,D*1.3),'blk');c.position.y=-L*.46;c.rotation.y=i*Math.PI/3;g.add(c)});
    const cone=lathe([[0,-L*.62],[D*.5,-L*.62],[D*.62,-L],[0,-L]],'steel',32);g.add(cone);const w=ring(D*1.0,D*.5,D*.12,'zinc');w.position.y=D*.02;g.add(w);
    const n=hexPrism(D*1.5,D*.55,'zinc',0);n.position.y=D*.16;g.add(n);const bolt=M(new T.CylinderGeometry(D*.4,D*.4,D*.4,20),'zinc');bolt.position.y=D*.9;g.add(bolt);return g},
  uholnik(d){const a=d.a||70,b=d.b||70,w=d.w||55,t=d.t||2,g=G();const H1=grid(w,a,10,2.6,8).filter(([x,y])=>y>-a/2+10);const H2=grid(w,b,10,2.6,8).filter(([x,y])=>y>-b/2+10);
    const p1=plate(w,a,t,H1);p1.position.set(0,a/2,0);g.add(p1);const p2=plate(w,b,t,H2);p2.rotation.x=-Math.PI/2;p2.position.set(0,0,b/2);g.add(p2);
    const ribs=d.rib?3:1;for(let i=0;i<ribs;i++){const s=new T.Shape();s.moveTo(0,0);s.lineTo(14,0);s.lineTo(0,14);s.closePath();const rg=new T.ExtrudeGeometry(s,{depth:t*1.5,bevelEnabled:false});rg.rotateY(-Math.PI/2);const r=M(rg,'zinc');r.position.set((i-(ribs-1)/2)*w*.3+t*.75,t/2,t/2);g.add(r)}
    g.position.y=-a/2;return g},
  strmen(d){const b=d.b||100,h=d.h||140,dep=Math.max(50,Math.min(90,h*.42)),t=2,fl=d.inner?0:42,g=G();
    const bot=plate(b+2*t,dep,t,grid(b-10,dep-10,14,2.5,6));bot.rotation.x=-Math.PI/2;g.add(bot);
    [-1,1].forEach(sx=>{if(d.side==='l'&&sx>0||d.side==='r'&&sx<0){}const s=plate(dep,h,t,grid(dep-10,h-24,14,2.5,8));s.rotation.y=Math.PI/2;s.position.set(sx*(b/2+t/2),h/2,0);g.add(s);
      const skip=(d.side==='l'&&sx>0)||(d.side==='r'&&sx<0);if(fl&&!skip){const f=plate(fl,h,t,grid(fl-8,h-16,12,2.6,7));f.position.set(sx*(b/2+t+fl/2),h/2,-dep/2);g.add(f)}
      if(d.inner){const f=plate(30,h,t,grid(22,h-16,12,2.6,7));f.position.set(sx*(b/2-15),h/2,-dep/2);g.add(f)}});
    g.position.y=-h/2;return g},
  pas(d){const l=Math.min(d.l||300,260),w=d.w||40,t=d.t||2,g=G(),a=l*.62,b=l*.38;   // pás ohnutý cez hranu (ako sa montuje)
    const p1=plate(w,a,t,grid(w-10,a-8,10,2.5,5));p1.position.y=a/2;g.add(p1);const p2=plate(w,b,t,grid(w-10,b-8,10,2.5,5));p2.rotation.x=-Math.PI/2;p2.position.set(0,0,b/2);g.add(p2);g.rotation.y=-.6;return g},

  spojka(d){const l=d.l||170,w=d.w||32,t=d.t||2,g=G();const a=plate(w,l/2,t,grid(w-10,l/2-8,10,2.4,6));a.position.y=l/4;g.add(a);const b=plate(w,l/2,t,grid(w-10,l/2-8,10,2.4,6));b.rotation.y=Math.PI/2;b.position.y=-l/4;g.add(b);return g},
  patka(d){const B=d.b||140,g=G();const base=plate(B+40,B+40,6,[[-B/2,-B/2,7],[B/2,-B/2,7],[-B/2,B/2,7],[B/2,B/2,7]],'steel');base.rotation.x=-Math.PI/2;g.add(base);
    const tube=M(new T.CylinderGeometry(14,14,90,24),'steel');tube.position.y=45;g.add(tube);[-1,1].forEach(s=>{const f=plate(B*.7,120,5,[[0,20,6],[0,-20,6]],'steel');f.rotation.y=Math.PI/2;f.position.set(s*(B*.32),150,0);g.add(f)});
    const top=plate(B*.7,B*.7,6,[],'steel');top.rotation.x=-Math.PI/2;top.position.y=90;g.add(top);g.position.y=-100;return g},
  hranol(d){return wood3d(d)},

  kartusa(){const g=G();g.add(lathe([[0,-100],[24,-100],[25,-96],[25,96],[24,100],[10,100],[10,106],[0,106]],'grey',40));
    const lb=M(new T.CylinderGeometry(25.4,25.4,120,40,1,true),'red');lb.position.y=-5;g.add(lb);const n=lathe([[0,190],[2.5,190],[9,112],[11,106],[0,106]],'plast',24);g.add(n);
    const pl=M(new T.CylinderGeometry(22,22,4,32),'blk');pl.position.y=-98;g.add(pl);return g},
  plyn(){const g=G();g.add(lathe([[0,-80],[15.5,-80],[16.5,-76],[16.5,70],[13,78],[6,80],[0,80]],'gascan',40));const lb=M(new T.CylinderGeometry(16.7,16.7,70,40,1,true),'zinc');lb.position.y=-15;g.add(lb);
    g.add(lathe([[0,96],[3,96],[3,88],[7,86],[7,80],[0,80]],'blk',24));return g}
};
const SLIM=['vrut','vgz','klinec','skrutka','kotva','tyc','betvrut','kolik'];
function build(it,lay){const f=SH[(it||{}).sh];if(!f)return null;const o=f({...(it.d||{}),kind:it.n});if(lay!==false&&SLIM.includes(it.sh)){const w=G();o.rotation.z=lay==='ico'?-Math.PI/4.2:-Math.PI/2.7;w.add(o);return w}return o}

// ---------- scéna ----------
function scene(el,obj,opt={}){const W=el.clientWidth||600,H=el.clientHeight||360;
  const r=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:!!opt.snap});r.setPixelRatio(Math.min(devicePixelRatio||1,2));r.setSize(W,H);r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.outputColorSpace=T.SRGBColorSpace;r.toneMapping=T.ACESFilmicToneMapping;
  const sc=new T.Scene();if(opt.bg)sc.background=new T.Color(opt.bg);if(RE){try{const pm=new T.PMREMGenerator(r);sc.environment=pm.fromScene(new RE(),.04).texture;pm.dispose()}catch(e){}}
  sc.add(new T.HemisphereLight(0xffffff,0x40444a,.6));const dl=new T.DirectionalLight(0xffffff,1.6);dl.position.set(1.2,2,1.4);dl.castShadow=true;dl.shadow.mapSize.set(1024,1024);sc.add(dl);const fl=new T.DirectionalLight(0xcfe3ff,.7);fl.position.set(-1.5,.4,-1);sc.add(fl);
  sc.add(obj);const box=new T.Box3().setFromObject(obj),size=box.getSize(new T.Vector3()),c=box.getCenter(new T.Vector3());obj.position.sub(c);const R=Math.max(size.x,size.y,size.z)||100;
  dl.position.multiplyScalar(R*2);dl.shadow.camera.left=dl.shadow.camera.bottom=-R;dl.shadow.camera.right=dl.shadow.camera.top=R;dl.shadow.camera.far=R*8;
  const cam=new T.PerspectiveCamera(35,W/H,R/100,R*20);cam.position.set(R*1.25,R*.85,R*1.6);cam.lookAt(0,0,0);
  return {r,sc,cam,R}}
let LIVE=null;
function stop(){if(LIVE){cancelAnimationFrame(LIVE.raf);LIVE.ro&&LIVE.ro.disconnect();try{LIVE.r.dispose()}catch(e){}LIVE=null}}
async function mount(el,obj){await lib();stop();el.innerHTML='';if(!obj){el.innerHTML='<p class="dim">Pre túto položku zatiaľ nie je 3D model.</p>';return}
  const o=obj();if(!o){el.innerHTML='<p class="dim">Pre tento detail zatiaľ nie je 3D model – doplň materiál z katalógu.</p>';return}const {r,sc,cam}=scene(el,o);el.appendChild(r.domElement);const ctl=new OC(cam,r.domElement);ctl.enableDamping=true;ctl.autoRotate=true;ctl.autoRotateSpeed=1.2;ctl.addEventListener('start',()=>ctl.autoRotate=false);
  const L={r,raf:0};const loop=()=>{if(!el.isConnected){stop();return}ctl.update();r.render(sc,cam);L.raf=requestAnimationFrame(loop)};LIVE=L;loop();
  L.ro=new ResizeObserver(()=>{const W=el.clientWidth,H=el.clientHeight;if(!W||!H)return;r.setSize(W,H);cam.aspect=W/H;cam.updateProjectionMatrix()});L.ro.observe(el)}
// detail: kovanie v strede, spojovacie prostriedky usporiadané vedľa (koľko kusov, toľko modelov – max 12 z jedného druhu)
function detailObj(d,byCode){const g=G();const its=(d.it||[]).map(x=>({x,it:x.c&&byCode(x.c)})).filter(o=>o.it&&SH[o.it.sh]);
  const main=its.filter(o=>['uholnik','strmen','pas','spojka','patka'].includes(o.it.sh));const rest=its.filter(o=>!main.includes(o));
  let mx=0;main.forEach((o,i)=>{const n=Math.min(o.x.q,2);for(let k=0;k<n;k++){const m=build(o.it);const bb=new T.Box3().setFromObject(m).getSize(new T.Vector3());m.position.x=mx+bb.x/2;mx+=bb.x+30;g.add(m)}});
  let x0=mx+20;rest.forEach(o=>{const n=Math.min(o.x.q,12);const one=build(o.it,false);const bb=new T.Box3().setFromObject(one).getSize(new T.Vector3());const sp=Math.max(bb.x,bb.z)+8;const cols=Math.min(n,4);
    for(let k=0;k<n;k++){const m=k?build(o.it,false):one;m.position.set(x0+(k%cols)*sp,0,Math.floor(k/cols)*sp);g.add(m)}x0+=cols*sp+30});
  return g.children.length?g:null}
async function snap(d,byCode){await lib();const o=detailObj(d,byCode);if(!o)return '';const el=document.createElement('div');el.style.cssText='position:fixed;left:-9999px;top:0;width:520px;height:360px';document.body.appendChild(el);
  const {r,sc,cam}=scene(el,o,{snap:true,bg:0xf4f6f4});r.render(sc,cam);const url=r.domElement.toDataURL('image/jpeg',.88);r.dispose();el.remove();return url}
async function icon(it,size){await lib();const o=build(it,'ico');if(!o)return '';const el=document.createElement('div');el.style.cssText=`position:fixed;left:-9999px;top:0;width:${size}px;height:${size}px`;document.body.appendChild(el);
  const {r,sc,cam}=scene(el,o,{snap:true});const sp=new T.Box3().setFromObject(o).getBoundingSphere(new T.Sphere());cam.fov=30;const dist=sp.radius/Math.sin(cam.fov/2*Math.PI/180)*1.02;const dir=new T.Vector3(1.15,.95,1.35).normalize();cam.position.copy(sp.center).addScaledVector(dir,dist);cam.near=dist/50;cam.far=dist*10;cam.lookAt(sp.center);cam.updateProjectionMatrix();r.setClearColor(0x000000,0);r.render(sc,cam);
  // orež prázdne okraje a vycentruj do štvorca – aj tenký vrut je potom dobre vidieť
  const src=r.domElement,W=src.width,H=src.height,c1=document.createElement('canvas');c1.width=W;c1.height=H;const x1=c1.getContext('2d');x1.drawImage(src,0,0);const px=x1.getImageData(0,0,W,H).data;let a=W,b=H,c=0,d=0;
  for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(px[(y*W+x)*4+3]>8){if(x<a)a=x;if(x>c)c=x;if(y<b)b=y;if(y>d)d=y}
  r.dispose();el.remove();if(c<=a)return '';const bw=c-a+1,bh=d-b+1,sz=Math.round(Math.max(bw,bh)*1.08),out=document.createElement('canvas');out.width=out.height=size;const x2=out.getContext('2d');const k=size/sz;x2.imageSmoothingQuality='high';x2.drawImage(c1,a,b,bw,bh,(size-bw*k)/2,(size-bh*k)/2,bw*k,bh*k);return out.toDataURL('image/png')}
window.SK3D={icon,item:(el,it)=>mount(el,SH[it.sh]?()=>build(it):null),detail:(el,d,byCode)=>mount(el,()=>detailObj(d,byCode)).catch(e=>{el.innerHTML='<p class="dim">3D sa nepodarilo načítať.</p>'}),snap,stop};
})();
