import{a as qf,b as Jf}from"./chunk-SQE76S5B.js";var Bd=qf((qc,Jc)=>{(function(n,t){typeof qc=="object"&&typeof Jc<"u"?Jc.exports=t():typeof define=="function"&&define.amd?define(t):(n=typeof globalThis<"u"?globalThis:n||self,n.polygonClipping=t())})(qc,(function(){"use strict";function n($,b){var E={label:0,sent:function(){if(H[0]&1)throw H[1];return H[1]},trys:[],ops:[]},P,z,H,lt;return lt={next:ht(0),throw:ht(1),return:ht(2)},typeof Symbol=="function"&&(lt[Symbol.iterator]=function(){return this}),lt;function ht(rt){return function(ot){return G([rt,ot])}}function G(rt){if(P)throw new TypeError("Generator is already executing.");for(;E;)try{if(P=1,z&&(H=rt[0]&2?z.return:rt[0]?z.throw||((H=z.return)&&H.call(z),0):z.next)&&!(H=H.call(z,rt[1])).done)return H;switch(z=0,H&&(rt=[rt[0]&2,H.value]),rt[0]){case 0:case 1:H=rt;break;case 4:return E.label++,{value:rt[1],done:!1};case 5:E.label++,z=rt[1],rt=[0];continue;case 7:rt=E.ops.pop(),E.trys.pop();continue;default:if(H=E.trys,!(H=H.length>0&&H[H.length-1])&&(rt[0]===6||rt[0]===2)){E=0;continue}if(rt[0]===3&&(!H||rt[1]>H[0]&&rt[1]<H[3])){E.label=rt[1];break}if(rt[0]===6&&E.label<H[1]){E.label=H[1],H=rt;break}if(H&&E.label<H[2]){E.label=H[2],E.ops.push(rt);break}H[2]&&E.ops.pop(),E.trys.pop();continue}rt=b.call($,E)}catch(ot){rt=[6,ot],z=0}finally{P=H=0}if(rt[0]&5)throw rt[1];return{value:rt[0]?rt[1]:void 0,done:!0}}}var t=(function(){function $(b,E){this.next=null,this.key=b,this.data=E,this.left=null,this.right=null}return $})();function e($,b){return $>b?1:$<b?-1:0}function i($,b,E){for(var P=new t(null,null),z=P,H=P;;){var lt=E($,b.key);if(lt<0){if(b.left===null)break;if(E($,b.left.key)<0){var ht=b.left;if(b.left=ht.right,ht.right=b,b=ht,b.left===null)break}H.left=b,H=b,b=b.left}else if(lt>0){if(b.right===null)break;if(E($,b.right.key)>0){var ht=b.right;if(b.right=ht.left,ht.left=b,b=ht,b.right===null)break}z.right=b,z=b,b=b.right}else break}return z.right=b.left,H.left=b.right,b.left=P.right,b.right=P.left,b}function s($,b,E,P){var z=new t($,b);if(E===null)return z.left=z.right=null,z;E=i($,E,P);var H=P($,E.key);return H<0?(z.left=E.left,z.right=E,E.left=null):H>=0&&(z.right=E.right,z.left=E,E.right=null),z}function r($,b,E){var P=null,z=null;if(b){b=i($,b,E);var H=E(b.key,$);H===0?(P=b.left,z=b.right):H<0?(z=b.right,b.right=null,P=b):(P=b.left,b.left=null,z=b)}return{left:P,right:z}}function o($,b,E){return b===null?$:($===null||(b=i($.key,b,E),b.left=$),b)}function a($,b,E,P,z){if($){P(""+b+(E?"\u2514\u2500\u2500 ":"\u251C\u2500\u2500 ")+z($)+`
`);var H=b+(E?"    ":"\u2502   ");$.left&&a($.left,H,!1,P,z),$.right&&a($.right,H,!0,P,z)}}var l=(function(){function $(b){b===void 0&&(b=e),this._root=null,this._size=0,this._comparator=b}return $.prototype.insert=function(b,E){return this._size++,this._root=s(b,E,this._root,this._comparator)},$.prototype.add=function(b,E){var P=new t(b,E);this._root===null&&(P.left=P.right=null,this._size++,this._root=P);var z=this._comparator,H=i(b,this._root,z),lt=z(b,H.key);return lt===0?this._root=H:(lt<0?(P.left=H.left,P.right=H,H.left=null):lt>0&&(P.right=H.right,P.left=H,H.right=null),this._size++,this._root=P),this._root},$.prototype.remove=function(b){this._root=this._remove(b,this._root,this._comparator)},$.prototype._remove=function(b,E,P){var z;if(E===null)return null;E=i(b,E,P);var H=P(b,E.key);return H===0?(E.left===null?z=E.right:(z=i(b,E.left,P),z.right=E.right),this._size--,z):E},$.prototype.pop=function(){var b=this._root;if(b){for(;b.left;)b=b.left;return this._root=i(b.key,this._root,this._comparator),this._root=this._remove(b.key,this._root,this._comparator),{key:b.key,data:b.data}}return null},$.prototype.findStatic=function(b){for(var E=this._root,P=this._comparator;E;){var z=P(b,E.key);if(z===0)return E;z<0?E=E.left:E=E.right}return null},$.prototype.find=function(b){return this._root&&(this._root=i(b,this._root,this._comparator),this._comparator(b,this._root.key)!==0)?null:this._root},$.prototype.contains=function(b){for(var E=this._root,P=this._comparator;E;){var z=P(b,E.key);if(z===0)return!0;z<0?E=E.left:E=E.right}return!1},$.prototype.forEach=function(b,E){for(var P=this._root,z=[],H=!1;!H;)P!==null?(z.push(P),P=P.left):z.length!==0?(P=z.pop(),b.call(E,P),P=P.right):H=!0;return this},$.prototype.range=function(b,E,P,z){for(var H=[],lt=this._comparator,ht=this._root,G;H.length!==0||ht;)if(ht)H.push(ht),ht=ht.left;else{if(ht=H.pop(),G=lt(ht.key,E),G>0)break;if(lt(ht.key,b)>=0&&P.call(z,ht))return this;ht=ht.right}return this},$.prototype.keys=function(){var b=[];return this.forEach(function(E){var P=E.key;return b.push(P)}),b},$.prototype.values=function(){var b=[];return this.forEach(function(E){var P=E.data;return b.push(P)}),b},$.prototype.min=function(){return this._root?this.minNode(this._root).key:null},$.prototype.max=function(){return this._root?this.maxNode(this._root).key:null},$.prototype.minNode=function(b){if(b===void 0&&(b=this._root),b)for(;b.left;)b=b.left;return b},$.prototype.maxNode=function(b){if(b===void 0&&(b=this._root),b)for(;b.right;)b=b.right;return b},$.prototype.at=function(b){for(var E=this._root,P=!1,z=0,H=[];!P;)if(E)H.push(E),E=E.left;else if(H.length>0){if(E=H.pop(),z===b)return E;z++,E=E.right}else P=!0;return null},$.prototype.next=function(b){var E=this._root,P=null;if(b.right){for(P=b.right;P.left;)P=P.left;return P}for(var z=this._comparator;E;){var H=z(b.key,E.key);if(H===0)break;H<0?(P=E,E=E.left):E=E.right}return P},$.prototype.prev=function(b){var E=this._root,P=null;if(b.left!==null){for(P=b.left;P.right;)P=P.right;return P}for(var z=this._comparator;E;){var H=z(b.key,E.key);if(H===0)break;H<0?E=E.left:(P=E,E=E.right)}return P},$.prototype.clear=function(){return this._root=null,this._size=0,this},$.prototype.toList=function(){return f(this._root)},$.prototype.load=function(b,E,P){E===void 0&&(E=[]),P===void 0&&(P=!1);var z=b.length,H=this._comparator;if(P&&p(b,E,0,z-1,H),this._root===null)this._root=u(b,E,0,z),this._size=z;else{var lt=d(this.toList(),h(b,E),H);z=this._size+z,this._root=c({head:lt},0,z)}return this},$.prototype.isEmpty=function(){return this._root===null},Object.defineProperty($.prototype,"size",{get:function(){return this._size},enumerable:!0,configurable:!0}),Object.defineProperty($.prototype,"root",{get:function(){return this._root},enumerable:!0,configurable:!0}),$.prototype.toString=function(b){b===void 0&&(b=function(P){return String(P.key)});var E=[];return a(this._root,"",!0,function(P){return E.push(P)},b),E.join("")},$.prototype.update=function(b,E,P){var z=this._comparator,H=r(b,this._root,z),lt=H.left,ht=H.right;z(b,E)<0?ht=s(E,P,ht,z):lt=s(E,P,lt,z),this._root=o(lt,ht,z)},$.prototype.split=function(b){return r(b,this._root,this._comparator)},$.prototype[Symbol.iterator]=function(){var b,E,P;return n(this,function(z){switch(z.label){case 0:b=this._root,E=[],P=!1,z.label=1;case 1:return P?[3,6]:b===null?[3,2]:(E.push(b),b=b.left,[3,5]);case 2:return E.length===0?[3,4]:(b=E.pop(),[4,b]);case 3:return z.sent(),b=b.right,[3,5];case 4:P=!0,z.label=5;case 5:return[3,1];case 6:return[2]}})},$})();function u($,b,E,P){var z=P-E;if(z>0){var H=E+Math.floor(z/2),lt=$[H],ht=b[H],G=new t(lt,ht);return G.left=u($,b,E,H),G.right=u($,b,H+1,P),G}return null}function h($,b){for(var E=new t(null,null),P=E,z=0;z<$.length;z++)P=P.next=new t($[z],b[z]);return P.next=null,E.next}function f($){for(var b=$,E=[],P=!1,z=new t(null,null),H=z;!P;)b?(E.push(b),b=b.left):E.length>0?(b=H=H.next=E.pop(),b=b.right):P=!0;return H.next=null,z.next}function c($,b,E){var P=E-b;if(P>0){var z=b+Math.floor(P/2),H=c($,b,z),lt=$.head;return lt.left=H,$.head=$.head.next,lt.right=c($,z+1,E),lt}return null}function d($,b,E){for(var P=new t(null,null),z=P,H=$,lt=b;H!==null&&lt!==null;)E(H.key,lt.key)<0?(z.next=H,H=H.next):(z.next=lt,lt=lt.next),z=z.next;return H!==null?z.next=H:lt!==null&&(z.next=lt),P.next}function p($,b,E,P,z){if(!(E>=P)){for(var H=$[E+P>>1],lt=E-1,ht=P+1;;){do lt++;while(z($[lt],H)<0);do ht--;while(z($[ht],H)>0);if(lt>=ht)break;var G=$[lt];$[lt]=$[ht],$[ht]=G,G=b[lt],b[lt]=b[ht],b[ht]=G}p($,b,E,ht,z),p($,b,ht+1,P,z)}}let x=($,b)=>$.ll.x<=b.x&&b.x<=$.ur.x&&$.ll.y<=b.y&&b.y<=$.ur.y,g=($,b)=>{if(b.ur.x<$.ll.x||$.ur.x<b.ll.x||b.ur.y<$.ll.y||$.ur.y<b.ll.y)return null;let E=$.ll.x<b.ll.x?b.ll.x:$.ll.x,P=$.ur.x<b.ur.x?$.ur.x:b.ur.x,z=$.ll.y<b.ll.y?b.ll.y:$.ll.y,H=$.ur.y<b.ur.y?$.ur.y:b.ur.y;return{ll:{x:E,y:z},ur:{x:P,y:H}}},m=Number.EPSILON;m===void 0&&(m=Math.pow(2,-52));let _=m*m,y=($,b)=>{if(-m<$&&$<m&&-m<b&&b<m)return 0;let E=$-b;return E*E<_*$*b?0:$<b?-1:1};class v{constructor(){this.reset()}reset(){this.xRounder=new A,this.yRounder=new A}round(b,E){return{x:this.xRounder.round(b),y:this.yRounder.round(E)}}}class A{constructor(){this.tree=new l,this.round(0)}round(b){let E=this.tree.add(b),P=this.tree.prev(E);if(P!==null&&y(E.key,P.key)===0)return this.tree.remove(b),P.key;let z=this.tree.next(E);return z!==null&&y(E.key,z.key)===0?(this.tree.remove(b),z.key):b}}let k=new v,C=11102230246251565e-32,D=134217729,w=(3+8*C)*C;function M($,b,E,P,z){let H,lt,ht,G,rt=b[0],ot=P[0],Y=0,dt=0;ot>rt==ot>-rt?(H=rt,rt=b[++Y]):(H=ot,ot=P[++dt]);let yt=0;if(Y<$&&dt<E)for(ot>rt==ot>-rt?(lt=rt+H,ht=H-(lt-rt),rt=b[++Y]):(lt=ot+H,ht=H-(lt-ot),ot=P[++dt]),H=lt,ht!==0&&(z[yt++]=ht);Y<$&&dt<E;)ot>rt==ot>-rt?(lt=H+rt,G=lt-H,ht=H-(lt-G)+(rt-G),rt=b[++Y]):(lt=H+ot,G=lt-H,ht=H-(lt-G)+(ot-G),ot=P[++dt]),H=lt,ht!==0&&(z[yt++]=ht);for(;Y<$;)lt=H+rt,G=lt-H,ht=H-(lt-G)+(rt-G),rt=b[++Y],H=lt,ht!==0&&(z[yt++]=ht);for(;dt<E;)lt=H+ot,G=lt-H,ht=H-(lt-G)+(ot-G),ot=P[++dt],H=lt,ht!==0&&(z[yt++]=ht);return(H!==0||yt===0)&&(z[yt++]=H),yt}function S($,b){let E=b[0];for(let P=1;P<$;P++)E+=b[P];return E}function I($){return new Float64Array($)}let L=(3+16*C)*C,Z=(2+12*C)*C,U=(9+64*C)*C*C,T=I(4),V=I(8),X=I(12),K=I(16),ut=I(4);function st($,b,E,P,z,H,lt){let ht,G,rt,ot,Y,dt,yt,Dt,Ut,jt,Ft,ee,ye,we,De,Me,Xe,ze,on=$-z,je=E-z,an=b-H,Ye=P-H;we=on*Ye,dt=D*on,yt=dt-(dt-on),Dt=on-yt,dt=D*Ye,Ut=dt-(dt-Ye),jt=Ye-Ut,De=Dt*jt-(we-yt*Ut-Dt*Ut-yt*jt),Me=an*je,dt=D*an,yt=dt-(dt-an),Dt=an-yt,dt=D*je,Ut=dt-(dt-je),jt=je-Ut,Xe=Dt*jt-(Me-yt*Ut-Dt*Ut-yt*jt),Ft=De-Xe,Y=De-Ft,T[0]=De-(Ft+Y)+(Y-Xe),ee=we+Ft,Y=ee-we,ye=we-(ee-Y)+(Ft-Y),Ft=ye-Me,Y=ye-Ft,T[1]=ye-(Ft+Y)+(Y-Me),ze=ee+Ft,Y=ze-ee,T[2]=ee-(ze-Y)+(Ft-Y),T[3]=ze;let gn=S(4,T),li=Z*lt;if(gn>=li||-gn>=li||(Y=$-on,ht=$-(on+Y)+(Y-z),Y=E-je,rt=E-(je+Y)+(Y-z),Y=b-an,G=b-(an+Y)+(Y-H),Y=P-Ye,ot=P-(Ye+Y)+(Y-H),ht===0&&G===0&&rt===0&&ot===0)||(li=U*lt+w*Math.abs(gn),gn+=on*ot+Ye*ht-(an*rt+je*G),gn>=li||-gn>=li))return gn;we=ht*Ye,dt=D*ht,yt=dt-(dt-ht),Dt=ht-yt,dt=D*Ye,Ut=dt-(dt-Ye),jt=Ye-Ut,De=Dt*jt-(we-yt*Ut-Dt*Ut-yt*jt),Me=G*je,dt=D*G,yt=dt-(dt-G),Dt=G-yt,dt=D*je,Ut=dt-(dt-je),jt=je-Ut,Xe=Dt*jt-(Me-yt*Ut-Dt*Ut-yt*jt),Ft=De-Xe,Y=De-Ft,ut[0]=De-(Ft+Y)+(Y-Xe),ee=we+Ft,Y=ee-we,ye=we-(ee-Y)+(Ft-Y),Ft=ye-Me,Y=ye-Ft,ut[1]=ye-(Ft+Y)+(Y-Me),ze=ee+Ft,Y=ze-ee,ut[2]=ee-(ze-Y)+(Ft-Y),ut[3]=ze;let Ma=M(4,T,4,ut,V);we=on*ot,dt=D*on,yt=dt-(dt-on),Dt=on-yt,dt=D*ot,Ut=dt-(dt-ot),jt=ot-Ut,De=Dt*jt-(we-yt*Ut-Dt*Ut-yt*jt),Me=an*rt,dt=D*an,yt=dt-(dt-an),Dt=an-yt,dt=D*rt,Ut=dt-(dt-rt),jt=rt-Ut,Xe=Dt*jt-(Me-yt*Ut-Dt*Ut-yt*jt),Ft=De-Xe,Y=De-Ft,ut[0]=De-(Ft+Y)+(Y-Xe),ee=we+Ft,Y=ee-we,ye=we-(ee-Y)+(Ft-Y),Ft=ye-Me,Y=ye-Ft,ut[1]=ye-(Ft+Y)+(Y-Me),ze=ee+Ft,Y=ze-ee,ut[2]=ee-(ze-Y)+(Ft-Y),ut[3]=ze;let Ea=M(Ma,V,4,ut,X);we=ht*ot,dt=D*ht,yt=dt-(dt-ht),Dt=ht-yt,dt=D*ot,Ut=dt-(dt-ot),jt=ot-Ut,De=Dt*jt-(we-yt*Ut-Dt*Ut-yt*jt),Me=G*rt,dt=D*G,yt=dt-(dt-G),Dt=G-yt,dt=D*rt,Ut=dt-(dt-rt),jt=rt-Ut,Xe=Dt*jt-(Me-yt*Ut-Dt*Ut-yt*jt),Ft=De-Xe,Y=De-Ft,ut[0]=De-(Ft+Y)+(Y-Xe),ee=we+Ft,Y=ee-we,ye=we-(ee-Y)+(Ft-Y),Ft=ye-Me,Y=ye-Ft,ut[1]=ye-(Ft+Y)+(Y-Me),ze=ee+Ft,Y=ze-ee,ut[2]=ee-(ze-Y)+(Ft-Y),ut[3]=ze;let Sa=M(Ea,X,4,ut,K);return K[Sa-1]}function et($,b,E,P,z,H){let lt=(b-H)*(E-z),ht=($-z)*(P-H),G=lt-ht,rt=Math.abs(lt+ht);return Math.abs(G)>=L*rt?G:-st($,b,E,P,z,H,rt)}let vt=($,b)=>$.x*b.y-$.y*b.x,F=($,b)=>$.x*b.x+$.y*b.y,J=($,b,E)=>{let P=et($.x,$.y,b.x,b.y,E.x,E.y);return P>0?-1:P<0?1:0},it=$=>Math.sqrt(F($,$)),tt=($,b,E)=>{let P={x:b.x-$.x,y:b.y-$.y},z={x:E.x-$.x,y:E.y-$.y};return vt(z,P)/it(z)/it(P)},bt=($,b,E)=>{let P={x:b.x-$.x,y:b.y-$.y},z={x:E.x-$.x,y:E.y-$.y};return F(z,P)/it(z)/it(P)},j=($,b,E)=>b.y===0?null:{x:$.x+b.x/b.y*(E-$.y),y:E},Q=($,b,E)=>b.x===0?null:{x:E,y:$.y+b.y/b.x*(E-$.x)},at=($,b,E,P)=>{if(b.x===0)return Q(E,P,$.x);if(P.x===0)return Q($,b,E.x);if(b.y===0)return j(E,P,$.y);if(P.y===0)return j($,b,E.y);let z=vt(b,P);if(z==0)return null;let H={x:E.x-$.x,y:E.y-$.y},lt=vt(H,b)/z,ht=vt(H,P)/z,G=$.x+ht*b.x,rt=E.x+lt*P.x,ot=$.y+ht*b.y,Y=E.y+lt*P.y,dt=(G+rt)/2,yt=(ot+Y)/2;return{x:dt,y:yt}};class W{static compare(b,E){let P=W.comparePoints(b.point,E.point);return P!==0?P:(b.point!==E.point&&b.link(E),b.isLeft!==E.isLeft?b.isLeft?1:-1:N.compare(b.segment,E.segment))}static comparePoints(b,E){return b.x<E.x?-1:b.x>E.x?1:b.y<E.y?-1:b.y>E.y?1:0}constructor(b,E){b.events===void 0?b.events=[this]:b.events.push(this),this.point=b,this.isLeft=E}link(b){if(b.point===this.point)throw new Error("Tried to link already linked events");let E=b.point.events;for(let P=0,z=E.length;P<z;P++){let H=E[P];this.point.events.push(H),H.point=this.point}this.checkForConsuming()}checkForConsuming(){let b=this.point.events.length;for(let E=0;E<b;E++){let P=this.point.events[E];if(P.segment.consumedBy===void 0)for(let z=E+1;z<b;z++){let H=this.point.events[z];H.consumedBy===void 0&&P.otherSE.point.events===H.otherSE.point.events&&P.segment.consume(H.segment)}}}getAvailableLinkedEvents(){let b=[];for(let E=0,P=this.point.events.length;E<P;E++){let z=this.point.events[E];z!==this&&!z.segment.ringOut&&z.segment.isInResult()&&b.push(z)}return b}getLeftmostComparator(b){let E=new Map,P=z=>{let H=z.otherSE;E.set(z,{sine:tt(this.point,b.point,H.point),cosine:bt(this.point,b.point,H.point)})};return(z,H)=>{E.has(z)||P(z),E.has(H)||P(H);let{sine:lt,cosine:ht}=E.get(z),{sine:G,cosine:rt}=E.get(H);return lt>=0&&G>=0?ht<rt?1:ht>rt?-1:0:lt<0&&G<0?ht<rt?-1:ht>rt?1:0:G<lt?-1:G>lt?1:0}}}let q=0;class N{static compare(b,E){let P=b.leftSE.point.x,z=E.leftSE.point.x,H=b.rightSE.point.x,lt=E.rightSE.point.x;if(lt<P)return 1;if(H<z)return-1;let ht=b.leftSE.point.y,G=E.leftSE.point.y,rt=b.rightSE.point.y,ot=E.rightSE.point.y;if(P<z){if(G<ht&&G<rt)return 1;if(G>ht&&G>rt)return-1;let Y=b.comparePoint(E.leftSE.point);if(Y<0)return 1;if(Y>0)return-1;let dt=E.comparePoint(b.rightSE.point);return dt!==0?dt:-1}if(P>z){if(ht<G&&ht<ot)return-1;if(ht>G&&ht>ot)return 1;let Y=E.comparePoint(b.leftSE.point);if(Y!==0)return Y;let dt=b.comparePoint(E.rightSE.point);return dt<0?1:dt>0?-1:1}if(ht<G)return-1;if(ht>G)return 1;if(H<lt){let Y=E.comparePoint(b.rightSE.point);if(Y!==0)return Y}if(H>lt){let Y=b.comparePoint(E.rightSE.point);if(Y<0)return 1;if(Y>0)return-1}if(H!==lt){let Y=rt-ht,dt=H-P,yt=ot-G,Dt=lt-z;if(Y>dt&&yt<Dt)return 1;if(Y<dt&&yt>Dt)return-1}return H>lt?1:H<lt||rt<ot?-1:rt>ot?1:b.id<E.id?-1:b.id>E.id?1:0}constructor(b,E,P,z){this.id=++q,this.leftSE=b,b.segment=this,b.otherSE=E,this.rightSE=E,E.segment=this,E.otherSE=b,this.rings=P,this.windings=z}static fromRing(b,E,P){let z,H,lt,ht=W.comparePoints(b,E);if(ht<0)z=b,H=E,lt=1;else if(ht>0)z=E,H=b,lt=-1;else throw new Error(`Tried to create degenerate segment at [${b.x}, ${b.y}]`);let G=new W(z,!0),rt=new W(H,!1);return new N(G,rt,[P],[lt])}replaceRightSE(b){this.rightSE=b,this.rightSE.segment=this,this.rightSE.otherSE=this.leftSE,this.leftSE.otherSE=this.rightSE}bbox(){let b=this.leftSE.point.y,E=this.rightSE.point.y;return{ll:{x:this.leftSE.point.x,y:b<E?b:E},ur:{x:this.rightSE.point.x,y:b>E?b:E}}}vector(){return{x:this.rightSE.point.x-this.leftSE.point.x,y:this.rightSE.point.y-this.leftSE.point.y}}isAnEndpoint(b){return b.x===this.leftSE.point.x&&b.y===this.leftSE.point.y||b.x===this.rightSE.point.x&&b.y===this.rightSE.point.y}comparePoint(b){if(this.isAnEndpoint(b))return 0;let E=this.leftSE.point,P=this.rightSE.point,z=this.vector();if(E.x===P.x)return b.x===E.x?0:b.x<E.x?1:-1;let H=(b.y-E.y)/z.y,lt=E.x+H*z.x;if(b.x===lt)return 0;let ht=(b.x-E.x)/z.x,G=E.y+ht*z.y;return b.y===G?0:b.y<G?-1:1}getIntersection(b){let E=this.bbox(),P=b.bbox(),z=g(E,P);if(z===null)return null;let H=this.leftSE.point,lt=this.rightSE.point,ht=b.leftSE.point,G=b.rightSE.point,rt=x(E,ht)&&this.comparePoint(ht)===0,ot=x(P,H)&&b.comparePoint(H)===0,Y=x(E,G)&&this.comparePoint(G)===0,dt=x(P,lt)&&b.comparePoint(lt)===0;if(ot&&rt)return dt&&!Y?lt:!dt&&Y?G:null;if(ot)return Y&&H.x===G.x&&H.y===G.y?null:H;if(rt)return dt&&lt.x===ht.x&&lt.y===ht.y?null:ht;if(dt&&Y)return null;if(dt)return lt;if(Y)return G;let yt=at(H,this.vector(),ht,b.vector());return yt===null||!x(z,yt)?null:k.round(yt.x,yt.y)}split(b){let E=[],P=b.events!==void 0,z=new W(b,!0),H=new W(b,!1),lt=this.rightSE;this.replaceRightSE(H),E.push(H),E.push(z);let ht=new N(z,lt,this.rings.slice(),this.windings.slice());return W.comparePoints(ht.leftSE.point,ht.rightSE.point)>0&&ht.swapEvents(),W.comparePoints(this.leftSE.point,this.rightSE.point)>0&&this.swapEvents(),P&&(z.checkForConsuming(),H.checkForConsuming()),E}swapEvents(){let b=this.rightSE;this.rightSE=this.leftSE,this.leftSE=b,this.leftSE.isLeft=!0,this.rightSE.isLeft=!1;for(let E=0,P=this.windings.length;E<P;E++)this.windings[E]*=-1}consume(b){let E=this,P=b;for(;E.consumedBy;)E=E.consumedBy;for(;P.consumedBy;)P=P.consumedBy;let z=N.compare(E,P);if(z!==0){if(z>0){let H=E;E=P,P=H}if(E.prev===P){let H=E;E=P,P=H}for(let H=0,lt=P.rings.length;H<lt;H++){let ht=P.rings[H],G=P.windings[H],rt=E.rings.indexOf(ht);rt===-1?(E.rings.push(ht),E.windings.push(G)):E.windings[rt]+=G}P.rings=null,P.windings=null,P.consumedBy=E,P.leftSE.consumedBy=E.leftSE,P.rightSE.consumedBy=E.rightSE}}prevInResult(){return this._prevInResult!==void 0?this._prevInResult:(this.prev?this.prev.isInResult()?this._prevInResult=this.prev:this._prevInResult=this.prev.prevInResult():this._prevInResult=null,this._prevInResult)}beforeState(){if(this._beforeState!==void 0)return this._beforeState;if(!this.prev)this._beforeState={rings:[],windings:[],multiPolys:[]};else{let b=this.prev.consumedBy||this.prev;this._beforeState=b.afterState()}return this._beforeState}afterState(){if(this._afterState!==void 0)return this._afterState;let b=this.beforeState();this._afterState={rings:b.rings.slice(0),windings:b.windings.slice(0),multiPolys:[]};let E=this._afterState.rings,P=this._afterState.windings,z=this._afterState.multiPolys;for(let ht=0,G=this.rings.length;ht<G;ht++){let rt=this.rings[ht],ot=this.windings[ht],Y=E.indexOf(rt);Y===-1?(E.push(rt),P.push(ot)):P[Y]+=ot}let H=[],lt=[];for(let ht=0,G=E.length;ht<G;ht++){if(P[ht]===0)continue;let rt=E[ht],ot=rt.poly;if(lt.indexOf(ot)===-1)if(rt.isExterior)H.push(ot);else{lt.indexOf(ot)===-1&&lt.push(ot);let Y=H.indexOf(rt.poly);Y!==-1&&H.splice(Y,1)}}for(let ht=0,G=H.length;ht<G;ht++){let rt=H[ht].multiPoly;z.indexOf(rt)===-1&&z.push(rt)}return this._afterState}isInResult(){if(this.consumedBy)return!1;if(this._isInResult!==void 0)return this._isInResult;let b=this.beforeState().multiPolys,E=this.afterState().multiPolys;switch(St.type){case"union":{let P=b.length===0,z=E.length===0;this._isInResult=P!==z;break}case"intersection":{let P,z;b.length<E.length?(P=b.length,z=E.length):(P=E.length,z=b.length),this._isInResult=z===St.numMultiPolys&&P<z;break}case"xor":{let P=Math.abs(b.length-E.length);this._isInResult=P%2===1;break}case"difference":{let P=z=>z.length===1&&z[0].isSubject;this._isInResult=P(b)!==P(E);break}default:throw new Error(`Unrecognized operation type found ${St.type}`)}return this._isInResult}}class xt{constructor(b,E,P){if(!Array.isArray(b)||b.length===0)throw new Error("Input geometry is not a valid Polygon or MultiPolygon");if(this.poly=E,this.isExterior=P,this.segments=[],typeof b[0][0]!="number"||typeof b[0][1]!="number")throw new Error("Input geometry is not a valid Polygon or MultiPolygon");let z=k.round(b[0][0],b[0][1]);this.bbox={ll:{x:z.x,y:z.y},ur:{x:z.x,y:z.y}};let H=z;for(let lt=1,ht=b.length;lt<ht;lt++){if(typeof b[lt][0]!="number"||typeof b[lt][1]!="number")throw new Error("Input geometry is not a valid Polygon or MultiPolygon");let G=k.round(b[lt][0],b[lt][1]);G.x===H.x&&G.y===H.y||(this.segments.push(N.fromRing(H,G,this)),G.x<this.bbox.ll.x&&(this.bbox.ll.x=G.x),G.y<this.bbox.ll.y&&(this.bbox.ll.y=G.y),G.x>this.bbox.ur.x&&(this.bbox.ur.x=G.x),G.y>this.bbox.ur.y&&(this.bbox.ur.y=G.y),H=G)}(z.x!==H.x||z.y!==H.y)&&this.segments.push(N.fromRing(H,z,this))}getSweepEvents(){let b=[];for(let E=0,P=this.segments.length;E<P;E++){let z=this.segments[E];b.push(z.leftSE),b.push(z.rightSE)}return b}}class mt{constructor(b,E){if(!Array.isArray(b))throw new Error("Input geometry is not a valid Polygon or MultiPolygon");this.exteriorRing=new xt(b[0],this,!0),this.bbox={ll:{x:this.exteriorRing.bbox.ll.x,y:this.exteriorRing.bbox.ll.y},ur:{x:this.exteriorRing.bbox.ur.x,y:this.exteriorRing.bbox.ur.y}},this.interiorRings=[];for(let P=1,z=b.length;P<z;P++){let H=new xt(b[P],this,!1);H.bbox.ll.x<this.bbox.ll.x&&(this.bbox.ll.x=H.bbox.ll.x),H.bbox.ll.y<this.bbox.ll.y&&(this.bbox.ll.y=H.bbox.ll.y),H.bbox.ur.x>this.bbox.ur.x&&(this.bbox.ur.x=H.bbox.ur.x),H.bbox.ur.y>this.bbox.ur.y&&(this.bbox.ur.y=H.bbox.ur.y),this.interiorRings.push(H)}this.multiPoly=E}getSweepEvents(){let b=this.exteriorRing.getSweepEvents();for(let E=0,P=this.interiorRings.length;E<P;E++){let z=this.interiorRings[E].getSweepEvents();for(let H=0,lt=z.length;H<lt;H++)b.push(z[H])}return b}}class kt{constructor(b,E){if(!Array.isArray(b))throw new Error("Input geometry is not a valid Polygon or MultiPolygon");try{typeof b[0][0][0]=="number"&&(b=[b])}catch{}this.polys=[],this.bbox={ll:{x:Number.POSITIVE_INFINITY,y:Number.POSITIVE_INFINITY},ur:{x:Number.NEGATIVE_INFINITY,y:Number.NEGATIVE_INFINITY}};for(let P=0,z=b.length;P<z;P++){let H=new mt(b[P],this);H.bbox.ll.x<this.bbox.ll.x&&(this.bbox.ll.x=H.bbox.ll.x),H.bbox.ll.y<this.bbox.ll.y&&(this.bbox.ll.y=H.bbox.ll.y),H.bbox.ur.x>this.bbox.ur.x&&(this.bbox.ur.x=H.bbox.ur.x),H.bbox.ur.y>this.bbox.ur.y&&(this.bbox.ur.y=H.bbox.ur.y),this.polys.push(H)}this.isSubject=E}getSweepEvents(){let b=[];for(let E=0,P=this.polys.length;E<P;E++){let z=this.polys[E].getSweepEvents();for(let H=0,lt=z.length;H<lt;H++)b.push(z[H])}return b}}class wt{static factory(b){let E=[];for(let P=0,z=b.length;P<z;P++){let H=b[P];if(!H.isInResult()||H.ringOut)continue;let lt=null,ht=H.leftSE,G=H.rightSE,rt=[ht],ot=ht.point,Y=[];for(;lt=ht,ht=G,rt.push(ht),ht.point!==ot;)for(;;){let dt=ht.getAvailableLinkedEvents();if(dt.length===0){let Ut=rt[0].point,jt=rt[rt.length-1].point;throw new Error(`Unable to complete output ring starting at [${Ut.x}, ${Ut.y}]. Last matching segment found ends at [${jt.x}, ${jt.y}].`)}if(dt.length===1){G=dt[0].otherSE;break}let yt=null;for(let Ut=0,jt=Y.length;Ut<jt;Ut++)if(Y[Ut].point===ht.point){yt=Ut;break}if(yt!==null){let Ut=Y.splice(yt)[0],jt=rt.splice(Ut.index);jt.unshift(jt[0].otherSE),E.push(new wt(jt.reverse()));continue}Y.push({index:rt.length,point:ht.point});let Dt=ht.getLeftmostComparator(lt);G=dt.sort(Dt)[0].otherSE;break}E.push(new wt(rt))}return E}constructor(b){this.events=b;for(let E=0,P=b.length;E<P;E++)b[E].segment.ringOut=this;this.poly=null}getGeom(){let b=this.events[0].point,E=[b];for(let rt=1,ot=this.events.length-1;rt<ot;rt++){let Y=this.events[rt].point,dt=this.events[rt+1].point;J(Y,b,dt)!==0&&(E.push(Y),b=Y)}if(E.length===1)return null;let P=E[0],z=E[1];J(P,b,z)===0&&E.shift(),E.push(E[0]);let H=this.isExteriorRing()?1:-1,lt=this.isExteriorRing()?0:E.length-1,ht=this.isExteriorRing()?E.length:-1,G=[];for(let rt=lt;rt!=ht;rt+=H)G.push([E[rt].x,E[rt].y]);return G}isExteriorRing(){if(this._isExteriorRing===void 0){let b=this.enclosingRing();this._isExteriorRing=b?!b.isExteriorRing():!0}return this._isExteriorRing}enclosingRing(){return this._enclosingRing===void 0&&(this._enclosingRing=this._calcEnclosingRing()),this._enclosingRing}_calcEnclosingRing(){let b=this.events[0];for(let z=1,H=this.events.length;z<H;z++){let lt=this.events[z];W.compare(b,lt)>0&&(b=lt)}let E=b.segment.prevInResult(),P=E?E.prevInResult():null;for(;;){if(!E)return null;if(!P)return E.ringOut;if(P.ringOut!==E.ringOut)return P.ringOut.enclosingRing()!==E.ringOut?E.ringOut:E.ringOut.enclosingRing();E=P.prevInResult(),P=E?E.prevInResult():null}}}class Tt{constructor(b){this.exteriorRing=b,b.poly=this,this.interiorRings=[]}addInterior(b){this.interiorRings.push(b),b.poly=this}getGeom(){let b=[this.exteriorRing.getGeom()];if(b[0]===null)return null;for(let E=0,P=this.interiorRings.length;E<P;E++){let z=this.interiorRings[E].getGeom();z!==null&&b.push(z)}return b}}class Ct{constructor(b){this.rings=b,this.polys=this._composePolys(b)}getGeom(){let b=[];for(let E=0,P=this.polys.length;E<P;E++){let z=this.polys[E].getGeom();z!==null&&b.push(z)}return b}_composePolys(b){let E=[];for(let P=0,z=b.length;P<z;P++){let H=b[P];if(!H.poly)if(H.isExteriorRing())E.push(new Tt(H));else{let lt=H.enclosingRing();lt.poly||E.push(new Tt(lt)),lt.poly.addInterior(H)}}return E}}class B{constructor(b){let E=arguments.length>1&&arguments[1]!==void 0?arguments[1]:N.compare;this.queue=b,this.tree=new l(E),this.segments=[]}process(b){let E=b.segment,P=[];if(b.consumedBy)return b.isLeft?this.queue.remove(b.otherSE):this.tree.remove(E),P;let z=b.isLeft?this.tree.add(E):this.tree.find(E);if(!z)throw new Error(`Unable to find segment #${E.id} [${E.leftSE.point.x}, ${E.leftSE.point.y}] -> [${E.rightSE.point.x}, ${E.rightSE.point.y}] in SweepLine tree.`);let H=z,lt=z,ht,G;for(;ht===void 0;)H=this.tree.prev(H),H===null?ht=null:H.key.consumedBy===void 0&&(ht=H.key);for(;G===void 0;)lt=this.tree.next(lt),lt===null?G=null:lt.key.consumedBy===void 0&&(G=lt.key);if(b.isLeft){let rt=null;if(ht){let Y=ht.getIntersection(E);if(Y!==null&&(E.isAnEndpoint(Y)||(rt=Y),!ht.isAnEndpoint(Y))){let dt=this._splitSafely(ht,Y);for(let yt=0,Dt=dt.length;yt<Dt;yt++)P.push(dt[yt])}}let ot=null;if(G){let Y=G.getIntersection(E);if(Y!==null&&(E.isAnEndpoint(Y)||(ot=Y),!G.isAnEndpoint(Y))){let dt=this._splitSafely(G,Y);for(let yt=0,Dt=dt.length;yt<Dt;yt++)P.push(dt[yt])}}if(rt!==null||ot!==null){let Y=null;rt===null?Y=ot:ot===null?Y=rt:Y=W.comparePoints(rt,ot)<=0?rt:ot,this.queue.remove(E.rightSE),P.push(E.rightSE);let dt=E.split(Y);for(let yt=0,Dt=dt.length;yt<Dt;yt++)P.push(dt[yt])}P.length>0?(this.tree.remove(E),P.push(b)):(this.segments.push(E),E.prev=ht)}else{if(ht&&G){let rt=ht.getIntersection(G);if(rt!==null){if(!ht.isAnEndpoint(rt)){let ot=this._splitSafely(ht,rt);for(let Y=0,dt=ot.length;Y<dt;Y++)P.push(ot[Y])}if(!G.isAnEndpoint(rt)){let ot=this._splitSafely(G,rt);for(let Y=0,dt=ot.length;Y<dt;Y++)P.push(ot[Y])}}}this.tree.remove(E)}return P}_splitSafely(b,E){this.tree.remove(b);let P=b.rightSE;this.queue.remove(P);let z=b.split(E);return z.push(P),b.consumedBy===void 0&&this.tree.add(b),z}}let R=typeof process<"u"&&process.env.POLYGON_CLIPPING_MAX_QUEUE_SIZE||1e6,ct=typeof process<"u"&&process.env.POLYGON_CLIPPING_MAX_SWEEPLINE_SEGMENTS||1e6;class _t{run(b,E,P){St.type=b,k.reset();let z=[new kt(E,!0)];for(let Y=0,dt=P.length;Y<dt;Y++)z.push(new kt(P[Y],!1));if(St.numMultiPolys=z.length,St.type==="difference"){let Y=z[0],dt=1;for(;dt<z.length;)g(z[dt].bbox,Y.bbox)!==null?dt++:z.splice(dt,1)}if(St.type==="intersection")for(let Y=0,dt=z.length;Y<dt;Y++){let yt=z[Y];for(let Dt=Y+1,Ut=z.length;Dt<Ut;Dt++)if(g(yt.bbox,z[Dt].bbox)===null)return[]}let H=new l(W.compare);for(let Y=0,dt=z.length;Y<dt;Y++){let yt=z[Y].getSweepEvents();for(let Dt=0,Ut=yt.length;Dt<Ut;Dt++)if(H.insert(yt[Dt]),H.size>R)throw new Error("Infinite loop when putting segment endpoints in a priority queue (queue size too big).")}let lt=new B(H),ht=H.size,G=H.pop();for(;G;){let Y=G.key;if(H.size===ht){let yt=Y.segment;throw new Error(`Unable to pop() ${Y.isLeft?"left":"right"} SweepEvent [${Y.point.x}, ${Y.point.y}] from segment #${yt.id} [${yt.leftSE.point.x}, ${yt.leftSE.point.y}] -> [${yt.rightSE.point.x}, ${yt.rightSE.point.y}] from queue.`)}if(H.size>R)throw new Error("Infinite loop when passing sweep line over endpoints (queue size too big).");if(lt.segments.length>ct)throw new Error("Infinite loop when passing sweep line over endpoints (too many sweep line segments).");let dt=lt.process(Y);for(let yt=0,Dt=dt.length;yt<Dt;yt++){let Ut=dt[yt];Ut.consumedBy===void 0&&H.insert(Ut)}ht=H.size,G=H.pop()}k.reset();let rt=wt.factory(lt.segments);return new Ct(rt).getGeom()}}let St=new _t;var $t={union:function($){for(var b=arguments.length,E=new Array(b>1?b-1:0),P=1;P<b;P++)E[P-1]=arguments[P];return St.run("union",$,E)},intersection:function($){for(var b=arguments.length,E=new Array(b>1?b-1:0),P=1;P<b;P++)E[P-1]=arguments[P];return St.run("intersection",$,E)},xor:function($){for(var b=arguments.length,E=new Array(b>1?b-1:0),P=1;P<b;P++)E[P-1]=arguments[P];return St.run("xor",$,E)},difference:function($){for(var b=arguments.length,E=new Array(b>1?b-1:0),P=1;P<b;P++)E[P-1]=arguments[P];return St.run("difference",$,E)}};return $t}))});var wa=(n,t)=>{try{return n.getItem(t)||""}catch{return""}},Qf=wa(localStorage,"lns_api")||"https://lnstatik-api.lnstatika.workers.dev/api";function tp(n=!0){let t=n?{"Content-Type":"application/json"}:{},e=wa(sessionStorage,"lns_tok"),i=wa(sessionStorage,"lns_viewas");return e&&(t.Authorization="Bearer "+e),i&&(t["X-View-As"]=i),t}async function qs(n,t={}){let e;try{e=await fetch(Qf+n,Object.assign({headers:tp(!!t.body)},t))}catch{throw new Error("server Tectumu je nedostupn\xFD \u2013 skontroluj pripojenie")}if(e.status===401)try{parent.postMessage({type:"lnsvaz-auth"},"*")}catch{}return e}var Or={},Ih=0;async function Dh(){try{let n=await qs("/vaz/kniznica");n.ok&&(Or=await n.json()||{})}catch(n){console.warn(n)}return Or}var Ta=()=>Or;function rs(){clearTimeout(Ih),Ih=setTimeout(async()=>{try{let n=await qs("/vaz/kniznica",{method:"PUT",body:JSON.stringify(Or)});if(!n.ok){let t=await n.json().catch(()=>({}));alert("Datab\xE1za spojov sa neulo\u017Eila: "+(t.error||n.status))}}catch(n){alert("Datab\xE1za spojov sa neulo\u017Eila: "+n.message)}},500)}var Cn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Zi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ep=0,zh=1,np=2;var ju=1,ip=2,jn=3,Mi=0,hn=1,Ln=2,vi=0,Es=1,Lh=2,Nh=3,Oh=4,sp=5,Ni=100,rp=101,op=102,ap=103,lp=104,cp=200,hp=201,up=202,dp=203,al=204,ll=205,fp=206,pp=207,mp=208,gp=209,xp=210,yp=211,vp=212,_p=213,bp=214,cl=0,hl=1,ul=2,ks=3,dl=4,fl=5,pl=6,ml=7,Yu=0,Mp=1,Ep=2,_i=0,Sp=1,wp=2,Tp=3,Ap=4,kp=5,Rp=6,Cp=7;var Zu=300,Rs=301,Cs=302,gl=303,xl=304,Wo=306,Ps=1e3,Ui=1001,yl=1002,An=1003,Pp=1004;var Ur=1005;var Nn=1006,Aa=1007;var Fi=1008;var qn=1009,Ku=1010,qu=1011,cr=1012,Pc=1013,Bi=1014,Yn=1015,vr=1016,Ic=1017,Dc=1018,Is=1020,Ju=35902,Qu=1021,td=1022,Tn=1023,ed=1024,nd=1025,Ss=1026,Ds=1027,id=1028,zc=1029,sd=1030,Lc=1031;var Nc=1033,mo=33776,go=33777,xo=33778,yo=33779,vl=35840,_l=35841,bl=35842,Ml=35843,El=36196,Sl=37492,wl=37496,Tl=37808,Al=37809,kl=37810,Rl=37811,Cl=37812,Pl=37813,Il=37814,Dl=37815,zl=37816,Ll=37817,Nl=37818,Ol=37819,Ul=37820,Fl=37821,vo=36492,Bl=36494,Hl=36495,rd=36283,Vl=36284,Gl=36285,Wl=36286;var _o=2300,$l=2301,ka=2302,Uh=2400,Fh=2401,Bh=2402;var Ip=3200,Dp=3201;var od=0,zp=1,xi="",nn="srgb",Vs="srgb-linear",$o="linear",pe="srgb";var os=7680;var Hh=519,Lp=512,Np=513,Op=514,ad=515,Up=516,Fp=517,Bp=518,Hp=519,Vh=35044;var Gh="300 es",Zn=2e3,bo=2001,Jn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wh=1234567,ws=Math.PI/180,hr=180/Math.PI;function Ki(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[i&255]+Ze[i>>8&255]+Ze[i>>16&255]+Ze[i>>24&255]).toLowerCase()}function Be(n,t,e){return Math.max(t,Math.min(e,n))}function Oc(n,t){return(n%t+t)%t}function Vp(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Gp(n,t,e){return n!==t?(e-n)/(t-n):0}function rr(n,t,e){return(1-e)*n+e*t}function Wp(n,t,e,i){return rr(n,t,1-Math.exp(-e*i))}function $p(n,t=1){return t-Math.abs(Oc(n,t*2)-t)}function Xp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function jp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Yp(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Zp(n,t){return n+Math.random()*(t-n)}function Kp(n){return n*(.5-Math.random())}function qp(n){n!==void 0&&(Wh=n);let t=Wh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Jp(n){return n*ws}function Qp(n){return n*hr}function tm(n){return(n&n-1)===0&&n!==0}function em(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function nm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function im(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),u=r((t+i)/2),h=o((t+i)/2),f=r((t-i)/2),c=o((t-i)/2),d=r((i-t)/2),p=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*f,l*c,a*u);break;case"YZY":n.set(l*c,a*h,l*f,a*u);break;case"ZXZ":n.set(l*f,l*c,a*h,a*u);break;case"XZX":n.set(a*h,l*p,l*d,a*u);break;case"YXY":n.set(l*d,a*h,l*p,a*u);break;case"ZYZ":n.set(l*p,l*d,a*h,a*u);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function _s(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function tn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ld={DEG2RAD:ws,RAD2DEG:hr,generateUUID:Ki,clamp:Be,euclideanModulo:Oc,mapLinear:Vp,inverseLerp:Gp,lerp:rr,damp:Wp,pingpong:$p,smoothstep:Xp,smootherstep:jp,randInt:Yp,randFloat:Zp,randFloatSpread:Kp,seededRandom:qp,degToRad:Jp,radToDeg:Qp,isPowerOfTwo:tm,ceilPowerOfTwo:em,floorPowerOfTwo:nm,setQuaternionFromProperEuler:im,normalize:tn,denormalize:_s},Pt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Be(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qt=class n{constructor(t,e,i,s,r,o,a,l,u){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,u)}set(t,e,i,s,r,o,a,l,u){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],u=i[1],h=i[4],f=i[7],c=i[2],d=i[5],p=i[8],x=s[0],g=s[3],m=s[6],_=s[1],y=s[4],v=s[7],A=s[2],k=s[5],C=s[8];return r[0]=o*x+a*_+l*A,r[3]=o*g+a*y+l*k,r[6]=o*m+a*v+l*C,r[1]=u*x+h*_+f*A,r[4]=u*g+h*y+f*k,r[7]=u*m+h*v+f*C,r[2]=c*x+d*_+p*A,r[5]=c*g+d*y+p*k,r[8]=c*m+d*v+p*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],u=t[7],h=t[8];return e*o*h-e*a*u-i*r*h+i*a*l+s*r*u-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],u=t[7],h=t[8],f=h*o-a*u,c=a*l-h*r,d=u*r-o*l,p=e*f+i*c+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=f*x,t[1]=(s*u-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=c*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(i*l-u*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),u=Math.sin(r);return this.set(i*l,i*u,-i*(l*o+u*a)+o+t,-s*u,s*l,-s*(-u*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ra.makeScale(t,e)),this}rotate(t){return this.premultiply(Ra.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ra.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ra=new qt;function cd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Mo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function sm(){let n=Mo("canvas");return n.style.display="block",n}var $h={};function ir(n){n in $h||($h[n]=!0,console.warn(n))}function rm(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function om(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function am(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var se={enabled:!0,workingColorSpace:Vs,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===pe&&(n.r=Kn(n.r),n.g=Kn(n.g),n.b=Kn(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===pe&&(n.r=Ts(n.r),n.g=Ts(n.g),n.b=Ts(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===xi?$o:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Kn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ts(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Xh=[.64,.33,.3,.6,.15,.06],jh=[.2126,.7152,.0722],Yh=[.3127,.329],Zh=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kh=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);se.define({[Vs]:{primaries:Xh,whitePoint:Yh,transfer:$o,toXYZ:Zh,fromXYZ:Kh,luminanceCoefficients:jh,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:Xh,whitePoint:Yh,transfer:pe,toXYZ:Zh,fromXYZ:Kh,luminanceCoefficients:jh,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}});var as,Xl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{as===void 0&&(as=Mo("canvas")),as.width=t.width,as.height=t.height;let i=as.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=as}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Mo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Kn(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Kn(e[i]/255)*255):e[i]=Kn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},lm=0,Eo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=Ki(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ca(s[o].image)):r.push(Ca(s[o]))}else r=Ca(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Ca(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Xl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var cm=0,un=class n extends Jn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ui,s=Ui,r=Nn,o=Fi,a=Tn,l=qn,u=n.DEFAULT_ANISOTROPY,h=xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=Ki(),this.name="",this.source=new Eo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Pt(0,0),this.repeat=new Pt(1,1),this.center=new Pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Zu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ps:t.x=t.x-Math.floor(t.x);break;case Ui:t.x=t.x<0?0:1;break;case yl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ps:t.y=t.y-Math.floor(t.y);break;case Ui:t.y=t.y<0?0:1;break;case yl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=Zu;un.DEFAULT_ANISOTROPY=1;var Ae=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,u=l[0],h=l[4],f=l[8],c=l[1],d=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-c)<.01&&Math.abs(f-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+c)<.1&&Math.abs(f+x)<.1&&Math.abs(p+g)<.1&&Math.abs(u+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(u+1)/2,v=(d+1)/2,A=(m+1)/2,k=(h+c)/4,C=(f+x)/4,D=(p+g)/4;return y>v&&y>A?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=k/i,r=C/i):v>A?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=k/s,r=D/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=C/r,s=D/r),this.set(i,s,r,e),this}let _=Math.sqrt((g-p)*(g-p)+(f-x)*(f-x)+(c-h)*(c-h));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(f-x)/_,this.z=(c-h)/_,this.w=Math.acos((u+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},jl=class extends Jn{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new un(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Eo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qn=class extends jl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},So=class extends un{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yl=class extends un{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var kn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],u=i[s+1],h=i[s+2],f=i[s+3],c=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=u,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=c,t[e+1]=d,t[e+2]=p,t[e+3]=x;return}if(f!==x||l!==c||u!==d||h!==p){let g=1-a,m=l*c+u*d+h*p+f*x,_=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){let A=Math.sqrt(y),k=Math.atan2(A,m*_);g=Math.sin(g*k)/A,a=Math.sin(a*k)/A}let v=a*_;if(l=l*g+c*v,u=u*g+d*v,h=h*g+p*v,f=f*g+x*v,g===1-a){let A=1/Math.sqrt(l*l+u*u+h*h+f*f);l*=A,u*=A,h*=A,f*=A}}t[e]=l,t[e+1]=u,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],u=i[s+2],h=i[s+3],f=r[o],c=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*f+l*d-u*c,t[e+1]=l*p+h*c+u*f-a*d,t[e+2]=u*p+h*d+a*c-l*f,t[e+3]=h*p-a*f-l*c-u*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,u=a(i/2),h=a(s/2),f=a(r/2),c=l(i/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=c*h*f+u*d*p,this._y=u*d*f-c*h*p,this._z=u*h*p+c*d*f,this._w=u*h*f-c*d*p;break;case"YXZ":this._x=c*h*f+u*d*p,this._y=u*d*f-c*h*p,this._z=u*h*p-c*d*f,this._w=u*h*f+c*d*p;break;case"ZXY":this._x=c*h*f-u*d*p,this._y=u*d*f+c*h*p,this._z=u*h*p+c*d*f,this._w=u*h*f-c*d*p;break;case"ZYX":this._x=c*h*f-u*d*p,this._y=u*d*f+c*h*p,this._z=u*h*p-c*d*f,this._w=u*h*f+c*d*p;break;case"YZX":this._x=c*h*f+u*d*p,this._y=u*d*f+c*h*p,this._z=u*h*p-c*d*f,this._w=u*h*f-c*d*p;break;case"XZY":this._x=c*h*f-u*d*p,this._y=u*d*f-c*h*p,this._z=u*h*p+c*d*f,this._w=u*h*f+c*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],u=e[2],h=e[6],f=e[10],c=i+a+f;if(c>0){let d=.5/Math.sqrt(c+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-u)*d,this._z=(o-s)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+u)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(r-u)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(o-s)/d,this._x=(r+u)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Be(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,u=e._z,h=e._w;return this._x=i*h+o*a+s*u-r*l,this._y=s*h+o*l+r*a-i*u,this._z=r*h+o*u+i*l-s*a,this._w=o*h-i*a-s*l-r*u,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let u=Math.sqrt(l),h=Math.atan2(u,a),f=Math.sin((1-e)*h)/u,c=Math.sin(e*h)/u;return this._w=o*f+this._w*c,this._x=i*f+this._x*c,this._y=s*f+this._y*c,this._z=r*f+this._z*c,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},nt=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(qh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(qh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,u=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+l*u+o*f-a*h,this.y=i+l*h+a*u-r*f,this.z=s+l*f+r*h-o*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Pa.copy(this).projectOnVector(t),this.sub(Pa)}reflect(t){return this.sub(Pa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Be(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pa=new nt,qh=new kn,ti=class{constructor(t=new nt(1/0,1/0,1/0),e=new nt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Mn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Mn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Mn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Mn):Mn.fromBufferAttribute(r,o),Mn.applyMatrix4(t.matrixWorld),this.expandByPoint(Mn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Fr.copy(i.boundingBox)),Fr.applyMatrix4(t.matrixWorld),this.union(Fr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Mn),Mn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Js),Br.subVectors(this.max,Js),ls.subVectors(t.a,Js),cs.subVectors(t.b,Js),hs.subVectors(t.c,Js),ui.subVectors(cs,ls),di.subVectors(hs,cs),Ri.subVectors(ls,hs);let e=[0,-ui.z,ui.y,0,-di.z,di.y,0,-Ri.z,Ri.y,ui.z,0,-ui.x,di.z,0,-di.x,Ri.z,0,-Ri.x,-ui.y,ui.x,0,-di.y,di.x,0,-Ri.y,Ri.x,0];return!Ia(e,ls,cs,hs,Br)||(e=[1,0,0,0,1,0,0,0,1],!Ia(e,ls,cs,hs,Br))?!1:(Hr.crossVectors(ui,di),e=[Hr.x,Hr.y,Hr.z],Ia(e,ls,cs,hs,Br))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Vn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Vn=[new nt,new nt,new nt,new nt,new nt,new nt,new nt,new nt],Mn=new nt,Fr=new ti,ls=new nt,cs=new nt,hs=new nt,ui=new nt,di=new nt,Ri=new nt,Js=new nt,Br=new nt,Hr=new nt,Ci=new nt;function Ia(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ci.fromArray(n,r);let a=s.x*Math.abs(Ci.x)+s.y*Math.abs(Ci.y)+s.z*Math.abs(Ci.z),l=t.dot(Ci),u=e.dot(Ci),h=i.dot(Ci);if(Math.max(-Math.max(l,u,h),Math.min(l,u,h))>a)return!1}return!0}var hm=new ti,Qs=new nt,Da=new nt,zs=class{constructor(t=new nt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):hm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Qs.subVectors(t,this.center);let e=Qs.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Qs,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Da.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Qs.copy(t.center).add(Da)),this.expandByPoint(Qs.copy(t.center).sub(Da))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Gn=new nt,za=new nt,Vr=new nt,fi=new nt,La=new nt,Gr=new nt,Na=new nt,Hi=class{constructor(t=new nt,e=new nt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Gn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gn.copy(this.origin).addScaledVector(this.direction,e),Gn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){za.copy(t).add(e).multiplyScalar(.5),Vr.copy(e).sub(t).normalize(),fi.copy(this.origin).sub(za);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Vr),a=fi.dot(this.direction),l=-fi.dot(Vr),u=fi.lengthSq(),h=Math.abs(1-o*o),f,c,d,p;if(h>0)if(f=o*l-a,c=o*a-l,p=r*h,f>=0)if(c>=-p)if(c<=p){let x=1/h;f*=x,c*=x,d=f*(f+o*c+2*a)+c*(o*f+c+2*l)+u}else c=r,f=Math.max(0,-(o*c+a)),d=-f*f+c*(c+2*l)+u;else c=-r,f=Math.max(0,-(o*c+a)),d=-f*f+c*(c+2*l)+u;else c<=-p?(f=Math.max(0,-(-o*r+a)),c=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+c*(c+2*l)+u):c<=p?(f=0,c=Math.min(Math.max(-r,-l),r),d=c*(c+2*l)+u):(f=Math.max(0,-(o*r+a)),c=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+c*(c+2*l)+u);else c=o>0?-r:r,f=Math.max(0,-(o*c+a)),d=-f*f+c*(c+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(za).addScaledVector(Vr,c),d}intersectSphere(t,e){Gn.subVectors(t.center,this.origin);let i=Gn.dot(this.direction),s=Gn.dot(Gn)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,u=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,c=this.origin;return u>=0?(i=(t.min.x-c.x)*u,s=(t.max.x-c.x)*u):(i=(t.max.x-c.x)*u,s=(t.min.x-c.x)*u),h>=0?(r=(t.min.y-c.y)*h,o=(t.max.y-c.y)*h):(r=(t.max.y-c.y)*h,o=(t.min.y-c.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-c.z)*f,l=(t.max.z-c.z)*f):(a=(t.max.z-c.z)*f,l=(t.min.z-c.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Gn)!==null}intersectTriangle(t,e,i,s,r){La.subVectors(e,t),Gr.subVectors(i,t),Na.crossVectors(La,Gr);let o=this.direction.dot(Na),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;fi.subVectors(this.origin,t);let l=a*this.direction.dot(Gr.crossVectors(fi,Gr));if(l<0)return null;let u=a*this.direction.dot(La.cross(fi));if(u<0||l+u>o)return null;let h=-a*fi.dot(Na);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},re=class n{constructor(t,e,i,s,r,o,a,l,u,h,f,c,d,p,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,u,h,f,c,d,p,x,g)}set(t,e,i,s,r,o,a,l,u,h,f,c,d,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=u,m[6]=h,m[10]=f,m[14]=c,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/us.setFromMatrixColumn(t,0).length(),r=1/us.setFromMatrixColumn(t,1).length(),o=1/us.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),u=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let c=o*h,d=o*f,p=a*h,x=a*f;e[0]=l*h,e[4]=-l*f,e[8]=u,e[1]=d+p*u,e[5]=c-x*u,e[9]=-a*l,e[2]=x-c*u,e[6]=p+d*u,e[10]=o*l}else if(t.order==="YXZ"){let c=l*h,d=l*f,p=u*h,x=u*f;e[0]=c+x*a,e[4]=p*a-d,e[8]=o*u,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=x+c*a,e[10]=o*l}else if(t.order==="ZXY"){let c=l*h,d=l*f,p=u*h,x=u*f;e[0]=c-x*a,e[4]=-o*f,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=x-c*a,e[2]=-o*u,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let c=o*h,d=o*f,p=a*h,x=a*f;e[0]=l*h,e[4]=p*u-d,e[8]=c*u+x,e[1]=l*f,e[5]=x*u+c,e[9]=d*u-p,e[2]=-u,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let c=o*l,d=o*u,p=a*l,x=a*u;e[0]=l*h,e[4]=x-c*f,e[8]=p*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-u*h,e[6]=d*f+p,e[10]=c-x*f}else if(t.order==="XZY"){let c=o*l,d=o*u,p=a*l,x=a*u;e[0]=l*h,e[4]=-f,e[8]=u*h,e[1]=c*f+x,e[5]=o*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=a*h,e[10]=x*f+c}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(um,t,dm)}lookAt(t,e,i){let s=this.elements;return pn.subVectors(t,e),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),pi.crossVectors(i,pn),pi.lengthSq()===0&&(Math.abs(i.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),pi.crossVectors(i,pn)),pi.normalize(),Wr.crossVectors(pn,pi),s[0]=pi.x,s[4]=Wr.x,s[8]=pn.x,s[1]=pi.y,s[5]=Wr.y,s[9]=pn.y,s[2]=pi.z,s[6]=Wr.z,s[10]=pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],u=i[12],h=i[1],f=i[5],c=i[9],d=i[13],p=i[2],x=i[6],g=i[10],m=i[14],_=i[3],y=i[7],v=i[11],A=i[15],k=s[0],C=s[4],D=s[8],w=s[12],M=s[1],S=s[5],I=s[9],L=s[13],Z=s[2],U=s[6],T=s[10],V=s[14],X=s[3],K=s[7],ut=s[11],st=s[15];return r[0]=o*k+a*M+l*Z+u*X,r[4]=o*C+a*S+l*U+u*K,r[8]=o*D+a*I+l*T+u*ut,r[12]=o*w+a*L+l*V+u*st,r[1]=h*k+f*M+c*Z+d*X,r[5]=h*C+f*S+c*U+d*K,r[9]=h*D+f*I+c*T+d*ut,r[13]=h*w+f*L+c*V+d*st,r[2]=p*k+x*M+g*Z+m*X,r[6]=p*C+x*S+g*U+m*K,r[10]=p*D+x*I+g*T+m*ut,r[14]=p*w+x*L+g*V+m*st,r[3]=_*k+y*M+v*Z+A*X,r[7]=_*C+y*S+v*U+A*K,r[11]=_*D+y*I+v*T+A*ut,r[15]=_*w+y*L+v*V+A*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],u=t[13],h=t[2],f=t[6],c=t[10],d=t[14],p=t[3],x=t[7],g=t[11],m=t[15];return p*(+r*l*f-s*u*f-r*a*c+i*u*c+s*a*d-i*l*d)+x*(+e*l*d-e*u*c+r*o*c-s*o*d+s*u*h-r*l*h)+g*(+e*u*f-e*a*d-r*o*f+i*o*d+r*a*h-i*u*h)+m*(-s*a*h-e*l*f+e*a*c+s*o*f-i*o*c+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],u=t[7],h=t[8],f=t[9],c=t[10],d=t[11],p=t[12],x=t[13],g=t[14],m=t[15],_=f*g*u-x*c*u+x*l*d-a*g*d-f*l*m+a*c*m,y=p*c*u-h*g*u-p*l*d+o*g*d+h*l*m-o*c*m,v=h*x*u-p*f*u+p*a*d-o*x*d-h*a*m+o*f*m,A=p*f*l-h*x*l-p*a*c+o*x*c+h*a*g-o*f*g,k=e*_+i*y+s*v+r*A;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/k;return t[0]=_*C,t[1]=(x*c*r-f*g*r-x*s*d+i*g*d+f*s*m-i*c*m)*C,t[2]=(a*g*r-x*l*r+x*s*u-i*g*u-a*s*m+i*l*m)*C,t[3]=(f*l*r-a*c*r-f*s*u+i*c*u+a*s*d-i*l*d)*C,t[4]=y*C,t[5]=(h*g*r-p*c*r+p*s*d-e*g*d-h*s*m+e*c*m)*C,t[6]=(p*l*r-o*g*r-p*s*u+e*g*u+o*s*m-e*l*m)*C,t[7]=(o*c*r-h*l*r+h*s*u-e*c*u-o*s*d+e*l*d)*C,t[8]=v*C,t[9]=(p*f*r-h*x*r-p*i*d+e*x*d+h*i*m-e*f*m)*C,t[10]=(o*x*r-p*a*r+p*i*u-e*x*u-o*i*m+e*a*m)*C,t[11]=(h*a*r-o*f*r-h*i*u+e*f*u+o*i*d-e*a*d)*C,t[12]=A*C,t[13]=(h*x*s-p*f*s+p*i*c-e*x*c-h*i*g+e*f*g)*C,t[14]=(p*a*s-o*x*s-p*i*l+e*x*l+o*i*g-e*a*g)*C,t[15]=(o*f*s-h*a*s+h*i*l-e*f*l-o*i*c+e*a*c)*C,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,u=r*o,h=r*a;return this.set(u*o+i,u*a-s*l,u*l+s*a,0,u*a+s*l,h*a+i,h*l-s*o,0,u*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,u=r+r,h=o+o,f=a+a,c=r*u,d=r*h,p=r*f,x=o*h,g=o*f,m=a*f,_=l*u,y=l*h,v=l*f,A=i.x,k=i.y,C=i.z;return s[0]=(1-(x+m))*A,s[1]=(d+v)*A,s[2]=(p-y)*A,s[3]=0,s[4]=(d-v)*k,s[5]=(1-(c+m))*k,s[6]=(g+_)*k,s[7]=0,s[8]=(p+y)*C,s[9]=(g-_)*C,s[10]=(1-(c+x))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=us.set(s[0],s[1],s[2]).length(),o=us.set(s[4],s[5],s[6]).length(),a=us.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],En.copy(this);let u=1/r,h=1/o,f=1/a;return En.elements[0]*=u,En.elements[1]*=u,En.elements[2]*=u,En.elements[4]*=h,En.elements[5]*=h,En.elements[6]*=h,En.elements[8]*=f,En.elements[9]*=f,En.elements[10]*=f,e.setFromRotationMatrix(En),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Zn){let l=this.elements,u=2*r/(e-t),h=2*r/(i-s),f=(e+t)/(e-t),c=(i+s)/(i-s),d,p;if(a===Zn)d=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===bo)d=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=c,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Zn){let l=this.elements,u=1/(e-t),h=1/(i-s),f=1/(o-r),c=(e+t)*u,d=(i+s)*h,p,x;if(a===Zn)p=(o+r)*f,x=-2*f;else if(a===bo)p=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*u,l[4]=0,l[8]=0,l[12]=-c,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},us=new nt,En=new re,um=new nt(0,0,0),dm=new nt(1,1,1),pi=new nt,Wr=new nt,pn=new nt,Jh=new re,Qh=new kn,On=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],u=s[5],h=s[9],f=s[2],c=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(c,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Be(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Be(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Be(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(c,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(Be(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(c,u),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Jh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Jh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Qh.setFromEuler(this),this.setFromQuaternion(Qh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER="XYZ";var ur=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},fm=0,tu=new nt,ds=new kn,Wn=new re,$r=new nt,tr=new nt,pm=new nt,mm=new kn,eu=new nt(1,0,0),nu=new nt(0,1,0),iu=new nt(0,0,1),su={type:"added"},gm={type:"removed"},fs={type:"childadded",child:null},Oa={type:"childremoved",child:null},Je=class n extends Jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=Ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new nt,e=new On,i=new kn,s=new nt(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new qt}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.multiply(ds),this}rotateOnWorldAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.premultiply(ds),this}rotateX(t){return this.rotateOnAxis(eu,t)}rotateY(t){return this.rotateOnAxis(nu,t)}rotateZ(t){return this.rotateOnAxis(iu,t)}translateOnAxis(t,e){return tu.copy(t).applyQuaternion(this.quaternion),this.position.add(tu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(eu,t)}translateY(t){return this.translateOnAxis(nu,t)}translateZ(t){return this.translateOnAxis(iu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?$r.copy(t):$r.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(tr,$r,this.up):Wn.lookAt($r,tr,this.up),this.quaternion.setFromRotationMatrix(Wn),s&&(Wn.extractRotation(s.matrixWorld),ds.setFromRotationMatrix(Wn),this.quaternion.premultiply(ds.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(su),fs.child=t,this.dispatchEvent(fs),fs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(gm),Oa.child=t,this.dispatchEvent(Oa),Oa.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Wn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Wn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(su),fs.child=t,this.dispatchEvent(fs),fs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,t,pm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,mm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let u=0,h=l.length;u<h;u++){let f=l[u];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),u=o(t.textures),h=o(t.images),f=o(t.shapes),c=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),c.length>0&&(i.skeletons=c),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let u in a){let h=a[u];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Je.DEFAULT_UP=new nt(0,1,0);Je.DEFAULT_MATRIX_AUTO_UPDATE=!0;Je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Sn=new nt,$n=new nt,Ua=new nt,Xn=new nt,ps=new nt,ms=new nt,ru=new nt,Fa=new nt,Ba=new nt,Ha=new nt,Va=new Ae,Ga=new Ae,Wa=new Ae,yi=class n{constructor(t=new nt,e=new nt,i=new nt){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Sn.subVectors(t,e),s.cross(Sn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Sn.subVectors(s,e),$n.subVectors(i,e),Ua.subVectors(t,e);let o=Sn.dot(Sn),a=Sn.dot($n),l=Sn.dot(Ua),u=$n.dot($n),h=$n.dot(Ua),f=o*u-a*a;if(f===0)return r.set(0,0,0),null;let c=1/f,d=(u*l-a*h)*c,p=(o*h-a*l)*c;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Xn)===null?!1:Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Xn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Xn.x),l.addScaledVector(o,Xn.y),l.addScaledVector(a,Xn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Va.setScalar(0),Ga.setScalar(0),Wa.setScalar(0),Va.fromBufferAttribute(t,e),Ga.fromBufferAttribute(t,i),Wa.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Va,r.x),o.addScaledVector(Ga,r.y),o.addScaledVector(Wa,r.z),o}static isFrontFacing(t,e,i,s){return Sn.subVectors(i,e),$n.subVectors(t,e),Sn.cross($n).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Sn.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),Sn.cross($n).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;ps.subVectors(s,i),ms.subVectors(r,i),Fa.subVectors(t,i);let l=ps.dot(Fa),u=ms.dot(Fa);if(l<=0&&u<=0)return e.copy(i);Ba.subVectors(t,s);let h=ps.dot(Ba),f=ms.dot(Ba);if(h>=0&&f<=h)return e.copy(s);let c=l*f-h*u;if(c<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(ps,o);Ha.subVectors(t,r);let d=ps.dot(Ha),p=ms.dot(Ha);if(p>=0&&d<=p)return e.copy(r);let x=d*u-l*p;if(x<=0&&u>=0&&p<=0)return a=u/(u-p),e.copy(i).addScaledVector(ms,a);let g=h*p-d*f;if(g<=0&&f-h>=0&&d-p>=0)return ru.subVectors(r,s),a=(f-h)/(f-h+(d-p)),e.copy(s).addScaledVector(ru,a);let m=1/(g+x+c);return o=x*m,a=c*m,e.copy(i).addScaledVector(ps,o).addScaledVector(ms,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},hd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},Xr={h:0,s:0,l:0};function $a(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var te=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=i,se.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=se.workingColorSpace){if(t=Oc(t,1),e=Be(e,0,1),i=Be(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=$a(o,r,t+1/3),this.g=$a(o,r,t),this.b=$a(o,r,t-1/3)}return se.toWorkingColorSpace(this,s),this}setStyle(t,e=nn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=nn){let i=hd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Kn(t.r),this.g=Kn(t.g),this.b=Kn(t.b),this}copyLinearToSRGB(t){return this.r=Ts(t.r),this.g=Ts(t.g),this.b=Ts(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=nn){return se.fromWorkingColorSpace(Ke.copy(this),t),Math.round(Be(Ke.r*255,0,255))*65536+Math.round(Be(Ke.g*255,0,255))*256+Math.round(Be(Ke.b*255,0,255))}getHexString(t=nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.fromWorkingColorSpace(Ke.copy(this),e);let i=Ke.r,s=Ke.g,r=Ke.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,u,h=(a+o)/2;if(a===o)l=0,u=0;else{let f=o-a;switch(u=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=u,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.fromWorkingColorSpace(Ke.copy(this),e),t.r=Ke.r,t.g=Ke.g,t.b=Ke.b,t}getStyle(t=nn){se.fromWorkingColorSpace(Ke.copy(this),t);let e=Ke.r,i=Ke.g,s=Ke.b;return t!==nn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(mi),this.setHSL(mi.h+t,mi.s+e,mi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(mi),t.getHSL(Xr);let i=rr(mi.h,Xr.h,e),s=rr(mi.s,Xr.s,e),r=rr(mi.l,Xr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ke=new te;te.NAMES=hd;var xm=0,Ei=class extends Jn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=Ki(),this.name="",this.blending=Es,this.side=Mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=al,this.blendDst=ll,this.blendEquation=Ni,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=os,this.stencilZFail=os,this.stencilZPass=os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Es&&(i.blending=this.blending),this.side!==Mi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==al&&(i.blendSrc=this.blendSrc),this.blendDst!==ll&&(i.blendDst=this.blendDst),this.blendEquation!==Ni&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ks&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Hh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==os&&(i.stencilFail=this.stencilFail),this.stencilZFail!==os&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==os&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Vi=class extends Ei{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=Yu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ie=new nt,jr=new Pt,qe=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Vh,this.updateRanges=[],this.gpuType=Yn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)jr.fromBufferAttribute(this,e),jr.applyMatrix3(t),this.setXY(e,jr.x,jr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=_s(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=tn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=_s(e,this.array)),e}setX(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=_s(e,this.array)),e}setY(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=_s(e,this.array)),e}setZ(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=_s(e,this.array)),e}setW(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),i=tn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),i=tn(i,this.array),s=tn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),i=tn(i,this.array),s=tn(s,this.array),r=tn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Vh&&(t.usage=this.usage),t}};var wo=class extends qe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var To=class extends qe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ke=class extends qe{constructor(t,e,i){super(new Float32Array(t),e,i)}},ym=0,yn=new re,Xa=new Je,gs=new nt,mn=new ti,er=new ti,Fe=new nt,He=class n extends Jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=Ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(cd(t)?To:wo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new qt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return yn.makeRotationFromQuaternion(t),this.applyMatrix4(yn),this}rotateX(t){return yn.makeRotationX(t),this.applyMatrix4(yn),this}rotateY(t){return yn.makeRotationY(t),this.applyMatrix4(yn),this}rotateZ(t){return yn.makeRotationZ(t),this.applyMatrix4(yn),this}translate(t,e,i){return yn.makeTranslation(t,e,i),this.applyMatrix4(yn),this}scale(t,e,i){return yn.makeScale(t,e,i),this.applyMatrix4(yn),this}lookAt(t){return Xa.lookAt(t),Xa.updateMatrix(),this.applyMatrix4(Xa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ke(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new nt(-1/0,-1/0,-1/0),new nt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Fe.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(Fe),Fe.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(Fe)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new nt,1/0);return}if(t){let i=this.boundingSphere.center;if(mn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];er.setFromBufferAttribute(a),this.morphTargetsRelative?(Fe.addVectors(mn.min,er.min),mn.expandByPoint(Fe),Fe.addVectors(mn.max,er.max),mn.expandByPoint(Fe)):(mn.expandByPoint(er.min),mn.expandByPoint(er.max))}mn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Fe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Fe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let u=0,h=a.count;u<h;u++)Fe.fromBufferAttribute(a,u),l&&(gs.fromBufferAttribute(t,u),Fe.add(gs)),s=Math.max(s,i.distanceToSquared(Fe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qe(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<i.count;D++)a[D]=new nt,l[D]=new nt;let u=new nt,h=new nt,f=new nt,c=new Pt,d=new Pt,p=new Pt,x=new nt,g=new nt;function m(D,w,M){u.fromBufferAttribute(i,D),h.fromBufferAttribute(i,w),f.fromBufferAttribute(i,M),c.fromBufferAttribute(r,D),d.fromBufferAttribute(r,w),p.fromBufferAttribute(r,M),h.sub(u),f.sub(u),d.sub(c),p.sub(c);let S=1/(d.x*p.y-p.x*d.y);isFinite(S)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(f,-d.y).multiplyScalar(S),g.copy(f).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(S),a[D].add(x),a[w].add(x),a[M].add(x),l[D].add(g),l[w].add(g),l[M].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let D=0,w=_.length;D<w;++D){let M=_[D],S=M.start,I=M.count;for(let L=S,Z=S+I;L<Z;L+=3)m(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let y=new nt,v=new nt,A=new nt,k=new nt;function C(D){A.fromBufferAttribute(s,D),k.copy(A);let w=a[D];y.copy(w),y.sub(A.multiplyScalar(A.dot(w))).normalize(),v.crossVectors(k,w);let S=v.dot(l[D])<0?-1:1;o.setXYZW(D,y.x,y.y,y.z,S)}for(let D=0,w=_.length;D<w;++D){let M=_[D],S=M.start,I=M.count;for(let L=S,Z=S+I;L<Z;L+=3)C(t.getX(L+0)),C(t.getX(L+1)),C(t.getX(L+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new qe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let c=0,d=i.count;c<d;c++)i.setXYZ(c,0,0,0);let s=new nt,r=new nt,o=new nt,a=new nt,l=new nt,u=new nt,h=new nt,f=new nt;if(t)for(let c=0,d=t.count;c<d;c+=3){let p=t.getX(c+0),x=t.getX(c+1),g=t.getX(c+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),u.fromBufferAttribute(i,g),a.add(h),l.add(h),u.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,u.x,u.y,u.z)}else for(let c=0,d=e.count;c<d;c+=3)s.fromBufferAttribute(e,c+0),r.fromBufferAttribute(e,c+1),o.fromBufferAttribute(e,c+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(c+0,h.x,h.y,h.z),i.setXYZ(c+1,h.x,h.y,h.z),i.setXYZ(c+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Fe.fromBufferAttribute(t,e),Fe.normalize(),t.setXYZ(e,Fe.x,Fe.y,Fe.z)}toNonIndexed(){function t(a,l){let u=a.array,h=a.itemSize,f=a.normalized,c=new u.constructor(l.length*h),d=0,p=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let m=0;m<h;m++)c[p++]=u[d++]}return new qe(c,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],u=t(l,i);e.setAttribute(a,u)}let r=this.morphAttributes;for(let a in r){let l=[],u=r[a];for(let h=0,f=u.length;h<f;h++){let c=u[h],d=t(c,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let u=o[a];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(t[u]=l[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let u=i[l];t.data.attributes[l]=u.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],h=[];for(let f=0,c=u.length;f<c;f++){let d=u[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let u in s){let h=s[u];this.setAttribute(u,h.clone(e))}let r=t.morphAttributes;for(let u in r){let h=[],f=r[u];for(let c=0,d=f.length;c<d;c++)h.push(f[c].clone(e));this.morphAttributes[u]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let u=0,h=o.length;u<h;u++){let f=o[u];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ou=new re,Pi=new Hi,Yr=new zs,au=new nt,Zr=new nt,Kr=new nt,qr=new nt,ja=new nt,Jr=new nt,lu=new nt,Qr=new nt,me=class extends Je{constructor(t=new He,e=new Vi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Jr.set(0,0,0);for(let l=0,u=r.length;l<u;l++){let h=a[l],f=r[l];h!==0&&(ja.fromBufferAttribute(f,t),o?Jr.addScaledVector(ja,h):Jr.addScaledVector(ja.sub(e),h))}e.add(Jr)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Yr.copy(i.boundingSphere),Yr.applyMatrix4(r),Pi.copy(t.ray).recast(t.near),!(Yr.containsPoint(Pi.origin)===!1&&(Pi.intersectSphere(Yr,au)===null||Pi.origin.distanceToSquared(au)>(t.far-t.near)**2))&&(ou.copy(r).invert(),Pi.copy(t.ray).applyMatrix4(ou),!(i.boundingBox!==null&&Pi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Pi)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,u=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,c=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=c.length;p<x;p++){let g=c[p],m=o[g.materialIndex],_=Math.max(g.start,d.start),y=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=_,A=y;v<A;v+=3){let k=a.getX(v),C=a.getX(v+1),D=a.getX(v+2);s=to(this,m,t,i,u,h,f,k,C,D),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let _=a.getX(g),y=a.getX(g+1),v=a.getX(g+2);s=to(this,o,t,i,u,h,f,_,y,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=c.length;p<x;p++){let g=c[p],m=o[g.materialIndex],_=Math.max(g.start,d.start),y=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=_,A=y;v<A;v+=3){let k=v,C=v+1,D=v+2;s=to(this,m,t,i,u,h,f,k,C,D),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let _=g,y=g+1,v=g+2;s=to(this,o,t,i,u,h,f,_,y,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function vm(n,t,e,i,s,r,o,a){let l;if(t.side===hn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Mi,a),l===null)return null;Qr.copy(a),Qr.applyMatrix4(n.matrixWorld);let u=e.ray.origin.distanceTo(Qr);return u<e.near||u>e.far?null:{distance:u,point:Qr.clone(),object:n}}function to(n,t,e,i,s,r,o,a,l,u){n.getVertexPosition(a,Zr),n.getVertexPosition(l,Kr),n.getVertexPosition(u,qr);let h=vm(n,t,e,i,Zr,Kr,qr,lu);if(h){let f=new nt;yi.getBarycoord(lu,Zr,Kr,qr,f),s&&(h.uv=yi.getInterpolatedAttribute(s,a,l,u,f,new Pt)),r&&(h.uv1=yi.getInterpolatedAttribute(r,a,l,u,f,new Pt)),o&&(h.normal=yi.getInterpolatedAttribute(o,a,l,u,f,new nt),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let c={a,b:l,c:u,normal:new nt,materialIndex:0};yi.getNormal(Zr,Kr,qr,c.normal),h.face=c,h.barycoord=f}return h}var Qe=class n extends He{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],u=[],h=[],f=[],c=0,d=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ke(u,3)),this.setAttribute("normal",new ke(h,3)),this.setAttribute("uv",new ke(f,2));function p(x,g,m,_,y,v,A,k,C,D,w){let M=v/C,S=A/D,I=v/2,L=A/2,Z=k/2,U=C+1,T=D+1,V=0,X=0,K=new nt;for(let ut=0;ut<T;ut++){let st=ut*S-L;for(let et=0;et<U;et++){let vt=et*M-I;K[x]=vt*_,K[g]=st*y,K[m]=Z,u.push(K.x,K.y,K.z),K[x]=0,K[g]=0,K[m]=k>0?1:-1,h.push(K.x,K.y,K.z),f.push(et/C),f.push(1-ut/D),V+=1}}for(let ut=0;ut<D;ut++)for(let st=0;st<C;st++){let et=c+st+U*ut,vt=c+st+U*(ut+1),F=c+(st+1)+U*(ut+1),J=c+(st+1)+U*ut;l.push(et,vt,J),l.push(vt,F,J),X+=6}a.addGroup(d,X,w),d+=X,c+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ls(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function en(n){let t={};for(let e=0;e<n.length;e++){let i=Ls(n[e]);for(let s in i)t[s]=i[s]}return t}function _m(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function ud(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}var bm={clone:Ls,merge:en},Mm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Em=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Un=class extends Ei{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mm,this.fragmentShader=Em,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ls(t.uniforms),this.uniformsGroups=_m(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Ao=class extends Je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=Zn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gi=new nt,cu=new Pt,hu=new Pt,We=class extends Ao{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=hr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ws*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return hr*2*Math.atan(Math.tan(ws*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gi.x,gi.y).multiplyScalar(-t/gi.z),gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(gi.x,gi.y).multiplyScalar(-t/gi.z)}getViewSize(t,e){return this.getViewBounds(t,cu,hu),e.subVectors(hu,cu)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ws*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,u=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/u,s*=o.width/l,i*=o.height/u}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},xs=-90,ys=1,Zl=class extends Je{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new We(xs,ys,t,e);s.layers=this.layers,this.add(s);let r=new We(xs,ys,t,e);r.layers=this.layers,this.add(r);let o=new We(xs,ys,t,e);o.layers=this.layers,this.add(o);let a=new We(xs,ys,t,e);a.layers=this.layers,this.add(a);let l=new We(xs,ys,t,e);l.layers=this.layers,this.add(l);let u=new We(xs,ys,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let u of e)this.remove(u);if(t===Zn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===bo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,u,h]=this.children,f=t.getRenderTarget(),c=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,u),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(f,c,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},ko=class extends un{constructor(t,e,i,s,r,o,a,l,u,h){t=t!==void 0?t:[],e=e!==void 0?e:Rs,super(t,e,i,s,r,o,a,l,u,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Kl=class extends Qn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ko(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Nn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Qe(5,5,5),r=new Un({name:"CubemapFromEquirect",uniforms:Ls(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:hn,blending:vi});r.uniforms.tEquirect.value=e;let o=new me(s,r),a=e.minFilter;return e.minFilter===Fi&&(e.minFilter=Nn),new Zl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Ya=new nt,Sm=new nt,wm=new qt,wn=class{constructor(t=new nt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Ya.subVectors(i,e).cross(Sm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Ya),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||wm.getNormalMatrix(t),s=this.coplanarPoint(Ya).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ii=new zs,eo=new nt,dr=class{constructor(t=new wn,e=new wn,i=new wn,s=new wn,r=new wn,o=new wn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Zn){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],u=s[4],h=s[5],f=s[6],c=s[7],d=s[8],p=s[9],x=s[10],g=s[11],m=s[12],_=s[13],y=s[14],v=s[15];if(i[0].setComponents(l-r,c-u,g-d,v-m).normalize(),i[1].setComponents(l+r,c+u,g+d,v+m).normalize(),i[2].setComponents(l+o,c+h,g+p,v+_).normalize(),i[3].setComponents(l-o,c-h,g-p,v-_).normalize(),i[4].setComponents(l-a,c-f,g-x,v-y).normalize(),e===Zn)i[5].setComponents(l+a,c+f,g+x,v+y).normalize();else if(e===bo)i[5].setComponents(a,f,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ii.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ii.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ii)}intersectsSprite(t){return Ii.center.set(0,0,0),Ii.radius=.7071067811865476,Ii.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ii)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(eo.x=s.normal.x>0?t.max.x:t.min.x,eo.y=s.normal.y>0?t.max.y:t.min.y,eo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(eo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function dd(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Tm(n){let t=new WeakMap;function e(a,l){let u=a.array,h=a.usage,f=u.byteLength,c=n.createBuffer();n.bindBuffer(l,c),n.bufferData(l,u,h),a.onUploadCallback();let d;if(u instanceof Float32Array)d=n.FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)d=n.SHORT;else if(u instanceof Uint32Array)d=n.UNSIGNED_INT;else if(u instanceof Int32Array)d=n.INT;else if(u instanceof Int8Array)d=n.BYTE;else if(u instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:c,type:d,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,u){let h=l.array,f=l.updateRanges;if(n.bindBuffer(u,a),f.length===0)n.bufferSubData(u,0,h);else{f.sort((d,p)=>d.start-p.start);let c=0;for(let d=1;d<f.length;d++){let p=f[c],x=f[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++c,f[c]=x)}f.length=c+1;for(let d=0,p=f.length;d<p;d++){let x=f[d];n.bufferSubData(u,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let u=t.get(a);if(u===void 0)t.set(a,e(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:s,remove:r,update:o}}var Ro=class n extends He{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),u=a+1,h=l+1,f=t/a,c=e/l,d=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let _=m*c-o;for(let y=0;y<u;y++){let v=y*f-r;p.push(v,-_,0),x.push(0,0,1),g.push(y/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<a;_++){let y=_+u*m,v=_+u*(m+1),A=_+1+u*(m+1),k=_+1+u*m;d.push(y,v,k),d.push(v,A,k)}this.setIndex(d),this.setAttribute("position",new ke(p,3)),this.setAttribute("normal",new ke(x,3)),this.setAttribute("uv",new ke(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Am=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,km=`#ifdef USE_ALPHAHASH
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
#endif`,Rm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Im=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dm=`#ifdef USE_AOMAP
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
#endif`,zm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lm=`#ifdef USE_BATCHING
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
#endif`,Nm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Om=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Um=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bm=`#ifdef USE_IRIDESCENCE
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
#endif`,Hm=`#ifdef USE_BUMPMAP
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
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,jm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ym=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Zm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Km=`#define PI 3.141592653589793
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
} // validated`,qm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Jm=`vec3 transformedNormal = objectNormal;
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
#endif`,Qm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,t0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,e0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,n0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,i0="gl_FragColor = linearToOutputTexel( gl_FragColor );",s0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,r0=`#ifdef USE_ENVMAP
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
#endif`,o0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,a0=`#ifdef USE_ENVMAP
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
#endif`,l0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,c0=`#ifdef USE_ENVMAP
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
#endif`,h0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,u0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,d0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,f0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,p0=`#ifdef USE_GRADIENTMAP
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
}`,m0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,g0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,x0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,y0=`uniform bool receiveShadow;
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
#endif`,v0=`#ifdef USE_ENVMAP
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
#endif`,_0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,b0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,M0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,E0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,S0=`PhysicalMaterial material;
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
#endif`,w0=`struct PhysicalMaterial {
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
}`,T0=`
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
#endif`,A0=`#if defined( RE_IndirectDiffuse )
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
#endif`,k0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,R0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,C0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,I0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,D0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,z0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,L0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,N0=`#if defined( USE_POINTS_UV )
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
#endif`,O0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,U0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,F0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,B0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,H0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,V0=`#ifdef USE_MORPHTARGETS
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
#endif`,G0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,X0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Z0=`#ifdef USE_NORMALMAP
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
#endif`,K0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,q0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,J0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Q0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,eg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ng=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ig=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,og=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ag=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ug=`float getShadowMask() {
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
}`,dg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fg=`#ifdef USE_SKINNING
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
#endif`,pg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mg=`#ifdef USE_SKINNING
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
#endif`,gg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_g=`#ifdef USE_TRANSMISSION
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
#endif`,bg=`#ifdef USE_TRANSMISSION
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
#endif`,Mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Tg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ag=`uniform sampler2D t2D;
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
}`,kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ig=`#include <common>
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
}`,Dg=`#if DEPTH_PACKING == 3200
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
}`,zg=`#define DISTANCE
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
}`,Lg=`#define DISTANCE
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
}`,Ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Og=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ug=`uniform float scale;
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
}`,Fg=`uniform vec3 diffuse;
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
}`,Bg=`#include <common>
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
}`,Hg=`uniform vec3 diffuse;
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
}`,Vg=`#define LAMBERT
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
}`,Gg=`#define LAMBERT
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
}`,Wg=`#define MATCAP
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
}`,$g=`#define MATCAP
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
}`,Xg=`#define NORMAL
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
}`,jg=`#define NORMAL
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
}`,Yg=`#define PHONG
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
}`,Zg=`#define PHONG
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
}`,Kg=`#define STANDARD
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
}`,qg=`#define STANDARD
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
}`,Jg=`#define TOON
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
}`,Qg=`#define TOON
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
}`,t1=`uniform float size;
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
}`,e1=`uniform vec3 diffuse;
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
}`,n1=`#include <common>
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
}`,i1=`uniform vec3 color;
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
}`,s1=`uniform float rotation;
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
}`,r1=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:Am,alphahash_pars_fragment:km,alphamap_fragment:Rm,alphamap_pars_fragment:Cm,alphatest_fragment:Pm,alphatest_pars_fragment:Im,aomap_fragment:Dm,aomap_pars_fragment:zm,batching_pars_vertex:Lm,batching_vertex:Nm,begin_vertex:Om,beginnormal_vertex:Um,bsdfs:Fm,iridescence_fragment:Bm,bumpmap_pars_fragment:Hm,clipping_planes_fragment:Vm,clipping_planes_pars_fragment:Gm,clipping_planes_pars_vertex:Wm,clipping_planes_vertex:$m,color_fragment:Xm,color_pars_fragment:jm,color_pars_vertex:Ym,color_vertex:Zm,common:Km,cube_uv_reflection_fragment:qm,defaultnormal_vertex:Jm,displacementmap_pars_vertex:Qm,displacementmap_vertex:t0,emissivemap_fragment:e0,emissivemap_pars_fragment:n0,colorspace_fragment:i0,colorspace_pars_fragment:s0,envmap_fragment:r0,envmap_common_pars_fragment:o0,envmap_pars_fragment:a0,envmap_pars_vertex:l0,envmap_physical_pars_fragment:v0,envmap_vertex:c0,fog_vertex:h0,fog_pars_vertex:u0,fog_fragment:d0,fog_pars_fragment:f0,gradientmap_pars_fragment:p0,lightmap_pars_fragment:m0,lights_lambert_fragment:g0,lights_lambert_pars_fragment:x0,lights_pars_begin:y0,lights_toon_fragment:_0,lights_toon_pars_fragment:b0,lights_phong_fragment:M0,lights_phong_pars_fragment:E0,lights_physical_fragment:S0,lights_physical_pars_fragment:w0,lights_fragment_begin:T0,lights_fragment_maps:A0,lights_fragment_end:k0,logdepthbuf_fragment:R0,logdepthbuf_pars_fragment:C0,logdepthbuf_pars_vertex:P0,logdepthbuf_vertex:I0,map_fragment:D0,map_pars_fragment:z0,map_particle_fragment:L0,map_particle_pars_fragment:N0,metalnessmap_fragment:O0,metalnessmap_pars_fragment:U0,morphinstance_vertex:F0,morphcolor_vertex:B0,morphnormal_vertex:H0,morphtarget_pars_vertex:V0,morphtarget_vertex:G0,normal_fragment_begin:W0,normal_fragment_maps:$0,normal_pars_fragment:X0,normal_pars_vertex:j0,normal_vertex:Y0,normalmap_pars_fragment:Z0,clearcoat_normal_fragment_begin:K0,clearcoat_normal_fragment_maps:q0,clearcoat_pars_fragment:J0,iridescence_pars_fragment:Q0,opaque_fragment:tg,packing:eg,premultiplied_alpha_fragment:ng,project_vertex:ig,dithering_fragment:sg,dithering_pars_fragment:rg,roughnessmap_fragment:og,roughnessmap_pars_fragment:ag,shadowmap_pars_fragment:lg,shadowmap_pars_vertex:cg,shadowmap_vertex:hg,shadowmask_pars_fragment:ug,skinbase_vertex:dg,skinning_pars_vertex:fg,skinning_vertex:pg,skinnormal_vertex:mg,specularmap_fragment:gg,specularmap_pars_fragment:xg,tonemapping_fragment:yg,tonemapping_pars_fragment:vg,transmission_fragment:_g,transmission_pars_fragment:bg,uv_pars_fragment:Mg,uv_pars_vertex:Eg,uv_vertex:Sg,worldpos_vertex:wg,background_vert:Tg,background_frag:Ag,backgroundCube_vert:kg,backgroundCube_frag:Rg,cube_vert:Cg,cube_frag:Pg,depth_vert:Ig,depth_frag:Dg,distanceRGBA_vert:zg,distanceRGBA_frag:Lg,equirect_vert:Ng,equirect_frag:Og,linedashed_vert:Ug,linedashed_frag:Fg,meshbasic_vert:Bg,meshbasic_frag:Hg,meshlambert_vert:Vg,meshlambert_frag:Gg,meshmatcap_vert:Wg,meshmatcap_frag:$g,meshnormal_vert:Xg,meshnormal_frag:jg,meshphong_vert:Yg,meshphong_frag:Zg,meshphysical_vert:Kg,meshphysical_frag:qg,meshtoon_vert:Jg,meshtoon_frag:Qg,points_vert:t1,points_frag:e1,shadow_vert:n1,shadow_frag:i1,sprite_vert:s1,sprite_frag:r1},Nt={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new Pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new Pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},zn={basic:{uniforms:en([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:en([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new te(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:en([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:en([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:en([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new te(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:en([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:en([Nt.points,Nt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:en([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:en([Nt.common,Nt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:en([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:en([Nt.sprite,Nt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:en([Nt.common,Nt.displacementmap,{referencePosition:{value:new nt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:en([Nt.lights,Nt.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};zn.physical={uniforms:en([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new Pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new Pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new Pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var no={r:0,b:0,g:0},Di=new On,o1=new re;function a1(n,t,e,i,s,r,o){let a=new te(0),l=r===!0?0:1,u,h,f=null,c=0,d=null;function p(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?e:t).get(y)),y}function x(_){let y=!1,v=p(_);v===null?m(a,l):v&&v.isColor&&(m(v,1),y=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(_,y){let v=p(y);v&&(v.isCubeTexture||v.mapping===Wo)?(h===void 0&&(h=new me(new Qe(1,1,1),new Un({name:"BackgroundCubeMaterial",uniforms:Ls(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,k,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Di.copy(y.backgroundRotation),Di.x*=-1,Di.y*=-1,Di.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Di.y*=-1,Di.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(o1.makeRotationFromEuler(Di)),h.material.toneMapped=se.getTransfer(v.colorSpace)!==pe,(f!==v||c!==v.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,f=v,c=v.version,d=n.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(u===void 0&&(u=new me(new Ro(2,2),new Un({name:"BackgroundMaterial",uniforms:Ls(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=v,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.toneMapped=se.getTransfer(v.colorSpace)!==pe,v.matrixAutoUpdate===!0&&v.updateMatrix(),u.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||c!==v.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,f=v,c=v.version,d=n.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null))}function m(_,y){_.getRGB(no,ud(n)),i.buffers.color.setClear(no.r,no.g,no.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),l=y,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,m(a,l)},render:x,addToRenderList:g}}function l1(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=c(null),r=s,o=!1;function a(M,S,I,L,Z){let U=!1,T=f(L,I,S);r!==T&&(r=T,u(r.object)),U=d(M,L,I,Z),U&&p(M,L,I,Z),Z!==null&&t.update(Z,n.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,v(M,S,I,L),Z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function l(){return n.createVertexArray()}function u(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function f(M,S,I){let L=I.wireframe===!0,Z=i[M.id];Z===void 0&&(Z={},i[M.id]=Z);let U=Z[S.id];U===void 0&&(U={},Z[S.id]=U);let T=U[L];return T===void 0&&(T=c(l()),U[L]=T),T}function c(M){let S=[],I=[],L=[];for(let Z=0;Z<e;Z++)S[Z]=0,I[Z]=0,L[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:I,attributeDivisors:L,object:M,attributes:{},index:null}}function d(M,S,I,L){let Z=r.attributes,U=S.attributes,T=0,V=I.getAttributes();for(let X in V)if(V[X].location>=0){let ut=Z[X],st=U[X];if(st===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(st=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(st=M.instanceColor)),ut===void 0||ut.attribute!==st||st&&ut.data!==st.data)return!0;T++}return r.attributesNum!==T||r.index!==L}function p(M,S,I,L){let Z={},U=S.attributes,T=0,V=I.getAttributes();for(let X in V)if(V[X].location>=0){let ut=U[X];ut===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(ut=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(ut=M.instanceColor));let st={};st.attribute=ut,ut&&ut.data&&(st.data=ut.data),Z[X]=st,T++}r.attributes=Z,r.attributesNum=T,r.index=L}function x(){let M=r.newAttributes;for(let S=0,I=M.length;S<I;S++)M[S]=0}function g(M){m(M,0)}function m(M,S){let I=r.newAttributes,L=r.enabledAttributes,Z=r.attributeDivisors;I[M]=1,L[M]===0&&(n.enableVertexAttribArray(M),L[M]=1),Z[M]!==S&&(n.vertexAttribDivisor(M,S),Z[M]=S)}function _(){let M=r.newAttributes,S=r.enabledAttributes;for(let I=0,L=S.length;I<L;I++)S[I]!==M[I]&&(n.disableVertexAttribArray(I),S[I]=0)}function y(M,S,I,L,Z,U,T){T===!0?n.vertexAttribIPointer(M,S,I,Z,U):n.vertexAttribPointer(M,S,I,L,Z,U)}function v(M,S,I,L){x();let Z=L.attributes,U=I.getAttributes(),T=S.defaultAttributeValues;for(let V in U){let X=U[V];if(X.location>=0){let K=Z[V];if(K===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(K=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(K=M.instanceColor)),K!==void 0){let ut=K.normalized,st=K.itemSize,et=t.get(K);if(et===void 0)continue;let vt=et.buffer,F=et.type,J=et.bytesPerElement,it=F===n.INT||F===n.UNSIGNED_INT||K.gpuType===Pc;if(K.isInterleavedBufferAttribute){let tt=K.data,bt=tt.stride,j=K.offset;if(tt.isInstancedInterleavedBuffer){for(let Q=0;Q<X.locationSize;Q++)m(X.location+Q,tt.meshPerAttribute);M.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let Q=0;Q<X.locationSize;Q++)g(X.location+Q);n.bindBuffer(n.ARRAY_BUFFER,vt);for(let Q=0;Q<X.locationSize;Q++)y(X.location+Q,st/X.locationSize,F,ut,bt*J,(j+st/X.locationSize*Q)*J,it)}else{if(K.isInstancedBufferAttribute){for(let tt=0;tt<X.locationSize;tt++)m(X.location+tt,K.meshPerAttribute);M.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let tt=0;tt<X.locationSize;tt++)g(X.location+tt);n.bindBuffer(n.ARRAY_BUFFER,vt);for(let tt=0;tt<X.locationSize;tt++)y(X.location+tt,st/X.locationSize,F,ut,st*J,st/X.locationSize*tt*J,it)}}else if(T!==void 0){let ut=T[V];if(ut!==void 0)switch(ut.length){case 2:n.vertexAttrib2fv(X.location,ut);break;case 3:n.vertexAttrib3fv(X.location,ut);break;case 4:n.vertexAttrib4fv(X.location,ut);break;default:n.vertexAttrib1fv(X.location,ut)}}}}_()}function A(){D();for(let M in i){let S=i[M];for(let I in S){let L=S[I];for(let Z in L)h(L[Z].object),delete L[Z];delete S[I]}delete i[M]}}function k(M){if(i[M.id]===void 0)return;let S=i[M.id];for(let I in S){let L=S[I];for(let Z in L)h(L[Z].object),delete L[Z];delete S[I]}delete i[M.id]}function C(M){for(let S in i){let I=i[S];if(I[M.id]===void 0)continue;let L=I[M.id];for(let Z in L)h(L[Z].object),delete L[Z];delete I[M.id]}}function D(){w(),o=!0,r!==s&&(r=s,u(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:w,dispose:A,releaseStatesOfGeometry:k,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function c1(n,t,e){let i;function s(u){i=u}function r(u,h){n.drawArrays(i,u,h),e.update(h,i,1)}function o(u,h,f){f!==0&&(n.drawArraysInstanced(i,u,h,f),e.update(h,i,f))}function a(u,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,u,0,h,0,f);let d=0;for(let p=0;p<f;p++)d+=h[p];e.update(d,i,1)}function l(u,h,f,c){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<u.length;p++)o(u[p],h[p],c[p]);else{d.multiDrawArraysInstancedWEBGL(i,u,0,h,0,c,0,f);let p=0;for(let x=0;x<f;x++)p+=h[x]*c[x];e.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function h1(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==Tn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let D=C===vr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==qn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Yn&&!D)}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp",h=l(u);h!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",h,"instead."),u=h);let f=e.logarithmicDepthBuffer===!0,c=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=p>0,k=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:f,reverseDepthBuffer:c,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:A,maxSamples:k}}function u1(n){let t=this,e=null,i=0,s=!1,r=!1,o=new wn,a=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,c){let d=f.length!==0||c||i!==0||s;return s=c,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,c){e=h(f,c,0)},this.setState=function(f,c,d){let p=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,m=n.get(f);if(!s||p===null||p.length===0||r&&!g)r?h(null):u();else{let _=r?0:i,y=_*4,v=m.clippingState||null;l.value=v,v=h(p,c,y,d);for(let A=0;A!==y;++A)v[A]=e[A];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function u(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,c,d,p){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=d+x*4,_=c.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,v=d;y!==x;++y,v+=4)o.copy(f[y]).applyMatrix4(_,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function d1(n){let t=new WeakMap;function e(o,a){return a===gl?o.mapping=Rs:a===xl&&(o.mapping=Cs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===gl||a===xl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let u=new Kl(l.height);return u.fromEquirectangularTexture(n,o),t.set(o,u),o.addEventListener("dispose",s),e(u.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Co=class extends Ao{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,o=r+u*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},bs=4,uu=[.125,.215,.35,.446,.526,.582],Oi=20,Za=new Co,du=new te,Ka=null,qa=0,Ja=0,Qa=!1,Li=(1+Math.sqrt(5))/2,vs=1/Li,fu=[new nt(-Li,vs,0),new nt(Li,vs,0),new nt(-vs,0,Li),new nt(vs,0,Li),new nt(0,Li,-vs),new nt(0,Li,vs),new nt(-1,1,-1),new nt(1,1,-1),new nt(-1,1,1),new nt(1,1,1)],Po=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Ka=this._renderer.getRenderTarget(),qa=this._renderer.getActiveCubeFace(),Ja=this._renderer.getActiveMipmapLevel(),Qa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ka,qa,Ja),this._renderer.xr.enabled=Qa,t.scissorTest=!1,io(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Rs||t.mapping===Cs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ka=this._renderer.getRenderTarget(),qa=this._renderer.getActiveCubeFace(),Ja=this._renderer.getActiveMipmapLevel(),Qa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Nn,minFilter:Nn,generateMipmaps:!1,type:vr,format:Tn,colorSpace:Vs,depthBuffer:!1},s=pu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pu(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=f1(r)),this._blurMaterial=p1(r,t,e)}return s}_compileMaterial(t){let e=new me(this._lodPlanes[0],t);this._renderer.compile(e,Za)}_sceneToCubeUV(t,e,i,s){let a=new We(90,1,e,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,c=h.toneMapping;h.getClearColor(du),h.toneMapping=_i,h.autoClear=!1;let d=new Vi({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1}),p=new me(new Qe,d),x=!1,g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,x=!0):(d.color.copy(du),x=!0);for(let m=0;m<6;m++){let _=m%3;_===0?(a.up.set(0,l[m],0),a.lookAt(u[m],0,0)):_===1?(a.up.set(0,0,l[m]),a.lookAt(0,u[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,u[m]));let y=this._cubeSize;io(s,_*y,m>2?y:0,y,y),h.setRenderTarget(s),x&&h.render(p,a),h.render(t,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=c,h.autoClear=f,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Rs||t.mapping===Cs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=gu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new me(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;io(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Za)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=fu[(s-r-1)%fu.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,u=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new me(this._lodPlanes[s],u),c=u.uniforms,d=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Oi-1),x=r/p,g=isFinite(r)?1+Math.floor(h*x):Oi;g>Oi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Oi}`);let m=[],_=0;for(let C=0;C<Oi;++C){let D=C/x,w=Math.exp(-D*D/2);m.push(w),C===0?_+=w:C<g&&(_+=2*w)}for(let C=0;C<m.length;C++)m[C]=m[C]/_;c.envMap.value=t.texture,c.samples.value=g,c.weights.value=m,c.latitudinal.value=o==="latitudinal",a&&(c.poleAxis.value=a);let{_lodMax:y}=this;c.dTheta.value=p,c.mipInt.value=y-i;let v=this._sizeLods[s],A=3*v*(s>y-bs?s-y+bs:0),k=4*(this._cubeSize-v);io(e,A,k,3*v,2*v),l.setRenderTarget(e),l.render(f,Za)}};function f1(n){let t=[],e=[],i=[],s=n,r=n-bs+1+uu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-bs?l=uu[o-n+bs-1]:o===0&&(l=0),i.push(l);let u=1/(a-2),h=-u,f=1+u,c=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,p=6,x=3,g=2,m=1,_=new Float32Array(x*p*d),y=new Float32Array(g*p*d),v=new Float32Array(m*p*d);for(let k=0;k<d;k++){let C=k%3*2/3-1,D=k>2?0:-1,w=[C,D,0,C+2/3,D,0,C+2/3,D+1,0,C,D,0,C+2/3,D+1,0,C,D+1,0];_.set(w,x*p*k),y.set(c,g*p*k);let M=[k,k,k,k,k,k];v.set(M,m*p*k)}let A=new He;A.setAttribute("position",new qe(_,x)),A.setAttribute("uv",new qe(y,g)),A.setAttribute("faceIndex",new qe(v,m)),t.push(A),s>bs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function pu(n,t,e){let i=new Qn(n,t,e);return i.texture.mapping=Wo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function io(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function p1(n,t,e){let i=new Float32Array(Oi),s=new nt(0,1,0);return new Un({name:"SphericalGaussianBlur",defines:{n:Oi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Uc(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function mu(){return new Un({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uc(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function gu(){return new Un({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Uc(){return`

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
	`}function m1(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,u=l===gl||l===xl,h=l===Rs||l===Cs;if(u||h){let f=t.get(a),c=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==c)return e===null&&(e=new Po(n)),f=u?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return u&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Po(n)),f=u?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,u=6;for(let h=0;h<u;h++)a[h]!==void 0&&l++;return l===u}function r(a){let l=a.target;l.removeEventListener("dispose",r);let u=t.get(l);u!==void 0&&(t.delete(l),u.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function g1(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ir("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function x1(n,t,e,i){let s={},r=new WeakMap;function o(f){let c=f.target;c.index!==null&&t.remove(c.index);for(let p in c.attributes)t.remove(c.attributes[p]);for(let p in c.morphAttributes){let x=c.morphAttributes[p];for(let g=0,m=x.length;g<m;g++)t.remove(x[g])}c.removeEventListener("dispose",o),delete s[c.id];let d=r.get(c);d&&(t.remove(d),r.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,e.memory.geometries--}function a(f,c){return s[c.id]===!0||(c.addEventListener("dispose",o),s[c.id]=!0,e.memory.geometries++),c}function l(f){let c=f.attributes;for(let p in c)t.update(c[p],n.ARRAY_BUFFER);let d=f.morphAttributes;for(let p in d){let x=d[p];for(let g=0,m=x.length;g<m;g++)t.update(x[g],n.ARRAY_BUFFER)}}function u(f){let c=[],d=f.index,p=f.attributes.position,x=0;if(d!==null){let _=d.array;x=d.version;for(let y=0,v=_.length;y<v;y+=3){let A=_[y+0],k=_[y+1],C=_[y+2];c.push(A,k,k,C,C,A)}}else if(p!==void 0){let _=p.array;x=p.version;for(let y=0,v=_.length/3-1;y<v;y+=3){let A=y+0,k=y+1,C=y+2;c.push(A,k,k,C,C,A)}}else return;let g=new(cd(c)?To:wo)(c,1);g.version=x;let m=r.get(f);m&&t.remove(m),r.set(f,g)}function h(f){let c=r.get(f);if(c){let d=f.index;d!==null&&c.version<d.version&&u(f)}else u(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function y1(n,t,e){let i;function s(c){i=c}let r,o;function a(c){r=c.type,o=c.bytesPerElement}function l(c,d){n.drawElements(i,d,r,c*o),e.update(d,i,1)}function u(c,d,p){p!==0&&(n.drawElementsInstanced(i,d,r,c*o,p),e.update(d,i,p))}function h(c,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,c,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];e.update(g,i,1)}function f(c,d,p,x){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<c.length;m++)u(c[m]/o,d[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,c,0,x,0,p);let m=0;for(let _=0;_<p;_++)m+=d[_]*x[_];e.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function v1(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function _1(n,t,e){let i=new WeakMap,s=new Ae;function r(o,a,l){let u=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,c=i.get(a);if(c===void 0||c.count!==f){let w=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",w)};c!==void 0&&c.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;d===!0&&(y=1),p===!0&&(y=2),x===!0&&(y=3);let v=a.attributes.position.count*y,A=1;v>t.maxTextureSize&&(A=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let k=new Float32Array(v*A*4*f),C=new So(k,v,A,f);C.type=Yn,C.needsUpdate=!0;let D=y*4;for(let M=0;M<f;M++){let S=g[M],I=m[M],L=_[M],Z=v*A*4*M;for(let U=0;U<S.count;U++){let T=U*D;d===!0&&(s.fromBufferAttribute(S,U),k[Z+T+0]=s.x,k[Z+T+1]=s.y,k[Z+T+2]=s.z,k[Z+T+3]=0),p===!0&&(s.fromBufferAttribute(I,U),k[Z+T+4]=s.x,k[Z+T+5]=s.y,k[Z+T+6]=s.z,k[Z+T+7]=0),x===!0&&(s.fromBufferAttribute(L,U),k[Z+T+8]=s.x,k[Z+T+9]=s.y,k[Z+T+10]=s.z,k[Z+T+11]=L.itemSize===4?s.w:1)}}c={count:f,texture:C,size:new Pt(v,A)},i.set(a,c),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<u.length;x++)d+=u[x];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",c.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",c.size)}return{update:r}}function b1(n,t,e,i){let s=new WeakMap;function r(l){let u=i.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==u&&(t.update(f),s.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==u&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let c=l.skeleton;s.get(c)!==u&&(c.update(),s.set(c,u))}return f}function o(){s=new WeakMap}function a(l){let u=l.target;u.removeEventListener("dispose",a),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:r,dispose:o}}var Io=class extends un{constructor(t,e,i,s,r,o,a,l,u,h=Ss){if(h!==Ss&&h!==Ds)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Ss&&(i=Bi),i===void 0&&h===Ds&&(i=Is),super(null,s,r,o,a,l,h,i,u),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:An,this.minFilter=l!==void 0?l:An,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},fd=new un,xu=new Io(1,1),pd=new So,md=new Yl,gd=new ko,yu=[],vu=[],_u=new Float32Array(16),bu=new Float32Array(9),Mu=new Float32Array(4);function Gs(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=yu[s];if(r===void 0&&(r=new Float32Array(s),yu[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Le(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ne(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Xo(n,t){let e=vu[t];e===void 0&&(e=new Int32Array(t),vu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function M1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function E1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;n.uniform2fv(this.addr,t),Ne(e,t)}}function S1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;n.uniform3fv(this.addr,t),Ne(e,t)}}function w1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;n.uniform4fv(this.addr,t),Ne(e,t)}}function T1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(Le(e,i))return;Mu.set(i),n.uniformMatrix2fv(this.addr,!1,Mu),Ne(e,i)}}function A1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(Le(e,i))return;bu.set(i),n.uniformMatrix3fv(this.addr,!1,bu),Ne(e,i)}}function k1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(Le(e,i))return;_u.set(i),n.uniformMatrix4fv(this.addr,!1,_u),Ne(e,i)}}function R1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function C1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;n.uniform2iv(this.addr,t),Ne(e,t)}}function P1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;n.uniform3iv(this.addr,t),Ne(e,t)}}function I1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;n.uniform4iv(this.addr,t),Ne(e,t)}}function D1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function z1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;n.uniform2uiv(this.addr,t),Ne(e,t)}}function L1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;n.uniform3uiv(this.addr,t),Ne(e,t)}}function N1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;n.uniform4uiv(this.addr,t),Ne(e,t)}}function O1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(xu.compareFunction=ad,r=xu):r=fd,e.setTexture2D(t||r,s)}function U1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||md,s)}function F1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||gd,s)}function B1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||pd,s)}function H1(n){switch(n){case 5126:return M1;case 35664:return E1;case 35665:return S1;case 35666:return w1;case 35674:return T1;case 35675:return A1;case 35676:return k1;case 5124:case 35670:return R1;case 35667:case 35671:return C1;case 35668:case 35672:return P1;case 35669:case 35673:return I1;case 5125:return D1;case 36294:return z1;case 36295:return L1;case 36296:return N1;case 35678:case 36198:case 36298:case 36306:case 35682:return O1;case 35679:case 36299:case 36307:return U1;case 35680:case 36300:case 36308:case 36293:return F1;case 36289:case 36303:case 36311:case 36292:return B1}}function V1(n,t){n.uniform1fv(this.addr,t)}function G1(n,t){let e=Gs(t,this.size,2);n.uniform2fv(this.addr,e)}function W1(n,t){let e=Gs(t,this.size,3);n.uniform3fv(this.addr,e)}function $1(n,t){let e=Gs(t,this.size,4);n.uniform4fv(this.addr,e)}function X1(n,t){let e=Gs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function j1(n,t){let e=Gs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Y1(n,t){let e=Gs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Z1(n,t){n.uniform1iv(this.addr,t)}function K1(n,t){n.uniform2iv(this.addr,t)}function q1(n,t){n.uniform3iv(this.addr,t)}function J1(n,t){n.uniform4iv(this.addr,t)}function Q1(n,t){n.uniform1uiv(this.addr,t)}function tx(n,t){n.uniform2uiv(this.addr,t)}function ex(n,t){n.uniform3uiv(this.addr,t)}function nx(n,t){n.uniform4uiv(this.addr,t)}function ix(n,t,e){let i=this.cache,s=t.length,r=Xo(e,s);Le(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||fd,r[o])}function sx(n,t,e){let i=this.cache,s=t.length,r=Xo(e,s);Le(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||md,r[o])}function rx(n,t,e){let i=this.cache,s=t.length,r=Xo(e,s);Le(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||gd,r[o])}function ox(n,t,e){let i=this.cache,s=t.length,r=Xo(e,s);Le(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||pd,r[o])}function ax(n){switch(n){case 5126:return V1;case 35664:return G1;case 35665:return W1;case 35666:return $1;case 35674:return X1;case 35675:return j1;case 35676:return Y1;case 5124:case 35670:return Z1;case 35667:case 35671:return K1;case 35668:case 35672:return q1;case 35669:case 35673:return J1;case 5125:return Q1;case 36294:return tx;case 36295:return ex;case 36296:return nx;case 35678:case 36198:case 36298:case 36306:case 35682:return ix;case 35679:case 36299:case 36307:return sx;case 35680:case 36300:case 36308:case 36293:return rx;case 36289:case 36303:case 36311:case 36292:return ox}}var ql=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=H1(e.type)}},Jl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ax(e.type)}},Ql=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},tl=/(\w+)(\])?(\[|\.)?/g;function Eu(n,t){n.seq.push(t),n.map[t.id]=t}function lx(n,t,e){let i=n.name,s=i.length;for(tl.lastIndex=0;;){let r=tl.exec(i),o=tl.lastIndex,a=r[1],l=r[2]==="]",u=r[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===s){Eu(e,u===void 0?new ql(a,n,t):new Jl(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new Ql(a),Eu(e,f)),e=f}}}var As=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);lx(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Su(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var cx=37297,hx=0;function ux(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var wu=new qt;function dx(n){se._getMatrix(wu,se.workingColorSpace,n);let t=`mat3( ${wu.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(n)){case $o:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Tu(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+ux(n.getShaderSource(t),o)}else return s}function fx(n,t){let e=dx(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function px(n,t){let e;switch(t){case Sp:e="Linear";break;case wp:e="Reinhard";break;case Tp:e="Cineon";break;case Ap:e="ACESFilmic";break;case Rp:e="AgX";break;case Cp:e="Neutral";break;case kp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var so=new nt;function mx(){se.getLuminanceCoefficients(so);let n=so.x.toFixed(4),t=so.y.toFixed(4),e=so.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sr).join(`
`)}function xx(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function yx(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function sr(n){return n!==""}function Au(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ku(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var vx=/^[ \t]*#include +<([\w\d./]+)>/gm;function tc(n){return n.replace(vx,bx)}var _x=new Map;function bx(n,t){let e=Jt[t];if(e===void 0){let i=_x.get(t);if(i!==void 0)e=Jt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return tc(e)}var Mx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ru(n){return n.replace(Mx,Ex)}function Ex(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cu(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Sx(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ju?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===ip?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===jn&&(t="SHADOWMAP_TYPE_VSM"),t}function wx(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Rs:case Cs:t="ENVMAP_TYPE_CUBE";break;case Wo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Tx(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Cs&&(t="ENVMAP_MODE_REFRACTION"),t}function Ax(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Yu:t="ENVMAP_BLENDING_MULTIPLY";break;case Mp:t="ENVMAP_BLENDING_MIX";break;case Ep:t="ENVMAP_BLENDING_ADD";break}return t}function kx(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Rx(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Sx(e),u=wx(e),h=Tx(e),f=Ax(e),c=kx(e),d=gx(e),p=xx(r),x=s.createProgram(),g,m,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(sr).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(sr).join(`
`),m.length>0&&(m+=`
`)):(g=[Cu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sr).join(`
`),m=[Cu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",c?"#define CUBEUV_TEXEL_WIDTH "+c.texelWidth:"",c?"#define CUBEUV_TEXEL_HEIGHT "+c.texelHeight:"",c?"#define CUBEUV_MAX_MIP "+c.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_i?"#define TONE_MAPPING":"",e.toneMapping!==_i?Jt.tonemapping_pars_fragment:"",e.toneMapping!==_i?px("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,fx("linearToOutputTexel",e.outputColorSpace),mx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(sr).join(`
`)),o=tc(o),o=Au(o,e),o=ku(o,e),a=tc(a),a=Au(a,e),a=ku(a,e),o=Ru(o),a=Ru(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Gh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Gh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=_+g+o,v=_+m+a,A=Su(s,s.VERTEX_SHADER,y),k=Su(s,s.FRAGMENT_SHADER,v);s.attachShader(x,A),s.attachShader(x,k),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(S){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(x).trim(),L=s.getShaderInfoLog(A).trim(),Z=s.getShaderInfoLog(k).trim(),U=!0,T=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,A,k);else{let V=Tu(s,A,"vertex"),X=Tu(s,k,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+I+`
`+V+`
`+X)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(L===""||Z==="")&&(T=!1);T&&(S.diagnostics={runnable:U,programLog:I,vertexShader:{log:L,prefix:g},fragmentShader:{log:Z,prefix:m}})}s.deleteShader(A),s.deleteShader(k),D=new As(s,x),w=yx(s,x)}let D;this.getUniforms=function(){return D===void 0&&C(this),D};let w;this.getAttributes=function(){return w===void 0&&C(this),w};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,cx)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=hx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=k,this}var Cx=0,ec=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new nc(t),e.set(t,i)),i}},nc=class{constructor(t){this.id=Cx++,this.code=t,this.usedTimes=0}};function Px(n,t,e,i,s,r,o){let a=new ur,l=new ec,u=new Set,h=[],f=s.logarithmicDepthBuffer,c=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return u.add(w),w===0?"uv":`uv${w}`}function g(w,M,S,I,L){let Z=I.fog,U=L.geometry,T=w.isMeshStandardMaterial?I.environment:null,V=(w.isMeshStandardMaterial?e:t).get(w.envMap||T),X=V&&V.mapping===Wo?V.image.height:null,K=p[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let ut=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,st=ut!==void 0?ut.length:0,et=0;U.morphAttributes.position!==void 0&&(et=1),U.morphAttributes.normal!==void 0&&(et=2),U.morphAttributes.color!==void 0&&(et=3);let vt,F,J,it;if(K){let Ft=zn[K];vt=Ft.vertexShader,F=Ft.fragmentShader}else vt=w.vertexShader,F=w.fragmentShader,l.update(w),J=l.getVertexShaderID(w),it=l.getFragmentShaderID(w);let tt=n.getRenderTarget(),bt=n.state.buffers.depth.getReversed(),j=L.isInstancedMesh===!0,Q=L.isBatchedMesh===!0,at=!!w.map,W=!!w.matcap,q=!!V,N=!!w.aoMap,xt=!!w.lightMap,mt=!!w.bumpMap,kt=!!w.normalMap,wt=!!w.displacementMap,Tt=!!w.emissiveMap,Ct=!!w.metalnessMap,B=!!w.roughnessMap,R=w.anisotropy>0,ct=w.clearcoat>0,_t=w.dispersion>0,St=w.iridescence>0,At=w.sheen>0,Ot=w.transmission>0,Lt=R&&!!w.anisotropyMap,It=ct&&!!w.clearcoatMap,$t=ct&&!!w.clearcoatNormalMap,$=ct&&!!w.clearcoatRoughnessMap,b=St&&!!w.iridescenceMap,E=St&&!!w.iridescenceThicknessMap,P=At&&!!w.sheenColorMap,z=At&&!!w.sheenRoughnessMap,H=!!w.specularMap,lt=!!w.specularColorMap,ht=!!w.specularIntensityMap,G=Ot&&!!w.transmissionMap,rt=Ot&&!!w.thicknessMap,ot=!!w.gradientMap,Y=!!w.alphaMap,dt=w.alphaTest>0,yt=!!w.alphaHash,Dt=!!w.extensions,Ut=_i;w.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Ut=n.toneMapping);let jt={shaderID:K,shaderType:w.type,shaderName:w.name,vertexShader:vt,fragmentShader:F,defines:w.defines,customVertexShaderID:J,customFragmentShaderID:it,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:Q,batchingColor:Q&&L._colorsTexture!==null,instancing:j,instancingColor:j&&L.instanceColor!==null,instancingMorph:j&&L.morphTexture!==null,supportsVertexTextures:c,outputColorSpace:tt===null?n.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Vs,alphaToCoverage:!!w.alphaToCoverage,map:at,matcap:W,envMap:q,envMapMode:q&&V.mapping,envMapCubeUVHeight:X,aoMap:N,lightMap:xt,bumpMap:mt,normalMap:kt,displacementMap:c&&wt,emissiveMap:Tt,normalMapObjectSpace:kt&&w.normalMapType===zp,normalMapTangentSpace:kt&&w.normalMapType===od,metalnessMap:Ct,roughnessMap:B,anisotropy:R,anisotropyMap:Lt,clearcoat:ct,clearcoatMap:It,clearcoatNormalMap:$t,clearcoatRoughnessMap:$,dispersion:_t,iridescence:St,iridescenceMap:b,iridescenceThicknessMap:E,sheen:At,sheenColorMap:P,sheenRoughnessMap:z,specularMap:H,specularColorMap:lt,specularIntensityMap:ht,transmission:Ot,transmissionMap:G,thicknessMap:rt,gradientMap:ot,opaque:w.transparent===!1&&w.blending===Es&&w.alphaToCoverage===!1,alphaMap:Y,alphaTest:dt,alphaHash:yt,combine:w.combine,mapUv:at&&x(w.map.channel),aoMapUv:N&&x(w.aoMap.channel),lightMapUv:xt&&x(w.lightMap.channel),bumpMapUv:mt&&x(w.bumpMap.channel),normalMapUv:kt&&x(w.normalMap.channel),displacementMapUv:wt&&x(w.displacementMap.channel),emissiveMapUv:Tt&&x(w.emissiveMap.channel),metalnessMapUv:Ct&&x(w.metalnessMap.channel),roughnessMapUv:B&&x(w.roughnessMap.channel),anisotropyMapUv:Lt&&x(w.anisotropyMap.channel),clearcoatMapUv:It&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:$t&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:b&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:E&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:P&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:z&&x(w.sheenRoughnessMap.channel),specularMapUv:H&&x(w.specularMap.channel),specularColorMapUv:lt&&x(w.specularColorMap.channel),specularIntensityMapUv:ht&&x(w.specularIntensityMap.channel),transmissionMapUv:G&&x(w.transmissionMap.channel),thicknessMapUv:rt&&x(w.thicknessMap.channel),alphaMapUv:Y&&x(w.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(kt||R),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!U.attributes.uv&&(at||Y),fog:!!Z,useFog:w.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:bt,skinning:L.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:et,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&S.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ut,decodeVideoTexture:at&&w.map.isVideoTexture===!0&&se.getTransfer(w.map.colorSpace)===pe,decodeVideoTextureEmissive:Tt&&w.emissiveMap.isVideoTexture===!0&&se.getTransfer(w.emissiveMap.colorSpace)===pe,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ln,flipSided:w.side===hn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Dt&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&w.extensions.multiDraw===!0||Q)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return jt.vertexUv1s=u.has(1),jt.vertexUv2s=u.has(2),jt.vertexUv3s=u.has(3),u.clear(),jt}function m(w){let M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(let S in w.defines)M.push(S),M.push(w.defines[S]);return w.isRawShaderMaterial===!1&&(_(M,w),y(M,w),M.push(n.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function _(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function y(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function v(w){let M=p[w.type],S;if(M){let I=zn[M];S=bm.clone(I.uniforms)}else S=w.uniforms;return S}function A(w,M){let S;for(let I=0,L=h.length;I<L;I++){let Z=h[I];if(Z.cacheKey===M){S=Z,++S.usedTimes;break}}return S===void 0&&(S=new Rx(n,M,w,r),h.push(S)),S}function k(w){if(--w.usedTimes===0){let M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function C(w){l.remove(w)}function D(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:v,acquireProgram:A,releaseProgram:k,releaseShaderCache:C,programs:h,dispose:D}}function Ix(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Dx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Pu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Iu(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f,c,d,p,x,g){let m=n[t];return m===void 0?(m={id:f.id,object:f,geometry:c,material:d,groupOrder:p,renderOrder:f.renderOrder,z:x,group:g},n[t]=m):(m.id=f.id,m.object=f,m.geometry=c,m.material=d,m.groupOrder=p,m.renderOrder=f.renderOrder,m.z=x,m.group=g),t++,m}function a(f,c,d,p,x,g){let m=o(f,c,d,p,x,g);d.transmission>0?i.push(m):d.transparent===!0?s.push(m):e.push(m)}function l(f,c,d,p,x,g){let m=o(f,c,d,p,x,g);d.transmission>0?i.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function u(f,c){e.length>1&&e.sort(f||Dx),i.length>1&&i.sort(c||Pu),s.length>1&&s.sort(c||Pu)}function h(){for(let f=t,c=n.length;f<c;f++){let d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:u}}function zx(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Iu,n.set(i,[o])):s>=r.length?(o=new Iu,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Lx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new nt,color:new te};break;case"SpotLight":e={position:new nt,direction:new nt,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new nt,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new nt,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new nt,halfWidth:new nt,halfHeight:new nt};break}return n[t.id]=e,e}}}function Nx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Ox=0;function Ux(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Fx(n){let t=new Lx,e=Nx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new nt);let s=new nt,r=new re,o=new re;function a(u){let h=0,f=0,c=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let d=0,p=0,x=0,g=0,m=0,_=0,y=0,v=0,A=0,k=0,C=0;u.sort(Ux);for(let w=0,M=u.length;w<M;w++){let S=u[w],I=S.color,L=S.intensity,Z=S.distance,U=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)h+=I.r*L,f+=I.g*L,c+=I.b*L;else if(S.isLightProbe){for(let T=0;T<9;T++)i.probe[T].addScaledVector(S.sh.coefficients[T],L);C++}else if(S.isDirectionalLight){let T=t.get(S);if(T.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let V=S.shadow,X=e.get(S);X.shadowIntensity=V.intensity,X.shadowBias=V.bias,X.shadowNormalBias=V.normalBias,X.shadowRadius=V.radius,X.shadowMapSize=V.mapSize,i.directionalShadow[d]=X,i.directionalShadowMap[d]=U,i.directionalShadowMatrix[d]=S.shadow.matrix,_++}i.directional[d]=T,d++}else if(S.isSpotLight){let T=t.get(S);T.position.setFromMatrixPosition(S.matrixWorld),T.color.copy(I).multiplyScalar(L),T.distance=Z,T.coneCos=Math.cos(S.angle),T.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),T.decay=S.decay,i.spot[x]=T;let V=S.shadow;if(S.map&&(i.spotLightMap[A]=S.map,A++,V.updateMatrices(S),S.castShadow&&k++),i.spotLightMatrix[x]=V.matrix,S.castShadow){let X=e.get(S);X.shadowIntensity=V.intensity,X.shadowBias=V.bias,X.shadowNormalBias=V.normalBias,X.shadowRadius=V.radius,X.shadowMapSize=V.mapSize,i.spotShadow[x]=X,i.spotShadowMap[x]=U,v++}x++}else if(S.isRectAreaLight){let T=t.get(S);T.color.copy(I).multiplyScalar(L),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),i.rectArea[g]=T,g++}else if(S.isPointLight){let T=t.get(S);if(T.color.copy(S.color).multiplyScalar(S.intensity),T.distance=S.distance,T.decay=S.decay,S.castShadow){let V=S.shadow,X=e.get(S);X.shadowIntensity=V.intensity,X.shadowBias=V.bias,X.shadowNormalBias=V.normalBias,X.shadowRadius=V.radius,X.shadowMapSize=V.mapSize,X.shadowCameraNear=V.camera.near,X.shadowCameraFar=V.camera.far,i.pointShadow[p]=X,i.pointShadowMap[p]=U,i.pointShadowMatrix[p]=S.shadow.matrix,y++}i.point[p]=T,p++}else if(S.isHemisphereLight){let T=t.get(S);T.skyColor.copy(S.color).multiplyScalar(L),T.groundColor.copy(S.groundColor).multiplyScalar(L),i.hemi[m]=T,m++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Nt.LTC_FLOAT_1,i.rectAreaLTC2=Nt.LTC_FLOAT_2):(i.rectAreaLTC1=Nt.LTC_HALF_1,i.rectAreaLTC2=Nt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=c;let D=i.hash;(D.directionalLength!==d||D.pointLength!==p||D.spotLength!==x||D.rectAreaLength!==g||D.hemiLength!==m||D.numDirectionalShadows!==_||D.numPointShadows!==y||D.numSpotShadows!==v||D.numSpotMaps!==A||D.numLightProbes!==C)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=g,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=v+A-k,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=k,i.numLightProbes=C,D.directionalLength=d,D.pointLength=p,D.spotLength=x,D.rectAreaLength=g,D.hemiLength=m,D.numDirectionalShadows=_,D.numPointShadows=y,D.numSpotShadows=v,D.numSpotMaps=A,D.numLightProbes=C,i.version=Ox++)}function l(u,h){let f=0,c=0,d=0,p=0,x=0,g=h.matrixWorldInverse;for(let m=0,_=u.length;m<_;m++){let y=u[m];if(y.isDirectionalLight){let v=i.directional[f];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),f++}else if(y.isSpotLight){let v=i.spot[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),d++}else if(y.isRectAreaLight){let v=i.rectArea[p];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),p++}else if(y.isPointLight){let v=i.point[c];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),c++}else if(y.isHemisphereLight){let v=i.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:i}}function Du(n){let t=new Fx(n),e=[],i=[];function s(h){u.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Bx(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Du(n),t.set(s,[a])):r>=o.length?(a=new Du(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var ic=class extends Ei{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ip,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},sc=class extends Ei{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Hx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vx=`uniform sampler2D shadow_pass;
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
}`;function Gx(n,t,e){let i=new dr,s=new Pt,r=new Pt,o=new Ae,a=new ic({depthPacking:Dp}),l=new sc,u={},h=e.maxTextureSize,f={[Mi]:hn,[hn]:Mi,[Ln]:Ln},c=new Un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pt},radius:{value:4}},vertexShader:Hx,fragmentShader:Vx}),d=c.clone();d.defines.HORIZONTAL_PASS=1;let p=new He;p.setAttribute("position",new qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new me(p,c),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ju;let m=this.type;this.render=function(k,C,D){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||k.length===0)return;let w=n.getRenderTarget(),M=n.getActiveCubeFace(),S=n.getActiveMipmapLevel(),I=n.state;I.setBlending(vi),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let L=m!==jn&&this.type===jn,Z=m===jn&&this.type!==jn;for(let U=0,T=k.length;U<T;U++){let V=k[U],X=V.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let K=X.getFrameExtents();if(s.multiply(K),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,X.mapSize.y=r.y)),X.map===null||L===!0||Z===!0){let st=this.type!==jn?{minFilter:An,magFilter:An}:{};X.map!==null&&X.map.dispose(),X.map=new Qn(s.x,s.y,st),X.map.texture.name=V.name+".shadowMap",X.camera.updateProjectionMatrix()}n.setRenderTarget(X.map),n.clear();let ut=X.getViewportCount();for(let st=0;st<ut;st++){let et=X.getViewport(st);o.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),I.viewport(o),X.updateMatrices(V,st),i=X.getFrustum(),v(C,D,X.camera,V,this.type)}X.isPointLightShadow!==!0&&this.type===jn&&_(X,D),X.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(w,M,S)};function _(k,C){let D=t.update(x);c.defines.VSM_SAMPLES!==k.blurSamples&&(c.defines.VSM_SAMPLES=k.blurSamples,d.defines.VSM_SAMPLES=k.blurSamples,c.needsUpdate=!0,d.needsUpdate=!0),k.mapPass===null&&(k.mapPass=new Qn(s.x,s.y)),c.uniforms.shadow_pass.value=k.map.texture,c.uniforms.resolution.value=k.mapSize,c.uniforms.radius.value=k.radius,n.setRenderTarget(k.mapPass),n.clear(),n.renderBufferDirect(C,null,D,c,x,null),d.uniforms.shadow_pass.value=k.mapPass.texture,d.uniforms.resolution.value=k.mapSize,d.uniforms.radius.value=k.radius,n.setRenderTarget(k.map),n.clear(),n.renderBufferDirect(C,null,D,d,x,null)}function y(k,C,D,w){let M=null,S=D.isPointLight===!0?k.customDistanceMaterial:k.customDepthMaterial;if(S!==void 0)M=S;else if(M=D.isPointLight===!0?l:a,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let I=M.uuid,L=C.uuid,Z=u[I];Z===void 0&&(Z={},u[I]=Z);let U=Z[L];U===void 0&&(U=M.clone(),Z[L]=U,C.addEventListener("dispose",A)),M=U}if(M.visible=C.visible,M.wireframe=C.wireframe,w===jn?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:f[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,D.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let I=n.properties.get(M);I.light=D}return M}function v(k,C,D,w,M){if(k.visible===!1)return;if(k.layers.test(C.layers)&&(k.isMesh||k.isLine||k.isPoints)&&(k.castShadow||k.receiveShadow&&M===jn)&&(!k.frustumCulled||i.intersectsObject(k))){k.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,k.matrixWorld);let L=t.update(k),Z=k.material;if(Array.isArray(Z)){let U=L.groups;for(let T=0,V=U.length;T<V;T++){let X=U[T],K=Z[X.materialIndex];if(K&&K.visible){let ut=y(k,K,w,M);k.onBeforeShadow(n,k,C,D,L,ut,X),n.renderBufferDirect(D,null,L,ut,k,X),k.onAfterShadow(n,k,C,D,L,ut,X)}}}else if(Z.visible){let U=y(k,Z,w,M);k.onBeforeShadow(n,k,C,D,L,U,null),n.renderBufferDirect(D,null,L,U,k,null),k.onAfterShadow(n,k,C,D,L,U,null)}}let I=k.children;for(let L=0,Z=I.length;L<Z;L++)v(I[L],C,D,w,M)}function A(k){k.target.removeEventListener("dispose",A);for(let D in u){let w=u[D],M=k.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}var Wx={[cl]:hl,[ul]:pl,[dl]:ml,[ks]:fl,[hl]:cl,[pl]:ul,[ml]:dl,[fl]:ks};function $x(n,t){function e(){let G=!1,rt=new Ae,ot=null,Y=new Ae(0,0,0,0);return{setMask:function(dt){ot!==dt&&!G&&(n.colorMask(dt,dt,dt,dt),ot=dt)},setLocked:function(dt){G=dt},setClear:function(dt,yt,Dt,Ut,jt){jt===!0&&(dt*=Ut,yt*=Ut,Dt*=Ut),rt.set(dt,yt,Dt,Ut),Y.equals(rt)===!1&&(n.clearColor(dt,yt,Dt,Ut),Y.copy(rt))},reset:function(){G=!1,ot=null,Y.set(-1,0,0,0)}}}function i(){let G=!1,rt=!1,ot=null,Y=null,dt=null;return{setReversed:function(yt){if(rt!==yt){let Dt=t.get("EXT_clip_control");rt?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT);let Ut=dt;dt=null,this.setClear(Ut)}rt=yt},getReversed:function(){return rt},setTest:function(yt){yt?tt(n.DEPTH_TEST):bt(n.DEPTH_TEST)},setMask:function(yt){ot!==yt&&!G&&(n.depthMask(yt),ot=yt)},setFunc:function(yt){if(rt&&(yt=Wx[yt]),Y!==yt){switch(yt){case cl:n.depthFunc(n.NEVER);break;case hl:n.depthFunc(n.ALWAYS);break;case ul:n.depthFunc(n.LESS);break;case ks:n.depthFunc(n.LEQUAL);break;case dl:n.depthFunc(n.EQUAL);break;case fl:n.depthFunc(n.GEQUAL);break;case pl:n.depthFunc(n.GREATER);break;case ml:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Y=yt}},setLocked:function(yt){G=yt},setClear:function(yt){dt!==yt&&(rt&&(yt=1-yt),n.clearDepth(yt),dt=yt)},reset:function(){G=!1,ot=null,Y=null,dt=null,rt=!1}}}function s(){let G=!1,rt=null,ot=null,Y=null,dt=null,yt=null,Dt=null,Ut=null,jt=null;return{setTest:function(Ft){G||(Ft?tt(n.STENCIL_TEST):bt(n.STENCIL_TEST))},setMask:function(Ft){rt!==Ft&&!G&&(n.stencilMask(Ft),rt=Ft)},setFunc:function(Ft,ee,ye){(ot!==Ft||Y!==ee||dt!==ye)&&(n.stencilFunc(Ft,ee,ye),ot=Ft,Y=ee,dt=ye)},setOp:function(Ft,ee,ye){(yt!==Ft||Dt!==ee||Ut!==ye)&&(n.stencilOp(Ft,ee,ye),yt=Ft,Dt=ee,Ut=ye)},setLocked:function(Ft){G=Ft},setClear:function(Ft){jt!==Ft&&(n.clearStencil(Ft),jt=Ft)},reset:function(){G=!1,rt=null,ot=null,Y=null,dt=null,yt=null,Dt=null,Ut=null,jt=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,u=new WeakMap,h={},f={},c=new WeakMap,d=[],p=null,x=!1,g=null,m=null,_=null,y=null,v=null,A=null,k=null,C=new te(0,0,0),D=0,w=!1,M=null,S=null,I=null,L=null,Z=null,U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),T=!1,V=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(X)[1]),T=V>=1):X.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),T=V>=2);let K=null,ut={},st=n.getParameter(n.SCISSOR_BOX),et=n.getParameter(n.VIEWPORT),vt=new Ae().fromArray(st),F=new Ae().fromArray(et);function J(G,rt,ot,Y){let dt=new Uint8Array(4),yt=n.createTexture();n.bindTexture(G,yt),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Dt=0;Dt<ot;Dt++)G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?n.texImage3D(rt,0,n.RGBA,1,1,Y,0,n.RGBA,n.UNSIGNED_BYTE,dt):n.texImage2D(rt+Dt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,dt);return yt}let it={};it[n.TEXTURE_2D]=J(n.TEXTURE_2D,n.TEXTURE_2D,1),it[n.TEXTURE_CUBE_MAP]=J(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),it[n.TEXTURE_2D_ARRAY]=J(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),it[n.TEXTURE_3D]=J(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),tt(n.DEPTH_TEST),o.setFunc(ks),mt(!1),kt(zh),tt(n.CULL_FACE),N(vi);function tt(G){h[G]!==!0&&(n.enable(G),h[G]=!0)}function bt(G){h[G]!==!1&&(n.disable(G),h[G]=!1)}function j(G,rt){return f[G]!==rt?(n.bindFramebuffer(G,rt),f[G]=rt,G===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=rt),G===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=rt),!0):!1}function Q(G,rt){let ot=d,Y=!1;if(G){ot=c.get(rt),ot===void 0&&(ot=[],c.set(rt,ot));let dt=G.textures;if(ot.length!==dt.length||ot[0]!==n.COLOR_ATTACHMENT0){for(let yt=0,Dt=dt.length;yt<Dt;yt++)ot[yt]=n.COLOR_ATTACHMENT0+yt;ot.length=dt.length,Y=!0}}else ot[0]!==n.BACK&&(ot[0]=n.BACK,Y=!0);Y&&n.drawBuffers(ot)}function at(G){return p!==G?(n.useProgram(G),p=G,!0):!1}let W={[Ni]:n.FUNC_ADD,[rp]:n.FUNC_SUBTRACT,[op]:n.FUNC_REVERSE_SUBTRACT};W[ap]=n.MIN,W[lp]=n.MAX;let q={[cp]:n.ZERO,[hp]:n.ONE,[up]:n.SRC_COLOR,[al]:n.SRC_ALPHA,[xp]:n.SRC_ALPHA_SATURATE,[mp]:n.DST_COLOR,[fp]:n.DST_ALPHA,[dp]:n.ONE_MINUS_SRC_COLOR,[ll]:n.ONE_MINUS_SRC_ALPHA,[gp]:n.ONE_MINUS_DST_COLOR,[pp]:n.ONE_MINUS_DST_ALPHA,[yp]:n.CONSTANT_COLOR,[vp]:n.ONE_MINUS_CONSTANT_COLOR,[_p]:n.CONSTANT_ALPHA,[bp]:n.ONE_MINUS_CONSTANT_ALPHA};function N(G,rt,ot,Y,dt,yt,Dt,Ut,jt,Ft){if(G===vi){x===!0&&(bt(n.BLEND),x=!1);return}if(x===!1&&(tt(n.BLEND),x=!0),G!==sp){if(G!==g||Ft!==w){if((m!==Ni||v!==Ni)&&(n.blendEquation(n.FUNC_ADD),m=Ni,v=Ni),Ft)switch(G){case Es:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Lh:n.blendFunc(n.ONE,n.ONE);break;case Nh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Oh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Es:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Lh:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Nh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Oh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}_=null,y=null,A=null,k=null,C.set(0,0,0),D=0,g=G,w=Ft}return}dt=dt||rt,yt=yt||ot,Dt=Dt||Y,(rt!==m||dt!==v)&&(n.blendEquationSeparate(W[rt],W[dt]),m=rt,v=dt),(ot!==_||Y!==y||yt!==A||Dt!==k)&&(n.blendFuncSeparate(q[ot],q[Y],q[yt],q[Dt]),_=ot,y=Y,A=yt,k=Dt),(Ut.equals(C)===!1||jt!==D)&&(n.blendColor(Ut.r,Ut.g,Ut.b,jt),C.copy(Ut),D=jt),g=G,w=!1}function xt(G,rt){G.side===Ln?bt(n.CULL_FACE):tt(n.CULL_FACE);let ot=G.side===hn;rt&&(ot=!ot),mt(ot),G.blending===Es&&G.transparent===!1?N(vi):N(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let Y=G.stencilWrite;a.setTest(Y),Y&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Tt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?tt(n.SAMPLE_ALPHA_TO_COVERAGE):bt(n.SAMPLE_ALPHA_TO_COVERAGE)}function mt(G){M!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),M=G)}function kt(G){G!==ep?(tt(n.CULL_FACE),G!==S&&(G===zh?n.cullFace(n.BACK):G===np?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):bt(n.CULL_FACE),S=G}function wt(G){G!==I&&(T&&n.lineWidth(G),I=G)}function Tt(G,rt,ot){G?(tt(n.POLYGON_OFFSET_FILL),(L!==rt||Z!==ot)&&(n.polygonOffset(rt,ot),L=rt,Z=ot)):bt(n.POLYGON_OFFSET_FILL)}function Ct(G){G?tt(n.SCISSOR_TEST):bt(n.SCISSOR_TEST)}function B(G){G===void 0&&(G=n.TEXTURE0+U-1),K!==G&&(n.activeTexture(G),K=G)}function R(G,rt,ot){ot===void 0&&(K===null?ot=n.TEXTURE0+U-1:ot=K);let Y=ut[ot];Y===void 0&&(Y={type:void 0,texture:void 0},ut[ot]=Y),(Y.type!==G||Y.texture!==rt)&&(K!==ot&&(n.activeTexture(ot),K=ot),n.bindTexture(G,rt||it[G]),Y.type=G,Y.texture=rt)}function ct(){let G=ut[K];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function _t(){try{n.compressedTexImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function St(){try{n.compressedTexImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function At(){try{n.texSubImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ot(){try{n.texSubImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Lt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function It(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function $t(){try{n.texStorage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function $(){try{n.texStorage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function b(){try{n.texImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function E(){try{n.texImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function P(G){vt.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),vt.copy(G))}function z(G){F.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),F.copy(G))}function H(G,rt){let ot=u.get(rt);ot===void 0&&(ot=new WeakMap,u.set(rt,ot));let Y=ot.get(G);Y===void 0&&(Y=n.getUniformBlockIndex(rt,G.name),ot.set(G,Y))}function lt(G,rt){let Y=u.get(rt).get(G);l.get(rt)!==Y&&(n.uniformBlockBinding(rt,Y,G.__bindingPointIndex),l.set(rt,Y))}function ht(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},K=null,ut={},f={},c=new WeakMap,d=[],p=null,x=!1,g=null,m=null,_=null,y=null,v=null,A=null,k=null,C=new te(0,0,0),D=0,w=!1,M=null,S=null,I=null,L=null,Z=null,vt.set(0,0,n.canvas.width,n.canvas.height),F.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:tt,disable:bt,bindFramebuffer:j,drawBuffers:Q,useProgram:at,setBlending:N,setMaterial:xt,setFlipSided:mt,setCullFace:kt,setLineWidth:wt,setPolygonOffset:Tt,setScissorTest:Ct,activeTexture:B,bindTexture:R,unbindTexture:ct,compressedTexImage2D:_t,compressedTexImage3D:St,texImage2D:b,texImage3D:E,updateUBOMapping:H,uniformBlockBinding:lt,texStorage2D:$t,texStorage3D:$,texSubImage2D:At,texSubImage3D:Ot,compressedTexSubImage2D:Lt,compressedTexSubImage3D:It,scissor:P,viewport:z,reset:ht}}function zu(n,t,e,i){let s=Xx(i);switch(e){case Qu:return n*t;case ed:return n*t;case nd:return n*t*2;case id:return n*t/s.components*s.byteLength;case zc:return n*t/s.components*s.byteLength;case sd:return n*t*2/s.components*s.byteLength;case Lc:return n*t*2/s.components*s.byteLength;case td:return n*t*3/s.components*s.byteLength;case Tn:return n*t*4/s.components*s.byteLength;case Nc:return n*t*4/s.components*s.byteLength;case mo:case go:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case xo:case yo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case _l:case Ml:return Math.max(n,16)*Math.max(t,8)/4;case vl:case bl:return Math.max(n,8)*Math.max(t,8)/2;case El:case Sl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case wl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Tl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Al:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case kl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Pl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Il:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Dl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case zl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Nl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ol:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Ul:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Fl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case vo:case Bl:case Hl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case rd:case Vl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Gl:case Wl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Xx(n){switch(n){case qn:case Ku:return{byteLength:1,components:1};case cr:case qu:case vr:return{byteLength:2,components:1};case Ic:case Dc:return{byteLength:2,components:4};case Bi:case Pc:case Yn:return{byteLength:4,components:1};case Ju:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function jx(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Pt,h=new WeakMap,f,c=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(B,R){return d?new OffscreenCanvas(B,R):Mo("canvas")}function x(B,R,ct){let _t=1,St=Ct(B);if((St.width>ct||St.height>ct)&&(_t=ct/Math.max(St.width,St.height)),_t<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let At=Math.floor(_t*St.width),Ot=Math.floor(_t*St.height);f===void 0&&(f=p(At,Ot));let Lt=R?p(At,Ot):f;return Lt.width=At,Lt.height=Ot,Lt.getContext("2d").drawImage(B,0,0,At,Ot),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+St.width+"x"+St.height+") to ("+At+"x"+Ot+")."),Lt}else return"data"in B&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+St.width+"x"+St.height+")."),B;return B}function g(B){return B.generateMipmaps}function m(B){n.generateMipmap(B)}function _(B){return B.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?n.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(B,R,ct,_t,St=!1){if(B!==null){if(n[B]!==void 0)return n[B];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let At=R;if(R===n.RED&&(ct===n.FLOAT&&(At=n.R32F),ct===n.HALF_FLOAT&&(At=n.R16F),ct===n.UNSIGNED_BYTE&&(At=n.R8)),R===n.RED_INTEGER&&(ct===n.UNSIGNED_BYTE&&(At=n.R8UI),ct===n.UNSIGNED_SHORT&&(At=n.R16UI),ct===n.UNSIGNED_INT&&(At=n.R32UI),ct===n.BYTE&&(At=n.R8I),ct===n.SHORT&&(At=n.R16I),ct===n.INT&&(At=n.R32I)),R===n.RG&&(ct===n.FLOAT&&(At=n.RG32F),ct===n.HALF_FLOAT&&(At=n.RG16F),ct===n.UNSIGNED_BYTE&&(At=n.RG8)),R===n.RG_INTEGER&&(ct===n.UNSIGNED_BYTE&&(At=n.RG8UI),ct===n.UNSIGNED_SHORT&&(At=n.RG16UI),ct===n.UNSIGNED_INT&&(At=n.RG32UI),ct===n.BYTE&&(At=n.RG8I),ct===n.SHORT&&(At=n.RG16I),ct===n.INT&&(At=n.RG32I)),R===n.RGB_INTEGER&&(ct===n.UNSIGNED_BYTE&&(At=n.RGB8UI),ct===n.UNSIGNED_SHORT&&(At=n.RGB16UI),ct===n.UNSIGNED_INT&&(At=n.RGB32UI),ct===n.BYTE&&(At=n.RGB8I),ct===n.SHORT&&(At=n.RGB16I),ct===n.INT&&(At=n.RGB32I)),R===n.RGBA_INTEGER&&(ct===n.UNSIGNED_BYTE&&(At=n.RGBA8UI),ct===n.UNSIGNED_SHORT&&(At=n.RGBA16UI),ct===n.UNSIGNED_INT&&(At=n.RGBA32UI),ct===n.BYTE&&(At=n.RGBA8I),ct===n.SHORT&&(At=n.RGBA16I),ct===n.INT&&(At=n.RGBA32I)),R===n.RGB&&ct===n.UNSIGNED_INT_5_9_9_9_REV&&(At=n.RGB9_E5),R===n.RGBA){let Ot=St?$o:se.getTransfer(_t);ct===n.FLOAT&&(At=n.RGBA32F),ct===n.HALF_FLOAT&&(At=n.RGBA16F),ct===n.UNSIGNED_BYTE&&(At=Ot===pe?n.SRGB8_ALPHA8:n.RGBA8),ct===n.UNSIGNED_SHORT_4_4_4_4&&(At=n.RGBA4),ct===n.UNSIGNED_SHORT_5_5_5_1&&(At=n.RGB5_A1)}return(At===n.R16F||At===n.R32F||At===n.RG16F||At===n.RG32F||At===n.RGBA16F||At===n.RGBA32F)&&t.get("EXT_color_buffer_float"),At}function v(B,R){let ct;return B?R===null||R===Bi||R===Is?ct=n.DEPTH24_STENCIL8:R===Yn?ct=n.DEPTH32F_STENCIL8:R===cr&&(ct=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Bi||R===Is?ct=n.DEPTH_COMPONENT24:R===Yn?ct=n.DEPTH_COMPONENT32F:R===cr&&(ct=n.DEPTH_COMPONENT16),ct}function A(B,R){return g(B)===!0||B.isFramebufferTexture&&B.minFilter!==An&&B.minFilter!==Nn?Math.log2(Math.max(R.width,R.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?R.mipmaps.length:1}function k(B){let R=B.target;R.removeEventListener("dispose",k),D(R),R.isVideoTexture&&h.delete(R)}function C(B){let R=B.target;R.removeEventListener("dispose",C),M(R)}function D(B){let R=i.get(B);if(R.__webglInit===void 0)return;let ct=B.source,_t=c.get(ct);if(_t){let St=_t[R.__cacheKey];St.usedTimes--,St.usedTimes===0&&w(B),Object.keys(_t).length===0&&c.delete(ct)}i.remove(B)}function w(B){let R=i.get(B);n.deleteTexture(R.__webglTexture);let ct=B.source,_t=c.get(ct);delete _t[R.__cacheKey],o.memory.textures--}function M(B){let R=i.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),i.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let _t=0;_t<6;_t++){if(Array.isArray(R.__webglFramebuffer[_t]))for(let St=0;St<R.__webglFramebuffer[_t].length;St++)n.deleteFramebuffer(R.__webglFramebuffer[_t][St]);else n.deleteFramebuffer(R.__webglFramebuffer[_t]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[_t])}else{if(Array.isArray(R.__webglFramebuffer))for(let _t=0;_t<R.__webglFramebuffer.length;_t++)n.deleteFramebuffer(R.__webglFramebuffer[_t]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let _t=0;_t<R.__webglColorRenderbuffer.length;_t++)R.__webglColorRenderbuffer[_t]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[_t]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let ct=B.textures;for(let _t=0,St=ct.length;_t<St;_t++){let At=i.get(ct[_t]);At.__webglTexture&&(n.deleteTexture(At.__webglTexture),o.memory.textures--),i.remove(ct[_t])}i.remove(B)}let S=0;function I(){S=0}function L(){let B=S;return B>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+s.maxTextures),S+=1,B}function Z(B){let R=[];return R.push(B.wrapS),R.push(B.wrapT),R.push(B.wrapR||0),R.push(B.magFilter),R.push(B.minFilter),R.push(B.anisotropy),R.push(B.internalFormat),R.push(B.format),R.push(B.type),R.push(B.generateMipmaps),R.push(B.premultiplyAlpha),R.push(B.flipY),R.push(B.unpackAlignment),R.push(B.colorSpace),R.join()}function U(B,R){let ct=i.get(B);if(B.isVideoTexture&&wt(B),B.isRenderTargetTexture===!1&&B.version>0&&ct.__version!==B.version){let _t=B.image;if(_t===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(_t.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{F(ct,B,R);return}}e.bindTexture(n.TEXTURE_2D,ct.__webglTexture,n.TEXTURE0+R)}function T(B,R){let ct=i.get(B);if(B.version>0&&ct.__version!==B.version){F(ct,B,R);return}e.bindTexture(n.TEXTURE_2D_ARRAY,ct.__webglTexture,n.TEXTURE0+R)}function V(B,R){let ct=i.get(B);if(B.version>0&&ct.__version!==B.version){F(ct,B,R);return}e.bindTexture(n.TEXTURE_3D,ct.__webglTexture,n.TEXTURE0+R)}function X(B,R){let ct=i.get(B);if(B.version>0&&ct.__version!==B.version){J(ct,B,R);return}e.bindTexture(n.TEXTURE_CUBE_MAP,ct.__webglTexture,n.TEXTURE0+R)}let K={[Ps]:n.REPEAT,[Ui]:n.CLAMP_TO_EDGE,[yl]:n.MIRRORED_REPEAT},ut={[An]:n.NEAREST,[Pp]:n.NEAREST_MIPMAP_NEAREST,[Ur]:n.NEAREST_MIPMAP_LINEAR,[Nn]:n.LINEAR,[Aa]:n.LINEAR_MIPMAP_NEAREST,[Fi]:n.LINEAR_MIPMAP_LINEAR},st={[Lp]:n.NEVER,[Hp]:n.ALWAYS,[Np]:n.LESS,[ad]:n.LEQUAL,[Op]:n.EQUAL,[Bp]:n.GEQUAL,[Up]:n.GREATER,[Fp]:n.NOTEQUAL};function et(B,R){if(R.type===Yn&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===Nn||R.magFilter===Aa||R.magFilter===Ur||R.magFilter===Fi||R.minFilter===Nn||R.minFilter===Aa||R.minFilter===Ur||R.minFilter===Fi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(B,n.TEXTURE_WRAP_S,K[R.wrapS]),n.texParameteri(B,n.TEXTURE_WRAP_T,K[R.wrapT]),(B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY)&&n.texParameteri(B,n.TEXTURE_WRAP_R,K[R.wrapR]),n.texParameteri(B,n.TEXTURE_MAG_FILTER,ut[R.magFilter]),n.texParameteri(B,n.TEXTURE_MIN_FILTER,ut[R.minFilter]),R.compareFunction&&(n.texParameteri(B,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(B,n.TEXTURE_COMPARE_FUNC,st[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===An||R.minFilter!==Ur&&R.minFilter!==Fi||R.type===Yn&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let ct=t.get("EXT_texture_filter_anisotropic");n.texParameterf(B,ct.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function vt(B,R){let ct=!1;B.__webglInit===void 0&&(B.__webglInit=!0,R.addEventListener("dispose",k));let _t=R.source,St=c.get(_t);St===void 0&&(St={},c.set(_t,St));let At=Z(R);if(At!==B.__cacheKey){St[At]===void 0&&(St[At]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,ct=!0),St[At].usedTimes++;let Ot=St[B.__cacheKey];Ot!==void 0&&(St[B.__cacheKey].usedTimes--,Ot.usedTimes===0&&w(R)),B.__cacheKey=At,B.__webglTexture=St[At].texture}return ct}function F(B,R,ct){let _t=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(_t=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(_t=n.TEXTURE_3D);let St=vt(B,R),At=R.source;e.bindTexture(_t,B.__webglTexture,n.TEXTURE0+ct);let Ot=i.get(At);if(At.version!==Ot.__version||St===!0){e.activeTexture(n.TEXTURE0+ct);let Lt=se.getPrimaries(se.workingColorSpace),It=R.colorSpace===xi?null:se.getPrimaries(R.colorSpace),$t=R.colorSpace===xi||Lt===It?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t);let $=x(R.image,!1,s.maxTextureSize);$=Tt(R,$);let b=r.convert(R.format,R.colorSpace),E=r.convert(R.type),P=y(R.internalFormat,b,E,R.colorSpace,R.isVideoTexture);et(_t,R);let z,H=R.mipmaps,lt=R.isVideoTexture!==!0,ht=Ot.__version===void 0||St===!0,G=At.dataReady,rt=A(R,$);if(R.isDepthTexture)P=v(R.format===Ds,R.type),ht&&(lt?e.texStorage2D(n.TEXTURE_2D,1,P,$.width,$.height):e.texImage2D(n.TEXTURE_2D,0,P,$.width,$.height,0,b,E,null));else if(R.isDataTexture)if(H.length>0){lt&&ht&&e.texStorage2D(n.TEXTURE_2D,rt,P,H[0].width,H[0].height);for(let ot=0,Y=H.length;ot<Y;ot++)z=H[ot],lt?G&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,z.width,z.height,b,E,z.data):e.texImage2D(n.TEXTURE_2D,ot,P,z.width,z.height,0,b,E,z.data);R.generateMipmaps=!1}else lt?(ht&&e.texStorage2D(n.TEXTURE_2D,rt,P,$.width,$.height),G&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,$.width,$.height,b,E,$.data)):e.texImage2D(n.TEXTURE_2D,0,P,$.width,$.height,0,b,E,$.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){lt&&ht&&e.texStorage3D(n.TEXTURE_2D_ARRAY,rt,P,H[0].width,H[0].height,$.depth);for(let ot=0,Y=H.length;ot<Y;ot++)if(z=H[ot],R.format!==Tn)if(b!==null)if(lt){if(G)if(R.layerUpdates.size>0){let dt=zu(z.width,z.height,R.format,R.type);for(let yt of R.layerUpdates){let Dt=z.data.subarray(yt*dt/z.data.BYTES_PER_ELEMENT,(yt+1)*dt/z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,yt,z.width,z.height,1,b,Dt)}R.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,0,z.width,z.height,$.depth,b,z.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ot,P,z.width,z.height,$.depth,0,z.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?G&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,0,z.width,z.height,$.depth,b,E,z.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ot,P,z.width,z.height,$.depth,0,b,E,z.data)}else{lt&&ht&&e.texStorage2D(n.TEXTURE_2D,rt,P,H[0].width,H[0].height);for(let ot=0,Y=H.length;ot<Y;ot++)z=H[ot],R.format!==Tn?b!==null?lt?G&&e.compressedTexSubImage2D(n.TEXTURE_2D,ot,0,0,z.width,z.height,b,z.data):e.compressedTexImage2D(n.TEXTURE_2D,ot,P,z.width,z.height,0,z.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?G&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,z.width,z.height,b,E,z.data):e.texImage2D(n.TEXTURE_2D,ot,P,z.width,z.height,0,b,E,z.data)}else if(R.isDataArrayTexture)if(lt){if(ht&&e.texStorage3D(n.TEXTURE_2D_ARRAY,rt,P,$.width,$.height,$.depth),G)if(R.layerUpdates.size>0){let ot=zu($.width,$.height,R.format,R.type);for(let Y of R.layerUpdates){let dt=$.data.subarray(Y*ot/$.data.BYTES_PER_ELEMENT,(Y+1)*ot/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Y,$.width,$.height,1,b,E,dt)}R.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,b,E,$.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,P,$.width,$.height,$.depth,0,b,E,$.data);else if(R.isData3DTexture)lt?(ht&&e.texStorage3D(n.TEXTURE_3D,rt,P,$.width,$.height,$.depth),G&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,b,E,$.data)):e.texImage3D(n.TEXTURE_3D,0,P,$.width,$.height,$.depth,0,b,E,$.data);else if(R.isFramebufferTexture){if(ht)if(lt)e.texStorage2D(n.TEXTURE_2D,rt,P,$.width,$.height);else{let ot=$.width,Y=$.height;for(let dt=0;dt<rt;dt++)e.texImage2D(n.TEXTURE_2D,dt,P,ot,Y,0,b,E,null),ot>>=1,Y>>=1}}else if(H.length>0){if(lt&&ht){let ot=Ct(H[0]);e.texStorage2D(n.TEXTURE_2D,rt,P,ot.width,ot.height)}for(let ot=0,Y=H.length;ot<Y;ot++)z=H[ot],lt?G&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,b,E,z):e.texImage2D(n.TEXTURE_2D,ot,P,b,E,z);R.generateMipmaps=!1}else if(lt){if(ht){let ot=Ct($);e.texStorage2D(n.TEXTURE_2D,rt,P,ot.width,ot.height)}G&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,b,E,$)}else e.texImage2D(n.TEXTURE_2D,0,P,b,E,$);g(R)&&m(_t),Ot.__version=At.version,R.onUpdate&&R.onUpdate(R)}B.__version=R.version}function J(B,R,ct){if(R.image.length!==6)return;let _t=vt(B,R),St=R.source;e.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+ct);let At=i.get(St);if(St.version!==At.__version||_t===!0){e.activeTexture(n.TEXTURE0+ct);let Ot=se.getPrimaries(se.workingColorSpace),Lt=R.colorSpace===xi?null:se.getPrimaries(R.colorSpace),It=R.colorSpace===xi||Ot===Lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let $t=R.isCompressedTexture||R.image[0].isCompressedTexture,$=R.image[0]&&R.image[0].isDataTexture,b=[];for(let Y=0;Y<6;Y++)!$t&&!$?b[Y]=x(R.image[Y],!0,s.maxCubemapSize):b[Y]=$?R.image[Y].image:R.image[Y],b[Y]=Tt(R,b[Y]);let E=b[0],P=r.convert(R.format,R.colorSpace),z=r.convert(R.type),H=y(R.internalFormat,P,z,R.colorSpace),lt=R.isVideoTexture!==!0,ht=At.__version===void 0||_t===!0,G=St.dataReady,rt=A(R,E);et(n.TEXTURE_CUBE_MAP,R);let ot;if($t){lt&&ht&&e.texStorage2D(n.TEXTURE_CUBE_MAP,rt,H,E.width,E.height);for(let Y=0;Y<6;Y++){ot=b[Y].mipmaps;for(let dt=0;dt<ot.length;dt++){let yt=ot[dt];R.format!==Tn?P!==null?lt?G&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,dt,0,0,yt.width,yt.height,P,yt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,dt,H,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):lt?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,dt,0,0,yt.width,yt.height,P,z,yt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,dt,H,yt.width,yt.height,0,P,z,yt.data)}}}else{if(ot=R.mipmaps,lt&&ht){ot.length>0&&rt++;let Y=Ct(b[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,rt,H,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if($){lt?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,b[Y].width,b[Y].height,P,z,b[Y].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,H,b[Y].width,b[Y].height,0,P,z,b[Y].data);for(let dt=0;dt<ot.length;dt++){let Dt=ot[dt].image[Y].image;lt?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,dt+1,0,0,Dt.width,Dt.height,P,z,Dt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,dt+1,H,Dt.width,Dt.height,0,P,z,Dt.data)}}else{lt?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,P,z,b[Y]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,H,P,z,b[Y]);for(let dt=0;dt<ot.length;dt++){let yt=ot[dt];lt?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,dt+1,0,0,P,z,yt.image[Y]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,dt+1,H,P,z,yt.image[Y])}}}g(R)&&m(n.TEXTURE_CUBE_MAP),At.__version=St.version,R.onUpdate&&R.onUpdate(R)}B.__version=R.version}function it(B,R,ct,_t,St,At){let Ot=r.convert(ct.format,ct.colorSpace),Lt=r.convert(ct.type),It=y(ct.internalFormat,Ot,Lt,ct.colorSpace),$t=i.get(R),$=i.get(ct);if($.__renderTarget=R,!$t.__hasExternalTextures){let b=Math.max(1,R.width>>At),E=Math.max(1,R.height>>At);St===n.TEXTURE_3D||St===n.TEXTURE_2D_ARRAY?e.texImage3D(St,At,It,b,E,R.depth,0,Ot,Lt,null):e.texImage2D(St,At,It,b,E,0,Ot,Lt,null)}e.bindFramebuffer(n.FRAMEBUFFER,B),kt(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_t,St,$.__webglTexture,0,mt(R)):(St===n.TEXTURE_2D||St>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&St<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,_t,St,$.__webglTexture,At),e.bindFramebuffer(n.FRAMEBUFFER,null)}function tt(B,R,ct){if(n.bindRenderbuffer(n.RENDERBUFFER,B),R.depthBuffer){let _t=R.depthTexture,St=_t&&_t.isDepthTexture?_t.type:null,At=v(R.stencilBuffer,St),Ot=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Lt=mt(R);kt(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Lt,At,R.width,R.height):ct?n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt,At,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,At,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ot,n.RENDERBUFFER,B)}else{let _t=R.textures;for(let St=0;St<_t.length;St++){let At=_t[St],Ot=r.convert(At.format,At.colorSpace),Lt=r.convert(At.type),It=y(At.internalFormat,Ot,Lt,At.colorSpace),$t=mt(R);ct&&kt(R)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,$t,It,R.width,R.height):kt(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,$t,It,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,It,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function bt(B,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,B),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let _t=i.get(R.depthTexture);_t.__renderTarget=R,(!_t.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),U(R.depthTexture,0);let St=_t.__webglTexture,At=mt(R);if(R.depthTexture.format===Ss)kt(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,St,0,At):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,St,0);else if(R.depthTexture.format===Ds)kt(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,St,0,At):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,St,0);else throw new Error("Unknown depthTexture format")}function j(B){let R=i.get(B),ct=B.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==B.depthTexture){let _t=B.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),_t){let St=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,_t.removeEventListener("dispose",St)};_t.addEventListener("dispose",St),R.__depthDisposeCallback=St}R.__boundDepthTexture=_t}if(B.depthTexture&&!R.__autoAllocateDepthBuffer){if(ct)throw new Error("target.depthTexture not supported in Cube render targets");bt(R.__webglFramebuffer,B)}else if(ct){R.__webglDepthbuffer=[];for(let _t=0;_t<6;_t++)if(e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[_t]),R.__webglDepthbuffer[_t]===void 0)R.__webglDepthbuffer[_t]=n.createRenderbuffer(),tt(R.__webglDepthbuffer[_t],B,!1);else{let St=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,At=R.__webglDepthbuffer[_t];n.bindRenderbuffer(n.RENDERBUFFER,At),n.framebufferRenderbuffer(n.FRAMEBUFFER,St,n.RENDERBUFFER,At)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),tt(R.__webglDepthbuffer,B,!1);else{let _t=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,St=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,St),n.framebufferRenderbuffer(n.FRAMEBUFFER,_t,n.RENDERBUFFER,St)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Q(B,R,ct){let _t=i.get(B);R!==void 0&&it(_t.__webglFramebuffer,B,B.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ct!==void 0&&j(B)}function at(B){let R=B.texture,ct=i.get(B),_t=i.get(R);B.addEventListener("dispose",C);let St=B.textures,At=B.isWebGLCubeRenderTarget===!0,Ot=St.length>1;if(Ot||(_t.__webglTexture===void 0&&(_t.__webglTexture=n.createTexture()),_t.__version=R.version,o.memory.textures++),At){ct.__webglFramebuffer=[];for(let Lt=0;Lt<6;Lt++)if(R.mipmaps&&R.mipmaps.length>0){ct.__webglFramebuffer[Lt]=[];for(let It=0;It<R.mipmaps.length;It++)ct.__webglFramebuffer[Lt][It]=n.createFramebuffer()}else ct.__webglFramebuffer[Lt]=n.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){ct.__webglFramebuffer=[];for(let Lt=0;Lt<R.mipmaps.length;Lt++)ct.__webglFramebuffer[Lt]=n.createFramebuffer()}else ct.__webglFramebuffer=n.createFramebuffer();if(Ot)for(let Lt=0,It=St.length;Lt<It;Lt++){let $t=i.get(St[Lt]);$t.__webglTexture===void 0&&($t.__webglTexture=n.createTexture(),o.memory.textures++)}if(B.samples>0&&kt(B)===!1){ct.__webglMultisampledFramebuffer=n.createFramebuffer(),ct.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,ct.__webglMultisampledFramebuffer);for(let Lt=0;Lt<St.length;Lt++){let It=St[Lt];ct.__webglColorRenderbuffer[Lt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ct.__webglColorRenderbuffer[Lt]);let $t=r.convert(It.format,It.colorSpace),$=r.convert(It.type),b=y(It.internalFormat,$t,$,It.colorSpace,B.isXRRenderTarget===!0),E=mt(B);n.renderbufferStorageMultisample(n.RENDERBUFFER,E,b,B.width,B.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.RENDERBUFFER,ct.__webglColorRenderbuffer[Lt])}n.bindRenderbuffer(n.RENDERBUFFER,null),B.depthBuffer&&(ct.__webglDepthRenderbuffer=n.createRenderbuffer(),tt(ct.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(At){e.bindTexture(n.TEXTURE_CUBE_MAP,_t.__webglTexture),et(n.TEXTURE_CUBE_MAP,R);for(let Lt=0;Lt<6;Lt++)if(R.mipmaps&&R.mipmaps.length>0)for(let It=0;It<R.mipmaps.length;It++)it(ct.__webglFramebuffer[Lt][It],B,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,It);else it(ct.__webglFramebuffer[Lt],B,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0);g(R)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ot){for(let Lt=0,It=St.length;Lt<It;Lt++){let $t=St[Lt],$=i.get($t);e.bindTexture(n.TEXTURE_2D,$.__webglTexture),et(n.TEXTURE_2D,$t),it(ct.__webglFramebuffer,B,$t,n.COLOR_ATTACHMENT0+Lt,n.TEXTURE_2D,0),g($t)&&m(n.TEXTURE_2D)}e.unbindTexture()}else{let Lt=n.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(Lt=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Lt,_t.__webglTexture),et(Lt,R),R.mipmaps&&R.mipmaps.length>0)for(let It=0;It<R.mipmaps.length;It++)it(ct.__webglFramebuffer[It],B,R,n.COLOR_ATTACHMENT0,Lt,It);else it(ct.__webglFramebuffer,B,R,n.COLOR_ATTACHMENT0,Lt,0);g(R)&&m(Lt),e.unbindTexture()}B.depthBuffer&&j(B)}function W(B){let R=B.textures;for(let ct=0,_t=R.length;ct<_t;ct++){let St=R[ct];if(g(St)){let At=_(B),Ot=i.get(St).__webglTexture;e.bindTexture(At,Ot),m(At),e.unbindTexture()}}}let q=[],N=[];function xt(B){if(B.samples>0){if(kt(B)===!1){let R=B.textures,ct=B.width,_t=B.height,St=n.COLOR_BUFFER_BIT,At=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ot=i.get(B),Lt=R.length>1;if(Lt)for(let It=0;It<R.length;It++)e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let It=0;It<R.length;It++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(St|=n.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(St|=n.STENCIL_BUFFER_BIT)),Lt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ot.__webglColorRenderbuffer[It]);let $t=i.get(R[It]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,$t,0)}n.blitFramebuffer(0,0,ct,_t,0,0,ct,_t,St,n.NEAREST),l===!0&&(q.length=0,N.length=0,q.push(n.COLOR_ATTACHMENT0+It),B.depthBuffer&&B.resolveDepthBuffer===!1&&(q.push(At),N.push(At),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,N)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,q))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Lt)for(let It=0;It<R.length;It++){e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.RENDERBUFFER,Ot.__webglColorRenderbuffer[It]);let $t=i.get(R[It]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.TEXTURE_2D,$t,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&l){let R=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function mt(B){return Math.min(s.maxSamples,B.samples)}function kt(B){let R=i.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function wt(B){let R=o.render.frame;h.get(B)!==R&&(h.set(B,R),B.update())}function Tt(B,R){let ct=B.colorSpace,_t=B.format,St=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||ct!==Vs&&ct!==xi&&(se.getTransfer(ct)===pe?(_t!==Tn||St!==qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ct)),R}function Ct(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(u.width=B.naturalWidth||B.width,u.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(u.width=B.displayWidth,u.height=B.displayHeight):(u.width=B.width,u.height=B.height),u}this.allocateTextureUnit=L,this.resetTextureUnits=I,this.setTexture2D=U,this.setTexture2DArray=T,this.setTexture3D=V,this.setTextureCube=X,this.rebindTextures=Q,this.setupRenderTarget=at,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=j,this.setupFrameBufferTexture=it,this.useMultisampledRTT=kt}function Yx(n,t){function e(i,s=xi){let r,o=se.getTransfer(s);if(i===qn)return n.UNSIGNED_BYTE;if(i===Ic)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Dc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ju)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ku)return n.BYTE;if(i===qu)return n.SHORT;if(i===cr)return n.UNSIGNED_SHORT;if(i===Pc)return n.INT;if(i===Bi)return n.UNSIGNED_INT;if(i===Yn)return n.FLOAT;if(i===vr)return n.HALF_FLOAT;if(i===Qu)return n.ALPHA;if(i===td)return n.RGB;if(i===Tn)return n.RGBA;if(i===ed)return n.LUMINANCE;if(i===nd)return n.LUMINANCE_ALPHA;if(i===Ss)return n.DEPTH_COMPONENT;if(i===Ds)return n.DEPTH_STENCIL;if(i===id)return n.RED;if(i===zc)return n.RED_INTEGER;if(i===sd)return n.RG;if(i===Lc)return n.RG_INTEGER;if(i===Nc)return n.RGBA_INTEGER;if(i===mo||i===go||i===xo||i===yo)if(o===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===mo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===mo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===go)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===xo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===yo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===vl||i===_l||i===bl||i===Ml)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===vl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===_l)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===bl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ml)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===El||i===Sl||i===wl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===El||i===Sl)return o===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===wl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Tl||i===Al||i===kl||i===Rl||i===Cl||i===Pl||i===Il||i===Dl||i===zl||i===Ll||i===Nl||i===Ol||i===Ul||i===Fl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Tl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Al)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===kl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Rl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Cl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Pl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Il)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Dl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===zl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ll)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Nl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ol)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ul)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Fl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===vo||i===Bl||i===Hl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===vo)return o===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Bl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Hl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===rd||i===Vl||i===Gl||i===Wl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===vo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Vl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Gl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Wl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Is?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var rc=class extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},cn=class extends Je{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zx={type:"move"},or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new nt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new nt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new nt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new nt),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),m=this._getHandJoint(u,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=u.joints["index-finger-tip"],f=u.joints["thumb-tip"],c=h.position.distanceTo(f.position),d=.02,p=.005;u.inputState.pinching&&c>d+p?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&c<=d-p&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Zx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new cn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Kx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qx=`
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

}`,oc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new un,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Un({vertexShader:Kx,fragmentShader:qx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new me(new Ro(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ac=class extends Jn{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,u=null,h=null,f=null,c=null,d=null,p=null,x=new oc,g=e.getContextAttributes(),m=null,_=null,y=[],v=[],A=new Pt,k=null,C=new We;C.viewport=new Ae;let D=new We;D.viewport=new Ae;let w=[C,D],M=new rc,S=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let J=y[F];return J===void 0&&(J=new or,y[F]=J),J.getTargetRaySpace()},this.getControllerGrip=function(F){let J=y[F];return J===void 0&&(J=new or,y[F]=J),J.getGripSpace()},this.getHand=function(F){let J=y[F];return J===void 0&&(J=new or,y[F]=J),J.getHandSpace()};function L(F){let J=v.indexOf(F.inputSource);if(J===-1)return;let it=y[J];it!==void 0&&(it.update(F.inputSource,F.frame,u||o),it.dispatchEvent({type:F.type,data:F.inputSource}))}function Z(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",U);for(let F=0;F<y.length;F++){let J=v[F];J!==null&&(v[F]=null,y[F].disconnect(J))}S=null,I=null,x.reset(),t.setRenderTarget(m),d=null,c=null,f=null,s=null,_=null,vt.stop(),i.isPresenting=!1,t.setPixelRatio(k),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){r=F,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){a=F,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(F){u=F},this.getBaseLayer=function(){return c!==null?c:d},this.getBinding=function(){return f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(F){if(s=F,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",U),g.xrCompatible!==!0&&await e.makeXRCompatible(),k=t.getPixelRatio(),t.getSize(A),s.renderState.layers===void 0){let J={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,J),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Qn(d.framebufferWidth,d.framebufferHeight,{format:Tn,type:qn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let J=null,it=null,tt=null;g.depth&&(tt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=g.stencil?Ds:Ss,it=g.stencil?Is:Bi);let bt={colorFormat:e.RGBA8,depthFormat:tt,scaleFactor:r};f=new XRWebGLBinding(s,e),c=f.createProjectionLayer(bt),s.updateRenderState({layers:[c]}),t.setPixelRatio(1),t.setSize(c.textureWidth,c.textureHeight,!1),_=new Qn(c.textureWidth,c.textureHeight,{format:Tn,type:qn,depthTexture:new Io(c.textureWidth,c.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await s.requestReferenceSpace(a),vt.setContext(s),vt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function U(F){for(let J=0;J<F.removed.length;J++){let it=F.removed[J],tt=v.indexOf(it);tt>=0&&(v[tt]=null,y[tt].disconnect(it))}for(let J=0;J<F.added.length;J++){let it=F.added[J],tt=v.indexOf(it);if(tt===-1){for(let j=0;j<y.length;j++)if(j>=v.length){v.push(it),tt=j;break}else if(v[j]===null){v[j]=it,tt=j;break}if(tt===-1)break}let bt=y[tt];bt&&bt.connect(it)}}let T=new nt,V=new nt;function X(F,J,it){T.setFromMatrixPosition(J.matrixWorld),V.setFromMatrixPosition(it.matrixWorld);let tt=T.distanceTo(V),bt=J.projectionMatrix.elements,j=it.projectionMatrix.elements,Q=bt[14]/(bt[10]-1),at=bt[14]/(bt[10]+1),W=(bt[9]+1)/bt[5],q=(bt[9]-1)/bt[5],N=(bt[8]-1)/bt[0],xt=(j[8]+1)/j[0],mt=Q*N,kt=Q*xt,wt=tt/(-N+xt),Tt=wt*-N;if(J.matrixWorld.decompose(F.position,F.quaternion,F.scale),F.translateX(Tt),F.translateZ(wt),F.matrixWorld.compose(F.position,F.quaternion,F.scale),F.matrixWorldInverse.copy(F.matrixWorld).invert(),bt[10]===-1)F.projectionMatrix.copy(J.projectionMatrix),F.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let Ct=Q+wt,B=at+wt,R=mt-Tt,ct=kt+(tt-Tt),_t=W*at/B*Ct,St=q*at/B*Ct;F.projectionMatrix.makePerspective(R,ct,_t,St,Ct,B),F.projectionMatrixInverse.copy(F.projectionMatrix).invert()}}function K(F,J){J===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(J.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(s===null)return;let J=F.near,it=F.far;x.texture!==null&&(x.depthNear>0&&(J=x.depthNear),x.depthFar>0&&(it=x.depthFar)),M.near=D.near=C.near=J,M.far=D.far=C.far=it,(S!==M.near||I!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),S=M.near,I=M.far),C.layers.mask=F.layers.mask|2,D.layers.mask=F.layers.mask|4,M.layers.mask=C.layers.mask|D.layers.mask;let tt=F.parent,bt=M.cameras;K(M,tt);for(let j=0;j<bt.length;j++)K(bt[j],tt);bt.length===2?X(M,C,D):M.projectionMatrix.copy(C.projectionMatrix),ut(F,M,tt)};function ut(F,J,it){it===null?F.matrix.copy(J.matrixWorld):(F.matrix.copy(it.matrixWorld),F.matrix.invert(),F.matrix.multiply(J.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(J.projectionMatrix),F.projectionMatrixInverse.copy(J.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=hr*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(c===null&&d===null))return l},this.setFoveation=function(F){l=F,c!==null&&(c.fixedFoveation=F),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=F)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let st=null;function et(F,J){if(h=J.getViewerPose(u||o),p=J,h!==null){let it=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let tt=!1;it.length!==M.cameras.length&&(M.cameras.length=0,tt=!0);for(let j=0;j<it.length;j++){let Q=it[j],at=null;if(d!==null)at=d.getViewport(Q);else{let q=f.getViewSubImage(c,Q);at=q.viewport,j===0&&(t.setRenderTargetTextures(_,q.colorTexture,c.ignoreDepthValues?void 0:q.depthStencilTexture),t.setRenderTarget(_))}let W=w[j];W===void 0&&(W=new We,W.layers.enable(j),W.viewport=new Ae,w[j]=W),W.matrix.fromArray(Q.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.projectionMatrix.fromArray(Q.projectionMatrix),W.projectionMatrixInverse.copy(W.projectionMatrix).invert(),W.viewport.set(at.x,at.y,at.width,at.height),j===0&&(M.matrix.copy(W.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),tt===!0&&M.cameras.push(W)}let bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")){let j=f.getDepthInformation(it[0]);j&&j.isValid&&j.texture&&x.init(t,j,s.renderState)}}for(let it=0;it<y.length;it++){let tt=v[it],bt=y[it];tt!==null&&bt!==void 0&&bt.update(tt,J,u||o)}st&&st(F,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),p=null}let vt=new dd;vt.setAnimationLoop(et),this.setAnimationLoop=function(F){st=F},this.dispose=function(){}}},zi=new On,Jx=new re;function Qx(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,ud(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,_,y,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),c(g,m),m.isMeshPhysicalMaterial&&d(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,_,y):m.isSpriteMaterial?u(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===hn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===hn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=t.get(m),y=_.envMap,v=_.envMapRotation;y&&(g.envMap.value=y,zi.copy(v),zi.x*=-1,zi.y*=-1,zi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(zi.y*=-1,zi.z*=-1),g.envMapRotation.value.setFromMatrix4(Jx.makeRotationFromEuler(zi)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=y*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function c(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,_){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===hn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let _=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ty(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,y){let v=y.program;i.uniformBlockBinding(_,v)}function u(_,y){let v=s[_.id];v===void 0&&(p(_),v=h(_),s[_.id]=v,_.addEventListener("dispose",g));let A=y.program;i.updateUBOMapping(_,A);let k=t.render.frame;r[_.id]!==k&&(c(_),r[_.id]=k)}function h(_){let y=f();_.__bindingPointIndex=y;let v=n.createBuffer(),A=_.__size,k=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,A,k),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,v),v}function f(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function c(_){let y=s[_.id],v=_.uniforms,A=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let k=0,C=v.length;k<C;k++){let D=Array.isArray(v[k])?v[k]:[v[k]];for(let w=0,M=D.length;w<M;w++){let S=D[w];if(d(S,k,w,A)===!0){let I=S.__offset,L=Array.isArray(S.value)?S.value:[S.value],Z=0;for(let U=0;U<L.length;U++){let T=L[U],V=x(T);typeof T=="number"||typeof T=="boolean"?(S.__data[0]=T,n.bufferSubData(n.UNIFORM_BUFFER,I+Z,S.__data)):T.isMatrix3?(S.__data[0]=T.elements[0],S.__data[1]=T.elements[1],S.__data[2]=T.elements[2],S.__data[3]=0,S.__data[4]=T.elements[3],S.__data[5]=T.elements[4],S.__data[6]=T.elements[5],S.__data[7]=0,S.__data[8]=T.elements[6],S.__data[9]=T.elements[7],S.__data[10]=T.elements[8],S.__data[11]=0):(T.toArray(S.__data,Z),Z+=V.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,I,S.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,y,v,A){let k=_.value,C=y+"_"+v;if(A[C]===void 0)return typeof k=="number"||typeof k=="boolean"?A[C]=k:A[C]=k.clone(),!0;{let D=A[C];if(typeof k=="number"||typeof k=="boolean"){if(D!==k)return A[C]=k,!0}else if(D.equals(k)===!1)return D.copy(k),!0}return!1}function p(_){let y=_.uniforms,v=0,A=16;for(let C=0,D=y.length;C<D;C++){let w=Array.isArray(y[C])?y[C]:[y[C]];for(let M=0,S=w.length;M<S;M++){let I=w[M],L=Array.isArray(I.value)?I.value:[I.value];for(let Z=0,U=L.length;Z<U;Z++){let T=L[Z],V=x(T),X=v%A,K=X%V.boundary,ut=X+K;v+=K,ut!==0&&A-ut<V.storage&&(v+=A-ut),I.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=v,v+=V.storage}}}let k=v%A;return k>0&&(v+=A-k),_.__size=v,_.__cache={},this}function x(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function g(_){let y=_.target;y.removeEventListener("dispose",g);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:u,dispose:m}}var Ns=class{constructor(t={}){let{canvas:e=sm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:c=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,_=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=nn,this.toneMapping=_i,this.toneMappingExposure=1;let v=this,A=!1,k=0,C=0,D=null,w=-1,M=null,S=new Ae,I=new Ae,L=null,Z=new te(0),U=0,T=e.width,V=e.height,X=1,K=null,ut=null,st=new Ae(0,0,T,V),et=new Ae(0,0,T,V),vt=!1,F=new dr,J=!1,it=!1,tt=new re,bt=new re,j=new nt,Q=new Ae,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},W=!1;function q(){return D===null?X:1}let N=i;function xt(O,ft){return e.getContext(O,ft)}try{let O={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",Y,!1),e.addEventListener("webglcontextrestored",dt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),N===null){let ft="webgl2";if(N=xt(ft,O),N===null)throw xt(ft)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(O){throw console.error("THREE.WebGLRenderer: "+O.message),O}let mt,kt,wt,Tt,Ct,B,R,ct,_t,St,At,Ot,Lt,It,$t,$,b,E,P,z,H,lt,ht,G;function rt(){mt=new g1(N),mt.init(),lt=new Yx(N,mt),kt=new h1(N,mt,t,lt),wt=new $x(N,mt),kt.reverseDepthBuffer&&c&&wt.buffers.depth.setReversed(!0),Tt=new v1(N),Ct=new Ix,B=new jx(N,mt,wt,Ct,kt,lt,Tt),R=new d1(v),ct=new m1(v),_t=new Tm(N),ht=new l1(N,_t),St=new x1(N,_t,Tt,ht),At=new b1(N,St,_t,Tt),P=new _1(N,kt,B),$=new u1(Ct),Ot=new Px(v,R,ct,mt,kt,ht,$),Lt=new Qx(v,Ct),It=new zx,$t=new Bx(mt),E=new a1(v,R,ct,wt,At,d,l),b=new Gx(v,At,kt),G=new ty(N,Tt,kt,wt),z=new c1(N,mt,Tt),H=new y1(N,mt,Tt),Tt.programs=Ot.programs,v.capabilities=kt,v.extensions=mt,v.properties=Ct,v.renderLists=It,v.shadowMap=b,v.state=wt,v.info=Tt}rt();let ot=new ac(v,N);this.xr=ot,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let O=mt.get("WEBGL_lose_context");O&&O.loseContext()},this.forceContextRestore=function(){let O=mt.get("WEBGL_lose_context");O&&O.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(O){O!==void 0&&(X=O,this.setSize(T,V,!1))},this.getSize=function(O){return O.set(T,V)},this.setSize=function(O,ft,Mt=!0){if(ot.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}T=O,V=ft,e.width=Math.floor(O*X),e.height=Math.floor(ft*X),Mt===!0&&(e.style.width=O+"px",e.style.height=ft+"px"),this.setViewport(0,0,O,ft)},this.getDrawingBufferSize=function(O){return O.set(T*X,V*X).floor()},this.setDrawingBufferSize=function(O,ft,Mt){T=O,V=ft,X=Mt,e.width=Math.floor(O*Mt),e.height=Math.floor(ft*Mt),this.setViewport(0,0,O,ft)},this.getCurrentViewport=function(O){return O.copy(S)},this.getViewport=function(O){return O.copy(st)},this.setViewport=function(O,ft,Mt,Et){O.isVector4?st.set(O.x,O.y,O.z,O.w):st.set(O,ft,Mt,Et),wt.viewport(S.copy(st).multiplyScalar(X).round())},this.getScissor=function(O){return O.copy(et)},this.setScissor=function(O,ft,Mt,Et){O.isVector4?et.set(O.x,O.y,O.z,O.w):et.set(O,ft,Mt,Et),wt.scissor(I.copy(et).multiplyScalar(X).round())},this.getScissorTest=function(){return vt},this.setScissorTest=function(O){wt.setScissorTest(vt=O)},this.setOpaqueSort=function(O){K=O},this.setTransparentSort=function(O){ut=O},this.getClearColor=function(O){return O.copy(E.getClearColor())},this.setClearColor=function(){E.setClearColor.apply(E,arguments)},this.getClearAlpha=function(){return E.getClearAlpha()},this.setClearAlpha=function(){E.setClearAlpha.apply(E,arguments)},this.clear=function(O=!0,ft=!0,Mt=!0){let Et=0;if(O){let pt=!1;if(D!==null){let zt=D.texture.format;pt=zt===Nc||zt===Lc||zt===zc}if(pt){let zt=D.texture.type,Bt=zt===qn||zt===Bi||zt===cr||zt===Is||zt===Ic||zt===Dc,Vt=E.getClearColor(),Gt=E.getClearAlpha(),Zt=Vt.r,Kt=Vt.g,Wt=Vt.b;Bt?(p[0]=Zt,p[1]=Kt,p[2]=Wt,p[3]=Gt,N.clearBufferuiv(N.COLOR,0,p)):(x[0]=Zt,x[1]=Kt,x[2]=Wt,x[3]=Gt,N.clearBufferiv(N.COLOR,0,x))}else Et|=N.COLOR_BUFFER_BIT}ft&&(Et|=N.DEPTH_BUFFER_BIT),Mt&&(Et|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(Et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Y,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),It.dispose(),$t.dispose(),Ct.dispose(),R.dispose(),ct.dispose(),At.dispose(),ht.dispose(),G.dispose(),Ot.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",we),ot.removeEventListener("sessionend",De),Me.stop()};function Y(O){O.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function dt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let O=Tt.autoReset,ft=b.enabled,Mt=b.autoUpdate,Et=b.needsUpdate,pt=b.type;rt(),Tt.autoReset=O,b.enabled=ft,b.autoUpdate=Mt,b.needsUpdate=Et,b.type=pt}function yt(O){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function Dt(O){let ft=O.target;ft.removeEventListener("dispose",Dt),Ut(ft)}function Ut(O){jt(O),Ct.remove(O)}function jt(O){let ft=Ct.get(O).programs;ft!==void 0&&(ft.forEach(function(Mt){Ot.releaseProgram(Mt)}),O.isShaderMaterial&&Ot.releaseShaderCache(O))}this.renderBufferDirect=function(O,ft,Mt,Et,pt,zt){ft===null&&(ft=at);let Bt=pt.isMesh&&pt.matrixWorld.determinant()<0,Vt=Ma(O,ft,Mt,Et,pt);wt.setMaterial(Et,Bt);let Gt=Mt.index,Zt=1;if(Et.wireframe===!0){if(Gt=St.getWireframeAttribute(Mt),Gt===void 0)return;Zt=2}let Kt=Mt.drawRange,Wt=Mt.attributes.position,ae=Kt.start*Zt,ve=(Kt.start+Kt.count)*Zt;zt!==null&&(ae=Math.max(ae,zt.start*Zt),ve=Math.min(ve,(zt.start+zt.count)*Zt)),Gt!==null?(ae=Math.max(ae,0),ve=Math.min(ve,Gt.count)):Wt!=null&&(ae=Math.max(ae,0),ve=Math.min(ve,Wt.count));let _e=ve-ae;if(_e<0||_e===1/0)return;ht.setup(pt,Et,Vt,Mt,Gt);let ln,he=z;if(Gt!==null&&(ln=_t.get(Gt),he=H,he.setIndex(ln)),pt.isMesh)Et.wireframe===!0?(wt.setLineWidth(Et.wireframeLinewidth*q()),he.setMode(N.LINES)):he.setMode(N.TRIANGLES);else if(pt.isLine){let Xt=Et.linewidth;Xt===void 0&&(Xt=1),wt.setLineWidth(Xt*q()),pt.isLineSegments?he.setMode(N.LINES):pt.isLineLoop?he.setMode(N.LINE_LOOP):he.setMode(N.LINE_STRIP)}else pt.isPoints?he.setMode(N.POINTS):pt.isSprite&&he.setMode(N.TRIANGLES);if(pt.isBatchedMesh)if(pt._multiDrawInstances!==null)he.renderMultiDrawInstances(pt._multiDrawStarts,pt._multiDrawCounts,pt._multiDrawCount,pt._multiDrawInstances);else if(mt.get("WEBGL_multi_draw"))he.renderMultiDraw(pt._multiDrawStarts,pt._multiDrawCounts,pt._multiDrawCount);else{let Xt=pt._multiDrawStarts,Hn=pt._multiDrawCounts,ue=pt._multiDrawCount,bn=Gt?_t.get(Gt).bytesPerElement:1,ss=Ct.get(Et).currentProgram.getUniforms();for(let fn=0;fn<ue;fn++)ss.setValue(N,"_gl_DrawID",fn),he.render(Xt[fn]/bn,Hn[fn])}else if(pt.isInstancedMesh)he.renderInstances(ae,_e,pt.count);else if(Mt.isInstancedBufferGeometry){let Xt=Mt._maxInstanceCount!==void 0?Mt._maxInstanceCount:1/0,Hn=Math.min(Mt.instanceCount,Xt);he.renderInstances(ae,_e,Hn)}else he.render(ae,_e)};function Ft(O,ft,Mt){O.transparent===!0&&O.side===Ln&&O.forceSinglePass===!1?(O.side=hn,O.needsUpdate=!0,Ye(O,ft,Mt),O.side=Mi,O.needsUpdate=!0,Ye(O,ft,Mt),O.side=Ln):Ye(O,ft,Mt)}this.compile=function(O,ft,Mt=null){Mt===null&&(Mt=O),m=$t.get(Mt),m.init(ft),y.push(m),Mt.traverseVisible(function(pt){pt.isLight&&pt.layers.test(ft.layers)&&(m.pushLight(pt),pt.castShadow&&m.pushShadow(pt))}),O!==Mt&&O.traverseVisible(function(pt){pt.isLight&&pt.layers.test(ft.layers)&&(m.pushLight(pt),pt.castShadow&&m.pushShadow(pt))}),m.setupLights();let Et=new Set;return O.traverse(function(pt){if(!(pt.isMesh||pt.isPoints||pt.isLine||pt.isSprite))return;let zt=pt.material;if(zt)if(Array.isArray(zt))for(let Bt=0;Bt<zt.length;Bt++){let Vt=zt[Bt];Ft(Vt,Mt,pt),Et.add(Vt)}else Ft(zt,Mt,pt),Et.add(zt)}),y.pop(),m=null,Et},this.compileAsync=function(O,ft,Mt=null){let Et=this.compile(O,ft,Mt);return new Promise(pt=>{function zt(){if(Et.forEach(function(Bt){Ct.get(Bt).currentProgram.isReady()&&Et.delete(Bt)}),Et.size===0){pt(O);return}setTimeout(zt,10)}mt.get("KHR_parallel_shader_compile")!==null?zt():setTimeout(zt,10)})};let ee=null;function ye(O){ee&&ee(O)}function we(){Me.stop()}function De(){Me.start()}let Me=new dd;Me.setAnimationLoop(ye),typeof self<"u"&&Me.setContext(self),this.setAnimationLoop=function(O){ee=O,ot.setAnimationLoop(O),O===null?Me.stop():Me.start()},ot.addEventListener("sessionstart",we),ot.addEventListener("sessionend",De),this.render=function(O,ft){if(ft!==void 0&&ft.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ft.parent===null&&ft.matrixWorldAutoUpdate===!0&&ft.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(ft),ft=ot.getCamera()),O.isScene===!0&&O.onBeforeRender(v,O,ft,D),m=$t.get(O,y.length),m.init(ft),y.push(m),bt.multiplyMatrices(ft.projectionMatrix,ft.matrixWorldInverse),F.setFromProjectionMatrix(bt),it=this.localClippingEnabled,J=$.init(this.clippingPlanes,it),g=It.get(O,_.length),g.init(),_.push(g),ot.enabled===!0&&ot.isPresenting===!0){let zt=v.xr.getDepthSensingMesh();zt!==null&&Xe(zt,ft,-1/0,v.sortObjects)}Xe(O,ft,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(K,ut),W=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,W&&E.addToRenderList(g,O),this.info.render.frame++,J===!0&&$.beginShadows();let Mt=m.state.shadowsArray;b.render(Mt,O,ft),J===!0&&$.endShadows(),this.info.autoReset===!0&&this.info.reset();let Et=g.opaque,pt=g.transmissive;if(m.setupLights(),ft.isArrayCamera){let zt=ft.cameras;if(pt.length>0)for(let Bt=0,Vt=zt.length;Bt<Vt;Bt++){let Gt=zt[Bt];on(Et,pt,O,Gt)}W&&E.render(O);for(let Bt=0,Vt=zt.length;Bt<Vt;Bt++){let Gt=zt[Bt];ze(g,O,Gt,Gt.viewport)}}else pt.length>0&&on(Et,pt,O,ft),W&&E.render(O),ze(g,O,ft);D!==null&&(B.updateMultisampleRenderTarget(D),B.updateRenderTargetMipmap(D)),O.isScene===!0&&O.onAfterRender(v,O,ft),ht.resetDefaultState(),w=-1,M=null,y.pop(),y.length>0?(m=y[y.length-1],J===!0&&$.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function Xe(O,ft,Mt,Et){if(O.visible===!1)return;if(O.layers.test(ft.layers)){if(O.isGroup)Mt=O.renderOrder;else if(O.isLOD)O.autoUpdate===!0&&O.update(ft);else if(O.isLight)m.pushLight(O),O.castShadow&&m.pushShadow(O);else if(O.isSprite){if(!O.frustumCulled||F.intersectsSprite(O)){Et&&Q.setFromMatrixPosition(O.matrixWorld).applyMatrix4(bt);let Bt=At.update(O),Vt=O.material;Vt.visible&&g.push(O,Bt,Vt,Mt,Q.z,null)}}else if((O.isMesh||O.isLine||O.isPoints)&&(!O.frustumCulled||F.intersectsObject(O))){let Bt=At.update(O),Vt=O.material;if(Et&&(O.boundingSphere!==void 0?(O.boundingSphere===null&&O.computeBoundingSphere(),Q.copy(O.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),Q.copy(Bt.boundingSphere.center)),Q.applyMatrix4(O.matrixWorld).applyMatrix4(bt)),Array.isArray(Vt)){let Gt=Bt.groups;for(let Zt=0,Kt=Gt.length;Zt<Kt;Zt++){let Wt=Gt[Zt],ae=Vt[Wt.materialIndex];ae&&ae.visible&&g.push(O,Bt,ae,Mt,Q.z,Wt)}}else Vt.visible&&g.push(O,Bt,Vt,Mt,Q.z,null)}}let zt=O.children;for(let Bt=0,Vt=zt.length;Bt<Vt;Bt++)Xe(zt[Bt],ft,Mt,Et)}function ze(O,ft,Mt,Et){let pt=O.opaque,zt=O.transmissive,Bt=O.transparent;m.setupLightsView(Mt),J===!0&&$.setGlobalState(v.clippingPlanes,Mt),Et&&wt.viewport(S.copy(Et)),pt.length>0&&je(pt,ft,Mt),zt.length>0&&je(zt,ft,Mt),Bt.length>0&&je(Bt,ft,Mt),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function on(O,ft,Mt,Et){if((Mt.isScene===!0?Mt.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Et.id]===void 0&&(m.state.transmissionRenderTarget[Et.id]=new Qn(1,1,{generateMipmaps:!0,type:mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float")?vr:qn,minFilter:Fi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));let zt=m.state.transmissionRenderTarget[Et.id],Bt=Et.viewport||S;zt.setSize(Bt.z,Bt.w);let Vt=v.getRenderTarget();v.setRenderTarget(zt),v.getClearColor(Z),U=v.getClearAlpha(),U<1&&v.setClearColor(16777215,.5),v.clear(),W&&E.render(Mt);let Gt=v.toneMapping;v.toneMapping=_i;let Zt=Et.viewport;if(Et.viewport!==void 0&&(Et.viewport=void 0),m.setupLightsView(Et),J===!0&&$.setGlobalState(v.clippingPlanes,Et),je(O,Mt,Et),B.updateMultisampleRenderTarget(zt),B.updateRenderTargetMipmap(zt),mt.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let Wt=0,ae=ft.length;Wt<ae;Wt++){let ve=ft[Wt],_e=ve.object,ln=ve.geometry,he=ve.material,Xt=ve.group;if(he.side===Ln&&_e.layers.test(Et.layers)){let Hn=he.side;he.side=hn,he.needsUpdate=!0,an(_e,Mt,Et,ln,he,Xt),he.side=Hn,he.needsUpdate=!0,Kt=!0}}Kt===!0&&(B.updateMultisampleRenderTarget(zt),B.updateRenderTargetMipmap(zt))}v.setRenderTarget(Vt),v.setClearColor(Z,U),Zt!==void 0&&(Et.viewport=Zt),v.toneMapping=Gt}function je(O,ft,Mt){let Et=ft.isScene===!0?ft.overrideMaterial:null;for(let pt=0,zt=O.length;pt<zt;pt++){let Bt=O[pt],Vt=Bt.object,Gt=Bt.geometry,Zt=Et===null?Bt.material:Et,Kt=Bt.group;Vt.layers.test(Mt.layers)&&an(Vt,ft,Mt,Gt,Zt,Kt)}}function an(O,ft,Mt,Et,pt,zt){O.onBeforeRender(v,ft,Mt,Et,pt,zt),O.modelViewMatrix.multiplyMatrices(Mt.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),pt.onBeforeRender(v,ft,Mt,Et,O,zt),pt.transparent===!0&&pt.side===Ln&&pt.forceSinglePass===!1?(pt.side=hn,pt.needsUpdate=!0,v.renderBufferDirect(Mt,ft,Et,pt,O,zt),pt.side=Mi,pt.needsUpdate=!0,v.renderBufferDirect(Mt,ft,Et,pt,O,zt),pt.side=Ln):v.renderBufferDirect(Mt,ft,Et,pt,O,zt),O.onAfterRender(v,ft,Mt,Et,pt,zt)}function Ye(O,ft,Mt){ft.isScene!==!0&&(ft=at);let Et=Ct.get(O),pt=m.state.lights,zt=m.state.shadowsArray,Bt=pt.state.version,Vt=Ot.getParameters(O,pt.state,zt,ft,Mt),Gt=Ot.getProgramCacheKey(Vt),Zt=Et.programs;Et.environment=O.isMeshStandardMaterial?ft.environment:null,Et.fog=ft.fog,Et.envMap=(O.isMeshStandardMaterial?ct:R).get(O.envMap||Et.environment),Et.envMapRotation=Et.environment!==null&&O.envMap===null?ft.environmentRotation:O.envMapRotation,Zt===void 0&&(O.addEventListener("dispose",Dt),Zt=new Map,Et.programs=Zt);let Kt=Zt.get(Gt);if(Kt!==void 0){if(Et.currentProgram===Kt&&Et.lightsStateVersion===Bt)return li(O,Vt),Kt}else Vt.uniforms=Ot.getUniforms(O),O.onBeforeCompile(Vt,v),Kt=Ot.acquireProgram(Vt,Gt),Zt.set(Gt,Kt),Et.uniforms=Vt.uniforms;let Wt=Et.uniforms;return(!O.isShaderMaterial&&!O.isRawShaderMaterial||O.clipping===!0)&&(Wt.clippingPlanes=$.uniform),li(O,Vt),Et.needsLights=Sa(O),Et.lightsStateVersion=Bt,Et.needsLights&&(Wt.ambientLightColor.value=pt.state.ambient,Wt.lightProbe.value=pt.state.probe,Wt.directionalLights.value=pt.state.directional,Wt.directionalLightShadows.value=pt.state.directionalShadow,Wt.spotLights.value=pt.state.spot,Wt.spotLightShadows.value=pt.state.spotShadow,Wt.rectAreaLights.value=pt.state.rectArea,Wt.ltc_1.value=pt.state.rectAreaLTC1,Wt.ltc_2.value=pt.state.rectAreaLTC2,Wt.pointLights.value=pt.state.point,Wt.pointLightShadows.value=pt.state.pointShadow,Wt.hemisphereLights.value=pt.state.hemi,Wt.directionalShadowMap.value=pt.state.directionalShadowMap,Wt.directionalShadowMatrix.value=pt.state.directionalShadowMatrix,Wt.spotShadowMap.value=pt.state.spotShadowMap,Wt.spotLightMatrix.value=pt.state.spotLightMatrix,Wt.spotLightMap.value=pt.state.spotLightMap,Wt.pointShadowMap.value=pt.state.pointShadowMap,Wt.pointShadowMatrix.value=pt.state.pointShadowMatrix),Et.currentProgram=Kt,Et.uniformsList=null,Kt}function gn(O){if(O.uniformsList===null){let ft=O.currentProgram.getUniforms();O.uniformsList=As.seqWithValue(ft.seq,O.uniforms)}return O.uniformsList}function li(O,ft){let Mt=Ct.get(O);Mt.outputColorSpace=ft.outputColorSpace,Mt.batching=ft.batching,Mt.batchingColor=ft.batchingColor,Mt.instancing=ft.instancing,Mt.instancingColor=ft.instancingColor,Mt.instancingMorph=ft.instancingMorph,Mt.skinning=ft.skinning,Mt.morphTargets=ft.morphTargets,Mt.morphNormals=ft.morphNormals,Mt.morphColors=ft.morphColors,Mt.morphTargetsCount=ft.morphTargetsCount,Mt.numClippingPlanes=ft.numClippingPlanes,Mt.numIntersection=ft.numClipIntersection,Mt.vertexAlphas=ft.vertexAlphas,Mt.vertexTangents=ft.vertexTangents,Mt.toneMapping=ft.toneMapping}function Ma(O,ft,Mt,Et,pt){ft.isScene!==!0&&(ft=at),B.resetTextureUnits();let zt=ft.fog,Bt=Et.isMeshStandardMaterial?ft.environment:null,Vt=D===null?v.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Vs,Gt=(Et.isMeshStandardMaterial?ct:R).get(Et.envMap||Bt),Zt=Et.vertexColors===!0&&!!Mt.attributes.color&&Mt.attributes.color.itemSize===4,Kt=!!Mt.attributes.tangent&&(!!Et.normalMap||Et.anisotropy>0),Wt=!!Mt.morphAttributes.position,ae=!!Mt.morphAttributes.normal,ve=!!Mt.morphAttributes.color,_e=_i;Et.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(_e=v.toneMapping);let ln=Mt.morphAttributes.position||Mt.morphAttributes.normal||Mt.morphAttributes.color,he=ln!==void 0?ln.length:0,Xt=Ct.get(Et),Hn=m.state.lights;if(J===!0&&(it===!0||O!==M)){let xn=O===M&&Et.id===w;$.setState(Et,O,xn)}let ue=!1;Et.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==Hn.state.version||Xt.outputColorSpace!==Vt||pt.isBatchedMesh&&Xt.batching===!1||!pt.isBatchedMesh&&Xt.batching===!0||pt.isBatchedMesh&&Xt.batchingColor===!0&&pt.colorTexture===null||pt.isBatchedMesh&&Xt.batchingColor===!1&&pt.colorTexture!==null||pt.isInstancedMesh&&Xt.instancing===!1||!pt.isInstancedMesh&&Xt.instancing===!0||pt.isSkinnedMesh&&Xt.skinning===!1||!pt.isSkinnedMesh&&Xt.skinning===!0||pt.isInstancedMesh&&Xt.instancingColor===!0&&pt.instanceColor===null||pt.isInstancedMesh&&Xt.instancingColor===!1&&pt.instanceColor!==null||pt.isInstancedMesh&&Xt.instancingMorph===!0&&pt.morphTexture===null||pt.isInstancedMesh&&Xt.instancingMorph===!1&&pt.morphTexture!==null||Xt.envMap!==Gt||Et.fog===!0&&Xt.fog!==zt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==$.numPlanes||Xt.numIntersection!==$.numIntersection)||Xt.vertexAlphas!==Zt||Xt.vertexTangents!==Kt||Xt.morphTargets!==Wt||Xt.morphNormals!==ae||Xt.morphColors!==ve||Xt.toneMapping!==_e||Xt.morphTargetsCount!==he)&&(ue=!0):(ue=!0,Xt.__version=Et.version);let bn=Xt.currentProgram;ue===!0&&(bn=Ye(Et,ft,pt));let ss=!1,fn=!1,Zs=!1,be=bn.getUniforms(),Dn=Xt.uniforms;if(wt.useProgram(bn.program)&&(ss=!0,fn=!0,Zs=!0),Et.id!==w&&(w=Et.id,fn=!0),ss||M!==O){wt.buffers.depth.getReversed()?(tt.copy(O.projectionMatrix),om(tt),am(tt),be.setValue(N,"projectionMatrix",tt)):be.setValue(N,"projectionMatrix",O.projectionMatrix),be.setValue(N,"viewMatrix",O.matrixWorldInverse);let ci=be.map.cameraPosition;ci!==void 0&&ci.setValue(N,j.setFromMatrixPosition(O.matrixWorld)),kt.logarithmicDepthBuffer&&be.setValue(N,"logDepthBufFC",2/(Math.log(O.far+1)/Math.LN2)),(Et.isMeshPhongMaterial||Et.isMeshToonMaterial||Et.isMeshLambertMaterial||Et.isMeshBasicMaterial||Et.isMeshStandardMaterial||Et.isShaderMaterial)&&be.setValue(N,"isOrthographic",O.isOrthographicCamera===!0),M!==O&&(M=O,fn=!0,Zs=!0)}if(pt.isSkinnedMesh){be.setOptional(N,pt,"bindMatrix"),be.setOptional(N,pt,"bindMatrixInverse");let xn=pt.skeleton;xn&&(xn.boneTexture===null&&xn.computeBoneTexture(),be.setValue(N,"boneTexture",xn.boneTexture,B))}pt.isBatchedMesh&&(be.setOptional(N,pt,"batchingTexture"),be.setValue(N,"batchingTexture",pt._matricesTexture,B),be.setOptional(N,pt,"batchingIdTexture"),be.setValue(N,"batchingIdTexture",pt._indirectTexture,B),be.setOptional(N,pt,"batchingColorTexture"),pt._colorsTexture!==null&&be.setValue(N,"batchingColorTexture",pt._colorsTexture,B));let Ks=Mt.morphAttributes;if((Ks.position!==void 0||Ks.normal!==void 0||Ks.color!==void 0)&&P.update(pt,Mt,bn),(fn||Xt.receiveShadow!==pt.receiveShadow)&&(Xt.receiveShadow=pt.receiveShadow,be.setValue(N,"receiveShadow",pt.receiveShadow)),Et.isMeshGouraudMaterial&&Et.envMap!==null&&(Dn.envMap.value=Gt,Dn.flipEnvMap.value=Gt.isCubeTexture&&Gt.isRenderTargetTexture===!1?-1:1),Et.isMeshStandardMaterial&&Et.envMap===null&&ft.environment!==null&&(Dn.envMapIntensity.value=ft.environmentIntensity),fn&&(be.setValue(N,"toneMappingExposure",v.toneMappingExposure),Xt.needsLights&&Ea(Dn,Zs),zt&&Et.fog===!0&&Lt.refreshFogUniforms(Dn,zt),Lt.refreshMaterialUniforms(Dn,Et,X,V,m.state.transmissionRenderTarget[O.id]),As.upload(N,gn(Xt),Dn,B)),Et.isShaderMaterial&&Et.uniformsNeedUpdate===!0&&(As.upload(N,gn(Xt),Dn,B),Et.uniformsNeedUpdate=!1),Et.isSpriteMaterial&&be.setValue(N,"center",pt.center),be.setValue(N,"modelViewMatrix",pt.modelViewMatrix),be.setValue(N,"normalMatrix",pt.normalMatrix),be.setValue(N,"modelMatrix",pt.matrixWorld),Et.isShaderMaterial||Et.isRawShaderMaterial){let xn=Et.uniformsGroups;for(let ci=0,hi=xn.length;ci<hi;ci++){let Ph=xn[ci];G.update(Ph,bn),G.bind(Ph,bn)}}return bn}function Ea(O,ft){O.ambientLightColor.needsUpdate=ft,O.lightProbe.needsUpdate=ft,O.directionalLights.needsUpdate=ft,O.directionalLightShadows.needsUpdate=ft,O.pointLights.needsUpdate=ft,O.pointLightShadows.needsUpdate=ft,O.spotLights.needsUpdate=ft,O.spotLightShadows.needsUpdate=ft,O.rectAreaLights.needsUpdate=ft,O.hemisphereLights.needsUpdate=ft}function Sa(O){return O.isMeshLambertMaterial||O.isMeshToonMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isShadowMaterial||O.isShaderMaterial&&O.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(O,ft,Mt){Ct.get(O.texture).__webglTexture=ft,Ct.get(O.depthTexture).__webglTexture=Mt;let Et=Ct.get(O);Et.__hasExternalTextures=!0,Et.__autoAllocateDepthBuffer=Mt===void 0,Et.__autoAllocateDepthBuffer||mt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Et.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(O,ft){let Mt=Ct.get(O);Mt.__webglFramebuffer=ft,Mt.__useDefaultFramebuffer=ft===void 0},this.setRenderTarget=function(O,ft=0,Mt=0){D=O,k=ft,C=Mt;let Et=!0,pt=null,zt=!1,Bt=!1;if(O){let Gt=Ct.get(O);if(Gt.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(N.FRAMEBUFFER,null),Et=!1;else if(Gt.__webglFramebuffer===void 0)B.setupRenderTarget(O);else if(Gt.__hasExternalTextures)B.rebindTextures(O,Ct.get(O.texture).__webglTexture,Ct.get(O.depthTexture).__webglTexture);else if(O.depthBuffer){let Wt=O.depthTexture;if(Gt.__boundDepthTexture!==Wt){if(Wt!==null&&Ct.has(Wt)&&(O.width!==Wt.image.width||O.height!==Wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");B.setupDepthRenderbuffer(O)}}let Zt=O.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(Bt=!0);let Kt=Ct.get(O).__webglFramebuffer;O.isWebGLCubeRenderTarget?(Array.isArray(Kt[ft])?pt=Kt[ft][Mt]:pt=Kt[ft],zt=!0):O.samples>0&&B.useMultisampledRTT(O)===!1?pt=Ct.get(O).__webglMultisampledFramebuffer:Array.isArray(Kt)?pt=Kt[Mt]:pt=Kt,S.copy(O.viewport),I.copy(O.scissor),L=O.scissorTest}else S.copy(st).multiplyScalar(X).floor(),I.copy(et).multiplyScalar(X).floor(),L=vt;if(wt.bindFramebuffer(N.FRAMEBUFFER,pt)&&Et&&wt.drawBuffers(O,pt),wt.viewport(S),wt.scissor(I),wt.setScissorTest(L),zt){let Gt=Ct.get(O.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Gt.__webglTexture,Mt)}else if(Bt){let Gt=Ct.get(O.texture),Zt=ft||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Gt.__webglTexture,Mt||0,Zt)}w=-1},this.readRenderTargetPixels=function(O,ft,Mt,Et,pt,zt,Bt){if(!(O&&O.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Vt=Ct.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Bt!==void 0&&(Vt=Vt[Bt]),Vt){wt.bindFramebuffer(N.FRAMEBUFFER,Vt);try{let Gt=O.texture,Zt=Gt.format,Kt=Gt.type;if(!kt.textureFormatReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!kt.textureTypeReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ft>=0&&ft<=O.width-Et&&Mt>=0&&Mt<=O.height-pt&&N.readPixels(ft,Mt,Et,pt,lt.convert(Zt),lt.convert(Kt),zt)}finally{let Gt=D!==null?Ct.get(D).__webglFramebuffer:null;wt.bindFramebuffer(N.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(O,ft,Mt,Et,pt,zt,Bt){if(!(O&&O.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Vt=Ct.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Bt!==void 0&&(Vt=Vt[Bt]),Vt){let Gt=O.texture,Zt=Gt.format,Kt=Gt.type;if(!kt.textureFormatReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!kt.textureTypeReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(ft>=0&&ft<=O.width-Et&&Mt>=0&&Mt<=O.height-pt){wt.bindFramebuffer(N.FRAMEBUFFER,Vt);let Wt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Wt),N.bufferData(N.PIXEL_PACK_BUFFER,zt.byteLength,N.STREAM_READ),N.readPixels(ft,Mt,Et,pt,lt.convert(Zt),lt.convert(Kt),0);let ae=D!==null?Ct.get(D).__webglFramebuffer:null;wt.bindFramebuffer(N.FRAMEBUFFER,ae);let ve=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await rm(N,ve,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Wt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,zt),N.deleteBuffer(Wt),N.deleteSync(ve),zt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(O,ft=null,Mt=0){O.isTexture!==!0&&(ir("WebGLRenderer: copyFramebufferToTexture function signature has changed."),ft=arguments[0]||null,O=arguments[1]);let Et=Math.pow(2,-Mt),pt=Math.floor(O.image.width*Et),zt=Math.floor(O.image.height*Et),Bt=ft!==null?ft.x:0,Vt=ft!==null?ft.y:0;B.setTexture2D(O,0),N.copyTexSubImage2D(N.TEXTURE_2D,Mt,0,0,Bt,Vt,pt,zt),wt.unbindTexture()},this.copyTextureToTexture=function(O,ft,Mt=null,Et=null,pt=0){O.isTexture!==!0&&(ir("WebGLRenderer: copyTextureToTexture function signature has changed."),Et=arguments[0]||null,O=arguments[1],ft=arguments[2],pt=arguments[3]||0,Mt=null);let zt,Bt,Vt,Gt,Zt,Kt,Wt,ae,ve,_e=O.isCompressedTexture?O.mipmaps[pt]:O.image;Mt!==null?(zt=Mt.max.x-Mt.min.x,Bt=Mt.max.y-Mt.min.y,Vt=Mt.isBox3?Mt.max.z-Mt.min.z:1,Gt=Mt.min.x,Zt=Mt.min.y,Kt=Mt.isBox3?Mt.min.z:0):(zt=_e.width,Bt=_e.height,Vt=_e.depth||1,Gt=0,Zt=0,Kt=0),Et!==null?(Wt=Et.x,ae=Et.y,ve=Et.z):(Wt=0,ae=0,ve=0);let ln=lt.convert(ft.format),he=lt.convert(ft.type),Xt;ft.isData3DTexture?(B.setTexture3D(ft,0),Xt=N.TEXTURE_3D):ft.isDataArrayTexture||ft.isCompressedArrayTexture?(B.setTexture2DArray(ft,0),Xt=N.TEXTURE_2D_ARRAY):(B.setTexture2D(ft,0),Xt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,ft.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ft.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,ft.unpackAlignment);let Hn=N.getParameter(N.UNPACK_ROW_LENGTH),ue=N.getParameter(N.UNPACK_IMAGE_HEIGHT),bn=N.getParameter(N.UNPACK_SKIP_PIXELS),ss=N.getParameter(N.UNPACK_SKIP_ROWS),fn=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,_e.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,_e.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Gt),N.pixelStorei(N.UNPACK_SKIP_ROWS,Zt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Kt);let Zs=O.isDataArrayTexture||O.isData3DTexture,be=ft.isDataArrayTexture||ft.isData3DTexture;if(O.isRenderTargetTexture||O.isDepthTexture){let Dn=Ct.get(O),Ks=Ct.get(ft),xn=Ct.get(Dn.__renderTarget),ci=Ct.get(Ks.__renderTarget);wt.bindFramebuffer(N.READ_FRAMEBUFFER,xn.__webglFramebuffer),wt.bindFramebuffer(N.DRAW_FRAMEBUFFER,ci.__webglFramebuffer);for(let hi=0;hi<Vt;hi++)Zs&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ct.get(O).__webglTexture,pt,Kt+hi),O.isDepthTexture?(be&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ct.get(ft).__webglTexture,pt,ve+hi),N.blitFramebuffer(Gt,Zt,zt,Bt,Wt,ae,zt,Bt,N.DEPTH_BUFFER_BIT,N.NEAREST)):be?N.copyTexSubImage3D(Xt,pt,Wt,ae,ve+hi,Gt,Zt,zt,Bt):N.copyTexSubImage2D(Xt,pt,Wt,ae,ve+hi,Gt,Zt,zt,Bt);wt.bindFramebuffer(N.READ_FRAMEBUFFER,null),wt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else be?O.isDataTexture||O.isData3DTexture?N.texSubImage3D(Xt,pt,Wt,ae,ve,zt,Bt,Vt,ln,he,_e.data):ft.isCompressedArrayTexture?N.compressedTexSubImage3D(Xt,pt,Wt,ae,ve,zt,Bt,Vt,ln,_e.data):N.texSubImage3D(Xt,pt,Wt,ae,ve,zt,Bt,Vt,ln,he,_e):O.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,pt,Wt,ae,zt,Bt,ln,he,_e.data):O.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,pt,Wt,ae,_e.width,_e.height,ln,_e.data):N.texSubImage2D(N.TEXTURE_2D,pt,Wt,ae,zt,Bt,ln,he,_e);N.pixelStorei(N.UNPACK_ROW_LENGTH,Hn),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ue),N.pixelStorei(N.UNPACK_SKIP_PIXELS,bn),N.pixelStorei(N.UNPACK_SKIP_ROWS,ss),N.pixelStorei(N.UNPACK_SKIP_IMAGES,fn),pt===0&&ft.generateMipmaps&&N.generateMipmap(Xt),wt.unbindTexture()},this.copyTextureToTexture3D=function(O,ft,Mt=null,Et=null,pt=0){return O.isTexture!==!0&&(ir("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Mt=arguments[0]||null,Et=arguments[1]||null,O=arguments[2],ft=arguments[3],pt=arguments[4]||0),ir('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(O,ft,Mt,Et,pt)},this.initRenderTarget=function(O){Ct.get(O).__webglFramebuffer===void 0&&B.setupRenderTarget(O)},this.initTexture=function(O){O.isCubeTexture?B.setTextureCube(O,0):O.isData3DTexture?B.setTexture3D(O,0):O.isDataArrayTexture||O.isCompressedArrayTexture?B.setTexture2DArray(O,0):B.setTexture2D(O,0),wt.unbindTexture()},this.resetState=function(){k=0,C=0,D=null,wt.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}};var Os=class extends Je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Fn=class extends Ei{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new te(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Do=new nt,zo=new nt,Lu=new re,nr=new Hi,ro=new zs,el=new nt,Nu=new nt,lc=class extends Je{constructor(t=new He,e=new Fn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Do.fromBufferAttribute(e,s-1),zo.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Do.distanceTo(zo);t.setAttribute("lineDistance",new ke(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ro.copy(i.boundingSphere),ro.applyMatrix4(s),ro.radius+=r,t.ray.intersectsSphere(ro)===!1)return;Lu.copy(s).invert(),nr.copy(t.ray).applyMatrix4(Lu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=this.isLineSegments?2:1,h=i.index,c=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=u){let m=h.getX(x),_=h.getX(x+1),y=oo(this,t,nr,l,m,_);y&&e.push(y)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(d),m=oo(this,t,nr,l,x,g);m&&e.push(m)}}else{let d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=u){let m=oo(this,t,nr,l,x,x+1);m&&e.push(m)}if(this.isLineLoop){let x=oo(this,t,nr,l,p-1,d);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function oo(n,t,e,i,s,r){let o=n.geometry.attributes.position;if(Do.fromBufferAttribute(o,s),zo.fromBufferAttribute(o,r),e.distanceSqToSegment(Do,zo,el,Nu)>i)return;el.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(el);if(!(l<t.near||l>t.far))return{distance:l,point:Nu.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var Ou=new nt,Uu=new nt,ei=class extends lc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Ou.fromBufferAttribute(e,s),Uu.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Ou.distanceTo(Uu);t.setAttribute("lineDistance",new ke(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Lo=class extends un{constructor(t,e,i,s,r,o,a,l,u){super(t,e,i,s,r,o,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}},vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,u;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),u=i[s]-o,u<0)a=s+1;else if(u>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],c=i[s+1]-h,d=(o-h)/c;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Pt:new nt);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new nt,s=[],r=[],o=[],a=new nt,l=new re;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new nt)}r[0]=new nt,o[0]=new nt;let u=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),c=Math.abs(s[0].z);h<=u&&(u=h,i.set(1,0,0)),f<=u&&(u=f,i.set(0,1,0)),c<=u&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Be(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Be(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},fr=class extends vn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Pt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),c=l-this.aX,d=u-this.aY;l=c*h-d*f+this.aX,u=c*f+d*h+this.aY}return i.set(l,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},cc=class extends fr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Fc(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,u){s(o,a,u*(a-r),u*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,u,h,f){let c=(o-r)/u-(a-r)/(u+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;c*=h,d*=h,s(o,a,c,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var ao=new nt,nl=new Fc,il=new Fc,sl=new Fc,hc=class extends vn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new nt){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let u,h;this.closed||a>0?u=s[(a-1)%r]:(ao.subVectors(s[0],s[1]).add(s[0]),u=ao);let f=s[a%r],c=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ao.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ao),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(u.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(c),d),g=Math.pow(c.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),nl.initNonuniformCatmullRom(u.x,f.x,c.x,h.x,p,x,g),il.initNonuniformCatmullRom(u.y,f.y,c.y,h.y,p,x,g),sl.initNonuniformCatmullRom(u.z,f.z,c.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(nl.initCatmullRom(u.x,f.x,c.x,h.x,this.tension),il.initCatmullRom(u.y,f.y,c.y,h.y,this.tension),sl.initCatmullRom(u.z,f.z,c.z,h.z,this.tension));return i.set(nl.calc(l),il.calc(l),sl.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new nt().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Fu(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function ey(n,t){let e=1-n;return e*e*t}function ny(n,t){return 2*(1-n)*n*t}function iy(n,t){return n*n*t}function ar(n,t,e,i){return ey(n,t)+ny(n,e)+iy(n,i)}function sy(n,t){let e=1-n;return e*e*e*t}function ry(n,t){let e=1-n;return 3*e*e*n*t}function oy(n,t){return 3*(1-n)*n*n*t}function ay(n,t){return n*n*n*t}function lr(n,t,e,i,s){return sy(n,t)+ry(n,e)+oy(n,i)+ay(n,s)}var No=class extends vn{constructor(t=new Pt,e=new Pt,i=new Pt,s=new Pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Pt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(lr(t,s.x,r.x,o.x,a.x),lr(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},uc=class extends vn{constructor(t=new nt,e=new nt,i=new nt,s=new nt){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new nt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(lr(t,s.x,r.x,o.x,a.x),lr(t,s.y,r.y,o.y,a.y),lr(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Oo=class extends vn{constructor(t=new Pt,e=new Pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Pt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},dc=class extends vn{constructor(t=new nt,e=new nt){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new nt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Uo=class extends vn{constructor(t=new Pt,e=new Pt,i=new Pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Pt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(ar(t,s.x,r.x,o.x),ar(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fc=class extends vn{constructor(t=new nt,e=new nt,i=new nt){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new nt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(ar(t,s.x,r.x,o.x),ar(t,s.y,r.y,o.y),ar(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fo=class extends vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Pt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],u=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(Fu(a,l.x,u.x,h.x,f.x),Fu(a,l.y,u.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Pt().fromArray(s))}return this}},pc=Object.freeze({__proto__:null,ArcCurve:cc,CatmullRomCurve3:hc,CubicBezierCurve:No,CubicBezierCurve3:uc,EllipseCurve:fr,LineCurve:Oo,LineCurve3:dc,QuadraticBezierCurve:Uo,QuadraticBezierCurve3:fc,SplineCurve:Fo}),mc=class extends vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new pc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),u=l===0?0:1-o/l;return a.getPointAt(u,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let u=0;u<l.length;u++){let h=l[u];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new pc[s.type]().fromJSON(s))}return this}},Bo=class extends mc{constructor(t){super(),this.type="Path",this.currentPoint=new Pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Oo(this.currentPoint.clone(),new Pt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Uo(this.currentPoint.clone(),new Pt(t,e),new Pt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new No(this.currentPoint.clone(),new Pt(t,e),new Pt(i,s),new Pt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Fo(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let u=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+u,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let u=new fr(t,e,i,s,r,o,a,l);if(this.curves.length>0){let f=u.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(u);let h=u.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var pr=class n extends He{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let u=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],c=[],d=[],p=0,x=[],g=i/2,m=0;_(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ke(f,3)),this.setAttribute("normal",new ke(c,3)),this.setAttribute("uv",new ke(d,2));function _(){let v=new nt,A=new nt,k=0,C=(e-t)/i;for(let D=0;D<=r;D++){let w=[],M=D/r,S=M*(e-t)+t;for(let I=0;I<=s;I++){let L=I/s,Z=L*l+a,U=Math.sin(Z),T=Math.cos(Z);A.x=S*U,A.y=-M*i+g,A.z=S*T,f.push(A.x,A.y,A.z),v.set(U,C,T).normalize(),c.push(v.x,v.y,v.z),d.push(L,1-M),w.push(p++)}x.push(w)}for(let D=0;D<s;D++)for(let w=0;w<r;w++){let M=x[w][D],S=x[w+1][D],I=x[w+1][D+1],L=x[w][D+1];(t>0||w!==0)&&(h.push(M,S,L),k+=3),(e>0||w!==r-1)&&(h.push(S,I,L),k+=3)}u.addGroup(m,k,0),m+=k}function y(v){let A=p,k=new Pt,C=new nt,D=0,w=v===!0?t:e,M=v===!0?1:-1;for(let I=1;I<=s;I++)f.push(0,g*M,0),c.push(0,M,0),d.push(.5,.5),p++;let S=p;for(let I=0;I<=s;I++){let Z=I/s*l+a,U=Math.cos(Z),T=Math.sin(Z);C.x=w*T,C.y=g*M,C.z=w*U,f.push(C.x,C.y,C.z),c.push(0,M,0),k.x=U*.5+.5,k.y=T*.5*M+.5,d.push(k.x,k.y),p++}for(let I=0;I<s;I++){let L=A+I,Z=S+I;v===!0?h.push(Z,Z+1,L):h.push(Z+1,Z,L),D+=3}u.addGroup(m,D,v===!0?1:2),m+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var lo=new nt,co=new nt,rl=new nt,ho=new yi,Gi=class extends He{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(ws*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,u=[0,0,0],h=["a","b","c"],f=new Array(3),c={},d=[];for(let p=0;p<l;p+=3){o?(u[0]=o.getX(p),u[1]=o.getX(p+1),u[2]=o.getX(p+2)):(u[0]=p,u[1]=p+1,u[2]=p+2);let{a:x,b:g,c:m}=ho;if(x.fromBufferAttribute(a,u[0]),g.fromBufferAttribute(a,u[1]),m.fromBufferAttribute(a,u[2]),ho.getNormal(rl),f[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,f[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,f[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let _=0;_<3;_++){let y=(_+1)%3,v=f[_],A=f[y],k=ho[h[_]],C=ho[h[y]],D=`${v}_${A}`,w=`${A}_${v}`;w in c&&c[w]?(rl.dot(c[w].normal)<=r&&(d.push(k.x,k.y,k.z),d.push(C.x,C.y,C.z)),c[w]=null):D in c||(c[D]={index0:u[_],index1:u[y],normal:rl.clone()})}}for(let p in c)if(c[p]){let{index0:x,index1:g}=c[p];lo.fromBufferAttribute(a,x),co.fromBufferAttribute(a,g),d.push(lo.x,lo.y,lo.z),d.push(co.x,co.y,co.z)}this.setAttribute("position",new ke(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Wi=class extends Bo{constructor(t){super(t),this.uuid=Ki(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Bo().fromJSON(s))}return this}},ly={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=xd(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,u,h,f,c,d;if(i&&(r=fy(n,t,r,e)),n.length>80*e){a=u=n[0],l=h=n[1];for(let p=e;p<s;p+=e)f=n[p],c=n[p+1],f<a&&(a=f),c<l&&(l=c),f>u&&(u=f),c>h&&(h=c);d=Math.max(u-a,h-l),d=d!==0?32767/d:0}return mr(r,o,e,a,l,d,0),o}};function xd(n,t,e,i,s){let r,o;if(s===Sy(n,t,e,i)>0)for(r=t;r<e;r+=i)o=Bu(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=Bu(r,n[r],n[r+1],o);return o&&jo(o,o.next)&&(xr(o),o=o.next),o}function $i(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(jo(e,e.next)||Te(e.prev,e,e.next)===0)){if(xr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function mr(n,t,e,i,s,r,o){if(!n)return;!o&&r&&yy(n,i,s,r);let a=n,l,u;for(;n.prev!==n.next;){if(l=n.prev,u=n.next,r?hy(n,i,s,r):cy(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(u.i/e|0),xr(n),n=u.next,a=u.next;continue}if(n=u,n===a){o?o===1?(n=uy($i(n),t,e),mr(n,t,e,i,s,r,2)):o===2&&dy(n,t,e,i,s,r):mr($i(n),t,e,i,s,r,1);break}}}function cy(n){let t=n.prev,e=n,i=n.next;if(Te(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,u=i.y,h=s<r?s<o?s:o:r<o?r:o,f=a<l?a<u?a:u:l<u?l:u,c=s>r?s>o?s:o:r>o?r:o,d=a>l?a>u?a:u:l>u?l:u,p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=c&&p.y>=f&&p.y<=d&&Ms(s,a,r,l,o,u,p.x,p.y)&&Te(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function hy(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Te(s,r,o)>=0)return!1;let a=s.x,l=r.x,u=o.x,h=s.y,f=r.y,c=o.y,d=a<l?a<u?a:u:l<u?l:u,p=h<f?h<c?h:c:f<c?f:c,x=a>l?a>u?a:u:l>u?l:u,g=h>f?h>c?h:c:f>c?f:c,m=gc(d,p,t,e,i),_=gc(x,g,t,e,i),y=n.prevZ,v=n.nextZ;for(;y&&y.z>=m&&v&&v.z<=_;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&Ms(a,h,l,f,u,c,y.x,y.y)&&Te(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=d&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&Ms(a,h,l,f,u,c,v.x,v.y)&&Te(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=m;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&Ms(a,h,l,f,u,c,y.x,y.y)&&Te(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=_;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&Ms(a,h,l,f,u,c,v.x,v.y)&&Te(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function uy(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!jo(s,r)&&yd(s,i,i.next,r)&&gr(s,r)&&gr(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),xr(i),xr(i.next),i=n=r),i=i.next}while(i!==n);return $i(i)}function dy(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&by(o,a)){let l=vd(o,a);o=$i(o,o.next),l=$i(l,l.next),mr(o,t,e,i,s,r,0),mr(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function fy(n,t,e,i){let s=[],r,o,a,l,u;for(r=0,o=t.length;r<o;r++)a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,u=xd(n,a,l,i,!1),u===u.next&&(u.steiner=!0),s.push(_y(u));for(s.sort(py),r=0;r<s.length;r++)e=my(s[r],e);return e}function py(n,t){return n.x-t.x}function my(n,t){let e=gy(n,t);if(!e)return t;let i=vd(e,n);return $i(i,i.next),$i(e,e.next)}function gy(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let c=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(c<=r&&c>i&&(i=c,s=e.x<e.next.x?e:e.next,c===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,u=s.y,h=1/0,f;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Ms(o<u?r:i,o,l,u,o<u?i:r,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(r-e.x),gr(e,n)&&(f<h||f===h&&(e.x>s.x||e.x===s.x&&xy(s,e)))&&(s=e,h=f)),e=e.next;while(e!==a);return s}function xy(n,t){return Te(n.prev,n,t.prev)<0&&Te(t.next,n,n.next)<0}function yy(n,t,e,i){let s=n;do s.z===0&&(s.z=gc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,vy(s)}function vy(n){let t,e,i,s,r,o,a,l,u=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<u&&(a++,i=i.nextZ,!!i);t++);for(l=u;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,u*=2}while(o>1);return n}function gc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function _y(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Ms(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function by(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!My(n,t)&&(gr(n,t)&&gr(t,n)&&Ey(n,t)&&(Te(n.prev,n,t.prev)||Te(n,t.prev,t))||jo(n,t)&&Te(n.prev,n,n.next)>0&&Te(t.prev,t,t.next)>0)}function Te(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function jo(n,t){return n.x===t.x&&n.y===t.y}function yd(n,t,e,i){let s=fo(Te(n,t,e)),r=fo(Te(n,t,i)),o=fo(Te(e,i,n)),a=fo(Te(e,i,t));return!!(s!==r&&o!==a||s===0&&uo(n,e,t)||r===0&&uo(n,i,t)||o===0&&uo(e,n,i)||a===0&&uo(e,t,i))}function uo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function fo(n){return n>0?1:n<0?-1:0}function My(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&yd(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function gr(n,t){return Te(n.prev,n,n.next)<0?Te(n,t,n.next)>=0&&Te(n,n.prev,t)>=0:Te(n,t,n.prev)<0||Te(n,n.next,t)<0}function Ey(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function vd(n,t){let e=new xc(n.i,n.x,n.y),i=new xc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Bu(n,t,e,i){let s=new xc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function xr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function xc(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Sy(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var bi=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Hu(t),Vu(i,t);let o=t.length;e.forEach(Hu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Vu(i,e[l]);let a=ly.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Hu(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Vu(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Us=class n extends He{constructor(t=new Wi([new Pt(.5,.5),new Pt(-.5,.5),new Pt(-.5,-.5),new Pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let u=t[a];o(u)}this.setAttribute("position",new ke(s,3)),this.setAttribute("uv",new ke(r,2)),this.computeVertexNormals();function o(a){let l=[],u=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,c=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:wy,y,v=!1,A,k,C,D;m&&(y=m.getSpacedPoints(h),v=!0,c=!1,A=m.computeFrenetFrames(h,!1),k=new nt,C=new nt,D=new nt),c||(g=0,d=0,p=0,x=0);let w=a.extractPoints(u),M=w.shape,S=w.holes;if(!bi.isClockWise(M)){M=M.reverse();for(let W=0,q=S.length;W<q;W++){let N=S[W];bi.isClockWise(N)&&(S[W]=N.reverse())}}let L=bi.triangulateShape(M,S),Z=M;for(let W=0,q=S.length;W<q;W++){let N=S[W];M=M.concat(N)}function U(W,q,N){return q||console.error("THREE.ExtrudeGeometry: vec does not exist"),W.clone().addScaledVector(q,N)}let T=M.length,V=L.length;function X(W,q,N){let xt,mt,kt,wt=W.x-q.x,Tt=W.y-q.y,Ct=N.x-W.x,B=N.y-W.y,R=wt*wt+Tt*Tt,ct=wt*B-Tt*Ct;if(Math.abs(ct)>Number.EPSILON){let _t=Math.sqrt(R),St=Math.sqrt(Ct*Ct+B*B),At=q.x-Tt/_t,Ot=q.y+wt/_t,Lt=N.x-B/St,It=N.y+Ct/St,$t=((Lt-At)*B-(It-Ot)*Ct)/(wt*B-Tt*Ct);xt=At+wt*$t-W.x,mt=Ot+Tt*$t-W.y;let $=xt*xt+mt*mt;if($<=2)return new Pt(xt,mt);kt=Math.sqrt($/2)}else{let _t=!1;wt>Number.EPSILON?Ct>Number.EPSILON&&(_t=!0):wt<-Number.EPSILON?Ct<-Number.EPSILON&&(_t=!0):Math.sign(Tt)===Math.sign(B)&&(_t=!0),_t?(xt=-Tt,mt=wt,kt=Math.sqrt(R)):(xt=wt,mt=Tt,kt=Math.sqrt(R/2))}return new Pt(xt/kt,mt/kt)}let K=[];for(let W=0,q=Z.length,N=q-1,xt=W+1;W<q;W++,N++,xt++)N===q&&(N=0),xt===q&&(xt=0),K[W]=X(Z[W],Z[N],Z[xt]);let ut=[],st,et=K.concat();for(let W=0,q=S.length;W<q;W++){let N=S[W];st=[];for(let xt=0,mt=N.length,kt=mt-1,wt=xt+1;xt<mt;xt++,kt++,wt++)kt===mt&&(kt=0),wt===mt&&(wt=0),st[xt]=X(N[xt],N[kt],N[wt]);ut.push(st),et=et.concat(st)}for(let W=0;W<g;W++){let q=W/g,N=d*Math.cos(q*Math.PI/2),xt=p*Math.sin(q*Math.PI/2)+x;for(let mt=0,kt=Z.length;mt<kt;mt++){let wt=U(Z[mt],K[mt],xt);tt(wt.x,wt.y,-N)}for(let mt=0,kt=S.length;mt<kt;mt++){let wt=S[mt];st=ut[mt];for(let Tt=0,Ct=wt.length;Tt<Ct;Tt++){let B=U(wt[Tt],st[Tt],xt);tt(B.x,B.y,-N)}}}let vt=p+x;for(let W=0;W<T;W++){let q=c?U(M[W],et[W],vt):M[W];v?(C.copy(A.normals[0]).multiplyScalar(q.x),k.copy(A.binormals[0]).multiplyScalar(q.y),D.copy(y[0]).add(C).add(k),tt(D.x,D.y,D.z)):tt(q.x,q.y,0)}for(let W=1;W<=h;W++)for(let q=0;q<T;q++){let N=c?U(M[q],et[q],vt):M[q];v?(C.copy(A.normals[W]).multiplyScalar(N.x),k.copy(A.binormals[W]).multiplyScalar(N.y),D.copy(y[W]).add(C).add(k),tt(D.x,D.y,D.z)):tt(N.x,N.y,f/h*W)}for(let W=g-1;W>=0;W--){let q=W/g,N=d*Math.cos(q*Math.PI/2),xt=p*Math.sin(q*Math.PI/2)+x;for(let mt=0,kt=Z.length;mt<kt;mt++){let wt=U(Z[mt],K[mt],xt);tt(wt.x,wt.y,f+N)}for(let mt=0,kt=S.length;mt<kt;mt++){let wt=S[mt];st=ut[mt];for(let Tt=0,Ct=wt.length;Tt<Ct;Tt++){let B=U(wt[Tt],st[Tt],xt);v?tt(B.x,B.y+y[h-1].y,y[h-1].x+N):tt(B.x,B.y,f+N)}}}F(),J();function F(){let W=s.length/3;if(c){let q=0,N=T*q;for(let xt=0;xt<V;xt++){let mt=L[xt];bt(mt[2]+N,mt[1]+N,mt[0]+N)}q=h+g*2,N=T*q;for(let xt=0;xt<V;xt++){let mt=L[xt];bt(mt[0]+N,mt[1]+N,mt[2]+N)}}else{for(let q=0;q<V;q++){let N=L[q];bt(N[2],N[1],N[0])}for(let q=0;q<V;q++){let N=L[q];bt(N[0]+T*h,N[1]+T*h,N[2]+T*h)}}i.addGroup(W,s.length/3-W,0)}function J(){let W=s.length/3,q=0;it(Z,q),q+=Z.length;for(let N=0,xt=S.length;N<xt;N++){let mt=S[N];it(mt,q),q+=mt.length}i.addGroup(W,s.length/3-W,1)}function it(W,q){let N=W.length;for(;--N>=0;){let xt=N,mt=N-1;mt<0&&(mt=W.length-1);for(let kt=0,wt=h+g*2;kt<wt;kt++){let Tt=T*kt,Ct=T*(kt+1),B=q+xt+Tt,R=q+mt+Tt,ct=q+mt+Ct,_t=q+xt+Ct;j(B,R,ct,_t)}}}function tt(W,q,N){l.push(W),l.push(q),l.push(N)}function bt(W,q,N){Q(W),Q(q),Q(N);let xt=s.length/3,mt=_.generateTopUV(i,s,xt-3,xt-2,xt-1);at(mt[0]),at(mt[1]),at(mt[2])}function j(W,q,N,xt){Q(W),Q(q),Q(xt),Q(q),Q(N),Q(xt);let mt=s.length/3,kt=_.generateSideWallUV(i,s,mt-6,mt-3,mt-2,mt-1);at(kt[0]),at(kt[1]),at(kt[3]),at(kt[1]),at(kt[2]),at(kt[3])}function Q(W){s.push(l[W*3+0]),s.push(l[W*3+1]),s.push(l[W*3+2])}function at(W){r.push(W.x),r.push(W.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Ty(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new pc[s.type]().fromJSON(s)),new n(i,t.options)}},wy={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],u=t[s*3],h=t[s*3+1];return[new Pt(r,o),new Pt(a,l),new Pt(u,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],u=t[i*3],h=t[i*3+1],f=t[i*3+2],c=t[s*3],d=t[s*3+1],p=t[s*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-u)?[new Pt(o,1-l),new Pt(u,1-f),new Pt(c,1-p),new Pt(x,1-m)]:[new Pt(a,1-l),new Pt(h,1-f),new Pt(d,1-p),new Pt(g,1-m)]}};function Ty(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Re=class extends Ei{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=od,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function po(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Ay(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Fs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},yc=class extends Fs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uh,endingEnd:Uh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Fh:r=t,a=2*e-i;break;case Bh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Fh:o=t,l=2*i-e;break;case Bh:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let u=(i-e)*.5,h=this.valueSize;this._weightPrev=u/(e-a),this._weightNext=u/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,u=l-a,h=this._offsetPrev,f=this._offsetNext,c=this._weightPrev,d=this._weightNext,p=(i-e)/(s-e),x=p*p,g=x*p,m=-c*g+2*c*x-c*p,_=(1+c)*g+(-1.5-2*c)*x+(-.5+c)*p+1,y=(-1-d)*g+(1.5+d)*x+.5*p,v=d*g-d*x;for(let A=0;A!==a;++A)r[A]=m*o[h+A]+_*o[u+A]+y*o[l+A]+v*o[f+A];return r}},vc=class extends Fs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,u=l-a,h=(i-e)/(s-e),f=1-h;for(let c=0;c!==a;++c)r[c]=o[u+c]*f+o[l+c]*h;return r}},_c=class extends Fs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Rn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=po(e,this.TimeBufferType),this.values=po(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:po(t.times,Array),values:po(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new _c(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new vc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new yc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case _o:e=this.InterpolantFactoryMethodDiscrete;break;case $l:e=this.InterpolantFactoryMethodLinear;break;case ka:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _o;case this.InterpolantFactoryMethodLinear:return $l;case this.InterpolantFactoryMethodSmooth:return ka}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Ay(s))for(let a=0,l=s.length;a!==l;++a){let u=s[a];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ka,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,u=t[a],h=t[a+1];if(u!==h&&(a!==1||u!==t[0]))if(s)l=!0;else{let f=a*i,c=f-i,d=f+i;for(let p=0;p!==i;++p){let x=e[f+p];if(x!==e[c+p]||x!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,c=o*i;for(let d=0;d!==i;++d)e[c+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,u=0;u!==i;++u)e[l+u]=e[a+u];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=$l;var Xi=class extends Rn{constructor(t,e,i){super(t,e,i)}};Xi.prototype.ValueTypeName="bool";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=_o;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var bc=class extends Rn{};bc.prototype.ValueTypeName="color";var Mc=class extends Rn{};Mc.prototype.ValueTypeName="number";var Ec=class extends Fs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),u=t*a;for(let h=u+a;u!==h;u+=4)kn.slerpFlat(r,0,o,u-a,o,u,l);return r}},Ho=class extends Rn{InterpolantFactoryMethodLinear(t){return new Ec(this.times,this.values,this.getValueSize(),t)}};Ho.prototype.ValueTypeName="quaternion";Ho.prototype.InterpolantFactoryMethodSmooth=void 0;var ji=class extends Rn{constructor(t,e,i){super(t,e,i)}};ji.prototype.ValueTypeName="string";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=_o;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Sc=class extends Rn{};Sc.prototype.ValueTypeName="vector";var wc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return u.push(h,f),this},this.removeHandler=function(h){let f=u.indexOf(h);return f!==-1&&u.splice(f,2),this},this.getHandler=function(h){for(let f=0,c=u.length;f<c;f+=2){let d=u[f],p=u[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null}}},ky=new wc,Tc=class{constructor(t){this.manager=t!==void 0?t:ky,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Tc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vo=class extends Je{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new te(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Bs=class extends Vo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new te(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ol=new re,Gu=new nt,Wu=new nt,Ac=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pt(512,512),this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dr,this._frameExtents=new Pt(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Gu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Gu),Wu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Wu),e.updateMatrixWorld(),ol.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ol),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ol)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var kc=class extends Ac{constructor(){super(new Co(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hs=class extends Vo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.target=new Je,this.shadow=new kc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Bc="\\[\\]\\.:\\/",Ry=new RegExp("["+Bc+"]","g"),Hc="[^"+Bc+"]",Cy="[^"+Bc.replace("\\.","")+"]",Py=/((?:WC+[\/:])*)/.source.replace("WC",Hc),Iy=/(WCOD+)?/.source.replace("WCOD",Cy),Dy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hc),zy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hc),Ly=new RegExp("^"+Py+Iy+Dy+zy+"$"),Ny=["material","materials","bones","map"],Rc=class{constructor(t,e,i){let s=i||Ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ee=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ry,"")}static parseTrackName(t){let e=Ly.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Ny.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let u=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===u){u=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(u!==void 0){if(t[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let o=t[s];if(o===void 0){let u=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ee.Composite=Rc;Ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ee.prototype.GetterByBindingType=[Ee.prototype._getValue_direct,Ee.prototype._getValue_array,Ee.prototype._getValue_arrayElement,Ee.prototype._getValue_toArray];Ee.prototype.SetterByBindingTypeAndVersioning=[[Ee.prototype._setValue_direct,Ee.prototype._setValue_direct_setNeedsUpdate,Ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_array,Ee.prototype._setValue_array_setNeedsUpdate,Ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_arrayElement,Ee.prototype._setValue_arrayElement_setNeedsUpdate,Ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_fromArray,Ee.prototype._setValue_fromArray_setNeedsUpdate,Ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var n_=new Float32Array(1);var $u=new re,Yi=class{constructor(t,e,i=0,s=1/0){this.ray=new Hi(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new ur,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return $u.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($u),this}intersectObject(t,e=!0,i=[]){return Cc(t,this,i,e),i.sort(Xu),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Cc(t[s],this,i,e);return i.sort(Xu),i}};function Xu(n,t){return n.distance-t.distance}function Cc(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Cc(r[o],t,e,!0)}}var yr=class{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Be(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Go=class extends Jn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var _d={type:"change"},Gc={type:"start"},Md={type:"end"},Yo=new Hi,bd=new wn,Oy=Math.cos(70*ld.DEG2RAD),Oe=new nt,dn=2*Math.PI,ge={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Vc=1e-6,Zo=class extends Go{constructor(t,e=null){super(t,e),this.state=ge.NONE,this.enabled=!0,this.target=new nt,this.cursor=new nt,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Cn.ROTATE,MIDDLE:Cn.DOLLY,RIGHT:Cn.PAN},this.touches={ONE:Zi.ROTATE,TWO:Zi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new nt,this._lastQuaternion=new kn,this._lastTargetPosition=new nt,this._quat=new kn().setFromUnitVectors(t.up,new nt(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new yr,this._sphericalDelta=new yr,this._scale=1,this._panOffset=new nt,this._rotateStart=new Pt,this._rotateEnd=new Pt,this._rotateDelta=new Pt,this._panStart=new Pt,this._panEnd=new Pt,this._panDelta=new Pt,this._dollyStart=new Pt,this._dollyEnd=new Pt,this._dollyDelta=new Pt,this._dollyDirection=new nt,this._mouse=new Pt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Fy.bind(this),this._onPointerDown=Uy.bind(this),this._onPointerUp=By.bind(this),this._onContextMenu=jy.bind(this),this._onMouseWheel=Gy.bind(this),this._onKeyDown=Wy.bind(this),this._onTouchStart=$y.bind(this),this._onTouchMove=Xy.bind(this),this._onMouseDown=Hy.bind(this),this._onMouseMove=Vy.bind(this),this._interceptControlDown=Yy.bind(this),this._interceptControlUp=Zy.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(_d),this.update(),this.state=ge.NONE}update(t=null){let e=this.object.position;Oe.copy(e).sub(this.target),Oe.applyQuaternion(this._quat),this._spherical.setFromVector3(Oe),this.autoRotate&&this.state===ge.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=dn:i>Math.PI&&(i-=dn),s<-Math.PI?s+=dn:s>Math.PI&&(s-=dn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Oe.setFromSpherical(this._spherical),Oe.applyQuaternion(this._quatInverse),e.copy(this.target).add(Oe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Oe.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new nt(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let u=new nt(this._mouse.x,this._mouse.y,0);u.unproject(this.object),this.object.position.sub(u).add(a),this.object.updateMatrixWorld(),o=Oe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Yo.origin.copy(this.object.position),Yo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Yo.direction))<Oy?this.object.lookAt(this.target):(bd.setFromNormalAndCoplanarPoint(this.object.up,this.target),Yo.intersectPlane(bd,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Vc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Vc||this._lastTargetPosition.distanceToSquared(this.target)>Vc?(this.dispatchEvent(_d),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?dn/60*this.autoRotateSpeed*t:dn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Oe.setFromMatrixColumn(e,0),Oe.multiplyScalar(-t),this._panOffset.add(Oe)}_panUp(t,e){this.screenSpacePanning===!0?Oe.setFromMatrixColumn(e,1):(Oe.setFromMatrixColumn(e,0),Oe.crossVectors(this.object.up,Oe)),Oe.multiplyScalar(t),this._panOffset.add(Oe)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Oe.copy(s).sub(this.target);let r=Oe.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(dn*this._rotateDelta.x/e.clientHeight),this._rotateUp(dn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(dn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-dn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(dn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-dn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(dn*this._rotateDelta.x/e.clientHeight),this._rotateUp(dn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Pt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function Uy(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function Fy(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function By(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Md),this.state=ge.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Hy(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Cn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=ge.DOLLY;break;case Cn.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ge.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ge.ROTATE}break;case Cn.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ge.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ge.PAN}break;default:this.state=ge.NONE}this.state!==ge.NONE&&this.dispatchEvent(Gc)}function Vy(n){switch(this.state){case ge.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case ge.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case ge.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Gy(n){this.enabled===!1||this.enableZoom===!1||this.state!==ge.NONE||(n.preventDefault(),this.dispatchEvent(Gc),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Md))}function Wy(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function $y(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Zi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=ge.TOUCH_ROTATE;break;case Zi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=ge.TOUCH_PAN;break;default:this.state=ge.NONE}break;case 2:switch(this.touches.TWO){case Zi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=ge.TOUCH_DOLLY_PAN;break;case Zi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=ge.TOUCH_DOLLY_ROTATE;break;default:this.state=ge.NONE}break;default:this.state=ge.NONE}this.state!==ge.NONE&&this.dispatchEvent(Gc)}function Xy(n){switch(this._trackPointer(n),this.state){case ge.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case ge.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case ge.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case ge.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=ge.NONE}}function jy(n){this.enabled!==!1&&n.preventDefault()}function Yy(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Zy(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Si(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new He,u=0;for(let h=0;h<n.length;++h){let f=n[h],c=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),c++}if(c!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,d,h),u+=d}}if(e){let h=0,f=[];for(let c=0;c<n.length;++c){let d=n[c].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+h);h+=n[c].attributes.position.count}l.setIndex(f)}for(let h in r){let f=Ed(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let c=0;c<f;++c){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][c]);let p=Ed(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function Ed(n){let t,e,i,s=-1,r=0;for(let u=0;u<n.length;++u){let h=n[u];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new qe(o,e,i),l=0;for(let u=0;u<n.length;++u){let h=n[u];if(h.isInterleavedBufferAttribute){let f=l/e;for(let c=0,d=h.count;c<d;c++)for(let p=0;p<e;p++){let x=h.getComponent(c,p);a.setComponent(c+f,p,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Ko=new TextDecoder("utf-8");function Sd(n){let t=[],e={},i=0,s=1,r=(o,a)=>{let l=o&255,u=o>>8&255,h=o>>16&255,f=o>>>24&255;for(let c=a;c<n.length-5;c++)if(n[c]===2&&n[c+1]===l&&n[c+2]===u&&n[c+3]===h&&n[c+4]===f)return c;return-1};for(;;){let o=r(s,i);if(o<0)break;let a=o+5,l=0,u=0,h;do h=n[a++],l|=(h&127)<<u,u+=7;while(h>=128&&a<n.length);if(!(l in e)){let f=n[a],c=Ko.decode(n.subarray(a+1,a+1+f));f>0&&/^[A-Za-z_][A-Za-z0-9_]*$/.test(c)?(e[l]=c,a+=1+f):e[l]="?"+l}t.push({id:s,pos:o,hend:a,type:e[l]}),i=a,s++}return t.forEach((o,a)=>{o.next=a+1<t.length?t[a+1].pos:n.length}),t}function Ky(n){let t=Sd(n),e=new DataView(n.buffer,n.byteOffset,n.byteLength),i=new Map;return t.forEach(s=>{if(s.type!=="Node"||n[s.hend+4]!==3||s.next-s.hend<30)return;let r=e.getFloat64(s.hend+5,!0),o=e.getFloat64(s.hend+13,!0);if(!(!Number.isFinite(r)||!Number.isFinite(o)||Math.abs(r)>1e6||Math.abs(o)>1e6)){for(let a=s.hend+21;a<Math.min(s.next-3,s.hend+70);a++)if(n[a]===3&&n[a+1]===2&&n[a+2]>0&&n[a+2]<9){let l=Ko.decode(n.subarray(a+3,a+3+n[a+2]));if(/^[A-Za-z]{0,2}\d{1,3}(:\d{1,2})?$/.test(l)){(i.get(l)||i.set(l,[]).get(l)).push([r,o]);break}}}}),i}var wd=(n,t)=>{let e=!1;for(let i=0,s=t.length-1;i<t.length;s=i++){let r=t[i],o=t[s];r[1]>n[1]!=o[1]>n[1]&&n[0]<(o[0]-r[0])*(n[1]-r[1])/(o[1]-r[1])+r[0]&&(e=!e)}return e},qy=(n,t,e)=>{let i=e[0]-t[0],s=e[1]-t[1],r=i*i+s*s||1,o=Math.max(0,Math.min(1,((n[0]-t[0])*i+(n[1]-t[1])*s)/r));return Math.hypot(n[0]-t[0]-i*o,n[1]-t[1]-s*o)},_r=(n,t)=>wd(n,t)?0:Math.min(...t.map((e,i)=>qy(n,e,t[(i+1)%t.length]))),Jy=n=>{let t=n.c,e=Math.hypot(t[2]-t[0],t[3]-t[1])||1;return{o:[t[0],t[1]],u:[(t[2]-t[0])/e,(t[3]-t[1])/e]}};function Td(n,t,e=[]){let i={calc:!1,spans:[],members:e.map((f,c)=>({mi:c,csi:null})),max:null};if(!n||n.length<20)return i;let s=Sd(n),r=new DataView(n.buffer,n.byteOffset,n.byteLength);if(!s.some(f=>f.type==="FrameResult"))return i;let o=new Map,a=null;if(s.forEach(f=>{if(f.type==="MemberSpan"){let c=f.hend+4;if(n[c]!==2){a=null;return}let d=n[c+1],p=Ko.decode(n.subarray(c+2,c+2+d));a=o.get(p)||o.set(p,{lab:p,csi:-1,n:0}).get(p)}else if(f.type==="MemberSpanResult"&&a&&f.next-f.hend>=72){let c=p=>r.getFloat32(f.hend+p,!0),d=c(64);if(!Number.isFinite(d)||d<0||d>50)return;if(a.n++,d>a.csi){a.csi=d,a.parts=[c(48),c(52),c(56),c(60)],a.at=c(24);let p=n.subarray(f.next-8,f.next),x=p.lastIndexOf(2);a.combo=x>=0&&x+2+p[x+1]<=p.length?Ko.decode(p.subarray(x+2,x+2+p[x+1])):""}}else f.type!=="MemberSpanResult"&&(a=null)}),![...o.values()].some(f=>f.n))return i;i.calc=!0;let l=t?Ky(t):new Map,u=e.map(Jy);o.forEach(f=>{if(!f.n)return;let[c,d]=f.lab.replace(/[^\w:-]/g,"").split("-"),p=l.get(c)||[],x=l.get(d)||[],g={lab:f.lab,csi:f.csi,parts:f.parts,at:f.at,combo:f.combo,a:null,b:null,on:[]},m=1/0,_=-1,y=!1;if(p.forEach(v=>x.forEach(A=>{let k=Math.hypot(A[0]-v[0],A[1]-v[1]);k<1||e.forEach((C,D)=>{let{u:w}=u[D],M=Math.abs(((A[0]-v[0])*w[1]-(A[1]-v[1])*w[0])/k),S=_r([(v[0]+A[0])/2,(v[1]+A[1])/2],C.poly)*3+M*k+.2*(_r(v,C.poly)+_r(A,C.poly));S<m&&(m=S,_=D,g.a=v,g.b=A,y=_r([(v[0]+A[0])/2,(v[1]+A[1])/2],C.poly)<25&&M*k<40)})})),_>=0&&y){let v=g.a,A=g.b,k=Math.hypot(A[0]-v[0],A[1]-v[1]),C=Math.max(8,Math.ceil(k/40));e.forEach((D,w)=>{let{o:M,u:S}=u[w],I=Math.abs(((A[0]-v[0])*S[1]-(A[1]-v[1])*S[0])/k);if(w!==_&&I>.06)return;let L=U=>(U[0]-M[0])*S[0]+(U[1]-M[1])*S[1],Z=[];for(let U=0;U<=C;U++){let T=[v[0]+(A[0]-v[0])*U/C,v[1]+(A[1]-v[1])*U/C];(wd(T,D.poly)||_r(T,D.poly)<8)&&Z.push(L(T))}if(w===_||Z.length>=2){let U=Z.length>=2?[Math.min(...Z),Math.max(...Z)]:[L(v),L(A)].sort((T,V)=>T-V);g.on.push({mi:w,s0:U[0],s1:U[1]})}}),g.on.sort((D,w)=>(w.mi===_)-(D.mi===_))}g.mi=g.on.length?g.on[0].mi:-1,i.spans.push(g)}),e.forEach((f,c)=>{let d=i.spans.flatMap(y=>y.on.filter(v=>v.mi===c).map(v=>({s:y,e:v}))).sort((y,v)=>y.e.s0-v.e.s0);if(!d.length)return;let{o:p,u:x}=u[c],g=f.poly.map(y=>(y[0]-p[0])*x[0]+(y[1]-p[1])*x[1]),m=Math.min(...g),_=Math.max(...g);d.forEach(({e:y},v)=>{y.c0=v?(d[v-1].e.s1+y.s0)/2:m,y.c1=v<d.length-1?(y.s1+d[v+1].e.s0)/2:_}),i.members[c].csi=Math.max(...d.map(y=>y.s.csi)),i.members[c].segs=d.map(({s:y,e:v})=>({lab:y.lab,csi:y.csi,c0:v.c0,c1:v.c1,s0:v.s0,s1:v.s1}))});let h=i.spans.map(f=>f.csi);return i.max=h.length?Math.max(...h):null,i}var _n=new TextDecoder("utf-8");async function qo(n,t){let e=new DecompressionStream(t),i=new Blob([n]).stream().pipeThrough(e);return new Uint8Array(await new Response(i).arrayBuffer())}async function Qy(n){let t=new Uint8Array(n),e=new DataView(t.buffer,t.byteOffset,t.byteLength),i=t.length-22;for(;i>=0&&e.getUint32(i,!0)!==101010256;)i--;if(i<0)throw new Error("S\xFAbor nie je ZIP / Pamir projekt.");let s=e.getUint16(i+10,!0),r=e.getUint32(i+16,!0),o={};for(let a=0;a<s;a++){let l=e.getUint16(r+10,!0),u=e.getUint32(r+20,!0),h=e.getUint16(r+28,!0),f=e.getUint16(r+30,!0),c=e.getUint16(r+32,!0),d=e.getUint32(r+42,!0),p=_n.decode(t.subarray(r+46,r+46+h));r+=46+h+f+c;let x=e.getUint16(d+26,!0),g=e.getUint16(d+28,!0),m=t.subarray(d+30+x+g,d+30+x+g+u);o[p]=l===0?m:await qo(m,"deflate-raw")}return o}function tv(n,t){let e=i=>n[t+i].toString(16).padStart(2,"0");return[e(3)+e(2)+e(1)+e(0),e(5)+e(4),e(7)+e(6),e(8)+e(9),[10,11,12,13,14,15].map(e).join("")].join("-")}var Wc=n=>n.length>2&&n[0]===120;function Cd(n){let t=[],e={},i=new DataView(n.buffer,n.byteOffset,n.byteLength),s=0,r=1,o=(a,l)=>{let u=a&255,h=a>>8&255,f=a>>16&255,c=a>>>24&255;for(let d=l;d<n.length-5;d++)if(n[d]===2&&n[d+1]===u&&n[d+2]===h&&n[d+3]===f&&n[d+4]===c)return d;return-1};for(;;){let a=o(r,s);if(a<0)break;let l=a+5,u=0,h=0,f;do f=n[l++],u|=(f&127)<<h,h+=7;while(f>=128);if(!(u in e)){let c=n[l],d=_n.decode(n.subarray(l+1,l+1+c));c>0&&/^[A-Za-z_][A-Za-z0-9_]*$/.test(d)?(e[u]=d,l+=1+c):e[u]="?"+u}t.push({id:r,pos:a,hend:l,type:e[u]}),s=l,r++}return t.forEach((a,l)=>{a.next=l+1<t.length?t[l+1].pos:n.length}),{objs:t,dv:i}}var Ce=n=>Number.isFinite(n)&&Math.abs(n)<2e5,Pd=new Set([64,192,63,191,65,193,0,62,190,61,189]);function ni(n,t,e,i){let s=[];for(let r=0;r<i;r++){if(!Pd.has(t[e+8*r+7]))return null;let o=n.getFloat64(e+8*r,!0);if(!Ce(o))return null;s.push(o)}return s}function Ad(n,t){let e=n[t+1];return _n.decode(n.subarray(t+2,t+2+e))}function Id(n,t,e,i,s){let r=new Map;if(i.forEach(a=>r.set(a,[])),!i.size)return r;let o=0;for(let a=0;a<n.length-5;a++){if(n[a]!==1)continue;let l=t.getInt32(a+1,!0),u=r.get(l);if(!u)continue;for(;o+1<e.length&&e[o+1].pos<=a;)o++;let h=e[o];a<h.hend||s&&s.has(h.type)||u.push(a)}return r}var ev=(n,t)=>{let e=0,i=n.length;for(;e<i;){let s=e+i>>1;n[s]<=t?e=s+1:i=s}return e-1};function kd(n,t){let e=0,i=0;n.forEach((m,_)=>{let y=n[(_+1)%n.length],v=Math.hypot(y[0]-m[0],y[1]-m[1]);v>i&&(i=v,e=_)});let s=n[e],r=n[(e+1)%n.length],o=[(r[0]-s[0])/i,(r[1]-s[1])/i];(o[0]<-1e-9||Math.abs(o[0])<1e-9&&o[1]<0)&&(o=[-o[0],-o[1]]);let a=[-o[1],o[0]],l=n.map(m=>m[0]*o[0]+m[1]*o[1]),u=n.map(m=>m[0]*a[0]+m[1]*a[1]),h=Math.min(...l),f=Math.max(...l),c=Math.min(...u),d=Math.max(...u),p=(c+d)/2,x=(m,_)=>[o[0]*m+a[0]*_,o[1]*m+a[1]*_];return{c:[...x(h,p),...x(f,p)],poly:n,key:t,depth:d-c,len:f-h,real:!0}}function nv(n){let{objs:t,dv:e}=Cd(n),i=t.map(j=>j.pos),s=/EntityName\x02([\s\S])/.exec(_n.decode(n.subarray(0,400))),r="";{let j=n.indexOf(2,t[1]?t[1].hend:0);r=Ad(n,t[1].hend).trim()}let o=[],a=j=>{let Q=j.hend;if(n[Q]!==5)return null;let at=n[Q+1],W=[];if(Q+2+16*at>n.length)return null;for(let q=0;q<at;q++){let N=e.getFloat64(Q+2+16*q,!0),xt=e.getFloat64(Q+10+16*q,!0);if(!Ce(N)||!Ce(xt))return null;W.push([Math.abs(N)<1e-6?0:N,Math.abs(xt)<1e-6?0:xt])}return W},l=new Map(t.map((j,Q)=>[j.id,Q])),u=j=>{if(n[j.hend]!==1)return 0;let Q=l.get(e.getInt32(j.hend+1,!0));if(Q==null||t[Q].type!=="MemberPart")return 0;let at=t[Q+1];if(!at||at.type!=="MemberLayer"||at.next-at.hend<4)return 0;let W=e.getInt32(at.hend,!0);return W>=-3&&W<=3?W:0};if(t.forEach((j,Q)=>{if(j.type==="ModelMember")for(let at=Q+1;at<Q+6&&at<t.length&&t[at].type!=="ModelMember";at++){if(t[at].type!=="Polygon2D")continue;let W=a(t[at]);if(W&&W.length>=3){let q=u(j),N=W.map(xt=>xt.map(mt=>Math.round(mt)).join(",")).sort().join("|")+(q?"@"+q:"");if(!o.some(xt=>xt.key===N)){let xt=kd(W,N);q&&(xt.ly=q),o.push(xt)}}break}}),!o.length){let j=(xt,mt)=>{let kt=[];for(let wt=0;wt<mt;wt++){let Tt=e.getFloat64(xt+8*wt,!0);if(!(Math.abs(Tt)<1e-6||Pd.has(n[xt+8*wt+7]))||!Ce(Tt))return null;kt.push(Math.abs(Tt)<1e-6?0:Tt)}return kt},Q=xt=>{if(!xt||xt.type!=="Point2DList"||n[xt.hend]!==5)return null;let mt=n[xt.hend+1],kt=[];for(let wt=0;wt<mt;wt++){let Tt=j(xt.hend+2+16*wt,2);if(!Tt)return null;kt.push(Tt)}return kt.length>=2?kt:null},at=new Map,W=new Map;t.forEach((xt,mt)=>{if(xt.type==="MemberEndpoint"&&n[xt.hend]===1){let kt=e.getInt32(xt.hend+1,!0),wt=n[xt.hend+5];if(wt>1)return;for(let Tt=mt+1;Tt<mt+24&&Tt<t.length&&!(t[Tt].type==="MemberEndpoint"||t[Tt].type==="MemberPartCollection"||t[Tt].type==="Member");Tt++){let Ct=Q(t[Tt]);if(Ct){(at.get(kt)||at.set(kt,[]).get(kt))[wt]=Ct;break}}}if(xt.type==="MemberPartCollection"&&n[xt.hend]===1){let kt=e.getInt32(xt.hend+1,!0),wt=[];for(let Tt=mt+1;Tt<mt+30&&Tt<t.length;Tt++){let Ct=t[Tt].type;if(Ct==="MemberPartCollection"||Ct==="MemberEndpoint"||Ct==="Member")break;if(Ct!=="MemberPart")continue;let B=t[Tt],R=[];for(let ct=B.hend;ct<B.next-32&&R.length<8;ct++)if(n[ct]===3){let _t=j(ct+1,4);_t&&_t.some(St=>Math.abs(St)>.5)&&(R.some(St=>St.every((At,Ot)=>Math.abs(At-_t[Ot])<.05))||R.push(_t),ct+=32)}R.length>=3&&wt.push(R)}wt.length&&W.set(kt,wt)}});let q=(xt,mt)=>Math.hypot(xt[0]-mt[0],xt[1]-mt[1]),N=(xt,mt)=>xt[0]*mt[0]+xt[1]*mt[1];W.forEach((xt,mt)=>{let kt=at.get(mt)||[];xt.forEach(wt=>{let Tt=wt.slice(1,5),Ct=P=>{let z=P[2]-P[0],H=P[3]-P[1],lt=Math.hypot(z,H)||1;return[z/lt,H/lt]},B=Ct(Tt[0]),R=[-B[1],B[0]],ct=P=>P[0]*R[0]+P[1]*R[1],_t=null,St=null,At=-1;for(let P of Tt)for(let z of Tt){let H=ct(z)-ct(P);H>At&&Math.abs(Ct(P)[0]*Ct(z)[1]-Ct(P)[1]*Ct(z)[0])<.001&&Math.abs(N(Ct(P),Ct(z))-1)<.001&&(At=H,_t=P,St=z)}if(!_t||At<5)return;let Ot=[_t[0],_t[1]],Lt=[_t[2],_t[3]],It=[St[0],St[1]],$t=[St[2],St[3]],$=(P,z)=>{for(let H of kt){if(!H)continue;let lt=H[0],ht=H[H.length-1];if(q(lt,P)<.6&&q(ht,z)<.6)return H;if(q(ht,P)<.6&&q(lt,z)<.6)return H.slice().reverse()}return[P,z]},b=[...$(It,Ot),...$(Lt,$t)].filter((P,z,H)=>q(P,H[(z+1)%H.length])>.05),E=b.map(P=>P.map(z=>Math.round(z)).join(",")).sort().join("|");b.length>=3&&!o.some(P=>P.key===E)&&o.push(kd(b,E))})})}o.length||t.filter(j=>j.type==="MemberPart").forEach(j=>{let Q=[];for(let Tt=j.hend;Tt<j.next-32&&Q.length<6;Tt++)if(n[Tt]===3){let Ct=ni(e,n,Tt+1,4);Ct&&Ct.some(B=>Math.abs(B)>.5)&&(Q.some(B=>B.every((R,ct)=>Math.abs(R-Ct[ct])<.05))||Q.push(Ct),Tt+=32)}let at,W,q;if(Q.length>=3)[at,W,q]=Q;else if(Q.length===2)[W,q]=Q,at=W.map((Tt,Ct)=>(Tt+q[Ct])/2);else if(Q.length===1){let Tt=Q[0],Ct=Math.hypot(Tt[2]-Tt[0],Tt[3]-Tt[1])||1,B=[-(Tt[3]-Tt[1])/Ct,(Tt[2]-Tt[0])/Ct],R=95,ct=B[1]<0?-1:1;W=Tt,q=[Tt[0]+B[0]*R*ct,Tt[1]+B[1]*R*ct,Tt[2]+B[0]*R*ct,Tt[3]+B[1]*R*ct],at=W.map((_t,St)=>(_t+q[St])/2)}else return;let N=[[W[0],W[1]],[W[2],W[3]],[q[2],q[3]],[q[0],q[1]]],xt=Math.hypot(at[2]-at[0],at[3]-at[1])||1,mt=[-(at[3]-at[1])/xt,(at[2]-at[0])/xt],kt=N.map(Tt=>Tt[0]*mt[0]+Tt[1]*mt[1]),wt=N.map(Tt=>Tt.map(Ct=>Math.round(Ct)).join(",")).join("|");o.some(Tt=>Tt.key===wt)||o.push({c:at,poly:N,key:wt,depth:Math.max(...kt)-Math.min(...kt),est:Q.length===1})});let h={};t.filter(j=>j.type==="NailplateConnector").forEach(j=>{let Q=e.getFloat64(j.hend+32,!0),at=e.getFloat64(j.hend+40,!0);h[j.id]={name:Ad(n,j.hend+48),w:Q,l:at,pos:j.pos,hend:j.hend,next:j.next,pg:tv(n,j.hend+16)}});let f=[];{let j=Id(n,e,t,new Set(Object.keys(h).map(Number)));Object.entries(h).forEach(([Q,at])=>{f.push([at.pos,at]),j.get(+Q).forEach(W=>f.push([W,at]))})}f.sort((j,Q)=>j[0]-Q[0]);let c=[],d=[];{let j=[],Q=!1;t.forEach(at=>{let W=at.type;if(W==="PlateAreaNode")j=[],Q=!1;else if(W==="WoodPlateOverlap")Q=!0;else if(W==="Polygon2D"&&Q){if(Q=!1,n[at.hend]===5){let q=n[at.hend+1],N=[];for(let xt=0;xt<q;xt++)N.push([e.getFloat64(at.hend+2+16*xt,!0),e.getFloat64(at.hend+10+16*xt,!0)]);j.push(N)}}else W==="PlateCenterNode"&&(c.push([e.getFloat64(at.hend+5,!0),e.getFloat64(at.hend+13,!0)]),d.push(j),j=[])})}let p=j=>{let Q=n.subarray(j.hend,j.next);for(let at=140;at<Q.length-28;at++)if(Q[at]===3&&Q[at+1]>=3&&Q[at+1]<=6&&Q[at+2]===3&&Q[at+3]===3){let W=new DataView(Q.buffer,Q.byteOffset+at+20,8).getFloat64(0,!0);return Ce(W)?W:null}return null},x=(j,Q,at,W)=>{let q=Q.flat();if(!q.length)return 0;let N=new Set;Q.forEach(mt=>mt.forEach((kt,wt)=>{let Tt=mt[(wt+1)%mt.length];Math.hypot(Tt[0]-kt[0],Tt[1]-kt[1])>3&&N.add(Math.round((Math.atan2(Tt[1]-kt[1],Tt[0]-kt[0])*180/Math.PI%180+180)%180*1e3)/1e3)}));let xt=null;return N.forEach(mt=>[mt,(mt+90)%180].forEach(kt=>{let wt=kt*Math.PI/180,Tt=[Math.cos(wt),Math.sin(wt)],Ct=[-Tt[1],Tt[0]],B=0;for(let R of q){let ct=(R[0]-j[0])*Tt[0]+(R[1]-j[1])*Tt[1],_t=(R[0]-j[0])*Ct[0]+(R[1]-j[1])*Ct[1];if(Math.abs(ct)>W/2+.6||Math.abs(_t)>at/2+.6)return;(Math.abs(Math.abs(ct)-W/2)<.6||Math.abs(Math.abs(_t)-at/2)<.6)&&B++}(!xt||B>xt[1])&&(xt=[kt,B])})),xt?xt[0]:0};Object.values(h).forEach(j=>{j.ang=p(j)});let g=f.map(([j,Q],at)=>{let W=c[at]||null,q=j===Q.pos;return{type:Q.name,w:Q.w,l:Q.l,pg:Q.pg,at:W,a:W?q&&Q.ang!=null?Q.ang:x(W,d[at]||[],Q.w,Q.l):0}}),m=_n.decode(n),_=(m.match(/(\d{1,2},\d{1,2})°/)||[])[1]||"",y=(m.match(/\x02\x05(GL\d\d[hc])/)||m.match(/\x02\x03(C\d\d)/)||[])[1]||"",v=[...new Set(m.match(/Řezivo \d+/g)||[])],A=o.flatMap(j=>j.poly.map(Q=>Q[0])),k=o.flatMap(j=>j.poly.map(Q=>Q[1])),C=Math.min(Math.max(...k),...o.filter(j=>{let Q=Math.abs(j.c[2]-j.c[0]);return Q>1&&Math.abs(j.c[3]-j.c[1])<.035*Q}).map(j=>Math.min(...j.poly.map(Q=>Q[1])))),D=[Math.min(...A),Math.min(...k),Math.max(...A),Math.max(...k)],w=o.filter(j=>Math.abs(j.c[3]-j.c[1])<.035*Math.abs(j.c[2]-j.c[0])&&Math.min(j.c[1],j.c[3])<C+200),M=w.length?[Math.min(...w.flatMap(j=>[j.c[0],j.c[2]])),Math.max(...w.flatMap(j=>[j.c[0],j.c[2]]))]:[D[0],D[2]],S=+(_||"0").replace(",","."),I=(()=>{let j=o.filter(W=>Math.abs(W.c[2]-W.c[0])>.1*Math.abs(W.c[3]-W.c[1])).flatMap(W=>W.poly).slice().sort((W,q)=>W[0]-q[0]||W[1]-q[1]),Q=(W,q,N)=>(q[0]-W[0])*(N[1]-W[1])-(q[1]-W[1])*(N[0]-W[0]),at=[];return j.slice().reverse().forEach(W=>{for(;at.length>=2&&Q(at[at.length-2],at[at.length-1],W)<=0;)at.pop();at.push(W)}),at})(),L=j=>I.some((Q,at)=>{if(at===I.length-1)return!1;let W=I[at+1],q=[W[0]-Q[0],W[1]-Q[1]],N=q[0]*q[0]+q[1]*q[1]||1e-9,xt=Math.max(0,Math.min(1,((j[0]-Q[0])*q[0]+(j[1]-Q[1])*q[1])/N));return Math.hypot(j[0]-Q[0]-q[0]*xt,j[1]-Q[1]-q[1]*xt)<3}),Z=j=>{let Q=j.poly;for(let at=0;at<Q.length;at++){let W=Q[at],q=Q[(at+1)%Q.length];if(Math.hypot(q[0]-W[0],q[1]-W[1])>150&&L(W)&&L(q))return!0}return!1},U=j=>Math.abs(j.c[2]-j.c[0])<.1*Math.abs(j.c[3]-j.c[1]),T=(j,Q)=>{let at=-1/0;for(let W=0;W<j.length;W++){let q=j[W],N=j[(W+1)%j.length];(q[0]-Q)*(N[0]-Q)>0||q[0]===N[0]||(at=Math.max(at,q[1]+(N[1]-q[1])*(Q-q[0])/(N[0]-q[0])))}return at},V=j=>{let Q=j.poly.map(xt=>xt[0]),at=Math.min(...Q),W=Math.max(...Q),q=0,N=0;for(let xt=1;xt<6;xt++){let mt=at+(W-at)*xt/6,kt=T(j.poly,mt);isFinite(kt)&&(N++,o.some(wt=>wt!==j&&!U(wt)&&T(wt.poly,mt)>kt+5)||q++)}return N&&q>=N*.6};o.forEach(j=>{let Q=j.c,at=Q[2]-Q[0],W=Q[3]-Q[1],q=Math.hypot(at,W)||1,N=[at/q,W/q];if(!j.real){let Tt=j.poly.map(Ct=>Ct[0]*N[0]+Ct[1]*N[1]);j.len=Math.max(...Tt)-Math.min(...Tt)}let xt=Math.abs(Math.atan2(W,at)*180/Math.PI)%180,mt=Math.min(xt,180-xt),kt=Math.min(Q[1],Q[3]),wt=Math.max(Q[1],Q[3]);mt>85?j.kind=Math.min(Math.abs(Q[0]-M[0]),Math.abs(Q[0]-M[1]))<220?"Koncov\xE1 vertik\xE1la":"Svislica":mt<2&&kt<C+200?j.kind="Doln\xFD p\xE1s":S&&Math.abs(mt-S)<3||mt<2&&wt>D[3]-250||mt<75&&(Z(j)||V(j))?j.kind="Horn\xFD p\xE1s":j.kind="Diagon\xE1la"});{let j=0,Q=0,at=0;o.slice().sort((W,q)=>Math.min(W.c[0],W.c[2])-Math.min(q.c[0],q.c[2])).forEach(W=>{W.label=W.kind==="Horn\xFD p\xE1s"?"O"+ ++j:W.kind==="Doln\xFD p\xE1s"?"U"+ ++Q:String(++at)})}let X={},K={};t.forEach(j=>{if(j.type!=="RectangularMaterialProfile")return;let Q=[];for(let at=j.hend;at<j.next-7&&Q.length<2;at++){let W=e.getFloat64(at,!0);W>=20&&W<=400&&Number.isInteger(W*2)&&(Q.push(W),at+=7)}Q.length===2&&(X[Q[1]]=(X[Q[1]]||0)+1,K[Q[0]]=(K[Q[0]]||0)+1)});let ut=+Object.keys(X).sort((j,Q)=>X[Q]-X[j])[0]||45,st=Math.min(...Object.keys(X).map(Number)),et=st>=20&&ut>st+5?ut/st:1,vt=Math.abs(et-Math.round(et))<.02?Math.round(et):1,F=Object.keys(K).map(Number),J=o.length&&F.length&&o.every(j=>Math.abs(j.depth-ut)<1.5)&&F.every(j=>j>ut+5);if(J){let j=+Object.keys(K).sort((Q,at)=>K[at]-K[Q])[0];o.forEach(Q=>{Q.sd=j}),ut=j}if(g.some(j=>!j.at)){let j=[],Q=W=>{let q=W.c,N=Math.hypot(q[2]-q[0],q[3]-q[1])||1;return{a:[q[0],q[1]],b:[q[2],q[3]],u:[(q[2]-q[0])/N,(q[3]-q[1])/N]}};o.forEach((W,q)=>o.forEach((N,xt)=>{if(xt<=q||W.kind!==N.kind||!/pás/.test(W.kind||""))return;let mt=Q(W),kt=Q(N);if(!(Math.abs(mt.u[0]*kt.u[1]-mt.u[1]*kt.u[0])>.02))for(let wt of[mt.a,mt.b])for(let Tt of[kt.a,kt.b])Math.hypot(wt[0]-Tt[0],wt[1]-Tt[1])<30&&j.push({at:[(wt[0]+Tt[0])/2,(wt[1]+Tt[1])/2],a:(Math.atan2(mt.u[1],mt.u[0])*180/Math.PI%180+180)%180})})),j.sort((W,q)=>W.at[0]-q.at[0]);let at=0;g.forEach(W=>{!W.at&&at<j.length&&(W.at=j[at].at,W.a=j[at].a,W.guess=!0,at++)})}let it=0,tt=[];t.forEach((j,Q)=>{if(j.type!=="SiteCut")return;let at=t.slice(Q+1,Q+12).find(W=>W.type==="FrameOwnership");if(at)for(let W=at.hend;W<at.next-2;W++){if(n[W]!==5)continue;let q=n[W+1];if(q<3||q>16||W+2+16*q>at.next)continue;let N=[];for(let xt=0;xt<q;xt++){let mt=e.getFloat64(W+2+16*xt,!0),kt=e.getFloat64(W+10+16*xt,!0);if(!Ce(mt)||!Ce(kt)||Math.abs(mt)>3e4||Math.abs(kt)>3e4){N.length=0;break}N.push([Math.round(mt*10)/10,Math.round(kt*10)/10])}if(N.length===q){tt.push(N);break}}});let bt=t.some(j=>j.type==="BracingFrameWebPattern");return{name:r,members:o,plates:g,runner:it,brace:bt,site:tt.length?tt:void 0,th:ut,ply:vt>1&&!J?vt:void 0,pitch:_.replace(",","."),mat:y,nMembers:v.length||o.length,box:[Math.min(...A),Math.min(...k),Math.max(...A),Math.max(...k)]}}function iv(n){let t=(a,l)=>{let u=[(a[0][0]+a[1][0])/2,(a[0][1]+a[1][1])/2],h=[(l[0][0]+l[1][0])/2,(l[0][1]+l[1][1])/2],f=[h[0]-u[0],h[1]-u[1]],c=x=>Math.sign((x[0]-u[0])*f[1]-(x[1]-u[1])*f[0]),[d,p]=c(l[0])===c(a[0])?[l[0],l[1]]:[l[1],l[0]];return[a[0],a[1],p,d]},e=(a,l,u)=>{let h=1/0;return u.forEach(f=>f.forEach((c,d)=>{let p=f[(d+1)%f.length],x=p[0]-c[0],g=p[1]-c[1],m=l[0]*g-l[1]*x;if(Math.abs(m)<1e-9)return;let _=((c[0]-a[0])*g-(c[1]-a[1])*x)/m,y=((c[0]-a[0])*l[1]-(c[1]-a[1])*l[0])/m;_>15&&y>=-1e-6&&y<=1.000001&&_<h&&(h=_)})),h},i=n.filter(a=>a.e[0]&&a.e[1]).map(a=>({id:a.id,poly:t(a.e[0],a.e[1])})),s=i.flatMap(a=>a.poly),r=s.length?s.reduce((a,l)=>a+l[0],0)/s.length:0,o=s.length?s.reduce((a,l)=>a+l[1],0)/s.length:0;for(let a=0;a<3;a++)n.forEach(l=>{if(i.some(y=>y.id===l.id))return;let u=l.e[0]||l.e[1];if(!u)return;let h=[(u[0][0]+u[1][0])/2,(u[0][1]+u[1][1])/2],f=Math.hypot(u[1][0]-u[0][0],u[1][1]-u[0][1]),c=[-(u[1][1]-u[0][1])/f,(u[1][0]-u[0][0])/f],d=i.map(y=>y.poly),p=e(h,c,d),x=e(h,[-c[0],-c[1]],d),g=null,m=1/0;if(p<1/0&&x<1/0?[g,m]=(r-h[0])*c[0]+(o-h[1])*c[1]>=0?[c,p]:[[-c[0],-c[1]],x]:p<1/0?[g,m]=[c,p]:x<1/0&&([g,m]=[[-c[0],-c[1]],x]),!g||m>3e4)return;{let y=(A,k)=>Math.hypot(A[0]-k[0],A[1]-k[1])<3,v=i.find(A=>u.every(k=>A.poly.some(C=>y(k,C))));if(v){let A=0,k=0;v.poly.forEach((S,I)=>{let L=v.poly[(I+1)%v.poly.length],Z=Math.hypot(L[0]-S[0],L[1]-S[1]);Z>k&&(k=Z,A=I)});let C=v.poly[A],D=v.poly[(A+1)%v.poly.length],w=[(D[0]-C[0])/k,(D[1]-C[1])/k],M=Math.abs(c[0]*w[0]+c[1]*w[1]);if(M>.2&&M<.98){let S=[-w[1],w[0]];S[0]*g[0]+S[1]*g[1]<0&&(S=[-S[0],-S[1]]);let I=e(h,S,d.filter(L=>L!==v.poly));if(I<3e4){let L=T=>T[0]*S[0]+T[1]*S[1],Z=L(h)+I,U=u.map(T=>[T[0]+S[0]*(Z-L(T)),T[1]+S[1]*(Z-L(T))]);i.push({id:l.id,poly:[u[0],u[1],U[1],U[0]],est:!0});return}}}}{let y=(l.tg||[]).find(A=>A!=null&&A!==l.id),v=y!=null?i.find(A=>A.id===y):null;if(v){let A=e(h,c,[v.poly]),k=e(h,[-c[0],-c[1]],[v.poly]);(A<3e4||k<3e4)&&([g,m]=A<=k?[c,A]:[[-c[0],-c[1]],k])}}let _=u.map(y=>[y[0]+g[0]*m,y[1]+g[1]*m]);i.push({id:l.id,poly:t(u,_),est:!0})});return i.map(a=>{let l=n.find(f=>f.id===a.id)||{},u={poly:a.poly,est:!!a.est,sup:!!l.sup,zb:l.zb,zt:l.zt},h=l.prof;if(h){let f=(l.zt||0)+h.base;if(!h.P.length)u.zt=f;else{let c=l.r||[],d=a.poly,p=[d.reduce((_,y)=>_+y[0],0)/d.length,d.reduce((_,y)=>_+y[1],0)/d.length],x=c[0],g=c[1];if(!x||!g){let _=x||g,y=0,v=0;d.forEach((L,Z)=>{let U=d[(Z+1)%d.length],T=Math.hypot(U[0]-L[0],U[1]-L[1]);T>v&&(v=T,y=Z)});let A=[(d[(y+1)%d.length][0]-d[y][0])/v,(d[(y+1)%d.length][1]-d[y][1])/v],k=d.map(L=>(L[0]-_[0])*A[0]+(L[1]-_[1])*A[1]),C=Math.abs(Math.min(...k))>Math.abs(Math.max(...k))?-1:1,D=C<0?Math.min(...k):Math.max(...k),w=[_[0]+A[0]*D,_[1]+A[1]*D],M=(L,Z,U)=>{let T=U[0]-Z[0],V=U[1]-Z[1],X=T*T+V*V||1,K=Math.max(0,Math.min(1,((L[0]-Z[0])*T+(L[1]-Z[1])*V)/X));return Math.hypot(L[0]-Z[0]-T*K,L[1]-Z[1]-V*K)},S=(l.tg||[])[x?1:0];if(S==null){let L=i.find(Z=>Z.id!==a.id&&Z.poly.some((U,T)=>M(w,U,Z.poly[(T+1)%Z.poly.length])<5));L&&(S=L.id)}let I=S!=null?n.find(L=>L.id===S):null;if(I&&I.r&&I.r[0]&&I.r[1]){let L=I.r[0],Z=[I.r[1][0]-L[0],I.r[1][1]-L[1]],U=A[0]*Z[1]-A[1]*Z[0];if(Math.abs(U)>1e-9){let T=((L[0]-_[0])*Z[1]-(L[1]-_[1])*Z[0])/U;Math.abs(T-D)<1e3&&(w=[_[0]+A[0]*T,_[1]+A[1]*T])}}x?g=w:(x=w,g=_)}let m=Math.hypot(g[0]-x[0],g[1]-x[1]);if(m>1){let _=[(g[0]-x[0])/m,(g[1]-x[1])/m];u.tp=h.P.map(([y,v])=>[x[0]+_[0]*y,x[1]+_[1]*y,f+v]),u.zt=Math.max(...u.tp.map(y=>y[2]))}else u.zt=f+Math.max(...h.P.map(_=>_[1]))}}return l.lay&&(u.pl=l.lay.pw>1?Math.round(l.lay.pw):0,u.ph=l.lay.ph,u.gap=l.lay.gap),u})}var Rd=(n,t)=>{let e=n[0]-t[0],i=n[1]-t[1],s=Math.hypot(e,i)||1;return[e/s,i/s]};function sv(n){let{objs:t,dv:e}=Cd(n),i=new Map(t.map(T=>[T.id,T])),s=(T,V)=>{let X=[];for(let K=T.hend;K<T.next-16;K++)if(n[K]===3){let ut=ni(e,n,K+1,2);if(ut&&(Math.abs(ut[0])>.5||Math.abs(ut[1])>.5)&&(X.push(ut),K+=16,X.length>=V))break}return X},r=new Map;t.filter(T=>T.type==="Ridge").forEach(T=>{let V=s(T,2);if(V.length===2&&Math.hypot(V[1][0]-V[0][0],V[1][1]-V[0][1])>1){let X=V.map(K=>K.map(ut=>Math.round(ut)).join(",")).sort().join("|");r.set(X,V)}});let o=[...r.values()].flat(),a=o.length?[Math.min(...o.map(T=>T[0])),Math.min(...o.map(T=>T[1])),Math.max(...o.map(T=>T[0])),Math.max(...o.map(T=>T[1]))]:[-1e5,-1e5,1e5,1e5],l=T=>T[0]>=a[0]-20&&T[0]<=a[2]+20&&T[1]>=a[1]-20&&T[1]<=a[3]+20&&!(Math.abs(T[0])<5&&Math.abs(T[1])<20),u=T=>{let V=T.hend,X=n[V+1],K=_n.decode(n.subarray(V+2,V+2+X));V+=2+X;let ut="";if(n[V]===2){let vt=n[V+1];ut=_n.decode(n.subarray(V+2,V+2+vt)),V+=2+vt}else V+=2;let st=e.getInt32(V,!0),et=e.getInt32(V+4,!0);return K+(st>1&&st<6?String(et).padStart(st,"0"):et)+ut},h=new Map,f=new Map;t.forEach((T,V)=>{if(T.type!=="FrameProxy")return;let X=[];for(let K=V+1;K<V+8&&K<t.length;K++)if(t[K].type==="EndJointStyle"&&X.push(n[t[K].hend]),t[K].type==="TrussMark"){let ut=u(t[K]);h.set(T.id,ut),X.length===2&&f.set(ut,X.map(st=>st===0));break}});let c=new Map,d=t.map((T,V)=>[T,V]).filter(([T])=>T.type==="LayoutFrameEndpoint"&&n[T.hend]===1),p=T=>n.subarray(T.hend,T.next),x=(T,V)=>{let X=new DataView(T.buffer,T.byteOffset+V+1,16),K=[X.getFloat64(0,!0),X.getFloat64(8,!0)];return Ce(K[0])&&Ce(K[1])?K:null},g=T=>{if(!T||T.type!=="Point2DList")return null;let V=p(T);if(V[0]!==5||V[1]!==2||V.length<34)return null;let X=x(V,1),K=x(V,17);return X&&K?[X,K]:null};d.forEach(([T,V])=>{let X=e.getInt32(T.hend+1,!0),K=n[T.hend+5],ut=i.get(X);if(!ut||ut.type!=="LayoutFrame"||K>1)return;let st=p(T),et={kind:null,P:null,C:null,host:null};st.length>=28&&st[6]===1&&st[11]===3&&(et.kind="pt",et.P=x(st,11),et.C=g(t[V+1]));let vt=t[V+1],F=vt?vt.type:"";if(F==="LayoutFrameRoofLink"){et.kind=et.kind||"roof";for(let it=V+2;it<V+5&&it<t.length;it++)if(t[it].type==="SurfaceLinkData"){let tt=p(t[it]);tt.length>=17&&tt[tt.length-17]===3&&(et.P=et.P||x(tt,tt.length-17)),et.C=et.C||g(t[it+1]);break}}else if(F==="LayoutFrameSideLink"){et.kind=et.kind||"side";let it=t[V+2];if(it&&it.type==="EntityNotifications"){let tt=p(it);tt.length>=31&&tt[8]===1&&tt[14]===3?(et.host=e.getInt32(it.hend+9,!0),et.side=tt[13],et.P=et.P||x(tt,14),et.C=et.C||g(t[V+3])):t[V+3]&&t[V+3].type==="LayoutFrame"&&(et.host=t[V+3].id,et.inline=!0)}}else if(F==="LayoutFrameEndLink"){et.kind=et.kind||"end";for(let it=V+2;it<V+5&&it<t.length&&t[it].type!=="LayoutFrameEndpoint";it++)if(t[it].type==="Point2DList"){et.C=et.C||g(t[it]);break}}if(!et.P&&/Link$/.test(F)){let it=t[V+2];if(it&&it.type==="EntityNotifications"){let tt=p(it);tt.length>=25&&tt[8]===3&&(et.P=x(tt,8))}}if(et.C&&(et.P=[(et.C[0][0]+et.C[1][0])/2,(et.C[0][1]+et.C[1][1])/2]),!et.P&&!et.host){let it=(d.find(([tt])=>tt.pos>T.pos)||[{pos:T.pos+3e3}])[0].pos;for(let tt=V+1;tt<V+7&&tt<t.length&&t[tt].pos<it;tt++){let bt=g(t[tt]);if(bt&&l([(bt[0][0]+bt[1][0])/2,(bt[0][1]+bt[1][1])/2])){et.C=bt,et.P=[(bt[0][0]+bt[1][0])/2,(bt[0][1]+bt[1][1])/2],et.fb=!0;break}}if(!et.P){for(let tt=T.hend;tt<it-17;tt++)if(n[tt]===3){let bt=ni(e,n,tt+1,2);if(bt&&l(bt)){et.P=bt,et.fb=!0;break}}}}let J=c.get(X)||{id:X,ends:[],e:[],rel:[],w:45};J.e[K]=et,et.P&&(J.ends[K]=et.P,J.rel[K]=!et.fb,et.fb&&(J.fb=!0)),c.set(X,J)});let m=[],_=t.map(T=>T.pos),y=new Set(["FrameEuroCodeProperties","WallPanelLayerDataCollection","CassetteProxy","FrameProxy","TrussMark"]);d.forEach(([T])=>{let V=e.getInt32(T.hend+1,!0);c.has(V)&&n[T.hend+5]===1&&m.push([T.pos,"E",V])});{let T=Id(n,e,t,new Set(h.keys()),y);h.forEach((V,X)=>{m.push([i.get(X).pos,"P",V]),T.get(X).forEach(K=>m.push([K,"P",V]))})}m.sort((T,V)=>T[0]-V[0]);{let T=t.filter(K=>K.type==="CeilingLevel"&&n[K.hend]===1).map(K=>[K.pos,e.getInt32(K.hend+1,!0)]).filter(([,K])=>c.has(K)),V=T.map(K=>K[0]),X=m.filter(K=>K[1]==="P");X.forEach((K,ut)=>{let st=ev(V,K[0])+1;if(st>=T.length)return;let et=ut+1<X.length?X[ut+1][0]:1/0;if(T[st][0]>et)return;let vt=c.get(T[st][1]);vt&&!vt.tm&&(vt.tm=K[2],K.used=!0)})}let v=[];m.forEach(T=>{let[,V,X]=T;if(V==="E")c.get(X).tm||v.push(X);else if(!T.used&&v.length){let K=c.get(v.pop());K&&!K.tm&&(K.tm=X)}}),t.forEach((T,V)=>{if(T.type!=="InsertionPoint"||n[T.hend]!==1)return;let X=c.get(e.getInt32(T.hend+1,!0));if(X)for(let K=V+1;K<V+4&&K<t.length;K++){let ut=t[K],st=ut.hend;if(ut.type==="BracingRafterOrigin"&&ut.next-st>=21){let et=e.getFloat64(st+5,!0),vt=e.getFloat64(st+13,!0);Ce(et)&&Ce(vt)&&(X.bro=[et,vt],Math.abs(vt-et)>.5&&(X.zr=[et,vt]))}if(ut.type==="LockedOriginPoint"&&n[st]===3){let et=ni(e,n,st+1,3);if(et&&(X.lp=et),et&&Math.abs(et[2])>.05&&(X.zo=et),et&&n[st+25]===3){let vt=ni(e,n,st+26,2),F=ni(e,n,st+42,2);vt&&F&&Math.hypot(F[0]-vt[0],F[1]-vt[1])>50&&(X.lop=[vt,F])}break}}});let A=T=>{let V=Rd(T.ends[1],T.ends[0]);for(let X of T.e)if(X&&X.C){let K=Math.abs((X.C[1][0]-X.C[0][0])*V[1]-(X.C[1][1]-X.C[0][1])*V[0]);if(K>39&&K<400)return Math.round(K*2)/2}return 0};c.forEach(T=>{if(T.ends[0]&&T.ends[1]){let V=A(T);V&&(T.w=V,T.wc=!0)}}),c.forEach(T=>{if(!T.lop)return;let V=Rd(T.lop[1],T.lop[0]),X=[-V[1],V[0]],K=(vt,F)=>[(vt[0]-F[0])*X[0]+(vt[1]-F[1])*X[1],(vt[0]-F[0])*V[0]+(vt[1]-F[1])*V[1]],ut=[0,1].filter(vt=>T.e[vt]&&T.e[vt].P&&!T.e[vt].fb&&/^(roof|pt|side)$/.test(T.e[vt].kind)).map(vt=>K(T.e[vt].P,T.lop[vt])),st=ut.length&&ut.every(([vt,F])=>Math.abs(F)<.5&&Math.abs(vt)<T.w/2+.5&&Math.abs(vt-ut[0][0])<.5)?ut[0][0]:0,et=T.lop.map(vt=>[vt[0]+X[0]*st,vt[1]+X[1]*st]);[0,1].forEach(vt=>{let F=T.ends[vt],J=et[vt];if(F&&Math.hypot(F[0]-J[0],F[1]-J[1])<.5){T.e[vt]&&(T.e[vt].fb=!1);return}T.ends[vt]=J,T.rel[vt]=!0,T.e[vt]?(T.e[vt].C0=T.e[vt].C,T.e[vt].C=null,T.e[vt].fb=!1):T.e[vt]={kind:"lop"},T.lopfix=!0}),T.e.every(vt=>!vt||!vt.fb)&&(T.fb=!1)});let k=T=>{let V=i.get(T);if(!V)return"";let X=_n.decode(n.subarray(V.hend,V.hend+120)),K=/R[áa]m P[ůu]dorysu \d+/.exec(X);return K?K[0]:""},C=[...c.values()].map(T=>({...T,name:k(T.id),sq:f.get(T.tm)})),D=new Map;t.forEach((T,V)=>{if(T.type!=="WallEndpoint"||n[T.hend]!==1)return;let X=e.getInt32(T.hend+1,!0),K=n[T.hend+5],ut=i.get(X);if(!ut||ut.type!=="Wall2D"||K>1)return;let st=D.get(X)||{id:X,e:[]};D.set(X,st),t[V+1]&&t[V+1].type==="WallSideLink"&&((st.sl=st.sl||[])[K]=t[V+1].id);let et=F=>{let J=e.getFloat64(F,!0),it=e.getFloat64(F+8,!0),tt=e.getFloat64(F+16,!0),bt=e.getFloat64(F+24,!0);Ce(J)&&Ce(it)&&((st.r=st.r||[])[K]=[J,it]),Ce(tt)&&tt<0&&tt>-2e4&&(st.zb=st.zb==null?tt:Math.min(st.zb,tt)),Ce(bt)&&Math.abs(bt)<3e4&&(st.zt=st.zt==null?bt:Math.max(st.zt,bt))};if(T.next-T.hend>=44&&n[T.hend+11]===3)et(T.hend+12);else for(let F=V+1;F<V+4&&F<t.length;F++){let J=t[F];if(J.type==="EntityNotifications"&&J.next-J.hend>=41&&n[J.hend+8]===3){et(J.hend+9);break}}let vt=0;for(let F=V+1;F<V+12&&F<t.length;F++){let J=t[F].type;if(J==="WallEndpoint"||J==="Wall2D"||J==="WallDescription")break;if(J!=="Point2DList")continue;let it=t[F].hend;if(n[it]===5&&n[it+1]===2){let tt=[ni(e,n,it+2,2),ni(e,n,it+18,2)],bt=tt[0]&&tt[1]?Math.hypot(tt[1][0]-tt[0][0],tt[1][1]-tt[0][1]):0;bt>20&&bt>vt+.5&&(vt=bt,st.e[K]=tt)}}});{let T=null,V=null,X=null,K=null,ut=new Map;t.forEach(st=>{if(st.type==="WallDescription"){X=K=st.id;return}if(st.type==="Appearance3D"||st.type==="StandardTexture"){for(let et=st.hend;et<st.next-4;et++)if(n[et]===1){let vt=e.getInt32(et+1,!0),F=i.get(vt);if(F&&F.type==="WallDescription"){K==null&&(X=vt);break}}}if((st.type==="WallProfile"||st.type==="EmptyWallProfile")&&n[st.hend]===5){let et=n[st.hend+1];if(st.next-st.hend!==11+16*et)return;let vt=[];for(let J=0;J<et;J++){let it=e.getFloat64(st.hend+2+16*J,!0),tt=e.getFloat64(st.hend+10+16*J,!0);if(!Ce(it)||!Ce(tt))return;vt.push([it,tt])}let F=e.getFloat64(st.hend+3+16*et,!0);Ce(F)&&(T={P:vt,base:F});return}if(st.type==="WallLayer"&&st.next-st.hend>=41){let et=it=>e.getFloat64(st.hend+it,!0),vt=et(9),F=et(17),J=et(33);if([vt,F,J].every(it=>Ce(it)&&it>=0&&it<1e3)){let it={pw:vt,ph:vt>1?F:0,gap:J};K!=null&&!ut.has(K)&&ut.set(K,it),(!V||vt>1&&!(V.pw>1))&&(V=it)}return}if(st.type==="WallPanelOpeningLabels"){for(let et=0;et<Math.min(12,st.next-st.hend-4);et++)if(n[st.hend+et]===1){let vt=D.get(e.getInt32(st.hend+et+1,!0));if(vt){T&&(vt.prof=T);let F=V||(X!=null?ut.get(X):null);F&&(vt.lay=F),T=V=X=K=null;break}}}})}{let T=new Map;t.forEach((V,X)=>{if(V.type!=="EntityNotifications"||X<1||t[X-1].type!=="WallSideLink"||V.next-V.hend<19||n[V.hend+8]!==1||n[V.hend+14]!==1)return;let K=e.getInt32(V.hend+9,!0),ut=e.getInt32(V.hend+15,!0);D.has(K)&&T.set(ut,K)}),D.forEach(V=>{V.sl&&(V.tg=V.sl.map(X=>X!=null?T.get(X):void 0))})}let w=new Set,M=new Set(D.keys());t.forEach(T=>{if(T.type==="WallLoadTransferArrow"){for(let V=T.hend;V<T.next-4;V++)if(n[V]===1){let X=e.getInt32(V+1,!0);M.has(X)&&w.add(X)}}});let S=145;for(let T of t){if(T.type!=="WallLayer"&&T.type!=="WallDescription"&&T.type!=="EntityName")continue;let V=/(\d{2,3})_(\d{2,3})/.exec(_n.decode(n.subarray(T.hend,Math.min(T.next,T.hend+80))));if(V){S=+V[2];break}}let I=iv([...D.values()].map(T=>({...T,sup:w.has(T.id)}))).map(T=>({...T,pw:S})),L=T=>t.filter(V=>V.type===T).length,Z=[];t.forEach((T,V)=>{if(T.type!=="LayoutBrace")return;let X=[],K=null;for(let ut=V+1;ut<V+30&&ut<t.length;ut++){let st=t[ut];if(st.type==="LayoutBrace")break;if(st.type==="EntityNotifications"&&t[ut-1].type==="LinearExtrusionEndLink"&&n[st.hend+8]===3){let et=ni(e,n,st.hend+9,3);et&&X.push(et)}if(st.type==="LinearExtrusionRectangularProfile"&&!K&&st.next-st.hend>=49){let et=e.getFloat64(st.hend+33,!0),vt=e.getFloat64(st.hend+41,!0),F=e.getFloat64(st.hend,!0);et>=5&&et<=500&&vt>=5&&vt<=500&&(K=[et,vt,Ce(F)&&Math.abs(F)<=360?F:0])}}X.length===2&&Math.hypot(X[1][0]-X[0][0],X[1][1]-X[0][1],X[1][2]-X[0][2])>100&&Z.push({a:X[0],b:X[1],w:K?K[0]:30,h:K?K[1]:80,r:K?K[2]:0})});let U=[];return t.forEach((T,V)=>{if(T.type!=="Polygon2D"||V<1||t[V-1].type!=="PolyArea2D"||n[T.hend]!==5)return;let X=n[T.hend+1];if(X<3||T.next-T.hend<2+16*X)return;let K=[];for(let st=0;st<X;st++){let et=e.getFloat64(T.hend+2+16*st,!0),vt=e.getFloat64(T.hend+10+16*st,!0);if(!Ce(et)||!Ce(vt)||Math.abs(et)>1e6||Math.abs(vt)>1e6)return;K.push([et,vt])}Math.abs(K.reduce((st,et,vt)=>{let F=K[(vt+1)%X];return st+et[0]*F[1]-F[0]*et[1]},0))/2>2e5&&U.push(K)}),{edges:[...r.values()],rb:a,frames:C,walls:I,braces:Z,rfaces:U,counts:{walls:L("Wall2D"),roofs:L("RoofSurfacePrimary"),wallPlates:L("WallPlate"),faceFix:L("FrameFaceFix"),topMount:L("FrameTopMount"),braces:L("LayoutBrace"),nailed:L("FrameNailed")}}}var Se={sub:(n,t)=>[n[0]-t[0],n[1]-t[1]],add:(n,t)=>[n[0]+t[0],n[1]+t[1]],mul:(n,t)=>[n[0]*t,n[1]*t],dot:(n,t)=>n[0]*t[0]+n[1]*t[1],norm:n=>{let t=Math.hypot(n[0],n[1])||1;return[n[0]/t,n[1]/t]},rot:(n,t)=>[n[0]*Math.cos(t)-n[1]*Math.sin(t),n[0]*Math.sin(t)+n[1]*Math.cos(t)]};function $c(n,t,e,i){let s=Se.sub(i,e),r=t[0]*s[1]-t[1]*s[0];return Math.abs(r)<1e-12?null:[((e[0]-n[0])*s[1]-(e[1]-n[1])*s[0])/r,((e[0]-n[0])*t[1]-(e[1]-n[1])*t[0])/r]}function rv(n,t){let e=Object.fromEntries(t.map(a=>[a.mark,a])),i=new Map(n.frames.map(a=>[a.id,a])),s=a=>a.wc?a.w:e[a.tm]&&e[a.tm].th||a.w||45,r=n.edges,o=(a,l,u)=>{let h=a.e&&a.e[l];if(!h||!h.host)return null;let f=i.get(h.host);if(!f||!f.ends[0]||!f.ends[1])return null;let c=Se.norm(Se.sub(f.ends[1],f.ends[0])),d=[-c[1],c[0]],p=Se.dot(Se.sub(u,f.ends[0]),d)<0?-1:1;return[Se.add(f.ends[0],Se.mul(d,p*s(f)/2)),c]};for(let a=0;a<6;a++)n.frames.forEach(l=>{let u=e[l.tm];u&&[0,1].forEach(h=>{if(l.ends[h])return;let f=1-h,c=l.e[f]&&l.e[f].C;if(!l.ends[f]||!c)return;let d=Se.norm(Se.sub(c[1],c[0])),p=Math.hypot(c[1][0]-c[0][0],c[1][1]-c[0][1]),x=p>=s(l)?Math.asin(Math.min(1,s(l)/p)):Math.PI/2,g=o(l,h,l.ends[f]),m=null;for(let _ of[x,-x,Math.PI-x,Math.PI+x]){let y=Se.rot(d,_),v;if(g){let k=$c(l.ends[f],y,g[0],Se.add(g[0],g[1]));if(!k||k[0]<=0)continue;v=k[0]}else{if(l.e[h]&&l.e[h].host)continue;{let k=r.map(([C,D])=>$c(l.ends[f],y,C,D)).filter(C=>C&&C[0]>1&&C[1]>=-.001&&C[1]<=1.001).map(C=>C[0]);if(!k.length)continue;v=Math.min(...k)}}let A=Math.min(Math.abs(v-u.box[2]),Math.abs(v-(u.box[2]-u.box[0])));(!m||A<m[0])&&(m=[A,Se.add(l.ends[f],Se.mul(y,v))])}m&&m[0]<300&&(l.ends[h]=m[1],l.solved=!0)})});n.frames.forEach(a=>{if(!a.ends[0]||!a.ends[1])return;let l=Se.norm(Se.sub(a.ends[1],a.ends[0])),u=[-l[1],l[0]],h=s(a)/2;a.corn=[0,1].map(f=>{if(a.e[f]&&a.e[f].C)return a.e[f].C;let c=o(a,f,a.ends[1-f]);if(!c){let x=r.filter(([g,m])=>{let _=Se.norm(Se.sub(m,g));return Math.abs((a.ends[f][0]-g[0])*_[1]-(a.ends[f][1]-g[1])*_[0])<3&&Math.abs(_[0]*l[1]-_[1]*l[0])>.05});x.length===1&&(c=[x[0][0],Se.norm(Se.sub(x[0][1],x[0][0]))])}if(!c)return null;let d=x=>{let g=Se.add(a.ends[f],Se.mul(u,x*h)),m=$c(g,l,c[0],Se.add(c[0],c[1]));return m?Se.add(g,Se.mul(l,m[0])):null},p=[d(1),d(-1)];return p[0]&&p[1]?p:null})}),n.frames.forEach(a=>{(!a.ends[0]||!a.ends[1]||!a.tm||a.fb)&&(a.est=!0)})}async function Dd(n,t=()=>{}){let e=await Qy(n),i={};e["metadata.dat"]&&_n.decode(e["metadata.dat"]).replace(/^﻿/,"").split(/\r?\n/).forEach(h=>{let f=/^(\w+)=(.*)$/.exec(h);f&&!(f[1]in i)&&(i[f[1]]=f[2])});let s=e["_rels/.rels"]?_n.decode(e["_rels/.rels"]):"",r={};if(e["Materials.xml"]){let h=_n.decode(e["Materials.xml"]);for(let f of h.matchAll(/PlateGuid="([0-9a-f-]+)"[^>]*?PlateName="([^"]+)"/g))r[f[1]]=f[2]}let o=[],a=Object.keys(e).filter(h=>/^frames\/[^/]+\/\d+\.dat$/.test(h));for(let h=0;h<a.length;h++){t(`V\xE4zn\xEDk ${h+1} / ${a.length}`);let f=a[h],c=f.split("/")[1],d=e[f];Wc(d)&&(d=await qo(d,"deflate"));let p=nv(d);p.plates.forEach(g=>{g.gauge=r[g.pg]||""});{let g=e[f.replace(/\.dat$/,".results.dat")];try{g&&Wc(g)&&(g=await qo(g,"deflate"));let m=Td(g||null,d,p.members);p.res=m.calc?{calc:!0,m:m.members.map(_=>_.csi==null?null:{u:_.csi,seg:(_.segs||[]).map(y=>[y.c0,y.c1,y.csi])})}:{calc:!1}}catch{p.res={calc:!1,why:"V\xFDsledky v\xFDpo\u010Dtu sa nepodarilo pre\u010D\xEDta\u0165."}}}let x=new RegExp("Frame_"+c+"_Trussmark_(.*?)_Version").exec(s);p.mark=x?x[1]:p.name,p.guid=c,o.push(p)}{let h=o.flatMap(c=>c.members.filter(d=>d.kind==="Horn\xFD p\xE1s"&&d.depth>=80).map(d=>Math.round(d.depth))),f=h.sort((c,d)=>h.filter(p=>p===d).length-h.filter(p=>p===c).length)[0];f&&o.forEach(c=>c.members.forEach(d=>{d.kind==="Horn\xFD p\xE1s"&&d.depth<80&&!d.real&&(d.depth=f,d.est=!0)}))}t("P\xF4dorys\u2026");let l=e["data.dat"];Wc(l)&&(l=await qo(l,"deflate"));let u=sv(l);{let h=d=>String(d||"").replace(/(\D|^)0+(\d)/g,"$1$2"),f=new Set(o.map(d=>d.mark)),c=new Map(o.map(d=>[h(d.mark),d.mark]));u.frames.forEach(d=>{d.tm&&!f.has(d.tm)&&c.has(h(d.tm))&&(d.tm=c.get(h(d.tm)))})}rv(u,o);{let h=Object.fromEntries(o.map(f=>[f.mark,f]));u.frames.forEach(f=>{let c=h[f.tm];if(!c||!f.ends[0]||!f.ends[1]||f.zr||c.members.length<3)return;let d=c.box[2]-c.box[0],p=Math.hypot(f.ends[1][0]-f.ends[0][0],f.ends[1][1]-f.ends[0][1]);(p>1.5*d||p<.6*d)&&(f.est=!0,f.tmBad=!0)})}return globalThis.__pmrDebug&&globalThis.__pmrDebug(u),u.frames=u.frames.filter(h=>h.ends[0]&&h.ends[1]),{meta:i,frames:o,layout:u}}function ov(n){if(!n.zo||!n.ends[0]||!n.ends[1])return{};let t=Math.hypot(n.ends[1][0]-n.ends[0][0],n.ends[1][1]-n.ends[0][1])||1,e=Math.hypot(n.zo[0]-n.ends[1][0],n.zo[1]-n.ends[1][1])<Math.hypot(n.zo[0]-n.ends[0][0],n.zo[1]-n.ends[0][1]),i=n.zo[2],s=0;if(n.zr&&Math.abs(i-n.zr[0])>1&&Math.abs(i-n.zr[1])>1&&(i=n.zr[0]),n.zr){let r=(n.zr[1]-n.zr[0])/t*(e?-1:1);s=Math.atan(r),e&&(i=n.zo[2]-r*t)}return{z:Math.round(i*1e3)/1e3,tl:s?Math.round(s*1e6)/1e6:void 0,zb:!n.zr&&n.bro&&Math.abs(n.bro[0])>.5?Math.round(n.bro[0]*1e3)/1e3:void 0}}function zd(n){let t=i=>Math.round(i*10)/10,e=i=>Math.round(i*1e3)/1e3;return{meta:Object.fromEntries(["JobNo","TextValue0","TextValue1","Fabricator","Users","DesignCode","ProgramVersionName","LastSavedUTC","defaultTreatment"].map(i=>[i,n.meta[i]||""])),v:12,frames:n.frames.map(i=>({mark:i.mark,name:i.name,pitch:i.pitch,mat:i.mat,brace:i.brace||void 0,th:i.th&&i.th!==45?i.th:void 0,ply:i.ply||void 0,box:i.box.map(t),nd:i.members.some(s=>s.real)?void 0:!0,members:i.members.map(s=>({poly:s.poly.map(r=>r.map(t)),c:s.c.map(t),depth:t(s.depth),sd:s.sd||void 0,ly:s.ly||void 0,len:Math.round(s.len),kind:s.kind,label:s.label,est:s.est||void 0})),plates:i.plates.map(s=>({type:s.type,w:t(s.w),l:t(s.l),gauge:s.gauge||"",at:s.at&&s.at.map(e),a:Math.round((s.a||0)*1e3)/1e3})),runner:i.runner||void 0,site:i.site||void 0,res:i.res?i.res.calc?{calc:!0,m:i.res.m.map(s=>s&&{u:Math.round(s.u*1e4)/1e4,seg:s.seg.map(r=>[t(r[0]),t(r[1]),Math.round(r[2]*1e4)/1e4])})}:i.res:void 0})),layout:{rfaces:(n.layout.rfaces||[]).map(i=>i.map(s=>s.map(t))),braces:(n.layout.braces||[]).map(i=>({a:i.a.map(t),b:i.b.map(t),w:i.w,h:i.h,r:i.r||void 0})),edges:n.layout.edges.map(i=>i.map(s=>s.map(t))),walls:(n.layout.walls||[]).map(i=>({poly:i.poly.map(s=>s.map(t)),est:i.est||void 0,sup:i.sup||void 0,pw:i.pw||145,zb:i.zb!=null?t(i.zb):void 0,zt:i.zt?t(i.zt):void 0,tp:i.tp?i.tp.map(s=>s.map(t)):void 0,pl:i.pl!=null?i.pl:void 0,ph:i.ph?t(i.ph):void 0,gap:i.gap?t(i.gap):void 0})),rb:n.layout.rb,counts:n.layout.counts,frames:n.layout.frames.map(i=>({name:i.name,tm:i.tm,w:i.wc?t(i.w):void 0,lp:i.lp?i.lp.map(e):void 0,ends:i.ends.map(s=>s.map(e)),corn:(i.corn||[]).map(s=>s?s.map(r=>r.map(e)):null),est:i.est||void 0,tb:i.tmBad||void 0,sq:i.sq&&i.sq.some(Boolean)?i.sq:void 0,ek:(i.e||[]).map(s=>s?s.kind:null).join("/")||void 0,...ov(i)}))}}}var oe=(n,t)=>[n[0]-t[0],n[1]-t[1]],le=(n,t)=>n[0]*t[0]+n[1]*t[1],ii=n=>{let t=Math.hypot(n[0],n[1])||1;return[n[0]/t,n[1]/t]};function Ld(n){return n[0]*(n[4]*n[8]-n[5]*n[7])-n[1]*(n[3]*n[8]-n[5]*n[6])+n[2]*(n[3]*n[7]-n[4]*n[6])}function av(n,t,e){let i=[n[0],n[1],n[2],t[0],t[1],t[2],e[0],e[1],e[2]],s=Ld(i);if(Math.abs(s)<1e-12)return null;let r=[n[3],t[3],e[3]],o=[];for(let a=0;a<3;a++){let l=i.slice();for(let u=0;u<3;u++)l[u*3+a]=r[u];o.push(Ld(l)/s)}return o}function br(n){let t=[];for(let s=0;s<n.length;s++)for(let r=s+1;r<n.length;r++)for(let o=r+1;o<n.length;o++){let a=av(n[s],n[r],n[o]);if(!a)continue;let l=!0;for(let u of n)if(u[0]*a[0]+u[1]*a[1]+u[2]*a[2]>u[3]+1e-4){l=!1;break}l&&!t.some(u=>Math.abs(u[0]-a[0])<.001&&Math.abs(u[1]-a[1])<.001&&Math.abs(u[2]-a[2])<.001)&&t.push(a)}let i=[];return n.forEach(s=>{let r=t.map((f,c)=>[f,c]).filter(([f])=>Math.abs(s[0]*f[0]+s[1]*f[1]+s[2]*f[2]-s[3])<.001).map(([,f])=>f);if(r.length<3)return;let o=[0,1,2].map(f=>r.reduce((c,d)=>c+t[d][f],0)/r.length),a=[s[0],s[1],s[2]],l=Math.abs(a[0])<.9?[1,0,0]:[0,1,0],u=Yc($s(a,l)),h=$s(a,u);r.sort((f,c)=>{let d=t[f].map((x,g)=>x-o[g]),p=t[c].map((x,g)=>x-o[g]);return Math.atan2(de(d,h),de(d,u))-Math.atan2(de(p,h),de(p,u))}),i.push({n:a,idx:r})}),{V:t,F:i}}var $s=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],de=(n,t)=>n[0]*t[0]+n[1]*t[1]+n[2]*t[2],Yc=n=>{let t=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/t,n[1]/t,n[2]/t]},Fd=n=>{let t=0;for(let e=0;e<n.length;e++){let i=n[e],s=n[(e+1)%n.length],r=n[(e+2)%n.length],o=(s[0]-i[0])*(r[1]-s[1])-(s[1]-i[1])*(r[0]-s[0]);if(Math.abs(o)<1e-6)continue;let a=Math.sign(o);if(t&&a!==t)return!1;t=a}return!0};function si(n,t){let e=1/0,i=-1/0;for(let s of n){let r=s.poly;for(let o=0;o<r.length;o++){let a=r[o],l=r[(o+1)%r.length];for(let u of[t-25,t,t+25]){if((a[0]-u)*(l[0]-u)>0)continue;let h=Math.abs(l[0]-a[0])<1e-9?0:(u-a[0])/(l[0]-a[0]),f=a[1]+h*(l[1]-a[1]);e=Math.min(e,f,Math.abs(l[0]-a[0])<1e-9?l[1]:f),i=Math.max(i,f,Math.abs(l[0]-a[0])<1e-9?l[1]:f)}}}return e<=i?[e,i]:null}function Zc(n,t){let e=0;for(let r=0;r<n.length;r++){let o=n[r],a=n[(r+1)%n.length];e+=o[0]*a[1]-a[0]*o[1]}let i=e>0?1:-1,s=[];for(let r=0;r<n.length;r++){let o=n[r],a=n[(r+1)%n.length],l=oe(a,o),u=Math.hypot(l[0],l[1]);if(u<1e-6)continue;let h=[l[1]/u*i,-l[0]/u*i];s.push([h[0],h[1],0,h[0]*o[0]+h[1]*o[1]])}return s.push([0,0,1,t],[0,0,-1,t]),s}function Xc(n,t,e,i){let s=[le(oe(n,e.P0),e.u),le(oe(n,e.P0),e.n)],r=[le(t,e.u),le(t,e.n)],o=[r[1],-r[0]],a=o[0]*s[0]+o[1]*s[1];return o[0]*i[0]*e.c+o[1]*i[1]>a&&(o=[-o[0],-o[1]],a=-a),[o[0]*e.c,-o[0]*e.s,o[1],a]}var Kc=(n,t)=>{let e=t.th||45,i=Math.round((n.w||e)/e);return i>=2&&Math.abs(n.w-i*e)<3?i*e:e},Nd=(n,t)=>Math.max(1,Math.round(Kc(n,t)/(t.th||45))*(t.ply||1));function lv(n){let t=Object.fromEntries(n.frames.map(d=>[d.mark,d])),e=n.layout.edges||[],i=parseFloat(String((n.meta||{}).ProgramVersionName||"").replace(/^(\d{4})\.(\d).*/,"$1.$2"))||9999,s=n.layout.frames.map((d,p)=>{let x=t[d.tm];if(!x)return null;let g=d.tl||0,m=Math.hypot(d.ends[1][0]-d.ends[0][0],d.ends[1][1]-d.ends[0][1])>1?ii(oe(d.ends[1],d.ends[0])):[1,0],_=Z=>{let U=d.corn&&d.corn[Z];return U?Math.abs((U[1][0]-U[0][0])*m[0]+(U[1][1]-U[0][1])*m[1])/2:0},y=Math.hypot(d.ends[1][0]-d.ends[0][0],d.ends[1][1]-d.ends[0][1]),v=Math.cos(g),A=-(x.box[0]*v+_(0)),k=y-(x.box[2]*v-_(1)),C=(d.ek||"").split("/"),D=Math.abs(A-k)<1.5?A:x.box[0]<-.5&&y>x.box[2]*v+.5?C[0]==="roof"?A:C[1]==="roof"?k:C[0]?A:Math.min(-x.box[0]*v,k):0,w=d.lp&&(!g&&!x.brace||i>=2024)?le(oe(d.lp,d.ends[0]),m):null,M=w!=null&&Math.abs(le(oe(d.lp,d.ends[0]),[m[1],-m[0]]))<50&&w>-x.box[2]-100&&w<y+100&&Math.abs(w)>.5&&Math.abs(w-y)>.5,S=!M&&g&&!x.brace&&i>=2024&&w!=null&&Math.abs(w)<=.5&&Math.abs(le(oe(d.lp,d.ends[0]),[m[1],-m[0]]))<1,I=M?[d.ends[0][0]+w*m[0],d.ends[0][1]+w*m[1]]:S?d.ends[0].slice():[d.ends[0][0]+D*m[0],d.ends[0][1]+D*m[1]],L=d.ends[1];return{k:p,L:d,F:x,P0:I,P1:L,u:m,n:[m[1],-m[0]],len:le(oe(L,I),m),w2:Kc(d,x)/2,b0:x.box[0]*Math.cos(g),b2:x.box[2]*Math.cos(g),z:(d.z||0)+(g?Math.tan(g)*le(oe(I,d.ends[0]),m):0),flat:!g&&x.brace&&(d.z||0)>900&&x.box[3]-x.box[1]<x.box[2]-x.box[0],c:Math.cos(g),s:Math.sin(g),ply:Nd(d,x),t:Kc(d,x)/Nd(d,x)}}).filter(Boolean);globalThis.process&&process.env&&process.env.NOPAR||s.forEach(d=>{d.L.tl||s.forEach(p=>{if(p===d||p.L.tl||Math.abs(le(p.u,d.u))<.999)return;let x=le(oe(d.P0,p.P0),p.n),g=d.w2+p.w2;if(Math.abs(x)>g-1||Math.abs(x)<1)return;let m=le(oe(d.P0,p.P0),p.u)+d.b0*Math.sign(le(d.u,p.u)),_=le(oe(d.P0,p.P0),p.u)+d.b2*Math.sign(le(d.u,p.u));if(Math.min(Math.max(m,_),p.b2)-Math.max(Math.min(m,_),p.b0)<100)return;let y=[d.z+Math.min(0,d.F.box[1]),d.z+d.F.box[3]],v=[p.z+Math.min(0,p.F.box[1]),p.z+p.F.box[3]],A=D=>(D.L.ek||"").split("/").filter(w=>w&&w!=="end").length*100+D.F.members.length;if(d.F.members.length!==1||p.F.members.length<2||d.w2>40)return;let k=Math.sign(x),C=k*g-x;d.P0=[d.P0[0]+p.n[0]*C,d.P0[1]+p.n[1]*C],d.P1=[d.P1[0]+p.n[0]*C,d.P1[1]+p.n[1]*C]})});let r=(d,p,x)=>{let g=0,m=1,_=oe(p,d),y=0;x.forEach((v,A)=>{let k=x[(A+1)%x.length];y+=v[0]*k[1]-k[0]*v[1]});for(let v=0;v<x.length;v++){let A=x[v],k=x[(v+1)%x.length],C=oe(k,A),D=y>0?[C[1],-C[0]]:[-C[1],C[0]],w=le(D,_),M=le(D,oe(A,d));if(Math.abs(w)<1e-12){if(M<0)return 0;continue}let S=M/w;if(w<0?g=Math.max(g,S):m=Math.min(m,S),g>m)return 0}return(m-g)*Math.hypot(_[0],_[1])},o=(d,p,x,g)=>{let m=(_,y,v)=>(y[0]-_[0])*(v[1]-_[1])-(y[1]-_[1])*(v[0]-_[0]);return m(d,p,x)*m(d,p,g)<0&&m(x,g,d)*m(x,g,p)<0},a=e.flat(),l=a.length?[a.reduce((d,p)=>d+p[0],0)/a.length,a.reduce((d,p)=>d+p[1],0)/a.length]:[0,0];s.forEach(d=>{d.flat&&d.L.zb!=null&&(d.z=d.L.zb)}),s.forEach(d=>{if(!d.L.tl&&!d.flat)return;let p=d.F.box[3],x=v=>{let A=(k,C)=>[d.P0[0]+k*d.c*d.u[0]+C*v*d.n[0],d.P0[1]+k*d.c*d.u[1]+C*v*d.n[1]];return[A(d.F.box[0]+20,-5),A(d.F.box[2]-20,-5),A(d.F.box[2]-20,p+5),A(d.F.box[0]+20,p+5)]},g=-1;if(d.F.brace){let v=D=>{let w=x(D),M=0;return s.forEach(S=>{S===d||S.L.tl||S.flat||Math.abs(le(S.u,d.u))>.5||(M+=r(S.L.ends[0],S.L.ends[1],w))}),Math.round(M)},A=v(1),k=v(-1),C=[d.P0[0]+d.u[0]*d.len/2,d.P0[1]+d.u[1]*d.len/2];g=A!==k&&!d.flat?A>k?1:-1:(l[0]-C[0])*d.n[0]+(l[1]-C[1])*d.n[1]>0?1:-1}if(d.F.brace){let v=d.F.box[3]-d.F.box[1],A=(k,C,D)=>s.reduce((w,M)=>{if(M===d||D&&!M.F.brace||Math.abs(le(M.u,d.u))<.999)return w;let S=M.L.ends.filter(Boolean);if(S.length<2)return w;let I=le(oe(S[0],d.P0),d.n)*k,L=le(oe(S[0],d.P0),d.u),Z=le(oe(S[1],d.P0),d.u);return w+(Math.abs(I-C)<3&&Math.max(L,Z)>50&&Math.min(L,Z)<d.len-50?1:0)},0);for(let[k,C]of[[v+22.5,!1],[v,!0]]){let D=A(1,k,C),w=A(-1,k,C);if(D!==w){g=D>w?1:-1;break}}}let m=[d.u[0]*d.c,d.u[1]*d.c,d.s],_=[d.n[0]*g,d.n[1]*g,0],y=[m[1]*_[2]-m[2]*_[1],m[2]*_[0]-m[0]*_[2],m[0]*_[1]-m[1]*_[0]];y[2]<0&&(y=y.map(v=>-v)),d.lie={X:m,Y:_,N:y}});let u=(d,p,x)=>{let g=le(oe(d,p.P0),p.u),m=le(oe(d,p.P0),p.n);if(!(g>p.b0+x&&g<p.b2-x&&Math.abs(m)<p.w2-x))return!1;for(let _ of[0,1]){let y=p.L.corn&&p.L.corn[_];if(!y)continue;let v=ii(oe(y[1],y[0])),A=[-v[1],v[0]],k=p.L.ends[1-_],C=Math.sign(le(oe(k,y[0]),A));if(C&&le(oe(d,y[0]),A)*C<x)return!1}return!0},h=parseFloat(String((n.meta||{}).ProgramVersionName||"").replace(/^(\d{4})\.(\d).*/,"$1.$2"))||9999,f=h<2024.3,c=d=>e.some(([p,x])=>{if(Math.hypot(x[0]-p[0],x[1]-p[1])<1)return!1;let g=ii(oe(x,p));return d.every(m=>Math.abs((m[0]-p[0])*g[1]-(m[1]-p[1])*g[0])<3)});return s.map(d=>{let p=[(d.F.box[0]+d.F.box[2])/2,0],x=[];if(d.lie)return{k:d.k,tm:d.L.tm,P0:d.P0,u:d.u,n:d.n,w2:d.w2,z:d.z,c:1,s:0,ply:d.ply,lie:d.lie,members:cv(d,hv(d,s))};let g=[0,1].map(_=>f&&!!(d.L.corn&&d.L.corn[_])&&!c(d.L.corn[_])&&Math.abs(Math.abs(le(ii(oe(d.L.corn[_][1],d.L.corn[_][0])),d.u))-Math.SQRT1_2)>.02&&Math.abs(le(ii(oe(d.L.corn[_][1],d.L.corn[_][0])),d.u))>.05);[0,1].forEach(_=>{if(g[_])return;let y=d.L.corn&&d.L.corn[_];if(y)x.push(Xc(y[0],ii(oe(y[1],y[0])),d,p));else{let v=e.filter(([A,k])=>{if(Math.hypot(k[0]-A[0],k[1]-A[1])<1)return!1;let C=ii(oe(k,A)),D=d.L.ends[_];return Math.abs((D[0]-A[0])*C[1]-(D[1]-A[1])*C[0])<3&&Math.abs(C[0]*d.u[1]-C[1]*d.u[0])>.05});if(v.length>=2&&d.F.box[1]<-1){let A=[];v.forEach(([D,w])=>{let M=ii(oe(w,D));[-1,1].forEach(S=>{let I=[d.P0[0]+S*d.w2*d.n[0],d.P0[1]+S*d.w2*d.n[1]],L=d.u[0]*M[1]-d.u[1]*M[0];Math.abs(L)<1e-9||A.push(((D[0]-I[0])*M[1]-(D[1]-I[1])*M[0])/L/d.c)})});let k=(d.F.box[0]+d.F.box[2])/2,C=A.filter(D=>_?D>k:D<k);if(C.length){let D=_?Math.max(...C.filter((M,S,I)=>!0)):0,w=_?Math.min(...C):Math.max(...C);x.push(_?[1,0,0,w]:[-1,0,0,-w]);return}}v.forEach(([A,k])=>x.push(Xc(A,ii(oe(k,A)),d,p)))}});let m=d.F.members.map(_=>{let y=_.poly.map(w=>w[0]),v=(Math.min(...y)+Math.max(...y))/2,A=[d.P0[0]+v*d.c*d.u[0],d.P0[1]+v*d.c*d.u[1]],k=[];[Math.min(...y),Math.max(...y)].forEach((w,M)=>{if(g[M])return;let S=[-1,1].map(I=>[d.P0[0]+w*d.c*d.u[0]+I*d.w2*d.n[0],d.P0[1]+w*d.c*d.u[1]+I*d.w2*d.n[1]]);s.forEach(I=>{if(I===d||I.lie||Math.abs(le(I.u,d.u))>.97||u(A,I,-1)||!S.some(X=>u(X,I,.5)))return;let L=le(oe(S[0],I.P0),I.u);if(L<I.b0+250||L>I.b2-250)return;let Z=si(I.F.members,L/I.c),U=si([_],w);if(!Z||!U||Math.min(Z[1]+I.z,U[1]+d.z)-Math.max(Z[0]+I.z,U[0]+d.z)<1)return;let T=le(oe(A,I.P0),I.n)>0?1:-1,V=[I.P0[0]+I.n[0]*T*I.w2,I.P0[1]+I.n[1]*T*I.w2];k.push(Xc(V,I.u,d,[v,0]))})}),!d.F.brace&&!/vertik|svislic/i.test(_.kind||"")&&!(_.c&&Math.abs(_.c[3]-_.c[1])<1)&&[d.F.box[0],d.F.box[2]].forEach(w=>{let M=_.poly.filter(L=>Math.abs(L[0]-w)<.6);if(M.length<2)return;let S=Math.max(...M.map(L=>L[1])),I=Math.min(...M.map(L=>L[1]));I>=-.5||S-I<=150.5||k.push([0,-1,0,-(S-100)])});let C=Fd(_.poly),D=C?x.concat(k):[];if(_.ly){let w=d.F.th||45,M=_.ly>0?d.w2+(_.ly-1)*w:-d.w2+_.ly*w,S=M+w,I=Zc(_.poly,d.w2).slice(0,-2).concat([[0,0,1,S],[0,0,-1,-M]]);return[{label:_.label,kind:_.kind,ply:0,scab:_.ly,...br(I.concat(D)),convex:C,axis:_.c||null}]}return Array.from({length:d.ply},(w,M)=>{let S=-d.w2+M*d.t,I=S+d.t,L=Zc(_.poly,d.w2).slice(0,-2).concat([[0,0,1,I],[0,0,-1,-S]]);return{label:_.label,kind:_.kind,ply:M,...br(L.concat(D)),convex:C,axis:_.c||null}})}).flat();return{k:d.k,tm:d.L.tm,P0:d.P0,u:d.u,n:d.n,w2:d.w2,z:d.z,c:d.c,s:d.s,ply:d.ply,members:m}})}function cv(n,t=[]){return n.F.members.flatMap(e=>Array.from({length:n.ply},(i,s)=>{let r=-n.w2+s*n.t,o=r+n.t;return{label:e.label,kind:e.kind,ply:s,...br(Zc(e.poly,n.w2).slice(0,-2).concat([[0,0,1,o],[0,0,-1,-r]],t)),convex:Fd(e.poly),axis:e.c||null}}))}function hv(n,t){let e=u=>Ve(n,u),i=n.F.box,s=[i[0],i[2]].flatMap(u=>[i[1],i[3]].flatMap(h=>[-n.w2,n.w2].map(f=>e([u,h,f])))),r=n.lie.N,o=e([i[0],i[1],n.w2]),a=de(r,o),l=[];n.F.brace||t.forEach(u=>{if(u===n||!u.lie)return;let h=u.lie.N;if(de(r,h)>.98)return;let f=u.F.box,c=[f[0],f[2]].flatMap(U=>[f[1],f[3]].flatMap(T=>[-u.w2,u.w2].map(V=>Ve(u,[U,T,V])))),d=de(h,Ve(u,[f[0],f[1],u.w2])),p=$s(r,h),x=de(p,p);if(x<1e-6||Math.abs(p[2])>.3*Math.sqrt(x))return;let g=$s(p,r).map((U,T)=>0),m=[0,1,2].map(U=>(a*$s(h,p)[U]+d*$s(p,r)[U])/x),_=Yc([p[1],-p[0],0]),y=de(_,m),v=U=>de(_,U)-y;s.reduce((U,T)=>U+v(T),0)/s.length>0&&(_=_.map(U=>-U),y=-y);let k=s.filter(U=>v(U)>1).length,C=c.filter(U=>v(U)>1).length;if(!k||C<c.length/2)return;let D=U=>de(U,p)/Math.sqrt(x),w=s.map(D),M=c.map(D);if(Math.min(Math.max(...w),Math.max(...M))-Math.max(Math.min(...w),Math.min(...M))<20||Math.min(...c.map(U=>Math.abs(v(U))))>400)return;let S=n.lie.X,I=n.lie.Y,L=n.lie.N,Z=[n.P0[0],n.P0[1],n.z];l.push([de(_,S),de(_,I),de(_,L),y-de(_,Z)+n.w2*de(_,L)])});{let u=n.lie.X,h=Yc([u[0],u[1],0]),f=u[2]>=0?1:-1,c=f>0?i[0]:i[2],d=e([c,(i[1]+i[3])/2,n.w2]),p=e([(i[0]+i[2])/2,(i[1]+i[3])/2,n.w2]),x=null;if(t.forEach(g=>{g.lie||g===n||Math.abs(g.u[0]*h[0]+g.u[1]*h[1])<.995||[g.F.box[0],g.F.box[2]].forEach(m=>{let _=Ve(g,[m,0,0]),y=Math.abs((_[0]-d[0])*h[1]-(_[1]-d[1])*h[0]),v=(_[0]-d[0])*h[0]+(_[1]-d[1])*h[1];if(y>3e3||Math.abs(v)>1500)return;let A=-v*f;(!x||A>x.ou+1)&&(x={lat:y,T:_,S:g,x:m,ou:A})})}),x){let g=n.lie.Y,m=n.lie.N,_=[n.P0[0],n.P0[1],n.z],y=(C,D)=>[de(C,u),de(C,g),de(C,m),D-de(C,_)+n.w2*de(C,m)],v=[h[0],h[1],0],A=de(v,x.T);de(v,p)>A&&(v=v.map(C=>-C),A=-A),l.push(y(v,A));let k=[];if(x.S.F.members.forEach(C=>C.poly.forEach(D=>{Math.abs(D[0]-x.x)<1&&k.push(D[1])})),k.length>=2){let C=Math.max(...k)-Math.min(...k);C>20&&C<400&&l.push(y([0,0,-1],-(d[2]-C)))}}}if(!n.F.brace&&n.L.ends&&n.L.ends[0]&&n.L.ends[1]){let u=n.lie.X,h=n.lie.Y,f=n.lie.N,c=Math.hypot(u[0],u[1]);if(c>.2&&Math.abs(u[2])>.01){let d=[u[0]/c,u[1]/c,0],p=Math.abs(u[2])/c,x=2*n.w2,g=u[2]>0?1:-1,m=(n.L.ek||"").split("/"),_=[n.P0[0],n.P0[1],n.z],y=le(oe(n.L.ends[0],n.P0),n.u)/c,v=y+Math.hypot(n.L.ends[1][0]-n.L.ends[0][0],n.L.ends[1][1]-n.L.ends[0][1])/c,A=(i[1]+i[3])/2,k=[[0,y,y-i[0],-1],[1,v,i[2]-v,1]].map(([C,D,w,M])=>({ix:C,xe:D,sg:M,low:M*g<0,ok:m[C]==="roof"&&Math.abs(w-(M*g<0?x*p:0))<=1.5}));k.some(C=>C.low&&C.ok)&&k.forEach(({xe:C,sg:D,ok:w})=>{if(!w)return;let M=e([C,A,n.w2]),S=d.map(L=>L*D),I=de(S,M);l.push([de(S,u),de(S,h),de(S,f),I-de(S,_)+n.w2*de(S,f)])})}}return l}var Ve=(n,t)=>{if(n.mx){let{o:r,ex:o,ey:a,ez:l}=n.mx;return[0,1,2].map(u=>r[u]+t[0]*o[u]+t[1]*a[u]+t[2]*l[u])}if(n.lie){let{X:r,Y:o,N:a}=n.lie,l=t[2]-n.w2;return[0,1,2].map(u=>(u<2?n.P0[u]:n.z)+t[0]*r[u]+t[1]*o[u]+l*a[u])}let e=n.c??1,i=n.s||0,s=t[0]*e-t[1]*i;return[n.P0[0]+s*n.u[0]+t[2]*n.n[0],n.P0[1]+s*n.u[1]+t[2]*n.n[1],(n.z||0)+t[0]*i+t[1]*e]},Od=new WeakMap;function Mr(n){let t=Od.get(n);return t||(t=lv(n),Od.set(n,t)),t}function Ud(n){n=n.slice().sort((s,r)=>s[0]-r[0]||s[1]-r[1]);let t=(s,r,o)=>(r[0]-s[0])*(o[1]-s[1])-(r[1]-s[1])*(o[0]-s[0]),e=[],i=[];for(let s of n){for(;e.length>=2&&t(e[e.length-2],e[e.length-1],s)<=0;)e.pop();e.push(s)}for(let s=n.length-1;s>=0;s--){let r=n[s];for(;i.length>=2&&t(i[i.length-2],i[i.length-1],r)<=0;)i.pop();i.push(r)}return e.slice(0,-1).concat(i.slice(0,-1))}var jc=new WeakMap;function Jo(n){if(jc.has(n))return jc.get(n);let t=uv(n);return jc.set(n,t),t}function uv(n){let t=n.members.map(e=>Ud(e.V.map(i=>Ve(n,i).slice(0,2)))).filter(e=>e.length>=3);return{out:Ud(t.flat()),mem:n.lie?t:null}}var T_=new te("#D9E6F7"),A_=new te("#EEF3FB");var fv=Jf(Bd());var Qo=.0012;function Hd(n,t){let e=[];for(t.idx.forEach(i=>{let s=n.V[i];(!e.length||Math.hypot(s[0]-n.V[e[e.length-1]][0],s[1]-n.V[e[e.length-1]][1],s[2]-n.V[e[e.length-1]][2])>.01)&&e.push(i)});e.length>1&&Math.hypot(...[0,1,2].map(i=>n.V[e[0]][i]-n.V[e[e.length-1]][i]))<=.01;)e.pop();for(let i=!0;i&&e.length>3;){i=!1;for(let s=0;s<e.length;s++){let r=n.V[e[(s+e.length-1)%e.length]],o=n.V[e[s]],a=n.V[e[(s+1)%e.length]],l=[o[0]-r[0],o[1]-r[1],o[2]-r[2]],u=[a[0]-o[0],a[1]-o[1],a[2]-o[2]],h=[l[1]*u[2]-l[2]*u[1],l[2]*u[0]-l[0]*u[2],l[0]*u[1]-l[1]*u[0]];if(Math.hypot(...h)<1e-4*(Math.hypot(...l)*Math.hypot(...u)+1e-9)){e.splice(s,1),i=!0;break}}}return e}function pv(n,t,e){if(e.length===3)return[[e[0],e[1],e[2]]];let i=t.n,s=Math.abs(i[0])>Math.abs(i[1])?Math.abs(i[0])>Math.abs(i[2])?0:2:Math.abs(i[1])>Math.abs(i[2])?1:2,r=(s+1)%3,o=(s+2)%3,a=e.map(h=>new Pt(n.V[h][r],n.V[h][o])),l=bi.triangulateShape(a,[]);if(!l.length)return e.slice(1,-1).map((h,f)=>[e[0],e[f+1],e[f+2]]);let u=bi.isClockWise(a)!==i[s]<0;return l.map(h=>u?[e[h[0]],e[h[2]],e[h[1]]]:[e[h[0]],e[h[1]],e[h[2]]])}function Qc(n){let t=n.attributes.position,e=n.index,i=e?e.count:t.count,s=0,r=0,o=0;for(let l=0;l<t.count;l++)s+=t.getX(l),r+=t.getY(l),o+=t.getZ(l);s/=t.count,r/=t.count,o/=t.count;let a=l=>[t.getX(l),t.getY(l),t.getZ(l)];for(let l=0;l<i;l+=3){let u=e?[e.getX(l),e.getX(l+1),e.getX(l+2)]:[l,l+1,l+2],h=a(u[0]),f=a(u[1]),c=a(u[2]),d=[f[0]-h[0],f[1]-h[1],f[2]-h[2]],p=[c[0]-h[0],c[1]-h[1],c[2]-h[2]],x=[d[1]*p[2]-d[2]*p[1],d[2]*p[0]-d[0]*p[2],d[0]*p[1]-d[1]*p[0]];if(!(x[0]*((h[0]+f[0]+c[0])/3-s)+x[1]*((h[1]+f[1]+c[1])/3-r)+x[2]*((h[2]+f[2]+c[2])/3-o)>=0))if(e)e.setX(l+1,u[2]),e.setX(l+2,u[1]);else for(let m of Object.values(n.attributes)){let _=m.itemSize;for(let y=0;y<_;y++){let v=m.array[(l+1)*_+y];m.array[(l+1)*_+y]=m.array[(l+2)*_+y],m.array[(l+2)*_+y]=v}}}return n}function ta(n,t,e,i){let s=[],r=[],o=n.axis?[n.axis[2]-n.axis[0],n.axis[3]-n.axis[1]]:null,a=o&&Math.hypot(o[0],o[1])||1,l=o?[o[0]/a,o[1]/a]:[1,0],u=i*.6180339%1*1600,h=i*.414%1*400;n.F.forEach(c=>{let d=Math.abs(c.n[2])>.7,p=Hd(n,c);p.length<3||pv(n,c,p).forEach(x=>x.forEach(g=>{let m=n.V[g];s.push(...e(t,m));let _=m[0]*l[0]+m[1]*l[1],y=-m[0]*l[1]+m[1]*l[0];r.push((_+u)/1e3,(d?y:m[2]*2+y)/1e3+h/1e3)}))});let f=new He;return f.setAttribute("position",new ke(s,3)),f.setAttribute("uv",new ke(r,2)),Qc(f),f.computeVertexNormals(),f}function Vd(n,t,e){let i=new Map;n.F.forEach(o=>{let a=Hd(n,o);a.length<3||a.forEach((l,u)=>{let h=a[(u+1)%a.length],f=l<h?l+"_"+h:h+"_"+l;(i.get(f)||i.set(f,{a:l,b:h,n:[]}).get(f)).n.push(o.n)})});let s=[];i.forEach(o=>{o.n.length===2&&Math.abs(o.n[0][0]*o.n[1][0]+o.n[0][1]*o.n[1][1]+o.n[0][2]*o.n[1][2])>.94||s.push(...e(t,n.V[o.a]),...e(t,n.V[o.b]))});let r=new He;return r.setAttribute("position",new ke(s,3)),r}function Gd(n,t,e,i){let s=new Qe(n.l,n.w,Qo*1e3),r=s.attributes.uv;for(let a=0;a<r.count;a++)r.setXY(a,r.getX(a)*n.l/1e3,r.getY(a)*n.w/1e3);s.rotateZ((n.a||0)*Math.PI/180),s.translate(n.at[0],n.at[1],t*(e.w2+Qo*500+.2));let o=s.attributes.position;for(let a=0;a<o.count;a++){let l=i(e,[o.getX(a),o.getY(a),o.getZ(a)]);o.setXYZ(a,l[0],l[1],l[2])}return Qc(s),s.computeVertexNormals(),s}function Wd(n,t,e,i,s){let r=new Qe(n.l,Qo*1e3,Math.min(n.w,e.w2*2-4)),o=r.attributes.uv;for(let l=0;l<o.count;l++)o.setXY(l,o.getX(l)*n.l/1e3,o.getY(l)*n.w/1e3);r.translate(0,t*(s+Qo*500+.2),0),r.rotateZ((n.a||0)*Math.PI/180),r.translate(n.at[0],n.at[1],0);let a=r.attributes.position;for(let l=0;l<a.count;l++){let u=i(e,[a.getX(l),a.getY(l),a.getZ(l)]);a.setXYZ(l,u[0],u[1],u[2])}return Qc(r),r.computeVertexNormals(),r}function $d(n){let t=l=>{let u=l.poly.map(f=>f[0]),h=l.poly.map(f=>f[1]);return[Math.min(...u),Math.min(...h),Math.max(...u),Math.max(...h)]},e=n.map(t),i=n.map((l,u)=>u),s=l=>i[l]===l?l:i[l]=s(i[l]),r=e.map(l=>Math.max(l[2]-l[0],l[3]-l[1])<=1600&&Math.min(l[2]-l[0],l[3]-l[1])<=200);for(let l=0;l<n.length;l++)for(let u=l+1;u<n.length;u++){if(!r[l]||!r[u])continue;let h=e[l],f=e[u];h[0]<=f[2]+5&&f[0]<=h[2]+5&&h[1]<=f[3]+5&&f[1]<=h[3]+5&&(i[s(l)]=s(u))}let o={};n.forEach((l,u)=>(o[s(u)]=o[s(u)]||[]).push(u));let a=new Set;return n.forEach((l,u)=>{l.zt>0&&r[u]&&!l.sup&&a.add(u)}),Object.values(o).forEach(l=>{if(l.length<3||l.some(x=>n[x].sup||!r[x]))return;let u=Math.min(...l.map(x=>e[x][0])),h=Math.min(...l.map(x=>e[x][1])),f=Math.max(...l.map(x=>e[x][2])),c=Math.max(...l.map(x=>e[x][3]));if(f-u>2e3||c-h>2e3)return;let d=[(u+f)/2,(h+c)/2],p=(x,g)=>{let m=!1;for(let _=0,y=x.length-1;_<x.length;y=_++)x[_][1]>g[1]!=x[y][1]>g[1]&&g[0]<(x[y][0]-x[_][0])*(g[1]-x[_][1])/(x[y][1]-x[_][1])+x[_][0]&&(m=!m);return m};l.some(x=>p(n[x].poly,d))||l.forEach(x=>a.add(x))}),a}var ie=(n,t)=>{let e=new RegExp("\\b"+t+'="([^"]*)"').exec(n);return e?e[1]:null},th=n=>(n||"").trim().split(/\s+/).filter(Boolean).map(t=>t.split(",").map(e=>+e*1e3)),mv={TopChord:"Horn\xFD p\xE1s",BottomChord:"Doln\xFD p\xE1s",Vertical:"Zvislica",Web:"Diagon\xE1la"};function Xd(n){let t=String(n).replace(/^﻿/,"");if(!/<Mxf\b/.test(t))throw new Error("S\xFAbor nie je MXF z Pamiru.");let e={};for(let h of t.matchAll(/<TimberSection ([^>]*)>/g))e[ie(h[1],"id")]={h:+ie(h[1],"height")*1e3,t:+ie(h[1],"thickness")*1e3,grade:ie(h[1],"grade")||""};let i={};for(let h of t.matchAll(/<PlateType ([^>]*)\/?>/g))i[ie(h[1],"id")]={gauge:ie(h[1],"gauge")||"",name:ie(h[1],"name")||"",l:+ie(h[1],"length")*1e3,w:+ie(h[1],"width")*1e3};let s={},r={};for(let h of t.matchAll(/<Frame ([^>]*)>([\s\S]*?)<\/Frame>/g)){let f=h[1],c=h[2],d=ie(f,"name"),p=[];for(let _ of c.matchAll(/<WoodMember ([^>]*)>([\s\S]*?)<\/WoodMember>/g)){let y=_[1],v=/<FrontFace>\s*<Face ([^>]*)\/>/.exec(_[2]),A=/<BackFace>\s*<Face ([^>]*)\/>/.exec(_[2]);if(!v)continue;let k=e[ie(y,"timberID")]||{h:0,t:+ie(y,"overallThickness")*1e3},C=ie(y,"orientation")==="flatwise",D=th(ie(v[1],"polygon")),w=+ie(v[1],"z")*1e3,M=A?th(ie(A[1],"polygon")):null,S=A?+ie(A[1],"z")*1e3:w+(C?k.h:k.t),I=[..._[2].matchAll(/<Bevel ([^>]*)\/>/g)].flatMap(L=>["upperPoint","lowerPoint"].map(Z=>ie(L[1],Z)).filter(Boolean).map(Z=>{let U=Z.split(",").map(Number);return[U[0]*1e3,U[1]*1e3,w+U[2]*1e3]}));p.push({name:ie(y,"name"),type:ie(y,"type"),X:I,kind:/^K\d/.test(ie(y,"name")||"")?"Klin":mv[ie(y,"type")]||ie(y,"type"),flat:C,F:D,B:M,z0:w,z1:S,b:Math.round(Math.min(k.t,k.h)),h:Math.round(Math.max(k.t,k.h)),grade:k.grade,ply:+ie(y,"ply")||1})}let x=[...c.matchAll(/<Plate plateTypeID="([^"]*)" polygon="([^"]*)"[\s\S]*?<\/Plate>/g)].map(_=>({pt:i[_[1]]||{name:_[1]},P:th(_[2])})),g={id:ie(f,"id"),name:d,family:ie(f,"family")||"",type:ie(f,"type")||"",ply:+ie(f,"ply")||1,qty:+ie(f,"quantity")||0,members:p,plates:x},m=/<Information ([^>]*)\/>/.exec(c);m&&(g.span=+ie(m[1],"indicativeSpan")*1e3,g.pitch=+ie(m[1],"indicativePitch"),g.height=+ie(m[1],"indicativeHeight")*1e3,g.weight=+ie(m[1],"indicativeWeight")),s[d]=g,r[g.id]=g}let o=h=>h.split(",").map(f=>+f*1e3),a=[...t.matchAll(/<BuildingFrame frameID="([^"]*)">\s*<Position origin="([^"]*)" xAxis="([^"]*)" yAxis="([^"]*)" zAxis="([^"]*)"/g)].map(h=>{let[f,c,d,p]=[h[2],h[3],h[4],h[5]].map(o),x=g=>g.map((m,_)=>(m-f[_])/1e3);return{name:(r[h[1]]||{}).name,o:f,ex:x(c),ey:x(d),ez:x(p)}}),l=(/<Building job="([^"]*)"/.exec(t)||[])[1]||"",u=ie(t.slice(0,600),"originator")||"";return{job:l,ver:u,frames:s,inst:a,timber:e,plateTypes:i}}var Er=(n,t,e)=>[0,1,2].map(i=>n.o[i]+t[0]*n.ex[i]+t[1]*n.ey[i]+e*n.ez[i]),wi=n=>n.F.map(t=>[t[0],t[1],n.z0]).concat((n.B||n.F).map(t=>[t[0],t[1],n.z1]),n.X||[]);var Sr=n=>+String(n).replace(/\s/g,"").replace(",","."),gv={"HORN\xCD P\xC1S":"Horn\xFD p\xE1s","DOLN\xCD P\xC1S":"Doln\xFD p\xE1s",DIAGON\u00C1LA:"Diagon\xE1la",VERTIK\u00C1LA:"Zvislica","KONCOV\xC1 VERTIK\xC1LA":"Koncov\xE1 zvislica",KL\u00CDN:"Klin",P\u0158\u00CDLO\u017DKA:"Pr\xEDlo\u017Eka",NADSTAVEC:"Nadstavec",VZP\u011ARA:"Vzpera",V\u00DDM\u011ANA:"V\xFDmena"},qi=n=>String(n||"").replace(/^\d+x/i,"").replace(/\.\d+[a-z]?$/i,""),jd=n=>{let t=String(n||"").toUpperCase().replace(/\s+/g," ").trim();return gv[t]||(t?t.charAt(0)+t.slice(1).toLowerCase():"")},xv=n=>n.filter(t=>t.str&&t.str.trim()).map(t=>({x:t.transform[4],y:t.transform[5],w:t.width||0,h:Math.abs(t.transform[3])||6,s:t.str.trim()}));function Zd(n){let t="";return n.forEach((e,i)=>{if(i){let s=n[i-1],r=e.x-(s.x+s.w);t+=r>.18*Math.min(s.h,e.h)||!s.w?" ":""}t+=e.s}),t}function eh(n,t=2.5){let e=n.slice().sort((s,r)=>r.y-s.y||s.x-r.x),i=[];return e.forEach(s=>{let r=i.find(o=>Math.abs(o.y-s.y)<=t);r?r.items.push(s):i.push({y:s.y,items:[s]})}),i.forEach(s=>{s.items.sort((r,o)=>r.x-o.x),s.x0=s.items[0].x,s.t=Zd(s.items)}),i.sort((s,r)=>r.y-s.y)}var Yd=(n,t,e,i,s)=>Zd(n.filter(r=>r.x>=t&&r.x<=e&&r.y>=i&&r.y<=s).sort((r,o)=>r.x-o.x));function Kd(n){let t={},e=s=>(s=qi(s),t[s]=t[s]||{mark:s,count:null,timber:[],plates:[],cut:[],pages:[],variants:[]}),i="";return n.forEach(({words:s,w:r},o)=>{let a=eh(s),l=a.map(f=>f.t).join(`
`);if(!i){let f=/Zakázka č\.:\s*(\S+)/.exec(l);f&&(i=f[1])}let u=/Výkaz materiálu:\s*(\S+)/.exec(l);if(u){let f=e(u[1]);f.pages.push(o+1);let c="",d="";a.forEach(p=>{let x=p.t;if(/^Řezivo$/.test(x)){c="r";return}if(/^Sklad spojovacích prostředků/.test(x)){c="p";return}if(/^(Souhrn|Sumář)/.test(x)){c="";return}if(c==="r"){let g=/^(\d+)\s*x\s*(\d+)\s+(\S+)\s+(\d+)\s+(\d+)/.exec(x);g?f.timber.push({kind:d,b:+g[1],h:+g[2],grade:g[3],len:+g[4],qty:+g[5]}):!/\d/.test(x)&&!/Rozměr|Čistá|Množství|Pozn/.test(x)&&(d=jd(x))}if(c==="p"){let g=/^(\S+)\s+(\d+)\s+(\d+)\s+(\d+)\s*x\s*(\d+)/.exec(x);g&&!/^Typ/.test(x)&&f.plates.push({gauge:g[1],qty:+g[2],name:g[3],w:+g[4],l:+g[5]})}});return}if(/POŘEZOVÉ SCHÉMA/.test(l)){let f=eh(s.filter(y=>y.h>10&&y.y<40)).flatMap(y=>y.t.split(/\s+/).map(v=>({s:v}))),c=f.find(y=>/^(\d+x)?[A-Z]{1,3}\d+[A-Z]?(\.\d+[a-z]?)?$/.test(y.s)),d=a.find(y=>y.y>780&&/^[A-Z]{1,3}\d/.test(y.t)),p=c?c.s:d?d.items[0].s:"?",x=e(p);x.pages.push(o+1);let g=eh(s.filter(y=>y.x<r*.25)),m=/^([A-ZÁČĎÉĚÍŇÓŘŠŤÚŮÝŽ][A-ZÁČĎÉĚÍŇÓŘŠŤÚŮÝŽ ]+?)\s*-\s*(\S+)$/,_=g.filter(y=>m.test(y.t)&&!/STRANA|ZAKÁZKY|SCHÉMA/.test(y.t));_.forEach((y,v)=>{let A=m.exec(y.t),k=/\/$/.test(A[2]),C=v+1<_.length?_[v+1].y:60,D=K=>K.y<=y.y+.5&&K.y>C+.5,w=K=>s.find(ut=>D(ut)&&K.test(ut.s)&&ut.x<r*.3),M=(K,ut)=>{let st=w(K);if(!st)return null;let et=Yd(s,st.x+20,r*.56,st.y-4,st.y+4);return ut.exec(et)||null},S=M(/^Rozměr/,/(\d+)\s*x\s*(\d+)\s*mm\s*(\S+)/),I=M(/^Celková/,/(\d+)\s*mm/),L=M(/^Středová/,/(\d+)\s*mm/),Z=M(/^Ks$/,/na vrstvu:\s*(\d+)/),U=M(/^Ks$/,/celkem:\s*(\d+)/),T=s.filter(K=>D(K)&&K.s==="Ks"&&K.x<r*.3).map(K=>Yd(s,K.x-1,r*.56,K.y-4,K.y+4)),V=s.filter(K=>K.y<=y.y+4&&K.y>C+.5&&K.x>r*.55&&/^\d+(,\d+)?°$/.test(K.s)).map(K=>Sr(K.s.replace("\xB0",""))),X=g.filter(K=>K.y<y.y-2&&K.y>C&&/^(\d+ ks )?\S+ [0-9s]+-[0-9s]+$/.test(K.t)).map(K=>K.t);x.cut.push({kind:jd(A[1]),label:A[2].replace(/\/$/,""),mir:k,b:S?+S[1]:null,h:S?+S[2]:null,grade:S?S[3]:"",len:I?+I[1]:null,lenC:L?+L[1]:null,perLayer:+((T.map(K=>/na vrstvu:\s*(\d+)/.exec(K)).find(Boolean)||[])[1]||NaN)||(Z?+Z[1]:null),total:+((T.map(K=>/celkem:\s*(\d+)/.exec(K)).find(Boolean)||[])[1]||NaN)||(U?+U[1]:null),ang:V,nodes:X})});return}let h=a.find(f=>/^(\S+)\s*-\s*(\d+)\s*ks(?![a-zá-ž])/.test(f.t));if(h){let f=/^(\S+)\s*-\s*(\d+)\s*ks(?![a-zá-ž])/.exec(h.t),c=e(f[1]);c.variants.includes(f[1])||(c.variants.push(f[1]),c.count=(c.count||0)+ +f[2]),c.pages.push(o+1),c.drawPage=o+1;let d=/1:(\d+)/.exec(l);d&&(c.scale=+d[1]);let p=/Hmotnost:\s*([\d,]+)\s*kg/.exec(l);p&&(c.mass=Sr(p[1]))}}),{job:i,trusses:t}}function qd(n){let t={};return n.forEach(({words:e})=>{e.forEach(i=>{let s=/^Vazník:\s*(\S+)$/.exec(i.s);if(!s)return;let r=e.filter(x=>x.x>=i.x-5&&x.x<i.x+260&&x.y<=i.y+1&&x.y>i.y-56).map(x=>x.s).join(" | "),o=x=>{let g=x.exec(r);return g?g[1]:null},a=qi(s[1]),l=t[a],u=t[a]={mark:a},h=o(/Počet vaz\.:\s*(\d+)/),f=o(/Rozpětí:\s*([\d,]+)\s*m/),c=o(/Výška:\s*([\d,]+)\s*m/),d=o(/Sklon:\s*([\d.,]+)/),p=o(/Vrstev:\s*(\d+)/);h&&(u.count=+h+(l&&l.count&&l.v!==s[1]?l.count:0)),u.v=s[1],f&&(u.span=Sr(f)),c&&(u.height=Sr(c)),d&&(u.pitch=Sr(d)),p&&(u.ply=+p)})}),t}async function nh(n,t){let e=await n.getDocument({data:new Uint8Array(t),verbosity:0,isEvalSupported:!1}).promise,i=[];for(let s=1;s<=e.numPages;s++){let r=await e.getPage(s),o=r.getViewport({scale:1}),a=await r.getTextContent();i.push({w:o.width,h:o.height,words:xv(a.items)}),r.cleanup()}try{await e.destroy()}catch{}return i}var Jd=(n,t)=>[n[0]-t[0],n[1]-t[1],n[2]-t[2]],ef=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],ih=(n,t)=>n[0]*t[0]+n[1]*t[1]+n[2]*t[2];function yv(n){let t=[],e=n.length;for(let i=0;i<e;i++)for(let s=i+1;s<e;s++)for(let r=s+1;r<e;r++){let o=ef(Jd(n[s],n[i]),Jd(n[r],n[i])),a=Math.hypot(...o);if(a<1e-6)continue;o=o.map(f=>f/a);let l=ih(o,n[i]),u=0,h=0;for(let f of n){let c=ih(o,f)-l;if(c>.05?u++:c<-.05&&h++,u&&h)break}u&&h||(u&&(o=o.map(f=>-f),l=-l),t.some(f=>Math.abs(f[0]-o[0])<1e-4&&Math.abs(f[1]-o[1])<1e-4&&Math.abs(f[2]-o[2])<1e-4&&Math.abs(f[3]-l)<.05)||t.push([o[0],o[1],o[2],l]))}return t}function vv(n){let t=null;n.forEach((u,h)=>{let f=n[(h+1)%n.length],c=Math.hypot(f[0]-u[0],f[1]-u[1]);(!t||c>t.l)&&(t={l:c,d:[(f[0]-u[0])/(c||1),(f[1]-u[1])/(c||1)]})});let e=t.d,i=[-e[1],e[0]],s=n.map(u=>u[0]*e[0]+u[1]*e[1]),r=n.map(u=>u[0]*i[0]+u[1]*i[1]),o=Math.min(...s),a=Math.max(...s),l=(Math.min(...r)+Math.max(...r))/2;return[e[0]*o+i[0]*l,e[1]*o+i[1]*l,e[0]*a+i[0]*l,e[1]*a+i[1]*l]}function _v(n){let t=n.P;if(!t||t.length<3)return null;let e=[t.reduce((u,h)=>u+h[0],0)/t.length,t.reduce((u,h)=>u+h[1],0)/t.length],i=null;t.forEach((u,h)=>{let f=t[(h+1)%t.length],c=Math.hypot(f[0]-u[0],f[1]-u[1]);(!i||c>i.l)&&(i={l:c,a:Math.atan2(f[1]-u[1],f[0]-u[0])})});let s=[Math.cos(i.a),Math.sin(i.a)],r=[-s[1],s[0]],o=t.map(u=>(u[0]-e[0])*s[0]+(u[1]-e[1])*s[1]),a=t.map(u=>(u[0]-e[0])*r[0]+(u[1]-e[1])*r[1]),l=n.pt||{};return{type:l.name||"",gauge:l.gauge||"",l:Math.round(Math.max(...o)-Math.min(...o)),w:Math.round(Math.max(...a)-Math.min(...a)),at:e,a:(i.a*180/Math.PI%180+180)%180}}function nf(n,t,e={}){let i=Math.min(...n.inst.flatMap(f=>(n.frames[f.name]||{members:[]}).members.flatMap(c=>wi(c).map(d=>Er(f,d,d[2])[2])))),s=Math.min(...t.flatMap(f=>f.members.flatMap(c=>c.V.map(d=>Qd(f,d)[2])))),r=isFinite(i)&&isFinite(s)?i-s:0,o={},a=[];n.inst.forEach((f,c)=>{let d=n.frames[f.name];if(!d||!d.members.length)return;let p=qi(f.name),x=d.members.flatMap(L=>[L.z0,L.z1]),g=Math.min(...x),m=Math.max(...x),_=(g+m)/2,y=(m-g)/2,v=ef(f.ex,f.ey),A=ih(v,f.ez)<0?-1:1,k=f.ez.map(L=>L*A),C=d.name+"|"+A,D=o[C];D||(D=o[C]=d.members.map(L=>{let Z=wi(L).map(T=>[T[0],T[1],A*(T[2]-_)]),U=br(yv(Z));return{label:String(L.name||"").replace(/\/$/,""),mir:/\/$/.test(L.name||""),kind:L.kind,ply:0,V:U.V.length>=4?U.V:Z,F:U.F,convex:!0,poly:L.F,axis:vv(L.F),mxq:{b:L.b,h:L.h,flat:L.flat,grade:L.grade,name:L.name,ply:L.ply||1}}}));let w=[f.o[0]+f.ez[0]*_,f.o[1]+f.ez[1]*_,f.o[2]+f.ez[2]*_-r],M=Math.hypot(f.ex[0],f.ex[1]),S=Math.hypot(f.ez[0],f.ez[1]),I={k:a.length,tm:p,mx:{o:w,ex:f.ex,ey:f.ey,ez:k},P0:[w[0],w[1]],z:w[2],u:M>1e-6?[f.ex[0]/M,f.ex[1]/M]:[1,0],n:S>1e-6?[k[0]/S,k[1]/S]:[0,1],c:M,s:f.ex[2],w2:y,ply:d.ply||1,members:D,plates:bv(d,e[p]),variant:f.name};Math.abs(k[2])>.5&&(I.lie={X:f.ex,Y:f.ey,N:k}),a.push(I)});let l=f=>{let c=1/0,d=0,p=0,x=0;return f.members.forEach(g=>g.V.forEach(m=>{let _=Qd(f,m);_[2]<c&&(c=_[2]),d+=_[0],p+=_[1],x++})),{z:c,x:d/(x||1),y:p/(x||1)}},u=t.map(f=>({tm:f.tm,...l(f)})),h=[];if(a.forEach(f=>{let c=l(f),d=null;u.forEach(p=>{if(p.tm!==f.tm)return;let x=Math.hypot(p.x-c.x,p.y-c.y);(!d||x<d.d)&&(d={d:x,b:p})}),d&&d.d<1500&&h.push(d.b.z-c.z)}),h.length){h.sort((c,d)=>c-d);let f=h[h.length>>1];Math.abs(f)>.5&&a.forEach(c=>{c.mx.o[2]+=f,c.z=c.mx.o[2]})}return{sol:a,dz:r}}function Qd(n,t){if(n.mx){let{o:r,ex:o,ey:a,ez:l}=n.mx;return[0,1,2].map(u=>r[u]+t[0]*o[u]+t[1]*a[u]+t[2]*l[u])}if(n.lie){let{X:r,Y:o,N:a}=n.lie,l=t[2]-n.w2;return[0,1,2].map(u=>(u<2?n.P0[u]:n.z)+t[0]*r[u]+t[1]*o[u]+l*a[u])}let e=n.c??1,i=n.s||0,s=t[0]*e-t[1]*i;return[n.P0[0]+s*n.u[0]+t[2]*n.n[0],n.P0[1]+s*n.u[1]+t[2]*n.n[1],(n.z||0)+t[0]*i+t[1]*e]}var tf=new WeakMap;function bv(n,t){let e=tf.get(n);if(e)return e;let i=t&&t.plates||[];return e=n.plates.map(s=>{let r=_v(s);if(!r)return null;let o=s.pt||{};o.w&&o.l&&(r.w=Math.round(Math.min(o.w,o.l)),r.l=Math.round(Math.max(o.w,o.l)));let a=i.find(l=>l.gauge===r.gauge&&Math.abs(Math.min(l.w,l.l)-r.w)<3&&Math.abs(Math.max(l.w,l.l)-r.l)<3);return a&&(r.type=a.type),r}).filter(Boolean),tf.set(n,e),e}var ea=n=>Math.round(n*10)/10;function Mv(n,t){let e=n.map((a,l)=>{let u=n[(l+1)%n.length],h=Math.hypot(u[0]-a[0],u[1]-a[1]);return{l:h,d:h?[(u[0]-a[0])/h,(u[1]-a[1])/h]:[1,0]}}).sort((a,l)=>l.l-a.l),i=a=>{let l=n.map(u=>-u[0]*a[1]+u[1]*a[0]);return Math.max(...l)-Math.min(...l)},s=t?e.filter(a=>a.l>=.5*e[0].l&&Math.abs(i(a.d)-t)<1).sort((a,l)=>Math.abs(i(a.d)-t)-Math.abs(i(l.d)-t)||l.l-a.l):[],r=t&&!s.length?e.filter(a=>a.l>5&&Math.abs(i(a.d)-t)<1):[],o=(s[0]||r[0]||e[0]).d;return(o[0]<-1e-9||Math.abs(o[0])<1e-9&&o[1]<0)&&(o=[-o[0],-o[1]]),o}var sf=n=>{n=n.slice().sort((s,r)=>s[0]-r[0]||s[1]-r[1]);let t=(s,r,o)=>(r[0]-s[0])*(o[1]-s[1])-(r[1]-s[1])*(o[0]-s[0]),e=[],i=[];for(let s of n){for(;e.length>=2&&t(e[e.length-2],e[e.length-1],s)<=1e-9;)e.pop();e.push(s)}for(let s=n.length-1;s>=0;s--){let r=n[s];for(;i.length>=2&&t(i[i.length-2],i[i.length-1],r)<=1e-9;)i.pop();i.push(r)}return e.slice(0,-1).concat(i.slice(0,-1))},rf=(n,t)=>{let e=(i,s)=>Math.max(...i.map(r=>Math.min(...s.map(o=>Math.hypot(r[0]-o[0],r[1]-o[1])))));return Math.max(e(n,t),e(t,n))},Ev=(n,t)=>{let e=(i,s)=>Math.max(...i.map(r=>Math.min(...s.map(o=>Math.hypot(r[0]-o[0],r[1]-o[1],r[2]-o[2])))));return Math.max(e(n,t),e(t,n))};function sh(n,t){let e=n.V,i=e.map(y=>[y[0],y[1]]),s=sf(i),r=Mv(s,t),o=[-r[1],r[0]],a=e.map(y=>y[0]*r[0]+y[1]*r[1]),l=e.map(y=>y[0]*o[0]+y[1]*o[1]),u=e.map(y=>y[2]),h=Math.min(...a),f=Math.max(...a),c=(Math.min(...l)+Math.max(...l))/2,d=(Math.min(...u)+Math.max(...u))/2,p=Math.max(...u)-Math.min(...u)>(t||0)+1,x=-1e9,g=1e9;(n.F||[]).forEach(y=>{let v=Math.hypot(...y.n),A=Math.abs(y.n[2])/(v||1),k=!p&&A>.02&&A<.995,C=Math.hypot(y.n[0],y.n[1])||1,D=k?[y.n[0]/C,y.n[1]/C,0]:y.n,w=k?y.idx.map(Z=>e[Z]).reduce((Z,U)=>U[0]*D[0]+U[1]*D[1]>Z[0]*D[0]+Z[1]*D[1]?U:Z):e[y.idx[0]],M=D[0]*w[0]+D[1]*w[1]+D[2]*w[2],S=D[0]*r[0]+D[1]*r[1],I=D[0]*o[0]*c+D[1]*o[1]*c+D[2]*d;if(Math.abs(S)<1e-12)return;let L=(M-I)/S;S>0?g=Math.min(g,L):x=Math.max(x,L)});let m=[];(n.F||[]).forEach(y=>{let v=Math.hypot(...y.n),A=Math.abs(y.n[2])/(v||1);if(A>.02&&A<.995){let k=y.idx.reduce((C,D)=>C+e[D][0]*r[0]+e[D][1]*r[1],0)/y.idx.length;m.push({ang:ea(Math.asin(A)*180/Math.PI),end:k-h<(f-h)/2?0:1,P:sf(y.idx.map(C=>[e[C][0],e[C][1]]))})}});let _=[];return s.forEach((y,v)=>{let A=s[(v+1)%s.length],k=Math.hypot(A[0]-y[0],A[1]-y[1]);if(k<3)return;let C=Math.abs((A[0]-y[0])*r[0]+(A[1]-y[1])*r[1])/k,D=Math.acos(Math.min(1,C))*180/Math.PI;D>.3&&D<89.7&&_.push({ang:ea(D),end:(y[0]+A[0])/2*r[0]+(y[1]+A[1])/2*r[1]-h<(f-h)/2?0:1})}),{len:f-h,lenC:g>x?g-x:null,d:r,n:o,s0:h,s1:f,out:s,thick:Math.max(...u)-Math.min(...u),bev:m,ang:_}}function af({pmr:n,mxf:t=null,vyr:e=null,tl:i=null}){let s=Mr(n),r=Object.fromEntries(n.frames.map(c=>[c.mark,c])),o={},a={};n.layout.frames.forEach(c=>{a[c.tm]=(a[c.tm]||0)+1});let l=s;if(t&&t.inst&&t.inst.length)try{let c=nf(t,s,r);c.sol.some(d=>r[d.tm])&&(l=c.sol.filter(d=>r[d.tm]))}catch(c){console.warn("MXF",c)}let u=l!==s;if(u){let c=x=>{let g=x.members.flatMap(m=>m.V.map(_=>Ve(x,_)));return[0,1].map(m=>g.reduce((_,y)=>_+y[m],0)/(g.length||1))},d=l.map(x=>({S:x,c:c(x)})),p=[];s.forEach(x=>{let g=c(x),m=null;d.forEach((_,y)=>{if(_.S.tm!==x.tm)return;let v=Math.hypot(_.c[0]-g[0],_.c[1]-g[1]);(!m||v<m.d)&&(m={d:v,j:y})}),m&&m.d<3e3&&p.push(d.splice(m.j,1)[0].S)}),l=p.concat(d.map(x=>x.S))}l.forEach((c,d)=>{c.k=d}),u?l.forEach(c=>{o[c.tm]=(o[c.tm]||0)+1}):Object.assign(o,a);let h=n.frames.filter(c=>o[c.mark]).map(c=>{let d=l.find(_=>_.tm===c.mark),p=e&&e.trusses[c.mark];if(u){let _=t.frames[d.variant],y=d.members.map((v,A)=>{let k=v.mxq;return{i:A,m:v,ply:0,src:v.label,label:v.label,kind:v.kind,b:k.b,h:k.h,dep:k.flat?k.b:k.h,flat:k.flat,grade:k.grade,mxB:!1,mir:v.mir}});return y.forEach(v=>{v.dim=sh(v.m,v.dep),v.ukos=v.flat?v.dim.ang.map(A=>({ang:A.ang,end:A.end,flat:!0})):v.dim.bev,v.rez=v.flat?v.dim.bev.map(A=>({ang:A.ang,end:A.end})):v.dim.ang}),{mark:c.mark,F:c,S:d,MX:_,PV:p,count:o[c.mark],count0:a[c.mark]||0,mem:y,plates:d.plates,box:c.box,lie:!!d.lie,brace:!!c.brace,span:c.box[2]-c.box[0],height:c.box[3]-c.box[1],tlc:i&&i[c.mark]?i[c.mark].count:null,fromMx:!0}}let x=t&&t.frames[c.mark];if(t&&d){let _=Object.values(t.frames).filter(y=>qi(y.name)===c.mark);if(_.length>1||!x&&_.length){let y=null;_.forEach(v=>{let A=v.members.map(C=>wi(C).map(D=>[D[0],D[1]])),k=0;d.members.forEach(C=>{let D=C.V.map(w=>[w[0],w[1]]);k+=Math.min(...A.map(w=>rf(D,w)))}),(!y||k<y.t)&&(y={fr:v,t:k})}),x=y.fr}}let g=d?d.members.map((_,y)=>({i:y,m:_,ply:_.ply||0,src:_.label,kind:_.kind})):[];if(x){let _=x.members.map(y=>({q:y,P:wi(y).map(v=>[v[0],v[1]])}));g.forEach(y=>{let v=null;if(_.forEach(A=>{let k=rf(y.m.V.map(C=>[C[0],C[1]]),A.P);(!v||k<v.h)&&(v={h:k,o:A})}),v&&v.h<30){let A=v.o.q;Object.assign(y,{label:A.name,kind:A.kind,b:A.b,h:A.h,dep:A.flat?A.b:A.h,flat:A.flat,grade:A.grade,mxB:!!A.B,dev2:v.h})}})}if(g.forEach(_=>{if(!_.label){let y=c.members.find(w=>w.label===_.src);_.label=_.src;let v=y?y.depth:0,A=Math.round(v/5)*5,k=Math.abs(v-A)<1?A:v,C=0,D=(()=>{let w=_.m.V.map(M=>M[2]);return Math.max(...w)-Math.min(...w)})();_.b=Math.round(Math.min(k,D)),_.h=Math.round(Math.max(k,D)),_.dep=k,_.grade=c.mat||""}}),g.forEach(_=>{_.dim=sh(_.m,_.dep),_.flat==null&&(_.flat=_.dim.thick>(_.dep||0)+1),_.ukos=_.flat?_.dim.ang.map(y=>({ang:y.ang,end:y.end,flat:!0})):_.dim.bev,_.rez=_.flat?_.dim.bev.map(y=>({ang:y.ang,end:y.end})):_.dim.ang}),!x&&p&&p.cut.length){let _=v=>/Horn/.test(v||"")?"O":/Doln/.test(v||"")?"U":"W",y=p.cut.map(v=>({c:v,n:v.total!=null?v.total/Math.max(1,o[c.mark]):99}));g.filter(v=>!v.ply).sort((v,A)=>A.dim.len-v.dim.len).forEach(v=>{let A=Math.round(v.dim.len),k=v.dim.lenC==null?null:Math.round(v.dim.lenC),C=y.filter(w=>w.n>0&&w.c.len!=null&&Math.abs(w.c.len-A)<=1&&(!w.c.b||w.c.b===v.b&&w.c.h===v.h)&&(w.c.lenC==null||k==null||Math.abs(w.c.lenC-k)<=1)).sort((w,M)=>(_(M.c.kind)===_(v.kind))-(_(w.c.kind)===_(v.kind))||Math.abs(w.c.len-A)-Math.abs(M.c.len-A));if(!C.length)return;let D=C[0];D.n--,v.label=D.c.label,v.kind=D.c.kind,v.byPdf=!0,g.filter(w=>w.ply&&w.i!==v.i&&w.m.V===v.m.V).forEach(w=>{w.label=v.label,w.kind=v.kind})})}let m=(c.plates||[]).filter(_=>_.at).map(_=>({type:_.type,gauge:_.gauge,w:_.w,l:_.l,at:_.at,a:_.a||0}));return{mark:c.mark,F:c,S:d,MX:x,PV:p,count:o[c.mark],mem:g,plates:m,box:c.box,lie:!!(d&&d.lie),brace:!!c.brace,span:c.box[2]-c.box[0],height:c.box[3]-c.box[1],tlc:i&&i[c.mark]?i[c.mark].count:null}}).sort((c,d)=>c.mark.localeCompare(d.mark,"sk",{numeric:!0})),f={job:n.meta&&n.meta.JobNo||"",meta:n.meta||{},pmr:n,sol:l,sol0:s,useMx:u,types:h,byMark:r,mxf:t,vyr:e,tl:i};return f.chk=Sv(f),f}var of=(n,t)=>n==null||n===t.plan||n===t.plan*(t.ply||1);function Sv(n){let t={};if(n.types.forEach(e=>{t[e.mark]={mxf:null,cut:[],plates:null,count:{plan:e.count,ply:e.S&&e.S.ply||1,pdf:e.PV?e.PV.count:null,tl:e.tlc}}}),n.mxf){let e=(n.sol0||n.sol).map(l=>({S:l,V:l.members.map(u=>u.V.map(h=>Ve(l,h)))})),i=Math.min(...n.mxf.inst.flatMap(l=>(n.mxf.frames[l.name]||{members:[]}).members.flatMap(u=>wi(u).map(h=>Er(l,h,h[2])[2])))),s=Math.min(...e.flatMap(l=>l.V.flat().map(u=>u[2]))),r=i-s,o=l=>[0,1,2].map(u=>l.reduce((h,f)=>h+f[u],0)/(l.length||1)),a=new Set;n.mxf.inst.forEach(l=>{let u=n.mxf.frames[l.name],h=qi(l.name);if(!u||!t[h])return;let f=t[h].mxf=t[h].mxf||{n:0,max:0,bad:[],miss:0},c=u.members.map(g=>({q:g,V:wi(g).map(m=>Er(l,m,m[2]))})),d=o(c.flatMap(g=>g.V)),p=null;if(e.forEach((g,m)=>{if(a.has(m)||g.S.tm!==h)return;let _=o(g.V.flat()),y=Math.hypot(_[0]-d[0],_[1]-d[1],_[2]+r-d[2]);(!p||y<p.d)&&(p={o:g,k:m,d:y})}),f.n++,!p){f.miss++;return}a.add(p.k);let x=p.o.V.map(g=>g.map(m=>[m[0],m[1],m[2]+r]));c.forEach(g=>{let m=1/0;x.forEach(_=>{m=Math.min(m,Ev(g.V,_))}),f.max=Math.max(f.max,m),m>1.5&&f.bad.push({label:g.q.name,dev:ea(m),bev:!!g.q.B})})}),Object.values(t).forEach(l=>{if(l.mxf){l.mxf.max=ea(l.mxf.max);let u=new Set;l.mxf.bad=l.mxf.bad.filter(h=>{let f=h.label;return u.has(f)?!1:(u.add(f),!0)})}})}return n.types.forEach(e=>{let i=e.PV,s=t[e.mark];if(!i||!i.cut.length)return;let r=e.S&&e.S.ply||1,o={};e.mem.forEach(h=>{o[h.i]=h});let a=[];n.sol.filter(h=>h.tm===e.mark).forEach(h=>h.members.forEach((f,c)=>{let d=n.useMx?(()=>{let x=f.mxq;return{label:f.label,kind:f.kind,b:x.b,h:x.h,dep:x.flat?x.b:x.h,ukos:null,np:x.ply}})():o[c];if(!d||d.ply)return;let p=h===e.S&&!n.useMx?d.dim:sh(f,d.dep);a.push({label:d.label,kind:d.kind,b:d.b,h:d.h,dim:p,ukos:d.ukos,np:d.np})}));let l={};a.forEach(h=>{(l[h.label]=l[h.label]||[]).push(h)});let u={};i.cut.forEach(h=>{(u[h.label]=u[h.label]||[]).push(h)}),Object.entries(u).forEach(([h,f])=>{let c=l[h]||[],d=c.map(M=>Math.round(M.dim.len)),p=c.map(M=>M.dim.lenC==null?null:Math.round(M.dim.lenC)),x=f.map(M=>M.len).filter(M=>M!=null),g=(M,S)=>M.some(I=>I!=null&&Math.abs(I-S)<=1),m=c.length&&x.length&&d.every(M=>g(x,M))&&x.every(M=>g(d,M)),_=f.map(M=>M.lenC).filter(M=>M!=null),y=!_.length||c.length&&_.every(M=>g(p,M)),v=f.some(M=>M.total==null)?null:f.reduce((M,S)=>M+S.total,0),A=!c.length||v==null||(n.useMx?c.reduce((M,S)=>M+(S.np||1),0):c.length*r)===v,k=f[0],C=!c.length||!k.b||c.every(M=>M.b===k.b&&M.h===k.h),D=[...new Set(c.flatMap(M=>M.dim.ang.map(S=>S.ang).concat(M.dim.bev.map(S=>S.ang))))],w=!c.length||f.every(M=>(M.ang||[]).every(S=>D.some(I=>Math.abs(I-S)<=.25||Math.abs(90-I-S)<=.25)));s.cut.push({label:h,kind:k.kind,pdf:{len:[...new Set(x)].join("/")||null,lenC:[...new Set(_)].join("/")||null,b:k.b,h:k.h,total:v,ang:[...new Set(f.flatMap(M=>M.ang||[]))]},our:{n:c.length,len:[...new Set(d)],lenC:[...new Set(p)],b:c[0]&&c[0].b,h:c[0]&&c[0].h,bev:[...new Set(c.flatMap(M=>(M.ukos||[]).map(S=>S.ang)))],ang:D},ok:!!(m&&y&&A&&C),okL:m,okC:y,okN:A,okS:C,okA:w})}),Object.keys(l).forEach(h=>{u[h]||s.cut.push({label:h,kind:l[h][0].kind,pdf:null,our:{n:l[h].length,len:[...new Set(l[h].map(f=>Math.round(f.dim.len)))]},ok:!1,miss:"pdf"})})}),n.types.forEach(e=>{let i=e.PV;if(!i)return;let s={},r=h=>Math.round(h/5)*5,o=(h,f,c)=>`${h}|${r(Math.min(f,c))}\xD7${r(Math.max(f,c))}`,a={};n.useMx?n.sol.filter(h=>h.tm===e.mark).forEach(h=>(h.plates||[]).forEach(f=>{let c=o(f.gauge,f.w,f.l);a[c]=a[c]||f.type,s[c]=(s[c]||0)+2*(h.ply||1)})):e.plates.forEach(h=>{let f=`${h.gauge}|${h.type}`;s[f]=(s[f]||0)+2*e.count});let l={};i.plates.forEach(h=>{let f=n.useMx?o(h.gauge,h.w,h.l):`${h.gauge}|${h.name}`;n.useMx&&(a[f]=h.name),l[f]=(l[f]||0)+h.qty});let u=[...new Set([...Object.keys(s),...Object.keys(l)])].sort();t[e.mark].plates={rows:u.map(h=>({k:a[h]?h.split("|")[0]+"|"+a[h]:h,our:s[h]||0,pdf:l[h]||0})),ok:u.every(h=>(s[h]||0)===(l[h]||0))}}),n.useMx&&n.types.forEach(e=>{let i=t[e.mark];i.count.pmr=e.count0,i.pmrDiff=i.mxf&&i.mxf.max>1.5||e.count0!==e.count?{n:e.count0,max:i.mxf?i.mxf.max:null,bad:i.mxf?i.mxf.bad:[]}:null,i.mxf0=i.mxf,i.mxf=null}),Object.values(t).forEach(e=>{e.ok=(!e.mxf||e.mxf.max<=1.5)&&e.cut.every(i=>i.ok)&&(!e.plates||e.plates.ok)&&of(e.count.pdf,e.count)&&of(e.count.tl,e.count)}),t}var na=[{k:"sp",n:"Zavetrenie spodn\xE9ho p\xE1su",col:3108816,css:"#2F6FD0"},{k:"dg",n:"Zavetrenie diagon\xE1l",col:13646380,css:"#D03A2C"},{k:"pd",n:"Pozd\u013A\u017Ene zavetrenie diagon\xE1l",col:14715422,css:"#E08A1E"},{k:"hp",n:"Pozd\u013A\u017Ene zavetrenie horn\xE9ho p\xE1su",col:4102730,css:"#3E9A4A"}],oh=(n,t)=>[n[0]-t[0],n[1]-t[1],n[2]-t[2]],wv=(n,t)=>n[0]*t[0]+n[1]*t[1],rh=n=>{let t=Math.hypot(...n)||1;return n.map(e=>e/t)},lf=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]];function Tv(n,t){let e=[],i=t.a,s=t.b,r=oh(s,i);return n.sol.forEach(o=>{if(o.lie||Math.abs(o.s||0)>1e-6)return;let a=n.byMark[o.tm];if(!a||a.brace)return;let l=r[0]*o.n[0]+r[1]*o.n[1];if(Math.abs(l)<1e-6)return;let u=((o.P0[0]-i[0])*o.n[0]+(o.P0[1]-i[1])*o.n[1])/l;if(u<-.02||u>1.02)return;let h=[i[0]+r[0]*u,i[1]+r[1]*u,i[2]+r[2]*u],f=wv(oh(h,[o.P0[0],o.P0[1],0]),o.u)/(o.c||1);if(f<a.box[0]-30||f>a.box[2]+30)return;let c=si(a.members,f);if(!c)return;let d=h[2]-(o.z||0);e.push({lo:c[0],hi:c[1],y:d})}),e}function Xs(n,t){let e=Tv(n,t),i=Math.abs(t.b[2]-t.a[2])<50,s=e.length&&e.every(o=>o.hi-o.y<160),r=e.length&&e.filter(o=>o.y-o.lo<260).length>=e.length/2;return s?"hp":i?r||!e.length?"sp":"pd":"dg"}function ia(n,t){let e=rh(oh(n.b,n.a)),i=[-e[2]*e[0],-e[2]*e[1],1-e[2]*e[2]];Math.hypot(...i)<1e-6&&(i=[1,0,0]),i=rh(i);let s=lf(e,i),r=(n.r||0)*Math.PI/180;t==="sp"&&(r=Math.PI/2);let o=rh(i.map((l,u)=>Math.cos(r)*l-Math.sin(r)*s[u])),a=lf(e,o);return{X:e,H:o,T:a,h:Math.max(n.w,n.h),t:Math.min(n.w,n.h)}}var Yt=(n,t,e,i,s,r={})=>Object.assign({id:n,sk:t,hu:e,g:i,k:s},r),Av=(n,t)=>Yt("THT"+n+"-"+t,`THT \xD8${n},0-${t}`,`T\xE1ny\xE9rfej\u0171 facsavar \xD8${n},0-${t}`,"sp","tht",{d:n,l:t}),cf=[Yt("KONVEX4-40","Konvex \xD84,0-40","Bord\xE1sszeg \xD84,0-40","sp","klin",{d:4,l:40}),...[[6,80],[6,100],[6,120],[6,180],[8,80],[8,100],[8,120],[8,140],[8,160],[8,180],[8,200],[8,240],[8,260],[8,280],[8,300],[8,320],[8,360],[8,400]].map(([n,t])=>Av(n,t)),Yt("VGZ7-180","VGZ \xD87,0-180","VGZ \xD87,0-180","sp","tht",{d:7,l:180}),Yt("KOTVA10-180","Kotva M10-180","Alapcsavar M10-180","sp","kotva",{d:10,l:180}),Yt("KOTVA12-180","Kotva M12-180","Alapcsavar M12-180","sp","kotva",{d:12,l:180}),Yt("KOTVA12-180CH","Kotva M12-180 chemick\xE1","Alapcsavar M12-180 k\xE9miai","sp","kotva",{d:12,l:180}),Yt("KOTVA12-280","Kotva M12-280","Alapcsavar M12-280","sp","kotva",{d:12,l:280}),Yt("KOTVA10-120","Kotva M10-120","Alapcsavar M10-120","sp","kotva",{d:10,l:120}),Yt("KOTVA10-120CHS","Kotva M10-120 chem. so sitkom","Alapcsavar M10-120 k\xE9miai kos\xE1rral","sp","kotva",{d:10,l:120}),Yt("KOTVA10-120CH","Kotva M10-120 chemick\xE1","Alapcsavar M10-120 k\xE9miai","sp","kotva",{d:10,l:120}),Yt("KOTVA16-125","Kotva M16-125","Alapcsavar M16-125","sp","kotva",{d:16,l:125}),Yt("KOTVA16-200","Kotva M16-200","Alapcsavar M16-200","sp","kotva",{d:16,l:200}),Yt("TYC12-1M","Z\xE1vitov\xE1 ty\u010D M12-1m","Menetes sz\xE1r M12 dl.1 m","sp","tyc",{d:12,l:1e3}),Yt("HMOZ12","Mosadzn\xE1 rozpern\xE1 kotva M12","S\xE1rgar\xE9z d\xFCbel M12","sp","hmoz",{d:12,l:50}),Yt("CHEM","Chemick\xE9 lepidlo","Vegyi r\xF6gz\xEDt\xE9s","sp","chem"),Yt("MSKR12","Metrick\xE1 skrutka M12","Metrikus csavar M12","sp","skr",{d:12,l:120}),Yt("MSKR12-80","Metrick\xE1 skrutka M12-80","Metrikus csavar M12-80","sp","skr",{d:12,l:80}),Yt("MSKR12-120","Metrick\xE1 skrutka M12-120","Metrikus csavar M12-120","sp","skr",{d:12,l:120}),Yt("MSKR10-120","Metrick\xE1 skrutka M10-120","Metrikus csavar M10-120","sp","skr",{d:10,l:120}),Yt("MSKR10-160","Metrick\xE1 skrutka M10-160","Metrikus csavar M10-160","sp","skr",{d:10,l:160}),Yt("MSKR10-180","Metrick\xE1 skrutka M10-180","Metrikus csavar M10-180","sp","skr",{d:10,l:180}),Yt("RAMHM12","R\xE1mov\xE1 hmo\u017Edienka M12 so \u0161es\u0165hrannou hlavou","Keretd\xFCbel M12 hatlapfej\u0171","sp","hmoz",{d:12,l:120}),Yt("UHOL05-21","Mal\xFD uho\u013En\xEDk 05_21","Sarok\xF6sszek\xF6t\u0151 (kicsi)","kov","uhol",{a:70,b:70,w:55,t:2}),Yt("UHOL05-22","Stredn\xFD uho\u013En\xEDk 05_22","Sarok\xF6sszek\xF6t\u0151 (k\xF6zepes)","kov","uhol",{a:90,b:90,w:65,t:2.5}),Yt("UHOL05-23","Ve\u013Ek\xFD uho\u013En\xEDk 05_23","Sarok\xF6sszek\xF6t\u0151 (nagy)","kov","uhol",{a:105,b:105,w:90,t:3}),Yt("SPOJKA05-31","Krokvov\xE1 spojka 05_31","Szarufa csatlakoz\xF3 05_31","kov","spojka",{a:170,b:35,w:35,t:2}),Yt("PAS40","Zavetrovac\xED p\xE1s 40mm dl.0,3m","Merev\xEDt\u0151 szalag 40mm hossz-0,3m","kov","pas",{w:40,l:300,t:2}),Yt("STRM50-135","Strme\u0148 50x135","Gerendapapucs 50x135","kov","strm",{w:50,h:135,t:2}),Yt("STRM60-120","Strme\u0148 60x120","Gerendapapucs 60x120","kov","strm",{w:60,h:120,t:2}),Yt("STRM100-135","Strme\u0148 100x135","Gerendapapucs 100x135","kov","strm",{w:100,h:135,t:2}),Yt("STRMV140-140","Strme\u0148 vonkaj\u0161\xED 140x140","K\xFCls\u0151 gerendapapucs 140x140","kov","strm",{w:140,h:140,t:2.5}),Yt("STRML140-140","Strme\u0148 \u013Eav\xFD 140x140","Balos gerendapapucs 140x140","kov","strm",{w:140,h:140,t:2.5}),Yt("STRMP140-140","Strme\u0148 prav\xFD 140x140","Jobbos gerendapapucs 140x140","kov","strm",{w:140,h:140,t:2.5}),Yt("STRMV-MAX","Strme\u0148 vonkaj\u0161\xED najv\xE4\u010D\u0161\xED","Gerendapapucs - legnagyobb k\xFCls\u0151","kov","strm",{w:160,h:200,t:3}),Yt("STRMI-MAX","Strme\u0148 vn\xFAtorn\xFD najv\xE4\u010D\u0161\xED","Gerendapapucs - legnagyobb bels\u0151","kov","strm",{w:160,h:200,t:3}),Yt("STRMI140-200","Strme\u0148 vn\xFAtorn\xFD 140x200","Bels\u0151 gerendapapucs 140x200","kov","strm",{w:140,h:200,t:2.5}),Yt("STRML140-200","Strme\u0148 \u013Eav\xFD 140x200","Balos gerendapapucs 140x200","kov","strm",{w:140,h:200,t:2.5}),Yt("STRMP140-200","Strme\u0148 prav\xFD 140x200","Jobbos gerendapapucs 140x200","kov","strm",{w:140,h:200,t:2.5}),Yt("PLAT100-8","Oce\u013Eov\xE1 plat\u0148a 100\xD7100\xD78","Ac\xE9llemez 100\xD7100\xD78","kov","plat",{w:100,h:100,t:8}),Yt("PLAT120-10","Oce\u013Eov\xE1 plat\u0148a 120\xD7120\xD710","Ac\xE9llemez 120\xD7120\xD710","kov","plat",{w:120,h:120,t:10}),Yt("PLAT140-10","Oce\u013Eov\xE1 plat\u0148a 140\xD7140\xD710","Ac\xE9llemez 140\xD7140\xD710","kov","plat",{w:140,h:140,t:10}),Yt("PATKA","P\xE4tka st\u013Apa","Oszloptalp","kov","patka",{w:140,h:150,t:4}),Yt("ZAVES350","Atyp. z\xE1ves 350mm","Atipikus gerendapapucs 350mm","kov","strm",{w:50,h:350,t:3}),Yt("ZAVES350M","Atyp. z\xE1ves modifikovan\xFD 350mm","Atipikus gerendapapucs m\xF3dos\xEDtott 350mm","kov","strm",{w:50,h:350,t:3}),Yt("BKP135","Uholn\xEDk BKP 135mm","Sz\xF6gvas BKP 135mm","kov","uhol",{a:135,b:135,w:60,t:3}),...[8,10,12,14,16,18,20,22,24,27,30].flatMap(n=>[Yt("MAT"+n,"Matica M"+n,"Hatlap\xFA anya M"+n,"dop","mat",{d:n}),Yt("PODV"+n,"Ve\u013Ek\xE1 podlo\u017Eka M"+n,"Nagy al\xE1t\xE9t M"+n,"dop","pod",{d:n,w:n*3.7}),Yt("PODM"+n,"Mal\xE1 podlo\u017Eka M"+n,"Kis al\xE1t\xE9t M"+n,"dop","pod",{d:n,w:n*2.1})])],ra=[["A","Kotvenie"],["B","THT skrutky"],["C","Zavetrovac\xED p\xE1s"],["D","Uho\u013En\xEDky"],["E","Krokvov\xE1 spojka"],["F","Zavetrovac\xED v\xE4zn\xEDk"],["G","\u010Ciapka"],["H","Detail"],["I","V\xFDnimo\u010Dn\xE9"]],oa={ul:"v\xE4zn\xEDk na pom\xFArnici",vv:"v\xE4zn\xEDk na v\xE4zn\xEDku",zv:"zavetrenie na v\xE4zn\xEDku","*":"kdeko\u013Evek"},Qt=(n,t,e,i)=>({id:n,g:n[0],kd:t,it:e.map(([s,r])=>({pr:s,n:r})),sk:i||""}),ah=[Qt("A01","ul",[["KOTVA12-180",1],["PODV12",1]],"kotva pom\xFArnice"),Qt("A02","ul",[["TYC12-1M",1],["PODV12",1],["MAT12",1],["HMOZ12",1]],"z\xE1vitov\xE1 ty\u010D + rozpern\xE1 kotva"),Qt("A03","ul",[["TYC12-1M",1],["PODV12",1],["MAT12",1],["CHEM",1]],"z\xE1vitov\xE1 ty\u010D + chemick\xE1 kotva"),Qt("B01","ul",[["THT6-100",2]],"THT do pom\xFArnice"),Qt("B02","ul",[["THT8-120",2]],"THT do pom\xFArnice"),Qt("B03","ul",[["THT6-100",4]],"THT do pom\xFArnice"),Qt("B04","ul",[["THT6-120",2]],"THT do pom\xFArnice"),Qt("C01","ul",[["KONVEX4-40",16],["PAS40",2]],"zavetrovac\xED p\xE1s obojstranne"),Qt("C02","ul",[["KONVEX4-40",8],["PAS40",1]],"zavetrovac\xED p\xE1s jednostranne"),Qt("D01","ul",[["KONVEX4-40",16],["UHOL05-21",2]],"2 uho\u013En\xEDky"),Qt("D02","vv",[["KONVEX4-40",16],["UHOL05-21",2]],"2 uho\u013En\xEDky"),Qt("D03","ul",[["KONVEX4-40",32],["UHOL05-21",4]],"4 uho\u013En\xEDky"),Qt("D04","ul",[["KONVEX4-40",8],["UHOL05-21",1]],"1 uho\u013En\xEDk"),Qt("D05","vv",[["KONVEX4-40",8],["UHOL05-21",1]],"1 uho\u013En\xEDk"),Qt("D06","vv",[["KONVEX4-40",16],["UHOL05-21",2]],"2 uho\u013En\xEDky"),Qt("E01","ul",[["KONVEX4-40",8],["SPOJKA05-31",1]],"krokvov\xE1 spojka"),Qt("E02","ul",[["KONVEX4-40",16],["SPOJKA05-31",2]],"2 krokvov\xE9 spojky"),Qt("F01","zv",[["THT6-120",7]],"zavetrovac\xED v\xE4zn\xEDk bez OSB"),Qt("F02","zv",[["THT6-120",7]],"zavetrovac\xED v\xE4zn\xEDk bez OSB"),Qt("F03","zv",[["THT6-120",7]],"zavetrovac\xED v\xE4zn\xEDk bez OSB"),Qt("F04","zv",[["THT6-180",7]],"zavetrovac\xED v\xE4zn\xEDk s OSB"),Qt("F05","zv",[["THT6-180",7]],"zavetrovac\xED v\xE4zn\xEDk s OSB"),Qt("F06","zv",[["THT6-180",7]],"zavetrovac\xED v\xE4zn\xEDk s OSB"),Qt("F07","zv",[["THT6-120",1]],"zavetrenie \u2013 1 THT"),Qt("F08","zv",[["THT6-180",1]],"zavetrenie \u2013 1 THT cez OSB"),Qt("G01","vv",[["THT8-160",2]],"\u010Diapka"),Qt("G02","vv",[["THT8-120",2]],"\u010Diapka"),Qt("G03","vv",[["KONVEX4-40",8],["UHOL05-21",1]],"\u010Diapka s uho\u013En\xEDkom"),Qt("H01","*",[["KONVEX4-40",2],["STRMV140-140",1]],"strme\u0148 140\xD7140"),Qt("H02","*",[["KONVEX4-40",2],["STRM50-135",1]],"strme\u0148 50\xD7135"),Qt("H03","*",[["KOTVA10-120",4],["PODM10",8],["PATKA",2]],"p\xE4tky st\u013Apa"),Qt("H04","*",[["THT8-100",1]],"THT"),Qt("H05","*",[["THT8-400",2]],"dlh\xE9 THT"),Qt("H06","*",[["KOTVA10-120CHS",2],["PODV10",2],["STRMV140-140",1]],"strme\u0148 na chemick\xFDch kotv\xE1ch"),Qt("H07","*",[["KOTVA10-120CHS",2],["PODV10",2],["STRMV-MAX",1]],"ve\u013Ek\xFD strme\u0148 na kotv\xE1ch"),Qt("H08","*",[["STRMI-MAX",1]],"vn\xFAtorn\xFD strme\u0148"),Qt("I01","*",[["THT8-100",1]],""),Qt("I02","*",[["THT8-260",1]],""),Qt("I08","*",[["KOTVA12-180",1],["PODV12",1]],""),Qt("I09","*",[["MSKR10-120",4],["STRM50-135",1],["PODV10",4],["MAT10",4]],"strme\u0148 na skrutk\xE1ch")],lh={A:"#7B3FA0",B:"#1F5FA8",C:"#2E7D4F",D:"#C62828",E:"#B8860B",F:"#00838F",G:"#6D4C41",H:"#D84315",I:"#455A64"};function ch(n,t,e,i,s){s=s||lh[n]||"#333";let r=a=>`stroke="${s}" stroke-width="${a||1.2}" fill="none" vector-effect="non-scaling-stroke"`,o=a=>a.toFixed(1);switch(n){case"A":return`<rect x="${o(t-i)}" y="${o(e-i)}" width="${o(2*i)}" height="${o(2*i)}" ${r()}/><line x1="${o(t-i)}" y1="${o(e-i)}" x2="${o(t+i)}" y2="${o(e+i)}" ${r()}/><line x1="${o(t-i)}" y1="${o(e+i)}" x2="${o(t+i)}" y2="${o(e-i)}" ${r()}/>`;case"B":return`<line x1="${o(t-i)}" y1="${o(e-i)}" x2="${o(t+i)}" y2="${o(e+i)}" ${r(1.6)}/><line x1="${o(t-i)}" y1="${o(e+i)}" x2="${o(t+i)}" y2="${o(e-i)}" ${r(1.6)}/>`;case"C":return`<polygon points="${o(t)},${o(e-i)} ${o(t+i)},${o(e+i*.8)} ${o(t-i)},${o(e+i*.8)}" ${r()}/>`;case"D":return`<path d="M${o(t-i)} ${o(e-i)}V${o(e+i)}H${o(t+i)}" ${r(1.6)}/>`;case"E":return`<polygon points="${o(t)},${o(e-i)} ${o(t+i)},${o(e)} ${o(t)},${o(e+i)} ${o(t-i)},${o(e)}" ${r()}/>`;case"F":return`<circle cx="${o(t)}" cy="${o(e)}" r="${o(i)}" ${r()}/><line x1="${o(t-i)}" y1="${o(e)}" x2="${o(t+i)}" y2="${o(e)}" ${r()}/>`;case"G":return`<path d="M${o(t-i)} ${o(e+i*.6)}L${o(t)} ${o(e-i)}L${o(t+i)} ${o(e+i*.6)}" ${r(1.6)}/>`;case"H":return`<polygon points="${[0,1,2,3,4].map(a=>{let l=-Math.PI/2+a*4*Math.PI/5;return o(t+i*Math.cos(l))+","+o(e+i*Math.sin(l))}).join(" ")}" ${r()}/>`;default:return`<circle cx="${o(t)}" cy="${o(e)}" r="${o(i)}" ${r()}/><circle cx="${o(t)}" cy="${o(e)}" r="${o(i*.4)}" fill="${s}"/>`}}var sa=n=>JSON.parse(JSON.stringify(n)),wr=()=>{let n=Ta();return n.spj||(n.spj={pr:{},ty:{}}),n.spj.pr=n.spj.pr||{},n.spj.ty=n.spj.ty||{},n.spj};function Bn(){let n=(Ta()||{}).spj||{},t={},e={};return cf.forEach(i=>{t[i.id]=sa(i)}),ah.forEach(i=>{e[i.id]=sa(i)}),Object.entries(n.pr||{}).forEach(([i,s])=>{s===null?delete t[i]:t[i]=Object.assign(t[i]||{id:i},s,{own:!0})}),Object.entries(n.ty||{}).forEach(([i,s])=>{s===null?delete e[i]:e[i]=Object.assign(e[i]||{id:i,g:i[0]||"I",kd:"*",it:[],sk:""},s,{own:!0})}),{pr:t,ty:e}}var aa=n=>Object.values(n.ty).sort((t,e)=>t.id.localeCompare(e.id,"sk",{numeric:!0}));function hh(n){let t=wr(),e=sa(n);delete e.own,t.ty[n.id]=e,rs()}function hf(n){let t=wr();ah.some(e=>e.id===n)?t.ty[n]=null:delete t.ty[n],rs()}function uf(n){let t=wr(),e=sa(n);delete e.own,t.pr[n.id]=e,rs()}function df(n){let t=wr();cf.some(e=>e.id===n)?t.pr[n]=null:delete t.pr[n],rs()}function ff(n){let t=wr();delete t.ty[n],rs()}var pf=n=>ah.some(t=>t.id===n),uh=[["tht","THT skrutka"],["klin","klinec / konvex"],["skr","metrick\xE1 skrutka"],["kotva","kotva"],["tyc","z\xE1vitov\xE1 ty\u010D"],["hmoz","hmo\u017Edinka / rozpern\xE1 kotva"],["chem","chemick\xE9 lepidlo"],["mat","matica"],["pod","podlo\u017Eka"],["plat","oce\u013Eov\xE1 plat\u0148a"],["uhol","uho\u013En\xEDk"],["spojka","krokvov\xE1 spojka"],["pas","p\xE1s"],["strm","strme\u0148 / z\xE1ves"],["patka","p\xE4tka st\u013Apa"],["ine","in\xE9"]],la=[["sp","Spojovac\xED materi\xE1l"],["kov","Kovanie"],["dop","Doplnky"]];var Ti=(n,t)=>[n[0]-t[0],n[1]-t[1],(n[2]||0)-(t[2]||0)],ri=(n,t)=>n[0]*t[0]+n[1]*t[1],kv=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],mf=n=>{let t=Math.hypot(...n)||1;return n.map(e=>e/t)};function ca(n){return(n.pmr.layout.walls||[]).map((t,e)=>{if(!t.poly||t.poly.length<4)return null;let i=t.pl!=null||t.gap!=null;if(!(i?t.pl>1&&!t.tp&&(t.ph||0)>0:t.sup))return null;let s=t.poly,r=[(s[0][0]+s[1][0])/2,(s[0][1]+s[1][1])/2],o=[(s[3][0]+s[2][0])/2,(s[3][1]+s[2][1])/2];return{i:e,A:r,B:o,hw:(i?t.pl:t.pw||145)/2,top:(t.zt||0)-(i&&t.gap||0),ph:i?t.ph:45}}).filter(Boolean)}var gf=(n,t)=>{let e=n.members.filter(s=>/Doln/.test(s.kind||"")),i=e.length?si(e,t):null;return i?i[1]-i[0]:120},dh=new WeakMap,xf=new WeakMap;function Rv(n,t){if(!n.mx)return t;let e=xf.get(n);if(e)return e;let i=n.members.flatMap(s=>s.poly||[]);return e={members:n.members,box:i.length?[Math.min(...i.map(s=>s[0])),Math.min(...i.map(s=>s[1])),Math.max(...i.map(s=>s[0])),Math.max(...i.map(s=>s[1]))]:t.box,brace:t.brace},xf.set(n,e),e}function ha(n){if(dh.has(n))return dh.get(n);let t=[],e=ca(n),i=n.sol.map((o,a)=>({S:o,k:a,F:n.byMark[o.tm]&&Rv(o,n.byMark[o.tm])})).filter(o=>o.F&&!o.S.lie&&Math.abs(o.S.s||0)<1e-6&&Math.hypot(o.S.u[0],o.S.u[1])>.5),s=(o,a)=>{let l=[0,0,1],u=mf(kv(l,o));return{at:a,X:o,Y:u,Z:l}};i.forEach(({S:o,k:a,F:l})=>{if(l.brace||l.members.length<2)return;let u=o.c||1;e.forEach(h=>{let f=Ti(h.B,h.A),c=Math.hypot(f[0],f[1]);if(c<1)return;let d=[f[0]/c,f[1]/c],p=o.u[0]*d[1]-o.u[1]*d[0];if(Math.abs(p)<.05)return;let x=Ti(h.A,o.P0),g=(x[0]*d[1]-x[1]*d[0])/p,m=(x[0]*o.u[1]-x[1]*o.u[0])/p;if(m<-h.hw||m>c+h.hw)return;let _=g/u;if(_<l.box[0]-40||_>l.box[2]+40)return;let y=si(l.members,Math.min(l.box[2]-1,Math.max(l.box[0]+1,_)));if(!y||Math.abs(o.z+y[0]-h.top)>120)return;let v=[o.P0[0]+o.u[0]*g,o.P0[1]+o.u[1]*g,h.top],A=s([o.u[0],o.u[1],0],v),k=_-l.box[0]<600||l.box[2]-_<600,C=o.w2;if(o.mx){let{o:D,ex:w,ey:M,ez:S}=o.mx,I=[];if(o.members.forEach(L=>L.V.forEach(Z=>{let U=[0,1,2].map(V=>D[V]+Z[0]*w[V]+Z[1]*M[V]+Z[2]*S[V]),T=Ti(U,v);Math.abs(ri(T,A.X))<h.hw+30&&T[2]<400&&I.push(ri(T,A.Y))})),I.length){let L=Math.min(...I),Z=Math.max(...I);C=(Z-L)/2;let U=(L+Z)/2;Math.abs(U)>.5&&(v[0]+=A.Y[0]*U,v[1]+=A.Y[1]*U)}}t.push(Object.assign(A,{key:`ul:${a}:${h.i}`,kd:"ul",k:a,tm:o.tm,w2:C,hB:gf(l,_),hw:h.hw,he:Math.abs(ri(o.u,d))<.3?"k":"s",end:k}))})});let r={};return t.filter(o=>o.kd==="ul").forEach(o=>{let a=o.key.split(":")[2];(r[a]=r[a]||[]).push(o)}),Object.values(r).forEach(o=>{let a=e.find(c=>c.i===+o[0].key.split(":")[2]);if(!a)return;let l=Ti(a.B,a.A),u=Math.hypot(l[0],l[1])||1,h=[l[0]/u,l[1]/u],f=o.map(c=>({c,s:ri(Ti(c.at,a.A),h)})).sort((c,d)=>c.s-d.s);f.forEach((c,d)=>{let p=f[d+1],x=f[d-1],g=ri(c.c.Y,h)>=0?1:-1,m=p&&p.s-c.s>2*(c.c.w2||22)+60?(p.s-c.s)/2:x&&c.s-x.s>2*(c.c.w2||22)+60?-(c.s-x.s)/2:null;m!=null&&Math.abs(m)>900&&(m=Math.sign(m)*500),m!=null&&(c.c.mid=Math.round(m*g))})}),i.forEach(({S:o,k:a,F:l})=>{let u=o.c||1;[0,1].forEach(h=>{let f=h?l.box[2]:l.box[0],c=[o.P0[0]+o.u[0]*f*u,o.P0[1]+o.u[1]*f*u];i.forEach(d=>{if(d.k===a||Math.abs(ri(d.S.u,o.u))>.97)return;let p=d.S,x=Ti(c,p.P0),g=ri(x,p.n),m=ri(x,p.u)/(p.c||1);if(Math.abs(g)>p.w2+40||m<d.F.box[0]-20||m>d.F.box[2]+20)return;let _=si(l.members,h?f-30:f+30);if(!_)return;let y=[c[0],c[1],o.z+_[0]],v=h?[o.u[0],o.u[1],0]:[-o.u[0],-o.u[1],0];t.push(Object.assign(s(v,y),{key:`vv:${a}:${h}:${d.k}`,kd:"vv",k:a,tm:o.tm,host:d.S.tm,w2:o.w2,hB:gf(l,h?f-30:f+30),hw:p.w2,end:!0}))})})}),(n.pmr.layout.braces||[]).forEach((o,a)=>{let l=Ti(o.b,o.a),u=Xs(n,o);i.forEach(({S:h,k:f,F:c})=>{if(c.brace)return;let d=l[0]*h.n[0]+l[1]*h.n[1];if(Math.abs(d)<1e-6)return;let p=((h.P0[0]-o.a[0])*h.n[0]+(h.P0[1]-o.a[1])*h.n[1])/d;if(p<-.01||p>1.01)return;let x=[o.a[0]+l[0]*p,o.a[1]+l[1]*p,o.a[2]+l[2]*p],g=ri(Ti(x,h.P0),h.u)/(h.c||1);g<c.box[0]-30||g>c.box[2]+30||t.push(Object.assign(s([h.u[0],h.u[1],0],x),{key:`zv:${a}:${f}`,kd:"zv",k:f,tm:h.tm,bk:u,w2:h.w2,hB:Math.min(o.w,o.h),hw:Math.max(o.w,o.h)/2,bd:mf(l)}))})}),dh.set(n,t),t}var Ji=n=>n.kd==="ul"?`ul|${n.tm}|${n.end?"e":"m"}|${n.he}`:n.kd==="vv"?`vv|${n.tm}|${n.host}`:`zv|${n.tm}|${n.bk}`,Tr={polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4},Ar={zinc:()=>new Re(Object.assign({color:12831697,metalness:.65,roughness:.35},Tr)),steel:()=>new Re(Object.assign({color:7305343,metalness:.6,roughness:.4},Tr)),nail:()=>new Re(Object.assign({color:10134441,metalness:.5,roughness:.45},Tr)),hl:()=>new Re(Object.assign({color:15233804,metalness:.3,roughness:.45,emissive:4200448},Tr)),bad:()=>new Re(Object.assign({color:12986408,metalness:.2,roughness:.5},Tr))};function yf(n,t){let e={},i={};(n.list||[]).forEach(l=>{if(l.pr){l.sub||(i[l.pr]=(i[l.pr]||0)+1,(l.acc||[]).forEach(u=>{i[u.pr]=(i[u.pr]||0)+(u.n||1)}));return}e[l.t]=(e[l.t]||0)+(l.n||1)});let s=Object.entries(e).map(([l,u])=>({t:l,n:u,ty:t.ty[l]})).sort((l,u)=>l.t.localeCompare(u.t,"sk",{numeric:!0})),r={};s.forEach(l=>(l.ty?l.ty.it:[]).forEach(u=>{let h=t.pr[u.pr];h&&(r[u.pr]=r[u.pr]||{p:h,n:0},r[u.pr].n+=u.n*l.n)})),Object.entries(i).forEach(([l,u])=>{let h=t.pr[l];h&&(r[l]=r[l]||{p:h,n:0},r[l].n+=u)});let o=Object.values(r).sort((l,u)=>l.p.g.localeCompare(u.p.g)||l.p.sk.localeCompare(u.p.sk,"sk",{numeric:!0})),a=o.filter(l=>/konvex/i.test(l.p.sk)).reduce((l,u)=>l+u.n,0);return{mont:s,loose:Object.entries(i).map(([l,u])=>({p:t.pr[l],id:l,n:u})).filter(l=>l.p),rows:o,plyn:a?Math.ceil(a/1250):0,konv:a}}function vf(n,t,e,i){if(i&&i.holes&&Math.abs((i.a||t)-t)<.5)return i.holes.map(l=>l.slice());let s=[],r=n>=80?13:11,o=Math.round(t*.6);s.push([0,o,r]);let a=n>=60?[n/2-9,n/2-21]:[n/2-8];for(let l=14;l<=t-8;l+=12)a.forEach(u=>[-1,1].forEach(h=>{let f=h*u;Math.hypot(f,l-o)>r/2+6&&s.push([f,l,5])}));return s}var Cv=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],ua=n=>{let t=Math.hypot(...n)||1;return n.map(e=>e/t)},fh=(n,t)=>n[0]*t[0]+n[1]*t[1]+n[2]*t[2],_f=new Set(["pod","mat","plat","chem"]),da=new Set(["tht","skr","klin","kotva","tyc","hmoz"]);function ph(n,t={},e=null){let i=[],s=n.k,r=n.d||6,o=n.l||100,a=(f,c,d,p=12)=>{let x=new pr(f,f,Math.max(.3,d-c),p);return x.rotateX(Math.PI/2),x.translate(0,0,(c+d)/2),x},l=(f,c,d,p,x,g)=>{let m=new Qe(Math.max(.3,c-f),Math.max(.3,p-d),Math.max(.3,g-x));return m.translate((f+c)/2,(d+p)/2,(x+g)/2),m},u=0,h=(t.acc||[]).map(f=>({a:f,p:e&&e.pr[f.pr]})).filter(f=>f.p);if(da.has(s))if(h.forEach(({a:f,p:c})=>{for(let d=0;d<Math.max(1,Math.min(4,f.n||1));d++)if(c.k==="plat"){let p=c.w||100,x=c.h||p,g=c.t||8;i.push({g:l(-p/2,p/2,-x/2,x/2,u-g,u),m:"steel"}),u-=g}else if(c.k==="pod"){let p=Math.max(2,(c.d||r)*.25);i.push({g:a((c.w||r*3)/2,u-p,u,18),m:"zinc"}),u-=p}else if(c.k==="mat"){let p=(c.d||r)*.8;i.push({g:a((c.d||r)*.92,u-p,u,6),m:"steel"}),u-=p}}),s==="tht")i.push({g:a(r/2,0,o-1),m:"steel"}),i.push({g:a(r*.35,o-1,o,6),m:"steel"}),i.push({g:a(r*1.25,u-2.2,u,18),m:"steel"});else if(s==="klin")i.push({g:a(r/2,0,o),m:"steel"}),i.push({g:a(r*1.15,u-1.2,u,12),m:"steel"});else if(s==="skr")i.push({g:a(r/2,u,o),m:"steel"}),i.push({g:a(r*.95,u-r*.65,u,6),m:"steel"});else{let f=s==="tyc"?Math.min(o,400):o,c=s==="hmoz"?0:r*.6;i.push({g:a(r/2,u-c,f),m:"steel"}),s==="kotva"&&!h.some(d=>d.p.k==="mat")&&i.push({g:a(r*.92,u-r*.8,u,6),m:"steel"})}else if(s==="uhol"||s==="spojka"){let f=n.a||70,c=n.b||70,d=n.w||55,p=n.t||2;i.push({g:l(-d/2,d/2,0,f,-p,0),m:"zinc"}),i.push({g:l(-d/2,d/2,0,p,-c,0),m:"zinc"});let x=t.kl!=null?t.kl:4,g=e&&Object.values(e.pr).find(m=>m.k==="klin")||{d:4,l:40};if(x>0){let m=vf(d,f,15,s==="uhol"&&Math.abs(f-70)<1?{a:70,holes:[[-15,64,5],[15,64,5],[-20,46,5],[20,46,5],[-10,37.5,5],[10,37.5,5],[-20,28,5],[20,28,5],[-20,10,5],[20,10,5]]}:null).filter(y=>y[2]<=6),_=(y,v)=>y.slice().sort((A,k)=>A[1]-k[1]).filter((A,k,C)=>k%Math.max(1,Math.floor(C.length/v))===0).slice(0,v);_(m,x).forEach(([y,v])=>{i.push({g:a(g.d/2,0,g.l,8).translate(y,v,0),m:"nail"}),i.push({g:a(g.d*1.1,-p-1,-p,8).translate(y,v,0),m:"nail"})}),_(m,x).forEach(([y,v])=>{let A=a(g.d/2,0,g.l,8);A.rotateX(Math.PI/2),A.translate(y,-.01,-Math.min(c-6,v)),i.push({g:A,m:"nail"})})}}else if(s==="pas"){let f=n.w||40,c=n.t||2;i.push({g:l(-f/2,f/2,0,t.len||o,-c,0),m:"zinc"})}else if(s==="strm"){let f=n.w||50,c=n.h||135,d=n.t||2;i.push({g:l(-f/2-d,-f/2,0,c,-60,0),m:"zinc"}),i.push({g:l(f/2,f/2+d,0,c,-60,0),m:"zinc"}),i.push({g:l(-f/2-d,f/2+d,-d,0,-60,0),m:"zinc"})}else if(s==="patka"){let f=n.w||140,c=n.t||4;i.push({g:l(-f/2,f/2,-f/2,f/2,-c,0),m:"steel"}),i.push({g:a(10,0,n.h||150,12),m:"steel"})}else if(s==="plat"){let f=n.w||100,c=n.h||f,d=n.t||8;i.push({g:l(-f/2,f/2,-c/2,c/2,-d,0),m:"steel"})}else i.push({g:l(-5,5,-5,5,-5,0),m:"zinc"});return i}function mh(n,t,e,i){e=ua(e),i=ua(i);let s=Cv(i,e),r=new re().makeBasis(new nt(...s),new nt(...i),new nt(...e));r.setPosition(t[0],t[1],t[2]);let o=new re().makeScale(.001,.001,.001).multiply(r);return n.forEach(a=>a.g.applyMatrix4(o)),n}var bf=(n,t,e)=>n==="h+"?t.hw||0:n==="h-"?-(t.hw||0):n==="w+"?t.w2||22.5:n==="w-"?-(t.w2||22.5):n==="b"?t.hB||120:n==="m"?t.mid!=null?t.mid:(t.w2||22.5)+150:0;function gh(n,t){let e=[0,1,2].map(s=>bf((n.rf||[])[s],t,s)+(n.p[s]||0)),i=s=>[0,1,2].map(r=>t.at[r]*(s===e?1:0)+t.X[r]*s[0]+t.Y[r]*s[1]+t.Z[r]*s[2]);return{P:[0,1,2].map(s=>t.at[s]+t.X[s]*e[0]+t.Y[s]*e[1]+t.Z[s]*e[2]),D:i(n.d),R:i(n.r),p:e}}function Mf(n,t,e,i,s){let r=[n[0]-i.at[0],n[1]-i.at[1],n[2]-i.at[2]],o=f=>[fh(f,i.X),fh(f,i.Y),fh(f,i.Z)],a=o(r),l=[0,0,0];i.hw&&Math.abs(Math.abs(a[0])-i.hw)<4&&(l[0]=a[0]>0?"h+":"h-"),Math.abs(Math.abs(a[1])-(i.w2||22.5))<4&&(l[1]=a[1]>0?"w+":"w-"),i.mid!=null&&Math.abs(a[1]-i.mid)<4&&(l[1]="m"),i.hB&&Math.abs(a[2]-i.hB)<4&&(l[2]="b");let u=a.map((f,c)=>Math.round((f-bf(l[c],i,c))*10)/10),h=f=>f.map(c=>Math.round(c*1e5)/1e5);return Object.assign({p:u,rf:l.some(Boolean)?l:void 0,d:h(ua(o(t))),r:h(ua(o(e)))},s||{})}function Pv(n,t,e){let i=(n.it||[]).map(c=>({q:c,p:t.pr[c.pr]})).filter(c=>c.p),s=[],r=i.filter(c=>da.has(c.p.k)&&!(c.p.k==="klin"&&c.q.n>4)),o=i.filter(c=>c.p.k==="uhol"||c.p.k==="spojka"),a=i.filter(c=>c.p.k==="pod"||c.p.k==="mat"||c.p.k==="plat"),l=r.filter(c=>["kotva","tyc","skr"].includes(c.p.k)).reduce((c,d)=>c+d.q.n,0)||1,u=i.filter(c=>c.p.k==="klin"&&c.q.n>4).reduce((c,d)=>c+d.q.n,0),h=o.reduce((c,d)=>c+d.q.n,0);r.forEach(({q:c,p:d})=>{let p=Math.min(40,c.n),x=["kotva","tyc","skr"].includes(d.k)?a.map(g=>({pr:g.q.pr,n:Math.max(1,Math.round(g.q.n/l))})):void 0;for(let g=0;g<p;g++){if(e==="ul"&&["kotva","tyc","hmoz"].includes(d.k)){s.push({pr:c.pr,p:[(g-(p-1)/2)*60,0,0],rf:[0,"m",0],d:[0,0,-1],r:[1,0,0],acc:x});continue}let m=Math.max(25,(d.d||6)*5),_=p>2?Math.ceil(p/2):p,y=p>2?Math.floor(g/2):g,v=(y-(_-1)/2)*m,A=p>2?g%2?-10:10:0;e==="zv"?s.push({pr:c.pr,p:[v,0,0],rf:[0,"w-",0],d:[0,1,0],r:[0,0,1],acc:x,zvb:1}):e==="vv"?s.push({pr:c.pr,p:[0,A,40+v*0],rf:["h+",0,0],d:[-1,0,0],r:[0,0,1],acc:x}):s.push({pr:c.pr,p:[v,A,0],rf:[0,0,"b"],d:[0,0,-1],r:[1,0,0],acc:x})}});let f=0;return o.forEach(({q:c,p:d})=>{for(let p=0;p<c.n;p++){let x=f++%2?-1:1,g=Math.floor(p/2),m=d.w||55,_=(g-(Math.ceil(c.n/2)-1)/2)*(m+30)+(x<0?10:0),y=h?Math.round(u/h/2):4;e==="vv"?s.push({pr:c.pr,p:[0,0,20],rf:[0,x>0?"w+":"w-",0],d:[0,-x,0],r:[-1,0,0],kl:y}):s.push({pr:c.pr,p:[_,0,0],rf:[0,x>0?"w+":"w-",0],d:[0,-x,0],r:[0,0,1],kl:y})}}),i.filter(c=>c.p.k==="pas").forEach(({q:c,p:d})=>{for(let p=0;p<c.n;p++){let x=p%2?-1:1,g=Math.floor(p/2)*60,m=x>0?"w+":"w-",_=120,y=Math.max(40,(d.l||300)-_);s.push({pr:c.pr,p:[g,0,0],rf:[0,m,"b"],d:[0,-x,0],r:[0,0,-1],len:_}),s.push({pr:c.pr,p:[g,0,0],rf:[0,m,0],d:[0,0,-1],r:[0,x,0],len:y,sub:1})}}),i.filter(c=>c.p.k==="strm").forEach(({q:c})=>{for(let d=0;d<c.n;d++)s.push({pr:c.pr,p:[0,0,0],d:[1,0,0],r:[0,0,1]})}),i.filter(c=>c.p.k==="patka").forEach(({q:c})=>{for(let d=0;d<c.n;d++)s.push({pr:c.pr,p:[d*200,0,0],d:[0,0,-1],r:[1,0,0]})}),s}var xh=(n,t,e)=>n.pc&&n.pc.length?n.pc:Pv(n,t,e||n.kd);function fa(n,t,e){let i=[];return xh(n,e,t.kd).forEach(s=>{let r=e.pr[s.pr];if(!r)return;let{P:o,D:a,R:l}=gh(s,t);s.zvb&&t.kd==="zv"&&(o=[o[0]-t.Y[0]*(t.hB||30),o[1]-t.Y[1]*(t.hB||30),o[2]-t.Y[2]*(t.hB||30)]),i.push(...mh(ph(r,s,e),o,a,l))}),i}var Ht=n=>String(n??"").replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),ki=(n,t=0)=>n==null||!isFinite(n)?"\u2013":(Math.round(n*10**t)/10**t).toLocaleString("sk-SK",{minimumFractionDigits:t,maximumFractionDigits:t}),gt={zk:"",SP:{v:1,list:[]},on:!1,T:null,P:null,sel:null,msel:[],tab:"ty",flt:"",err:"",xray:!1},pa=0,Mh=null;function kf(n){Mh=n}var bh=n=>"lnsvz_bk_"+n,Iv=n=>{try{return JSON.parse(localStorage.getItem(bh(n))||"null")}catch{return null}},Ef=(n,t)=>{try{t?localStorage.setItem(bh(n),JSON.stringify(t)):localStorage.removeItem(bh(n))}catch{}};async function Rf(n){Object.assign(gt,{zk:n,SP:{v:1,list:[]},sel:null,msel:[],err:"",rev:0,ok:!1});try{let t=await Mh({op:"sp_load",zk:n});t&&t.data&&Array.isArray(t.data.list)&&(gt.SP=t.data),gt.rev=t.rev||0,gt.ok=!0;let e=Iv(n);e&&e.rev===gt.rev&&Array.isArray(e.SP&&e.SP.list)&&JSON.stringify(e.SP)!==JSON.stringify(gt.SP)&&(gt.SP=e.SP,js("Obnoven\xE9 neulo\u017Een\xE9 zmeny z tohto zariadenia"),Ai())}catch(t){gt.err="Spoje sa nepodarilo na\u010D\xEDta\u0165: "+t.message+" \u2013 \xFApravy sa neulo\u017Eia, k\xFDm sa na\u010D\xEDtanie nepodar\xED."}}var Sf=0,yh=!1;function js(n,t){gt.st=n,gt.stBad=!!t;try{window.dispatchEvent(new CustomEvent("lnsvz-status",{detail:{t:n,bad:!!t}}))}catch{}}function Ai(){if(!gt.ok){js("Spoje sa nena\u010D\xEDtali \u2013 zmena sa neulo\u017E\xED",!0);return}Ef(gt.zk,{rev:gt.rev,SP:gt.SP,t:Date.now()}),js("Uklad\xE1m\u2026"),clearTimeout(pa),pa=setTimeout(async function n(){if(yh){pa=setTimeout(n,300);return}let t=++Sf,e=gt.zk;yh=!0;try{let i=await Mh({op:"sp_save",zk:e,data:gt.SP,rev:gt.rev});if(e!==gt.zk)return;gt.rev=i.rev||gt.rev+1,t===Sf&&(Ef(e,null),js("Ulo\u017Een\xE9")),gt.err=""}catch(i){if(/zmenil|409/.test(i.message)){gt.ok=!1,gt.err=i.message,js(i.message,!0);return}gt.err="Spoje sa zatia\u013E neulo\u017Eili ("+i.message+") \u2013 sk\xFA\u0161am znova, zmeny s\xFA z\xE1lohovan\xE9 v tomto zariaden\xED.",js("Neulo\u017Een\xE9 \u2013 sk\xFA\u0161am znova",!0),pa=setTimeout(n,5e3)}finally{yh=!1}},400)}var Rr=()=>"s"+Date.now().toString(36)+Math.random().toString(36).slice(2,6),xa=(n,t=18)=>`<svg width="${t}" height="${t}" viewBox="-10 -10 20 20">${ch(n,0,0,7)}</svg>`,vh=(n,t)=>(n.it||[]).map(e=>e.n+"\xD7 "+((t.pr[e.pr]||{}).sk||e.pr)).join(" + "),sn=(n,t)=>[n[0]+t[0],n[1]+t[1],n[2]+t[2]],oi=(n,t)=>[n[0]-t[0],n[1]-t[1],n[2]-t[2]],Ue=(n,t)=>[n[0]*t,n[1]*t,n[2]*t],Ge=(n,t)=>n[0]*t[0]+n[1]*t[1]+n[2]*t[2],Pr=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],Pn=n=>{let t=Math.hypot(...n)||1;return n.map(e=>e/t)},kr=(n,t,e)=>{let i=Math.cos(e),s=Math.sin(e),r=Pr(t,n),o=Ge(t,n);return[0,1,2].map(a=>n[a]*i+r[a]*s+t[a]*o*(1-i))},wf=new WeakMap;function es(n,t){let e=wf.get(n);e||(e={},wf.set(n,e));let i=JSON.stringify(t);if(e[i]!==void 0)return e[i];let s=null;if(t.t==="m"){let r=n.sol[t.k],o=r&&r.members[t.mi];if(o){let a=o.V.map(p=>Ve(r,p)),l,u;if(o.axis)l=Ve(r,[o.axis[0],o.axis[1],0]),u=Ve(r,[o.axis[2],o.axis[3],0]);else{let p=[0,1],x=0;a.forEach((g,m)=>a.forEach((_,y)=>{let v=Math.hypot(...oi(_,g));v>x&&(x=v,p=[m,y])})),l=a[p[0]],u=a[p[1]]}let h=r.lie?r.lie.N:[r.n[0],r.n[1],0],f=Pn(oi(u,l)),c=Pn(Pr(h,f)),d=Pn(Pr(f,c));s={O:l,U:f,V:c,N:d,Vw:a,nm:`${r.tm} \xB7 pr\xFAt ${o.label}`}}}else if(t.t==="p"){let r=ca(n).find(o=>o.i===t.i);if(r){let o=Pn([r.B[0]-r.A[0],r.B[1]-r.A[1],0]),a=[0,0,1],l=Pn(Pr(a,o)),u=Math.hypot(r.B[0]-r.A[0],r.B[1]-r.A[1]),h=[r.A[0],r.A[1],r.top-(r.ph||45)];s={O:h,U:o,V:l,N:a,Vw:[[0,-r.hw,0],[u,r.hw,r.ph||45]].map(([f,c,d])=>sn(sn(sn(h,Ue(o,f)),Ue(l,c)),Ue(a,d))),nm:"pom\xFArnica"}}}else if(t.t==="b"){let r=(n.pmr.layout.braces||[])[t.i];if(r){let o=ia(r,Xs(n,r)),a=Math.hypot(...oi(r.b,r.a));s={O:r.a,U:o.X,V:o.H,N:o.T,Vw:[[0,-o.h/2,-o.t/2],[a,o.h/2,o.t/2]].map(([l,u,h])=>sn(sn(sn(r.a,Ue(o.X,l)),Ue(o.H,u)),Ue(o.T,h))),nm:"zavetrenie"}}}if(s){let r=a=>{let l=oi(a,s.O);return[Ge(l,s.U),Ge(l,s.V),Ge(l,s.N)]},o=s.Vw.map(r);s.B=[0,1,2].map(a=>[Math.min(...o.map(l=>l[a])),Math.max(...o.map(l=>l[a]))]),s.loc=r,s.w=a=>sn(sn(sn(s.O,Ue(s.U,a[0])),Ue(s.V,a[1])),Ue(s.N,a[2])),s.wd=a=>sn(sn(Ue(s.U,a[0]),Ue(s.V,a[1])),Ue(s.N,a[2]))}return e[i]=s,s}var xe={U:0,V:1,N:2},Ir={U:["V","N"],V:["U","N"],N:["U","V"]},_h=(n,t=1)=>{let e=[0,0,0];return e[xe[n]]=t,e},ga={U:"pozd\u013A\u017E",V:"naprie\u010D",N:"hr\xFAbka"};function Cr(n,t){let e=t.f[0],i=t.f[1]==="+"?1:-1,[s,r]=Ir[e],o=_h(e,i),a=_h(s),l=_h(r),u=i>0?n.B[xe[e]][1]:n.B[xe[e]][0],h=[0,0,0];h[xe[e]]=u-i*(t.e||0),h[xe[s]]=t.c1,h[xe[r]]=t.c2;let f=Ue(o,-1),c=t.rr?Ue(l,t.rr):l,d=(t.a1||0)*Math.PI/180,p=(t.a2||0)*Math.PI/180;return d&&(f=kr(f,l,d),c=kr(c,l,d)),p&&(f=kr(f,a,-p),c=kr(c,a,-p)),t.rot&&(c=kr(c,f,t.rot*Math.PI/180)),{p:h,d:Pn(f),r:Pn(c),nOut:o,e1:a,e2:l,k1:s,k2:r}}function Cf(n,t){let e=es(n,t.el);if(!e)return null;let i=Cr(e,t);return{P:e.w(i.p),D:Pn(e.wd(i.d)),R:Pn(e.wd(i.r)),F:e,q:i}}function Tf(n,t,e){let i=e.pr[t.pr],s=i&&Cf(n,t);return s?mh(ph(i,t,e),s.P,s.D,s.R):null}var ma=new Map,Qi=null;function Dv(n){let t={at:[0,0,0],X:[1,0,0],Y:[0,1,0],Z:[0,0,1],w2:22.5,hB:120,hw:72.5,kd:n==="*"?"ul":n},e=[];return t.kd==="vv"?(t.hw=22.5,e.push([0,45,-260,260,-80,200],[-380,0,-22.5,22.5,0,120])):t.kd==="zv"?(t.hB=30,t.hw=40,e.push([-300,300,-22.5,22.5,-60,60],[-300,300,-52.5,-22.5,-40,40])):e.push([-72.5,72.5,-280,280,-45,0],[-320,320,-22.5,22.5,0,120]),{c:t,W:e}}function zv(n,t){let e=n.id+"|"+JSON.stringify(n.pc||n.it)+"|"+n.kd;if(ma.has(e))return ma.get(e);try{Qi||(Qi=new Ns({antialias:!0,preserveDrawingBuffer:!0,alpha:!0}),Qi.setPixelRatio(2),Qi.setSize(150,104,!1));let i=new Os;i.add(new Bs(16777215,9411238,1.7));let s=new Hs(16777215,1.2);s.position.set(-2,-3,4),i.add(s);let{c:r,W:o}=Dv(n.kd),a=new Re({color:14861968,roughness:.8,transparent:!0,opacity:.55,depthWrite:!1}),l=new Fn({color:7035450,transparent:!0,opacity:.55});o.forEach(c=>{let d=new Qe((c[1]-c[0])/1e3,(c[3]-c[2])/1e3,(c[5]-c[4])/1e3);d.translate((c[0]+c[1])/2e3,(c[2]+c[3])/2e3,(c[4]+c[5])/2e3),r.kd==="zv"&&c===o[1]&&d.rotateY(-.5);let p=new me(d,a);p.renderOrder=2,i.add(p),i.add(new ei(new Gi(d),l))});let u={};fa(n,r,t).forEach(c=>{let d=u[c.m]||(u[c.m]=(Ar[c.m]||Ar.zinc)()),p=new me(c.g,d);p.renderOrder=1,i.add(p)});let h=new We(30,150/104,.01,20);h.up.set(0,0,1),h.position.set(r.kd==="vv"?-.42:-.33,-.52,.34),h.lookAt(r.kd==="vv"?-.06:0,0,.035),Qi.setClearColor(0,0),Qi.render(i,h);let f=Qi.domElement.toDataURL("image/png");return i.traverse(c=>{c.geometry&&c.geometry.dispose()}),Object.values(u).forEach(c=>c.dispose()),a.dispose(),l.dispose(),ma.set(e,f),f}catch{return ma.set(e,""),""}}function Pf(n){let{R:t,G:e,cam:i,dom:s,need:r}=n,o=ha(t),a=Object.fromEntries(o.map(F=>[F.key,F])),l=new cn;e.add(l);let u=new cn;e.add(u);let h=new cn;e.add(h);let f=[],c=[],d=new Vi({visible:!1}),p=(F,J)=>{let it=Ve(F,J);return[it[0]/1e3,it[1]/1e3,it[2]/1e3]};t.sol.forEach((F,J)=>F.members.forEach((it,tt)=>{let bt=ta(it,F,p,0),j=new me(bt,d);j.userData.el={t:"m",k:J,mi:tt},c.push(j)}));let x=(F,J)=>{let it=new Qe((F.B[0][1]-F.B[0][0])/1e3,(F.B[1][1]-F.B[1][0])/1e3,(F.B[2][1]-F.B[2][0])/1e3),tt=F.w([(F.B[0][0]+F.B[0][1])/2,(F.B[1][0]+F.B[1][1])/2,(F.B[2][0]+F.B[2][1])/2]),bt=new re().makeBasis(new nt(...F.U),new nt(...F.V),new nt(...F.N));bt.setPosition(tt[0]/1e3,tt[1]/1e3,tt[2]/1e3),it.applyMatrix4(bt);let j=new me(it,d);j.userData.el=J,c.push(j)};ca(t).forEach(F=>{let J=es(t,{t:"p",i:F.i});J&&x(J,{t:"p",i:F.i})}),(t.pmr.layout.braces||[]).forEach((F,J)=>{let it=es(t,{t:"b",i:J});it&&it.B[0][1]-it.B[0][0]>=100&&x(it,{t:"b",i:J})}),c.forEach(F=>F.updateMatrixWorld(!0));let g=()=>Bn(),m=F=>F.children.slice().forEach(J=>{if(F.remove(J),J.isGroup){m(J);return}J.geometry&&J.geometry.dispose(),J.material&&J.material.dispose()}),_=F=>gt.sel===F||gt.msel.includes(F),y=(F,J,it)=>{let tt={};F.forEach(bt=>(tt[it?"hl":bt.m]=tt[it?"hl":bt.m]||[]).push(bt.g)),Object.entries(tt).forEach(([bt,j])=>{let Q=Si(j,!1);if(j.forEach(W=>W.dispose()),!Q)return;let at=new me(Q,(Ar[bt]||Ar.zinc)());at.userData.spid=J,l.add(at),f.push(at)})};function v(){m(l),f=[];let F=g();gt.SP.list.forEach(J=>{let it=_(J.id);if(J.pr){let j=Tf(t,J,F);j&&y(j,J.id,it);return}let tt=a[J.key],bt=F.ty[J.t];!tt||!bt||y(fa(bt,tt,F),J.id,it)}),r()}let A=document.createElement("div");A.className="vzk-sptip",A.style.display="none",s.parentNode.appendChild(A);let k=(F,J)=>{if(!J||!F){A.style.display="none";return}let it=s.parentNode.getBoundingClientRect();A.innerHTML=J,A.style.display="",A.style.left=F.clientX-it.left+14+"px",A.style.top=F.clientY-it.top+12+"px"},C=F=>{let J=s.getBoundingClientRect(),it=new Yi;return it.setFromCamera(new Pt((F.clientX-J.left)/J.width*2-1,-(F.clientY-J.top)/J.height*2+1),i),it};function D(F,J,it){let tt=[],bt=xe[it],j=J.B[bt];if(tt.push([(j[0]+j[1])/2,"stred"],[j[0],"za\u010Diatok"],[j[1],"koniec"]),F.t==="m"&&it==="U"){let Q=t.sol[F.k],at=t.byMark[Q.tm];(Q.plates||at&&at.plates||[]).forEach(W=>{if(!W.at)return;let q=J.loc(Ve(Q,[W.at[0],W.at[1],0]))[0];q>j[0]-5&&q<j[1]+5&&tt.push([q,"uzol"])}),o.forEach(W=>{if(W.k!==F.k)return;let q=J.loc(W.at)[0];q<j[0]-5||q>j[1]+5||(tt.push([q,W.kd==="ul"?"os pom\xFArnice":W.kd==="zv"?"zavetrenie":"styk"]),W.kd==="ul"&&tt.push([q-W.hw,"l\xEDce pom\xFArnice"],[q+W.hw,"l\xEDce pom\xFArnice"]))})}if(F.t==="p"&&it==="U"){let Q=[];o.forEach(at=>{if(at.kd!=="ul"||!at.key.endsWith(":"+F.i))return;let W=J.loc(at.at)[0];Q.push(W),tt.push([W,"os v\xE4zn\xEDka"],[W-at.w2,"l\xEDce v\xE4zn\xEDka"],[W+at.w2,"l\xEDce v\xE4zn\xEDka"])}),Q.sort((at,W)=>at-W).forEach((at,W)=>{W&&at-Q[W-1]>100&&tt.push([(at+Q[W-1])/2,"stred medzi v\xE4zn\xEDkmi"])})}return tt}function w(F){let J=C(F),it=J.intersectObjects(c,!1)[0];if(!it)return null;let tt=it.object.userData.el,bt=es(t,tt);if(!bt)return null;let j=[it.point.x*1e3,it.point.y*1e3,it.point.z*1e3],Q=it.face?it.face.normal.clone().transformDirection(it.object.matrixWorld):new nt(0,0,1),at=[Q.x,Q.y,Q.z],W=[Ge(at,bt.U),Ge(at,bt.V),Ge(at,bt.N)],q=[0,1,2].reduce((It,$t)=>Math.abs(W[$t])>Math.abs(W[It])?$t:It,0),N="UVN"[q],xt=N+(W[q]>0?"+":"-"),[mt,kt]=Ir[N],wt=bt.loc(j),Tt=g().pr[gt.P]||{},Ct=Math.max(1.5,it.distance*1e3*.014),B=bt.B[xe[mt]],R=bt.B[xe[kt]],ct=[],_t=Math.round(wt[xe[mt]]),St=Math.round(wt[xe[kt]]),At=1,Ot=null;D(tt,bt,mt).forEach(([It,$t])=>{let $=Math.abs(wt[xe[mt]]-It);$<Ct&&(!Ot||$<Ot.d)&&(Ot={u:It,n:$t,d:$})}),Ot&&(_t=Math.round(Ot.u*10)/10,ct.push(Ot.n));let Lt=(R[0]+R[1])/2;return Math.abs(wt[xe[kt]]-Lt)<Ct&&(St=Math.round(Lt*10)/10,ct.push("stred")),(Tt.k==="uhol"||Tt.k==="spojka"||Tt.k==="pas"||Tt.k==="strm")&&(wt[xe[kt]]-R[0]<R[1]-wt[xe[kt]]?(St=R[0],At=1):(St=R[1],At=-1),ct.push("hrana")),{el:tt,F:bt,f:xt,c1:_t,c2:St,rr:At,k1:mt,k2:kt,B1:B,B2:R,snap:ct}}function M(F){let J=g().pr[gt.P]||{};return`<b>${Ht(J.sk||"")}</b>${F.snap.length?' \xB7 <span class="sn">'+Ht(F.snap.join(", "))+"</span>":""}<br>${Ht(F.F.nm)} \xB7 ${ga[F.k1]} ${ki(F.c1-F.B1[0])} / ${ki(F.B1[1]-F.c1)} \xB7 ${ga[F.k2]} ${ki(F.c2-F.B2[0])} / ${ki(F.B2[1]-F.c2)}`}function S(F){if(m(u),!F){r();return}let J={pr:gt.P,el:F.el,f:F.f,c1:F.c1,c2:F.c2,rr:F.rr},it=Tf(t,J,g());if(!it)return;let tt=new Re({color:15233804,transparent:!0,opacity:.8,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6});it.forEach(mt=>u.add(new me(mt.g,tt)));let bt=F.F,j=Cr(bt,J),Q=bt.w(j.p),at=Pn(bt.wd(j.e1)),W=Pn(bt.wd(j.e2)),q=F.B1,N=60,xt=[sn(Q,Ue(W,-N)),sn(Q,Ue(W,N)),bt.w(Object.assign([...j.p],{[xe[j.k1]]:q[0]})),bt.w(Object.assign([...j.p],{[xe[j.k1]]:q[1]}))].map(mt=>new nt(mt[0]/1e3,mt[1]/1e3,mt[2]/1e3));u.add(new ei(new He().setFromPoints(xt),new Fn({color:15233804,depthTest:!1,transparent:!0,opacity:.7}))),r()}function I(F){let J=g().ty[gt.T],it=C(F),tt=it.intersectObjects(c,!1)[0];if(!tt)return null;let bt=[tt.point.x*1e3,tt.point.y*1e3,tt.point.z*1e3],j=null;return o.forEach(Q=>{if(J&&J.kd!=="*"&&J.kd!==Q.kd)return;let at=Math.hypot(...oi(bt,sn(Q.at,Ue(Q.Z,(Q.hB||100)/2))));at<700&&(!j||at<j.d)&&(j={c:Q,d:at})}),j&&j.c}function L(F,J){if(m(h),m(u),!F){r();return}let it=g().ty[gt.T],tt=J?o.filter(j=>Ji(j)===Ji(F)):[F],bt=new Re({color:15233804,transparent:!0,opacity:.8,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6});tt.slice(0,60).forEach(j=>fa(it,j,g()).forEach(Q=>u.add(new me(Q.g,bt)))),r()}let Z=null;function U(F){if(gt.on){if(gt.P){Z=w(F),S(Z),k(F,Z&&M(Z)),s.style.cursor=Z?"none":"crosshair";return}if(gt.T){let J=I(F);Z=J,L(J,F.shiftKey),k(F,J?`<b>${Ht(gt.T)}</b> \xB7 ${Ht(J.kd==="ul"?J.tm+" na pom\xFArnici":J.kd==="vv"?J.tm+" na "+J.host:"zavetrenie \xB7 "+J.tm)}${F.shiftKey?" \xB7 v\u0161etky rovnak\xE9 ("+o.filter(it=>Ji(it)===Ji(J)).length+")":""}`:""),s.style.cursor=J?"copy":"crosshair";return}k(F,"")}}function T(){k(null,""),m(u),m(h),r()}function V(F,J){(J?o.filter(tt=>Ji(tt)===Ji(F)):[F]).forEach(tt=>{gt.SP.list.some(bt=>bt.key===tt.key&&bt.t===gt.T)||gt.SP.list.push({id:Rr(),t:gt.T,key:tt.key})}),Ai(),v(),n.changed&&n.changed()}function X(F,J){if(gt.on&&gt.P){let tt=w(F);if(tt){let bt=g().pr[gt.P]||{},j={id:Rr(),pr:gt.P,el:tt.el,f:tt.f,c1:tt.c1,c2:tt.c2};if(tt.rr!==1&&(j.rr=tt.rr),bt.k==="uhol"||bt.k==="spojka"){let Q=tt.f[0]+(tt.f[1]==="+"?"-":"+"),at=tt.F;at.B[xe[tt.f[0]]][1]-at.B[xe[tt.f[0]]][0]<80&&gt.SP.list.some(q=>q.pr&&JSON.stringify(q.el)===JSON.stringify(tt.el)&&q.f===Q&&Math.abs(q.c1-j.c1)<12)&&(j.c1+=10)}gt.SP.list.push(j),gt.sel=j.id,gt.msel=[],Ai(),v(),n.changed&&n.changed()}return!0}if(gt.on&&gt.T){let tt=I(F);return tt&&V(tt,F.shiftKey),!0}let it=J.intersectObjects(f,!1)[0];if(it){let tt=it.object.userData.spid,bt=gt.SP.list.find(j=>j.id===tt);if(F.shiftKey&&bt&&bt.pr){let j=new Set(gt.msel);gt.sel&&(gt.SP.list.find(Q=>Q.id===gt.sel)||{}).pr&&j.add(gt.sel),j.has(tt)?j.delete(tt):j.add(tt),gt.msel=[...j],gt.sel=null}else gt.sel=tt,gt.msel=[];return gt.on=!0,v(),n.changed&&n.changed(),!0}return(gt.sel||gt.msel.length)&&(gt.sel=null,gt.msel=[],v(),n.changed&&n.changed()),!!gt.on}function K(F){if(F.key==="Escape")return gt.P||gt.T?(gt.P=gt.T=null,T(),s.style.cursor="",n.changed&&n.changed(),!0):gt.sel||gt.msel.length?(gt.sel=null,gt.msel=[],v(),n.changed&&n.changed(),!0):!1;if((F.key==="Delete"||F.key==="Backspace")&&(gt.sel||gt.msel.length)){let it=new Set([gt.sel,...gt.msel]);return gt.SP.list=gt.SP.list.filter(tt=>!it.has(tt.id)),gt.sel=null,gt.msel=[],Ai(),v(),n.changed&&n.changed(),!0}let J=gt.sel&&gt.SP.list.find(it=>it.id===gt.sel);if(!J)return!1;if(J.pr&&/^Arrow/.test(F.key)){let it=F.shiftKey?10:1;return F.key==="ArrowLeft"&&(J.c1-=it),F.key==="ArrowRight"&&(J.c1+=it),F.key==="ArrowUp"&&(J.c2+=it),F.key==="ArrowDown"&&(J.c2-=it),Ai(),v(),n.changed&&n.changed(),!0}return!1}function ut(F,J,it,tt){let bt=new nt((F[0]-J[0]*4)/1e3,(F[1]-J[1]*4)/1e3,(F[2]-J[2]*4)/1e3),Q=new Yi(bt,new nt(...J).normalize(),0,.03).intersectObjects(c,!1)[0];if(!Q)return null;let at=Q.object.userData.el,W=es(t,at);if(!W)return null;let q=Q.face.normal.clone().transformDirection(Q.object.matrixWorld),N=[Ge([q.x,q.y,q.z],W.U),Ge([q.x,q.y,q.z],W.V),Ge([q.x,q.y,q.z],W.N)],xt=[0,1,2].reduce((It,$t)=>Math.abs(N[$t])>Math.abs(N[It])?$t:It,0),mt="UVN"[xt],kt=mt+(N[xt]>0?"+":"-"),[wt,Tt]=Ir[mt],Ct=W.loc(F),B=Object.assign({id:Rr(),el:at,f:kt,c1:Math.round(Ct[xe[wt]]*10)/10,c2:Math.round(Ct[xe[Tt]]*10)/10},tt),R=[Ge(J,W.U),Ge(J,W.V),Ge(J,W.N)],ct=[Ge(it,W.U),Ge(it,W.V),Ge(it,W.N)],_t=1/0,St=[0,0];for(let It=-85;It<=85;It+=5)for(let $t=-85;$t<=85;$t+=5){let $=Cr(W,Object.assign({},B,{a1:It,a2:$t})),b=Math.hypot(...oi($.d,R));b<_t&&(_t=b,St=[It,$t])}for(let It=2.5;It>=.1;It/=2){let $t=!0;for(;$t;){$t=!1;for(let[$,b]of[[It,0],[-It,0],[0,It],[0,-It]]){let E=[St[0]+$,St[1]+b],P=Cr(W,Object.assign({},B,{a1:E[0],a2:E[1]})),z=Math.hypot(...oi(P.d,R));z<_t-1e-9&&(_t=z,St=E,$t=!0)}}}Math.abs(St[0])>.05&&(B.a1=Math.round(St[0]*10)/10),Math.abs(St[1])>.05&&(B.a2=Math.round(St[1]*10)/10);let At=Cr(W,B),Ot=Pr(At.r,ct),Lt=Math.atan2(Ge(Ot,At.d),Ge(At.r,ct))*180/Math.PI;return Math.abs(Lt)>.5&&(B.rot=Math.round(Lt*10)/10),B}function st(F){let J=gt.SP.list.find(Q=>Q.id===F),it=g(),tt=J&&it.ty[J.t],bt=J&&a[J.key];if(!tt||!bt)return 0;let j=[];return xh(tt,it,bt.kd).forEach(Q=>{let{P:at,D:W,R:q}=gh(Q,bt);Q.zvb&&bt.kd==="zv"&&(at=oi(at,Ue(bt.Y,bt.hB||30)));let N={pr:Q.pr,g:{t:J.t,key:J.key}};Q.acc&&(N.acc=Q.acc),Q.kl!=null&&(N.kl=Q.kl),Q.len&&(N.len=Q.len),Q.sub&&(N.sub=1);let xt=ut(at,W,q,N);xt&&j.push(xt)}),j.length?(gt.SP.list=gt.SP.list.filter(Q=>Q!==J).concat(j),gt.sel=null,gt.msel=j.map(Q=>Q.id),Ai(),v(),j.length):0}function et(F){let J=g(),it=gt.SP.list.filter(q=>F.includes(q.id)&&q.pr),tt=it.map(q=>({s:q,w:Cf(t,q)})).filter(q=>q.w);if(!tt.length)return null;let bt=Ue(tt.reduce((q,N)=>sn(q,N.w.P),[0,0,0]),1/tt.length),j=null;if(o.forEach(q=>{let N=Math.hypot(...oi(bt,q.at));(!j||N<j.d)&&(j={c:q,d:N})}),!j||j.d>900)return null;let Q=j.c,at=tt.map(({s:q,w:N})=>Mf(N.P,N.D,N.R,Q,Object.assign({pr:q.pr},q.acc?{acc:q.acc}:{},q.kl!=null?{kl:q.kl}:{},q.len?{len:q.len}:{},q.sub?{sub:1}:{}))),W={};return it.forEach(q=>{if(q.sub)return;W[q.pr]=(W[q.pr]||0)+1,(q.acc||[]).forEach(xt=>{W[xt.pr]=(W[xt.pr]||0)+(xt.n||1)});let N=J.pr[q.pr];if(N&&(N.k==="uhol"||N.k==="spojka")){let xt=q.kl!=null?q.kl:4,mt=Object.values(J.pr).find(kt=>kt.k==="klin");mt&&xt&&(W[mt.id]=(W[mt.id]||0)+xt*2)}}),{c:Q,pc:at,it:Object.entries(W).map(([q,N])=>({pr:q,n:N})),grp:it.find(q=>q.g)&&it.find(q=>q.g).g}}function vt(F,J){let it=et(F);if(!it)return null;let tt=Object.assign({id:J.id,g:J.g||J.id[0]||"I",kd:it.c.kd,sk:J.sk||"",it:it.it,pc:it.pc});return hh(tt),gt.SP.list=gt.SP.list.filter(bt=>!F.includes(bt.id)),gt.SP.list.push({id:Rr(),t:tt.id,key:it.c.key}),gt.msel=[],gt.sel=null,Ai(),v(),tt}return v(),{rebuild:v,move:U,leave:T,click:X,key:K,explode:st,asType:et,commitType:vt,setTool:(F,J)=>{gt.P=F==="P"?J:null,gt.T=F==="T"?J:null,gt.sel=null,gt.msel=[],T(),s.style.cursor=J?"crosshair":"",v()},C:o,byKey:a,R:t,dispose:()=>A.remove()}}var Af=[["tht","THT skrutky"],["skr","Metrick\xE9 skrutky (svorn\xEDky)"],["klin","Klince"],["kotva","Kotvy"],["tyc","Z\xE1vitov\xE9 ty\u010De"],["hmoz","Hmo\u017Edinky"],["uhol","Uho\u013En\xEDky"],["spojka","Krokvov\xE9 spojky"],["pas","P\xE1sy"],["strm","Strmene a z\xE1vesy"],["patka","P\xE4tky"]],Lv={ul:"na pom\xFArnici",vv:"v\xE4zn\xEDk na v\xE4zn\xEDku",zv:"zavetrenie","*":"kdeko\u013Evek"};function If(n,t,e,i={}){let s=n.querySelector(".vzk-sppal");if(s&&s.remove(),!gt.on)return null;let r=Bn(),o=aa(r),a=document.createElement("div");a.className="vzk-sppal";let l={};gt.SP.list.forEach(_=>{let y=_.t||_.pr;l[y]=(l[y]||0)+(_.n||1)});let u=new Set(t.C.map(_=>_.kd)),h=gt.sel&&gt.SP.list.find(_=>_.id===gt.sel),f=gt.flt.trim().toLowerCase(),c="";if(gt.msel.length){let _=t.asType(gt.msel),y=_&&_.grp,v=aa(r),A=1;for(;r.ty["I"+String(A).padStart(2,"0")];)A++;let k=y?y.t:"I"+String(A).padStart(2,"0"),C=y&&r.ty[y.t];c=`<div class="selp"><div class="tt"><b>Vybrat\xE9 kusy: ${gt.msel.length}</b><span>${_?"miesto spoja: "+Ht(_.c.kd==="ul"?_.c.tm+" na pom\xFArnici":_.c.kd==="vv"?_.c.tm+" na "+_.c.host:"zavetrenie \xB7 "+_.c.tm):"kusy nie s\xFA pri mieste spoja"}</span></div>
      ${_?`<div class="g2"><label>K\xF3d typu<input data-nt="id" value="${Ht(k)}"></label><label>Skupina<select data-nt="g">${ra.map(([D,w])=>`<option value="${D}"${(C?C.g:"I")===D?" selected":""}>${D} \u2013 ${Ht(w)}</option>`).join("")}</select></label></div>
      <label class="wl">Popis (na\u010Do je spoj)<input data-nt="sk" value="${Ht(C?C.sk:"")}"></label>
      <div class="rw"><button class="pri" data-sp="mktype">${y?"Ulo\u017Ei\u0165 do typu "+Ht(y.t):"Ulo\u017Ei\u0165 ako typ spoja"}</button><button data-sp="desel">Zru\u0161i\u0165 v\xFDber</button></div>
      <div class="nn">Shift + klik = prida\u0165 / odobra\u0165 kus. Typ sa ulo\u017E\xED do spolo\u010Dnej datab\xE1zy a kusy sa nahradia spojom.</div>`:""}</div>`}else if(h&&h.pr){let _=es(t.R,h.el),y=r.pr[h.pr]||{};if(_){let[v,A]=Ir[h.f[0]],k=_.B[xe[v]],C=_.B[xe[A]],D=_.B[xe[h.f[0]]][1]-_.B[xe[h.f[0]]][0],w=(I,L,Z)=>`<label>${L}<input data-spf="${I}" value="${ki(Z,Math.abs(Z%1)>.05?1:0)}"></label>`,M=I=>Object.values(r.pr).filter(L=>L.k==="pod"||L.k==="mat"||L.k==="plat").filter(L=>L.k==="plat"||!y.d||L.d===y.d||L.id===I).map(L=>`<option value="${Ht(L.id)}"${L.id===I?" selected":""}>${Ht(L.sk)}</option>`).join(""),S=da.has(y.k)&&y.l?`<div class="nn">d\u013A\u017Eka ${y.l} mm \xB7 v dreve ${ki(Math.min(y.l,D)-(h.e||0)>0?y.l-(h.e||0):0)} mm \xB7 hr\xFAbka prvku ${ki(D)} mm${y.l>D?" (prech\xE1dza do \u010Fal\u0161ieho prvku "+ki(y.l-D)+" mm)":""}</div>`:"";c=`<div class="selp"><div class="tt"><b>${Ht(y.sk||h.pr)}</b><span>${Ht(_.nm)}${h.g?" \xB7 z typu "+Ht(h.g.t):""}</span></div>
      <div class="g2">${w("o1",ga[v]+" od za\u010Diatku",h.c1-k[0])}${w("k1","od konca",k[1]-h.c1)}${w("o2",ga[A]+" od hrany",h.c2-C[0])}${w("k2","od druhej hrany",C[1]-h.c2)}
      ${w("a1","sklon pozd\u013A\u017E \xB0",h.a1||0)}${w("a2","sklon naprie\u010D \xB0",h.a2||0)}${w("rot","nato\u010Denie \xB0",h.rot||0)}${w("e","zapustenie mm",h.e||0)}</div>${S}
      ${["kotva","tyc","skr","hmoz","tht"].includes(y.k)?`<div class="acc"><div class="ah">Doplnky <button data-acc="add">\uFF0B doplnok</button></div>${(h.acc||[]).map((I,L)=>`<div class="ar"><select data-acci="${L}" data-k="pr">${M(I.pr)}</select><input data-acci="${L}" data-k="n" value="${I.n||1}" size="2">\xD7<button data-accdel="${L}">\u2715</button></div>`).join("")||'<div class="nn">podlo\u017Eka, matica, oce\u013Eov\xE1 plat\u0148a \u2013 pri hlave</div>'}</div>`:""}
      ${y.k==="uhol"||y.k==="spojka"?`<div class="g2">${w("kl","klince na rameno",h.kl!=null?h.kl:4)}</div>`:""}
      <div class="rw"><label>Prostriedok <select data-sp="pr">${Af.flatMap(([I])=>Object.values(r.pr).filter(L=>L.k===I)).map(I=>`<option value="${Ht(I.id)}"${I.id===h.pr?" selected":""}>${Ht(I.sk)}</option>`).join("")}</select></label></div>
      <div class="rw"><button data-sp="dup" title="k\xF3pia o 30 mm \u010Falej">Kop\xEDrova\u0165</button><button data-sp="del" class="dg">Zmaza\u0165</button><span class="nn">\u0161\xEDpky 1 mm, Shift 10 mm \xB7 Shift + klik = viac kusov</span></div></div>`}}else if(h){let _=t.byKey[h.key],y=r.ty[h.t];c=`<div class="selp"><div class="tt"><b>Spoj ${Ht(h.t)}</b><span>${Ht(_?_.kd==="ul"?_.tm+" na pom\xFArnici":_.kd==="vv"?_.tm+" na "+_.host:"zavetrenie \xB7 "+_.tm:"miesto zaniklo")}${y?" \xB7 "+Ht(y.sk):""}</span></div>
      <div class="rw"><label>Typ <select data-sp="ty">${o.map(v=>`<option value="${Ht(v.id)}"${v.id===h.t?" selected":""}>${Ht(v.id)} ${Ht(v.sk)}</option>`).join("")}</select></label><label>\xD7 <input data-sp="n" value="${h.n||1}" size="2"></label></div>
      <div class="rw"><button data-sp="expl" title="rozlo\u017E\xED spoj na kusy \u2013 posu\u0148 ich, pridaj, uber a ulo\u017E sp\xE4\u0165 do typu">Upravi\u0165 kusy v 3D</button><button data-sp="del" class="dg">Zmaza\u0165</button></div></div>`}let d=()=>ra.map(([_,y])=>{let v=o.filter(A=>A.g===_&&(!f||(A.id+" "+A.sk+" "+vh(A,r)).toLowerCase().includes(f)));return v.length?`<div class="gn">${xa(_,12)} ${Ht(y)}</div><div class="tiles">`+v.map(A=>{let k=A.kd!=="*"&&!u.has(A.kd),C=zv(A,r);return`<button class="tl${gt.T===A.id?" on":""}${k?" off":""}" data-spt="${Ht(A.id)}" title="${Ht(vh(A,r)+`
`+(oa[A.kd]||""))}">${C?`<img src="${C}" alt="">`:'<i class="noim"></i>'}<b>${Ht(A.id)}${l[A.id]?`<em>${l[A.id]}</em>`:""}</b><span>${Ht(A.sk||vh(A,r))}</span><small>${Ht(Lv[A.kd]||"")}${A.pc?" \xB7 presn\xE9":""}</small></button>`}).join("")+"</div>":""}).join(""),p=()=>{let _=Object.values(r.pr).filter(y=>!_f.has(y.k)&&(!f||y.sk.toLowerCase().includes(f)));return Af.map(([y,v])=>{let A=_.filter(k=>k.k===y);return A.length?`<div class="gn">${Ht(v)}</div>`+A.map(k=>`<button class="ty${gt.P===k.id?" on":""}" data-spp="${Ht(k.id)}"><span>${Ht(k.sk)}</span>${l[k.id]?`<i>${l[k.id]}</i>`:""}</button>`).join(""):""}).join("")};a.innerHTML=`<div class="hd"><b>Spoje</b><span>${gt.SP.list.length}</span><label class="xr" title="prieh\u013Eadn\xE9 drevo \u2013 vidno h\u013Abku skrutiek a klincov"><input type="checkbox" data-sp="xray"${gt.xray?" checked":""}> prieh\u013Eadne</label><button data-sp="off" title="vypn\xFA\u0165 spoje">\u2715</button></div>
    <div class="tb"><button data-sptab="ty" class="${gt.tab==="ty"?"on":""}">Typy spojov</button><button data-sptab="pr" class="${gt.tab==="pr"?"on":""}">Prostriedky</button></div>
    ${gt.P||gt.T?`<div class="hint">${gt.P?"Uk\xE1\u017E na plochu prvku \u2013 prichyt\xED sa na stred, uzol, os pom\xFArnice, konce. Klik = polo\u017Ei\u0165.":"Uk\xE1\u017E na prvok \u2013 uk\xE1\u017Ee sa spoj na najbli\u017E\u0161om mieste. Klik = polo\u017Ei\u0165, Shift = v\u0161etky rovnak\xE9."} Esc = koniec.</div>`:""}
    ${gt.msg?`<div class="hint err">${Ht(gt.msg)}</div>`:""}${c}
    <div class="lst"><input class="flt" data-sp="flt" placeholder="${gt.tab==="ty"?"h\u013Eada\u0165 typ (k\xF3d, popis, prostriedok)":"h\u013Eada\u0165 (napr. THT 8)"}" value="${Ht(gt.flt)}">${gt.tab==="ty"?d():p()}</div>
    <div class="ft"><button data-sp="db">Datab\xE1za spojov\u2026</button></div>`,n.appendChild(a),a.addEventListener("pointerdown",_=>_.stopPropagation()),a.addEventListener("keydown",_=>_.stopPropagation());let x=_=>a.querySelector(_),g=()=>{Ai(),t.rebuild(),e()};x('[data-sp="off"]').onclick=()=>{gt.on=!1,t.setTool(null),e()},x('[data-sp="xray"]').onchange=_=>{gt.xray=_.target.checked,i.xray&&i.xray(gt.xray)},a.querySelectorAll("[data-sptab]").forEach(_=>_.onclick=()=>{gt.tab=_.dataset.sptab,gt.flt="",e()}),a.querySelectorAll("[data-spp]").forEach(_=>_.onclick=()=>{t.setTool("P",gt.P===_.dataset.spp?null:_.dataset.spp),e()}),a.querySelectorAll("[data-spt]").forEach(_=>_.onclick=()=>{t.setTool("T",gt.T===_.dataset.spt?null:_.dataset.spt),e()});let m=x('[data-sp="flt"]');if(m&&(m.oninput=()=>{gt.flt=m.value;let _=m.selectionStart;e();let y=n.querySelector('[data-sp="flt"]');y&&(y.focus(),y.setSelectionRange(_,_))}),x('[data-sp="db"]').onclick=()=>Lf(()=>{t.rebuild(),e()}),gt.msel.length){let _=x('[data-sp="mktype"]');_&&(_.onclick=()=>{let v=(x('[data-nt="id"]').value||"").trim().toUpperCase();if(!v)return;t.commitType(gt.msel,{id:v,g:x('[data-nt="g"]').value,sk:x('[data-nt="sk"]').value.trim()})&&(gt.tab="ty"),e()});let y=x('[data-sp="desel"]');y&&(y.onclick=()=>{gt.msel=[],t.rebuild(),e()})}if(h){let _=x('[data-sp="del"]');if(_&&(_.onclick=()=>{gt.SP.list=gt.SP.list.filter(y=>y!==h),gt.sel=null,g()}),h.pr){let y=es(t.R,h.el),[v,A]=Ir[h.f[0]],k=y.B[xe[v]],C=y.B[xe[A]],D=M=>+String(M).replace(",",".").replace(/\s/g,"");a.querySelectorAll("[data-spf]").forEach(M=>{M.onkeydown=S=>{S.key==="Enter"&&M.blur(),S.stopPropagation()},M.onchange=()=>{let S=D(M.value);if(!isFinite(S))return e();({o1:()=>{h.c1=k[0]+S},k1:()=>{h.c1=k[1]-S},o2:()=>{h.c2=C[0]+S},k2:()=>{h.c2=C[1]-S},a1:()=>{h.a1=S||void 0},a2:()=>{h.a2=S||void 0},rot:()=>{h.rot=S||void 0},e:()=>{h.e=S||void 0},kl:()=>{h.kl=Math.max(0,Math.round(S))}})[M.dataset.spf](),g()}}),x('[data-sp="pr"]').onchange=M=>{h.pr=M.target.value,g()},x('[data-sp="dup"]').onclick=()=>{let M=JSON.parse(JSON.stringify(h));M.id=Rr(),M.c1+=30,gt.SP.list.push(M),gt.sel=M.id,g()};let w=x('[data-acc="add"]');w&&(w.onclick=()=>{let M=r.pr[h.pr]||{},S=Object.values(r.pr).find(I=>I.k==="pod"&&I.d===M.d)||Object.values(r.pr).find(I=>I.k==="pod");h.acc=(h.acc||[]).concat([{pr:S.id,n:1}]),g()}),a.querySelectorAll("[data-acci]").forEach(M=>{M.onkeydown=S=>S.stopPropagation(),M.onchange=()=>{let S=h.acc[+M.dataset.acci];S&&(M.dataset.k==="n"?S.n=Math.max(1,Math.min(4,Math.round(D(M.value)||1))):S.pr=M.value,g())}}),a.querySelectorAll("[data-accdel]").forEach(M=>M.onclick=()=>{h.acc.splice(+M.dataset.accdel,1),h.acc.length||delete h.acc,g()})}else x('[data-sp="ty"]').onchange=y=>{h.t=y.target.value,g()},x('[data-sp="n"]').onchange=y=>{let v=Math.max(1,Math.round(+String(y.target.value).replace(",",".")||1));h.n=v>1?v:void 0,g()},x('[data-sp="expl"]').onclick=()=>{let y=t.explode(h.id);gt.msg=y?"":"Kusy tohto spoja sa nepodarilo priradi\u0165 k ploch\xE1m prvkov.",e()}}return a}function Df(n,t){let e=ha(n),i=Object.fromEntries(e.map(l=>[l.key,l])),s=Bn(),r=[],o={},a={};return gt.SP.list.forEach(l=>{if(l.pr)return;let u=i[l.key],h=s.ty[l.t];if(!u||!h)return;let f=Math.round(u.at[0]/50)+","+Math.round(u.at[1]/50),c=a[f]=(a[f]||0)+1,d=t*.32,p=(c-1)*d*2.6,x=[u.at[0]-u.X[0]*(d*1.6+p),u.at[1]-u.X[1]*(d*1.6+p)];r.push(`<g class="sps" data-spid="${Ht(l.id)}">${ch(h.g,x[0],-x[1],d,gt.sel===l.id?"#E8730C":null)}<text x="${(x[0]+d*1.2).toFixed(1)}" y="${(-x[1]-d*1.1).toFixed(1)}" font-size="${(t*.42).toFixed(0)}" fill="${lh[h.g]||"#333"}" stroke="#fff" stroke-width="${(t*.1).toFixed(0)}" paint-order="stroke">${Ht(l.t)}${l.n>1?" \xD7"+l.n:""}</text></g>`),o[l.t]=(o[l.t]||0)+(l.n||1)}),{svg:r.join(""),used:o}}function zf(n){let t=Bn(),e=Object.keys(n).sort((i,s)=>i.localeCompare(s,"sk",{numeric:!0}));return e.length?`<div class="vzk-leg"><b>Spoje</b>${e.map(i=>{let s=t.ty[i];return`<div>${xa(s?s.g:"I",16)}<b>${Ht(i)}</b> ${n[i]}\xD7<span>${Ht(s?s.it.map(r=>r.n+"\xD7 "+((t.pr[r.pr]||{}).sk||r.pr)).join(" + "):"")}</span></div>`}).join("")}</div>`:""}function Eh(n,t,e){let i=Bn(),s=yf(gt.SP,i),r=ha(t),o=new Set(r.map(h=>h.key)),a=gt.SP.list.filter(h=>!h.pr&&!o.has(h.key)).length,l=Object.fromEntries(la);n.innerHTML=`<div class="vzk-chk vzk-spv">${gt.SP.list.length?"":"<p>Zatia\u013E \u017Eiadne spoje. V <b>3D</b> zapni tla\u010Didlo <b>Spoje</b>, vyber prostriedok alebo typ spoja a klikni na prvok.</p>"}
    ${a?`<p class="err">${a} spojov stratilo miesto (strecha sa zmenila) \u2013 v 3D sa nezobrazia, vo v\xFDpise ost\xE1vaj\xFA.</p>`:""}
    <h3>V\xFDpis kovania a spojovacieho materi\xE1lu \u2013 mont\xE1\u017E</h3>
    <table class="vzk-tab"><thead><tr><th>Detail</th><th>Symbol</th><th class="r">Po\u010Det</th><th>Rozpis prostriedkov na 1 symbol</th></tr></thead><tbody>${s.mont.map(h=>`<tr><td><b>${Ht(h.t)}</b></td><td>${xa(h.ty?h.ty.g:"I")}</td><td class="r">${h.n}</td><td>${Ht(h.ty?h.ty.it.map(f=>f.n+"\xD7 "+((i.pr[f.pr]||{}).sk||f.pr)).join(" + "):"typ ch\xFDba v datab\xE1ze")}</td></tr>`).join("")||'<tr><td colspan="4">\u2013</td></tr>'}</tbody></table>
    ${s.loose.length?`<h3>Jednotlivo polo\u017Een\xE9 prostriedky</h3><table class="vzk-tab"><thead><tr><th>Polo\u017Eka</th><th class="r">Po\u010Det</th></tr></thead><tbody>${s.loose.map(h=>`<tr><td>${Ht(h.p.sk)}</td><td class="r">${h.n}</td></tr>`).join("")}</tbody></table>`:""}
    <h3>V\xFDpis kovania a spojovacieho materi\xE1lu \u2013 sklad</h3>
    <table class="vzk-tab"><thead><tr><th>Skupina</th><th>Polo\u017Eka</th><th>Polo\u017Eka (HU)</th><th class="r">Po\u010Det</th></tr></thead><tbody>${s.rows.map(h=>`<tr><td>${Ht(l[h.p.g]||h.p.g)}</td><td>${Ht(h.p.sk)}</td><td>${Ht(h.p.hu||"")}</td><td class="r">${h.n}</td></tr>`).join("")||'<tr><td colspan="4">\u2013</td></tr>'}
      ${s.plyn?`<tr><td>Doplnky</td><td>Plyn (n\xE1pl\u0148 na ${s.konv} konvexov, 1 n\xE1pl\u0148 / 1250 ks)</td><td>G\xE1z</td><td class="r">${s.plyn}</td></tr>`:""}</tbody></table>
    <p class="vzk-note"><button data-sp="db">Datab\xE1za spojov\u2026</button> \xB7 ${e?'<button data-sp="3d">Klada\u0165 spoje v 3D</button>':""}</p></div>`,n.querySelector('[data-sp="db"]').onclick=()=>Lf(()=>Eh(n,t,e));let u=n.querySelector('[data-sp="3d"]');u&&(u.onclick=e)}var ts="ty",fe=null;function Lf(n){let t=document.getElementById("vzk-spdb");t&&t.remove(),t=document.createElement("div"),t.id="vzk-spdb",t.className="vzk-ov",document.body.appendChild(t);let e=()=>{t.remove(),fe=null,n&&n()},i=()=>{let o=Bn(),a=aa(o),l=Object.values(o.pr).sort((f,c)=>f.g.localeCompare(c.g)||f.sk.localeCompare(c.sk,"sk",{numeric:!0})),u=f=>l.map(c=>`<option value="${Ht(c.id)}"${c.id===f?" selected":""}>${Ht(c.sk)}</option>`).join(""),h=`<div class="vzk-dlg"><div class="hd"><b>Datab\xE1za spojov</b><span>spolo\u010Dn\xE1 pre v\u0161etky z\xE1kazky (\u0161abl\xF3na kancel\xE1rie)</span><button data-db="x">\u2715</button></div>
      <div class="tabs"><button data-dbt="ty" class="${ts==="ty"?"on":""}">Typy spojov (${a.length})</button><button data-dbt="pr" class="${ts==="pr"?"on":""}">Prostriedky (${l.length})</button></div><div class="bd">`;if(ts==="ty")if(fe){let f=fe;h+=`<div class="ed"><div class="row"><label>K\xF3d <input data-e="id" value="${Ht(f.id)}" size="6"${f._old?" disabled":""}></label><label>Skupina <select data-e="g">${ra.map(([c,d])=>`<option value="${c}"${f.g===c?" selected":""}>${c} \u2013 ${Ht(d)}</option>`).join("")}</select></label>
          <label>Kladie sa <select data-e="kd">${Object.entries(oa).map(([c,d])=>`<option value="${c}"${f.kd===c?" selected":""}>${Ht(d)}</option>`).join("")}</select></label><label class="w">Popis <input data-e="sk" value="${Ht(f.sk||"")}"></label></div>
          <table class="vzk-tab"><thead><tr><th class="r">Po\u010Det na 1 symbol</th><th>Prostriedok</th><th></th></tr></thead><tbody>${f.it.map((c,d)=>`<tr><td class="r"><input data-ei="${d}" data-k="n" value="${c.n}" size="3"></td><td><select data-ei="${d}" data-k="pr">${u(c.pr)}</select></td><td><button data-eidel="${d}">\u2715</button></td></tr>`).join("")}</tbody></table>
          <div class="row"><button data-e="add">\uFF0B prostriedok</button></div>
          <p class="nn">Presn\xE9 kladenie ka\u017Ed\xE9ho kusu v 3D (editor detailu) pribudne v \u010Fal\u0161om kroku \u2013 zatia\u013E program kusy rozlo\u017E\xED s\xE1m pod\u013Ea skupiny a miesta spoja.</p>
          <div class="row"><button class="pri" data-e="save">Ulo\u017Ei\u0165</button><button data-e="cancel">Zru\u0161i\u0165</button>${f._old&&pf(f.id)&&o.ty[f.id].own?'<button data-e="reset">P\xF4vodn\xE9 z katal\xF3gu</button>':""}${f._old?'<button data-e="del" class="dg">Zmaza\u0165 typ</button>':""}</div></div>`}else h+='<div class="row"><button class="pri" data-db="newty">\uFF0B Nov\xFD typ spoja</button><span class="nn">Klik na typ = upravi\u0165. Zmena plat\xED pre v\u0161etky z\xE1kazky.</span></div><table class="vzk-tab"><thead><tr><th>K\xF3d</th><th></th><th>Popis</th><th>Kladie sa</th><th>Prostriedky na 1 symbol</th></tr></thead><tbody>'+a.map(f=>`<tr data-dbty="${Ht(f.id)}" class="ck"><td><b>${Ht(f.id)}</b>${f.own?' <i class="own">upraven\xE9</i>':""}</td><td>${xa(f.g)}</td><td>${Ht(f.sk||"")}</td><td>${Ht(oa[f.kd]||"")}</td><td>${Ht(f.it.map(c=>c.n+"\xD7 "+((o.pr[c.pr]||{}).sk||c.pr)).join(" + "))}</td></tr>`).join("")+"</tbody></table>";else if(fe){let f=fe;h+=`<div class="ed"><div class="row"><label class="w">N\xE1zov SK <input data-e="sk" value="${Ht(f.sk||"")}"></label><label class="w">N\xE1zov HU <input data-e="hu" value="${Ht(f.hu||"")}"></label></div>
          <div class="row"><label>Skupina <select data-e="g">${la.map(([c,d])=>`<option value="${c}"${f.g===c?" selected":""}>${Ht(d)}</option>`).join("")}</select></label><label>Tvar <select data-e="k">${uh.map(([c,d])=>`<option value="${c}"${f.k===c?" selected":""}>${Ht(d)}</option>`).join("")}</select></label>
          ${["d","l","a","b","w","h","t"].map(c=>`<label>${{d:"\xD8 d",l:"d\u013A\u017Eka l",a:"rameno a",b:"rameno b",w:"\u0161\xEDrka w",h:"v\xFD\u0161ka h",t:"hr\xFAbka t"}[c]} <input data-e="${c}" value="${f[c]??""}" size="4"></label>`).join("")}</div>
          <div class="row"><button class="pri" data-e="save">Ulo\u017Ei\u0165</button><button data-e="cancel">Zru\u0161i\u0165</button>${f._old?'<button data-e="del" class="dg">Zmaza\u0165</button>':""}</div></div>`}else h+='<div class="row"><button class="pri" data-db="newpr">\uFF0B Nov\xFD prostriedok</button><span class="nn">Rozmery v mm \u2013 pod\u013Ea nich sa kus kresl\xED v 3D.</span></div><table class="vzk-tab"><thead><tr><th>Skupina</th><th>N\xE1zov</th><th>N\xE1zov HU</th><th>Tvar</th><th>Rozmery</th></tr></thead><tbody>'+l.map(f=>`<tr data-dbpr="${Ht(f.id)}" class="ck"><td>${Ht((la.find(c=>c[0]===f.g)||[0,f.g])[1])}</td><td>${Ht(f.sk)}${f.own?' <i class="own">upraven\xE9</i>':""}</td><td>${Ht(f.hu||"")}</td><td>${Ht((uh.find(c=>c[0]===f.k)||[0,f.k])[1])}</td><td>${["d","l","a","b","w","h","t"].filter(c=>f[c]!=null).map(c=>c+" "+f[c]).join(", ")}</td></tr>`).join("")+"</tbody></table>";t.innerHTML=h+"</div></div>",r()},s=o=>{let a=t.querySelector(`[data-e="${o}"]`);return a?a.value:void 0},r=()=>{t.querySelector('[data-db="x"]').onclick=e,t.onclick=h=>{h.target===t&&e()},t.querySelectorAll("[data-dbt]").forEach(h=>h.onclick=()=>{ts=h.dataset.dbt,fe=null,i()});let o=t.querySelector('[data-db="newty"]');o&&(o.onclick=()=>{let h=Bn(),f=1;for(;h.ty["I"+String(f).padStart(2,"0")];)f++;fe={id:"I"+String(f).padStart(2,"0"),g:"I",kd:"*",sk:"",it:[{pr:"THT8-120",n:2}]},i()});let a=t.querySelector('[data-db="newpr"]');if(a&&(a.onclick=()=>{fe={id:"P"+Date.now().toString(36).toUpperCase(),sk:"",hu:"",g:"sp",k:"tht",d:8,l:120},i()}),t.querySelectorAll("[data-dbty]").forEach(h=>h.onclick=()=>{fe=Object.assign(JSON.parse(JSON.stringify(Bn().ty[h.dataset.dbty])),{_old:!0}),i()}),t.querySelectorAll("[data-dbpr]").forEach(h=>h.onclick=()=>{fe=Object.assign(JSON.parse(JSON.stringify(Bn().pr[h.dataset.dbpr])),{_old:!0}),i()}),!fe)return;let l=()=>{ts==="ty"?(["id","g","kd","sk"].forEach(h=>{let f=s(h);f!=null&&(fe[h]=h==="id"?f.trim().toUpperCase():f)}),t.querySelectorAll("[data-ei]").forEach(h=>{let f=fe.it[+h.dataset.ei];f&&(f[h.dataset.k]=h.dataset.k==="n"?Math.max(0,Math.round(+String(h.value).replace(",",".")||0)):h.value)})):(["sk","hu","g","k"].forEach(h=>{fe[h]=s(h)}),["d","l","a","b","w","h","t"].forEach(h=>{let f=String(s(h)||"").replace(",",".").trim();f===""?delete fe[h]:fe[h]=+f}))},u=(h,f)=>{let c=t.querySelector(`[data-e="${h}"]`);c&&(c.onclick=f)};u("cancel",()=>{fe=null,i()}),u("add",()=>{l(),fe.it.push({pr:"THT8-120",n:1}),i()}),t.querySelectorAll("[data-eidel]").forEach(h=>h.onclick=()=>{l(),fe.it.splice(+h.dataset.eidel,1),i()}),u("save",()=>{if(l(),ts==="ty"){if(!fe.id)return;let h=Object.assign({},fe);delete h._old,h.it=h.it.filter(f=>f.pr&&f.n>0),hh(h)}else{if(!fe.sk)return;let h=Object.assign({},fe);delete h._old,uf(h)}fe=null,i()}),u("del",()=>{ts==="ty"?hf(fe.id):df(fe.id),fe=null,i()}),u("reset",()=>{ff(fe.id),fe=null,i()})};i()}var Dr=null;async function Nf(){return Dr||(Dr=await import("./pdf-RF4HLOC4.js"),Dr.GlobalWorkerOptions.workerSrc=new URL("./pdf.worker.min.mjs",import.meta.url).href,Dr)}function Of(n){let t=e=>e?[e.rel,e.t||0,e.s||0]:null;return{pmr:t(n.pmr),mxf:t(n.mxf),vv:t(n.vv),tl:t(n.tl)}}var Sh=(n,t)=>JSON.stringify(n||{})===JSON.stringify(t||{});function Uf(n){let t={};return n.types.forEach(e=>{let i={};e.mem.forEach(s=>{if(s.ply)return;let r=s.label||"?";(i[r]=i[r]||[]).push(Math.round(s.dim.len))}),Object.values(i).forEach(s=>s.sort((r,o)=>r-o)),t[e.mark]={n:e.count,span:Math.round(e.span),h:Math.round(e.height),mem:i,pl:(e.plates||[]).length}}),t}function Ff(n,t){let e=[];return!n||!t||[...new Set([...Object.keys(n),...Object.keys(t)])].sort((s,r)=>s.localeCompare(r,"sk",{numeric:!0})).forEach(s=>{let r=n[s],o=t[s];if(!r){e.push(`nov\xFD typ ${s} (${o.n} ks)`);return}if(!o){e.push(`typ ${s} u\u017E nie je`);return}r.n!==o.n&&e.push(`${s}: po\u010Det ${r.n} \u2192 ${o.n} ks`),Math.abs(r.span-o.span)>1&&e.push(`${s}: d\u013A\u017Eka ${r.span} \u2192 ${o.span} mm`),Math.abs(r.h-o.h)>1&&e.push(`${s}: v\xFD\u0161ka ${r.h} \u2192 ${o.h} mm`),r.pl!==o.pl&&e.push(`${s}: sty\u010Dn\xEDkov\xE9 dosky ${r.pl} \u2192 ${o.pl}`),[...new Set([...Object.keys(r.mem),...Object.keys(o.mem)])].forEach(l=>{let u=(r.mem[l]||[]).join("/"),h=(o.mem[l]||[]).join("/");u!==h&&e.push(`${s} ${l}: ${u||"\u2014"} \u2192 ${h||"\u2014"} mm`)})}),e}async function Bf(n){let t=await new Response(new Blob([JSON.stringify(n)]).stream().pipeThrough(new CompressionStream("gzip"))).arrayBuffer(),e=new Uint8Array(t),i="";for(let s=0;s<e.length;s+=32768)i+=String.fromCharCode.apply(null,e.subarray(s,s+32768));return btoa(i)}async function Hf(n){let t=await new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip"))).text();return JSON.parse(t)}var ne=n=>String(n??"").replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Gf=n=>typeof n=="string"?n.split("/").map(t=>Pe(+t)).join(" / "):Pe(n),Pe=(n,t=0)=>n==null||!isFinite(n)?"\u2013":(Math.round(n*10**t)/10**t).toLocaleString("sk-SK",{minimumFractionDigits:t,maximumFractionDigits:t}),wh=n=>{try{return localStorage.getItem(n)||""}catch{return""}},Nr=(n,t)=>{try{localStorage.setItem(n,t)}catch{}},zr="#1F5FA8",Wf="#E9CF97",Nv="#F4E6C2",Xf="#3A2E1E",Ov="#2E7D4F",Th="#C62828",ya="#E07B00",Rt={zk:wh("lnsm_vzk"),busy:!1,msg:"",find:null,used:{},R:null,sel:null,view:wh("lnsm_vzk_v")||"3d",err:"",brOn:(()=>{try{return JSON.parse(wh("lnsm_vzk_br")||"{}")||{}}catch{return{}}})()},Ah=new WeakMap,$f=(n,t)=>(Ah.has(t)||Ah.set(t,Xs(n,t)),Ah.get(t)),$e=null,rn=null;async function Lr(n,t){let e=await qs("/vaz",{method:"POST",body:JSON.stringify(n)});if(t&&e.ok&&(e.headers.get("Content-Type")||"").startsWith("application/octet-stream"))return e.arrayBuffer();let i=await e.json().catch(()=>({error:"neplatn\xE1 odpove\u010F servera ("+e.status+")"}));if(i.error)throw new Error(i.error);return i}var va=n=>Lr({op:"file",p:n},!0);kf(n=>Lr(n));function Uv(n,t){let e=n.files||[],i=p=>p.rel.toLowerCase(),s=p=>p.slice().sort((x,g)=>g.t-x.t)[0]||null,r=p=>/(^|\/)0?5[_ ]/.test(p.rel),o=p=>/(^|\/)0?6[_ ]/.test(p.rel),a=e.filter(p=>/\.pmr$/i.test(p.rel)),l=a.filter(r);l.length&&(a=l);let u=a.filter(p=>/pamir/i.test(p.rel));u.length&&(a=u);let h=a.filter(p=>p.rel.split("/").pop().toUpperCase().replace(/\.PMR$/,"")===t),f=h.length?s(h):s(a),c=e.filter(o),d=c.filter(p=>/\.pdf$/i.test(p.rel));return{pmr:f,pmrAll:a,mxf:s(c.filter(p=>/\.mxf$/i.test(p.rel))),vv:s(d.filter(p=>/vyrob|výrob/i.test(p.rel.split("/").pop()))),tl:s(d.filter(p=>/trusslist/i.test(i(p))&&!/montaz/i.test(i(p)))),tlm:s(d.filter(p=>/trusslist.*montaz/i.test(i(p)))),vk:d.filter(p=>/výkres krovu|vykres krovu/i.test(p.rel)),v3d:s(d.filter(p=>/3d v[ýy]kres/i.test(p.rel))),plr:s(d.filter(p=>/plr/i.test(p.rel.split("/").pop()))),mat:s(c.filter(p=>/material.*\.xlsx$/i.test(i(p)))),laser:c.filter(p=>/laser\/.*\.dxf$/i.test(i(p)))}}var Fv=[["find","H\u013Ead\xE1m z\xE1kazku v OneDrive"],["copy","Ulo\u017Een\xE1 k\xF3pia modelu"],["pmr","Pamir (.pmr) \u2013 tvar a rozmiestnenie"],["mxf","MXF \u2013 presn\xE9 tvary pr\xFAtov"],["vv","V\xFDrobn\xFD v\xFDkres \u2013 d\u013A\u017Eky a po\u010Dty"],["tl","TrussList \u2013 po\u010Dty kusov"],["build","Stavba modelu a kontrola"],["sp","Spoje z\xE1kazky"],["save","Uklad\xE1m k\xF3piu modelu"]];function Bv(){Rt.steps=Fv.map(([n,t])=>({k:n,n:t,st:"wait",t:"",f:0})),Rt.t0=Date.now()}function ce(n,t,e,i){let s=(Rt.steps||[]).find(r=>r.k===n);s&&(t&&(s.st=t),e!=null&&(s.t=e),s.f=i??(t==="ok"||t==="skip"?1:s.f),Vv())}function Hv(){let n=Rt.steps||[];return n.length?Math.round(n.reduce((t,e)=>t+(e.st==="ok"||e.st==="skip"||e.st==="err"?1:e.st==="run"?Math.min(.95,e.f||.15):0),0)/n.length*100):0}function kh(){let n=Rt.steps||[],t=Hv(),e={wait:'<i class="w"></i>',run:'<i class="r"></i>',ok:'<i class="o">\u2713</i>',skip:'<i class="s">\u2013</i>',err:'<i class="e">!</i>'};return`<div class="vzk-prog"><div class="vzk-pgh"><b>Na\u010D\xEDtavam z\xE1kazku ${ne(Rt.zk)}</b><span>${t} %</span></div><div class="vzk-pgb"><i style="width:${t}%"></i></div>
    <ul>${n.map(i=>`<li class="${i.st}">${e[i.st]}<span>${ne(i.n)}</span><small>${ne(i.t||"")}</small></li>`).join("")}</ul></div>`}function Vv(){let n=$e&&$e.querySelector(".vzk-prog");n&&(n.outerHTML=kh())}async function Ys(n,t){if(n=String(n||"").replace(/\s+/g,"").toUpperCase(),!(!n||Rt.busy)){Object.assign(Rt,{zk:n,busy:!0,err:"",msg:"",R:null,sel:null,find:null,used:{},diff:null,fromCopy:!1,snapAt:""}),Bv(),Nr("lnsm_vzk",n),ai();try{ce("find","run");let e=await Lr({op:"find",zk:n});if(!e.ok)throw new Error(e.msg||"Z\xE1kazka sa nena\u0161la.");let i=Uv(e,n);if(Rt.find=e,Rt.used=i,!i.pmr)throw new Error("V prie\u010Dinku "+e.name+" sa nena\u0161iel projekt Pamiru (.pmr v 05_Statika).");ce("find","ok",e.name+" \xB7 "+(e.files||[]).length+" s\xFAborov");let s=Of(i),r=null;ce("copy","run");try{let p=await Lr({op:"model_get",dir:e.dir},!0);p instanceof ArrayBuffer&&(r=await Hf(p))}catch(p){console.warn("k\xF3pia",p)}let o=[],a,l=null,u=null,h=null;if(r&&r.v===1&&Sh(r.fp,s)&&!t)ce("copy","ok","podklady sa nezmenili \u2013 model z k\xF3pie ("+String(r.at||"").slice(0,16).replace("T"," ")+")"),{pmr:a,mxf:l,vyr:u,tl:h}=r,Rt.fromCopy=!0,Rt.snapAt=r.at,["pmr","mxf","vv","tl"].forEach(p=>ce(p,"skip",i[p]?"z k\xF3pie":"nen\xE1jden\xE9"));else{if(ce("copy","ok",r?t?"na\u010D\xEDtavam znova z podkladov":"podklady sa zmenili \u2013 na\u010D\xEDtavam znova":"zatia\u013E nie je \u2013 vytvor\xEDm ju"),ce("pmr","run",i.pmr.rel),a=zd(await Dd(await va(i.pmr.p),p=>{let x=/(\d+)\s*\/\s*(\d+)/.exec(p);ce("pmr",null,i.pmr.rel+" \xB7 "+p,x?+x[1]/+x[2]:null)})),ce("pmr","ok",i.pmr.rel),i.mxf){ce("mxf","run",i.mxf.rel);try{l=Xd(new TextDecoder("utf-8").decode(await va(i.mxf.p))),ce("mxf","ok",i.mxf.rel+" \xB7 "+(l.inst||[]).length+" kusov")}catch(p){o.push("MXF: "+p.message),ce("mxf","err",p.message)}}else ce("mxf","skip","nen\xE1jden\xE9 \u2013 tvary z .pmr");if(i.vv||i.tl){let p=await Nf();if(i.vv){ce("vv","run",i.vv.rel);try{u=Kd(await nh(p,await va(i.vv.p))),ce("vv","ok",i.vv.rel)}catch(x){o.push("v\xFDrobn\xFD v\xFDkres: "+x.message),ce("vv","err",x.message)}}else ce("vv","skip","nen\xE1jden\xFD");if(i.tl){ce("tl","run",i.tl.rel);try{h=qd(await nh(p,await va(i.tl.p))),ce("tl","ok",i.tl.rel)}catch(x){o.push("TrussList: "+x.message),ce("tl","err",x.message)}}else ce("tl","skip","nen\xE1jden\xFD")}else ce("vv","skip","nen\xE1jden\xFD"),ce("tl","skip","nen\xE1jden\xFD")}ce("build","run");let f=Rt.fromCopy?null:JSON.stringify({pmr:a,mxf:l,vyr:u,tl:h});Rt.R=af({pmr:a,mxf:l,vyr:u,tl:h}),Rt.warn=o;let c=Uf(Rt.R),d=Rt.R.types.filter(p=>Rt.R.chk[p.mark].ok).length;if(ce("build","ok",Rt.R.types.length+" typov \xB7 "+Rt.R.types.reduce((p,x)=>p+x.count,0)+" ks \xB7 kontrola "+d+"/"+Rt.R.types.length),r&&!Rt.fromCopy&&r.sum){let p=Ff(r.sum,c);Rt.diff={list:p,at:r.at,forced:!!t&&Sh(r.fp,s)}}if(ce("sp","run"),await Rf(n),gt.err?(o.push(gt.err),ce("sp","err",gt.err)):ce("sp","ok",(gt.SP.list||[]).length+" spojov"),Rt.fromCopy)ce("save","skip","netreba \u2013 k\xF3pia je aktu\xE1lna");else{ce("save","run");try{let p=await Bf({v:1,at:new Date().toISOString(),zk:n,fp:s,sum:c,...JSON.parse(f)});await Lr({op:"model_put",dir:e.dir,data:p}),ce("save","ok","05_Statika/Tectum/model.json.gz"),Rt.snapAt=new Date().toISOString()}catch(p){ce("save","err",p.message),o.push("K\xF3piu modelu sa nepodarilo ulo\u017Ei\u0165: "+p.message)}}Rt.sel=null}catch(e){console.error(e),Rt.err=e.message||String(e),Rt.msg="";let i=(Rt.steps||[]).find(s=>s.st==="run");i&&(i.st="err",i.t=Rt.err)}Rt.busy=!1,ai()}}function jf(n){$e=n,ai()}function Gv(){let n=Rt.used||{},t=(e,i,s)=>`<span class="vzk-chip${e?" ok":""}" title="${ne(e?Array.isArray(e)?e.map(r=>r.rel).join(`
`):e.rel:"nen\xE1jden\xE9")}">${e?"\u2713":"\u2013"} ${ne(i)}${s?" "+s:""}</span>`;return Rt.find?t(n.pmr,"Pamir .pmr")+t(n.mxf,"MXF")+t(n.vv,"v\xFDrobn\xFD v\xFDkres")+t(n.tl,"TrussList")+t(n.vk&&n.vk.length?n.vk:null,"v\xFDkres krovu")+t(n.v3d,"3D v\xFDkres")+t(n.mat,"materi\xE1l .xlsx")+t(n.laser&&n.laser.length?n.laser:null,"laser DXF",n.laser&&n.laser.length?"("+n.laser.length+")":""):""}function ai(){if(!$e||!$e.isConnected)return;let n=Rt.R,t=n&&Rt.sel?n.types.find(a=>a.mark===Rt.sel):null,e=`<div class="vzk-top"><label>Z\xE1kazkov\xE9 \u010D\xEDslo <input id="vzk-zk" value="${ne(Rt.zk)}" placeholder="napr. 25ZK004" autocomplete="off" spellcheck="false"></label>
    <button class="pri" id="vzk-go"${Rt.busy?" disabled":""}>Na\u010D\xEDta\u0165</button>
    ${Rt.find?`<span class="vzk-dir" title="${ne(Rt.find.dir)}">${ne(Rt.find.name)}</span>`:""}<span class="vzk-chips">${Gv()}</span><span class="vzk-msg">${ne(Rt.msg)}</span></div>`,i="";if(Rt.err)i=`<div class="vzk-empty err">${ne(Rt.err)}</div>${Rt.steps?kh():""}`;else if(!n&&Rt.busy&&Rt.steps)i=kh();else if(!n)i=`<div class="vzk-empty">${Rt.busy?"Na\u010D\xEDtavam\u2026":"Zadaj z\xE1kazkov\xE9 \u010D\xEDslo a stla\u010D <b>Na\u010D\xEDta\u0165</b>. Program n\xE1jde prie\u010Dinok z\xE1kazky v OneDrive (pod\u013Ea projektu v Tectume), na\u010D\xEDta projekt Pamiru (05_Statika) a v\xFDrobn\xE9 podklady (06_V\xFDroba) a postav\xED strechu."}</div>`;else{let a=n.chk,l=n.types.filter(f=>a[f.mark].ok).length,u=n.types.map(f=>{let c=a[f.mark];return`<tr data-mk="${ne(f.mark)}" class="${Rt.sel===f.mark?"on":""}"><td><b>${ne(f.mark)}</b></td><td class="r">${f.count}</td><td class="r">${Pe(f.span)}</td><td class="r">${Pe(f.height)}</td>
      <td class="st ${c.ok?"ok":"bad"}" title="${ne(c.ok?"sed\xED s v\xFDrobn\xFDmi podkladmi":"nesed\xED \u2013 pozri Kontrolu")}">${c.ok?"\u2713":"\u2717"}</td></tr>`}).join(""),h=[["3d","3D"],["plan","P\xF4dorys"],["truss","V\xE4zn\xEDk"],["sp","V\xFDpis spojov"],["chk","Kontrola"]];i=`<div class="vzk-body"><aside class="vzk-side"><div class="vzk-ph">${ne(n.meta.TextValue0||"")} \xB7 ${ne(n.meta.TextValue1||"")}<small>${ne(n.job)} \xB7 Pamir ${ne(String(n.meta.ProgramVersionName||"").split(" ")[0])}</small></div>
        <table class="vzk-list"><thead><tr><th>V\xE4zn\xEDk</th><th class="r">ks</th><th class="r">d\u013A\u017Eka</th><th class="r">v\xFD\u0161ka</th><th title="kontrola s v\xFDrobn\xFDmi podkladmi">\u2713</th></tr></thead><tbody>${u}</tbody></table>
        <div class="vzk-sum">${n.types.reduce((f,c)=>f+c.count,0)} kusov \xB7 ${n.types.length} typov \xB7 kontrola ${l}/${n.types.length}${(Rt.warn||[]).length?'<br><span class="err">'+Rt.warn.map(ne).join("<br>")+"</span>":""}</div>
        <div class="vzk-src">${Rt.fromCopy?`<span>Model z ulo\u017Eenej k\xF3pie \xB7 ${ne(String(Rt.snapAt||"").slice(0,16).replace("T"," "))}</span>`:Rt.snapAt?"<span>K\xF3pia modelu ulo\u017Een\xE1 \xB7 05_Statika/Tectum</span>":""}<button id="vzk-reload" title="Na\u010D\xEDta\u0165 znova z .pmr, MXF a PDF a porovna\u0165 s k\xF3piou">Na\u010D\xEDta\u0165 znova z podkladov</button></div>
        ${Rt.diff?`<div class="vzk-diff${Rt.diff.list.length?" ch":""}"><b>${Rt.diff.list.length?Rt.diff.forced?"Na\u010D\xEDtan\xE9 znova \u2013 zmeny oproti k\xF3pii":"Podklady sa zmenili \u2013 zmeny v modeli":Rt.diff.forced?"Na\u010D\xEDtan\xE9 znova \u2013 model sa zhoduje s ulo\u017Eenou k\xF3piou":"Podklady sa zmenili, model je rovnak\xFD"}</b>${Rt.diff.list.length?`<ul>${Rt.diff.list.slice(0,40).map(f=>`<li>${ne(f)}</li>`).join("")}</ul>${Rt.diff.list.length>40?`<small>\u2026 a \u010Fal\u0161\xEDch ${Rt.diff.list.length-40}</small>`:""}<small>Skontroluj spoje na zmenen\xFDch v\xE4zn\xEDkoch.</small>`:""}</div>`:""}</aside>
      <main class="vzk-main"><div class="vzk-tabs">${h.map(([f,c])=>`<button data-v="${f}" class="${Rt.view===f?"on":""}">${c}</button>`).join("")}<span class="vzk-tt">${t?ne(t.mark)+" \u2013 "+t.count+" ks":""}</span><button class="vzk-sptg${gt.on?" on":""}" id="vzk-sptg" title="kladenie spojov v 3D">Spoje</button></div>
        <div class="vzk-view" id="vzk-view"></div></main></div>`}$e.innerHTML=`<div class="vzk">${e}${i}</div>`;let s=$e.querySelector("#vzk-zk");s.onkeydown=a=>{a.stopPropagation(),a.key==="Enter"&&Ys(s.value)},$e.querySelector("#vzk-go").onclick=()=>Ys(s.value);let r=$e.querySelector("#vzk-reload");if(r&&(r.onclick=()=>Ys(Rt.zk,!0)),!n){Rh();return}$e.querySelectorAll("[data-mk]").forEach(a=>a.onclick=()=>ba(a.dataset.mk===Rt.sel?null:a.dataset.mk,!0));let o=$e.querySelector("#vzk-sptg");o&&(o.onclick=()=>{gt.on=!gt.on,gt.on||(gt.P=gt.T=null),o.classList.toggle("on",gt.on),Rt.view!=="3d"?(Rt.view="3d",Nr("lnsm_vzk_v","3d"),ai()):rn&&rn.palDraw&&rn.palDraw()}),$e.querySelectorAll("[data-v]").forEach(a=>a.onclick=()=>{Rt.view=a.dataset.v,Nr("lnsm_vzk_v",Rt.view),Rt.view==="truss"&&!Rt.sel&&(Rt.sel=n.types[0].mark,Rt.autoSel=!0),Rt.view==="3d"&&Rt.autoSel&&(Rt.sel=null,Rt.autoSel=!1),ai()}),Rt.view==="truss"&&!Rt.sel&&(Rt.sel=n.types[0].mark,Rt.autoSel=!0),Yf()}function ba(n,t){if(Rt.sel=n,Rt.autoSel=!1,t&&Rt.view!=="truss"){$e.querySelectorAll("[data-mk]").forEach(s=>s.classList.toggle("on",s.dataset.mk===n));let e=$e.querySelector(".vzk-tt"),i=n&&Rt.R.types.find(s=>s.mark===n);e&&(e.textContent=i?i.mark+" \u2013 "+i.count+" ks":""),Rt.view==="3d"&&rn?rn.sel(n):Yf()}else ai()}function Yf(){let n=$e.querySelector("#vzk-view");n&&(Rt.view!=="3d"&&Rh(),Rt.view==="3d"?$v(n):Rt.view==="plan"?jv(n):Rt.view==="truss"?Yv(n):Rt.view==="sp"?Eh(n,Rt.R,()=>{Rt.view="3d",Nr("lnsm_vzk_v","3d"),ai()}):Zv(n))}var ns=null;function Wv(){if(!ns){let n=document.createElement("canvas");n.width=n.height=256;let t=n.getContext("2d"),e=t.createImageData(256,256);for(let i=0;i<256*256;i++){let s=238+Math.floor((Math.random()+Math.random()-1)*9);e.data[i*4]=s,e.data[i*4+1]=s-1,e.data[i*4+2]=s-4,e.data[i*4+3]=255}t.putImageData(e,0,0),ns=new Lo(n),ns.wrapS=ns.wrapT=Ps,ns.repeat.set(1.5,1.5),ns.colorSpace=nn}return new Re({color:16777215,emissive:2500134,map:ns,roughness:.95,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:2})}function Rh(){rn&&(rn.dispose(),rn=null)}function $v(n){if(rn&&rn.box===n){rn.sel(Rt.sel);return}Rh();let t=Rt.R,e=new Ns({antialias:!0,preserveDrawingBuffer:!0,logarithmicDepthBuffer:!0});e.setClearColor(15988215),n.appendChild(e.domElement);let i=new Os,s=new We(35,1,.05,2e3);s.up.set(0,0,1),i.add(new Bs(16777215,10135218,1.6));let r=new Hs(16777215,1.4);r.position.set(-30,-40,60),i.add(r);let o=(U,T)=>{let V=Ve(U,T);return[V[0]/1e3,V[1]/1e3,V[2]/1e3]},a=new cn;i.add(a);let l={},u={},h={};t.sol.forEach((U,T)=>{let V=t.byMark[U.tm];if(!V)return;U.members.forEach((ut,st)=>{(l[U.tm]=l[U.tm]||[]).push(ta(ut,U,o,st+T*3)),(u[U.tm]=u[U.tm]||[]).push(Vd(ut,U,o))});let X=V.members.length&&V.members.every(ut=>ut.sd),K=X?Math.max(...V.members.map(ut=>ut.depth))/2:0;(U.plates||V.plates||[]).forEach(ut=>{ut.at&&[-1,1].forEach(st=>(h[U.tm]=h[U.tm]||[]).push(X?Wd(ut,st,U,o,K):Gd(ut,st,U,o)))})});let f=[];t.sol.forEach(U=>{let T=t.byMark[U.tm];!T||!T.site||T.site.forEach(V=>{let X=new Wi(V.map(st=>new Pt(st[0],st[1]))),K=new Us(X,{depth:2*U.w2+6,bevelEnabled:!1}),ut=K.attributes.position;for(let st=0;st<ut.count;st++){let et=o(U,[ut.getX(st),ut.getY(st),ut.getZ(st)-U.w2-3]);ut.setXYZ(st,et[0],et[1],et[2])}K.computeVertexNormals(),f.push(K)})});let c=[],d={};if(Object.entries(l).forEach(([U,T])=>{let V=Si(T,!1);if(T.forEach(et=>et.dispose()),!V)return;let X=d[U]=new Re({color:14861968,roughness:.78,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}),K=new me(V,X);K.userData.mk=U,a.add(K),c.push(K);let ut=u[U];if(ut&&ut.length){let et=Si(ut,!1);if(ut.forEach(vt=>vt.dispose()),et){let vt=new ei(et,new Fn({color:4864548,transparent:!0,opacity:.45}));vt.userData.mkE=U,a.add(vt)}}let st=h[U];if(st&&st.length){let et=Si(st,!1);st.forEach(vt=>vt.dispose()),et&&a.add(new me(et,new Re({color:12108232,roughness:.6,metalness:.25})))}}),f.length){let U=Si(f,!1);f.forEach(T=>T.dispose()),a.add(new me(U,new Re({color:16747008,emissive:6959104,transparent:!0,opacity:.55,depthWrite:!1})))}{let U=t.pmr.layout.walls||[],T=$d(U),V=U.map(et=>et.zb).filter(et=>et!=null),X=V.length?V.sort((et,vt)=>V.filter(F=>F===vt).length-V.filter(F=>F===et).length)[0]:-3e3,K=(et,vt,F)=>{let J=new Us(new Wi(et.map(it=>new Pt(it[0]/1e3,it[1]/1e3))),{depth:F,bevelEnabled:!1});return J.translate(0,0,vt),J},ut=Math.max(0,...t.sol.flatMap(et=>et.members.flatMap(vt=>vt.V.map(F=>o(et,F)[2])))),st=[];if(U.forEach((et,vt)=>{if(!et.poly||et.poly.length<3)return;let F=(et.zb!=null?et.zb:X)/1e3;if(T.has(vt)){a.add(new me(K(et.poly,F,ut+.5-F),new Re({color:11885116,roughness:.9})));return}let J=et.pl!=null||et.gap!=null,it=J?(et.ph||0)/1e3:.045,tt=((et.zt||0)-(J&&et.gap||0))/1e3,bt=tt-(J?it:.045);if(a.add(new me(K(et.poly,F,Math.max(.05,bt-F)-.001),Wv())),J?et.pl>1&&!et.tp&&it>0:et.sup){let j=et.poly,Q=(J?et.pl:et.pw||145)/2,at=(N,xt)=>{let mt=[(N[0]+xt[0])/2,(N[1]+xt[1])/2],kt=Math.hypot(xt[0]-N[0],xt[1]-N[1])||1,wt=[(xt[0]-N[0])/kt,(xt[1]-N[1])/kt];return[[mt[0]-wt[0]*Q,mt[1]-wt[1]*Q],[mt[0]+wt[0]*Q,mt[1]+wt[1]*Q]]},W=at(j[0],j[1]),q=at(j[3]||j[2],j[2]);st.push(K([W[0],W[1],q[1],q[0]],bt,J?it:.045))}}),st.length){let et=Si(st,!1);if(st.forEach(vt=>vt.dispose()),et){let vt=new me(et,new Re({color:13215339,roughness:.8}));vt.userData.pom=1,a.add(vt),a.add(new ei(new Gi(et,30),new Fn({color:5916208,transparent:!0,opacity:.5})))}}}let p={};if(na.forEach(U=>{let T=new cn;T.visible=Rt.brOn[U.k]!==!1,p[U.k]=T,a.add(T)}),(t.pmr.layout.braces||[]).forEach(U=>{let T=Math.hypot(U.b[0]-U.a[0],U.b[1]-U.a[1],U.b[2]-U.a[2]);if(T<100)return;let V=$f(t,U),X=ia(U,V),K=et=>new nt(et[0],et[1],et[2]),ut=new Qe(T/1e3,X.h/1e3,X.t/1e3),st=new re().makeBasis(K(X.X),K(X.H),K(X.T));st.setPosition((U.a[0]+U.b[0])/2e3,(U.a[1]+U.b[1])/2e3,(U.a[2]+U.b[2])/2e3),ut.applyMatrix4(st),p[V].add(new me(ut,new Re({color:na.find(et=>et.k===V).col,roughness:.7})))}),(t.pmr.layout.braces||[]).length){let U={};(t.pmr.layout.braces||[]).forEach(V=>{let X=$f(t,V);U[X]=(U[X]||0)+1});let T=document.createElement("div");T.className="vzk-brbar",T.innerHTML="<b>Zavetrenie</b>"+na.filter(V=>U[V.k]).map(V=>`<label><input type="checkbox" data-br="${V.k}"${Rt.brOn[V.k]!==!1?" checked":""}><i style="background:${V.css}"></i>${V.n} <small>${U[V.k]}</small></label>`).join(""),n.appendChild(T),T.addEventListener("pointerdown",V=>V.stopPropagation()),T.querySelectorAll("[data-br]").forEach(V=>V.onchange=()=>{Rt.brOn[V.dataset.br]=V.checked,Nr("lnsm_vzk_br",JSON.stringify(Rt.brOn)),p[V.dataset.br].visible=V.checked,y=!0})}let x=new ti().setFromObject(a),g=x.getCenter(new nt),m=x.getSize(new nt).length(),_=new Zo(s,e.domElement);_.mouseButtons={LEFT:Cn.ROTATE,MIDDLE:Cn.PAN,RIGHT:Cn.PAN},_.rotateSpeed=.58,_.target.copy(g),s.position.set(g.x-m*.55,g.y-m*.85,g.z+m*.55),s.near=m/500,s.far=m*20,s.updateProjectionMatrix(),_.update();let y=!0,v=!0;_.addEventListener("change",()=>{y=!0});let A=()=>{let U=n.getBoundingClientRect();U.width<2||U.height<2||(e.setSize(U.width,U.height,!1),e.domElement.style.width=U.width+"px",e.domElement.style.height=U.height+"px",s.aspect=U.width/U.height,s.updateProjectionMatrix(),y=!0)},k=new ResizeObserver(A);k.observe(n),A();let C=()=>{if(v){if(!n.isConnected){Z.dispose();return}y&&(y=!1,e.render(i,s)),requestAnimationFrame(C)}},D=Pf({R:t,G:a,cam:s,dom:e.domElement,need:()=>{y=!0},changed:()=>S()}),w=()=>Object.values(d).concat(a.children.filter(U=>U.isMesh&&U.userData.pom).map(U=>U.material)),M=U=>{w().forEach(T=>{T.transparent=U,T.opacity=U?.3:1,T.depthWrite=!U,T.needsUpdate=!0}),y=!0},S=()=>{If(n,D,S,{xray:M});let U=$e&&$e.querySelector("#vzk-sptg");U&&U.classList.toggle("on",gt.on),gt.on||D.leave()};S(),e.domElement.addEventListener("pointermove",U=>D.move(U)),e.domElement.addEventListener("pointerleave",()=>D.leave());let I=U=>{n.isConnected&&(U.target&&/INPUT|SELECT|TEXTAREA/.test(U.target.tagName)||D.key(U)&&U.preventDefault())};window.addEventListener("keydown",I);let L=null;e.domElement.addEventListener("pointerdown",U=>{L=[U.clientX,U.clientY,U.button]}),e.domElement.addEventListener("pointerup",U=>{if(!L||L[2]!==0||Math.hypot(U.clientX-L[0],U.clientY-L[1])>4){L=null;return}L=null;let T=e.domElement.getBoundingClientRect(),V=new Yi;if(V.setFromCamera(new Pt((U.clientX-T.left)/T.width*2-1,-(U.clientY-T.top)/T.height*2+1),s),D.click(U,V))return;let X=V.intersectObjects(c,!1)[0];ba(X?X.object.userData.mk:null,!0)});let Z={box:n,scene:i,cam:s,renderer:e,need:()=>{y=!0},sel:U=>{Object.entries(d).forEach(([T,V])=>{let X=U===T;V.color.set(X?9286882:14861968),V.emissive.set(X?666202:0),V.transparent=!!U&&!X,V.opacity=U&&!X?.5:1,V.depthWrite=!(U&&!X),V.needsUpdate=!0}),y=!0},palDraw:S,dispose:()=>{v=!1,D.dispose(),window.removeEventListener("keydown",I),k.disconnect(),_.dispose(),i.traverse(U=>{U.geometry&&U.geometry.dispose(),U.material&&U.material.dispose()}),e.dispose(),e.domElement.parentNode&&e.domElement.remove(),rn===Z&&(rn=null)}};Z.spL=D,rn=Z,Z.sel(Rt.sel),C()}var Xv=n=>`${(+n[0]).toFixed(1)},${(-n[1]).toFixed(1)}`,is=(n,t)=>`<polygon points="${n.map(Xv).join(" ")}" ${t}/>`,In='vector-effect="non-scaling-stroke"';function Zf(n,t){let e=t.slice(),i=()=>n.setAttribute("viewBox",e.map(a=>a.toFixed(1)).join(" ")),s=a=>{let l=n.getBoundingClientRect(),u=Math.max(e[2]/l.width,e[3]/l.height),h=(l.width*u-e[2])/2,f=(l.height*u-e[3])/2;return[e[0]-h+(a.clientX-l.left)*u,e[1]-f+(a.clientY-l.top)*u,u]};n.addEventListener("wheel",a=>{a.preventDefault();let[l,u]=s(a),h=Math.exp((a.deltaY>0?1:-1)*Math.min(.35,Math.abs(a.deltaY)/400));e=[l-(l-e[0])*h,u-(u-e[1])*h,e[2]*h,e[3]*h],i()},{passive:!1});let r=null,o=0;n.addEventListener("pointerdown",a=>{if(a.button!==1)return;a.preventDefault();let l=performance.now();if(l-o<400){e=t.slice(),i(),o=0;return}o=l,r={x:a.clientX,y:a.clientY,vb:e.slice(),s:s(a)[2]},n.setPointerCapture(a.pointerId)}),n.addEventListener("pointermove",a=>{r&&(e=[r.vb[0]-(a.clientX-r.x)*r.s,r.vb[1]-(a.clientY-r.y)*r.s,e[2],e[3]],i())}),n.addEventListener("pointerup",()=>{r=null}),i()}var Kf=(n,t)=>{let e=n.map(o=>o[0]),i=n.map(o=>-o[1]),s=Math.min(...e)-t,r=Math.min(...i)-t;return[s,r,Math.max(...e)+t-s,Math.max(...i)+t-r]};function _a(n,t,e,i,s=Ov,r){let o=[t[0]-n[0],t[1]-n[1]],a=Math.hypot(o[0],o[1]);if(a<1)return"";let l=[o[0]/a,o[1]/a],u=[-l[1],l[0]],h=[n[0]+u[0]*e,n[1]+u[1]*e],f=[t[0]+u[0]*e,t[1]+u[1]*e],c=i*.35,d=g=>`<line x1="${(g[0]-(l[0]+u[0])*c).toFixed(1)}" y1="${(-(g[1]-(l[1]+u[1])*c)).toFixed(1)}" x2="${(g[0]+(l[0]+u[0])*c).toFixed(1)}" y2="${(-(g[1]+(l[1]+u[1])*c)).toFixed(1)}" stroke="${s}" ${In}/>`,p=Math.atan2(-l[1],l[0])*180/Math.PI;p>90&&(p-=180),p<-90&&(p+=180);let x=[(h[0]+f[0])/2,(h[1]+f[1])/2];return`<g class="dm"><line x1="${h[0].toFixed(1)}" y1="${(-h[1]).toFixed(1)}" x2="${f[0].toFixed(1)}" y2="${(-f[1]).toFixed(1)}" stroke="${s}" ${In}/>${d(h)}${d(f)}
    <line x1="${n[0].toFixed(1)}" y1="${(-n[1]).toFixed(1)}" x2="${(h[0]+u[0]*c).toFixed(1)}" y2="${(-(h[1]+u[1]*c)).toFixed(1)}" stroke="${s}" stroke-opacity=".5" ${In}/><line x1="${t[0].toFixed(1)}" y1="${(-t[1]).toFixed(1)}" x2="${(f[0]+u[0]*c).toFixed(1)}" y2="${(-(f[1]+u[1]*c)).toFixed(1)}" stroke="${s}" stroke-opacity=".5" ${In}/>
    <text x="${x[0].toFixed(1)}" y="${(-x[1]).toFixed(1)}" dy="-0.3em" font-size="${i}" fill="${s}" text-anchor="middle" transform="rotate(${p.toFixed(2)} ${x[0].toFixed(1)} ${(-x[1]).toFixed(1)})">${ne(r??Pe(a))}</text></g>`}function jv(n){let t=Rt.R,e=[],i=[];(t.pmr.layout.walls||[]).forEach(c=>{c.poly&&(i.push(is(c.poly,`fill="#E7EAEE" stroke="#A8B0B8" ${In}`)),c.poly.forEach(d=>e.push(d)))});let s=t.sol.map(c=>({S:c,pl:Jo(c),T:t.types.find(d=>d.mark===c.tm)})).filter(c=>c.pl&&c.pl.out&&c.pl.out.length>2);if(s.forEach(c=>c.pl.out.forEach(d=>e.push(d))),!e.length){n.innerHTML='<div class="vzk-empty">P\xF4dorys je pr\xE1zdny.</div>';return}let r=Kf(e,1600),o=Math.max(120,Math.min(260,Math.max(r[2],r[3])/90));s.forEach(({S:c,pl:d,T:p})=>{let x=Rt.sel===c.tm,g=!!c.lie;g&&d.mem&&d.mem.forEach(m=>i.push(is(m,`fill="${x?"#BFD5EE":"#F2D45C"}" stroke="${x?zr:"#6B5A1E"}" stroke-width="${x?1.4:.7}" ${In}`))),i.push(`<g class="tr" data-mk="${ne(c.tm)}">${is(d.out,`fill="${g?"none":x?"#BFD5EE":p&&p.brace?"#DDE6D2":Nv}" fill-opacity="${g?0:.95}" stroke="${x?zr:Xf}" stroke-width="${x?1.6:.9}" ${In}`)}</g>`)}),s.forEach(({S:c,pl:d})=>{let p=[d.out.reduce((m,_)=>m+_[0],0)/d.out.length,d.out.reduce((m,_)=>m+_[1],0)/d.out.length];if(c.lie){let m=d.out.map(A=>(A[0]-p[0])*c.u[0]+(A[1]-p[1])*c.u[1]),_=Math.min(...m),y=Math.max(...m),v=_+(y-_)*.32;p=[p[0]+c.u[0]*v,p[1]+c.u[1]*v]}let x=Math.atan2(-c.u[1],c.u[0])*180/Math.PI;x>90&&(x-=180),x<=-90&&(x+=180);let g=c.lie?0:o*.15;i.push(`<text x="${(p[0]+c.n[0]*g).toFixed(1)}" y="${(-(p[1]+c.n[1]*g)).toFixed(1)}" font-size="${(o*.9).toFixed(0)}" fill="${Rt.sel===c.tm?zr:"#1D2B30"}" font-weight="600" text-anchor="middle" dominant-baseline="middle" stroke="#fff" stroke-width="${(o*.25).toFixed(0)}" paint-order="stroke" transform="rotate(${x.toFixed(2)} ${(p[0]+c.n[0]*g).toFixed(1)} ${(-(p[1]+c.n[1]*g)).toFixed(1)})" pointer-events="none">${ne(c.tm)}</text>`)});let a=t.sol.filter(c=>!c.lie&&!(t.byMark[c.tm]||{}).brace),l={};a.forEach(c=>{let d=Math.round((Math.atan2(c.u[1],c.u[0])*180/Math.PI%180+180)%180);(l[d]=l[d]||[]).push(c)});let u=Object.values(l).sort((c,d)=>d.length-c.length)[0];if(u&&u.length>1){let c=u[0].u,d=[-c[1],c[0]],p=s.flatMap(I=>I.pl.out),x=Math.min(...p.map(I=>I[0]*c[0]+I[1]*c[1])),g=[...new Set(u.map(I=>Math.round((I.P0[0]*d[0]+I.P0[1]*d[1])*10)/10))].sort((I,L)=>I-L),m=I=>[d[0]*I+c[0]*(x-o*3),d[1]*I+c[1]*(x-o*3)],_=t.sol.filter(I=>I.lie).map(I=>Jo(I).out).filter(Boolean).flat().map(I=>I[0]*d[0]+I[1]*d[1]),y=_.length?[Math.min(..._,g[0]),Math.max(..._,g[g.length-1])]:null,v=(t.pmr.layout.walls||[]).flatMap(I=>(I.poly||[]).map(L=>L[0]*d[0]+L[1]*d[1])),A=v.length?Math.min(...v):null,k=v.length?Math.max(...v):null,C=A!=null&&A<g[0]-1&&A>g[0]-1500&&k>g[g.length-1]+1&&k<g[g.length-1]+1500,D=(C?[A]:[]).concat(g,C?[k]:[]),w=y?y[0]:D[0],M=y?y[1]:D[D.length-1];for(let I=0;I+1<D.length;I++)i.push(_a(m(D[I+1]),m(D[I]),0,o*.8));let S=[w].concat(C?[A,k]:[],[M]).filter((I,L,Z)=>!L||I-Z[L-1]>1);for(let I=0;I+1<S.length;I++)i.push(_a(m(S[I+1]),m(S[I]),o*2.4,o*.9))}let h=Df(t,o);i.push(h.svg),n.innerHTML=`<svg class="vzk-svg" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">${i.join("")}</svg>${zf(h.used)}<div class="vzk-hint">kolieskom pribl\xED\u017Ei\u0165 \xB7 stredn\xFDm tla\u010Didlom posun (dvojklik = cel\xE9) \xB7 klik na v\xE4zn\xEDk = v\xFDber</div>`;let f=n.querySelector("svg");Zf(f,r),f.addEventListener("click",c=>{let d=c.target.closest("[data-mk]");ba(d?d.dataset.mk:null,!0)})}function Yv(n){let t=Rt.R,e=t.types.find(S=>S.mark===Rt.sel)||t.types[0];if(!e)return;let i=t.chk[e.mark],s=e.mem.filter(S=>!S.ply),r=s.flatMap(S=>S.dim.out);if(!r.length){n.innerHTML='<div class="vzk-empty">V\xE4zn\xEDk nem\xE1 pr\xFAty.</div>';return}let o=Kf(r,600),a=Math.max(40,Math.min(150,Math.max(o[2],o[3])/55)),l=[];l.push(`<defs><pattern id="vzk-h" width="${a*.35}" height="${a*.35}" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="${a*.35}" stroke="${Th}" stroke-width="${a*.05}"/></pattern><pattern id="vzk-sc" width="${a*.5}" height="${a*.5}" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V${a*.5}M0 0H${a*.5}" stroke="${ya}" stroke-width="${a*.05}"/></pattern></defs>`),s.forEach(S=>{l.push(is(S.dim.out,`fill="${Wf}" stroke="${Xf}" stroke-width="0.8" ${In}`))});let u=(S,I)=>{let L=S.dim;if(!S.flat)return(L.bev[I]||{}).P;let Z=L.out,U=L.d,T=K=>K[0]*U[0]+K[1]*U[1],V=(L.s0+L.s1)/2,X=null;return Z.forEach((K,ut)=>{let st=Z[(ut+1)%Z.length],et=Math.hypot(st[0]-K[0],st[1]-K[1]);if(et<3)return;let vt=Math.abs((st[0]-K[0])*U[0]+(st[1]-K[1])*U[1])/et;if(vt<.005||vt>.995||((T(K)+T(st))/2<V?0:1)!==S.ukos[I].end||X)return;let[J,it]=Math.abs(T(K)-V)<Math.abs(T(st)-V)?[K,st]:[st,K],tt=T(it)-T(J);X=[J,it,[it[0]-U[0]*tt,it[1]-U[1]*tt]]}),X},h=s.map(S=>{let I=S.dim.out,L=[I.reduce((Z,U)=>Z+U[0],0)/I.length,I.reduce((Z,U)=>Z+U[1],0)/I.length];return[L[0]-a*.8,L[1]-a*.6,L[0]+a*.8,L[1]+a*.6]}),f=S=>!h.some(I=>S[0]<I[2]&&S[2]>I[0]&&S[1]<I[3]&&S[3]>I[1]);s.forEach(S=>S.ukos.forEach((I,L)=>{let Z=u(S,L);if(!Z)return;l.push(is(Z,`fill="url(#vzk-h)" stroke="${Th}" stroke-width="0.8" ${In}`));let U=[Z.reduce((K,ut)=>K+ut[0],0)/Z.length,Z.reduce((K,ut)=>K+ut[1],0)/Z.length],T="\xFAkos "+Pe(I.ang,1)+"\xB0",V=T.length*a*.62*.55,X=a*.62;for(let[K,ut]of[[0,1.1],[0,-1.5],[1,0],[-1,0],[0,2.2],[0,-2.6]]){let st=U[1]+ut*a,et=U[0]+K*(V/2+a*.4),vt=[et-V/2,st-X*.2,et+V/2,st+X];if(f(vt)){h.push(vt),l.push(`<text x="${et.toFixed(1)}" y="${(-st).toFixed(1)}" font-size="${X.toFixed(0)}" fill="${Th}" text-anchor="middle" stroke="#fff" stroke-width="${(a*.16).toFixed(0)}" paint-order="stroke">${T}</text>`);break}}})),e.plates.forEach(S=>{let I=S.a*Math.PI/180,L=[Math.cos(I),Math.sin(I)],Z=[-L[1],L[0]],U=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([T,V])=>[S.at[0]+T*S.l/2*L[0]+V*S.w/2*Z[0],S.at[1]+T*S.l/2*L[1]+V*S.w/2*Z[1]]);l.push(`<g class="pl">${is(U,`fill="#C9D1D7" fill-opacity=".75" stroke="#55606A" stroke-width="0.7" ${In}`)}<title>${ne(S.gauge+" "+S.type+" ("+Pe(S.w)+" \xD7 "+Pe(S.l)+")")}</title></g>`)});let c=(e.F.site||[]).map(S=>{let I=S.map(Z=>Z[0]),L=S.map(Z=>Z[1]);return{Q:S,x0:Math.min(...I),x1:Math.max(...I),y0:Math.min(...L),y1:Math.max(...L)}});c.forEach(S=>{l.push(is(S.Q,`fill="url(#vzk-sc)" stroke="${ya}" stroke-width="1.4" stroke-dasharray="6 3" ${In}`));let I="rez na stavbe "+Pe(S.x1-S.x0),L=(S.x0+S.x1)/2,Z=S.y0-a*1.3,U=[L-I.length*a*.3,Z-a*.2,L+I.length*a*.3,Z+a*.8];h.push(U),l.push(`<text x="${L.toFixed(1)}" y="${(-Z).toFixed(1)}" font-size="${(a*.8).toFixed(0)}" fill="${ya}" font-weight="600" text-anchor="middle" stroke="#fff" stroke-width="${(a*.16).toFixed(0)}" paint-order="stroke">${I}</text>`)}),s.forEach(S=>{let I=S.dim.out,L=[I.reduce((Z,U)=>Z+U[0],0)/I.length,I.reduce((Z,U)=>Z+U[1],0)/I.length];l.push(`<text x="${L[0].toFixed(1)}" y="${(-L[1]).toFixed(1)}" font-size="${a.toFixed(0)}" font-weight="600" fill="#1D2B30" text-anchor="middle" dominant-baseline="middle" stroke="${Wf}" stroke-width="${(a*.3).toFixed(0)}" paint-order="stroke">${ne(S.label)}</text>`)});let d=r.map(S=>S[0]),p=r.map(S=>S[1]),x=Math.min(...d),g=Math.max(...d),m=Math.min(...p),_=Math.max(...p);l.push(_a([g,m],[x,m],a*3,a,zr)),l.push(_a([x,m],[x,_],a*3,a,zr));let y=[o[0]-a*4,o[1]-a*2,o[2]+a*6,o[3]+a*6],v={};(i.cut||[]).forEach(S=>{v[S.label]=S});let A=[];s.forEach(S=>{let I=A.find(L=>L.label===S.label);I||A.push(I={label:S.label,kind:S.kind,b:S.b,h:S.h,grade:S.grade,L:[],LC:[],bev:[],ang:[],n:0}),I.n++,I.L.push(Math.round(S.dim.len)),S.dim.lenC!=null&&I.LC.push(Math.round(S.dim.lenC)),S.ukos.forEach(L=>I.bev.push(L.ang)),S.rez.forEach(L=>I.ang.push(L.ang))});let k=S=>{let I=/^([A-Z]*)(\d*)/.exec(S);return(I[1]==="O"?0:I[1]==="U"?1:I[1]?3:2)*1e3+(+I[2]||0)};A.sort((S,I)=>k(S.label)-k(I.label));let C=S=>[...new Set(S)],D=A.map(S=>{let I=v[S.label];return`<tr class="${I?I.ok?"":"bad":""}"><td><b>${ne(S.label)}</b></td><td>${ne(S.kind||"")}</td><td>${S.b||"\u2013"} \xD7 ${S.h||"\u2013"}</td><td class="r">${S.n*(e.S&&e.S.ply||1)}</td><td class="r">${C(S.L).map(L=>Pe(L)).join(" / ")}</td><td class="r">${C(S.LC).map(L=>Pe(L)).join(" / ")||"\u2013"}</td>
    <td class="ang">${C(S.ang).sort((L,Z)=>L-Z).map(L=>Pe(L,1)+"\xB0").join(", ")}</td><td class="uk">${C(S.bev).map(L=>Pe(L,1)+"\xB0").join(", ")}</td><td class="r">${I&&I.pdf?Gf(I.pdf.len)+(I.pdf.lenC?" / "+Gf(I.pdf.lenC):""):"\u2013"}</td><td class="st ${I?I.ok?"ok":"bad":""}">${I?I.ok?"\u2713":"\u2717":""}</td></tr>`}).join(""),w={};e.plates.forEach(S=>{let I=S.gauge+" "+S.type+" ("+Pe(S.w)+"\xD7"+Pe(S.l)+")";w[I]=(w[I]||0)+2});let M=e.MX?"men\xE1 pr\xFAtov z MXF":s.some(S=>S.byPdf)?"men\xE1 pr\xFAtov pod\u013Ea po\u0159ezovej sch\xE9my":"men\xE1 pr\xFAtov odhadom (bez MXF a v\xFDrobn\xE9ho v\xFDkresu)";n.innerHTML=`<div class="vzk-tr"><div class="vzk-trd"><svg class="vzk-svg" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">${l.join("")}</svg>
      <div class="vzk-hint">${ne(e.mark)} \xB7 ${e.count} ks \xB7 d\u013A\u017Eka ${Pe(g-x)} \xB7 v\xFD\u0161ka ${Pe(_-m)} mm \xB7 ${ne(M)} \xB7 \xFAkos = \u0161rafovan\xFD koniec (rez \u0161ikmo cez hr\xFAbku pr\xFAta)${c.length?' \xB7 <b style="color:'+ya+'">rez na stavbe</b> = pr\xFAt ide z v\xFDroby v celku, oran\u017Eov\xE1 oblas\u0165 sa vyre\u017Ee a\u017E na stavbe ('+c.map(S=>Pe(S.x1-S.x0)+" mm od "+Pe(S.x0)).join(", ")+")":""}</div></div>
    <div class="vzk-trt"><table class="vzk-tab"><thead><tr><th>Pr\xFAt</th><th>Druh</th><th>Prierez</th><th class="r">ks/v\xE4z.</th><th class="r">Celkov\xE1</th><th class="r">Stredov\xE1</th><th>Uhly rezov</th><th>\xDAkos</th><th class="r">V\xFDrobn\xFD v\xFDkres</th><th></th></tr></thead><tbody>${D}</tbody></table>
      <table class="vzk-tab"><thead><tr><th>Sty\u010Dn\xEDkov\xE9 dosky (obojstranne)</th><th class="r">ks/v\xE4z.</th></tr></thead><tbody>${Object.entries(w).map(([S,I])=>`<tr><td>${ne(S)}</td><td class="r">${I}</td></tr>`).join("")||'<tr><td colspan="2">\u2013</td></tr>'}</tbody></table></div></div>`,Zf(n.querySelector("svg"),y)}function Zv(n){let t=Rt.R,e=t.chk,i=Rt.used||{},s=t.types.map(r=>{let o=e[r.mark],a=o.cut.length,l=o.cut.filter(c=>c.ok).length,u=o.count,h=o.cut.filter(c=>!c.ok).map(c=>`${c.label}: ${c.miss==="pdf"?"nie je v po\u0159ezovej sch\xE9me":[c.okL===!1?"d\u013A\u017Eka "+(c.our.len||[]).join("/")+" \u2194 "+(c.pdf&&c.pdf.len):"",c.okC===!1?"stredov\xE1 "+(c.our.lenC||[]).join("/")+" \u2194 "+(c.pdf&&c.pdf.lenC):"",c.okN===!1?"po\u010Det "+c.our.n*1+" \u2194 "+(c.pdf&&c.pdf.total):"",c.okS===!1?"prierez":""].filter(Boolean).join(", ")}`),f=o.pmrDiff?`projekt .pmr \u2260 v\xFDroba: ${o.pmrDiff.n!==u.plan?"v .pmr "+o.pmrDiff.n+" ks":""}${o.pmrDiff.n!==u.plan&&o.pmrDiff.max>1.5?", ":""}${o.pmrDiff.max>1.5?"tvar inak a\u017E o "+Pe(o.pmrDiff.max,0)+" mm":""}`:"";return o.mxf&&o.mxf.bad.forEach(c=>h.push(`MXF ${c.label}${c.bev?" (\xFAkos)":""}: ${Pe(c.dev,1)} mm`)),o.plates&&!o.plates.ok&&h.push("dosky: "+o.plates.rows.filter(c=>c.our!==c.pdf).map(c=>c.k.replace("|"," ")+" "+c.our+"\u2194"+c.pdf).join(", ")),`<tr class="${o.ok?"":"bad"}" data-mk="${ne(r.mark)}"><td><b>${ne(r.mark)}</b></td><td class="r">${u.plan}</td><td class="r">${u.pdf??"\u2013"}</td><td class="r">${u.tl??"\u2013"}</td><td class="r">${t.useMx?"pod\u013Ea MXF":o.mxf?Pe(o.mxf.max,1)+" mm":"\u2013"}</td><td class="r">${a?l+" / "+a:"\u2013"}</td>
      <td class="r">${o.plates?o.plates.ok?"\u2713":"\u2717":"\u2013"}</td><td class="r">${o.cut.length&&o.cut.every(c=>c.okA!==!1)?"\u2713":o.cut.length?"\u2717":"\u2013"}</td><td class="st ${o.ok?"ok":"bad"}">${o.ok?"\u2713":"\u2717"}</td><td class="ds">${h.map(ne).join("<br>")}${f?`${h.length?"<br>":""}<span class="vzk-inf">${ne(f)}</span>`:""}</td></tr>`}).join("");n.innerHTML=`<div class="vzk-chk">${t.useMx?"<p><b>V\xE4zn\xEDky s\xFA pod\u013Ea v\xFDroby (MXF)</b> \u2013 tvary, dosky a po\u010Dty presne ako sa vyrobia. Steny, pom\xFArnice a zavetrenie s\xFA z .pmr. Kde sa ulo\u017Een\xFD projekt .pmr l\xED\u0161i od v\xFDroby (neskor\u0161ie \xFApravy pred v\xFDrobou), je to uveden\xE9 sivo.</p>":""}<p>Strecha z <b>${ne(i.pmr?i.pmr.rel:"")}</b> porovnan\xE1 s v\xFDrobn\xFDmi podkladmi: ${i.mxf?"<b>MXF</b> (ka\u017Ed\xFD kus v priestore \u2013 v\u0161etky vrcholy pr\xFAtov aj \xFAkosy)":"MXF nie je"}, ${i.vv?"<b>v\xFDrobn\xFD v\xFDkres</b> (po\u0159ezov\xE9 sch\xE9ma \u2013 d\u013A\u017Eky, uhly, prierezy, po\u010Dty; v\xFDkaz \u2013 sty\u010Dn\xEDkov\xE9 dosky)":"v\xFDrobn\xFD v\xFDkres nie je"}, ${i.tl?"<b>TrussList</b> (po\u010Dty)":"TrussList nie je"}.</p>
    <table class="vzk-tab"><thead><tr><th>V\xE4zn\xEDk</th><th class="r">ks p\xF4dorys</th><th class="r">ks v\xFDkres</th><th class="r">ks TrussList</th><th class="r">MXF 3D max</th><th class="r">pr\xFAty sedia</th><th class="r">dosky</th><th class="r">uhly</th><th>\u2713</th><th>rozdiely</th></tr></thead><tbody>${s}</tbody></table>
    <p class="vzk-note">Tolerancia: d\u013A\u017Eky \xB11 mm (v\xFDkres zaokr\xFAh\u013Euje na mm), uhly \xB10,25\xB0, MXF 1,5 mm.</p></div>`,n.querySelectorAll("[data-mk]").forEach(r=>r.onclick=()=>{Rt.sel=r.dataset.mk,Rt.view="truss",ai()})}typeof window<"u"&&(window.__vaz={VZ:Rt,SPS:gt,v3:()=>rn,load:Ys,view:n=>{Rt.view=n,ai()},select:n=>ba(n,!1)});var Kv=document.getElementById("pg"),Ch=document.getElementById("vzst");window.addEventListener("lnsvz-status",n=>{Ch&&(Ch.textContent=n.detail.t,Ch.className=n.detail.bad?"bad":n.detail.t==="Ulo\u017Een\xE9"?"ok":"")});(async()=>{await Dh(),jf(Kv);let n=new URLSearchParams(location.search).get("zk");n&&Ys(n)})();
/*! Bundled license information:

polygon-clipping/dist/polygon-clipping.umd.js:
  (**
   * splaytree v3.1.2
   * Fast Splay tree for Node and browser
   *
   * @author Alexander Milevski <info@w8r.name>
   * @license MIT
   * @preserve
   *)
  (*! *****************************************************************************
      Copyright (c) Microsoft Corporation. All rights reserved.
      Licensed under the Apache License, Version 2.0 (the "License"); you may not use
      this file except in compliance with the License. You may obtain a copy of the
      License at http://www.apache.org/licenses/LICENSE-2.0
  
      THIS CODE IS PROVIDED ON AN *AS IS* BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
      KIND, EITHER EXPRESS OR IMPLIED, INCLUDING WITHOUT LIMITATION ANY IMPLIED
      WARRANTIES OR CONDITIONS OF TITLE, FITNESS FOR A PARTICULAR PURPOSE,
      MERCHANTABLITY OR NON-INFRINGEMENT.
  
      See the Apache Version 2.0 License for specific language governing permissions
      and limitations under the License.
      ***************************************************************************** *)

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
