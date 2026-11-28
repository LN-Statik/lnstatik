import{a as Vf,b as Gf}from"./chunk-SQE76S5B.js";var Ud=Vf((Zc,Kc)=>{(function(n,t){typeof Zc=="object"&&typeof Kc<"u"?Kc.exports=t():typeof define=="function"&&define.amd?define(t):(n=typeof globalThis<"u"?globalThis:n||self,n.polygonClipping=t())})(Zc,(function(){"use strict";function n($,b){var E={label:0,sent:function(){if(H[0]&1)throw H[1];return H[1]},trys:[],ops:[]},P,L,H,lt;return lt={next:ht(0),throw:ht(1),return:ht(2)},typeof Symbol=="function"&&(lt[Symbol.iterator]=function(){return this}),lt;function ht(rt){return function(ot){return G([rt,ot])}}function G(rt){if(P)throw new TypeError("Generator is already executing.");for(;E;)try{if(P=1,L&&(H=rt[0]&2?L.return:rt[0]?L.throw||((H=L.return)&&H.call(L),0):L.next)&&!(H=H.call(L,rt[1])).done)return H;switch(L=0,H&&(rt=[rt[0]&2,H.value]),rt[0]){case 0:case 1:H=rt;break;case 4:return E.label++,{value:rt[1],done:!1};case 5:E.label++,L=rt[1],rt=[0];continue;case 7:rt=E.ops.pop(),E.trys.pop();continue;default:if(H=E.trys,!(H=H.length>0&&H[H.length-1])&&(rt[0]===6||rt[0]===2)){E=0;continue}if(rt[0]===3&&(!H||rt[1]>H[0]&&rt[1]<H[3])){E.label=rt[1];break}if(rt[0]===6&&E.label<H[1]){E.label=H[1],H=rt;break}if(H&&E.label<H[2]){E.label=H[2],E.ops.push(rt);break}H[2]&&E.ops.pop(),E.trys.pop();continue}rt=b.call($,E)}catch(ot){rt=[6,ot],L=0}finally{P=H=0}if(rt[0]&5)throw rt[1];return{value:rt[0]?rt[1]:void 0,done:!0}}}var t=(function(){function $(b,E){this.next=null,this.key=b,this.data=E,this.left=null,this.right=null}return $})();function e($,b){return $>b?1:$<b?-1:0}function i($,b,E){for(var P=new t(null,null),L=P,H=P;;){var lt=E($,b.key);if(lt<0){if(b.left===null)break;if(E($,b.left.key)<0){var ht=b.left;if(b.left=ht.right,ht.right=b,b=ht,b.left===null)break}H.left=b,H=b,b=b.left}else if(lt>0){if(b.right===null)break;if(E($,b.right.key)>0){var ht=b.right;if(b.right=ht.left,ht.left=b,b=ht,b.right===null)break}L.right=b,L=b,b=b.right}else break}return L.right=b.left,H.left=b.right,b.left=P.right,b.right=P.left,b}function s($,b,E,P){var L=new t($,b);if(E===null)return L.left=L.right=null,L;E=i($,E,P);var H=P($,E.key);return H<0?(L.left=E.left,L.right=E,E.left=null):H>=0&&(L.right=E.right,L.left=E,E.right=null),L}function r($,b,E){var P=null,L=null;if(b){b=i($,b,E);var H=E(b.key,$);H===0?(P=b.left,L=b.right):H<0?(L=b.right,b.right=null,P=b):(P=b.left,b.left=null,L=b)}return{left:P,right:L}}function o($,b,E){return b===null?$:($===null||(b=i($.key,b,E),b.left=$),b)}function a($,b,E,P,L){if($){P(""+b+(E?"\u2514\u2500\u2500 ":"\u251C\u2500\u2500 ")+L($)+`
`);var H=b+(E?"    ":"\u2502   ");$.left&&a($.left,H,!1,P,L),$.right&&a($.right,H,!0,P,L)}}var l=(function(){function $(b){b===void 0&&(b=e),this._root=null,this._size=0,this._comparator=b}return $.prototype.insert=function(b,E){return this._size++,this._root=s(b,E,this._root,this._comparator)},$.prototype.add=function(b,E){var P=new t(b,E);this._root===null&&(P.left=P.right=null,this._size++,this._root=P);var L=this._comparator,H=i(b,this._root,L),lt=L(b,H.key);return lt===0?this._root=H:(lt<0?(P.left=H.left,P.right=H,H.left=null):lt>0&&(P.right=H.right,P.left=H,H.right=null),this._size++,this._root=P),this._root},$.prototype.remove=function(b){this._root=this._remove(b,this._root,this._comparator)},$.prototype._remove=function(b,E,P){var L;if(E===null)return null;E=i(b,E,P);var H=P(b,E.key);return H===0?(E.left===null?L=E.right:(L=i(b,E.left,P),L.right=E.right),this._size--,L):E},$.prototype.pop=function(){var b=this._root;if(b){for(;b.left;)b=b.left;return this._root=i(b.key,this._root,this._comparator),this._root=this._remove(b.key,this._root,this._comparator),{key:b.key,data:b.data}}return null},$.prototype.findStatic=function(b){for(var E=this._root,P=this._comparator;E;){var L=P(b,E.key);if(L===0)return E;L<0?E=E.left:E=E.right}return null},$.prototype.find=function(b){return this._root&&(this._root=i(b,this._root,this._comparator),this._comparator(b,this._root.key)!==0)?null:this._root},$.prototype.contains=function(b){for(var E=this._root,P=this._comparator;E;){var L=P(b,E.key);if(L===0)return!0;L<0?E=E.left:E=E.right}return!1},$.prototype.forEach=function(b,E){for(var P=this._root,L=[],H=!1;!H;)P!==null?(L.push(P),P=P.left):L.length!==0?(P=L.pop(),b.call(E,P),P=P.right):H=!0;return this},$.prototype.range=function(b,E,P,L){for(var H=[],lt=this._comparator,ht=this._root,G;H.length!==0||ht;)if(ht)H.push(ht),ht=ht.left;else{if(ht=H.pop(),G=lt(ht.key,E),G>0)break;if(lt(ht.key,b)>=0&&P.call(L,ht))return this;ht=ht.right}return this},$.prototype.keys=function(){var b=[];return this.forEach(function(E){var P=E.key;return b.push(P)}),b},$.prototype.values=function(){var b=[];return this.forEach(function(E){var P=E.data;return b.push(P)}),b},$.prototype.min=function(){return this._root?this.minNode(this._root).key:null},$.prototype.max=function(){return this._root?this.maxNode(this._root).key:null},$.prototype.minNode=function(b){if(b===void 0&&(b=this._root),b)for(;b.left;)b=b.left;return b},$.prototype.maxNode=function(b){if(b===void 0&&(b=this._root),b)for(;b.right;)b=b.right;return b},$.prototype.at=function(b){for(var E=this._root,P=!1,L=0,H=[];!P;)if(E)H.push(E),E=E.left;else if(H.length>0){if(E=H.pop(),L===b)return E;L++,E=E.right}else P=!0;return null},$.prototype.next=function(b){var E=this._root,P=null;if(b.right){for(P=b.right;P.left;)P=P.left;return P}for(var L=this._comparator;E;){var H=L(b.key,E.key);if(H===0)break;H<0?(P=E,E=E.left):E=E.right}return P},$.prototype.prev=function(b){var E=this._root,P=null;if(b.left!==null){for(P=b.left;P.right;)P=P.right;return P}for(var L=this._comparator;E;){var H=L(b.key,E.key);if(H===0)break;H<0?E=E.left:(P=E,E=E.right)}return P},$.prototype.clear=function(){return this._root=null,this._size=0,this},$.prototype.toList=function(){return f(this._root)},$.prototype.load=function(b,E,P){E===void 0&&(E=[]),P===void 0&&(P=!1);var L=b.length,H=this._comparator;if(P&&m(b,E,0,L-1,H),this._root===null)this._root=u(b,E,0,L),this._size=L;else{var lt=d(this.toList(),h(b,E),H);L=this._size+L,this._root=c({head:lt},0,L)}return this},$.prototype.isEmpty=function(){return this._root===null},Object.defineProperty($.prototype,"size",{get:function(){return this._size},enumerable:!0,configurable:!0}),Object.defineProperty($.prototype,"root",{get:function(){return this._root},enumerable:!0,configurable:!0}),$.prototype.toString=function(b){b===void 0&&(b=function(P){return String(P.key)});var E=[];return a(this._root,"",!0,function(P){return E.push(P)},b),E.join("")},$.prototype.update=function(b,E,P){var L=this._comparator,H=r(b,this._root,L),lt=H.left,ht=H.right;L(b,E)<0?ht=s(E,P,ht,L):lt=s(E,P,lt,L),this._root=o(lt,ht,L)},$.prototype.split=function(b){return r(b,this._root,this._comparator)},$.prototype[Symbol.iterator]=function(){var b,E,P;return n(this,function(L){switch(L.label){case 0:b=this._root,E=[],P=!1,L.label=1;case 1:return P?[3,6]:b===null?[3,2]:(E.push(b),b=b.left,[3,5]);case 2:return E.length===0?[3,4]:(b=E.pop(),[4,b]);case 3:return L.sent(),b=b.right,[3,5];case 4:P=!0,L.label=5;case 5:return[3,1];case 6:return[2]}})},$})();function u($,b,E,P){var L=P-E;if(L>0){var H=E+Math.floor(L/2),lt=$[H],ht=b[H],G=new t(lt,ht);return G.left=u($,b,E,H),G.right=u($,b,H+1,P),G}return null}function h($,b){for(var E=new t(null,null),P=E,L=0;L<$.length;L++)P=P.next=new t($[L],b[L]);return P.next=null,E.next}function f($){for(var b=$,E=[],P=!1,L=new t(null,null),H=L;!P;)b?(E.push(b),b=b.left):E.length>0?(b=H=H.next=E.pop(),b=b.right):P=!0;return H.next=null,L.next}function c($,b,E){var P=E-b;if(P>0){var L=b+Math.floor(P/2),H=c($,b,L),lt=$.head;return lt.left=H,$.head=$.head.next,lt.right=c($,L+1,E),lt}return null}function d($,b,E){for(var P=new t(null,null),L=P,H=$,lt=b;H!==null&&lt!==null;)E(H.key,lt.key)<0?(L.next=H,H=H.next):(L.next=lt,lt=lt.next),L=L.next;return H!==null?L.next=H:lt!==null&&(L.next=lt),P.next}function m($,b,E,P,L){if(!(E>=P)){for(var H=$[E+P>>1],lt=E-1,ht=P+1;;){do lt++;while(L($[lt],H)<0);do ht--;while(L($[ht],H)>0);if(lt>=ht)break;var G=$[lt];$[lt]=$[ht],$[ht]=G,G=b[lt],b[lt]=b[ht],b[ht]=G}m($,b,E,ht,L),m($,b,ht+1,P,L)}}let x=($,b)=>$.ll.x<=b.x&&b.x<=$.ur.x&&$.ll.y<=b.y&&b.y<=$.ur.y,g=($,b)=>{if(b.ur.x<$.ll.x||$.ur.x<b.ll.x||b.ur.y<$.ll.y||$.ur.y<b.ll.y)return null;let E=$.ll.x<b.ll.x?b.ll.x:$.ll.x,P=$.ur.x<b.ur.x?$.ur.x:b.ur.x,L=$.ll.y<b.ll.y?b.ll.y:$.ll.y,H=$.ur.y<b.ur.y?$.ur.y:b.ur.y;return{ll:{x:E,y:L},ur:{x:P,y:H}}},p=Number.EPSILON;p===void 0&&(p=Math.pow(2,-52));let _=p*p,y=($,b)=>{if(-p<$&&$<p&&-p<b&&b<p)return 0;let E=$-b;return E*E<_*$*b?0:$<b?-1:1};class v{constructor(){this.reset()}reset(){this.xRounder=new A,this.yRounder=new A}round(b,E){return{x:this.xRounder.round(b),y:this.yRounder.round(E)}}}class A{constructor(){this.tree=new l,this.round(0)}round(b){let E=this.tree.add(b),P=this.tree.prev(E);if(P!==null&&y(E.key,P.key)===0)return this.tree.remove(b),P.key;let L=this.tree.next(E);return L!==null&&y(E.key,L.key)===0?(this.tree.remove(b),L.key):b}}let R=new v,C=11102230246251565e-32,D=134217729,w=(3+8*C)*C;function M($,b,E,P,L){let H,lt,ht,G,rt=b[0],ot=P[0],j=0,dt=0;ot>rt==ot>-rt?(H=rt,rt=b[++j]):(H=ot,ot=P[++dt]);let yt=0;if(j<$&&dt<E)for(ot>rt==ot>-rt?(lt=rt+H,ht=H-(lt-rt),rt=b[++j]):(lt=ot+H,ht=H-(lt-ot),ot=P[++dt]),H=lt,ht!==0&&(L[yt++]=ht);j<$&&dt<E;)ot>rt==ot>-rt?(lt=H+rt,G=lt-H,ht=H-(lt-G)+(rt-G),rt=b[++j]):(lt=H+ot,G=lt-H,ht=H-(lt-G)+(ot-G),ot=P[++dt]),H=lt,ht!==0&&(L[yt++]=ht);for(;j<$;)lt=H+rt,G=lt-H,ht=H-(lt-G)+(rt-G),rt=b[++j],H=lt,ht!==0&&(L[yt++]=ht);for(;dt<E;)lt=H+ot,G=lt-H,ht=H-(lt-G)+(ot-G),ot=P[++dt],H=lt,ht!==0&&(L[yt++]=ht);return(H!==0||yt===0)&&(L[yt++]=H),yt}function S($,b){let E=b[0];for(let P=1;P<$;P++)E+=b[P];return E}function I($){return new Float64Array($)}let z=(3+16*C)*C,Z=(2+12*C)*C,U=(9+64*C)*C*C,T=I(4),V=I(8),X=I(12),K=I(16),ut=I(4);function st($,b,E,P,L,H,lt){let ht,G,rt,ot,j,dt,yt,It,Ut,Yt,Ft,ee,xe,Se,Ie,be,We,De,rn=$-L,$e=E-L,on=b-H,Xe=P-H;Se=rn*Xe,dt=D*rn,yt=dt-(dt-rn),It=rn-yt,dt=D*Xe,Ut=dt-(dt-Xe),Yt=Xe-Ut,Ie=It*Yt-(Se-yt*Ut-It*Ut-yt*Yt),be=on*$e,dt=D*on,yt=dt-(dt-on),It=on-yt,dt=D*$e,Ut=dt-(dt-$e),Yt=$e-Ut,We=It*Yt-(be-yt*Ut-It*Ut-yt*Yt),Ft=Ie-We,j=Ie-Ft,T[0]=Ie-(Ft+j)+(j-We),ee=Se+Ft,j=ee-Se,xe=Se-(ee-j)+(Ft-j),Ft=xe-be,j=xe-Ft,T[1]=xe-(Ft+j)+(j-be),De=ee+Ft,j=De-ee,T[2]=ee-(De-j)+(Ft-j),T[3]=De;let mn=S(4,T),ai=Z*lt;if(mn>=ai||-mn>=ai||(j=$-rn,ht=$-(rn+j)+(j-L),j=E-$e,rt=E-($e+j)+(j-L),j=b-on,G=b-(on+j)+(j-H),j=P-Xe,ot=P-(Xe+j)+(j-H),ht===0&&G===0&&rt===0&&ot===0)||(ai=U*lt+w*Math.abs(mn),mn+=rn*ot+Xe*ht-(on*rt+$e*G),mn>=ai||-mn>=ai))return mn;Se=ht*Xe,dt=D*ht,yt=dt-(dt-ht),It=ht-yt,dt=D*Xe,Ut=dt-(dt-Xe),Yt=Xe-Ut,Ie=It*Yt-(Se-yt*Ut-It*Ut-yt*Yt),be=G*$e,dt=D*G,yt=dt-(dt-G),It=G-yt,dt=D*$e,Ut=dt-(dt-$e),Yt=$e-Ut,We=It*Yt-(be-yt*Ut-It*Ut-yt*Yt),Ft=Ie-We,j=Ie-Ft,ut[0]=Ie-(Ft+j)+(j-We),ee=Se+Ft,j=ee-Se,xe=Se-(ee-j)+(Ft-j),Ft=xe-be,j=xe-Ft,ut[1]=xe-(Ft+j)+(j-be),De=ee+Ft,j=De-ee,ut[2]=ee-(De-j)+(Ft-j),ut[3]=De;let _a=M(4,T,4,ut,V);Se=rn*ot,dt=D*rn,yt=dt-(dt-rn),It=rn-yt,dt=D*ot,Ut=dt-(dt-ot),Yt=ot-Ut,Ie=It*Yt-(Se-yt*Ut-It*Ut-yt*Yt),be=on*rt,dt=D*on,yt=dt-(dt-on),It=on-yt,dt=D*rt,Ut=dt-(dt-rt),Yt=rt-Ut,We=It*Yt-(be-yt*Ut-It*Ut-yt*Yt),Ft=Ie-We,j=Ie-Ft,ut[0]=Ie-(Ft+j)+(j-We),ee=Se+Ft,j=ee-Se,xe=Se-(ee-j)+(Ft-j),Ft=xe-be,j=xe-Ft,ut[1]=xe-(Ft+j)+(j-be),De=ee+Ft,j=De-ee,ut[2]=ee-(De-j)+(Ft-j),ut[3]=De;let ba=M(_a,V,4,ut,X);Se=ht*ot,dt=D*ht,yt=dt-(dt-ht),It=ht-yt,dt=D*ot,Ut=dt-(dt-ot),Yt=ot-Ut,Ie=It*Yt-(Se-yt*Ut-It*Ut-yt*Yt),be=G*rt,dt=D*G,yt=dt-(dt-G),It=G-yt,dt=D*rt,Ut=dt-(dt-rt),Yt=rt-Ut,We=It*Yt-(be-yt*Ut-It*Ut-yt*Yt),Ft=Ie-We,j=Ie-Ft,ut[0]=Ie-(Ft+j)+(j-We),ee=Se+Ft,j=ee-Se,xe=Se-(ee-j)+(Ft-j),Ft=xe-be,j=xe-Ft,ut[1]=xe-(Ft+j)+(j-be),De=ee+Ft,j=De-ee,ut[2]=ee-(De-j)+(Ft-j),ut[3]=De;let Ma=M(ba,X,4,ut,K);return K[Ma-1]}function et($,b,E,P,L,H){let lt=(b-H)*(E-L),ht=($-L)*(P-H),G=lt-ht,rt=Math.abs(lt+ht);return Math.abs(G)>=z*rt?G:-st($,b,E,P,L,H,rt)}let vt=($,b)=>$.x*b.y-$.y*b.x,F=($,b)=>$.x*b.x+$.y*b.y,J=($,b,E)=>{let P=et($.x,$.y,b.x,b.y,E.x,E.y);return P>0?-1:P<0?1:0},it=$=>Math.sqrt(F($,$)),tt=($,b,E)=>{let P={x:b.x-$.x,y:b.y-$.y},L={x:E.x-$.x,y:E.y-$.y};return vt(L,P)/it(L)/it(P)},bt=($,b,E)=>{let P={x:b.x-$.x,y:b.y-$.y},L={x:E.x-$.x,y:E.y-$.y};return F(L,P)/it(L)/it(P)},Y=($,b,E)=>b.y===0?null:{x:$.x+b.x/b.y*(E-$.y),y:E},Q=($,b,E)=>b.x===0?null:{x:E,y:$.y+b.y/b.x*(E-$.x)},at=($,b,E,P)=>{if(b.x===0)return Q(E,P,$.x);if(P.x===0)return Q($,b,E.x);if(b.y===0)return Y(E,P,$.y);if(P.y===0)return Y($,b,E.y);let L=vt(b,P);if(L==0)return null;let H={x:E.x-$.x,y:E.y-$.y},lt=vt(H,b)/L,ht=vt(H,P)/L,G=$.x+ht*b.x,rt=E.x+lt*P.x,ot=$.y+ht*b.y,j=E.y+lt*P.y,dt=(G+rt)/2,yt=(ot+j)/2;return{x:dt,y:yt}};class W{static compare(b,E){let P=W.comparePoints(b.point,E.point);return P!==0?P:(b.point!==E.point&&b.link(E),b.isLeft!==E.isLeft?b.isLeft?1:-1:N.compare(b.segment,E.segment))}static comparePoints(b,E){return b.x<E.x?-1:b.x>E.x?1:b.y<E.y?-1:b.y>E.y?1:0}constructor(b,E){b.events===void 0?b.events=[this]:b.events.push(this),this.point=b,this.isLeft=E}link(b){if(b.point===this.point)throw new Error("Tried to link already linked events");let E=b.point.events;for(let P=0,L=E.length;P<L;P++){let H=E[P];this.point.events.push(H),H.point=this.point}this.checkForConsuming()}checkForConsuming(){let b=this.point.events.length;for(let E=0;E<b;E++){let P=this.point.events[E];if(P.segment.consumedBy===void 0)for(let L=E+1;L<b;L++){let H=this.point.events[L];H.consumedBy===void 0&&P.otherSE.point.events===H.otherSE.point.events&&P.segment.consume(H.segment)}}}getAvailableLinkedEvents(){let b=[];for(let E=0,P=this.point.events.length;E<P;E++){let L=this.point.events[E];L!==this&&!L.segment.ringOut&&L.segment.isInResult()&&b.push(L)}return b}getLeftmostComparator(b){let E=new Map,P=L=>{let H=L.otherSE;E.set(L,{sine:tt(this.point,b.point,H.point),cosine:bt(this.point,b.point,H.point)})};return(L,H)=>{E.has(L)||P(L),E.has(H)||P(H);let{sine:lt,cosine:ht}=E.get(L),{sine:G,cosine:rt}=E.get(H);return lt>=0&&G>=0?ht<rt?1:ht>rt?-1:0:lt<0&&G<0?ht<rt?-1:ht>rt?1:0:G<lt?-1:G>lt?1:0}}}let q=0;class N{static compare(b,E){let P=b.leftSE.point.x,L=E.leftSE.point.x,H=b.rightSE.point.x,lt=E.rightSE.point.x;if(lt<P)return 1;if(H<L)return-1;let ht=b.leftSE.point.y,G=E.leftSE.point.y,rt=b.rightSE.point.y,ot=E.rightSE.point.y;if(P<L){if(G<ht&&G<rt)return 1;if(G>ht&&G>rt)return-1;let j=b.comparePoint(E.leftSE.point);if(j<0)return 1;if(j>0)return-1;let dt=E.comparePoint(b.rightSE.point);return dt!==0?dt:-1}if(P>L){if(ht<G&&ht<ot)return-1;if(ht>G&&ht>ot)return 1;let j=E.comparePoint(b.leftSE.point);if(j!==0)return j;let dt=b.comparePoint(E.rightSE.point);return dt<0?1:dt>0?-1:1}if(ht<G)return-1;if(ht>G)return 1;if(H<lt){let j=E.comparePoint(b.rightSE.point);if(j!==0)return j}if(H>lt){let j=b.comparePoint(E.rightSE.point);if(j<0)return 1;if(j>0)return-1}if(H!==lt){let j=rt-ht,dt=H-P,yt=ot-G,It=lt-L;if(j>dt&&yt<It)return 1;if(j<dt&&yt>It)return-1}return H>lt?1:H<lt||rt<ot?-1:rt>ot?1:b.id<E.id?-1:b.id>E.id?1:0}constructor(b,E,P,L){this.id=++q,this.leftSE=b,b.segment=this,b.otherSE=E,this.rightSE=E,E.segment=this,E.otherSE=b,this.rings=P,this.windings=L}static fromRing(b,E,P){let L,H,lt,ht=W.comparePoints(b,E);if(ht<0)L=b,H=E,lt=1;else if(ht>0)L=E,H=b,lt=-1;else throw new Error(`Tried to create degenerate segment at [${b.x}, ${b.y}]`);let G=new W(L,!0),rt=new W(H,!1);return new N(G,rt,[P],[lt])}replaceRightSE(b){this.rightSE=b,this.rightSE.segment=this,this.rightSE.otherSE=this.leftSE,this.leftSE.otherSE=this.rightSE}bbox(){let b=this.leftSE.point.y,E=this.rightSE.point.y;return{ll:{x:this.leftSE.point.x,y:b<E?b:E},ur:{x:this.rightSE.point.x,y:b>E?b:E}}}vector(){return{x:this.rightSE.point.x-this.leftSE.point.x,y:this.rightSE.point.y-this.leftSE.point.y}}isAnEndpoint(b){return b.x===this.leftSE.point.x&&b.y===this.leftSE.point.y||b.x===this.rightSE.point.x&&b.y===this.rightSE.point.y}comparePoint(b){if(this.isAnEndpoint(b))return 0;let E=this.leftSE.point,P=this.rightSE.point,L=this.vector();if(E.x===P.x)return b.x===E.x?0:b.x<E.x?1:-1;let H=(b.y-E.y)/L.y,lt=E.x+H*L.x;if(b.x===lt)return 0;let ht=(b.x-E.x)/L.x,G=E.y+ht*L.y;return b.y===G?0:b.y<G?-1:1}getIntersection(b){let E=this.bbox(),P=b.bbox(),L=g(E,P);if(L===null)return null;let H=this.leftSE.point,lt=this.rightSE.point,ht=b.leftSE.point,G=b.rightSE.point,rt=x(E,ht)&&this.comparePoint(ht)===0,ot=x(P,H)&&b.comparePoint(H)===0,j=x(E,G)&&this.comparePoint(G)===0,dt=x(P,lt)&&b.comparePoint(lt)===0;if(ot&&rt)return dt&&!j?lt:!dt&&j?G:null;if(ot)return j&&H.x===G.x&&H.y===G.y?null:H;if(rt)return dt&&lt.x===ht.x&&lt.y===ht.y?null:ht;if(dt&&j)return null;if(dt)return lt;if(j)return G;let yt=at(H,this.vector(),ht,b.vector());return yt===null||!x(L,yt)?null:R.round(yt.x,yt.y)}split(b){let E=[],P=b.events!==void 0,L=new W(b,!0),H=new W(b,!1),lt=this.rightSE;this.replaceRightSE(H),E.push(H),E.push(L);let ht=new N(L,lt,this.rings.slice(),this.windings.slice());return W.comparePoints(ht.leftSE.point,ht.rightSE.point)>0&&ht.swapEvents(),W.comparePoints(this.leftSE.point,this.rightSE.point)>0&&this.swapEvents(),P&&(L.checkForConsuming(),H.checkForConsuming()),E}swapEvents(){let b=this.rightSE;this.rightSE=this.leftSE,this.leftSE=b,this.leftSE.isLeft=!0,this.rightSE.isLeft=!1;for(let E=0,P=this.windings.length;E<P;E++)this.windings[E]*=-1}consume(b){let E=this,P=b;for(;E.consumedBy;)E=E.consumedBy;for(;P.consumedBy;)P=P.consumedBy;let L=N.compare(E,P);if(L!==0){if(L>0){let H=E;E=P,P=H}if(E.prev===P){let H=E;E=P,P=H}for(let H=0,lt=P.rings.length;H<lt;H++){let ht=P.rings[H],G=P.windings[H],rt=E.rings.indexOf(ht);rt===-1?(E.rings.push(ht),E.windings.push(G)):E.windings[rt]+=G}P.rings=null,P.windings=null,P.consumedBy=E,P.leftSE.consumedBy=E.leftSE,P.rightSE.consumedBy=E.rightSE}}prevInResult(){return this._prevInResult!==void 0?this._prevInResult:(this.prev?this.prev.isInResult()?this._prevInResult=this.prev:this._prevInResult=this.prev.prevInResult():this._prevInResult=null,this._prevInResult)}beforeState(){if(this._beforeState!==void 0)return this._beforeState;if(!this.prev)this._beforeState={rings:[],windings:[],multiPolys:[]};else{let b=this.prev.consumedBy||this.prev;this._beforeState=b.afterState()}return this._beforeState}afterState(){if(this._afterState!==void 0)return this._afterState;let b=this.beforeState();this._afterState={rings:b.rings.slice(0),windings:b.windings.slice(0),multiPolys:[]};let E=this._afterState.rings,P=this._afterState.windings,L=this._afterState.multiPolys;for(let ht=0,G=this.rings.length;ht<G;ht++){let rt=this.rings[ht],ot=this.windings[ht],j=E.indexOf(rt);j===-1?(E.push(rt),P.push(ot)):P[j]+=ot}let H=[],lt=[];for(let ht=0,G=E.length;ht<G;ht++){if(P[ht]===0)continue;let rt=E[ht],ot=rt.poly;if(lt.indexOf(ot)===-1)if(rt.isExterior)H.push(ot);else{lt.indexOf(ot)===-1&&lt.push(ot);let j=H.indexOf(rt.poly);j!==-1&&H.splice(j,1)}}for(let ht=0,G=H.length;ht<G;ht++){let rt=H[ht].multiPoly;L.indexOf(rt)===-1&&L.push(rt)}return this._afterState}isInResult(){if(this.consumedBy)return!1;if(this._isInResult!==void 0)return this._isInResult;let b=this.beforeState().multiPolys,E=this.afterState().multiPolys;switch(St.type){case"union":{let P=b.length===0,L=E.length===0;this._isInResult=P!==L;break}case"intersection":{let P,L;b.length<E.length?(P=b.length,L=E.length):(P=E.length,L=b.length),this._isInResult=L===St.numMultiPolys&&P<L;break}case"xor":{let P=Math.abs(b.length-E.length);this._isInResult=P%2===1;break}case"difference":{let P=L=>L.length===1&&L[0].isSubject;this._isInResult=P(b)!==P(E);break}default:throw new Error(`Unrecognized operation type found ${St.type}`)}return this._isInResult}}class xt{constructor(b,E,P){if(!Array.isArray(b)||b.length===0)throw new Error("Input geometry is not a valid Polygon or MultiPolygon");if(this.poly=E,this.isExterior=P,this.segments=[],typeof b[0][0]!="number"||typeof b[0][1]!="number")throw new Error("Input geometry is not a valid Polygon or MultiPolygon");let L=R.round(b[0][0],b[0][1]);this.bbox={ll:{x:L.x,y:L.y},ur:{x:L.x,y:L.y}};let H=L;for(let lt=1,ht=b.length;lt<ht;lt++){if(typeof b[lt][0]!="number"||typeof b[lt][1]!="number")throw new Error("Input geometry is not a valid Polygon or MultiPolygon");let G=R.round(b[lt][0],b[lt][1]);G.x===H.x&&G.y===H.y||(this.segments.push(N.fromRing(H,G,this)),G.x<this.bbox.ll.x&&(this.bbox.ll.x=G.x),G.y<this.bbox.ll.y&&(this.bbox.ll.y=G.y),G.x>this.bbox.ur.x&&(this.bbox.ur.x=G.x),G.y>this.bbox.ur.y&&(this.bbox.ur.y=G.y),H=G)}(L.x!==H.x||L.y!==H.y)&&this.segments.push(N.fromRing(H,L,this))}getSweepEvents(){let b=[];for(let E=0,P=this.segments.length;E<P;E++){let L=this.segments[E];b.push(L.leftSE),b.push(L.rightSE)}return b}}class mt{constructor(b,E){if(!Array.isArray(b))throw new Error("Input geometry is not a valid Polygon or MultiPolygon");this.exteriorRing=new xt(b[0],this,!0),this.bbox={ll:{x:this.exteriorRing.bbox.ll.x,y:this.exteriorRing.bbox.ll.y},ur:{x:this.exteriorRing.bbox.ur.x,y:this.exteriorRing.bbox.ur.y}},this.interiorRings=[];for(let P=1,L=b.length;P<L;P++){let H=new xt(b[P],this,!1);H.bbox.ll.x<this.bbox.ll.x&&(this.bbox.ll.x=H.bbox.ll.x),H.bbox.ll.y<this.bbox.ll.y&&(this.bbox.ll.y=H.bbox.ll.y),H.bbox.ur.x>this.bbox.ur.x&&(this.bbox.ur.x=H.bbox.ur.x),H.bbox.ur.y>this.bbox.ur.y&&(this.bbox.ur.y=H.bbox.ur.y),this.interiorRings.push(H)}this.multiPoly=E}getSweepEvents(){let b=this.exteriorRing.getSweepEvents();for(let E=0,P=this.interiorRings.length;E<P;E++){let L=this.interiorRings[E].getSweepEvents();for(let H=0,lt=L.length;H<lt;H++)b.push(L[H])}return b}}class Rt{constructor(b,E){if(!Array.isArray(b))throw new Error("Input geometry is not a valid Polygon or MultiPolygon");try{typeof b[0][0][0]=="number"&&(b=[b])}catch{}this.polys=[],this.bbox={ll:{x:Number.POSITIVE_INFINITY,y:Number.POSITIVE_INFINITY},ur:{x:Number.NEGATIVE_INFINITY,y:Number.NEGATIVE_INFINITY}};for(let P=0,L=b.length;P<L;P++){let H=new mt(b[P],this);H.bbox.ll.x<this.bbox.ll.x&&(this.bbox.ll.x=H.bbox.ll.x),H.bbox.ll.y<this.bbox.ll.y&&(this.bbox.ll.y=H.bbox.ll.y),H.bbox.ur.x>this.bbox.ur.x&&(this.bbox.ur.x=H.bbox.ur.x),H.bbox.ur.y>this.bbox.ur.y&&(this.bbox.ur.y=H.bbox.ur.y),this.polys.push(H)}this.isSubject=E}getSweepEvents(){let b=[];for(let E=0,P=this.polys.length;E<P;E++){let L=this.polys[E].getSweepEvents();for(let H=0,lt=L.length;H<lt;H++)b.push(L[H])}return b}}class wt{static factory(b){let E=[];for(let P=0,L=b.length;P<L;P++){let H=b[P];if(!H.isInResult()||H.ringOut)continue;let lt=null,ht=H.leftSE,G=H.rightSE,rt=[ht],ot=ht.point,j=[];for(;lt=ht,ht=G,rt.push(ht),ht.point!==ot;)for(;;){let dt=ht.getAvailableLinkedEvents();if(dt.length===0){let Ut=rt[0].point,Yt=rt[rt.length-1].point;throw new Error(`Unable to complete output ring starting at [${Ut.x}, ${Ut.y}]. Last matching segment found ends at [${Yt.x}, ${Yt.y}].`)}if(dt.length===1){G=dt[0].otherSE;break}let yt=null;for(let Ut=0,Yt=j.length;Ut<Yt;Ut++)if(j[Ut].point===ht.point){yt=Ut;break}if(yt!==null){let Ut=j.splice(yt)[0],Yt=rt.splice(Ut.index);Yt.unshift(Yt[0].otherSE),E.push(new wt(Yt.reverse()));continue}j.push({index:rt.length,point:ht.point});let It=ht.getLeftmostComparator(lt);G=dt.sort(It)[0].otherSE;break}E.push(new wt(rt))}return E}constructor(b){this.events=b;for(let E=0,P=b.length;E<P;E++)b[E].segment.ringOut=this;this.poly=null}getGeom(){let b=this.events[0].point,E=[b];for(let rt=1,ot=this.events.length-1;rt<ot;rt++){let j=this.events[rt].point,dt=this.events[rt+1].point;J(j,b,dt)!==0&&(E.push(j),b=j)}if(E.length===1)return null;let P=E[0],L=E[1];J(P,b,L)===0&&E.shift(),E.push(E[0]);let H=this.isExteriorRing()?1:-1,lt=this.isExteriorRing()?0:E.length-1,ht=this.isExteriorRing()?E.length:-1,G=[];for(let rt=lt;rt!=ht;rt+=H)G.push([E[rt].x,E[rt].y]);return G}isExteriorRing(){if(this._isExteriorRing===void 0){let b=this.enclosingRing();this._isExteriorRing=b?!b.isExteriorRing():!0}return this._isExteriorRing}enclosingRing(){return this._enclosingRing===void 0&&(this._enclosingRing=this._calcEnclosingRing()),this._enclosingRing}_calcEnclosingRing(){let b=this.events[0];for(let L=1,H=this.events.length;L<H;L++){let lt=this.events[L];W.compare(b,lt)>0&&(b=lt)}let E=b.segment.prevInResult(),P=E?E.prevInResult():null;for(;;){if(!E)return null;if(!P)return E.ringOut;if(P.ringOut!==E.ringOut)return P.ringOut.enclosingRing()!==E.ringOut?E.ringOut:E.ringOut.enclosingRing();E=P.prevInResult(),P=E?E.prevInResult():null}}}class Tt{constructor(b){this.exteriorRing=b,b.poly=this,this.interiorRings=[]}addInterior(b){this.interiorRings.push(b),b.poly=this}getGeom(){let b=[this.exteriorRing.getGeom()];if(b[0]===null)return null;for(let E=0,P=this.interiorRings.length;E<P;E++){let L=this.interiorRings[E].getGeom();L!==null&&b.push(L)}return b}}class kt{constructor(b){this.rings=b,this.polys=this._composePolys(b)}getGeom(){let b=[];for(let E=0,P=this.polys.length;E<P;E++){let L=this.polys[E].getGeom();L!==null&&b.push(L)}return b}_composePolys(b){let E=[];for(let P=0,L=b.length;P<L;P++){let H=b[P];if(!H.poly)if(H.isExteriorRing())E.push(new Tt(H));else{let lt=H.enclosingRing();lt.poly||E.push(new Tt(lt)),lt.poly.addInterior(H)}}return E}}class B{constructor(b){let E=arguments.length>1&&arguments[1]!==void 0?arguments[1]:N.compare;this.queue=b,this.tree=new l(E),this.segments=[]}process(b){let E=b.segment,P=[];if(b.consumedBy)return b.isLeft?this.queue.remove(b.otherSE):this.tree.remove(E),P;let L=b.isLeft?this.tree.add(E):this.tree.find(E);if(!L)throw new Error(`Unable to find segment #${E.id} [${E.leftSE.point.x}, ${E.leftSE.point.y}] -> [${E.rightSE.point.x}, ${E.rightSE.point.y}] in SweepLine tree.`);let H=L,lt=L,ht,G;for(;ht===void 0;)H=this.tree.prev(H),H===null?ht=null:H.key.consumedBy===void 0&&(ht=H.key);for(;G===void 0;)lt=this.tree.next(lt),lt===null?G=null:lt.key.consumedBy===void 0&&(G=lt.key);if(b.isLeft){let rt=null;if(ht){let j=ht.getIntersection(E);if(j!==null&&(E.isAnEndpoint(j)||(rt=j),!ht.isAnEndpoint(j))){let dt=this._splitSafely(ht,j);for(let yt=0,It=dt.length;yt<It;yt++)P.push(dt[yt])}}let ot=null;if(G){let j=G.getIntersection(E);if(j!==null&&(E.isAnEndpoint(j)||(ot=j),!G.isAnEndpoint(j))){let dt=this._splitSafely(G,j);for(let yt=0,It=dt.length;yt<It;yt++)P.push(dt[yt])}}if(rt!==null||ot!==null){let j=null;rt===null?j=ot:ot===null?j=rt:j=W.comparePoints(rt,ot)<=0?rt:ot,this.queue.remove(E.rightSE),P.push(E.rightSE);let dt=E.split(j);for(let yt=0,It=dt.length;yt<It;yt++)P.push(dt[yt])}P.length>0?(this.tree.remove(E),P.push(b)):(this.segments.push(E),E.prev=ht)}else{if(ht&&G){let rt=ht.getIntersection(G);if(rt!==null){if(!ht.isAnEndpoint(rt)){let ot=this._splitSafely(ht,rt);for(let j=0,dt=ot.length;j<dt;j++)P.push(ot[j])}if(!G.isAnEndpoint(rt)){let ot=this._splitSafely(G,rt);for(let j=0,dt=ot.length;j<dt;j++)P.push(ot[j])}}}this.tree.remove(E)}return P}_splitSafely(b,E){this.tree.remove(b);let P=b.rightSE;this.queue.remove(P);let L=b.split(E);return L.push(P),b.consumedBy===void 0&&this.tree.add(b),L}}let k=typeof process<"u"&&process.env.POLYGON_CLIPPING_MAX_QUEUE_SIZE||1e6,ct=typeof process<"u"&&process.env.POLYGON_CLIPPING_MAX_SWEEPLINE_SEGMENTS||1e6;class _t{run(b,E,P){St.type=b,R.reset();let L=[new Rt(E,!0)];for(let j=0,dt=P.length;j<dt;j++)L.push(new Rt(P[j],!1));if(St.numMultiPolys=L.length,St.type==="difference"){let j=L[0],dt=1;for(;dt<L.length;)g(L[dt].bbox,j.bbox)!==null?dt++:L.splice(dt,1)}if(St.type==="intersection")for(let j=0,dt=L.length;j<dt;j++){let yt=L[j];for(let It=j+1,Ut=L.length;It<Ut;It++)if(g(yt.bbox,L[It].bbox)===null)return[]}let H=new l(W.compare);for(let j=0,dt=L.length;j<dt;j++){let yt=L[j].getSweepEvents();for(let It=0,Ut=yt.length;It<Ut;It++)if(H.insert(yt[It]),H.size>k)throw new Error("Infinite loop when putting segment endpoints in a priority queue (queue size too big).")}let lt=new B(H),ht=H.size,G=H.pop();for(;G;){let j=G.key;if(H.size===ht){let yt=j.segment;throw new Error(`Unable to pop() ${j.isLeft?"left":"right"} SweepEvent [${j.point.x}, ${j.point.y}] from segment #${yt.id} [${yt.leftSE.point.x}, ${yt.leftSE.point.y}] -> [${yt.rightSE.point.x}, ${yt.rightSE.point.y}] from queue.`)}if(H.size>k)throw new Error("Infinite loop when passing sweep line over endpoints (queue size too big).");if(lt.segments.length>ct)throw new Error("Infinite loop when passing sweep line over endpoints (too many sweep line segments).");let dt=lt.process(j);for(let yt=0,It=dt.length;yt<It;yt++){let Ut=dt[yt];Ut.consumedBy===void 0&&H.insert(Ut)}ht=H.size,G=H.pop()}R.reset();let rt=wt.factory(lt.segments);return new kt(rt).getGeom()}}let St=new _t;var $t={union:function($){for(var b=arguments.length,E=new Array(b>1?b-1:0),P=1;P<b;P++)E[P-1]=arguments[P];return St.run("union",$,E)},intersection:function($){for(var b=arguments.length,E=new Array(b>1?b-1:0),P=1;P<b;P++)E[P-1]=arguments[P];return St.run("intersection",$,E)},xor:function($){for(var b=arguments.length,E=new Array(b>1?b-1:0),P=1;P<b;P++)E[P-1]=arguments[P];return St.run("xor",$,E)},difference:function($){for(var b=arguments.length,E=new Array(b>1?b-1:0),P=1;P<b;P++)E[P-1]=arguments[P];return St.run("difference",$,E)}};return $t}))});var Ea=(n,t)=>{try{return n.getItem(t)||""}catch{return""}},Wf=Ea(localStorage,"lns_api")||"https://lnstatik-api.lnstatika.workers.dev/api";function $f(n=!0){let t=n?{"Content-Type":"application/json"}:{},e=Ea(sessionStorage,"lns_tok"),i=Ea(sessionStorage,"lns_viewas");return e&&(t.Authorization="Bearer "+e),i&&(t["X-View-As"]=i),t}async function Zs(n,t={}){let e;try{e=await fetch(Wf+n,Object.assign({headers:$f(!!t.body)},t))}catch{throw new Error("server Tectumu je nedostupn\xFD \u2013 skontroluj pripojenie")}if(e.status===401)try{parent.postMessage({type:"lnsvaz-auth"},"*")}catch{}return e}var zr={},Ch=0;async function Ph(){try{let n=await Zs("/vaz/kniznica");n.ok&&(zr=await n.json()||{})}catch(n){console.warn(n)}return zr}var Sa=()=>zr;function ss(){clearTimeout(Ch),Ch=setTimeout(async()=>{try{let n=await Zs("/vaz/kniznica",{method:"PUT",body:JSON.stringify(zr)});if(!n.ok){let t=await n.json().catch(()=>({}));alert("Datab\xE1za spojov sa neulo\u017Eila: "+(t.error||n.status))}}catch(n){alert("Datab\xE1za spojov sa neulo\u017Eila: "+n.message)}},500)}var kn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ji={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Xf=0,Ih=1,Yf=2;var $u=1,jf=2,Yn=3,bi=0,cn=1,Ln=2,yi=0,Ms=1,Dh=2,Lh=3,zh=4,Zf=5,zi=100,Kf=101,qf=102,Jf=103,Qf=104,tp=200,ep=201,np=202,ip=203,rl=204,ol=205,sp=206,rp=207,op=208,ap=209,lp=210,cp=211,hp=212,up=213,dp=214,al=0,ll=1,cl=2,As=3,hl=4,ul=5,dl=6,fl=7,Xu=0,fp=1,pp=2,vi=0,mp=1,gp=2,xp=3,yp=4,vp=5,_p=6,bp=7;var Yu=300,Rs=301,ks=302,pl=303,ml=304,Vo=306,Cs=1e3,Oi=1001,gl=1002,Tn=1003,Mp=1004;var Nr=1005;var zn=1006,wa=1007;var Ui=1008;var qn=1009,ju=1010,Zu=1011,ar=1012,kc=1013,Fi=1014,jn=1015,xr=1016,Cc=1017,Pc=1018,Ps=1020,Ku=35902,qu=1021,Ju=1022,wn=1023,Qu=1024,td=1025,Es=1026,Is=1027,ed=1028,Ic=1029,nd=1030,Dc=1031;var Lc=1033,fo=33776,po=33777,mo=33778,go=33779,xl=35840,yl=35841,vl=35842,_l=35843,bl=36196,Ml=37492,El=37496,Sl=37808,wl=37809,Tl=37810,Al=37811,Rl=37812,kl=37813,Cl=37814,Pl=37815,Il=37816,Dl=37817,Ll=37818,zl=37819,Nl=37820,Ol=37821,xo=36492,Ul=36494,Fl=36495,id=36283,Bl=36284,Hl=36285,Vl=36286;var yo=2300,Gl=2301,Ta=2302,Nh=2400,Oh=2401,Uh=2402;var Ep=3200,Sp=3201;var sd=0,wp=1,gi="",en="srgb",Hs="srgb-linear",Go="linear",fe="srgb";var rs=7680;var Fh=519,Tp=512,Ap=513,Rp=514,rd=515,kp=516,Cp=517,Pp=518,Ip=519,Bh=35044;var Hh="300 es",Zn=2e3,vo=2001,Jn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vh=1234567,Ss=Math.PI/180,lr=180/Math.PI;function Zi(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ye[n&255]+Ye[n>>8&255]+Ye[n>>16&255]+Ye[n>>24&255]+"-"+Ye[t&255]+Ye[t>>8&255]+"-"+Ye[t>>16&15|64]+Ye[t>>24&255]+"-"+Ye[e&63|128]+Ye[e>>8&255]+"-"+Ye[e>>16&255]+Ye[e>>24&255]+Ye[i&255]+Ye[i>>8&255]+Ye[i>>16&255]+Ye[i>>24&255]).toLowerCase()}function Fe(n,t,e){return Math.max(t,Math.min(e,n))}function zc(n,t){return(n%t+t)%t}function Dp(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Lp(n,t,e){return n!==t?(e-n)/(t-n):0}function ir(n,t,e){return(1-e)*n+e*t}function zp(n,t,e,i){return ir(n,t,1-Math.exp(-e*i))}function Np(n,t=1){return t-Math.abs(zc(n,t*2)-t)}function Op(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Up(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Fp(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Bp(n,t){return n+Math.random()*(t-n)}function Hp(n){return n*(.5-Math.random())}function Vp(n){n!==void 0&&(Vh=n);let t=Vh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Gp(n){return n*Ss}function Wp(n){return n*lr}function $p(n){return(n&n-1)===0&&n!==0}function Xp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Yp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function jp(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),u=r((t+i)/2),h=o((t+i)/2),f=r((t-i)/2),c=o((t-i)/2),d=r((i-t)/2),m=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*f,l*c,a*u);break;case"YZY":n.set(l*c,a*h,l*f,a*u);break;case"ZXZ":n.set(l*f,l*c,a*h,a*u);break;case"XZX":n.set(a*h,l*m,l*d,a*u);break;case"YXY":n.set(l*d,a*h,l*m,a*u);break;case"ZYZ":n.set(l*m,l*d,a*h,a*u);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function vs(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Qe(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var od={DEG2RAD:Ss,RAD2DEG:lr,generateUUID:Zi,clamp:Fe,euclideanModulo:zc,mapLinear:Dp,inverseLerp:Lp,lerp:ir,damp:zp,pingpong:Np,smoothstep:Op,smootherstep:Up,randInt:Fp,randFloat:Bp,randFloatSpread:Hp,seededRandom:Vp,degToRad:Gp,radToDeg:Wp,isPowerOfTwo:$p,ceilPowerOfTwo:Xp,floorPowerOfTwo:Yp,setQuaternionFromProperEuler:jp,normalize:Qe,denormalize:vs},Ct=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Fe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qt=class n{constructor(t,e,i,s,r,o,a,l,u){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,u)}set(t,e,i,s,r,o,a,l,u){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],u=i[1],h=i[4],f=i[7],c=i[2],d=i[5],m=i[8],x=s[0],g=s[3],p=s[6],_=s[1],y=s[4],v=s[7],A=s[2],R=s[5],C=s[8];return r[0]=o*x+a*_+l*A,r[3]=o*g+a*y+l*R,r[6]=o*p+a*v+l*C,r[1]=u*x+h*_+f*A,r[4]=u*g+h*y+f*R,r[7]=u*p+h*v+f*C,r[2]=c*x+d*_+m*A,r[5]=c*g+d*y+m*R,r[8]=c*p+d*v+m*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],u=t[7],h=t[8];return e*o*h-e*a*u-i*r*h+i*a*l+s*r*u-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],u=t[7],h=t[8],f=h*o-a*u,c=a*l-h*r,d=u*r-o*l,m=e*f+i*c+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=f*x,t[1]=(s*u-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=c*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(i*l-u*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),u=Math.sin(r);return this.set(i*l,i*u,-i*(l*o+u*a)+o+t,-s*u,s*l,-s*(-u*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Aa.makeScale(t,e)),this}rotate(t){return this.premultiply(Aa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Aa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Aa=new qt;function ad(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function _o(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Zp(){let n=_o("canvas");return n.style.display="block",n}var Gh={};function er(n){n in Gh||(Gh[n]=!0,console.warn(n))}function Kp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function qp(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Jp(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ie={enabled:!0,workingColorSpace:Hs,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===fe&&(n.r=Kn(n.r),n.g=Kn(n.g),n.b=Kn(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===fe&&(n.r=ws(n.r),n.g=ws(n.g),n.b=ws(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===gi?Go:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Kn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ws(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Wh=[.64,.33,.3,.6,.15,.06],$h=[.2126,.7152,.0722],Xh=[.3127,.329],Yh=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jh=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ie.define({[Hs]:{primaries:Wh,whitePoint:Xh,transfer:Go,toXYZ:Yh,fromXYZ:jh,luminanceCoefficients:$h,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:Wh,whitePoint:Xh,transfer:fe,toXYZ:Yh,fromXYZ:jh,luminanceCoefficients:$h,outputColorSpaceConfig:{drawingBufferColorSpace:en}}});var os,Wl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{os===void 0&&(os=_o("canvas")),os.width=t.width,os.height=t.height;let i=os.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=os}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=_o("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Kn(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Kn(e[i]/255)*255):e[i]=Kn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Qp=0,bo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=Zi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ra(s[o].image)):r.push(Ra(s[o]))}else r=Ra(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Ra(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Wl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var tm=0,hn=class n extends Jn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Oi,s=Oi,r=zn,o=Ui,a=wn,l=qn,u=n.DEFAULT_ANISOTROPY,h=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=Zi(),this.name="",this.source=new bo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Cs:t.x=t.x-Math.floor(t.x);break;case Oi:t.x=t.x<0?0:1;break;case gl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Cs:t.y=t.y-Math.floor(t.y);break;case Oi:t.y=t.y<0?0:1;break;case gl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=Yu;hn.DEFAULT_ANISOTROPY=1;var Te=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,u=l[0],h=l[4],f=l[8],c=l[1],d=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-c)<.01&&Math.abs(f-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+c)<.1&&Math.abs(f+x)<.1&&Math.abs(m+g)<.1&&Math.abs(u+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(u+1)/2,v=(d+1)/2,A=(p+1)/2,R=(h+c)/4,C=(f+x)/4,D=(m+g)/4;return y>v&&y>A?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=R/i,r=C/i):v>A?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=R/s,r=D/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=C/r,s=D/r),this.set(i,s,r,e),this}let _=Math.sqrt((g-m)*(g-m)+(f-x)*(f-x)+(c-h)*(c-h));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(f-x)/_,this.z=(c-h)/_,this.w=Math.acos((u+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$l=class extends Jn{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new hn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new bo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qn=class extends $l{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Mo=class extends hn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xl=class extends hn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var An=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],u=i[s+1],h=i[s+2],f=i[s+3],c=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=u,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=c,t[e+1]=d,t[e+2]=m,t[e+3]=x;return}if(f!==x||l!==c||u!==d||h!==m){let g=1-a,p=l*c+u*d+h*m+f*x,_=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let A=Math.sqrt(y),R=Math.atan2(A,p*_);g=Math.sin(g*R)/A,a=Math.sin(a*R)/A}let v=a*_;if(l=l*g+c*v,u=u*g+d*v,h=h*g+m*v,f=f*g+x*v,g===1-a){let A=1/Math.sqrt(l*l+u*u+h*h+f*f);l*=A,u*=A,h*=A,f*=A}}t[e]=l,t[e+1]=u,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],u=i[s+2],h=i[s+3],f=r[o],c=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+h*f+l*d-u*c,t[e+1]=l*m+h*c+u*f-a*d,t[e+2]=u*m+h*d+a*c-l*f,t[e+3]=h*m-a*f-l*c-u*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,u=a(i/2),h=a(s/2),f=a(r/2),c=l(i/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=c*h*f+u*d*m,this._y=u*d*f-c*h*m,this._z=u*h*m+c*d*f,this._w=u*h*f-c*d*m;break;case"YXZ":this._x=c*h*f+u*d*m,this._y=u*d*f-c*h*m,this._z=u*h*m-c*d*f,this._w=u*h*f+c*d*m;break;case"ZXY":this._x=c*h*f-u*d*m,this._y=u*d*f+c*h*m,this._z=u*h*m+c*d*f,this._w=u*h*f-c*d*m;break;case"ZYX":this._x=c*h*f-u*d*m,this._y=u*d*f+c*h*m,this._z=u*h*m-c*d*f,this._w=u*h*f+c*d*m;break;case"YZX":this._x=c*h*f+u*d*m,this._y=u*d*f+c*h*m,this._z=u*h*m-c*d*f,this._w=u*h*f-c*d*m;break;case"XZY":this._x=c*h*f-u*d*m,this._y=u*d*f-c*h*m,this._z=u*h*m+c*d*f,this._w=u*h*f+c*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],u=e[2],h=e[6],f=e[10],c=i+a+f;if(c>0){let d=.5/Math.sqrt(c+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-u)*d,this._z=(o-s)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+u)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(r-u)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(o-s)/d,this._x=(r+u)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Fe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,u=e._z,h=e._w;return this._x=i*h+o*a+s*u-r*l,this._y=s*h+o*l+r*a-i*u,this._z=r*h+o*u+i*l-s*a,this._w=o*h-i*a-s*l-r*u,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let u=Math.sqrt(l),h=Math.atan2(u,a),f=Math.sin((1-e)*h)/u,c=Math.sin(e*h)/u;return this._w=o*f+this._w*c,this._x=i*f+this._x*c,this._y=s*f+this._y*c,this._z=r*f+this._z*c,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},nt=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Zh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Zh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,u=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+l*u+o*f-a*h,this.y=i+l*h+a*u-r*f,this.z=s+l*f+r*h-o*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ka.copy(this).projectOnVector(t),this.sub(ka)}reflect(t){return this.sub(ka.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Fe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ka=new nt,Zh=new An,ti=class{constructor(t=new nt(1/0,1/0,1/0),e=new nt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,bn):bn.fromBufferAttribute(r,o),bn.applyMatrix4(t.matrixWorld),this.expandByPoint(bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Or.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Or.copy(i.boundingBox)),Or.applyMatrix4(t.matrixWorld),this.union(Or)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,bn),bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ks),Ur.subVectors(this.max,Ks),as.subVectors(t.a,Ks),ls.subVectors(t.b,Ks),cs.subVectors(t.c,Ks),hi.subVectors(ls,as),ui.subVectors(cs,ls),Ri.subVectors(as,cs);let e=[0,-hi.z,hi.y,0,-ui.z,ui.y,0,-Ri.z,Ri.y,hi.z,0,-hi.x,ui.z,0,-ui.x,Ri.z,0,-Ri.x,-hi.y,hi.x,0,-ui.y,ui.x,0,-Ri.y,Ri.x,0];return!Ca(e,as,ls,cs,Ur)||(e=[1,0,0,0,1,0,0,0,1],!Ca(e,as,ls,cs,Ur))?!1:(Fr.crossVectors(hi,ui),e=[Fr.x,Fr.y,Fr.z],Ca(e,as,ls,cs,Ur))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Vn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Vn=[new nt,new nt,new nt,new nt,new nt,new nt,new nt,new nt],bn=new nt,Or=new ti,as=new nt,ls=new nt,cs=new nt,hi=new nt,ui=new nt,Ri=new nt,Ks=new nt,Ur=new nt,Fr=new nt,ki=new nt;function Ca(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ki.fromArray(n,r);let a=s.x*Math.abs(ki.x)+s.y*Math.abs(ki.y)+s.z*Math.abs(ki.z),l=t.dot(ki),u=e.dot(ki),h=i.dot(ki);if(Math.max(-Math.max(l,u,h),Math.min(l,u,h))>a)return!1}return!0}var em=new ti,qs=new nt,Pa=new nt,Ds=class{constructor(t=new nt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):em.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;qs.subVectors(t,this.center);let e=qs.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(qs,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Pa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(qs.copy(t.center).add(Pa)),this.expandByPoint(qs.copy(t.center).sub(Pa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Gn=new nt,Ia=new nt,Br=new nt,di=new nt,Da=new nt,Hr=new nt,La=new nt,Bi=class{constructor(t=new nt,e=new nt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Gn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gn.copy(this.origin).addScaledVector(this.direction,e),Gn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ia.copy(t).add(e).multiplyScalar(.5),Br.copy(e).sub(t).normalize(),di.copy(this.origin).sub(Ia);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Br),a=di.dot(this.direction),l=-di.dot(Br),u=di.lengthSq(),h=Math.abs(1-o*o),f,c,d,m;if(h>0)if(f=o*l-a,c=o*a-l,m=r*h,f>=0)if(c>=-m)if(c<=m){let x=1/h;f*=x,c*=x,d=f*(f+o*c+2*a)+c*(o*f+c+2*l)+u}else c=r,f=Math.max(0,-(o*c+a)),d=-f*f+c*(c+2*l)+u;else c=-r,f=Math.max(0,-(o*c+a)),d=-f*f+c*(c+2*l)+u;else c<=-m?(f=Math.max(0,-(-o*r+a)),c=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+c*(c+2*l)+u):c<=m?(f=0,c=Math.min(Math.max(-r,-l),r),d=c*(c+2*l)+u):(f=Math.max(0,-(o*r+a)),c=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+c*(c+2*l)+u);else c=o>0?-r:r,f=Math.max(0,-(o*c+a)),d=-f*f+c*(c+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ia).addScaledVector(Br,c),d}intersectSphere(t,e){Gn.subVectors(t.center,this.origin);let i=Gn.dot(this.direction),s=Gn.dot(Gn)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,u=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,c=this.origin;return u>=0?(i=(t.min.x-c.x)*u,s=(t.max.x-c.x)*u):(i=(t.max.x-c.x)*u,s=(t.min.x-c.x)*u),h>=0?(r=(t.min.y-c.y)*h,o=(t.max.y-c.y)*h):(r=(t.max.y-c.y)*h,o=(t.min.y-c.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-c.z)*f,l=(t.max.z-c.z)*f):(a=(t.max.z-c.z)*f,l=(t.min.z-c.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Gn)!==null}intersectTriangle(t,e,i,s,r){Da.subVectors(e,t),Hr.subVectors(i,t),La.crossVectors(Da,Hr);let o=this.direction.dot(La),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;di.subVectors(this.origin,t);let l=a*this.direction.dot(Hr.crossVectors(di,Hr));if(l<0)return null;let u=a*this.direction.dot(Da.cross(di));if(u<0||l+u>o)return null;let h=-a*di.dot(La);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},se=class n{constructor(t,e,i,s,r,o,a,l,u,h,f,c,d,m,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,u,h,f,c,d,m,x,g)}set(t,e,i,s,r,o,a,l,u,h,f,c,d,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=u,p[6]=h,p[10]=f,p[14]=c,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/hs.setFromMatrixColumn(t,0).length(),r=1/hs.setFromMatrixColumn(t,1).length(),o=1/hs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),u=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let c=o*h,d=o*f,m=a*h,x=a*f;e[0]=l*h,e[4]=-l*f,e[8]=u,e[1]=d+m*u,e[5]=c-x*u,e[9]=-a*l,e[2]=x-c*u,e[6]=m+d*u,e[10]=o*l}else if(t.order==="YXZ"){let c=l*h,d=l*f,m=u*h,x=u*f;e[0]=c+x*a,e[4]=m*a-d,e[8]=o*u,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=x+c*a,e[10]=o*l}else if(t.order==="ZXY"){let c=l*h,d=l*f,m=u*h,x=u*f;e[0]=c-x*a,e[4]=-o*f,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=x-c*a,e[2]=-o*u,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let c=o*h,d=o*f,m=a*h,x=a*f;e[0]=l*h,e[4]=m*u-d,e[8]=c*u+x,e[1]=l*f,e[5]=x*u+c,e[9]=d*u-m,e[2]=-u,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let c=o*l,d=o*u,m=a*l,x=a*u;e[0]=l*h,e[4]=x-c*f,e[8]=m*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-u*h,e[6]=d*f+m,e[10]=c-x*f}else if(t.order==="XZY"){let c=o*l,d=o*u,m=a*l,x=a*u;e[0]=l*h,e[4]=-f,e[8]=u*h,e[1]=c*f+x,e[5]=o*h,e[9]=d*f-m,e[2]=m*f-d,e[6]=a*h,e[10]=x*f+c}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(nm,t,im)}lookAt(t,e,i){let s=this.elements;return fn.subVectors(t,e),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),fi.crossVectors(i,fn),fi.lengthSq()===0&&(Math.abs(i.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),fi.crossVectors(i,fn)),fi.normalize(),Vr.crossVectors(fn,fi),s[0]=fi.x,s[4]=Vr.x,s[8]=fn.x,s[1]=fi.y,s[5]=Vr.y,s[9]=fn.y,s[2]=fi.z,s[6]=Vr.z,s[10]=fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],u=i[12],h=i[1],f=i[5],c=i[9],d=i[13],m=i[2],x=i[6],g=i[10],p=i[14],_=i[3],y=i[7],v=i[11],A=i[15],R=s[0],C=s[4],D=s[8],w=s[12],M=s[1],S=s[5],I=s[9],z=s[13],Z=s[2],U=s[6],T=s[10],V=s[14],X=s[3],K=s[7],ut=s[11],st=s[15];return r[0]=o*R+a*M+l*Z+u*X,r[4]=o*C+a*S+l*U+u*K,r[8]=o*D+a*I+l*T+u*ut,r[12]=o*w+a*z+l*V+u*st,r[1]=h*R+f*M+c*Z+d*X,r[5]=h*C+f*S+c*U+d*K,r[9]=h*D+f*I+c*T+d*ut,r[13]=h*w+f*z+c*V+d*st,r[2]=m*R+x*M+g*Z+p*X,r[6]=m*C+x*S+g*U+p*K,r[10]=m*D+x*I+g*T+p*ut,r[14]=m*w+x*z+g*V+p*st,r[3]=_*R+y*M+v*Z+A*X,r[7]=_*C+y*S+v*U+A*K,r[11]=_*D+y*I+v*T+A*ut,r[15]=_*w+y*z+v*V+A*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],u=t[13],h=t[2],f=t[6],c=t[10],d=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*l*f-s*u*f-r*a*c+i*u*c+s*a*d-i*l*d)+x*(+e*l*d-e*u*c+r*o*c-s*o*d+s*u*h-r*l*h)+g*(+e*u*f-e*a*d-r*o*f+i*o*d+r*a*h-i*u*h)+p*(-s*a*h-e*l*f+e*a*c+s*o*f-i*o*c+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],u=t[7],h=t[8],f=t[9],c=t[10],d=t[11],m=t[12],x=t[13],g=t[14],p=t[15],_=f*g*u-x*c*u+x*l*d-a*g*d-f*l*p+a*c*p,y=m*c*u-h*g*u-m*l*d+o*g*d+h*l*p-o*c*p,v=h*x*u-m*f*u+m*a*d-o*x*d-h*a*p+o*f*p,A=m*f*l-h*x*l-m*a*c+o*x*c+h*a*g-o*f*g,R=e*_+i*y+s*v+r*A;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/R;return t[0]=_*C,t[1]=(x*c*r-f*g*r-x*s*d+i*g*d+f*s*p-i*c*p)*C,t[2]=(a*g*r-x*l*r+x*s*u-i*g*u-a*s*p+i*l*p)*C,t[3]=(f*l*r-a*c*r-f*s*u+i*c*u+a*s*d-i*l*d)*C,t[4]=y*C,t[5]=(h*g*r-m*c*r+m*s*d-e*g*d-h*s*p+e*c*p)*C,t[6]=(m*l*r-o*g*r-m*s*u+e*g*u+o*s*p-e*l*p)*C,t[7]=(o*c*r-h*l*r+h*s*u-e*c*u-o*s*d+e*l*d)*C,t[8]=v*C,t[9]=(m*f*r-h*x*r-m*i*d+e*x*d+h*i*p-e*f*p)*C,t[10]=(o*x*r-m*a*r+m*i*u-e*x*u-o*i*p+e*a*p)*C,t[11]=(h*a*r-o*f*r-h*i*u+e*f*u+o*i*d-e*a*d)*C,t[12]=A*C,t[13]=(h*x*s-m*f*s+m*i*c-e*x*c-h*i*g+e*f*g)*C,t[14]=(m*a*s-o*x*s-m*i*l+e*x*l+o*i*g-e*a*g)*C,t[15]=(o*f*s-h*a*s+h*i*l-e*f*l-o*i*c+e*a*c)*C,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,u=r*o,h=r*a;return this.set(u*o+i,u*a-s*l,u*l+s*a,0,u*a+s*l,h*a+i,h*l-s*o,0,u*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,u=r+r,h=o+o,f=a+a,c=r*u,d=r*h,m=r*f,x=o*h,g=o*f,p=a*f,_=l*u,y=l*h,v=l*f,A=i.x,R=i.y,C=i.z;return s[0]=(1-(x+p))*A,s[1]=(d+v)*A,s[2]=(m-y)*A,s[3]=0,s[4]=(d-v)*R,s[5]=(1-(c+p))*R,s[6]=(g+_)*R,s[7]=0,s[8]=(m+y)*C,s[9]=(g-_)*C,s[10]=(1-(c+x))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=hs.set(s[0],s[1],s[2]).length(),o=hs.set(s[4],s[5],s[6]).length(),a=hs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Mn.copy(this);let u=1/r,h=1/o,f=1/a;return Mn.elements[0]*=u,Mn.elements[1]*=u,Mn.elements[2]*=u,Mn.elements[4]*=h,Mn.elements[5]*=h,Mn.elements[6]*=h,Mn.elements[8]*=f,Mn.elements[9]*=f,Mn.elements[10]*=f,e.setFromRotationMatrix(Mn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Zn){let l=this.elements,u=2*r/(e-t),h=2*r/(i-s),f=(e+t)/(e-t),c=(i+s)/(i-s),d,m;if(a===Zn)d=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===vo)d=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=c,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Zn){let l=this.elements,u=1/(e-t),h=1/(i-s),f=1/(o-r),c=(e+t)*u,d=(i+s)*h,m,x;if(a===Zn)m=(o+r)*f,x=-2*f;else if(a===vo)m=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*u,l[4]=0,l[8]=0,l[12]=-c,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},hs=new nt,Mn=new se,nm=new nt(0,0,0),im=new nt(1,1,1),fi=new nt,Vr=new nt,fn=new nt,Kh=new se,qh=new An,Nn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],u=s[5],h=s[9],f=s[2],c=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(c,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Fe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Fe(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Fe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(c,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(Fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(c,u),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Kh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Kh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return qh.setFromEuler(this),this.setFromQuaternion(qh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Nn.DEFAULT_ORDER="XYZ";var cr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},sm=0,Jh=new nt,us=new An,Wn=new se,Gr=new nt,Js=new nt,rm=new nt,om=new An,Qh=new nt(1,0,0),tu=new nt(0,1,0),eu=new nt(0,0,1),nu={type:"added"},am={type:"removed"},ds={type:"childadded",child:null},za={type:"childremoved",child:null},Ke=class n extends Jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=Zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new nt,e=new Nn,i=new An,s=new nt(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new se},normalMatrix:{value:new qt}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return us.setFromAxisAngle(t,e),this.quaternion.multiply(us),this}rotateOnWorldAxis(t,e){return us.setFromAxisAngle(t,e),this.quaternion.premultiply(us),this}rotateX(t){return this.rotateOnAxis(Qh,t)}rotateY(t){return this.rotateOnAxis(tu,t)}rotateZ(t){return this.rotateOnAxis(eu,t)}translateOnAxis(t,e){return Jh.copy(t).applyQuaternion(this.quaternion),this.position.add(Jh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Qh,t)}translateY(t){return this.translateOnAxis(tu,t)}translateZ(t){return this.translateOnAxis(eu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Gr.copy(t):Gr.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(Js,Gr,this.up):Wn.lookAt(Gr,Js,this.up),this.quaternion.setFromRotationMatrix(Wn),s&&(Wn.extractRotation(s.matrixWorld),us.setFromRotationMatrix(Wn),this.quaternion.premultiply(us.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(nu),ds.child=t,this.dispatchEvent(ds),ds.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(am),za.child=t,this.dispatchEvent(za),za.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Wn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Wn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(nu),ds.child=t,this.dispatchEvent(ds),ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,t,rm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,om,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let u=0,h=l.length;u<h;u++){let f=l[u];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),u=o(t.textures),h=o(t.images),f=o(t.shapes),c=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),c.length>0&&(i.skeletons=c),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let u in a){let h=a[u];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Ke.DEFAULT_UP=new nt(0,1,0);Ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var En=new nt,$n=new nt,Na=new nt,Xn=new nt,fs=new nt,ps=new nt,iu=new nt,Oa=new nt,Ua=new nt,Fa=new nt,Ba=new Te,Ha=new Te,Va=new Te,xi=class n{constructor(t=new nt,e=new nt,i=new nt){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),En.subVectors(t,e),s.cross(En);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){En.subVectors(s,e),$n.subVectors(i,e),Na.subVectors(t,e);let o=En.dot(En),a=En.dot($n),l=En.dot(Na),u=$n.dot($n),h=$n.dot(Na),f=o*u-a*a;if(f===0)return r.set(0,0,0),null;let c=1/f,d=(u*l-a*h)*c,m=(o*h-a*l)*c;return r.set(1-d-m,m,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Xn)===null?!1:Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Xn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Xn.x),l.addScaledVector(o,Xn.y),l.addScaledVector(a,Xn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Ba.setScalar(0),Ha.setScalar(0),Va.setScalar(0),Ba.fromBufferAttribute(t,e),Ha.fromBufferAttribute(t,i),Va.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ba,r.x),o.addScaledVector(Ha,r.y),o.addScaledVector(Va,r.z),o}static isFrontFacing(t,e,i,s){return En.subVectors(i,e),$n.subVectors(t,e),En.cross($n).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return En.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),En.cross($n).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;fs.subVectors(s,i),ps.subVectors(r,i),Oa.subVectors(t,i);let l=fs.dot(Oa),u=ps.dot(Oa);if(l<=0&&u<=0)return e.copy(i);Ua.subVectors(t,s);let h=fs.dot(Ua),f=ps.dot(Ua);if(h>=0&&f<=h)return e.copy(s);let c=l*f-h*u;if(c<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(fs,o);Fa.subVectors(t,r);let d=fs.dot(Fa),m=ps.dot(Fa);if(m>=0&&d<=m)return e.copy(r);let x=d*u-l*m;if(x<=0&&u>=0&&m<=0)return a=u/(u-m),e.copy(i).addScaledVector(ps,a);let g=h*m-d*f;if(g<=0&&f-h>=0&&d-m>=0)return iu.subVectors(r,s),a=(f-h)/(f-h+(d-m)),e.copy(s).addScaledVector(iu,a);let p=1/(g+x+c);return o=x*p,a=c*p,e.copy(i).addScaledVector(fs,o).addScaledVector(ps,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ld={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},Wr={h:0,s:0,l:0};function Ga(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var te=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=en){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=i,ie.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ie.workingColorSpace){if(t=zc(t,1),e=Fe(e,0,1),i=Fe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Ga(o,r,t+1/3),this.g=Ga(o,r,t),this.b=Ga(o,r,t-1/3)}return ie.toWorkingColorSpace(this,s),this}setStyle(t,e=en){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=en){let i=ld[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Kn(t.r),this.g=Kn(t.g),this.b=Kn(t.b),this}copyLinearToSRGB(t){return this.r=ws(t.r),this.g=ws(t.g),this.b=ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=en){return ie.fromWorkingColorSpace(je.copy(this),t),Math.round(Fe(je.r*255,0,255))*65536+Math.round(Fe(je.g*255,0,255))*256+Math.round(Fe(je.b*255,0,255))}getHexString(t=en){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.fromWorkingColorSpace(je.copy(this),e);let i=je.r,s=je.g,r=je.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,u,h=(a+o)/2;if(a===o)l=0,u=0;else{let f=o-a;switch(u=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=u,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.fromWorkingColorSpace(je.copy(this),e),t.r=je.r,t.g=je.g,t.b=je.b,t}getStyle(t=en){ie.fromWorkingColorSpace(je.copy(this),t);let e=je.r,i=je.g,s=je.b;return t!==en?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(pi),this.setHSL(pi.h+t,pi.s+e,pi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(pi),t.getHSL(Wr);let i=ir(pi.h,Wr.h,e),s=ir(pi.s,Wr.s,e),r=ir(pi.l,Wr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},je=new te;te.NAMES=ld;var lm=0,Mi=class extends Jn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=Zi(),this.name="",this.blending=Ms,this.side=bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rl,this.blendDst=ol,this.blendEquation=zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=As,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rs,this.stencilZFail=rs,this.stencilZPass=rs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ms&&(i.blending=this.blending),this.side!==bi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==rl&&(i.blendSrc=this.blendSrc),this.blendDst!==ol&&(i.blendDst=this.blendDst),this.blendEquation!==zi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==As&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==rs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==rs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==rs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Hi=class extends Mi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=Xu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Pe=new nt,$r=new Ct,Ze=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Bh,this.updateRanges=[],this.gpuType=jn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)$r.fromBufferAttribute(this,e),$r.applyMatrix3(t),this.setXY(e,$r.x,$r.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=vs(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Qe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=vs(e,this.array)),e}setX(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=vs(e,this.array)),e}setY(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=vs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=vs(e,this.array)),e}setW(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),i=Qe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),i=Qe(i,this.array),s=Qe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),i=Qe(i,this.array),s=Qe(s,this.array),r=Qe(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Bh&&(t.usage=this.usage),t}};var Eo=class extends Ze{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var So=class extends Ze{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ae=class extends Ze{constructor(t,e,i){super(new Float32Array(t),e,i)}},cm=0,xn=new se,Wa=new Ke,ms=new nt,pn=new ti,Qs=new ti,Ue=new nt,Be=class n extends Jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=Zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ad(t)?So:Eo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new qt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return xn.makeRotationFromQuaternion(t),this.applyMatrix4(xn),this}rotateX(t){return xn.makeRotationX(t),this.applyMatrix4(xn),this}rotateY(t){return xn.makeRotationY(t),this.applyMatrix4(xn),this}rotateZ(t){return xn.makeRotationZ(t),this.applyMatrix4(xn),this}translate(t,e,i){return xn.makeTranslation(t,e,i),this.applyMatrix4(xn),this}scale(t,e,i){return xn.makeScale(t,e,i),this.applyMatrix4(xn),this}lookAt(t){return Wa.lookAt(t),Wa.updateMatrix(),this.applyMatrix4(Wa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ms).negate(),this.translate(ms.x,ms.y,ms.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ae(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new nt(-1/0,-1/0,-1/0),new nt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ue.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(Ue),Ue.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Ue)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ds);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new nt,1/0);return}if(t){let i=this.boundingSphere.center;if(pn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Qs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ue.addVectors(pn.min,Qs.min),pn.expandByPoint(Ue),Ue.addVectors(pn.max,Qs.max),pn.expandByPoint(Ue)):(pn.expandByPoint(Qs.min),pn.expandByPoint(Qs.max))}pn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ue.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ue));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let u=0,h=a.count;u<h;u++)Ue.fromBufferAttribute(a,u),l&&(ms.fromBufferAttribute(t,u),Ue.add(ms)),s=Math.max(s,i.distanceToSquared(Ue))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ze(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<i.count;D++)a[D]=new nt,l[D]=new nt;let u=new nt,h=new nt,f=new nt,c=new Ct,d=new Ct,m=new Ct,x=new nt,g=new nt;function p(D,w,M){u.fromBufferAttribute(i,D),h.fromBufferAttribute(i,w),f.fromBufferAttribute(i,M),c.fromBufferAttribute(r,D),d.fromBufferAttribute(r,w),m.fromBufferAttribute(r,M),h.sub(u),f.sub(u),d.sub(c),m.sub(c);let S=1/(d.x*m.y-m.x*d.y);isFinite(S)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(f,-d.y).multiplyScalar(S),g.copy(f).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(S),a[D].add(x),a[w].add(x),a[M].add(x),l[D].add(g),l[w].add(g),l[M].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let D=0,w=_.length;D<w;++D){let M=_[D],S=M.start,I=M.count;for(let z=S,Z=S+I;z<Z;z+=3)p(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let y=new nt,v=new nt,A=new nt,R=new nt;function C(D){A.fromBufferAttribute(s,D),R.copy(A);let w=a[D];y.copy(w),y.sub(A.multiplyScalar(A.dot(w))).normalize(),v.crossVectors(R,w);let S=v.dot(l[D])<0?-1:1;o.setXYZW(D,y.x,y.y,y.z,S)}for(let D=0,w=_.length;D<w;++D){let M=_[D],S=M.start,I=M.count;for(let z=S,Z=S+I;z<Z;z+=3)C(t.getX(z+0)),C(t.getX(z+1)),C(t.getX(z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ze(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let c=0,d=i.count;c<d;c++)i.setXYZ(c,0,0,0);let s=new nt,r=new nt,o=new nt,a=new nt,l=new nt,u=new nt,h=new nt,f=new nt;if(t)for(let c=0,d=t.count;c<d;c+=3){let m=t.getX(c+0),x=t.getX(c+1),g=t.getX(c+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),u.fromBufferAttribute(i,g),a.add(h),l.add(h),u.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,u.x,u.y,u.z)}else for(let c=0,d=e.count;c<d;c+=3)s.fromBufferAttribute(e,c+0),r.fromBufferAttribute(e,c+1),o.fromBufferAttribute(e,c+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(c+0,h.x,h.y,h.z),i.setXYZ(c+1,h.x,h.y,h.z),i.setXYZ(c+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ue.fromBufferAttribute(t,e),Ue.normalize(),t.setXYZ(e,Ue.x,Ue.y,Ue.z)}toNonIndexed(){function t(a,l){let u=a.array,h=a.itemSize,f=a.normalized,c=new u.constructor(l.length*h),d=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let p=0;p<h;p++)c[m++]=u[d++]}return new Ze(c,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],u=t(l,i);e.setAttribute(a,u)}let r=this.morphAttributes;for(let a in r){let l=[],u=r[a];for(let h=0,f=u.length;h<f;h++){let c=u[h],d=t(c,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let u=o[a];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(t[u]=l[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let u=i[l];t.data.attributes[l]=u.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],h=[];for(let f=0,c=u.length;f<c;f++){let d=u[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let u in s){let h=s[u];this.setAttribute(u,h.clone(e))}let r=t.morphAttributes;for(let u in r){let h=[],f=r[u];for(let c=0,d=f.length;c<d;c++)h.push(f[c].clone(e));this.morphAttributes[u]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let u=0,h=o.length;u<h;u++){let f=o[u];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},su=new se,Ci=new Bi,Xr=new Ds,ru=new nt,Yr=new nt,jr=new nt,Zr=new nt,$a=new nt,Kr=new nt,ou=new nt,qr=new nt,pe=class extends Ke{constructor(t=new Be,e=new Hi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Kr.set(0,0,0);for(let l=0,u=r.length;l<u;l++){let h=a[l],f=r[l];h!==0&&($a.fromBufferAttribute(f,t),o?Kr.addScaledVector($a,h):Kr.addScaledVector($a.sub(e),h))}e.add(Kr)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Xr.copy(i.boundingSphere),Xr.applyMatrix4(r),Ci.copy(t.ray).recast(t.near),!(Xr.containsPoint(Ci.origin)===!1&&(Ci.intersectSphere(Xr,ru)===null||Ci.origin.distanceToSquared(ru)>(t.far-t.near)**2))&&(su.copy(r).invert(),Ci.copy(t.ray).applyMatrix4(su),!(i.boundingBox!==null&&Ci.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ci)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,u=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,c=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=c.length;m<x;m++){let g=c[m],p=o[g.materialIndex],_=Math.max(g.start,d.start),y=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=_,A=y;v<A;v+=3){let R=a.getX(v),C=a.getX(v+1),D=a.getX(v+2);s=Jr(this,p,t,i,u,h,f,R,C,D),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let _=a.getX(g),y=a.getX(g+1),v=a.getX(g+2);s=Jr(this,o,t,i,u,h,f,_,y,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=c.length;m<x;m++){let g=c[m],p=o[g.materialIndex],_=Math.max(g.start,d.start),y=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=_,A=y;v<A;v+=3){let R=v,C=v+1,D=v+2;s=Jr(this,p,t,i,u,h,f,R,C,D),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let _=g,y=g+1,v=g+2;s=Jr(this,o,t,i,u,h,f,_,y,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function hm(n,t,e,i,s,r,o,a){let l;if(t.side===cn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===bi,a),l===null)return null;qr.copy(a),qr.applyMatrix4(n.matrixWorld);let u=e.ray.origin.distanceTo(qr);return u<e.near||u>e.far?null:{distance:u,point:qr.clone(),object:n}}function Jr(n,t,e,i,s,r,o,a,l,u){n.getVertexPosition(a,Yr),n.getVertexPosition(l,jr),n.getVertexPosition(u,Zr);let h=hm(n,t,e,i,Yr,jr,Zr,ou);if(h){let f=new nt;xi.getBarycoord(ou,Yr,jr,Zr,f),s&&(h.uv=xi.getInterpolatedAttribute(s,a,l,u,f,new Ct)),r&&(h.uv1=xi.getInterpolatedAttribute(r,a,l,u,f,new Ct)),o&&(h.normal=xi.getInterpolatedAttribute(o,a,l,u,f,new nt),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let c={a,b:l,c:u,normal:new nt,materialIndex:0};xi.getNormal(Yr,jr,Zr,c.normal),h.face=c,h.barycoord=f}return h}var qe=class n extends Be{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],u=[],h=[],f=[],c=0,d=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ae(u,3)),this.setAttribute("normal",new Ae(h,3)),this.setAttribute("uv",new Ae(f,2));function m(x,g,p,_,y,v,A,R,C,D,w){let M=v/C,S=A/D,I=v/2,z=A/2,Z=R/2,U=C+1,T=D+1,V=0,X=0,K=new nt;for(let ut=0;ut<T;ut++){let st=ut*S-z;for(let et=0;et<U;et++){let vt=et*M-I;K[x]=vt*_,K[g]=st*y,K[p]=Z,u.push(K.x,K.y,K.z),K[x]=0,K[g]=0,K[p]=R>0?1:-1,h.push(K.x,K.y,K.z),f.push(et/C),f.push(1-ut/D),V+=1}}for(let ut=0;ut<D;ut++)for(let st=0;st<C;st++){let et=c+st+U*ut,vt=c+st+U*(ut+1),F=c+(st+1)+U*(ut+1),J=c+(st+1)+U*ut;l.push(et,vt,J),l.push(vt,F,J),X+=6}a.addGroup(d,X,w),d+=X,c+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ls(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function tn(n){let t={};for(let e=0;e<n.length;e++){let i=Ls(n[e]);for(let s in i)t[s]=i[s]}return t}function um(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function cd(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var dm={clone:Ls,merge:tn},fm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,On=class extends Mi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fm,this.fragmentShader=pm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ls(t.uniforms),this.uniformsGroups=um(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},wo=class extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=Zn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},mi=new nt,au=new Ct,lu=new Ct,Ge=class extends wo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=lr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ss*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return lr*2*Math.atan(Math.tan(Ss*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(mi.x,mi.y).multiplyScalar(-t/mi.z),mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(mi.x,mi.y).multiplyScalar(-t/mi.z)}getViewSize(t,e){return this.getViewBounds(t,au,lu),e.subVectors(lu,au)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ss*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,u=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/u,s*=o.width/l,i*=o.height/u}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},gs=-90,xs=1,Yl=class extends Ke{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ge(gs,xs,t,e);s.layers=this.layers,this.add(s);let r=new Ge(gs,xs,t,e);r.layers=this.layers,this.add(r);let o=new Ge(gs,xs,t,e);o.layers=this.layers,this.add(o);let a=new Ge(gs,xs,t,e);a.layers=this.layers,this.add(a);let l=new Ge(gs,xs,t,e);l.layers=this.layers,this.add(l);let u=new Ge(gs,xs,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let u of e)this.remove(u);if(t===Zn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===vo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,u,h]=this.children,f=t.getRenderTarget(),c=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,u),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(f,c,d),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},To=class extends hn{constructor(t,e,i,s,r,o,a,l,u,h){t=t!==void 0?t:[],e=e!==void 0?e:Rs,super(t,e,i,s,r,o,a,l,u,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},jl=class extends Qn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new To(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:zn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qe(5,5,5),r=new On({name:"CubemapFromEquirect",uniforms:Ls(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:cn,blending:yi});r.uniforms.tEquirect.value=e;let o=new pe(s,r),a=e.minFilter;return e.minFilter===Ui&&(e.minFilter=zn),new Yl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Xa=new nt,mm=new nt,gm=new qt,Sn=class{constructor(t=new nt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Xa.subVectors(i,e).cross(mm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Xa),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||gm.getNormalMatrix(t),s=this.coplanarPoint(Xa).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Pi=new Ds,Qr=new nt,hr=class{constructor(t=new Sn,e=new Sn,i=new Sn,s=new Sn,r=new Sn,o=new Sn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Zn){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],u=s[4],h=s[5],f=s[6],c=s[7],d=s[8],m=s[9],x=s[10],g=s[11],p=s[12],_=s[13],y=s[14],v=s[15];if(i[0].setComponents(l-r,c-u,g-d,v-p).normalize(),i[1].setComponents(l+r,c+u,g+d,v+p).normalize(),i[2].setComponents(l+o,c+h,g+m,v+_).normalize(),i[3].setComponents(l-o,c-h,g-m,v-_).normalize(),i[4].setComponents(l-a,c-f,g-x,v-y).normalize(),e===Zn)i[5].setComponents(l+a,c+f,g+x,v+y).normalize();else if(e===vo)i[5].setComponents(a,f,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Pi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Pi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Pi)}intersectsSprite(t){return Pi.center.set(0,0,0),Pi.radius=.7071067811865476,Pi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Pi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Qr.x=s.normal.x>0?t.max.x:t.min.x,Qr.y=s.normal.y>0?t.max.y:t.min.y,Qr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Qr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function hd(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function xm(n){let t=new WeakMap;function e(a,l){let u=a.array,h=a.usage,f=u.byteLength,c=n.createBuffer();n.bindBuffer(l,c),n.bufferData(l,u,h),a.onUploadCallback();let d;if(u instanceof Float32Array)d=n.FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)d=n.SHORT;else if(u instanceof Uint32Array)d=n.UNSIGNED_INT;else if(u instanceof Int32Array)d=n.INT;else if(u instanceof Int8Array)d=n.BYTE;else if(u instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:c,type:d,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,u){let h=l.array,f=l.updateRanges;if(n.bindBuffer(u,a),f.length===0)n.bufferSubData(u,0,h);else{f.sort((d,m)=>d.start-m.start);let c=0;for(let d=1;d<f.length;d++){let m=f[c],x=f[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++c,f[c]=x)}f.length=c+1;for(let d=0,m=f.length;d<m;d++){let x=f[d];n.bufferSubData(u,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let u=t.get(a);if(u===void 0)t.set(a,e(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:s,remove:r,update:o}}var Ao=class n extends Be{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),u=a+1,h=l+1,f=t/a,c=e/l,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let _=p*c-o;for(let y=0;y<u;y++){let v=y*f-r;m.push(v,-_,0),x.push(0,0,1),g.push(y/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<a;_++){let y=_+u*p,v=_+u*(p+1),A=_+1+u*(p+1),R=_+1+u*p;d.push(y,v,R),d.push(v,A,R)}this.setIndex(d),this.setAttribute("position",new Ae(m,3)),this.setAttribute("normal",new Ae(x,3)),this.setAttribute("uv",new Ae(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},ym=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vm=`#ifdef USE_ALPHAHASH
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
#endif`,_m=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Em=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sm=`#ifdef USE_AOMAP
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
#endif`,wm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tm=`#ifdef USE_BATCHING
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
#endif`,Am=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,km=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pm=`#ifdef USE_IRIDESCENCE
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
#endif`,Im=`#ifdef USE_BUMPMAP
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
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Nm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Om=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Um=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Fm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Bm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Hm=`#define PI 3.141592653589793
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
} // validated`,Vm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Gm=`vec3 transformedNormal = objectNormal;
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
#endif`,Wm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$m=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ym=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Km=`#ifdef USE_ENVMAP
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
#endif`,qm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Jm=`#ifdef USE_ENVMAP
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
#endif`,Qm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,t0=`#ifdef USE_ENVMAP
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
#endif`,e0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,n0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,i0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,s0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,r0=`#ifdef USE_GRADIENTMAP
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
}`,o0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,a0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,l0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,c0=`uniform bool receiveShadow;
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
#endif`,h0=`#ifdef USE_ENVMAP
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
#endif`,u0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,d0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,f0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,p0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,m0=`PhysicalMaterial material;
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
#endif`,g0=`struct PhysicalMaterial {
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
}`,x0=`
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
#endif`,y0=`#if defined( RE_IndirectDiffuse )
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
#endif`,v0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,b0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,S0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,w0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,T0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,A0=`#if defined( USE_POINTS_UV )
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
#endif`,R0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,k0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,C0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,P0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,I0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D0=`#ifdef USE_MORPHTARGETS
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
#endif`,L0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,z0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,N0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,O0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,B0=`#ifdef USE_NORMALMAP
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
#endif`,H0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,V0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,G0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,W0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,X0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Y0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,j0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Z0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,K0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,q0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,J0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Q0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ng=`float getShadowMask() {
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
}`,ig=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sg=`#ifdef USE_SKINNING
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
#endif`,rg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,og=`#ifdef USE_SKINNING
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
#endif`,ag=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ug=`#ifdef USE_TRANSMISSION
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
#endif`,dg=`#ifdef USE_TRANSMISSION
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
#endif`,fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yg=`uniform sampler2D t2D;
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
}`,vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_g=`#ifdef ENVMAP_TYPE_CUBE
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
}`,bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eg=`#include <common>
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
}`,Sg=`#if DEPTH_PACKING == 3200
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
}`,wg=`#define DISTANCE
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
}`,Tg=`#define DISTANCE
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
}`,Ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kg=`uniform float scale;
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
}`,Cg=`uniform vec3 diffuse;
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
}`,Pg=`#include <common>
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
}`,Ig=`uniform vec3 diffuse;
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
}`,Dg=`#define LAMBERT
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
}`,Lg=`#define LAMBERT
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
}`,zg=`#define MATCAP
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
}`,Ng=`#define MATCAP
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
}`,Og=`#define NORMAL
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
}`,Ug=`#define NORMAL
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
}`,Fg=`#define PHONG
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
}`,Bg=`#define PHONG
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
}`,Hg=`#define STANDARD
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
}`,Vg=`#define STANDARD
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
}`,Gg=`#define TOON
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
}`,Wg=`#define TOON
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
}`,$g=`uniform float size;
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
}`,Xg=`uniform vec3 diffuse;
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
}`,Yg=`#include <common>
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
}`,jg=`uniform vec3 color;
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
}`,Zg=`uniform float rotation;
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
}`,Kg=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:ym,alphahash_pars_fragment:vm,alphamap_fragment:_m,alphamap_pars_fragment:bm,alphatest_fragment:Mm,alphatest_pars_fragment:Em,aomap_fragment:Sm,aomap_pars_fragment:wm,batching_pars_vertex:Tm,batching_vertex:Am,begin_vertex:Rm,beginnormal_vertex:km,bsdfs:Cm,iridescence_fragment:Pm,bumpmap_pars_fragment:Im,clipping_planes_fragment:Dm,clipping_planes_pars_fragment:Lm,clipping_planes_pars_vertex:zm,clipping_planes_vertex:Nm,color_fragment:Om,color_pars_fragment:Um,color_pars_vertex:Fm,color_vertex:Bm,common:Hm,cube_uv_reflection_fragment:Vm,defaultnormal_vertex:Gm,displacementmap_pars_vertex:Wm,displacementmap_vertex:$m,emissivemap_fragment:Xm,emissivemap_pars_fragment:Ym,colorspace_fragment:jm,colorspace_pars_fragment:Zm,envmap_fragment:Km,envmap_common_pars_fragment:qm,envmap_pars_fragment:Jm,envmap_pars_vertex:Qm,envmap_physical_pars_fragment:h0,envmap_vertex:t0,fog_vertex:e0,fog_pars_vertex:n0,fog_fragment:i0,fog_pars_fragment:s0,gradientmap_pars_fragment:r0,lightmap_pars_fragment:o0,lights_lambert_fragment:a0,lights_lambert_pars_fragment:l0,lights_pars_begin:c0,lights_toon_fragment:u0,lights_toon_pars_fragment:d0,lights_phong_fragment:f0,lights_phong_pars_fragment:p0,lights_physical_fragment:m0,lights_physical_pars_fragment:g0,lights_fragment_begin:x0,lights_fragment_maps:y0,lights_fragment_end:v0,logdepthbuf_fragment:_0,logdepthbuf_pars_fragment:b0,logdepthbuf_pars_vertex:M0,logdepthbuf_vertex:E0,map_fragment:S0,map_pars_fragment:w0,map_particle_fragment:T0,map_particle_pars_fragment:A0,metalnessmap_fragment:R0,metalnessmap_pars_fragment:k0,morphinstance_vertex:C0,morphcolor_vertex:P0,morphnormal_vertex:I0,morphtarget_pars_vertex:D0,morphtarget_vertex:L0,normal_fragment_begin:z0,normal_fragment_maps:N0,normal_pars_fragment:O0,normal_pars_vertex:U0,normal_vertex:F0,normalmap_pars_fragment:B0,clearcoat_normal_fragment_begin:H0,clearcoat_normal_fragment_maps:V0,clearcoat_pars_fragment:G0,iridescence_pars_fragment:W0,opaque_fragment:$0,packing:X0,premultiplied_alpha_fragment:Y0,project_vertex:j0,dithering_fragment:Z0,dithering_pars_fragment:K0,roughnessmap_fragment:q0,roughnessmap_pars_fragment:J0,shadowmap_pars_fragment:Q0,shadowmap_pars_vertex:tg,shadowmap_vertex:eg,shadowmask_pars_fragment:ng,skinbase_vertex:ig,skinning_pars_vertex:sg,skinning_vertex:rg,skinnormal_vertex:og,specularmap_fragment:ag,specularmap_pars_fragment:lg,tonemapping_fragment:cg,tonemapping_pars_fragment:hg,transmission_fragment:ug,transmission_pars_fragment:dg,uv_pars_fragment:fg,uv_pars_vertex:pg,uv_vertex:mg,worldpos_vertex:gg,background_vert:xg,background_frag:yg,backgroundCube_vert:vg,backgroundCube_frag:_g,cube_vert:bg,cube_frag:Mg,depth_vert:Eg,depth_frag:Sg,distanceRGBA_vert:wg,distanceRGBA_frag:Tg,equirect_vert:Ag,equirect_frag:Rg,linedashed_vert:kg,linedashed_frag:Cg,meshbasic_vert:Pg,meshbasic_frag:Ig,meshlambert_vert:Dg,meshlambert_frag:Lg,meshmatcap_vert:zg,meshmatcap_frag:Ng,meshnormal_vert:Og,meshnormal_frag:Ug,meshphong_vert:Fg,meshphong_frag:Bg,meshphysical_vert:Hg,meshphysical_frag:Vg,meshtoon_vert:Gg,meshtoon_frag:Wg,points_vert:$g,points_frag:Xg,shadow_vert:Yg,shadow_frag:jg,sprite_vert:Zg,sprite_frag:Kg},Nt={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},Dn={basic:{uniforms:tn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:tn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new te(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:tn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:tn([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:tn([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new te(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:tn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:tn([Nt.points,Nt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:tn([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:tn([Nt.common,Nt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:tn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:tn([Nt.sprite,Nt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:tn([Nt.common,Nt.displacementmap,{referencePosition:{value:new nt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:tn([Nt.lights,Nt.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Dn.physical={uniforms:tn([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var to={r:0,b:0,g:0},Ii=new Nn,qg=new se;function Jg(n,t,e,i,s,r,o){let a=new te(0),l=r===!0?0:1,u,h,f=null,c=0,d=null;function m(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?e:t).get(y)),y}function x(_){let y=!1,v=m(_);v===null?p(a,l):v&&v.isColor&&(p(v,1),y=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(_,y){let v=m(y);v&&(v.isCubeTexture||v.mapping===Vo)?(h===void 0&&(h=new pe(new qe(1,1,1),new On({name:"BackgroundCubeMaterial",uniforms:Ls(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ii.copy(y.backgroundRotation),Ii.x*=-1,Ii.y*=-1,Ii.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ii.y*=-1,Ii.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(qg.makeRotationFromEuler(Ii)),h.material.toneMapped=ie.getTransfer(v.colorSpace)!==fe,(f!==v||c!==v.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,f=v,c=v.version,d=n.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(u===void 0&&(u=new pe(new Ao(2,2),new On({name:"BackgroundMaterial",uniforms:Ls(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=v,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.toneMapped=ie.getTransfer(v.colorSpace)!==fe,v.matrixAutoUpdate===!0&&v.updateMatrix(),u.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||c!==v.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,f=v,c=v.version,d=n.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null))}function p(_,y){_.getRGB(to,cd(n)),i.buffers.color.setClear(to.r,to.g,to.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(a,l)},render:x,addToRenderList:g}}function Qg(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=c(null),r=s,o=!1;function a(M,S,I,z,Z){let U=!1,T=f(z,I,S);r!==T&&(r=T,u(r.object)),U=d(M,z,I,Z),U&&m(M,z,I,Z),Z!==null&&t.update(Z,n.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,v(M,S,I,z),Z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function l(){return n.createVertexArray()}function u(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function f(M,S,I){let z=I.wireframe===!0,Z=i[M.id];Z===void 0&&(Z={},i[M.id]=Z);let U=Z[S.id];U===void 0&&(U={},Z[S.id]=U);let T=U[z];return T===void 0&&(T=c(l()),U[z]=T),T}function c(M){let S=[],I=[],z=[];for(let Z=0;Z<e;Z++)S[Z]=0,I[Z]=0,z[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:I,attributeDivisors:z,object:M,attributes:{},index:null}}function d(M,S,I,z){let Z=r.attributes,U=S.attributes,T=0,V=I.getAttributes();for(let X in V)if(V[X].location>=0){let ut=Z[X],st=U[X];if(st===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(st=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(st=M.instanceColor)),ut===void 0||ut.attribute!==st||st&&ut.data!==st.data)return!0;T++}return r.attributesNum!==T||r.index!==z}function m(M,S,I,z){let Z={},U=S.attributes,T=0,V=I.getAttributes();for(let X in V)if(V[X].location>=0){let ut=U[X];ut===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(ut=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(ut=M.instanceColor));let st={};st.attribute=ut,ut&&ut.data&&(st.data=ut.data),Z[X]=st,T++}r.attributes=Z,r.attributesNum=T,r.index=z}function x(){let M=r.newAttributes;for(let S=0,I=M.length;S<I;S++)M[S]=0}function g(M){p(M,0)}function p(M,S){let I=r.newAttributes,z=r.enabledAttributes,Z=r.attributeDivisors;I[M]=1,z[M]===0&&(n.enableVertexAttribArray(M),z[M]=1),Z[M]!==S&&(n.vertexAttribDivisor(M,S),Z[M]=S)}function _(){let M=r.newAttributes,S=r.enabledAttributes;for(let I=0,z=S.length;I<z;I++)S[I]!==M[I]&&(n.disableVertexAttribArray(I),S[I]=0)}function y(M,S,I,z,Z,U,T){T===!0?n.vertexAttribIPointer(M,S,I,Z,U):n.vertexAttribPointer(M,S,I,z,Z,U)}function v(M,S,I,z){x();let Z=z.attributes,U=I.getAttributes(),T=S.defaultAttributeValues;for(let V in U){let X=U[V];if(X.location>=0){let K=Z[V];if(K===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(K=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(K=M.instanceColor)),K!==void 0){let ut=K.normalized,st=K.itemSize,et=t.get(K);if(et===void 0)continue;let vt=et.buffer,F=et.type,J=et.bytesPerElement,it=F===n.INT||F===n.UNSIGNED_INT||K.gpuType===kc;if(K.isInterleavedBufferAttribute){let tt=K.data,bt=tt.stride,Y=K.offset;if(tt.isInstancedInterleavedBuffer){for(let Q=0;Q<X.locationSize;Q++)p(X.location+Q,tt.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let Q=0;Q<X.locationSize;Q++)g(X.location+Q);n.bindBuffer(n.ARRAY_BUFFER,vt);for(let Q=0;Q<X.locationSize;Q++)y(X.location+Q,st/X.locationSize,F,ut,bt*J,(Y+st/X.locationSize*Q)*J,it)}else{if(K.isInstancedBufferAttribute){for(let tt=0;tt<X.locationSize;tt++)p(X.location+tt,K.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let tt=0;tt<X.locationSize;tt++)g(X.location+tt);n.bindBuffer(n.ARRAY_BUFFER,vt);for(let tt=0;tt<X.locationSize;tt++)y(X.location+tt,st/X.locationSize,F,ut,st*J,st/X.locationSize*tt*J,it)}}else if(T!==void 0){let ut=T[V];if(ut!==void 0)switch(ut.length){case 2:n.vertexAttrib2fv(X.location,ut);break;case 3:n.vertexAttrib3fv(X.location,ut);break;case 4:n.vertexAttrib4fv(X.location,ut);break;default:n.vertexAttrib1fv(X.location,ut)}}}}_()}function A(){D();for(let M in i){let S=i[M];for(let I in S){let z=S[I];for(let Z in z)h(z[Z].object),delete z[Z];delete S[I]}delete i[M]}}function R(M){if(i[M.id]===void 0)return;let S=i[M.id];for(let I in S){let z=S[I];for(let Z in z)h(z[Z].object),delete z[Z];delete S[I]}delete i[M.id]}function C(M){for(let S in i){let I=i[S];if(I[M.id]===void 0)continue;let z=I[M.id];for(let Z in z)h(z[Z].object),delete z[Z];delete I[M.id]}}function D(){w(),o=!0,r!==s&&(r=s,u(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:w,dispose:A,releaseStatesOfGeometry:R,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function t1(n,t,e){let i;function s(u){i=u}function r(u,h){n.drawArrays(i,u,h),e.update(h,i,1)}function o(u,h,f){f!==0&&(n.drawArraysInstanced(i,u,h,f),e.update(h,i,f))}function a(u,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,u,0,h,0,f);let d=0;for(let m=0;m<f;m++)d+=h[m];e.update(d,i,1)}function l(u,h,f,c){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<u.length;m++)o(u[m],h[m],c[m]);else{d.multiDrawArraysInstancedWEBGL(i,u,0,h,0,c,0,f);let m=0;for(let x=0;x<f;x++)m+=h[x]*c[x];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function e1(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==wn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let D=C===xr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==qn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==jn&&!D)}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp",h=l(u);h!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",h,"instead."),u=h);let f=e.logarithmicDepthBuffer===!0,c=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=m>0,R=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:f,reverseDepthBuffer:c,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:A,maxSamples:R}}function n1(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Sn,a=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,c){let d=f.length!==0||c||i!==0||s;return s=c,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,c){e=h(f,c,0)},this.setState=function(f,c,d){let m=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,p=n.get(f);if(!s||m===null||m.length===0||r&&!g)r?h(null):u();else{let _=r?0:i,y=_*4,v=p.clippingState||null;l.value=v,v=h(m,c,y,d);for(let A=0;A!==y;++A)v[A]=e[A];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function u(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,c,d,m){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=d+x*4,_=c.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,v=d;y!==x;++y,v+=4)o.copy(f[y]).applyMatrix4(_,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function i1(n){let t=new WeakMap;function e(o,a){return a===pl?o.mapping=Rs:a===ml&&(o.mapping=ks),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===pl||a===ml)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let u=new jl(l.height);return u.fromEquirectangularTexture(n,o),t.set(o,u),o.addEventListener("dispose",s),e(u.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Ro=class extends wo{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,o=r+u*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},_s=4,cu=[.125,.215,.35,.446,.526,.582],Ni=20,Ya=new Ro,hu=new te,ja=null,Za=0,Ka=0,qa=!1,Li=(1+Math.sqrt(5))/2,ys=1/Li,uu=[new nt(-Li,ys,0),new nt(Li,ys,0),new nt(-ys,0,Li),new nt(ys,0,Li),new nt(0,Li,-ys),new nt(0,Li,ys),new nt(-1,1,-1),new nt(1,1,-1),new nt(-1,1,1),new nt(1,1,1)],ko=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){ja=this._renderer.getRenderTarget(),Za=this._renderer.getActiveCubeFace(),Ka=this._renderer.getActiveMipmapLevel(),qa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ja,Za,Ka),this._renderer.xr.enabled=qa,t.scissorTest=!1,eo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Rs||t.mapping===ks?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ja=this._renderer.getRenderTarget(),Za=this._renderer.getActiveCubeFace(),Ka=this._renderer.getActiveMipmapLevel(),qa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:zn,minFilter:zn,generateMipmaps:!1,type:xr,format:wn,colorSpace:Hs,depthBuffer:!1},s=du(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=du(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=s1(r)),this._blurMaterial=r1(r,t,e)}return s}_compileMaterial(t){let e=new pe(this._lodPlanes[0],t);this._renderer.compile(e,Ya)}_sceneToCubeUV(t,e,i,s){let a=new Ge(90,1,e,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,c=h.toneMapping;h.getClearColor(hu),h.toneMapping=vi,h.autoClear=!1;let d=new Hi({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),m=new pe(new qe,d),x=!1,g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,x=!0):(d.color.copy(hu),x=!0);for(let p=0;p<6;p++){let _=p%3;_===0?(a.up.set(0,l[p],0),a.lookAt(u[p],0,0)):_===1?(a.up.set(0,0,l[p]),a.lookAt(0,u[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,u[p]));let y=this._cubeSize;eo(s,_*y,p>2?y:0,y,y),h.setRenderTarget(s),x&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=c,h.autoClear=f,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Rs||t.mapping===ks;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=pu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new pe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;eo(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Ya)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=uu[(s-r-1)%uu.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,u=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new pe(this._lodPlanes[s],u),c=u.uniforms,d=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ni-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):Ni;g>Ni&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ni}`);let p=[],_=0;for(let C=0;C<Ni;++C){let D=C/x,w=Math.exp(-D*D/2);p.push(w),C===0?_+=w:C<g&&(_+=2*w)}for(let C=0;C<p.length;C++)p[C]=p[C]/_;c.envMap.value=t.texture,c.samples.value=g,c.weights.value=p,c.latitudinal.value=o==="latitudinal",a&&(c.poleAxis.value=a);let{_lodMax:y}=this;c.dTheta.value=m,c.mipInt.value=y-i;let v=this._sizeLods[s],A=3*v*(s>y-_s?s-y+_s:0),R=4*(this._cubeSize-v);eo(e,A,R,3*v,2*v),l.setRenderTarget(e),l.render(f,Ya)}};function s1(n){let t=[],e=[],i=[],s=n,r=n-_s+1+cu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-_s?l=cu[o-n+_s-1]:o===0&&(l=0),i.push(l);let u=1/(a-2),h=-u,f=1+u,c=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,m=6,x=3,g=2,p=1,_=new Float32Array(x*m*d),y=new Float32Array(g*m*d),v=new Float32Array(p*m*d);for(let R=0;R<d;R++){let C=R%3*2/3-1,D=R>2?0:-1,w=[C,D,0,C+2/3,D,0,C+2/3,D+1,0,C,D,0,C+2/3,D+1,0,C,D+1,0];_.set(w,x*m*R),y.set(c,g*m*R);let M=[R,R,R,R,R,R];v.set(M,p*m*R)}let A=new Be;A.setAttribute("position",new Ze(_,x)),A.setAttribute("uv",new Ze(y,g)),A.setAttribute("faceIndex",new Ze(v,p)),t.push(A),s>_s&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function du(n,t,e){let i=new Qn(n,t,e);return i.texture.mapping=Vo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function eo(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function r1(n,t,e){let i=new Float32Array(Ni),s=new nt(0,1,0);return new On({name:"SphericalGaussianBlur",defines:{n:Ni,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Nc(),fragmentShader:`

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
		`,blending:yi,depthTest:!1,depthWrite:!1})}function fu(){return new On({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Nc(),fragmentShader:`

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
		`,blending:yi,depthTest:!1,depthWrite:!1})}function pu(){return new On({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Nc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:yi,depthTest:!1,depthWrite:!1})}function Nc(){return`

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
	`}function o1(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,u=l===pl||l===ml,h=l===Rs||l===ks;if(u||h){let f=t.get(a),c=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==c)return e===null&&(e=new ko(n)),f=u?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return u&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new ko(n)),f=u?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,u=6;for(let h=0;h<u;h++)a[h]!==void 0&&l++;return l===u}function r(a){let l=a.target;l.removeEventListener("dispose",r);let u=t.get(l);u!==void 0&&(t.delete(l),u.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function a1(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&er("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function l1(n,t,e,i){let s={},r=new WeakMap;function o(f){let c=f.target;c.index!==null&&t.remove(c.index);for(let m in c.attributes)t.remove(c.attributes[m]);for(let m in c.morphAttributes){let x=c.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)t.remove(x[g])}c.removeEventListener("dispose",o),delete s[c.id];let d=r.get(c);d&&(t.remove(d),r.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,e.memory.geometries--}function a(f,c){return s[c.id]===!0||(c.addEventListener("dispose",o),s[c.id]=!0,e.memory.geometries++),c}function l(f){let c=f.attributes;for(let m in c)t.update(c[m],n.ARRAY_BUFFER);let d=f.morphAttributes;for(let m in d){let x=d[m];for(let g=0,p=x.length;g<p;g++)t.update(x[g],n.ARRAY_BUFFER)}}function u(f){let c=[],d=f.index,m=f.attributes.position,x=0;if(d!==null){let _=d.array;x=d.version;for(let y=0,v=_.length;y<v;y+=3){let A=_[y+0],R=_[y+1],C=_[y+2];c.push(A,R,R,C,C,A)}}else if(m!==void 0){let _=m.array;x=m.version;for(let y=0,v=_.length/3-1;y<v;y+=3){let A=y+0,R=y+1,C=y+2;c.push(A,R,R,C,C,A)}}else return;let g=new(ad(c)?So:Eo)(c,1);g.version=x;let p=r.get(f);p&&t.remove(p),r.set(f,g)}function h(f){let c=r.get(f);if(c){let d=f.index;d!==null&&c.version<d.version&&u(f)}else u(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function c1(n,t,e){let i;function s(c){i=c}let r,o;function a(c){r=c.type,o=c.bytesPerElement}function l(c,d){n.drawElements(i,d,r,c*o),e.update(d,i,1)}function u(c,d,m){m!==0&&(n.drawElementsInstanced(i,d,r,c*o,m),e.update(d,i,m))}function h(c,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,c,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,i,1)}function f(c,d,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<c.length;p++)u(c[p]/o,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,c,0,x,0,m);let p=0;for(let _=0;_<m;_++)p+=d[_]*x[_];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function h1(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function u1(n,t,e){let i=new WeakMap,s=new Te;function r(o,a,l){let u=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,c=i.get(a);if(c===void 0||c.count!==f){let w=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",w)};c!==void 0&&c.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;d===!0&&(y=1),m===!0&&(y=2),x===!0&&(y=3);let v=a.attributes.position.count*y,A=1;v>t.maxTextureSize&&(A=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let R=new Float32Array(v*A*4*f),C=new Mo(R,v,A,f);C.type=jn,C.needsUpdate=!0;let D=y*4;for(let M=0;M<f;M++){let S=g[M],I=p[M],z=_[M],Z=v*A*4*M;for(let U=0;U<S.count;U++){let T=U*D;d===!0&&(s.fromBufferAttribute(S,U),R[Z+T+0]=s.x,R[Z+T+1]=s.y,R[Z+T+2]=s.z,R[Z+T+3]=0),m===!0&&(s.fromBufferAttribute(I,U),R[Z+T+4]=s.x,R[Z+T+5]=s.y,R[Z+T+6]=s.z,R[Z+T+7]=0),x===!0&&(s.fromBufferAttribute(z,U),R[Z+T+8]=s.x,R[Z+T+9]=s.y,R[Z+T+10]=s.z,R[Z+T+11]=z.itemSize===4?s.w:1)}}c={count:f,texture:C,size:new Ct(v,A)},i.set(a,c),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<u.length;x++)d+=u[x];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",c.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",c.size)}return{update:r}}function d1(n,t,e,i){let s=new WeakMap;function r(l){let u=i.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==u&&(t.update(f),s.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==u&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let c=l.skeleton;s.get(c)!==u&&(c.update(),s.set(c,u))}return f}function o(){s=new WeakMap}function a(l){let u=l.target;u.removeEventListener("dispose",a),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:r,dispose:o}}var Co=class extends hn{constructor(t,e,i,s,r,o,a,l,u,h=Es){if(h!==Es&&h!==Is)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Es&&(i=Fi),i===void 0&&h===Is&&(i=Ps),super(null,s,r,o,a,l,h,i,u),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Tn,this.minFilter=l!==void 0?l:Tn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ud=new hn,mu=new Co(1,1),dd=new Mo,fd=new Xl,pd=new To,gu=[],xu=[],yu=new Float32Array(16),vu=new Float32Array(9),_u=new Float32Array(4);function Vs(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=gu[s];if(r===void 0&&(r=new Float32Array(s),gu[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Le(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function ze(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Wo(n,t){let e=xu[t];e===void 0&&(e=new Int32Array(t),xu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function f1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function p1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;n.uniform2fv(this.addr,t),ze(e,t)}}function m1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;n.uniform3fv(this.addr,t),ze(e,t)}}function g1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;n.uniform4fv(this.addr,t),ze(e,t)}}function x1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(Le(e,i))return;_u.set(i),n.uniformMatrix2fv(this.addr,!1,_u),ze(e,i)}}function y1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(Le(e,i))return;vu.set(i),n.uniformMatrix3fv(this.addr,!1,vu),ze(e,i)}}function v1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(Le(e,i))return;yu.set(i),n.uniformMatrix4fv(this.addr,!1,yu),ze(e,i)}}function _1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function b1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;n.uniform2iv(this.addr,t),ze(e,t)}}function M1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;n.uniform3iv(this.addr,t),ze(e,t)}}function E1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;n.uniform4iv(this.addr,t),ze(e,t)}}function S1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function w1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;n.uniform2uiv(this.addr,t),ze(e,t)}}function T1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;n.uniform3uiv(this.addr,t),ze(e,t)}}function A1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;n.uniform4uiv(this.addr,t),ze(e,t)}}function R1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(mu.compareFunction=rd,r=mu):r=ud,e.setTexture2D(t||r,s)}function k1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||fd,s)}function C1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||pd,s)}function P1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||dd,s)}function I1(n){switch(n){case 5126:return f1;case 35664:return p1;case 35665:return m1;case 35666:return g1;case 35674:return x1;case 35675:return y1;case 35676:return v1;case 5124:case 35670:return _1;case 35667:case 35671:return b1;case 35668:case 35672:return M1;case 35669:case 35673:return E1;case 5125:return S1;case 36294:return w1;case 36295:return T1;case 36296:return A1;case 35678:case 36198:case 36298:case 36306:case 35682:return R1;case 35679:case 36299:case 36307:return k1;case 35680:case 36300:case 36308:case 36293:return C1;case 36289:case 36303:case 36311:case 36292:return P1}}function D1(n,t){n.uniform1fv(this.addr,t)}function L1(n,t){let e=Vs(t,this.size,2);n.uniform2fv(this.addr,e)}function z1(n,t){let e=Vs(t,this.size,3);n.uniform3fv(this.addr,e)}function N1(n,t){let e=Vs(t,this.size,4);n.uniform4fv(this.addr,e)}function O1(n,t){let e=Vs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function U1(n,t){let e=Vs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function F1(n,t){let e=Vs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function B1(n,t){n.uniform1iv(this.addr,t)}function H1(n,t){n.uniform2iv(this.addr,t)}function V1(n,t){n.uniform3iv(this.addr,t)}function G1(n,t){n.uniform4iv(this.addr,t)}function W1(n,t){n.uniform1uiv(this.addr,t)}function $1(n,t){n.uniform2uiv(this.addr,t)}function X1(n,t){n.uniform3uiv(this.addr,t)}function Y1(n,t){n.uniform4uiv(this.addr,t)}function j1(n,t,e){let i=this.cache,s=t.length,r=Wo(e,s);Le(i,r)||(n.uniform1iv(this.addr,r),ze(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||ud,r[o])}function Z1(n,t,e){let i=this.cache,s=t.length,r=Wo(e,s);Le(i,r)||(n.uniform1iv(this.addr,r),ze(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||fd,r[o])}function K1(n,t,e){let i=this.cache,s=t.length,r=Wo(e,s);Le(i,r)||(n.uniform1iv(this.addr,r),ze(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||pd,r[o])}function q1(n,t,e){let i=this.cache,s=t.length,r=Wo(e,s);Le(i,r)||(n.uniform1iv(this.addr,r),ze(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||dd,r[o])}function J1(n){switch(n){case 5126:return D1;case 35664:return L1;case 35665:return z1;case 35666:return N1;case 35674:return O1;case 35675:return U1;case 35676:return F1;case 5124:case 35670:return B1;case 35667:case 35671:return H1;case 35668:case 35672:return V1;case 35669:case 35673:return G1;case 5125:return W1;case 36294:return $1;case 36295:return X1;case 36296:return Y1;case 35678:case 36198:case 36298:case 36306:case 35682:return j1;case 35679:case 36299:case 36307:return Z1;case 35680:case 36300:case 36308:case 36293:return K1;case 36289:case 36303:case 36311:case 36292:return q1}}var Zl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=I1(e.type)}},Kl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=J1(e.type)}},ql=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Ja=/(\w+)(\])?(\[|\.)?/g;function bu(n,t){n.seq.push(t),n.map[t.id]=t}function Q1(n,t,e){let i=n.name,s=i.length;for(Ja.lastIndex=0;;){let r=Ja.exec(i),o=Ja.lastIndex,a=r[1],l=r[2]==="]",u=r[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===s){bu(e,u===void 0?new Zl(a,n,t):new Kl(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new ql(a),bu(e,f)),e=f}}}var Ts=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Q1(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Mu(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var tx=37297,ex=0;function nx(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Eu=new qt;function ix(n){ie._getMatrix(Eu,ie.workingColorSpace,n);let t=`mat3( ${Eu.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(n)){case Go:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Su(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+nx(n.getShaderSource(t),o)}else return s}function sx(n,t){let e=ix(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function rx(n,t){let e;switch(t){case mp:e="Linear";break;case gp:e="Reinhard";break;case xp:e="Cineon";break;case yp:e="ACESFilmic";break;case _p:e="AgX";break;case bp:e="Neutral";break;case vp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var no=new nt;function ox(){ie.getLuminanceCoefficients(no);let n=no.x.toFixed(4),t=no.y.toFixed(4),e=no.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ax(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(nr).join(`
`)}function lx(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function cx(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function nr(n){return n!==""}function wu(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Tu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var hx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jl(n){return n.replace(hx,dx)}var ux=new Map;function dx(n,t){let e=Jt[t];if(e===void 0){let i=ux.get(t);if(i!==void 0)e=Jt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Jl(e)}var fx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Au(n){return n.replace(fx,px)}function px(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ru(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function mx(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===$u?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===jf?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Yn&&(t="SHADOWMAP_TYPE_VSM"),t}function gx(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Rs:case ks:t="ENVMAP_TYPE_CUBE";break;case Vo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function xx(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ks&&(t="ENVMAP_MODE_REFRACTION"),t}function yx(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Xu:t="ENVMAP_BLENDING_MULTIPLY";break;case fp:t="ENVMAP_BLENDING_MIX";break;case pp:t="ENVMAP_BLENDING_ADD";break}return t}function vx(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function _x(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=mx(e),u=gx(e),h=xx(e),f=yx(e),c=vx(e),d=ax(e),m=lx(r),x=s.createProgram(),g,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(nr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(nr).join(`
`),p.length>0&&(p+=`
`)):(g=[Ru(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(nr).join(`
`),p=[Ru(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",c?"#define CUBEUV_TEXEL_WIDTH "+c.texelWidth:"",c?"#define CUBEUV_TEXEL_HEIGHT "+c.texelHeight:"",c?"#define CUBEUV_MAX_MIP "+c.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==vi?"#define TONE_MAPPING":"",e.toneMapping!==vi?Jt.tonemapping_pars_fragment:"",e.toneMapping!==vi?rx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,sx("linearToOutputTexel",e.outputColorSpace),ox(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(nr).join(`
`)),o=Jl(o),o=wu(o,e),o=Tu(o,e),a=Jl(a),a=wu(a,e),a=Tu(a,e),o=Au(o),a=Au(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Hh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Hh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=_+g+o,v=_+p+a,A=Mu(s,s.VERTEX_SHADER,y),R=Mu(s,s.FRAGMENT_SHADER,v);s.attachShader(x,A),s.attachShader(x,R),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(S){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(x).trim(),z=s.getShaderInfoLog(A).trim(),Z=s.getShaderInfoLog(R).trim(),U=!0,T=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,A,R);else{let V=Su(s,A,"vertex"),X=Su(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+I+`
`+V+`
`+X)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(z===""||Z==="")&&(T=!1);T&&(S.diagnostics={runnable:U,programLog:I,vertexShader:{log:z,prefix:g},fragmentShader:{log:Z,prefix:p}})}s.deleteShader(A),s.deleteShader(R),D=new Ts(s,x),w=cx(s,x)}let D;this.getUniforms=function(){return D===void 0&&C(this),D};let w;this.getAttributes=function(){return w===void 0&&C(this),w};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,tx)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ex++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=R,this}var bx=0,Ql=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new tc(t),e.set(t,i)),i}},tc=class{constructor(t){this.id=bx++,this.code=t,this.usedTimes=0}};function Mx(n,t,e,i,s,r,o){let a=new cr,l=new Ql,u=new Set,h=[],f=s.logarithmicDepthBuffer,c=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return u.add(w),w===0?"uv":`uv${w}`}function g(w,M,S,I,z){let Z=I.fog,U=z.geometry,T=w.isMeshStandardMaterial?I.environment:null,V=(w.isMeshStandardMaterial?e:t).get(w.envMap||T),X=V&&V.mapping===Vo?V.image.height:null,K=m[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let ut=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,st=ut!==void 0?ut.length:0,et=0;U.morphAttributes.position!==void 0&&(et=1),U.morphAttributes.normal!==void 0&&(et=2),U.morphAttributes.color!==void 0&&(et=3);let vt,F,J,it;if(K){let Ft=Dn[K];vt=Ft.vertexShader,F=Ft.fragmentShader}else vt=w.vertexShader,F=w.fragmentShader,l.update(w),J=l.getVertexShaderID(w),it=l.getFragmentShaderID(w);let tt=n.getRenderTarget(),bt=n.state.buffers.depth.getReversed(),Y=z.isInstancedMesh===!0,Q=z.isBatchedMesh===!0,at=!!w.map,W=!!w.matcap,q=!!V,N=!!w.aoMap,xt=!!w.lightMap,mt=!!w.bumpMap,Rt=!!w.normalMap,wt=!!w.displacementMap,Tt=!!w.emissiveMap,kt=!!w.metalnessMap,B=!!w.roughnessMap,k=w.anisotropy>0,ct=w.clearcoat>0,_t=w.dispersion>0,St=w.iridescence>0,At=w.sheen>0,Ot=w.transmission>0,Lt=k&&!!w.anisotropyMap,Pt=ct&&!!w.clearcoatMap,$t=ct&&!!w.clearcoatNormalMap,$=ct&&!!w.clearcoatRoughnessMap,b=St&&!!w.iridescenceMap,E=St&&!!w.iridescenceThicknessMap,P=At&&!!w.sheenColorMap,L=At&&!!w.sheenRoughnessMap,H=!!w.specularMap,lt=!!w.specularColorMap,ht=!!w.specularIntensityMap,G=Ot&&!!w.transmissionMap,rt=Ot&&!!w.thicknessMap,ot=!!w.gradientMap,j=!!w.alphaMap,dt=w.alphaTest>0,yt=!!w.alphaHash,It=!!w.extensions,Ut=vi;w.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Ut=n.toneMapping);let Yt={shaderID:K,shaderType:w.type,shaderName:w.name,vertexShader:vt,fragmentShader:F,defines:w.defines,customVertexShaderID:J,customFragmentShaderID:it,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:Q,batchingColor:Q&&z._colorsTexture!==null,instancing:Y,instancingColor:Y&&z.instanceColor!==null,instancingMorph:Y&&z.morphTexture!==null,supportsVertexTextures:c,outputColorSpace:tt===null?n.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Hs,alphaToCoverage:!!w.alphaToCoverage,map:at,matcap:W,envMap:q,envMapMode:q&&V.mapping,envMapCubeUVHeight:X,aoMap:N,lightMap:xt,bumpMap:mt,normalMap:Rt,displacementMap:c&&wt,emissiveMap:Tt,normalMapObjectSpace:Rt&&w.normalMapType===wp,normalMapTangentSpace:Rt&&w.normalMapType===sd,metalnessMap:kt,roughnessMap:B,anisotropy:k,anisotropyMap:Lt,clearcoat:ct,clearcoatMap:Pt,clearcoatNormalMap:$t,clearcoatRoughnessMap:$,dispersion:_t,iridescence:St,iridescenceMap:b,iridescenceThicknessMap:E,sheen:At,sheenColorMap:P,sheenRoughnessMap:L,specularMap:H,specularColorMap:lt,specularIntensityMap:ht,transmission:Ot,transmissionMap:G,thicknessMap:rt,gradientMap:ot,opaque:w.transparent===!1&&w.blending===Ms&&w.alphaToCoverage===!1,alphaMap:j,alphaTest:dt,alphaHash:yt,combine:w.combine,mapUv:at&&x(w.map.channel),aoMapUv:N&&x(w.aoMap.channel),lightMapUv:xt&&x(w.lightMap.channel),bumpMapUv:mt&&x(w.bumpMap.channel),normalMapUv:Rt&&x(w.normalMap.channel),displacementMapUv:wt&&x(w.displacementMap.channel),emissiveMapUv:Tt&&x(w.emissiveMap.channel),metalnessMapUv:kt&&x(w.metalnessMap.channel),roughnessMapUv:B&&x(w.roughnessMap.channel),anisotropyMapUv:Lt&&x(w.anisotropyMap.channel),clearcoatMapUv:Pt&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:$t&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:b&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:E&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:P&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:L&&x(w.sheenRoughnessMap.channel),specularMapUv:H&&x(w.specularMap.channel),specularColorMapUv:lt&&x(w.specularColorMap.channel),specularIntensityMapUv:ht&&x(w.specularIntensityMap.channel),transmissionMapUv:G&&x(w.transmissionMap.channel),thicknessMapUv:rt&&x(w.thicknessMap.channel),alphaMapUv:j&&x(w.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Rt||k),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!U.attributes.uv&&(at||j),fog:!!Z,useFog:w.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:bt,skinning:z.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:et,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&S.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ut,decodeVideoTexture:at&&w.map.isVideoTexture===!0&&ie.getTransfer(w.map.colorSpace)===fe,decodeVideoTextureEmissive:Tt&&w.emissiveMap.isVideoTexture===!0&&ie.getTransfer(w.emissiveMap.colorSpace)===fe,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ln,flipSided:w.side===cn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:It&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&w.extensions.multiDraw===!0||Q)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Yt.vertexUv1s=u.has(1),Yt.vertexUv2s=u.has(2),Yt.vertexUv3s=u.has(3),u.clear(),Yt}function p(w){let M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(let S in w.defines)M.push(S),M.push(w.defines[S]);return w.isRawShaderMaterial===!1&&(_(M,w),y(M,w),M.push(n.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function _(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function y(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function v(w){let M=m[w.type],S;if(M){let I=Dn[M];S=dm.clone(I.uniforms)}else S=w.uniforms;return S}function A(w,M){let S;for(let I=0,z=h.length;I<z;I++){let Z=h[I];if(Z.cacheKey===M){S=Z,++S.usedTimes;break}}return S===void 0&&(S=new _x(n,M,w,r),h.push(S)),S}function R(w){if(--w.usedTimes===0){let M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function C(w){l.remove(w)}function D(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:A,releaseProgram:R,releaseShaderCache:C,programs:h,dispose:D}}function Ex(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Sx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function ku(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Cu(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f,c,d,m,x,g){let p=n[t];return p===void 0?(p={id:f.id,object:f,geometry:c,material:d,groupOrder:m,renderOrder:f.renderOrder,z:x,group:g},n[t]=p):(p.id=f.id,p.object=f,p.geometry=c,p.material=d,p.groupOrder=m,p.renderOrder=f.renderOrder,p.z=x,p.group=g),t++,p}function a(f,c,d,m,x,g){let p=o(f,c,d,m,x,g);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(f,c,d,m,x,g){let p=o(f,c,d,m,x,g);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function u(f,c){e.length>1&&e.sort(f||Sx),i.length>1&&i.sort(c||ku),s.length>1&&s.sort(c||ku)}function h(){for(let f=t,c=n.length;f<c;f++){let d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:u}}function wx(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Cu,n.set(i,[o])):s>=r.length?(o=new Cu,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Tx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new nt,color:new te};break;case"SpotLight":e={position:new nt,direction:new nt,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new nt,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new nt,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new nt,halfWidth:new nt,halfHeight:new nt};break}return n[t.id]=e,e}}}function Ax(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Rx=0;function kx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Cx(n){let t=new Tx,e=Ax(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new nt);let s=new nt,r=new se,o=new se;function a(u){let h=0,f=0,c=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,_=0,y=0,v=0,A=0,R=0,C=0;u.sort(kx);for(let w=0,M=u.length;w<M;w++){let S=u[w],I=S.color,z=S.intensity,Z=S.distance,U=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)h+=I.r*z,f+=I.g*z,c+=I.b*z;else if(S.isLightProbe){for(let T=0;T<9;T++)i.probe[T].addScaledVector(S.sh.coefficients[T],z);C++}else if(S.isDirectionalLight){let T=t.get(S);if(T.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let V=S.shadow,X=e.get(S);X.shadowIntensity=V.intensity,X.shadowBias=V.bias,X.shadowNormalBias=V.normalBias,X.shadowRadius=V.radius,X.shadowMapSize=V.mapSize,i.directionalShadow[d]=X,i.directionalShadowMap[d]=U,i.directionalShadowMatrix[d]=S.shadow.matrix,_++}i.directional[d]=T,d++}else if(S.isSpotLight){let T=t.get(S);T.position.setFromMatrixPosition(S.matrixWorld),T.color.copy(I).multiplyScalar(z),T.distance=Z,T.coneCos=Math.cos(S.angle),T.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),T.decay=S.decay,i.spot[x]=T;let V=S.shadow;if(S.map&&(i.spotLightMap[A]=S.map,A++,V.updateMatrices(S),S.castShadow&&R++),i.spotLightMatrix[x]=V.matrix,S.castShadow){let X=e.get(S);X.shadowIntensity=V.intensity,X.shadowBias=V.bias,X.shadowNormalBias=V.normalBias,X.shadowRadius=V.radius,X.shadowMapSize=V.mapSize,i.spotShadow[x]=X,i.spotShadowMap[x]=U,v++}x++}else if(S.isRectAreaLight){let T=t.get(S);T.color.copy(I).multiplyScalar(z),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),i.rectArea[g]=T,g++}else if(S.isPointLight){let T=t.get(S);if(T.color.copy(S.color).multiplyScalar(S.intensity),T.distance=S.distance,T.decay=S.decay,S.castShadow){let V=S.shadow,X=e.get(S);X.shadowIntensity=V.intensity,X.shadowBias=V.bias,X.shadowNormalBias=V.normalBias,X.shadowRadius=V.radius,X.shadowMapSize=V.mapSize,X.shadowCameraNear=V.camera.near,X.shadowCameraFar=V.camera.far,i.pointShadow[m]=X,i.pointShadowMap[m]=U,i.pointShadowMatrix[m]=S.shadow.matrix,y++}i.point[m]=T,m++}else if(S.isHemisphereLight){let T=t.get(S);T.skyColor.copy(S.color).multiplyScalar(z),T.groundColor.copy(S.groundColor).multiplyScalar(z),i.hemi[p]=T,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Nt.LTC_FLOAT_1,i.rectAreaLTC2=Nt.LTC_FLOAT_2):(i.rectAreaLTC1=Nt.LTC_HALF_1,i.rectAreaLTC2=Nt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=c;let D=i.hash;(D.directionalLength!==d||D.pointLength!==m||D.spotLength!==x||D.rectAreaLength!==g||D.hemiLength!==p||D.numDirectionalShadows!==_||D.numPointShadows!==y||D.numSpotShadows!==v||D.numSpotMaps!==A||D.numLightProbes!==C)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=v+A-R,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=C,D.directionalLength=d,D.pointLength=m,D.spotLength=x,D.rectAreaLength=g,D.hemiLength=p,D.numDirectionalShadows=_,D.numPointShadows=y,D.numSpotShadows=v,D.numSpotMaps=A,D.numLightProbes=C,i.version=Rx++)}function l(u,h){let f=0,c=0,d=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,_=u.length;p<_;p++){let y=u[p];if(y.isDirectionalLight){let v=i.directional[f];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),f++}else if(y.isSpotLight){let v=i.spot[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),d++}else if(y.isRectAreaLight){let v=i.rectArea[m];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){let v=i.point[c];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),c++}else if(y.isHemisphereLight){let v=i.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:i}}function Pu(n){let t=new Cx(n),e=[],i=[];function s(h){u.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Px(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Pu(n),t.set(s,[a])):r>=o.length?(a=new Pu(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var ec=class extends Mi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ep,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},nc=class extends Mi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Ix=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dx=`uniform sampler2D shadow_pass;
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
}`;function Lx(n,t,e){let i=new hr,s=new Ct,r=new Ct,o=new Te,a=new ec({depthPacking:Sp}),l=new nc,u={},h=e.maxTextureSize,f={[bi]:cn,[cn]:bi,[Ln]:Ln},c=new On({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:Ix,fragmentShader:Dx}),d=c.clone();d.defines.HORIZONTAL_PASS=1;let m=new Be;m.setAttribute("position",new Ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new pe(m,c),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$u;let p=this.type;this.render=function(R,C,D){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||R.length===0)return;let w=n.getRenderTarget(),M=n.getActiveCubeFace(),S=n.getActiveMipmapLevel(),I=n.state;I.setBlending(yi),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let z=p!==Yn&&this.type===Yn,Z=p===Yn&&this.type!==Yn;for(let U=0,T=R.length;U<T;U++){let V=R[U],X=V.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let K=X.getFrameExtents();if(s.multiply(K),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,X.mapSize.y=r.y)),X.map===null||z===!0||Z===!0){let st=this.type!==Yn?{minFilter:Tn,magFilter:Tn}:{};X.map!==null&&X.map.dispose(),X.map=new Qn(s.x,s.y,st),X.map.texture.name=V.name+".shadowMap",X.camera.updateProjectionMatrix()}n.setRenderTarget(X.map),n.clear();let ut=X.getViewportCount();for(let st=0;st<ut;st++){let et=X.getViewport(st);o.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),I.viewport(o),X.updateMatrices(V,st),i=X.getFrustum(),v(C,D,X.camera,V,this.type)}X.isPointLightShadow!==!0&&this.type===Yn&&_(X,D),X.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(w,M,S)};function _(R,C){let D=t.update(x);c.defines.VSM_SAMPLES!==R.blurSamples&&(c.defines.VSM_SAMPLES=R.blurSamples,d.defines.VSM_SAMPLES=R.blurSamples,c.needsUpdate=!0,d.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Qn(s.x,s.y)),c.uniforms.shadow_pass.value=R.map.texture,c.uniforms.resolution.value=R.mapSize,c.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(C,null,D,c,x,null),d.uniforms.shadow_pass.value=R.mapPass.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(C,null,D,d,x,null)}function y(R,C,D,w){let M=null,S=D.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(S!==void 0)M=S;else if(M=D.isPointLight===!0?l:a,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let I=M.uuid,z=C.uuid,Z=u[I];Z===void 0&&(Z={},u[I]=Z);let U=Z[z];U===void 0&&(U=M.clone(),Z[z]=U,C.addEventListener("dispose",A)),M=U}if(M.visible=C.visible,M.wireframe=C.wireframe,w===Yn?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:f[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,D.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let I=n.properties.get(M);I.light=D}return M}function v(R,C,D,w,M){if(R.visible===!1)return;if(R.layers.test(C.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&M===Yn)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,R.matrixWorld);let z=t.update(R),Z=R.material;if(Array.isArray(Z)){let U=z.groups;for(let T=0,V=U.length;T<V;T++){let X=U[T],K=Z[X.materialIndex];if(K&&K.visible){let ut=y(R,K,w,M);R.onBeforeShadow(n,R,C,D,z,ut,X),n.renderBufferDirect(D,null,z,ut,R,X),R.onAfterShadow(n,R,C,D,z,ut,X)}}}else if(Z.visible){let U=y(R,Z,w,M);R.onBeforeShadow(n,R,C,D,z,U,null),n.renderBufferDirect(D,null,z,U,R,null),R.onAfterShadow(n,R,C,D,z,U,null)}}let I=R.children;for(let z=0,Z=I.length;z<Z;z++)v(I[z],C,D,w,M)}function A(R){R.target.removeEventListener("dispose",A);for(let D in u){let w=u[D],M=R.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}var zx={[al]:ll,[cl]:dl,[hl]:fl,[As]:ul,[ll]:al,[dl]:cl,[fl]:hl,[ul]:As};function Nx(n,t){function e(){let G=!1,rt=new Te,ot=null,j=new Te(0,0,0,0);return{setMask:function(dt){ot!==dt&&!G&&(n.colorMask(dt,dt,dt,dt),ot=dt)},setLocked:function(dt){G=dt},setClear:function(dt,yt,It,Ut,Yt){Yt===!0&&(dt*=Ut,yt*=Ut,It*=Ut),rt.set(dt,yt,It,Ut),j.equals(rt)===!1&&(n.clearColor(dt,yt,It,Ut),j.copy(rt))},reset:function(){G=!1,ot=null,j.set(-1,0,0,0)}}}function i(){let G=!1,rt=!1,ot=null,j=null,dt=null;return{setReversed:function(yt){if(rt!==yt){let It=t.get("EXT_clip_control");rt?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT);let Ut=dt;dt=null,this.setClear(Ut)}rt=yt},getReversed:function(){return rt},setTest:function(yt){yt?tt(n.DEPTH_TEST):bt(n.DEPTH_TEST)},setMask:function(yt){ot!==yt&&!G&&(n.depthMask(yt),ot=yt)},setFunc:function(yt){if(rt&&(yt=zx[yt]),j!==yt){switch(yt){case al:n.depthFunc(n.NEVER);break;case ll:n.depthFunc(n.ALWAYS);break;case cl:n.depthFunc(n.LESS);break;case As:n.depthFunc(n.LEQUAL);break;case hl:n.depthFunc(n.EQUAL);break;case ul:n.depthFunc(n.GEQUAL);break;case dl:n.depthFunc(n.GREATER);break;case fl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}j=yt}},setLocked:function(yt){G=yt},setClear:function(yt){dt!==yt&&(rt&&(yt=1-yt),n.clearDepth(yt),dt=yt)},reset:function(){G=!1,ot=null,j=null,dt=null,rt=!1}}}function s(){let G=!1,rt=null,ot=null,j=null,dt=null,yt=null,It=null,Ut=null,Yt=null;return{setTest:function(Ft){G||(Ft?tt(n.STENCIL_TEST):bt(n.STENCIL_TEST))},setMask:function(Ft){rt!==Ft&&!G&&(n.stencilMask(Ft),rt=Ft)},setFunc:function(Ft,ee,xe){(ot!==Ft||j!==ee||dt!==xe)&&(n.stencilFunc(Ft,ee,xe),ot=Ft,j=ee,dt=xe)},setOp:function(Ft,ee,xe){(yt!==Ft||It!==ee||Ut!==xe)&&(n.stencilOp(Ft,ee,xe),yt=Ft,It=ee,Ut=xe)},setLocked:function(Ft){G=Ft},setClear:function(Ft){Yt!==Ft&&(n.clearStencil(Ft),Yt=Ft)},reset:function(){G=!1,rt=null,ot=null,j=null,dt=null,yt=null,It=null,Ut=null,Yt=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,u=new WeakMap,h={},f={},c=new WeakMap,d=[],m=null,x=!1,g=null,p=null,_=null,y=null,v=null,A=null,R=null,C=new te(0,0,0),D=0,w=!1,M=null,S=null,I=null,z=null,Z=null,U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),T=!1,V=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(X)[1]),T=V>=1):X.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),T=V>=2);let K=null,ut={},st=n.getParameter(n.SCISSOR_BOX),et=n.getParameter(n.VIEWPORT),vt=new Te().fromArray(st),F=new Te().fromArray(et);function J(G,rt,ot,j){let dt=new Uint8Array(4),yt=n.createTexture();n.bindTexture(G,yt),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let It=0;It<ot;It++)G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?n.texImage3D(rt,0,n.RGBA,1,1,j,0,n.RGBA,n.UNSIGNED_BYTE,dt):n.texImage2D(rt+It,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,dt);return yt}let it={};it[n.TEXTURE_2D]=J(n.TEXTURE_2D,n.TEXTURE_2D,1),it[n.TEXTURE_CUBE_MAP]=J(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),it[n.TEXTURE_2D_ARRAY]=J(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),it[n.TEXTURE_3D]=J(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),tt(n.DEPTH_TEST),o.setFunc(As),mt(!1),Rt(Ih),tt(n.CULL_FACE),N(yi);function tt(G){h[G]!==!0&&(n.enable(G),h[G]=!0)}function bt(G){h[G]!==!1&&(n.disable(G),h[G]=!1)}function Y(G,rt){return f[G]!==rt?(n.bindFramebuffer(G,rt),f[G]=rt,G===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=rt),G===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=rt),!0):!1}function Q(G,rt){let ot=d,j=!1;if(G){ot=c.get(rt),ot===void 0&&(ot=[],c.set(rt,ot));let dt=G.textures;if(ot.length!==dt.length||ot[0]!==n.COLOR_ATTACHMENT0){for(let yt=0,It=dt.length;yt<It;yt++)ot[yt]=n.COLOR_ATTACHMENT0+yt;ot.length=dt.length,j=!0}}else ot[0]!==n.BACK&&(ot[0]=n.BACK,j=!0);j&&n.drawBuffers(ot)}function at(G){return m!==G?(n.useProgram(G),m=G,!0):!1}let W={[zi]:n.FUNC_ADD,[Kf]:n.FUNC_SUBTRACT,[qf]:n.FUNC_REVERSE_SUBTRACT};W[Jf]=n.MIN,W[Qf]=n.MAX;let q={[tp]:n.ZERO,[ep]:n.ONE,[np]:n.SRC_COLOR,[rl]:n.SRC_ALPHA,[lp]:n.SRC_ALPHA_SATURATE,[op]:n.DST_COLOR,[sp]:n.DST_ALPHA,[ip]:n.ONE_MINUS_SRC_COLOR,[ol]:n.ONE_MINUS_SRC_ALPHA,[ap]:n.ONE_MINUS_DST_COLOR,[rp]:n.ONE_MINUS_DST_ALPHA,[cp]:n.CONSTANT_COLOR,[hp]:n.ONE_MINUS_CONSTANT_COLOR,[up]:n.CONSTANT_ALPHA,[dp]:n.ONE_MINUS_CONSTANT_ALPHA};function N(G,rt,ot,j,dt,yt,It,Ut,Yt,Ft){if(G===yi){x===!0&&(bt(n.BLEND),x=!1);return}if(x===!1&&(tt(n.BLEND),x=!0),G!==Zf){if(G!==g||Ft!==w){if((p!==zi||v!==zi)&&(n.blendEquation(n.FUNC_ADD),p=zi,v=zi),Ft)switch(G){case Ms:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Dh:n.blendFunc(n.ONE,n.ONE);break;case Lh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case zh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Ms:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Dh:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Lh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case zh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}_=null,y=null,A=null,R=null,C.set(0,0,0),D=0,g=G,w=Ft}return}dt=dt||rt,yt=yt||ot,It=It||j,(rt!==p||dt!==v)&&(n.blendEquationSeparate(W[rt],W[dt]),p=rt,v=dt),(ot!==_||j!==y||yt!==A||It!==R)&&(n.blendFuncSeparate(q[ot],q[j],q[yt],q[It]),_=ot,y=j,A=yt,R=It),(Ut.equals(C)===!1||Yt!==D)&&(n.blendColor(Ut.r,Ut.g,Ut.b,Yt),C.copy(Ut),D=Yt),g=G,w=!1}function xt(G,rt){G.side===Ln?bt(n.CULL_FACE):tt(n.CULL_FACE);let ot=G.side===cn;rt&&(ot=!ot),mt(ot),G.blending===Ms&&G.transparent===!1?N(yi):N(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let j=G.stencilWrite;a.setTest(j),j&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Tt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?tt(n.SAMPLE_ALPHA_TO_COVERAGE):bt(n.SAMPLE_ALPHA_TO_COVERAGE)}function mt(G){M!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),M=G)}function Rt(G){G!==Xf?(tt(n.CULL_FACE),G!==S&&(G===Ih?n.cullFace(n.BACK):G===Yf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):bt(n.CULL_FACE),S=G}function wt(G){G!==I&&(T&&n.lineWidth(G),I=G)}function Tt(G,rt,ot){G?(tt(n.POLYGON_OFFSET_FILL),(z!==rt||Z!==ot)&&(n.polygonOffset(rt,ot),z=rt,Z=ot)):bt(n.POLYGON_OFFSET_FILL)}function kt(G){G?tt(n.SCISSOR_TEST):bt(n.SCISSOR_TEST)}function B(G){G===void 0&&(G=n.TEXTURE0+U-1),K!==G&&(n.activeTexture(G),K=G)}function k(G,rt,ot){ot===void 0&&(K===null?ot=n.TEXTURE0+U-1:ot=K);let j=ut[ot];j===void 0&&(j={type:void 0,texture:void 0},ut[ot]=j),(j.type!==G||j.texture!==rt)&&(K!==ot&&(n.activeTexture(ot),K=ot),n.bindTexture(G,rt||it[G]),j.type=G,j.texture=rt)}function ct(){let G=ut[K];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function _t(){try{n.compressedTexImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function St(){try{n.compressedTexImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function At(){try{n.texSubImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ot(){try{n.texSubImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Lt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Pt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function $t(){try{n.texStorage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function $(){try{n.texStorage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function b(){try{n.texImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function E(){try{n.texImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function P(G){vt.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),vt.copy(G))}function L(G){F.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),F.copy(G))}function H(G,rt){let ot=u.get(rt);ot===void 0&&(ot=new WeakMap,u.set(rt,ot));let j=ot.get(G);j===void 0&&(j=n.getUniformBlockIndex(rt,G.name),ot.set(G,j))}function lt(G,rt){let j=u.get(rt).get(G);l.get(rt)!==j&&(n.uniformBlockBinding(rt,j,G.__bindingPointIndex),l.set(rt,j))}function ht(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},K=null,ut={},f={},c=new WeakMap,d=[],m=null,x=!1,g=null,p=null,_=null,y=null,v=null,A=null,R=null,C=new te(0,0,0),D=0,w=!1,M=null,S=null,I=null,z=null,Z=null,vt.set(0,0,n.canvas.width,n.canvas.height),F.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:tt,disable:bt,bindFramebuffer:Y,drawBuffers:Q,useProgram:at,setBlending:N,setMaterial:xt,setFlipSided:mt,setCullFace:Rt,setLineWidth:wt,setPolygonOffset:Tt,setScissorTest:kt,activeTexture:B,bindTexture:k,unbindTexture:ct,compressedTexImage2D:_t,compressedTexImage3D:St,texImage2D:b,texImage3D:E,updateUBOMapping:H,uniformBlockBinding:lt,texStorage2D:$t,texStorage3D:$,texSubImage2D:At,texSubImage3D:Ot,compressedTexSubImage2D:Lt,compressedTexSubImage3D:Pt,scissor:P,viewport:L,reset:ht}}function Iu(n,t,e,i){let s=Ox(i);switch(e){case qu:return n*t;case Qu:return n*t;case td:return n*t*2;case ed:return n*t/s.components*s.byteLength;case Ic:return n*t/s.components*s.byteLength;case nd:return n*t*2/s.components*s.byteLength;case Dc:return n*t*2/s.components*s.byteLength;case Ju:return n*t*3/s.components*s.byteLength;case wn:return n*t*4/s.components*s.byteLength;case Lc:return n*t*4/s.components*s.byteLength;case fo:case po:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case mo:case go:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case yl:case _l:return Math.max(n,16)*Math.max(t,8)/4;case xl:case vl:return Math.max(n,8)*Math.max(t,8)/2;case bl:case Ml:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case El:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Sl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case wl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Tl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Al:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case kl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Pl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Il:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Ll:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case zl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Nl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Ol:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case xo:case Ul:case Fl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case id:case Bl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Hl:case Vl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ox(n){switch(n){case qn:case ju:return{byteLength:1,components:1};case ar:case Zu:case xr:return{byteLength:2,components:1};case Cc:case Pc:return{byteLength:2,components:4};case Fi:case kc:case jn:return{byteLength:4,components:1};case Ku:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Ux(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Ct,h=new WeakMap,f,c=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(B,k){return d?new OffscreenCanvas(B,k):_o("canvas")}function x(B,k,ct){let _t=1,St=kt(B);if((St.width>ct||St.height>ct)&&(_t=ct/Math.max(St.width,St.height)),_t<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let At=Math.floor(_t*St.width),Ot=Math.floor(_t*St.height);f===void 0&&(f=m(At,Ot));let Lt=k?m(At,Ot):f;return Lt.width=At,Lt.height=Ot,Lt.getContext("2d").drawImage(B,0,0,At,Ot),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+St.width+"x"+St.height+") to ("+At+"x"+Ot+")."),Lt}else return"data"in B&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+St.width+"x"+St.height+")."),B;return B}function g(B){return B.generateMipmaps}function p(B){n.generateMipmap(B)}function _(B){return B.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?n.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(B,k,ct,_t,St=!1){if(B!==null){if(n[B]!==void 0)return n[B];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let At=k;if(k===n.RED&&(ct===n.FLOAT&&(At=n.R32F),ct===n.HALF_FLOAT&&(At=n.R16F),ct===n.UNSIGNED_BYTE&&(At=n.R8)),k===n.RED_INTEGER&&(ct===n.UNSIGNED_BYTE&&(At=n.R8UI),ct===n.UNSIGNED_SHORT&&(At=n.R16UI),ct===n.UNSIGNED_INT&&(At=n.R32UI),ct===n.BYTE&&(At=n.R8I),ct===n.SHORT&&(At=n.R16I),ct===n.INT&&(At=n.R32I)),k===n.RG&&(ct===n.FLOAT&&(At=n.RG32F),ct===n.HALF_FLOAT&&(At=n.RG16F),ct===n.UNSIGNED_BYTE&&(At=n.RG8)),k===n.RG_INTEGER&&(ct===n.UNSIGNED_BYTE&&(At=n.RG8UI),ct===n.UNSIGNED_SHORT&&(At=n.RG16UI),ct===n.UNSIGNED_INT&&(At=n.RG32UI),ct===n.BYTE&&(At=n.RG8I),ct===n.SHORT&&(At=n.RG16I),ct===n.INT&&(At=n.RG32I)),k===n.RGB_INTEGER&&(ct===n.UNSIGNED_BYTE&&(At=n.RGB8UI),ct===n.UNSIGNED_SHORT&&(At=n.RGB16UI),ct===n.UNSIGNED_INT&&(At=n.RGB32UI),ct===n.BYTE&&(At=n.RGB8I),ct===n.SHORT&&(At=n.RGB16I),ct===n.INT&&(At=n.RGB32I)),k===n.RGBA_INTEGER&&(ct===n.UNSIGNED_BYTE&&(At=n.RGBA8UI),ct===n.UNSIGNED_SHORT&&(At=n.RGBA16UI),ct===n.UNSIGNED_INT&&(At=n.RGBA32UI),ct===n.BYTE&&(At=n.RGBA8I),ct===n.SHORT&&(At=n.RGBA16I),ct===n.INT&&(At=n.RGBA32I)),k===n.RGB&&ct===n.UNSIGNED_INT_5_9_9_9_REV&&(At=n.RGB9_E5),k===n.RGBA){let Ot=St?Go:ie.getTransfer(_t);ct===n.FLOAT&&(At=n.RGBA32F),ct===n.HALF_FLOAT&&(At=n.RGBA16F),ct===n.UNSIGNED_BYTE&&(At=Ot===fe?n.SRGB8_ALPHA8:n.RGBA8),ct===n.UNSIGNED_SHORT_4_4_4_4&&(At=n.RGBA4),ct===n.UNSIGNED_SHORT_5_5_5_1&&(At=n.RGB5_A1)}return(At===n.R16F||At===n.R32F||At===n.RG16F||At===n.RG32F||At===n.RGBA16F||At===n.RGBA32F)&&t.get("EXT_color_buffer_float"),At}function v(B,k){let ct;return B?k===null||k===Fi||k===Ps?ct=n.DEPTH24_STENCIL8:k===jn?ct=n.DEPTH32F_STENCIL8:k===ar&&(ct=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):k===null||k===Fi||k===Ps?ct=n.DEPTH_COMPONENT24:k===jn?ct=n.DEPTH_COMPONENT32F:k===ar&&(ct=n.DEPTH_COMPONENT16),ct}function A(B,k){return g(B)===!0||B.isFramebufferTexture&&B.minFilter!==Tn&&B.minFilter!==zn?Math.log2(Math.max(k.width,k.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?k.mipmaps.length:1}function R(B){let k=B.target;k.removeEventListener("dispose",R),D(k),k.isVideoTexture&&h.delete(k)}function C(B){let k=B.target;k.removeEventListener("dispose",C),M(k)}function D(B){let k=i.get(B);if(k.__webglInit===void 0)return;let ct=B.source,_t=c.get(ct);if(_t){let St=_t[k.__cacheKey];St.usedTimes--,St.usedTimes===0&&w(B),Object.keys(_t).length===0&&c.delete(ct)}i.remove(B)}function w(B){let k=i.get(B);n.deleteTexture(k.__webglTexture);let ct=B.source,_t=c.get(ct);delete _t[k.__cacheKey],o.memory.textures--}function M(B){let k=i.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),i.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let _t=0;_t<6;_t++){if(Array.isArray(k.__webglFramebuffer[_t]))for(let St=0;St<k.__webglFramebuffer[_t].length;St++)n.deleteFramebuffer(k.__webglFramebuffer[_t][St]);else n.deleteFramebuffer(k.__webglFramebuffer[_t]);k.__webglDepthbuffer&&n.deleteRenderbuffer(k.__webglDepthbuffer[_t])}else{if(Array.isArray(k.__webglFramebuffer))for(let _t=0;_t<k.__webglFramebuffer.length;_t++)n.deleteFramebuffer(k.__webglFramebuffer[_t]);else n.deleteFramebuffer(k.__webglFramebuffer);if(k.__webglDepthbuffer&&n.deleteRenderbuffer(k.__webglDepthbuffer),k.__webglMultisampledFramebuffer&&n.deleteFramebuffer(k.__webglMultisampledFramebuffer),k.__webglColorRenderbuffer)for(let _t=0;_t<k.__webglColorRenderbuffer.length;_t++)k.__webglColorRenderbuffer[_t]&&n.deleteRenderbuffer(k.__webglColorRenderbuffer[_t]);k.__webglDepthRenderbuffer&&n.deleteRenderbuffer(k.__webglDepthRenderbuffer)}let ct=B.textures;for(let _t=0,St=ct.length;_t<St;_t++){let At=i.get(ct[_t]);At.__webglTexture&&(n.deleteTexture(At.__webglTexture),o.memory.textures--),i.remove(ct[_t])}i.remove(B)}let S=0;function I(){S=0}function z(){let B=S;return B>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+s.maxTextures),S+=1,B}function Z(B){let k=[];return k.push(B.wrapS),k.push(B.wrapT),k.push(B.wrapR||0),k.push(B.magFilter),k.push(B.minFilter),k.push(B.anisotropy),k.push(B.internalFormat),k.push(B.format),k.push(B.type),k.push(B.generateMipmaps),k.push(B.premultiplyAlpha),k.push(B.flipY),k.push(B.unpackAlignment),k.push(B.colorSpace),k.join()}function U(B,k){let ct=i.get(B);if(B.isVideoTexture&&wt(B),B.isRenderTargetTexture===!1&&B.version>0&&ct.__version!==B.version){let _t=B.image;if(_t===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(_t.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{F(ct,B,k);return}}e.bindTexture(n.TEXTURE_2D,ct.__webglTexture,n.TEXTURE0+k)}function T(B,k){let ct=i.get(B);if(B.version>0&&ct.__version!==B.version){F(ct,B,k);return}e.bindTexture(n.TEXTURE_2D_ARRAY,ct.__webglTexture,n.TEXTURE0+k)}function V(B,k){let ct=i.get(B);if(B.version>0&&ct.__version!==B.version){F(ct,B,k);return}e.bindTexture(n.TEXTURE_3D,ct.__webglTexture,n.TEXTURE0+k)}function X(B,k){let ct=i.get(B);if(B.version>0&&ct.__version!==B.version){J(ct,B,k);return}e.bindTexture(n.TEXTURE_CUBE_MAP,ct.__webglTexture,n.TEXTURE0+k)}let K={[Cs]:n.REPEAT,[Oi]:n.CLAMP_TO_EDGE,[gl]:n.MIRRORED_REPEAT},ut={[Tn]:n.NEAREST,[Mp]:n.NEAREST_MIPMAP_NEAREST,[Nr]:n.NEAREST_MIPMAP_LINEAR,[zn]:n.LINEAR,[wa]:n.LINEAR_MIPMAP_NEAREST,[Ui]:n.LINEAR_MIPMAP_LINEAR},st={[Tp]:n.NEVER,[Ip]:n.ALWAYS,[Ap]:n.LESS,[rd]:n.LEQUAL,[Rp]:n.EQUAL,[Pp]:n.GEQUAL,[kp]:n.GREATER,[Cp]:n.NOTEQUAL};function et(B,k){if(k.type===jn&&t.has("OES_texture_float_linear")===!1&&(k.magFilter===zn||k.magFilter===wa||k.magFilter===Nr||k.magFilter===Ui||k.minFilter===zn||k.minFilter===wa||k.minFilter===Nr||k.minFilter===Ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(B,n.TEXTURE_WRAP_S,K[k.wrapS]),n.texParameteri(B,n.TEXTURE_WRAP_T,K[k.wrapT]),(B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY)&&n.texParameteri(B,n.TEXTURE_WRAP_R,K[k.wrapR]),n.texParameteri(B,n.TEXTURE_MAG_FILTER,ut[k.magFilter]),n.texParameteri(B,n.TEXTURE_MIN_FILTER,ut[k.minFilter]),k.compareFunction&&(n.texParameteri(B,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(B,n.TEXTURE_COMPARE_FUNC,st[k.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(k.magFilter===Tn||k.minFilter!==Nr&&k.minFilter!==Ui||k.type===jn&&t.has("OES_texture_float_linear")===!1)return;if(k.anisotropy>1||i.get(k).__currentAnisotropy){let ct=t.get("EXT_texture_filter_anisotropic");n.texParameterf(B,ct.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(k.anisotropy,s.getMaxAnisotropy())),i.get(k).__currentAnisotropy=k.anisotropy}}}function vt(B,k){let ct=!1;B.__webglInit===void 0&&(B.__webglInit=!0,k.addEventListener("dispose",R));let _t=k.source,St=c.get(_t);St===void 0&&(St={},c.set(_t,St));let At=Z(k);if(At!==B.__cacheKey){St[At]===void 0&&(St[At]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,ct=!0),St[At].usedTimes++;let Ot=St[B.__cacheKey];Ot!==void 0&&(St[B.__cacheKey].usedTimes--,Ot.usedTimes===0&&w(k)),B.__cacheKey=At,B.__webglTexture=St[At].texture}return ct}function F(B,k,ct){let _t=n.TEXTURE_2D;(k.isDataArrayTexture||k.isCompressedArrayTexture)&&(_t=n.TEXTURE_2D_ARRAY),k.isData3DTexture&&(_t=n.TEXTURE_3D);let St=vt(B,k),At=k.source;e.bindTexture(_t,B.__webglTexture,n.TEXTURE0+ct);let Ot=i.get(At);if(At.version!==Ot.__version||St===!0){e.activeTexture(n.TEXTURE0+ct);let Lt=ie.getPrimaries(ie.workingColorSpace),Pt=k.colorSpace===gi?null:ie.getPrimaries(k.colorSpace),$t=k.colorSpace===gi||Lt===Pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,k.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,k.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t);let $=x(k.image,!1,s.maxTextureSize);$=Tt(k,$);let b=r.convert(k.format,k.colorSpace),E=r.convert(k.type),P=y(k.internalFormat,b,E,k.colorSpace,k.isVideoTexture);et(_t,k);let L,H=k.mipmaps,lt=k.isVideoTexture!==!0,ht=Ot.__version===void 0||St===!0,G=At.dataReady,rt=A(k,$);if(k.isDepthTexture)P=v(k.format===Is,k.type),ht&&(lt?e.texStorage2D(n.TEXTURE_2D,1,P,$.width,$.height):e.texImage2D(n.TEXTURE_2D,0,P,$.width,$.height,0,b,E,null));else if(k.isDataTexture)if(H.length>0){lt&&ht&&e.texStorage2D(n.TEXTURE_2D,rt,P,H[0].width,H[0].height);for(let ot=0,j=H.length;ot<j;ot++)L=H[ot],lt?G&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,L.width,L.height,b,E,L.data):e.texImage2D(n.TEXTURE_2D,ot,P,L.width,L.height,0,b,E,L.data);k.generateMipmaps=!1}else lt?(ht&&e.texStorage2D(n.TEXTURE_2D,rt,P,$.width,$.height),G&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,$.width,$.height,b,E,$.data)):e.texImage2D(n.TEXTURE_2D,0,P,$.width,$.height,0,b,E,$.data);else if(k.isCompressedTexture)if(k.isCompressedArrayTexture){lt&&ht&&e.texStorage3D(n.TEXTURE_2D_ARRAY,rt,P,H[0].width,H[0].height,$.depth);for(let ot=0,j=H.length;ot<j;ot++)if(L=H[ot],k.format!==wn)if(b!==null)if(lt){if(G)if(k.layerUpdates.size>0){let dt=Iu(L.width,L.height,k.format,k.type);for(let yt of k.layerUpdates){let It=L.data.subarray(yt*dt/L.data.BYTES_PER_ELEMENT,(yt+1)*dt/L.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,yt,L.width,L.height,1,b,It)}k.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,0,L.width,L.height,$.depth,b,L.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ot,P,L.width,L.height,$.depth,0,L.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?G&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,0,L.width,L.height,$.depth,b,E,L.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ot,P,L.width,L.height,$.depth,0,b,E,L.data)}else{lt&&ht&&e.texStorage2D(n.TEXTURE_2D,rt,P,H[0].width,H[0].height);for(let ot=0,j=H.length;ot<j;ot++)L=H[ot],k.format!==wn?b!==null?lt?G&&e.compressedTexSubImage2D(n.TEXTURE_2D,ot,0,0,L.width,L.height,b,L.data):e.compressedTexImage2D(n.TEXTURE_2D,ot,P,L.width,L.height,0,L.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?G&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,L.width,L.height,b,E,L.data):e.texImage2D(n.TEXTURE_2D,ot,P,L.width,L.height,0,b,E,L.data)}else if(k.isDataArrayTexture)if(lt){if(ht&&e.texStorage3D(n.TEXTURE_2D_ARRAY,rt,P,$.width,$.height,$.depth),G)if(k.layerUpdates.size>0){let ot=Iu($.width,$.height,k.format,k.type);for(let j of k.layerUpdates){let dt=$.data.subarray(j*ot/$.data.BYTES_PER_ELEMENT,(j+1)*ot/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,j,$.width,$.height,1,b,E,dt)}k.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,b,E,$.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,P,$.width,$.height,$.depth,0,b,E,$.data);else if(k.isData3DTexture)lt?(ht&&e.texStorage3D(n.TEXTURE_3D,rt,P,$.width,$.height,$.depth),G&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,b,E,$.data)):e.texImage3D(n.TEXTURE_3D,0,P,$.width,$.height,$.depth,0,b,E,$.data);else if(k.isFramebufferTexture){if(ht)if(lt)e.texStorage2D(n.TEXTURE_2D,rt,P,$.width,$.height);else{let ot=$.width,j=$.height;for(let dt=0;dt<rt;dt++)e.texImage2D(n.TEXTURE_2D,dt,P,ot,j,0,b,E,null),ot>>=1,j>>=1}}else if(H.length>0){if(lt&&ht){let ot=kt(H[0]);e.texStorage2D(n.TEXTURE_2D,rt,P,ot.width,ot.height)}for(let ot=0,j=H.length;ot<j;ot++)L=H[ot],lt?G&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,b,E,L):e.texImage2D(n.TEXTURE_2D,ot,P,b,E,L);k.generateMipmaps=!1}else if(lt){if(ht){let ot=kt($);e.texStorage2D(n.TEXTURE_2D,rt,P,ot.width,ot.height)}G&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,b,E,$)}else e.texImage2D(n.TEXTURE_2D,0,P,b,E,$);g(k)&&p(_t),Ot.__version=At.version,k.onUpdate&&k.onUpdate(k)}B.__version=k.version}function J(B,k,ct){if(k.image.length!==6)return;let _t=vt(B,k),St=k.source;e.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+ct);let At=i.get(St);if(St.version!==At.__version||_t===!0){e.activeTexture(n.TEXTURE0+ct);let Ot=ie.getPrimaries(ie.workingColorSpace),Lt=k.colorSpace===gi?null:ie.getPrimaries(k.colorSpace),Pt=k.colorSpace===gi||Ot===Lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,k.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,k.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let $t=k.isCompressedTexture||k.image[0].isCompressedTexture,$=k.image[0]&&k.image[0].isDataTexture,b=[];for(let j=0;j<6;j++)!$t&&!$?b[j]=x(k.image[j],!0,s.maxCubemapSize):b[j]=$?k.image[j].image:k.image[j],b[j]=Tt(k,b[j]);let E=b[0],P=r.convert(k.format,k.colorSpace),L=r.convert(k.type),H=y(k.internalFormat,P,L,k.colorSpace),lt=k.isVideoTexture!==!0,ht=At.__version===void 0||_t===!0,G=St.dataReady,rt=A(k,E);et(n.TEXTURE_CUBE_MAP,k);let ot;if($t){lt&&ht&&e.texStorage2D(n.TEXTURE_CUBE_MAP,rt,H,E.width,E.height);for(let j=0;j<6;j++){ot=b[j].mipmaps;for(let dt=0;dt<ot.length;dt++){let yt=ot[dt];k.format!==wn?P!==null?lt?G&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,dt,0,0,yt.width,yt.height,P,yt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,dt,H,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):lt?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,dt,0,0,yt.width,yt.height,P,L,yt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,dt,H,yt.width,yt.height,0,P,L,yt.data)}}}else{if(ot=k.mipmaps,lt&&ht){ot.length>0&&rt++;let j=kt(b[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,rt,H,j.width,j.height)}for(let j=0;j<6;j++)if($){lt?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,b[j].width,b[j].height,P,L,b[j].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,H,b[j].width,b[j].height,0,P,L,b[j].data);for(let dt=0;dt<ot.length;dt++){let It=ot[dt].image[j].image;lt?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,dt+1,0,0,It.width,It.height,P,L,It.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,dt+1,H,It.width,It.height,0,P,L,It.data)}}else{lt?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,P,L,b[j]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,H,P,L,b[j]);for(let dt=0;dt<ot.length;dt++){let yt=ot[dt];lt?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,dt+1,0,0,P,L,yt.image[j]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,dt+1,H,P,L,yt.image[j])}}}g(k)&&p(n.TEXTURE_CUBE_MAP),At.__version=St.version,k.onUpdate&&k.onUpdate(k)}B.__version=k.version}function it(B,k,ct,_t,St,At){let Ot=r.convert(ct.format,ct.colorSpace),Lt=r.convert(ct.type),Pt=y(ct.internalFormat,Ot,Lt,ct.colorSpace),$t=i.get(k),$=i.get(ct);if($.__renderTarget=k,!$t.__hasExternalTextures){let b=Math.max(1,k.width>>At),E=Math.max(1,k.height>>At);St===n.TEXTURE_3D||St===n.TEXTURE_2D_ARRAY?e.texImage3D(St,At,Pt,b,E,k.depth,0,Ot,Lt,null):e.texImage2D(St,At,Pt,b,E,0,Ot,Lt,null)}e.bindFramebuffer(n.FRAMEBUFFER,B),Rt(k)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_t,St,$.__webglTexture,0,mt(k)):(St===n.TEXTURE_2D||St>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&St<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,_t,St,$.__webglTexture,At),e.bindFramebuffer(n.FRAMEBUFFER,null)}function tt(B,k,ct){if(n.bindRenderbuffer(n.RENDERBUFFER,B),k.depthBuffer){let _t=k.depthTexture,St=_t&&_t.isDepthTexture?_t.type:null,At=v(k.stencilBuffer,St),Ot=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Lt=mt(k);Rt(k)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Lt,At,k.width,k.height):ct?n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt,At,k.width,k.height):n.renderbufferStorage(n.RENDERBUFFER,At,k.width,k.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ot,n.RENDERBUFFER,B)}else{let _t=k.textures;for(let St=0;St<_t.length;St++){let At=_t[St],Ot=r.convert(At.format,At.colorSpace),Lt=r.convert(At.type),Pt=y(At.internalFormat,Ot,Lt,At.colorSpace),$t=mt(k);ct&&Rt(k)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,$t,Pt,k.width,k.height):Rt(k)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,$t,Pt,k.width,k.height):n.renderbufferStorage(n.RENDERBUFFER,Pt,k.width,k.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function bt(B,k){if(k&&k.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,B),!(k.depthTexture&&k.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let _t=i.get(k.depthTexture);_t.__renderTarget=k,(!_t.__webglTexture||k.depthTexture.image.width!==k.width||k.depthTexture.image.height!==k.height)&&(k.depthTexture.image.width=k.width,k.depthTexture.image.height=k.height,k.depthTexture.needsUpdate=!0),U(k.depthTexture,0);let St=_t.__webglTexture,At=mt(k);if(k.depthTexture.format===Es)Rt(k)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,St,0,At):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,St,0);else if(k.depthTexture.format===Is)Rt(k)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,St,0,At):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,St,0);else throw new Error("Unknown depthTexture format")}function Y(B){let k=i.get(B),ct=B.isWebGLCubeRenderTarget===!0;if(k.__boundDepthTexture!==B.depthTexture){let _t=B.depthTexture;if(k.__depthDisposeCallback&&k.__depthDisposeCallback(),_t){let St=()=>{delete k.__boundDepthTexture,delete k.__depthDisposeCallback,_t.removeEventListener("dispose",St)};_t.addEventListener("dispose",St),k.__depthDisposeCallback=St}k.__boundDepthTexture=_t}if(B.depthTexture&&!k.__autoAllocateDepthBuffer){if(ct)throw new Error("target.depthTexture not supported in Cube render targets");bt(k.__webglFramebuffer,B)}else if(ct){k.__webglDepthbuffer=[];for(let _t=0;_t<6;_t++)if(e.bindFramebuffer(n.FRAMEBUFFER,k.__webglFramebuffer[_t]),k.__webglDepthbuffer[_t]===void 0)k.__webglDepthbuffer[_t]=n.createRenderbuffer(),tt(k.__webglDepthbuffer[_t],B,!1);else{let St=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,At=k.__webglDepthbuffer[_t];n.bindRenderbuffer(n.RENDERBUFFER,At),n.framebufferRenderbuffer(n.FRAMEBUFFER,St,n.RENDERBUFFER,At)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,k.__webglFramebuffer),k.__webglDepthbuffer===void 0)k.__webglDepthbuffer=n.createRenderbuffer(),tt(k.__webglDepthbuffer,B,!1);else{let _t=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,St=k.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,St),n.framebufferRenderbuffer(n.FRAMEBUFFER,_t,n.RENDERBUFFER,St)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Q(B,k,ct){let _t=i.get(B);k!==void 0&&it(_t.__webglFramebuffer,B,B.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ct!==void 0&&Y(B)}function at(B){let k=B.texture,ct=i.get(B),_t=i.get(k);B.addEventListener("dispose",C);let St=B.textures,At=B.isWebGLCubeRenderTarget===!0,Ot=St.length>1;if(Ot||(_t.__webglTexture===void 0&&(_t.__webglTexture=n.createTexture()),_t.__version=k.version,o.memory.textures++),At){ct.__webglFramebuffer=[];for(let Lt=0;Lt<6;Lt++)if(k.mipmaps&&k.mipmaps.length>0){ct.__webglFramebuffer[Lt]=[];for(let Pt=0;Pt<k.mipmaps.length;Pt++)ct.__webglFramebuffer[Lt][Pt]=n.createFramebuffer()}else ct.__webglFramebuffer[Lt]=n.createFramebuffer()}else{if(k.mipmaps&&k.mipmaps.length>0){ct.__webglFramebuffer=[];for(let Lt=0;Lt<k.mipmaps.length;Lt++)ct.__webglFramebuffer[Lt]=n.createFramebuffer()}else ct.__webglFramebuffer=n.createFramebuffer();if(Ot)for(let Lt=0,Pt=St.length;Lt<Pt;Lt++){let $t=i.get(St[Lt]);$t.__webglTexture===void 0&&($t.__webglTexture=n.createTexture(),o.memory.textures++)}if(B.samples>0&&Rt(B)===!1){ct.__webglMultisampledFramebuffer=n.createFramebuffer(),ct.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,ct.__webglMultisampledFramebuffer);for(let Lt=0;Lt<St.length;Lt++){let Pt=St[Lt];ct.__webglColorRenderbuffer[Lt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ct.__webglColorRenderbuffer[Lt]);let $t=r.convert(Pt.format,Pt.colorSpace),$=r.convert(Pt.type),b=y(Pt.internalFormat,$t,$,Pt.colorSpace,B.isXRRenderTarget===!0),E=mt(B);n.renderbufferStorageMultisample(n.RENDERBUFFER,E,b,B.width,B.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.RENDERBUFFER,ct.__webglColorRenderbuffer[Lt])}n.bindRenderbuffer(n.RENDERBUFFER,null),B.depthBuffer&&(ct.__webglDepthRenderbuffer=n.createRenderbuffer(),tt(ct.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(At){e.bindTexture(n.TEXTURE_CUBE_MAP,_t.__webglTexture),et(n.TEXTURE_CUBE_MAP,k);for(let Lt=0;Lt<6;Lt++)if(k.mipmaps&&k.mipmaps.length>0)for(let Pt=0;Pt<k.mipmaps.length;Pt++)it(ct.__webglFramebuffer[Lt][Pt],B,k,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Pt);else it(ct.__webglFramebuffer[Lt],B,k,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0);g(k)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ot){for(let Lt=0,Pt=St.length;Lt<Pt;Lt++){let $t=St[Lt],$=i.get($t);e.bindTexture(n.TEXTURE_2D,$.__webglTexture),et(n.TEXTURE_2D,$t),it(ct.__webglFramebuffer,B,$t,n.COLOR_ATTACHMENT0+Lt,n.TEXTURE_2D,0),g($t)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let Lt=n.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(Lt=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Lt,_t.__webglTexture),et(Lt,k),k.mipmaps&&k.mipmaps.length>0)for(let Pt=0;Pt<k.mipmaps.length;Pt++)it(ct.__webglFramebuffer[Pt],B,k,n.COLOR_ATTACHMENT0,Lt,Pt);else it(ct.__webglFramebuffer,B,k,n.COLOR_ATTACHMENT0,Lt,0);g(k)&&p(Lt),e.unbindTexture()}B.depthBuffer&&Y(B)}function W(B){let k=B.textures;for(let ct=0,_t=k.length;ct<_t;ct++){let St=k[ct];if(g(St)){let At=_(B),Ot=i.get(St).__webglTexture;e.bindTexture(At,Ot),p(At),e.unbindTexture()}}}let q=[],N=[];function xt(B){if(B.samples>0){if(Rt(B)===!1){let k=B.textures,ct=B.width,_t=B.height,St=n.COLOR_BUFFER_BIT,At=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ot=i.get(B),Lt=k.length>1;if(Lt)for(let Pt=0;Pt<k.length;Pt++)e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let Pt=0;Pt<k.length;Pt++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(St|=n.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(St|=n.STENCIL_BUFFER_BIT)),Lt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ot.__webglColorRenderbuffer[Pt]);let $t=i.get(k[Pt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,$t,0)}n.blitFramebuffer(0,0,ct,_t,0,0,ct,_t,St,n.NEAREST),l===!0&&(q.length=0,N.length=0,q.push(n.COLOR_ATTACHMENT0+Pt),B.depthBuffer&&B.resolveDepthBuffer===!1&&(q.push(At),N.push(At),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,N)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,q))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Lt)for(let Pt=0;Pt<k.length;Pt++){e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.RENDERBUFFER,Ot.__webglColorRenderbuffer[Pt]);let $t=i.get(k[Pt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.TEXTURE_2D,$t,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&l){let k=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[k])}}}function mt(B){return Math.min(s.maxSamples,B.samples)}function Rt(B){let k=i.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&k.__useRenderToTexture!==!1}function wt(B){let k=o.render.frame;h.get(B)!==k&&(h.set(B,k),B.update())}function Tt(B,k){let ct=B.colorSpace,_t=B.format,St=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||ct!==Hs&&ct!==gi&&(ie.getTransfer(ct)===fe?(_t!==wn||St!==qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ct)),k}function kt(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(u.width=B.naturalWidth||B.width,u.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(u.width=B.displayWidth,u.height=B.displayHeight):(u.width=B.width,u.height=B.height),u}this.allocateTextureUnit=z,this.resetTextureUnits=I,this.setTexture2D=U,this.setTexture2DArray=T,this.setTexture3D=V,this.setTextureCube=X,this.rebindTextures=Q,this.setupRenderTarget=at,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=Y,this.setupFrameBufferTexture=it,this.useMultisampledRTT=Rt}function Fx(n,t){function e(i,s=gi){let r,o=ie.getTransfer(s);if(i===qn)return n.UNSIGNED_BYTE;if(i===Cc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Pc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ku)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ju)return n.BYTE;if(i===Zu)return n.SHORT;if(i===ar)return n.UNSIGNED_SHORT;if(i===kc)return n.INT;if(i===Fi)return n.UNSIGNED_INT;if(i===jn)return n.FLOAT;if(i===xr)return n.HALF_FLOAT;if(i===qu)return n.ALPHA;if(i===Ju)return n.RGB;if(i===wn)return n.RGBA;if(i===Qu)return n.LUMINANCE;if(i===td)return n.LUMINANCE_ALPHA;if(i===Es)return n.DEPTH_COMPONENT;if(i===Is)return n.DEPTH_STENCIL;if(i===ed)return n.RED;if(i===Ic)return n.RED_INTEGER;if(i===nd)return n.RG;if(i===Dc)return n.RG_INTEGER;if(i===Lc)return n.RGBA_INTEGER;if(i===fo||i===po||i===mo||i===go)if(o===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===fo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===fo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===po)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===mo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===go)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===xl||i===yl||i===vl||i===_l)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===xl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===yl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===vl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===_l)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===bl||i===Ml||i===El)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===bl||i===Ml)return o===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===El)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Sl||i===wl||i===Tl||i===Al||i===Rl||i===kl||i===Cl||i===Pl||i===Il||i===Dl||i===Ll||i===zl||i===Nl||i===Ol)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Sl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===wl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Tl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Al)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Rl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===kl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Cl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Pl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Il)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Dl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ll)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===zl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Nl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ol)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===xo||i===Ul||i===Fl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===xo)return o===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ul)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Fl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===id||i===Bl||i===Hl||i===Vl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===xo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Bl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Hl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Vl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ps?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var ic=class extends Ge{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ln=class extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bx={type:"move"},sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new nt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new nt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new nt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new nt),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),p=this._getHandJoint(u,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=u.joints["index-finger-tip"],f=u.joints["thumb-tip"],c=h.position.distanceTo(f.position),d=.02,m=.005;u.inputState.pinching&&c>d+m?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&c<=d-m&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Bx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ln;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Hx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vx=`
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

}`,sc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new hn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new On({vertexShader:Hx,fragmentShader:Vx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new pe(new Ao(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rc=class extends Jn{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,u=null,h=null,f=null,c=null,d=null,m=null,x=new sc,g=e.getContextAttributes(),p=null,_=null,y=[],v=[],A=new Ct,R=null,C=new Ge;C.viewport=new Te;let D=new Ge;D.viewport=new Te;let w=[C,D],M=new ic,S=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let J=y[F];return J===void 0&&(J=new sr,y[F]=J),J.getTargetRaySpace()},this.getControllerGrip=function(F){let J=y[F];return J===void 0&&(J=new sr,y[F]=J),J.getGripSpace()},this.getHand=function(F){let J=y[F];return J===void 0&&(J=new sr,y[F]=J),J.getHandSpace()};function z(F){let J=v.indexOf(F.inputSource);if(J===-1)return;let it=y[J];it!==void 0&&(it.update(F.inputSource,F.frame,u||o),it.dispatchEvent({type:F.type,data:F.inputSource}))}function Z(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",U);for(let F=0;F<y.length;F++){let J=v[F];J!==null&&(v[F]=null,y[F].disconnect(J))}S=null,I=null,x.reset(),t.setRenderTarget(p),d=null,c=null,f=null,s=null,_=null,vt.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){r=F,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){a=F,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(F){u=F},this.getBaseLayer=function(){return c!==null?c:d},this.getBinding=function(){return f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(F){if(s=F,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",U),g.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(A),s.renderState.layers===void 0){let J={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,J),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Qn(d.framebufferWidth,d.framebufferHeight,{format:wn,type:qn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let J=null,it=null,tt=null;g.depth&&(tt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=g.stencil?Is:Es,it=g.stencil?Ps:Fi);let bt={colorFormat:e.RGBA8,depthFormat:tt,scaleFactor:r};f=new XRWebGLBinding(s,e),c=f.createProjectionLayer(bt),s.updateRenderState({layers:[c]}),t.setPixelRatio(1),t.setSize(c.textureWidth,c.textureHeight,!1),_=new Qn(c.textureWidth,c.textureHeight,{format:wn,type:qn,depthTexture:new Co(c.textureWidth,c.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await s.requestReferenceSpace(a),vt.setContext(s),vt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function U(F){for(let J=0;J<F.removed.length;J++){let it=F.removed[J],tt=v.indexOf(it);tt>=0&&(v[tt]=null,y[tt].disconnect(it))}for(let J=0;J<F.added.length;J++){let it=F.added[J],tt=v.indexOf(it);if(tt===-1){for(let Y=0;Y<y.length;Y++)if(Y>=v.length){v.push(it),tt=Y;break}else if(v[Y]===null){v[Y]=it,tt=Y;break}if(tt===-1)break}let bt=y[tt];bt&&bt.connect(it)}}let T=new nt,V=new nt;function X(F,J,it){T.setFromMatrixPosition(J.matrixWorld),V.setFromMatrixPosition(it.matrixWorld);let tt=T.distanceTo(V),bt=J.projectionMatrix.elements,Y=it.projectionMatrix.elements,Q=bt[14]/(bt[10]-1),at=bt[14]/(bt[10]+1),W=(bt[9]+1)/bt[5],q=(bt[9]-1)/bt[5],N=(bt[8]-1)/bt[0],xt=(Y[8]+1)/Y[0],mt=Q*N,Rt=Q*xt,wt=tt/(-N+xt),Tt=wt*-N;if(J.matrixWorld.decompose(F.position,F.quaternion,F.scale),F.translateX(Tt),F.translateZ(wt),F.matrixWorld.compose(F.position,F.quaternion,F.scale),F.matrixWorldInverse.copy(F.matrixWorld).invert(),bt[10]===-1)F.projectionMatrix.copy(J.projectionMatrix),F.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let kt=Q+wt,B=at+wt,k=mt-Tt,ct=Rt+(tt-Tt),_t=W*at/B*kt,St=q*at/B*kt;F.projectionMatrix.makePerspective(k,ct,_t,St,kt,B),F.projectionMatrixInverse.copy(F.projectionMatrix).invert()}}function K(F,J){J===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(J.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(s===null)return;let J=F.near,it=F.far;x.texture!==null&&(x.depthNear>0&&(J=x.depthNear),x.depthFar>0&&(it=x.depthFar)),M.near=D.near=C.near=J,M.far=D.far=C.far=it,(S!==M.near||I!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),S=M.near,I=M.far),C.layers.mask=F.layers.mask|2,D.layers.mask=F.layers.mask|4,M.layers.mask=C.layers.mask|D.layers.mask;let tt=F.parent,bt=M.cameras;K(M,tt);for(let Y=0;Y<bt.length;Y++)K(bt[Y],tt);bt.length===2?X(M,C,D):M.projectionMatrix.copy(C.projectionMatrix),ut(F,M,tt)};function ut(F,J,it){it===null?F.matrix.copy(J.matrixWorld):(F.matrix.copy(it.matrixWorld),F.matrix.invert(),F.matrix.multiply(J.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(J.projectionMatrix),F.projectionMatrixInverse.copy(J.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=lr*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(c===null&&d===null))return l},this.setFoveation=function(F){l=F,c!==null&&(c.fixedFoveation=F),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=F)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let st=null;function et(F,J){if(h=J.getViewerPose(u||o),m=J,h!==null){let it=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let tt=!1;it.length!==M.cameras.length&&(M.cameras.length=0,tt=!0);for(let Y=0;Y<it.length;Y++){let Q=it[Y],at=null;if(d!==null)at=d.getViewport(Q);else{let q=f.getViewSubImage(c,Q);at=q.viewport,Y===0&&(t.setRenderTargetTextures(_,q.colorTexture,c.ignoreDepthValues?void 0:q.depthStencilTexture),t.setRenderTarget(_))}let W=w[Y];W===void 0&&(W=new Ge,W.layers.enable(Y),W.viewport=new Te,w[Y]=W),W.matrix.fromArray(Q.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.projectionMatrix.fromArray(Q.projectionMatrix),W.projectionMatrixInverse.copy(W.projectionMatrix).invert(),W.viewport.set(at.x,at.y,at.width,at.height),Y===0&&(M.matrix.copy(W.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),tt===!0&&M.cameras.push(W)}let bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")){let Y=f.getDepthInformation(it[0]);Y&&Y.isValid&&Y.texture&&x.init(t,Y,s.renderState)}}for(let it=0;it<y.length;it++){let tt=v[it],bt=y[it];tt!==null&&bt!==void 0&&bt.update(tt,J,u||o)}st&&st(F,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),m=null}let vt=new hd;vt.setAnimationLoop(et),this.setAnimationLoop=function(F){st=F},this.dispose=function(){}}},Di=new Nn,Gx=new se;function Wx(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,cd(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,_,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),c(g,p),p.isMeshPhysicalMaterial&&d(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,_,y):p.isSpriteMaterial?u(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===cn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===cn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let _=t.get(p),y=_.envMap,v=_.envMapRotation;y&&(g.envMap.value=y,Di.copy(v),Di.x*=-1,Di.y*=-1,Di.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Di.y*=-1,Di.z*=-1),g.envMapRotation.value.setFromMatrix4(Gx.makeRotationFromEuler(Di)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,_,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=y*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function c(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,_){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===cn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let _=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function $x(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,y){let v=y.program;i.uniformBlockBinding(_,v)}function u(_,y){let v=s[_.id];v===void 0&&(m(_),v=h(_),s[_.id]=v,_.addEventListener("dispose",g));let A=y.program;i.updateUBOMapping(_,A);let R=t.render.frame;r[_.id]!==R&&(c(_),r[_.id]=R)}function h(_){let y=f();_.__bindingPointIndex=y;let v=n.createBuffer(),A=_.__size,R=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,A,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,v),v}function f(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function c(_){let y=s[_.id],v=_.uniforms,A=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let R=0,C=v.length;R<C;R++){let D=Array.isArray(v[R])?v[R]:[v[R]];for(let w=0,M=D.length;w<M;w++){let S=D[w];if(d(S,R,w,A)===!0){let I=S.__offset,z=Array.isArray(S.value)?S.value:[S.value],Z=0;for(let U=0;U<z.length;U++){let T=z[U],V=x(T);typeof T=="number"||typeof T=="boolean"?(S.__data[0]=T,n.bufferSubData(n.UNIFORM_BUFFER,I+Z,S.__data)):T.isMatrix3?(S.__data[0]=T.elements[0],S.__data[1]=T.elements[1],S.__data[2]=T.elements[2],S.__data[3]=0,S.__data[4]=T.elements[3],S.__data[5]=T.elements[4],S.__data[6]=T.elements[5],S.__data[7]=0,S.__data[8]=T.elements[6],S.__data[9]=T.elements[7],S.__data[10]=T.elements[8],S.__data[11]=0):(T.toArray(S.__data,Z),Z+=V.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,I,S.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,y,v,A){let R=_.value,C=y+"_"+v;if(A[C]===void 0)return typeof R=="number"||typeof R=="boolean"?A[C]=R:A[C]=R.clone(),!0;{let D=A[C];if(typeof R=="number"||typeof R=="boolean"){if(D!==R)return A[C]=R,!0}else if(D.equals(R)===!1)return D.copy(R),!0}return!1}function m(_){let y=_.uniforms,v=0,A=16;for(let C=0,D=y.length;C<D;C++){let w=Array.isArray(y[C])?y[C]:[y[C]];for(let M=0,S=w.length;M<S;M++){let I=w[M],z=Array.isArray(I.value)?I.value:[I.value];for(let Z=0,U=z.length;Z<U;Z++){let T=z[Z],V=x(T),X=v%A,K=X%V.boundary,ut=X+K;v+=K,ut!==0&&A-ut<V.storage&&(v+=A-ut),I.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=v,v+=V.storage}}}let R=v%A;return R>0&&(v+=A-R),_.__size=v,_.__cache={},this}function x(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function g(_){let y=_.target;y.removeEventListener("dispose",g);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:u,dispose:p}}var zs=class{constructor(t={}){let{canvas:e=Zp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:c=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,_=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=en,this.toneMapping=vi,this.toneMappingExposure=1;let v=this,A=!1,R=0,C=0,D=null,w=-1,M=null,S=new Te,I=new Te,z=null,Z=new te(0),U=0,T=e.width,V=e.height,X=1,K=null,ut=null,st=new Te(0,0,T,V),et=new Te(0,0,T,V),vt=!1,F=new hr,J=!1,it=!1,tt=new se,bt=new se,Y=new nt,Q=new Te,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},W=!1;function q(){return D===null?X:1}let N=i;function xt(O,ft){return e.getContext(O,ft)}try{let O={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",j,!1),e.addEventListener("webglcontextrestored",dt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),N===null){let ft="webgl2";if(N=xt(ft,O),N===null)throw xt(ft)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(O){throw console.error("THREE.WebGLRenderer: "+O.message),O}let mt,Rt,wt,Tt,kt,B,k,ct,_t,St,At,Ot,Lt,Pt,$t,$,b,E,P,L,H,lt,ht,G;function rt(){mt=new a1(N),mt.init(),lt=new Fx(N,mt),Rt=new e1(N,mt,t,lt),wt=new Nx(N,mt),Rt.reverseDepthBuffer&&c&&wt.buffers.depth.setReversed(!0),Tt=new h1(N),kt=new Ex,B=new Ux(N,mt,wt,kt,Rt,lt,Tt),k=new i1(v),ct=new o1(v),_t=new xm(N),ht=new Qg(N,_t),St=new l1(N,_t,Tt,ht),At=new d1(N,St,_t,Tt),P=new u1(N,Rt,B),$=new n1(kt),Ot=new Mx(v,k,ct,mt,Rt,ht,$),Lt=new Wx(v,kt),Pt=new wx,$t=new Px(mt),E=new Jg(v,k,ct,wt,At,d,l),b=new Lx(v,At,Rt),G=new $x(N,Tt,Rt,wt),L=new t1(N,mt,Tt),H=new c1(N,mt,Tt),Tt.programs=Ot.programs,v.capabilities=Rt,v.extensions=mt,v.properties=kt,v.renderLists=Pt,v.shadowMap=b,v.state=wt,v.info=Tt}rt();let ot=new rc(v,N);this.xr=ot,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let O=mt.get("WEBGL_lose_context");O&&O.loseContext()},this.forceContextRestore=function(){let O=mt.get("WEBGL_lose_context");O&&O.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(O){O!==void 0&&(X=O,this.setSize(T,V,!1))},this.getSize=function(O){return O.set(T,V)},this.setSize=function(O,ft,Mt=!0){if(ot.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}T=O,V=ft,e.width=Math.floor(O*X),e.height=Math.floor(ft*X),Mt===!0&&(e.style.width=O+"px",e.style.height=ft+"px"),this.setViewport(0,0,O,ft)},this.getDrawingBufferSize=function(O){return O.set(T*X,V*X).floor()},this.setDrawingBufferSize=function(O,ft,Mt){T=O,V=ft,X=Mt,e.width=Math.floor(O*Mt),e.height=Math.floor(ft*Mt),this.setViewport(0,0,O,ft)},this.getCurrentViewport=function(O){return O.copy(S)},this.getViewport=function(O){return O.copy(st)},this.setViewport=function(O,ft,Mt,Et){O.isVector4?st.set(O.x,O.y,O.z,O.w):st.set(O,ft,Mt,Et),wt.viewport(S.copy(st).multiplyScalar(X).round())},this.getScissor=function(O){return O.copy(et)},this.setScissor=function(O,ft,Mt,Et){O.isVector4?et.set(O.x,O.y,O.z,O.w):et.set(O,ft,Mt,Et),wt.scissor(I.copy(et).multiplyScalar(X).round())},this.getScissorTest=function(){return vt},this.setScissorTest=function(O){wt.setScissorTest(vt=O)},this.setOpaqueSort=function(O){K=O},this.setTransparentSort=function(O){ut=O},this.getClearColor=function(O){return O.copy(E.getClearColor())},this.setClearColor=function(){E.setClearColor.apply(E,arguments)},this.getClearAlpha=function(){return E.getClearAlpha()},this.setClearAlpha=function(){E.setClearAlpha.apply(E,arguments)},this.clear=function(O=!0,ft=!0,Mt=!0){let Et=0;if(O){let pt=!1;if(D!==null){let Dt=D.texture.format;pt=Dt===Lc||Dt===Dc||Dt===Ic}if(pt){let Dt=D.texture.type,Bt=Dt===qn||Dt===Fi||Dt===ar||Dt===Ps||Dt===Cc||Dt===Pc,Vt=E.getClearColor(),Gt=E.getClearAlpha(),Zt=Vt.r,Kt=Vt.g,Wt=Vt.b;Bt?(m[0]=Zt,m[1]=Kt,m[2]=Wt,m[3]=Gt,N.clearBufferuiv(N.COLOR,0,m)):(x[0]=Zt,x[1]=Kt,x[2]=Wt,x[3]=Gt,N.clearBufferiv(N.COLOR,0,x))}else Et|=N.COLOR_BUFFER_BIT}ft&&(Et|=N.DEPTH_BUFFER_BIT),Mt&&(Et|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(Et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",j,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),Pt.dispose(),$t.dispose(),kt.dispose(),k.dispose(),ct.dispose(),At.dispose(),ht.dispose(),G.dispose(),Ot.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",Se),ot.removeEventListener("sessionend",Ie),be.stop()};function j(O){O.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function dt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let O=Tt.autoReset,ft=b.enabled,Mt=b.autoUpdate,Et=b.needsUpdate,pt=b.type;rt(),Tt.autoReset=O,b.enabled=ft,b.autoUpdate=Mt,b.needsUpdate=Et,b.type=pt}function yt(O){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function It(O){let ft=O.target;ft.removeEventListener("dispose",It),Ut(ft)}function Ut(O){Yt(O),kt.remove(O)}function Yt(O){let ft=kt.get(O).programs;ft!==void 0&&(ft.forEach(function(Mt){Ot.releaseProgram(Mt)}),O.isShaderMaterial&&Ot.releaseShaderCache(O))}this.renderBufferDirect=function(O,ft,Mt,Et,pt,Dt){ft===null&&(ft=at);let Bt=pt.isMesh&&pt.matrixWorld.determinant()<0,Vt=_a(O,ft,Mt,Et,pt);wt.setMaterial(Et,Bt);let Gt=Mt.index,Zt=1;if(Et.wireframe===!0){if(Gt=St.getWireframeAttribute(Mt),Gt===void 0)return;Zt=2}let Kt=Mt.drawRange,Wt=Mt.attributes.position,oe=Kt.start*Zt,ye=(Kt.start+Kt.count)*Zt;Dt!==null&&(oe=Math.max(oe,Dt.start*Zt),ye=Math.min(ye,(Dt.start+Dt.count)*Zt)),Gt!==null?(oe=Math.max(oe,0),ye=Math.min(ye,Gt.count)):Wt!=null&&(oe=Math.max(oe,0),ye=Math.min(ye,Wt.count));let ve=ye-oe;if(ve<0||ve===1/0)return;ht.setup(pt,Et,Vt,Mt,Gt);let an,ce=L;if(Gt!==null&&(an=_t.get(Gt),ce=H,ce.setIndex(an)),pt.isMesh)Et.wireframe===!0?(wt.setLineWidth(Et.wireframeLinewidth*q()),ce.setMode(N.LINES)):ce.setMode(N.TRIANGLES);else if(pt.isLine){let Xt=Et.linewidth;Xt===void 0&&(Xt=1),wt.setLineWidth(Xt*q()),pt.isLineSegments?ce.setMode(N.LINES):pt.isLineLoop?ce.setMode(N.LINE_LOOP):ce.setMode(N.LINE_STRIP)}else pt.isPoints?ce.setMode(N.POINTS):pt.isSprite&&ce.setMode(N.TRIANGLES);if(pt.isBatchedMesh)if(pt._multiDrawInstances!==null)ce.renderMultiDrawInstances(pt._multiDrawStarts,pt._multiDrawCounts,pt._multiDrawCount,pt._multiDrawInstances);else if(mt.get("WEBGL_multi_draw"))ce.renderMultiDraw(pt._multiDrawStarts,pt._multiDrawCounts,pt._multiDrawCount);else{let Xt=pt._multiDrawStarts,Hn=pt._multiDrawCounts,he=pt._multiDrawCount,_n=Gt?_t.get(Gt).bytesPerElement:1,is=kt.get(Et).currentProgram.getUniforms();for(let dn=0;dn<he;dn++)is.setValue(N,"_gl_DrawID",dn),ce.render(Xt[dn]/_n,Hn[dn])}else if(pt.isInstancedMesh)ce.renderInstances(oe,ve,pt.count);else if(Mt.isInstancedBufferGeometry){let Xt=Mt._maxInstanceCount!==void 0?Mt._maxInstanceCount:1/0,Hn=Math.min(Mt.instanceCount,Xt);ce.renderInstances(oe,ve,Hn)}else ce.render(oe,ve)};function Ft(O,ft,Mt){O.transparent===!0&&O.side===Ln&&O.forceSinglePass===!1?(O.side=cn,O.needsUpdate=!0,Xe(O,ft,Mt),O.side=bi,O.needsUpdate=!0,Xe(O,ft,Mt),O.side=Ln):Xe(O,ft,Mt)}this.compile=function(O,ft,Mt=null){Mt===null&&(Mt=O),p=$t.get(Mt),p.init(ft),y.push(p),Mt.traverseVisible(function(pt){pt.isLight&&pt.layers.test(ft.layers)&&(p.pushLight(pt),pt.castShadow&&p.pushShadow(pt))}),O!==Mt&&O.traverseVisible(function(pt){pt.isLight&&pt.layers.test(ft.layers)&&(p.pushLight(pt),pt.castShadow&&p.pushShadow(pt))}),p.setupLights();let Et=new Set;return O.traverse(function(pt){if(!(pt.isMesh||pt.isPoints||pt.isLine||pt.isSprite))return;let Dt=pt.material;if(Dt)if(Array.isArray(Dt))for(let Bt=0;Bt<Dt.length;Bt++){let Vt=Dt[Bt];Ft(Vt,Mt,pt),Et.add(Vt)}else Ft(Dt,Mt,pt),Et.add(Dt)}),y.pop(),p=null,Et},this.compileAsync=function(O,ft,Mt=null){let Et=this.compile(O,ft,Mt);return new Promise(pt=>{function Dt(){if(Et.forEach(function(Bt){kt.get(Bt).currentProgram.isReady()&&Et.delete(Bt)}),Et.size===0){pt(O);return}setTimeout(Dt,10)}mt.get("KHR_parallel_shader_compile")!==null?Dt():setTimeout(Dt,10)})};let ee=null;function xe(O){ee&&ee(O)}function Se(){be.stop()}function Ie(){be.start()}let be=new hd;be.setAnimationLoop(xe),typeof self<"u"&&be.setContext(self),this.setAnimationLoop=function(O){ee=O,ot.setAnimationLoop(O),O===null?be.stop():be.start()},ot.addEventListener("sessionstart",Se),ot.addEventListener("sessionend",Ie),this.render=function(O,ft){if(ft!==void 0&&ft.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ft.parent===null&&ft.matrixWorldAutoUpdate===!0&&ft.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(ft),ft=ot.getCamera()),O.isScene===!0&&O.onBeforeRender(v,O,ft,D),p=$t.get(O,y.length),p.init(ft),y.push(p),bt.multiplyMatrices(ft.projectionMatrix,ft.matrixWorldInverse),F.setFromProjectionMatrix(bt),it=this.localClippingEnabled,J=$.init(this.clippingPlanes,it),g=Pt.get(O,_.length),g.init(),_.push(g),ot.enabled===!0&&ot.isPresenting===!0){let Dt=v.xr.getDepthSensingMesh();Dt!==null&&We(Dt,ft,-1/0,v.sortObjects)}We(O,ft,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(K,ut),W=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,W&&E.addToRenderList(g,O),this.info.render.frame++,J===!0&&$.beginShadows();let Mt=p.state.shadowsArray;b.render(Mt,O,ft),J===!0&&$.endShadows(),this.info.autoReset===!0&&this.info.reset();let Et=g.opaque,pt=g.transmissive;if(p.setupLights(),ft.isArrayCamera){let Dt=ft.cameras;if(pt.length>0)for(let Bt=0,Vt=Dt.length;Bt<Vt;Bt++){let Gt=Dt[Bt];rn(Et,pt,O,Gt)}W&&E.render(O);for(let Bt=0,Vt=Dt.length;Bt<Vt;Bt++){let Gt=Dt[Bt];De(g,O,Gt,Gt.viewport)}}else pt.length>0&&rn(Et,pt,O,ft),W&&E.render(O),De(g,O,ft);D!==null&&(B.updateMultisampleRenderTarget(D),B.updateRenderTargetMipmap(D)),O.isScene===!0&&O.onAfterRender(v,O,ft),ht.resetDefaultState(),w=-1,M=null,y.pop(),y.length>0?(p=y[y.length-1],J===!0&&$.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function We(O,ft,Mt,Et){if(O.visible===!1)return;if(O.layers.test(ft.layers)){if(O.isGroup)Mt=O.renderOrder;else if(O.isLOD)O.autoUpdate===!0&&O.update(ft);else if(O.isLight)p.pushLight(O),O.castShadow&&p.pushShadow(O);else if(O.isSprite){if(!O.frustumCulled||F.intersectsSprite(O)){Et&&Q.setFromMatrixPosition(O.matrixWorld).applyMatrix4(bt);let Bt=At.update(O),Vt=O.material;Vt.visible&&g.push(O,Bt,Vt,Mt,Q.z,null)}}else if((O.isMesh||O.isLine||O.isPoints)&&(!O.frustumCulled||F.intersectsObject(O))){let Bt=At.update(O),Vt=O.material;if(Et&&(O.boundingSphere!==void 0?(O.boundingSphere===null&&O.computeBoundingSphere(),Q.copy(O.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),Q.copy(Bt.boundingSphere.center)),Q.applyMatrix4(O.matrixWorld).applyMatrix4(bt)),Array.isArray(Vt)){let Gt=Bt.groups;for(let Zt=0,Kt=Gt.length;Zt<Kt;Zt++){let Wt=Gt[Zt],oe=Vt[Wt.materialIndex];oe&&oe.visible&&g.push(O,Bt,oe,Mt,Q.z,Wt)}}else Vt.visible&&g.push(O,Bt,Vt,Mt,Q.z,null)}}let Dt=O.children;for(let Bt=0,Vt=Dt.length;Bt<Vt;Bt++)We(Dt[Bt],ft,Mt,Et)}function De(O,ft,Mt,Et){let pt=O.opaque,Dt=O.transmissive,Bt=O.transparent;p.setupLightsView(Mt),J===!0&&$.setGlobalState(v.clippingPlanes,Mt),Et&&wt.viewport(S.copy(Et)),pt.length>0&&$e(pt,ft,Mt),Dt.length>0&&$e(Dt,ft,Mt),Bt.length>0&&$e(Bt,ft,Mt),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function rn(O,ft,Mt,Et){if((Mt.isScene===!0?Mt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Et.id]===void 0&&(p.state.transmissionRenderTarget[Et.id]=new Qn(1,1,{generateMipmaps:!0,type:mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float")?xr:qn,minFilter:Ui,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));let Dt=p.state.transmissionRenderTarget[Et.id],Bt=Et.viewport||S;Dt.setSize(Bt.z,Bt.w);let Vt=v.getRenderTarget();v.setRenderTarget(Dt),v.getClearColor(Z),U=v.getClearAlpha(),U<1&&v.setClearColor(16777215,.5),v.clear(),W&&E.render(Mt);let Gt=v.toneMapping;v.toneMapping=vi;let Zt=Et.viewport;if(Et.viewport!==void 0&&(Et.viewport=void 0),p.setupLightsView(Et),J===!0&&$.setGlobalState(v.clippingPlanes,Et),$e(O,Mt,Et),B.updateMultisampleRenderTarget(Dt),B.updateRenderTargetMipmap(Dt),mt.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let Wt=0,oe=ft.length;Wt<oe;Wt++){let ye=ft[Wt],ve=ye.object,an=ye.geometry,ce=ye.material,Xt=ye.group;if(ce.side===Ln&&ve.layers.test(Et.layers)){let Hn=ce.side;ce.side=cn,ce.needsUpdate=!0,on(ve,Mt,Et,an,ce,Xt),ce.side=Hn,ce.needsUpdate=!0,Kt=!0}}Kt===!0&&(B.updateMultisampleRenderTarget(Dt),B.updateRenderTargetMipmap(Dt))}v.setRenderTarget(Vt),v.setClearColor(Z,U),Zt!==void 0&&(Et.viewport=Zt),v.toneMapping=Gt}function $e(O,ft,Mt){let Et=ft.isScene===!0?ft.overrideMaterial:null;for(let pt=0,Dt=O.length;pt<Dt;pt++){let Bt=O[pt],Vt=Bt.object,Gt=Bt.geometry,Zt=Et===null?Bt.material:Et,Kt=Bt.group;Vt.layers.test(Mt.layers)&&on(Vt,ft,Mt,Gt,Zt,Kt)}}function on(O,ft,Mt,Et,pt,Dt){O.onBeforeRender(v,ft,Mt,Et,pt,Dt),O.modelViewMatrix.multiplyMatrices(Mt.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),pt.onBeforeRender(v,ft,Mt,Et,O,Dt),pt.transparent===!0&&pt.side===Ln&&pt.forceSinglePass===!1?(pt.side=cn,pt.needsUpdate=!0,v.renderBufferDirect(Mt,ft,Et,pt,O,Dt),pt.side=bi,pt.needsUpdate=!0,v.renderBufferDirect(Mt,ft,Et,pt,O,Dt),pt.side=Ln):v.renderBufferDirect(Mt,ft,Et,pt,O,Dt),O.onAfterRender(v,ft,Mt,Et,pt,Dt)}function Xe(O,ft,Mt){ft.isScene!==!0&&(ft=at);let Et=kt.get(O),pt=p.state.lights,Dt=p.state.shadowsArray,Bt=pt.state.version,Vt=Ot.getParameters(O,pt.state,Dt,ft,Mt),Gt=Ot.getProgramCacheKey(Vt),Zt=Et.programs;Et.environment=O.isMeshStandardMaterial?ft.environment:null,Et.fog=ft.fog,Et.envMap=(O.isMeshStandardMaterial?ct:k).get(O.envMap||Et.environment),Et.envMapRotation=Et.environment!==null&&O.envMap===null?ft.environmentRotation:O.envMapRotation,Zt===void 0&&(O.addEventListener("dispose",It),Zt=new Map,Et.programs=Zt);let Kt=Zt.get(Gt);if(Kt!==void 0){if(Et.currentProgram===Kt&&Et.lightsStateVersion===Bt)return ai(O,Vt),Kt}else Vt.uniforms=Ot.getUniforms(O),O.onBeforeCompile(Vt,v),Kt=Ot.acquireProgram(Vt,Gt),Zt.set(Gt,Kt),Et.uniforms=Vt.uniforms;let Wt=Et.uniforms;return(!O.isShaderMaterial&&!O.isRawShaderMaterial||O.clipping===!0)&&(Wt.clippingPlanes=$.uniform),ai(O,Vt),Et.needsLights=Ma(O),Et.lightsStateVersion=Bt,Et.needsLights&&(Wt.ambientLightColor.value=pt.state.ambient,Wt.lightProbe.value=pt.state.probe,Wt.directionalLights.value=pt.state.directional,Wt.directionalLightShadows.value=pt.state.directionalShadow,Wt.spotLights.value=pt.state.spot,Wt.spotLightShadows.value=pt.state.spotShadow,Wt.rectAreaLights.value=pt.state.rectArea,Wt.ltc_1.value=pt.state.rectAreaLTC1,Wt.ltc_2.value=pt.state.rectAreaLTC2,Wt.pointLights.value=pt.state.point,Wt.pointLightShadows.value=pt.state.pointShadow,Wt.hemisphereLights.value=pt.state.hemi,Wt.directionalShadowMap.value=pt.state.directionalShadowMap,Wt.directionalShadowMatrix.value=pt.state.directionalShadowMatrix,Wt.spotShadowMap.value=pt.state.spotShadowMap,Wt.spotLightMatrix.value=pt.state.spotLightMatrix,Wt.spotLightMap.value=pt.state.spotLightMap,Wt.pointShadowMap.value=pt.state.pointShadowMap,Wt.pointShadowMatrix.value=pt.state.pointShadowMatrix),Et.currentProgram=Kt,Et.uniformsList=null,Kt}function mn(O){if(O.uniformsList===null){let ft=O.currentProgram.getUniforms();O.uniformsList=Ts.seqWithValue(ft.seq,O.uniforms)}return O.uniformsList}function ai(O,ft){let Mt=kt.get(O);Mt.outputColorSpace=ft.outputColorSpace,Mt.batching=ft.batching,Mt.batchingColor=ft.batchingColor,Mt.instancing=ft.instancing,Mt.instancingColor=ft.instancingColor,Mt.instancingMorph=ft.instancingMorph,Mt.skinning=ft.skinning,Mt.morphTargets=ft.morphTargets,Mt.morphNormals=ft.morphNormals,Mt.morphColors=ft.morphColors,Mt.morphTargetsCount=ft.morphTargetsCount,Mt.numClippingPlanes=ft.numClippingPlanes,Mt.numIntersection=ft.numClipIntersection,Mt.vertexAlphas=ft.vertexAlphas,Mt.vertexTangents=ft.vertexTangents,Mt.toneMapping=ft.toneMapping}function _a(O,ft,Mt,Et,pt){ft.isScene!==!0&&(ft=at),B.resetTextureUnits();let Dt=ft.fog,Bt=Et.isMeshStandardMaterial?ft.environment:null,Vt=D===null?v.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Hs,Gt=(Et.isMeshStandardMaterial?ct:k).get(Et.envMap||Bt),Zt=Et.vertexColors===!0&&!!Mt.attributes.color&&Mt.attributes.color.itemSize===4,Kt=!!Mt.attributes.tangent&&(!!Et.normalMap||Et.anisotropy>0),Wt=!!Mt.morphAttributes.position,oe=!!Mt.morphAttributes.normal,ye=!!Mt.morphAttributes.color,ve=vi;Et.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(ve=v.toneMapping);let an=Mt.morphAttributes.position||Mt.morphAttributes.normal||Mt.morphAttributes.color,ce=an!==void 0?an.length:0,Xt=kt.get(Et),Hn=p.state.lights;if(J===!0&&(it===!0||O!==M)){let gn=O===M&&Et.id===w;$.setState(Et,O,gn)}let he=!1;Et.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==Hn.state.version||Xt.outputColorSpace!==Vt||pt.isBatchedMesh&&Xt.batching===!1||!pt.isBatchedMesh&&Xt.batching===!0||pt.isBatchedMesh&&Xt.batchingColor===!0&&pt.colorTexture===null||pt.isBatchedMesh&&Xt.batchingColor===!1&&pt.colorTexture!==null||pt.isInstancedMesh&&Xt.instancing===!1||!pt.isInstancedMesh&&Xt.instancing===!0||pt.isSkinnedMesh&&Xt.skinning===!1||!pt.isSkinnedMesh&&Xt.skinning===!0||pt.isInstancedMesh&&Xt.instancingColor===!0&&pt.instanceColor===null||pt.isInstancedMesh&&Xt.instancingColor===!1&&pt.instanceColor!==null||pt.isInstancedMesh&&Xt.instancingMorph===!0&&pt.morphTexture===null||pt.isInstancedMesh&&Xt.instancingMorph===!1&&pt.morphTexture!==null||Xt.envMap!==Gt||Et.fog===!0&&Xt.fog!==Dt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==$.numPlanes||Xt.numIntersection!==$.numIntersection)||Xt.vertexAlphas!==Zt||Xt.vertexTangents!==Kt||Xt.morphTargets!==Wt||Xt.morphNormals!==oe||Xt.morphColors!==ye||Xt.toneMapping!==ve||Xt.morphTargetsCount!==ce)&&(he=!0):(he=!0,Xt.__version=Et.version);let _n=Xt.currentProgram;he===!0&&(_n=Xe(Et,ft,pt));let is=!1,dn=!1,Ys=!1,_e=_n.getUniforms(),In=Xt.uniforms;if(wt.useProgram(_n.program)&&(is=!0,dn=!0,Ys=!0),Et.id!==w&&(w=Et.id,dn=!0),is||M!==O){wt.buffers.depth.getReversed()?(tt.copy(O.projectionMatrix),qp(tt),Jp(tt),_e.setValue(N,"projectionMatrix",tt)):_e.setValue(N,"projectionMatrix",O.projectionMatrix),_e.setValue(N,"viewMatrix",O.matrixWorldInverse);let li=_e.map.cameraPosition;li!==void 0&&li.setValue(N,Y.setFromMatrixPosition(O.matrixWorld)),Rt.logarithmicDepthBuffer&&_e.setValue(N,"logDepthBufFC",2/(Math.log(O.far+1)/Math.LN2)),(Et.isMeshPhongMaterial||Et.isMeshToonMaterial||Et.isMeshLambertMaterial||Et.isMeshBasicMaterial||Et.isMeshStandardMaterial||Et.isShaderMaterial)&&_e.setValue(N,"isOrthographic",O.isOrthographicCamera===!0),M!==O&&(M=O,dn=!0,Ys=!0)}if(pt.isSkinnedMesh){_e.setOptional(N,pt,"bindMatrix"),_e.setOptional(N,pt,"bindMatrixInverse");let gn=pt.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),_e.setValue(N,"boneTexture",gn.boneTexture,B))}pt.isBatchedMesh&&(_e.setOptional(N,pt,"batchingTexture"),_e.setValue(N,"batchingTexture",pt._matricesTexture,B),_e.setOptional(N,pt,"batchingIdTexture"),_e.setValue(N,"batchingIdTexture",pt._indirectTexture,B),_e.setOptional(N,pt,"batchingColorTexture"),pt._colorsTexture!==null&&_e.setValue(N,"batchingColorTexture",pt._colorsTexture,B));let js=Mt.morphAttributes;if((js.position!==void 0||js.normal!==void 0||js.color!==void 0)&&P.update(pt,Mt,_n),(dn||Xt.receiveShadow!==pt.receiveShadow)&&(Xt.receiveShadow=pt.receiveShadow,_e.setValue(N,"receiveShadow",pt.receiveShadow)),Et.isMeshGouraudMaterial&&Et.envMap!==null&&(In.envMap.value=Gt,In.flipEnvMap.value=Gt.isCubeTexture&&Gt.isRenderTargetTexture===!1?-1:1),Et.isMeshStandardMaterial&&Et.envMap===null&&ft.environment!==null&&(In.envMapIntensity.value=ft.environmentIntensity),dn&&(_e.setValue(N,"toneMappingExposure",v.toneMappingExposure),Xt.needsLights&&ba(In,Ys),Dt&&Et.fog===!0&&Lt.refreshFogUniforms(In,Dt),Lt.refreshMaterialUniforms(In,Et,X,V,p.state.transmissionRenderTarget[O.id]),Ts.upload(N,mn(Xt),In,B)),Et.isShaderMaterial&&Et.uniformsNeedUpdate===!0&&(Ts.upload(N,mn(Xt),In,B),Et.uniformsNeedUpdate=!1),Et.isSpriteMaterial&&_e.setValue(N,"center",pt.center),_e.setValue(N,"modelViewMatrix",pt.modelViewMatrix),_e.setValue(N,"normalMatrix",pt.normalMatrix),_e.setValue(N,"modelMatrix",pt.matrixWorld),Et.isShaderMaterial||Et.isRawShaderMaterial){let gn=Et.uniformsGroups;for(let li=0,ci=gn.length;li<ci;li++){let kh=gn[li];G.update(kh,_n),G.bind(kh,_n)}}return _n}function ba(O,ft){O.ambientLightColor.needsUpdate=ft,O.lightProbe.needsUpdate=ft,O.directionalLights.needsUpdate=ft,O.directionalLightShadows.needsUpdate=ft,O.pointLights.needsUpdate=ft,O.pointLightShadows.needsUpdate=ft,O.spotLights.needsUpdate=ft,O.spotLightShadows.needsUpdate=ft,O.rectAreaLights.needsUpdate=ft,O.hemisphereLights.needsUpdate=ft}function Ma(O){return O.isMeshLambertMaterial||O.isMeshToonMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isShadowMaterial||O.isShaderMaterial&&O.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(O,ft,Mt){kt.get(O.texture).__webglTexture=ft,kt.get(O.depthTexture).__webglTexture=Mt;let Et=kt.get(O);Et.__hasExternalTextures=!0,Et.__autoAllocateDepthBuffer=Mt===void 0,Et.__autoAllocateDepthBuffer||mt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Et.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(O,ft){let Mt=kt.get(O);Mt.__webglFramebuffer=ft,Mt.__useDefaultFramebuffer=ft===void 0},this.setRenderTarget=function(O,ft=0,Mt=0){D=O,R=ft,C=Mt;let Et=!0,pt=null,Dt=!1,Bt=!1;if(O){let Gt=kt.get(O);if(Gt.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(N.FRAMEBUFFER,null),Et=!1;else if(Gt.__webglFramebuffer===void 0)B.setupRenderTarget(O);else if(Gt.__hasExternalTextures)B.rebindTextures(O,kt.get(O.texture).__webglTexture,kt.get(O.depthTexture).__webglTexture);else if(O.depthBuffer){let Wt=O.depthTexture;if(Gt.__boundDepthTexture!==Wt){if(Wt!==null&&kt.has(Wt)&&(O.width!==Wt.image.width||O.height!==Wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");B.setupDepthRenderbuffer(O)}}let Zt=O.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(Bt=!0);let Kt=kt.get(O).__webglFramebuffer;O.isWebGLCubeRenderTarget?(Array.isArray(Kt[ft])?pt=Kt[ft][Mt]:pt=Kt[ft],Dt=!0):O.samples>0&&B.useMultisampledRTT(O)===!1?pt=kt.get(O).__webglMultisampledFramebuffer:Array.isArray(Kt)?pt=Kt[Mt]:pt=Kt,S.copy(O.viewport),I.copy(O.scissor),z=O.scissorTest}else S.copy(st).multiplyScalar(X).floor(),I.copy(et).multiplyScalar(X).floor(),z=vt;if(wt.bindFramebuffer(N.FRAMEBUFFER,pt)&&Et&&wt.drawBuffers(O,pt),wt.viewport(S),wt.scissor(I),wt.setScissorTest(z),Dt){let Gt=kt.get(O.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Gt.__webglTexture,Mt)}else if(Bt){let Gt=kt.get(O.texture),Zt=ft||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Gt.__webglTexture,Mt||0,Zt)}w=-1},this.readRenderTargetPixels=function(O,ft,Mt,Et,pt,Dt,Bt){if(!(O&&O.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Vt=kt.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Bt!==void 0&&(Vt=Vt[Bt]),Vt){wt.bindFramebuffer(N.FRAMEBUFFER,Vt);try{let Gt=O.texture,Zt=Gt.format,Kt=Gt.type;if(!Rt.textureFormatReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Rt.textureTypeReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ft>=0&&ft<=O.width-Et&&Mt>=0&&Mt<=O.height-pt&&N.readPixels(ft,Mt,Et,pt,lt.convert(Zt),lt.convert(Kt),Dt)}finally{let Gt=D!==null?kt.get(D).__webglFramebuffer:null;wt.bindFramebuffer(N.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(O,ft,Mt,Et,pt,Dt,Bt){if(!(O&&O.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Vt=kt.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Bt!==void 0&&(Vt=Vt[Bt]),Vt){let Gt=O.texture,Zt=Gt.format,Kt=Gt.type;if(!Rt.textureFormatReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Rt.textureTypeReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(ft>=0&&ft<=O.width-Et&&Mt>=0&&Mt<=O.height-pt){wt.bindFramebuffer(N.FRAMEBUFFER,Vt);let Wt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Wt),N.bufferData(N.PIXEL_PACK_BUFFER,Dt.byteLength,N.STREAM_READ),N.readPixels(ft,Mt,Et,pt,lt.convert(Zt),lt.convert(Kt),0);let oe=D!==null?kt.get(D).__webglFramebuffer:null;wt.bindFramebuffer(N.FRAMEBUFFER,oe);let ye=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Kp(N,ye,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Wt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Dt),N.deleteBuffer(Wt),N.deleteSync(ye),Dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(O,ft=null,Mt=0){O.isTexture!==!0&&(er("WebGLRenderer: copyFramebufferToTexture function signature has changed."),ft=arguments[0]||null,O=arguments[1]);let Et=Math.pow(2,-Mt),pt=Math.floor(O.image.width*Et),Dt=Math.floor(O.image.height*Et),Bt=ft!==null?ft.x:0,Vt=ft!==null?ft.y:0;B.setTexture2D(O,0),N.copyTexSubImage2D(N.TEXTURE_2D,Mt,0,0,Bt,Vt,pt,Dt),wt.unbindTexture()},this.copyTextureToTexture=function(O,ft,Mt=null,Et=null,pt=0){O.isTexture!==!0&&(er("WebGLRenderer: copyTextureToTexture function signature has changed."),Et=arguments[0]||null,O=arguments[1],ft=arguments[2],pt=arguments[3]||0,Mt=null);let Dt,Bt,Vt,Gt,Zt,Kt,Wt,oe,ye,ve=O.isCompressedTexture?O.mipmaps[pt]:O.image;Mt!==null?(Dt=Mt.max.x-Mt.min.x,Bt=Mt.max.y-Mt.min.y,Vt=Mt.isBox3?Mt.max.z-Mt.min.z:1,Gt=Mt.min.x,Zt=Mt.min.y,Kt=Mt.isBox3?Mt.min.z:0):(Dt=ve.width,Bt=ve.height,Vt=ve.depth||1,Gt=0,Zt=0,Kt=0),Et!==null?(Wt=Et.x,oe=Et.y,ye=Et.z):(Wt=0,oe=0,ye=0);let an=lt.convert(ft.format),ce=lt.convert(ft.type),Xt;ft.isData3DTexture?(B.setTexture3D(ft,0),Xt=N.TEXTURE_3D):ft.isDataArrayTexture||ft.isCompressedArrayTexture?(B.setTexture2DArray(ft,0),Xt=N.TEXTURE_2D_ARRAY):(B.setTexture2D(ft,0),Xt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,ft.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ft.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,ft.unpackAlignment);let Hn=N.getParameter(N.UNPACK_ROW_LENGTH),he=N.getParameter(N.UNPACK_IMAGE_HEIGHT),_n=N.getParameter(N.UNPACK_SKIP_PIXELS),is=N.getParameter(N.UNPACK_SKIP_ROWS),dn=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,ve.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ve.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Gt),N.pixelStorei(N.UNPACK_SKIP_ROWS,Zt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Kt);let Ys=O.isDataArrayTexture||O.isData3DTexture,_e=ft.isDataArrayTexture||ft.isData3DTexture;if(O.isRenderTargetTexture||O.isDepthTexture){let In=kt.get(O),js=kt.get(ft),gn=kt.get(In.__renderTarget),li=kt.get(js.__renderTarget);wt.bindFramebuffer(N.READ_FRAMEBUFFER,gn.__webglFramebuffer),wt.bindFramebuffer(N.DRAW_FRAMEBUFFER,li.__webglFramebuffer);for(let ci=0;ci<Vt;ci++)Ys&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,kt.get(O).__webglTexture,pt,Kt+ci),O.isDepthTexture?(_e&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,kt.get(ft).__webglTexture,pt,ye+ci),N.blitFramebuffer(Gt,Zt,Dt,Bt,Wt,oe,Dt,Bt,N.DEPTH_BUFFER_BIT,N.NEAREST)):_e?N.copyTexSubImage3D(Xt,pt,Wt,oe,ye+ci,Gt,Zt,Dt,Bt):N.copyTexSubImage2D(Xt,pt,Wt,oe,ye+ci,Gt,Zt,Dt,Bt);wt.bindFramebuffer(N.READ_FRAMEBUFFER,null),wt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else _e?O.isDataTexture||O.isData3DTexture?N.texSubImage3D(Xt,pt,Wt,oe,ye,Dt,Bt,Vt,an,ce,ve.data):ft.isCompressedArrayTexture?N.compressedTexSubImage3D(Xt,pt,Wt,oe,ye,Dt,Bt,Vt,an,ve.data):N.texSubImage3D(Xt,pt,Wt,oe,ye,Dt,Bt,Vt,an,ce,ve):O.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,pt,Wt,oe,Dt,Bt,an,ce,ve.data):O.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,pt,Wt,oe,ve.width,ve.height,an,ve.data):N.texSubImage2D(N.TEXTURE_2D,pt,Wt,oe,Dt,Bt,an,ce,ve);N.pixelStorei(N.UNPACK_ROW_LENGTH,Hn),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,he),N.pixelStorei(N.UNPACK_SKIP_PIXELS,_n),N.pixelStorei(N.UNPACK_SKIP_ROWS,is),N.pixelStorei(N.UNPACK_SKIP_IMAGES,dn),pt===0&&ft.generateMipmaps&&N.generateMipmap(Xt),wt.unbindTexture()},this.copyTextureToTexture3D=function(O,ft,Mt=null,Et=null,pt=0){return O.isTexture!==!0&&(er("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Mt=arguments[0]||null,Et=arguments[1]||null,O=arguments[2],ft=arguments[3],pt=arguments[4]||0),er('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(O,ft,Mt,Et,pt)},this.initRenderTarget=function(O){kt.get(O).__webglFramebuffer===void 0&&B.setupRenderTarget(O)},this.initTexture=function(O){O.isCubeTexture?B.setTextureCube(O,0):O.isData3DTexture?B.setTexture3D(O,0):O.isDataArrayTexture||O.isCompressedArrayTexture?B.setTexture2DArray(O,0):B.setTexture2D(O,0),wt.unbindTexture()},this.resetState=function(){R=0,C=0,D=null,wt.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}};var Ns=class extends Ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Un=class extends Mi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new te(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Po=new nt,Io=new nt,Du=new se,tr=new Bi,io=new Ds,Qa=new nt,Lu=new nt,oc=class extends Ke{constructor(t=new Be,e=new Un){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Po.fromBufferAttribute(e,s-1),Io.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Po.distanceTo(Io);t.setAttribute("lineDistance",new Ae(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),io.copy(i.boundingSphere),io.applyMatrix4(s),io.radius+=r,t.ray.intersectsSphere(io)===!1)return;Du.copy(s).invert(),tr.copy(t.ray).applyMatrix4(Du);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=this.isLineSegments?2:1,h=i.index,c=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=u){let p=h.getX(x),_=h.getX(x+1),y=so(this,t,tr,l,p,_);y&&e.push(y)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(d),p=so(this,t,tr,l,x,g);p&&e.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=u){let p=so(this,t,tr,l,x,x+1);p&&e.push(p)}if(this.isLineLoop){let x=so(this,t,tr,l,m-1,d);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function so(n,t,e,i,s,r){let o=n.geometry.attributes.position;if(Po.fromBufferAttribute(o,s),Io.fromBufferAttribute(o,r),e.distanceSqToSegment(Po,Io,Qa,Lu)>i)return;Qa.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Qa);if(!(l<t.near||l>t.far))return{distance:l,point:Lu.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var zu=new nt,Nu=new nt,ei=class extends oc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)zu.fromBufferAttribute(e,s),Nu.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+zu.distanceTo(Nu);t.setAttribute("lineDistance",new Ae(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Do=class extends hn{constructor(t,e,i,s,r,o,a,l,u){super(t,e,i,s,r,o,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}},yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,u;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),u=i[s]-o,u<0)a=s+1;else if(u>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],c=i[s+1]-h,d=(o-h)/c;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Ct:new nt);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new nt,s=[],r=[],o=[],a=new nt,l=new se;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new nt)}r[0]=new nt,o[0]=new nt;let u=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),c=Math.abs(s[0].z);h<=u&&(u=h,i.set(1,0,0)),f<=u&&(u=f,i.set(0,1,0)),c<=u&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Fe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Fe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ur=class extends yn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Ct){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),c=l-this.aX,d=u-this.aY;l=c*h-d*f+this.aX,u=c*f+d*h+this.aY}return i.set(l,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ac=class extends ur{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Oc(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,u){s(o,a,u*(a-r),u*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,u,h,f){let c=(o-r)/u-(a-r)/(u+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;c*=h,d*=h,s(o,a,c,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var ro=new nt,tl=new Oc,el=new Oc,nl=new Oc,lc=class extends yn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new nt){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let u,h;this.closed||a>0?u=s[(a-1)%r]:(ro.subVectors(s[0],s[1]).add(s[0]),u=ro);let f=s[a%r],c=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ro.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ro),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(u.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(c),d),g=Math.pow(c.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),tl.initNonuniformCatmullRom(u.x,f.x,c.x,h.x,m,x,g),el.initNonuniformCatmullRom(u.y,f.y,c.y,h.y,m,x,g),nl.initNonuniformCatmullRom(u.z,f.z,c.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(tl.initCatmullRom(u.x,f.x,c.x,h.x,this.tension),el.initCatmullRom(u.y,f.y,c.y,h.y,this.tension),nl.initCatmullRom(u.z,f.z,c.z,h.z,this.tension));return i.set(tl.calc(l),el.calc(l),nl.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new nt().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ou(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function Xx(n,t){let e=1-n;return e*e*t}function Yx(n,t){return 2*(1-n)*n*t}function jx(n,t){return n*n*t}function rr(n,t,e,i){return Xx(n,t)+Yx(n,e)+jx(n,i)}function Zx(n,t){let e=1-n;return e*e*e*t}function Kx(n,t){let e=1-n;return 3*e*e*n*t}function qx(n,t){return 3*(1-n)*n*n*t}function Jx(n,t){return n*n*n*t}function or(n,t,e,i,s){return Zx(n,t)+Kx(n,e)+qx(n,i)+Jx(n,s)}var Lo=class extends yn{constructor(t=new Ct,e=new Ct,i=new Ct,s=new Ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Ct){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(or(t,s.x,r.x,o.x,a.x),or(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},cc=class extends yn{constructor(t=new nt,e=new nt,i=new nt,s=new nt){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new nt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(or(t,s.x,r.x,o.x,a.x),or(t,s.y,r.y,o.y,a.y),or(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},zo=class extends yn{constructor(t=new Ct,e=new Ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ct){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hc=class extends yn{constructor(t=new nt,e=new nt){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new nt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},No=class extends yn{constructor(t=new Ct,e=new Ct,i=new Ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Ct){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(rr(t,s.x,r.x,o.x),rr(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},uc=class extends yn{constructor(t=new nt,e=new nt,i=new nt){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new nt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(rr(t,s.x,r.x,o.x),rr(t,s.y,r.y,o.y),rr(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oo=class extends yn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ct){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],u=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(Ou(a,l.x,u.x,h.x,f.x),Ou(a,l.y,u.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Ct().fromArray(s))}return this}},dc=Object.freeze({__proto__:null,ArcCurve:ac,CatmullRomCurve3:lc,CubicBezierCurve:Lo,CubicBezierCurve3:cc,EllipseCurve:ur,LineCurve:zo,LineCurve3:hc,QuadraticBezierCurve:No,QuadraticBezierCurve3:uc,SplineCurve:Oo}),fc=class extends yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new dc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),u=l===0?0:1-o/l;return a.getPointAt(u,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let u=0;u<l.length;u++){let h=l[u];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new dc[s.type]().fromJSON(s))}return this}},Uo=class extends fc{constructor(t){super(),this.type="Path",this.currentPoint=new Ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new zo(this.currentPoint.clone(),new Ct(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new No(this.currentPoint.clone(),new Ct(t,e),new Ct(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Lo(this.currentPoint.clone(),new Ct(t,e),new Ct(i,s),new Ct(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Oo(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let u=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+u,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let u=new ur(t,e,i,s,r,o,a,l);if(this.curves.length>0){let f=u.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(u);let h=u.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var dr=class n extends Be{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let u=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],c=[],d=[],m=0,x=[],g=i/2,p=0;_(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Ae(f,3)),this.setAttribute("normal",new Ae(c,3)),this.setAttribute("uv",new Ae(d,2));function _(){let v=new nt,A=new nt,R=0,C=(e-t)/i;for(let D=0;D<=r;D++){let w=[],M=D/r,S=M*(e-t)+t;for(let I=0;I<=s;I++){let z=I/s,Z=z*l+a,U=Math.sin(Z),T=Math.cos(Z);A.x=S*U,A.y=-M*i+g,A.z=S*T,f.push(A.x,A.y,A.z),v.set(U,C,T).normalize(),c.push(v.x,v.y,v.z),d.push(z,1-M),w.push(m++)}x.push(w)}for(let D=0;D<s;D++)for(let w=0;w<r;w++){let M=x[w][D],S=x[w+1][D],I=x[w+1][D+1],z=x[w][D+1];(t>0||w!==0)&&(h.push(M,S,z),R+=3),(e>0||w!==r-1)&&(h.push(S,I,z),R+=3)}u.addGroup(p,R,0),p+=R}function y(v){let A=m,R=new Ct,C=new nt,D=0,w=v===!0?t:e,M=v===!0?1:-1;for(let I=1;I<=s;I++)f.push(0,g*M,0),c.push(0,M,0),d.push(.5,.5),m++;let S=m;for(let I=0;I<=s;I++){let Z=I/s*l+a,U=Math.cos(Z),T=Math.sin(Z);C.x=w*T,C.y=g*M,C.z=w*U,f.push(C.x,C.y,C.z),c.push(0,M,0),R.x=U*.5+.5,R.y=T*.5*M+.5,d.push(R.x,R.y),m++}for(let I=0;I<s;I++){let z=A+I,Z=S+I;v===!0?h.push(Z,Z+1,z):h.push(Z+1,Z,z),D+=3}u.addGroup(p,D,v===!0?1:2),p+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var oo=new nt,ao=new nt,il=new nt,lo=new xi,Vi=class extends Be{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(Ss*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,u=[0,0,0],h=["a","b","c"],f=new Array(3),c={},d=[];for(let m=0;m<l;m+=3){o?(u[0]=o.getX(m),u[1]=o.getX(m+1),u[2]=o.getX(m+2)):(u[0]=m,u[1]=m+1,u[2]=m+2);let{a:x,b:g,c:p}=lo;if(x.fromBufferAttribute(a,u[0]),g.fromBufferAttribute(a,u[1]),p.fromBufferAttribute(a,u[2]),lo.getNormal(il),f[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,f[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,f[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let _=0;_<3;_++){let y=(_+1)%3,v=f[_],A=f[y],R=lo[h[_]],C=lo[h[y]],D=`${v}_${A}`,w=`${A}_${v}`;w in c&&c[w]?(il.dot(c[w].normal)<=r&&(d.push(R.x,R.y,R.z),d.push(C.x,C.y,C.z)),c[w]=null):D in c||(c[D]={index0:u[_],index1:u[y],normal:il.clone()})}}for(let m in c)if(c[m]){let{index0:x,index1:g}=c[m];oo.fromBufferAttribute(a,x),ao.fromBufferAttribute(a,g),d.push(oo.x,oo.y,oo.z),d.push(ao.x,ao.y,ao.z)}this.setAttribute("position",new Ae(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Gi=class extends Uo{constructor(t){super(t),this.uuid=Zi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Uo().fromJSON(s))}return this}},Qx={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=md(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,u,h,f,c,d;if(i&&(r=sy(n,t,r,e)),n.length>80*e){a=u=n[0],l=h=n[1];for(let m=e;m<s;m+=e)f=n[m],c=n[m+1],f<a&&(a=f),c<l&&(l=c),f>u&&(u=f),c>h&&(h=c);d=Math.max(u-a,h-l),d=d!==0?32767/d:0}return fr(r,o,e,a,l,d,0),o}};function md(n,t,e,i,s){let r,o;if(s===my(n,t,e,i)>0)for(r=t;r<e;r+=i)o=Uu(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=Uu(r,n[r],n[r+1],o);return o&&$o(o,o.next)&&(mr(o),o=o.next),o}function Wi(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&($o(e,e.next)||we(e.prev,e,e.next)===0)){if(mr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function fr(n,t,e,i,s,r,o){if(!n)return;!o&&r&&cy(n,i,s,r);let a=n,l,u;for(;n.prev!==n.next;){if(l=n.prev,u=n.next,r?ey(n,i,s,r):ty(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(u.i/e|0),mr(n),n=u.next,a=u.next;continue}if(n=u,n===a){o?o===1?(n=ny(Wi(n),t,e),fr(n,t,e,i,s,r,2)):o===2&&iy(n,t,e,i,s,r):fr(Wi(n),t,e,i,s,r,1);break}}}function ty(n){let t=n.prev,e=n,i=n.next;if(we(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,u=i.y,h=s<r?s<o?s:o:r<o?r:o,f=a<l?a<u?a:u:l<u?l:u,c=s>r?s>o?s:o:r>o?r:o,d=a>l?a>u?a:u:l>u?l:u,m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=c&&m.y>=f&&m.y<=d&&bs(s,a,r,l,o,u,m.x,m.y)&&we(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function ey(n,t,e,i){let s=n.prev,r=n,o=n.next;if(we(s,r,o)>=0)return!1;let a=s.x,l=r.x,u=o.x,h=s.y,f=r.y,c=o.y,d=a<l?a<u?a:u:l<u?l:u,m=h<f?h<c?h:c:f<c?f:c,x=a>l?a>u?a:u:l>u?l:u,g=h>f?h>c?h:c:f>c?f:c,p=pc(d,m,t,e,i),_=pc(x,g,t,e,i),y=n.prevZ,v=n.nextZ;for(;y&&y.z>=p&&v&&v.z<=_;){if(y.x>=d&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&bs(a,h,l,f,u,c,y.x,y.y)&&we(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&bs(a,h,l,f,u,c,v.x,v.y)&&we(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&bs(a,h,l,f,u,c,y.x,y.y)&&we(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=_;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&bs(a,h,l,f,u,c,v.x,v.y)&&we(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function ny(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!$o(s,r)&&gd(s,i,i.next,r)&&pr(s,r)&&pr(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),mr(i),mr(i.next),i=n=r),i=i.next}while(i!==n);return Wi(i)}function iy(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&dy(o,a)){let l=xd(o,a);o=Wi(o,o.next),l=Wi(l,l.next),fr(o,t,e,i,s,r,0),fr(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function sy(n,t,e,i){let s=[],r,o,a,l,u;for(r=0,o=t.length;r<o;r++)a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,u=md(n,a,l,i,!1),u===u.next&&(u.steiner=!0),s.push(uy(u));for(s.sort(ry),r=0;r<s.length;r++)e=oy(s[r],e);return e}function ry(n,t){return n.x-t.x}function oy(n,t){let e=ay(n,t);if(!e)return t;let i=xd(e,n);return Wi(i,i.next),Wi(e,e.next)}function ay(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let c=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(c<=r&&c>i&&(i=c,s=e.x<e.next.x?e:e.next,c===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,u=s.y,h=1/0,f;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&bs(o<u?r:i,o,l,u,o<u?i:r,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(r-e.x),pr(e,n)&&(f<h||f===h&&(e.x>s.x||e.x===s.x&&ly(s,e)))&&(s=e,h=f)),e=e.next;while(e!==a);return s}function ly(n,t){return we(n.prev,n,t.prev)<0&&we(t.next,n,n.next)<0}function cy(n,t,e,i){let s=n;do s.z===0&&(s.z=pc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,hy(s)}function hy(n){let t,e,i,s,r,o,a,l,u=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<u&&(a++,i=i.nextZ,!!i);t++);for(l=u;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,u*=2}while(o>1);return n}function pc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function uy(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function bs(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function dy(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!fy(n,t)&&(pr(n,t)&&pr(t,n)&&py(n,t)&&(we(n.prev,n,t.prev)||we(n,t.prev,t))||$o(n,t)&&we(n.prev,n,n.next)>0&&we(t.prev,t,t.next)>0)}function we(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function $o(n,t){return n.x===t.x&&n.y===t.y}function gd(n,t,e,i){let s=ho(we(n,t,e)),r=ho(we(n,t,i)),o=ho(we(e,i,n)),a=ho(we(e,i,t));return!!(s!==r&&o!==a||s===0&&co(n,e,t)||r===0&&co(n,i,t)||o===0&&co(e,n,i)||a===0&&co(e,t,i))}function co(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ho(n){return n>0?1:n<0?-1:0}function fy(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&gd(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function pr(n,t){return we(n.prev,n,n.next)<0?we(n,t,n.next)>=0&&we(n,n.prev,t)>=0:we(n,t,n.prev)<0||we(n,n.next,t)<0}function py(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function xd(n,t){let e=new mc(n.i,n.x,n.y),i=new mc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Uu(n,t,e,i){let s=new mc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function mr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function mc(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function my(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var _i=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Fu(t),Bu(i,t);let o=t.length;e.forEach(Fu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Bu(i,e[l]);let a=Qx.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Fu(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Bu(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Os=class n extends Be{constructor(t=new Gi([new Ct(.5,.5),new Ct(-.5,.5),new Ct(-.5,-.5),new Ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let u=t[a];o(u)}this.setAttribute("position",new Ae(s,3)),this.setAttribute("uv",new Ae(r,2)),this.computeVertexNormals();function o(a){let l=[],u=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,c=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:gy,y,v=!1,A,R,C,D;p&&(y=p.getSpacedPoints(h),v=!0,c=!1,A=p.computeFrenetFrames(h,!1),R=new nt,C=new nt,D=new nt),c||(g=0,d=0,m=0,x=0);let w=a.extractPoints(u),M=w.shape,S=w.holes;if(!_i.isClockWise(M)){M=M.reverse();for(let W=0,q=S.length;W<q;W++){let N=S[W];_i.isClockWise(N)&&(S[W]=N.reverse())}}let z=_i.triangulateShape(M,S),Z=M;for(let W=0,q=S.length;W<q;W++){let N=S[W];M=M.concat(N)}function U(W,q,N){return q||console.error("THREE.ExtrudeGeometry: vec does not exist"),W.clone().addScaledVector(q,N)}let T=M.length,V=z.length;function X(W,q,N){let xt,mt,Rt,wt=W.x-q.x,Tt=W.y-q.y,kt=N.x-W.x,B=N.y-W.y,k=wt*wt+Tt*Tt,ct=wt*B-Tt*kt;if(Math.abs(ct)>Number.EPSILON){let _t=Math.sqrt(k),St=Math.sqrt(kt*kt+B*B),At=q.x-Tt/_t,Ot=q.y+wt/_t,Lt=N.x-B/St,Pt=N.y+kt/St,$t=((Lt-At)*B-(Pt-Ot)*kt)/(wt*B-Tt*kt);xt=At+wt*$t-W.x,mt=Ot+Tt*$t-W.y;let $=xt*xt+mt*mt;if($<=2)return new Ct(xt,mt);Rt=Math.sqrt($/2)}else{let _t=!1;wt>Number.EPSILON?kt>Number.EPSILON&&(_t=!0):wt<-Number.EPSILON?kt<-Number.EPSILON&&(_t=!0):Math.sign(Tt)===Math.sign(B)&&(_t=!0),_t?(xt=-Tt,mt=wt,Rt=Math.sqrt(k)):(xt=wt,mt=Tt,Rt=Math.sqrt(k/2))}return new Ct(xt/Rt,mt/Rt)}let K=[];for(let W=0,q=Z.length,N=q-1,xt=W+1;W<q;W++,N++,xt++)N===q&&(N=0),xt===q&&(xt=0),K[W]=X(Z[W],Z[N],Z[xt]);let ut=[],st,et=K.concat();for(let W=0,q=S.length;W<q;W++){let N=S[W];st=[];for(let xt=0,mt=N.length,Rt=mt-1,wt=xt+1;xt<mt;xt++,Rt++,wt++)Rt===mt&&(Rt=0),wt===mt&&(wt=0),st[xt]=X(N[xt],N[Rt],N[wt]);ut.push(st),et=et.concat(st)}for(let W=0;W<g;W++){let q=W/g,N=d*Math.cos(q*Math.PI/2),xt=m*Math.sin(q*Math.PI/2)+x;for(let mt=0,Rt=Z.length;mt<Rt;mt++){let wt=U(Z[mt],K[mt],xt);tt(wt.x,wt.y,-N)}for(let mt=0,Rt=S.length;mt<Rt;mt++){let wt=S[mt];st=ut[mt];for(let Tt=0,kt=wt.length;Tt<kt;Tt++){let B=U(wt[Tt],st[Tt],xt);tt(B.x,B.y,-N)}}}let vt=m+x;for(let W=0;W<T;W++){let q=c?U(M[W],et[W],vt):M[W];v?(C.copy(A.normals[0]).multiplyScalar(q.x),R.copy(A.binormals[0]).multiplyScalar(q.y),D.copy(y[0]).add(C).add(R),tt(D.x,D.y,D.z)):tt(q.x,q.y,0)}for(let W=1;W<=h;W++)for(let q=0;q<T;q++){let N=c?U(M[q],et[q],vt):M[q];v?(C.copy(A.normals[W]).multiplyScalar(N.x),R.copy(A.binormals[W]).multiplyScalar(N.y),D.copy(y[W]).add(C).add(R),tt(D.x,D.y,D.z)):tt(N.x,N.y,f/h*W)}for(let W=g-1;W>=0;W--){let q=W/g,N=d*Math.cos(q*Math.PI/2),xt=m*Math.sin(q*Math.PI/2)+x;for(let mt=0,Rt=Z.length;mt<Rt;mt++){let wt=U(Z[mt],K[mt],xt);tt(wt.x,wt.y,f+N)}for(let mt=0,Rt=S.length;mt<Rt;mt++){let wt=S[mt];st=ut[mt];for(let Tt=0,kt=wt.length;Tt<kt;Tt++){let B=U(wt[Tt],st[Tt],xt);v?tt(B.x,B.y+y[h-1].y,y[h-1].x+N):tt(B.x,B.y,f+N)}}}F(),J();function F(){let W=s.length/3;if(c){let q=0,N=T*q;for(let xt=0;xt<V;xt++){let mt=z[xt];bt(mt[2]+N,mt[1]+N,mt[0]+N)}q=h+g*2,N=T*q;for(let xt=0;xt<V;xt++){let mt=z[xt];bt(mt[0]+N,mt[1]+N,mt[2]+N)}}else{for(let q=0;q<V;q++){let N=z[q];bt(N[2],N[1],N[0])}for(let q=0;q<V;q++){let N=z[q];bt(N[0]+T*h,N[1]+T*h,N[2]+T*h)}}i.addGroup(W,s.length/3-W,0)}function J(){let W=s.length/3,q=0;it(Z,q),q+=Z.length;for(let N=0,xt=S.length;N<xt;N++){let mt=S[N];it(mt,q),q+=mt.length}i.addGroup(W,s.length/3-W,1)}function it(W,q){let N=W.length;for(;--N>=0;){let xt=N,mt=N-1;mt<0&&(mt=W.length-1);for(let Rt=0,wt=h+g*2;Rt<wt;Rt++){let Tt=T*Rt,kt=T*(Rt+1),B=q+xt+Tt,k=q+mt+Tt,ct=q+mt+kt,_t=q+xt+kt;Y(B,k,ct,_t)}}}function tt(W,q,N){l.push(W),l.push(q),l.push(N)}function bt(W,q,N){Q(W),Q(q),Q(N);let xt=s.length/3,mt=_.generateTopUV(i,s,xt-3,xt-2,xt-1);at(mt[0]),at(mt[1]),at(mt[2])}function Y(W,q,N,xt){Q(W),Q(q),Q(xt),Q(q),Q(N),Q(xt);let mt=s.length/3,Rt=_.generateSideWallUV(i,s,mt-6,mt-3,mt-2,mt-1);at(Rt[0]),at(Rt[1]),at(Rt[3]),at(Rt[1]),at(Rt[2]),at(Rt[3])}function Q(W){s.push(l[W*3+0]),s.push(l[W*3+1]),s.push(l[W*3+2])}function at(W){r.push(W.x),r.push(W.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return xy(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new dc[s.type]().fromJSON(s)),new n(i,t.options)}},gy={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],u=t[s*3],h=t[s*3+1];return[new Ct(r,o),new Ct(a,l),new Ct(u,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],u=t[i*3],h=t[i*3+1],f=t[i*3+2],c=t[s*3],d=t[s*3+1],m=t[s*3+2],x=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-u)?[new Ct(o,1-l),new Ct(u,1-f),new Ct(c,1-m),new Ct(x,1-p)]:[new Ct(a,1-l),new Ct(h,1-f),new Ct(d,1-m),new Ct(g,1-p)]}};function xy(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Re=class extends Mi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sd,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function uo(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function yy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Us=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},gc=class extends Us{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nh,endingEnd:Nh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Oh:r=t,a=2*e-i;break;case Uh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Oh:o=t,l=2*i-e;break;case Uh:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let u=(i-e)*.5,h=this.valueSize;this._weightPrev=u/(e-a),this._weightNext=u/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,u=l-a,h=this._offsetPrev,f=this._offsetNext,c=this._weightPrev,d=this._weightNext,m=(i-e)/(s-e),x=m*m,g=x*m,p=-c*g+2*c*x-c*m,_=(1+c)*g+(-1.5-2*c)*x+(-.5+c)*m+1,y=(-1-d)*g+(1.5+d)*x+.5*m,v=d*g-d*x;for(let A=0;A!==a;++A)r[A]=p*o[h+A]+_*o[u+A]+y*o[l+A]+v*o[f+A];return r}},xc=class extends Us{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,u=l-a,h=(i-e)/(s-e),f=1-h;for(let c=0;c!==a;++c)r[c]=o[u+c]*f+o[l+c]*h;return r}},yc=class extends Us{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Rn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=uo(e,this.TimeBufferType),this.values=uo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:uo(t.times,Array),values:uo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new yc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new xc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new gc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case yo:e=this.InterpolantFactoryMethodDiscrete;break;case Gl:e=this.InterpolantFactoryMethodLinear;break;case Ta:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return yo;case this.InterpolantFactoryMethodLinear:return Gl;case this.InterpolantFactoryMethodSmooth:return Ta}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&yy(s))for(let a=0,l=s.length;a!==l;++a){let u=s[a];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ta,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,u=t[a],h=t[a+1];if(u!==h&&(a!==1||u!==t[0]))if(s)l=!0;else{let f=a*i,c=f-i,d=f+i;for(let m=0;m!==i;++m){let x=e[f+m];if(x!==e[c+m]||x!==e[d+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,c=o*i;for(let d=0;d!==i;++d)e[c+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,u=0;u!==i;++u)e[l+u]=e[a+u];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=Gl;var $i=class extends Rn{constructor(t,e,i){super(t,e,i)}};$i.prototype.ValueTypeName="bool";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=yo;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var vc=class extends Rn{};vc.prototype.ValueTypeName="color";var _c=class extends Rn{};_c.prototype.ValueTypeName="number";var bc=class extends Us{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),u=t*a;for(let h=u+a;u!==h;u+=4)An.slerpFlat(r,0,o,u-a,o,u,l);return r}},Fo=class extends Rn{InterpolantFactoryMethodLinear(t){return new bc(this.times,this.values,this.getValueSize(),t)}};Fo.prototype.ValueTypeName="quaternion";Fo.prototype.InterpolantFactoryMethodSmooth=void 0;var Xi=class extends Rn{constructor(t,e,i){super(t,e,i)}};Xi.prototype.ValueTypeName="string";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=yo;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Mc=class extends Rn{};Mc.prototype.ValueTypeName="vector";var Ec=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return u.push(h,f),this},this.removeHandler=function(h){let f=u.indexOf(h);return f!==-1&&u.splice(f,2),this},this.getHandler=function(h){for(let f=0,c=u.length;f<c;f+=2){let d=u[f],m=u[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}},vy=new Ec,Sc=class{constructor(t){this.manager=t!==void 0?t:vy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Sc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bo=class extends Ke{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new te(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Fs=class extends Bo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new te(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},sl=new se,Hu=new nt,Vu=new nt,wc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ct(512,512),this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hr,this._frameExtents=new Ct(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Hu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hu),Vu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vu),e.updateMatrixWorld(),sl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(sl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Tc=class extends wc{constructor(){super(new Ro(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Bs=class extends Bo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.shadow=new Tc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Uc="\\[\\]\\.:\\/",_y=new RegExp("["+Uc+"]","g"),Fc="[^"+Uc+"]",by="[^"+Uc.replace("\\.","")+"]",My=/((?:WC+[\/:])*)/.source.replace("WC",Fc),Ey=/(WCOD+)?/.source.replace("WCOD",by),Sy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fc),wy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fc),Ty=new RegExp("^"+My+Ey+Sy+wy+"$"),Ay=["material","materials","bones","map"],Ac=class{constructor(t,e,i){let s=i||Me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Me=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(_y,"")}static parseTrackName(t){let e=Ty.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Ay.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let u=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===u){u=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(u!==void 0){if(t[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let o=t[s];if(o===void 0){let u=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Me.Composite=Ac;Me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Me.prototype.GetterByBindingType=[Me.prototype._getValue_direct,Me.prototype._getValue_array,Me.prototype._getValue_arrayElement,Me.prototype._getValue_toArray];Me.prototype.SetterByBindingTypeAndVersioning=[[Me.prototype._setValue_direct,Me.prototype._setValue_direct_setNeedsUpdate,Me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_array,Me.prototype._setValue_array_setNeedsUpdate,Me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_arrayElement,Me.prototype._setValue_arrayElement_setNeedsUpdate,Me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_fromArray,Me.prototype._setValue_fromArray_setNeedsUpdate,Me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Gv=new Float32Array(1);var Gu=new se,Yi=class{constructor(t,e,i=0,s=1/0){this.ray=new Bi(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new cr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Gu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Gu),this}intersectObject(t,e=!0,i=[]){return Rc(t,this,i,e),i.sort(Wu),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Rc(t[s],this,i,e);return i.sort(Wu),i}};function Wu(n,t){return n.distance-t.distance}function Rc(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Rc(r[o],t,e,!0)}}var gr=class{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Fe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ho=class extends Jn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var yd={type:"change"},Hc={type:"start"},_d={type:"end"},Xo=new Bi,vd=new Sn,Ry=Math.cos(70*od.DEG2RAD),Ne=new nt,un=2*Math.PI,me={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Bc=1e-6,Yo=class extends Ho{constructor(t,e=null){super(t,e),this.state=me.NONE,this.enabled=!0,this.target=new nt,this.cursor=new nt,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:kn.ROTATE,MIDDLE:kn.DOLLY,RIGHT:kn.PAN},this.touches={ONE:ji.ROTATE,TWO:ji.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new nt,this._lastQuaternion=new An,this._lastTargetPosition=new nt,this._quat=new An().setFromUnitVectors(t.up,new nt(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new gr,this._sphericalDelta=new gr,this._scale=1,this._panOffset=new nt,this._rotateStart=new Ct,this._rotateEnd=new Ct,this._rotateDelta=new Ct,this._panStart=new Ct,this._panEnd=new Ct,this._panDelta=new Ct,this._dollyStart=new Ct,this._dollyEnd=new Ct,this._dollyDelta=new Ct,this._dollyDirection=new nt,this._mouse=new Ct,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Cy.bind(this),this._onPointerDown=ky.bind(this),this._onPointerUp=Py.bind(this),this._onContextMenu=Uy.bind(this),this._onMouseWheel=Ly.bind(this),this._onKeyDown=zy.bind(this),this._onTouchStart=Ny.bind(this),this._onTouchMove=Oy.bind(this),this._onMouseDown=Iy.bind(this),this._onMouseMove=Dy.bind(this),this._interceptControlDown=Fy.bind(this),this._interceptControlUp=By.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(yd),this.update(),this.state=me.NONE}update(t=null){let e=this.object.position;Ne.copy(e).sub(this.target),Ne.applyQuaternion(this._quat),this._spherical.setFromVector3(Ne),this.autoRotate&&this.state===me.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=un:i>Math.PI&&(i-=un),s<-Math.PI?s+=un:s>Math.PI&&(s-=un),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Ne.setFromSpherical(this._spherical),Ne.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ne),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Ne.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new nt(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let u=new nt(this._mouse.x,this._mouse.y,0);u.unproject(this.object),this.object.position.sub(u).add(a),this.object.updateMatrixWorld(),o=Ne.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Xo.origin.copy(this.object.position),Xo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Xo.direction))<Ry?this.object.lookAt(this.target):(vd.setFromNormalAndCoplanarPoint(this.object.up,this.target),Xo.intersectPlane(vd,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Bc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Bc||this._lastTargetPosition.distanceToSquared(this.target)>Bc?(this.dispatchEvent(yd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?un/60*this.autoRotateSpeed*t:un/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ne.setFromMatrixColumn(e,0),Ne.multiplyScalar(-t),this._panOffset.add(Ne)}_panUp(t,e){this.screenSpacePanning===!0?Ne.setFromMatrixColumn(e,1):(Ne.setFromMatrixColumn(e,0),Ne.crossVectors(this.object.up,Ne)),Ne.multiplyScalar(t),this._panOffset.add(Ne)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ne.copy(s).sub(this.target);let r=Ne.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(un*this._rotateDelta.x/e.clientHeight),this._rotateUp(un*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(un*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-un*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(un*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-un*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(un*this._rotateDelta.x/e.clientHeight),this._rotateUp(un*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Ct,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function ky(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function Cy(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Py(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(_d),this.state=me.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Iy(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case kn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=me.DOLLY;break;case kn.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=me.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=me.ROTATE}break;case kn.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=me.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=me.PAN}break;default:this.state=me.NONE}this.state!==me.NONE&&this.dispatchEvent(Hc)}function Dy(n){switch(this.state){case me.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case me.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case me.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Ly(n){this.enabled===!1||this.enableZoom===!1||this.state!==me.NONE||(n.preventDefault(),this.dispatchEvent(Hc),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(_d))}function zy(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function Ny(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case ji.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=me.TOUCH_ROTATE;break;case ji.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=me.TOUCH_PAN;break;default:this.state=me.NONE}break;case 2:switch(this.touches.TWO){case ji.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=me.TOUCH_DOLLY_PAN;break;case ji.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=me.TOUCH_DOLLY_ROTATE;break;default:this.state=me.NONE}break;default:this.state=me.NONE}this.state!==me.NONE&&this.dispatchEvent(Hc)}function Oy(n){switch(this._trackPointer(n),this.state){case me.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case me.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case me.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case me.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=me.NONE}}function Uy(n){this.enabled!==!1&&n.preventDefault()}function Fy(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function By(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ei(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Be,u=0;for(let h=0;h<n.length;++h){let f=n[h],c=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),c++}if(c!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,d,h),u+=d}}if(e){let h=0,f=[];for(let c=0;c<n.length;++c){let d=n[c].index;for(let m=0;m<d.count;++m)f.push(d.getX(m)+h);h+=n[c].attributes.position.count}l.setIndex(f)}for(let h in r){let f=bd(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let c=0;c<f;++c){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][c]);let m=bd(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function bd(n){let t,e,i,s=-1,r=0;for(let u=0;u<n.length;++u){let h=n[u];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Ze(o,e,i),l=0;for(let u=0;u<n.length;++u){let h=n[u];if(h.isInterleavedBufferAttribute){let f=l/e;for(let c=0,d=h.count;c<d;c++)for(let m=0;m<e;m++){let x=h.getComponent(c,m);a.setComponent(c+f,m,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var jo=new TextDecoder("utf-8");function Md(n){let t=[],e={},i=0,s=1,r=(o,a)=>{let l=o&255,u=o>>8&255,h=o>>16&255,f=o>>>24&255;for(let c=a;c<n.length-5;c++)if(n[c]===2&&n[c+1]===l&&n[c+2]===u&&n[c+3]===h&&n[c+4]===f)return c;return-1};for(;;){let o=r(s,i);if(o<0)break;let a=o+5,l=0,u=0,h;do h=n[a++],l|=(h&127)<<u,u+=7;while(h>=128&&a<n.length);if(!(l in e)){let f=n[a],c=jo.decode(n.subarray(a+1,a+1+f));f>0&&/^[A-Za-z_][A-Za-z0-9_]*$/.test(c)?(e[l]=c,a+=1+f):e[l]="?"+l}t.push({id:s,pos:o,hend:a,type:e[l]}),i=a,s++}return t.forEach((o,a)=>{o.next=a+1<t.length?t[a+1].pos:n.length}),t}function Hy(n){let t=Md(n),e=new DataView(n.buffer,n.byteOffset,n.byteLength),i=new Map;return t.forEach(s=>{if(s.type!=="Node"||n[s.hend+4]!==3||s.next-s.hend<30)return;let r=e.getFloat64(s.hend+5,!0),o=e.getFloat64(s.hend+13,!0);if(!(!Number.isFinite(r)||!Number.isFinite(o)||Math.abs(r)>1e6||Math.abs(o)>1e6)){for(let a=s.hend+21;a<Math.min(s.next-3,s.hend+70);a++)if(n[a]===3&&n[a+1]===2&&n[a+2]>0&&n[a+2]<9){let l=jo.decode(n.subarray(a+3,a+3+n[a+2]));if(/^[A-Za-z]{0,2}\d{1,3}(:\d{1,2})?$/.test(l)){(i.get(l)||i.set(l,[]).get(l)).push([r,o]);break}}}}),i}var Ed=(n,t)=>{let e=!1;for(let i=0,s=t.length-1;i<t.length;s=i++){let r=t[i],o=t[s];r[1]>n[1]!=o[1]>n[1]&&n[0]<(o[0]-r[0])*(n[1]-r[1])/(o[1]-r[1])+r[0]&&(e=!e)}return e},Vy=(n,t,e)=>{let i=e[0]-t[0],s=e[1]-t[1],r=i*i+s*s||1,o=Math.max(0,Math.min(1,((n[0]-t[0])*i+(n[1]-t[1])*s)/r));return Math.hypot(n[0]-t[0]-i*o,n[1]-t[1]-s*o)},yr=(n,t)=>Ed(n,t)?0:Math.min(...t.map((e,i)=>Vy(n,e,t[(i+1)%t.length]))),Gy=n=>{let t=n.c,e=Math.hypot(t[2]-t[0],t[3]-t[1])||1;return{o:[t[0],t[1]],u:[(t[2]-t[0])/e,(t[3]-t[1])/e]}};function Sd(n,t,e=[]){let i={calc:!1,spans:[],members:e.map((f,c)=>({mi:c,csi:null})),max:null};if(!n||n.length<20)return i;let s=Md(n),r=new DataView(n.buffer,n.byteOffset,n.byteLength);if(!s.some(f=>f.type==="FrameResult"))return i;let o=new Map,a=null;if(s.forEach(f=>{if(f.type==="MemberSpan"){let c=f.hend+4;if(n[c]!==2){a=null;return}let d=n[c+1],m=jo.decode(n.subarray(c+2,c+2+d));a=o.get(m)||o.set(m,{lab:m,csi:-1,n:0}).get(m)}else if(f.type==="MemberSpanResult"&&a&&f.next-f.hend>=72){let c=m=>r.getFloat32(f.hend+m,!0),d=c(64);if(!Number.isFinite(d)||d<0||d>50)return;if(a.n++,d>a.csi){a.csi=d,a.parts=[c(48),c(52),c(56),c(60)],a.at=c(24);let m=n.subarray(f.next-8,f.next),x=m.lastIndexOf(2);a.combo=x>=0&&x+2+m[x+1]<=m.length?jo.decode(m.subarray(x+2,x+2+m[x+1])):""}}else f.type!=="MemberSpanResult"&&(a=null)}),![...o.values()].some(f=>f.n))return i;i.calc=!0;let l=t?Hy(t):new Map,u=e.map(Gy);o.forEach(f=>{if(!f.n)return;let[c,d]=f.lab.replace(/[^\w:-]/g,"").split("-"),m=l.get(c)||[],x=l.get(d)||[],g={lab:f.lab,csi:f.csi,parts:f.parts,at:f.at,combo:f.combo,a:null,b:null,on:[]},p=1/0,_=-1,y=!1;if(m.forEach(v=>x.forEach(A=>{let R=Math.hypot(A[0]-v[0],A[1]-v[1]);R<1||e.forEach((C,D)=>{let{u:w}=u[D],M=Math.abs(((A[0]-v[0])*w[1]-(A[1]-v[1])*w[0])/R),S=yr([(v[0]+A[0])/2,(v[1]+A[1])/2],C.poly)*3+M*R+.2*(yr(v,C.poly)+yr(A,C.poly));S<p&&(p=S,_=D,g.a=v,g.b=A,y=yr([(v[0]+A[0])/2,(v[1]+A[1])/2],C.poly)<25&&M*R<40)})})),_>=0&&y){let v=g.a,A=g.b,R=Math.hypot(A[0]-v[0],A[1]-v[1]),C=Math.max(8,Math.ceil(R/40));e.forEach((D,w)=>{let{o:M,u:S}=u[w],I=Math.abs(((A[0]-v[0])*S[1]-(A[1]-v[1])*S[0])/R);if(w!==_&&I>.06)return;let z=U=>(U[0]-M[0])*S[0]+(U[1]-M[1])*S[1],Z=[];for(let U=0;U<=C;U++){let T=[v[0]+(A[0]-v[0])*U/C,v[1]+(A[1]-v[1])*U/C];(Ed(T,D.poly)||yr(T,D.poly)<8)&&Z.push(z(T))}if(w===_||Z.length>=2){let U=Z.length>=2?[Math.min(...Z),Math.max(...Z)]:[z(v),z(A)].sort((T,V)=>T-V);g.on.push({mi:w,s0:U[0],s1:U[1]})}}),g.on.sort((D,w)=>(w.mi===_)-(D.mi===_))}g.mi=g.on.length?g.on[0].mi:-1,i.spans.push(g)}),e.forEach((f,c)=>{let d=i.spans.flatMap(y=>y.on.filter(v=>v.mi===c).map(v=>({s:y,e:v}))).sort((y,v)=>y.e.s0-v.e.s0);if(!d.length)return;let{o:m,u:x}=u[c],g=f.poly.map(y=>(y[0]-m[0])*x[0]+(y[1]-m[1])*x[1]),p=Math.min(...g),_=Math.max(...g);d.forEach(({e:y},v)=>{y.c0=v?(d[v-1].e.s1+y.s0)/2:p,y.c1=v<d.length-1?(y.s1+d[v+1].e.s0)/2:_}),i.members[c].csi=Math.max(...d.map(y=>y.s.csi)),i.members[c].segs=d.map(({s:y,e:v})=>({lab:y.lab,csi:y.csi,c0:v.c0,c1:v.c1,s0:v.s0,s1:v.s1}))});let h=i.spans.map(f=>f.csi);return i.max=h.length?Math.max(...h):null,i}var vn=new TextDecoder("utf-8");async function Zo(n,t){let e=new DecompressionStream(t),i=new Blob([n]).stream().pipeThrough(e);return new Uint8Array(await new Response(i).arrayBuffer())}async function Wy(n){let t=new Uint8Array(n),e=new DataView(t.buffer,t.byteOffset,t.byteLength),i=t.length-22;for(;i>=0&&e.getUint32(i,!0)!==101010256;)i--;if(i<0)throw new Error("S\xFAbor nie je ZIP / Pamir projekt.");let s=e.getUint16(i+10,!0),r=e.getUint32(i+16,!0),o={};for(let a=0;a<s;a++){let l=e.getUint16(r+10,!0),u=e.getUint32(r+20,!0),h=e.getUint16(r+28,!0),f=e.getUint16(r+30,!0),c=e.getUint16(r+32,!0),d=e.getUint32(r+42,!0),m=vn.decode(t.subarray(r+46,r+46+h));r+=46+h+f+c;let x=e.getUint16(d+26,!0),g=e.getUint16(d+28,!0),p=t.subarray(d+30+x+g,d+30+x+g+u);o[m]=l===0?p:await Zo(p,"deflate-raw")}return o}function $y(n,t){let e=i=>n[t+i].toString(16).padStart(2,"0");return[e(3)+e(2)+e(1)+e(0),e(5)+e(4),e(7)+e(6),e(8)+e(9),[10,11,12,13,14,15].map(e).join("")].join("-")}var Vc=n=>n.length>2&&n[0]===120;function Rd(n){let t=[],e={},i=new DataView(n.buffer,n.byteOffset,n.byteLength),s=0,r=1,o=(a,l)=>{let u=a&255,h=a>>8&255,f=a>>16&255,c=a>>>24&255;for(let d=l;d<n.length-5;d++)if(n[d]===2&&n[d+1]===u&&n[d+2]===h&&n[d+3]===f&&n[d+4]===c)return d;return-1};for(;;){let a=o(r,s);if(a<0)break;let l=a+5,u=0,h=0,f;do f=n[l++],u|=(f&127)<<h,h+=7;while(f>=128);if(!(u in e)){let c=n[l],d=vn.decode(n.subarray(l+1,l+1+c));c>0&&/^[A-Za-z_][A-Za-z0-9_]*$/.test(d)?(e[u]=d,l+=1+c):e[u]="?"+u}t.push({id:r,pos:a,hend:l,type:e[u]}),s=l,r++}return t.forEach((a,l)=>{a.next=l+1<t.length?t[l+1].pos:n.length}),{objs:t,dv:i}}var ke=n=>Number.isFinite(n)&&Math.abs(n)<2e5,kd=new Set([64,192,63,191,65,193,0,62,190,61,189]);function ni(n,t,e,i){let s=[];for(let r=0;r<i;r++){if(!kd.has(t[e+8*r+7]))return null;let o=n.getFloat64(e+8*r,!0);if(!ke(o))return null;s.push(o)}return s}function wd(n,t){let e=n[t+1];return vn.decode(n.subarray(t+2,t+2+e))}function Cd(n,t,e,i,s){let r=new Map;if(i.forEach(a=>r.set(a,[])),!i.size)return r;let o=0;for(let a=0;a<n.length-5;a++){if(n[a]!==1)continue;let l=t.getInt32(a+1,!0),u=r.get(l);if(!u)continue;for(;o+1<e.length&&e[o+1].pos<=a;)o++;let h=e[o];a<h.hend||s&&s.has(h.type)||u.push(a)}return r}var Xy=(n,t)=>{let e=0,i=n.length;for(;e<i;){let s=e+i>>1;n[s]<=t?e=s+1:i=s}return e-1};function Td(n,t){let e=0,i=0;n.forEach((p,_)=>{let y=n[(_+1)%n.length],v=Math.hypot(y[0]-p[0],y[1]-p[1]);v>i&&(i=v,e=_)});let s=n[e],r=n[(e+1)%n.length],o=[(r[0]-s[0])/i,(r[1]-s[1])/i];(o[0]<-1e-9||Math.abs(o[0])<1e-9&&o[1]<0)&&(o=[-o[0],-o[1]]);let a=[-o[1],o[0]],l=n.map(p=>p[0]*o[0]+p[1]*o[1]),u=n.map(p=>p[0]*a[0]+p[1]*a[1]),h=Math.min(...l),f=Math.max(...l),c=Math.min(...u),d=Math.max(...u),m=(c+d)/2,x=(p,_)=>[o[0]*p+a[0]*_,o[1]*p+a[1]*_];return{c:[...x(h,m),...x(f,m)],poly:n,key:t,depth:d-c,len:f-h,real:!0}}function Yy(n){let{objs:t,dv:e}=Rd(n),i=t.map(Y=>Y.pos),s=/EntityName\x02([\s\S])/.exec(vn.decode(n.subarray(0,400))),r="";{let Y=n.indexOf(2,t[1]?t[1].hend:0);r=wd(n,t[1].hend).trim()}let o=[],a=Y=>{let Q=Y.hend;if(n[Q]!==5)return null;let at=n[Q+1],W=[];if(Q+2+16*at>n.length)return null;for(let q=0;q<at;q++){let N=e.getFloat64(Q+2+16*q,!0),xt=e.getFloat64(Q+10+16*q,!0);if(!ke(N)||!ke(xt))return null;W.push([Math.abs(N)<1e-6?0:N,Math.abs(xt)<1e-6?0:xt])}return W},l=new Map(t.map((Y,Q)=>[Y.id,Q])),u=Y=>{if(n[Y.hend]!==1)return 0;let Q=l.get(e.getInt32(Y.hend+1,!0));if(Q==null||t[Q].type!=="MemberPart")return 0;let at=t[Q+1];if(!at||at.type!=="MemberLayer"||at.next-at.hend<4)return 0;let W=e.getInt32(at.hend,!0);return W>=-3&&W<=3?W:0};if(t.forEach((Y,Q)=>{if(Y.type==="ModelMember")for(let at=Q+1;at<Q+6&&at<t.length&&t[at].type!=="ModelMember";at++){if(t[at].type!=="Polygon2D")continue;let W=a(t[at]);if(W&&W.length>=3){let q=u(Y),N=W.map(xt=>xt.map(mt=>Math.round(mt)).join(",")).sort().join("|")+(q?"@"+q:"");if(!o.some(xt=>xt.key===N)){let xt=Td(W,N);q&&(xt.ly=q),o.push(xt)}}break}}),!o.length){let Y=(xt,mt)=>{let Rt=[];for(let wt=0;wt<mt;wt++){let Tt=e.getFloat64(xt+8*wt,!0);if(!(Math.abs(Tt)<1e-6||kd.has(n[xt+8*wt+7]))||!ke(Tt))return null;Rt.push(Math.abs(Tt)<1e-6?0:Tt)}return Rt},Q=xt=>{if(!xt||xt.type!=="Point2DList"||n[xt.hend]!==5)return null;let mt=n[xt.hend+1],Rt=[];for(let wt=0;wt<mt;wt++){let Tt=Y(xt.hend+2+16*wt,2);if(!Tt)return null;Rt.push(Tt)}return Rt.length>=2?Rt:null},at=new Map,W=new Map;t.forEach((xt,mt)=>{if(xt.type==="MemberEndpoint"&&n[xt.hend]===1){let Rt=e.getInt32(xt.hend+1,!0),wt=n[xt.hend+5];if(wt>1)return;for(let Tt=mt+1;Tt<mt+24&&Tt<t.length&&!(t[Tt].type==="MemberEndpoint"||t[Tt].type==="MemberPartCollection"||t[Tt].type==="Member");Tt++){let kt=Q(t[Tt]);if(kt){(at.get(Rt)||at.set(Rt,[]).get(Rt))[wt]=kt;break}}}if(xt.type==="MemberPartCollection"&&n[xt.hend]===1){let Rt=e.getInt32(xt.hend+1,!0),wt=[];for(let Tt=mt+1;Tt<mt+30&&Tt<t.length;Tt++){let kt=t[Tt].type;if(kt==="MemberPartCollection"||kt==="MemberEndpoint"||kt==="Member")break;if(kt!=="MemberPart")continue;let B=t[Tt],k=[];for(let ct=B.hend;ct<B.next-32&&k.length<8;ct++)if(n[ct]===3){let _t=Y(ct+1,4);_t&&_t.some(St=>Math.abs(St)>.5)&&(k.some(St=>St.every((At,Ot)=>Math.abs(At-_t[Ot])<.05))||k.push(_t),ct+=32)}k.length>=3&&wt.push(k)}wt.length&&W.set(Rt,wt)}});let q=(xt,mt)=>Math.hypot(xt[0]-mt[0],xt[1]-mt[1]),N=(xt,mt)=>xt[0]*mt[0]+xt[1]*mt[1];W.forEach((xt,mt)=>{let Rt=at.get(mt)||[];xt.forEach(wt=>{let Tt=wt.slice(1,5),kt=P=>{let L=P[2]-P[0],H=P[3]-P[1],lt=Math.hypot(L,H)||1;return[L/lt,H/lt]},B=kt(Tt[0]),k=[-B[1],B[0]],ct=P=>P[0]*k[0]+P[1]*k[1],_t=null,St=null,At=-1;for(let P of Tt)for(let L of Tt){let H=ct(L)-ct(P);H>At&&Math.abs(kt(P)[0]*kt(L)[1]-kt(P)[1]*kt(L)[0])<.001&&Math.abs(N(kt(P),kt(L))-1)<.001&&(At=H,_t=P,St=L)}if(!_t||At<5)return;let Ot=[_t[0],_t[1]],Lt=[_t[2],_t[3]],Pt=[St[0],St[1]],$t=[St[2],St[3]],$=(P,L)=>{for(let H of Rt){if(!H)continue;let lt=H[0],ht=H[H.length-1];if(q(lt,P)<.6&&q(ht,L)<.6)return H;if(q(ht,P)<.6&&q(lt,L)<.6)return H.slice().reverse()}return[P,L]},b=[...$(Pt,Ot),...$(Lt,$t)].filter((P,L,H)=>q(P,H[(L+1)%H.length])>.05),E=b.map(P=>P.map(L=>Math.round(L)).join(",")).sort().join("|");b.length>=3&&!o.some(P=>P.key===E)&&o.push(Td(b,E))})})}o.length||t.filter(Y=>Y.type==="MemberPart").forEach(Y=>{let Q=[];for(let Tt=Y.hend;Tt<Y.next-32&&Q.length<6;Tt++)if(n[Tt]===3){let kt=ni(e,n,Tt+1,4);kt&&kt.some(B=>Math.abs(B)>.5)&&(Q.some(B=>B.every((k,ct)=>Math.abs(k-kt[ct])<.05))||Q.push(kt),Tt+=32)}let at,W,q;if(Q.length>=3)[at,W,q]=Q;else if(Q.length===2)[W,q]=Q,at=W.map((Tt,kt)=>(Tt+q[kt])/2);else if(Q.length===1){let Tt=Q[0],kt=Math.hypot(Tt[2]-Tt[0],Tt[3]-Tt[1])||1,B=[-(Tt[3]-Tt[1])/kt,(Tt[2]-Tt[0])/kt],k=95,ct=B[1]<0?-1:1;W=Tt,q=[Tt[0]+B[0]*k*ct,Tt[1]+B[1]*k*ct,Tt[2]+B[0]*k*ct,Tt[3]+B[1]*k*ct],at=W.map((_t,St)=>(_t+q[St])/2)}else return;let N=[[W[0],W[1]],[W[2],W[3]],[q[2],q[3]],[q[0],q[1]]],xt=Math.hypot(at[2]-at[0],at[3]-at[1])||1,mt=[-(at[3]-at[1])/xt,(at[2]-at[0])/xt],Rt=N.map(Tt=>Tt[0]*mt[0]+Tt[1]*mt[1]),wt=N.map(Tt=>Tt.map(kt=>Math.round(kt)).join(",")).join("|");o.some(Tt=>Tt.key===wt)||o.push({c:at,poly:N,key:wt,depth:Math.max(...Rt)-Math.min(...Rt),est:Q.length===1})});let h={};t.filter(Y=>Y.type==="NailplateConnector").forEach(Y=>{let Q=e.getFloat64(Y.hend+32,!0),at=e.getFloat64(Y.hend+40,!0);h[Y.id]={name:wd(n,Y.hend+48),w:Q,l:at,pos:Y.pos,hend:Y.hend,next:Y.next,pg:$y(n,Y.hend+16)}});let f=[];{let Y=Cd(n,e,t,new Set(Object.keys(h).map(Number)));Object.entries(h).forEach(([Q,at])=>{f.push([at.pos,at]),Y.get(+Q).forEach(W=>f.push([W,at]))})}f.sort((Y,Q)=>Y[0]-Q[0]);let c=[],d=[];{let Y=[],Q=!1;t.forEach(at=>{let W=at.type;if(W==="PlateAreaNode")Y=[],Q=!1;else if(W==="WoodPlateOverlap")Q=!0;else if(W==="Polygon2D"&&Q){if(Q=!1,n[at.hend]===5){let q=n[at.hend+1],N=[];for(let xt=0;xt<q;xt++)N.push([e.getFloat64(at.hend+2+16*xt,!0),e.getFloat64(at.hend+10+16*xt,!0)]);Y.push(N)}}else W==="PlateCenterNode"&&(c.push([e.getFloat64(at.hend+5,!0),e.getFloat64(at.hend+13,!0)]),d.push(Y),Y=[])})}let m=Y=>{let Q=n.subarray(Y.hend,Y.next);for(let at=140;at<Q.length-28;at++)if(Q[at]===3&&Q[at+1]>=3&&Q[at+1]<=6&&Q[at+2]===3&&Q[at+3]===3){let W=new DataView(Q.buffer,Q.byteOffset+at+20,8).getFloat64(0,!0);return ke(W)?W:null}return null},x=(Y,Q,at,W)=>{let q=Q.flat();if(!q.length)return 0;let N=new Set;Q.forEach(mt=>mt.forEach((Rt,wt)=>{let Tt=mt[(wt+1)%mt.length];Math.hypot(Tt[0]-Rt[0],Tt[1]-Rt[1])>3&&N.add(Math.round((Math.atan2(Tt[1]-Rt[1],Tt[0]-Rt[0])*180/Math.PI%180+180)%180*1e3)/1e3)}));let xt=null;return N.forEach(mt=>[mt,(mt+90)%180].forEach(Rt=>{let wt=Rt*Math.PI/180,Tt=[Math.cos(wt),Math.sin(wt)],kt=[-Tt[1],Tt[0]],B=0;for(let k of q){let ct=(k[0]-Y[0])*Tt[0]+(k[1]-Y[1])*Tt[1],_t=(k[0]-Y[0])*kt[0]+(k[1]-Y[1])*kt[1];if(Math.abs(ct)>W/2+.6||Math.abs(_t)>at/2+.6)return;(Math.abs(Math.abs(ct)-W/2)<.6||Math.abs(Math.abs(_t)-at/2)<.6)&&B++}(!xt||B>xt[1])&&(xt=[Rt,B])})),xt?xt[0]:0};Object.values(h).forEach(Y=>{Y.ang=m(Y)});let g=f.map(([Y,Q],at)=>{let W=c[at]||null,q=Y===Q.pos;return{type:Q.name,w:Q.w,l:Q.l,pg:Q.pg,at:W,a:W?q&&Q.ang!=null?Q.ang:x(W,d[at]||[],Q.w,Q.l):0}}),p=vn.decode(n),_=(p.match(/(\d{1,2},\d{1,2})°/)||[])[1]||"",y=(p.match(/\x02\x05(GL\d\d[hc])/)||p.match(/\x02\x03(C\d\d)/)||[])[1]||"",v=[...new Set(p.match(/Řezivo \d+/g)||[])],A=o.flatMap(Y=>Y.poly.map(Q=>Q[0])),R=o.flatMap(Y=>Y.poly.map(Q=>Q[1])),C=Math.min(Math.max(...R),...o.filter(Y=>{let Q=Math.abs(Y.c[2]-Y.c[0]);return Q>1&&Math.abs(Y.c[3]-Y.c[1])<.035*Q}).map(Y=>Math.min(...Y.poly.map(Q=>Q[1])))),D=[Math.min(...A),Math.min(...R),Math.max(...A),Math.max(...R)],w=o.filter(Y=>Math.abs(Y.c[3]-Y.c[1])<.035*Math.abs(Y.c[2]-Y.c[0])&&Math.min(Y.c[1],Y.c[3])<C+200),M=w.length?[Math.min(...w.flatMap(Y=>[Y.c[0],Y.c[2]])),Math.max(...w.flatMap(Y=>[Y.c[0],Y.c[2]]))]:[D[0],D[2]],S=+(_||"0").replace(",","."),I=(()=>{let Y=o.filter(W=>Math.abs(W.c[2]-W.c[0])>.1*Math.abs(W.c[3]-W.c[1])).flatMap(W=>W.poly).slice().sort((W,q)=>W[0]-q[0]||W[1]-q[1]),Q=(W,q,N)=>(q[0]-W[0])*(N[1]-W[1])-(q[1]-W[1])*(N[0]-W[0]),at=[];return Y.slice().reverse().forEach(W=>{for(;at.length>=2&&Q(at[at.length-2],at[at.length-1],W)<=0;)at.pop();at.push(W)}),at})(),z=Y=>I.some((Q,at)=>{if(at===I.length-1)return!1;let W=I[at+1],q=[W[0]-Q[0],W[1]-Q[1]],N=q[0]*q[0]+q[1]*q[1]||1e-9,xt=Math.max(0,Math.min(1,((Y[0]-Q[0])*q[0]+(Y[1]-Q[1])*q[1])/N));return Math.hypot(Y[0]-Q[0]-q[0]*xt,Y[1]-Q[1]-q[1]*xt)<3}),Z=Y=>{let Q=Y.poly;for(let at=0;at<Q.length;at++){let W=Q[at],q=Q[(at+1)%Q.length];if(Math.hypot(q[0]-W[0],q[1]-W[1])>150&&z(W)&&z(q))return!0}return!1},U=Y=>Math.abs(Y.c[2]-Y.c[0])<.1*Math.abs(Y.c[3]-Y.c[1]),T=(Y,Q)=>{let at=-1/0;for(let W=0;W<Y.length;W++){let q=Y[W],N=Y[(W+1)%Y.length];(q[0]-Q)*(N[0]-Q)>0||q[0]===N[0]||(at=Math.max(at,q[1]+(N[1]-q[1])*(Q-q[0])/(N[0]-q[0])))}return at},V=Y=>{let Q=Y.poly.map(xt=>xt[0]),at=Math.min(...Q),W=Math.max(...Q),q=0,N=0;for(let xt=1;xt<6;xt++){let mt=at+(W-at)*xt/6,Rt=T(Y.poly,mt);isFinite(Rt)&&(N++,o.some(wt=>wt!==Y&&!U(wt)&&T(wt.poly,mt)>Rt+5)||q++)}return N&&q>=N*.6};o.forEach(Y=>{let Q=Y.c,at=Q[2]-Q[0],W=Q[3]-Q[1],q=Math.hypot(at,W)||1,N=[at/q,W/q];if(!Y.real){let Tt=Y.poly.map(kt=>kt[0]*N[0]+kt[1]*N[1]);Y.len=Math.max(...Tt)-Math.min(...Tt)}let xt=Math.abs(Math.atan2(W,at)*180/Math.PI)%180,mt=Math.min(xt,180-xt),Rt=Math.min(Q[1],Q[3]),wt=Math.max(Q[1],Q[3]);mt>85?Y.kind=Math.min(Math.abs(Q[0]-M[0]),Math.abs(Q[0]-M[1]))<220?"Koncov\xE1 vertik\xE1la":"Svislica":mt<2&&Rt<C+200?Y.kind="Doln\xFD p\xE1s":S&&Math.abs(mt-S)<3||mt<2&&wt>D[3]-250||mt<75&&(Z(Y)||V(Y))?Y.kind="Horn\xFD p\xE1s":Y.kind="Diagon\xE1la"});{let Y=0,Q=0,at=0;o.slice().sort((W,q)=>Math.min(W.c[0],W.c[2])-Math.min(q.c[0],q.c[2])).forEach(W=>{W.label=W.kind==="Horn\xFD p\xE1s"?"O"+ ++Y:W.kind==="Doln\xFD p\xE1s"?"U"+ ++Q:String(++at)})}let X={},K={};t.forEach(Y=>{if(Y.type!=="RectangularMaterialProfile")return;let Q=[];for(let at=Y.hend;at<Y.next-7&&Q.length<2;at++){let W=e.getFloat64(at,!0);W>=20&&W<=400&&Number.isInteger(W*2)&&(Q.push(W),at+=7)}Q.length===2&&(X[Q[1]]=(X[Q[1]]||0)+1,K[Q[0]]=(K[Q[0]]||0)+1)});let ut=+Object.keys(X).sort((Y,Q)=>X[Q]-X[Y])[0]||45,st=Math.min(...Object.keys(X).map(Number)),et=st>=20&&ut>st+5?ut/st:1,vt=Math.abs(et-Math.round(et))<.02?Math.round(et):1,F=Object.keys(K).map(Number),J=o.length&&F.length&&o.every(Y=>Math.abs(Y.depth-ut)<1.5)&&F.every(Y=>Y>ut+5);if(J){let Y=+Object.keys(K).sort((Q,at)=>K[at]-K[Q])[0];o.forEach(Q=>{Q.sd=Y}),ut=Y}if(g.some(Y=>!Y.at)){let Y=[],Q=W=>{let q=W.c,N=Math.hypot(q[2]-q[0],q[3]-q[1])||1;return{a:[q[0],q[1]],b:[q[2],q[3]],u:[(q[2]-q[0])/N,(q[3]-q[1])/N]}};o.forEach((W,q)=>o.forEach((N,xt)=>{if(xt<=q||W.kind!==N.kind||!/pás/.test(W.kind||""))return;let mt=Q(W),Rt=Q(N);if(!(Math.abs(mt.u[0]*Rt.u[1]-mt.u[1]*Rt.u[0])>.02))for(let wt of[mt.a,mt.b])for(let Tt of[Rt.a,Rt.b])Math.hypot(wt[0]-Tt[0],wt[1]-Tt[1])<30&&Y.push({at:[(wt[0]+Tt[0])/2,(wt[1]+Tt[1])/2],a:(Math.atan2(mt.u[1],mt.u[0])*180/Math.PI%180+180)%180})})),Y.sort((W,q)=>W.at[0]-q.at[0]);let at=0;g.forEach(W=>{!W.at&&at<Y.length&&(W.at=Y[at].at,W.a=Y[at].a,W.guess=!0,at++)})}let it=0,tt=[];t.forEach((Y,Q)=>{if(Y.type!=="SiteCut")return;let at=t.slice(Q+1,Q+12).find(W=>W.type==="FrameOwnership");if(at)for(let W=at.hend;W<at.next-2;W++){if(n[W]!==5)continue;let q=n[W+1];if(q<3||q>16||W+2+16*q>at.next)continue;let N=[];for(let xt=0;xt<q;xt++){let mt=e.getFloat64(W+2+16*xt,!0),Rt=e.getFloat64(W+10+16*xt,!0);if(!ke(mt)||!ke(Rt)||Math.abs(mt)>3e4||Math.abs(Rt)>3e4){N.length=0;break}N.push([Math.round(mt*10)/10,Math.round(Rt*10)/10])}if(N.length===q){tt.push(N);break}}});let bt=t.some(Y=>Y.type==="BracingFrameWebPattern");return{name:r,members:o,plates:g,runner:it,brace:bt,site:tt.length?tt:void 0,th:ut,ply:vt>1&&!J?vt:void 0,pitch:_.replace(",","."),mat:y,nMembers:v.length||o.length,box:[Math.min(...A),Math.min(...R),Math.max(...A),Math.max(...R)]}}function jy(n){let t=(a,l)=>{let u=[(a[0][0]+a[1][0])/2,(a[0][1]+a[1][1])/2],h=[(l[0][0]+l[1][0])/2,(l[0][1]+l[1][1])/2],f=[h[0]-u[0],h[1]-u[1]],c=x=>Math.sign((x[0]-u[0])*f[1]-(x[1]-u[1])*f[0]),[d,m]=c(l[0])===c(a[0])?[l[0],l[1]]:[l[1],l[0]];return[a[0],a[1],m,d]},e=(a,l,u)=>{let h=1/0;return u.forEach(f=>f.forEach((c,d)=>{let m=f[(d+1)%f.length],x=m[0]-c[0],g=m[1]-c[1],p=l[0]*g-l[1]*x;if(Math.abs(p)<1e-9)return;let _=((c[0]-a[0])*g-(c[1]-a[1])*x)/p,y=((c[0]-a[0])*l[1]-(c[1]-a[1])*l[0])/p;_>15&&y>=-1e-6&&y<=1.000001&&_<h&&(h=_)})),h},i=n.filter(a=>a.e[0]&&a.e[1]).map(a=>({id:a.id,poly:t(a.e[0],a.e[1])})),s=i.flatMap(a=>a.poly),r=s.length?s.reduce((a,l)=>a+l[0],0)/s.length:0,o=s.length?s.reduce((a,l)=>a+l[1],0)/s.length:0;for(let a=0;a<3;a++)n.forEach(l=>{if(i.some(y=>y.id===l.id))return;let u=l.e[0]||l.e[1];if(!u)return;let h=[(u[0][0]+u[1][0])/2,(u[0][1]+u[1][1])/2],f=Math.hypot(u[1][0]-u[0][0],u[1][1]-u[0][1]),c=[-(u[1][1]-u[0][1])/f,(u[1][0]-u[0][0])/f],d=i.map(y=>y.poly),m=e(h,c,d),x=e(h,[-c[0],-c[1]],d),g=null,p=1/0;if(m<1/0&&x<1/0?[g,p]=(r-h[0])*c[0]+(o-h[1])*c[1]>=0?[c,m]:[[-c[0],-c[1]],x]:m<1/0?[g,p]=[c,m]:x<1/0&&([g,p]=[[-c[0],-c[1]],x]),!g||p>3e4)return;{let y=(A,R)=>Math.hypot(A[0]-R[0],A[1]-R[1])<3,v=i.find(A=>u.every(R=>A.poly.some(C=>y(R,C))));if(v){let A=0,R=0;v.poly.forEach((S,I)=>{let z=v.poly[(I+1)%v.poly.length],Z=Math.hypot(z[0]-S[0],z[1]-S[1]);Z>R&&(R=Z,A=I)});let C=v.poly[A],D=v.poly[(A+1)%v.poly.length],w=[(D[0]-C[0])/R,(D[1]-C[1])/R],M=Math.abs(c[0]*w[0]+c[1]*w[1]);if(M>.2&&M<.98){let S=[-w[1],w[0]];S[0]*g[0]+S[1]*g[1]<0&&(S=[-S[0],-S[1]]);let I=e(h,S,d.filter(z=>z!==v.poly));if(I<3e4){let z=T=>T[0]*S[0]+T[1]*S[1],Z=z(h)+I,U=u.map(T=>[T[0]+S[0]*(Z-z(T)),T[1]+S[1]*(Z-z(T))]);i.push({id:l.id,poly:[u[0],u[1],U[1],U[0]],est:!0});return}}}}{let y=(l.tg||[]).find(A=>A!=null&&A!==l.id),v=y!=null?i.find(A=>A.id===y):null;if(v){let A=e(h,c,[v.poly]),R=e(h,[-c[0],-c[1]],[v.poly]);(A<3e4||R<3e4)&&([g,p]=A<=R?[c,A]:[[-c[0],-c[1]],R])}}let _=u.map(y=>[y[0]+g[0]*p,y[1]+g[1]*p]);i.push({id:l.id,poly:t(u,_),est:!0})});return i.map(a=>{let l=n.find(f=>f.id===a.id)||{},u={poly:a.poly,est:!!a.est,sup:!!l.sup,zb:l.zb,zt:l.zt},h=l.prof;if(h){let f=(l.zt||0)+h.base;if(!h.P.length)u.zt=f;else{let c=l.r||[],d=a.poly,m=[d.reduce((_,y)=>_+y[0],0)/d.length,d.reduce((_,y)=>_+y[1],0)/d.length],x=c[0],g=c[1];if(!x||!g){let _=x||g,y=0,v=0;d.forEach((z,Z)=>{let U=d[(Z+1)%d.length],T=Math.hypot(U[0]-z[0],U[1]-z[1]);T>v&&(v=T,y=Z)});let A=[(d[(y+1)%d.length][0]-d[y][0])/v,(d[(y+1)%d.length][1]-d[y][1])/v],R=d.map(z=>(z[0]-_[0])*A[0]+(z[1]-_[1])*A[1]),C=Math.abs(Math.min(...R))>Math.abs(Math.max(...R))?-1:1,D=C<0?Math.min(...R):Math.max(...R),w=[_[0]+A[0]*D,_[1]+A[1]*D],M=(z,Z,U)=>{let T=U[0]-Z[0],V=U[1]-Z[1],X=T*T+V*V||1,K=Math.max(0,Math.min(1,((z[0]-Z[0])*T+(z[1]-Z[1])*V)/X));return Math.hypot(z[0]-Z[0]-T*K,z[1]-Z[1]-V*K)},S=(l.tg||[])[x?1:0];if(S==null){let z=i.find(Z=>Z.id!==a.id&&Z.poly.some((U,T)=>M(w,U,Z.poly[(T+1)%Z.poly.length])<5));z&&(S=z.id)}let I=S!=null?n.find(z=>z.id===S):null;if(I&&I.r&&I.r[0]&&I.r[1]){let z=I.r[0],Z=[I.r[1][0]-z[0],I.r[1][1]-z[1]],U=A[0]*Z[1]-A[1]*Z[0];if(Math.abs(U)>1e-9){let T=((z[0]-_[0])*Z[1]-(z[1]-_[1])*Z[0])/U;Math.abs(T-D)<1e3&&(w=[_[0]+A[0]*T,_[1]+A[1]*T])}}x?g=w:(x=w,g=_)}let p=Math.hypot(g[0]-x[0],g[1]-x[1]);if(p>1){let _=[(g[0]-x[0])/p,(g[1]-x[1])/p];u.tp=h.P.map(([y,v])=>[x[0]+_[0]*y,x[1]+_[1]*y,f+v]),u.zt=Math.max(...u.tp.map(y=>y[2]))}else u.zt=f+Math.max(...h.P.map(_=>_[1]))}}return l.lay&&(u.pl=l.lay.pw>1?Math.round(l.lay.pw):0,u.ph=l.lay.ph,u.gap=l.lay.gap),u})}var Ad=(n,t)=>{let e=n[0]-t[0],i=n[1]-t[1],s=Math.hypot(e,i)||1;return[e/s,i/s]};function Zy(n){let{objs:t,dv:e}=Rd(n),i=new Map(t.map(T=>[T.id,T])),s=(T,V)=>{let X=[];for(let K=T.hend;K<T.next-16;K++)if(n[K]===3){let ut=ni(e,n,K+1,2);if(ut&&(Math.abs(ut[0])>.5||Math.abs(ut[1])>.5)&&(X.push(ut),K+=16,X.length>=V))break}return X},r=new Map;t.filter(T=>T.type==="Ridge").forEach(T=>{let V=s(T,2);if(V.length===2&&Math.hypot(V[1][0]-V[0][0],V[1][1]-V[0][1])>1){let X=V.map(K=>K.map(ut=>Math.round(ut)).join(",")).sort().join("|");r.set(X,V)}});let o=[...r.values()].flat(),a=o.length?[Math.min(...o.map(T=>T[0])),Math.min(...o.map(T=>T[1])),Math.max(...o.map(T=>T[0])),Math.max(...o.map(T=>T[1]))]:[-1e5,-1e5,1e5,1e5],l=T=>T[0]>=a[0]-20&&T[0]<=a[2]+20&&T[1]>=a[1]-20&&T[1]<=a[3]+20&&!(Math.abs(T[0])<5&&Math.abs(T[1])<20),u=T=>{let V=T.hend,X=n[V+1],K=vn.decode(n.subarray(V+2,V+2+X));V+=2+X;let ut="";if(n[V]===2){let vt=n[V+1];ut=vn.decode(n.subarray(V+2,V+2+vt)),V+=2+vt}else V+=2;let st=e.getInt32(V,!0),et=e.getInt32(V+4,!0);return K+(st>1&&st<6?String(et).padStart(st,"0"):et)+ut},h=new Map,f=new Map;t.forEach((T,V)=>{if(T.type!=="FrameProxy")return;let X=[];for(let K=V+1;K<V+8&&K<t.length;K++)if(t[K].type==="EndJointStyle"&&X.push(n[t[K].hend]),t[K].type==="TrussMark"){let ut=u(t[K]);h.set(T.id,ut),X.length===2&&f.set(ut,X.map(st=>st===0));break}});let c=new Map,d=t.map((T,V)=>[T,V]).filter(([T])=>T.type==="LayoutFrameEndpoint"&&n[T.hend]===1),m=T=>n.subarray(T.hend,T.next),x=(T,V)=>{let X=new DataView(T.buffer,T.byteOffset+V+1,16),K=[X.getFloat64(0,!0),X.getFloat64(8,!0)];return ke(K[0])&&ke(K[1])?K:null},g=T=>{if(!T||T.type!=="Point2DList")return null;let V=m(T);if(V[0]!==5||V[1]!==2||V.length<34)return null;let X=x(V,1),K=x(V,17);return X&&K?[X,K]:null};d.forEach(([T,V])=>{let X=e.getInt32(T.hend+1,!0),K=n[T.hend+5],ut=i.get(X);if(!ut||ut.type!=="LayoutFrame"||K>1)return;let st=m(T),et={kind:null,P:null,C:null,host:null};st.length>=28&&st[6]===1&&st[11]===3&&(et.kind="pt",et.P=x(st,11),et.C=g(t[V+1]));let vt=t[V+1],F=vt?vt.type:"";if(F==="LayoutFrameRoofLink"){et.kind=et.kind||"roof";for(let it=V+2;it<V+5&&it<t.length;it++)if(t[it].type==="SurfaceLinkData"){let tt=m(t[it]);tt.length>=17&&tt[tt.length-17]===3&&(et.P=et.P||x(tt,tt.length-17)),et.C=et.C||g(t[it+1]);break}}else if(F==="LayoutFrameSideLink"){et.kind=et.kind||"side";let it=t[V+2];if(it&&it.type==="EntityNotifications"){let tt=m(it);tt.length>=31&&tt[8]===1&&tt[14]===3?(et.host=e.getInt32(it.hend+9,!0),et.side=tt[13],et.P=et.P||x(tt,14),et.C=et.C||g(t[V+3])):t[V+3]&&t[V+3].type==="LayoutFrame"&&(et.host=t[V+3].id,et.inline=!0)}}else if(F==="LayoutFrameEndLink"){et.kind=et.kind||"end";for(let it=V+2;it<V+5&&it<t.length&&t[it].type!=="LayoutFrameEndpoint";it++)if(t[it].type==="Point2DList"){et.C=et.C||g(t[it]);break}}if(!et.P&&/Link$/.test(F)){let it=t[V+2];if(it&&it.type==="EntityNotifications"){let tt=m(it);tt.length>=25&&tt[8]===3&&(et.P=x(tt,8))}}if(et.C&&(et.P=[(et.C[0][0]+et.C[1][0])/2,(et.C[0][1]+et.C[1][1])/2]),!et.P&&!et.host){let it=(d.find(([tt])=>tt.pos>T.pos)||[{pos:T.pos+3e3}])[0].pos;for(let tt=V+1;tt<V+7&&tt<t.length&&t[tt].pos<it;tt++){let bt=g(t[tt]);if(bt&&l([(bt[0][0]+bt[1][0])/2,(bt[0][1]+bt[1][1])/2])){et.C=bt,et.P=[(bt[0][0]+bt[1][0])/2,(bt[0][1]+bt[1][1])/2],et.fb=!0;break}}if(!et.P){for(let tt=T.hend;tt<it-17;tt++)if(n[tt]===3){let bt=ni(e,n,tt+1,2);if(bt&&l(bt)){et.P=bt,et.fb=!0;break}}}}let J=c.get(X)||{id:X,ends:[],e:[],rel:[],w:45};J.e[K]=et,et.P&&(J.ends[K]=et.P,J.rel[K]=!et.fb,et.fb&&(J.fb=!0)),c.set(X,J)});let p=[],_=t.map(T=>T.pos),y=new Set(["FrameEuroCodeProperties","WallPanelLayerDataCollection","CassetteProxy","FrameProxy","TrussMark"]);d.forEach(([T])=>{let V=e.getInt32(T.hend+1,!0);c.has(V)&&n[T.hend+5]===1&&p.push([T.pos,"E",V])});{let T=Cd(n,e,t,new Set(h.keys()),y);h.forEach((V,X)=>{p.push([i.get(X).pos,"P",V]),T.get(X).forEach(K=>p.push([K,"P",V]))})}p.sort((T,V)=>T[0]-V[0]);{let T=t.filter(K=>K.type==="CeilingLevel"&&n[K.hend]===1).map(K=>[K.pos,e.getInt32(K.hend+1,!0)]).filter(([,K])=>c.has(K)),V=T.map(K=>K[0]),X=p.filter(K=>K[1]==="P");X.forEach((K,ut)=>{let st=Xy(V,K[0])+1;if(st>=T.length)return;let et=ut+1<X.length?X[ut+1][0]:1/0;if(T[st][0]>et)return;let vt=c.get(T[st][1]);vt&&!vt.tm&&(vt.tm=K[2],K.used=!0)})}let v=[];p.forEach(T=>{let[,V,X]=T;if(V==="E")c.get(X).tm||v.push(X);else if(!T.used&&v.length){let K=c.get(v.pop());K&&!K.tm&&(K.tm=X)}}),t.forEach((T,V)=>{if(T.type!=="InsertionPoint"||n[T.hend]!==1)return;let X=c.get(e.getInt32(T.hend+1,!0));if(X)for(let K=V+1;K<V+4&&K<t.length;K++){let ut=t[K],st=ut.hend;if(ut.type==="BracingRafterOrigin"&&ut.next-st>=21){let et=e.getFloat64(st+5,!0),vt=e.getFloat64(st+13,!0);ke(et)&&ke(vt)&&(X.bro=[et,vt],Math.abs(vt-et)>.5&&(X.zr=[et,vt]))}if(ut.type==="LockedOriginPoint"&&n[st]===3){let et=ni(e,n,st+1,3);if(et&&(X.lp=et),et&&Math.abs(et[2])>.05&&(X.zo=et),et&&n[st+25]===3){let vt=ni(e,n,st+26,2),F=ni(e,n,st+42,2);vt&&F&&Math.hypot(F[0]-vt[0],F[1]-vt[1])>50&&(X.lop=[vt,F])}break}}});let A=T=>{let V=Ad(T.ends[1],T.ends[0]);for(let X of T.e)if(X&&X.C){let K=Math.abs((X.C[1][0]-X.C[0][0])*V[1]-(X.C[1][1]-X.C[0][1])*V[0]);if(K>39&&K<400)return Math.round(K*2)/2}return 0};c.forEach(T=>{if(T.ends[0]&&T.ends[1]){let V=A(T);V&&(T.w=V,T.wc=!0)}}),c.forEach(T=>{if(!T.lop)return;let V=Ad(T.lop[1],T.lop[0]),X=[-V[1],V[0]],K=(vt,F)=>[(vt[0]-F[0])*X[0]+(vt[1]-F[1])*X[1],(vt[0]-F[0])*V[0]+(vt[1]-F[1])*V[1]],ut=[0,1].filter(vt=>T.e[vt]&&T.e[vt].P&&!T.e[vt].fb&&/^(roof|pt|side)$/.test(T.e[vt].kind)).map(vt=>K(T.e[vt].P,T.lop[vt])),st=ut.length&&ut.every(([vt,F])=>Math.abs(F)<.5&&Math.abs(vt)<T.w/2+.5&&Math.abs(vt-ut[0][0])<.5)?ut[0][0]:0,et=T.lop.map(vt=>[vt[0]+X[0]*st,vt[1]+X[1]*st]);[0,1].forEach(vt=>{let F=T.ends[vt],J=et[vt];if(F&&Math.hypot(F[0]-J[0],F[1]-J[1])<.5){T.e[vt]&&(T.e[vt].fb=!1);return}T.ends[vt]=J,T.rel[vt]=!0,T.e[vt]?(T.e[vt].C0=T.e[vt].C,T.e[vt].C=null,T.e[vt].fb=!1):T.e[vt]={kind:"lop"},T.lopfix=!0}),T.e.every(vt=>!vt||!vt.fb)&&(T.fb=!1)});let R=T=>{let V=i.get(T);if(!V)return"";let X=vn.decode(n.subarray(V.hend,V.hend+120)),K=/R[áa]m P[ůu]dorysu \d+/.exec(X);return K?K[0]:""},C=[...c.values()].map(T=>({...T,name:R(T.id),sq:f.get(T.tm)})),D=new Map;t.forEach((T,V)=>{if(T.type!=="WallEndpoint"||n[T.hend]!==1)return;let X=e.getInt32(T.hend+1,!0),K=n[T.hend+5],ut=i.get(X);if(!ut||ut.type!=="Wall2D"||K>1)return;let st=D.get(X)||{id:X,e:[]};D.set(X,st),t[V+1]&&t[V+1].type==="WallSideLink"&&((st.sl=st.sl||[])[K]=t[V+1].id);let et=F=>{let J=e.getFloat64(F,!0),it=e.getFloat64(F+8,!0),tt=e.getFloat64(F+16,!0),bt=e.getFloat64(F+24,!0);ke(J)&&ke(it)&&((st.r=st.r||[])[K]=[J,it]),ke(tt)&&tt<0&&tt>-2e4&&(st.zb=st.zb==null?tt:Math.min(st.zb,tt)),ke(bt)&&Math.abs(bt)<3e4&&(st.zt=st.zt==null?bt:Math.max(st.zt,bt))};if(T.next-T.hend>=44&&n[T.hend+11]===3)et(T.hend+12);else for(let F=V+1;F<V+4&&F<t.length;F++){let J=t[F];if(J.type==="EntityNotifications"&&J.next-J.hend>=41&&n[J.hend+8]===3){et(J.hend+9);break}}let vt=0;for(let F=V+1;F<V+12&&F<t.length;F++){let J=t[F].type;if(J==="WallEndpoint"||J==="Wall2D"||J==="WallDescription")break;if(J!=="Point2DList")continue;let it=t[F].hend;if(n[it]===5&&n[it+1]===2){let tt=[ni(e,n,it+2,2),ni(e,n,it+18,2)],bt=tt[0]&&tt[1]?Math.hypot(tt[1][0]-tt[0][0],tt[1][1]-tt[0][1]):0;bt>20&&bt>vt+.5&&(vt=bt,st.e[K]=tt)}}});{let T=null,V=null,X=null,K=null,ut=new Map;t.forEach(st=>{if(st.type==="WallDescription"){X=K=st.id;return}if(st.type==="Appearance3D"||st.type==="StandardTexture"){for(let et=st.hend;et<st.next-4;et++)if(n[et]===1){let vt=e.getInt32(et+1,!0),F=i.get(vt);if(F&&F.type==="WallDescription"){K==null&&(X=vt);break}}}if((st.type==="WallProfile"||st.type==="EmptyWallProfile")&&n[st.hend]===5){let et=n[st.hend+1];if(st.next-st.hend!==11+16*et)return;let vt=[];for(let J=0;J<et;J++){let it=e.getFloat64(st.hend+2+16*J,!0),tt=e.getFloat64(st.hend+10+16*J,!0);if(!ke(it)||!ke(tt))return;vt.push([it,tt])}let F=e.getFloat64(st.hend+3+16*et,!0);ke(F)&&(T={P:vt,base:F});return}if(st.type==="WallLayer"&&st.next-st.hend>=41){let et=it=>e.getFloat64(st.hend+it,!0),vt=et(9),F=et(17),J=et(33);if([vt,F,J].every(it=>ke(it)&&it>=0&&it<1e3)){let it={pw:vt,ph:vt>1?F:0,gap:J};K!=null&&!ut.has(K)&&ut.set(K,it),(!V||vt>1&&!(V.pw>1))&&(V=it)}return}if(st.type==="WallPanelOpeningLabels"){for(let et=0;et<Math.min(12,st.next-st.hend-4);et++)if(n[st.hend+et]===1){let vt=D.get(e.getInt32(st.hend+et+1,!0));if(vt){T&&(vt.prof=T);let F=V||(X!=null?ut.get(X):null);F&&(vt.lay=F),T=V=X=K=null;break}}}})}{let T=new Map;t.forEach((V,X)=>{if(V.type!=="EntityNotifications"||X<1||t[X-1].type!=="WallSideLink"||V.next-V.hend<19||n[V.hend+8]!==1||n[V.hend+14]!==1)return;let K=e.getInt32(V.hend+9,!0),ut=e.getInt32(V.hend+15,!0);D.has(K)&&T.set(ut,K)}),D.forEach(V=>{V.sl&&(V.tg=V.sl.map(X=>X!=null?T.get(X):void 0))})}let w=new Set,M=new Set(D.keys());t.forEach(T=>{if(T.type==="WallLoadTransferArrow"){for(let V=T.hend;V<T.next-4;V++)if(n[V]===1){let X=e.getInt32(V+1,!0);M.has(X)&&w.add(X)}}});let S=145;for(let T of t){if(T.type!=="WallLayer"&&T.type!=="WallDescription"&&T.type!=="EntityName")continue;let V=/(\d{2,3})_(\d{2,3})/.exec(vn.decode(n.subarray(T.hend,Math.min(T.next,T.hend+80))));if(V){S=+V[2];break}}let I=jy([...D.values()].map(T=>({...T,sup:w.has(T.id)}))).map(T=>({...T,pw:S})),z=T=>t.filter(V=>V.type===T).length,Z=[];t.forEach((T,V)=>{if(T.type!=="LayoutBrace")return;let X=[],K=null;for(let ut=V+1;ut<V+30&&ut<t.length;ut++){let st=t[ut];if(st.type==="LayoutBrace")break;if(st.type==="EntityNotifications"&&t[ut-1].type==="LinearExtrusionEndLink"&&n[st.hend+8]===3){let et=ni(e,n,st.hend+9,3);et&&X.push(et)}if(st.type==="LinearExtrusionRectangularProfile"&&!K&&st.next-st.hend>=49){let et=e.getFloat64(st.hend+33,!0),vt=e.getFloat64(st.hend+41,!0),F=e.getFloat64(st.hend,!0);et>=5&&et<=500&&vt>=5&&vt<=500&&(K=[et,vt,ke(F)&&Math.abs(F)<=360?F:0])}}X.length===2&&Math.hypot(X[1][0]-X[0][0],X[1][1]-X[0][1],X[1][2]-X[0][2])>100&&Z.push({a:X[0],b:X[1],w:K?K[0]:30,h:K?K[1]:80,r:K?K[2]:0})});let U=[];return t.forEach((T,V)=>{if(T.type!=="Polygon2D"||V<1||t[V-1].type!=="PolyArea2D"||n[T.hend]!==5)return;let X=n[T.hend+1];if(X<3||T.next-T.hend<2+16*X)return;let K=[];for(let st=0;st<X;st++){let et=e.getFloat64(T.hend+2+16*st,!0),vt=e.getFloat64(T.hend+10+16*st,!0);if(!ke(et)||!ke(vt)||Math.abs(et)>1e6||Math.abs(vt)>1e6)return;K.push([et,vt])}Math.abs(K.reduce((st,et,vt)=>{let F=K[(vt+1)%X];return st+et[0]*F[1]-F[0]*et[1]},0))/2>2e5&&U.push(K)}),{edges:[...r.values()],rb:a,frames:C,walls:I,braces:Z,rfaces:U,counts:{walls:z("Wall2D"),roofs:z("RoofSurfacePrimary"),wallPlates:z("WallPlate"),faceFix:z("FrameFaceFix"),topMount:z("FrameTopMount"),braces:z("LayoutBrace"),nailed:z("FrameNailed")}}}var Ee={sub:(n,t)=>[n[0]-t[0],n[1]-t[1]],add:(n,t)=>[n[0]+t[0],n[1]+t[1]],mul:(n,t)=>[n[0]*t,n[1]*t],dot:(n,t)=>n[0]*t[0]+n[1]*t[1],norm:n=>{let t=Math.hypot(n[0],n[1])||1;return[n[0]/t,n[1]/t]},rot:(n,t)=>[n[0]*Math.cos(t)-n[1]*Math.sin(t),n[0]*Math.sin(t)+n[1]*Math.cos(t)]};function Gc(n,t,e,i){let s=Ee.sub(i,e),r=t[0]*s[1]-t[1]*s[0];return Math.abs(r)<1e-12?null:[((e[0]-n[0])*s[1]-(e[1]-n[1])*s[0])/r,((e[0]-n[0])*t[1]-(e[1]-n[1])*t[0])/r]}function Ky(n,t){let e=Object.fromEntries(t.map(a=>[a.mark,a])),i=new Map(n.frames.map(a=>[a.id,a])),s=a=>a.wc?a.w:e[a.tm]&&e[a.tm].th||a.w||45,r=n.edges,o=(a,l,u)=>{let h=a.e&&a.e[l];if(!h||!h.host)return null;let f=i.get(h.host);if(!f||!f.ends[0]||!f.ends[1])return null;let c=Ee.norm(Ee.sub(f.ends[1],f.ends[0])),d=[-c[1],c[0]],m=Ee.dot(Ee.sub(u,f.ends[0]),d)<0?-1:1;return[Ee.add(f.ends[0],Ee.mul(d,m*s(f)/2)),c]};for(let a=0;a<6;a++)n.frames.forEach(l=>{let u=e[l.tm];u&&[0,1].forEach(h=>{if(l.ends[h])return;let f=1-h,c=l.e[f]&&l.e[f].C;if(!l.ends[f]||!c)return;let d=Ee.norm(Ee.sub(c[1],c[0])),m=Math.hypot(c[1][0]-c[0][0],c[1][1]-c[0][1]),x=m>=s(l)?Math.asin(Math.min(1,s(l)/m)):Math.PI/2,g=o(l,h,l.ends[f]),p=null;for(let _ of[x,-x,Math.PI-x,Math.PI+x]){let y=Ee.rot(d,_),v;if(g){let R=Gc(l.ends[f],y,g[0],Ee.add(g[0],g[1]));if(!R||R[0]<=0)continue;v=R[0]}else{if(l.e[h]&&l.e[h].host)continue;{let R=r.map(([C,D])=>Gc(l.ends[f],y,C,D)).filter(C=>C&&C[0]>1&&C[1]>=-.001&&C[1]<=1.001).map(C=>C[0]);if(!R.length)continue;v=Math.min(...R)}}let A=Math.min(Math.abs(v-u.box[2]),Math.abs(v-(u.box[2]-u.box[0])));(!p||A<p[0])&&(p=[A,Ee.add(l.ends[f],Ee.mul(y,v))])}p&&p[0]<300&&(l.ends[h]=p[1],l.solved=!0)})});n.frames.forEach(a=>{if(!a.ends[0]||!a.ends[1])return;let l=Ee.norm(Ee.sub(a.ends[1],a.ends[0])),u=[-l[1],l[0]],h=s(a)/2;a.corn=[0,1].map(f=>{if(a.e[f]&&a.e[f].C)return a.e[f].C;let c=o(a,f,a.ends[1-f]);if(!c){let x=r.filter(([g,p])=>{let _=Ee.norm(Ee.sub(p,g));return Math.abs((a.ends[f][0]-g[0])*_[1]-(a.ends[f][1]-g[1])*_[0])<3&&Math.abs(_[0]*l[1]-_[1]*l[0])>.05});x.length===1&&(c=[x[0][0],Ee.norm(Ee.sub(x[0][1],x[0][0]))])}if(!c)return null;let d=x=>{let g=Ee.add(a.ends[f],Ee.mul(u,x*h)),p=Gc(g,l,c[0],Ee.add(c[0],c[1]));return p?Ee.add(g,Ee.mul(l,p[0])):null},m=[d(1),d(-1)];return m[0]&&m[1]?m:null})}),n.frames.forEach(a=>{(!a.ends[0]||!a.ends[1]||!a.tm||a.fb)&&(a.est=!0)})}async function Pd(n,t=()=>{}){let e=await Wy(n),i={};e["metadata.dat"]&&vn.decode(e["metadata.dat"]).replace(/^﻿/,"").split(/\r?\n/).forEach(h=>{let f=/^(\w+)=(.*)$/.exec(h);f&&!(f[1]in i)&&(i[f[1]]=f[2])});let s=e["_rels/.rels"]?vn.decode(e["_rels/.rels"]):"",r={};if(e["Materials.xml"]){let h=vn.decode(e["Materials.xml"]);for(let f of h.matchAll(/PlateGuid="([0-9a-f-]+)"[^>]*?PlateName="([^"]+)"/g))r[f[1]]=f[2]}let o=[],a=Object.keys(e).filter(h=>/^frames\/[^/]+\/\d+\.dat$/.test(h));for(let h=0;h<a.length;h++){t(`V\xE4zn\xEDk ${h+1} / ${a.length}`);let f=a[h],c=f.split("/")[1],d=e[f];Vc(d)&&(d=await Zo(d,"deflate"));let m=Yy(d);m.plates.forEach(g=>{g.gauge=r[g.pg]||""});{let g=e[f.replace(/\.dat$/,".results.dat")];try{g&&Vc(g)&&(g=await Zo(g,"deflate"));let p=Sd(g||null,d,m.members);m.res=p.calc?{calc:!0,m:p.members.map(_=>_.csi==null?null:{u:_.csi,seg:(_.segs||[]).map(y=>[y.c0,y.c1,y.csi])})}:{calc:!1}}catch{m.res={calc:!1,why:"V\xFDsledky v\xFDpo\u010Dtu sa nepodarilo pre\u010D\xEDta\u0165."}}}let x=new RegExp("Frame_"+c+"_Trussmark_(.*?)_Version").exec(s);m.mark=x?x[1]:m.name,m.guid=c,o.push(m)}{let h=o.flatMap(c=>c.members.filter(d=>d.kind==="Horn\xFD p\xE1s"&&d.depth>=80).map(d=>Math.round(d.depth))),f=h.sort((c,d)=>h.filter(m=>m===d).length-h.filter(m=>m===c).length)[0];f&&o.forEach(c=>c.members.forEach(d=>{d.kind==="Horn\xFD p\xE1s"&&d.depth<80&&!d.real&&(d.depth=f,d.est=!0)}))}t("P\xF4dorys\u2026");let l=e["data.dat"];Vc(l)&&(l=await Zo(l,"deflate"));let u=Zy(l);{let h=d=>String(d||"").replace(/(\D|^)0+(\d)/g,"$1$2"),f=new Set(o.map(d=>d.mark)),c=new Map(o.map(d=>[h(d.mark),d.mark]));u.frames.forEach(d=>{d.tm&&!f.has(d.tm)&&c.has(h(d.tm))&&(d.tm=c.get(h(d.tm)))})}Ky(u,o);{let h=Object.fromEntries(o.map(f=>[f.mark,f]));u.frames.forEach(f=>{let c=h[f.tm];if(!c||!f.ends[0]||!f.ends[1]||f.zr||c.members.length<3)return;let d=c.box[2]-c.box[0],m=Math.hypot(f.ends[1][0]-f.ends[0][0],f.ends[1][1]-f.ends[0][1]);(m>1.5*d||m<.6*d)&&(f.est=!0,f.tmBad=!0)})}return globalThis.__pmrDebug&&globalThis.__pmrDebug(u),u.frames=u.frames.filter(h=>h.ends[0]&&h.ends[1]),{meta:i,frames:o,layout:u}}function qy(n){if(!n.zo||!n.ends[0]||!n.ends[1])return{};let t=Math.hypot(n.ends[1][0]-n.ends[0][0],n.ends[1][1]-n.ends[0][1])||1,e=Math.hypot(n.zo[0]-n.ends[1][0],n.zo[1]-n.ends[1][1])<Math.hypot(n.zo[0]-n.ends[0][0],n.zo[1]-n.ends[0][1]),i=n.zo[2],s=0;if(n.zr&&Math.abs(i-n.zr[0])>1&&Math.abs(i-n.zr[1])>1&&(i=n.zr[0]),n.zr){let r=(n.zr[1]-n.zr[0])/t*(e?-1:1);s=Math.atan(r),e&&(i=n.zo[2]-r*t)}return{z:Math.round(i*1e3)/1e3,tl:s?Math.round(s*1e6)/1e6:void 0,zb:!n.zr&&n.bro&&Math.abs(n.bro[0])>.5?Math.round(n.bro[0]*1e3)/1e3:void 0}}function Id(n){let t=i=>Math.round(i*10)/10,e=i=>Math.round(i*1e3)/1e3;return{meta:Object.fromEntries(["JobNo","TextValue0","TextValue1","Fabricator","Users","DesignCode","ProgramVersionName","LastSavedUTC","defaultTreatment"].map(i=>[i,n.meta[i]||""])),v:12,frames:n.frames.map(i=>({mark:i.mark,name:i.name,pitch:i.pitch,mat:i.mat,brace:i.brace||void 0,th:i.th&&i.th!==45?i.th:void 0,ply:i.ply||void 0,box:i.box.map(t),nd:i.members.some(s=>s.real)?void 0:!0,members:i.members.map(s=>({poly:s.poly.map(r=>r.map(t)),c:s.c.map(t),depth:t(s.depth),sd:s.sd||void 0,ly:s.ly||void 0,len:Math.round(s.len),kind:s.kind,label:s.label,est:s.est||void 0})),plates:i.plates.map(s=>({type:s.type,w:t(s.w),l:t(s.l),gauge:s.gauge||"",at:s.at&&s.at.map(e),a:Math.round((s.a||0)*1e3)/1e3})),runner:i.runner||void 0,site:i.site||void 0,res:i.res?i.res.calc?{calc:!0,m:i.res.m.map(s=>s&&{u:Math.round(s.u*1e4)/1e4,seg:s.seg.map(r=>[t(r[0]),t(r[1]),Math.round(r[2]*1e4)/1e4])})}:i.res:void 0})),layout:{rfaces:(n.layout.rfaces||[]).map(i=>i.map(s=>s.map(t))),braces:(n.layout.braces||[]).map(i=>({a:i.a.map(t),b:i.b.map(t),w:i.w,h:i.h,r:i.r||void 0})),edges:n.layout.edges.map(i=>i.map(s=>s.map(t))),walls:(n.layout.walls||[]).map(i=>({poly:i.poly.map(s=>s.map(t)),est:i.est||void 0,sup:i.sup||void 0,pw:i.pw||145,zb:i.zb!=null?t(i.zb):void 0,zt:i.zt?t(i.zt):void 0,tp:i.tp?i.tp.map(s=>s.map(t)):void 0,pl:i.pl!=null?i.pl:void 0,ph:i.ph?t(i.ph):void 0,gap:i.gap?t(i.gap):void 0})),rb:n.layout.rb,counts:n.layout.counts,frames:n.layout.frames.map(i=>({name:i.name,tm:i.tm,w:i.wc?t(i.w):void 0,lp:i.lp?i.lp.map(e):void 0,ends:i.ends.map(s=>s.map(e)),corn:(i.corn||[]).map(s=>s?s.map(r=>r.map(e)):null),est:i.est||void 0,tb:i.tmBad||void 0,sq:i.sq&&i.sq.some(Boolean)?i.sq:void 0,ek:(i.e||[]).map(s=>s?s.kind:null).join("/")||void 0,...qy(i)}))}}}var re=(n,t)=>[n[0]-t[0],n[1]-t[1]],ae=(n,t)=>n[0]*t[0]+n[1]*t[1],ii=n=>{let t=Math.hypot(n[0],n[1])||1;return[n[0]/t,n[1]/t]};function Dd(n){return n[0]*(n[4]*n[8]-n[5]*n[7])-n[1]*(n[3]*n[8]-n[5]*n[6])+n[2]*(n[3]*n[7]-n[4]*n[6])}function Jy(n,t,e){let i=[n[0],n[1],n[2],t[0],t[1],t[2],e[0],e[1],e[2]],s=Dd(i);if(Math.abs(s)<1e-12)return null;let r=[n[3],t[3],e[3]],o=[];for(let a=0;a<3;a++){let l=i.slice();for(let u=0;u<3;u++)l[u*3+a]=r[u];o.push(Dd(l)/s)}return o}function vr(n){let t=[];for(let s=0;s<n.length;s++)for(let r=s+1;r<n.length;r++)for(let o=r+1;o<n.length;o++){let a=Jy(n[s],n[r],n[o]);if(!a)continue;let l=!0;for(let u of n)if(u[0]*a[0]+u[1]*a[1]+u[2]*a[2]>u[3]+1e-4){l=!1;break}l&&!t.some(u=>Math.abs(u[0]-a[0])<.001&&Math.abs(u[1]-a[1])<.001&&Math.abs(u[2]-a[2])<.001)&&t.push(a)}let i=[];return n.forEach(s=>{let r=t.map((f,c)=>[f,c]).filter(([f])=>Math.abs(s[0]*f[0]+s[1]*f[1]+s[2]*f[2]-s[3])<.001).map(([,f])=>f);if(r.length<3)return;let o=[0,1,2].map(f=>r.reduce((c,d)=>c+t[d][f],0)/r.length),a=[s[0],s[1],s[2]],l=Math.abs(a[0])<.9?[1,0,0]:[0,1,0],u=Xc(Ws(a,l)),h=Ws(a,u);r.sort((f,c)=>{let d=t[f].map((x,g)=>x-o[g]),m=t[c].map((x,g)=>x-o[g]);return Math.atan2(ue(d,h),ue(d,u))-Math.atan2(ue(m,h),ue(m,u))}),i.push({n:a,idx:r})}),{V:t,F:i}}var Ws=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],ue=(n,t)=>n[0]*t[0]+n[1]*t[1]+n[2]*t[2],Xc=n=>{let t=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/t,n[1]/t,n[2]/t]},Od=n=>{let t=0;for(let e=0;e<n.length;e++){let i=n[e],s=n[(e+1)%n.length],r=n[(e+2)%n.length],o=(s[0]-i[0])*(r[1]-s[1])-(s[1]-i[1])*(r[0]-s[0]);if(Math.abs(o)<1e-6)continue;let a=Math.sign(o);if(t&&a!==t)return!1;t=a}return!0};function si(n,t){let e=1/0,i=-1/0;for(let s of n){let r=s.poly;for(let o=0;o<r.length;o++){let a=r[o],l=r[(o+1)%r.length];for(let u of[t-25,t,t+25]){if((a[0]-u)*(l[0]-u)>0)continue;let h=Math.abs(l[0]-a[0])<1e-9?0:(u-a[0])/(l[0]-a[0]),f=a[1]+h*(l[1]-a[1]);e=Math.min(e,f,Math.abs(l[0]-a[0])<1e-9?l[1]:f),i=Math.max(i,f,Math.abs(l[0]-a[0])<1e-9?l[1]:f)}}}return e<=i?[e,i]:null}function Yc(n,t){let e=0;for(let r=0;r<n.length;r++){let o=n[r],a=n[(r+1)%n.length];e+=o[0]*a[1]-a[0]*o[1]}let i=e>0?1:-1,s=[];for(let r=0;r<n.length;r++){let o=n[r],a=n[(r+1)%n.length],l=re(a,o),u=Math.hypot(l[0],l[1]);if(u<1e-6)continue;let h=[l[1]/u*i,-l[0]/u*i];s.push([h[0],h[1],0,h[0]*o[0]+h[1]*o[1]])}return s.push([0,0,1,t],[0,0,-1,t]),s}function Wc(n,t,e,i){let s=[ae(re(n,e.P0),e.u),ae(re(n,e.P0),e.n)],r=[ae(t,e.u),ae(t,e.n)],o=[r[1],-r[0]],a=o[0]*s[0]+o[1]*s[1];return o[0]*i[0]*e.c+o[1]*i[1]>a&&(o=[-o[0],-o[1]],a=-a),[o[0]*e.c,-o[0]*e.s,o[1],a]}var jc=(n,t)=>{let e=t.th||45,i=Math.round((n.w||e)/e);return i>=2&&Math.abs(n.w-i*e)<3?i*e:e},Ld=(n,t)=>Math.max(1,Math.round(jc(n,t)/(t.th||45))*(t.ply||1));function Qy(n){let t=Object.fromEntries(n.frames.map(d=>[d.mark,d])),e=n.layout.edges||[],i=parseFloat(String((n.meta||{}).ProgramVersionName||"").replace(/^(\d{4})\.(\d).*/,"$1.$2"))||9999,s=n.layout.frames.map((d,m)=>{let x=t[d.tm];if(!x)return null;let g=d.tl||0,p=Math.hypot(d.ends[1][0]-d.ends[0][0],d.ends[1][1]-d.ends[0][1])>1?ii(re(d.ends[1],d.ends[0])):[1,0],_=Z=>{let U=d.corn&&d.corn[Z];return U?Math.abs((U[1][0]-U[0][0])*p[0]+(U[1][1]-U[0][1])*p[1])/2:0},y=Math.hypot(d.ends[1][0]-d.ends[0][0],d.ends[1][1]-d.ends[0][1]),v=Math.cos(g),A=-(x.box[0]*v+_(0)),R=y-(x.box[2]*v-_(1)),C=(d.ek||"").split("/"),D=Math.abs(A-R)<1.5?A:x.box[0]<-.5&&y>x.box[2]*v+.5?C[0]==="roof"?A:C[1]==="roof"?R:C[0]?A:Math.min(-x.box[0]*v,R):0,w=d.lp&&(!g&&!x.brace||i>=2024)?ae(re(d.lp,d.ends[0]),p):null,M=w!=null&&Math.abs(ae(re(d.lp,d.ends[0]),[p[1],-p[0]]))<50&&w>-x.box[2]-100&&w<y+100&&Math.abs(w)>.5&&Math.abs(w-y)>.5,S=!M&&g&&!x.brace&&i>=2024&&w!=null&&Math.abs(w)<=.5&&Math.abs(ae(re(d.lp,d.ends[0]),[p[1],-p[0]]))<1,I=M?[d.ends[0][0]+w*p[0],d.ends[0][1]+w*p[1]]:S?d.ends[0].slice():[d.ends[0][0]+D*p[0],d.ends[0][1]+D*p[1]],z=d.ends[1];return{k:m,L:d,F:x,P0:I,P1:z,u:p,n:[p[1],-p[0]],len:ae(re(z,I),p),w2:jc(d,x)/2,b0:x.box[0]*Math.cos(g),b2:x.box[2]*Math.cos(g),z:(d.z||0)+(g?Math.tan(g)*ae(re(I,d.ends[0]),p):0),flat:!g&&x.brace&&(d.z||0)>900&&x.box[3]-x.box[1]<x.box[2]-x.box[0],c:Math.cos(g),s:Math.sin(g),ply:Ld(d,x),t:jc(d,x)/Ld(d,x)}}).filter(Boolean);globalThis.process&&process.env&&process.env.NOPAR||s.forEach(d=>{d.L.tl||s.forEach(m=>{if(m===d||m.L.tl||Math.abs(ae(m.u,d.u))<.999)return;let x=ae(re(d.P0,m.P0),m.n),g=d.w2+m.w2;if(Math.abs(x)>g-1||Math.abs(x)<1)return;let p=ae(re(d.P0,m.P0),m.u)+d.b0*Math.sign(ae(d.u,m.u)),_=ae(re(d.P0,m.P0),m.u)+d.b2*Math.sign(ae(d.u,m.u));if(Math.min(Math.max(p,_),m.b2)-Math.max(Math.min(p,_),m.b0)<100)return;let y=[d.z+Math.min(0,d.F.box[1]),d.z+d.F.box[3]],v=[m.z+Math.min(0,m.F.box[1]),m.z+m.F.box[3]],A=D=>(D.L.ek||"").split("/").filter(w=>w&&w!=="end").length*100+D.F.members.length;if(d.F.members.length!==1||m.F.members.length<2||d.w2>40)return;let R=Math.sign(x),C=R*g-x;d.P0=[d.P0[0]+m.n[0]*C,d.P0[1]+m.n[1]*C],d.P1=[d.P1[0]+m.n[0]*C,d.P1[1]+m.n[1]*C]})});let r=(d,m,x)=>{let g=0,p=1,_=re(m,d),y=0;x.forEach((v,A)=>{let R=x[(A+1)%x.length];y+=v[0]*R[1]-R[0]*v[1]});for(let v=0;v<x.length;v++){let A=x[v],R=x[(v+1)%x.length],C=re(R,A),D=y>0?[C[1],-C[0]]:[-C[1],C[0]],w=ae(D,_),M=ae(D,re(A,d));if(Math.abs(w)<1e-12){if(M<0)return 0;continue}let S=M/w;if(w<0?g=Math.max(g,S):p=Math.min(p,S),g>p)return 0}return(p-g)*Math.hypot(_[0],_[1])},o=(d,m,x,g)=>{let p=(_,y,v)=>(y[0]-_[0])*(v[1]-_[1])-(y[1]-_[1])*(v[0]-_[0]);return p(d,m,x)*p(d,m,g)<0&&p(x,g,d)*p(x,g,m)<0},a=e.flat(),l=a.length?[a.reduce((d,m)=>d+m[0],0)/a.length,a.reduce((d,m)=>d+m[1],0)/a.length]:[0,0];s.forEach(d=>{d.flat&&d.L.zb!=null&&(d.z=d.L.zb)}),s.forEach(d=>{if(!d.L.tl&&!d.flat)return;let m=d.F.box[3],x=v=>{let A=(R,C)=>[d.P0[0]+R*d.c*d.u[0]+C*v*d.n[0],d.P0[1]+R*d.c*d.u[1]+C*v*d.n[1]];return[A(d.F.box[0]+20,-5),A(d.F.box[2]-20,-5),A(d.F.box[2]-20,m+5),A(d.F.box[0]+20,m+5)]},g=-1;if(d.F.brace){let v=D=>{let w=x(D),M=0;return s.forEach(S=>{S===d||S.L.tl||S.flat||Math.abs(ae(S.u,d.u))>.5||(M+=r(S.L.ends[0],S.L.ends[1],w))}),Math.round(M)},A=v(1),R=v(-1),C=[d.P0[0]+d.u[0]*d.len/2,d.P0[1]+d.u[1]*d.len/2];g=A!==R&&!d.flat?A>R?1:-1:(l[0]-C[0])*d.n[0]+(l[1]-C[1])*d.n[1]>0?1:-1}if(d.F.brace){let v=d.F.box[3]-d.F.box[1],A=(R,C,D)=>s.reduce((w,M)=>{if(M===d||D&&!M.F.brace||Math.abs(ae(M.u,d.u))<.999)return w;let S=M.L.ends.filter(Boolean);if(S.length<2)return w;let I=ae(re(S[0],d.P0),d.n)*R,z=ae(re(S[0],d.P0),d.u),Z=ae(re(S[1],d.P0),d.u);return w+(Math.abs(I-C)<3&&Math.max(z,Z)>50&&Math.min(z,Z)<d.len-50?1:0)},0);for(let[R,C]of[[v+22.5,!1],[v,!0]]){let D=A(1,R,C),w=A(-1,R,C);if(D!==w){g=D>w?1:-1;break}}}let p=[d.u[0]*d.c,d.u[1]*d.c,d.s],_=[d.n[0]*g,d.n[1]*g,0],y=[p[1]*_[2]-p[2]*_[1],p[2]*_[0]-p[0]*_[2],p[0]*_[1]-p[1]*_[0]];y[2]<0&&(y=y.map(v=>-v)),d.lie={X:p,Y:_,N:y}});let u=(d,m,x)=>{let g=ae(re(d,m.P0),m.u),p=ae(re(d,m.P0),m.n);if(!(g>m.b0+x&&g<m.b2-x&&Math.abs(p)<m.w2-x))return!1;for(let _ of[0,1]){let y=m.L.corn&&m.L.corn[_];if(!y)continue;let v=ii(re(y[1],y[0])),A=[-v[1],v[0]],R=m.L.ends[1-_],C=Math.sign(ae(re(R,y[0]),A));if(C&&ae(re(d,y[0]),A)*C<x)return!1}return!0},h=parseFloat(String((n.meta||{}).ProgramVersionName||"").replace(/^(\d{4})\.(\d).*/,"$1.$2"))||9999,f=h<2024.3,c=d=>e.some(([m,x])=>{if(Math.hypot(x[0]-m[0],x[1]-m[1])<1)return!1;let g=ii(re(x,m));return d.every(p=>Math.abs((p[0]-m[0])*g[1]-(p[1]-m[1])*g[0])<3)});return s.map(d=>{let m=[(d.F.box[0]+d.F.box[2])/2,0],x=[];if(d.lie)return{k:d.k,tm:d.L.tm,P0:d.P0,u:d.u,n:d.n,w2:d.w2,z:d.z,c:1,s:0,ply:d.ply,lie:d.lie,members:tv(d,ev(d,s))};let g=[0,1].map(_=>f&&!!(d.L.corn&&d.L.corn[_])&&!c(d.L.corn[_])&&Math.abs(Math.abs(ae(ii(re(d.L.corn[_][1],d.L.corn[_][0])),d.u))-Math.SQRT1_2)>.02&&Math.abs(ae(ii(re(d.L.corn[_][1],d.L.corn[_][0])),d.u))>.05);[0,1].forEach(_=>{if(g[_])return;let y=d.L.corn&&d.L.corn[_];if(y)x.push(Wc(y[0],ii(re(y[1],y[0])),d,m));else{let v=e.filter(([A,R])=>{if(Math.hypot(R[0]-A[0],R[1]-A[1])<1)return!1;let C=ii(re(R,A)),D=d.L.ends[_];return Math.abs((D[0]-A[0])*C[1]-(D[1]-A[1])*C[0])<3&&Math.abs(C[0]*d.u[1]-C[1]*d.u[0])>.05});if(v.length>=2&&d.F.box[1]<-1){let A=[];v.forEach(([D,w])=>{let M=ii(re(w,D));[-1,1].forEach(S=>{let I=[d.P0[0]+S*d.w2*d.n[0],d.P0[1]+S*d.w2*d.n[1]],z=d.u[0]*M[1]-d.u[1]*M[0];Math.abs(z)<1e-9||A.push(((D[0]-I[0])*M[1]-(D[1]-I[1])*M[0])/z/d.c)})});let R=(d.F.box[0]+d.F.box[2])/2,C=A.filter(D=>_?D>R:D<R);if(C.length){let D=_?Math.max(...C.filter((M,S,I)=>!0)):0,w=_?Math.min(...C):Math.max(...C);x.push(_?[1,0,0,w]:[-1,0,0,-w]);return}}v.forEach(([A,R])=>x.push(Wc(A,ii(re(R,A)),d,m)))}});let p=d.F.members.map(_=>{let y=_.poly.map(w=>w[0]),v=(Math.min(...y)+Math.max(...y))/2,A=[d.P0[0]+v*d.c*d.u[0],d.P0[1]+v*d.c*d.u[1]],R=[];[Math.min(...y),Math.max(...y)].forEach((w,M)=>{if(g[M])return;let S=[-1,1].map(I=>[d.P0[0]+w*d.c*d.u[0]+I*d.w2*d.n[0],d.P0[1]+w*d.c*d.u[1]+I*d.w2*d.n[1]]);s.forEach(I=>{if(I===d||I.lie||Math.abs(ae(I.u,d.u))>.97||u(A,I,-1)||!S.some(X=>u(X,I,.5)))return;let z=ae(re(S[0],I.P0),I.u);if(z<I.b0+250||z>I.b2-250)return;let Z=si(I.F.members,z/I.c),U=si([_],w);if(!Z||!U||Math.min(Z[1]+I.z,U[1]+d.z)-Math.max(Z[0]+I.z,U[0]+d.z)<1)return;let T=ae(re(A,I.P0),I.n)>0?1:-1,V=[I.P0[0]+I.n[0]*T*I.w2,I.P0[1]+I.n[1]*T*I.w2];R.push(Wc(V,I.u,d,[v,0]))})}),!d.F.brace&&!/vertik|svislic/i.test(_.kind||"")&&!(_.c&&Math.abs(_.c[3]-_.c[1])<1)&&[d.F.box[0],d.F.box[2]].forEach(w=>{let M=_.poly.filter(z=>Math.abs(z[0]-w)<.6);if(M.length<2)return;let S=Math.max(...M.map(z=>z[1])),I=Math.min(...M.map(z=>z[1]));I>=-.5||S-I<=150.5||R.push([0,-1,0,-(S-100)])});let C=Od(_.poly),D=C?x.concat(R):[];if(_.ly){let w=d.F.th||45,M=_.ly>0?d.w2+(_.ly-1)*w:-d.w2+_.ly*w,S=M+w,I=Yc(_.poly,d.w2).slice(0,-2).concat([[0,0,1,S],[0,0,-1,-M]]);return[{label:_.label,kind:_.kind,ply:0,scab:_.ly,...vr(I.concat(D)),convex:C,axis:_.c||null}]}return Array.from({length:d.ply},(w,M)=>{let S=-d.w2+M*d.t,I=S+d.t,z=Yc(_.poly,d.w2).slice(0,-2).concat([[0,0,1,I],[0,0,-1,-S]]);return{label:_.label,kind:_.kind,ply:M,...vr(z.concat(D)),convex:C,axis:_.c||null}})}).flat();return{k:d.k,tm:d.L.tm,P0:d.P0,u:d.u,n:d.n,w2:d.w2,z:d.z,c:d.c,s:d.s,ply:d.ply,members:p}})}function tv(n,t=[]){return n.F.members.flatMap(e=>Array.from({length:n.ply},(i,s)=>{let r=-n.w2+s*n.t,o=r+n.t;return{label:e.label,kind:e.kind,ply:s,...vr(Yc(e.poly,n.w2).slice(0,-2).concat([[0,0,1,o],[0,0,-1,-r]],t)),convex:Od(e.poly),axis:e.c||null}}))}function ev(n,t){let e=u=>He(n,u),i=n.F.box,s=[i[0],i[2]].flatMap(u=>[i[1],i[3]].flatMap(h=>[-n.w2,n.w2].map(f=>e([u,h,f])))),r=n.lie.N,o=e([i[0],i[1],n.w2]),a=ue(r,o),l=[];n.F.brace||t.forEach(u=>{if(u===n||!u.lie)return;let h=u.lie.N;if(ue(r,h)>.98)return;let f=u.F.box,c=[f[0],f[2]].flatMap(U=>[f[1],f[3]].flatMap(T=>[-u.w2,u.w2].map(V=>He(u,[U,T,V])))),d=ue(h,He(u,[f[0],f[1],u.w2])),m=Ws(r,h),x=ue(m,m);if(x<1e-6||Math.abs(m[2])>.3*Math.sqrt(x))return;let g=Ws(m,r).map((U,T)=>0),p=[0,1,2].map(U=>(a*Ws(h,m)[U]+d*Ws(m,r)[U])/x),_=Xc([m[1],-m[0],0]),y=ue(_,p),v=U=>ue(_,U)-y;s.reduce((U,T)=>U+v(T),0)/s.length>0&&(_=_.map(U=>-U),y=-y);let R=s.filter(U=>v(U)>1).length,C=c.filter(U=>v(U)>1).length;if(!R||C<c.length/2)return;let D=U=>ue(U,m)/Math.sqrt(x),w=s.map(D),M=c.map(D);if(Math.min(Math.max(...w),Math.max(...M))-Math.max(Math.min(...w),Math.min(...M))<20||Math.min(...c.map(U=>Math.abs(v(U))))>400)return;let S=n.lie.X,I=n.lie.Y,z=n.lie.N,Z=[n.P0[0],n.P0[1],n.z];l.push([ue(_,S),ue(_,I),ue(_,z),y-ue(_,Z)+n.w2*ue(_,z)])});{let u=n.lie.X,h=Xc([u[0],u[1],0]),f=u[2]>=0?1:-1,c=f>0?i[0]:i[2],d=e([c,(i[1]+i[3])/2,n.w2]),m=e([(i[0]+i[2])/2,(i[1]+i[3])/2,n.w2]),x=null;if(t.forEach(g=>{g.lie||g===n||Math.abs(g.u[0]*h[0]+g.u[1]*h[1])<.995||[g.F.box[0],g.F.box[2]].forEach(p=>{let _=He(g,[p,0,0]),y=Math.abs((_[0]-d[0])*h[1]-(_[1]-d[1])*h[0]),v=(_[0]-d[0])*h[0]+(_[1]-d[1])*h[1];if(y>3e3||Math.abs(v)>1500)return;let A=-v*f;(!x||A>x.ou+1)&&(x={lat:y,T:_,S:g,x:p,ou:A})})}),x){let g=n.lie.Y,p=n.lie.N,_=[n.P0[0],n.P0[1],n.z],y=(C,D)=>[ue(C,u),ue(C,g),ue(C,p),D-ue(C,_)+n.w2*ue(C,p)],v=[h[0],h[1],0],A=ue(v,x.T);ue(v,m)>A&&(v=v.map(C=>-C),A=-A),l.push(y(v,A));let R=[];if(x.S.F.members.forEach(C=>C.poly.forEach(D=>{Math.abs(D[0]-x.x)<1&&R.push(D[1])})),R.length>=2){let C=Math.max(...R)-Math.min(...R);C>20&&C<400&&l.push(y([0,0,-1],-(d[2]-C)))}}}if(!n.F.brace&&n.L.ends&&n.L.ends[0]&&n.L.ends[1]){let u=n.lie.X,h=n.lie.Y,f=n.lie.N,c=Math.hypot(u[0],u[1]);if(c>.2&&Math.abs(u[2])>.01){let d=[u[0]/c,u[1]/c,0],m=Math.abs(u[2])/c,x=2*n.w2,g=u[2]>0?1:-1,p=(n.L.ek||"").split("/"),_=[n.P0[0],n.P0[1],n.z],y=ae(re(n.L.ends[0],n.P0),n.u)/c,v=y+Math.hypot(n.L.ends[1][0]-n.L.ends[0][0],n.L.ends[1][1]-n.L.ends[0][1])/c,A=(i[1]+i[3])/2,R=[[0,y,y-i[0],-1],[1,v,i[2]-v,1]].map(([C,D,w,M])=>({ix:C,xe:D,sg:M,low:M*g<0,ok:p[C]==="roof"&&Math.abs(w-(M*g<0?x*m:0))<=1.5}));R.some(C=>C.low&&C.ok)&&R.forEach(({xe:C,sg:D,ok:w})=>{if(!w)return;let M=e([C,A,n.w2]),S=d.map(z=>z*D),I=ue(S,M);l.push([ue(S,u),ue(S,h),ue(S,f),I-ue(S,_)+n.w2*ue(S,f)])})}}return l}var He=(n,t)=>{if(n.mx){let{o:r,ex:o,ey:a,ez:l}=n.mx;return[0,1,2].map(u=>r[u]+t[0]*o[u]+t[1]*a[u]+t[2]*l[u])}if(n.lie){let{X:r,Y:o,N:a}=n.lie,l=t[2]-n.w2;return[0,1,2].map(u=>(u<2?n.P0[u]:n.z)+t[0]*r[u]+t[1]*o[u]+l*a[u])}let e=n.c??1,i=n.s||0,s=t[0]*e-t[1]*i;return[n.P0[0]+s*n.u[0]+t[2]*n.n[0],n.P0[1]+s*n.u[1]+t[2]*n.n[1],(n.z||0)+t[0]*i+t[1]*e]},zd=new WeakMap;function _r(n){let t=zd.get(n);return t||(t=Qy(n),zd.set(n,t)),t}function Nd(n){n=n.slice().sort((s,r)=>s[0]-r[0]||s[1]-r[1]);let t=(s,r,o)=>(r[0]-s[0])*(o[1]-s[1])-(r[1]-s[1])*(o[0]-s[0]),e=[],i=[];for(let s of n){for(;e.length>=2&&t(e[e.length-2],e[e.length-1],s)<=0;)e.pop();e.push(s)}for(let s=n.length-1;s>=0;s--){let r=n[s];for(;i.length>=2&&t(i[i.length-2],i[i.length-1],r)<=0;)i.pop();i.push(r)}return e.slice(0,-1).concat(i.slice(0,-1))}var $c=new WeakMap;function Ko(n){if($c.has(n))return $c.get(n);let t=nv(n);return $c.set(n,t),t}function nv(n){let t=n.members.map(e=>Nd(e.V.map(i=>He(n,i).slice(0,2)))).filter(e=>e.length>=3);return{out:Nd(t.flat()),mem:n.lie?t:null}}var f_=new te("#D9E6F7"),p_=new te("#EEF3FB");var sv=Gf(Ud());var qo=.0012;function Fd(n,t){let e=[];for(t.idx.forEach(i=>{let s=n.V[i];(!e.length||Math.hypot(s[0]-n.V[e[e.length-1]][0],s[1]-n.V[e[e.length-1]][1],s[2]-n.V[e[e.length-1]][2])>.01)&&e.push(i)});e.length>1&&Math.hypot(...[0,1,2].map(i=>n.V[e[0]][i]-n.V[e[e.length-1]][i]))<=.01;)e.pop();for(let i=!0;i&&e.length>3;){i=!1;for(let s=0;s<e.length;s++){let r=n.V[e[(s+e.length-1)%e.length]],o=n.V[e[s]],a=n.V[e[(s+1)%e.length]],l=[o[0]-r[0],o[1]-r[1],o[2]-r[2]],u=[a[0]-o[0],a[1]-o[1],a[2]-o[2]],h=[l[1]*u[2]-l[2]*u[1],l[2]*u[0]-l[0]*u[2],l[0]*u[1]-l[1]*u[0]];if(Math.hypot(...h)<1e-4*(Math.hypot(...l)*Math.hypot(...u)+1e-9)){e.splice(s,1),i=!0;break}}}return e}function rv(n,t,e){if(e.length===3)return[[e[0],e[1],e[2]]];let i=t.n,s=Math.abs(i[0])>Math.abs(i[1])?Math.abs(i[0])>Math.abs(i[2])?0:2:Math.abs(i[1])>Math.abs(i[2])?1:2,r=(s+1)%3,o=(s+2)%3,a=e.map(h=>new Ct(n.V[h][r],n.V[h][o])),l=_i.triangulateShape(a,[]);if(!l.length)return e.slice(1,-1).map((h,f)=>[e[0],e[f+1],e[f+2]]);let u=_i.isClockWise(a)!==i[s]<0;return l.map(h=>u?[e[h[0]],e[h[2]],e[h[1]]]:[e[h[0]],e[h[1]],e[h[2]]])}function qc(n){let t=n.attributes.position,e=n.index,i=e?e.count:t.count,s=0,r=0,o=0;for(let l=0;l<t.count;l++)s+=t.getX(l),r+=t.getY(l),o+=t.getZ(l);s/=t.count,r/=t.count,o/=t.count;let a=l=>[t.getX(l),t.getY(l),t.getZ(l)];for(let l=0;l<i;l+=3){let u=e?[e.getX(l),e.getX(l+1),e.getX(l+2)]:[l,l+1,l+2],h=a(u[0]),f=a(u[1]),c=a(u[2]),d=[f[0]-h[0],f[1]-h[1],f[2]-h[2]],m=[c[0]-h[0],c[1]-h[1],c[2]-h[2]],x=[d[1]*m[2]-d[2]*m[1],d[2]*m[0]-d[0]*m[2],d[0]*m[1]-d[1]*m[0]];if(!(x[0]*((h[0]+f[0]+c[0])/3-s)+x[1]*((h[1]+f[1]+c[1])/3-r)+x[2]*((h[2]+f[2]+c[2])/3-o)>=0))if(e)e.setX(l+1,u[2]),e.setX(l+2,u[1]);else for(let p of Object.values(n.attributes)){let _=p.itemSize;for(let y=0;y<_;y++){let v=p.array[(l+1)*_+y];p.array[(l+1)*_+y]=p.array[(l+2)*_+y],p.array[(l+2)*_+y]=v}}}return n}function Jo(n,t,e,i){let s=[],r=[],o=n.axis?[n.axis[2]-n.axis[0],n.axis[3]-n.axis[1]]:null,a=o&&Math.hypot(o[0],o[1])||1,l=o?[o[0]/a,o[1]/a]:[1,0],u=i*.6180339%1*1600,h=i*.414%1*400;n.F.forEach(c=>{let d=Math.abs(c.n[2])>.7,m=Fd(n,c);m.length<3||rv(n,c,m).forEach(x=>x.forEach(g=>{let p=n.V[g];s.push(...e(t,p));let _=p[0]*l[0]+p[1]*l[1],y=-p[0]*l[1]+p[1]*l[0];r.push((_+u)/1e3,(d?y:p[2]*2+y)/1e3+h/1e3)}))});let f=new Be;return f.setAttribute("position",new Ae(s,3)),f.setAttribute("uv",new Ae(r,2)),qc(f),f.computeVertexNormals(),f}function Bd(n,t,e){let i=new Map;n.F.forEach(o=>{let a=Fd(n,o);a.length<3||a.forEach((l,u)=>{let h=a[(u+1)%a.length],f=l<h?l+"_"+h:h+"_"+l;(i.get(f)||i.set(f,{a:l,b:h,n:[]}).get(f)).n.push(o.n)})});let s=[];i.forEach(o=>{o.n.length===2&&Math.abs(o.n[0][0]*o.n[1][0]+o.n[0][1]*o.n[1][1]+o.n[0][2]*o.n[1][2])>.94||s.push(...e(t,n.V[o.a]),...e(t,n.V[o.b]))});let r=new Be;return r.setAttribute("position",new Ae(s,3)),r}function Hd(n,t,e,i){let s=new qe(n.l,n.w,qo*1e3),r=s.attributes.uv;for(let a=0;a<r.count;a++)r.setXY(a,r.getX(a)*n.l/1e3,r.getY(a)*n.w/1e3);s.rotateZ((n.a||0)*Math.PI/180),s.translate(n.at[0],n.at[1],t*(e.w2+qo*500+.2));let o=s.attributes.position;for(let a=0;a<o.count;a++){let l=i(e,[o.getX(a),o.getY(a),o.getZ(a)]);o.setXYZ(a,l[0],l[1],l[2])}return qc(s),s.computeVertexNormals(),s}function Vd(n,t,e,i,s){let r=new qe(n.l,qo*1e3,Math.min(n.w,e.w2*2-4)),o=r.attributes.uv;for(let l=0;l<o.count;l++)o.setXY(l,o.getX(l)*n.l/1e3,o.getY(l)*n.w/1e3);r.translate(0,t*(s+qo*500+.2),0),r.rotateZ((n.a||0)*Math.PI/180),r.translate(n.at[0],n.at[1],0);let a=r.attributes.position;for(let l=0;l<a.count;l++){let u=i(e,[a.getX(l),a.getY(l),a.getZ(l)]);a.setXYZ(l,u[0],u[1],u[2])}return qc(r),r.computeVertexNormals(),r}function Gd(n){let t=l=>{let u=l.poly.map(f=>f[0]),h=l.poly.map(f=>f[1]);return[Math.min(...u),Math.min(...h),Math.max(...u),Math.max(...h)]},e=n.map(t),i=n.map((l,u)=>u),s=l=>i[l]===l?l:i[l]=s(i[l]),r=e.map(l=>Math.max(l[2]-l[0],l[3]-l[1])<=1600&&Math.min(l[2]-l[0],l[3]-l[1])<=200);for(let l=0;l<n.length;l++)for(let u=l+1;u<n.length;u++){if(!r[l]||!r[u])continue;let h=e[l],f=e[u];h[0]<=f[2]+5&&f[0]<=h[2]+5&&h[1]<=f[3]+5&&f[1]<=h[3]+5&&(i[s(l)]=s(u))}let o={};n.forEach((l,u)=>(o[s(u)]=o[s(u)]||[]).push(u));let a=new Set;return n.forEach((l,u)=>{l.zt>0&&r[u]&&!l.sup&&a.add(u)}),Object.values(o).forEach(l=>{if(l.length<3||l.some(x=>n[x].sup||!r[x]))return;let u=Math.min(...l.map(x=>e[x][0])),h=Math.min(...l.map(x=>e[x][1])),f=Math.max(...l.map(x=>e[x][2])),c=Math.max(...l.map(x=>e[x][3]));if(f-u>2e3||c-h>2e3)return;let d=[(u+f)/2,(h+c)/2],m=(x,g)=>{let p=!1;for(let _=0,y=x.length-1;_<x.length;y=_++)x[_][1]>g[1]!=x[y][1]>g[1]&&g[0]<(x[y][0]-x[_][0])*(g[1]-x[_][1])/(x[y][1]-x[_][1])+x[_][0]&&(p=!p);return p};l.some(x=>m(n[x].poly,d))||l.forEach(x=>a.add(x))}),a}var ne=(n,t)=>{let e=new RegExp("\\b"+t+'="([^"]*)"').exec(n);return e?e[1]:null},Jc=n=>(n||"").trim().split(/\s+/).filter(Boolean).map(t=>t.split(",").map(e=>+e*1e3)),ov={TopChord:"Horn\xFD p\xE1s",BottomChord:"Doln\xFD p\xE1s",Vertical:"Zvislica",Web:"Diagon\xE1la"};function Wd(n){let t=String(n).replace(/^﻿/,"");if(!/<Mxf\b/.test(t))throw new Error("S\xFAbor nie je MXF z Pamiru.");let e={};for(let h of t.matchAll(/<TimberSection ([^>]*)>/g))e[ne(h[1],"id")]={h:+ne(h[1],"height")*1e3,t:+ne(h[1],"thickness")*1e3,grade:ne(h[1],"grade")||""};let i={};for(let h of t.matchAll(/<PlateType ([^>]*)\/?>/g))i[ne(h[1],"id")]={gauge:ne(h[1],"gauge")||"",name:ne(h[1],"name")||"",l:+ne(h[1],"length")*1e3,w:+ne(h[1],"width")*1e3};let s={},r={};for(let h of t.matchAll(/<Frame ([^>]*)>([\s\S]*?)<\/Frame>/g)){let f=h[1],c=h[2],d=ne(f,"name"),m=[];for(let _ of c.matchAll(/<WoodMember ([^>]*)>([\s\S]*?)<\/WoodMember>/g)){let y=_[1],v=/<FrontFace>\s*<Face ([^>]*)\/>/.exec(_[2]),A=/<BackFace>\s*<Face ([^>]*)\/>/.exec(_[2]);if(!v)continue;let R=e[ne(y,"timberID")]||{h:0,t:+ne(y,"overallThickness")*1e3},C=ne(y,"orientation")==="flatwise",D=Jc(ne(v[1],"polygon")),w=+ne(v[1],"z")*1e3,M=A?Jc(ne(A[1],"polygon")):null,S=A?+ne(A[1],"z")*1e3:w+(C?R.h:R.t),I=[..._[2].matchAll(/<Bevel ([^>]*)\/>/g)].flatMap(z=>["upperPoint","lowerPoint"].map(Z=>ne(z[1],Z)).filter(Boolean).map(Z=>{let U=Z.split(",").map(Number);return[U[0]*1e3,U[1]*1e3,w+U[2]*1e3]}));m.push({name:ne(y,"name"),type:ne(y,"type"),X:I,kind:/^K\d/.test(ne(y,"name")||"")?"Klin":ov[ne(y,"type")]||ne(y,"type"),flat:C,F:D,B:M,z0:w,z1:S,b:Math.round(Math.min(R.t,R.h)),h:Math.round(Math.max(R.t,R.h)),grade:R.grade,ply:+ne(y,"ply")||1})}let x=[...c.matchAll(/<Plate plateTypeID="([^"]*)" polygon="([^"]*)"[\s\S]*?<\/Plate>/g)].map(_=>({pt:i[_[1]]||{name:_[1]},P:Jc(_[2])})),g={id:ne(f,"id"),name:d,family:ne(f,"family")||"",type:ne(f,"type")||"",ply:+ne(f,"ply")||1,qty:+ne(f,"quantity")||0,members:m,plates:x},p=/<Information ([^>]*)\/>/.exec(c);p&&(g.span=+ne(p[1],"indicativeSpan")*1e3,g.pitch=+ne(p[1],"indicativePitch"),g.height=+ne(p[1],"indicativeHeight")*1e3,g.weight=+ne(p[1],"indicativeWeight")),s[d]=g,r[g.id]=g}let o=h=>h.split(",").map(f=>+f*1e3),a=[...t.matchAll(/<BuildingFrame frameID="([^"]*)">\s*<Position origin="([^"]*)" xAxis="([^"]*)" yAxis="([^"]*)" zAxis="([^"]*)"/g)].map(h=>{let[f,c,d,m]=[h[2],h[3],h[4],h[5]].map(o),x=g=>g.map((p,_)=>(p-f[_])/1e3);return{name:(r[h[1]]||{}).name,o:f,ex:x(c),ey:x(d),ez:x(m)}}),l=(/<Building job="([^"]*)"/.exec(t)||[])[1]||"",u=ne(t.slice(0,600),"originator")||"";return{job:l,ver:u,frames:s,inst:a,timber:e,plateTypes:i}}var br=(n,t,e)=>[0,1,2].map(i=>n.o[i]+t[0]*n.ex[i]+t[1]*n.ey[i]+e*n.ez[i]),Si=n=>n.F.map(t=>[t[0],t[1],n.z0]).concat((n.B||n.F).map(t=>[t[0],t[1],n.z1]),n.X||[]);var Mr=n=>+String(n).replace(/\s/g,"").replace(",","."),av={"HORN\xCD P\xC1S":"Horn\xFD p\xE1s","DOLN\xCD P\xC1S":"Doln\xFD p\xE1s",DIAGON\u00C1LA:"Diagon\xE1la",VERTIK\u00C1LA:"Zvislica","KONCOV\xC1 VERTIK\xC1LA":"Koncov\xE1 zvislica",KL\u00CDN:"Klin",P\u0158\u00CDLO\u017DKA:"Pr\xEDlo\u017Eka",NADSTAVEC:"Nadstavec",VZP\u011ARA:"Vzpera",V\u00DDM\u011ANA:"V\xFDmena"},Ki=n=>String(n||"").replace(/^\d+x/i,"").replace(/\.\d+[a-z]?$/i,""),$d=n=>{let t=String(n||"").toUpperCase().replace(/\s+/g," ").trim();return av[t]||(t?t.charAt(0)+t.slice(1).toLowerCase():"")},lv=n=>n.filter(t=>t.str&&t.str.trim()).map(t=>({x:t.transform[4],y:t.transform[5],w:t.width||0,h:Math.abs(t.transform[3])||6,s:t.str.trim()}));function Yd(n){let t="";return n.forEach((e,i)=>{if(i){let s=n[i-1],r=e.x-(s.x+s.w);t+=r>.18*Math.min(s.h,e.h)||!s.w?" ":""}t+=e.s}),t}function Qc(n,t=2.5){let e=n.slice().sort((s,r)=>r.y-s.y||s.x-r.x),i=[];return e.forEach(s=>{let r=i.find(o=>Math.abs(o.y-s.y)<=t);r?r.items.push(s):i.push({y:s.y,items:[s]})}),i.forEach(s=>{s.items.sort((r,o)=>r.x-o.x),s.x0=s.items[0].x,s.t=Yd(s.items)}),i.sort((s,r)=>r.y-s.y)}var Xd=(n,t,e,i,s)=>Yd(n.filter(r=>r.x>=t&&r.x<=e&&r.y>=i&&r.y<=s).sort((r,o)=>r.x-o.x));function jd(n){let t={},e=s=>(s=Ki(s),t[s]=t[s]||{mark:s,count:null,timber:[],plates:[],cut:[],pages:[],variants:[]}),i="";return n.forEach(({words:s,w:r},o)=>{let a=Qc(s),l=a.map(f=>f.t).join(`
`);if(!i){let f=/Zakázka č\.:\s*(\S+)/.exec(l);f&&(i=f[1])}let u=/Výkaz materiálu:\s*(\S+)/.exec(l);if(u){let f=e(u[1]);f.pages.push(o+1);let c="",d="";a.forEach(m=>{let x=m.t;if(/^Řezivo$/.test(x)){c="r";return}if(/^Sklad spojovacích prostředků/.test(x)){c="p";return}if(/^(Souhrn|Sumář)/.test(x)){c="";return}if(c==="r"){let g=/^(\d+)\s*x\s*(\d+)\s+(\S+)\s+(\d+)\s+(\d+)/.exec(x);g?f.timber.push({kind:d,b:+g[1],h:+g[2],grade:g[3],len:+g[4],qty:+g[5]}):!/\d/.test(x)&&!/Rozměr|Čistá|Množství|Pozn/.test(x)&&(d=$d(x))}if(c==="p"){let g=/^(\S+)\s+(\d+)\s+(\d+)\s+(\d+)\s*x\s*(\d+)/.exec(x);g&&!/^Typ/.test(x)&&f.plates.push({gauge:g[1],qty:+g[2],name:g[3],w:+g[4],l:+g[5]})}});return}if(/POŘEZOVÉ SCHÉMA/.test(l)){let f=Qc(s.filter(y=>y.h>10&&y.y<40)).flatMap(y=>y.t.split(/\s+/).map(v=>({s:v}))),c=f.find(y=>/^(\d+x)?[A-Z]{1,3}\d+[A-Z]?(\.\d+[a-z]?)?$/.test(y.s)),d=a.find(y=>y.y>780&&/^[A-Z]{1,3}\d/.test(y.t)),m=c?c.s:d?d.items[0].s:"?",x=e(m);x.pages.push(o+1);let g=Qc(s.filter(y=>y.x<r*.25)),p=/^([A-ZÁČĎÉĚÍŇÓŘŠŤÚŮÝŽ][A-ZÁČĎÉĚÍŇÓŘŠŤÚŮÝŽ ]+?)\s*-\s*(\S+)$/,_=g.filter(y=>p.test(y.t)&&!/STRANA|ZAKÁZKY|SCHÉMA/.test(y.t));_.forEach((y,v)=>{let A=p.exec(y.t),R=/\/$/.test(A[2]),C=v+1<_.length?_[v+1].y:60,D=K=>K.y<=y.y+.5&&K.y>C+.5,w=K=>s.find(ut=>D(ut)&&K.test(ut.s)&&ut.x<r*.3),M=(K,ut)=>{let st=w(K);if(!st)return null;let et=Xd(s,st.x+20,r*.56,st.y-4,st.y+4);return ut.exec(et)||null},S=M(/^Rozměr/,/(\d+)\s*x\s*(\d+)\s*mm\s*(\S+)/),I=M(/^Celková/,/(\d+)\s*mm/),z=M(/^Středová/,/(\d+)\s*mm/),Z=M(/^Ks$/,/na vrstvu:\s*(\d+)/),U=M(/^Ks$/,/celkem:\s*(\d+)/),T=s.filter(K=>D(K)&&K.s==="Ks"&&K.x<r*.3).map(K=>Xd(s,K.x-1,r*.56,K.y-4,K.y+4)),V=s.filter(K=>K.y<=y.y+4&&K.y>C+.5&&K.x>r*.55&&/^\d+(,\d+)?°$/.test(K.s)).map(K=>Mr(K.s.replace("\xB0",""))),X=g.filter(K=>K.y<y.y-2&&K.y>C&&/^(\d+ ks )?\S+ [0-9s]+-[0-9s]+$/.test(K.t)).map(K=>K.t);x.cut.push({kind:$d(A[1]),label:A[2].replace(/\/$/,""),mir:R,b:S?+S[1]:null,h:S?+S[2]:null,grade:S?S[3]:"",len:I?+I[1]:null,lenC:z?+z[1]:null,perLayer:+((T.map(K=>/na vrstvu:\s*(\d+)/.exec(K)).find(Boolean)||[])[1]||NaN)||(Z?+Z[1]:null),total:+((T.map(K=>/celkem:\s*(\d+)/.exec(K)).find(Boolean)||[])[1]||NaN)||(U?+U[1]:null),ang:V,nodes:X})});return}let h=a.find(f=>/^(\S+)\s*-\s*(\d+)\s*ks(?![a-zá-ž])/.test(f.t));if(h){let f=/^(\S+)\s*-\s*(\d+)\s*ks(?![a-zá-ž])/.exec(h.t),c=e(f[1]);c.variants.includes(f[1])||(c.variants.push(f[1]),c.count=(c.count||0)+ +f[2]),c.pages.push(o+1),c.drawPage=o+1;let d=/1:(\d+)/.exec(l);d&&(c.scale=+d[1]);let m=/Hmotnost:\s*([\d,]+)\s*kg/.exec(l);m&&(c.mass=Mr(m[1]))}}),{job:i,trusses:t}}function Zd(n){let t={};return n.forEach(({words:e})=>{e.forEach(i=>{let s=/^Vazník:\s*(\S+)$/.exec(i.s);if(!s)return;let r=e.filter(x=>x.x>=i.x-5&&x.x<i.x+260&&x.y<=i.y+1&&x.y>i.y-56).map(x=>x.s).join(" | "),o=x=>{let g=x.exec(r);return g?g[1]:null},a=Ki(s[1]),l=t[a],u=t[a]={mark:a},h=o(/Počet vaz\.:\s*(\d+)/),f=o(/Rozpětí:\s*([\d,]+)\s*m/),c=o(/Výška:\s*([\d,]+)\s*m/),d=o(/Sklon:\s*([\d.,]+)/),m=o(/Vrstev:\s*(\d+)/);h&&(u.count=+h+(l&&l.count&&l.v!==s[1]?l.count:0)),u.v=s[1],f&&(u.span=Mr(f)),c&&(u.height=Mr(c)),d&&(u.pitch=Mr(d)),m&&(u.ply=+m)})}),t}async function th(n,t){let e=await n.getDocument({data:new Uint8Array(t),verbosity:0,isEvalSupported:!1}).promise,i=[];for(let s=1;s<=e.numPages;s++){let r=await e.getPage(s),o=r.getViewport({scale:1}),a=await r.getTextContent();i.push({w:o.width,h:o.height,words:lv(a.items)}),r.cleanup()}try{await e.destroy()}catch{}return i}var Kd=(n,t)=>[n[0]-t[0],n[1]-t[1],n[2]-t[2]],Qd=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],eh=(n,t)=>n[0]*t[0]+n[1]*t[1]+n[2]*t[2];function cv(n){let t=[],e=n.length;for(let i=0;i<e;i++)for(let s=i+1;s<e;s++)for(let r=s+1;r<e;r++){let o=Qd(Kd(n[s],n[i]),Kd(n[r],n[i])),a=Math.hypot(...o);if(a<1e-6)continue;o=o.map(f=>f/a);let l=eh(o,n[i]),u=0,h=0;for(let f of n){let c=eh(o,f)-l;if(c>.05?u++:c<-.05&&h++,u&&h)break}u&&h||(u&&(o=o.map(f=>-f),l=-l),t.some(f=>Math.abs(f[0]-o[0])<1e-4&&Math.abs(f[1]-o[1])<1e-4&&Math.abs(f[2]-o[2])<1e-4&&Math.abs(f[3]-l)<.05)||t.push([o[0],o[1],o[2],l]))}return t}function hv(n){let t=null;n.forEach((u,h)=>{let f=n[(h+1)%n.length],c=Math.hypot(f[0]-u[0],f[1]-u[1]);(!t||c>t.l)&&(t={l:c,d:[(f[0]-u[0])/(c||1),(f[1]-u[1])/(c||1)]})});let e=t.d,i=[-e[1],e[0]],s=n.map(u=>u[0]*e[0]+u[1]*e[1]),r=n.map(u=>u[0]*i[0]+u[1]*i[1]),o=Math.min(...s),a=Math.max(...s),l=(Math.min(...r)+Math.max(...r))/2;return[e[0]*o+i[0]*l,e[1]*o+i[1]*l,e[0]*a+i[0]*l,e[1]*a+i[1]*l]}function uv(n){let t=n.P;if(!t||t.length<3)return null;let e=[t.reduce((u,h)=>u+h[0],0)/t.length,t.reduce((u,h)=>u+h[1],0)/t.length],i=null;t.forEach((u,h)=>{let f=t[(h+1)%t.length],c=Math.hypot(f[0]-u[0],f[1]-u[1]);(!i||c>i.l)&&(i={l:c,a:Math.atan2(f[1]-u[1],f[0]-u[0])})});let s=[Math.cos(i.a),Math.sin(i.a)],r=[-s[1],s[0]],o=t.map(u=>(u[0]-e[0])*s[0]+(u[1]-e[1])*s[1]),a=t.map(u=>(u[0]-e[0])*r[0]+(u[1]-e[1])*r[1]),l=n.pt||{};return{type:l.name||"",gauge:l.gauge||"",l:Math.round(Math.max(...o)-Math.min(...o)),w:Math.round(Math.max(...a)-Math.min(...a)),at:e,a:(i.a*180/Math.PI%180+180)%180}}function tf(n,t,e={}){let i=Math.min(...n.inst.flatMap(f=>(n.frames[f.name]||{members:[]}).members.flatMap(c=>Si(c).map(d=>br(f,d,d[2])[2])))),s=Math.min(...t.flatMap(f=>f.members.flatMap(c=>c.V.map(d=>qd(f,d)[2])))),r=isFinite(i)&&isFinite(s)?i-s:0,o={},a=[];n.inst.forEach((f,c)=>{let d=n.frames[f.name];if(!d||!d.members.length)return;let m=Ki(f.name),x=d.members.flatMap(z=>[z.z0,z.z1]),g=Math.min(...x),p=Math.max(...x),_=(g+p)/2,y=(p-g)/2,v=Qd(f.ex,f.ey),A=eh(v,f.ez)<0?-1:1,R=f.ez.map(z=>z*A),C=d.name+"|"+A,D=o[C];D||(D=o[C]=d.members.map(z=>{let Z=Si(z).map(T=>[T[0],T[1],A*(T[2]-_)]),U=vr(cv(Z));return{label:String(z.name||"").replace(/\/$/,""),mir:/\/$/.test(z.name||""),kind:z.kind,ply:0,V:U.V.length>=4?U.V:Z,F:U.F,convex:!0,poly:z.F,axis:hv(z.F),mxq:{b:z.b,h:z.h,flat:z.flat,grade:z.grade,name:z.name,ply:z.ply||1}}}));let w=[f.o[0]+f.ez[0]*_,f.o[1]+f.ez[1]*_,f.o[2]+f.ez[2]*_-r],M=Math.hypot(f.ex[0],f.ex[1]),S=Math.hypot(f.ez[0],f.ez[1]),I={k:a.length,tm:m,mx:{o:w,ex:f.ex,ey:f.ey,ez:R},P0:[w[0],w[1]],z:w[2],u:M>1e-6?[f.ex[0]/M,f.ex[1]/M]:[1,0],n:S>1e-6?[R[0]/S,R[1]/S]:[0,1],c:M,s:f.ex[2],w2:y,ply:d.ply||1,members:D,plates:dv(d,e[m]),variant:f.name};Math.abs(R[2])>.5&&(I.lie={X:f.ex,Y:f.ey,N:R}),a.push(I)});let l=f=>{let c=1/0,d=0,m=0,x=0;return f.members.forEach(g=>g.V.forEach(p=>{let _=qd(f,p);_[2]<c&&(c=_[2]),d+=_[0],m+=_[1],x++})),{z:c,x:d/(x||1),y:m/(x||1)}},u=t.map(f=>({tm:f.tm,...l(f)})),h=[];if(a.forEach(f=>{let c=l(f),d=null;u.forEach(m=>{if(m.tm!==f.tm)return;let x=Math.hypot(m.x-c.x,m.y-c.y);(!d||x<d.d)&&(d={d:x,b:m})}),d&&d.d<1500&&h.push(d.b.z-c.z)}),h.length){h.sort((c,d)=>c-d);let f=h[h.length>>1];Math.abs(f)>.5&&a.forEach(c=>{c.mx.o[2]+=f,c.z=c.mx.o[2]})}return{sol:a,dz:r}}function qd(n,t){if(n.mx){let{o:r,ex:o,ey:a,ez:l}=n.mx;return[0,1,2].map(u=>r[u]+t[0]*o[u]+t[1]*a[u]+t[2]*l[u])}if(n.lie){let{X:r,Y:o,N:a}=n.lie,l=t[2]-n.w2;return[0,1,2].map(u=>(u<2?n.P0[u]:n.z)+t[0]*r[u]+t[1]*o[u]+l*a[u])}let e=n.c??1,i=n.s||0,s=t[0]*e-t[1]*i;return[n.P0[0]+s*n.u[0]+t[2]*n.n[0],n.P0[1]+s*n.u[1]+t[2]*n.n[1],(n.z||0)+t[0]*i+t[1]*e]}var Jd=new WeakMap;function dv(n,t){let e=Jd.get(n);if(e)return e;let i=t&&t.plates||[];return e=n.plates.map(s=>{let r=uv(s);if(!r)return null;let o=s.pt||{};o.w&&o.l&&(r.w=Math.round(Math.min(o.w,o.l)),r.l=Math.round(Math.max(o.w,o.l)));let a=i.find(l=>l.gauge===r.gauge&&Math.abs(Math.min(l.w,l.l)-r.w)<3&&Math.abs(Math.max(l.w,l.l)-r.l)<3);return a&&(r.type=a.type),r}).filter(Boolean),Jd.set(n,e),e}var Qo=n=>Math.round(n*10)/10;function fv(n,t){let e=n.map((a,l)=>{let u=n[(l+1)%n.length],h=Math.hypot(u[0]-a[0],u[1]-a[1]);return{l:h,d:h?[(u[0]-a[0])/h,(u[1]-a[1])/h]:[1,0]}}).sort((a,l)=>l.l-a.l),i=a=>{let l=n.map(u=>-u[0]*a[1]+u[1]*a[0]);return Math.max(...l)-Math.min(...l)},s=t?e.filter(a=>a.l>=.5*e[0].l&&Math.abs(i(a.d)-t)<1).sort((a,l)=>Math.abs(i(a.d)-t)-Math.abs(i(l.d)-t)||l.l-a.l):[],r=t&&!s.length?e.filter(a=>a.l>5&&Math.abs(i(a.d)-t)<1):[],o=(s[0]||r[0]||e[0]).d;return(o[0]<-1e-9||Math.abs(o[0])<1e-9&&o[1]<0)&&(o=[-o[0],-o[1]]),o}var ef=n=>{n=n.slice().sort((s,r)=>s[0]-r[0]||s[1]-r[1]);let t=(s,r,o)=>(r[0]-s[0])*(o[1]-s[1])-(r[1]-s[1])*(o[0]-s[0]),e=[],i=[];for(let s of n){for(;e.length>=2&&t(e[e.length-2],e[e.length-1],s)<=1e-9;)e.pop();e.push(s)}for(let s=n.length-1;s>=0;s--){let r=n[s];for(;i.length>=2&&t(i[i.length-2],i[i.length-1],r)<=1e-9;)i.pop();i.push(r)}return e.slice(0,-1).concat(i.slice(0,-1))},nf=(n,t)=>{let e=(i,s)=>Math.max(...i.map(r=>Math.min(...s.map(o=>Math.hypot(r[0]-o[0],r[1]-o[1])))));return Math.max(e(n,t),e(t,n))},pv=(n,t)=>{let e=(i,s)=>Math.max(...i.map(r=>Math.min(...s.map(o=>Math.hypot(r[0]-o[0],r[1]-o[1],r[2]-o[2])))));return Math.max(e(n,t),e(t,n))};function nh(n,t){let e=n.V,i=e.map(y=>[y[0],y[1]]),s=ef(i),r=fv(s,t),o=[-r[1],r[0]],a=e.map(y=>y[0]*r[0]+y[1]*r[1]),l=e.map(y=>y[0]*o[0]+y[1]*o[1]),u=e.map(y=>y[2]),h=Math.min(...a),f=Math.max(...a),c=(Math.min(...l)+Math.max(...l))/2,d=(Math.min(...u)+Math.max(...u))/2,m=Math.max(...u)-Math.min(...u)>(t||0)+1,x=-1e9,g=1e9;(n.F||[]).forEach(y=>{let v=Math.hypot(...y.n),A=Math.abs(y.n[2])/(v||1),R=!m&&A>.02&&A<.995,C=Math.hypot(y.n[0],y.n[1])||1,D=R?[y.n[0]/C,y.n[1]/C,0]:y.n,w=R?y.idx.map(Z=>e[Z]).reduce((Z,U)=>U[0]*D[0]+U[1]*D[1]>Z[0]*D[0]+Z[1]*D[1]?U:Z):e[y.idx[0]],M=D[0]*w[0]+D[1]*w[1]+D[2]*w[2],S=D[0]*r[0]+D[1]*r[1],I=D[0]*o[0]*c+D[1]*o[1]*c+D[2]*d;if(Math.abs(S)<1e-12)return;let z=(M-I)/S;S>0?g=Math.min(g,z):x=Math.max(x,z)});let p=[];(n.F||[]).forEach(y=>{let v=Math.hypot(...y.n),A=Math.abs(y.n[2])/(v||1);if(A>.02&&A<.995){let R=y.idx.reduce((C,D)=>C+e[D][0]*r[0]+e[D][1]*r[1],0)/y.idx.length;p.push({ang:Qo(Math.asin(A)*180/Math.PI),end:R-h<(f-h)/2?0:1,P:ef(y.idx.map(C=>[e[C][0],e[C][1]]))})}});let _=[];return s.forEach((y,v)=>{let A=s[(v+1)%s.length],R=Math.hypot(A[0]-y[0],A[1]-y[1]);if(R<3)return;let C=Math.abs((A[0]-y[0])*r[0]+(A[1]-y[1])*r[1])/R,D=Math.acos(Math.min(1,C))*180/Math.PI;D>.3&&D<89.7&&_.push({ang:Qo(D),end:(y[0]+A[0])/2*r[0]+(y[1]+A[1])/2*r[1]-h<(f-h)/2?0:1})}),{len:f-h,lenC:g>x?g-x:null,d:r,n:o,s0:h,s1:f,out:s,thick:Math.max(...u)-Math.min(...u),bev:p,ang:_}}function sf({pmr:n,mxf:t=null,vyr:e=null,tl:i=null}){let s=_r(n),r=Object.fromEntries(n.frames.map(c=>[c.mark,c])),o={},a={};n.layout.frames.forEach(c=>{a[c.tm]=(a[c.tm]||0)+1});let l=s;if(t&&t.inst&&t.inst.length)try{let c=tf(t,s,r);c.sol.some(d=>r[d.tm])&&(l=c.sol.filter(d=>r[d.tm]))}catch(c){console.warn("MXF",c)}let u=l!==s;if(u){let c=x=>{let g=x.members.flatMap(p=>p.V.map(_=>He(x,_)));return[0,1].map(p=>g.reduce((_,y)=>_+y[p],0)/(g.length||1))},d=l.map(x=>({S:x,c:c(x)})),m=[];s.forEach(x=>{let g=c(x),p=null;d.forEach((_,y)=>{if(_.S.tm!==x.tm)return;let v=Math.hypot(_.c[0]-g[0],_.c[1]-g[1]);(!p||v<p.d)&&(p={d:v,j:y})}),p&&p.d<3e3&&m.push(d.splice(p.j,1)[0].S)}),l=m.concat(d.map(x=>x.S))}l.forEach((c,d)=>{c.k=d}),u?l.forEach(c=>{o[c.tm]=(o[c.tm]||0)+1}):Object.assign(o,a);let h=n.frames.filter(c=>o[c.mark]).map(c=>{let d=l.find(_=>_.tm===c.mark),m=e&&e.trusses[c.mark];if(u){let _=t.frames[d.variant],y=d.members.map((v,A)=>{let R=v.mxq;return{i:A,m:v,ply:0,src:v.label,label:v.label,kind:v.kind,b:R.b,h:R.h,dep:R.flat?R.b:R.h,flat:R.flat,grade:R.grade,mxB:!1,mir:v.mir}});return y.forEach(v=>{v.dim=nh(v.m,v.dep),v.ukos=v.flat?v.dim.ang.map(A=>({ang:A.ang,end:A.end,flat:!0})):v.dim.bev,v.rez=v.flat?v.dim.bev.map(A=>({ang:A.ang,end:A.end})):v.dim.ang}),{mark:c.mark,F:c,S:d,MX:_,PV:m,count:o[c.mark],count0:a[c.mark]||0,mem:y,plates:d.plates,box:c.box,lie:!!d.lie,brace:!!c.brace,span:c.box[2]-c.box[0],height:c.box[3]-c.box[1],tlc:i&&i[c.mark]?i[c.mark].count:null,fromMx:!0}}let x=t&&t.frames[c.mark];if(t&&d){let _=Object.values(t.frames).filter(y=>Ki(y.name)===c.mark);if(_.length>1||!x&&_.length){let y=null;_.forEach(v=>{let A=v.members.map(C=>Si(C).map(D=>[D[0],D[1]])),R=0;d.members.forEach(C=>{let D=C.V.map(w=>[w[0],w[1]]);R+=Math.min(...A.map(w=>nf(D,w)))}),(!y||R<y.t)&&(y={fr:v,t:R})}),x=y.fr}}let g=d?d.members.map((_,y)=>({i:y,m:_,ply:_.ply||0,src:_.label,kind:_.kind})):[];if(x){let _=x.members.map(y=>({q:y,P:Si(y).map(v=>[v[0],v[1]])}));g.forEach(y=>{let v=null;if(_.forEach(A=>{let R=nf(y.m.V.map(C=>[C[0],C[1]]),A.P);(!v||R<v.h)&&(v={h:R,o:A})}),v&&v.h<30){let A=v.o.q;Object.assign(y,{label:A.name,kind:A.kind,b:A.b,h:A.h,dep:A.flat?A.b:A.h,flat:A.flat,grade:A.grade,mxB:!!A.B,dev2:v.h})}})}if(g.forEach(_=>{if(!_.label){let y=c.members.find(w=>w.label===_.src);_.label=_.src;let v=y?y.depth:0,A=Math.round(v/5)*5,R=Math.abs(v-A)<1?A:v,C=0,D=(()=>{let w=_.m.V.map(M=>M[2]);return Math.max(...w)-Math.min(...w)})();_.b=Math.round(Math.min(R,D)),_.h=Math.round(Math.max(R,D)),_.dep=R,_.grade=c.mat||""}}),g.forEach(_=>{_.dim=nh(_.m,_.dep),_.flat==null&&(_.flat=_.dim.thick>(_.dep||0)+1),_.ukos=_.flat?_.dim.ang.map(y=>({ang:y.ang,end:y.end,flat:!0})):_.dim.bev,_.rez=_.flat?_.dim.bev.map(y=>({ang:y.ang,end:y.end})):_.dim.ang}),!x&&m&&m.cut.length){let _=v=>/Horn/.test(v||"")?"O":/Doln/.test(v||"")?"U":"W",y=m.cut.map(v=>({c:v,n:v.total!=null?v.total/Math.max(1,o[c.mark]):99}));g.filter(v=>!v.ply).sort((v,A)=>A.dim.len-v.dim.len).forEach(v=>{let A=Math.round(v.dim.len),R=v.dim.lenC==null?null:Math.round(v.dim.lenC),C=y.filter(w=>w.n>0&&w.c.len!=null&&Math.abs(w.c.len-A)<=1&&(!w.c.b||w.c.b===v.b&&w.c.h===v.h)&&(w.c.lenC==null||R==null||Math.abs(w.c.lenC-R)<=1)).sort((w,M)=>(_(M.c.kind)===_(v.kind))-(_(w.c.kind)===_(v.kind))||Math.abs(w.c.len-A)-Math.abs(M.c.len-A));if(!C.length)return;let D=C[0];D.n--,v.label=D.c.label,v.kind=D.c.kind,v.byPdf=!0,g.filter(w=>w.ply&&w.i!==v.i&&w.m.V===v.m.V).forEach(w=>{w.label=v.label,w.kind=v.kind})})}let p=(c.plates||[]).filter(_=>_.at).map(_=>({type:_.type,gauge:_.gauge,w:_.w,l:_.l,at:_.at,a:_.a||0}));return{mark:c.mark,F:c,S:d,MX:x,PV:m,count:o[c.mark],mem:g,plates:p,box:c.box,lie:!!(d&&d.lie),brace:!!c.brace,span:c.box[2]-c.box[0],height:c.box[3]-c.box[1],tlc:i&&i[c.mark]?i[c.mark].count:null}}).sort((c,d)=>c.mark.localeCompare(d.mark,"sk",{numeric:!0})),f={job:n.meta&&n.meta.JobNo||"",meta:n.meta||{},pmr:n,sol:l,sol0:s,useMx:u,types:h,byMark:r,mxf:t,vyr:e,tl:i};return f.chk=mv(f),f}function mv(n){let t={};if(n.types.forEach(e=>{t[e.mark]={mxf:null,cut:[],plates:null,count:{plan:e.count,pdf:e.PV?e.PV.count:null,tl:e.tlc}}}),n.mxf){let e=(n.sol0||n.sol).map(l=>({S:l,V:l.members.map(u=>u.V.map(h=>He(l,h)))})),i=Math.min(...n.mxf.inst.flatMap(l=>(n.mxf.frames[l.name]||{members:[]}).members.flatMap(u=>Si(u).map(h=>br(l,h,h[2])[2])))),s=Math.min(...e.flatMap(l=>l.V.flat().map(u=>u[2]))),r=i-s,o=l=>[0,1,2].map(u=>l.reduce((h,f)=>h+f[u],0)/(l.length||1)),a=new Set;n.mxf.inst.forEach(l=>{let u=n.mxf.frames[l.name],h=Ki(l.name);if(!u||!t[h])return;let f=t[h].mxf=t[h].mxf||{n:0,max:0,bad:[],miss:0},c=u.members.map(g=>({q:g,V:Si(g).map(p=>br(l,p,p[2]))})),d=o(c.flatMap(g=>g.V)),m=null;if(e.forEach((g,p)=>{if(a.has(p)||g.S.tm!==h)return;let _=o(g.V.flat()),y=Math.hypot(_[0]-d[0],_[1]-d[1],_[2]+r-d[2]);(!m||y<m.d)&&(m={o:g,k:p,d:y})}),f.n++,!m){f.miss++;return}a.add(m.k);let x=m.o.V.map(g=>g.map(p=>[p[0],p[1],p[2]+r]));c.forEach(g=>{let p=1/0;x.forEach(_=>{p=Math.min(p,pv(g.V,_))}),f.max=Math.max(f.max,p),p>1.5&&f.bad.push({label:g.q.name,dev:Qo(p),bev:!!g.q.B})})}),Object.values(t).forEach(l=>{if(l.mxf){l.mxf.max=Qo(l.mxf.max);let u=new Set;l.mxf.bad=l.mxf.bad.filter(h=>{let f=h.label;return u.has(f)?!1:(u.add(f),!0)})}})}return n.types.forEach(e=>{let i=e.PV,s=t[e.mark];if(!i||!i.cut.length)return;let r=e.S&&e.S.ply||1,o={};e.mem.forEach(h=>{o[h.i]=h});let a=[];n.sol.filter(h=>h.tm===e.mark).forEach(h=>h.members.forEach((f,c)=>{let d=n.useMx?(()=>{let x=f.mxq;return{label:f.label,kind:f.kind,b:x.b,h:x.h,dep:x.flat?x.b:x.h,ukos:null,np:x.ply}})():o[c];if(!d||d.ply)return;let m=h===e.S&&!n.useMx?d.dim:nh(f,d.dep);a.push({label:d.label,kind:d.kind,b:d.b,h:d.h,dim:m,ukos:d.ukos,np:d.np})}));let l={};a.forEach(h=>{(l[h.label]=l[h.label]||[]).push(h)});let u={};i.cut.forEach(h=>{(u[h.label]=u[h.label]||[]).push(h)}),Object.entries(u).forEach(([h,f])=>{let c=l[h]||[],d=c.map(M=>Math.round(M.dim.len)),m=c.map(M=>M.dim.lenC==null?null:Math.round(M.dim.lenC)),x=f.map(M=>M.len).filter(M=>M!=null),g=(M,S)=>M.some(I=>I!=null&&Math.abs(I-S)<=1),p=c.length&&x.length&&d.every(M=>g(x,M))&&x.every(M=>g(d,M)),_=f.map(M=>M.lenC).filter(M=>M!=null),y=!_.length||c.length&&_.every(M=>g(m,M)),v=f.some(M=>M.total==null)?null:f.reduce((M,S)=>M+S.total,0),A=!c.length||v==null||(n.useMx?c.reduce((M,S)=>M+(S.np||1),0):c.length*r)===v,R=f[0],C=!c.length||!R.b||c.every(M=>M.b===R.b&&M.h===R.h),D=[...new Set(c.flatMap(M=>M.dim.ang.map(S=>S.ang).concat(M.dim.bev.map(S=>S.ang))))],w=!c.length||f.every(M=>(M.ang||[]).every(S=>D.some(I=>Math.abs(I-S)<=.25||Math.abs(90-I-S)<=.25)));s.cut.push({label:h,kind:R.kind,pdf:{len:[...new Set(x)].join("/")||null,lenC:[...new Set(_)].join("/")||null,b:R.b,h:R.h,total:v,ang:[...new Set(f.flatMap(M=>M.ang||[]))]},our:{n:c.length,len:[...new Set(d)],lenC:[...new Set(m)],b:c[0]&&c[0].b,h:c[0]&&c[0].h,bev:[...new Set(c.flatMap(M=>(M.ukos||[]).map(S=>S.ang)))],ang:D},ok:!!(p&&y&&A&&C),okL:p,okC:y,okN:A,okS:C,okA:w})}),Object.keys(l).forEach(h=>{u[h]||s.cut.push({label:h,kind:l[h][0].kind,pdf:null,our:{n:l[h].length,len:[...new Set(l[h].map(f=>Math.round(f.dim.len)))]},ok:!1,miss:"pdf"})})}),n.types.forEach(e=>{let i=e.PV;if(!i)return;let s={},r=h=>Math.round(h/5)*5,o=(h,f,c)=>`${h}|${r(Math.min(f,c))}\xD7${r(Math.max(f,c))}`,a={};n.useMx?n.sol.filter(h=>h.tm===e.mark).forEach(h=>(h.plates||[]).forEach(f=>{let c=o(f.gauge,f.w,f.l);a[c]=a[c]||f.type,s[c]=(s[c]||0)+2*(h.ply||1)})):e.plates.forEach(h=>{let f=`${h.gauge}|${h.type}`;s[f]=(s[f]||0)+2*e.count});let l={};i.plates.forEach(h=>{let f=n.useMx?o(h.gauge,h.w,h.l):`${h.gauge}|${h.name}`;n.useMx&&(a[f]=h.name),l[f]=(l[f]||0)+h.qty});let u=[...new Set([...Object.keys(s),...Object.keys(l)])].sort();t[e.mark].plates={rows:u.map(h=>({k:a[h]?h.split("|")[0]+"|"+a[h]:h,our:s[h]||0,pdf:l[h]||0})),ok:u.every(h=>(s[h]||0)===(l[h]||0))}}),n.useMx&&n.types.forEach(e=>{let i=t[e.mark];i.count.pmr=e.count0,i.pmrDiff=i.mxf&&i.mxf.max>1.5||e.count0!==e.count?{n:e.count0,max:i.mxf?i.mxf.max:null,bad:i.mxf?i.mxf.bad:[]}:null,i.mxf0=i.mxf,i.mxf=null}),Object.values(t).forEach(e=>{e.ok=(!e.mxf||e.mxf.max<=1.5)&&e.cut.every(i=>i.ok)&&(!e.plates||e.plates.ok)&&(e.count.pdf==null||e.count.pdf===e.count.plan)&&(e.count.tl==null||e.count.tl===e.count.plan)}),t}var ta=[{k:"sp",n:"Zavetrenie spodn\xE9ho p\xE1su",col:3108816,css:"#2F6FD0"},{k:"dg",n:"Zavetrenie diagon\xE1l",col:13646380,css:"#D03A2C"},{k:"pd",n:"Pozd\u013A\u017Ene zavetrenie diagon\xE1l",col:14715422,css:"#E08A1E"},{k:"hp",n:"Pozd\u013A\u017Ene zavetrenie horn\xE9ho p\xE1su",col:4102730,css:"#3E9A4A"}],sh=(n,t)=>[n[0]-t[0],n[1]-t[1],n[2]-t[2]],gv=(n,t)=>n[0]*t[0]+n[1]*t[1],ih=n=>{let t=Math.hypot(...n)||1;return n.map(e=>e/t)},rf=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]];function xv(n,t){let e=[],i=t.a,s=t.b,r=sh(s,i);return n.sol.forEach(o=>{if(o.lie||Math.abs(o.s||0)>1e-6)return;let a=n.byMark[o.tm];if(!a||a.brace)return;let l=r[0]*o.n[0]+r[1]*o.n[1];if(Math.abs(l)<1e-6)return;let u=((o.P0[0]-i[0])*o.n[0]+(o.P0[1]-i[1])*o.n[1])/l;if(u<-.02||u>1.02)return;let h=[i[0]+r[0]*u,i[1]+r[1]*u,i[2]+r[2]*u],f=gv(sh(h,[o.P0[0],o.P0[1],0]),o.u)/(o.c||1);if(f<a.box[0]-30||f>a.box[2]+30)return;let c=si(a.members,f);if(!c)return;let d=h[2]-(o.z||0);e.push({lo:c[0],hi:c[1],y:d})}),e}function $s(n,t){let e=xv(n,t),i=Math.abs(t.b[2]-t.a[2])<50,s=e.length&&e.every(o=>o.hi-o.y<160),r=e.length&&e.filter(o=>o.y-o.lo<260).length>=e.length/2;return s?"hp":i?r||!e.length?"sp":"pd":"dg"}function ea(n,t){let e=ih(sh(n.b,n.a)),i=[-e[2]*e[0],-e[2]*e[1],1-e[2]*e[2]];Math.hypot(...i)<1e-6&&(i=[1,0,0]),i=ih(i);let s=rf(e,i),r=(n.r||0)*Math.PI/180;t==="sp"&&(r=Math.PI/2);let o=ih(i.map((l,u)=>Math.cos(r)*l-Math.sin(r)*s[u])),a=rf(e,o);return{X:e,H:o,T:a,h:Math.max(n.w,n.h),t:Math.min(n.w,n.h)}}var jt=(n,t,e,i,s,r={})=>Object.assign({id:n,sk:t,hu:e,g:i,k:s},r),yv=(n,t)=>jt("THT"+n+"-"+t,`THT \xD8${n},0-${t}`,`T\xE1ny\xE9rfej\u0171 facsavar \xD8${n},0-${t}`,"sp","tht",{d:n,l:t}),of=[jt("KONVEX4-40","Konvex \xD84,0-40","Bord\xE1sszeg \xD84,0-40","sp","klin",{d:4,l:40}),...[[6,80],[6,100],[6,120],[6,180],[8,80],[8,100],[8,120],[8,140],[8,160],[8,180],[8,200],[8,240],[8,260],[8,280],[8,300],[8,320],[8,360],[8,400]].map(([n,t])=>yv(n,t)),jt("VGZ7-180","VGZ \xD87,0-180","VGZ \xD87,0-180","sp","tht",{d:7,l:180}),jt("KOTVA10-180","Kotva M10-180","Alapcsavar M10-180","sp","kotva",{d:10,l:180}),jt("KOTVA12-180","Kotva M12-180","Alapcsavar M12-180","sp","kotva",{d:12,l:180}),jt("KOTVA12-180CH","Kotva M12-180 chemick\xE1","Alapcsavar M12-180 k\xE9miai","sp","kotva",{d:12,l:180}),jt("KOTVA12-280","Kotva M12-280","Alapcsavar M12-280","sp","kotva",{d:12,l:280}),jt("KOTVA10-120","Kotva M10-120","Alapcsavar M10-120","sp","kotva",{d:10,l:120}),jt("KOTVA10-120CHS","Kotva M10-120 chem. so sitkom","Alapcsavar M10-120 k\xE9miai kos\xE1rral","sp","kotva",{d:10,l:120}),jt("KOTVA10-120CH","Kotva M10-120 chemick\xE1","Alapcsavar M10-120 k\xE9miai","sp","kotva",{d:10,l:120}),jt("KOTVA16-125","Kotva M16-125","Alapcsavar M16-125","sp","kotva",{d:16,l:125}),jt("KOTVA16-200","Kotva M16-200","Alapcsavar M16-200","sp","kotva",{d:16,l:200}),jt("TYC12-1M","Z\xE1vitov\xE1 ty\u010D M12-1m","Menetes sz\xE1r M12 dl.1 m","sp","tyc",{d:12,l:1e3}),jt("HMOZ12","Mosadzn\xE1 rozpern\xE1 kotva M12","S\xE1rgar\xE9z d\xFCbel M12","sp","hmoz",{d:12,l:50}),jt("CHEM","Chemick\xE9 lepidlo","Vegyi r\xF6gz\xEDt\xE9s","sp","chem"),jt("MSKR12","Metrick\xE1 skrutka M12","Metrikus csavar M12","sp","skr",{d:12,l:120}),jt("MSKR12-80","Metrick\xE1 skrutka M12-80","Metrikus csavar M12-80","sp","skr",{d:12,l:80}),jt("MSKR12-120","Metrick\xE1 skrutka M12-120","Metrikus csavar M12-120","sp","skr",{d:12,l:120}),jt("MSKR10-120","Metrick\xE1 skrutka M10-120","Metrikus csavar M10-120","sp","skr",{d:10,l:120}),jt("MSKR10-160","Metrick\xE1 skrutka M10-160","Metrikus csavar M10-160","sp","skr",{d:10,l:160}),jt("MSKR10-180","Metrick\xE1 skrutka M10-180","Metrikus csavar M10-180","sp","skr",{d:10,l:180}),jt("RAMHM12","R\xE1mov\xE1 hmo\u017Edienka M12 so \u0161es\u0165hrannou hlavou","Keretd\xFCbel M12 hatlapfej\u0171","sp","hmoz",{d:12,l:120}),jt("UHOL05-21","Mal\xFD uho\u013En\xEDk 05_21","Sarok\xF6sszek\xF6t\u0151 (kicsi)","kov","uhol",{a:70,b:70,w:55,t:2}),jt("UHOL05-22","Stredn\xFD uho\u013En\xEDk 05_22","Sarok\xF6sszek\xF6t\u0151 (k\xF6zepes)","kov","uhol",{a:90,b:90,w:65,t:2.5}),jt("UHOL05-23","Ve\u013Ek\xFD uho\u013En\xEDk 05_23","Sarok\xF6sszek\xF6t\u0151 (nagy)","kov","uhol",{a:105,b:105,w:90,t:3}),jt("SPOJKA05-31","Krokvov\xE1 spojka 05_31","Szarufa csatlakoz\xF3 05_31","kov","spojka",{a:170,b:35,w:35,t:2}),jt("PAS40","Zavetrovac\xED p\xE1s 40mm dl.0,3m","Merev\xEDt\u0151 szalag 40mm hossz-0,3m","kov","pas",{w:40,l:300,t:2}),jt("STRM50-135","Strme\u0148 50x135","Gerendapapucs 50x135","kov","strm",{w:50,h:135,t:2}),jt("STRM60-120","Strme\u0148 60x120","Gerendapapucs 60x120","kov","strm",{w:60,h:120,t:2}),jt("STRM100-135","Strme\u0148 100x135","Gerendapapucs 100x135","kov","strm",{w:100,h:135,t:2}),jt("STRMV140-140","Strme\u0148 vonkaj\u0161\xED 140x140","K\xFCls\u0151 gerendapapucs 140x140","kov","strm",{w:140,h:140,t:2.5}),jt("STRML140-140","Strme\u0148 \u013Eav\xFD 140x140","Balos gerendapapucs 140x140","kov","strm",{w:140,h:140,t:2.5}),jt("STRMP140-140","Strme\u0148 prav\xFD 140x140","Jobbos gerendapapucs 140x140","kov","strm",{w:140,h:140,t:2.5}),jt("STRMV-MAX","Strme\u0148 vonkaj\u0161\xED najv\xE4\u010D\u0161\xED","Gerendapapucs - legnagyobb k\xFCls\u0151","kov","strm",{w:160,h:200,t:3}),jt("STRMI-MAX","Strme\u0148 vn\xFAtorn\xFD najv\xE4\u010D\u0161\xED","Gerendapapucs - legnagyobb bels\u0151","kov","strm",{w:160,h:200,t:3}),jt("STRMI140-200","Strme\u0148 vn\xFAtorn\xFD 140x200","Bels\u0151 gerendapapucs 140x200","kov","strm",{w:140,h:200,t:2.5}),jt("STRML140-200","Strme\u0148 \u013Eav\xFD 140x200","Balos gerendapapucs 140x200","kov","strm",{w:140,h:200,t:2.5}),jt("STRMP140-200","Strme\u0148 prav\xFD 140x200","Jobbos gerendapapucs 140x200","kov","strm",{w:140,h:200,t:2.5}),jt("PLAT100-8","Oce\u013Eov\xE1 plat\u0148a 100\xD7100\xD78","Ac\xE9llemez 100\xD7100\xD78","kov","plat",{w:100,h:100,t:8}),jt("PLAT120-10","Oce\u013Eov\xE1 plat\u0148a 120\xD7120\xD710","Ac\xE9llemez 120\xD7120\xD710","kov","plat",{w:120,h:120,t:10}),jt("PLAT140-10","Oce\u013Eov\xE1 plat\u0148a 140\xD7140\xD710","Ac\xE9llemez 140\xD7140\xD710","kov","plat",{w:140,h:140,t:10}),jt("PATKA","P\xE4tka st\u013Apa","Oszloptalp","kov","patka",{w:140,h:150,t:4}),jt("ZAVES350","Atyp. z\xE1ves 350mm","Atipikus gerendapapucs 350mm","kov","strm",{w:50,h:350,t:3}),jt("ZAVES350M","Atyp. z\xE1ves modifikovan\xFD 350mm","Atipikus gerendapapucs m\xF3dos\xEDtott 350mm","kov","strm",{w:50,h:350,t:3}),jt("BKP135","Uholn\xEDk BKP 135mm","Sz\xF6gvas BKP 135mm","kov","uhol",{a:135,b:135,w:60,t:3}),...[8,10,12,14,16,18,20,22,24,27,30].flatMap(n=>[jt("MAT"+n,"Matica M"+n,"Hatlap\xFA anya M"+n,"dop","mat",{d:n}),jt("PODV"+n,"Ve\u013Ek\xE1 podlo\u017Eka M"+n,"Nagy al\xE1t\xE9t M"+n,"dop","pod",{d:n,w:n*3.7}),jt("PODM"+n,"Mal\xE1 podlo\u017Eka M"+n,"Kis al\xE1t\xE9t M"+n,"dop","pod",{d:n,w:n*2.1})])],ia=[["A","Kotvenie"],["B","THT skrutky"],["C","Zavetrovac\xED p\xE1s"],["D","Uho\u013En\xEDky"],["E","Krokvov\xE1 spojka"],["F","Zavetrovac\xED v\xE4zn\xEDk"],["G","\u010Ciapka"],["H","Detail"],["I","V\xFDnimo\u010Dn\xE9"]],sa={ul:"v\xE4zn\xEDk na pom\xFArnici",vv:"v\xE4zn\xEDk na v\xE4zn\xEDku",zv:"zavetrenie na v\xE4zn\xEDku","*":"kdeko\u013Evek"},Qt=(n,t,e,i)=>({id:n,g:n[0],kd:t,it:e.map(([s,r])=>({pr:s,n:r})),sk:i||""}),rh=[Qt("A01","ul",[["KOTVA12-180",1],["PODV12",1]],"kotva pom\xFArnice"),Qt("A02","ul",[["TYC12-1M",1],["PODV12",1],["MAT12",1],["HMOZ12",1]],"z\xE1vitov\xE1 ty\u010D + rozpern\xE1 kotva"),Qt("A03","ul",[["TYC12-1M",1],["PODV12",1],["MAT12",1],["CHEM",1]],"z\xE1vitov\xE1 ty\u010D + chemick\xE1 kotva"),Qt("B01","ul",[["THT6-100",2]],"THT do pom\xFArnice"),Qt("B02","ul",[["THT8-120",2]],"THT do pom\xFArnice"),Qt("B03","ul",[["THT6-100",4]],"THT do pom\xFArnice"),Qt("B04","ul",[["THT6-120",2]],"THT do pom\xFArnice"),Qt("C01","ul",[["KONVEX4-40",16],["PAS40",2]],"zavetrovac\xED p\xE1s obojstranne"),Qt("C02","ul",[["KONVEX4-40",8],["PAS40",1]],"zavetrovac\xED p\xE1s jednostranne"),Qt("D01","ul",[["KONVEX4-40",16],["UHOL05-21",2]],"2 uho\u013En\xEDky"),Qt("D02","vv",[["KONVEX4-40",16],["UHOL05-21",2]],"2 uho\u013En\xEDky"),Qt("D03","ul",[["KONVEX4-40",32],["UHOL05-21",4]],"4 uho\u013En\xEDky"),Qt("D04","ul",[["KONVEX4-40",8],["UHOL05-21",1]],"1 uho\u013En\xEDk"),Qt("D05","vv",[["KONVEX4-40",8],["UHOL05-21",1]],"1 uho\u013En\xEDk"),Qt("D06","vv",[["KONVEX4-40",16],["UHOL05-21",2]],"2 uho\u013En\xEDky"),Qt("E01","ul",[["KONVEX4-40",8],["SPOJKA05-31",1]],"krokvov\xE1 spojka"),Qt("E02","ul",[["KONVEX4-40",16],["SPOJKA05-31",2]],"2 krokvov\xE9 spojky"),Qt("F01","zv",[["THT6-120",7]],"zavetrovac\xED v\xE4zn\xEDk bez OSB"),Qt("F02","zv",[["THT6-120",7]],"zavetrovac\xED v\xE4zn\xEDk bez OSB"),Qt("F03","zv",[["THT6-120",7]],"zavetrovac\xED v\xE4zn\xEDk bez OSB"),Qt("F04","zv",[["THT6-180",7]],"zavetrovac\xED v\xE4zn\xEDk s OSB"),Qt("F05","zv",[["THT6-180",7]],"zavetrovac\xED v\xE4zn\xEDk s OSB"),Qt("F06","zv",[["THT6-180",7]],"zavetrovac\xED v\xE4zn\xEDk s OSB"),Qt("F07","zv",[["THT6-120",1]],"zavetrenie \u2013 1 THT"),Qt("F08","zv",[["THT6-180",1]],"zavetrenie \u2013 1 THT cez OSB"),Qt("G01","vv",[["THT8-160",2]],"\u010Diapka"),Qt("G02","vv",[["THT8-120",2]],"\u010Diapka"),Qt("G03","vv",[["KONVEX4-40",8],["UHOL05-21",1]],"\u010Diapka s uho\u013En\xEDkom"),Qt("H01","*",[["KONVEX4-40",2],["STRMV140-140",1]],"strme\u0148 140\xD7140"),Qt("H02","*",[["KONVEX4-40",2],["STRM50-135",1]],"strme\u0148 50\xD7135"),Qt("H03","*",[["KOTVA10-120",4],["PODM10",8],["PATKA",2]],"p\xE4tky st\u013Apa"),Qt("H04","*",[["THT8-100",1]],"THT"),Qt("H05","*",[["THT8-400",2]],"dlh\xE9 THT"),Qt("H06","*",[["KOTVA10-120CHS",2],["PODV10",2],["STRMV140-140",1]],"strme\u0148 na chemick\xFDch kotv\xE1ch"),Qt("H07","*",[["KOTVA10-120CHS",2],["PODV10",2],["STRMV-MAX",1]],"ve\u013Ek\xFD strme\u0148 na kotv\xE1ch"),Qt("H08","*",[["STRMI-MAX",1]],"vn\xFAtorn\xFD strme\u0148"),Qt("I01","*",[["THT8-100",1]],""),Qt("I02","*",[["THT8-260",1]],""),Qt("I08","*",[["KOTVA12-180",1],["PODV12",1]],""),Qt("I09","*",[["MSKR10-120",4],["STRM50-135",1],["PODV10",4],["MAT10",4]],"strme\u0148 na skrutk\xE1ch")],oh={A:"#7B3FA0",B:"#1F5FA8",C:"#2E7D4F",D:"#C62828",E:"#B8860B",F:"#00838F",G:"#6D4C41",H:"#D84315",I:"#455A64"};function ah(n,t,e,i,s){s=s||oh[n]||"#333";let r=a=>`stroke="${s}" stroke-width="${a||1.2}" fill="none" vector-effect="non-scaling-stroke"`,o=a=>a.toFixed(1);switch(n){case"A":return`<rect x="${o(t-i)}" y="${o(e-i)}" width="${o(2*i)}" height="${o(2*i)}" ${r()}/><line x1="${o(t-i)}" y1="${o(e-i)}" x2="${o(t+i)}" y2="${o(e+i)}" ${r()}/><line x1="${o(t-i)}" y1="${o(e+i)}" x2="${o(t+i)}" y2="${o(e-i)}" ${r()}/>`;case"B":return`<line x1="${o(t-i)}" y1="${o(e-i)}" x2="${o(t+i)}" y2="${o(e+i)}" ${r(1.6)}/><line x1="${o(t-i)}" y1="${o(e+i)}" x2="${o(t+i)}" y2="${o(e-i)}" ${r(1.6)}/>`;case"C":return`<polygon points="${o(t)},${o(e-i)} ${o(t+i)},${o(e+i*.8)} ${o(t-i)},${o(e+i*.8)}" ${r()}/>`;case"D":return`<path d="M${o(t-i)} ${o(e-i)}V${o(e+i)}H${o(t+i)}" ${r(1.6)}/>`;case"E":return`<polygon points="${o(t)},${o(e-i)} ${o(t+i)},${o(e)} ${o(t)},${o(e+i)} ${o(t-i)},${o(e)}" ${r()}/>`;case"F":return`<circle cx="${o(t)}" cy="${o(e)}" r="${o(i)}" ${r()}/><line x1="${o(t-i)}" y1="${o(e)}" x2="${o(t+i)}" y2="${o(e)}" ${r()}/>`;case"G":return`<path d="M${o(t-i)} ${o(e+i*.6)}L${o(t)} ${o(e-i)}L${o(t+i)} ${o(e+i*.6)}" ${r(1.6)}/>`;case"H":return`<polygon points="${[0,1,2,3,4].map(a=>{let l=-Math.PI/2+a*4*Math.PI/5;return o(t+i*Math.cos(l))+","+o(e+i*Math.sin(l))}).join(" ")}" ${r()}/>`;default:return`<circle cx="${o(t)}" cy="${o(e)}" r="${o(i)}" ${r()}/><circle cx="${o(t)}" cy="${o(e)}" r="${o(i*.4)}" fill="${s}"/>`}}var na=n=>JSON.parse(JSON.stringify(n)),Er=()=>{let n=Sa();return n.spj||(n.spj={pr:{},ty:{}}),n.spj.pr=n.spj.pr||{},n.spj.ty=n.spj.ty||{},n.spj};function Fn(){let n=(Sa()||{}).spj||{},t={},e={};return of.forEach(i=>{t[i.id]=na(i)}),rh.forEach(i=>{e[i.id]=na(i)}),Object.entries(n.pr||{}).forEach(([i,s])=>{s===null?delete t[i]:t[i]=Object.assign(t[i]||{id:i},s,{own:!0})}),Object.entries(n.ty||{}).forEach(([i,s])=>{s===null?delete e[i]:e[i]=Object.assign(e[i]||{id:i,g:i[0]||"I",kd:"*",it:[],sk:""},s,{own:!0})}),{pr:t,ty:e}}var ra=n=>Object.values(n.ty).sort((t,e)=>t.id.localeCompare(e.id,"sk",{numeric:!0}));function lh(n){let t=Er(),e=na(n);delete e.own,t.ty[n.id]=e,ss()}function af(n){let t=Er();rh.some(e=>e.id===n)?t.ty[n]=null:delete t.ty[n],ss()}function lf(n){let t=Er(),e=na(n);delete e.own,t.pr[n.id]=e,ss()}function cf(n){let t=Er();of.some(e=>e.id===n)?t.pr[n]=null:delete t.pr[n],ss()}function hf(n){let t=Er();delete t.ty[n],ss()}var uf=n=>rh.some(t=>t.id===n),ch=[["tht","THT skrutka"],["klin","klinec / konvex"],["skr","metrick\xE1 skrutka"],["kotva","kotva"],["tyc","z\xE1vitov\xE1 ty\u010D"],["hmoz","hmo\u017Edinka / rozpern\xE1 kotva"],["chem","chemick\xE9 lepidlo"],["mat","matica"],["pod","podlo\u017Eka"],["plat","oce\u013Eov\xE1 plat\u0148a"],["uhol","uho\u013En\xEDk"],["spojka","krokvov\xE1 spojka"],["pas","p\xE1s"],["strm","strme\u0148 / z\xE1ves"],["patka","p\xE4tka st\u013Apa"],["ine","in\xE9"]],oa=[["sp","Spojovac\xED materi\xE1l"],["kov","Kovanie"],["dop","Doplnky"]];var wi=(n,t)=>[n[0]-t[0],n[1]-t[1],(n[2]||0)-(t[2]||0)],ri=(n,t)=>n[0]*t[0]+n[1]*t[1],vv=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],df=n=>{let t=Math.hypot(...n)||1;return n.map(e=>e/t)};function aa(n){return(n.pmr.layout.walls||[]).map((t,e)=>{if(!t.poly||t.poly.length<4)return null;let i=t.pl!=null||t.gap!=null;if(!(i?t.pl>1&&!t.tp&&(t.ph||0)>0:t.sup))return null;let s=t.poly,r=[(s[0][0]+s[1][0])/2,(s[0][1]+s[1][1])/2],o=[(s[3][0]+s[2][0])/2,(s[3][1]+s[2][1])/2];return{i:e,A:r,B:o,hw:(i?t.pl:t.pw||145)/2,top:(t.zt||0)-(i&&t.gap||0),ph:i?t.ph:45}}).filter(Boolean)}var ff=(n,t)=>{let e=n.members.filter(s=>/Doln/.test(s.kind||"")),i=e.length?si(e,t):null;return i?i[1]-i[0]:120},hh=new WeakMap,pf=new WeakMap;function _v(n,t){if(!n.mx)return t;let e=pf.get(n);if(e)return e;let i=n.members.flatMap(s=>s.poly||[]);return e={members:n.members,box:i.length?[Math.min(...i.map(s=>s[0])),Math.min(...i.map(s=>s[1])),Math.max(...i.map(s=>s[0])),Math.max(...i.map(s=>s[1]))]:t.box,brace:t.brace},pf.set(n,e),e}function la(n){if(hh.has(n))return hh.get(n);let t=[],e=aa(n),i=n.sol.map((o,a)=>({S:o,k:a,F:n.byMark[o.tm]&&_v(o,n.byMark[o.tm])})).filter(o=>o.F&&!o.S.lie&&Math.abs(o.S.s||0)<1e-6&&Math.hypot(o.S.u[0],o.S.u[1])>.5),s=(o,a)=>{let l=[0,0,1],u=df(vv(l,o));return{at:a,X:o,Y:u,Z:l}};i.forEach(({S:o,k:a,F:l})=>{if(l.brace||l.members.length<2)return;let u=o.c||1;e.forEach(h=>{let f=wi(h.B,h.A),c=Math.hypot(f[0],f[1]);if(c<1)return;let d=[f[0]/c,f[1]/c],m=o.u[0]*d[1]-o.u[1]*d[0];if(Math.abs(m)<.05)return;let x=wi(h.A,o.P0),g=(x[0]*d[1]-x[1]*d[0])/m,p=(x[0]*o.u[1]-x[1]*o.u[0])/m;if(p<-h.hw||p>c+h.hw)return;let _=g/u;if(_<l.box[0]-40||_>l.box[2]+40)return;let y=si(l.members,Math.min(l.box[2]-1,Math.max(l.box[0]+1,_)));if(!y||Math.abs(o.z+y[0]-h.top)>120)return;let v=[o.P0[0]+o.u[0]*g,o.P0[1]+o.u[1]*g,h.top],A=s([o.u[0],o.u[1],0],v),R=_-l.box[0]<600||l.box[2]-_<600,C=o.w2;if(o.mx){let{o:D,ex:w,ey:M,ez:S}=o.mx,I=[];if(o.members.forEach(z=>z.V.forEach(Z=>{let U=[0,1,2].map(V=>D[V]+Z[0]*w[V]+Z[1]*M[V]+Z[2]*S[V]),T=wi(U,v);Math.abs(ri(T,A.X))<h.hw+30&&T[2]<400&&I.push(ri(T,A.Y))})),I.length){let z=Math.min(...I),Z=Math.max(...I);C=(Z-z)/2;let U=(z+Z)/2;Math.abs(U)>.5&&(v[0]+=A.Y[0]*U,v[1]+=A.Y[1]*U)}}t.push(Object.assign(A,{key:`ul:${a}:${h.i}`,kd:"ul",k:a,tm:o.tm,w2:C,hB:ff(l,_),hw:h.hw,he:Math.abs(ri(o.u,d))<.3?"k":"s",end:R}))})});let r={};return t.filter(o=>o.kd==="ul").forEach(o=>{let a=o.key.split(":")[2];(r[a]=r[a]||[]).push(o)}),Object.values(r).forEach(o=>{let a=e.find(c=>c.i===+o[0].key.split(":")[2]);if(!a)return;let l=wi(a.B,a.A),u=Math.hypot(l[0],l[1])||1,h=[l[0]/u,l[1]/u],f=o.map(c=>({c,s:ri(wi(c.at,a.A),h)})).sort((c,d)=>c.s-d.s);f.forEach((c,d)=>{let m=f[d+1],x=f[d-1],g=ri(c.c.Y,h)>=0?1:-1,p=m&&m.s-c.s>2*(c.c.w2||22)+60?(m.s-c.s)/2:x&&c.s-x.s>2*(c.c.w2||22)+60?-(c.s-x.s)/2:null;p!=null&&Math.abs(p)>900&&(p=Math.sign(p)*500),p!=null&&(c.c.mid=Math.round(p*g))})}),i.forEach(({S:o,k:a,F:l})=>{let u=o.c||1;[0,1].forEach(h=>{let f=h?l.box[2]:l.box[0],c=[o.P0[0]+o.u[0]*f*u,o.P0[1]+o.u[1]*f*u];i.forEach(d=>{if(d.k===a||Math.abs(ri(d.S.u,o.u))>.97)return;let m=d.S,x=wi(c,m.P0),g=ri(x,m.n),p=ri(x,m.u)/(m.c||1);if(Math.abs(g)>m.w2+40||p<d.F.box[0]-20||p>d.F.box[2]+20)return;let _=si(l.members,h?f-30:f+30);if(!_)return;let y=[c[0],c[1],o.z+_[0]],v=h?[o.u[0],o.u[1],0]:[-o.u[0],-o.u[1],0];t.push(Object.assign(s(v,y),{key:`vv:${a}:${h}:${d.k}`,kd:"vv",k:a,tm:o.tm,host:d.S.tm,w2:o.w2,hB:ff(l,h?f-30:f+30),hw:m.w2,end:!0}))})})}),(n.pmr.layout.braces||[]).forEach((o,a)=>{let l=wi(o.b,o.a),u=$s(n,o);i.forEach(({S:h,k:f,F:c})=>{if(c.brace)return;let d=l[0]*h.n[0]+l[1]*h.n[1];if(Math.abs(d)<1e-6)return;let m=((h.P0[0]-o.a[0])*h.n[0]+(h.P0[1]-o.a[1])*h.n[1])/d;if(m<-.01||m>1.01)return;let x=[o.a[0]+l[0]*m,o.a[1]+l[1]*m,o.a[2]+l[2]*m],g=ri(wi(x,h.P0),h.u)/(h.c||1);g<c.box[0]-30||g>c.box[2]+30||t.push(Object.assign(s([h.u[0],h.u[1],0],x),{key:`zv:${a}:${f}`,kd:"zv",k:f,tm:h.tm,bk:u,w2:h.w2,hB:Math.min(o.w,o.h),hw:Math.max(o.w,o.h)/2,bd:df(l)}))})}),hh.set(n,t),t}var qi=n=>n.kd==="ul"?`ul|${n.tm}|${n.end?"e":"m"}|${n.he}`:n.kd==="vv"?`vv|${n.tm}|${n.host}`:`zv|${n.tm}|${n.bk}`,Sr={polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4},wr={zinc:()=>new Re(Object.assign({color:12831697,metalness:.65,roughness:.35},Sr)),steel:()=>new Re(Object.assign({color:7305343,metalness:.6,roughness:.4},Sr)),nail:()=>new Re(Object.assign({color:10134441,metalness:.5,roughness:.45},Sr)),hl:()=>new Re(Object.assign({color:15233804,metalness:.3,roughness:.45,emissive:4200448},Sr)),bad:()=>new Re(Object.assign({color:12986408,metalness:.2,roughness:.5},Sr))};function mf(n,t){let e={},i={};(n.list||[]).forEach(l=>{if(l.pr){l.sub||(i[l.pr]=(i[l.pr]||0)+1,(l.acc||[]).forEach(u=>{i[u.pr]=(i[u.pr]||0)+(u.n||1)}));return}e[l.t]=(e[l.t]||0)+(l.n||1)});let s=Object.entries(e).map(([l,u])=>({t:l,n:u,ty:t.ty[l]})).sort((l,u)=>l.t.localeCompare(u.t,"sk",{numeric:!0})),r={};s.forEach(l=>(l.ty?l.ty.it:[]).forEach(u=>{let h=t.pr[u.pr];h&&(r[u.pr]=r[u.pr]||{p:h,n:0},r[u.pr].n+=u.n*l.n)})),Object.entries(i).forEach(([l,u])=>{let h=t.pr[l];h&&(r[l]=r[l]||{p:h,n:0},r[l].n+=u)});let o=Object.values(r).sort((l,u)=>l.p.g.localeCompare(u.p.g)||l.p.sk.localeCompare(u.p.sk,"sk",{numeric:!0})),a=o.filter(l=>/konvex/i.test(l.p.sk)).reduce((l,u)=>l+u.n,0);return{mont:s,loose:Object.entries(i).map(([l,u])=>({p:t.pr[l],id:l,n:u})).filter(l=>l.p),rows:o,plyn:a?Math.ceil(a/1250):0,konv:a}}function gf(n,t,e,i){if(i&&i.holes&&Math.abs((i.a||t)-t)<.5)return i.holes.map(l=>l.slice());let s=[],r=n>=80?13:11,o=Math.round(t*.6);s.push([0,o,r]);let a=n>=60?[n/2-9,n/2-21]:[n/2-8];for(let l=14;l<=t-8;l+=12)a.forEach(u=>[-1,1].forEach(h=>{let f=h*u;Math.hypot(f,l-o)>r/2+6&&s.push([f,l,5])}));return s}var bv=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],ca=n=>{let t=Math.hypot(...n)||1;return n.map(e=>e/t)},uh=(n,t)=>n[0]*t[0]+n[1]*t[1]+n[2]*t[2],xf=new Set(["pod","mat","plat","chem"]),ha=new Set(["tht","skr","klin","kotva","tyc","hmoz"]);function dh(n,t={},e=null){let i=[],s=n.k,r=n.d||6,o=n.l||100,a=(f,c,d,m=12)=>{let x=new dr(f,f,Math.max(.3,d-c),m);return x.rotateX(Math.PI/2),x.translate(0,0,(c+d)/2),x},l=(f,c,d,m,x,g)=>{let p=new qe(Math.max(.3,c-f),Math.max(.3,m-d),Math.max(.3,g-x));return p.translate((f+c)/2,(d+m)/2,(x+g)/2),p},u=0,h=(t.acc||[]).map(f=>({a:f,p:e&&e.pr[f.pr]})).filter(f=>f.p);if(ha.has(s))if(h.forEach(({a:f,p:c})=>{for(let d=0;d<Math.max(1,Math.min(4,f.n||1));d++)if(c.k==="plat"){let m=c.w||100,x=c.h||m,g=c.t||8;i.push({g:l(-m/2,m/2,-x/2,x/2,u-g,u),m:"steel"}),u-=g}else if(c.k==="pod"){let m=Math.max(2,(c.d||r)*.25);i.push({g:a((c.w||r*3)/2,u-m,u,18),m:"zinc"}),u-=m}else if(c.k==="mat"){let m=(c.d||r)*.8;i.push({g:a((c.d||r)*.92,u-m,u,6),m:"steel"}),u-=m}}),s==="tht")i.push({g:a(r/2,0,o-1),m:"steel"}),i.push({g:a(r*.35,o-1,o,6),m:"steel"}),i.push({g:a(r*1.25,u-2.2,u,18),m:"steel"});else if(s==="klin")i.push({g:a(r/2,0,o),m:"steel"}),i.push({g:a(r*1.15,u-1.2,u,12),m:"steel"});else if(s==="skr")i.push({g:a(r/2,u,o),m:"steel"}),i.push({g:a(r*.95,u-r*.65,u,6),m:"steel"});else{let f=s==="tyc"?Math.min(o,400):o,c=s==="hmoz"?0:r*.6;i.push({g:a(r/2,u-c,f),m:"steel"}),s==="kotva"&&!h.some(d=>d.p.k==="mat")&&i.push({g:a(r*.92,u-r*.8,u,6),m:"steel"})}else if(s==="uhol"||s==="spojka"){let f=n.a||70,c=n.b||70,d=n.w||55,m=n.t||2;i.push({g:l(-d/2,d/2,0,f,-m,0),m:"zinc"}),i.push({g:l(-d/2,d/2,0,m,-c,0),m:"zinc"});let x=t.kl!=null?t.kl:4,g=e&&Object.values(e.pr).find(p=>p.k==="klin")||{d:4,l:40};if(x>0){let p=gf(d,f,15,s==="uhol"&&Math.abs(f-70)<1?{a:70,holes:[[-15,64,5],[15,64,5],[-20,46,5],[20,46,5],[-10,37.5,5],[10,37.5,5],[-20,28,5],[20,28,5],[-20,10,5],[20,10,5]]}:null).filter(y=>y[2]<=6),_=(y,v)=>y.slice().sort((A,R)=>A[1]-R[1]).filter((A,R,C)=>R%Math.max(1,Math.floor(C.length/v))===0).slice(0,v);_(p,x).forEach(([y,v])=>{i.push({g:a(g.d/2,0,g.l,8).translate(y,v,0),m:"nail"}),i.push({g:a(g.d*1.1,-m-1,-m,8).translate(y,v,0),m:"nail"})}),_(p,x).forEach(([y,v])=>{let A=a(g.d/2,0,g.l,8);A.rotateX(Math.PI/2),A.translate(y,-.01,-Math.min(c-6,v)),i.push({g:A,m:"nail"})})}}else if(s==="pas"){let f=n.w||40,c=n.t||2;i.push({g:l(-f/2,f/2,0,t.len||o,-c,0),m:"zinc"})}else if(s==="strm"){let f=n.w||50,c=n.h||135,d=n.t||2;i.push({g:l(-f/2-d,-f/2,0,c,-60,0),m:"zinc"}),i.push({g:l(f/2,f/2+d,0,c,-60,0),m:"zinc"}),i.push({g:l(-f/2-d,f/2+d,-d,0,-60,0),m:"zinc"})}else if(s==="patka"){let f=n.w||140,c=n.t||4;i.push({g:l(-f/2,f/2,-f/2,f/2,-c,0),m:"steel"}),i.push({g:a(10,0,n.h||150,12),m:"steel"})}else if(s==="plat"){let f=n.w||100,c=n.h||f,d=n.t||8;i.push({g:l(-f/2,f/2,-c/2,c/2,-d,0),m:"steel"})}else i.push({g:l(-5,5,-5,5,-5,0),m:"zinc"});return i}function fh(n,t,e,i){e=ca(e),i=ca(i);let s=bv(i,e),r=new se().makeBasis(new nt(...s),new nt(...i),new nt(...e));r.setPosition(t[0],t[1],t[2]);let o=new se().makeScale(.001,.001,.001).multiply(r);return n.forEach(a=>a.g.applyMatrix4(o)),n}var yf=(n,t,e)=>n==="h+"?t.hw||0:n==="h-"?-(t.hw||0):n==="w+"?t.w2||22.5:n==="w-"?-(t.w2||22.5):n==="b"?t.hB||120:n==="m"?t.mid!=null?t.mid:(t.w2||22.5)+150:0;function ph(n,t){let e=[0,1,2].map(s=>yf((n.rf||[])[s],t,s)+(n.p[s]||0)),i=s=>[0,1,2].map(r=>t.at[r]*(s===e?1:0)+t.X[r]*s[0]+t.Y[r]*s[1]+t.Z[r]*s[2]);return{P:[0,1,2].map(s=>t.at[s]+t.X[s]*e[0]+t.Y[s]*e[1]+t.Z[s]*e[2]),D:i(n.d),R:i(n.r),p:e}}function vf(n,t,e,i,s){let r=[n[0]-i.at[0],n[1]-i.at[1],n[2]-i.at[2]],o=f=>[uh(f,i.X),uh(f,i.Y),uh(f,i.Z)],a=o(r),l=[0,0,0];i.hw&&Math.abs(Math.abs(a[0])-i.hw)<4&&(l[0]=a[0]>0?"h+":"h-"),Math.abs(Math.abs(a[1])-(i.w2||22.5))<4&&(l[1]=a[1]>0?"w+":"w-"),i.mid!=null&&Math.abs(a[1]-i.mid)<4&&(l[1]="m"),i.hB&&Math.abs(a[2]-i.hB)<4&&(l[2]="b");let u=a.map((f,c)=>Math.round((f-yf(l[c],i,c))*10)/10),h=f=>f.map(c=>Math.round(c*1e5)/1e5);return Object.assign({p:u,rf:l.some(Boolean)?l:void 0,d:h(ca(o(t))),r:h(ca(o(e)))},s||{})}function Mv(n,t,e){let i=(n.it||[]).map(c=>({q:c,p:t.pr[c.pr]})).filter(c=>c.p),s=[],r=i.filter(c=>ha.has(c.p.k)&&!(c.p.k==="klin"&&c.q.n>4)),o=i.filter(c=>c.p.k==="uhol"||c.p.k==="spojka"),a=i.filter(c=>c.p.k==="pod"||c.p.k==="mat"||c.p.k==="plat"),l=r.filter(c=>["kotva","tyc","skr"].includes(c.p.k)).reduce((c,d)=>c+d.q.n,0)||1,u=i.filter(c=>c.p.k==="klin"&&c.q.n>4).reduce((c,d)=>c+d.q.n,0),h=o.reduce((c,d)=>c+d.q.n,0);r.forEach(({q:c,p:d})=>{let m=Math.min(40,c.n),x=["kotva","tyc","skr"].includes(d.k)?a.map(g=>({pr:g.q.pr,n:Math.max(1,Math.round(g.q.n/l))})):void 0;for(let g=0;g<m;g++){if(e==="ul"&&["kotva","tyc","hmoz"].includes(d.k)){s.push({pr:c.pr,p:[(g-(m-1)/2)*60,0,0],rf:[0,"m",0],d:[0,0,-1],r:[1,0,0],acc:x});continue}let p=Math.max(25,(d.d||6)*5),_=m>2?Math.ceil(m/2):m,y=m>2?Math.floor(g/2):g,v=(y-(_-1)/2)*p,A=m>2?g%2?-10:10:0;e==="zv"?s.push({pr:c.pr,p:[v,0,0],rf:[0,"w-",0],d:[0,1,0],r:[0,0,1],acc:x,zvb:1}):e==="vv"?s.push({pr:c.pr,p:[0,A,40+v*0],rf:["h+",0,0],d:[-1,0,0],r:[0,0,1],acc:x}):s.push({pr:c.pr,p:[v,A,0],rf:[0,0,"b"],d:[0,0,-1],r:[1,0,0],acc:x})}});let f=0;return o.forEach(({q:c,p:d})=>{for(let m=0;m<c.n;m++){let x=f++%2?-1:1,g=Math.floor(m/2),p=d.w||55,_=(g-(Math.ceil(c.n/2)-1)/2)*(p+30)+(x<0?10:0),y=h?Math.round(u/h/2):4;e==="vv"?s.push({pr:c.pr,p:[0,0,20],rf:[0,x>0?"w+":"w-",0],d:[0,-x,0],r:[-1,0,0],kl:y}):s.push({pr:c.pr,p:[_,0,0],rf:[0,x>0?"w+":"w-",0],d:[0,-x,0],r:[0,0,1],kl:y})}}),i.filter(c=>c.p.k==="pas").forEach(({q:c,p:d})=>{for(let m=0;m<c.n;m++){let x=m%2?-1:1,g=Math.floor(m/2)*60,p=x>0?"w+":"w-",_=120,y=Math.max(40,(d.l||300)-_);s.push({pr:c.pr,p:[g,0,0],rf:[0,p,"b"],d:[0,-x,0],r:[0,0,-1],len:_}),s.push({pr:c.pr,p:[g,0,0],rf:[0,p,0],d:[0,0,-1],r:[0,x,0],len:y,sub:1})}}),i.filter(c=>c.p.k==="strm").forEach(({q:c})=>{for(let d=0;d<c.n;d++)s.push({pr:c.pr,p:[0,0,0],d:[1,0,0],r:[0,0,1]})}),i.filter(c=>c.p.k==="patka").forEach(({q:c})=>{for(let d=0;d<c.n;d++)s.push({pr:c.pr,p:[d*200,0,0],d:[0,0,-1],r:[1,0,0]})}),s}var mh=(n,t,e)=>n.pc&&n.pc.length?n.pc:Mv(n,t,e||n.kd);function ua(n,t,e){let i=[];return mh(n,e,t.kd).forEach(s=>{let r=e.pr[s.pr];if(!r)return;let{P:o,D:a,R:l}=ph(s,t);s.zvb&&t.kd==="zv"&&(o=[o[0]-t.Y[0]*(t.hB||30),o[1]-t.Y[1]*(t.hB||30),o[2]-t.Y[2]*(t.hB||30)]),i.push(...fh(dh(r,s,e),o,a,l))}),i}var Ht=n=>String(n??"").replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Ai=(n,t=0)=>n==null||!isFinite(n)?"\u2013":(Math.round(n*10**t)/10**t).toLocaleString("sk-SK",{minimumFractionDigits:t,maximumFractionDigits:t}),gt={zk:"",SP:{v:1,list:[]},on:!1,T:null,P:null,sel:null,msel:[],tab:"ty",flt:"",err:"",xray:!1},da=0,_h=null;function wf(n){_h=n}var vh=n=>"lnsvz_bk_"+n,Ev=n=>{try{return JSON.parse(localStorage.getItem(vh(n))||"null")}catch{return null}},_f=(n,t)=>{try{t?localStorage.setItem(vh(n),JSON.stringify(t)):localStorage.removeItem(vh(n))}catch{}};async function Tf(n){Object.assign(gt,{zk:n,SP:{v:1,list:[]},sel:null,msel:[],err:"",rev:0,ok:!1});try{let t=await _h({op:"sp_load",zk:n});t&&t.data&&Array.isArray(t.data.list)&&(gt.SP=t.data),gt.rev=t.rev||0,gt.ok=!0;let e=Ev(n);e&&e.rev===gt.rev&&Array.isArray(e.SP&&e.SP.list)&&JSON.stringify(e.SP)!==JSON.stringify(gt.SP)&&(gt.SP=e.SP,Xs("Obnoven\xE9 neulo\u017Een\xE9 zmeny z tohto zariadenia"),Ti())}catch(t){gt.err="Spoje sa nepodarilo na\u010D\xEDta\u0165: "+t.message+" \u2013 \xFApravy sa neulo\u017Eia, k\xFDm sa na\u010D\xEDtanie nepodar\xED."}}var bf=0,gh=!1;function Xs(n,t){gt.st=n,gt.stBad=!!t;try{window.dispatchEvent(new CustomEvent("lnsvz-status",{detail:{t:n,bad:!!t}}))}catch{}}function Ti(){if(!gt.ok){Xs("Spoje sa nena\u010D\xEDtali \u2013 zmena sa neulo\u017E\xED",!0);return}_f(gt.zk,{rev:gt.rev,SP:gt.SP,t:Date.now()}),Xs("Uklad\xE1m\u2026"),clearTimeout(da),da=setTimeout(async function n(){if(gh){da=setTimeout(n,300);return}let t=++bf,e=gt.zk;gh=!0;try{let i=await _h({op:"sp_save",zk:e,data:gt.SP,rev:gt.rev});if(e!==gt.zk)return;gt.rev=i.rev||gt.rev+1,t===bf&&(_f(e,null),Xs("Ulo\u017Een\xE9")),gt.err=""}catch(i){if(/zmenil|409/.test(i.message)){gt.ok=!1,gt.err=i.message,Xs(i.message,!0);return}gt.err="Spoje sa zatia\u013E neulo\u017Eili ("+i.message+") \u2013 sk\xFA\u0161am znova, zmeny s\xFA z\xE1lohovan\xE9 v tomto zariaden\xED.",Xs("Neulo\u017Een\xE9 \u2013 sk\xFA\u0161am znova",!0),da=setTimeout(n,5e3)}finally{gh=!1}},400)}var Ar=()=>"s"+Date.now().toString(36)+Math.random().toString(36).slice(2,6),ma=(n,t=18)=>`<svg width="${t}" height="${t}" viewBox="-10 -10 20 20">${ah(n,0,0,7)}</svg>`,xh=(n,t)=>(n.it||[]).map(e=>e.n+"\xD7 "+((t.pr[e.pr]||{}).sk||e.pr)).join(" + "),nn=(n,t)=>[n[0]+t[0],n[1]+t[1],n[2]+t[2]],oi=(n,t)=>[n[0]-t[0],n[1]-t[1],n[2]-t[2]],Oe=(n,t)=>[n[0]*t,n[1]*t,n[2]*t],Ve=(n,t)=>n[0]*t[0]+n[1]*t[1]+n[2]*t[2],kr=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],Cn=n=>{let t=Math.hypot(...n)||1;return n.map(e=>e/t)},Tr=(n,t,e)=>{let i=Math.cos(e),s=Math.sin(e),r=kr(t,n),o=Ve(t,n);return[0,1,2].map(a=>n[a]*i+r[a]*s+t[a]*o*(1-i))},Mf=new WeakMap;function ts(n,t){let e=Mf.get(n);e||(e={},Mf.set(n,e));let i=JSON.stringify(t);if(e[i]!==void 0)return e[i];let s=null;if(t.t==="m"){let r=n.sol[t.k],o=r&&r.members[t.mi];if(o){let a=o.V.map(m=>He(r,m)),l,u;if(o.axis)l=He(r,[o.axis[0],o.axis[1],0]),u=He(r,[o.axis[2],o.axis[3],0]);else{let m=[0,1],x=0;a.forEach((g,p)=>a.forEach((_,y)=>{let v=Math.hypot(...oi(_,g));v>x&&(x=v,m=[p,y])})),l=a[m[0]],u=a[m[1]]}let h=r.lie?r.lie.N:[r.n[0],r.n[1],0],f=Cn(oi(u,l)),c=Cn(kr(h,f)),d=Cn(kr(f,c));s={O:l,U:f,V:c,N:d,Vw:a,nm:`${r.tm} \xB7 pr\xFAt ${o.label}`}}}else if(t.t==="p"){let r=aa(n).find(o=>o.i===t.i);if(r){let o=Cn([r.B[0]-r.A[0],r.B[1]-r.A[1],0]),a=[0,0,1],l=Cn(kr(a,o)),u=Math.hypot(r.B[0]-r.A[0],r.B[1]-r.A[1]),h=[r.A[0],r.A[1],r.top-(r.ph||45)];s={O:h,U:o,V:l,N:a,Vw:[[0,-r.hw,0],[u,r.hw,r.ph||45]].map(([f,c,d])=>nn(nn(nn(h,Oe(o,f)),Oe(l,c)),Oe(a,d))),nm:"pom\xFArnica"}}}else if(t.t==="b"){let r=(n.pmr.layout.braces||[])[t.i];if(r){let o=ea(r,$s(n,r)),a=Math.hypot(...oi(r.b,r.a));s={O:r.a,U:o.X,V:o.H,N:o.T,Vw:[[0,-o.h/2,-o.t/2],[a,o.h/2,o.t/2]].map(([l,u,h])=>nn(nn(nn(r.a,Oe(o.X,l)),Oe(o.H,u)),Oe(o.T,h))),nm:"zavetrenie"}}}if(s){let r=a=>{let l=oi(a,s.O);return[Ve(l,s.U),Ve(l,s.V),Ve(l,s.N)]},o=s.Vw.map(r);s.B=[0,1,2].map(a=>[Math.min(...o.map(l=>l[a])),Math.max(...o.map(l=>l[a]))]),s.loc=r,s.w=a=>nn(nn(nn(s.O,Oe(s.U,a[0])),Oe(s.V,a[1])),Oe(s.N,a[2])),s.wd=a=>nn(nn(Oe(s.U,a[0]),Oe(s.V,a[1])),Oe(s.N,a[2]))}return e[i]=s,s}var ge={U:0,V:1,N:2},Cr={U:["V","N"],V:["U","N"],N:["U","V"]},yh=(n,t=1)=>{let e=[0,0,0];return e[ge[n]]=t,e},pa={U:"pozd\u013A\u017E",V:"naprie\u010D",N:"hr\xFAbka"};function Rr(n,t){let e=t.f[0],i=t.f[1]==="+"?1:-1,[s,r]=Cr[e],o=yh(e,i),a=yh(s),l=yh(r),u=i>0?n.B[ge[e]][1]:n.B[ge[e]][0],h=[0,0,0];h[ge[e]]=u-i*(t.e||0),h[ge[s]]=t.c1,h[ge[r]]=t.c2;let f=Oe(o,-1),c=t.rr?Oe(l,t.rr):l,d=(t.a1||0)*Math.PI/180,m=(t.a2||0)*Math.PI/180;return d&&(f=Tr(f,l,d),c=Tr(c,l,d)),m&&(f=Tr(f,a,-m),c=Tr(c,a,-m)),t.rot&&(c=Tr(c,f,t.rot*Math.PI/180)),{p:h,d:Cn(f),r:Cn(c),nOut:o,e1:a,e2:l,k1:s,k2:r}}function Af(n,t){let e=ts(n,t.el);if(!e)return null;let i=Rr(e,t);return{P:e.w(i.p),D:Cn(e.wd(i.d)),R:Cn(e.wd(i.r)),F:e,q:i}}function Ef(n,t,e){let i=e.pr[t.pr],s=i&&Af(n,t);return s?fh(dh(i,t,e),s.P,s.D,s.R):null}var fa=new Map,Ji=null;function Sv(n){let t={at:[0,0,0],X:[1,0,0],Y:[0,1,0],Z:[0,0,1],w2:22.5,hB:120,hw:72.5,kd:n==="*"?"ul":n},e=[];return t.kd==="vv"?(t.hw=22.5,e.push([0,45,-260,260,-80,200],[-380,0,-22.5,22.5,0,120])):t.kd==="zv"?(t.hB=30,t.hw=40,e.push([-300,300,-22.5,22.5,-60,60],[-300,300,-52.5,-22.5,-40,40])):e.push([-72.5,72.5,-280,280,-45,0],[-320,320,-22.5,22.5,0,120]),{c:t,W:e}}function wv(n,t){let e=n.id+"|"+JSON.stringify(n.pc||n.it)+"|"+n.kd;if(fa.has(e))return fa.get(e);try{Ji||(Ji=new zs({antialias:!0,preserveDrawingBuffer:!0,alpha:!0}),Ji.setPixelRatio(2),Ji.setSize(150,104,!1));let i=new Ns;i.add(new Fs(16777215,9411238,1.7));let s=new Bs(16777215,1.2);s.position.set(-2,-3,4),i.add(s);let{c:r,W:o}=Sv(n.kd),a=new Re({color:14861968,roughness:.8,transparent:!0,opacity:.55,depthWrite:!1}),l=new Un({color:7035450,transparent:!0,opacity:.55});o.forEach(c=>{let d=new qe((c[1]-c[0])/1e3,(c[3]-c[2])/1e3,(c[5]-c[4])/1e3);d.translate((c[0]+c[1])/2e3,(c[2]+c[3])/2e3,(c[4]+c[5])/2e3),r.kd==="zv"&&c===o[1]&&d.rotateY(-.5);let m=new pe(d,a);m.renderOrder=2,i.add(m),i.add(new ei(new Vi(d),l))});let u={};ua(n,r,t).forEach(c=>{let d=u[c.m]||(u[c.m]=(wr[c.m]||wr.zinc)()),m=new pe(c.g,d);m.renderOrder=1,i.add(m)});let h=new Ge(30,150/104,.01,20);h.up.set(0,0,1),h.position.set(r.kd==="vv"?-.42:-.33,-.52,.34),h.lookAt(r.kd==="vv"?-.06:0,0,.035),Ji.setClearColor(0,0),Ji.render(i,h);let f=Ji.domElement.toDataURL("image/png");return i.traverse(c=>{c.geometry&&c.geometry.dispose()}),Object.values(u).forEach(c=>c.dispose()),a.dispose(),l.dispose(),fa.set(e,f),f}catch{return fa.set(e,""),""}}function Rf(n){let{R:t,G:e,cam:i,dom:s,need:r}=n,o=la(t),a=Object.fromEntries(o.map(F=>[F.key,F])),l=new ln;e.add(l);let u=new ln;e.add(u);let h=new ln;e.add(h);let f=[],c=[],d=new Hi({visible:!1}),m=(F,J)=>{let it=He(F,J);return[it[0]/1e3,it[1]/1e3,it[2]/1e3]};t.sol.forEach((F,J)=>F.members.forEach((it,tt)=>{let bt=Jo(it,F,m,0),Y=new pe(bt,d);Y.userData.el={t:"m",k:J,mi:tt},c.push(Y)}));let x=(F,J)=>{let it=new qe((F.B[0][1]-F.B[0][0])/1e3,(F.B[1][1]-F.B[1][0])/1e3,(F.B[2][1]-F.B[2][0])/1e3),tt=F.w([(F.B[0][0]+F.B[0][1])/2,(F.B[1][0]+F.B[1][1])/2,(F.B[2][0]+F.B[2][1])/2]),bt=new se().makeBasis(new nt(...F.U),new nt(...F.V),new nt(...F.N));bt.setPosition(tt[0]/1e3,tt[1]/1e3,tt[2]/1e3),it.applyMatrix4(bt);let Y=new pe(it,d);Y.userData.el=J,c.push(Y)};aa(t).forEach(F=>{let J=ts(t,{t:"p",i:F.i});J&&x(J,{t:"p",i:F.i})}),(t.pmr.layout.braces||[]).forEach((F,J)=>{let it=ts(t,{t:"b",i:J});it&&it.B[0][1]-it.B[0][0]>=100&&x(it,{t:"b",i:J})}),c.forEach(F=>F.updateMatrixWorld(!0));let g=()=>Fn(),p=F=>F.children.slice().forEach(J=>{if(F.remove(J),J.isGroup){p(J);return}J.geometry&&J.geometry.dispose(),J.material&&J.material.dispose()}),_=F=>gt.sel===F||gt.msel.includes(F),y=(F,J,it)=>{let tt={};F.forEach(bt=>(tt[it?"hl":bt.m]=tt[it?"hl":bt.m]||[]).push(bt.g)),Object.entries(tt).forEach(([bt,Y])=>{let Q=Ei(Y,!1);if(Y.forEach(W=>W.dispose()),!Q)return;let at=new pe(Q,(wr[bt]||wr.zinc)());at.userData.spid=J,l.add(at),f.push(at)})};function v(){p(l),f=[];let F=g();gt.SP.list.forEach(J=>{let it=_(J.id);if(J.pr){let Y=Ef(t,J,F);Y&&y(Y,J.id,it);return}let tt=a[J.key],bt=F.ty[J.t];!tt||!bt||y(ua(bt,tt,F),J.id,it)}),r()}let A=document.createElement("div");A.className="vzk-sptip",A.style.display="none",s.parentNode.appendChild(A);let R=(F,J)=>{if(!J||!F){A.style.display="none";return}let it=s.parentNode.getBoundingClientRect();A.innerHTML=J,A.style.display="",A.style.left=F.clientX-it.left+14+"px",A.style.top=F.clientY-it.top+12+"px"},C=F=>{let J=s.getBoundingClientRect(),it=new Yi;return it.setFromCamera(new Ct((F.clientX-J.left)/J.width*2-1,-(F.clientY-J.top)/J.height*2+1),i),it};function D(F,J,it){let tt=[],bt=ge[it],Y=J.B[bt];if(tt.push([(Y[0]+Y[1])/2,"stred"],[Y[0],"za\u010Diatok"],[Y[1],"koniec"]),F.t==="m"&&it==="U"){let Q=t.sol[F.k],at=t.byMark[Q.tm];(Q.plates||at&&at.plates||[]).forEach(W=>{if(!W.at)return;let q=J.loc(He(Q,[W.at[0],W.at[1],0]))[0];q>Y[0]-5&&q<Y[1]+5&&tt.push([q,"uzol"])}),o.forEach(W=>{if(W.k!==F.k)return;let q=J.loc(W.at)[0];q<Y[0]-5||q>Y[1]+5||(tt.push([q,W.kd==="ul"?"os pom\xFArnice":W.kd==="zv"?"zavetrenie":"styk"]),W.kd==="ul"&&tt.push([q-W.hw,"l\xEDce pom\xFArnice"],[q+W.hw,"l\xEDce pom\xFArnice"]))})}if(F.t==="p"&&it==="U"){let Q=[];o.forEach(at=>{if(at.kd!=="ul"||!at.key.endsWith(":"+F.i))return;let W=J.loc(at.at)[0];Q.push(W),tt.push([W,"os v\xE4zn\xEDka"],[W-at.w2,"l\xEDce v\xE4zn\xEDka"],[W+at.w2,"l\xEDce v\xE4zn\xEDka"])}),Q.sort((at,W)=>at-W).forEach((at,W)=>{W&&at-Q[W-1]>100&&tt.push([(at+Q[W-1])/2,"stred medzi v\xE4zn\xEDkmi"])})}return tt}function w(F){let J=C(F),it=J.intersectObjects(c,!1)[0];if(!it)return null;let tt=it.object.userData.el,bt=ts(t,tt);if(!bt)return null;let Y=[it.point.x*1e3,it.point.y*1e3,it.point.z*1e3],Q=it.face?it.face.normal.clone().transformDirection(it.object.matrixWorld):new nt(0,0,1),at=[Q.x,Q.y,Q.z],W=[Ve(at,bt.U),Ve(at,bt.V),Ve(at,bt.N)],q=[0,1,2].reduce((Pt,$t)=>Math.abs(W[$t])>Math.abs(W[Pt])?$t:Pt,0),N="UVN"[q],xt=N+(W[q]>0?"+":"-"),[mt,Rt]=Cr[N],wt=bt.loc(Y),Tt=g().pr[gt.P]||{},kt=Math.max(1.5,it.distance*1e3*.014),B=bt.B[ge[mt]],k=bt.B[ge[Rt]],ct=[],_t=Math.round(wt[ge[mt]]),St=Math.round(wt[ge[Rt]]),At=1,Ot=null;D(tt,bt,mt).forEach(([Pt,$t])=>{let $=Math.abs(wt[ge[mt]]-Pt);$<kt&&(!Ot||$<Ot.d)&&(Ot={u:Pt,n:$t,d:$})}),Ot&&(_t=Math.round(Ot.u*10)/10,ct.push(Ot.n));let Lt=(k[0]+k[1])/2;return Math.abs(wt[ge[Rt]]-Lt)<kt&&(St=Math.round(Lt*10)/10,ct.push("stred")),(Tt.k==="uhol"||Tt.k==="spojka"||Tt.k==="pas"||Tt.k==="strm")&&(wt[ge[Rt]]-k[0]<k[1]-wt[ge[Rt]]?(St=k[0],At=1):(St=k[1],At=-1),ct.push("hrana")),{el:tt,F:bt,f:xt,c1:_t,c2:St,rr:At,k1:mt,k2:Rt,B1:B,B2:k,snap:ct}}function M(F){let J=g().pr[gt.P]||{};return`<b>${Ht(J.sk||"")}</b>${F.snap.length?' \xB7 <span class="sn">'+Ht(F.snap.join(", "))+"</span>":""}<br>${Ht(F.F.nm)} \xB7 ${pa[F.k1]} ${Ai(F.c1-F.B1[0])} / ${Ai(F.B1[1]-F.c1)} \xB7 ${pa[F.k2]} ${Ai(F.c2-F.B2[0])} / ${Ai(F.B2[1]-F.c2)}`}function S(F){if(p(u),!F){r();return}let J={pr:gt.P,el:F.el,f:F.f,c1:F.c1,c2:F.c2,rr:F.rr},it=Ef(t,J,g());if(!it)return;let tt=new Re({color:15233804,transparent:!0,opacity:.8,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6});it.forEach(mt=>u.add(new pe(mt.g,tt)));let bt=F.F,Y=Rr(bt,J),Q=bt.w(Y.p),at=Cn(bt.wd(Y.e1)),W=Cn(bt.wd(Y.e2)),q=F.B1,N=60,xt=[nn(Q,Oe(W,-N)),nn(Q,Oe(W,N)),bt.w(Object.assign([...Y.p],{[ge[Y.k1]]:q[0]})),bt.w(Object.assign([...Y.p],{[ge[Y.k1]]:q[1]}))].map(mt=>new nt(mt[0]/1e3,mt[1]/1e3,mt[2]/1e3));u.add(new ei(new Be().setFromPoints(xt),new Un({color:15233804,depthTest:!1,transparent:!0,opacity:.7}))),r()}function I(F){let J=g().ty[gt.T],it=C(F),tt=it.intersectObjects(c,!1)[0];if(!tt)return null;let bt=[tt.point.x*1e3,tt.point.y*1e3,tt.point.z*1e3],Y=null;return o.forEach(Q=>{if(J&&J.kd!=="*"&&J.kd!==Q.kd)return;let at=Math.hypot(...oi(bt,nn(Q.at,Oe(Q.Z,(Q.hB||100)/2))));at<700&&(!Y||at<Y.d)&&(Y={c:Q,d:at})}),Y&&Y.c}function z(F,J){if(p(h),p(u),!F){r();return}let it=g().ty[gt.T],tt=J?o.filter(Y=>qi(Y)===qi(F)):[F],bt=new Re({color:15233804,transparent:!0,opacity:.8,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6});tt.slice(0,60).forEach(Y=>ua(it,Y,g()).forEach(Q=>u.add(new pe(Q.g,bt)))),r()}let Z=null;function U(F){if(gt.on){if(gt.P){Z=w(F),S(Z),R(F,Z&&M(Z)),s.style.cursor=Z?"none":"crosshair";return}if(gt.T){let J=I(F);Z=J,z(J,F.shiftKey),R(F,J?`<b>${Ht(gt.T)}</b> \xB7 ${Ht(J.kd==="ul"?J.tm+" na pom\xFArnici":J.kd==="vv"?J.tm+" na "+J.host:"zavetrenie \xB7 "+J.tm)}${F.shiftKey?" \xB7 v\u0161etky rovnak\xE9 ("+o.filter(it=>qi(it)===qi(J)).length+")":""}`:""),s.style.cursor=J?"copy":"crosshair";return}R(F,"")}}function T(){R(null,""),p(u),p(h),r()}function V(F,J){(J?o.filter(tt=>qi(tt)===qi(F)):[F]).forEach(tt=>{gt.SP.list.some(bt=>bt.key===tt.key&&bt.t===gt.T)||gt.SP.list.push({id:Ar(),t:gt.T,key:tt.key})}),Ti(),v(),n.changed&&n.changed()}function X(F,J){if(gt.on&&gt.P){let tt=w(F);if(tt){let bt=g().pr[gt.P]||{},Y={id:Ar(),pr:gt.P,el:tt.el,f:tt.f,c1:tt.c1,c2:tt.c2};if(tt.rr!==1&&(Y.rr=tt.rr),bt.k==="uhol"||bt.k==="spojka"){let Q=tt.f[0]+(tt.f[1]==="+"?"-":"+"),at=tt.F;at.B[ge[tt.f[0]]][1]-at.B[ge[tt.f[0]]][0]<80&&gt.SP.list.some(q=>q.pr&&JSON.stringify(q.el)===JSON.stringify(tt.el)&&q.f===Q&&Math.abs(q.c1-Y.c1)<12)&&(Y.c1+=10)}gt.SP.list.push(Y),gt.sel=Y.id,gt.msel=[],Ti(),v(),n.changed&&n.changed()}return!0}if(gt.on&&gt.T){let tt=I(F);return tt&&V(tt,F.shiftKey),!0}let it=J.intersectObjects(f,!1)[0];if(it){let tt=it.object.userData.spid,bt=gt.SP.list.find(Y=>Y.id===tt);if(F.shiftKey&&bt&&bt.pr){let Y=new Set(gt.msel);gt.sel&&(gt.SP.list.find(Q=>Q.id===gt.sel)||{}).pr&&Y.add(gt.sel),Y.has(tt)?Y.delete(tt):Y.add(tt),gt.msel=[...Y],gt.sel=null}else gt.sel=tt,gt.msel=[];return gt.on=!0,v(),n.changed&&n.changed(),!0}return(gt.sel||gt.msel.length)&&(gt.sel=null,gt.msel=[],v(),n.changed&&n.changed()),!!gt.on}function K(F){if(F.key==="Escape")return gt.P||gt.T?(gt.P=gt.T=null,T(),s.style.cursor="",n.changed&&n.changed(),!0):gt.sel||gt.msel.length?(gt.sel=null,gt.msel=[],v(),n.changed&&n.changed(),!0):!1;if((F.key==="Delete"||F.key==="Backspace")&&(gt.sel||gt.msel.length)){let it=new Set([gt.sel,...gt.msel]);return gt.SP.list=gt.SP.list.filter(tt=>!it.has(tt.id)),gt.sel=null,gt.msel=[],Ti(),v(),n.changed&&n.changed(),!0}let J=gt.sel&&gt.SP.list.find(it=>it.id===gt.sel);if(!J)return!1;if(J.pr&&/^Arrow/.test(F.key)){let it=F.shiftKey?10:1;return F.key==="ArrowLeft"&&(J.c1-=it),F.key==="ArrowRight"&&(J.c1+=it),F.key==="ArrowUp"&&(J.c2+=it),F.key==="ArrowDown"&&(J.c2-=it),Ti(),v(),n.changed&&n.changed(),!0}return!1}function ut(F,J,it,tt){let bt=new nt((F[0]-J[0]*4)/1e3,(F[1]-J[1]*4)/1e3,(F[2]-J[2]*4)/1e3),Q=new Yi(bt,new nt(...J).normalize(),0,.03).intersectObjects(c,!1)[0];if(!Q)return null;let at=Q.object.userData.el,W=ts(t,at);if(!W)return null;let q=Q.face.normal.clone().transformDirection(Q.object.matrixWorld),N=[Ve([q.x,q.y,q.z],W.U),Ve([q.x,q.y,q.z],W.V),Ve([q.x,q.y,q.z],W.N)],xt=[0,1,2].reduce((Pt,$t)=>Math.abs(N[$t])>Math.abs(N[Pt])?$t:Pt,0),mt="UVN"[xt],Rt=mt+(N[xt]>0?"+":"-"),[wt,Tt]=Cr[mt],kt=W.loc(F),B=Object.assign({id:Ar(),el:at,f:Rt,c1:Math.round(kt[ge[wt]]*10)/10,c2:Math.round(kt[ge[Tt]]*10)/10},tt),k=[Ve(J,W.U),Ve(J,W.V),Ve(J,W.N)],ct=[Ve(it,W.U),Ve(it,W.V),Ve(it,W.N)],_t=1/0,St=[0,0];for(let Pt=-85;Pt<=85;Pt+=5)for(let $t=-85;$t<=85;$t+=5){let $=Rr(W,Object.assign({},B,{a1:Pt,a2:$t})),b=Math.hypot(...oi($.d,k));b<_t&&(_t=b,St=[Pt,$t])}for(let Pt=2.5;Pt>=.1;Pt/=2){let $t=!0;for(;$t;){$t=!1;for(let[$,b]of[[Pt,0],[-Pt,0],[0,Pt],[0,-Pt]]){let E=[St[0]+$,St[1]+b],P=Rr(W,Object.assign({},B,{a1:E[0],a2:E[1]})),L=Math.hypot(...oi(P.d,k));L<_t-1e-9&&(_t=L,St=E,$t=!0)}}}Math.abs(St[0])>.05&&(B.a1=Math.round(St[0]*10)/10),Math.abs(St[1])>.05&&(B.a2=Math.round(St[1]*10)/10);let At=Rr(W,B),Ot=kr(At.r,ct),Lt=Math.atan2(Ve(Ot,At.d),Ve(At.r,ct))*180/Math.PI;return Math.abs(Lt)>.5&&(B.rot=Math.round(Lt*10)/10),B}function st(F){let J=gt.SP.list.find(Q=>Q.id===F),it=g(),tt=J&&it.ty[J.t],bt=J&&a[J.key];if(!tt||!bt)return 0;let Y=[];return mh(tt,it,bt.kd).forEach(Q=>{let{P:at,D:W,R:q}=ph(Q,bt);Q.zvb&&bt.kd==="zv"&&(at=oi(at,Oe(bt.Y,bt.hB||30)));let N={pr:Q.pr,g:{t:J.t,key:J.key}};Q.acc&&(N.acc=Q.acc),Q.kl!=null&&(N.kl=Q.kl),Q.len&&(N.len=Q.len),Q.sub&&(N.sub=1);let xt=ut(at,W,q,N);xt&&Y.push(xt)}),Y.length?(gt.SP.list=gt.SP.list.filter(Q=>Q!==J).concat(Y),gt.sel=null,gt.msel=Y.map(Q=>Q.id),Ti(),v(),Y.length):0}function et(F){let J=g(),it=gt.SP.list.filter(q=>F.includes(q.id)&&q.pr),tt=it.map(q=>({s:q,w:Af(t,q)})).filter(q=>q.w);if(!tt.length)return null;let bt=Oe(tt.reduce((q,N)=>nn(q,N.w.P),[0,0,0]),1/tt.length),Y=null;if(o.forEach(q=>{let N=Math.hypot(...oi(bt,q.at));(!Y||N<Y.d)&&(Y={c:q,d:N})}),!Y||Y.d>900)return null;let Q=Y.c,at=tt.map(({s:q,w:N})=>vf(N.P,N.D,N.R,Q,Object.assign({pr:q.pr},q.acc?{acc:q.acc}:{},q.kl!=null?{kl:q.kl}:{},q.len?{len:q.len}:{},q.sub?{sub:1}:{}))),W={};return it.forEach(q=>{if(q.sub)return;W[q.pr]=(W[q.pr]||0)+1,(q.acc||[]).forEach(xt=>{W[xt.pr]=(W[xt.pr]||0)+(xt.n||1)});let N=J.pr[q.pr];if(N&&(N.k==="uhol"||N.k==="spojka")){let xt=q.kl!=null?q.kl:4,mt=Object.values(J.pr).find(Rt=>Rt.k==="klin");mt&&xt&&(W[mt.id]=(W[mt.id]||0)+xt*2)}}),{c:Q,pc:at,it:Object.entries(W).map(([q,N])=>({pr:q,n:N})),grp:it.find(q=>q.g)&&it.find(q=>q.g).g}}function vt(F,J){let it=et(F);if(!it)return null;let tt=Object.assign({id:J.id,g:J.g||J.id[0]||"I",kd:it.c.kd,sk:J.sk||"",it:it.it,pc:it.pc});return lh(tt),gt.SP.list=gt.SP.list.filter(bt=>!F.includes(bt.id)),gt.SP.list.push({id:Ar(),t:tt.id,key:it.c.key}),gt.msel=[],gt.sel=null,Ti(),v(),tt}return v(),{rebuild:v,move:U,leave:T,click:X,key:K,explode:st,asType:et,commitType:vt,setTool:(F,J)=>{gt.P=F==="P"?J:null,gt.T=F==="T"?J:null,gt.sel=null,gt.msel=[],T(),s.style.cursor=J?"crosshair":"",v()},C:o,byKey:a,R:t,dispose:()=>A.remove()}}var Sf=[["tht","THT skrutky"],["skr","Metrick\xE9 skrutky (svorn\xEDky)"],["klin","Klince"],["kotva","Kotvy"],["tyc","Z\xE1vitov\xE9 ty\u010De"],["hmoz","Hmo\u017Edinky"],["uhol","Uho\u013En\xEDky"],["spojka","Krokvov\xE9 spojky"],["pas","P\xE1sy"],["strm","Strmene a z\xE1vesy"],["patka","P\xE4tky"]],Tv={ul:"na pom\xFArnici",vv:"v\xE4zn\xEDk na v\xE4zn\xEDku",zv:"zavetrenie","*":"kdeko\u013Evek"};function kf(n,t,e,i={}){let s=n.querySelector(".vzk-sppal");if(s&&s.remove(),!gt.on)return null;let r=Fn(),o=ra(r),a=document.createElement("div");a.className="vzk-sppal";let l={};gt.SP.list.forEach(_=>{let y=_.t||_.pr;l[y]=(l[y]||0)+(_.n||1)});let u=new Set(t.C.map(_=>_.kd)),h=gt.sel&&gt.SP.list.find(_=>_.id===gt.sel),f=gt.flt.trim().toLowerCase(),c="";if(gt.msel.length){let _=t.asType(gt.msel),y=_&&_.grp,v=ra(r),A=1;for(;r.ty["I"+String(A).padStart(2,"0")];)A++;let R=y?y.t:"I"+String(A).padStart(2,"0"),C=y&&r.ty[y.t];c=`<div class="selp"><div class="tt"><b>Vybrat\xE9 kusy: ${gt.msel.length}</b><span>${_?"miesto spoja: "+Ht(_.c.kd==="ul"?_.c.tm+" na pom\xFArnici":_.c.kd==="vv"?_.c.tm+" na "+_.c.host:"zavetrenie \xB7 "+_.c.tm):"kusy nie s\xFA pri mieste spoja"}</span></div>
      ${_?`<div class="g2"><label>K\xF3d typu<input data-nt="id" value="${Ht(R)}"></label><label>Skupina<select data-nt="g">${ia.map(([D,w])=>`<option value="${D}"${(C?C.g:"I")===D?" selected":""}>${D} \u2013 ${Ht(w)}</option>`).join("")}</select></label></div>
      <label class="wl">Popis (na\u010Do je spoj)<input data-nt="sk" value="${Ht(C?C.sk:"")}"></label>
      <div class="rw"><button class="pri" data-sp="mktype">${y?"Ulo\u017Ei\u0165 do typu "+Ht(y.t):"Ulo\u017Ei\u0165 ako typ spoja"}</button><button data-sp="desel">Zru\u0161i\u0165 v\xFDber</button></div>
      <div class="nn">Shift + klik = prida\u0165 / odobra\u0165 kus. Typ sa ulo\u017E\xED do spolo\u010Dnej datab\xE1zy a kusy sa nahradia spojom.</div>`:""}</div>`}else if(h&&h.pr){let _=ts(t.R,h.el),y=r.pr[h.pr]||{};if(_){let[v,A]=Cr[h.f[0]],R=_.B[ge[v]],C=_.B[ge[A]],D=_.B[ge[h.f[0]]][1]-_.B[ge[h.f[0]]][0],w=(I,z,Z)=>`<label>${z}<input data-spf="${I}" value="${Ai(Z,Math.abs(Z%1)>.05?1:0)}"></label>`,M=I=>Object.values(r.pr).filter(z=>z.k==="pod"||z.k==="mat"||z.k==="plat").filter(z=>z.k==="plat"||!y.d||z.d===y.d||z.id===I).map(z=>`<option value="${Ht(z.id)}"${z.id===I?" selected":""}>${Ht(z.sk)}</option>`).join(""),S=ha.has(y.k)&&y.l?`<div class="nn">d\u013A\u017Eka ${y.l} mm \xB7 v dreve ${Ai(Math.min(y.l,D)-(h.e||0)>0?y.l-(h.e||0):0)} mm \xB7 hr\xFAbka prvku ${Ai(D)} mm${y.l>D?" (prech\xE1dza do \u010Fal\u0161ieho prvku "+Ai(y.l-D)+" mm)":""}</div>`:"";c=`<div class="selp"><div class="tt"><b>${Ht(y.sk||h.pr)}</b><span>${Ht(_.nm)}${h.g?" \xB7 z typu "+Ht(h.g.t):""}</span></div>
      <div class="g2">${w("o1",pa[v]+" od za\u010Diatku",h.c1-R[0])}${w("k1","od konca",R[1]-h.c1)}${w("o2",pa[A]+" od hrany",h.c2-C[0])}${w("k2","od druhej hrany",C[1]-h.c2)}
      ${w("a1","sklon pozd\u013A\u017E \xB0",h.a1||0)}${w("a2","sklon naprie\u010D \xB0",h.a2||0)}${w("rot","nato\u010Denie \xB0",h.rot||0)}${w("e","zapustenie mm",h.e||0)}</div>${S}
      ${["kotva","tyc","skr","hmoz","tht"].includes(y.k)?`<div class="acc"><div class="ah">Doplnky <button data-acc="add">\uFF0B doplnok</button></div>${(h.acc||[]).map((I,z)=>`<div class="ar"><select data-acci="${z}" data-k="pr">${M(I.pr)}</select><input data-acci="${z}" data-k="n" value="${I.n||1}" size="2">\xD7<button data-accdel="${z}">\u2715</button></div>`).join("")||'<div class="nn">podlo\u017Eka, matica, oce\u013Eov\xE1 plat\u0148a \u2013 pri hlave</div>'}</div>`:""}
      ${y.k==="uhol"||y.k==="spojka"?`<div class="g2">${w("kl","klince na rameno",h.kl!=null?h.kl:4)}</div>`:""}
      <div class="rw"><label>Prostriedok <select data-sp="pr">${Sf.flatMap(([I])=>Object.values(r.pr).filter(z=>z.k===I)).map(I=>`<option value="${Ht(I.id)}"${I.id===h.pr?" selected":""}>${Ht(I.sk)}</option>`).join("")}</select></label></div>
      <div class="rw"><button data-sp="dup" title="k\xF3pia o 30 mm \u010Falej">Kop\xEDrova\u0165</button><button data-sp="del" class="dg">Zmaza\u0165</button><span class="nn">\u0161\xEDpky 1 mm, Shift 10 mm \xB7 Shift + klik = viac kusov</span></div></div>`}}else if(h){let _=t.byKey[h.key],y=r.ty[h.t];c=`<div class="selp"><div class="tt"><b>Spoj ${Ht(h.t)}</b><span>${Ht(_?_.kd==="ul"?_.tm+" na pom\xFArnici":_.kd==="vv"?_.tm+" na "+_.host:"zavetrenie \xB7 "+_.tm:"miesto zaniklo")}${y?" \xB7 "+Ht(y.sk):""}</span></div>
      <div class="rw"><label>Typ <select data-sp="ty">${o.map(v=>`<option value="${Ht(v.id)}"${v.id===h.t?" selected":""}>${Ht(v.id)} ${Ht(v.sk)}</option>`).join("")}</select></label><label>\xD7 <input data-sp="n" value="${h.n||1}" size="2"></label></div>
      <div class="rw"><button data-sp="expl" title="rozlo\u017E\xED spoj na kusy \u2013 posu\u0148 ich, pridaj, uber a ulo\u017E sp\xE4\u0165 do typu">Upravi\u0165 kusy v 3D</button><button data-sp="del" class="dg">Zmaza\u0165</button></div></div>`}let d=()=>ia.map(([_,y])=>{let v=o.filter(A=>A.g===_&&(!f||(A.id+" "+A.sk+" "+xh(A,r)).toLowerCase().includes(f)));return v.length?`<div class="gn">${ma(_,12)} ${Ht(y)}</div><div class="tiles">`+v.map(A=>{let R=A.kd!=="*"&&!u.has(A.kd),C=wv(A,r);return`<button class="tl${gt.T===A.id?" on":""}${R?" off":""}" data-spt="${Ht(A.id)}" title="${Ht(xh(A,r)+`
`+(sa[A.kd]||""))}">${C?`<img src="${C}" alt="">`:'<i class="noim"></i>'}<b>${Ht(A.id)}${l[A.id]?`<em>${l[A.id]}</em>`:""}</b><span>${Ht(A.sk||xh(A,r))}</span><small>${Ht(Tv[A.kd]||"")}${A.pc?" \xB7 presn\xE9":""}</small></button>`}).join("")+"</div>":""}).join(""),m=()=>{let _=Object.values(r.pr).filter(y=>!xf.has(y.k)&&(!f||y.sk.toLowerCase().includes(f)));return Sf.map(([y,v])=>{let A=_.filter(R=>R.k===y);return A.length?`<div class="gn">${Ht(v)}</div>`+A.map(R=>`<button class="ty${gt.P===R.id?" on":""}" data-spp="${Ht(R.id)}"><span>${Ht(R.sk)}</span>${l[R.id]?`<i>${l[R.id]}</i>`:""}</button>`).join(""):""}).join("")};a.innerHTML=`<div class="hd"><b>Spoje</b><span>${gt.SP.list.length}</span><label class="xr" title="prieh\u013Eadn\xE9 drevo \u2013 vidno h\u013Abku skrutiek a klincov"><input type="checkbox" data-sp="xray"${gt.xray?" checked":""}> prieh\u013Eadne</label><button data-sp="off" title="vypn\xFA\u0165 spoje">\u2715</button></div>
    <div class="tb"><button data-sptab="ty" class="${gt.tab==="ty"?"on":""}">Typy spojov</button><button data-sptab="pr" class="${gt.tab==="pr"?"on":""}">Prostriedky</button></div>
    ${gt.P||gt.T?`<div class="hint">${gt.P?"Uk\xE1\u017E na plochu prvku \u2013 prichyt\xED sa na stred, uzol, os pom\xFArnice, konce. Klik = polo\u017Ei\u0165.":"Uk\xE1\u017E na prvok \u2013 uk\xE1\u017Ee sa spoj na najbli\u017E\u0161om mieste. Klik = polo\u017Ei\u0165, Shift = v\u0161etky rovnak\xE9."} Esc = koniec.</div>`:""}
    ${gt.msg?`<div class="hint err">${Ht(gt.msg)}</div>`:""}${c}
    <div class="lst"><input class="flt" data-sp="flt" placeholder="${gt.tab==="ty"?"h\u013Eada\u0165 typ (k\xF3d, popis, prostriedok)":"h\u013Eada\u0165 (napr. THT 8)"}" value="${Ht(gt.flt)}">${gt.tab==="ty"?d():m()}</div>
    <div class="ft"><button data-sp="db">Datab\xE1za spojov\u2026</button></div>`,n.appendChild(a),a.addEventListener("pointerdown",_=>_.stopPropagation()),a.addEventListener("keydown",_=>_.stopPropagation());let x=_=>a.querySelector(_),g=()=>{Ti(),t.rebuild(),e()};x('[data-sp="off"]').onclick=()=>{gt.on=!1,t.setTool(null),e()},x('[data-sp="xray"]').onchange=_=>{gt.xray=_.target.checked,i.xray&&i.xray(gt.xray)},a.querySelectorAll("[data-sptab]").forEach(_=>_.onclick=()=>{gt.tab=_.dataset.sptab,gt.flt="",e()}),a.querySelectorAll("[data-spp]").forEach(_=>_.onclick=()=>{t.setTool("P",gt.P===_.dataset.spp?null:_.dataset.spp),e()}),a.querySelectorAll("[data-spt]").forEach(_=>_.onclick=()=>{t.setTool("T",gt.T===_.dataset.spt?null:_.dataset.spt),e()});let p=x('[data-sp="flt"]');if(p&&(p.oninput=()=>{gt.flt=p.value;let _=p.selectionStart;e();let y=n.querySelector('[data-sp="flt"]');y&&(y.focus(),y.setSelectionRange(_,_))}),x('[data-sp="db"]').onclick=()=>If(()=>{t.rebuild(),e()}),gt.msel.length){let _=x('[data-sp="mktype"]');_&&(_.onclick=()=>{let v=(x('[data-nt="id"]').value||"").trim().toUpperCase();if(!v)return;t.commitType(gt.msel,{id:v,g:x('[data-nt="g"]').value,sk:x('[data-nt="sk"]').value.trim()})&&(gt.tab="ty"),e()});let y=x('[data-sp="desel"]');y&&(y.onclick=()=>{gt.msel=[],t.rebuild(),e()})}if(h){let _=x('[data-sp="del"]');if(_&&(_.onclick=()=>{gt.SP.list=gt.SP.list.filter(y=>y!==h),gt.sel=null,g()}),h.pr){let y=ts(t.R,h.el),[v,A]=Cr[h.f[0]],R=y.B[ge[v]],C=y.B[ge[A]],D=M=>+String(M).replace(",",".").replace(/\s/g,"");a.querySelectorAll("[data-spf]").forEach(M=>{M.onkeydown=S=>{S.key==="Enter"&&M.blur(),S.stopPropagation()},M.onchange=()=>{let S=D(M.value);if(!isFinite(S))return e();({o1:()=>{h.c1=R[0]+S},k1:()=>{h.c1=R[1]-S},o2:()=>{h.c2=C[0]+S},k2:()=>{h.c2=C[1]-S},a1:()=>{h.a1=S||void 0},a2:()=>{h.a2=S||void 0},rot:()=>{h.rot=S||void 0},e:()=>{h.e=S||void 0},kl:()=>{h.kl=Math.max(0,Math.round(S))}})[M.dataset.spf](),g()}}),x('[data-sp="pr"]').onchange=M=>{h.pr=M.target.value,g()},x('[data-sp="dup"]').onclick=()=>{let M=JSON.parse(JSON.stringify(h));M.id=Ar(),M.c1+=30,gt.SP.list.push(M),gt.sel=M.id,g()};let w=x('[data-acc="add"]');w&&(w.onclick=()=>{let M=r.pr[h.pr]||{},S=Object.values(r.pr).find(I=>I.k==="pod"&&I.d===M.d)||Object.values(r.pr).find(I=>I.k==="pod");h.acc=(h.acc||[]).concat([{pr:S.id,n:1}]),g()}),a.querySelectorAll("[data-acci]").forEach(M=>{M.onkeydown=S=>S.stopPropagation(),M.onchange=()=>{let S=h.acc[+M.dataset.acci];S&&(M.dataset.k==="n"?S.n=Math.max(1,Math.min(4,Math.round(D(M.value)||1))):S.pr=M.value,g())}}),a.querySelectorAll("[data-accdel]").forEach(M=>M.onclick=()=>{h.acc.splice(+M.dataset.accdel,1),h.acc.length||delete h.acc,g()})}else x('[data-sp="ty"]').onchange=y=>{h.t=y.target.value,g()},x('[data-sp="n"]').onchange=y=>{let v=Math.max(1,Math.round(+String(y.target.value).replace(",",".")||1));h.n=v>1?v:void 0,g()},x('[data-sp="expl"]').onclick=()=>{let y=t.explode(h.id);gt.msg=y?"":"Kusy tohto spoja sa nepodarilo priradi\u0165 k ploch\xE1m prvkov.",e()}}return a}function Cf(n,t){let e=la(n),i=Object.fromEntries(e.map(l=>[l.key,l])),s=Fn(),r=[],o={},a={};return gt.SP.list.forEach(l=>{if(l.pr)return;let u=i[l.key],h=s.ty[l.t];if(!u||!h)return;let f=Math.round(u.at[0]/50)+","+Math.round(u.at[1]/50),c=a[f]=(a[f]||0)+1,d=t*.32,m=(c-1)*d*2.6,x=[u.at[0]-u.X[0]*(d*1.6+m),u.at[1]-u.X[1]*(d*1.6+m)];r.push(`<g class="sps" data-spid="${Ht(l.id)}">${ah(h.g,x[0],-x[1],d,gt.sel===l.id?"#E8730C":null)}<text x="${(x[0]+d*1.2).toFixed(1)}" y="${(-x[1]-d*1.1).toFixed(1)}" font-size="${(t*.42).toFixed(0)}" fill="${oh[h.g]||"#333"}" stroke="#fff" stroke-width="${(t*.1).toFixed(0)}" paint-order="stroke">${Ht(l.t)}${l.n>1?" \xD7"+l.n:""}</text></g>`),o[l.t]=(o[l.t]||0)+(l.n||1)}),{svg:r.join(""),used:o}}function Pf(n){let t=Fn(),e=Object.keys(n).sort((i,s)=>i.localeCompare(s,"sk",{numeric:!0}));return e.length?`<div class="vzk-leg"><b>Spoje</b>${e.map(i=>{let s=t.ty[i];return`<div>${ma(s?s.g:"I",16)}<b>${Ht(i)}</b> ${n[i]}\xD7<span>${Ht(s?s.it.map(r=>r.n+"\xD7 "+((t.pr[r.pr]||{}).sk||r.pr)).join(" + "):"")}</span></div>`}).join("")}</div>`:""}function bh(n,t,e){let i=Fn(),s=mf(gt.SP,i),r=la(t),o=new Set(r.map(h=>h.key)),a=gt.SP.list.filter(h=>!h.pr&&!o.has(h.key)).length,l=Object.fromEntries(oa);n.innerHTML=`<div class="vzk-chk vzk-spv">${gt.SP.list.length?"":"<p>Zatia\u013E \u017Eiadne spoje. V <b>3D</b> zapni tla\u010Didlo <b>Spoje</b>, vyber prostriedok alebo typ spoja a klikni na prvok.</p>"}
    ${a?`<p class="err">${a} spojov stratilo miesto (strecha sa zmenila) \u2013 v 3D sa nezobrazia, vo v\xFDpise ost\xE1vaj\xFA.</p>`:""}
    <h3>V\xFDpis kovania a spojovacieho materi\xE1lu \u2013 mont\xE1\u017E</h3>
    <table class="vzk-tab"><thead><tr><th>Detail</th><th>Symbol</th><th class="r">Po\u010Det</th><th>Rozpis prostriedkov na 1 symbol</th></tr></thead><tbody>${s.mont.map(h=>`<tr><td><b>${Ht(h.t)}</b></td><td>${ma(h.ty?h.ty.g:"I")}</td><td class="r">${h.n}</td><td>${Ht(h.ty?h.ty.it.map(f=>f.n+"\xD7 "+((i.pr[f.pr]||{}).sk||f.pr)).join(" + "):"typ ch\xFDba v datab\xE1ze")}</td></tr>`).join("")||'<tr><td colspan="4">\u2013</td></tr>'}</tbody></table>
    ${s.loose.length?`<h3>Jednotlivo polo\u017Een\xE9 prostriedky</h3><table class="vzk-tab"><thead><tr><th>Polo\u017Eka</th><th class="r">Po\u010Det</th></tr></thead><tbody>${s.loose.map(h=>`<tr><td>${Ht(h.p.sk)}</td><td class="r">${h.n}</td></tr>`).join("")}</tbody></table>`:""}
    <h3>V\xFDpis kovania a spojovacieho materi\xE1lu \u2013 sklad</h3>
    <table class="vzk-tab"><thead><tr><th>Skupina</th><th>Polo\u017Eka</th><th>Polo\u017Eka (HU)</th><th class="r">Po\u010Det</th></tr></thead><tbody>${s.rows.map(h=>`<tr><td>${Ht(l[h.p.g]||h.p.g)}</td><td>${Ht(h.p.sk)}</td><td>${Ht(h.p.hu||"")}</td><td class="r">${h.n}</td></tr>`).join("")||'<tr><td colspan="4">\u2013</td></tr>'}
      ${s.plyn?`<tr><td>Doplnky</td><td>Plyn (n\xE1pl\u0148 na ${s.konv} konvexov, 1 n\xE1pl\u0148 / 1250 ks)</td><td>G\xE1z</td><td class="r">${s.plyn}</td></tr>`:""}</tbody></table>
    <p class="vzk-note"><button data-sp="db">Datab\xE1za spojov\u2026</button> \xB7 ${e?'<button data-sp="3d">Klada\u0165 spoje v 3D</button>':""}</p></div>`,n.querySelector('[data-sp="db"]').onclick=()=>If(()=>bh(n,t,e));let u=n.querySelector('[data-sp="3d"]');u&&(u.onclick=e)}var Qi="ty",de=null;function If(n){let t=document.getElementById("vzk-spdb");t&&t.remove(),t=document.createElement("div"),t.id="vzk-spdb",t.className="vzk-ov",document.body.appendChild(t);let e=()=>{t.remove(),de=null,n&&n()},i=()=>{let o=Fn(),a=ra(o),l=Object.values(o.pr).sort((f,c)=>f.g.localeCompare(c.g)||f.sk.localeCompare(c.sk,"sk",{numeric:!0})),u=f=>l.map(c=>`<option value="${Ht(c.id)}"${c.id===f?" selected":""}>${Ht(c.sk)}</option>`).join(""),h=`<div class="vzk-dlg"><div class="hd"><b>Datab\xE1za spojov</b><span>spolo\u010Dn\xE1 pre v\u0161etky z\xE1kazky (\u0161abl\xF3na kancel\xE1rie)</span><button data-db="x">\u2715</button></div>
      <div class="tabs"><button data-dbt="ty" class="${Qi==="ty"?"on":""}">Typy spojov (${a.length})</button><button data-dbt="pr" class="${Qi==="pr"?"on":""}">Prostriedky (${l.length})</button></div><div class="bd">`;if(Qi==="ty")if(de){let f=de;h+=`<div class="ed"><div class="row"><label>K\xF3d <input data-e="id" value="${Ht(f.id)}" size="6"${f._old?" disabled":""}></label><label>Skupina <select data-e="g">${ia.map(([c,d])=>`<option value="${c}"${f.g===c?" selected":""}>${c} \u2013 ${Ht(d)}</option>`).join("")}</select></label>
          <label>Kladie sa <select data-e="kd">${Object.entries(sa).map(([c,d])=>`<option value="${c}"${f.kd===c?" selected":""}>${Ht(d)}</option>`).join("")}</select></label><label class="w">Popis <input data-e="sk" value="${Ht(f.sk||"")}"></label></div>
          <table class="vzk-tab"><thead><tr><th class="r">Po\u010Det na 1 symbol</th><th>Prostriedok</th><th></th></tr></thead><tbody>${f.it.map((c,d)=>`<tr><td class="r"><input data-ei="${d}" data-k="n" value="${c.n}" size="3"></td><td><select data-ei="${d}" data-k="pr">${u(c.pr)}</select></td><td><button data-eidel="${d}">\u2715</button></td></tr>`).join("")}</tbody></table>
          <div class="row"><button data-e="add">\uFF0B prostriedok</button></div>
          <p class="nn">Presn\xE9 kladenie ka\u017Ed\xE9ho kusu v 3D (editor detailu) pribudne v \u010Fal\u0161om kroku \u2013 zatia\u013E program kusy rozlo\u017E\xED s\xE1m pod\u013Ea skupiny a miesta spoja.</p>
          <div class="row"><button class="pri" data-e="save">Ulo\u017Ei\u0165</button><button data-e="cancel">Zru\u0161i\u0165</button>${f._old&&uf(f.id)&&o.ty[f.id].own?'<button data-e="reset">P\xF4vodn\xE9 z katal\xF3gu</button>':""}${f._old?'<button data-e="del" class="dg">Zmaza\u0165 typ</button>':""}</div></div>`}else h+='<div class="row"><button class="pri" data-db="newty">\uFF0B Nov\xFD typ spoja</button><span class="nn">Klik na typ = upravi\u0165. Zmena plat\xED pre v\u0161etky z\xE1kazky.</span></div><table class="vzk-tab"><thead><tr><th>K\xF3d</th><th></th><th>Popis</th><th>Kladie sa</th><th>Prostriedky na 1 symbol</th></tr></thead><tbody>'+a.map(f=>`<tr data-dbty="${Ht(f.id)}" class="ck"><td><b>${Ht(f.id)}</b>${f.own?' <i class="own">upraven\xE9</i>':""}</td><td>${ma(f.g)}</td><td>${Ht(f.sk||"")}</td><td>${Ht(sa[f.kd]||"")}</td><td>${Ht(f.it.map(c=>c.n+"\xD7 "+((o.pr[c.pr]||{}).sk||c.pr)).join(" + "))}</td></tr>`).join("")+"</tbody></table>";else if(de){let f=de;h+=`<div class="ed"><div class="row"><label class="w">N\xE1zov SK <input data-e="sk" value="${Ht(f.sk||"")}"></label><label class="w">N\xE1zov HU <input data-e="hu" value="${Ht(f.hu||"")}"></label></div>
          <div class="row"><label>Skupina <select data-e="g">${oa.map(([c,d])=>`<option value="${c}"${f.g===c?" selected":""}>${Ht(d)}</option>`).join("")}</select></label><label>Tvar <select data-e="k">${ch.map(([c,d])=>`<option value="${c}"${f.k===c?" selected":""}>${Ht(d)}</option>`).join("")}</select></label>
          ${["d","l","a","b","w","h","t"].map(c=>`<label>${{d:"\xD8 d",l:"d\u013A\u017Eka l",a:"rameno a",b:"rameno b",w:"\u0161\xEDrka w",h:"v\xFD\u0161ka h",t:"hr\xFAbka t"}[c]} <input data-e="${c}" value="${f[c]??""}" size="4"></label>`).join("")}</div>
          <div class="row"><button class="pri" data-e="save">Ulo\u017Ei\u0165</button><button data-e="cancel">Zru\u0161i\u0165</button>${f._old?'<button data-e="del" class="dg">Zmaza\u0165</button>':""}</div></div>`}else h+='<div class="row"><button class="pri" data-db="newpr">\uFF0B Nov\xFD prostriedok</button><span class="nn">Rozmery v mm \u2013 pod\u013Ea nich sa kus kresl\xED v 3D.</span></div><table class="vzk-tab"><thead><tr><th>Skupina</th><th>N\xE1zov</th><th>N\xE1zov HU</th><th>Tvar</th><th>Rozmery</th></tr></thead><tbody>'+l.map(f=>`<tr data-dbpr="${Ht(f.id)}" class="ck"><td>${Ht((oa.find(c=>c[0]===f.g)||[0,f.g])[1])}</td><td>${Ht(f.sk)}${f.own?' <i class="own">upraven\xE9</i>':""}</td><td>${Ht(f.hu||"")}</td><td>${Ht((ch.find(c=>c[0]===f.k)||[0,f.k])[1])}</td><td>${["d","l","a","b","w","h","t"].filter(c=>f[c]!=null).map(c=>c+" "+f[c]).join(", ")}</td></tr>`).join("")+"</tbody></table>";t.innerHTML=h+"</div></div>",r()},s=o=>{let a=t.querySelector(`[data-e="${o}"]`);return a?a.value:void 0},r=()=>{t.querySelector('[data-db="x"]').onclick=e,t.onclick=h=>{h.target===t&&e()},t.querySelectorAll("[data-dbt]").forEach(h=>h.onclick=()=>{Qi=h.dataset.dbt,de=null,i()});let o=t.querySelector('[data-db="newty"]');o&&(o.onclick=()=>{let h=Fn(),f=1;for(;h.ty["I"+String(f).padStart(2,"0")];)f++;de={id:"I"+String(f).padStart(2,"0"),g:"I",kd:"*",sk:"",it:[{pr:"THT8-120",n:2}]},i()});let a=t.querySelector('[data-db="newpr"]');if(a&&(a.onclick=()=>{de={id:"P"+Date.now().toString(36).toUpperCase(),sk:"",hu:"",g:"sp",k:"tht",d:8,l:120},i()}),t.querySelectorAll("[data-dbty]").forEach(h=>h.onclick=()=>{de=Object.assign(JSON.parse(JSON.stringify(Fn().ty[h.dataset.dbty])),{_old:!0}),i()}),t.querySelectorAll("[data-dbpr]").forEach(h=>h.onclick=()=>{de=Object.assign(JSON.parse(JSON.stringify(Fn().pr[h.dataset.dbpr])),{_old:!0}),i()}),!de)return;let l=()=>{Qi==="ty"?(["id","g","kd","sk"].forEach(h=>{let f=s(h);f!=null&&(de[h]=h==="id"?f.trim().toUpperCase():f)}),t.querySelectorAll("[data-ei]").forEach(h=>{let f=de.it[+h.dataset.ei];f&&(f[h.dataset.k]=h.dataset.k==="n"?Math.max(0,Math.round(+String(h.value).replace(",",".")||0)):h.value)})):(["sk","hu","g","k"].forEach(h=>{de[h]=s(h)}),["d","l","a","b","w","h","t"].forEach(h=>{let f=String(s(h)||"").replace(",",".").trim();f===""?delete de[h]:de[h]=+f}))},u=(h,f)=>{let c=t.querySelector(`[data-e="${h}"]`);c&&(c.onclick=f)};u("cancel",()=>{de=null,i()}),u("add",()=>{l(),de.it.push({pr:"THT8-120",n:1}),i()}),t.querySelectorAll("[data-eidel]").forEach(h=>h.onclick=()=>{l(),de.it.splice(+h.dataset.eidel,1),i()}),u("save",()=>{if(l(),Qi==="ty"){if(!de.id)return;let h=Object.assign({},de);delete h._old,h.it=h.it.filter(f=>f.pr&&f.n>0),lh(h)}else{if(!de.sk)return;let h=Object.assign({},de);delete h._old,lf(h)}de=null,i()}),u("del",()=>{Qi==="ty"?af(de.id):cf(de.id),de=null,i()}),u("reset",()=>{hf(de.id),de=null,i()})};i()}var Pr=null;async function Df(){return Pr||(Pr=await import("./pdf-RF4HLOC4.js"),Pr.GlobalWorkerOptions.workerSrc=new URL("./pdf.worker.min.mjs",import.meta.url).href,Pr)}var le=n=>String(n??"").replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Lf=n=>typeof n=="string"?n.split("/").map(t=>Ce(+t)).join(" / "):Ce(n),Ce=(n,t=0)=>n==null||!isFinite(n)?"\u2013":(Math.round(n*10**t)/10**t).toLocaleString("sk-SK",{minimumFractionDigits:t,maximumFractionDigits:t}),Mh=n=>{try{return localStorage.getItem(n)||""}catch{return""}},Dr=(n,t)=>{try{localStorage.setItem(n,t)}catch{}},Ir="#1F5FA8",zf="#E9CF97",Av="#F4E6C2",Of="#3A2E1E",Rv="#2E7D4F",Eh="#C62828",ga="#E07B00",zt={zk:Mh("lnsm_vzk"),busy:!1,msg:"",find:null,used:{},R:null,sel:null,view:Mh("lnsm_vzk_v")||"3d",err:"",brOn:(()=>{try{return JSON.parse(Mh("lnsm_vzk_br")||"{}")||{}}catch{return{}}})()},Sh=new WeakMap,Nf=(n,t)=>(Sh.has(t)||Sh.set(t,$s(n,t)),Sh.get(t)),Je=null,sn=null;async function Th(n,t){let e=await Zs("/vaz",{method:"POST",body:JSON.stringify(n)});if(t&&e.ok&&(e.headers.get("Content-Type")||"").startsWith("application/octet-stream"))return e.arrayBuffer();let i=await e.json().catch(()=>({error:"neplatn\xE1 odpove\u010F servera ("+e.status+")"}));if(i.error)throw new Error(i.error);return i}var xa=n=>Th({op:"file",p:n},!0);wf(n=>Th(n));function kv(n,t){let e=n.files||[],i=m=>m.rel.toLowerCase(),s=m=>m.slice().sort((x,g)=>g.t-x.t)[0]||null,r=m=>/(^|\/)0?5[_ ]/.test(m.rel),o=m=>/(^|\/)0?6[_ ]/.test(m.rel),a=e.filter(m=>/\.pmr$/i.test(m.rel)),l=a.filter(r);l.length&&(a=l);let u=a.filter(m=>/pamir/i.test(m.rel));u.length&&(a=u);let h=a.filter(m=>m.rel.split("/").pop().toUpperCase().replace(/\.PMR$/,"")===t),f=h.length?s(h):s(a),c=e.filter(o),d=c.filter(m=>/\.pdf$/i.test(m.rel));return{pmr:f,pmrAll:a,mxf:s(c.filter(m=>/\.mxf$/i.test(m.rel))),vv:s(d.filter(m=>/vyrob|výrob/i.test(m.rel.split("/").pop()))),tl:s(d.filter(m=>/trusslist/i.test(i(m))&&!/montaz/i.test(i(m)))),tlm:s(d.filter(m=>/trusslist.*montaz/i.test(i(m)))),vk:d.filter(m=>/výkres krovu|vykres krovu/i.test(m.rel)),v3d:s(d.filter(m=>/3d v[ýy]kres/i.test(m.rel))),plr:s(d.filter(m=>/plr/i.test(m.rel.split("/").pop()))),mat:s(c.filter(m=>/material.*\.xlsx$/i.test(i(m)))),laser:c.filter(m=>/laser\/.*\.dxf$/i.test(i(m)))}}async function Lr(n){if(n=String(n||"").replace(/\s+/g,"").toUpperCase(),!(!n||zt.busy)){Object.assign(zt,{zk:n,busy:!0,err:"",msg:"H\u013Ead\xE1m z\xE1kazku "+n+"\u2026",R:null,sel:null,find:null,used:{}}),Dr("lnsm_vzk",n),Bn();try{let t=await Th({op:"find",zk:n});if(!t.ok)throw new Error(t.msg||"Z\xE1kazka sa nena\u0161la.");let e=kv(t,n);if(zt.find=t,zt.used=e,!e.pmr)throw new Error("V prie\u010Dinku "+t.name+" sa nena\u0161iel projekt Pamiru (.pmr v 05_Statika).");zt.msg="\u010C\xEDtam "+e.pmr.rel+"\u2026",Bn();let i=Id(await Pd(await xa(e.pmr.p),l=>{zt.msg="Pamir: "+l,wh()})),s=null,r=null,o=null,a=[];if(e.mxf){zt.msg="\u010C\xEDtam MXF\u2026",wh();try{s=Wd(new TextDecoder("utf-8").decode(await xa(e.mxf.p)))}catch(l){a.push("MXF: "+l.message)}}if(e.vv||e.tl){let l=await Df();if(e.vv){zt.msg="\u010C\xEDtam v\xFDrobn\xFD v\xFDkres\u2026",wh();try{r=jd(await th(l,await xa(e.vv.p)))}catch(u){a.push("v\xFDrobn\xFD v\xFDkres: "+u.message)}}if(e.tl)try{o=Zd(await th(l,await xa(e.tl.p)))}catch(u){a.push("TrussList: "+u.message)}}zt.R=sf({pmr:i,mxf:s,vyr:r,tl:o}),zt.warn=a,zt.msg="",await Tf(n),gt.err&&a.push(gt.err),zt.sel=null}catch(t){console.error(t),zt.err=t.message||String(t),zt.msg=""}zt.busy=!1,Bn()}}function Uf(n){Je=n,Bn()}function wh(){let n=Je&&Je.querySelector(".vzk-msg");n&&(n.textContent=zt.msg)}function Cv(){let n=zt.used||{},t=(e,i,s)=>`<span class="vzk-chip${e?" ok":""}" title="${le(e?Array.isArray(e)?e.map(r=>r.rel).join(`
`):e.rel:"nen\xE1jden\xE9")}">${e?"\u2713":"\u2013"} ${le(i)}${s?" "+s:""}</span>`;return zt.find?t(n.pmr,"Pamir .pmr")+t(n.mxf,"MXF")+t(n.vv,"v\xFDrobn\xFD v\xFDkres")+t(n.tl,"TrussList")+t(n.vk&&n.vk.length?n.vk:null,"v\xFDkres krovu")+t(n.v3d,"3D v\xFDkres")+t(n.mat,"materi\xE1l .xlsx")+t(n.laser&&n.laser.length?n.laser:null,"laser DXF",n.laser&&n.laser.length?"("+n.laser.length+")":""):""}function Bn(){if(!Je||!Je.isConnected)return;let n=zt.R,t=n&&zt.sel?n.types.find(o=>o.mark===zt.sel):null,e=`<div class="vzk-top"><label>Z\xE1kazkov\xE9 \u010D\xEDslo <input id="vzk-zk" value="${le(zt.zk)}" placeholder="napr. 25ZK004" autocomplete="off" spellcheck="false"></label>
    <button class="pri" id="vzk-go"${zt.busy?" disabled":""}>Na\u010D\xEDta\u0165</button>
    ${zt.find?`<span class="vzk-dir" title="${le(zt.find.dir)}">${le(zt.find.name)}</span>`:""}<span class="vzk-chips">${Cv()}</span><span class="vzk-msg">${le(zt.msg)}</span></div>`,i="";if(zt.err)i=`<div class="vzk-empty err">${le(zt.err)}</div>`;else if(!n)i=`<div class="vzk-empty">${zt.busy?"Na\u010D\xEDtavam\u2026":"Zadaj z\xE1kazkov\xE9 \u010D\xEDslo a stla\u010D <b>Na\u010D\xEDta\u0165</b>. Program n\xE1jde prie\u010Dinok z\xE1kazky v OneDrive (pod\u013Ea projektu v Tectume), na\u010D\xEDta projekt Pamiru (05_Statika) a v\xFDrobn\xE9 podklady (06_V\xFDroba) a postav\xED strechu."}</div>`;else{let o=n.chk,a=n.types.filter(h=>o[h.mark].ok).length,l=n.types.map(h=>{let f=o[h.mark];return`<tr data-mk="${le(h.mark)}" class="${zt.sel===h.mark?"on":""}"><td><b>${le(h.mark)}</b></td><td class="r">${h.count}</td><td class="r">${Ce(h.span)}</td><td class="r">${Ce(h.height)}</td>
      <td class="st ${f.ok?"ok":"bad"}" title="${le(f.ok?"sed\xED s v\xFDrobn\xFDmi podkladmi":"nesed\xED \u2013 pozri Kontrolu")}">${f.ok?"\u2713":"\u2717"}</td></tr>`}).join(""),u=[["3d","3D"],["plan","P\xF4dorys"],["truss","V\xE4zn\xEDk"],["sp","V\xFDpis spojov"],["chk","Kontrola"]];i=`<div class="vzk-body"><aside class="vzk-side"><div class="vzk-ph">${le(n.meta.TextValue0||"")} \xB7 ${le(n.meta.TextValue1||"")}<small>${le(n.job)} \xB7 Pamir ${le(String(n.meta.ProgramVersionName||"").split(" ")[0])}</small></div>
        <table class="vzk-list"><thead><tr><th>V\xE4zn\xEDk</th><th class="r">ks</th><th class="r">d\u013A\u017Eka</th><th class="r">v\xFD\u0161ka</th><th title="kontrola s v\xFDrobn\xFDmi podkladmi">\u2713</th></tr></thead><tbody>${l}</tbody></table>
        <div class="vzk-sum">${n.types.reduce((h,f)=>h+f.count,0)} kusov \xB7 ${n.types.length} typov \xB7 kontrola ${a}/${n.types.length}${(zt.warn||[]).length?'<br><span class="err">'+zt.warn.map(le).join("<br>")+"</span>":""}</div></aside>
      <main class="vzk-main"><div class="vzk-tabs">${u.map(([h,f])=>`<button data-v="${h}" class="${zt.view===h?"on":""}">${f}</button>`).join("")}<span class="vzk-tt">${t?le(t.mark)+" \u2013 "+t.count+" ks":""}</span><button class="vzk-sptg${gt.on?" on":""}" id="vzk-sptg" title="kladenie spojov v 3D">Spoje</button></div>
        <div class="vzk-view" id="vzk-view"></div></main></div>`}Je.innerHTML=`<div class="vzk">${e}${i}</div>`;let s=Je.querySelector("#vzk-zk");if(s.onkeydown=o=>{o.stopPropagation(),o.key==="Enter"&&Lr(s.value)},Je.querySelector("#vzk-go").onclick=()=>Lr(s.value),!n){Ah();return}Je.querySelectorAll("[data-mk]").forEach(o=>o.onclick=()=>va(o.dataset.mk===zt.sel?null:o.dataset.mk,!0));let r=Je.querySelector("#vzk-sptg");r&&(r.onclick=()=>{gt.on=!gt.on,gt.on||(gt.P=gt.T=null),r.classList.toggle("on",gt.on),zt.view!=="3d"?(zt.view="3d",Dr("lnsm_vzk_v","3d"),Bn()):sn&&sn.palDraw&&sn.palDraw()}),Je.querySelectorAll("[data-v]").forEach(o=>o.onclick=()=>{zt.view=o.dataset.v,Dr("lnsm_vzk_v",zt.view),zt.view==="truss"&&!zt.sel&&(zt.sel=n.types[0].mark,zt.autoSel=!0),zt.view==="3d"&&zt.autoSel&&(zt.sel=null,zt.autoSel=!1),Bn()}),zt.view==="truss"&&!zt.sel&&(zt.sel=n.types[0].mark,zt.autoSel=!0),Ff()}function va(n,t){if(zt.sel=n,zt.autoSel=!1,t&&zt.view!=="truss"){Je.querySelectorAll("[data-mk]").forEach(s=>s.classList.toggle("on",s.dataset.mk===n));let e=Je.querySelector(".vzk-tt"),i=n&&zt.R.types.find(s=>s.mark===n);e&&(e.textContent=i?i.mark+" \u2013 "+i.count+" ks":""),zt.view==="3d"&&sn?sn.sel(n):Ff()}else Bn()}function Ff(){let n=Je.querySelector("#vzk-view");n&&(zt.view!=="3d"&&Ah(),zt.view==="3d"?Iv(n):zt.view==="plan"?Lv(n):zt.view==="truss"?zv(n):zt.view==="sp"?bh(n,zt.R,()=>{zt.view="3d",Dr("lnsm_vzk_v","3d"),Bn()}):Nv(n))}var es=null;function Pv(){if(!es){let n=document.createElement("canvas");n.width=n.height=256;let t=n.getContext("2d"),e=t.createImageData(256,256);for(let i=0;i<256*256;i++){let s=238+Math.floor((Math.random()+Math.random()-1)*9);e.data[i*4]=s,e.data[i*4+1]=s-1,e.data[i*4+2]=s-4,e.data[i*4+3]=255}t.putImageData(e,0,0),es=new Do(n),es.wrapS=es.wrapT=Cs,es.repeat.set(1.5,1.5),es.colorSpace=en}return new Re({color:16777215,emissive:2500134,map:es,roughness:.95,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:2})}function Ah(){sn&&(sn.dispose(),sn=null)}function Iv(n){if(sn&&sn.box===n){sn.sel(zt.sel);return}Ah();let t=zt.R,e=new zs({antialias:!0,preserveDrawingBuffer:!0,logarithmicDepthBuffer:!0});e.setClearColor(15988215),n.appendChild(e.domElement);let i=new Ns,s=new Ge(35,1,.05,2e3);s.up.set(0,0,1),i.add(new Fs(16777215,10135218,1.6));let r=new Bs(16777215,1.4);r.position.set(-30,-40,60),i.add(r);let o=(U,T)=>{let V=He(U,T);return[V[0]/1e3,V[1]/1e3,V[2]/1e3]},a=new ln;i.add(a);let l={},u={},h={};t.sol.forEach((U,T)=>{let V=t.byMark[U.tm];if(!V)return;U.members.forEach((ut,st)=>{(l[U.tm]=l[U.tm]||[]).push(Jo(ut,U,o,st+T*3)),(u[U.tm]=u[U.tm]||[]).push(Bd(ut,U,o))});let X=V.members.length&&V.members.every(ut=>ut.sd),K=X?Math.max(...V.members.map(ut=>ut.depth))/2:0;(U.plates||V.plates||[]).forEach(ut=>{ut.at&&[-1,1].forEach(st=>(h[U.tm]=h[U.tm]||[]).push(X?Vd(ut,st,U,o,K):Hd(ut,st,U,o)))})});let f=[];t.sol.forEach(U=>{let T=t.byMark[U.tm];!T||!T.site||T.site.forEach(V=>{let X=new Gi(V.map(st=>new Ct(st[0],st[1]))),K=new Os(X,{depth:2*U.w2+6,bevelEnabled:!1}),ut=K.attributes.position;for(let st=0;st<ut.count;st++){let et=o(U,[ut.getX(st),ut.getY(st),ut.getZ(st)-U.w2-3]);ut.setXYZ(st,et[0],et[1],et[2])}K.computeVertexNormals(),f.push(K)})});let c=[],d={};if(Object.entries(l).forEach(([U,T])=>{let V=Ei(T,!1);if(T.forEach(et=>et.dispose()),!V)return;let X=d[U]=new Re({color:14861968,roughness:.78,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}),K=new pe(V,X);K.userData.mk=U,a.add(K),c.push(K);let ut=u[U];if(ut&&ut.length){let et=Ei(ut,!1);if(ut.forEach(vt=>vt.dispose()),et){let vt=new ei(et,new Un({color:4864548,transparent:!0,opacity:.45}));vt.userData.mkE=U,a.add(vt)}}let st=h[U];if(st&&st.length){let et=Ei(st,!1);st.forEach(vt=>vt.dispose()),et&&a.add(new pe(et,new Re({color:12108232,roughness:.6,metalness:.25})))}}),f.length){let U=Ei(f,!1);f.forEach(T=>T.dispose()),a.add(new pe(U,new Re({color:16747008,emissive:6959104,transparent:!0,opacity:.55,depthWrite:!1})))}{let U=t.pmr.layout.walls||[],T=Gd(U),V=U.map(et=>et.zb).filter(et=>et!=null),X=V.length?V.sort((et,vt)=>V.filter(F=>F===vt).length-V.filter(F=>F===et).length)[0]:-3e3,K=(et,vt,F)=>{let J=new Os(new Gi(et.map(it=>new Ct(it[0]/1e3,it[1]/1e3))),{depth:F,bevelEnabled:!1});return J.translate(0,0,vt),J},ut=Math.max(0,...t.sol.flatMap(et=>et.members.flatMap(vt=>vt.V.map(F=>o(et,F)[2])))),st=[];if(U.forEach((et,vt)=>{if(!et.poly||et.poly.length<3)return;let F=(et.zb!=null?et.zb:X)/1e3;if(T.has(vt)){a.add(new pe(K(et.poly,F,ut+.5-F),new Re({color:11885116,roughness:.9})));return}let J=et.pl!=null||et.gap!=null,it=J?(et.ph||0)/1e3:.045,tt=((et.zt||0)-(J&&et.gap||0))/1e3,bt=tt-(J?it:.045);if(a.add(new pe(K(et.poly,F,Math.max(.05,bt-F)-.001),Pv())),J?et.pl>1&&!et.tp&&it>0:et.sup){let Y=et.poly,Q=(J?et.pl:et.pw||145)/2,at=(N,xt)=>{let mt=[(N[0]+xt[0])/2,(N[1]+xt[1])/2],Rt=Math.hypot(xt[0]-N[0],xt[1]-N[1])||1,wt=[(xt[0]-N[0])/Rt,(xt[1]-N[1])/Rt];return[[mt[0]-wt[0]*Q,mt[1]-wt[1]*Q],[mt[0]+wt[0]*Q,mt[1]+wt[1]*Q]]},W=at(Y[0],Y[1]),q=at(Y[3]||Y[2],Y[2]);st.push(K([W[0],W[1],q[1],q[0]],bt,J?it:.045))}}),st.length){let et=Ei(st,!1);if(st.forEach(vt=>vt.dispose()),et){let vt=new pe(et,new Re({color:13215339,roughness:.8}));vt.userData.pom=1,a.add(vt),a.add(new ei(new Vi(et,30),new Un({color:5916208,transparent:!0,opacity:.5})))}}}let m={};if(ta.forEach(U=>{let T=new ln;T.visible=zt.brOn[U.k]!==!1,m[U.k]=T,a.add(T)}),(t.pmr.layout.braces||[]).forEach(U=>{let T=Math.hypot(U.b[0]-U.a[0],U.b[1]-U.a[1],U.b[2]-U.a[2]);if(T<100)return;let V=Nf(t,U),X=ea(U,V),K=et=>new nt(et[0],et[1],et[2]),ut=new qe(T/1e3,X.h/1e3,X.t/1e3),st=new se().makeBasis(K(X.X),K(X.H),K(X.T));st.setPosition((U.a[0]+U.b[0])/2e3,(U.a[1]+U.b[1])/2e3,(U.a[2]+U.b[2])/2e3),ut.applyMatrix4(st),m[V].add(new pe(ut,new Re({color:ta.find(et=>et.k===V).col,roughness:.7})))}),(t.pmr.layout.braces||[]).length){let U={};(t.pmr.layout.braces||[]).forEach(V=>{let X=Nf(t,V);U[X]=(U[X]||0)+1});let T=document.createElement("div");T.className="vzk-brbar",T.innerHTML="<b>Zavetrenie</b>"+ta.filter(V=>U[V.k]).map(V=>`<label><input type="checkbox" data-br="${V.k}"${zt.brOn[V.k]!==!1?" checked":""}><i style="background:${V.css}"></i>${V.n} <small>${U[V.k]}</small></label>`).join(""),n.appendChild(T),T.addEventListener("pointerdown",V=>V.stopPropagation()),T.querySelectorAll("[data-br]").forEach(V=>V.onchange=()=>{zt.brOn[V.dataset.br]=V.checked,Dr("lnsm_vzk_br",JSON.stringify(zt.brOn)),m[V.dataset.br].visible=V.checked,y=!0})}let x=new ti().setFromObject(a),g=x.getCenter(new nt),p=x.getSize(new nt).length(),_=new Yo(s,e.domElement);_.mouseButtons={LEFT:kn.ROTATE,MIDDLE:kn.PAN,RIGHT:kn.PAN},_.rotateSpeed=.58,_.target.copy(g),s.position.set(g.x-p*.55,g.y-p*.85,g.z+p*.55),s.near=p/500,s.far=p*20,s.updateProjectionMatrix(),_.update();let y=!0,v=!0;_.addEventListener("change",()=>{y=!0});let A=()=>{let U=n.getBoundingClientRect();U.width<2||U.height<2||(e.setSize(U.width,U.height,!1),e.domElement.style.width=U.width+"px",e.domElement.style.height=U.height+"px",s.aspect=U.width/U.height,s.updateProjectionMatrix(),y=!0)},R=new ResizeObserver(A);R.observe(n),A();let C=()=>{if(v){if(!n.isConnected){Z.dispose();return}y&&(y=!1,e.render(i,s)),requestAnimationFrame(C)}},D=Rf({R:t,G:a,cam:s,dom:e.domElement,need:()=>{y=!0},changed:()=>S()}),w=()=>Object.values(d).concat(a.children.filter(U=>U.isMesh&&U.userData.pom).map(U=>U.material)),M=U=>{w().forEach(T=>{T.transparent=U,T.opacity=U?.3:1,T.depthWrite=!U,T.needsUpdate=!0}),y=!0},S=()=>{kf(n,D,S,{xray:M});let U=Je&&Je.querySelector("#vzk-sptg");U&&U.classList.toggle("on",gt.on),gt.on||D.leave()};S(),e.domElement.addEventListener("pointermove",U=>D.move(U)),e.domElement.addEventListener("pointerleave",()=>D.leave());let I=U=>{n.isConnected&&(U.target&&/INPUT|SELECT|TEXTAREA/.test(U.target.tagName)||D.key(U)&&U.preventDefault())};window.addEventListener("keydown",I);let z=null;e.domElement.addEventListener("pointerdown",U=>{z=[U.clientX,U.clientY,U.button]}),e.domElement.addEventListener("pointerup",U=>{if(!z||z[2]!==0||Math.hypot(U.clientX-z[0],U.clientY-z[1])>4){z=null;return}z=null;let T=e.domElement.getBoundingClientRect(),V=new Yi;if(V.setFromCamera(new Ct((U.clientX-T.left)/T.width*2-1,-(U.clientY-T.top)/T.height*2+1),s),D.click(U,V))return;let X=V.intersectObjects(c,!1)[0];va(X?X.object.userData.mk:null,!0)});let Z={box:n,scene:i,cam:s,renderer:e,need:()=>{y=!0},sel:U=>{Object.entries(d).forEach(([T,V])=>{let X=U===T;V.color.set(X?9286882:14861968),V.emissive.set(X?666202:0),V.transparent=!!U&&!X,V.opacity=U&&!X?.5:1,V.depthWrite=!(U&&!X),V.needsUpdate=!0}),y=!0},palDraw:S,dispose:()=>{v=!1,D.dispose(),window.removeEventListener("keydown",I),R.disconnect(),_.dispose(),i.traverse(U=>{U.geometry&&U.geometry.dispose(),U.material&&U.material.dispose()}),e.dispose(),e.domElement.parentNode&&e.domElement.remove(),sn===Z&&(sn=null)}};Z.spL=D,sn=Z,Z.sel(zt.sel),C()}var Dv=n=>`${(+n[0]).toFixed(1)},${(-n[1]).toFixed(1)}`,ns=(n,t)=>`<polygon points="${n.map(Dv).join(" ")}" ${t}/>`,Pn='vector-effect="non-scaling-stroke"';function Bf(n,t){let e=t.slice(),i=()=>n.setAttribute("viewBox",e.map(a=>a.toFixed(1)).join(" ")),s=a=>{let l=n.getBoundingClientRect(),u=Math.max(e[2]/l.width,e[3]/l.height),h=(l.width*u-e[2])/2,f=(l.height*u-e[3])/2;return[e[0]-h+(a.clientX-l.left)*u,e[1]-f+(a.clientY-l.top)*u,u]};n.addEventListener("wheel",a=>{a.preventDefault();let[l,u]=s(a),h=Math.exp((a.deltaY>0?1:-1)*Math.min(.35,Math.abs(a.deltaY)/400));e=[l-(l-e[0])*h,u-(u-e[1])*h,e[2]*h,e[3]*h],i()},{passive:!1});let r=null,o=0;n.addEventListener("pointerdown",a=>{if(a.button!==1)return;a.preventDefault();let l=performance.now();if(l-o<400){e=t.slice(),i(),o=0;return}o=l,r={x:a.clientX,y:a.clientY,vb:e.slice(),s:s(a)[2]},n.setPointerCapture(a.pointerId)}),n.addEventListener("pointermove",a=>{r&&(e=[r.vb[0]-(a.clientX-r.x)*r.s,r.vb[1]-(a.clientY-r.y)*r.s,e[2],e[3]],i())}),n.addEventListener("pointerup",()=>{r=null}),i()}var Hf=(n,t)=>{let e=n.map(o=>o[0]),i=n.map(o=>-o[1]),s=Math.min(...e)-t,r=Math.min(...i)-t;return[s,r,Math.max(...e)+t-s,Math.max(...i)+t-r]};function ya(n,t,e,i,s=Rv,r){let o=[t[0]-n[0],t[1]-n[1]],a=Math.hypot(o[0],o[1]);if(a<1)return"";let l=[o[0]/a,o[1]/a],u=[-l[1],l[0]],h=[n[0]+u[0]*e,n[1]+u[1]*e],f=[t[0]+u[0]*e,t[1]+u[1]*e],c=i*.35,d=g=>`<line x1="${(g[0]-(l[0]+u[0])*c).toFixed(1)}" y1="${(-(g[1]-(l[1]+u[1])*c)).toFixed(1)}" x2="${(g[0]+(l[0]+u[0])*c).toFixed(1)}" y2="${(-(g[1]+(l[1]+u[1])*c)).toFixed(1)}" stroke="${s}" ${Pn}/>`,m=Math.atan2(-l[1],l[0])*180/Math.PI;m>90&&(m-=180),m<-90&&(m+=180);let x=[(h[0]+f[0])/2,(h[1]+f[1])/2];return`<g class="dm"><line x1="${h[0].toFixed(1)}" y1="${(-h[1]).toFixed(1)}" x2="${f[0].toFixed(1)}" y2="${(-f[1]).toFixed(1)}" stroke="${s}" ${Pn}/>${d(h)}${d(f)}
    <line x1="${n[0].toFixed(1)}" y1="${(-n[1]).toFixed(1)}" x2="${(h[0]+u[0]*c).toFixed(1)}" y2="${(-(h[1]+u[1]*c)).toFixed(1)}" stroke="${s}" stroke-opacity=".5" ${Pn}/><line x1="${t[0].toFixed(1)}" y1="${(-t[1]).toFixed(1)}" x2="${(f[0]+u[0]*c).toFixed(1)}" y2="${(-(f[1]+u[1]*c)).toFixed(1)}" stroke="${s}" stroke-opacity=".5" ${Pn}/>
    <text x="${x[0].toFixed(1)}" y="${(-x[1]).toFixed(1)}" dy="-0.3em" font-size="${i}" fill="${s}" text-anchor="middle" transform="rotate(${m.toFixed(2)} ${x[0].toFixed(1)} ${(-x[1]).toFixed(1)})">${le(r??Ce(a))}</text></g>`}function Lv(n){let t=zt.R,e=[],i=[];(t.pmr.layout.walls||[]).forEach(c=>{c.poly&&(i.push(ns(c.poly,`fill="#E7EAEE" stroke="#A8B0B8" ${Pn}`)),c.poly.forEach(d=>e.push(d)))});let s=t.sol.map(c=>({S:c,pl:Ko(c),T:t.types.find(d=>d.mark===c.tm)})).filter(c=>c.pl&&c.pl.out&&c.pl.out.length>2);if(s.forEach(c=>c.pl.out.forEach(d=>e.push(d))),!e.length){n.innerHTML='<div class="vzk-empty">P\xF4dorys je pr\xE1zdny.</div>';return}let r=Hf(e,1600),o=Math.max(120,Math.min(260,Math.max(r[2],r[3])/90));s.forEach(({S:c,pl:d,T:m})=>{let x=zt.sel===c.tm,g=!!c.lie;g&&d.mem&&d.mem.forEach(p=>i.push(ns(p,`fill="${x?"#BFD5EE":"#F2D45C"}" stroke="${x?Ir:"#6B5A1E"}" stroke-width="${x?1.4:.7}" ${Pn}`))),i.push(`<g class="tr" data-mk="${le(c.tm)}">${ns(d.out,`fill="${g?"none":x?"#BFD5EE":m&&m.brace?"#DDE6D2":Av}" fill-opacity="${g?0:.95}" stroke="${x?Ir:Of}" stroke-width="${x?1.6:.9}" ${Pn}`)}</g>`)}),s.forEach(({S:c,pl:d})=>{let m=[d.out.reduce((p,_)=>p+_[0],0)/d.out.length,d.out.reduce((p,_)=>p+_[1],0)/d.out.length];if(c.lie){let p=d.out.map(A=>(A[0]-m[0])*c.u[0]+(A[1]-m[1])*c.u[1]),_=Math.min(...p),y=Math.max(...p),v=_+(y-_)*.32;m=[m[0]+c.u[0]*v,m[1]+c.u[1]*v]}let x=Math.atan2(-c.u[1],c.u[0])*180/Math.PI;x>90&&(x-=180),x<=-90&&(x+=180);let g=c.lie?0:o*.15;i.push(`<text x="${(m[0]+c.n[0]*g).toFixed(1)}" y="${(-(m[1]+c.n[1]*g)).toFixed(1)}" font-size="${(o*.9).toFixed(0)}" fill="${zt.sel===c.tm?Ir:"#1D2B30"}" font-weight="600" text-anchor="middle" dominant-baseline="middle" stroke="#fff" stroke-width="${(o*.25).toFixed(0)}" paint-order="stroke" transform="rotate(${x.toFixed(2)} ${(m[0]+c.n[0]*g).toFixed(1)} ${(-(m[1]+c.n[1]*g)).toFixed(1)})" pointer-events="none">${le(c.tm)}</text>`)});let a=t.sol.filter(c=>!c.lie&&!(t.byMark[c.tm]||{}).brace),l={};a.forEach(c=>{let d=Math.round((Math.atan2(c.u[1],c.u[0])*180/Math.PI%180+180)%180);(l[d]=l[d]||[]).push(c)});let u=Object.values(l).sort((c,d)=>d.length-c.length)[0];if(u&&u.length>1){let c=u[0].u,d=[-c[1],c[0]],m=s.flatMap(I=>I.pl.out),x=Math.min(...m.map(I=>I[0]*c[0]+I[1]*c[1])),g=[...new Set(u.map(I=>Math.round((I.P0[0]*d[0]+I.P0[1]*d[1])*10)/10))].sort((I,z)=>I-z),p=I=>[d[0]*I+c[0]*(x-o*3),d[1]*I+c[1]*(x-o*3)],_=t.sol.filter(I=>I.lie).map(I=>Ko(I).out).filter(Boolean).flat().map(I=>I[0]*d[0]+I[1]*d[1]),y=_.length?[Math.min(..._,g[0]),Math.max(..._,g[g.length-1])]:null,v=(t.pmr.layout.walls||[]).flatMap(I=>(I.poly||[]).map(z=>z[0]*d[0]+z[1]*d[1])),A=v.length?Math.min(...v):null,R=v.length?Math.max(...v):null,C=A!=null&&A<g[0]-1&&A>g[0]-1500&&R>g[g.length-1]+1&&R<g[g.length-1]+1500,D=(C?[A]:[]).concat(g,C?[R]:[]),w=y?y[0]:D[0],M=y?y[1]:D[D.length-1];for(let I=0;I+1<D.length;I++)i.push(ya(p(D[I+1]),p(D[I]),0,o*.8));let S=[w].concat(C?[A,R]:[],[M]).filter((I,z,Z)=>!z||I-Z[z-1]>1);for(let I=0;I+1<S.length;I++)i.push(ya(p(S[I+1]),p(S[I]),o*2.4,o*.9))}let h=Cf(t,o);i.push(h.svg),n.innerHTML=`<svg class="vzk-svg" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">${i.join("")}</svg>${Pf(h.used)}<div class="vzk-hint">kolieskom pribl\xED\u017Ei\u0165 \xB7 stredn\xFDm tla\u010Didlom posun (dvojklik = cel\xE9) \xB7 klik na v\xE4zn\xEDk = v\xFDber</div>`;let f=n.querySelector("svg");Bf(f,r),f.addEventListener("click",c=>{let d=c.target.closest("[data-mk]");va(d?d.dataset.mk:null,!0)})}function zv(n){let t=zt.R,e=t.types.find(S=>S.mark===zt.sel)||t.types[0];if(!e)return;let i=t.chk[e.mark],s=e.mem.filter(S=>!S.ply),r=s.flatMap(S=>S.dim.out);if(!r.length){n.innerHTML='<div class="vzk-empty">V\xE4zn\xEDk nem\xE1 pr\xFAty.</div>';return}let o=Hf(r,600),a=Math.max(40,Math.min(150,Math.max(o[2],o[3])/55)),l=[];l.push(`<defs><pattern id="vzk-h" width="${a*.35}" height="${a*.35}" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="${a*.35}" stroke="${Eh}" stroke-width="${a*.05}"/></pattern><pattern id="vzk-sc" width="${a*.5}" height="${a*.5}" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V${a*.5}M0 0H${a*.5}" stroke="${ga}" stroke-width="${a*.05}"/></pattern></defs>`),s.forEach(S=>{l.push(ns(S.dim.out,`fill="${zf}" stroke="${Of}" stroke-width="0.8" ${Pn}`))});let u=(S,I)=>{let z=S.dim;if(!S.flat)return(z.bev[I]||{}).P;let Z=z.out,U=z.d,T=K=>K[0]*U[0]+K[1]*U[1],V=(z.s0+z.s1)/2,X=null;return Z.forEach((K,ut)=>{let st=Z[(ut+1)%Z.length],et=Math.hypot(st[0]-K[0],st[1]-K[1]);if(et<3)return;let vt=Math.abs((st[0]-K[0])*U[0]+(st[1]-K[1])*U[1])/et;if(vt<.005||vt>.995||((T(K)+T(st))/2<V?0:1)!==S.ukos[I].end||X)return;let[J,it]=Math.abs(T(K)-V)<Math.abs(T(st)-V)?[K,st]:[st,K],tt=T(it)-T(J);X=[J,it,[it[0]-U[0]*tt,it[1]-U[1]*tt]]}),X},h=s.map(S=>{let I=S.dim.out,z=[I.reduce((Z,U)=>Z+U[0],0)/I.length,I.reduce((Z,U)=>Z+U[1],0)/I.length];return[z[0]-a*.8,z[1]-a*.6,z[0]+a*.8,z[1]+a*.6]}),f=S=>!h.some(I=>S[0]<I[2]&&S[2]>I[0]&&S[1]<I[3]&&S[3]>I[1]);s.forEach(S=>S.ukos.forEach((I,z)=>{let Z=u(S,z);if(!Z)return;l.push(ns(Z,`fill="url(#vzk-h)" stroke="${Eh}" stroke-width="0.8" ${Pn}`));let U=[Z.reduce((K,ut)=>K+ut[0],0)/Z.length,Z.reduce((K,ut)=>K+ut[1],0)/Z.length],T="\xFAkos "+Ce(I.ang,1)+"\xB0",V=T.length*a*.62*.55,X=a*.62;for(let[K,ut]of[[0,1.1],[0,-1.5],[1,0],[-1,0],[0,2.2],[0,-2.6]]){let st=U[1]+ut*a,et=U[0]+K*(V/2+a*.4),vt=[et-V/2,st-X*.2,et+V/2,st+X];if(f(vt)){h.push(vt),l.push(`<text x="${et.toFixed(1)}" y="${(-st).toFixed(1)}" font-size="${X.toFixed(0)}" fill="${Eh}" text-anchor="middle" stroke="#fff" stroke-width="${(a*.16).toFixed(0)}" paint-order="stroke">${T}</text>`);break}}})),e.plates.forEach(S=>{let I=S.a*Math.PI/180,z=[Math.cos(I),Math.sin(I)],Z=[-z[1],z[0]],U=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([T,V])=>[S.at[0]+T*S.l/2*z[0]+V*S.w/2*Z[0],S.at[1]+T*S.l/2*z[1]+V*S.w/2*Z[1]]);l.push(`<g class="pl">${ns(U,`fill="#C9D1D7" fill-opacity=".75" stroke="#55606A" stroke-width="0.7" ${Pn}`)}<title>${le(S.gauge+" "+S.type+" ("+Ce(S.w)+" \xD7 "+Ce(S.l)+")")}</title></g>`)});let c=(e.F.site||[]).map(S=>{let I=S.map(Z=>Z[0]),z=S.map(Z=>Z[1]);return{Q:S,x0:Math.min(...I),x1:Math.max(...I),y0:Math.min(...z),y1:Math.max(...z)}});c.forEach(S=>{l.push(ns(S.Q,`fill="url(#vzk-sc)" stroke="${ga}" stroke-width="1.4" stroke-dasharray="6 3" ${Pn}`));let I="rez na stavbe "+Ce(S.x1-S.x0),z=(S.x0+S.x1)/2,Z=S.y0-a*1.3,U=[z-I.length*a*.3,Z-a*.2,z+I.length*a*.3,Z+a*.8];h.push(U),l.push(`<text x="${z.toFixed(1)}" y="${(-Z).toFixed(1)}" font-size="${(a*.8).toFixed(0)}" fill="${ga}" font-weight="600" text-anchor="middle" stroke="#fff" stroke-width="${(a*.16).toFixed(0)}" paint-order="stroke">${I}</text>`)}),s.forEach(S=>{let I=S.dim.out,z=[I.reduce((Z,U)=>Z+U[0],0)/I.length,I.reduce((Z,U)=>Z+U[1],0)/I.length];l.push(`<text x="${z[0].toFixed(1)}" y="${(-z[1]).toFixed(1)}" font-size="${a.toFixed(0)}" font-weight="600" fill="#1D2B30" text-anchor="middle" dominant-baseline="middle" stroke="${zf}" stroke-width="${(a*.3).toFixed(0)}" paint-order="stroke">${le(S.label)}</text>`)});let d=r.map(S=>S[0]),m=r.map(S=>S[1]),x=Math.min(...d),g=Math.max(...d),p=Math.min(...m),_=Math.max(...m);l.push(ya([g,p],[x,p],a*3,a,Ir)),l.push(ya([x,p],[x,_],a*3,a,Ir));let y=[o[0]-a*4,o[1]-a*2,o[2]+a*6,o[3]+a*6],v={};(i.cut||[]).forEach(S=>{v[S.label]=S});let A=[];s.forEach(S=>{let I=A.find(z=>z.label===S.label);I||A.push(I={label:S.label,kind:S.kind,b:S.b,h:S.h,grade:S.grade,L:[],LC:[],bev:[],ang:[],n:0}),I.n++,I.L.push(Math.round(S.dim.len)),S.dim.lenC!=null&&I.LC.push(Math.round(S.dim.lenC)),S.ukos.forEach(z=>I.bev.push(z.ang)),S.rez.forEach(z=>I.ang.push(z.ang))});let R=S=>{let I=/^([A-Z]*)(\d*)/.exec(S);return(I[1]==="O"?0:I[1]==="U"?1:I[1]?3:2)*1e3+(+I[2]||0)};A.sort((S,I)=>R(S.label)-R(I.label));let C=S=>[...new Set(S)],D=A.map(S=>{let I=v[S.label];return`<tr class="${I?I.ok?"":"bad":""}"><td><b>${le(S.label)}</b></td><td>${le(S.kind||"")}</td><td>${S.b||"\u2013"} \xD7 ${S.h||"\u2013"}</td><td class="r">${S.n*(e.S&&e.S.ply||1)}</td><td class="r">${C(S.L).map(z=>Ce(z)).join(" / ")}</td><td class="r">${C(S.LC).map(z=>Ce(z)).join(" / ")||"\u2013"}</td>
    <td class="ang">${C(S.ang).sort((z,Z)=>z-Z).map(z=>Ce(z,1)+"\xB0").join(", ")}</td><td class="uk">${C(S.bev).map(z=>Ce(z,1)+"\xB0").join(", ")}</td><td class="r">${I&&I.pdf?Lf(I.pdf.len)+(I.pdf.lenC?" / "+Lf(I.pdf.lenC):""):"\u2013"}</td><td class="st ${I?I.ok?"ok":"bad":""}">${I?I.ok?"\u2713":"\u2717":""}</td></tr>`}).join(""),w={};e.plates.forEach(S=>{let I=S.gauge+" "+S.type+" ("+Ce(S.w)+"\xD7"+Ce(S.l)+")";w[I]=(w[I]||0)+2});let M=e.MX?"men\xE1 pr\xFAtov z MXF":s.some(S=>S.byPdf)?"men\xE1 pr\xFAtov pod\u013Ea po\u0159ezovej sch\xE9my":"men\xE1 pr\xFAtov odhadom (bez MXF a v\xFDrobn\xE9ho v\xFDkresu)";n.innerHTML=`<div class="vzk-tr"><div class="vzk-trd"><svg class="vzk-svg" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">${l.join("")}</svg>
      <div class="vzk-hint">${le(e.mark)} \xB7 ${e.count} ks \xB7 d\u013A\u017Eka ${Ce(g-x)} \xB7 v\xFD\u0161ka ${Ce(_-p)} mm \xB7 ${le(M)} \xB7 \xFAkos = \u0161rafovan\xFD koniec (rez \u0161ikmo cez hr\xFAbku pr\xFAta)${c.length?' \xB7 <b style="color:'+ga+'">rez na stavbe</b> = pr\xFAt ide z v\xFDroby v celku, oran\u017Eov\xE1 oblas\u0165 sa vyre\u017Ee a\u017E na stavbe ('+c.map(S=>Ce(S.x1-S.x0)+" mm od "+Ce(S.x0)).join(", ")+")":""}</div></div>
    <div class="vzk-trt"><table class="vzk-tab"><thead><tr><th>Pr\xFAt</th><th>Druh</th><th>Prierez</th><th class="r">ks/v\xE4z.</th><th class="r">Celkov\xE1</th><th class="r">Stredov\xE1</th><th>Uhly rezov</th><th>\xDAkos</th><th class="r">V\xFDrobn\xFD v\xFDkres</th><th></th></tr></thead><tbody>${D}</tbody></table>
      <table class="vzk-tab"><thead><tr><th>Sty\u010Dn\xEDkov\xE9 dosky (obojstranne)</th><th class="r">ks/v\xE4z.</th></tr></thead><tbody>${Object.entries(w).map(([S,I])=>`<tr><td>${le(S)}</td><td class="r">${I}</td></tr>`).join("")||'<tr><td colspan="2">\u2013</td></tr>'}</tbody></table></div></div>`,Bf(n.querySelector("svg"),y)}function Nv(n){let t=zt.R,e=t.chk,i=zt.used||{},s=t.types.map(r=>{let o=e[r.mark],a=o.cut.length,l=o.cut.filter(c=>c.ok).length,u=o.count,h=o.cut.filter(c=>!c.ok).map(c=>`${c.label}: ${c.miss==="pdf"?"nie je v po\u0159ezovej sch\xE9me":[c.okL===!1?"d\u013A\u017Eka "+(c.our.len||[]).join("/")+" \u2194 "+(c.pdf&&c.pdf.len):"",c.okC===!1?"stredov\xE1 "+(c.our.lenC||[]).join("/")+" \u2194 "+(c.pdf&&c.pdf.lenC):"",c.okN===!1?"po\u010Det "+c.our.n*1+" \u2194 "+(c.pdf&&c.pdf.total):"",c.okS===!1?"prierez":""].filter(Boolean).join(", ")}`),f=o.pmrDiff?`projekt .pmr \u2260 v\xFDroba: ${o.pmrDiff.n!==u.plan?"v .pmr "+o.pmrDiff.n+" ks":""}${o.pmrDiff.n!==u.plan&&o.pmrDiff.max>1.5?", ":""}${o.pmrDiff.max>1.5?"tvar inak a\u017E o "+Ce(o.pmrDiff.max,0)+" mm":""}`:"";return o.mxf&&o.mxf.bad.forEach(c=>h.push(`MXF ${c.label}${c.bev?" (\xFAkos)":""}: ${Ce(c.dev,1)} mm`)),o.plates&&!o.plates.ok&&h.push("dosky: "+o.plates.rows.filter(c=>c.our!==c.pdf).map(c=>c.k.replace("|"," ")+" "+c.our+"\u2194"+c.pdf).join(", ")),`<tr class="${o.ok?"":"bad"}" data-mk="${le(r.mark)}"><td><b>${le(r.mark)}</b></td><td class="r">${u.plan}</td><td class="r">${u.pdf??"\u2013"}</td><td class="r">${u.tl??"\u2013"}</td><td class="r">${t.useMx?"pod\u013Ea MXF":o.mxf?Ce(o.mxf.max,1)+" mm":"\u2013"}</td><td class="r">${a?l+" / "+a:"\u2013"}</td>
      <td class="r">${o.plates?o.plates.ok?"\u2713":"\u2717":"\u2013"}</td><td class="r">${o.cut.length&&o.cut.every(c=>c.okA!==!1)?"\u2713":o.cut.length?"\u2717":"\u2013"}</td><td class="st ${o.ok?"ok":"bad"}">${o.ok?"\u2713":"\u2717"}</td><td class="ds">${h.map(le).join("<br>")}${f?`${h.length?"<br>":""}<span class="vzk-inf">${le(f)}</span>`:""}</td></tr>`}).join("");n.innerHTML=`<div class="vzk-chk">${t.useMx?"<p><b>V\xE4zn\xEDky s\xFA pod\u013Ea v\xFDroby (MXF)</b> \u2013 tvary, dosky a po\u010Dty presne ako sa vyrobia. Steny, pom\xFArnice a zavetrenie s\xFA z .pmr. Kde sa ulo\u017Een\xFD projekt .pmr l\xED\u0161i od v\xFDroby (neskor\u0161ie \xFApravy pred v\xFDrobou), je to uveden\xE9 sivo.</p>":""}<p>Strecha z <b>${le(i.pmr?i.pmr.rel:"")}</b> porovnan\xE1 s v\xFDrobn\xFDmi podkladmi: ${i.mxf?"<b>MXF</b> (ka\u017Ed\xFD kus v priestore \u2013 v\u0161etky vrcholy pr\xFAtov aj \xFAkosy)":"MXF nie je"}, ${i.vv?"<b>v\xFDrobn\xFD v\xFDkres</b> (po\u0159ezov\xE9 sch\xE9ma \u2013 d\u013A\u017Eky, uhly, prierezy, po\u010Dty; v\xFDkaz \u2013 sty\u010Dn\xEDkov\xE9 dosky)":"v\xFDrobn\xFD v\xFDkres nie je"}, ${i.tl?"<b>TrussList</b> (po\u010Dty)":"TrussList nie je"}.</p>
    <table class="vzk-tab"><thead><tr><th>V\xE4zn\xEDk</th><th class="r">ks p\xF4dorys</th><th class="r">ks v\xFDkres</th><th class="r">ks TrussList</th><th class="r">MXF 3D max</th><th class="r">pr\xFAty sedia</th><th class="r">dosky</th><th class="r">uhly</th><th>\u2713</th><th>rozdiely</th></tr></thead><tbody>${s}</tbody></table>
    <p class="vzk-note">Tolerancia: d\u013A\u017Eky \xB11 mm (v\xFDkres zaokr\xFAh\u013Euje na mm), uhly \xB10,25\xB0, MXF 1,5 mm.</p></div>`,n.querySelectorAll("[data-mk]").forEach(r=>r.onclick=()=>{zt.sel=r.dataset.mk,zt.view="truss",Bn()})}typeof window<"u"&&(window.__vaz={VZ:zt,SPS:gt,v3:()=>sn,load:Lr,view:n=>{zt.view=n,Bn()},select:n=>va(n,!1)});var Ov=document.getElementById("pg"),Rh=document.getElementById("vzst");window.addEventListener("lnsvz-status",n=>{Rh&&(Rh.textContent=n.detail.t,Rh.className=n.detail.bad?"bad":n.detail.t==="Ulo\u017Een\xE9"?"ok":"")});(async()=>{await Ph(),Uf(Ov);let n=new URLSearchParams(location.search).get("zk");n&&Lr(n)})();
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
