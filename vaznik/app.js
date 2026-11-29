import{a as Np,b as Up}from"./chunk-SQE76S5B.js";var mf=Np((vh,_h)=>{(function(n,t){typeof vh=="object"&&typeof _h<"u"?_h.exports=t():typeof define=="function"&&define.amd?define(t):(n=typeof globalThis<"u"?globalThis:n||self,n.polygonClipping=t())})(vh,(function(){"use strict";function n(W,b){var E={label:0,sent:function(){if(B[0]&1)throw B[1];return B[1]},trys:[],ops:[]},I,U,B,ut;return ut={next:pt(0),throw:pt(1),return:pt(2)},typeof Symbol=="function"&&(ut[Symbol.iterator]=function(){return this}),ut;function pt(at){return function(lt){return $([at,lt])}}function $(at){if(I)throw new TypeError("Generator is already executing.");for(;E;)try{if(I=1,U&&(B=at[0]&2?U.return:at[0]?U.throw||((B=U.return)&&B.call(U),0):U.next)&&!(B=B.call(U,at[1])).done)return B;switch(U=0,B&&(at=[at[0]&2,B.value]),at[0]){case 0:case 1:B=at;break;case 4:return E.label++,{value:at[1],done:!1};case 5:E.label++,U=at[1],at=[0];continue;case 7:at=E.ops.pop(),E.trys.pop();continue;default:if(B=E.trys,!(B=B.length>0&&B[B.length-1])&&(at[0]===6||at[0]===2)){E=0;continue}if(at[0]===3&&(!B||at[1]>B[0]&&at[1]<B[3])){E.label=at[1];break}if(at[0]===6&&E.label<B[1]){E.label=B[1],B=at;break}if(B&&E.label<B[2]){E.label=B[2],E.ops.push(at);break}B[2]&&E.ops.pop(),E.trys.pop();continue}at=b.call(W,E)}catch(lt){at=[6,lt],U=0}finally{I=B=0}if(at[0]&5)throw at[1];return{value:at[0]?at[1]:void 0,done:!0}}}var t=(function(){function W(b,E){this.next=null,this.key=b,this.data=E,this.left=null,this.right=null}return W})();function e(W,b){return W>b?1:W<b?-1:0}function i(W,b,E){for(var I=new t(null,null),U=I,B=I;;){var ut=E(W,b.key);if(ut<0){if(b.left===null)break;if(E(W,b.left.key)<0){var pt=b.left;if(b.left=pt.right,pt.right=b,b=pt,b.left===null)break}B.left=b,B=b,b=b.left}else if(ut>0){if(b.right===null)break;if(E(W,b.right.key)>0){var pt=b.right;if(b.right=pt.left,pt.left=b,b=pt,b.right===null)break}U.right=b,U=b,b=b.right}else break}return U.right=b.left,B.left=b.right,b.left=I.right,b.right=I.left,b}function s(W,b,E,I){var U=new t(W,b);if(E===null)return U.left=U.right=null,U;E=i(W,E,I);var B=I(W,E.key);return B<0?(U.left=E.left,U.right=E,E.left=null):B>=0&&(U.right=E.right,U.left=E,E.right=null),U}function r(W,b,E){var I=null,U=null;if(b){b=i(W,b,E);var B=E(b.key,W);B===0?(I=b.left,U=b.right):B<0?(U=b.right,b.right=null,I=b):(I=b.left,b.left=null,U=b)}return{left:I,right:U}}function o(W,b,E){return b===null?W:(W===null||(b=i(W.key,b,E),b.left=W),b)}function a(W,b,E,I,U){if(W){I(""+b+(E?"\u2514\u2500\u2500 ":"\u251C\u2500\u2500 ")+U(W)+`
`);var B=b+(E?"    ":"\u2502   ");W.left&&a(W.left,B,!1,I,U),W.right&&a(W.right,B,!0,I,U)}}var l=(function(){function W(b){b===void 0&&(b=e),this._root=null,this._size=0,this._comparator=b}return W.prototype.insert=function(b,E){return this._size++,this._root=s(b,E,this._root,this._comparator)},W.prototype.add=function(b,E){var I=new t(b,E);this._root===null&&(I.left=I.right=null,this._size++,this._root=I);var U=this._comparator,B=i(b,this._root,U),ut=U(b,B.key);return ut===0?this._root=B:(ut<0?(I.left=B.left,I.right=B,B.left=null):ut>0&&(I.right=B.right,I.left=B,B.right=null),this._size++,this._root=I),this._root},W.prototype.remove=function(b){this._root=this._remove(b,this._root,this._comparator)},W.prototype._remove=function(b,E,I){var U;if(E===null)return null;E=i(b,E,I);var B=I(b,E.key);return B===0?(E.left===null?U=E.right:(U=i(b,E.left,I),U.right=E.right),this._size--,U):E},W.prototype.pop=function(){var b=this._root;if(b){for(;b.left;)b=b.left;return this._root=i(b.key,this._root,this._comparator),this._root=this._remove(b.key,this._root,this._comparator),{key:b.key,data:b.data}}return null},W.prototype.findStatic=function(b){for(var E=this._root,I=this._comparator;E;){var U=I(b,E.key);if(U===0)return E;U<0?E=E.left:E=E.right}return null},W.prototype.find=function(b){return this._root&&(this._root=i(b,this._root,this._comparator),this._comparator(b,this._root.key)!==0)?null:this._root},W.prototype.contains=function(b){for(var E=this._root,I=this._comparator;E;){var U=I(b,E.key);if(U===0)return!0;U<0?E=E.left:E=E.right}return!1},W.prototype.forEach=function(b,E){for(var I=this._root,U=[],B=!1;!B;)I!==null?(U.push(I),I=I.left):U.length!==0?(I=U.pop(),b.call(E,I),I=I.right):B=!0;return this},W.prototype.range=function(b,E,I,U){for(var B=[],ut=this._comparator,pt=this._root,$;B.length!==0||pt;)if(pt)B.push(pt),pt=pt.left;else{if(pt=B.pop(),$=ut(pt.key,E),$>0)break;if(ut(pt.key,b)>=0&&I.call(U,pt))return this;pt=pt.right}return this},W.prototype.keys=function(){var b=[];return this.forEach(function(E){var I=E.key;return b.push(I)}),b},W.prototype.values=function(){var b=[];return this.forEach(function(E){var I=E.data;return b.push(I)}),b},W.prototype.min=function(){return this._root?this.minNode(this._root).key:null},W.prototype.max=function(){return this._root?this.maxNode(this._root).key:null},W.prototype.minNode=function(b){if(b===void 0&&(b=this._root),b)for(;b.left;)b=b.left;return b},W.prototype.maxNode=function(b){if(b===void 0&&(b=this._root),b)for(;b.right;)b=b.right;return b},W.prototype.at=function(b){for(var E=this._root,I=!1,U=0,B=[];!I;)if(E)B.push(E),E=E.left;else if(B.length>0){if(E=B.pop(),U===b)return E;U++,E=E.right}else I=!0;return null},W.prototype.next=function(b){var E=this._root,I=null;if(b.right){for(I=b.right;I.left;)I=I.left;return I}for(var U=this._comparator;E;){var B=U(b.key,E.key);if(B===0)break;B<0?(I=E,E=E.left):E=E.right}return I},W.prototype.prev=function(b){var E=this._root,I=null;if(b.left!==null){for(I=b.left;I.right;)I=I.right;return I}for(var U=this._comparator;E;){var B=U(b.key,E.key);if(B===0)break;B<0?E=E.left:(I=E,E=E.right)}return I},W.prototype.clear=function(){return this._root=null,this._size=0,this},W.prototype.toList=function(){return d(this._root)},W.prototype.load=function(b,E,I){E===void 0&&(E=[]),I===void 0&&(I=!1);var U=b.length,B=this._comparator;if(I&&m(b,E,0,U-1,B),this._root===null)this._root=u(b,E,0,U),this._size=U;else{var ut=f(this.toList(),c(b,E),B);U=this._size+U,this._root=h({head:ut},0,U)}return this},W.prototype.isEmpty=function(){return this._root===null},Object.defineProperty(W.prototype,"size",{get:function(){return this._size},enumerable:!0,configurable:!0}),Object.defineProperty(W.prototype,"root",{get:function(){return this._root},enumerable:!0,configurable:!0}),W.prototype.toString=function(b){b===void 0&&(b=function(I){return String(I.key)});var E=[];return a(this._root,"",!0,function(I){return E.push(I)},b),E.join("")},W.prototype.update=function(b,E,I){var U=this._comparator,B=r(b,this._root,U),ut=B.left,pt=B.right;U(b,E)<0?pt=s(E,I,pt,U):ut=s(E,I,ut,U),this._root=o(ut,pt,U)},W.prototype.split=function(b){return r(b,this._root,this._comparator)},W.prototype[Symbol.iterator]=function(){var b,E,I;return n(this,function(U){switch(U.label){case 0:b=this._root,E=[],I=!1,U.label=1;case 1:return I?[3,6]:b===null?[3,2]:(E.push(b),b=b.left,[3,5]);case 2:return E.length===0?[3,4]:(b=E.pop(),[4,b]);case 3:return U.sent(),b=b.right,[3,5];case 4:I=!0,U.label=5;case 5:return[3,1];case 6:return[2]}})},W})();function u(W,b,E,I){var U=I-E;if(U>0){var B=E+Math.floor(U/2),ut=W[B],pt=b[B],$=new t(ut,pt);return $.left=u(W,b,E,B),$.right=u(W,b,B+1,I),$}return null}function c(W,b){for(var E=new t(null,null),I=E,U=0;U<W.length;U++)I=I.next=new t(W[U],b[U]);return I.next=null,E.next}function d(W){for(var b=W,E=[],I=!1,U=new t(null,null),B=U;!I;)b?(E.push(b),b=b.left):E.length>0?(b=B=B.next=E.pop(),b=b.right):I=!0;return B.next=null,U.next}function h(W,b,E){var I=E-b;if(I>0){var U=b+Math.floor(I/2),B=h(W,b,U),ut=W.head;return ut.left=B,W.head=W.head.next,ut.right=h(W,U+1,E),ut}return null}function f(W,b,E){for(var I=new t(null,null),U=I,B=W,ut=b;B!==null&&ut!==null;)E(B.key,ut.key)<0?(U.next=B,B=B.next):(U.next=ut,ut=ut.next),U=U.next;return B!==null?U.next=B:ut!==null&&(U.next=ut),I.next}function m(W,b,E,I,U){if(!(E>=I)){for(var B=W[E+I>>1],ut=E-1,pt=I+1;;){do ut++;while(U(W[ut],B)<0);do pt--;while(U(W[pt],B)>0);if(ut>=pt)break;var $=W[ut];W[ut]=W[pt],W[pt]=$,$=b[ut],b[ut]=b[pt],b[pt]=$}m(W,b,E,pt,U),m(W,b,pt+1,I,U)}}let x=(W,b)=>W.ll.x<=b.x&&b.x<=W.ur.x&&W.ll.y<=b.y&&b.y<=W.ur.y,g=(W,b)=>{if(b.ur.x<W.ll.x||W.ur.x<b.ll.x||b.ur.y<W.ll.y||W.ur.y<b.ll.y)return null;let E=W.ll.x<b.ll.x?b.ll.x:W.ll.x,I=W.ur.x<b.ur.x?W.ur.x:b.ur.x,U=W.ll.y<b.ll.y?b.ll.y:W.ll.y,B=W.ur.y<b.ur.y?W.ur.y:b.ur.y;return{ll:{x:E,y:U},ur:{x:I,y:B}}},p=Number.EPSILON;p===void 0&&(p=Math.pow(2,-52));let _=p*p,v=(W,b)=>{if(-p<W&&W<p&&-p<b&&b<p)return 0;let E=W-b;return E*E<_*W*b?0:W<b?-1:1};class y{constructor(){this.reset()}reset(){this.xRounder=new S,this.yRounder=new S}round(b,E){return{x:this.xRounder.round(b),y:this.yRounder.round(E)}}}class S{constructor(){this.tree=new l,this.round(0)}round(b){let E=this.tree.add(b),I=this.tree.prev(E);if(I!==null&&v(E.key,I.key)===0)return this.tree.remove(b),I.key;let U=this.tree.next(E);return U!==null&&v(E.key,U.key)===0?(this.tree.remove(b),U.key):b}}let T=new y,k=11102230246251565e-32,D=134217729,w=(3+8*k)*k;function M(W,b,E,I,U){let B,ut,pt,$,at=b[0],lt=I[0],q=0,mt=0;lt>at==lt>-at?(B=at,at=b[++q]):(B=lt,lt=I[++mt]);let _t=0;if(q<W&&mt<E)for(lt>at==lt>-at?(ut=at+B,pt=B-(ut-at),at=b[++q]):(ut=lt+B,pt=B-(ut-lt),lt=I[++mt]),B=ut,pt!==0&&(U[_t++]=pt);q<W&&mt<E;)lt>at==lt>-at?(ut=B+at,$=ut-B,pt=B-(ut-$)+(at-$),at=b[++q]):(ut=B+lt,$=ut-B,pt=B-(ut-$)+(lt-$),lt=I[++mt]),B=ut,pt!==0&&(U[_t++]=pt);for(;q<W;)ut=B+at,$=ut-B,pt=B-(ut-$)+(at-$),at=b[++q],B=ut,pt!==0&&(U[_t++]=pt);for(;mt<E;)ut=B+lt,$=ut-B,pt=B-(ut-$)+(lt-$),lt=I[++mt],B=ut,pt!==0&&(U[_t++]=pt);return(B!==0||_t===0)&&(U[_t++]=B),_t}function O(W,b){let E=b[0];for(let I=1;I<W;I++)E+=b[I];return E}function R(W){return new Float64Array(W)}let L=(3+16*k)*k,X=(2+12*k)*k,N=(9+64*k)*k*k,A=R(4),V=R(8),j=R(12),Q=R(16),rt=R(4);function ot(W,b,E,I,U,B,ut){let pt,$,at,lt,q,mt,_t,zt,Ft,Xt,Bt,ne,ye,Ae,Le,we,qe,Oe,cn=W-U,Je=E-U,hn=b-B,Qe=I-B;Ae=cn*Qe,mt=D*cn,_t=mt-(mt-cn),zt=cn-_t,mt=D*Qe,Ft=mt-(mt-Qe),Xt=Qe-Ft,Le=zt*Xt-(Ae-_t*Ft-zt*Ft-_t*Xt),we=hn*Je,mt=D*hn,_t=mt-(mt-hn),zt=hn-_t,mt=D*Je,Ft=mt-(mt-Je),Xt=Je-Ft,qe=zt*Xt-(we-_t*Ft-zt*Ft-_t*Xt),Bt=Le-qe,q=Le-Bt,A[0]=Le-(Bt+q)+(q-qe),ne=Ae+Bt,q=ne-Ae,ye=Ae-(ne-q)+(Bt-q),Bt=ye-we,q=ye-Bt,A[1]=ye-(Bt+q)+(q-we),Oe=ne+Bt,q=Oe-ne,A[2]=ne-(Oe-q)+(Bt-q),A[3]=Oe;let vn=O(4,A),mi=X*ut;if(vn>=mi||-vn>=mi||(q=W-cn,pt=W-(cn+q)+(q-U),q=E-Je,at=E-(Je+q)+(q-U),q=b-hn,$=b-(hn+q)+(q-B),q=I-Qe,lt=I-(Qe+q)+(q-B),pt===0&&$===0&&at===0&&lt===0)||(mi=N*ut+w*Math.abs(vn),vn+=cn*lt+Qe*pt-(hn*at+Je*$),vn>=mi||-vn>=mi))return vn;Ae=pt*Qe,mt=D*pt,_t=mt-(mt-pt),zt=pt-_t,mt=D*Qe,Ft=mt-(mt-Qe),Xt=Qe-Ft,Le=zt*Xt-(Ae-_t*Ft-zt*Ft-_t*Xt),we=$*Je,mt=D*$,_t=mt-(mt-$),zt=$-_t,mt=D*Je,Ft=mt-(mt-Je),Xt=Je-Ft,qe=zt*Xt-(we-_t*Ft-zt*Ft-_t*Xt),Bt=Le-qe,q=Le-Bt,rt[0]=Le-(Bt+q)+(q-qe),ne=Ae+Bt,q=ne-Ae,ye=Ae-(ne-q)+(Bt-q),Bt=ye-we,q=ye-Bt,rt[1]=ye-(Bt+q)+(q-we),Oe=ne+Bt,q=Oe-ne,rt[2]=ne-(Oe-q)+(Bt-q),rt[3]=Oe;let Ga=M(4,A,4,rt,V);Ae=cn*lt,mt=D*cn,_t=mt-(mt-cn),zt=cn-_t,mt=D*lt,Ft=mt-(mt-lt),Xt=lt-Ft,Le=zt*Xt-(Ae-_t*Ft-zt*Ft-_t*Xt),we=hn*at,mt=D*hn,_t=mt-(mt-hn),zt=hn-_t,mt=D*at,Ft=mt-(mt-at),Xt=at-Ft,qe=zt*Xt-(we-_t*Ft-zt*Ft-_t*Xt),Bt=Le-qe,q=Le-Bt,rt[0]=Le-(Bt+q)+(q-qe),ne=Ae+Bt,q=ne-Ae,ye=Ae-(ne-q)+(Bt-q),Bt=ye-we,q=ye-Bt,rt[1]=ye-(Bt+q)+(q-we),Oe=ne+Bt,q=Oe-ne,rt[2]=ne-(Oe-q)+(Bt-q),rt[3]=Oe;let $a=M(Ga,V,4,rt,j);Ae=pt*lt,mt=D*pt,_t=mt-(mt-pt),zt=pt-_t,mt=D*lt,Ft=mt-(mt-lt),Xt=lt-Ft,Le=zt*Xt-(Ae-_t*Ft-zt*Ft-_t*Xt),we=$*at,mt=D*$,_t=mt-(mt-$),zt=$-_t,mt=D*at,Ft=mt-(mt-at),Xt=at-Ft,qe=zt*Xt-(we-_t*Ft-zt*Ft-_t*Xt),Bt=Le-qe,q=Le-Bt,rt[0]=Le-(Bt+q)+(q-qe),ne=Ae+Bt,q=ne-Ae,ye=Ae-(ne-q)+(Bt-q),Bt=ye-we,q=ye-Bt,rt[1]=ye-(Bt+q)+(q-we),Oe=ne+Bt,q=Oe-ne,rt[2]=ne-(Oe-q)+(Bt-q),rt[3]=Oe;let Wa=M($a,j,4,rt,Q);return Q[Wa-1]}function nt(W,b,E,I,U,B){let ut=(b-B)*(E-U),pt=(W-U)*(I-B),$=ut-pt,at=Math.abs(ut+pt);return Math.abs($)>=L*at?$:-ot(W,b,E,I,U,B,at)}let yt=(W,b)=>W.x*b.y-W.y*b.x,st=(W,b)=>W.x*b.x+W.y*b.y,Et=(W,b,E)=>{let I=nt(W.x,W.y,b.x,b.y,E.x,E.y);return I>0?-1:I<0?1:0},Z=W=>Math.sqrt(st(W,W)),J=(W,b,E)=>{let I={x:b.x-W.x,y:b.y-W.y},U={x:E.x-W.x,y:E.y-W.y};return yt(U,I)/Z(U)/Z(I)},dt=(W,b,E)=>{let I={x:b.x-W.x,y:b.y-W.y},U={x:E.x-W.x,y:E.y-W.y};return st(U,I)/Z(U)/Z(I)},H=(W,b,E)=>b.y===0?null:{x:W.x+b.x/b.y*(E-W.y),y:E},Y=(W,b,E)=>b.x===0?null:{x:E,y:W.y+b.y/b.x*(E-W.x)},et=(W,b,E,I)=>{if(b.x===0)return Y(E,I,W.x);if(I.x===0)return Y(W,b,E.x);if(b.y===0)return H(E,I,W.y);if(I.y===0)return H(W,b,E.y);let U=yt(b,I);if(U==0)return null;let B={x:E.x-W.x,y:E.y-W.y},ut=yt(B,b)/U,pt=yt(B,I)/U,$=W.x+pt*b.x,at=E.x+ut*I.x,lt=W.y+pt*b.y,q=E.y+ut*I.y,mt=($+at)/2,_t=(lt+q)/2;return{x:mt,y:_t}};class P{static compare(b,E){let I=P.comparePoints(b.point,E.point);return I!==0?I:(b.point!==E.point&&b.link(E),b.isLeft!==E.isLeft?b.isLeft?1:-1:C.compare(b.segment,E.segment))}static comparePoints(b,E){return b.x<E.x?-1:b.x>E.x?1:b.y<E.y?-1:b.y>E.y?1:0}constructor(b,E){b.events===void 0?b.events=[this]:b.events.push(this),this.point=b,this.isLeft=E}link(b){if(b.point===this.point)throw new Error("Tried to link already linked events");let E=b.point.events;for(let I=0,U=E.length;I<U;I++){let B=E[I];this.point.events.push(B),B.point=this.point}this.checkForConsuming()}checkForConsuming(){let b=this.point.events.length;for(let E=0;E<b;E++){let I=this.point.events[E];if(I.segment.consumedBy===void 0)for(let U=E+1;U<b;U++){let B=this.point.events[U];B.consumedBy===void 0&&I.otherSE.point.events===B.otherSE.point.events&&I.segment.consume(B.segment)}}}getAvailableLinkedEvents(){let b=[];for(let E=0,I=this.point.events.length;E<I;E++){let U=this.point.events[E];U!==this&&!U.segment.ringOut&&U.segment.isInResult()&&b.push(U)}return b}getLeftmostComparator(b){let E=new Map,I=U=>{let B=U.otherSE;E.set(U,{sine:J(this.point,b.point,B.point),cosine:dt(this.point,b.point,B.point)})};return(U,B)=>{E.has(U)||I(U),E.has(B)||I(B);let{sine:ut,cosine:pt}=E.get(U),{sine:$,cosine:at}=E.get(B);return ut>=0&&$>=0?pt<at?1:pt>at?-1:0:ut<0&&$<0?pt<at?-1:pt>at?1:0:$<ut?-1:$>ut?1:0}}}let K=0;class C{static compare(b,E){let I=b.leftSE.point.x,U=E.leftSE.point.x,B=b.rightSE.point.x,ut=E.rightSE.point.x;if(ut<I)return 1;if(B<U)return-1;let pt=b.leftSE.point.y,$=E.leftSE.point.y,at=b.rightSE.point.y,lt=E.rightSE.point.y;if(I<U){if($<pt&&$<at)return 1;if($>pt&&$>at)return-1;let q=b.comparePoint(E.leftSE.point);if(q<0)return 1;if(q>0)return-1;let mt=E.comparePoint(b.rightSE.point);return mt!==0?mt:-1}if(I>U){if(pt<$&&pt<lt)return-1;if(pt>$&&pt>lt)return 1;let q=E.comparePoint(b.leftSE.point);if(q!==0)return q;let mt=b.comparePoint(E.rightSE.point);return mt<0?1:mt>0?-1:1}if(pt<$)return-1;if(pt>$)return 1;if(B<ut){let q=E.comparePoint(b.rightSE.point);if(q!==0)return q}if(B>ut){let q=b.comparePoint(E.rightSE.point);if(q<0)return 1;if(q>0)return-1}if(B!==ut){let q=at-pt,mt=B-I,_t=lt-$,zt=ut-U;if(q>mt&&_t<zt)return 1;if(q<mt&&_t>zt)return-1}return B>ut?1:B<ut||at<lt?-1:at>lt?1:b.id<E.id?-1:b.id>E.id?1:0}constructor(b,E,I,U){this.id=++K,this.leftSE=b,b.segment=this,b.otherSE=E,this.rightSE=E,E.segment=this,E.otherSE=b,this.rings=I,this.windings=U}static fromRing(b,E,I){let U,B,ut,pt=P.comparePoints(b,E);if(pt<0)U=b,B=E,ut=1;else if(pt>0)U=E,B=b,ut=-1;else throw new Error(`Tried to create degenerate segment at [${b.x}, ${b.y}]`);let $=new P(U,!0),at=new P(B,!1);return new C($,at,[I],[ut])}replaceRightSE(b){this.rightSE=b,this.rightSE.segment=this,this.rightSE.otherSE=this.leftSE,this.leftSE.otherSE=this.rightSE}bbox(){let b=this.leftSE.point.y,E=this.rightSE.point.y;return{ll:{x:this.leftSE.point.x,y:b<E?b:E},ur:{x:this.rightSE.point.x,y:b>E?b:E}}}vector(){return{x:this.rightSE.point.x-this.leftSE.point.x,y:this.rightSE.point.y-this.leftSE.point.y}}isAnEndpoint(b){return b.x===this.leftSE.point.x&&b.y===this.leftSE.point.y||b.x===this.rightSE.point.x&&b.y===this.rightSE.point.y}comparePoint(b){if(this.isAnEndpoint(b))return 0;let E=this.leftSE.point,I=this.rightSE.point,U=this.vector();if(E.x===I.x)return b.x===E.x?0:b.x<E.x?1:-1;let B=(b.y-E.y)/U.y,ut=E.x+B*U.x;if(b.x===ut)return 0;let pt=(b.x-E.x)/U.x,$=E.y+pt*U.y;return b.y===$?0:b.y<$?-1:1}getIntersection(b){let E=this.bbox(),I=b.bbox(),U=g(E,I);if(U===null)return null;let B=this.leftSE.point,ut=this.rightSE.point,pt=b.leftSE.point,$=b.rightSE.point,at=x(E,pt)&&this.comparePoint(pt)===0,lt=x(I,B)&&b.comparePoint(B)===0,q=x(E,$)&&this.comparePoint($)===0,mt=x(I,ut)&&b.comparePoint(ut)===0;if(lt&&at)return mt&&!q?ut:!mt&&q?$:null;if(lt)return q&&B.x===$.x&&B.y===$.y?null:B;if(at)return mt&&ut.x===pt.x&&ut.y===pt.y?null:pt;if(mt&&q)return null;if(mt)return ut;if(q)return $;let _t=et(B,this.vector(),pt,b.vector());return _t===null||!x(U,_t)?null:T.round(_t.x,_t.y)}split(b){let E=[],I=b.events!==void 0,U=new P(b,!0),B=new P(b,!1),ut=this.rightSE;this.replaceRightSE(B),E.push(B),E.push(U);let pt=new C(U,ut,this.rings.slice(),this.windings.slice());return P.comparePoints(pt.leftSE.point,pt.rightSE.point)>0&&pt.swapEvents(),P.comparePoints(this.leftSE.point,this.rightSE.point)>0&&this.swapEvents(),I&&(U.checkForConsuming(),B.checkForConsuming()),E}swapEvents(){let b=this.rightSE;this.rightSE=this.leftSE,this.leftSE=b,this.leftSE.isLeft=!0,this.rightSE.isLeft=!1;for(let E=0,I=this.windings.length;E<I;E++)this.windings[E]*=-1}consume(b){let E=this,I=b;for(;E.consumedBy;)E=E.consumedBy;for(;I.consumedBy;)I=I.consumedBy;let U=C.compare(E,I);if(U!==0){if(U>0){let B=E;E=I,I=B}if(E.prev===I){let B=E;E=I,I=B}for(let B=0,ut=I.rings.length;B<ut;B++){let pt=I.rings[B],$=I.windings[B],at=E.rings.indexOf(pt);at===-1?(E.rings.push(pt),E.windings.push($)):E.windings[at]+=$}I.rings=null,I.windings=null,I.consumedBy=E,I.leftSE.consumedBy=E.leftSE,I.rightSE.consumedBy=E.rightSE}}prevInResult(){return this._prevInResult!==void 0?this._prevInResult:(this.prev?this.prev.isInResult()?this._prevInResult=this.prev:this._prevInResult=this.prev.prevInResult():this._prevInResult=null,this._prevInResult)}beforeState(){if(this._beforeState!==void 0)return this._beforeState;if(!this.prev)this._beforeState={rings:[],windings:[],multiPolys:[]};else{let b=this.prev.consumedBy||this.prev;this._beforeState=b.afterState()}return this._beforeState}afterState(){if(this._afterState!==void 0)return this._afterState;let b=this.beforeState();this._afterState={rings:b.rings.slice(0),windings:b.windings.slice(0),multiPolys:[]};let E=this._afterState.rings,I=this._afterState.windings,U=this._afterState.multiPolys;for(let pt=0,$=this.rings.length;pt<$;pt++){let at=this.rings[pt],lt=this.windings[pt],q=E.indexOf(at);q===-1?(E.push(at),I.push(lt)):I[q]+=lt}let B=[],ut=[];for(let pt=0,$=E.length;pt<$;pt++){if(I[pt]===0)continue;let at=E[pt],lt=at.poly;if(ut.indexOf(lt)===-1)if(at.isExterior)B.push(lt);else{ut.indexOf(lt)===-1&&ut.push(lt);let q=B.indexOf(at.poly);q!==-1&&B.splice(q,1)}}for(let pt=0,$=B.length;pt<$;pt++){let at=B[pt].multiPoly;U.indexOf(at)===-1&&U.push(at)}return this._afterState}isInResult(){if(this.consumedBy)return!1;if(this._isInResult!==void 0)return this._isInResult;let b=this.beforeState().multiPolys,E=this.afterState().multiPolys;switch(At.type){case"union":{let I=b.length===0,U=E.length===0;this._isInResult=I!==U;break}case"intersection":{let I,U;b.length<E.length?(I=b.length,U=E.length):(I=E.length,U=b.length),this._isInResult=U===At.numMultiPolys&&I<U;break}case"xor":{let I=Math.abs(b.length-E.length);this._isInResult=I%2===1;break}case"difference":{let I=U=>U.length===1&&U[0].isSubject;this._isInResult=I(b)!==I(E);break}default:throw new Error(`Unrecognized operation type found ${At.type}`)}return this._isInResult}}class tt{constructor(b,E,I){if(!Array.isArray(b)||b.length===0)throw new Error("Input geometry is not a valid Polygon or MultiPolygon");if(this.poly=E,this.isExterior=I,this.segments=[],typeof b[0][0]!="number"||typeof b[0][1]!="number")throw new Error("Input geometry is not a valid Polygon or MultiPolygon");let U=T.round(b[0][0],b[0][1]);this.bbox={ll:{x:U.x,y:U.y},ur:{x:U.x,y:U.y}};let B=U;for(let ut=1,pt=b.length;ut<pt;ut++){if(typeof b[ut][0]!="number"||typeof b[ut][1]!="number")throw new Error("Input geometry is not a valid Polygon or MultiPolygon");let $=T.round(b[ut][0],b[ut][1]);$.x===B.x&&$.y===B.y||(this.segments.push(C.fromRing(B,$,this)),$.x<this.bbox.ll.x&&(this.bbox.ll.x=$.x),$.y<this.bbox.ll.y&&(this.bbox.ll.y=$.y),$.x>this.bbox.ur.x&&(this.bbox.ur.x=$.x),$.y>this.bbox.ur.y&&(this.bbox.ur.y=$.y),B=$)}(U.x!==B.x||U.y!==B.y)&&this.segments.push(C.fromRing(B,U,this))}getSweepEvents(){let b=[];for(let E=0,I=this.segments.length;E<I;E++){let U=this.segments[E];b.push(U.leftSE),b.push(U.rightSE)}return b}}class ht{constructor(b,E){if(!Array.isArray(b))throw new Error("Input geometry is not a valid Polygon or MultiPolygon");this.exteriorRing=new tt(b[0],this,!0),this.bbox={ll:{x:this.exteriorRing.bbox.ll.x,y:this.exteriorRing.bbox.ll.y},ur:{x:this.exteriorRing.bbox.ur.x,y:this.exteriorRing.bbox.ur.y}},this.interiorRings=[];for(let I=1,U=b.length;I<U;I++){let B=new tt(b[I],this,!1);B.bbox.ll.x<this.bbox.ll.x&&(this.bbox.ll.x=B.bbox.ll.x),B.bbox.ll.y<this.bbox.ll.y&&(this.bbox.ll.y=B.bbox.ll.y),B.bbox.ur.x>this.bbox.ur.x&&(this.bbox.ur.x=B.bbox.ur.x),B.bbox.ur.y>this.bbox.ur.y&&(this.bbox.ur.y=B.bbox.ur.y),this.interiorRings.push(B)}this.multiPoly=E}getSweepEvents(){let b=this.exteriorRing.getSweepEvents();for(let E=0,I=this.interiorRings.length;E<I;E++){let U=this.interiorRings[E].getSweepEvents();for(let B=0,ut=U.length;B<ut;B++)b.push(U[B])}return b}}class Mt{constructor(b,E){if(!Array.isArray(b))throw new Error("Input geometry is not a valid Polygon or MultiPolygon");try{typeof b[0][0][0]=="number"&&(b=[b])}catch{}this.polys=[],this.bbox={ll:{x:Number.POSITIVE_INFINITY,y:Number.POSITIVE_INFINITY},ur:{x:Number.NEGATIVE_INFINITY,y:Number.NEGATIVE_INFINITY}};for(let I=0,U=b.length;I<U;I++){let B=new ht(b[I],this);B.bbox.ll.x<this.bbox.ll.x&&(this.bbox.ll.x=B.bbox.ll.x),B.bbox.ll.y<this.bbox.ll.y&&(this.bbox.ll.y=B.bbox.ll.y),B.bbox.ur.x>this.bbox.ur.x&&(this.bbox.ur.x=B.bbox.ur.x),B.bbox.ur.y>this.bbox.ur.y&&(this.bbox.ur.y=B.bbox.ur.y),this.polys.push(B)}this.isSubject=E}getSweepEvents(){let b=[];for(let E=0,I=this.polys.length;E<I;E++){let U=this.polys[E].getSweepEvents();for(let B=0,ut=U.length;B<ut;B++)b.push(U[B])}return b}}class vt{static factory(b){let E=[];for(let I=0,U=b.length;I<U;I++){let B=b[I];if(!B.isInResult()||B.ringOut)continue;let ut=null,pt=B.leftSE,$=B.rightSE,at=[pt],lt=pt.point,q=[];for(;ut=pt,pt=$,at.push(pt),pt.point!==lt;)for(;;){let mt=pt.getAvailableLinkedEvents();if(mt.length===0){let Ft=at[0].point,Xt=at[at.length-1].point;throw new Error(`Unable to complete output ring starting at [${Ft.x}, ${Ft.y}]. Last matching segment found ends at [${Xt.x}, ${Xt.y}].`)}if(mt.length===1){$=mt[0].otherSE;break}let _t=null;for(let Ft=0,Xt=q.length;Ft<Xt;Ft++)if(q[Ft].point===pt.point){_t=Ft;break}if(_t!==null){let Ft=q.splice(_t)[0],Xt=at.splice(Ft.index);Xt.unshift(Xt[0].otherSE),E.push(new vt(Xt.reverse()));continue}q.push({index:at.length,point:pt.point});let zt=pt.getLeftmostComparator(ut);$=mt.sort(zt)[0].otherSE;break}E.push(new vt(at))}return E}constructor(b){this.events=b;for(let E=0,I=b.length;E<I;E++)b[E].segment.ringOut=this;this.poly=null}getGeom(){let b=this.events[0].point,E=[b];for(let at=1,lt=this.events.length-1;at<lt;at++){let q=this.events[at].point,mt=this.events[at+1].point;Et(q,b,mt)!==0&&(E.push(q),b=q)}if(E.length===1)return null;let I=E[0],U=E[1];Et(I,b,U)===0&&E.shift(),E.push(E[0]);let B=this.isExteriorRing()?1:-1,ut=this.isExteriorRing()?0:E.length-1,pt=this.isExteriorRing()?E.length:-1,$=[];for(let at=ut;at!=pt;at+=B)$.push([E[at].x,E[at].y]);return $}isExteriorRing(){if(this._isExteriorRing===void 0){let b=this.enclosingRing();this._isExteriorRing=b?!b.isExteriorRing():!0}return this._isExteriorRing}enclosingRing(){return this._enclosingRing===void 0&&(this._enclosingRing=this._calcEnclosingRing()),this._enclosingRing}_calcEnclosingRing(){let b=this.events[0];for(let U=1,B=this.events.length;U<B;U++){let ut=this.events[U];P.compare(b,ut)>0&&(b=ut)}let E=b.segment.prevInResult(),I=E?E.prevInResult():null;for(;;){if(!E)return null;if(!I)return E.ringOut;if(I.ringOut!==E.ringOut)return I.ringOut.enclosingRing()!==E.ringOut?E.ringOut:E.ringOut.enclosingRing();E=I.prevInResult(),I=E?E.prevInResult():null}}}class Tt{constructor(b){this.exteriorRing=b,b.poly=this,this.interiorRings=[]}addInterior(b){this.interiorRings.push(b),b.poly=this}getGeom(){let b=[this.exteriorRing.getGeom()];if(b[0]===null)return null;for(let E=0,I=this.interiorRings.length;E<I;E++){let U=this.interiorRings[E].getGeom();U!==null&&b.push(U)}return b}}class Ct{constructor(b){this.rings=b,this.polys=this._composePolys(b)}getGeom(){let b=[];for(let E=0,I=this.polys.length;E<I;E++){let U=this.polys[E].getGeom();U!==null&&b.push(U)}return b}_composePolys(b){let E=[];for(let I=0,U=b.length;I<U;I++){let B=b[I];if(!B.poly)if(B.isExteriorRing())E.push(new Tt(B));else{let ut=B.enclosingRing();ut.poly||E.push(new Tt(ut)),ut.poly.addInterior(B)}}return E}}class G{constructor(b){let E=arguments.length>1&&arguments[1]!==void 0?arguments[1]:C.compare;this.queue=b,this.tree=new l(E),this.segments=[]}process(b){let E=b.segment,I=[];if(b.consumedBy)return b.isLeft?this.queue.remove(b.otherSE):this.tree.remove(E),I;let U=b.isLeft?this.tree.add(E):this.tree.find(E);if(!U)throw new Error(`Unable to find segment #${E.id} [${E.leftSE.point.x}, ${E.leftSE.point.y}] -> [${E.rightSE.point.x}, ${E.rightSE.point.y}] in SweepLine tree.`);let B=U,ut=U,pt,$;for(;pt===void 0;)B=this.tree.prev(B),B===null?pt=null:B.key.consumedBy===void 0&&(pt=B.key);for(;$===void 0;)ut=this.tree.next(ut),ut===null?$=null:ut.key.consumedBy===void 0&&($=ut.key);if(b.isLeft){let at=null;if(pt){let q=pt.getIntersection(E);if(q!==null&&(E.isAnEndpoint(q)||(at=q),!pt.isAnEndpoint(q))){let mt=this._splitSafely(pt,q);for(let _t=0,zt=mt.length;_t<zt;_t++)I.push(mt[_t])}}let lt=null;if($){let q=$.getIntersection(E);if(q!==null&&(E.isAnEndpoint(q)||(lt=q),!$.isAnEndpoint(q))){let mt=this._splitSafely($,q);for(let _t=0,zt=mt.length;_t<zt;_t++)I.push(mt[_t])}}if(at!==null||lt!==null){let q=null;at===null?q=lt:lt===null?q=at:q=P.comparePoints(at,lt)<=0?at:lt,this.queue.remove(E.rightSE),I.push(E.rightSE);let mt=E.split(q);for(let _t=0,zt=mt.length;_t<zt;_t++)I.push(mt[_t])}I.length>0?(this.tree.remove(E),I.push(b)):(this.segments.push(E),E.prev=pt)}else{if(pt&&$){let at=pt.getIntersection($);if(at!==null){if(!pt.isAnEndpoint(at)){let lt=this._splitSafely(pt,at);for(let q=0,mt=lt.length;q<mt;q++)I.push(lt[q])}if(!$.isAnEndpoint(at)){let lt=this._splitSafely($,at);for(let q=0,mt=lt.length;q<mt;q++)I.push(lt[q])}}}this.tree.remove(E)}return I}_splitSafely(b,E){this.tree.remove(b);let I=b.rightSE;this.queue.remove(I);let U=b.split(E);return U.push(I),b.consumedBy===void 0&&this.tree.add(b),U}}let z=typeof process<"u"&&process.env.POLYGON_CLIPPING_MAX_QUEUE_SIZE||1e6,ft=typeof process<"u"&&process.env.POLYGON_CLIPPING_MAX_SWEEPLINE_SEGMENTS||1e6;class bt{run(b,E,I){At.type=b,T.reset();let U=[new Mt(E,!0)];for(let q=0,mt=I.length;q<mt;q++)U.push(new Mt(I[q],!1));if(At.numMultiPolys=U.length,At.type==="difference"){let q=U[0],mt=1;for(;mt<U.length;)g(U[mt].bbox,q.bbox)!==null?mt++:U.splice(mt,1)}if(At.type==="intersection")for(let q=0,mt=U.length;q<mt;q++){let _t=U[q];for(let zt=q+1,Ft=U.length;zt<Ft;zt++)if(g(_t.bbox,U[zt].bbox)===null)return[]}let B=new l(P.compare);for(let q=0,mt=U.length;q<mt;q++){let _t=U[q].getSweepEvents();for(let zt=0,Ft=_t.length;zt<Ft;zt++)if(B.insert(_t[zt]),B.size>z)throw new Error("Infinite loop when putting segment endpoints in a priority queue (queue size too big).")}let ut=new G(B),pt=B.size,$=B.pop();for(;$;){let q=$.key;if(B.size===pt){let _t=q.segment;throw new Error(`Unable to pop() ${q.isLeft?"left":"right"} SweepEvent [${q.point.x}, ${q.point.y}] from segment #${_t.id} [${_t.leftSE.point.x}, ${_t.leftSE.point.y}] -> [${_t.rightSE.point.x}, ${_t.rightSE.point.y}] from queue.`)}if(B.size>z)throw new Error("Infinite loop when passing sweep line over endpoints (queue size too big).");if(ut.segments.length>ft)throw new Error("Infinite loop when passing sweep line over endpoints (too many sweep line segments).");let mt=ut.process(q);for(let _t=0,zt=mt.length;_t<zt;_t++){let Ft=mt[_t];Ft.consumedBy===void 0&&B.insert(Ft)}pt=B.size,$=B.pop()}T.reset();let at=vt.factory(ut.segments);return new Ct(at).getGeom()}}let At=new bt;var Yt={union:function(W){for(var b=arguments.length,E=new Array(b>1?b-1:0),I=1;I<b;I++)E[I-1]=arguments[I];return At.run("union",W,E)},intersection:function(W){for(var b=arguments.length,E=new Array(b>1?b-1:0),I=1;I<b;I++)E[I-1]=arguments[I];return At.run("intersection",W,E)},xor:function(W){for(var b=arguments.length,E=new Array(b>1?b-1:0),I=1;I<b;I++)E[I-1]=arguments[I];return At.run("xor",W,E)},difference:function(W){for(var b=arguments.length,E=new Array(b>1?b-1:0),I=1;I<b;I++)E[I-1]=arguments[I];return At.run("difference",W,E)}};return Yt}))});var Xa=(n,t)=>{try{return n.getItem(t)||""}catch{return""}},Fp=Xa(localStorage,"lns_api")||"https://lnstatik-api.lnstatika.workers.dev/api";function Bp(n=!0){let t=n?{"Content-Type":"application/json"}:{},e=Xa(sessionStorage,"lns_tok"),i=Xa(sessionStorage,"lns_viewas");return e&&(t.Authorization="Bearer "+e),i&&(t["X-View-As"]=i),t}async function cr(n,t={}){let e;try{e=await fetch(Fp+n,Object.assign({headers:Bp(!!t.body)},t))}catch{throw new Error("server Tectumu je nedostupn\xFD \u2013 skontroluj pripojenie")}if(e.status===401)try{parent.postMessage({type:"lnsvaz-auth"},"*")}catch{}return e}var no={},su=0;async function ru(){try{let n=await cr("/vaz/kniznica");n.ok&&(no=await n.json()||{})}catch(n){console.warn(n)}return no}var io=()=>no;function Ni(){clearTimeout(su),su=setTimeout(async()=>{try{let n=await cr("/vaz/kniznica",{method:"PUT",body:JSON.stringify(no)});if(!n.ok){let t=await n.json().catch(()=>({}));alert("Datab\xE1za spojov sa neulo\u017Eila: "+(t.error||n.status))}}catch(n){alert("Datab\xE1za spojov sa neulo\u017Eila: "+n.message)}},500)}var Dn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},is={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Hp=0,ou=1,Vp=2;var _d=1,Gp=2,qn=3,ki=0,fn=1,Fn=2,Si=0,Ps=1,au=2,lu=3,cu=4,$p=5,Wi=100,Wp=101,Xp=102,jp=103,Yp=104,Zp=200,Kp=201,qp=202,Jp=203,kl=204,Rl=205,Qp=206,tm=207,em=208,nm=209,im=210,sm=211,rm=212,om=213,am=214,Cl=0,Pl=1,zl=2,Os=3,Il=4,Dl=5,Ll=6,Ol=7,bd=0,lm=1,cm=2,Ti=0,hm=1,um=2,dm=3,fm=4,pm=5,mm=6,gm=7;var Md=300,Ns=301,Us=302,Nl=303,Ul=304,pa=306,Fs=1e3,ji=1001,Fl=1002,Pn=1003,xm=1004;var so=1005;var Bn=1006,ja=1007;var Yi=1008;var ni=1009,Ed=1010,wd=1011,wr=1012,Qc=1013,Zi=1014,Qn=1015,Br=1016,th=1017,eh=1018,Bs=1020,Sd=35902,Td=1021,Ad=1022,Cn=1023,kd=1024,Rd=1025,zs=1026,Hs=1027,Cd=1028,nh=1029,Pd=1030,ih=1031;var sh=1033,Uo=33776,Fo=33777,Bo=33778,Ho=33779,Bl=35840,Hl=35841,Vl=35842,Gl=35843,$l=36196,Wl=37492,Xl=37496,jl=37808,Yl=37809,Zl=37810,Kl=37811,ql=37812,Jl=37813,Ql=37814,tc=37815,ec=37816,nc=37817,ic=37818,sc=37819,rc=37820,oc=37821,Vo=36492,ac=36494,lc=36495,zd=36283,cc=36284,hc=36285,uc=36286;var Go=2300,dc=2301,Ya=2302,hu=2400,uu=2401,du=2402;var ym=3200,vm=3201;var Id=0,_m=1,wi="",Xe="srgb",Ys="srgb-linear",ma="linear",me="srgb";var us=7680;var fu=519,bm=512,Mm=513,Em=514,Dd=515,wm=516,Sm=517,Tm=518,Am=519,fc=35044;var pu="300 es",ti=2e3,$o=2001,ii=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],mu=1234567,Is=Math.PI/180,Sr=180/Math.PI;function Hn(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]+"-"+tn[t&255]+tn[t>>8&255]+"-"+tn[t>>16&15|64]+tn[t>>24&255]+"-"+tn[e&63|128]+tn[e>>8&255]+"-"+tn[e>>16&255]+tn[e>>24&255]+tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]).toLowerCase()}function Ge(n,t,e){return Math.max(t,Math.min(e,n))}function rh(n,t){return(n%t+t)%t}function km(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Rm(n,t,e){return n!==t?(e-n)/(t-n):0}function _r(n,t,e){return(1-e)*n+e*t}function Cm(n,t,e,i){return _r(n,t,1-Math.exp(-e*i))}function Pm(n,t=1){return t-Math.abs(rh(n,t*2)-t)}function zm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Im(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Dm(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Lm(n,t){return n+Math.random()*(t-n)}function Om(n){return n*(.5-Math.random())}function Nm(n){n!==void 0&&(mu=n);let t=mu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Um(n){return n*Is}function Fm(n){return n*Sr}function Bm(n){return(n&n-1)===0&&n!==0}function Hm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Vm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Gm(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),u=r((t+i)/2),c=o((t+i)/2),d=r((t-i)/2),h=o((t-i)/2),f=r((i-t)/2),m=o((i-t)/2);switch(s){case"XYX":n.set(a*c,l*d,l*h,a*u);break;case"YZY":n.set(l*h,a*c,l*d,a*u);break;case"ZXZ":n.set(l*d,l*h,a*c,a*u);break;case"XZX":n.set(a*c,l*m,l*f,a*u);break;case"YXY":n.set(l*f,a*c,l*m,a*u);break;case"ZYZ":n.set(l*m,l*f,a*c,a*u);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Rn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function fe(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Ld={DEG2RAD:Is,RAD2DEG:Sr,generateUUID:Hn,clamp:Ge,euclideanModulo:rh,mapLinear:km,inverseLerp:Rm,lerp:_r,damp:Cm,pingpong:Pm,smoothstep:zm,smootherstep:Im,randInt:Dm,randFloat:Lm,randFloatSpread:Om,seededRandom:Nm,degToRad:Um,radToDeg:Fm,isPowerOfTwo:Bm,ceilPowerOfTwo:Hm,floorPowerOfTwo:Vm,setQuaternionFromProperEuler:Gm,normalize:fe,denormalize:Rn},Pt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ge(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qt=class n{constructor(t,e,i,s,r,o,a,l,u){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,u)}set(t,e,i,s,r,o,a,l,u){let c=this.elements;return c[0]=t,c[1]=s,c[2]=a,c[3]=e,c[4]=r,c[5]=l,c[6]=i,c[7]=o,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],u=i[1],c=i[4],d=i[7],h=i[2],f=i[5],m=i[8],x=s[0],g=s[3],p=s[6],_=s[1],v=s[4],y=s[7],S=s[2],T=s[5],k=s[8];return r[0]=o*x+a*_+l*S,r[3]=o*g+a*v+l*T,r[6]=o*p+a*y+l*k,r[1]=u*x+c*_+d*S,r[4]=u*g+c*v+d*T,r[7]=u*p+c*y+d*k,r[2]=h*x+f*_+m*S,r[5]=h*g+f*v+m*T,r[8]=h*p+f*y+m*k,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],u=t[7],c=t[8];return e*o*c-e*a*u-i*r*c+i*a*l+s*r*u-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],u=t[7],c=t[8],d=c*o-a*u,h=a*l-c*r,f=u*r-o*l,m=e*d+i*h+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=d*x,t[1]=(s*u-c*i)*x,t[2]=(a*i-s*o)*x,t[3]=h*x,t[4]=(c*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(i*l-u*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),u=Math.sin(r);return this.set(i*l,i*u,-i*(l*o+u*a)+o+t,-s*u,s*l,-s*(-u*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Za.makeScale(t,e)),this}rotate(t){return this.premultiply(Za.makeRotation(-t)),this}translate(t,e){return this.premultiply(Za.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Za=new qt;function Od(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Wo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function $m(){let n=Wo("canvas");return n.style.display="block",n}var gu={};function yr(n){n in gu||(gu[n]=!0,console.warn(n))}function Wm(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Xm(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function jm(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var re={enabled:!0,workingColorSpace:Ys,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===me&&(n.r=ei(n.r),n.g=ei(n.g),n.b=ei(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===me&&(n.r=Ds(n.r),n.g=Ds(n.g),n.b=Ds(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===wi?ma:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function ei(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ds(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var xu=[.64,.33,.3,.6,.15,.06],yu=[.2126,.7152,.0722],vu=[.3127,.329],_u=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bu=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);re.define({[Ys]:{primaries:xu,whitePoint:vu,transfer:ma,toXYZ:_u,fromXYZ:bu,luminanceCoefficients:yu,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:xu,whitePoint:vu,transfer:me,toXYZ:_u,fromXYZ:bu,luminanceCoefficients:yu,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}});var ds,pc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ds===void 0&&(ds=Wo("canvas")),ds.width=t.width,ds.height=t.height;let i=ds.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=ds}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Wo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ei(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ei(e[i]/255)*255):e[i]=ei(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ym=0,Xo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=Hn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ka(s[o].image)):r.push(Ka(s[o]))}else r=Ka(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Ka(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?pc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Zm=0,pn=class n extends ii{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ji,s=ji,r=Bn,o=Yi,a=Cn,l=ni,u=n.DEFAULT_ANISOTROPY,c=wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=Hn(),this.name="",this.source=new Xo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Pt(0,0),this.repeat=new Pt(1,1),this.center=new Pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Md)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fs:t.x=t.x-Math.floor(t.x);break;case ji:t.x=t.x<0?0:1;break;case Fl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fs:t.y=t.y-Math.floor(t.y);break;case ji:t.y=t.y<0?0:1;break;case Fl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=Md;pn.DEFAULT_ANISOTROPY=1;var Re=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,u=l[0],c=l[4],d=l[8],h=l[1],f=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(c-h)<.01&&Math.abs(d-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(c+h)<.1&&Math.abs(d+x)<.1&&Math.abs(m+g)<.1&&Math.abs(u+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(u+1)/2,y=(f+1)/2,S=(p+1)/2,T=(c+h)/4,k=(d+x)/4,D=(m+g)/4;return v>y&&v>S?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=T/i,r=k/i):y>S?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=T/s,r=D/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=k/r,s=D/r),this.set(i,s,r,e),this}let _=Math.sqrt((g-m)*(g-m)+(d-x)*(d-x)+(h-c)*(h-c));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(d-x)/_,this.z=(h-c)/_,this.w=Math.acos((u+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},mc=class extends ii{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new pn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Xo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},si=class extends mc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},jo=class extends pn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var gc=class extends pn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],u=i[s+1],c=i[s+2],d=i[s+3],h=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=u,t[e+2]=c,t[e+3]=d;return}if(a===1){t[e+0]=h,t[e+1]=f,t[e+2]=m,t[e+3]=x;return}if(d!==x||l!==h||u!==f||c!==m){let g=1-a,p=l*h+u*f+c*m+d*x,_=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let S=Math.sqrt(v),T=Math.atan2(S,p*_);g=Math.sin(g*T)/S,a=Math.sin(a*T)/S}let y=a*_;if(l=l*g+h*y,u=u*g+f*y,c=c*g+m*y,d=d*g+x*y,g===1-a){let S=1/Math.sqrt(l*l+u*u+c*c+d*d);l*=S,u*=S,c*=S,d*=S}}t[e]=l,t[e+1]=u,t[e+2]=c,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],u=i[s+2],c=i[s+3],d=r[o],h=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+c*d+l*f-u*h,t[e+1]=l*m+c*h+u*d-a*f,t[e+2]=u*m+c*f+a*h-l*d,t[e+3]=c*m-a*d-l*h-u*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,u=a(i/2),c=a(s/2),d=a(r/2),h=l(i/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=h*c*d+u*f*m,this._y=u*f*d-h*c*m,this._z=u*c*m+h*f*d,this._w=u*c*d-h*f*m;break;case"YXZ":this._x=h*c*d+u*f*m,this._y=u*f*d-h*c*m,this._z=u*c*m-h*f*d,this._w=u*c*d+h*f*m;break;case"ZXY":this._x=h*c*d-u*f*m,this._y=u*f*d+h*c*m,this._z=u*c*m+h*f*d,this._w=u*c*d-h*f*m;break;case"ZYX":this._x=h*c*d-u*f*m,this._y=u*f*d+h*c*m,this._z=u*c*m-h*f*d,this._w=u*c*d+h*f*m;break;case"YZX":this._x=h*c*d+u*f*m,this._y=u*f*d+h*c*m,this._z=u*c*m-h*f*d,this._w=u*c*d-h*f*m;break;case"XZY":this._x=h*c*d-u*f*m,this._y=u*f*d-h*c*m,this._z=u*c*m+h*f*d,this._w=u*c*d+h*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],u=e[2],c=e[6],d=e[10],h=i+a+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(c-l)*f,this._y=(r-u)*f,this._z=(o-s)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(c-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+u)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(r-u)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+c)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(o-s)/f,this._x=(r+u)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ge(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,u=e._z,c=e._w;return this._x=i*c+o*a+s*u-r*l,this._y=s*c+o*l+r*a-i*u,this._z=r*c+o*u+i*l-s*a,this._w=o*c-i*a-s*l-r*u,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let u=Math.sqrt(l),c=Math.atan2(u,a),d=Math.sin((1-e)*c)/u,h=Math.sin(e*c)/u;return this._w=o*d+this._w*h,this._x=i*d+this._x*h,this._y=s*d+this._y*h,this._z=r*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},it=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Mu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Mu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,u=2*(o*s-a*i),c=2*(a*e-r*s),d=2*(r*i-o*e);return this.x=e+l*u+o*d-a*c,this.y=i+l*c+a*u-r*d,this.z=s+l*d+r*c-o*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return qa.copy(this).projectOnVector(t),this.sub(qa)}reflect(t){return this.sub(qa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ge(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},qa=new it,Mu=new zn,ri=class{constructor(t=new it(1/0,1/0,1/0),e=new it(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Sn):Sn.fromBufferAttribute(r,o),Sn.applyMatrix4(t.matrixWorld),this.expandByPoint(Sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ro.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ro.copy(i.boundingBox)),ro.applyMatrix4(t.matrixWorld),this.union(ro)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Sn),Sn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(hr),oo.subVectors(this.max,hr),fs.subVectors(t.a,hr),ps.subVectors(t.b,hr),ms.subVectors(t.c,hr),yi.subVectors(ps,fs),vi.subVectors(ms,ps),Ui.subVectors(fs,ms);let e=[0,-yi.z,yi.y,0,-vi.z,vi.y,0,-Ui.z,Ui.y,yi.z,0,-yi.x,vi.z,0,-vi.x,Ui.z,0,-Ui.x,-yi.y,yi.x,0,-vi.y,vi.x,0,-Ui.y,Ui.x,0];return!Ja(e,fs,ps,ms,oo)||(e=[1,0,0,0,1,0,0,0,1],!Ja(e,fs,ps,ms,oo))?!1:(ao.crossVectors(yi,vi),e=[ao.x,ao.y,ao.z],Ja(e,fs,ps,ms,oo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Xn=[new it,new it,new it,new it,new it,new it,new it,new it],Sn=new it,ro=new ri,fs=new it,ps=new it,ms=new it,yi=new it,vi=new it,Ui=new it,hr=new it,oo=new it,ao=new it,Fi=new it;function Ja(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Fi.fromArray(n,r);let a=s.x*Math.abs(Fi.x)+s.y*Math.abs(Fi.y)+s.z*Math.abs(Fi.z),l=t.dot(Fi),u=e.dot(Fi),c=i.dot(Fi);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>a)return!1}return!0}var Km=new ri,ur=new it,Qa=new it,Vs=class{constructor(t=new it,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Km.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ur.subVectors(t,this.center);let e=ur.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ur,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Qa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ur.copy(t.center).add(Qa)),this.expandByPoint(ur.copy(t.center).sub(Qa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},jn=new it,tl=new it,lo=new it,_i=new it,el=new it,co=new it,nl=new it,Ki=class{constructor(t=new it,e=new it(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(jn.copy(this.origin).addScaledVector(this.direction,e),jn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){tl.copy(t).add(e).multiplyScalar(.5),lo.copy(e).sub(t).normalize(),_i.copy(this.origin).sub(tl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(lo),a=_i.dot(this.direction),l=-_i.dot(lo),u=_i.lengthSq(),c=Math.abs(1-o*o),d,h,f,m;if(c>0)if(d=o*l-a,h=o*a-l,m=r*c,d>=0)if(h>=-m)if(h<=m){let x=1/c;d*=x,h*=x,f=d*(d+o*h+2*a)+h*(o*d+h+2*l)+u}else h=r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+u;else h=-r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+u;else h<=-m?(d=Math.max(0,-(-o*r+a)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+u):h<=m?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+u):(d=Math.max(0,-(o*r+a)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+u);else h=o>0?-r:r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(tl).addScaledVector(lo,h),f}intersectSphere(t,e){jn.subVectors(t.center,this.origin);let i=jn.dot(this.direction),s=jn.dot(jn)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,u=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,h=this.origin;return u>=0?(i=(t.min.x-h.x)*u,s=(t.max.x-h.x)*u):(i=(t.max.x-h.x)*u,s=(t.min.x-h.x)*u),c>=0?(r=(t.min.y-h.y)*c,o=(t.max.y-h.y)*c):(r=(t.max.y-h.y)*c,o=(t.min.y-h.y)*c),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(a=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,jn)!==null}intersectTriangle(t,e,i,s,r){el.subVectors(e,t),co.subVectors(i,t),nl.crossVectors(el,co);let o=this.direction.dot(nl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;_i.subVectors(this.origin,t);let l=a*this.direction.dot(co.crossVectors(_i,co));if(l<0)return null;let u=a*this.direction.dot(el.cross(_i));if(u<0||l+u>o)return null;let c=-a*_i.dot(nl);return c<0?null:this.at(c/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ie=class n{constructor(t,e,i,s,r,o,a,l,u,c,d,h,f,m,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,u,c,d,h,f,m,x,g)}set(t,e,i,s,r,o,a,l,u,c,d,h,f,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=u,p[6]=c,p[10]=d,p[14]=h,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/gs.setFromMatrixColumn(t,0).length(),r=1/gs.setFromMatrixColumn(t,1).length(),o=1/gs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),u=Math.sin(s),c=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=o*c,f=o*d,m=a*c,x=a*d;e[0]=l*c,e[4]=-l*d,e[8]=u,e[1]=f+m*u,e[5]=h-x*u,e[9]=-a*l,e[2]=x-h*u,e[6]=m+f*u,e[10]=o*l}else if(t.order==="YXZ"){let h=l*c,f=l*d,m=u*c,x=u*d;e[0]=h+x*a,e[4]=m*a-f,e[8]=o*u,e[1]=o*d,e[5]=o*c,e[9]=-a,e[2]=f*a-m,e[6]=x+h*a,e[10]=o*l}else if(t.order==="ZXY"){let h=l*c,f=l*d,m=u*c,x=u*d;e[0]=h-x*a,e[4]=-o*d,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*c,e[9]=x-h*a,e[2]=-o*u,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let h=o*c,f=o*d,m=a*c,x=a*d;e[0]=l*c,e[4]=m*u-f,e[8]=h*u+x,e[1]=l*d,e[5]=x*u+h,e[9]=f*u-m,e[2]=-u,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let h=o*l,f=o*u,m=a*l,x=a*u;e[0]=l*c,e[4]=x-h*d,e[8]=m*d+f,e[1]=d,e[5]=o*c,e[9]=-a*c,e[2]=-u*c,e[6]=f*d+m,e[10]=h-x*d}else if(t.order==="XZY"){let h=o*l,f=o*u,m=a*l,x=a*u;e[0]=l*c,e[4]=-d,e[8]=u*c,e[1]=h*d+x,e[5]=o*c,e[9]=f*d-m,e[2]=m*d-f,e[6]=a*c,e[10]=x*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(qm,t,Jm)}lookAt(t,e,i){let s=this.elements;return xn.subVectors(t,e),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),bi.crossVectors(i,xn),bi.lengthSq()===0&&(Math.abs(i.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),bi.crossVectors(i,xn)),bi.normalize(),ho.crossVectors(xn,bi),s[0]=bi.x,s[4]=ho.x,s[8]=xn.x,s[1]=bi.y,s[5]=ho.y,s[9]=xn.y,s[2]=bi.z,s[6]=ho.z,s[10]=xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],u=i[12],c=i[1],d=i[5],h=i[9],f=i[13],m=i[2],x=i[6],g=i[10],p=i[14],_=i[3],v=i[7],y=i[11],S=i[15],T=s[0],k=s[4],D=s[8],w=s[12],M=s[1],O=s[5],R=s[9],L=s[13],X=s[2],N=s[6],A=s[10],V=s[14],j=s[3],Q=s[7],rt=s[11],ot=s[15];return r[0]=o*T+a*M+l*X+u*j,r[4]=o*k+a*O+l*N+u*Q,r[8]=o*D+a*R+l*A+u*rt,r[12]=o*w+a*L+l*V+u*ot,r[1]=c*T+d*M+h*X+f*j,r[5]=c*k+d*O+h*N+f*Q,r[9]=c*D+d*R+h*A+f*rt,r[13]=c*w+d*L+h*V+f*ot,r[2]=m*T+x*M+g*X+p*j,r[6]=m*k+x*O+g*N+p*Q,r[10]=m*D+x*R+g*A+p*rt,r[14]=m*w+x*L+g*V+p*ot,r[3]=_*T+v*M+y*X+S*j,r[7]=_*k+v*O+y*N+S*Q,r[11]=_*D+v*R+y*A+S*rt,r[15]=_*w+v*L+y*V+S*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],u=t[13],c=t[2],d=t[6],h=t[10],f=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*l*d-s*u*d-r*a*h+i*u*h+s*a*f-i*l*f)+x*(+e*l*f-e*u*h+r*o*h-s*o*f+s*u*c-r*l*c)+g*(+e*u*d-e*a*f-r*o*d+i*o*f+r*a*c-i*u*c)+p*(-s*a*c-e*l*d+e*a*h+s*o*d-i*o*h+i*l*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],u=t[7],c=t[8],d=t[9],h=t[10],f=t[11],m=t[12],x=t[13],g=t[14],p=t[15],_=d*g*u-x*h*u+x*l*f-a*g*f-d*l*p+a*h*p,v=m*h*u-c*g*u-m*l*f+o*g*f+c*l*p-o*h*p,y=c*x*u-m*d*u+m*a*f-o*x*f-c*a*p+o*d*p,S=m*d*l-c*x*l-m*a*h+o*x*h+c*a*g-o*d*g,T=e*_+i*v+s*y+r*S;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/T;return t[0]=_*k,t[1]=(x*h*r-d*g*r-x*s*f+i*g*f+d*s*p-i*h*p)*k,t[2]=(a*g*r-x*l*r+x*s*u-i*g*u-a*s*p+i*l*p)*k,t[3]=(d*l*r-a*h*r-d*s*u+i*h*u+a*s*f-i*l*f)*k,t[4]=v*k,t[5]=(c*g*r-m*h*r+m*s*f-e*g*f-c*s*p+e*h*p)*k,t[6]=(m*l*r-o*g*r-m*s*u+e*g*u+o*s*p-e*l*p)*k,t[7]=(o*h*r-c*l*r+c*s*u-e*h*u-o*s*f+e*l*f)*k,t[8]=y*k,t[9]=(m*d*r-c*x*r-m*i*f+e*x*f+c*i*p-e*d*p)*k,t[10]=(o*x*r-m*a*r+m*i*u-e*x*u-o*i*p+e*a*p)*k,t[11]=(c*a*r-o*d*r-c*i*u+e*d*u+o*i*f-e*a*f)*k,t[12]=S*k,t[13]=(c*x*s-m*d*s+m*i*h-e*x*h-c*i*g+e*d*g)*k,t[14]=(m*a*s-o*x*s-m*i*l+e*x*l+o*i*g-e*a*g)*k,t[15]=(o*d*s-c*a*s+c*i*l-e*d*l-o*i*h+e*a*h)*k,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,u=r*o,c=r*a;return this.set(u*o+i,u*a-s*l,u*l+s*a,0,u*a+s*l,c*a+i,c*l-s*o,0,u*l-s*a,c*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,u=r+r,c=o+o,d=a+a,h=r*u,f=r*c,m=r*d,x=o*c,g=o*d,p=a*d,_=l*u,v=l*c,y=l*d,S=i.x,T=i.y,k=i.z;return s[0]=(1-(x+p))*S,s[1]=(f+y)*S,s[2]=(m-v)*S,s[3]=0,s[4]=(f-y)*T,s[5]=(1-(h+p))*T,s[6]=(g+_)*T,s[7]=0,s[8]=(m+v)*k,s[9]=(g-_)*k,s[10]=(1-(h+x))*k,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=gs.set(s[0],s[1],s[2]).length(),o=gs.set(s[4],s[5],s[6]).length(),a=gs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Tn.copy(this);let u=1/r,c=1/o,d=1/a;return Tn.elements[0]*=u,Tn.elements[1]*=u,Tn.elements[2]*=u,Tn.elements[4]*=c,Tn.elements[5]*=c,Tn.elements[6]*=c,Tn.elements[8]*=d,Tn.elements[9]*=d,Tn.elements[10]*=d,e.setFromRotationMatrix(Tn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=ti){let l=this.elements,u=2*r/(e-t),c=2*r/(i-s),d=(e+t)/(e-t),h=(i+s)/(i-s),f,m;if(a===ti)f=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===$o)f=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=c,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=ti){let l=this.elements,u=1/(e-t),c=1/(i-s),d=1/(o-r),h=(e+t)*u,f=(i+s)*c,m,x;if(a===ti)m=(o+r)*d,x=-2*d;else if(a===$o)m=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*u,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},gs=new it,Tn=new ie,qm=new it(0,0,0),Jm=new it(1,1,1),bi=new it,ho=new it,xn=new it,Eu=new ie,wu=new zn,Vn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],u=s[5],c=s[9],d=s[2],h=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Ge(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ge(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(Ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,u),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Eu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Eu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wu.setFromEuler(this),this.setFromQuaternion(wu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vn.DEFAULT_ORDER="XYZ";var Tr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Qm=0,Su=new it,xs=new zn,Yn=new ie,uo=new it,dr=new it,t0=new it,e0=new zn,Tu=new it(1,0,0),Au=new it(0,1,0),ku=new it(0,0,1),Ru={type:"added"},n0={type:"removed"},ys={type:"childadded",child:null},il={type:"childremoved",child:null},Ye=class n extends ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=Hn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new it,e=new Vn,i=new zn,s=new it(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ie},normalMatrix:{value:new qt}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return xs.setFromAxisAngle(t,e),this.quaternion.multiply(xs),this}rotateOnWorldAxis(t,e){return xs.setFromAxisAngle(t,e),this.quaternion.premultiply(xs),this}rotateX(t){return this.rotateOnAxis(Tu,t)}rotateY(t){return this.rotateOnAxis(Au,t)}rotateZ(t){return this.rotateOnAxis(ku,t)}translateOnAxis(t,e){return Su.copy(t).applyQuaternion(this.quaternion),this.position.add(Su.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Tu,t)}translateY(t){return this.translateOnAxis(Au,t)}translateZ(t){return this.translateOnAxis(ku,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?uo.copy(t):uo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(dr,uo,this.up):Yn.lookAt(uo,dr,this.up),this.quaternion.setFromRotationMatrix(Yn),s&&(Yn.extractRotation(s.matrixWorld),xs.setFromRotationMatrix(Yn),this.quaternion.premultiply(xs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ru),ys.child=t,this.dispatchEvent(ys),ys.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(n0),il.child=t,this.dispatchEvent(il),il.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ru),ys.child=t,this.dispatchEvent(ys),ys.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,t,t0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,e0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){let d=l[u];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),u=o(t.textures),c=o(t.images),d=o(t.shapes),h=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let u in a){let c=a[u];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Ye.DEFAULT_UP=new it(0,1,0);Ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var An=new it,Zn=new it,sl=new it,Kn=new it,vs=new it,_s=new it,Cu=new it,rl=new it,ol=new it,al=new it,ll=new Re,cl=new Re,hl=new Re,Jn=class n{constructor(t=new it,e=new it,i=new it){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),An.subVectors(t,e),s.cross(An);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){An.subVectors(s,e),Zn.subVectors(i,e),sl.subVectors(t,e);let o=An.dot(An),a=An.dot(Zn),l=An.dot(sl),u=Zn.dot(Zn),c=Zn.dot(sl),d=o*u-a*a;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(u*l-a*c)*h,m=(o*c-a*l)*h;return r.set(1-f-m,m,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Kn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Kn.x),l.addScaledVector(o,Kn.y),l.addScaledVector(a,Kn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return ll.setScalar(0),cl.setScalar(0),hl.setScalar(0),ll.fromBufferAttribute(t,e),cl.fromBufferAttribute(t,i),hl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ll,r.x),o.addScaledVector(cl,r.y),o.addScaledVector(hl,r.z),o}static isFrontFacing(t,e,i,s){return An.subVectors(i,e),Zn.subVectors(t,e),An.cross(Zn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return An.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),An.cross(Zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;vs.subVectors(s,i),_s.subVectors(r,i),rl.subVectors(t,i);let l=vs.dot(rl),u=_s.dot(rl);if(l<=0&&u<=0)return e.copy(i);ol.subVectors(t,s);let c=vs.dot(ol),d=_s.dot(ol);if(c>=0&&d<=c)return e.copy(s);let h=l*d-c*u;if(h<=0&&l>=0&&c<=0)return o=l/(l-c),e.copy(i).addScaledVector(vs,o);al.subVectors(t,r);let f=vs.dot(al),m=_s.dot(al);if(m>=0&&f<=m)return e.copy(r);let x=f*u-l*m;if(x<=0&&u>=0&&m<=0)return a=u/(u-m),e.copy(i).addScaledVector(_s,a);let g=c*m-f*d;if(g<=0&&d-c>=0&&f-m>=0)return Cu.subVectors(r,s),a=(d-c)/(d-c+(f-m)),e.copy(s).addScaledVector(Cu,a);let p=1/(g+x+h);return o=x*p,a=h*p,e.copy(i).addScaledVector(vs,o).addScaledVector(_s,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Nd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},fo={h:0,s:0,l:0};function ul(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var te=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=re.workingColorSpace){return this.r=t,this.g=e,this.b=i,re.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=re.workingColorSpace){if(t=rh(t,1),e=Ge(e,0,1),i=Ge(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=ul(o,r,t+1/3),this.g=ul(o,r,t),this.b=ul(o,r,t-1/3)}return re.toWorkingColorSpace(this,s),this}setStyle(t,e=Xe){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xe){let i=Nd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ei(t.r),this.g=ei(t.g),this.b=ei(t.b),this}copyLinearToSRGB(t){return this.r=Ds(t.r),this.g=Ds(t.g),this.b=Ds(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xe){return re.fromWorkingColorSpace(en.copy(this),t),Math.round(Ge(en.r*255,0,255))*65536+Math.round(Ge(en.g*255,0,255))*256+Math.round(Ge(en.b*255,0,255))}getHexString(t=Xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.fromWorkingColorSpace(en.copy(this),e);let i=en.r,s=en.g,r=en.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,u,c=(a+o)/2;if(a===o)l=0,u=0;else{let d=o-a;switch(u=c<=.5?d/(o+a):d/(2-o-a),o){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=u,t.l=c,t}getRGB(t,e=re.workingColorSpace){return re.fromWorkingColorSpace(en.copy(this),e),t.r=en.r,t.g=en.g,t.b=en.b,t}getStyle(t=Xe){re.fromWorkingColorSpace(en.copy(this),t);let e=en.r,i=en.g,s=en.b;return t!==Xe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Mi),this.setHSL(Mi.h+t,Mi.s+e,Mi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Mi),t.getHSL(fo);let i=_r(Mi.h,fo.h,e),s=_r(Mi.s,fo.s,e),r=_r(Mi.l,fo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new te;te.NAMES=Nd;var i0=0,oi=class extends ii{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=Hn(),this.name="",this.blending=Ps,this.side=ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kl,this.blendDst=Rl,this.blendEquation=Wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=Os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=us,this.stencilZFail=us,this.stencilZPass=us,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ps&&(i.blending=this.blending),this.side!==ki&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==kl&&(i.blendSrc=this.blendSrc),this.blendDst!==Rl&&(i.blendDst=this.blendDst),this.blendEquation!==Wi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Os&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==fu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==us&&(i.stencilFail=this.stencilFail),this.stencilZFail!==us&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==us&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},qi=class extends oi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=bd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var De=new it,po=new Pt,je=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=fc,this.updateRanges=[],this.gpuType=Qn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)po.fromBufferAttribute(this,e),po.applyMatrix3(t),this.setXY(e,po.x,po.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Rn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=fe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Rn(e,this.array)),e}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Rn(e,this.array)),e}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Rn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Rn(e,this.array)),e}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),i=fe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),i=fe(i,this.array),s=fe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),i=fe(i,this.array),s=fe(s,this.array),r=fe(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==fc&&(t.usage=this.usage),t}};var Yo=class extends je{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Zo=class extends je{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ce=class extends je{constructor(t,e,i){super(new Float32Array(t),e,i)}},s0=0,bn=new ie,dl=new Ye,bs=new it,yn=new ri,fr=new ri,Ve=new it,Ne=class n extends ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=Hn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Od(t)?Zo:Yo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new qt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return bn.makeRotationFromQuaternion(t),this.applyMatrix4(bn),this}rotateX(t){return bn.makeRotationX(t),this.applyMatrix4(bn),this}rotateY(t){return bn.makeRotationY(t),this.applyMatrix4(bn),this}rotateZ(t){return bn.makeRotationZ(t),this.applyMatrix4(bn),this}translate(t,e,i){return bn.makeTranslation(t,e,i),this.applyMatrix4(bn),this}scale(t,e,i){return bn.makeScale(t,e,i),this.applyMatrix4(bn),this}lookAt(t){return dl.lookAt(t),dl.updateMatrix(),this.applyMatrix4(dl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bs).negate(),this.translate(bs.x,bs.y,bs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ce(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new it(-1/0,-1/0,-1/0),new it(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ve.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(Ve),Ve.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(Ve)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new it,1/0);return}if(t){let i=this.boundingSphere.center;if(yn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];fr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ve.addVectors(yn.min,fr.min),yn.expandByPoint(Ve),Ve.addVectors(yn.max,fr.max),yn.expandByPoint(Ve)):(yn.expandByPoint(fr.min),yn.expandByPoint(fr.max))}yn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ve.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ve));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let u=0,c=a.count;u<c;u++)Ve.fromBufferAttribute(a,u),l&&(bs.fromBufferAttribute(t,u),Ve.add(bs)),s=Math.max(s,i.distanceToSquared(Ve))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new je(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<i.count;D++)a[D]=new it,l[D]=new it;let u=new it,c=new it,d=new it,h=new Pt,f=new Pt,m=new Pt,x=new it,g=new it;function p(D,w,M){u.fromBufferAttribute(i,D),c.fromBufferAttribute(i,w),d.fromBufferAttribute(i,M),h.fromBufferAttribute(r,D),f.fromBufferAttribute(r,w),m.fromBufferAttribute(r,M),c.sub(u),d.sub(u),f.sub(h),m.sub(h);let O=1/(f.x*m.y-m.x*f.y);isFinite(O)&&(x.copy(c).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(O),g.copy(d).multiplyScalar(f.x).addScaledVector(c,-m.x).multiplyScalar(O),a[D].add(x),a[w].add(x),a[M].add(x),l[D].add(g),l[w].add(g),l[M].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let D=0,w=_.length;D<w;++D){let M=_[D],O=M.start,R=M.count;for(let L=O,X=O+R;L<X;L+=3)p(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let v=new it,y=new it,S=new it,T=new it;function k(D){S.fromBufferAttribute(s,D),T.copy(S);let w=a[D];v.copy(w),v.sub(S.multiplyScalar(S.dot(w))).normalize(),y.crossVectors(T,w);let O=y.dot(l[D])<0?-1:1;o.setXYZW(D,v.x,v.y,v.z,O)}for(let D=0,w=_.length;D<w;++D){let M=_[D],O=M.start,R=M.count;for(let L=O,X=O+R;L<X;L+=3)k(t.getX(L+0)),k(t.getX(L+1)),k(t.getX(L+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new je(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);let s=new it,r=new it,o=new it,a=new it,l=new it,u=new it,c=new it,d=new it;if(t)for(let h=0,f=t.count;h<f;h+=3){let m=t.getX(h+0),x=t.getX(h+1),g=t.getX(h+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),c.subVectors(o,r),d.subVectors(s,r),c.cross(d),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),u.fromBufferAttribute(i,g),a.add(c),l.add(c),u.add(c),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,u.x,u.y,u.z)}else for(let h=0,f=e.count;h<f;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),c.subVectors(o,r),d.subVectors(s,r),c.cross(d),i.setXYZ(h+0,c.x,c.y,c.z),i.setXYZ(h+1,c.x,c.y,c.z),i.setXYZ(h+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ve.fromBufferAttribute(t,e),Ve.normalize(),t.setXYZ(e,Ve.x,Ve.y,Ve.z)}toNonIndexed(){function t(a,l){let u=a.array,c=a.itemSize,d=a.normalized,h=new u.constructor(l.length*c),f=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*c;for(let p=0;p<c;p++)h[m++]=u[f++]}return new je(h,c,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],u=t(l,i);e.setAttribute(a,u)}let r=this.morphAttributes;for(let a in r){let l=[],u=r[a];for(let c=0,d=u.length;c<d;c++){let h=u[c],f=t(h,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let u=o[a];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(t[u]=l[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let u=i[l];t.data.attributes[l]=u.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],c=[];for(let d=0,h=u.length;d<h;d++){let f=u[d];c.push(f.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let u in s){let c=s[u];this.setAttribute(u,c.clone(e))}let r=t.morphAttributes;for(let u in r){let c=[],d=r[u];for(let h=0,f=d.length;h<f;h++)c.push(d[h].clone(e));this.morphAttributes[u]=c}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let u=0,c=o.length;u<c;u++){let d=o[u];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pu=new ie,Bi=new Ki,mo=new Vs,zu=new it,go=new it,xo=new it,yo=new it,fl=new it,vo=new it,Iu=new it,_o=new it,_e=class extends Ye{constructor(t=new Ne,e=new qi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){vo.set(0,0,0);for(let l=0,u=r.length;l<u;l++){let c=a[l],d=r[l];c!==0&&(fl.fromBufferAttribute(d,t),o?vo.addScaledVector(fl,c):vo.addScaledVector(fl.sub(e),c))}e.add(vo)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),mo.copy(i.boundingSphere),mo.applyMatrix4(r),Bi.copy(t.ray).recast(t.near),!(mo.containsPoint(Bi.origin)===!1&&(Bi.intersectSphere(mo,zu)===null||Bi.origin.distanceToSquared(zu)>(t.far-t.near)**2))&&(Pu.copy(r).invert(),Bi.copy(t.ray).applyMatrix4(Pu),!(i.boundingBox!==null&&Bi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Bi)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,u=r.attributes.uv,c=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=h.length;m<x;m++){let g=h[m],p=o[g.materialIndex],_=Math.max(g.start,f.start),v=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let y=_,S=v;y<S;y+=3){let T=a.getX(y),k=a.getX(y+1),D=a.getX(y+2);s=bo(this,p,t,i,u,c,d,T,k,D),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let _=a.getX(g),v=a.getX(g+1),y=a.getX(g+2);s=bo(this,o,t,i,u,c,d,_,v,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=h.length;m<x;m++){let g=h[m],p=o[g.materialIndex],_=Math.max(g.start,f.start),v=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=_,S=v;y<S;y+=3){let T=y,k=y+1,D=y+2;s=bo(this,p,t,i,u,c,d,T,k,D),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let _=g,v=g+1,y=g+2;s=bo(this,o,t,i,u,c,d,_,v,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function r0(n,t,e,i,s,r,o,a){let l;if(t.side===fn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===ki,a),l===null)return null;_o.copy(a),_o.applyMatrix4(n.matrixWorld);let u=e.ray.origin.distanceTo(_o);return u<e.near||u>e.far?null:{distance:u,point:_o.clone(),object:n}}function bo(n,t,e,i,s,r,o,a,l,u){n.getVertexPosition(a,go),n.getVertexPosition(l,xo),n.getVertexPosition(u,yo);let c=r0(n,t,e,i,go,xo,yo,Iu);if(c){let d=new it;Jn.getBarycoord(Iu,go,xo,yo,d),s&&(c.uv=Jn.getInterpolatedAttribute(s,a,l,u,d,new Pt)),r&&(c.uv1=Jn.getInterpolatedAttribute(r,a,l,u,d,new Pt)),o&&(c.normal=Jn.getInterpolatedAttribute(o,a,l,u,d,new it),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let h={a,b:l,c:u,normal:new it,materialIndex:0};Jn.getNormal(go,xo,yo,h.normal),c.face=h,c.barycoord=d}return c}var on=class n extends Ne{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],u=[],c=[],d=[],h=0,f=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ce(u,3)),this.setAttribute("normal",new Ce(c,3)),this.setAttribute("uv",new Ce(d,2));function m(x,g,p,_,v,y,S,T,k,D,w){let M=y/k,O=S/D,R=y/2,L=S/2,X=T/2,N=k+1,A=D+1,V=0,j=0,Q=new it;for(let rt=0;rt<A;rt++){let ot=rt*O-L;for(let nt=0;nt<N;nt++){let yt=nt*M-R;Q[x]=yt*_,Q[g]=ot*v,Q[p]=X,u.push(Q.x,Q.y,Q.z),Q[x]=0,Q[g]=0,Q[p]=T>0?1:-1,c.push(Q.x,Q.y,Q.z),d.push(nt/k),d.push(1-rt/D),V+=1}}for(let rt=0;rt<D;rt++)for(let ot=0;ot<k;ot++){let nt=h+ot+N*rt,yt=h+ot+N*(rt+1),st=h+(ot+1)+N*(rt+1),Et=h+(ot+1)+N*rt;l.push(nt,yt,Et),l.push(yt,st,Et),j+=6}a.addGroup(f,j,w),f+=j,h+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Gs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function rn(n){let t={};for(let e=0;e<n.length;e++){let i=Gs(n[e]);for(let s in i)t[s]=i[s]}return t}function o0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Ud(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}var a0={clone:Gs,merge:rn},l0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,c0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gn=class extends oi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=l0,this.fragmentShader=c0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gs(t.uniforms),this.uniformsGroups=o0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Ko=class extends Ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=ti}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ei=new it,Du=new Pt,Lu=new Pt,nn=class extends Ko{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Sr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Is*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Sr*2*Math.atan(Math.tan(Is*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z)}getViewSize(t,e){return this.getViewBounds(t,Du,Lu),e.subVectors(Lu,Du)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Is*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,u=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/u,s*=o.width/l,i*=o.height/u}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ms=-90,Es=1,xc=class extends Ye{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new nn(Ms,Es,t,e);s.layers=this.layers,this.add(s);let r=new nn(Ms,Es,t,e);r.layers=this.layers,this.add(r);let o=new nn(Ms,Es,t,e);o.layers=this.layers,this.add(o);let a=new nn(Ms,Es,t,e);a.layers=this.layers,this.add(a);let l=new nn(Ms,Es,t,e);l.layers=this.layers,this.add(l);let u=new nn(Ms,Es,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let u of e)this.remove(u);if(t===ti)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===$o)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,u,c]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,u),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,c),t.setRenderTarget(d,h,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},qo=class extends pn{constructor(t,e,i,s,r,o,a,l,u,c){t=t!==void 0?t:[],e=e!==void 0?e:Ns,super(t,e,i,s,r,o,a,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},yc=class extends si{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new qo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Bn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new on(5,5,5),r=new Gn({name:"CubemapFromEquirect",uniforms:Gs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:fn,blending:Si});r.uniforms.tEquirect.value=e;let o=new _e(s,r),a=e.minFilter;return e.minFilter===Yi&&(e.minFilter=Bn),new xc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},pl=new it,h0=new it,u0=new qt,kn=class{constructor(t=new it(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=pl.subVectors(i,e).cross(h0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(pl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||u0.getNormalMatrix(t),s=this.coplanarPoint(pl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Hi=new Vs,Mo=new it,Ar=class{constructor(t=new kn,e=new kn,i=new kn,s=new kn,r=new kn,o=new kn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ti){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],u=s[4],c=s[5],d=s[6],h=s[7],f=s[8],m=s[9],x=s[10],g=s[11],p=s[12],_=s[13],v=s[14],y=s[15];if(i[0].setComponents(l-r,h-u,g-f,y-p).normalize(),i[1].setComponents(l+r,h+u,g+f,y+p).normalize(),i[2].setComponents(l+o,h+c,g+m,y+_).normalize(),i[3].setComponents(l-o,h-c,g-m,y-_).normalize(),i[4].setComponents(l-a,h-d,g-x,y-v).normalize(),e===ti)i[5].setComponents(l+a,h+d,g+x,y+v).normalize();else if(e===$o)i[5].setComponents(a,d,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hi)}intersectsSprite(t){return Hi.center.set(0,0,0),Hi.radius=.7071067811865476,Hi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Mo.x=s.normal.x>0?t.max.x:t.min.x,Mo.y=s.normal.y>0?t.max.y:t.min.y,Mo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Mo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Fd(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function d0(n){let t=new WeakMap;function e(a,l){let u=a.array,c=a.usage,d=u.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,u,c),a.onUploadCallback();let f;if(u instanceof Float32Array)f=n.FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)f=n.SHORT;else if(u instanceof Uint32Array)f=n.UNSIGNED_INT;else if(u instanceof Int32Array)f=n.INT;else if(u instanceof Int8Array)f=n.BYTE;else if(u instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:f,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,u){let c=l.array,d=l.updateRanges;if(n.bindBuffer(u,a),d.length===0)n.bufferSubData(u,0,c);else{d.sort((f,m)=>f.start-m.start);let h=0;for(let f=1;f<d.length;f++){let m=d[h],x=d[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++h,d[h]=x)}d.length=h+1;for(let f=0,m=d.length;f<m;f++){let x=d[f];n.bufferSubData(u,x.start*c.BYTES_PER_ELEMENT,c,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let c=t.get(a);(!c||c.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let u=t.get(a);if(u===void 0)t.set(a,e(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:s,remove:r,update:o}}var Jo=class n extends Ne{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),u=a+1,c=l+1,d=t/a,h=e/l,f=[],m=[],x=[],g=[];for(let p=0;p<c;p++){let _=p*h-o;for(let v=0;v<u;v++){let y=v*d-r;m.push(y,-_,0),x.push(0,0,1),g.push(v/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<a;_++){let v=_+u*p,y=_+u*(p+1),S=_+1+u*(p+1),T=_+1+u*p;f.push(v,y,T),f.push(y,S,T)}this.setIndex(f),this.setAttribute("position",new Ce(m,3)),this.setAttribute("normal",new Ce(x,3)),this.setAttribute("uv",new Ce(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},f0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,p0=`#ifdef USE_ALPHAHASH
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
#endif`,m0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,g0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,x0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,y0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,v0=`#ifdef USE_AOMAP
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
#endif`,_0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,b0=`#ifdef USE_BATCHING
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
#endif`,M0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,E0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,w0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,S0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,T0=`#ifdef USE_IRIDESCENCE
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
#endif`,A0=`#ifdef USE_BUMPMAP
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
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,z0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,I0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,D0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,L0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,O0=`#define PI 3.141592653589793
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
} // validated`,N0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,U0=`vec3 transformedNormal = objectNormal;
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
#endif`,F0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,B0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,H0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,V0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,G0="gl_FragColor = linearToOutputTexel( gl_FragColor );",$0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,W0=`#ifdef USE_ENVMAP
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
#endif`,X0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,j0=`#ifdef USE_ENVMAP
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
#endif`,Y0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Z0=`#ifdef USE_ENVMAP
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
#endif`,K0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,q0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,J0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Q0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tg=`#ifdef USE_GRADIENTMAP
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
}`,eg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ng=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sg=`uniform bool receiveShadow;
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
#endif`,rg=`#ifdef USE_ENVMAP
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
#endif`,og=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hg=`PhysicalMaterial material;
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
#endif`,ug=`struct PhysicalMaterial {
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
}`,dg=`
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
#endif`,fg=`#if defined( RE_IndirectDiffuse )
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
#endif`,pg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_g=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mg=`#if defined( USE_POINTS_UV )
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
#endif`,Eg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ag=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kg=`#ifdef USE_MORPHTARGETS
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
#endif`,Rg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ig=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Lg=`#ifdef USE_NORMALMAP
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
#endif`,Og=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ng=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ug=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$g=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qg=`float getShadowMask() {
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
}`,Jg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qg=`#ifdef USE_SKINNING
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
#endif`,t1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,e1=`#ifdef USE_SKINNING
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
#endif`,n1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,i1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,s1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,r1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,o1=`#ifdef USE_TRANSMISSION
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
#endif`,a1=`#ifdef USE_TRANSMISSION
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
#endif`,l1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,d1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,f1=`uniform sampler2D t2D;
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
}`,p1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,g1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y1=`#include <common>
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
}`,v1=`#if DEPTH_PACKING == 3200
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
}`,_1=`#define DISTANCE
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
}`,b1=`#define DISTANCE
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
}`,M1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,E1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w1=`uniform float scale;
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
}`,S1=`uniform vec3 diffuse;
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
}`,T1=`#include <common>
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
}`,A1=`uniform vec3 diffuse;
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
}`,k1=`#define LAMBERT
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
}`,R1=`#define LAMBERT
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
}`,C1=`#define MATCAP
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
}`,P1=`#define MATCAP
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
}`,z1=`#define NORMAL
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
}`,I1=`#define NORMAL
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
}`,D1=`#define PHONG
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
}`,L1=`#define PHONG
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
}`,O1=`#define STANDARD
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
}`,N1=`#define STANDARD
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
}`,U1=`#define TOON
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
}`,F1=`#define TOON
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
}`,B1=`uniform float size;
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
}`,H1=`uniform vec3 diffuse;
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
}`,V1=`#include <common>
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
}`,G1=`uniform vec3 color;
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
}`,$1=`uniform float rotation;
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
}`,W1=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:f0,alphahash_pars_fragment:p0,alphamap_fragment:m0,alphamap_pars_fragment:g0,alphatest_fragment:x0,alphatest_pars_fragment:y0,aomap_fragment:v0,aomap_pars_fragment:_0,batching_pars_vertex:b0,batching_vertex:M0,begin_vertex:E0,beginnormal_vertex:w0,bsdfs:S0,iridescence_fragment:T0,bumpmap_pars_fragment:A0,clipping_planes_fragment:k0,clipping_planes_pars_fragment:R0,clipping_planes_pars_vertex:C0,clipping_planes_vertex:P0,color_fragment:z0,color_pars_fragment:I0,color_pars_vertex:D0,color_vertex:L0,common:O0,cube_uv_reflection_fragment:N0,defaultnormal_vertex:U0,displacementmap_pars_vertex:F0,displacementmap_vertex:B0,emissivemap_fragment:H0,emissivemap_pars_fragment:V0,colorspace_fragment:G0,colorspace_pars_fragment:$0,envmap_fragment:W0,envmap_common_pars_fragment:X0,envmap_pars_fragment:j0,envmap_pars_vertex:Y0,envmap_physical_pars_fragment:rg,envmap_vertex:Z0,fog_vertex:K0,fog_pars_vertex:q0,fog_fragment:J0,fog_pars_fragment:Q0,gradientmap_pars_fragment:tg,lightmap_pars_fragment:eg,lights_lambert_fragment:ng,lights_lambert_pars_fragment:ig,lights_pars_begin:sg,lights_toon_fragment:og,lights_toon_pars_fragment:ag,lights_phong_fragment:lg,lights_phong_pars_fragment:cg,lights_physical_fragment:hg,lights_physical_pars_fragment:ug,lights_fragment_begin:dg,lights_fragment_maps:fg,lights_fragment_end:pg,logdepthbuf_fragment:mg,logdepthbuf_pars_fragment:gg,logdepthbuf_pars_vertex:xg,logdepthbuf_vertex:yg,map_fragment:vg,map_pars_fragment:_g,map_particle_fragment:bg,map_particle_pars_fragment:Mg,metalnessmap_fragment:Eg,metalnessmap_pars_fragment:wg,morphinstance_vertex:Sg,morphcolor_vertex:Tg,morphnormal_vertex:Ag,morphtarget_pars_vertex:kg,morphtarget_vertex:Rg,normal_fragment_begin:Cg,normal_fragment_maps:Pg,normal_pars_fragment:zg,normal_pars_vertex:Ig,normal_vertex:Dg,normalmap_pars_fragment:Lg,clearcoat_normal_fragment_begin:Og,clearcoat_normal_fragment_maps:Ng,clearcoat_pars_fragment:Ug,iridescence_pars_fragment:Fg,opaque_fragment:Bg,packing:Hg,premultiplied_alpha_fragment:Vg,project_vertex:Gg,dithering_fragment:$g,dithering_pars_fragment:Wg,roughnessmap_fragment:Xg,roughnessmap_pars_fragment:jg,shadowmap_pars_fragment:Yg,shadowmap_pars_vertex:Zg,shadowmap_vertex:Kg,shadowmask_pars_fragment:qg,skinbase_vertex:Jg,skinning_pars_vertex:Qg,skinning_vertex:t1,skinnormal_vertex:e1,specularmap_fragment:n1,specularmap_pars_fragment:i1,tonemapping_fragment:s1,tonemapping_pars_fragment:r1,transmission_fragment:o1,transmission_pars_fragment:a1,uv_pars_fragment:l1,uv_pars_vertex:c1,uv_vertex:h1,worldpos_vertex:u1,background_vert:d1,background_frag:f1,backgroundCube_vert:p1,backgroundCube_frag:m1,cube_vert:g1,cube_frag:x1,depth_vert:y1,depth_frag:v1,distanceRGBA_vert:_1,distanceRGBA_frag:b1,equirect_vert:M1,equirect_frag:E1,linedashed_vert:w1,linedashed_frag:S1,meshbasic_vert:T1,meshbasic_frag:A1,meshlambert_vert:k1,meshlambert_frag:R1,meshmatcap_vert:C1,meshmatcap_frag:P1,meshnormal_vert:z1,meshnormal_frag:I1,meshphong_vert:D1,meshphong_frag:L1,meshphysical_vert:O1,meshphysical_frag:N1,meshtoon_vert:U1,meshtoon_frag:F1,points_vert:B1,points_frag:H1,shadow_vert:V1,shadow_frag:G1,sprite_vert:$1,sprite_frag:W1},Nt={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new Pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new Pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},Un={basic:{uniforms:rn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:rn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new te(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:rn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:rn([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:rn([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new te(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:rn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:rn([Nt.points,Nt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:rn([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:rn([Nt.common,Nt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:rn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:rn([Nt.sprite,Nt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:rn([Nt.common,Nt.displacementmap,{referencePosition:{value:new it},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:rn([Nt.lights,Nt.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Un.physical={uniforms:rn([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new Pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new Pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new Pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var Eo={r:0,b:0,g:0},Vi=new Vn,X1=new ie;function j1(n,t,e,i,s,r,o){let a=new te(0),l=r===!0?0:1,u,c,d=null,h=0,f=null;function m(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?e:t).get(v)),v}function x(_){let v=!1,y=m(_);y===null?p(a,l):y&&y.isColor&&(p(y,1),v=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(_,v){let y=m(v);y&&(y.isCubeTexture||y.mapping===pa)?(c===void 0&&(c=new _e(new on(1,1,1),new Gn({name:"BackgroundCubeMaterial",uniforms:Gs(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,T,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),Vi.copy(v.backgroundRotation),Vi.x*=-1,Vi.y*=-1,Vi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Vi.y*=-1,Vi.z*=-1),c.material.uniforms.envMap.value=y,c.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(X1.makeRotationFromEuler(Vi)),c.material.toneMapped=re.getTransfer(y.colorSpace)!==me,(d!==y||h!==y.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,d=y,h=y.version,f=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(u===void 0&&(u=new _e(new Jo(2,2),new Gn({name:"BackgroundMaterial",uniforms:Gs(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=y,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.toneMapped=re.getTransfer(y.colorSpace)!==me,y.matrixAutoUpdate===!0&&y.updateMatrix(),u.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||h!==y.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,d=y,h=y.version,f=n.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null))}function p(_,v){_.getRGB(Eo,Ud(n)),i.buffers.color.setClear(Eo.r,Eo.g,Eo.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(a,l)},render:x,addToRenderList:g}}function Y1(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,o=!1;function a(M,O,R,L,X){let N=!1,A=d(L,R,O);r!==A&&(r=A,u(r.object)),N=f(M,L,R,X),N&&m(M,L,R,X),X!==null&&t.update(X,n.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,y(M,O,R,L),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return n.createVertexArray()}function u(M){return n.bindVertexArray(M)}function c(M){return n.deleteVertexArray(M)}function d(M,O,R){let L=R.wireframe===!0,X=i[M.id];X===void 0&&(X={},i[M.id]=X);let N=X[O.id];N===void 0&&(N={},X[O.id]=N);let A=N[L];return A===void 0&&(A=h(l()),N[L]=A),A}function h(M){let O=[],R=[],L=[];for(let X=0;X<e;X++)O[X]=0,R[X]=0,L[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:R,attributeDivisors:L,object:M,attributes:{},index:null}}function f(M,O,R,L){let X=r.attributes,N=O.attributes,A=0,V=R.getAttributes();for(let j in V)if(V[j].location>=0){let rt=X[j],ot=N[j];if(ot===void 0&&(j==="instanceMatrix"&&M.instanceMatrix&&(ot=M.instanceMatrix),j==="instanceColor"&&M.instanceColor&&(ot=M.instanceColor)),rt===void 0||rt.attribute!==ot||ot&&rt.data!==ot.data)return!0;A++}return r.attributesNum!==A||r.index!==L}function m(M,O,R,L){let X={},N=O.attributes,A=0,V=R.getAttributes();for(let j in V)if(V[j].location>=0){let rt=N[j];rt===void 0&&(j==="instanceMatrix"&&M.instanceMatrix&&(rt=M.instanceMatrix),j==="instanceColor"&&M.instanceColor&&(rt=M.instanceColor));let ot={};ot.attribute=rt,rt&&rt.data&&(ot.data=rt.data),X[j]=ot,A++}r.attributes=X,r.attributesNum=A,r.index=L}function x(){let M=r.newAttributes;for(let O=0,R=M.length;O<R;O++)M[O]=0}function g(M){p(M,0)}function p(M,O){let R=r.newAttributes,L=r.enabledAttributes,X=r.attributeDivisors;R[M]=1,L[M]===0&&(n.enableVertexAttribArray(M),L[M]=1),X[M]!==O&&(n.vertexAttribDivisor(M,O),X[M]=O)}function _(){let M=r.newAttributes,O=r.enabledAttributes;for(let R=0,L=O.length;R<L;R++)O[R]!==M[R]&&(n.disableVertexAttribArray(R),O[R]=0)}function v(M,O,R,L,X,N,A){A===!0?n.vertexAttribIPointer(M,O,R,X,N):n.vertexAttribPointer(M,O,R,L,X,N)}function y(M,O,R,L){x();let X=L.attributes,N=R.getAttributes(),A=O.defaultAttributeValues;for(let V in N){let j=N[V];if(j.location>=0){let Q=X[V];if(Q===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(Q=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(Q=M.instanceColor)),Q!==void 0){let rt=Q.normalized,ot=Q.itemSize,nt=t.get(Q);if(nt===void 0)continue;let yt=nt.buffer,st=nt.type,Et=nt.bytesPerElement,Z=st===n.INT||st===n.UNSIGNED_INT||Q.gpuType===Qc;if(Q.isInterleavedBufferAttribute){let J=Q.data,dt=J.stride,H=Q.offset;if(J.isInstancedInterleavedBuffer){for(let Y=0;Y<j.locationSize;Y++)p(j.location+Y,J.meshPerAttribute);M.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Y=0;Y<j.locationSize;Y++)g(j.location+Y);n.bindBuffer(n.ARRAY_BUFFER,yt);for(let Y=0;Y<j.locationSize;Y++)v(j.location+Y,ot/j.locationSize,st,rt,dt*Et,(H+ot/j.locationSize*Y)*Et,Z)}else{if(Q.isInstancedBufferAttribute){for(let J=0;J<j.locationSize;J++)p(j.location+J,Q.meshPerAttribute);M.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let J=0;J<j.locationSize;J++)g(j.location+J);n.bindBuffer(n.ARRAY_BUFFER,yt);for(let J=0;J<j.locationSize;J++)v(j.location+J,ot/j.locationSize,st,rt,ot*Et,ot/j.locationSize*J*Et,Z)}}else if(A!==void 0){let rt=A[V];if(rt!==void 0)switch(rt.length){case 2:n.vertexAttrib2fv(j.location,rt);break;case 3:n.vertexAttrib3fv(j.location,rt);break;case 4:n.vertexAttrib4fv(j.location,rt);break;default:n.vertexAttrib1fv(j.location,rt)}}}}_()}function S(){D();for(let M in i){let O=i[M];for(let R in O){let L=O[R];for(let X in L)c(L[X].object),delete L[X];delete O[R]}delete i[M]}}function T(M){if(i[M.id]===void 0)return;let O=i[M.id];for(let R in O){let L=O[R];for(let X in L)c(L[X].object),delete L[X];delete O[R]}delete i[M.id]}function k(M){for(let O in i){let R=i[O];if(R[M.id]===void 0)continue;let L=R[M.id];for(let X in L)c(L[X].object),delete L[X];delete R[M.id]}}function D(){w(),o=!0,r!==s&&(r=s,u(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:w,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfProgram:k,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function Z1(n,t,e){let i;function s(u){i=u}function r(u,c){n.drawArrays(i,u,c),e.update(c,i,1)}function o(u,c,d){d!==0&&(n.drawArraysInstanced(i,u,c,d),e.update(c,i,d))}function a(u,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,u,0,c,0,d);let f=0;for(let m=0;m<d;m++)f+=c[m];e.update(f,i,1)}function l(u,c,d,h){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<u.length;m++)o(u[m],c[m],h[m]);else{f.multiDrawArraysInstancedWEBGL(i,u,0,c,0,h,0,d);let m=0;for(let x=0;x<d;x++)m+=c[x]*h[x];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function K1(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let k=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(k.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(k){return!(k!==Cn&&i.convert(k)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(k){let D=k===Br&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(k!==ni&&i.convert(k)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&k!==Qn&&!D)}function l(k){if(k==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";k="mediump"}return k==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp",c=l(u);c!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);let d=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=m>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:d,reverseDepthBuffer:h,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:S,maxSamples:T}}function q1(n){let t=this,e=null,i=0,s=!1,r=!1,o=new kn,a=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||i!==0||s;return s=h,i=d.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=c(d,h,0)},this.setState=function(d,h,f){let m=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,p=n.get(d);if(!s||m===null||m.length===0||r&&!g)r?c(null):u();else{let _=r?0:i,v=_*4,y=p.clippingState||null;l.value=y,y=c(m,h,v,f);for(let S=0;S!==v;++S)y[S]=e[S];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function u(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function c(d,h,f,m){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=f+x*4,_=h.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,y=f;v!==x;++v,y+=4)o.copy(d[v]).applyMatrix4(_,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function J1(n){let t=new WeakMap;function e(o,a){return a===Nl?o.mapping=Ns:a===Ul&&(o.mapping=Us),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Nl||a===Ul)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let u=new yc(l.height);return u.fromEquirectangularTexture(n,o),t.set(o,u),o.addEventListener("dispose",s),e(u.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Qo=class extends Ko{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,o=r+u*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Rs=4,Ou=[.125,.215,.35,.446,.526,.582],Xi=20,ml=new Qo,Nu=new te,gl=null,xl=0,yl=0,vl=!1,$i=(1+Math.sqrt(5))/2,ws=1/$i,Uu=[new it(-$i,ws,0),new it($i,ws,0),new it(-ws,0,$i),new it(ws,0,$i),new it(0,$i,-ws),new it(0,$i,ws),new it(-1,1,-1),new it(1,1,-1),new it(-1,1,1),new it(1,1,1)],ta=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){gl=this._renderer.getRenderTarget(),xl=this._renderer.getActiveCubeFace(),yl=this._renderer.getActiveMipmapLevel(),vl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(gl,xl,yl),this._renderer.xr.enabled=vl,t.scissorTest=!1,wo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ns||t.mapping===Us?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),gl=this._renderer.getRenderTarget(),xl=this._renderer.getActiveCubeFace(),yl=this._renderer.getActiveMipmapLevel(),vl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Bn,minFilter:Bn,generateMipmaps:!1,type:Br,format:Cn,colorSpace:Ys,depthBuffer:!1},s=Fu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fu(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Q1(r)),this._blurMaterial=tx(r,t,e)}return s}_compileMaterial(t){let e=new _e(this._lodPlanes[0],t);this._renderer.compile(e,ml)}_sceneToCubeUV(t,e,i,s){let a=new nn(90,1,e,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],c=this._renderer,d=c.autoClear,h=c.toneMapping;c.getClearColor(Nu),c.toneMapping=Ti,c.autoClear=!1;let f=new qi({name:"PMREM.Background",side:fn,depthWrite:!1,depthTest:!1}),m=new _e(new on,f),x=!1,g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,x=!0):(f.color.copy(Nu),x=!0);for(let p=0;p<6;p++){let _=p%3;_===0?(a.up.set(0,l[p],0),a.lookAt(u[p],0,0)):_===1?(a.up.set(0,0,l[p]),a.lookAt(0,u[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,u[p]));let v=this._cubeSize;wo(s,_*v,p>2?v:0,v,v),c.setRenderTarget(s),x&&c.render(m,a),c.render(t,a)}m.geometry.dispose(),m.material.dispose(),c.toneMapping=h,c.autoClear=d,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Ns||t.mapping===Us;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new _e(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;wo(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,ml)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Uu[(s-r-1)%Uu.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,u=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,d=new _e(this._lodPlanes[s],u),h=u.uniforms,f=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Xi-1),x=r/m,g=isFinite(r)?1+Math.floor(c*x):Xi;g>Xi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Xi}`);let p=[],_=0;for(let k=0;k<Xi;++k){let D=k/x,w=Math.exp(-D*D/2);p.push(w),k===0?_+=w:k<g&&(_+=2*w)}for(let k=0;k<p.length;k++)p[k]=p[k]/_;h.envMap.value=t.texture,h.samples.value=g,h.weights.value=p,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:v}=this;h.dTheta.value=m,h.mipInt.value=v-i;let y=this._sizeLods[s],S=3*y*(s>v-Rs?s-v+Rs:0),T=4*(this._cubeSize-y);wo(e,S,T,3*y,2*y),l.setRenderTarget(e),l.render(d,ml)}};function Q1(n){let t=[],e=[],i=[],s=n,r=n-Rs+1+Ou.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Rs?l=Ou[o-n+Rs-1]:o===0&&(l=0),i.push(l);let u=1/(a-2),c=-u,d=1+u,h=[c,c,d,c,d,d,c,c,d,d,c,d],f=6,m=6,x=3,g=2,p=1,_=new Float32Array(x*m*f),v=new Float32Array(g*m*f),y=new Float32Array(p*m*f);for(let T=0;T<f;T++){let k=T%3*2/3-1,D=T>2?0:-1,w=[k,D,0,k+2/3,D,0,k+2/3,D+1,0,k,D,0,k+2/3,D+1,0,k,D+1,0];_.set(w,x*m*T),v.set(h,g*m*T);let M=[T,T,T,T,T,T];y.set(M,p*m*T)}let S=new Ne;S.setAttribute("position",new je(_,x)),S.setAttribute("uv",new je(v,g)),S.setAttribute("faceIndex",new je(y,p)),t.push(S),s>Rs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Fu(n,t,e){let i=new si(n,t,e);return i.texture.mapping=pa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function wo(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function tx(n,t,e){let i=new Float32Array(Xi),s=new it(0,1,0);return new Gn({name:"SphericalGaussianBlur",defines:{n:Xi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:oh(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Bu(){return new Gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:oh(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Hu(){return new Gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:oh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Si,depthTest:!1,depthWrite:!1})}function oh(){return`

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
	`}function ex(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,u=l===Nl||l===Ul,c=l===Ns||l===Us;if(u||c){let d=t.get(a),h=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return e===null&&(e=new ta(n)),d=u?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let f=a.image;return u&&f&&f.height>0||c&&f&&s(f)?(e===null&&(e=new ta(n)),d=u?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0,u=6;for(let c=0;c<u;c++)a[c]!==void 0&&l++;return l===u}function r(a){let l=a.target;l.removeEventListener("dispose",r);let u=t.get(l);u!==void 0&&(t.delete(l),u.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function nx(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&yr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function ix(n,t,e,i){let s={},r=new WeakMap;function o(d){let h=d.target;h.index!==null&&t.remove(h.index);for(let m in h.attributes)t.remove(h.attributes[m]);for(let m in h.morphAttributes){let x=h.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)t.remove(x[g])}h.removeEventListener("dispose",o),delete s[h.id];let f=r.get(h);f&&(t.remove(f),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(d,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,e.memory.geometries++),h}function l(d){let h=d.attributes;for(let m in h)t.update(h[m],n.ARRAY_BUFFER);let f=d.morphAttributes;for(let m in f){let x=f[m];for(let g=0,p=x.length;g<p;g++)t.update(x[g],n.ARRAY_BUFFER)}}function u(d){let h=[],f=d.index,m=d.attributes.position,x=0;if(f!==null){let _=f.array;x=f.version;for(let v=0,y=_.length;v<y;v+=3){let S=_[v+0],T=_[v+1],k=_[v+2];h.push(S,T,T,k,k,S)}}else if(m!==void 0){let _=m.array;x=m.version;for(let v=0,y=_.length/3-1;v<y;v+=3){let S=v+0,T=v+1,k=v+2;h.push(S,T,T,k,k,S)}}else return;let g=new(Od(h)?Zo:Yo)(h,1);g.version=x;let p=r.get(d);p&&t.remove(p),r.set(d,g)}function c(d){let h=r.get(d);if(h){let f=d.index;f!==null&&h.version<f.version&&u(d)}else u(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:c}}function sx(n,t,e){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,f){n.drawElements(i,f,r,h*o),e.update(f,i,1)}function u(h,f,m){m!==0&&(n.drawElementsInstanced(i,f,r,h*o,m),e.update(f,i,m))}function c(h,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,h,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,i,1)}function d(h,f,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<h.length;p++)u(h[p]/o,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,r,h,0,x,0,m);let p=0;for(let _=0;_<m;_++)p+=f[_]*x[_];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=c,this.renderMultiDrawInstances=d}function rx(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function ox(n,t,e){let i=new WeakMap,s=new Re;function r(o,a,l){let u=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=c!==void 0?c.length:0,h=i.get(a);if(h===void 0||h.count!==d){let w=function(){k.dispose(),i.delete(a),a.removeEventListener("dispose",w)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],v=0;f===!0&&(v=1),m===!0&&(v=2),x===!0&&(v=3);let y=a.attributes.position.count*v,S=1;y>t.maxTextureSize&&(S=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let T=new Float32Array(y*S*4*d),k=new jo(T,y,S,d);k.type=Qn,k.needsUpdate=!0;let D=v*4;for(let M=0;M<d;M++){let O=g[M],R=p[M],L=_[M],X=y*S*4*M;for(let N=0;N<O.count;N++){let A=N*D;f===!0&&(s.fromBufferAttribute(O,N),T[X+A+0]=s.x,T[X+A+1]=s.y,T[X+A+2]=s.z,T[X+A+3]=0),m===!0&&(s.fromBufferAttribute(R,N),T[X+A+4]=s.x,T[X+A+5]=s.y,T[X+A+6]=s.z,T[X+A+7]=0),x===!0&&(s.fromBufferAttribute(L,N),T[X+A+8]=s.x,T[X+A+9]=s.y,T[X+A+10]=s.z,T[X+A+11]=L.itemSize===4?s.w:1)}}h={count:d,texture:k,size:new Pt(y,S)},i.set(a,h),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<u.length;x++)f+=u[x];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function ax(n,t,e,i){let s=new WeakMap;function r(l){let u=i.render.frame,c=l.geometry,d=t.get(l,c);if(s.get(d)!==u&&(t.update(d),s.set(d,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==u&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let h=l.skeleton;s.get(h)!==u&&(h.update(),s.set(h,u))}return d}function o(){s=new WeakMap}function a(l){let u=l.target;u.removeEventListener("dispose",a),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:r,dispose:o}}var ea=class extends pn{constructor(t,e,i,s,r,o,a,l,u,c=zs){if(c!==zs&&c!==Hs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&c===zs&&(i=Zi),i===void 0&&c===Hs&&(i=Bs),super(null,s,r,o,a,l,c,i,u),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Pn,this.minFilter=l!==void 0?l:Pn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Bd=new pn,Vu=new ea(1,1),Hd=new jo,Vd=new gc,Gd=new qo,Gu=[],$u=[],Wu=new Float32Array(16),Xu=new Float32Array(9),ju=new Float32Array(4);function Zs(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Gu[s];if(r===void 0&&(r=new Float32Array(s),Gu[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ue(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Fe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ga(n,t){let e=$u[t];e===void 0&&(e=new Int32Array(t),$u[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function lx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function cx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;n.uniform2fv(this.addr,t),Fe(e,t)}}function hx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;n.uniform3fv(this.addr,t),Fe(e,t)}}function ux(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;n.uniform4fv(this.addr,t),Fe(e,t)}}function dx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(Ue(e,i))return;ju.set(i),n.uniformMatrix2fv(this.addr,!1,ju),Fe(e,i)}}function fx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(Ue(e,i))return;Xu.set(i),n.uniformMatrix3fv(this.addr,!1,Xu),Fe(e,i)}}function px(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(Ue(e,i))return;Wu.set(i),n.uniformMatrix4fv(this.addr,!1,Wu),Fe(e,i)}}function mx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function gx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;n.uniform2iv(this.addr,t),Fe(e,t)}}function xx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;n.uniform3iv(this.addr,t),Fe(e,t)}}function yx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;n.uniform4iv(this.addr,t),Fe(e,t)}}function vx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function _x(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;n.uniform2uiv(this.addr,t),Fe(e,t)}}function bx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;n.uniform3uiv(this.addr,t),Fe(e,t)}}function Mx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;n.uniform4uiv(this.addr,t),Fe(e,t)}}function Ex(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Vu.compareFunction=Dd,r=Vu):r=Bd,e.setTexture2D(t||r,s)}function wx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Vd,s)}function Sx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Gd,s)}function Tx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Hd,s)}function Ax(n){switch(n){case 5126:return lx;case 35664:return cx;case 35665:return hx;case 35666:return ux;case 35674:return dx;case 35675:return fx;case 35676:return px;case 5124:case 35670:return mx;case 35667:case 35671:return gx;case 35668:case 35672:return xx;case 35669:case 35673:return yx;case 5125:return vx;case 36294:return _x;case 36295:return bx;case 36296:return Mx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ex;case 35679:case 36299:case 36307:return wx;case 35680:case 36300:case 36308:case 36293:return Sx;case 36289:case 36303:case 36311:case 36292:return Tx}}function kx(n,t){n.uniform1fv(this.addr,t)}function Rx(n,t){let e=Zs(t,this.size,2);n.uniform2fv(this.addr,e)}function Cx(n,t){let e=Zs(t,this.size,3);n.uniform3fv(this.addr,e)}function Px(n,t){let e=Zs(t,this.size,4);n.uniform4fv(this.addr,e)}function zx(n,t){let e=Zs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Ix(n,t){let e=Zs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Dx(n,t){let e=Zs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Lx(n,t){n.uniform1iv(this.addr,t)}function Ox(n,t){n.uniform2iv(this.addr,t)}function Nx(n,t){n.uniform3iv(this.addr,t)}function Ux(n,t){n.uniform4iv(this.addr,t)}function Fx(n,t){n.uniform1uiv(this.addr,t)}function Bx(n,t){n.uniform2uiv(this.addr,t)}function Hx(n,t){n.uniform3uiv(this.addr,t)}function Vx(n,t){n.uniform4uiv(this.addr,t)}function Gx(n,t,e){let i=this.cache,s=t.length,r=ga(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),Fe(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Bd,r[o])}function $x(n,t,e){let i=this.cache,s=t.length,r=ga(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),Fe(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Vd,r[o])}function Wx(n,t,e){let i=this.cache,s=t.length,r=ga(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),Fe(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Gd,r[o])}function Xx(n,t,e){let i=this.cache,s=t.length,r=ga(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),Fe(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Hd,r[o])}function jx(n){switch(n){case 5126:return kx;case 35664:return Rx;case 35665:return Cx;case 35666:return Px;case 35674:return zx;case 35675:return Ix;case 35676:return Dx;case 5124:case 35670:return Lx;case 35667:case 35671:return Ox;case 35668:case 35672:return Nx;case 35669:case 35673:return Ux;case 5125:return Fx;case 36294:return Bx;case 36295:return Hx;case 36296:return Vx;case 35678:case 36198:case 36298:case 36306:case 35682:return Gx;case 35679:case 36299:case 36307:return $x;case 35680:case 36300:case 36308:case 36293:return Wx;case 36289:case 36303:case 36311:case 36292:return Xx}}var vc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Ax(e.type)}},_c=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=jx(e.type)}},bc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},_l=/(\w+)(\])?(\[|\.)?/g;function Yu(n,t){n.seq.push(t),n.map[t.id]=t}function Yx(n,t,e){let i=n.name,s=i.length;for(_l.lastIndex=0;;){let r=_l.exec(i),o=_l.lastIndex,a=r[1],l=r[2]==="]",u=r[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===s){Yu(e,u===void 0?new vc(a,n,t):new _c(a,n,t));break}else{let d=e.map[a];d===void 0&&(d=new bc(a),Yu(e,d)),e=d}}}var Ls=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Yx(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Zu(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Zx=37297,Kx=0;function qx(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Ku=new qt;function Jx(n){re._getMatrix(Ku,re.workingColorSpace,n);let t=`mat3( ${Ku.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(n)){case ma:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function qu(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+qx(n.getShaderSource(t),o)}else return s}function Qx(n,t){let e=Jx(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ty(n,t){let e;switch(t){case hm:e="Linear";break;case um:e="Reinhard";break;case dm:e="Cineon";break;case fm:e="ACESFilmic";break;case mm:e="AgX";break;case gm:e="Neutral";break;case pm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var So=new it;function ey(){re.getLuminanceCoefficients(So);let n=So.x.toFixed(4),t=So.y.toFixed(4),e=So.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ny(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vr).join(`
`)}function iy(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function sy(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function vr(n){return n!==""}function Ju(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Qu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ry=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mc(n){return n.replace(ry,ay)}var oy=new Map;function ay(n,t){let e=Jt[t];if(e===void 0){let i=oy.get(t);if(i!==void 0)e=Jt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Mc(e)}var ly=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function td(n){return n.replace(ly,cy)}function cy(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ed(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function hy(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===_d?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Gp?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===qn&&(t="SHADOWMAP_TYPE_VSM"),t}function uy(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ns:case Us:t="ENVMAP_TYPE_CUBE";break;case pa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function dy(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Us&&(t="ENVMAP_MODE_REFRACTION"),t}function fy(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case bd:t="ENVMAP_BLENDING_MULTIPLY";break;case lm:t="ENVMAP_BLENDING_MIX";break;case cm:t="ENVMAP_BLENDING_ADD";break}return t}function py(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function my(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=hy(e),u=uy(e),c=dy(e),d=fy(e),h=py(e),f=ny(e),m=iy(r),x=s.createProgram(),g,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(vr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(vr).join(`
`),p.length>0&&(p+=`
`)):(g=[ed(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vr).join(`
`),p=[ed(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ti?"#define TONE_MAPPING":"",e.toneMapping!==Ti?Jt.tonemapping_pars_fragment:"",e.toneMapping!==Ti?ty("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,Qx("linearToOutputTexel",e.outputColorSpace),ey(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(vr).join(`
`)),o=Mc(o),o=Ju(o,e),o=Qu(o,e),a=Mc(a),a=Ju(a,e),a=Qu(a,e),o=td(o),a=td(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===pu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===pu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=_+g+o,y=_+p+a,S=Zu(s,s.VERTEX_SHADER,v),T=Zu(s,s.FRAGMENT_SHADER,y);s.attachShader(x,S),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function k(O){if(n.debug.checkShaderErrors){let R=s.getProgramInfoLog(x).trim(),L=s.getShaderInfoLog(S).trim(),X=s.getShaderInfoLog(T).trim(),N=!0,A=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,S,T);else{let V=qu(s,S,"vertex"),j=qu(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+R+`
`+V+`
`+j)}else R!==""?console.warn("THREE.WebGLProgram: Program Info Log:",R):(L===""||X==="")&&(A=!1);A&&(O.diagnostics={runnable:N,programLog:R,vertexShader:{log:L,prefix:g},fragmentShader:{log:X,prefix:p}})}s.deleteShader(S),s.deleteShader(T),D=new Ls(s,x),w=sy(s,x)}let D;this.getUniforms=function(){return D===void 0&&k(this),D};let w;this.getAttributes=function(){return w===void 0&&k(this),w};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,Zx)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Kx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=T,this}var gy=0,Ec=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new wc(t),e.set(t,i)),i}},wc=class{constructor(t){this.id=gy++,this.code=t,this.usedTimes=0}};function xy(n,t,e,i,s,r,o){let a=new Tr,l=new Ec,u=new Set,c=[],d=s.logarithmicDepthBuffer,h=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return u.add(w),w===0?"uv":`uv${w}`}function g(w,M,O,R,L){let X=R.fog,N=L.geometry,A=w.isMeshStandardMaterial?R.environment:null,V=(w.isMeshStandardMaterial?e:t).get(w.envMap||A),j=V&&V.mapping===pa?V.image.height:null,Q=m[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let rt=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ot=rt!==void 0?rt.length:0,nt=0;N.morphAttributes.position!==void 0&&(nt=1),N.morphAttributes.normal!==void 0&&(nt=2),N.morphAttributes.color!==void 0&&(nt=3);let yt,st,Et,Z;if(Q){let Bt=Un[Q];yt=Bt.vertexShader,st=Bt.fragmentShader}else yt=w.vertexShader,st=w.fragmentShader,l.update(w),Et=l.getVertexShaderID(w),Z=l.getFragmentShaderID(w);let J=n.getRenderTarget(),dt=n.state.buffers.depth.getReversed(),H=L.isInstancedMesh===!0,Y=L.isBatchedMesh===!0,et=!!w.map,P=!!w.matcap,K=!!V,C=!!w.aoMap,tt=!!w.lightMap,ht=!!w.bumpMap,Mt=!!w.normalMap,vt=!!w.displacementMap,Tt=!!w.emissiveMap,Ct=!!w.metalnessMap,G=!!w.roughnessMap,z=w.anisotropy>0,ft=w.clearcoat>0,bt=w.dispersion>0,At=w.iridescence>0,kt=w.sheen>0,Lt=w.transmission>0,Dt=z&&!!w.anisotropyMap,Ot=ft&&!!w.clearcoatMap,Yt=ft&&!!w.clearcoatNormalMap,W=ft&&!!w.clearcoatRoughnessMap,b=At&&!!w.iridescenceMap,E=At&&!!w.iridescenceThicknessMap,I=kt&&!!w.sheenColorMap,U=kt&&!!w.sheenRoughnessMap,B=!!w.specularMap,ut=!!w.specularColorMap,pt=!!w.specularIntensityMap,$=Lt&&!!w.transmissionMap,at=Lt&&!!w.thicknessMap,lt=!!w.gradientMap,q=!!w.alphaMap,mt=w.alphaTest>0,_t=!!w.alphaHash,zt=!!w.extensions,Ft=Ti;w.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Ft=n.toneMapping);let Xt={shaderID:Q,shaderType:w.type,shaderName:w.name,vertexShader:yt,fragmentShader:st,defines:w.defines,customVertexShaderID:Et,customFragmentShaderID:Z,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:Y,batchingColor:Y&&L._colorsTexture!==null,instancing:H,instancingColor:H&&L.instanceColor!==null,instancingMorph:H&&L.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:J===null?n.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Ys,alphaToCoverage:!!w.alphaToCoverage,map:et,matcap:P,envMap:K,envMapMode:K&&V.mapping,envMapCubeUVHeight:j,aoMap:C,lightMap:tt,bumpMap:ht,normalMap:Mt,displacementMap:h&&vt,emissiveMap:Tt,normalMapObjectSpace:Mt&&w.normalMapType===_m,normalMapTangentSpace:Mt&&w.normalMapType===Id,metalnessMap:Ct,roughnessMap:G,anisotropy:z,anisotropyMap:Dt,clearcoat:ft,clearcoatMap:Ot,clearcoatNormalMap:Yt,clearcoatRoughnessMap:W,dispersion:bt,iridescence:At,iridescenceMap:b,iridescenceThicknessMap:E,sheen:kt,sheenColorMap:I,sheenRoughnessMap:U,specularMap:B,specularColorMap:ut,specularIntensityMap:pt,transmission:Lt,transmissionMap:$,thicknessMap:at,gradientMap:lt,opaque:w.transparent===!1&&w.blending===Ps&&w.alphaToCoverage===!1,alphaMap:q,alphaTest:mt,alphaHash:_t,combine:w.combine,mapUv:et&&x(w.map.channel),aoMapUv:C&&x(w.aoMap.channel),lightMapUv:tt&&x(w.lightMap.channel),bumpMapUv:ht&&x(w.bumpMap.channel),normalMapUv:Mt&&x(w.normalMap.channel),displacementMapUv:vt&&x(w.displacementMap.channel),emissiveMapUv:Tt&&x(w.emissiveMap.channel),metalnessMapUv:Ct&&x(w.metalnessMap.channel),roughnessMapUv:G&&x(w.roughnessMap.channel),anisotropyMapUv:Dt&&x(w.anisotropyMap.channel),clearcoatMapUv:Ot&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:Yt&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:b&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:E&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:I&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:U&&x(w.sheenRoughnessMap.channel),specularMapUv:B&&x(w.specularMap.channel),specularColorMapUv:ut&&x(w.specularColorMap.channel),specularIntensityMapUv:pt&&x(w.specularIntensityMap.channel),transmissionMapUv:$&&x(w.transmissionMap.channel),thicknessMapUv:at&&x(w.thicknessMap.channel),alphaMapUv:q&&x(w.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Mt||z),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!N.attributes.uv&&(et||q),fog:!!X,useFog:w.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:dt,skinning:L.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:nt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&O.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ft,decodeVideoTexture:et&&w.map.isVideoTexture===!0&&re.getTransfer(w.map.colorSpace)===me,decodeVideoTextureEmissive:Tt&&w.emissiveMap.isVideoTexture===!0&&re.getTransfer(w.emissiveMap.colorSpace)===me,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Fn,flipSided:w.side===fn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:zt&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&w.extensions.multiDraw===!0||Y)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Xt.vertexUv1s=u.has(1),Xt.vertexUv2s=u.has(2),Xt.vertexUv3s=u.has(3),u.clear(),Xt}function p(w){let M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(let O in w.defines)M.push(O),M.push(w.defines[O]);return w.isRawShaderMaterial===!1&&(_(M,w),v(M,w),M.push(n.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function _(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function v(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function y(w){let M=m[w.type],O;if(M){let R=Un[M];O=a0.clone(R.uniforms)}else O=w.uniforms;return O}function S(w,M){let O;for(let R=0,L=c.length;R<L;R++){let X=c[R];if(X.cacheKey===M){O=X,++O.usedTimes;break}}return O===void 0&&(O=new my(n,M,w,r),c.push(O)),O}function T(w){if(--w.usedTimes===0){let M=c.indexOf(w);c[M]=c[c.length-1],c.pop(),w.destroy()}}function k(w){l.remove(w)}function D(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:S,releaseProgram:T,releaseShaderCache:k,programs:c,dispose:D}}function yy(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function vy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function nd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function id(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d,h,f,m,x,g){let p=n[t];return p===void 0?(p={id:d.id,object:d,geometry:h,material:f,groupOrder:m,renderOrder:d.renderOrder,z:x,group:g},n[t]=p):(p.id=d.id,p.object=d,p.geometry=h,p.material=f,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=x,p.group=g),t++,p}function a(d,h,f,m,x,g){let p=o(d,h,f,m,x,g);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(d,h,f,m,x,g){let p=o(d,h,f,m,x,g);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function u(d,h){e.length>1&&e.sort(d||vy),i.length>1&&i.sort(h||nd),s.length>1&&s.sort(h||nd)}function c(){for(let d=t,h=n.length;d<h;d++){let f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:c,sort:u}}function _y(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new id,n.set(i,[o])):s>=r.length?(o=new id,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function by(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new it,color:new te};break;case"SpotLight":e={position:new it,direction:new it,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new it,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new it,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new it,halfWidth:new it,halfHeight:new it};break}return n[t.id]=e,e}}}function My(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Ey=0;function wy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Sy(n){let t=new by,e=My(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new it);let s=new it,r=new ie,o=new ie;function a(u){let c=0,d=0,h=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,_=0,v=0,y=0,S=0,T=0,k=0;u.sort(wy);for(let w=0,M=u.length;w<M;w++){let O=u[w],R=O.color,L=O.intensity,X=O.distance,N=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)c+=R.r*L,d+=R.g*L,h+=R.b*L;else if(O.isLightProbe){for(let A=0;A<9;A++)i.probe[A].addScaledVector(O.sh.coefficients[A],L);k++}else if(O.isDirectionalLight){let A=t.get(O);if(A.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let V=O.shadow,j=e.get(O);j.shadowIntensity=V.intensity,j.shadowBias=V.bias,j.shadowNormalBias=V.normalBias,j.shadowRadius=V.radius,j.shadowMapSize=V.mapSize,i.directionalShadow[f]=j,i.directionalShadowMap[f]=N,i.directionalShadowMatrix[f]=O.shadow.matrix,_++}i.directional[f]=A,f++}else if(O.isSpotLight){let A=t.get(O);A.position.setFromMatrixPosition(O.matrixWorld),A.color.copy(R).multiplyScalar(L),A.distance=X,A.coneCos=Math.cos(O.angle),A.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),A.decay=O.decay,i.spot[x]=A;let V=O.shadow;if(O.map&&(i.spotLightMap[S]=O.map,S++,V.updateMatrices(O),O.castShadow&&T++),i.spotLightMatrix[x]=V.matrix,O.castShadow){let j=e.get(O);j.shadowIntensity=V.intensity,j.shadowBias=V.bias,j.shadowNormalBias=V.normalBias,j.shadowRadius=V.radius,j.shadowMapSize=V.mapSize,i.spotShadow[x]=j,i.spotShadowMap[x]=N,y++}x++}else if(O.isRectAreaLight){let A=t.get(O);A.color.copy(R).multiplyScalar(L),A.halfWidth.set(O.width*.5,0,0),A.halfHeight.set(0,O.height*.5,0),i.rectArea[g]=A,g++}else if(O.isPointLight){let A=t.get(O);if(A.color.copy(O.color).multiplyScalar(O.intensity),A.distance=O.distance,A.decay=O.decay,O.castShadow){let V=O.shadow,j=e.get(O);j.shadowIntensity=V.intensity,j.shadowBias=V.bias,j.shadowNormalBias=V.normalBias,j.shadowRadius=V.radius,j.shadowMapSize=V.mapSize,j.shadowCameraNear=V.camera.near,j.shadowCameraFar=V.camera.far,i.pointShadow[m]=j,i.pointShadowMap[m]=N,i.pointShadowMatrix[m]=O.shadow.matrix,v++}i.point[m]=A,m++}else if(O.isHemisphereLight){let A=t.get(O);A.skyColor.copy(O.color).multiplyScalar(L),A.groundColor.copy(O.groundColor).multiplyScalar(L),i.hemi[p]=A,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Nt.LTC_FLOAT_1,i.rectAreaLTC2=Nt.LTC_FLOAT_2):(i.rectAreaLTC1=Nt.LTC_HALF_1,i.rectAreaLTC2=Nt.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=d,i.ambient[2]=h;let D=i.hash;(D.directionalLength!==f||D.pointLength!==m||D.spotLength!==x||D.rectAreaLength!==g||D.hemiLength!==p||D.numDirectionalShadows!==_||D.numPointShadows!==v||D.numSpotShadows!==y||D.numSpotMaps!==S||D.numLightProbes!==k)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=y+S-T,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=k,D.directionalLength=f,D.pointLength=m,D.spotLength=x,D.rectAreaLength=g,D.hemiLength=p,D.numDirectionalShadows=_,D.numPointShadows=v,D.numSpotShadows=y,D.numSpotMaps=S,D.numLightProbes=k,i.version=Ey++)}function l(u,c){let d=0,h=0,f=0,m=0,x=0,g=c.matrixWorldInverse;for(let p=0,_=u.length;p<_;p++){let v=u[p];if(v.isDirectionalLight){let y=i.directional[d];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(v.isSpotLight){let y=i.spot[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),f++}else if(v.isRectAreaLight){let y=i.rectArea[m];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(v.isPointLight){let y=i.point[h];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),h++}else if(v.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:i}}function sd(n){let t=new Sy(n),e=[],i=[];function s(c){u.camera=c,e.length=0,i.length=0}function r(c){e.push(c)}function o(c){i.push(c)}function a(){t.setup(e)}function l(c){t.setupView(e,c)}let u={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Ty(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new sd(n),t.set(s,[a])):r>=o.length?(a=new sd(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Sc=class extends oi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ym,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Tc=class extends oi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Ay=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ky=`uniform sampler2D shadow_pass;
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
}`;function Ry(n,t,e){let i=new Ar,s=new Pt,r=new Pt,o=new Re,a=new Sc({depthPacking:vm}),l=new Tc,u={},c=e.maxTextureSize,d={[ki]:fn,[fn]:ki,[Fn]:Fn},h=new Gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pt},radius:{value:4}},vertexShader:Ay,fragmentShader:ky}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let m=new Ne;m.setAttribute("position",new je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new _e(m,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_d;let p=this.type;this.render=function(T,k,D){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let w=n.getRenderTarget(),M=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),R=n.state;R.setBlending(Si),R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let L=p!==qn&&this.type===qn,X=p===qn&&this.type!==qn;for(let N=0,A=T.length;N<A;N++){let V=T[N],j=V.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let Q=j.getFrameExtents();if(s.multiply(Q),r.copy(j.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/Q.x),s.x=r.x*Q.x,j.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/Q.y),s.y=r.y*Q.y,j.mapSize.y=r.y)),j.map===null||L===!0||X===!0){let ot=this.type!==qn?{minFilter:Pn,magFilter:Pn}:{};j.map!==null&&j.map.dispose(),j.map=new si(s.x,s.y,ot),j.map.texture.name=V.name+".shadowMap",j.camera.updateProjectionMatrix()}n.setRenderTarget(j.map),n.clear();let rt=j.getViewportCount();for(let ot=0;ot<rt;ot++){let nt=j.getViewport(ot);o.set(r.x*nt.x,r.y*nt.y,r.x*nt.z,r.y*nt.w),R.viewport(o),j.updateMatrices(V,ot),i=j.getFrustum(),y(k,D,j.camera,V,this.type)}j.isPointLightShadow!==!0&&this.type===qn&&_(j,D),j.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(w,M,O)};function _(T,k){let D=t.update(x);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new si(s.x,s.y)),h.uniforms.shadow_pass.value=T.map.texture,h.uniforms.resolution.value=T.mapSize,h.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(k,null,D,h,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(k,null,D,f,x,null)}function v(T,k,D,w){let M=null,O=D.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(O!==void 0)M=O;else if(M=D.isPointLight===!0?l:a,n.localClippingEnabled&&k.clipShadows===!0&&Array.isArray(k.clippingPlanes)&&k.clippingPlanes.length!==0||k.displacementMap&&k.displacementScale!==0||k.alphaMap&&k.alphaTest>0||k.map&&k.alphaTest>0){let R=M.uuid,L=k.uuid,X=u[R];X===void 0&&(X={},u[R]=X);let N=X[L];N===void 0&&(N=M.clone(),X[L]=N,k.addEventListener("dispose",S)),M=N}if(M.visible=k.visible,M.wireframe=k.wireframe,w===qn?M.side=k.shadowSide!==null?k.shadowSide:k.side:M.side=k.shadowSide!==null?k.shadowSide:d[k.side],M.alphaMap=k.alphaMap,M.alphaTest=k.alphaTest,M.map=k.map,M.clipShadows=k.clipShadows,M.clippingPlanes=k.clippingPlanes,M.clipIntersection=k.clipIntersection,M.displacementMap=k.displacementMap,M.displacementScale=k.displacementScale,M.displacementBias=k.displacementBias,M.wireframeLinewidth=k.wireframeLinewidth,M.linewidth=k.linewidth,D.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let R=n.properties.get(M);R.light=D}return M}function y(T,k,D,w,M){if(T.visible===!1)return;if(T.layers.test(k.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===qn)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,T.matrixWorld);let L=t.update(T),X=T.material;if(Array.isArray(X)){let N=L.groups;for(let A=0,V=N.length;A<V;A++){let j=N[A],Q=X[j.materialIndex];if(Q&&Q.visible){let rt=v(T,Q,w,M);T.onBeforeShadow(n,T,k,D,L,rt,j),n.renderBufferDirect(D,null,L,rt,T,j),T.onAfterShadow(n,T,k,D,L,rt,j)}}}else if(X.visible){let N=v(T,X,w,M);T.onBeforeShadow(n,T,k,D,L,N,null),n.renderBufferDirect(D,null,L,N,T,null),T.onAfterShadow(n,T,k,D,L,N,null)}}let R=T.children;for(let L=0,X=R.length;L<X;L++)y(R[L],k,D,w,M)}function S(T){T.target.removeEventListener("dispose",S);for(let D in u){let w=u[D],M=T.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}var Cy={[Cl]:Pl,[zl]:Ll,[Il]:Ol,[Os]:Dl,[Pl]:Cl,[Ll]:zl,[Ol]:Il,[Dl]:Os};function Py(n,t){function e(){let $=!1,at=new Re,lt=null,q=new Re(0,0,0,0);return{setMask:function(mt){lt!==mt&&!$&&(n.colorMask(mt,mt,mt,mt),lt=mt)},setLocked:function(mt){$=mt},setClear:function(mt,_t,zt,Ft,Xt){Xt===!0&&(mt*=Ft,_t*=Ft,zt*=Ft),at.set(mt,_t,zt,Ft),q.equals(at)===!1&&(n.clearColor(mt,_t,zt,Ft),q.copy(at))},reset:function(){$=!1,lt=null,q.set(-1,0,0,0)}}}function i(){let $=!1,at=!1,lt=null,q=null,mt=null;return{setReversed:function(_t){if(at!==_t){let zt=t.get("EXT_clip_control");at?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT);let Ft=mt;mt=null,this.setClear(Ft)}at=_t},getReversed:function(){return at},setTest:function(_t){_t?J(n.DEPTH_TEST):dt(n.DEPTH_TEST)},setMask:function(_t){lt!==_t&&!$&&(n.depthMask(_t),lt=_t)},setFunc:function(_t){if(at&&(_t=Cy[_t]),q!==_t){switch(_t){case Cl:n.depthFunc(n.NEVER);break;case Pl:n.depthFunc(n.ALWAYS);break;case zl:n.depthFunc(n.LESS);break;case Os:n.depthFunc(n.LEQUAL);break;case Il:n.depthFunc(n.EQUAL);break;case Dl:n.depthFunc(n.GEQUAL);break;case Ll:n.depthFunc(n.GREATER);break;case Ol:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}q=_t}},setLocked:function(_t){$=_t},setClear:function(_t){mt!==_t&&(at&&(_t=1-_t),n.clearDepth(_t),mt=_t)},reset:function(){$=!1,lt=null,q=null,mt=null,at=!1}}}function s(){let $=!1,at=null,lt=null,q=null,mt=null,_t=null,zt=null,Ft=null,Xt=null;return{setTest:function(Bt){$||(Bt?J(n.STENCIL_TEST):dt(n.STENCIL_TEST))},setMask:function(Bt){at!==Bt&&!$&&(n.stencilMask(Bt),at=Bt)},setFunc:function(Bt,ne,ye){(lt!==Bt||q!==ne||mt!==ye)&&(n.stencilFunc(Bt,ne,ye),lt=Bt,q=ne,mt=ye)},setOp:function(Bt,ne,ye){(_t!==Bt||zt!==ne||Ft!==ye)&&(n.stencilOp(Bt,ne,ye),_t=Bt,zt=ne,Ft=ye)},setLocked:function(Bt){$=Bt},setClear:function(Bt){Xt!==Bt&&(n.clearStencil(Bt),Xt=Bt)},reset:function(){$=!1,at=null,lt=null,q=null,mt=null,_t=null,zt=null,Ft=null,Xt=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,u=new WeakMap,c={},d={},h=new WeakMap,f=[],m=null,x=!1,g=null,p=null,_=null,v=null,y=null,S=null,T=null,k=new te(0,0,0),D=0,w=!1,M=null,O=null,R=null,L=null,X=null,N=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,V=0,j=n.getParameter(n.VERSION);j.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(j)[1]),A=V>=1):j.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),A=V>=2);let Q=null,rt={},ot=n.getParameter(n.SCISSOR_BOX),nt=n.getParameter(n.VIEWPORT),yt=new Re().fromArray(ot),st=new Re().fromArray(nt);function Et($,at,lt,q){let mt=new Uint8Array(4),_t=n.createTexture();n.bindTexture($,_t),n.texParameteri($,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri($,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let zt=0;zt<lt;zt++)$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?n.texImage3D(at,0,n.RGBA,1,1,q,0,n.RGBA,n.UNSIGNED_BYTE,mt):n.texImage2D(at+zt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,mt);return _t}let Z={};Z[n.TEXTURE_2D]=Et(n.TEXTURE_2D,n.TEXTURE_2D,1),Z[n.TEXTURE_CUBE_MAP]=Et(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[n.TEXTURE_2D_ARRAY]=Et(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Z[n.TEXTURE_3D]=Et(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(n.DEPTH_TEST),o.setFunc(Os),ht(!1),Mt(ou),J(n.CULL_FACE),C(Si);function J($){c[$]!==!0&&(n.enable($),c[$]=!0)}function dt($){c[$]!==!1&&(n.disable($),c[$]=!1)}function H($,at){return d[$]!==at?(n.bindFramebuffer($,at),d[$]=at,$===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=at),$===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=at),!0):!1}function Y($,at){let lt=f,q=!1;if($){lt=h.get(at),lt===void 0&&(lt=[],h.set(at,lt));let mt=$.textures;if(lt.length!==mt.length||lt[0]!==n.COLOR_ATTACHMENT0){for(let _t=0,zt=mt.length;_t<zt;_t++)lt[_t]=n.COLOR_ATTACHMENT0+_t;lt.length=mt.length,q=!0}}else lt[0]!==n.BACK&&(lt[0]=n.BACK,q=!0);q&&n.drawBuffers(lt)}function et($){return m!==$?(n.useProgram($),m=$,!0):!1}let P={[Wi]:n.FUNC_ADD,[Wp]:n.FUNC_SUBTRACT,[Xp]:n.FUNC_REVERSE_SUBTRACT};P[jp]=n.MIN,P[Yp]=n.MAX;let K={[Zp]:n.ZERO,[Kp]:n.ONE,[qp]:n.SRC_COLOR,[kl]:n.SRC_ALPHA,[im]:n.SRC_ALPHA_SATURATE,[em]:n.DST_COLOR,[Qp]:n.DST_ALPHA,[Jp]:n.ONE_MINUS_SRC_COLOR,[Rl]:n.ONE_MINUS_SRC_ALPHA,[nm]:n.ONE_MINUS_DST_COLOR,[tm]:n.ONE_MINUS_DST_ALPHA,[sm]:n.CONSTANT_COLOR,[rm]:n.ONE_MINUS_CONSTANT_COLOR,[om]:n.CONSTANT_ALPHA,[am]:n.ONE_MINUS_CONSTANT_ALPHA};function C($,at,lt,q,mt,_t,zt,Ft,Xt,Bt){if($===Si){x===!0&&(dt(n.BLEND),x=!1);return}if(x===!1&&(J(n.BLEND),x=!0),$!==$p){if($!==g||Bt!==w){if((p!==Wi||y!==Wi)&&(n.blendEquation(n.FUNC_ADD),p=Wi,y=Wi),Bt)switch($){case Ps:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case au:n.blendFunc(n.ONE,n.ONE);break;case lu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case cu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case Ps:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case au:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case lu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case cu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}_=null,v=null,S=null,T=null,k.set(0,0,0),D=0,g=$,w=Bt}return}mt=mt||at,_t=_t||lt,zt=zt||q,(at!==p||mt!==y)&&(n.blendEquationSeparate(P[at],P[mt]),p=at,y=mt),(lt!==_||q!==v||_t!==S||zt!==T)&&(n.blendFuncSeparate(K[lt],K[q],K[_t],K[zt]),_=lt,v=q,S=_t,T=zt),(Ft.equals(k)===!1||Xt!==D)&&(n.blendColor(Ft.r,Ft.g,Ft.b,Xt),k.copy(Ft),D=Xt),g=$,w=!1}function tt($,at){$.side===Fn?dt(n.CULL_FACE):J(n.CULL_FACE);let lt=$.side===fn;at&&(lt=!lt),ht(lt),$.blending===Ps&&$.transparent===!1?C(Si):C($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),o.setFunc($.depthFunc),o.setTest($.depthTest),o.setMask($.depthWrite),r.setMask($.colorWrite);let q=$.stencilWrite;a.setTest(q),q&&(a.setMask($.stencilWriteMask),a.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),a.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),Tt($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?J(n.SAMPLE_ALPHA_TO_COVERAGE):dt(n.SAMPLE_ALPHA_TO_COVERAGE)}function ht($){M!==$&&($?n.frontFace(n.CW):n.frontFace(n.CCW),M=$)}function Mt($){$!==Hp?(J(n.CULL_FACE),$!==O&&($===ou?n.cullFace(n.BACK):$===Vp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):dt(n.CULL_FACE),O=$}function vt($){$!==R&&(A&&n.lineWidth($),R=$)}function Tt($,at,lt){$?(J(n.POLYGON_OFFSET_FILL),(L!==at||X!==lt)&&(n.polygonOffset(at,lt),L=at,X=lt)):dt(n.POLYGON_OFFSET_FILL)}function Ct($){$?J(n.SCISSOR_TEST):dt(n.SCISSOR_TEST)}function G($){$===void 0&&($=n.TEXTURE0+N-1),Q!==$&&(n.activeTexture($),Q=$)}function z($,at,lt){lt===void 0&&(Q===null?lt=n.TEXTURE0+N-1:lt=Q);let q=rt[lt];q===void 0&&(q={type:void 0,texture:void 0},rt[lt]=q),(q.type!==$||q.texture!==at)&&(Q!==lt&&(n.activeTexture(lt),Q=lt),n.bindTexture($,at||Z[$]),q.type=$,q.texture=at)}function ft(){let $=rt[Q];$!==void 0&&$.type!==void 0&&(n.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function bt(){try{n.compressedTexImage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function At(){try{n.compressedTexImage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function kt(){try{n.texSubImage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Lt(){try{n.texSubImage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Dt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ot(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Yt(){try{n.texStorage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function W(){try{n.texStorage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function b(){try{n.texImage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function E(){try{n.texImage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function I($){yt.equals($)===!1&&(n.scissor($.x,$.y,$.z,$.w),yt.copy($))}function U($){st.equals($)===!1&&(n.viewport($.x,$.y,$.z,$.w),st.copy($))}function B($,at){let lt=u.get(at);lt===void 0&&(lt=new WeakMap,u.set(at,lt));let q=lt.get($);q===void 0&&(q=n.getUniformBlockIndex(at,$.name),lt.set($,q))}function ut($,at){let q=u.get(at).get($);l.get(at)!==q&&(n.uniformBlockBinding(at,q,$.__bindingPointIndex),l.set(at,q))}function pt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},Q=null,rt={},d={},h=new WeakMap,f=[],m=null,x=!1,g=null,p=null,_=null,v=null,y=null,S=null,T=null,k=new te(0,0,0),D=0,w=!1,M=null,O=null,R=null,L=null,X=null,yt.set(0,0,n.canvas.width,n.canvas.height),st.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:dt,bindFramebuffer:H,drawBuffers:Y,useProgram:et,setBlending:C,setMaterial:tt,setFlipSided:ht,setCullFace:Mt,setLineWidth:vt,setPolygonOffset:Tt,setScissorTest:Ct,activeTexture:G,bindTexture:z,unbindTexture:ft,compressedTexImage2D:bt,compressedTexImage3D:At,texImage2D:b,texImage3D:E,updateUBOMapping:B,uniformBlockBinding:ut,texStorage2D:Yt,texStorage3D:W,texSubImage2D:kt,texSubImage3D:Lt,compressedTexSubImage2D:Dt,compressedTexSubImage3D:Ot,scissor:I,viewport:U,reset:pt}}function rd(n,t,e,i){let s=zy(i);switch(e){case Td:return n*t;case kd:return n*t;case Rd:return n*t*2;case Cd:return n*t/s.components*s.byteLength;case nh:return n*t/s.components*s.byteLength;case Pd:return n*t*2/s.components*s.byteLength;case ih:return n*t*2/s.components*s.byteLength;case Ad:return n*t*3/s.components*s.byteLength;case Cn:return n*t*4/s.components*s.byteLength;case sh:return n*t*4/s.components*s.byteLength;case Uo:case Fo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Bo:case Ho:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Hl:case Gl:return Math.max(n,16)*Math.max(t,8)/4;case Bl:case Vl:return Math.max(n,8)*Math.max(t,8)/2;case $l:case Wl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Xl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case jl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Yl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Zl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ql:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Jl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ql:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case tc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case ec:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case nc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case ic:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case sc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case rc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case oc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Vo:case ac:case lc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case zd:case cc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case hc:case uc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function zy(n){switch(n){case ni:case Ed:return{byteLength:1,components:1};case wr:case wd:case Br:return{byteLength:2,components:1};case th:case eh:return{byteLength:2,components:4};case Zi:case Qc:case Qn:return{byteLength:4,components:1};case Sd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Iy(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Pt,c=new WeakMap,d,h=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(G,z){return f?new OffscreenCanvas(G,z):Wo("canvas")}function x(G,z,ft){let bt=1,At=Ct(G);if((At.width>ft||At.height>ft)&&(bt=ft/Math.max(At.width,At.height)),bt<1)if(typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&G instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&G instanceof ImageBitmap||typeof VideoFrame<"u"&&G instanceof VideoFrame){let kt=Math.floor(bt*At.width),Lt=Math.floor(bt*At.height);d===void 0&&(d=m(kt,Lt));let Dt=z?m(kt,Lt):d;return Dt.width=kt,Dt.height=Lt,Dt.getContext("2d").drawImage(G,0,0,kt,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+At.width+"x"+At.height+") to ("+kt+"x"+Lt+")."),Dt}else return"data"in G&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+At.width+"x"+At.height+")."),G;return G}function g(G){return G.generateMipmaps}function p(G){n.generateMipmap(G)}function _(G){return G.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:G.isWebGL3DRenderTarget?n.TEXTURE_3D:G.isWebGLArrayRenderTarget||G.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(G,z,ft,bt,At=!1){if(G!==null){if(n[G]!==void 0)return n[G];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+G+"'")}let kt=z;if(z===n.RED&&(ft===n.FLOAT&&(kt=n.R32F),ft===n.HALF_FLOAT&&(kt=n.R16F),ft===n.UNSIGNED_BYTE&&(kt=n.R8)),z===n.RED_INTEGER&&(ft===n.UNSIGNED_BYTE&&(kt=n.R8UI),ft===n.UNSIGNED_SHORT&&(kt=n.R16UI),ft===n.UNSIGNED_INT&&(kt=n.R32UI),ft===n.BYTE&&(kt=n.R8I),ft===n.SHORT&&(kt=n.R16I),ft===n.INT&&(kt=n.R32I)),z===n.RG&&(ft===n.FLOAT&&(kt=n.RG32F),ft===n.HALF_FLOAT&&(kt=n.RG16F),ft===n.UNSIGNED_BYTE&&(kt=n.RG8)),z===n.RG_INTEGER&&(ft===n.UNSIGNED_BYTE&&(kt=n.RG8UI),ft===n.UNSIGNED_SHORT&&(kt=n.RG16UI),ft===n.UNSIGNED_INT&&(kt=n.RG32UI),ft===n.BYTE&&(kt=n.RG8I),ft===n.SHORT&&(kt=n.RG16I),ft===n.INT&&(kt=n.RG32I)),z===n.RGB_INTEGER&&(ft===n.UNSIGNED_BYTE&&(kt=n.RGB8UI),ft===n.UNSIGNED_SHORT&&(kt=n.RGB16UI),ft===n.UNSIGNED_INT&&(kt=n.RGB32UI),ft===n.BYTE&&(kt=n.RGB8I),ft===n.SHORT&&(kt=n.RGB16I),ft===n.INT&&(kt=n.RGB32I)),z===n.RGBA_INTEGER&&(ft===n.UNSIGNED_BYTE&&(kt=n.RGBA8UI),ft===n.UNSIGNED_SHORT&&(kt=n.RGBA16UI),ft===n.UNSIGNED_INT&&(kt=n.RGBA32UI),ft===n.BYTE&&(kt=n.RGBA8I),ft===n.SHORT&&(kt=n.RGBA16I),ft===n.INT&&(kt=n.RGBA32I)),z===n.RGB&&ft===n.UNSIGNED_INT_5_9_9_9_REV&&(kt=n.RGB9_E5),z===n.RGBA){let Lt=At?ma:re.getTransfer(bt);ft===n.FLOAT&&(kt=n.RGBA32F),ft===n.HALF_FLOAT&&(kt=n.RGBA16F),ft===n.UNSIGNED_BYTE&&(kt=Lt===me?n.SRGB8_ALPHA8:n.RGBA8),ft===n.UNSIGNED_SHORT_4_4_4_4&&(kt=n.RGBA4),ft===n.UNSIGNED_SHORT_5_5_5_1&&(kt=n.RGB5_A1)}return(kt===n.R16F||kt===n.R32F||kt===n.RG16F||kt===n.RG32F||kt===n.RGBA16F||kt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),kt}function y(G,z){let ft;return G?z===null||z===Zi||z===Bs?ft=n.DEPTH24_STENCIL8:z===Qn?ft=n.DEPTH32F_STENCIL8:z===wr&&(ft=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):z===null||z===Zi||z===Bs?ft=n.DEPTH_COMPONENT24:z===Qn?ft=n.DEPTH_COMPONENT32F:z===wr&&(ft=n.DEPTH_COMPONENT16),ft}function S(G,z){return g(G)===!0||G.isFramebufferTexture&&G.minFilter!==Pn&&G.minFilter!==Bn?Math.log2(Math.max(z.width,z.height))+1:G.mipmaps!==void 0&&G.mipmaps.length>0?G.mipmaps.length:G.isCompressedTexture&&Array.isArray(G.image)?z.mipmaps.length:1}function T(G){let z=G.target;z.removeEventListener("dispose",T),D(z),z.isVideoTexture&&c.delete(z)}function k(G){let z=G.target;z.removeEventListener("dispose",k),M(z)}function D(G){let z=i.get(G);if(z.__webglInit===void 0)return;let ft=G.source,bt=h.get(ft);if(bt){let At=bt[z.__cacheKey];At.usedTimes--,At.usedTimes===0&&w(G),Object.keys(bt).length===0&&h.delete(ft)}i.remove(G)}function w(G){let z=i.get(G);n.deleteTexture(z.__webglTexture);let ft=G.source,bt=h.get(ft);delete bt[z.__cacheKey],o.memory.textures--}function M(G){let z=i.get(G);if(G.depthTexture&&(G.depthTexture.dispose(),i.remove(G.depthTexture)),G.isWebGLCubeRenderTarget)for(let bt=0;bt<6;bt++){if(Array.isArray(z.__webglFramebuffer[bt]))for(let At=0;At<z.__webglFramebuffer[bt].length;At++)n.deleteFramebuffer(z.__webglFramebuffer[bt][At]);else n.deleteFramebuffer(z.__webglFramebuffer[bt]);z.__webglDepthbuffer&&n.deleteRenderbuffer(z.__webglDepthbuffer[bt])}else{if(Array.isArray(z.__webglFramebuffer))for(let bt=0;bt<z.__webglFramebuffer.length;bt++)n.deleteFramebuffer(z.__webglFramebuffer[bt]);else n.deleteFramebuffer(z.__webglFramebuffer);if(z.__webglDepthbuffer&&n.deleteRenderbuffer(z.__webglDepthbuffer),z.__webglMultisampledFramebuffer&&n.deleteFramebuffer(z.__webglMultisampledFramebuffer),z.__webglColorRenderbuffer)for(let bt=0;bt<z.__webglColorRenderbuffer.length;bt++)z.__webglColorRenderbuffer[bt]&&n.deleteRenderbuffer(z.__webglColorRenderbuffer[bt]);z.__webglDepthRenderbuffer&&n.deleteRenderbuffer(z.__webglDepthRenderbuffer)}let ft=G.textures;for(let bt=0,At=ft.length;bt<At;bt++){let kt=i.get(ft[bt]);kt.__webglTexture&&(n.deleteTexture(kt.__webglTexture),o.memory.textures--),i.remove(ft[bt])}i.remove(G)}let O=0;function R(){O=0}function L(){let G=O;return G>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+G+" texture units while this GPU supports only "+s.maxTextures),O+=1,G}function X(G){let z=[];return z.push(G.wrapS),z.push(G.wrapT),z.push(G.wrapR||0),z.push(G.magFilter),z.push(G.minFilter),z.push(G.anisotropy),z.push(G.internalFormat),z.push(G.format),z.push(G.type),z.push(G.generateMipmaps),z.push(G.premultiplyAlpha),z.push(G.flipY),z.push(G.unpackAlignment),z.push(G.colorSpace),z.join()}function N(G,z){let ft=i.get(G);if(G.isVideoTexture&&vt(G),G.isRenderTargetTexture===!1&&G.version>0&&ft.__version!==G.version){let bt=G.image;if(bt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(bt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{st(ft,G,z);return}}e.bindTexture(n.TEXTURE_2D,ft.__webglTexture,n.TEXTURE0+z)}function A(G,z){let ft=i.get(G);if(G.version>0&&ft.__version!==G.version){st(ft,G,z);return}e.bindTexture(n.TEXTURE_2D_ARRAY,ft.__webglTexture,n.TEXTURE0+z)}function V(G,z){let ft=i.get(G);if(G.version>0&&ft.__version!==G.version){st(ft,G,z);return}e.bindTexture(n.TEXTURE_3D,ft.__webglTexture,n.TEXTURE0+z)}function j(G,z){let ft=i.get(G);if(G.version>0&&ft.__version!==G.version){Et(ft,G,z);return}e.bindTexture(n.TEXTURE_CUBE_MAP,ft.__webglTexture,n.TEXTURE0+z)}let Q={[Fs]:n.REPEAT,[ji]:n.CLAMP_TO_EDGE,[Fl]:n.MIRRORED_REPEAT},rt={[Pn]:n.NEAREST,[xm]:n.NEAREST_MIPMAP_NEAREST,[so]:n.NEAREST_MIPMAP_LINEAR,[Bn]:n.LINEAR,[ja]:n.LINEAR_MIPMAP_NEAREST,[Yi]:n.LINEAR_MIPMAP_LINEAR},ot={[bm]:n.NEVER,[Am]:n.ALWAYS,[Mm]:n.LESS,[Dd]:n.LEQUAL,[Em]:n.EQUAL,[Tm]:n.GEQUAL,[wm]:n.GREATER,[Sm]:n.NOTEQUAL};function nt(G,z){if(z.type===Qn&&t.has("OES_texture_float_linear")===!1&&(z.magFilter===Bn||z.magFilter===ja||z.magFilter===so||z.magFilter===Yi||z.minFilter===Bn||z.minFilter===ja||z.minFilter===so||z.minFilter===Yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(G,n.TEXTURE_WRAP_S,Q[z.wrapS]),n.texParameteri(G,n.TEXTURE_WRAP_T,Q[z.wrapT]),(G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY)&&n.texParameteri(G,n.TEXTURE_WRAP_R,Q[z.wrapR]),n.texParameteri(G,n.TEXTURE_MAG_FILTER,rt[z.magFilter]),n.texParameteri(G,n.TEXTURE_MIN_FILTER,rt[z.minFilter]),z.compareFunction&&(n.texParameteri(G,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(G,n.TEXTURE_COMPARE_FUNC,ot[z.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(z.magFilter===Pn||z.minFilter!==so&&z.minFilter!==Yi||z.type===Qn&&t.has("OES_texture_float_linear")===!1)return;if(z.anisotropy>1||i.get(z).__currentAnisotropy){let ft=t.get("EXT_texture_filter_anisotropic");n.texParameterf(G,ft.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(z.anisotropy,s.getMaxAnisotropy())),i.get(z).__currentAnisotropy=z.anisotropy}}}function yt(G,z){let ft=!1;G.__webglInit===void 0&&(G.__webglInit=!0,z.addEventListener("dispose",T));let bt=z.source,At=h.get(bt);At===void 0&&(At={},h.set(bt,At));let kt=X(z);if(kt!==G.__cacheKey){At[kt]===void 0&&(At[kt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,ft=!0),At[kt].usedTimes++;let Lt=At[G.__cacheKey];Lt!==void 0&&(At[G.__cacheKey].usedTimes--,Lt.usedTimes===0&&w(z)),G.__cacheKey=kt,G.__webglTexture=At[kt].texture}return ft}function st(G,z,ft){let bt=n.TEXTURE_2D;(z.isDataArrayTexture||z.isCompressedArrayTexture)&&(bt=n.TEXTURE_2D_ARRAY),z.isData3DTexture&&(bt=n.TEXTURE_3D);let At=yt(G,z),kt=z.source;e.bindTexture(bt,G.__webglTexture,n.TEXTURE0+ft);let Lt=i.get(kt);if(kt.version!==Lt.__version||At===!0){e.activeTexture(n.TEXTURE0+ft);let Dt=re.getPrimaries(re.workingColorSpace),Ot=z.colorSpace===wi?null:re.getPrimaries(z.colorSpace),Yt=z.colorSpace===wi||Dt===Ot?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,z.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,z.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let W=x(z.image,!1,s.maxTextureSize);W=Tt(z,W);let b=r.convert(z.format,z.colorSpace),E=r.convert(z.type),I=v(z.internalFormat,b,E,z.colorSpace,z.isVideoTexture);nt(bt,z);let U,B=z.mipmaps,ut=z.isVideoTexture!==!0,pt=Lt.__version===void 0||At===!0,$=kt.dataReady,at=S(z,W);if(z.isDepthTexture)I=y(z.format===Hs,z.type),pt&&(ut?e.texStorage2D(n.TEXTURE_2D,1,I,W.width,W.height):e.texImage2D(n.TEXTURE_2D,0,I,W.width,W.height,0,b,E,null));else if(z.isDataTexture)if(B.length>0){ut&&pt&&e.texStorage2D(n.TEXTURE_2D,at,I,B[0].width,B[0].height);for(let lt=0,q=B.length;lt<q;lt++)U=B[lt],ut?$&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,U.width,U.height,b,E,U.data):e.texImage2D(n.TEXTURE_2D,lt,I,U.width,U.height,0,b,E,U.data);z.generateMipmaps=!1}else ut?(pt&&e.texStorage2D(n.TEXTURE_2D,at,I,W.width,W.height),$&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,W.width,W.height,b,E,W.data)):e.texImage2D(n.TEXTURE_2D,0,I,W.width,W.height,0,b,E,W.data);else if(z.isCompressedTexture)if(z.isCompressedArrayTexture){ut&&pt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,at,I,B[0].width,B[0].height,W.depth);for(let lt=0,q=B.length;lt<q;lt++)if(U=B[lt],z.format!==Cn)if(b!==null)if(ut){if($)if(z.layerUpdates.size>0){let mt=rd(U.width,U.height,z.format,z.type);for(let _t of z.layerUpdates){let zt=U.data.subarray(_t*mt/U.data.BYTES_PER_ELEMENT,(_t+1)*mt/U.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,_t,U.width,U.height,1,b,zt)}z.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,0,U.width,U.height,W.depth,b,U.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,lt,I,U.width,U.height,W.depth,0,U.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ut?$&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,0,U.width,U.height,W.depth,b,E,U.data):e.texImage3D(n.TEXTURE_2D_ARRAY,lt,I,U.width,U.height,W.depth,0,b,E,U.data)}else{ut&&pt&&e.texStorage2D(n.TEXTURE_2D,at,I,B[0].width,B[0].height);for(let lt=0,q=B.length;lt<q;lt++)U=B[lt],z.format!==Cn?b!==null?ut?$&&e.compressedTexSubImage2D(n.TEXTURE_2D,lt,0,0,U.width,U.height,b,U.data):e.compressedTexImage2D(n.TEXTURE_2D,lt,I,U.width,U.height,0,U.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ut?$&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,U.width,U.height,b,E,U.data):e.texImage2D(n.TEXTURE_2D,lt,I,U.width,U.height,0,b,E,U.data)}else if(z.isDataArrayTexture)if(ut){if(pt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,at,I,W.width,W.height,W.depth),$)if(z.layerUpdates.size>0){let lt=rd(W.width,W.height,z.format,z.type);for(let q of z.layerUpdates){let mt=W.data.subarray(q*lt/W.data.BYTES_PER_ELEMENT,(q+1)*lt/W.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,q,W.width,W.height,1,b,E,mt)}z.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,W.width,W.height,W.depth,b,E,W.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,I,W.width,W.height,W.depth,0,b,E,W.data);else if(z.isData3DTexture)ut?(pt&&e.texStorage3D(n.TEXTURE_3D,at,I,W.width,W.height,W.depth),$&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,W.width,W.height,W.depth,b,E,W.data)):e.texImage3D(n.TEXTURE_3D,0,I,W.width,W.height,W.depth,0,b,E,W.data);else if(z.isFramebufferTexture){if(pt)if(ut)e.texStorage2D(n.TEXTURE_2D,at,I,W.width,W.height);else{let lt=W.width,q=W.height;for(let mt=0;mt<at;mt++)e.texImage2D(n.TEXTURE_2D,mt,I,lt,q,0,b,E,null),lt>>=1,q>>=1}}else if(B.length>0){if(ut&&pt){let lt=Ct(B[0]);e.texStorage2D(n.TEXTURE_2D,at,I,lt.width,lt.height)}for(let lt=0,q=B.length;lt<q;lt++)U=B[lt],ut?$&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,b,E,U):e.texImage2D(n.TEXTURE_2D,lt,I,b,E,U);z.generateMipmaps=!1}else if(ut){if(pt){let lt=Ct(W);e.texStorage2D(n.TEXTURE_2D,at,I,lt.width,lt.height)}$&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,b,E,W)}else e.texImage2D(n.TEXTURE_2D,0,I,b,E,W);g(z)&&p(bt),Lt.__version=kt.version,z.onUpdate&&z.onUpdate(z)}G.__version=z.version}function Et(G,z,ft){if(z.image.length!==6)return;let bt=yt(G,z),At=z.source;e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+ft);let kt=i.get(At);if(At.version!==kt.__version||bt===!0){e.activeTexture(n.TEXTURE0+ft);let Lt=re.getPrimaries(re.workingColorSpace),Dt=z.colorSpace===wi?null:re.getPrimaries(z.colorSpace),Ot=z.colorSpace===wi||Lt===Dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,z.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,z.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);let Yt=z.isCompressedTexture||z.image[0].isCompressedTexture,W=z.image[0]&&z.image[0].isDataTexture,b=[];for(let q=0;q<6;q++)!Yt&&!W?b[q]=x(z.image[q],!0,s.maxCubemapSize):b[q]=W?z.image[q].image:z.image[q],b[q]=Tt(z,b[q]);let E=b[0],I=r.convert(z.format,z.colorSpace),U=r.convert(z.type),B=v(z.internalFormat,I,U,z.colorSpace),ut=z.isVideoTexture!==!0,pt=kt.__version===void 0||bt===!0,$=At.dataReady,at=S(z,E);nt(n.TEXTURE_CUBE_MAP,z);let lt;if(Yt){ut&&pt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,at,B,E.width,E.height);for(let q=0;q<6;q++){lt=b[q].mipmaps;for(let mt=0;mt<lt.length;mt++){let _t=lt[mt];z.format!==Cn?I!==null?ut?$&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,mt,0,0,_t.width,_t.height,I,_t.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,mt,B,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ut?$&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,mt,0,0,_t.width,_t.height,I,U,_t.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,mt,B,_t.width,_t.height,0,I,U,_t.data)}}}else{if(lt=z.mipmaps,ut&&pt){lt.length>0&&at++;let q=Ct(b[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,at,B,q.width,q.height)}for(let q=0;q<6;q++)if(W){ut?$&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,b[q].width,b[q].height,I,U,b[q].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,B,b[q].width,b[q].height,0,I,U,b[q].data);for(let mt=0;mt<lt.length;mt++){let zt=lt[mt].image[q].image;ut?$&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,mt+1,0,0,zt.width,zt.height,I,U,zt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,mt+1,B,zt.width,zt.height,0,I,U,zt.data)}}else{ut?$&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,I,U,b[q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,B,I,U,b[q]);for(let mt=0;mt<lt.length;mt++){let _t=lt[mt];ut?$&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,mt+1,0,0,I,U,_t.image[q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,mt+1,B,I,U,_t.image[q])}}}g(z)&&p(n.TEXTURE_CUBE_MAP),kt.__version=At.version,z.onUpdate&&z.onUpdate(z)}G.__version=z.version}function Z(G,z,ft,bt,At,kt){let Lt=r.convert(ft.format,ft.colorSpace),Dt=r.convert(ft.type),Ot=v(ft.internalFormat,Lt,Dt,ft.colorSpace),Yt=i.get(z),W=i.get(ft);if(W.__renderTarget=z,!Yt.__hasExternalTextures){let b=Math.max(1,z.width>>kt),E=Math.max(1,z.height>>kt);At===n.TEXTURE_3D||At===n.TEXTURE_2D_ARRAY?e.texImage3D(At,kt,Ot,b,E,z.depth,0,Lt,Dt,null):e.texImage2D(At,kt,Ot,b,E,0,Lt,Dt,null)}e.bindFramebuffer(n.FRAMEBUFFER,G),Mt(z)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,bt,At,W.__webglTexture,0,ht(z)):(At===n.TEXTURE_2D||At>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&At<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,bt,At,W.__webglTexture,kt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function J(G,z,ft){if(n.bindRenderbuffer(n.RENDERBUFFER,G),z.depthBuffer){let bt=z.depthTexture,At=bt&&bt.isDepthTexture?bt.type:null,kt=y(z.stencilBuffer,At),Lt=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Dt=ht(z);Mt(z)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Dt,kt,z.width,z.height):ft?n.renderbufferStorageMultisample(n.RENDERBUFFER,Dt,kt,z.width,z.height):n.renderbufferStorage(n.RENDERBUFFER,kt,z.width,z.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Lt,n.RENDERBUFFER,G)}else{let bt=z.textures;for(let At=0;At<bt.length;At++){let kt=bt[At],Lt=r.convert(kt.format,kt.colorSpace),Dt=r.convert(kt.type),Ot=v(kt.internalFormat,Lt,Dt,kt.colorSpace),Yt=ht(z);ft&&Mt(z)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Yt,Ot,z.width,z.height):Mt(z)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Yt,Ot,z.width,z.height):n.renderbufferStorage(n.RENDERBUFFER,Ot,z.width,z.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function dt(G,z){if(z&&z.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,G),!(z.depthTexture&&z.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let bt=i.get(z.depthTexture);bt.__renderTarget=z,(!bt.__webglTexture||z.depthTexture.image.width!==z.width||z.depthTexture.image.height!==z.height)&&(z.depthTexture.image.width=z.width,z.depthTexture.image.height=z.height,z.depthTexture.needsUpdate=!0),N(z.depthTexture,0);let At=bt.__webglTexture,kt=ht(z);if(z.depthTexture.format===zs)Mt(z)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,At,0,kt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,At,0);else if(z.depthTexture.format===Hs)Mt(z)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,At,0,kt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,At,0);else throw new Error("Unknown depthTexture format")}function H(G){let z=i.get(G),ft=G.isWebGLCubeRenderTarget===!0;if(z.__boundDepthTexture!==G.depthTexture){let bt=G.depthTexture;if(z.__depthDisposeCallback&&z.__depthDisposeCallback(),bt){let At=()=>{delete z.__boundDepthTexture,delete z.__depthDisposeCallback,bt.removeEventListener("dispose",At)};bt.addEventListener("dispose",At),z.__depthDisposeCallback=At}z.__boundDepthTexture=bt}if(G.depthTexture&&!z.__autoAllocateDepthBuffer){if(ft)throw new Error("target.depthTexture not supported in Cube render targets");dt(z.__webglFramebuffer,G)}else if(ft){z.__webglDepthbuffer=[];for(let bt=0;bt<6;bt++)if(e.bindFramebuffer(n.FRAMEBUFFER,z.__webglFramebuffer[bt]),z.__webglDepthbuffer[bt]===void 0)z.__webglDepthbuffer[bt]=n.createRenderbuffer(),J(z.__webglDepthbuffer[bt],G,!1);else{let At=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,kt=z.__webglDepthbuffer[bt];n.bindRenderbuffer(n.RENDERBUFFER,kt),n.framebufferRenderbuffer(n.FRAMEBUFFER,At,n.RENDERBUFFER,kt)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,z.__webglFramebuffer),z.__webglDepthbuffer===void 0)z.__webglDepthbuffer=n.createRenderbuffer(),J(z.__webglDepthbuffer,G,!1);else{let bt=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,At=z.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,At),n.framebufferRenderbuffer(n.FRAMEBUFFER,bt,n.RENDERBUFFER,At)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Y(G,z,ft){let bt=i.get(G);z!==void 0&&Z(bt.__webglFramebuffer,G,G.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ft!==void 0&&H(G)}function et(G){let z=G.texture,ft=i.get(G),bt=i.get(z);G.addEventListener("dispose",k);let At=G.textures,kt=G.isWebGLCubeRenderTarget===!0,Lt=At.length>1;if(Lt||(bt.__webglTexture===void 0&&(bt.__webglTexture=n.createTexture()),bt.__version=z.version,o.memory.textures++),kt){ft.__webglFramebuffer=[];for(let Dt=0;Dt<6;Dt++)if(z.mipmaps&&z.mipmaps.length>0){ft.__webglFramebuffer[Dt]=[];for(let Ot=0;Ot<z.mipmaps.length;Ot++)ft.__webglFramebuffer[Dt][Ot]=n.createFramebuffer()}else ft.__webglFramebuffer[Dt]=n.createFramebuffer()}else{if(z.mipmaps&&z.mipmaps.length>0){ft.__webglFramebuffer=[];for(let Dt=0;Dt<z.mipmaps.length;Dt++)ft.__webglFramebuffer[Dt]=n.createFramebuffer()}else ft.__webglFramebuffer=n.createFramebuffer();if(Lt)for(let Dt=0,Ot=At.length;Dt<Ot;Dt++){let Yt=i.get(At[Dt]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=n.createTexture(),o.memory.textures++)}if(G.samples>0&&Mt(G)===!1){ft.__webglMultisampledFramebuffer=n.createFramebuffer(),ft.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,ft.__webglMultisampledFramebuffer);for(let Dt=0;Dt<At.length;Dt++){let Ot=At[Dt];ft.__webglColorRenderbuffer[Dt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ft.__webglColorRenderbuffer[Dt]);let Yt=r.convert(Ot.format,Ot.colorSpace),W=r.convert(Ot.type),b=v(Ot.internalFormat,Yt,W,Ot.colorSpace,G.isXRRenderTarget===!0),E=ht(G);n.renderbufferStorageMultisample(n.RENDERBUFFER,E,b,G.width,G.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,ft.__webglColorRenderbuffer[Dt])}n.bindRenderbuffer(n.RENDERBUFFER,null),G.depthBuffer&&(ft.__webglDepthRenderbuffer=n.createRenderbuffer(),J(ft.__webglDepthRenderbuffer,G,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(kt){e.bindTexture(n.TEXTURE_CUBE_MAP,bt.__webglTexture),nt(n.TEXTURE_CUBE_MAP,z);for(let Dt=0;Dt<6;Dt++)if(z.mipmaps&&z.mipmaps.length>0)for(let Ot=0;Ot<z.mipmaps.length;Ot++)Z(ft.__webglFramebuffer[Dt][Ot],G,z,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Ot);else Z(ft.__webglFramebuffer[Dt],G,z,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0);g(z)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let Dt=0,Ot=At.length;Dt<Ot;Dt++){let Yt=At[Dt],W=i.get(Yt);e.bindTexture(n.TEXTURE_2D,W.__webglTexture),nt(n.TEXTURE_2D,Yt),Z(ft.__webglFramebuffer,G,Yt,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,0),g(Yt)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let Dt=n.TEXTURE_2D;if((G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(Dt=G.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Dt,bt.__webglTexture),nt(Dt,z),z.mipmaps&&z.mipmaps.length>0)for(let Ot=0;Ot<z.mipmaps.length;Ot++)Z(ft.__webglFramebuffer[Ot],G,z,n.COLOR_ATTACHMENT0,Dt,Ot);else Z(ft.__webglFramebuffer,G,z,n.COLOR_ATTACHMENT0,Dt,0);g(z)&&p(Dt),e.unbindTexture()}G.depthBuffer&&H(G)}function P(G){let z=G.textures;for(let ft=0,bt=z.length;ft<bt;ft++){let At=z[ft];if(g(At)){let kt=_(G),Lt=i.get(At).__webglTexture;e.bindTexture(kt,Lt),p(kt),e.unbindTexture()}}}let K=[],C=[];function tt(G){if(G.samples>0){if(Mt(G)===!1){let z=G.textures,ft=G.width,bt=G.height,At=n.COLOR_BUFFER_BIT,kt=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Lt=i.get(G),Dt=z.length>1;if(Dt)for(let Ot=0;Ot<z.length;Ot++)e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Ot=0;Ot<z.length;Ot++){if(G.resolveDepthBuffer&&(G.depthBuffer&&(At|=n.DEPTH_BUFFER_BIT),G.stencilBuffer&&G.resolveStencilBuffer&&(At|=n.STENCIL_BUFFER_BIT)),Dt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[Ot]);let Yt=i.get(z[Ot]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Yt,0)}n.blitFramebuffer(0,0,ft,bt,0,0,ft,bt,At,n.NEAREST),l===!0&&(K.length=0,C.length=0,K.push(n.COLOR_ATTACHMENT0+Ot),G.depthBuffer&&G.resolveDepthBuffer===!1&&(K.push(kt),C.push(kt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,C)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,K))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Dt)for(let Ot=0;Ot<z.length;Ot++){e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[Ot]);let Yt=i.get(z[Ot]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.TEXTURE_2D,Yt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(G.depthBuffer&&G.resolveDepthBuffer===!1&&l){let z=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[z])}}}function ht(G){return Math.min(s.maxSamples,G.samples)}function Mt(G){let z=i.get(G);return G.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&z.__useRenderToTexture!==!1}function vt(G){let z=o.render.frame;c.get(G)!==z&&(c.set(G,z),G.update())}function Tt(G,z){let ft=G.colorSpace,bt=G.format,At=G.type;return G.isCompressedTexture===!0||G.isVideoTexture===!0||ft!==Ys&&ft!==wi&&(re.getTransfer(ft)===me?(bt!==Cn||At!==ni)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ft)),z}function Ct(G){return typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement?(u.width=G.naturalWidth||G.width,u.height=G.naturalHeight||G.height):typeof VideoFrame<"u"&&G instanceof VideoFrame?(u.width=G.displayWidth,u.height=G.displayHeight):(u.width=G.width,u.height=G.height),u}this.allocateTextureUnit=L,this.resetTextureUnits=R,this.setTexture2D=N,this.setTexture2DArray=A,this.setTexture3D=V,this.setTextureCube=j,this.rebindTextures=Y,this.setupRenderTarget=et,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=H,this.setupFrameBufferTexture=Z,this.useMultisampledRTT=Mt}function Dy(n,t){function e(i,s=wi){let r,o=re.getTransfer(s);if(i===ni)return n.UNSIGNED_BYTE;if(i===th)return n.UNSIGNED_SHORT_4_4_4_4;if(i===eh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Sd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ed)return n.BYTE;if(i===wd)return n.SHORT;if(i===wr)return n.UNSIGNED_SHORT;if(i===Qc)return n.INT;if(i===Zi)return n.UNSIGNED_INT;if(i===Qn)return n.FLOAT;if(i===Br)return n.HALF_FLOAT;if(i===Td)return n.ALPHA;if(i===Ad)return n.RGB;if(i===Cn)return n.RGBA;if(i===kd)return n.LUMINANCE;if(i===Rd)return n.LUMINANCE_ALPHA;if(i===zs)return n.DEPTH_COMPONENT;if(i===Hs)return n.DEPTH_STENCIL;if(i===Cd)return n.RED;if(i===nh)return n.RED_INTEGER;if(i===Pd)return n.RG;if(i===ih)return n.RG_INTEGER;if(i===sh)return n.RGBA_INTEGER;if(i===Uo||i===Fo||i===Bo||i===Ho)if(o===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Uo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Uo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Fo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Bo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ho)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Bl||i===Hl||i===Vl||i===Gl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Bl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Hl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Vl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Gl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===$l||i===Wl||i===Xl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===$l||i===Wl)return o===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Xl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===jl||i===Yl||i===Zl||i===Kl||i===ql||i===Jl||i===Ql||i===tc||i===ec||i===nc||i===ic||i===sc||i===rc||i===oc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===jl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Zl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Kl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ql)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Jl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ql)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===tc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ec)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===nc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ic)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===sc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===rc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===oc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Vo||i===ac||i===lc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Vo)return o===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ac)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===lc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===zd||i===cc||i===hc||i===uc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Vo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===cc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===hc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===uc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Bs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Ac=class extends nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},dn=class extends Ye{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ly={type:"move"},br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new it,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new it),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new it,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new it),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),p=this._getHandJoint(u,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let c=u.joints["index-finger-tip"],d=u.joints["thumb-tip"],h=c.position.distanceTo(d.position),f=.02,m=.005;u.inputState.pinching&&h>f+m?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&h<=f-m&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ly)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new dn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Oy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ny=`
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

}`,kc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new pn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Gn({vertexShader:Oy,fragmentShader:Ny,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new _e(new Jo(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rc=class extends ii{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,u=null,c=null,d=null,h=null,f=null,m=null,x=new kc,g=e.getContextAttributes(),p=null,_=null,v=[],y=[],S=new Pt,T=null,k=new nn;k.viewport=new Re;let D=new nn;D.viewport=new Re;let w=[k,D],M=new Ac,O=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(st){let Et=v[st];return Et===void 0&&(Et=new br,v[st]=Et),Et.getTargetRaySpace()},this.getControllerGrip=function(st){let Et=v[st];return Et===void 0&&(Et=new br,v[st]=Et),Et.getGripSpace()},this.getHand=function(st){let Et=v[st];return Et===void 0&&(Et=new br,v[st]=Et),Et.getHandSpace()};function L(st){let Et=y.indexOf(st.inputSource);if(Et===-1)return;let Z=v[Et];Z!==void 0&&(Z.update(st.inputSource,st.frame,u||o),Z.dispatchEvent({type:st.type,data:st.inputSource}))}function X(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",N);for(let st=0;st<v.length;st++){let Et=y[st];Et!==null&&(y[st]=null,v[st].disconnect(Et))}O=null,R=null,x.reset(),t.setRenderTarget(p),f=null,h=null,d=null,s=null,_=null,yt.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(st){r=st,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(st){a=st,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(st){u=st},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(st){if(s=st,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",X),s.addEventListener("inputsourceschange",N),g.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(S),s.renderState.layers===void 0){let Et={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Et),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new si(f.framebufferWidth,f.framebufferHeight,{format:Cn,type:ni,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let Et=null,Z=null,J=null;g.depth&&(J=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=g.stencil?Hs:zs,Z=g.stencil?Bs:Zi);let dt={colorFormat:e.RGBA8,depthFormat:J,scaleFactor:r};d=new XRWebGLBinding(s,e),h=d.createProjectionLayer(dt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),_=new si(h.textureWidth,h.textureHeight,{format:Cn,type:ni,depthTexture:new ea(h.textureWidth,h.textureHeight,Z,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await s.requestReferenceSpace(a),yt.setContext(s),yt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function N(st){for(let Et=0;Et<st.removed.length;Et++){let Z=st.removed[Et],J=y.indexOf(Z);J>=0&&(y[J]=null,v[J].disconnect(Z))}for(let Et=0;Et<st.added.length;Et++){let Z=st.added[Et],J=y.indexOf(Z);if(J===-1){for(let H=0;H<v.length;H++)if(H>=y.length){y.push(Z),J=H;break}else if(y[H]===null){y[H]=Z,J=H;break}if(J===-1)break}let dt=v[J];dt&&dt.connect(Z)}}let A=new it,V=new it;function j(st,Et,Z){A.setFromMatrixPosition(Et.matrixWorld),V.setFromMatrixPosition(Z.matrixWorld);let J=A.distanceTo(V),dt=Et.projectionMatrix.elements,H=Z.projectionMatrix.elements,Y=dt[14]/(dt[10]-1),et=dt[14]/(dt[10]+1),P=(dt[9]+1)/dt[5],K=(dt[9]-1)/dt[5],C=(dt[8]-1)/dt[0],tt=(H[8]+1)/H[0],ht=Y*C,Mt=Y*tt,vt=J/(-C+tt),Tt=vt*-C;if(Et.matrixWorld.decompose(st.position,st.quaternion,st.scale),st.translateX(Tt),st.translateZ(vt),st.matrixWorld.compose(st.position,st.quaternion,st.scale),st.matrixWorldInverse.copy(st.matrixWorld).invert(),dt[10]===-1)st.projectionMatrix.copy(Et.projectionMatrix),st.projectionMatrixInverse.copy(Et.projectionMatrixInverse);else{let Ct=Y+vt,G=et+vt,z=ht-Tt,ft=Mt+(J-Tt),bt=P*et/G*Ct,At=K*et/G*Ct;st.projectionMatrix.makePerspective(z,ft,bt,At,Ct,G),st.projectionMatrixInverse.copy(st.projectionMatrix).invert()}}function Q(st,Et){Et===null?st.matrixWorld.copy(st.matrix):st.matrixWorld.multiplyMatrices(Et.matrixWorld,st.matrix),st.matrixWorldInverse.copy(st.matrixWorld).invert()}this.updateCamera=function(st){if(s===null)return;let Et=st.near,Z=st.far;x.texture!==null&&(x.depthNear>0&&(Et=x.depthNear),x.depthFar>0&&(Z=x.depthFar)),M.near=D.near=k.near=Et,M.far=D.far=k.far=Z,(O!==M.near||R!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),O=M.near,R=M.far),k.layers.mask=st.layers.mask|2,D.layers.mask=st.layers.mask|4,M.layers.mask=k.layers.mask|D.layers.mask;let J=st.parent,dt=M.cameras;Q(M,J);for(let H=0;H<dt.length;H++)Q(dt[H],J);dt.length===2?j(M,k,D):M.projectionMatrix.copy(k.projectionMatrix),rt(st,M,J)};function rt(st,Et,Z){Z===null?st.matrix.copy(Et.matrixWorld):(st.matrix.copy(Z.matrixWorld),st.matrix.invert(),st.matrix.multiply(Et.matrixWorld)),st.matrix.decompose(st.position,st.quaternion,st.scale),st.updateMatrixWorld(!0),st.projectionMatrix.copy(Et.projectionMatrix),st.projectionMatrixInverse.copy(Et.projectionMatrixInverse),st.isPerspectiveCamera&&(st.fov=Sr*2*Math.atan(1/st.projectionMatrix.elements[5]),st.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(st){l=st,h!==null&&(h.fixedFoveation=st),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=st)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let ot=null;function nt(st,Et){if(c=Et.getViewerPose(u||o),m=Et,c!==null){let Z=c.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let J=!1;Z.length!==M.cameras.length&&(M.cameras.length=0,J=!0);for(let H=0;H<Z.length;H++){let Y=Z[H],et=null;if(f!==null)et=f.getViewport(Y);else{let K=d.getViewSubImage(h,Y);et=K.viewport,H===0&&(t.setRenderTargetTextures(_,K.colorTexture,h.ignoreDepthValues?void 0:K.depthStencilTexture),t.setRenderTarget(_))}let P=w[H];P===void 0&&(P=new nn,P.layers.enable(H),P.viewport=new Re,w[H]=P),P.matrix.fromArray(Y.transform.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale),P.projectionMatrix.fromArray(Y.projectionMatrix),P.projectionMatrixInverse.copy(P.projectionMatrix).invert(),P.viewport.set(et.x,et.y,et.width,et.height),H===0&&(M.matrix.copy(P.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),J===!0&&M.cameras.push(P)}let dt=s.enabledFeatures;if(dt&&dt.includes("depth-sensing")){let H=d.getDepthInformation(Z[0]);H&&H.isValid&&H.texture&&x.init(t,H,s.renderState)}}for(let Z=0;Z<v.length;Z++){let J=y[Z],dt=v[Z];J!==null&&dt!==void 0&&dt.update(J,Et,u||o)}ot&&ot(st,Et),Et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Et}),m=null}let yt=new Fd;yt.setAnimationLoop(nt),this.setAnimationLoop=function(st){ot=st},this.dispose=function(){}}},Gi=new Vn,Uy=new ie;function Fy(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Ud(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,_,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),c(g,p)):p.isMeshStandardMaterial?(r(g,p),h(g,p),p.isMeshPhysicalMaterial&&f(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,_,v):p.isSpriteMaterial?u(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===fn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===fn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let _=t.get(p),v=_.envMap,y=_.envMapRotation;v&&(g.envMap.value=v,Gi.copy(y),Gi.x*=-1,Gi.y*=-1,Gi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Gi.y*=-1,Gi.z*=-1),g.envMapRotation.value.setFromMatrix4(Uy.makeRotationFromEuler(Gi)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,_,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=v*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function h(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,_){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===fn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let _=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function By(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,v){let y=v.program;i.uniformBlockBinding(_,y)}function u(_,v){let y=s[_.id];y===void 0&&(m(_),y=c(_),s[_.id]=y,_.addEventListener("dispose",g));let S=v.program;i.updateUBOMapping(_,S);let T=t.render.frame;r[_.id]!==T&&(h(_),r[_.id]=T)}function c(_){let v=d();_.__bindingPointIndex=v;let y=n.createBuffer(),S=_.__size,T=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,S,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,y),y}function d(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(_){let v=s[_.id],y=_.uniforms,S=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let T=0,k=y.length;T<k;T++){let D=Array.isArray(y[T])?y[T]:[y[T]];for(let w=0,M=D.length;w<M;w++){let O=D[w];if(f(O,T,w,S)===!0){let R=O.__offset,L=Array.isArray(O.value)?O.value:[O.value],X=0;for(let N=0;N<L.length;N++){let A=L[N],V=x(A);typeof A=="number"||typeof A=="boolean"?(O.__data[0]=A,n.bufferSubData(n.UNIFORM_BUFFER,R+X,O.__data)):A.isMatrix3?(O.__data[0]=A.elements[0],O.__data[1]=A.elements[1],O.__data[2]=A.elements[2],O.__data[3]=0,O.__data[4]=A.elements[3],O.__data[5]=A.elements[4],O.__data[6]=A.elements[5],O.__data[7]=0,O.__data[8]=A.elements[6],O.__data[9]=A.elements[7],O.__data[10]=A.elements[8],O.__data[11]=0):(A.toArray(O.__data,X),X+=V.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,R,O.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(_,v,y,S){let T=_.value,k=v+"_"+y;if(S[k]===void 0)return typeof T=="number"||typeof T=="boolean"?S[k]=T:S[k]=T.clone(),!0;{let D=S[k];if(typeof T=="number"||typeof T=="boolean"){if(D!==T)return S[k]=T,!0}else if(D.equals(T)===!1)return D.copy(T),!0}return!1}function m(_){let v=_.uniforms,y=0,S=16;for(let k=0,D=v.length;k<D;k++){let w=Array.isArray(v[k])?v[k]:[v[k]];for(let M=0,O=w.length;M<O;M++){let R=w[M],L=Array.isArray(R.value)?R.value:[R.value];for(let X=0,N=L.length;X<N;X++){let A=L[X],V=x(A),j=y%S,Q=j%V.boundary,rt=j+Q;y+=Q,rt!==0&&S-rt<V.storage&&(y+=S-rt),R.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=y,y+=V.storage}}}let T=y%S;return T>0&&(y+=S-T),_.__size=y,_.__cache={},this}function x(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function g(_){let v=_.target;v.removeEventListener("dispose",g);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:u,dispose:p}}var kr=class{constructor(t={}){let{canvas:e=$m(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,_=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Xe,this.toneMapping=Ti,this.toneMappingExposure=1;let y=this,S=!1,T=0,k=0,D=null,w=-1,M=null,O=new Re,R=new Re,L=null,X=new te(0),N=0,A=e.width,V=e.height,j=1,Q=null,rt=null,ot=new Re(0,0,A,V),nt=new Re(0,0,A,V),yt=!1,st=new Ar,Et=!1,Z=!1,J=new ie,dt=new ie,H=new it,Y=new Re,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},P=!1;function K(){return D===null?j:1}let C=i;function tt(F,gt){return e.getContext(F,gt)}try{let F={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",q,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",_t,!1),C===null){let gt="webgl2";if(C=tt(gt,F),C===null)throw tt(gt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(F){throw console.error("THREE.WebGLRenderer: "+F.message),F}let ht,Mt,vt,Tt,Ct,G,z,ft,bt,At,kt,Lt,Dt,Ot,Yt,W,b,E,I,U,B,ut,pt,$;function at(){ht=new nx(C),ht.init(),ut=new Dy(C,ht),Mt=new K1(C,ht,t,ut),vt=new Py(C,ht),Mt.reverseDepthBuffer&&h&&vt.buffers.depth.setReversed(!0),Tt=new rx(C),Ct=new yy,G=new Iy(C,ht,vt,Ct,Mt,ut,Tt),z=new J1(y),ft=new ex(y),bt=new d0(C),pt=new Y1(C,bt),At=new ix(C,bt,Tt,pt),kt=new ax(C,At,bt,Tt),I=new ox(C,Mt,G),W=new q1(Ct),Lt=new xy(y,z,ft,ht,Mt,pt,W),Dt=new Fy(y,Ct),Ot=new _y,Yt=new Ty(ht),E=new j1(y,z,ft,vt,kt,f,l),b=new Ry(y,kt,Mt),$=new By(C,Tt,Mt,vt),U=new Z1(C,ht,Tt),B=new sx(C,ht,Tt),Tt.programs=Lt.programs,y.capabilities=Mt,y.extensions=ht,y.properties=Ct,y.renderLists=Ot,y.shadowMap=b,y.state=vt,y.info=Tt}at();let lt=new Rc(y,C);this.xr=lt,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let F=ht.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=ht.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(F){F!==void 0&&(j=F,this.setSize(A,V,!1))},this.getSize=function(F){return F.set(A,V)},this.setSize=function(F,gt,wt=!0){if(lt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}A=F,V=gt,e.width=Math.floor(F*j),e.height=Math.floor(gt*j),wt===!0&&(e.style.width=F+"px",e.style.height=gt+"px"),this.setViewport(0,0,F,gt)},this.getDrawingBufferSize=function(F){return F.set(A*j,V*j).floor()},this.setDrawingBufferSize=function(F,gt,wt){A=F,V=gt,j=wt,e.width=Math.floor(F*wt),e.height=Math.floor(gt*wt),this.setViewport(0,0,F,gt)},this.getCurrentViewport=function(F){return F.copy(O)},this.getViewport=function(F){return F.copy(ot)},this.setViewport=function(F,gt,wt,St){F.isVector4?ot.set(F.x,F.y,F.z,F.w):ot.set(F,gt,wt,St),vt.viewport(O.copy(ot).multiplyScalar(j).round())},this.getScissor=function(F){return F.copy(nt)},this.setScissor=function(F,gt,wt,St){F.isVector4?nt.set(F.x,F.y,F.z,F.w):nt.set(F,gt,wt,St),vt.scissor(R.copy(nt).multiplyScalar(j).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(F){vt.setScissorTest(yt=F)},this.setOpaqueSort=function(F){Q=F},this.setTransparentSort=function(F){rt=F},this.getClearColor=function(F){return F.copy(E.getClearColor())},this.setClearColor=function(){E.setClearColor.apply(E,arguments)},this.getClearAlpha=function(){return E.getClearAlpha()},this.setClearAlpha=function(){E.setClearAlpha.apply(E,arguments)},this.clear=function(F=!0,gt=!0,wt=!0){let St=0;if(F){let xt=!1;if(D!==null){let It=D.texture.format;xt=It===sh||It===ih||It===nh}if(xt){let It=D.texture.type,Ht=It===ni||It===Zi||It===wr||It===Bs||It===th||It===eh,Vt=E.getClearColor(),Gt=E.getClearAlpha(),Zt=Vt.r,Kt=Vt.g,$t=Vt.b;Ht?(m[0]=Zt,m[1]=Kt,m[2]=$t,m[3]=Gt,C.clearBufferuiv(C.COLOR,0,m)):(x[0]=Zt,x[1]=Kt,x[2]=$t,x[3]=Gt,C.clearBufferiv(C.COLOR,0,x))}else St|=C.COLOR_BUFFER_BIT}gt&&(St|=C.DEPTH_BUFFER_BIT),wt&&(St|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(St)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",q,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),Ot.dispose(),Yt.dispose(),Ct.dispose(),z.dispose(),ft.dispose(),kt.dispose(),pt.dispose(),$.dispose(),Lt.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",Ae),lt.removeEventListener("sessionend",Le),we.stop()};function q(F){F.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let F=Tt.autoReset,gt=b.enabled,wt=b.autoUpdate,St=b.needsUpdate,xt=b.type;at(),Tt.autoReset=F,b.enabled=gt,b.autoUpdate=wt,b.needsUpdate=St,b.type=xt}function _t(F){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function zt(F){let gt=F.target;gt.removeEventListener("dispose",zt),Ft(gt)}function Ft(F){Xt(F),Ct.remove(F)}function Xt(F){let gt=Ct.get(F).programs;gt!==void 0&&(gt.forEach(function(wt){Lt.releaseProgram(wt)}),F.isShaderMaterial&&Lt.releaseShaderCache(F))}this.renderBufferDirect=function(F,gt,wt,St,xt,It){gt===null&&(gt=et);let Ht=xt.isMesh&&xt.matrixWorld.determinant()<0,Vt=Ga(F,gt,wt,St,xt);vt.setMaterial(St,Ht);let Gt=wt.index,Zt=1;if(St.wireframe===!0){if(Gt=At.getWireframeAttribute(wt),Gt===void 0)return;Zt=2}let Kt=wt.drawRange,$t=wt.attributes.position,ae=Kt.start*Zt,ve=(Kt.start+Kt.count)*Zt;It!==null&&(ae=Math.max(ae,It.start*Zt),ve=Math.min(ve,(It.start+It.count)*Zt)),Gt!==null?(ae=Math.max(ae,0),ve=Math.min(ve,Gt.count)):$t!=null&&(ae=Math.max(ae,0),ve=Math.min(ve,$t.count));let be=ve-ae;if(be<0||be===1/0)return;pt.setup(xt,St,Vt,wt,Gt);let un,ue=U;if(Gt!==null&&(un=bt.get(Gt),ue=B,ue.setIndex(un)),xt.isMesh)St.wireframe===!0?(vt.setLineWidth(St.wireframeLinewidth*K()),ue.setMode(C.LINES)):ue.setMode(C.TRIANGLES);else if(xt.isLine){let Wt=St.linewidth;Wt===void 0&&(Wt=1),vt.setLineWidth(Wt*K()),xt.isLineSegments?ue.setMode(C.LINES):xt.isLineLoop?ue.setMode(C.LINE_LOOP):ue.setMode(C.LINE_STRIP)}else xt.isPoints?ue.setMode(C.POINTS):xt.isSprite&&ue.setMode(C.TRIANGLES);if(xt.isBatchedMesh)if(xt._multiDrawInstances!==null)ue.renderMultiDrawInstances(xt._multiDrawStarts,xt._multiDrawCounts,xt._multiDrawCount,xt._multiDrawInstances);else if(ht.get("WEBGL_multi_draw"))ue.renderMultiDraw(xt._multiDrawStarts,xt._multiDrawCounts,xt._multiDrawCount);else{let Wt=xt._multiDrawStarts,Wn=xt._multiDrawCounts,de=xt._multiDrawCount,wn=Gt?bt.get(Gt).bytesPerElement:1,hs=Ct.get(St).currentProgram.getUniforms();for(let gn=0;gn<de;gn++)hs.setValue(C,"_gl_DrawID",gn),ue.render(Wt[gn]/wn,Wn[gn])}else if(xt.isInstancedMesh)ue.renderInstances(ae,be,xt.count);else if(wt.isInstancedBufferGeometry){let Wt=wt._maxInstanceCount!==void 0?wt._maxInstanceCount:1/0,Wn=Math.min(wt.instanceCount,Wt);ue.renderInstances(ae,be,Wn)}else ue.render(ae,be)};function Bt(F,gt,wt){F.transparent===!0&&F.side===Fn&&F.forceSinglePass===!1?(F.side=fn,F.needsUpdate=!0,Qe(F,gt,wt),F.side=ki,F.needsUpdate=!0,Qe(F,gt,wt),F.side=Fn):Qe(F,gt,wt)}this.compile=function(F,gt,wt=null){wt===null&&(wt=F),p=Yt.get(wt),p.init(gt),v.push(p),wt.traverseVisible(function(xt){xt.isLight&&xt.layers.test(gt.layers)&&(p.pushLight(xt),xt.castShadow&&p.pushShadow(xt))}),F!==wt&&F.traverseVisible(function(xt){xt.isLight&&xt.layers.test(gt.layers)&&(p.pushLight(xt),xt.castShadow&&p.pushShadow(xt))}),p.setupLights();let St=new Set;return F.traverse(function(xt){if(!(xt.isMesh||xt.isPoints||xt.isLine||xt.isSprite))return;let It=xt.material;if(It)if(Array.isArray(It))for(let Ht=0;Ht<It.length;Ht++){let Vt=It[Ht];Bt(Vt,wt,xt),St.add(Vt)}else Bt(It,wt,xt),St.add(It)}),v.pop(),p=null,St},this.compileAsync=function(F,gt,wt=null){let St=this.compile(F,gt,wt);return new Promise(xt=>{function It(){if(St.forEach(function(Ht){Ct.get(Ht).currentProgram.isReady()&&St.delete(Ht)}),St.size===0){xt(F);return}setTimeout(It,10)}ht.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let ne=null;function ye(F){ne&&ne(F)}function Ae(){we.stop()}function Le(){we.start()}let we=new Fd;we.setAnimationLoop(ye),typeof self<"u"&&we.setContext(self),this.setAnimationLoop=function(F){ne=F,lt.setAnimationLoop(F),F===null?we.stop():we.start()},lt.addEventListener("sessionstart",Ae),lt.addEventListener("sessionend",Le),this.render=function(F,gt){if(gt!==void 0&&gt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),gt.parent===null&&gt.matrixWorldAutoUpdate===!0&&gt.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(gt),gt=lt.getCamera()),F.isScene===!0&&F.onBeforeRender(y,F,gt,D),p=Yt.get(F,v.length),p.init(gt),v.push(p),dt.multiplyMatrices(gt.projectionMatrix,gt.matrixWorldInverse),st.setFromProjectionMatrix(dt),Z=this.localClippingEnabled,Et=W.init(this.clippingPlanes,Z),g=Ot.get(F,_.length),g.init(),_.push(g),lt.enabled===!0&&lt.isPresenting===!0){let It=y.xr.getDepthSensingMesh();It!==null&&qe(It,gt,-1/0,y.sortObjects)}qe(F,gt,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(Q,rt),P=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,P&&E.addToRenderList(g,F),this.info.render.frame++,Et===!0&&W.beginShadows();let wt=p.state.shadowsArray;b.render(wt,F,gt),Et===!0&&W.endShadows(),this.info.autoReset===!0&&this.info.reset();let St=g.opaque,xt=g.transmissive;if(p.setupLights(),gt.isArrayCamera){let It=gt.cameras;if(xt.length>0)for(let Ht=0,Vt=It.length;Ht<Vt;Ht++){let Gt=It[Ht];cn(St,xt,F,Gt)}P&&E.render(F);for(let Ht=0,Vt=It.length;Ht<Vt;Ht++){let Gt=It[Ht];Oe(g,F,Gt,Gt.viewport)}}else xt.length>0&&cn(St,xt,F,gt),P&&E.render(F),Oe(g,F,gt);D!==null&&(G.updateMultisampleRenderTarget(D),G.updateRenderTargetMipmap(D)),F.isScene===!0&&F.onAfterRender(y,F,gt),pt.resetDefaultState(),w=-1,M=null,v.pop(),v.length>0?(p=v[v.length-1],Et===!0&&W.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function qe(F,gt,wt,St){if(F.visible===!1)return;if(F.layers.test(gt.layers)){if(F.isGroup)wt=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(gt);else if(F.isLight)p.pushLight(F),F.castShadow&&p.pushShadow(F);else if(F.isSprite){if(!F.frustumCulled||st.intersectsSprite(F)){St&&Y.setFromMatrixPosition(F.matrixWorld).applyMatrix4(dt);let Ht=kt.update(F),Vt=F.material;Vt.visible&&g.push(F,Ht,Vt,wt,Y.z,null)}}else if((F.isMesh||F.isLine||F.isPoints)&&(!F.frustumCulled||st.intersectsObject(F))){let Ht=kt.update(F),Vt=F.material;if(St&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),Y.copy(F.boundingSphere.center)):(Ht.boundingSphere===null&&Ht.computeBoundingSphere(),Y.copy(Ht.boundingSphere.center)),Y.applyMatrix4(F.matrixWorld).applyMatrix4(dt)),Array.isArray(Vt)){let Gt=Ht.groups;for(let Zt=0,Kt=Gt.length;Zt<Kt;Zt++){let $t=Gt[Zt],ae=Vt[$t.materialIndex];ae&&ae.visible&&g.push(F,Ht,ae,wt,Y.z,$t)}}else Vt.visible&&g.push(F,Ht,Vt,wt,Y.z,null)}}let It=F.children;for(let Ht=0,Vt=It.length;Ht<Vt;Ht++)qe(It[Ht],gt,wt,St)}function Oe(F,gt,wt,St){let xt=F.opaque,It=F.transmissive,Ht=F.transparent;p.setupLightsView(wt),Et===!0&&W.setGlobalState(y.clippingPlanes,wt),St&&vt.viewport(O.copy(St)),xt.length>0&&Je(xt,gt,wt),It.length>0&&Je(It,gt,wt),Ht.length>0&&Je(Ht,gt,wt),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function cn(F,gt,wt,St){if((wt.isScene===!0?wt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[St.id]===void 0&&(p.state.transmissionRenderTarget[St.id]=new si(1,1,{generateMipmaps:!0,type:ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float")?Br:ni,minFilter:Yi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:re.workingColorSpace}));let It=p.state.transmissionRenderTarget[St.id],Ht=St.viewport||O;It.setSize(Ht.z,Ht.w);let Vt=y.getRenderTarget();y.setRenderTarget(It),y.getClearColor(X),N=y.getClearAlpha(),N<1&&y.setClearColor(16777215,.5),y.clear(),P&&E.render(wt);let Gt=y.toneMapping;y.toneMapping=Ti;let Zt=St.viewport;if(St.viewport!==void 0&&(St.viewport=void 0),p.setupLightsView(St),Et===!0&&W.setGlobalState(y.clippingPlanes,St),Je(F,wt,St),G.updateMultisampleRenderTarget(It),G.updateRenderTargetMipmap(It),ht.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let $t=0,ae=gt.length;$t<ae;$t++){let ve=gt[$t],be=ve.object,un=ve.geometry,ue=ve.material,Wt=ve.group;if(ue.side===Fn&&be.layers.test(St.layers)){let Wn=ue.side;ue.side=fn,ue.needsUpdate=!0,hn(be,wt,St,un,ue,Wt),ue.side=Wn,ue.needsUpdate=!0,Kt=!0}}Kt===!0&&(G.updateMultisampleRenderTarget(It),G.updateRenderTargetMipmap(It))}y.setRenderTarget(Vt),y.setClearColor(X,N),Zt!==void 0&&(St.viewport=Zt),y.toneMapping=Gt}function Je(F,gt,wt){let St=gt.isScene===!0?gt.overrideMaterial:null;for(let xt=0,It=F.length;xt<It;xt++){let Ht=F[xt],Vt=Ht.object,Gt=Ht.geometry,Zt=St===null?Ht.material:St,Kt=Ht.group;Vt.layers.test(wt.layers)&&hn(Vt,gt,wt,Gt,Zt,Kt)}}function hn(F,gt,wt,St,xt,It){F.onBeforeRender(y,gt,wt,St,xt,It),F.modelViewMatrix.multiplyMatrices(wt.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),xt.onBeforeRender(y,gt,wt,St,F,It),xt.transparent===!0&&xt.side===Fn&&xt.forceSinglePass===!1?(xt.side=fn,xt.needsUpdate=!0,y.renderBufferDirect(wt,gt,St,xt,F,It),xt.side=ki,xt.needsUpdate=!0,y.renderBufferDirect(wt,gt,St,xt,F,It),xt.side=Fn):y.renderBufferDirect(wt,gt,St,xt,F,It),F.onAfterRender(y,gt,wt,St,xt,It)}function Qe(F,gt,wt){gt.isScene!==!0&&(gt=et);let St=Ct.get(F),xt=p.state.lights,It=p.state.shadowsArray,Ht=xt.state.version,Vt=Lt.getParameters(F,xt.state,It,gt,wt),Gt=Lt.getProgramCacheKey(Vt),Zt=St.programs;St.environment=F.isMeshStandardMaterial?gt.environment:null,St.fog=gt.fog,St.envMap=(F.isMeshStandardMaterial?ft:z).get(F.envMap||St.environment),St.envMapRotation=St.environment!==null&&F.envMap===null?gt.environmentRotation:F.envMapRotation,Zt===void 0&&(F.addEventListener("dispose",zt),Zt=new Map,St.programs=Zt);let Kt=Zt.get(Gt);if(Kt!==void 0){if(St.currentProgram===Kt&&St.lightsStateVersion===Ht)return mi(F,Vt),Kt}else Vt.uniforms=Lt.getUniforms(F),F.onBeforeCompile(Vt,y),Kt=Lt.acquireProgram(Vt,Gt),Zt.set(Gt,Kt),St.uniforms=Vt.uniforms;let $t=St.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&($t.clippingPlanes=W.uniform),mi(F,Vt),St.needsLights=Wa(F),St.lightsStateVersion=Ht,St.needsLights&&($t.ambientLightColor.value=xt.state.ambient,$t.lightProbe.value=xt.state.probe,$t.directionalLights.value=xt.state.directional,$t.directionalLightShadows.value=xt.state.directionalShadow,$t.spotLights.value=xt.state.spot,$t.spotLightShadows.value=xt.state.spotShadow,$t.rectAreaLights.value=xt.state.rectArea,$t.ltc_1.value=xt.state.rectAreaLTC1,$t.ltc_2.value=xt.state.rectAreaLTC2,$t.pointLights.value=xt.state.point,$t.pointLightShadows.value=xt.state.pointShadow,$t.hemisphereLights.value=xt.state.hemi,$t.directionalShadowMap.value=xt.state.directionalShadowMap,$t.directionalShadowMatrix.value=xt.state.directionalShadowMatrix,$t.spotShadowMap.value=xt.state.spotShadowMap,$t.spotLightMatrix.value=xt.state.spotLightMatrix,$t.spotLightMap.value=xt.state.spotLightMap,$t.pointShadowMap.value=xt.state.pointShadowMap,$t.pointShadowMatrix.value=xt.state.pointShadowMatrix),St.currentProgram=Kt,St.uniformsList=null,Kt}function vn(F){if(F.uniformsList===null){let gt=F.currentProgram.getUniforms();F.uniformsList=Ls.seqWithValue(gt.seq,F.uniforms)}return F.uniformsList}function mi(F,gt){let wt=Ct.get(F);wt.outputColorSpace=gt.outputColorSpace,wt.batching=gt.batching,wt.batchingColor=gt.batchingColor,wt.instancing=gt.instancing,wt.instancingColor=gt.instancingColor,wt.instancingMorph=gt.instancingMorph,wt.skinning=gt.skinning,wt.morphTargets=gt.morphTargets,wt.morphNormals=gt.morphNormals,wt.morphColors=gt.morphColors,wt.morphTargetsCount=gt.morphTargetsCount,wt.numClippingPlanes=gt.numClippingPlanes,wt.numIntersection=gt.numClipIntersection,wt.vertexAlphas=gt.vertexAlphas,wt.vertexTangents=gt.vertexTangents,wt.toneMapping=gt.toneMapping}function Ga(F,gt,wt,St,xt){gt.isScene!==!0&&(gt=et),G.resetTextureUnits();let It=gt.fog,Ht=St.isMeshStandardMaterial?gt.environment:null,Vt=D===null?y.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Ys,Gt=(St.isMeshStandardMaterial?ft:z).get(St.envMap||Ht),Zt=St.vertexColors===!0&&!!wt.attributes.color&&wt.attributes.color.itemSize===4,Kt=!!wt.attributes.tangent&&(!!St.normalMap||St.anisotropy>0),$t=!!wt.morphAttributes.position,ae=!!wt.morphAttributes.normal,ve=!!wt.morphAttributes.color,be=Ti;St.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(be=y.toneMapping);let un=wt.morphAttributes.position||wt.morphAttributes.normal||wt.morphAttributes.color,ue=un!==void 0?un.length:0,Wt=Ct.get(St),Wn=p.state.lights;if(Et===!0&&(Z===!0||F!==M)){let _n=F===M&&St.id===w;W.setState(St,F,_n)}let de=!1;St.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==Wn.state.version||Wt.outputColorSpace!==Vt||xt.isBatchedMesh&&Wt.batching===!1||!xt.isBatchedMesh&&Wt.batching===!0||xt.isBatchedMesh&&Wt.batchingColor===!0&&xt.colorTexture===null||xt.isBatchedMesh&&Wt.batchingColor===!1&&xt.colorTexture!==null||xt.isInstancedMesh&&Wt.instancing===!1||!xt.isInstancedMesh&&Wt.instancing===!0||xt.isSkinnedMesh&&Wt.skinning===!1||!xt.isSkinnedMesh&&Wt.skinning===!0||xt.isInstancedMesh&&Wt.instancingColor===!0&&xt.instanceColor===null||xt.isInstancedMesh&&Wt.instancingColor===!1&&xt.instanceColor!==null||xt.isInstancedMesh&&Wt.instancingMorph===!0&&xt.morphTexture===null||xt.isInstancedMesh&&Wt.instancingMorph===!1&&xt.morphTexture!==null||Wt.envMap!==Gt||St.fog===!0&&Wt.fog!==It||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==W.numPlanes||Wt.numIntersection!==W.numIntersection)||Wt.vertexAlphas!==Zt||Wt.vertexTangents!==Kt||Wt.morphTargets!==$t||Wt.morphNormals!==ae||Wt.morphColors!==ve||Wt.toneMapping!==be||Wt.morphTargetsCount!==ue)&&(de=!0):(de=!0,Wt.__version=St.version);let wn=Wt.currentProgram;de===!0&&(wn=Qe(St,gt,xt));let hs=!1,gn=!1,ar=!1,Me=wn.getUniforms(),Nn=Wt.uniforms;if(vt.useProgram(wn.program)&&(hs=!0,gn=!0,ar=!0),St.id!==w&&(w=St.id,gn=!0),hs||M!==F){vt.buffers.depth.getReversed()?(J.copy(F.projectionMatrix),Xm(J),jm(J),Me.setValue(C,"projectionMatrix",J)):Me.setValue(C,"projectionMatrix",F.projectionMatrix),Me.setValue(C,"viewMatrix",F.matrixWorldInverse);let gi=Me.map.cameraPosition;gi!==void 0&&gi.setValue(C,H.setFromMatrixPosition(F.matrixWorld)),Mt.logarithmicDepthBuffer&&Me.setValue(C,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(St.isMeshPhongMaterial||St.isMeshToonMaterial||St.isMeshLambertMaterial||St.isMeshBasicMaterial||St.isMeshStandardMaterial||St.isShaderMaterial)&&Me.setValue(C,"isOrthographic",F.isOrthographicCamera===!0),M!==F&&(M=F,gn=!0,ar=!0)}if(xt.isSkinnedMesh){Me.setOptional(C,xt,"bindMatrix"),Me.setOptional(C,xt,"bindMatrixInverse");let _n=xt.skeleton;_n&&(_n.boneTexture===null&&_n.computeBoneTexture(),Me.setValue(C,"boneTexture",_n.boneTexture,G))}xt.isBatchedMesh&&(Me.setOptional(C,xt,"batchingTexture"),Me.setValue(C,"batchingTexture",xt._matricesTexture,G),Me.setOptional(C,xt,"batchingIdTexture"),Me.setValue(C,"batchingIdTexture",xt._indirectTexture,G),Me.setOptional(C,xt,"batchingColorTexture"),xt._colorsTexture!==null&&Me.setValue(C,"batchingColorTexture",xt._colorsTexture,G));let lr=wt.morphAttributes;if((lr.position!==void 0||lr.normal!==void 0||lr.color!==void 0)&&I.update(xt,wt,wn),(gn||Wt.receiveShadow!==xt.receiveShadow)&&(Wt.receiveShadow=xt.receiveShadow,Me.setValue(C,"receiveShadow",xt.receiveShadow)),St.isMeshGouraudMaterial&&St.envMap!==null&&(Nn.envMap.value=Gt,Nn.flipEnvMap.value=Gt.isCubeTexture&&Gt.isRenderTargetTexture===!1?-1:1),St.isMeshStandardMaterial&&St.envMap===null&&gt.environment!==null&&(Nn.envMapIntensity.value=gt.environmentIntensity),gn&&(Me.setValue(C,"toneMappingExposure",y.toneMappingExposure),Wt.needsLights&&$a(Nn,ar),It&&St.fog===!0&&Dt.refreshFogUniforms(Nn,It),Dt.refreshMaterialUniforms(Nn,St,j,V,p.state.transmissionRenderTarget[F.id]),Ls.upload(C,vn(Wt),Nn,G)),St.isShaderMaterial&&St.uniformsNeedUpdate===!0&&(Ls.upload(C,vn(Wt),Nn,G),St.uniformsNeedUpdate=!1),St.isSpriteMaterial&&Me.setValue(C,"center",xt.center),Me.setValue(C,"modelViewMatrix",xt.modelViewMatrix),Me.setValue(C,"normalMatrix",xt.normalMatrix),Me.setValue(C,"modelMatrix",xt.matrixWorld),St.isShaderMaterial||St.isRawShaderMaterial){let _n=St.uniformsGroups;for(let gi=0,xi=_n.length;gi<xi;gi++){let iu=_n[gi];$.update(iu,wn),$.bind(iu,wn)}}return wn}function $a(F,gt){F.ambientLightColor.needsUpdate=gt,F.lightProbe.needsUpdate=gt,F.directionalLights.needsUpdate=gt,F.directionalLightShadows.needsUpdate=gt,F.pointLights.needsUpdate=gt,F.pointLightShadows.needsUpdate=gt,F.spotLights.needsUpdate=gt,F.spotLightShadows.needsUpdate=gt,F.rectAreaLights.needsUpdate=gt,F.hemisphereLights.needsUpdate=gt}function Wa(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(F,gt,wt){Ct.get(F.texture).__webglTexture=gt,Ct.get(F.depthTexture).__webglTexture=wt;let St=Ct.get(F);St.__hasExternalTextures=!0,St.__autoAllocateDepthBuffer=wt===void 0,St.__autoAllocateDepthBuffer||ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),St.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(F,gt){let wt=Ct.get(F);wt.__webglFramebuffer=gt,wt.__useDefaultFramebuffer=gt===void 0},this.setRenderTarget=function(F,gt=0,wt=0){D=F,T=gt,k=wt;let St=!0,xt=null,It=!1,Ht=!1;if(F){let Gt=Ct.get(F);if(Gt.__useDefaultFramebuffer!==void 0)vt.bindFramebuffer(C.FRAMEBUFFER,null),St=!1;else if(Gt.__webglFramebuffer===void 0)G.setupRenderTarget(F);else if(Gt.__hasExternalTextures)G.rebindTextures(F,Ct.get(F.texture).__webglTexture,Ct.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){let $t=F.depthTexture;if(Gt.__boundDepthTexture!==$t){if($t!==null&&Ct.has($t)&&(F.width!==$t.image.width||F.height!==$t.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");G.setupDepthRenderbuffer(F)}}let Zt=F.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(Ht=!0);let Kt=Ct.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(Kt[gt])?xt=Kt[gt][wt]:xt=Kt[gt],It=!0):F.samples>0&&G.useMultisampledRTT(F)===!1?xt=Ct.get(F).__webglMultisampledFramebuffer:Array.isArray(Kt)?xt=Kt[wt]:xt=Kt,O.copy(F.viewport),R.copy(F.scissor),L=F.scissorTest}else O.copy(ot).multiplyScalar(j).floor(),R.copy(nt).multiplyScalar(j).floor(),L=yt;if(vt.bindFramebuffer(C.FRAMEBUFFER,xt)&&St&&vt.drawBuffers(F,xt),vt.viewport(O),vt.scissor(R),vt.setScissorTest(L),It){let Gt=Ct.get(F.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt.__webglTexture,wt)}else if(Ht){let Gt=Ct.get(F.texture),Zt=gt||0;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,Gt.__webglTexture,wt||0,Zt)}w=-1},this.readRenderTargetPixels=function(F,gt,wt,St,xt,It,Ht){if(!(F&&F.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Vt=Ct.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Ht!==void 0&&(Vt=Vt[Ht]),Vt){vt.bindFramebuffer(C.FRAMEBUFFER,Vt);try{let Gt=F.texture,Zt=Gt.format,Kt=Gt.type;if(!Mt.textureFormatReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Mt.textureTypeReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}gt>=0&&gt<=F.width-St&&wt>=0&&wt<=F.height-xt&&C.readPixels(gt,wt,St,xt,ut.convert(Zt),ut.convert(Kt),It)}finally{let Gt=D!==null?Ct.get(D).__webglFramebuffer:null;vt.bindFramebuffer(C.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(F,gt,wt,St,xt,It,Ht){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Vt=Ct.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Ht!==void 0&&(Vt=Vt[Ht]),Vt){let Gt=F.texture,Zt=Gt.format,Kt=Gt.type;if(!Mt.textureFormatReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Mt.textureTypeReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(gt>=0&&gt<=F.width-St&&wt>=0&&wt<=F.height-xt){vt.bindFramebuffer(C.FRAMEBUFFER,Vt);let $t=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,$t),C.bufferData(C.PIXEL_PACK_BUFFER,It.byteLength,C.STREAM_READ),C.readPixels(gt,wt,St,xt,ut.convert(Zt),ut.convert(Kt),0);let ae=D!==null?Ct.get(D).__webglFramebuffer:null;vt.bindFramebuffer(C.FRAMEBUFFER,ae);let ve=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Wm(C,ve,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,$t),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,It),C.deleteBuffer($t),C.deleteSync(ve),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(F,gt=null,wt=0){F.isTexture!==!0&&(yr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),gt=arguments[0]||null,F=arguments[1]);let St=Math.pow(2,-wt),xt=Math.floor(F.image.width*St),It=Math.floor(F.image.height*St),Ht=gt!==null?gt.x:0,Vt=gt!==null?gt.y:0;G.setTexture2D(F,0),C.copyTexSubImage2D(C.TEXTURE_2D,wt,0,0,Ht,Vt,xt,It),vt.unbindTexture()},this.copyTextureToTexture=function(F,gt,wt=null,St=null,xt=0){F.isTexture!==!0&&(yr("WebGLRenderer: copyTextureToTexture function signature has changed."),St=arguments[0]||null,F=arguments[1],gt=arguments[2],xt=arguments[3]||0,wt=null);let It,Ht,Vt,Gt,Zt,Kt,$t,ae,ve,be=F.isCompressedTexture?F.mipmaps[xt]:F.image;wt!==null?(It=wt.max.x-wt.min.x,Ht=wt.max.y-wt.min.y,Vt=wt.isBox3?wt.max.z-wt.min.z:1,Gt=wt.min.x,Zt=wt.min.y,Kt=wt.isBox3?wt.min.z:0):(It=be.width,Ht=be.height,Vt=be.depth||1,Gt=0,Zt=0,Kt=0),St!==null?($t=St.x,ae=St.y,ve=St.z):($t=0,ae=0,ve=0);let un=ut.convert(gt.format),ue=ut.convert(gt.type),Wt;gt.isData3DTexture?(G.setTexture3D(gt,0),Wt=C.TEXTURE_3D):gt.isDataArrayTexture||gt.isCompressedArrayTexture?(G.setTexture2DArray(gt,0),Wt=C.TEXTURE_2D_ARRAY):(G.setTexture2D(gt,0),Wt=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,gt.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,gt.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,gt.unpackAlignment);let Wn=C.getParameter(C.UNPACK_ROW_LENGTH),de=C.getParameter(C.UNPACK_IMAGE_HEIGHT),wn=C.getParameter(C.UNPACK_SKIP_PIXELS),hs=C.getParameter(C.UNPACK_SKIP_ROWS),gn=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,be.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,be.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Gt),C.pixelStorei(C.UNPACK_SKIP_ROWS,Zt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Kt);let ar=F.isDataArrayTexture||F.isData3DTexture,Me=gt.isDataArrayTexture||gt.isData3DTexture;if(F.isRenderTargetTexture||F.isDepthTexture){let Nn=Ct.get(F),lr=Ct.get(gt),_n=Ct.get(Nn.__renderTarget),gi=Ct.get(lr.__renderTarget);vt.bindFramebuffer(C.READ_FRAMEBUFFER,_n.__webglFramebuffer),vt.bindFramebuffer(C.DRAW_FRAMEBUFFER,gi.__webglFramebuffer);for(let xi=0;xi<Vt;xi++)ar&&C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ct.get(F).__webglTexture,xt,Kt+xi),F.isDepthTexture?(Me&&C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ct.get(gt).__webglTexture,xt,ve+xi),C.blitFramebuffer(Gt,Zt,It,Ht,$t,ae,It,Ht,C.DEPTH_BUFFER_BIT,C.NEAREST)):Me?C.copyTexSubImage3D(Wt,xt,$t,ae,ve+xi,Gt,Zt,It,Ht):C.copyTexSubImage2D(Wt,xt,$t,ae,ve+xi,Gt,Zt,It,Ht);vt.bindFramebuffer(C.READ_FRAMEBUFFER,null),vt.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Me?F.isDataTexture||F.isData3DTexture?C.texSubImage3D(Wt,xt,$t,ae,ve,It,Ht,Vt,un,ue,be.data):gt.isCompressedArrayTexture?C.compressedTexSubImage3D(Wt,xt,$t,ae,ve,It,Ht,Vt,un,be.data):C.texSubImage3D(Wt,xt,$t,ae,ve,It,Ht,Vt,un,ue,be):F.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,xt,$t,ae,It,Ht,un,ue,be.data):F.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,xt,$t,ae,be.width,be.height,un,be.data):C.texSubImage2D(C.TEXTURE_2D,xt,$t,ae,It,Ht,un,ue,be);C.pixelStorei(C.UNPACK_ROW_LENGTH,Wn),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,de),C.pixelStorei(C.UNPACK_SKIP_PIXELS,wn),C.pixelStorei(C.UNPACK_SKIP_ROWS,hs),C.pixelStorei(C.UNPACK_SKIP_IMAGES,gn),xt===0&&gt.generateMipmaps&&C.generateMipmap(Wt),vt.unbindTexture()},this.copyTextureToTexture3D=function(F,gt,wt=null,St=null,xt=0){return F.isTexture!==!0&&(yr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),wt=arguments[0]||null,St=arguments[1]||null,F=arguments[2],gt=arguments[3],xt=arguments[4]||0),yr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(F,gt,wt,St,xt)},this.initRenderTarget=function(F){Ct.get(F).__webglFramebuffer===void 0&&G.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?G.setTextureCube(F,0):F.isData3DTexture?G.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?G.setTexture2DArray(F,0):G.setTexture2D(F,0),vt.unbindTexture()},this.resetState=function(){T=0,k=0,D=null,vt.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}};var Rr=class extends Ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},na=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=fc,this.updateRanges=[],this.version=0,this.uuid=Hn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},sn=new it,Cr=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix4(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)sn.fromBufferAttribute(this,e),sn.applyNormalMatrix(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)sn.fromBufferAttribute(this,e),sn.transformDirection(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Rn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=fe(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Rn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Rn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Rn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Rn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),i=fe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),i=fe(i,this.array),s=fe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),i=fe(i,this.array),s=fe(s,this.array),r=fe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new je(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Pr=class extends oi{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new te(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ss,pr=new it,Ts=new it,As=new it,ks=new Pt,mr=new Pt,$d=new ie,To=new it,gr=new it,Ao=new it,od=new Pt,bl=new Pt,ad=new Pt,ia=class extends Ye{constructor(t=new Pr){if(super(),this.isSprite=!0,this.type="Sprite",Ss===void 0){Ss=new Ne;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new na(e,5);Ss.setIndex([0,1,2,0,2,3]),Ss.setAttribute("position",new Cr(i,3,0,!1)),Ss.setAttribute("uv",new Cr(i,2,3,!1))}this.geometry=Ss,this.material=t,this.center=new Pt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ts.setFromMatrixScale(this.matrixWorld),$d.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),As.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ts.multiplyScalar(-As.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;ko(To.set(-.5,-.5,0),As,o,Ts,s,r),ko(gr.set(.5,-.5,0),As,o,Ts,s,r),ko(Ao.set(.5,.5,0),As,o,Ts,s,r),od.set(0,0),bl.set(1,0),ad.set(1,1);let a=t.ray.intersectTriangle(To,gr,Ao,!1,pr);if(a===null&&(ko(gr.set(-.5,.5,0),As,o,Ts,s,r),bl.set(0,1),a=t.ray.intersectTriangle(To,Ao,gr,!1,pr),a===null))return;let l=t.ray.origin.distanceTo(pr);l<t.near||l>t.far||e.push({distance:l,point:pr.clone(),uv:Jn.getInterpolation(pr,To,gr,Ao,od,bl,ad,new Pt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function ko(n,t,e,i,s,r){ks.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(mr.x=r*ks.x-s*ks.y,mr.y=s*ks.x+r*ks.y):mr.copy(ks),n.copy(t),n.x+=mr.x,n.y+=mr.y,n.applyMatrix4($d)}var ai=class extends oi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new te(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},sa=new it,ra=new it,ld=new ie,xr=new Ki,Ro=new Vs,Ml=new it,cd=new it,Cc=class extends Ye{constructor(t=new Ne,e=new ai){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)sa.fromBufferAttribute(e,s-1),ra.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=sa.distanceTo(ra);t.setAttribute("lineDistance",new Ce(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ro.copy(i.boundingSphere),Ro.applyMatrix4(s),Ro.radius+=r,t.ray.intersectsSphere(Ro)===!1)return;ld.copy(s).invert(),xr.copy(t.ray).applyMatrix4(ld);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=this.isLineSegments?2:1,c=i.index,h=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=u){let p=c.getX(x),_=c.getX(x+1),v=Co(this,t,xr,l,p,_);v&&e.push(v)}if(this.isLineLoop){let x=c.getX(m-1),g=c.getX(f),p=Co(this,t,xr,l,x,g);p&&e.push(p)}}else{let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=u){let p=Co(this,t,xr,l,x,x+1);p&&e.push(p)}if(this.isLineLoop){let x=Co(this,t,xr,l,m-1,f);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Co(n,t,e,i,s,r){let o=n.geometry.attributes.position;if(sa.fromBufferAttribute(o,s),ra.fromBufferAttribute(o,r),e.distanceSqToSegment(sa,ra,Ml,cd)>i)return;Ml.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Ml);if(!(l<t.near||l>t.far))return{distance:l,point:cd.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var hd=new it,ud=new it,Ri=class extends Cc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)hd.fromBufferAttribute(e,s),ud.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+hd.distanceTo(ud);t.setAttribute("lineDistance",new Ce(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var $s=class extends pn{constructor(t,e,i,s,r,o,a,l,u){super(t,e,i,s,r,o,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}},Mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,u;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),u=i[s]-o,u<0)a=s+1;else if(u>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let c=i[s],h=i[s+1]-c,f=(o-c)/h;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Pt:new it);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new it,s=[],r=[],o=[],a=new it,l=new ie;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new it)}r[0]=new it,o[0]=new it;let u=Number.MAX_VALUE,c=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);c<=u&&(u=c,i.set(1,0,0)),d<=u&&(u=d,i.set(0,1,0)),h<=u&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Ge(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Ge(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},zr=class extends Mn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Pt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=u-this.aY;l=h*c-f*d+this.aX,u=h*d+f*c+this.aY}return i.set(l,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Pc=class extends zr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ah(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,u){s(o,a,u*(a-r),u*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,u,c,d){let h=(o-r)/u-(a-r)/(u+c)+(a-o)/c,f=(a-o)/c-(l-o)/(c+d)+(l-a)/d;h*=c,f*=c,s(o,a,h,f)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Po=new it,El=new ah,wl=new ah,Sl=new ah,zc=class extends Mn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new it){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let u,c;this.closed||a>0?u=s[(a-1)%r]:(Po.subVectors(s[0],s[1]).add(s[0]),u=Po);let d=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?c=s[(a+2)%r]:(Po.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=Po),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(u.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(h),f),g=Math.pow(h.distanceToSquared(c),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),El.initNonuniformCatmullRom(u.x,d.x,h.x,c.x,m,x,g),wl.initNonuniformCatmullRom(u.y,d.y,h.y,c.y,m,x,g),Sl.initNonuniformCatmullRom(u.z,d.z,h.z,c.z,m,x,g)}else this.curveType==="catmullrom"&&(El.initCatmullRom(u.x,d.x,h.x,c.x,this.tension),wl.initCatmullRom(u.y,d.y,h.y,c.y,this.tension),Sl.initCatmullRom(u.z,d.z,h.z,c.z,this.tension));return i.set(El.calc(l),wl.calc(l),Sl.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new it().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function dd(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function Hy(n,t){let e=1-n;return e*e*t}function Vy(n,t){return 2*(1-n)*n*t}function Gy(n,t){return n*n*t}function Mr(n,t,e,i){return Hy(n,t)+Vy(n,e)+Gy(n,i)}function $y(n,t){let e=1-n;return e*e*e*t}function Wy(n,t){let e=1-n;return 3*e*e*n*t}function Xy(n,t){return 3*(1-n)*n*n*t}function jy(n,t){return n*n*n*t}function Er(n,t,e,i,s){return $y(n,t)+Wy(n,e)+Xy(n,i)+jy(n,s)}var oa=class extends Mn{constructor(t=new Pt,e=new Pt,i=new Pt,s=new Pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Pt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Er(t,s.x,r.x,o.x,a.x),Er(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ic=class extends Mn{constructor(t=new it,e=new it,i=new it,s=new it){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new it){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Er(t,s.x,r.x,o.x,a.x),Er(t,s.y,r.y,o.y,a.y),Er(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},aa=class extends Mn{constructor(t=new Pt,e=new Pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Pt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Dc=class extends Mn{constructor(t=new it,e=new it){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new it){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new it){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},la=class extends Mn{constructor(t=new Pt,e=new Pt,i=new Pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Pt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Mr(t,s.x,r.x,o.x),Mr(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Lc=class extends Mn{constructor(t=new it,e=new it,i=new it){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new it){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Mr(t,s.x,r.x,o.x),Mr(t,s.y,r.y,o.y),Mr(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ca=class extends Mn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Pt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],u=s[o],c=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return i.set(dd(a,l.x,u.x,c.x,d.x),dd(a,l.y,u.y,c.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Pt().fromArray(s))}return this}},Oc=Object.freeze({__proto__:null,ArcCurve:Pc,CatmullRomCurve3:zc,CubicBezierCurve:oa,CubicBezierCurve3:Ic,EllipseCurve:zr,LineCurve:aa,LineCurve3:Dc,QuadraticBezierCurve:la,QuadraticBezierCurve3:Lc,SplineCurve:ca}),Nc=class extends Mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Oc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),u=l===0?0:1-o/l;return a.getPointAt(u,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let u=0;u<l.length;u++){let c=l[u];i&&i.equals(c)||(e.push(c),i=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Oc[s.type]().fromJSON(s))}return this}},ha=class extends Nc{constructor(t){super(),this.type="Path",this.currentPoint=new Pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new aa(this.currentPoint.clone(),new Pt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new la(this.currentPoint.clone(),new Pt(t,e),new Pt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new oa(this.currentPoint.clone(),new Pt(t,e),new Pt(i,s),new Pt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new ca(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let u=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+u,e+c,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let u=new zr(t,e,i,s,r,o,a,l);if(this.curves.length>0){let d=u.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(u);let c=u.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Ir=class n extends Ne{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let u=this;s=Math.floor(s),r=Math.floor(r);let c=[],d=[],h=[],f=[],m=0,x=[],g=i/2,p=0;_(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(c),this.setAttribute("position",new Ce(d,3)),this.setAttribute("normal",new Ce(h,3)),this.setAttribute("uv",new Ce(f,2));function _(){let y=new it,S=new it,T=0,k=(e-t)/i;for(let D=0;D<=r;D++){let w=[],M=D/r,O=M*(e-t)+t;for(let R=0;R<=s;R++){let L=R/s,X=L*l+a,N=Math.sin(X),A=Math.cos(X);S.x=O*N,S.y=-M*i+g,S.z=O*A,d.push(S.x,S.y,S.z),y.set(N,k,A).normalize(),h.push(y.x,y.y,y.z),f.push(L,1-M),w.push(m++)}x.push(w)}for(let D=0;D<s;D++)for(let w=0;w<r;w++){let M=x[w][D],O=x[w+1][D],R=x[w+1][D+1],L=x[w][D+1];(t>0||w!==0)&&(c.push(M,O,L),T+=3),(e>0||w!==r-1)&&(c.push(O,R,L),T+=3)}u.addGroup(p,T,0),p+=T}function v(y){let S=m,T=new Pt,k=new it,D=0,w=y===!0?t:e,M=y===!0?1:-1;for(let R=1;R<=s;R++)d.push(0,g*M,0),h.push(0,M,0),f.push(.5,.5),m++;let O=m;for(let R=0;R<=s;R++){let X=R/s*l+a,N=Math.cos(X),A=Math.sin(X);k.x=w*A,k.y=g*M,k.z=w*N,d.push(k.x,k.y,k.z),h.push(0,M,0),T.x=N*.5+.5,T.y=A*.5*M+.5,f.push(T.x,T.y),m++}for(let R=0;R<s;R++){let L=S+R,X=O+R;y===!0?c.push(X,X+1,L):c.push(X+1,X,L),D+=3}u.addGroup(p,D,y===!0?1:2),p+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var zo=new it,Io=new it,Tl=new it,Do=new Jn,Ws=class extends Ne{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(Is*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,u=[0,0,0],c=["a","b","c"],d=new Array(3),h={},f=[];for(let m=0;m<l;m+=3){o?(u[0]=o.getX(m),u[1]=o.getX(m+1),u[2]=o.getX(m+2)):(u[0]=m,u[1]=m+1,u[2]=m+2);let{a:x,b:g,c:p}=Do;if(x.fromBufferAttribute(a,u[0]),g.fromBufferAttribute(a,u[1]),p.fromBufferAttribute(a,u[2]),Do.getNormal(Tl),d[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,d[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,d[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let _=0;_<3;_++){let v=(_+1)%3,y=d[_],S=d[v],T=Do[c[_]],k=Do[c[v]],D=`${y}_${S}`,w=`${S}_${y}`;w in h&&h[w]?(Tl.dot(h[w].normal)<=r&&(f.push(T.x,T.y,T.z),f.push(k.x,k.y,k.z)),h[w]=null):D in h||(h[D]={index0:u[_],index1:u[v],normal:Tl.clone()})}}for(let m in h)if(h[m]){let{index0:x,index1:g}=h[m];zo.fromBufferAttribute(a,x),Io.fromBufferAttribute(a,g),f.push(zo.x,zo.y,zo.z),f.push(Io.x,Io.y,Io.z)}this.setAttribute("position",new Ce(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Ji=class extends ha{constructor(t){super(t),this.uuid=Hn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new ha().fromJSON(s))}return this}},Yy={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Wd(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,u,c,d,h,f;if(i&&(r=Qy(n,t,r,e)),n.length>80*e){a=u=n[0],l=c=n[1];for(let m=e;m<s;m+=e)d=n[m],h=n[m+1],d<a&&(a=d),h<l&&(l=h),d>u&&(u=d),h>c&&(c=h);f=Math.max(u-a,c-l),f=f!==0?32767/f:0}return Dr(r,o,e,a,l,f,0),o}};function Wd(n,t,e,i,s){let r,o;if(s===hv(n,t,e,i)>0)for(r=t;r<e;r+=i)o=fd(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=fd(r,n[r],n[r+1],o);return o&&xa(o,o.next)&&(Or(o),o=o.next),o}function Qi(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(xa(e,e.next)||ke(e.prev,e,e.next)===0)){if(Or(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Dr(n,t,e,i,s,r,o){if(!n)return;!o&&r&&sv(n,i,s,r);let a=n,l,u;for(;n.prev!==n.next;){if(l=n.prev,u=n.next,r?Ky(n,i,s,r):Zy(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(u.i/e|0),Or(n),n=u.next,a=u.next;continue}if(n=u,n===a){o?o===1?(n=qy(Qi(n),t,e),Dr(n,t,e,i,s,r,2)):o===2&&Jy(n,t,e,i,s,r):Dr(Qi(n),t,e,i,s,r,1);break}}}function Zy(n){let t=n.prev,e=n,i=n.next;if(ke(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,u=i.y,c=s<r?s<o?s:o:r<o?r:o,d=a<l?a<u?a:u:l<u?l:u,h=s>r?s>o?s:o:r>o?r:o,f=a>l?a>u?a:u:l>u?l:u,m=i.next;for(;m!==t;){if(m.x>=c&&m.x<=h&&m.y>=d&&m.y<=f&&Cs(s,a,r,l,o,u,m.x,m.y)&&ke(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Ky(n,t,e,i){let s=n.prev,r=n,o=n.next;if(ke(s,r,o)>=0)return!1;let a=s.x,l=r.x,u=o.x,c=s.y,d=r.y,h=o.y,f=a<l?a<u?a:u:l<u?l:u,m=c<d?c<h?c:h:d<h?d:h,x=a>l?a>u?a:u:l>u?l:u,g=c>d?c>h?c:h:d>h?d:h,p=Uc(f,m,t,e,i),_=Uc(x,g,t,e,i),v=n.prevZ,y=n.nextZ;for(;v&&v.z>=p&&y&&y.z<=_;){if(v.x>=f&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&Cs(a,c,l,d,u,h,v.x,v.y)&&ke(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Cs(a,c,l,d,u,h,y.x,y.y)&&ke(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&Cs(a,c,l,d,u,h,v.x,v.y)&&ke(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Cs(a,c,l,d,u,h,y.x,y.y)&&ke(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function qy(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!xa(s,r)&&Xd(s,i,i.next,r)&&Lr(s,r)&&Lr(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),Or(i),Or(i.next),i=n=r),i=i.next}while(i!==n);return Qi(i)}function Jy(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&av(o,a)){let l=jd(o,a);o=Qi(o,o.next),l=Qi(l,l.next),Dr(o,t,e,i,s,r,0),Dr(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Qy(n,t,e,i){let s=[],r,o,a,l,u;for(r=0,o=t.length;r<o;r++)a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,u=Wd(n,a,l,i,!1),u===u.next&&(u.steiner=!0),s.push(ov(u));for(s.sort(tv),r=0;r<s.length;r++)e=ev(s[r],e);return e}function tv(n,t){return n.x-t.x}function ev(n,t){let e=nv(n,t);if(!e)return t;let i=jd(e,n);return Qi(i,i.next),Qi(e,e.next)}function nv(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let h=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=r&&h>i&&(i=h,s=e.x<e.next.x?e:e.next,h===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,u=s.y,c=1/0,d;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Cs(o<u?r:i,o,l,u,o<u?i:r,o,e.x,e.y)&&(d=Math.abs(o-e.y)/(r-e.x),Lr(e,n)&&(d<c||d===c&&(e.x>s.x||e.x===s.x&&iv(s,e)))&&(s=e,c=d)),e=e.next;while(e!==a);return s}function iv(n,t){return ke(n.prev,n,t.prev)<0&&ke(t.next,n,n.next)<0}function sv(n,t,e,i){let s=n;do s.z===0&&(s.z=Uc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,rv(s)}function rv(n){let t,e,i,s,r,o,a,l,u=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<u&&(a++,i=i.nextZ,!!i);t++);for(l=u;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,u*=2}while(o>1);return n}function Uc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function ov(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Cs(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function av(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!lv(n,t)&&(Lr(n,t)&&Lr(t,n)&&cv(n,t)&&(ke(n.prev,n,t.prev)||ke(n,t.prev,t))||xa(n,t)&&ke(n.prev,n,n.next)>0&&ke(t.prev,t,t.next)>0)}function ke(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function xa(n,t){return n.x===t.x&&n.y===t.y}function Xd(n,t,e,i){let s=Oo(ke(n,t,e)),r=Oo(ke(n,t,i)),o=Oo(ke(e,i,n)),a=Oo(ke(e,i,t));return!!(s!==r&&o!==a||s===0&&Lo(n,e,t)||r===0&&Lo(n,i,t)||o===0&&Lo(e,n,i)||a===0&&Lo(e,t,i))}function Lo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Oo(n){return n>0?1:n<0?-1:0}function lv(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Xd(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Lr(n,t){return ke(n.prev,n,n.next)<0?ke(n,t,n.next)>=0&&ke(n,n.prev,t)>=0:ke(n,t,n.prev)<0||ke(n,n.next,t)<0}function cv(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function jd(n,t){let e=new Fc(n.i,n.x,n.y),i=new Fc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function fd(n,t,e,i){let s=new Fc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Or(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Fc(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function hv(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Ai=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];pd(t),md(i,t);let o=t.length;e.forEach(pd);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,md(i,e[l]);let a=Yy.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function pd(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function md(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Xs=class n extends Ne{constructor(t=new Ji([new Pt(.5,.5),new Pt(-.5,.5),new Pt(-.5,-.5),new Pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let u=t[a];o(u)}this.setAttribute("position",new Ce(s,3)),this.setAttribute("uv",new Ce(r,2)),this.computeVertexNormals();function o(a){let l=[],u=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:uv,v,y=!1,S,T,k,D;p&&(v=p.getSpacedPoints(c),y=!0,h=!1,S=p.computeFrenetFrames(c,!1),T=new it,k=new it,D=new it),h||(g=0,f=0,m=0,x=0);let w=a.extractPoints(u),M=w.shape,O=w.holes;if(!Ai.isClockWise(M)){M=M.reverse();for(let P=0,K=O.length;P<K;P++){let C=O[P];Ai.isClockWise(C)&&(O[P]=C.reverse())}}let L=Ai.triangulateShape(M,O),X=M;for(let P=0,K=O.length;P<K;P++){let C=O[P];M=M.concat(C)}function N(P,K,C){return K||console.error("THREE.ExtrudeGeometry: vec does not exist"),P.clone().addScaledVector(K,C)}let A=M.length,V=L.length;function j(P,K,C){let tt,ht,Mt,vt=P.x-K.x,Tt=P.y-K.y,Ct=C.x-P.x,G=C.y-P.y,z=vt*vt+Tt*Tt,ft=vt*G-Tt*Ct;if(Math.abs(ft)>Number.EPSILON){let bt=Math.sqrt(z),At=Math.sqrt(Ct*Ct+G*G),kt=K.x-Tt/bt,Lt=K.y+vt/bt,Dt=C.x-G/At,Ot=C.y+Ct/At,Yt=((Dt-kt)*G-(Ot-Lt)*Ct)/(vt*G-Tt*Ct);tt=kt+vt*Yt-P.x,ht=Lt+Tt*Yt-P.y;let W=tt*tt+ht*ht;if(W<=2)return new Pt(tt,ht);Mt=Math.sqrt(W/2)}else{let bt=!1;vt>Number.EPSILON?Ct>Number.EPSILON&&(bt=!0):vt<-Number.EPSILON?Ct<-Number.EPSILON&&(bt=!0):Math.sign(Tt)===Math.sign(G)&&(bt=!0),bt?(tt=-Tt,ht=vt,Mt=Math.sqrt(z)):(tt=vt,ht=Tt,Mt=Math.sqrt(z/2))}return new Pt(tt/Mt,ht/Mt)}let Q=[];for(let P=0,K=X.length,C=K-1,tt=P+1;P<K;P++,C++,tt++)C===K&&(C=0),tt===K&&(tt=0),Q[P]=j(X[P],X[C],X[tt]);let rt=[],ot,nt=Q.concat();for(let P=0,K=O.length;P<K;P++){let C=O[P];ot=[];for(let tt=0,ht=C.length,Mt=ht-1,vt=tt+1;tt<ht;tt++,Mt++,vt++)Mt===ht&&(Mt=0),vt===ht&&(vt=0),ot[tt]=j(C[tt],C[Mt],C[vt]);rt.push(ot),nt=nt.concat(ot)}for(let P=0;P<g;P++){let K=P/g,C=f*Math.cos(K*Math.PI/2),tt=m*Math.sin(K*Math.PI/2)+x;for(let ht=0,Mt=X.length;ht<Mt;ht++){let vt=N(X[ht],Q[ht],tt);J(vt.x,vt.y,-C)}for(let ht=0,Mt=O.length;ht<Mt;ht++){let vt=O[ht];ot=rt[ht];for(let Tt=0,Ct=vt.length;Tt<Ct;Tt++){let G=N(vt[Tt],ot[Tt],tt);J(G.x,G.y,-C)}}}let yt=m+x;for(let P=0;P<A;P++){let K=h?N(M[P],nt[P],yt):M[P];y?(k.copy(S.normals[0]).multiplyScalar(K.x),T.copy(S.binormals[0]).multiplyScalar(K.y),D.copy(v[0]).add(k).add(T),J(D.x,D.y,D.z)):J(K.x,K.y,0)}for(let P=1;P<=c;P++)for(let K=0;K<A;K++){let C=h?N(M[K],nt[K],yt):M[K];y?(k.copy(S.normals[P]).multiplyScalar(C.x),T.copy(S.binormals[P]).multiplyScalar(C.y),D.copy(v[P]).add(k).add(T),J(D.x,D.y,D.z)):J(C.x,C.y,d/c*P)}for(let P=g-1;P>=0;P--){let K=P/g,C=f*Math.cos(K*Math.PI/2),tt=m*Math.sin(K*Math.PI/2)+x;for(let ht=0,Mt=X.length;ht<Mt;ht++){let vt=N(X[ht],Q[ht],tt);J(vt.x,vt.y,d+C)}for(let ht=0,Mt=O.length;ht<Mt;ht++){let vt=O[ht];ot=rt[ht];for(let Tt=0,Ct=vt.length;Tt<Ct;Tt++){let G=N(vt[Tt],ot[Tt],tt);y?J(G.x,G.y+v[c-1].y,v[c-1].x+C):J(G.x,G.y,d+C)}}}st(),Et();function st(){let P=s.length/3;if(h){let K=0,C=A*K;for(let tt=0;tt<V;tt++){let ht=L[tt];dt(ht[2]+C,ht[1]+C,ht[0]+C)}K=c+g*2,C=A*K;for(let tt=0;tt<V;tt++){let ht=L[tt];dt(ht[0]+C,ht[1]+C,ht[2]+C)}}else{for(let K=0;K<V;K++){let C=L[K];dt(C[2],C[1],C[0])}for(let K=0;K<V;K++){let C=L[K];dt(C[0]+A*c,C[1]+A*c,C[2]+A*c)}}i.addGroup(P,s.length/3-P,0)}function Et(){let P=s.length/3,K=0;Z(X,K),K+=X.length;for(let C=0,tt=O.length;C<tt;C++){let ht=O[C];Z(ht,K),K+=ht.length}i.addGroup(P,s.length/3-P,1)}function Z(P,K){let C=P.length;for(;--C>=0;){let tt=C,ht=C-1;ht<0&&(ht=P.length-1);for(let Mt=0,vt=c+g*2;Mt<vt;Mt++){let Tt=A*Mt,Ct=A*(Mt+1),G=K+tt+Tt,z=K+ht+Tt,ft=K+ht+Ct,bt=K+tt+Ct;H(G,z,ft,bt)}}}function J(P,K,C){l.push(P),l.push(K),l.push(C)}function dt(P,K,C){Y(P),Y(K),Y(C);let tt=s.length/3,ht=_.generateTopUV(i,s,tt-3,tt-2,tt-1);et(ht[0]),et(ht[1]),et(ht[2])}function H(P,K,C,tt){Y(P),Y(K),Y(tt),Y(K),Y(C),Y(tt);let ht=s.length/3,Mt=_.generateSideWallUV(i,s,ht-6,ht-3,ht-2,ht-1);et(Mt[0]),et(Mt[1]),et(Mt[3]),et(Mt[1]),et(Mt[2]),et(Mt[3])}function Y(P){s.push(l[P*3+0]),s.push(l[P*3+1]),s.push(l[P*3+2])}function et(P){r.push(P.x),r.push(P.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return dv(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Oc[s.type]().fromJSON(s)),new n(i,t.options)}},uv={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],u=t[s*3],c=t[s*3+1];return[new Pt(r,o),new Pt(a,l),new Pt(u,c)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],u=t[i*3],c=t[i*3+1],d=t[i*3+2],h=t[s*3],f=t[s*3+1],m=t[s*3+2],x=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-c)<Math.abs(o-u)?[new Pt(o,1-l),new Pt(u,1-d),new Pt(h,1-m),new Pt(x,1-p)]:[new Pt(a,1-l),new Pt(c,1-d),new Pt(f,1-m),new Pt(g,1-p)]}};function dv(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ie=class extends oi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Id,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function No(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function fv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var js=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Bc=class extends js{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hu,endingEnd:hu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case uu:r=t,a=2*e-i;break;case du:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case uu:o=t,l=2*i-e;break;case du:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let u=(i-e)*.5,c=this.valueSize;this._weightPrev=u/(e-a),this._weightNext=u/(l-i),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,u=l-a,c=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,m=(i-e)/(s-e),x=m*m,g=x*m,p=-h*g+2*h*x-h*m,_=(1+h)*g+(-1.5-2*h)*x+(-.5+h)*m+1,v=(-1-f)*g+(1.5+f)*x+.5*m,y=f*g-f*x;for(let S=0;S!==a;++S)r[S]=p*o[c+S]+_*o[u+S]+v*o[l+S]+y*o[d+S];return r}},Hc=class extends js{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,u=l-a,c=(i-e)/(s-e),d=1-c;for(let h=0;h!==a;++h)r[h]=o[u+h]*d+o[l+h]*c;return r}},Vc=class extends js{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},In=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=No(e,this.TimeBufferType),this.values=No(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:No(t.times,Array),values:No(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Vc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Hc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Bc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Go:e=this.InterpolantFactoryMethodDiscrete;break;case dc:e=this.InterpolantFactoryMethodLinear;break;case Ya:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Go;case this.InterpolantFactoryMethodLinear:return dc;case this.InterpolantFactoryMethodSmooth:return Ya}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&fv(s))for(let a=0,l=s.length;a!==l;++a){let u=s[a];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ya,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,u=t[a],c=t[a+1];if(u!==c&&(a!==1||u!==t[0]))if(s)l=!0;else{let d=a*i,h=d-i,f=d+i;for(let m=0;m!==i;++m){let x=e[d+m];if(x!==e[h+m]||x!==e[f+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*i,h=o*i;for(let f=0;f!==i;++f)e[h+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,u=0;u!==i;++u)e[l+u]=e[a+u];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=dc;var ts=class extends In{constructor(t,e,i){super(t,e,i)}};ts.prototype.ValueTypeName="bool";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Go;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Gc=class extends In{};Gc.prototype.ValueTypeName="color";var $c=class extends In{};$c.prototype.ValueTypeName="number";var Wc=class extends js{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),u=t*a;for(let c=u+a;u!==c;u+=4)zn.slerpFlat(r,0,o,u-a,o,u,l);return r}},ua=class extends In{InterpolantFactoryMethodLinear(t){return new Wc(this.times,this.values,this.getValueSize(),t)}};ua.prototype.ValueTypeName="quaternion";ua.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends In{constructor(t,e,i){super(t,e,i)}};es.prototype.ValueTypeName="string";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=Go;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var Xc=class extends In{};Xc.prototype.ValueTypeName="vector";var jc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(c){a++,r===!1&&s.onStart!==void 0&&s.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,s.onProgress!==void 0&&s.onProgress(c,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,d){return u.push(c,d),this},this.removeHandler=function(c){let d=u.indexOf(c);return d!==-1&&u.splice(d,2),this},this.getHandler=function(c){for(let d=0,h=u.length;d<h;d+=2){let f=u[d],m=u[d+1];if(f.global&&(f.lastIndex=0),f.test(c))return m}return null}}},pv=new jc,Yc=class{constructor(t){this.manager=t!==void 0?t:pv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Yc.DEFAULT_MATERIAL_NAME="__DEFAULT";var da=class extends Ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new te(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Nr=class extends da{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new te(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Al=new ie,gd=new it,xd=new it,Zc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pt(512,512),this.map=null,this.mapPass=null,this.matrix=new ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ar,this._frameExtents=new Pt(1,1),this._viewportCount=1,this._viewports=[new Re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;gd.setFromMatrixPosition(t.matrixWorld),e.position.copy(gd),xd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(xd),e.updateMatrixWorld(),Al.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Al),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Al)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Kc=class extends Zc{constructor(){super(new Qo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ur=class extends da{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.target=new Ye,this.shadow=new Kc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var lh="\\[\\]\\.:\\/",mv=new RegExp("["+lh+"]","g"),ch="[^"+lh+"]",gv="[^"+lh.replace("\\.","")+"]",xv=/((?:WC+[\/:])*)/.source.replace("WC",ch),yv=/(WCOD+)?/.source.replace("WCOD",gv),vv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ch),_v=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ch),bv=new RegExp("^"+xv+yv+vv+_v+"$"),Mv=["material","materials","bones","map"],qc=class{constructor(t,e,i){let s=i||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Se=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(mv,"")}static parseTrackName(t){let e=bv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Mv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let u=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===u){u=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(u!==void 0){if(t[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let o=t[s];if(o===void 0){let u=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=qc;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var J_=new Float32Array(1);var yd=new ie,ns=class{constructor(t,e,i=0,s=1/0){this.ray=new Ki(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Tr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return yd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(yd),this}intersectObject(t,e=!0,i=[]){return Jc(t,this,i,e),i.sort(vd),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Jc(t[s],this,i,e);return i.sort(vd),i}};function vd(n,t){return n.distance-t.distance}function Jc(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Jc(r[o],t,e,!0)}}var Fr=class{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Ge(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var fa=class extends ii{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Yd={type:"change"},uh={type:"start"},Kd={type:"end"},ya=new Ki,Zd=new kn,Ev=Math.cos(70*Ld.DEG2RAD),Be=new it,mn=2*Math.PI,ge={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},hh=1e-6,va=class extends fa{constructor(t,e=null){super(t,e),this.state=ge.NONE,this.enabled=!0,this.target=new it,this.cursor=new it,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Dn.ROTATE,MIDDLE:Dn.DOLLY,RIGHT:Dn.PAN},this.touches={ONE:is.ROTATE,TWO:is.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new it,this._lastQuaternion=new zn,this._lastTargetPosition=new it,this._quat=new zn().setFromUnitVectors(t.up,new it(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Fr,this._sphericalDelta=new Fr,this._scale=1,this._panOffset=new it,this._rotateStart=new Pt,this._rotateEnd=new Pt,this._rotateDelta=new Pt,this._panStart=new Pt,this._panEnd=new Pt,this._panDelta=new Pt,this._dollyStart=new Pt,this._dollyEnd=new Pt,this._dollyDelta=new Pt,this._dollyDirection=new it,this._mouse=new Pt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Sv.bind(this),this._onPointerDown=wv.bind(this),this._onPointerUp=Tv.bind(this),this._onContextMenu=Iv.bind(this),this._onMouseWheel=Rv.bind(this),this._onKeyDown=Cv.bind(this),this._onTouchStart=Pv.bind(this),this._onTouchMove=zv.bind(this),this._onMouseDown=Av.bind(this),this._onMouseMove=kv.bind(this),this._interceptControlDown=Dv.bind(this),this._interceptControlUp=Lv.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Yd),this.update(),this.state=ge.NONE}update(t=null){let e=this.object.position;Be.copy(e).sub(this.target),Be.applyQuaternion(this._quat),this._spherical.setFromVector3(Be),this.autoRotate&&this.state===ge.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=mn:i>Math.PI&&(i-=mn),s<-Math.PI?s+=mn:s>Math.PI&&(s-=mn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Be.setFromSpherical(this._spherical),Be.applyQuaternion(this._quatInverse),e.copy(this.target).add(Be),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Be.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new it(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let u=new it(this._mouse.x,this._mouse.y,0);u.unproject(this.object),this.object.position.sub(u).add(a),this.object.updateMatrixWorld(),o=Be.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(ya.origin.copy(this.object.position),ya.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ya.direction))<Ev?this.object.lookAt(this.target):(Zd.setFromNormalAndCoplanarPoint(this.object.up,this.target),ya.intersectPlane(Zd,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>hh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>hh||this._lastTargetPosition.distanceToSquared(this.target)>hh?(this.dispatchEvent(Yd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?mn/60*this.autoRotateSpeed*t:mn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Be.setFromMatrixColumn(e,0),Be.multiplyScalar(-t),this._panOffset.add(Be)}_panUp(t,e){this.screenSpacePanning===!0?Be.setFromMatrixColumn(e,1):(Be.setFromMatrixColumn(e,0),Be.crossVectors(this.object.up,Be)),Be.multiplyScalar(t),this._panOffset.add(Be)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Be.copy(s).sub(this.target);let r=Be.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(mn*this._rotateDelta.x/e.clientHeight),this._rotateUp(mn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(mn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-mn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(mn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-mn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(mn*this._rotateDelta.x/e.clientHeight),this._rotateUp(mn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Pt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function wv(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function Sv(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Tv(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Kd),this.state=ge.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Av(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Dn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=ge.DOLLY;break;case Dn.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ge.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ge.ROTATE}break;case Dn.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ge.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ge.PAN}break;default:this.state=ge.NONE}this.state!==ge.NONE&&this.dispatchEvent(uh)}function kv(n){switch(this.state){case ge.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case ge.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case ge.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Rv(n){this.enabled===!1||this.enableZoom===!1||this.state!==ge.NONE||(n.preventDefault(),this.dispatchEvent(uh),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Kd))}function Cv(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function Pv(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case is.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=ge.TOUCH_ROTATE;break;case is.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=ge.TOUCH_PAN;break;default:this.state=ge.NONE}break;case 2:switch(this.touches.TWO){case is.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=ge.TOUCH_DOLLY_PAN;break;case is.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=ge.TOUCH_DOLLY_ROTATE;break;default:this.state=ge.NONE}break;default:this.state=ge.NONE}this.state!==ge.NONE&&this.dispatchEvent(uh)}function zv(n){switch(this._trackPointer(n),this.state){case ge.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case ge.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case ge.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case ge.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=ge.NONE}}function Iv(n){this.enabled!==!1&&n.preventDefault()}function Dv(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Lv(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ci(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Ne,u=0;for(let c=0;c<n.length;++c){let d=n[c],h=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,f,c),u+=f}}if(e){let c=0,d=[];for(let h=0;h<n.length;++h){let f=n[h].index;for(let m=0;m<f.count;++m)d.push(f.getX(m)+c);c+=n[h].attributes.position.count}l.setIndex(d)}for(let c in r){let d=qd(r[c]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,d)}for(let c in o){let d=o[c][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let h=0;h<d;++h){let f=[];for(let x=0;x<o[c].length;++x)f.push(o[c][x][h]);let m=qd(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(m)}}return l}function qd(n){let t,e,i,s=-1,r=0;for(let u=0;u<n.length;++u){let c=n[u];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=c.gpuType),s!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*e}let o=new t(r),a=new je(o,e,i),l=0;for(let u=0;u<n.length;++u){let c=n[u];if(c.isInterleavedBufferAttribute){let d=l/e;for(let h=0,f=c.count;h<f;h++)for(let m=0;m<e;m++){let x=c.getComponent(h,m);a.setComponent(h+d,m,x)}}else o.set(c.array,l);l+=c.count*e}return s!==void 0&&(a.gpuType=s),a}var _a=new TextDecoder("utf-8");function Jd(n){let t=[],e={},i=0,s=1,r=(o,a)=>{let l=o&255,u=o>>8&255,c=o>>16&255,d=o>>>24&255;for(let h=a;h<n.length-5;h++)if(n[h]===2&&n[h+1]===l&&n[h+2]===u&&n[h+3]===c&&n[h+4]===d)return h;return-1};for(;;){let o=r(s,i);if(o<0)break;let a=o+5,l=0,u=0,c;do c=n[a++],l|=(c&127)<<u,u+=7;while(c>=128&&a<n.length);if(!(l in e)){let d=n[a],h=_a.decode(n.subarray(a+1,a+1+d));d>0&&/^[A-Za-z_][A-Za-z0-9_]*$/.test(h)?(e[l]=h,a+=1+d):e[l]="?"+l}t.push({id:s,pos:o,hend:a,type:e[l]}),i=a,s++}return t.forEach((o,a)=>{o.next=a+1<t.length?t[a+1].pos:n.length}),t}function Ov(n){let t=Jd(n),e=new DataView(n.buffer,n.byteOffset,n.byteLength),i=new Map;return t.forEach(s=>{if(s.type!=="Node"||n[s.hend+4]!==3||s.next-s.hend<30)return;let r=e.getFloat64(s.hend+5,!0),o=e.getFloat64(s.hend+13,!0);if(!(!Number.isFinite(r)||!Number.isFinite(o)||Math.abs(r)>1e6||Math.abs(o)>1e6)){for(let a=s.hend+21;a<Math.min(s.next-3,s.hend+70);a++)if(n[a]===3&&n[a+1]===2&&n[a+2]>0&&n[a+2]<9){let l=_a.decode(n.subarray(a+3,a+3+n[a+2]));if(/^[A-Za-z]{0,2}\d{1,3}(:\d{1,2})?$/.test(l)){(i.get(l)||i.set(l,[]).get(l)).push([r,o]);break}}}}),i}var Qd=(n,t)=>{let e=!1;for(let i=0,s=t.length-1;i<t.length;s=i++){let r=t[i],o=t[s];r[1]>n[1]!=o[1]>n[1]&&n[0]<(o[0]-r[0])*(n[1]-r[1])/(o[1]-r[1])+r[0]&&(e=!e)}return e},Nv=(n,t,e)=>{let i=e[0]-t[0],s=e[1]-t[1],r=i*i+s*s||1,o=Math.max(0,Math.min(1,((n[0]-t[0])*i+(n[1]-t[1])*s)/r));return Math.hypot(n[0]-t[0]-i*o,n[1]-t[1]-s*o)},Hr=(n,t)=>Qd(n,t)?0:Math.min(...t.map((e,i)=>Nv(n,e,t[(i+1)%t.length]))),Uv=n=>{let t=n.c,e=Math.hypot(t[2]-t[0],t[3]-t[1])||1;return{o:[t[0],t[1]],u:[(t[2]-t[0])/e,(t[3]-t[1])/e]}};function tf(n,t,e=[]){let i={calc:!1,spans:[],members:e.map((d,h)=>({mi:h,csi:null})),max:null};if(!n||n.length<20)return i;let s=Jd(n),r=new DataView(n.buffer,n.byteOffset,n.byteLength);if(!s.some(d=>d.type==="FrameResult"))return i;let o=new Map,a=null;if(s.forEach(d=>{if(d.type==="MemberSpan"){let h=d.hend+4;if(n[h]!==2){a=null;return}let f=n[h+1],m=_a.decode(n.subarray(h+2,h+2+f));a=o.get(m)||o.set(m,{lab:m,csi:-1,n:0}).get(m)}else if(d.type==="MemberSpanResult"&&a&&d.next-d.hend>=72){let h=m=>r.getFloat32(d.hend+m,!0),f=h(64);if(!Number.isFinite(f)||f<0||f>50)return;if(a.n++,f>a.csi){a.csi=f,a.parts=[h(48),h(52),h(56),h(60)],a.at=h(24);let m=n.subarray(d.next-8,d.next),x=m.lastIndexOf(2);a.combo=x>=0&&x+2+m[x+1]<=m.length?_a.decode(m.subarray(x+2,x+2+m[x+1])):""}}else d.type!=="MemberSpanResult"&&(a=null)}),![...o.values()].some(d=>d.n))return i;i.calc=!0;let l=t?Ov(t):new Map,u=e.map(Uv);o.forEach(d=>{if(!d.n)return;let[h,f]=d.lab.replace(/[^\w:-]/g,"").split("-"),m=l.get(h)||[],x=l.get(f)||[],g={lab:d.lab,csi:d.csi,parts:d.parts,at:d.at,combo:d.combo,a:null,b:null,on:[]},p=1/0,_=-1,v=!1;if(m.forEach(y=>x.forEach(S=>{let T=Math.hypot(S[0]-y[0],S[1]-y[1]);T<1||e.forEach((k,D)=>{let{u:w}=u[D],M=Math.abs(((S[0]-y[0])*w[1]-(S[1]-y[1])*w[0])/T),O=Hr([(y[0]+S[0])/2,(y[1]+S[1])/2],k.poly)*3+M*T+.2*(Hr(y,k.poly)+Hr(S,k.poly));O<p&&(p=O,_=D,g.a=y,g.b=S,v=Hr([(y[0]+S[0])/2,(y[1]+S[1])/2],k.poly)<25&&M*T<40)})})),_>=0&&v){let y=g.a,S=g.b,T=Math.hypot(S[0]-y[0],S[1]-y[1]),k=Math.max(8,Math.ceil(T/40));e.forEach((D,w)=>{let{o:M,u:O}=u[w],R=Math.abs(((S[0]-y[0])*O[1]-(S[1]-y[1])*O[0])/T);if(w!==_&&R>.06)return;let L=N=>(N[0]-M[0])*O[0]+(N[1]-M[1])*O[1],X=[];for(let N=0;N<=k;N++){let A=[y[0]+(S[0]-y[0])*N/k,y[1]+(S[1]-y[1])*N/k];(Qd(A,D.poly)||Hr(A,D.poly)<8)&&X.push(L(A))}if(w===_||X.length>=2){let N=X.length>=2?[Math.min(...X),Math.max(...X)]:[L(y),L(S)].sort((A,V)=>A-V);g.on.push({mi:w,s0:N[0],s1:N[1]})}}),g.on.sort((D,w)=>(w.mi===_)-(D.mi===_))}g.mi=g.on.length?g.on[0].mi:-1,i.spans.push(g)}),e.forEach((d,h)=>{let f=i.spans.flatMap(v=>v.on.filter(y=>y.mi===h).map(y=>({s:v,e:y}))).sort((v,y)=>v.e.s0-y.e.s0);if(!f.length)return;let{o:m,u:x}=u[h],g=d.poly.map(v=>(v[0]-m[0])*x[0]+(v[1]-m[1])*x[1]),p=Math.min(...g),_=Math.max(...g);f.forEach(({e:v},y)=>{v.c0=y?(f[y-1].e.s1+v.s0)/2:p,v.c1=y<f.length-1?(v.s1+f[y+1].e.s0)/2:_}),i.members[h].csi=Math.max(...f.map(v=>v.s.csi)),i.members[h].segs=f.map(({s:v,e:y})=>({lab:v.lab,csi:v.csi,c0:y.c0,c1:y.c1,s0:y.s0,s1:y.s1}))});let c=i.spans.map(d=>d.csi);return i.max=c.length?Math.max(...c):null,i}var En=new TextDecoder("utf-8");async function ba(n,t){let e=new DecompressionStream(t),i=new Blob([n]).stream().pipeThrough(e);return new Uint8Array(await new Response(i).arrayBuffer())}async function Fv(n){let t=new Uint8Array(n),e=new DataView(t.buffer,t.byteOffset,t.byteLength),i=t.length-22;for(;i>=0&&e.getUint32(i,!0)!==101010256;)i--;if(i<0)throw new Error("S\xFAbor nie je ZIP / Pamir projekt.");let s=e.getUint16(i+10,!0),r=e.getUint32(i+16,!0),o={};for(let a=0;a<s;a++){let l=e.getUint16(r+10,!0),u=e.getUint32(r+20,!0),c=e.getUint16(r+28,!0),d=e.getUint16(r+30,!0),h=e.getUint16(r+32,!0),f=e.getUint32(r+42,!0),m=En.decode(t.subarray(r+46,r+46+c));r+=46+c+d+h;let x=e.getUint16(f+26,!0),g=e.getUint16(f+28,!0),p=t.subarray(f+30+x+g,f+30+x+g+u);o[m]=l===0?p:await ba(p,"deflate-raw")}return o}function Bv(n,t){let e=i=>n[t+i].toString(16).padStart(2,"0");return[e(3)+e(2)+e(1)+e(0),e(5)+e(4),e(7)+e(6),e(8)+e(9),[10,11,12,13,14,15].map(e).join("")].join("-")}var dh=n=>n.length>2&&n[0]===120;function rf(n){let t=[],e={},i=new DataView(n.buffer,n.byteOffset,n.byteLength),s=0,r=1,o=(a,l)=>{let u=a&255,c=a>>8&255,d=a>>16&255,h=a>>>24&255;for(let f=l;f<n.length-5;f++)if(n[f]===2&&n[f+1]===u&&n[f+2]===c&&n[f+3]===d&&n[f+4]===h)return f;return-1};for(;;){let a=o(r,s);if(a<0)break;let l=a+5,u=0,c=0,d;do d=n[l++],u|=(d&127)<<c,c+=7;while(d>=128);if(!(u in e)){let h=n[l],f=En.decode(n.subarray(l+1,l+1+h));h>0&&/^[A-Za-z_][A-Za-z0-9_]*$/.test(f)?(e[u]=f,l+=1+h):e[u]="?"+u}t.push({id:r,pos:a,hend:l,type:e[u]}),s=l,r++}return t.forEach((a,l)=>{a.next=l+1<t.length?t[l+1].pos:n.length}),{objs:t,dv:i}}var Pe=n=>Number.isFinite(n)&&Math.abs(n)<2e5,of=new Set([64,192,63,191,65,193,0,62,190,61,189]);function li(n,t,e,i){let s=[];for(let r=0;r<i;r++){if(!of.has(t[e+8*r+7]))return null;let o=n.getFloat64(e+8*r,!0);if(!Pe(o))return null;s.push(o)}return s}function ef(n,t){let e=n[t+1];return En.decode(n.subarray(t+2,t+2+e))}function af(n,t,e,i,s){let r=new Map;if(i.forEach(a=>r.set(a,[])),!i.size)return r;let o=0;for(let a=0;a<n.length-5;a++){if(n[a]!==1)continue;let l=t.getInt32(a+1,!0),u=r.get(l);if(!u)continue;for(;o+1<e.length&&e[o+1].pos<=a;)o++;let c=e[o];a<c.hend||s&&s.has(c.type)||u.push(a)}return r}var Hv=(n,t)=>{let e=0,i=n.length;for(;e<i;){let s=e+i>>1;n[s]<=t?e=s+1:i=s}return e-1};function nf(n,t){let e=0,i=0;n.forEach((p,_)=>{let v=n[(_+1)%n.length],y=Math.hypot(v[0]-p[0],v[1]-p[1]);y>i&&(i=y,e=_)});let s=n[e],r=n[(e+1)%n.length],o=[(r[0]-s[0])/i,(r[1]-s[1])/i];(o[0]<-1e-9||Math.abs(o[0])<1e-9&&o[1]<0)&&(o=[-o[0],-o[1]]);let a=[-o[1],o[0]],l=n.map(p=>p[0]*o[0]+p[1]*o[1]),u=n.map(p=>p[0]*a[0]+p[1]*a[1]),c=Math.min(...l),d=Math.max(...l),h=Math.min(...u),f=Math.max(...u),m=(h+f)/2,x=(p,_)=>[o[0]*p+a[0]*_,o[1]*p+a[1]*_];return{c:[...x(c,m),...x(d,m)],poly:n,key:t,depth:f-h,len:d-c,real:!0}}function Vv(n){let{objs:t,dv:e}=rf(n),i=t.map(H=>H.pos),s=/EntityName\x02([\s\S])/.exec(En.decode(n.subarray(0,400))),r="";{let H=n.indexOf(2,t[1]?t[1].hend:0);r=ef(n,t[1].hend).trim()}let o=[],a=H=>{let Y=H.hend;if(n[Y]!==5)return null;let et=n[Y+1],P=[];if(Y+2+16*et>n.length)return null;for(let K=0;K<et;K++){let C=e.getFloat64(Y+2+16*K,!0),tt=e.getFloat64(Y+10+16*K,!0);if(!Pe(C)||!Pe(tt))return null;P.push([Math.abs(C)<1e-6?0:C,Math.abs(tt)<1e-6?0:tt])}return P},l=new Map(t.map((H,Y)=>[H.id,Y])),u=H=>{if(n[H.hend]!==1)return 0;let Y=l.get(e.getInt32(H.hend+1,!0));if(Y==null||t[Y].type!=="MemberPart")return 0;let et=t[Y+1];if(!et||et.type!=="MemberLayer"||et.next-et.hend<4)return 0;let P=e.getInt32(et.hend,!0);return P>=-3&&P<=3?P:0};if(t.forEach((H,Y)=>{if(H.type==="ModelMember")for(let et=Y+1;et<Y+6&&et<t.length&&t[et].type!=="ModelMember";et++){if(t[et].type!=="Polygon2D")continue;let P=a(t[et]);if(P&&P.length>=3){let K=u(H),C=P.map(tt=>tt.map(ht=>Math.round(ht)).join(",")).sort().join("|")+(K?"@"+K:"");if(!o.some(tt=>tt.key===C)){let tt=nf(P,C);K&&(tt.ly=K),o.push(tt)}}break}}),!o.length){let H=(tt,ht)=>{let Mt=[];for(let vt=0;vt<ht;vt++){let Tt=e.getFloat64(tt+8*vt,!0);if(!(Math.abs(Tt)<1e-6||of.has(n[tt+8*vt+7]))||!Pe(Tt))return null;Mt.push(Math.abs(Tt)<1e-6?0:Tt)}return Mt},Y=tt=>{if(!tt||tt.type!=="Point2DList"||n[tt.hend]!==5)return null;let ht=n[tt.hend+1],Mt=[];for(let vt=0;vt<ht;vt++){let Tt=H(tt.hend+2+16*vt,2);if(!Tt)return null;Mt.push(Tt)}return Mt.length>=2?Mt:null},et=new Map,P=new Map;t.forEach((tt,ht)=>{if(tt.type==="MemberEndpoint"&&n[tt.hend]===1){let Mt=e.getInt32(tt.hend+1,!0),vt=n[tt.hend+5];if(vt>1)return;for(let Tt=ht+1;Tt<ht+24&&Tt<t.length&&!(t[Tt].type==="MemberEndpoint"||t[Tt].type==="MemberPartCollection"||t[Tt].type==="Member");Tt++){let Ct=Y(t[Tt]);if(Ct){(et.get(Mt)||et.set(Mt,[]).get(Mt))[vt]=Ct;break}}}if(tt.type==="MemberPartCollection"&&n[tt.hend]===1){let Mt=e.getInt32(tt.hend+1,!0),vt=[];for(let Tt=ht+1;Tt<ht+30&&Tt<t.length;Tt++){let Ct=t[Tt].type;if(Ct==="MemberPartCollection"||Ct==="MemberEndpoint"||Ct==="Member")break;if(Ct!=="MemberPart")continue;let G=t[Tt],z=[];for(let ft=G.hend;ft<G.next-32&&z.length<8;ft++)if(n[ft]===3){let bt=H(ft+1,4);bt&&bt.some(At=>Math.abs(At)>.5)&&(z.some(At=>At.every((kt,Lt)=>Math.abs(kt-bt[Lt])<.05))||z.push(bt),ft+=32)}z.length>=3&&vt.push(z)}vt.length&&P.set(Mt,vt)}});let K=(tt,ht)=>Math.hypot(tt[0]-ht[0],tt[1]-ht[1]),C=(tt,ht)=>tt[0]*ht[0]+tt[1]*ht[1];P.forEach((tt,ht)=>{let Mt=et.get(ht)||[];tt.forEach(vt=>{let Tt=vt.slice(1,5),Ct=I=>{let U=I[2]-I[0],B=I[3]-I[1],ut=Math.hypot(U,B)||1;return[U/ut,B/ut]},G=Ct(Tt[0]),z=[-G[1],G[0]],ft=I=>I[0]*z[0]+I[1]*z[1],bt=null,At=null,kt=-1;for(let I of Tt)for(let U of Tt){let B=ft(U)-ft(I);B>kt&&Math.abs(Ct(I)[0]*Ct(U)[1]-Ct(I)[1]*Ct(U)[0])<.001&&Math.abs(C(Ct(I),Ct(U))-1)<.001&&(kt=B,bt=I,At=U)}if(!bt||kt<5)return;let Lt=[bt[0],bt[1]],Dt=[bt[2],bt[3]],Ot=[At[0],At[1]],Yt=[At[2],At[3]],W=(I,U)=>{for(let B of Mt){if(!B)continue;let ut=B[0],pt=B[B.length-1];if(K(ut,I)<.6&&K(pt,U)<.6)return B;if(K(pt,I)<.6&&K(ut,U)<.6)return B.slice().reverse()}return[I,U]},b=[...W(Ot,Lt),...W(Dt,Yt)].filter((I,U,B)=>K(I,B[(U+1)%B.length])>.05),E=b.map(I=>I.map(U=>Math.round(U)).join(",")).sort().join("|");b.length>=3&&!o.some(I=>I.key===E)&&o.push(nf(b,E))})})}o.length||t.filter(H=>H.type==="MemberPart").forEach(H=>{let Y=[];for(let Tt=H.hend;Tt<H.next-32&&Y.length<6;Tt++)if(n[Tt]===3){let Ct=li(e,n,Tt+1,4);Ct&&Ct.some(G=>Math.abs(G)>.5)&&(Y.some(G=>G.every((z,ft)=>Math.abs(z-Ct[ft])<.05))||Y.push(Ct),Tt+=32)}let et,P,K;if(Y.length>=3)[et,P,K]=Y;else if(Y.length===2)[P,K]=Y,et=P.map((Tt,Ct)=>(Tt+K[Ct])/2);else if(Y.length===1){let Tt=Y[0],Ct=Math.hypot(Tt[2]-Tt[0],Tt[3]-Tt[1])||1,G=[-(Tt[3]-Tt[1])/Ct,(Tt[2]-Tt[0])/Ct],z=95,ft=G[1]<0?-1:1;P=Tt,K=[Tt[0]+G[0]*z*ft,Tt[1]+G[1]*z*ft,Tt[2]+G[0]*z*ft,Tt[3]+G[1]*z*ft],et=P.map((bt,At)=>(bt+K[At])/2)}else return;let C=[[P[0],P[1]],[P[2],P[3]],[K[2],K[3]],[K[0],K[1]]],tt=Math.hypot(et[2]-et[0],et[3]-et[1])||1,ht=[-(et[3]-et[1])/tt,(et[2]-et[0])/tt],Mt=C.map(Tt=>Tt[0]*ht[0]+Tt[1]*ht[1]),vt=C.map(Tt=>Tt.map(Ct=>Math.round(Ct)).join(",")).join("|");o.some(Tt=>Tt.key===vt)||o.push({c:et,poly:C,key:vt,depth:Math.max(...Mt)-Math.min(...Mt),est:Y.length===1})});let c={};t.filter(H=>H.type==="NailplateConnector").forEach(H=>{let Y=e.getFloat64(H.hend+32,!0),et=e.getFloat64(H.hend+40,!0);c[H.id]={name:ef(n,H.hend+48),w:Y,l:et,pos:H.pos,hend:H.hend,next:H.next,pg:Bv(n,H.hend+16)}});let d=[];{let H=af(n,e,t,new Set(Object.keys(c).map(Number)));Object.entries(c).forEach(([Y,et])=>{d.push([et.pos,et]),H.get(+Y).forEach(P=>d.push([P,et]))})}d.sort((H,Y)=>H[0]-Y[0]);let h=[],f=[];{let H=[],Y=!1;t.forEach(et=>{let P=et.type;if(P==="PlateAreaNode")H=[],Y=!1;else if(P==="WoodPlateOverlap")Y=!0;else if(P==="Polygon2D"&&Y){if(Y=!1,n[et.hend]===5){let K=n[et.hend+1],C=[];for(let tt=0;tt<K;tt++)C.push([e.getFloat64(et.hend+2+16*tt,!0),e.getFloat64(et.hend+10+16*tt,!0)]);H.push(C)}}else P==="PlateCenterNode"&&(h.push([e.getFloat64(et.hend+5,!0),e.getFloat64(et.hend+13,!0)]),f.push(H),H=[])})}let m=H=>{let Y=n.subarray(H.hend,H.next);for(let et=140;et<Y.length-28;et++)if(Y[et]===3&&Y[et+1]>=3&&Y[et+1]<=6&&Y[et+2]===3&&Y[et+3]===3){let P=new DataView(Y.buffer,Y.byteOffset+et+20,8).getFloat64(0,!0);return Pe(P)?P:null}return null},x=(H,Y,et,P)=>{let K=Y.flat();if(!K.length)return 0;let C=new Set;Y.forEach(ht=>ht.forEach((Mt,vt)=>{let Tt=ht[(vt+1)%ht.length];Math.hypot(Tt[0]-Mt[0],Tt[1]-Mt[1])>3&&C.add(Math.round((Math.atan2(Tt[1]-Mt[1],Tt[0]-Mt[0])*180/Math.PI%180+180)%180*1e3)/1e3)}));let tt=null;return C.forEach(ht=>[ht,(ht+90)%180].forEach(Mt=>{let vt=Mt*Math.PI/180,Tt=[Math.cos(vt),Math.sin(vt)],Ct=[-Tt[1],Tt[0]],G=0;for(let z of K){let ft=(z[0]-H[0])*Tt[0]+(z[1]-H[1])*Tt[1],bt=(z[0]-H[0])*Ct[0]+(z[1]-H[1])*Ct[1];if(Math.abs(ft)>P/2+.6||Math.abs(bt)>et/2+.6)return;(Math.abs(Math.abs(ft)-P/2)<.6||Math.abs(Math.abs(bt)-et/2)<.6)&&G++}(!tt||G>tt[1])&&(tt=[Mt,G])})),tt?tt[0]:0};Object.values(c).forEach(H=>{H.ang=m(H)});let g=d.map(([H,Y],et)=>{let P=h[et]||null,K=H===Y.pos;return{type:Y.name,w:Y.w,l:Y.l,pg:Y.pg,at:P,a:P?K&&Y.ang!=null?Y.ang:x(P,f[et]||[],Y.w,Y.l):0}}),p=En.decode(n),_=(p.match(/(\d{1,2},\d{1,2})°/)||[])[1]||"",v=(p.match(/\x02\x05(GL\d\d[hc])/)||p.match(/\x02\x03(C\d\d)/)||[])[1]||"",y=[...new Set(p.match(/Řezivo \d+/g)||[])],S=o.flatMap(H=>H.poly.map(Y=>Y[0])),T=o.flatMap(H=>H.poly.map(Y=>Y[1])),k=Math.min(Math.max(...T),...o.filter(H=>{let Y=Math.abs(H.c[2]-H.c[0]);return Y>1&&Math.abs(H.c[3]-H.c[1])<.035*Y}).map(H=>Math.min(...H.poly.map(Y=>Y[1])))),D=[Math.min(...S),Math.min(...T),Math.max(...S),Math.max(...T)],w=o.filter(H=>Math.abs(H.c[3]-H.c[1])<.035*Math.abs(H.c[2]-H.c[0])&&Math.min(H.c[1],H.c[3])<k+200),M=w.length?[Math.min(...w.flatMap(H=>[H.c[0],H.c[2]])),Math.max(...w.flatMap(H=>[H.c[0],H.c[2]]))]:[D[0],D[2]],O=+(_||"0").replace(",","."),R=(()=>{let H=o.filter(P=>Math.abs(P.c[2]-P.c[0])>.1*Math.abs(P.c[3]-P.c[1])).flatMap(P=>P.poly).slice().sort((P,K)=>P[0]-K[0]||P[1]-K[1]),Y=(P,K,C)=>(K[0]-P[0])*(C[1]-P[1])-(K[1]-P[1])*(C[0]-P[0]),et=[];return H.slice().reverse().forEach(P=>{for(;et.length>=2&&Y(et[et.length-2],et[et.length-1],P)<=0;)et.pop();et.push(P)}),et})(),L=H=>R.some((Y,et)=>{if(et===R.length-1)return!1;let P=R[et+1],K=[P[0]-Y[0],P[1]-Y[1]],C=K[0]*K[0]+K[1]*K[1]||1e-9,tt=Math.max(0,Math.min(1,((H[0]-Y[0])*K[0]+(H[1]-Y[1])*K[1])/C));return Math.hypot(H[0]-Y[0]-K[0]*tt,H[1]-Y[1]-K[1]*tt)<3}),X=H=>{let Y=H.poly;for(let et=0;et<Y.length;et++){let P=Y[et],K=Y[(et+1)%Y.length];if(Math.hypot(K[0]-P[0],K[1]-P[1])>150&&L(P)&&L(K))return!0}return!1},N=H=>Math.abs(H.c[2]-H.c[0])<.1*Math.abs(H.c[3]-H.c[1]),A=(H,Y)=>{let et=-1/0;for(let P=0;P<H.length;P++){let K=H[P],C=H[(P+1)%H.length];(K[0]-Y)*(C[0]-Y)>0||K[0]===C[0]||(et=Math.max(et,K[1]+(C[1]-K[1])*(Y-K[0])/(C[0]-K[0])))}return et},V=H=>{let Y=H.poly.map(tt=>tt[0]),et=Math.min(...Y),P=Math.max(...Y),K=0,C=0;for(let tt=1;tt<6;tt++){let ht=et+(P-et)*tt/6,Mt=A(H.poly,ht);isFinite(Mt)&&(C++,o.some(vt=>vt!==H&&!N(vt)&&A(vt.poly,ht)>Mt+5)||K++)}return C&&K>=C*.6};o.forEach(H=>{let Y=H.c,et=Y[2]-Y[0],P=Y[3]-Y[1],K=Math.hypot(et,P)||1,C=[et/K,P/K];if(!H.real){let Tt=H.poly.map(Ct=>Ct[0]*C[0]+Ct[1]*C[1]);H.len=Math.max(...Tt)-Math.min(...Tt)}let tt=Math.abs(Math.atan2(P,et)*180/Math.PI)%180,ht=Math.min(tt,180-tt),Mt=Math.min(Y[1],Y[3]),vt=Math.max(Y[1],Y[3]);ht>85?H.kind=Math.min(Math.abs(Y[0]-M[0]),Math.abs(Y[0]-M[1]))<220?"Koncov\xE1 vertik\xE1la":"Svislica":ht<2&&Mt<k+200?H.kind="Doln\xFD p\xE1s":O&&Math.abs(ht-O)<3||ht<2&&vt>D[3]-250||ht<75&&(X(H)||V(H))?H.kind="Horn\xFD p\xE1s":H.kind="Diagon\xE1la"});{let H=0,Y=0,et=0;o.slice().sort((P,K)=>Math.min(P.c[0],P.c[2])-Math.min(K.c[0],K.c[2])).forEach(P=>{P.label=P.kind==="Horn\xFD p\xE1s"?"O"+ ++H:P.kind==="Doln\xFD p\xE1s"?"U"+ ++Y:String(++et)})}let j={},Q={};t.forEach(H=>{if(H.type!=="RectangularMaterialProfile")return;let Y=[];for(let et=H.hend;et<H.next-7&&Y.length<2;et++){let P=e.getFloat64(et,!0);P>=20&&P<=400&&Number.isInteger(P*2)&&(Y.push(P),et+=7)}Y.length===2&&(j[Y[1]]=(j[Y[1]]||0)+1,Q[Y[0]]=(Q[Y[0]]||0)+1)});let rt=+Object.keys(j).sort((H,Y)=>j[Y]-j[H])[0]||45,ot=Math.min(...Object.keys(j).map(Number)),nt=ot>=20&&rt>ot+5?rt/ot:1,yt=Math.abs(nt-Math.round(nt))<.02?Math.round(nt):1,st=Object.keys(Q).map(Number),Et=o.length&&st.length&&o.every(H=>Math.abs(H.depth-rt)<1.5)&&st.every(H=>H>rt+5);if(Et){let H=+Object.keys(Q).sort((Y,et)=>Q[et]-Q[Y])[0];o.forEach(Y=>{Y.sd=H}),rt=H}if(g.some(H=>!H.at)){let H=[],Y=P=>{let K=P.c,C=Math.hypot(K[2]-K[0],K[3]-K[1])||1;return{a:[K[0],K[1]],b:[K[2],K[3]],u:[(K[2]-K[0])/C,(K[3]-K[1])/C]}};o.forEach((P,K)=>o.forEach((C,tt)=>{if(tt<=K||P.kind!==C.kind||!/pás/.test(P.kind||""))return;let ht=Y(P),Mt=Y(C);if(!(Math.abs(ht.u[0]*Mt.u[1]-ht.u[1]*Mt.u[0])>.02))for(let vt of[ht.a,ht.b])for(let Tt of[Mt.a,Mt.b])Math.hypot(vt[0]-Tt[0],vt[1]-Tt[1])<30&&H.push({at:[(vt[0]+Tt[0])/2,(vt[1]+Tt[1])/2],a:(Math.atan2(ht.u[1],ht.u[0])*180/Math.PI%180+180)%180})})),H.sort((P,K)=>P.at[0]-K.at[0]);let et=0;g.forEach(P=>{!P.at&&et<H.length&&(P.at=H[et].at,P.a=H[et].a,P.guess=!0,et++)})}let Z=0,J=[];t.forEach((H,Y)=>{if(H.type!=="SiteCut")return;let et=t.slice(Y+1,Y+12).find(P=>P.type==="FrameOwnership");if(et)for(let P=et.hend;P<et.next-2;P++){if(n[P]!==5)continue;let K=n[P+1];if(K<3||K>16||P+2+16*K>et.next)continue;let C=[];for(let tt=0;tt<K;tt++){let ht=e.getFloat64(P+2+16*tt,!0),Mt=e.getFloat64(P+10+16*tt,!0);if(!Pe(ht)||!Pe(Mt)||Math.abs(ht)>3e4||Math.abs(Mt)>3e4){C.length=0;break}C.push([Math.round(ht*10)/10,Math.round(Mt*10)/10])}if(C.length===K){J.push(C);break}}});let dt=t.some(H=>H.type==="BracingFrameWebPattern");return{name:r,members:o,plates:g,runner:Z,brace:dt,site:J.length?J:void 0,th:rt,ply:yt>1&&!Et?yt:void 0,pitch:_.replace(",","."),mat:v,nMembers:y.length||o.length,box:[Math.min(...S),Math.min(...T),Math.max(...S),Math.max(...T)]}}function Gv(n){let t=(a,l)=>{let u=[(a[0][0]+a[1][0])/2,(a[0][1]+a[1][1])/2],c=[(l[0][0]+l[1][0])/2,(l[0][1]+l[1][1])/2],d=[c[0]-u[0],c[1]-u[1]],h=x=>Math.sign((x[0]-u[0])*d[1]-(x[1]-u[1])*d[0]),[f,m]=h(l[0])===h(a[0])?[l[0],l[1]]:[l[1],l[0]];return[a[0],a[1],m,f]},e=(a,l,u)=>{let c=1/0;return u.forEach(d=>d.forEach((h,f)=>{let m=d[(f+1)%d.length],x=m[0]-h[0],g=m[1]-h[1],p=l[0]*g-l[1]*x;if(Math.abs(p)<1e-9)return;let _=((h[0]-a[0])*g-(h[1]-a[1])*x)/p,v=((h[0]-a[0])*l[1]-(h[1]-a[1])*l[0])/p;_>15&&v>=-1e-6&&v<=1.000001&&_<c&&(c=_)})),c},i=n.filter(a=>a.e[0]&&a.e[1]).map(a=>({id:a.id,poly:t(a.e[0],a.e[1])})),s=i.flatMap(a=>a.poly),r=s.length?s.reduce((a,l)=>a+l[0],0)/s.length:0,o=s.length?s.reduce((a,l)=>a+l[1],0)/s.length:0;for(let a=0;a<3;a++)n.forEach(l=>{if(i.some(v=>v.id===l.id))return;let u=l.e[0]||l.e[1];if(!u)return;let c=[(u[0][0]+u[1][0])/2,(u[0][1]+u[1][1])/2],d=Math.hypot(u[1][0]-u[0][0],u[1][1]-u[0][1]),h=[-(u[1][1]-u[0][1])/d,(u[1][0]-u[0][0])/d],f=i.map(v=>v.poly),m=e(c,h,f),x=e(c,[-h[0],-h[1]],f),g=null,p=1/0;if(m<1/0&&x<1/0?[g,p]=(r-c[0])*h[0]+(o-c[1])*h[1]>=0?[h,m]:[[-h[0],-h[1]],x]:m<1/0?[g,p]=[h,m]:x<1/0&&([g,p]=[[-h[0],-h[1]],x]),!g||p>3e4)return;{let v=(S,T)=>Math.hypot(S[0]-T[0],S[1]-T[1])<3,y=i.find(S=>u.every(T=>S.poly.some(k=>v(T,k))));if(y){let S=0,T=0;y.poly.forEach((O,R)=>{let L=y.poly[(R+1)%y.poly.length],X=Math.hypot(L[0]-O[0],L[1]-O[1]);X>T&&(T=X,S=R)});let k=y.poly[S],D=y.poly[(S+1)%y.poly.length],w=[(D[0]-k[0])/T,(D[1]-k[1])/T],M=Math.abs(h[0]*w[0]+h[1]*w[1]);if(M>.2&&M<.98){let O=[-w[1],w[0]];O[0]*g[0]+O[1]*g[1]<0&&(O=[-O[0],-O[1]]);let R=e(c,O,f.filter(L=>L!==y.poly));if(R<3e4){let L=A=>A[0]*O[0]+A[1]*O[1],X=L(c)+R,N=u.map(A=>[A[0]+O[0]*(X-L(A)),A[1]+O[1]*(X-L(A))]);i.push({id:l.id,poly:[u[0],u[1],N[1],N[0]],est:!0});return}}}}{let v=(l.tg||[]).find(S=>S!=null&&S!==l.id),y=v!=null?i.find(S=>S.id===v):null;if(y){let S=e(c,h,[y.poly]),T=e(c,[-h[0],-h[1]],[y.poly]);(S<3e4||T<3e4)&&([g,p]=S<=T?[h,S]:[[-h[0],-h[1]],T])}}let _=u.map(v=>[v[0]+g[0]*p,v[1]+g[1]*p]);i.push({id:l.id,poly:t(u,_),est:!0})});return i.map(a=>{let l=n.find(d=>d.id===a.id)||{},u={poly:a.poly,est:!!a.est,sup:!!l.sup,zb:l.zb,zt:l.zt},c=l.prof;if(c){let d=(l.zt||0)+c.base;if(!c.P.length)u.zt=d;else{let h=l.r||[],f=a.poly,m=[f.reduce((_,v)=>_+v[0],0)/f.length,f.reduce((_,v)=>_+v[1],0)/f.length],x=h[0],g=h[1];if(!x||!g){let _=x||g,v=0,y=0;f.forEach((L,X)=>{let N=f[(X+1)%f.length],A=Math.hypot(N[0]-L[0],N[1]-L[1]);A>y&&(y=A,v=X)});let S=[(f[(v+1)%f.length][0]-f[v][0])/y,(f[(v+1)%f.length][1]-f[v][1])/y],T=f.map(L=>(L[0]-_[0])*S[0]+(L[1]-_[1])*S[1]),k=Math.abs(Math.min(...T))>Math.abs(Math.max(...T))?-1:1,D=k<0?Math.min(...T):Math.max(...T),w=[_[0]+S[0]*D,_[1]+S[1]*D],M=(L,X,N)=>{let A=N[0]-X[0],V=N[1]-X[1],j=A*A+V*V||1,Q=Math.max(0,Math.min(1,((L[0]-X[0])*A+(L[1]-X[1])*V)/j));return Math.hypot(L[0]-X[0]-A*Q,L[1]-X[1]-V*Q)},O=(l.tg||[])[x?1:0];if(O==null){let L=i.find(X=>X.id!==a.id&&X.poly.some((N,A)=>M(w,N,X.poly[(A+1)%X.poly.length])<5));L&&(O=L.id)}let R=O!=null?n.find(L=>L.id===O):null;if(R&&R.r&&R.r[0]&&R.r[1]){let L=R.r[0],X=[R.r[1][0]-L[0],R.r[1][1]-L[1]],N=S[0]*X[1]-S[1]*X[0];if(Math.abs(N)>1e-9){let A=((L[0]-_[0])*X[1]-(L[1]-_[1])*X[0])/N;Math.abs(A-D)<1e3&&(w=[_[0]+S[0]*A,_[1]+S[1]*A])}}x?g=w:(x=w,g=_)}let p=Math.hypot(g[0]-x[0],g[1]-x[1]);if(p>1){let _=[(g[0]-x[0])/p,(g[1]-x[1])/p];u.tp=c.P.map(([v,y])=>[x[0]+_[0]*v,x[1]+_[1]*v,d+y]),u.zt=Math.max(...u.tp.map(v=>v[2]))}else u.zt=d+Math.max(...c.P.map(_=>_[1]))}}return l.lay&&(u.pl=l.lay.pw>1?Math.round(l.lay.pw):0,u.ph=l.lay.ph,u.gap=l.lay.gap),u})}var sf=(n,t)=>{let e=n[0]-t[0],i=n[1]-t[1],s=Math.hypot(e,i)||1;return[e/s,i/s]};function $v(n){let{objs:t,dv:e}=rf(n),i=new Map(t.map(A=>[A.id,A])),s=(A,V)=>{let j=[];for(let Q=A.hend;Q<A.next-16;Q++)if(n[Q]===3){let rt=li(e,n,Q+1,2);if(rt&&(Math.abs(rt[0])>.5||Math.abs(rt[1])>.5)&&(j.push(rt),Q+=16,j.length>=V))break}return j},r=new Map;t.filter(A=>A.type==="Ridge").forEach(A=>{let V=s(A,2);if(V.length===2&&Math.hypot(V[1][0]-V[0][0],V[1][1]-V[0][1])>1){let j=V.map(Q=>Q.map(rt=>Math.round(rt)).join(",")).sort().join("|");r.set(j,V)}});let o=[...r.values()].flat(),a=o.length?[Math.min(...o.map(A=>A[0])),Math.min(...o.map(A=>A[1])),Math.max(...o.map(A=>A[0])),Math.max(...o.map(A=>A[1]))]:[-1e5,-1e5,1e5,1e5],l=A=>A[0]>=a[0]-20&&A[0]<=a[2]+20&&A[1]>=a[1]-20&&A[1]<=a[3]+20&&!(Math.abs(A[0])<5&&Math.abs(A[1])<20),u=A=>{let V=A.hend,j=n[V+1],Q=En.decode(n.subarray(V+2,V+2+j));V+=2+j;let rt="";if(n[V]===2){let yt=n[V+1];rt=En.decode(n.subarray(V+2,V+2+yt)),V+=2+yt}else V+=2;let ot=e.getInt32(V,!0),nt=e.getInt32(V+4,!0);return Q+(ot>1&&ot<6?String(nt).padStart(ot,"0"):nt)+rt},c=new Map,d=new Map;t.forEach((A,V)=>{if(A.type!=="FrameProxy")return;let j=[];for(let Q=V+1;Q<V+8&&Q<t.length;Q++)if(t[Q].type==="EndJointStyle"&&j.push(n[t[Q].hend]),t[Q].type==="TrussMark"){let rt=u(t[Q]);c.set(A.id,rt),j.length===2&&d.set(rt,j.map(ot=>ot===0));break}});let h=new Map,f=t.map((A,V)=>[A,V]).filter(([A])=>A.type==="LayoutFrameEndpoint"&&n[A.hend]===1),m=A=>n.subarray(A.hend,A.next),x=(A,V)=>{let j=new DataView(A.buffer,A.byteOffset+V+1,16),Q=[j.getFloat64(0,!0),j.getFloat64(8,!0)];return Pe(Q[0])&&Pe(Q[1])?Q:null},g=A=>{if(!A||A.type!=="Point2DList")return null;let V=m(A);if(V[0]!==5||V[1]!==2||V.length<34)return null;let j=x(V,1),Q=x(V,17);return j&&Q?[j,Q]:null};f.forEach(([A,V])=>{let j=e.getInt32(A.hend+1,!0),Q=n[A.hend+5],rt=i.get(j);if(!rt||rt.type!=="LayoutFrame"||Q>1)return;let ot=m(A),nt={kind:null,P:null,C:null,host:null};ot.length>=28&&ot[6]===1&&ot[11]===3&&(nt.kind="pt",nt.P=x(ot,11),nt.C=g(t[V+1]));let yt=t[V+1],st=yt?yt.type:"";if(st==="LayoutFrameRoofLink"){nt.kind=nt.kind||"roof";for(let Z=V+2;Z<V+5&&Z<t.length;Z++)if(t[Z].type==="SurfaceLinkData"){let J=m(t[Z]);J.length>=17&&J[J.length-17]===3&&(nt.P=nt.P||x(J,J.length-17)),nt.C=nt.C||g(t[Z+1]);break}}else if(st==="LayoutFrameSideLink"){nt.kind=nt.kind||"side";let Z=t[V+2];if(Z&&Z.type==="EntityNotifications"){let J=m(Z);J.length>=31&&J[8]===1&&J[14]===3?(nt.host=e.getInt32(Z.hend+9,!0),nt.side=J[13],nt.P=nt.P||x(J,14),nt.C=nt.C||g(t[V+3])):t[V+3]&&t[V+3].type==="LayoutFrame"&&(nt.host=t[V+3].id,nt.inline=!0)}}else if(st==="LayoutFrameEndLink"){nt.kind=nt.kind||"end";for(let Z=V+2;Z<V+5&&Z<t.length&&t[Z].type!=="LayoutFrameEndpoint";Z++)if(t[Z].type==="Point2DList"){nt.C=nt.C||g(t[Z]);break}}if(!nt.P&&/Link$/.test(st)){let Z=t[V+2];if(Z&&Z.type==="EntityNotifications"){let J=m(Z);J.length>=25&&J[8]===3&&(nt.P=x(J,8))}}if(nt.C&&(nt.P=[(nt.C[0][0]+nt.C[1][0])/2,(nt.C[0][1]+nt.C[1][1])/2]),!nt.P&&!nt.host){let Z=(f.find(([J])=>J.pos>A.pos)||[{pos:A.pos+3e3}])[0].pos;for(let J=V+1;J<V+7&&J<t.length&&t[J].pos<Z;J++){let dt=g(t[J]);if(dt&&l([(dt[0][0]+dt[1][0])/2,(dt[0][1]+dt[1][1])/2])){nt.C=dt,nt.P=[(dt[0][0]+dt[1][0])/2,(dt[0][1]+dt[1][1])/2],nt.fb=!0;break}}if(!nt.P){for(let J=A.hend;J<Z-17;J++)if(n[J]===3){let dt=li(e,n,J+1,2);if(dt&&l(dt)){nt.P=dt,nt.fb=!0;break}}}}let Et=h.get(j)||{id:j,ends:[],e:[],rel:[],w:45};Et.e[Q]=nt,nt.P&&(Et.ends[Q]=nt.P,Et.rel[Q]=!nt.fb,nt.fb&&(Et.fb=!0)),h.set(j,Et)});let p=[],_=t.map(A=>A.pos),v=new Set(["FrameEuroCodeProperties","WallPanelLayerDataCollection","CassetteProxy","FrameProxy","TrussMark"]);f.forEach(([A])=>{let V=e.getInt32(A.hend+1,!0);h.has(V)&&n[A.hend+5]===1&&p.push([A.pos,"E",V])});{let A=af(n,e,t,new Set(c.keys()),v);c.forEach((V,j)=>{p.push([i.get(j).pos,"P",V]),A.get(j).forEach(Q=>p.push([Q,"P",V]))})}p.sort((A,V)=>A[0]-V[0]);{let A=t.filter(Q=>Q.type==="CeilingLevel"&&n[Q.hend]===1).map(Q=>[Q.pos,e.getInt32(Q.hend+1,!0)]).filter(([,Q])=>h.has(Q)),V=A.map(Q=>Q[0]),j=p.filter(Q=>Q[1]==="P");j.forEach((Q,rt)=>{let ot=Hv(V,Q[0])+1;if(ot>=A.length)return;let nt=rt+1<j.length?j[rt+1][0]:1/0;if(A[ot][0]>nt)return;let yt=h.get(A[ot][1]);yt&&!yt.tm&&(yt.tm=Q[2],Q.used=!0)})}let y=[];p.forEach(A=>{let[,V,j]=A;if(V==="E")h.get(j).tm||y.push(j);else if(!A.used&&y.length){let Q=h.get(y.pop());Q&&!Q.tm&&(Q.tm=j)}}),t.forEach((A,V)=>{if(A.type!=="InsertionPoint"||n[A.hend]!==1)return;let j=h.get(e.getInt32(A.hend+1,!0));if(j)for(let Q=V+1;Q<V+4&&Q<t.length;Q++){let rt=t[Q],ot=rt.hend;if(rt.type==="BracingRafterOrigin"&&rt.next-ot>=21){let nt=e.getFloat64(ot+5,!0),yt=e.getFloat64(ot+13,!0);Pe(nt)&&Pe(yt)&&(j.bro=[nt,yt],Math.abs(yt-nt)>.5&&(j.zr=[nt,yt]))}if(rt.type==="LockedOriginPoint"&&n[ot]===3){let nt=li(e,n,ot+1,3);if(nt&&(j.lp=nt),nt&&Math.abs(nt[2])>.05&&(j.zo=nt),nt&&n[ot+25]===3){let yt=li(e,n,ot+26,2),st=li(e,n,ot+42,2);yt&&st&&Math.hypot(st[0]-yt[0],st[1]-yt[1])>50&&(j.lop=[yt,st])}break}}});let S=A=>{let V=sf(A.ends[1],A.ends[0]);for(let j of A.e)if(j&&j.C){let Q=Math.abs((j.C[1][0]-j.C[0][0])*V[1]-(j.C[1][1]-j.C[0][1])*V[0]);if(Q>39&&Q<400)return Math.round(Q*2)/2}return 0};h.forEach(A=>{if(A.ends[0]&&A.ends[1]){let V=S(A);V&&(A.w=V,A.wc=!0)}}),h.forEach(A=>{if(!A.lop)return;let V=sf(A.lop[1],A.lop[0]),j=[-V[1],V[0]],Q=(yt,st)=>[(yt[0]-st[0])*j[0]+(yt[1]-st[1])*j[1],(yt[0]-st[0])*V[0]+(yt[1]-st[1])*V[1]],rt=[0,1].filter(yt=>A.e[yt]&&A.e[yt].P&&!A.e[yt].fb&&/^(roof|pt|side)$/.test(A.e[yt].kind)).map(yt=>Q(A.e[yt].P,A.lop[yt])),ot=rt.length&&rt.every(([yt,st])=>Math.abs(st)<.5&&Math.abs(yt)<A.w/2+.5&&Math.abs(yt-rt[0][0])<.5)?rt[0][0]:0,nt=A.lop.map(yt=>[yt[0]+j[0]*ot,yt[1]+j[1]*ot]);[0,1].forEach(yt=>{let st=A.ends[yt],Et=nt[yt];if(st&&Math.hypot(st[0]-Et[0],st[1]-Et[1])<.5){A.e[yt]&&(A.e[yt].fb=!1);return}A.ends[yt]=Et,A.rel[yt]=!0,A.e[yt]?(A.e[yt].C0=A.e[yt].C,A.e[yt].C=null,A.e[yt].fb=!1):A.e[yt]={kind:"lop"},A.lopfix=!0}),A.e.every(yt=>!yt||!yt.fb)&&(A.fb=!1)});let T=A=>{let V=i.get(A);if(!V)return"";let j=En.decode(n.subarray(V.hend,V.hend+120)),Q=/R[áa]m P[ůu]dorysu \d+/.exec(j);return Q?Q[0]:""},k=[...h.values()].map(A=>({...A,name:T(A.id),sq:d.get(A.tm)})),D=new Map;t.forEach((A,V)=>{if(A.type!=="WallEndpoint"||n[A.hend]!==1)return;let j=e.getInt32(A.hend+1,!0),Q=n[A.hend+5],rt=i.get(j);if(!rt||rt.type!=="Wall2D"||Q>1)return;let ot=D.get(j)||{id:j,e:[]};D.set(j,ot),t[V+1]&&t[V+1].type==="WallSideLink"&&((ot.sl=ot.sl||[])[Q]=t[V+1].id);let nt=st=>{let Et=e.getFloat64(st,!0),Z=e.getFloat64(st+8,!0),J=e.getFloat64(st+16,!0),dt=e.getFloat64(st+24,!0);Pe(Et)&&Pe(Z)&&((ot.r=ot.r||[])[Q]=[Et,Z]),Pe(J)&&J<0&&J>-2e4&&(ot.zb=ot.zb==null?J:Math.min(ot.zb,J)),Pe(dt)&&Math.abs(dt)<3e4&&(ot.zt=ot.zt==null?dt:Math.max(ot.zt,dt))};if(A.next-A.hend>=44&&n[A.hend+11]===3)nt(A.hend+12);else for(let st=V+1;st<V+4&&st<t.length;st++){let Et=t[st];if(Et.type==="EntityNotifications"&&Et.next-Et.hend>=41&&n[Et.hend+8]===3){nt(Et.hend+9);break}}let yt=0;for(let st=V+1;st<V+12&&st<t.length;st++){let Et=t[st].type;if(Et==="WallEndpoint"||Et==="Wall2D"||Et==="WallDescription")break;if(Et!=="Point2DList")continue;let Z=t[st].hend;if(n[Z]===5&&n[Z+1]===2){let J=[li(e,n,Z+2,2),li(e,n,Z+18,2)],dt=J[0]&&J[1]?Math.hypot(J[1][0]-J[0][0],J[1][1]-J[0][1]):0;dt>20&&dt>yt+.5&&(yt=dt,ot.e[Q]=J)}}});{let A=null,V=null,j=null,Q=null,rt=new Map;t.forEach(ot=>{if(ot.type==="WallDescription"){j=Q=ot.id;return}if(ot.type==="Appearance3D"||ot.type==="StandardTexture"){for(let nt=ot.hend;nt<ot.next-4;nt++)if(n[nt]===1){let yt=e.getInt32(nt+1,!0),st=i.get(yt);if(st&&st.type==="WallDescription"){Q==null&&(j=yt);break}}}if((ot.type==="WallProfile"||ot.type==="EmptyWallProfile")&&n[ot.hend]===5){let nt=n[ot.hend+1];if(ot.next-ot.hend!==11+16*nt)return;let yt=[];for(let Et=0;Et<nt;Et++){let Z=e.getFloat64(ot.hend+2+16*Et,!0),J=e.getFloat64(ot.hend+10+16*Et,!0);if(!Pe(Z)||!Pe(J))return;yt.push([Z,J])}let st=e.getFloat64(ot.hend+3+16*nt,!0);Pe(st)&&(A={P:yt,base:st});return}if(ot.type==="WallLayer"&&ot.next-ot.hend>=41){let nt=Z=>e.getFloat64(ot.hend+Z,!0),yt=nt(9),st=nt(17),Et=nt(33);if([yt,st,Et].every(Z=>Pe(Z)&&Z>=0&&Z<1e3)){let Z={pw:yt,ph:yt>1?st:0,gap:Et};Q!=null&&!rt.has(Q)&&rt.set(Q,Z),(!V||yt>1&&!(V.pw>1))&&(V=Z)}return}if(ot.type==="WallPanelOpeningLabels"){for(let nt=0;nt<Math.min(12,ot.next-ot.hend-4);nt++)if(n[ot.hend+nt]===1){let yt=D.get(e.getInt32(ot.hend+nt+1,!0));if(yt){A&&(yt.prof=A);let st=V||(j!=null?rt.get(j):null);st&&(yt.lay=st),A=V=j=Q=null;break}}}})}{let A=new Map;t.forEach((V,j)=>{if(V.type!=="EntityNotifications"||j<1||t[j-1].type!=="WallSideLink"||V.next-V.hend<19||n[V.hend+8]!==1||n[V.hend+14]!==1)return;let Q=e.getInt32(V.hend+9,!0),rt=e.getInt32(V.hend+15,!0);D.has(Q)&&A.set(rt,Q)}),D.forEach(V=>{V.sl&&(V.tg=V.sl.map(j=>j!=null?A.get(j):void 0))})}let w=new Set,M=new Set(D.keys());t.forEach(A=>{if(A.type==="WallLoadTransferArrow"){for(let V=A.hend;V<A.next-4;V++)if(n[V]===1){let j=e.getInt32(V+1,!0);M.has(j)&&w.add(j)}}});let O=145;for(let A of t){if(A.type!=="WallLayer"&&A.type!=="WallDescription"&&A.type!=="EntityName")continue;let V=/(\d{2,3})_(\d{2,3})/.exec(En.decode(n.subarray(A.hend,Math.min(A.next,A.hend+80))));if(V){O=+V[2];break}}let R=Gv([...D.values()].map(A=>({...A,sup:w.has(A.id)}))).map(A=>({...A,pw:O})),L=A=>t.filter(V=>V.type===A).length,X=[];t.forEach((A,V)=>{if(A.type!=="LayoutBrace")return;let j=[],Q=null;for(let rt=V+1;rt<V+30&&rt<t.length;rt++){let ot=t[rt];if(ot.type==="LayoutBrace")break;if(ot.type==="EntityNotifications"&&t[rt-1].type==="LinearExtrusionEndLink"&&n[ot.hend+8]===3){let nt=li(e,n,ot.hend+9,3);nt&&j.push(nt)}if(ot.type==="LinearExtrusionRectangularProfile"&&!Q&&ot.next-ot.hend>=49){let nt=e.getFloat64(ot.hend+33,!0),yt=e.getFloat64(ot.hend+41,!0),st=e.getFloat64(ot.hend,!0);nt>=5&&nt<=500&&yt>=5&&yt<=500&&(Q=[nt,yt,Pe(st)&&Math.abs(st)<=360?st:0])}}j.length===2&&Math.hypot(j[1][0]-j[0][0],j[1][1]-j[0][1],j[1][2]-j[0][2])>100&&X.push({a:j[0],b:j[1],w:Q?Q[0]:30,h:Q?Q[1]:80,r:Q?Q[2]:0})});let N=[];return t.forEach((A,V)=>{if(A.type!=="Polygon2D"||V<1||t[V-1].type!=="PolyArea2D"||n[A.hend]!==5)return;let j=n[A.hend+1];if(j<3||A.next-A.hend<2+16*j)return;let Q=[];for(let ot=0;ot<j;ot++){let nt=e.getFloat64(A.hend+2+16*ot,!0),yt=e.getFloat64(A.hend+10+16*ot,!0);if(!Pe(nt)||!Pe(yt)||Math.abs(nt)>1e6||Math.abs(yt)>1e6)return;Q.push([nt,yt])}Math.abs(Q.reduce((ot,nt,yt)=>{let st=Q[(yt+1)%j];return ot+nt[0]*st[1]-st[0]*nt[1]},0))/2>2e5&&N.push(Q)}),{edges:[...r.values()],rb:a,frames:k,walls:R,braces:X,rfaces:N,counts:{walls:L("Wall2D"),roofs:L("RoofSurfacePrimary"),wallPlates:L("WallPlate"),faceFix:L("FrameFaceFix"),topMount:L("FrameTopMount"),braces:L("LayoutBrace"),nailed:L("FrameNailed")}}}var Te={sub:(n,t)=>[n[0]-t[0],n[1]-t[1]],add:(n,t)=>[n[0]+t[0],n[1]+t[1]],mul:(n,t)=>[n[0]*t,n[1]*t],dot:(n,t)=>n[0]*t[0]+n[1]*t[1],norm:n=>{let t=Math.hypot(n[0],n[1])||1;return[n[0]/t,n[1]/t]},rot:(n,t)=>[n[0]*Math.cos(t)-n[1]*Math.sin(t),n[0]*Math.sin(t)+n[1]*Math.cos(t)]};function fh(n,t,e,i){let s=Te.sub(i,e),r=t[0]*s[1]-t[1]*s[0];return Math.abs(r)<1e-12?null:[((e[0]-n[0])*s[1]-(e[1]-n[1])*s[0])/r,((e[0]-n[0])*t[1]-(e[1]-n[1])*t[0])/r]}function Wv(n,t){let e=Object.fromEntries(t.map(a=>[a.mark,a])),i=new Map(n.frames.map(a=>[a.id,a])),s=a=>a.wc?a.w:e[a.tm]&&e[a.tm].th||a.w||45,r=n.edges,o=(a,l,u)=>{let c=a.e&&a.e[l];if(!c||!c.host)return null;let d=i.get(c.host);if(!d||!d.ends[0]||!d.ends[1])return null;let h=Te.norm(Te.sub(d.ends[1],d.ends[0])),f=[-h[1],h[0]],m=Te.dot(Te.sub(u,d.ends[0]),f)<0?-1:1;return[Te.add(d.ends[0],Te.mul(f,m*s(d)/2)),h]};for(let a=0;a<6;a++)n.frames.forEach(l=>{let u=e[l.tm];u&&[0,1].forEach(c=>{if(l.ends[c])return;let d=1-c,h=l.e[d]&&l.e[d].C;if(!l.ends[d]||!h)return;let f=Te.norm(Te.sub(h[1],h[0])),m=Math.hypot(h[1][0]-h[0][0],h[1][1]-h[0][1]),x=m>=s(l)?Math.asin(Math.min(1,s(l)/m)):Math.PI/2,g=o(l,c,l.ends[d]),p=null;for(let _ of[x,-x,Math.PI-x,Math.PI+x]){let v=Te.rot(f,_),y;if(g){let T=fh(l.ends[d],v,g[0],Te.add(g[0],g[1]));if(!T||T[0]<=0)continue;y=T[0]}else{if(l.e[c]&&l.e[c].host)continue;{let T=r.map(([k,D])=>fh(l.ends[d],v,k,D)).filter(k=>k&&k[0]>1&&k[1]>=-.001&&k[1]<=1.001).map(k=>k[0]);if(!T.length)continue;y=Math.min(...T)}}let S=Math.min(Math.abs(y-u.box[2]),Math.abs(y-(u.box[2]-u.box[0])));(!p||S<p[0])&&(p=[S,Te.add(l.ends[d],Te.mul(v,y))])}p&&p[0]<300&&(l.ends[c]=p[1],l.solved=!0)})});n.frames.forEach(a=>{if(!a.ends[0]||!a.ends[1])return;let l=Te.norm(Te.sub(a.ends[1],a.ends[0])),u=[-l[1],l[0]],c=s(a)/2;a.corn=[0,1].map(d=>{if(a.e[d]&&a.e[d].C)return a.e[d].C;let h=o(a,d,a.ends[1-d]);if(!h){let x=r.filter(([g,p])=>{let _=Te.norm(Te.sub(p,g));return Math.abs((a.ends[d][0]-g[0])*_[1]-(a.ends[d][1]-g[1])*_[0])<3&&Math.abs(_[0]*l[1]-_[1]*l[0])>.05});x.length===1&&(h=[x[0][0],Te.norm(Te.sub(x[0][1],x[0][0]))])}if(!h)return null;let f=x=>{let g=Te.add(a.ends[d],Te.mul(u,x*c)),p=fh(g,l,h[0],Te.add(h[0],h[1]));return p?Te.add(g,Te.mul(l,p[0])):null},m=[f(1),f(-1)];return m[0]&&m[1]?m:null})}),n.frames.forEach(a=>{(!a.ends[0]||!a.ends[1]||!a.tm||a.fb)&&(a.est=!0)})}async function lf(n,t=()=>{}){let e=await Fv(n),i={};e["metadata.dat"]&&En.decode(e["metadata.dat"]).replace(/^﻿/,"").split(/\r?\n/).forEach(c=>{let d=/^(\w+)=(.*)$/.exec(c);d&&!(d[1]in i)&&(i[d[1]]=d[2])});let s=e["_rels/.rels"]?En.decode(e["_rels/.rels"]):"",r={};if(e["Materials.xml"]){let c=En.decode(e["Materials.xml"]);for(let d of c.matchAll(/PlateGuid="([0-9a-f-]+)"[^>]*?PlateName="([^"]+)"/g))r[d[1]]=d[2]}let o=[],a=Object.keys(e).filter(c=>/^frames\/[^/]+\/\d+\.dat$/.test(c));for(let c=0;c<a.length;c++){t(`V\xE4zn\xEDk ${c+1} / ${a.length}`);let d=a[c],h=d.split("/")[1],f=e[d];dh(f)&&(f=await ba(f,"deflate"));let m=Vv(f);m.plates.forEach(g=>{g.gauge=r[g.pg]||""});{let g=e[d.replace(/\.dat$/,".results.dat")];try{g&&dh(g)&&(g=await ba(g,"deflate"));let p=tf(g||null,f,m.members);m.res=p.calc?{calc:!0,m:p.members.map(_=>_.csi==null?null:{u:_.csi,seg:(_.segs||[]).map(v=>[v.c0,v.c1,v.csi])})}:{calc:!1}}catch{m.res={calc:!1,why:"V\xFDsledky v\xFDpo\u010Dtu sa nepodarilo pre\u010D\xEDta\u0165."}}}let x=new RegExp("Frame_"+h+"_Trussmark_(.*?)_Version").exec(s);m.mark=x?x[1]:m.name,m.guid=h,o.push(m)}{let c=o.flatMap(h=>h.members.filter(f=>f.kind==="Horn\xFD p\xE1s"&&f.depth>=80).map(f=>Math.round(f.depth))),d=c.sort((h,f)=>c.filter(m=>m===f).length-c.filter(m=>m===h).length)[0];d&&o.forEach(h=>h.members.forEach(f=>{f.kind==="Horn\xFD p\xE1s"&&f.depth<80&&!f.real&&(f.depth=d,f.est=!0)}))}t("P\xF4dorys\u2026");let l=e["data.dat"];dh(l)&&(l=await ba(l,"deflate"));let u=$v(l);{let c=f=>String(f||"").replace(/(\D|^)0+(\d)/g,"$1$2"),d=new Set(o.map(f=>f.mark)),h=new Map(o.map(f=>[c(f.mark),f.mark]));u.frames.forEach(f=>{f.tm&&!d.has(f.tm)&&h.has(c(f.tm))&&(f.tm=h.get(c(f.tm)))})}Wv(u,o);{let c=Object.fromEntries(o.map(d=>[d.mark,d]));u.frames.forEach(d=>{let h=c[d.tm];if(!h||!d.ends[0]||!d.ends[1]||d.zr||h.members.length<3)return;let f=h.box[2]-h.box[0],m=Math.hypot(d.ends[1][0]-d.ends[0][0],d.ends[1][1]-d.ends[0][1]);(m>1.5*f||m<.6*f)&&(d.est=!0,d.tmBad=!0)})}return globalThis.__pmrDebug&&globalThis.__pmrDebug(u),u.frames=u.frames.filter(c=>c.ends[0]&&c.ends[1]),{meta:i,frames:o,layout:u}}function Xv(n){if(!n.zo||!n.ends[0]||!n.ends[1])return{};let t=Math.hypot(n.ends[1][0]-n.ends[0][0],n.ends[1][1]-n.ends[0][1])||1,e=Math.hypot(n.zo[0]-n.ends[1][0],n.zo[1]-n.ends[1][1])<Math.hypot(n.zo[0]-n.ends[0][0],n.zo[1]-n.ends[0][1]),i=n.zo[2],s=0;if(n.zr&&Math.abs(i-n.zr[0])>1&&Math.abs(i-n.zr[1])>1&&(i=n.zr[0]),n.zr){let r=(n.zr[1]-n.zr[0])/t*(e?-1:1);s=Math.atan(r),e&&(i=n.zo[2]-r*t)}return{z:Math.round(i*1e3)/1e3,tl:s?Math.round(s*1e6)/1e6:void 0,zb:!n.zr&&n.bro&&Math.abs(n.bro[0])>.5?Math.round(n.bro[0]*1e3)/1e3:void 0}}function cf(n){let t=i=>Math.round(i*10)/10,e=i=>Math.round(i*1e3)/1e3;return{meta:Object.fromEntries(["JobNo","TextValue0","TextValue1","Fabricator","Users","DesignCode","ProgramVersionName","LastSavedUTC","defaultTreatment"].map(i=>[i,n.meta[i]||""])),v:12,frames:n.frames.map(i=>({mark:i.mark,name:i.name,pitch:i.pitch,mat:i.mat,brace:i.brace||void 0,th:i.th&&i.th!==45?i.th:void 0,ply:i.ply||void 0,box:i.box.map(t),nd:i.members.some(s=>s.real)?void 0:!0,members:i.members.map(s=>({poly:s.poly.map(r=>r.map(t)),c:s.c.map(t),depth:t(s.depth),sd:s.sd||void 0,ly:s.ly||void 0,len:Math.round(s.len),kind:s.kind,label:s.label,est:s.est||void 0})),plates:i.plates.map(s=>({type:s.type,w:t(s.w),l:t(s.l),gauge:s.gauge||"",at:s.at&&s.at.map(e),a:Math.round((s.a||0)*1e3)/1e3})),runner:i.runner||void 0,site:i.site||void 0,res:i.res?i.res.calc?{calc:!0,m:i.res.m.map(s=>s&&{u:Math.round(s.u*1e4)/1e4,seg:s.seg.map(r=>[t(r[0]),t(r[1]),Math.round(r[2]*1e4)/1e4])})}:i.res:void 0})),layout:{rfaces:(n.layout.rfaces||[]).map(i=>i.map(s=>s.map(t))),braces:(n.layout.braces||[]).map(i=>({a:i.a.map(t),b:i.b.map(t),w:i.w,h:i.h,r:i.r||void 0})),edges:n.layout.edges.map(i=>i.map(s=>s.map(t))),walls:(n.layout.walls||[]).map(i=>({poly:i.poly.map(s=>s.map(t)),est:i.est||void 0,sup:i.sup||void 0,pw:i.pw||145,zb:i.zb!=null?t(i.zb):void 0,zt:i.zt?t(i.zt):void 0,tp:i.tp?i.tp.map(s=>s.map(t)):void 0,pl:i.pl!=null?i.pl:void 0,ph:i.ph?t(i.ph):void 0,gap:i.gap?t(i.gap):void 0})),rb:n.layout.rb,counts:n.layout.counts,frames:n.layout.frames.map(i=>({name:i.name,tm:i.tm,w:i.wc?t(i.w):void 0,lp:i.lp?i.lp.map(e):void 0,ends:i.ends.map(s=>s.map(e)),corn:(i.corn||[]).map(s=>s?s.map(r=>r.map(e)):null),est:i.est||void 0,tb:i.tmBad||void 0,sq:i.sq&&i.sq.some(Boolean)?i.sq:void 0,ek:(i.e||[]).map(s=>s?s.kind:null).join("/")||void 0,...Xv(i)}))}}}var oe=(n,t)=>[n[0]-t[0],n[1]-t[1]],le=(n,t)=>n[0]*t[0]+n[1]*t[1],ci=n=>{let t=Math.hypot(n[0],n[1])||1;return[n[0]/t,n[1]/t]};function hf(n){return n[0]*(n[4]*n[8]-n[5]*n[7])-n[1]*(n[3]*n[8]-n[5]*n[6])+n[2]*(n[3]*n[7]-n[4]*n[6])}function jv(n,t,e){let i=[n[0],n[1],n[2],t[0],t[1],t[2],e[0],e[1],e[2]],s=hf(i);if(Math.abs(s)<1e-12)return null;let r=[n[3],t[3],e[3]],o=[];for(let a=0;a<3;a++){let l=i.slice();for(let u=0;u<3;u++)l[u*3+a]=r[u];o.push(hf(l)/s)}return o}function Vr(n){let t=[];for(let s=0;s<n.length;s++)for(let r=s+1;r<n.length;r++)for(let o=r+1;o<n.length;o++){let a=jv(n[s],n[r],n[o]);if(!a)continue;let l=!0;for(let u of n)if(u[0]*a[0]+u[1]*a[1]+u[2]*a[2]>u[3]+1e-4){l=!1;break}l&&!t.some(u=>Math.abs(u[0]-a[0])<.001&&Math.abs(u[1]-a[1])<.001&&Math.abs(u[2]-a[2])<.001)&&t.push(a)}let i=[];return n.forEach(s=>{let r=t.map((d,h)=>[d,h]).filter(([d])=>Math.abs(s[0]*d[0]+s[1]*d[1]+s[2]*d[2]-s[3])<.001).map(([,d])=>d);if(r.length<3)return;let o=[0,1,2].map(d=>r.reduce((h,f)=>h+t[f][d],0)/r.length),a=[s[0],s[1],s[2]],l=Math.abs(a[0])<.9?[1,0,0]:[0,1,0],u=gh(qs(a,l)),c=qs(a,u);r.sort((d,h)=>{let f=t[d].map((x,g)=>x-o[g]),m=t[h].map((x,g)=>x-o[g]);return Math.atan2(pe(f,c),pe(f,u))-Math.atan2(pe(m,c),pe(m,u))}),i.push({n:a,idx:r})}),{V:t,F:i}}var qs=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],pe=(n,t)=>n[0]*t[0]+n[1]*t[1]+n[2]*t[2],gh=n=>{let t=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/t,n[1]/t,n[2]/t]},pf=n=>{let t=0;for(let e=0;e<n.length;e++){let i=n[e],s=n[(e+1)%n.length],r=n[(e+2)%n.length],o=(s[0]-i[0])*(r[1]-s[1])-(s[1]-i[1])*(r[0]-s[0]);if(Math.abs(o)<1e-6)continue;let a=Math.sign(o);if(t&&a!==t)return!1;t=a}return!0};function hi(n,t){let e=1/0,i=-1/0;for(let s of n){let r=s.poly;for(let o=0;o<r.length;o++){let a=r[o],l=r[(o+1)%r.length];for(let u of[t-25,t,t+25]){if((a[0]-u)*(l[0]-u)>0)continue;let c=Math.abs(l[0]-a[0])<1e-9?0:(u-a[0])/(l[0]-a[0]),d=a[1]+c*(l[1]-a[1]);e=Math.min(e,d,Math.abs(l[0]-a[0])<1e-9?l[1]:d),i=Math.max(i,d,Math.abs(l[0]-a[0])<1e-9?l[1]:d)}}}return e<=i?[e,i]:null}function xh(n,t){let e=0;for(let r=0;r<n.length;r++){let o=n[r],a=n[(r+1)%n.length];e+=o[0]*a[1]-a[0]*o[1]}let i=e>0?1:-1,s=[];for(let r=0;r<n.length;r++){let o=n[r],a=n[(r+1)%n.length],l=oe(a,o),u=Math.hypot(l[0],l[1]);if(u<1e-6)continue;let c=[l[1]/u*i,-l[0]/u*i];s.push([c[0],c[1],0,c[0]*o[0]+c[1]*o[1]])}return s.push([0,0,1,t],[0,0,-1,t]),s}function ph(n,t,e,i){let s=[le(oe(n,e.P0),e.u),le(oe(n,e.P0),e.n)],r=[le(t,e.u),le(t,e.n)],o=[r[1],-r[0]],a=o[0]*s[0]+o[1]*s[1];return o[0]*i[0]*e.c+o[1]*i[1]>a&&(o=[-o[0],-o[1]],a=-a),[o[0]*e.c,-o[0]*e.s,o[1],a]}var yh=(n,t)=>{let e=t.th||45,i=Math.round((n.w||e)/e);return i>=2&&Math.abs(n.w-i*e)<3?i*e:e},uf=(n,t)=>Math.max(1,Math.round(yh(n,t)/(t.th||45))*(t.ply||1));function Yv(n){let t=Object.fromEntries(n.frames.map(f=>[f.mark,f])),e=n.layout.edges||[],i=parseFloat(String((n.meta||{}).ProgramVersionName||"").replace(/^(\d{4})\.(\d).*/,"$1.$2"))||9999,s=n.layout.frames.map((f,m)=>{let x=t[f.tm];if(!x)return null;let g=f.tl||0,p=Math.hypot(f.ends[1][0]-f.ends[0][0],f.ends[1][1]-f.ends[0][1])>1?ci(oe(f.ends[1],f.ends[0])):[1,0],_=X=>{let N=f.corn&&f.corn[X];return N?Math.abs((N[1][0]-N[0][0])*p[0]+(N[1][1]-N[0][1])*p[1])/2:0},v=Math.hypot(f.ends[1][0]-f.ends[0][0],f.ends[1][1]-f.ends[0][1]),y=Math.cos(g),S=-(x.box[0]*y+_(0)),T=v-(x.box[2]*y-_(1)),k=(f.ek||"").split("/"),D=Math.abs(S-T)<1.5?S:x.box[0]<-.5&&v>x.box[2]*y+.5?k[0]==="roof"?S:k[1]==="roof"?T:k[0]?S:Math.min(-x.box[0]*y,T):0,w=f.lp&&(!g&&!x.brace||i>=2024)?le(oe(f.lp,f.ends[0]),p):null,M=w!=null&&Math.abs(le(oe(f.lp,f.ends[0]),[p[1],-p[0]]))<50&&w>-x.box[2]-100&&w<v+100&&Math.abs(w)>.5&&Math.abs(w-v)>.5,O=!M&&g&&!x.brace&&i>=2024&&w!=null&&Math.abs(w)<=.5&&Math.abs(le(oe(f.lp,f.ends[0]),[p[1],-p[0]]))<1,R=M?[f.ends[0][0]+w*p[0],f.ends[0][1]+w*p[1]]:O?f.ends[0].slice():[f.ends[0][0]+D*p[0],f.ends[0][1]+D*p[1]],L=f.ends[1];return{k:m,L:f,F:x,P0:R,P1:L,u:p,n:[p[1],-p[0]],len:le(oe(L,R),p),w2:yh(f,x)/2,b0:x.box[0]*Math.cos(g),b2:x.box[2]*Math.cos(g),z:(f.z||0)+(g?Math.tan(g)*le(oe(R,f.ends[0]),p):0),flat:!g&&x.brace&&(f.z||0)>900&&x.box[3]-x.box[1]<x.box[2]-x.box[0],c:Math.cos(g),s:Math.sin(g),ply:uf(f,x),t:yh(f,x)/uf(f,x)}}).filter(Boolean);globalThis.process&&process.env&&process.env.NOPAR||s.forEach(f=>{f.L.tl||s.forEach(m=>{if(m===f||m.L.tl||Math.abs(le(m.u,f.u))<.999)return;let x=le(oe(f.P0,m.P0),m.n),g=f.w2+m.w2;if(Math.abs(x)>g-1||Math.abs(x)<1)return;let p=le(oe(f.P0,m.P0),m.u)+f.b0*Math.sign(le(f.u,m.u)),_=le(oe(f.P0,m.P0),m.u)+f.b2*Math.sign(le(f.u,m.u));if(Math.min(Math.max(p,_),m.b2)-Math.max(Math.min(p,_),m.b0)<100)return;let v=[f.z+Math.min(0,f.F.box[1]),f.z+f.F.box[3]],y=[m.z+Math.min(0,m.F.box[1]),m.z+m.F.box[3]],S=D=>(D.L.ek||"").split("/").filter(w=>w&&w!=="end").length*100+D.F.members.length;if(f.F.members.length!==1||m.F.members.length<2||f.w2>40)return;let T=Math.sign(x),k=T*g-x;f.P0=[f.P0[0]+m.n[0]*k,f.P0[1]+m.n[1]*k],f.P1=[f.P1[0]+m.n[0]*k,f.P1[1]+m.n[1]*k]})});let r=(f,m,x)=>{let g=0,p=1,_=oe(m,f),v=0;x.forEach((y,S)=>{let T=x[(S+1)%x.length];v+=y[0]*T[1]-T[0]*y[1]});for(let y=0;y<x.length;y++){let S=x[y],T=x[(y+1)%x.length],k=oe(T,S),D=v>0?[k[1],-k[0]]:[-k[1],k[0]],w=le(D,_),M=le(D,oe(S,f));if(Math.abs(w)<1e-12){if(M<0)return 0;continue}let O=M/w;if(w<0?g=Math.max(g,O):p=Math.min(p,O),g>p)return 0}return(p-g)*Math.hypot(_[0],_[1])},o=(f,m,x,g)=>{let p=(_,v,y)=>(v[0]-_[0])*(y[1]-_[1])-(v[1]-_[1])*(y[0]-_[0]);return p(f,m,x)*p(f,m,g)<0&&p(x,g,f)*p(x,g,m)<0},a=e.flat(),l=a.length?[a.reduce((f,m)=>f+m[0],0)/a.length,a.reduce((f,m)=>f+m[1],0)/a.length]:[0,0];s.forEach(f=>{f.flat&&f.L.zb!=null&&(f.z=f.L.zb)}),s.forEach(f=>{if(!f.L.tl&&!f.flat)return;let m=f.F.box[3],x=y=>{let S=(T,k)=>[f.P0[0]+T*f.c*f.u[0]+k*y*f.n[0],f.P0[1]+T*f.c*f.u[1]+k*y*f.n[1]];return[S(f.F.box[0]+20,-5),S(f.F.box[2]-20,-5),S(f.F.box[2]-20,m+5),S(f.F.box[0]+20,m+5)]},g=-1;if(f.F.brace){let y=D=>{let w=x(D),M=0;return s.forEach(O=>{O===f||O.L.tl||O.flat||Math.abs(le(O.u,f.u))>.5||(M+=r(O.L.ends[0],O.L.ends[1],w))}),Math.round(M)},S=y(1),T=y(-1),k=[f.P0[0]+f.u[0]*f.len/2,f.P0[1]+f.u[1]*f.len/2];g=S!==T&&!f.flat?S>T?1:-1:(l[0]-k[0])*f.n[0]+(l[1]-k[1])*f.n[1]>0?1:-1}if(f.F.brace){let y=f.F.box[3]-f.F.box[1],S=(T,k,D)=>s.reduce((w,M)=>{if(M===f||D&&!M.F.brace||Math.abs(le(M.u,f.u))<.999)return w;let O=M.L.ends.filter(Boolean);if(O.length<2)return w;let R=le(oe(O[0],f.P0),f.n)*T,L=le(oe(O[0],f.P0),f.u),X=le(oe(O[1],f.P0),f.u);return w+(Math.abs(R-k)<3&&Math.max(L,X)>50&&Math.min(L,X)<f.len-50?1:0)},0);for(let[T,k]of[[y+22.5,!1],[y,!0]]){let D=S(1,T,k),w=S(-1,T,k);if(D!==w){g=D>w?1:-1;break}}}let p=[f.u[0]*f.c,f.u[1]*f.c,f.s],_=[f.n[0]*g,f.n[1]*g,0],v=[p[1]*_[2]-p[2]*_[1],p[2]*_[0]-p[0]*_[2],p[0]*_[1]-p[1]*_[0]];v[2]<0&&(v=v.map(y=>-y)),f.lie={X:p,Y:_,N:v}});let u=(f,m,x)=>{let g=le(oe(f,m.P0),m.u),p=le(oe(f,m.P0),m.n);if(!(g>m.b0+x&&g<m.b2-x&&Math.abs(p)<m.w2-x))return!1;for(let _ of[0,1]){let v=m.L.corn&&m.L.corn[_];if(!v)continue;let y=ci(oe(v[1],v[0])),S=[-y[1],y[0]],T=m.L.ends[1-_],k=Math.sign(le(oe(T,v[0]),S));if(k&&le(oe(f,v[0]),S)*k<x)return!1}return!0},c=parseFloat(String((n.meta||{}).ProgramVersionName||"").replace(/^(\d{4})\.(\d).*/,"$1.$2"))||9999,d=c<2024.3,h=f=>e.some(([m,x])=>{if(Math.hypot(x[0]-m[0],x[1]-m[1])<1)return!1;let g=ci(oe(x,m));return f.every(p=>Math.abs((p[0]-m[0])*g[1]-(p[1]-m[1])*g[0])<3)});return s.map(f=>{let m=[(f.F.box[0]+f.F.box[2])/2,0],x=[];if(f.lie)return{k:f.k,tm:f.L.tm,P0:f.P0,u:f.u,n:f.n,w2:f.w2,z:f.z,c:1,s:0,ply:f.ply,lie:f.lie,members:Zv(f,Kv(f,s))};let g=[0,1].map(_=>d&&!!(f.L.corn&&f.L.corn[_])&&!h(f.L.corn[_])&&Math.abs(Math.abs(le(ci(oe(f.L.corn[_][1],f.L.corn[_][0])),f.u))-Math.SQRT1_2)>.02&&Math.abs(le(ci(oe(f.L.corn[_][1],f.L.corn[_][0])),f.u))>.05);[0,1].forEach(_=>{if(g[_])return;let v=f.L.corn&&f.L.corn[_];if(v)x.push(ph(v[0],ci(oe(v[1],v[0])),f,m));else{let y=e.filter(([S,T])=>{if(Math.hypot(T[0]-S[0],T[1]-S[1])<1)return!1;let k=ci(oe(T,S)),D=f.L.ends[_];return Math.abs((D[0]-S[0])*k[1]-(D[1]-S[1])*k[0])<3&&Math.abs(k[0]*f.u[1]-k[1]*f.u[0])>.05});if(y.length>=2&&f.F.box[1]<-1){let S=[];y.forEach(([D,w])=>{let M=ci(oe(w,D));[-1,1].forEach(O=>{let R=[f.P0[0]+O*f.w2*f.n[0],f.P0[1]+O*f.w2*f.n[1]],L=f.u[0]*M[1]-f.u[1]*M[0];Math.abs(L)<1e-9||S.push(((D[0]-R[0])*M[1]-(D[1]-R[1])*M[0])/L/f.c)})});let T=(f.F.box[0]+f.F.box[2])/2,k=S.filter(D=>_?D>T:D<T);if(k.length){let D=_?Math.max(...k.filter((M,O,R)=>!0)):0,w=_?Math.min(...k):Math.max(...k);x.push(_?[1,0,0,w]:[-1,0,0,-w]);return}}y.forEach(([S,T])=>x.push(ph(S,ci(oe(T,S)),f,m)))}});let p=f.F.members.map(_=>{let v=_.poly.map(w=>w[0]),y=(Math.min(...v)+Math.max(...v))/2,S=[f.P0[0]+y*f.c*f.u[0],f.P0[1]+y*f.c*f.u[1]],T=[];[Math.min(...v),Math.max(...v)].forEach((w,M)=>{if(g[M])return;let O=[-1,1].map(R=>[f.P0[0]+w*f.c*f.u[0]+R*f.w2*f.n[0],f.P0[1]+w*f.c*f.u[1]+R*f.w2*f.n[1]]);s.forEach(R=>{if(R===f||R.lie||Math.abs(le(R.u,f.u))>.97||u(S,R,-1)||!O.some(j=>u(j,R,.5)))return;let L=le(oe(O[0],R.P0),R.u);if(L<R.b0+250||L>R.b2-250)return;let X=hi(R.F.members,L/R.c),N=hi([_],w);if(!X||!N||Math.min(X[1]+R.z,N[1]+f.z)-Math.max(X[0]+R.z,N[0]+f.z)<1)return;let A=le(oe(S,R.P0),R.n)>0?1:-1,V=[R.P0[0]+R.n[0]*A*R.w2,R.P0[1]+R.n[1]*A*R.w2];T.push(ph(V,R.u,f,[y,0]))})}),!f.F.brace&&!/vertik|svislic/i.test(_.kind||"")&&!(_.c&&Math.abs(_.c[3]-_.c[1])<1)&&[f.F.box[0],f.F.box[2]].forEach(w=>{let M=_.poly.filter(L=>Math.abs(L[0]-w)<.6);if(M.length<2)return;let O=Math.max(...M.map(L=>L[1])),R=Math.min(...M.map(L=>L[1]));R>=-.5||O-R<=150.5||T.push([0,-1,0,-(O-100)])});let k=pf(_.poly),D=k?x.concat(T):[];if(_.ly){let w=f.F.th||45,M=_.ly>0?f.w2+(_.ly-1)*w:-f.w2+_.ly*w,O=M+w,R=xh(_.poly,f.w2).slice(0,-2).concat([[0,0,1,O],[0,0,-1,-M]]);return[{label:_.label,kind:_.kind,ply:0,scab:_.ly,...Vr(R.concat(D)),convex:k,axis:_.c||null}]}return Array.from({length:f.ply},(w,M)=>{let O=-f.w2+M*f.t,R=O+f.t,L=xh(_.poly,f.w2).slice(0,-2).concat([[0,0,1,R],[0,0,-1,-O]]);return{label:_.label,kind:_.kind,ply:M,...Vr(L.concat(D)),convex:k,axis:_.c||null}})}).flat();return{k:f.k,tm:f.L.tm,P0:f.P0,u:f.u,n:f.n,w2:f.w2,z:f.z,c:f.c,s:f.s,ply:f.ply,members:p}})}function Zv(n,t=[]){return n.F.members.flatMap(e=>Array.from({length:n.ply},(i,s)=>{let r=-n.w2+s*n.t,o=r+n.t;return{label:e.label,kind:e.kind,ply:s,...Vr(xh(e.poly,n.w2).slice(0,-2).concat([[0,0,1,o],[0,0,-1,-r]],t)),convex:pf(e.poly),axis:e.c||null}}))}function Kv(n,t){let e=u=>$e(n,u),i=n.F.box,s=[i[0],i[2]].flatMap(u=>[i[1],i[3]].flatMap(c=>[-n.w2,n.w2].map(d=>e([u,c,d])))),r=n.lie.N,o=e([i[0],i[1],n.w2]),a=pe(r,o),l=[];n.F.brace||t.forEach(u=>{if(u===n||!u.lie)return;let c=u.lie.N;if(pe(r,c)>.98)return;let d=u.F.box,h=[d[0],d[2]].flatMap(N=>[d[1],d[3]].flatMap(A=>[-u.w2,u.w2].map(V=>$e(u,[N,A,V])))),f=pe(c,$e(u,[d[0],d[1],u.w2])),m=qs(r,c),x=pe(m,m);if(x<1e-6||Math.abs(m[2])>.3*Math.sqrt(x))return;let g=qs(m,r).map((N,A)=>0),p=[0,1,2].map(N=>(a*qs(c,m)[N]+f*qs(m,r)[N])/x),_=gh([m[1],-m[0],0]),v=pe(_,p),y=N=>pe(_,N)-v;s.reduce((N,A)=>N+y(A),0)/s.length>0&&(_=_.map(N=>-N),v=-v);let T=s.filter(N=>y(N)>1).length,k=h.filter(N=>y(N)>1).length;if(!T||k<h.length/2)return;let D=N=>pe(N,m)/Math.sqrt(x),w=s.map(D),M=h.map(D);if(Math.min(Math.max(...w),Math.max(...M))-Math.max(Math.min(...w),Math.min(...M))<20||Math.min(...h.map(N=>Math.abs(y(N))))>400)return;let O=n.lie.X,R=n.lie.Y,L=n.lie.N,X=[n.P0[0],n.P0[1],n.z];l.push([pe(_,O),pe(_,R),pe(_,L),v-pe(_,X)+n.w2*pe(_,L)])});{let u=n.lie.X,c=gh([u[0],u[1],0]),d=u[2]>=0?1:-1,h=d>0?i[0]:i[2],f=e([h,(i[1]+i[3])/2,n.w2]),m=e([(i[0]+i[2])/2,(i[1]+i[3])/2,n.w2]),x=null;if(t.forEach(g=>{g.lie||g===n||Math.abs(g.u[0]*c[0]+g.u[1]*c[1])<.995||[g.F.box[0],g.F.box[2]].forEach(p=>{let _=$e(g,[p,0,0]),v=Math.abs((_[0]-f[0])*c[1]-(_[1]-f[1])*c[0]),y=(_[0]-f[0])*c[0]+(_[1]-f[1])*c[1];if(v>3e3||Math.abs(y)>1500)return;let S=-y*d;(!x||S>x.ou+1)&&(x={lat:v,T:_,S:g,x:p,ou:S})})}),x){let g=n.lie.Y,p=n.lie.N,_=[n.P0[0],n.P0[1],n.z],v=(k,D)=>[pe(k,u),pe(k,g),pe(k,p),D-pe(k,_)+n.w2*pe(k,p)],y=[c[0],c[1],0],S=pe(y,x.T);pe(y,m)>S&&(y=y.map(k=>-k),S=-S),l.push(v(y,S));let T=[];if(x.S.F.members.forEach(k=>k.poly.forEach(D=>{Math.abs(D[0]-x.x)<1&&T.push(D[1])})),T.length>=2){let k=Math.max(...T)-Math.min(...T);k>20&&k<400&&l.push(v([0,0,-1],-(f[2]-k)))}}}if(!n.F.brace&&n.L.ends&&n.L.ends[0]&&n.L.ends[1]){let u=n.lie.X,c=n.lie.Y,d=n.lie.N,h=Math.hypot(u[0],u[1]);if(h>.2&&Math.abs(u[2])>.01){let f=[u[0]/h,u[1]/h,0],m=Math.abs(u[2])/h,x=2*n.w2,g=u[2]>0?1:-1,p=(n.L.ek||"").split("/"),_=[n.P0[0],n.P0[1],n.z],v=le(oe(n.L.ends[0],n.P0),n.u)/h,y=v+Math.hypot(n.L.ends[1][0]-n.L.ends[0][0],n.L.ends[1][1]-n.L.ends[0][1])/h,S=(i[1]+i[3])/2,T=[[0,v,v-i[0],-1],[1,y,i[2]-y,1]].map(([k,D,w,M])=>({ix:k,xe:D,sg:M,low:M*g<0,ok:p[k]==="roof"&&Math.abs(w-(M*g<0?x*m:0))<=1.5}));T.some(k=>k.low&&k.ok)&&T.forEach(({xe:k,sg:D,ok:w})=>{if(!w)return;let M=e([k,S,n.w2]),O=f.map(L=>L*D),R=pe(O,M);l.push([pe(O,u),pe(O,c),pe(O,d),R-pe(O,_)+n.w2*pe(O,d)])})}}return l}var $e=(n,t)=>{if(n.mx){let{o:r,ex:o,ey:a,ez:l}=n.mx;return[0,1,2].map(u=>r[u]+t[0]*o[u]+t[1]*a[u]+t[2]*l[u])}if(n.lie){let{X:r,Y:o,N:a}=n.lie,l=t[2]-n.w2;return[0,1,2].map(u=>(u<2?n.P0[u]:n.z)+t[0]*r[u]+t[1]*o[u]+l*a[u])}let e=n.c??1,i=n.s||0,s=t[0]*e-t[1]*i;return[n.P0[0]+s*n.u[0]+t[2]*n.n[0],n.P0[1]+s*n.u[1]+t[2]*n.n[1],(n.z||0)+t[0]*i+t[1]*e]},df=new WeakMap;function Gr(n){let t=df.get(n);return t||(t=Yv(n),df.set(n,t)),t}function ff(n){n=n.slice().sort((s,r)=>s[0]-r[0]||s[1]-r[1]);let t=(s,r,o)=>(r[0]-s[0])*(o[1]-s[1])-(r[1]-s[1])*(o[0]-s[0]),e=[],i=[];for(let s of n){for(;e.length>=2&&t(e[e.length-2],e[e.length-1],s)<=0;)e.pop();e.push(s)}for(let s=n.length-1;s>=0;s--){let r=n[s];for(;i.length>=2&&t(i[i.length-2],i[i.length-1],r)<=0;)i.pop();i.push(r)}return e.slice(0,-1).concat(i.slice(0,-1))}var mh=new WeakMap;function Ma(n){if(mh.has(n))return mh.get(n);let t=qv(n);return mh.set(n,t),t}function qv(n){let t=n.members.map(e=>ff(e.V.map(i=>$e(n,i).slice(0,2)))).filter(e=>e.length>=3);return{out:ff(t.flat()),mem:n.lie?t:null}}var _b=new te("#D9E6F7"),bb=new te("#EEF3FB");var Qv=Up(mf());var Ea=.0012;function gf(n,t){let e=[];for(t.idx.forEach(i=>{let s=n.V[i];(!e.length||Math.hypot(s[0]-n.V[e[e.length-1]][0],s[1]-n.V[e[e.length-1]][1],s[2]-n.V[e[e.length-1]][2])>.01)&&e.push(i)});e.length>1&&Math.hypot(...[0,1,2].map(i=>n.V[e[0]][i]-n.V[e[e.length-1]][i]))<=.01;)e.pop();for(let i=!0;i&&e.length>3;){i=!1;for(let s=0;s<e.length;s++){let r=n.V[e[(s+e.length-1)%e.length]],o=n.V[e[s]],a=n.V[e[(s+1)%e.length]],l=[o[0]-r[0],o[1]-r[1],o[2]-r[2]],u=[a[0]-o[0],a[1]-o[1],a[2]-o[2]],c=[l[1]*u[2]-l[2]*u[1],l[2]*u[0]-l[0]*u[2],l[0]*u[1]-l[1]*u[0]];if(Math.hypot(...c)<1e-4*(Math.hypot(...l)*Math.hypot(...u)+1e-9)){e.splice(s,1),i=!0;break}}}return e}function t_(n,t,e){if(e.length===3)return[[e[0],e[1],e[2]]];let i=t.n,s=Math.abs(i[0])>Math.abs(i[1])?Math.abs(i[0])>Math.abs(i[2])?0:2:Math.abs(i[1])>Math.abs(i[2])?1:2,r=(s+1)%3,o=(s+2)%3,a=e.map(c=>new Pt(n.V[c][r],n.V[c][o])),l=Ai.triangulateShape(a,[]);if(!l.length)return e.slice(1,-1).map((c,d)=>[e[0],e[d+1],e[d+2]]);let u=Ai.isClockWise(a)!==i[s]<0;return l.map(c=>u?[e[c[0]],e[c[2]],e[c[1]]]:[e[c[0]],e[c[1]],e[c[2]]])}function bh(n){let t=n.attributes.position,e=n.index,i=e?e.count:t.count,s=0,r=0,o=0;for(let l=0;l<t.count;l++)s+=t.getX(l),r+=t.getY(l),o+=t.getZ(l);s/=t.count,r/=t.count,o/=t.count;let a=l=>[t.getX(l),t.getY(l),t.getZ(l)];for(let l=0;l<i;l+=3){let u=e?[e.getX(l),e.getX(l+1),e.getX(l+2)]:[l,l+1,l+2],c=a(u[0]),d=a(u[1]),h=a(u[2]),f=[d[0]-c[0],d[1]-c[1],d[2]-c[2]],m=[h[0]-c[0],h[1]-c[1],h[2]-c[2]],x=[f[1]*m[2]-f[2]*m[1],f[2]*m[0]-f[0]*m[2],f[0]*m[1]-f[1]*m[0]];if(!(x[0]*((c[0]+d[0]+h[0])/3-s)+x[1]*((c[1]+d[1]+h[1])/3-r)+x[2]*((c[2]+d[2]+h[2])/3-o)>=0))if(e)e.setX(l+1,u[2]),e.setX(l+2,u[1]);else for(let p of Object.values(n.attributes)){let _=p.itemSize;for(let v=0;v<_;v++){let y=p.array[(l+1)*_+v];p.array[(l+1)*_+v]=p.array[(l+2)*_+v],p.array[(l+2)*_+v]=y}}}return n}function wa(n,t,e,i){let s=[],r=[],o=n.axis?[n.axis[2]-n.axis[0],n.axis[3]-n.axis[1]]:null,a=o&&Math.hypot(o[0],o[1])||1,l=o?[o[0]/a,o[1]/a]:[1,0],u=i*.6180339%1*1600,c=i*.414%1*400;n.F.forEach(h=>{let f=Math.abs(h.n[2])>.7,m=gf(n,h);m.length<3||t_(n,h,m).forEach(x=>x.forEach(g=>{let p=n.V[g];s.push(...e(t,p));let _=p[0]*l[0]+p[1]*l[1],v=-p[0]*l[1]+p[1]*l[0];r.push((_+u)/1e3,(f?v:p[2]*2+v)/1e3+c/1e3)}))});let d=new Ne;return d.setAttribute("position",new Ce(s,3)),d.setAttribute("uv",new Ce(r,2)),bh(d),d.computeVertexNormals(),d}function xf(n,t,e){let i=new Map;n.F.forEach(o=>{let a=gf(n,o);a.length<3||a.forEach((l,u)=>{let c=a[(u+1)%a.length],d=l<c?l+"_"+c:c+"_"+l;(i.get(d)||i.set(d,{a:l,b:c,n:[]}).get(d)).n.push(o.n)})});let s=[];i.forEach(o=>{o.n.length===2&&Math.abs(o.n[0][0]*o.n[1][0]+o.n[0][1]*o.n[1][1]+o.n[0][2]*o.n[1][2])>.94||s.push(...e(t,n.V[o.a]),...e(t,n.V[o.b]))});let r=new Ne;return r.setAttribute("position",new Ce(s,3)),r}function yf(n,t,e,i){let s=new on(n.l,n.w,Ea*1e3),r=s.attributes.uv;for(let a=0;a<r.count;a++)r.setXY(a,r.getX(a)*n.l/1e3,r.getY(a)*n.w/1e3);s.rotateZ((n.a||0)*Math.PI/180),s.translate(n.at[0],n.at[1],t*(e.w2+Ea*500+.2));let o=s.attributes.position;for(let a=0;a<o.count;a++){let l=i(e,[o.getX(a),o.getY(a),o.getZ(a)]);o.setXYZ(a,l[0],l[1],l[2])}return bh(s),s.computeVertexNormals(),s}function vf(n,t,e,i,s){let r=new on(n.l,Ea*1e3,Math.min(n.w,e.w2*2-4)),o=r.attributes.uv;for(let l=0;l<o.count;l++)o.setXY(l,o.getX(l)*n.l/1e3,o.getY(l)*n.w/1e3);r.translate(0,t*(s+Ea*500+.2),0),r.rotateZ((n.a||0)*Math.PI/180),r.translate(n.at[0],n.at[1],0);let a=r.attributes.position;for(let l=0;l<a.count;l++){let u=i(e,[a.getX(l),a.getY(l),a.getZ(l)]);a.setXYZ(l,u[0],u[1],u[2])}return bh(r),r.computeVertexNormals(),r}function _f(n){let t=l=>{let u=l.poly.map(d=>d[0]),c=l.poly.map(d=>d[1]);return[Math.min(...u),Math.min(...c),Math.max(...u),Math.max(...c)]},e=n.map(t),i=n.map((l,u)=>u),s=l=>i[l]===l?l:i[l]=s(i[l]),r=e.map(l=>Math.max(l[2]-l[0],l[3]-l[1])<=1600&&Math.min(l[2]-l[0],l[3]-l[1])<=200);for(let l=0;l<n.length;l++)for(let u=l+1;u<n.length;u++){if(!r[l]||!r[u])continue;let c=e[l],d=e[u];c[0]<=d[2]+5&&d[0]<=c[2]+5&&c[1]<=d[3]+5&&d[1]<=c[3]+5&&(i[s(l)]=s(u))}let o={};n.forEach((l,u)=>(o[s(u)]=o[s(u)]||[]).push(u));let a=new Set;return n.forEach((l,u)=>{l.zt>0&&r[u]&&!l.sup&&a.add(u)}),Object.values(o).forEach(l=>{if(l.length<3||l.some(x=>n[x].sup||!r[x]))return;let u=Math.min(...l.map(x=>e[x][0])),c=Math.min(...l.map(x=>e[x][1])),d=Math.max(...l.map(x=>e[x][2])),h=Math.max(...l.map(x=>e[x][3]));if(d-u>2e3||h-c>2e3)return;let f=[(u+d)/2,(c+h)/2],m=(x,g)=>{let p=!1;for(let _=0,v=x.length-1;_<x.length;v=_++)x[_][1]>g[1]!=x[v][1]>g[1]&&g[0]<(x[v][0]-x[_][0])*(g[1]-x[_][1])/(x[v][1]-x[_][1])+x[_][0]&&(p=!p);return p};l.some(x=>m(n[x].poly,f))||l.forEach(x=>a.add(x))}),a}var se=(n,t)=>{let e=new RegExp("\\b"+t+'="([^"]*)"').exec(n);return e?e[1]:null},Mh=n=>(n||"").trim().split(/\s+/).filter(Boolean).map(t=>t.split(",").map(e=>+e*1e3)),e_={TopChord:"Horn\xFD p\xE1s",BottomChord:"Doln\xFD p\xE1s",Vertical:"Zvislica",Web:"Diagon\xE1la"};function bf(n){let t=String(n).replace(/^﻿/,"");if(!/<Mxf\b/.test(t))throw new Error("S\xFAbor nie je MXF z Pamiru.");let e={};for(let c of t.matchAll(/<TimberSection ([^>]*)>/g))e[se(c[1],"id")]={h:+se(c[1],"height")*1e3,t:+se(c[1],"thickness")*1e3,grade:se(c[1],"grade")||""};let i={};for(let c of t.matchAll(/<PlateType ([^>]*)\/?>/g))i[se(c[1],"id")]={gauge:se(c[1],"gauge")||"",name:se(c[1],"name")||"",l:+se(c[1],"length")*1e3,w:+se(c[1],"width")*1e3};let s={},r={};for(let c of t.matchAll(/<Frame ([^>]*)>([\s\S]*?)<\/Frame>/g)){let d=c[1],h=c[2],f=se(d,"name"),m=[];for(let _ of h.matchAll(/<WoodMember ([^>]*)>([\s\S]*?)<\/WoodMember>/g)){let v=_[1],y=/<FrontFace>\s*<Face ([^>]*)\/>/.exec(_[2]),S=/<BackFace>\s*<Face ([^>]*)\/>/.exec(_[2]);if(!y)continue;let T=e[se(v,"timberID")]||{h:0,t:+se(v,"overallThickness")*1e3},k=se(v,"orientation")==="flatwise",D=Mh(se(y[1],"polygon")),w=+se(y[1],"z")*1e3,M=S?Mh(se(S[1],"polygon")):null,O=S?+se(S[1],"z")*1e3:w+(k?T.h:T.t),R=[..._[2].matchAll(/<Bevel ([^>]*)\/>/g)].flatMap(L=>["upperPoint","lowerPoint"].map(X=>se(L[1],X)).filter(Boolean).map(X=>{let N=X.split(",").map(Number);return[N[0]*1e3,N[1]*1e3,w+N[2]*1e3]}));m.push({name:se(v,"name"),type:se(v,"type"),X:R,kind:/^K\d/.test(se(v,"name")||"")?"Klin":e_[se(v,"type")]||se(v,"type"),flat:k,F:D,B:M,z0:w,z1:O,b:Math.round(Math.min(T.t,T.h)),h:Math.round(Math.max(T.t,T.h)),grade:T.grade,ply:+se(v,"ply")||1})}let x=[...h.matchAll(/<Plate plateTypeID="([^"]*)" polygon="([^"]*)"[\s\S]*?<\/Plate>/g)].map(_=>({pt:i[_[1]]||{name:_[1]},P:Mh(_[2])})),g={id:se(d,"id"),name:f,family:se(d,"family")||"",type:se(d,"type")||"",ply:+se(d,"ply")||1,qty:+se(d,"quantity")||0,members:m,plates:x},p=/<Information ([^>]*)\/>/.exec(h);p&&(g.span=+se(p[1],"indicativeSpan")*1e3,g.pitch=+se(p[1],"indicativePitch"),g.height=+se(p[1],"indicativeHeight")*1e3,g.weight=+se(p[1],"indicativeWeight")),s[f]=g,r[g.id]=g}let o=c=>c.split(",").map(d=>+d*1e3),a=[...t.matchAll(/<BuildingFrame frameID="([^"]*)">\s*<Position origin="([^"]*)" xAxis="([^"]*)" yAxis="([^"]*)" zAxis="([^"]*)"/g)].map(c=>{let[d,h,f,m]=[c[2],c[3],c[4],c[5]].map(o),x=g=>g.map((p,_)=>(p-d[_])/1e3);return{name:(r[c[1]]||{}).name,o:d,ex:x(h),ey:x(f),ez:x(m)}}),l=(/<Building job="([^"]*)"/.exec(t)||[])[1]||"",u=se(t.slice(0,600),"originator")||"";return{job:l,ver:u,frames:s,inst:a,timber:e,plateTypes:i}}var $r=(n,t,e)=>[0,1,2].map(i=>n.o[i]+t[0]*n.ex[i]+t[1]*n.ey[i]+e*n.ez[i]),Pi=n=>n.F.map(t=>[t[0],t[1],n.z0]).concat((n.B||n.F).map(t=>[t[0],t[1],n.z1]),n.X||[]);var Wr=n=>+String(n).replace(/\s/g,"").replace(",","."),n_={"HORN\xCD P\xC1S":"Horn\xFD p\xE1s","DOLN\xCD P\xC1S":"Doln\xFD p\xE1s",DIAGON\u00C1LA:"Diagon\xE1la",VERTIK\u00C1LA:"Zvislica","KONCOV\xC1 VERTIK\xC1LA":"Koncov\xE1 zvislica",KL\u00CDN:"Klin",P\u0158\u00CDLO\u017DKA:"Pr\xEDlo\u017Eka",NADSTAVEC:"Nadstavec",VZP\u011ARA:"Vzpera",V\u00DDM\u011ANA:"V\xFDmena"},ss=n=>String(n||"").replace(/^\d+x/i,"").replace(/\.\d+[a-z]?$/i,""),Mf=n=>{let t=String(n||"").toUpperCase().replace(/\s+/g," ").trim();return n_[t]||(t?t.charAt(0)+t.slice(1).toLowerCase():"")},i_=n=>n.filter(t=>t.str&&t.str.trim()).map(t=>({x:t.transform[4],y:t.transform[5],w:t.width||0,h:Math.abs(t.transform[3])||6,s:t.str.trim()}));function wf(n){let t="";return n.forEach((e,i)=>{if(i){let s=n[i-1],r=e.x-(s.x+s.w);t+=r>.18*Math.min(s.h,e.h)||!s.w?" ":""}t+=e.s}),t}function Eh(n,t=2.5){let e=n.slice().sort((s,r)=>r.y-s.y||s.x-r.x),i=[];return e.forEach(s=>{let r=i.find(o=>Math.abs(o.y-s.y)<=t);r?r.items.push(s):i.push({y:s.y,items:[s]})}),i.forEach(s=>{s.items.sort((r,o)=>r.x-o.x),s.x0=s.items[0].x,s.t=wf(s.items)}),i.sort((s,r)=>r.y-s.y)}var Ef=(n,t,e,i,s)=>wf(n.filter(r=>r.x>=t&&r.x<=e&&r.y>=i&&r.y<=s).sort((r,o)=>r.x-o.x));function Sf(n){let t={},e=s=>(s=ss(s),t[s]=t[s]||{mark:s,count:null,timber:[],plates:[],cut:[],pages:[],variants:[]}),i="";return n.forEach(({words:s,w:r},o)=>{let a=Eh(s),l=a.map(d=>d.t).join(`
`);if(!i){let d=/Zakázka č\.:\s*(\S+)/.exec(l);d&&(i=d[1])}let u=/Výkaz materiálu:\s*(\S+)/.exec(l);if(u){let d=e(u[1]);d.pages.push(o+1);let h="",f="";a.forEach(m=>{let x=m.t;if(/^Řezivo$/.test(x)){h="r";return}if(/^Sklad spojovacích prostředků/.test(x)){h="p";return}if(/^(Souhrn|Sumář)/.test(x)){h="";return}if(h==="r"){let g=/^(\d+)\s*x\s*(\d+)\s+(\S+)\s+(\d+)\s+(\d+)/.exec(x);g?d.timber.push({kind:f,b:+g[1],h:+g[2],grade:g[3],len:+g[4],qty:+g[5]}):!/\d/.test(x)&&!/Rozměr|Čistá|Množství|Pozn/.test(x)&&(f=Mf(x))}if(h==="p"){let g=/^(\S+)\s+(\d+)\s+(\d+)\s+(\d+)\s*x\s*(\d+)/.exec(x);g&&!/^Typ/.test(x)&&d.plates.push({gauge:g[1],qty:+g[2],name:g[3],w:+g[4],l:+g[5]})}});return}if(/POŘEZOVÉ SCHÉMA/.test(l)){let d=Eh(s.filter(v=>v.h>10&&v.y<40)).flatMap(v=>v.t.split(/\s+/).map(y=>({s:y}))),h=d.find(v=>/^(\d+x)?[A-Z]{1,3}\d+[A-Z]?(\.\d+[a-z]?)?$/.test(v.s)),f=a.find(v=>v.y>780&&/^[A-Z]{1,3}\d/.test(v.t)),m=h?h.s:f?f.items[0].s:"?",x=e(m);x.pages.push(o+1);let g=Eh(s.filter(v=>v.x<r*.25)),p=/^([A-ZÁČĎÉĚÍŇÓŘŠŤÚŮÝŽ][A-ZÁČĎÉĚÍŇÓŘŠŤÚŮÝŽ ]+?)\s*-\s*(\S+)$/,_=g.filter(v=>p.test(v.t)&&!/STRANA|ZAKÁZKY|SCHÉMA/.test(v.t));_.forEach((v,y)=>{let S=p.exec(v.t),T=/\/$/.test(S[2]),k=y+1<_.length?_[y+1].y:60,D=Q=>Q.y<=v.y+.5&&Q.y>k+.5,w=Q=>s.find(rt=>D(rt)&&Q.test(rt.s)&&rt.x<r*.3),M=(Q,rt)=>{let ot=w(Q);if(!ot)return null;let nt=Ef(s,ot.x+20,r*.56,ot.y-4,ot.y+4);return rt.exec(nt)||null},O=M(/^Rozměr/,/(\d+)\s*x\s*(\d+)\s*mm\s*(\S+)/),R=M(/^Celková/,/(\d+)\s*mm/),L=M(/^Středová/,/(\d+)\s*mm/),X=M(/^Ks$/,/na vrstvu:\s*(\d+)/),N=M(/^Ks$/,/celkem:\s*(\d+)/),A=s.filter(Q=>D(Q)&&Q.s==="Ks"&&Q.x<r*.3).map(Q=>Ef(s,Q.x-1,r*.56,Q.y-4,Q.y+4)),V=s.filter(Q=>Q.y<=v.y+4&&Q.y>k+.5&&Q.x>r*.55&&/^\d+(,\d+)?°$/.test(Q.s)).map(Q=>Wr(Q.s.replace("\xB0",""))),j=g.filter(Q=>Q.y<v.y-2&&Q.y>k&&/^(\d+ ks )?\S+ [0-9s]+-[0-9s]+$/.test(Q.t)).map(Q=>Q.t);x.cut.push({kind:Mf(S[1]),label:S[2].replace(/\/$/,""),mir:T,b:O?+O[1]:null,h:O?+O[2]:null,grade:O?O[3]:"",len:R?+R[1]:null,lenC:L?+L[1]:null,perLayer:+((A.map(Q=>/na vrstvu:\s*(\d+)/.exec(Q)).find(Boolean)||[])[1]||NaN)||(X?+X[1]:null),total:+((A.map(Q=>/celkem:\s*(\d+)/.exec(Q)).find(Boolean)||[])[1]||NaN)||(N?+N[1]:null),ang:V,nodes:j})});return}let c=a.find(d=>/^(\S+)\s*-\s*(\d+)\s*ks(?![a-zá-ž])/.test(d.t));if(c){let d=/^(\S+)\s*-\s*(\d+)\s*ks(?![a-zá-ž])/.exec(c.t),h=e(d[1]);h.variants.includes(d[1])||(h.variants.push(d[1]),h.count=(h.count||0)+ +d[2]),h.pages.push(o+1),h.drawPage=o+1;let f=/1:(\d+)/.exec(l);f&&(h.scale=+f[1]);let m=/Hmotnost:\s*([\d,]+)\s*kg/.exec(l);m&&(h.mass=Wr(m[1]))}}),{job:i,trusses:t}}function Tf(n){let t={};return n.forEach(({words:e})=>{e.forEach(i=>{let s=/^Vazník:\s*(\S+)$/.exec(i.s);if(!s)return;let r=e.filter(x=>x.x>=i.x-5&&x.x<i.x+260&&x.y<=i.y+1&&x.y>i.y-56).map(x=>x.s).join(" | "),o=x=>{let g=x.exec(r);return g?g[1]:null},a=ss(s[1]),l=t[a],u=t[a]={mark:a},c=o(/Počet vaz\.:\s*(\d+)/),d=o(/Rozpětí:\s*([\d,]+)\s*m/),h=o(/Výška:\s*([\d,]+)\s*m/),f=o(/Sklon:\s*([\d.,]+)/),m=o(/Vrstev:\s*(\d+)/);c&&(u.count=+c+(l&&l.count&&l.v!==s[1]?l.count:0)),u.v=s[1],d&&(u.span=Wr(d)),h&&(u.height=Wr(h)),f&&(u.pitch=Wr(f)),m&&(u.ply=+m)})}),t}async function wh(n,t){let e=await n.getDocument({data:new Uint8Array(t),verbosity:0,isEvalSupported:!1}).promise,i=[];for(let s=1;s<=e.numPages;s++){let r=await e.getPage(s),o=r.getViewport({scale:1}),a=await r.getTextContent();i.push({w:o.width,h:o.height,words:i_(a.items)}),r.cleanup()}try{await e.destroy()}catch{}return i}var Af=(n,t)=>[n[0]-t[0],n[1]-t[1],n[2]-t[2]],Cf=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],Sh=(n,t)=>n[0]*t[0]+n[1]*t[1]+n[2]*t[2];function s_(n){let t=[],e=n.length;for(let i=0;i<e;i++)for(let s=i+1;s<e;s++)for(let r=s+1;r<e;r++){let o=Cf(Af(n[s],n[i]),Af(n[r],n[i])),a=Math.hypot(...o);if(a<1e-6)continue;o=o.map(d=>d/a);let l=Sh(o,n[i]),u=0,c=0;for(let d of n){let h=Sh(o,d)-l;if(h>.05?u++:h<-.05&&c++,u&&c)break}u&&c||(u&&(o=o.map(d=>-d),l=-l),t.some(d=>Math.abs(d[0]-o[0])<1e-4&&Math.abs(d[1]-o[1])<1e-4&&Math.abs(d[2]-o[2])<1e-4&&Math.abs(d[3]-l)<.05)||t.push([o[0],o[1],o[2],l]))}return t}function r_(n){let t=null;n.forEach((u,c)=>{let d=n[(c+1)%n.length],h=Math.hypot(d[0]-u[0],d[1]-u[1]);(!t||h>t.l)&&(t={l:h,d:[(d[0]-u[0])/(h||1),(d[1]-u[1])/(h||1)]})});let e=t.d,i=[-e[1],e[0]],s=n.map(u=>u[0]*e[0]+u[1]*e[1]),r=n.map(u=>u[0]*i[0]+u[1]*i[1]),o=Math.min(...s),a=Math.max(...s),l=(Math.min(...r)+Math.max(...r))/2;return[e[0]*o+i[0]*l,e[1]*o+i[1]*l,e[0]*a+i[0]*l,e[1]*a+i[1]*l]}function o_(n){let t=n.P;if(!t||t.length<3)return null;let e=[t.reduce((u,c)=>u+c[0],0)/t.length,t.reduce((u,c)=>u+c[1],0)/t.length],i=null;t.forEach((u,c)=>{let d=t[(c+1)%t.length],h=Math.hypot(d[0]-u[0],d[1]-u[1]);(!i||h>i.l)&&(i={l:h,a:Math.atan2(d[1]-u[1],d[0]-u[0])})});let s=[Math.cos(i.a),Math.sin(i.a)],r=[-s[1],s[0]],o=t.map(u=>(u[0]-e[0])*s[0]+(u[1]-e[1])*s[1]),a=t.map(u=>(u[0]-e[0])*r[0]+(u[1]-e[1])*r[1]),l=n.pt||{};return{type:l.name||"",gauge:l.gauge||"",l:Math.round(Math.max(...o)-Math.min(...o)),w:Math.round(Math.max(...a)-Math.min(...a)),at:e,a:(i.a*180/Math.PI%180+180)%180}}function Pf(n,t,e={}){let i=Math.min(...n.inst.flatMap(d=>(n.frames[d.name]||{members:[]}).members.flatMap(h=>Pi(h).map(f=>$r(d,f,f[2])[2])))),s=Math.min(...t.flatMap(d=>d.members.flatMap(h=>h.V.map(f=>kf(d,f)[2])))),r=isFinite(i)&&isFinite(s)?i-s:0,o={},a=[];n.inst.forEach((d,h)=>{let f=n.frames[d.name];if(!f||!f.members.length)return;let m=ss(d.name),x=f.members.flatMap(L=>[L.z0,L.z1]),g=Math.min(...x),p=Math.max(...x),_=(g+p)/2,v=(p-g)/2,y=Cf(d.ex,d.ey),S=Sh(y,d.ez)<0?-1:1,T=d.ez.map(L=>L*S),k=f.name+"|"+S,D=o[k];D||(D=o[k]=f.members.map(L=>{let X=Pi(L).map(A=>[A[0],A[1],S*(A[2]-_)]),N=Vr(s_(X));return{label:String(L.name||"").replace(/\/$/,""),mir:/\/$/.test(L.name||""),kind:L.kind,ply:0,V:N.V.length>=4?N.V:X,F:N.F,convex:!0,poly:L.F,axis:r_(L.F),mxq:{b:L.b,h:L.h,flat:L.flat,grade:L.grade,name:L.name,ply:L.ply||1}}}));let w=[d.o[0]+d.ez[0]*_,d.o[1]+d.ez[1]*_,d.o[2]+d.ez[2]*_-r],M=Math.hypot(d.ex[0],d.ex[1]),O=Math.hypot(d.ez[0],d.ez[1]),R={k:a.length,tm:m,mx:{o:w,ex:d.ex,ey:d.ey,ez:T},P0:[w[0],w[1]],z:w[2],u:M>1e-6?[d.ex[0]/M,d.ex[1]/M]:[1,0],n:O>1e-6?[T[0]/O,T[1]/O]:[0,1],c:M,s:d.ex[2],w2:v,ply:f.ply||1,members:D,plates:a_(f,e[m]),variant:d.name};Math.abs(T[2])>.5&&(R.lie={X:d.ex,Y:d.ey,N:T}),a.push(R)});let l=d=>{let h=1/0,f=0,m=0,x=0;return d.members.forEach(g=>g.V.forEach(p=>{let _=kf(d,p);_[2]<h&&(h=_[2]),f+=_[0],m+=_[1],x++})),{z:h,x:f/(x||1),y:m/(x||1)}},u=t.map(d=>({tm:d.tm,...l(d)})),c=[];if(a.forEach(d=>{let h=l(d),f=null;u.forEach(m=>{if(m.tm!==d.tm)return;let x=Math.hypot(m.x-h.x,m.y-h.y);(!f||x<f.d)&&(f={d:x,b:m})}),f&&f.d<1500&&c.push(f.b.z-h.z)}),c.length){c.sort((h,f)=>h-f);let d=c[c.length>>1];Math.abs(d)>.5&&a.forEach(h=>{h.mx.o[2]+=d,h.z=h.mx.o[2]})}return{sol:a,dz:r}}function kf(n,t){if(n.mx){let{o:r,ex:o,ey:a,ez:l}=n.mx;return[0,1,2].map(u=>r[u]+t[0]*o[u]+t[1]*a[u]+t[2]*l[u])}if(n.lie){let{X:r,Y:o,N:a}=n.lie,l=t[2]-n.w2;return[0,1,2].map(u=>(u<2?n.P0[u]:n.z)+t[0]*r[u]+t[1]*o[u]+l*a[u])}let e=n.c??1,i=n.s||0,s=t[0]*e-t[1]*i;return[n.P0[0]+s*n.u[0]+t[2]*n.n[0],n.P0[1]+s*n.u[1]+t[2]*n.n[1],(n.z||0)+t[0]*i+t[1]*e]}var Rf=new WeakMap;function a_(n,t){let e=Rf.get(n);if(e)return e;let i=t&&t.plates||[];return e=n.plates.map(s=>{let r=o_(s);if(!r)return null;let o=s.pt||{};o.w&&o.l&&(r.w=Math.round(Math.min(o.w,o.l)),r.l=Math.round(Math.max(o.w,o.l)));let a=i.find(l=>l.gauge===r.gauge&&Math.abs(Math.min(l.w,l.l)-r.w)<3&&Math.abs(Math.max(l.w,l.l)-r.l)<3);return a&&(r.type=a.type),r}).filter(Boolean),Rf.set(n,e),e}var Sa=n=>Math.round(n*10)/10;function l_(n,t){let e=n.map((a,l)=>{let u=n[(l+1)%n.length],c=Math.hypot(u[0]-a[0],u[1]-a[1]);return{l:c,d:c?[(u[0]-a[0])/c,(u[1]-a[1])/c]:[1,0]}}).sort((a,l)=>l.l-a.l),i=a=>{let l=n.map(u=>-u[0]*a[1]+u[1]*a[0]);return Math.max(...l)-Math.min(...l)},s=t?e.filter(a=>a.l>=.5*e[0].l&&Math.abs(i(a.d)-t)<1).sort((a,l)=>Math.abs(i(a.d)-t)-Math.abs(i(l.d)-t)||l.l-a.l):[],r=t&&!s.length?e.filter(a=>a.l>5&&Math.abs(i(a.d)-t)<1):[],o=(s[0]||r[0]||e[0]).d;return(o[0]<-1e-9||Math.abs(o[0])<1e-9&&o[1]<0)&&(o=[-o[0],-o[1]]),o}var zf=n=>{n=n.slice().sort((s,r)=>s[0]-r[0]||s[1]-r[1]);let t=(s,r,o)=>(r[0]-s[0])*(o[1]-s[1])-(r[1]-s[1])*(o[0]-s[0]),e=[],i=[];for(let s of n){for(;e.length>=2&&t(e[e.length-2],e[e.length-1],s)<=1e-9;)e.pop();e.push(s)}for(let s=n.length-1;s>=0;s--){let r=n[s];for(;i.length>=2&&t(i[i.length-2],i[i.length-1],r)<=1e-9;)i.pop();i.push(r)}return e.slice(0,-1).concat(i.slice(0,-1))},If=(n,t)=>{let e=(i,s)=>Math.max(...i.map(r=>Math.min(...s.map(o=>Math.hypot(r[0]-o[0],r[1]-o[1])))));return Math.max(e(n,t),e(t,n))},c_=(n,t)=>{let e=(i,s)=>Math.max(...i.map(r=>Math.min(...s.map(o=>Math.hypot(r[0]-o[0],r[1]-o[1],r[2]-o[2])))));return Math.max(e(n,t),e(t,n))};function Th(n,t){let e=n.V,i=e.map(v=>[v[0],v[1]]),s=zf(i),r=l_(s,t),o=[-r[1],r[0]],a=e.map(v=>v[0]*r[0]+v[1]*r[1]),l=e.map(v=>v[0]*o[0]+v[1]*o[1]),u=e.map(v=>v[2]),c=Math.min(...a),d=Math.max(...a),h=(Math.min(...l)+Math.max(...l))/2,f=(Math.min(...u)+Math.max(...u))/2,m=Math.max(...u)-Math.min(...u)>(t||0)+1,x=-1e9,g=1e9;(n.F||[]).forEach(v=>{let y=Math.hypot(...v.n),S=Math.abs(v.n[2])/(y||1),T=!m&&S>.02&&S<.995,k=Math.hypot(v.n[0],v.n[1])||1,D=T?[v.n[0]/k,v.n[1]/k,0]:v.n,w=T?v.idx.map(X=>e[X]).reduce((X,N)=>N[0]*D[0]+N[1]*D[1]>X[0]*D[0]+X[1]*D[1]?N:X):e[v.idx[0]],M=D[0]*w[0]+D[1]*w[1]+D[2]*w[2],O=D[0]*r[0]+D[1]*r[1],R=D[0]*o[0]*h+D[1]*o[1]*h+D[2]*f;if(Math.abs(O)<1e-12)return;let L=(M-R)/O;O>0?g=Math.min(g,L):x=Math.max(x,L)});let p=[];(n.F||[]).forEach(v=>{let y=Math.hypot(...v.n),S=Math.abs(v.n[2])/(y||1);if(S>.02&&S<.995){let T=v.idx.reduce((k,D)=>k+e[D][0]*r[0]+e[D][1]*r[1],0)/v.idx.length;p.push({ang:Sa(Math.asin(S)*180/Math.PI),end:T-c<(d-c)/2?0:1,P:zf(v.idx.map(k=>[e[k][0],e[k][1]]))})}});let _=[];return s.forEach((v,y)=>{let S=s[(y+1)%s.length],T=Math.hypot(S[0]-v[0],S[1]-v[1]);if(T<3)return;let k=Math.abs((S[0]-v[0])*r[0]+(S[1]-v[1])*r[1])/T,D=Math.acos(Math.min(1,k))*180/Math.PI;D>.3&&D<89.7&&_.push({ang:Sa(D),end:(v[0]+S[0])/2*r[0]+(v[1]+S[1])/2*r[1]-c<(d-c)/2?0:1})}),{len:d-c,lenC:g>x?g-x:null,d:r,n:o,s0:c,s1:d,out:s,thick:Math.max(...u)-Math.min(...u),bev:p,ang:_}}function Lf({pmr:n,mxf:t=null,vyr:e=null,tl:i=null}){let s=Gr(n),r=Object.fromEntries(n.frames.map(h=>[h.mark,h])),o={},a={};n.layout.frames.forEach(h=>{a[h.tm]=(a[h.tm]||0)+1});let l=s;if(t&&t.inst&&t.inst.length)try{let h=Pf(t,s,r);h.sol.some(f=>r[f.tm])&&(l=h.sol.filter(f=>r[f.tm]))}catch(h){console.warn("MXF",h)}let u=l!==s;if(u){let h=x=>{let g=x.members.flatMap(p=>p.V.map(_=>$e(x,_)));return[0,1].map(p=>g.reduce((_,v)=>_+v[p],0)/(g.length||1))},f=l.map(x=>({S:x,c:h(x)})),m=[];s.forEach(x=>{let g=h(x),p=null;f.forEach((_,v)=>{if(_.S.tm!==x.tm)return;let y=Math.hypot(_.c[0]-g[0],_.c[1]-g[1]);(!p||y<p.d)&&(p={d:y,j:v})}),p&&p.d<3e3&&m.push(f.splice(p.j,1)[0].S)}),l=m.concat(f.map(x=>x.S))}l.forEach((h,f)=>{h.k=f}),u?l.forEach(h=>{o[h.tm]=(o[h.tm]||0)+1}):Object.assign(o,a);let c=n.frames.filter(h=>o[h.mark]).map(h=>{let f=l.find(_=>_.tm===h.mark),m=e&&e.trusses[h.mark];if(u){let _=t.frames[f.variant],v=f.members.map((y,S)=>{let T=y.mxq;return{i:S,m:y,ply:0,src:y.label,label:y.label,kind:y.kind,b:T.b,h:T.h,dep:T.flat?T.b:T.h,flat:T.flat,grade:T.grade,mxB:!1,mir:y.mir}});return v.forEach(y=>{y.dim=Th(y.m,y.dep),y.ukos=y.flat?y.dim.ang.map(S=>({ang:S.ang,end:S.end,flat:!0})):y.dim.bev,y.rez=y.flat?y.dim.bev.map(S=>({ang:S.ang,end:S.end})):y.dim.ang}),{mark:h.mark,F:h,S:f,MX:_,PV:m,count:o[h.mark],count0:a[h.mark]||0,mem:v,plates:f.plates,box:h.box,lie:!!f.lie,brace:!!h.brace,span:h.box[2]-h.box[0],height:h.box[3]-h.box[1],tlc:i&&i[h.mark]?i[h.mark].count:null,fromMx:!0}}let x=t&&t.frames[h.mark];if(t&&f){let _=Object.values(t.frames).filter(v=>ss(v.name)===h.mark);if(_.length>1||!x&&_.length){let v=null;_.forEach(y=>{let S=y.members.map(k=>Pi(k).map(D=>[D[0],D[1]])),T=0;f.members.forEach(k=>{let D=k.V.map(w=>[w[0],w[1]]);T+=Math.min(...S.map(w=>If(D,w)))}),(!v||T<v.t)&&(v={fr:y,t:T})}),x=v.fr}}let g=f?f.members.map((_,v)=>({i:v,m:_,ply:_.ply||0,src:_.label,kind:_.kind})):[];if(x){let _=x.members.map(v=>({q:v,P:Pi(v).map(y=>[y[0],y[1]])}));g.forEach(v=>{let y=null;if(_.forEach(S=>{let T=If(v.m.V.map(k=>[k[0],k[1]]),S.P);(!y||T<y.h)&&(y={h:T,o:S})}),y&&y.h<30){let S=y.o.q;Object.assign(v,{label:S.name,kind:S.kind,b:S.b,h:S.h,dep:S.flat?S.b:S.h,flat:S.flat,grade:S.grade,mxB:!!S.B,dev2:y.h})}})}if(g.forEach(_=>{if(!_.label){let v=h.members.find(w=>w.label===_.src);_.label=_.src;let y=v?v.depth:0,S=Math.round(y/5)*5,T=Math.abs(y-S)<1?S:y,k=0,D=(()=>{let w=_.m.V.map(M=>M[2]);return Math.max(...w)-Math.min(...w)})();_.b=Math.round(Math.min(T,D)),_.h=Math.round(Math.max(T,D)),_.dep=T,_.grade=h.mat||""}}),g.forEach(_=>{_.dim=Th(_.m,_.dep),_.flat==null&&(_.flat=_.dim.thick>(_.dep||0)+1),_.ukos=_.flat?_.dim.ang.map(v=>({ang:v.ang,end:v.end,flat:!0})):_.dim.bev,_.rez=_.flat?_.dim.bev.map(v=>({ang:v.ang,end:v.end})):_.dim.ang}),!x&&m&&m.cut.length){let _=y=>/Horn/.test(y||"")?"O":/Doln/.test(y||"")?"U":"W",v=m.cut.map(y=>({c:y,n:y.total!=null?y.total/Math.max(1,o[h.mark]):99}));g.filter(y=>!y.ply).sort((y,S)=>S.dim.len-y.dim.len).forEach(y=>{let S=Math.round(y.dim.len),T=y.dim.lenC==null?null:Math.round(y.dim.lenC),k=v.filter(w=>w.n>0&&w.c.len!=null&&Math.abs(w.c.len-S)<=1&&(!w.c.b||w.c.b===y.b&&w.c.h===y.h)&&(w.c.lenC==null||T==null||Math.abs(w.c.lenC-T)<=1)).sort((w,M)=>(_(M.c.kind)===_(y.kind))-(_(w.c.kind)===_(y.kind))||Math.abs(w.c.len-S)-Math.abs(M.c.len-S));if(!k.length)return;let D=k[0];D.n--,y.label=D.c.label,y.kind=D.c.kind,y.byPdf=!0,g.filter(w=>w.ply&&w.i!==y.i&&w.m.V===y.m.V).forEach(w=>{w.label=y.label,w.kind=y.kind})})}let p=(h.plates||[]).filter(_=>_.at).map(_=>({type:_.type,gauge:_.gauge,w:_.w,l:_.l,at:_.at,a:_.a||0}));return{mark:h.mark,F:h,S:f,MX:x,PV:m,count:o[h.mark],mem:g,plates:p,box:h.box,lie:!!(f&&f.lie),brace:!!h.brace,span:h.box[2]-h.box[0],height:h.box[3]-h.box[1],tlc:i&&i[h.mark]?i[h.mark].count:null}}).sort((h,f)=>h.mark.localeCompare(f.mark,"sk",{numeric:!0})),d={job:n.meta&&n.meta.JobNo||"",meta:n.meta||{},pmr:n,sol:l,sol0:s,useMx:u,types:c,byMark:r,mxf:t,vyr:e,tl:i};return d.chk=h_(d),d}var Df=(n,t)=>n==null||n===t.plan||n===t.plan*(t.ply||1);function h_(n){let t={};if(n.types.forEach(e=>{t[e.mark]={mxf:null,cut:[],plates:null,count:{plan:e.count,ply:e.S&&e.S.ply||1,pdf:e.PV?e.PV.count:null,tl:e.tlc}}}),n.mxf){let e=(n.sol0||n.sol).map(l=>({S:l,V:l.members.map(u=>u.V.map(c=>$e(l,c)))})),i=Math.min(...n.mxf.inst.flatMap(l=>(n.mxf.frames[l.name]||{members:[]}).members.flatMap(u=>Pi(u).map(c=>$r(l,c,c[2])[2])))),s=Math.min(...e.flatMap(l=>l.V.flat().map(u=>u[2]))),r=i-s,o=l=>[0,1,2].map(u=>l.reduce((c,d)=>c+d[u],0)/(l.length||1)),a=new Set;n.mxf.inst.forEach(l=>{let u=n.mxf.frames[l.name],c=ss(l.name);if(!u||!t[c])return;let d=t[c].mxf=t[c].mxf||{n:0,max:0,bad:[],miss:0},h=u.members.map(g=>({q:g,V:Pi(g).map(p=>$r(l,p,p[2]))})),f=o(h.flatMap(g=>g.V)),m=null;if(e.forEach((g,p)=>{if(a.has(p)||g.S.tm!==c)return;let _=o(g.V.flat()),v=Math.hypot(_[0]-f[0],_[1]-f[1],_[2]+r-f[2]);(!m||v<m.d)&&(m={o:g,k:p,d:v})}),d.n++,!m){d.miss++;return}a.add(m.k);let x=m.o.V.map(g=>g.map(p=>[p[0],p[1],p[2]+r]));h.forEach(g=>{let p=1/0;x.forEach(_=>{p=Math.min(p,c_(g.V,_))}),d.max=Math.max(d.max,p),p>1.5&&d.bad.push({label:g.q.name,dev:Sa(p),bev:!!g.q.B})})}),Object.values(t).forEach(l=>{if(l.mxf){l.mxf.max=Sa(l.mxf.max);let u=new Set;l.mxf.bad=l.mxf.bad.filter(c=>{let d=c.label;return u.has(d)?!1:(u.add(d),!0)})}})}return n.types.forEach(e=>{let i=e.PV,s=t[e.mark];if(!i||!i.cut.length)return;let r=e.S&&e.S.ply||1,o={};e.mem.forEach(c=>{o[c.i]=c});let a=[];n.sol.filter(c=>c.tm===e.mark).forEach(c=>c.members.forEach((d,h)=>{let f=n.useMx?(()=>{let x=d.mxq;return{label:d.label,kind:d.kind,b:x.b,h:x.h,dep:x.flat?x.b:x.h,ukos:null,np:x.ply}})():o[h];if(!f||f.ply)return;let m=c===e.S&&!n.useMx?f.dim:Th(d,f.dep);a.push({label:f.label,kind:f.kind,b:f.b,h:f.h,dim:m,ukos:f.ukos,np:f.np})}));let l={};a.forEach(c=>{(l[c.label]=l[c.label]||[]).push(c)});let u={};i.cut.forEach(c=>{(u[c.label]=u[c.label]||[]).push(c)}),Object.entries(u).forEach(([c,d])=>{let h=l[c]||[],f=h.map(M=>Math.round(M.dim.len)),m=h.map(M=>M.dim.lenC==null?null:Math.round(M.dim.lenC)),x=d.map(M=>M.len).filter(M=>M!=null),g=(M,O)=>M.some(R=>R!=null&&Math.abs(R-O)<=1),p=h.length&&x.length&&f.every(M=>g(x,M))&&x.every(M=>g(f,M)),_=d.map(M=>M.lenC).filter(M=>M!=null),v=!_.length||h.length&&_.every(M=>g(m,M)),y=d.some(M=>M.total==null)?null:d.reduce((M,O)=>M+O.total,0),S=!h.length||y==null||(n.useMx?h.reduce((M,O)=>M+(O.np||1),0):h.length*r)===y,T=d[0],k=!h.length||!T.b||h.every(M=>M.b===T.b&&M.h===T.h),D=[...new Set(h.flatMap(M=>M.dim.ang.map(O=>O.ang).concat(M.dim.bev.map(O=>O.ang))))],w=!h.length||d.every(M=>(M.ang||[]).every(O=>D.some(R=>Math.abs(R-O)<=.25||Math.abs(90-R-O)<=.25)));s.cut.push({label:c,kind:T.kind,pdf:{len:[...new Set(x)].join("/")||null,lenC:[...new Set(_)].join("/")||null,b:T.b,h:T.h,total:y,ang:[...new Set(d.flatMap(M=>M.ang||[]))]},our:{n:h.length,len:[...new Set(f)],lenC:[...new Set(m)],b:h[0]&&h[0].b,h:h[0]&&h[0].h,bev:[...new Set(h.flatMap(M=>(M.ukos||[]).map(O=>O.ang)))],ang:D},ok:!!(p&&v&&S&&k),okL:p,okC:v,okN:S,okS:k,okA:w})}),Object.keys(l).forEach(c=>{u[c]||s.cut.push({label:c,kind:l[c][0].kind,pdf:null,our:{n:l[c].length,len:[...new Set(l[c].map(d=>Math.round(d.dim.len)))]},ok:!1,miss:"pdf"})})}),n.types.forEach(e=>{let i=e.PV;if(!i)return;let s={},r=c=>Math.round(c/5)*5,o=(c,d,h)=>`${c}|${r(Math.min(d,h))}\xD7${r(Math.max(d,h))}`,a={};n.useMx?n.sol.filter(c=>c.tm===e.mark).forEach(c=>(c.plates||[]).forEach(d=>{let h=o(d.gauge,d.w,d.l);a[h]=a[h]||d.type,s[h]=(s[h]||0)+2*(c.ply||1)})):e.plates.forEach(c=>{let d=`${c.gauge}|${c.type}`;s[d]=(s[d]||0)+2*e.count});let l={};i.plates.forEach(c=>{let d=n.useMx?o(c.gauge,c.w,c.l):`${c.gauge}|${c.name}`;n.useMx&&(a[d]=c.name),l[d]=(l[d]||0)+c.qty});let u=[...new Set([...Object.keys(s),...Object.keys(l)])].sort();t[e.mark].plates={rows:u.map(c=>({k:a[c]?c.split("|")[0]+"|"+a[c]:c,our:s[c]||0,pdf:l[c]||0})),ok:u.every(c=>(s[c]||0)===(l[c]||0))}}),n.useMx&&n.types.forEach(e=>{let i=t[e.mark];i.count.pmr=e.count0,i.pmrDiff=i.mxf&&i.mxf.max>1.5||e.count0!==e.count?{n:e.count0,max:i.mxf?i.mxf.max:null,bad:i.mxf?i.mxf.bad:[]}:null,i.mxf0=i.mxf,i.mxf=null}),Object.values(t).forEach(e=>{e.ok=(!e.mxf||e.mxf.max<=1.5)&&e.cut.every(i=>i.ok)&&(!e.plates||e.plates.ok)&&Df(e.count.pdf,e.count)&&Df(e.count.tl,e.count)}),t}var Ta=[{k:"sp",n:"Zavetrenie spodn\xE9ho p\xE1su",col:3108816,css:"#2F6FD0"},{k:"dg",n:"Zavetrenie diagon\xE1l",col:13646380,css:"#D03A2C"},{k:"pd",n:"Pozd\u013A\u017Ene zavetrenie diagon\xE1l",col:14715422,css:"#E08A1E"},{k:"hp",n:"Pozd\u013A\u017Ene zavetrenie horn\xE9ho p\xE1su",col:4102730,css:"#3E9A4A"}],kh=(n,t)=>[n[0]-t[0],n[1]-t[1],n[2]-t[2]],u_=(n,t)=>n[0]*t[0]+n[1]*t[1],Ah=n=>{let t=Math.hypot(...n)||1;return n.map(e=>e/t)},Of=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]];function d_(n,t){let e=[],i=t.a,s=t.b,r=kh(s,i);return n.sol.forEach(o=>{if(o.lie||Math.abs(o.s||0)>1e-6)return;let a=n.byMark[o.tm];if(!a||a.brace)return;let l=r[0]*o.n[0]+r[1]*o.n[1];if(Math.abs(l)<1e-6)return;let u=((o.P0[0]-i[0])*o.n[0]+(o.P0[1]-i[1])*o.n[1])/l;if(u<-.02||u>1.02)return;let c=[i[0]+r[0]*u,i[1]+r[1]*u,i[2]+r[2]*u],d=u_(kh(c,[o.P0[0],o.P0[1],0]),o.u)/(o.c||1);if(d<a.box[0]-30||d>a.box[2]+30)return;let h=hi(a.members,d);if(!h)return;let f=c[2]-(o.z||0);e.push({lo:h[0],hi:h[1],y:f})}),e}function Js(n,t){let e=d_(n,t),i=Math.abs(t.b[2]-t.a[2])<50,s=e.length&&e.every(o=>o.hi-o.y<160),r=e.length&&e.filter(o=>o.y-o.lo<260).length>=e.length/2;return s?"hp":i?r||!e.length?"sp":"pd":"dg"}function Aa(n,t){let e=Ah(kh(n.b,n.a)),i=[-e[2]*e[0],-e[2]*e[1],1-e[2]*e[2]];Math.hypot(...i)<1e-6&&(i=[1,0,0]),i=Ah(i);let s=Of(e,i),r=(n.r||0)*Math.PI/180;t==="sp"&&(r=Math.PI/2);let o=Ah(i.map((l,u)=>Math.cos(r)*l-Math.sin(r)*s[u])),a=Of(e,o);return{X:e,H:o,T:a,h:Math.max(n.w,n.h),t:Math.min(n.w,n.h)}}var jt=(n,t,e,i,s,r={})=>Object.assign({id:n,sk:t,hu:e,g:i,k:s},r),f_=(n,t)=>jt("THT"+n+"-"+t,`THT \xD8${n},0-${t}`,`T\xE1ny\xE9rfej\u0171 facsavar \xD8${n},0-${t}`,"sp","tht",{d:n,l:t}),Uf=[jt("KONVEX4-40","Konvex \xD84,0-40","Bord\xE1sszeg \xD84,0-40","sp","klin",{d:4,l:40}),...[[6,80],[6,100],[6,120],[6,180],[8,80],[8,100],[8,120],[8,140],[8,160],[8,180],[8,200],[8,240],[8,260],[8,280],[8,300],[8,320],[8,360],[8,400]].map(([n,t])=>f_(n,t)),jt("VGZ7-180","VGZ \xD87,0-180","VGZ \xD87,0-180","sp","tht",{d:7,l:180}),jt("KOTVA10-180","Kotva M10-180","Alapcsavar M10-180","sp","kotva",{d:10,l:180}),jt("KOTVA12-180","Kotva M12-180","Alapcsavar M12-180","sp","kotva",{d:12,l:180}),jt("KOTVA12-180CH","Kotva M12-180 chemick\xE1","Alapcsavar M12-180 k\xE9miai","sp","kotva",{d:12,l:180}),jt("KOTVA12-280","Kotva M12-280","Alapcsavar M12-280","sp","kotva",{d:12,l:280}),jt("KOTVA10-120","Kotva M10-120","Alapcsavar M10-120","sp","kotva",{d:10,l:120}),jt("KOTVA10-120CHS","Kotva M10-120 chem. so sitkom","Alapcsavar M10-120 k\xE9miai kos\xE1rral","sp","kotva",{d:10,l:120}),jt("KOTVA10-120CH","Kotva M10-120 chemick\xE1","Alapcsavar M10-120 k\xE9miai","sp","kotva",{d:10,l:120}),jt("KOTVA16-125","Kotva M16-125","Alapcsavar M16-125","sp","kotva",{d:16,l:125}),jt("KOTVA16-200","Kotva M16-200","Alapcsavar M16-200","sp","kotva",{d:16,l:200}),jt("TYC12-1M","Z\xE1vitov\xE1 ty\u010D M12-1m","Menetes sz\xE1r M12 dl.1 m","sp","tyc",{d:12,l:1e3}),jt("HMOZ12","Mosadzn\xE1 rozpern\xE1 kotva M12","S\xE1rgar\xE9z d\xFCbel M12","sp","hmoz",{d:12,l:50}),jt("CHEM","Chemick\xE9 lepidlo","Vegyi r\xF6gz\xEDt\xE9s","sp","chem"),jt("MSKR12","Metrick\xE1 skrutka M12","Metrikus csavar M12","sp","skr",{d:12,l:120}),jt("MSKR12-80","Metrick\xE1 skrutka M12-80","Metrikus csavar M12-80","sp","skr",{d:12,l:80}),jt("MSKR12-120","Metrick\xE1 skrutka M12-120","Metrikus csavar M12-120","sp","skr",{d:12,l:120}),jt("MSKR10-120","Metrick\xE1 skrutka M10-120","Metrikus csavar M10-120","sp","skr",{d:10,l:120}),jt("MSKR10-160","Metrick\xE1 skrutka M10-160","Metrikus csavar M10-160","sp","skr",{d:10,l:160}),jt("MSKR10-180","Metrick\xE1 skrutka M10-180","Metrikus csavar M10-180","sp","skr",{d:10,l:180}),jt("RAMHM12","R\xE1mov\xE1 hmo\u017Edienka M12 so \u0161es\u0165hrannou hlavou","Keretd\xFCbel M12 hatlapfej\u0171","sp","hmoz",{d:12,l:120}),jt("UHOL05-21","Mal\xFD uho\u013En\xEDk 05_21","Sarok\xF6sszek\xF6t\u0151 (kicsi)","kov","uhol",{a:70,b:70,w:55,t:2}),jt("UHOL05-22","Stredn\xFD uho\u013En\xEDk 05_22","Sarok\xF6sszek\xF6t\u0151 (k\xF6zepes)","kov","uhol",{a:90,b:90,w:65,t:2.5}),jt("UHOL05-23","Ve\u013Ek\xFD uho\u013En\xEDk 05_23","Sarok\xF6sszek\xF6t\u0151 (nagy)","kov","uhol",{a:105,b:105,w:90,t:3}),jt("SPOJKA05-31","Krokvov\xE1 spojka 05_31","Szarufa csatlakoz\xF3 05_31","kov","spojka",{a:170,b:35,w:35,t:2}),jt("PAS40","Zavetrovac\xED p\xE1s 40mm dl.0,3m","Merev\xEDt\u0151 szalag 40mm hossz-0,3m","kov","pas",{w:40,l:300,t:2}),jt("STRM50-135","Strme\u0148 50x135","Gerendapapucs 50x135","kov","strm",{w:50,h:135,t:2}),jt("STRM60-120","Strme\u0148 60x120","Gerendapapucs 60x120","kov","strm",{w:60,h:120,t:2}),jt("STRM100-135","Strme\u0148 100x135","Gerendapapucs 100x135","kov","strm",{w:100,h:135,t:2}),jt("STRMV140-140","Strme\u0148 vonkaj\u0161\xED 140x140","K\xFCls\u0151 gerendapapucs 140x140","kov","strm",{w:140,h:140,t:2.5}),jt("STRML140-140","Strme\u0148 \u013Eav\xFD 140x140","Balos gerendapapucs 140x140","kov","strm",{w:140,h:140,t:2.5}),jt("STRMP140-140","Strme\u0148 prav\xFD 140x140","Jobbos gerendapapucs 140x140","kov","strm",{w:140,h:140,t:2.5}),jt("STRMV-MAX","Strme\u0148 vonkaj\u0161\xED najv\xE4\u010D\u0161\xED","Gerendapapucs - legnagyobb k\xFCls\u0151","kov","strm",{w:160,h:200,t:3}),jt("STRMI-MAX","Strme\u0148 vn\xFAtorn\xFD najv\xE4\u010D\u0161\xED","Gerendapapucs - legnagyobb bels\u0151","kov","strm",{w:160,h:200,t:3}),jt("STRMI140-200","Strme\u0148 vn\xFAtorn\xFD 140x200","Bels\u0151 gerendapapucs 140x200","kov","strm",{w:140,h:200,t:2.5}),jt("STRML140-200","Strme\u0148 \u013Eav\xFD 140x200","Balos gerendapapucs 140x200","kov","strm",{w:140,h:200,t:2.5}),jt("STRMP140-200","Strme\u0148 prav\xFD 140x200","Jobbos gerendapapucs 140x200","kov","strm",{w:140,h:200,t:2.5}),jt("PLAT100-8","Oce\u013Eov\xE1 plat\u0148a 100\xD7100\xD78","Ac\xE9llemez 100\xD7100\xD78","kov","plat",{w:100,h:100,t:8}),jt("PLAT120-10","Oce\u013Eov\xE1 plat\u0148a 120\xD7120\xD710","Ac\xE9llemez 120\xD7120\xD710","kov","plat",{w:120,h:120,t:10}),jt("PLAT140-10","Oce\u013Eov\xE1 plat\u0148a 140\xD7140\xD710","Ac\xE9llemez 140\xD7140\xD710","kov","plat",{w:140,h:140,t:10}),jt("PATKA","P\xE4tka st\u013Apa","Oszloptalp","kov","patka",{w:140,h:150,t:4}),jt("ZAVES350","Atyp. z\xE1ves 350mm","Atipikus gerendapapucs 350mm","kov","strm",{w:50,h:350,t:3}),jt("ZAVES350M","Atyp. z\xE1ves modifikovan\xFD 350mm","Atipikus gerendapapucs m\xF3dos\xEDtott 350mm","kov","strm",{w:50,h:350,t:3}),jt("BKP135","Uholn\xEDk BKP 135mm","Sz\xF6gvas BKP 135mm","kov","uhol",{a:135,b:135,w:60,t:3}),...[8,10,12,14,16,18,20,22,24,27,30].flatMap(n=>[jt("MAT"+n,"Matica M"+n,"Hatlap\xFA anya M"+n,"dop","mat",{d:n}),jt("PODV"+n,"Ve\u013Ek\xE1 podlo\u017Eka M"+n,"Nagy al\xE1t\xE9t M"+n,"dop","pod",{d:n,w:n*3.7}),jt("PODM"+n,"Mal\xE1 podlo\u017Eka M"+n,"Kis al\xE1t\xE9t M"+n,"dop","pod",{d:n,w:n*2.1})])],Xr=[["A","Kotvenie"],["B","THT skrutky"],["C","Zavetrovac\xED p\xE1s"],["D","Uho\u013En\xEDky"],["E","Krokvov\xE1 spojka"],["F","Zavetrovac\xED v\xE4zn\xEDk"],["G","\u010Ciapka"],["H","Detail"],["I","V\xFDnimo\u010Dn\xE9"]],Ra={ul:"v\xE4zn\xEDk na pom\xFArnici",vv:"v\xE4zn\xEDk na v\xE4zn\xEDku",zv:"zavetrenie na v\xE4zn\xEDku","*":"kdeko\u013Evek"},Qt=(n,t,e,i)=>({id:n,g:n[0],kd:t,it:e.map(([s,r])=>({pr:s,n:r})),sk:i||""}),Rh=[Qt("A01","ul",[["KOTVA12-180",1],["PODV12",1]],"kotva pom\xFArnice"),Qt("A02","ul",[["TYC12-1M",1],["PODV12",1],["MAT12",1],["HMOZ12",1]],"z\xE1vitov\xE1 ty\u010D + rozpern\xE1 kotva"),Qt("A03","ul",[["TYC12-1M",1],["PODV12",1],["MAT12",1],["CHEM",1]],"z\xE1vitov\xE1 ty\u010D + chemick\xE1 kotva"),Qt("B01","ul",[["THT6-100",2]],"THT do pom\xFArnice"),Qt("B02","ul",[["THT8-120",2]],"THT do pom\xFArnice"),Qt("B03","ul",[["THT6-100",4]],"THT do pom\xFArnice"),Qt("B04","ul",[["THT6-120",2]],"THT do pom\xFArnice"),Qt("C01","ul",[["KONVEX4-40",16],["PAS40",2]],"zavetrovac\xED p\xE1s obojstranne"),Qt("C02","ul",[["KONVEX4-40",8],["PAS40",1]],"zavetrovac\xED p\xE1s jednostranne"),Qt("D01","ul",[["KONVEX4-40",16],["UHOL05-21",2]],"2 uho\u013En\xEDky"),Qt("D02","vv",[["KONVEX4-40",16],["UHOL05-21",2]],"2 uho\u013En\xEDky"),Qt("D03","ul",[["KONVEX4-40",32],["UHOL05-21",4]],"4 uho\u013En\xEDky"),Qt("D04","ul",[["KONVEX4-40",8],["UHOL05-21",1]],"1 uho\u013En\xEDk"),Qt("D05","vv",[["KONVEX4-40",8],["UHOL05-21",1]],"1 uho\u013En\xEDk"),Qt("D06","vv",[["KONVEX4-40",16],["UHOL05-21",2]],"2 uho\u013En\xEDky"),Qt("E01","ul",[["KONVEX4-40",8],["SPOJKA05-31",1]],"krokvov\xE1 spojka"),Qt("E02","ul",[["KONVEX4-40",16],["SPOJKA05-31",2]],"2 krokvov\xE9 spojky"),Qt("F01","zv",[["THT6-120",7]],"zavetrovac\xED v\xE4zn\xEDk bez OSB"),Qt("F02","zv",[["THT6-120",7]],"zavetrovac\xED v\xE4zn\xEDk bez OSB"),Qt("F03","zv",[["THT6-120",7]],"zavetrovac\xED v\xE4zn\xEDk bez OSB"),Qt("F04","zv",[["THT6-180",7]],"zavetrovac\xED v\xE4zn\xEDk s OSB"),Qt("F05","zv",[["THT6-180",7]],"zavetrovac\xED v\xE4zn\xEDk s OSB"),Qt("F06","zv",[["THT6-180",7]],"zavetrovac\xED v\xE4zn\xEDk s OSB"),Qt("F07","zv",[["THT6-120",1]],"zavetrenie \u2013 1 THT"),Qt("F08","zv",[["THT6-180",1]],"zavetrenie \u2013 1 THT cez OSB"),Qt("G01","vv",[["THT8-160",2]],"\u010Diapka"),Qt("G02","vv",[["THT8-120",2]],"\u010Diapka"),Qt("G03","vv",[["KONVEX4-40",8],["UHOL05-21",1]],"\u010Diapka s uho\u013En\xEDkom"),Qt("H01","*",[["KONVEX4-40",2],["STRMV140-140",1]],"strme\u0148 140\xD7140"),Qt("H02","*",[["KONVEX4-40",2],["STRM50-135",1]],"strme\u0148 50\xD7135"),Qt("H03","*",[["KOTVA10-120",4],["PODM10",8],["PATKA",2]],"p\xE4tky st\u013Apa"),Qt("H04","*",[["THT8-100",1]],"THT"),Qt("H05","*",[["THT8-400",2]],"dlh\xE9 THT"),Qt("H06","*",[["KOTVA10-120CHS",2],["PODV10",2],["STRMV140-140",1]],"strme\u0148 na chemick\xFDch kotv\xE1ch"),Qt("H07","*",[["KOTVA10-120CHS",2],["PODV10",2],["STRMV-MAX",1]],"ve\u013Ek\xFD strme\u0148 na kotv\xE1ch"),Qt("H08","*",[["STRMI-MAX",1]],"vn\xFAtorn\xFD strme\u0148"),Qt("I01","*",[["THT8-100",1]],""),Qt("I02","*",[["THT8-260",1]],""),Qt("I08","*",[["KOTVA12-180",1],["PODV12",1]],""),Qt("I09","*",[["MSKR10-120",4],["STRM50-135",1],["PODV10",4],["MAT10",4]],"strme\u0148 na skrutk\xE1ch")],Nf={A:"#1FA34A",B:"#EA5A0C",C:"#0B8FC7",D:"#5257A8",E:"#8E2AA8",F:"#E0A100",G:"#139E90",H:"#C62828",I:"#5B6B76"},Ff=[["x","kr\xED\u017Eik \u2715"],["tri","trojuholn\xEDk \u25B3"],["dia","koso\u0161tvorec \u25C7"],["circx","kruh s kr\xED\u017Eom \u2295"],["sq","\u0161tvorec \u25A1"],["dblrect","dvojit\xFD obd\u013A\u017Enik \u25AF\u25AF"],["star","hviezda \u2721"],["bar","p\xE1s \u25AC"],["pent","p\xE4\u0165uholn\xEDk"],["ring","kruh \u25CB"]],Bf=[["line","obrys \u2013 zhora (hore)"],["full","pln\xFD \u2013 zospodu (dole)"],["half","polovica \u2013 hore aj dole"]],Hf=[["","bez zna\u010Dky"],["bars","bo\u010Dn\xE9 \u010Diarky \u2013 z oboch str\xE1n"],["dbl","dvojit\xFD \u2013 dva kusy"],["arrow","\u0161\xEDpka \u2013 smer"]],p_={A:"x",B:"tri",C:"bar",D:"circx",E:"dblrect",F:"dia",G:"star",H:"pent",I:"ring"},m_={A01:["x","line"],A02:["x","line","bars"],A03:["x","full"],B01:["tri","line"],B02:["tri","full"],B03:["dia","half"],B04:["tri","line","bars"],C01:["bar","full"],C02:["bar","line"],D01:["circx","line"],D02:["circx","full"],D03:["circx","line","dbl"],D04:["sq","line"],D05:["sq","full"],D06:["circx","half"],E01:["dblrect","line"],E02:["dblrect","full"],F01:["dia","line","arrow"],F07:["dia","line","dbl"],F08:["dia","full","dbl"],G01:["star","half"],G02:["tri","full","bars"],G03:["sq","full","bars"]};function Qs(n){if(!n)return{shape:"ring",fill:"line",mark:"",col:Nf.I};let t=n.g||String(n.id||"I")[0],e=+String(n.id||"").replace(/\D/g,"")||1,i=m_[n.id],s=n.sym||{};return{shape:s.shape||(i?i[0]:p_[t]||"ring"),fill:s.fill||(i?i[1]:e%2?"line":"full"),mark:s.mark!=null?s.mark:i?i[2]||"":e>2?"bars":"",col:s.col||Nf[t]||"#333"}}function Ca(n,t,e,i,s){let r=Qs(n),o=s||r.col,a=g=>g.toFixed(2),l=Math.max(.8,i*.2),u="h"+Math.random().toString(36).slice(2,7),c=`stroke="${o}" stroke-width="${a(l)}" stroke-linejoin="round" stroke-linecap="round"`,d=r.fill==="full"?`fill="${o}" fill-opacity=".55"`:r.fill==="half"?`fill="url(#${u})"`:'fill="#fff" fill-opacity=".85"',h=r.fill==="half"?`<defs><linearGradient id="${u}" x1="0" y1="0" x2="0" y2="1"><stop offset=".5" stop-color="#fff" stop-opacity=".85"/><stop offset=".5" stop-color="${o}" stop-opacity=".55"/></linearGradient></defs>`:"",f=g=>g.map(([p,_])=>a(t+p*i)+","+a(e+_*i)).join(" "),m="",x=(g,p,_=1)=>{let v=y=>y.map(([S,T])=>a(g+S*i*_)+","+a(p+T*i*_)).join(" ");switch(r.shape){case"x":return`<line x1="${a(g-i*_*.85)}" y1="${a(p-i*_*.85)}" x2="${a(g+i*_*.85)}" y2="${a(p+i*_*.85)}" ${c} stroke-width="${a(l*1.6)}"/><line x1="${a(g-i*_*.85)}" y1="${a(p+i*_*.85)}" x2="${a(g+i*_*.85)}" y2="${a(p-i*_*.85)}" ${c} stroke-width="${a(l*1.6)}"/>`+(r.fill==="full"?`<circle cx="${a(g)}" cy="${a(p)}" r="${a(i*_*.3)}" fill="${o}"/>`:"");case"tri":return`<polygon points="${v([[0,-1],[.95,.75],[-.95,.75]])}" ${d} ${c}/>`;case"dia":return`<polygon points="${v([[0,-1],[.72,0],[0,1],[-.72,0]])}" ${d} ${c}/>`+(r.fill==="half"?`<line x1="${a(g-i*_*.72)}" y1="${a(p)}" x2="${a(g+i*_*.72)}" y2="${a(p)}" ${c}/>`:"");case"circx":return`<circle cx="${a(g)}" cy="${a(p)}" r="${a(i*_*.9)}" ${d} ${c}/><line x1="${a(g-i*_*.9)}" y1="${a(p)}" x2="${a(g+i*_*.9)}" y2="${a(p)}" ${c}/><line x1="${a(g)}" y1="${a(p-i*_*.9)}" x2="${a(g)}" y2="${a(p+i*_*.9)}" ${c}/>`;case"sq":return`<rect x="${a(g-i*_*.75)}" y="${a(p-i*_*.75)}" width="${a(i*_*1.5)}" height="${a(i*_*1.5)}" ${d} ${c}/>`;case"dblrect":return`<rect x="${a(g-i*_*.6)}" y="${a(p-i*_)}" width="${a(i*_*.55)}" height="${a(i*_*1.4)}" ${d} ${c}/><rect x="${a(g+i*_*.05)}" y="${a(p-i*_*.4)}" width="${a(i*_*.55)}" height="${a(i*_*1.4)}" ${d} ${c}/>`;case"star":return`<polygon points="${v([[0,-1],[.87,.5],[-.87,.5]])}" ${d} ${c}/><polygon points="${v([[0,1],[.87,-.5],[-.87,-.5]])}" ${d} ${c}/>`;case"bar":return`<rect x="${a(g-i*_)}" y="${a(p-i*_*.35)}" width="${a(i*_*2)}" height="${a(i*_*.7)}" ${d} ${c}/>`;case"pent":return`<polygon points="${v([0,1,2,3,4].map(y=>{let S=-Math.PI/2+y*2*Math.PI/5;return[Math.cos(S),Math.sin(S)]}))}" ${d} ${c}/>`;default:return`<circle cx="${a(g)}" cy="${a(p)}" r="${a(i*_*.85)}" ${d} ${c}/>`}};return r.mark==="dbl"?m=x(t,e-i*.5,.62)+x(t,e+i*.55,.62):m=x(t,e),r.mark==="bars"&&(m+=`<line x1="${a(t-i*1.35)}" y1="${a(e-i*.7)}" x2="${a(t-i*1.35)}" y2="${a(e+i*.7)}" ${c}/><line x1="${a(t+i*1.35)}" y1="${a(e-i*.7)}" x2="${a(t+i*1.35)}" y2="${a(e+i*.7)}" ${c}/>`),r.mark==="arrow"&&(m+=`<path d="M${a(t-i*1.6)} ${a(e+i*.7)}V${a(e-i*.8)}M${a(t-i*1.95)} ${a(e-i*.4)}L${a(t-i*1.6)} ${a(e-i*.85)}L${a(t-i*1.25)} ${a(e-i*.4)}" ${c} fill="none"/>`),h+m}var ka=n=>JSON.parse(JSON.stringify(n)),tr=()=>{let n=io();return n.spj||(n.spj={pr:{},ty:{}}),n.spj.pr=n.spj.pr||{},n.spj.ty=n.spj.ty||{},n.spj};function $n(){let n=(io()||{}).spj||{},t={},e={};return Uf.forEach(i=>{t[i.id]=ka(i)}),Rh.forEach(i=>{e[i.id]=ka(i)}),Object.entries(n.pr||{}).forEach(([i,s])=>{s===null?delete t[i]:t[i]=Object.assign(t[i]||{id:i},s,{own:!0})}),Object.entries(n.ty||{}).forEach(([i,s])=>{s===null?delete e[i]:e[i]=Object.assign(e[i]||{id:i,g:i[0]||"I",kd:"*",it:[],sk:""},s,{own:!0})}),{pr:t,ty:e}}var er=n=>Object.values(n.ty).sort((t,e)=>t.id.localeCompare(e.id,"sk",{numeric:!0})),Ch=()=>Object.assign({},((io()||{}).spj||{}).rules||{});function Vf(n){let t=tr();t.rules=Object.assign({},n),Ni()}function Ph(n){let t=tr(),e=ka(n);delete e.own,t.ty[n.id]=e,Ni()}function Gf(n){let t=tr();Rh.some(e=>e.id===n)?t.ty[n]=null:delete t.ty[n],Ni()}function $f(n){let t=tr(),e=ka(n);delete e.own,t.pr[n.id]=e,Ni()}function Wf(n){let t=tr();Uf.some(e=>e.id===n)?t.pr[n]=null:delete t.pr[n],Ni()}function Xf(n){let t=tr();delete t.ty[n],Ni()}var jf=n=>Rh.some(t=>t.id===n),zh=[["tht","THT skrutka"],["klin","klinec / konvex"],["skr","metrick\xE1 skrutka"],["kotva","kotva"],["tyc","z\xE1vitov\xE1 ty\u010D"],["hmoz","hmo\u017Edinka / rozpern\xE1 kotva"],["chem","chemick\xE9 lepidlo"],["mat","matica"],["pod","podlo\u017Eka"],["plat","oce\u013Eov\xE1 plat\u0148a"],["uhol","uho\u013En\xEDk"],["spojka","krokvov\xE1 spojka"],["pas","p\xE1s"],["strm","strme\u0148 / z\xE1ves"],["patka","p\xE4tka st\u013Apa"],["ine","in\xE9"]],Pa=[["sp","Spojovac\xED materi\xE1l"],["kov","Kovanie"],["dop","Doplnky"]];var zi=(n,t)=>[n[0]-t[0],n[1]-t[1],(n[2]||0)-(t[2]||0)],ui=(n,t)=>n[0]*t[0]+n[1]*t[1],g_=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],Yf=n=>{let t=Math.hypot(...n)||1;return n.map(e=>e/t)};function za(n){return(n.pmr.layout.walls||[]).map((t,e)=>{if(!t.poly||t.poly.length<4)return null;let i=t.pl!=null||t.gap!=null;if(!(i?t.pl>1&&!t.tp&&(t.ph||0)>0:t.sup))return null;let s=t.poly,r=[(s[0][0]+s[1][0])/2,(s[0][1]+s[1][1])/2],o=[(s[3][0]+s[2][0])/2,(s[3][1]+s[2][1])/2];return{i:e,A:r,B:o,hw:(i?t.pl:t.pw||145)/2,top:(t.zt||0)-(i&&t.gap||0),ph:i?t.ph:45}}).filter(Boolean)}var Zf=(n,t)=>{let e=n.members.filter(s=>/Doln/.test(s.kind||"")),i=e.length?hi(e,t):null;return i?i[1]-i[0]:120},Ih=new WeakMap,Kf=new WeakMap;function x_(n,t){if(!n.mx)return t;let e=Kf.get(n);if(e)return e;let i=n.members.flatMap(s=>s.poly||[]);return e={members:n.members,box:i.length?[Math.min(...i.map(s=>s[0])),Math.min(...i.map(s=>s[1])),Math.max(...i.map(s=>s[0])),Math.max(...i.map(s=>s[1]))]:t.box,brace:t.brace},Kf.set(n,e),e}function Ia(n){if(Ih.has(n))return Ih.get(n);let t=[],e=za(n),i=n.sol.map((o,a)=>({S:o,k:a,F:n.byMark[o.tm]&&x_(o,n.byMark[o.tm])})).filter(o=>o.F&&!o.S.lie&&Math.abs(o.S.s||0)<1e-6&&Math.hypot(o.S.u[0],o.S.u[1])>.5),s=(o,a)=>{let l=[0,0,1],u=Yf(g_(l,o));return{at:a,X:o,Y:u,Z:l}};i.forEach(({S:o,k:a,F:l})=>{if(l.brace||l.members.length<2)return;let u=o.c||1;e.forEach(c=>{let d=zi(c.B,c.A),h=Math.hypot(d[0],d[1]);if(h<1)return;let f=[d[0]/h,d[1]/h],m=o.u[0]*f[1]-o.u[1]*f[0];if(Math.abs(m)<.05)return;let x=zi(c.A,o.P0),g=(x[0]*f[1]-x[1]*f[0])/m,p=(x[0]*o.u[1]-x[1]*o.u[0])/m;if(p<-c.hw||p>h+c.hw)return;let _=g/u;if(_<l.box[0]-40||_>l.box[2]+40)return;let v=hi(l.members,Math.min(l.box[2]-1,Math.max(l.box[0]+1,_)));if(!v||Math.abs(o.z+v[0]-c.top)>120)return;let y=[o.P0[0]+o.u[0]*g,o.P0[1]+o.u[1]*g,c.top],S=s([o.u[0],o.u[1],0],y),T=_-l.box[0]<600||l.box[2]-_<600,k=o.w2;if(o.mx){let{o:D,ex:w,ey:M,ez:O}=o.mx,R=[];if(o.members.forEach(L=>L.V.forEach(X=>{let N=[0,1,2].map(V=>D[V]+X[0]*w[V]+X[1]*M[V]+X[2]*O[V]),A=zi(N,y);Math.abs(ui(A,S.X))<c.hw+30&&A[2]<400&&R.push(ui(A,S.Y))})),R.length){let L=Math.min(...R),X=Math.max(...R);k=(X-L)/2;let N=(L+X)/2;Math.abs(N)>.5&&(y[0]+=S.Y[0]*N,y[1]+=S.Y[1]*N)}}t.push(Object.assign(S,{key:`ul:${a}:${c.i}`,kd:"ul",k:a,tm:o.tm,w2:k,hB:Zf(l,_),hw:c.hw,he:Math.abs(ui(o.u,f))<.3?"k":"s",end:T}))})});let r={};return t.filter(o=>o.kd==="ul").forEach(o=>{let a=o.key.split(":")[2];(r[a]=r[a]||[]).push(o)}),Object.values(r).forEach(o=>{let a=e.find(h=>h.i===+o[0].key.split(":")[2]);if(!a)return;let l=zi(a.B,a.A),u=Math.hypot(l[0],l[1])||1,c=[l[0]/u,l[1]/u],d=o.map(h=>({c:h,s:ui(zi(h.at,a.A),c)})).sort((h,f)=>h.s-f.s);d.forEach((h,f)=>{let m=d[f+1],x=d[f-1],g=ui(h.c.Y,c)>=0?1:-1,p=m&&m.s-h.s>2*(h.c.w2||22)+60?(m.s-h.s)/2:x&&h.s-x.s>2*(h.c.w2||22)+60?-(h.s-x.s)/2:null;p!=null&&Math.abs(p)>900&&(p=Math.sign(p)*500),p!=null&&(h.c.mid=Math.round(p*g))})}),i.forEach(({S:o,k:a,F:l})=>{let u=o.c||1;[0,1].forEach(c=>{let d=c?l.box[2]:l.box[0],h=[o.P0[0]+o.u[0]*d*u,o.P0[1]+o.u[1]*d*u];i.forEach(f=>{if(f.k===a||Math.abs(ui(f.S.u,o.u))>.97)return;let m=f.S,x=zi(h,m.P0),g=ui(x,m.n),p=ui(x,m.u)/(m.c||1);if(Math.abs(g)>m.w2+40||p<f.F.box[0]-20||p>f.F.box[2]+20)return;let _=hi(l.members,c?d-30:d+30);if(!_)return;let v=[h[0],h[1],o.z+_[0]],y=c?[o.u[0],o.u[1],0]:[-o.u[0],-o.u[1],0];t.push(Object.assign(s(y,v),{key:`vv:${a}:${c}:${f.k}`,kd:"vv",k:a,tm:o.tm,host:f.S.tm,w2:o.w2,hB:Zf(l,c?d-30:d+30),hw:m.w2,end:!0}))})})}),(n.pmr.layout.braces||[]).forEach((o,a)=>{let l=zi(o.b,o.a),u=Js(n,o);i.forEach(({S:c,k:d,F:h})=>{if(h.brace)return;let f=l[0]*c.n[0]+l[1]*c.n[1];if(Math.abs(f)<1e-6)return;let m=((c.P0[0]-o.a[0])*c.n[0]+(c.P0[1]-o.a[1])*c.n[1])/f;if(m<-.01||m>1.01)return;let x=[o.a[0]+l[0]*m,o.a[1]+l[1]*m,o.a[2]+l[2]*m],g=ui(zi(x,c.P0),c.u)/(c.c||1);g<h.box[0]-30||g>h.box[2]+30||t.push(Object.assign(s([c.u[0],c.u[1],0],x),{key:`zv:${a}:${d}`,kd:"zv",k:d,tm:c.tm,bk:u,w2:c.w2,hB:Math.min(o.w,o.h),hw:Math.max(o.w,o.h)/2,bd:Yf(l)}))})}),Ih.set(n,t),t}var rs=n=>n.kd==="ul"?`ul|${n.tm}|${n.end?"e":"m"}|${n.he}`:n.kd==="vv"?`vv|${n.tm}|${n.host}`:`zv|${n.tm}|${n.bk}`,jr={polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4},Dh={zinc:()=>new Ie(Object.assign({color:12831697,metalness:.65,roughness:.35},jr)),steel:()=>new Ie(Object.assign({color:7305343,metalness:.6,roughness:.4},jr)),nail:()=>new Ie(Object.assign({color:10134441,metalness:.5,roughness:.45},jr)),hl:()=>new Ie(Object.assign({color:15233804,metalness:.3,roughness:.45,emissive:4200448},jr)),bad:()=>new Ie(Object.assign({color:12986408,metalness:.2,roughness:.5},jr))};function qf(n,t){let e={},i={};(n.list||[]).forEach(l=>{if(l.pr){l.sub||(i[l.pr]=(i[l.pr]||0)+1,(l.acc||[]).forEach(u=>{i[u.pr]=(i[u.pr]||0)+(u.n||1)}));return}e[l.t]=(e[l.t]||0)+(l.n||1)});let s=Object.entries(e).map(([l,u])=>({t:l,n:u,ty:t.ty[l]})).sort((l,u)=>l.t.localeCompare(u.t,"sk",{numeric:!0})),r={};s.forEach(l=>(l.ty?l.ty.it:[]).forEach(u=>{let c=t.pr[u.pr];c&&(r[u.pr]=r[u.pr]||{p:c,n:0},r[u.pr].n+=u.n*l.n)})),Object.entries(i).forEach(([l,u])=>{let c=t.pr[l];c&&(r[l]=r[l]||{p:c,n:0},r[l].n+=u)});let o=Object.values(r).sort((l,u)=>l.p.g.localeCompare(u.p.g)||l.p.sk.localeCompare(u.p.sk,"sk",{numeric:!0})),a=o.filter(l=>/konvex/i.test(l.p.sk)).reduce((l,u)=>l+u.n,0);return{mont:s,loose:Object.entries(i).map(([l,u])=>({p:t.pr[l],id:l,n:u})).filter(l=>l.p),rows:o,plyn:a?Math.ceil(a/1250):0,konv:a}}function Jf(n,t,e,i){if(i&&i.holes&&Math.abs((i.a||t)-t)<.5)return i.holes.map(l=>l.slice());let s=[],r=n>=80?13:11,o=Math.round(t*.6);s.push([0,o,r]);let a=n>=60?[n/2-9,n/2-21]:[n/2-8];for(let l=14;l<=t-8;l+=12)a.forEach(u=>[-1,1].forEach(c=>{let d=c*u;Math.hypot(d,l-o)>r/2+6&&s.push([d,l,5])}));return s}var y_=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],Da=n=>{let t=Math.hypot(...n)||1;return n.map(e=>e/t)},Lh=(n,t)=>n[0]*t[0]+n[1]*t[1]+n[2]*t[2],Qf=new Set(["pod","mat","plat","chem"]),La=new Set(["tht","skr","klin","kotva","tyc","hmoz"]);function Oh(n,t={},e=null){let i=[],s=n.k,r=n.d||6,o=n.l||100,a=(d,h,f,m=12)=>{let x=new Ir(d,d,Math.max(.3,f-h),m);return x.rotateX(Math.PI/2),x.translate(0,0,(h+f)/2),x},l=(d,h,f,m,x,g)=>{let p=new on(Math.max(.3,h-d),Math.max(.3,m-f),Math.max(.3,g-x));return p.translate((d+h)/2,(f+m)/2,(x+g)/2),p},u=0,c=(t.acc||[]).map(d=>({a:d,p:e&&e.pr[d.pr]})).filter(d=>d.p);if(La.has(s))if(c.forEach(({a:d,p:h})=>{for(let f=0;f<Math.max(1,Math.min(4,d.n||1));f++)if(h.k==="plat"){let m=h.w||100,x=h.h||m,g=h.t||8;i.push({g:l(-m/2,m/2,-x/2,x/2,u-g,u),m:"steel"}),u-=g}else if(h.k==="pod"){let m=Math.max(2,(h.d||r)*.25);i.push({g:a((h.w||r*3)/2,u-m,u,18),m:"zinc"}),u-=m}else if(h.k==="mat"){let m=(h.d||r)*.8;i.push({g:a((h.d||r)*.92,u-m,u,6),m:"steel"}),u-=m}}),s==="tht")i.push({g:a(r/2,0,o-1),m:"steel"}),i.push({g:a(r*.35,o-1,o,6),m:"steel"}),i.push({g:a(r*1.25,u-2.2,u,18),m:"steel"});else if(s==="klin")i.push({g:a(r/2,0,o),m:"steel"}),i.push({g:a(r*1.15,u-1.2,u,12),m:"steel"});else if(s==="skr")i.push({g:a(r/2,u,o),m:"steel"}),i.push({g:a(r*.95,u-r*.65,u,6),m:"steel"});else{let d=s==="tyc"?Math.min(o,400):o,h=s==="hmoz"?0:r*.6;i.push({g:a(r/2,u-h,d),m:"steel"}),s==="kotva"&&!c.some(f=>f.p.k==="mat")&&i.push({g:a(r*.92,u-r*.8,u,6),m:"steel"})}else if(s==="uhol"||s==="spojka"){let d=n.a||70,h=n.b||70,f=n.w||55,m=n.t||2;i.push({g:l(-f/2,f/2,0,d,-m,0),m:"zinc"}),i.push({g:l(-f/2,f/2,0,m,-h,0),m:"zinc"});let x=t.kl!=null?t.kl:4,g=e&&Object.values(e.pr).find(p=>p.k==="klin")||{d:4,l:40};if(x>0){let p=Jf(f,d,15,s==="uhol"&&Math.abs(d-70)<1?{a:70,holes:[[-15,64,5],[15,64,5],[-20,46,5],[20,46,5],[-10,37.5,5],[10,37.5,5],[-20,28,5],[20,28,5],[-20,10,5],[20,10,5]]}:null).filter(v=>v[2]<=6),_=(v,y)=>v.slice().sort((S,T)=>S[1]-T[1]).filter((S,T,k)=>T%Math.max(1,Math.floor(k.length/y))===0).slice(0,y);_(p,x).forEach(([v,y])=>{i.push({g:a(g.d/2,0,g.l,8).translate(v,y,0),m:"nail"}),i.push({g:a(g.d*1.1,-m-1,-m,8).translate(v,y,0),m:"nail"})}),_(p,x).forEach(([v,y])=>{let S=a(g.d/2,0,g.l,8);S.rotateX(Math.PI/2),S.translate(v,-.01,-Math.min(h-6,y)),i.push({g:S,m:"nail"})})}}else if(s==="pas"){let d=n.w||40,h=n.t||2;i.push({g:l(-d/2,d/2,0,t.len||o,-h,0),m:"zinc"})}else if(s==="strm"){let d=n.w||50,h=n.h||135,f=n.t||2;i.push({g:l(-d/2-f,-d/2,0,h,-60,0),m:"zinc"}),i.push({g:l(d/2,d/2+f,0,h,-60,0),m:"zinc"}),i.push({g:l(-d/2-f,d/2+f,-f,0,-60,0),m:"zinc"})}else if(s==="patka"){let d=n.w||140,h=n.t||4;i.push({g:l(-d/2,d/2,-d/2,d/2,-h,0),m:"steel"}),i.push({g:a(10,0,n.h||150,12),m:"steel"})}else if(s==="plat"){let d=n.w||100,h=n.h||d,f=n.t||8;i.push({g:l(-d/2,d/2,-h/2,h/2,-f,0),m:"steel"})}else i.push({g:l(-5,5,-5,5,-5,0),m:"zinc"});return i}function Nh(n,t,e,i){e=Da(e),i=Da(i);let s=y_(i,e),r=new ie().makeBasis(new it(...s),new it(...i),new it(...e));r.setPosition(t[0],t[1],t[2]);let o=new ie().makeScale(.001,.001,.001).multiply(r);return n.forEach(a=>a.g.applyMatrix4(o)),n}var tp=(n,t,e)=>n==="h+"?t.hw||0:n==="h-"?-(t.hw||0):n==="w+"?t.w2||22.5:n==="w-"?-(t.w2||22.5):n==="b"?t.hB||120:n==="m"?t.mid!=null?t.mid:(t.w2||22.5)+150:0;function Uh(n,t){let e=[0,1,2].map(s=>tp((n.rf||[])[s],t,s)+(n.p[s]||0)),i=s=>[0,1,2].map(r=>t.at[r]*(s===e?1:0)+t.X[r]*s[0]+t.Y[r]*s[1]+t.Z[r]*s[2]);return{P:[0,1,2].map(s=>t.at[s]+t.X[s]*e[0]+t.Y[s]*e[1]+t.Z[s]*e[2]),D:i(n.d),R:i(n.r),p:e}}function ep(n,t,e,i,s){let r=[n[0]-i.at[0],n[1]-i.at[1],n[2]-i.at[2]],o=d=>[Lh(d,i.X),Lh(d,i.Y),Lh(d,i.Z)],a=o(r),l=[0,0,0];i.hw&&Math.abs(Math.abs(a[0])-i.hw)<4&&(l[0]=a[0]>0?"h+":"h-"),Math.abs(Math.abs(a[1])-(i.w2||22.5))<4&&(l[1]=a[1]>0?"w+":"w-"),i.mid!=null&&Math.abs(a[1]-i.mid)<4&&(l[1]="m"),i.hB&&Math.abs(a[2]-i.hB)<4&&(l[2]="b");let u=a.map((d,h)=>Math.round((d-tp(l[h],i,h))*10)/10),c=d=>d.map(h=>Math.round(h*1e5)/1e5);return Object.assign({p:u,rf:l.some(Boolean)?l:void 0,d:c(Da(o(t))),r:c(Da(o(e)))},s||{})}function v_(n,t,e){let i=(n.it||[]).map(h=>({q:h,p:t.pr[h.pr]})).filter(h=>h.p),s=[],r=i.filter(h=>La.has(h.p.k)&&!(h.p.k==="klin"&&h.q.n>4)),o=i.filter(h=>h.p.k==="uhol"||h.p.k==="spojka"),a=i.filter(h=>h.p.k==="pod"||h.p.k==="mat"||h.p.k==="plat"),l=r.filter(h=>["kotva","tyc","skr"].includes(h.p.k)).reduce((h,f)=>h+f.q.n,0)||1,u=i.filter(h=>h.p.k==="klin"&&h.q.n>4).reduce((h,f)=>h+f.q.n,0),c=o.reduce((h,f)=>h+f.q.n,0);r.forEach(({q:h,p:f})=>{let m=Math.min(40,h.n),x=["kotva","tyc","skr"].includes(f.k)?a.map(g=>({pr:g.q.pr,n:Math.max(1,Math.round(g.q.n/l))})):void 0;for(let g=0;g<m;g++){if(e==="ul"&&["kotva","tyc","hmoz"].includes(f.k)){s.push({pr:h.pr,p:[(g-(m-1)/2)*60,0,0],rf:[0,"m",0],d:[0,0,-1],r:[1,0,0],acc:x});continue}let p=Math.max(25,(f.d||6)*5),_=m>2?Math.ceil(m/2):m,v=m>2?Math.floor(g/2):g,y=(v-(_-1)/2)*p,S=m>2?g%2?-10:10:0;e==="zv"?s.push({pr:h.pr,p:[y,0,0],rf:[0,"w-",0],d:[0,1,0],r:[0,0,1],acc:x,zvb:1}):e==="vv"?s.push({pr:h.pr,p:[0,S,40+y*0],rf:["h+",0,0],d:[-1,0,0],r:[0,0,1],acc:x}):s.push({pr:h.pr,p:[y,S,0],rf:[0,0,"b"],d:[0,0,-1],r:[1,0,0],acc:x})}});let d=0;return o.forEach(({q:h,p:f})=>{for(let m=0;m<h.n;m++){let x=d++%2?-1:1,g=Math.floor(m/2),p=f.w||55,_=(g-(Math.ceil(h.n/2)-1)/2)*(p+30)+(x<0?10:0),v=c?Math.round(u/c/2):4;e==="vv"?s.push({pr:h.pr,p:[0,0,20],rf:[0,x>0?"w+":"w-",0],d:[0,-x,0],r:[-1,0,0],kl:v}):s.push({pr:h.pr,p:[_,0,0],rf:[0,x>0?"w+":"w-",0],d:[0,-x,0],r:[0,0,1],kl:v})}}),i.filter(h=>h.p.k==="pas").forEach(({q:h,p:f})=>{for(let m=0;m<h.n;m++){let x=m%2?-1:1,g=Math.floor(m/2)*60,p=x>0?"w+":"w-",_=120,v=Math.max(40,(f.l||300)-_);s.push({pr:h.pr,p:[g,0,0],rf:[0,p,"b"],d:[0,-x,0],r:[0,0,-1],len:_}),s.push({pr:h.pr,p:[g,0,0],rf:[0,p,0],d:[0,0,-1],r:[0,x,0],len:v,sub:1})}}),i.filter(h=>h.p.k==="strm").forEach(({q:h})=>{for(let f=0;f<h.n;f++)s.push({pr:h.pr,p:[0,0,0],d:[1,0,0],r:[0,0,1]})}),i.filter(h=>h.p.k==="patka").forEach(({q:h})=>{for(let f=0;f<h.n;f++)s.push({pr:h.pr,p:[f*200,0,0],d:[0,0,-1],r:[1,0,0]})}),s}var Fh=(n,t,e)=>n.pc&&n.pc.length?n.pc:v_(n,t,e||n.kd);function Bh(n,t,e){let i=[];return Fh(n,e,t.kd).forEach(s=>{let r=e.pr[s.pr];if(!r)return;let{P:o,D:a,R:l}=Uh(s,t);s.zvb&&t.kd==="zv"&&(o=[o[0]-t.Y[0]*(t.hB||30),o[1]-t.Y[1]*(t.hB||30),o[2]-t.Y[2]*(t.hB||30)]),i.push(...Nh(Oh(r,s,e),o,a,l))}),i}var Ut=n=>String(n??"").replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Ii=(n,t=0)=>n==null||!isFinite(n)?"\u2013":(Math.round(n*10**t)/10**t).toLocaleString("sk-SK",{minimumFractionDigits:t,maximumFractionDigits:t}),ct={zk:"",SP:{v:1,list:[]},on:!1,T:null,P:null,sel:null,msel:[],tab:"ty",flt:"",err:"",xray:!1},Oa=0,Xh=null;function ap(n){Xh=n}var Wh=n=>"lnsvz_bk_"+n,__=n=>{try{return JSON.parse(localStorage.getItem(Wh(n))||"null")}catch{return null}},np=(n,t)=>{try{t?localStorage.setItem(Wh(n),JSON.stringify(t)):localStorage.removeItem(Wh(n))}catch{}};async function lp(n){Object.assign(ct,{zk:n,SP:{v:1,list:[]},sel:null,msel:[],err:"",rev:0,ok:!1,auto:!1}),Li.length=sr.length=0,Di=null;try{let t=await Xh({op:"sp_load",zk:n});t&&t.data&&Array.isArray(t.data.list)&&(ct.SP=t.data),ct.rev=t.rev||0,ct.ok=!0;let e=__(n);e&&e.rev===ct.rev&&Array.isArray(e.SP&&e.SP.list)&&JSON.stringify(e.SP)!==JSON.stringify(ct.SP)&&(ct.SP=e.SP,nr("Obnoven\xE9 neulo\u017Een\xE9 zmeny z tohto zariadenia"),di()),Di=JSON.stringify(ct.SP.list||[])}catch(t){ct.err="Spoje sa nepodarilo na\u010D\xEDta\u0165: "+t.message+" \u2013 \xFApravy sa neulo\u017Eia, k\xFDm sa na\u010D\xEDtanie nepodar\xED."}}var ip=0,Hh=!1,Di=null,Li=[],sr=[];function b_(){let n=JSON.stringify(ct.SP.list||[]);Di!=null&&Di!==n&&(Li.push(Di),Li.length>80&&Li.shift(),sr.length=0),Di=n}function cp(){if(!Li.length)return!1;sr.push(JSON.stringify(ct.SP.list));let n=Li.pop();return ct.SP.list=JSON.parse(n),Di=n,ct.sel=null,ct.msel=[],jh(),!0}function hp(){if(!sr.length)return!1;Li.push(JSON.stringify(ct.SP.list));let n=sr.pop();return ct.SP.list=JSON.parse(n),Di=n,ct.sel=null,ct.msel=[],jh(),!0}var M_=()=>({u:Li.length,r:sr.length});function nr(n,t){ct.st=n,ct.stBad=!!t;try{window.dispatchEvent(new CustomEvent("lnsvz-status",{detail:{t:n,bad:!!t}}))}catch{}}function di(){b_(),jh()}function jh(){if(!ct.ok){nr("Spoje sa nena\u010D\xEDtali \u2013 zmena sa neulo\u017E\xED",!0);return}np(ct.zk,{rev:ct.rev,SP:ct.SP,t:Date.now()}),nr("Uklad\xE1m\u2026"),clearTimeout(Oa),Oa=setTimeout(async function n(){if(Hh){Oa=setTimeout(n,300);return}let t=++ip,e=ct.zk;Hh=!0;try{let i=await Xh({op:"sp_save",zk:e,data:ct.SP,rev:ct.rev});if(e!==ct.zk)return;ct.rev=i.rev||ct.rev+1,t===ip&&(np(e,null),nr("Ulo\u017Een\xE9")),ct.err=""}catch(i){if(/zmenil|409/.test(i.message)){ct.ok=!1,ct.err=i.message,nr(i.message,!0);return}ct.err="Spoje sa zatia\u013E neulo\u017Eili ("+i.message+") \u2013 sk\xFA\u0161am znova, zmeny s\xFA z\xE1lohovan\xE9 v tomto zariaden\xED.",nr("Neulo\u017Een\xE9 \u2013 sk\xFA\u0161am znova",!0),Oa=setTimeout(n,5e3)}finally{Hh=!1}},400)}var ir=()=>"s"+Date.now().toString(36)+Math.random().toString(36).slice(2,6);var rr=(n,t=22)=>`<svg width="${t}" height="${t}" viewBox="-12 -12 24 24">${Ca(n,0,0,7.5)}</svg>`,Vh=(n,t)=>(n.it||[]).map(e=>e.n+"\xD7 "+((t.pr[e.pr]||{}).sk||e.pr)).join(" + "),an=(n,t)=>[n[0]+t[0],n[1]+t[1],n[2]+t[2]],fi=(n,t)=>[n[0]-t[0],n[1]-t[1],n[2]-t[2]],He=(n,t)=>[n[0]*t,n[1]*t,n[2]*t],We=(n,t)=>n[0]*t[0]+n[1]*t[1]+n[2]*t[2],Kr=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],Ln=n=>{let t=Math.hypot(...n)||1;return n.map(e=>e/t)},Yr=(n,t,e)=>{let i=Math.cos(e),s=Math.sin(e),r=Kr(t,n),o=We(t,n);return[0,1,2].map(a=>n[a]*i+r[a]*s+t[a]*o*(1-i))},sp=new WeakMap;function as(n,t){let e=sp.get(n);e||(e={},sp.set(n,e));let i=JSON.stringify(t);if(e[i]!==void 0)return e[i];let s=null;if(t.t==="m"){let r=n.sol[t.k],o=r&&r.members[t.mi];if(o){let a=o.V.map(m=>$e(r,m)),l,u;if(o.axis)l=$e(r,[o.axis[0],o.axis[1],0]),u=$e(r,[o.axis[2],o.axis[3],0]);else{let m=[0,1],x=0;a.forEach((g,p)=>a.forEach((_,v)=>{let y=Math.hypot(...fi(_,g));y>x&&(x=y,m=[p,v])})),l=a[m[0]],u=a[m[1]]}let c=r.lie?r.lie.N:[r.n[0],r.n[1],0],d=Ln(fi(u,l)),h=Ln(Kr(c,d)),f=Ln(Kr(d,h));s={O:l,U:d,V:h,N:f,Vw:a,nm:`${r.tm} \xB7 pr\xFAt ${o.label}`}}}else if(t.t==="p"){let r=za(n).find(o=>o.i===t.i);if(r){let o=Ln([r.B[0]-r.A[0],r.B[1]-r.A[1],0]),a=[0,0,1],l=Ln(Kr(a,o)),u=Math.hypot(r.B[0]-r.A[0],r.B[1]-r.A[1]),c=[r.A[0],r.A[1],r.top-(r.ph||45)];s={O:c,U:o,V:l,N:a,Vw:[[0,-r.hw,0],[u,r.hw,r.ph||45]].map(([d,h,f])=>an(an(an(c,He(o,d)),He(l,h)),He(a,f))),nm:"pom\xFArnica"}}}else if(t.t==="b"){let r=(n.pmr.layout.braces||[])[t.i];if(r){let o=Aa(r,Js(n,r)),a=Math.hypot(...fi(r.b,r.a));s={O:r.a,U:o.X,V:o.H,N:o.T,Vw:[[0,-o.h/2,-o.t/2],[a,o.h/2,o.t/2]].map(([l,u,c])=>an(an(an(r.a,He(o.X,l)),He(o.H,u)),He(o.T,c))),nm:"zavetrenie"}}}if(s){let r=a=>{let l=fi(a,s.O);return[We(l,s.U),We(l,s.V),We(l,s.N)]},o=s.Vw.map(r);s.B=[0,1,2].map(a=>[Math.min(...o.map(l=>l[a])),Math.max(...o.map(l=>l[a]))]),s.loc=r,s.w=a=>an(an(an(s.O,He(s.U,a[0])),He(s.V,a[1])),He(s.N,a[2])),s.wd=a=>an(an(He(s.U,a[0]),He(s.V,a[1])),He(s.N,a[2]))}return e[i]=s,s}var xe={U:0,V:1,N:2},qr={U:["V","N"],V:["U","N"],N:["U","V"]},Gh=(n,t=1)=>{let e=[0,0,0];return e[xe[n]]=t,e},Na={U:"pozd\u013A\u017E",V:"naprie\u010D",N:"hr\xFAbka"};function Zr(n,t){let e=t.f[0],i=t.f[1]==="+"?1:-1,[s,r]=qr[e],o=Gh(e,i),a=Gh(s),l=Gh(r),u=i>0?n.B[xe[e]][1]:n.B[xe[e]][0],c=[0,0,0];c[xe[e]]=u-i*(t.e||0),c[xe[s]]=t.c1,c[xe[r]]=t.c2;let d=He(o,-1),h=t.rr?He(l,t.rr):l,f=(t.a1||0)*Math.PI/180,m=(t.a2||0)*Math.PI/180;return f&&(d=Yr(d,l,f),h=Yr(h,l,f)),m&&(d=Yr(d,a,-m),h=Yr(h,a,-m)),t.rot&&(h=Yr(h,d,t.rot*Math.PI/180)),{p:c,d:Ln(d),r:Ln(h),nOut:o,e1:a,e2:l,k1:s,k2:r}}function up(n,t){let e=as(n,t.el);if(!e)return null;let i=Zr(e,t);return{P:e.w(i.p),D:Ln(e.wd(i.d)),R:Ln(e.wd(i.r)),F:e,q:i}}function rp(n,t,e){let i=e.pr[t.pr],s=i&&up(n,t);return s?Nh(Oh(i,t,e),s.P,s.D,s.R):null}var $h=new Map;function dp(n){let{R:t,G:e,cam:i,dom:s,need:r}=n,o=Ia(t),a=Object.fromEntries(o.map(Z=>[Z.key,Z])),l=new dn;e.add(l);let u=new dn;e.add(u);let c=new dn;e.add(c);let d=[],h=[],f=new qi({visible:!1}),m=(Z,J)=>{let dt=$e(Z,J);return[dt[0]/1e3,dt[1]/1e3,dt[2]/1e3]};t.sol.forEach((Z,J)=>Z.members.forEach((dt,H)=>{let Y=wa(dt,Z,m,0),et=new _e(Y,f);et.userData.el={t:"m",k:J,mi:H},h.push(et)}));let x=(Z,J)=>{let dt=new on((Z.B[0][1]-Z.B[0][0])/1e3,(Z.B[1][1]-Z.B[1][0])/1e3,(Z.B[2][1]-Z.B[2][0])/1e3),H=Z.w([(Z.B[0][0]+Z.B[0][1])/2,(Z.B[1][0]+Z.B[1][1])/2,(Z.B[2][0]+Z.B[2][1])/2]),Y=new ie().makeBasis(new it(...Z.U),new it(...Z.V),new it(...Z.N));Y.setPosition(H[0]/1e3,H[1]/1e3,H[2]/1e3),dt.applyMatrix4(Y);let et=new _e(dt,f);et.userData.el=J,h.push(et)};za(t).forEach(Z=>{let J=as(t,{t:"p",i:Z.i});J&&x(J,{t:"p",i:Z.i})}),(t.pmr.layout.braces||[]).forEach((Z,J)=>{let dt=as(t,{t:"b",i:J});dt&&dt.B[0][1]-dt.B[0][0]>=100&&x(dt,{t:"b",i:J})}),h.forEach(Z=>Z.updateMatrixWorld(!0));let g=()=>$n(),p=Z=>Z.children.slice().forEach(J=>{if(Z.remove(J),J.isGroup){p(J);return}J.geometry&&J.geometry.dispose(),J.material&&J.material.dispose()}),_=Z=>ct.sel===Z||ct.msel.includes(Z),v=(Z,J,dt)=>{let H={};Z.forEach(Y=>(H[dt?"hl":Y.m]=H[dt?"hl":Y.m]||[]).push(Y.g)),Object.entries(H).forEach(([Y,et])=>{let P=Ci(et,!1);if(et.forEach(C=>C.dispose()),!P)return;let K=new _e(P,(Dh[Y]||Dh.zinc)());K.userData.spid=J,l.add(K),d.push(K)})},y=(Z,J)=>{let dt=(Z?Z.id:"?")+"|"+J+"|"+JSON.stringify(Z&&Z.sym||0);if($h.has(dt))return $h.get(dt);let H=document.createElement("canvas");H.width=H.height=96;let Y=new $s(H);Y.colorSpace=Xe,$h.set(dt,Y);let et=new Image;return et.onload=()=>{let P=H.getContext("2d");P.clearRect(0,0,96,96),P.fillStyle="rgba(255,255,255,.0)",P.drawImage(et,0,0,96,96),Y.needsUpdate=!0,r()},et.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="-12 -12 24 24"><circle r="10.5" fill="#fff" fill-opacity=".6"/>${Ca(Z,0,0,7.5,J||null)}</svg>`),Y},S=(Z,J,dt,H,Y)=>{let et=new Pr({map:y(Z,H?"#E8730C":""),depthTest:!1,transparent:!0,sizeAttenuation:!1}),P=new ia(et),K=(J.at[2]||0)+260+(Y||0)*140;P.position.set(J.at[0]/1e3,J.at[1]/1e3,K/1e3);let C=H?.046:.027;P.scale.set(C,C,1),P.renderOrder=10,P.userData.spid=dt,l.add(P),d.push(P)};function T(){p(l),d=[];let Z=g(),J={};ct.SP.list.forEach(dt=>{let H=_(dt.id);if(dt.pr){let C=rp(t,dt,Z);C&&v(C,dt.id,H);return}let Y=a[dt.key],et=Z.ty[dt.t];if(!Y||!et)return;let P=J[dt.key]=(J[dt.key]||0)+1;ct.hideG&&ct.hideG.includes(et.g)&&!H||((ct.real||H)&&v(Bh(et,Y,Z),dt.id,H),ct.real||S(et,Y,dt.id,H,P-1))}),r()}let k=document.createElement("div");k.className="vzk-sptip",k.style.display="none",s.parentNode.appendChild(k);let D=(Z,J)=>{if(!J||!Z){k.style.display="none";return}let dt=s.parentNode.getBoundingClientRect();k.innerHTML=J,k.style.display="",k.style.left=Z.clientX-dt.left+14+"px",k.style.top=Z.clientY-dt.top+12+"px"},w=Z=>{let J=s.getBoundingClientRect(),dt=new ns;return dt.setFromCamera(new Pt((Z.clientX-J.left)/J.width*2-1,-(Z.clientY-J.top)/J.height*2+1),i),dt};function M(Z,J,dt){let H=[],Y=xe[dt],et=J.B[Y];if(H.push([(et[0]+et[1])/2,"stred"],[et[0],"za\u010Diatok"],[et[1],"koniec"]),Z.t==="m"&&dt==="U"){let P=t.sol[Z.k],K=t.byMark[P.tm];(P.plates||K&&K.plates||[]).forEach(C=>{if(!C.at)return;let tt=J.loc($e(P,[C.at[0],C.at[1],0]))[0];tt>et[0]-5&&tt<et[1]+5&&H.push([tt,"uzol"])}),o.forEach(C=>{if(C.k!==Z.k)return;let tt=J.loc(C.at)[0];tt<et[0]-5||tt>et[1]+5||(H.push([tt,C.kd==="ul"?"os pom\xFArnice":C.kd==="zv"?"zavetrenie":"styk"]),C.kd==="ul"&&H.push([tt-C.hw,"l\xEDce pom\xFArnice"],[tt+C.hw,"l\xEDce pom\xFArnice"]))})}if(Z.t==="p"&&dt==="U"){let P=[];o.forEach(K=>{if(K.kd!=="ul"||!K.key.endsWith(":"+Z.i))return;let C=J.loc(K.at)[0];P.push(C),H.push([C,"os v\xE4zn\xEDka"],[C-K.w2,"l\xEDce v\xE4zn\xEDka"],[C+K.w2,"l\xEDce v\xE4zn\xEDka"])}),P.sort((K,C)=>K-C).forEach((K,C)=>{C&&K-P[C-1]>100&&H.push([(K+P[C-1])/2,"stred medzi v\xE4zn\xEDkmi"])})}return H}function O(Z){let J=w(Z),dt=J.intersectObjects(h,!1)[0];if(!dt)return null;let H=dt.object.userData.el,Y=as(t,H);if(!Y)return null;let et=[dt.point.x*1e3,dt.point.y*1e3,dt.point.z*1e3],P=dt.face?dt.face.normal.clone().transformDirection(dt.object.matrixWorld):new it(0,0,1),K=[P.x,P.y,P.z],C=[We(K,Y.U),We(K,Y.V),We(K,Y.N)],tt=[0,1,2].reduce((W,b)=>Math.abs(C[b])>Math.abs(C[W])?b:W,0),ht="UVN"[tt],Mt=ht+(C[tt]>0?"+":"-"),[vt,Tt]=qr[ht],Ct=Y.loc(et),G=g().pr[ct.P]||{},z=Math.max(1.5,dt.distance*1e3*.014),ft=Y.B[xe[vt]],bt=Y.B[xe[Tt]],At=[],kt=Math.round(Ct[xe[vt]]),Lt=Math.round(Ct[xe[Tt]]),Dt=1,Ot=null;M(H,Y,vt).forEach(([W,b])=>{let E=Math.abs(Ct[xe[vt]]-W);E<z&&(!Ot||E<Ot.d)&&(Ot={u:W,n:b,d:E})}),Ot&&(kt=Math.round(Ot.u*10)/10,At.push(Ot.n));let Yt=(bt[0]+bt[1])/2;return Math.abs(Ct[xe[Tt]]-Yt)<z&&(Lt=Math.round(Yt*10)/10,At.push("stred")),(G.k==="uhol"||G.k==="spojka"||G.k==="pas"||G.k==="strm")&&(Ct[xe[Tt]]-bt[0]<bt[1]-Ct[xe[Tt]]?(Lt=bt[0],Dt=1):(Lt=bt[1],Dt=-1),At.push("hrana")),{el:H,F:Y,f:Mt,c1:kt,c2:Lt,rr:Dt,k1:vt,k2:Tt,B1:ft,B2:bt,snap:At}}function R(Z){let J=g().pr[ct.P]||{};return`<b>${Ut(J.sk||"")}</b>${Z.snap.length?' \xB7 <span class="sn">'+Ut(Z.snap.join(", "))+"</span>":""}<br>${Ut(Z.F.nm)} \xB7 ${Na[Z.k1]} ${Ii(Z.c1-Z.B1[0])} / ${Ii(Z.B1[1]-Z.c1)} \xB7 ${Na[Z.k2]} ${Ii(Z.c2-Z.B2[0])} / ${Ii(Z.B2[1]-Z.c2)}`}function L(Z){if(p(u),!Z){r();return}let J={pr:ct.P,el:Z.el,f:Z.f,c1:Z.c1,c2:Z.c2,rr:Z.rr},dt=rp(t,J,g());if(!dt)return;let H=new Ie({color:15233804,transparent:!0,opacity:.8,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6});dt.forEach(vt=>u.add(new _e(vt.g,H)));let Y=Z.F,et=Zr(Y,J),P=Y.w(et.p),K=Ln(Y.wd(et.e1)),C=Ln(Y.wd(et.e2)),tt=Z.B1,ht=60,Mt=[an(P,He(C,-ht)),an(P,He(C,ht)),Y.w(Object.assign([...et.p],{[xe[et.k1]]:tt[0]})),Y.w(Object.assign([...et.p],{[xe[et.k1]]:tt[1]}))].map(vt=>new it(vt[0]/1e3,vt[1]/1e3,vt[2]/1e3));u.add(new Ri(new Ne().setFromPoints(Mt),new ai({color:15233804,depthTest:!1,transparent:!0,opacity:.7}))),r()}function X(Z){let J=g().ty[ct.T],dt=w(Z),H=dt.intersectObjects(h,!1)[0];if(!H)return null;let Y=[H.point.x*1e3,H.point.y*1e3,H.point.z*1e3],et=null;return o.forEach(P=>{if(J&&J.kd!=="*"&&J.kd!==P.kd)return;let K=Math.hypot(...fi(Y,an(P.at,He(P.Z,(P.hB||100)/2))));K<700&&(!et||K<et.d)&&(et={c:P,d:K})}),et&&et.c}function N(Z,J){if(p(c),p(u),!Z){r();return}let dt=g().ty[ct.T],H=J?o.filter(et=>rs(et)===rs(Z)):[Z],Y=new Ie({color:15233804,transparent:!0,opacity:.8,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6});H.slice(0,60).forEach(et=>Bh(dt,et,g()).forEach(P=>u.add(new _e(P.g,Y)))),r()}let A=null;function V(Z){if(ct.on){if(ct.P){A=O(Z),L(A),D(Z,A&&R(A)),s.style.cursor=A?"none":"crosshair";return}if(ct.T){let J=X(Z);A=J,N(J,Z.shiftKey),D(Z,J?`<b>${Ut(ct.T)}</b> \xB7 ${Ut(J.kd==="ul"?J.tm+" na pom\xFArnici":J.kd==="vv"?J.tm+" na "+J.host:"zavetrenie \xB7 "+J.tm)}${Z.shiftKey?" \xB7 v\u0161etky rovnak\xE9 ("+o.filter(dt=>rs(dt)===rs(J)).length+")":""}`:""),s.style.cursor=J?"copy":"crosshair";return}D(Z,"")}}function j(){D(null,""),p(u),p(c),r()}function Q(Z,J){(J?o.filter(H=>rs(H)===rs(Z)):[Z]).forEach(H=>{ct.SP.list.some(Y=>Y.key===H.key&&Y.t===ct.T)||ct.SP.list.push({id:ir(),t:ct.T,key:H.key})}),di(),T(),n.changed&&n.changed()}function rt(Z,J){if(ct.on&&ct.P){let H=O(Z);if(H){let Y=g().pr[ct.P]||{},et={id:ir(),pr:ct.P,el:H.el,f:H.f,c1:H.c1,c2:H.c2};if(H.rr!==1&&(et.rr=H.rr),Y.k==="uhol"||Y.k==="spojka"){let P=H.f[0]+(H.f[1]==="+"?"-":"+"),K=H.F;K.B[xe[H.f[0]]][1]-K.B[xe[H.f[0]]][0]<80&&ct.SP.list.some(tt=>tt.pr&&JSON.stringify(tt.el)===JSON.stringify(H.el)&&tt.f===P&&Math.abs(tt.c1-et.c1)<12)&&(et.c1+=10)}ct.SP.list.push(et),ct.sel=et.id,ct.msel=[],di(),T(),n.changed&&n.changed()}return!0}if(ct.on&&ct.T){let H=X(Z);return H&&Q(H,Z.shiftKey),!0}let dt=J.intersectObjects(d,!1)[0];if(dt){let H=dt.object.userData.spid,Y=ct.SP.list.find(et=>et.id===H);if(Z.shiftKey&&Y&&Y.pr){let et=new Set(ct.msel);ct.sel&&(ct.SP.list.find(P=>P.id===ct.sel)||{}).pr&&et.add(ct.sel),et.has(H)?et.delete(H):et.add(H),ct.msel=[...et],ct.sel=null}else ct.sel=H,ct.msel=[];return ct.on=!0,T(),n.changed&&n.changed(),!0}return(ct.sel||ct.msel.length)&&(ct.sel=null,ct.msel=[],T(),n.changed&&n.changed()),!!ct.on}function ot(Z){if((Z.ctrlKey||Z.metaKey)&&(Z.key==="z"||Z.key==="Z"||Z.key==="y"))return(Z.key==="y"||Z.shiftKey?hp():cp())&&(T(),n.changed&&n.changed()),!0;if(Z.key==="Escape")return ct.P||ct.T?(ct.P=ct.T=null,j(),s.style.cursor="",n.changed&&n.changed(),!0):ct.sel||ct.msel.length?(ct.sel=null,ct.msel=[],T(),n.changed&&n.changed(),!0):!1;if((Z.key==="Delete"||Z.key==="Backspace")&&(ct.sel||ct.msel.length)){let dt=new Set([ct.sel,...ct.msel]);return ct.SP.list=ct.SP.list.filter(H=>!dt.has(H.id)),ct.sel=null,ct.msel=[],di(),T(),n.changed&&n.changed(),!0}let J=ct.sel&&ct.SP.list.find(dt=>dt.id===ct.sel);if(!J)return!1;if(J.pr&&/^Arrow/.test(Z.key)){let dt=Z.shiftKey?10:1;return Z.key==="ArrowLeft"&&(J.c1-=dt),Z.key==="ArrowRight"&&(J.c1+=dt),Z.key==="ArrowUp"&&(J.c2+=dt),Z.key==="ArrowDown"&&(J.c2-=dt),di(),T(),n.changed&&n.changed(),!0}return!1}function nt(Z,J,dt,H){let Y=new it((Z[0]-J[0]*4)/1e3,(Z[1]-J[1]*4)/1e3,(Z[2]-J[2]*4)/1e3),P=new ns(Y,new it(...J).normalize(),0,.03).intersectObjects(h,!1)[0];if(!P)return null;let K=P.object.userData.el,C=as(t,K);if(!C)return null;let tt=P.face.normal.clone().transformDirection(P.object.matrixWorld),ht=[We([tt.x,tt.y,tt.z],C.U),We([tt.x,tt.y,tt.z],C.V),We([tt.x,tt.y,tt.z],C.N)],Mt=[0,1,2].reduce((W,b)=>Math.abs(ht[b])>Math.abs(ht[W])?b:W,0),vt="UVN"[Mt],Tt=vt+(ht[Mt]>0?"+":"-"),[Ct,G]=qr[vt],z=C.loc(Z),ft=Object.assign({id:ir(),el:K,f:Tt,c1:Math.round(z[xe[Ct]]*10)/10,c2:Math.round(z[xe[G]]*10)/10},H),bt=[We(J,C.U),We(J,C.V),We(J,C.N)],At=[We(dt,C.U),We(dt,C.V),We(dt,C.N)],kt=1/0,Lt=[0,0];for(let W=-85;W<=85;W+=5)for(let b=-85;b<=85;b+=5){let E=Zr(C,Object.assign({},ft,{a1:W,a2:b})),I=Math.hypot(...fi(E.d,bt));I<kt&&(kt=I,Lt=[W,b])}for(let W=2.5;W>=.1;W/=2){let b=!0;for(;b;){b=!1;for(let[E,I]of[[W,0],[-W,0],[0,W],[0,-W]]){let U=[Lt[0]+E,Lt[1]+I],B=Zr(C,Object.assign({},ft,{a1:U[0],a2:U[1]})),ut=Math.hypot(...fi(B.d,bt));ut<kt-1e-9&&(kt=ut,Lt=U,b=!0)}}}Math.abs(Lt[0])>.05&&(ft.a1=Math.round(Lt[0]*10)/10),Math.abs(Lt[1])>.05&&(ft.a2=Math.round(Lt[1]*10)/10);let Dt=Zr(C,ft),Ot=Kr(Dt.r,At),Yt=Math.atan2(We(Ot,Dt.d),We(Dt.r,At))*180/Math.PI;return Math.abs(Yt)>.5&&(ft.rot=Math.round(Yt*10)/10),ft}function yt(Z){let J=ct.SP.list.find(P=>P.id===Z),dt=g(),H=J&&dt.ty[J.t],Y=J&&a[J.key];if(!H||!Y)return 0;let et=[];return Fh(H,dt,Y.kd).forEach(P=>{let{P:K,D:C,R:tt}=Uh(P,Y);P.zvb&&Y.kd==="zv"&&(K=fi(K,He(Y.Y,Y.hB||30)));let ht={pr:P.pr,g:{t:J.t,key:J.key}};P.acc&&(ht.acc=P.acc),P.kl!=null&&(ht.kl=P.kl),P.len&&(ht.len=P.len),P.sub&&(ht.sub=1);let Mt=nt(K,C,tt,ht);Mt&&et.push(Mt)}),et.length?(ct.SP.list=ct.SP.list.filter(P=>P!==J).concat(et),ct.sel=null,ct.msel=et.map(P=>P.id),di(),T(),et.length):0}function st(Z){let J=g(),dt=ct.SP.list.filter(tt=>Z.includes(tt.id)&&tt.pr),H=dt.map(tt=>({s:tt,w:up(t,tt)})).filter(tt=>tt.w);if(!H.length)return null;let Y=He(H.reduce((tt,ht)=>an(tt,ht.w.P),[0,0,0]),1/H.length),et=null;if(o.forEach(tt=>{let ht=Math.hypot(...fi(Y,tt.at));(!et||ht<et.d)&&(et={c:tt,d:ht})}),!et||et.d>900)return null;let P=et.c,K=H.map(({s:tt,w:ht})=>ep(ht.P,ht.D,ht.R,P,Object.assign({pr:tt.pr},tt.acc?{acc:tt.acc}:{},tt.kl!=null?{kl:tt.kl}:{},tt.len?{len:tt.len}:{},tt.sub?{sub:1}:{}))),C={};return dt.forEach(tt=>{if(tt.sub)return;C[tt.pr]=(C[tt.pr]||0)+1,(tt.acc||[]).forEach(Mt=>{C[Mt.pr]=(C[Mt.pr]||0)+(Mt.n||1)});let ht=J.pr[tt.pr];if(ht&&(ht.k==="uhol"||ht.k==="spojka")){let Mt=tt.kl!=null?tt.kl:4,vt=Object.values(J.pr).find(Tt=>Tt.k==="klin");vt&&Mt&&(C[vt.id]=(C[vt.id]||0)+Mt*2)}}),{c:P,pc:K,it:Object.entries(C).map(([tt,ht])=>({pr:tt,n:ht})),grp:dt.find(tt=>tt.g)&&dt.find(tt=>tt.g).g}}function Et(Z,J){let dt=st(Z);if(!dt)return null;let H=Object.assign({id:J.id,g:J.g||J.id[0]||"I",kd:dt.c.kd,sk:J.sk||"",it:dt.it,pc:dt.pc});return Ph(H),ct.SP.list=ct.SP.list.filter(Y=>!Z.includes(Y.id)),ct.SP.list.push({id:ir(),t:H.id,key:dt.c.key}),ct.msel=[],ct.sel=null,di(),T(),H}return T(),{rebuild:T,move:V,leave:j,click:rt,key:ot,explode:yt,asType:st,commitType:Et,setTool:(Z,J)=>{ct.P=Z==="P"?J:null,ct.T=Z==="T"?J:null,ct.sel=null,ct.msel=[],j(),s.style.cursor=J?"crosshair":"",T()},C:o,byKey:a,R:t,dispose:()=>k.remove()}}var op=[["tht","THT skrutky"],["skr","Metrick\xE9 skrutky (svorn\xEDky)"],["klin","Klince"],["kotva","Kotvy"],["tyc","Z\xE1vitov\xE9 ty\u010De"],["hmoz","Hmo\u017Edinky"],["uhol","Uho\u013En\xEDky"],["spojka","Krokvov\xE9 spojky"],["pas","P\xE1sy"],["strm","Strmene a z\xE1vesy"],["patka","P\xE4tky"]],E_={ul:"na pom\xFArnici",vv:"v\xE4zn\xEDk na v\xE4zn\xEDku",zv:"zavetrenie","*":"kdeko\u013Evek"},fp=[["ul|e","V\xE4zn\xEDk na pom\xFArnici \u2013 ulo\u017Eenie na konci"],["ul|m","V\xE4zn\xEDk na pom\xFArnici \u2013 stredn\xE1 podpora"],["vv","V\xE4zn\xEDk na v\xE4zn\xEDku"],["zv","Zavetrenie na v\xE4zn\xEDku"]],Ua=n=>n.kd==="ul"?"ul|"+(n.end?"e":"m"):n.kd;function w_(n){let t=new Set(ct.SP.list.filter(i=>i.t&&i.key).map(i=>i.key)),e={};return n.C.forEach(i=>{if(!t.has(i.key)){let s=Ua(i);e[s]=(e[s]||0)+1}}),{miss:e,n:Object.values(e).reduce((i,s)=>i+s,0),all:n.C.length}}function S_(n,t){let e=Ch(),i={};return fp.forEach(([s])=>{let r=s.split("|")[0],o={};ct.SP.list.forEach(u=>{if(!u.t)return;let c=n.byKey[u.key];c&&Ua(c)===s&&(o[u.t]=(o[u.t]||0)+1)});let a=Object.entries(o).sort((u,c)=>c[1]-u[1])[0],l=er(t).find(u=>u.kd===r);i[s]=e[s]&&t.ty[e[s]]?e[s]:a?a[0]:l?l.id:""}),i}function T_(n,t,e){let i=ct.SP.list.length,s=0,r=0;return n.C.forEach(o=>{let a=t[Ua(o)];if(!a)return;let l=ct.SP.list.filter(u=>u.t&&u.key===o.key);l.length&&e!=="all"||(l.length?(ct.SP.list=ct.SP.list.filter(u=>!(u.t&&u.key===o.key)),r++):s++,ct.SP.list.push({id:ir(),t:a,key:o.key}))}),di(),{add:s,rep:r}}function pp(n,t,e,i={}){let s=n.querySelector(".vzk-sppal");if(s&&s.remove(),!ct.on)return null;let r=$n(),o=er(r),a=document.createElement("div");a.className="vzk-sppal";let l={};ct.SP.list.forEach(y=>{let S=y.t||y.pr;l[S]=(l[S]||0)+(y.n||1)});let u=new Set(t.C.map(y=>y.kd)),c=ct.sel&&ct.SP.list.find(y=>y.id===ct.sel),d=ct.flt.trim().toLowerCase(),h="";if(ct.msel.length){let y=t.asType(ct.msel),S=y&&y.grp,T=er(r),k=1;for(;r.ty["I"+String(k).padStart(2,"0")];)k++;let D=S?S.t:"I"+String(k).padStart(2,"0"),w=S&&r.ty[S.t];h=`<div class="selp"><div class="tt"><b>Vybrat\xE9 kusy: ${ct.msel.length}</b><span>${y?"miesto spoja: "+Ut(y.c.kd==="ul"?y.c.tm+" na pom\xFArnici":y.c.kd==="vv"?y.c.tm+" na "+y.c.host:"zavetrenie \xB7 "+y.c.tm):"kusy nie s\xFA pri mieste spoja"}</span></div>
      ${y?`<div class="g2"><label>K\xF3d typu<input data-nt="id" value="${Ut(D)}"></label><label>Skupina<select data-nt="g">${Xr.map(([M,O])=>`<option value="${M}"${(w?w.g:"I")===M?" selected":""}>${M} \u2013 ${Ut(O)}</option>`).join("")}</select></label></div>
      <label class="wl">Popis (na\u010Do je spoj)<input data-nt="sk" value="${Ut(w?w.sk:"")}"></label>
      <div class="rw"><button class="pri" data-sp="mktype">${S?"Ulo\u017Ei\u0165 do typu "+Ut(S.t):"Ulo\u017Ei\u0165 ako typ spoja"}</button><button data-sp="desel">Zru\u0161i\u0165 v\xFDber</button></div>
      <div class="nn">Shift + klik = prida\u0165 / odobra\u0165 kus. Typ sa ulo\u017E\xED do spolo\u010Dnej datab\xE1zy a kusy sa nahradia spojom.</div>`:""}</div>`}else if(c&&c.pr){let y=as(t.R,c.el),S=r.pr[c.pr]||{};if(y){let[T,k]=qr[c.f[0]],D=y.B[xe[T]],w=y.B[xe[k]],M=y.B[xe[c.f[0]]][1]-y.B[xe[c.f[0]]][0],O=(X,N,A)=>`<label>${N}<input data-spf="${X}" value="${Ii(A,Math.abs(A%1)>.05?1:0)}"></label>`,R=X=>Object.values(r.pr).filter(N=>N.k==="pod"||N.k==="mat"||N.k==="plat").filter(N=>N.k==="plat"||!S.d||N.d===S.d||N.id===X).map(N=>`<option value="${Ut(N.id)}"${N.id===X?" selected":""}>${Ut(N.sk)}</option>`).join(""),L=La.has(S.k)&&S.l?`<div class="nn">d\u013A\u017Eka ${S.l} mm \xB7 v dreve ${Ii(Math.min(S.l,M)-(c.e||0)>0?S.l-(c.e||0):0)} mm \xB7 hr\xFAbka prvku ${Ii(M)} mm${S.l>M?" (prech\xE1dza do \u010Fal\u0161ieho prvku "+Ii(S.l-M)+" mm)":""}</div>`:"";h=`<div class="selp"><div class="tt"><b>${Ut(S.sk||c.pr)}</b><span>${Ut(y.nm)}${c.g?" \xB7 z typu "+Ut(c.g.t):""}</span></div>
      <div class="g2">${O("o1",Na[T]+" od za\u010Diatku",c.c1-D[0])}${O("k1","od konca",D[1]-c.c1)}${O("o2",Na[k]+" od hrany",c.c2-w[0])}${O("k2","od druhej hrany",w[1]-c.c2)}
      ${O("a1","sklon pozd\u013A\u017E \xB0",c.a1||0)}${O("a2","sklon naprie\u010D \xB0",c.a2||0)}${O("rot","nato\u010Denie \xB0",c.rot||0)}${O("e","zapustenie mm",c.e||0)}</div>${L}
      ${["kotva","tyc","skr","hmoz","tht"].includes(S.k)?`<div class="acc"><div class="ah">Doplnky <button data-acc="add">\uFF0B doplnok</button></div>${(c.acc||[]).map((X,N)=>`<div class="ar"><select data-acci="${N}" data-k="pr">${R(X.pr)}</select><input data-acci="${N}" data-k="n" value="${X.n||1}" size="2">\xD7<button data-accdel="${N}">\u2715</button></div>`).join("")||'<div class="nn">podlo\u017Eka, matica, oce\u013Eov\xE1 plat\u0148a \u2013 pri hlave</div>'}</div>`:""}
      ${S.k==="uhol"||S.k==="spojka"?`<div class="g2">${O("kl","klince na rameno",c.kl!=null?c.kl:4)}</div>`:""}
      <div class="rw"><label>Prostriedok <select data-sp="pr">${op.flatMap(([X])=>Object.values(r.pr).filter(N=>N.k===X)).map(X=>`<option value="${Ut(X.id)}"${X.id===c.pr?" selected":""}>${Ut(X.sk)}</option>`).join("")}</select></label></div>
      <div class="rw"><button data-sp="dup" title="k\xF3pia o 30 mm \u010Falej">Kop\xEDrova\u0165</button><button data-sp="del" class="dg">Zmaza\u0165</button><span class="nn">\u0161\xEDpky 1 mm, Shift 10 mm \xB7 Shift + klik = viac kusov</span></div></div>`}}else if(c){let y=t.byKey[c.key],S=r.ty[c.t];h=`<div class="selp"><div class="tt"><b>Spoj ${Ut(c.t)}</b><span>${Ut(y?y.kd==="ul"?y.tm+" na pom\xFArnici":y.kd==="vv"?y.tm+" na "+y.host:"zavetrenie \xB7 "+y.tm:"miesto zaniklo")}${S?" \xB7 "+Ut(S.sk):""}</span></div>
      <div class="rw"><label>Typ <select data-sp="ty">${o.map(T=>`<option value="${Ut(T.id)}"${T.id===c.t?" selected":""}>${Ut(T.id)} ${Ut(T.sk)}</option>`).join("")}</select></label><label>\xD7 <input data-sp="n" value="${c.n||1}" size="2"></label></div>
      <div class="rw"><button data-sp="expl" title="rozlo\u017E\xED spoj na kusy \u2013 posu\u0148 ich, pridaj, uber a ulo\u017E sp\xE4\u0165 do typu">Upravi\u0165 kusy v 3D</button><button data-sp="del" class="dg">Zmaza\u0165</button></div></div>`}let f=()=>Xr.map(([y,S])=>{let T=o.filter(k=>k.g===y&&(!d||(k.id+" "+k.sk+" "+Vh(k,r)).toLowerCase().includes(d)));return T.length?`<div class="gn">${Ut(S)}</div><div class="rows">`+T.map(k=>{let D=k.kd!=="*"&&!u.has(k.kd);return`<button class="sr${ct.T===k.id?" on":""}${D?" off":""}" data-spt="${Ut(k.id)}" title="${Ut(Vh(k,r)+`
`+(Ra[k.kd]||""))}">${rr(k,26)}<b>${Ut(k.id)}</b><span>${Ut(Vh(k,r))}<small>${Ut(k.sk||"")}${k.sk?" \xB7 ":""}${Ut(E_[k.kd]||"")}</small></span>${l[k.id]?`<em>${l[k.id]}\xD7</em>`:""}</button>`}).join("")+"</div>":""}).join(""),m=()=>{let y=Object.values(r.pr).filter(S=>!Qf.has(S.k)&&(!d||S.sk.toLowerCase().includes(d)));return op.map(([S,T])=>{let k=y.filter(D=>D.k===S);return k.length?`<div class="gn">${Ut(T)}</div>`+k.map(D=>`<button class="ty${ct.P===D.id?" on":""}" data-spp="${Ut(D.id)}"><span>${Ut(D.sk)}</span>${l[D.id]?`<i>${l[D.id]}</i>`:""}</button>`).join(""):""}).join("")};a.innerHTML=`<div class="hd"><b>Spoje</b><span>${ct.SP.list.length}</span><label class="xr" title="Namiesto symbolov uk\xE1\u017Ee skuto\u010Dn\xE9 skrutky, uho\u013En\xEDky a kotvy pri v\u0161etk\xFDch spojoch"><input type="checkbox" data-sp="real"${ct.real?" checked":""}> 3D detail</label><label class="xr" title="prieh\u013Eadn\xE9 drevo \u2013 vidno h\u013Abku skrutiek a klincov"><input type="checkbox" data-sp="xray"${ct.xray?" checked":""}> prieh\u013Eadne</label><button data-sp="off" title="vypn\xFA\u0165 spoje">\u2715</button></div>
    ${(()=>{let y=w_(t),S=M_();return`<div class="aut"><div class="cov${y.n?" miss":""}">${y.n?`Bez spoja: <b>${y.n}</b> z ${y.all} miest`:`V\u0161etk\xFDch ${y.all} miest m\xE1 spoj`}</div>
      ${(()=>{let T={};ct.SP.list.forEach(w=>{let M=w.t&&r.ty[w.t];M&&(T[M.g]=(T[M.g]||0)+1)});let k=ct.hideG||[],D=Xr.filter(([w])=>T[w]);return D.length>1?`<div class="gch">${D.map(([w,M])=>`<button data-hg="${w}" class="${k.includes(w)?"off":""}" title="${Ut(M)} \u2013 zobrazi\u0165 / skry\u0165 v 3D">${rr({id:w+"01",g:w},16)}${T[w]}</button>`).join("")}</div>`:""})()}
      <div class="rw"><button data-sp="auto" class="${ct.auto?"on":"pri"}">Navrhn\xFA\u0165 spoje automaticky</button><button data-sp="undo" title="Krok sp\xE4\u0165 (Ctrl+Z)"${S.u?"":" disabled"}>\u21B6</button><button data-sp="redo" title="Krok dopredu (Ctrl+Y)"${S.r?"":" disabled"}>\u21B7</button></div>
      ${ct.auto?(()=>{let T=S_(t,r),k=er(r);return`<div class="autp">${fp.map(([D,w])=>{let M=D.split("|")[0],O=t.C.filter(R=>Ua(R)===D).length;return O?`<label>${Ut(w)} <i>${O} miest${y.miss[D]?" \xB7 "+y.miss[D]+" bez spoja":""}</i><select data-rule="${D}"><option value="">\u2014 ni\u010D \u2014</option>${k.filter(R=>R.kd===M||R.kd==="*").map(R=>`<option value="${Ut(R.id)}"${T[D]===R.id?" selected":""}>${Ut(R.id)} ${Ut(R.sk||"")}</option>`).join("")}</select></label>`:""}).join("")}
        <label class="ck"><input type="radio" name="am" value="empty" checked> doplni\u0165 len miesta bez spoja</label><label class="ck"><input type="radio" name="am" value="all"> nahradi\u0165 aj existuj\xFAce spoje</label>
        <div class="rw"><button class="pri" data-sp="autogo">Pou\u017Ei\u0165 na cel\xFA strechu</button><button data-sp="autox">Zavrie\u0165</button></div><div class="nn">V\xFDber sa zapam\xE4t\xE1 pre \u010Fal\u0161ie z\xE1kazky. V\xFDnimky potom uprav ru\u010Dne \u2013 krok sp\xE4\u0165 vr\xE1ti v\u0161etko naraz.</div></div>`})():""}</div>`})()}
    <div class="tb"><button data-sptab="ty" class="${ct.tab==="ty"?"on":""}">Typy spojov</button><button data-sptab="pr" class="${ct.tab==="pr"?"on":""}">Prostriedky</button></div>
    ${ct.P||ct.T?`<div class="hint">${ct.P?"Uk\xE1\u017E na plochu prvku \u2013 prichyt\xED sa na stred, uzol, os pom\xFArnice, konce. Klik = polo\u017Ei\u0165.":"Uk\xE1\u017E na prvok \u2013 uk\xE1\u017Ee sa spoj na najbli\u017E\u0161om mieste. Klik = polo\u017Ei\u0165, Shift = v\u0161etky rovnak\xE9."} Esc = koniec.</div>`:""}
    ${ct.msg?`<div class="hint err">${Ut(ct.msg)}</div>`:""}${h}
    <div class="lst"><input class="flt" data-sp="flt" placeholder="${ct.tab==="ty"?"h\u013Eada\u0165 typ (k\xF3d, popis, prostriedok)":"h\u013Eada\u0165 (napr. THT 8)"}" value="${Ut(ct.flt)}">${ct.tab==="ty"?f():m()}</div>
    <div class="ft"><button data-sp="db">Datab\xE1za spojov\u2026</button></div>`,n.appendChild(a),a.addEventListener("pointerdown",y=>y.stopPropagation()),a.addEventListener("keydown",y=>y.stopPropagation());let x=y=>a.querySelector(y),g=()=>{di(),t.rebuild(),e()};x('[data-sp="off"]').onclick=()=>{ct.on=!1,t.setTool(null),e()},a.querySelectorAll("[data-hg]").forEach(y=>y.onclick=()=>{let S=ct.hideG=ct.hideG||[],T=y.dataset.hg,k=S.indexOf(T);k>=0?S.splice(k,1):S.push(T),t.rebuild(),e()}),x('[data-sp="real"]').onchange=y=>{ct.real=y.target.checked,t.rebuild(),e()},x('[data-sp="auto"]').onclick=()=>{ct.auto=!ct.auto,e()};let p=x('[data-sp="undo"]'),_=x('[data-sp="redo"]');p.onclick=()=>{cp()&&(t.rebuild(),e())},_.onclick=()=>{hp()&&(t.rebuild(),e())},ct.auto&&(x('[data-sp="autox"]').onclick=()=>{ct.auto=!1,e()},x('[data-sp="autogo"]').onclick=()=>{let y={};a.querySelectorAll("[data-rule]").forEach(k=>{y[k.dataset.rule]=k.value});let S=(a.querySelector('input[name="am"]:checked')||{}).value||"empty";Vf(Object.assign(Ch(),y));let T=T_(t,y,S);ct.auto=!1,ct.msg="",t.rebuild(),e();try{window.dispatchEvent(new CustomEvent("lnsvz-status",{detail:{t:`Navrhnut\xE9: ${T.add} nov\xFDch spojov${T.rep?", "+T.rep+" nahraden\xFDch":""}`}}))}catch{}}),x('[data-sp="xray"]').onchange=y=>{ct.xray=y.target.checked,i.xray&&i.xray(ct.xray)},a.querySelectorAll("[data-sptab]").forEach(y=>y.onclick=()=>{ct.tab=y.dataset.sptab,ct.flt="",e()}),a.querySelectorAll("[data-spp]").forEach(y=>y.onclick=()=>{t.setTool("P",ct.P===y.dataset.spp?null:y.dataset.spp),e()}),a.querySelectorAll("[data-spt]").forEach(y=>y.onclick=()=>{t.setTool("T",ct.T===y.dataset.spt?null:y.dataset.spt),e()});let v=x('[data-sp="flt"]');if(v&&(v.oninput=()=>{ct.flt=v.value;let y=v.selectionStart;e();let S=n.querySelector('[data-sp="flt"]');S&&(S.focus(),S.setSelectionRange(y,y))}),x('[data-sp="db"]').onclick=()=>xp(()=>{t.rebuild(),e()}),ct.msel.length){let y=x('[data-sp="mktype"]');y&&(y.onclick=()=>{let T=(x('[data-nt="id"]').value||"").trim().toUpperCase();if(!T)return;t.commitType(ct.msel,{id:T,g:x('[data-nt="g"]').value,sk:x('[data-nt="sk"]').value.trim()})&&(ct.tab="ty"),e()});let S=x('[data-sp="desel"]');S&&(S.onclick=()=>{ct.msel=[],t.rebuild(),e()})}if(c){let y=x('[data-sp="del"]');if(y&&(y.onclick=()=>{ct.SP.list=ct.SP.list.filter(S=>S!==c),ct.sel=null,g()}),c.pr){let S=as(t.R,c.el),[T,k]=qr[c.f[0]],D=S.B[xe[T]],w=S.B[xe[k]],M=R=>+String(R).replace(",",".").replace(/\s/g,"");a.querySelectorAll("[data-spf]").forEach(R=>{R.onkeydown=L=>{L.key==="Enter"&&R.blur(),L.stopPropagation()},R.onchange=()=>{let L=M(R.value);if(!isFinite(L))return e();({o1:()=>{c.c1=D[0]+L},k1:()=>{c.c1=D[1]-L},o2:()=>{c.c2=w[0]+L},k2:()=>{c.c2=w[1]-L},a1:()=>{c.a1=L||void 0},a2:()=>{c.a2=L||void 0},rot:()=>{c.rot=L||void 0},e:()=>{c.e=L||void 0},kl:()=>{c.kl=Math.max(0,Math.round(L))}})[R.dataset.spf](),g()}}),x('[data-sp="pr"]').onchange=R=>{c.pr=R.target.value,g()},x('[data-sp="dup"]').onclick=()=>{let R=JSON.parse(JSON.stringify(c));R.id=ir(),R.c1+=30,ct.SP.list.push(R),ct.sel=R.id,g()};let O=x('[data-acc="add"]');O&&(O.onclick=()=>{let R=r.pr[c.pr]||{},L=Object.values(r.pr).find(X=>X.k==="pod"&&X.d===R.d)||Object.values(r.pr).find(X=>X.k==="pod");c.acc=(c.acc||[]).concat([{pr:L.id,n:1}]),g()}),a.querySelectorAll("[data-acci]").forEach(R=>{R.onkeydown=L=>L.stopPropagation(),R.onchange=()=>{let L=c.acc[+R.dataset.acci];L&&(R.dataset.k==="n"?L.n=Math.max(1,Math.min(4,Math.round(M(R.value)||1))):L.pr=R.value,g())}}),a.querySelectorAll("[data-accdel]").forEach(R=>R.onclick=()=>{c.acc.splice(+R.dataset.accdel,1),c.acc.length||delete c.acc,g()})}else x('[data-sp="ty"]').onchange=S=>{c.t=S.target.value,g()},x('[data-sp="n"]').onchange=S=>{let T=Math.max(1,Math.round(+String(S.target.value).replace(",",".")||1));c.n=T>1?T:void 0,g()},x('[data-sp="expl"]').onclick=()=>{let S=t.explode(c.id);ct.msg=S?"":"Kusy tohto spoja sa nepodarilo priradi\u0165 k ploch\xE1m prvkov.",e()}}return a}function mp(n,t){let e=Ia(n),i=Object.fromEntries(e.map(l=>[l.key,l])),s=$n(),r=[],o={},a={};return ct.SP.list.forEach(l=>{if(l.pr)return;let u=i[l.key],c=s.ty[l.t];if(!u||!c)return;let d=Math.round(u.at[0]/50)+","+Math.round(u.at[1]/50),h=a[d]=(a[d]||0)+1,f=t*.32,m=(h-1)*f*2.6,x=[u.at[0]-u.X[0]*(f*1.6+m),u.at[1]-u.X[1]*(f*1.6+m)];r.push(`<g class="sps" data-spid="${Ut(l.id)}">${Ca(c,x[0],-x[1],f,ct.sel===l.id?"#E8730C":null)}<text x="${(x[0]+f*1.2).toFixed(1)}" y="${(-x[1]-f*1.1).toFixed(1)}" font-size="${(t*.42).toFixed(0)}" fill="${Qs(c).col}" stroke="#fff" stroke-width="${(t*.1).toFixed(0)}" paint-order="stroke">${Ut(l.t)}${l.n>1?" \xD7"+l.n:""}</text></g>`),o[l.t]=(o[l.t]||0)+(l.n||1)}),{svg:r.join(""),used:o}}function gp(n){let t=$n(),e=Object.keys(n).sort((i,s)=>i.localeCompare(s,"sk",{numeric:!0}));return e.length?`<div class="vzk-leg"><b>Spoje</b>${e.map(i=>{let s=t.ty[i];return`<div>${rr(s,18)}<b>${Ut(i)}</b> ${n[i]}\xD7<span>${Ut(s?s.it.map(r=>r.n+"\xD7 "+((t.pr[r.pr]||{}).sk||r.pr)).join(" + "):"")}</span></div>`}).join("")}</div>`:""}function Yh(n,t,e){let i=$n(),s=qf(ct.SP,i),r=Ia(t),o=new Set(r.map(c=>c.key)),a=ct.SP.list.filter(c=>!c.pr&&!o.has(c.key)).length,l=Object.fromEntries(Pa);n.innerHTML=`<div class="vzk-chk vzk-spv">${ct.SP.list.length?"":"<p>Zatia\u013E \u017Eiadne spoje. V <b>3D</b> zapni tla\u010Didlo <b>Spoje</b>, vyber prostriedok alebo typ spoja a klikni na prvok.</p>"}
    ${a?`<p class="err">${a} spojov stratilo miesto (strecha sa zmenila) \u2013 v 3D sa nezobrazia, vo v\xFDpise ost\xE1vaj\xFA.</p>`:""}
    <h3>V\xFDpis kovania a spojovacieho materi\xE1lu \u2013 mont\xE1\u017E</h3>
    <table class="vzk-tab"><thead><tr><th>Detail</th><th>Symbol</th><th class="r">Po\u010Det</th><th>Rozpis prostriedkov na 1 symbol</th></tr></thead><tbody>${s.mont.map(c=>`<tr><td><b>${Ut(c.t)}</b></td><td>${rr(c.ty,24)}</td><td class="r">${c.n}</td><td>${Ut(c.ty?c.ty.it.map(d=>d.n+"\xD7 "+((i.pr[d.pr]||{}).sk||d.pr)).join(" + "):"typ ch\xFDba v datab\xE1ze")}</td></tr>`).join("")||'<tr><td colspan="4">\u2013</td></tr>'}</tbody></table>
    ${s.loose.length?`<h3>Jednotlivo polo\u017Een\xE9 prostriedky</h3><table class="vzk-tab"><thead><tr><th>Polo\u017Eka</th><th class="r">Po\u010Det</th></tr></thead><tbody>${s.loose.map(c=>`<tr><td>${Ut(c.p.sk)}</td><td class="r">${c.n}</td></tr>`).join("")}</tbody></table>`:""}
    <h3>V\xFDpis kovania a spojovacieho materi\xE1lu \u2013 sklad</h3>
    <table class="vzk-tab"><thead><tr><th>Skupina</th><th>Polo\u017Eka</th><th>Polo\u017Eka (HU)</th><th class="r">Po\u010Det</th></tr></thead><tbody>${s.rows.map(c=>`<tr><td>${Ut(l[c.p.g]||c.p.g)}</td><td>${Ut(c.p.sk)}</td><td>${Ut(c.p.hu||"")}</td><td class="r">${c.n}</td></tr>`).join("")||'<tr><td colspan="4">\u2013</td></tr>'}
      ${s.plyn?`<tr><td>Doplnky</td><td>Plyn (n\xE1pl\u0148 na ${s.konv} konvexov, 1 n\xE1pl\u0148 / 1250 ks)</td><td>G\xE1z</td><td class="r">${s.plyn}</td></tr>`:""}</tbody></table>
    <p class="vzk-note"><button data-sp="db">Datab\xE1za spojov\u2026</button> \xB7 ${e?'<button data-sp="3d">Klada\u0165 spoje v 3D</button>':""}</p></div>`,n.querySelector('[data-sp="db"]').onclick=()=>xp(()=>Yh(n,t,e));let u=n.querySelector('[data-sp="3d"]');u&&(u.onclick=e)}var os="ty",he=null;function xp(n){let t=document.getElementById("vzk-spdb");t&&t.remove(),t=document.createElement("div"),t.id="vzk-spdb",t.className="vzk-ov",document.body.appendChild(t);let e=()=>{t.remove(),he=null,n&&n()},i=()=>{let o=$n(),a=er(o),l=Object.values(o.pr).sort((d,h)=>d.g.localeCompare(h.g)||d.sk.localeCompare(h.sk,"sk",{numeric:!0})),u=d=>l.map(h=>`<option value="${Ut(h.id)}"${h.id===d?" selected":""}>${Ut(h.sk)}</option>`).join(""),c=`<div class="vzk-dlg"><div class="hd"><b>Datab\xE1za spojov</b><span>spolo\u010Dn\xE1 pre v\u0161etky z\xE1kazky (\u0161abl\xF3na kancel\xE1rie)</span><button data-db="x">\u2715</button></div>
      <div class="tabs"><button data-dbt="ty" class="${os==="ty"?"on":""}">Typy spojov (${a.length})</button><button data-dbt="pr" class="${os==="pr"?"on":""}">Prostriedky (${l.length})</button></div><div class="bd">`;if(os==="ty")if(he){let d=he;c+=`<div class="ed"><div class="row"><label>K\xF3d <input data-e="id" value="${Ut(d.id)}" size="6"${d._old?" disabled":""}></label><label>Skupina <select data-e="g">${Xr.map(([h,f])=>`<option value="${h}"${d.g===h?" selected":""}>${h} \u2013 ${Ut(f)}</option>`).join("")}</select></label>
          <label>Kladie sa <select data-e="kd">${Object.entries(Ra).map(([h,f])=>`<option value="${h}"${d.kd===h?" selected":""}>${Ut(f)}</option>`).join("")}</select></label><label>Symbol \u2013 tvar <select data-sy="shape">${Ff.map(([h,f])=>`<option value="${h}"${Qs(d).shape===h?" selected":""}>${Ut(f)}</option>`).join("")}</select></label><label>v\xFDpl\u0148 <select data-sy="fill">${Bf.map(([h,f])=>`<option value="${h}"${Qs(d).fill===h?" selected":""}>${Ut(f)}</option>`).join("")}</select></label><label>zna\u010Dka <select data-sy="mark">${Hf.map(([h,f])=>`<option value="${h}"${Qs(d).mark===h?" selected":""}>${Ut(f)}</option>`).join("")}</select></label><span class="symprev">${rr(d,34)}</span>
          <label class="w">Popis <input data-e="sk" value="${Ut(d.sk||"")}"></label></div>
          <table class="vzk-tab"><thead><tr><th class="r">Po\u010Det na 1 symbol</th><th>Prostriedok</th><th></th></tr></thead><tbody>${d.it.map((h,f)=>`<tr><td class="r"><input data-ei="${f}" data-k="n" value="${h.n}" size="3"></td><td><select data-ei="${f}" data-k="pr">${u(h.pr)}</select></td><td><button data-eidel="${f}">\u2715</button></td></tr>`).join("")}</tbody></table>
          <div class="row"><button data-e="add">\uFF0B prostriedok</button></div>
          <p class="nn">Presn\xE9 kladenie ka\u017Ed\xE9ho kusu v 3D (editor detailu) pribudne v \u010Fal\u0161om kroku \u2013 zatia\u013E program kusy rozlo\u017E\xED s\xE1m pod\u013Ea skupiny a miesta spoja.</p>
          <div class="row"><button class="pri" data-e="save">Ulo\u017Ei\u0165</button><button data-e="cancel">Zru\u0161i\u0165</button>${d._old&&jf(d.id)&&o.ty[d.id].own?'<button data-e="reset">P\xF4vodn\xE9 z katal\xF3gu</button>':""}${d._old?'<button data-e="del" class="dg">Zmaza\u0165 typ</button>':""}</div></div>`}else c+='<div class="row"><button class="pri" data-db="newty">\uFF0B Nov\xFD typ spoja</button><span class="nn">Klik na typ = upravi\u0165. Zmena plat\xED pre v\u0161etky z\xE1kazky.</span></div><table class="vzk-tab"><thead><tr><th>K\xF3d</th><th></th><th>Popis</th><th>Kladie sa</th><th>Prostriedky na 1 symbol</th></tr></thead><tbody>'+a.map(d=>`<tr data-dbty="${Ut(d.id)}" class="ck"><td><b>${Ut(d.id)}</b>${d.own?' <i class="own">upraven\xE9</i>':""}</td><td>${rr(d,22)}</td><td>${Ut(d.sk||"")}</td><td>${Ut(Ra[d.kd]||"")}</td><td>${Ut(d.it.map(h=>h.n+"\xD7 "+((o.pr[h.pr]||{}).sk||h.pr)).join(" + "))}</td></tr>`).join("")+"</tbody></table>";else if(he){let d=he;c+=`<div class="ed"><div class="row"><label class="w">N\xE1zov SK <input data-e="sk" value="${Ut(d.sk||"")}"></label><label class="w">N\xE1zov HU <input data-e="hu" value="${Ut(d.hu||"")}"></label></div>
          <div class="row"><label>Skupina <select data-e="g">${Pa.map(([h,f])=>`<option value="${h}"${d.g===h?" selected":""}>${Ut(f)}</option>`).join("")}</select></label><label>Tvar <select data-e="k">${zh.map(([h,f])=>`<option value="${h}"${d.k===h?" selected":""}>${Ut(f)}</option>`).join("")}</select></label>
          ${["d","l","a","b","w","h","t"].map(h=>`<label>${{d:"\xD8 d",l:"d\u013A\u017Eka l",a:"rameno a",b:"rameno b",w:"\u0161\xEDrka w",h:"v\xFD\u0161ka h",t:"hr\xFAbka t"}[h]} <input data-e="${h}" value="${d[h]??""}" size="4"></label>`).join("")}</div>
          <div class="row"><button class="pri" data-e="save">Ulo\u017Ei\u0165</button><button data-e="cancel">Zru\u0161i\u0165</button>${d._old?'<button data-e="del" class="dg">Zmaza\u0165</button>':""}</div></div>`}else c+='<div class="row"><button class="pri" data-db="newpr">\uFF0B Nov\xFD prostriedok</button><span class="nn">Rozmery v mm \u2013 pod\u013Ea nich sa kus kresl\xED v 3D.</span></div><table class="vzk-tab"><thead><tr><th>Skupina</th><th>N\xE1zov</th><th>N\xE1zov HU</th><th>Tvar</th><th>Rozmery</th></tr></thead><tbody>'+l.map(d=>`<tr data-dbpr="${Ut(d.id)}" class="ck"><td>${Ut((Pa.find(h=>h[0]===d.g)||[0,d.g])[1])}</td><td>${Ut(d.sk)}${d.own?' <i class="own">upraven\xE9</i>':""}</td><td>${Ut(d.hu||"")}</td><td>${Ut((zh.find(h=>h[0]===d.k)||[0,d.k])[1])}</td><td>${["d","l","a","b","w","h","t"].filter(h=>d[h]!=null).map(h=>h+" "+d[h]).join(", ")}</td></tr>`).join("")+"</tbody></table>";t.innerHTML=c+"</div></div>",r()},s=o=>{let a=t.querySelector(`[data-e="${o}"]`);return a?a.value:void 0},r=()=>{t.querySelector('[data-db="x"]').onclick=e,t.onclick=c=>{c.target===t&&e()},t.querySelectorAll("[data-dbt]").forEach(c=>c.onclick=()=>{os=c.dataset.dbt,he=null,i()});let o=t.querySelector('[data-db="newty"]');o&&(o.onclick=()=>{let c=$n(),d=1;for(;c.ty["I"+String(d).padStart(2,"0")];)d++;he={id:"I"+String(d).padStart(2,"0"),g:"I",kd:"*",sk:"",it:[{pr:"THT8-120",n:2}]},i()});let a=t.querySelector('[data-db="newpr"]');if(a&&(a.onclick=()=>{he={id:"P"+Date.now().toString(36).toUpperCase(),sk:"",hu:"",g:"sp",k:"tht",d:8,l:120},i()}),t.querySelectorAll("[data-dbty]").forEach(c=>c.onclick=()=>{he=Object.assign(JSON.parse(JSON.stringify($n().ty[c.dataset.dbty])),{_old:!0}),i()}),t.querySelectorAll("[data-dbpr]").forEach(c=>c.onclick=()=>{he=Object.assign(JSON.parse(JSON.stringify($n().pr[c.dataset.dbpr])),{_old:!0}),i()}),!he)return;let l=()=>{if(os==="ty"){["id","g","kd","sk"].forEach(c=>{let d=s(c);d!=null&&(he[c]=c==="id"?d.trim().toUpperCase():d)});{let c={};document.querySelectorAll("[data-sy]").forEach(d=>{c[d.dataset.sy]=d.value}),Object.keys(c).length&&(he.sym=Object.assign({},he.sym||{},c))}t.querySelectorAll("[data-ei]").forEach(c=>{let d=he.it[+c.dataset.ei];d&&(d[c.dataset.k]=c.dataset.k==="n"?Math.max(0,Math.round(+String(c.value).replace(",",".")||0)):c.value)})}else["sk","hu","g","k"].forEach(c=>{he[c]=s(c)}),["d","l","a","b","w","h","t"].forEach(c=>{let d=String(s(c)||"").replace(",",".").trim();d===""?delete he[c]:he[c]=+d})},u=(c,d)=>{let h=t.querySelector(`[data-e="${c}"]`);h&&(h.onclick=d)};u("cancel",()=>{he=null,i()}),t.querySelectorAll("[data-sy]").forEach(c=>c.onchange=()=>{l(),i()}),u("add",()=>{l(),he.it.push({pr:"THT8-120",n:1}),i()}),t.querySelectorAll("[data-eidel]").forEach(c=>c.onclick=()=>{l(),he.it.splice(+c.dataset.eidel,1),i()}),u("save",()=>{if(l(),os==="ty"){if(!he.id)return;let c=Object.assign({},he);delete c._old,c.it=c.it.filter(d=>d.pr&&d.n>0),Ph(c)}else{if(!he.sk)return;let c=Object.assign({},he);delete c._old,$f(c)}he=null,i()}),u("del",()=>{os==="ty"?Gf(he.id):Wf(he.id),he=null,i()}),u("reset",()=>{Xf(he.id),he=null,i()})};i()}var Jr=null;async function yp(){return Jr||(Jr=await import("./pdf-RF4HLOC4.js"),Jr.GlobalWorkerOptions.workerSrc=new URL("./pdf.worker.min.mjs",import.meta.url).href,Jr)}var Ee=n=>String(n??"").replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Ze=(n,t=0)=>n==null||!isFinite(n)?"\u2013":(Math.round(n*10**t)/10**t).toLocaleString("sk-SK",{minimumFractionDigits:t,maximumFractionDigits:t}),Oi=n=>[...new Set(n)],A_=[5,10,15,20,25,30,40,50,60,75,100,150,200],vp=n=>{let t=/^([A-Z]*)(\d*)/.exec(n||"");return(t[1]==="O"?0:t[1]==="U"?1:t[1]?3:2)*1e3+(+t[2]||0)};function _p(n){let t=n.mem.filter(s=>!s.ply),e=n.S&&n.S.ply||1,i=[];return t.forEach(s=>{let r=i.find(o=>o.label===s.label);r||i.push(r={label:s.label,kind:s.kind||"",b:s.b,h:s.h,grade:s.grade||"",L:[],LC:[],bev:[],ang:[],n:0}),r.n+=e,r.L.push(Math.round(s.dim.len)),s.dim.lenC!=null&&r.LC.push(Math.round(s.dim.lenC)),(s.ukos||[]).forEach(o=>r.bev.push(Math.round(o.ang*10)/10)),(s.rez||[]).forEach(o=>r.ang.push(Math.round(o.ang*10)/10))}),i.sort((s,r)=>vp(s.label)-vp(r.label))}function k_(n){let t={};return(n.plates||[]).forEach(e=>{let i=(e.gauge||"")+" "+(e.type||"")+" "+Ze(e.w)+"\xD7"+Ze(e.l);t[i]=(t[i]||0)+2*(n.S&&n.S.ply||1)/(n.S&&n.S.ply||1)}),Object.entries(t).map(([e,i])=>({k:e,n:i}))}var Zh=(n,t,e,i)=>n.map(s=>(e+s[0]/t).toFixed(2)+","+(i-s[1]/t).toFixed(2)).join(" ");function R_(n,t,e={}){let r=n.mem.filter(P=>!P.ply),o=r.flatMap(P=>P.dim.out);if(!o.length)return"";let a=o.map(P=>P[0]),l=o.map(P=>P[1]),u=Math.min(...a),c=Math.max(...a),d=Math.min(...l),h=Math.max(...l),f=c-u,m=h-d,x={x:16,y:18,w:388,h:128},g=Math.max(f/x.w,m/x.h),p=A_.find(P=>P>=g)||Math.ceil(g),_=x.x+(x.w-f/p)/2-u/p,v=x.y+(x.h+m/p)/2+d/p+4,y=[],S=(P,K,C)=>`<line x1="${(_+P[0]/p).toFixed(2)}" y1="${(v-P[1]/p).toFixed(2)}" x2="${(_+K[0]/p).toFixed(2)}" y2="${(v-K[1]/p).toFixed(2)}" ${C}/>`,T=(P,K,C,tt="")=>`<text x="${(_+P[0]/p).toFixed(2)}" y="${(v-P[1]/p).toFixed(2)}" font-size="${C}" ${tt}>${Ee(K)}</text>`;r.forEach(P=>y.push(`<polygon points="${Zh(P.dim.out,p,_,v)}" fill="#F3E6C9" stroke="#3A2E1E" stroke-width=".25"/>`));let k=k_(n),D={};k.forEach((P,K)=>{D[P.k]=K+1}),(n.plates||[]).forEach(P=>{let K=(P.a||0)*Math.PI/180,C=[Math.cos(K),Math.sin(K)],tt=[-C[1],C[0]],ht=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([Mt,vt])=>[P.at[0]+Mt*P.l/2*C[0]+vt*P.w/2*tt[0],P.at[1]+Mt*P.l/2*C[1]+vt*P.w/2*tt[1]]);y.push(`<polygon points="${Zh(ht,p,_,v)}" fill="#C9D1D7" fill-opacity=".85" stroke="#3E4A55" stroke-width=".2"/>`)}),r.forEach(P=>{let K=[P.dim.out.reduce((C,tt)=>C+tt[0],0)/P.dim.out.length,P.dim.out.reduce((C,tt)=>C+tt[1],0)/P.dim.out.length];y.push(`<text x="${(_+K[0]/p).toFixed(2)}" y="${(v-K[1]/p).toFixed(2)}" font-size="3" font-weight="700" text-anchor="middle" dominant-baseline="middle" fill="#14202A" stroke="#F3E6C9" stroke-width=".9" paint-order="stroke">${Ee(P.label)}</text>`)});let w=P=>{let K=Oi(P.map(Math.round)).sort((tt,ht)=>tt-ht),C=[];return K.forEach(tt=>{(!C.length||tt-C[C.length-1]>=80)&&C.push(tt)}),C},M=n.plates||[],O=d+m*.25,R=h-m*.25,L=w(M.filter(P=>P.at[1]<=O).map(P=>P.at[0]).concat([u,c])),X=w(M.filter(P=>P.at[1]>O).map(P=>P.at[0])),N=d-7*p,A=d-13*p,V=(P,K,C,tt)=>S([P,C],[K,C],'stroke="#1F5FA8" stroke-width=".18"')+S([P,C-1.2*p],[P,C+1.2*p],'stroke="#1F5FA8" stroke-width=".18"')+S([K,C-1.2*p],[K,C+1.2*p],'stroke="#1F5FA8" stroke-width=".18"')+((K-P)/p>6?`<text x="${(_+(P+K)/2/p).toFixed(2)}" y="${(v-C/p-.8).toFixed(2)}" font-size="2.3" text-anchor="middle" fill="#1F5FA8">${Ee(tt)}</text>`:"");for(let P=1;P<L.length;P++)y.push(V(L[P-1],L[P],N,Ze(L[P]-L[P-1])));if(X.length>1){let P=h+6*p,K=[u,...X,c].filter((C,tt,ht)=>!tt||C-ht[tt-1]>=80);for(let C=1;C<K.length;C++)y.push(V(K[C-1],K[C],P,Ze(K[C]-K[C-1])))}y.push(V(u,c,A,Ze(f)));let j=u-8*p;y.push(S([j,d],[j,h],'stroke="#1F5FA8" stroke-width=".18"')+S([j-1.2*p,d],[j+1.2*p,d],'stroke="#1F5FA8" stroke-width=".18"')+S([j-1.2*p,h],[j+1.2*p,h],'stroke="#1F5FA8" stroke-width=".18"')),y.push(`<text x="${(_+j/p-1).toFixed(2)}" y="${(v-(d+h)/2/p).toFixed(2)}" font-size="2.3" text-anchor="middle" fill="#1F5FA8" transform="rotate(-90 ${(_+j/p-1).toFixed(2)} ${(v-(d+h)/2/p).toFixed(2)})">${Ze(m)}</text>`),(n.F.site||[]).forEach(P=>y.push(`<polygon points="${Zh(P,p,_,v)}" fill="none" stroke="#E07B00" stroke-width=".35" stroke-dasharray="1.5 .8"/>`));let Q=_p(n),rt=160,ot=[["Poz.",14],["Druh",34],["Prierez",22],["Trieda",16],["ks",10],["Celkov\xE1",22],["Stredov\xE1",22],["Uhly rezov \xB0",58],["\xDAkos \xB0",30]],nt=16,yt=ot.map(([P,K])=>{let C=`<text x="${nt+1.2}" y="${rt+3.6}" font-size="2.6" font-weight="700">${P}</text>`;return nt+=K,C}).join(""),st=ot.reduce((P,K)=>P+K[1],0),Et=Math.min(4.6,(283-rt-6)/Math.max(1,Q.length+1)),Z=Q.map((P,K)=>{let C=rt+5.5+(K+1)*Et-1.2,tt=16,ht=[P.label,P.kind,(P.b||"\u2013")+"\xD7"+(P.h||"\u2013"),P.grade,P.n,Oi(P.L).map(Mt=>Ze(Mt)).join("/"),Oi(P.LC).map(Mt=>Ze(Mt)).join("/")||"\u2013",Oi(P.ang).sort((Mt,vt)=>Mt-vt).map(Mt=>Ze(Mt,1)).join(", "),Oi(P.bev).map(Mt=>Ze(Mt,1)).join(", ")||""];return(K%2?`<rect x="16" y="${(C-Et+1.3).toFixed(2)}" width="${st}" height="${Et.toFixed(2)}" fill="#F2F4F6"/>`:"")+ht.map((Mt,vt)=>{let Tt=`<text x="${(tt+1.2).toFixed(2)}" y="${C.toFixed(2)}" font-size="${Math.min(2.5,Et*.62).toFixed(2)}"${vt===0?' font-weight="700"':""}>${Ee(String(Mt??""))}</text>`;return tt+=ot[vt][1],Tt}).join("")}).join("");y.push(`<rect x="16" y="${rt}" width="${st}" height="5.5" fill="#E4E8EC"/>${yt}${Z}<rect x="16" y="${rt}" width="${st}" height="${(5.5+Q.length*Et+1).toFixed(2)}" fill="none" stroke="#3A4650" stroke-width=".25"/>`);let J=16+st+8,dt=408-J;y.push(`<rect x="${J}" y="${rt}" width="${dt}" height="5.5" fill="#E4E8EC"/><text x="${J+1.2}" y="${rt+3.6}" font-size="2.6" font-weight="700">Sty\u010Dn\xEDkov\xE9 dosky (obojstranne)</text><text x="${J+dt-1.2}" y="${rt+3.6}" font-size="2.6" font-weight="700" text-anchor="end">ks/v\xE4z.</text>`),k.forEach((P,K)=>y.push(`<text x="${J+1.2}" y="${rt+9.5+K*4.2}" font-size="2.5">${Ee(P.k)}</text><text x="${J+dt-1.2}" y="${rt+9.5+K*4.2}" font-size="2.5" text-anchor="end">${P.n}</text>`)),y.push(`<rect x="${J}" y="${rt}" width="${dt}" height="${7+k.length*4.2}" fill="none" stroke="#3A4650" stroke-width=".25"/>`);let H=258,Y=251,et=(P,K,C,tt=H,ht=150)=>`<text x="${tt+2}" y="${Y+P}" font-size="2" fill="#5D6873">${Ee(K)}</text><text x="${tt+2}" y="${Y+P+4.2}" font-size="3.2" font-weight="600">${Ee(C)}</text>`;return y.push(`<rect x="${H}" y="${Y}" width="150" height="34" fill="#fff" stroke="#1D2329" stroke-width=".4"/>
    <line x1="${H}" y1="${Y+11}" x2="${H+150}" y2="${Y+11}" stroke="#1D2329" stroke-width=".25"/><line x1="${H}" y1="${Y+22.5}" x2="${H+150}" y2="${Y+22.5}" stroke="#1D2329" stroke-width=".25"/>
    <line x1="${H+75}" y1="${Y+11}" x2="${H+75}" y2="${Y+34}" stroke="#1D2329" stroke-width=".25"/><line x1="${H+112}" y1="${Y+11}" x2="${H+112}" y2="${Y+34}" stroke="#1D2329" stroke-width=".25"/>
    <text x="${H+3}" y="${Y+7.4}" font-size="5" font-weight="800" fill="#2F6B48">TECTUM</text><text x="${H+29}" y="${Y+7.4}" font-size="5" font-weight="500" fill="#1D2329">NOVUM</text><text x="${H+147}" y="${Y+4.5}" font-size="2" text-anchor="end" fill="#5D6873">V\xFDrobn\xFD v\xFDkres v\xE4zn\xEDka</text><text x="${H+147}" y="${Y+9}" font-size="3.4" font-weight="700" text-anchor="end">${Ee(e.zk||t.job||"")}${e.place?" \xB7 "+Ee(e.place):""}</text>
    <text x="${H+2}" y="${Y+14}" font-size="2" fill="#5D6873">Typ v\xE4zn\xEDka</text><text x="${H+2}" y="${Y+20.5}" font-size="6" font-weight="800">${Ee(n.mark)}</text><text x="${H+30}" y="${Y+20.5}" font-size="3.4" font-weight="600">${n.count} ks${(n.S&&n.S.ply)>1?" \xB7 "+n.S.ply+"\xD7 vrstva":""}</text>
    <text x="${H+77}" y="${Y+14}" font-size="2" fill="#5D6873">D\u013A\u017Eka \xD7 v\xFD\u0161ka</text><text x="${H+77}" y="${Y+19.5}" font-size="3.2" font-weight="600">${Ze(f)} \xD7 ${Ze(m)}</text>
    <text x="${H+114}" y="${Y+14}" font-size="2" fill="#5D6873">Mierka</text><text x="${H+114}" y="${Y+19.5}" font-size="3.2" font-weight="600">1:${p}</text>
    <text x="${H+2}" y="${Y+25.5}" font-size="2" fill="#5D6873">Projekt</text><text x="${H+2}" y="${Y+31}" font-size="2.9" font-weight="600">${Ee(String(e.title||t.meta&&(t.meta.TextValue0||"")||"").slice(0,44))}</text>
    <text x="${H+77}" y="${Y+25.5}" font-size="2" fill="#5D6873">Vypracoval</text><text x="${H+77}" y="${Y+31}" font-size="2.9" font-weight="600">${Ee(e.by||"")}</text>
    <text x="${H+114}" y="${Y+25.5}" font-size="2" fill="#5D6873">D\xE1tum \xB7 list</text><text x="${H+114}" y="${Y+31}" font-size="2.9" font-weight="600">${Ee(e.date||"")} \xB7 ${Ee(e.page||"")}</text>`),`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 297" width="420mm" height="297mm" font-family="Arial, Helvetica, sans-serif"><rect x="0" y="0" width="420" height="297" fill="#fff"/><rect x="8" y="8" width="404" height="281" fill="none" stroke="#1D2329" stroke-width=".5"/>${y.join("")}</svg>`}function C_(n){let t=[];return n.types.forEach(e=>_p(e).forEach(i=>{Oi(i.L).forEach(r=>{let o=i.L.filter(a=>a===r).length/Math.max(1,i.L.length)*i.n*e.count;t.push({sec:(i.b||0)+"\xD7"+(i.h||0),b:i.b||0,h:i.h||0,grade:i.grade,len:r,n:Math.round(o),typ:e.mark,pos:i.label,ang:Oi(i.ang).sort((a,l)=>a-l).map(a=>Ze(a,1)).join(", "),bev:Oi(i.bev).map(a=>Ze(a,1)).join(", ")})})})),t.sort((e,i)=>e.b-i.b||e.h-i.h||String(e.grade).localeCompare(String(i.grade))||i.len-e.len||e.typ.localeCompare(i.typ,"sk",{numeric:!0}))}function P_(n,t={}){let e=C_(n),i={};e.forEach(o=>{let a=o.sec+" "+o.grade;i[a]=(i[a]||0)+o.n*o.len/1e3});let s="",r=e.map(o=>{let a=o.sec+" "+o.grade,l=a!==s?`<tr class="h"><td colspan="7">${Ee(o.sec)} mm \xB7 ${Ee(o.grade||"")} \u2014 spolu ${Ze(i[a],1)} bm</td></tr>`:"";return s=a,l+`<tr><td>${Ee(o.typ)}</td><td><b>${Ee(o.pos)}</b></td><td class="r">${Ze(o.len)}</td><td class="r">${o.n}</td><td>${Ee(o.ang)}</td><td>${Ee(o.bev)}</td><td class="r">${Ze(o.n*o.len/1e3,2)}</td></tr>`}).join("");return`<div class="saw"><h1>Rezac\xED zoznam \xB7 ${Ee(t.zk||n.job||"")}</h1><p>${Ee(t.title||"")} \xB7 ${n.types.length} typov, ${n.types.reduce((o,a)=>o+a.count,0)} v\xE4zn\xEDkov \xB7 ${Ee(t.date||"")}</p>
    <table><thead><tr><th>Typ</th><th>Poz.</th><th class="r">D\u013A\u017Eka mm</th><th class="r">ks</th><th>Uhly rezov \xB0</th><th>\xDAkos \xB0</th><th class="r">bm</th></tr></thead><tbody>${r}</tbody></table></div>`}function bp(n,t,e={}){let i=n.types.filter(a=>!t||t.includes(a.mark)),s=i.length+(t?0:1),r=i.map((a,l)=>`<section class="pg">${R_(a,n,{...e,page:l+1+"/"+s})}</section>`).join("")+(t?"":`<section class="pg a4">${P_(n,e)}</section>`),o=window.open("","_blank");if(!o){alert("Prehliada\u010D zablokoval nov\xE9 okno \u2013 povo\u013E vyskakovacie okn\xE1 pre Tectum.");return}o.document.write(`<!doctype html><html lang="sk"><head><meta charset="utf-8"><title>V\xFDrobn\xE9 v\xFDkresy ${Ee(e.zk||n.job||"")}</title><style>
    @page{size:A3 landscape;margin:0}html,body{margin:0;background:#888}.pg{width:420mm;height:297mm;margin:10px auto;background:#fff;page-break-after:always;overflow:hidden}.pg svg{display:block;width:420mm;height:297mm}.pg.a4{height:auto;overflow:visible;page-break-after:auto}
    .saw{padding:14mm 16mm;font:10pt Arial,sans-serif;color:#1d2329}.saw h1{font-size:16pt;margin:0 0 2mm}.saw p{margin:0 0 5mm;color:#5d6873}.saw table{width:100%;border-collapse:collapse;font-size:9pt}.saw th,.saw td{padding:1.2mm 2mm;border-bottom:.2mm solid #d5dbe0;text-align:left}.saw th{background:#e4e8ec}.saw .r{text-align:right}.saw tr.h td{background:#f1f4f2;font-weight:700;padding-top:2.4mm}
    @media print{html,body{background:#fff}.pg{margin:0}.bar{display:none}}.bar{position:sticky;top:0;background:#1d2329;color:#fff;padding:8px 14px;font:14px Arial;display:flex;gap:10px;align-items:center}.bar button{font:inherit;padding:6px 12px;border-radius:6px;border:0;cursor:pointer}</style></head>
    <body><div class="bar"><b>V\xFDrobn\xE9 v\xFDkresy ${Ee(e.zk||n.job||"")}</b><span>${i.length} ${i.length===1?"list":"listov"}${t?"":" + rezac\xED zoznam"}</span><span style="flex:1"></span><button onclick="print()">Tla\u010Di\u0165 / ulo\u017Ei\u0165 PDF</button></div>${r}</body></html>`),o.document.close()}function Mp(n,t){let e=["0","SECTION","2","ENTITIES"],i=n.types.filter(a=>!t||t.includes(a.mark)),s=0,r=(a,l,u,c)=>{e.push("0","POLYLINE","8",l,"66","1","70","1"),a.forEach(d=>e.push("0","VERTEX","8",l,"10",(d[0]+u).toFixed(2),"20",(d[1]+c).toFixed(2))),e.push("0","SEQEND","8",l)},o=(a,l,u,c,d,h)=>e.push("0","TEXT","8",c,"10",(a[0]+d).toFixed(2),"20",(a[1]+h).toFixed(2),"40",String(u),"1",String(l).normalize("NFD").replace(/[̀-ͯ]/g,""));return i.forEach(a=>{let l=a.mem.filter(p=>!p.ply),u=l.flatMap(p=>p.dim.out);if(!u.length)return;let c=u.map(p=>p[1]),d=u.map(p=>p[0]),h=Math.min(...c),f=Math.max(...c),m=Math.min(...d),x=s-h,g=-m;o([0,f+250],`${a.mark}  ${a.count} ks`,120,"POPIS",g+m,x),l.forEach(p=>{r(p.dim.out,"PRUTY",g,x);let _=[p.dim.out.reduce((v,y)=>v+y[0],0)/p.dim.out.length,p.dim.out.reduce((v,y)=>v+y[1],0)/p.dim.out.length];o([_[0]-30,_[1]-30],p.label,60,"POPIS",g,x)}),(a.plates||[]).forEach(p=>{let _=(p.a||0)*Math.PI/180,v=[Math.cos(_),Math.sin(_)],y=[-v[1],v[0]];r([[-1,-1],[1,-1],[1,1],[-1,1]].map(([S,T])=>[p.at[0]+S*p.l/2*v[0]+T*p.w/2*y[0],p.at[1]+S*p.l/2*v[1]+T*p.w/2*y[1]]),"DOSKY",g,x)}),s+=f-h+1200}),e.push("0","ENDSEC","0","EOF"),e.join(`\r
`)}function Ep(n){let t=e=>e?[e.rel,e.t||0,e.s||0]:null;return{pmr:t(n.pmr),mxf:t(n.mxf),vv:t(n.vv),tl:t(n.tl)}}var Kh=(n,t)=>JSON.stringify(n||{})===JSON.stringify(t||{});function wp(n){let t={};return n.types.forEach(e=>{let i={};e.mem.forEach(s=>{if(s.ply)return;let r=s.label||"?";(i[r]=i[r]||[]).push(Math.round(s.dim.len))}),Object.values(i).forEach(s=>s.sort((r,o)=>r-o)),t[e.mark]={n:e.count,span:Math.round(e.span),h:Math.round(e.height),mem:i,pl:(e.plates||[]).length}}),t}function Sp(n,t){let e=[];return!n||!t||[...new Set([...Object.keys(n),...Object.keys(t)])].sort((s,r)=>s.localeCompare(r,"sk",{numeric:!0})).forEach(s=>{let r=n[s],o=t[s];if(!r){e.push(`nov\xFD typ ${s} (${o.n} ks)`);return}if(!o){e.push(`typ ${s} u\u017E nie je`);return}r.n!==o.n&&e.push(`${s}: po\u010Det ${r.n} \u2192 ${o.n} ks`),Math.abs(r.span-o.span)>1&&e.push(`${s}: d\u013A\u017Eka ${r.span} \u2192 ${o.span} mm`),Math.abs(r.h-o.h)>1&&e.push(`${s}: v\xFD\u0161ka ${r.h} \u2192 ${o.h} mm`),r.pl!==o.pl&&e.push(`${s}: sty\u010Dn\xEDkov\xE9 dosky ${r.pl} \u2192 ${o.pl}`),[...new Set([...Object.keys(r.mem),...Object.keys(o.mem)])].forEach(l=>{let u=(r.mem[l]||[]).join("/"),c=(o.mem[l]||[]).join("/");u!==c&&e.push(`${s} ${l}: ${u||"\u2014"} \u2192 ${c||"\u2014"} mm`)})}),e}async function Tp(n){let t=await new Response(new Blob([JSON.stringify(n)]).stream().pipeThrough(new CompressionStream("gzip"))).arrayBuffer(),e=new Uint8Array(t),i="";for(let s=0;s<e.length;s+=32768)i+=String.fromCharCode.apply(null,e.subarray(s,s+32768));return btoa(i)}async function Ap(n){let t=await new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip"))).text();return JSON.parse(t)}var ee=n=>String(n??"").replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Rp=n=>typeof n=="string"?n.split("/").map(t=>ze(+t)).join(" / "):ze(n),ze=(n,t=0)=>n==null||!isFinite(n)?"\u2013":(Math.round(n*10**t)/10**t).toLocaleString("sk-SK",{minimumFractionDigits:t,maximumFractionDigits:t}),qh=n=>{try{return localStorage.getItem(n)||""}catch{return""}},eo=(n,t)=>{try{localStorage.setItem(n,t)}catch{}},Qr="#1F5FA8",Cp="#E9CF97",z_="#F4E6C2",zp="#3A2E1E",I_="#2E7D4F",Jh="#C62828",Fa="#E07B00",Rt={zk:qh("lnsm_vzk"),busy:!1,msg:"",find:null,used:{},R:null,sel:null,view:qh("lnsm_vzk_v")||"3d",err:"",brOn:(()=>{try{return JSON.parse(qh("lnsm_vzk_br")||"{}")||{}}catch{return{}}})()},Qh=new WeakMap,Pp=(n,t)=>(Qh.has(t)||Qh.set(t,Js(n,t)),Qh.get(t)),Ke=null,ln=null;async function to(n,t){let e=await cr("/vaz",{method:"POST",body:JSON.stringify(n)});if(t&&e.ok&&(e.headers.get("Content-Type")||"").startsWith("application/octet-stream"))return e.arrayBuffer();let i=await e.json().catch(()=>({error:"neplatn\xE1 odpove\u010F servera ("+e.status+")"}));if(i.error)throw new Error(i.error);return i}var Ba=n=>to({op:"file",p:n},!0);ap(n=>to(n));function D_(n,t){let e=n.files||[],i=m=>m.rel.toLowerCase(),s=m=>m.slice().sort((x,g)=>g.t-x.t)[0]||null,r=m=>/(^|\/)0?5[_ ]/.test(m.rel),o=m=>/(^|\/)0?6[_ ]/.test(m.rel),a=e.filter(m=>/\.pmr$/i.test(m.rel)),l=a.filter(r);l.length&&(a=l);let u=a.filter(m=>/pamir/i.test(m.rel));u.length&&(a=u);let c=a.filter(m=>m.rel.split("/").pop().toUpperCase().replace(/\.PMR$/,"")===t),d=c.length?s(c):s(a),h=e.filter(o),f=h.filter(m=>/\.pdf$/i.test(m.rel));return{pmr:d,pmrAll:a,mxf:s(h.filter(m=>/\.mxf$/i.test(m.rel))),vv:s(f.filter(m=>/vyrob|výrob/i.test(m.rel.split("/").pop()))),tl:s(f.filter(m=>/trusslist/i.test(i(m))&&!/montaz/i.test(i(m)))),tlm:s(f.filter(m=>/trusslist.*montaz/i.test(i(m)))),vk:f.filter(m=>/výkres krovu|vykres krovu/i.test(m.rel)),v3d:s(f.filter(m=>/3d v[ýy]kres/i.test(m.rel))),plr:s(f.filter(m=>/plr/i.test(m.rel.split("/").pop()))),mat:s(h.filter(m=>/material.*\.xlsx$/i.test(i(m)))),laser:h.filter(m=>/laser\/.*\.dxf$/i.test(i(m)))}}var L_=[["find","H\u013Ead\xE1m z\xE1kazku v OneDrive"],["copy","Ulo\u017Een\xE1 k\xF3pia modelu"],["pmr","Pamir (.pmr) \u2013 tvar a rozmiestnenie"],["mxf","MXF \u2013 presn\xE9 tvary pr\xFAtov"],["vv","V\xFDrobn\xFD v\xFDkres \u2013 d\u013A\u017Eky a po\u010Dty"],["tl","TrussList \u2013 po\u010Dty kusov"],["build","Stavba modelu a kontrola"],["sp","Spoje z\xE1kazky"],["save","Uklad\xE1m k\xF3piu modelu"]];function O_(){Rt.steps=L_.map(([n,t])=>({k:n,n:t,st:"wait",t:"",f:0})),Rt.t0=Date.now()}function ce(n,t,e,i){let s=(Rt.steps||[]).find(r=>r.k===n);s&&(t&&(s.st=t),e!=null&&(s.t=e),s.f=i??(t==="ok"||t==="skip"?1:s.f),U_())}function N_(){let n=Rt.steps||[];return n.length?Math.round(n.reduce((t,e)=>t+(e.st==="ok"||e.st==="skip"||e.st==="err"?1:e.st==="run"?Math.min(.95,e.f||.15):0),0)/n.length*100):0}function tu(){let n=Rt.steps||[],t=N_(),e={wait:'<i class="w"></i>',run:'<i class="r"></i>',ok:'<i class="o">\u2713</i>',skip:'<i class="s">\u2013</i>',err:'<i class="e">!</i>'};return`<div class="vzk-prog"><div class="vzk-pgh"><b>Na\u010D\xEDtavam z\xE1kazku ${ee(Rt.zk)}</b><span>${t} %</span></div><div class="vzk-pgb"><i style="width:${t}%"></i></div>
    <ul>${n.map(i=>`<li class="${i.st}">${e[i.st]}<span>${ee(i.n)}</span><small>${ee(i.t||"")}</small></li>`).join("")}</ul></div>`}function U_(){let n=Ke&&Ke.querySelector(".vzk-prog");n&&(n.outerHTML=tu())}async function or(n,t){if(n=String(n||"").replace(/\s+/g,"").toUpperCase(),!(!n||Rt.busy)){Object.assign(Rt,{zk:n,busy:!0,err:"",msg:"",R:null,sel:null,find:null,used:{},diff:null,fromCopy:!1,snapAt:""}),O_(),eo("lnsm_vzk",n),pi();try{ce("find","run");let e=await to({op:"find",zk:n});if(!e.ok)throw new Error(e.msg||"Z\xE1kazka sa nena\u0161la.");let i=D_(e,n);if(Rt.find=e,Rt.used=i,!i.pmr)throw new Error("V prie\u010Dinku "+e.name+" sa nena\u0161iel projekt Pamiru (.pmr v 05_Statika).");ce("find","ok",e.name+" \xB7 "+(e.files||[]).length+" s\xFAborov");let s=Ep(i),r=null;ce("copy","run");try{let m=await to({op:"model_get",dir:e.dir},!0);m instanceof ArrayBuffer&&(r=await Ap(m))}catch(m){console.warn("k\xF3pia",m)}let o=[],a,l=null,u=null,c=null;if(r&&r.v===1&&Kh(r.fp,s)&&!t)ce("copy","ok","podklady sa nezmenili \u2013 model z k\xF3pie ("+String(r.at||"").slice(0,16).replace("T"," ")+")"),{pmr:a,mxf:l,vyr:u,tl:c}=r,Rt.fromCopy=!0,Rt.snapAt=r.at,["pmr","mxf","vv","tl"].forEach(m=>ce(m,"skip",i[m]?"z k\xF3pie":"nen\xE1jden\xE9"));else{if(ce("copy","ok",r?t?"na\u010D\xEDtavam znova z podkladov":"podklady sa zmenili \u2013 na\u010D\xEDtavam znova":"zatia\u013E nie je \u2013 vytvor\xEDm ju"),ce("pmr","run",i.pmr.rel),a=cf(await lf(await Ba(i.pmr.p),m=>{let x=/(\d+)\s*\/\s*(\d+)/.exec(m);ce("pmr",null,i.pmr.rel+" \xB7 "+m,x?+x[1]/+x[2]:null)})),ce("pmr","ok",i.pmr.rel),i.mxf){ce("mxf","run",i.mxf.rel);try{l=bf(new TextDecoder("utf-8").decode(await Ba(i.mxf.p))),ce("mxf","ok",i.mxf.rel+" \xB7 "+(l.inst||[]).length+" kusov")}catch(m){o.push("MXF: "+m.message),ce("mxf","err",m.message)}}else ce("mxf","skip","nen\xE1jden\xE9 \u2013 tvary z .pmr");if(i.vv||i.tl){let m=await yp();if(i.vv){ce("vv","run",i.vv.rel);try{u=Sf(await wh(m,await Ba(i.vv.p))),ce("vv","ok",i.vv.rel)}catch(x){o.push("v\xFDrobn\xFD v\xFDkres: "+x.message),ce("vv","err",x.message)}}else ce("vv","skip","nen\xE1jden\xFD");if(i.tl){ce("tl","run",i.tl.rel);try{c=Tf(await wh(m,await Ba(i.tl.p))),ce("tl","ok",i.tl.rel)}catch(x){o.push("TrussList: "+x.message),ce("tl","err",x.message)}}else ce("tl","skip","nen\xE1jden\xFD")}else ce("vv","skip","nen\xE1jden\xFD"),ce("tl","skip","nen\xE1jden\xFD")}ce("build","run");let d=Rt.fromCopy?null:JSON.stringify({pmr:a,mxf:l,vyr:u,tl:c});Rt.R=Lf({pmr:a,mxf:l,vyr:u,tl:c}),Rt.warn=o;let h=wp(Rt.R),f=Rt.R.types.filter(m=>Rt.R.chk[m.mark].ok).length;if(ce("build","ok",Rt.R.types.length+" typov \xB7 "+Rt.R.types.reduce((m,x)=>m+x.count,0)+" ks \xB7 kontrola "+f+"/"+Rt.R.types.length),r&&!Rt.fromCopy&&r.sum){let m=Sp(r.sum,h);Rt.diff={list:m,at:r.at,forced:!!t&&Kh(r.fp,s)}}if(ce("sp","run"),await lp(n),ct.err?(o.push(ct.err),ce("sp","err",ct.err)):ce("sp","ok",(ct.SP.list||[]).length+" spojov"),Rt.fromCopy)ce("save","skip","netreba \u2013 k\xF3pia je aktu\xE1lna");else{ce("save","run");try{let m=await Tp({v:1,at:new Date().toISOString(),zk:n,fp:s,sum:h,...JSON.parse(d)});await to({op:"model_put",dir:e.dir,data:m}),ce("save","ok","05_Statika/Tectum/model.json.gz"),Rt.snapAt=new Date().toISOString()}catch(m){ce("save","err",m.message),o.push("K\xF3piu modelu sa nepodarilo ulo\u017Ei\u0165: "+m.message)}}Rt.sel=null}catch(e){console.error(e),Rt.err=e.message||String(e),Rt.msg="";let i=(Rt.steps||[]).find(s=>s.st==="run");i&&(i.st="err",i.t=Rt.err)}Rt.busy=!1,pi()}}function Ip(n){Ke=n,pi()}function F_(){let n=Rt.used||{},t=(e,i,s)=>`<span class="vzk-chip${e?" ok":""}" title="${ee(e?Array.isArray(e)?e.map(r=>r.rel).join(`
`):e.rel:"nen\xE1jden\xE9")}">${e?"\u2713":"\u2013"} ${ee(i)}${s?" "+s:""}</span>`;return Rt.find?t(n.pmr,"Pamir .pmr")+t(n.mxf,"MXF")+t(n.vv,"v\xFDrobn\xFD v\xFDkres")+t(n.tl,"TrussList")+t(n.vk&&n.vk.length?n.vk:null,"v\xFDkres krovu")+t(n.v3d,"3D v\xFDkres")+t(n.mat,"materi\xE1l .xlsx")+t(n.laser&&n.laser.length?n.laser:null,"laser DXF",n.laser&&n.laser.length?"("+n.laser.length+")":""):""}function pi(){if(!Ke||!Ke.isConnected)return;let n=Rt.R,t=n&&Rt.sel?n.types.find(a=>a.mark===Rt.sel):null,e=`<div class="vzk-top"><label>Z\xE1kazkov\xE9 \u010D\xEDslo <input id="vzk-zk" value="${ee(Rt.zk)}" placeholder="napr. 25ZK004" autocomplete="off" spellcheck="false"></label>
    <button class="pri" id="vzk-go"${Rt.busy?" disabled":""}>Na\u010D\xEDta\u0165</button>
    ${Rt.find?`<span class="vzk-dir" title="${ee(Rt.find.dir)}">${ee(Rt.find.name)}</span>`:""}<span class="vzk-chips">${F_()}</span><span class="vzk-msg">${ee(Rt.msg)}</span></div>`,i="";if(Rt.err)i=`<div class="vzk-empty err">${ee(Rt.err)}</div>${Rt.steps?tu():""}`;else if(!n&&Rt.busy&&Rt.steps)i=tu();else if(!n)i=`<div class="vzk-empty">${Rt.busy?"Na\u010D\xEDtavam\u2026":"Zadaj z\xE1kazkov\xE9 \u010D\xEDslo a stla\u010D <b>Na\u010D\xEDta\u0165</b>. Program n\xE1jde prie\u010Dinok z\xE1kazky v OneDrive (pod\u013Ea projektu v Tectume), na\u010D\xEDta projekt Pamiru (05_Statika) a v\xFDrobn\xE9 podklady (06_V\xFDroba) a postav\xED strechu."}</div>`;else{let a=n.chk,l=n.types.filter(d=>a[d.mark].ok).length,u=n.types.map(d=>{let h=a[d.mark];return`<tr data-mk="${ee(d.mark)}" class="${Rt.sel===d.mark?"on":""}"><td><b>${ee(d.mark)}</b></td><td class="r">${d.count}</td><td class="r">${ze(d.span)}</td><td class="r">${ze(d.height)}</td>
      <td class="st ${h.ok?"ok":"bad"}" title="${ee(h.ok?"sed\xED s v\xFDrobn\xFDmi podkladmi":"nesed\xED \u2013 pozri Kontrolu")}">${h.ok?"\u2713":"\u2717"}</td></tr>`}).join(""),c=[["3d","3D"],["plan","P\xF4dorys"],["truss","V\xE4zn\xEDk"],["sp","V\xFDpis spojov"],["chk","Kontrola"]];i=`<div class="vzk-body"><aside class="vzk-side"><div class="vzk-ph">${ee(n.meta.TextValue0||"")} \xB7 ${ee(n.meta.TextValue1||"")}<small>${ee(n.job)} \xB7 Pamir ${ee(String(n.meta.ProgramVersionName||"").split(" ")[0])}</small></div>
        <table class="vzk-list"><thead><tr><th>V\xE4zn\xEDk</th><th class="r">ks</th><th class="r">d\u013A\u017Eka</th><th class="r">v\xFD\u0161ka</th><th title="kontrola s v\xFDrobn\xFDmi podkladmi">\u2713</th></tr></thead><tbody>${u}</tbody></table>
        <div class="vzk-sum">${n.types.reduce((d,h)=>d+h.count,0)} kusov \xB7 ${n.types.length} typov \xB7 kontrola ${l}/${n.types.length}${(Rt.warn||[]).length?'<br><span class="err">'+Rt.warn.map(ee).join("<br>")+"</span>":""}</div>
        <div class="vzk-src">${Rt.fromCopy?`<span>Model z ulo\u017Eenej k\xF3pie \xB7 ${ee(String(Rt.snapAt||"").slice(0,16).replace("T"," "))}</span>`:Rt.snapAt?"<span>K\xF3pia modelu ulo\u017Een\xE1 \xB7 05_Statika/Tectum</span>":""}<button id="vzk-reload" title="Na\u010D\xEDta\u0165 znova z .pmr, MXF a PDF a porovna\u0165 s k\xF3piou">Na\u010D\xEDta\u0165 znova z podkladov</button></div>
        ${Rt.diff?`<div class="vzk-diff${Rt.diff.list.length?" ch":""}"><b>${Rt.diff.list.length?Rt.diff.forced?"Na\u010D\xEDtan\xE9 znova \u2013 zmeny oproti k\xF3pii":"Podklady sa zmenili \u2013 zmeny v modeli":Rt.diff.forced?"Na\u010D\xEDtan\xE9 znova \u2013 model sa zhoduje s ulo\u017Eenou k\xF3piou":"Podklady sa zmenili, model je rovnak\xFD"}</b>${Rt.diff.list.length?`<ul>${Rt.diff.list.slice(0,40).map(d=>`<li>${ee(d)}</li>`).join("")}</ul>${Rt.diff.list.length>40?`<small>\u2026 a \u010Fal\u0161\xEDch ${Rt.diff.list.length-40}</small>`:""}<small>Skontroluj spoje na zmenen\xFDch v\xE4zn\xEDkoch.</small>`:""}</div>`:""}</aside>
      <main class="vzk-main"><div class="vzk-tabs">${c.map(([d,h])=>`<button data-v="${d}" class="${Rt.view===d?"on":""}">${h}</button>`).join("")}<span class="vzk-tt">${t?ee(t.mark)+" \u2013 "+t.count+" ks":""}</span><button class="vzk-sptg${ct.on?" on":""}" id="vzk-sptg" title="kladenie spojov v 3D">Spoje</button></div>
        <div class="vzk-view" id="vzk-view"></div></main></div>`}Ke.innerHTML=`<div class="vzk">${e}${i}</div>`;let s=Ke.querySelector("#vzk-zk");s.onkeydown=a=>{a.stopPropagation(),a.key==="Enter"&&or(s.value)},Ke.querySelector("#vzk-go").onclick=()=>or(s.value);let r=Ke.querySelector("#vzk-reload");if(r&&(r.onclick=()=>or(Rt.zk,!0)),!n){eu();return}Ke.querySelectorAll("[data-mk]").forEach(a=>a.onclick=()=>Va(a.dataset.mk===Rt.sel?null:a.dataset.mk,!0));let o=Ke.querySelector("#vzk-sptg");o&&(o.onclick=()=>{ct.on=!ct.on,ct.on||(ct.P=ct.T=null),o.classList.toggle("on",ct.on),Rt.view!=="3d"?(Rt.view="3d",eo("lnsm_vzk_v","3d"),pi()):ln&&ln.palDraw&&ln.palDraw()}),Ke.querySelectorAll("[data-v]").forEach(a=>a.onclick=()=>{Rt.view=a.dataset.v,eo("lnsm_vzk_v",Rt.view),Rt.view==="truss"&&!Rt.sel&&(Rt.sel=n.types[0].mark,Rt.autoSel=!0),Rt.view==="3d"&&Rt.autoSel&&(Rt.sel=null,Rt.autoSel=!1),pi()}),Rt.view==="truss"&&!Rt.sel&&(Rt.sel=n.types[0].mark,Rt.autoSel=!0),Dp()}function Va(n,t){if(Rt.sel=n,Rt.autoSel=!1,t&&Rt.view!=="truss"){Ke.querySelectorAll("[data-mk]").forEach(s=>s.classList.toggle("on",s.dataset.mk===n));let e=Ke.querySelector(".vzk-tt"),i=n&&Rt.R.types.find(s=>s.mark===n);e&&(e.textContent=i?i.mark+" \u2013 "+i.count+" ks":""),Rt.view==="3d"&&ln?ln.sel(n):Dp()}else pi()}function Dp(){let n=Ke.querySelector("#vzk-view");n&&(Rt.view!=="3d"&&eu(),Rt.view==="3d"?H_(n):Rt.view==="plan"?G_(n):Rt.view==="truss"?$_(n):Rt.view==="sp"?Yh(n,Rt.R,()=>{Rt.view="3d",eo("lnsm_vzk_v","3d"),pi()}):W_(n))}var ls=null;function B_(){if(!ls){let n=document.createElement("canvas");n.width=n.height=256;let t=n.getContext("2d"),e=t.createImageData(256,256);for(let i=0;i<256*256;i++){let s=238+Math.floor((Math.random()+Math.random()-1)*9);e.data[i*4]=s,e.data[i*4+1]=s-1,e.data[i*4+2]=s-4,e.data[i*4+3]=255}t.putImageData(e,0,0),ls=new $s(n),ls.wrapS=ls.wrapT=Fs,ls.repeat.set(1.5,1.5),ls.colorSpace=Xe}return new Ie({color:16777215,emissive:2500134,map:ls,roughness:.95,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:2})}function eu(){ln&&(ln.dispose(),ln=null)}function H_(n){if(ln&&ln.box===n){ln.sel(Rt.sel);return}eu();let t=Rt.R,e=new kr({antialias:!0,preserveDrawingBuffer:!0,logarithmicDepthBuffer:!0});e.setClearColor(15988215),n.appendChild(e.domElement);let i=new Rr,s=new nn(35,1,.05,2e3);s.up.set(0,0,1),i.add(new Nr(16777215,10135218,1.6));let r=new Ur(16777215,1.4);r.position.set(-30,-40,60),i.add(r);let o=(N,A)=>{let V=$e(N,A);return[V[0]/1e3,V[1]/1e3,V[2]/1e3]},a=new dn;i.add(a);let l={},u={},c={};t.sol.forEach((N,A)=>{let V=t.byMark[N.tm];if(!V)return;N.members.forEach((rt,ot)=>{(l[N.tm]=l[N.tm]||[]).push(wa(rt,N,o,ot+A*3)),(u[N.tm]=u[N.tm]||[]).push(xf(rt,N,o))});let j=V.members.length&&V.members.every(rt=>rt.sd),Q=j?Math.max(...V.members.map(rt=>rt.depth))/2:0;(N.plates||V.plates||[]).forEach(rt=>{rt.at&&[-1,1].forEach(ot=>(c[N.tm]=c[N.tm]||[]).push(j?vf(rt,ot,N,o,Q):yf(rt,ot,N,o)))})});let d=[];t.sol.forEach(N=>{let A=t.byMark[N.tm];!A||!A.site||A.site.forEach(V=>{let j=new Ji(V.map(ot=>new Pt(ot[0],ot[1]))),Q=new Xs(j,{depth:2*N.w2+6,bevelEnabled:!1}),rt=Q.attributes.position;for(let ot=0;ot<rt.count;ot++){let nt=o(N,[rt.getX(ot),rt.getY(ot),rt.getZ(ot)-N.w2-3]);rt.setXYZ(ot,nt[0],nt[1],nt[2])}Q.computeVertexNormals(),d.push(Q)})});let h=[],f={};if(Object.entries(l).forEach(([N,A])=>{let V=Ci(A,!1);if(A.forEach(nt=>nt.dispose()),!V)return;let j=f[N]=new Ie({color:14861968,roughness:.78,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}),Q=new _e(V,j);Q.userData.mk=N,a.add(Q),h.push(Q);let rt=u[N];if(rt&&rt.length){let nt=Ci(rt,!1);if(rt.forEach(yt=>yt.dispose()),nt){let yt=new Ri(nt,new ai({color:4864548,transparent:!0,opacity:.45}));yt.userData.mkE=N,a.add(yt)}}let ot=c[N];if(ot&&ot.length){let nt=Ci(ot,!1);ot.forEach(yt=>yt.dispose()),nt&&a.add(new _e(nt,new Ie({color:12108232,roughness:.6,metalness:.25})))}}),d.length){let N=Ci(d,!1);d.forEach(A=>A.dispose()),a.add(new _e(N,new Ie({color:16747008,emissive:6959104,transparent:!0,opacity:.55,depthWrite:!1})))}{let N=t.pmr.layout.walls||[],A=_f(N),V=N.map(nt=>nt.zb).filter(nt=>nt!=null),j=V.length?V.sort((nt,yt)=>V.filter(st=>st===yt).length-V.filter(st=>st===nt).length)[0]:-3e3,Q=(nt,yt,st)=>{let Et=new Xs(new Ji(nt.map(Z=>new Pt(Z[0]/1e3,Z[1]/1e3))),{depth:st,bevelEnabled:!1});return Et.translate(0,0,yt),Et},rt=Math.max(0,...t.sol.flatMap(nt=>nt.members.flatMap(yt=>yt.V.map(st=>o(nt,st)[2])))),ot=[];if(N.forEach((nt,yt)=>{if(!nt.poly||nt.poly.length<3)return;let st=(nt.zb!=null?nt.zb:j)/1e3;if(A.has(yt)){a.add(new _e(Q(nt.poly,st,rt+.5-st),new Ie({color:11885116,roughness:.9})));return}let Et=nt.pl!=null||nt.gap!=null,Z=Et?(nt.ph||0)/1e3:.045,J=((nt.zt||0)-(Et&&nt.gap||0))/1e3,dt=J-(Et?Z:.045);if(a.add(new _e(Q(nt.poly,st,Math.max(.05,dt-st)-.001),B_())),Et?nt.pl>1&&!nt.tp&&Z>0:nt.sup){let H=nt.poly,Y=(Et?nt.pl:nt.pw||145)/2,et=(C,tt)=>{let ht=[(C[0]+tt[0])/2,(C[1]+tt[1])/2],Mt=Math.hypot(tt[0]-C[0],tt[1]-C[1])||1,vt=[(tt[0]-C[0])/Mt,(tt[1]-C[1])/Mt];return[[ht[0]-vt[0]*Y,ht[1]-vt[1]*Y],[ht[0]+vt[0]*Y,ht[1]+vt[1]*Y]]},P=et(H[0],H[1]),K=et(H[3]||H[2],H[2]);ot.push(Q([P[0],P[1],K[1],K[0]],dt,Et?Z:.045))}}),ot.length){let nt=Ci(ot,!1);if(ot.forEach(yt=>yt.dispose()),nt){let yt=new _e(nt,new Ie({color:13215339,roughness:.8}));yt.userData.pom=1,a.add(yt),a.add(new Ri(new Ws(nt,30),new ai({color:5916208,transparent:!0,opacity:.5})))}}}let m={};if(Ta.forEach(N=>{let A=new dn;A.visible=Rt.brOn[N.k]!==!1,m[N.k]=A,a.add(A)}),(t.pmr.layout.braces||[]).forEach(N=>{let A=Math.hypot(N.b[0]-N.a[0],N.b[1]-N.a[1],N.b[2]-N.a[2]);if(A<100)return;let V=Pp(t,N),j=Aa(N,V),Q=nt=>new it(nt[0],nt[1],nt[2]),rt=new on(A/1e3,j.h/1e3,j.t/1e3),ot=new ie().makeBasis(Q(j.X),Q(j.H),Q(j.T));ot.setPosition((N.a[0]+N.b[0])/2e3,(N.a[1]+N.b[1])/2e3,(N.a[2]+N.b[2])/2e3),rt.applyMatrix4(ot),m[V].add(new _e(rt,new Ie({color:Ta.find(nt=>nt.k===V).col,roughness:.7})))}),(t.pmr.layout.braces||[]).length){let N={};(t.pmr.layout.braces||[]).forEach(V=>{let j=Pp(t,V);N[j]=(N[j]||0)+1});let A=document.createElement("div");A.className="vzk-brbar",A.innerHTML="<b>Zavetrenie</b>"+Ta.filter(V=>N[V.k]).map(V=>`<label><input type="checkbox" data-br="${V.k}"${Rt.brOn[V.k]!==!1?" checked":""}><i style="background:${V.css}"></i>${V.n} <small>${N[V.k]}</small></label>`).join(""),n.appendChild(A),A.addEventListener("pointerdown",V=>V.stopPropagation()),A.querySelectorAll("[data-br]").forEach(V=>V.onchange=()=>{Rt.brOn[V.dataset.br]=V.checked,eo("lnsm_vzk_br",JSON.stringify(Rt.brOn)),m[V.dataset.br].visible=V.checked,v=!0})}let x=new ri().setFromObject(a),g=x.getCenter(new it),p=x.getSize(new it).length(),_=new va(s,e.domElement);_.mouseButtons={LEFT:Dn.ROTATE,MIDDLE:Dn.PAN,RIGHT:Dn.PAN},_.rotateSpeed=.58,_.zoomToCursor=!0,_.target.copy(g),s.position.set(g.x-p*.55,g.y-p*.85,g.z+p*.55),s.near=p/500,s.far=p*20,s.updateProjectionMatrix(),_.update();let v=!0,y=!0;_.addEventListener("change",()=>{v=!0});let S=()=>{let N=n.getBoundingClientRect();N.width<2||N.height<2||(e.setSize(N.width,N.height,!1),e.domElement.style.width=N.width+"px",e.domElement.style.height=N.height+"px",s.aspect=N.width/N.height,s.updateProjectionMatrix(),v=!0)},T=new ResizeObserver(S);T.observe(n),S();let k=()=>{if(y){if(!n.isConnected){X.dispose();return}v&&(v=!1,e.render(i,s)),requestAnimationFrame(k)}},D=dp({R:t,G:a,cam:s,dom:e.domElement,need:()=>{v=!0},changed:()=>O()}),w=()=>Object.values(f).concat(a.children.filter(N=>N.isMesh&&N.userData.pom).map(N=>N.material)),M=N=>{w().forEach(A=>{A.transparent=N,A.opacity=N?.3:1,A.depthWrite=!N,A.needsUpdate=!0}),v=!0},O=()=>{pp(n,D,O,{xray:M});let N=Ke&&Ke.querySelector("#vzk-sptg");N&&N.classList.toggle("on",ct.on),ct.on||D.leave()};O(),e.domElement.addEventListener("pointermove",N=>D.move(N)),e.domElement.addEventListener("pointerleave",()=>D.leave());let R=N=>{n.isConnected&&(N.target&&/INPUT|SELECT|TEXTAREA/.test(N.target.tagName)||D.key(N)&&N.preventDefault())};window.addEventListener("keydown",R);let L=null;e.domElement.addEventListener("pointerdown",N=>{L=[N.clientX,N.clientY,N.button]}),e.domElement.addEventListener("pointerup",N=>{if(!L||L[2]!==0||Math.hypot(N.clientX-L[0],N.clientY-L[1])>4){L=null;return}L=null;let A=e.domElement.getBoundingClientRect(),V=new ns;if(V.setFromCamera(new Pt((N.clientX-A.left)/A.width*2-1,-(N.clientY-A.top)/A.height*2+1),s),D.click(N,V))return;let j=V.intersectObjects(h,!1)[0];Va(j?j.object.userData.mk:null,!0)});let X={box:n,scene:i,cam:s,renderer:e,need:()=>{v=!0},sel:N=>{Object.entries(f).forEach(([A,V])=>{let j=N===A;V.color.set(j?9286882:14861968),V.emissive.set(j?666202:0),V.transparent=!!N&&!j,V.opacity=N&&!j?.5:1,V.depthWrite=!(N&&!j),V.needsUpdate=!0}),v=!0},palDraw:O,dispose:()=>{y=!1,D.dispose(),window.removeEventListener("keydown",R),T.disconnect(),_.dispose(),i.traverse(N=>{N.geometry&&N.geometry.dispose(),N.material&&N.material.dispose()}),e.dispose(),e.domElement.parentNode&&e.domElement.remove(),ln===X&&(ln=null)}};X.spL=D,ln=X,X.sel(Rt.sel),k()}var V_=n=>`${(+n[0]).toFixed(1)},${(-n[1]).toFixed(1)}`,cs=(n,t)=>`<polygon points="${n.map(V_).join(" ")}" ${t}/>`,On='vector-effect="non-scaling-stroke"';function Lp(n,t){let e=t.slice(),i=()=>n.setAttribute("viewBox",e.map(a=>a.toFixed(1)).join(" ")),s=a=>{let l=n.getBoundingClientRect(),u=Math.max(e[2]/l.width,e[3]/l.height),c=(l.width*u-e[2])/2,d=(l.height*u-e[3])/2;return[e[0]-c+(a.clientX-l.left)*u,e[1]-d+(a.clientY-l.top)*u,u]};n.addEventListener("wheel",a=>{a.preventDefault();let[l,u]=s(a),c=Math.exp((a.deltaY>0?1:-1)*Math.min(.35,Math.abs(a.deltaY)/400));e=[l-(l-e[0])*c,u-(u-e[1])*c,e[2]*c,e[3]*c],i()},{passive:!1});let r=null,o=0;n.addEventListener("pointerdown",a=>{if(a.button!==1)return;a.preventDefault();let l=performance.now();if(l-o<400){e=t.slice(),i(),o=0;return}o=l,r={x:a.clientX,y:a.clientY,vb:e.slice(),s:s(a)[2]},n.setPointerCapture(a.pointerId)}),n.addEventListener("pointermove",a=>{r&&(e=[r.vb[0]-(a.clientX-r.x)*r.s,r.vb[1]-(a.clientY-r.y)*r.s,e[2],e[3]],i())}),n.addEventListener("pointerup",()=>{r=null}),i()}var Op=(n,t)=>{let e=n.map(o=>o[0]),i=n.map(o=>-o[1]),s=Math.min(...e)-t,r=Math.min(...i)-t;return[s,r,Math.max(...e)+t-s,Math.max(...i)+t-r]};function Ha(n,t,e,i,s=I_,r){let o=[t[0]-n[0],t[1]-n[1]],a=Math.hypot(o[0],o[1]);if(a<1)return"";let l=[o[0]/a,o[1]/a],u=[-l[1],l[0]],c=[n[0]+u[0]*e,n[1]+u[1]*e],d=[t[0]+u[0]*e,t[1]+u[1]*e],h=i*.35,f=g=>`<line x1="${(g[0]-(l[0]+u[0])*h).toFixed(1)}" y1="${(-(g[1]-(l[1]+u[1])*h)).toFixed(1)}" x2="${(g[0]+(l[0]+u[0])*h).toFixed(1)}" y2="${(-(g[1]+(l[1]+u[1])*h)).toFixed(1)}" stroke="${s}" ${On}/>`,m=Math.atan2(-l[1],l[0])*180/Math.PI;m>90&&(m-=180),m<-90&&(m+=180);let x=[(c[0]+d[0])/2,(c[1]+d[1])/2];return`<g class="dm"><line x1="${c[0].toFixed(1)}" y1="${(-c[1]).toFixed(1)}" x2="${d[0].toFixed(1)}" y2="${(-d[1]).toFixed(1)}" stroke="${s}" ${On}/>${f(c)}${f(d)}
    <line x1="${n[0].toFixed(1)}" y1="${(-n[1]).toFixed(1)}" x2="${(c[0]+u[0]*h).toFixed(1)}" y2="${(-(c[1]+u[1]*h)).toFixed(1)}" stroke="${s}" stroke-opacity=".5" ${On}/><line x1="${t[0].toFixed(1)}" y1="${(-t[1]).toFixed(1)}" x2="${(d[0]+u[0]*h).toFixed(1)}" y2="${(-(d[1]+u[1]*h)).toFixed(1)}" stroke="${s}" stroke-opacity=".5" ${On}/>
    <text x="${x[0].toFixed(1)}" y="${(-x[1]).toFixed(1)}" dy="-0.3em" font-size="${i}" fill="${s}" text-anchor="middle" transform="rotate(${m.toFixed(2)} ${x[0].toFixed(1)} ${(-x[1]).toFixed(1)})">${ee(r??ze(a))}</text></g>`}function G_(n){let t=Rt.R,e=[],i=[];(t.pmr.layout.walls||[]).forEach(h=>{h.poly&&(i.push(cs(h.poly,`fill="#E7EAEE" stroke="#A8B0B8" ${On}`)),h.poly.forEach(f=>e.push(f)))});let s=t.sol.map(h=>({S:h,pl:Ma(h),T:t.types.find(f=>f.mark===h.tm)})).filter(h=>h.pl&&h.pl.out&&h.pl.out.length>2);if(s.forEach(h=>h.pl.out.forEach(f=>e.push(f))),!e.length){n.innerHTML='<div class="vzk-empty">P\xF4dorys je pr\xE1zdny.</div>';return}let r=Op(e,1600),o=Math.max(120,Math.min(260,Math.max(r[2],r[3])/90));s.forEach(({S:h,pl:f,T:m})=>{let x=Rt.sel===h.tm,g=!!h.lie;g&&f.mem&&f.mem.forEach(p=>i.push(cs(p,`fill="${x?"#BFD5EE":"#F2D45C"}" stroke="${x?Qr:"#6B5A1E"}" stroke-width="${x?1.4:.7}" ${On}`))),i.push(`<g class="tr" data-mk="${ee(h.tm)}">${cs(f.out,`fill="${g?"none":x?"#BFD5EE":m&&m.brace?"#DDE6D2":z_}" fill-opacity="${g?0:.95}" stroke="${x?Qr:zp}" stroke-width="${x?1.6:.9}" ${On}`)}</g>`)}),s.forEach(({S:h,pl:f})=>{let m=[f.out.reduce((p,_)=>p+_[0],0)/f.out.length,f.out.reduce((p,_)=>p+_[1],0)/f.out.length];if(h.lie){let p=f.out.map(S=>(S[0]-m[0])*h.u[0]+(S[1]-m[1])*h.u[1]),_=Math.min(...p),v=Math.max(...p),y=_+(v-_)*.32;m=[m[0]+h.u[0]*y,m[1]+h.u[1]*y]}let x=Math.atan2(-h.u[1],h.u[0])*180/Math.PI;x>90&&(x-=180),x<=-90&&(x+=180);let g=h.lie?0:o*.15;i.push(`<text x="${(m[0]+h.n[0]*g).toFixed(1)}" y="${(-(m[1]+h.n[1]*g)).toFixed(1)}" font-size="${(o*.9).toFixed(0)}" fill="${Rt.sel===h.tm?Qr:"#1D2B30"}" font-weight="600" text-anchor="middle" dominant-baseline="middle" stroke="#fff" stroke-width="${(o*.25).toFixed(0)}" paint-order="stroke" transform="rotate(${x.toFixed(2)} ${(m[0]+h.n[0]*g).toFixed(1)} ${(-(m[1]+h.n[1]*g)).toFixed(1)})" pointer-events="none">${ee(h.tm)}</text>`)});let a=t.sol.filter(h=>!h.lie&&!(t.byMark[h.tm]||{}).brace),l={};a.forEach(h=>{let f=Math.round((Math.atan2(h.u[1],h.u[0])*180/Math.PI%180+180)%180);(l[f]=l[f]||[]).push(h)});let u=Object.values(l).sort((h,f)=>f.length-h.length)[0];if(u&&u.length>1){let h=u[0].u,f=[-h[1],h[0]],m=s.flatMap(R=>R.pl.out),x=Math.min(...m.map(R=>R[0]*h[0]+R[1]*h[1])),g=[...new Set(u.map(R=>Math.round((R.P0[0]*f[0]+R.P0[1]*f[1])*10)/10))].sort((R,L)=>R-L),p=R=>[f[0]*R+h[0]*(x-o*3),f[1]*R+h[1]*(x-o*3)],_=t.sol.filter(R=>R.lie).map(R=>Ma(R).out).filter(Boolean).flat().map(R=>R[0]*f[0]+R[1]*f[1]),v=_.length?[Math.min(..._,g[0]),Math.max(..._,g[g.length-1])]:null,y=(t.pmr.layout.walls||[]).flatMap(R=>(R.poly||[]).map(L=>L[0]*f[0]+L[1]*f[1])),S=y.length?Math.min(...y):null,T=y.length?Math.max(...y):null,k=S!=null&&S<g[0]-1&&S>g[0]-1500&&T>g[g.length-1]+1&&T<g[g.length-1]+1500,D=(k?[S]:[]).concat(g,k?[T]:[]),w=v?v[0]:D[0],M=v?v[1]:D[D.length-1];for(let R=0;R+1<D.length;R++)i.push(Ha(p(D[R+1]),p(D[R]),0,o*.8));let O=[w].concat(k?[S,T]:[],[M]).filter((R,L,X)=>!L||R-X[L-1]>1);for(let R=0;R+1<O.length;R++)i.push(Ha(p(O[R+1]),p(O[R]),o*2.4,o*.9))}let c=mp(t,o);i.push(c.svg),n.innerHTML=`<svg class="vzk-svg" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">${i.join("")}</svg>${gp(c.used)}<div class="vzk-hint">kolieskom pribl\xED\u017Ei\u0165 \xB7 stredn\xFDm tla\u010Didlom posun (dvojklik = cel\xE9) \xB7 klik na v\xE4zn\xEDk = v\xFDber</div>`;let d=n.querySelector("svg");Lp(d,r),d.addEventListener("click",h=>{let f=h.target.closest("[data-mk]");Va(f?f.dataset.mk:null,!0)})}function $_(n){let t=Rt.R,e=t.types.find(R=>R.mark===Rt.sel)||t.types[0];if(!e)return;let i=t.chk[e.mark],s=e.mem.filter(R=>!R.ply),r=s.flatMap(R=>R.dim.out);if(!r.length){n.innerHTML='<div class="vzk-empty">V\xE4zn\xEDk nem\xE1 pr\xFAty.</div>';return}let o=Op(r,600),a=Math.max(40,Math.min(150,Math.max(o[2],o[3])/55)),l=[];l.push(`<defs><pattern id="vzk-h" width="${a*.35}" height="${a*.35}" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="${a*.35}" stroke="${Jh}" stroke-width="${a*.05}"/></pattern><pattern id="vzk-sc" width="${a*.5}" height="${a*.5}" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V${a*.5}M0 0H${a*.5}" stroke="${Fa}" stroke-width="${a*.05}"/></pattern></defs>`),s.forEach(R=>{l.push(cs(R.dim.out,`fill="${Cp}" stroke="${zp}" stroke-width="0.8" ${On}`))});let u=(R,L)=>{let X=R.dim;if(!R.flat)return(X.bev[L]||{}).P;let N=X.out,A=X.d,V=rt=>rt[0]*A[0]+rt[1]*A[1],j=(X.s0+X.s1)/2,Q=null;return N.forEach((rt,ot)=>{let nt=N[(ot+1)%N.length],yt=Math.hypot(nt[0]-rt[0],nt[1]-rt[1]);if(yt<3)return;let st=Math.abs((nt[0]-rt[0])*A[0]+(nt[1]-rt[1])*A[1])/yt;if(st<.005||st>.995||((V(rt)+V(nt))/2<j?0:1)!==R.ukos[L].end||Q)return;let[Z,J]=Math.abs(V(rt)-j)<Math.abs(V(nt)-j)?[rt,nt]:[nt,rt],dt=V(J)-V(Z);Q=[Z,J,[J[0]-A[0]*dt,J[1]-A[1]*dt]]}),Q},c=s.map(R=>{let L=R.dim.out,X=[L.reduce((N,A)=>N+A[0],0)/L.length,L.reduce((N,A)=>N+A[1],0)/L.length];return[X[0]-a*.8,X[1]-a*.6,X[0]+a*.8,X[1]+a*.6]}),d=R=>!c.some(L=>R[0]<L[2]&&R[2]>L[0]&&R[1]<L[3]&&R[3]>L[1]);s.forEach(R=>R.ukos.forEach((L,X)=>{let N=u(R,X);if(!N)return;l.push(cs(N,`fill="url(#vzk-h)" stroke="${Jh}" stroke-width="0.8" ${On}`));let A=[N.reduce((rt,ot)=>rt+ot[0],0)/N.length,N.reduce((rt,ot)=>rt+ot[1],0)/N.length],V="\xFAkos "+ze(L.ang,1)+"\xB0",j=V.length*a*.62*.55,Q=a*.62;for(let[rt,ot]of[[0,1.1],[0,-1.5],[1,0],[-1,0],[0,2.2],[0,-2.6]]){let nt=A[1]+ot*a,yt=A[0]+rt*(j/2+a*.4),st=[yt-j/2,nt-Q*.2,yt+j/2,nt+Q];if(d(st)){c.push(st),l.push(`<text x="${yt.toFixed(1)}" y="${(-nt).toFixed(1)}" font-size="${Q.toFixed(0)}" fill="${Jh}" text-anchor="middle" stroke="#fff" stroke-width="${(a*.16).toFixed(0)}" paint-order="stroke">${V}</text>`);break}}})),e.plates.forEach(R=>{let L=R.a*Math.PI/180,X=[Math.cos(L),Math.sin(L)],N=[-X[1],X[0]],A=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([V,j])=>[R.at[0]+V*R.l/2*X[0]+j*R.w/2*N[0],R.at[1]+V*R.l/2*X[1]+j*R.w/2*N[1]]);l.push(`<g class="pl">${cs(A,`fill="#C9D1D7" fill-opacity=".75" stroke="#55606A" stroke-width="0.7" ${On}`)}<title>${ee(R.gauge+" "+R.type+" ("+ze(R.w)+" \xD7 "+ze(R.l)+")")}</title></g>`)});let h=(e.F.site||[]).map(R=>{let L=R.map(N=>N[0]),X=R.map(N=>N[1]);return{Q:R,x0:Math.min(...L),x1:Math.max(...L),y0:Math.min(...X),y1:Math.max(...X)}});h.forEach(R=>{l.push(cs(R.Q,`fill="url(#vzk-sc)" stroke="${Fa}" stroke-width="1.4" stroke-dasharray="6 3" ${On}`));let L="rez na stavbe "+ze(R.x1-R.x0),X=(R.x0+R.x1)/2,N=R.y0-a*1.3,A=[X-L.length*a*.3,N-a*.2,X+L.length*a*.3,N+a*.8];c.push(A),l.push(`<text x="${X.toFixed(1)}" y="${(-N).toFixed(1)}" font-size="${(a*.8).toFixed(0)}" fill="${Fa}" font-weight="600" text-anchor="middle" stroke="#fff" stroke-width="${(a*.16).toFixed(0)}" paint-order="stroke">${L}</text>`)}),s.forEach(R=>{let L=R.dim.out,X=[L.reduce((N,A)=>N+A[0],0)/L.length,L.reduce((N,A)=>N+A[1],0)/L.length];l.push(`<text x="${X[0].toFixed(1)}" y="${(-X[1]).toFixed(1)}" font-size="${a.toFixed(0)}" font-weight="600" fill="#1D2B30" text-anchor="middle" dominant-baseline="middle" stroke="${Cp}" stroke-width="${(a*.3).toFixed(0)}" paint-order="stroke">${ee(R.label)}</text>`)});let f=r.map(R=>R[0]),m=r.map(R=>R[1]),x=Math.min(...f),g=Math.max(...f),p=Math.min(...m),_=Math.max(...m);l.push(Ha([g,p],[x,p],a*3,a,Qr)),l.push(Ha([x,p],[x,_],a*3,a,Qr));let v=[o[0]-a*4,o[1]-a*2,o[2]+a*6,o[3]+a*6],y={};(i.cut||[]).forEach(R=>{y[R.label]=R});let S=[];s.forEach(R=>{let L=S.find(X=>X.label===R.label);L||S.push(L={label:R.label,kind:R.kind,b:R.b,h:R.h,grade:R.grade,L:[],LC:[],bev:[],ang:[],n:0}),L.n++,L.L.push(Math.round(R.dim.len)),R.dim.lenC!=null&&L.LC.push(Math.round(R.dim.lenC)),R.ukos.forEach(X=>L.bev.push(X.ang)),R.rez.forEach(X=>L.ang.push(X.ang))});let T=R=>{let L=/^([A-Z]*)(\d*)/.exec(R);return(L[1]==="O"?0:L[1]==="U"?1:L[1]?3:2)*1e3+(+L[2]||0)};S.sort((R,L)=>T(R.label)-T(L.label));let k=R=>[...new Set(R)],D=S.map(R=>{let L=y[R.label];return`<tr class="${L?L.ok?"":"bad":""}"><td><b>${ee(R.label)}</b></td><td>${ee(R.kind||"")}</td><td>${R.b||"\u2013"} \xD7 ${R.h||"\u2013"}</td><td class="r">${R.n*(e.S&&e.S.ply||1)}</td><td class="r">${k(R.L).map(X=>ze(X)).join(" / ")}</td><td class="r">${k(R.LC).map(X=>ze(X)).join(" / ")||"\u2013"}</td>
    <td class="ang">${k(R.ang).sort((X,N)=>X-N).map(X=>ze(X,1)+"\xB0").join(", ")}</td><td class="uk">${k(R.bev).map(X=>ze(X,1)+"\xB0").join(", ")}</td><td class="r">${L&&L.pdf?Rp(L.pdf.len)+(L.pdf.lenC?" / "+Rp(L.pdf.lenC):""):"\u2013"}</td><td class="st ${L?L.ok?"ok":"bad":""}">${L?L.ok?"\u2713":"\u2717":""}</td></tr>`}).join(""),w={};e.plates.forEach(R=>{let L=R.gauge+" "+R.type+" ("+ze(R.w)+"\xD7"+ze(R.l)+")";w[L]=(w[L]||0)+2});let M=e.MX?"men\xE1 pr\xFAtov z MXF":s.some(R=>R.byPdf)?"men\xE1 pr\xFAtov pod\u013Ea po\u0159ezovej sch\xE9my":"men\xE1 pr\xFAtov odhadom (bez MXF a v\xFDrobn\xE9ho v\xFDkresu)";n.innerHTML=`<div class="vzk-tr"><div class="vzk-trd"><svg class="vzk-svg" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">${l.join("")}</svg>
      <div class="vzk-vv"><button data-vv="one">V\xFDrobn\xFD v\xFDkres ${ee(e.mark)}</button><button data-vv="all">V\u0161etky typy + rezac\xED zoznam</button><button data-vv="dxf">DXF</button></div><div class="vzk-hint">${ee(e.mark)} \xB7 ${e.count} ks \xB7 d\u013A\u017Eka ${ze(g-x)} \xB7 v\xFD\u0161ka ${ze(_-p)} mm \xB7 ${ee(M)} \xB7 \xFAkos = \u0161rafovan\xFD koniec (rez \u0161ikmo cez hr\xFAbku pr\xFAta)${h.length?' \xB7 <b style="color:'+Fa+'">rez na stavbe</b> = pr\xFAt ide z v\xFDroby v celku, oran\u017Eov\xE1 oblas\u0165 sa vyre\u017Ee a\u017E na stavbe ('+h.map(R=>ze(R.x1-R.x0)+" mm od "+ze(R.x0)).join(", ")+")":""}</div></div>
    <div class="vzk-trt"><table class="vzk-tab"><thead><tr><th>Pr\xFAt</th><th>Druh</th><th>Prierez</th><th class="r">ks/v\xE4z.</th><th class="r">Celkov\xE1</th><th class="r">Stredov\xE1</th><th>Uhly rezov</th><th>\xDAkos</th><th class="r">V\xFDrobn\xFD v\xFDkres</th><th></th></tr></thead><tbody>${D}</tbody></table>
      <table class="vzk-tab"><thead><tr><th>Sty\u010Dn\xEDkov\xE9 dosky (obojstranne)</th><th class="r">ks/v\xE4z.</th></tr></thead><tbody>${Object.entries(w).map(([R,L])=>`<tr><td>${ee(R)}</td><td class="r">${L}</td></tr>`).join("")||'<tr><td colspan="2">\u2013</td></tr>'}</tbody></table></div></div>`;let O=()=>({zk:Rt.zk,title:[t.meta.TextValue0,t.meta.TextValue1].filter(Boolean).join(" \xB7 "),date:new Date().toLocaleDateString("sk-SK"),by:(()=>{try{let R=parent&&parent.AUTH&&parent.AUTH.me;return R&&(R.name||R.login)||""}catch{return""}})()});n.querySelectorAll("[data-vv]").forEach(R=>R.onclick=()=>{let L=R.dataset.vv;if(L==="dxf"){let X=document.createElement("a");X.href=URL.createObjectURL(new Blob([Mp(t)],{type:"application/dxf"})),X.download=Rt.zk+"_vazniky.dxf",X.click(),setTimeout(()=>URL.revokeObjectURL(X.href),4e3);return}bp(t,L==="one"?[e.mark]:null,O())}),Lp(n.querySelector("svg"),v)}function W_(n){let t=Rt.R,e=t.chk,i=Rt.used||{},s=t.types.map(r=>{let o=e[r.mark],a=o.cut.length,l=o.cut.filter(h=>h.ok).length,u=o.count,c=o.cut.filter(h=>!h.ok).map(h=>`${h.label}: ${h.miss==="pdf"?"nie je v po\u0159ezovej sch\xE9me":[h.okL===!1?"d\u013A\u017Eka "+(h.our.len||[]).join("/")+" \u2194 "+(h.pdf&&h.pdf.len):"",h.okC===!1?"stredov\xE1 "+(h.our.lenC||[]).join("/")+" \u2194 "+(h.pdf&&h.pdf.lenC):"",h.okN===!1?"po\u010Det "+h.our.n*1+" \u2194 "+(h.pdf&&h.pdf.total):"",h.okS===!1?"prierez":""].filter(Boolean).join(", ")}`),d=o.pmrDiff?`projekt .pmr \u2260 v\xFDroba: ${o.pmrDiff.n!==u.plan?"v .pmr "+o.pmrDiff.n+" ks":""}${o.pmrDiff.n!==u.plan&&o.pmrDiff.max>1.5?", ":""}${o.pmrDiff.max>1.5?"tvar inak a\u017E o "+ze(o.pmrDiff.max,0)+" mm":""}`:"";return o.mxf&&o.mxf.bad.forEach(h=>c.push(`MXF ${h.label}${h.bev?" (\xFAkos)":""}: ${ze(h.dev,1)} mm`)),o.plates&&!o.plates.ok&&c.push("dosky: "+o.plates.rows.filter(h=>h.our!==h.pdf).map(h=>h.k.replace("|"," ")+" "+h.our+"\u2194"+h.pdf).join(", ")),`<tr class="${o.ok?"":"bad"}" data-mk="${ee(r.mark)}"><td><b>${ee(r.mark)}</b></td><td class="r">${u.plan}</td><td class="r">${u.pdf??"\u2013"}</td><td class="r">${u.tl??"\u2013"}</td><td class="r">${t.useMx?"pod\u013Ea MXF":o.mxf?ze(o.mxf.max,1)+" mm":"\u2013"}</td><td class="r">${a?l+" / "+a:"\u2013"}</td>
      <td class="r">${o.plates?o.plates.ok?"\u2713":"\u2717":"\u2013"}</td><td class="r">${o.cut.length&&o.cut.every(h=>h.okA!==!1)?"\u2713":o.cut.length?"\u2717":"\u2013"}</td><td class="st ${o.ok?"ok":"bad"}">${o.ok?"\u2713":"\u2717"}</td><td class="ds">${c.map(ee).join("<br>")}${d?`${c.length?"<br>":""}<span class="vzk-inf">${ee(d)}</span>`:""}</td></tr>`}).join("");n.innerHTML=`<div class="vzk-chk">${t.useMx?"<p><b>V\xE4zn\xEDky s\xFA pod\u013Ea v\xFDroby (MXF)</b> \u2013 tvary, dosky a po\u010Dty presne ako sa vyrobia. Steny, pom\xFArnice a zavetrenie s\xFA z .pmr. Kde sa ulo\u017Een\xFD projekt .pmr l\xED\u0161i od v\xFDroby (neskor\u0161ie \xFApravy pred v\xFDrobou), je to uveden\xE9 sivo.</p>":""}<p>Strecha z <b>${ee(i.pmr?i.pmr.rel:"")}</b> porovnan\xE1 s v\xFDrobn\xFDmi podkladmi: ${i.mxf?"<b>MXF</b> (ka\u017Ed\xFD kus v priestore \u2013 v\u0161etky vrcholy pr\xFAtov aj \xFAkosy)":"MXF nie je"}, ${i.vv?"<b>v\xFDrobn\xFD v\xFDkres</b> (po\u0159ezov\xE9 sch\xE9ma \u2013 d\u013A\u017Eky, uhly, prierezy, po\u010Dty; v\xFDkaz \u2013 sty\u010Dn\xEDkov\xE9 dosky)":"v\xFDrobn\xFD v\xFDkres nie je"}, ${i.tl?"<b>TrussList</b> (po\u010Dty)":"TrussList nie je"}.</p>
    <table class="vzk-tab"><thead><tr><th>V\xE4zn\xEDk</th><th class="r">ks p\xF4dorys</th><th class="r">ks v\xFDkres</th><th class="r">ks TrussList</th><th class="r">MXF 3D max</th><th class="r">pr\xFAty sedia</th><th class="r">dosky</th><th class="r">uhly</th><th>\u2713</th><th>rozdiely</th></tr></thead><tbody>${s}</tbody></table>
    <p class="vzk-note">Tolerancia: d\u013A\u017Eky \xB11 mm (v\xFDkres zaokr\xFAh\u013Euje na mm), uhly \xB10,25\xB0, MXF 1,5 mm.</p></div>`,n.querySelectorAll("[data-mk]").forEach(r=>r.onclick=()=>{Rt.sel=r.dataset.mk,Rt.view="truss",pi()})}typeof window<"u"&&(window.__vaz={VZ:Rt,SPS:ct,v3:()=>ln,load:or,view:n=>{Rt.view=n,pi()},select:n=>Va(n,!1)});var X_=document.getElementById("pg"),nu=document.getElementById("vzst");window.addEventListener("lnsvz-status",n=>{nu&&(nu.textContent=n.detail.t,nu.className=n.detail.bad?"bad":n.detail.t==="Ulo\u017Een\xE9"?"ok":"")});(async()=>{await ru(),Ip(X_);let n=new URLSearchParams(location.search).get("zk");n&&or(n)})();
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
