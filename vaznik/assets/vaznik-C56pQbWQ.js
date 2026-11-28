import{o as Cu,a as ur,_ as Ec}from"./index-BoZQc3DE.js";/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Wl="170",Zn={ROTATE:0,DOLLY:1,PAN:2},us={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},sf=0,Sc=1,rf=2,Pu=1,af=2,Hn=3,mi=0,tn=1,Wn=2,di=0,gs=1,wc=2,Tc=3,Ac=4,of=5,Ri=100,lf=101,cf=102,hf=103,uf=104,df=200,ff=201,pf=202,mf=203,zo=204,Io=205,gf=206,vf=207,_f=208,xf=209,yf=210,Mf=211,bf=212,Ef=213,Sf=214,Bo=0,Vo=1,Ho=2,xs=3,$o=4,Go=5,Wo=6,Xo=7,Ru=0,wf=1,Tf=2,fi=0,Af=1,Cf=2,Pf=3,Rf=4,kf=5,Lf=6,Df=7,ku=300,ys=301,Ms=302,jo=303,Yo=304,Aa=306,ca=1e3,Li=1001,Ko=1002,Mn=1003,Uf=1004,vr=1005,An=1006,za=1007,Di=1008,Jn=1009,Lu=1010,Du=1011,ir=1012,Xl=1013,zi=1014,jn=1015,dr=1016,jl=1017,Yl=1018,bs=1020,Uu=35902,Nu=1021,Ou=1022,xn=1023,Fu=1024,zu=1025,vs=1026,Es=1027,Iu=1028,Kl=1029,Bu=1030,Zl=1031,ql=1033,ea=33776,na=33777,ia=33778,sa=33779,Zo=35840,qo=35841,Jo=35842,Qo=35843,tl=36196,el=37492,nl=37496,il=37808,sl=37809,rl=37810,al=37811,ol=37812,ll=37813,cl=37814,hl=37815,ul=37816,dl=37817,fl=37818,pl=37819,ml=37820,gl=37821,ra=36492,vl=36494,_l=36495,Vu=36283,xl=36284,yl=36285,Ml=36286,Nf=3200,Of=3201,Hu=0,Ff=1,hi="",rn="srgb",Cs="srgb-linear",Ca="linear",ue="srgb",Wi=7680,Cc=519,zf=512,If=513,Bf=514,$u=515,Vf=516,Hf=517,$f=518,Gf=519,Pc=35044,Rc="300 es",Yn=2e3,ha=2001;class $i{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Ie=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qs=Math.PI/180,bl=180/Math.PI;function Ps(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ie[n&255]+Ie[n>>8&255]+Ie[n>>16&255]+Ie[n>>24&255]+"-"+Ie[t&255]+Ie[t>>8&255]+"-"+Ie[t>>16&15|64]+Ie[t>>24&255]+"-"+Ie[e&63|128]+Ie[e>>8&255]+"-"+Ie[e>>16&255]+Ie[e>>24&255]+Ie[i&255]+Ie[i>>8&255]+Ie[i>>16&255]+Ie[i>>24&255]).toLowerCase()}function Fe(n,t,e){return Math.max(t,Math.min(e,n))}function Wf(n,t){return(n%t+t)%t}function Ia(n,t,e){return(1-e)*n+e*t}function Ns(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function qe(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Xf={DEG2RAD:qs};class bt{constructor(t=0,e=0){bt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Fe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Wt{constructor(t,e,i,s,r,a,o,l,h){Wt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,h)}set(t,e,i,s,r,a,o,l,h){const u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],h=i[1],u=i[4],d=i[7],c=i[2],f=i[5],g=i[8],v=s[0],m=s[3],p=s[6],E=s[1],y=s[4],M=s[7],P=s[2],S=s[5],k=s[8];return r[0]=a*v+o*E+l*P,r[3]=a*m+o*y+l*S,r[6]=a*p+o*M+l*k,r[1]=h*v+u*E+d*P,r[4]=h*m+u*y+d*S,r[7]=h*p+u*M+d*k,r[2]=c*v+f*E+g*P,r[5]=c*m+f*y+g*S,r[8]=c*p+f*M+g*k,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],u=t[8];return e*a*u-e*o*h-i*r*u+i*o*l+s*r*h-s*a*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],u=t[8],d=u*a-o*h,c=o*l-u*r,f=h*r-a*l,g=e*d+i*c+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=d*v,t[1]=(s*h-u*i)*v,t[2]=(o*i-s*a)*v,t[3]=c*v,t[4]=(u*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=f*v,t[7]=(i*l-h*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){const l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*a+h*o)+a+t,-s*h,s*l,-s*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ba.makeScale(t,e)),this}rotate(t){return this.premultiply(Ba.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ba.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ba=new Wt;function Gu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function ua(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function jf(){const n=ua("canvas");return n.style.display="block",n}const kc={};function Xs(n){n in kc||(kc[n]=!0,console.warn(n))}function Yf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Kf(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Zf(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const te={enabled:!0,workingColorSpace:Cs,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ue&&(n.r=qn(n.r),n.g=qn(n.g),n.b=qn(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ue&&(n.r=_s(n.r),n.g=_s(n.g),n.b=_s(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===hi?Ca:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function qn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function _s(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const Lc=[.64,.33,.3,.6,.15,.06],Dc=[.2126,.7152,.0722],Uc=[.3127,.329],Nc=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Oc=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);te.define({[Cs]:{primaries:Lc,whitePoint:Uc,transfer:Ca,toXYZ:Nc,fromXYZ:Oc,luminanceCoefficients:Dc,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:Lc,whitePoint:Uc,transfer:ue,toXYZ:Nc,fromXYZ:Oc,luminanceCoefficients:Dc,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}});let Xi;class qf{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Xi===void 0&&(Xi=ua("canvas")),Xi.width=t.width,Xi.height=t.height;const i=Xi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Xi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ua("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=qn(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(qn(e[i]/255)*255):e[i]=qn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Jf=0;class Wu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=Ps(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Va(s[a].image)):r.push(Va(s[a]))}else r=Va(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function Va(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?qf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Qf=0;class Ye extends $i{constructor(t=Ye.DEFAULT_IMAGE,e=Ye.DEFAULT_MAPPING,i=Li,s=Li,r=An,a=Di,o=xn,l=Jn,h=Ye.DEFAULT_ANISOTROPY,u=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=Ps(),this.name="",this.source=new Wu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ku)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ca:t.x=t.x-Math.floor(t.x);break;case Li:t.x=t.x<0?0:1;break;case Ko:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ca:t.y=t.y-Math.floor(t.y);break;case Li:t.y=t.y<0?0:1;break;case Ko:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=ku;Ye.DEFAULT_ANISOTROPY=1;class we{constructor(t=0,e=0,i=0,s=1){we.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,h=l[0],u=l[4],d=l[8],c=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(u-c)<.01&&Math.abs(d-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+c)<.1&&Math.abs(d+v)<.1&&Math.abs(g+m)<.1&&Math.abs(h+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(h+1)/2,M=(f+1)/2,P=(p+1)/2,S=(u+c)/4,k=(d+v)/4,T=(g+m)/4;return y>M&&y>P?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=S/i,r=k/i):M>P?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=S/s,r=T/s):P<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),i=k/r,s=T/r),this.set(i,s,r,e),this}let E=Math.sqrt((m-g)*(m-g)+(d-v)*(d-v)+(c-u)*(c-u));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(d-v)/E,this.z=(c-u)/E,this.w=Math.acos((h+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class tp extends $i{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e);const s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new Ye(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Wu(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ii extends tp{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Xu extends Ye{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class ep extends Ye{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Bi{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],h=i[s+1],u=i[s+2],d=i[s+3];const c=r[a+0],f=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=h,t[e+2]=u,t[e+3]=d;return}if(o===1){t[e+0]=c,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(d!==v||l!==c||h!==f||u!==g){let m=1-o;const p=l*c+h*f+u*g+d*v,E=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const P=Math.sqrt(y),S=Math.atan2(P,p*E);m=Math.sin(m*S)/P,o=Math.sin(o*S)/P}const M=o*E;if(l=l*m+c*M,h=h*m+f*M,u=u*m+g*M,d=d*m+v*M,m===1-o){const P=1/Math.sqrt(l*l+h*h+u*u+d*d);l*=P,h*=P,u*=P,d*=P}}t[e]=l,t[e+1]=h,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){const o=i[s],l=i[s+1],h=i[s+2],u=i[s+3],d=r[a],c=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+u*d+l*f-h*c,t[e+1]=l*g+u*c+h*d-o*f,t[e+2]=h*g+u*f+o*c-l*d,t[e+3]=u*g-o*d-l*c-h*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(i/2),u=o(s/2),d=o(r/2),c=l(i/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=c*u*d+h*f*g,this._y=h*f*d-c*u*g,this._z=h*u*g+c*f*d,this._w=h*u*d-c*f*g;break;case"YXZ":this._x=c*u*d+h*f*g,this._y=h*f*d-c*u*g,this._z=h*u*g-c*f*d,this._w=h*u*d+c*f*g;break;case"ZXY":this._x=c*u*d-h*f*g,this._y=h*f*d+c*u*g,this._z=h*u*g+c*f*d,this._w=h*u*d-c*f*g;break;case"ZYX":this._x=c*u*d-h*f*g,this._y=h*f*d+c*u*g,this._z=h*u*g-c*f*d,this._w=h*u*d+c*f*g;break;case"YZX":this._x=c*u*d+h*f*g,this._y=h*f*d+c*u*g,this._z=h*u*g-c*f*d,this._w=h*u*d-c*f*g;break;case"XZY":this._x=c*u*d-h*f*g,this._y=h*f*d-c*u*g,this._z=h*u*g+c*f*d,this._w=h*u*d+c*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],h=e[2],u=e[6],d=e[10],c=i+o+d;if(c>0){const f=.5/Math.sqrt(c+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-h)*f,this._z=(a-s)*f}else if(i>o&&i>d){const f=2*Math.sqrt(1+i-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+h)/f}else if(o>d){const f=2*Math.sqrt(1+o-i-d);this._w=(r-h)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+h)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Fe(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,h=e._z,u=e._w;return this._x=i*u+a*o+s*h-r*l,this._y=s*u+a*l+r*o-i*h,this._z=r*u+a*h+i*l-s*o,this._w=a*u-i*o-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const h=Math.sqrt(l),u=Math.atan2(h,o),d=Math.sin((1-e)*u)/h,c=Math.sin(e*u)/h;return this._w=a*d+this._w*c,this._x=i*d+this._x*c,this._y=s*d+this._y*c,this._z=r*d+this._z*c,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class J{constructor(t=0,e=0,i=0){J.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Fc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Fc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*s-o*i),u=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+l*h+a*d-o*u,this.y=i+l*u+o*h-r*d,this.z=s+l*d+r*u-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ha.copy(this).projectOnVector(t),this.sub(Ha)}reflect(t){return this.sub(Ha.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Fe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ha=new J,Fc=new Bi;class Rs{constructor(t=new J(1/0,1/0,1/0),e=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,pn):pn.fromBufferAttribute(r,a),pn.applyMatrix4(t.matrixWorld),this.expandByPoint(pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_r.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_r.copy(i.boundingBox)),_r.applyMatrix4(t.matrixWorld),this.union(_r)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,pn),pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Os),xr.subVectors(this.max,Os),ji.subVectors(t.a,Os),Yi.subVectors(t.b,Os),Ki.subVectors(t.c,Os),ei.subVectors(Yi,ji),ni.subVectors(Ki,Yi),_i.subVectors(ji,Ki);let e=[0,-ei.z,ei.y,0,-ni.z,ni.y,0,-_i.z,_i.y,ei.z,0,-ei.x,ni.z,0,-ni.x,_i.z,0,-_i.x,-ei.y,ei.x,0,-ni.y,ni.x,0,-_i.y,_i.x,0];return!$a(e,ji,Yi,Ki,xr)||(e=[1,0,0,0,1,0,0,0,1],!$a(e,ji,Yi,Ki,xr))?!1:(yr.crossVectors(ei,ni),e=[yr.x,yr.y,yr.z],$a(e,ji,Yi,Ki,xr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Un),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Un=[new J,new J,new J,new J,new J,new J,new J,new J],pn=new J,_r=new Rs,ji=new J,Yi=new J,Ki=new J,ei=new J,ni=new J,_i=new J,Os=new J,xr=new J,yr=new J,xi=new J;function $a(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){xi.fromArray(n,r);const o=s.x*Math.abs(xi.x)+s.y*Math.abs(xi.y)+s.z*Math.abs(xi.z),l=t.dot(xi),h=e.dot(xi),u=i.dot(xi);if(Math.max(-Math.max(l,h,u),Math.min(l,h,u))>o)return!1}return!0}const np=new Rs,Fs=new J,Ga=new J;class Pa{constructor(t=new J,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):np.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Fs.subVectors(t,this.center);const e=Fs.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Fs,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ga.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Fs.copy(t.center).add(Ga)),this.expandByPoint(Fs.copy(t.center).sub(Ga))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Nn=new J,Wa=new J,Mr=new J,ii=new J,Xa=new J,br=new J,ja=new J;class Ra{constructor(t=new J,e=new J(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Nn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Nn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Nn.copy(this.origin).addScaledVector(this.direction,e),Nn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Wa.copy(t).add(e).multiplyScalar(.5),Mr.copy(e).sub(t).normalize(),ii.copy(this.origin).sub(Wa);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Mr),o=ii.dot(this.direction),l=-ii.dot(Mr),h=ii.lengthSq(),u=Math.abs(1-a*a);let d,c,f,g;if(u>0)if(d=a*l-o,c=a*o-l,g=r*u,d>=0)if(c>=-g)if(c<=g){const v=1/u;d*=v,c*=v,f=d*(d+a*c+2*o)+c*(a*d+c+2*l)+h}else c=r,d=Math.max(0,-(a*c+o)),f=-d*d+c*(c+2*l)+h;else c=-r,d=Math.max(0,-(a*c+o)),f=-d*d+c*(c+2*l)+h;else c<=-g?(d=Math.max(0,-(-a*r+o)),c=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+c*(c+2*l)+h):c<=g?(d=0,c=Math.min(Math.max(-r,-l),r),f=c*(c+2*l)+h):(d=Math.max(0,-(a*r+o)),c=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+c*(c+2*l)+h);else c=a>0?-r:r,d=Math.max(0,-(a*c+o)),f=-d*d+c*(c+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Wa).addScaledVector(Mr,c),f}intersectSphere(t,e){Nn.subVectors(t.center,this.origin);const i=Nn.dot(this.direction),s=Nn.dot(Nn)-i*i,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l;const h=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,c=this.origin;return h>=0?(i=(t.min.x-c.x)*h,s=(t.max.x-c.x)*h):(i=(t.max.x-c.x)*h,s=(t.min.x-c.x)*h),u>=0?(r=(t.min.y-c.y)*u,a=(t.max.y-c.y)*u):(r=(t.max.y-c.y)*u,a=(t.min.y-c.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-c.z)*d,l=(t.max.z-c.z)*d):(o=(t.max.z-c.z)*d,l=(t.min.z-c.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Nn)!==null}intersectTriangle(t,e,i,s,r){Xa.subVectors(e,t),br.subVectors(i,t),ja.crossVectors(Xa,br);let a=this.direction.dot(ja),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ii.subVectors(this.origin,t);const l=o*this.direction.dot(br.crossVectors(ii,br));if(l<0)return null;const h=o*this.direction.dot(Xa.cross(ii));if(h<0||l+h>a)return null;const u=-o*ii.dot(ja);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class he{constructor(t,e,i,s,r,a,o,l,h,u,d,c,f,g,v,m){he.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,h,u,d,c,f,g,v,m)}set(t,e,i,s,r,a,o,l,h,u,d,c,f,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=h,p[6]=u,p[10]=d,p[14]=c,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new he().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/Zi.setFromMatrixColumn(t,0).length(),r=1/Zi.setFromMatrixColumn(t,1).length(),a=1/Zi.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),h=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const c=a*u,f=a*d,g=o*u,v=o*d;e[0]=l*u,e[4]=-l*d,e[8]=h,e[1]=f+g*h,e[5]=c-v*h,e[9]=-o*l,e[2]=v-c*h,e[6]=g+f*h,e[10]=a*l}else if(t.order==="YXZ"){const c=l*u,f=l*d,g=h*u,v=h*d;e[0]=c+v*o,e[4]=g*o-f,e[8]=a*h,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=f*o-g,e[6]=v+c*o,e[10]=a*l}else if(t.order==="ZXY"){const c=l*u,f=l*d,g=h*u,v=h*d;e[0]=c-v*o,e[4]=-a*d,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*u,e[9]=v-c*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const c=a*u,f=a*d,g=o*u,v=o*d;e[0]=l*u,e[4]=g*h-f,e[8]=c*h+v,e[1]=l*d,e[5]=v*h+c,e[9]=f*h-g,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const c=a*l,f=a*h,g=o*l,v=o*h;e[0]=l*u,e[4]=v-c*d,e[8]=g*d+f,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-h*u,e[6]=f*d+g,e[10]=c-v*d}else if(t.order==="XZY"){const c=a*l,f=a*h,g=o*l,v=o*h;e[0]=l*u,e[4]=-d,e[8]=h*u,e[1]=c*d+v,e[5]=a*u,e[9]=f*d-g,e[2]=g*d-f,e[6]=o*u,e[10]=v*d+c}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ip,t,sp)}lookAt(t,e,i){const s=this.elements;return nn.subVectors(t,e),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),si.crossVectors(i,nn),si.lengthSq()===0&&(Math.abs(i.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),si.crossVectors(i,nn)),si.normalize(),Er.crossVectors(nn,si),s[0]=si.x,s[4]=Er.x,s[8]=nn.x,s[1]=si.y,s[5]=Er.y,s[9]=nn.y,s[2]=si.z,s[6]=Er.z,s[10]=nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],h=i[12],u=i[1],d=i[5],c=i[9],f=i[13],g=i[2],v=i[6],m=i[10],p=i[14],E=i[3],y=i[7],M=i[11],P=i[15],S=s[0],k=s[4],T=s[8],x=s[12],_=s[1],A=s[5],C=s[9],w=s[13],L=s[2],R=s[6],b=s[10],O=s[14],U=s[3],H=s[7],$=s[11],W=s[15];return r[0]=a*S+o*_+l*L+h*U,r[4]=a*k+o*A+l*R+h*H,r[8]=a*T+o*C+l*b+h*$,r[12]=a*x+o*w+l*O+h*W,r[1]=u*S+d*_+c*L+f*U,r[5]=u*k+d*A+c*R+f*H,r[9]=u*T+d*C+c*b+f*$,r[13]=u*x+d*w+c*O+f*W,r[2]=g*S+v*_+m*L+p*U,r[6]=g*k+v*A+m*R+p*H,r[10]=g*T+v*C+m*b+p*$,r[14]=g*x+v*w+m*O+p*W,r[3]=E*S+y*_+M*L+P*U,r[7]=E*k+y*A+M*R+P*H,r[11]=E*T+y*C+M*b+P*$,r[15]=E*x+y*w+M*O+P*W,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],h=t[13],u=t[2],d=t[6],c=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*l*d-s*h*d-r*o*c+i*h*c+s*o*f-i*l*f)+v*(+e*l*f-e*h*c+r*a*c-s*a*f+s*h*u-r*l*u)+m*(+e*h*d-e*o*f-r*a*d+i*a*f+r*o*u-i*h*u)+p*(-s*o*u-e*l*d+e*o*c+s*a*d-i*a*c+i*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],u=t[8],d=t[9],c=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],E=d*m*h-v*c*h+v*l*f-o*m*f-d*l*p+o*c*p,y=g*c*h-u*m*h-g*l*f+a*m*f+u*l*p-a*c*p,M=u*v*h-g*d*h+g*o*f-a*v*f-u*o*p+a*d*p,P=g*d*l-u*v*l-g*o*c+a*v*c+u*o*m-a*d*m,S=e*E+i*y+s*M+r*P;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/S;return t[0]=E*k,t[1]=(v*c*r-d*m*r-v*s*f+i*m*f+d*s*p-i*c*p)*k,t[2]=(o*m*r-v*l*r+v*s*h-i*m*h-o*s*p+i*l*p)*k,t[3]=(d*l*r-o*c*r-d*s*h+i*c*h+o*s*f-i*l*f)*k,t[4]=y*k,t[5]=(u*m*r-g*c*r+g*s*f-e*m*f-u*s*p+e*c*p)*k,t[6]=(g*l*r-a*m*r-g*s*h+e*m*h+a*s*p-e*l*p)*k,t[7]=(a*c*r-u*l*r+u*s*h-e*c*h-a*s*f+e*l*f)*k,t[8]=M*k,t[9]=(g*d*r-u*v*r-g*i*f+e*v*f+u*i*p-e*d*p)*k,t[10]=(a*v*r-g*o*r+g*i*h-e*v*h-a*i*p+e*o*p)*k,t[11]=(u*o*r-a*d*r-u*i*h+e*d*h+a*i*f-e*o*f)*k,t[12]=P*k,t[13]=(u*v*s-g*d*s+g*i*c-e*v*c-u*i*m+e*d*m)*k,t[14]=(g*o*s-a*v*s-g*i*l+e*v*l+a*i*m-e*o*m)*k,t[15]=(a*d*s-u*o*s+u*i*l-e*d*l-a*i*c+e*o*c)*k,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,h=r*a,u=r*o;return this.set(h*a+i,h*o-s*l,h*l+s*o,0,h*o+s*l,u*o+i,u*l-s*a,0,h*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,h=r+r,u=a+a,d=o+o,c=r*h,f=r*u,g=r*d,v=a*u,m=a*d,p=o*d,E=l*h,y=l*u,M=l*d,P=i.x,S=i.y,k=i.z;return s[0]=(1-(v+p))*P,s[1]=(f+M)*P,s[2]=(g-y)*P,s[3]=0,s[4]=(f-M)*S,s[5]=(1-(c+p))*S,s[6]=(m+E)*S,s[7]=0,s[8]=(g+y)*k,s[9]=(m-E)*k,s[10]=(1-(c+v))*k,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=Zi.set(s[0],s[1],s[2]).length();const a=Zi.set(s[4],s[5],s[6]).length(),o=Zi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],mn.copy(this);const h=1/r,u=1/a,d=1/o;return mn.elements[0]*=h,mn.elements[1]*=h,mn.elements[2]*=h,mn.elements[4]*=u,mn.elements[5]*=u,mn.elements[6]*=u,mn.elements[8]*=d,mn.elements[9]*=d,mn.elements[10]*=d,e.setFromRotationMatrix(mn),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=Yn){const l=this.elements,h=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),c=(i+s)/(i-s);let f,g;if(o===Yn)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===ha)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=c,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Yn){const l=this.elements,h=1/(e-t),u=1/(i-s),d=1/(a-r),c=(e+t)*h,f=(i+s)*u;let g,v;if(o===Yn)g=(a+r)*d,v=-2*d;else if(o===ha)g=r*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-c,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Zi=new J,mn=new he,ip=new J(0,0,0),sp=new J(1,1,1),si=new J,Er=new J,nn=new J,zc=new he,Ic=new Bi;class Rn{constructor(t=0,e=0,i=0,s=Rn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],u=s[9],d=s[2],c=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(c,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Fe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Fe(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Fe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(c,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(c,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return zc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ic.setFromEuler(this),this.setFromQuaternion(Ic,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Rn.DEFAULT_ORDER="XYZ";class Jl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let rp=0;const Bc=new J,qi=new Bi,On=new he,Sr=new J,zs=new J,ap=new J,op=new Bi,Vc=new J(1,0,0),Hc=new J(0,1,0),$c=new J(0,0,1),Gc={type:"added"},lp={type:"removed"},Ji={type:"childadded",child:null},Ya={type:"childremoved",child:null};class Ue extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=Ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ue.DEFAULT_UP.clone();const t=new J,e=new Rn,i=new Bi,s=new J(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new he},normalMatrix:{value:new Wt}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=Ue.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qi.setFromAxisAngle(t,e),this.quaternion.multiply(qi),this}rotateOnWorldAxis(t,e){return qi.setFromAxisAngle(t,e),this.quaternion.premultiply(qi),this}rotateX(t){return this.rotateOnAxis(Vc,t)}rotateY(t){return this.rotateOnAxis(Hc,t)}rotateZ(t){return this.rotateOnAxis($c,t)}translateOnAxis(t,e){return Bc.copy(t).applyQuaternion(this.quaternion),this.position.add(Bc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Vc,t)}translateY(t){return this.translateOnAxis(Hc,t)}translateZ(t){return this.translateOnAxis($c,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Sr.copy(t):Sr.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(zs,Sr,this.up):On.lookAt(Sr,zs,this.up),this.quaternion.setFromRotationMatrix(On),s&&(On.extractRotation(s.matrixWorld),qi.setFromRotationMatrix(On),this.quaternion.premultiply(qi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Gc),Ji.child=t,this.dispatchEvent(Ji),Ji.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(lp),Ya.child=t,this.dispatchEvent(Ya),Ya.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),On.multiply(t.parent.matrixWorld)),t.applyMatrix4(On),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Gc),Ji.child=t,this.dispatchEvent(Ji),Ji.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,t,ap),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,op,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let h=0,u=l.length;h<u;h++){const d=l[h];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),h=a(t.textures),u=a(t.images),d=a(t.shapes),c=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),c.length>0&&(i.skeletons=c),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const l=[];for(const h in o){const u=o[h];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}Ue.DEFAULT_UP=new J(0,1,0);Ue.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const gn=new J,Fn=new J,Ka=new J,zn=new J,Qi=new J,ts=new J,Wc=new J,Za=new J,qa=new J,Ja=new J,Qa=new we,to=new we,eo=new we;class hn{constructor(t=new J,e=new J,i=new J){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),gn.subVectors(t,e),s.cross(gn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){gn.subVectors(s,e),Fn.subVectors(i,e),Ka.subVectors(t,e);const a=gn.dot(gn),o=gn.dot(Fn),l=gn.dot(Ka),h=Fn.dot(Fn),u=Fn.dot(Ka),d=a*h-o*o;if(d===0)return r.set(0,0,0),null;const c=1/d,f=(h*l-o*u)*c,g=(a*u-o*l)*c;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,zn)===null?!1:zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,zn.x),l.addScaledVector(a,zn.y),l.addScaledVector(o,zn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Qa.setScalar(0),to.setScalar(0),eo.setScalar(0),Qa.fromBufferAttribute(t,e),to.fromBufferAttribute(t,i),eo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Qa,r.x),a.addScaledVector(to,r.y),a.addScaledVector(eo,r.z),a}static isFrontFacing(t,e,i,s){return gn.subVectors(i,e),Fn.subVectors(t,e),gn.cross(Fn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gn.subVectors(this.c,this.b),Fn.subVectors(this.a,this.b),gn.cross(Fn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return hn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return hn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return hn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return hn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return hn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let a,o;Qi.subVectors(s,i),ts.subVectors(r,i),Za.subVectors(t,i);const l=Qi.dot(Za),h=ts.dot(Za);if(l<=0&&h<=0)return e.copy(i);qa.subVectors(t,s);const u=Qi.dot(qa),d=ts.dot(qa);if(u>=0&&d<=u)return e.copy(s);const c=l*d-u*h;if(c<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(i).addScaledVector(Qi,a);Ja.subVectors(t,r);const f=Qi.dot(Ja),g=ts.dot(Ja);if(g>=0&&f<=g)return e.copy(r);const v=f*h-l*g;if(v<=0&&h>=0&&g<=0)return o=h/(h-g),e.copy(i).addScaledVector(ts,o);const m=u*g-f*d;if(m<=0&&d-u>=0&&f-g>=0)return Wc.subVectors(r,s),o=(d-u)/(d-u+(f-g)),e.copy(s).addScaledVector(Wc,o);const p=1/(m+v+c);return a=v*p,o=c*p,e.copy(i).addScaledVector(Qi,a).addScaledVector(ts,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const ju={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},wr={h:0,s:0,l:0};function no(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class ee{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=te.workingColorSpace){return this.r=t,this.g=e,this.b=i,te.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=te.workingColorSpace){if(t=Wf(t,1),e=Fe(e,0,1),i=Fe(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=no(a,r,t+1/3),this.g=no(a,r,t),this.b=no(a,r,t-1/3)}return te.toWorkingColorSpace(this,s),this}setStyle(t,e=rn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){const i=ju[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qn(t.r),this.g=qn(t.g),this.b=qn(t.b),this}copyLinearToSRGB(t){return this.r=_s(t.r),this.g=_s(t.g),this.b=_s(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return te.fromWorkingColorSpace(Be.copy(this),t),Math.round(Fe(Be.r*255,0,255))*65536+Math.round(Fe(Be.g*255,0,255))*256+Math.round(Fe(Be.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.fromWorkingColorSpace(Be.copy(this),e);const i=Be.r,s=Be.g,r=Be.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,h;const u=(o+a)/2;if(o===a)l=0,h=0;else{const d=a-o;switch(h=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=h,t.l=u,t}getRGB(t,e=te.workingColorSpace){return te.fromWorkingColorSpace(Be.copy(this),e),t.r=Be.r,t.g=Be.g,t.b=Be.b,t}getStyle(t=rn){te.fromWorkingColorSpace(Be.copy(this),t);const e=Be.r,i=Be.g,s=Be.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ri),this.setHSL(ri.h+t,ri.s+e,ri.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ri),t.getHSL(wr);const i=Ia(ri.h,wr.h,e),s=Ia(ri.s,wr.s,e),r=Ia(ri.l,wr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Be=new ee;ee.NAMES=ju;let cp=0;class ks extends $i{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=Ps(),this.name="",this.blending=gs,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zo,this.blendDst=Io,this.blendEquation=Ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wi,this.stencilZFail=Wi,this.stencilZPass=Wi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==gs&&(i.blending=this.blending),this.side!==mi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==zo&&(i.blendSrc=this.blendSrc),this.blendDst!==Io&&(i.blendDst=this.blendDst),this.blendEquation!==Ri&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==xs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Cc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Wi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Wi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Wi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ql extends ks{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=Ru,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Te=new J,Tr=new bt;class bn{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Pc,this.updateRanges=[],this.gpuType=jn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Tr.fromBufferAttribute(this,e),Tr.applyMatrix3(t),this.setXY(e,Tr.x,Tr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ns(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=qe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ns(e,this.array)),e}setX(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ns(e,this.array)),e}setY(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ns(e,this.array)),e}setZ(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ns(e,this.array)),e}setW(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),i=qe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),i=qe(i,this.array),s=qe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),i=qe(i,this.array),s=qe(s,this.array),r=qe(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Pc&&(t.usage=this.usage),t}}class Yu extends bn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Ku extends bn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Ne extends bn{constructor(t,e,i){super(new Float32Array(t),e,i)}}let hp=0;const cn=new he,io=new Ue,es=new J,sn=new Rs,Is=new Rs,ke=new J;class He extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=Ps(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Gu(t)?Ku:Yu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Wt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return cn.makeRotationFromQuaternion(t),this.applyMatrix4(cn),this}rotateX(t){return cn.makeRotationX(t),this.applyMatrix4(cn),this}rotateY(t){return cn.makeRotationY(t),this.applyMatrix4(cn),this}rotateZ(t){return cn.makeRotationZ(t),this.applyMatrix4(cn),this}translate(t,e,i){return cn.makeTranslation(t,e,i),this.applyMatrix4(cn),this}scale(t,e,i){return cn.makeScale(t,e,i),this.applyMatrix4(cn),this}lookAt(t){return io.lookAt(t),io.updateMatrix(),this.applyMatrix4(io.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(es).negate(),this.translate(es.x,es.y,es.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ne(i,3))}else{for(let i=0,s=e.count;i<s;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];sn.setFromBufferAttribute(r),this.morphTargetsRelative?(ke.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(ke),ke.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(ke)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pa);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(t){const i=this.boundingSphere.center;if(sn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Is.setFromBufferAttribute(o),this.morphTargetsRelative?(ke.addVectors(sn.min,Is.min),sn.expandByPoint(ke),ke.addVectors(sn.max,Is.max),sn.expandByPoint(ke)):(sn.expandByPoint(Is.min),sn.expandByPoint(Is.max))}sn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)ke.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ke));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let h=0,u=o.count;h<u;h++)ke.fromBufferAttribute(o,h),l&&(es.fromBufferAttribute(t,h),ke.add(es)),s=Math.max(s,i.distanceToSquared(ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new bn(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let T=0;T<i.count;T++)o[T]=new J,l[T]=new J;const h=new J,u=new J,d=new J,c=new bt,f=new bt,g=new bt,v=new J,m=new J;function p(T,x,_){h.fromBufferAttribute(i,T),u.fromBufferAttribute(i,x),d.fromBufferAttribute(i,_),c.fromBufferAttribute(r,T),f.fromBufferAttribute(r,x),g.fromBufferAttribute(r,_),u.sub(h),d.sub(h),f.sub(c),g.sub(c);const A=1/(f.x*g.y-g.x*f.y);isFinite(A)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(A),m.copy(d).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(A),o[T].add(v),o[x].add(v),o[_].add(v),l[T].add(m),l[x].add(m),l[_].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let T=0,x=E.length;T<x;++T){const _=E[T],A=_.start,C=_.count;for(let w=A,L=A+C;w<L;w+=3)p(t.getX(w+0),t.getX(w+1),t.getX(w+2))}const y=new J,M=new J,P=new J,S=new J;function k(T){P.fromBufferAttribute(s,T),S.copy(P);const x=o[T];y.copy(x),y.sub(P.multiplyScalar(P.dot(x))).normalize(),M.crossVectors(S,x);const A=M.dot(l[T])<0?-1:1;a.setXYZW(T,y.x,y.y,y.z,A)}for(let T=0,x=E.length;T<x;++T){const _=E[T],A=_.start,C=_.count;for(let w=A,L=A+C;w<L;w+=3)k(t.getX(w+0)),k(t.getX(w+1)),k(t.getX(w+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new bn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let c=0,f=i.count;c<f;c++)i.setXYZ(c,0,0,0);const s=new J,r=new J,a=new J,o=new J,l=new J,h=new J,u=new J,d=new J;if(t)for(let c=0,f=t.count;c<f;c+=3){const g=t.getX(c+0),v=t.getX(c+1),m=t.getX(c+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),h.fromBufferAttribute(i,m),o.add(u),l.add(u),h.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,h.x,h.y,h.z)}else for(let c=0,f=e.count;c<f;c+=3)s.fromBufferAttribute(e,c+0),r.fromBufferAttribute(e,c+1),a.fromBufferAttribute(e,c+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),i.setXYZ(c+0,u.x,u.y,u.z),i.setXYZ(c+1,u.x,u.y,u.z),i.setXYZ(c+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ke.fromBufferAttribute(t,e),ke.normalize(),t.setXYZ(e,ke.x,ke.y,ke.z)}toNonIndexed(){function t(o,l){const h=o.array,u=o.itemSize,d=o.normalized,c=new h.constructor(l.length*u);let f=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*u;for(let p=0;p<u;p++)c[g++]=h[f++]}return new bn(c,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new He,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],h=t(l,i);e.setAttribute(o,h)}const r=this.morphAttributes;for(const o in r){const l=[],h=r[o];for(let u=0,d=h.length;u<d;u++){const c=h[u],f=t(c,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const h=i[l];t.data.attributes[l]=h.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const h=this.morphAttributes[l],u=[];for(let d=0,c=h.length;d<c;d++){const f=h[d];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const s=t.attributes;for(const h in s){const u=s[h];this.setAttribute(h,u.clone(e))}const r=t.morphAttributes;for(const h in r){const u=[],d=r[h];for(let c=0,f=d.length;c<f;c++)u.push(d[c].clone(e));this.morphAttributes[h]=u}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let h=0,u=a.length;h<u;h++){const d=a[h];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Xc=new he,yi=new Ra,Ar=new Pa,jc=new J,Cr=new J,Pr=new J,Rr=new J,so=new J,kr=new J,Yc=new J,Lr=new J;class Me extends Ue{constructor(t=new He,e=new Ql){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){kr.set(0,0,0);for(let l=0,h=r.length;l<h;l++){const u=o[l],d=r[l];u!==0&&(so.fromBufferAttribute(d,t),a?kr.addScaledVector(so,u):kr.addScaledVector(so.sub(e),u))}e.add(kr)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ar.copy(i.boundingSphere),Ar.applyMatrix4(r),yi.copy(t.ray).recast(t.near),!(Ar.containsPoint(yi.origin)===!1&&(yi.intersectSphere(Ar,jc)===null||yi.origin.distanceToSquared(jc)>(t.far-t.near)**2))&&(Xc.copy(r).invert(),yi.copy(t.ray).applyMatrix4(Xc),!(i.boundingBox!==null&&yi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,yi)))}_computeIntersections(t,e,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,c=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=c.length;g<v;g++){const m=c[g],p=a[m.materialIndex],E=Math.max(m.start,f.start),y=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=E,P=y;M<P;M+=3){const S=o.getX(M),k=o.getX(M+1),T=o.getX(M+2);s=Dr(this,p,t,i,h,u,d,S,k,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const E=o.getX(m),y=o.getX(m+1),M=o.getX(m+2);s=Dr(this,a,t,i,h,u,d,E,y,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=c.length;g<v;g++){const m=c[g],p=a[m.materialIndex],E=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=E,P=y;M<P;M+=3){const S=M,k=M+1,T=M+2;s=Dr(this,p,t,i,h,u,d,S,k,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const E=m,y=m+1,M=m+2;s=Dr(this,a,t,i,h,u,d,E,y,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function up(n,t,e,i,s,r,a,o){let l;if(t.side===tn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===mi,o),l===null)return null;Lr.copy(o),Lr.applyMatrix4(n.matrixWorld);const h=e.ray.origin.distanceTo(Lr);return h<e.near||h>e.far?null:{distance:h,point:Lr.clone(),object:n}}function Dr(n,t,e,i,s,r,a,o,l,h){n.getVertexPosition(o,Cr),n.getVertexPosition(l,Pr),n.getVertexPosition(h,Rr);const u=up(n,t,e,i,Cr,Pr,Rr,Yc);if(u){const d=new J;hn.getBarycoord(Yc,Cr,Pr,Rr,d),s&&(u.uv=hn.getInterpolatedAttribute(s,o,l,h,d,new bt)),r&&(u.uv1=hn.getInterpolatedAttribute(r,o,l,h,d,new bt)),a&&(u.normal=hn.getInterpolatedAttribute(a,o,l,h,d,new J),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const c={a:o,b:l,c:h,normal:new J,materialIndex:0};hn.getNormal(Cr,Pr,Rr,c.normal),u.face=c,u.barycoord=d}return u}class En extends He{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],h=[],u=[],d=[];let c=0,f=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ne(h,3)),this.setAttribute("normal",new Ne(u,3)),this.setAttribute("uv",new Ne(d,2));function g(v,m,p,E,y,M,P,S,k,T,x){const _=M/k,A=P/T,C=M/2,w=P/2,L=S/2,R=k+1,b=T+1;let O=0,U=0;const H=new J;for(let $=0;$<b;$++){const W=$*A-w;for(let Z=0;Z<R;Z++){const it=Z*_-C;H[v]=it*E,H[m]=W*y,H[p]=L,h.push(H.x,H.y,H.z),H[v]=0,H[m]=0,H[p]=S>0?1:-1,u.push(H.x,H.y,H.z),d.push(Z/k),d.push(1-$/T),O+=1}}for(let $=0;$<T;$++)for(let W=0;W<k;W++){const Z=c+W+R*$,it=c+W+R*($+1),I=c+(W+1)+R*($+1),V=c+(W+1)+R*$;l.push(Z,it,V),l.push(it,I,V),U+=6}o.addGroup(f,U,x),f+=U,c+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new En(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ss(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function $e(n){const t={};for(let e=0;e<n.length;e++){const i=Ss(n[e]);for(const s in i)t[s]=i[s]}return t}function dp(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Zu(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}const fp={clone:Ss,merge:$e};var pp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class gi extends ks{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pp,this.fragmentShader=mp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ss(t.uniforms),this.uniformsGroups=dp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class qu extends Ue{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=Yn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ai=new J,Kc=new bt,Zc=new bt;class an extends qu{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=bl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(qs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return bl*2*Math.atan(Math.tan(qs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ai.x,ai.y).multiplyScalar(-t/ai.z),ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ai.x,ai.y).multiplyScalar(-t/ai.z)}getViewSize(t,e){return this.getViewBounds(t,Kc,Zc),e.subVectors(Zc,Kc)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(qs*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/h,s*=a.width/l,i*=a.height/h}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ns=-90,is=1;class gp extends Ue{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new an(ns,is,t,e);s.layers=this.layers,this.add(s);const r=new an(ns,is,t,e);r.layers=this.layers,this.add(r);const a=new an(ns,is,t,e);a.layers=this.layers,this.add(a);const o=new an(ns,is,t,e);o.layers=this.layers,this.add(o);const l=new an(ns,is,t,e);l.layers=this.layers,this.add(l);const h=new an(ns,is,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(const h of e)this.remove(h);if(t===Yn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ha)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,h,u]=this.children,d=t.getRenderTarget(),c=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,h),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(d,c,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Ju extends Ye{constructor(t,e,i,s,r,a,o,l,h,u){t=t!==void 0?t:[],e=e!==void 0?e:ys,super(t,e,i,s,r,a,o,l,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class vp extends Ii{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ju(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:An}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new En(5,5,5),r=new gi({name:"CubemapFromEquirect",uniforms:Ss(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:tn,blending:di});r.uniforms.tEquirect.value=e;const a=new Me(s,r),o=e.minFilter;return e.minFilter===Di&&(e.minFilter=An),new gp(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}}const ro=new J,_p=new J,xp=new Wt;class ci{constructor(t=new J(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=ro.subVectors(i,e).cross(_p.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(ro),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||xp.getNormalMatrix(t),s=this.coplanarPoint(ro).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Mi=new Pa,Ur=new J;class tc{constructor(t=new ci,e=new ci,i=new ci,s=new ci,r=new ci,a=new ci){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Yn){const i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],h=s[4],u=s[5],d=s[6],c=s[7],f=s[8],g=s[9],v=s[10],m=s[11],p=s[12],E=s[13],y=s[14],M=s[15];if(i[0].setComponents(l-r,c-h,m-f,M-p).normalize(),i[1].setComponents(l+r,c+h,m+f,M+p).normalize(),i[2].setComponents(l+a,c+u,m+g,M+E).normalize(),i[3].setComponents(l-a,c-u,m-g,M-E).normalize(),i[4].setComponents(l-o,c-d,m-v,M-y).normalize(),e===Yn)i[5].setComponents(l+o,c+d,m+v,M+y).normalize();else if(e===ha)i[5].setComponents(o,d,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Mi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Mi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Mi)}intersectsSprite(t){return Mi.center.set(0,0,0),Mi.radius=.7071067811865476,Mi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Mi)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Ur.x=s.normal.x>0?t.max.x:t.min.x,Ur.y=s.normal.y>0?t.max.y:t.min.y,Ur.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ur)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Qu(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function yp(n){const t=new WeakMap;function e(o,l){const h=o.array,u=o.usage,d=h.byteLength,c=n.createBuffer();n.bindBuffer(l,c),n.bufferData(l,h,u),o.onUploadCallback();let f;if(h instanceof Float32Array)f=n.FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=n.SHORT;else if(h instanceof Uint32Array)f=n.UNSIGNED_INT;else if(h instanceof Int32Array)f=n.INT;else if(h instanceof Int8Array)f=n.BYTE;else if(h instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:c,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,h){const u=l.array,d=l.updateRanges;if(n.bindBuffer(h,o),d.length===0)n.bufferSubData(h,0,u);else{d.sort((f,g)=>f.start-g.start);let c=0;for(let f=1;f<d.length;f++){const g=d[c],v=d[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++c,d[c]=v)}d.length=c+1;for(let f=0,g=d.length;f<g;f++){const v=d[f];n.bufferSubData(h,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const h=t.get(o);if(h===void 0)t.set(o,e(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,o,l),h.version=o.version}}return{get:s,remove:r,update:a}}class ka extends He{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),h=o+1,u=l+1,d=t/o,c=e/l,f=[],g=[],v=[],m=[];for(let p=0;p<u;p++){const E=p*c-a;for(let y=0;y<h;y++){const M=y*d-r;g.push(M,-E,0),v.push(0,0,1),m.push(y/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let E=0;E<o;E++){const y=E+h*p,M=E+h*(p+1),P=E+1+h*(p+1),S=E+1+h*p;f.push(y,M,S),f.push(M,P,S)}this.setIndex(f),this.setAttribute("position",new Ne(g,3)),this.setAttribute("normal",new Ne(v,3)),this.setAttribute("uv",new Ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ka(t.width,t.height,t.widthSegments,t.heightSegments)}}var Mp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Ep=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ap=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Cp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Rp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Up=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Np=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Op=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Hp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$p=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Gp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Wp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Xp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,jp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,tm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,em=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,nm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,im=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,sm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,am=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,om=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,cm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,um=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,fm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,pm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_m=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,xm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,ym=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Mm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,bm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Em=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Am=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Rm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,km=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Um=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Nm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Om=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Fm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Im=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$m=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Gm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ym=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Km=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Zm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,t0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,e0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,n0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,i0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,s0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,r0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,a0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,o0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,l0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,c0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,h0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,u0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,d0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,f0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,p0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,m0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,g0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,v0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,_0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,x0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const y0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,M0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,A0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,C0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,P0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,R0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,k0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,D0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,U0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,N0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,O0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,F0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,z0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,I0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,B0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,V0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,H0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,G0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,W0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,X0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,j0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Y0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,K0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Z0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,q0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,J0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Q0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Yt={alphahash_fragment:Mp,alphahash_pars_fragment:bp,alphamap_fragment:Ep,alphamap_pars_fragment:Sp,alphatest_fragment:wp,alphatest_pars_fragment:Tp,aomap_fragment:Ap,aomap_pars_fragment:Cp,batching_pars_vertex:Pp,batching_vertex:Rp,begin_vertex:kp,beginnormal_vertex:Lp,bsdfs:Dp,iridescence_fragment:Up,bumpmap_pars_fragment:Np,clipping_planes_fragment:Op,clipping_planes_pars_fragment:Fp,clipping_planes_pars_vertex:zp,clipping_planes_vertex:Ip,color_fragment:Bp,color_pars_fragment:Vp,color_pars_vertex:Hp,color_vertex:$p,common:Gp,cube_uv_reflection_fragment:Wp,defaultnormal_vertex:Xp,displacementmap_pars_vertex:jp,displacementmap_vertex:Yp,emissivemap_fragment:Kp,emissivemap_pars_fragment:Zp,colorspace_fragment:qp,colorspace_pars_fragment:Jp,envmap_fragment:Qp,envmap_common_pars_fragment:tm,envmap_pars_fragment:em,envmap_pars_vertex:nm,envmap_physical_pars_fragment:fm,envmap_vertex:im,fog_vertex:sm,fog_pars_vertex:rm,fog_fragment:am,fog_pars_fragment:om,gradientmap_pars_fragment:lm,lightmap_pars_fragment:cm,lights_lambert_fragment:hm,lights_lambert_pars_fragment:um,lights_pars_begin:dm,lights_toon_fragment:pm,lights_toon_pars_fragment:mm,lights_phong_fragment:gm,lights_phong_pars_fragment:vm,lights_physical_fragment:_m,lights_physical_pars_fragment:xm,lights_fragment_begin:ym,lights_fragment_maps:Mm,lights_fragment_end:bm,logdepthbuf_fragment:Em,logdepthbuf_pars_fragment:Sm,logdepthbuf_pars_vertex:wm,logdepthbuf_vertex:Tm,map_fragment:Am,map_pars_fragment:Cm,map_particle_fragment:Pm,map_particle_pars_fragment:Rm,metalnessmap_fragment:km,metalnessmap_pars_fragment:Lm,morphinstance_vertex:Dm,morphcolor_vertex:Um,morphnormal_vertex:Nm,morphtarget_pars_vertex:Om,morphtarget_vertex:Fm,normal_fragment_begin:zm,normal_fragment_maps:Im,normal_pars_fragment:Bm,normal_pars_vertex:Vm,normal_vertex:Hm,normalmap_pars_fragment:$m,clearcoat_normal_fragment_begin:Gm,clearcoat_normal_fragment_maps:Wm,clearcoat_pars_fragment:Xm,iridescence_pars_fragment:jm,opaque_fragment:Ym,packing:Km,premultiplied_alpha_fragment:Zm,project_vertex:qm,dithering_fragment:Jm,dithering_pars_fragment:Qm,roughnessmap_fragment:t0,roughnessmap_pars_fragment:e0,shadowmap_pars_fragment:n0,shadowmap_pars_vertex:i0,shadowmap_vertex:s0,shadowmask_pars_fragment:r0,skinbase_vertex:a0,skinning_pars_vertex:o0,skinning_vertex:l0,skinnormal_vertex:c0,specularmap_fragment:h0,specularmap_pars_fragment:u0,tonemapping_fragment:d0,tonemapping_pars_fragment:f0,transmission_fragment:p0,transmission_pars_fragment:m0,uv_pars_fragment:g0,uv_pars_vertex:v0,uv_vertex:_0,worldpos_vertex:x0,background_vert:y0,background_frag:M0,backgroundCube_vert:b0,backgroundCube_frag:E0,cube_vert:S0,cube_frag:w0,depth_vert:T0,depth_frag:A0,distanceRGBA_vert:C0,distanceRGBA_frag:P0,equirect_vert:R0,equirect_frag:k0,linedashed_vert:L0,linedashed_frag:D0,meshbasic_vert:U0,meshbasic_frag:N0,meshlambert_vert:O0,meshlambert_frag:F0,meshmatcap_vert:z0,meshmatcap_frag:I0,meshnormal_vert:B0,meshnormal_frag:V0,meshphong_vert:H0,meshphong_frag:$0,meshphysical_vert:G0,meshphysical_frag:W0,meshtoon_vert:X0,meshtoon_frag:j0,points_vert:Y0,points_frag:K0,shadow_vert:Z0,shadow_frag:q0,sprite_vert:J0,sprite_frag:Q0},Tt={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},wn={basic:{uniforms:$e([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:$e([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new ee(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:$e([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:$e([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:$e([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new ee(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:$e([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:$e([Tt.points,Tt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:$e([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:$e([Tt.common,Tt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:$e([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:$e([Tt.sprite,Tt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:$e([Tt.common,Tt.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:$e([Tt.lights,Tt.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};wn.physical={uniforms:$e([wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};const Nr={r:0,b:0,g:0},bi=new Rn,tg=new he;function eg(n,t,e,i,s,r,a){const o=new ee(0);let l=r===!0?0:1,h,u,d=null,c=0,f=null;function g(E){let y=E.isScene===!0?E.background:null;return y&&y.isTexture&&(y=(E.backgroundBlurriness>0?e:t).get(y)),y}function v(E){let y=!1;const M=g(E);M===null?p(o,l):M&&M.isColor&&(p(M,1),y=!0);const P=n.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(E,y){const M=g(y);M&&(M.isCubeTexture||M.mapping===Aa)?(u===void 0&&(u=new Me(new En(1,1,1),new gi({name:"BackgroundCubeMaterial",uniforms:Ss(wn.backgroundCube.uniforms),vertexShader:wn.backgroundCube.vertexShader,fragmentShader:wn.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(P,S,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),bi.copy(y.backgroundRotation),bi.x*=-1,bi.y*=-1,bi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(bi.y*=-1,bi.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(tg.makeRotationFromEuler(bi)),u.material.toneMapped=te.getTransfer(M.colorSpace)!==ue,(d!==M||c!==M.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,d=M,c=M.version,f=n.toneMapping),u.layers.enableAll(),E.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(h===void 0&&(h=new Me(new ka(2,2),new gi({name:"BackgroundMaterial",uniforms:Ss(wn.background.uniforms),vertexShader:wn.background.vertexShader,fragmentShader:wn.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=M,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.toneMapped=te.getTransfer(M.colorSpace)!==ue,M.matrixAutoUpdate===!0&&M.updateMatrix(),h.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||c!==M.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,d=M,c=M.version,f=n.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null))}function p(E,y){E.getRGB(Nr,Zu(n)),i.buffers.color.setClear(Nr.r,Nr.g,Nr.b,y,a)}return{getClearColor:function(){return o},setClearColor:function(E,y=1){o.set(E),l=y,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,p(o,l)},render:v,addToRenderList:m}}function ng(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=c(null);let r=s,a=!1;function o(_,A,C,w,L){let R=!1;const b=d(w,C,A);r!==b&&(r=b,h(r.object)),R=f(_,w,C,L),R&&g(_,w,C,L),L!==null&&t.update(L,n.ELEMENT_ARRAY_BUFFER),(R||a)&&(a=!1,M(_,A,C,w),L!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return n.createVertexArray()}function h(_){return n.bindVertexArray(_)}function u(_){return n.deleteVertexArray(_)}function d(_,A,C){const w=C.wireframe===!0;let L=i[_.id];L===void 0&&(L={},i[_.id]=L);let R=L[A.id];R===void 0&&(R={},L[A.id]=R);let b=R[w];return b===void 0&&(b=c(l()),R[w]=b),b}function c(_){const A=[],C=[],w=[];for(let L=0;L<e;L++)A[L]=0,C[L]=0,w[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:C,attributeDivisors:w,object:_,attributes:{},index:null}}function f(_,A,C,w){const L=r.attributes,R=A.attributes;let b=0;const O=C.getAttributes();for(const U in O)if(O[U].location>=0){const $=L[U];let W=R[U];if(W===void 0&&(U==="instanceMatrix"&&_.instanceMatrix&&(W=_.instanceMatrix),U==="instanceColor"&&_.instanceColor&&(W=_.instanceColor)),$===void 0||$.attribute!==W||W&&$.data!==W.data)return!0;b++}return r.attributesNum!==b||r.index!==w}function g(_,A,C,w){const L={},R=A.attributes;let b=0;const O=C.getAttributes();for(const U in O)if(O[U].location>=0){let $=R[U];$===void 0&&(U==="instanceMatrix"&&_.instanceMatrix&&($=_.instanceMatrix),U==="instanceColor"&&_.instanceColor&&($=_.instanceColor));const W={};W.attribute=$,$&&$.data&&(W.data=$.data),L[U]=W,b++}r.attributes=L,r.attributesNum=b,r.index=w}function v(){const _=r.newAttributes;for(let A=0,C=_.length;A<C;A++)_[A]=0}function m(_){p(_,0)}function p(_,A){const C=r.newAttributes,w=r.enabledAttributes,L=r.attributeDivisors;C[_]=1,w[_]===0&&(n.enableVertexAttribArray(_),w[_]=1),L[_]!==A&&(n.vertexAttribDivisor(_,A),L[_]=A)}function E(){const _=r.newAttributes,A=r.enabledAttributes;for(let C=0,w=A.length;C<w;C++)A[C]!==_[C]&&(n.disableVertexAttribArray(C),A[C]=0)}function y(_,A,C,w,L,R,b){b===!0?n.vertexAttribIPointer(_,A,C,L,R):n.vertexAttribPointer(_,A,C,w,L,R)}function M(_,A,C,w){v();const L=w.attributes,R=C.getAttributes(),b=A.defaultAttributeValues;for(const O in R){const U=R[O];if(U.location>=0){let H=L[O];if(H===void 0&&(O==="instanceMatrix"&&_.instanceMatrix&&(H=_.instanceMatrix),O==="instanceColor"&&_.instanceColor&&(H=_.instanceColor)),H!==void 0){const $=H.normalized,W=H.itemSize,Z=t.get(H);if(Z===void 0)continue;const it=Z.buffer,I=Z.type,V=Z.bytesPerElement,q=I===n.INT||I===n.UNSIGNED_INT||H.gpuType===Xl;if(H.isInterleavedBufferAttribute){const N=H.data,G=N.stride,j=H.offset;if(N.isInstancedInterleavedBuffer){for(let Y=0;Y<U.locationSize;Y++)p(U.location+Y,N.meshPerAttribute);_.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let Y=0;Y<U.locationSize;Y++)m(U.location+Y);n.bindBuffer(n.ARRAY_BUFFER,it);for(let Y=0;Y<U.locationSize;Y++)y(U.location+Y,W/U.locationSize,I,$,G*V,(j+W/U.locationSize*Y)*V,q)}else{if(H.isInstancedBufferAttribute){for(let N=0;N<U.locationSize;N++)p(U.location+N,H.meshPerAttribute);_.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let N=0;N<U.locationSize;N++)m(U.location+N);n.bindBuffer(n.ARRAY_BUFFER,it);for(let N=0;N<U.locationSize;N++)y(U.location+N,W/U.locationSize,I,$,W*V,W/U.locationSize*N*V,q)}}else if(b!==void 0){const $=b[O];if($!==void 0)switch($.length){case 2:n.vertexAttrib2fv(U.location,$);break;case 3:n.vertexAttrib3fv(U.location,$);break;case 4:n.vertexAttrib4fv(U.location,$);break;default:n.vertexAttrib1fv(U.location,$)}}}}E()}function P(){T();for(const _ in i){const A=i[_];for(const C in A){const w=A[C];for(const L in w)u(w[L].object),delete w[L];delete A[C]}delete i[_]}}function S(_){if(i[_.id]===void 0)return;const A=i[_.id];for(const C in A){const w=A[C];for(const L in w)u(w[L].object),delete w[L];delete A[C]}delete i[_.id]}function k(_){for(const A in i){const C=i[A];if(C[_.id]===void 0)continue;const w=C[_.id];for(const L in w)u(w[L].object),delete w[L];delete C[_.id]}}function T(){x(),a=!0,r!==s&&(r=s,h(r.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:x,dispose:P,releaseStatesOfGeometry:S,releaseStatesOfProgram:k,initAttributes:v,enableAttribute:m,disableUnusedAttributes:E}}function ig(n,t,e){let i;function s(h){i=h}function r(h,u){n.drawArrays(i,h,u),e.update(u,i,1)}function a(h,u,d){d!==0&&(n.drawArraysInstanced(i,h,u,d),e.update(u,i,d))}function o(h,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,u,0,d);let f=0;for(let g=0;g<d;g++)f+=u[g];e.update(f,i,1)}function l(h,u,d,c){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<h.length;g++)a(h[g],u[g],c[g]);else{f.multiDrawArraysInstancedWEBGL(i,h,0,u,0,c,0,d);let g=0;for(let v=0;v<d;v++)g+=u[v]*c[v];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function sg(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const k=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(k.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(k){return!(k!==xn&&i.convert(k)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(k){const T=k===dr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(k!==Jn&&i.convert(k)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&k!==jn&&!T)}function l(k){if(k==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";k="mediump"}return k==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp";const u=l(h);u!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);const d=e.logarithmicDepthBuffer===!0,c=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:d,reverseDepthBuffer:c,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:E,maxVaryings:y,maxFragmentUniforms:M,vertexTextures:P,maxSamples:S}}function rg(n){const t=this;let e=null,i=0,s=!1,r=!1;const a=new ci,o=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,c){const f=d.length!==0||c||i!==0||s;return s=c,i=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,c){e=u(d,c,0)},this.setState=function(d,c,f){const g=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!s||g===null||g.length===0||r&&!m)r?u(null):h();else{const E=r?0:i,y=E*4;let M=p.clippingState||null;l.value=M,M=u(g,c,y,f);for(let P=0;P!==y;++P)M[P]=e[P];p.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=E}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(d,c,f,g){const v=d!==null?d.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=f+v*4,E=c.matrixWorldInverse;o.getNormalMatrix(E),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,M=f;y!==v;++y,M+=4)a.copy(d[y]).applyMatrix4(E,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function ag(n){let t=new WeakMap;function e(a,o){return o===jo?a.mapping=ys:o===Yo&&(a.mapping=Ms),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===jo||o===Yo)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const h=new vp(l.height);return h.fromEquirectangularTexture(n,a),t.set(a,h),a.addEventListener("dispose",s),e(h.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}class td extends qu{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const ds=4,qc=[.125,.215,.35,.446,.526,.582],ki=20,ao=new td,Jc=new ee;let oo=null,lo=0,co=0,ho=!1;const Pi=(1+Math.sqrt(5))/2,ss=1/Pi,Qc=[new J(-Pi,ss,0),new J(Pi,ss,0),new J(-ss,0,Pi),new J(ss,0,Pi),new J(0,Pi,-ss),new J(0,Pi,ss),new J(-1,1,-1),new J(1,1,-1),new J(-1,1,1),new J(1,1,1)];class th{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){oo=this._renderer.getRenderTarget(),lo=this._renderer.getActiveCubeFace(),co=this._renderer.getActiveMipmapLevel(),ho=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ih(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(oo,lo,co),this._renderer.xr.enabled=ho,t.scissorTest=!1,Or(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ys||t.mapping===Ms?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),oo=this._renderer.getRenderTarget(),lo=this._renderer.getActiveCubeFace(),co=this._renderer.getActiveMipmapLevel(),ho=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:An,minFilter:An,generateMipmaps:!1,type:dr,format:xn,colorSpace:Cs,depthBuffer:!1},s=eh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=eh(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=og(r)),this._blurMaterial=lg(r,t,e)}return s}_compileMaterial(t){const e=new Me(this._lodPlanes[0],t);this._renderer.compile(e,ao)}_sceneToCubeUV(t,e,i,s){const o=new an(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,c=u.toneMapping;u.getClearColor(Jc),u.toneMapping=fi,u.autoClear=!1;const f=new Ql({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),g=new Me(new En,f);let v=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,v=!0):(f.color.copy(Jc),v=!0);for(let p=0;p<6;p++){const E=p%3;E===0?(o.up.set(0,l[p],0),o.lookAt(h[p],0,0)):E===1?(o.up.set(0,0,l[p]),o.lookAt(0,h[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,h[p]));const y=this._cubeSize;Or(s,E*y,p>2?y:0,y,y),u.setRenderTarget(s),v&&u.render(g,o),u.render(t,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=c,u.autoClear=d,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===ys||t.mapping===Ms;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ih()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nh());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Me(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;Or(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,ao)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Qc[(s-r-1)%Qc.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){const l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new Me(this._lodPlanes[s],h),c=h.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ki-1),v=r/g,m=isFinite(r)?1+Math.floor(u*v):ki;m>ki&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ki}`);const p=[];let E=0;for(let k=0;k<ki;++k){const T=k/v,x=Math.exp(-T*T/2);p.push(x),k===0?E+=x:k<m&&(E+=2*x)}for(let k=0;k<p.length;k++)p[k]=p[k]/E;c.envMap.value=t.texture,c.samples.value=m,c.weights.value=p,c.latitudinal.value=a==="latitudinal",o&&(c.poleAxis.value=o);const{_lodMax:y}=this;c.dTheta.value=g,c.mipInt.value=y-i;const M=this._sizeLods[s],P=3*M*(s>y-ds?s-y+ds:0),S=4*(this._cubeSize-M);Or(e,P,S,3*M,2*M),l.setRenderTarget(e),l.render(d,ao)}}function og(n){const t=[],e=[],i=[];let s=n;const r=n-ds+1+qc.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>n-ds?l=qc[a-n+ds-1]:a===0&&(l=0),i.push(l);const h=1/(o-2),u=-h,d=1+h,c=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,g=6,v=3,m=2,p=1,E=new Float32Array(v*g*f),y=new Float32Array(m*g*f),M=new Float32Array(p*g*f);for(let S=0;S<f;S++){const k=S%3*2/3-1,T=S>2?0:-1,x=[k,T,0,k+2/3,T,0,k+2/3,T+1,0,k,T,0,k+2/3,T+1,0,k,T+1,0];E.set(x,v*g*S),y.set(c,m*g*S);const _=[S,S,S,S,S,S];M.set(_,p*g*S)}const P=new He;P.setAttribute("position",new bn(E,v)),P.setAttribute("uv",new bn(y,m)),P.setAttribute("faceIndex",new bn(M,p)),t.push(P),s>ds&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function eh(n,t,e){const i=new Ii(n,t,e);return i.texture.mapping=Aa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Or(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function lg(n,t,e){const i=new Float32Array(ki),s=new J(0,1,0);return new gi({name:"SphericalGaussianBlur",defines:{n:ki,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ec(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function nh(){return new gi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ec(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function ih(){return new gi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ec(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function ec(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function cg(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const l=o.mapping,h=l===jo||l===Yo,u=l===ys||l===Ms;if(h||u){let d=t.get(o);const c=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==c)return e===null&&(e=new th(n)),d=h?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{const f=o.image;return h&&f&&f.height>0||u&&f&&s(f)?(e===null&&(e=new th(n)),d=h?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0;const h=6;for(let u=0;u<h;u++)o[u]!==void 0&&l++;return l===h}function r(o){const l=o.target;l.removeEventListener("dispose",r);const h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function hg(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Xs("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function ug(n,t,e,i){const s={},r=new WeakMap;function a(d){const c=d.target;c.index!==null&&t.remove(c.index);for(const g in c.attributes)t.remove(c.attributes[g]);for(const g in c.morphAttributes){const v=c.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}c.removeEventListener("dispose",a),delete s[c.id];const f=r.get(c);f&&(t.remove(f),r.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,e.memory.geometries--}function o(d,c){return s[c.id]===!0||(c.addEventListener("dispose",a),s[c.id]=!0,e.memory.geometries++),c}function l(d){const c=d.attributes;for(const g in c)t.update(c[g],n.ARRAY_BUFFER);const f=d.morphAttributes;for(const g in f){const v=f[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],n.ARRAY_BUFFER)}}function h(d){const c=[],f=d.index,g=d.attributes.position;let v=0;if(f!==null){const E=f.array;v=f.version;for(let y=0,M=E.length;y<M;y+=3){const P=E[y+0],S=E[y+1],k=E[y+2];c.push(P,S,S,k,k,P)}}else if(g!==void 0){const E=g.array;v=g.version;for(let y=0,M=E.length/3-1;y<M;y+=3){const P=y+0,S=y+1,k=y+2;c.push(P,S,S,k,k,P)}}else return;const m=new(Gu(c)?Ku:Yu)(c,1);m.version=v;const p=r.get(d);p&&t.remove(p),r.set(d,m)}function u(d){const c=r.get(d);if(c){const f=d.index;f!==null&&c.version<f.version&&h(d)}else h(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:u}}function dg(n,t,e){let i;function s(c){i=c}let r,a;function o(c){r=c.type,a=c.bytesPerElement}function l(c,f){n.drawElements(i,f,r,c*a),e.update(f,i,1)}function h(c,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,c*a,g),e.update(f,i,g))}function u(c,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,c,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,i,1)}function d(c,f,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<c.length;p++)h(c[p]/a,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,c,0,v,0,g);let p=0;for(let E=0;E<g;E++)p+=f[E]*v[E];e.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function fg(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function pg(n,t,e){const i=new WeakMap,s=new we;function r(a,o,l){const h=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let c=i.get(o);if(c===void 0||c.count!==d){let x=function(){k.dispose(),i.delete(o),o.removeEventListener("dispose",x)};c!==void 0&&c.texture.dispose();const f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],E=o.morphAttributes.color||[];let y=0;f===!0&&(y=1),g===!0&&(y=2),v===!0&&(y=3);let M=o.attributes.position.count*y,P=1;M>t.maxTextureSize&&(P=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const S=new Float32Array(M*P*4*d),k=new Xu(S,M,P,d);k.type=jn,k.needsUpdate=!0;const T=y*4;for(let _=0;_<d;_++){const A=m[_],C=p[_],w=E[_],L=M*P*4*_;for(let R=0;R<A.count;R++){const b=R*T;f===!0&&(s.fromBufferAttribute(A,R),S[L+b+0]=s.x,S[L+b+1]=s.y,S[L+b+2]=s.z,S[L+b+3]=0),g===!0&&(s.fromBufferAttribute(C,R),S[L+b+4]=s.x,S[L+b+5]=s.y,S[L+b+6]=s.z,S[L+b+7]=0),v===!0&&(s.fromBufferAttribute(w,R),S[L+b+8]=s.x,S[L+b+9]=s.y,S[L+b+10]=s.z,S[L+b+11]=w.itemSize===4?s.w:1)}}c={count:d,texture:k,size:new bt(M,P)},i.set(o,c),o.addEventListener("dispose",x)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<h.length;v++)f+=h[v];const g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",h)}l.getUniforms().setValue(n,"morphTargetsTexture",c.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",c.size)}return{update:r}}function mg(n,t,e,i){let s=new WeakMap;function r(l){const h=i.render.frame,u=l.geometry,d=t.get(l,u);if(s.get(d)!==h&&(t.update(d),s.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==h&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){const c=l.skeleton;s.get(c)!==h&&(c.update(),s.set(c,h))}return d}function a(){s=new WeakMap}function o(l){const h=l.target;h.removeEventListener("dispose",o),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:a}}class ed extends Ye{constructor(t,e,i,s,r,a,o,l,h,u=vs){if(u!==vs&&u!==Es)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===vs&&(i=zi),i===void 0&&u===Es&&(i=bs),super(null,s,r,a,o,l,u,i,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Mn,this.minFilter=l!==void 0?l:Mn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const nd=new Ye,sh=new ed(1,1),id=new Xu,sd=new ep,rd=new Ju,rh=[],ah=[],oh=new Float32Array(16),lh=new Float32Array(9),ch=new Float32Array(4);function Ls(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=rh[s];if(r===void 0&&(r=new Float32Array(s),rh[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Pe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Re(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function La(n,t){let e=ah[t];e===void 0&&(e=new Int32Array(t),ah[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function gg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function vg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;n.uniform2fv(this.addr,t),Re(e,t)}}function _g(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;n.uniform3fv(this.addr,t),Re(e,t)}}function xg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;n.uniform4fv(this.addr,t),Re(e,t)}}function yg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Pe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(Pe(e,i))return;ch.set(i),n.uniformMatrix2fv(this.addr,!1,ch),Re(e,i)}}function Mg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Pe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(Pe(e,i))return;lh.set(i),n.uniformMatrix3fv(this.addr,!1,lh),Re(e,i)}}function bg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Pe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(Pe(e,i))return;oh.set(i),n.uniformMatrix4fv(this.addr,!1,oh),Re(e,i)}}function Eg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Sg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;n.uniform2iv(this.addr,t),Re(e,t)}}function wg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;n.uniform3iv(this.addr,t),Re(e,t)}}function Tg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;n.uniform4iv(this.addr,t),Re(e,t)}}function Ag(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Cg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;n.uniform2uiv(this.addr,t),Re(e,t)}}function Pg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;n.uniform3uiv(this.addr,t),Re(e,t)}}function Rg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;n.uniform4uiv(this.addr,t),Re(e,t)}}function kg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(sh.compareFunction=$u,r=sh):r=nd,e.setTexture2D(t||r,s)}function Lg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||sd,s)}function Dg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||rd,s)}function Ug(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||id,s)}function Ng(n){switch(n){case 5126:return gg;case 35664:return vg;case 35665:return _g;case 35666:return xg;case 35674:return yg;case 35675:return Mg;case 35676:return bg;case 5124:case 35670:return Eg;case 35667:case 35671:return Sg;case 35668:case 35672:return wg;case 35669:case 35673:return Tg;case 5125:return Ag;case 36294:return Cg;case 36295:return Pg;case 36296:return Rg;case 35678:case 36198:case 36298:case 36306:case 35682:return kg;case 35679:case 36299:case 36307:return Lg;case 35680:case 36300:case 36308:case 36293:return Dg;case 36289:case 36303:case 36311:case 36292:return Ug}}function Og(n,t){n.uniform1fv(this.addr,t)}function Fg(n,t){const e=Ls(t,this.size,2);n.uniform2fv(this.addr,e)}function zg(n,t){const e=Ls(t,this.size,3);n.uniform3fv(this.addr,e)}function Ig(n,t){const e=Ls(t,this.size,4);n.uniform4fv(this.addr,e)}function Bg(n,t){const e=Ls(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Vg(n,t){const e=Ls(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Hg(n,t){const e=Ls(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function $g(n,t){n.uniform1iv(this.addr,t)}function Gg(n,t){n.uniform2iv(this.addr,t)}function Wg(n,t){n.uniform3iv(this.addr,t)}function Xg(n,t){n.uniform4iv(this.addr,t)}function jg(n,t){n.uniform1uiv(this.addr,t)}function Yg(n,t){n.uniform2uiv(this.addr,t)}function Kg(n,t){n.uniform3uiv(this.addr,t)}function Zg(n,t){n.uniform4uiv(this.addr,t)}function qg(n,t,e){const i=this.cache,s=t.length,r=La(e,s);Pe(i,r)||(n.uniform1iv(this.addr,r),Re(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||nd,r[a])}function Jg(n,t,e){const i=this.cache,s=t.length,r=La(e,s);Pe(i,r)||(n.uniform1iv(this.addr,r),Re(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||sd,r[a])}function Qg(n,t,e){const i=this.cache,s=t.length,r=La(e,s);Pe(i,r)||(n.uniform1iv(this.addr,r),Re(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||rd,r[a])}function t1(n,t,e){const i=this.cache,s=t.length,r=La(e,s);Pe(i,r)||(n.uniform1iv(this.addr,r),Re(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||id,r[a])}function e1(n){switch(n){case 5126:return Og;case 35664:return Fg;case 35665:return zg;case 35666:return Ig;case 35674:return Bg;case 35675:return Vg;case 35676:return Hg;case 5124:case 35670:return $g;case 35667:case 35671:return Gg;case 35668:case 35672:return Wg;case 35669:case 35673:return Xg;case 5125:return jg;case 36294:return Yg;case 36295:return Kg;case 36296:return Zg;case 35678:case 36198:case 36298:case 36306:case 35682:return qg;case 35679:case 36299:case 36307:return Jg;case 35680:case 36300:case 36308:case 36293:return Qg;case 36289:case 36303:case 36311:case 36292:return t1}}class n1{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Ng(e.type)}}class i1{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=e1(e.type)}}class s1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],i)}}}const uo=/(\w+)(\])?(\[|\.)?/g;function hh(n,t){n.seq.push(t),n.map[t.id]=t}function r1(n,t,e){const i=n.name,s=i.length;for(uo.lastIndex=0;;){const r=uo.exec(i),a=uo.lastIndex;let o=r[1];const l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){hh(e,h===void 0?new n1(o,n,t):new i1(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new s1(o),hh(e,d)),e=d}}}class aa{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);r1(r,a,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&i.push(a)}return i}}function uh(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const a1=37297;let o1=0;function l1(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const dh=new Wt;function c1(n){te._getMatrix(dh,te.workingColorSpace,n);const t=`mat3( ${dh.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(n)){case Ca:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function fh(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+l1(n.getShaderSource(t),a)}else return s}function h1(n,t){const e=c1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function u1(n,t){let e;switch(t){case Af:e="Linear";break;case Cf:e="Reinhard";break;case Pf:e="Cineon";break;case Rf:e="ACESFilmic";break;case Lf:e="AgX";break;case Df:e="Neutral";break;case kf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Fr=new J;function d1(){te.getLuminanceCoefficients(Fr);const n=Fr.x.toFixed(4),t=Fr.y.toFixed(4),e=Fr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function f1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(js).join(`
`)}function p1(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function m1(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function js(n){return n!==""}function ph(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function mh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const g1=/^[ \t]*#include +<([\w\d./]+)>/gm;function El(n){return n.replace(g1,_1)}const v1=new Map;function _1(n,t){let e=Yt[t];if(e===void 0){const i=v1.get(t);if(i!==void 0)e=Yt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return El(e)}const x1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gh(n){return n.replace(x1,y1)}function y1(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vh(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function M1(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Pu?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===af?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Hn&&(t="SHADOWMAP_TYPE_VSM"),t}function b1(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ys:case Ms:t="ENVMAP_TYPE_CUBE";break;case Aa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function E1(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Ms:t="ENVMAP_MODE_REFRACTION";break}return t}function S1(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ru:t="ENVMAP_BLENDING_MULTIPLY";break;case wf:t="ENVMAP_BLENDING_MIX";break;case Tf:t="ENVMAP_BLENDING_ADD";break}return t}function w1(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function T1(n,t,e,i){const s=n.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=M1(e),h=b1(e),u=E1(e),d=S1(e),c=w1(e),f=f1(e),g=p1(r),v=s.createProgram();let m,p,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(js).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(js).join(`
`),p.length>0&&(p+=`
`)):(m=[vh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(js).join(`
`),p=[vh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",c?"#define CUBEUV_TEXEL_WIDTH "+c.texelWidth:"",c?"#define CUBEUV_TEXEL_HEIGHT "+c.texelHeight:"",c?"#define CUBEUV_MAX_MIP "+c.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fi?"#define TONE_MAPPING":"",e.toneMapping!==fi?Yt.tonemapping_pars_fragment:"",e.toneMapping!==fi?u1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,h1("linearToOutputTexel",e.outputColorSpace),d1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(js).join(`
`)),a=El(a),a=ph(a,e),a=mh(a,e),o=El(o),o=ph(o,e),o=mh(o,e),a=gh(a),o=gh(o),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Rc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Rc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=E+m+a,M=E+p+o,P=uh(s,s.VERTEX_SHADER,y),S=uh(s,s.FRAGMENT_SHADER,M);s.attachShader(v,P),s.attachShader(v,S),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function k(A){if(n.debug.checkShaderErrors){const C=s.getProgramInfoLog(v).trim(),w=s.getShaderInfoLog(P).trim(),L=s.getShaderInfoLog(S).trim();let R=!0,b=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(R=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,P,S);else{const O=fh(s,P,"vertex"),U=fh(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+C+`
`+O+`
`+U)}else C!==""?console.warn("THREE.WebGLProgram: Program Info Log:",C):(w===""||L==="")&&(b=!1);b&&(A.diagnostics={runnable:R,programLog:C,vertexShader:{log:w,prefix:m},fragmentShader:{log:L,prefix:p}})}s.deleteShader(P),s.deleteShader(S),T=new aa(s,v),x=m1(s,v)}let T;this.getUniforms=function(){return T===void 0&&k(this),T};let x;this.getAttributes=function(){return x===void 0&&k(this),x};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(v,a1)),_},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=o1++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=S,this}let A1=0;class C1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new P1(t),e.set(t,i)),i}}class P1{constructor(t){this.id=A1++,this.code=t,this.usedTimes=0}}function R1(n,t,e,i,s,r,a){const o=new Jl,l=new C1,h=new Set,u=[],d=s.logarithmicDepthBuffer,c=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(x){return h.add(x),x===0?"uv":`uv${x}`}function m(x,_,A,C,w){const L=C.fog,R=w.geometry,b=x.isMeshStandardMaterial?C.environment:null,O=(x.isMeshStandardMaterial?e:t).get(x.envMap||b),U=O&&O.mapping===Aa?O.image.height:null,H=g[x.type];x.precision!==null&&(f=s.getMaxPrecision(x.precision),f!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",f,"instead."));const $=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,W=$!==void 0?$.length:0;let Z=0;R.morphAttributes.position!==void 0&&(Z=1),R.morphAttributes.normal!==void 0&&(Z=2),R.morphAttributes.color!==void 0&&(Z=3);let it,I,V,q;if(H){const ae=wn[H];it=ae.vertexShader,I=ae.fragmentShader}else it=x.vertexShader,I=x.fragmentShader,l.update(x),V=l.getVertexShaderID(x),q=l.getFragmentShaderID(x);const N=n.getRenderTarget(),G=n.state.buffers.depth.getReversed(),j=w.isInstancedMesh===!0,Y=w.isBatchedMesh===!0,st=!!x.map,K=!!x.matcap,X=!!O,z=!!x.aoMap,dt=!!x.lightMap,ot=!!x.bumpMap,rt=!!x.normalMap,ft=!!x.displacementMap,wt=!!x.emissiveMap,xt=!!x.metalnessMap,B=!!x.roughnessMap,D=x.anisotropy>0,nt=x.clearcoat>0,ht=x.dispersion>0,mt=x.iridescence>0,pt=x.sheen>0,Pt=x.transmission>0,St=D&&!!x.anisotropyMap,Mt=nt&&!!x.clearcoatMap,It=nt&&!!x.clearcoatNormalMap,_t=nt&&!!x.clearcoatRoughnessMap,yt=mt&&!!x.iridescenceMap,Lt=mt&&!!x.iridescenceThicknessMap,Nt=pt&&!!x.sheenColorMap,At=pt&&!!x.sheenRoughnessMap,Zt=!!x.specularMap,Xt=!!x.specularColorMap,me=!!x.specularIntensityMap,Q=Pt&&!!x.transmissionMap,Ct=Pt&&!!x.thicknessMap,ut=!!x.gradientMap,gt=!!x.alphaMap,Dt=x.alphaTest>0,Rt=!!x.alphaHash,$t=!!x.extensions;let Ee=fi;x.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(Ee=n.toneMapping);const ze={shaderID:H,shaderType:x.type,shaderName:x.name,vertexShader:it,fragmentShader:I,defines:x.defines,customVertexShaderID:V,customFragmentShaderID:q,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:f,batching:Y,batchingColor:Y&&w._colorsTexture!==null,instancing:j,instancingColor:j&&w.instanceColor!==null,instancingMorph:j&&w.morphTexture!==null,supportsVertexTextures:c,outputColorSpace:N===null?n.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Cs,alphaToCoverage:!!x.alphaToCoverage,map:st,matcap:K,envMap:X,envMapMode:X&&O.mapping,envMapCubeUVHeight:U,aoMap:z,lightMap:dt,bumpMap:ot,normalMap:rt,displacementMap:c&&ft,emissiveMap:wt,normalMapObjectSpace:rt&&x.normalMapType===Ff,normalMapTangentSpace:rt&&x.normalMapType===Hu,metalnessMap:xt,roughnessMap:B,anisotropy:D,anisotropyMap:St,clearcoat:nt,clearcoatMap:Mt,clearcoatNormalMap:It,clearcoatRoughnessMap:_t,dispersion:ht,iridescence:mt,iridescenceMap:yt,iridescenceThicknessMap:Lt,sheen:pt,sheenColorMap:Nt,sheenRoughnessMap:At,specularMap:Zt,specularColorMap:Xt,specularIntensityMap:me,transmission:Pt,transmissionMap:Q,thicknessMap:Ct,gradientMap:ut,opaque:x.transparent===!1&&x.blending===gs&&x.alphaToCoverage===!1,alphaMap:gt,alphaTest:Dt,alphaHash:Rt,combine:x.combine,mapUv:st&&v(x.map.channel),aoMapUv:z&&v(x.aoMap.channel),lightMapUv:dt&&v(x.lightMap.channel),bumpMapUv:ot&&v(x.bumpMap.channel),normalMapUv:rt&&v(x.normalMap.channel),displacementMapUv:ft&&v(x.displacementMap.channel),emissiveMapUv:wt&&v(x.emissiveMap.channel),metalnessMapUv:xt&&v(x.metalnessMap.channel),roughnessMapUv:B&&v(x.roughnessMap.channel),anisotropyMapUv:St&&v(x.anisotropyMap.channel),clearcoatMapUv:Mt&&v(x.clearcoatMap.channel),clearcoatNormalMapUv:It&&v(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_t&&v(x.clearcoatRoughnessMap.channel),iridescenceMapUv:yt&&v(x.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&v(x.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&v(x.sheenColorMap.channel),sheenRoughnessMapUv:At&&v(x.sheenRoughnessMap.channel),specularMapUv:Zt&&v(x.specularMap.channel),specularColorMapUv:Xt&&v(x.specularColorMap.channel),specularIntensityMapUv:me&&v(x.specularIntensityMap.channel),transmissionMapUv:Q&&v(x.transmissionMap.channel),thicknessMapUv:Ct&&v(x.thicknessMap.channel),alphaMapUv:gt&&v(x.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(rt||D),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:w.isPoints===!0&&!!R.attributes.uv&&(st||gt),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:G,skinning:w.isSkinnedMesh===!0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:Z,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ee,decodeVideoTexture:st&&x.map.isVideoTexture===!0&&te.getTransfer(x.map.colorSpace)===ue,decodeVideoTextureEmissive:wt&&x.emissiveMap.isVideoTexture===!0&&te.getTransfer(x.emissiveMap.colorSpace)===ue,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Wn,flipSided:x.side===tn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:$t&&x.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&x.extensions.multiDraw===!0||Y)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ze.vertexUv1s=h.has(1),ze.vertexUv2s=h.has(2),ze.vertexUv3s=h.has(3),h.clear(),ze}function p(x){const _=[];if(x.shaderID?_.push(x.shaderID):(_.push(x.customVertexShaderID),_.push(x.customFragmentShaderID)),x.defines!==void 0)for(const A in x.defines)_.push(A),_.push(x.defines[A]);return x.isRawShaderMaterial===!1&&(E(_,x),y(_,x),_.push(n.outputColorSpace)),_.push(x.customProgramCacheKey),_.join()}function E(x,_){x.push(_.precision),x.push(_.outputColorSpace),x.push(_.envMapMode),x.push(_.envMapCubeUVHeight),x.push(_.mapUv),x.push(_.alphaMapUv),x.push(_.lightMapUv),x.push(_.aoMapUv),x.push(_.bumpMapUv),x.push(_.normalMapUv),x.push(_.displacementMapUv),x.push(_.emissiveMapUv),x.push(_.metalnessMapUv),x.push(_.roughnessMapUv),x.push(_.anisotropyMapUv),x.push(_.clearcoatMapUv),x.push(_.clearcoatNormalMapUv),x.push(_.clearcoatRoughnessMapUv),x.push(_.iridescenceMapUv),x.push(_.iridescenceThicknessMapUv),x.push(_.sheenColorMapUv),x.push(_.sheenRoughnessMapUv),x.push(_.specularMapUv),x.push(_.specularColorMapUv),x.push(_.specularIntensityMapUv),x.push(_.transmissionMapUv),x.push(_.thicknessMapUv),x.push(_.combine),x.push(_.fogExp2),x.push(_.sizeAttenuation),x.push(_.morphTargetsCount),x.push(_.morphAttributeCount),x.push(_.numDirLights),x.push(_.numPointLights),x.push(_.numSpotLights),x.push(_.numSpotLightMaps),x.push(_.numHemiLights),x.push(_.numRectAreaLights),x.push(_.numDirLightShadows),x.push(_.numPointLightShadows),x.push(_.numSpotLightShadows),x.push(_.numSpotLightShadowsWithMaps),x.push(_.numLightProbes),x.push(_.shadowMapType),x.push(_.toneMapping),x.push(_.numClippingPlanes),x.push(_.numClipIntersection),x.push(_.depthPacking)}function y(x,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),x.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),x.push(o.mask)}function M(x){const _=g[x.type];let A;if(_){const C=wn[_];A=fp.clone(C.uniforms)}else A=x.uniforms;return A}function P(x,_){let A;for(let C=0,w=u.length;C<w;C++){const L=u[C];if(L.cacheKey===_){A=L,++A.usedTimes;break}}return A===void 0&&(A=new T1(n,_,x,r),u.push(A)),A}function S(x){if(--x.usedTimes===0){const _=u.indexOf(x);u[_]=u[u.length-1],u.pop(),x.destroy()}}function k(x){l.remove(x)}function T(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:P,releaseProgram:S,releaseShaderCache:k,programs:u,dispose:T}}function k1(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function L1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function _h(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function xh(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d,c,f,g,v,m){let p=n[t];return p===void 0?(p={id:d.id,object:d,geometry:c,material:f,groupOrder:g,renderOrder:d.renderOrder,z:v,group:m},n[t]=p):(p.id=d.id,p.object=d,p.geometry=c,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=v,p.group=m),t++,p}function o(d,c,f,g,v,m){const p=a(d,c,f,g,v,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(d,c,f,g,v,m){const p=a(d,c,f,g,v,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function h(d,c){e.length>1&&e.sort(d||L1),i.length>1&&i.sort(c||_h),s.length>1&&s.sort(c||_h)}function u(){for(let d=t,c=n.length;d<c;d++){const f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:u,sort:h}}function D1(){let n=new WeakMap;function t(i,s){const r=n.get(i);let a;return r===void 0?(a=new xh,n.set(i,[a])):s>=r.length?(a=new xh,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function U1(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new J,color:new ee};break;case"SpotLight":e={position:new J,direction:new J,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new J,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new J,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new J,halfWidth:new J,halfHeight:new J};break}return n[t.id]=e,e}}}function N1(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let O1=0;function F1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function z1(n){const t=new U1,e=N1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new J);const s=new J,r=new he,a=new he;function o(h){let u=0,d=0,c=0;for(let x=0;x<9;x++)i.probe[x].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,E=0,y=0,M=0,P=0,S=0,k=0;h.sort(F1);for(let x=0,_=h.length;x<_;x++){const A=h[x],C=A.color,w=A.intensity,L=A.distance,R=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)u+=C.r*w,d+=C.g*w,c+=C.b*w;else if(A.isLightProbe){for(let b=0;b<9;b++)i.probe[b].addScaledVector(A.sh.coefficients[b],w);k++}else if(A.isDirectionalLight){const b=t.get(A);if(b.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const O=A.shadow,U=e.get(A);U.shadowIntensity=O.intensity,U.shadowBias=O.bias,U.shadowNormalBias=O.normalBias,U.shadowRadius=O.radius,U.shadowMapSize=O.mapSize,i.directionalShadow[f]=U,i.directionalShadowMap[f]=R,i.directionalShadowMatrix[f]=A.shadow.matrix,E++}i.directional[f]=b,f++}else if(A.isSpotLight){const b=t.get(A);b.position.setFromMatrixPosition(A.matrixWorld),b.color.copy(C).multiplyScalar(w),b.distance=L,b.coneCos=Math.cos(A.angle),b.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),b.decay=A.decay,i.spot[v]=b;const O=A.shadow;if(A.map&&(i.spotLightMap[P]=A.map,P++,O.updateMatrices(A),A.castShadow&&S++),i.spotLightMatrix[v]=O.matrix,A.castShadow){const U=e.get(A);U.shadowIntensity=O.intensity,U.shadowBias=O.bias,U.shadowNormalBias=O.normalBias,U.shadowRadius=O.radius,U.shadowMapSize=O.mapSize,i.spotShadow[v]=U,i.spotShadowMap[v]=R,M++}v++}else if(A.isRectAreaLight){const b=t.get(A);b.color.copy(C).multiplyScalar(w),b.halfWidth.set(A.width*.5,0,0),b.halfHeight.set(0,A.height*.5,0),i.rectArea[m]=b,m++}else if(A.isPointLight){const b=t.get(A);if(b.color.copy(A.color).multiplyScalar(A.intensity),b.distance=A.distance,b.decay=A.decay,A.castShadow){const O=A.shadow,U=e.get(A);U.shadowIntensity=O.intensity,U.shadowBias=O.bias,U.shadowNormalBias=O.normalBias,U.shadowRadius=O.radius,U.shadowMapSize=O.mapSize,U.shadowCameraNear=O.camera.near,U.shadowCameraFar=O.camera.far,i.pointShadow[g]=U,i.pointShadowMap[g]=R,i.pointShadowMatrix[g]=A.shadow.matrix,y++}i.point[g]=b,g++}else if(A.isHemisphereLight){const b=t.get(A);b.skyColor.copy(A.color).multiplyScalar(w),b.groundColor.copy(A.groundColor).multiplyScalar(w),i.hemi[p]=b,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Tt.LTC_FLOAT_1,i.rectAreaLTC2=Tt.LTC_FLOAT_2):(i.rectAreaLTC1=Tt.LTC_HALF_1,i.rectAreaLTC2=Tt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=c;const T=i.hash;(T.directionalLength!==f||T.pointLength!==g||T.spotLength!==v||T.rectAreaLength!==m||T.hemiLength!==p||T.numDirectionalShadows!==E||T.numPointShadows!==y||T.numSpotShadows!==M||T.numSpotMaps!==P||T.numLightProbes!==k)&&(i.directional.length=f,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=M+P-S,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=k,T.directionalLength=f,T.pointLength=g,T.spotLength=v,T.rectAreaLength=m,T.hemiLength=p,T.numDirectionalShadows=E,T.numPointShadows=y,T.numSpotShadows=M,T.numSpotMaps=P,T.numLightProbes=k,i.version=O1++)}function l(h,u){let d=0,c=0,f=0,g=0,v=0;const m=u.matrixWorldInverse;for(let p=0,E=h.length;p<E;p++){const y=h[p];if(y.isDirectionalLight){const M=i.directional[d];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(y.isSpotLight){const M=i.spot[f];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),f++}else if(y.isRectAreaLight){const M=i.rectArea[g];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){const M=i.point[c];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),c++}else if(y.isHemisphereLight){const M=i.hemi[v];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:i}}function yh(n){const t=new z1(n),e=[],i=[];function s(u){h.camera=u,e.length=0,i.length=0}function r(u){e.push(u)}function a(u){i.push(u)}function o(){t.setup(e)}function l(u){t.setupView(e,u)}const h={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function I1(n){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new yh(n),t.set(s,[o])):r>=a.length?(o=new yh(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}class B1 extends ks{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Nf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class V1 extends ks{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const H1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function G1(n,t,e){let i=new tc;const s=new bt,r=new bt,a=new we,o=new B1({depthPacking:Of}),l=new V1,h={},u=e.maxTextureSize,d={[mi]:tn,[tn]:mi,[Wn]:Wn},c=new gi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:H1,fragmentShader:$1}),f=c.clone();f.defines.HORIZONTAL_PASS=1;const g=new He;g.setAttribute("position",new bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Me(g,c),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pu;let p=this.type;this.render=function(S,k,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;const x=n.getRenderTarget(),_=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),C=n.state;C.setBlending(di),C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);const w=p!==Hn&&this.type===Hn,L=p===Hn&&this.type!==Hn;for(let R=0,b=S.length;R<b;R++){const O=S[R],U=O.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);const H=U.getFrameExtents();if(s.multiply(H),r.copy(U.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/H.x),s.x=r.x*H.x,U.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/H.y),s.y=r.y*H.y,U.mapSize.y=r.y)),U.map===null||w===!0||L===!0){const W=this.type!==Hn?{minFilter:Mn,magFilter:Mn}:{};U.map!==null&&U.map.dispose(),U.map=new Ii(s.x,s.y,W),U.map.texture.name=O.name+".shadowMap",U.camera.updateProjectionMatrix()}n.setRenderTarget(U.map),n.clear();const $=U.getViewportCount();for(let W=0;W<$;W++){const Z=U.getViewport(W);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),C.viewport(a),U.updateMatrices(O,W),i=U.getFrustum(),M(k,T,U.camera,O,this.type)}U.isPointLightShadow!==!0&&this.type===Hn&&E(U,T),U.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(x,_,A)};function E(S,k){const T=t.update(v);c.defines.VSM_SAMPLES!==S.blurSamples&&(c.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,c.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Ii(s.x,s.y)),c.uniforms.shadow_pass.value=S.map.texture,c.uniforms.resolution.value=S.mapSize,c.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(k,null,T,c,v,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(k,null,T,f,v,null)}function y(S,k,T,x){let _=null;const A=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)_=A;else if(_=T.isPointLight===!0?l:o,n.localClippingEnabled&&k.clipShadows===!0&&Array.isArray(k.clippingPlanes)&&k.clippingPlanes.length!==0||k.displacementMap&&k.displacementScale!==0||k.alphaMap&&k.alphaTest>0||k.map&&k.alphaTest>0){const C=_.uuid,w=k.uuid;let L=h[C];L===void 0&&(L={},h[C]=L);let R=L[w];R===void 0&&(R=_.clone(),L[w]=R,k.addEventListener("dispose",P)),_=R}if(_.visible=k.visible,_.wireframe=k.wireframe,x===Hn?_.side=k.shadowSide!==null?k.shadowSide:k.side:_.side=k.shadowSide!==null?k.shadowSide:d[k.side],_.alphaMap=k.alphaMap,_.alphaTest=k.alphaTest,_.map=k.map,_.clipShadows=k.clipShadows,_.clippingPlanes=k.clippingPlanes,_.clipIntersection=k.clipIntersection,_.displacementMap=k.displacementMap,_.displacementScale=k.displacementScale,_.displacementBias=k.displacementBias,_.wireframeLinewidth=k.wireframeLinewidth,_.linewidth=k.linewidth,T.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const C=n.properties.get(_);C.light=T}return _}function M(S,k,T,x,_){if(S.visible===!1)return;if(S.layers.test(k.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&_===Hn)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);const w=t.update(S),L=S.material;if(Array.isArray(L)){const R=w.groups;for(let b=0,O=R.length;b<O;b++){const U=R[b],H=L[U.materialIndex];if(H&&H.visible){const $=y(S,H,x,_);S.onBeforeShadow(n,S,k,T,w,$,U),n.renderBufferDirect(T,null,w,$,S,U),S.onAfterShadow(n,S,k,T,w,$,U)}}}else if(L.visible){const R=y(S,L,x,_);S.onBeforeShadow(n,S,k,T,w,R,null),n.renderBufferDirect(T,null,w,R,S,null),S.onAfterShadow(n,S,k,T,w,R,null)}}const C=S.children;for(let w=0,L=C.length;w<L;w++)M(C[w],k,T,x,_)}function P(S){S.target.removeEventListener("dispose",P);for(const T in h){const x=h[T],_=S.target.uuid;_ in x&&(x[_].dispose(),delete x[_])}}}const W1={[Bo]:Vo,[Ho]:Wo,[$o]:Xo,[xs]:Go,[Vo]:Bo,[Wo]:Ho,[Xo]:$o,[Go]:xs};function X1(n,t){function e(){let Q=!1;const Ct=new we;let ut=null;const gt=new we(0,0,0,0);return{setMask:function(Dt){ut!==Dt&&!Q&&(n.colorMask(Dt,Dt,Dt,Dt),ut=Dt)},setLocked:function(Dt){Q=Dt},setClear:function(Dt,Rt,$t,Ee,ze){ze===!0&&(Dt*=Ee,Rt*=Ee,$t*=Ee),Ct.set(Dt,Rt,$t,Ee),gt.equals(Ct)===!1&&(n.clearColor(Dt,Rt,$t,Ee),gt.copy(Ct))},reset:function(){Q=!1,ut=null,gt.set(-1,0,0,0)}}}function i(){let Q=!1,Ct=!1,ut=null,gt=null,Dt=null;return{setReversed:function(Rt){if(Ct!==Rt){const $t=t.get("EXT_clip_control");Ct?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT);const Ee=Dt;Dt=null,this.setClear(Ee)}Ct=Rt},getReversed:function(){return Ct},setTest:function(Rt){Rt?N(n.DEPTH_TEST):G(n.DEPTH_TEST)},setMask:function(Rt){ut!==Rt&&!Q&&(n.depthMask(Rt),ut=Rt)},setFunc:function(Rt){if(Ct&&(Rt=W1[Rt]),gt!==Rt){switch(Rt){case Bo:n.depthFunc(n.NEVER);break;case Vo:n.depthFunc(n.ALWAYS);break;case Ho:n.depthFunc(n.LESS);break;case xs:n.depthFunc(n.LEQUAL);break;case $o:n.depthFunc(n.EQUAL);break;case Go:n.depthFunc(n.GEQUAL);break;case Wo:n.depthFunc(n.GREATER);break;case Xo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}gt=Rt}},setLocked:function(Rt){Q=Rt},setClear:function(Rt){Dt!==Rt&&(Ct&&(Rt=1-Rt),n.clearDepth(Rt),Dt=Rt)},reset:function(){Q=!1,ut=null,gt=null,Dt=null,Ct=!1}}}function s(){let Q=!1,Ct=null,ut=null,gt=null,Dt=null,Rt=null,$t=null,Ee=null,ze=null;return{setTest:function(ae){Q||(ae?N(n.STENCIL_TEST):G(n.STENCIL_TEST))},setMask:function(ae){Ct!==ae&&!Q&&(n.stencilMask(ae),Ct=ae)},setFunc:function(ae,dn,Ln){(ut!==ae||gt!==dn||Dt!==Ln)&&(n.stencilFunc(ae,dn,Ln),ut=ae,gt=dn,Dt=Ln)},setOp:function(ae,dn,Ln){(Rt!==ae||$t!==dn||Ee!==Ln)&&(n.stencilOp(ae,dn,Ln),Rt=ae,$t=dn,Ee=Ln)},setLocked:function(ae){Q=ae},setClear:function(ae){ze!==ae&&(n.clearStencil(ae),ze=ae)},reset:function(){Q=!1,Ct=null,ut=null,gt=null,Dt=null,Rt=null,$t=null,Ee=null,ze=null}}}const r=new e,a=new i,o=new s,l=new WeakMap,h=new WeakMap;let u={},d={},c=new WeakMap,f=[],g=null,v=!1,m=null,p=null,E=null,y=null,M=null,P=null,S=null,k=new ee(0,0,0),T=0,x=!1,_=null,A=null,C=null,w=null,L=null;const R=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let b=!1,O=0;const U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(U)[1]),b=O>=1):U.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),b=O>=2);let H=null,$={};const W=n.getParameter(n.SCISSOR_BOX),Z=n.getParameter(n.VIEWPORT),it=new we().fromArray(W),I=new we().fromArray(Z);function V(Q,Ct,ut,gt){const Dt=new Uint8Array(4),Rt=n.createTexture();n.bindTexture(Q,Rt),n.texParameteri(Q,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Q,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let $t=0;$t<ut;$t++)Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?n.texImage3D(Ct,0,n.RGBA,1,1,gt,0,n.RGBA,n.UNSIGNED_BYTE,Dt):n.texImage2D(Ct+$t,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Dt);return Rt}const q={};q[n.TEXTURE_2D]=V(n.TEXTURE_2D,n.TEXTURE_2D,1),q[n.TEXTURE_CUBE_MAP]=V(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[n.TEXTURE_2D_ARRAY]=V(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),q[n.TEXTURE_3D]=V(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),N(n.DEPTH_TEST),a.setFunc(xs),ot(!1),rt(Sc),N(n.CULL_FACE),z(di);function N(Q){u[Q]!==!0&&(n.enable(Q),u[Q]=!0)}function G(Q){u[Q]!==!1&&(n.disable(Q),u[Q]=!1)}function j(Q,Ct){return d[Q]!==Ct?(n.bindFramebuffer(Q,Ct),d[Q]=Ct,Q===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Ct),Q===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Ct),!0):!1}function Y(Q,Ct){let ut=f,gt=!1;if(Q){ut=c.get(Ct),ut===void 0&&(ut=[],c.set(Ct,ut));const Dt=Q.textures;if(ut.length!==Dt.length||ut[0]!==n.COLOR_ATTACHMENT0){for(let Rt=0,$t=Dt.length;Rt<$t;Rt++)ut[Rt]=n.COLOR_ATTACHMENT0+Rt;ut.length=Dt.length,gt=!0}}else ut[0]!==n.BACK&&(ut[0]=n.BACK,gt=!0);gt&&n.drawBuffers(ut)}function st(Q){return g!==Q?(n.useProgram(Q),g=Q,!0):!1}const K={[Ri]:n.FUNC_ADD,[lf]:n.FUNC_SUBTRACT,[cf]:n.FUNC_REVERSE_SUBTRACT};K[hf]=n.MIN,K[uf]=n.MAX;const X={[df]:n.ZERO,[ff]:n.ONE,[pf]:n.SRC_COLOR,[zo]:n.SRC_ALPHA,[yf]:n.SRC_ALPHA_SATURATE,[_f]:n.DST_COLOR,[gf]:n.DST_ALPHA,[mf]:n.ONE_MINUS_SRC_COLOR,[Io]:n.ONE_MINUS_SRC_ALPHA,[xf]:n.ONE_MINUS_DST_COLOR,[vf]:n.ONE_MINUS_DST_ALPHA,[Mf]:n.CONSTANT_COLOR,[bf]:n.ONE_MINUS_CONSTANT_COLOR,[Ef]:n.CONSTANT_ALPHA,[Sf]:n.ONE_MINUS_CONSTANT_ALPHA};function z(Q,Ct,ut,gt,Dt,Rt,$t,Ee,ze,ae){if(Q===di){v===!0&&(G(n.BLEND),v=!1);return}if(v===!1&&(N(n.BLEND),v=!0),Q!==of){if(Q!==m||ae!==x){if((p!==Ri||M!==Ri)&&(n.blendEquation(n.FUNC_ADD),p=Ri,M=Ri),ae)switch(Q){case gs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wc:n.blendFunc(n.ONE,n.ONE);break;case Tc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ac:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}else switch(Q){case gs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wc:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Tc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ac:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}E=null,y=null,P=null,S=null,k.set(0,0,0),T=0,m=Q,x=ae}return}Dt=Dt||Ct,Rt=Rt||ut,$t=$t||gt,(Ct!==p||Dt!==M)&&(n.blendEquationSeparate(K[Ct],K[Dt]),p=Ct,M=Dt),(ut!==E||gt!==y||Rt!==P||$t!==S)&&(n.blendFuncSeparate(X[ut],X[gt],X[Rt],X[$t]),E=ut,y=gt,P=Rt,S=$t),(Ee.equals(k)===!1||ze!==T)&&(n.blendColor(Ee.r,Ee.g,Ee.b,ze),k.copy(Ee),T=ze),m=Q,x=!1}function dt(Q,Ct){Q.side===Wn?G(n.CULL_FACE):N(n.CULL_FACE);let ut=Q.side===tn;Ct&&(ut=!ut),ot(ut),Q.blending===gs&&Q.transparent===!1?z(di):z(Q.blending,Q.blendEquation,Q.blendSrc,Q.blendDst,Q.blendEquationAlpha,Q.blendSrcAlpha,Q.blendDstAlpha,Q.blendColor,Q.blendAlpha,Q.premultipliedAlpha),a.setFunc(Q.depthFunc),a.setTest(Q.depthTest),a.setMask(Q.depthWrite),r.setMask(Q.colorWrite);const gt=Q.stencilWrite;o.setTest(gt),gt&&(o.setMask(Q.stencilWriteMask),o.setFunc(Q.stencilFunc,Q.stencilRef,Q.stencilFuncMask),o.setOp(Q.stencilFail,Q.stencilZFail,Q.stencilZPass)),wt(Q.polygonOffset,Q.polygonOffsetFactor,Q.polygonOffsetUnits),Q.alphaToCoverage===!0?N(n.SAMPLE_ALPHA_TO_COVERAGE):G(n.SAMPLE_ALPHA_TO_COVERAGE)}function ot(Q){_!==Q&&(Q?n.frontFace(n.CW):n.frontFace(n.CCW),_=Q)}function rt(Q){Q!==sf?(N(n.CULL_FACE),Q!==A&&(Q===Sc?n.cullFace(n.BACK):Q===rf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):G(n.CULL_FACE),A=Q}function ft(Q){Q!==C&&(b&&n.lineWidth(Q),C=Q)}function wt(Q,Ct,ut){Q?(N(n.POLYGON_OFFSET_FILL),(w!==Ct||L!==ut)&&(n.polygonOffset(Ct,ut),w=Ct,L=ut)):G(n.POLYGON_OFFSET_FILL)}function xt(Q){Q?N(n.SCISSOR_TEST):G(n.SCISSOR_TEST)}function B(Q){Q===void 0&&(Q=n.TEXTURE0+R-1),H!==Q&&(n.activeTexture(Q),H=Q)}function D(Q,Ct,ut){ut===void 0&&(H===null?ut=n.TEXTURE0+R-1:ut=H);let gt=$[ut];gt===void 0&&(gt={type:void 0,texture:void 0},$[ut]=gt),(gt.type!==Q||gt.texture!==Ct)&&(H!==ut&&(n.activeTexture(ut),H=ut),n.bindTexture(Q,Ct||q[Q]),gt.type=Q,gt.texture=Ct)}function nt(){const Q=$[H];Q!==void 0&&Q.type!==void 0&&(n.bindTexture(Q.type,null),Q.type=void 0,Q.texture=void 0)}function ht(){try{n.compressedTexImage2D.apply(n,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function mt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function pt(){try{n.texSubImage2D.apply(n,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Pt(){try{n.texSubImage3D.apply(n,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function St(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Mt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function It(){try{n.texStorage2D.apply(n,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function _t(){try{n.texStorage3D.apply(n,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function yt(){try{n.texImage2D.apply(n,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Lt(){try{n.texImage3D.apply(n,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Nt(Q){it.equals(Q)===!1&&(n.scissor(Q.x,Q.y,Q.z,Q.w),it.copy(Q))}function At(Q){I.equals(Q)===!1&&(n.viewport(Q.x,Q.y,Q.z,Q.w),I.copy(Q))}function Zt(Q,Ct){let ut=h.get(Ct);ut===void 0&&(ut=new WeakMap,h.set(Ct,ut));let gt=ut.get(Q);gt===void 0&&(gt=n.getUniformBlockIndex(Ct,Q.name),ut.set(Q,gt))}function Xt(Q,Ct){const gt=h.get(Ct).get(Q);l.get(Ct)!==gt&&(n.uniformBlockBinding(Ct,gt,Q.__bindingPointIndex),l.set(Ct,gt))}function me(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},H=null,$={},d={},c=new WeakMap,f=[],g=null,v=!1,m=null,p=null,E=null,y=null,M=null,P=null,S=null,k=new ee(0,0,0),T=0,x=!1,_=null,A=null,C=null,w=null,L=null,it.set(0,0,n.canvas.width,n.canvas.height),I.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:N,disable:G,bindFramebuffer:j,drawBuffers:Y,useProgram:st,setBlending:z,setMaterial:dt,setFlipSided:ot,setCullFace:rt,setLineWidth:ft,setPolygonOffset:wt,setScissorTest:xt,activeTexture:B,bindTexture:D,unbindTexture:nt,compressedTexImage2D:ht,compressedTexImage3D:mt,texImage2D:yt,texImage3D:Lt,updateUBOMapping:Zt,uniformBlockBinding:Xt,texStorage2D:It,texStorage3D:_t,texSubImage2D:pt,texSubImage3D:Pt,compressedTexSubImage2D:St,compressedTexSubImage3D:Mt,scissor:Nt,viewport:At,reset:me}}function Mh(n,t,e,i){const s=j1(i);switch(e){case Nu:return n*t;case Fu:return n*t;case zu:return n*t*2;case Iu:return n*t/s.components*s.byteLength;case Kl:return n*t/s.components*s.byteLength;case Bu:return n*t*2/s.components*s.byteLength;case Zl:return n*t*2/s.components*s.byteLength;case Ou:return n*t*3/s.components*s.byteLength;case xn:return n*t*4/s.components*s.byteLength;case ql:return n*t*4/s.components*s.byteLength;case ea:case na:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ia:case sa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case qo:case Qo:return Math.max(n,16)*Math.max(t,8)/4;case Zo:case Jo:return Math.max(n,8)*Math.max(t,8)/2;case tl:case el:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case nl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case il:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case sl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case rl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case al:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ol:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case ll:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case cl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case hl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case ul:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case dl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case fl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case pl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case ml:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case gl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ra:case vl:case _l:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Vu:case xl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case yl:case Ml:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function j1(n){switch(n){case Jn:case Lu:return{byteLength:1,components:1};case ir:case Du:case dr:return{byteLength:2,components:1};case jl:case Yl:return{byteLength:2,components:4};case zi:case Xl:case jn:return{byteLength:4,components:1};case Uu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Y1(n,t,e,i,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new bt,u=new WeakMap;let d;const c=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(B,D){return f?new OffscreenCanvas(B,D):ua("canvas")}function v(B,D,nt){let ht=1;const mt=xt(B);if((mt.width>nt||mt.height>nt)&&(ht=nt/Math.max(mt.width,mt.height)),ht<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){const pt=Math.floor(ht*mt.width),Pt=Math.floor(ht*mt.height);d===void 0&&(d=g(pt,Pt));const St=D?g(pt,Pt):d;return St.width=pt,St.height=Pt,St.getContext("2d").drawImage(B,0,0,pt,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+pt+"x"+Pt+")."),St}else return"data"in B&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),B;return B}function m(B){return B.generateMipmaps}function p(B){n.generateMipmap(B)}function E(B){return B.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?n.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(B,D,nt,ht,mt=!1){if(B!==null){if(n[B]!==void 0)return n[B];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let pt=D;if(D===n.RED&&(nt===n.FLOAT&&(pt=n.R32F),nt===n.HALF_FLOAT&&(pt=n.R16F),nt===n.UNSIGNED_BYTE&&(pt=n.R8)),D===n.RED_INTEGER&&(nt===n.UNSIGNED_BYTE&&(pt=n.R8UI),nt===n.UNSIGNED_SHORT&&(pt=n.R16UI),nt===n.UNSIGNED_INT&&(pt=n.R32UI),nt===n.BYTE&&(pt=n.R8I),nt===n.SHORT&&(pt=n.R16I),nt===n.INT&&(pt=n.R32I)),D===n.RG&&(nt===n.FLOAT&&(pt=n.RG32F),nt===n.HALF_FLOAT&&(pt=n.RG16F),nt===n.UNSIGNED_BYTE&&(pt=n.RG8)),D===n.RG_INTEGER&&(nt===n.UNSIGNED_BYTE&&(pt=n.RG8UI),nt===n.UNSIGNED_SHORT&&(pt=n.RG16UI),nt===n.UNSIGNED_INT&&(pt=n.RG32UI),nt===n.BYTE&&(pt=n.RG8I),nt===n.SHORT&&(pt=n.RG16I),nt===n.INT&&(pt=n.RG32I)),D===n.RGB_INTEGER&&(nt===n.UNSIGNED_BYTE&&(pt=n.RGB8UI),nt===n.UNSIGNED_SHORT&&(pt=n.RGB16UI),nt===n.UNSIGNED_INT&&(pt=n.RGB32UI),nt===n.BYTE&&(pt=n.RGB8I),nt===n.SHORT&&(pt=n.RGB16I),nt===n.INT&&(pt=n.RGB32I)),D===n.RGBA_INTEGER&&(nt===n.UNSIGNED_BYTE&&(pt=n.RGBA8UI),nt===n.UNSIGNED_SHORT&&(pt=n.RGBA16UI),nt===n.UNSIGNED_INT&&(pt=n.RGBA32UI),nt===n.BYTE&&(pt=n.RGBA8I),nt===n.SHORT&&(pt=n.RGBA16I),nt===n.INT&&(pt=n.RGBA32I)),D===n.RGB&&nt===n.UNSIGNED_INT_5_9_9_9_REV&&(pt=n.RGB9_E5),D===n.RGBA){const Pt=mt?Ca:te.getTransfer(ht);nt===n.FLOAT&&(pt=n.RGBA32F),nt===n.HALF_FLOAT&&(pt=n.RGBA16F),nt===n.UNSIGNED_BYTE&&(pt=Pt===ue?n.SRGB8_ALPHA8:n.RGBA8),nt===n.UNSIGNED_SHORT_4_4_4_4&&(pt=n.RGBA4),nt===n.UNSIGNED_SHORT_5_5_5_1&&(pt=n.RGB5_A1)}return(pt===n.R16F||pt===n.R32F||pt===n.RG16F||pt===n.RG32F||pt===n.RGBA16F||pt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),pt}function M(B,D){let nt;return B?D===null||D===zi||D===bs?nt=n.DEPTH24_STENCIL8:D===jn?nt=n.DEPTH32F_STENCIL8:D===ir&&(nt=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):D===null||D===zi||D===bs?nt=n.DEPTH_COMPONENT24:D===jn?nt=n.DEPTH_COMPONENT32F:D===ir&&(nt=n.DEPTH_COMPONENT16),nt}function P(B,D){return m(B)===!0||B.isFramebufferTexture&&B.minFilter!==Mn&&B.minFilter!==An?Math.log2(Math.max(D.width,D.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?D.mipmaps.length:1}function S(B){const D=B.target;D.removeEventListener("dispose",S),T(D),D.isVideoTexture&&u.delete(D)}function k(B){const D=B.target;D.removeEventListener("dispose",k),_(D)}function T(B){const D=i.get(B);if(D.__webglInit===void 0)return;const nt=B.source,ht=c.get(nt);if(ht){const mt=ht[D.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&x(B),Object.keys(ht).length===0&&c.delete(nt)}i.remove(B)}function x(B){const D=i.get(B);n.deleteTexture(D.__webglTexture);const nt=B.source,ht=c.get(nt);delete ht[D.__cacheKey],a.memory.textures--}function _(B){const D=i.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),i.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(D.__webglFramebuffer[ht]))for(let mt=0;mt<D.__webglFramebuffer[ht].length;mt++)n.deleteFramebuffer(D.__webglFramebuffer[ht][mt]);else n.deleteFramebuffer(D.__webglFramebuffer[ht]);D.__webglDepthbuffer&&n.deleteRenderbuffer(D.__webglDepthbuffer[ht])}else{if(Array.isArray(D.__webglFramebuffer))for(let ht=0;ht<D.__webglFramebuffer.length;ht++)n.deleteFramebuffer(D.__webglFramebuffer[ht]);else n.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&n.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&n.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let ht=0;ht<D.__webglColorRenderbuffer.length;ht++)D.__webglColorRenderbuffer[ht]&&n.deleteRenderbuffer(D.__webglColorRenderbuffer[ht]);D.__webglDepthRenderbuffer&&n.deleteRenderbuffer(D.__webglDepthRenderbuffer)}const nt=B.textures;for(let ht=0,mt=nt.length;ht<mt;ht++){const pt=i.get(nt[ht]);pt.__webglTexture&&(n.deleteTexture(pt.__webglTexture),a.memory.textures--),i.remove(nt[ht])}i.remove(B)}let A=0;function C(){A=0}function w(){const B=A;return B>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+s.maxTextures),A+=1,B}function L(B){const D=[];return D.push(B.wrapS),D.push(B.wrapT),D.push(B.wrapR||0),D.push(B.magFilter),D.push(B.minFilter),D.push(B.anisotropy),D.push(B.internalFormat),D.push(B.format),D.push(B.type),D.push(B.generateMipmaps),D.push(B.premultiplyAlpha),D.push(B.flipY),D.push(B.unpackAlignment),D.push(B.colorSpace),D.join()}function R(B,D){const nt=i.get(B);if(B.isVideoTexture&&ft(B),B.isRenderTargetTexture===!1&&B.version>0&&nt.__version!==B.version){const ht=B.image;if(ht===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{I(nt,B,D);return}}e.bindTexture(n.TEXTURE_2D,nt.__webglTexture,n.TEXTURE0+D)}function b(B,D){const nt=i.get(B);if(B.version>0&&nt.__version!==B.version){I(nt,B,D);return}e.bindTexture(n.TEXTURE_2D_ARRAY,nt.__webglTexture,n.TEXTURE0+D)}function O(B,D){const nt=i.get(B);if(B.version>0&&nt.__version!==B.version){I(nt,B,D);return}e.bindTexture(n.TEXTURE_3D,nt.__webglTexture,n.TEXTURE0+D)}function U(B,D){const nt=i.get(B);if(B.version>0&&nt.__version!==B.version){V(nt,B,D);return}e.bindTexture(n.TEXTURE_CUBE_MAP,nt.__webglTexture,n.TEXTURE0+D)}const H={[ca]:n.REPEAT,[Li]:n.CLAMP_TO_EDGE,[Ko]:n.MIRRORED_REPEAT},$={[Mn]:n.NEAREST,[Uf]:n.NEAREST_MIPMAP_NEAREST,[vr]:n.NEAREST_MIPMAP_LINEAR,[An]:n.LINEAR,[za]:n.LINEAR_MIPMAP_NEAREST,[Di]:n.LINEAR_MIPMAP_LINEAR},W={[zf]:n.NEVER,[Gf]:n.ALWAYS,[If]:n.LESS,[$u]:n.LEQUAL,[Bf]:n.EQUAL,[$f]:n.GEQUAL,[Vf]:n.GREATER,[Hf]:n.NOTEQUAL};function Z(B,D){if(D.type===jn&&t.has("OES_texture_float_linear")===!1&&(D.magFilter===An||D.magFilter===za||D.magFilter===vr||D.magFilter===Di||D.minFilter===An||D.minFilter===za||D.minFilter===vr||D.minFilter===Di)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(B,n.TEXTURE_WRAP_S,H[D.wrapS]),n.texParameteri(B,n.TEXTURE_WRAP_T,H[D.wrapT]),(B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY)&&n.texParameteri(B,n.TEXTURE_WRAP_R,H[D.wrapR]),n.texParameteri(B,n.TEXTURE_MAG_FILTER,$[D.magFilter]),n.texParameteri(B,n.TEXTURE_MIN_FILTER,$[D.minFilter]),D.compareFunction&&(n.texParameteri(B,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(B,n.TEXTURE_COMPARE_FUNC,W[D.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===Mn||D.minFilter!==vr&&D.minFilter!==Di||D.type===jn&&t.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||i.get(D).__currentAnisotropy){const nt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(B,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,s.getMaxAnisotropy())),i.get(D).__currentAnisotropy=D.anisotropy}}}function it(B,D){let nt=!1;B.__webglInit===void 0&&(B.__webglInit=!0,D.addEventListener("dispose",S));const ht=D.source;let mt=c.get(ht);mt===void 0&&(mt={},c.set(ht,mt));const pt=L(D);if(pt!==B.__cacheKey){mt[pt]===void 0&&(mt[pt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,nt=!0),mt[pt].usedTimes++;const Pt=mt[B.__cacheKey];Pt!==void 0&&(mt[B.__cacheKey].usedTimes--,Pt.usedTimes===0&&x(D)),B.__cacheKey=pt,B.__webglTexture=mt[pt].texture}return nt}function I(B,D,nt){let ht=n.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(ht=n.TEXTURE_2D_ARRAY),D.isData3DTexture&&(ht=n.TEXTURE_3D);const mt=it(B,D),pt=D.source;e.bindTexture(ht,B.__webglTexture,n.TEXTURE0+nt);const Pt=i.get(pt);if(pt.version!==Pt.__version||mt===!0){e.activeTexture(n.TEXTURE0+nt);const St=te.getPrimaries(te.workingColorSpace),Mt=D.colorSpace===hi?null:te.getPrimaries(D.colorSpace),It=D.colorSpace===hi||St===Mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,D.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,D.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let _t=v(D.image,!1,s.maxTextureSize);_t=wt(D,_t);const yt=r.convert(D.format,D.colorSpace),Lt=r.convert(D.type);let Nt=y(D.internalFormat,yt,Lt,D.colorSpace,D.isVideoTexture);Z(ht,D);let At;const Zt=D.mipmaps,Xt=D.isVideoTexture!==!0,me=Pt.__version===void 0||mt===!0,Q=pt.dataReady,Ct=P(D,_t);if(D.isDepthTexture)Nt=M(D.format===Es,D.type),me&&(Xt?e.texStorage2D(n.TEXTURE_2D,1,Nt,_t.width,_t.height):e.texImage2D(n.TEXTURE_2D,0,Nt,_t.width,_t.height,0,yt,Lt,null));else if(D.isDataTexture)if(Zt.length>0){Xt&&me&&e.texStorage2D(n.TEXTURE_2D,Ct,Nt,Zt[0].width,Zt[0].height);for(let ut=0,gt=Zt.length;ut<gt;ut++)At=Zt[ut],Xt?Q&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,At.width,At.height,yt,Lt,At.data):e.texImage2D(n.TEXTURE_2D,ut,Nt,At.width,At.height,0,yt,Lt,At.data);D.generateMipmaps=!1}else Xt?(me&&e.texStorage2D(n.TEXTURE_2D,Ct,Nt,_t.width,_t.height),Q&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,_t.width,_t.height,yt,Lt,_t.data)):e.texImage2D(n.TEXTURE_2D,0,Nt,_t.width,_t.height,0,yt,Lt,_t.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){Xt&&me&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ct,Nt,Zt[0].width,Zt[0].height,_t.depth);for(let ut=0,gt=Zt.length;ut<gt;ut++)if(At=Zt[ut],D.format!==xn)if(yt!==null)if(Xt){if(Q)if(D.layerUpdates.size>0){const Dt=Mh(At.width,At.height,D.format,D.type);for(const Rt of D.layerUpdates){const $t=At.data.subarray(Rt*Dt/At.data.BYTES_PER_ELEMENT,(Rt+1)*Dt/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,Rt,At.width,At.height,1,yt,$t)}D.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,0,At.width,At.height,_t.depth,yt,At.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ut,Nt,At.width,At.height,_t.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xt?Q&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,0,At.width,At.height,_t.depth,yt,Lt,At.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ut,Nt,At.width,At.height,_t.depth,0,yt,Lt,At.data)}else{Xt&&me&&e.texStorage2D(n.TEXTURE_2D,Ct,Nt,Zt[0].width,Zt[0].height);for(let ut=0,gt=Zt.length;ut<gt;ut++)At=Zt[ut],D.format!==xn?yt!==null?Xt?Q&&e.compressedTexSubImage2D(n.TEXTURE_2D,ut,0,0,At.width,At.height,yt,At.data):e.compressedTexImage2D(n.TEXTURE_2D,ut,Nt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xt?Q&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,At.width,At.height,yt,Lt,At.data):e.texImage2D(n.TEXTURE_2D,ut,Nt,At.width,At.height,0,yt,Lt,At.data)}else if(D.isDataArrayTexture)if(Xt){if(me&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ct,Nt,_t.width,_t.height,_t.depth),Q)if(D.layerUpdates.size>0){const ut=Mh(_t.width,_t.height,D.format,D.type);for(const gt of D.layerUpdates){const Dt=_t.data.subarray(gt*ut/_t.data.BYTES_PER_ELEMENT,(gt+1)*ut/_t.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,gt,_t.width,_t.height,1,yt,Lt,Dt)}D.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,_t.width,_t.height,_t.depth,yt,Lt,_t.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Nt,_t.width,_t.height,_t.depth,0,yt,Lt,_t.data);else if(D.isData3DTexture)Xt?(me&&e.texStorage3D(n.TEXTURE_3D,Ct,Nt,_t.width,_t.height,_t.depth),Q&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,_t.width,_t.height,_t.depth,yt,Lt,_t.data)):e.texImage3D(n.TEXTURE_3D,0,Nt,_t.width,_t.height,_t.depth,0,yt,Lt,_t.data);else if(D.isFramebufferTexture){if(me)if(Xt)e.texStorage2D(n.TEXTURE_2D,Ct,Nt,_t.width,_t.height);else{let ut=_t.width,gt=_t.height;for(let Dt=0;Dt<Ct;Dt++)e.texImage2D(n.TEXTURE_2D,Dt,Nt,ut,gt,0,yt,Lt,null),ut>>=1,gt>>=1}}else if(Zt.length>0){if(Xt&&me){const ut=xt(Zt[0]);e.texStorage2D(n.TEXTURE_2D,Ct,Nt,ut.width,ut.height)}for(let ut=0,gt=Zt.length;ut<gt;ut++)At=Zt[ut],Xt?Q&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,yt,Lt,At):e.texImage2D(n.TEXTURE_2D,ut,Nt,yt,Lt,At);D.generateMipmaps=!1}else if(Xt){if(me){const ut=xt(_t);e.texStorage2D(n.TEXTURE_2D,Ct,Nt,ut.width,ut.height)}Q&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,yt,Lt,_t)}else e.texImage2D(n.TEXTURE_2D,0,Nt,yt,Lt,_t);m(D)&&p(ht),Pt.__version=pt.version,D.onUpdate&&D.onUpdate(D)}B.__version=D.version}function V(B,D,nt){if(D.image.length!==6)return;const ht=it(B,D),mt=D.source;e.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+nt);const pt=i.get(mt);if(mt.version!==pt.__version||ht===!0){e.activeTexture(n.TEXTURE0+nt);const Pt=te.getPrimaries(te.workingColorSpace),St=D.colorSpace===hi?null:te.getPrimaries(D.colorSpace),Mt=D.colorSpace===hi||Pt===St?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,D.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,D.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);const It=D.isCompressedTexture||D.image[0].isCompressedTexture,_t=D.image[0]&&D.image[0].isDataTexture,yt=[];for(let gt=0;gt<6;gt++)!It&&!_t?yt[gt]=v(D.image[gt],!0,s.maxCubemapSize):yt[gt]=_t?D.image[gt].image:D.image[gt],yt[gt]=wt(D,yt[gt]);const Lt=yt[0],Nt=r.convert(D.format,D.colorSpace),At=r.convert(D.type),Zt=y(D.internalFormat,Nt,At,D.colorSpace),Xt=D.isVideoTexture!==!0,me=pt.__version===void 0||ht===!0,Q=mt.dataReady;let Ct=P(D,Lt);Z(n.TEXTURE_CUBE_MAP,D);let ut;if(It){Xt&&me&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ct,Zt,Lt.width,Lt.height);for(let gt=0;gt<6;gt++){ut=yt[gt].mipmaps;for(let Dt=0;Dt<ut.length;Dt++){const Rt=ut[Dt];D.format!==xn?Nt!==null?Xt?Q&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Dt,0,0,Rt.width,Rt.height,Nt,Rt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Dt,Zt,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xt?Q&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Dt,0,0,Rt.width,Rt.height,Nt,At,Rt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Dt,Zt,Rt.width,Rt.height,0,Nt,At,Rt.data)}}}else{if(ut=D.mipmaps,Xt&&me){ut.length>0&&Ct++;const gt=xt(yt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ct,Zt,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(_t){Xt?Q&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,yt[gt].width,yt[gt].height,Nt,At,yt[gt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,Zt,yt[gt].width,yt[gt].height,0,Nt,At,yt[gt].data);for(let Dt=0;Dt<ut.length;Dt++){const $t=ut[Dt].image[gt].image;Xt?Q&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Dt+1,0,0,$t.width,$t.height,Nt,At,$t.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Dt+1,Zt,$t.width,$t.height,0,Nt,At,$t.data)}}else{Xt?Q&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,Nt,At,yt[gt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,Zt,Nt,At,yt[gt]);for(let Dt=0;Dt<ut.length;Dt++){const Rt=ut[Dt];Xt?Q&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Dt+1,0,0,Nt,At,Rt.image[gt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Dt+1,Zt,Nt,At,Rt.image[gt])}}}m(D)&&p(n.TEXTURE_CUBE_MAP),pt.__version=mt.version,D.onUpdate&&D.onUpdate(D)}B.__version=D.version}function q(B,D,nt,ht,mt,pt){const Pt=r.convert(nt.format,nt.colorSpace),St=r.convert(nt.type),Mt=y(nt.internalFormat,Pt,St,nt.colorSpace),It=i.get(D),_t=i.get(nt);if(_t.__renderTarget=D,!It.__hasExternalTextures){const yt=Math.max(1,D.width>>pt),Lt=Math.max(1,D.height>>pt);mt===n.TEXTURE_3D||mt===n.TEXTURE_2D_ARRAY?e.texImage3D(mt,pt,Mt,yt,Lt,D.depth,0,Pt,St,null):e.texImage2D(mt,pt,Mt,yt,Lt,0,Pt,St,null)}e.bindFramebuffer(n.FRAMEBUFFER,B),rt(D)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ht,mt,_t.__webglTexture,0,ot(D)):(mt===n.TEXTURE_2D||mt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ht,mt,_t.__webglTexture,pt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function N(B,D,nt){if(n.bindRenderbuffer(n.RENDERBUFFER,B),D.depthBuffer){const ht=D.depthTexture,mt=ht&&ht.isDepthTexture?ht.type:null,pt=M(D.stencilBuffer,mt),Pt=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,St=ot(D);rt(D)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,St,pt,D.width,D.height):nt?n.renderbufferStorageMultisample(n.RENDERBUFFER,St,pt,D.width,D.height):n.renderbufferStorage(n.RENDERBUFFER,pt,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pt,n.RENDERBUFFER,B)}else{const ht=D.textures;for(let mt=0;mt<ht.length;mt++){const pt=ht[mt],Pt=r.convert(pt.format,pt.colorSpace),St=r.convert(pt.type),Mt=y(pt.internalFormat,Pt,St,pt.colorSpace),It=ot(D);nt&&rt(D)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,It,Mt,D.width,D.height):rt(D)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,It,Mt,D.width,D.height):n.renderbufferStorage(n.RENDERBUFFER,Mt,D.width,D.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function G(B,D){if(D&&D.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,B),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ht=i.get(D.depthTexture);ht.__renderTarget=D,(!ht.__webglTexture||D.depthTexture.image.width!==D.width||D.depthTexture.image.height!==D.height)&&(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0),R(D.depthTexture,0);const mt=ht.__webglTexture,pt=ot(D);if(D.depthTexture.format===vs)rt(D)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,mt,0,pt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,mt,0);else if(D.depthTexture.format===Es)rt(D)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,mt,0,pt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,mt,0);else throw new Error("Unknown depthTexture format")}function j(B){const D=i.get(B),nt=B.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==B.depthTexture){const ht=B.depthTexture;if(D.__depthDisposeCallback&&D.__depthDisposeCallback(),ht){const mt=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,ht.removeEventListener("dispose",mt)};ht.addEventListener("dispose",mt),D.__depthDisposeCallback=mt}D.__boundDepthTexture=ht}if(B.depthTexture&&!D.__autoAllocateDepthBuffer){if(nt)throw new Error("target.depthTexture not supported in Cube render targets");G(D.__webglFramebuffer,B)}else if(nt){D.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(n.FRAMEBUFFER,D.__webglFramebuffer[ht]),D.__webglDepthbuffer[ht]===void 0)D.__webglDepthbuffer[ht]=n.createRenderbuffer(),N(D.__webglDepthbuffer[ht],B,!1);else{const mt=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=D.__webglDepthbuffer[ht];n.bindRenderbuffer(n.RENDERBUFFER,pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,mt,n.RENDERBUFFER,pt)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=n.createRenderbuffer(),N(D.__webglDepthbuffer,B,!1);else{const ht=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,mt=D.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,mt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ht,n.RENDERBUFFER,mt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Y(B,D,nt){const ht=i.get(B);D!==void 0&&q(ht.__webglFramebuffer,B,B.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),nt!==void 0&&j(B)}function st(B){const D=B.texture,nt=i.get(B),ht=i.get(D);B.addEventListener("dispose",k);const mt=B.textures,pt=B.isWebGLCubeRenderTarget===!0,Pt=mt.length>1;if(Pt||(ht.__webglTexture===void 0&&(ht.__webglTexture=n.createTexture()),ht.__version=D.version,a.memory.textures++),pt){nt.__webglFramebuffer=[];for(let St=0;St<6;St++)if(D.mipmaps&&D.mipmaps.length>0){nt.__webglFramebuffer[St]=[];for(let Mt=0;Mt<D.mipmaps.length;Mt++)nt.__webglFramebuffer[St][Mt]=n.createFramebuffer()}else nt.__webglFramebuffer[St]=n.createFramebuffer()}else{if(D.mipmaps&&D.mipmaps.length>0){nt.__webglFramebuffer=[];for(let St=0;St<D.mipmaps.length;St++)nt.__webglFramebuffer[St]=n.createFramebuffer()}else nt.__webglFramebuffer=n.createFramebuffer();if(Pt)for(let St=0,Mt=mt.length;St<Mt;St++){const It=i.get(mt[St]);It.__webglTexture===void 0&&(It.__webglTexture=n.createTexture(),a.memory.textures++)}if(B.samples>0&&rt(B)===!1){nt.__webglMultisampledFramebuffer=n.createFramebuffer(),nt.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let St=0;St<mt.length;St++){const Mt=mt[St];nt.__webglColorRenderbuffer[St]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,nt.__webglColorRenderbuffer[St]);const It=r.convert(Mt.format,Mt.colorSpace),_t=r.convert(Mt.type),yt=y(Mt.internalFormat,It,_t,Mt.colorSpace,B.isXRRenderTarget===!0),Lt=ot(B);n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt,yt,B.width,B.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.RENDERBUFFER,nt.__webglColorRenderbuffer[St])}n.bindRenderbuffer(n.RENDERBUFFER,null),B.depthBuffer&&(nt.__webglDepthRenderbuffer=n.createRenderbuffer(),N(nt.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pt){e.bindTexture(n.TEXTURE_CUBE_MAP,ht.__webglTexture),Z(n.TEXTURE_CUBE_MAP,D);for(let St=0;St<6;St++)if(D.mipmaps&&D.mipmaps.length>0)for(let Mt=0;Mt<D.mipmaps.length;Mt++)q(nt.__webglFramebuffer[St][Mt],B,D,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Mt);else q(nt.__webglFramebuffer[St],B,D,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0);m(D)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Pt){for(let St=0,Mt=mt.length;St<Mt;St++){const It=mt[St],_t=i.get(It);e.bindTexture(n.TEXTURE_2D,_t.__webglTexture),Z(n.TEXTURE_2D,It),q(nt.__webglFramebuffer,B,It,n.COLOR_ATTACHMENT0+St,n.TEXTURE_2D,0),m(It)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let St=n.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(St=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(St,ht.__webglTexture),Z(St,D),D.mipmaps&&D.mipmaps.length>0)for(let Mt=0;Mt<D.mipmaps.length;Mt++)q(nt.__webglFramebuffer[Mt],B,D,n.COLOR_ATTACHMENT0,St,Mt);else q(nt.__webglFramebuffer,B,D,n.COLOR_ATTACHMENT0,St,0);m(D)&&p(St),e.unbindTexture()}B.depthBuffer&&j(B)}function K(B){const D=B.textures;for(let nt=0,ht=D.length;nt<ht;nt++){const mt=D[nt];if(m(mt)){const pt=E(B),Pt=i.get(mt).__webglTexture;e.bindTexture(pt,Pt),p(pt),e.unbindTexture()}}}const X=[],z=[];function dt(B){if(B.samples>0){if(rt(B)===!1){const D=B.textures,nt=B.width,ht=B.height;let mt=n.COLOR_BUFFER_BIT;const pt=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pt=i.get(B),St=D.length>1;if(St)for(let Mt=0;Mt<D.length;Mt++)e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Mt=0;Mt<D.length;Mt++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(mt|=n.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(mt|=n.STENCIL_BUFFER_BIT)),St){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pt.__webglColorRenderbuffer[Mt]);const It=i.get(D[Mt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,It,0)}n.blitFramebuffer(0,0,nt,ht,0,0,nt,ht,mt,n.NEAREST),l===!0&&(X.length=0,z.length=0,X.push(n.COLOR_ATTACHMENT0+Mt),B.depthBuffer&&B.resolveDepthBuffer===!1&&(X.push(pt),z.push(pt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,z)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,X))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),St)for(let Mt=0;Mt<D.length;Mt++){e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.RENDERBUFFER,Pt.__webglColorRenderbuffer[Mt]);const It=i.get(D[Mt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.TEXTURE_2D,It,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&l){const D=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[D])}}}function ot(B){return Math.min(s.maxSamples,B.samples)}function rt(B){const D=i.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function ft(B){const D=a.render.frame;u.get(B)!==D&&(u.set(B,D),B.update())}function wt(B,D){const nt=B.colorSpace,ht=B.format,mt=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||nt!==Cs&&nt!==hi&&(te.getTransfer(nt)===ue?(ht!==xn||mt!==Jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",nt)),D}function xt(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(h.width=B.naturalWidth||B.width,h.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(h.width=B.displayWidth,h.height=B.displayHeight):(h.width=B.width,h.height=B.height),h}this.allocateTextureUnit=w,this.resetTextureUnits=C,this.setTexture2D=R,this.setTexture2DArray=b,this.setTexture3D=O,this.setTextureCube=U,this.rebindTextures=Y,this.setupRenderTarget=st,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=dt,this.setupDepthRenderbuffer=j,this.setupFrameBufferTexture=q,this.useMultisampledRTT=rt}function K1(n,t){function e(i,s=hi){let r;const a=te.getTransfer(s);if(i===Jn)return n.UNSIGNED_BYTE;if(i===jl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Yl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Uu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Lu)return n.BYTE;if(i===Du)return n.SHORT;if(i===ir)return n.UNSIGNED_SHORT;if(i===Xl)return n.INT;if(i===zi)return n.UNSIGNED_INT;if(i===jn)return n.FLOAT;if(i===dr)return n.HALF_FLOAT;if(i===Nu)return n.ALPHA;if(i===Ou)return n.RGB;if(i===xn)return n.RGBA;if(i===Fu)return n.LUMINANCE;if(i===zu)return n.LUMINANCE_ALPHA;if(i===vs)return n.DEPTH_COMPONENT;if(i===Es)return n.DEPTH_STENCIL;if(i===Iu)return n.RED;if(i===Kl)return n.RED_INTEGER;if(i===Bu)return n.RG;if(i===Zl)return n.RG_INTEGER;if(i===ql)return n.RGBA_INTEGER;if(i===ea||i===na||i===ia||i===sa)if(a===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===na)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===sa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Zo||i===qo||i===Jo||i===Qo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Zo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===qo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Jo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Qo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===tl||i===el||i===nl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===tl||i===el)return a===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===nl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===il||i===sl||i===rl||i===al||i===ol||i===ll||i===cl||i===hl||i===ul||i===dl||i===fl||i===pl||i===ml||i===gl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===il)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===sl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===rl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===al)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ol)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ll)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===cl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===hl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ul)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===dl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===fl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===pl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ml)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===gl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ra||i===vl||i===_l)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ra)return a===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===vl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===_l)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Vu||i===xl||i===yl||i===Ml)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ra)return r.COMPRESSED_RED_RGTC1_EXT;if(i===xl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===yl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ml)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===bs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}class Z1 extends an{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Cn extends Ue{constructor(){super(),this.isGroup=!0,this.type="Group"}}const q1={type:"move"};class fo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,i),p=this._getHandJoint(h,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],c=u.position.distanceTo(d.position),f=.02,g=.005;h.inputState.pinching&&c>f+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&c<=f-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(q1)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Cn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const J1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Q1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class tv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const s=new Ye,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new gi({vertexShader:J1,fragmentShader:Q1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Me(new ka(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ev extends $i{constructor(t,e){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,h=null,u=null,d=null,c=null,f=null,g=null;const v=new tv,m=e.getContextAttributes();let p=null,E=null;const y=[],M=[],P=new bt;let S=null;const k=new an;k.viewport=new we;const T=new an;T.viewport=new we;const x=[k,T],_=new Z1;let A=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(I){let V=y[I];return V===void 0&&(V=new fo,y[I]=V),V.getTargetRaySpace()},this.getControllerGrip=function(I){let V=y[I];return V===void 0&&(V=new fo,y[I]=V),V.getGripSpace()},this.getHand=function(I){let V=y[I];return V===void 0&&(V=new fo,y[I]=V),V.getHandSpace()};function w(I){const V=M.indexOf(I.inputSource);if(V===-1)return;const q=y[V];q!==void 0&&(q.update(I.inputSource,I.frame,h||a),q.dispatchEvent({type:I.type,data:I.inputSource}))}function L(){s.removeEventListener("select",w),s.removeEventListener("selectstart",w),s.removeEventListener("selectend",w),s.removeEventListener("squeeze",w),s.removeEventListener("squeezestart",w),s.removeEventListener("squeezeend",w),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",R);for(let I=0;I<y.length;I++){const V=M[I];V!==null&&(M[I]=null,y[I].disconnect(V))}A=null,C=null,v.reset(),t.setRenderTarget(p),f=null,c=null,d=null,s=null,E=null,it.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(I){r=I,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(I){o=I,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(I){h=I},this.getBaseLayer=function(){return c!==null?c:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(I){if(s=I,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",w),s.addEventListener("selectstart",w),s.addEventListener("selectend",w),s.addEventListener("squeeze",w),s.addEventListener("squeezestart",w),s.addEventListener("squeezeend",w),s.addEventListener("end",L),s.addEventListener("inputsourceschange",R),m.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(P),s.renderState.layers===void 0){const V={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,V),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new Ii(f.framebufferWidth,f.framebufferHeight,{format:xn,type:Jn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let V=null,q=null,N=null;m.depth&&(N=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,V=m.stencil?Es:vs,q=m.stencil?bs:zi);const G={colorFormat:e.RGBA8,depthFormat:N,scaleFactor:r};d=new XRWebGLBinding(s,e),c=d.createProjectionLayer(G),s.updateRenderState({layers:[c]}),t.setPixelRatio(1),t.setSize(c.textureWidth,c.textureHeight,!1),E=new Ii(c.textureWidth,c.textureHeight,{format:xn,type:Jn,depthTexture:new ed(c.textureWidth,c.textureHeight,q,void 0,void 0,void 0,void 0,void 0,void 0,V),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),it.setContext(s),it.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function R(I){for(let V=0;V<I.removed.length;V++){const q=I.removed[V],N=M.indexOf(q);N>=0&&(M[N]=null,y[N].disconnect(q))}for(let V=0;V<I.added.length;V++){const q=I.added[V];let N=M.indexOf(q);if(N===-1){for(let j=0;j<y.length;j++)if(j>=M.length){M.push(q),N=j;break}else if(M[j]===null){M[j]=q,N=j;break}if(N===-1)break}const G=y[N];G&&G.connect(q)}}const b=new J,O=new J;function U(I,V,q){b.setFromMatrixPosition(V.matrixWorld),O.setFromMatrixPosition(q.matrixWorld);const N=b.distanceTo(O),G=V.projectionMatrix.elements,j=q.projectionMatrix.elements,Y=G[14]/(G[10]-1),st=G[14]/(G[10]+1),K=(G[9]+1)/G[5],X=(G[9]-1)/G[5],z=(G[8]-1)/G[0],dt=(j[8]+1)/j[0],ot=Y*z,rt=Y*dt,ft=N/(-z+dt),wt=ft*-z;if(V.matrixWorld.decompose(I.position,I.quaternion,I.scale),I.translateX(wt),I.translateZ(ft),I.matrixWorld.compose(I.position,I.quaternion,I.scale),I.matrixWorldInverse.copy(I.matrixWorld).invert(),G[10]===-1)I.projectionMatrix.copy(V.projectionMatrix),I.projectionMatrixInverse.copy(V.projectionMatrixInverse);else{const xt=Y+ft,B=st+ft,D=ot-wt,nt=rt+(N-wt),ht=K*st/B*xt,mt=X*st/B*xt;I.projectionMatrix.makePerspective(D,nt,ht,mt,xt,B),I.projectionMatrixInverse.copy(I.projectionMatrix).invert()}}function H(I,V){V===null?I.matrixWorld.copy(I.matrix):I.matrixWorld.multiplyMatrices(V.matrixWorld,I.matrix),I.matrixWorldInverse.copy(I.matrixWorld).invert()}this.updateCamera=function(I){if(s===null)return;let V=I.near,q=I.far;v.texture!==null&&(v.depthNear>0&&(V=v.depthNear),v.depthFar>0&&(q=v.depthFar)),_.near=T.near=k.near=V,_.far=T.far=k.far=q,(A!==_.near||C!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),A=_.near,C=_.far),k.layers.mask=I.layers.mask|2,T.layers.mask=I.layers.mask|4,_.layers.mask=k.layers.mask|T.layers.mask;const N=I.parent,G=_.cameras;H(_,N);for(let j=0;j<G.length;j++)H(G[j],N);G.length===2?U(_,k,T):_.projectionMatrix.copy(k.projectionMatrix),$(I,_,N)};function $(I,V,q){q===null?I.matrix.copy(V.matrixWorld):(I.matrix.copy(q.matrixWorld),I.matrix.invert(),I.matrix.multiply(V.matrixWorld)),I.matrix.decompose(I.position,I.quaternion,I.scale),I.updateMatrixWorld(!0),I.projectionMatrix.copy(V.projectionMatrix),I.projectionMatrixInverse.copy(V.projectionMatrixInverse),I.isPerspectiveCamera&&(I.fov=bl*2*Math.atan(1/I.projectionMatrix.elements[5]),I.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(c===null&&f===null))return l},this.setFoveation=function(I){l=I,c!==null&&(c.fixedFoveation=I),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=I)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let W=null;function Z(I,V){if(u=V.getViewerPose(h||a),g=V,u!==null){const q=u.views;f!==null&&(t.setRenderTargetFramebuffer(E,f.framebuffer),t.setRenderTarget(E));let N=!1;q.length!==_.cameras.length&&(_.cameras.length=0,N=!0);for(let j=0;j<q.length;j++){const Y=q[j];let st=null;if(f!==null)st=f.getViewport(Y);else{const X=d.getViewSubImage(c,Y);st=X.viewport,j===0&&(t.setRenderTargetTextures(E,X.colorTexture,c.ignoreDepthValues?void 0:X.depthStencilTexture),t.setRenderTarget(E))}let K=x[j];K===void 0&&(K=new an,K.layers.enable(j),K.viewport=new we,x[j]=K),K.matrix.fromArray(Y.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(Y.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(st.x,st.y,st.width,st.height),j===0&&(_.matrix.copy(K.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),N===!0&&_.cameras.push(K)}const G=s.enabledFeatures;if(G&&G.includes("depth-sensing")){const j=d.getDepthInformation(q[0]);j&&j.isValid&&j.texture&&v.init(t,j,s.renderState)}}for(let q=0;q<y.length;q++){const N=M[q],G=y[q];N!==null&&G!==void 0&&G.update(N,V,h||a)}W&&W(I,V),V.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:V}),g=null}const it=new Qu;it.setAnimationLoop(Z),this.setAnimationLoop=function(I){W=I},this.dispose=function(){}}}const Ei=new Rn,nv=new he;function iv(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Zu(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,E,y,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),c(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,E,y):p.isSpriteMaterial?h(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===tn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===tn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const E=t.get(p),y=E.envMap,M=E.envMapRotation;y&&(m.envMap.value=y,Ei.copy(M),Ei.x*=-1,Ei.y*=-1,Ei.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ei.y*=-1,Ei.z*=-1),m.envMapRotation.value.setFromMatrix4(nv.makeRotationFromEuler(Ei)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,E,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*E,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function c(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,E){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===tn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const E=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function sv(n,t,e,i){let s={},r={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,y){const M=y.program;i.uniformBlockBinding(E,M)}function h(E,y){let M=s[E.id];M===void 0&&(g(E),M=u(E),s[E.id]=M,E.addEventListener("dispose",m));const P=y.program;i.updateUBOMapping(E,P);const S=t.render.frame;r[E.id]!==S&&(c(E),r[E.id]=S)}function u(E){const y=d();E.__bindingPointIndex=y;const M=n.createBuffer(),P=E.__size,S=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,P,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,M),M}function d(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function c(E){const y=s[E.id],M=E.uniforms,P=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let S=0,k=M.length;S<k;S++){const T=Array.isArray(M[S])?M[S]:[M[S]];for(let x=0,_=T.length;x<_;x++){const A=T[x];if(f(A,S,x,P)===!0){const C=A.__offset,w=Array.isArray(A.value)?A.value:[A.value];let L=0;for(let R=0;R<w.length;R++){const b=w[R],O=v(b);typeof b=="number"||typeof b=="boolean"?(A.__data[0]=b,n.bufferSubData(n.UNIFORM_BUFFER,C+L,A.__data)):b.isMatrix3?(A.__data[0]=b.elements[0],A.__data[1]=b.elements[1],A.__data[2]=b.elements[2],A.__data[3]=0,A.__data[4]=b.elements[3],A.__data[5]=b.elements[4],A.__data[6]=b.elements[5],A.__data[7]=0,A.__data[8]=b.elements[6],A.__data[9]=b.elements[7],A.__data[10]=b.elements[8],A.__data[11]=0):(b.toArray(A.__data,L),L+=O.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,C,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(E,y,M,P){const S=E.value,k=y+"_"+M;if(P[k]===void 0)return typeof S=="number"||typeof S=="boolean"?P[k]=S:P[k]=S.clone(),!0;{const T=P[k];if(typeof S=="number"||typeof S=="boolean"){if(T!==S)return P[k]=S,!0}else if(T.equals(S)===!1)return T.copy(S),!0}return!1}function g(E){const y=E.uniforms;let M=0;const P=16;for(let k=0,T=y.length;k<T;k++){const x=Array.isArray(y[k])?y[k]:[y[k]];for(let _=0,A=x.length;_<A;_++){const C=x[_],w=Array.isArray(C.value)?C.value:[C.value];for(let L=0,R=w.length;L<R;L++){const b=w[L],O=v(b),U=M%P,H=U%O.boundary,$=U+H;M+=H,$!==0&&P-$<O.storage&&(M+=P-$),C.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=M,M+=O.storage}}}const S=M%P;return S>0&&(M+=P-S),E.__size=M,E.__cache={},this}function v(E){const y={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(y.boundary=4,y.storage=4):E.isVector2?(y.boundary=8,y.storage=8):E.isVector3||E.isColor?(y.boundary=16,y.storage=12):E.isVector4?(y.boundary=16,y.storage=16):E.isMatrix3?(y.boundary=48,y.storage=48):E.isMatrix4?(y.boundary=64,y.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),y}function m(E){const y=E.target;y.removeEventListener("dispose",m);const M=a.indexOf(y.__bindingPointIndex);a.splice(M,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(const E in s)n.deleteBuffer(s[E]);a=[],s={},r={}}return{bind:l,update:h,dispose:p}}class ad{constructor(t={}){const{canvas:e=jf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:c=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const E=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=rn,this.toneMapping=fi,this.toneMappingExposure=1;const M=this;let P=!1,S=0,k=0,T=null,x=-1,_=null;const A=new we,C=new we;let w=null;const L=new ee(0);let R=0,b=e.width,O=e.height,U=1,H=null,$=null;const W=new we(0,0,b,O),Z=new we(0,0,b,O);let it=!1;const I=new tc;let V=!1,q=!1;const N=new he,G=new he,j=new J,Y=new we,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let K=!1;function X(){return T===null?U:1}let z=i;function dt(F,tt){return e.getContext(F,tt)}try{const F={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Wl}`),e.addEventListener("webglcontextlost",gt,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),z===null){const tt="webgl2";if(z=dt(tt,F),z===null)throw dt(tt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(F){throw console.error("THREE.WebGLRenderer: "+F.message),F}let ot,rt,ft,wt,xt,B,D,nt,ht,mt,pt,Pt,St,Mt,It,_t,yt,Lt,Nt,At,Zt,Xt,me,Q;function Ct(){ot=new hg(z),ot.init(),Xt=new K1(z,ot),rt=new sg(z,ot,t,Xt),ft=new X1(z,ot),rt.reverseDepthBuffer&&c&&ft.buffers.depth.setReversed(!0),wt=new fg(z),xt=new k1,B=new Y1(z,ot,ft,xt,rt,Xt,wt),D=new ag(M),nt=new cg(M),ht=new yp(z),me=new ng(z,ht),mt=new ug(z,ht,wt,me),pt=new mg(z,mt,ht,wt),Nt=new pg(z,rt,B),_t=new rg(xt),Pt=new R1(M,D,nt,ot,rt,me,_t),St=new iv(M,xt),Mt=new D1,It=new I1(ot),Lt=new eg(M,D,nt,ft,pt,f,l),yt=new G1(M,pt,rt),Q=new sv(z,wt,rt,ft),At=new ig(z,ot,wt),Zt=new dg(z,ot,wt),wt.programs=Pt.programs,M.capabilities=rt,M.extensions=ot,M.properties=xt,M.renderLists=Mt,M.shadowMap=yt,M.state=ft,M.info=wt}Ct();const ut=new ev(M,z);this.xr=ut,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const F=ot.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){const F=ot.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(F){F!==void 0&&(U=F,this.setSize(b,O,!1))},this.getSize=function(F){return F.set(b,O)},this.setSize=function(F,tt,lt=!0){if(ut.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}b=F,O=tt,e.width=Math.floor(F*U),e.height=Math.floor(tt*U),lt===!0&&(e.style.width=F+"px",e.style.height=tt+"px"),this.setViewport(0,0,F,tt)},this.getDrawingBufferSize=function(F){return F.set(b*U,O*U).floor()},this.setDrawingBufferSize=function(F,tt,lt){b=F,O=tt,U=lt,e.width=Math.floor(F*lt),e.height=Math.floor(tt*lt),this.setViewport(0,0,F,tt)},this.getCurrentViewport=function(F){return F.copy(A)},this.getViewport=function(F){return F.copy(W)},this.setViewport=function(F,tt,lt,ct){F.isVector4?W.set(F.x,F.y,F.z,F.w):W.set(F,tt,lt,ct),ft.viewport(A.copy(W).multiplyScalar(U).round())},this.getScissor=function(F){return F.copy(Z)},this.setScissor=function(F,tt,lt,ct){F.isVector4?Z.set(F.x,F.y,F.z,F.w):Z.set(F,tt,lt,ct),ft.scissor(C.copy(Z).multiplyScalar(U).round())},this.getScissorTest=function(){return it},this.setScissorTest=function(F){ft.setScissorTest(it=F)},this.setOpaqueSort=function(F){H=F},this.setTransparentSort=function(F){$=F},this.getClearColor=function(F){return F.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor.apply(Lt,arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha.apply(Lt,arguments)},this.clear=function(F=!0,tt=!0,lt=!0){let ct=0;if(F){let et=!1;if(T!==null){const Et=T.texture.format;et=Et===ql||Et===Zl||Et===Kl}if(et){const Et=T.texture.type,kt=Et===Jn||Et===zi||Et===ir||Et===bs||Et===jl||Et===Yl,Ot=Lt.getClearColor(),Ft=Lt.getClearAlpha(),Ht=Ot.r,Gt=Ot.g,zt=Ot.b;kt?(g[0]=Ht,g[1]=Gt,g[2]=zt,g[3]=Ft,z.clearBufferuiv(z.COLOR,0,g)):(v[0]=Ht,v[1]=Gt,v[2]=zt,v[3]=Ft,z.clearBufferiv(z.COLOR,0,v))}else ct|=z.COLOR_BUFFER_BIT}tt&&(ct|=z.DEPTH_BUFFER_BIT),lt&&(ct|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),Mt.dispose(),It.dispose(),xt.dispose(),D.dispose(),nt.dispose(),pt.dispose(),me.dispose(),Q.dispose(),Pt.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",mc),ut.removeEventListener("sessionend",gc),vi.stop()};function gt(F){F.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Dt(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const F=wt.autoReset,tt=yt.enabled,lt=yt.autoUpdate,ct=yt.needsUpdate,et=yt.type;Ct(),wt.autoReset=F,yt.enabled=tt,yt.autoUpdate=lt,yt.needsUpdate=ct,yt.type=et}function Rt(F){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function $t(F){const tt=F.target;tt.removeEventListener("dispose",$t),Ee(tt)}function Ee(F){ze(F),xt.remove(F)}function ze(F){const tt=xt.get(F).programs;tt!==void 0&&(tt.forEach(function(lt){Pt.releaseProgram(lt)}),F.isShaderMaterial&&Pt.releaseShaderCache(F))}this.renderBufferDirect=function(F,tt,lt,ct,et,Et){tt===null&&(tt=st);const kt=et.isMesh&&et.matrixWorld.determinant()<0,Ot=tf(F,tt,lt,ct,et);ft.setMaterial(ct,kt);let Ft=lt.index,Ht=1;if(ct.wireframe===!0){if(Ft=mt.getWireframeAttribute(lt),Ft===void 0)return;Ht=2}const Gt=lt.drawRange,zt=lt.attributes.position;let ne=Gt.start*Ht,ge=(Gt.start+Gt.count)*Ht;Et!==null&&(ne=Math.max(ne,Et.start*Ht),ge=Math.min(ge,(Et.start+Et.count)*Ht)),Ft!==null?(ne=Math.max(ne,0),ge=Math.min(ge,Ft.count)):zt!=null&&(ne=Math.max(ne,0),ge=Math.min(ge,zt.count));const ve=ge-ne;if(ve<0||ve===1/0)return;me.setup(et,ct,Ot,lt,Ft);let Ze,se=At;if(Ft!==null&&(Ze=ht.get(Ft),se=Zt,se.setIndex(Ze)),et.isMesh)ct.wireframe===!0?(ft.setLineWidth(ct.wireframeLinewidth*X()),se.setMode(z.LINES)):se.setMode(z.TRIANGLES);else if(et.isLine){let Bt=ct.linewidth;Bt===void 0&&(Bt=1),ft.setLineWidth(Bt*X()),et.isLineSegments?se.setMode(z.LINES):et.isLineLoop?se.setMode(z.LINE_LOOP):se.setMode(z.LINE_STRIP)}else et.isPoints?se.setMode(z.POINTS):et.isSprite&&se.setMode(z.TRIANGLES);if(et.isBatchedMesh)if(et._multiDrawInstances!==null)se.renderMultiDrawInstances(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount,et._multiDrawInstances);else if(ot.get("WEBGL_multi_draw"))se.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{const Bt=et._multiDrawStarts,Dn=et._multiDrawCounts,re=et._multiDrawCount,fn=Ft?ht.get(Ft).bytesPerElement:1,Gi=xt.get(ct).currentProgram.getUniforms();for(let en=0;en<re;en++)Gi.setValue(z,"_gl_DrawID",en),se.render(Bt[en]/fn,Dn[en])}else if(et.isInstancedMesh)se.renderInstances(ne,ve,et.count);else if(lt.isInstancedBufferGeometry){const Bt=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,Dn=Math.min(lt.instanceCount,Bt);se.renderInstances(ne,ve,Dn)}else se.render(ne,ve)};function ae(F,tt,lt){F.transparent===!0&&F.side===Wn&&F.forceSinglePass===!1?(F.side=tn,F.needsUpdate=!0,gr(F,tt,lt),F.side=mi,F.needsUpdate=!0,gr(F,tt,lt),F.side=Wn):gr(F,tt,lt)}this.compile=function(F,tt,lt=null){lt===null&&(lt=F),p=It.get(lt),p.init(tt),y.push(p),lt.traverseVisible(function(et){et.isLight&&et.layers.test(tt.layers)&&(p.pushLight(et),et.castShadow&&p.pushShadow(et))}),F!==lt&&F.traverseVisible(function(et){et.isLight&&et.layers.test(tt.layers)&&(p.pushLight(et),et.castShadow&&p.pushShadow(et))}),p.setupLights();const ct=new Set;return F.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;const Et=et.material;if(Et)if(Array.isArray(Et))for(let kt=0;kt<Et.length;kt++){const Ot=Et[kt];ae(Ot,lt,et),ct.add(Ot)}else ae(Et,lt,et),ct.add(Et)}),y.pop(),p=null,ct},this.compileAsync=function(F,tt,lt=null){const ct=this.compile(F,tt,lt);return new Promise(et=>{function Et(){if(ct.forEach(function(kt){xt.get(kt).currentProgram.isReady()&&ct.delete(kt)}),ct.size===0){et(F);return}setTimeout(Et,10)}ot.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let dn=null;function Ln(F){dn&&dn(F)}function mc(){vi.stop()}function gc(){vi.start()}const vi=new Qu;vi.setAnimationLoop(Ln),typeof self<"u"&&vi.setContext(self),this.setAnimationLoop=function(F){dn=F,ut.setAnimationLoop(F),F===null?vi.stop():vi.start()},ut.addEventListener("sessionstart",mc),ut.addEventListener("sessionend",gc),this.render=function(F,tt){if(tt!==void 0&&tt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),tt.parent===null&&tt.matrixWorldAutoUpdate===!0&&tt.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(tt),tt=ut.getCamera()),F.isScene===!0&&F.onBeforeRender(M,F,tt,T),p=It.get(F,y.length),p.init(tt),y.push(p),G.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),I.setFromProjectionMatrix(G),q=this.localClippingEnabled,V=_t.init(this.clippingPlanes,q),m=Mt.get(F,E.length),m.init(),E.push(m),ut.enabled===!0&&ut.isPresenting===!0){const Et=M.xr.getDepthSensingMesh();Et!==null&&Fa(Et,tt,-1/0,M.sortObjects)}Fa(F,tt,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(H,$),K=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,K&&Lt.addToRenderList(m,F),this.info.render.frame++,V===!0&&_t.beginShadows();const lt=p.state.shadowsArray;yt.render(lt,F,tt),V===!0&&_t.endShadows(),this.info.autoReset===!0&&this.info.reset();const ct=m.opaque,et=m.transmissive;if(p.setupLights(),tt.isArrayCamera){const Et=tt.cameras;if(et.length>0)for(let kt=0,Ot=Et.length;kt<Ot;kt++){const Ft=Et[kt];_c(ct,et,F,Ft)}K&&Lt.render(F);for(let kt=0,Ot=Et.length;kt<Ot;kt++){const Ft=Et[kt];vc(m,F,Ft,Ft.viewport)}}else et.length>0&&_c(ct,et,F,tt),K&&Lt.render(F),vc(m,F,tt);T!==null&&(B.updateMultisampleRenderTarget(T),B.updateRenderTargetMipmap(T)),F.isScene===!0&&F.onAfterRender(M,F,tt),me.resetDefaultState(),x=-1,_=null,y.pop(),y.length>0?(p=y[y.length-1],V===!0&&_t.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function Fa(F,tt,lt,ct){if(F.visible===!1)return;if(F.layers.test(tt.layers)){if(F.isGroup)lt=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(tt);else if(F.isLight)p.pushLight(F),F.castShadow&&p.pushShadow(F);else if(F.isSprite){if(!F.frustumCulled||I.intersectsSprite(F)){ct&&Y.setFromMatrixPosition(F.matrixWorld).applyMatrix4(G);const kt=pt.update(F),Ot=F.material;Ot.visible&&m.push(F,kt,Ot,lt,Y.z,null)}}else if((F.isMesh||F.isLine||F.isPoints)&&(!F.frustumCulled||I.intersectsObject(F))){const kt=pt.update(F),Ot=F.material;if(ct&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),Y.copy(F.boundingSphere.center)):(kt.boundingSphere===null&&kt.computeBoundingSphere(),Y.copy(kt.boundingSphere.center)),Y.applyMatrix4(F.matrixWorld).applyMatrix4(G)),Array.isArray(Ot)){const Ft=kt.groups;for(let Ht=0,Gt=Ft.length;Ht<Gt;Ht++){const zt=Ft[Ht],ne=Ot[zt.materialIndex];ne&&ne.visible&&m.push(F,kt,ne,lt,Y.z,zt)}}else Ot.visible&&m.push(F,kt,Ot,lt,Y.z,null)}}const Et=F.children;for(let kt=0,Ot=Et.length;kt<Ot;kt++)Fa(Et[kt],tt,lt,ct)}function vc(F,tt,lt,ct){const et=F.opaque,Et=F.transmissive,kt=F.transparent;p.setupLightsView(lt),V===!0&&_t.setGlobalState(M.clippingPlanes,lt),ct&&ft.viewport(A.copy(ct)),et.length>0&&mr(et,tt,lt),Et.length>0&&mr(Et,tt,lt),kt.length>0&&mr(kt,tt,lt),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function _c(F,tt,lt,ct){if((lt.isScene===!0?lt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ct.id]===void 0&&(p.state.transmissionRenderTarget[ct.id]=new Ii(1,1,{generateMipmaps:!0,type:ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float")?dr:Jn,minFilter:Di,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:te.workingColorSpace}));const Et=p.state.transmissionRenderTarget[ct.id],kt=ct.viewport||A;Et.setSize(kt.z,kt.w);const Ot=M.getRenderTarget();M.setRenderTarget(Et),M.getClearColor(L),R=M.getClearAlpha(),R<1&&M.setClearColor(16777215,.5),M.clear(),K&&Lt.render(lt);const Ft=M.toneMapping;M.toneMapping=fi;const Ht=ct.viewport;if(ct.viewport!==void 0&&(ct.viewport=void 0),p.setupLightsView(ct),V===!0&&_t.setGlobalState(M.clippingPlanes,ct),mr(F,lt,ct),B.updateMultisampleRenderTarget(Et),B.updateRenderTargetMipmap(Et),ot.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let zt=0,ne=tt.length;zt<ne;zt++){const ge=tt[zt],ve=ge.object,Ze=ge.geometry,se=ge.material,Bt=ge.group;if(se.side===Wn&&ve.layers.test(ct.layers)){const Dn=se.side;se.side=tn,se.needsUpdate=!0,xc(ve,lt,ct,Ze,se,Bt),se.side=Dn,se.needsUpdate=!0,Gt=!0}}Gt===!0&&(B.updateMultisampleRenderTarget(Et),B.updateRenderTargetMipmap(Et))}M.setRenderTarget(Ot),M.setClearColor(L,R),Ht!==void 0&&(ct.viewport=Ht),M.toneMapping=Ft}function mr(F,tt,lt){const ct=tt.isScene===!0?tt.overrideMaterial:null;for(let et=0,Et=F.length;et<Et;et++){const kt=F[et],Ot=kt.object,Ft=kt.geometry,Ht=ct===null?kt.material:ct,Gt=kt.group;Ot.layers.test(lt.layers)&&xc(Ot,tt,lt,Ft,Ht,Gt)}}function xc(F,tt,lt,ct,et,Et){F.onBeforeRender(M,tt,lt,ct,et,Et),F.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),et.onBeforeRender(M,tt,lt,ct,F,Et),et.transparent===!0&&et.side===Wn&&et.forceSinglePass===!1?(et.side=tn,et.needsUpdate=!0,M.renderBufferDirect(lt,tt,ct,et,F,Et),et.side=mi,et.needsUpdate=!0,M.renderBufferDirect(lt,tt,ct,et,F,Et),et.side=Wn):M.renderBufferDirect(lt,tt,ct,et,F,Et),F.onAfterRender(M,tt,lt,ct,et,Et)}function gr(F,tt,lt){tt.isScene!==!0&&(tt=st);const ct=xt.get(F),et=p.state.lights,Et=p.state.shadowsArray,kt=et.state.version,Ot=Pt.getParameters(F,et.state,Et,tt,lt),Ft=Pt.getProgramCacheKey(Ot);let Ht=ct.programs;ct.environment=F.isMeshStandardMaterial?tt.environment:null,ct.fog=tt.fog,ct.envMap=(F.isMeshStandardMaterial?nt:D).get(F.envMap||ct.environment),ct.envMapRotation=ct.environment!==null&&F.envMap===null?tt.environmentRotation:F.envMapRotation,Ht===void 0&&(F.addEventListener("dispose",$t),Ht=new Map,ct.programs=Ht);let Gt=Ht.get(Ft);if(Gt!==void 0){if(ct.currentProgram===Gt&&ct.lightsStateVersion===kt)return Mc(F,Ot),Gt}else Ot.uniforms=Pt.getUniforms(F),F.onBeforeCompile(Ot,M),Gt=Pt.acquireProgram(Ot,Ft),Ht.set(Ft,Gt),ct.uniforms=Ot.uniforms;const zt=ct.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(zt.clippingPlanes=_t.uniform),Mc(F,Ot),ct.needsLights=nf(F),ct.lightsStateVersion=kt,ct.needsLights&&(zt.ambientLightColor.value=et.state.ambient,zt.lightProbe.value=et.state.probe,zt.directionalLights.value=et.state.directional,zt.directionalLightShadows.value=et.state.directionalShadow,zt.spotLights.value=et.state.spot,zt.spotLightShadows.value=et.state.spotShadow,zt.rectAreaLights.value=et.state.rectArea,zt.ltc_1.value=et.state.rectAreaLTC1,zt.ltc_2.value=et.state.rectAreaLTC2,zt.pointLights.value=et.state.point,zt.pointLightShadows.value=et.state.pointShadow,zt.hemisphereLights.value=et.state.hemi,zt.directionalShadowMap.value=et.state.directionalShadowMap,zt.directionalShadowMatrix.value=et.state.directionalShadowMatrix,zt.spotShadowMap.value=et.state.spotShadowMap,zt.spotLightMatrix.value=et.state.spotLightMatrix,zt.spotLightMap.value=et.state.spotLightMap,zt.pointShadowMap.value=et.state.pointShadowMap,zt.pointShadowMatrix.value=et.state.pointShadowMatrix),ct.currentProgram=Gt,ct.uniformsList=null,Gt}function yc(F){if(F.uniformsList===null){const tt=F.currentProgram.getUniforms();F.uniformsList=aa.seqWithValue(tt.seq,F.uniforms)}return F.uniformsList}function Mc(F,tt){const lt=xt.get(F);lt.outputColorSpace=tt.outputColorSpace,lt.batching=tt.batching,lt.batchingColor=tt.batchingColor,lt.instancing=tt.instancing,lt.instancingColor=tt.instancingColor,lt.instancingMorph=tt.instancingMorph,lt.skinning=tt.skinning,lt.morphTargets=tt.morphTargets,lt.morphNormals=tt.morphNormals,lt.morphColors=tt.morphColors,lt.morphTargetsCount=tt.morphTargetsCount,lt.numClippingPlanes=tt.numClippingPlanes,lt.numIntersection=tt.numClipIntersection,lt.vertexAlphas=tt.vertexAlphas,lt.vertexTangents=tt.vertexTangents,lt.toneMapping=tt.toneMapping}function tf(F,tt,lt,ct,et){tt.isScene!==!0&&(tt=st),B.resetTextureUnits();const Et=tt.fog,kt=ct.isMeshStandardMaterial?tt.environment:null,Ot=T===null?M.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Cs,Ft=(ct.isMeshStandardMaterial?nt:D).get(ct.envMap||kt),Ht=ct.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,Gt=!!lt.attributes.tangent&&(!!ct.normalMap||ct.anisotropy>0),zt=!!lt.morphAttributes.position,ne=!!lt.morphAttributes.normal,ge=!!lt.morphAttributes.color;let ve=fi;ct.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(ve=M.toneMapping);const Ze=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,se=Ze!==void 0?Ze.length:0,Bt=xt.get(ct),Dn=p.state.lights;if(V===!0&&(q===!0||F!==_)){const ln=F===_&&ct.id===x;_t.setState(ct,F,ln)}let re=!1;ct.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==Dn.state.version||Bt.outputColorSpace!==Ot||et.isBatchedMesh&&Bt.batching===!1||!et.isBatchedMesh&&Bt.batching===!0||et.isBatchedMesh&&Bt.batchingColor===!0&&et.colorTexture===null||et.isBatchedMesh&&Bt.batchingColor===!1&&et.colorTexture!==null||et.isInstancedMesh&&Bt.instancing===!1||!et.isInstancedMesh&&Bt.instancing===!0||et.isSkinnedMesh&&Bt.skinning===!1||!et.isSkinnedMesh&&Bt.skinning===!0||et.isInstancedMesh&&Bt.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&Bt.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&Bt.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&Bt.instancingMorph===!1&&et.morphTexture!==null||Bt.envMap!==Ft||ct.fog===!0&&Bt.fog!==Et||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==_t.numPlanes||Bt.numIntersection!==_t.numIntersection)||Bt.vertexAlphas!==Ht||Bt.vertexTangents!==Gt||Bt.morphTargets!==zt||Bt.morphNormals!==ne||Bt.morphColors!==ge||Bt.toneMapping!==ve||Bt.morphTargetsCount!==se)&&(re=!0):(re=!0,Bt.__version=ct.version);let fn=Bt.currentProgram;re===!0&&(fn=gr(ct,tt,et));let Gi=!1,en=!1,Ds=!1;const _e=fn.getUniforms(),Sn=Bt.uniforms;if(ft.useProgram(fn.program)&&(Gi=!0,en=!0,Ds=!0),ct.id!==x&&(x=ct.id,en=!0),Gi||_!==F){ft.buffers.depth.getReversed()?(N.copy(F.projectionMatrix),Kf(N),Zf(N),_e.setValue(z,"projectionMatrix",N)):_e.setValue(z,"projectionMatrix",F.projectionMatrix),_e.setValue(z,"viewMatrix",F.matrixWorldInverse);const Qn=_e.map.cameraPosition;Qn!==void 0&&Qn.setValue(z,j.setFromMatrixPosition(F.matrixWorld)),rt.logarithmicDepthBuffer&&_e.setValue(z,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(ct.isMeshPhongMaterial||ct.isMeshToonMaterial||ct.isMeshLambertMaterial||ct.isMeshBasicMaterial||ct.isMeshStandardMaterial||ct.isShaderMaterial)&&_e.setValue(z,"isOrthographic",F.isOrthographicCamera===!0),_!==F&&(_=F,en=!0,Ds=!0)}if(et.isSkinnedMesh){_e.setOptional(z,et,"bindMatrix"),_e.setOptional(z,et,"bindMatrixInverse");const ln=et.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),_e.setValue(z,"boneTexture",ln.boneTexture,B))}et.isBatchedMesh&&(_e.setOptional(z,et,"batchingTexture"),_e.setValue(z,"batchingTexture",et._matricesTexture,B),_e.setOptional(z,et,"batchingIdTexture"),_e.setValue(z,"batchingIdTexture",et._indirectTexture,B),_e.setOptional(z,et,"batchingColorTexture"),et._colorsTexture!==null&&_e.setValue(z,"batchingColorTexture",et._colorsTexture,B));const Us=lt.morphAttributes;if((Us.position!==void 0||Us.normal!==void 0||Us.color!==void 0)&&Nt.update(et,lt,fn),(en||Bt.receiveShadow!==et.receiveShadow)&&(Bt.receiveShadow=et.receiveShadow,_e.setValue(z,"receiveShadow",et.receiveShadow)),ct.isMeshGouraudMaterial&&ct.envMap!==null&&(Sn.envMap.value=Ft,Sn.flipEnvMap.value=Ft.isCubeTexture&&Ft.isRenderTargetTexture===!1?-1:1),ct.isMeshStandardMaterial&&ct.envMap===null&&tt.environment!==null&&(Sn.envMapIntensity.value=tt.environmentIntensity),en&&(_e.setValue(z,"toneMappingExposure",M.toneMappingExposure),Bt.needsLights&&ef(Sn,Ds),Et&&ct.fog===!0&&St.refreshFogUniforms(Sn,Et),St.refreshMaterialUniforms(Sn,ct,U,O,p.state.transmissionRenderTarget[F.id]),aa.upload(z,yc(Bt),Sn,B)),ct.isShaderMaterial&&ct.uniformsNeedUpdate===!0&&(aa.upload(z,yc(Bt),Sn,B),ct.uniformsNeedUpdate=!1),ct.isSpriteMaterial&&_e.setValue(z,"center",et.center),_e.setValue(z,"modelViewMatrix",et.modelViewMatrix),_e.setValue(z,"normalMatrix",et.normalMatrix),_e.setValue(z,"modelMatrix",et.matrixWorld),ct.isShaderMaterial||ct.isRawShaderMaterial){const ln=ct.uniformsGroups;for(let Qn=0,ti=ln.length;Qn<ti;Qn++){const bc=ln[Qn];Q.update(bc,fn),Q.bind(bc,fn)}}return fn}function ef(F,tt){F.ambientLightColor.needsUpdate=tt,F.lightProbe.needsUpdate=tt,F.directionalLights.needsUpdate=tt,F.directionalLightShadows.needsUpdate=tt,F.pointLights.needsUpdate=tt,F.pointLightShadows.needsUpdate=tt,F.spotLights.needsUpdate=tt,F.spotLightShadows.needsUpdate=tt,F.rectAreaLights.needsUpdate=tt,F.hemisphereLights.needsUpdate=tt}function nf(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(F,tt,lt){xt.get(F.texture).__webglTexture=tt,xt.get(F.depthTexture).__webglTexture=lt;const ct=xt.get(F);ct.__hasExternalTextures=!0,ct.__autoAllocateDepthBuffer=lt===void 0,ct.__autoAllocateDepthBuffer||ot.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ct.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(F,tt){const lt=xt.get(F);lt.__webglFramebuffer=tt,lt.__useDefaultFramebuffer=tt===void 0},this.setRenderTarget=function(F,tt=0,lt=0){T=F,S=tt,k=lt;let ct=!0,et=null,Et=!1,kt=!1;if(F){const Ft=xt.get(F);if(Ft.__useDefaultFramebuffer!==void 0)ft.bindFramebuffer(z.FRAMEBUFFER,null),ct=!1;else if(Ft.__webglFramebuffer===void 0)B.setupRenderTarget(F);else if(Ft.__hasExternalTextures)B.rebindTextures(F,xt.get(F.texture).__webglTexture,xt.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){const zt=F.depthTexture;if(Ft.__boundDepthTexture!==zt){if(zt!==null&&xt.has(zt)&&(F.width!==zt.image.width||F.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");B.setupDepthRenderbuffer(F)}}const Ht=F.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(kt=!0);const Gt=xt.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(Gt[tt])?et=Gt[tt][lt]:et=Gt[tt],Et=!0):F.samples>0&&B.useMultisampledRTT(F)===!1?et=xt.get(F).__webglMultisampledFramebuffer:Array.isArray(Gt)?et=Gt[lt]:et=Gt,A.copy(F.viewport),C.copy(F.scissor),w=F.scissorTest}else A.copy(W).multiplyScalar(U).floor(),C.copy(Z).multiplyScalar(U).floor(),w=it;if(ft.bindFramebuffer(z.FRAMEBUFFER,et)&&ct&&ft.drawBuffers(F,et),ft.viewport(A),ft.scissor(C),ft.setScissorTest(w),Et){const Ft=xt.get(F.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ft.__webglTexture,lt)}else if(kt){const Ft=xt.get(F.texture),Ht=tt||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ft.__webglTexture,lt||0,Ht)}x=-1},this.readRenderTargetPixels=function(F,tt,lt,ct,et,Et,kt){if(!(F&&F.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=xt.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&kt!==void 0&&(Ot=Ot[kt]),Ot){ft.bindFramebuffer(z.FRAMEBUFFER,Ot);try{const Ft=F.texture,Ht=Ft.format,Gt=Ft.type;if(!rt.textureFormatReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!rt.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}tt>=0&&tt<=F.width-ct&&lt>=0&&lt<=F.height-et&&z.readPixels(tt,lt,ct,et,Xt.convert(Ht),Xt.convert(Gt),Et)}finally{const Ft=T!==null?xt.get(T).__webglFramebuffer:null;ft.bindFramebuffer(z.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(F,tt,lt,ct,et,Et,kt){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=xt.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&kt!==void 0&&(Ot=Ot[kt]),Ot){const Ft=F.texture,Ht=Ft.format,Gt=Ft.type;if(!rt.textureFormatReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!rt.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(tt>=0&&tt<=F.width-ct&&lt>=0&&lt<=F.height-et){ft.bindFramebuffer(z.FRAMEBUFFER,Ot);const zt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,zt),z.bufferData(z.PIXEL_PACK_BUFFER,Et.byteLength,z.STREAM_READ),z.readPixels(tt,lt,ct,et,Xt.convert(Ht),Xt.convert(Gt),0);const ne=T!==null?xt.get(T).__webglFramebuffer:null;ft.bindFramebuffer(z.FRAMEBUFFER,ne);const ge=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Yf(z,ge,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,zt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Et),z.deleteBuffer(zt),z.deleteSync(ge),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(F,tt=null,lt=0){F.isTexture!==!0&&(Xs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),tt=arguments[0]||null,F=arguments[1]);const ct=Math.pow(2,-lt),et=Math.floor(F.image.width*ct),Et=Math.floor(F.image.height*ct),kt=tt!==null?tt.x:0,Ot=tt!==null?tt.y:0;B.setTexture2D(F,0),z.copyTexSubImage2D(z.TEXTURE_2D,lt,0,0,kt,Ot,et,Et),ft.unbindTexture()},this.copyTextureToTexture=function(F,tt,lt=null,ct=null,et=0){F.isTexture!==!0&&(Xs("WebGLRenderer: copyTextureToTexture function signature has changed."),ct=arguments[0]||null,F=arguments[1],tt=arguments[2],et=arguments[3]||0,lt=null);let Et,kt,Ot,Ft,Ht,Gt,zt,ne,ge;const ve=F.isCompressedTexture?F.mipmaps[et]:F.image;lt!==null?(Et=lt.max.x-lt.min.x,kt=lt.max.y-lt.min.y,Ot=lt.isBox3?lt.max.z-lt.min.z:1,Ft=lt.min.x,Ht=lt.min.y,Gt=lt.isBox3?lt.min.z:0):(Et=ve.width,kt=ve.height,Ot=ve.depth||1,Ft=0,Ht=0,Gt=0),ct!==null?(zt=ct.x,ne=ct.y,ge=ct.z):(zt=0,ne=0,ge=0);const Ze=Xt.convert(tt.format),se=Xt.convert(tt.type);let Bt;tt.isData3DTexture?(B.setTexture3D(tt,0),Bt=z.TEXTURE_3D):tt.isDataArrayTexture||tt.isCompressedArrayTexture?(B.setTexture2DArray(tt,0),Bt=z.TEXTURE_2D_ARRAY):(B.setTexture2D(tt,0),Bt=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,tt.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,tt.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,tt.unpackAlignment);const Dn=z.getParameter(z.UNPACK_ROW_LENGTH),re=z.getParameter(z.UNPACK_IMAGE_HEIGHT),fn=z.getParameter(z.UNPACK_SKIP_PIXELS),Gi=z.getParameter(z.UNPACK_SKIP_ROWS),en=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,ve.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ve.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Ft),z.pixelStorei(z.UNPACK_SKIP_ROWS,Ht),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Gt);const Ds=F.isDataArrayTexture||F.isData3DTexture,_e=tt.isDataArrayTexture||tt.isData3DTexture;if(F.isRenderTargetTexture||F.isDepthTexture){const Sn=xt.get(F),Us=xt.get(tt),ln=xt.get(Sn.__renderTarget),Qn=xt.get(Us.__renderTarget);ft.bindFramebuffer(z.READ_FRAMEBUFFER,ln.__webglFramebuffer),ft.bindFramebuffer(z.DRAW_FRAMEBUFFER,Qn.__webglFramebuffer);for(let ti=0;ti<Ot;ti++)Ds&&z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,xt.get(F).__webglTexture,et,Gt+ti),F.isDepthTexture?(_e&&z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,xt.get(tt).__webglTexture,et,ge+ti),z.blitFramebuffer(Ft,Ht,Et,kt,zt,ne,Et,kt,z.DEPTH_BUFFER_BIT,z.NEAREST)):_e?z.copyTexSubImage3D(Bt,et,zt,ne,ge+ti,Ft,Ht,Et,kt):z.copyTexSubImage2D(Bt,et,zt,ne,ge+ti,Ft,Ht,Et,kt);ft.bindFramebuffer(z.READ_FRAMEBUFFER,null),ft.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else _e?F.isDataTexture||F.isData3DTexture?z.texSubImage3D(Bt,et,zt,ne,ge,Et,kt,Ot,Ze,se,ve.data):tt.isCompressedArrayTexture?z.compressedTexSubImage3D(Bt,et,zt,ne,ge,Et,kt,Ot,Ze,ve.data):z.texSubImage3D(Bt,et,zt,ne,ge,Et,kt,Ot,Ze,se,ve):F.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,et,zt,ne,Et,kt,Ze,se,ve.data):F.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,et,zt,ne,ve.width,ve.height,Ze,ve.data):z.texSubImage2D(z.TEXTURE_2D,et,zt,ne,Et,kt,Ze,se,ve);z.pixelStorei(z.UNPACK_ROW_LENGTH,Dn),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,re),z.pixelStorei(z.UNPACK_SKIP_PIXELS,fn),z.pixelStorei(z.UNPACK_SKIP_ROWS,Gi),z.pixelStorei(z.UNPACK_SKIP_IMAGES,en),et===0&&tt.generateMipmaps&&z.generateMipmap(Bt),ft.unbindTexture()},this.copyTextureToTexture3D=function(F,tt,lt=null,ct=null,et=0){return F.isTexture!==!0&&(Xs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),lt=arguments[0]||null,ct=arguments[1]||null,F=arguments[2],tt=arguments[3],et=arguments[4]||0),Xs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(F,tt,lt,ct,et)},this.initRenderTarget=function(F){xt.get(F).__webglFramebuffer===void 0&&B.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?B.setTextureCube(F,0):F.isData3DTexture?B.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?B.setTexture2DArray(F,0):B.setTexture2D(F,0),ft.unbindTexture()},this.resetState=function(){S=0,k=0,T=null,ft.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}}class od extends Ue{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class ws extends ks{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const da=new J,fa=new J,bh=new he,Bs=new Ra,zr=new Pa,po=new J,Eh=new J;class ld extends Ue{constructor(t=new He,e=new ws){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)da.fromBufferAttribute(e,s-1),fa.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=da.distanceTo(fa);t.setAttribute("lineDistance",new Ne(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),zr.copy(i.boundingSphere),zr.applyMatrix4(s),zr.radius+=r,t.ray.intersectsSphere(zr)===!1)return;bh.copy(s).invert(),Bs.copy(t.ray).applyMatrix4(bh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=this.isLineSegments?2:1,u=i.index,c=i.attributes.position;if(u!==null){const f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let v=f,m=g-1;v<m;v+=h){const p=u.getX(v),E=u.getX(v+1),y=Ir(this,t,Bs,l,p,E);y&&e.push(y)}if(this.isLineLoop){const v=u.getX(g-1),m=u.getX(f),p=Ir(this,t,Bs,l,v,m);p&&e.push(p)}}else{const f=Math.max(0,a.start),g=Math.min(c.count,a.start+a.count);for(let v=f,m=g-1;v<m;v+=h){const p=Ir(this,t,Bs,l,v,v+1);p&&e.push(p)}if(this.isLineLoop){const v=Ir(this,t,Bs,l,g-1,f);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Ir(n,t,e,i,s,r){const a=n.geometry.attributes.position;if(da.fromBufferAttribute(a,s),fa.fromBufferAttribute(a,r),e.distanceSqToSegment(da,fa,po,Eh)>i)return;po.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(po);if(!(l<t.near||l>t.far))return{distance:l,point:Eh.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}const Sh=new J,wh=new J;class pa extends ld{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Sh.fromBufferAttribute(e,s),wh.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Sh.distanceTo(wh);t.setAttribute("lineDistance",new Ne(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class rv extends Ye{constructor(t,e,i,s,r,a,o,l,h){super(t,e,i,s,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class kn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let s=0;const r=i.length;let a;e?a=e:a=t*i[r-1];let o=0,l=r-1,h;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),h=i[s]-a,h<0)o=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);const u=i[s],c=i[s+1]-u,f=(a-u)/c;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new bt:new J);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new J,s=[],r=[],a=[],o=new J,l=new he;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new J)}r[0]=new J,a[0]=new J;let h=Number.MAX_VALUE;const u=Math.abs(s[0].x),d=Math.abs(s[0].y),c=Math.abs(s[0].z);u<=h&&(h=u,i.set(1,0,0)),d<=h&&(h=d,i.set(0,1,0)),c<=h&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Fe(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Fe(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class nc extends kn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new bt){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),c=l-this.aX,f=h-this.aY;l=c*u-f*d+this.aX,h=c*d+f*u+this.aY}return i.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class av extends nc{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function ic(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,h){s(a,o,h*(o-r),h*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,h,u,d){let c=(a-r)/h-(o-r)/(h+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+d)+(l-o)/d;c*=u,f*=u,s(a,o,c,f)},calc:function(r){const a=r*r,o=a*r;return n+t*r+e*a+i*o}}}const Br=new J,mo=new ic,go=new ic,vo=new ic;class ov extends kn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new J){const i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let h,u;this.closed||o>0?h=s[(o-1)%r]:(Br.subVectors(s[0],s[1]).add(s[0]),h=Br);const d=s[o%r],c=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Br.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Br),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(h.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(c),f),m=Math.pow(c.distanceToSquared(u),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),mo.initNonuniformCatmullRom(h.x,d.x,c.x,u.x,g,v,m),go.initNonuniformCatmullRom(h.y,d.y,c.y,u.y,g,v,m),vo.initNonuniformCatmullRom(h.z,d.z,c.z,u.z,g,v,m)}else this.curveType==="catmullrom"&&(mo.initCatmullRom(h.x,d.x,c.x,u.x,this.tension),go.initCatmullRom(h.y,d.y,c.y,u.y,this.tension),vo.initCatmullRom(h.z,d.z,c.z,u.z,this.tension));return i.set(mo.calc(l),go.calc(l),vo.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new J().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Th(n,t,e,i,s){const r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function lv(n,t){const e=1-n;return e*e*t}function cv(n,t){return 2*(1-n)*n*t}function hv(n,t){return n*n*t}function Js(n,t,e,i){return lv(n,t)+cv(n,e)+hv(n,i)}function uv(n,t){const e=1-n;return e*e*e*t}function dv(n,t){const e=1-n;return 3*e*e*n*t}function fv(n,t){return 3*(1-n)*n*n*t}function pv(n,t){return n*n*n*t}function Qs(n,t,e,i,s){return uv(n,t)+dv(n,e)+fv(n,i)+pv(n,s)}class cd extends kn{constructor(t=new bt,e=new bt,i=new bt,s=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new bt){const i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Qs(t,s.x,r.x,a.x,o.x),Qs(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class mv extends kn{constructor(t=new J,e=new J,i=new J,s=new J){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new J){const i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Qs(t,s.x,r.x,a.x,o.x),Qs(t,s.y,r.y,a.y,o.y),Qs(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class hd extends kn{constructor(t=new bt,e=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new bt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class gv extends kn{constructor(t=new J,e=new J){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new J){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new J){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ud extends kn{constructor(t=new bt,e=new bt,i=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new bt){const i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Js(t,s.x,r.x,a.x),Js(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class vv extends kn{constructor(t=new J,e=new J,i=new J){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new J){const i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Js(t,s.x,r.x,a.x),Js(t,s.y,r.y,a.y),Js(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class dd extends kn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new bt){const i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],h=s[a],u=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(Th(o,l.x,h.x,u.x,d.x),Th(o,l.y,h.y,u.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new bt().fromArray(s))}return this}}var Sl=Object.freeze({__proto__:null,ArcCurve:av,CatmullRomCurve3:ov,CubicBezierCurve:cd,CubicBezierCurve3:mv,EllipseCurve:nc,LineCurve:hd,LineCurve3:gv,QuadraticBezierCurve:ud,QuadraticBezierCurve3:vv,SplineCurve:dd});class _v extends kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Sl[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const a=s[r]-i,o=this.curves[r],l=o.getLength(),h=l===0?0:1-a/l;return o.getPointAt(h,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let h=0;h<l.length;h++){const u=l[h];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new Sl[s.type]().fromJSON(s))}return this}}class Ah extends _v{constructor(t){super(),this.type="Path",this.currentPoint=new bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new hd(this.currentPoint.clone(),new bt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const r=new ud(this.currentPoint.clone(),new bt(t,e),new bt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){const o=new cd(this.currentPoint.clone(),new bt(t,e),new bt(i,s),new bt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new dd(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){const h=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+h,e+u,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){const h=new nc(t,e,i,s,r,a,o,l);if(this.curves.length>0){const d=h.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(h);const u=h.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class sc extends He{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const h=this;s=Math.floor(s),r=Math.floor(r);const u=[],d=[],c=[],f=[];let g=0;const v=[],m=i/2;let p=0;E(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Ne(d,3)),this.setAttribute("normal",new Ne(c,3)),this.setAttribute("uv",new Ne(f,2));function E(){const M=new J,P=new J;let S=0;const k=(e-t)/i;for(let T=0;T<=r;T++){const x=[],_=T/r,A=_*(e-t)+t;for(let C=0;C<=s;C++){const w=C/s,L=w*l+o,R=Math.sin(L),b=Math.cos(L);P.x=A*R,P.y=-_*i+m,P.z=A*b,d.push(P.x,P.y,P.z),M.set(R,k,b).normalize(),c.push(M.x,M.y,M.z),f.push(w,1-_),x.push(g++)}v.push(x)}for(let T=0;T<s;T++)for(let x=0;x<r;x++){const _=v[x][T],A=v[x+1][T],C=v[x+1][T+1],w=v[x][T+1];(t>0||x!==0)&&(u.push(_,A,w),S+=3),(e>0||x!==r-1)&&(u.push(A,C,w),S+=3)}h.addGroup(p,S,0),p+=S}function y(M){const P=g,S=new bt,k=new J;let T=0;const x=M===!0?t:e,_=M===!0?1:-1;for(let C=1;C<=s;C++)d.push(0,m*_,0),c.push(0,_,0),f.push(.5,.5),g++;const A=g;for(let C=0;C<=s;C++){const L=C/s*l+o,R=Math.cos(L),b=Math.sin(L);k.x=x*b,k.y=m*_,k.z=x*R,d.push(k.x,k.y,k.z),c.push(0,_,0),S.x=R*.5+.5,S.y=b*.5*_+.5,f.push(S.x,S.y),g++}for(let C=0;C<s;C++){const w=P+C,L=A+C;M===!0?u.push(L,L+1,w):u.push(L+1,L,w),T+=3}h.addGroup(p,T,M===!0?1:2),p+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sc(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}const Vr=new J,Hr=new J,_o=new J,$r=new hn;class fd extends He{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const s=Math.pow(10,4),r=Math.cos(qs*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,h=[0,0,0],u=["a","b","c"],d=new Array(3),c={},f=[];for(let g=0;g<l;g+=3){a?(h[0]=a.getX(g),h[1]=a.getX(g+1),h[2]=a.getX(g+2)):(h[0]=g,h[1]=g+1,h[2]=g+2);const{a:v,b:m,c:p}=$r;if(v.fromBufferAttribute(o,h[0]),m.fromBufferAttribute(o,h[1]),p.fromBufferAttribute(o,h[2]),$r.getNormal(_o),d[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,d[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,d[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let E=0;E<3;E++){const y=(E+1)%3,M=d[E],P=d[y],S=$r[u[E]],k=$r[u[y]],T=`${M}_${P}`,x=`${P}_${M}`;x in c&&c[x]?(_o.dot(c[x].normal)<=r&&(f.push(S.x,S.y,S.z),f.push(k.x,k.y,k.z)),c[x]=null):T in c||(c[T]={index0:h[E],index1:h[y],normal:_o.clone()})}}for(const g in c)if(c[g]){const{index0:v,index1:m}=c[g];Vr.fromBufferAttribute(o,v),Hr.fromBufferAttribute(o,m),f.push(Vr.x,Vr.y,Vr.z),f.push(Hr.x,Hr.y,Hr.z)}this.setAttribute("position",new Ne(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class wl extends Ah{constructor(t){super(t),this.uuid=Ps(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new Ah().fromJSON(s))}return this}}const xv={triangulate:function(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let r=pd(n,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,h,u,d,c,f;if(i&&(r=Sv(n,t,r,e)),n.length>80*e){o=h=n[0],l=u=n[1];for(let g=e;g<s;g+=e)d=n[g],c=n[g+1],d<o&&(o=d),c<l&&(l=c),d>h&&(h=d),c>u&&(u=c);f=Math.max(h-o,u-l),f=f!==0?32767/f:0}return sr(r,a,e,o,l,f,0),a}};function pd(n,t,e,i,s){let r,a;if(s===Nv(n,t,e,i)>0)for(r=t;r<e;r+=i)a=Ch(r,n[r],n[r+1],a);else for(r=e-i;r>=t;r-=i)a=Ch(r,n[r],n[r+1],a);return a&&Da(a,a.next)&&(ar(a),a=a.next),a}function Vi(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Da(e,e.next)||be(e.prev,e,e.next)===0)){if(ar(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function sr(n,t,e,i,s,r,a){if(!n)return;!a&&r&&Pv(n,i,s,r);let o=n,l,h;for(;n.prev!==n.next;){if(l=n.prev,h=n.next,r?Mv(n,i,s,r):yv(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(h.i/e|0),ar(n),n=h.next,o=h.next;continue}if(n=h,n===o){a?a===1?(n=bv(Vi(n),t,e),sr(n,t,e,i,s,r,2)):a===2&&Ev(n,t,e,i,s,r):sr(Vi(n),t,e,i,s,r,1);break}}}function yv(n){const t=n.prev,e=n,i=n.next;if(be(t,e,i)>=0)return!1;const s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,h=i.y,u=s<r?s<a?s:a:r<a?r:a,d=o<l?o<h?o:h:l<h?l:h,c=s>r?s>a?s:a:r>a?r:a,f=o>l?o>h?o:h:l>h?l:h;let g=i.next;for(;g!==t;){if(g.x>=u&&g.x<=c&&g.y>=d&&g.y<=f&&fs(s,o,r,l,a,h,g.x,g.y)&&be(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Mv(n,t,e,i){const s=n.prev,r=n,a=n.next;if(be(s,r,a)>=0)return!1;const o=s.x,l=r.x,h=a.x,u=s.y,d=r.y,c=a.y,f=o<l?o<h?o:h:l<h?l:h,g=u<d?u<c?u:c:d<c?d:c,v=o>l?o>h?o:h:l>h?l:h,m=u>d?u>c?u:c:d>c?d:c,p=Tl(f,g,t,e,i),E=Tl(v,m,t,e,i);let y=n.prevZ,M=n.nextZ;for(;y&&y.z>=p&&M&&M.z<=E;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&fs(o,u,l,d,h,c,y.x,y.y)&&be(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=f&&M.x<=v&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&fs(o,u,l,d,h,c,M.x,M.y)&&be(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&fs(o,u,l,d,h,c,y.x,y.y)&&be(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=E;){if(M.x>=f&&M.x<=v&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&fs(o,u,l,d,h,c,M.x,M.y)&&be(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function bv(n,t,e){let i=n;do{const s=i.prev,r=i.next.next;!Da(s,r)&&md(s,i,i.next,r)&&rr(s,r)&&rr(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),ar(i),ar(i.next),i=n=r),i=i.next}while(i!==n);return Vi(i)}function Ev(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Lv(a,o)){let l=gd(a,o);a=Vi(a,a.next),l=Vi(l,l.next),sr(a,t,e,i,s,r,0),sr(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Sv(n,t,e,i){const s=[];let r,a,o,l,h;for(r=0,a=t.length;r<a;r++)o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,h=pd(n,o,l,i,!1),h===h.next&&(h.steiner=!0),s.push(kv(h));for(s.sort(wv),r=0;r<s.length;r++)e=Tv(s[r],e);return e}function wv(n,t){return n.x-t.x}function Tv(n,t){const e=Av(n,t);if(!e)return t;const i=gd(e,n);return Vi(i,i.next),Vi(e,e.next)}function Av(n,t){let e=t,i=-1/0,s;const r=n.x,a=n.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const c=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(c<=r&&c>i&&(i=c,s=e.x<e.next.x?e:e.next,c===r))return s}e=e.next}while(e!==t);if(!s)return null;const o=s,l=s.x,h=s.y;let u=1/0,d;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&fs(a<h?r:i,a,l,h,a<h?i:r,a,e.x,e.y)&&(d=Math.abs(a-e.y)/(r-e.x),rr(e,n)&&(d<u||d===u&&(e.x>s.x||e.x===s.x&&Cv(s,e)))&&(s=e,u=d)),e=e.next;while(e!==o);return s}function Cv(n,t){return be(n.prev,n,t.prev)<0&&be(t.next,n,n.next)<0}function Pv(n,t,e,i){let s=n;do s.z===0&&(s.z=Tl(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Rv(s)}function Rv(n){let t,e,i,s,r,a,o,l,h=1;do{for(e=n,n=null,r=null,a=0;e;){for(a++,i=e,o=0,t=0;t<h&&(o++,i=i.nextZ,!!i);t++);for(l=h;o>0||l>0&&i;)o!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,o--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,h*=2}while(a>1);return n}function Tl(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function kv(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function fs(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function Lv(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Dv(n,t)&&(rr(n,t)&&rr(t,n)&&Uv(n,t)&&(be(n.prev,n,t.prev)||be(n,t.prev,t))||Da(n,t)&&be(n.prev,n,n.next)>0&&be(t.prev,t,t.next)>0)}function be(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Da(n,t){return n.x===t.x&&n.y===t.y}function md(n,t,e,i){const s=Wr(be(n,t,e)),r=Wr(be(n,t,i)),a=Wr(be(e,i,n)),o=Wr(be(e,i,t));return!!(s!==r&&a!==o||s===0&&Gr(n,e,t)||r===0&&Gr(n,i,t)||a===0&&Gr(e,n,i)||o===0&&Gr(e,t,i))}function Gr(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Wr(n){return n>0?1:n<0?-1:0}function Dv(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&md(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function rr(n,t){return be(n.prev,n,n.next)<0?be(n,t,n.next)>=0&&be(n,n.prev,t)>=0:be(n,t,n.prev)<0||be(n,n.next,t)<0}function Uv(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function gd(n,t){const e=new Al(n.i,n.x,n.y),i=new Al(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Ch(n,t,e,i){const s=new Al(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ar(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Al(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Nv(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}class Oi{static area(t){const e=t.length;let i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return Oi.area(t)<0}static triangulateShape(t,e){const i=[],s=[],r=[];Ph(t),Rh(i,t);let a=t.length;e.forEach(Ph);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Rh(i,e[l]);const o=xv.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Ph(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Rh(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class ma extends He{constructor(t=new wl([new bt(.5,.5),new bt(-.5,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){const h=t[o];a(h)}this.setAttribute("position",new Ne(s,3)),this.setAttribute("uv",new Ne(r,2)),this.computeVertexNormals();function a(o){const l=[],h=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let c=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,E=e.UVGenerator!==void 0?e.UVGenerator:Ov;let y,M=!1,P,S,k,T;p&&(y=p.getSpacedPoints(u),M=!0,c=!1,P=p.computeFrenetFrames(u,!1),S=new J,k=new J,T=new J),c||(m=0,f=0,g=0,v=0);const x=o.extractPoints(h);let _=x.shape;const A=x.holes;if(!Oi.isClockWise(_)){_=_.reverse();for(let K=0,X=A.length;K<X;K++){const z=A[K];Oi.isClockWise(z)&&(A[K]=z.reverse())}}const w=Oi.triangulateShape(_,A),L=_;for(let K=0,X=A.length;K<X;K++){const z=A[K];_=_.concat(z)}function R(K,X,z){return X||console.error("THREE.ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(X,z)}const b=_.length,O=w.length;function U(K,X,z){let dt,ot,rt;const ft=K.x-X.x,wt=K.y-X.y,xt=z.x-K.x,B=z.y-K.y,D=ft*ft+wt*wt,nt=ft*B-wt*xt;if(Math.abs(nt)>Number.EPSILON){const ht=Math.sqrt(D),mt=Math.sqrt(xt*xt+B*B),pt=X.x-wt/ht,Pt=X.y+ft/ht,St=z.x-B/mt,Mt=z.y+xt/mt,It=((St-pt)*B-(Mt-Pt)*xt)/(ft*B-wt*xt);dt=pt+ft*It-K.x,ot=Pt+wt*It-K.y;const _t=dt*dt+ot*ot;if(_t<=2)return new bt(dt,ot);rt=Math.sqrt(_t/2)}else{let ht=!1;ft>Number.EPSILON?xt>Number.EPSILON&&(ht=!0):ft<-Number.EPSILON?xt<-Number.EPSILON&&(ht=!0):Math.sign(wt)===Math.sign(B)&&(ht=!0),ht?(dt=-wt,ot=ft,rt=Math.sqrt(D)):(dt=ft,ot=wt,rt=Math.sqrt(D/2))}return new bt(dt/rt,ot/rt)}const H=[];for(let K=0,X=L.length,z=X-1,dt=K+1;K<X;K++,z++,dt++)z===X&&(z=0),dt===X&&(dt=0),H[K]=U(L[K],L[z],L[dt]);const $=[];let W,Z=H.concat();for(let K=0,X=A.length;K<X;K++){const z=A[K];W=[];for(let dt=0,ot=z.length,rt=ot-1,ft=dt+1;dt<ot;dt++,rt++,ft++)rt===ot&&(rt=0),ft===ot&&(ft=0),W[dt]=U(z[dt],z[rt],z[ft]);$.push(W),Z=Z.concat(W)}for(let K=0;K<m;K++){const X=K/m,z=f*Math.cos(X*Math.PI/2),dt=g*Math.sin(X*Math.PI/2)+v;for(let ot=0,rt=L.length;ot<rt;ot++){const ft=R(L[ot],H[ot],dt);N(ft.x,ft.y,-z)}for(let ot=0,rt=A.length;ot<rt;ot++){const ft=A[ot];W=$[ot];for(let wt=0,xt=ft.length;wt<xt;wt++){const B=R(ft[wt],W[wt],dt);N(B.x,B.y,-z)}}}const it=g+v;for(let K=0;K<b;K++){const X=c?R(_[K],Z[K],it):_[K];M?(k.copy(P.normals[0]).multiplyScalar(X.x),S.copy(P.binormals[0]).multiplyScalar(X.y),T.copy(y[0]).add(k).add(S),N(T.x,T.y,T.z)):N(X.x,X.y,0)}for(let K=1;K<=u;K++)for(let X=0;X<b;X++){const z=c?R(_[X],Z[X],it):_[X];M?(k.copy(P.normals[K]).multiplyScalar(z.x),S.copy(P.binormals[K]).multiplyScalar(z.y),T.copy(y[K]).add(k).add(S),N(T.x,T.y,T.z)):N(z.x,z.y,d/u*K)}for(let K=m-1;K>=0;K--){const X=K/m,z=f*Math.cos(X*Math.PI/2),dt=g*Math.sin(X*Math.PI/2)+v;for(let ot=0,rt=L.length;ot<rt;ot++){const ft=R(L[ot],H[ot],dt);N(ft.x,ft.y,d+z)}for(let ot=0,rt=A.length;ot<rt;ot++){const ft=A[ot];W=$[ot];for(let wt=0,xt=ft.length;wt<xt;wt++){const B=R(ft[wt],W[wt],dt);M?N(B.x,B.y+y[u-1].y,y[u-1].x+z):N(B.x,B.y,d+z)}}}I(),V();function I(){const K=s.length/3;if(c){let X=0,z=b*X;for(let dt=0;dt<O;dt++){const ot=w[dt];G(ot[2]+z,ot[1]+z,ot[0]+z)}X=u+m*2,z=b*X;for(let dt=0;dt<O;dt++){const ot=w[dt];G(ot[0]+z,ot[1]+z,ot[2]+z)}}else{for(let X=0;X<O;X++){const z=w[X];G(z[2],z[1],z[0])}for(let X=0;X<O;X++){const z=w[X];G(z[0]+b*u,z[1]+b*u,z[2]+b*u)}}i.addGroup(K,s.length/3-K,0)}function V(){const K=s.length/3;let X=0;q(L,X),X+=L.length;for(let z=0,dt=A.length;z<dt;z++){const ot=A[z];q(ot,X),X+=ot.length}i.addGroup(K,s.length/3-K,1)}function q(K,X){let z=K.length;for(;--z>=0;){const dt=z;let ot=z-1;ot<0&&(ot=K.length-1);for(let rt=0,ft=u+m*2;rt<ft;rt++){const wt=b*rt,xt=b*(rt+1),B=X+dt+wt,D=X+ot+wt,nt=X+ot+xt,ht=X+dt+xt;j(B,D,nt,ht)}}}function N(K,X,z){l.push(K),l.push(X),l.push(z)}function G(K,X,z){Y(K),Y(X),Y(z);const dt=s.length/3,ot=E.generateTopUV(i,s,dt-3,dt-2,dt-1);st(ot[0]),st(ot[1]),st(ot[2])}function j(K,X,z,dt){Y(K),Y(X),Y(dt),Y(X),Y(z),Y(dt);const ot=s.length/3,rt=E.generateSideWallUV(i,s,ot-6,ot-3,ot-2,ot-1);st(rt[0]),st(rt[1]),st(rt[3]),st(rt[1]),st(rt[2]),st(rt[3])}function Y(K){s.push(l[K*3+0]),s.push(l[K*3+1]),s.push(l[K*3+2])}function st(K){r.push(K.x),r.push(K.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Fv(e,i,t)}static fromJSON(t,e){const i=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];i.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Sl[s.type]().fromJSON(s)),new ma(i,t.options)}}const Ov={generateTopUV:function(n,t,e,i,s){const r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],h=t[s*3],u=t[s*3+1];return[new bt(r,a),new bt(o,l),new bt(h,u)]},generateSideWallUV:function(n,t,e,i,s,r){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],h=t[i*3],u=t[i*3+1],d=t[i*3+2],c=t[s*3],f=t[s*3+1],g=t[s*3+2],v=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-u)<Math.abs(a-h)?[new bt(a,1-l),new bt(h,1-d),new bt(c,1-g),new bt(v,1-p)]:[new bt(o,1-l),new bt(u,1-d),new bt(f,1-g),new bt(m,1-p)]}};function Fv(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class We extends ks{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hu,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class vd extends Ue{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class _d extends vd{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ee(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const xo=new he,kh=new J,Lh=new J;class zv{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new tc,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;kh.setFromMatrixPosition(t.matrixWorld),e.position.copy(kh),Lh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Lh),e.updateMatrixWorld(),xo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xo),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(xo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Iv extends zv{constructor(){super(new td(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class xd extends vd{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.target=new Ue,this.shadow=new Iv}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Dh=new he;class ga{constructor(t,e,i=0,s=1/0){this.ray=new Ra(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Jl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Dh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Dh),this}intersectObject(t,e=!0,i=[]){return Cl(t,this,i,e),i.sort(Uh),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Cl(t[s],this,i,e);return i.sort(Uh),i}}function Uh(n,t){return n.distance-t.distance}function Cl(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let a=0,o=r.length;a<o;a++)Cl(r[a],t,e,!0)}}class Nh{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Fe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Bv extends $i{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Wl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Wl);const Oh={type:"change"},rc={type:"start"},yd={type:"end"},Xr=new Ra,Fh=new ci,Vv=Math.cos(70*Xf.DEG2RAD),Ae=new J,Je=2*Math.PI,fe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},yo=1e-6;class Hv extends Bv{constructor(t,e=null){super(t,e),this.state=fe.NONE,this.enabled=!0,this.target=new J,this.cursor=new J,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Zn.ROTATE,MIDDLE:Zn.DOLLY,RIGHT:Zn.PAN},this.touches={ONE:us.ROTATE,TWO:us.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new J,this._lastQuaternion=new Bi,this._lastTargetPosition=new J,this._quat=new Bi().setFromUnitVectors(t.up,new J(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Nh,this._sphericalDelta=new Nh,this._scale=1,this._panOffset=new J,this._rotateStart=new bt,this._rotateEnd=new bt,this._rotateDelta=new bt,this._panStart=new bt,this._panEnd=new bt,this._panDelta=new bt,this._dollyStart=new bt,this._dollyEnd=new bt,this._dollyDelta=new bt,this._dollyDirection=new J,this._mouse=new bt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Gv.bind(this),this._onPointerDown=$v.bind(this),this._onPointerUp=Wv.bind(this),this._onContextMenu=Jv.bind(this),this._onMouseWheel=Yv.bind(this),this._onKeyDown=Kv.bind(this),this._onTouchStart=Zv.bind(this),this._onTouchMove=qv.bind(this),this._onMouseDown=Xv.bind(this),this._onMouseMove=jv.bind(this),this._interceptControlDown=Qv.bind(this),this._interceptControlUp=t_.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Oh),this.update(),this.state=fe.NONE}update(t=null){const e=this.object.position;Ae.copy(e).sub(this.target),Ae.applyQuaternion(this._quat),this._spherical.setFromVector3(Ae),this.autoRotate&&this.state===fe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Je:i>Math.PI&&(i-=Je),s<-Math.PI?s+=Je:s>Math.PI&&(s-=Je),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Ae.setFromSpherical(this._spherical),Ae.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ae),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=Ae.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const o=new J(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const h=new J(this._mouse.x,this._mouse.y,0);h.unproject(this.object),this.object.position.sub(h).add(o),this.object.updateMatrixWorld(),a=Ae.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Xr.origin.copy(this.object.position),Xr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Xr.direction))<Vv?this.object.lookAt(this.target):(Fh.setFromNormalAndCoplanarPoint(this.object.up,this.target),Xr.intersectPlane(Fh,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>yo||8*(1-this._lastQuaternion.dot(this.object.quaternion))>yo||this._lastTargetPosition.distanceToSquared(this.target)>yo?(this.dispatchEvent(Oh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Je/60*this.autoRotateSpeed*t:Je/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ae.setFromMatrixColumn(e,0),Ae.multiplyScalar(-t),this._panOffset.add(Ae)}_panUp(t,e){this.screenSpacePanning===!0?Ae.setFromMatrixColumn(e,1):(Ae.setFromMatrixColumn(e,0),Ae.crossVectors(this.object.up,Ae)),Ae.multiplyScalar(t),this._panOffset.add(Ae)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Ae.copy(s).sub(this.target);let r=Ae.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Je*this._rotateDelta.x/e.clientHeight),this._rotateUp(Je*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(Je*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-Je*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(Je*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-Je*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Je*this._rotateDelta.x/e.clientHeight),this._rotateUp(Je*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new bt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function $v(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function Gv(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Wv(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(yd),this.state=fe.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Xv(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Zn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=fe.DOLLY;break;case Zn.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=fe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=fe.ROTATE}break;case Zn.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=fe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=fe.PAN}break;default:this.state=fe.NONE}this.state!==fe.NONE&&this.dispatchEvent(rc)}function jv(n){switch(this.state){case fe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case fe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case fe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Yv(n){this.enabled===!1||this.enableZoom===!1||this.state!==fe.NONE||(n.preventDefault(),this.dispatchEvent(rc),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(yd))}function Kv(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function Zv(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case us.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=fe.TOUCH_ROTATE;break;case us.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=fe.TOUCH_PAN;break;default:this.state=fe.NONE}break;case 2:switch(this.touches.TWO){case us.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=fe.TOUCH_DOLLY_PAN;break;case us.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=fe.TOUCH_DOLLY_ROTATE;break;default:this.state=fe.NONE}break;default:this.state=fe.NONE}this.state!==fe.NONE&&this.dispatchEvent(rc)}function qv(n){switch(this._trackPointer(n),this.state){case fe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case fe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case fe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case fe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=fe.NONE}}function Jv(n){this.enabled!==!1&&n.preventDefault()}function Qv(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function t_(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function cs(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new He;let h=0;for(let u=0;u<n.length;++u){const d=n[u];let c=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in d.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),c++}if(c!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(d.morphAttributes[f])}if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,f,u),h+=f}}if(e){let u=0;const d=[];for(let c=0;c<n.length;++c){const f=n[c].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+u);u+=n[c].attributes.position.count}l.setIndex(d)}for(const u in r){const d=zh(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(const u in a){const d=a[u][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let c=0;c<d;++c){const f=[];for(let v=0;v<a[u].length;++v)f.push(a[u][v][c]);const g=zh(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function zh(n){let t,e,i,s=-1,r=0;for(let h=0;h<n.length;++h){const u=n[h];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}const a=new t(r),o=new bn(a,e,i);let l=0;for(let h=0;h<n.length;++h){const u=n[h];if(u.isInterleavedBufferAttribute){const d=l/e;for(let c=0,f=u.count;c<f;c++)for(let g=0;g<e;g++){const v=u.getComponent(c,g);o.setComponent(c+d,g,v)}}else a.set(u.array,l);l+=u.count*e}return s!==void 0&&(o.gpuType=s),o}const va=new TextDecoder("utf-8");function Md(n){const t=[],e={};let i=0,s=1;const r=(a,o)=>{const l=a&255,h=a>>8&255,u=a>>16&255,d=a>>>24&255;for(let c=o;c<n.length-5;c++)if(n[c]===2&&n[c+1]===l&&n[c+2]===h&&n[c+3]===u&&n[c+4]===d)return c;return-1};for(;;){const a=r(s,i);if(a<0)break;let o=a+5,l=0,h=0,u;do u=n[o++],l|=(u&127)<<h,h+=7;while(u>=128&&o<n.length);if(!(l in e)){const d=n[o],c=va.decode(n.subarray(o+1,o+1+d));d>0&&/^[A-Za-z_][A-Za-z0-9_]*$/.test(c)?(e[l]=c,o+=1+d):e[l]="?"+l}t.push({id:s,pos:a,hend:o,type:e[l]}),i=o,s++}return t.forEach((a,o)=>{a.next=o+1<t.length?t[o+1].pos:n.length}),t}function e_(n){const t=Md(n),e=new DataView(n.buffer,n.byteOffset,n.byteLength),i=new Map;return t.forEach(s=>{if(s.type!=="Node"||n[s.hend+4]!==3||s.next-s.hend<30)return;const r=e.getFloat64(s.hend+5,!0),a=e.getFloat64(s.hend+13,!0);if(!(!Number.isFinite(r)||!Number.isFinite(a)||Math.abs(r)>1e6||Math.abs(a)>1e6)){for(let o=s.hend+21;o<Math.min(s.next-3,s.hend+70);o++)if(n[o]===3&&n[o+1]===2&&n[o+2]>0&&n[o+2]<9){const l=va.decode(n.subarray(o+3,o+3+n[o+2]));if(/^[A-Za-z]{0,2}\d{1,3}(:\d{1,2})?$/.test(l)){(i.get(l)||i.set(l,[]).get(l)).push([r,a]);break}}}}),i}const bd=(n,t)=>{let e=!1;for(let i=0,s=t.length-1;i<t.length;s=i++){const r=t[i],a=t[s];r[1]>n[1]!=a[1]>n[1]&&n[0]<(a[0]-r[0])*(n[1]-r[1])/(a[1]-r[1])+r[0]&&(e=!e)}return e},n_=(n,t,e)=>{const i=e[0]-t[0],s=e[1]-t[1],r=i*i+s*s||1,a=Math.max(0,Math.min(1,((n[0]-t[0])*i+(n[1]-t[1])*s)/r));return Math.hypot(n[0]-t[0]-i*a,n[1]-t[1]-s*a)},Vs=(n,t)=>bd(n,t)?0:Math.min(...t.map((e,i)=>n_(n,e,t[(i+1)%t.length]))),i_=n=>{const t=n.c,e=Math.hypot(t[2]-t[0],t[3]-t[1])||1;return{o:[t[0],t[1]],u:[(t[2]-t[0])/e,(t[3]-t[1])/e]}};function s_(n,t,e=[]){const i={calc:!1,spans:[],members:e.map((d,c)=>({mi:c,csi:null})),max:null};if(!n||n.length<20)return i;const s=Md(n),r=new DataView(n.buffer,n.byteOffset,n.byteLength);if(!s.some(d=>d.type==="FrameResult"))return i;const a=new Map;let o=null;if(s.forEach(d=>{if(d.type==="MemberSpan"){const c=d.hend+4;if(n[c]!==2){o=null;return}const f=n[c+1],g=va.decode(n.subarray(c+2,c+2+f));o=a.get(g)||a.set(g,{lab:g,csi:-1,n:0}).get(g)}else if(d.type==="MemberSpanResult"&&o&&d.next-d.hend>=72){const c=g=>r.getFloat32(d.hend+g,!0),f=c(64);if(!Number.isFinite(f)||f<0||f>50)return;if(o.n++,f>o.csi){o.csi=f,o.parts=[c(48),c(52),c(56),c(60)],o.at=c(24);const g=n.subarray(d.next-8,d.next),v=g.lastIndexOf(2);o.combo=v>=0&&v+2+g[v+1]<=g.length?va.decode(g.subarray(v+2,v+2+g[v+1])):""}}else d.type!=="MemberSpanResult"&&(o=null)}),![...a.values()].some(d=>d.n))return i;i.calc=!0;const l=t?e_(t):new Map,h=e.map(i_);a.forEach(d=>{if(!d.n)return;const[c,f]=d.lab.replace(/[^\w:-]/g,"").split("-"),g=l.get(c)||[],v=l.get(f)||[],m={lab:d.lab,csi:d.csi,parts:d.parts,at:d.at,combo:d.combo,a:null,b:null,on:[]};let p=1/0,E=-1,y=!1;if(g.forEach(M=>v.forEach(P=>{const S=Math.hypot(P[0]-M[0],P[1]-M[1]);S<1||e.forEach((k,T)=>{const{u:x}=h[T],_=Math.abs(((P[0]-M[0])*x[1]-(P[1]-M[1])*x[0])/S),A=Vs([(M[0]+P[0])/2,(M[1]+P[1])/2],k.poly)*3+_*S+.2*(Vs(M,k.poly)+Vs(P,k.poly));A<p&&(p=A,E=T,m.a=M,m.b=P,y=Vs([(M[0]+P[0])/2,(M[1]+P[1])/2],k.poly)<25&&_*S<40)})})),E>=0&&y){const M=m.a,P=m.b,S=Math.hypot(P[0]-M[0],P[1]-M[1]),k=Math.max(8,Math.ceil(S/40));e.forEach((T,x)=>{const{o:_,u:A}=h[x],C=Math.abs(((P[0]-M[0])*A[1]-(P[1]-M[1])*A[0])/S);if(x!==E&&C>.06)return;const w=R=>(R[0]-_[0])*A[0]+(R[1]-_[1])*A[1],L=[];for(let R=0;R<=k;R++){const b=[M[0]+(P[0]-M[0])*R/k,M[1]+(P[1]-M[1])*R/k];(bd(b,T.poly)||Vs(b,T.poly)<8)&&L.push(w(b))}if(x===E||L.length>=2){const R=L.length>=2?[Math.min(...L),Math.max(...L)]:[w(M),w(P)].sort((b,O)=>b-O);m.on.push({mi:x,s0:R[0],s1:R[1]})}}),m.on.sort((T,x)=>(x.mi===E)-(T.mi===E))}m.mi=m.on.length?m.on[0].mi:-1,i.spans.push(m)}),e.forEach((d,c)=>{const f=i.spans.flatMap(y=>y.on.filter(M=>M.mi===c).map(M=>({s:y,e:M}))).sort((y,M)=>y.e.s0-M.e.s0);if(!f.length)return;const{o:g,u:v}=h[c],m=d.poly.map(y=>(y[0]-g[0])*v[0]+(y[1]-g[1])*v[1]),p=Math.min(...m),E=Math.max(...m);f.forEach(({e:y},M)=>{y.c0=M?(f[M-1].e.s1+y.s0)/2:p,y.c1=M<f.length-1?(y.s1+f[M+1].e.s0)/2:E}),i.members[c].csi=Math.max(...f.map(y=>y.s.csi)),i.members[c].segs=f.map(({s:y,e:M})=>({lab:y.lab,csi:y.csi,c0:M.c0,c1:M.c1,s0:M.s0,s1:M.s1}))});const u=i.spans.map(d=>d.csi);return i.max=u.length?Math.max(...u):null,i}const un=new TextDecoder("utf-8");async function oa(n,t){const e=new DecompressionStream(t),i=new Blob([n]).stream().pipeThrough(e);return new Uint8Array(await new Response(i).arrayBuffer())}async function r_(n){const t=new Uint8Array(n),e=new DataView(t.buffer,t.byteOffset,t.byteLength);let i=t.length-22;for(;i>=0&&e.getUint32(i,!0)!==101010256;)i--;if(i<0)throw new Error("Súbor nie je ZIP / Pamir projekt.");const s=e.getUint16(i+10,!0);let r=e.getUint32(i+16,!0);const a={};for(let o=0;o<s;o++){const l=e.getUint16(r+10,!0),h=e.getUint32(r+20,!0),u=e.getUint16(r+28,!0),d=e.getUint16(r+30,!0),c=e.getUint16(r+32,!0),f=e.getUint32(r+42,!0),g=un.decode(t.subarray(r+46,r+46+u));r+=46+u+d+c;const v=e.getUint16(f+26,!0),m=e.getUint16(f+28,!0),p=t.subarray(f+30+v+m,f+30+v+m+h);a[g]=l===0?p:await oa(p,"deflate-raw")}return a}function a_(n,t){const e=i=>n[t+i].toString(16).padStart(2,"0");return[e(3)+e(2)+e(1)+e(0),e(5)+e(4),e(7)+e(6),e(8)+e(9),[10,11,12,13,14,15].map(e).join("")].join("-")}const Mo=n=>n.length>2&&n[0]===120;function Ed(n){const t=[],e={},i=new DataView(n.buffer,n.byteOffset,n.byteLength);let s=0,r=1;const a=(o,l)=>{const h=o&255,u=o>>8&255,d=o>>16&255,c=o>>>24&255;for(let f=l;f<n.length-5;f++)if(n[f]===2&&n[f+1]===h&&n[f+2]===u&&n[f+3]===d&&n[f+4]===c)return f;return-1};for(;;){const o=a(r,s);if(o<0)break;let l=o+5,h=0,u=0,d;do d=n[l++],h|=(d&127)<<u,u+=7;while(d>=128);if(!(h in e)){const c=n[l],f=un.decode(n.subarray(l+1,l+1+c));c>0&&/^[A-Za-z_][A-Za-z0-9_]*$/.test(f)?(e[h]=f,l+=1+c):e[h]="?"+h}t.push({id:r,pos:o,hend:l,type:e[h]}),s=l,r++}return t.forEach((o,l)=>{o.next=l+1<t.length?t[l+1].pos:n.length}),{objs:t,dv:i}}const Se=n=>Number.isFinite(n)&&Math.abs(n)<2e5,Sd=new Set([64,192,63,191,65,193,0,62,190,61,189]);function $n(n,t,e,i){const s=[];for(let r=0;r<i;r++){if(!Sd.has(t[e+8*r+7]))return null;const a=n.getFloat64(e+8*r,!0);if(!Se(a))return null;s.push(a)}return s}function Ih(n,t){const e=n[t+1];return un.decode(n.subarray(t+2,t+2+e))}function wd(n,t,e,i,s){const r=new Map;if(i.forEach(o=>r.set(o,[])),!i.size)return r;let a=0;for(let o=0;o<n.length-5;o++){if(n[o]!==1)continue;const l=t.getInt32(o+1,!0),h=r.get(l);if(!h)continue;for(;a+1<e.length&&e[a+1].pos<=o;)a++;const u=e[a];o<u.hend||s&&s.has(u.type)||h.push(o)}return r}const o_=(n,t)=>{let e=0,i=n.length;for(;e<i;){const s=e+i>>1;n[s]<=t?e=s+1:i=s}return e-1};function Bh(n,t){let e=0,i=0;n.forEach((p,E)=>{const y=n[(E+1)%n.length],M=Math.hypot(y[0]-p[0],y[1]-p[1]);M>i&&(i=M,e=E)});const s=n[e],r=n[(e+1)%n.length];let a=[(r[0]-s[0])/i,(r[1]-s[1])/i];(a[0]<-1e-9||Math.abs(a[0])<1e-9&&a[1]<0)&&(a=[-a[0],-a[1]]);const o=[-a[1],a[0]],l=n.map(p=>p[0]*a[0]+p[1]*a[1]),h=n.map(p=>p[0]*o[0]+p[1]*o[1]),u=Math.min(...l),d=Math.max(...l),c=Math.min(...h),f=Math.max(...h),g=(c+f)/2,v=(p,E)=>[a[0]*p+o[0]*E,a[1]*p+o[1]*E];return{c:[...v(u,g),...v(d,g)],poly:n,key:t,depth:f-c,len:d-u,real:!0}}function l_(n){const{objs:t,dv:e}=Ed(n);t.map(N=>N.pos),/EntityName\x02([\s\S])/.exec(un.decode(n.subarray(0,400)));let i="";n.indexOf(2,t[1]?t[1].hend:0),i=Ih(n,t[1].hend).trim();const s=[],r=N=>{const G=N.hend;if(n[G]!==5)return null;const j=n[G+1],Y=[];if(G+2+16*j>n.length)return null;for(let st=0;st<j;st++){const K=e.getFloat64(G+2+16*st,!0),X=e.getFloat64(G+10+16*st,!0);if(!Se(K)||!Se(X))return null;Y.push([Math.abs(K)<1e-6?0:K,Math.abs(X)<1e-6?0:X])}return Y},a=new Map(t.map((N,G)=>[N.id,G])),o=N=>{if(n[N.hend]!==1)return 0;const G=a.get(e.getInt32(N.hend+1,!0));if(G==null||t[G].type!=="MemberPart")return 0;const j=t[G+1];if(!j||j.type!=="MemberLayer"||j.next-j.hend<4)return 0;const Y=e.getInt32(j.hend,!0);return Y>=-3&&Y<=3?Y:0};if(t.forEach((N,G)=>{if(N.type==="ModelMember")for(let j=G+1;j<G+6&&j<t.length&&t[j].type!=="ModelMember";j++){if(t[j].type!=="Polygon2D")continue;const Y=r(t[j]);if(Y&&Y.length>=3){const st=o(N),K=Y.map(X=>X.map(z=>Math.round(z)).join(",")).sort().join("|")+(st?"@"+st:"");if(!s.some(X=>X.key===K)){const X=Bh(Y,K);st&&(X.ly=st),s.push(X)}}break}}),!s.length){const N=(X,z)=>{const dt=[];for(let ot=0;ot<z;ot++){const rt=e.getFloat64(X+8*ot,!0);if(!(Math.abs(rt)<1e-6||Sd.has(n[X+8*ot+7]))||!Se(rt))return null;dt.push(Math.abs(rt)<1e-6?0:rt)}return dt},G=X=>{if(!X||X.type!=="Point2DList"||n[X.hend]!==5)return null;const z=n[X.hend+1],dt=[];for(let ot=0;ot<z;ot++){const rt=N(X.hend+2+16*ot,2);if(!rt)return null;dt.push(rt)}return dt.length>=2?dt:null},j=new Map,Y=new Map;t.forEach((X,z)=>{if(X.type==="MemberEndpoint"&&n[X.hend]===1){const dt=e.getInt32(X.hend+1,!0),ot=n[X.hend+5];if(ot>1)return;for(let rt=z+1;rt<z+24&&rt<t.length&&!(t[rt].type==="MemberEndpoint"||t[rt].type==="MemberPartCollection"||t[rt].type==="Member");rt++){const ft=G(t[rt]);if(ft){(j.get(dt)||j.set(dt,[]).get(dt))[ot]=ft;break}}}if(X.type==="MemberPartCollection"&&n[X.hend]===1){const dt=e.getInt32(X.hend+1,!0),ot=[];for(let rt=z+1;rt<z+30&&rt<t.length;rt++){const ft=t[rt].type;if(ft==="MemberPartCollection"||ft==="MemberEndpoint"||ft==="Member")break;if(ft!=="MemberPart")continue;const wt=t[rt],xt=[];for(let B=wt.hend;B<wt.next-32&&xt.length<8;B++)if(n[B]===3){const D=N(B+1,4);D&&D.some(nt=>Math.abs(nt)>.5)&&(xt.some(nt=>nt.every((ht,mt)=>Math.abs(ht-D[mt])<.05))||xt.push(D),B+=32)}xt.length>=3&&ot.push(xt)}ot.length&&Y.set(dt,ot)}});const st=(X,z)=>Math.hypot(X[0]-z[0],X[1]-z[1]),K=(X,z)=>X[0]*z[0]+X[1]*z[1];Y.forEach((X,z)=>{const dt=j.get(z)||[];X.forEach(ot=>{const rt=ot.slice(1,5),ft=yt=>{const Lt=yt[2]-yt[0],Nt=yt[3]-yt[1],At=Math.hypot(Lt,Nt)||1;return[Lt/At,Nt/At]},wt=ft(rt[0]),xt=[-wt[1],wt[0]],B=yt=>yt[0]*xt[0]+yt[1]*xt[1];let D=null,nt=null,ht=-1;for(const yt of rt)for(const Lt of rt){const Nt=B(Lt)-B(yt);Nt>ht&&Math.abs(ft(yt)[0]*ft(Lt)[1]-ft(yt)[1]*ft(Lt)[0])<.001&&Math.abs(K(ft(yt),ft(Lt))-1)<.001&&(ht=Nt,D=yt,nt=Lt)}if(!D||ht<5)return;const mt=[D[0],D[1]],pt=[D[2],D[3]],Pt=[nt[0],nt[1]],St=[nt[2],nt[3]],Mt=(yt,Lt)=>{for(const Nt of dt){if(!Nt)continue;const At=Nt[0],Zt=Nt[Nt.length-1];if(st(At,yt)<.6&&st(Zt,Lt)<.6)return Nt;if(st(Zt,yt)<.6&&st(At,Lt)<.6)return Nt.slice().reverse()}return[yt,Lt]},It=[...Mt(Pt,mt),...Mt(pt,St)].filter((yt,Lt,Nt)=>st(yt,Nt[(Lt+1)%Nt.length])>.05),_t=It.map(yt=>yt.map(Lt=>Math.round(Lt)).join(",")).sort().join("|");It.length>=3&&!s.some(yt=>yt.key===_t)&&s.push(Bh(It,_t))})})}s.length||t.filter(N=>N.type==="MemberPart").forEach(N=>{const G=[];for(let rt=N.hend;rt<N.next-32&&G.length<6;rt++)if(n[rt]===3){const ft=$n(e,n,rt+1,4);ft&&ft.some(wt=>Math.abs(wt)>.5)&&(G.some(wt=>wt.every((xt,B)=>Math.abs(xt-ft[B])<.05))||G.push(ft),rt+=32)}let j,Y,st;if(G.length>=3)[j,Y,st]=G;else if(G.length===2)[Y,st]=G,j=Y.map((rt,ft)=>(rt+st[ft])/2);else if(G.length===1){const rt=G[0],ft=Math.hypot(rt[2]-rt[0],rt[3]-rt[1])||1,wt=[-(rt[3]-rt[1])/ft,(rt[2]-rt[0])/ft],xt=95,B=wt[1]<0?-1:1;Y=rt,st=[rt[0]+wt[0]*xt*B,rt[1]+wt[1]*xt*B,rt[2]+wt[0]*xt*B,rt[3]+wt[1]*xt*B],j=Y.map((D,nt)=>(D+st[nt])/2)}else return;const K=[[Y[0],Y[1]],[Y[2],Y[3]],[st[2],st[3]],[st[0],st[1]]],X=Math.hypot(j[2]-j[0],j[3]-j[1])||1,z=[-(j[3]-j[1])/X,(j[2]-j[0])/X],dt=K.map(rt=>rt[0]*z[0]+rt[1]*z[1]),ot=K.map(rt=>rt.map(ft=>Math.round(ft)).join(",")).join("|");s.some(rt=>rt.key===ot)||s.push({c:j,poly:K,key:ot,depth:Math.max(...dt)-Math.min(...dt),est:G.length===1})});const l={};t.filter(N=>N.type==="NailplateConnector").forEach(N=>{const G=e.getFloat64(N.hend+32,!0),j=e.getFloat64(N.hend+40,!0);l[N.id]={name:Ih(n,N.hend+48),w:G,l:j,pos:N.pos,hend:N.hend,next:N.next,pg:a_(n,N.hend+16)}});const h=[];{const N=wd(n,e,t,new Set(Object.keys(l).map(Number)));Object.entries(l).forEach(([G,j])=>{h.push([j.pos,j]),N.get(+G).forEach(Y=>h.push([Y,j]))})}h.sort((N,G)=>N[0]-G[0]);const u=[],d=[];{let N=[],G=!1;t.forEach(j=>{const Y=j.type;if(Y==="PlateAreaNode")N=[],G=!1;else if(Y==="WoodPlateOverlap")G=!0;else if(Y==="Polygon2D"&&G){if(G=!1,n[j.hend]===5){const st=n[j.hend+1],K=[];for(let X=0;X<st;X++)K.push([e.getFloat64(j.hend+2+16*X,!0),e.getFloat64(j.hend+10+16*X,!0)]);N.push(K)}}else Y==="PlateCenterNode"&&(u.push([e.getFloat64(j.hend+5,!0),e.getFloat64(j.hend+13,!0)]),d.push(N),N=[])})}const c=N=>{const G=n.subarray(N.hend,N.next);for(let j=140;j<G.length-28;j++)if(G[j]===3&&G[j+1]>=3&&G[j+1]<=6&&G[j+2]===3&&G[j+3]===3){const Y=new DataView(G.buffer,G.byteOffset+j+20,8).getFloat64(0,!0);return Se(Y)?Y:null}return null},f=(N,G,j,Y)=>{const st=G.flat();if(!st.length)return 0;const K=new Set;G.forEach(z=>z.forEach((dt,ot)=>{const rt=z[(ot+1)%z.length];Math.hypot(rt[0]-dt[0],rt[1]-dt[1])>3&&K.add(Math.round((Math.atan2(rt[1]-dt[1],rt[0]-dt[0])*180/Math.PI%180+180)%180*1e3)/1e3)}));let X=null;return K.forEach(z=>[z,(z+90)%180].forEach(dt=>{const ot=dt*Math.PI/180,rt=[Math.cos(ot),Math.sin(ot)],ft=[-rt[1],rt[0]];let wt=0;for(const xt of st){const B=(xt[0]-N[0])*rt[0]+(xt[1]-N[1])*rt[1],D=(xt[0]-N[0])*ft[0]+(xt[1]-N[1])*ft[1];if(Math.abs(B)>Y/2+.6||Math.abs(D)>j/2+.6)return;(Math.abs(Math.abs(B)-Y/2)<.6||Math.abs(Math.abs(D)-j/2)<.6)&&wt++}(!X||wt>X[1])&&(X=[dt,wt])})),X?X[0]:0};Object.values(l).forEach(N=>{N.ang=c(N)});const g=h.map(([N,G],j)=>{const Y=u[j]||null,st=N===G.pos;return{type:G.name,w:G.w,l:G.l,pg:G.pg,at:Y,a:Y?st&&G.ang!=null?G.ang:f(Y,d[j]||[],G.w,G.l):0}}),v=un.decode(n),m=(v.match(/(\d{1,2},\d{1,2})°/)||[])[1]||"",p=(v.match(/\x02\x05(GL\d\d[hc])/)||v.match(/\x02\x03(C\d\d)/)||[])[1]||"",E=[...new Set(v.match(/Řezivo \d+/g)||[])],y=s.flatMap(N=>N.poly.map(G=>G[0])),M=s.flatMap(N=>N.poly.map(G=>G[1])),P=Math.min(Math.max(...M),...s.filter(N=>{const G=Math.abs(N.c[2]-N.c[0]);return G>1&&Math.abs(N.c[3]-N.c[1])<.035*G}).map(N=>Math.min(...N.poly.map(G=>G[1])))),S=[Math.min(...y),Math.min(...M),Math.max(...y),Math.max(...M)],k=s.filter(N=>Math.abs(N.c[3]-N.c[1])<.035*Math.abs(N.c[2]-N.c[0])&&Math.min(N.c[1],N.c[3])<P+200),T=k.length?[Math.min(...k.flatMap(N=>[N.c[0],N.c[2]])),Math.max(...k.flatMap(N=>[N.c[0],N.c[2]]))]:[S[0],S[2]],x=+(m||"0").replace(",","."),_=(()=>{const N=s.filter(Y=>Math.abs(Y.c[2]-Y.c[0])>.1*Math.abs(Y.c[3]-Y.c[1])).flatMap(Y=>Y.poly).slice().sort((Y,st)=>Y[0]-st[0]||Y[1]-st[1]),G=(Y,st,K)=>(st[0]-Y[0])*(K[1]-Y[1])-(st[1]-Y[1])*(K[0]-Y[0]),j=[];return N.slice().reverse().forEach(Y=>{for(;j.length>=2&&G(j[j.length-2],j[j.length-1],Y)<=0;)j.pop();j.push(Y)}),j})(),A=N=>_.some((G,j)=>{if(j===_.length-1)return!1;const Y=_[j+1],st=[Y[0]-G[0],Y[1]-G[1]],K=st[0]*st[0]+st[1]*st[1]||1e-9,X=Math.max(0,Math.min(1,((N[0]-G[0])*st[0]+(N[1]-G[1])*st[1])/K));return Math.hypot(N[0]-G[0]-st[0]*X,N[1]-G[1]-st[1]*X)<3}),C=N=>{const G=N.poly;for(let j=0;j<G.length;j++){const Y=G[j],st=G[(j+1)%G.length];if(Math.hypot(st[0]-Y[0],st[1]-Y[1])>150&&A(Y)&&A(st))return!0}return!1},w=N=>Math.abs(N.c[2]-N.c[0])<.1*Math.abs(N.c[3]-N.c[1]),L=(N,G)=>{let j=-1/0;for(let Y=0;Y<N.length;Y++){const st=N[Y],K=N[(Y+1)%N.length];(st[0]-G)*(K[0]-G)>0||st[0]===K[0]||(j=Math.max(j,st[1]+(K[1]-st[1])*(G-st[0])/(K[0]-st[0])))}return j},R=N=>{const G=N.poly.map(X=>X[0]),j=Math.min(...G),Y=Math.max(...G);let st=0,K=0;for(let X=1;X<6;X++){const z=j+(Y-j)*X/6,dt=L(N.poly,z);isFinite(dt)&&(K++,s.some(ot=>ot!==N&&!w(ot)&&L(ot.poly,z)>dt+5)||st++)}return K&&st>=K*.6};s.forEach(N=>{const G=N.c,j=G[2]-G[0],Y=G[3]-G[1],st=Math.hypot(j,Y)||1,K=[j/st,Y/st];if(!N.real){const rt=N.poly.map(ft=>ft[0]*K[0]+ft[1]*K[1]);N.len=Math.max(...rt)-Math.min(...rt)}const X=Math.abs(Math.atan2(Y,j)*180/Math.PI)%180,z=Math.min(X,180-X),dt=Math.min(G[1],G[3]),ot=Math.max(G[1],G[3]);z>85?N.kind=Math.min(Math.abs(G[0]-T[0]),Math.abs(G[0]-T[1]))<220?"Koncová vertikála":"Svislica":z<2&&dt<P+200?N.kind="Dolný pás":x&&Math.abs(z-x)<3||z<2&&ot>S[3]-250||z<75&&(C(N)||R(N))?N.kind="Horný pás":N.kind="Diagonála"});{let N=0,G=0,j=0;s.slice().sort((Y,st)=>Math.min(Y.c[0],Y.c[2])-Math.min(st.c[0],st.c[2])).forEach(Y=>{Y.label=Y.kind==="Horný pás"?"O"+ ++N:Y.kind==="Dolný pás"?"U"+ ++G:String(++j)})}const b={},O={};t.forEach(N=>{if(N.type!=="RectangularMaterialProfile")return;const G=[];for(let j=N.hend;j<N.next-7&&G.length<2;j++){const Y=e.getFloat64(j,!0);Y>=20&&Y<=400&&Number.isInteger(Y*2)&&(G.push(Y),j+=7)}G.length===2&&(b[G[1]]=(b[G[1]]||0)+1,O[G[0]]=(O[G[0]]||0)+1)});let U=+Object.keys(b).sort((N,G)=>b[G]-b[N])[0]||45;const H=Math.min(...Object.keys(b).map(Number)),$=H>=20&&U>H+5?U/H:1,W=Math.abs($-Math.round($))<.02?Math.round($):1,Z=Object.keys(O).map(Number),it=s.length&&Z.length&&s.every(N=>Math.abs(N.depth-U)<1.5)&&Z.every(N=>N>U+5);if(it){const N=+Object.keys(O).sort((G,j)=>O[j]-O[G])[0];s.forEach(G=>{G.sd=N}),U=N}if(g.some(N=>!N.at)){const N=[],G=Y=>{const st=Y.c,K=Math.hypot(st[2]-st[0],st[3]-st[1])||1;return{a:[st[0],st[1]],b:[st[2],st[3]],u:[(st[2]-st[0])/K,(st[3]-st[1])/K]}};s.forEach((Y,st)=>s.forEach((K,X)=>{if(X<=st||Y.kind!==K.kind||!/pás/.test(Y.kind||""))return;const z=G(Y),dt=G(K);if(!(Math.abs(z.u[0]*dt.u[1]-z.u[1]*dt.u[0])>.02))for(const ot of[z.a,z.b])for(const rt of[dt.a,dt.b])Math.hypot(ot[0]-rt[0],ot[1]-rt[1])<30&&N.push({at:[(ot[0]+rt[0])/2,(ot[1]+rt[1])/2],a:(Math.atan2(z.u[1],z.u[0])*180/Math.PI%180+180)%180})})),N.sort((Y,st)=>Y.at[0]-st.at[0]);let j=0;g.forEach(Y=>{!Y.at&&j<N.length&&(Y.at=N[j].at,Y.a=N[j].a,Y.guess=!0,j++)})}const I=0,V=[];t.forEach((N,G)=>{if(N.type!=="SiteCut")return;const j=t.slice(G+1,G+12).find(Y=>Y.type==="FrameOwnership");if(j)for(let Y=j.hend;Y<j.next-2;Y++){if(n[Y]!==5)continue;const st=n[Y+1];if(st<3||st>16||Y+2+16*st>j.next)continue;const K=[];for(let X=0;X<st;X++){const z=e.getFloat64(Y+2+16*X,!0),dt=e.getFloat64(Y+10+16*X,!0);if(!Se(z)||!Se(dt)||Math.abs(z)>3e4||Math.abs(dt)>3e4){K.length=0;break}K.push([Math.round(z*10)/10,Math.round(dt*10)/10])}if(K.length===st){V.push(K);break}}});const q=t.some(N=>N.type==="BracingFrameWebPattern");return{name:i,members:s,plates:g,runner:I,brace:q,site:V.length?V:void 0,th:U,ply:W>1&&!it?W:void 0,pitch:m.replace(",","."),mat:p,nMembers:E.length||s.length,box:[Math.min(...y),Math.min(...M),Math.max(...y),Math.max(...M)]}}function c_(n){const t=(o,l)=>{const h=[(o[0][0]+o[1][0])/2,(o[0][1]+o[1][1])/2],u=[(l[0][0]+l[1][0])/2,(l[0][1]+l[1][1])/2],d=[u[0]-h[0],u[1]-h[1]],c=v=>Math.sign((v[0]-h[0])*d[1]-(v[1]-h[1])*d[0]),[f,g]=c(l[0])===c(o[0])?[l[0],l[1]]:[l[1],l[0]];return[o[0],o[1],g,f]},e=(o,l,h)=>{let u=1/0;return h.forEach(d=>d.forEach((c,f)=>{const g=d[(f+1)%d.length],v=g[0]-c[0],m=g[1]-c[1],p=l[0]*m-l[1]*v;if(Math.abs(p)<1e-9)return;const E=((c[0]-o[0])*m-(c[1]-o[1])*v)/p,y=((c[0]-o[0])*l[1]-(c[1]-o[1])*l[0])/p;E>15&&y>=-1e-6&&y<=1.000001&&E<u&&(u=E)})),u},i=n.filter(o=>o.e[0]&&o.e[1]).map(o=>({id:o.id,poly:t(o.e[0],o.e[1])})),s=i.flatMap(o=>o.poly),r=s.length?s.reduce((o,l)=>o+l[0],0)/s.length:0,a=s.length?s.reduce((o,l)=>o+l[1],0)/s.length:0;for(let o=0;o<3;o++)n.forEach(l=>{if(i.some(y=>y.id===l.id))return;const h=l.e[0]||l.e[1];if(!h)return;const u=[(h[0][0]+h[1][0])/2,(h[0][1]+h[1][1])/2],d=Math.hypot(h[1][0]-h[0][0],h[1][1]-h[0][1]),c=[-(h[1][1]-h[0][1])/d,(h[1][0]-h[0][0])/d],f=i.map(y=>y.poly),g=e(u,c,f),v=e(u,[-c[0],-c[1]],f);let m=null,p=1/0;if(g<1/0&&v<1/0?[m,p]=(r-u[0])*c[0]+(a-u[1])*c[1]>=0?[c,g]:[[-c[0],-c[1]],v]:g<1/0?[m,p]=[c,g]:v<1/0&&([m,p]=[[-c[0],-c[1]],v]),!m||p>3e4)return;{const y=(P,S)=>Math.hypot(P[0]-S[0],P[1]-S[1])<3,M=i.find(P=>h.every(S=>P.poly.some(k=>y(S,k))));if(M){let P=0,S=0;M.poly.forEach((A,C)=>{const w=M.poly[(C+1)%M.poly.length],L=Math.hypot(w[0]-A[0],w[1]-A[1]);L>S&&(S=L,P=C)});const k=M.poly[P],T=M.poly[(P+1)%M.poly.length],x=[(T[0]-k[0])/S,(T[1]-k[1])/S],_=Math.abs(c[0]*x[0]+c[1]*x[1]);if(_>.2&&_<.98){let A=[-x[1],x[0]];A[0]*m[0]+A[1]*m[1]<0&&(A=[-A[0],-A[1]]);const C=e(u,A,f.filter(w=>w!==M.poly));if(C<3e4){const w=b=>b[0]*A[0]+b[1]*A[1],L=w(u)+C,R=h.map(b=>[b[0]+A[0]*(L-w(b)),b[1]+A[1]*(L-w(b))]);i.push({id:l.id,poly:[h[0],h[1],R[1],R[0]],est:!0});return}}}}{const y=(l.tg||[]).find(P=>P!=null&&P!==l.id),M=y!=null?i.find(P=>P.id===y):null;if(M){const P=e(u,c,[M.poly]),S=e(u,[-c[0],-c[1]],[M.poly]);(P<3e4||S<3e4)&&([m,p]=P<=S?[c,P]:[[-c[0],-c[1]],S])}}const E=h.map(y=>[y[0]+m[0]*p,y[1]+m[1]*p]);i.push({id:l.id,poly:t(h,E),est:!0})});return i.map(o=>{const l=n.find(d=>d.id===o.id)||{},h={poly:o.poly,est:!!o.est,sup:!!l.sup,zb:l.zb,zt:l.zt},u=l.prof;if(u){const d=(l.zt||0)+u.base;if(!u.P.length)h.zt=d;else{const c=l.r||[],f=o.poly;f.reduce((p,E)=>p+E[0],0)/f.length,f.reduce((p,E)=>p+E[1],0)/f.length;let g=c[0],v=c[1];if(!g||!v){const p=g||v;let E=0,y=0;f.forEach((C,w)=>{const L=f[(w+1)%f.length],R=Math.hypot(L[0]-C[0],L[1]-C[1]);R>y&&(y=R,E=w)});const M=[(f[(E+1)%f.length][0]-f[E][0])/y,(f[(E+1)%f.length][1]-f[E][1])/y],P=f.map(C=>(C[0]-p[0])*M[0]+(C[1]-p[1])*M[1]),S=Math.abs(Math.min(...P))>Math.abs(Math.max(...P))?-1:1,k=S<0?Math.min(...P):Math.max(...P);let T=[p[0]+M[0]*k,p[1]+M[1]*k];const x=(C,w,L)=>{const R=L[0]-w[0],b=L[1]-w[1],O=R*R+b*b||1,U=Math.max(0,Math.min(1,((C[0]-w[0])*R+(C[1]-w[1])*b)/O));return Math.hypot(C[0]-w[0]-R*U,C[1]-w[1]-b*U)};let _=(l.tg||[])[g?1:0];if(_==null){const C=i.find(w=>w.id!==o.id&&w.poly.some((L,R)=>x(T,L,w.poly[(R+1)%w.poly.length])<5));C&&(_=C.id)}const A=_!=null?n.find(C=>C.id===_):null;if(A&&A.r&&A.r[0]&&A.r[1]){const C=A.r[0],w=[A.r[1][0]-C[0],A.r[1][1]-C[1]],L=M[0]*w[1]-M[1]*w[0];if(Math.abs(L)>1e-9){const R=((C[0]-p[0])*w[1]-(C[1]-p[1])*w[0])/L;Math.abs(R-k)<1e3&&(T=[p[0]+M[0]*R,p[1]+M[1]*R])}}g?v=T:(g=T,v=p)}const m=Math.hypot(v[0]-g[0],v[1]-g[1]);if(m>1){const p=[(v[0]-g[0])/m,(v[1]-g[1])/m];h.tp=u.P.map(([E,y])=>[g[0]+p[0]*E,g[1]+p[1]*E,d+y]),h.zt=Math.max(...h.tp.map(E=>E[2]))}else h.zt=d+Math.max(...u.P.map(p=>p[1]))}}return l.lay&&(h.pl=l.lay.pw>1?Math.round(l.lay.pw):0,h.ph=l.lay.ph,h.gap=l.lay.gap),h})}const Vh=(n,t)=>{const e=n[0]-t[0],i=n[1]-t[1],s=Math.hypot(e,i)||1;return[e/s,i/s]};function h_(n){const{objs:t,dv:e}=Ed(n),i=new Map(t.map(R=>[R.id,R])),s=(R,b)=>{const O=[];for(let U=R.hend;U<R.next-16;U++)if(n[U]===3){const H=$n(e,n,U+1,2);if(H&&(Math.abs(H[0])>.5||Math.abs(H[1])>.5)&&(O.push(H),U+=16,O.length>=b))break}return O},r=new Map;t.filter(R=>R.type==="Ridge").forEach(R=>{const b=s(R,2);if(b.length===2&&Math.hypot(b[1][0]-b[0][0],b[1][1]-b[0][1])>1){const O=b.map(U=>U.map(H=>Math.round(H)).join(",")).sort().join("|");r.set(O,b)}});const a=[...r.values()].flat(),o=a.length?[Math.min(...a.map(R=>R[0])),Math.min(...a.map(R=>R[1])),Math.max(...a.map(R=>R[0])),Math.max(...a.map(R=>R[1]))]:[-1e5,-1e5,1e5,1e5],l=R=>R[0]>=o[0]-20&&R[0]<=o[2]+20&&R[1]>=o[1]-20&&R[1]<=o[3]+20&&!(Math.abs(R[0])<5&&Math.abs(R[1])<20),h=R=>{let b=R.hend;const O=n[b+1],U=un.decode(n.subarray(b+2,b+2+O));b+=2+O;let H="";if(n[b]===2){const Z=n[b+1];H=un.decode(n.subarray(b+2,b+2+Z)),b+=2+Z}else b+=2;const $=e.getInt32(b,!0),W=e.getInt32(b+4,!0);return U+($>1&&$<6?String(W).padStart($,"0"):W)+H},u=new Map,d=new Map;t.forEach((R,b)=>{if(R.type!=="FrameProxy")return;const O=[];for(let U=b+1;U<b+8&&U<t.length;U++)if(t[U].type==="EndJointStyle"&&O.push(n[t[U].hend]),t[U].type==="TrussMark"){const H=h(t[U]);u.set(R.id,H),O.length===2&&d.set(H,O.map($=>$===0));break}});const c=new Map,f=t.map((R,b)=>[R,b]).filter(([R])=>R.type==="LayoutFrameEndpoint"&&n[R.hend]===1),g=R=>n.subarray(R.hend,R.next),v=(R,b)=>{const O=new DataView(R.buffer,R.byteOffset+b+1,16),U=[O.getFloat64(0,!0),O.getFloat64(8,!0)];return Se(U[0])&&Se(U[1])?U:null},m=R=>{if(!R||R.type!=="Point2DList")return null;const b=g(R);if(b[0]!==5||b[1]!==2||b.length<34)return null;const O=v(b,1),U=v(b,17);return O&&U?[O,U]:null};f.forEach(([R,b])=>{const O=e.getInt32(R.hend+1,!0),U=n[R.hend+5],H=i.get(O);if(!H||H.type!=="LayoutFrame"||U>1)return;const $=g(R),W={kind:null,P:null,C:null,host:null};$.length>=28&&$[6]===1&&$[11]===3&&(W.kind="pt",W.P=v($,11),W.C=m(t[b+1]));const Z=t[b+1],it=Z?Z.type:"";if(it==="LayoutFrameRoofLink"){W.kind=W.kind||"roof";for(let V=b+2;V<b+5&&V<t.length;V++)if(t[V].type==="SurfaceLinkData"){const q=g(t[V]);q.length>=17&&q[q.length-17]===3&&(W.P=W.P||v(q,q.length-17)),W.C=W.C||m(t[V+1]);break}}else if(it==="LayoutFrameSideLink"){W.kind=W.kind||"side";const V=t[b+2];if(V&&V.type==="EntityNotifications"){const q=g(V);q.length>=31&&q[8]===1&&q[14]===3?(W.host=e.getInt32(V.hend+9,!0),W.side=q[13],W.P=W.P||v(q,14),W.C=W.C||m(t[b+3])):t[b+3]&&t[b+3].type==="LayoutFrame"&&(W.host=t[b+3].id,W.inline=!0)}}else if(it==="LayoutFrameEndLink"){W.kind=W.kind||"end";for(let V=b+2;V<b+5&&V<t.length&&t[V].type!=="LayoutFrameEndpoint";V++)if(t[V].type==="Point2DList"){W.C=W.C||m(t[V]);break}}if(!W.P&&/Link$/.test(it)){const V=t[b+2];if(V&&V.type==="EntityNotifications"){const q=g(V);q.length>=25&&q[8]===3&&(W.P=v(q,8))}}if(W.C&&(W.P=[(W.C[0][0]+W.C[1][0])/2,(W.C[0][1]+W.C[1][1])/2]),!W.P&&!W.host){const V=(f.find(([q])=>q.pos>R.pos)||[{pos:R.pos+3e3}])[0].pos;for(let q=b+1;q<b+7&&q<t.length&&t[q].pos<V;q++){const N=m(t[q]);if(N&&l([(N[0][0]+N[1][0])/2,(N[0][1]+N[1][1])/2])){W.C=N,W.P=[(N[0][0]+N[1][0])/2,(N[0][1]+N[1][1])/2],W.fb=!0;break}}if(!W.P){for(let q=R.hend;q<V-17;q++)if(n[q]===3){const N=$n(e,n,q+1,2);if(N&&l(N)){W.P=N,W.fb=!0;break}}}}const I=c.get(O)||{id:O,ends:[],e:[],rel:[],w:45};I.e[U]=W,W.P&&(I.ends[U]=W.P,I.rel[U]=!W.fb,W.fb&&(I.fb=!0)),c.set(O,I)});const p=[];t.map(R=>R.pos);const E=new Set(["FrameEuroCodeProperties","WallPanelLayerDataCollection","CassetteProxy","FrameProxy","TrussMark"]);f.forEach(([R])=>{const b=e.getInt32(R.hend+1,!0);c.has(b)&&n[R.hend+5]===1&&p.push([R.pos,"E",b])});{const R=wd(n,e,t,new Set(u.keys()),E);u.forEach((b,O)=>{p.push([i.get(O).pos,"P",b]),R.get(O).forEach(U=>p.push([U,"P",b]))})}p.sort((R,b)=>R[0]-b[0]);{const R=t.filter(U=>U.type==="CeilingLevel"&&n[U.hend]===1).map(U=>[U.pos,e.getInt32(U.hend+1,!0)]).filter(([,U])=>c.has(U)),b=R.map(U=>U[0]),O=p.filter(U=>U[1]==="P");O.forEach((U,H)=>{const $=o_(b,U[0])+1;if($>=R.length)return;const W=H+1<O.length?O[H+1][0]:1/0;if(R[$][0]>W)return;const Z=c.get(R[$][1]);Z&&!Z.tm&&(Z.tm=U[2],U.used=!0)})}const y=[];p.forEach(R=>{const[,b,O]=R;if(b==="E")c.get(O).tm||y.push(O);else if(!R.used&&y.length){const U=c.get(y.pop());U&&!U.tm&&(U.tm=O)}}),t.forEach((R,b)=>{if(R.type!=="InsertionPoint"||n[R.hend]!==1)return;const O=c.get(e.getInt32(R.hend+1,!0));if(O)for(let U=b+1;U<b+4&&U<t.length;U++){const H=t[U],$=H.hend;if(H.type==="BracingRafterOrigin"&&H.next-$>=21){const W=e.getFloat64($+5,!0),Z=e.getFloat64($+13,!0);Se(W)&&Se(Z)&&(O.bro=[W,Z],Math.abs(Z-W)>.5&&(O.zr=[W,Z]))}if(H.type==="LockedOriginPoint"&&n[$]===3){const W=$n(e,n,$+1,3);if(W&&(O.lp=W),W&&Math.abs(W[2])>.05&&(O.zo=W),W&&n[$+25]===3){const Z=$n(e,n,$+26,2),it=$n(e,n,$+42,2);Z&&it&&Math.hypot(it[0]-Z[0],it[1]-Z[1])>50&&(O.lop=[Z,it])}break}}});const M=R=>{const b=Vh(R.ends[1],R.ends[0]);for(const O of R.e)if(O&&O.C){const U=Math.abs((O.C[1][0]-O.C[0][0])*b[1]-(O.C[1][1]-O.C[0][1])*b[0]);if(U>39&&U<400)return Math.round(U*2)/2}return 0};c.forEach(R=>{if(R.ends[0]&&R.ends[1]){const b=M(R);b&&(R.w=b,R.wc=!0)}}),c.forEach(R=>{if(!R.lop)return;const b=Vh(R.lop[1],R.lop[0]),O=[-b[1],b[0]],U=(Z,it)=>[(Z[0]-it[0])*O[0]+(Z[1]-it[1])*O[1],(Z[0]-it[0])*b[0]+(Z[1]-it[1])*b[1]],H=[0,1].filter(Z=>R.e[Z]&&R.e[Z].P&&!R.e[Z].fb&&/^(roof|pt|side)$/.test(R.e[Z].kind)).map(Z=>U(R.e[Z].P,R.lop[Z])),$=H.length&&H.every(([Z,it])=>Math.abs(it)<.5&&Math.abs(Z)<R.w/2+.5&&Math.abs(Z-H[0][0])<.5)?H[0][0]:0,W=R.lop.map(Z=>[Z[0]+O[0]*$,Z[1]+O[1]*$]);[0,1].forEach(Z=>{const it=R.ends[Z],I=W[Z];if(it&&Math.hypot(it[0]-I[0],it[1]-I[1])<.5){R.e[Z]&&(R.e[Z].fb=!1);return}R.ends[Z]=I,R.rel[Z]=!0,R.e[Z]?(R.e[Z].C0=R.e[Z].C,R.e[Z].C=null,R.e[Z].fb=!1):R.e[Z]={kind:"lop"},R.lopfix=!0}),R.e.every(Z=>!Z||!Z.fb)&&(R.fb=!1)});const P=R=>{const b=i.get(R);if(!b)return"";const O=un.decode(n.subarray(b.hend,b.hend+120)),U=/R[áa]m P[ůu]dorysu \d+/.exec(O);return U?U[0]:""},S=[...c.values()].map(R=>({...R,name:P(R.id),sq:d.get(R.tm)})),k=new Map;t.forEach((R,b)=>{if(R.type!=="WallEndpoint"||n[R.hend]!==1)return;const O=e.getInt32(R.hend+1,!0),U=n[R.hend+5],H=i.get(O);if(!H||H.type!=="Wall2D"||U>1)return;const $=k.get(O)||{id:O,e:[]};k.set(O,$),t[b+1]&&t[b+1].type==="WallSideLink"&&(($.sl=$.sl||[])[U]=t[b+1].id);const W=it=>{const I=e.getFloat64(it,!0),V=e.getFloat64(it+8,!0),q=e.getFloat64(it+16,!0),N=e.getFloat64(it+24,!0);Se(I)&&Se(V)&&(($.r=$.r||[])[U]=[I,V]),Se(q)&&q<0&&q>-2e4&&($.zb=$.zb==null?q:Math.min($.zb,q)),Se(N)&&Math.abs(N)<3e4&&($.zt=$.zt==null?N:Math.max($.zt,N))};if(R.next-R.hend>=44&&n[R.hend+11]===3)W(R.hend+12);else for(let it=b+1;it<b+4&&it<t.length;it++){const I=t[it];if(I.type==="EntityNotifications"&&I.next-I.hend>=41&&n[I.hend+8]===3){W(I.hend+9);break}}let Z=0;for(let it=b+1;it<b+12&&it<t.length;it++){const I=t[it].type;if(I==="WallEndpoint"||I==="Wall2D"||I==="WallDescription")break;if(I!=="Point2DList")continue;const V=t[it].hend;if(n[V]===5&&n[V+1]===2){const q=[$n(e,n,V+2,2),$n(e,n,V+18,2)],N=q[0]&&q[1]?Math.hypot(q[1][0]-q[0][0],q[1][1]-q[0][1]):0;N>20&&N>Z+.5&&(Z=N,$.e[U]=q)}}});{let R=null,b=null,O=null,U=null;const H=new Map;t.forEach($=>{if($.type==="WallDescription"){O=U=$.id;return}if($.type==="Appearance3D"||$.type==="StandardTexture"){for(let W=$.hend;W<$.next-4;W++)if(n[W]===1){const Z=e.getInt32(W+1,!0),it=i.get(Z);if(it&&it.type==="WallDescription"){U==null&&(O=Z);break}}}if(($.type==="WallProfile"||$.type==="EmptyWallProfile")&&n[$.hend]===5){const W=n[$.hend+1];if($.next-$.hend!==11+16*W)return;const Z=[];for(let I=0;I<W;I++){const V=e.getFloat64($.hend+2+16*I,!0),q=e.getFloat64($.hend+10+16*I,!0);if(!Se(V)||!Se(q))return;Z.push([V,q])}const it=e.getFloat64($.hend+3+16*W,!0);Se(it)&&(R={P:Z,base:it});return}if($.type==="WallLayer"&&$.next-$.hend>=41){const W=V=>e.getFloat64($.hend+V,!0),Z=W(9),it=W(17),I=W(33);if([Z,it,I].every(V=>Se(V)&&V>=0&&V<1e3)){const V={pw:Z,ph:Z>1?it:0,gap:I};U!=null&&!H.has(U)&&H.set(U,V),(!b||Z>1&&!(b.pw>1))&&(b=V)}return}if($.type==="WallPanelOpeningLabels"){for(let W=0;W<Math.min(12,$.next-$.hend-4);W++)if(n[$.hend+W]===1){const Z=k.get(e.getInt32($.hend+W+1,!0));if(Z){R&&(Z.prof=R);const it=b||(O!=null?H.get(O):null);it&&(Z.lay=it),R=b=O=U=null;break}}}})}{const R=new Map;t.forEach((b,O)=>{if(b.type!=="EntityNotifications"||O<1||t[O-1].type!=="WallSideLink"||b.next-b.hend<19||n[b.hend+8]!==1||n[b.hend+14]!==1)return;const U=e.getInt32(b.hend+9,!0),H=e.getInt32(b.hend+15,!0);k.has(U)&&R.set(H,U)}),k.forEach(b=>{b.sl&&(b.tg=b.sl.map(O=>O!=null?R.get(O):void 0))})}const T=new Set,x=new Set(k.keys());t.forEach(R=>{if(R.type==="WallLoadTransferArrow"){for(let b=R.hend;b<R.next-4;b++)if(n[b]===1){const O=e.getInt32(b+1,!0);x.has(O)&&T.add(O)}}});let _=145;for(const R of t){if(R.type!=="WallLayer"&&R.type!=="WallDescription"&&R.type!=="EntityName")continue;const b=/(\d{2,3})_(\d{2,3})/.exec(un.decode(n.subarray(R.hend,Math.min(R.next,R.hend+80))));if(b){_=+b[2];break}}const A=c_([...k.values()].map(R=>({...R,sup:T.has(R.id)}))).map(R=>({...R,pw:_})),C=R=>t.filter(b=>b.type===R).length,w=[];t.forEach((R,b)=>{if(R.type!=="LayoutBrace")return;const O=[];let U=null;for(let H=b+1;H<b+30&&H<t.length;H++){const $=t[H];if($.type==="LayoutBrace")break;if($.type==="EntityNotifications"&&t[H-1].type==="LinearExtrusionEndLink"&&n[$.hend+8]===3){const W=$n(e,n,$.hend+9,3);W&&O.push(W)}if($.type==="LinearExtrusionRectangularProfile"&&!U&&$.next-$.hend>=49){const W=e.getFloat64($.hend+33,!0),Z=e.getFloat64($.hend+41,!0),it=e.getFloat64($.hend,!0);W>=5&&W<=500&&Z>=5&&Z<=500&&(U=[W,Z,Se(it)&&Math.abs(it)<=360?it:0])}}O.length===2&&Math.hypot(O[1][0]-O[0][0],O[1][1]-O[0][1],O[1][2]-O[0][2])>100&&w.push({a:O[0],b:O[1],w:U?U[0]:30,h:U?U[1]:80,r:U?U[2]:0})});const L=[];return t.forEach((R,b)=>{if(R.type!=="Polygon2D"||b<1||t[b-1].type!=="PolyArea2D"||n[R.hend]!==5)return;const O=n[R.hend+1];if(O<3||R.next-R.hend<2+16*O)return;const U=[];for(let $=0;$<O;$++){const W=e.getFloat64(R.hend+2+16*$,!0),Z=e.getFloat64(R.hend+10+16*$,!0);if(!Se(W)||!Se(Z)||Math.abs(W)>1e6||Math.abs(Z)>1e6)return;U.push([W,Z])}Math.abs(U.reduce(($,W,Z)=>{const it=U[(Z+1)%O];return $+W[0]*it[1]-it[0]*W[1]},0))/2>2e5&&L.push(U)}),{edges:[...r.values()],rb:o,frames:S,walls:A,braces:w,rfaces:L,counts:{walls:C("Wall2D"),roofs:C("RoofSurfacePrimary"),wallPlates:C("WallPlate"),faceFix:C("FrameFaceFix"),topMount:C("FrameTopMount"),braces:C("LayoutBrace"),nailed:C("FrameNailed")}}}const ye={sub:(n,t)=>[n[0]-t[0],n[1]-t[1]],add:(n,t)=>[n[0]+t[0],n[1]+t[1]],mul:(n,t)=>[n[0]*t,n[1]*t],dot:(n,t)=>n[0]*t[0]+n[1]*t[1],norm:n=>{const t=Math.hypot(n[0],n[1])||1;return[n[0]/t,n[1]/t]},rot:(n,t)=>[n[0]*Math.cos(t)-n[1]*Math.sin(t),n[0]*Math.sin(t)+n[1]*Math.cos(t)]};function bo(n,t,e,i){const s=ye.sub(i,e),r=t[0]*s[1]-t[1]*s[0];return Math.abs(r)<1e-12?null:[((e[0]-n[0])*s[1]-(e[1]-n[1])*s[0])/r,((e[0]-n[0])*t[1]-(e[1]-n[1])*t[0])/r]}function u_(n,t){const e=Object.fromEntries(t.map(o=>[o.mark,o])),i=new Map(n.frames.map(o=>[o.id,o])),s=o=>o.wc?o.w:e[o.tm]&&e[o.tm].th||o.w||45,r=n.edges,a=(o,l,h)=>{const u=o.e&&o.e[l];if(!u||!u.host)return null;const d=i.get(u.host);if(!d||!d.ends[0]||!d.ends[1])return null;const c=ye.norm(ye.sub(d.ends[1],d.ends[0])),f=[-c[1],c[0]],g=ye.dot(ye.sub(h,d.ends[0]),f)<0?-1:1;return[ye.add(d.ends[0],ye.mul(f,g*s(d)/2)),c]};for(let o=0;o<6;o++)n.frames.forEach(l=>{const h=e[l.tm];h&&[0,1].forEach(u=>{if(l.ends[u])return;const d=1-u,c=l.e[d]&&l.e[d].C;if(!l.ends[d]||!c)return;const f=ye.norm(ye.sub(c[1],c[0])),g=Math.hypot(c[1][0]-c[0][0],c[1][1]-c[0][1]),v=g>=s(l)?Math.asin(Math.min(1,s(l)/g)):Math.PI/2,m=a(l,u,l.ends[d]);let p=null;for(const E of[v,-v,Math.PI-v,Math.PI+v]){const y=ye.rot(f,E);let M;if(m){const S=bo(l.ends[d],y,m[0],ye.add(m[0],m[1]));if(!S||S[0]<=0)continue;M=S[0]}else{if(l.e[u]&&l.e[u].host)continue;{const S=r.map(([k,T])=>bo(l.ends[d],y,k,T)).filter(k=>k&&k[0]>1&&k[1]>=-.001&&k[1]<=1.001).map(k=>k[0]);if(!S.length)continue;M=Math.min(...S)}}const P=Math.min(Math.abs(M-h.box[2]),Math.abs(M-(h.box[2]-h.box[0])));(!p||P<p[0])&&(p=[P,ye.add(l.ends[d],ye.mul(y,M))])}p&&p[0]<300&&(l.ends[u]=p[1],l.solved=!0)})});n.frames.forEach(o=>{if(!o.ends[0]||!o.ends[1])return;const l=ye.norm(ye.sub(o.ends[1],o.ends[0])),h=[-l[1],l[0]],u=s(o)/2;o.corn=[0,1].map(d=>{if(o.e[d]&&o.e[d].C)return o.e[d].C;let c=a(o,d,o.ends[1-d]);if(!c){const v=r.filter(([m,p])=>{const E=ye.norm(ye.sub(p,m));return Math.abs((o.ends[d][0]-m[0])*E[1]-(o.ends[d][1]-m[1])*E[0])<3&&Math.abs(E[0]*l[1]-E[1]*l[0])>.05});v.length===1&&(c=[v[0][0],ye.norm(ye.sub(v[0][1],v[0][0]))])}if(!c)return null;const f=v=>{const m=ye.add(o.ends[d],ye.mul(h,v*u)),p=bo(m,l,c[0],ye.add(c[0],c[1]));return p?ye.add(m,ye.mul(l,p[0])):null},g=[f(1),f(-1)];return g[0]&&g[1]?g:null})}),n.frames.forEach(o=>{(!o.ends[0]||!o.ends[1]||!o.tm||o.fb)&&(o.est=!0)})}async function d_(n,t=()=>{}){const e=await r_(n),i={};e["metadata.dat"]&&un.decode(e["metadata.dat"]).replace(/^﻿/,"").split(/\r?\n/).forEach(u=>{const d=/^(\w+)=(.*)$/.exec(u);d&&!(d[1]in i)&&(i[d[1]]=d[2])});const s=e["_rels/.rels"]?un.decode(e["_rels/.rels"]):"",r={};if(e["Materials.xml"]){const u=un.decode(e["Materials.xml"]);for(const d of u.matchAll(/PlateGuid="([0-9a-f-]+)"[^>]*?PlateName="([^"]+)"/g))r[d[1]]=d[2]}const a=[],o=Object.keys(e).filter(u=>/^frames\/[^/]+\/\d+\.dat$/.test(u));for(let u=0;u<o.length;u++){t(`Väzník ${u+1} / ${o.length}`);const d=o[u],c=d.split("/")[1];let f=e[d];Mo(f)&&(f=await oa(f,"deflate"));const g=l_(f);g.plates.forEach(m=>{m.gauge=r[m.pg]||""});{let m=e[d.replace(/\.dat$/,".results.dat")];try{m&&Mo(m)&&(m=await oa(m,"deflate"));const p=s_(m||null,f,g.members);g.res=p.calc?{calc:!0,m:p.members.map(E=>E.csi==null?null:{u:E.csi,seg:(E.segs||[]).map(y=>[y.c0,y.c1,y.csi])})}:{calc:!1}}catch{g.res={calc:!1,why:"Výsledky výpočtu sa nepodarilo prečítať."}}}const v=new RegExp("Frame_"+c+"_Trussmark_(.*?)_Version").exec(s);g.mark=v?v[1]:g.name,g.guid=c,a.push(g)}{const u=a.flatMap(c=>c.members.filter(f=>f.kind==="Horný pás"&&f.depth>=80).map(f=>Math.round(f.depth))),d=u.sort((c,f)=>u.filter(g=>g===f).length-u.filter(g=>g===c).length)[0];d&&a.forEach(c=>c.members.forEach(f=>{f.kind==="Horný pás"&&f.depth<80&&!f.real&&(f.depth=d,f.est=!0)}))}t("Pôdorys…");let l=e["data.dat"];Mo(l)&&(l=await oa(l,"deflate"));const h=h_(l);{const u=f=>String(f||"").replace(/(\D|^)0+(\d)/g,"$1$2"),d=new Set(a.map(f=>f.mark)),c=new Map(a.map(f=>[u(f.mark),f.mark]));h.frames.forEach(f=>{f.tm&&!d.has(f.tm)&&c.has(u(f.tm))&&(f.tm=c.get(u(f.tm)))})}u_(h,a);{const u=Object.fromEntries(a.map(d=>[d.mark,d]));h.frames.forEach(d=>{const c=u[d.tm];if(!c||!d.ends[0]||!d.ends[1]||d.zr||c.members.length<3)return;const f=c.box[2]-c.box[0],g=Math.hypot(d.ends[1][0]-d.ends[0][0],d.ends[1][1]-d.ends[0][1]);(g>1.5*f||g<.6*f)&&(d.est=!0,d.tmBad=!0)})}return globalThis.__pmrDebug&&globalThis.__pmrDebug(h),h.frames=h.frames.filter(u=>u.ends[0]&&u.ends[1]),{meta:i,frames:a,layout:h}}function f_(n){if(!n.zo||!n.ends[0]||!n.ends[1])return{};const t=Math.hypot(n.ends[1][0]-n.ends[0][0],n.ends[1][1]-n.ends[0][1])||1,e=Math.hypot(n.zo[0]-n.ends[1][0],n.zo[1]-n.ends[1][1])<Math.hypot(n.zo[0]-n.ends[0][0],n.zo[1]-n.ends[0][1]);let i=n.zo[2],s=0;if(n.zr&&Math.abs(i-n.zr[0])>1&&Math.abs(i-n.zr[1])>1&&(i=n.zr[0]),n.zr){const r=(n.zr[1]-n.zr[0])/t*(e?-1:1);s=Math.atan(r),e&&(i=n.zo[2]-r*t)}return{z:Math.round(i*1e3)/1e3,tl:s?Math.round(s*1e6)/1e6:void 0,zb:!n.zr&&n.bro&&Math.abs(n.bro[0])>.5?Math.round(n.bro[0]*1e3)/1e3:void 0}}function p_(n){const t=i=>Math.round(i*10)/10,e=i=>Math.round(i*1e3)/1e3;return{meta:Object.fromEntries(["JobNo","TextValue0","TextValue1","Fabricator","Users","DesignCode","ProgramVersionName","LastSavedUTC","defaultTreatment"].map(i=>[i,n.meta[i]||""])),v:12,frames:n.frames.map(i=>({mark:i.mark,name:i.name,pitch:i.pitch,mat:i.mat,brace:i.brace||void 0,th:i.th&&i.th!==45?i.th:void 0,ply:i.ply||void 0,box:i.box.map(t),nd:i.members.some(s=>s.real)?void 0:!0,members:i.members.map(s=>({poly:s.poly.map(r=>r.map(t)),c:s.c.map(t),depth:t(s.depth),sd:s.sd||void 0,ly:s.ly||void 0,len:Math.round(s.len),kind:s.kind,label:s.label,est:s.est||void 0})),plates:i.plates.map(s=>({type:s.type,w:t(s.w),l:t(s.l),gauge:s.gauge||"",at:s.at&&s.at.map(e),a:Math.round((s.a||0)*1e3)/1e3})),runner:i.runner||void 0,site:i.site||void 0,res:i.res?i.res.calc?{calc:!0,m:i.res.m.map(s=>s&&{u:Math.round(s.u*1e4)/1e4,seg:s.seg.map(r=>[t(r[0]),t(r[1]),Math.round(r[2]*1e4)/1e4])})}:i.res:void 0})),layout:{rfaces:(n.layout.rfaces||[]).map(i=>i.map(s=>s.map(t))),braces:(n.layout.braces||[]).map(i=>({a:i.a.map(t),b:i.b.map(t),w:i.w,h:i.h,r:i.r||void 0})),edges:n.layout.edges.map(i=>i.map(s=>s.map(t))),walls:(n.layout.walls||[]).map(i=>({poly:i.poly.map(s=>s.map(t)),est:i.est||void 0,sup:i.sup||void 0,pw:i.pw||145,zb:i.zb!=null?t(i.zb):void 0,zt:i.zt?t(i.zt):void 0,tp:i.tp?i.tp.map(s=>s.map(t)):void 0,pl:i.pl!=null?i.pl:void 0,ph:i.ph?t(i.ph):void 0,gap:i.gap?t(i.gap):void 0})),rb:n.layout.rb,counts:n.layout.counts,frames:n.layout.frames.map(i=>({name:i.name,tm:i.tm,w:i.wc?t(i.w):void 0,lp:i.lp?i.lp.map(e):void 0,ends:i.ends.map(s=>s.map(e)),corn:(i.corn||[]).map(s=>s?s.map(r=>r.map(e)):null),est:i.est||void 0,tb:i.tmBad||void 0,sq:i.sq&&i.sq.some(Boolean)?i.sq:void 0,ek:(i.e||[]).map(s=>s?s.kind:null).join("/")||void 0,...f_(i)}))}}}var Hh={};const Qt=(n,t)=>[n[0]-t[0],n[1]-t[1]],ie=(n,t)=>n[0]*t[0]+n[1]*t[1],In=n=>{const t=Math.hypot(n[0],n[1])||1;return[n[0]/t,n[1]/t]};function $h(n){return n[0]*(n[4]*n[8]-n[5]*n[7])-n[1]*(n[3]*n[8]-n[5]*n[6])+n[2]*(n[3]*n[7]-n[4]*n[6])}function m_(n,t,e){const i=[n[0],n[1],n[2],t[0],t[1],t[2],e[0],e[1],e[2]],s=$h(i);if(Math.abs(s)<1e-12)return null;const r=[n[3],t[3],e[3]],a=[];for(let o=0;o<3;o++){const l=i.slice();for(let h=0;h<3;h++)l[h*3+o]=r[h];a.push($h(l)/s)}return a}function or(n){const t=[];for(let s=0;s<n.length;s++)for(let r=s+1;r<n.length;r++)for(let a=r+1;a<n.length;a++){const o=m_(n[s],n[r],n[a]);if(!o)continue;let l=!0;for(const h of n)if(h[0]*o[0]+h[1]*o[1]+h[2]*o[2]>h[3]+1e-4){l=!1;break}l&&!t.some(h=>Math.abs(h[0]-o[0])<.001&&Math.abs(h[1]-o[1])<.001&&Math.abs(h[2]-o[2])<.001)&&t.push(o)}const i=[];return n.forEach(s=>{const r=t.map((d,c)=>[d,c]).filter(([d])=>Math.abs(s[0]*d[0]+s[1]*d[1]+s[2]*d[2]-s[3])<.001).map(([,d])=>d);if(r.length<3)return;const a=[0,1,2].map(d=>r.reduce((c,f)=>c+t[f][d],0)/r.length),o=[s[0],s[1],s[2]],l=Math.abs(o[0])<.9?[1,0,0]:[0,1,0],h=Pl(ps(o,l)),u=ps(o,h);r.sort((d,c)=>{const f=t[d].map((v,m)=>v-a[m]),g=t[c].map((v,m)=>v-a[m]);return Math.atan2(le(f,u),le(f,h))-Math.atan2(le(g,u),le(g,h))}),i.push({n:o,idx:r})}),{V:t,F:i}}const ps=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],le=(n,t)=>n[0]*t[0]+n[1]*t[1]+n[2]*t[2],Pl=n=>{const t=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/t,n[1]/t,n[2]/t]},Td=n=>{let t=0;for(let e=0;e<n.length;e++){const i=n[e],s=n[(e+1)%n.length],r=n[(e+2)%n.length],a=(s[0]-i[0])*(r[1]-s[1])-(s[1]-i[1])*(r[0]-s[0]);if(Math.abs(a)<1e-6)continue;const o=Math.sign(a);if(t&&o!==t)return!1;t=o}return!0};function Ts(n,t){let e=1/0,i=-1/0;for(const s of n){const r=s.poly;for(let a=0;a<r.length;a++){const o=r[a],l=r[(a+1)%r.length];for(const h of[t-25,t,t+25]){if((o[0]-h)*(l[0]-h)>0)continue;const u=Math.abs(l[0]-o[0])<1e-9?0:(h-o[0])/(l[0]-o[0]),d=o[1]+u*(l[1]-o[1]);e=Math.min(e,d,Math.abs(l[0]-o[0])<1e-9?l[1]:d),i=Math.max(i,d,Math.abs(l[0]-o[0])<1e-9?l[1]:d)}}}return e<=i?[e,i]:null}function Rl(n,t){let e=0;for(let r=0;r<n.length;r++){const a=n[r],o=n[(r+1)%n.length];e+=a[0]*o[1]-o[0]*a[1]}const i=e>0?1:-1,s=[];for(let r=0;r<n.length;r++){const a=n[r],o=n[(r+1)%n.length],l=Qt(o,a),h=Math.hypot(l[0],l[1]);if(h<1e-6)continue;const u=[l[1]/h*i,-l[0]/h*i];s.push([u[0],u[1],0,u[0]*a[0]+u[1]*a[1]])}return s.push([0,0,1,t],[0,0,-1,t]),s}function Eo(n,t,e,i){const s=[ie(Qt(n,e.P0),e.u),ie(Qt(n,e.P0),e.n)],r=[ie(t,e.u),ie(t,e.n)];let a=[r[1],-r[0]],o=a[0]*s[0]+a[1]*s[1];return a[0]*i[0]*e.c+a[1]*i[1]>o&&(a=[-a[0],-a[1]],o=-o),[a[0]*e.c,-a[0]*e.s,a[1],o]}const kl=(n,t)=>{const e=t.th||45,i=Math.round((n.w||e)/e);return i>=2&&Math.abs(n.w-i*e)<3?i*e:e},Gh=(n,t)=>Math.max(1,Math.round(kl(n,t)/(t.th||45))*(t.ply||1));function g_(n){const t=Object.fromEntries(n.frames.map(c=>[c.mark,c])),e=n.layout.edges||[],i=parseFloat(String((n.meta||{}).ProgramVersionName||"").replace(/^(\d{4})\.(\d).*/,"$1.$2"))||9999,s=n.layout.frames.map((c,f)=>{const g=t[c.tm];if(!g)return null;const v=c.tl||0,m=Math.hypot(c.ends[1][0]-c.ends[0][0],c.ends[1][1]-c.ends[0][1])>1?In(Qt(c.ends[1],c.ends[0])):[1,0],p=w=>{const L=c.corn&&c.corn[w];return L?Math.abs((L[1][0]-L[0][0])*m[0]+(L[1][1]-L[0][1])*m[1])/2:0},E=Math.hypot(c.ends[1][0]-c.ends[0][0],c.ends[1][1]-c.ends[0][1]),y=Math.cos(v),M=-(g.box[0]*y+p(0)),P=E-(g.box[2]*y-p(1)),S=(c.ek||"").split("/"),k=Math.abs(M-P)<1.5?M:g.box[0]<-.5&&E>g.box[2]*y+.5?S[0]==="roof"?M:S[1]==="roof"?P:S[0]?M:Math.min(-g.box[0]*y,P):0,T=c.lp&&(!v&&!g.brace||i>=2024)?ie(Qt(c.lp,c.ends[0]),m):null,x=T!=null&&Math.abs(ie(Qt(c.lp,c.ends[0]),[m[1],-m[0]]))<50&&T>-g.box[2]-100&&T<E+100&&Math.abs(T)>.5&&Math.abs(T-E)>.5,_=!x&&v&&!g.brace&&i>=2024&&T!=null&&Math.abs(T)<=.5&&Math.abs(ie(Qt(c.lp,c.ends[0]),[m[1],-m[0]]))<1,A=x?[c.ends[0][0]+T*m[0],c.ends[0][1]+T*m[1]]:_?c.ends[0].slice():[c.ends[0][0]+k*m[0],c.ends[0][1]+k*m[1]],C=c.ends[1];return{k:f,L:c,F:g,P0:A,P1:C,u:m,n:[m[1],-m[0]],len:ie(Qt(C,A),m),w2:kl(c,g)/2,b0:g.box[0]*Math.cos(v),b2:g.box[2]*Math.cos(v),z:(c.z||0)+(v?Math.tan(v)*ie(Qt(A,c.ends[0]),m):0),flat:!v&&g.brace&&(c.z||0)>900&&g.box[3]-g.box[1]<g.box[2]-g.box[0],c:Math.cos(v),s:Math.sin(v),ply:Gh(c,g),t:kl(c,g)/Gh(c,g)}}).filter(Boolean);globalThis.process&&Hh&&Hh.NOPAR||s.forEach(c=>{c.L.tl||s.forEach(f=>{if(f===c||f.L.tl||Math.abs(ie(f.u,c.u))<.999)return;const g=ie(Qt(c.P0,f.P0),f.n),v=c.w2+f.w2;if(Math.abs(g)>v-1||Math.abs(g)<1)return;const m=ie(Qt(c.P0,f.P0),f.u)+c.b0*Math.sign(ie(c.u,f.u)),p=ie(Qt(c.P0,f.P0),f.u)+c.b2*Math.sign(ie(c.u,f.u));if(Math.min(Math.max(m,p),f.b2)-Math.max(Math.min(m,p),f.b0)<100||(c.z+Math.min(0,c.F.box[1]),c.z+c.F.box[3],f.z+Math.min(0,f.F.box[1]),f.z+f.F.box[3],c.F.members.length!==1||f.F.members.length<2||c.w2>40))return;const E=Math.sign(g),y=E*v-g;c.P0=[c.P0[0]+f.n[0]*y,c.P0[1]+f.n[1]*y],c.P1=[c.P1[0]+f.n[0]*y,c.P1[1]+f.n[1]*y]})});const r=(c,f,g)=>{let v=0,m=1;const p=Qt(f,c);let E=0;g.forEach((y,M)=>{const P=g[(M+1)%g.length];E+=y[0]*P[1]-P[0]*y[1]});for(let y=0;y<g.length;y++){const M=g[y],P=g[(y+1)%g.length],S=Qt(P,M),k=E>0?[S[1],-S[0]]:[-S[1],S[0]],T=ie(k,p),x=ie(k,Qt(M,c));if(Math.abs(T)<1e-12){if(x<0)return 0;continue}const _=x/T;if(T<0?v=Math.max(v,_):m=Math.min(m,_),v>m)return 0}return(m-v)*Math.hypot(p[0],p[1])},a=e.flat(),o=a.length?[a.reduce((c,f)=>c+f[0],0)/a.length,a.reduce((c,f)=>c+f[1],0)/a.length]:[0,0];s.forEach(c=>{c.flat&&c.L.zb!=null&&(c.z=c.L.zb)}),s.forEach(c=>{if(!c.L.tl&&!c.flat)return;const f=c.F.box[3],g=y=>{const M=(P,S)=>[c.P0[0]+P*c.c*c.u[0]+S*y*c.n[0],c.P0[1]+P*c.c*c.u[1]+S*y*c.n[1]];return[M(c.F.box[0]+20,-5),M(c.F.box[2]-20,-5),M(c.F.box[2]-20,f+5),M(c.F.box[0]+20,f+5)]};let v=-1;if(c.F.brace){const y=k=>{const T=g(k);let x=0;return s.forEach(_=>{_===c||_.L.tl||_.flat||Math.abs(ie(_.u,c.u))>.5||(x+=r(_.L.ends[0],_.L.ends[1],T))}),Math.round(x)},M=y(1),P=y(-1),S=[c.P0[0]+c.u[0]*c.len/2,c.P0[1]+c.u[1]*c.len/2];v=M!==P&&!c.flat?M>P?1:-1:(o[0]-S[0])*c.n[0]+(o[1]-S[1])*c.n[1]>0?1:-1}if(c.F.brace){const y=c.F.box[3]-c.F.box[1],M=(P,S,k)=>s.reduce((T,x)=>{if(x===c||k&&!x.F.brace||Math.abs(ie(x.u,c.u))<.999)return T;const _=x.L.ends.filter(Boolean);if(_.length<2)return T;const A=ie(Qt(_[0],c.P0),c.n)*P,C=ie(Qt(_[0],c.P0),c.u),w=ie(Qt(_[1],c.P0),c.u);return T+(Math.abs(A-S)<3&&Math.max(C,w)>50&&Math.min(C,w)<c.len-50?1:0)},0);for(const[P,S]of[[y+22.5,!1],[y,!0]]){const k=M(1,P,S),T=M(-1,P,S);if(k!==T){v=k>T?1:-1;break}}}const m=[c.u[0]*c.c,c.u[1]*c.c,c.s],p=[c.n[0]*v,c.n[1]*v,0];let E=[m[1]*p[2]-m[2]*p[1],m[2]*p[0]-m[0]*p[2],m[0]*p[1]-m[1]*p[0]];E[2]<0&&(E=E.map(y=>-y)),c.lie={X:m,Y:p,N:E}});const l=(c,f,g)=>{const v=ie(Qt(c,f.P0),f.u),m=ie(Qt(c,f.P0),f.n);if(!(v>f.b0+g&&v<f.b2-g&&Math.abs(m)<f.w2-g))return!1;for(const p of[0,1]){const E=f.L.corn&&f.L.corn[p];if(!E)continue;const y=In(Qt(E[1],E[0])),M=[-y[1],y[0]],P=f.L.ends[1-p],S=Math.sign(ie(Qt(P,E[0]),M));if(S&&ie(Qt(c,E[0]),M)*S<g)return!1}return!0},h=parseFloat(String((n.meta||{}).ProgramVersionName||"").replace(/^(\d{4})\.(\d).*/,"$1.$2"))||9999,u=h<2024.3,d=c=>e.some(([f,g])=>{if(Math.hypot(g[0]-f[0],g[1]-f[1])<1)return!1;const v=In(Qt(g,f));return c.every(m=>Math.abs((m[0]-f[0])*v[1]-(m[1]-f[1])*v[0])<3)});return s.map(c=>{const f=[(c.F.box[0]+c.F.box[2])/2,0],g=[];if(c.lie)return{k:c.k,tm:c.L.tm,P0:c.P0,u:c.u,n:c.n,w2:c.w2,z:c.z,c:1,s:0,ply:c.ply,lie:c.lie,members:v_(c,__(c,s))};const v=[0,1].map(p=>u&&!!(c.L.corn&&c.L.corn[p])&&!d(c.L.corn[p])&&Math.abs(Math.abs(ie(In(Qt(c.L.corn[p][1],c.L.corn[p][0])),c.u))-Math.SQRT1_2)>.02&&Math.abs(ie(In(Qt(c.L.corn[p][1],c.L.corn[p][0])),c.u))>.05);[0,1].forEach(p=>{if(v[p])return;const E=c.L.corn&&c.L.corn[p];if(E)g.push(Eo(E[0],In(Qt(E[1],E[0])),c,f));else{const y=e.filter(([M,P])=>{if(Math.hypot(P[0]-M[0],P[1]-M[1])<1)return!1;const S=In(Qt(P,M)),k=c.L.ends[p];return Math.abs((k[0]-M[0])*S[1]-(k[1]-M[1])*S[0])<3&&Math.abs(S[0]*c.u[1]-S[1]*c.u[0])>.05});if(y.length>=2&&c.F.box[1]<-1){const M=[];y.forEach(([k,T])=>{const x=In(Qt(T,k));[-1,1].forEach(_=>{const A=[c.P0[0]+_*c.w2*c.n[0],c.P0[1]+_*c.w2*c.n[1]],C=c.u[0]*x[1]-c.u[1]*x[0];Math.abs(C)<1e-9||M.push(((k[0]-A[0])*x[1]-(k[1]-A[1])*x[0])/C/c.c)})});const P=(c.F.box[0]+c.F.box[2])/2,S=M.filter(k=>p?k>P:k<P);if(S.length){const k=p?Math.min(...S):Math.max(...S);g.push(p?[1,0,0,k]:[-1,0,0,-k]);return}}y.forEach(([M,P])=>g.push(Eo(M,In(Qt(P,M)),c,f)))}});const m=c.F.members.map(p=>{const E=p.poly.map(T=>T[0]),y=(Math.min(...E)+Math.max(...E))/2,M=[c.P0[0]+y*c.c*c.u[0],c.P0[1]+y*c.c*c.u[1]],P=[];[Math.min(...E),Math.max(...E)].forEach((T,x)=>{if(v[x])return;const _=[-1,1].map(A=>[c.P0[0]+T*c.c*c.u[0]+A*c.w2*c.n[0],c.P0[1]+T*c.c*c.u[1]+A*c.w2*c.n[1]]);s.forEach(A=>{if(A===c||A.lie||Math.abs(ie(A.u,c.u))>.97||l(M,A,-1)||!_.some(O=>l(O,A,.5)))return;const C=ie(Qt(_[0],A.P0),A.u);if(C<A.b0+250||C>A.b2-250)return;const w=Ts(A.F.members,C/A.c),L=Ts([p],T);if(!w||!L||Math.min(w[1]+A.z,L[1]+c.z)-Math.max(w[0]+A.z,L[0]+c.z)<1)return;const R=ie(Qt(M,A.P0),A.n)>0?1:-1,b=[A.P0[0]+A.n[0]*R*A.w2,A.P0[1]+A.n[1]*R*A.w2];P.push(Eo(b,A.u,c,[y,0]))})}),!c.F.brace&&!/vertik|svislic/i.test(p.kind||"")&&!(p.c&&Math.abs(p.c[3]-p.c[1])<1)&&[c.F.box[0],c.F.box[2]].forEach(T=>{const x=p.poly.filter(C=>Math.abs(C[0]-T)<.6);if(x.length<2)return;const _=Math.max(...x.map(C=>C[1])),A=Math.min(...x.map(C=>C[1]));A>=-.5||_-A<=150.5||P.push([0,-1,0,-(_-100)])});const S=Td(p.poly),k=S?g.concat(P):[];if(p.ly){const T=c.F.th||45,x=p.ly>0?c.w2+(p.ly-1)*T:-c.w2+p.ly*T,_=x+T,A=Rl(p.poly,c.w2).slice(0,-2).concat([[0,0,1,_],[0,0,-1,-x]]);return[{label:p.label,kind:p.kind,ply:0,scab:p.ly,...or(A.concat(k)),convex:S,axis:p.c||null}]}return Array.from({length:c.ply},(T,x)=>{const _=-c.w2+x*c.t,A=_+c.t,C=Rl(p.poly,c.w2).slice(0,-2).concat([[0,0,1,A],[0,0,-1,-_]]);return{label:p.label,kind:p.kind,ply:x,...or(C.concat(k)),convex:S,axis:p.c||null}})}).flat();return{k:c.k,tm:c.L.tm,P0:c.P0,u:c.u,n:c.n,w2:c.w2,z:c.z,c:c.c,s:c.s,ply:c.ply,members:m}})}function v_(n,t=[]){return n.F.members.flatMap(e=>Array.from({length:n.ply},(i,s)=>{const r=-n.w2+s*n.t,a=r+n.t;return{label:e.label,kind:e.kind,ply:s,...or(Rl(e.poly,n.w2).slice(0,-2).concat([[0,0,1,a],[0,0,-1,-r]],t)),convex:Td(e.poly),axis:e.c||null}}))}function __(n,t){const e=h=>Qe(n,h),i=n.F.box,s=[i[0],i[2]].flatMap(h=>[i[1],i[3]].flatMap(u=>[-n.w2,n.w2].map(d=>e([h,u,d])))),r=n.lie.N,a=e([i[0],i[1],n.w2]),o=le(r,a),l=[];n.F.brace||t.forEach(h=>{if(h===n||!h.lie)return;const u=h.lie.N;if(le(r,u)>.98)return;const d=h.F.box,c=[d[0],d[2]].flatMap(L=>[d[1],d[3]].flatMap(R=>[-h.w2,h.w2].map(b=>Qe(h,[L,R,b])))),f=le(u,Qe(h,[d[0],d[1],h.w2])),g=ps(r,u),v=le(g,g);if(v<1e-6||Math.abs(g[2])>.3*Math.sqrt(v))return;ps(g,r).map((L,R)=>0);const m=[0,1,2].map(L=>(o*ps(u,g)[L]+f*ps(g,r)[L])/v);let p=Pl([g[1],-g[0],0]),E=le(p,m);const y=L=>le(p,L)-E;s.reduce((L,R)=>L+y(R),0)/s.length>0&&(p=p.map(L=>-L),E=-E);const P=s.filter(L=>y(L)>1).length,S=c.filter(L=>y(L)>1).length;if(!P||S<c.length/2)return;const k=L=>le(L,g)/Math.sqrt(v),T=s.map(k),x=c.map(k);if(Math.min(Math.max(...T),Math.max(...x))-Math.max(Math.min(...T),Math.min(...x))<20||Math.min(...c.map(L=>Math.abs(y(L))))>400)return;const _=n.lie.X,A=n.lie.Y,C=n.lie.N,w=[n.P0[0],n.P0[1],n.z];l.push([le(p,_),le(p,A),le(p,C),E-le(p,w)+n.w2*le(p,C)])});{const h=n.lie.X,u=Pl([h[0],h[1],0]),d=h[2]>=0?1:-1,c=d>0?i[0]:i[2],f=e([c,(i[1]+i[3])/2,n.w2]),g=e([(i[0]+i[2])/2,(i[1]+i[3])/2,n.w2]);let v=null;if(t.forEach(m=>{m.lie||m===n||Math.abs(m.u[0]*u[0]+m.u[1]*u[1])<.995||[m.F.box[0],m.F.box[2]].forEach(p=>{const E=Qe(m,[p,0,0]),y=Math.abs((E[0]-f[0])*u[1]-(E[1]-f[1])*u[0]),M=(E[0]-f[0])*u[0]+(E[1]-f[1])*u[1];if(y>3e3||Math.abs(M)>1500)return;const P=-M*d;(!v||P>v.ou+1)&&(v={lat:y,T:E,S:m,x:p,ou:P})})}),v){const m=n.lie.Y,p=n.lie.N,E=[n.P0[0],n.P0[1],n.z],y=(k,T)=>[le(k,h),le(k,m),le(k,p),T-le(k,E)+n.w2*le(k,p)];let M=[u[0],u[1],0],P=le(M,v.T);le(M,g)>P&&(M=M.map(k=>-k),P=-P),l.push(y(M,P));const S=[];if(v.S.F.members.forEach(k=>k.poly.forEach(T=>{Math.abs(T[0]-v.x)<1&&S.push(T[1])})),S.length>=2){const k=Math.max(...S)-Math.min(...S);k>20&&k<400&&l.push(y([0,0,-1],-(f[2]-k)))}}}if(!n.F.brace&&n.L.ends&&n.L.ends[0]&&n.L.ends[1]){const h=n.lie.X,u=n.lie.Y,d=n.lie.N,c=Math.hypot(h[0],h[1]);if(c>.2&&Math.abs(h[2])>.01){const f=[h[0]/c,h[1]/c,0],g=Math.abs(h[2])/c,v=2*n.w2,m=h[2]>0?1:-1,p=(n.L.ek||"").split("/"),E=[n.P0[0],n.P0[1],n.z],y=ie(Qt(n.L.ends[0],n.P0),n.u)/c,M=y+Math.hypot(n.L.ends[1][0]-n.L.ends[0][0],n.L.ends[1][1]-n.L.ends[0][1])/c,P=(i[1]+i[3])/2,S=[[0,y,y-i[0],-1],[1,M,i[2]-M,1]].map(([k,T,x,_])=>({ix:k,xe:T,sg:_,low:_*m<0,ok:p[k]==="roof"&&Math.abs(x-(_*m<0?v*g:0))<=1.5}));S.some(k=>k.low&&k.ok)&&S.forEach(({xe:k,sg:T,ok:x})=>{if(!x)return;const _=e([k,P,n.w2]),A=f.map(w=>w*T),C=le(A,_);l.push([le(A,h),le(A,u),le(A,d),C-le(A,E)+n.w2*le(A,d)])})}}return l}const Qe=(n,t)=>{if(n.mx){const{o:r,ex:a,ey:o,ez:l}=n.mx;return[0,1,2].map(h=>r[h]+t[0]*a[h]+t[1]*o[h]+t[2]*l[h])}if(n.lie){const{X:r,Y:a,N:o}=n.lie,l=t[2]-n.w2;return[0,1,2].map(h=>(h<2?n.P0[h]:n.z)+t[0]*r[h]+t[1]*a[h]+l*o[h])}const e=n.c??1,i=n.s||0,s=t[0]*e-t[1]*i;return[n.P0[0]+s*n.u[0]+t[2]*n.n[0],n.P0[1]+s*n.u[1]+t[2]*n.n[1],(n.z||0)+t[0]*i+t[1]*e]},Wh=new WeakMap;function x_(n){let t=Wh.get(n);return t||(t=g_(n),Wh.set(n,t)),t}function Xh(n){n=n.slice().sort((s,r)=>s[0]-r[0]||s[1]-r[1]);const t=(s,r,a)=>(r[0]-s[0])*(a[1]-s[1])-(r[1]-s[1])*(a[0]-s[0]),e=[],i=[];for(const s of n){for(;e.length>=2&&t(e[e.length-2],e[e.length-1],s)<=0;)e.pop();e.push(s)}for(let s=n.length-1;s>=0;s--){const r=n[s];for(;i.length>=2&&t(i[i.length-2],i[i.length-1],r)<=0;)i.pop();i.push(r)}return e.slice(0,-1).concat(i.slice(0,-1))}const So=new WeakMap;function jh(n){if(So.has(n))return So.get(n);const t=y_(n);return So.set(n,t),t}function y_(n){const t=n.members.map(e=>Xh(e.V.map(i=>Qe(n,i).slice(0,2)))).filter(e=>e.length>=3);return{out:Xh(t.flat()),mem:n.lie?t:null}}const _a=.0012;function Ad(n,t){const e=[];for(t.idx.forEach(i=>{const s=n.V[i];(!e.length||Math.hypot(s[0]-n.V[e[e.length-1]][0],s[1]-n.V[e[e.length-1]][1],s[2]-n.V[e[e.length-1]][2])>.01)&&e.push(i)});e.length>1&&Math.hypot(...[0,1,2].map(i=>n.V[e[0]][i]-n.V[e[e.length-1]][i]))<=.01;)e.pop();for(let i=!0;i&&e.length>3;){i=!1;for(let s=0;s<e.length;s++){const r=n.V[e[(s+e.length-1)%e.length]],a=n.V[e[s]],o=n.V[e[(s+1)%e.length]],l=[a[0]-r[0],a[1]-r[1],a[2]-r[2]],h=[o[0]-a[0],o[1]-a[1],o[2]-a[2]],u=[l[1]*h[2]-l[2]*h[1],l[2]*h[0]-l[0]*h[2],l[0]*h[1]-l[1]*h[0]];if(Math.hypot(...u)<1e-4*(Math.hypot(...l)*Math.hypot(...h)+1e-9)){e.splice(s,1),i=!0;break}}}return e}function M_(n,t,e){if(e.length===3)return[[e[0],e[1],e[2]]];const i=t.n,s=Math.abs(i[0])>Math.abs(i[1])?Math.abs(i[0])>Math.abs(i[2])?0:2:Math.abs(i[1])>Math.abs(i[2])?1:2,r=(s+1)%3,a=(s+2)%3,o=e.map(u=>new bt(n.V[u][r],n.V[u][a])),l=Oi.triangulateShape(o,[]);if(!l.length)return e.slice(1,-1).map((u,d)=>[e[0],e[d+1],e[d+2]]);const h=Oi.isClockWise(o)!==i[s]<0;return l.map(u=>h?[e[u[0]],e[u[2]],e[u[1]]]:[e[u[0]],e[u[1]],e[u[2]]])}function ac(n){const t=n.attributes.position,e=n.index,i=e?e.count:t.count;let s=0,r=0,a=0;for(let l=0;l<t.count;l++)s+=t.getX(l),r+=t.getY(l),a+=t.getZ(l);s/=t.count,r/=t.count,a/=t.count;const o=l=>[t.getX(l),t.getY(l),t.getZ(l)];for(let l=0;l<i;l+=3){const h=e?[e.getX(l),e.getX(l+1),e.getX(l+2)]:[l,l+1,l+2],u=o(h[0]),d=o(h[1]),c=o(h[2]),f=[d[0]-u[0],d[1]-u[1],d[2]-u[2]],g=[c[0]-u[0],c[1]-u[1],c[2]-u[2]],v=[f[1]*g[2]-f[2]*g[1],f[2]*g[0]-f[0]*g[2],f[0]*g[1]-f[1]*g[0]];if(!(v[0]*((u[0]+d[0]+c[0])/3-s)+v[1]*((u[1]+d[1]+c[1])/3-r)+v[2]*((u[2]+d[2]+c[2])/3-a)>=0))if(e)e.setX(l+1,h[2]),e.setX(l+2,h[1]);else for(const p of Object.values(n.attributes)){const E=p.itemSize;for(let y=0;y<E;y++){const M=p.array[(l+1)*E+y];p.array[(l+1)*E+y]=p.array[(l+2)*E+y],p.array[(l+2)*E+y]=M}}}return n}function Cd(n,t,e,i){const s=[],r=[],a=n.axis?[n.axis[2]-n.axis[0],n.axis[3]-n.axis[1]]:null,o=a&&Math.hypot(a[0],a[1])||1,l=a?[a[0]/o,a[1]/o]:[1,0],h=i*.6180339%1*1600,u=i*.414%1*400;n.F.forEach(c=>{const f=Math.abs(c.n[2])>.7,g=Ad(n,c);g.length<3||M_(n,c,g).forEach(v=>v.forEach(m=>{const p=n.V[m];s.push(...e(t,p));const E=p[0]*l[0]+p[1]*l[1],y=-p[0]*l[1]+p[1]*l[0];r.push((E+h)/1e3,(f?y:p[2]*2+y)/1e3+u/1e3)}))});const d=new He;return d.setAttribute("position",new Ne(s,3)),d.setAttribute("uv",new Ne(r,2)),ac(d),d.computeVertexNormals(),d}function b_(n,t,e){const i=new Map;n.F.forEach(a=>{const o=Ad(n,a);o.length<3||o.forEach((l,h)=>{const u=o[(h+1)%o.length],d=l<u?l+"_"+u:u+"_"+l;(i.get(d)||i.set(d,{a:l,b:u,n:[]}).get(d)).n.push(a.n)})});const s=[];i.forEach(a=>{a.n.length===2&&Math.abs(a.n[0][0]*a.n[1][0]+a.n[0][1]*a.n[1][1]+a.n[0][2]*a.n[1][2])>.94||s.push(...e(t,n.V[a.a]),...e(t,n.V[a.b]))});const r=new He;return r.setAttribute("position",new Ne(s,3)),r}function E_(n,t,e,i){const s=new En(n.l,n.w,_a*1e3),r=s.attributes.uv;for(let l=0;l<r.count;l++)r.setXY(l,r.getX(l)*n.l/1e3,r.getY(l)*n.w/1e3);s.rotateZ((n.a||0)*Math.PI/180);const a=e.pl||{c:0,h:e.w2};s.translate(n.at[0],n.at[1],a.c+t*(a.h+_a*500+.2));const o=s.attributes.position;for(let l=0;l<o.count;l++){const h=i(e,[o.getX(l),o.getY(l),o.getZ(l)]);o.setXYZ(l,h[0],h[1],h[2])}return ac(s),s.computeVertexNormals(),s}function S_(n,t,e,i,s){const r=new En(n.l,_a*1e3,Math.min(n.w,e.w2*2-4)),a=r.attributes.uv;for(let l=0;l<a.count;l++)a.setXY(l,a.getX(l)*n.l/1e3,a.getY(l)*n.w/1e3);r.translate(0,t*(s+_a*500+.2),0),r.rotateZ((n.a||0)*Math.PI/180),r.translate(n.at[0],n.at[1],0);const o=r.attributes.position;for(let l=0;l<o.count;l++){const h=i(e,[o.getX(l),o.getY(l),o.getZ(l)]);o.setXYZ(l,h[0],h[1],h[2])}return ac(r),r.computeVertexNormals(),r}function w_(n){const t=l=>{const h=l.poly.map(d=>d[0]),u=l.poly.map(d=>d[1]);return[Math.min(...h),Math.min(...u),Math.max(...h),Math.max(...u)]},e=n.map(t),i=n.map((l,h)=>h),s=l=>i[l]===l?l:i[l]=s(i[l]),r=e.map(l=>Math.max(l[2]-l[0],l[3]-l[1])<=1600&&Math.min(l[2]-l[0],l[3]-l[1])<=200);for(let l=0;l<n.length;l++)for(let h=l+1;h<n.length;h++){if(!r[l]||!r[h])continue;const u=e[l],d=e[h];u[0]<=d[2]+5&&d[0]<=u[2]+5&&u[1]<=d[3]+5&&d[1]<=u[3]+5&&(i[s(l)]=s(h))}const a={};n.forEach((l,h)=>(a[s(h)]=a[s(h)]||[]).push(h));const o=new Set;return n.forEach((l,h)=>{l.zt>0&&r[h]&&!l.sup&&o.add(h)}),Object.values(a).forEach(l=>{if(l.length<3||l.some(v=>n[v].sup||!r[v]))return;const h=Math.min(...l.map(v=>e[v][0])),u=Math.min(...l.map(v=>e[v][1])),d=Math.max(...l.map(v=>e[v][2])),c=Math.max(...l.map(v=>e[v][3]));if(d-h>2e3||c-u>2e3)return;const f=[(h+d)/2,(u+c)/2],g=(v,m)=>{let p=!1;for(let E=0,y=v.length-1;E<v.length;y=E++)v[E][1]>m[1]!=v[y][1]>m[1]&&m[0]<(v[y][0]-v[E][0])*(m[1]-v[E][1])/(v[y][1]-v[E][1])+v[E][0]&&(p=!p);return p};l.some(v=>g(n[v].poly,f))||l.forEach(v=>o.add(v))}),o}const T_=n=>{n=n.slice().sort((s,r)=>s[0]-r[0]||s[1]-r[1]);const t=(s,r,a)=>(r[0]-s[0])*(a[1]-s[1])-(r[1]-s[1])*(a[0]-s[0]),e=[],i=[];return n.forEach(s=>{for(;e.length>=2&&t(e[e.length-2],e[e.length-1],s)<=0;)e.pop();e.push(s)}),n.slice().reverse().forEach(s=>{for(;i.length>=2&&t(i[i.length-2],i[i.length-1],s)<=0;)i.pop();i.push(s)}),e.slice(0,-1).concat(i.slice(0,-1))},Ll=(n,t,e=0)=>{for(let i=0;i<n.length;i++){const s=n[i],r=n[(i+1)%n.length],a=Math.hypot(r[0]-s[0],r[1]-s[1])||1;if(((r[0]-s[0])*(t[1]-s[1])-(r[1]-s[1])*(t[0]-s[0]))/a<-e)return!1}return n.length>=3},Yh=(n,t,e)=>{const i=e[0]-t[0],s=e[1]-t[1],r=i*i+s*s||1,a=Math.max(0,Math.min(1,((n[0]-t[0])*i+(n[1]-t[1])*s)/r));return Math.hypot(n[0]-t[0]-a*i,n[1]-t[1]-a*s)};function A_(n,t){if(n.some(i=>Ll(t,i))||t.some(i=>Ll(n,i)))return 0;let e=1/0;return n.forEach(i=>t.forEach((s,r)=>{e=Math.min(e,Yh(i,s,t[(r+1)%t.length]))})),t.forEach(i=>n.forEach((s,r)=>{e=Math.min(e,Yh(i,s,n[(r+1)%n.length]))})),e}function C_(n,t){let e=n.slice();for(let s=0;s<t.length&&e.length;s++){const r=t[s],a=t[(s+1)%t.length],o=h=>(a[0]-r[0])*(h[1]-r[1])-(a[1]-r[1])*(h[0]-r[0]),l=e;e=[],l.forEach((h,u)=>{const d=l[(u+1)%l.length],c=o(h),f=o(d);if(c>=0&&e.push(h),c>=0!=f>=0){const g=c/(c-f);e.push([h[0]+g*(d[0]-h[0]),h[1]+g*(d[1]-h[1])])}})}let i=0;return e.forEach((s,r)=>{const a=e[(r+1)%e.length];i+=s[0]*a[1]-a[0]*s[1]}),Math.abs(i)/2}function P_(n,t){const e=[],i=n.members.filter(l=>!l.ply).map(l=>{const h=l.V.map(f=>f[2]),u=l.mxq&&l.mxq.ply||1;let d=Math.min(...h),c=Math.max(...h);if(u>1){const f=c-d,g=n.members.filter(v=>v!==l&&v.ply&&v.label===l.label&&v.poly===l.poly);g.forEach(v=>v.V.forEach(m=>{d=Math.min(d,m[2]),c=Math.max(c,m[2])})),g.length||(c=d+f*u)}return{m:l,H:T_(l.V.map(f=>[f[0],f[1]])),z0:d,z1:c}}).filter(l=>l.H.length>=3);if(!i.length)return e;const s=l=>Math.round(l.z0)+"|"+Math.round(l.z1),r={};i.forEach(l=>{r[s(l)]=(r[s(l)]||0)+1});const a=Object.keys(r).sort((l,h)=>r[h]-r[l])[0].split("|").map(Number);return i.forEach(l=>{if(Math.abs(l.z0-a[0])>2||Math.abs(l.z1-a[1])>2){const h=l.z1<=a[0]+2||l.z0>=a[1]-2;e.push({k:"mimo",lab:l.m.label,t:`${l.m.label}: ${h?"príložka z boku (mimo hlavnej roviny o "+Math.round(Math.min(Math.abs(l.z0-a[0]),Math.abs(l.z1-a[1])))+" mm)":"posunutý v hrúbke o "+Math.round((l.z0+l.z1-(a[0]+a[1]))/2)+" mm"}`})}}),t&&t.members.length&&t.members.every(l=>l.sd)||(n.plates||t&&t.plates||[]).forEach(l=>{if(!l.at)return;const h=(l.a||0)*Math.PI/180,u=Math.cos(h),d=Math.sin(h);let c=0,f=0;for(let g=0;g<5;g++)for(let v=0;v<5;v++){const m=(g/4-.5)*l.l*.9,p=(v/4-.5)*l.w*.9,E=[l.at[0]+m*u-p*d,l.at[1]+m*d+p*u];f++,i.some(y=>Math.abs(y.z0-a[0])<=2&&Math.abs(y.z1-a[1])<=2&&Ll(y.H,E,.5))&&c++}c/f<.3&&e.push({k:"plech",lab:l.type,t:`plech ${l.type||""} ${l.l}×${l.w} pri [${Math.round(l.at[0])}, ${Math.round(l.at[1])}]: na dreve len ${Math.round(c/f*100)} %`})}),i.forEach((l,h)=>{let u=1/0;i.forEach((d,c)=>{h===c||d.z1<l.z0-1||d.z0>l.z1+1||(u=Math.min(u,A_(l.H,d.H)))}),i.length>1&&u>2&&e.push({k:"volny",lab:l.m.label,t:`${l.m.label}: nedotýka sa žiadneho prútu (medzera ${Math.round(u)} mm)`})}),i.forEach((l,h)=>i.forEach((u,d)=>{if(d<=h||u.z1<l.z0+2||u.z0>l.z1-2)return;const c=C_(l.H,u.H);c>400&&e.push({k:"prekryv",lab:l.m.label+"/"+u.m.label,t:`${l.m.label} a ${u.m.label} sa prekrývajú (${Math.round(c/100)} cm²)`})})),e}function Pd(n){const t=new Set,e={};return n.sol.forEach(i=>{const s=i.variant||i.tm;if(t.has(s))return;t.add(s);const r=P_(i,n.byMark[i.tm]);r.length&&(e[i.tm]=e[i.tm]||[]).push(...r.map(a=>({...a,v:s})))}),e}const R_={plech:"Plech mimo dreva",volny:"Prút bez dotyku",prekryv:"Prekrytie prútov",mimo:"Príložka / mimo roviny"},qt=(n,t)=>{const e=new RegExp("\\b"+t+'="([^"]*)"').exec(n);return e?e[1]:null},wo=n=>(n||"").trim().split(/\s+/).filter(Boolean).map(t=>t.split(",").map(e=>+e*1e3)),k_={TopChord:"Horný pás",BottomChord:"Dolný pás",Vertical:"Zvislica",Web:"Diagonála"};function L_(n){const t=String(n).replace(/^﻿/,"");if(!/<Mxf\b/.test(t))throw new Error("Súbor nie je MXF z Pamiru.");const e={};for(const u of t.matchAll(/<TimberSection ([^>]*)>/g))e[qt(u[1],"id")]={h:+qt(u[1],"height")*1e3,t:+qt(u[1],"thickness")*1e3,grade:qt(u[1],"grade")||""};const i={};for(const u of t.matchAll(/<PlateType ([^>]*)\/?>/g))i[qt(u[1],"id")]={gauge:qt(u[1],"gauge")||"",name:qt(u[1],"name")||"",l:+qt(u[1],"length")*1e3,w:+qt(u[1],"width")*1e3};const s={},r={};for(const u of t.matchAll(/<Frame ([^>]*)>([\s\S]*?)<\/Frame>/g)){const d=u[1],c=u[2],f=qt(d,"name"),g=[];for(const E of c.matchAll(/<WoodMember ([^>]*)>([\s\S]*?)<\/WoodMember>/g)){const y=E[1],M=/<FrontFace>\s*<Face ([^>]*)\/>/.exec(E[2]),P=/<BackFace>\s*<Face ([^>]*)\/>/.exec(E[2]);if(!M)continue;const S=e[qt(y,"timberID")]||{h:0,t:+qt(y,"overallThickness")*1e3},k=qt(y,"orientation")==="flatwise",T=wo(qt(M[1],"polygon")),x=+qt(M[1],"z")*1e3,_=P?wo(qt(P[1],"polygon")):null,A=P?+qt(P[1],"z")*1e3:x+(k?S.h:S.t)*(+qt(y,"ply")||1),C=[...E[2].matchAll(/<Bevel ([^>]*)\/>/g)].flatMap(w=>["upperPoint","lowerPoint"].map(L=>qt(w[1],L)).filter(Boolean).map(L=>{const R=L.split(",").map(Number);return[R[0]*1e3,R[1]*1e3,x+R[2]*1e3]}));g.push({name:qt(y,"name"),type:qt(y,"type"),X:C,kind:/^K\d/.test(qt(y,"name")||"")?"Klin":k_[qt(y,"type")]||qt(y,"type"),flat:k,F:T,B:_,z0:x,z1:A,b:Math.round(Math.min(S.t,S.h)),h:Math.round(Math.max(S.t,S.h)),grade:S.grade,ply:+qt(y,"ply")||1})}const v=[...c.matchAll(/<Plate plateTypeID="([^"]*)" polygon="([^"]*)"[\s\S]*?<\/Plate>/g)].map(E=>({pt:i[E[1]]||{name:E[1]},P:wo(E[2])})),m={id:qt(d,"id"),name:f,family:qt(d,"family")||"",type:qt(d,"type")||"",ply:+qt(d,"ply")||1,qty:+qt(d,"quantity")||0,members:g,plates:v},p=/<Information ([^>]*)\/>/.exec(c);p&&(m.span=+qt(p[1],"indicativeSpan")*1e3,m.pitch=+qt(p[1],"indicativePitch"),m.height=+qt(p[1],"indicativeHeight")*1e3,m.weight=+qt(p[1],"indicativeWeight")),s[f]=m,r[m.id]=m}const a=u=>u.split(",").map(d=>+d*1e3),o=[...t.matchAll(/<BuildingFrame frameID="([^"]*)">\s*<Position origin="([^"]*)" xAxis="([^"]*)" yAxis="([^"]*)" zAxis="([^"]*)"/g)].map(u=>{const[d,c,f,g]=[u[2],u[3],u[4],u[5]].map(a),v=m=>m.map((p,E)=>(p-d[E])/1e3);return{name:(r[u[1]]||{}).name,o:d,ex:v(c),ey:v(f),ez:v(g)}}),l=(/<Building job="([^"]*)"/.exec(t)||[])[1]||"",h=qt(t.slice(0,600),"originator")||"";return{job:l,ver:h,frames:s,inst:o,timber:e,plateTypes:i}}const Dl=(n,t,e)=>[0,1,2].map(i=>n.o[i]+t[0]*n.ex[i]+t[1]*n.ey[i]+e*n.ez[i]),As=n=>n.F.map(t=>[t[0],t[1],n.z0]).concat((n.B||n.F).map(t=>[t[0],t[1],n.z1]),n.X||[]),tr=n=>+String(n).replace(/\s/g,"").replace(",","."),D_={"HORNÍ PÁS":"Horný pás","DOLNÍ PÁS":"Dolný pás",DIAGONÁLA:"Diagonála",VERTIKÁLA:"Zvislica","KONCOVÁ VERTIKÁLA":"Koncová zvislica",KLÍN:"Klin",PŘÍLOŽKA:"Príložka",NADSTAVEC:"Nadstavec",VZPĚRA:"Vzpera",VÝMĚNA:"Výmena"},fr=n=>String(n||"").replace(/^\d+x/i,"").replace(/\.\d+[a-z]?$/i,""),Kh=n=>{const t=String(n||"").toUpperCase().replace(/\s+/g," ").trim();return D_[t]||(t?t.charAt(0)+t.slice(1).toLowerCase():"")},U_=n=>n.filter(t=>t.str&&t.str.trim()).map(t=>({x:t.transform[4],y:t.transform[5],w:t.width||0,h:Math.abs(t.transform[3])||6,s:t.str.trim()}));function Rd(n){let t="";return n.forEach((e,i)=>{if(i){const s=n[i-1],r=e.x-(s.x+s.w);t+=r>.18*Math.min(s.h,e.h)||!s.w?" ":""}t+=e.s}),t}function To(n,t=2.5){const e=n.slice().sort((s,r)=>r.y-s.y||s.x-r.x),i=[];return e.forEach(s=>{const r=i.find(a=>Math.abs(a.y-s.y)<=t);r?r.items.push(s):i.push({y:s.y,items:[s]})}),i.forEach(s=>{s.items.sort((r,a)=>r.x-a.x),s.x0=s.items[0].x,s.t=Rd(s.items)}),i.sort((s,r)=>r.y-s.y)}const Zh=(n,t,e,i,s)=>Rd(n.filter(r=>r.x>=t&&r.x<=e&&r.y>=i&&r.y<=s).sort((r,a)=>r.x-a.x));function N_(n){const t={},e=s=>(s=fr(s),t[s]=t[s]||{mark:s,count:null,timber:[],plates:[],cut:[],pages:[],variants:[]});let i="";return n.forEach(({words:s,w:r},a)=>{const o=To(s),l=o.map(d=>d.t).join(`
`);if(!i){const d=/Zakázka č\.:\s*(\S+)/.exec(l);d&&(i=d[1])}const h=/Výkaz materiálu:\s*(\S+)/.exec(l);if(h){const d=e(h[1]);d.pages.push(a+1);let c="",f="";o.forEach(g=>{const v=g.t;if(/^Řezivo$/.test(v)){c="r";return}if(/^Sklad spojovacích prostředků/.test(v)){c="p";return}if(/^(Souhrn|Sumář)/.test(v)){c="";return}if(c==="r"){const m=/^(\d+)\s*x\s*(\d+)\s+(\S+)\s+(\d+)\s+(\d+)/.exec(v);m?d.timber.push({kind:f,b:+m[1],h:+m[2],grade:m[3],len:+m[4],qty:+m[5]}):!/\d/.test(v)&&!/Rozměr|Čistá|Množství|Pozn/.test(v)&&(f=Kh(v))}if(c==="p"){const m=/^(\S+)\s+(\d+)\s+(\d+)\s+(\d+)\s*x\s*(\d+)/.exec(v);m&&!/^Typ/.test(v)&&d.plates.push({gauge:m[1],qty:+m[2],name:m[3],w:+m[4],l:+m[5]})}});return}if(/POŘEZOVÉ SCHÉMA/.test(l)){const d=To(s.filter(y=>y.h>10&&y.y<40)).flatMap(y=>y.t.split(/\s+/).map(M=>({s:M}))),c=d.find(y=>/^(\d+x)?[A-Z]{1,3}\d+[A-Z]?(\.\d+[a-z]?)?$/.test(y.s)),f=o.find(y=>y.y>780&&/^[A-Z]{1,3}\d/.test(y.t)),g=c?c.s:f?f.items[0].s:"?",v=e(g);v.pages.push(a+1);const m=To(s.filter(y=>y.x<r*.25)),p=/^([A-ZÁČĎÉĚÍŇÓŘŠŤÚŮÝŽ][A-ZÁČĎÉĚÍŇÓŘŠŤÚŮÝŽ ]+?)\s*-\s*(\S+)$/,E=m.filter(y=>p.test(y.t)&&!/STRANA|ZAKÁZKY|SCHÉMA/.test(y.t));E.forEach((y,M)=>{const P=p.exec(y.t),S=/\/$/.test(P[2]),k=M+1<E.length?E[M+1].y:60,T=H=>H.y<=y.y+.5&&H.y>k+.5,x=H=>s.find($=>T($)&&H.test($.s)&&$.x<r*.3),_=(H,$)=>{const W=x(H);if(!W)return null;const Z=Zh(s,W.x+20,r*.56,W.y-4,W.y+4);return $.exec(Z)||null},A=_(/^Rozměr/,/(\d+)\s*x\s*(\d+)\s*mm\s*(\S+)/),C=_(/^Celková/,/(\d+)\s*mm/),w=_(/^Středová/,/(\d+)\s*mm/),L=_(/^Ks$/,/na vrstvu:\s*(\d+)/),R=_(/^Ks$/,/celkem:\s*(\d+)/),b=s.filter(H=>T(H)&&H.s==="Ks"&&H.x<r*.3).map(H=>Zh(s,H.x-1,r*.56,H.y-4,H.y+4)),O=s.filter(H=>H.y<=y.y+4&&H.y>k+.5&&H.x>r*.55&&/^\d+(,\d+)?°$/.test(H.s)).map(H=>tr(H.s.replace("°",""))),U=m.filter(H=>H.y<y.y-2&&H.y>k&&/^(\d+ ks )?\S+ [0-9s]+-[0-9s]+$/.test(H.t)).map(H=>H.t);v.cut.push({kind:Kh(P[1]),label:P[2].replace(/\/$/,""),mir:S,b:A?+A[1]:null,h:A?+A[2]:null,grade:A?A[3]:"",len:C?+C[1]:null,lenC:w?+w[1]:null,perLayer:+((b.map(H=>/na vrstvu:\s*(\d+)/.exec(H)).find(Boolean)||[])[1]||NaN)||(L?+L[1]:null),total:+((b.map(H=>/celkem:\s*(\d+)/.exec(H)).find(Boolean)||[])[1]||NaN)||(R?+R[1]:null),ang:O,nodes:U})});return}const u=o.find(d=>/^(\S+)\s*-\s*(\d+)\s*ks(?![a-zá-ž])/.test(d.t));if(u){const d=/^(\S+)\s*-\s*(\d+)\s*ks(?![a-zá-ž])/.exec(u.t),c=e(d[1]);c.variants.includes(d[1])||(c.variants.push(d[1]),c.count=(c.count||0)+ +d[2]),c.pages.push(a+1),c.drawPage=a+1;const f=/1:(\d+)/.exec(l);f&&(c.scale=+f[1]);const g=/Hmotnost:\s*([\d,]+)\s*kg/.exec(l);g&&(c.mass=tr(g[1]))}}),{job:i,trusses:t}}function O_(n){const t={};return n.forEach(({words:e})=>{e.forEach(i=>{const s=/^Vazník:\s*(\S+)$/.exec(i.s);if(!s)return;const r=e.filter(v=>v.x>=i.x-5&&v.x<i.x+260&&v.y<=i.y+1&&v.y>i.y-56).map(v=>v.s).join(" | "),a=v=>{const m=v.exec(r);return m?m[1]:null},o=fr(s[1]),l=t[o],h=t[o]={mark:o},u=a(/Počet vaz\.:\s*(\d+)/),d=a(/Rozpětí:\s*([\d,]+)\s*m/),c=a(/Výška:\s*([\d,]+)\s*m/),f=a(/Sklon:\s*([\d.,]+)/),g=a(/Vrstev:\s*(\d+)/);u&&(h.count=+u+(l&&l.count&&l.v!==s[1]?l.count:0)),h.v=s[1],d&&(h.span=tr(d)),c&&(h.height=tr(c)),f&&(h.pitch=tr(f)),g&&(h.ply=+g)})}),t}async function qh(n,t){const e=await n.getDocument({data:new Uint8Array(t),verbosity:0,isEvalSupported:!1}).promise,i=[];for(let s=1;s<=e.numPages;s++){const r=await e.getPage(s),a=r.getViewport({scale:1}),o=await r.getTextContent();i.push({w:a.width,h:a.height,words:U_(o.items)}),r.cleanup()}try{await e.destroy()}catch{}return i}const Jh=(n,t)=>[n[0]-t[0],n[1]-t[1],n[2]-t[2]],kd=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],Ul=(n,t)=>n[0]*t[0]+n[1]*t[1]+n[2]*t[2];function F_(n){const t=[],e=n.length;for(let i=0;i<e;i++)for(let s=i+1;s<e;s++)for(let r=s+1;r<e;r++){let a=kd(Jh(n[s],n[i]),Jh(n[r],n[i]));const o=Math.hypot(...a);if(o<1e-6)continue;a=a.map(d=>d/o);let l=Ul(a,n[i]),h=0,u=0;for(const d of n){const c=Ul(a,d)-l;if(c>.05?h++:c<-.05&&u++,h&&u)break}h&&u||(h&&(a=a.map(d=>-d),l=-l),t.some(d=>Math.abs(d[0]-a[0])<1e-4&&Math.abs(d[1]-a[1])<1e-4&&Math.abs(d[2]-a[2])<1e-4&&Math.abs(d[3]-l)<.05)||t.push([a[0],a[1],a[2],l]))}return t}function z_(n){let t=null;n.forEach((h,u)=>{const d=n[(u+1)%n.length],c=Math.hypot(d[0]-h[0],d[1]-h[1]);(!t||c>t.l)&&(t={l:c,d:[(d[0]-h[0])/(c||1),(d[1]-h[1])/(c||1)]})});const e=t.d,i=[-e[1],e[0]],s=n.map(h=>h[0]*e[0]+h[1]*e[1]),r=n.map(h=>h[0]*i[0]+h[1]*i[1]),a=Math.min(...s),o=Math.max(...s),l=(Math.min(...r)+Math.max(...r))/2;return[e[0]*a+i[0]*l,e[1]*a+i[1]*l,e[0]*o+i[0]*l,e[1]*o+i[1]*l]}function I_(n){const t=n.P;if(!t||t.length<3)return null;const e=[t.reduce((h,u)=>h+u[0],0)/t.length,t.reduce((h,u)=>h+u[1],0)/t.length];let i=null;t.forEach((h,u)=>{const d=t[(u+1)%t.length],c=Math.hypot(d[0]-h[0],d[1]-h[1]);(!i||c>i.l)&&(i={l:c,a:Math.atan2(d[1]-h[1],d[0]-h[0])})});const s=[Math.cos(i.a),Math.sin(i.a)],r=[-s[1],s[0]],a=t.map(h=>(h[0]-e[0])*s[0]+(h[1]-e[1])*s[1]),o=t.map(h=>(h[0]-e[0])*r[0]+(h[1]-e[1])*r[1]),l=n.pt||{};return{type:l.name||"",gauge:l.gauge||"",l:Math.round(Math.max(...a)-Math.min(...a)),w:Math.round(Math.max(...o)-Math.min(...o)),at:e,a:(i.a*180/Math.PI%180+180)%180}}function B_(n,t,e={}){const i=Math.min(...n.inst.flatMap(d=>(n.frames[d.name]||{members:[]}).members.flatMap(c=>As(c).map(f=>Dl(d,f,f[2])[2])))),s=Math.min(...t.flatMap(d=>d.members.flatMap(c=>c.V.map(f=>Qh(d,f)[2])))),r=isFinite(i)&&isFinite(s)?i-s:0,a={},o=[];n.inst.forEach((d,c)=>{const f=n.frames[d.name];if(!f||!f.members.length)return;const g=fr(d.name),v=f.members.flatMap(w=>[w.z0,w.z1]),m=Math.min(...v),p=Math.max(...v),E=(m+p)/2,y=(p-m)/2,M=kd(d.ex,d.ey),P=Ul(M,d.ez)<0?-1:1,S=d.ez.map(w=>w*P),k=f.name+"|"+P;let T=a[k];T||(T=a[k]=f.members.flatMap(w=>{const L=Math.max(1,w.ply||1),R=(w.z1-w.z0)/L;return Array.from({length:L},(b,O)=>{const U=w.z0+O*R,H=U+R,W=As(w).map(it=>[it[0],it[1],L>1?Math.min(H,Math.max(U,it[2]===w.z0?U:it[2]===w.z1?H:it[2])):it[2]]).map(it=>[it[0],it[1],P*(it[2]-E)]),Z=or(F_(W));return{label:String(w.name||"").replace(/\/$/,""),mir:/\/$/.test(w.name||""),kind:w.kind,ply:O,V:Z.V.length>=4?Z.V:W,F:Z.F,convex:!0,poly:w.F,axis:z_(w.F),mxq:{b:w.b,h:w.h,flat:w.flat,grade:w.grade,name:w.name,ply:w.ply||1}}})}));const x=[d.o[0]+d.ez[0]*E,d.o[1]+d.ez[1]*E,d.o[2]+d.ez[2]*E-r],_=Math.hypot(d.ex[0],d.ex[1]),A=Math.hypot(d.ez[0],d.ez[1]),C={k:o.length,tm:g,mx:{o:x,ex:d.ex,ey:d.ey,ez:S},P0:[x[0],x[1]],z:x[2],u:_>1e-6?[d.ex[0]/_,d.ex[1]/_]:[1,0],n:A>1e-6?[S[0]/A,S[1]/A]:[0,1],c:_,s:d.ex[2],w2:y,ply:f.ply||1,members:T,plates:H_(f,e[g]),variant:d.name,pl:V_(f,E,P)};Math.abs(S[2])>.5&&(C.lie={X:d.ex,Y:d.ey,N:S}),o.push(C)});const l=d=>{let c=1/0,f=0,g=0,v=0;return d.members.forEach(m=>m.V.forEach(p=>{const E=Qh(d,p);E[2]<c&&(c=E[2]),f+=E[0],g+=E[1],v++})),{z:c,x:f/(v||1),y:g/(v||1)}},h=t.map(d=>({tm:d.tm,...l(d)})),u=[];if(o.forEach(d=>{const c=l(d);let f=null;h.forEach(g=>{if(g.tm!==d.tm)return;const v=Math.hypot(g.x-c.x,g.y-c.y);(!f||v<f.d)&&(f={d:v,b:g})}),f&&f.d<1500&&u.push(f.b.z-c.z)}),u.length){u.sort((c,f)=>c-f);const d=u[u.length>>1];Math.abs(d)>.5&&o.forEach(c=>{c.mx.o[2]+=d,c.z=c.mx.o[2]})}return{sol:o,dz:r}}function V_(n,t,e){const i={};n.members.forEach(a=>{const o=Math.round(a.z0*10)/10+"|"+Math.round(a.z1*10)/10;i[o]=(i[o]||0)+1});const[s,r]=Object.keys(i).sort((a,o)=>i[o]-i[a])[0].split("|").map(Number);return{c:e*((s+r)/2-t),h:Math.abs(r-s)/2}}function Qh(n,t){if(n.mx){const{o:r,ex:a,ey:o,ez:l}=n.mx;return[0,1,2].map(h=>r[h]+t[0]*a[h]+t[1]*o[h]+t[2]*l[h])}if(n.lie){const{X:r,Y:a,N:o}=n.lie,l=t[2]-n.w2;return[0,1,2].map(h=>(h<2?n.P0[h]:n.z)+t[0]*r[h]+t[1]*a[h]+l*o[h])}const e=n.c??1,i=n.s||0,s=t[0]*e-t[1]*i;return[n.P0[0]+s*n.u[0]+t[2]*n.n[0],n.P0[1]+s*n.u[1]+t[2]*n.n[1],(n.z||0)+t[0]*i+t[1]*e]}const tu=new WeakMap;function H_(n,t){let e=tu.get(n);if(e)return e;const i=t&&t.plates||[];return e=n.plates.map(s=>{const r=I_(s);if(!r)return null;const a=s.pt||{};a.w&&a.l&&(r.w=Math.round(Math.min(a.w,a.l)),r.l=Math.round(Math.max(a.w,a.l)));const o=i.find(l=>l.gauge===r.gauge&&Math.abs(Math.min(l.w,l.l)-r.w)<3&&Math.abs(Math.max(l.w,l.l)-r.l)<3);return o&&(r.type=o.type),r}).filter(Boolean),tu.set(n,e),e}const eu=["Horný pás","Dolný pás","Diagonála","Zvislica","Nadstavec","Príložka","Klin"],Pn=n=>/pás/i.test(n.kind||""),ce=(n,t)=>[n[0]-t[0],n[1]-t[1]],xe=(n,t)=>[n[0]+t[0],n[1]+t[1]],Jt=(n,t)=>[n[0]*t,n[1]*t],Oe=(n,t)=>n[0]*t[0]+n[1]*t[1],Xe=n=>Math.hypot(n[0],n[1]),pi=n=>{const t=Xe(n)||1;return[n[0]/t,n[1]/t]},Fi=n=>[-n[1],n[0]],lr=(n,t)=>n[0]*t[1]-n[1]*t[0];function oc(n,t,e,i){const s=lr(t,i);if(Math.abs(s)<1e-9)return null;const r=lr(ce(e,n),i)/s;return xe(n,Jt(t,r))}function Hi(n,t,e){const i=ce(e,t),s=Oe(i,i)||1,r=Math.max(0,Math.min(1,Oe(ce(n,t),i)/s));return{d:Xe(ce(n,xe(t,Jt(i,r)))),t:r}}function nu(n,t,e){const i=[];for(let s=0;s<n.length;s++){const r=n[s],a=n[(s+1)%n.length],o=Oe(t,r)-e,l=Oe(t,a)-e;if(o<=1e-9&&i.push(r),o<-1e-9&&l>1e-9||o>1e-9&&l<-1e-9){const h=o/(o-l);i.push([r[0]+(a[0]-r[0])*h,r[1]+(a[1]-r[1])*h])}}return i}const Ld=n=>n.reduce((t,e,i)=>t+lr(e,n[(i+1)%n.length]),0)/2;function Nl(n,t){if(n.poly&&!n.dirty)return n.poly;const e=pi(ce(n.B,n.A)),i=Fi(e),s=(n.h||100)/2,r=Xe(ce(n.B,n.A))+2e4;let a=[xe(xe(n.A,Jt(e,-r)),Jt(i,-s)),xe(xe(n.B,Jt(e,r)),Jt(i,-s)),xe(xe(n.B,Jt(e,r)),Jt(i,s)),xe(xe(n.A,Jt(e,-r)),Jt(i,s))];return[0,1].forEach(o=>{const l=o?n.B:n.A,h=o?e:Jt(e,-1),u=(o?n.eb:n.ea)||0,d=(o?n.cb:n.ca)||"auto",c=xe(l,Jt(h,u)),f=(p,E)=>{a=nu(a,p,Oe(p,E))},g=()=>{d==="zvis"&&Math.abs(h[0])>.05?f([Math.sign(h[0]),0],c):d==="vod"&&Math.abs(h[1])>.05?f([0,Math.sign(h[1])],c):f(h,c)};if(d!=="auto")return g();const v=ce(l,Jt(h,60)),m=[];if(t.forEach(p=>{if(p===n)return;const E=pi(ce(p.B,p.A));if(Math.abs(lr(E,e))<.02||Hi(l,p.A,p.B).d>(p.h||100)/2+3)return;const M=Math.min(Xe(ce(l,p.A)),Xe(ce(l,p.B)))<Math.max(p.h||100,n.h||100)*.75,P=Xe(ce(l,p.A))<Xe(ce(l,p.B))?0:1,S=oc(l,e,p.A,E)||l;if(Pn(n)===Pn(p)&&M){const A=Jt(h,-1),C=P?Jt(E,-1):E,w=xe(A,C);if(Xe(w)<1e-6){m.push([h,Oe(h,S)]);return}const L=pi(w),R=Fi(L),b=Oe(R,A)>0?Jt(R,-1):R;m.push([b,Oe(b,S),!0]);return}if(!Pn(p)&&Pn(n))return;const k=Fi(E),T=Oe(ce(v,p.A),k)>=0?1:-1,x=Jt(k,-T),_=xe(p.A,Jt(k,T*(p.h||100)/2));m.push([x,Oe(x,_)])}),!m.length)return g();m.forEach(([p,E])=>{a=nu(a,p,E+(u?Oe(p,Jt(h,u)):0))})}),a.length<3||Math.abs(Ld(a))<1?[n.A,n.B,xe(n.B,Jt(i,1)),xe(n.A,Jt(i,1))]:a.map(o=>[Math.round(o[0]*10)/10,Math.round(o[1]*10)/10])}const Dd=n=>n.members.map(t=>Nl(t,n.members));function Gn(n){const t=[];return n.members.forEach(e=>[0,1].forEach(i=>{const s=i?e.B:e.A;let r=t.find(a=>Xe(ce(a.p,s))<3);r||(r={p:s.slice(),refs:[]},t.push(r)),r.refs.push([e,i])})),t.forEach(e=>{e.on=null,n.members.forEach(i=>{if(e.refs.some(r=>r[0]===i))return;const s=Hi(e.p,i.A,i.B);s.d<2&&s.t>.001&&s.t<.999&&(e.on=i)})}),t}function Ao(n,t,e){let i=e;if(t.on){const a=t.on.A,o=pi(ce(t.on.B,a));i=xe(a,Jt(o,Oe(ce(e,a),o)))}const s=Gn(n),r=s.filter(a=>a!==t&&a.on&&t.refs.some(o=>o[0]===a.on)).map(a=>{const o=a.on,l=Hi(a.p,o.A,o.B).t;return{q:a,m:o,t:l}});t.refs.forEach(([a,o])=>{o?a.B=i.slice():a.A=i.slice(),a.dirty=!0}),r.forEach(({q:a,m:o,t:l})=>{const h=xe(o.A,Jt(ce(o.B,o.A),l));a.refs.forEach(([u,d])=>{d?u.B=h.slice():u.A=h.slice(),u.dirty=!0})}),t.p=i.slice(),hs(n,[...new Set(t.refs.map(a=>a[0]).concat(r.flatMap(a=>a.q.refs.map(o=>o[0]))))])}function hs(n,t){t.forEach(e=>{e.dirty=!0}),n.members.forEach(e=>{e.dirty||[e.A,e.B].forEach(i=>{t.some(s=>s!==e&&!(Pn(e)&&!Pn(s))&&Hi(i,s.A,s.B).d<=(s.h||100)/2+5)&&(e.dirty=!0)})})}function $_(n){const e=n.mem.filter(s=>!s.ply&&!s.flat&&s.m&&(s.m.poly||s.dim)).map((s,r)=>{const a=s.m.poly||s.dim.out,o=s.dim.d,l=Fi(o),h=a.map(v=>Oe(v,o)),u=a.map(v=>Oe(v,l)),d=(Math.min(...u)+Math.max(...u))/2,c=Math.round(Math.max(...u)-Math.min(...u)),f=xe(Jt(o,Math.min(...h)),Jt(l,d)),g=xe(Jt(o,Math.max(...h)),Jt(l,d));return{id:"m"+r,label:s.label,kind:s.kind||(/^O/.test(s.label)?"Horný pás":/^U/.test(s.label)?"Dolný pás":"Diagonála"),A:f,B:g,h:s.h||c,b:s.b||45,ca:"auto",cb:"auto",ea:0,eb:0,poly:a.map(v=>v.slice())}});e.forEach(s=>{const r=pi(ce(s.B,s.A));[0,1].forEach(a=>{const o=a?s.B:s.A;let l=null;e.forEach(h=>{if(h===s)return;const u=pi(ce(h.B,h.A));if(Math.abs(lr(u,r))<.05)return;const d=Hi(o,h.A,h.B);if(d.d>h.h/2+s.h*.6+15)return;const c=oc(s.A,r,h.A,u);!c||Xe(ce(c,o))>h.h+s.h||(!l||d.d<l.sd)&&(l={I:c,sd:d.d})}),l&&(a?s.B=l.I:s.A=l.I)})});const i=e.flatMap(s=>[s.A,s.B]);return i.forEach(s=>{const r=i.find(a=>a!==s&&Xe(ce(a,s))<12&&a.__c);r?(s[0]=r[0],s[1]=r[1]):s.__c=1}),e.forEach(s=>{s.A=[Math.round(s.A[0]*10)/10,Math.round(s.A[1]*10)/10],s.B=[Math.round(s.B[0]*10)/10,Math.round(s.B[1]*10)/10]}),{mark:n.mark,w:Math.max(...e.map(s=>s.b),45),members:e,plates:(n.plates||[]).map(s=>({...s,at:s.at.slice()})),src:n.fromMx?"mxf":"pmr"}}const G_=[["W","Sedlový – W (Fink)"],["M","Sedlový – M"],["P","Pultový"],["R","Rovnobežný (plochý)"]];function W_(n){const t=n.L,e=(n.ang||0)*Math.PI/180,i=n.hc||145,s=n.hw||95,r=n.b||45,a=n.pl||0,o=n.pr||0,l=i/2,h=[];let u=0;const d=(f,g,v,m,p,E={})=>(h.push(Object.assign({id:"m"+u++,label:f,kind:g,A:v,B:m,h:p,b:r,ca:"auto",cb:"auto",ea:0,eb:0},E)),h[h.length-1]);if(n.t==="W"||n.t==="M"){const f=t/2*Math.tan(e),g=[t/2,l+f],v=m=>[m,l+(m<=t/2?m:t-m)*Math.tan(e)];if(d("O1","Horný pás",[-a,l-a*Math.tan(e)],g,i,{ca:a>0?"zvis":"auto"}),d("O2","Horný pás",g,[t+o,l-o*Math.tan(e)],i,{cb:o>0?"zvis":"auto"}),d("U1","Dolný pás",[0,l],[t,l],i),n.t==="W"){const m=[t/3,l],p=[2*t/3,l];d("1","Diagonála",m,v(t/4),s),d("2","Diagonála",m,g,s),d("3","Diagonála",p,g,s),d("4","Diagonála",p,v(3*t/4),s)}else{const m=[t/4,t/2,3*t/4].map(p=>[p,l]);d("1","Diagonála",m[0],v(t/6*1.5),s),d("2","Diagonála",m[0],v(t/3),s),d("3","Zvislica",m[1],g,s),d("4","Diagonála",m[2],v(2*t/3),s),d("5","Diagonála",m[2],v(t-t/6*1.5),s)}}else if(n.t==="P"){const f=Math.max(n.h0||300,i*2),g=l+f-i,v=p=>[p,g+p*Math.tan(e)],m=Math.max(2,n.n||Math.round(t/1500));d("O1","Horný pás",[-a,g-a*Math.tan(e)],v(t+o),i,{ca:a>0?"zvis":"auto",cb:o>0?"zvis":"auto"}),d("U1","Dolný pás",[0,l],[t,l],i),d("Z1","Zvislica",[0,l],v(0),s),d("Z2","Zvislica",[t,l],v(t),s);for(let p=1;p<m;p++){const E=t*p/m;d(String(2*p-1),"Diagonála",[t*(p-1)/m,l],v(E),s),d(String(2*p),"Zvislica",[E,l],v(E),s)}d(String(2*m-1),"Diagonála",[t*(m-1)/m,l],v(t),s)}else{const f=Math.max(n.H||600,i*2),g=l+f-i,v=Math.max(2,n.n||Math.round(t/1200));d("O1","Horný pás",[-a,g],[t+o,g],i),d("U1","Dolný pás",[0,l],[t,l],i),d("Z0","Zvislica",[0,l],[0,g],s),d("Zn","Zvislica",[t,l],[t,g],s);for(let m=0;m<v;m++){const p=t*m/v,E=t*(m+1)/v,y=m<v/2;d(String(m+1),"Diagonála",y?[p,g]:[p,l],y?[E,l]:[E,g],s),m>0&&d("Z"+m,"Zvislica",[p,l],[p,g],s)}}h.forEach(f=>{f.dirty=!0});const c={mark:n.mark||"N1",w:r,members:h,plates:[],src:"new"};return c.plates=Ol(c),c}function Ol(n){const t=Dd(n),e=[];return Gn(n).forEach(i=>{const s=new Set(i.refs.map(E=>E[0]));if(i.on&&s.add(i.on),s.size<2)return;const r=[...s].find(Pn)||[...s][0],a=pi(ce(r.B,r.A)),o=Fi(a),l=150,h=[];if(n.members.forEach((E,y)=>{if(!s.has(E))return;t[y].forEach(S=>{Xe(ce(S,i.p))<l&&h.push(S)});const M=pi(ce(E.B,E.A));[E.A,E.B].forEach(S=>{if(Xe(ce(S,i.p))<3){const k=Xe(ce(E.A,i.p))<3?M:Jt(M,-1);h.push(xe(xe(i.p,Jt(k,l*.8)),Jt(Fi(k),(E.h||95)/2)),xe(xe(i.p,Jt(k,l*.8)),Jt(Fi(k),-(E.h||95)/2)))}})}),!h.length)return;const u=h.map(E=>Oe(ce(E,i.p),a)),d=h.map(E=>Oe(ce(E,i.p),o)),c=E=>Math.max(100,Math.ceil(E/25)*25),f=c(Math.max(...u)-Math.min(...u)),g=c(Math.max(...d)-Math.min(...d)),v=(Math.max(...u)+Math.min(...u))/2,m=(Math.max(...d)+Math.min(...d))/2,p=xe(xe(i.p,Jt(a,v)),Jt(o,m));e.push({type:`${Math.round(g/10)}${Math.round(f/10)}`,gauge:"GNA20",w:g,l:f,at:p,a:(Math.atan2(a[1],a[0])*180/Math.PI%180+180)%180,auto:!0})}),e}function xa(n){const t=Dd(n);return n.members.map((e,i)=>{let s=t[i];Ld(s)<0&&(s=s.slice().reverse());const r=(e.b||n.w||45)/2,a=[[0,0,1,r],[0,0,-1,r]];s.forEach((l,h)=>{const u=s[(h+1)%s.length],d=ce(u,l),c=Xe(d);if(c<.01)return;const f=[d[1]/c,-d[0]/c];a.push([f[0],f[1],0,Oe(f,l)])});const o=or(a);return{label:e.label,kind:e.kind,ply:0,V:o.V,F:o.F,convex:!0,poly:s,axis:[e.A[0],e.A[1],e.B[0],e.B[1]],ed:!!e.dirty||!e.poly,mxq:{b:e.b||n.w||45,h:e.h,flat:!1,grade:"",name:e.label,ply:1}}})}function X_(n){return{mark:n.mark,w:n.w,src:n.src,place:n.place,members:n.members.map(t=>{const e={id:t.id,label:t.label,kind:t.kind,A:t.A,B:t.B,h:t.h,b:t.b,ca:t.ca,cb:t.cb,ea:t.ea||0,eb:t.eb||0};return t.poly&&!t.dirty&&(e.poly=t.poly),e}),plates:n.plates.map(t=>({type:t.type,gauge:t.gauge,w:t.w,l:t.l,at:t.at,a:t.a,auto:t.auto||void 0}))}}const j_=n=>JSON.parse(JSON.stringify(n)),ya=n=>Math.round(n*10)/10;function Y_(n,t){const e=n.map((o,l)=>{const h=n[(l+1)%n.length],u=Math.hypot(h[0]-o[0],h[1]-o[1]);return{l:u,d:u?[(h[0]-o[0])/u,(h[1]-o[1])/u]:[1,0]}}).sort((o,l)=>l.l-o.l),i=o=>{const l=n.map(h=>-h[0]*o[1]+h[1]*o[0]);return Math.max(...l)-Math.min(...l)},s=t?e.filter(o=>o.l>=.5*e[0].l&&Math.abs(i(o.d)-t)<1).sort((o,l)=>Math.abs(i(o.d)-t)-Math.abs(i(l.d)-t)||l.l-o.l):[],r=t&&!s.length?e.filter(o=>o.l>5&&Math.abs(i(o.d)-t)<1):[];let a=(s[0]||r[0]||e[0]).d;return(a[0]<-1e-9||Math.abs(a[0])<1e-9&&a[1]<0)&&(a=[-a[0],-a[1]]),a}const iu=n=>{n=n.slice().sort((s,r)=>s[0]-r[0]||s[1]-r[1]);const t=(s,r,a)=>(r[0]-s[0])*(a[1]-s[1])-(r[1]-s[1])*(a[0]-s[0]),e=[],i=[];for(const s of n){for(;e.length>=2&&t(e[e.length-2],e[e.length-1],s)<=1e-9;)e.pop();e.push(s)}for(let s=n.length-1;s>=0;s--){const r=n[s];for(;i.length>=2&&t(i[i.length-2],i[i.length-1],r)<=1e-9;)i.pop();i.push(r)}return e.slice(0,-1).concat(i.slice(0,-1))},su=(n,t)=>{const e=(i,s)=>Math.max(...i.map(r=>Math.min(...s.map(a=>Math.hypot(r[0]-a[0],r[1]-a[1])))));return Math.max(e(n,t),e(t,n))},K_=(n,t)=>{const e=(i,s)=>Math.max(...i.map(r=>Math.min(...s.map(a=>Math.hypot(r[0]-a[0],r[1]-a[1],r[2]-a[2])))));return Math.max(e(n,t),e(t,n))};function Fl(n,t){const e=n.V,i=e.map(y=>[y[0],y[1]]),s=iu(i),r=Y_(s,t),a=[-r[1],r[0]],o=e.map(y=>y[0]*r[0]+y[1]*r[1]),l=e.map(y=>y[0]*a[0]+y[1]*a[1]),h=e.map(y=>y[2]),u=Math.min(...o),d=Math.max(...o),c=(Math.min(...l)+Math.max(...l))/2,f=(Math.min(...h)+Math.max(...h))/2,g=Math.max(...h)-Math.min(...h)>(t||0)+1;let v=-1e9,m=1e9;(n.F||[]).forEach(y=>{const M=Math.hypot(...y.n),P=Math.abs(y.n[2])/(M||1),S=!g&&P>.02&&P<.995,k=Math.hypot(y.n[0],y.n[1])||1,T=S?[y.n[0]/k,y.n[1]/k,0]:y.n,x=S?y.idx.map(L=>e[L]).reduce((L,R)=>R[0]*T[0]+R[1]*T[1]>L[0]*T[0]+L[1]*T[1]?R:L):e[y.idx[0]],_=T[0]*x[0]+T[1]*x[1]+T[2]*x[2],A=T[0]*r[0]+T[1]*r[1],C=T[0]*a[0]*c+T[1]*a[1]*c+T[2]*f;if(Math.abs(A)<1e-12)return;const w=(_-C)/A;A>0?m=Math.min(m,w):v=Math.max(v,w)});const p=[];(n.F||[]).forEach(y=>{const M=Math.hypot(...y.n),P=Math.abs(y.n[2])/(M||1);if(P>.02&&P<.995){const S=y.idx.reduce((k,T)=>k+e[T][0]*r[0]+e[T][1]*r[1],0)/y.idx.length;p.push({ang:ya(Math.asin(P)*180/Math.PI),end:S-u<(d-u)/2?0:1,P:iu(y.idx.map(k=>[e[k][0],e[k][1]]))})}});const E=[];return s.forEach((y,M)=>{const P=s[(M+1)%s.length],S=Math.hypot(P[0]-y[0],P[1]-y[1]);if(S<3)return;const k=Math.abs((P[0]-y[0])*r[0]+(P[1]-y[1])*r[1])/S,T=Math.acos(Math.min(1,k))*180/Math.PI;T>.3&&T<89.7&&E.push({ang:ya(T),end:(y[0]+P[0])/2*r[0]+(y[1]+P[1])/2*r[1]-u<(d-u)/2?0:1})}),{len:d-u,lenC:m>v?m-v:null,d:r,n:a,s0:u,s1:d,out:s,thick:Math.max(...h)-Math.min(...h),bev:p,ang:E}}const ru=new WeakMap;function Z_(n,t){let e=ru.get(t);e||(e=xa(t),ru.set(t,e)),n.members=e.map(i=>{if(!i.ed){const s=n.members.find(r=>r.label===i.label&&!r.ply);if(s)return s}return i}),n.plates=(t.plates||[]).map(i=>({type:i.type,gauge:i.gauge,w:i.w,l:i.l,at:i.at,a:i.a||0})),n.trEd=!0}function q_(n){const t=xa(n),e=t.flatMap(i=>i.poly);return{mark:n.mark,members:t.map(i=>({label:i.label,kind:i.kind,poly:i.poly,c:i.axis,depth:i.mxq.h})),box:[Math.min(...e.map(i=>i[0])),Math.min(...e.map(i=>i[1])),Math.max(...e.map(i=>i[0])),Math.max(...e.map(i=>i[1]))],plates:(n.plates||[]).map(i=>({...i})),isNew:!0}}function J_({pmr:n,mxf:t=null,vyr:e=null,tl:i=null,tr:s=null,trNew:r=null}){const a=x_(n),o=Object.fromEntries(n.frames.map(m=>[m.mark,m])),l={},h={};n.layout.frames.forEach(m=>{h[m.tm]=(h[m.tm]||0)+1});let u=a;if(t&&t.inst&&t.inst.length)try{const m=B_(t,a,o);m.sol.some(p=>o[p.tm])&&(u=m.sol.filter(p=>o[p.tm]))}catch(m){console.warn("MXF",m)}const d=u!==a;if(d){const m=y=>{const M=y.members.flatMap(P=>P.V.map(S=>Qe(y,S)));return[0,1].map(P=>M.reduce((S,k)=>S+k[P],0)/(M.length||1))},p=u.map(y=>({S:y,c:m(y)})),E=[];a.forEach(y=>{const M=m(y);let P=null;p.forEach((S,k)=>{if(S.S.tm!==y.tm)return;const T=Math.hypot(S.c[0]-M[0],S.c[1]-M[1]);(!P||T<P.d)&&(P={d:T,j:k})}),P&&P.d<3e3&&E.push(p.splice(P.j,1)[0].S)}),u=E.concat(p.map(y=>y.S))}const c=(r||[]).filter(m=>m&&m.mark&&m.members&&m.members.length&&!o[m.mark]);c.forEach(m=>{const p=o[m.mark]=q_(m),E=xa(m),y=(m.w||45)/2;(m.place||[]).forEach(M=>{const P=(M.ang||0)*Math.PI/180,S=[Math.cos(P),Math.sin(P)];u.push({tm:m.mark,P0:[M.x,M.y],u:S,n:[S[1],-S[0]],z:M.z||0,c:1,s:0,w2:y,ply:1,members:E,plates:p.plates,trEd:!0,isNew:!0})})}),u.forEach((m,p)=>{m.k=p}),d?u.forEach(m=>{l[m.tm]=(l[m.tm]||0)+1}):Object.assign(l,h),d||c.forEach(m=>{l[m.mark]=(m.place||[]).length}),c.forEach(m=>{l[m.mark]||(l[m.mark]=0)}),s&&u.forEach(m=>{const p=s[m.tm];p&&p.members&&!m.isNew&&Z_(m,p)});const g=n.frames.filter(m=>l[m.mark]).concat(c.map(m=>o[m.mark])).map(m=>{const p=u.find(S=>S.tm===m.mark)||(m.isNew?{tm:m.mark,members:xa((r||[]).find(S=>S.mark===m.mark)),plates:m.plates,isNew:!0,w2:22.5}:null),E=!m.isNew&&e&&e.trusses[m.mark];if(d||p&&p.trEd||m.isNew){const S=t&&p.variant?t.frames[p.variant]:null,k=p.members.map((x,_)=>{const A=x.mxq||{b:x.b||45,h:x.depth||100,flat:!1,grade:"",name:x.label};return{i:_,m:x,ply:x.ply||0,src:x.label,label:x.label,kind:x.kind,b:A.b,h:A.h,dep:A.flat?A.b:A.h,flat:A.flat,grade:A.grade,mxB:!1,mir:x.mir}});k.forEach(x=>{x.dim=Fl(x.m,x.dep),x.ukos=x.flat?x.dim.ang.map(_=>({ang:_.ang,end:_.end,flat:!0})):x.dim.bev,x.rez=x.flat?x.dim.bev.map(_=>({ang:_.ang,end:_.end})):x.dim.ang});const T=p.trEd||m.isNew?(()=>{const x=k.flatMap(_=>_.dim.out||[]);return x.length?[Math.min(...x.map(_=>_[0])),Math.min(...x.map(_=>_[1])),Math.max(...x.map(_=>_[0])),Math.max(...x.map(_=>_[1]))]:m.box})():m.box;return{mark:m.mark,F:m,S:p,MX:S,PV:E,count:l[m.mark],count0:h[m.mark]||0,mem:k,plates:p.plates||[],box:T,edited:!!p.trEd&&!m.isNew,isNew:!!m.isNew,lie:!!p.lie,brace:!!m.brace,span:T[2]-T[0],height:T[3]-T[1],tlc:i&&i[m.mark]?i[m.mark].count:null,fromMx:!!S}}let y=t&&t.frames[m.mark];if(t&&p){const S=Object.values(t.frames).filter(k=>fr(k.name)===m.mark);if(S.length>1||!y&&S.length){let k=null;S.forEach(T=>{const x=T.members.map(A=>As(A).map(C=>[C[0],C[1]]));let _=0;p.members.forEach(A=>{const C=A.V.map(w=>[w[0],w[1]]);_+=Math.min(...x.map(w=>su(C,w)))}),(!k||_<k.t)&&(k={fr:T,t:_})}),y=k.fr}}const M=p?p.members.map((S,k)=>({i:k,m:S,ply:S.ply||0,src:S.label,kind:S.kind})):[];if(y){const S=y.members.map(k=>({q:k,P:As(k).map(T=>[T[0],T[1]])}));M.forEach(k=>{let T=null;if(S.forEach(x=>{const _=su(k.m.V.map(A=>[A[0],A[1]]),x.P);(!T||_<T.h)&&(T={h:_,o:x})}),T&&T.h<30){const x=T.o.q;Object.assign(k,{label:x.name,kind:x.kind,b:x.b,h:x.h,dep:x.flat?x.b:x.h,flat:x.flat,grade:x.grade,mxB:!!x.B,dev2:T.h})}})}if(M.forEach(S=>{if(!S.label){const k=m.members.find(C=>C.label===S.src);S.label=S.src;const T=k?k.depth:0,x=Math.round(T/5)*5,_=Math.abs(T-x)<1?x:T,A=(()=>{const C=S.m.V.map(w=>w[2]);return Math.max(...C)-Math.min(...C)})();S.b=Math.round(Math.min(_,A)),S.h=Math.round(Math.max(_,A)),S.dep=_,S.grade=m.mat||""}}),M.forEach(S=>{S.dim=Fl(S.m,S.dep),S.flat==null&&(S.flat=S.dim.thick>(S.dep||0)+1),S.ukos=S.flat?S.dim.ang.map(k=>({ang:k.ang,end:k.end,flat:!0})):S.dim.bev,S.rez=S.flat?S.dim.bev.map(k=>({ang:k.ang,end:k.end})):S.dim.ang}),!y&&E&&E.cut.length){const S=T=>/Horn/.test(T||"")?"O":/Doln/.test(T||"")?"U":"W",k=E.cut.map(T=>({c:T,n:T.total!=null?T.total/Math.max(1,l[m.mark]):99}));M.filter(T=>!T.ply).sort((T,x)=>x.dim.len-T.dim.len).forEach(T=>{const x=Math.round(T.dim.len),_=T.dim.lenC==null?null:Math.round(T.dim.lenC),A=k.filter(w=>w.n>0&&w.c.len!=null&&Math.abs(w.c.len-x)<=1&&(!w.c.b||w.c.b===T.b&&w.c.h===T.h)&&(w.c.lenC==null||_==null||Math.abs(w.c.lenC-_)<=1)).sort((w,L)=>(S(L.c.kind)===S(T.kind))-(S(w.c.kind)===S(T.kind))||Math.abs(w.c.len-x)-Math.abs(L.c.len-x));if(!A.length)return;const C=A[0];C.n--,T.label=C.c.label,T.kind=C.c.kind,T.byPdf=!0,M.filter(w=>w.ply&&w.i!==T.i&&w.m.V===T.m.V).forEach(w=>{w.label=T.label,w.kind=T.kind})})}const P=(m.plates||[]).filter(S=>S.at).map(S=>({type:S.type,gauge:S.gauge,w:S.w,l:S.l,at:S.at,a:S.a||0}));return{mark:m.mark,F:m,S:p,MX:y,PV:E,count:l[m.mark],mem:M,plates:P,box:m.box,lie:!!(p&&p.lie),brace:!!m.brace,span:m.box[2]-m.box[0],height:m.box[3]-m.box[1],tlc:i&&i[m.mark]?i[m.mark].count:null}}).sort((m,p)=>m.mark.localeCompare(p.mark,"sk",{numeric:!0})),v={job:n.meta&&n.meta.JobNo||"",meta:n.meta||{},pmr:n,sol:u,sol0:a,useMx:d,types:g,byMark:o,mxf:t,vyr:e,tl:i};return v.chk=Q_(v),v}function Q_(n){const t={};if(n.types.forEach(e=>{t[e.mark]={mxf:null,cut:[],plates:null,count:{plan:e.count,pdf:e.PV?e.PV.count:null,tl:e.tlc}}}),n.mxf){const e=(n.sol0||n.sol).map(l=>({S:l,V:l.members.map(h=>h.V.map(u=>Qe(l,u)))})),i=Math.min(...n.mxf.inst.flatMap(l=>(n.mxf.frames[l.name]||{members:[]}).members.flatMap(h=>As(h).map(u=>Dl(l,u,u[2])[2])))),s=Math.min(...e.flatMap(l=>l.V.flat().map(h=>h[2]))),r=i-s,a=l=>[0,1,2].map(h=>l.reduce((u,d)=>u+d[h],0)/(l.length||1)),o=new Set;n.mxf.inst.forEach(l=>{const h=n.mxf.frames[l.name],u=fr(l.name);if(!h||!t[u])return;const d=t[u].mxf=t[u].mxf||{n:0,max:0,bad:[],miss:0},c=h.members.map(m=>({q:m,V:As(m).map(p=>Dl(l,p,p[2]))})),f=a(c.flatMap(m=>m.V));let g=null;if(e.forEach((m,p)=>{if(o.has(p)||m.S.tm!==u)return;const E=a(m.V.flat()),y=Math.hypot(E[0]-f[0],E[1]-f[1],E[2]+r-f[2]);(!g||y<g.d)&&(g={o:m,k:p,d:y})}),d.n++,!g){d.miss++;return}o.add(g.k);const v=g.o.V.map(m=>m.map(p=>[p[0],p[1],p[2]+r]));c.forEach(m=>{let p=1/0;v.forEach(E=>{p=Math.min(p,K_(m.V,E))}),d.max=Math.max(d.max,p),p>1.5&&d.bad.push({label:m.q.name,dev:ya(p),bev:!!m.q.B})})}),Object.values(t).forEach(l=>{if(l.mxf){l.mxf.max=ya(l.mxf.max);const h=new Set;l.mxf.bad=l.mxf.bad.filter(u=>{const d=u.label;return h.has(d)?!1:(h.add(d),!0)})}})}return n.types.forEach(e=>{const i=e.PV,s=t[e.mark];if(!i||!i.cut.length)return;const r=e.S&&e.S.ply||1,a={};e.mem.forEach(u=>{a[u.i]=u});const o=[];n.sol.filter(u=>u.tm===e.mark).forEach(u=>u.members.forEach((d,c)=>{const f=n.useMx?(()=>{const v=d.mxq;return{label:d.label,kind:d.kind,b:v.b,h:v.h,dep:v.flat?v.b:v.h,ukos:null,np:v.ply}})():a[c];if(!f||f.ply||n.useMx&&d.ply)return;const g=u===e.S&&!n.useMx?f.dim:Fl(d,f.dep);o.push({label:f.label,kind:f.kind,b:f.b,h:f.h,dim:g,ukos:f.ukos,np:f.np})}));const l={};o.forEach(u=>{(l[u.label]=l[u.label]||[]).push(u)});const h={};i.cut.forEach(u=>{(h[u.label]=h[u.label]||[]).push(u)}),Object.entries(h).forEach(([u,d])=>{const c=l[u]||[],f=c.map(_=>Math.round(_.dim.len)),g=c.map(_=>_.dim.lenC==null?null:Math.round(_.dim.lenC)),v=d.map(_=>_.len).filter(_=>_!=null),m=(_,A)=>_.some(C=>C!=null&&Math.abs(C-A)<=1),p=c.length&&v.length&&f.every(_=>m(v,_))&&v.every(_=>m(f,_)),E=d.map(_=>_.lenC).filter(_=>_!=null),y=!E.length||c.length&&E.every(_=>m(g,_)),M=d.some(_=>_.total==null)?null:d.reduce((_,A)=>_+A.total,0),P=!c.length||M==null||(n.useMx?c.reduce((_,A)=>_+(A.np||1),0):c.length*r)===M,S=d[0],k=!c.length||!S.b||c.every(_=>_.b===S.b&&_.h===S.h),T=[...new Set(c.flatMap(_=>_.dim.ang.map(A=>A.ang).concat(_.dim.bev.map(A=>A.ang))))],x=!c.length||d.every(_=>(_.ang||[]).every(A=>T.some(C=>Math.abs(C-A)<=.25||Math.abs(90-C-A)<=.25)));s.cut.push({label:u,kind:S.kind,pdf:{len:[...new Set(v)].join("/")||null,lenC:[...new Set(E)].join("/")||null,b:S.b,h:S.h,total:M,ang:[...new Set(d.flatMap(_=>_.ang||[]))]},our:{n:c.length,len:[...new Set(f)],lenC:[...new Set(g)],b:c[0]&&c[0].b,h:c[0]&&c[0].h,bev:[...new Set(c.flatMap(_=>(_.ukos||[]).map(A=>A.ang)))],ang:T},ok:!!(p&&y&&P&&k),okL:p,okC:y,okN:P,okS:k,okA:x})}),Object.keys(l).forEach(u=>{h[u]||s.cut.push({label:u,kind:l[u][0].kind,pdf:null,our:{n:l[u].length,len:[...new Set(l[u].map(d=>Math.round(d.dim.len)))]},ok:!1,miss:"pdf"})})}),n.types.forEach(e=>{const i=e.PV;if(!i)return;const s={},r=u=>Math.round(u/5)*5,a=(u,d,c)=>`${u}|${r(Math.min(d,c))}×${r(Math.max(d,c))}`,o={};n.useMx?n.sol.filter(u=>u.tm===e.mark).forEach(u=>(u.plates||[]).forEach(d=>{const c=a(d.gauge,d.w,d.l);o[c]=o[c]||d.type,s[c]=(s[c]||0)+2*(u.ply||1)})):e.plates.forEach(u=>{const d=`${u.gauge}|${u.type}`;s[d]=(s[d]||0)+2*e.count});const l={};i.plates.forEach(u=>{const d=n.useMx?a(u.gauge,u.w,u.l):`${u.gauge}|${u.name}`;n.useMx&&(o[d]=u.name),l[d]=(l[d]||0)+u.qty});const h=[...new Set([...Object.keys(s),...Object.keys(l)])].sort();t[e.mark].plates={rows:h.map(u=>({k:o[u]?u.split("|")[0]+"|"+o[u]:u,our:s[u]||0,pdf:l[u]||0})),ok:h.every(u=>(s[u]||0)===(l[u]||0))}}),n.useMx&&n.types.forEach(e=>{const i=t[e.mark];i.count.pmr=e.count0,i.pmrDiff=i.mxf&&i.mxf.max>1.5||e.count0!==e.count?{n:e.count0,max:i.mxf?i.mxf.max:null,bad:i.mxf?i.mxf.bad:[]}:null,i.mxf0=i.mxf,i.mxf=null}),Object.values(t).forEach(e=>{e.ok=(!e.mxf||e.mxf.max<=1.5)&&e.cut.every(i=>i.ok)&&(!e.plates||e.plates.ok)&&(e.count.pdf==null||e.count.pdf===e.count.plan)&&(e.count.tl==null||e.count.tl===e.count.plan)}),t}const Co=[{k:"sp",n:"Zavetrenie spodného pásu",col:3108816,css:"#2F6FD0"},{k:"dg",n:"Zavetrenie diagonál",col:13646380,css:"#D03A2C"},{k:"pd",n:"Pozdĺžne zavetrenie diagonál",col:14715422,css:"#E08A1E"},{k:"hp",n:"Pozdĺžne zavetrenie horného pásu",col:4102730,css:"#3E9A4A"}],zl=(n,t)=>[n[0]-t[0],n[1]-t[1],n[2]-t[2]],tx=(n,t)=>n[0]*t[0]+n[1]*t[1],Po=n=>{const t=Math.hypot(...n)||1;return n.map(e=>e/t)},au=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]];function ex(n,t){const e=[],i=t.a,s=t.b,r=zl(s,i);return n.sol.forEach(a=>{if(a.lie||Math.abs(a.s||0)>1e-6)return;const o=n.byMark[a.tm];if(!o||o.brace)return;const l=r[0]*a.n[0]+r[1]*a.n[1];if(Math.abs(l)<1e-6)return;const h=((a.P0[0]-i[0])*a.n[0]+(a.P0[1]-i[1])*a.n[1])/l;if(h<-.02||h>1.02)return;const u=[i[0]+r[0]*h,i[1]+r[1]*h,i[2]+r[2]*h],d=tx(zl(u,[a.P0[0],a.P0[1],0]),a.u)/(a.c||1);if(d<o.box[0]-30||d>o.box[2]+30)return;const c=Ts(o.members,d);if(!c)return;const f=u[2]-(a.z||0);e.push({lo:c[0],hi:c[1],y:f})}),e}function lc(n,t){const e=ex(n,t),i=Math.abs(t.b[2]-t.a[2])<50,s=e.length&&e.every(a=>a.hi-a.y<160),r=e.length&&e.filter(a=>a.y-a.lo<260).length>=e.length/2;return s?"hp":i?r||!e.length?"sp":"pd":"dg"}function Ud(n,t){const e=Po(zl(n.b,n.a));let i=[-e[2]*e[0],-e[2]*e[1],1-e[2]*e[2]];Math.hypot(...i)<1e-6&&(i=[1,0,0]),i=Po(i);const s=au(e,i);let r=(n.r||0)*Math.PI/180;t==="sp"&&(r=Math.PI/2);const a=Po(i.map((l,h)=>Math.cos(r)*l-Math.sin(r)*s[h])),o=au(e,a);return{X:e,H:a,T:o,h:Math.max(n.w,n.h),t:Math.min(n.w,n.h)}}const Si=n=>String(n??"").replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Ve=(n,t=0)=>(Math.round(n*10**t)/10**t).toLocaleString("sk-SK",{minimumFractionDigits:t,maximumFractionDigits:t}),Hs=n=>{const t=parseFloat(String(n).replace(/\s/g,"").replace(",","."));return isFinite(t)?t:null},oi="#1F5FA8",jr="#E8730C",ou="#E9D3A6",nx="#7A5B2E",rs='vector-effect="non-scaling-stroke"',lu=n=>`${(+n[0]).toFixed(1)},${(-n[1]).toFixed(1)}`,cu=[["auto","podľa uzla"],["kol","kolmo"],["zvis","zvisle"],["vod","vodorovne"]];function ix(n,t){const e={tr:j_(t.tr),sel:null,hov:null,tool:"sel",undo:[],redo:[],draw:null,msg:"",kind:"Diagonála",h:95};e.tr.members.forEach(T=>{T.poly||(T.dirty=!0)});const i=()=>{e.undo.push(JSON.stringify(e.tr)),e.undo.length>80&&e.undo.shift(),e.redo=[]},s=T=>{e.tr=JSON.parse(T),e.sel=null,S()};n.innerHTML=`<div class="ted"><div class="ted-bar">
      <b class="ted-t"></b>
      <button data-t="sel" title="výber prúta / uzla, ťahanie uzla">Výber</button><button data-t="mem" title="nový prút: klik začiatok – klik koniec (prichytí sa na uzly a osi prútov)">＋ Prút</button>
      <select data-k title="druh nového prúta">${eu.map(T=>`<option${T===e.kind?" selected":""}>${T}</option>`).join("")}</select>
      <label class="ted-lb">h <input data-nh value="${e.h}" title="výška prierezu nového prúta (mm)"></label>
      <span class="ted-sp"></span>
      <button data-a="plates" title="dosky v uzloch nanovo (návrh podľa prútov)">Dosky v uzloch</button>
      <button data-a="undo" title="späť (Ctrl+Z)">↶</button><button data-a="redo" title="znova (Ctrl+Y)">↷</button>
      <button data-a="cancel">Zrušiť</button><button data-a="save" class="pri">Uložiť</button></div>
    <div class="ted-main"><svg class="ted-svg" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet"></svg><aside class="ted-pan"></aside></div>
    <div class="ted-msg"></div></div>`;const r=n.querySelector("svg"),a=n.querySelector(".ted-pan"),o=n.querySelector(".ted-msg");let l=null;(()=>{const T=e.tr.members.flatMap(C=>[C.A,C.B]);if(!T.length){l=[-1e3,-3e3,12e3,4e3];return}const x=T.map(C=>C[0]),_=T.map(C=>-C[1]),A=600;l=[Math.min(...x)-A,Math.min(..._)-A*1.5,Math.max(...x)-Math.min(...x)+2*A,Math.max(..._)-Math.min(..._)+3*A]})();const u=()=>r.setAttribute("viewBox",l.map(T=>T.toFixed(1)).join(" ")),d=T=>{const x=r.getBoundingClientRect(),_=Math.max(l[2]/x.width,l[3]/x.height),A=(x.width*_-l[2])/2,C=(x.height*_-l[3])/2;return{p:[l[0]-A+(T.clientX-x.left)*_,-(l[1]-C+(T.clientY-x.top)*_)],s:_}};r.addEventListener("wheel",T=>{T.preventDefault();const{p:x}=d(T),_=x[0],A=-x[1],C=Math.exp((T.deltaY>0?1:-1)*Math.min(.35,Math.abs(T.deltaY)/400));l=[_-(_-l[0])*C,A-(A-l[1])*C,l[2]*C,l[3]*C],u(),S(!0)},{passive:!1});function c(T,x,_,A){const C=9*x,w=Gn(e.tr);let L=null;if(w.forEach(R=>{const b=Math.hypot(R.p[0]-T[0],R.p[1]-T[1]);b<C&&(!L||b<L.d)&&(L={p:R.p.slice(),d:b,t:"uzol"})}),L||e.tr.members.forEach(R=>{const b=Hi(T,R.A,R.B);b.d<C*.8&&(!L||b.d<L.d)&&(L={p:[R.A[0]+(R.B[0]-R.A[0])*b.t,R.A[1]+(R.B[1]-R.A[1])*b.t],d:b.d,t:"os "+R.label})}),_&&A){const R=[T[0]-_[0],T[1]-_[1]],b=Math.hypot(R[0],R[1]),O=Math.round(Math.atan2(R[1],R[0])/(Math.PI/12))*Math.PI/12,U=[_[0]+Math.cos(O)*b,_[1]+Math.sin(O)*b];if(L&&L.t.startsWith("os")){const H=e.tr.members.find(W=>"os "+W.label===L.t),$=H&&oc(_,[Math.cos(O),Math.sin(O)],H.A,[H.B[0]-H.A[0],H.B[1]-H.A[1]]);if($)return{p:$,t:L.t+" · "+Math.round(O*180/Math.PI)+"°"}}return{p:U,t:Math.round(O*180/Math.PI)+"°"}}return L||{p:[Math.round(T[0]),Math.round(T[1])],t:""}}let f=null,g=null;r.addEventListener("pointerdown",T=>{if(T.button===1){T.preventDefault(),g={x:T.clientX,y:T.clientY,vb:l.slice(),s:d(T).s},r.setPointerCapture(T.pointerId);return}if(T.button!==0)return;const{p:x,s:_}=d(T);if(e.tool==="mem"){const C=c(x,_,e.draw&&e.draw.A,T.shiftKey);if(!e.draw){e.draw={A:C.p,B:C.p},S();return}if(Math.hypot(C.p[0]-e.draw.A[0],C.p[1]-e.draw.A[1])<20)return;i();const w="m"+Date.now().toString(36),L=y(e.kind),R=Hs(n.querySelector("[data-nh]").value)||e.h;e.tr.members.push({id:w,label:L,kind:e.kind,A:e.draw.A,B:C.p,h:R,b:e.tr.w||45,ca:"auto",cb:"auto",ea:0,eb:0,dirty:!0}),hs(e.tr,[e.tr.members[e.tr.members.length-1]]),e.draw=null,e.sel={t:"m",id:w},e.tool="sel",S();return}const A=p(x,_);e.sel=A,A&&A.t==="n"&&(f={n:A,p0:x,moved:!1},r.setPointerCapture(T.pointerId)),S()}),r.addEventListener("pointermove",T=>{if(g){l=[g.vb[0]-(T.clientX-g.x)*g.s,g.vb[1]-(T.clientY-g.y)*g.s,l[2],l[3]],u();return}const{p:x,s:_}=d(T);if(f){const C=Gn(e.tr).find(b=>Math.hypot(b.p[0]-f.n.p[0],b.p[1]-f.n.p[1])<.5);if(!C)return;f.moved||(i(),f.moved=!0);let w=x;if(T.shiftKey){const b=[x[0]-f.n.p0[0],x[1]-f.n.p0[1]];w=Math.abs(b[0])>Math.abs(b[1])?[x[0],f.n.p0[1]]:[f.n.p0[0],x[1]]}const L=m(w,_,C),R=C.p.slice();Ao(e.tr,C,L.p),v(R,C.p),f.n.p=C.p.slice(),e.msg=`uzol x ${Ve(C.p[0])} · y ${Ve(C.p[1])}${L.t?" · "+L.t:""}`,S();return}if(e.tool==="mem"){const C=c(x,_,e.draw&&e.draw.A,T.shiftKey);e.cur=C,e.draw&&(e.draw.B=C.p),e.msg=C.t?"prichytené: "+C.t:e.draw?"klik = koniec prúta · Shift = po 15° · Esc = zrušiť":"klik = začiatok prúta",S(!0);return}const A=p(x,_);JSON.stringify(A)!==JSON.stringify(e.hov)&&(e.hov=A,S(!0))}),r.addEventListener("pointerup",()=>{g=null,f&&(f.moved&&(e.msg="",M()),f=null,S())});function v(T,x){const _=[x[0]-T[0],x[1]-T[1]];!_[0]&&!_[1]||e.tr.plates.forEach(A=>{!A.auto&&Math.hypot(A.at[0]-T[0],A.at[1]-T[1])<160&&(A.at=[A.at[0]+_[0],A.at[1]+_[1]])})}function m(T,x,_){const A=8*x;let C=null;return Gn(e.tr).forEach(w=>{if(w===_||Math.hypot(w.p[0]-_.p[0],w.p[1]-_.p[1])<.5)return;const L=Math.hypot(w.p[0]-T[0],w.p[1]-T[1]);L<A&&(!C||L<C.d)&&(C={p:w.p.slice(),d:L,t:"uzol"})}),C||{p:[Math.round(T[0]),Math.round(T[1])],t:""}}function p(T,x){const _=Gn(e.tr);let A=null;if(_.forEach(L=>{const R=Math.hypot(L.p[0]-T[0],L.p[1]-T[1]);R<9*x&&(!A||R<A.d)&&(A={t:"n",p:L.p.slice(),d:R})}),A)return{t:"n",p:A.p};const C=e.tr.members.map(L=>Nl(L,e.tr.members));for(let L=e.tr.members.length-1;L>=0;L--)if(E(T,C[L]))return{t:"m",id:e.tr.members[L].id};let w=null;return e.tr.members.forEach(L=>{const R=Hi(T,L.A,L.B);R.d<6*x&&(!w||R.d<w.d)&&(w={id:L.id,d:R.d})}),w?{t:"m",id:w.id}:null}const E=(T,x)=>{let _=!1;for(let A=0,C=x.length-1;A<x.length;C=A++)x[A][1]>T[1]!=x[C][1]>T[1]&&T[0]<(x[C][0]-x[A][0])*(T[1]-x[A][1])/(x[C][1]-x[A][1])+x[A][0]&&(_=!_);return _};function y(T){const x=new Set(e.tr.members.map(A=>A.label)),_=T==="Horný pás"?"O":T==="Dolný pás"?"U":"";for(let A=1;A<999;A++){const C=_+A;if(!x.has(C))return C}return _+"x"}function M(){if(e.tr.plates.some(T=>T.auto)||!e.tr.plates.length&&e.tr.src==="new"){const T=Ol(e.tr),x=e.tr.plates.filter(_=>!_.auto);e.tr.plates=x.concat(T)}}const P=T=>{if(!n.isConnected){removeEventListener("keydown",P);return}if(!/INPUT|SELECT|TEXTAREA/.test(document.activeElement&&document.activeElement.tagName))if(T.key==="Escape")e.draw?e.draw=null:e.tool!=="sel"?e.tool="sel":e.sel=null,e.msg="",S();else if(T.key==="Delete"&&e.sel){if(i(),e.sel.t==="m"){const x=e.tr.members.find(_=>_.id===e.sel.id);x&&hs(e.tr,[x]),e.tr.members=e.tr.members.filter(_=>_!==x)}else{const x=Gn(e.tr).find(_=>Math.hypot(_.p[0]-e.sel.p[0],_.p[1]-e.sel.p[1])<.5);if(x){const _=new Set(x.refs.map(A=>A[0]));hs(e.tr,[..._]),e.tr.members=e.tr.members.filter(A=>!_.has(A))}}e.sel=null,M(),S()}else(T.ctrlKey||T.metaKey)&&T.key.toLowerCase()==="z"?(T.preventDefault(),e.undo.length&&(e.redo.push(JSON.stringify(e.tr)),s(e.undo.pop()))):(T.ctrlKey||T.metaKey)&&T.key.toLowerCase()==="y"&&(T.preventDefault(),e.redo.length&&(e.undo.push(JSON.stringify(e.tr)),s(e.redo.pop())))};addEventListener("keydown",P),n.querySelectorAll("[data-t]").forEach(T=>T.onclick=()=>{e.tool=T.dataset.t,e.draw=null,e.msg=e.tool==="mem"?"klik = začiatok prúta":"",S()}),n.querySelector("[data-k]").onchange=T=>{e.kind=T.target.value;const x=n.querySelector("[data-nh]");x.value=Pn({kind:e.kind})?(e.tr.members.find(Pn)||{h:145}).h:(e.tr.members.find(_=>!Pn(_))||{h:95}).h},n.querySelector('[data-a="undo"]').onclick=()=>{e.undo.length&&(e.redo.push(JSON.stringify(e.tr)),s(e.undo.pop()))},n.querySelector('[data-a="redo"]').onclick=()=>{e.redo.length&&(e.undo.push(JSON.stringify(e.tr)),s(e.redo.pop()))},n.querySelector('[data-a="plates"]').onclick=()=>{i(),e.tr.plates=Ol(e.tr),S()},n.querySelector('[data-a="cancel"]').onclick=()=>{removeEventListener("keydown",P),t.onCancel&&t.onCancel()},n.querySelector('[data-a="save"]').onclick=()=>{const T=String(e.tr.mark||"").trim();if(!T){e.msg="Zadaj označenie väzníka.",S();return}if(t.marks&&t.isNew&&t.marks.includes(T)&&T!==t.tr.mark){e.msg="Označenie "+T+" už v zákazke je – zvoľ iné.",S();return}removeEventListener("keydown",P),t.onSave(e.tr)};function S(T){u();const x=l[2]/(r.clientWidth||1e3),_=[],A=e.tr,C=A.members.map(b=>Nl(b,A.members)),w=Math.max(30,12*x);if(A.members.forEach((b,O)=>{const U=e.sel&&e.sel.t==="m"&&e.sel.id===b.id,H=e.hov&&e.hov.t==="m"&&e.hov.id===b.id,$=b.dirty||!b.poly;_.push(`<polygon points="${C[O].map(lu).join(" ")}" fill="${U?"#C9DBF0":ou}" fill-opacity="${$?1:.92}" stroke="${U||H?oi:nx}" stroke-width="${U?1.6:H?1.2:.8}" ${rs}/>`)}),A.plates.forEach(b=>{const O=b.a*Math.PI/180,U=[Math.cos(O),Math.sin(O)],H=[-U[1],U[0]],$=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([W,Z])=>[b.at[0]+W*b.l/2*U[0]+Z*b.w/2*H[0],b.at[1]+W*b.l/2*U[1]+Z*b.w/2*H[1]]);_.push(`<polygon points="${$.map(lu).join(" ")}" fill="#B9C3CB" fill-opacity=".55" stroke="#55606A" stroke-width="0.6" ${b.auto?'stroke-dasharray="4 2"':""} ${rs}><title>${Si(b.gauge+" "+b.type+" ("+Ve(b.w)+" × "+Ve(b.l)+")"+(b.auto?" – návrh":""))}</title></polygon>`)}),A.members.forEach((b,O)=>{const U=C[O],H=[U.reduce(($,W)=>$+W[0],0)/U.length,U.reduce(($,W)=>$+W[1],0)/U.length];_.push(`<text x="${H[0].toFixed(1)}" y="${(-H[1]).toFixed(1)}" font-size="${w.toFixed(0)}" font-weight="600" fill="#1D2B30" text-anchor="middle" dominant-baseline="middle" stroke="${ou}" stroke-width="${(w*.3).toFixed(0)}" paint-order="stroke">${Si(b.label)}</text>`)}),e.sel&&e.sel.t==="m"){const b=A.members.find(O=>O.id===e.sel.id);b&&_.push(`<line x1="${b.A[0]}" y1="${-b.A[1]}" x2="${b.B[0]}" y2="${-b.B[1]}" stroke="${oi}" stroke-width="0.7" stroke-dasharray="6 4" ${rs}/>`)}const L=(b,O,U)=>{const H=4.5*x;return`<rect x="${(b[0]-H).toFixed(1)}" y="${(-b[1]-H).toFixed(1)}" width="${(2*H).toFixed(1)}" height="${(2*H).toFixed(1)}" fill="none" stroke="${O}" stroke-width="${U}" ${rs}/>`};if(e.hov&&e.hov.t==="n"&&_.push(L(e.hov.p,oi,1)),e.sel&&e.sel.t==="n"&&_.push(L(e.sel.p,f?jr:oi,1.6)),e.tool==="mem"&&(e.cur&&_.push(L(e.cur.p,jr,1)),e.draw)){const b=e.draw;_.push(`<line x1="${b.A[0]}" y1="${-b.A[1]}" x2="${b.B[0]}" y2="${-b.B[1]}" stroke="${jr}" stroke-width="1.4" ${rs}/>`);const O=Math.hypot(b.B[0]-b.A[0],b.B[1]-b.A[1]),U=Math.atan2(b.B[1]-b.A[1],b.B[0]-b.A[0])*180/Math.PI;_.push(`<text x="${((b.A[0]+b.B[0])/2).toFixed(1)}" y="${(-(b.A[1]+b.B[1])/2-w*.6).toFixed(1)}" font-size="${(w*.85).toFixed(0)}" fill="${jr}" text-anchor="middle">${Ve(O)} · ${Ve(U,1)}°</text>`)}const R=C.flat();if(R.length){const b=R.map(it=>it[0]),O=R.map(it=>it[1]),U=Math.min(...b),H=Math.max(...b),$=Math.min(...O),W=Math.max(...O),Z=w*2.2;_.push(`<g stroke="${oi}" ${rs} stroke-width="0.7"><line x1="${U}" y1="${-($-Z)}" x2="${H}" y2="${-($-Z)}"/><line x1="${U}" y1="${-($-Z*1.3)}" x2="${U}" y2="${-($-Z*.6)}"/><line x1="${H}" y1="${-($-Z*1.3)}" x2="${H}" y2="${-($-Z*.6)}"/>
        <line x1="${U-Z}" y1="${-$}" x2="${U-Z}" y2="${-W}"/><line x1="${U-Z*1.3}" y1="${-$}" x2="${U-Z*.6}" y2="${-$}"/><line x1="${U-Z*1.3}" y1="${-W}" x2="${U-Z*.6}" y2="${-W}"/></g>
        <text x="${(U+H)/2}" y="${-($-Z)+w*1.1}" font-size="${w.toFixed(0)}" fill="${oi}" text-anchor="middle">${Ve(H-U)}</text>
        <text x="${U-Z-w*.4}" y="${-($+W)/2}" font-size="${w.toFixed(0)}" fill="${oi}" text-anchor="middle" transform="rotate(-90 ${U-Z-w*.4} ${-($+W)/2})">${Ve(W-$)}</text>`)}r.innerHTML=_.join(""),o.textContent=e.msg||(e.tool==="mem"?"klik = začiatok prúta":"ťahaj uzol (Shift = len vodorovne / zvisle) · klik na prút = vlastnosti · Delete = zmazať · koliesko = priblíženie · stredné tlačidlo = posun"),n.querySelectorAll("[data-t]").forEach(b=>b.classList.toggle("on",b.dataset.t===e.tool)),n.querySelector(".ted-t").textContent=(t.isNew?"Nový väzník ":"Úprava väzníka ")+(e.tr.mark||""),T||k()}function k(){const T=e.tr,x=e.sel&&e.sel.t==="m"&&T.members.find(w=>w.id===e.sel.id),_=e.sel&&e.sel.t==="n"&&Gn(T).find(w=>Math.hypot(w.p[0]-e.sel.p[0],w.p[1]-e.sel.p[1])<.5);let A=`<div class="ted-g"><div class="ted-h">Väzník</div><label>Označenie <input data-tr="mark" value="${Si(T.mark)}"${t.isNew?"":" disabled"}></label><label>Hrúbka (mm) <input data-tr="w" value="${T.w||45}"></label>
      <div class="ted-i">${T.members.length} prútov · ${T.plates.length} dosiek${T.src!=="new"?` · zmenené ${T.members.filter(w=>w.dirty||!w.poly).length}`:""}</div></div>`;if(x){const w=Math.hypot(x.B[0]-x.A[0],x.B[1]-x.A[1]);A+=`<div class="ted-g"><div class="ted-h">Prút ${Si(x.label)}</div><label>Označenie <input data-m="label" value="${Si(x.label)}"></label>
        <label>Druh <select data-m="kind">${eu.map(L=>`<option${L===x.kind?" selected":""}>${L}</option>`).join("")}</select></label>
        <label>Prierez b × h <span class="ted-2"><input data-m="b" value="${x.b||T.w||45}"> × <input data-m="h" value="${x.h}"></span></label>
        <div class="ted-i">os ${Ve(w)} mm · ${Ve(Math.atan2(x.B[1]-x.A[1],x.B[0]-x.A[0])*180/Math.PI,1)}°</div>
        <label>Začiatok x, y <span class="ted-2"><input data-p="A0" value="${Ve(x.A[0],1)}"> <input data-p="A1" value="${Ve(x.A[1],1)}"></span></label>
        <label>Koniec x, y <span class="ted-2"><input data-p="B0" value="${Ve(x.B[0],1)}"> <input data-p="B1" value="${Ve(x.B[1],1)}"></span></label>
        <label>Rez začiatku <select data-m="ca">${cu.map(([L,R])=>`<option value="${L}"${(x.ca||"auto")===L?" selected":""}>${R}</option>`).join("")}</select></label>
        <label>predĺženie (mm) <input data-m="ea" value="${x.ea||0}"></label>
        <label>Rez konca <select data-m="cb">${cu.map(([L,R])=>`<option value="${L}"${(x.cb||"auto")===L?" selected":""}>${R}</option>`).join("")}</select></label>
        <label>predĺženie (mm) <input data-m="eb" value="${x.eb||0}"></label>
        ${x.poly&&!x.dirty?'<div class="ted-i">tvar z výroby (nezmenený)</div>':""}<button data-del>Zmazať prút</button></div>`}else _?A+=`<div class="ted-g"><div class="ted-h">Uzol</div><label>x (mm) <input data-n="0" value="${Ve(_.p[0],1)}"></label><label>y (mm) <input data-n="1" value="${Ve(_.p[1],1)}"></label>
        <div class="ted-i">${_.refs.map(w=>Si(w[0].label)).join(", ")}${_.on?" · na osi "+Si(_.on.label):""}</div></div>`:A+='<div class="ted-g ted-i">Klik na prút alebo uzol = vlastnosti. Uzol sa ťahá myšou alebo zadá číslom. Nový prút: ＋ Prút, klik začiatok a koniec.</div>';t.placeHtml&&(A+=t.placeHtml(T)),a.innerHTML=A;const C=w=>{i(),w(),S()};a.querySelectorAll("[data-tr]").forEach(w=>w.onchange=()=>C(()=>{if(w.dataset.tr==="mark")T.mark=w.value.trim();else{const R=Hs(w.value);R>0&&(T.w=R,T.members.forEach(b=>{(!b.poly||b.dirty)&&(b.b=R)}))}})),x&&(a.querySelectorAll("[data-m]").forEach(w=>w.onchange=()=>C(()=>{const L=w.dataset.m;if(L==="label")x.label=w.value.trim()||x.label;else if(L==="kind"||L==="ca"||L==="cb")x[L]=w.value;else{const R=Hs(w.value);R!=null&&(x[L]=R)}hs(T,[x]),M()})),a.querySelectorAll("[data-p]").forEach(w=>w.onchange=()=>C(()=>{const L=Hs(w.value);if(L==null)return;const R=w.dataset.p,b=R[0],O=+R[1],U=Gn(T).find(H=>H.refs.some($=>$[0]===x&&$[1]===(b==="B"?1:0)));if(U){const H=U.p.slice(),$=U.p.slice();H[O]=L,U.on=null,Ao(T,U,H),v($,U.p)}M()})),a.querySelector("[data-del]").onclick=()=>C(()=>{hs(T,[x]),T.members=T.members.filter(w=>w!==x),e.sel=null,M()})),_&&a.querySelectorAll("[data-n]").forEach(w=>w.onchange=()=>C(()=>{const L=Hs(w.value);if(L==null)return;const R=_.p.slice(),b=_.p.slice();R[+w.dataset.n]=L,_.on=null,Ao(T,_,R),v(b,_.p),e.sel={t:"n",p:_.p.slice()},M()})),t.placeBind&&t.placeBind(a,T,()=>S())}return S(),typeof window<"u"&&(window.__ted=e),{E:e,render:S,get tr(){return e.tr}}}const hu=n=>String(n??"").replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),as=(n,t=0)=>(Math.round(n*10**t)/10**t).toLocaleString("sk-SK",{minimumFractionDigits:t,maximumFractionDigits:t}),sx="#33414A",rx="#2E7D4F",Bn="#E8730C",ax="#1F5FA8",os='vector-effect="non-scaling-stroke"',ox=[["m","Merať","vzdialenosť a uhol medzi dvoma bodmi (nič sa neukladá)"],["l","Čiara","čiara po bodoch (Enter / pravé tlačidlo = koniec)"],["r","Obdĺžnik","dva protiľahlé rohy"],["k","Kóta","dva body a odsadenie"],["x","Text","klik = miesto textu"]];function Nd(n,t,e){const i={tool:null,pts:[],cur:null,sel:-1,meas:null},s=()=>e.data();let r=t.querySelector("g.k2");r||(r=document.createElementNS("http://www.w3.org/2000/svg","g"),r.setAttribute("class","k2"),t.appendChild(r));const a=document.createElement("div");a.className="k2bar",a.innerHTML=ox.map(([x,_,A])=>`<button data-k2="${x}" title="${hu(A)}">${_}</button>`).join("")+'<span class="k2m"></span>',n.appendChild(a),a.addEventListener("pointerdown",x=>x.stopPropagation());const o=a.querySelector(".k2m"),l=()=>t.viewBox.baseVal,h=()=>{const x=t.getBoundingClientRect(),_=l();return Math.max(_.width/(x.width||1),_.height/(x.height||1))},u=x=>{const _=t.getBoundingClientRect(),A=l(),C=h(),w=(_.width*C-A.width)/2,L=(_.height*C-A.height)/2;return[A.x-w+(x.clientX-_.left)*C,-(A.y-L+(x.clientY-_.top)*C)]},d=()=>{const x=(e.snaps||[]).slice();return s().forEach(_=>{_.a&&(x.push(_.a,_.b),x.push([(_.a[0]+_.b[0])/2,(_.a[1]+_.b[1])/2])),_.P&&_.P.forEach(A=>x.push(A)),_.t==="r"&&x.push([_.a[0],_.b[1]],[_.b[0],_.a[1]])}),x};function c(x,_){const A=h(),C=9*A,w=i.pts[i.pts.length-1];let L=null;if(d().forEach(R=>{const b=Math.hypot(R[0]-x[0],R[1]-x[1]);b<C&&(!L||b<L.d)&&(L={p:R.slice(),d:b})}),L)return{p:L.p,t:"bod"};if(w&&_&&i.tool!=="r"){const R=[x[0]-w[0],x[1]-w[1]],b=Math.hypot(R[0],R[1]),O=Math.round(Math.atan2(R[1],R[0])/(Math.PI/12))*Math.PI/12;return{p:[w[0]+Math.cos(O)*b,w[1]+Math.sin(O)*b],t:Math.round(O*180/Math.PI)+"°"}}return{p:[Math.round(x[0]),Math.round(x[1])],t:""}}const f=x=>{i.tool=i.tool===x?null:x,i.pts=[],i.cur=null,i.meas=null,t.style.cursor=i.tool?"crosshair":"",a.querySelectorAll("[data-k2]").forEach(_=>_.classList.toggle("on",_.dataset.k2===i.tool)),g(),T()},g=x=>{o.textContent=x??(i.tool==="m"?i.meas?"":"klik = prvý bod":i.tool==="l"?"klik = body čiary · Enter / pravé tlačidlo = koniec":i.tool==="r"?"klik = roh, klik = protiľahlý roh":i.tool==="k"?["klik = 1. bod kóty","klik = 2. bod","klik = odsadenie kóty"][i.pts.length]||"":i.tool==="x"?"klik = miesto textu":i.sel>=0?"Delete = zmazať vybratú kresbu":"")};a.querySelectorAll("[data-k2]").forEach(x=>x.onclick=()=>f(x.dataset.k2));const v=x=>{s().push(x),e.save()};t.addEventListener("pointerdown",x=>{if(x.button===2&&i.tool==="l"){x.preventDefault(),x.stopPropagation(),m();return}if(x.button!==0)return;const _=u(x);if(!i.tool){const C=M(_);(C>=0||i.sel>=0)&&(i.sel=C,g(),T()),C>=0&&(x.stopPropagation(),x.preventDefault());return}x.stopPropagation(),x.preventDefault();const A=c(_,x.shiftKey).p;if(i.tool==="m"){i.pts.length===1?(i.meas={a:i.pts[0],b:A},i.pts=[],p()):(i.meas=null,i.pts=[A],g("klik = druhý bod")),T();return}if(i.tool==="x"){E(x,A);return}if(i.pts.push(A),i.tool==="r"&&i.pts.length===2)v({t:"r",a:i.pts[0],b:i.pts[1]}),i.pts=[];else if(i.tool==="k"&&i.pts.length===3){const[C,w,L]=i.pts,R=[w[0]-C[0],w[1]-C[1]],b=Math.hypot(...R)||1,O=[-R[1]/b,R[0]/b];v({t:"k",a:C,b:w,o:Math.round((L[0]-C[0])*O[0]+(L[1]-C[1])*O[1])}),i.pts=[]}g(),T()},!0),t.addEventListener("click",x=>{(i.tool||M(u(x))>=0)&&x.stopImmediatePropagation()},!0),t.addEventListener("contextmenu",x=>{i.tool&&x.preventDefault()}),t.addEventListener("pointermove",x=>{if(!i.tool)return;const _=c(u(x),x.shiftKey);i.cur=_,i.tool==="m"&&i.pts.length===1&&p({a:i.pts[0],b:_.p}),T()}),t.addEventListener("wheel",()=>requestAnimationFrame(T));function m(){i.tool==="l"&&i.pts.length>=2&&v({t:"l",P:i.pts.slice()}),i.pts=[],g(),T()}function p(x){if(x=x||i.meas,!x)return;const _=x.b[0]-x.a[0],A=x.b[1]-x.a[1];g(`dĺžka ${as(Math.hypot(_,A))} mm · Δx ${as(_)} · Δy ${as(A)} · uhol ${as(Math.atan2(A,_)*180/Math.PI,1)}°`)}function E(x,_){const A=n.getBoundingClientRect(),C=document.createElement("input");C.className="k2in",C.placeholder="text, Enter",C.style.left=x.clientX-A.left+"px",C.style.top=x.clientY-A.top-14+"px",n.appendChild(C),C.focus();let w=!1;const L=R=>{w||(w=!0,R&&C.value.trim()&&v({t:"x",p:_,s:C.value.trim(),h:Math.round(h()*13)}),C.remove(),T())};C.onkeydown=R=>{R.stopPropagation(),R.key==="Enter"&&L(!0),R.key==="Escape"&&L(!1)},C.onblur=()=>L(!0)}const y=(x,_,A)=>{const C=[A[0]-_[0],A[1]-_[1]],w=C[0]*C[0]+C[1]*C[1]||1,L=Math.max(0,Math.min(1,((x[0]-_[0])*C[0]+(x[1]-_[1])*C[1])/w));return Math.hypot(x[0]-_[0]-C[0]*L,x[1]-_[1]-C[1]*L)};function M(x){const _=6*h();let A=-1,C=_;return s().forEach((w,L)=>{let R=1/0;if(w.t==="l")for(let b=0;b+1<w.P.length;b++)R=Math.min(R,y(x,w.P[b],w.P[b+1]));else if(w.t==="r"){const b=[w.a,[w.b[0],w.a[1]],w.b,[w.a[0],w.b[1]]];b.forEach((O,U)=>{R=Math.min(R,y(x,O,b[(U+1)%4]))})}else if(w.t==="k"){const b=[w.b[0]-w.a[0],w.b[1]-w.a[1]],O=Math.hypot(...b)||1,U=[-b[1]/O,b[0]/O];R=y(x,[w.a[0]+U[0]*w.o,w.a[1]+U[1]*w.o],[w.b[0]+U[0]*w.o,w.b[1]+U[1]*w.o])}else w.t==="x"&&(R=Math.hypot(x[0]-w.p[0],x[1]-w.p[1])-(w.h||100)*Math.max(1,w.s.length*.3));R<C&&(C=R,A=L)}),A}const P=x=>{if(!t.isConnected){removeEventListener("keydown",P);return}/INPUT|SELECT|TEXTAREA/.test(document.activeElement&&document.activeElement.tagName)||(x.key==="Escape"?(i.pts.length?i.pts=[]:i.meas?i.meas=null:i.tool?f(i.tool):i.sel=-1,g(),T()):x.key==="Enter"&&i.tool==="l"?m():(x.key==="Delete"||x.key==="Backspace")&&i.sel>=0&&!i.tool&&(s().splice(i.sel,1),i.sel=-1,e.save(),g(),T(),x.preventDefault()))};addEventListener("keydown",P);const S=(x,_,A,C=1,w="")=>`<line x1="${x[0].toFixed(1)}" y1="${(-x[1]).toFixed(1)}" x2="${_[0].toFixed(1)}" y2="${(-_[1]).toFixed(1)}" stroke="${A}" stroke-width="${C}" ${w?`stroke-dasharray="${w}"`:""} ${os}/>`;function k(x,_,A,C,w){const L=[_[0]-x[0],_[1]-x[1]],R=Math.hypot(...L);if(R<1)return"";const b=[L[0]/R,L[1]/R],O=[-b[1],b[0]],U=[x[0]+O[0]*A,x[1]+O[1]*A],H=[_[0]+O[0]*A,_[1]+O[1]*A],$=w*.35,W=V=>S([V[0]-(b[0]+O[0])*$,V[1]-(b[1]+O[1])*$],[V[0]+(b[0]+O[0])*$,V[1]+(b[1]+O[1])*$],C);let Z=Math.atan2(-b[1],b[0])*180/Math.PI;Z>90&&(Z-=180),Z<-90&&(Z+=180);const it=[(U[0]+H[0])/2,(U[1]+H[1])/2],I=Math.sign(A)||1;return S(U,H,C,.8)+W(U)+W(H)+(A?S(x,[U[0]+O[0]*$*I,U[1]+O[1]*$*I],C,.5)+S(_,[H[0]+O[0]*$*I,H[1]+O[1]*$*I],C,.5):"")+`<text x="${it[0].toFixed(1)}" y="${(-it[1]).toFixed(1)}" dy="-0.3em" font-size="${w.toFixed(0)}" fill="${C}" text-anchor="middle" transform="rotate(${Z.toFixed(2)} ${it[0].toFixed(1)} ${(-it[1]).toFixed(1)})" stroke="#fff" stroke-width="${(w*.18).toFixed(0)}" paint-order="stroke">${as(R)}</text>`}function T(){r.isConnected||t.appendChild(r);const x=h(),_=12*x,A=[];s().forEach((L,R)=>{const b=R===i.sel,O=b?ax:L.t==="k"?rx:sx,U=b?1.6:1;if(L.t==="l")A.push(`<polyline points="${L.P.map(H=>H[0].toFixed(1)+","+(-H[1]).toFixed(1)).join(" ")}" fill="none" stroke="${O}" stroke-width="${U}" ${os}/>`);else if(L.t==="r"){const H=Math.min(L.a[0],L.b[0]),$=Math.max(L.a[1],L.b[1]);A.push(`<rect x="${H.toFixed(1)}" y="${(-$).toFixed(1)}" width="${Math.abs(L.b[0]-L.a[0]).toFixed(1)}" height="${Math.abs(L.b[1]-L.a[1]).toFixed(1)}" fill="none" stroke="${O}" stroke-width="${U}" ${os}/>`)}else L.t==="k"?A.push(k(L.a,L.b,L.o,O,_)):L.t==="x"&&A.push(`<text x="${L.p[0].toFixed(1)}" y="${(-L.p[1]).toFixed(1)}" font-size="${(L.h||_).toFixed(0)}" fill="${O}">${hu(L.s)}</text>`)});const C=i.cur&&i.cur.p;if(i.tool==="l"&&i.pts.length&&A.push(`<polyline points="${i.pts.concat(C?[C]:[]).map(L=>L[0].toFixed(1)+","+(-L[1]).toFixed(1)).join(" ")}" fill="none" stroke="${Bn}" stroke-width="1.2" ${os}/>`),i.tool==="r"&&i.pts.length===1&&C){const L=i.pts[0];A.push(`<rect x="${Math.min(L[0],C[0]).toFixed(1)}" y="${(-Math.max(L[1],C[1])).toFixed(1)}" width="${Math.abs(C[0]-L[0]).toFixed(1)}" height="${Math.abs(C[1]-L[1]).toFixed(1)}" fill="none" stroke="${Bn}" stroke-width="1.2" ${os}/>`)}if(i.tool==="k"&&i.pts.length&&C)if(i.pts.length===1)A.push(S(i.pts[0],C,Bn,1.2));else{const[L,R]=i.pts,b=[R[0]-L[0],R[1]-L[1]],O=Math.hypot(...b)||1,U=[-b[1]/O,b[0]/O];A.push(k(L,R,(C[0]-L[0])*U[0]+(C[1]-L[1])*U[1],Bn,_))}const w=i.meas||(i.tool==="m"&&i.pts.length===1&&C?{a:i.pts[0],b:C}:null);if(w){const L=w.b[0]-w.a[0],R=w.b[1]-w.a[1];A.push(S(w.a,w.b,Bn,1.4)),Math.abs(L)>1&&Math.abs(R)>1&&A.push(S(w.a,[w.b[0],w.a[1]],Bn,.6,"5 4")+S([w.b[0],w.a[1]],w.b,Bn,.6,"5 4"));const b=[(w.a[0]+w.b[0])/2,(w.a[1]+w.b[1])/2];A.push(`<text x="${b[0].toFixed(1)}" y="${(-b[1]).toFixed(1)}" dy="-0.5em" font-size="${(_*1.05).toFixed(0)}" fill="${Bn}" font-weight="600" text-anchor="middle" stroke="#fff" stroke-width="${(_*.22).toFixed(0)}" paint-order="stroke">${as(Math.hypot(L,R))}</text>`)}if(i.tool&&C){const L=4.5*x;A.push(`<rect x="${(C[0]-L).toFixed(1)}" y="${(-C[1]-L).toFixed(1)}" width="${(2*L).toFixed(1)}" height="${(2*L).toFixed(1)}" fill="none" stroke="${Bn}" stroke-width="1" ${os}/>`)}r.innerHTML=A.join("")}return g(),T(),{draw:T,setTool:f}}const Yr=(n,t=0)=>(Math.round(n*10**t)/10**t).toLocaleString("sk-SK",{minimumFractionDigits:t,maximumFractionDigits:t});function lx(n){const{box:t,cam:e,dom:i,objs:s,need:r,scene:a}=n,o={on:!1,a:null,b:null},l=new Cn;l.renderOrder=10,a.add(l);const h=document.createElement("div");h.className="m3lab",h.style.display="none",t.appendChild(h);const u=document.createElement("div");u.className="m3mk",u.style.display="none",t.appendChild(u);const d=document.createElement("button");d.className="m3btn",d.textContent="Merať",d.title="meranie v 3D: klik na dva body (prichytí sa na rohy telies) · Esc = zrušiť",t.appendChild(d),d.addEventListener("pointerdown",P=>P.stopPropagation()),d.onclick=()=>c(!o.on);const c=P=>{o.on=P,o.a=o.b=null,d.classList.toggle("on",P),i.style.cursor=P?"crosshair":"",f(),P&&(h.style.display="",h.textContent="klik = prvý bod",m(null))};function f(){for(;l.children.length;){const P=l.children.pop();P.geometry&&P.geometry.dispose()}h.style.display="none",u.style.display="none",r()}const g=P=>{const S=i.getBoundingClientRect(),k=P.clone().project(e);return[(k.x+1)/2*S.width,(1-k.y)/2*S.height]};function v(P){const S=i.getBoundingClientRect(),k=new ga;k.setFromCamera(new bt((P.clientX-S.left)/S.width*2-1,-(P.clientY-S.top)/S.height*2+1),e);const T=k.intersectObjects(s(),!1).find(L=>L.object.visible&&L.face);if(!T)return null;const x=T.object.geometry.attributes.position,_=T.object.matrixWorld,A=[T.face.a,T.face.b,T.face.c].map(L=>new J().fromBufferAttribute(x,L).applyMatrix4(_)),C=[P.clientX-S.left,P.clientY-S.top];let w=null;return A.forEach(L=>{const R=g(L),b=Math.hypot(R[0]-C[0],R[1]-C[1]);b<14&&(!w||b<w.d)&&(w={v:L,d:b})}),{p:w?w.v:T.point.clone(),snap:!!w}}function m(P){if(!P){u.style.display="none";return}const S=g(P.p);u.style.display="",u.style.left=S[0]+"px",u.style.top=S[1]+"px",u.classList.toggle("sn",P.snap)}function p(P,S){f();const k=new He().setFromPoints([P,S]),T=new ld(k,new ws({color:15233804,depthTest:!1}));T.renderOrder=10,l.add(T);const x=S.clone().sub(P).multiplyScalar(1e3),_=g(P.clone().add(S).multiplyScalar(.5));h.style.display="",h.style.left=_[0]+"px",h.style.top=_[1]+"px",h.innerHTML=`<b>${Yr(x.length())} mm</b><br>Δx ${Yr(x.x)} · Δy ${Yr(x.y)} · Δz ${Yr(x.z)}`,r()}return i.addEventListener("pointermove",P=>{if(!o.on)return;const S=v(P);m(S),o.a&&!o.b&&S&&p(o.a,S.p)}),{click:P=>{if(!o.on)return!1;const S=v(P);if(!S)return!0;if(!o.a||o.b){o.a=S.p,o.b=null,f(),h.style.display="",h.textContent="klik = druhý bod";const k=g(S.p);h.style.left=k[0]+"px",h.style.top=k[1]+"px"}else o.b=S.p,p(o.a,o.b);return!0},key:P=>o.on&&P.key==="Escape"?(o.a?(o.a=o.b=null,f(),h.style.display="",h.textContent="klik = prvý bod"):c(!1),!0):!1,upd:()=>{if(o.a&&o.b){const P=g(o.a.clone().add(o.b).multiplyScalar(.5));h.style.left=P[0]+"px",h.style.top=P[1]+"px"}},get on(){return o.on},dispose:()=>{h.remove(),u.remove(),d.remove(),a.remove(l)}}}const wi=(n,t=0)=>(Math.round(n*10**t)/10**t).toLocaleString("sk-SK",{minimumFractionDigits:t,maximumFractionDigits:t}),uu=n=>{const t=parseFloat(String(n).replace(/\s/g,"").replace(",","."));return isFinite(t)?t:null},Kr='vector-effect="non-scaling-stroke"',Ro="#1F5FA8",Zr="#E8730C";function cx(n){if(!n||!n.poly||n.poly.length<3)return{del:!0,src:"pmr"};const t=n.poly,e=n.pl!=null||n.gap!=null,i=[(t[0][0]+t[1][0])/2,(t[0][1]+t[1][1])/2],s=[(t[3%t.length][0]+t[2][0])/2,(t[3%t.length][1]+t[2][1])/2],r=Math.round(Math.hypot(t[1][0]-t[0][0],t[1][1]-t[0][1])),a=e?n.ph||0:45,o=e&&n.gap||0,l=e?n.pl>1&&!n.tp&&a>0:!!n.sup;return{a:i,b:s,t:r,mt:(n.zt||0)-o-(l||e?a:45),zb:n.zb,pom:l,pw:e?n.pl||0:n.pw||145,ph:a||45,gap:o,poly:t,src:"pmr",tp:n.tp,sup:!!n.sup}}function Ys(n){if(!n||n.del)return{poly:[],del:!0};const t=[n.b[0]-n.a[0],n.b[1]-n.a[1]],e=Math.hypot(t[0],t[1])||1,i=[-t[1]/e*n.t/2,t[0]/e*n.t/2],s=n.poly&&!n.dirty?n.poly:[[n.a[0]-i[0],n.a[1]-i[1]],[n.a[0]+i[0],n.a[1]+i[1]],[n.b[0]+i[0],n.b[1]+i[1]],[n.b[0]-i[0],n.b[1]-i[1]]],r=n.pom?n.ph:0;return{poly:s,zb:n.zb,zt:n.mt+r+(n.gap||0),pl:n.pom?n.pw:0,ph:r,gap:n.gap||0,sup:n.pom,user:!0}}const hx=(n,t)=>t?t.map(Ys):n;function du(n){const t=n.filter(s=>!s.del),e=(s,r)=>{const a={};s.forEach(l=>{a[l]=(a[l]||0)+1});const o=Object.keys(a).sort((l,h)=>a[h]-a[l])[0];return o!=null?+o:r},i=t.filter(s=>s.pom);return{t:e(t.map(s=>s.t),300),mt:e(t.map(s=>Math.round(s.mt)),-45),zb:e(t.map(s=>s.zb).filter(s=>s!=null),-3e3),pw:e(i.map(s=>s.pw),160),ph:e(i.map(s=>s.ph),60)}}function ux(n,t,e){const i={tool:null,a:null,cur:null,sel:e.sel!=null?e.sel:-1,drag:null},s=()=>e.list(),r=()=>e.locked(),a=document.createElement("div");a.className="k2bar swbar",a.innerHTML='<button data-sw="p" title="nová stena s pomúrnicou: klik začiatok osi – klik koniec (Shift = po 15°)">Stena s pomúrnicou</button><button data-sw="b" title="nová stena bez pomúrnice">Stena bez pomúrnice</button><span class="k2m"></span>',n.appendChild(a),a.addEventListener("pointerdown",P=>P.stopPropagation());const o=a.querySelector(".k2m"),l=document.createElement("div");l.className="swpan",n.appendChild(l),l.addEventListener("pointerdown",P=>P.stopPropagation());const h=document.createElementNS("http://www.w3.org/2000/svg","g");h.setAttribute("class","sw"),t.appendChild(h);const u=()=>t.viewBox.baseVal,d=()=>{const P=t.getBoundingClientRect(),S=u();return Math.max(S.width/(P.width||1),S.height/(P.height||1))},c=P=>{const S=t.getBoundingClientRect(),k=u(),T=d(),x=(S.width*T-k.width)/2,_=(S.height*T-k.height)/2;return[k.x-x+(P.clientX-S.left)*T,-(k.y-_+(P.clientY-S.top)*T)]},f=()=>{const P=[];return s().forEach(S=>{S.del||(P.push(S.a,S.b),(Ys(S).poly||[]).forEach(k=>P.push(k)))}),P};function g(P,S,k,T){const x=9*d();let _=null;if(f().forEach(A=>{if(T&&T.includes(A))return;const C=Math.hypot(A[0]-P[0],A[1]-P[1]);C<x&&(!_||C<_.d)&&(_={p:A.slice(),d:C})}),_)return _.p;if(k&&S){const A=[P[0]-k[0],P[1]-k[1]],C=Math.hypot(...A),w=Math.round(Math.atan2(A[1],A[0])/(Math.PI/12))*Math.PI/12;return[Math.round(k[0]+Math.cos(w)*C),Math.round(k[1]+Math.sin(w)*C)]}return[Math.round(P[0]),Math.round(P[1])]}const v=P=>{if(r()){o.textContent="zamknuté – odomkni zámok vpravo hore";return}i.tool=i.tool===P?null:P,i.a=null,t.style.cursor=i.tool?"crosshair":"",a.querySelectorAll("[data-sw]").forEach(S=>S.classList.toggle("on",S.dataset.sw===i.tool)),o.textContent=i.tool?"klik = začiatok osi steny":"",M()};a.querySelectorAll("[data-sw]").forEach(P=>P.onclick=()=>v(P.dataset.sw));const m=(P,S)=>{const k=Ys(S).poly;let T=!1;for(let x=0,_=k.length-1;x<k.length;_=x++)k[x][1]>P[1]!=k[_][1]>P[1]&&P[0]<(k[_][0]-k[x][0])*(P[1]-k[x][1])/(k[_][1]-k[x][1])+k[x][0]&&(T=!T);return T},p=P=>{if(i.sel<0)return-1;const S=s()[i.sel];if(!S||S.del)return-1;const k=8*d();return Math.hypot(S.a[0]-P[0],S.a[1]-P[1])<k?0:Math.hypot(S.b[0]-P[0],S.b[1]-P[1])<k?1:-1};t.addEventListener("pointerdown",P=>{if(P.button!==0)return;const S=c(P);if(i.tool){P.stopPropagation(),P.preventDefault();const x=g(S,P.shiftKey,i.a);if(!i.a){i.a=x,o.textContent="klik = koniec osi · Esc = zrušiť",M();return}if(Math.hypot(x[0]-i.a[0],x[1]-i.a[1])<50)return;const _=du(s()),A=i.tool==="p",C={a:i.a,b:x,t:uu(l.querySelector('[data-w="t"]')&&l.querySelector('[data-w="t"]').value)||_.t,mt:_.mt,zb:_.zb,pom:A,pw:_.pw,ph:_.ph,gap:0,src:"new",dirty:!0};e.change(w=>{w.push(C),i.sel=w.length-1}),i.a=null;return}if(r())return;const k=p(S);if(k>=0){P.stopPropagation(),P.preventDefault(),i.drag={k},t.setPointerCapture(P.pointerId);return}const T=s().findIndex(x=>!x.del&&m(S,x));T>=0?(P.stopPropagation(),P.preventDefault(),i.sel=T,M(),y()):i.sel>=0&&(i.sel=-1,M(),y())},!0),t.addEventListener("click",P=>{(i.tool||!r()&&i.sel>=0)&&P.stopImmediatePropagation()},!0),t.addEventListener("pointermove",P=>{const S=c(P);if(i.drag){const k=s()[i.sel],T=i.drag.k?k.a:k.b,x=g(S,P.shiftKey,T,[k.a,k.b]);i.drag.k?k.b=x:k.a=x,k.dirty=!0,i.drag.moved=!0,o.textContent="dĺžka osi "+wi(Math.hypot(k.b[0]-k.a[0],k.b[1]-k.a[1]))+" mm",M();return}i.tool&&(i.cur=g(S,P.shiftKey,i.a),M())}),t.addEventListener("pointerup",()=>{if(i.drag){const P=i.drag.moved;i.drag=null,P&&e.change(()=>{})}});const E=P=>{if(!t.isConnected){removeEventListener("keydown",E);return}if(!/INPUT|SELECT|TEXTAREA/.test(document.activeElement&&document.activeElement.tagName)){if(P.key==="Escape")i.a?i.a=null:i.tool?v(i.tool):i.sel>=0&&(i.sel=-1,y()),M();else if(P.key==="Delete"&&i.sel>=0&&!r()){const S=i.sel;i.sel=-1,e.change(k=>{k[S]={del:!0,src:k[S].src}}),P.preventDefault()}}};addEventListener("keydown",E);function y(){const P=i.sel>=0?s()[i.sel]:null;if(!P||P.del||r()){l.style.display="none";return}l.style.display="",l.innerHTML=`<div class="sw-h">Stena ${i.sel+1}${P.src==="pmr"?" (z Pamiru)":" (nová)"}</div>
      <label>Hrúbka (mm) <input data-w="t" value="${wi(P.t)}"></label><label>Vrch muriva (m) <input data-w="mt" value="${wi(P.mt/1e3,3)}"></label><label>Spodok (m) <input data-w="zb" value="${P.zb!=null?wi(P.zb/1e3,3):""}"></label>
      <label class="ck"><input type="checkbox" data-w="pom"${P.pom?" checked":""}> pomúrnica</label>${P.pom?`<label>Pomúrnica b × h (mm) <span class="ted-2"><input data-w="pw" value="${wi(P.pw)}"> × <input data-w="ph" value="${wi(P.ph)}"></span></label>`:""}
      <div class="sw-i">dĺžka osi ${wi(Math.hypot(P.b[0]-P.a[0],P.b[1]-P.a[1]))} mm · konce sa ťahajú myšou</div><button data-w="del">Zmazať stenu</button>`,l.querySelectorAll("input[data-w]").forEach(S=>S.onchange=()=>{const k=S.dataset.w;e.change(T=>{const x=T[i.sel];if(k==="pom")x.pom=S.checked;else{const _=uu(S.value);if(_==null)return;x[k]=k==="mt"||k==="zb"?Math.round(_*1e3):_}x.dirty=!0})}),l.querySelector('[data-w="del"]').onclick=()=>{const S=i.sel;i.sel=-1,e.change(k=>{k[S]={del:!0,src:k[S].src}})}}function M(){const P=d(),S=[];if(i.sel>=0&&!r()){const k=s()[i.sel];if(k&&!k.del){const T=Ys(k).poly;S.push(`<polygon points="${T.map(_=>_[0].toFixed(1)+","+(-_[1]).toFixed(1)).join(" ")}" fill="${Ro}" fill-opacity=".12" stroke="${Ro}" stroke-width="1.6" ${Kr}/>`);const x=4.5*P;[k.a,k.b].forEach(_=>S.push(`<rect x="${(_[0]-x).toFixed(1)}" y="${(-_[1]-x).toFixed(1)}" width="${(2*x).toFixed(1)}" height="${(2*x).toFixed(1)}" fill="#fff" stroke="${i.drag?Zr:Ro}" stroke-width="1.2" ${Kr}/>`))}}if(i.tool&&i.a&&i.cur){const k=du(s()),T={a:i.a,b:i.cur,t:k.t,dirty:!0},x=Ys(T).poly;S.push(`<polygon points="${x.map(_=>_[0].toFixed(1)+","+(-_[1]).toFixed(1)).join(" ")}" fill="${Zr}" fill-opacity=".15" stroke="${Zr}" stroke-width="1.2" ${Kr}/>`)}if(i.tool&&i.cur){const k=4.5*P;S.push(`<rect x="${(i.cur[0]-k).toFixed(1)}" y="${(-i.cur[1]-k).toFixed(1)}" width="${(2*k).toFixed(1)}" height="${(2*k).toFixed(1)}" fill="none" stroke="${Zr}" stroke-width="1" ${Kr}/>`)}h.innerHTML=S.join("")}return t.addEventListener("wheel",()=>requestAnimationFrame(M)),e.tool&&v(e.tool),M(),y(),{get tool(){return i.tool},get sel(){return i.sel},draw:M}}const li=(n,t)=>[n[0]-t[0],n[1]-t[1],(n[2]||0)-(t[2]||0)],Vn=(n,t)=>n[0]*t[0]+n[1]*t[1],dx=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],fu=n=>{const t=Math.hypot(...n)||1;return n.map(e=>e/t)};function cc(n){return(n.pmr.layout.walls||[]).map((t,e)=>{if(!t.poly||t.poly.length<4)return null;const i=t.pl!=null||t.gap!=null;if(!(i?t.pl>1&&!t.tp&&(t.ph||0)>0:t.sup))return null;const s=t.poly,r=[(s[0][0]+s[1][0])/2,(s[0][1]+s[1][1])/2],a=[(s[3][0]+s[2][0])/2,(s[3][1]+s[2][1])/2];return{i:e,A:r,B:a,hw:(i?t.pl:t.pw||145)/2,top:(t.zt||0)-(i&&t.gap||0),ph:i?t.ph:45}}).filter(Boolean)}const pu=(n,t)=>{const e=n.members.filter(s=>/Doln/.test(s.kind||"")),i=e.length?Ts(e,t):null;return i?i[1]-i[0]:120},la=new WeakMap,fx=n=>{la.delete(n)},mu=new WeakMap;function px(n,t){if(!n.mx&&!n.trEd)return t;let e=mu.get(n);if(e)return e;const i=n.members.flatMap(s=>s.poly||[]);return e={members:n.members,box:i.length?[Math.min(...i.map(s=>s[0])),Math.min(...i.map(s=>s[1])),Math.max(...i.map(s=>s[0])),Math.max(...i.map(s=>s[1]))]:t.box,brace:t.brace},mu.set(n,e),e}function hc(n){if(la.has(n))return la.get(n);const t=[],e=cc(n),i=n.sol.map((a,o)=>({S:a,k:o,F:n.byMark[a.tm]&&px(a,n.byMark[a.tm])})).filter(a=>a.F&&!a.S.lie&&Math.abs(a.S.s||0)<1e-6&&Math.hypot(a.S.u[0],a.S.u[1])>.5),s=(a,o)=>{const l=[0,0,1],h=fu(dx(l,a));return{at:o,X:a,Y:h,Z:l}};i.forEach(({S:a,k:o,F:l})=>{if(l.brace||l.members.length<2)return;const h=a.c||1;e.forEach(u=>{const d=li(u.B,u.A),c=Math.hypot(d[0],d[1]);if(c<1)return;const f=[d[0]/c,d[1]/c],g=a.u[0]*f[1]-a.u[1]*f[0];if(Math.abs(g)<.05)return;const v=li(u.A,a.P0),m=(v[0]*f[1]-v[1]*f[0])/g,p=(v[0]*a.u[1]-v[1]*a.u[0])/g;if(p<-u.hw||p>c+u.hw)return;const E=m/h;if(E<l.box[0]-40||E>l.box[2]+40)return;const y=Ts(l.members,Math.min(l.box[2]-1,Math.max(l.box[0]+1,E)));if(!y||Math.abs(a.z+y[0]-u.top)>120)return;const M=[a.P0[0]+a.u[0]*m,a.P0[1]+a.u[1]*m,u.top],P=s([a.u[0],a.u[1],0],M),S=E-l.box[0]<600||l.box[2]-E<600;let k=a.w2;if(a.mx){const{o:T,ex:x,ey:_,ez:A}=a.mx,C=[];if(a.members.forEach(w=>w.V.forEach(L=>{const R=[0,1,2].map(O=>T[O]+L[0]*x[O]+L[1]*_[O]+L[2]*A[O]),b=li(R,M);Math.abs(Vn(b,P.X))<u.hw+30&&b[2]<400&&C.push(Vn(b,P.Y))})),C.length){const w=Math.min(...C),L=Math.max(...C);k=(L-w)/2;const R=(w+L)/2;Math.abs(R)>.5&&(M[0]+=P.Y[0]*R,M[1]+=P.Y[1]*R)}}t.push(Object.assign(P,{key:`ul:${o}:${u.i}`,kd:"ul",k:o,tm:a.tm,w2:k,hB:pu(l,E),hw:u.hw,he:Math.abs(Vn(a.u,f))<.3?"k":"s",end:S}))})});const r={};return t.filter(a=>a.kd==="ul").forEach(a=>{const o=a.key.split(":")[2];(r[o]=r[o]||[]).push(a)}),Object.values(r).forEach(a=>{const o=e.find(c=>c.i===+a[0].key.split(":")[2]);if(!o)return;const l=li(o.B,o.A),h=Math.hypot(l[0],l[1])||1,u=[l[0]/h,l[1]/h],d=a.map(c=>({c,s:Vn(li(c.at,o.A),u)})).sort((c,f)=>c.s-f.s);d.forEach((c,f)=>{const g=d[f+1],v=d[f-1];Vn(c.c.Y,u)>=0;const m=2*(c.c.w2||22)+60;let p=g&&g.s-c.s>m?(g.s-c.s)/2:v&&c.s-v.s>m?-(c.s-v.s)/2:(h/2>c.s?1:-1)*500;Math.abs(p)>900&&(p=Math.sign(p)*500);const E=80,y=h-80;let M=c.s+p;if(M<E||M>y){const P=c.s-p;M=P>=E&&P<=y?P:Math.min(y,Math.max(E,M))}c.c.mid=Math.round(M-c.s),c.c.E=[u[0],u[1],0]})}),i.forEach(({S:a,k:o,F:l})=>{const h=a.c||1;[0,1].forEach(u=>{const d=u?l.box[2]:l.box[0],c=[a.P0[0]+a.u[0]*d*h,a.P0[1]+a.u[1]*d*h];i.forEach(f=>{if(f.k===o||Math.abs(Vn(f.S.u,a.u))>.97)return;const g=f.S,v=li(c,g.P0),m=Vn(v,g.n),p=Vn(v,g.u)/(g.c||1);if(Math.abs(m)>g.w2+40||p<f.F.box[0]-20||p>f.F.box[2]+20)return;const E=Ts(l.members,u?d-30:d+30);if(!E)return;const y=[c[0],c[1],a.z+E[0]],M=u?[a.u[0],a.u[1],0]:[-a.u[0],-a.u[1],0];t.push(Object.assign(s(M,y),{key:`vv:${o}:${u}:${f.k}`,kd:"vv",k:o,tm:a.tm,host:f.S.tm,w2:a.w2,hB:pu(l,u?d-30:d+30),hw:g.w2,end:!0}))})})}),(n.pmr.layout.braces||[]).forEach((a,o)=>{const l=li(a.b,a.a),h=lc(n,a);i.forEach(({S:u,k:d,F:c})=>{if(c.brace)return;const f=l[0]*u.n[0]+l[1]*u.n[1];if(Math.abs(f)<1e-6)return;const g=((u.P0[0]-a.a[0])*u.n[0]+(u.P0[1]-a.a[1])*u.n[1])/f;if(g<-.01||g>1.01)return;const v=[a.a[0]+l[0]*g,a.a[1]+l[1]*g,a.a[2]+l[2]*g],m=Vn(li(v,u.P0),u.u)/(u.c||1);m<c.box[0]-30||m>c.box[2]+30||t.push(Object.assign(s([u.u[0],u.u[1],0],v),{key:`zv:${o}:${d}`,kd:"zv",k:d,tm:u.tm,bk:h,w2:u.w2,hB:Math.min(a.w,a.h),hw:Math.max(a.w,a.h)/2,bd:fu(l)}))})}),la.set(n,t),t}const ls=n=>n.kd==="ul"?`ul|${n.tm}|${n.end?"e":"m"}|${n.he}`:n.kd==="vv"?`vv|${n.tm}|${n.host}`:`zv|${n.tm}|${n.bk}`,$s={polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4},Ma={zinc:()=>new We(Object.assign({color:12831697,metalness:.65,roughness:.35},$s)),steel:()=>new We(Object.assign({color:7305343,metalness:.6,roughness:.4},$s)),nail:()=>new We(Object.assign({color:10134441,metalness:.5,roughness:.45},$s)),hl:()=>new We(Object.assign({color:15233804,metalness:.3,roughness:.45,emissive:4200448},$s)),bad:()=>new We(Object.assign({color:12986408,metalness:.2,roughness:.5},$s))};function mx(n,t){const e={},i={};(n.list||[]).forEach(l=>{if(l.pr){l.sub||(i[l.pr]=(i[l.pr]||0)+1,(l.acc||[]).forEach(h=>{i[h.pr]=(i[h.pr]||0)+(h.n||1)}));return}e[l.t]=(e[l.t]||0)+(l.n||1)});const s=Object.entries(e).map(([l,h])=>({t:l,n:h,ty:t.ty[l]})).sort((l,h)=>l.t.localeCompare(h.t,"sk",{numeric:!0})),r={};s.forEach(l=>(l.ty?l.ty.it:[]).forEach(h=>{const u=t.pr[h.pr];u&&(r[h.pr]=r[h.pr]||{p:u,n:0},r[h.pr].n+=h.n*l.n)})),Object.entries(i).forEach(([l,h])=>{const u=t.pr[l];u&&(r[l]=r[l]||{p:u,n:0},r[l].n+=h)});const a=Object.values(r).sort((l,h)=>l.p.g.localeCompare(h.p.g)||l.p.sk.localeCompare(h.p.sk,"sk",{numeric:!0})),o=a.filter(l=>/konvex/i.test(l.p.sk)).reduce((l,h)=>l+h.n,0);return{mont:s,loose:Object.entries(i).map(([l,h])=>({p:t.pr[l],id:l,n:h})).filter(l=>l.p),rows:a,plyn:o?Math.ceil(o/1250):0,konv:o}}const Vt=(n,t,e,i,s,r={})=>Object.assign({id:n,sk:t,hu:e,g:i,k:s},r),gx=(n,t)=>Vt("THT"+n+"-"+t,`THT Ø${n},0-${t}`,`Tányérfejű facsavar Ø${n},0-${t}`,"sp","tht",{d:n,l:t}),Od=[Vt("KONVEX4-40","Konvex Ø4,0-40","Bordásszeg Ø4,0-40","sp","klin",{d:4,l:40}),...[[6,80],[6,100],[6,120],[6,180],[8,80],[8,100],[8,120],[8,140],[8,160],[8,180],[8,200],[8,240],[8,260],[8,280],[8,300],[8,320],[8,360],[8,400]].map(([n,t])=>gx(n,t)),Vt("VGZ7-180","VGZ Ø7,0-180","VGZ Ø7,0-180","sp","tht",{d:7,l:180}),Vt("KOTVA10-180","Kotva M10-180","Alapcsavar M10-180","sp","kotva",{d:10,l:180}),Vt("KOTVA12-180","Kotva M12-180","Alapcsavar M12-180","sp","kotva",{d:12,l:180}),Vt("KOTVA12-180CH","Kotva M12-180 chemická","Alapcsavar M12-180 kémiai","sp","kotva",{d:12,l:180}),Vt("KOTVA12-280","Kotva M12-280","Alapcsavar M12-280","sp","kotva",{d:12,l:280}),Vt("KOTVA10-120","Kotva M10-120","Alapcsavar M10-120","sp","kotva",{d:10,l:120}),Vt("KOTVA10-120CHS","Kotva M10-120 chem. so sitkom","Alapcsavar M10-120 kémiai kosárral","sp","kotva",{d:10,l:120}),Vt("KOTVA10-120CH","Kotva M10-120 chemická","Alapcsavar M10-120 kémiai","sp","kotva",{d:10,l:120}),Vt("KOTVA16-125","Kotva M16-125","Alapcsavar M16-125","sp","kotva",{d:16,l:125}),Vt("KOTVA16-200","Kotva M16-200","Alapcsavar M16-200","sp","kotva",{d:16,l:200}),Vt("TYC12-1M","Závitová tyč M12-1m","Menetes szár M12 dl.1 m","sp","tyc",{d:12,l:1e3}),Vt("HMOZ12","Mosadzná rozperná kotva M12","Sárgaréz dübel M12","sp","hmoz",{d:12,l:50}),Vt("CHEM","Chemické lepidlo","Vegyi rögzítés","sp","chem"),Vt("MSKR12","Metrická skrutka M12","Metrikus csavar M12","sp","skr",{d:12,l:120}),Vt("MSKR12-80","Metrická skrutka M12-80","Metrikus csavar M12-80","sp","skr",{d:12,l:80}),Vt("MSKR12-120","Metrická skrutka M12-120","Metrikus csavar M12-120","sp","skr",{d:12,l:120}),Vt("MSKR10-120","Metrická skrutka M10-120","Metrikus csavar M10-120","sp","skr",{d:10,l:120}),Vt("MSKR10-160","Metrická skrutka M10-160","Metrikus csavar M10-160","sp","skr",{d:10,l:160}),Vt("MSKR10-180","Metrická skrutka M10-180","Metrikus csavar M10-180","sp","skr",{d:10,l:180}),Vt("RAMHM12","Rámová hmoždienka M12 so šesťhrannou hlavou","Keretdübel M12 hatlapfejű","sp","hmoz",{d:12,l:120}),Vt("UHOL05-21","Malý uhoľník 05_21","Sarokösszekötő (kicsi)","kov","uhol",{a:70,b:70,w:55,t:2}),Vt("UHOL05-22","Stredný uhoľník 05_22","Sarokösszekötő (közepes)","kov","uhol",{a:90,b:90,w:65,t:2.5}),Vt("UHOL05-23","Veľký uhoľník 05_23","Sarokösszekötő (nagy)","kov","uhol",{a:105,b:105,w:90,t:3}),Vt("SPOJKA05-31","Krokvová spojka 05_31","Szarufa csatlakozó 05_31","kov","spojka",{a:170,b:35,w:35,t:2}),Vt("PAS40","Zavetrovací pás 40mm dl.0,3m","Merevítő szalag 40mm hossz-0,3m","kov","pas",{w:40,l:300,t:2}),Vt("STRM50-135","Strmeň 50x135","Gerendapapucs 50x135","kov","strm",{w:50,h:135,t:2}),Vt("STRM60-120","Strmeň 60x120","Gerendapapucs 60x120","kov","strm",{w:60,h:120,t:2}),Vt("STRM100-135","Strmeň 100x135","Gerendapapucs 100x135","kov","strm",{w:100,h:135,t:2}),Vt("STRMV140-140","Strmeň vonkajší 140x140","Külső gerendapapucs 140x140","kov","strm",{w:140,h:140,t:2.5}),Vt("STRML140-140","Strmeň ľavý 140x140","Balos gerendapapucs 140x140","kov","strm",{w:140,h:140,t:2.5}),Vt("STRMP140-140","Strmeň pravý 140x140","Jobbos gerendapapucs 140x140","kov","strm",{w:140,h:140,t:2.5}),Vt("STRMV-MAX","Strmeň vonkajší najväčší","Gerendapapucs - legnagyobb külső","kov","strm",{w:160,h:200,t:3}),Vt("STRMI-MAX","Strmeň vnútorný najväčší","Gerendapapucs - legnagyobb belső","kov","strm",{w:160,h:200,t:3}),Vt("STRMI140-200","Strmeň vnútorný 140x200","Belső gerendapapucs 140x200","kov","strm",{w:140,h:200,t:2.5}),Vt("STRML140-200","Strmeň ľavý 140x200","Balos gerendapapucs 140x200","kov","strm",{w:140,h:200,t:2.5}),Vt("STRMP140-200","Strmeň pravý 140x200","Jobbos gerendapapucs 140x200","kov","strm",{w:140,h:200,t:2.5}),Vt("PLAT100-8","Oceľová platňa 100×100×8","Acéllemez 100×100×8","kov","plat",{w:100,h:100,t:8}),Vt("PLAT120-10","Oceľová platňa 120×120×10","Acéllemez 120×120×10","kov","plat",{w:120,h:120,t:10}),Vt("PLAT140-10","Oceľová platňa 140×140×10","Acéllemez 140×140×10","kov","plat",{w:140,h:140,t:10}),Vt("PATKA","Pätka stĺpa","Oszloptalp","kov","patka",{w:140,h:150,t:4}),Vt("ZAVES350","Atyp. záves 350mm","Atipikus gerendapapucs 350mm","kov","strm",{w:50,h:350,t:3}),Vt("ZAVES350M","Atyp. záves modifikovaný 350mm","Atipikus gerendapapucs módosított 350mm","kov","strm",{w:50,h:350,t:3}),Vt("BKP135","Uholník BKP 135mm","Szögvas BKP 135mm","kov","uhol",{a:135,b:135,w:60,t:3}),...[8,10,12,14,16,18,20,22,24,27,30].flatMap(n=>[Vt("MAT"+n,"Matica M"+n,"Hatlapú anya M"+n,"dop","mat",{d:n}),Vt("PODV"+n,"Veľká podložka M"+n,"Nagy alátét M"+n,"dop","pod",{d:n,w:n*3.7}),Vt("PODM"+n,"Malá podložka M"+n,"Kis alátét M"+n,"dop","pod",{d:n,w:n*2.1})])],Il=[["A","Kotvenie"],["B","THT skrutky"],["C","Zavetrovací pás"],["D","Uhoľníky"],["E","Krokvová spojka"],["F","Zavetrovací väzník"],["G","Čiapka"],["H","Detail"],["I","Výnimočné"]],Bl={ul:"väzník na pomúrnici",vv:"väzník na väzníku",zv:"zavetrenie na väzníku","*":"kdekoľvek"},jt=(n,t,e,i)=>({id:n,g:n[0],kd:t,it:e.map(([s,r])=>({pr:s,n:r})),sk:i||""}),Tn=[jt("A01","ul",[["KOTVA12-180",1],["PODV12",1]],"kotva pomúrnice"),jt("A02","ul",[["TYC12-1M",1],["PODV12",1],["MAT12",1],["HMOZ12",1]],"závitová tyč + rozperná kotva"),jt("A03","ul",[["TYC12-1M",1],["PODV12",1],["MAT12",1],["CHEM",1]],"závitová tyč + chemická kotva"),jt("B01","ul",[["THT6-100",2]],"THT do pomúrnice"),jt("B02","ul",[["THT8-120",2]],"THT do pomúrnice"),jt("B03","ul",[["THT6-100",4]],"THT do pomúrnice"),jt("B04","ul",[["THT6-120",2]],"THT do pomúrnice"),jt("C01","ul",[["KONVEX4-40",16],["PAS40",2]],"zavetrovací pás obojstranne"),jt("C02","ul",[["KONVEX4-40",8],["PAS40",1]],"zavetrovací pás jednostranne"),jt("D01","ul",[["KONVEX4-40",16],["UHOL05-21",2]],"2 uhoľníky"),jt("D02","vv",[["KONVEX4-40",16],["UHOL05-21",2]],"2 uhoľníky"),jt("D03","ul",[["KONVEX4-40",32],["UHOL05-21",4]],"4 uhoľníky"),jt("D04","ul",[["KONVEX4-40",8],["UHOL05-21",1]],"1 uhoľník"),jt("D05","vv",[["KONVEX4-40",8],["UHOL05-21",1]],"1 uhoľník"),jt("D06","vv",[["KONVEX4-40",16],["UHOL05-21",2]],"2 uhoľníky"),jt("E01","ul",[["KONVEX4-40",8],["SPOJKA05-31",1]],"krokvová spojka"),jt("E02","ul",[["KONVEX4-40",16],["SPOJKA05-31",2]],"2 krokvové spojky"),jt("F01","zv",[["THT6-120",7]],"zavetrovací väzník bez OSB"),jt("F02","zv",[["THT6-120",7]],"zavetrovací väzník bez OSB"),jt("F03","zv",[["THT6-120",7]],"zavetrovací väzník bez OSB"),jt("F04","zv",[["THT6-180",7]],"zavetrovací väzník s OSB"),jt("F05","zv",[["THT6-180",7]],"zavetrovací väzník s OSB"),jt("F06","zv",[["THT6-180",7]],"zavetrovací väzník s OSB"),jt("F07","zv",[["THT6-120",1]],"zavetrenie – 1 THT"),jt("F08","zv",[["THT6-180",1]],"zavetrenie – 1 THT cez OSB"),jt("G01","vv",[["THT8-160",2]],"čiapka"),jt("G02","vv",[["THT8-120",2]],"čiapka"),jt("G03","vv",[["KONVEX4-40",8],["UHOL05-21",1]],"čiapka s uhoľníkom"),jt("H01","*",[["KONVEX4-40",2],["STRMV140-140",1]],"strmeň 140×140"),jt("H02","*",[["KONVEX4-40",2],["STRM50-135",1]],"strmeň 50×135"),jt("H03","*",[["KOTVA10-120",4],["PODM10",8],["PATKA",2]],"pätky stĺpa"),jt("H04","*",[["THT8-100",1]],"THT"),jt("H05","*",[["THT8-400",2]],"dlhé THT"),jt("H06","*",[["KOTVA10-120CHS",2],["PODV10",2],["STRMV140-140",1]],"strmeň na chemických kotvách"),jt("H07","*",[["KOTVA10-120CHS",2],["PODV10",2],["STRMV-MAX",1]],"veľký strmeň na kotvách"),jt("H08","*",[["STRMI-MAX",1]],"vnútorný strmeň"),jt("I01","*",[["THT8-100",1]],""),jt("I02","*",[["THT8-260",1]],""),jt("I08","*",[["KOTVA12-180",1],["PODV12",1]],""),jt("I09","*",[["MSKR10-120",4],["STRM50-135",1],["PODV10",4],["MAT10",4]],"strmeň na skrutkách")],gu=n=>n.it.map(t=>t.pr+"×"+t.n).sort().join("+"),Fd={};{const n={};for(let t=Tn.length-1;t>=0;t--){const e=Tn[t];e.kd="*";const i=gu(e),s=Tn.findIndex(r=>gu(r)===i);s!==t&&(Fd[e.id]=Tn[s].id,n[Tn[s].id]=1,Tn.splice(t,1))}}Tn.forEach(n=>{const t=n.it.find(i=>/^UHOL|^SPOJKA/.test(i.pr)),e=n.it.find(i=>/^KONVEX/.test(i.pr));t&&e&&(n.sk=`${t.n} ${t.n===1?/^UHOL/.test(t.pr)?"uhoľník":"krokvová spojka":t.n<5?/^UHOL/.test(t.pr)?"uhoľníky":"krokvové spojky":/^UHOL/.test(t.pr)?"uhoľníkov":"krokvových spojok"} · ${e.n} konvex (${Array(t.n).fill(e.n/t.n/2+"-"+e.n/t.n/2).join(" / ")})`)});const vu=n=>Fd[n]||n,zd={A:"#7B3FA0",B:"#1F5FA8",C:"#2E7D4F",D:"#C62828",E:"#B8860B",F:"#00838F",G:"#6D4C41",H:"#D84315",I:"#455A64"};function Id(n,t,e,i,s){s=s||zd[n]||"#333";const r=o=>`stroke="${s}" stroke-width="${o||1.2}" fill="none" vector-effect="non-scaling-stroke"`,a=o=>o.toFixed(1);switch(n){case"A":return`<rect x="${a(t-i)}" y="${a(e-i)}" width="${a(2*i)}" height="${a(2*i)}" ${r()}/><line x1="${a(t-i)}" y1="${a(e-i)}" x2="${a(t+i)}" y2="${a(e+i)}" ${r()}/><line x1="${a(t-i)}" y1="${a(e+i)}" x2="${a(t+i)}" y2="${a(e-i)}" ${r()}/>`;case"B":return`<line x1="${a(t-i)}" y1="${a(e-i)}" x2="${a(t+i)}" y2="${a(e+i)}" ${r(1.6)}/><line x1="${a(t-i)}" y1="${a(e+i)}" x2="${a(t+i)}" y2="${a(e-i)}" ${r(1.6)}/>`;case"C":return`<polygon points="${a(t)},${a(e-i)} ${a(t+i)},${a(e+i*.8)} ${a(t-i)},${a(e+i*.8)}" ${r()}/>`;case"D":return`<path d="M${a(t-i)} ${a(e-i)}V${a(e+i)}H${a(t+i)}" ${r(1.6)}/>`;case"E":return`<polygon points="${a(t)},${a(e-i)} ${a(t+i)},${a(e)} ${a(t)},${a(e+i)} ${a(t-i)},${a(e)}" ${r()}/>`;case"F":return`<circle cx="${a(t)}" cy="${a(e)}" r="${a(i)}" ${r()}/><line x1="${a(t-i)}" y1="${a(e)}" x2="${a(t+i)}" y2="${a(e)}" ${r()}/>`;case"G":return`<path d="M${a(t-i)} ${a(e+i*.6)}L${a(t)} ${a(e-i)}L${a(t+i)} ${a(e+i*.6)}" ${r(1.6)}/>`;case"H":return`<polygon points="${[0,1,2,3,4].map(o=>{const l=-Math.PI/2+o*4*Math.PI/5;return a(t+i*Math.cos(l))+","+a(e+i*Math.sin(l))}).join(" ")}" ${r()}/>`;default:return`<circle cx="${a(t)}" cy="${a(e)}" r="${a(i)}" ${r()}/><circle cx="${a(t)}" cy="${a(e)}" r="${a(i*.4)}" fill="${s}"/>`}}const ba=n=>JSON.parse(JSON.stringify(n)),pr=()=>{const n=Cu();return n.spj||(n.spj={pr:{},ty:{}}),n.spj.pr=n.spj.pr||{},n.spj.ty=n.spj.ty||{},n.spj};function Kn(){const n=(Cu()||{}).spj||{},t={},e={};return Od.forEach(i=>{t[i.id]=ba(i)}),Tn.forEach(i=>{e[i.id]=ba(i)}),Object.entries(n.pr||{}).forEach(([i,s])=>{s===null?delete t[i]:t[i]=Object.assign(t[i]||{id:i},s,{own:!0})}),Object.entries(n.ty||{}).forEach(([i,s])=>{s===null?delete e[i]:e[i]=Object.assign(e[i]||{id:i,g:i[0]||"I",kd:"*",it:[],sk:""},s,{own:!0})}),{pr:t,ty:e}}const Vl=n=>Object.values(n.ty).sort((t,e)=>t.id.localeCompare(e.id,"sk",{numeric:!0}));function Bd(n){const t=pr(),e=ba(n);delete e.own,t.ty[n.id]=e,ur()}function vx(n){const t=pr();Tn.some(e=>e.id===n)?t.ty[n]=null:delete t.ty[n],ur()}function _x(n){const t=pr(),e=ba(n);delete e.own,t.pr[n.id]=e,ur()}function xx(n){const t=pr();Od.some(e=>e.id===n)?t.pr[n]=null:delete t.pr[n],ur()}function yx(n){const t=pr();delete t.ty[n],ur()}const Mx=n=>Tn.some(t=>t.id===n),_u=[["tht","THT skrutka"],["klin","klinec / konvex"],["skr","metrická skrutka"],["kotva","kotva"],["tyc","závitová tyč"],["hmoz","hmoždinka / rozperná kotva"],["chem","chemické lepidlo"],["mat","matica"],["pod","podložka"],["plat","oceľová platňa"],["uhol","uhoľník"],["spojka","krokvová spojka"],["pas","pás"],["strm","strmeň / záves"],["patka","pätka stĺpa"],["ine","iné"]],Hl=[["sp","Spojovací materiál"],["kov","Kovanie"],["dop","Doplnky"]];function bx(n,t,e,i){if(i&&i.holes&&Math.abs((i.a||t)-t)<.5)return i.holes.map(l=>l.slice());const s=[],r=n>=80?13:11,a=Math.round(t*.6);s.push([0,a,r]);const o=n>=60?[n/2-9,n/2-21]:[n/2-8];for(let l=14;l<=t-8;l+=12)o.forEach(h=>[-1,1].forEach(u=>{const d=u*h;Math.hypot(d,l-a)>r/2+6&&s.push([d,l,5])}));return s}const Ex=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],Ea=n=>{const t=Math.hypot(...n)||1;return n.map(e=>e/t)},ko=(n,t)=>n[0]*t[0]+n[1]*t[1]+n[2]*t[2],Sx=new Set(["pod","mat","plat","chem"]),uc=new Set(["tht","skr","klin","kotva","tyc","hmoz"]);function Vd(n,t={},e=null){const i=[],s=n.k,r=n.d||6,a=n.l||100,o=(d,c,f,g=12)=>{const v=new sc(d,d,Math.max(.3,f-c),g);return v.rotateX(Math.PI/2),v.translate(0,0,(c+f)/2),v},l=(d,c,f,g,v,m)=>{const p=new En(Math.max(.3,c-d),Math.max(.3,g-f),Math.max(.3,m-v));return p.translate((d+c)/2,(f+g)/2,(v+m)/2),p};let h=0;const u=(t.acc||[]).map(d=>({a:d,p:e&&e.pr[d.pr]})).filter(d=>d.p);if(uc.has(s))if(u.forEach(({a:d,p:c})=>{for(let f=0;f<Math.max(1,Math.min(4,d.n||1));f++)if(c.k==="plat"){const g=c.w||100,v=c.h||g,m=c.t||8;i.push({g:l(-g/2,g/2,-v/2,v/2,h-m,h),m:"steel"}),h-=m}else if(c.k==="pod"){const g=Math.max(2,(c.d||r)*.25);i.push({g:o((c.w||r*3)/2,h-g,h,18),m:"zinc"}),h-=g}else if(c.k==="mat"){const g=(c.d||r)*.8;i.push({g:o((c.d||r)*.92,h-g,h,6),m:"steel"}),h-=g}}),s==="tht")i.push({g:o(r/2,0,a-1),m:"steel"}),i.push({g:o(r*.35,a-1,a,6),m:"steel"}),i.push({g:o(r*1.25,h-2.2,h,18),m:"steel"});else if(s==="klin")i.push({g:o(r/2,0,a),m:"steel"}),i.push({g:o(r*1.15,h-1.2,h,12),m:"steel"});else if(s==="skr")i.push({g:o(r/2,h,a),m:"steel"}),i.push({g:o(r*.95,h-r*.65,h,6),m:"steel"});else{const d=s==="tyc"?Math.min(a,400):a,c=s==="hmoz"?0:r*.6;i.push({g:o(r/2,h-c,d),m:"steel"}),s==="kotva"&&!u.some(f=>f.p.k==="mat")&&i.push({g:o(r*.92,h-r*.8,h,6),m:"steel"})}else if(s==="uhol"||s==="spojka"){const d=n.a||70,c=n.b||70,f=n.w||55,g=n.t||2;i.push({g:l(-f/2,f/2,0,d,-g,0),m:"zinc"}),i.push({g:l(-f/2,f/2,0,g,-c,0),m:"zinc"});const v=t.kl!=null?t.kl:4,m=e&&Object.values(e.pr).find(p=>p.k==="klin")||{d:4,l:40};if(v>0){const p=bx(f,d,15,s==="uhol"&&Math.abs(d-70)<1?{a:70,holes:[[-15,64,5],[15,64,5],[-20,46,5],[20,46,5],[-10,37.5,5],[10,37.5,5],[-20,28,5],[20,28,5],[-20,10,5],[20,10,5]]}:null).filter(y=>y[2]<=6),E=(y,M)=>y.slice().sort((P,S)=>P[1]-S[1]).filter((P,S,k)=>S%Math.max(1,Math.floor(k.length/M))===0).slice(0,M);E(p,v).forEach(([y,M])=>{i.push({g:o(m.d/2,0,m.l,8).translate(y,M,0),m:"nail"}),i.push({g:o(m.d*1.1,-g-1,-g,8).translate(y,M,0),m:"nail"})}),E(p,v).forEach(([y,M])=>{const P=o(m.d/2,0,m.l,8);P.rotateX(Math.PI/2),P.translate(y,-.01,-Math.min(c-6,M)),i.push({g:P,m:"nail"})})}}else if(s==="pas"){const d=n.w||40,c=n.t||2;i.push({g:l(-d/2,d/2,0,t.len||a,-c,0),m:"zinc"})}else if(s==="strm"){const d=n.w||50,c=n.h||135,f=n.t||2;i.push({g:l(-d/2-f,-d/2,0,c,-60,0),m:"zinc"}),i.push({g:l(d/2,d/2+f,0,c,-60,0),m:"zinc"}),i.push({g:l(-d/2-f,d/2+f,-f,0,-60,0),m:"zinc"})}else if(s==="patka"){const d=n.w||140,c=n.t||4;i.push({g:l(-d/2,d/2,-d/2,d/2,-c,0),m:"steel"}),i.push({g:o(10,0,n.h||150,12),m:"steel"})}else if(s==="plat"){const d=n.w||100,c=n.h||d,f=n.t||8;i.push({g:l(-d/2,d/2,-c/2,c/2,-f,0),m:"steel"})}else i.push({g:l(-5,5,-5,5,-5,0),m:"zinc"});return i}function Hd(n,t,e,i){e=Ea(e),i=Ea(i);const s=Ex(i,e),r=new he().makeBasis(new J(...s),new J(...i),new J(...e));r.setPosition(t[0],t[1],t[2]);const a=new he().makeScale(.001,.001,.001).multiply(r);return n.forEach(o=>o.g.applyMatrix4(a)),n}const $d=(n,t,e)=>n==="h+"?t.hw||0:n==="h-"?-(t.hw||0):n==="w+"?t.w2||22.5:n==="w-"?-(t.w2||22.5):n==="b"?t.hB||120:n==="m"?t.mid!=null?t.mid:(t.w2||22.5)+150:0;function Gd(n,t){const e=(n.rf||[])[1]==="m"&&t.E&&t.mid!=null,i=[0,1,2].map(a=>e&&a===1?n.p[a]||0:$d((n.rf||[])[a],t)+(n.p[a]||0)),s=a=>[0,1,2].map(o=>t.X[o]*a[0]+t.Y[o]*a[1]+t.Z[o]*a[2]);return{P:[0,1,2].map(a=>t.at[a]+t.X[a]*i[0]+t.Y[a]*i[1]+t.Z[a]*i[2]+(e?t.E[a]*t.mid:0)),D:s(n.d),R:s(n.r),p:i}}function wx(n,t,e,i,s){const r=[n[0]-i.at[0],n[1]-i.at[1],n[2]-i.at[2]],a=c=>[ko(c,i.X),ko(c,i.Y),ko(c,i.Z)],o=a(r),l=[0,0,0];i.hw&&Math.abs(Math.abs(o[0])-i.hw)<4&&(l[0]=o[0]>0?"h+":"h-"),Math.abs(Math.abs(o[1])-(i.w2||22.5))<4&&(l[1]=o[1]>0?"w+":"w-");let h=!1;if(i.mid!=null&&i.E){const c=[r[0]-i.E[0]*i.mid,r[1]-i.E[1]*i.mid,r[2]],f=a(c);Math.hypot(f[0],f[1])<40&&(h=!0,o[0]=f[0],o[1]=f[1],l[1]="m")}i.hB&&Math.abs(o[2]-i.hB)<4&&(l[2]="b");const u=o.map((c,f)=>Math.round((c-(h&&f===1?0:$d(l[f],i)))*10)/10),d=c=>c.map(f=>Math.round(f*1e5)/1e5);return Object.assign({p:u,rf:l.some(Boolean)?l:void 0,d:d(Ea(a(t))),r:d(Ea(a(e)))},s||{})}function Tx(n,t,e){const i=(n.it||[]).map(c=>({q:c,p:t.pr[c.pr]})).filter(c=>c.p),s=[],r=i.filter(c=>uc.has(c.p.k)&&!(c.p.k==="klin"&&c.q.n>4)),a=i.filter(c=>c.p.k==="uhol"||c.p.k==="spojka"),o=i.filter(c=>c.p.k==="pod"||c.p.k==="mat"||c.p.k==="plat"),l=r.filter(c=>["kotva","tyc","skr"].includes(c.p.k)).reduce((c,f)=>c+f.q.n,0)||1,h=i.filter(c=>c.p.k==="klin"&&c.q.n>4).reduce((c,f)=>c+f.q.n,0),u=a.reduce((c,f)=>c+f.q.n,0);r.forEach(({q:c,p:f})=>{const g=Math.min(40,c.n),v=["kotva","tyc","skr"].includes(f.k)?o.map(m=>({pr:m.q.pr,n:Math.max(1,Math.round(m.q.n/l))})):void 0;for(let m=0;m<g;m++){if(e==="ul"&&["kotva","tyc","hmoz"].includes(f.k)){s.push({pr:c.pr,p:[(m-(g-1)/2)*60,0,0],rf:[0,"m",0],d:[0,0,-1],r:[1,0,0],acc:v});continue}const p=Math.max(25,(f.d||6)*5),E=g>2?Math.ceil(g/2):g,y=g>2?Math.floor(m/2):m,M=(y-(E-1)/2)*p,P=g>2?m%2?-10:10:0;e==="zv"?s.push({pr:c.pr,p:[M,0,0],rf:[0,"w-",0],d:[0,1,0],r:[0,0,1],acc:v,zvb:1}):e==="vv"?s.push({pr:c.pr,p:[0,P,40+M*0],rf:["h+",0,0],d:[-1,0,0],r:[0,0,1],acc:v}):s.push({pr:c.pr,p:[M,P,0],rf:[0,0,"b"],d:[0,0,-1],r:[1,0,0],acc:v})}});let d=0;return a.forEach(({q:c,p:f})=>{for(let g=0;g<c.n;g++){const v=d++%2?-1:1,m=Math.floor(g/2),p=f.w||55,E=(m-(Math.ceil(c.n/2)-1)/2)*(p+30)+(v<0?10:0),y=u?Math.round(h/u/2):4;e==="vv"?s.push({pr:c.pr,p:[0,0,20],rf:[0,v>0?"w+":"w-",0],d:[0,-v,0],r:[-1,0,0],kl:y}):s.push({pr:c.pr,p:[E,0,0],rf:[0,v>0?"w+":"w-",0],d:[0,-v,0],r:[0,0,1],kl:y})}}),i.filter(c=>c.p.k==="pas").forEach(({q:c,p:f})=>{for(let g=0;g<c.n;g++){const v=g%2?-1:1,m=Math.floor(g/2)*60,p=v>0?"w+":"w-",E=120,y=Math.max(40,(f.l||300)-E);s.push({pr:c.pr,p:[m,0,0],rf:[0,p,"b"],d:[0,-v,0],r:[0,0,-1],len:E}),s.push({pr:c.pr,p:[m,0,0],rf:[0,p,0],d:[0,0,-1],r:[0,v,0],len:y,sub:1})}}),i.filter(c=>c.p.k==="strm").forEach(({q:c})=>{for(let f=0;f<c.n;f++)s.push({pr:c.pr,p:[0,0,0],d:[1,0,0],r:[0,0,1]})}),i.filter(c=>c.p.k==="patka").forEach(({q:c})=>{for(let f=0;f<c.n;f++)s.push({pr:c.pr,p:[f*200,0,0],d:[0,0,-1],r:[1,0,0]})}),s}const Wd=(n,t,e)=>n.pc&&n.pc.length?n.pc:Tx(n,t,e||n.kd);function $l(n,t,e){const i=[];return Wd(n,e,t.kd).forEach(s=>{const r=e.pr[s.pr];if(!r)return;let{P:a,D:o,R:l}=Gd(s,t);s.zvb&&t.kd==="zv"&&(a=[a[0]-t.Y[0]*(t.hB||30),a[1]-t.Y[1]*(t.hB||30),a[2]-t.Y[2]*(t.hB||30)]),i.push(...Hd(Vd(r,s,e),a,o,l))}),i}const Ut=n=>String(n??"").replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),ui=(n,t=0)=>n==null||!isFinite(n)?"–":(Math.round(n*10**t)/10**t).toLocaleString("sk-SK",{minimumFractionDigits:t,maximumFractionDigits:t}),at={zk:"",SP:{v:1,list:[]},on:!1,T:null,P:null,sel:null,msel:[],tab:"ty",flt:"",err:"",xray:!1};let xu=0,dc=null;function Ax(n){dc=n}async function Cx(n){Object.assign(at,{zk:n,SP:{v:1,list:[]},sel:null,msel:[],err:""});try{const t=await dc({op:"sp_load",zk:n});t&&t.data&&Array.isArray(t.data.list)&&(at.SP=t.data,at.SP.list.forEach(e=>{e.t&&(e.t=vu(e.t)),e.g&&e.g.t&&(e.g.t=vu(e.g.t))}))}catch(t){at.err="Spoje sa nepodarilo načítať: "+t.message}}function on(){clearTimeout(xu),xu=setTimeout(()=>{dc({op:"sp_save",zk:at.zk,data:at.SP}).catch(n=>{at.err="Spoje sa neuložili: "+n.message})},400)}const Ks=()=>"s"+Date.now().toString(36)+Math.random().toString(36).slice(2,6),Ua=(n,t=18)=>`<svg width="${t}" height="${t}" viewBox="-10 -10 20 20">${Id(n,0,0,7)}</svg>`,Lo=(n,t)=>(n.it||[]).map(e=>e.n+"× "+((t.pr[e.pr]||{}).sk||e.pr)).join(" + "),Ge=(n,t)=>[n[0]+t[0],n[1]+t[1],n[2]+t[2]],Xn=(n,t)=>[n[0]-t[0],n[1]-t[1],n[2]-t[2]],Ce=(n,t)=>[n[0]*t,n[1]*t,n[2]*t],Le=(n,t)=>n[0]*t[0]+n[1]*t[1]+n[2]*t[2],er=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],_n=n=>{const t=Math.hypot(...n)||1;return n.map(e=>e/t)},Gs=(n,t,e)=>{const i=Math.cos(e),s=Math.sin(e),r=er(t,n),a=Le(t,n);return[0,1,2].map(o=>n[o]*i+r[o]*s+t[o]*a*(1-i))},yu=new WeakMap;function Ui(n,t){let e=yu.get(n);e||(e={},yu.set(n,e));const i=JSON.stringify(t);if(e[i]!==void 0)return e[i];let s=null;if(t.t==="m"){const r=n.sol[t.k],a=r&&r.members[t.mi];if(a){const o=a.V.map(g=>Qe(r,g));let l,h;if(a.axis)l=Qe(r,[a.axis[0],a.axis[1],0]),h=Qe(r,[a.axis[2],a.axis[3],0]);else{let g=[0,1],v=0;o.forEach((m,p)=>o.forEach((E,y)=>{const M=Math.hypot(...Xn(E,m));M>v&&(v=M,g=[p,y])})),l=o[g[0]],h=o[g[1]]}const u=r.lie?r.lie.N:[r.n[0],r.n[1],0],d=_n(Xn(h,l)),c=_n(er(u,d)),f=_n(er(d,c));s={O:l,U:d,V:c,N:f,Vw:o,nm:`${r.tm} · prút ${a.label}`}}}else if(t.t==="p"){const r=cc(n).find(a=>a.i===t.i);if(r){const a=_n([r.B[0]-r.A[0],r.B[1]-r.A[1],0]),o=[0,0,1],l=_n(er(o,a)),h=Math.hypot(r.B[0]-r.A[0],r.B[1]-r.A[1]),u=[r.A[0],r.A[1],r.top-(r.ph||45)];s={O:u,U:a,V:l,N:o,Vw:[[0,-r.hw,0],[h,r.hw,r.ph||45]].map(([d,c,f])=>Ge(Ge(Ge(u,Ce(a,d)),Ce(l,c)),Ce(o,f))),nm:"pomúrnica"}}}else if(t.t==="b"){const r=(n.pmr.layout.braces||[])[t.i];if(r){const a=Ud(r,lc(n,r)),o=Math.hypot(...Xn(r.b,r.a));s={O:r.a,U:a.X,V:a.H,N:a.T,Vw:[[0,-a.h/2,-a.t/2],[o,a.h/2,a.t/2]].map(([l,h,u])=>Ge(Ge(Ge(r.a,Ce(a.X,l)),Ce(a.H,h)),Ce(a.T,u))),nm:"zavetrenie"}}}if(s){const r=o=>{const l=Xn(o,s.O);return[Le(l,s.U),Le(l,s.V),Le(l,s.N)]},a=s.Vw.map(r);s.B=[0,1,2].map(o=>[Math.min(...a.map(l=>l[o])),Math.max(...a.map(l=>l[o]))]),s.loc=r,s.w=o=>Ge(Ge(Ge(s.O,Ce(s.U,o[0])),Ce(s.V,o[1])),Ce(s.N,o[2])),s.wd=o=>Ge(Ge(Ce(s.U,o[0]),Ce(s.V,o[1])),Ce(s.N,o[2]))}return e[i]=s,s}const pe={U:0,V:1,N:2},cr={U:["V","N"],V:["U","N"],N:["U","V"]},Do=(n,t=1)=>{const e=[0,0,0];return e[pe[n]]=t,e},Sa={U:"pozdĺž",V:"naprieč",N:"hrúbka"};function Zs(n,t){const e=t.f[0],i=t.f[1]==="+"?1:-1,[s,r]=cr[e],a=Do(e,i),o=Do(s),l=Do(r),h=i>0?n.B[pe[e]][1]:n.B[pe[e]][0],u=[0,0,0];u[pe[e]]=h-i*(t.e||0),u[pe[s]]=t.c1,u[pe[r]]=t.c2;let d=Ce(a,-1),c=t.rr?Ce(l,t.rr):l;const f=(t.a1||0)*Math.PI/180,g=(t.a2||0)*Math.PI/180;return f&&(d=Gs(d,l,f),c=Gs(c,l,f)),g&&(d=Gs(d,o,-g),c=Gs(c,o,-g)),t.rot&&(c=Gs(c,d,t.rot*Math.PI/180)),{p:u,d:_n(d),r:_n(c),nOut:a,e1:o,e2:l,k1:s,k2:r}}function Xd(n,t){const e=Ui(n,t.el);if(!e)return null;const i=Zs(e,t);return{P:e.w(i.p),D:_n(e.wd(i.d)),R:_n(e.wd(i.r)),F:e,q:i}}function Mu(n,t,e){const i=e.pr[t.pr],s=i&&Xd(n,t);return s?Hd(Vd(i,t,e),s.P,s.D,s.R):null}const qr=new Map;let Ti=null;function Px(n){const t={at:[0,0,0],X:[1,0,0],Y:[0,1,0],Z:[0,0,1],w2:22.5,hB:120,hw:72.5,kd:n==="*"?"ul":n},e=[];return t.kd==="vv"?(t.hw=22.5,e.push([0,45,-260,260,-80,200],[-380,0,-22.5,22.5,0,120])):t.kd==="zv"?(t.hB=30,t.hw=40,e.push([-300,300,-22.5,22.5,-60,60],[-300,300,-52.5,-22.5,-40,40])):e.push([-72.5,72.5,-280,280,-45,0],[-320,320,-22.5,22.5,0,120]),{c:t,W:e}}function Rx(n,t){const e=n.id+"|"+JSON.stringify(n.pc||n.it)+"|"+n.kd;if(qr.has(e))return qr.get(e);try{Ti||(Ti=new ad({antialias:!0,preserveDrawingBuffer:!0,alpha:!0}),Ti.setPixelRatio(2),Ti.setSize(150,104,!1));const i=new od;i.add(new _d(16777215,9411238,1.7));const s=new xd(16777215,1.2);s.position.set(-2,-3,4),i.add(s);const{c:r,W:a}=Px(n.kd),o=new We({color:14861968,roughness:.8,transparent:!0,opacity:.55,depthWrite:!1}),l=new ws({color:7035450,transparent:!0,opacity:.55});a.forEach(c=>{const f=new En((c[1]-c[0])/1e3,(c[3]-c[2])/1e3,(c[5]-c[4])/1e3);f.translate((c[0]+c[1])/2e3,(c[2]+c[3])/2e3,(c[4]+c[5])/2e3),r.kd==="zv"&&c===a[1]&&f.rotateY(-.5);const g=new Me(f,o);g.renderOrder=2,i.add(g),i.add(new pa(new fd(f),l))});const h={};$l(n,r,t).forEach(c=>{const f=h[c.m]||(h[c.m]=(Ma[c.m]||Ma.zinc)()),g=new Me(c.g,f);g.renderOrder=1,i.add(g)});const u=new an(30,150/104,.01,20);u.up.set(0,0,1),u.position.set(r.kd==="vv"?-.42:-.33,-.52,.34),u.lookAt(r.kd==="vv"?-.06:0,0,.035),Ti.setClearColor(0,0),Ti.render(i,u);const d=Ti.domElement.toDataURL("image/png");return i.traverse(c=>{c.geometry&&c.geometry.dispose()}),Object.values(h).forEach(c=>c.dispose()),o.dispose(),l.dispose(),qr.set(e,d),d}catch{return qr.set(e,""),""}}function kx(n){const{R:t,G:e,cam:i,dom:s,need:r}=n,a=hc(t),o=Object.fromEntries(a.map(I=>[I.key,I])),l=new Cn;e.add(l);const h=new Cn;e.add(h);const u=new Cn;e.add(u);let d=[];const c=[],f=new Ql({visible:!1}),g=(I,V)=>{const q=Qe(I,V);return[q[0]/1e3,q[1]/1e3,q[2]/1e3]};t.sol.forEach((I,V)=>I.members.forEach((q,N)=>{const G=Cd(q,I,g,0),j=new Me(G,f);j.userData.el={t:"m",k:V,mi:N},c.push(j)}));const v=(I,V)=>{const q=new En((I.B[0][1]-I.B[0][0])/1e3,(I.B[1][1]-I.B[1][0])/1e3,(I.B[2][1]-I.B[2][0])/1e3),N=I.w([(I.B[0][0]+I.B[0][1])/2,(I.B[1][0]+I.B[1][1])/2,(I.B[2][0]+I.B[2][1])/2]),G=new he().makeBasis(new J(...I.U),new J(...I.V),new J(...I.N));G.setPosition(N[0]/1e3,N[1]/1e3,N[2]/1e3),q.applyMatrix4(G);const j=new Me(q,f);j.userData.el=V,c.push(j)};cc(t).forEach(I=>{const V=Ui(t,{t:"p",i:I.i});V&&v(V,{t:"p",i:I.i})}),(t.pmr.layout.braces||[]).forEach((I,V)=>{const q=Ui(t,{t:"b",i:V});q&&q.B[0][1]-q.B[0][0]>=100&&v(q,{t:"b",i:V})}),c.forEach(I=>I.updateMatrixWorld(!0));const m=()=>Kn(),p=I=>I.children.slice().forEach(V=>{if(I.remove(V),V.isGroup){p(V);return}V.geometry&&V.geometry.dispose(),V.material&&V.material.dispose()}),E=I=>at.sel===I||at.msel.includes(I),y=(I,V,q)=>{const N={};I.forEach(G=>(N[q?"hl":G.m]=N[q?"hl":G.m]||[]).push(G.g)),Object.entries(N).forEach(([G,j])=>{const Y=cs(j,!1);if(j.forEach(K=>K.dispose()),!Y)return;const st=new Me(Y,(Ma[G]||Ma.zinc)());st.userData.spid=V,l.add(st),d.push(st)})};function M(){p(l),d=[];const I=m();at.SP.list.forEach(V=>{const q=E(V.id);if(V.pr){const j=Mu(t,V,I);j&&y(j,V.id,q);return}const N=o[V.key],G=I.ty[V.t];!N||!G||y($l(G,N,I),V.id,q)}),r()}const P=document.createElement("div");P.className="vzk-sptip",P.style.display="none",s.parentNode.appendChild(P);const S=(I,V)=>{if(!V||!I){P.style.display="none";return}const q=s.parentNode.getBoundingClientRect();P.innerHTML=V,P.style.display="",P.style.left=I.clientX-q.left+14+"px",P.style.top=I.clientY-q.top+12+"px"},k=I=>{const V=s.getBoundingClientRect(),q=new ga;return q.setFromCamera(new bt((I.clientX-V.left)/V.width*2-1,-(I.clientY-V.top)/V.height*2+1),i),q};function T(I,V,q){const N=[],G=pe[q],j=V.B[G];if(N.push([(j[0]+j[1])/2,"stred"],[j[0],"začiatok"],[j[1],"koniec"]),I.t==="m"&&q==="U"){const Y=t.sol[I.k],st=t.byMark[Y.tm];(Y.plates||st&&st.plates||[]).forEach(K=>{if(!K.at)return;const X=V.loc(Qe(Y,[K.at[0],K.at[1],0]))[0];X>j[0]-5&&X<j[1]+5&&N.push([X,"uzol"])}),a.forEach(K=>{if(K.k!==I.k)return;const X=V.loc(K.at)[0];X<j[0]-5||X>j[1]+5||(N.push([X,K.kd==="ul"?"os pomúrnice":K.kd==="zv"?"zavetrenie":"styk"]),K.kd==="ul"&&N.push([X-K.hw,"líce pomúrnice"],[X+K.hw,"líce pomúrnice"]))})}if(I.t==="p"&&q==="U"){const Y=[];a.forEach(st=>{if(st.kd!=="ul"||!st.key.endsWith(":"+I.i))return;const K=V.loc(st.at)[0];Y.push(K),N.push([K,"os väzníka"],[K-st.w2,"líce väzníka"],[K+st.w2,"líce väzníka"])}),Y.sort((st,K)=>st-K).forEach((st,K)=>{K&&st-Y[K-1]>100&&N.push([(st+Y[K-1])/2,"stred medzi väzníkmi"])})}return N}function x(I){const V=k(I),q=V.intersectObjects(c,!1)[0];if(!q)return null;const N=q.object.userData.el,G=Ui(t,N);if(!G)return null;const j=[q.point.x*1e3,q.point.y*1e3,q.point.z*1e3],Y=q.face?q.face.normal.clone().transformDirection(q.object.matrixWorld):new J(0,0,1),st=[Y.x,Y.y,Y.z],K=[Le(st,G.U),Le(st,G.V),Le(st,G.N)],X=[0,1,2].reduce((Mt,It)=>Math.abs(K[It])>Math.abs(K[Mt])?It:Mt,0),z="UVN"[X],dt=z+(K[X]>0?"+":"-"),[ot,rt]=cr[z],ft=G.loc(j),wt=m().pr[at.P]||{},xt=Math.max(1.5,q.distance*1e3*.014),B=G.B[pe[ot]],D=G.B[pe[rt]],nt=[];let ht=Math.round(ft[pe[ot]]),mt=Math.round(ft[pe[rt]]),pt=1,Pt=null;T(N,G,ot).forEach(([Mt,It])=>{const _t=Math.abs(ft[pe[ot]]-Mt);_t<xt&&(!Pt||_t<Pt.d)&&(Pt={u:Mt,n:It,d:_t})}),Pt&&(ht=Math.round(Pt.u*10)/10,nt.push(Pt.n));const St=(D[0]+D[1])/2;return Math.abs(ft[pe[rt]]-St)<xt&&(mt=Math.round(St*10)/10,nt.push("stred")),(wt.k==="uhol"||wt.k==="spojka"||wt.k==="pas"||wt.k==="strm")&&(ft[pe[rt]]-D[0]<D[1]-ft[pe[rt]]?(mt=D[0],pt=1):(mt=D[1],pt=-1),nt.push("hrana")),{el:N,F:G,f:dt,c1:ht,c2:mt,rr:pt,k1:ot,k2:rt,B1:B,B2:D,snap:nt}}function _(I){const V=m().pr[at.P]||{};return`<b>${Ut(V.sk||"")}</b>${I.snap.length?' · <span class="sn">'+Ut(I.snap.join(", "))+"</span>":""}<br>${Ut(I.F.nm)} · ${Sa[I.k1]} ${ui(I.c1-I.B1[0])} / ${ui(I.B1[1]-I.c1)} · ${Sa[I.k2]} ${ui(I.c2-I.B2[0])} / ${ui(I.B2[1]-I.c2)}`}function A(I){if(p(h),!I){r();return}const V={pr:at.P,el:I.el,f:I.f,c1:I.c1,c2:I.c2,rr:I.rr},q=Mu(t,V,m());if(!q)return;const N=new We({color:15233804,transparent:!0,opacity:.8,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6});q.forEach(dt=>h.add(new Me(dt.g,N)));const G=I.F,j=Zs(G,V),Y=G.w(j.p);_n(G.wd(j.e1));const st=_n(G.wd(j.e2)),K=I.B1,X=60,z=[Ge(Y,Ce(st,-X)),Ge(Y,Ce(st,X)),G.w(Object.assign([...j.p],{[pe[j.k1]]:K[0]})),G.w(Object.assign([...j.p],{[pe[j.k1]]:K[1]}))].map(dt=>new J(dt[0]/1e3,dt[1]/1e3,dt[2]/1e3));h.add(new pa(new He().setFromPoints(z),new ws({color:15233804,depthTest:!1,transparent:!0,opacity:.7}))),r()}function C(I){const V=m().ty[at.T],q=k(I),N=q.intersectObjects(c,!1)[0];if(!N)return null;const G=[N.point.x*1e3,N.point.y*1e3,N.point.z*1e3];let j=null;return a.forEach(Y=>{if(V&&V.kd!=="*"&&V.kd!==Y.kd)return;const st=Math.hypot(...Xn(G,Ge(Y.at,Ce(Y.Z,(Y.hB||100)/2))));st<700&&(!j||st<j.d)&&(j={c:Y,d:st})}),j&&j.c}function w(I,V){if(p(u),p(h),!I){r();return}const q=m().ty[at.T],N=V?a.filter(j=>ls(j)===ls(I)):[I],G=new We({color:15233804,transparent:!0,opacity:.8,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6});N.slice(0,60).forEach(j=>$l(q,j,m()).forEach(Y=>h.add(new Me(Y.g,G)))),r()}let L=null;function R(I){if(at.on){if(at.P){L=x(I),A(L),S(I,L&&_(L)),s.style.cursor=L?"none":"crosshair";return}if(at.T){const V=C(I);L=V,w(V,I.shiftKey),S(I,V?`<b>${Ut(at.T)}</b> · ${Ut(V.kd==="ul"?V.tm+" na pomúrnici":V.kd==="vv"?V.tm+" na "+V.host:"zavetrenie · "+V.tm)}${I.shiftKey?" · všetky rovnaké ("+a.filter(q=>ls(q)===ls(V)).length+")":""}`:""),s.style.cursor=V?"copy":"crosshair";return}S(I,"")}}function b(){S(null,""),p(h),p(u),r()}function O(I,V){(V?a.filter(N=>ls(N)===ls(I)):[I]).forEach(N=>{at.SP.list.some(G=>G.key===N.key&&G.t===at.T)||at.SP.list.push({id:Ks(),t:at.T,key:N.key})}),on(),M(),n.changed&&n.changed()}function U(I,V){if(at.on&&at.P){const N=x(I);if(N){const G=m().pr[at.P]||{},j={id:Ks(),pr:at.P,el:N.el,f:N.f,c1:N.c1,c2:N.c2};if(N.rr!==1&&(j.rr=N.rr),G.k==="uhol"||G.k==="spojka"){const Y=N.f[0]+(N.f[1]==="+"?"-":"+"),st=N.F;st.B[pe[N.f[0]]][1]-st.B[pe[N.f[0]]][0]<2*40&&at.SP.list.some(X=>X.pr&&JSON.stringify(X.el)===JSON.stringify(N.el)&&X.f===Y&&Math.abs(X.c1-j.c1)<12)&&(j.c1+=10)}at.SP.list.push(j),at.sel=j.id,at.msel=[],on(),M(),n.changed&&n.changed()}return!0}if(at.on&&at.T){const N=C(I);return N&&O(N,I.shiftKey),!0}const q=V.intersectObjects(d,!1)[0];if(q){const N=q.object.userData.spid,G=at.SP.list.find(j=>j.id===N);if(I.shiftKey&&G&&G.pr){const j=new Set(at.msel);at.sel&&(at.SP.list.find(Y=>Y.id===at.sel)||{}).pr&&j.add(at.sel),j.has(N)?j.delete(N):j.add(N),at.msel=[...j],at.sel=null}else at.sel=N,at.msel=[];return at.on=!0,M(),n.changed&&n.changed(),!0}return(at.sel||at.msel.length)&&(at.sel=null,at.msel=[],M(),n.changed&&n.changed()),!!at.on}function H(I){if(I.key==="Escape")return at.P||at.T?(at.P=at.T=null,b(),s.style.cursor="",n.changed&&n.changed(),!0):at.sel||at.msel.length?(at.sel=null,at.msel=[],M(),n.changed&&n.changed(),!0):!1;if((I.key==="Delete"||I.key==="Backspace")&&(at.sel||at.msel.length)){const q=new Set([at.sel,...at.msel]);return at.SP.list=at.SP.list.filter(N=>!q.has(N.id)),at.sel=null,at.msel=[],on(),M(),n.changed&&n.changed(),!0}const V=at.sel&&at.SP.list.find(q=>q.id===at.sel);if(!V)return!1;if(V.pr&&/^Arrow/.test(I.key)){const q=I.shiftKey?10:1;return I.key==="ArrowLeft"&&(V.c1-=q),I.key==="ArrowRight"&&(V.c1+=q),I.key==="ArrowUp"&&(V.c2+=q),I.key==="ArrowDown"&&(V.c2-=q),on(),M(),n.changed&&n.changed(),!0}return!1}function $(I,V,q,N){const G=new J((I[0]-V[0]*4)/1e3,(I[1]-V[1]*4)/1e3,(I[2]-V[2]*4)/1e3),Y=new ga(G,new J(...V).normalize(),0,.03).intersectObjects(c,!1)[0];if(!Y)return null;const st=Y.object.userData.el,K=Ui(t,st);if(!K)return null;const X=Y.face.normal.clone().transformDirection(Y.object.matrixWorld),z=[Le([X.x,X.y,X.z],K.U),Le([X.x,X.y,X.z],K.V),Le([X.x,X.y,X.z],K.N)],dt=[0,1,2].reduce((Mt,It)=>Math.abs(z[It])>Math.abs(z[Mt])?It:Mt,0),ot="UVN"[dt],rt=ot+(z[dt]>0?"+":"-"),[ft,wt]=cr[ot],xt=K.loc(I),B=Object.assign({id:Ks(),el:st,f:rt,c1:Math.round(xt[pe[ft]]*10)/10,c2:Math.round(xt[pe[wt]]*10)/10},N),D=[Le(V,K.U),Le(V,K.V),Le(V,K.N)],nt=[Le(q,K.U),Le(q,K.V),Le(q,K.N)];let ht=1/0,mt=[0,0];for(let Mt=-85;Mt<=85;Mt+=5)for(let It=-85;It<=85;It+=5){const _t=Zs(K,Object.assign({},B,{a1:Mt,a2:It})),yt=Math.hypot(...Xn(_t.d,D));yt<ht&&(ht=yt,mt=[Mt,It])}for(let Mt=2.5;Mt>=.1;Mt/=2){let It=!0;for(;It;){It=!1;for(const[_t,yt]of[[Mt,0],[-Mt,0],[0,Mt],[0,-Mt]]){const Lt=[mt[0]+_t,mt[1]+yt],Nt=Zs(K,Object.assign({},B,{a1:Lt[0],a2:Lt[1]})),At=Math.hypot(...Xn(Nt.d,D));At<ht-1e-9&&(ht=At,mt=Lt,It=!0)}}}Math.abs(mt[0])>.05&&(B.a1=Math.round(mt[0]*10)/10),Math.abs(mt[1])>.05&&(B.a2=Math.round(mt[1]*10)/10);const pt=Zs(K,B),Pt=er(pt.r,nt),St=Math.atan2(Le(Pt,pt.d),Le(pt.r,nt))*180/Math.PI;return Math.abs(St)>.5&&(B.rot=Math.round(St*10)/10),B}function W(I){const V=at.SP.list.find(Y=>Y.id===I),q=m(),N=V&&q.ty[V.t],G=V&&o[V.key];if(!N||!G)return 0;const j=[];return Wd(N,q,G.kd).forEach(Y=>{let{P:st,D:K,R:X}=Gd(Y,G);Y.zvb&&G.kd==="zv"&&(st=Xn(st,Ce(G.Y,G.hB||30)));const z={pr:Y.pr,g:{t:V.t,key:V.key}};Y.acc&&(z.acc=Y.acc),Y.kl!=null&&(z.kl=Y.kl),Y.len&&(z.len=Y.len),Y.sub&&(z.sub=1);const dt=$(st,K,X,z);dt&&j.push(dt)}),j.length?(at.SP.list=at.SP.list.filter(Y=>Y!==V).concat(j),at.sel=null,at.msel=j.map(Y=>Y.id),on(),M(),j.length):0}function Z(I){const V=m(),q=at.SP.list.filter(X=>I.includes(X.id)&&X.pr),N=q.map(X=>({s:X,w:Xd(t,X)})).filter(X=>X.w);if(!N.length)return null;const G=Ce(N.reduce((X,z)=>Ge(X,z.w.P),[0,0,0]),1/N.length);let j=null;if(a.forEach(X=>{const z=Math.hypot(...Xn(G,X.at));(!j||z<j.d)&&(j={c:X,d:z})}),!j||j.d>900)return null;const Y=j.c,st=N.map(({s:X,w:z})=>wx(z.P,z.D,z.R,Y,Object.assign({pr:X.pr},X.acc?{acc:X.acc}:{},X.kl!=null?{kl:X.kl}:{},X.len?{len:X.len}:{},X.sub?{sub:1}:{}))),K={};return q.forEach(X=>{if(X.sub)return;K[X.pr]=(K[X.pr]||0)+1,(X.acc||[]).forEach(dt=>{K[dt.pr]=(K[dt.pr]||0)+(dt.n||1)});const z=V.pr[X.pr];if(z&&(z.k==="uhol"||z.k==="spojka")){const dt=X.kl!=null?X.kl:4,ot=Object.values(V.pr).find(rt=>rt.k==="klin");ot&&dt&&(K[ot.id]=(K[ot.id]||0)+dt*2)}}),{c:Y,pc:st,it:Object.entries(K).map(([X,z])=>({pr:X,n:z})),grp:q.find(X=>X.g)&&q.find(X=>X.g).g}}function it(I,V){const q=Z(I);if(!q)return null;const N=Object.assign({id:V.id,g:V.g||V.id[0]||"I",kd:q.c.kd,sk:V.sk||"",it:q.it,pc:q.pc});return Bd(N),at.SP.list=at.SP.list.filter(G=>!I.includes(G.id)),at.SP.list.push({id:Ks(),t:N.id,key:q.c.key}),at.msel=[],at.sel=null,on(),M(),N}return M(),{rebuild:M,move:R,leave:b,click:U,key:H,explode:W,asType:Z,commitType:it,setTool:(I,V)=>{at.P=I==="P"?V:null,at.T=I==="T"?V:null,at.sel=null,at.msel=[],b(),s.style.cursor=V?"crosshair":"",M()},C:a,byKey:o,R:t,dispose:()=>P.remove()}}const bu=[["tht","THT skrutky"],["skr","Metrické skrutky (svorníky)"],["klin","Klince"],["kotva","Kotvy"],["tyc","Závitové tyče"],["hmoz","Hmoždinky"],["uhol","Uhoľníky"],["spojka","Krokvové spojky"],["pas","Pásy"],["strm","Strmene a závesy"],["patka","Pätky"]],Lx={ul:"na pomúrnici",vv:"väzník na väzníku",zv:"zavetrenie","*":"kdekoľvek"};function Dx(n,t,e,i={}){const s=n.querySelector(".vzk-sppal");if(s&&s.remove(),!at.on)return null;const r=Kn(),a=Vl(r),o=document.createElement("div");o.className="vzk-sppal";const l={};at.SP.list.forEach(E=>{const y=E.t||E.pr;l[y]=(l[y]||0)+(E.n||1)});const h=new Set(t.C.map(E=>E.kd)),u=at.sel&&at.SP.list.find(E=>E.id===at.sel),d=at.flt.trim().toLowerCase();let c="";if(at.msel.length){const E=t.asType(at.msel),y=E&&E.grp;Vl(r);let M=1;for(;r.ty["I"+String(M).padStart(2,"0")];)M++;const P=y?y.t:"I"+String(M).padStart(2,"0"),S=y&&r.ty[y.t];c=`<div class="selp"><div class="tt"><b>Vybraté kusy: ${at.msel.length}</b><span>${E?"miesto spoja: "+Ut(E.c.kd==="ul"?E.c.tm+" na pomúrnici":E.c.kd==="vv"?E.c.tm+" na "+E.c.host:"zavetrenie · "+E.c.tm):"kusy nie sú pri mieste spoja"}</span></div>
      ${E?`<div class="g2"><label>Kód typu<input data-nt="id" value="${Ut(P)}"></label><label>Skupina<select data-nt="g">${Il.map(([k,T])=>`<option value="${k}"${(S?S.g:"I")===k?" selected":""}>${k} – ${Ut(T)}</option>`).join("")}</select></label></div>
      <label class="wl">Popis (načo je spoj)<input data-nt="sk" value="${Ut(S?S.sk:"")}"></label>
      <div class="rw"><button class="pri" data-sp="mktype">${y?"Uložiť do typu "+Ut(y.t):"Uložiť ako typ spoja"}</button><button data-sp="desel">Zrušiť výber</button></div>
      <div class="nn">Shift + klik = pridať / odobrať kus. Typ sa uloží do spoločnej databázy a kusy sa nahradia spojom.</div>`:""}</div>`}else if(u&&u.pr){const E=Ui(t.R,u.el),y=r.pr[u.pr]||{};if(E){const[M,P]=cr[u.f[0]],S=E.B[pe[M]],k=E.B[pe[P]],T=E.B[pe[u.f[0]]][1]-E.B[pe[u.f[0]]][0],x=(C,w,L)=>`<label>${w}<input data-spf="${C}" value="${ui(L,Math.abs(L%1)>.05?1:0)}"></label>`,_=C=>Object.values(r.pr).filter(w=>w.k==="pod"||w.k==="mat"||w.k==="plat").filter(w=>w.k==="plat"||!y.d||w.d===y.d||w.id===C).map(w=>`<option value="${Ut(w.id)}"${w.id===C?" selected":""}>${Ut(w.sk)}</option>`).join(""),A=uc.has(y.k)&&y.l?`<div class="nn">dĺžka ${y.l} mm · v dreve ${ui(Math.min(y.l,T)-(u.e||0)>0?y.l-(u.e||0):0)} mm · hrúbka prvku ${ui(T)} mm${y.l>T?" (prechádza do ďalšieho prvku "+ui(y.l-T)+" mm)":""}</div>`:"";c=`<div class="selp"><div class="tt"><b>${Ut(y.sk||u.pr)}</b><span>${Ut(E.nm)}${u.g?" · z typu "+Ut(u.g.t):""}</span></div>
      <div class="g2">${x("o1",Sa[M]+" od začiatku",u.c1-S[0])}${x("k1","od konca",S[1]-u.c1)}${x("o2",Sa[P]+" od hrany",u.c2-k[0])}${x("k2","od druhej hrany",k[1]-u.c2)}
      ${x("a1","sklon pozdĺž °",u.a1||0)}${x("a2","sklon naprieč °",u.a2||0)}${x("rot","natočenie °",u.rot||0)}${x("e","zapustenie mm",u.e||0)}</div>${A}
      ${["kotva","tyc","skr","hmoz","tht"].includes(y.k)?`<div class="acc"><div class="ah">Doplnky <button data-acc="add">＋ doplnok</button></div>${(u.acc||[]).map((C,w)=>`<div class="ar"><select data-acci="${w}" data-k="pr">${_(C.pr)}</select><input data-acci="${w}" data-k="n" value="${C.n||1}" size="2">×<button data-accdel="${w}">✕</button></div>`).join("")||'<div class="nn">podložka, matica, oceľová platňa – pri hlave</div>'}</div>`:""}
      ${y.k==="uhol"||y.k==="spojka"?`<div class="g2">${x("kl","klince na rameno",u.kl!=null?u.kl:4)}</div>`:""}
      <div class="rw"><label>Prostriedok <select data-sp="pr">${bu.flatMap(([C])=>Object.values(r.pr).filter(w=>w.k===C)).map(C=>`<option value="${Ut(C.id)}"${C.id===u.pr?" selected":""}>${Ut(C.sk)}</option>`).join("")}</select></label></div>
      <div class="rw"><button data-sp="dup" title="kópia o 30 mm ďalej">Kopírovať</button><button data-sp="del" class="dg">Zmazať</button><span class="nn">šípky 1 mm, Shift 10 mm · Shift + klik = viac kusov</span></div></div>`}}else if(u){const E=t.byKey[u.key],y=r.ty[u.t];c=`<div class="selp"><div class="tt"><b>Spoj ${Ut(u.t)}</b><span>${Ut(E?E.kd==="ul"?E.tm+" na pomúrnici":E.kd==="vv"?E.tm+" na "+E.host:"zavetrenie · "+E.tm:"miesto zaniklo")}${y?" · "+Ut(y.sk):""}</span></div>
      <div class="rw"><label>Typ <select data-sp="ty">${a.map(M=>`<option value="${Ut(M.id)}"${M.id===u.t?" selected":""}>${Ut(M.id)} ${Ut(M.sk)}</option>`).join("")}</select></label><label>× <input data-sp="n" value="${u.n||1}" size="2"></label></div>
      <div class="rw"><button data-sp="expl" title="rozloží spoj na kusy – posuň ich, pridaj, uber a ulož späť do typu">Upraviť kusy v 3D</button><button data-sp="del" class="dg">Zmazať</button></div></div>`}const f=()=>Il.map(([E,y])=>{const M=a.filter(P=>P.g===E&&(!d||(P.id+" "+P.sk+" "+Lo(P,r)).toLowerCase().includes(d)));return M.length?`<div class="gn">${Ua(E,12)} ${Ut(y)}</div><div class="tiles">`+M.map(P=>{const S=P.kd!=="*"&&!h.has(P.kd),k=Rx(P,r);return`<button class="tl${at.T===P.id?" on":""}${S?" off":""}" data-spt="${Ut(P.id)}" title="${Ut(Lo(P,r)+`
`+(Bl[P.kd]||""))}">${k?`<img src="${k}" alt="">`:'<i class="noim"></i>'}<b>${Ut(P.id)}${l[P.id]?`<em>${l[P.id]}</em>`:""}</b><span>${Ut(P.sk||Lo(P,r))}</span><small>${Ut(P.kd!=="*"&&Lx[P.kd]||"")}${P.pc?(P.kd!=="*"?" · ":"")+"presné":""}</small></button>`}).join("")+"</div>":""}).join(""),g=()=>{const E=Object.values(r.pr).filter(y=>!Sx.has(y.k)&&(!d||y.sk.toLowerCase().includes(d)));return bu.map(([y,M])=>{const P=E.filter(S=>S.k===y);return P.length?`<div class="gn">${Ut(M)}</div>`+P.map(S=>`<button class="ty${at.P===S.id?" on":""}" data-spp="${Ut(S.id)}"><span>${Ut(S.sk)}</span>${l[S.id]?`<i>${l[S.id]}</i>`:""}</button>`).join(""):""}).join("")};o.innerHTML=`<div class="hd"><b>Spoje</b><span>${at.SP.list.length}</span><label class="xr" title="priehľadné drevo – vidno hĺbku skrutiek a klincov"><input type="checkbox" data-sp="xray"${at.xray?" checked":""}> priehľadne</label><button data-sp="off" title="vypnúť spoje">✕</button></div>
    <div class="tb"><button data-sptab="ty" class="${at.tab==="ty"?"on":""}">Typy spojov</button><button data-sptab="pr" class="${at.tab==="pr"?"on":""}">Prostriedky</button></div>
    ${at.P||at.T?`<div class="hint">${at.P?"Ukáž na plochu prvku – prichytí sa na stred, uzol, os pomúrnice, konce. Klik = položiť.":"Ukáž na prvok – ukáže sa spoj na najbližšom mieste. Klik = položiť, Shift = všetky rovnaké."} Esc = koniec.</div>`:""}
    ${at.msg?`<div class="hint err">${Ut(at.msg)}</div>`:""}${c}
    <div class="lst"><input class="flt" data-sp="flt" placeholder="${at.tab==="ty"?"hľadať typ (kód, popis, prostriedok)":"hľadať (napr. THT 8)"}" value="${Ut(at.flt)}">${at.tab==="ty"?f():g()}</div>
    <div class="ft"><button data-sp="db">Databáza spojov…</button></div>`,n.appendChild(o),o.addEventListener("pointerdown",E=>E.stopPropagation()),o.addEventListener("keydown",E=>E.stopPropagation());const v=E=>o.querySelector(E),m=()=>{on(),t.rebuild(),e()};v('[data-sp="off"]').onclick=()=>{at.on=!1,t.setTool(null),e()},v('[data-sp="xray"]').onchange=E=>{at.xray=E.target.checked,i.xray&&i.xray(at.xray)},o.querySelectorAll("[data-sptab]").forEach(E=>E.onclick=()=>{at.tab=E.dataset.sptab,at.flt="",e()}),o.querySelectorAll("[data-spp]").forEach(E=>E.onclick=()=>{t.setTool("P",at.P===E.dataset.spp?null:E.dataset.spp),e()}),o.querySelectorAll("[data-spt]").forEach(E=>E.onclick=()=>{t.setTool("T",at.T===E.dataset.spt?null:E.dataset.spt),e()});const p=v('[data-sp="flt"]');if(p&&(p.oninput=()=>{at.flt=p.value;const E=p.selectionStart;e();const y=n.querySelector('[data-sp="flt"]');y&&(y.focus(),y.setSelectionRange(E,E))}),v('[data-sp="db"]').onclick=()=>Yd(()=>{t.rebuild(),e()}),at.msel.length){const E=v('[data-sp="mktype"]');E&&(E.onclick=()=>{const M=(v('[data-nt="id"]').value||"").trim().toUpperCase();if(!M)return;t.commitType(at.msel,{id:M,g:v('[data-nt="g"]').value,sk:v('[data-nt="sk"]').value.trim()})&&(at.tab="ty"),e()});const y=v('[data-sp="desel"]');y&&(y.onclick=()=>{at.msel=[],t.rebuild(),e()})}if(u){const E=v('[data-sp="del"]');if(E&&(E.onclick=()=>{at.SP.list=at.SP.list.filter(y=>y!==u),at.sel=null,m()}),u.pr){const y=Ui(t.R,u.el),[M,P]=cr[u.f[0]],S=y.B[pe[M]],k=y.B[pe[P]],T=_=>+String(_).replace(",",".").replace(/\s/g,"");o.querySelectorAll("[data-spf]").forEach(_=>{_.onkeydown=A=>{A.key==="Enter"&&_.blur(),A.stopPropagation()},_.onchange=()=>{const A=T(_.value);if(!isFinite(A))return e();({o1:()=>{u.c1=S[0]+A},k1:()=>{u.c1=S[1]-A},o2:()=>{u.c2=k[0]+A},k2:()=>{u.c2=k[1]-A},a1:()=>{u.a1=A||void 0},a2:()=>{u.a2=A||void 0},rot:()=>{u.rot=A||void 0},e:()=>{u.e=A||void 0},kl:()=>{u.kl=Math.max(0,Math.round(A))}})[_.dataset.spf](),m()}}),v('[data-sp="pr"]').onchange=_=>{u.pr=_.target.value,m()},v('[data-sp="dup"]').onclick=()=>{const _=JSON.parse(JSON.stringify(u));_.id=Ks(),_.c1+=30,at.SP.list.push(_),at.sel=_.id,m()};const x=v('[data-acc="add"]');x&&(x.onclick=()=>{const _=r.pr[u.pr]||{},A=Object.values(r.pr).find(C=>C.k==="pod"&&C.d===_.d)||Object.values(r.pr).find(C=>C.k==="pod");u.acc=(u.acc||[]).concat([{pr:A.id,n:1}]),m()}),o.querySelectorAll("[data-acci]").forEach(_=>{_.onkeydown=A=>A.stopPropagation(),_.onchange=()=>{const A=u.acc[+_.dataset.acci];A&&(_.dataset.k==="n"?A.n=Math.max(1,Math.min(4,Math.round(T(_.value)||1))):A.pr=_.value,m())}}),o.querySelectorAll("[data-accdel]").forEach(_=>_.onclick=()=>{u.acc.splice(+_.dataset.accdel,1),u.acc.length||delete u.acc,m()})}else v('[data-sp="ty"]').onchange=y=>{u.t=y.target.value,m()},v('[data-sp="n"]').onchange=y=>{const M=Math.max(1,Math.round(+String(y.target.value).replace(",",".")||1));u.n=M>1?M:void 0,m()},v('[data-sp="expl"]').onclick=()=>{const y=t.explode(u.id);at.msg=y?"":"Kusy tohto spoja sa nepodarilo priradiť k plochám prvkov.",e()}}return o}function Ux(n,t){const e=hc(n),i=Object.fromEntries(e.map(l=>[l.key,l])),s=Kn(),r=[],a={},o={};return at.SP.list.forEach(l=>{if(l.pr)return;const h=i[l.key],u=s.ty[l.t];if(!h||!u)return;const d=Math.round(h.at[0]/50)+","+Math.round(h.at[1]/50),c=o[d]=(o[d]||0)+1,f=t*.32,g=(c-1)*f*2.6,v=[h.at[0]-h.X[0]*(f*1.6+g),h.at[1]-h.X[1]*(f*1.6+g)];r.push(`<g class="sps" data-spid="${Ut(l.id)}">${Id(u.g,v[0],-v[1],f,at.sel===l.id?"#E8730C":null)}<text x="${(v[0]+f*1.2).toFixed(1)}" y="${(-v[1]-f*1.1).toFixed(1)}" font-size="${(t*.42).toFixed(0)}" fill="${zd[u.g]||"#333"}" stroke="#fff" stroke-width="${(t*.1).toFixed(0)}" paint-order="stroke">${Ut(l.t)}${l.n>1?" ×"+l.n:""}</text></g>`),a[l.t]=(a[l.t]||0)+(l.n||1)}),{svg:r.join(""),used:a}}function Nx(n){const t=Kn(),e=Object.keys(n).sort((i,s)=>i.localeCompare(s,"sk",{numeric:!0}));return e.length?`<div class="vzk-leg"><b>Spoje</b>${e.map(i=>{const s=t.ty[i];return`<div>${Ua(s?s.g:"I",16)}<b>${Ut(i)}</b> ${n[i]}×<span>${Ut(s?s.it.map(r=>r.n+"× "+((t.pr[r.pr]||{}).sk||r.pr)).join(" + "):"")}</span></div>`}).join("")}</div>`:""}function jd(n,t,e){const i=Kn(),s=mx(at.SP,i),r=hc(t),a=new Set(r.map(u=>u.key)),o=at.SP.list.filter(u=>!u.pr&&!a.has(u.key)).length,l=Object.fromEntries(Hl);n.innerHTML=`<div class="vzk-chk vzk-spv">${at.SP.list.length?"":"<p>Zatiaľ žiadne spoje. V <b>3D</b> zapni tlačidlo <b>Spoje</b>, vyber prostriedok alebo typ spoja a klikni na prvok.</p>"}
    ${o?`<p class="err">${o} spojov stratilo miesto (strecha sa zmenila) – v 3D sa nezobrazia, vo výpise ostávajú.</p>`:""}
    <h3>Výpis kovania a spojovacieho materiálu – montáž</h3>
    <table class="vzk-tab"><thead><tr><th>Detail</th><th>Symbol</th><th class="r">Počet</th><th>Rozpis prostriedkov na 1 symbol</th></tr></thead><tbody>${s.mont.map(u=>`<tr><td><b>${Ut(u.t)}</b></td><td>${Ua(u.ty?u.ty.g:"I")}</td><td class="r">${u.n}</td><td>${Ut(u.ty?u.ty.it.map(d=>d.n+"× "+((i.pr[d.pr]||{}).sk||d.pr)).join(" + "):"typ chýba v databáze")}</td></tr>`).join("")||'<tr><td colspan="4">–</td></tr>'}</tbody></table>
    ${s.loose.length?`<h3>Jednotlivo položené prostriedky</h3><table class="vzk-tab"><thead><tr><th>Položka</th><th class="r">Počet</th></tr></thead><tbody>${s.loose.map(u=>`<tr><td>${Ut(u.p.sk)}</td><td class="r">${u.n}</td></tr>`).join("")}</tbody></table>`:""}
    <h3>Výpis kovania a spojovacieho materiálu – sklad</h3>
    <table class="vzk-tab"><thead><tr><th>Skupina</th><th>Položka</th><th>Položka (HU)</th><th class="r">Počet</th></tr></thead><tbody>${s.rows.map(u=>`<tr><td>${Ut(l[u.p.g]||u.p.g)}</td><td>${Ut(u.p.sk)}</td><td>${Ut(u.p.hu||"")}</td><td class="r">${u.n}</td></tr>`).join("")||'<tr><td colspan="4">–</td></tr>'}
      ${s.plyn?`<tr><td>Doplnky</td><td>Plyn (náplň na ${s.konv} konvexov, 1 náplň / 1250 ks)</td><td>Gáz</td><td class="r">${s.plyn}</td></tr>`:""}</tbody></table>
    <p class="vzk-note"><button data-sp="db">Databáza spojov…</button> · ${e?'<button data-sp="3d">Kladať spoje v 3D</button>':""}</p></div>`,n.querySelector('[data-sp="db"]').onclick=()=>Yd(()=>jd(n,t,e));const h=n.querySelector('[data-sp="3d"]');h&&(h.onclick=e)}let Ai="ty",oe=null;function Yd(n){let t=document.getElementById("vzk-spdb");t&&t.remove(),t=document.createElement("div"),t.id="vzk-spdb",t.className="vzk-ov",document.body.appendChild(t);const e=()=>{t.remove(),oe=null,n&&n()},i=()=>{const a=Kn(),o=Vl(a),l=Object.values(a.pr).sort((d,c)=>d.g.localeCompare(c.g)||d.sk.localeCompare(c.sk,"sk",{numeric:!0})),h=d=>l.map(c=>`<option value="${Ut(c.id)}"${c.id===d?" selected":""}>${Ut(c.sk)}</option>`).join("");let u=`<div class="vzk-dlg"><div class="hd"><b>Databáza spojov</b><span>spoločná pre všetky zákazky (šablóna kancelárie)</span><button data-db="x">✕</button></div>
      <div class="tabs"><button data-dbt="ty" class="${Ai==="ty"?"on":""}">Typy spojov (${o.length})</button><button data-dbt="pr" class="${Ai==="pr"?"on":""}">Prostriedky (${l.length})</button></div><div class="bd">`;if(Ai==="ty")if(oe){const d=oe;u+=`<div class="ed"><div class="row"><label>Kód <input data-e="id" value="${Ut(d.id)}" size="6"${d._old?" disabled":""}></label><label>Skupina <select data-e="g">${Il.map(([c,f])=>`<option value="${c}"${d.g===c?" selected":""}>${c} – ${Ut(f)}</option>`).join("")}</select></label>
          <label>Kladie sa <select data-e="kd">${Object.entries(Bl).map(([c,f])=>`<option value="${c}"${d.kd===c?" selected":""}>${Ut(f)}</option>`).join("")}</select></label><label class="w">Popis <input data-e="sk" value="${Ut(d.sk||"")}"></label></div>
          <table class="vzk-tab"><thead><tr><th class="r">Počet na 1 symbol</th><th>Prostriedok</th><th></th></tr></thead><tbody>${d.it.map((c,f)=>`<tr><td class="r"><input data-ei="${f}" data-k="n" value="${c.n}" size="3"></td><td><select data-ei="${f}" data-k="pr">${h(c.pr)}</select></td><td><button data-eidel="${f}">✕</button></td></tr>`).join("")}</tbody></table>
          <div class="row"><button data-e="add">＋ prostriedok</button></div>
          <p class="nn">Presné kladenie každého kusu v 3D (editor detailu) pribudne v ďalšom kroku – zatiaľ program kusy rozloží sám podľa skupiny a miesta spoja.</p>
          <div class="row"><button class="pri" data-e="save">Uložiť</button><button data-e="cancel">Zrušiť</button>${d._old&&Mx(d.id)&&a.ty[d.id].own?'<button data-e="reset">Pôvodné z katalógu</button>':""}${d._old?'<button data-e="del" class="dg">Zmazať typ</button>':""}</div></div>`}else u+='<div class="row"><button class="pri" data-db="newty">＋ Nový typ spoja</button><span class="nn">Klik na typ = upraviť. Zmena platí pre všetky zákazky.</span></div><table class="vzk-tab"><thead><tr><th>Kód</th><th></th><th>Popis</th><th>Kladie sa</th><th>Prostriedky na 1 symbol</th></tr></thead><tbody>'+o.map(d=>`<tr data-dbty="${Ut(d.id)}" class="ck"><td><b>${Ut(d.id)}</b>${d.own?' <i class="own">upravené</i>':""}</td><td>${Ua(d.g)}</td><td>${Ut(d.sk||"")}</td><td>${Ut(Bl[d.kd]||"")}</td><td>${Ut(d.it.map(c=>c.n+"× "+((a.pr[c.pr]||{}).sk||c.pr)).join(" + "))}</td></tr>`).join("")+"</tbody></table>";else if(oe){const d=oe;u+=`<div class="ed"><div class="row"><label class="w">Názov SK <input data-e="sk" value="${Ut(d.sk||"")}"></label><label class="w">Názov HU <input data-e="hu" value="${Ut(d.hu||"")}"></label></div>
          <div class="row"><label>Skupina <select data-e="g">${Hl.map(([c,f])=>`<option value="${c}"${d.g===c?" selected":""}>${Ut(f)}</option>`).join("")}</select></label><label>Tvar <select data-e="k">${_u.map(([c,f])=>`<option value="${c}"${d.k===c?" selected":""}>${Ut(f)}</option>`).join("")}</select></label>
          ${["d","l","a","b","w","h","t"].map(c=>`<label>${{d:"Ø d",l:"dĺžka l",a:"rameno a",b:"rameno b",w:"šírka w",h:"výška h",t:"hrúbka t"}[c]} <input data-e="${c}" value="${d[c]??""}" size="4"></label>`).join("")}</div>
          <div class="row"><button class="pri" data-e="save">Uložiť</button><button data-e="cancel">Zrušiť</button>${d._old?'<button data-e="del" class="dg">Zmazať</button>':""}</div></div>`}else u+='<div class="row"><button class="pri" data-db="newpr">＋ Nový prostriedok</button><span class="nn">Rozmery v mm – podľa nich sa kus kreslí v 3D.</span></div><table class="vzk-tab"><thead><tr><th>Skupina</th><th>Názov</th><th>Názov HU</th><th>Tvar</th><th>Rozmery</th></tr></thead><tbody>'+l.map(d=>`<tr data-dbpr="${Ut(d.id)}" class="ck"><td>${Ut((Hl.find(c=>c[0]===d.g)||[0,d.g])[1])}</td><td>${Ut(d.sk)}${d.own?' <i class="own">upravené</i>':""}</td><td>${Ut(d.hu||"")}</td><td>${Ut((_u.find(c=>c[0]===d.k)||[0,d.k])[1])}</td><td>${["d","l","a","b","w","h","t"].filter(c=>d[c]!=null).map(c=>c+" "+d[c]).join(", ")}</td></tr>`).join("")+"</tbody></table>";t.innerHTML=u+"</div></div>",r()},s=a=>{const o=t.querySelector(`[data-e="${a}"]`);return o?o.value:void 0},r=()=>{t.querySelector('[data-db="x"]').onclick=e,t.onclick=u=>{u.target===t&&e()},t.querySelectorAll("[data-dbt]").forEach(u=>u.onclick=()=>{Ai=u.dataset.dbt,oe=null,i()});const a=t.querySelector('[data-db="newty"]');a&&(a.onclick=()=>{const u=Kn();let d=1;for(;u.ty["I"+String(d).padStart(2,"0")];)d++;oe={id:"I"+String(d).padStart(2,"0"),g:"I",kd:"*",sk:"",it:[{pr:"THT8-120",n:2}]},i()});const o=t.querySelector('[data-db="newpr"]');if(o&&(o.onclick=()=>{oe={id:"P"+Date.now().toString(36).toUpperCase(),sk:"",hu:"",g:"sp",k:"tht",d:8,l:120},i()}),t.querySelectorAll("[data-dbty]").forEach(u=>u.onclick=()=>{oe=Object.assign(JSON.parse(JSON.stringify(Kn().ty[u.dataset.dbty])),{_old:!0}),i()}),t.querySelectorAll("[data-dbpr]").forEach(u=>u.onclick=()=>{oe=Object.assign(JSON.parse(JSON.stringify(Kn().pr[u.dataset.dbpr])),{_old:!0}),i()}),!oe)return;const l=()=>{Ai==="ty"?(["id","g","kd","sk"].forEach(u=>{const d=s(u);d!=null&&(oe[u]=u==="id"?d.trim().toUpperCase():d)}),t.querySelectorAll("[data-ei]").forEach(u=>{const d=oe.it[+u.dataset.ei];d&&(d[u.dataset.k]=u.dataset.k==="n"?Math.max(0,Math.round(+String(u.value).replace(",",".")||0)):u.value)})):(["sk","hu","g","k"].forEach(u=>{oe[u]=s(u)}),["d","l","a","b","w","h","t"].forEach(u=>{const d=String(s(u)||"").replace(",",".").trim();d===""?delete oe[u]:oe[u]=+d}))},h=(u,d)=>{const c=t.querySelector(`[data-e="${u}"]`);c&&(c.onclick=d)};h("cancel",()=>{oe=null,i()}),h("add",()=>{l(),oe.it.push({pr:"THT8-120",n:1}),i()}),t.querySelectorAll("[data-eidel]").forEach(u=>u.onclick=()=>{l(),oe.it.splice(+u.dataset.eidel,1),i()}),h("save",()=>{if(l(),Ai==="ty"){if(!oe.id)return;const u=Object.assign({},oe);delete u._old,u.it=u.it.filter(d=>d.pr&&d.n>0),Bd(u)}else{if(!oe.sk)return;const u=Object.assign({},oe);delete u._old,_x(u)}oe=null,i()}),h("del",()=>{Ai==="ty"?vx(oe.id):xx(oe.id),oe=null,i()}),h("reset",()=>{yx(oe.id),oe=null,i()})};i()}let Ws=null;async function Ox(){if(Ws)return Ws;Ws=await Ec(()=>import("./pdf-BnPRJEQ6.js"),[],import.meta.url);const n=await Ec(()=>import("./pdf.worker.min-DgRcL-GR.js"),[],import.meta.url);return Ws.GlobalWorkerOptions.workerSrc=n.default,Ws}const Kt=n=>String(n??"").replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Eu=n=>typeof n=="string"?n.split("/").map(t=>de(+t)).join(" / "):de(n),de=(n,t=0)=>n==null||!isFinite(n)?"–":(Math.round(n*10**t)/10**t).toLocaleString("sk-SK",{minimumFractionDigits:t,maximumFractionDigits:t}),Uo=n=>{try{return localStorage.getItem(n)||""}catch{return""}},hr=(n,t)=>{try{localStorage.setItem(n,t)}catch{}},nr="#1F5FA8",Su="#E9CF97",Fx="#F4E6C2",Kd="#3A2E1E",zx="#2E7D4F",No="#C62828",Jr="#E07B00",vt={zk:Uo("lnsm_vzk"),busy:!1,msg:"",find:null,used:{},R:null,sel:null,view:Uo("lnsm_vzk_v")||"3d",err:"",brOn:(()=>{try{return JSON.parse(Uo("lnsm_vzk_br")||"{}")||{}}catch{return{}}})()},Oo=new WeakMap,wu=(n,t)=>(Oo.has(t)||Oo.set(t,lc(n,t)),Oo.get(t));let De=null,je=null;async function fc(n,t){for(let e=0;e<2;e++){let i;try{i=await fetch("api/vaz",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(n)})}catch{throw new Error("program na pozadí nebeží – spusti LNS Väzník znova")}if(t&&i.ok&&(i.headers.get("Content-Type")||"").startsWith("application/octet-stream"))return i.arrayBuffer();const s=await i.json().catch(()=>({error:"neplatná odpoveď servera"}));if(s.restart&&e===0){await new Promise(r=>setTimeout(r,2500));continue}if(s.error)throw new Error(s.error);return s}}const Qr=n=>fc({op:"file",p:n},!0);Ax(n=>fc(n));function Ix(n,t){const e=n.files||[],i=g=>g.rel.toLowerCase(),s=g=>g.slice().sort((v,m)=>m.t-v.t)[0]||null,r=g=>/(^|\/)0?5[_ ]/.test(g.rel),a=g=>/(^|\/)0?6[_ ]/.test(g.rel);let o=e.filter(g=>/\.pmr$/i.test(g.rel));const l=o.filter(r);l.length&&(o=l);const h=o.filter(g=>/pamir/i.test(g.rel));h.length&&(o=h);const u=o.filter(g=>g.rel.split("/").pop().toUpperCase().replace(/\.PMR$/,"")===t),d=u.length?s(u):s(o),c=e.filter(a),f=c.filter(g=>/\.pdf$/i.test(g.rel));return{pmr:d,pmrAll:o,mxf:s(c.filter(g=>/\.mxf$/i.test(g.rel))),vv:s(f.filter(g=>/vyrob|výrob/i.test(g.rel.split("/").pop()))),tl:s(f.filter(g=>/trusslist/i.test(i(g))&&!/montaz/i.test(i(g)))),tlm:s(f.filter(g=>/trusslist.*montaz/i.test(i(g)))),vk:f.filter(g=>/výkres krovu|vykres krovu/i.test(g.rel)),v3d:s(f.filter(g=>/3d v[ýy]kres/i.test(g.rel))),plr:s(f.filter(g=>/plr/i.test(g.rel.split("/").pop()))),mat:s(c.filter(g=>/material.*\.xlsx$/i.test(i(g)))),laser:c.filter(g=>/laser\/.*\.dxf$/i.test(i(g)))}}async function Gl(n){if(n=String(n||"").replace(/\s+/g,"").toUpperCase(),!(!n||vt.busy)){Object.assign(vt,{zk:n,busy:!0,err:"",msg:"Hľadám zákazku "+n+"…",R:null,sel:null,find:null,used:{}}),hr("lnsm_vzk",n),Ke();try{const t=await fc({op:"find",zk:n});if(!t.ok)throw new Error(t.msg||"Zákazka sa nenašla.");const e=Ix(t,n);if(vt.find=t,vt.used=e,!e.pmr)throw new Error("V priečinku "+t.name+" sa nenašiel projekt Pamiru (.pmr v 05_Statika).");vt.msg="Čítam "+e.pmr.rel+"…",Ke();const i=p_(await d_(await Qr(e.pmr.p),l=>{vt.msg="Pamir: "+l,Fo()}));let s=null,r=null,a=null;const o=[];if(e.mxf){vt.msg="Čítam MXF…",Fo();try{s=L_(new TextDecoder("utf-8").decode(await Qr(e.mxf.p)))}catch(l){o.push("MXF: "+l.message)}}if(e.vv||e.tl){const l=await Ox();if(e.vv){vt.msg="Čítam výrobný výkres…",Fo();try{r=N_(await qh(l,await Qr(e.vv.p)))}catch(h){o.push("výrobný výkres: "+h.message)}}if(e.tl)try{a=O_(await qh(l,await Qr(e.tl.p)))}catch(h){o.push("TrussList: "+h.message)}}await Cx(n),at.err&&o.push(at.err),vt.src={pmr:i,mxf:s,vyr:r,tl:a},vt.edit=null,pc(),vt.warn=o,vt.msg="",vt.sel=null}catch(t){console.error(t),vt.err=t.message||String(t),vt.msg=""}vt.busy=!1,Ke()}}const Zd=n=>{const t=at.SP;return t.d2=t.d2||{},t.d2[n]=t.d2[n]||[]};function pc(){vt.R=J_(Object.assign({},vt.src,{tr:at.SP.tr||null,trNew:at.SP.trNew||null})),qd()}const vn=()=>at.SP.lock!==!1;function qd(){const n=vt.R;if(!n)return;const t=vt.src.pmr;n.pmr=Object.assign({},t,{layout:Object.assign({},t.layout,{walls:hx(t.layout.walls||[],at.SP.walls)})}),fx(n)}let ta=null;const Tu=()=>at.SP.walls||(ta&&ta.src===vt.src.pmr?ta.L:(ta={src:vt.src.pmr,L:(vt.src.pmr.layout.walls||[]).map(cx)}).L),ms={sel:-1,tool:null};function Qx(n){De=n,Ke()}function Fo(){const n=De&&De.querySelector(".vzk-msg");n&&(n.textContent=vt.msg)}function Bx(){const n=vt.used||{},t=(e,i,s)=>`<span class="vzk-chip${e?" ok":""}" title="${Kt(e?Array.isArray(e)?e.map(r=>r.rel).join(`
`):e.rel:"nenájdené")}">${e?"✓":"–"} ${Kt(i)}${s?" "+s:""}</span>`;return vt.find?t(n.pmr,"Pamir .pmr")+t(n.mxf,"MXF")+t(n.vv,"výrobný výkres")+t(n.tl,"TrussList")+t(n.vk&&n.vk.length?n.vk:null,"výkres krovu")+t(n.v3d,"3D výkres")+t(n.mat,"materiál .xlsx")+t(n.laser&&n.laser.length?n.laser:null,"laser DXF",n.laser&&n.laser.length?"("+n.laser.length+")":""):""}function Ke(){if(!De||!De.isConnected)return;const n=vt.R,t=n&&vt.sel?n.types.find(l=>l.mark===vt.sel):null,e=`<div class="vzk-top"><label>Zákazkové číslo <input id="vzk-zk" value="${Kt(vt.zk)}" placeholder="napr. 25ZK004" autocomplete="off" spellcheck="false"></label>
    <button class="pri" id="vzk-go"${vt.busy?" disabled":""}>Načítať</button>
    ${vt.find?`<span class="vzk-dir" title="${Kt(vt.find.dir)}">${Kt(vt.find.name)}</span>`:""}<span class="vzk-chips">${Bx()}</span><span class="vzk-msg">${Kt(vt.msg)}</span></div>`;let i="";if(vt.err)i=`<div class="vzk-empty err">${Kt(vt.err)}</div>`;else if(!n)i=`<div class="vzk-empty">${vt.busy?"Načítavam…":"Zadaj zákazkové číslo a stlač <b>Načítať</b>. Program nájde priečinok zákazky v umiestneniach projektov (Nastavenia vpravo hore), načíta projekt Pamiru (05_Statika) a výrobné podklady (06_Výroba) a postaví strechu."}</div>`;else{const l=n.chk,h=n.types.filter(g=>!g.edited&&!g.isNew),u=h.filter(g=>l[g.mark].ok).length,d=n.types.length-h.length,c=n.types.map(g=>{const v=l[g.mark];return`<tr data-mk="${Kt(g.mark)}" class="${vt.sel===g.mark?"on":""}"><td><b>${Kt(g.mark)}</b>${g.isNew?' <i class="vzk-tg nw" title="nový väzník (nakreslený v programe)">nový</i>':g.edited?' <i class="vzk-tg ed" title="upravený v editore – líši sa od výroby">upr.</i>':""}</td><td class="r">${g.count}</td><td class="r">${de(g.span)}</td><td class="r">${de(g.height)}</td>
      ${g.edited||g.isNew?`<td class="st" title="${g.isNew?"nový väzník – výrobné podklady preň nie sú":"upravený v editore – výrobné podklady platia pre pôvodný tvar"}">–</td>`:`<td class="st ${v.ok?"ok":"bad"}" title="${Kt(v.ok?"sedí s výrobnými podkladmi":"nesedí – pozri Kontrolu")}">${v.ok?"✓":"✗"}</td>`}</tr>`}).join(""),f=[["3d","3D"],["plan","Pôdorys"],["truss","Väzník"],["sp","Výpis spojov"],["chk","Kontrola"]];i=`<div class="vzk-body"><aside class="vzk-side"><div class="vzk-ph">${Kt(n.meta.TextValue0||"")} · ${Kt(n.meta.TextValue1||"")}<small>${Kt(n.job)} · Pamir ${Kt(String(n.meta.ProgramVersionName||"").split(" ")[0])}</small></div>
        <table class="vzk-list"><thead><tr><th>Väzník</th><th class="r">ks</th><th class="r">dĺžka</th><th class="r">výška</th><th title="kontrola s výrobnými podkladmi">✓</th></tr></thead><tbody>${c}</tbody></table>
        <div class="vzk-new"><button id="vzk-new" title="nakresliť nový väzník (šablóna na začiatok, potom ľubovoľne upraviť) a osadiť ho do strechy">＋ Nový väzník</button></div>
        <div class="vzk-sum">${n.types.reduce((g,v)=>g+v.count,0)} kusov · ${n.types.length} typov · kontrola ${u}/${h.length}${d?" · upravené / nové "+d:""}${(vt.warn||[]).length?'<br><span class="err">'+vt.warn.map(Kt).join("<br>")+"</span>":""}</div></aside>
      <main class="vzk-main"><div class="vzk-tabs">${f.map(([g,v])=>`<button data-v="${g}" class="${vt.view===g?"on":""}">${v}</button>`).join("")}<span class="vzk-tt">${t?Kt(t.mark)+" – "+t.count+" ks":""}</span><button class="vzk-lock${vn()?"":" off"}" id="vzk-lock" title="${vn()?"Zamknuté: väzníky a steny sa nedajú meniť (spoje a 2D kresba áno). Klik = odomknúť.":"Odomknuté: väzníky a steny sa dajú upravovať. Klik = zamknúť."}">${vn()?'<svg width="13" height="13" viewBox="0 0 16 16"><rect x="3" y="7" width="10" height="7" rx="1" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M5 7V5a3 3 0 0 1 6 0v2" fill="none" stroke="currentColor" stroke-width="1.3"/></svg> Zamknuté':'<svg width="13" height="13" viewBox="0 0 16 16"><rect x="3" y="7" width="10" height="7" rx="1" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M5 7V5a3 3 0 0 1 5.8-1" fill="none" stroke="currentColor" stroke-width="1.3"/></svg> Odomknuté'}</button><button class="vzk-sptg${at.on?" on":""}" id="vzk-sptg" title="kladenie spojov v 3D">Spoje</button></div>
        <div class="vzk-view" id="vzk-view"></div></main></div>`}De.innerHTML=`<div class="vzk">${e}${i}</div>`;const s=De.querySelector("#vzk-zk");if(s.onkeydown=l=>{l.stopPropagation(),l.key==="Enter"&&Gl(s.value)},De.querySelector("#vzk-go").onclick=()=>Gl(s.value),!n){wa();return}De.querySelectorAll("[data-mk]").forEach(l=>l.onclick=()=>Na(l.dataset.mk===vt.sel?null:l.dataset.mk,!0));const r=De.querySelector("#vzk-new");r&&(r.disabled=vn(),r.title=vn()?"zamknuté – odomkni zámok vpravo hore":r.title,r.onclick=()=>{vn()||Kx()});const a=De.querySelector("#vzk-lock");a&&(a.onclick=()=>{at.SP.lock=!vn(),vn()&&(vt.edit=null,ms.tool=null,ms.sel=-1),on(),Ke()});const o=De.querySelector("#vzk-sptg");o&&(o.onclick=()=>{at.on=!at.on,at.on||(at.P=at.T=null),o.classList.toggle("on",at.on),vt.view!=="3d"?(vt.view="3d",hr("lnsm_vzk_v","3d"),Ke()):je&&je.palDraw&&je.palDraw()}),De.querySelectorAll("[data-v]").forEach(l=>l.onclick=()=>{vt.view=l.dataset.v,hr("lnsm_vzk_v",vt.view),vt.view==="truss"&&!vt.sel&&(vt.sel=n.types[0].mark,vt.autoSel=!0),vt.view==="3d"&&vt.autoSel&&(vt.sel=null,vt.autoSel=!1),Ke()}),vt.view==="truss"&&!vt.sel&&(vt.sel=n.types[0].mark,vt.autoSel=!0),Oa()}function Na(n,t){if(vt.sel=n,vt.autoSel=!1,t&&vt.view!=="truss"){De.querySelectorAll("[data-mk]").forEach(s=>s.classList.toggle("on",s.dataset.mk===n));const e=De.querySelector(".vzk-tt"),i=n&&vt.R.types.find(s=>s.mark===n);e&&(e.textContent=i?i.mark+" – "+i.count+" ks":""),vt.view==="3d"&&je?je.sel(n):Oa()}else Ke()}function Oa(){const n=De.querySelector("#vzk-view");if(n){if(vt.edit)return wa(),Xx(n);vt.view!=="3d"&&wa(),vt.view==="3d"?Hx(n):vt.view==="plan"?Gx(n):vt.view==="truss"?Wx(n):vt.view==="sp"?jd(n,vt.R,()=>{vt.view="3d",hr("lnsm_vzk_v","3d"),Ke()}):qx(n)}}let Ci=null;function Vx(){if(!Ci){const n=document.createElement("canvas");n.width=n.height=256;const t=n.getContext("2d"),e=t.createImageData(256,256);for(let i=0;i<256*256;i++){const s=238+Math.floor((Math.random()+Math.random()-1)*9);e.data[i*4]=s,e.data[i*4+1]=s-1,e.data[i*4+2]=s-4,e.data[i*4+3]=255}t.putImageData(e,0,0),Ci=new rv(n),Ci.wrapS=Ci.wrapT=ca,Ci.repeat.set(1.5,1.5),Ci.colorSpace=rn}return new We({color:16777215,emissive:2500134,map:Ci,roughness:.95,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:2})}function wa(){je&&(je.dispose(),je=null)}function Hx(n){if(je&&je.box===n){je.sel(vt.sel);return}wa();const t=vt.R,e=new ad({antialias:!0,preserveDrawingBuffer:!0,logarithmicDepthBuffer:!0});e.setClearColor(15988215),n.appendChild(e.domElement);const i=new od,s=new an(35,1,.05,2e3);s.up.set(0,0,1),i.add(new _d(16777215,10135218,1.6));const r=new xd(16777215,1.4);r.position.set(-30,-40,60),i.add(r);const a=(b,O)=>{const U=Qe(b,O);return[U[0]/1e3,U[1]/1e3,U[2]/1e3]},o=new Cn;i.add(o);const l={},h={},u={};t.sol.forEach((b,O)=>{const U=t.byMark[b.tm];if(!U)return;b.members.forEach((W,Z)=>{(l[b.tm]=l[b.tm]||[]).push(Cd(W,b,a,Z+O*3)),(h[b.tm]=h[b.tm]||[]).push(b_(W,b,a))});const H=U.members.length&&U.members.every(W=>W.sd),$=H?Math.max(...U.members.map(W=>W.depth))/2:0;(b.plates||U.plates||[]).forEach(W=>{W.at&&[-1,1].forEach(Z=>(u[b.tm]=u[b.tm]||[]).push(H?S_(W,Z,b,a,$):E_(W,Z,b,a)))})});const d=[];t.sol.forEach(b=>{const O=t.byMark[b.tm];!O||!O.site||O.site.forEach(U=>{const H=new wl(U.map(Z=>new bt(Z[0],Z[1]))),$=new ma(H,{depth:2*b.w2+6,bevelEnabled:!1}),W=$.attributes.position;for(let Z=0;Z<W.count;Z++){const it=a(b,[W.getX(Z),W.getY(Z),W.getZ(Z)-b.w2-3]);W.setXYZ(Z,it[0],it[1],it[2])}$.computeVertexNormals(),d.push($)})});const c=[],f={};if(Object.entries(l).forEach(([b,O])=>{const U=cs(O,!1);if(O.forEach(it=>it.dispose()),!U)return;const H=f[b]=new We({color:14861968,roughness:.78,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}),$=new Me(U,H);$.userData.mk=b,o.add($),c.push($);const W=h[b];if(W&&W.length){const it=cs(W,!1);if(W.forEach(I=>I.dispose()),it){const I=new pa(it,new ws({color:4864548,transparent:!0,opacity:.45}));I.userData.mkE=b,o.add(I)}}const Z=u[b];if(Z&&Z.length){const it=cs(Z,!1);if(Z.forEach(I=>I.dispose()),it){const I=new Me(it,new We({color:12108232,roughness:.6,metalness:.25}));I.userData.mkP=b,o.add(I)}}}),d.length){const b=cs(d,!1);d.forEach(O=>O.dispose()),o.add(new Me(b,new We({color:16747008,emissive:6959104,transparent:!0,opacity:.55,depthWrite:!1})))}{const b=t.pmr.layout.walls||[],O=w_(b),U=b.map(it=>it.zb).filter(it=>it!=null),H=U.length?U.sort((it,I)=>U.filter(V=>V===I).length-U.filter(V=>V===it).length)[0]:-3e3,$=(it,I,V)=>{const q=new ma(new wl(it.map(N=>new bt(N[0]/1e3,N[1]/1e3))),{depth:V,bevelEnabled:!1});return q.translate(0,0,I),q},W=Math.max(0,...t.sol.flatMap(it=>it.members.flatMap(I=>I.V.map(V=>a(it,V)[2])))),Z=[];if(b.forEach((it,I)=>{if(!it.poly||it.poly.length<3)return;const V=(it.zb!=null?it.zb:H)/1e3;if(O.has(I)){o.add(new Me($(it.poly,V,W+.5-V),new We({color:11885116,roughness:.9})));return}const q=it.pl!=null||it.gap!=null,N=q?(it.ph||0)/1e3:.045,G=((it.zt||0)-(q&&it.gap||0))/1e3,j=G-(q?N:.045);if(o.add(new Me($(it.poly,V,Math.max(.05,j-V)-.001),Vx())),q?it.pl>1&&!it.tp&&N>0:it.sup){const Y=it.poly,st=(q?it.pl:it.pw||145)/2,K=(dt,ot)=>{const rt=[(dt[0]+ot[0])/2,(dt[1]+ot[1])/2],ft=Math.hypot(ot[0]-dt[0],ot[1]-dt[1])||1,wt=[(ot[0]-dt[0])/ft,(ot[1]-dt[1])/ft];return[[rt[0]-wt[0]*st,rt[1]-wt[1]*st],[rt[0]+wt[0]*st,rt[1]+wt[1]*st]]},X=K(Y[0],Y[1]),z=K(Y[3]||Y[2],Y[2]);Z.push($([X[0],X[1],z[1],z[0]],j,q?N:.045))}}),Z.length){const it=cs(Z,!1);if(Z.forEach(I=>I.dispose()),it){const I=new Me(it,new We({color:13215339,roughness:.8}));I.userData.pom=1,o.add(I),o.add(new pa(new fd(it,30),new ws({color:5916208,transparent:!0,opacity:.5})))}}}const g={};if(Co.forEach(b=>{const O=new Cn;O.visible=vt.brOn[b.k]!==!1,g[b.k]=O,o.add(O)}),(t.pmr.layout.braces||[]).forEach(b=>{const O=Math.hypot(b.b[0]-b.a[0],b.b[1]-b.a[1],b.b[2]-b.a[2]);if(O<100)return;const U=wu(t,b),H=Ud(b,U),$=it=>new J(it[0],it[1],it[2]),W=new En(O/1e3,H.h/1e3,H.t/1e3),Z=new he().makeBasis($(H.X),$(H.H),$(H.T));Z.setPosition((b.a[0]+b.b[0])/2e3,(b.a[1]+b.b[1])/2e3,(b.a[2]+b.b[2])/2e3),W.applyMatrix4(Z),g[U].add(new Me(W,new We({color:Co.find(it=>it.k===U).col,roughness:.7})))}),(t.pmr.layout.braces||[]).length){const b={};(t.pmr.layout.braces||[]).forEach(U=>{const H=wu(t,U);b[H]=(b[H]||0)+1});const O=document.createElement("div");O.className="vzk-brbar",O.innerHTML="<b>Zavetrenie</b>"+Co.filter(U=>b[U.k]).map(U=>`<label><input type="checkbox" data-br="${U.k}"${vt.brOn[U.k]!==!1?" checked":""}><i style="background:${U.css}"></i>${U.n} <small>${b[U.k]}</small></label>`).join(""),n.appendChild(O),O.addEventListener("pointerdown",U=>U.stopPropagation()),O.querySelectorAll("[data-br]").forEach(U=>U.onchange=()=>{vt.brOn[U.dataset.br]=U.checked,hr("lnsm_vzk_br",JSON.stringify(vt.brOn)),g[U.dataset.br].visible=U.checked,y=!0})}const v=new Rs().setFromObject(o),m=v.getCenter(new J),p=v.getSize(new J).length(),E=new Hv(s,e.domElement);E.mouseButtons={LEFT:Zn.ROTATE,MIDDLE:Zn.PAN,RIGHT:Zn.PAN},E.rotateSpeed=.58,E.target.copy(m),s.position.set(m.x-p*.55,m.y-p*.85,m.z+p*.55),s.near=p/500,s.far=p*20,s.updateProjectionMatrix(),E.update();let y=!0,M=!0;E.addEventListener("change",()=>{y=!0});const P=()=>{const b=n.getBoundingClientRect();b.width<2||b.height<2||(e.setSize(b.width,b.height,!1),e.domElement.style.width=b.width+"px",e.domElement.style.height=b.height+"px",s.aspect=b.width/b.height,s.updateProjectionMatrix(),y=!0)},S=new ResizeObserver(P);S.observe(n),P();const k=()=>{if(M){if(!n.isConnected){R.dispose();return}y&&(y=!1,e.render(i,s)),requestAnimationFrame(k)}},T=kx({R:t,G:o,cam:s,dom:e.domElement,need:()=>{y=!0},changed:()=>A()}),x=()=>Object.values(f).concat(o.children.filter(b=>b.isMesh&&b.userData.pom).map(b=>b.material)),_=b=>{x().forEach(O=>{O.transparent=b,O.opacity=b?.3:1,O.depthWrite=!b,O.needsUpdate=!0}),y=!0},A=()=>{Dx(n,T,A,{xray:_});const b=De&&De.querySelector("#vzk-sptg");b&&b.classList.toggle("on",at.on),at.on||T.leave()};A();const C=lx({box:n,cam:s,dom:e.domElement,objs:()=>o.children.filter(b=>b.isMesh),need:()=>{y=!0},scene:i});E.addEventListener("change",()=>C.upd()),e.domElement.addEventListener("pointermove",b=>T.move(b)),e.domElement.addEventListener("pointerleave",()=>T.leave());const w=b=>{n.isConnected&&(b.target&&/INPUT|SELECT|TEXTAREA/.test(b.target.tagName)||(C.key(b)||T.key(b))&&b.preventDefault())};window.addEventListener("keydown",w);let L=null;e.domElement.addEventListener("pointerdown",b=>{L=[b.clientX,b.clientY,b.button]}),e.domElement.addEventListener("pointerup",b=>{if(!L||L[2]!==0||Math.hypot(b.clientX-L[0],b.clientY-L[1])>4){L=null;return}L=null;const O=e.domElement.getBoundingClientRect(),U=new ga;if(U.setFromCamera(new bt((b.clientX-O.left)/O.width*2-1,-(b.clientY-O.top)/O.height*2+1),s),C.click(b)||T.click(b,U))return;const H=U.intersectObjects(c,!1)[0];Na(H?H.object.userData.mk:null,!0)});const R={box:n,scene:i,cam:s,renderer:e,ctl:E,need:()=>{y=!0},sel:b=>{Object.entries(f).forEach(([O,U])=>{const H=b===O;U.color.set(H?9286882:14861968),U.emissive.set(H?666202:0),U.transparent=!!b&&!H,U.opacity=b&&!H?.5:1,U.depthWrite=!(b&&!H),U.needsUpdate=!0}),y=!0},palDraw:A,m3:C,dispose:()=>{M=!1,T.dispose(),C.dispose(),window.removeEventListener("keydown",w),S.disconnect(),E.dispose(),i.traverse(b=>{b.geometry&&b.geometry.dispose(),b.material&&b.material.dispose()}),e.dispose(),e.domElement.parentNode&&e.domElement.remove(),je===R&&(je=null)}};R.spL=T,je=R,R.sel(vt.sel),k()}const $x=n=>`${(+n[0]).toFixed(1)},${(-n[1]).toFixed(1)}`,Ni=(n,t)=>`<polygon points="${n.map($x).join(" ")}" ${t}/>`,yn='vector-effect="non-scaling-stroke"';function Jd(n,t){let e=t.slice();const i=()=>n.setAttribute("viewBox",e.map(o=>o.toFixed(1)).join(" ")),s=o=>{const l=n.getBoundingClientRect(),h=Math.max(e[2]/l.width,e[3]/l.height),u=(l.width*h-e[2])/2,d=(l.height*h-e[3])/2;return[e[0]-u+(o.clientX-l.left)*h,e[1]-d+(o.clientY-l.top)*h,h]};n.addEventListener("wheel",o=>{o.preventDefault();const[l,h]=s(o),u=Math.exp((o.deltaY>0?1:-1)*Math.min(.35,Math.abs(o.deltaY)/400));e=[l-(l-e[0])*u,h-(h-e[1])*u,e[2]*u,e[3]*u],i()},{passive:!1});let r=null,a=0;n.addEventListener("pointerdown",o=>{if(o.button!==1)return;o.preventDefault();const l=performance.now();if(l-a<400){e=t.slice(),i(),a=0;return}a=l,r={x:o.clientX,y:o.clientY,vb:e.slice(),s:s(o)[2]},n.setPointerCapture(o.pointerId)}),n.addEventListener("pointermove",o=>{r&&(e=[r.vb[0]-(o.clientX-r.x)*r.s,r.vb[1]-(o.clientY-r.y)*r.s,e[2],e[3]],i())}),n.addEventListener("pointerup",()=>{r=null}),i()}const Qd=(n,t)=>{const e=n.map(a=>a[0]),i=n.map(a=>-a[1]),s=Math.min(...e)-t,r=Math.min(...i)-t;return[s,r,Math.max(...e)+t-s,Math.max(...i)+t-r]};function Ta(n,t,e,i,s=zx,r){const a=[t[0]-n[0],t[1]-n[1]],o=Math.hypot(a[0],a[1]);if(o<1)return"";const l=[a[0]/o,a[1]/o],h=[-l[1],l[0]],u=[n[0]+h[0]*e,n[1]+h[1]*e],d=[t[0]+h[0]*e,t[1]+h[1]*e],c=i*.35,f=m=>`<line x1="${(m[0]-(l[0]+h[0])*c).toFixed(1)}" y1="${(-(m[1]-(l[1]+h[1])*c)).toFixed(1)}" x2="${(m[0]+(l[0]+h[0])*c).toFixed(1)}" y2="${(-(m[1]+(l[1]+h[1])*c)).toFixed(1)}" stroke="${s}" ${yn}/>`;let g=Math.atan2(-l[1],l[0])*180/Math.PI;g>90&&(g-=180),g<-90&&(g+=180);const v=[(u[0]+d[0])/2,(u[1]+d[1])/2];return`<g class="dm"><line x1="${u[0].toFixed(1)}" y1="${(-u[1]).toFixed(1)}" x2="${d[0].toFixed(1)}" y2="${(-d[1]).toFixed(1)}" stroke="${s}" ${yn}/>${f(u)}${f(d)}
    <line x1="${n[0].toFixed(1)}" y1="${(-n[1]).toFixed(1)}" x2="${(u[0]+h[0]*c).toFixed(1)}" y2="${(-(u[1]+h[1]*c)).toFixed(1)}" stroke="${s}" stroke-opacity=".5" ${yn}/><line x1="${t[0].toFixed(1)}" y1="${(-t[1]).toFixed(1)}" x2="${(d[0]+h[0]*c).toFixed(1)}" y2="${(-(d[1]+h[1]*c)).toFixed(1)}" stroke="${s}" stroke-opacity=".5" ${yn}/>
    <text x="${v[0].toFixed(1)}" y="${(-v[1]).toFixed(1)}" dy="-0.3em" font-size="${i}" fill="${s}" text-anchor="middle" transform="rotate(${g.toFixed(2)} ${v[0].toFixed(1)} ${(-v[1]).toFixed(1)})">${Kt(de(o))}</text></g>`}function Gx(n){const t=vt.R,e=[],i=[];(t.pmr.layout.walls||[]).forEach(f=>{f.poly&&(i.push(Ni(f.poly,`fill="#E7EAEE" stroke="#A8B0B8" ${yn}`)),f.poly.forEach(g=>e.push(g)))});const s=t.sol.map(f=>({S:f,pl:jh(f),T:t.types.find(g=>g.mark===f.tm)})).filter(f=>f.pl&&f.pl.out&&f.pl.out.length>2);if(s.forEach(f=>f.pl.out.forEach(g=>e.push(g))),!e.length){n.innerHTML='<div class="vzk-empty">Pôdorys je prázdny.</div>';return}const r=Qd(e,1600),a=Math.max(120,Math.min(260,Math.max(r[2],r[3])/90));s.forEach(({S:f,pl:g,T:v})=>{const m=vt.sel===f.tm,p=!!f.lie;p&&g.mem&&g.mem.forEach(E=>i.push(Ni(E,`fill="${m?"#BFD5EE":"#F2D45C"}" stroke="${m?nr:"#6B5A1E"}" stroke-width="${m?1.4:.7}" ${yn}`))),i.push(`<g class="tr" data-mk="${Kt(f.tm)}">${Ni(g.out,`fill="${p?"none":m?"#BFD5EE":v&&v.brace?"#DDE6D2":Fx}" fill-opacity="${p?0:.95}" stroke="${m?nr:Kd}" stroke-width="${m?1.6:.9}" ${yn}`)}</g>`)}),s.forEach(({S:f,pl:g})=>{let v=[g.out.reduce((E,y)=>E+y[0],0)/g.out.length,g.out.reduce((E,y)=>E+y[1],0)/g.out.length];if(f.lie){const E=g.out.map(S=>(S[0]-v[0])*f.u[0]+(S[1]-v[1])*f.u[1]),y=Math.min(...E),M=Math.max(...E),P=y+(M-y)*.32;v=[v[0]+f.u[0]*P,v[1]+f.u[1]*P]}let m=Math.atan2(-f.u[1],f.u[0])*180/Math.PI;m>90&&(m-=180),m<=-90&&(m+=180);const p=f.lie?0:a*.15;i.push(`<text x="${(v[0]+f.n[0]*p).toFixed(1)}" y="${(-(v[1]+f.n[1]*p)).toFixed(1)}" font-size="${(a*.9).toFixed(0)}" fill="${vt.sel===f.tm?nr:"#1D2B30"}" font-weight="600" text-anchor="middle" dominant-baseline="middle" stroke="#fff" stroke-width="${(a*.25).toFixed(0)}" paint-order="stroke" transform="rotate(${m.toFixed(2)} ${(v[0]+f.n[0]*p).toFixed(1)} ${(-(v[1]+f.n[1]*p)).toFixed(1)})" pointer-events="none">${Kt(f.tm)}</text>`)});const o=t.sol.filter(f=>!f.lie&&!(t.byMark[f.tm]||{}).brace),l={};o.forEach(f=>{const g=Math.round((Math.atan2(f.u[1],f.u[0])*180/Math.PI%180+180)%180);(l[g]=l[g]||[]).push(f)});const h=Object.values(l).sort((f,g)=>g.length-f.length)[0];if(h&&h.length>1){const f=h[0].u,g=[-f[1],f[0]],v=s.flatMap(w=>w.pl.out),m=Math.min(...v.map(w=>w[0]*f[0]+w[1]*f[1])),p=[...new Set(h.map(w=>Math.round((w.P0[0]*g[0]+w.P0[1]*g[1])*10)/10))].sort((w,L)=>w-L),E=w=>[g[0]*w+f[0]*(m-a*3),g[1]*w+f[1]*(m-a*3)],y=t.sol.filter(w=>w.lie).map(w=>jh(w).out).filter(Boolean).flat().map(w=>w[0]*g[0]+w[1]*g[1]),M=y.length?[Math.min(...y,p[0]),Math.max(...y,p[p.length-1])]:null,P=(t.pmr.layout.walls||[]).flatMap(w=>(w.poly||[]).map(L=>L[0]*g[0]+L[1]*g[1])),S=P.length?Math.min(...P):null,k=P.length?Math.max(...P):null,T=S!=null&&S<p[0]-1&&S>p[0]-1500&&k>p[p.length-1]+1&&k<p[p.length-1]+1500,x=(T?[S]:[]).concat(p,T?[k]:[]),_=M?M[0]:x[0],A=M?M[1]:x[x.length-1];for(let w=0;w+1<x.length;w++)i.push(Ta(E(x[w+1]),E(x[w]),0,a*.8));const C=[_].concat(T?[S,k]:[],[A]).filter((w,L,R)=>!L||w-R[L-1]>1);for(let w=0;w+1<C.length;w++)i.push(Ta(E(C[w+1]),E(C[w]),a*2.4,a*.9))}const u=Ux(t,a);i.push(u.svg),n.innerHTML=`<svg class="vzk-svg" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">${i.join("")}</svg>${Nx(u.used)}<div class="vzk-hint">kolieskom priblížiť · stredným tlačidlom posun (dvojklik = celé) · klik na väzník = výber</div>`;const d=n.querySelector("svg");Jd(d,r),Nd(n,d,{snaps:(t.pmr.layout.walls||[]).flatMap(f=>f.poly||[]).concat(s.flatMap(f=>f.pl.out)),data:()=>Zd("plan"),save:on});const c=ux(n,d,{list:Tu,locked:vn,sel:ms.sel,tool:vn()?null:ms.tool,change:f=>{at.SP.walls||(at.SP.walls=Tu().map(g=>Object.assign({},g))),f(at.SP.walls),on(),ms.sel=c.sel,ms.tool=c.tool,qd(),Oa()}});d.addEventListener("click",f=>{const g=f.target.closest("[data-mk]");Na(g?g.dataset.mk:null,!0)})}function Wx(n){const t=vt.R,e=t.types.find(C=>C.mark===vt.sel)||t.types[0];if(!e)return;const i=t.chk[e.mark],s=e.mem.filter(C=>!C.ply),r=s.flatMap(C=>C.dim.out);if(!r.length){n.innerHTML='<div class="vzk-empty">Väzník nemá prúty.</div>';return}const a=Qd(r,600),o=Math.max(40,Math.min(150,Math.max(a[2],a[3])/55)),l=[];l.push(`<defs><pattern id="vzk-h" width="${o*.35}" height="${o*.35}" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="${o*.35}" stroke="${No}" stroke-width="${o*.05}"/></pattern><pattern id="vzk-sc" width="${o*.5}" height="${o*.5}" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V${o*.5}M0 0H${o*.5}" stroke="${Jr}" stroke-width="${o*.05}"/></pattern></defs>`),s.forEach(C=>{l.push(Ni(C.dim.out,`fill="${Su}" stroke="${Kd}" stroke-width="0.8" ${yn}`))});const h=(C,w)=>{const L=C.dim;if(!C.flat)return(L.bev[w]||{}).P;const R=L.out,b=L.d,O=$=>$[0]*b[0]+$[1]*b[1],U=(L.s0+L.s1)/2;let H=null;return R.forEach(($,W)=>{const Z=R[(W+1)%R.length],it=Math.hypot(Z[0]-$[0],Z[1]-$[1]);if(it<3)return;const I=Math.abs((Z[0]-$[0])*b[0]+(Z[1]-$[1])*b[1])/it;if(I<.005||I>.995||((O($)+O(Z))/2<U?0:1)!==C.ukos[w].end||H)return;const[q,N]=Math.abs(O($)-U)<Math.abs(O(Z)-U)?[$,Z]:[Z,$],G=O(N)-O(q);H=[q,N,[N[0]-b[0]*G,N[1]-b[1]*G]]}),H},u=s.map(C=>{const w=C.dim.out,L=[w.reduce((R,b)=>R+b[0],0)/w.length,w.reduce((R,b)=>R+b[1],0)/w.length];return[L[0]-o*.8,L[1]-o*.6,L[0]+o*.8,L[1]+o*.6]}),d=C=>!u.some(w=>C[0]<w[2]&&C[2]>w[0]&&C[1]<w[3]&&C[3]>w[1]);s.forEach(C=>C.ukos.forEach((w,L)=>{const R=h(C,L);if(!R)return;l.push(Ni(R,`fill="url(#vzk-h)" stroke="${No}" stroke-width="0.8" ${yn}`));const b=[R.reduce(($,W)=>$+W[0],0)/R.length,R.reduce(($,W)=>$+W[1],0)/R.length],O="úkos "+de(w.ang,1)+"°",U=O.length*o*.62*.55,H=o*.62;for(const[$,W]of[[0,1.1],[0,-1.5],[1,0],[-1,0],[0,2.2],[0,-2.6]]){const Z=b[1]+W*o,it=b[0]+$*(U/2+o*.4),I=[it-U/2,Z-H*.2,it+U/2,Z+H];if(d(I)){u.push(I),l.push(`<text x="${it.toFixed(1)}" y="${(-Z).toFixed(1)}" font-size="${H.toFixed(0)}" fill="${No}" text-anchor="middle" stroke="#fff" stroke-width="${(o*.16).toFixed(0)}" paint-order="stroke">${O}</text>`);break}}})),e.plates.forEach(C=>{const w=C.a*Math.PI/180,L=[Math.cos(w),Math.sin(w)],R=[-L[1],L[0]],b=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([O,U])=>[C.at[0]+O*C.l/2*L[0]+U*C.w/2*R[0],C.at[1]+O*C.l/2*L[1]+U*C.w/2*R[1]]);l.push(`<g class="pl">${Ni(b,`fill="#C9D1D7" fill-opacity=".75" stroke="#55606A" stroke-width="0.7" ${yn}`)}<title>${Kt(C.gauge+" "+C.type+" ("+de(C.w)+" × "+de(C.l)+")")}</title></g>`)});const c=(e.F.site||[]).map(C=>{const w=C.map(R=>R[0]),L=C.map(R=>R[1]);return{Q:C,x0:Math.min(...w),x1:Math.max(...w),y0:Math.min(...L),y1:Math.max(...L)}});c.forEach(C=>{l.push(Ni(C.Q,`fill="url(#vzk-sc)" stroke="${Jr}" stroke-width="1.4" stroke-dasharray="6 3" ${yn}`));const w="rez na stavbe "+de(C.x1-C.x0),L=(C.x0+C.x1)/2,R=C.y0-o*1.3,b=[L-w.length*o*.3,R-o*.2,L+w.length*o*.3,R+o*.8];u.push(b),l.push(`<text x="${L.toFixed(1)}" y="${(-R).toFixed(1)}" font-size="${(o*.8).toFixed(0)}" fill="${Jr}" font-weight="600" text-anchor="middle" stroke="#fff" stroke-width="${(o*.16).toFixed(0)}" paint-order="stroke">${w}</text>`)}),s.forEach(C=>{const w=C.dim.out,L=[w.reduce((R,b)=>R+b[0],0)/w.length,w.reduce((R,b)=>R+b[1],0)/w.length];l.push(`<text x="${L[0].toFixed(1)}" y="${(-L[1]).toFixed(1)}" font-size="${o.toFixed(0)}" font-weight="600" fill="#1D2B30" text-anchor="middle" dominant-baseline="middle" stroke="${Su}" stroke-width="${(o*.3).toFixed(0)}" paint-order="stroke">${Kt(C.label)}</text>`)});const f=r.map(C=>C[0]),g=r.map(C=>C[1]),v=Math.min(...f),m=Math.max(...f),p=Math.min(...g),E=Math.max(...g);l.push(Ta([m,p],[v,p],o*3,o,nr)),l.push(Ta([v,p],[v,E],o*3,o,nr));const y=[a[0]-o*4,a[1]-o*2,a[2]+o*6,a[3]+o*6],M={};(i.cut||[]).forEach(C=>{M[C.label]=C});const P=[];s.forEach(C=>{let w=P.find(L=>L.label===C.label);w||P.push(w={label:C.label,kind:C.kind,b:C.b,h:C.h,grade:C.grade,L:[],LC:[],bev:[],ang:[],n:0}),w.n++,w.L.push(Math.round(C.dim.len)),C.dim.lenC!=null&&w.LC.push(Math.round(C.dim.lenC)),C.ukos.forEach(L=>w.bev.push(L.ang)),C.rez.forEach(L=>w.ang.push(L.ang))});const S=C=>{const w=/^([A-Z]*)(\d*)/.exec(C);return(w[1]==="O"?0:w[1]==="U"?1:w[1]?3:2)*1e3+(+w[2]||0)};P.sort((C,w)=>S(C.label)-S(w.label));const k=C=>[...new Set(C)],T=P.map(C=>{const w=M[C.label];return`<tr class="${w?w.ok?"":"bad":""}"><td><b>${Kt(C.label)}</b></td><td>${Kt(C.kind||"")}</td><td>${C.b||"–"} × ${C.h||"–"}</td><td class="r">${C.n*(e.S&&e.S.ply||1)}</td><td class="r">${k(C.L).map(L=>de(L)).join(" / ")}</td><td class="r">${k(C.LC).map(L=>de(L)).join(" / ")||"–"}</td>
    <td class="ang">${k(C.ang).sort((L,R)=>L-R).map(L=>de(L,1)+"°").join(", ")}</td><td class="uk">${k(C.bev).map(L=>de(L,1)+"°").join(", ")}</td><td class="r">${w&&w.pdf?Eu(w.pdf.len)+(w.pdf.lenC?" / "+Eu(w.pdf.lenC):""):"–"}</td><td class="st ${w?w.ok?"ok":"bad":""}">${w?w.ok?"✓":"✗":""}</td></tr>`}).join(""),x={};e.plates.forEach(C=>{const w=C.gauge+" "+C.type+" ("+de(C.w)+"×"+de(C.l)+")";x[w]=(x[w]||0)+2});const _=e.MX?"mená prútov z MXF":s.some(C=>C.byPdf)?"mená prútov podľa pořezovej schémy":"mená prútov odhadom (bez MXF a výrobného výkresu)",A=vn()?'<span class="vzk-trb"><i>zamknuté – na úpravu väzníka odomkni zámok vpravo hore</i></span>':e.lie?'<span class="vzk-trb"><i>ležiaci väzník (rebrík) sa zatiaľ v editore neupravuje</i></span>':`<span class="vzk-trb"><button data-ed="1" title="úprava väzníka v reze: uzly, prúty, prierezy, rezy koncov, dosky">✎ Upraviť väzník</button>${e.edited?'<button data-ed="orig" title="zahodiť úpravy – väzník znova presne podľa výroby">Vrátiť podľa výroby</button>':""}${e.isNew?'<button data-ed="del" class="dg" title="zmazať nový väzník zo zákazky">Zmazať</button>':""}</span>`;n.innerHTML=`<div class="vzk-tr">${A}<div class="vzk-trd"><svg class="vzk-svg" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">${l.join("")}</svg>
      <div class="vzk-hint">${Kt(e.mark)} · ${e.count} ks · dĺžka ${de(m-v)} · výška ${de(E-p)} mm · ${Kt(_)} · úkos = šrafovaný koniec (rez šikmo cez hrúbku prúta)${c.length?' · <b style="color:'+Jr+'">rez na stavbe</b> = prút ide z výroby v celku, oranžová oblasť sa vyreže až na stavbe ('+c.map(C=>de(C.x1-C.x0)+" mm od "+de(C.x0)).join(", ")+")":""}</div></div>
    <div class="vzk-trt"><table class="vzk-tab"><thead><tr><th>Prút</th><th>Druh</th><th>Prierez</th><th class="r">ks/väz.</th><th class="r">Celková</th><th class="r">Stredová</th><th>Uhly rezov</th><th>Úkos</th><th class="r">Výrobný výkres</th><th></th></tr></thead><tbody>${T}</tbody></table>
      <table class="vzk-tab"><thead><tr><th>Styčníkové dosky (obojstranne)</th><th class="r">ks/väz.</th></tr></thead><tbody>${Object.entries(x).map(([C,w])=>`<tr><td>${Kt(C)}</td><td class="r">${w}</td></tr>`).join("")||'<tr><td colspan="2">–</td></tr>'}</tbody></table></div></div>`,Jd(n.querySelector("svg"),y),Nd(n.querySelector(".vzk-trd"),n.querySelector(".vzk-trd svg"),{snaps:s.flatMap(C=>C.dim.out).concat(e.plates.flatMap(C=>{const w=C.a*Math.PI/180,L=[Math.cos(w),Math.sin(w)],R=[-L[1],L[0]];return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([b,O])=>[C.at[0]+b*C.l/2*L[0]+O*C.w/2*R[0],C.at[1]+b*C.l/2*L[1]+O*C.w/2*R[1]])})),data:()=>Zd("tr:"+e.mark),save:on}),n.querySelectorAll("[data-ed]").forEach(C=>C.onclick=()=>{const w=C.dataset.ed,L=at.SP;if(w==="1"){const R=e.isNew&&(L.trNew||[]).find(b=>b.mark===e.mark);vt.edit=R?{tr:JSON.parse(JSON.stringify(R)),isNew:!0,old:e.mark}:{tr:L.tr&&L.tr[e.mark]?JSON.parse(JSON.stringify(L.tr[e.mark])):$_(e),isNew:!1},Oa();return}if(w==="orig"){if(!Au(C,"Zahodiť úpravy "+e.mark+"?"))return;delete L.tr[e.mark]}if(w==="del"){if(!Au(C,"Zmazať "+e.mark+"?"))return;L.trNew=(L.trNew||[]).filter(R=>R.mark!==e.mark),vt.sel=null}on(),pc(),Ke()})}function Au(n,t){if(n.dataset.cf)return!0;n.dataset.cf=1;const e=n.textContent;return n.textContent=t+" Klikni znova",n.classList.add("cf"),setTimeout(()=>{n.isConnected&&(delete n.dataset.cf,n.textContent=e,n.classList.remove("cf"))},3500),!1}function Xx(n){const t=vt.R,e=vt.edit,i=t.types.map(s=>s.mark);e.tr.place=e.tr.place||[],ix(n,{tr:e.tr,isNew:e.isNew,marks:i,onCancel:()=>{vt.edit=null,Ke()},onSave:s=>{const r=at.SP,a=X_(s);e.isNew?(r.trNew=(r.trNew||[]).filter(o=>o.mark!==(e.old||a.mark)),r.trNew.push(a)):(r.tr=r.tr||{},r.tr[a.mark]=a),on(),vt.edit=null,vt.sel=a.mark,pc(),vt.view="truss",Ke()},placeHtml:e.isNew?s=>jx(s):null,placeBind:e.isNew?(s,r,a)=>Yx(s,r,a):null})}function jx(n){const t=vt.R,e=t.sol.filter(i=>!i.lie&&!i.isNew).map(i=>`<option value="${i.k}">${Kt(i.tm)} · ${de(i.P0[0]/1e3,2)} / ${de(i.P0[1]/1e3,2)}</option>`).join("");return`<div class="ted-g"><div class="ted-h">Osadenie do strechy</div>${(n.place||[]).map((i,s)=>`<div class="ted-pl"><span>${s+1}.</span><input data-pq="${s}:x" value="${de(i.x/1e3,3)}" title="x (m)"><input data-pq="${s}:y" value="${de(i.y/1e3,3)}" title="y (m)"><input data-pq="${s}:ang" value="${de(i.ang||0,1)}" title="smer (°)"><input data-pq="${s}:z" value="${de((i.z||0)/1e3,3)}" title="výška päty (m)"><button data-pd="${s}" title="odobrať">✕</button></div>`).join("")||'<div class="ted-i">zatiaľ nikde – väzník je len v zozname</div>'}
    <div class="ted-i">x, y (m) · smer (°) · výška (m)</div>
    <label>Podľa väzníka <select data-pf><option value="">vyber…</option>${e}</select></label>
    <label>Rad: počet × rozostup (mm) <span class="ted-2"><input data-rn value="1"> × <input data-rs value="1000"></span></label>
    <button data-padd>＋ Pridať polohu</button></div>`}function Yx(n,t,e){const i=vt.R,s=r=>{const a=parseFloat(String(r).replace(/\s/g,"").replace(",","."));return isFinite(a)?a:null};n.querySelectorAll("[data-pq]").forEach(r=>r.onchange=()=>{const[a,o]=r.dataset.pq.split(":"),l=s(r.value);l!=null&&(t.place[+a][o]=o==="ang"?l:l*1e3,e())}),n.querySelectorAll("[data-pd]").forEach(r=>r.onclick=()=>{t.place.splice(+r.dataset.pd,1),e()}),n.querySelector("[data-padd]").onclick=()=>{const r=n.querySelector("[data-pf]").value,a=r!==""?i.sol[+r]:null,o=Math.max(1,Math.min(60,Math.round(s(n.querySelector("[data-rn]").value)||1))),l=s(n.querySelector("[data-rs]").value)||1e3;let h;if(a){const u=Math.atan2(a.u[1],a.u[0])*180/Math.PI,d=i.byMark[a.tm],c=d&&d.box?d.box[0]:0;h={x:a.P0[0]+a.u[0]*c,y:a.P0[1]+a.u[1]*c,ang:Math.round(u*100)/100,z:a.z||0}}else{const u=t.place[t.place.length-1];if(h=u?Object.assign({},u):{x:0,y:0,ang:0,z:0},u){const d=(h.ang||0)*Math.PI/180;h.x+=-Math.sin(d)*l,h.y+=Math.cos(d)*l}}for(let u=0;u<o;u++){const d=(h.ang||0)*Math.PI/180;t.place.push({x:Math.round(h.x-Math.sin(d)*l*u),y:Math.round(h.y+Math.cos(d)*l*u),ang:h.ang||0,z:Math.round(h.z||0)})}e()}}function Kx(){const n=vt.R,t=new Set(n.types.map(s=>s.mark));let e=1;for(;t.has("X"+e);)e++;const i=document.createElement("div");i.className="set-bg",i.innerHTML=`<div class="set ted-new"><h2>Nový väzník</h2><p>Šablóna je len začiatok – potom sa dá všetko upraviť (uzly, prúty, prierezy, rezy koncov).</p>
    <div class="tn-t">${G_.map(([s,r],a)=>`<label class="tn-c"><input type="radio" name="tnt" value="${s}"${a?"":" checked"}> ${Kt(r)}</label>`).join("")}<label class="tn-c"><input type="radio" name="tnt" value="0"> Prázdny (kreslím sám)</label></div>
    <div class="tn-g"><label>Označenie <input data-o="mark" value="X${e}"></label><label>Rozpätie (mm) <input data-o="L" value="8000"></label><label>Sklon (°) <input data-o="ang" value="35"></label>
      <label>Presah vľavo / vpravo (mm) <span class="ted-2"><input data-o="pl" value="500"> <input data-o="pr" value="500"></span></label>
      <label>Výška (plochý) / päta (pultový) (mm) <span class="ted-2"><input data-o="H" value="800"> <input data-o="h0" value="400"></span></label>
      <label>Pásy b × h (mm) <span class="ted-2"><input data-o="b" value="45"> × <input data-o="hc" value="145"></span></label><label>Výplň h (mm) <input data-o="hw" value="95"></label><label>Polí (plochý / pultový) <input data-o="n" value="0" title="0 = podľa rozpätia"></label></div>
    <div class="err"></div><div class="ft"><button data-x="0">Zrušiť</button><button class="pri" data-x="1">Kresliť</button></div></div>`,document.body.appendChild(i),i.querySelector('[data-x="0"]').onclick=()=>i.remove(),i.querySelector('[data-x="1"]').onclick=()=>{const s={};if(i.querySelectorAll("[data-o]").forEach(a=>{s[a.dataset.o]=a.dataset.o==="mark"?a.value.trim():parseFloat(String(a.value).replace(",","."))||0}),s.t=(i.querySelector("input[name=tnt]:checked")||{}).value||"W",!s.mark||t.has(s.mark)){i.querySelector(".err").textContent="Označenie chýba alebo už v zákazke je.";return}if(s.t!=="0"&&!(s.L>500)){i.querySelector(".err").textContent="Zadaj rozpätie.";return}const r=s.t==="0"?{mark:s.mark,w:s.b||45,members:[],plates:[],src:"new"}:W_(s);r.place=[],i.remove(),vt.edit={tr:r,isNew:!0},vt.view="truss",Ke()}}function Zx(n){let t={};try{t=Pd(n)}catch(a){return`<h3 class="vzk-dgh">Diagnostika modelu</h3><p class="err">Diagnostika zlyhala: ${Kt(a.message)}</p>`}const e=Object.entries(t).flatMap(([a,o])=>o.map(l=>({mk:a,...l}))),i=e.filter(a=>a.k!=="mimo"),s=e.filter(a=>a.k==="mimo"),r=a=>`<tr class="${a.k==="mimo"?"":"bad"}" data-mk="${Kt(a.mk)}"><td><b>${Kt(a.mk)}</b>${a.v&&a.v!==a.mk?" <small>"+Kt(a.v)+"</small>":""}</td><td>${Kt(R_[a.k]||a.k)}</td><td>${Kt(a.t)}</td></tr>`;return`<h3 class="vzk-dgh">Diagnostika modelu</h3><p>${i.length?`<span class="err">${i.length} ${i.length===1?"chyba":i.length<5?"chyby":"chýb"}</span>`:'<span class="ok">✓ bez chýb</span>'} – plechy ležia na dreve, každý prút sa dotýka susedov, prúty sa neprekrývajú.${s.length?" Príložky z boku (z výroby): "+s.length+".":""}</p>
    ${e.length?`<table class="vzk-tab"><thead><tr><th>Väzník</th><th>Druh</th><th>Zistenie</th></tr></thead><tbody>${i.concat(s).map(r).join("")}</tbody></table>`:""}`}function qx(n){const t=vt.R,e=t.chk,i=vt.used||{},s=t.types.map(r=>{const a=e[r.mark],o=a.cut.length,l=a.cut.filter(c=>c.ok).length,h=a.count,u=a.cut.filter(c=>!c.ok).map(c=>`${c.label}: ${c.miss==="pdf"?"nie je v pořezovej schéme":[c.okL===!1?"dĺžka "+(c.our.len||[]).join("/")+" ↔ "+(c.pdf&&c.pdf.len):"",c.okC===!1?"stredová "+(c.our.lenC||[]).join("/")+" ↔ "+(c.pdf&&c.pdf.lenC):"",c.okN===!1?"počet "+c.our.n*1+" ↔ "+(c.pdf&&c.pdf.total):"",c.okS===!1?"prierez":""].filter(Boolean).join(", ")}`),d=a.pmrDiff?`projekt .pmr ≠ výroba: ${a.pmrDiff.n!==h.plan?"v .pmr "+a.pmrDiff.n+" ks":""}${a.pmrDiff.n!==h.plan&&a.pmrDiff.max>1.5?", ":""}${a.pmrDiff.max>1.5?"tvar inak až o "+de(a.pmrDiff.max,0)+" mm":""}`:"";return a.mxf&&a.mxf.bad.forEach(c=>u.push(`MXF ${c.label}${c.bev?" (úkos)":""}: ${de(c.dev,1)} mm`)),a.plates&&!a.plates.ok&&u.push("dosky: "+a.plates.rows.filter(c=>c.our!==c.pdf).map(c=>c.k.replace("|"," ")+" "+c.our+"↔"+c.pdf).join(", ")),`<tr class="${a.ok?"":"bad"}" data-mk="${Kt(r.mark)}"><td><b>${Kt(r.mark)}</b></td><td class="r">${h.plan}</td><td class="r">${h.pdf??"–"}</td><td class="r">${h.tl??"–"}</td><td class="r">${t.useMx?"podľa MXF":a.mxf?de(a.mxf.max,1)+" mm":"–"}</td><td class="r">${o?l+" / "+o:"–"}</td>
      <td class="r">${a.plates?a.plates.ok?"✓":"✗":"–"}</td><td class="r">${a.cut.length&&a.cut.every(c=>c.okA!==!1)?"✓":a.cut.length?"✗":"–"}</td><td class="st ${a.ok?"ok":"bad"}">${a.ok?"✓":"✗"}</td><td class="ds">${u.map(Kt).join("<br>")}${d?`${u.length?"<br>":""}<span class="vzk-inf">${Kt(d)}</span>`:""}</td></tr>`}).join("");n.innerHTML=`<div class="vzk-chk">${t.useMx?"<p><b>Väzníky sú podľa výroby (MXF)</b> – tvary, dosky a počty presne ako sa vyrobia. Steny, pomúrnice a zavetrenie sú z .pmr. Kde sa uložený projekt .pmr líši od výroby (neskoršie úpravy pred výrobou), je to uvedené sivo.</p>":""}<p>Strecha z <b>${Kt(i.pmr?i.pmr.rel:"")}</b> porovnaná s výrobnými podkladmi: ${i.mxf?"<b>MXF</b> (každý kus v priestore – všetky vrcholy prútov aj úkosy)":"MXF nie je"}, ${i.vv?"<b>výrobný výkres</b> (pořezové schéma – dĺžky, uhly, prierezy, počty; výkaz – styčníkové dosky)":"výrobný výkres nie je"}, ${i.tl?"<b>TrussList</b> (počty)":"TrussList nie je"}.</p>
    <table class="vzk-tab"><thead><tr><th>Väzník</th><th class="r">ks pôdorys</th><th class="r">ks výkres</th><th class="r">ks TrussList</th><th class="r">MXF 3D max</th><th class="r">prúty sedia</th><th class="r">dosky</th><th class="r">uhly</th><th>✓</th><th>rozdiely</th></tr></thead><tbody>${s}</tbody></table>
    <p class="vzk-note">Tolerancia: dĺžky ±1 mm (výkres zaokrúhľuje na mm), uhly ±0,25°, MXF 1,5 mm.</p>${Zx(t)}</div>`,n.querySelectorAll("[data-mk]").forEach(r=>r.onclick=()=>{vt.sel=r.dataset.mk,vt.view="truss",Ke()})}typeof window<"u"&&(window.__vaz={VZ:vt,SPS:at,v3:()=>je,load:Gl,view:n=>{vt.view=n,Ke()},select:n=>Na(n,!1),toWorld:Qe,diagRoof:Pd});export{Gl as vzkLoad,Qx as vzkOpen};
