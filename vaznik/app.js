import{a as mp,b as gp}from"./chunk-SQE76S5B.js";var Kd=mp((sh,rh)=>{(function(n,t){typeof sh=="object"&&typeof rh<"u"?rh.exports=t():typeof define=="function"&&define.amd?define(t):(n=typeof globalThis<"u"?globalThis:n||self,n.polygonClipping=t())})(sh,(function(){"use strict";function n(Z,b){var E={label:0,sent:function(){if(V[0]&1)throw V[1];return V[1]},trys:[],ops:[]},I,F,V,ht;return ht={next:dt(0),throw:dt(1),return:dt(2)},typeof Symbol=="function"&&(ht[Symbol.iterator]=function(){return this}),ht;function dt(ot){return function(at){return $([ot,at])}}function $(ot){if(I)throw new TypeError("Generator is already executing.");for(;E;)try{if(I=1,F&&(V=ot[0]&2?F.return:ot[0]?F.throw||((V=F.return)&&V.call(F),0):F.next)&&!(V=V.call(F,ot[1])).done)return V;switch(F=0,V&&(ot=[ot[0]&2,V.value]),ot[0]){case 0:case 1:V=ot;break;case 4:return E.label++,{value:ot[1],done:!1};case 5:E.label++,F=ot[1],ot=[0];continue;case 7:ot=E.ops.pop(),E.trys.pop();continue;default:if(V=E.trys,!(V=V.length>0&&V[V.length-1])&&(ot[0]===6||ot[0]===2)){E=0;continue}if(ot[0]===3&&(!V||ot[1]>V[0]&&ot[1]<V[3])){E.label=ot[1];break}if(ot[0]===6&&E.label<V[1]){E.label=V[1],V=ot;break}if(V&&E.label<V[2]){E.label=V[2],E.ops.push(ot);break}V[2]&&E.ops.pop(),E.trys.pop();continue}ot=b.call(Z,E)}catch(at){ot=[6,at],F=0}finally{I=V=0}if(ot[0]&5)throw ot[1];return{value:ot[0]?ot[1]:void 0,done:!0}}}var t=(function(){function Z(b,E){this.next=null,this.key=b,this.data=E,this.left=null,this.right=null}return Z})();function e(Z,b){return Z>b?1:Z<b?-1:0}function i(Z,b,E){for(var I=new t(null,null),F=I,V=I;;){var ht=E(Z,b.key);if(ht<0){if(b.left===null)break;if(E(Z,b.left.key)<0){var dt=b.left;if(b.left=dt.right,dt.right=b,b=dt,b.left===null)break}V.left=b,V=b,b=b.left}else if(ht>0){if(b.right===null)break;if(E(Z,b.right.key)>0){var dt=b.right;if(b.right=dt.left,dt.left=b,b=dt,b.right===null)break}F.right=b,F=b,b=b.right}else break}return F.right=b.left,V.left=b.right,b.left=I.right,b.right=I.left,b}function s(Z,b,E,I){var F=new t(Z,b);if(E===null)return F.left=F.right=null,F;E=i(Z,E,I);var V=I(Z,E.key);return V<0?(F.left=E.left,F.right=E,E.left=null):V>=0&&(F.right=E.right,F.left=E,E.right=null),F}function r(Z,b,E){var I=null,F=null;if(b){b=i(Z,b,E);var V=E(b.key,Z);V===0?(I=b.left,F=b.right):V<0?(F=b.right,b.right=null,I=b):(I=b.left,b.left=null,F=b)}return{left:I,right:F}}function o(Z,b,E){return b===null?Z:(Z===null||(b=i(Z.key,b,E),b.left=Z),b)}function a(Z,b,E,I,F){if(Z){I(""+b+(E?"\u2514\u2500\u2500 ":"\u251C\u2500\u2500 ")+F(Z)+`
`);var V=b+(E?"    ":"\u2502   ");Z.left&&a(Z.left,V,!1,I,F),Z.right&&a(Z.right,V,!0,I,F)}}var l=(function(){function Z(b){b===void 0&&(b=e),this._root=null,this._size=0,this._comparator=b}return Z.prototype.insert=function(b,E){return this._size++,this._root=s(b,E,this._root,this._comparator)},Z.prototype.add=function(b,E){var I=new t(b,E);this._root===null&&(I.left=I.right=null,this._size++,this._root=I);var F=this._comparator,V=i(b,this._root,F),ht=F(b,V.key);return ht===0?this._root=V:(ht<0?(I.left=V.left,I.right=V,V.left=null):ht>0&&(I.right=V.right,I.left=V,V.right=null),this._size++,this._root=I),this._root},Z.prototype.remove=function(b){this._root=this._remove(b,this._root,this._comparator)},Z.prototype._remove=function(b,E,I){var F;if(E===null)return null;E=i(b,E,I);var V=I(b,E.key);return V===0?(E.left===null?F=E.right:(F=i(b,E.left,I),F.right=E.right),this._size--,F):E},Z.prototype.pop=function(){var b=this._root;if(b){for(;b.left;)b=b.left;return this._root=i(b.key,this._root,this._comparator),this._root=this._remove(b.key,this._root,this._comparator),{key:b.key,data:b.data}}return null},Z.prototype.findStatic=function(b){for(var E=this._root,I=this._comparator;E;){var F=I(b,E.key);if(F===0)return E;F<0?E=E.left:E=E.right}return null},Z.prototype.find=function(b){return this._root&&(this._root=i(b,this._root,this._comparator),this._comparator(b,this._root.key)!==0)?null:this._root},Z.prototype.contains=function(b){for(var E=this._root,I=this._comparator;E;){var F=I(b,E.key);if(F===0)return!0;F<0?E=E.left:E=E.right}return!1},Z.prototype.forEach=function(b,E){for(var I=this._root,F=[],V=!1;!V;)I!==null?(F.push(I),I=I.left):F.length!==0?(I=F.pop(),b.call(E,I),I=I.right):V=!0;return this},Z.prototype.range=function(b,E,I,F){for(var V=[],ht=this._comparator,dt=this._root,$;V.length!==0||dt;)if(dt)V.push(dt),dt=dt.left;else{if(dt=V.pop(),$=ht(dt.key,E),$>0)break;if(ht(dt.key,b)>=0&&I.call(F,dt))return this;dt=dt.right}return this},Z.prototype.keys=function(){var b=[];return this.forEach(function(E){var I=E.key;return b.push(I)}),b},Z.prototype.values=function(){var b=[];return this.forEach(function(E){var I=E.data;return b.push(I)}),b},Z.prototype.min=function(){return this._root?this.minNode(this._root).key:null},Z.prototype.max=function(){return this._root?this.maxNode(this._root).key:null},Z.prototype.minNode=function(b){if(b===void 0&&(b=this._root),b)for(;b.left;)b=b.left;return b},Z.prototype.maxNode=function(b){if(b===void 0&&(b=this._root),b)for(;b.right;)b=b.right;return b},Z.prototype.at=function(b){for(var E=this._root,I=!1,F=0,V=[];!I;)if(E)V.push(E),E=E.left;else if(V.length>0){if(E=V.pop(),F===b)return E;F++,E=E.right}else I=!0;return null},Z.prototype.next=function(b){var E=this._root,I=null;if(b.right){for(I=b.right;I.left;)I=I.left;return I}for(var F=this._comparator;E;){var V=F(b.key,E.key);if(V===0)break;V<0?(I=E,E=E.left):E=E.right}return I},Z.prototype.prev=function(b){var E=this._root,I=null;if(b.left!==null){for(I=b.left;I.right;)I=I.right;return I}for(var F=this._comparator;E;){var V=F(b.key,E.key);if(V===0)break;V<0?E=E.left:(I=E,E=E.right)}return I},Z.prototype.clear=function(){return this._root=null,this._size=0,this},Z.prototype.toList=function(){return f(this._root)},Z.prototype.load=function(b,E,I){E===void 0&&(E=[]),I===void 0&&(I=!1);var F=b.length,V=this._comparator;if(I&&m(b,E,0,F-1,V),this._root===null)this._root=u(b,E,0,F),this._size=F;else{var ht=d(this.toList(),h(b,E),V);F=this._size+F,this._root=c({head:ht},0,F)}return this},Z.prototype.isEmpty=function(){return this._root===null},Object.defineProperty(Z.prototype,"size",{get:function(){return this._size},enumerable:!0,configurable:!0}),Object.defineProperty(Z.prototype,"root",{get:function(){return this._root},enumerable:!0,configurable:!0}),Z.prototype.toString=function(b){b===void 0&&(b=function(I){return String(I.key)});var E=[];return a(this._root,"",!0,function(I){return E.push(I)},b),E.join("")},Z.prototype.update=function(b,E,I){var F=this._comparator,V=r(b,this._root,F),ht=V.left,dt=V.right;F(b,E)<0?dt=s(E,I,dt,F):ht=s(E,I,ht,F),this._root=o(ht,dt,F)},Z.prototype.split=function(b){return r(b,this._root,this._comparator)},Z.prototype[Symbol.iterator]=function(){var b,E,I;return n(this,function(F){switch(F.label){case 0:b=this._root,E=[],I=!1,F.label=1;case 1:return I?[3,6]:b===null?[3,2]:(E.push(b),b=b.left,[3,5]);case 2:return E.length===0?[3,4]:(b=E.pop(),[4,b]);case 3:return F.sent(),b=b.right,[3,5];case 4:I=!0,F.label=5;case 5:return[3,1];case 6:return[2]}})},Z})();function u(Z,b,E,I){var F=I-E;if(F>0){var V=E+Math.floor(F/2),ht=Z[V],dt=b[V],$=new t(ht,dt);return $.left=u(Z,b,E,V),$.right=u(Z,b,V+1,I),$}return null}function h(Z,b){for(var E=new t(null,null),I=E,F=0;F<Z.length;F++)I=I.next=new t(Z[F],b[F]);return I.next=null,E.next}function f(Z){for(var b=Z,E=[],I=!1,F=new t(null,null),V=F;!I;)b?(E.push(b),b=b.left):E.length>0?(b=V=V.next=E.pop(),b=b.right):I=!0;return V.next=null,F.next}function c(Z,b,E){var I=E-b;if(I>0){var F=b+Math.floor(I/2),V=c(Z,b,F),ht=Z.head;return ht.left=V,Z.head=Z.head.next,ht.right=c(Z,F+1,E),ht}return null}function d(Z,b,E){for(var I=new t(null,null),F=I,V=Z,ht=b;V!==null&&ht!==null;)E(V.key,ht.key)<0?(F.next=V,V=V.next):(F.next=ht,ht=ht.next),F=F.next;return V!==null?F.next=V:ht!==null&&(F.next=ht),I.next}function m(Z,b,E,I,F){if(!(E>=I)){for(var V=Z[E+I>>1],ht=E-1,dt=I+1;;){do ht++;while(F(Z[ht],V)<0);do dt--;while(F(Z[dt],V)>0);if(ht>=dt)break;var $=Z[ht];Z[ht]=Z[dt],Z[dt]=$,$=b[ht],b[ht]=b[dt],b[dt]=$}m(Z,b,E,dt,F),m(Z,b,dt+1,I,F)}}let x=(Z,b)=>Z.ll.x<=b.x&&b.x<=Z.ur.x&&Z.ll.y<=b.y&&b.y<=Z.ur.y,g=(Z,b)=>{if(b.ur.x<Z.ll.x||Z.ur.x<b.ll.x||b.ur.y<Z.ll.y||Z.ur.y<b.ll.y)return null;let E=Z.ll.x<b.ll.x?b.ll.x:Z.ll.x,I=Z.ur.x<b.ur.x?Z.ur.x:b.ur.x,F=Z.ll.y<b.ll.y?b.ll.y:Z.ll.y,V=Z.ur.y<b.ur.y?Z.ur.y:b.ur.y;return{ll:{x:E,y:F},ur:{x:I,y:V}}},p=Number.EPSILON;p===void 0&&(p=Math.pow(2,-52));let _=p*p,v=(Z,b)=>{if(-p<Z&&Z<p&&-p<b&&b<p)return 0;let E=Z-b;return E*E<_*Z*b?0:Z<b?-1:1};class y{constructor(){this.reset()}reset(){this.xRounder=new S,this.yRounder=new S}round(b,E){return{x:this.xRounder.round(b),y:this.yRounder.round(E)}}}class S{constructor(){this.tree=new l,this.round(0)}round(b){let E=this.tree.add(b),I=this.tree.prev(E);if(I!==null&&v(E.key,I.key)===0)return this.tree.remove(b),I.key;let F=this.tree.next(E);return F!==null&&v(E.key,F.key)===0?(this.tree.remove(b),F.key):b}}let k=new y,R=11102230246251565e-32,L=134217729,w=(3+8*R)*R;function M(Z,b,E,I,F){let V,ht,dt,$,ot=b[0],at=I[0],q=0,mt=0;at>ot==at>-ot?(V=ot,ot=b[++q]):(V=at,at=I[++mt]);let vt=0;if(q<Z&&mt<E)for(at>ot==at>-ot?(ht=ot+V,dt=V-(ht-ot),ot=b[++q]):(ht=at+V,dt=V-(ht-at),at=I[++mt]),V=ht,dt!==0&&(F[vt++]=dt);q<Z&&mt<E;)at>ot==at>-ot?(ht=V+ot,$=ht-V,dt=V-(ht-$)+(ot-$),ot=b[++q]):(ht=V+at,$=ht-V,dt=V-(ht-$)+(at-$),at=I[++mt]),V=ht,dt!==0&&(F[vt++]=dt);for(;q<Z;)ht=V+ot,$=ht-V,dt=V-(ht-$)+(ot-$),ot=b[++q],V=ht,dt!==0&&(F[vt++]=dt);for(;mt<E;)ht=V+at,$=ht-V,dt=V-(ht-$)+(at-$),at=I[++mt],V=ht,dt!==0&&(F[vt++]=dt);return(V!==0||vt===0)&&(F[vt++]=V),vt}function O(Z,b){let E=b[0];for(let I=1;I<Z;I++)E+=b[I];return E}function A(Z){return new Float64Array(Z)}let D=(3+16*R)*R,W=(2+12*R)*R,N=(9+64*R)*R*R,T=A(4),G=A(8),Y=A(12),J=A(16),st=A(4);function rt(Z,b,E,I,F,V,ht){let dt,$,ot,at,q,mt,vt,It,Ut,jt,Ft,ne,ye,Te,De,Ee,Ye,Le,ln=Z-F,Ze=E-F,cn=b-V,Ke=I-V;Te=ln*Ke,mt=L*ln,vt=mt-(mt-ln),It=ln-vt,mt=L*Ke,Ut=mt-(mt-Ke),jt=Ke-Ut,De=It*jt-(Te-vt*Ut-It*Ut-vt*jt),Ee=cn*Ze,mt=L*cn,vt=mt-(mt-cn),It=cn-vt,mt=L*Ze,Ut=mt-(mt-Ze),jt=Ze-Ut,Ye=It*jt-(Ee-vt*Ut-It*Ut-vt*jt),Ft=De-Ye,q=De-Ft,T[0]=De-(Ft+q)+(q-Ye),ne=Te+Ft,q=ne-Te,ye=Te-(ne-q)+(Ft-q),Ft=ye-Ee,q=ye-Ft,T[1]=ye-(Ft+q)+(q-Ee),Le=ne+Ft,q=Le-ne,T[2]=ne-(Le-q)+(Ft-q),T[3]=Le;let yn=O(4,T),ui=W*ht;if(yn>=ui||-yn>=ui||(q=Z-ln,dt=Z-(ln+q)+(q-F),q=E-Ze,ot=E-(Ze+q)+(q-F),q=b-cn,$=b-(cn+q)+(q-V),q=I-Ke,at=I-(Ke+q)+(q-V),dt===0&&$===0&&ot===0&&at===0)||(ui=N*ht+w*Math.abs(yn),yn+=ln*at+Ke*dt-(cn*ot+Ze*$),yn>=ui||-yn>=ui))return yn;Te=dt*Ke,mt=L*dt,vt=mt-(mt-dt),It=dt-vt,mt=L*Ke,Ut=mt-(mt-Ke),jt=Ke-Ut,De=It*jt-(Te-vt*Ut-It*Ut-vt*jt),Ee=$*Ze,mt=L*$,vt=mt-(mt-$),It=$-vt,mt=L*Ze,Ut=mt-(mt-Ze),jt=Ze-Ut,Ye=It*jt-(Ee-vt*Ut-It*Ut-vt*jt),Ft=De-Ye,q=De-Ft,st[0]=De-(Ft+q)+(q-Ye),ne=Te+Ft,q=ne-Te,ye=Te-(ne-q)+(Ft-q),Ft=ye-Ee,q=ye-Ft,st[1]=ye-(Ft+q)+(q-Ee),Le=ne+Ft,q=Le-ne,st[2]=ne-(Le-q)+(Ft-q),st[3]=Le;let Ca=M(4,T,4,st,G);Te=ln*at,mt=L*ln,vt=mt-(mt-ln),It=ln-vt,mt=L*at,Ut=mt-(mt-at),jt=at-Ut,De=It*jt-(Te-vt*Ut-It*Ut-vt*jt),Ee=cn*ot,mt=L*cn,vt=mt-(mt-cn),It=cn-vt,mt=L*ot,Ut=mt-(mt-ot),jt=ot-Ut,Ye=It*jt-(Ee-vt*Ut-It*Ut-vt*jt),Ft=De-Ye,q=De-Ft,st[0]=De-(Ft+q)+(q-Ye),ne=Te+Ft,q=ne-Te,ye=Te-(ne-q)+(Ft-q),Ft=ye-Ee,q=ye-Ft,st[1]=ye-(Ft+q)+(q-Ee),Le=ne+Ft,q=Le-ne,st[2]=ne-(Le-q)+(Ft-q),st[3]=Le;let Pa=M(Ca,G,4,st,Y);Te=dt*at,mt=L*dt,vt=mt-(mt-dt),It=dt-vt,mt=L*at,Ut=mt-(mt-at),jt=at-Ut,De=It*jt-(Te-vt*Ut-It*Ut-vt*jt),Ee=$*ot,mt=L*$,vt=mt-(mt-$),It=$-vt,mt=L*ot,Ut=mt-(mt-ot),jt=ot-Ut,Ye=It*jt-(Ee-vt*Ut-It*Ut-vt*jt),Ft=De-Ye,q=De-Ft,st[0]=De-(Ft+q)+(q-Ye),ne=Te+Ft,q=ne-Te,ye=Te-(ne-q)+(Ft-q),Ft=ye-Ee,q=ye-Ft,st[1]=ye-(Ft+q)+(q-Ee),Le=ne+Ft,q=Le-ne,st[2]=ne-(Le-q)+(Ft-q),st[3]=Le;let za=M(Pa,Y,4,st,J);return J[za-1]}function et(Z,b,E,I,F,V){let ht=(b-V)*(E-F),dt=(Z-F)*(I-V),$=ht-dt,ot=Math.abs(ht+dt);return Math.abs($)>=D*ot?$:-rt(Z,b,E,I,F,V,ot)}let yt=(Z,b)=>Z.x*b.y-Z.y*b.x,U=(Z,b)=>Z.x*b.x+Z.y*b.y,Q=(Z,b,E)=>{let I=et(Z.x,Z.y,b.x,b.y,E.x,E.y);return I>0?-1:I<0?1:0},nt=Z=>Math.sqrt(U(Z,Z)),tt=(Z,b,E)=>{let I={x:b.x-Z.x,y:b.y-Z.y},F={x:E.x-Z.x,y:E.y-Z.y};return yt(F,I)/nt(F)/nt(I)},_t=(Z,b,E)=>{let I={x:b.x-Z.x,y:b.y-Z.y},F={x:E.x-Z.x,y:E.y-Z.y};return U(F,I)/nt(F)/nt(I)},j=(Z,b,E)=>b.y===0?null:{x:Z.x+b.x/b.y*(E-Z.y),y:E},K=(Z,b,E)=>b.x===0?null:{x:E,y:Z.y+b.y/b.x*(E-Z.x)},lt=(Z,b,E,I)=>{if(b.x===0)return K(E,I,Z.x);if(I.x===0)return K(Z,b,E.x);if(b.y===0)return j(E,I,Z.y);if(I.y===0)return j(Z,b,E.y);let F=yt(b,I);if(F==0)return null;let V={x:E.x-Z.x,y:E.y-Z.y},ht=yt(V,b)/F,dt=yt(V,I)/F,$=Z.x+dt*b.x,ot=E.x+ht*I.x,at=Z.y+dt*b.y,q=E.y+ht*I.y,mt=($+ot)/2,vt=(at+q)/2;return{x:mt,y:vt}};class P{static compare(b,E){let I=P.comparePoints(b.point,E.point);return I!==0?I:(b.point!==E.point&&b.link(E),b.isLeft!==E.isLeft?b.isLeft?1:-1:z.compare(b.segment,E.segment))}static comparePoints(b,E){return b.x<E.x?-1:b.x>E.x?1:b.y<E.y?-1:b.y>E.y?1:0}constructor(b,E){b.events===void 0?b.events=[this]:b.events.push(this),this.point=b,this.isLeft=E}link(b){if(b.point===this.point)throw new Error("Tried to link already linked events");let E=b.point.events;for(let I=0,F=E.length;I<F;I++){let V=E[I];this.point.events.push(V),V.point=this.point}this.checkForConsuming()}checkForConsuming(){let b=this.point.events.length;for(let E=0;E<b;E++){let I=this.point.events[E];if(I.segment.consumedBy===void 0)for(let F=E+1;F<b;F++){let V=this.point.events[F];V.consumedBy===void 0&&I.otherSE.point.events===V.otherSE.point.events&&I.segment.consume(V.segment)}}}getAvailableLinkedEvents(){let b=[];for(let E=0,I=this.point.events.length;E<I;E++){let F=this.point.events[E];F!==this&&!F.segment.ringOut&&F.segment.isInResult()&&b.push(F)}return b}getLeftmostComparator(b){let E=new Map,I=F=>{let V=F.otherSE;E.set(F,{sine:tt(this.point,b.point,V.point),cosine:_t(this.point,b.point,V.point)})};return(F,V)=>{E.has(F)||I(F),E.has(V)||I(V);let{sine:ht,cosine:dt}=E.get(F),{sine:$,cosine:ot}=E.get(V);return ht>=0&&$>=0?dt<ot?1:dt>ot?-1:0:ht<0&&$<0?dt<ot?-1:dt>ot?1:0:$<ht?-1:$>ht?1:0}}}let X=0;class z{static compare(b,E){let I=b.leftSE.point.x,F=E.leftSE.point.x,V=b.rightSE.point.x,ht=E.rightSE.point.x;if(ht<I)return 1;if(V<F)return-1;let dt=b.leftSE.point.y,$=E.leftSE.point.y,ot=b.rightSE.point.y,at=E.rightSE.point.y;if(I<F){if($<dt&&$<ot)return 1;if($>dt&&$>ot)return-1;let q=b.comparePoint(E.leftSE.point);if(q<0)return 1;if(q>0)return-1;let mt=E.comparePoint(b.rightSE.point);return mt!==0?mt:-1}if(I>F){if(dt<$&&dt<at)return-1;if(dt>$&&dt>at)return 1;let q=E.comparePoint(b.leftSE.point);if(q!==0)return q;let mt=b.comparePoint(E.rightSE.point);return mt<0?1:mt>0?-1:1}if(dt<$)return-1;if(dt>$)return 1;if(V<ht){let q=E.comparePoint(b.rightSE.point);if(q!==0)return q}if(V>ht){let q=b.comparePoint(E.rightSE.point);if(q<0)return 1;if(q>0)return-1}if(V!==ht){let q=ot-dt,mt=V-I,vt=at-$,It=ht-F;if(q>mt&&vt<It)return 1;if(q<mt&&vt>It)return-1}return V>ht?1:V<ht||ot<at?-1:ot>at?1:b.id<E.id?-1:b.id>E.id?1:0}constructor(b,E,I,F){this.id=++X,this.leftSE=b,b.segment=this,b.otherSE=E,this.rightSE=E,E.segment=this,E.otherSE=b,this.rings=I,this.windings=F}static fromRing(b,E,I){let F,V,ht,dt=P.comparePoints(b,E);if(dt<0)F=b,V=E,ht=1;else if(dt>0)F=E,V=b,ht=-1;else throw new Error(`Tried to create degenerate segment at [${b.x}, ${b.y}]`);let $=new P(F,!0),ot=new P(V,!1);return new z($,ot,[I],[ht])}replaceRightSE(b){this.rightSE=b,this.rightSE.segment=this,this.rightSE.otherSE=this.leftSE,this.leftSE.otherSE=this.rightSE}bbox(){let b=this.leftSE.point.y,E=this.rightSE.point.y;return{ll:{x:this.leftSE.point.x,y:b<E?b:E},ur:{x:this.rightSE.point.x,y:b>E?b:E}}}vector(){return{x:this.rightSE.point.x-this.leftSE.point.x,y:this.rightSE.point.y-this.leftSE.point.y}}isAnEndpoint(b){return b.x===this.leftSE.point.x&&b.y===this.leftSE.point.y||b.x===this.rightSE.point.x&&b.y===this.rightSE.point.y}comparePoint(b){if(this.isAnEndpoint(b))return 0;let E=this.leftSE.point,I=this.rightSE.point,F=this.vector();if(E.x===I.x)return b.x===E.x?0:b.x<E.x?1:-1;let V=(b.y-E.y)/F.y,ht=E.x+V*F.x;if(b.x===ht)return 0;let dt=(b.x-E.x)/F.x,$=E.y+dt*F.y;return b.y===$?0:b.y<$?-1:1}getIntersection(b){let E=this.bbox(),I=b.bbox(),F=g(E,I);if(F===null)return null;let V=this.leftSE.point,ht=this.rightSE.point,dt=b.leftSE.point,$=b.rightSE.point,ot=x(E,dt)&&this.comparePoint(dt)===0,at=x(I,V)&&b.comparePoint(V)===0,q=x(E,$)&&this.comparePoint($)===0,mt=x(I,ht)&&b.comparePoint(ht)===0;if(at&&ot)return mt&&!q?ht:!mt&&q?$:null;if(at)return q&&V.x===$.x&&V.y===$.y?null:V;if(ot)return mt&&ht.x===dt.x&&ht.y===dt.y?null:dt;if(mt&&q)return null;if(mt)return ht;if(q)return $;let vt=lt(V,this.vector(),dt,b.vector());return vt===null||!x(F,vt)?null:k.round(vt.x,vt.y)}split(b){let E=[],I=b.events!==void 0,F=new P(b,!0),V=new P(b,!1),ht=this.rightSE;this.replaceRightSE(V),E.push(V),E.push(F);let dt=new z(F,ht,this.rings.slice(),this.windings.slice());return P.comparePoints(dt.leftSE.point,dt.rightSE.point)>0&&dt.swapEvents(),P.comparePoints(this.leftSE.point,this.rightSE.point)>0&&this.swapEvents(),I&&(F.checkForConsuming(),V.checkForConsuming()),E}swapEvents(){let b=this.rightSE;this.rightSE=this.leftSE,this.leftSE=b,this.leftSE.isLeft=!0,this.rightSE.isLeft=!1;for(let E=0,I=this.windings.length;E<I;E++)this.windings[E]*=-1}consume(b){let E=this,I=b;for(;E.consumedBy;)E=E.consumedBy;for(;I.consumedBy;)I=I.consumedBy;let F=z.compare(E,I);if(F!==0){if(F>0){let V=E;E=I,I=V}if(E.prev===I){let V=E;E=I,I=V}for(let V=0,ht=I.rings.length;V<ht;V++){let dt=I.rings[V],$=I.windings[V],ot=E.rings.indexOf(dt);ot===-1?(E.rings.push(dt),E.windings.push($)):E.windings[ot]+=$}I.rings=null,I.windings=null,I.consumedBy=E,I.leftSE.consumedBy=E.leftSE,I.rightSE.consumedBy=E.rightSE}}prevInResult(){return this._prevInResult!==void 0?this._prevInResult:(this.prev?this.prev.isInResult()?this._prevInResult=this.prev:this._prevInResult=this.prev.prevInResult():this._prevInResult=null,this._prevInResult)}beforeState(){if(this._beforeState!==void 0)return this._beforeState;if(!this.prev)this._beforeState={rings:[],windings:[],multiPolys:[]};else{let b=this.prev.consumedBy||this.prev;this._beforeState=b.afterState()}return this._beforeState}afterState(){if(this._afterState!==void 0)return this._afterState;let b=this.beforeState();this._afterState={rings:b.rings.slice(0),windings:b.windings.slice(0),multiPolys:[]};let E=this._afterState.rings,I=this._afterState.windings,F=this._afterState.multiPolys;for(let dt=0,$=this.rings.length;dt<$;dt++){let ot=this.rings[dt],at=this.windings[dt],q=E.indexOf(ot);q===-1?(E.push(ot),I.push(at)):I[q]+=at}let V=[],ht=[];for(let dt=0,$=E.length;dt<$;dt++){if(I[dt]===0)continue;let ot=E[dt],at=ot.poly;if(ht.indexOf(at)===-1)if(ot.isExterior)V.push(at);else{ht.indexOf(at)===-1&&ht.push(at);let q=V.indexOf(ot.poly);q!==-1&&V.splice(q,1)}}for(let dt=0,$=V.length;dt<$;dt++){let ot=V[dt].multiPoly;F.indexOf(ot)===-1&&F.push(ot)}return this._afterState}isInResult(){if(this.consumedBy)return!1;if(this._isInResult!==void 0)return this._isInResult;let b=this.beforeState().multiPolys,E=this.afterState().multiPolys;switch(St.type){case"union":{let I=b.length===0,F=E.length===0;this._isInResult=I!==F;break}case"intersection":{let I,F;b.length<E.length?(I=b.length,F=E.length):(I=E.length,F=b.length),this._isInResult=F===St.numMultiPolys&&I<F;break}case"xor":{let I=Math.abs(b.length-E.length);this._isInResult=I%2===1;break}case"difference":{let I=F=>F.length===1&&F[0].isSubject;this._isInResult=I(b)!==I(E);break}default:throw new Error(`Unrecognized operation type found ${St.type}`)}return this._isInResult}}class ft{constructor(b,E,I){if(!Array.isArray(b)||b.length===0)throw new Error("Input geometry is not a valid Polygon or MultiPolygon");if(this.poly=E,this.isExterior=I,this.segments=[],typeof b[0][0]!="number"||typeof b[0][1]!="number")throw new Error("Input geometry is not a valid Polygon or MultiPolygon");let F=k.round(b[0][0],b[0][1]);this.bbox={ll:{x:F.x,y:F.y},ur:{x:F.x,y:F.y}};let V=F;for(let ht=1,dt=b.length;ht<dt;ht++){if(typeof b[ht][0]!="number"||typeof b[ht][1]!="number")throw new Error("Input geometry is not a valid Polygon or MultiPolygon");let $=k.round(b[ht][0],b[ht][1]);$.x===V.x&&$.y===V.y||(this.segments.push(z.fromRing(V,$,this)),$.x<this.bbox.ll.x&&(this.bbox.ll.x=$.x),$.y<this.bbox.ll.y&&(this.bbox.ll.y=$.y),$.x>this.bbox.ur.x&&(this.bbox.ur.x=$.x),$.y>this.bbox.ur.y&&(this.bbox.ur.y=$.y),V=$)}(F.x!==V.x||F.y!==V.y)&&this.segments.push(z.fromRing(V,F,this))}getSweepEvents(){let b=[];for(let E=0,I=this.segments.length;E<I;E++){let F=this.segments[E];b.push(F.leftSE),b.push(F.rightSE)}return b}}class pt{constructor(b,E){if(!Array.isArray(b))throw new Error("Input geometry is not a valid Polygon or MultiPolygon");this.exteriorRing=new ft(b[0],this,!0),this.bbox={ll:{x:this.exteriorRing.bbox.ll.x,y:this.exteriorRing.bbox.ll.y},ur:{x:this.exteriorRing.bbox.ur.x,y:this.exteriorRing.bbox.ur.y}},this.interiorRings=[];for(let I=1,F=b.length;I<F;I++){let V=new ft(b[I],this,!1);V.bbox.ll.x<this.bbox.ll.x&&(this.bbox.ll.x=V.bbox.ll.x),V.bbox.ll.y<this.bbox.ll.y&&(this.bbox.ll.y=V.bbox.ll.y),V.bbox.ur.x>this.bbox.ur.x&&(this.bbox.ur.x=V.bbox.ur.x),V.bbox.ur.y>this.bbox.ur.y&&(this.bbox.ur.y=V.bbox.ur.y),this.interiorRings.push(V)}this.multiPoly=E}getSweepEvents(){let b=this.exteriorRing.getSweepEvents();for(let E=0,I=this.interiorRings.length;E<I;E++){let F=this.interiorRings[E].getSweepEvents();for(let V=0,ht=F.length;V<ht;V++)b.push(F[V])}return b}}class Tt{constructor(b,E){if(!Array.isArray(b))throw new Error("Input geometry is not a valid Polygon or MultiPolygon");try{typeof b[0][0][0]=="number"&&(b=[b])}catch{}this.polys=[],this.bbox={ll:{x:Number.POSITIVE_INFINITY,y:Number.POSITIVE_INFINITY},ur:{x:Number.NEGATIVE_INFINITY,y:Number.NEGATIVE_INFINITY}};for(let I=0,F=b.length;I<F;I++){let V=new pt(b[I],this);V.bbox.ll.x<this.bbox.ll.x&&(this.bbox.ll.x=V.bbox.ll.x),V.bbox.ll.y<this.bbox.ll.y&&(this.bbox.ll.y=V.bbox.ll.y),V.bbox.ur.x>this.bbox.ur.x&&(this.bbox.ur.x=V.bbox.ur.x),V.bbox.ur.y>this.bbox.ur.y&&(this.bbox.ur.y=V.bbox.ur.y),this.polys.push(V)}this.isSubject=E}getSweepEvents(){let b=[];for(let E=0,I=this.polys.length;E<I;E++){let F=this.polys[E].getSweepEvents();for(let V=0,ht=F.length;V<ht;V++)b.push(F[V])}return b}}class bt{static factory(b){let E=[];for(let I=0,F=b.length;I<F;I++){let V=b[I];if(!V.isInResult()||V.ringOut)continue;let ht=null,dt=V.leftSE,$=V.rightSE,ot=[dt],at=dt.point,q=[];for(;ht=dt,dt=$,ot.push(dt),dt.point!==at;)for(;;){let mt=dt.getAvailableLinkedEvents();if(mt.length===0){let Ut=ot[0].point,jt=ot[ot.length-1].point;throw new Error(`Unable to complete output ring starting at [${Ut.x}, ${Ut.y}]. Last matching segment found ends at [${jt.x}, ${jt.y}].`)}if(mt.length===1){$=mt[0].otherSE;break}let vt=null;for(let Ut=0,jt=q.length;Ut<jt;Ut++)if(q[Ut].point===dt.point){vt=Ut;break}if(vt!==null){let Ut=q.splice(vt)[0],jt=ot.splice(Ut.index);jt.unshift(jt[0].otherSE),E.push(new bt(jt.reverse()));continue}q.push({index:ot.length,point:dt.point});let It=dt.getLeftmostComparator(ht);$=mt.sort(It)[0].otherSE;break}E.push(new bt(ot))}return E}constructor(b){this.events=b;for(let E=0,I=b.length;E<I;E++)b[E].segment.ringOut=this;this.poly=null}getGeom(){let b=this.events[0].point,E=[b];for(let ot=1,at=this.events.length-1;ot<at;ot++){let q=this.events[ot].point,mt=this.events[ot+1].point;Q(q,b,mt)!==0&&(E.push(q),b=q)}if(E.length===1)return null;let I=E[0],F=E[1];Q(I,b,F)===0&&E.shift(),E.push(E[0]);let V=this.isExteriorRing()?1:-1,ht=this.isExteriorRing()?0:E.length-1,dt=this.isExteriorRing()?E.length:-1,$=[];for(let ot=ht;ot!=dt;ot+=V)$.push([E[ot].x,E[ot].y]);return $}isExteriorRing(){if(this._isExteriorRing===void 0){let b=this.enclosingRing();this._isExteriorRing=b?!b.isExteriorRing():!0}return this._isExteriorRing}enclosingRing(){return this._enclosingRing===void 0&&(this._enclosingRing=this._calcEnclosingRing()),this._enclosingRing}_calcEnclosingRing(){let b=this.events[0];for(let F=1,V=this.events.length;F<V;F++){let ht=this.events[F];P.compare(b,ht)>0&&(b=ht)}let E=b.segment.prevInResult(),I=E?E.prevInResult():null;for(;;){if(!E)return null;if(!I)return E.ringOut;if(I.ringOut!==E.ringOut)return I.ringOut.enclosingRing()!==E.ringOut?E.ringOut:E.ringOut.enclosingRing();E=I.prevInResult(),I=E?E.prevInResult():null}}}class At{constructor(b){this.exteriorRing=b,b.poly=this,this.interiorRings=[]}addInterior(b){this.interiorRings.push(b),b.poly=this}getGeom(){let b=[this.exteriorRing.getGeom()];if(b[0]===null)return null;for(let E=0,I=this.interiorRings.length;E<I;E++){let F=this.interiorRings[E].getGeom();F!==null&&b.push(F)}return b}}class Ct{constructor(b){this.rings=b,this.polys=this._composePolys(b)}getGeom(){let b=[];for(let E=0,I=this.polys.length;E<I;E++){let F=this.polys[E].getGeom();F!==null&&b.push(F)}return b}_composePolys(b){let E=[];for(let I=0,F=b.length;I<F;I++){let V=b[I];if(!V.poly)if(V.isExteriorRing())E.push(new At(V));else{let ht=V.enclosingRing();ht.poly||E.push(new At(ht)),ht.poly.addInterior(V)}}return E}}class H{constructor(b){let E=arguments.length>1&&arguments[1]!==void 0?arguments[1]:z.compare;this.queue=b,this.tree=new l(E),this.segments=[]}process(b){let E=b.segment,I=[];if(b.consumedBy)return b.isLeft?this.queue.remove(b.otherSE):this.tree.remove(E),I;let F=b.isLeft?this.tree.add(E):this.tree.find(E);if(!F)throw new Error(`Unable to find segment #${E.id} [${E.leftSE.point.x}, ${E.leftSE.point.y}] -> [${E.rightSE.point.x}, ${E.rightSE.point.y}] in SweepLine tree.`);let V=F,ht=F,dt,$;for(;dt===void 0;)V=this.tree.prev(V),V===null?dt=null:V.key.consumedBy===void 0&&(dt=V.key);for(;$===void 0;)ht=this.tree.next(ht),ht===null?$=null:ht.key.consumedBy===void 0&&($=ht.key);if(b.isLeft){let ot=null;if(dt){let q=dt.getIntersection(E);if(q!==null&&(E.isAnEndpoint(q)||(ot=q),!dt.isAnEndpoint(q))){let mt=this._splitSafely(dt,q);for(let vt=0,It=mt.length;vt<It;vt++)I.push(mt[vt])}}let at=null;if($){let q=$.getIntersection(E);if(q!==null&&(E.isAnEndpoint(q)||(at=q),!$.isAnEndpoint(q))){let mt=this._splitSafely($,q);for(let vt=0,It=mt.length;vt<It;vt++)I.push(mt[vt])}}if(ot!==null||at!==null){let q=null;ot===null?q=at:at===null?q=ot:q=P.comparePoints(ot,at)<=0?ot:at,this.queue.remove(E.rightSE),I.push(E.rightSE);let mt=E.split(q);for(let vt=0,It=mt.length;vt<It;vt++)I.push(mt[vt])}I.length>0?(this.tree.remove(E),I.push(b)):(this.segments.push(E),E.prev=dt)}else{if(dt&&$){let ot=dt.getIntersection($);if(ot!==null){if(!dt.isAnEndpoint(ot)){let at=this._splitSafely(dt,ot);for(let q=0,mt=at.length;q<mt;q++)I.push(at[q])}if(!$.isAnEndpoint(ot)){let at=this._splitSafely($,ot);for(let q=0,mt=at.length;q<mt;q++)I.push(at[q])}}}this.tree.remove(E)}return I}_splitSafely(b,E){this.tree.remove(b);let I=b.rightSE;this.queue.remove(I);let F=b.split(E);return F.push(I),b.consumedBy===void 0&&this.tree.add(b),F}}let C=typeof process<"u"&&process.env.POLYGON_CLIPPING_MAX_QUEUE_SIZE||1e6,ut=typeof process<"u"&&process.env.POLYGON_CLIPPING_MAX_SWEEPLINE_SEGMENTS||1e6;class Mt{run(b,E,I){St.type=b,k.reset();let F=[new Tt(E,!0)];for(let q=0,mt=I.length;q<mt;q++)F.push(new Tt(I[q],!1));if(St.numMultiPolys=F.length,St.type==="difference"){let q=F[0],mt=1;for(;mt<F.length;)g(F[mt].bbox,q.bbox)!==null?mt++:F.splice(mt,1)}if(St.type==="intersection")for(let q=0,mt=F.length;q<mt;q++){let vt=F[q];for(let It=q+1,Ut=F.length;It<Ut;It++)if(g(vt.bbox,F[It].bbox)===null)return[]}let V=new l(P.compare);for(let q=0,mt=F.length;q<mt;q++){let vt=F[q].getSweepEvents();for(let It=0,Ut=vt.length;It<Ut;It++)if(V.insert(vt[It]),V.size>C)throw new Error("Infinite loop when putting segment endpoints in a priority queue (queue size too big).")}let ht=new H(V),dt=V.size,$=V.pop();for(;$;){let q=$.key;if(V.size===dt){let vt=q.segment;throw new Error(`Unable to pop() ${q.isLeft?"left":"right"} SweepEvent [${q.point.x}, ${q.point.y}] from segment #${vt.id} [${vt.leftSE.point.x}, ${vt.leftSE.point.y}] -> [${vt.rightSE.point.x}, ${vt.rightSE.point.y}] from queue.`)}if(V.size>C)throw new Error("Infinite loop when passing sweep line over endpoints (queue size too big).");if(ht.segments.length>ut)throw new Error("Infinite loop when passing sweep line over endpoints (too many sweep line segments).");let mt=ht.process(q);for(let vt=0,It=mt.length;vt<It;vt++){let Ut=mt[vt];Ut.consumedBy===void 0&&V.insert(Ut)}dt=V.size,$=V.pop()}k.reset();let ot=bt.factory(ht.segments);return new Ct(ot).getGeom()}}let St=new Mt;var Wt={union:function(Z){for(var b=arguments.length,E=new Array(b>1?b-1:0),I=1;I<b;I++)E[I-1]=arguments[I];return St.run("union",Z,E)},intersection:function(Z){for(var b=arguments.length,E=new Array(b>1?b-1:0),I=1;I<b;I++)E[I-1]=arguments[I];return St.run("intersection",Z,E)},xor:function(Z){for(var b=arguments.length,E=new Array(b>1?b-1:0),I=1;I<b;I++)E[I-1]=arguments[I];return St.run("xor",Z,E)},difference:function(Z){for(var b=arguments.length,E=new Array(b>1?b-1:0),I=1;I<b;I++)E[I-1]=arguments[I];return St.run("difference",Z,E)}};return Wt}))});var Ia=(n,t)=>{try{return n.getItem(t)||""}catch{return""}},xp=Ia(localStorage,"lns_api")||"https://lnstatik-api.lnstatika.workers.dev/api";function yp(n=!0){let t=n?{"Content-Type":"application/json"}:{},e=Ia(sessionStorage,"lns_tok"),i=Ia(sessionStorage,"lns_viewas");return e&&(t.Authorization="Bearer "+e),i&&(t["X-View-As"]=i),t}async function or(n,t={}){let e;try{e=await fetch(xp+n,Object.assign({headers:yp(!!t.body)},t))}catch{throw new Error("server Tectumu je nedostupn\xFD \u2013 skontroluj pripojenie")}if(e.status===401)try{parent.postMessage({type:"lnsvaz-auth"},"*")}catch{}return e}var $r={},Vh=0;async function Gh(){try{let n=await or("/vaz/kniznica");n.ok&&($r=await n.json()||{})}catch(n){console.warn(n)}return $r}var Wr=()=>$r;function Di(){clearTimeout(Vh),Vh=setTimeout(async()=>{try{let n=await or("/vaz/kniznica",{method:"PUT",body:JSON.stringify($r)});if(!n.ok){let t=await n.json().catch(()=>({}));alert("Datab\xE1za spojov sa neulo\u017Eila: "+(t.error||n.status))}}catch(n){alert("Datab\xE1za spojov sa neulo\u017Eila: "+n.message)}},500)}var zn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},es={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},vp=0,$h=1,_p=2;var id=1,bp=2,Zn=3,Si=0,dn=1,Nn=2,Mi=0,ks=1,Wh=2,Xh=3,jh=4,Mp=5,Vi=100,Ep=101,wp=102,Sp=103,Tp=104,Ap=200,kp=201,Rp=202,Cp=203,pl=204,ml=205,Pp=206,zp=207,Ip=208,Dp=209,Lp=210,Op=211,Np=212,Up=213,Fp=214,gl=0,xl=1,yl=2,Is=3,vl=4,_l=5,bl=6,Ml=7,sd=0,Bp=1,Hp=2,Ei=0,Vp=1,Gp=2,$p=3,Wp=4,Xp=5,jp=6,Yp=7;var rd=300,Ds=301,Ls=302,El=303,wl=304,Jo=306,Os=1e3,$i=1001,Sl=1002,Rn=1003,Zp=1004;var Xr=1005;var Un=1006,Da=1007;var Wi=1008;var Qn=1009,od=1010,ad=1011,yr=1012,Uc=1013,Xi=1014,Kn=1015,kr=1016,Fc=1017,Bc=1018,Ns=1020,ld=35902,cd=1021,hd=1022,kn=1023,ud=1024,dd=1025,Rs=1026,Us=1027,fd=1028,Hc=1029,pd=1030,Vc=1031;var Gc=1033,Eo=33776,wo=33777,So=33778,To=33779,Tl=35840,Al=35841,kl=35842,Rl=35843,Cl=36196,Pl=37492,zl=37496,Il=37808,Dl=37809,Ll=37810,Ol=37811,Nl=37812,Ul=37813,Fl=37814,Bl=37815,Hl=37816,Vl=37817,Gl=37818,$l=37819,Wl=37820,Xl=37821,Ao=36492,jl=36494,Yl=36495,md=36283,Zl=36284,Kl=36285,ql=36286;var ko=2300,Jl=2301,La=2302,Yh=2400,Zh=2401,Kh=2402;var Kp=3200,qp=3201;var gd=0,Jp=1,_i="",rn="srgb",js="srgb-linear",Qo="linear",pe="srgb";var us=7680;var qh=519,Qp=512,tm=513,em=514,xd=515,nm=516,im=517,sm=518,rm=519,Jh=35044;var Qh="300 es",qn=2e3,Ro=2001,ti=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],tu=1234567,Cs=Math.PI/180,vr=180/Math.PI;function ns(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(qe[n&255]+qe[n>>8&255]+qe[n>>16&255]+qe[n>>24&255]+"-"+qe[t&255]+qe[t>>8&255]+"-"+qe[t>>16&15|64]+qe[t>>24&255]+"-"+qe[e&63|128]+qe[e>>8&255]+"-"+qe[e>>16&255]+qe[e>>24&255]+qe[i&255]+qe[i>>8&255]+qe[i>>16&255]+qe[i>>24&255]).toLowerCase()}function He(n,t,e){return Math.max(t,Math.min(e,n))}function $c(n,t){return(n%t+t)%t}function om(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function am(n,t,e){return n!==t?(e-n)/(t-n):0}function pr(n,t,e){return(1-e)*n+e*t}function lm(n,t,e,i){return pr(n,t,1-Math.exp(-e*i))}function cm(n,t=1){return t-Math.abs($c(n,t*2)-t)}function hm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function um(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function dm(n,t){return n+Math.floor(Math.random()*(t-n+1))}function fm(n,t){return n+Math.random()*(t-n)}function pm(n){return n*(.5-Math.random())}function mm(n){n!==void 0&&(tu=n);let t=tu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function gm(n){return n*Cs}function xm(n){return n*vr}function ym(n){return(n&n-1)===0&&n!==0}function vm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function _m(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function bm(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),u=r((t+i)/2),h=o((t+i)/2),f=r((t-i)/2),c=o((t-i)/2),d=r((i-t)/2),m=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*f,l*c,a*u);break;case"YZY":n.set(l*c,a*h,l*f,a*u);break;case"ZXZ":n.set(l*f,l*c,a*h,a*u);break;case"XZX":n.set(a*h,l*m,l*d,a*u);break;case"YXY":n.set(l*d,a*h,l*m,a*u);break;case"ZYZ":n.set(l*m,l*d,a*h,a*u);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ss(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function nn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var yd={DEG2RAD:Cs,RAD2DEG:vr,generateUUID:ns,clamp:He,euclideanModulo:$c,mapLinear:om,inverseLerp:am,lerp:pr,damp:lm,pingpong:cm,smoothstep:hm,smootherstep:um,randInt:dm,randFloat:fm,randFloatSpread:pm,seededRandom:mm,degToRad:gm,radToDeg:xm,isPowerOfTwo:ym,ceilPowerOfTwo:vm,floorPowerOfTwo:_m,setQuaternionFromProperEuler:bm,normalize:nn,denormalize:Ss},Pt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(He(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qt=class n{constructor(t,e,i,s,r,o,a,l,u){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,u)}set(t,e,i,s,r,o,a,l,u){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],u=i[1],h=i[4],f=i[7],c=i[2],d=i[5],m=i[8],x=s[0],g=s[3],p=s[6],_=s[1],v=s[4],y=s[7],S=s[2],k=s[5],R=s[8];return r[0]=o*x+a*_+l*S,r[3]=o*g+a*v+l*k,r[6]=o*p+a*y+l*R,r[1]=u*x+h*_+f*S,r[4]=u*g+h*v+f*k,r[7]=u*p+h*y+f*R,r[2]=c*x+d*_+m*S,r[5]=c*g+d*v+m*k,r[8]=c*p+d*y+m*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],u=t[7],h=t[8];return e*o*h-e*a*u-i*r*h+i*a*l+s*r*u-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],u=t[7],h=t[8],f=h*o-a*u,c=a*l-h*r,d=u*r-o*l,m=e*f+i*c+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=f*x,t[1]=(s*u-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=c*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(i*l-u*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),u=Math.sin(r);return this.set(i*l,i*u,-i*(l*o+u*a)+o+t,-s*u,s*l,-s*(-u*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Oa.makeScale(t,e)),this}rotate(t){return this.premultiply(Oa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Oa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Oa=new qt;function vd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Co(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Mm(){let n=Co("canvas");return n.style.display="block",n}var eu={};function dr(n){n in eu||(eu[n]=!0,console.warn(n))}function Em(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function wm(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Sm(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var se={enabled:!0,workingColorSpace:js,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===pe&&(n.r=Jn(n.r),n.g=Jn(n.g),n.b=Jn(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===pe&&(n.r=Ps(n.r),n.g=Ps(n.g),n.b=Ps(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===_i?Qo:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Jn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ps(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var nu=[.64,.33,.3,.6,.15,.06],iu=[.2126,.7152,.0722],su=[.3127,.329],ru=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ou=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);se.define({[js]:{primaries:nu,whitePoint:su,transfer:Qo,toXYZ:ru,fromXYZ:ou,luminanceCoefficients:iu,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:nu,whitePoint:su,transfer:pe,toXYZ:ru,fromXYZ:ou,luminanceCoefficients:iu,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}});var ds,Ql=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ds===void 0&&(ds=Co("canvas")),ds.width=t.width,ds.height=t.height;let i=ds.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=ds}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Co("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Jn(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Jn(e[i]/255)*255):e[i]=Jn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Tm=0,Po=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=ns(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Na(s[o].image)):r.push(Na(s[o]))}else r=Na(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Na(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ql.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Am=0,fn=class n extends ti{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=$i,s=$i,r=Un,o=Wi,a=kn,l=Qn,u=n.DEFAULT_ANISOTROPY,h=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=ns(),this.name="",this.source=new Po(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Pt(0,0),this.repeat=new Pt(1,1),this.center=new Pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==rd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Os:t.x=t.x-Math.floor(t.x);break;case $i:t.x=t.x<0?0:1;break;case Sl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Os:t.y=t.y-Math.floor(t.y);break;case $i:t.y=t.y<0?0:1;break;case Sl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=rd;fn.DEFAULT_ANISOTROPY=1;var ke=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,u=l[0],h=l[4],f=l[8],c=l[1],d=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-c)<.01&&Math.abs(f-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+c)<.1&&Math.abs(f+x)<.1&&Math.abs(m+g)<.1&&Math.abs(u+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(u+1)/2,y=(d+1)/2,S=(p+1)/2,k=(h+c)/4,R=(f+x)/4,L=(m+g)/4;return v>y&&v>S?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=k/i,r=R/i):y>S?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=k/s,r=L/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=R/r,s=L/r),this.set(i,s,r,e),this}let _=Math.sqrt((g-m)*(g-m)+(f-x)*(f-x)+(c-h)*(c-h));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(f-x)/_,this.z=(c-h)/_,this.w=Math.acos((u+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},tc=class extends ti{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ke(0,0,t,e),this.scissorTest=!1,this.viewport=new ke(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new fn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Po(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ei=class extends tc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},zo=class extends fn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ec=class extends fn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],u=i[s+1],h=i[s+2],f=i[s+3],c=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=u,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=c,t[e+1]=d,t[e+2]=m,t[e+3]=x;return}if(f!==x||l!==c||u!==d||h!==m){let g=1-a,p=l*c+u*d+h*m+f*x,_=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let S=Math.sqrt(v),k=Math.atan2(S,p*_);g=Math.sin(g*k)/S,a=Math.sin(a*k)/S}let y=a*_;if(l=l*g+c*y,u=u*g+d*y,h=h*g+m*y,f=f*g+x*y,g===1-a){let S=1/Math.sqrt(l*l+u*u+h*h+f*f);l*=S,u*=S,h*=S,f*=S}}t[e]=l,t[e+1]=u,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],u=i[s+2],h=i[s+3],f=r[o],c=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+h*f+l*d-u*c,t[e+1]=l*m+h*c+u*f-a*d,t[e+2]=u*m+h*d+a*c-l*f,t[e+3]=h*m-a*f-l*c-u*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,u=a(i/2),h=a(s/2),f=a(r/2),c=l(i/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=c*h*f+u*d*m,this._y=u*d*f-c*h*m,this._z=u*h*m+c*d*f,this._w=u*h*f-c*d*m;break;case"YXZ":this._x=c*h*f+u*d*m,this._y=u*d*f-c*h*m,this._z=u*h*m-c*d*f,this._w=u*h*f+c*d*m;break;case"ZXY":this._x=c*h*f-u*d*m,this._y=u*d*f+c*h*m,this._z=u*h*m+c*d*f,this._w=u*h*f-c*d*m;break;case"ZYX":this._x=c*h*f-u*d*m,this._y=u*d*f+c*h*m,this._z=u*h*m-c*d*f,this._w=u*h*f+c*d*m;break;case"YZX":this._x=c*h*f+u*d*m,this._y=u*d*f+c*h*m,this._z=u*h*m-c*d*f,this._w=u*h*f-c*d*m;break;case"XZY":this._x=c*h*f-u*d*m,this._y=u*d*f-c*h*m,this._z=u*h*m+c*d*f,this._w=u*h*f+c*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],u=e[2],h=e[6],f=e[10],c=i+a+f;if(c>0){let d=.5/Math.sqrt(c+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-u)*d,this._z=(o-s)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+u)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(r-u)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(o-s)/d,this._x=(r+u)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(He(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,u=e._z,h=e._w;return this._x=i*h+o*a+s*u-r*l,this._y=s*h+o*l+r*a-i*u,this._z=r*h+o*u+i*l-s*a,this._w=o*h-i*a-s*l-r*u,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let u=Math.sqrt(l),h=Math.atan2(u,a),f=Math.sin((1-e)*h)/u,c=Math.sin(e*h)/u;return this._w=o*f+this._w*c,this._x=i*f+this._x*c,this._y=s*f+this._y*c,this._z=r*f+this._z*c,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},it=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(au.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(au.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,u=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+l*u+o*f-a*h,this.y=i+l*h+a*u-r*f,this.z=s+l*f+r*h-o*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ua.copy(this).projectOnVector(t),this.sub(Ua)}reflect(t){return this.sub(Ua.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(He(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ua=new it,au=new Cn,ni=class{constructor(t=new it(1/0,1/0,1/0),e=new it(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,wn):wn.fromBufferAttribute(r,o),wn.applyMatrix4(t.matrixWorld),this.expandByPoint(wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),jr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),jr.copy(i.boundingBox)),jr.applyMatrix4(t.matrixWorld),this.union(jr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,wn),wn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ar),Yr.subVectors(this.max,ar),fs.subVectors(t.a,ar),ps.subVectors(t.b,ar),ms.subVectors(t.c,ar),pi.subVectors(ps,fs),mi.subVectors(ms,ps),Li.subVectors(fs,ms);let e=[0,-pi.z,pi.y,0,-mi.z,mi.y,0,-Li.z,Li.y,pi.z,0,-pi.x,mi.z,0,-mi.x,Li.z,0,-Li.x,-pi.y,pi.x,0,-mi.y,mi.x,0,-Li.y,Li.x,0];return!Fa(e,fs,ps,ms,Yr)||(e=[1,0,0,0,1,0,0,0,1],!Fa(e,fs,ps,ms,Yr))?!1:(Zr.crossVectors(pi,mi),e=[Zr.x,Zr.y,Zr.z],Fa(e,fs,ps,ms,Yr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints($n),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},$n=[new it,new it,new it,new it,new it,new it,new it,new it],wn=new it,jr=new ni,fs=new it,ps=new it,ms=new it,pi=new it,mi=new it,Li=new it,ar=new it,Yr=new it,Zr=new it,Oi=new it;function Fa(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Oi.fromArray(n,r);let a=s.x*Math.abs(Oi.x)+s.y*Math.abs(Oi.y)+s.z*Math.abs(Oi.z),l=t.dot(Oi),u=e.dot(Oi),h=i.dot(Oi);if(Math.max(-Math.max(l,u,h),Math.min(l,u,h))>a)return!1}return!0}var km=new ni,lr=new it,Ba=new it,Fs=class{constructor(t=new it,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):km.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;lr.subVectors(t,this.center);let e=lr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(lr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ba.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(lr.copy(t.center).add(Ba)),this.expandByPoint(lr.copy(t.center).sub(Ba))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Wn=new it,Ha=new it,Kr=new it,gi=new it,Va=new it,qr=new it,Ga=new it,ji=class{constructor(t=new it,e=new it(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Wn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Wn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Wn.copy(this.origin).addScaledVector(this.direction,e),Wn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ha.copy(t).add(e).multiplyScalar(.5),Kr.copy(e).sub(t).normalize(),gi.copy(this.origin).sub(Ha);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Kr),a=gi.dot(this.direction),l=-gi.dot(Kr),u=gi.lengthSq(),h=Math.abs(1-o*o),f,c,d,m;if(h>0)if(f=o*l-a,c=o*a-l,m=r*h,f>=0)if(c>=-m)if(c<=m){let x=1/h;f*=x,c*=x,d=f*(f+o*c+2*a)+c*(o*f+c+2*l)+u}else c=r,f=Math.max(0,-(o*c+a)),d=-f*f+c*(c+2*l)+u;else c=-r,f=Math.max(0,-(o*c+a)),d=-f*f+c*(c+2*l)+u;else c<=-m?(f=Math.max(0,-(-o*r+a)),c=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+c*(c+2*l)+u):c<=m?(f=0,c=Math.min(Math.max(-r,-l),r),d=c*(c+2*l)+u):(f=Math.max(0,-(o*r+a)),c=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+c*(c+2*l)+u);else c=o>0?-r:r,f=Math.max(0,-(o*c+a)),d=-f*f+c*(c+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ha).addScaledVector(Kr,c),d}intersectSphere(t,e){Wn.subVectors(t.center,this.origin);let i=Wn.dot(this.direction),s=Wn.dot(Wn)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,u=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,c=this.origin;return u>=0?(i=(t.min.x-c.x)*u,s=(t.max.x-c.x)*u):(i=(t.max.x-c.x)*u,s=(t.min.x-c.x)*u),h>=0?(r=(t.min.y-c.y)*h,o=(t.max.y-c.y)*h):(r=(t.max.y-c.y)*h,o=(t.min.y-c.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-c.z)*f,l=(t.max.z-c.z)*f):(a=(t.max.z-c.z)*f,l=(t.min.z-c.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Wn)!==null}intersectTriangle(t,e,i,s,r){Va.subVectors(e,t),qr.subVectors(i,t),Ga.crossVectors(Va,qr);let o=this.direction.dot(Ga),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;gi.subVectors(this.origin,t);let l=a*this.direction.dot(qr.crossVectors(gi,qr));if(l<0)return null;let u=a*this.direction.dot(Va.cross(gi));if(u<0||l+u>o)return null;let h=-a*gi.dot(Ga);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},re=class n{constructor(t,e,i,s,r,o,a,l,u,h,f,c,d,m,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,u,h,f,c,d,m,x,g)}set(t,e,i,s,r,o,a,l,u,h,f,c,d,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=u,p[6]=h,p[10]=f,p[14]=c,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/gs.setFromMatrixColumn(t,0).length(),r=1/gs.setFromMatrixColumn(t,1).length(),o=1/gs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),u=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let c=o*h,d=o*f,m=a*h,x=a*f;e[0]=l*h,e[4]=-l*f,e[8]=u,e[1]=d+m*u,e[5]=c-x*u,e[9]=-a*l,e[2]=x-c*u,e[6]=m+d*u,e[10]=o*l}else if(t.order==="YXZ"){let c=l*h,d=l*f,m=u*h,x=u*f;e[0]=c+x*a,e[4]=m*a-d,e[8]=o*u,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=x+c*a,e[10]=o*l}else if(t.order==="ZXY"){let c=l*h,d=l*f,m=u*h,x=u*f;e[0]=c-x*a,e[4]=-o*f,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=x-c*a,e[2]=-o*u,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let c=o*h,d=o*f,m=a*h,x=a*f;e[0]=l*h,e[4]=m*u-d,e[8]=c*u+x,e[1]=l*f,e[5]=x*u+c,e[9]=d*u-m,e[2]=-u,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let c=o*l,d=o*u,m=a*l,x=a*u;e[0]=l*h,e[4]=x-c*f,e[8]=m*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-u*h,e[6]=d*f+m,e[10]=c-x*f}else if(t.order==="XZY"){let c=o*l,d=o*u,m=a*l,x=a*u;e[0]=l*h,e[4]=-f,e[8]=u*h,e[1]=c*f+x,e[5]=o*h,e[9]=d*f-m,e[2]=m*f-d,e[6]=a*h,e[10]=x*f+c}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Rm,t,Cm)}lookAt(t,e,i){let s=this.elements;return gn.subVectors(t,e),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),xi.crossVectors(i,gn),xi.lengthSq()===0&&(Math.abs(i.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),xi.crossVectors(i,gn)),xi.normalize(),Jr.crossVectors(gn,xi),s[0]=xi.x,s[4]=Jr.x,s[8]=gn.x,s[1]=xi.y,s[5]=Jr.y,s[9]=gn.y,s[2]=xi.z,s[6]=Jr.z,s[10]=gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],u=i[12],h=i[1],f=i[5],c=i[9],d=i[13],m=i[2],x=i[6],g=i[10],p=i[14],_=i[3],v=i[7],y=i[11],S=i[15],k=s[0],R=s[4],L=s[8],w=s[12],M=s[1],O=s[5],A=s[9],D=s[13],W=s[2],N=s[6],T=s[10],G=s[14],Y=s[3],J=s[7],st=s[11],rt=s[15];return r[0]=o*k+a*M+l*W+u*Y,r[4]=o*R+a*O+l*N+u*J,r[8]=o*L+a*A+l*T+u*st,r[12]=o*w+a*D+l*G+u*rt,r[1]=h*k+f*M+c*W+d*Y,r[5]=h*R+f*O+c*N+d*J,r[9]=h*L+f*A+c*T+d*st,r[13]=h*w+f*D+c*G+d*rt,r[2]=m*k+x*M+g*W+p*Y,r[6]=m*R+x*O+g*N+p*J,r[10]=m*L+x*A+g*T+p*st,r[14]=m*w+x*D+g*G+p*rt,r[3]=_*k+v*M+y*W+S*Y,r[7]=_*R+v*O+y*N+S*J,r[11]=_*L+v*A+y*T+S*st,r[15]=_*w+v*D+y*G+S*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],u=t[13],h=t[2],f=t[6],c=t[10],d=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*l*f-s*u*f-r*a*c+i*u*c+s*a*d-i*l*d)+x*(+e*l*d-e*u*c+r*o*c-s*o*d+s*u*h-r*l*h)+g*(+e*u*f-e*a*d-r*o*f+i*o*d+r*a*h-i*u*h)+p*(-s*a*h-e*l*f+e*a*c+s*o*f-i*o*c+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],u=t[7],h=t[8],f=t[9],c=t[10],d=t[11],m=t[12],x=t[13],g=t[14],p=t[15],_=f*g*u-x*c*u+x*l*d-a*g*d-f*l*p+a*c*p,v=m*c*u-h*g*u-m*l*d+o*g*d+h*l*p-o*c*p,y=h*x*u-m*f*u+m*a*d-o*x*d-h*a*p+o*f*p,S=m*f*l-h*x*l-m*a*c+o*x*c+h*a*g-o*f*g,k=e*_+i*v+s*y+r*S;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/k;return t[0]=_*R,t[1]=(x*c*r-f*g*r-x*s*d+i*g*d+f*s*p-i*c*p)*R,t[2]=(a*g*r-x*l*r+x*s*u-i*g*u-a*s*p+i*l*p)*R,t[3]=(f*l*r-a*c*r-f*s*u+i*c*u+a*s*d-i*l*d)*R,t[4]=v*R,t[5]=(h*g*r-m*c*r+m*s*d-e*g*d-h*s*p+e*c*p)*R,t[6]=(m*l*r-o*g*r-m*s*u+e*g*u+o*s*p-e*l*p)*R,t[7]=(o*c*r-h*l*r+h*s*u-e*c*u-o*s*d+e*l*d)*R,t[8]=y*R,t[9]=(m*f*r-h*x*r-m*i*d+e*x*d+h*i*p-e*f*p)*R,t[10]=(o*x*r-m*a*r+m*i*u-e*x*u-o*i*p+e*a*p)*R,t[11]=(h*a*r-o*f*r-h*i*u+e*f*u+o*i*d-e*a*d)*R,t[12]=S*R,t[13]=(h*x*s-m*f*s+m*i*c-e*x*c-h*i*g+e*f*g)*R,t[14]=(m*a*s-o*x*s-m*i*l+e*x*l+o*i*g-e*a*g)*R,t[15]=(o*f*s-h*a*s+h*i*l-e*f*l-o*i*c+e*a*c)*R,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,u=r*o,h=r*a;return this.set(u*o+i,u*a-s*l,u*l+s*a,0,u*a+s*l,h*a+i,h*l-s*o,0,u*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,u=r+r,h=o+o,f=a+a,c=r*u,d=r*h,m=r*f,x=o*h,g=o*f,p=a*f,_=l*u,v=l*h,y=l*f,S=i.x,k=i.y,R=i.z;return s[0]=(1-(x+p))*S,s[1]=(d+y)*S,s[2]=(m-v)*S,s[3]=0,s[4]=(d-y)*k,s[5]=(1-(c+p))*k,s[6]=(g+_)*k,s[7]=0,s[8]=(m+v)*R,s[9]=(g-_)*R,s[10]=(1-(c+x))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=gs.set(s[0],s[1],s[2]).length(),o=gs.set(s[4],s[5],s[6]).length(),a=gs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Sn.copy(this);let u=1/r,h=1/o,f=1/a;return Sn.elements[0]*=u,Sn.elements[1]*=u,Sn.elements[2]*=u,Sn.elements[4]*=h,Sn.elements[5]*=h,Sn.elements[6]*=h,Sn.elements[8]*=f,Sn.elements[9]*=f,Sn.elements[10]*=f,e.setFromRotationMatrix(Sn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=qn){let l=this.elements,u=2*r/(e-t),h=2*r/(i-s),f=(e+t)/(e-t),c=(i+s)/(i-s),d,m;if(a===qn)d=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Ro)d=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=c,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=qn){let l=this.elements,u=1/(e-t),h=1/(i-s),f=1/(o-r),c=(e+t)*u,d=(i+s)*h,m,x;if(a===qn)m=(o+r)*f,x=-2*f;else if(a===Ro)m=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*u,l[4]=0,l[8]=0,l[12]=-c,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},gs=new it,Sn=new re,Rm=new it(0,0,0),Cm=new it(1,1,1),xi=new it,Jr=new it,gn=new it,lu=new re,cu=new Cn,Fn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],u=s[5],h=s[9],f=s[2],c=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(c,u),this._z=0);break;case"YXZ":this._x=Math.asin(-He(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(He(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-He(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(c,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(He(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(c,u),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return lu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return cu.setFromEuler(this),this.setFromQuaternion(cu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fn.DEFAULT_ORDER="XYZ";var _r=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Pm=0,hu=new it,xs=new Cn,Xn=new re,Qr=new it,cr=new it,zm=new it,Im=new Cn,uu=new it(1,0,0),du=new it(0,1,0),fu=new it(0,0,1),pu={type:"added"},Dm={type:"removed"},ys={type:"childadded",child:null},$a={type:"childremoved",child:null},tn=class n extends ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new it,e=new Fn,i=new Cn,s=new it(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new qt}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return xs.setFromAxisAngle(t,e),this.quaternion.multiply(xs),this}rotateOnWorldAxis(t,e){return xs.setFromAxisAngle(t,e),this.quaternion.premultiply(xs),this}rotateX(t){return this.rotateOnAxis(uu,t)}rotateY(t){return this.rotateOnAxis(du,t)}rotateZ(t){return this.rotateOnAxis(fu,t)}translateOnAxis(t,e){return hu.copy(t).applyQuaternion(this.quaternion),this.position.add(hu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(uu,t)}translateY(t){return this.translateOnAxis(du,t)}translateZ(t){return this.translateOnAxis(fu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Qr.copy(t):Qr.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(cr,Qr,this.up):Xn.lookAt(Qr,cr,this.up),this.quaternion.setFromRotationMatrix(Xn),s&&(Xn.extractRotation(s.matrixWorld),xs.setFromRotationMatrix(Xn),this.quaternion.premultiply(xs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(pu),ys.child=t,this.dispatchEvent(ys),ys.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Dm),$a.child=t,this.dispatchEvent($a),$a.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(pu),ys.child=t,this.dispatchEvent(ys),ys.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,t,zm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,Im,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let u=0,h=l.length;u<h;u++){let f=l[u];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),u=o(t.textures),h=o(t.images),f=o(t.shapes),c=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),c.length>0&&(i.skeletons=c),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let u in a){let h=a[u];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};tn.DEFAULT_UP=new it(0,1,0);tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Tn=new it,jn=new it,Wa=new it,Yn=new it,vs=new it,_s=new it,mu=new it,Xa=new it,ja=new it,Ya=new it,Za=new ke,Ka=new ke,qa=new ke,bi=class n{constructor(t=new it,e=new it,i=new it){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Tn.subVectors(t,e),s.cross(Tn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Tn.subVectors(s,e),jn.subVectors(i,e),Wa.subVectors(t,e);let o=Tn.dot(Tn),a=Tn.dot(jn),l=Tn.dot(Wa),u=jn.dot(jn),h=jn.dot(Wa),f=o*u-a*a;if(f===0)return r.set(0,0,0),null;let c=1/f,d=(u*l-a*h)*c,m=(o*h-a*l)*c;return r.set(1-d-m,m,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Yn)===null?!1:Yn.x>=0&&Yn.y>=0&&Yn.x+Yn.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Yn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Yn.x),l.addScaledVector(o,Yn.y),l.addScaledVector(a,Yn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Za.setScalar(0),Ka.setScalar(0),qa.setScalar(0),Za.fromBufferAttribute(t,e),Ka.fromBufferAttribute(t,i),qa.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Za,r.x),o.addScaledVector(Ka,r.y),o.addScaledVector(qa,r.z),o}static isFrontFacing(t,e,i,s){return Tn.subVectors(i,e),jn.subVectors(t,e),Tn.cross(jn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Tn.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),Tn.cross(jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;vs.subVectors(s,i),_s.subVectors(r,i),Xa.subVectors(t,i);let l=vs.dot(Xa),u=_s.dot(Xa);if(l<=0&&u<=0)return e.copy(i);ja.subVectors(t,s);let h=vs.dot(ja),f=_s.dot(ja);if(h>=0&&f<=h)return e.copy(s);let c=l*f-h*u;if(c<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(vs,o);Ya.subVectors(t,r);let d=vs.dot(Ya),m=_s.dot(Ya);if(m>=0&&d<=m)return e.copy(r);let x=d*u-l*m;if(x<=0&&u>=0&&m<=0)return a=u/(u-m),e.copy(i).addScaledVector(_s,a);let g=h*m-d*f;if(g<=0&&f-h>=0&&d-m>=0)return mu.subVectors(r,s),a=(f-h)/(f-h+(d-m)),e.copy(s).addScaledVector(mu,a);let p=1/(g+x+c);return o=x*p,a=c*p,e.copy(i).addScaledVector(vs,o).addScaledVector(_s,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},_d={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yi={h:0,s:0,l:0},to={h:0,s:0,l:0};function Ja(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var te=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=i,se.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=se.workingColorSpace){if(t=$c(t,1),e=He(e,0,1),i=He(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Ja(o,r,t+1/3),this.g=Ja(o,r,t),this.b=Ja(o,r,t-1/3)}return se.toWorkingColorSpace(this,s),this}setStyle(t,e=rn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){let i=_d[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Jn(t.r),this.g=Jn(t.g),this.b=Jn(t.b),this}copyLinearToSRGB(t){return this.r=Ps(t.r),this.g=Ps(t.g),this.b=Ps(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return se.fromWorkingColorSpace(Je.copy(this),t),Math.round(He(Je.r*255,0,255))*65536+Math.round(He(Je.g*255,0,255))*256+Math.round(He(Je.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.fromWorkingColorSpace(Je.copy(this),e);let i=Je.r,s=Je.g,r=Je.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,u,h=(a+o)/2;if(a===o)l=0,u=0;else{let f=o-a;switch(u=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=u,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.fromWorkingColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=rn){se.fromWorkingColorSpace(Je.copy(this),t);let e=Je.r,i=Je.g,s=Je.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(yi),this.setHSL(yi.h+t,yi.s+e,yi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(yi),t.getHSL(to);let i=pr(yi.h,to.h,e),s=pr(yi.s,to.s,e),r=pr(yi.l,to.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Je=new te;te.NAMES=_d;var Lm=0,Ti=class extends ti{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lm++}),this.uuid=ns(),this.name="",this.blending=ks,this.side=Si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pl,this.blendDst=ml,this.blendEquation=Vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=us,this.stencilZFail=us,this.stencilZPass=us,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ks&&(i.blending=this.blending),this.side!==Si&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==pl&&(i.blendSrc=this.blendSrc),this.blendDst!==ml&&(i.blendDst=this.blendDst),this.blendEquation!==Vi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Is&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==us&&(i.stencilFail=this.stencilFail),this.stencilZFail!==us&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==us&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Yi=class extends Ti{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=sd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ie=new it,eo=new Pt,Qe=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Jh,this.updateRanges=[],this.gpuType=Kn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)eo.fromBufferAttribute(this,e),eo.applyMatrix3(t),this.setXY(e,eo.x,eo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ss(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=nn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ss(e,this.array)),e}setX(t,e){return this.normalized&&(e=nn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ss(e,this.array)),e}setY(t,e){return this.normalized&&(e=nn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ss(e,this.array)),e}setZ(t,e){return this.normalized&&(e=nn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ss(e,this.array)),e}setW(t,e){return this.normalized&&(e=nn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=nn(e,this.array),i=nn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=nn(e,this.array),i=nn(i,this.array),s=nn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=nn(e,this.array),i=nn(i,this.array),s=nn(s,this.array),r=nn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Jh&&(t.usage=this.usage),t}};var Io=class extends Qe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Do=class extends Qe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Re=class extends Qe{constructor(t,e,i){super(new Float32Array(t),e,i)}},Om=0,_n=new re,Qa=new tn,bs=new it,xn=new ni,hr=new ni,Be=new it,Ve=class n extends ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(vd(t)?Do:Io)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new qt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return _n.makeRotationFromQuaternion(t),this.applyMatrix4(_n),this}rotateX(t){return _n.makeRotationX(t),this.applyMatrix4(_n),this}rotateY(t){return _n.makeRotationY(t),this.applyMatrix4(_n),this}rotateZ(t){return _n.makeRotationZ(t),this.applyMatrix4(_n),this}translate(t,e,i){return _n.makeTranslation(t,e,i),this.applyMatrix4(_n),this}scale(t,e,i){return _n.makeScale(t,e,i),this.applyMatrix4(_n),this}lookAt(t){return Qa.lookAt(t),Qa.updateMatrix(),this.applyMatrix4(Qa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bs).negate(),this.translate(bs.x,bs.y,bs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Re(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new it(-1/0,-1/0,-1/0),new it(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(Be.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(Be),Be.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Be)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new it,1/0);return}if(t){let i=this.boundingSphere.center;if(xn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];hr.setFromBufferAttribute(a),this.morphTargetsRelative?(Be.addVectors(xn.min,hr.min),xn.expandByPoint(Be),Be.addVectors(xn.max,hr.max),xn.expandByPoint(Be)):(xn.expandByPoint(hr.min),xn.expandByPoint(hr.max))}xn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Be.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Be));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let u=0,h=a.count;u<h;u++)Be.fromBufferAttribute(a,u),l&&(bs.fromBufferAttribute(t,u),Be.add(bs)),s=Math.max(s,i.distanceToSquared(Be))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qe(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<i.count;L++)a[L]=new it,l[L]=new it;let u=new it,h=new it,f=new it,c=new Pt,d=new Pt,m=new Pt,x=new it,g=new it;function p(L,w,M){u.fromBufferAttribute(i,L),h.fromBufferAttribute(i,w),f.fromBufferAttribute(i,M),c.fromBufferAttribute(r,L),d.fromBufferAttribute(r,w),m.fromBufferAttribute(r,M),h.sub(u),f.sub(u),d.sub(c),m.sub(c);let O=1/(d.x*m.y-m.x*d.y);isFinite(O)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(f,-d.y).multiplyScalar(O),g.copy(f).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(O),a[L].add(x),a[w].add(x),a[M].add(x),l[L].add(g),l[w].add(g),l[M].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let L=0,w=_.length;L<w;++L){let M=_[L],O=M.start,A=M.count;for(let D=O,W=O+A;D<W;D+=3)p(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let v=new it,y=new it,S=new it,k=new it;function R(L){S.fromBufferAttribute(s,L),k.copy(S);let w=a[L];v.copy(w),v.sub(S.multiplyScalar(S.dot(w))).normalize(),y.crossVectors(k,w);let O=y.dot(l[L])<0?-1:1;o.setXYZW(L,v.x,v.y,v.z,O)}for(let L=0,w=_.length;L<w;++L){let M=_[L],O=M.start,A=M.count;for(let D=O,W=O+A;D<W;D+=3)R(t.getX(D+0)),R(t.getX(D+1)),R(t.getX(D+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Qe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let c=0,d=i.count;c<d;c++)i.setXYZ(c,0,0,0);let s=new it,r=new it,o=new it,a=new it,l=new it,u=new it,h=new it,f=new it;if(t)for(let c=0,d=t.count;c<d;c+=3){let m=t.getX(c+0),x=t.getX(c+1),g=t.getX(c+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),u.fromBufferAttribute(i,g),a.add(h),l.add(h),u.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,u.x,u.y,u.z)}else for(let c=0,d=e.count;c<d;c+=3)s.fromBufferAttribute(e,c+0),r.fromBufferAttribute(e,c+1),o.fromBufferAttribute(e,c+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(c+0,h.x,h.y,h.z),i.setXYZ(c+1,h.x,h.y,h.z),i.setXYZ(c+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Be.fromBufferAttribute(t,e),Be.normalize(),t.setXYZ(e,Be.x,Be.y,Be.z)}toNonIndexed(){function t(a,l){let u=a.array,h=a.itemSize,f=a.normalized,c=new u.constructor(l.length*h),d=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let p=0;p<h;p++)c[m++]=u[d++]}return new Qe(c,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],u=t(l,i);e.setAttribute(a,u)}let r=this.morphAttributes;for(let a in r){let l=[],u=r[a];for(let h=0,f=u.length;h<f;h++){let c=u[h],d=t(c,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let u=o[a];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(t[u]=l[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let u=i[l];t.data.attributes[l]=u.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],h=[];for(let f=0,c=u.length;f<c;f++){let d=u[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let u in s){let h=s[u];this.setAttribute(u,h.clone(e))}let r=t.morphAttributes;for(let u in r){let h=[],f=r[u];for(let c=0,d=f.length;c<d;c++)h.push(f[c].clone(e));this.morphAttributes[u]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let u=0,h=o.length;u<h;u++){let f=o[u];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},gu=new re,Ni=new ji,no=new Fs,xu=new it,io=new it,so=new it,ro=new it,tl=new it,oo=new it,yu=new it,ao=new it,me=class extends tn{constructor(t=new Ve,e=new Yi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){oo.set(0,0,0);for(let l=0,u=r.length;l<u;l++){let h=a[l],f=r[l];h!==0&&(tl.fromBufferAttribute(f,t),o?oo.addScaledVector(tl,h):oo.addScaledVector(tl.sub(e),h))}e.add(oo)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),no.copy(i.boundingSphere),no.applyMatrix4(r),Ni.copy(t.ray).recast(t.near),!(no.containsPoint(Ni.origin)===!1&&(Ni.intersectSphere(no,xu)===null||Ni.origin.distanceToSquared(xu)>(t.far-t.near)**2))&&(gu.copy(r).invert(),Ni.copy(t.ray).applyMatrix4(gu),!(i.boundingBox!==null&&Ni.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ni)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,u=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,c=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=c.length;m<x;m++){let g=c[m],p=o[g.materialIndex],_=Math.max(g.start,d.start),v=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let y=_,S=v;y<S;y+=3){let k=a.getX(y),R=a.getX(y+1),L=a.getX(y+2);s=lo(this,p,t,i,u,h,f,k,R,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let _=a.getX(g),v=a.getX(g+1),y=a.getX(g+2);s=lo(this,o,t,i,u,h,f,_,v,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=c.length;m<x;m++){let g=c[m],p=o[g.materialIndex],_=Math.max(g.start,d.start),v=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let y=_,S=v;y<S;y+=3){let k=y,R=y+1,L=y+2;s=lo(this,p,t,i,u,h,f,k,R,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let _=g,v=g+1,y=g+2;s=lo(this,o,t,i,u,h,f,_,v,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Nm(n,t,e,i,s,r,o,a){let l;if(t.side===dn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Si,a),l===null)return null;ao.copy(a),ao.applyMatrix4(n.matrixWorld);let u=e.ray.origin.distanceTo(ao);return u<e.near||u>e.far?null:{distance:u,point:ao.clone(),object:n}}function lo(n,t,e,i,s,r,o,a,l,u){n.getVertexPosition(a,io),n.getVertexPosition(l,so),n.getVertexPosition(u,ro);let h=Nm(n,t,e,i,io,so,ro,yu);if(h){let f=new it;bi.getBarycoord(yu,io,so,ro,f),s&&(h.uv=bi.getInterpolatedAttribute(s,a,l,u,f,new Pt)),r&&(h.uv1=bi.getInterpolatedAttribute(r,a,l,u,f,new Pt)),o&&(h.normal=bi.getInterpolatedAttribute(o,a,l,u,f,new it),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let c={a,b:l,c:u,normal:new it,materialIndex:0};bi.getNormal(io,so,ro,c.normal),h.face=c,h.barycoord=f}return h}var en=class n extends Ve{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],u=[],h=[],f=[],c=0,d=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Re(u,3)),this.setAttribute("normal",new Re(h,3)),this.setAttribute("uv",new Re(f,2));function m(x,g,p,_,v,y,S,k,R,L,w){let M=y/R,O=S/L,A=y/2,D=S/2,W=k/2,N=R+1,T=L+1,G=0,Y=0,J=new it;for(let st=0;st<T;st++){let rt=st*O-D;for(let et=0;et<N;et++){let yt=et*M-A;J[x]=yt*_,J[g]=rt*v,J[p]=W,u.push(J.x,J.y,J.z),J[x]=0,J[g]=0,J[p]=k>0?1:-1,h.push(J.x,J.y,J.z),f.push(et/R),f.push(1-st/L),G+=1}}for(let st=0;st<L;st++)for(let rt=0;rt<R;rt++){let et=c+rt+N*st,yt=c+rt+N*(st+1),U=c+(rt+1)+N*(st+1),Q=c+(rt+1)+N*st;l.push(et,yt,Q),l.push(yt,U,Q),Y+=6}a.addGroup(d,Y,w),d+=Y,c+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Bs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function sn(n){let t={};for(let e=0;e<n.length;e++){let i=Bs(n[e]);for(let s in i)t[s]=i[s]}return t}function Um(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function bd(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}var Fm={clone:Bs,merge:sn},Bm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Bn=class extends Ti{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bm,this.fragmentShader=Hm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Bs(t.uniforms),this.uniformsGroups=Um(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Lo=class extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=qn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},vi=new it,vu=new Pt,_u=new Pt,We=class extends Lo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=vr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Cs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vr*2*Math.atan(Math.tan(Cs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(vi.x,vi.y).multiplyScalar(-t/vi.z),vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(vi.x,vi.y).multiplyScalar(-t/vi.z)}getViewSize(t,e){return this.getViewBounds(t,vu,_u),e.subVectors(_u,vu)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Cs*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,u=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/u,s*=o.width/l,i*=o.height/u}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ms=-90,Es=1,nc=class extends tn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new We(Ms,Es,t,e);s.layers=this.layers,this.add(s);let r=new We(Ms,Es,t,e);r.layers=this.layers,this.add(r);let o=new We(Ms,Es,t,e);o.layers=this.layers,this.add(o);let a=new We(Ms,Es,t,e);a.layers=this.layers,this.add(a);let l=new We(Ms,Es,t,e);l.layers=this.layers,this.add(l);let u=new We(Ms,Es,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let u of e)this.remove(u);if(t===qn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ro)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,u,h]=this.children,f=t.getRenderTarget(),c=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,u),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(f,c,d),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Oo=class extends fn{constructor(t,e,i,s,r,o,a,l,u,h){t=t!==void 0?t:[],e=e!==void 0?e:Ds,super(t,e,i,s,r,o,a,l,u,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ic=class extends ei{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Oo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Un}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new en(5,5,5),r=new Bn({name:"CubemapFromEquirect",uniforms:Bs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:dn,blending:Mi});r.uniforms.tEquirect.value=e;let o=new me(s,r),a=e.minFilter;return e.minFilter===Wi&&(e.minFilter=Un),new nc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},el=new it,Vm=new it,Gm=new qt,An=class{constructor(t=new it(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=el.subVectors(i,e).cross(Vm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(el),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Gm.getNormalMatrix(t),s=this.coplanarPoint(el).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ui=new Fs,co=new it,br=class{constructor(t=new An,e=new An,i=new An,s=new An,r=new An,o=new An){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=qn){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],u=s[4],h=s[5],f=s[6],c=s[7],d=s[8],m=s[9],x=s[10],g=s[11],p=s[12],_=s[13],v=s[14],y=s[15];if(i[0].setComponents(l-r,c-u,g-d,y-p).normalize(),i[1].setComponents(l+r,c+u,g+d,y+p).normalize(),i[2].setComponents(l+o,c+h,g+m,y+_).normalize(),i[3].setComponents(l-o,c-h,g-m,y-_).normalize(),i[4].setComponents(l-a,c-f,g-x,y-v).normalize(),e===qn)i[5].setComponents(l+a,c+f,g+x,y+v).normalize();else if(e===Ro)i[5].setComponents(a,f,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ui.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ui.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ui)}intersectsSprite(t){return Ui.center.set(0,0,0),Ui.radius=.7071067811865476,Ui.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ui)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(co.x=s.normal.x>0?t.max.x:t.min.x,co.y=s.normal.y>0?t.max.y:t.min.y,co.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(co)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Md(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function $m(n){let t=new WeakMap;function e(a,l){let u=a.array,h=a.usage,f=u.byteLength,c=n.createBuffer();n.bindBuffer(l,c),n.bufferData(l,u,h),a.onUploadCallback();let d;if(u instanceof Float32Array)d=n.FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)d=n.SHORT;else if(u instanceof Uint32Array)d=n.UNSIGNED_INT;else if(u instanceof Int32Array)d=n.INT;else if(u instanceof Int8Array)d=n.BYTE;else if(u instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:c,type:d,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,u){let h=l.array,f=l.updateRanges;if(n.bindBuffer(u,a),f.length===0)n.bufferSubData(u,0,h);else{f.sort((d,m)=>d.start-m.start);let c=0;for(let d=1;d<f.length;d++){let m=f[c],x=f[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++c,f[c]=x)}f.length=c+1;for(let d=0,m=f.length;d<m;d++){let x=f[d];n.bufferSubData(u,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let u=t.get(a);if(u===void 0)t.set(a,e(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:s,remove:r,update:o}}var No=class n extends Ve{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),u=a+1,h=l+1,f=t/a,c=e/l,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let _=p*c-o;for(let v=0;v<u;v++){let y=v*f-r;m.push(y,-_,0),x.push(0,0,1),g.push(v/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<a;_++){let v=_+u*p,y=_+u*(p+1),S=_+1+u*(p+1),k=_+1+u*p;d.push(v,y,k),d.push(y,S,k)}this.setIndex(d),this.setAttribute("position",new Re(m,3)),this.setAttribute("normal",new Re(x,3)),this.setAttribute("uv",new Re(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Wm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xm=`#ifdef USE_ALPHAHASH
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
#endif`,jm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ym=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Km=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qm=`#ifdef USE_AOMAP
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
#endif`,Jm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qm=`#ifdef USE_BATCHING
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
#endif`,t0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,e0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,n0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,i0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,s0=`#ifdef USE_IRIDESCENCE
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
#endif`,r0=`#ifdef USE_BUMPMAP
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
#endif`,o0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,a0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,l0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,c0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,h0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,u0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,d0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,f0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,p0=`#define PI 3.141592653589793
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
} // validated`,m0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,g0=`vec3 transformedNormal = objectNormal;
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
#endif`,x0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,y0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,v0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,b0="gl_FragColor = linearToOutputTexel( gl_FragColor );",M0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,E0=`#ifdef USE_ENVMAP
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
#endif`,w0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,S0=`#ifdef USE_ENVMAP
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
#endif`,T0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,A0=`#ifdef USE_ENVMAP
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
#endif`,k0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,R0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,C0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,P0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,z0=`#ifdef USE_GRADIENTMAP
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
}`,I0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,D0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,L0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,O0=`uniform bool receiveShadow;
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
#endif`,N0=`#ifdef USE_ENVMAP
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
#endif`,U0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,F0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,B0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,H0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,V0=`PhysicalMaterial material;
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
#endif`,G0=`struct PhysicalMaterial {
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
}`,$0=`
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
#endif`,W0=`#if defined( RE_IndirectDiffuse )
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
#endif`,X0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,j0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Y0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Z0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,K0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,q0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,J0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Q0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tg=`#if defined( USE_POINTS_UV )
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
#endif`,eg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ng=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ig=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,rg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,og=`#ifdef USE_MORPHTARGETS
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
#endif`,ag=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ug=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,fg=`#ifdef USE_NORMALMAP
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
#endif`,pg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_g=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Eg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ag=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Rg=`float getShadowMask() {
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
}`,Cg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pg=`#ifdef USE_SKINNING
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
#endif`,zg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ig=`#ifdef USE_SKINNING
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
#endif`,Dg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Og=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ng=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ug=`#ifdef USE_TRANSMISSION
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
#endif`,Fg=`#ifdef USE_TRANSMISSION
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
#endif`,Bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$g=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wg=`uniform sampler2D t2D;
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
}`,Xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kg=`#include <common>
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
}`,qg=`#if DEPTH_PACKING == 3200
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
}`,Jg=`#define DISTANCE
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
}`,Qg=`#define DISTANCE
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
}`,t1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,e1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n1=`uniform float scale;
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
}`,i1=`uniform vec3 diffuse;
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
}`,s1=`#include <common>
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
}`,r1=`uniform vec3 diffuse;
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
}`,o1=`#define LAMBERT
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
}`,a1=`#define LAMBERT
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
}`,l1=`#define MATCAP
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
}`,c1=`#define MATCAP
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
}`,h1=`#define NORMAL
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
}`,u1=`#define NORMAL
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
}`,d1=`#define PHONG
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
}`,f1=`#define PHONG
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
}`,p1=`#define STANDARD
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
}`,m1=`#define STANDARD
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
}`,g1=`#define TOON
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
}`,x1=`#define TOON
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
}`,y1=`uniform float size;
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
}`,v1=`uniform vec3 diffuse;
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
}`,_1=`#include <common>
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
}`,b1=`uniform vec3 color;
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
}`,M1=`uniform float rotation;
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
}`,E1=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:Wm,alphahash_pars_fragment:Xm,alphamap_fragment:jm,alphamap_pars_fragment:Ym,alphatest_fragment:Zm,alphatest_pars_fragment:Km,aomap_fragment:qm,aomap_pars_fragment:Jm,batching_pars_vertex:Qm,batching_vertex:t0,begin_vertex:e0,beginnormal_vertex:n0,bsdfs:i0,iridescence_fragment:s0,bumpmap_pars_fragment:r0,clipping_planes_fragment:o0,clipping_planes_pars_fragment:a0,clipping_planes_pars_vertex:l0,clipping_planes_vertex:c0,color_fragment:h0,color_pars_fragment:u0,color_pars_vertex:d0,color_vertex:f0,common:p0,cube_uv_reflection_fragment:m0,defaultnormal_vertex:g0,displacementmap_pars_vertex:x0,displacementmap_vertex:y0,emissivemap_fragment:v0,emissivemap_pars_fragment:_0,colorspace_fragment:b0,colorspace_pars_fragment:M0,envmap_fragment:E0,envmap_common_pars_fragment:w0,envmap_pars_fragment:S0,envmap_pars_vertex:T0,envmap_physical_pars_fragment:N0,envmap_vertex:A0,fog_vertex:k0,fog_pars_vertex:R0,fog_fragment:C0,fog_pars_fragment:P0,gradientmap_pars_fragment:z0,lightmap_pars_fragment:I0,lights_lambert_fragment:D0,lights_lambert_pars_fragment:L0,lights_pars_begin:O0,lights_toon_fragment:U0,lights_toon_pars_fragment:F0,lights_phong_fragment:B0,lights_phong_pars_fragment:H0,lights_physical_fragment:V0,lights_physical_pars_fragment:G0,lights_fragment_begin:$0,lights_fragment_maps:W0,lights_fragment_end:X0,logdepthbuf_fragment:j0,logdepthbuf_pars_fragment:Y0,logdepthbuf_pars_vertex:Z0,logdepthbuf_vertex:K0,map_fragment:q0,map_pars_fragment:J0,map_particle_fragment:Q0,map_particle_pars_fragment:tg,metalnessmap_fragment:eg,metalnessmap_pars_fragment:ng,morphinstance_vertex:ig,morphcolor_vertex:sg,morphnormal_vertex:rg,morphtarget_pars_vertex:og,morphtarget_vertex:ag,normal_fragment_begin:lg,normal_fragment_maps:cg,normal_pars_fragment:hg,normal_pars_vertex:ug,normal_vertex:dg,normalmap_pars_fragment:fg,clearcoat_normal_fragment_begin:pg,clearcoat_normal_fragment_maps:mg,clearcoat_pars_fragment:gg,iridescence_pars_fragment:xg,opaque_fragment:yg,packing:vg,premultiplied_alpha_fragment:_g,project_vertex:bg,dithering_fragment:Mg,dithering_pars_fragment:Eg,roughnessmap_fragment:wg,roughnessmap_pars_fragment:Sg,shadowmap_pars_fragment:Tg,shadowmap_pars_vertex:Ag,shadowmap_vertex:kg,shadowmask_pars_fragment:Rg,skinbase_vertex:Cg,skinning_pars_vertex:Pg,skinning_vertex:zg,skinnormal_vertex:Ig,specularmap_fragment:Dg,specularmap_pars_fragment:Lg,tonemapping_fragment:Og,tonemapping_pars_fragment:Ng,transmission_fragment:Ug,transmission_pars_fragment:Fg,uv_pars_fragment:Bg,uv_pars_vertex:Hg,uv_vertex:Vg,worldpos_vertex:Gg,background_vert:$g,background_frag:Wg,backgroundCube_vert:Xg,backgroundCube_frag:jg,cube_vert:Yg,cube_frag:Zg,depth_vert:Kg,depth_frag:qg,distanceRGBA_vert:Jg,distanceRGBA_frag:Qg,equirect_vert:t1,equirect_frag:e1,linedashed_vert:n1,linedashed_frag:i1,meshbasic_vert:s1,meshbasic_frag:r1,meshlambert_vert:o1,meshlambert_frag:a1,meshmatcap_vert:l1,meshmatcap_frag:c1,meshnormal_vert:h1,meshnormal_frag:u1,meshphong_vert:d1,meshphong_frag:f1,meshphysical_vert:p1,meshphysical_frag:m1,meshtoon_vert:g1,meshtoon_frag:x1,points_vert:y1,points_frag:v1,shadow_vert:_1,shadow_frag:b1,sprite_vert:M1,sprite_frag:E1},Ot={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new Pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new Pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},On={basic:{uniforms:sn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:sn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new te(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:sn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:sn([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:sn([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new te(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:sn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:sn([Ot.points,Ot.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:sn([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:sn([Ot.common,Ot.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:sn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:sn([Ot.sprite,Ot.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:sn([Ot.common,Ot.displacementmap,{referencePosition:{value:new it},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:sn([Ot.lights,Ot.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};On.physical={uniforms:sn([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new Pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new Pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new Pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var ho={r:0,b:0,g:0},Fi=new Fn,w1=new re;function S1(n,t,e,i,s,r,o){let a=new te(0),l=r===!0?0:1,u,h,f=null,c=0,d=null;function m(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?e:t).get(v)),v}function x(_){let v=!1,y=m(_);y===null?p(a,l):y&&y.isColor&&(p(y,1),v=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(_,v){let y=m(v);y&&(y.isCubeTexture||y.mapping===Jo)?(h===void 0&&(h=new me(new en(1,1,1),new Bn({name:"BackgroundCubeMaterial",uniforms:Bs(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,k,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Fi.copy(v.backgroundRotation),Fi.x*=-1,Fi.y*=-1,Fi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Fi.y*=-1,Fi.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(w1.makeRotationFromEuler(Fi)),h.material.toneMapped=se.getTransfer(y.colorSpace)!==pe,(f!==y||c!==y.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,f=y,c=y.version,d=n.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(u===void 0&&(u=new me(new No(2,2),new Bn({name:"BackgroundMaterial",uniforms:Bs(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=y,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.toneMapped=se.getTransfer(y.colorSpace)!==pe,y.matrixAutoUpdate===!0&&y.updateMatrix(),u.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||c!==y.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,f=y,c=y.version,d=n.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null))}function p(_,v){_.getRGB(ho,bd(n)),i.buffers.color.setClear(ho.r,ho.g,ho.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(a,l)},render:x,addToRenderList:g}}function T1(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=c(null),r=s,o=!1;function a(M,O,A,D,W){let N=!1,T=f(D,A,O);r!==T&&(r=T,u(r.object)),N=d(M,D,A,W),N&&m(M,D,A,W),W!==null&&t.update(W,n.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,y(M,O,A,D),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return n.createVertexArray()}function u(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function f(M,O,A){let D=A.wireframe===!0,W=i[M.id];W===void 0&&(W={},i[M.id]=W);let N=W[O.id];N===void 0&&(N={},W[O.id]=N);let T=N[D];return T===void 0&&(T=c(l()),N[D]=T),T}function c(M){let O=[],A=[],D=[];for(let W=0;W<e;W++)O[W]=0,A[W]=0,D[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:A,attributeDivisors:D,object:M,attributes:{},index:null}}function d(M,O,A,D){let W=r.attributes,N=O.attributes,T=0,G=A.getAttributes();for(let Y in G)if(G[Y].location>=0){let st=W[Y],rt=N[Y];if(rt===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(rt=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(rt=M.instanceColor)),st===void 0||st.attribute!==rt||rt&&st.data!==rt.data)return!0;T++}return r.attributesNum!==T||r.index!==D}function m(M,O,A,D){let W={},N=O.attributes,T=0,G=A.getAttributes();for(let Y in G)if(G[Y].location>=0){let st=N[Y];st===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(st=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(st=M.instanceColor));let rt={};rt.attribute=st,st&&st.data&&(rt.data=st.data),W[Y]=rt,T++}r.attributes=W,r.attributesNum=T,r.index=D}function x(){let M=r.newAttributes;for(let O=0,A=M.length;O<A;O++)M[O]=0}function g(M){p(M,0)}function p(M,O){let A=r.newAttributes,D=r.enabledAttributes,W=r.attributeDivisors;A[M]=1,D[M]===0&&(n.enableVertexAttribArray(M),D[M]=1),W[M]!==O&&(n.vertexAttribDivisor(M,O),W[M]=O)}function _(){let M=r.newAttributes,O=r.enabledAttributes;for(let A=0,D=O.length;A<D;A++)O[A]!==M[A]&&(n.disableVertexAttribArray(A),O[A]=0)}function v(M,O,A,D,W,N,T){T===!0?n.vertexAttribIPointer(M,O,A,W,N):n.vertexAttribPointer(M,O,A,D,W,N)}function y(M,O,A,D){x();let W=D.attributes,N=A.getAttributes(),T=O.defaultAttributeValues;for(let G in N){let Y=N[G];if(Y.location>=0){let J=W[G];if(J===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(J=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(J=M.instanceColor)),J!==void 0){let st=J.normalized,rt=J.itemSize,et=t.get(J);if(et===void 0)continue;let yt=et.buffer,U=et.type,Q=et.bytesPerElement,nt=U===n.INT||U===n.UNSIGNED_INT||J.gpuType===Uc;if(J.isInterleavedBufferAttribute){let tt=J.data,_t=tt.stride,j=J.offset;if(tt.isInstancedInterleavedBuffer){for(let K=0;K<Y.locationSize;K++)p(Y.location+K,tt.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let K=0;K<Y.locationSize;K++)g(Y.location+K);n.bindBuffer(n.ARRAY_BUFFER,yt);for(let K=0;K<Y.locationSize;K++)v(Y.location+K,rt/Y.locationSize,U,st,_t*Q,(j+rt/Y.locationSize*K)*Q,nt)}else{if(J.isInstancedBufferAttribute){for(let tt=0;tt<Y.locationSize;tt++)p(Y.location+tt,J.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let tt=0;tt<Y.locationSize;tt++)g(Y.location+tt);n.bindBuffer(n.ARRAY_BUFFER,yt);for(let tt=0;tt<Y.locationSize;tt++)v(Y.location+tt,rt/Y.locationSize,U,st,rt*Q,rt/Y.locationSize*tt*Q,nt)}}else if(T!==void 0){let st=T[G];if(st!==void 0)switch(st.length){case 2:n.vertexAttrib2fv(Y.location,st);break;case 3:n.vertexAttrib3fv(Y.location,st);break;case 4:n.vertexAttrib4fv(Y.location,st);break;default:n.vertexAttrib1fv(Y.location,st)}}}}_()}function S(){L();for(let M in i){let O=i[M];for(let A in O){let D=O[A];for(let W in D)h(D[W].object),delete D[W];delete O[A]}delete i[M]}}function k(M){if(i[M.id]===void 0)return;let O=i[M.id];for(let A in O){let D=O[A];for(let W in D)h(D[W].object),delete D[W];delete O[A]}delete i[M.id]}function R(M){for(let O in i){let A=i[O];if(A[M.id]===void 0)continue;let D=A[M.id];for(let W in D)h(D[W].object),delete D[W];delete A[M.id]}}function L(){w(),o=!0,r!==s&&(r=s,u(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:w,dispose:S,releaseStatesOfGeometry:k,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function A1(n,t,e){let i;function s(u){i=u}function r(u,h){n.drawArrays(i,u,h),e.update(h,i,1)}function o(u,h,f){f!==0&&(n.drawArraysInstanced(i,u,h,f),e.update(h,i,f))}function a(u,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,u,0,h,0,f);let d=0;for(let m=0;m<f;m++)d+=h[m];e.update(d,i,1)}function l(u,h,f,c){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<u.length;m++)o(u[m],h[m],c[m]);else{d.multiDrawArraysInstancedWEBGL(i,u,0,h,0,c,0,f);let m=0;for(let x=0;x<f;x++)m+=h[x]*c[x];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function k1(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==kn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let L=R===kr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Qn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Kn&&!L)}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp",h=l(u);h!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",h,"instead."),u=h);let f=e.logarithmicDepthBuffer===!0,c=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=m>0,k=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:f,reverseDepthBuffer:c,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:S,maxSamples:k}}function R1(n){let t=this,e=null,i=0,s=!1,r=!1,o=new An,a=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,c){let d=f.length!==0||c||i!==0||s;return s=c,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,c){e=h(f,c,0)},this.setState=function(f,c,d){let m=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,p=n.get(f);if(!s||m===null||m.length===0||r&&!g)r?h(null):u();else{let _=r?0:i,v=_*4,y=p.clippingState||null;l.value=y,y=h(m,c,v,d);for(let S=0;S!==v;++S)y[S]=e[S];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function u(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,c,d,m){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=d+x*4,_=c.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,y=d;v!==x;++v,y+=4)o.copy(f[v]).applyMatrix4(_,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function C1(n){let t=new WeakMap;function e(o,a){return a===El?o.mapping=Ds:a===wl&&(o.mapping=Ls),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===El||a===wl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let u=new ic(l.height);return u.fromEquirectangularTexture(n,o),t.set(o,u),o.addEventListener("dispose",s),e(u.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Uo=class extends Lo{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,o=r+u*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ts=4,bu=[.125,.215,.35,.446,.526,.582],Gi=20,nl=new Uo,Mu=new te,il=null,sl=0,rl=0,ol=!1,Hi=(1+Math.sqrt(5))/2,ws=1/Hi,Eu=[new it(-Hi,ws,0),new it(Hi,ws,0),new it(-ws,0,Hi),new it(ws,0,Hi),new it(0,Hi,-ws),new it(0,Hi,ws),new it(-1,1,-1),new it(1,1,-1),new it(-1,1,1),new it(1,1,1)],Fo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){il=this._renderer.getRenderTarget(),sl=this._renderer.getActiveCubeFace(),rl=this._renderer.getActiveMipmapLevel(),ol=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Su(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(il,sl,rl),this._renderer.xr.enabled=ol,t.scissorTest=!1,uo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ds||t.mapping===Ls?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),il=this._renderer.getRenderTarget(),sl=this._renderer.getActiveCubeFace(),rl=this._renderer.getActiveMipmapLevel(),ol=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Un,minFilter:Un,generateMipmaps:!1,type:kr,format:kn,colorSpace:js,depthBuffer:!1},s=wu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wu(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=P1(r)),this._blurMaterial=z1(r,t,e)}return s}_compileMaterial(t){let e=new me(this._lodPlanes[0],t);this._renderer.compile(e,nl)}_sceneToCubeUV(t,e,i,s){let a=new We(90,1,e,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,c=h.toneMapping;h.getClearColor(Mu),h.toneMapping=Ei,h.autoClear=!1;let d=new Yi({name:"PMREM.Background",side:dn,depthWrite:!1,depthTest:!1}),m=new me(new en,d),x=!1,g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,x=!0):(d.color.copy(Mu),x=!0);for(let p=0;p<6;p++){let _=p%3;_===0?(a.up.set(0,l[p],0),a.lookAt(u[p],0,0)):_===1?(a.up.set(0,0,l[p]),a.lookAt(0,u[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,u[p]));let v=this._cubeSize;uo(s,_*v,p>2?v:0,v,v),h.setRenderTarget(s),x&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=c,h.autoClear=f,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Ds||t.mapping===Ls;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Su());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new me(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;uo(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,nl)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Eu[(s-r-1)%Eu.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,u=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new me(this._lodPlanes[s],u),c=u.uniforms,d=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Gi-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):Gi;g>Gi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Gi}`);let p=[],_=0;for(let R=0;R<Gi;++R){let L=R/x,w=Math.exp(-L*L/2);p.push(w),R===0?_+=w:R<g&&(_+=2*w)}for(let R=0;R<p.length;R++)p[R]=p[R]/_;c.envMap.value=t.texture,c.samples.value=g,c.weights.value=p,c.latitudinal.value=o==="latitudinal",a&&(c.poleAxis.value=a);let{_lodMax:v}=this;c.dTheta.value=m,c.mipInt.value=v-i;let y=this._sizeLods[s],S=3*y*(s>v-Ts?s-v+Ts:0),k=4*(this._cubeSize-y);uo(e,S,k,3*y,2*y),l.setRenderTarget(e),l.render(f,nl)}};function P1(n){let t=[],e=[],i=[],s=n,r=n-Ts+1+bu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Ts?l=bu[o-n+Ts-1]:o===0&&(l=0),i.push(l);let u=1/(a-2),h=-u,f=1+u,c=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,m=6,x=3,g=2,p=1,_=new Float32Array(x*m*d),v=new Float32Array(g*m*d),y=new Float32Array(p*m*d);for(let k=0;k<d;k++){let R=k%3*2/3-1,L=k>2?0:-1,w=[R,L,0,R+2/3,L,0,R+2/3,L+1,0,R,L,0,R+2/3,L+1,0,R,L+1,0];_.set(w,x*m*k),v.set(c,g*m*k);let M=[k,k,k,k,k,k];y.set(M,p*m*k)}let S=new Ve;S.setAttribute("position",new Qe(_,x)),S.setAttribute("uv",new Qe(v,g)),S.setAttribute("faceIndex",new Qe(y,p)),t.push(S),s>Ts&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function wu(n,t,e){let i=new ei(n,t,e);return i.texture.mapping=Jo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function uo(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function z1(n,t,e){let i=new Float32Array(Gi),s=new it(0,1,0);return new Bn({name:"SphericalGaussianBlur",defines:{n:Gi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Wc(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Su(){return new Bn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wc(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Tu(){return new Bn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Wc(){return`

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
	`}function I1(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,u=l===El||l===wl,h=l===Ds||l===Ls;if(u||h){let f=t.get(a),c=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==c)return e===null&&(e=new Fo(n)),f=u?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return u&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Fo(n)),f=u?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,u=6;for(let h=0;h<u;h++)a[h]!==void 0&&l++;return l===u}function r(a){let l=a.target;l.removeEventListener("dispose",r);let u=t.get(l);u!==void 0&&(t.delete(l),u.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function D1(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&dr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function L1(n,t,e,i){let s={},r=new WeakMap;function o(f){let c=f.target;c.index!==null&&t.remove(c.index);for(let m in c.attributes)t.remove(c.attributes[m]);for(let m in c.morphAttributes){let x=c.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)t.remove(x[g])}c.removeEventListener("dispose",o),delete s[c.id];let d=r.get(c);d&&(t.remove(d),r.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,e.memory.geometries--}function a(f,c){return s[c.id]===!0||(c.addEventListener("dispose",o),s[c.id]=!0,e.memory.geometries++),c}function l(f){let c=f.attributes;for(let m in c)t.update(c[m],n.ARRAY_BUFFER);let d=f.morphAttributes;for(let m in d){let x=d[m];for(let g=0,p=x.length;g<p;g++)t.update(x[g],n.ARRAY_BUFFER)}}function u(f){let c=[],d=f.index,m=f.attributes.position,x=0;if(d!==null){let _=d.array;x=d.version;for(let v=0,y=_.length;v<y;v+=3){let S=_[v+0],k=_[v+1],R=_[v+2];c.push(S,k,k,R,R,S)}}else if(m!==void 0){let _=m.array;x=m.version;for(let v=0,y=_.length/3-1;v<y;v+=3){let S=v+0,k=v+1,R=v+2;c.push(S,k,k,R,R,S)}}else return;let g=new(vd(c)?Do:Io)(c,1);g.version=x;let p=r.get(f);p&&t.remove(p),r.set(f,g)}function h(f){let c=r.get(f);if(c){let d=f.index;d!==null&&c.version<d.version&&u(f)}else u(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function O1(n,t,e){let i;function s(c){i=c}let r,o;function a(c){r=c.type,o=c.bytesPerElement}function l(c,d){n.drawElements(i,d,r,c*o),e.update(d,i,1)}function u(c,d,m){m!==0&&(n.drawElementsInstanced(i,d,r,c*o,m),e.update(d,i,m))}function h(c,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,c,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,i,1)}function f(c,d,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<c.length;p++)u(c[p]/o,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,c,0,x,0,m);let p=0;for(let _=0;_<m;_++)p+=d[_]*x[_];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function N1(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function U1(n,t,e){let i=new WeakMap,s=new ke;function r(o,a,l){let u=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,c=i.get(a);if(c===void 0||c.count!==f){let w=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",w)};c!==void 0&&c.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],v=0;d===!0&&(v=1),m===!0&&(v=2),x===!0&&(v=3);let y=a.attributes.position.count*v,S=1;y>t.maxTextureSize&&(S=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let k=new Float32Array(y*S*4*f),R=new zo(k,y,S,f);R.type=Kn,R.needsUpdate=!0;let L=v*4;for(let M=0;M<f;M++){let O=g[M],A=p[M],D=_[M],W=y*S*4*M;for(let N=0;N<O.count;N++){let T=N*L;d===!0&&(s.fromBufferAttribute(O,N),k[W+T+0]=s.x,k[W+T+1]=s.y,k[W+T+2]=s.z,k[W+T+3]=0),m===!0&&(s.fromBufferAttribute(A,N),k[W+T+4]=s.x,k[W+T+5]=s.y,k[W+T+6]=s.z,k[W+T+7]=0),x===!0&&(s.fromBufferAttribute(D,N),k[W+T+8]=s.x,k[W+T+9]=s.y,k[W+T+10]=s.z,k[W+T+11]=D.itemSize===4?s.w:1)}}c={count:f,texture:R,size:new Pt(y,S)},i.set(a,c),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<u.length;x++)d+=u[x];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",c.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",c.size)}return{update:r}}function F1(n,t,e,i){let s=new WeakMap;function r(l){let u=i.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==u&&(t.update(f),s.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==u&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let c=l.skeleton;s.get(c)!==u&&(c.update(),s.set(c,u))}return f}function o(){s=new WeakMap}function a(l){let u=l.target;u.removeEventListener("dispose",a),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:r,dispose:o}}var Bo=class extends fn{constructor(t,e,i,s,r,o,a,l,u,h=Rs){if(h!==Rs&&h!==Us)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Rs&&(i=Xi),i===void 0&&h===Us&&(i=Ns),super(null,s,r,o,a,l,h,i,u),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Rn,this.minFilter=l!==void 0?l:Rn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ed=new fn,Au=new Bo(1,1),wd=new zo,Sd=new ec,Td=new Oo,ku=[],Ru=[],Cu=new Float32Array(16),Pu=new Float32Array(9),zu=new Float32Array(4);function Ys(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=ku[s];if(r===void 0&&(r=new Float32Array(s),ku[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Oe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ne(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ta(n,t){let e=Ru[t];e===void 0&&(e=new Int32Array(t),Ru[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function B1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function H1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;n.uniform2fv(this.addr,t),Ne(e,t)}}function V1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;n.uniform3fv(this.addr,t),Ne(e,t)}}function G1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;n.uniform4fv(this.addr,t),Ne(e,t)}}function $1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Oe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(Oe(e,i))return;zu.set(i),n.uniformMatrix2fv(this.addr,!1,zu),Ne(e,i)}}function W1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Oe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(Oe(e,i))return;Pu.set(i),n.uniformMatrix3fv(this.addr,!1,Pu),Ne(e,i)}}function X1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Oe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(Oe(e,i))return;Cu.set(i),n.uniformMatrix4fv(this.addr,!1,Cu),Ne(e,i)}}function j1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Y1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;n.uniform2iv(this.addr,t),Ne(e,t)}}function Z1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;n.uniform3iv(this.addr,t),Ne(e,t)}}function K1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;n.uniform4iv(this.addr,t),Ne(e,t)}}function q1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function J1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;n.uniform2uiv(this.addr,t),Ne(e,t)}}function Q1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;n.uniform3uiv(this.addr,t),Ne(e,t)}}function tx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;n.uniform4uiv(this.addr,t),Ne(e,t)}}function ex(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Au.compareFunction=xd,r=Au):r=Ed,e.setTexture2D(t||r,s)}function nx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Sd,s)}function ix(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Td,s)}function sx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||wd,s)}function rx(n){switch(n){case 5126:return B1;case 35664:return H1;case 35665:return V1;case 35666:return G1;case 35674:return $1;case 35675:return W1;case 35676:return X1;case 5124:case 35670:return j1;case 35667:case 35671:return Y1;case 35668:case 35672:return Z1;case 35669:case 35673:return K1;case 5125:return q1;case 36294:return J1;case 36295:return Q1;case 36296:return tx;case 35678:case 36198:case 36298:case 36306:case 35682:return ex;case 35679:case 36299:case 36307:return nx;case 35680:case 36300:case 36308:case 36293:return ix;case 36289:case 36303:case 36311:case 36292:return sx}}function ox(n,t){n.uniform1fv(this.addr,t)}function ax(n,t){let e=Ys(t,this.size,2);n.uniform2fv(this.addr,e)}function lx(n,t){let e=Ys(t,this.size,3);n.uniform3fv(this.addr,e)}function cx(n,t){let e=Ys(t,this.size,4);n.uniform4fv(this.addr,e)}function hx(n,t){let e=Ys(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function ux(n,t){let e=Ys(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function dx(n,t){let e=Ys(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function fx(n,t){n.uniform1iv(this.addr,t)}function px(n,t){n.uniform2iv(this.addr,t)}function mx(n,t){n.uniform3iv(this.addr,t)}function gx(n,t){n.uniform4iv(this.addr,t)}function xx(n,t){n.uniform1uiv(this.addr,t)}function yx(n,t){n.uniform2uiv(this.addr,t)}function vx(n,t){n.uniform3uiv(this.addr,t)}function _x(n,t){n.uniform4uiv(this.addr,t)}function bx(n,t,e){let i=this.cache,s=t.length,r=ta(e,s);Oe(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Ed,r[o])}function Mx(n,t,e){let i=this.cache,s=t.length,r=ta(e,s);Oe(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Sd,r[o])}function Ex(n,t,e){let i=this.cache,s=t.length,r=ta(e,s);Oe(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Td,r[o])}function wx(n,t,e){let i=this.cache,s=t.length,r=ta(e,s);Oe(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||wd,r[o])}function Sx(n){switch(n){case 5126:return ox;case 35664:return ax;case 35665:return lx;case 35666:return cx;case 35674:return hx;case 35675:return ux;case 35676:return dx;case 5124:case 35670:return fx;case 35667:case 35671:return px;case 35668:case 35672:return mx;case 35669:case 35673:return gx;case 5125:return xx;case 36294:return yx;case 36295:return vx;case 36296:return _x;case 35678:case 36198:case 36298:case 36306:case 35682:return bx;case 35679:case 36299:case 36307:return Mx;case 35680:case 36300:case 36308:case 36293:return Ex;case 36289:case 36303:case 36311:case 36292:return wx}}var sc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=rx(e.type)}},rc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Sx(e.type)}},oc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},al=/(\w+)(\])?(\[|\.)?/g;function Iu(n,t){n.seq.push(t),n.map[t.id]=t}function Tx(n,t,e){let i=n.name,s=i.length;for(al.lastIndex=0;;){let r=al.exec(i),o=al.lastIndex,a=r[1],l=r[2]==="]",u=r[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===s){Iu(e,u===void 0?new sc(a,n,t):new rc(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new oc(a),Iu(e,f)),e=f}}}var zs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Tx(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Du(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Ax=37297,kx=0;function Rx(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Lu=new qt;function Cx(n){se._getMatrix(Lu,se.workingColorSpace,n);let t=`mat3( ${Lu.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(n)){case Qo:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Ou(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Rx(n.getShaderSource(t),o)}else return s}function Px(n,t){let e=Cx(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function zx(n,t){let e;switch(t){case Vp:e="Linear";break;case Gp:e="Reinhard";break;case $p:e="Cineon";break;case Wp:e="ACESFilmic";break;case jp:e="AgX";break;case Yp:e="Neutral";break;case Xp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var fo=new it;function Ix(){se.getLuminanceCoefficients(fo);let n=fo.x.toFixed(4),t=fo.y.toFixed(4),e=fo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fr).join(`
`)}function Lx(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Ox(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function fr(n){return n!==""}function Nu(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Uu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Nx=/^[ \t]*#include +<([\w\d./]+)>/gm;function ac(n){return n.replace(Nx,Fx)}var Ux=new Map;function Fx(n,t){let e=Jt[t];if(e===void 0){let i=Ux.get(t);if(i!==void 0)e=Jt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return ac(e)}var Bx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fu(n){return n.replace(Bx,Hx)}function Hx(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bu(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Vx(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===id?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===bp?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Zn&&(t="SHADOWMAP_TYPE_VSM"),t}function Gx(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ds:case Ls:t="ENVMAP_TYPE_CUBE";break;case Jo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function $x(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ls&&(t="ENVMAP_MODE_REFRACTION"),t}function Wx(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case sd:t="ENVMAP_BLENDING_MULTIPLY";break;case Bp:t="ENVMAP_BLENDING_MIX";break;case Hp:t="ENVMAP_BLENDING_ADD";break}return t}function Xx(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function jx(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Vx(e),u=Gx(e),h=$x(e),f=Wx(e),c=Xx(e),d=Dx(e),m=Lx(r),x=s.createProgram(),g,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(fr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(fr).join(`
`),p.length>0&&(p+=`
`)):(g=[Bu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fr).join(`
`),p=[Bu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",c?"#define CUBEUV_TEXEL_WIDTH "+c.texelWidth:"",c?"#define CUBEUV_TEXEL_HEIGHT "+c.texelHeight:"",c?"#define CUBEUV_MAX_MIP "+c.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ei?"#define TONE_MAPPING":"",e.toneMapping!==Ei?Jt.tonemapping_pars_fragment:"",e.toneMapping!==Ei?zx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,Px("linearToOutputTexel",e.outputColorSpace),Ix(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fr).join(`
`)),o=ac(o),o=Nu(o,e),o=Uu(o,e),a=ac(a),a=Nu(a,e),a=Uu(a,e),o=Fu(o),a=Fu(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Qh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Qh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=_+g+o,y=_+p+a,S=Du(s,s.VERTEX_SHADER,v),k=Du(s,s.FRAGMENT_SHADER,y);s.attachShader(x,S),s.attachShader(x,k),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(O){if(n.debug.checkShaderErrors){let A=s.getProgramInfoLog(x).trim(),D=s.getShaderInfoLog(S).trim(),W=s.getShaderInfoLog(k).trim(),N=!0,T=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,S,k);else{let G=Ou(s,S,"vertex"),Y=Ou(s,k,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+A+`
`+G+`
`+Y)}else A!==""?console.warn("THREE.WebGLProgram: Program Info Log:",A):(D===""||W==="")&&(T=!1);T&&(O.diagnostics={runnable:N,programLog:A,vertexShader:{log:D,prefix:g},fragmentShader:{log:W,prefix:p}})}s.deleteShader(S),s.deleteShader(k),L=new zs(s,x),w=Ox(s,x)}let L;this.getUniforms=function(){return L===void 0&&R(this),L};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,Ax)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=kx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=k,this}var Yx=0,lc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new cc(t),e.set(t,i)),i}},cc=class{constructor(t){this.id=Yx++,this.code=t,this.usedTimes=0}};function Zx(n,t,e,i,s,r,o){let a=new _r,l=new lc,u=new Set,h=[],f=s.logarithmicDepthBuffer,c=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return u.add(w),w===0?"uv":`uv${w}`}function g(w,M,O,A,D){let W=A.fog,N=D.geometry,T=w.isMeshStandardMaterial?A.environment:null,G=(w.isMeshStandardMaterial?e:t).get(w.envMap||T),Y=G&&G.mapping===Jo?G.image.height:null,J=m[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let st=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,rt=st!==void 0?st.length:0,et=0;N.morphAttributes.position!==void 0&&(et=1),N.morphAttributes.normal!==void 0&&(et=2),N.morphAttributes.color!==void 0&&(et=3);let yt,U,Q,nt;if(J){let Ft=On[J];yt=Ft.vertexShader,U=Ft.fragmentShader}else yt=w.vertexShader,U=w.fragmentShader,l.update(w),Q=l.getVertexShaderID(w),nt=l.getFragmentShaderID(w);let tt=n.getRenderTarget(),_t=n.state.buffers.depth.getReversed(),j=D.isInstancedMesh===!0,K=D.isBatchedMesh===!0,lt=!!w.map,P=!!w.matcap,X=!!G,z=!!w.aoMap,ft=!!w.lightMap,pt=!!w.bumpMap,Tt=!!w.normalMap,bt=!!w.displacementMap,At=!!w.emissiveMap,Ct=!!w.metalnessMap,H=!!w.roughnessMap,C=w.anisotropy>0,ut=w.clearcoat>0,Mt=w.dispersion>0,St=w.iridescence>0,kt=w.sheen>0,Nt=w.transmission>0,Lt=C&&!!w.anisotropyMap,zt=ut&&!!w.clearcoatMap,Wt=ut&&!!w.clearcoatNormalMap,Z=ut&&!!w.clearcoatRoughnessMap,b=St&&!!w.iridescenceMap,E=St&&!!w.iridescenceThicknessMap,I=kt&&!!w.sheenColorMap,F=kt&&!!w.sheenRoughnessMap,V=!!w.specularMap,ht=!!w.specularColorMap,dt=!!w.specularIntensityMap,$=Nt&&!!w.transmissionMap,ot=Nt&&!!w.thicknessMap,at=!!w.gradientMap,q=!!w.alphaMap,mt=w.alphaTest>0,vt=!!w.alphaHash,It=!!w.extensions,Ut=Ei;w.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Ut=n.toneMapping);let jt={shaderID:J,shaderType:w.type,shaderName:w.name,vertexShader:yt,fragmentShader:U,defines:w.defines,customVertexShaderID:Q,customFragmentShaderID:nt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:K,batchingColor:K&&D._colorsTexture!==null,instancing:j,instancingColor:j&&D.instanceColor!==null,instancingMorph:j&&D.morphTexture!==null,supportsVertexTextures:c,outputColorSpace:tt===null?n.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:js,alphaToCoverage:!!w.alphaToCoverage,map:lt,matcap:P,envMap:X,envMapMode:X&&G.mapping,envMapCubeUVHeight:Y,aoMap:z,lightMap:ft,bumpMap:pt,normalMap:Tt,displacementMap:c&&bt,emissiveMap:At,normalMapObjectSpace:Tt&&w.normalMapType===Jp,normalMapTangentSpace:Tt&&w.normalMapType===gd,metalnessMap:Ct,roughnessMap:H,anisotropy:C,anisotropyMap:Lt,clearcoat:ut,clearcoatMap:zt,clearcoatNormalMap:Wt,clearcoatRoughnessMap:Z,dispersion:Mt,iridescence:St,iridescenceMap:b,iridescenceThicknessMap:E,sheen:kt,sheenColorMap:I,sheenRoughnessMap:F,specularMap:V,specularColorMap:ht,specularIntensityMap:dt,transmission:Nt,transmissionMap:$,thicknessMap:ot,gradientMap:at,opaque:w.transparent===!1&&w.blending===ks&&w.alphaToCoverage===!1,alphaMap:q,alphaTest:mt,alphaHash:vt,combine:w.combine,mapUv:lt&&x(w.map.channel),aoMapUv:z&&x(w.aoMap.channel),lightMapUv:ft&&x(w.lightMap.channel),bumpMapUv:pt&&x(w.bumpMap.channel),normalMapUv:Tt&&x(w.normalMap.channel),displacementMapUv:bt&&x(w.displacementMap.channel),emissiveMapUv:At&&x(w.emissiveMap.channel),metalnessMapUv:Ct&&x(w.metalnessMap.channel),roughnessMapUv:H&&x(w.roughnessMap.channel),anisotropyMapUv:Lt&&x(w.anisotropyMap.channel),clearcoatMapUv:zt&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:Wt&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:b&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:E&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:I&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:F&&x(w.sheenRoughnessMap.channel),specularMapUv:V&&x(w.specularMap.channel),specularColorMapUv:ht&&x(w.specularColorMap.channel),specularIntensityMapUv:dt&&x(w.specularIntensityMap.channel),transmissionMapUv:$&&x(w.transmissionMap.channel),thicknessMapUv:ot&&x(w.thicknessMap.channel),alphaMapUv:q&&x(w.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Tt||C),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!N.attributes.uv&&(lt||q),fog:!!W,useFog:w.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:_t,skinning:D.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:et,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&O.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ut,decodeVideoTexture:lt&&w.map.isVideoTexture===!0&&se.getTransfer(w.map.colorSpace)===pe,decodeVideoTextureEmissive:At&&w.emissiveMap.isVideoTexture===!0&&se.getTransfer(w.emissiveMap.colorSpace)===pe,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Nn,flipSided:w.side===dn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:It&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&w.extensions.multiDraw===!0||K)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return jt.vertexUv1s=u.has(1),jt.vertexUv2s=u.has(2),jt.vertexUv3s=u.has(3),u.clear(),jt}function p(w){let M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(let O in w.defines)M.push(O),M.push(w.defines[O]);return w.isRawShaderMaterial===!1&&(_(M,w),v(M,w),M.push(n.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function _(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function v(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function y(w){let M=m[w.type],O;if(M){let A=On[M];O=Fm.clone(A.uniforms)}else O=w.uniforms;return O}function S(w,M){let O;for(let A=0,D=h.length;A<D;A++){let W=h[A];if(W.cacheKey===M){O=W,++O.usedTimes;break}}return O===void 0&&(O=new jx(n,M,w,r),h.push(O)),O}function k(w){if(--w.usedTimes===0){let M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function R(w){l.remove(w)}function L(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:S,releaseProgram:k,releaseShaderCache:R,programs:h,dispose:L}}function Kx(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function qx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Hu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Vu(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f,c,d,m,x,g){let p=n[t];return p===void 0?(p={id:f.id,object:f,geometry:c,material:d,groupOrder:m,renderOrder:f.renderOrder,z:x,group:g},n[t]=p):(p.id=f.id,p.object=f,p.geometry=c,p.material=d,p.groupOrder=m,p.renderOrder=f.renderOrder,p.z=x,p.group=g),t++,p}function a(f,c,d,m,x,g){let p=o(f,c,d,m,x,g);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(f,c,d,m,x,g){let p=o(f,c,d,m,x,g);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function u(f,c){e.length>1&&e.sort(f||qx),i.length>1&&i.sort(c||Hu),s.length>1&&s.sort(c||Hu)}function h(){for(let f=t,c=n.length;f<c;f++){let d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:u}}function Jx(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Vu,n.set(i,[o])):s>=r.length?(o=new Vu,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Qx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new it,color:new te};break;case"SpotLight":e={position:new it,direction:new it,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new it,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new it,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new it,halfWidth:new it,halfHeight:new it};break}return n[t.id]=e,e}}}function ty(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var ey=0;function ny(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function iy(n){let t=new Qx,e=ty(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new it);let s=new it,r=new re,o=new re;function a(u){let h=0,f=0,c=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,_=0,v=0,y=0,S=0,k=0,R=0;u.sort(ny);for(let w=0,M=u.length;w<M;w++){let O=u[w],A=O.color,D=O.intensity,W=O.distance,N=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)h+=A.r*D,f+=A.g*D,c+=A.b*D;else if(O.isLightProbe){for(let T=0;T<9;T++)i.probe[T].addScaledVector(O.sh.coefficients[T],D);R++}else if(O.isDirectionalLight){let T=t.get(O);if(T.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let G=O.shadow,Y=e.get(O);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,i.directionalShadow[d]=Y,i.directionalShadowMap[d]=N,i.directionalShadowMatrix[d]=O.shadow.matrix,_++}i.directional[d]=T,d++}else if(O.isSpotLight){let T=t.get(O);T.position.setFromMatrixPosition(O.matrixWorld),T.color.copy(A).multiplyScalar(D),T.distance=W,T.coneCos=Math.cos(O.angle),T.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),T.decay=O.decay,i.spot[x]=T;let G=O.shadow;if(O.map&&(i.spotLightMap[S]=O.map,S++,G.updateMatrices(O),O.castShadow&&k++),i.spotLightMatrix[x]=G.matrix,O.castShadow){let Y=e.get(O);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,i.spotShadow[x]=Y,i.spotShadowMap[x]=N,y++}x++}else if(O.isRectAreaLight){let T=t.get(O);T.color.copy(A).multiplyScalar(D),T.halfWidth.set(O.width*.5,0,0),T.halfHeight.set(0,O.height*.5,0),i.rectArea[g]=T,g++}else if(O.isPointLight){let T=t.get(O);if(T.color.copy(O.color).multiplyScalar(O.intensity),T.distance=O.distance,T.decay=O.decay,O.castShadow){let G=O.shadow,Y=e.get(O);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,Y.shadowCameraNear=G.camera.near,Y.shadowCameraFar=G.camera.far,i.pointShadow[m]=Y,i.pointShadowMap[m]=N,i.pointShadowMatrix[m]=O.shadow.matrix,v++}i.point[m]=T,m++}else if(O.isHemisphereLight){let T=t.get(O);T.skyColor.copy(O.color).multiplyScalar(D),T.groundColor.copy(O.groundColor).multiplyScalar(D),i.hemi[p]=T,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ot.LTC_FLOAT_1,i.rectAreaLTC2=Ot.LTC_FLOAT_2):(i.rectAreaLTC1=Ot.LTC_HALF_1,i.rectAreaLTC2=Ot.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=c;let L=i.hash;(L.directionalLength!==d||L.pointLength!==m||L.spotLength!==x||L.rectAreaLength!==g||L.hemiLength!==p||L.numDirectionalShadows!==_||L.numPointShadows!==v||L.numSpotShadows!==y||L.numSpotMaps!==S||L.numLightProbes!==R)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=y+S-k,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=k,i.numLightProbes=R,L.directionalLength=d,L.pointLength=m,L.spotLength=x,L.rectAreaLength=g,L.hemiLength=p,L.numDirectionalShadows=_,L.numPointShadows=v,L.numSpotShadows=y,L.numSpotMaps=S,L.numLightProbes=R,i.version=ey++)}function l(u,h){let f=0,c=0,d=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,_=u.length;p<_;p++){let v=u[p];if(v.isDirectionalLight){let y=i.directional[f];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),f++}else if(v.isSpotLight){let y=i.spot[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(v.isRectAreaLight){let y=i.rectArea[m];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(v.isPointLight){let y=i.point[c];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),c++}else if(v.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:i}}function Gu(n){let t=new iy(n),e=[],i=[];function s(h){u.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function sy(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Gu(n),t.set(s,[a])):r>=o.length?(a=new Gu(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var hc=class extends Ti{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Kp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},uc=class extends Ti{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},ry=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,oy=`uniform sampler2D shadow_pass;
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
}`;function ay(n,t,e){let i=new br,s=new Pt,r=new Pt,o=new ke,a=new hc({depthPacking:qp}),l=new uc,u={},h=e.maxTextureSize,f={[Si]:dn,[dn]:Si,[Nn]:Nn},c=new Bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pt},radius:{value:4}},vertexShader:ry,fragmentShader:oy}),d=c.clone();d.defines.HORIZONTAL_PASS=1;let m=new Ve;m.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new me(m,c),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=id;let p=this.type;this.render=function(k,R,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||k.length===0)return;let w=n.getRenderTarget(),M=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),A=n.state;A.setBlending(Mi),A.buffers.color.setClear(1,1,1,1),A.buffers.depth.setTest(!0),A.setScissorTest(!1);let D=p!==Zn&&this.type===Zn,W=p===Zn&&this.type!==Zn;for(let N=0,T=k.length;N<T;N++){let G=k[N],Y=G.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let J=Y.getFrameExtents();if(s.multiply(J),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,Y.mapSize.y=r.y)),Y.map===null||D===!0||W===!0){let rt=this.type!==Zn?{minFilter:Rn,magFilter:Rn}:{};Y.map!==null&&Y.map.dispose(),Y.map=new ei(s.x,s.y,rt),Y.map.texture.name=G.name+".shadowMap",Y.camera.updateProjectionMatrix()}n.setRenderTarget(Y.map),n.clear();let st=Y.getViewportCount();for(let rt=0;rt<st;rt++){let et=Y.getViewport(rt);o.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),A.viewport(o),Y.updateMatrices(G,rt),i=Y.getFrustum(),y(R,L,Y.camera,G,this.type)}Y.isPointLightShadow!==!0&&this.type===Zn&&_(Y,L),Y.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(w,M,O)};function _(k,R){let L=t.update(x);c.defines.VSM_SAMPLES!==k.blurSamples&&(c.defines.VSM_SAMPLES=k.blurSamples,d.defines.VSM_SAMPLES=k.blurSamples,c.needsUpdate=!0,d.needsUpdate=!0),k.mapPass===null&&(k.mapPass=new ei(s.x,s.y)),c.uniforms.shadow_pass.value=k.map.texture,c.uniforms.resolution.value=k.mapSize,c.uniforms.radius.value=k.radius,n.setRenderTarget(k.mapPass),n.clear(),n.renderBufferDirect(R,null,L,c,x,null),d.uniforms.shadow_pass.value=k.mapPass.texture,d.uniforms.resolution.value=k.mapSize,d.uniforms.radius.value=k.radius,n.setRenderTarget(k.map),n.clear(),n.renderBufferDirect(R,null,L,d,x,null)}function v(k,R,L,w){let M=null,O=L.isPointLight===!0?k.customDistanceMaterial:k.customDepthMaterial;if(O!==void 0)M=O;else if(M=L.isPointLight===!0?l:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let A=M.uuid,D=R.uuid,W=u[A];W===void 0&&(W={},u[A]=W);let N=W[D];N===void 0&&(N=M.clone(),W[D]=N,R.addEventListener("dispose",S)),M=N}if(M.visible=R.visible,M.wireframe=R.wireframe,w===Zn?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:f[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,L.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let A=n.properties.get(M);A.light=L}return M}function y(k,R,L,w,M){if(k.visible===!1)return;if(k.layers.test(R.layers)&&(k.isMesh||k.isLine||k.isPoints)&&(k.castShadow||k.receiveShadow&&M===Zn)&&(!k.frustumCulled||i.intersectsObject(k))){k.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,k.matrixWorld);let D=t.update(k),W=k.material;if(Array.isArray(W)){let N=D.groups;for(let T=0,G=N.length;T<G;T++){let Y=N[T],J=W[Y.materialIndex];if(J&&J.visible){let st=v(k,J,w,M);k.onBeforeShadow(n,k,R,L,D,st,Y),n.renderBufferDirect(L,null,D,st,k,Y),k.onAfterShadow(n,k,R,L,D,st,Y)}}}else if(W.visible){let N=v(k,W,w,M);k.onBeforeShadow(n,k,R,L,D,N,null),n.renderBufferDirect(L,null,D,N,k,null),k.onAfterShadow(n,k,R,L,D,N,null)}}let A=k.children;for(let D=0,W=A.length;D<W;D++)y(A[D],R,L,w,M)}function S(k){k.target.removeEventListener("dispose",S);for(let L in u){let w=u[L],M=k.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}var ly={[gl]:xl,[yl]:bl,[vl]:Ml,[Is]:_l,[xl]:gl,[bl]:yl,[Ml]:vl,[_l]:Is};function cy(n,t){function e(){let $=!1,ot=new ke,at=null,q=new ke(0,0,0,0);return{setMask:function(mt){at!==mt&&!$&&(n.colorMask(mt,mt,mt,mt),at=mt)},setLocked:function(mt){$=mt},setClear:function(mt,vt,It,Ut,jt){jt===!0&&(mt*=Ut,vt*=Ut,It*=Ut),ot.set(mt,vt,It,Ut),q.equals(ot)===!1&&(n.clearColor(mt,vt,It,Ut),q.copy(ot))},reset:function(){$=!1,at=null,q.set(-1,0,0,0)}}}function i(){let $=!1,ot=!1,at=null,q=null,mt=null;return{setReversed:function(vt){if(ot!==vt){let It=t.get("EXT_clip_control");ot?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT);let Ut=mt;mt=null,this.setClear(Ut)}ot=vt},getReversed:function(){return ot},setTest:function(vt){vt?tt(n.DEPTH_TEST):_t(n.DEPTH_TEST)},setMask:function(vt){at!==vt&&!$&&(n.depthMask(vt),at=vt)},setFunc:function(vt){if(ot&&(vt=ly[vt]),q!==vt){switch(vt){case gl:n.depthFunc(n.NEVER);break;case xl:n.depthFunc(n.ALWAYS);break;case yl:n.depthFunc(n.LESS);break;case Is:n.depthFunc(n.LEQUAL);break;case vl:n.depthFunc(n.EQUAL);break;case _l:n.depthFunc(n.GEQUAL);break;case bl:n.depthFunc(n.GREATER);break;case Ml:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}q=vt}},setLocked:function(vt){$=vt},setClear:function(vt){mt!==vt&&(ot&&(vt=1-vt),n.clearDepth(vt),mt=vt)},reset:function(){$=!1,at=null,q=null,mt=null,ot=!1}}}function s(){let $=!1,ot=null,at=null,q=null,mt=null,vt=null,It=null,Ut=null,jt=null;return{setTest:function(Ft){$||(Ft?tt(n.STENCIL_TEST):_t(n.STENCIL_TEST))},setMask:function(Ft){ot!==Ft&&!$&&(n.stencilMask(Ft),ot=Ft)},setFunc:function(Ft,ne,ye){(at!==Ft||q!==ne||mt!==ye)&&(n.stencilFunc(Ft,ne,ye),at=Ft,q=ne,mt=ye)},setOp:function(Ft,ne,ye){(vt!==Ft||It!==ne||Ut!==ye)&&(n.stencilOp(Ft,ne,ye),vt=Ft,It=ne,Ut=ye)},setLocked:function(Ft){$=Ft},setClear:function(Ft){jt!==Ft&&(n.clearStencil(Ft),jt=Ft)},reset:function(){$=!1,ot=null,at=null,q=null,mt=null,vt=null,It=null,Ut=null,jt=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,u=new WeakMap,h={},f={},c=new WeakMap,d=[],m=null,x=!1,g=null,p=null,_=null,v=null,y=null,S=null,k=null,R=new te(0,0,0),L=0,w=!1,M=null,O=null,A=null,D=null,W=null,N=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),T=!1,G=0,Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(Y)[1]),T=G>=1):Y.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),T=G>=2);let J=null,st={},rt=n.getParameter(n.SCISSOR_BOX),et=n.getParameter(n.VIEWPORT),yt=new ke().fromArray(rt),U=new ke().fromArray(et);function Q($,ot,at,q){let mt=new Uint8Array(4),vt=n.createTexture();n.bindTexture($,vt),n.texParameteri($,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri($,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let It=0;It<at;It++)$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?n.texImage3D(ot,0,n.RGBA,1,1,q,0,n.RGBA,n.UNSIGNED_BYTE,mt):n.texImage2D(ot+It,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,mt);return vt}let nt={};nt[n.TEXTURE_2D]=Q(n.TEXTURE_2D,n.TEXTURE_2D,1),nt[n.TEXTURE_CUBE_MAP]=Q(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),nt[n.TEXTURE_2D_ARRAY]=Q(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),nt[n.TEXTURE_3D]=Q(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),tt(n.DEPTH_TEST),o.setFunc(Is),pt(!1),Tt($h),tt(n.CULL_FACE),z(Mi);function tt($){h[$]!==!0&&(n.enable($),h[$]=!0)}function _t($){h[$]!==!1&&(n.disable($),h[$]=!1)}function j($,ot){return f[$]!==ot?(n.bindFramebuffer($,ot),f[$]=ot,$===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ot),$===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ot),!0):!1}function K($,ot){let at=d,q=!1;if($){at=c.get(ot),at===void 0&&(at=[],c.set(ot,at));let mt=$.textures;if(at.length!==mt.length||at[0]!==n.COLOR_ATTACHMENT0){for(let vt=0,It=mt.length;vt<It;vt++)at[vt]=n.COLOR_ATTACHMENT0+vt;at.length=mt.length,q=!0}}else at[0]!==n.BACK&&(at[0]=n.BACK,q=!0);q&&n.drawBuffers(at)}function lt($){return m!==$?(n.useProgram($),m=$,!0):!1}let P={[Vi]:n.FUNC_ADD,[Ep]:n.FUNC_SUBTRACT,[wp]:n.FUNC_REVERSE_SUBTRACT};P[Sp]=n.MIN,P[Tp]=n.MAX;let X={[Ap]:n.ZERO,[kp]:n.ONE,[Rp]:n.SRC_COLOR,[pl]:n.SRC_ALPHA,[Lp]:n.SRC_ALPHA_SATURATE,[Ip]:n.DST_COLOR,[Pp]:n.DST_ALPHA,[Cp]:n.ONE_MINUS_SRC_COLOR,[ml]:n.ONE_MINUS_SRC_ALPHA,[Dp]:n.ONE_MINUS_DST_COLOR,[zp]:n.ONE_MINUS_DST_ALPHA,[Op]:n.CONSTANT_COLOR,[Np]:n.ONE_MINUS_CONSTANT_COLOR,[Up]:n.CONSTANT_ALPHA,[Fp]:n.ONE_MINUS_CONSTANT_ALPHA};function z($,ot,at,q,mt,vt,It,Ut,jt,Ft){if($===Mi){x===!0&&(_t(n.BLEND),x=!1);return}if(x===!1&&(tt(n.BLEND),x=!0),$!==Mp){if($!==g||Ft!==w){if((p!==Vi||y!==Vi)&&(n.blendEquation(n.FUNC_ADD),p=Vi,y=Vi),Ft)switch($){case ks:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wh:n.blendFunc(n.ONE,n.ONE);break;case Xh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case jh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case ks:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wh:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Xh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case jh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}_=null,v=null,S=null,k=null,R.set(0,0,0),L=0,g=$,w=Ft}return}mt=mt||ot,vt=vt||at,It=It||q,(ot!==p||mt!==y)&&(n.blendEquationSeparate(P[ot],P[mt]),p=ot,y=mt),(at!==_||q!==v||vt!==S||It!==k)&&(n.blendFuncSeparate(X[at],X[q],X[vt],X[It]),_=at,v=q,S=vt,k=It),(Ut.equals(R)===!1||jt!==L)&&(n.blendColor(Ut.r,Ut.g,Ut.b,jt),R.copy(Ut),L=jt),g=$,w=!1}function ft($,ot){$.side===Nn?_t(n.CULL_FACE):tt(n.CULL_FACE);let at=$.side===dn;ot&&(at=!at),pt(at),$.blending===ks&&$.transparent===!1?z(Mi):z($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),o.setFunc($.depthFunc),o.setTest($.depthTest),o.setMask($.depthWrite),r.setMask($.colorWrite);let q=$.stencilWrite;a.setTest(q),q&&(a.setMask($.stencilWriteMask),a.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),a.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),At($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?tt(n.SAMPLE_ALPHA_TO_COVERAGE):_t(n.SAMPLE_ALPHA_TO_COVERAGE)}function pt($){M!==$&&($?n.frontFace(n.CW):n.frontFace(n.CCW),M=$)}function Tt($){$!==vp?(tt(n.CULL_FACE),$!==O&&($===$h?n.cullFace(n.BACK):$===_p?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):_t(n.CULL_FACE),O=$}function bt($){$!==A&&(T&&n.lineWidth($),A=$)}function At($,ot,at){$?(tt(n.POLYGON_OFFSET_FILL),(D!==ot||W!==at)&&(n.polygonOffset(ot,at),D=ot,W=at)):_t(n.POLYGON_OFFSET_FILL)}function Ct($){$?tt(n.SCISSOR_TEST):_t(n.SCISSOR_TEST)}function H($){$===void 0&&($=n.TEXTURE0+N-1),J!==$&&(n.activeTexture($),J=$)}function C($,ot,at){at===void 0&&(J===null?at=n.TEXTURE0+N-1:at=J);let q=st[at];q===void 0&&(q={type:void 0,texture:void 0},st[at]=q),(q.type!==$||q.texture!==ot)&&(J!==at&&(n.activeTexture(at),J=at),n.bindTexture($,ot||nt[$]),q.type=$,q.texture=ot)}function ut(){let $=st[J];$!==void 0&&$.type!==void 0&&(n.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function Mt(){try{n.compressedTexImage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function St(){try{n.compressedTexImage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function kt(){try{n.texSubImage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Nt(){try{n.texSubImage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Lt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function zt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Wt(){try{n.texStorage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Z(){try{n.texStorage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function b(){try{n.texImage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function E(){try{n.texImage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function I($){yt.equals($)===!1&&(n.scissor($.x,$.y,$.z,$.w),yt.copy($))}function F($){U.equals($)===!1&&(n.viewport($.x,$.y,$.z,$.w),U.copy($))}function V($,ot){let at=u.get(ot);at===void 0&&(at=new WeakMap,u.set(ot,at));let q=at.get($);q===void 0&&(q=n.getUniformBlockIndex(ot,$.name),at.set($,q))}function ht($,ot){let q=u.get(ot).get($);l.get(ot)!==q&&(n.uniformBlockBinding(ot,q,$.__bindingPointIndex),l.set(ot,q))}function dt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},J=null,st={},f={},c=new WeakMap,d=[],m=null,x=!1,g=null,p=null,_=null,v=null,y=null,S=null,k=null,R=new te(0,0,0),L=0,w=!1,M=null,O=null,A=null,D=null,W=null,yt.set(0,0,n.canvas.width,n.canvas.height),U.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:tt,disable:_t,bindFramebuffer:j,drawBuffers:K,useProgram:lt,setBlending:z,setMaterial:ft,setFlipSided:pt,setCullFace:Tt,setLineWidth:bt,setPolygonOffset:At,setScissorTest:Ct,activeTexture:H,bindTexture:C,unbindTexture:ut,compressedTexImage2D:Mt,compressedTexImage3D:St,texImage2D:b,texImage3D:E,updateUBOMapping:V,uniformBlockBinding:ht,texStorage2D:Wt,texStorage3D:Z,texSubImage2D:kt,texSubImage3D:Nt,compressedTexSubImage2D:Lt,compressedTexSubImage3D:zt,scissor:I,viewport:F,reset:dt}}function $u(n,t,e,i){let s=hy(i);switch(e){case cd:return n*t;case ud:return n*t;case dd:return n*t*2;case fd:return n*t/s.components*s.byteLength;case Hc:return n*t/s.components*s.byteLength;case pd:return n*t*2/s.components*s.byteLength;case Vc:return n*t*2/s.components*s.byteLength;case hd:return n*t*3/s.components*s.byteLength;case kn:return n*t*4/s.components*s.byteLength;case Gc:return n*t*4/s.components*s.byteLength;case Eo:case wo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case So:case To:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Al:case Rl:return Math.max(n,16)*Math.max(t,8)/4;case Tl:case kl:return Math.max(n,8)*Math.max(t,8)/2;case Cl:case Pl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case zl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Il:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Dl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ll:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Nl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ul:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Fl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Bl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Hl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Vl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Gl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case $l:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Wl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Xl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ao:case jl:case Yl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case md:case Zl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Kl:case ql:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function hy(n){switch(n){case Qn:case od:return{byteLength:1,components:1};case yr:case ad:case kr:return{byteLength:2,components:1};case Fc:case Bc:return{byteLength:2,components:4};case Xi:case Uc:case Kn:return{byteLength:4,components:1};case ld:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function uy(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Pt,h=new WeakMap,f,c=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(H,C){return d?new OffscreenCanvas(H,C):Co("canvas")}function x(H,C,ut){let Mt=1,St=Ct(H);if((St.width>ut||St.height>ut)&&(Mt=ut/Math.max(St.width,St.height)),Mt<1)if(typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&H instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&H instanceof ImageBitmap||typeof VideoFrame<"u"&&H instanceof VideoFrame){let kt=Math.floor(Mt*St.width),Nt=Math.floor(Mt*St.height);f===void 0&&(f=m(kt,Nt));let Lt=C?m(kt,Nt):f;return Lt.width=kt,Lt.height=Nt,Lt.getContext("2d").drawImage(H,0,0,kt,Nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+St.width+"x"+St.height+") to ("+kt+"x"+Nt+")."),Lt}else return"data"in H&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+St.width+"x"+St.height+")."),H;return H}function g(H){return H.generateMipmaps}function p(H){n.generateMipmap(H)}function _(H){return H.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:H.isWebGL3DRenderTarget?n.TEXTURE_3D:H.isWebGLArrayRenderTarget||H.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(H,C,ut,Mt,St=!1){if(H!==null){if(n[H]!==void 0)return n[H];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+H+"'")}let kt=C;if(C===n.RED&&(ut===n.FLOAT&&(kt=n.R32F),ut===n.HALF_FLOAT&&(kt=n.R16F),ut===n.UNSIGNED_BYTE&&(kt=n.R8)),C===n.RED_INTEGER&&(ut===n.UNSIGNED_BYTE&&(kt=n.R8UI),ut===n.UNSIGNED_SHORT&&(kt=n.R16UI),ut===n.UNSIGNED_INT&&(kt=n.R32UI),ut===n.BYTE&&(kt=n.R8I),ut===n.SHORT&&(kt=n.R16I),ut===n.INT&&(kt=n.R32I)),C===n.RG&&(ut===n.FLOAT&&(kt=n.RG32F),ut===n.HALF_FLOAT&&(kt=n.RG16F),ut===n.UNSIGNED_BYTE&&(kt=n.RG8)),C===n.RG_INTEGER&&(ut===n.UNSIGNED_BYTE&&(kt=n.RG8UI),ut===n.UNSIGNED_SHORT&&(kt=n.RG16UI),ut===n.UNSIGNED_INT&&(kt=n.RG32UI),ut===n.BYTE&&(kt=n.RG8I),ut===n.SHORT&&(kt=n.RG16I),ut===n.INT&&(kt=n.RG32I)),C===n.RGB_INTEGER&&(ut===n.UNSIGNED_BYTE&&(kt=n.RGB8UI),ut===n.UNSIGNED_SHORT&&(kt=n.RGB16UI),ut===n.UNSIGNED_INT&&(kt=n.RGB32UI),ut===n.BYTE&&(kt=n.RGB8I),ut===n.SHORT&&(kt=n.RGB16I),ut===n.INT&&(kt=n.RGB32I)),C===n.RGBA_INTEGER&&(ut===n.UNSIGNED_BYTE&&(kt=n.RGBA8UI),ut===n.UNSIGNED_SHORT&&(kt=n.RGBA16UI),ut===n.UNSIGNED_INT&&(kt=n.RGBA32UI),ut===n.BYTE&&(kt=n.RGBA8I),ut===n.SHORT&&(kt=n.RGBA16I),ut===n.INT&&(kt=n.RGBA32I)),C===n.RGB&&ut===n.UNSIGNED_INT_5_9_9_9_REV&&(kt=n.RGB9_E5),C===n.RGBA){let Nt=St?Qo:se.getTransfer(Mt);ut===n.FLOAT&&(kt=n.RGBA32F),ut===n.HALF_FLOAT&&(kt=n.RGBA16F),ut===n.UNSIGNED_BYTE&&(kt=Nt===pe?n.SRGB8_ALPHA8:n.RGBA8),ut===n.UNSIGNED_SHORT_4_4_4_4&&(kt=n.RGBA4),ut===n.UNSIGNED_SHORT_5_5_5_1&&(kt=n.RGB5_A1)}return(kt===n.R16F||kt===n.R32F||kt===n.RG16F||kt===n.RG32F||kt===n.RGBA16F||kt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),kt}function y(H,C){let ut;return H?C===null||C===Xi||C===Ns?ut=n.DEPTH24_STENCIL8:C===Kn?ut=n.DEPTH32F_STENCIL8:C===yr&&(ut=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Xi||C===Ns?ut=n.DEPTH_COMPONENT24:C===Kn?ut=n.DEPTH_COMPONENT32F:C===yr&&(ut=n.DEPTH_COMPONENT16),ut}function S(H,C){return g(H)===!0||H.isFramebufferTexture&&H.minFilter!==Rn&&H.minFilter!==Un?Math.log2(Math.max(C.width,C.height))+1:H.mipmaps!==void 0&&H.mipmaps.length>0?H.mipmaps.length:H.isCompressedTexture&&Array.isArray(H.image)?C.mipmaps.length:1}function k(H){let C=H.target;C.removeEventListener("dispose",k),L(C),C.isVideoTexture&&h.delete(C)}function R(H){let C=H.target;C.removeEventListener("dispose",R),M(C)}function L(H){let C=i.get(H);if(C.__webglInit===void 0)return;let ut=H.source,Mt=c.get(ut);if(Mt){let St=Mt[C.__cacheKey];St.usedTimes--,St.usedTimes===0&&w(H),Object.keys(Mt).length===0&&c.delete(ut)}i.remove(H)}function w(H){let C=i.get(H);n.deleteTexture(C.__webglTexture);let ut=H.source,Mt=c.get(ut);delete Mt[C.__cacheKey],o.memory.textures--}function M(H){let C=i.get(H);if(H.depthTexture&&(H.depthTexture.dispose(),i.remove(H.depthTexture)),H.isWebGLCubeRenderTarget)for(let Mt=0;Mt<6;Mt++){if(Array.isArray(C.__webglFramebuffer[Mt]))for(let St=0;St<C.__webglFramebuffer[Mt].length;St++)n.deleteFramebuffer(C.__webglFramebuffer[Mt][St]);else n.deleteFramebuffer(C.__webglFramebuffer[Mt]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[Mt])}else{if(Array.isArray(C.__webglFramebuffer))for(let Mt=0;Mt<C.__webglFramebuffer.length;Mt++)n.deleteFramebuffer(C.__webglFramebuffer[Mt]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let Mt=0;Mt<C.__webglColorRenderbuffer.length;Mt++)C.__webglColorRenderbuffer[Mt]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[Mt]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let ut=H.textures;for(let Mt=0,St=ut.length;Mt<St;Mt++){let kt=i.get(ut[Mt]);kt.__webglTexture&&(n.deleteTexture(kt.__webglTexture),o.memory.textures--),i.remove(ut[Mt])}i.remove(H)}let O=0;function A(){O=0}function D(){let H=O;return H>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+H+" texture units while this GPU supports only "+s.maxTextures),O+=1,H}function W(H){let C=[];return C.push(H.wrapS),C.push(H.wrapT),C.push(H.wrapR||0),C.push(H.magFilter),C.push(H.minFilter),C.push(H.anisotropy),C.push(H.internalFormat),C.push(H.format),C.push(H.type),C.push(H.generateMipmaps),C.push(H.premultiplyAlpha),C.push(H.flipY),C.push(H.unpackAlignment),C.push(H.colorSpace),C.join()}function N(H,C){let ut=i.get(H);if(H.isVideoTexture&&bt(H),H.isRenderTargetTexture===!1&&H.version>0&&ut.__version!==H.version){let Mt=H.image;if(Mt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Mt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{U(ut,H,C);return}}e.bindTexture(n.TEXTURE_2D,ut.__webglTexture,n.TEXTURE0+C)}function T(H,C){let ut=i.get(H);if(H.version>0&&ut.__version!==H.version){U(ut,H,C);return}e.bindTexture(n.TEXTURE_2D_ARRAY,ut.__webglTexture,n.TEXTURE0+C)}function G(H,C){let ut=i.get(H);if(H.version>0&&ut.__version!==H.version){U(ut,H,C);return}e.bindTexture(n.TEXTURE_3D,ut.__webglTexture,n.TEXTURE0+C)}function Y(H,C){let ut=i.get(H);if(H.version>0&&ut.__version!==H.version){Q(ut,H,C);return}e.bindTexture(n.TEXTURE_CUBE_MAP,ut.__webglTexture,n.TEXTURE0+C)}let J={[Os]:n.REPEAT,[$i]:n.CLAMP_TO_EDGE,[Sl]:n.MIRRORED_REPEAT},st={[Rn]:n.NEAREST,[Zp]:n.NEAREST_MIPMAP_NEAREST,[Xr]:n.NEAREST_MIPMAP_LINEAR,[Un]:n.LINEAR,[Da]:n.LINEAR_MIPMAP_NEAREST,[Wi]:n.LINEAR_MIPMAP_LINEAR},rt={[Qp]:n.NEVER,[rm]:n.ALWAYS,[tm]:n.LESS,[xd]:n.LEQUAL,[em]:n.EQUAL,[sm]:n.GEQUAL,[nm]:n.GREATER,[im]:n.NOTEQUAL};function et(H,C){if(C.type===Kn&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===Un||C.magFilter===Da||C.magFilter===Xr||C.magFilter===Wi||C.minFilter===Un||C.minFilter===Da||C.minFilter===Xr||C.minFilter===Wi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(H,n.TEXTURE_WRAP_S,J[C.wrapS]),n.texParameteri(H,n.TEXTURE_WRAP_T,J[C.wrapT]),(H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY)&&n.texParameteri(H,n.TEXTURE_WRAP_R,J[C.wrapR]),n.texParameteri(H,n.TEXTURE_MAG_FILTER,st[C.magFilter]),n.texParameteri(H,n.TEXTURE_MIN_FILTER,st[C.minFilter]),C.compareFunction&&(n.texParameteri(H,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(H,n.TEXTURE_COMPARE_FUNC,rt[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Rn||C.minFilter!==Xr&&C.minFilter!==Wi||C.type===Kn&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let ut=t.get("EXT_texture_filter_anisotropic");n.texParameterf(H,ut.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function yt(H,C){let ut=!1;H.__webglInit===void 0&&(H.__webglInit=!0,C.addEventListener("dispose",k));let Mt=C.source,St=c.get(Mt);St===void 0&&(St={},c.set(Mt,St));let kt=W(C);if(kt!==H.__cacheKey){St[kt]===void 0&&(St[kt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,ut=!0),St[kt].usedTimes++;let Nt=St[H.__cacheKey];Nt!==void 0&&(St[H.__cacheKey].usedTimes--,Nt.usedTimes===0&&w(C)),H.__cacheKey=kt,H.__webglTexture=St[kt].texture}return ut}function U(H,C,ut){let Mt=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(Mt=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(Mt=n.TEXTURE_3D);let St=yt(H,C),kt=C.source;e.bindTexture(Mt,H.__webglTexture,n.TEXTURE0+ut);let Nt=i.get(kt);if(kt.version!==Nt.__version||St===!0){e.activeTexture(n.TEXTURE0+ut);let Lt=se.getPrimaries(se.workingColorSpace),zt=C.colorSpace===_i?null:se.getPrimaries(C.colorSpace),Wt=C.colorSpace===_i||Lt===zt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);let Z=x(C.image,!1,s.maxTextureSize);Z=At(C,Z);let b=r.convert(C.format,C.colorSpace),E=r.convert(C.type),I=v(C.internalFormat,b,E,C.colorSpace,C.isVideoTexture);et(Mt,C);let F,V=C.mipmaps,ht=C.isVideoTexture!==!0,dt=Nt.__version===void 0||St===!0,$=kt.dataReady,ot=S(C,Z);if(C.isDepthTexture)I=y(C.format===Us,C.type),dt&&(ht?e.texStorage2D(n.TEXTURE_2D,1,I,Z.width,Z.height):e.texImage2D(n.TEXTURE_2D,0,I,Z.width,Z.height,0,b,E,null));else if(C.isDataTexture)if(V.length>0){ht&&dt&&e.texStorage2D(n.TEXTURE_2D,ot,I,V[0].width,V[0].height);for(let at=0,q=V.length;at<q;at++)F=V[at],ht?$&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,F.width,F.height,b,E,F.data):e.texImage2D(n.TEXTURE_2D,at,I,F.width,F.height,0,b,E,F.data);C.generateMipmaps=!1}else ht?(dt&&e.texStorage2D(n.TEXTURE_2D,ot,I,Z.width,Z.height),$&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Z.width,Z.height,b,E,Z.data)):e.texImage2D(n.TEXTURE_2D,0,I,Z.width,Z.height,0,b,E,Z.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){ht&&dt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ot,I,V[0].width,V[0].height,Z.depth);for(let at=0,q=V.length;at<q;at++)if(F=V[at],C.format!==kn)if(b!==null)if(ht){if($)if(C.layerUpdates.size>0){let mt=$u(F.width,F.height,C.format,C.type);for(let vt of C.layerUpdates){let It=F.data.subarray(vt*mt/F.data.BYTES_PER_ELEMENT,(vt+1)*mt/F.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,vt,F.width,F.height,1,b,It)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,F.width,F.height,Z.depth,b,F.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,at,I,F.width,F.height,Z.depth,0,F.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?$&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,F.width,F.height,Z.depth,b,E,F.data):e.texImage3D(n.TEXTURE_2D_ARRAY,at,I,F.width,F.height,Z.depth,0,b,E,F.data)}else{ht&&dt&&e.texStorage2D(n.TEXTURE_2D,ot,I,V[0].width,V[0].height);for(let at=0,q=V.length;at<q;at++)F=V[at],C.format!==kn?b!==null?ht?$&&e.compressedTexSubImage2D(n.TEXTURE_2D,at,0,0,F.width,F.height,b,F.data):e.compressedTexImage2D(n.TEXTURE_2D,at,I,F.width,F.height,0,F.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?$&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,F.width,F.height,b,E,F.data):e.texImage2D(n.TEXTURE_2D,at,I,F.width,F.height,0,b,E,F.data)}else if(C.isDataArrayTexture)if(ht){if(dt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ot,I,Z.width,Z.height,Z.depth),$)if(C.layerUpdates.size>0){let at=$u(Z.width,Z.height,C.format,C.type);for(let q of C.layerUpdates){let mt=Z.data.subarray(q*at/Z.data.BYTES_PER_ELEMENT,(q+1)*at/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,q,Z.width,Z.height,1,b,E,mt)}C.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,b,E,Z.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,I,Z.width,Z.height,Z.depth,0,b,E,Z.data);else if(C.isData3DTexture)ht?(dt&&e.texStorage3D(n.TEXTURE_3D,ot,I,Z.width,Z.height,Z.depth),$&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,b,E,Z.data)):e.texImage3D(n.TEXTURE_3D,0,I,Z.width,Z.height,Z.depth,0,b,E,Z.data);else if(C.isFramebufferTexture){if(dt)if(ht)e.texStorage2D(n.TEXTURE_2D,ot,I,Z.width,Z.height);else{let at=Z.width,q=Z.height;for(let mt=0;mt<ot;mt++)e.texImage2D(n.TEXTURE_2D,mt,I,at,q,0,b,E,null),at>>=1,q>>=1}}else if(V.length>0){if(ht&&dt){let at=Ct(V[0]);e.texStorage2D(n.TEXTURE_2D,ot,I,at.width,at.height)}for(let at=0,q=V.length;at<q;at++)F=V[at],ht?$&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,b,E,F):e.texImage2D(n.TEXTURE_2D,at,I,b,E,F);C.generateMipmaps=!1}else if(ht){if(dt){let at=Ct(Z);e.texStorage2D(n.TEXTURE_2D,ot,I,at.width,at.height)}$&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,b,E,Z)}else e.texImage2D(n.TEXTURE_2D,0,I,b,E,Z);g(C)&&p(Mt),Nt.__version=kt.version,C.onUpdate&&C.onUpdate(C)}H.__version=C.version}function Q(H,C,ut){if(C.image.length!==6)return;let Mt=yt(H,C),St=C.source;e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+ut);let kt=i.get(St);if(St.version!==kt.__version||Mt===!0){e.activeTexture(n.TEXTURE0+ut);let Nt=se.getPrimaries(se.workingColorSpace),Lt=C.colorSpace===_i?null:se.getPrimaries(C.colorSpace),zt=C.colorSpace===_i||Nt===Lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);let Wt=C.isCompressedTexture||C.image[0].isCompressedTexture,Z=C.image[0]&&C.image[0].isDataTexture,b=[];for(let q=0;q<6;q++)!Wt&&!Z?b[q]=x(C.image[q],!0,s.maxCubemapSize):b[q]=Z?C.image[q].image:C.image[q],b[q]=At(C,b[q]);let E=b[0],I=r.convert(C.format,C.colorSpace),F=r.convert(C.type),V=v(C.internalFormat,I,F,C.colorSpace),ht=C.isVideoTexture!==!0,dt=kt.__version===void 0||Mt===!0,$=St.dataReady,ot=S(C,E);et(n.TEXTURE_CUBE_MAP,C);let at;if(Wt){ht&&dt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ot,V,E.width,E.height);for(let q=0;q<6;q++){at=b[q].mipmaps;for(let mt=0;mt<at.length;mt++){let vt=at[mt];C.format!==kn?I!==null?ht?$&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,mt,0,0,vt.width,vt.height,I,vt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,mt,V,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ht?$&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,mt,0,0,vt.width,vt.height,I,F,vt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,mt,V,vt.width,vt.height,0,I,F,vt.data)}}}else{if(at=C.mipmaps,ht&&dt){at.length>0&&ot++;let q=Ct(b[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ot,V,q.width,q.height)}for(let q=0;q<6;q++)if(Z){ht?$&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,b[q].width,b[q].height,I,F,b[q].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,V,b[q].width,b[q].height,0,I,F,b[q].data);for(let mt=0;mt<at.length;mt++){let It=at[mt].image[q].image;ht?$&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,mt+1,0,0,It.width,It.height,I,F,It.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,mt+1,V,It.width,It.height,0,I,F,It.data)}}else{ht?$&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,I,F,b[q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,V,I,F,b[q]);for(let mt=0;mt<at.length;mt++){let vt=at[mt];ht?$&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,mt+1,0,0,I,F,vt.image[q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,mt+1,V,I,F,vt.image[q])}}}g(C)&&p(n.TEXTURE_CUBE_MAP),kt.__version=St.version,C.onUpdate&&C.onUpdate(C)}H.__version=C.version}function nt(H,C,ut,Mt,St,kt){let Nt=r.convert(ut.format,ut.colorSpace),Lt=r.convert(ut.type),zt=v(ut.internalFormat,Nt,Lt,ut.colorSpace),Wt=i.get(C),Z=i.get(ut);if(Z.__renderTarget=C,!Wt.__hasExternalTextures){let b=Math.max(1,C.width>>kt),E=Math.max(1,C.height>>kt);St===n.TEXTURE_3D||St===n.TEXTURE_2D_ARRAY?e.texImage3D(St,kt,zt,b,E,C.depth,0,Nt,Lt,null):e.texImage2D(St,kt,zt,b,E,0,Nt,Lt,null)}e.bindFramebuffer(n.FRAMEBUFFER,H),Tt(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Mt,St,Z.__webglTexture,0,pt(C)):(St===n.TEXTURE_2D||St>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&St<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Mt,St,Z.__webglTexture,kt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function tt(H,C,ut){if(n.bindRenderbuffer(n.RENDERBUFFER,H),C.depthBuffer){let Mt=C.depthTexture,St=Mt&&Mt.isDepthTexture?Mt.type:null,kt=y(C.stencilBuffer,St),Nt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Lt=pt(C);Tt(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Lt,kt,C.width,C.height):ut?n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt,kt,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,kt,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Nt,n.RENDERBUFFER,H)}else{let Mt=C.textures;for(let St=0;St<Mt.length;St++){let kt=Mt[St],Nt=r.convert(kt.format,kt.colorSpace),Lt=r.convert(kt.type),zt=v(kt.internalFormat,Nt,Lt,kt.colorSpace),Wt=pt(C);ut&&Tt(C)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Wt,zt,C.width,C.height):Tt(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Wt,zt,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,zt,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function _t(H,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,H),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Mt=i.get(C.depthTexture);Mt.__renderTarget=C,(!Mt.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),N(C.depthTexture,0);let St=Mt.__webglTexture,kt=pt(C);if(C.depthTexture.format===Rs)Tt(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,St,0,kt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,St,0);else if(C.depthTexture.format===Us)Tt(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,St,0,kt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,St,0);else throw new Error("Unknown depthTexture format")}function j(H){let C=i.get(H),ut=H.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==H.depthTexture){let Mt=H.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),Mt){let St=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,Mt.removeEventListener("dispose",St)};Mt.addEventListener("dispose",St),C.__depthDisposeCallback=St}C.__boundDepthTexture=Mt}if(H.depthTexture&&!C.__autoAllocateDepthBuffer){if(ut)throw new Error("target.depthTexture not supported in Cube render targets");_t(C.__webglFramebuffer,H)}else if(ut){C.__webglDepthbuffer=[];for(let Mt=0;Mt<6;Mt++)if(e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[Mt]),C.__webglDepthbuffer[Mt]===void 0)C.__webglDepthbuffer[Mt]=n.createRenderbuffer(),tt(C.__webglDepthbuffer[Mt],H,!1);else{let St=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,kt=C.__webglDepthbuffer[Mt];n.bindRenderbuffer(n.RENDERBUFFER,kt),n.framebufferRenderbuffer(n.FRAMEBUFFER,St,n.RENDERBUFFER,kt)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),tt(C.__webglDepthbuffer,H,!1);else{let Mt=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,St=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,St),n.framebufferRenderbuffer(n.FRAMEBUFFER,Mt,n.RENDERBUFFER,St)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function K(H,C,ut){let Mt=i.get(H);C!==void 0&&nt(Mt.__webglFramebuffer,H,H.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ut!==void 0&&j(H)}function lt(H){let C=H.texture,ut=i.get(H),Mt=i.get(C);H.addEventListener("dispose",R);let St=H.textures,kt=H.isWebGLCubeRenderTarget===!0,Nt=St.length>1;if(Nt||(Mt.__webglTexture===void 0&&(Mt.__webglTexture=n.createTexture()),Mt.__version=C.version,o.memory.textures++),kt){ut.__webglFramebuffer=[];for(let Lt=0;Lt<6;Lt++)if(C.mipmaps&&C.mipmaps.length>0){ut.__webglFramebuffer[Lt]=[];for(let zt=0;zt<C.mipmaps.length;zt++)ut.__webglFramebuffer[Lt][zt]=n.createFramebuffer()}else ut.__webglFramebuffer[Lt]=n.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){ut.__webglFramebuffer=[];for(let Lt=0;Lt<C.mipmaps.length;Lt++)ut.__webglFramebuffer[Lt]=n.createFramebuffer()}else ut.__webglFramebuffer=n.createFramebuffer();if(Nt)for(let Lt=0,zt=St.length;Lt<zt;Lt++){let Wt=i.get(St[Lt]);Wt.__webglTexture===void 0&&(Wt.__webglTexture=n.createTexture(),o.memory.textures++)}if(H.samples>0&&Tt(H)===!1){ut.__webglMultisampledFramebuffer=n.createFramebuffer(),ut.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglMultisampledFramebuffer);for(let Lt=0;Lt<St.length;Lt++){let zt=St[Lt];ut.__webglColorRenderbuffer[Lt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ut.__webglColorRenderbuffer[Lt]);let Wt=r.convert(zt.format,zt.colorSpace),Z=r.convert(zt.type),b=v(zt.internalFormat,Wt,Z,zt.colorSpace,H.isXRRenderTarget===!0),E=pt(H);n.renderbufferStorageMultisample(n.RENDERBUFFER,E,b,H.width,H.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.RENDERBUFFER,ut.__webglColorRenderbuffer[Lt])}n.bindRenderbuffer(n.RENDERBUFFER,null),H.depthBuffer&&(ut.__webglDepthRenderbuffer=n.createRenderbuffer(),tt(ut.__webglDepthRenderbuffer,H,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(kt){e.bindTexture(n.TEXTURE_CUBE_MAP,Mt.__webglTexture),et(n.TEXTURE_CUBE_MAP,C);for(let Lt=0;Lt<6;Lt++)if(C.mipmaps&&C.mipmaps.length>0)for(let zt=0;zt<C.mipmaps.length;zt++)nt(ut.__webglFramebuffer[Lt][zt],H,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,zt);else nt(ut.__webglFramebuffer[Lt],H,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0);g(C)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Nt){for(let Lt=0,zt=St.length;Lt<zt;Lt++){let Wt=St[Lt],Z=i.get(Wt);e.bindTexture(n.TEXTURE_2D,Z.__webglTexture),et(n.TEXTURE_2D,Wt),nt(ut.__webglFramebuffer,H,Wt,n.COLOR_ATTACHMENT0+Lt,n.TEXTURE_2D,0),g(Wt)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let Lt=n.TEXTURE_2D;if((H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(Lt=H.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Lt,Mt.__webglTexture),et(Lt,C),C.mipmaps&&C.mipmaps.length>0)for(let zt=0;zt<C.mipmaps.length;zt++)nt(ut.__webglFramebuffer[zt],H,C,n.COLOR_ATTACHMENT0,Lt,zt);else nt(ut.__webglFramebuffer,H,C,n.COLOR_ATTACHMENT0,Lt,0);g(C)&&p(Lt),e.unbindTexture()}H.depthBuffer&&j(H)}function P(H){let C=H.textures;for(let ut=0,Mt=C.length;ut<Mt;ut++){let St=C[ut];if(g(St)){let kt=_(H),Nt=i.get(St).__webglTexture;e.bindTexture(kt,Nt),p(kt),e.unbindTexture()}}}let X=[],z=[];function ft(H){if(H.samples>0){if(Tt(H)===!1){let C=H.textures,ut=H.width,Mt=H.height,St=n.COLOR_BUFFER_BIT,kt=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Nt=i.get(H),Lt=C.length>1;if(Lt)for(let zt=0;zt<C.length;zt++)e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+zt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+zt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let zt=0;zt<C.length;zt++){if(H.resolveDepthBuffer&&(H.depthBuffer&&(St|=n.DEPTH_BUFFER_BIT),H.stencilBuffer&&H.resolveStencilBuffer&&(St|=n.STENCIL_BUFFER_BIT)),Lt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Nt.__webglColorRenderbuffer[zt]);let Wt=i.get(C[zt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Wt,0)}n.blitFramebuffer(0,0,ut,Mt,0,0,ut,Mt,St,n.NEAREST),l===!0&&(X.length=0,z.length=0,X.push(n.COLOR_ATTACHMENT0+zt),H.depthBuffer&&H.resolveDepthBuffer===!1&&(X.push(kt),z.push(kt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,z)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,X))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Lt)for(let zt=0;zt<C.length;zt++){e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+zt,n.RENDERBUFFER,Nt.__webglColorRenderbuffer[zt]);let Wt=i.get(C[zt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+zt,n.TEXTURE_2D,Wt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(H.depthBuffer&&H.resolveDepthBuffer===!1&&l){let C=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function pt(H){return Math.min(s.maxSamples,H.samples)}function Tt(H){let C=i.get(H);return H.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function bt(H){let C=o.render.frame;h.get(H)!==C&&(h.set(H,C),H.update())}function At(H,C){let ut=H.colorSpace,Mt=H.format,St=H.type;return H.isCompressedTexture===!0||H.isVideoTexture===!0||ut!==js&&ut!==_i&&(se.getTransfer(ut)===pe?(Mt!==kn||St!==Qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ut)),C}function Ct(H){return typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement?(u.width=H.naturalWidth||H.width,u.height=H.naturalHeight||H.height):typeof VideoFrame<"u"&&H instanceof VideoFrame?(u.width=H.displayWidth,u.height=H.displayHeight):(u.width=H.width,u.height=H.height),u}this.allocateTextureUnit=D,this.resetTextureUnits=A,this.setTexture2D=N,this.setTexture2DArray=T,this.setTexture3D=G,this.setTextureCube=Y,this.rebindTextures=K,this.setupRenderTarget=lt,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=j,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=Tt}function dy(n,t){function e(i,s=_i){let r,o=se.getTransfer(s);if(i===Qn)return n.UNSIGNED_BYTE;if(i===Fc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Bc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ld)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===od)return n.BYTE;if(i===ad)return n.SHORT;if(i===yr)return n.UNSIGNED_SHORT;if(i===Uc)return n.INT;if(i===Xi)return n.UNSIGNED_INT;if(i===Kn)return n.FLOAT;if(i===kr)return n.HALF_FLOAT;if(i===cd)return n.ALPHA;if(i===hd)return n.RGB;if(i===kn)return n.RGBA;if(i===ud)return n.LUMINANCE;if(i===dd)return n.LUMINANCE_ALPHA;if(i===Rs)return n.DEPTH_COMPONENT;if(i===Us)return n.DEPTH_STENCIL;if(i===fd)return n.RED;if(i===Hc)return n.RED_INTEGER;if(i===pd)return n.RG;if(i===Vc)return n.RG_INTEGER;if(i===Gc)return n.RGBA_INTEGER;if(i===Eo||i===wo||i===So||i===To)if(o===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Eo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Eo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===wo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===So)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===To)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Tl||i===Al||i===kl||i===Rl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Tl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===kl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Rl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Cl||i===Pl||i===zl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Cl||i===Pl)return o===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===zl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Il||i===Dl||i===Ll||i===Ol||i===Nl||i===Ul||i===Fl||i===Bl||i===Hl||i===Vl||i===Gl||i===$l||i===Wl||i===Xl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Il)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Dl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ll)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ol)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Nl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ul)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Fl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Bl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Hl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Vl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Gl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===$l)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Wl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Xl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ao||i===jl||i===Yl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ao)return o===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Yl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===md||i===Zl||i===Kl||i===ql)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ao)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Zl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Kl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ql)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ns?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var dc=class extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},un=class extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},fy={type:"move"},mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new un,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new un,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new it,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new it),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new un,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new it,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new it),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),p=this._getHandJoint(u,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=u.joints["index-finger-tip"],f=u.joints["thumb-tip"],c=h.position.distanceTo(f.position),d=.02,m=.005;u.inputState.pinching&&c>d+m?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&c<=d-m&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(fy)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new un;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},py=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,my=`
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

}`,fc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new fn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Bn({vertexShader:py,fragmentShader:my,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new me(new No(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pc=class extends ti{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,u=null,h=null,f=null,c=null,d=null,m=null,x=new fc,g=e.getContextAttributes(),p=null,_=null,v=[],y=[],S=new Pt,k=null,R=new We;R.viewport=new ke;let L=new We;L.viewport=new ke;let w=[R,L],M=new dc,O=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let Q=v[U];return Q===void 0&&(Q=new mr,v[U]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(U){let Q=v[U];return Q===void 0&&(Q=new mr,v[U]=Q),Q.getGripSpace()},this.getHand=function(U){let Q=v[U];return Q===void 0&&(Q=new mr,v[U]=Q),Q.getHandSpace()};function D(U){let Q=y.indexOf(U.inputSource);if(Q===-1)return;let nt=v[Q];nt!==void 0&&(nt.update(U.inputSource,U.frame,u||o),nt.dispatchEvent({type:U.type,data:U.inputSource}))}function W(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",N);for(let U=0;U<v.length;U++){let Q=y[U];Q!==null&&(y[U]=null,v[U].disconnect(Q))}O=null,A=null,x.reset(),t.setRenderTarget(p),d=null,c=null,f=null,s=null,_=null,yt.stop(),i.isPresenting=!1,t.setPixelRatio(k),t.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){r=U,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){a=U,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(U){u=U},this.getBaseLayer=function(){return c!==null?c:d},this.getBinding=function(){return f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(U){if(s=U,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",W),s.addEventListener("inputsourceschange",N),g.xrCompatible!==!0&&await e.makeXRCompatible(),k=t.getPixelRatio(),t.getSize(S),s.renderState.layers===void 0){let Q={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Q),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new ei(d.framebufferWidth,d.framebufferHeight,{format:kn,type:Qn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let Q=null,nt=null,tt=null;g.depth&&(tt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=g.stencil?Us:Rs,nt=g.stencil?Ns:Xi);let _t={colorFormat:e.RGBA8,depthFormat:tt,scaleFactor:r};f=new XRWebGLBinding(s,e),c=f.createProjectionLayer(_t),s.updateRenderState({layers:[c]}),t.setPixelRatio(1),t.setSize(c.textureWidth,c.textureHeight,!1),_=new ei(c.textureWidth,c.textureHeight,{format:kn,type:Qn,depthTexture:new Bo(c.textureWidth,c.textureHeight,nt,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await s.requestReferenceSpace(a),yt.setContext(s),yt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function N(U){for(let Q=0;Q<U.removed.length;Q++){let nt=U.removed[Q],tt=y.indexOf(nt);tt>=0&&(y[tt]=null,v[tt].disconnect(nt))}for(let Q=0;Q<U.added.length;Q++){let nt=U.added[Q],tt=y.indexOf(nt);if(tt===-1){for(let j=0;j<v.length;j++)if(j>=y.length){y.push(nt),tt=j;break}else if(y[j]===null){y[j]=nt,tt=j;break}if(tt===-1)break}let _t=v[tt];_t&&_t.connect(nt)}}let T=new it,G=new it;function Y(U,Q,nt){T.setFromMatrixPosition(Q.matrixWorld),G.setFromMatrixPosition(nt.matrixWorld);let tt=T.distanceTo(G),_t=Q.projectionMatrix.elements,j=nt.projectionMatrix.elements,K=_t[14]/(_t[10]-1),lt=_t[14]/(_t[10]+1),P=(_t[9]+1)/_t[5],X=(_t[9]-1)/_t[5],z=(_t[8]-1)/_t[0],ft=(j[8]+1)/j[0],pt=K*z,Tt=K*ft,bt=tt/(-z+ft),At=bt*-z;if(Q.matrixWorld.decompose(U.position,U.quaternion,U.scale),U.translateX(At),U.translateZ(bt),U.matrixWorld.compose(U.position,U.quaternion,U.scale),U.matrixWorldInverse.copy(U.matrixWorld).invert(),_t[10]===-1)U.projectionMatrix.copy(Q.projectionMatrix),U.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let Ct=K+bt,H=lt+bt,C=pt-At,ut=Tt+(tt-At),Mt=P*lt/H*Ct,St=X*lt/H*Ct;U.projectionMatrix.makePerspective(C,ut,Mt,St,Ct,H),U.projectionMatrixInverse.copy(U.projectionMatrix).invert()}}function J(U,Q){Q===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(Q.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(s===null)return;let Q=U.near,nt=U.far;x.texture!==null&&(x.depthNear>0&&(Q=x.depthNear),x.depthFar>0&&(nt=x.depthFar)),M.near=L.near=R.near=Q,M.far=L.far=R.far=nt,(O!==M.near||A!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),O=M.near,A=M.far),R.layers.mask=U.layers.mask|2,L.layers.mask=U.layers.mask|4,M.layers.mask=R.layers.mask|L.layers.mask;let tt=U.parent,_t=M.cameras;J(M,tt);for(let j=0;j<_t.length;j++)J(_t[j],tt);_t.length===2?Y(M,R,L):M.projectionMatrix.copy(R.projectionMatrix),st(U,M,tt)};function st(U,Q,nt){nt===null?U.matrix.copy(Q.matrixWorld):(U.matrix.copy(nt.matrixWorld),U.matrix.invert(),U.matrix.multiply(Q.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(Q.projectionMatrix),U.projectionMatrixInverse.copy(Q.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=vr*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(c===null&&d===null))return l},this.setFoveation=function(U){l=U,c!==null&&(c.fixedFoveation=U),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=U)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let rt=null;function et(U,Q){if(h=Q.getViewerPose(u||o),m=Q,h!==null){let nt=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let tt=!1;nt.length!==M.cameras.length&&(M.cameras.length=0,tt=!0);for(let j=0;j<nt.length;j++){let K=nt[j],lt=null;if(d!==null)lt=d.getViewport(K);else{let X=f.getViewSubImage(c,K);lt=X.viewport,j===0&&(t.setRenderTargetTextures(_,X.colorTexture,c.ignoreDepthValues?void 0:X.depthStencilTexture),t.setRenderTarget(_))}let P=w[j];P===void 0&&(P=new We,P.layers.enable(j),P.viewport=new ke,w[j]=P),P.matrix.fromArray(K.transform.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale),P.projectionMatrix.fromArray(K.projectionMatrix),P.projectionMatrixInverse.copy(P.projectionMatrix).invert(),P.viewport.set(lt.x,lt.y,lt.width,lt.height),j===0&&(M.matrix.copy(P.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),tt===!0&&M.cameras.push(P)}let _t=s.enabledFeatures;if(_t&&_t.includes("depth-sensing")){let j=f.getDepthInformation(nt[0]);j&&j.isValid&&j.texture&&x.init(t,j,s.renderState)}}for(let nt=0;nt<v.length;nt++){let tt=y[nt],_t=v[nt];tt!==null&&_t!==void 0&&_t.update(tt,Q,u||o)}rt&&rt(U,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),m=null}let yt=new Md;yt.setAnimationLoop(et),this.setAnimationLoop=function(U){rt=U},this.dispose=function(){}}},Bi=new Fn,gy=new re;function xy(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,bd(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,_,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),c(g,p),p.isMeshPhysicalMaterial&&d(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,_,v):p.isSpriteMaterial?u(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===dn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===dn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let _=t.get(p),v=_.envMap,y=_.envMapRotation;v&&(g.envMap.value=v,Bi.copy(y),Bi.x*=-1,Bi.y*=-1,Bi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Bi.y*=-1,Bi.z*=-1),g.envMapRotation.value.setFromMatrix4(gy.makeRotationFromEuler(Bi)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,_,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=v*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function c(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,_){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===dn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let _=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function yy(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,v){let y=v.program;i.uniformBlockBinding(_,y)}function u(_,v){let y=s[_.id];y===void 0&&(m(_),y=h(_),s[_.id]=y,_.addEventListener("dispose",g));let S=v.program;i.updateUBOMapping(_,S);let k=t.render.frame;r[_.id]!==k&&(c(_),r[_.id]=k)}function h(_){let v=f();_.__bindingPointIndex=v;let y=n.createBuffer(),S=_.__size,k=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,S,k),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,y),y}function f(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function c(_){let v=s[_.id],y=_.uniforms,S=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let k=0,R=y.length;k<R;k++){let L=Array.isArray(y[k])?y[k]:[y[k]];for(let w=0,M=L.length;w<M;w++){let O=L[w];if(d(O,k,w,S)===!0){let A=O.__offset,D=Array.isArray(O.value)?O.value:[O.value],W=0;for(let N=0;N<D.length;N++){let T=D[N],G=x(T);typeof T=="number"||typeof T=="boolean"?(O.__data[0]=T,n.bufferSubData(n.UNIFORM_BUFFER,A+W,O.__data)):T.isMatrix3?(O.__data[0]=T.elements[0],O.__data[1]=T.elements[1],O.__data[2]=T.elements[2],O.__data[3]=0,O.__data[4]=T.elements[3],O.__data[5]=T.elements[4],O.__data[6]=T.elements[5],O.__data[7]=0,O.__data[8]=T.elements[6],O.__data[9]=T.elements[7],O.__data[10]=T.elements[8],O.__data[11]=0):(T.toArray(O.__data,W),W+=G.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,A,O.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,v,y,S){let k=_.value,R=v+"_"+y;if(S[R]===void 0)return typeof k=="number"||typeof k=="boolean"?S[R]=k:S[R]=k.clone(),!0;{let L=S[R];if(typeof k=="number"||typeof k=="boolean"){if(L!==k)return S[R]=k,!0}else if(L.equals(k)===!1)return L.copy(k),!0}return!1}function m(_){let v=_.uniforms,y=0,S=16;for(let R=0,L=v.length;R<L;R++){let w=Array.isArray(v[R])?v[R]:[v[R]];for(let M=0,O=w.length;M<O;M++){let A=w[M],D=Array.isArray(A.value)?A.value:[A.value];for(let W=0,N=D.length;W<N;W++){let T=D[W],G=x(T),Y=y%S,J=Y%G.boundary,st=Y+J;y+=J,st!==0&&S-st<G.storage&&(y+=S-st),A.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),A.__offset=y,y+=G.storage}}}let k=y%S;return k>0&&(y+=S-k),_.__size=y,_.__cache={},this}function x(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function g(_){let v=_.target;v.removeEventListener("dispose",g);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:u,dispose:p}}var Hs=class{constructor(t={}){let{canvas:e=Mm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:c=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,_=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=rn,this.toneMapping=Ei,this.toneMappingExposure=1;let y=this,S=!1,k=0,R=0,L=null,w=-1,M=null,O=new ke,A=new ke,D=null,W=new te(0),N=0,T=e.width,G=e.height,Y=1,J=null,st=null,rt=new ke(0,0,T,G),et=new ke(0,0,T,G),yt=!1,U=new br,Q=!1,nt=!1,tt=new re,_t=new re,j=new it,K=new ke,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},P=!1;function X(){return L===null?Y:1}let z=i;function ft(B,gt){return e.getContext(B,gt)}try{let B={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",q,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),z===null){let gt="webgl2";if(z=ft(gt,B),z===null)throw ft(gt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(B){throw console.error("THREE.WebGLRenderer: "+B.message),B}let pt,Tt,bt,At,Ct,H,C,ut,Mt,St,kt,Nt,Lt,zt,Wt,Z,b,E,I,F,V,ht,dt,$;function ot(){pt=new D1(z),pt.init(),ht=new dy(z,pt),Tt=new k1(z,pt,t,ht),bt=new cy(z,pt),Tt.reverseDepthBuffer&&c&&bt.buffers.depth.setReversed(!0),At=new N1(z),Ct=new Kx,H=new uy(z,pt,bt,Ct,Tt,ht,At),C=new C1(y),ut=new I1(y),Mt=new $m(z),dt=new T1(z,Mt),St=new L1(z,Mt,At,dt),kt=new F1(z,St,Mt,At),I=new U1(z,Tt,H),Z=new R1(Ct),Nt=new Zx(y,C,ut,pt,Tt,dt,Z),Lt=new xy(y,Ct),zt=new Jx,Wt=new sy(pt),E=new S1(y,C,ut,bt,kt,d,l),b=new ay(y,kt,Tt),$=new yy(z,At,Tt,bt),F=new A1(z,pt,At),V=new O1(z,pt,At),At.programs=Nt.programs,y.capabilities=Tt,y.extensions=pt,y.properties=Ct,y.renderLists=zt,y.shadowMap=b,y.state=bt,y.info=At}ot();let at=new pc(y,z);this.xr=at,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let B=pt.get("WEBGL_lose_context");B&&B.loseContext()},this.forceContextRestore=function(){let B=pt.get("WEBGL_lose_context");B&&B.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(B){B!==void 0&&(Y=B,this.setSize(T,G,!1))},this.getSize=function(B){return B.set(T,G)},this.setSize=function(B,gt,Et=!0){if(at.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}T=B,G=gt,e.width=Math.floor(B*Y),e.height=Math.floor(gt*Y),Et===!0&&(e.style.width=B+"px",e.style.height=gt+"px"),this.setViewport(0,0,B,gt)},this.getDrawingBufferSize=function(B){return B.set(T*Y,G*Y).floor()},this.setDrawingBufferSize=function(B,gt,Et){T=B,G=gt,Y=Et,e.width=Math.floor(B*Et),e.height=Math.floor(gt*Et),this.setViewport(0,0,B,gt)},this.getCurrentViewport=function(B){return B.copy(O)},this.getViewport=function(B){return B.copy(rt)},this.setViewport=function(B,gt,Et,wt){B.isVector4?rt.set(B.x,B.y,B.z,B.w):rt.set(B,gt,Et,wt),bt.viewport(O.copy(rt).multiplyScalar(Y).round())},this.getScissor=function(B){return B.copy(et)},this.setScissor=function(B,gt,Et,wt){B.isVector4?et.set(B.x,B.y,B.z,B.w):et.set(B,gt,Et,wt),bt.scissor(A.copy(et).multiplyScalar(Y).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(B){bt.setScissorTest(yt=B)},this.setOpaqueSort=function(B){J=B},this.setTransparentSort=function(B){st=B},this.getClearColor=function(B){return B.copy(E.getClearColor())},this.setClearColor=function(){E.setClearColor.apply(E,arguments)},this.getClearAlpha=function(){return E.getClearAlpha()},this.setClearAlpha=function(){E.setClearAlpha.apply(E,arguments)},this.clear=function(B=!0,gt=!0,Et=!0){let wt=0;if(B){let xt=!1;if(L!==null){let Dt=L.texture.format;xt=Dt===Gc||Dt===Vc||Dt===Hc}if(xt){let Dt=L.texture.type,Bt=Dt===Qn||Dt===Xi||Dt===yr||Dt===Ns||Dt===Fc||Dt===Bc,Vt=E.getClearColor(),Gt=E.getClearAlpha(),Zt=Vt.r,Kt=Vt.g,$t=Vt.b;Bt?(m[0]=Zt,m[1]=Kt,m[2]=$t,m[3]=Gt,z.clearBufferuiv(z.COLOR,0,m)):(x[0]=Zt,x[1]=Kt,x[2]=$t,x[3]=Gt,z.clearBufferiv(z.COLOR,0,x))}else wt|=z.COLOR_BUFFER_BIT}gt&&(wt|=z.DEPTH_BUFFER_BIT),Et&&(wt|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(wt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",q,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),zt.dispose(),Wt.dispose(),Ct.dispose(),C.dispose(),ut.dispose(),kt.dispose(),dt.dispose(),$.dispose(),Nt.dispose(),at.dispose(),at.removeEventListener("sessionstart",Te),at.removeEventListener("sessionend",De),Ee.stop()};function q(B){B.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let B=At.autoReset,gt=b.enabled,Et=b.autoUpdate,wt=b.needsUpdate,xt=b.type;ot(),At.autoReset=B,b.enabled=gt,b.autoUpdate=Et,b.needsUpdate=wt,b.type=xt}function vt(B){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",B.statusMessage)}function It(B){let gt=B.target;gt.removeEventListener("dispose",It),Ut(gt)}function Ut(B){jt(B),Ct.remove(B)}function jt(B){let gt=Ct.get(B).programs;gt!==void 0&&(gt.forEach(function(Et){Nt.releaseProgram(Et)}),B.isShaderMaterial&&Nt.releaseShaderCache(B))}this.renderBufferDirect=function(B,gt,Et,wt,xt,Dt){gt===null&&(gt=lt);let Bt=xt.isMesh&&xt.matrixWorld.determinant()<0,Vt=Ca(B,gt,Et,wt,xt);bt.setMaterial(wt,Bt);let Gt=Et.index,Zt=1;if(wt.wireframe===!0){if(Gt=St.getWireframeAttribute(Et),Gt===void 0)return;Zt=2}let Kt=Et.drawRange,$t=Et.attributes.position,ae=Kt.start*Zt,ve=(Kt.start+Kt.count)*Zt;Dt!==null&&(ae=Math.max(ae,Dt.start*Zt),ve=Math.min(ve,(Dt.start+Dt.count)*Zt)),Gt!==null?(ae=Math.max(ae,0),ve=Math.min(ve,Gt.count)):$t!=null&&(ae=Math.max(ae,0),ve=Math.min(ve,$t.count));let _e=ve-ae;if(_e<0||_e===1/0)return;dt.setup(xt,wt,Vt,Et,Gt);let hn,he=F;if(Gt!==null&&(hn=Mt.get(Gt),he=V,he.setIndex(hn)),xt.isMesh)wt.wireframe===!0?(bt.setLineWidth(wt.wireframeLinewidth*X()),he.setMode(z.LINES)):he.setMode(z.TRIANGLES);else if(xt.isLine){let Xt=wt.linewidth;Xt===void 0&&(Xt=1),bt.setLineWidth(Xt*X()),xt.isLineSegments?he.setMode(z.LINES):xt.isLineLoop?he.setMode(z.LINE_LOOP):he.setMode(z.LINE_STRIP)}else xt.isPoints?he.setMode(z.POINTS):xt.isSprite&&he.setMode(z.TRIANGLES);if(xt.isBatchedMesh)if(xt._multiDrawInstances!==null)he.renderMultiDrawInstances(xt._multiDrawStarts,xt._multiDrawCounts,xt._multiDrawCount,xt._multiDrawInstances);else if(pt.get("WEBGL_multi_draw"))he.renderMultiDraw(xt._multiDrawStarts,xt._multiDrawCounts,xt._multiDrawCount);else{let Xt=xt._multiDrawStarts,Gn=xt._multiDrawCounts,ue=xt._multiDrawCount,En=Gt?Mt.get(Gt).bytesPerElement:1,hs=Ct.get(wt).currentProgram.getUniforms();for(let mn=0;mn<ue;mn++)hs.setValue(z,"_gl_DrawID",mn),he.render(Xt[mn]/En,Gn[mn])}else if(xt.isInstancedMesh)he.renderInstances(ae,_e,xt.count);else if(Et.isInstancedBufferGeometry){let Xt=Et._maxInstanceCount!==void 0?Et._maxInstanceCount:1/0,Gn=Math.min(Et.instanceCount,Xt);he.renderInstances(ae,_e,Gn)}else he.render(ae,_e)};function Ft(B,gt,Et){B.transparent===!0&&B.side===Nn&&B.forceSinglePass===!1?(B.side=dn,B.needsUpdate=!0,Ke(B,gt,Et),B.side=Si,B.needsUpdate=!0,Ke(B,gt,Et),B.side=Nn):Ke(B,gt,Et)}this.compile=function(B,gt,Et=null){Et===null&&(Et=B),p=Wt.get(Et),p.init(gt),v.push(p),Et.traverseVisible(function(xt){xt.isLight&&xt.layers.test(gt.layers)&&(p.pushLight(xt),xt.castShadow&&p.pushShadow(xt))}),B!==Et&&B.traverseVisible(function(xt){xt.isLight&&xt.layers.test(gt.layers)&&(p.pushLight(xt),xt.castShadow&&p.pushShadow(xt))}),p.setupLights();let wt=new Set;return B.traverse(function(xt){if(!(xt.isMesh||xt.isPoints||xt.isLine||xt.isSprite))return;let Dt=xt.material;if(Dt)if(Array.isArray(Dt))for(let Bt=0;Bt<Dt.length;Bt++){let Vt=Dt[Bt];Ft(Vt,Et,xt),wt.add(Vt)}else Ft(Dt,Et,xt),wt.add(Dt)}),v.pop(),p=null,wt},this.compileAsync=function(B,gt,Et=null){let wt=this.compile(B,gt,Et);return new Promise(xt=>{function Dt(){if(wt.forEach(function(Bt){Ct.get(Bt).currentProgram.isReady()&&wt.delete(Bt)}),wt.size===0){xt(B);return}setTimeout(Dt,10)}pt.get("KHR_parallel_shader_compile")!==null?Dt():setTimeout(Dt,10)})};let ne=null;function ye(B){ne&&ne(B)}function Te(){Ee.stop()}function De(){Ee.start()}let Ee=new Md;Ee.setAnimationLoop(ye),typeof self<"u"&&Ee.setContext(self),this.setAnimationLoop=function(B){ne=B,at.setAnimationLoop(B),B===null?Ee.stop():Ee.start()},at.addEventListener("sessionstart",Te),at.addEventListener("sessionend",De),this.render=function(B,gt){if(gt!==void 0&&gt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),gt.parent===null&&gt.matrixWorldAutoUpdate===!0&&gt.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(at.cameraAutoUpdate===!0&&at.updateCamera(gt),gt=at.getCamera()),B.isScene===!0&&B.onBeforeRender(y,B,gt,L),p=Wt.get(B,v.length),p.init(gt),v.push(p),_t.multiplyMatrices(gt.projectionMatrix,gt.matrixWorldInverse),U.setFromProjectionMatrix(_t),nt=this.localClippingEnabled,Q=Z.init(this.clippingPlanes,nt),g=zt.get(B,_.length),g.init(),_.push(g),at.enabled===!0&&at.isPresenting===!0){let Dt=y.xr.getDepthSensingMesh();Dt!==null&&Ye(Dt,gt,-1/0,y.sortObjects)}Ye(B,gt,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(J,st),P=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,P&&E.addToRenderList(g,B),this.info.render.frame++,Q===!0&&Z.beginShadows();let Et=p.state.shadowsArray;b.render(Et,B,gt),Q===!0&&Z.endShadows(),this.info.autoReset===!0&&this.info.reset();let wt=g.opaque,xt=g.transmissive;if(p.setupLights(),gt.isArrayCamera){let Dt=gt.cameras;if(xt.length>0)for(let Bt=0,Vt=Dt.length;Bt<Vt;Bt++){let Gt=Dt[Bt];ln(wt,xt,B,Gt)}P&&E.render(B);for(let Bt=0,Vt=Dt.length;Bt<Vt;Bt++){let Gt=Dt[Bt];Le(g,B,Gt,Gt.viewport)}}else xt.length>0&&ln(wt,xt,B,gt),P&&E.render(B),Le(g,B,gt);L!==null&&(H.updateMultisampleRenderTarget(L),H.updateRenderTargetMipmap(L)),B.isScene===!0&&B.onAfterRender(y,B,gt),dt.resetDefaultState(),w=-1,M=null,v.pop(),v.length>0?(p=v[v.length-1],Q===!0&&Z.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function Ye(B,gt,Et,wt){if(B.visible===!1)return;if(B.layers.test(gt.layers)){if(B.isGroup)Et=B.renderOrder;else if(B.isLOD)B.autoUpdate===!0&&B.update(gt);else if(B.isLight)p.pushLight(B),B.castShadow&&p.pushShadow(B);else if(B.isSprite){if(!B.frustumCulled||U.intersectsSprite(B)){wt&&K.setFromMatrixPosition(B.matrixWorld).applyMatrix4(_t);let Bt=kt.update(B),Vt=B.material;Vt.visible&&g.push(B,Bt,Vt,Et,K.z,null)}}else if((B.isMesh||B.isLine||B.isPoints)&&(!B.frustumCulled||U.intersectsObject(B))){let Bt=kt.update(B),Vt=B.material;if(wt&&(B.boundingSphere!==void 0?(B.boundingSphere===null&&B.computeBoundingSphere(),K.copy(B.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),K.copy(Bt.boundingSphere.center)),K.applyMatrix4(B.matrixWorld).applyMatrix4(_t)),Array.isArray(Vt)){let Gt=Bt.groups;for(let Zt=0,Kt=Gt.length;Zt<Kt;Zt++){let $t=Gt[Zt],ae=Vt[$t.materialIndex];ae&&ae.visible&&g.push(B,Bt,ae,Et,K.z,$t)}}else Vt.visible&&g.push(B,Bt,Vt,Et,K.z,null)}}let Dt=B.children;for(let Bt=0,Vt=Dt.length;Bt<Vt;Bt++)Ye(Dt[Bt],gt,Et,wt)}function Le(B,gt,Et,wt){let xt=B.opaque,Dt=B.transmissive,Bt=B.transparent;p.setupLightsView(Et),Q===!0&&Z.setGlobalState(y.clippingPlanes,Et),wt&&bt.viewport(O.copy(wt)),xt.length>0&&Ze(xt,gt,Et),Dt.length>0&&Ze(Dt,gt,Et),Bt.length>0&&Ze(Bt,gt,Et),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function ln(B,gt,Et,wt){if((Et.isScene===!0?Et.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[wt.id]===void 0&&(p.state.transmissionRenderTarget[wt.id]=new ei(1,1,{generateMipmaps:!0,type:pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float")?kr:Qn,minFilter:Wi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));let Dt=p.state.transmissionRenderTarget[wt.id],Bt=wt.viewport||O;Dt.setSize(Bt.z,Bt.w);let Vt=y.getRenderTarget();y.setRenderTarget(Dt),y.getClearColor(W),N=y.getClearAlpha(),N<1&&y.setClearColor(16777215,.5),y.clear(),P&&E.render(Et);let Gt=y.toneMapping;y.toneMapping=Ei;let Zt=wt.viewport;if(wt.viewport!==void 0&&(wt.viewport=void 0),p.setupLightsView(wt),Q===!0&&Z.setGlobalState(y.clippingPlanes,wt),Ze(B,Et,wt),H.updateMultisampleRenderTarget(Dt),H.updateRenderTargetMipmap(Dt),pt.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let $t=0,ae=gt.length;$t<ae;$t++){let ve=gt[$t],_e=ve.object,hn=ve.geometry,he=ve.material,Xt=ve.group;if(he.side===Nn&&_e.layers.test(wt.layers)){let Gn=he.side;he.side=dn,he.needsUpdate=!0,cn(_e,Et,wt,hn,he,Xt),he.side=Gn,he.needsUpdate=!0,Kt=!0}}Kt===!0&&(H.updateMultisampleRenderTarget(Dt),H.updateRenderTargetMipmap(Dt))}y.setRenderTarget(Vt),y.setClearColor(W,N),Zt!==void 0&&(wt.viewport=Zt),y.toneMapping=Gt}function Ze(B,gt,Et){let wt=gt.isScene===!0?gt.overrideMaterial:null;for(let xt=0,Dt=B.length;xt<Dt;xt++){let Bt=B[xt],Vt=Bt.object,Gt=Bt.geometry,Zt=wt===null?Bt.material:wt,Kt=Bt.group;Vt.layers.test(Et.layers)&&cn(Vt,gt,Et,Gt,Zt,Kt)}}function cn(B,gt,Et,wt,xt,Dt){B.onBeforeRender(y,gt,Et,wt,xt,Dt),B.modelViewMatrix.multiplyMatrices(Et.matrixWorldInverse,B.matrixWorld),B.normalMatrix.getNormalMatrix(B.modelViewMatrix),xt.onBeforeRender(y,gt,Et,wt,B,Dt),xt.transparent===!0&&xt.side===Nn&&xt.forceSinglePass===!1?(xt.side=dn,xt.needsUpdate=!0,y.renderBufferDirect(Et,gt,wt,xt,B,Dt),xt.side=Si,xt.needsUpdate=!0,y.renderBufferDirect(Et,gt,wt,xt,B,Dt),xt.side=Nn):y.renderBufferDirect(Et,gt,wt,xt,B,Dt),B.onAfterRender(y,gt,Et,wt,xt,Dt)}function Ke(B,gt,Et){gt.isScene!==!0&&(gt=lt);let wt=Ct.get(B),xt=p.state.lights,Dt=p.state.shadowsArray,Bt=xt.state.version,Vt=Nt.getParameters(B,xt.state,Dt,gt,Et),Gt=Nt.getProgramCacheKey(Vt),Zt=wt.programs;wt.environment=B.isMeshStandardMaterial?gt.environment:null,wt.fog=gt.fog,wt.envMap=(B.isMeshStandardMaterial?ut:C).get(B.envMap||wt.environment),wt.envMapRotation=wt.environment!==null&&B.envMap===null?gt.environmentRotation:B.envMapRotation,Zt===void 0&&(B.addEventListener("dispose",It),Zt=new Map,wt.programs=Zt);let Kt=Zt.get(Gt);if(Kt!==void 0){if(wt.currentProgram===Kt&&wt.lightsStateVersion===Bt)return ui(B,Vt),Kt}else Vt.uniforms=Nt.getUniforms(B),B.onBeforeCompile(Vt,y),Kt=Nt.acquireProgram(Vt,Gt),Zt.set(Gt,Kt),wt.uniforms=Vt.uniforms;let $t=wt.uniforms;return(!B.isShaderMaterial&&!B.isRawShaderMaterial||B.clipping===!0)&&($t.clippingPlanes=Z.uniform),ui(B,Vt),wt.needsLights=za(B),wt.lightsStateVersion=Bt,wt.needsLights&&($t.ambientLightColor.value=xt.state.ambient,$t.lightProbe.value=xt.state.probe,$t.directionalLights.value=xt.state.directional,$t.directionalLightShadows.value=xt.state.directionalShadow,$t.spotLights.value=xt.state.spot,$t.spotLightShadows.value=xt.state.spotShadow,$t.rectAreaLights.value=xt.state.rectArea,$t.ltc_1.value=xt.state.rectAreaLTC1,$t.ltc_2.value=xt.state.rectAreaLTC2,$t.pointLights.value=xt.state.point,$t.pointLightShadows.value=xt.state.pointShadow,$t.hemisphereLights.value=xt.state.hemi,$t.directionalShadowMap.value=xt.state.directionalShadowMap,$t.directionalShadowMatrix.value=xt.state.directionalShadowMatrix,$t.spotShadowMap.value=xt.state.spotShadowMap,$t.spotLightMatrix.value=xt.state.spotLightMatrix,$t.spotLightMap.value=xt.state.spotLightMap,$t.pointShadowMap.value=xt.state.pointShadowMap,$t.pointShadowMatrix.value=xt.state.pointShadowMatrix),wt.currentProgram=Kt,wt.uniformsList=null,Kt}function yn(B){if(B.uniformsList===null){let gt=B.currentProgram.getUniforms();B.uniformsList=zs.seqWithValue(gt.seq,B.uniforms)}return B.uniformsList}function ui(B,gt){let Et=Ct.get(B);Et.outputColorSpace=gt.outputColorSpace,Et.batching=gt.batching,Et.batchingColor=gt.batchingColor,Et.instancing=gt.instancing,Et.instancingColor=gt.instancingColor,Et.instancingMorph=gt.instancingMorph,Et.skinning=gt.skinning,Et.morphTargets=gt.morphTargets,Et.morphNormals=gt.morphNormals,Et.morphColors=gt.morphColors,Et.morphTargetsCount=gt.morphTargetsCount,Et.numClippingPlanes=gt.numClippingPlanes,Et.numIntersection=gt.numClipIntersection,Et.vertexAlphas=gt.vertexAlphas,Et.vertexTangents=gt.vertexTangents,Et.toneMapping=gt.toneMapping}function Ca(B,gt,Et,wt,xt){gt.isScene!==!0&&(gt=lt),H.resetTextureUnits();let Dt=gt.fog,Bt=wt.isMeshStandardMaterial?gt.environment:null,Vt=L===null?y.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:js,Gt=(wt.isMeshStandardMaterial?ut:C).get(wt.envMap||Bt),Zt=wt.vertexColors===!0&&!!Et.attributes.color&&Et.attributes.color.itemSize===4,Kt=!!Et.attributes.tangent&&(!!wt.normalMap||wt.anisotropy>0),$t=!!Et.morphAttributes.position,ae=!!Et.morphAttributes.normal,ve=!!Et.morphAttributes.color,_e=Ei;wt.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(_e=y.toneMapping);let hn=Et.morphAttributes.position||Et.morphAttributes.normal||Et.morphAttributes.color,he=hn!==void 0?hn.length:0,Xt=Ct.get(wt),Gn=p.state.lights;if(Q===!0&&(nt===!0||B!==M)){let vn=B===M&&wt.id===w;Z.setState(wt,B,vn)}let ue=!1;wt.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==Gn.state.version||Xt.outputColorSpace!==Vt||xt.isBatchedMesh&&Xt.batching===!1||!xt.isBatchedMesh&&Xt.batching===!0||xt.isBatchedMesh&&Xt.batchingColor===!0&&xt.colorTexture===null||xt.isBatchedMesh&&Xt.batchingColor===!1&&xt.colorTexture!==null||xt.isInstancedMesh&&Xt.instancing===!1||!xt.isInstancedMesh&&Xt.instancing===!0||xt.isSkinnedMesh&&Xt.skinning===!1||!xt.isSkinnedMesh&&Xt.skinning===!0||xt.isInstancedMesh&&Xt.instancingColor===!0&&xt.instanceColor===null||xt.isInstancedMesh&&Xt.instancingColor===!1&&xt.instanceColor!==null||xt.isInstancedMesh&&Xt.instancingMorph===!0&&xt.morphTexture===null||xt.isInstancedMesh&&Xt.instancingMorph===!1&&xt.morphTexture!==null||Xt.envMap!==Gt||wt.fog===!0&&Xt.fog!==Dt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==Z.numPlanes||Xt.numIntersection!==Z.numIntersection)||Xt.vertexAlphas!==Zt||Xt.vertexTangents!==Kt||Xt.morphTargets!==$t||Xt.morphNormals!==ae||Xt.morphColors!==ve||Xt.toneMapping!==_e||Xt.morphTargetsCount!==he)&&(ue=!0):(ue=!0,Xt.__version=wt.version);let En=Xt.currentProgram;ue===!0&&(En=Ke(wt,gt,xt));let hs=!1,mn=!1,sr=!1,be=En.getUniforms(),Ln=Xt.uniforms;if(bt.useProgram(En.program)&&(hs=!0,mn=!0,sr=!0),wt.id!==w&&(w=wt.id,mn=!0),hs||M!==B){bt.buffers.depth.getReversed()?(tt.copy(B.projectionMatrix),wm(tt),Sm(tt),be.setValue(z,"projectionMatrix",tt)):be.setValue(z,"projectionMatrix",B.projectionMatrix),be.setValue(z,"viewMatrix",B.matrixWorldInverse);let di=be.map.cameraPosition;di!==void 0&&di.setValue(z,j.setFromMatrixPosition(B.matrixWorld)),Tt.logarithmicDepthBuffer&&be.setValue(z,"logDepthBufFC",2/(Math.log(B.far+1)/Math.LN2)),(wt.isMeshPhongMaterial||wt.isMeshToonMaterial||wt.isMeshLambertMaterial||wt.isMeshBasicMaterial||wt.isMeshStandardMaterial||wt.isShaderMaterial)&&be.setValue(z,"isOrthographic",B.isOrthographicCamera===!0),M!==B&&(M=B,mn=!0,sr=!0)}if(xt.isSkinnedMesh){be.setOptional(z,xt,"bindMatrix"),be.setOptional(z,xt,"bindMatrixInverse");let vn=xt.skeleton;vn&&(vn.boneTexture===null&&vn.computeBoneTexture(),be.setValue(z,"boneTexture",vn.boneTexture,H))}xt.isBatchedMesh&&(be.setOptional(z,xt,"batchingTexture"),be.setValue(z,"batchingTexture",xt._matricesTexture,H),be.setOptional(z,xt,"batchingIdTexture"),be.setValue(z,"batchingIdTexture",xt._indirectTexture,H),be.setOptional(z,xt,"batchingColorTexture"),xt._colorsTexture!==null&&be.setValue(z,"batchingColorTexture",xt._colorsTexture,H));let rr=Et.morphAttributes;if((rr.position!==void 0||rr.normal!==void 0||rr.color!==void 0)&&I.update(xt,Et,En),(mn||Xt.receiveShadow!==xt.receiveShadow)&&(Xt.receiveShadow=xt.receiveShadow,be.setValue(z,"receiveShadow",xt.receiveShadow)),wt.isMeshGouraudMaterial&&wt.envMap!==null&&(Ln.envMap.value=Gt,Ln.flipEnvMap.value=Gt.isCubeTexture&&Gt.isRenderTargetTexture===!1?-1:1),wt.isMeshStandardMaterial&&wt.envMap===null&&gt.environment!==null&&(Ln.envMapIntensity.value=gt.environmentIntensity),mn&&(be.setValue(z,"toneMappingExposure",y.toneMappingExposure),Xt.needsLights&&Pa(Ln,sr),Dt&&wt.fog===!0&&Lt.refreshFogUniforms(Ln,Dt),Lt.refreshMaterialUniforms(Ln,wt,Y,G,p.state.transmissionRenderTarget[B.id]),zs.upload(z,yn(Xt),Ln,H)),wt.isShaderMaterial&&wt.uniformsNeedUpdate===!0&&(zs.upload(z,yn(Xt),Ln,H),wt.uniformsNeedUpdate=!1),wt.isSpriteMaterial&&be.setValue(z,"center",xt.center),be.setValue(z,"modelViewMatrix",xt.modelViewMatrix),be.setValue(z,"normalMatrix",xt.normalMatrix),be.setValue(z,"modelMatrix",xt.matrixWorld),wt.isShaderMaterial||wt.isRawShaderMaterial){let vn=wt.uniformsGroups;for(let di=0,fi=vn.length;di<fi;di++){let Hh=vn[di];$.update(Hh,En),$.bind(Hh,En)}}return En}function Pa(B,gt){B.ambientLightColor.needsUpdate=gt,B.lightProbe.needsUpdate=gt,B.directionalLights.needsUpdate=gt,B.directionalLightShadows.needsUpdate=gt,B.pointLights.needsUpdate=gt,B.pointLightShadows.needsUpdate=gt,B.spotLights.needsUpdate=gt,B.spotLightShadows.needsUpdate=gt,B.rectAreaLights.needsUpdate=gt,B.hemisphereLights.needsUpdate=gt}function za(B){return B.isMeshLambertMaterial||B.isMeshToonMaterial||B.isMeshPhongMaterial||B.isMeshStandardMaterial||B.isShadowMaterial||B.isShaderMaterial&&B.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(B,gt,Et){Ct.get(B.texture).__webglTexture=gt,Ct.get(B.depthTexture).__webglTexture=Et;let wt=Ct.get(B);wt.__hasExternalTextures=!0,wt.__autoAllocateDepthBuffer=Et===void 0,wt.__autoAllocateDepthBuffer||pt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),wt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(B,gt){let Et=Ct.get(B);Et.__webglFramebuffer=gt,Et.__useDefaultFramebuffer=gt===void 0},this.setRenderTarget=function(B,gt=0,Et=0){L=B,k=gt,R=Et;let wt=!0,xt=null,Dt=!1,Bt=!1;if(B){let Gt=Ct.get(B);if(Gt.__useDefaultFramebuffer!==void 0)bt.bindFramebuffer(z.FRAMEBUFFER,null),wt=!1;else if(Gt.__webglFramebuffer===void 0)H.setupRenderTarget(B);else if(Gt.__hasExternalTextures)H.rebindTextures(B,Ct.get(B.texture).__webglTexture,Ct.get(B.depthTexture).__webglTexture);else if(B.depthBuffer){let $t=B.depthTexture;if(Gt.__boundDepthTexture!==$t){if($t!==null&&Ct.has($t)&&(B.width!==$t.image.width||B.height!==$t.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");H.setupDepthRenderbuffer(B)}}let Zt=B.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(Bt=!0);let Kt=Ct.get(B).__webglFramebuffer;B.isWebGLCubeRenderTarget?(Array.isArray(Kt[gt])?xt=Kt[gt][Et]:xt=Kt[gt],Dt=!0):B.samples>0&&H.useMultisampledRTT(B)===!1?xt=Ct.get(B).__webglMultisampledFramebuffer:Array.isArray(Kt)?xt=Kt[Et]:xt=Kt,O.copy(B.viewport),A.copy(B.scissor),D=B.scissorTest}else O.copy(rt).multiplyScalar(Y).floor(),A.copy(et).multiplyScalar(Y).floor(),D=yt;if(bt.bindFramebuffer(z.FRAMEBUFFER,xt)&&wt&&bt.drawBuffers(B,xt),bt.viewport(O),bt.scissor(A),bt.setScissorTest(D),Dt){let Gt=Ct.get(B.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt.__webglTexture,Et)}else if(Bt){let Gt=Ct.get(B.texture),Zt=gt||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,Gt.__webglTexture,Et||0,Zt)}w=-1},this.readRenderTargetPixels=function(B,gt,Et,wt,xt,Dt,Bt){if(!(B&&B.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Vt=Ct.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&Bt!==void 0&&(Vt=Vt[Bt]),Vt){bt.bindFramebuffer(z.FRAMEBUFFER,Vt);try{let Gt=B.texture,Zt=Gt.format,Kt=Gt.type;if(!Tt.textureFormatReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Tt.textureTypeReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}gt>=0&&gt<=B.width-wt&&Et>=0&&Et<=B.height-xt&&z.readPixels(gt,Et,wt,xt,ht.convert(Zt),ht.convert(Kt),Dt)}finally{let Gt=L!==null?Ct.get(L).__webglFramebuffer:null;bt.bindFramebuffer(z.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(B,gt,Et,wt,xt,Dt,Bt){if(!(B&&B.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Vt=Ct.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&Bt!==void 0&&(Vt=Vt[Bt]),Vt){let Gt=B.texture,Zt=Gt.format,Kt=Gt.type;if(!Tt.textureFormatReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Tt.textureTypeReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(gt>=0&&gt<=B.width-wt&&Et>=0&&Et<=B.height-xt){bt.bindFramebuffer(z.FRAMEBUFFER,Vt);let $t=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,$t),z.bufferData(z.PIXEL_PACK_BUFFER,Dt.byteLength,z.STREAM_READ),z.readPixels(gt,Et,wt,xt,ht.convert(Zt),ht.convert(Kt),0);let ae=L!==null?Ct.get(L).__webglFramebuffer:null;bt.bindFramebuffer(z.FRAMEBUFFER,ae);let ve=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Em(z,ve,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,$t),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Dt),z.deleteBuffer($t),z.deleteSync(ve),Dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(B,gt=null,Et=0){B.isTexture!==!0&&(dr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),gt=arguments[0]||null,B=arguments[1]);let wt=Math.pow(2,-Et),xt=Math.floor(B.image.width*wt),Dt=Math.floor(B.image.height*wt),Bt=gt!==null?gt.x:0,Vt=gt!==null?gt.y:0;H.setTexture2D(B,0),z.copyTexSubImage2D(z.TEXTURE_2D,Et,0,0,Bt,Vt,xt,Dt),bt.unbindTexture()},this.copyTextureToTexture=function(B,gt,Et=null,wt=null,xt=0){B.isTexture!==!0&&(dr("WebGLRenderer: copyTextureToTexture function signature has changed."),wt=arguments[0]||null,B=arguments[1],gt=arguments[2],xt=arguments[3]||0,Et=null);let Dt,Bt,Vt,Gt,Zt,Kt,$t,ae,ve,_e=B.isCompressedTexture?B.mipmaps[xt]:B.image;Et!==null?(Dt=Et.max.x-Et.min.x,Bt=Et.max.y-Et.min.y,Vt=Et.isBox3?Et.max.z-Et.min.z:1,Gt=Et.min.x,Zt=Et.min.y,Kt=Et.isBox3?Et.min.z:0):(Dt=_e.width,Bt=_e.height,Vt=_e.depth||1,Gt=0,Zt=0,Kt=0),wt!==null?($t=wt.x,ae=wt.y,ve=wt.z):($t=0,ae=0,ve=0);let hn=ht.convert(gt.format),he=ht.convert(gt.type),Xt;gt.isData3DTexture?(H.setTexture3D(gt,0),Xt=z.TEXTURE_3D):gt.isDataArrayTexture||gt.isCompressedArrayTexture?(H.setTexture2DArray(gt,0),Xt=z.TEXTURE_2D_ARRAY):(H.setTexture2D(gt,0),Xt=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,gt.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,gt.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,gt.unpackAlignment);let Gn=z.getParameter(z.UNPACK_ROW_LENGTH),ue=z.getParameter(z.UNPACK_IMAGE_HEIGHT),En=z.getParameter(z.UNPACK_SKIP_PIXELS),hs=z.getParameter(z.UNPACK_SKIP_ROWS),mn=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,_e.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,_e.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Gt),z.pixelStorei(z.UNPACK_SKIP_ROWS,Zt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Kt);let sr=B.isDataArrayTexture||B.isData3DTexture,be=gt.isDataArrayTexture||gt.isData3DTexture;if(B.isRenderTargetTexture||B.isDepthTexture){let Ln=Ct.get(B),rr=Ct.get(gt),vn=Ct.get(Ln.__renderTarget),di=Ct.get(rr.__renderTarget);bt.bindFramebuffer(z.READ_FRAMEBUFFER,vn.__webglFramebuffer),bt.bindFramebuffer(z.DRAW_FRAMEBUFFER,di.__webglFramebuffer);for(let fi=0;fi<Vt;fi++)sr&&z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ct.get(B).__webglTexture,xt,Kt+fi),B.isDepthTexture?(be&&z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ct.get(gt).__webglTexture,xt,ve+fi),z.blitFramebuffer(Gt,Zt,Dt,Bt,$t,ae,Dt,Bt,z.DEPTH_BUFFER_BIT,z.NEAREST)):be?z.copyTexSubImage3D(Xt,xt,$t,ae,ve+fi,Gt,Zt,Dt,Bt):z.copyTexSubImage2D(Xt,xt,$t,ae,ve+fi,Gt,Zt,Dt,Bt);bt.bindFramebuffer(z.READ_FRAMEBUFFER,null),bt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else be?B.isDataTexture||B.isData3DTexture?z.texSubImage3D(Xt,xt,$t,ae,ve,Dt,Bt,Vt,hn,he,_e.data):gt.isCompressedArrayTexture?z.compressedTexSubImage3D(Xt,xt,$t,ae,ve,Dt,Bt,Vt,hn,_e.data):z.texSubImage3D(Xt,xt,$t,ae,ve,Dt,Bt,Vt,hn,he,_e):B.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,xt,$t,ae,Dt,Bt,hn,he,_e.data):B.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,xt,$t,ae,_e.width,_e.height,hn,_e.data):z.texSubImage2D(z.TEXTURE_2D,xt,$t,ae,Dt,Bt,hn,he,_e);z.pixelStorei(z.UNPACK_ROW_LENGTH,Gn),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ue),z.pixelStorei(z.UNPACK_SKIP_PIXELS,En),z.pixelStorei(z.UNPACK_SKIP_ROWS,hs),z.pixelStorei(z.UNPACK_SKIP_IMAGES,mn),xt===0&&gt.generateMipmaps&&z.generateMipmap(Xt),bt.unbindTexture()},this.copyTextureToTexture3D=function(B,gt,Et=null,wt=null,xt=0){return B.isTexture!==!0&&(dr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Et=arguments[0]||null,wt=arguments[1]||null,B=arguments[2],gt=arguments[3],xt=arguments[4]||0),dr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(B,gt,Et,wt,xt)},this.initRenderTarget=function(B){Ct.get(B).__webglFramebuffer===void 0&&H.setupRenderTarget(B)},this.initTexture=function(B){B.isCubeTexture?H.setTextureCube(B,0):B.isData3DTexture?H.setTexture3D(B,0):B.isDataArrayTexture||B.isCompressedArrayTexture?H.setTexture2DArray(B,0):H.setTexture2D(B,0),bt.unbindTexture()},this.resetState=function(){k=0,R=0,L=null,bt.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}};var Vs=class extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Hn=class extends Ti{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new te(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ho=new it,Vo=new it,Wu=new re,ur=new ji,po=new Fs,ll=new it,Xu=new it,mc=class extends tn{constructor(t=new Ve,e=new Hn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Ho.fromBufferAttribute(e,s-1),Vo.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Ho.distanceTo(Vo);t.setAttribute("lineDistance",new Re(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),po.copy(i.boundingSphere),po.applyMatrix4(s),po.radius+=r,t.ray.intersectsSphere(po)===!1)return;Wu.copy(s).invert(),ur.copy(t.ray).applyMatrix4(Wu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=this.isLineSegments?2:1,h=i.index,c=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=u){let p=h.getX(x),_=h.getX(x+1),v=mo(this,t,ur,l,p,_);v&&e.push(v)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(d),p=mo(this,t,ur,l,x,g);p&&e.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=u){let p=mo(this,t,ur,l,x,x+1);p&&e.push(p)}if(this.isLineLoop){let x=mo(this,t,ur,l,m-1,d);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function mo(n,t,e,i,s,r){let o=n.geometry.attributes.position;if(Ho.fromBufferAttribute(o,s),Vo.fromBufferAttribute(o,r),e.distanceSqToSegment(Ho,Vo,ll,Xu)>i)return;ll.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(ll);if(!(l<t.near||l>t.far))return{distance:l,point:Xu.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var ju=new it,Yu=new it,ii=class extends mc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)ju.fromBufferAttribute(e,s),Yu.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+ju.distanceTo(Yu);t.setAttribute("lineDistance",new Re(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Go=class extends fn{constructor(t,e,i,s,r,o,a,l,u){super(t,e,i,s,r,o,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}},bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,u;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),u=i[s]-o,u<0)a=s+1;else if(u>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],c=i[s+1]-h,d=(o-h)/c;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Pt:new it);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new it,s=[],r=[],o=[],a=new it,l=new re;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new it)}r[0]=new it,o[0]=new it;let u=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),c=Math.abs(s[0].z);h<=u&&(u=h,i.set(1,0,0)),f<=u&&(u=f,i.set(0,1,0)),c<=u&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(He(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(He(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Mr=class extends bn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Pt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),c=l-this.aX,d=u-this.aY;l=c*h-d*f+this.aX,u=c*f+d*h+this.aY}return i.set(l,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},gc=class extends Mr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Xc(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,u){s(o,a,u*(a-r),u*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,u,h,f){let c=(o-r)/u-(a-r)/(u+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;c*=h,d*=h,s(o,a,c,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var go=new it,cl=new Xc,hl=new Xc,ul=new Xc,xc=class extends bn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new it){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let u,h;this.closed||a>0?u=s[(a-1)%r]:(go.subVectors(s[0],s[1]).add(s[0]),u=go);let f=s[a%r],c=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(go.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=go),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(u.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(c),d),g=Math.pow(c.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),cl.initNonuniformCatmullRom(u.x,f.x,c.x,h.x,m,x,g),hl.initNonuniformCatmullRom(u.y,f.y,c.y,h.y,m,x,g),ul.initNonuniformCatmullRom(u.z,f.z,c.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(cl.initCatmullRom(u.x,f.x,c.x,h.x,this.tension),hl.initCatmullRom(u.y,f.y,c.y,h.y,this.tension),ul.initCatmullRom(u.z,f.z,c.z,h.z,this.tension));return i.set(cl.calc(l),hl.calc(l),ul.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new it().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Zu(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function vy(n,t){let e=1-n;return e*e*t}function _y(n,t){return 2*(1-n)*n*t}function by(n,t){return n*n*t}function gr(n,t,e,i){return vy(n,t)+_y(n,e)+by(n,i)}function My(n,t){let e=1-n;return e*e*e*t}function Ey(n,t){let e=1-n;return 3*e*e*n*t}function wy(n,t){return 3*(1-n)*n*n*t}function Sy(n,t){return n*n*n*t}function xr(n,t,e,i,s){return My(n,t)+Ey(n,e)+wy(n,i)+Sy(n,s)}var $o=class extends bn{constructor(t=new Pt,e=new Pt,i=new Pt,s=new Pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Pt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(xr(t,s.x,r.x,o.x,a.x),xr(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},yc=class extends bn{constructor(t=new it,e=new it,i=new it,s=new it){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new it){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(xr(t,s.x,r.x,o.x,a.x),xr(t,s.y,r.y,o.y,a.y),xr(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Wo=class extends bn{constructor(t=new Pt,e=new Pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Pt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vc=class extends bn{constructor(t=new it,e=new it){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new it){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new it){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xo=class extends bn{constructor(t=new Pt,e=new Pt,i=new Pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Pt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(gr(t,s.x,r.x,o.x),gr(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_c=class extends bn{constructor(t=new it,e=new it,i=new it){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new it){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(gr(t,s.x,r.x,o.x),gr(t,s.y,r.y,o.y),gr(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jo=class extends bn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Pt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],u=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(Zu(a,l.x,u.x,h.x,f.x),Zu(a,l.y,u.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Pt().fromArray(s))}return this}},bc=Object.freeze({__proto__:null,ArcCurve:gc,CatmullRomCurve3:xc,CubicBezierCurve:$o,CubicBezierCurve3:yc,EllipseCurve:Mr,LineCurve:Wo,LineCurve3:vc,QuadraticBezierCurve:Xo,QuadraticBezierCurve3:_c,SplineCurve:jo}),Mc=class extends bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new bc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),u=l===0?0:1-o/l;return a.getPointAt(u,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let u=0;u<l.length;u++){let h=l[u];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new bc[s.type]().fromJSON(s))}return this}},Yo=class extends Mc{constructor(t){super(),this.type="Path",this.currentPoint=new Pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Wo(this.currentPoint.clone(),new Pt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Xo(this.currentPoint.clone(),new Pt(t,e),new Pt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new $o(this.currentPoint.clone(),new Pt(t,e),new Pt(i,s),new Pt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new jo(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let u=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+u,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let u=new Mr(t,e,i,s,r,o,a,l);if(this.curves.length>0){let f=u.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(u);let h=u.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Er=class n extends Ve{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let u=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],c=[],d=[],m=0,x=[],g=i/2,p=0;_(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Re(f,3)),this.setAttribute("normal",new Re(c,3)),this.setAttribute("uv",new Re(d,2));function _(){let y=new it,S=new it,k=0,R=(e-t)/i;for(let L=0;L<=r;L++){let w=[],M=L/r,O=M*(e-t)+t;for(let A=0;A<=s;A++){let D=A/s,W=D*l+a,N=Math.sin(W),T=Math.cos(W);S.x=O*N,S.y=-M*i+g,S.z=O*T,f.push(S.x,S.y,S.z),y.set(N,R,T).normalize(),c.push(y.x,y.y,y.z),d.push(D,1-M),w.push(m++)}x.push(w)}for(let L=0;L<s;L++)for(let w=0;w<r;w++){let M=x[w][L],O=x[w+1][L],A=x[w+1][L+1],D=x[w][L+1];(t>0||w!==0)&&(h.push(M,O,D),k+=3),(e>0||w!==r-1)&&(h.push(O,A,D),k+=3)}u.addGroup(p,k,0),p+=k}function v(y){let S=m,k=new Pt,R=new it,L=0,w=y===!0?t:e,M=y===!0?1:-1;for(let A=1;A<=s;A++)f.push(0,g*M,0),c.push(0,M,0),d.push(.5,.5),m++;let O=m;for(let A=0;A<=s;A++){let W=A/s*l+a,N=Math.cos(W),T=Math.sin(W);R.x=w*T,R.y=g*M,R.z=w*N,f.push(R.x,R.y,R.z),c.push(0,M,0),k.x=N*.5+.5,k.y=T*.5*M+.5,d.push(k.x,k.y),m++}for(let A=0;A<s;A++){let D=S+A,W=O+A;y===!0?h.push(W,W+1,D):h.push(W+1,W,D),L+=3}u.addGroup(p,L,y===!0?1:2),p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var xo=new it,yo=new it,dl=new it,vo=new bi,Zi=class extends Ve{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(Cs*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,u=[0,0,0],h=["a","b","c"],f=new Array(3),c={},d=[];for(let m=0;m<l;m+=3){o?(u[0]=o.getX(m),u[1]=o.getX(m+1),u[2]=o.getX(m+2)):(u[0]=m,u[1]=m+1,u[2]=m+2);let{a:x,b:g,c:p}=vo;if(x.fromBufferAttribute(a,u[0]),g.fromBufferAttribute(a,u[1]),p.fromBufferAttribute(a,u[2]),vo.getNormal(dl),f[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,f[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,f[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let _=0;_<3;_++){let v=(_+1)%3,y=f[_],S=f[v],k=vo[h[_]],R=vo[h[v]],L=`${y}_${S}`,w=`${S}_${y}`;w in c&&c[w]?(dl.dot(c[w].normal)<=r&&(d.push(k.x,k.y,k.z),d.push(R.x,R.y,R.z)),c[w]=null):L in c||(c[L]={index0:u[_],index1:u[v],normal:dl.clone()})}}for(let m in c)if(c[m]){let{index0:x,index1:g}=c[m];xo.fromBufferAttribute(a,x),yo.fromBufferAttribute(a,g),d.push(xo.x,xo.y,xo.z),d.push(yo.x,yo.y,yo.z)}this.setAttribute("position",new Re(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Ki=class extends Yo{constructor(t){super(t),this.uuid=ns(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Yo().fromJSON(s))}return this}},Ty={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Ad(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,u,h,f,c,d;if(i&&(r=Py(n,t,r,e)),n.length>80*e){a=u=n[0],l=h=n[1];for(let m=e;m<s;m+=e)f=n[m],c=n[m+1],f<a&&(a=f),c<l&&(l=c),f>u&&(u=f),c>h&&(h=c);d=Math.max(u-a,h-l),d=d!==0?32767/d:0}return wr(r,o,e,a,l,d,0),o}};function Ad(n,t,e,i,s){let r,o;if(s===Vy(n,t,e,i)>0)for(r=t;r<e;r+=i)o=Ku(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=Ku(r,n[r],n[r+1],o);return o&&ea(o,o.next)&&(Tr(o),o=o.next),o}function qi(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(ea(e,e.next)||Ae(e.prev,e,e.next)===0)){if(Tr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function wr(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Oy(n,i,s,r);let a=n,l,u;for(;n.prev!==n.next;){if(l=n.prev,u=n.next,r?ky(n,i,s,r):Ay(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(u.i/e|0),Tr(n),n=u.next,a=u.next;continue}if(n=u,n===a){o?o===1?(n=Ry(qi(n),t,e),wr(n,t,e,i,s,r,2)):o===2&&Cy(n,t,e,i,s,r):wr(qi(n),t,e,i,s,r,1);break}}}function Ay(n){let t=n.prev,e=n,i=n.next;if(Ae(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,u=i.y,h=s<r?s<o?s:o:r<o?r:o,f=a<l?a<u?a:u:l<u?l:u,c=s>r?s>o?s:o:r>o?r:o,d=a>l?a>u?a:u:l>u?l:u,m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=c&&m.y>=f&&m.y<=d&&As(s,a,r,l,o,u,m.x,m.y)&&Ae(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function ky(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Ae(s,r,o)>=0)return!1;let a=s.x,l=r.x,u=o.x,h=s.y,f=r.y,c=o.y,d=a<l?a<u?a:u:l<u?l:u,m=h<f?h<c?h:c:f<c?f:c,x=a>l?a>u?a:u:l>u?l:u,g=h>f?h>c?h:c:f>c?f:c,p=Ec(d,m,t,e,i),_=Ec(x,g,t,e,i),v=n.prevZ,y=n.nextZ;for(;v&&v.z>=p&&y&&y.z<=_;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&As(a,h,l,f,u,c,v.x,v.y)&&Ae(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=d&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&As(a,h,l,f,u,c,y.x,y.y)&&Ae(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=p;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&As(a,h,l,f,u,c,v.x,v.y)&&Ae(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=d&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&As(a,h,l,f,u,c,y.x,y.y)&&Ae(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Ry(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!ea(s,r)&&kd(s,i,i.next,r)&&Sr(s,r)&&Sr(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),Tr(i),Tr(i.next),i=n=r),i=i.next}while(i!==n);return qi(i)}function Cy(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Fy(o,a)){let l=Rd(o,a);o=qi(o,o.next),l=qi(l,l.next),wr(o,t,e,i,s,r,0),wr(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Py(n,t,e,i){let s=[],r,o,a,l,u;for(r=0,o=t.length;r<o;r++)a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,u=Ad(n,a,l,i,!1),u===u.next&&(u.steiner=!0),s.push(Uy(u));for(s.sort(zy),r=0;r<s.length;r++)e=Iy(s[r],e);return e}function zy(n,t){return n.x-t.x}function Iy(n,t){let e=Dy(n,t);if(!e)return t;let i=Rd(e,n);return qi(i,i.next),qi(e,e.next)}function Dy(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let c=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(c<=r&&c>i&&(i=c,s=e.x<e.next.x?e:e.next,c===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,u=s.y,h=1/0,f;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&As(o<u?r:i,o,l,u,o<u?i:r,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(r-e.x),Sr(e,n)&&(f<h||f===h&&(e.x>s.x||e.x===s.x&&Ly(s,e)))&&(s=e,h=f)),e=e.next;while(e!==a);return s}function Ly(n,t){return Ae(n.prev,n,t.prev)<0&&Ae(t.next,n,n.next)<0}function Oy(n,t,e,i){let s=n;do s.z===0&&(s.z=Ec(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Ny(s)}function Ny(n){let t,e,i,s,r,o,a,l,u=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<u&&(a++,i=i.nextZ,!!i);t++);for(l=u;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,u*=2}while(o>1);return n}function Ec(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Uy(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function As(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Fy(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!By(n,t)&&(Sr(n,t)&&Sr(t,n)&&Hy(n,t)&&(Ae(n.prev,n,t.prev)||Ae(n,t.prev,t))||ea(n,t)&&Ae(n.prev,n,n.next)>0&&Ae(t.prev,t,t.next)>0)}function Ae(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function ea(n,t){return n.x===t.x&&n.y===t.y}function kd(n,t,e,i){let s=bo(Ae(n,t,e)),r=bo(Ae(n,t,i)),o=bo(Ae(e,i,n)),a=bo(Ae(e,i,t));return!!(s!==r&&o!==a||s===0&&_o(n,e,t)||r===0&&_o(n,i,t)||o===0&&_o(e,n,i)||a===0&&_o(e,t,i))}function _o(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function bo(n){return n>0?1:n<0?-1:0}function By(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&kd(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Sr(n,t){return Ae(n.prev,n,n.next)<0?Ae(n,t,n.next)>=0&&Ae(n,n.prev,t)>=0:Ae(n,t,n.prev)<0||Ae(n,n.next,t)<0}function Hy(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Rd(n,t){let e=new wc(n.i,n.x,n.y),i=new wc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Ku(n,t,e,i){let s=new wc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Tr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function wc(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Vy(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var wi=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];qu(t),Ju(i,t);let o=t.length;e.forEach(qu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Ju(i,e[l]);let a=Ty.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function qu(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Ju(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Gs=class n extends Ve{constructor(t=new Ki([new Pt(.5,.5),new Pt(-.5,.5),new Pt(-.5,-.5),new Pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let u=t[a];o(u)}this.setAttribute("position",new Re(s,3)),this.setAttribute("uv",new Re(r,2)),this.computeVertexNormals();function o(a){let l=[],u=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,c=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Gy,v,y=!1,S,k,R,L;p&&(v=p.getSpacedPoints(h),y=!0,c=!1,S=p.computeFrenetFrames(h,!1),k=new it,R=new it,L=new it),c||(g=0,d=0,m=0,x=0);let w=a.extractPoints(u),M=w.shape,O=w.holes;if(!wi.isClockWise(M)){M=M.reverse();for(let P=0,X=O.length;P<X;P++){let z=O[P];wi.isClockWise(z)&&(O[P]=z.reverse())}}let D=wi.triangulateShape(M,O),W=M;for(let P=0,X=O.length;P<X;P++){let z=O[P];M=M.concat(z)}function N(P,X,z){return X||console.error("THREE.ExtrudeGeometry: vec does not exist"),P.clone().addScaledVector(X,z)}let T=M.length,G=D.length;function Y(P,X,z){let ft,pt,Tt,bt=P.x-X.x,At=P.y-X.y,Ct=z.x-P.x,H=z.y-P.y,C=bt*bt+At*At,ut=bt*H-At*Ct;if(Math.abs(ut)>Number.EPSILON){let Mt=Math.sqrt(C),St=Math.sqrt(Ct*Ct+H*H),kt=X.x-At/Mt,Nt=X.y+bt/Mt,Lt=z.x-H/St,zt=z.y+Ct/St,Wt=((Lt-kt)*H-(zt-Nt)*Ct)/(bt*H-At*Ct);ft=kt+bt*Wt-P.x,pt=Nt+At*Wt-P.y;let Z=ft*ft+pt*pt;if(Z<=2)return new Pt(ft,pt);Tt=Math.sqrt(Z/2)}else{let Mt=!1;bt>Number.EPSILON?Ct>Number.EPSILON&&(Mt=!0):bt<-Number.EPSILON?Ct<-Number.EPSILON&&(Mt=!0):Math.sign(At)===Math.sign(H)&&(Mt=!0),Mt?(ft=-At,pt=bt,Tt=Math.sqrt(C)):(ft=bt,pt=At,Tt=Math.sqrt(C/2))}return new Pt(ft/Tt,pt/Tt)}let J=[];for(let P=0,X=W.length,z=X-1,ft=P+1;P<X;P++,z++,ft++)z===X&&(z=0),ft===X&&(ft=0),J[P]=Y(W[P],W[z],W[ft]);let st=[],rt,et=J.concat();for(let P=0,X=O.length;P<X;P++){let z=O[P];rt=[];for(let ft=0,pt=z.length,Tt=pt-1,bt=ft+1;ft<pt;ft++,Tt++,bt++)Tt===pt&&(Tt=0),bt===pt&&(bt=0),rt[ft]=Y(z[ft],z[Tt],z[bt]);st.push(rt),et=et.concat(rt)}for(let P=0;P<g;P++){let X=P/g,z=d*Math.cos(X*Math.PI/2),ft=m*Math.sin(X*Math.PI/2)+x;for(let pt=0,Tt=W.length;pt<Tt;pt++){let bt=N(W[pt],J[pt],ft);tt(bt.x,bt.y,-z)}for(let pt=0,Tt=O.length;pt<Tt;pt++){let bt=O[pt];rt=st[pt];for(let At=0,Ct=bt.length;At<Ct;At++){let H=N(bt[At],rt[At],ft);tt(H.x,H.y,-z)}}}let yt=m+x;for(let P=0;P<T;P++){let X=c?N(M[P],et[P],yt):M[P];y?(R.copy(S.normals[0]).multiplyScalar(X.x),k.copy(S.binormals[0]).multiplyScalar(X.y),L.copy(v[0]).add(R).add(k),tt(L.x,L.y,L.z)):tt(X.x,X.y,0)}for(let P=1;P<=h;P++)for(let X=0;X<T;X++){let z=c?N(M[X],et[X],yt):M[X];y?(R.copy(S.normals[P]).multiplyScalar(z.x),k.copy(S.binormals[P]).multiplyScalar(z.y),L.copy(v[P]).add(R).add(k),tt(L.x,L.y,L.z)):tt(z.x,z.y,f/h*P)}for(let P=g-1;P>=0;P--){let X=P/g,z=d*Math.cos(X*Math.PI/2),ft=m*Math.sin(X*Math.PI/2)+x;for(let pt=0,Tt=W.length;pt<Tt;pt++){let bt=N(W[pt],J[pt],ft);tt(bt.x,bt.y,f+z)}for(let pt=0,Tt=O.length;pt<Tt;pt++){let bt=O[pt];rt=st[pt];for(let At=0,Ct=bt.length;At<Ct;At++){let H=N(bt[At],rt[At],ft);y?tt(H.x,H.y+v[h-1].y,v[h-1].x+z):tt(H.x,H.y,f+z)}}}U(),Q();function U(){let P=s.length/3;if(c){let X=0,z=T*X;for(let ft=0;ft<G;ft++){let pt=D[ft];_t(pt[2]+z,pt[1]+z,pt[0]+z)}X=h+g*2,z=T*X;for(let ft=0;ft<G;ft++){let pt=D[ft];_t(pt[0]+z,pt[1]+z,pt[2]+z)}}else{for(let X=0;X<G;X++){let z=D[X];_t(z[2],z[1],z[0])}for(let X=0;X<G;X++){let z=D[X];_t(z[0]+T*h,z[1]+T*h,z[2]+T*h)}}i.addGroup(P,s.length/3-P,0)}function Q(){let P=s.length/3,X=0;nt(W,X),X+=W.length;for(let z=0,ft=O.length;z<ft;z++){let pt=O[z];nt(pt,X),X+=pt.length}i.addGroup(P,s.length/3-P,1)}function nt(P,X){let z=P.length;for(;--z>=0;){let ft=z,pt=z-1;pt<0&&(pt=P.length-1);for(let Tt=0,bt=h+g*2;Tt<bt;Tt++){let At=T*Tt,Ct=T*(Tt+1),H=X+ft+At,C=X+pt+At,ut=X+pt+Ct,Mt=X+ft+Ct;j(H,C,ut,Mt)}}}function tt(P,X,z){l.push(P),l.push(X),l.push(z)}function _t(P,X,z){K(P),K(X),K(z);let ft=s.length/3,pt=_.generateTopUV(i,s,ft-3,ft-2,ft-1);lt(pt[0]),lt(pt[1]),lt(pt[2])}function j(P,X,z,ft){K(P),K(X),K(ft),K(X),K(z),K(ft);let pt=s.length/3,Tt=_.generateSideWallUV(i,s,pt-6,pt-3,pt-2,pt-1);lt(Tt[0]),lt(Tt[1]),lt(Tt[3]),lt(Tt[1]),lt(Tt[2]),lt(Tt[3])}function K(P){s.push(l[P*3+0]),s.push(l[P*3+1]),s.push(l[P*3+2])}function lt(P){r.push(P.x),r.push(P.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return $y(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new bc[s.type]().fromJSON(s)),new n(i,t.options)}},Gy={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],u=t[s*3],h=t[s*3+1];return[new Pt(r,o),new Pt(a,l),new Pt(u,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],u=t[i*3],h=t[i*3+1],f=t[i*3+2],c=t[s*3],d=t[s*3+1],m=t[s*3+2],x=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-u)?[new Pt(o,1-l),new Pt(u,1-f),new Pt(c,1-m),new Pt(x,1-p)]:[new Pt(a,1-l),new Pt(h,1-f),new Pt(d,1-m),new Pt(g,1-p)]}};function $y(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ce=class extends Ti{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gd,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Mo(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Wy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var $s=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Sc=class extends $s{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yh,endingEnd:Yh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Zh:r=t,a=2*e-i;break;case Kh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Zh:o=t,l=2*i-e;break;case Kh:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let u=(i-e)*.5,h=this.valueSize;this._weightPrev=u/(e-a),this._weightNext=u/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,u=l-a,h=this._offsetPrev,f=this._offsetNext,c=this._weightPrev,d=this._weightNext,m=(i-e)/(s-e),x=m*m,g=x*m,p=-c*g+2*c*x-c*m,_=(1+c)*g+(-1.5-2*c)*x+(-.5+c)*m+1,v=(-1-d)*g+(1.5+d)*x+.5*m,y=d*g-d*x;for(let S=0;S!==a;++S)r[S]=p*o[h+S]+_*o[u+S]+v*o[l+S]+y*o[f+S];return r}},Tc=class extends $s{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,u=l-a,h=(i-e)/(s-e),f=1-h;for(let c=0;c!==a;++c)r[c]=o[u+c]*f+o[l+c]*h;return r}},Ac=class extends $s{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Pn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Mo(e,this.TimeBufferType),this.values=Mo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Mo(t.times,Array),values:Mo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ac(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Tc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Sc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ko:e=this.InterpolantFactoryMethodDiscrete;break;case Jl:e=this.InterpolantFactoryMethodLinear;break;case La:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ko;case this.InterpolantFactoryMethodLinear:return Jl;case this.InterpolantFactoryMethodSmooth:return La}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Wy(s))for(let a=0,l=s.length;a!==l;++a){let u=s[a];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===La,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,u=t[a],h=t[a+1];if(u!==h&&(a!==1||u!==t[0]))if(s)l=!0;else{let f=a*i,c=f-i,d=f+i;for(let m=0;m!==i;++m){let x=e[f+m];if(x!==e[c+m]||x!==e[d+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,c=o*i;for(let d=0;d!==i;++d)e[c+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,u=0;u!==i;++u)e[l+u]=e[a+u];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=Jl;var Ji=class extends Pn{constructor(t,e,i){super(t,e,i)}};Ji.prototype.ValueTypeName="bool";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=ko;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var kc=class extends Pn{};kc.prototype.ValueTypeName="color";var Rc=class extends Pn{};Rc.prototype.ValueTypeName="number";var Cc=class extends $s{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),u=t*a;for(let h=u+a;u!==h;u+=4)Cn.slerpFlat(r,0,o,u-a,o,u,l);return r}},Zo=class extends Pn{InterpolantFactoryMethodLinear(t){return new Cc(this.times,this.values,this.getValueSize(),t)}};Zo.prototype.ValueTypeName="quaternion";Zo.prototype.InterpolantFactoryMethodSmooth=void 0;var Qi=class extends Pn{constructor(t,e,i){super(t,e,i)}};Qi.prototype.ValueTypeName="string";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=ko;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Pc=class extends Pn{};Pc.prototype.ValueTypeName="vector";var zc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return u.push(h,f),this},this.removeHandler=function(h){let f=u.indexOf(h);return f!==-1&&u.splice(f,2),this},this.getHandler=function(h){for(let f=0,c=u.length;f<c;f+=2){let d=u[f],m=u[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}},Xy=new zc,Ic=class{constructor(t){this.manager=t!==void 0?t:Xy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ic.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ko=class extends tn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new te(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ws=class extends Ko{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new te(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},fl=new re,Qu=new it,td=new it,Dc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pt(512,512),this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new br,this._frameExtents=new Pt(1,1),this._viewportCount=1,this._viewports=[new ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Qu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Qu),td.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(td),e.updateMatrixWorld(),fl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(fl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Lc=class extends Dc{constructor(){super(new Uo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xs=class extends Ko{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new Lc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var jc="\\[\\]\\.:\\/",jy=new RegExp("["+jc+"]","g"),Yc="[^"+jc+"]",Yy="[^"+jc.replace("\\.","")+"]",Zy=/((?:WC+[\/:])*)/.source.replace("WC",Yc),Ky=/(WCOD+)?/.source.replace("WCOD",Yy),qy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yc),Jy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yc),Qy=new RegExp("^"+Zy+Ky+qy+Jy+"$"),tv=["material","materials","bones","map"],Oc=class{constructor(t,e,i){let s=i||we.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},we=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(jy,"")}static parseTrackName(t){let e=Qy.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);tv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let u=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===u){u=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(u!==void 0){if(t[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let o=t[s];if(o===void 0){let u=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};we.Composite=Oc;we.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};we.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};we.prototype.GetterByBindingType=[we.prototype._getValue_direct,we.prototype._getValue_array,we.prototype._getValue_arrayElement,we.prototype._getValue_toArray];we.prototype.SetterByBindingTypeAndVersioning=[[we.prototype._setValue_direct,we.prototype._setValue_direct_setNeedsUpdate,we.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[we.prototype._setValue_array,we.prototype._setValue_array_setNeedsUpdate,we.prototype._setValue_array_setMatrixWorldNeedsUpdate],[we.prototype._setValue_arrayElement,we.prototype._setValue_arrayElement_setNeedsUpdate,we.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[we.prototype._setValue_fromArray,we.prototype._setValue_fromArray_setNeedsUpdate,we.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var C_=new Float32Array(1);var ed=new re,ts=class{constructor(t,e,i=0,s=1/0){this.ray=new ji(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new _r,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ed.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ed),this}intersectObject(t,e=!0,i=[]){return Nc(t,this,i,e),i.sort(nd),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Nc(t[s],this,i,e);return i.sort(nd),i}};function nd(n,t){return n.distance-t.distance}function Nc(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Nc(r[o],t,e,!0)}}var Ar=class{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(He(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var qo=class extends ti{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Cd={type:"change"},Kc={type:"start"},zd={type:"end"},na=new ji,Pd=new An,ev=Math.cos(70*yd.DEG2RAD),Ue=new it,pn=2*Math.PI,ge={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Zc=1e-6,ia=class extends qo{constructor(t,e=null){super(t,e),this.state=ge.NONE,this.enabled=!0,this.target=new it,this.cursor=new it,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:zn.ROTATE,MIDDLE:zn.DOLLY,RIGHT:zn.PAN},this.touches={ONE:es.ROTATE,TWO:es.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new it,this._lastQuaternion=new Cn,this._lastTargetPosition=new it,this._quat=new Cn().setFromUnitVectors(t.up,new it(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ar,this._sphericalDelta=new Ar,this._scale=1,this._panOffset=new it,this._rotateStart=new Pt,this._rotateEnd=new Pt,this._rotateDelta=new Pt,this._panStart=new Pt,this._panEnd=new Pt,this._panDelta=new Pt,this._dollyStart=new Pt,this._dollyEnd=new Pt,this._dollyDelta=new Pt,this._dollyDirection=new it,this._mouse=new Pt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=iv.bind(this),this._onPointerDown=nv.bind(this),this._onPointerUp=sv.bind(this),this._onContextMenu=uv.bind(this),this._onMouseWheel=av.bind(this),this._onKeyDown=lv.bind(this),this._onTouchStart=cv.bind(this),this._onTouchMove=hv.bind(this),this._onMouseDown=rv.bind(this),this._onMouseMove=ov.bind(this),this._interceptControlDown=dv.bind(this),this._interceptControlUp=fv.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Cd),this.update(),this.state=ge.NONE}update(t=null){let e=this.object.position;Ue.copy(e).sub(this.target),Ue.applyQuaternion(this._quat),this._spherical.setFromVector3(Ue),this.autoRotate&&this.state===ge.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=pn:i>Math.PI&&(i-=pn),s<-Math.PI?s+=pn:s>Math.PI&&(s-=pn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Ue.setFromSpherical(this._spherical),Ue.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ue),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Ue.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new it(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let u=new it(this._mouse.x,this._mouse.y,0);u.unproject(this.object),this.object.position.sub(u).add(a),this.object.updateMatrixWorld(),o=Ue.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(na.origin.copy(this.object.position),na.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(na.direction))<ev?this.object.lookAt(this.target):(Pd.setFromNormalAndCoplanarPoint(this.object.up,this.target),na.intersectPlane(Pd,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Zc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Zc||this._lastTargetPosition.distanceToSquared(this.target)>Zc?(this.dispatchEvent(Cd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?pn/60*this.autoRotateSpeed*t:pn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ue.setFromMatrixColumn(e,0),Ue.multiplyScalar(-t),this._panOffset.add(Ue)}_panUp(t,e){this.screenSpacePanning===!0?Ue.setFromMatrixColumn(e,1):(Ue.setFromMatrixColumn(e,0),Ue.crossVectors(this.object.up,Ue)),Ue.multiplyScalar(t),this._panOffset.add(Ue)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ue.copy(s).sub(this.target);let r=Ue.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(pn*this._rotateDelta.x/e.clientHeight),this._rotateUp(pn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(pn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-pn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(pn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-pn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(pn*this._rotateDelta.x/e.clientHeight),this._rotateUp(pn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Pt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function nv(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function iv(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function sv(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(zd),this.state=ge.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function rv(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case zn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=ge.DOLLY;break;case zn.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ge.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ge.ROTATE}break;case zn.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ge.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ge.PAN}break;default:this.state=ge.NONE}this.state!==ge.NONE&&this.dispatchEvent(Kc)}function ov(n){switch(this.state){case ge.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case ge.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case ge.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function av(n){this.enabled===!1||this.enableZoom===!1||this.state!==ge.NONE||(n.preventDefault(),this.dispatchEvent(Kc),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(zd))}function lv(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function cv(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case es.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=ge.TOUCH_ROTATE;break;case es.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=ge.TOUCH_PAN;break;default:this.state=ge.NONE}break;case 2:switch(this.touches.TWO){case es.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=ge.TOUCH_DOLLY_PAN;break;case es.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=ge.TOUCH_DOLLY_ROTATE;break;default:this.state=ge.NONE}break;default:this.state=ge.NONE}this.state!==ge.NONE&&this.dispatchEvent(Kc)}function hv(n){switch(this._trackPointer(n),this.state){case ge.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case ge.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case ge.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case ge.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=ge.NONE}}function uv(n){this.enabled!==!1&&n.preventDefault()}function dv(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function fv(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ai(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Ve,u=0;for(let h=0;h<n.length;++h){let f=n[h],c=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),c++}if(c!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,d,h),u+=d}}if(e){let h=0,f=[];for(let c=0;c<n.length;++c){let d=n[c].index;for(let m=0;m<d.count;++m)f.push(d.getX(m)+h);h+=n[c].attributes.position.count}l.setIndex(f)}for(let h in r){let f=Id(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let c=0;c<f;++c){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][c]);let m=Id(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function Id(n){let t,e,i,s=-1,r=0;for(let u=0;u<n.length;++u){let h=n[u];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Qe(o,e,i),l=0;for(let u=0;u<n.length;++u){let h=n[u];if(h.isInterleavedBufferAttribute){let f=l/e;for(let c=0,d=h.count;c<d;c++)for(let m=0;m<e;m++){let x=h.getComponent(c,m);a.setComponent(c+f,m,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var sa=new TextDecoder("utf-8");function Dd(n){let t=[],e={},i=0,s=1,r=(o,a)=>{let l=o&255,u=o>>8&255,h=o>>16&255,f=o>>>24&255;for(let c=a;c<n.length-5;c++)if(n[c]===2&&n[c+1]===l&&n[c+2]===u&&n[c+3]===h&&n[c+4]===f)return c;return-1};for(;;){let o=r(s,i);if(o<0)break;let a=o+5,l=0,u=0,h;do h=n[a++],l|=(h&127)<<u,u+=7;while(h>=128&&a<n.length);if(!(l in e)){let f=n[a],c=sa.decode(n.subarray(a+1,a+1+f));f>0&&/^[A-Za-z_][A-Za-z0-9_]*$/.test(c)?(e[l]=c,a+=1+f):e[l]="?"+l}t.push({id:s,pos:o,hend:a,type:e[l]}),i=a,s++}return t.forEach((o,a)=>{o.next=a+1<t.length?t[a+1].pos:n.length}),t}function pv(n){let t=Dd(n),e=new DataView(n.buffer,n.byteOffset,n.byteLength),i=new Map;return t.forEach(s=>{if(s.type!=="Node"||n[s.hend+4]!==3||s.next-s.hend<30)return;let r=e.getFloat64(s.hend+5,!0),o=e.getFloat64(s.hend+13,!0);if(!(!Number.isFinite(r)||!Number.isFinite(o)||Math.abs(r)>1e6||Math.abs(o)>1e6)){for(let a=s.hend+21;a<Math.min(s.next-3,s.hend+70);a++)if(n[a]===3&&n[a+1]===2&&n[a+2]>0&&n[a+2]<9){let l=sa.decode(n.subarray(a+3,a+3+n[a+2]));if(/^[A-Za-z]{0,2}\d{1,3}(:\d{1,2})?$/.test(l)){(i.get(l)||i.set(l,[]).get(l)).push([r,o]);break}}}}),i}var Ld=(n,t)=>{let e=!1;for(let i=0,s=t.length-1;i<t.length;s=i++){let r=t[i],o=t[s];r[1]>n[1]!=o[1]>n[1]&&n[0]<(o[0]-r[0])*(n[1]-r[1])/(o[1]-r[1])+r[0]&&(e=!e)}return e},mv=(n,t,e)=>{let i=e[0]-t[0],s=e[1]-t[1],r=i*i+s*s||1,o=Math.max(0,Math.min(1,((n[0]-t[0])*i+(n[1]-t[1])*s)/r));return Math.hypot(n[0]-t[0]-i*o,n[1]-t[1]-s*o)},Rr=(n,t)=>Ld(n,t)?0:Math.min(...t.map((e,i)=>mv(n,e,t[(i+1)%t.length]))),gv=n=>{let t=n.c,e=Math.hypot(t[2]-t[0],t[3]-t[1])||1;return{o:[t[0],t[1]],u:[(t[2]-t[0])/e,(t[3]-t[1])/e]}};function Od(n,t,e=[]){let i={calc:!1,spans:[],members:e.map((f,c)=>({mi:c,csi:null})),max:null};if(!n||n.length<20)return i;let s=Dd(n),r=new DataView(n.buffer,n.byteOffset,n.byteLength);if(!s.some(f=>f.type==="FrameResult"))return i;let o=new Map,a=null;if(s.forEach(f=>{if(f.type==="MemberSpan"){let c=f.hend+4;if(n[c]!==2){a=null;return}let d=n[c+1],m=sa.decode(n.subarray(c+2,c+2+d));a=o.get(m)||o.set(m,{lab:m,csi:-1,n:0}).get(m)}else if(f.type==="MemberSpanResult"&&a&&f.next-f.hend>=72){let c=m=>r.getFloat32(f.hend+m,!0),d=c(64);if(!Number.isFinite(d)||d<0||d>50)return;if(a.n++,d>a.csi){a.csi=d,a.parts=[c(48),c(52),c(56),c(60)],a.at=c(24);let m=n.subarray(f.next-8,f.next),x=m.lastIndexOf(2);a.combo=x>=0&&x+2+m[x+1]<=m.length?sa.decode(m.subarray(x+2,x+2+m[x+1])):""}}else f.type!=="MemberSpanResult"&&(a=null)}),![...o.values()].some(f=>f.n))return i;i.calc=!0;let l=t?pv(t):new Map,u=e.map(gv);o.forEach(f=>{if(!f.n)return;let[c,d]=f.lab.replace(/[^\w:-]/g,"").split("-"),m=l.get(c)||[],x=l.get(d)||[],g={lab:f.lab,csi:f.csi,parts:f.parts,at:f.at,combo:f.combo,a:null,b:null,on:[]},p=1/0,_=-1,v=!1;if(m.forEach(y=>x.forEach(S=>{let k=Math.hypot(S[0]-y[0],S[1]-y[1]);k<1||e.forEach((R,L)=>{let{u:w}=u[L],M=Math.abs(((S[0]-y[0])*w[1]-(S[1]-y[1])*w[0])/k),O=Rr([(y[0]+S[0])/2,(y[1]+S[1])/2],R.poly)*3+M*k+.2*(Rr(y,R.poly)+Rr(S,R.poly));O<p&&(p=O,_=L,g.a=y,g.b=S,v=Rr([(y[0]+S[0])/2,(y[1]+S[1])/2],R.poly)<25&&M*k<40)})})),_>=0&&v){let y=g.a,S=g.b,k=Math.hypot(S[0]-y[0],S[1]-y[1]),R=Math.max(8,Math.ceil(k/40));e.forEach((L,w)=>{let{o:M,u:O}=u[w],A=Math.abs(((S[0]-y[0])*O[1]-(S[1]-y[1])*O[0])/k);if(w!==_&&A>.06)return;let D=N=>(N[0]-M[0])*O[0]+(N[1]-M[1])*O[1],W=[];for(let N=0;N<=R;N++){let T=[y[0]+(S[0]-y[0])*N/R,y[1]+(S[1]-y[1])*N/R];(Ld(T,L.poly)||Rr(T,L.poly)<8)&&W.push(D(T))}if(w===_||W.length>=2){let N=W.length>=2?[Math.min(...W),Math.max(...W)]:[D(y),D(S)].sort((T,G)=>T-G);g.on.push({mi:w,s0:N[0],s1:N[1]})}}),g.on.sort((L,w)=>(w.mi===_)-(L.mi===_))}g.mi=g.on.length?g.on[0].mi:-1,i.spans.push(g)}),e.forEach((f,c)=>{let d=i.spans.flatMap(v=>v.on.filter(y=>y.mi===c).map(y=>({s:v,e:y}))).sort((v,y)=>v.e.s0-y.e.s0);if(!d.length)return;let{o:m,u:x}=u[c],g=f.poly.map(v=>(v[0]-m[0])*x[0]+(v[1]-m[1])*x[1]),p=Math.min(...g),_=Math.max(...g);d.forEach(({e:v},y)=>{v.c0=y?(d[y-1].e.s1+v.s0)/2:p,v.c1=y<d.length-1?(v.s1+d[y+1].e.s0)/2:_}),i.members[c].csi=Math.max(...d.map(v=>v.s.csi)),i.members[c].segs=d.map(({s:v,e:y})=>({lab:v.lab,csi:v.csi,c0:y.c0,c1:y.c1,s0:y.s0,s1:y.s1}))});let h=i.spans.map(f=>f.csi);return i.max=h.length?Math.max(...h):null,i}var Mn=new TextDecoder("utf-8");async function ra(n,t){let e=new DecompressionStream(t),i=new Blob([n]).stream().pipeThrough(e);return new Uint8Array(await new Response(i).arrayBuffer())}async function xv(n){let t=new Uint8Array(n),e=new DataView(t.buffer,t.byteOffset,t.byteLength),i=t.length-22;for(;i>=0&&e.getUint32(i,!0)!==101010256;)i--;if(i<0)throw new Error("S\xFAbor nie je ZIP / Pamir projekt.");let s=e.getUint16(i+10,!0),r=e.getUint32(i+16,!0),o={};for(let a=0;a<s;a++){let l=e.getUint16(r+10,!0),u=e.getUint32(r+20,!0),h=e.getUint16(r+28,!0),f=e.getUint16(r+30,!0),c=e.getUint16(r+32,!0),d=e.getUint32(r+42,!0),m=Mn.decode(t.subarray(r+46,r+46+h));r+=46+h+f+c;let x=e.getUint16(d+26,!0),g=e.getUint16(d+28,!0),p=t.subarray(d+30+x+g,d+30+x+g+u);o[m]=l===0?p:await ra(p,"deflate-raw")}return o}function yv(n,t){let e=i=>n[t+i].toString(16).padStart(2,"0");return[e(3)+e(2)+e(1)+e(0),e(5)+e(4),e(7)+e(6),e(8)+e(9),[10,11,12,13,14,15].map(e).join("")].join("-")}var qc=n=>n.length>2&&n[0]===120;function Bd(n){let t=[],e={},i=new DataView(n.buffer,n.byteOffset,n.byteLength),s=0,r=1,o=(a,l)=>{let u=a&255,h=a>>8&255,f=a>>16&255,c=a>>>24&255;for(let d=l;d<n.length-5;d++)if(n[d]===2&&n[d+1]===u&&n[d+2]===h&&n[d+3]===f&&n[d+4]===c)return d;return-1};for(;;){let a=o(r,s);if(a<0)break;let l=a+5,u=0,h=0,f;do f=n[l++],u|=(f&127)<<h,h+=7;while(f>=128);if(!(u in e)){let c=n[l],d=Mn.decode(n.subarray(l+1,l+1+c));c>0&&/^[A-Za-z_][A-Za-z0-9_]*$/.test(d)?(e[u]=d,l+=1+c):e[u]="?"+u}t.push({id:r,pos:a,hend:l,type:e[u]}),s=l,r++}return t.forEach((a,l)=>{a.next=l+1<t.length?t[l+1].pos:n.length}),{objs:t,dv:i}}var Pe=n=>Number.isFinite(n)&&Math.abs(n)<2e5,Hd=new Set([64,192,63,191,65,193,0,62,190,61,189]);function si(n,t,e,i){let s=[];for(let r=0;r<i;r++){if(!Hd.has(t[e+8*r+7]))return null;let o=n.getFloat64(e+8*r,!0);if(!Pe(o))return null;s.push(o)}return s}function Nd(n,t){let e=n[t+1];return Mn.decode(n.subarray(t+2,t+2+e))}function Vd(n,t,e,i,s){let r=new Map;if(i.forEach(a=>r.set(a,[])),!i.size)return r;let o=0;for(let a=0;a<n.length-5;a++){if(n[a]!==1)continue;let l=t.getInt32(a+1,!0),u=r.get(l);if(!u)continue;for(;o+1<e.length&&e[o+1].pos<=a;)o++;let h=e[o];a<h.hend||s&&s.has(h.type)||u.push(a)}return r}var vv=(n,t)=>{let e=0,i=n.length;for(;e<i;){let s=e+i>>1;n[s]<=t?e=s+1:i=s}return e-1};function Ud(n,t){let e=0,i=0;n.forEach((p,_)=>{let v=n[(_+1)%n.length],y=Math.hypot(v[0]-p[0],v[1]-p[1]);y>i&&(i=y,e=_)});let s=n[e],r=n[(e+1)%n.length],o=[(r[0]-s[0])/i,(r[1]-s[1])/i];(o[0]<-1e-9||Math.abs(o[0])<1e-9&&o[1]<0)&&(o=[-o[0],-o[1]]);let a=[-o[1],o[0]],l=n.map(p=>p[0]*o[0]+p[1]*o[1]),u=n.map(p=>p[0]*a[0]+p[1]*a[1]),h=Math.min(...l),f=Math.max(...l),c=Math.min(...u),d=Math.max(...u),m=(c+d)/2,x=(p,_)=>[o[0]*p+a[0]*_,o[1]*p+a[1]*_];return{c:[...x(h,m),...x(f,m)],poly:n,key:t,depth:d-c,len:f-h,real:!0}}function _v(n){let{objs:t,dv:e}=Bd(n),i=t.map(j=>j.pos),s=/EntityName\x02([\s\S])/.exec(Mn.decode(n.subarray(0,400))),r="";{let j=n.indexOf(2,t[1]?t[1].hend:0);r=Nd(n,t[1].hend).trim()}let o=[],a=j=>{let K=j.hend;if(n[K]!==5)return null;let lt=n[K+1],P=[];if(K+2+16*lt>n.length)return null;for(let X=0;X<lt;X++){let z=e.getFloat64(K+2+16*X,!0),ft=e.getFloat64(K+10+16*X,!0);if(!Pe(z)||!Pe(ft))return null;P.push([Math.abs(z)<1e-6?0:z,Math.abs(ft)<1e-6?0:ft])}return P},l=new Map(t.map((j,K)=>[j.id,K])),u=j=>{if(n[j.hend]!==1)return 0;let K=l.get(e.getInt32(j.hend+1,!0));if(K==null||t[K].type!=="MemberPart")return 0;let lt=t[K+1];if(!lt||lt.type!=="MemberLayer"||lt.next-lt.hend<4)return 0;let P=e.getInt32(lt.hend,!0);return P>=-3&&P<=3?P:0};if(t.forEach((j,K)=>{if(j.type==="ModelMember")for(let lt=K+1;lt<K+6&&lt<t.length&&t[lt].type!=="ModelMember";lt++){if(t[lt].type!=="Polygon2D")continue;let P=a(t[lt]);if(P&&P.length>=3){let X=u(j),z=P.map(ft=>ft.map(pt=>Math.round(pt)).join(",")).sort().join("|")+(X?"@"+X:"");if(!o.some(ft=>ft.key===z)){let ft=Ud(P,z);X&&(ft.ly=X),o.push(ft)}}break}}),!o.length){let j=(ft,pt)=>{let Tt=[];for(let bt=0;bt<pt;bt++){let At=e.getFloat64(ft+8*bt,!0);if(!(Math.abs(At)<1e-6||Hd.has(n[ft+8*bt+7]))||!Pe(At))return null;Tt.push(Math.abs(At)<1e-6?0:At)}return Tt},K=ft=>{if(!ft||ft.type!=="Point2DList"||n[ft.hend]!==5)return null;let pt=n[ft.hend+1],Tt=[];for(let bt=0;bt<pt;bt++){let At=j(ft.hend+2+16*bt,2);if(!At)return null;Tt.push(At)}return Tt.length>=2?Tt:null},lt=new Map,P=new Map;t.forEach((ft,pt)=>{if(ft.type==="MemberEndpoint"&&n[ft.hend]===1){let Tt=e.getInt32(ft.hend+1,!0),bt=n[ft.hend+5];if(bt>1)return;for(let At=pt+1;At<pt+24&&At<t.length&&!(t[At].type==="MemberEndpoint"||t[At].type==="MemberPartCollection"||t[At].type==="Member");At++){let Ct=K(t[At]);if(Ct){(lt.get(Tt)||lt.set(Tt,[]).get(Tt))[bt]=Ct;break}}}if(ft.type==="MemberPartCollection"&&n[ft.hend]===1){let Tt=e.getInt32(ft.hend+1,!0),bt=[];for(let At=pt+1;At<pt+30&&At<t.length;At++){let Ct=t[At].type;if(Ct==="MemberPartCollection"||Ct==="MemberEndpoint"||Ct==="Member")break;if(Ct!=="MemberPart")continue;let H=t[At],C=[];for(let ut=H.hend;ut<H.next-32&&C.length<8;ut++)if(n[ut]===3){let Mt=j(ut+1,4);Mt&&Mt.some(St=>Math.abs(St)>.5)&&(C.some(St=>St.every((kt,Nt)=>Math.abs(kt-Mt[Nt])<.05))||C.push(Mt),ut+=32)}C.length>=3&&bt.push(C)}bt.length&&P.set(Tt,bt)}});let X=(ft,pt)=>Math.hypot(ft[0]-pt[0],ft[1]-pt[1]),z=(ft,pt)=>ft[0]*pt[0]+ft[1]*pt[1];P.forEach((ft,pt)=>{let Tt=lt.get(pt)||[];ft.forEach(bt=>{let At=bt.slice(1,5),Ct=I=>{let F=I[2]-I[0],V=I[3]-I[1],ht=Math.hypot(F,V)||1;return[F/ht,V/ht]},H=Ct(At[0]),C=[-H[1],H[0]],ut=I=>I[0]*C[0]+I[1]*C[1],Mt=null,St=null,kt=-1;for(let I of At)for(let F of At){let V=ut(F)-ut(I);V>kt&&Math.abs(Ct(I)[0]*Ct(F)[1]-Ct(I)[1]*Ct(F)[0])<.001&&Math.abs(z(Ct(I),Ct(F))-1)<.001&&(kt=V,Mt=I,St=F)}if(!Mt||kt<5)return;let Nt=[Mt[0],Mt[1]],Lt=[Mt[2],Mt[3]],zt=[St[0],St[1]],Wt=[St[2],St[3]],Z=(I,F)=>{for(let V of Tt){if(!V)continue;let ht=V[0],dt=V[V.length-1];if(X(ht,I)<.6&&X(dt,F)<.6)return V;if(X(dt,I)<.6&&X(ht,F)<.6)return V.slice().reverse()}return[I,F]},b=[...Z(zt,Nt),...Z(Lt,Wt)].filter((I,F,V)=>X(I,V[(F+1)%V.length])>.05),E=b.map(I=>I.map(F=>Math.round(F)).join(",")).sort().join("|");b.length>=3&&!o.some(I=>I.key===E)&&o.push(Ud(b,E))})})}o.length||t.filter(j=>j.type==="MemberPart").forEach(j=>{let K=[];for(let At=j.hend;At<j.next-32&&K.length<6;At++)if(n[At]===3){let Ct=si(e,n,At+1,4);Ct&&Ct.some(H=>Math.abs(H)>.5)&&(K.some(H=>H.every((C,ut)=>Math.abs(C-Ct[ut])<.05))||K.push(Ct),At+=32)}let lt,P,X;if(K.length>=3)[lt,P,X]=K;else if(K.length===2)[P,X]=K,lt=P.map((At,Ct)=>(At+X[Ct])/2);else if(K.length===1){let At=K[0],Ct=Math.hypot(At[2]-At[0],At[3]-At[1])||1,H=[-(At[3]-At[1])/Ct,(At[2]-At[0])/Ct],C=95,ut=H[1]<0?-1:1;P=At,X=[At[0]+H[0]*C*ut,At[1]+H[1]*C*ut,At[2]+H[0]*C*ut,At[3]+H[1]*C*ut],lt=P.map((Mt,St)=>(Mt+X[St])/2)}else return;let z=[[P[0],P[1]],[P[2],P[3]],[X[2],X[3]],[X[0],X[1]]],ft=Math.hypot(lt[2]-lt[0],lt[3]-lt[1])||1,pt=[-(lt[3]-lt[1])/ft,(lt[2]-lt[0])/ft],Tt=z.map(At=>At[0]*pt[0]+At[1]*pt[1]),bt=z.map(At=>At.map(Ct=>Math.round(Ct)).join(",")).join("|");o.some(At=>At.key===bt)||o.push({c:lt,poly:z,key:bt,depth:Math.max(...Tt)-Math.min(...Tt),est:K.length===1})});let h={};t.filter(j=>j.type==="NailplateConnector").forEach(j=>{let K=e.getFloat64(j.hend+32,!0),lt=e.getFloat64(j.hend+40,!0);h[j.id]={name:Nd(n,j.hend+48),w:K,l:lt,pos:j.pos,hend:j.hend,next:j.next,pg:yv(n,j.hend+16)}});let f=[];{let j=Vd(n,e,t,new Set(Object.keys(h).map(Number)));Object.entries(h).forEach(([K,lt])=>{f.push([lt.pos,lt]),j.get(+K).forEach(P=>f.push([P,lt]))})}f.sort((j,K)=>j[0]-K[0]);let c=[],d=[];{let j=[],K=!1;t.forEach(lt=>{let P=lt.type;if(P==="PlateAreaNode")j=[],K=!1;else if(P==="WoodPlateOverlap")K=!0;else if(P==="Polygon2D"&&K){if(K=!1,n[lt.hend]===5){let X=n[lt.hend+1],z=[];for(let ft=0;ft<X;ft++)z.push([e.getFloat64(lt.hend+2+16*ft,!0),e.getFloat64(lt.hend+10+16*ft,!0)]);j.push(z)}}else P==="PlateCenterNode"&&(c.push([e.getFloat64(lt.hend+5,!0),e.getFloat64(lt.hend+13,!0)]),d.push(j),j=[])})}let m=j=>{let K=n.subarray(j.hend,j.next);for(let lt=140;lt<K.length-28;lt++)if(K[lt]===3&&K[lt+1]>=3&&K[lt+1]<=6&&K[lt+2]===3&&K[lt+3]===3){let P=new DataView(K.buffer,K.byteOffset+lt+20,8).getFloat64(0,!0);return Pe(P)?P:null}return null},x=(j,K,lt,P)=>{let X=K.flat();if(!X.length)return 0;let z=new Set;K.forEach(pt=>pt.forEach((Tt,bt)=>{let At=pt[(bt+1)%pt.length];Math.hypot(At[0]-Tt[0],At[1]-Tt[1])>3&&z.add(Math.round((Math.atan2(At[1]-Tt[1],At[0]-Tt[0])*180/Math.PI%180+180)%180*1e3)/1e3)}));let ft=null;return z.forEach(pt=>[pt,(pt+90)%180].forEach(Tt=>{let bt=Tt*Math.PI/180,At=[Math.cos(bt),Math.sin(bt)],Ct=[-At[1],At[0]],H=0;for(let C of X){let ut=(C[0]-j[0])*At[0]+(C[1]-j[1])*At[1],Mt=(C[0]-j[0])*Ct[0]+(C[1]-j[1])*Ct[1];if(Math.abs(ut)>P/2+.6||Math.abs(Mt)>lt/2+.6)return;(Math.abs(Math.abs(ut)-P/2)<.6||Math.abs(Math.abs(Mt)-lt/2)<.6)&&H++}(!ft||H>ft[1])&&(ft=[Tt,H])})),ft?ft[0]:0};Object.values(h).forEach(j=>{j.ang=m(j)});let g=f.map(([j,K],lt)=>{let P=c[lt]||null,X=j===K.pos;return{type:K.name,w:K.w,l:K.l,pg:K.pg,at:P,a:P?X&&K.ang!=null?K.ang:x(P,d[lt]||[],K.w,K.l):0}}),p=Mn.decode(n),_=(p.match(/(\d{1,2},\d{1,2})°/)||[])[1]||"",v=(p.match(/\x02\x05(GL\d\d[hc])/)||p.match(/\x02\x03(C\d\d)/)||[])[1]||"",y=[...new Set(p.match(/Řezivo \d+/g)||[])],S=o.flatMap(j=>j.poly.map(K=>K[0])),k=o.flatMap(j=>j.poly.map(K=>K[1])),R=Math.min(Math.max(...k),...o.filter(j=>{let K=Math.abs(j.c[2]-j.c[0]);return K>1&&Math.abs(j.c[3]-j.c[1])<.035*K}).map(j=>Math.min(...j.poly.map(K=>K[1])))),L=[Math.min(...S),Math.min(...k),Math.max(...S),Math.max(...k)],w=o.filter(j=>Math.abs(j.c[3]-j.c[1])<.035*Math.abs(j.c[2]-j.c[0])&&Math.min(j.c[1],j.c[3])<R+200),M=w.length?[Math.min(...w.flatMap(j=>[j.c[0],j.c[2]])),Math.max(...w.flatMap(j=>[j.c[0],j.c[2]]))]:[L[0],L[2]],O=+(_||"0").replace(",","."),A=(()=>{let j=o.filter(P=>Math.abs(P.c[2]-P.c[0])>.1*Math.abs(P.c[3]-P.c[1])).flatMap(P=>P.poly).slice().sort((P,X)=>P[0]-X[0]||P[1]-X[1]),K=(P,X,z)=>(X[0]-P[0])*(z[1]-P[1])-(X[1]-P[1])*(z[0]-P[0]),lt=[];return j.slice().reverse().forEach(P=>{for(;lt.length>=2&&K(lt[lt.length-2],lt[lt.length-1],P)<=0;)lt.pop();lt.push(P)}),lt})(),D=j=>A.some((K,lt)=>{if(lt===A.length-1)return!1;let P=A[lt+1],X=[P[0]-K[0],P[1]-K[1]],z=X[0]*X[0]+X[1]*X[1]||1e-9,ft=Math.max(0,Math.min(1,((j[0]-K[0])*X[0]+(j[1]-K[1])*X[1])/z));return Math.hypot(j[0]-K[0]-X[0]*ft,j[1]-K[1]-X[1]*ft)<3}),W=j=>{let K=j.poly;for(let lt=0;lt<K.length;lt++){let P=K[lt],X=K[(lt+1)%K.length];if(Math.hypot(X[0]-P[0],X[1]-P[1])>150&&D(P)&&D(X))return!0}return!1},N=j=>Math.abs(j.c[2]-j.c[0])<.1*Math.abs(j.c[3]-j.c[1]),T=(j,K)=>{let lt=-1/0;for(let P=0;P<j.length;P++){let X=j[P],z=j[(P+1)%j.length];(X[0]-K)*(z[0]-K)>0||X[0]===z[0]||(lt=Math.max(lt,X[1]+(z[1]-X[1])*(K-X[0])/(z[0]-X[0])))}return lt},G=j=>{let K=j.poly.map(ft=>ft[0]),lt=Math.min(...K),P=Math.max(...K),X=0,z=0;for(let ft=1;ft<6;ft++){let pt=lt+(P-lt)*ft/6,Tt=T(j.poly,pt);isFinite(Tt)&&(z++,o.some(bt=>bt!==j&&!N(bt)&&T(bt.poly,pt)>Tt+5)||X++)}return z&&X>=z*.6};o.forEach(j=>{let K=j.c,lt=K[2]-K[0],P=K[3]-K[1],X=Math.hypot(lt,P)||1,z=[lt/X,P/X];if(!j.real){let At=j.poly.map(Ct=>Ct[0]*z[0]+Ct[1]*z[1]);j.len=Math.max(...At)-Math.min(...At)}let ft=Math.abs(Math.atan2(P,lt)*180/Math.PI)%180,pt=Math.min(ft,180-ft),Tt=Math.min(K[1],K[3]),bt=Math.max(K[1],K[3]);pt>85?j.kind=Math.min(Math.abs(K[0]-M[0]),Math.abs(K[0]-M[1]))<220?"Koncov\xE1 vertik\xE1la":"Svislica":pt<2&&Tt<R+200?j.kind="Doln\xFD p\xE1s":O&&Math.abs(pt-O)<3||pt<2&&bt>L[3]-250||pt<75&&(W(j)||G(j))?j.kind="Horn\xFD p\xE1s":j.kind="Diagon\xE1la"});{let j=0,K=0,lt=0;o.slice().sort((P,X)=>Math.min(P.c[0],P.c[2])-Math.min(X.c[0],X.c[2])).forEach(P=>{P.label=P.kind==="Horn\xFD p\xE1s"?"O"+ ++j:P.kind==="Doln\xFD p\xE1s"?"U"+ ++K:String(++lt)})}let Y={},J={};t.forEach(j=>{if(j.type!=="RectangularMaterialProfile")return;let K=[];for(let lt=j.hend;lt<j.next-7&&K.length<2;lt++){let P=e.getFloat64(lt,!0);P>=20&&P<=400&&Number.isInteger(P*2)&&(K.push(P),lt+=7)}K.length===2&&(Y[K[1]]=(Y[K[1]]||0)+1,J[K[0]]=(J[K[0]]||0)+1)});let st=+Object.keys(Y).sort((j,K)=>Y[K]-Y[j])[0]||45,rt=Math.min(...Object.keys(Y).map(Number)),et=rt>=20&&st>rt+5?st/rt:1,yt=Math.abs(et-Math.round(et))<.02?Math.round(et):1,U=Object.keys(J).map(Number),Q=o.length&&U.length&&o.every(j=>Math.abs(j.depth-st)<1.5)&&U.every(j=>j>st+5);if(Q){let j=+Object.keys(J).sort((K,lt)=>J[lt]-J[K])[0];o.forEach(K=>{K.sd=j}),st=j}if(g.some(j=>!j.at)){let j=[],K=P=>{let X=P.c,z=Math.hypot(X[2]-X[0],X[3]-X[1])||1;return{a:[X[0],X[1]],b:[X[2],X[3]],u:[(X[2]-X[0])/z,(X[3]-X[1])/z]}};o.forEach((P,X)=>o.forEach((z,ft)=>{if(ft<=X||P.kind!==z.kind||!/pás/.test(P.kind||""))return;let pt=K(P),Tt=K(z);if(!(Math.abs(pt.u[0]*Tt.u[1]-pt.u[1]*Tt.u[0])>.02))for(let bt of[pt.a,pt.b])for(let At of[Tt.a,Tt.b])Math.hypot(bt[0]-At[0],bt[1]-At[1])<30&&j.push({at:[(bt[0]+At[0])/2,(bt[1]+At[1])/2],a:(Math.atan2(pt.u[1],pt.u[0])*180/Math.PI%180+180)%180})})),j.sort((P,X)=>P.at[0]-X.at[0]);let lt=0;g.forEach(P=>{!P.at&&lt<j.length&&(P.at=j[lt].at,P.a=j[lt].a,P.guess=!0,lt++)})}let nt=0,tt=[];t.forEach((j,K)=>{if(j.type!=="SiteCut")return;let lt=t.slice(K+1,K+12).find(P=>P.type==="FrameOwnership");if(lt)for(let P=lt.hend;P<lt.next-2;P++){if(n[P]!==5)continue;let X=n[P+1];if(X<3||X>16||P+2+16*X>lt.next)continue;let z=[];for(let ft=0;ft<X;ft++){let pt=e.getFloat64(P+2+16*ft,!0),Tt=e.getFloat64(P+10+16*ft,!0);if(!Pe(pt)||!Pe(Tt)||Math.abs(pt)>3e4||Math.abs(Tt)>3e4){z.length=0;break}z.push([Math.round(pt*10)/10,Math.round(Tt*10)/10])}if(z.length===X){tt.push(z);break}}});let _t=t.some(j=>j.type==="BracingFrameWebPattern");return{name:r,members:o,plates:g,runner:nt,brace:_t,site:tt.length?tt:void 0,th:st,ply:yt>1&&!Q?yt:void 0,pitch:_.replace(",","."),mat:v,nMembers:y.length||o.length,box:[Math.min(...S),Math.min(...k),Math.max(...S),Math.max(...k)]}}function bv(n){let t=(a,l)=>{let u=[(a[0][0]+a[1][0])/2,(a[0][1]+a[1][1])/2],h=[(l[0][0]+l[1][0])/2,(l[0][1]+l[1][1])/2],f=[h[0]-u[0],h[1]-u[1]],c=x=>Math.sign((x[0]-u[0])*f[1]-(x[1]-u[1])*f[0]),[d,m]=c(l[0])===c(a[0])?[l[0],l[1]]:[l[1],l[0]];return[a[0],a[1],m,d]},e=(a,l,u)=>{let h=1/0;return u.forEach(f=>f.forEach((c,d)=>{let m=f[(d+1)%f.length],x=m[0]-c[0],g=m[1]-c[1],p=l[0]*g-l[1]*x;if(Math.abs(p)<1e-9)return;let _=((c[0]-a[0])*g-(c[1]-a[1])*x)/p,v=((c[0]-a[0])*l[1]-(c[1]-a[1])*l[0])/p;_>15&&v>=-1e-6&&v<=1.000001&&_<h&&(h=_)})),h},i=n.filter(a=>a.e[0]&&a.e[1]).map(a=>({id:a.id,poly:t(a.e[0],a.e[1])})),s=i.flatMap(a=>a.poly),r=s.length?s.reduce((a,l)=>a+l[0],0)/s.length:0,o=s.length?s.reduce((a,l)=>a+l[1],0)/s.length:0;for(let a=0;a<3;a++)n.forEach(l=>{if(i.some(v=>v.id===l.id))return;let u=l.e[0]||l.e[1];if(!u)return;let h=[(u[0][0]+u[1][0])/2,(u[0][1]+u[1][1])/2],f=Math.hypot(u[1][0]-u[0][0],u[1][1]-u[0][1]),c=[-(u[1][1]-u[0][1])/f,(u[1][0]-u[0][0])/f],d=i.map(v=>v.poly),m=e(h,c,d),x=e(h,[-c[0],-c[1]],d),g=null,p=1/0;if(m<1/0&&x<1/0?[g,p]=(r-h[0])*c[0]+(o-h[1])*c[1]>=0?[c,m]:[[-c[0],-c[1]],x]:m<1/0?[g,p]=[c,m]:x<1/0&&([g,p]=[[-c[0],-c[1]],x]),!g||p>3e4)return;{let v=(S,k)=>Math.hypot(S[0]-k[0],S[1]-k[1])<3,y=i.find(S=>u.every(k=>S.poly.some(R=>v(k,R))));if(y){let S=0,k=0;y.poly.forEach((O,A)=>{let D=y.poly[(A+1)%y.poly.length],W=Math.hypot(D[0]-O[0],D[1]-O[1]);W>k&&(k=W,S=A)});let R=y.poly[S],L=y.poly[(S+1)%y.poly.length],w=[(L[0]-R[0])/k,(L[1]-R[1])/k],M=Math.abs(c[0]*w[0]+c[1]*w[1]);if(M>.2&&M<.98){let O=[-w[1],w[0]];O[0]*g[0]+O[1]*g[1]<0&&(O=[-O[0],-O[1]]);let A=e(h,O,d.filter(D=>D!==y.poly));if(A<3e4){let D=T=>T[0]*O[0]+T[1]*O[1],W=D(h)+A,N=u.map(T=>[T[0]+O[0]*(W-D(T)),T[1]+O[1]*(W-D(T))]);i.push({id:l.id,poly:[u[0],u[1],N[1],N[0]],est:!0});return}}}}{let v=(l.tg||[]).find(S=>S!=null&&S!==l.id),y=v!=null?i.find(S=>S.id===v):null;if(y){let S=e(h,c,[y.poly]),k=e(h,[-c[0],-c[1]],[y.poly]);(S<3e4||k<3e4)&&([g,p]=S<=k?[c,S]:[[-c[0],-c[1]],k])}}let _=u.map(v=>[v[0]+g[0]*p,v[1]+g[1]*p]);i.push({id:l.id,poly:t(u,_),est:!0})});return i.map(a=>{let l=n.find(f=>f.id===a.id)||{},u={poly:a.poly,est:!!a.est,sup:!!l.sup,zb:l.zb,zt:l.zt},h=l.prof;if(h){let f=(l.zt||0)+h.base;if(!h.P.length)u.zt=f;else{let c=l.r||[],d=a.poly,m=[d.reduce((_,v)=>_+v[0],0)/d.length,d.reduce((_,v)=>_+v[1],0)/d.length],x=c[0],g=c[1];if(!x||!g){let _=x||g,v=0,y=0;d.forEach((D,W)=>{let N=d[(W+1)%d.length],T=Math.hypot(N[0]-D[0],N[1]-D[1]);T>y&&(y=T,v=W)});let S=[(d[(v+1)%d.length][0]-d[v][0])/y,(d[(v+1)%d.length][1]-d[v][1])/y],k=d.map(D=>(D[0]-_[0])*S[0]+(D[1]-_[1])*S[1]),R=Math.abs(Math.min(...k))>Math.abs(Math.max(...k))?-1:1,L=R<0?Math.min(...k):Math.max(...k),w=[_[0]+S[0]*L,_[1]+S[1]*L],M=(D,W,N)=>{let T=N[0]-W[0],G=N[1]-W[1],Y=T*T+G*G||1,J=Math.max(0,Math.min(1,((D[0]-W[0])*T+(D[1]-W[1])*G)/Y));return Math.hypot(D[0]-W[0]-T*J,D[1]-W[1]-G*J)},O=(l.tg||[])[x?1:0];if(O==null){let D=i.find(W=>W.id!==a.id&&W.poly.some((N,T)=>M(w,N,W.poly[(T+1)%W.poly.length])<5));D&&(O=D.id)}let A=O!=null?n.find(D=>D.id===O):null;if(A&&A.r&&A.r[0]&&A.r[1]){let D=A.r[0],W=[A.r[1][0]-D[0],A.r[1][1]-D[1]],N=S[0]*W[1]-S[1]*W[0];if(Math.abs(N)>1e-9){let T=((D[0]-_[0])*W[1]-(D[1]-_[1])*W[0])/N;Math.abs(T-L)<1e3&&(w=[_[0]+S[0]*T,_[1]+S[1]*T])}}x?g=w:(x=w,g=_)}let p=Math.hypot(g[0]-x[0],g[1]-x[1]);if(p>1){let _=[(g[0]-x[0])/p,(g[1]-x[1])/p];u.tp=h.P.map(([v,y])=>[x[0]+_[0]*v,x[1]+_[1]*v,f+y]),u.zt=Math.max(...u.tp.map(v=>v[2]))}else u.zt=f+Math.max(...h.P.map(_=>_[1]))}}return l.lay&&(u.pl=l.lay.pw>1?Math.round(l.lay.pw):0,u.ph=l.lay.ph,u.gap=l.lay.gap),u})}var Fd=(n,t)=>{let e=n[0]-t[0],i=n[1]-t[1],s=Math.hypot(e,i)||1;return[e/s,i/s]};function Mv(n){let{objs:t,dv:e}=Bd(n),i=new Map(t.map(T=>[T.id,T])),s=(T,G)=>{let Y=[];for(let J=T.hend;J<T.next-16;J++)if(n[J]===3){let st=si(e,n,J+1,2);if(st&&(Math.abs(st[0])>.5||Math.abs(st[1])>.5)&&(Y.push(st),J+=16,Y.length>=G))break}return Y},r=new Map;t.filter(T=>T.type==="Ridge").forEach(T=>{let G=s(T,2);if(G.length===2&&Math.hypot(G[1][0]-G[0][0],G[1][1]-G[0][1])>1){let Y=G.map(J=>J.map(st=>Math.round(st)).join(",")).sort().join("|");r.set(Y,G)}});let o=[...r.values()].flat(),a=o.length?[Math.min(...o.map(T=>T[0])),Math.min(...o.map(T=>T[1])),Math.max(...o.map(T=>T[0])),Math.max(...o.map(T=>T[1]))]:[-1e5,-1e5,1e5,1e5],l=T=>T[0]>=a[0]-20&&T[0]<=a[2]+20&&T[1]>=a[1]-20&&T[1]<=a[3]+20&&!(Math.abs(T[0])<5&&Math.abs(T[1])<20),u=T=>{let G=T.hend,Y=n[G+1],J=Mn.decode(n.subarray(G+2,G+2+Y));G+=2+Y;let st="";if(n[G]===2){let yt=n[G+1];st=Mn.decode(n.subarray(G+2,G+2+yt)),G+=2+yt}else G+=2;let rt=e.getInt32(G,!0),et=e.getInt32(G+4,!0);return J+(rt>1&&rt<6?String(et).padStart(rt,"0"):et)+st},h=new Map,f=new Map;t.forEach((T,G)=>{if(T.type!=="FrameProxy")return;let Y=[];for(let J=G+1;J<G+8&&J<t.length;J++)if(t[J].type==="EndJointStyle"&&Y.push(n[t[J].hend]),t[J].type==="TrussMark"){let st=u(t[J]);h.set(T.id,st),Y.length===2&&f.set(st,Y.map(rt=>rt===0));break}});let c=new Map,d=t.map((T,G)=>[T,G]).filter(([T])=>T.type==="LayoutFrameEndpoint"&&n[T.hend]===1),m=T=>n.subarray(T.hend,T.next),x=(T,G)=>{let Y=new DataView(T.buffer,T.byteOffset+G+1,16),J=[Y.getFloat64(0,!0),Y.getFloat64(8,!0)];return Pe(J[0])&&Pe(J[1])?J:null},g=T=>{if(!T||T.type!=="Point2DList")return null;let G=m(T);if(G[0]!==5||G[1]!==2||G.length<34)return null;let Y=x(G,1),J=x(G,17);return Y&&J?[Y,J]:null};d.forEach(([T,G])=>{let Y=e.getInt32(T.hend+1,!0),J=n[T.hend+5],st=i.get(Y);if(!st||st.type!=="LayoutFrame"||J>1)return;let rt=m(T),et={kind:null,P:null,C:null,host:null};rt.length>=28&&rt[6]===1&&rt[11]===3&&(et.kind="pt",et.P=x(rt,11),et.C=g(t[G+1]));let yt=t[G+1],U=yt?yt.type:"";if(U==="LayoutFrameRoofLink"){et.kind=et.kind||"roof";for(let nt=G+2;nt<G+5&&nt<t.length;nt++)if(t[nt].type==="SurfaceLinkData"){let tt=m(t[nt]);tt.length>=17&&tt[tt.length-17]===3&&(et.P=et.P||x(tt,tt.length-17)),et.C=et.C||g(t[nt+1]);break}}else if(U==="LayoutFrameSideLink"){et.kind=et.kind||"side";let nt=t[G+2];if(nt&&nt.type==="EntityNotifications"){let tt=m(nt);tt.length>=31&&tt[8]===1&&tt[14]===3?(et.host=e.getInt32(nt.hend+9,!0),et.side=tt[13],et.P=et.P||x(tt,14),et.C=et.C||g(t[G+3])):t[G+3]&&t[G+3].type==="LayoutFrame"&&(et.host=t[G+3].id,et.inline=!0)}}else if(U==="LayoutFrameEndLink"){et.kind=et.kind||"end";for(let nt=G+2;nt<G+5&&nt<t.length&&t[nt].type!=="LayoutFrameEndpoint";nt++)if(t[nt].type==="Point2DList"){et.C=et.C||g(t[nt]);break}}if(!et.P&&/Link$/.test(U)){let nt=t[G+2];if(nt&&nt.type==="EntityNotifications"){let tt=m(nt);tt.length>=25&&tt[8]===3&&(et.P=x(tt,8))}}if(et.C&&(et.P=[(et.C[0][0]+et.C[1][0])/2,(et.C[0][1]+et.C[1][1])/2]),!et.P&&!et.host){let nt=(d.find(([tt])=>tt.pos>T.pos)||[{pos:T.pos+3e3}])[0].pos;for(let tt=G+1;tt<G+7&&tt<t.length&&t[tt].pos<nt;tt++){let _t=g(t[tt]);if(_t&&l([(_t[0][0]+_t[1][0])/2,(_t[0][1]+_t[1][1])/2])){et.C=_t,et.P=[(_t[0][0]+_t[1][0])/2,(_t[0][1]+_t[1][1])/2],et.fb=!0;break}}if(!et.P){for(let tt=T.hend;tt<nt-17;tt++)if(n[tt]===3){let _t=si(e,n,tt+1,2);if(_t&&l(_t)){et.P=_t,et.fb=!0;break}}}}let Q=c.get(Y)||{id:Y,ends:[],e:[],rel:[],w:45};Q.e[J]=et,et.P&&(Q.ends[J]=et.P,Q.rel[J]=!et.fb,et.fb&&(Q.fb=!0)),c.set(Y,Q)});let p=[],_=t.map(T=>T.pos),v=new Set(["FrameEuroCodeProperties","WallPanelLayerDataCollection","CassetteProxy","FrameProxy","TrussMark"]);d.forEach(([T])=>{let G=e.getInt32(T.hend+1,!0);c.has(G)&&n[T.hend+5]===1&&p.push([T.pos,"E",G])});{let T=Vd(n,e,t,new Set(h.keys()),v);h.forEach((G,Y)=>{p.push([i.get(Y).pos,"P",G]),T.get(Y).forEach(J=>p.push([J,"P",G]))})}p.sort((T,G)=>T[0]-G[0]);{let T=t.filter(J=>J.type==="CeilingLevel"&&n[J.hend]===1).map(J=>[J.pos,e.getInt32(J.hend+1,!0)]).filter(([,J])=>c.has(J)),G=T.map(J=>J[0]),Y=p.filter(J=>J[1]==="P");Y.forEach((J,st)=>{let rt=vv(G,J[0])+1;if(rt>=T.length)return;let et=st+1<Y.length?Y[st+1][0]:1/0;if(T[rt][0]>et)return;let yt=c.get(T[rt][1]);yt&&!yt.tm&&(yt.tm=J[2],J.used=!0)})}let y=[];p.forEach(T=>{let[,G,Y]=T;if(G==="E")c.get(Y).tm||y.push(Y);else if(!T.used&&y.length){let J=c.get(y.pop());J&&!J.tm&&(J.tm=Y)}}),t.forEach((T,G)=>{if(T.type!=="InsertionPoint"||n[T.hend]!==1)return;let Y=c.get(e.getInt32(T.hend+1,!0));if(Y)for(let J=G+1;J<G+4&&J<t.length;J++){let st=t[J],rt=st.hend;if(st.type==="BracingRafterOrigin"&&st.next-rt>=21){let et=e.getFloat64(rt+5,!0),yt=e.getFloat64(rt+13,!0);Pe(et)&&Pe(yt)&&(Y.bro=[et,yt],Math.abs(yt-et)>.5&&(Y.zr=[et,yt]))}if(st.type==="LockedOriginPoint"&&n[rt]===3){let et=si(e,n,rt+1,3);if(et&&(Y.lp=et),et&&Math.abs(et[2])>.05&&(Y.zo=et),et&&n[rt+25]===3){let yt=si(e,n,rt+26,2),U=si(e,n,rt+42,2);yt&&U&&Math.hypot(U[0]-yt[0],U[1]-yt[1])>50&&(Y.lop=[yt,U])}break}}});let S=T=>{let G=Fd(T.ends[1],T.ends[0]);for(let Y of T.e)if(Y&&Y.C){let J=Math.abs((Y.C[1][0]-Y.C[0][0])*G[1]-(Y.C[1][1]-Y.C[0][1])*G[0]);if(J>39&&J<400)return Math.round(J*2)/2}return 0};c.forEach(T=>{if(T.ends[0]&&T.ends[1]){let G=S(T);G&&(T.w=G,T.wc=!0)}}),c.forEach(T=>{if(!T.lop)return;let G=Fd(T.lop[1],T.lop[0]),Y=[-G[1],G[0]],J=(yt,U)=>[(yt[0]-U[0])*Y[0]+(yt[1]-U[1])*Y[1],(yt[0]-U[0])*G[0]+(yt[1]-U[1])*G[1]],st=[0,1].filter(yt=>T.e[yt]&&T.e[yt].P&&!T.e[yt].fb&&/^(roof|pt|side)$/.test(T.e[yt].kind)).map(yt=>J(T.e[yt].P,T.lop[yt])),rt=st.length&&st.every(([yt,U])=>Math.abs(U)<.5&&Math.abs(yt)<T.w/2+.5&&Math.abs(yt-st[0][0])<.5)?st[0][0]:0,et=T.lop.map(yt=>[yt[0]+Y[0]*rt,yt[1]+Y[1]*rt]);[0,1].forEach(yt=>{let U=T.ends[yt],Q=et[yt];if(U&&Math.hypot(U[0]-Q[0],U[1]-Q[1])<.5){T.e[yt]&&(T.e[yt].fb=!1);return}T.ends[yt]=Q,T.rel[yt]=!0,T.e[yt]?(T.e[yt].C0=T.e[yt].C,T.e[yt].C=null,T.e[yt].fb=!1):T.e[yt]={kind:"lop"},T.lopfix=!0}),T.e.every(yt=>!yt||!yt.fb)&&(T.fb=!1)});let k=T=>{let G=i.get(T);if(!G)return"";let Y=Mn.decode(n.subarray(G.hend,G.hend+120)),J=/R[áa]m P[ůu]dorysu \d+/.exec(Y);return J?J[0]:""},R=[...c.values()].map(T=>({...T,name:k(T.id),sq:f.get(T.tm)})),L=new Map;t.forEach((T,G)=>{if(T.type!=="WallEndpoint"||n[T.hend]!==1)return;let Y=e.getInt32(T.hend+1,!0),J=n[T.hend+5],st=i.get(Y);if(!st||st.type!=="Wall2D"||J>1)return;let rt=L.get(Y)||{id:Y,e:[]};L.set(Y,rt),t[G+1]&&t[G+1].type==="WallSideLink"&&((rt.sl=rt.sl||[])[J]=t[G+1].id);let et=U=>{let Q=e.getFloat64(U,!0),nt=e.getFloat64(U+8,!0),tt=e.getFloat64(U+16,!0),_t=e.getFloat64(U+24,!0);Pe(Q)&&Pe(nt)&&((rt.r=rt.r||[])[J]=[Q,nt]),Pe(tt)&&tt<0&&tt>-2e4&&(rt.zb=rt.zb==null?tt:Math.min(rt.zb,tt)),Pe(_t)&&Math.abs(_t)<3e4&&(rt.zt=rt.zt==null?_t:Math.max(rt.zt,_t))};if(T.next-T.hend>=44&&n[T.hend+11]===3)et(T.hend+12);else for(let U=G+1;U<G+4&&U<t.length;U++){let Q=t[U];if(Q.type==="EntityNotifications"&&Q.next-Q.hend>=41&&n[Q.hend+8]===3){et(Q.hend+9);break}}let yt=0;for(let U=G+1;U<G+12&&U<t.length;U++){let Q=t[U].type;if(Q==="WallEndpoint"||Q==="Wall2D"||Q==="WallDescription")break;if(Q!=="Point2DList")continue;let nt=t[U].hend;if(n[nt]===5&&n[nt+1]===2){let tt=[si(e,n,nt+2,2),si(e,n,nt+18,2)],_t=tt[0]&&tt[1]?Math.hypot(tt[1][0]-tt[0][0],tt[1][1]-tt[0][1]):0;_t>20&&_t>yt+.5&&(yt=_t,rt.e[J]=tt)}}});{let T=null,G=null,Y=null,J=null,st=new Map;t.forEach(rt=>{if(rt.type==="WallDescription"){Y=J=rt.id;return}if(rt.type==="Appearance3D"||rt.type==="StandardTexture"){for(let et=rt.hend;et<rt.next-4;et++)if(n[et]===1){let yt=e.getInt32(et+1,!0),U=i.get(yt);if(U&&U.type==="WallDescription"){J==null&&(Y=yt);break}}}if((rt.type==="WallProfile"||rt.type==="EmptyWallProfile")&&n[rt.hend]===5){let et=n[rt.hend+1];if(rt.next-rt.hend!==11+16*et)return;let yt=[];for(let Q=0;Q<et;Q++){let nt=e.getFloat64(rt.hend+2+16*Q,!0),tt=e.getFloat64(rt.hend+10+16*Q,!0);if(!Pe(nt)||!Pe(tt))return;yt.push([nt,tt])}let U=e.getFloat64(rt.hend+3+16*et,!0);Pe(U)&&(T={P:yt,base:U});return}if(rt.type==="WallLayer"&&rt.next-rt.hend>=41){let et=nt=>e.getFloat64(rt.hend+nt,!0),yt=et(9),U=et(17),Q=et(33);if([yt,U,Q].every(nt=>Pe(nt)&&nt>=0&&nt<1e3)){let nt={pw:yt,ph:yt>1?U:0,gap:Q};J!=null&&!st.has(J)&&st.set(J,nt),(!G||yt>1&&!(G.pw>1))&&(G=nt)}return}if(rt.type==="WallPanelOpeningLabels"){for(let et=0;et<Math.min(12,rt.next-rt.hend-4);et++)if(n[rt.hend+et]===1){let yt=L.get(e.getInt32(rt.hend+et+1,!0));if(yt){T&&(yt.prof=T);let U=G||(Y!=null?st.get(Y):null);U&&(yt.lay=U),T=G=Y=J=null;break}}}})}{let T=new Map;t.forEach((G,Y)=>{if(G.type!=="EntityNotifications"||Y<1||t[Y-1].type!=="WallSideLink"||G.next-G.hend<19||n[G.hend+8]!==1||n[G.hend+14]!==1)return;let J=e.getInt32(G.hend+9,!0),st=e.getInt32(G.hend+15,!0);L.has(J)&&T.set(st,J)}),L.forEach(G=>{G.sl&&(G.tg=G.sl.map(Y=>Y!=null?T.get(Y):void 0))})}let w=new Set,M=new Set(L.keys());t.forEach(T=>{if(T.type==="WallLoadTransferArrow"){for(let G=T.hend;G<T.next-4;G++)if(n[G]===1){let Y=e.getInt32(G+1,!0);M.has(Y)&&w.add(Y)}}});let O=145;for(let T of t){if(T.type!=="WallLayer"&&T.type!=="WallDescription"&&T.type!=="EntityName")continue;let G=/(\d{2,3})_(\d{2,3})/.exec(Mn.decode(n.subarray(T.hend,Math.min(T.next,T.hend+80))));if(G){O=+G[2];break}}let A=bv([...L.values()].map(T=>({...T,sup:w.has(T.id)}))).map(T=>({...T,pw:O})),D=T=>t.filter(G=>G.type===T).length,W=[];t.forEach((T,G)=>{if(T.type!=="LayoutBrace")return;let Y=[],J=null;for(let st=G+1;st<G+30&&st<t.length;st++){let rt=t[st];if(rt.type==="LayoutBrace")break;if(rt.type==="EntityNotifications"&&t[st-1].type==="LinearExtrusionEndLink"&&n[rt.hend+8]===3){let et=si(e,n,rt.hend+9,3);et&&Y.push(et)}if(rt.type==="LinearExtrusionRectangularProfile"&&!J&&rt.next-rt.hend>=49){let et=e.getFloat64(rt.hend+33,!0),yt=e.getFloat64(rt.hend+41,!0),U=e.getFloat64(rt.hend,!0);et>=5&&et<=500&&yt>=5&&yt<=500&&(J=[et,yt,Pe(U)&&Math.abs(U)<=360?U:0])}}Y.length===2&&Math.hypot(Y[1][0]-Y[0][0],Y[1][1]-Y[0][1],Y[1][2]-Y[0][2])>100&&W.push({a:Y[0],b:Y[1],w:J?J[0]:30,h:J?J[1]:80,r:J?J[2]:0})});let N=[];return t.forEach((T,G)=>{if(T.type!=="Polygon2D"||G<1||t[G-1].type!=="PolyArea2D"||n[T.hend]!==5)return;let Y=n[T.hend+1];if(Y<3||T.next-T.hend<2+16*Y)return;let J=[];for(let rt=0;rt<Y;rt++){let et=e.getFloat64(T.hend+2+16*rt,!0),yt=e.getFloat64(T.hend+10+16*rt,!0);if(!Pe(et)||!Pe(yt)||Math.abs(et)>1e6||Math.abs(yt)>1e6)return;J.push([et,yt])}Math.abs(J.reduce((rt,et,yt)=>{let U=J[(yt+1)%Y];return rt+et[0]*U[1]-U[0]*et[1]},0))/2>2e5&&N.push(J)}),{edges:[...r.values()],rb:a,frames:R,walls:A,braces:W,rfaces:N,counts:{walls:D("Wall2D"),roofs:D("RoofSurfacePrimary"),wallPlates:D("WallPlate"),faceFix:D("FrameFaceFix"),topMount:D("FrameTopMount"),braces:D("LayoutBrace"),nailed:D("FrameNailed")}}}var Se={sub:(n,t)=>[n[0]-t[0],n[1]-t[1]],add:(n,t)=>[n[0]+t[0],n[1]+t[1]],mul:(n,t)=>[n[0]*t,n[1]*t],dot:(n,t)=>n[0]*t[0]+n[1]*t[1],norm:n=>{let t=Math.hypot(n[0],n[1])||1;return[n[0]/t,n[1]/t]},rot:(n,t)=>[n[0]*Math.cos(t)-n[1]*Math.sin(t),n[0]*Math.sin(t)+n[1]*Math.cos(t)]};function Jc(n,t,e,i){let s=Se.sub(i,e),r=t[0]*s[1]-t[1]*s[0];return Math.abs(r)<1e-12?null:[((e[0]-n[0])*s[1]-(e[1]-n[1])*s[0])/r,((e[0]-n[0])*t[1]-(e[1]-n[1])*t[0])/r]}function Ev(n,t){let e=Object.fromEntries(t.map(a=>[a.mark,a])),i=new Map(n.frames.map(a=>[a.id,a])),s=a=>a.wc?a.w:e[a.tm]&&e[a.tm].th||a.w||45,r=n.edges,o=(a,l,u)=>{let h=a.e&&a.e[l];if(!h||!h.host)return null;let f=i.get(h.host);if(!f||!f.ends[0]||!f.ends[1])return null;let c=Se.norm(Se.sub(f.ends[1],f.ends[0])),d=[-c[1],c[0]],m=Se.dot(Se.sub(u,f.ends[0]),d)<0?-1:1;return[Se.add(f.ends[0],Se.mul(d,m*s(f)/2)),c]};for(let a=0;a<6;a++)n.frames.forEach(l=>{let u=e[l.tm];u&&[0,1].forEach(h=>{if(l.ends[h])return;let f=1-h,c=l.e[f]&&l.e[f].C;if(!l.ends[f]||!c)return;let d=Se.norm(Se.sub(c[1],c[0])),m=Math.hypot(c[1][0]-c[0][0],c[1][1]-c[0][1]),x=m>=s(l)?Math.asin(Math.min(1,s(l)/m)):Math.PI/2,g=o(l,h,l.ends[f]),p=null;for(let _ of[x,-x,Math.PI-x,Math.PI+x]){let v=Se.rot(d,_),y;if(g){let k=Jc(l.ends[f],v,g[0],Se.add(g[0],g[1]));if(!k||k[0]<=0)continue;y=k[0]}else{if(l.e[h]&&l.e[h].host)continue;{let k=r.map(([R,L])=>Jc(l.ends[f],v,R,L)).filter(R=>R&&R[0]>1&&R[1]>=-.001&&R[1]<=1.001).map(R=>R[0]);if(!k.length)continue;y=Math.min(...k)}}let S=Math.min(Math.abs(y-u.box[2]),Math.abs(y-(u.box[2]-u.box[0])));(!p||S<p[0])&&(p=[S,Se.add(l.ends[f],Se.mul(v,y))])}p&&p[0]<300&&(l.ends[h]=p[1],l.solved=!0)})});n.frames.forEach(a=>{if(!a.ends[0]||!a.ends[1])return;let l=Se.norm(Se.sub(a.ends[1],a.ends[0])),u=[-l[1],l[0]],h=s(a)/2;a.corn=[0,1].map(f=>{if(a.e[f]&&a.e[f].C)return a.e[f].C;let c=o(a,f,a.ends[1-f]);if(!c){let x=r.filter(([g,p])=>{let _=Se.norm(Se.sub(p,g));return Math.abs((a.ends[f][0]-g[0])*_[1]-(a.ends[f][1]-g[1])*_[0])<3&&Math.abs(_[0]*l[1]-_[1]*l[0])>.05});x.length===1&&(c=[x[0][0],Se.norm(Se.sub(x[0][1],x[0][0]))])}if(!c)return null;let d=x=>{let g=Se.add(a.ends[f],Se.mul(u,x*h)),p=Jc(g,l,c[0],Se.add(c[0],c[1]));return p?Se.add(g,Se.mul(l,p[0])):null},m=[d(1),d(-1)];return m[0]&&m[1]?m:null})}),n.frames.forEach(a=>{(!a.ends[0]||!a.ends[1]||!a.tm||a.fb)&&(a.est=!0)})}async function Gd(n,t=()=>{}){let e=await xv(n),i={};e["metadata.dat"]&&Mn.decode(e["metadata.dat"]).replace(/^﻿/,"").split(/\r?\n/).forEach(h=>{let f=/^(\w+)=(.*)$/.exec(h);f&&!(f[1]in i)&&(i[f[1]]=f[2])});let s=e["_rels/.rels"]?Mn.decode(e["_rels/.rels"]):"",r={};if(e["Materials.xml"]){let h=Mn.decode(e["Materials.xml"]);for(let f of h.matchAll(/PlateGuid="([0-9a-f-]+)"[^>]*?PlateName="([^"]+)"/g))r[f[1]]=f[2]}let o=[],a=Object.keys(e).filter(h=>/^frames\/[^/]+\/\d+\.dat$/.test(h));for(let h=0;h<a.length;h++){t(`V\xE4zn\xEDk ${h+1} / ${a.length}`);let f=a[h],c=f.split("/")[1],d=e[f];qc(d)&&(d=await ra(d,"deflate"));let m=_v(d);m.plates.forEach(g=>{g.gauge=r[g.pg]||""});{let g=e[f.replace(/\.dat$/,".results.dat")];try{g&&qc(g)&&(g=await ra(g,"deflate"));let p=Od(g||null,d,m.members);m.res=p.calc?{calc:!0,m:p.members.map(_=>_.csi==null?null:{u:_.csi,seg:(_.segs||[]).map(v=>[v.c0,v.c1,v.csi])})}:{calc:!1}}catch{m.res={calc:!1,why:"V\xFDsledky v\xFDpo\u010Dtu sa nepodarilo pre\u010D\xEDta\u0165."}}}let x=new RegExp("Frame_"+c+"_Trussmark_(.*?)_Version").exec(s);m.mark=x?x[1]:m.name,m.guid=c,o.push(m)}{let h=o.flatMap(c=>c.members.filter(d=>d.kind==="Horn\xFD p\xE1s"&&d.depth>=80).map(d=>Math.round(d.depth))),f=h.sort((c,d)=>h.filter(m=>m===d).length-h.filter(m=>m===c).length)[0];f&&o.forEach(c=>c.members.forEach(d=>{d.kind==="Horn\xFD p\xE1s"&&d.depth<80&&!d.real&&(d.depth=f,d.est=!0)}))}t("P\xF4dorys\u2026");let l=e["data.dat"];qc(l)&&(l=await ra(l,"deflate"));let u=Mv(l);{let h=d=>String(d||"").replace(/(\D|^)0+(\d)/g,"$1$2"),f=new Set(o.map(d=>d.mark)),c=new Map(o.map(d=>[h(d.mark),d.mark]));u.frames.forEach(d=>{d.tm&&!f.has(d.tm)&&c.has(h(d.tm))&&(d.tm=c.get(h(d.tm)))})}Ev(u,o);{let h=Object.fromEntries(o.map(f=>[f.mark,f]));u.frames.forEach(f=>{let c=h[f.tm];if(!c||!f.ends[0]||!f.ends[1]||f.zr||c.members.length<3)return;let d=c.box[2]-c.box[0],m=Math.hypot(f.ends[1][0]-f.ends[0][0],f.ends[1][1]-f.ends[0][1]);(m>1.5*d||m<.6*d)&&(f.est=!0,f.tmBad=!0)})}return globalThis.__pmrDebug&&globalThis.__pmrDebug(u),u.frames=u.frames.filter(h=>h.ends[0]&&h.ends[1]),{meta:i,frames:o,layout:u}}function wv(n){if(!n.zo||!n.ends[0]||!n.ends[1])return{};let t=Math.hypot(n.ends[1][0]-n.ends[0][0],n.ends[1][1]-n.ends[0][1])||1,e=Math.hypot(n.zo[0]-n.ends[1][0],n.zo[1]-n.ends[1][1])<Math.hypot(n.zo[0]-n.ends[0][0],n.zo[1]-n.ends[0][1]),i=n.zo[2],s=0;if(n.zr&&Math.abs(i-n.zr[0])>1&&Math.abs(i-n.zr[1])>1&&(i=n.zr[0]),n.zr){let r=(n.zr[1]-n.zr[0])/t*(e?-1:1);s=Math.atan(r),e&&(i=n.zo[2]-r*t)}return{z:Math.round(i*1e3)/1e3,tl:s?Math.round(s*1e6)/1e6:void 0,zb:!n.zr&&n.bro&&Math.abs(n.bro[0])>.5?Math.round(n.bro[0]*1e3)/1e3:void 0}}function $d(n){let t=i=>Math.round(i*10)/10,e=i=>Math.round(i*1e3)/1e3;return{meta:Object.fromEntries(["JobNo","TextValue0","TextValue1","Fabricator","Users","DesignCode","ProgramVersionName","LastSavedUTC","defaultTreatment"].map(i=>[i,n.meta[i]||""])),v:12,frames:n.frames.map(i=>({mark:i.mark,name:i.name,pitch:i.pitch,mat:i.mat,brace:i.brace||void 0,th:i.th&&i.th!==45?i.th:void 0,ply:i.ply||void 0,box:i.box.map(t),nd:i.members.some(s=>s.real)?void 0:!0,members:i.members.map(s=>({poly:s.poly.map(r=>r.map(t)),c:s.c.map(t),depth:t(s.depth),sd:s.sd||void 0,ly:s.ly||void 0,len:Math.round(s.len),kind:s.kind,label:s.label,est:s.est||void 0})),plates:i.plates.map(s=>({type:s.type,w:t(s.w),l:t(s.l),gauge:s.gauge||"",at:s.at&&s.at.map(e),a:Math.round((s.a||0)*1e3)/1e3})),runner:i.runner||void 0,site:i.site||void 0,res:i.res?i.res.calc?{calc:!0,m:i.res.m.map(s=>s&&{u:Math.round(s.u*1e4)/1e4,seg:s.seg.map(r=>[t(r[0]),t(r[1]),Math.round(r[2]*1e4)/1e4])})}:i.res:void 0})),layout:{rfaces:(n.layout.rfaces||[]).map(i=>i.map(s=>s.map(t))),braces:(n.layout.braces||[]).map(i=>({a:i.a.map(t),b:i.b.map(t),w:i.w,h:i.h,r:i.r||void 0})),edges:n.layout.edges.map(i=>i.map(s=>s.map(t))),walls:(n.layout.walls||[]).map(i=>({poly:i.poly.map(s=>s.map(t)),est:i.est||void 0,sup:i.sup||void 0,pw:i.pw||145,zb:i.zb!=null?t(i.zb):void 0,zt:i.zt?t(i.zt):void 0,tp:i.tp?i.tp.map(s=>s.map(t)):void 0,pl:i.pl!=null?i.pl:void 0,ph:i.ph?t(i.ph):void 0,gap:i.gap?t(i.gap):void 0})),rb:n.layout.rb,counts:n.layout.counts,frames:n.layout.frames.map(i=>({name:i.name,tm:i.tm,w:i.wc?t(i.w):void 0,lp:i.lp?i.lp.map(e):void 0,ends:i.ends.map(s=>s.map(e)),corn:(i.corn||[]).map(s=>s?s.map(r=>r.map(e)):null),est:i.est||void 0,tb:i.tmBad||void 0,sq:i.sq&&i.sq.some(Boolean)?i.sq:void 0,ek:(i.e||[]).map(s=>s?s.kind:null).join("/")||void 0,...wv(i)}))}}}var oe=(n,t)=>[n[0]-t[0],n[1]-t[1]],le=(n,t)=>n[0]*t[0]+n[1]*t[1],ri=n=>{let t=Math.hypot(n[0],n[1])||1;return[n[0]/t,n[1]/t]};function Wd(n){return n[0]*(n[4]*n[8]-n[5]*n[7])-n[1]*(n[3]*n[8]-n[5]*n[6])+n[2]*(n[3]*n[7]-n[4]*n[6])}function Sv(n,t,e){let i=[n[0],n[1],n[2],t[0],t[1],t[2],e[0],e[1],e[2]],s=Wd(i);if(Math.abs(s)<1e-12)return null;let r=[n[3],t[3],e[3]],o=[];for(let a=0;a<3;a++){let l=i.slice();for(let u=0;u<3;u++)l[u*3+a]=r[u];o.push(Wd(l)/s)}return o}function Cr(n){let t=[];for(let s=0;s<n.length;s++)for(let r=s+1;r<n.length;r++)for(let o=r+1;o<n.length;o++){let a=Sv(n[s],n[r],n[o]);if(!a)continue;let l=!0;for(let u of n)if(u[0]*a[0]+u[1]*a[1]+u[2]*a[2]>u[3]+1e-4){l=!1;break}l&&!t.some(u=>Math.abs(u[0]-a[0])<.001&&Math.abs(u[1]-a[1])<.001&&Math.abs(u[2]-a[2])<.001)&&t.push(a)}let i=[];return n.forEach(s=>{let r=t.map((f,c)=>[f,c]).filter(([f])=>Math.abs(s[0]*f[0]+s[1]*f[1]+s[2]*f[2]-s[3])<.001).map(([,f])=>f);if(r.length<3)return;let o=[0,1,2].map(f=>r.reduce((c,d)=>c+t[d][f],0)/r.length),a=[s[0],s[1],s[2]],l=Math.abs(a[0])<.9?[1,0,0]:[0,1,0],u=eh(Ks(a,l)),h=Ks(a,u);r.sort((f,c)=>{let d=t[f].map((x,g)=>x-o[g]),m=t[c].map((x,g)=>x-o[g]);return Math.atan2(de(d,h),de(d,u))-Math.atan2(de(m,h),de(m,u))}),i.push({n:a,idx:r})}),{V:t,F:i}}var Ks=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],de=(n,t)=>n[0]*t[0]+n[1]*t[1]+n[2]*t[2],eh=n=>{let t=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/t,n[1]/t,n[2]/t]},Zd=n=>{let t=0;for(let e=0;e<n.length;e++){let i=n[e],s=n[(e+1)%n.length],r=n[(e+2)%n.length],o=(s[0]-i[0])*(r[1]-s[1])-(s[1]-i[1])*(r[0]-s[0]);if(Math.abs(o)<1e-6)continue;let a=Math.sign(o);if(t&&a!==t)return!1;t=a}return!0};function oi(n,t){let e=1/0,i=-1/0;for(let s of n){let r=s.poly;for(let o=0;o<r.length;o++){let a=r[o],l=r[(o+1)%r.length];for(let u of[t-25,t,t+25]){if((a[0]-u)*(l[0]-u)>0)continue;let h=Math.abs(l[0]-a[0])<1e-9?0:(u-a[0])/(l[0]-a[0]),f=a[1]+h*(l[1]-a[1]);e=Math.min(e,f,Math.abs(l[0]-a[0])<1e-9?l[1]:f),i=Math.max(i,f,Math.abs(l[0]-a[0])<1e-9?l[1]:f)}}}return e<=i?[e,i]:null}function nh(n,t){let e=0;for(let r=0;r<n.length;r++){let o=n[r],a=n[(r+1)%n.length];e+=o[0]*a[1]-a[0]*o[1]}let i=e>0?1:-1,s=[];for(let r=0;r<n.length;r++){let o=n[r],a=n[(r+1)%n.length],l=oe(a,o),u=Math.hypot(l[0],l[1]);if(u<1e-6)continue;let h=[l[1]/u*i,-l[0]/u*i];s.push([h[0],h[1],0,h[0]*o[0]+h[1]*o[1]])}return s.push([0,0,1,t],[0,0,-1,t]),s}function Qc(n,t,e,i){let s=[le(oe(n,e.P0),e.u),le(oe(n,e.P0),e.n)],r=[le(t,e.u),le(t,e.n)],o=[r[1],-r[0]],a=o[0]*s[0]+o[1]*s[1];return o[0]*i[0]*e.c+o[1]*i[1]>a&&(o=[-o[0],-o[1]],a=-a),[o[0]*e.c,-o[0]*e.s,o[1],a]}var ih=(n,t)=>{let e=t.th||45,i=Math.round((n.w||e)/e);return i>=2&&Math.abs(n.w-i*e)<3?i*e:e},Xd=(n,t)=>Math.max(1,Math.round(ih(n,t)/(t.th||45))*(t.ply||1));function Tv(n){let t=Object.fromEntries(n.frames.map(d=>[d.mark,d])),e=n.layout.edges||[],i=parseFloat(String((n.meta||{}).ProgramVersionName||"").replace(/^(\d{4})\.(\d).*/,"$1.$2"))||9999,s=n.layout.frames.map((d,m)=>{let x=t[d.tm];if(!x)return null;let g=d.tl||0,p=Math.hypot(d.ends[1][0]-d.ends[0][0],d.ends[1][1]-d.ends[0][1])>1?ri(oe(d.ends[1],d.ends[0])):[1,0],_=W=>{let N=d.corn&&d.corn[W];return N?Math.abs((N[1][0]-N[0][0])*p[0]+(N[1][1]-N[0][1])*p[1])/2:0},v=Math.hypot(d.ends[1][0]-d.ends[0][0],d.ends[1][1]-d.ends[0][1]),y=Math.cos(g),S=-(x.box[0]*y+_(0)),k=v-(x.box[2]*y-_(1)),R=(d.ek||"").split("/"),L=Math.abs(S-k)<1.5?S:x.box[0]<-.5&&v>x.box[2]*y+.5?R[0]==="roof"?S:R[1]==="roof"?k:R[0]?S:Math.min(-x.box[0]*y,k):0,w=d.lp&&(!g&&!x.brace||i>=2024)?le(oe(d.lp,d.ends[0]),p):null,M=w!=null&&Math.abs(le(oe(d.lp,d.ends[0]),[p[1],-p[0]]))<50&&w>-x.box[2]-100&&w<v+100&&Math.abs(w)>.5&&Math.abs(w-v)>.5,O=!M&&g&&!x.brace&&i>=2024&&w!=null&&Math.abs(w)<=.5&&Math.abs(le(oe(d.lp,d.ends[0]),[p[1],-p[0]]))<1,A=M?[d.ends[0][0]+w*p[0],d.ends[0][1]+w*p[1]]:O?d.ends[0].slice():[d.ends[0][0]+L*p[0],d.ends[0][1]+L*p[1]],D=d.ends[1];return{k:m,L:d,F:x,P0:A,P1:D,u:p,n:[p[1],-p[0]],len:le(oe(D,A),p),w2:ih(d,x)/2,b0:x.box[0]*Math.cos(g),b2:x.box[2]*Math.cos(g),z:(d.z||0)+(g?Math.tan(g)*le(oe(A,d.ends[0]),p):0),flat:!g&&x.brace&&(d.z||0)>900&&x.box[3]-x.box[1]<x.box[2]-x.box[0],c:Math.cos(g),s:Math.sin(g),ply:Xd(d,x),t:ih(d,x)/Xd(d,x)}}).filter(Boolean);globalThis.process&&process.env&&process.env.NOPAR||s.forEach(d=>{d.L.tl||s.forEach(m=>{if(m===d||m.L.tl||Math.abs(le(m.u,d.u))<.999)return;let x=le(oe(d.P0,m.P0),m.n),g=d.w2+m.w2;if(Math.abs(x)>g-1||Math.abs(x)<1)return;let p=le(oe(d.P0,m.P0),m.u)+d.b0*Math.sign(le(d.u,m.u)),_=le(oe(d.P0,m.P0),m.u)+d.b2*Math.sign(le(d.u,m.u));if(Math.min(Math.max(p,_),m.b2)-Math.max(Math.min(p,_),m.b0)<100)return;let v=[d.z+Math.min(0,d.F.box[1]),d.z+d.F.box[3]],y=[m.z+Math.min(0,m.F.box[1]),m.z+m.F.box[3]],S=L=>(L.L.ek||"").split("/").filter(w=>w&&w!=="end").length*100+L.F.members.length;if(d.F.members.length!==1||m.F.members.length<2||d.w2>40)return;let k=Math.sign(x),R=k*g-x;d.P0=[d.P0[0]+m.n[0]*R,d.P0[1]+m.n[1]*R],d.P1=[d.P1[0]+m.n[0]*R,d.P1[1]+m.n[1]*R]})});let r=(d,m,x)=>{let g=0,p=1,_=oe(m,d),v=0;x.forEach((y,S)=>{let k=x[(S+1)%x.length];v+=y[0]*k[1]-k[0]*y[1]});for(let y=0;y<x.length;y++){let S=x[y],k=x[(y+1)%x.length],R=oe(k,S),L=v>0?[R[1],-R[0]]:[-R[1],R[0]],w=le(L,_),M=le(L,oe(S,d));if(Math.abs(w)<1e-12){if(M<0)return 0;continue}let O=M/w;if(w<0?g=Math.max(g,O):p=Math.min(p,O),g>p)return 0}return(p-g)*Math.hypot(_[0],_[1])},o=(d,m,x,g)=>{let p=(_,v,y)=>(v[0]-_[0])*(y[1]-_[1])-(v[1]-_[1])*(y[0]-_[0]);return p(d,m,x)*p(d,m,g)<0&&p(x,g,d)*p(x,g,m)<0},a=e.flat(),l=a.length?[a.reduce((d,m)=>d+m[0],0)/a.length,a.reduce((d,m)=>d+m[1],0)/a.length]:[0,0];s.forEach(d=>{d.flat&&d.L.zb!=null&&(d.z=d.L.zb)}),s.forEach(d=>{if(!d.L.tl&&!d.flat)return;let m=d.F.box[3],x=y=>{let S=(k,R)=>[d.P0[0]+k*d.c*d.u[0]+R*y*d.n[0],d.P0[1]+k*d.c*d.u[1]+R*y*d.n[1]];return[S(d.F.box[0]+20,-5),S(d.F.box[2]-20,-5),S(d.F.box[2]-20,m+5),S(d.F.box[0]+20,m+5)]},g=-1;if(d.F.brace){let y=L=>{let w=x(L),M=0;return s.forEach(O=>{O===d||O.L.tl||O.flat||Math.abs(le(O.u,d.u))>.5||(M+=r(O.L.ends[0],O.L.ends[1],w))}),Math.round(M)},S=y(1),k=y(-1),R=[d.P0[0]+d.u[0]*d.len/2,d.P0[1]+d.u[1]*d.len/2];g=S!==k&&!d.flat?S>k?1:-1:(l[0]-R[0])*d.n[0]+(l[1]-R[1])*d.n[1]>0?1:-1}if(d.F.brace){let y=d.F.box[3]-d.F.box[1],S=(k,R,L)=>s.reduce((w,M)=>{if(M===d||L&&!M.F.brace||Math.abs(le(M.u,d.u))<.999)return w;let O=M.L.ends.filter(Boolean);if(O.length<2)return w;let A=le(oe(O[0],d.P0),d.n)*k,D=le(oe(O[0],d.P0),d.u),W=le(oe(O[1],d.P0),d.u);return w+(Math.abs(A-R)<3&&Math.max(D,W)>50&&Math.min(D,W)<d.len-50?1:0)},0);for(let[k,R]of[[y+22.5,!1],[y,!0]]){let L=S(1,k,R),w=S(-1,k,R);if(L!==w){g=L>w?1:-1;break}}}let p=[d.u[0]*d.c,d.u[1]*d.c,d.s],_=[d.n[0]*g,d.n[1]*g,0],v=[p[1]*_[2]-p[2]*_[1],p[2]*_[0]-p[0]*_[2],p[0]*_[1]-p[1]*_[0]];v[2]<0&&(v=v.map(y=>-y)),d.lie={X:p,Y:_,N:v}});let u=(d,m,x)=>{let g=le(oe(d,m.P0),m.u),p=le(oe(d,m.P0),m.n);if(!(g>m.b0+x&&g<m.b2-x&&Math.abs(p)<m.w2-x))return!1;for(let _ of[0,1]){let v=m.L.corn&&m.L.corn[_];if(!v)continue;let y=ri(oe(v[1],v[0])),S=[-y[1],y[0]],k=m.L.ends[1-_],R=Math.sign(le(oe(k,v[0]),S));if(R&&le(oe(d,v[0]),S)*R<x)return!1}return!0},h=parseFloat(String((n.meta||{}).ProgramVersionName||"").replace(/^(\d{4})\.(\d).*/,"$1.$2"))||9999,f=h<2024.3,c=d=>e.some(([m,x])=>{if(Math.hypot(x[0]-m[0],x[1]-m[1])<1)return!1;let g=ri(oe(x,m));return d.every(p=>Math.abs((p[0]-m[0])*g[1]-(p[1]-m[1])*g[0])<3)});return s.map(d=>{let m=[(d.F.box[0]+d.F.box[2])/2,0],x=[];if(d.lie)return{k:d.k,tm:d.L.tm,P0:d.P0,u:d.u,n:d.n,w2:d.w2,z:d.z,c:1,s:0,ply:d.ply,lie:d.lie,members:Av(d,kv(d,s))};let g=[0,1].map(_=>f&&!!(d.L.corn&&d.L.corn[_])&&!c(d.L.corn[_])&&Math.abs(Math.abs(le(ri(oe(d.L.corn[_][1],d.L.corn[_][0])),d.u))-Math.SQRT1_2)>.02&&Math.abs(le(ri(oe(d.L.corn[_][1],d.L.corn[_][0])),d.u))>.05);[0,1].forEach(_=>{if(g[_])return;let v=d.L.corn&&d.L.corn[_];if(v)x.push(Qc(v[0],ri(oe(v[1],v[0])),d,m));else{let y=e.filter(([S,k])=>{if(Math.hypot(k[0]-S[0],k[1]-S[1])<1)return!1;let R=ri(oe(k,S)),L=d.L.ends[_];return Math.abs((L[0]-S[0])*R[1]-(L[1]-S[1])*R[0])<3&&Math.abs(R[0]*d.u[1]-R[1]*d.u[0])>.05});if(y.length>=2&&d.F.box[1]<-1){let S=[];y.forEach(([L,w])=>{let M=ri(oe(w,L));[-1,1].forEach(O=>{let A=[d.P0[0]+O*d.w2*d.n[0],d.P0[1]+O*d.w2*d.n[1]],D=d.u[0]*M[1]-d.u[1]*M[0];Math.abs(D)<1e-9||S.push(((L[0]-A[0])*M[1]-(L[1]-A[1])*M[0])/D/d.c)})});let k=(d.F.box[0]+d.F.box[2])/2,R=S.filter(L=>_?L>k:L<k);if(R.length){let L=_?Math.max(...R.filter((M,O,A)=>!0)):0,w=_?Math.min(...R):Math.max(...R);x.push(_?[1,0,0,w]:[-1,0,0,-w]);return}}y.forEach(([S,k])=>x.push(Qc(S,ri(oe(k,S)),d,m)))}});let p=d.F.members.map(_=>{let v=_.poly.map(w=>w[0]),y=(Math.min(...v)+Math.max(...v))/2,S=[d.P0[0]+y*d.c*d.u[0],d.P0[1]+y*d.c*d.u[1]],k=[];[Math.min(...v),Math.max(...v)].forEach((w,M)=>{if(g[M])return;let O=[-1,1].map(A=>[d.P0[0]+w*d.c*d.u[0]+A*d.w2*d.n[0],d.P0[1]+w*d.c*d.u[1]+A*d.w2*d.n[1]]);s.forEach(A=>{if(A===d||A.lie||Math.abs(le(A.u,d.u))>.97||u(S,A,-1)||!O.some(Y=>u(Y,A,.5)))return;let D=le(oe(O[0],A.P0),A.u);if(D<A.b0+250||D>A.b2-250)return;let W=oi(A.F.members,D/A.c),N=oi([_],w);if(!W||!N||Math.min(W[1]+A.z,N[1]+d.z)-Math.max(W[0]+A.z,N[0]+d.z)<1)return;let T=le(oe(S,A.P0),A.n)>0?1:-1,G=[A.P0[0]+A.n[0]*T*A.w2,A.P0[1]+A.n[1]*T*A.w2];k.push(Qc(G,A.u,d,[y,0]))})}),!d.F.brace&&!/vertik|svislic/i.test(_.kind||"")&&!(_.c&&Math.abs(_.c[3]-_.c[1])<1)&&[d.F.box[0],d.F.box[2]].forEach(w=>{let M=_.poly.filter(D=>Math.abs(D[0]-w)<.6);if(M.length<2)return;let O=Math.max(...M.map(D=>D[1])),A=Math.min(...M.map(D=>D[1]));A>=-.5||O-A<=150.5||k.push([0,-1,0,-(O-100)])});let R=Zd(_.poly),L=R?x.concat(k):[];if(_.ly){let w=d.F.th||45,M=_.ly>0?d.w2+(_.ly-1)*w:-d.w2+_.ly*w,O=M+w,A=nh(_.poly,d.w2).slice(0,-2).concat([[0,0,1,O],[0,0,-1,-M]]);return[{label:_.label,kind:_.kind,ply:0,scab:_.ly,...Cr(A.concat(L)),convex:R,axis:_.c||null}]}return Array.from({length:d.ply},(w,M)=>{let O=-d.w2+M*d.t,A=O+d.t,D=nh(_.poly,d.w2).slice(0,-2).concat([[0,0,1,A],[0,0,-1,-O]]);return{label:_.label,kind:_.kind,ply:M,...Cr(D.concat(L)),convex:R,axis:_.c||null}})}).flat();return{k:d.k,tm:d.L.tm,P0:d.P0,u:d.u,n:d.n,w2:d.w2,z:d.z,c:d.c,s:d.s,ply:d.ply,members:p}})}function Av(n,t=[]){return n.F.members.flatMap(e=>Array.from({length:n.ply},(i,s)=>{let r=-n.w2+s*n.t,o=r+n.t;return{label:e.label,kind:e.kind,ply:s,...Cr(nh(e.poly,n.w2).slice(0,-2).concat([[0,0,1,o],[0,0,-1,-r]],t)),convex:Zd(e.poly),axis:e.c||null}}))}function kv(n,t){let e=u=>Ge(n,u),i=n.F.box,s=[i[0],i[2]].flatMap(u=>[i[1],i[3]].flatMap(h=>[-n.w2,n.w2].map(f=>e([u,h,f])))),r=n.lie.N,o=e([i[0],i[1],n.w2]),a=de(r,o),l=[];n.F.brace||t.forEach(u=>{if(u===n||!u.lie)return;let h=u.lie.N;if(de(r,h)>.98)return;let f=u.F.box,c=[f[0],f[2]].flatMap(N=>[f[1],f[3]].flatMap(T=>[-u.w2,u.w2].map(G=>Ge(u,[N,T,G])))),d=de(h,Ge(u,[f[0],f[1],u.w2])),m=Ks(r,h),x=de(m,m);if(x<1e-6||Math.abs(m[2])>.3*Math.sqrt(x))return;let g=Ks(m,r).map((N,T)=>0),p=[0,1,2].map(N=>(a*Ks(h,m)[N]+d*Ks(m,r)[N])/x),_=eh([m[1],-m[0],0]),v=de(_,p),y=N=>de(_,N)-v;s.reduce((N,T)=>N+y(T),0)/s.length>0&&(_=_.map(N=>-N),v=-v);let k=s.filter(N=>y(N)>1).length,R=c.filter(N=>y(N)>1).length;if(!k||R<c.length/2)return;let L=N=>de(N,m)/Math.sqrt(x),w=s.map(L),M=c.map(L);if(Math.min(Math.max(...w),Math.max(...M))-Math.max(Math.min(...w),Math.min(...M))<20||Math.min(...c.map(N=>Math.abs(y(N))))>400)return;let O=n.lie.X,A=n.lie.Y,D=n.lie.N,W=[n.P0[0],n.P0[1],n.z];l.push([de(_,O),de(_,A),de(_,D),v-de(_,W)+n.w2*de(_,D)])});{let u=n.lie.X,h=eh([u[0],u[1],0]),f=u[2]>=0?1:-1,c=f>0?i[0]:i[2],d=e([c,(i[1]+i[3])/2,n.w2]),m=e([(i[0]+i[2])/2,(i[1]+i[3])/2,n.w2]),x=null;if(t.forEach(g=>{g.lie||g===n||Math.abs(g.u[0]*h[0]+g.u[1]*h[1])<.995||[g.F.box[0],g.F.box[2]].forEach(p=>{let _=Ge(g,[p,0,0]),v=Math.abs((_[0]-d[0])*h[1]-(_[1]-d[1])*h[0]),y=(_[0]-d[0])*h[0]+(_[1]-d[1])*h[1];if(v>3e3||Math.abs(y)>1500)return;let S=-y*f;(!x||S>x.ou+1)&&(x={lat:v,T:_,S:g,x:p,ou:S})})}),x){let g=n.lie.Y,p=n.lie.N,_=[n.P0[0],n.P0[1],n.z],v=(R,L)=>[de(R,u),de(R,g),de(R,p),L-de(R,_)+n.w2*de(R,p)],y=[h[0],h[1],0],S=de(y,x.T);de(y,m)>S&&(y=y.map(R=>-R),S=-S),l.push(v(y,S));let k=[];if(x.S.F.members.forEach(R=>R.poly.forEach(L=>{Math.abs(L[0]-x.x)<1&&k.push(L[1])})),k.length>=2){let R=Math.max(...k)-Math.min(...k);R>20&&R<400&&l.push(v([0,0,-1],-(d[2]-R)))}}}if(!n.F.brace&&n.L.ends&&n.L.ends[0]&&n.L.ends[1]){let u=n.lie.X,h=n.lie.Y,f=n.lie.N,c=Math.hypot(u[0],u[1]);if(c>.2&&Math.abs(u[2])>.01){let d=[u[0]/c,u[1]/c,0],m=Math.abs(u[2])/c,x=2*n.w2,g=u[2]>0?1:-1,p=(n.L.ek||"").split("/"),_=[n.P0[0],n.P0[1],n.z],v=le(oe(n.L.ends[0],n.P0),n.u)/c,y=v+Math.hypot(n.L.ends[1][0]-n.L.ends[0][0],n.L.ends[1][1]-n.L.ends[0][1])/c,S=(i[1]+i[3])/2,k=[[0,v,v-i[0],-1],[1,y,i[2]-y,1]].map(([R,L,w,M])=>({ix:R,xe:L,sg:M,low:M*g<0,ok:p[R]==="roof"&&Math.abs(w-(M*g<0?x*m:0))<=1.5}));k.some(R=>R.low&&R.ok)&&k.forEach(({xe:R,sg:L,ok:w})=>{if(!w)return;let M=e([R,S,n.w2]),O=d.map(D=>D*L),A=de(O,M);l.push([de(O,u),de(O,h),de(O,f),A-de(O,_)+n.w2*de(O,f)])})}}return l}var Ge=(n,t)=>{if(n.mx){let{o:r,ex:o,ey:a,ez:l}=n.mx;return[0,1,2].map(u=>r[u]+t[0]*o[u]+t[1]*a[u]+t[2]*l[u])}if(n.lie){let{X:r,Y:o,N:a}=n.lie,l=t[2]-n.w2;return[0,1,2].map(u=>(u<2?n.P0[u]:n.z)+t[0]*r[u]+t[1]*o[u]+l*a[u])}let e=n.c??1,i=n.s||0,s=t[0]*e-t[1]*i;return[n.P0[0]+s*n.u[0]+t[2]*n.n[0],n.P0[1]+s*n.u[1]+t[2]*n.n[1],(n.z||0)+t[0]*i+t[1]*e]},jd=new WeakMap;function Pr(n){let t=jd.get(n);return t||(t=Tv(n),jd.set(n,t)),t}function Yd(n){n=n.slice().sort((s,r)=>s[0]-r[0]||s[1]-r[1]);let t=(s,r,o)=>(r[0]-s[0])*(o[1]-s[1])-(r[1]-s[1])*(o[0]-s[0]),e=[],i=[];for(let s of n){for(;e.length>=2&&t(e[e.length-2],e[e.length-1],s)<=0;)e.pop();e.push(s)}for(let s=n.length-1;s>=0;s--){let r=n[s];for(;i.length>=2&&t(i[i.length-2],i[i.length-1],r)<=0;)i.pop();i.push(r)}return e.slice(0,-1).concat(i.slice(0,-1))}var th=new WeakMap;function oa(n){if(th.has(n))return th.get(n);let t=Rv(n);return th.set(n,t),t}function Rv(n){let t=n.members.map(e=>Yd(e.V.map(i=>Ge(n,i).slice(0,2)))).filter(e=>e.length>=3);return{out:Yd(t.flat()),mem:n.lie?t:null}}var tb=new te("#D9E6F7"),eb=new te("#EEF3FB");var Pv=gp(Kd());var aa=.0012;function qd(n,t){let e=[];for(t.idx.forEach(i=>{let s=n.V[i];(!e.length||Math.hypot(s[0]-n.V[e[e.length-1]][0],s[1]-n.V[e[e.length-1]][1],s[2]-n.V[e[e.length-1]][2])>.01)&&e.push(i)});e.length>1&&Math.hypot(...[0,1,2].map(i=>n.V[e[0]][i]-n.V[e[e.length-1]][i]))<=.01;)e.pop();for(let i=!0;i&&e.length>3;){i=!1;for(let s=0;s<e.length;s++){let r=n.V[e[(s+e.length-1)%e.length]],o=n.V[e[s]],a=n.V[e[(s+1)%e.length]],l=[o[0]-r[0],o[1]-r[1],o[2]-r[2]],u=[a[0]-o[0],a[1]-o[1],a[2]-o[2]],h=[l[1]*u[2]-l[2]*u[1],l[2]*u[0]-l[0]*u[2],l[0]*u[1]-l[1]*u[0]];if(Math.hypot(...h)<1e-4*(Math.hypot(...l)*Math.hypot(...u)+1e-9)){e.splice(s,1),i=!0;break}}}return e}function zv(n,t,e){if(e.length===3)return[[e[0],e[1],e[2]]];let i=t.n,s=Math.abs(i[0])>Math.abs(i[1])?Math.abs(i[0])>Math.abs(i[2])?0:2:Math.abs(i[1])>Math.abs(i[2])?1:2,r=(s+1)%3,o=(s+2)%3,a=e.map(h=>new Pt(n.V[h][r],n.V[h][o])),l=wi.triangulateShape(a,[]);if(!l.length)return e.slice(1,-1).map((h,f)=>[e[0],e[f+1],e[f+2]]);let u=wi.isClockWise(a)!==i[s]<0;return l.map(h=>u?[e[h[0]],e[h[2]],e[h[1]]]:[e[h[0]],e[h[1]],e[h[2]]])}function oh(n){let t=n.attributes.position,e=n.index,i=e?e.count:t.count,s=0,r=0,o=0;for(let l=0;l<t.count;l++)s+=t.getX(l),r+=t.getY(l),o+=t.getZ(l);s/=t.count,r/=t.count,o/=t.count;let a=l=>[t.getX(l),t.getY(l),t.getZ(l)];for(let l=0;l<i;l+=3){let u=e?[e.getX(l),e.getX(l+1),e.getX(l+2)]:[l,l+1,l+2],h=a(u[0]),f=a(u[1]),c=a(u[2]),d=[f[0]-h[0],f[1]-h[1],f[2]-h[2]],m=[c[0]-h[0],c[1]-h[1],c[2]-h[2]],x=[d[1]*m[2]-d[2]*m[1],d[2]*m[0]-d[0]*m[2],d[0]*m[1]-d[1]*m[0]];if(!(x[0]*((h[0]+f[0]+c[0])/3-s)+x[1]*((h[1]+f[1]+c[1])/3-r)+x[2]*((h[2]+f[2]+c[2])/3-o)>=0))if(e)e.setX(l+1,u[2]),e.setX(l+2,u[1]);else for(let p of Object.values(n.attributes)){let _=p.itemSize;for(let v=0;v<_;v++){let y=p.array[(l+1)*_+v];p.array[(l+1)*_+v]=p.array[(l+2)*_+v],p.array[(l+2)*_+v]=y}}}return n}function la(n,t,e,i){let s=[],r=[],o=n.axis?[n.axis[2]-n.axis[0],n.axis[3]-n.axis[1]]:null,a=o&&Math.hypot(o[0],o[1])||1,l=o?[o[0]/a,o[1]/a]:[1,0],u=i*.6180339%1*1600,h=i*.414%1*400;n.F.forEach(c=>{let d=Math.abs(c.n[2])>.7,m=qd(n,c);m.length<3||zv(n,c,m).forEach(x=>x.forEach(g=>{let p=n.V[g];s.push(...e(t,p));let _=p[0]*l[0]+p[1]*l[1],v=-p[0]*l[1]+p[1]*l[0];r.push((_+u)/1e3,(d?v:p[2]*2+v)/1e3+h/1e3)}))});let f=new Ve;return f.setAttribute("position",new Re(s,3)),f.setAttribute("uv",new Re(r,2)),oh(f),f.computeVertexNormals(),f}function Jd(n,t,e){let i=new Map;n.F.forEach(o=>{let a=qd(n,o);a.length<3||a.forEach((l,u)=>{let h=a[(u+1)%a.length],f=l<h?l+"_"+h:h+"_"+l;(i.get(f)||i.set(f,{a:l,b:h,n:[]}).get(f)).n.push(o.n)})});let s=[];i.forEach(o=>{o.n.length===2&&Math.abs(o.n[0][0]*o.n[1][0]+o.n[0][1]*o.n[1][1]+o.n[0][2]*o.n[1][2])>.94||s.push(...e(t,n.V[o.a]),...e(t,n.V[o.b]))});let r=new Ve;return r.setAttribute("position",new Re(s,3)),r}function Qd(n,t,e,i){let s=new en(n.l,n.w,aa*1e3),r=s.attributes.uv;for(let a=0;a<r.count;a++)r.setXY(a,r.getX(a)*n.l/1e3,r.getY(a)*n.w/1e3);s.rotateZ((n.a||0)*Math.PI/180),s.translate(n.at[0],n.at[1],t*(e.w2+aa*500+.2));let o=s.attributes.position;for(let a=0;a<o.count;a++){let l=i(e,[o.getX(a),o.getY(a),o.getZ(a)]);o.setXYZ(a,l[0],l[1],l[2])}return oh(s),s.computeVertexNormals(),s}function tf(n,t,e,i,s){let r=new en(n.l,aa*1e3,Math.min(n.w,e.w2*2-4)),o=r.attributes.uv;for(let l=0;l<o.count;l++)o.setXY(l,o.getX(l)*n.l/1e3,o.getY(l)*n.w/1e3);r.translate(0,t*(s+aa*500+.2),0),r.rotateZ((n.a||0)*Math.PI/180),r.translate(n.at[0],n.at[1],0);let a=r.attributes.position;for(let l=0;l<a.count;l++){let u=i(e,[a.getX(l),a.getY(l),a.getZ(l)]);a.setXYZ(l,u[0],u[1],u[2])}return oh(r),r.computeVertexNormals(),r}function ef(n){let t=l=>{let u=l.poly.map(f=>f[0]),h=l.poly.map(f=>f[1]);return[Math.min(...u),Math.min(...h),Math.max(...u),Math.max(...h)]},e=n.map(t),i=n.map((l,u)=>u),s=l=>i[l]===l?l:i[l]=s(i[l]),r=e.map(l=>Math.max(l[2]-l[0],l[3]-l[1])<=1600&&Math.min(l[2]-l[0],l[3]-l[1])<=200);for(let l=0;l<n.length;l++)for(let u=l+1;u<n.length;u++){if(!r[l]||!r[u])continue;let h=e[l],f=e[u];h[0]<=f[2]+5&&f[0]<=h[2]+5&&h[1]<=f[3]+5&&f[1]<=h[3]+5&&(i[s(l)]=s(u))}let o={};n.forEach((l,u)=>(o[s(u)]=o[s(u)]||[]).push(u));let a=new Set;return n.forEach((l,u)=>{l.zt>0&&r[u]&&!l.sup&&a.add(u)}),Object.values(o).forEach(l=>{if(l.length<3||l.some(x=>n[x].sup||!r[x]))return;let u=Math.min(...l.map(x=>e[x][0])),h=Math.min(...l.map(x=>e[x][1])),f=Math.max(...l.map(x=>e[x][2])),c=Math.max(...l.map(x=>e[x][3]));if(f-u>2e3||c-h>2e3)return;let d=[(u+f)/2,(h+c)/2],m=(x,g)=>{let p=!1;for(let _=0,v=x.length-1;_<x.length;v=_++)x[_][1]>g[1]!=x[v][1]>g[1]&&g[0]<(x[v][0]-x[_][0])*(g[1]-x[_][1])/(x[v][1]-x[_][1])+x[_][0]&&(p=!p);return p};l.some(x=>m(n[x].poly,d))||l.forEach(x=>a.add(x))}),a}var ie=(n,t)=>{let e=new RegExp("\\b"+t+'="([^"]*)"').exec(n);return e?e[1]:null},ah=n=>(n||"").trim().split(/\s+/).filter(Boolean).map(t=>t.split(",").map(e=>+e*1e3)),Iv={TopChord:"Horn\xFD p\xE1s",BottomChord:"Doln\xFD p\xE1s",Vertical:"Zvislica",Web:"Diagon\xE1la"};function nf(n){let t=String(n).replace(/^﻿/,"");if(!/<Mxf\b/.test(t))throw new Error("S\xFAbor nie je MXF z Pamiru.");let e={};for(let h of t.matchAll(/<TimberSection ([^>]*)>/g))e[ie(h[1],"id")]={h:+ie(h[1],"height")*1e3,t:+ie(h[1],"thickness")*1e3,grade:ie(h[1],"grade")||""};let i={};for(let h of t.matchAll(/<PlateType ([^>]*)\/?>/g))i[ie(h[1],"id")]={gauge:ie(h[1],"gauge")||"",name:ie(h[1],"name")||"",l:+ie(h[1],"length")*1e3,w:+ie(h[1],"width")*1e3};let s={},r={};for(let h of t.matchAll(/<Frame ([^>]*)>([\s\S]*?)<\/Frame>/g)){let f=h[1],c=h[2],d=ie(f,"name"),m=[];for(let _ of c.matchAll(/<WoodMember ([^>]*)>([\s\S]*?)<\/WoodMember>/g)){let v=_[1],y=/<FrontFace>\s*<Face ([^>]*)\/>/.exec(_[2]),S=/<BackFace>\s*<Face ([^>]*)\/>/.exec(_[2]);if(!y)continue;let k=e[ie(v,"timberID")]||{h:0,t:+ie(v,"overallThickness")*1e3},R=ie(v,"orientation")==="flatwise",L=ah(ie(y[1],"polygon")),w=+ie(y[1],"z")*1e3,M=S?ah(ie(S[1],"polygon")):null,O=S?+ie(S[1],"z")*1e3:w+(R?k.h:k.t),A=[..._[2].matchAll(/<Bevel ([^>]*)\/>/g)].flatMap(D=>["upperPoint","lowerPoint"].map(W=>ie(D[1],W)).filter(Boolean).map(W=>{let N=W.split(",").map(Number);return[N[0]*1e3,N[1]*1e3,w+N[2]*1e3]}));m.push({name:ie(v,"name"),type:ie(v,"type"),X:A,kind:/^K\d/.test(ie(v,"name")||"")?"Klin":Iv[ie(v,"type")]||ie(v,"type"),flat:R,F:L,B:M,z0:w,z1:O,b:Math.round(Math.min(k.t,k.h)),h:Math.round(Math.max(k.t,k.h)),grade:k.grade,ply:+ie(v,"ply")||1})}let x=[...c.matchAll(/<Plate plateTypeID="([^"]*)" polygon="([^"]*)"[\s\S]*?<\/Plate>/g)].map(_=>({pt:i[_[1]]||{name:_[1]},P:ah(_[2])})),g={id:ie(f,"id"),name:d,family:ie(f,"family")||"",type:ie(f,"type")||"",ply:+ie(f,"ply")||1,qty:+ie(f,"quantity")||0,members:m,plates:x},p=/<Information ([^>]*)\/>/.exec(c);p&&(g.span=+ie(p[1],"indicativeSpan")*1e3,g.pitch=+ie(p[1],"indicativePitch"),g.height=+ie(p[1],"indicativeHeight")*1e3,g.weight=+ie(p[1],"indicativeWeight")),s[d]=g,r[g.id]=g}let o=h=>h.split(",").map(f=>+f*1e3),a=[...t.matchAll(/<BuildingFrame frameID="([^"]*)">\s*<Position origin="([^"]*)" xAxis="([^"]*)" yAxis="([^"]*)" zAxis="([^"]*)"/g)].map(h=>{let[f,c,d,m]=[h[2],h[3],h[4],h[5]].map(o),x=g=>g.map((p,_)=>(p-f[_])/1e3);return{name:(r[h[1]]||{}).name,o:f,ex:x(c),ey:x(d),ez:x(m)}}),l=(/<Building job="([^"]*)"/.exec(t)||[])[1]||"",u=ie(t.slice(0,600),"originator")||"";return{job:l,ver:u,frames:s,inst:a,timber:e,plateTypes:i}}var zr=(n,t,e)=>[0,1,2].map(i=>n.o[i]+t[0]*n.ex[i]+t[1]*n.ey[i]+e*n.ez[i]),ki=n=>n.F.map(t=>[t[0],t[1],n.z0]).concat((n.B||n.F).map(t=>[t[0],t[1],n.z1]),n.X||[]);var Ir=n=>+String(n).replace(/\s/g,"").replace(",","."),Dv={"HORN\xCD P\xC1S":"Horn\xFD p\xE1s","DOLN\xCD P\xC1S":"Doln\xFD p\xE1s",DIAGON\u00C1LA:"Diagon\xE1la",VERTIK\u00C1LA:"Zvislica","KONCOV\xC1 VERTIK\xC1LA":"Koncov\xE1 zvislica",KL\u00CDN:"Klin",P\u0158\u00CDLO\u017DKA:"Pr\xEDlo\u017Eka",NADSTAVEC:"Nadstavec",VZP\u011ARA:"Vzpera",V\u00DDM\u011ANA:"V\xFDmena"},is=n=>String(n||"").replace(/^\d+x/i,"").replace(/\.\d+[a-z]?$/i,""),sf=n=>{let t=String(n||"").toUpperCase().replace(/\s+/g," ").trim();return Dv[t]||(t?t.charAt(0)+t.slice(1).toLowerCase():"")},Lv=n=>n.filter(t=>t.str&&t.str.trim()).map(t=>({x:t.transform[4],y:t.transform[5],w:t.width||0,h:Math.abs(t.transform[3])||6,s:t.str.trim()}));function of(n){let t="";return n.forEach((e,i)=>{if(i){let s=n[i-1],r=e.x-(s.x+s.w);t+=r>.18*Math.min(s.h,e.h)||!s.w?" ":""}t+=e.s}),t}function lh(n,t=2.5){let e=n.slice().sort((s,r)=>r.y-s.y||s.x-r.x),i=[];return e.forEach(s=>{let r=i.find(o=>Math.abs(o.y-s.y)<=t);r?r.items.push(s):i.push({y:s.y,items:[s]})}),i.forEach(s=>{s.items.sort((r,o)=>r.x-o.x),s.x0=s.items[0].x,s.t=of(s.items)}),i.sort((s,r)=>r.y-s.y)}var rf=(n,t,e,i,s)=>of(n.filter(r=>r.x>=t&&r.x<=e&&r.y>=i&&r.y<=s).sort((r,o)=>r.x-o.x));function af(n){let t={},e=s=>(s=is(s),t[s]=t[s]||{mark:s,count:null,timber:[],plates:[],cut:[],pages:[],variants:[]}),i="";return n.forEach(({words:s,w:r},o)=>{let a=lh(s),l=a.map(f=>f.t).join(`
`);if(!i){let f=/Zakázka č\.:\s*(\S+)/.exec(l);f&&(i=f[1])}let u=/Výkaz materiálu:\s*(\S+)/.exec(l);if(u){let f=e(u[1]);f.pages.push(o+1);let c="",d="";a.forEach(m=>{let x=m.t;if(/^Řezivo$/.test(x)){c="r";return}if(/^Sklad spojovacích prostředků/.test(x)){c="p";return}if(/^(Souhrn|Sumář)/.test(x)){c="";return}if(c==="r"){let g=/^(\d+)\s*x\s*(\d+)\s+(\S+)\s+(\d+)\s+(\d+)/.exec(x);g?f.timber.push({kind:d,b:+g[1],h:+g[2],grade:g[3],len:+g[4],qty:+g[5]}):!/\d/.test(x)&&!/Rozměr|Čistá|Množství|Pozn/.test(x)&&(d=sf(x))}if(c==="p"){let g=/^(\S+)\s+(\d+)\s+(\d+)\s+(\d+)\s*x\s*(\d+)/.exec(x);g&&!/^Typ/.test(x)&&f.plates.push({gauge:g[1],qty:+g[2],name:g[3],w:+g[4],l:+g[5]})}});return}if(/POŘEZOVÉ SCHÉMA/.test(l)){let f=lh(s.filter(v=>v.h>10&&v.y<40)).flatMap(v=>v.t.split(/\s+/).map(y=>({s:y}))),c=f.find(v=>/^(\d+x)?[A-Z]{1,3}\d+[A-Z]?(\.\d+[a-z]?)?$/.test(v.s)),d=a.find(v=>v.y>780&&/^[A-Z]{1,3}\d/.test(v.t)),m=c?c.s:d?d.items[0].s:"?",x=e(m);x.pages.push(o+1);let g=lh(s.filter(v=>v.x<r*.25)),p=/^([A-ZÁČĎÉĚÍŇÓŘŠŤÚŮÝŽ][A-ZÁČĎÉĚÍŇÓŘŠŤÚŮÝŽ ]+?)\s*-\s*(\S+)$/,_=g.filter(v=>p.test(v.t)&&!/STRANA|ZAKÁZKY|SCHÉMA/.test(v.t));_.forEach((v,y)=>{let S=p.exec(v.t),k=/\/$/.test(S[2]),R=y+1<_.length?_[y+1].y:60,L=J=>J.y<=v.y+.5&&J.y>R+.5,w=J=>s.find(st=>L(st)&&J.test(st.s)&&st.x<r*.3),M=(J,st)=>{let rt=w(J);if(!rt)return null;let et=rf(s,rt.x+20,r*.56,rt.y-4,rt.y+4);return st.exec(et)||null},O=M(/^Rozměr/,/(\d+)\s*x\s*(\d+)\s*mm\s*(\S+)/),A=M(/^Celková/,/(\d+)\s*mm/),D=M(/^Středová/,/(\d+)\s*mm/),W=M(/^Ks$/,/na vrstvu:\s*(\d+)/),N=M(/^Ks$/,/celkem:\s*(\d+)/),T=s.filter(J=>L(J)&&J.s==="Ks"&&J.x<r*.3).map(J=>rf(s,J.x-1,r*.56,J.y-4,J.y+4)),G=s.filter(J=>J.y<=v.y+4&&J.y>R+.5&&J.x>r*.55&&/^\d+(,\d+)?°$/.test(J.s)).map(J=>Ir(J.s.replace("\xB0",""))),Y=g.filter(J=>J.y<v.y-2&&J.y>R&&/^(\d+ ks )?\S+ [0-9s]+-[0-9s]+$/.test(J.t)).map(J=>J.t);x.cut.push({kind:sf(S[1]),label:S[2].replace(/\/$/,""),mir:k,b:O?+O[1]:null,h:O?+O[2]:null,grade:O?O[3]:"",len:A?+A[1]:null,lenC:D?+D[1]:null,perLayer:+((T.map(J=>/na vrstvu:\s*(\d+)/.exec(J)).find(Boolean)||[])[1]||NaN)||(W?+W[1]:null),total:+((T.map(J=>/celkem:\s*(\d+)/.exec(J)).find(Boolean)||[])[1]||NaN)||(N?+N[1]:null),ang:G,nodes:Y})});return}let h=a.find(f=>/^(\S+)\s*-\s*(\d+)\s*ks(?![a-zá-ž])/.test(f.t));if(h){let f=/^(\S+)\s*-\s*(\d+)\s*ks(?![a-zá-ž])/.exec(h.t),c=e(f[1]);c.variants.includes(f[1])||(c.variants.push(f[1]),c.count=(c.count||0)+ +f[2]),c.pages.push(o+1),c.drawPage=o+1;let d=/1:(\d+)/.exec(l);d&&(c.scale=+d[1]);let m=/Hmotnost:\s*([\d,]+)\s*kg/.exec(l);m&&(c.mass=Ir(m[1]))}}),{job:i,trusses:t}}function lf(n){let t={};return n.forEach(({words:e})=>{e.forEach(i=>{let s=/^Vazník:\s*(\S+)$/.exec(i.s);if(!s)return;let r=e.filter(x=>x.x>=i.x-5&&x.x<i.x+260&&x.y<=i.y+1&&x.y>i.y-56).map(x=>x.s).join(" | "),o=x=>{let g=x.exec(r);return g?g[1]:null},a=is(s[1]),l=t[a],u=t[a]={mark:a},h=o(/Počet vaz\.:\s*(\d+)/),f=o(/Rozpětí:\s*([\d,]+)\s*m/),c=o(/Výška:\s*([\d,]+)\s*m/),d=o(/Sklon:\s*([\d.,]+)/),m=o(/Vrstev:\s*(\d+)/);h&&(u.count=+h+(l&&l.count&&l.v!==s[1]?l.count:0)),u.v=s[1],f&&(u.span=Ir(f)),c&&(u.height=Ir(c)),d&&(u.pitch=Ir(d)),m&&(u.ply=+m)})}),t}async function ch(n,t){let e=await n.getDocument({data:new Uint8Array(t),verbosity:0,isEvalSupported:!1}).promise,i=[];for(let s=1;s<=e.numPages;s++){let r=await e.getPage(s),o=r.getViewport({scale:1}),a=await r.getTextContent();i.push({w:o.width,h:o.height,words:Lv(a.items)}),r.cleanup()}try{await e.destroy()}catch{}return i}var cf=(n,t)=>[n[0]-t[0],n[1]-t[1],n[2]-t[2]],df=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],hh=(n,t)=>n[0]*t[0]+n[1]*t[1]+n[2]*t[2];function Ov(n){let t=[],e=n.length;for(let i=0;i<e;i++)for(let s=i+1;s<e;s++)for(let r=s+1;r<e;r++){let o=df(cf(n[s],n[i]),cf(n[r],n[i])),a=Math.hypot(...o);if(a<1e-6)continue;o=o.map(f=>f/a);let l=hh(o,n[i]),u=0,h=0;for(let f of n){let c=hh(o,f)-l;if(c>.05?u++:c<-.05&&h++,u&&h)break}u&&h||(u&&(o=o.map(f=>-f),l=-l),t.some(f=>Math.abs(f[0]-o[0])<1e-4&&Math.abs(f[1]-o[1])<1e-4&&Math.abs(f[2]-o[2])<1e-4&&Math.abs(f[3]-l)<.05)||t.push([o[0],o[1],o[2],l]))}return t}function Nv(n){let t=null;n.forEach((u,h)=>{let f=n[(h+1)%n.length],c=Math.hypot(f[0]-u[0],f[1]-u[1]);(!t||c>t.l)&&(t={l:c,d:[(f[0]-u[0])/(c||1),(f[1]-u[1])/(c||1)]})});let e=t.d,i=[-e[1],e[0]],s=n.map(u=>u[0]*e[0]+u[1]*e[1]),r=n.map(u=>u[0]*i[0]+u[1]*i[1]),o=Math.min(...s),a=Math.max(...s),l=(Math.min(...r)+Math.max(...r))/2;return[e[0]*o+i[0]*l,e[1]*o+i[1]*l,e[0]*a+i[0]*l,e[1]*a+i[1]*l]}function Uv(n){let t=n.P;if(!t||t.length<3)return null;let e=[t.reduce((u,h)=>u+h[0],0)/t.length,t.reduce((u,h)=>u+h[1],0)/t.length],i=null;t.forEach((u,h)=>{let f=t[(h+1)%t.length],c=Math.hypot(f[0]-u[0],f[1]-u[1]);(!i||c>i.l)&&(i={l:c,a:Math.atan2(f[1]-u[1],f[0]-u[0])})});let s=[Math.cos(i.a),Math.sin(i.a)],r=[-s[1],s[0]],o=t.map(u=>(u[0]-e[0])*s[0]+(u[1]-e[1])*s[1]),a=t.map(u=>(u[0]-e[0])*r[0]+(u[1]-e[1])*r[1]),l=n.pt||{};return{type:l.name||"",gauge:l.gauge||"",l:Math.round(Math.max(...o)-Math.min(...o)),w:Math.round(Math.max(...a)-Math.min(...a)),at:e,a:(i.a*180/Math.PI%180+180)%180}}function ff(n,t,e={}){let i=Math.min(...n.inst.flatMap(f=>(n.frames[f.name]||{members:[]}).members.flatMap(c=>ki(c).map(d=>zr(f,d,d[2])[2])))),s=Math.min(...t.flatMap(f=>f.members.flatMap(c=>c.V.map(d=>hf(f,d)[2])))),r=isFinite(i)&&isFinite(s)?i-s:0,o={},a=[];n.inst.forEach((f,c)=>{let d=n.frames[f.name];if(!d||!d.members.length)return;let m=is(f.name),x=d.members.flatMap(D=>[D.z0,D.z1]),g=Math.min(...x),p=Math.max(...x),_=(g+p)/2,v=(p-g)/2,y=df(f.ex,f.ey),S=hh(y,f.ez)<0?-1:1,k=f.ez.map(D=>D*S),R=d.name+"|"+S,L=o[R];L||(L=o[R]=d.members.map(D=>{let W=ki(D).map(T=>[T[0],T[1],S*(T[2]-_)]),N=Cr(Ov(W));return{label:String(D.name||"").replace(/\/$/,""),mir:/\/$/.test(D.name||""),kind:D.kind,ply:0,V:N.V.length>=4?N.V:W,F:N.F,convex:!0,poly:D.F,axis:Nv(D.F),mxq:{b:D.b,h:D.h,flat:D.flat,grade:D.grade,name:D.name,ply:D.ply||1}}}));let w=[f.o[0]+f.ez[0]*_,f.o[1]+f.ez[1]*_,f.o[2]+f.ez[2]*_-r],M=Math.hypot(f.ex[0],f.ex[1]),O=Math.hypot(f.ez[0],f.ez[1]),A={k:a.length,tm:m,mx:{o:w,ex:f.ex,ey:f.ey,ez:k},P0:[w[0],w[1]],z:w[2],u:M>1e-6?[f.ex[0]/M,f.ex[1]/M]:[1,0],n:O>1e-6?[k[0]/O,k[1]/O]:[0,1],c:M,s:f.ex[2],w2:v,ply:d.ply||1,members:L,plates:Fv(d,e[m]),variant:f.name};Math.abs(k[2])>.5&&(A.lie={X:f.ex,Y:f.ey,N:k}),a.push(A)});let l=f=>{let c=1/0,d=0,m=0,x=0;return f.members.forEach(g=>g.V.forEach(p=>{let _=hf(f,p);_[2]<c&&(c=_[2]),d+=_[0],m+=_[1],x++})),{z:c,x:d/(x||1),y:m/(x||1)}},u=t.map(f=>({tm:f.tm,...l(f)})),h=[];if(a.forEach(f=>{let c=l(f),d=null;u.forEach(m=>{if(m.tm!==f.tm)return;let x=Math.hypot(m.x-c.x,m.y-c.y);(!d||x<d.d)&&(d={d:x,b:m})}),d&&d.d<1500&&h.push(d.b.z-c.z)}),h.length){h.sort((c,d)=>c-d);let f=h[h.length>>1];Math.abs(f)>.5&&a.forEach(c=>{c.mx.o[2]+=f,c.z=c.mx.o[2]})}return{sol:a,dz:r}}function hf(n,t){if(n.mx){let{o:r,ex:o,ey:a,ez:l}=n.mx;return[0,1,2].map(u=>r[u]+t[0]*o[u]+t[1]*a[u]+t[2]*l[u])}if(n.lie){let{X:r,Y:o,N:a}=n.lie,l=t[2]-n.w2;return[0,1,2].map(u=>(u<2?n.P0[u]:n.z)+t[0]*r[u]+t[1]*o[u]+l*a[u])}let e=n.c??1,i=n.s||0,s=t[0]*e-t[1]*i;return[n.P0[0]+s*n.u[0]+t[2]*n.n[0],n.P0[1]+s*n.u[1]+t[2]*n.n[1],(n.z||0)+t[0]*i+t[1]*e]}var uf=new WeakMap;function Fv(n,t){let e=uf.get(n);if(e)return e;let i=t&&t.plates||[];return e=n.plates.map(s=>{let r=Uv(s);if(!r)return null;let o=s.pt||{};o.w&&o.l&&(r.w=Math.round(Math.min(o.w,o.l)),r.l=Math.round(Math.max(o.w,o.l)));let a=i.find(l=>l.gauge===r.gauge&&Math.abs(Math.min(l.w,l.l)-r.w)<3&&Math.abs(Math.max(l.w,l.l)-r.l)<3);return a&&(r.type=a.type),r}).filter(Boolean),uf.set(n,e),e}var ca=n=>Math.round(n*10)/10;function Bv(n,t){let e=n.map((a,l)=>{let u=n[(l+1)%n.length],h=Math.hypot(u[0]-a[0],u[1]-a[1]);return{l:h,d:h?[(u[0]-a[0])/h,(u[1]-a[1])/h]:[1,0]}}).sort((a,l)=>l.l-a.l),i=a=>{let l=n.map(u=>-u[0]*a[1]+u[1]*a[0]);return Math.max(...l)-Math.min(...l)},s=t?e.filter(a=>a.l>=.5*e[0].l&&Math.abs(i(a.d)-t)<1).sort((a,l)=>Math.abs(i(a.d)-t)-Math.abs(i(l.d)-t)||l.l-a.l):[],r=t&&!s.length?e.filter(a=>a.l>5&&Math.abs(i(a.d)-t)<1):[],o=(s[0]||r[0]||e[0]).d;return(o[0]<-1e-9||Math.abs(o[0])<1e-9&&o[1]<0)&&(o=[-o[0],-o[1]]),o}var pf=n=>{n=n.slice().sort((s,r)=>s[0]-r[0]||s[1]-r[1]);let t=(s,r,o)=>(r[0]-s[0])*(o[1]-s[1])-(r[1]-s[1])*(o[0]-s[0]),e=[],i=[];for(let s of n){for(;e.length>=2&&t(e[e.length-2],e[e.length-1],s)<=1e-9;)e.pop();e.push(s)}for(let s=n.length-1;s>=0;s--){let r=n[s];for(;i.length>=2&&t(i[i.length-2],i[i.length-1],r)<=1e-9;)i.pop();i.push(r)}return e.slice(0,-1).concat(i.slice(0,-1))},mf=(n,t)=>{let e=(i,s)=>Math.max(...i.map(r=>Math.min(...s.map(o=>Math.hypot(r[0]-o[0],r[1]-o[1])))));return Math.max(e(n,t),e(t,n))},Hv=(n,t)=>{let e=(i,s)=>Math.max(...i.map(r=>Math.min(...s.map(o=>Math.hypot(r[0]-o[0],r[1]-o[1],r[2]-o[2])))));return Math.max(e(n,t),e(t,n))};function uh(n,t){let e=n.V,i=e.map(v=>[v[0],v[1]]),s=pf(i),r=Bv(s,t),o=[-r[1],r[0]],a=e.map(v=>v[0]*r[0]+v[1]*r[1]),l=e.map(v=>v[0]*o[0]+v[1]*o[1]),u=e.map(v=>v[2]),h=Math.min(...a),f=Math.max(...a),c=(Math.min(...l)+Math.max(...l))/2,d=(Math.min(...u)+Math.max(...u))/2,m=Math.max(...u)-Math.min(...u)>(t||0)+1,x=-1e9,g=1e9;(n.F||[]).forEach(v=>{let y=Math.hypot(...v.n),S=Math.abs(v.n[2])/(y||1),k=!m&&S>.02&&S<.995,R=Math.hypot(v.n[0],v.n[1])||1,L=k?[v.n[0]/R,v.n[1]/R,0]:v.n,w=k?v.idx.map(W=>e[W]).reduce((W,N)=>N[0]*L[0]+N[1]*L[1]>W[0]*L[0]+W[1]*L[1]?N:W):e[v.idx[0]],M=L[0]*w[0]+L[1]*w[1]+L[2]*w[2],O=L[0]*r[0]+L[1]*r[1],A=L[0]*o[0]*c+L[1]*o[1]*c+L[2]*d;if(Math.abs(O)<1e-12)return;let D=(M-A)/O;O>0?g=Math.min(g,D):x=Math.max(x,D)});let p=[];(n.F||[]).forEach(v=>{let y=Math.hypot(...v.n),S=Math.abs(v.n[2])/(y||1);if(S>.02&&S<.995){let k=v.idx.reduce((R,L)=>R+e[L][0]*r[0]+e[L][1]*r[1],0)/v.idx.length;p.push({ang:ca(Math.asin(S)*180/Math.PI),end:k-h<(f-h)/2?0:1,P:pf(v.idx.map(R=>[e[R][0],e[R][1]]))})}});let _=[];return s.forEach((v,y)=>{let S=s[(y+1)%s.length],k=Math.hypot(S[0]-v[0],S[1]-v[1]);if(k<3)return;let R=Math.abs((S[0]-v[0])*r[0]+(S[1]-v[1])*r[1])/k,L=Math.acos(Math.min(1,R))*180/Math.PI;L>.3&&L<89.7&&_.push({ang:ca(L),end:(v[0]+S[0])/2*r[0]+(v[1]+S[1])/2*r[1]-h<(f-h)/2?0:1})}),{len:f-h,lenC:g>x?g-x:null,d:r,n:o,s0:h,s1:f,out:s,thick:Math.max(...u)-Math.min(...u),bev:p,ang:_}}function xf({pmr:n,mxf:t=null,vyr:e=null,tl:i=null}){let s=Pr(n),r=Object.fromEntries(n.frames.map(c=>[c.mark,c])),o={},a={};n.layout.frames.forEach(c=>{a[c.tm]=(a[c.tm]||0)+1});let l=s;if(t&&t.inst&&t.inst.length)try{let c=ff(t,s,r);c.sol.some(d=>r[d.tm])&&(l=c.sol.filter(d=>r[d.tm]))}catch(c){console.warn("MXF",c)}let u=l!==s;if(u){let c=x=>{let g=x.members.flatMap(p=>p.V.map(_=>Ge(x,_)));return[0,1].map(p=>g.reduce((_,v)=>_+v[p],0)/(g.length||1))},d=l.map(x=>({S:x,c:c(x)})),m=[];s.forEach(x=>{let g=c(x),p=null;d.forEach((_,v)=>{if(_.S.tm!==x.tm)return;let y=Math.hypot(_.c[0]-g[0],_.c[1]-g[1]);(!p||y<p.d)&&(p={d:y,j:v})}),p&&p.d<3e3&&m.push(d.splice(p.j,1)[0].S)}),l=m.concat(d.map(x=>x.S))}l.forEach((c,d)=>{c.k=d}),u?l.forEach(c=>{o[c.tm]=(o[c.tm]||0)+1}):Object.assign(o,a);let h=n.frames.filter(c=>o[c.mark]).map(c=>{let d=l.find(_=>_.tm===c.mark),m=e&&e.trusses[c.mark];if(u){let _=t.frames[d.variant],v=d.members.map((y,S)=>{let k=y.mxq;return{i:S,m:y,ply:0,src:y.label,label:y.label,kind:y.kind,b:k.b,h:k.h,dep:k.flat?k.b:k.h,flat:k.flat,grade:k.grade,mxB:!1,mir:y.mir}});return v.forEach(y=>{y.dim=uh(y.m,y.dep),y.ukos=y.flat?y.dim.ang.map(S=>({ang:S.ang,end:S.end,flat:!0})):y.dim.bev,y.rez=y.flat?y.dim.bev.map(S=>({ang:S.ang,end:S.end})):y.dim.ang}),{mark:c.mark,F:c,S:d,MX:_,PV:m,count:o[c.mark],count0:a[c.mark]||0,mem:v,plates:d.plates,box:c.box,lie:!!d.lie,brace:!!c.brace,span:c.box[2]-c.box[0],height:c.box[3]-c.box[1],tlc:i&&i[c.mark]?i[c.mark].count:null,fromMx:!0}}let x=t&&t.frames[c.mark];if(t&&d){let _=Object.values(t.frames).filter(v=>is(v.name)===c.mark);if(_.length>1||!x&&_.length){let v=null;_.forEach(y=>{let S=y.members.map(R=>ki(R).map(L=>[L[0],L[1]])),k=0;d.members.forEach(R=>{let L=R.V.map(w=>[w[0],w[1]]);k+=Math.min(...S.map(w=>mf(L,w)))}),(!v||k<v.t)&&(v={fr:y,t:k})}),x=v.fr}}let g=d?d.members.map((_,v)=>({i:v,m:_,ply:_.ply||0,src:_.label,kind:_.kind})):[];if(x){let _=x.members.map(v=>({q:v,P:ki(v).map(y=>[y[0],y[1]])}));g.forEach(v=>{let y=null;if(_.forEach(S=>{let k=mf(v.m.V.map(R=>[R[0],R[1]]),S.P);(!y||k<y.h)&&(y={h:k,o:S})}),y&&y.h<30){let S=y.o.q;Object.assign(v,{label:S.name,kind:S.kind,b:S.b,h:S.h,dep:S.flat?S.b:S.h,flat:S.flat,grade:S.grade,mxB:!!S.B,dev2:y.h})}})}if(g.forEach(_=>{if(!_.label){let v=c.members.find(w=>w.label===_.src);_.label=_.src;let y=v?v.depth:0,S=Math.round(y/5)*5,k=Math.abs(y-S)<1?S:y,R=0,L=(()=>{let w=_.m.V.map(M=>M[2]);return Math.max(...w)-Math.min(...w)})();_.b=Math.round(Math.min(k,L)),_.h=Math.round(Math.max(k,L)),_.dep=k,_.grade=c.mat||""}}),g.forEach(_=>{_.dim=uh(_.m,_.dep),_.flat==null&&(_.flat=_.dim.thick>(_.dep||0)+1),_.ukos=_.flat?_.dim.ang.map(v=>({ang:v.ang,end:v.end,flat:!0})):_.dim.bev,_.rez=_.flat?_.dim.bev.map(v=>({ang:v.ang,end:v.end})):_.dim.ang}),!x&&m&&m.cut.length){let _=y=>/Horn/.test(y||"")?"O":/Doln/.test(y||"")?"U":"W",v=m.cut.map(y=>({c:y,n:y.total!=null?y.total/Math.max(1,o[c.mark]):99}));g.filter(y=>!y.ply).sort((y,S)=>S.dim.len-y.dim.len).forEach(y=>{let S=Math.round(y.dim.len),k=y.dim.lenC==null?null:Math.round(y.dim.lenC),R=v.filter(w=>w.n>0&&w.c.len!=null&&Math.abs(w.c.len-S)<=1&&(!w.c.b||w.c.b===y.b&&w.c.h===y.h)&&(w.c.lenC==null||k==null||Math.abs(w.c.lenC-k)<=1)).sort((w,M)=>(_(M.c.kind)===_(y.kind))-(_(w.c.kind)===_(y.kind))||Math.abs(w.c.len-S)-Math.abs(M.c.len-S));if(!R.length)return;let L=R[0];L.n--,y.label=L.c.label,y.kind=L.c.kind,y.byPdf=!0,g.filter(w=>w.ply&&w.i!==y.i&&w.m.V===y.m.V).forEach(w=>{w.label=y.label,w.kind=y.kind})})}let p=(c.plates||[]).filter(_=>_.at).map(_=>({type:_.type,gauge:_.gauge,w:_.w,l:_.l,at:_.at,a:_.a||0}));return{mark:c.mark,F:c,S:d,MX:x,PV:m,count:o[c.mark],mem:g,plates:p,box:c.box,lie:!!(d&&d.lie),brace:!!c.brace,span:c.box[2]-c.box[0],height:c.box[3]-c.box[1],tlc:i&&i[c.mark]?i[c.mark].count:null}}).sort((c,d)=>c.mark.localeCompare(d.mark,"sk",{numeric:!0})),f={job:n.meta&&n.meta.JobNo||"",meta:n.meta||{},pmr:n,sol:l,sol0:s,useMx:u,types:h,byMark:r,mxf:t,vyr:e,tl:i};return f.chk=Vv(f),f}var gf=(n,t)=>n==null||n===t.plan||n===t.plan*(t.ply||1);function Vv(n){let t={};if(n.types.forEach(e=>{t[e.mark]={mxf:null,cut:[],plates:null,count:{plan:e.count,ply:e.S&&e.S.ply||1,pdf:e.PV?e.PV.count:null,tl:e.tlc}}}),n.mxf){let e=(n.sol0||n.sol).map(l=>({S:l,V:l.members.map(u=>u.V.map(h=>Ge(l,h)))})),i=Math.min(...n.mxf.inst.flatMap(l=>(n.mxf.frames[l.name]||{members:[]}).members.flatMap(u=>ki(u).map(h=>zr(l,h,h[2])[2])))),s=Math.min(...e.flatMap(l=>l.V.flat().map(u=>u[2]))),r=i-s,o=l=>[0,1,2].map(u=>l.reduce((h,f)=>h+f[u],0)/(l.length||1)),a=new Set;n.mxf.inst.forEach(l=>{let u=n.mxf.frames[l.name],h=is(l.name);if(!u||!t[h])return;let f=t[h].mxf=t[h].mxf||{n:0,max:0,bad:[],miss:0},c=u.members.map(g=>({q:g,V:ki(g).map(p=>zr(l,p,p[2]))})),d=o(c.flatMap(g=>g.V)),m=null;if(e.forEach((g,p)=>{if(a.has(p)||g.S.tm!==h)return;let _=o(g.V.flat()),v=Math.hypot(_[0]-d[0],_[1]-d[1],_[2]+r-d[2]);(!m||v<m.d)&&(m={o:g,k:p,d:v})}),f.n++,!m){f.miss++;return}a.add(m.k);let x=m.o.V.map(g=>g.map(p=>[p[0],p[1],p[2]+r]));c.forEach(g=>{let p=1/0;x.forEach(_=>{p=Math.min(p,Hv(g.V,_))}),f.max=Math.max(f.max,p),p>1.5&&f.bad.push({label:g.q.name,dev:ca(p),bev:!!g.q.B})})}),Object.values(t).forEach(l=>{if(l.mxf){l.mxf.max=ca(l.mxf.max);let u=new Set;l.mxf.bad=l.mxf.bad.filter(h=>{let f=h.label;return u.has(f)?!1:(u.add(f),!0)})}})}return n.types.forEach(e=>{let i=e.PV,s=t[e.mark];if(!i||!i.cut.length)return;let r=e.S&&e.S.ply||1,o={};e.mem.forEach(h=>{o[h.i]=h});let a=[];n.sol.filter(h=>h.tm===e.mark).forEach(h=>h.members.forEach((f,c)=>{let d=n.useMx?(()=>{let x=f.mxq;return{label:f.label,kind:f.kind,b:x.b,h:x.h,dep:x.flat?x.b:x.h,ukos:null,np:x.ply}})():o[c];if(!d||d.ply)return;let m=h===e.S&&!n.useMx?d.dim:uh(f,d.dep);a.push({label:d.label,kind:d.kind,b:d.b,h:d.h,dim:m,ukos:d.ukos,np:d.np})}));let l={};a.forEach(h=>{(l[h.label]=l[h.label]||[]).push(h)});let u={};i.cut.forEach(h=>{(u[h.label]=u[h.label]||[]).push(h)}),Object.entries(u).forEach(([h,f])=>{let c=l[h]||[],d=c.map(M=>Math.round(M.dim.len)),m=c.map(M=>M.dim.lenC==null?null:Math.round(M.dim.lenC)),x=f.map(M=>M.len).filter(M=>M!=null),g=(M,O)=>M.some(A=>A!=null&&Math.abs(A-O)<=1),p=c.length&&x.length&&d.every(M=>g(x,M))&&x.every(M=>g(d,M)),_=f.map(M=>M.lenC).filter(M=>M!=null),v=!_.length||c.length&&_.every(M=>g(m,M)),y=f.some(M=>M.total==null)?null:f.reduce((M,O)=>M+O.total,0),S=!c.length||y==null||(n.useMx?c.reduce((M,O)=>M+(O.np||1),0):c.length*r)===y,k=f[0],R=!c.length||!k.b||c.every(M=>M.b===k.b&&M.h===k.h),L=[...new Set(c.flatMap(M=>M.dim.ang.map(O=>O.ang).concat(M.dim.bev.map(O=>O.ang))))],w=!c.length||f.every(M=>(M.ang||[]).every(O=>L.some(A=>Math.abs(A-O)<=.25||Math.abs(90-A-O)<=.25)));s.cut.push({label:h,kind:k.kind,pdf:{len:[...new Set(x)].join("/")||null,lenC:[...new Set(_)].join("/")||null,b:k.b,h:k.h,total:y,ang:[...new Set(f.flatMap(M=>M.ang||[]))]},our:{n:c.length,len:[...new Set(d)],lenC:[...new Set(m)],b:c[0]&&c[0].b,h:c[0]&&c[0].h,bev:[...new Set(c.flatMap(M=>(M.ukos||[]).map(O=>O.ang)))],ang:L},ok:!!(p&&v&&S&&R),okL:p,okC:v,okN:S,okS:R,okA:w})}),Object.keys(l).forEach(h=>{u[h]||s.cut.push({label:h,kind:l[h][0].kind,pdf:null,our:{n:l[h].length,len:[...new Set(l[h].map(f=>Math.round(f.dim.len)))]},ok:!1,miss:"pdf"})})}),n.types.forEach(e=>{let i=e.PV;if(!i)return;let s={},r=h=>Math.round(h/5)*5,o=(h,f,c)=>`${h}|${r(Math.min(f,c))}\xD7${r(Math.max(f,c))}`,a={};n.useMx?n.sol.filter(h=>h.tm===e.mark).forEach(h=>(h.plates||[]).forEach(f=>{let c=o(f.gauge,f.w,f.l);a[c]=a[c]||f.type,s[c]=(s[c]||0)+2*(h.ply||1)})):e.plates.forEach(h=>{let f=`${h.gauge}|${h.type}`;s[f]=(s[f]||0)+2*e.count});let l={};i.plates.forEach(h=>{let f=n.useMx?o(h.gauge,h.w,h.l):`${h.gauge}|${h.name}`;n.useMx&&(a[f]=h.name),l[f]=(l[f]||0)+h.qty});let u=[...new Set([...Object.keys(s),...Object.keys(l)])].sort();t[e.mark].plates={rows:u.map(h=>({k:a[h]?h.split("|")[0]+"|"+a[h]:h,our:s[h]||0,pdf:l[h]||0})),ok:u.every(h=>(s[h]||0)===(l[h]||0))}}),n.useMx&&n.types.forEach(e=>{let i=t[e.mark];i.count.pmr=e.count0,i.pmrDiff=i.mxf&&i.mxf.max>1.5||e.count0!==e.count?{n:e.count0,max:i.mxf?i.mxf.max:null,bad:i.mxf?i.mxf.bad:[]}:null,i.mxf0=i.mxf,i.mxf=null}),Object.values(t).forEach(e=>{e.ok=(!e.mxf||e.mxf.max<=1.5)&&e.cut.every(i=>i.ok)&&(!e.plates||e.plates.ok)&&gf(e.count.pdf,e.count)&&gf(e.count.tl,e.count)}),t}var ha=[{k:"sp",n:"Zavetrenie spodn\xE9ho p\xE1su",col:3108816,css:"#2F6FD0"},{k:"dg",n:"Zavetrenie diagon\xE1l",col:13646380,css:"#D03A2C"},{k:"pd",n:"Pozd\u013A\u017Ene zavetrenie diagon\xE1l",col:14715422,css:"#E08A1E"},{k:"hp",n:"Pozd\u013A\u017Ene zavetrenie horn\xE9ho p\xE1su",col:4102730,css:"#3E9A4A"}],fh=(n,t)=>[n[0]-t[0],n[1]-t[1],n[2]-t[2]],Gv=(n,t)=>n[0]*t[0]+n[1]*t[1],dh=n=>{let t=Math.hypot(...n)||1;return n.map(e=>e/t)},yf=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]];function $v(n,t){let e=[],i=t.a,s=t.b,r=fh(s,i);return n.sol.forEach(o=>{if(o.lie||Math.abs(o.s||0)>1e-6)return;let a=n.byMark[o.tm];if(!a||a.brace)return;let l=r[0]*o.n[0]+r[1]*o.n[1];if(Math.abs(l)<1e-6)return;let u=((o.P0[0]-i[0])*o.n[0]+(o.P0[1]-i[1])*o.n[1])/l;if(u<-.02||u>1.02)return;let h=[i[0]+r[0]*u,i[1]+r[1]*u,i[2]+r[2]*u],f=Gv(fh(h,[o.P0[0],o.P0[1],0]),o.u)/(o.c||1);if(f<a.box[0]-30||f>a.box[2]+30)return;let c=oi(a.members,f);if(!c)return;let d=h[2]-(o.z||0);e.push({lo:c[0],hi:c[1],y:d})}),e}function qs(n,t){let e=$v(n,t),i=Math.abs(t.b[2]-t.a[2])<50,s=e.length&&e.every(o=>o.hi-o.y<160),r=e.length&&e.filter(o=>o.y-o.lo<260).length>=e.length/2;return s?"hp":i?r||!e.length?"sp":"pd":"dg"}function ua(n,t){let e=dh(fh(n.b,n.a)),i=[-e[2]*e[0],-e[2]*e[1],1-e[2]*e[2]];Math.hypot(...i)<1e-6&&(i=[1,0,0]),i=dh(i);let s=yf(e,i),r=(n.r||0)*Math.PI/180;t==="sp"&&(r=Math.PI/2);let o=dh(i.map((l,u)=>Math.cos(r)*l-Math.sin(r)*s[u])),a=yf(e,o);return{X:e,H:o,T:a,h:Math.max(n.w,n.h),t:Math.min(n.w,n.h)}}var Yt=(n,t,e,i,s,r={})=>Object.assign({id:n,sk:t,hu:e,g:i,k:s},r),Wv=(n,t)=>Yt("THT"+n+"-"+t,`THT \xD8${n},0-${t}`,`T\xE1ny\xE9rfej\u0171 facsavar \xD8${n},0-${t}`,"sp","tht",{d:n,l:t}),vf=[Yt("KONVEX4-40","Konvex \xD84,0-40","Bord\xE1sszeg \xD84,0-40","sp","klin",{d:4,l:40}),...[[6,80],[6,100],[6,120],[6,180],[8,80],[8,100],[8,120],[8,140],[8,160],[8,180],[8,200],[8,240],[8,260],[8,280],[8,300],[8,320],[8,360],[8,400]].map(([n,t])=>Wv(n,t)),Yt("VGZ7-180","VGZ \xD87,0-180","VGZ \xD87,0-180","sp","tht",{d:7,l:180}),Yt("KOTVA10-180","Kotva M10-180","Alapcsavar M10-180","sp","kotva",{d:10,l:180}),Yt("KOTVA12-180","Kotva M12-180","Alapcsavar M12-180","sp","kotva",{d:12,l:180}),Yt("KOTVA12-180CH","Kotva M12-180 chemick\xE1","Alapcsavar M12-180 k\xE9miai","sp","kotva",{d:12,l:180}),Yt("KOTVA12-280","Kotva M12-280","Alapcsavar M12-280","sp","kotva",{d:12,l:280}),Yt("KOTVA10-120","Kotva M10-120","Alapcsavar M10-120","sp","kotva",{d:10,l:120}),Yt("KOTVA10-120CHS","Kotva M10-120 chem. so sitkom","Alapcsavar M10-120 k\xE9miai kos\xE1rral","sp","kotva",{d:10,l:120}),Yt("KOTVA10-120CH","Kotva M10-120 chemick\xE1","Alapcsavar M10-120 k\xE9miai","sp","kotva",{d:10,l:120}),Yt("KOTVA16-125","Kotva M16-125","Alapcsavar M16-125","sp","kotva",{d:16,l:125}),Yt("KOTVA16-200","Kotva M16-200","Alapcsavar M16-200","sp","kotva",{d:16,l:200}),Yt("TYC12-1M","Z\xE1vitov\xE1 ty\u010D M12-1m","Menetes sz\xE1r M12 dl.1 m","sp","tyc",{d:12,l:1e3}),Yt("HMOZ12","Mosadzn\xE1 rozpern\xE1 kotva M12","S\xE1rgar\xE9z d\xFCbel M12","sp","hmoz",{d:12,l:50}),Yt("CHEM","Chemick\xE9 lepidlo","Vegyi r\xF6gz\xEDt\xE9s","sp","chem"),Yt("MSKR12","Metrick\xE1 skrutka M12","Metrikus csavar M12","sp","skr",{d:12,l:120}),Yt("MSKR12-80","Metrick\xE1 skrutka M12-80","Metrikus csavar M12-80","sp","skr",{d:12,l:80}),Yt("MSKR12-120","Metrick\xE1 skrutka M12-120","Metrikus csavar M12-120","sp","skr",{d:12,l:120}),Yt("MSKR10-120","Metrick\xE1 skrutka M10-120","Metrikus csavar M10-120","sp","skr",{d:10,l:120}),Yt("MSKR10-160","Metrick\xE1 skrutka M10-160","Metrikus csavar M10-160","sp","skr",{d:10,l:160}),Yt("MSKR10-180","Metrick\xE1 skrutka M10-180","Metrikus csavar M10-180","sp","skr",{d:10,l:180}),Yt("RAMHM12","R\xE1mov\xE1 hmo\u017Edienka M12 so \u0161es\u0165hrannou hlavou","Keretd\xFCbel M12 hatlapfej\u0171","sp","hmoz",{d:12,l:120}),Yt("UHOL05-21","Mal\xFD uho\u013En\xEDk 05_21","Sarok\xF6sszek\xF6t\u0151 (kicsi)","kov","uhol",{a:70,b:70,w:55,t:2}),Yt("UHOL05-22","Stredn\xFD uho\u013En\xEDk 05_22","Sarok\xF6sszek\xF6t\u0151 (k\xF6zepes)","kov","uhol",{a:90,b:90,w:65,t:2.5}),Yt("UHOL05-23","Ve\u013Ek\xFD uho\u013En\xEDk 05_23","Sarok\xF6sszek\xF6t\u0151 (nagy)","kov","uhol",{a:105,b:105,w:90,t:3}),Yt("SPOJKA05-31","Krokvov\xE1 spojka 05_31","Szarufa csatlakoz\xF3 05_31","kov","spojka",{a:170,b:35,w:35,t:2}),Yt("PAS40","Zavetrovac\xED p\xE1s 40mm dl.0,3m","Merev\xEDt\u0151 szalag 40mm hossz-0,3m","kov","pas",{w:40,l:300,t:2}),Yt("STRM50-135","Strme\u0148 50x135","Gerendapapucs 50x135","kov","strm",{w:50,h:135,t:2}),Yt("STRM60-120","Strme\u0148 60x120","Gerendapapucs 60x120","kov","strm",{w:60,h:120,t:2}),Yt("STRM100-135","Strme\u0148 100x135","Gerendapapucs 100x135","kov","strm",{w:100,h:135,t:2}),Yt("STRMV140-140","Strme\u0148 vonkaj\u0161\xED 140x140","K\xFCls\u0151 gerendapapucs 140x140","kov","strm",{w:140,h:140,t:2.5}),Yt("STRML140-140","Strme\u0148 \u013Eav\xFD 140x140","Balos gerendapapucs 140x140","kov","strm",{w:140,h:140,t:2.5}),Yt("STRMP140-140","Strme\u0148 prav\xFD 140x140","Jobbos gerendapapucs 140x140","kov","strm",{w:140,h:140,t:2.5}),Yt("STRMV-MAX","Strme\u0148 vonkaj\u0161\xED najv\xE4\u010D\u0161\xED","Gerendapapucs - legnagyobb k\xFCls\u0151","kov","strm",{w:160,h:200,t:3}),Yt("STRMI-MAX","Strme\u0148 vn\xFAtorn\xFD najv\xE4\u010D\u0161\xED","Gerendapapucs - legnagyobb bels\u0151","kov","strm",{w:160,h:200,t:3}),Yt("STRMI140-200","Strme\u0148 vn\xFAtorn\xFD 140x200","Bels\u0151 gerendapapucs 140x200","kov","strm",{w:140,h:200,t:2.5}),Yt("STRML140-200","Strme\u0148 \u013Eav\xFD 140x200","Balos gerendapapucs 140x200","kov","strm",{w:140,h:200,t:2.5}),Yt("STRMP140-200","Strme\u0148 prav\xFD 140x200","Jobbos gerendapapucs 140x200","kov","strm",{w:140,h:200,t:2.5}),Yt("PLAT100-8","Oce\u013Eov\xE1 plat\u0148a 100\xD7100\xD78","Ac\xE9llemez 100\xD7100\xD78","kov","plat",{w:100,h:100,t:8}),Yt("PLAT120-10","Oce\u013Eov\xE1 plat\u0148a 120\xD7120\xD710","Ac\xE9llemez 120\xD7120\xD710","kov","plat",{w:120,h:120,t:10}),Yt("PLAT140-10","Oce\u013Eov\xE1 plat\u0148a 140\xD7140\xD710","Ac\xE9llemez 140\xD7140\xD710","kov","plat",{w:140,h:140,t:10}),Yt("PATKA","P\xE4tka st\u013Apa","Oszloptalp","kov","patka",{w:140,h:150,t:4}),Yt("ZAVES350","Atyp. z\xE1ves 350mm","Atipikus gerendapapucs 350mm","kov","strm",{w:50,h:350,t:3}),Yt("ZAVES350M","Atyp. z\xE1ves modifikovan\xFD 350mm","Atipikus gerendapapucs m\xF3dos\xEDtott 350mm","kov","strm",{w:50,h:350,t:3}),Yt("BKP135","Uholn\xEDk BKP 135mm","Sz\xF6gvas BKP 135mm","kov","uhol",{a:135,b:135,w:60,t:3}),...[8,10,12,14,16,18,20,22,24,27,30].flatMap(n=>[Yt("MAT"+n,"Matica M"+n,"Hatlap\xFA anya M"+n,"dop","mat",{d:n}),Yt("PODV"+n,"Ve\u013Ek\xE1 podlo\u017Eka M"+n,"Nagy al\xE1t\xE9t M"+n,"dop","pod",{d:n,w:n*3.7}),Yt("PODM"+n,"Mal\xE1 podlo\u017Eka M"+n,"Kis al\xE1t\xE9t M"+n,"dop","pod",{d:n,w:n*2.1})])],fa=[["A","Kotvenie"],["B","THT skrutky"],["C","Zavetrovac\xED p\xE1s"],["D","Uho\u013En\xEDky"],["E","Krokvov\xE1 spojka"],["F","Zavetrovac\xED v\xE4zn\xEDk"],["G","\u010Ciapka"],["H","Detail"],["I","V\xFDnimo\u010Dn\xE9"]],pa={ul:"v\xE4zn\xEDk na pom\xFArnici",vv:"v\xE4zn\xEDk na v\xE4zn\xEDku",zv:"zavetrenie na v\xE4zn\xEDku","*":"kdeko\u013Evek"},Qt=(n,t,e,i)=>({id:n,g:n[0],kd:t,it:e.map(([s,r])=>({pr:s,n:r})),sk:i||""}),ph=[Qt("A01","ul",[["KOTVA12-180",1],["PODV12",1]],"kotva pom\xFArnice"),Qt("A02","ul",[["TYC12-1M",1],["PODV12",1],["MAT12",1],["HMOZ12",1]],"z\xE1vitov\xE1 ty\u010D + rozpern\xE1 kotva"),Qt("A03","ul",[["TYC12-1M",1],["PODV12",1],["MAT12",1],["CHEM",1]],"z\xE1vitov\xE1 ty\u010D + chemick\xE1 kotva"),Qt("B01","ul",[["THT6-100",2]],"THT do pom\xFArnice"),Qt("B02","ul",[["THT8-120",2]],"THT do pom\xFArnice"),Qt("B03","ul",[["THT6-100",4]],"THT do pom\xFArnice"),Qt("B04","ul",[["THT6-120",2]],"THT do pom\xFArnice"),Qt("C01","ul",[["KONVEX4-40",16],["PAS40",2]],"zavetrovac\xED p\xE1s obojstranne"),Qt("C02","ul",[["KONVEX4-40",8],["PAS40",1]],"zavetrovac\xED p\xE1s jednostranne"),Qt("D01","ul",[["KONVEX4-40",16],["UHOL05-21",2]],"2 uho\u013En\xEDky"),Qt("D02","vv",[["KONVEX4-40",16],["UHOL05-21",2]],"2 uho\u013En\xEDky"),Qt("D03","ul",[["KONVEX4-40",32],["UHOL05-21",4]],"4 uho\u013En\xEDky"),Qt("D04","ul",[["KONVEX4-40",8],["UHOL05-21",1]],"1 uho\u013En\xEDk"),Qt("D05","vv",[["KONVEX4-40",8],["UHOL05-21",1]],"1 uho\u013En\xEDk"),Qt("D06","vv",[["KONVEX4-40",16],["UHOL05-21",2]],"2 uho\u013En\xEDky"),Qt("E01","ul",[["KONVEX4-40",8],["SPOJKA05-31",1]],"krokvov\xE1 spojka"),Qt("E02","ul",[["KONVEX4-40",16],["SPOJKA05-31",2]],"2 krokvov\xE9 spojky"),Qt("F01","zv",[["THT6-120",7]],"zavetrovac\xED v\xE4zn\xEDk bez OSB"),Qt("F02","zv",[["THT6-120",7]],"zavetrovac\xED v\xE4zn\xEDk bez OSB"),Qt("F03","zv",[["THT6-120",7]],"zavetrovac\xED v\xE4zn\xEDk bez OSB"),Qt("F04","zv",[["THT6-180",7]],"zavetrovac\xED v\xE4zn\xEDk s OSB"),Qt("F05","zv",[["THT6-180",7]],"zavetrovac\xED v\xE4zn\xEDk s OSB"),Qt("F06","zv",[["THT6-180",7]],"zavetrovac\xED v\xE4zn\xEDk s OSB"),Qt("F07","zv",[["THT6-120",1]],"zavetrenie \u2013 1 THT"),Qt("F08","zv",[["THT6-180",1]],"zavetrenie \u2013 1 THT cez OSB"),Qt("G01","vv",[["THT8-160",2]],"\u010Diapka"),Qt("G02","vv",[["THT8-120",2]],"\u010Diapka"),Qt("G03","vv",[["KONVEX4-40",8],["UHOL05-21",1]],"\u010Diapka s uho\u013En\xEDkom"),Qt("H01","*",[["KONVEX4-40",2],["STRMV140-140",1]],"strme\u0148 140\xD7140"),Qt("H02","*",[["KONVEX4-40",2],["STRM50-135",1]],"strme\u0148 50\xD7135"),Qt("H03","*",[["KOTVA10-120",4],["PODM10",8],["PATKA",2]],"p\xE4tky st\u013Apa"),Qt("H04","*",[["THT8-100",1]],"THT"),Qt("H05","*",[["THT8-400",2]],"dlh\xE9 THT"),Qt("H06","*",[["KOTVA10-120CHS",2],["PODV10",2],["STRMV140-140",1]],"strme\u0148 na chemick\xFDch kotv\xE1ch"),Qt("H07","*",[["KOTVA10-120CHS",2],["PODV10",2],["STRMV-MAX",1]],"ve\u013Ek\xFD strme\u0148 na kotv\xE1ch"),Qt("H08","*",[["STRMI-MAX",1]],"vn\xFAtorn\xFD strme\u0148"),Qt("I01","*",[["THT8-100",1]],""),Qt("I02","*",[["THT8-260",1]],""),Qt("I08","*",[["KOTVA12-180",1],["PODV12",1]],""),Qt("I09","*",[["MSKR10-120",4],["STRM50-135",1],["PODV10",4],["MAT10",4]],"strme\u0148 na skrutk\xE1ch")],mh={A:"#7B3FA0",B:"#1F5FA8",C:"#2E7D4F",D:"#C62828",E:"#B8860B",F:"#00838F",G:"#6D4C41",H:"#D84315",I:"#455A64"};function gh(n,t,e,i,s){s=s||mh[n]||"#333";let r=a=>`stroke="${s}" stroke-width="${a||1.2}" fill="none" vector-effect="non-scaling-stroke"`,o=a=>a.toFixed(1);switch(n){case"A":return`<rect x="${o(t-i)}" y="${o(e-i)}" width="${o(2*i)}" height="${o(2*i)}" ${r()}/><line x1="${o(t-i)}" y1="${o(e-i)}" x2="${o(t+i)}" y2="${o(e+i)}" ${r()}/><line x1="${o(t-i)}" y1="${o(e+i)}" x2="${o(t+i)}" y2="${o(e-i)}" ${r()}/>`;case"B":return`<line x1="${o(t-i)}" y1="${o(e-i)}" x2="${o(t+i)}" y2="${o(e+i)}" ${r(1.6)}/><line x1="${o(t-i)}" y1="${o(e+i)}" x2="${o(t+i)}" y2="${o(e-i)}" ${r(1.6)}/>`;case"C":return`<polygon points="${o(t)},${o(e-i)} ${o(t+i)},${o(e+i*.8)} ${o(t-i)},${o(e+i*.8)}" ${r()}/>`;case"D":return`<path d="M${o(t-i)} ${o(e-i)}V${o(e+i)}H${o(t+i)}" ${r(1.6)}/>`;case"E":return`<polygon points="${o(t)},${o(e-i)} ${o(t+i)},${o(e)} ${o(t)},${o(e+i)} ${o(t-i)},${o(e)}" ${r()}/>`;case"F":return`<circle cx="${o(t)}" cy="${o(e)}" r="${o(i)}" ${r()}/><line x1="${o(t-i)}" y1="${o(e)}" x2="${o(t+i)}" y2="${o(e)}" ${r()}/>`;case"G":return`<path d="M${o(t-i)} ${o(e+i*.6)}L${o(t)} ${o(e-i)}L${o(t+i)} ${o(e+i*.6)}" ${r(1.6)}/>`;case"H":return`<polygon points="${[0,1,2,3,4].map(a=>{let l=-Math.PI/2+a*4*Math.PI/5;return o(t+i*Math.cos(l))+","+o(e+i*Math.sin(l))}).join(" ")}" ${r()}/>`;default:return`<circle cx="${o(t)}" cy="${o(e)}" r="${o(i)}" ${r()}/><circle cx="${o(t)}" cy="${o(e)}" r="${o(i*.4)}" fill="${s}"/>`}}var da=n=>JSON.parse(JSON.stringify(n)),Js=()=>{let n=Wr();return n.spj||(n.spj={pr:{},ty:{}}),n.spj.pr=n.spj.pr||{},n.spj.ty=n.spj.ty||{},n.spj};function Vn(){let n=(Wr()||{}).spj||{},t={},e={};return vf.forEach(i=>{t[i.id]=da(i)}),ph.forEach(i=>{e[i.id]=da(i)}),Object.entries(n.pr||{}).forEach(([i,s])=>{s===null?delete t[i]:t[i]=Object.assign(t[i]||{id:i},s,{own:!0})}),Object.entries(n.ty||{}).forEach(([i,s])=>{s===null?delete e[i]:e[i]=Object.assign(e[i]||{id:i,g:i[0]||"I",kd:"*",it:[],sk:""},s,{own:!0})}),{pr:t,ty:e}}var Qs=n=>Object.values(n.ty).sort((t,e)=>t.id.localeCompare(e.id,"sk",{numeric:!0})),xh=()=>Object.assign({},((Wr()||{}).spj||{}).rules||{});function _f(n){let t=Js();t.rules=Object.assign({},n),Di()}function yh(n){let t=Js(),e=da(n);delete e.own,t.ty[n.id]=e,Di()}function bf(n){let t=Js();ph.some(e=>e.id===n)?t.ty[n]=null:delete t.ty[n],Di()}function Mf(n){let t=Js(),e=da(n);delete e.own,t.pr[n.id]=e,Di()}function Ef(n){let t=Js();vf.some(e=>e.id===n)?t.pr[n]=null:delete t.pr[n],Di()}function wf(n){let t=Js();delete t.ty[n],Di()}var Sf=n=>ph.some(t=>t.id===n),vh=[["tht","THT skrutka"],["klin","klinec / konvex"],["skr","metrick\xE1 skrutka"],["kotva","kotva"],["tyc","z\xE1vitov\xE1 ty\u010D"],["hmoz","hmo\u017Edinka / rozpern\xE1 kotva"],["chem","chemick\xE9 lepidlo"],["mat","matica"],["pod","podlo\u017Eka"],["plat","oce\u013Eov\xE1 plat\u0148a"],["uhol","uho\u013En\xEDk"],["spojka","krokvov\xE1 spojka"],["pas","p\xE1s"],["strm","strme\u0148 / z\xE1ves"],["patka","p\xE4tka st\u013Apa"],["ine","in\xE9"]],ma=[["sp","Spojovac\xED materi\xE1l"],["kov","Kovanie"],["dop","Doplnky"]];var Ri=(n,t)=>[n[0]-t[0],n[1]-t[1],(n[2]||0)-(t[2]||0)],ai=(n,t)=>n[0]*t[0]+n[1]*t[1],Xv=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],Tf=n=>{let t=Math.hypot(...n)||1;return n.map(e=>e/t)};function ga(n){return(n.pmr.layout.walls||[]).map((t,e)=>{if(!t.poly||t.poly.length<4)return null;let i=t.pl!=null||t.gap!=null;if(!(i?t.pl>1&&!t.tp&&(t.ph||0)>0:t.sup))return null;let s=t.poly,r=[(s[0][0]+s[1][0])/2,(s[0][1]+s[1][1])/2],o=[(s[3][0]+s[2][0])/2,(s[3][1]+s[2][1])/2];return{i:e,A:r,B:o,hw:(i?t.pl:t.pw||145)/2,top:(t.zt||0)-(i&&t.gap||0),ph:i?t.ph:45}}).filter(Boolean)}var Af=(n,t)=>{let e=n.members.filter(s=>/Doln/.test(s.kind||"")),i=e.length?oi(e,t):null;return i?i[1]-i[0]:120},_h=new WeakMap,kf=new WeakMap;function jv(n,t){if(!n.mx)return t;let e=kf.get(n);if(e)return e;let i=n.members.flatMap(s=>s.poly||[]);return e={members:n.members,box:i.length?[Math.min(...i.map(s=>s[0])),Math.min(...i.map(s=>s[1])),Math.max(...i.map(s=>s[0])),Math.max(...i.map(s=>s[1]))]:t.box,brace:t.brace},kf.set(n,e),e}function xa(n){if(_h.has(n))return _h.get(n);let t=[],e=ga(n),i=n.sol.map((o,a)=>({S:o,k:a,F:n.byMark[o.tm]&&jv(o,n.byMark[o.tm])})).filter(o=>o.F&&!o.S.lie&&Math.abs(o.S.s||0)<1e-6&&Math.hypot(o.S.u[0],o.S.u[1])>.5),s=(o,a)=>{let l=[0,0,1],u=Tf(Xv(l,o));return{at:a,X:o,Y:u,Z:l}};i.forEach(({S:o,k:a,F:l})=>{if(l.brace||l.members.length<2)return;let u=o.c||1;e.forEach(h=>{let f=Ri(h.B,h.A),c=Math.hypot(f[0],f[1]);if(c<1)return;let d=[f[0]/c,f[1]/c],m=o.u[0]*d[1]-o.u[1]*d[0];if(Math.abs(m)<.05)return;let x=Ri(h.A,o.P0),g=(x[0]*d[1]-x[1]*d[0])/m,p=(x[0]*o.u[1]-x[1]*o.u[0])/m;if(p<-h.hw||p>c+h.hw)return;let _=g/u;if(_<l.box[0]-40||_>l.box[2]+40)return;let v=oi(l.members,Math.min(l.box[2]-1,Math.max(l.box[0]+1,_)));if(!v||Math.abs(o.z+v[0]-h.top)>120)return;let y=[o.P0[0]+o.u[0]*g,o.P0[1]+o.u[1]*g,h.top],S=s([o.u[0],o.u[1],0],y),k=_-l.box[0]<600||l.box[2]-_<600,R=o.w2;if(o.mx){let{o:L,ex:w,ey:M,ez:O}=o.mx,A=[];if(o.members.forEach(D=>D.V.forEach(W=>{let N=[0,1,2].map(G=>L[G]+W[0]*w[G]+W[1]*M[G]+W[2]*O[G]),T=Ri(N,y);Math.abs(ai(T,S.X))<h.hw+30&&T[2]<400&&A.push(ai(T,S.Y))})),A.length){let D=Math.min(...A),W=Math.max(...A);R=(W-D)/2;let N=(D+W)/2;Math.abs(N)>.5&&(y[0]+=S.Y[0]*N,y[1]+=S.Y[1]*N)}}t.push(Object.assign(S,{key:`ul:${a}:${h.i}`,kd:"ul",k:a,tm:o.tm,w2:R,hB:Af(l,_),hw:h.hw,he:Math.abs(ai(o.u,d))<.3?"k":"s",end:k}))})});let r={};return t.filter(o=>o.kd==="ul").forEach(o=>{let a=o.key.split(":")[2];(r[a]=r[a]||[]).push(o)}),Object.values(r).forEach(o=>{let a=e.find(c=>c.i===+o[0].key.split(":")[2]);if(!a)return;let l=Ri(a.B,a.A),u=Math.hypot(l[0],l[1])||1,h=[l[0]/u,l[1]/u],f=o.map(c=>({c,s:ai(Ri(c.at,a.A),h)})).sort((c,d)=>c.s-d.s);f.forEach((c,d)=>{let m=f[d+1],x=f[d-1],g=ai(c.c.Y,h)>=0?1:-1,p=m&&m.s-c.s>2*(c.c.w2||22)+60?(m.s-c.s)/2:x&&c.s-x.s>2*(c.c.w2||22)+60?-(c.s-x.s)/2:null;p!=null&&Math.abs(p)>900&&(p=Math.sign(p)*500),p!=null&&(c.c.mid=Math.round(p*g))})}),i.forEach(({S:o,k:a,F:l})=>{let u=o.c||1;[0,1].forEach(h=>{let f=h?l.box[2]:l.box[0],c=[o.P0[0]+o.u[0]*f*u,o.P0[1]+o.u[1]*f*u];i.forEach(d=>{if(d.k===a||Math.abs(ai(d.S.u,o.u))>.97)return;let m=d.S,x=Ri(c,m.P0),g=ai(x,m.n),p=ai(x,m.u)/(m.c||1);if(Math.abs(g)>m.w2+40||p<d.F.box[0]-20||p>d.F.box[2]+20)return;let _=oi(l.members,h?f-30:f+30);if(!_)return;let v=[c[0],c[1],o.z+_[0]],y=h?[o.u[0],o.u[1],0]:[-o.u[0],-o.u[1],0];t.push(Object.assign(s(y,v),{key:`vv:${a}:${h}:${d.k}`,kd:"vv",k:a,tm:o.tm,host:d.S.tm,w2:o.w2,hB:Af(l,h?f-30:f+30),hw:m.w2,end:!0}))})})}),(n.pmr.layout.braces||[]).forEach((o,a)=>{let l=Ri(o.b,o.a),u=qs(n,o);i.forEach(({S:h,k:f,F:c})=>{if(c.brace)return;let d=l[0]*h.n[0]+l[1]*h.n[1];if(Math.abs(d)<1e-6)return;let m=((h.P0[0]-o.a[0])*h.n[0]+(h.P0[1]-o.a[1])*h.n[1])/d;if(m<-.01||m>1.01)return;let x=[o.a[0]+l[0]*m,o.a[1]+l[1]*m,o.a[2]+l[2]*m],g=ai(Ri(x,h.P0),h.u)/(h.c||1);g<c.box[0]-30||g>c.box[2]+30||t.push(Object.assign(s([h.u[0],h.u[1],0],x),{key:`zv:${a}:${f}`,kd:"zv",k:f,tm:h.tm,bk:u,w2:h.w2,hB:Math.min(o.w,o.h),hw:Math.max(o.w,o.h)/2,bd:Tf(l)}))})}),_h.set(n,t),t}var ss=n=>n.kd==="ul"?`ul|${n.tm}|${n.end?"e":"m"}|${n.he}`:n.kd==="vv"?`vv|${n.tm}|${n.host}`:`zv|${n.tm}|${n.bk}`,Dr={polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4},Lr={zinc:()=>new Ce(Object.assign({color:12831697,metalness:.65,roughness:.35},Dr)),steel:()=>new Ce(Object.assign({color:7305343,metalness:.6,roughness:.4},Dr)),nail:()=>new Ce(Object.assign({color:10134441,metalness:.5,roughness:.45},Dr)),hl:()=>new Ce(Object.assign({color:15233804,metalness:.3,roughness:.45,emissive:4200448},Dr)),bad:()=>new Ce(Object.assign({color:12986408,metalness:.2,roughness:.5},Dr))};function Rf(n,t){let e={},i={};(n.list||[]).forEach(l=>{if(l.pr){l.sub||(i[l.pr]=(i[l.pr]||0)+1,(l.acc||[]).forEach(u=>{i[u.pr]=(i[u.pr]||0)+(u.n||1)}));return}e[l.t]=(e[l.t]||0)+(l.n||1)});let s=Object.entries(e).map(([l,u])=>({t:l,n:u,ty:t.ty[l]})).sort((l,u)=>l.t.localeCompare(u.t,"sk",{numeric:!0})),r={};s.forEach(l=>(l.ty?l.ty.it:[]).forEach(u=>{let h=t.pr[u.pr];h&&(r[u.pr]=r[u.pr]||{p:h,n:0},r[u.pr].n+=u.n*l.n)})),Object.entries(i).forEach(([l,u])=>{let h=t.pr[l];h&&(r[l]=r[l]||{p:h,n:0},r[l].n+=u)});let o=Object.values(r).sort((l,u)=>l.p.g.localeCompare(u.p.g)||l.p.sk.localeCompare(u.p.sk,"sk",{numeric:!0})),a=o.filter(l=>/konvex/i.test(l.p.sk)).reduce((l,u)=>l+u.n,0);return{mont:s,loose:Object.entries(i).map(([l,u])=>({p:t.pr[l],id:l,n:u})).filter(l=>l.p),rows:o,plyn:a?Math.ceil(a/1250):0,konv:a}}function Cf(n,t,e,i){if(i&&i.holes&&Math.abs((i.a||t)-t)<.5)return i.holes.map(l=>l.slice());let s=[],r=n>=80?13:11,o=Math.round(t*.6);s.push([0,o,r]);let a=n>=60?[n/2-9,n/2-21]:[n/2-8];for(let l=14;l<=t-8;l+=12)a.forEach(u=>[-1,1].forEach(h=>{let f=h*u;Math.hypot(f,l-o)>r/2+6&&s.push([f,l,5])}));return s}var Yv=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],ya=n=>{let t=Math.hypot(...n)||1;return n.map(e=>e/t)},bh=(n,t)=>n[0]*t[0]+n[1]*t[1]+n[2]*t[2],Pf=new Set(["pod","mat","plat","chem"]),va=new Set(["tht","skr","klin","kotva","tyc","hmoz"]);function Mh(n,t={},e=null){let i=[],s=n.k,r=n.d||6,o=n.l||100,a=(f,c,d,m=12)=>{let x=new Er(f,f,Math.max(.3,d-c),m);return x.rotateX(Math.PI/2),x.translate(0,0,(c+d)/2),x},l=(f,c,d,m,x,g)=>{let p=new en(Math.max(.3,c-f),Math.max(.3,m-d),Math.max(.3,g-x));return p.translate((f+c)/2,(d+m)/2,(x+g)/2),p},u=0,h=(t.acc||[]).map(f=>({a:f,p:e&&e.pr[f.pr]})).filter(f=>f.p);if(va.has(s))if(h.forEach(({a:f,p:c})=>{for(let d=0;d<Math.max(1,Math.min(4,f.n||1));d++)if(c.k==="plat"){let m=c.w||100,x=c.h||m,g=c.t||8;i.push({g:l(-m/2,m/2,-x/2,x/2,u-g,u),m:"steel"}),u-=g}else if(c.k==="pod"){let m=Math.max(2,(c.d||r)*.25);i.push({g:a((c.w||r*3)/2,u-m,u,18),m:"zinc"}),u-=m}else if(c.k==="mat"){let m=(c.d||r)*.8;i.push({g:a((c.d||r)*.92,u-m,u,6),m:"steel"}),u-=m}}),s==="tht")i.push({g:a(r/2,0,o-1),m:"steel"}),i.push({g:a(r*.35,o-1,o,6),m:"steel"}),i.push({g:a(r*1.25,u-2.2,u,18),m:"steel"});else if(s==="klin")i.push({g:a(r/2,0,o),m:"steel"}),i.push({g:a(r*1.15,u-1.2,u,12),m:"steel"});else if(s==="skr")i.push({g:a(r/2,u,o),m:"steel"}),i.push({g:a(r*.95,u-r*.65,u,6),m:"steel"});else{let f=s==="tyc"?Math.min(o,400):o,c=s==="hmoz"?0:r*.6;i.push({g:a(r/2,u-c,f),m:"steel"}),s==="kotva"&&!h.some(d=>d.p.k==="mat")&&i.push({g:a(r*.92,u-r*.8,u,6),m:"steel"})}else if(s==="uhol"||s==="spojka"){let f=n.a||70,c=n.b||70,d=n.w||55,m=n.t||2;i.push({g:l(-d/2,d/2,0,f,-m,0),m:"zinc"}),i.push({g:l(-d/2,d/2,0,m,-c,0),m:"zinc"});let x=t.kl!=null?t.kl:4,g=e&&Object.values(e.pr).find(p=>p.k==="klin")||{d:4,l:40};if(x>0){let p=Cf(d,f,15,s==="uhol"&&Math.abs(f-70)<1?{a:70,holes:[[-15,64,5],[15,64,5],[-20,46,5],[20,46,5],[-10,37.5,5],[10,37.5,5],[-20,28,5],[20,28,5],[-20,10,5],[20,10,5]]}:null).filter(v=>v[2]<=6),_=(v,y)=>v.slice().sort((S,k)=>S[1]-k[1]).filter((S,k,R)=>k%Math.max(1,Math.floor(R.length/y))===0).slice(0,y);_(p,x).forEach(([v,y])=>{i.push({g:a(g.d/2,0,g.l,8).translate(v,y,0),m:"nail"}),i.push({g:a(g.d*1.1,-m-1,-m,8).translate(v,y,0),m:"nail"})}),_(p,x).forEach(([v,y])=>{let S=a(g.d/2,0,g.l,8);S.rotateX(Math.PI/2),S.translate(v,-.01,-Math.min(c-6,y)),i.push({g:S,m:"nail"})})}}else if(s==="pas"){let f=n.w||40,c=n.t||2;i.push({g:l(-f/2,f/2,0,t.len||o,-c,0),m:"zinc"})}else if(s==="strm"){let f=n.w||50,c=n.h||135,d=n.t||2;i.push({g:l(-f/2-d,-f/2,0,c,-60,0),m:"zinc"}),i.push({g:l(f/2,f/2+d,0,c,-60,0),m:"zinc"}),i.push({g:l(-f/2-d,f/2+d,-d,0,-60,0),m:"zinc"})}else if(s==="patka"){let f=n.w||140,c=n.t||4;i.push({g:l(-f/2,f/2,-f/2,f/2,-c,0),m:"steel"}),i.push({g:a(10,0,n.h||150,12),m:"steel"})}else if(s==="plat"){let f=n.w||100,c=n.h||f,d=n.t||8;i.push({g:l(-f/2,f/2,-c/2,c/2,-d,0),m:"steel"})}else i.push({g:l(-5,5,-5,5,-5,0),m:"zinc"});return i}function Eh(n,t,e,i){e=ya(e),i=ya(i);let s=Yv(i,e),r=new re().makeBasis(new it(...s),new it(...i),new it(...e));r.setPosition(t[0],t[1],t[2]);let o=new re().makeScale(.001,.001,.001).multiply(r);return n.forEach(a=>a.g.applyMatrix4(o)),n}var zf=(n,t,e)=>n==="h+"?t.hw||0:n==="h-"?-(t.hw||0):n==="w+"?t.w2||22.5:n==="w-"?-(t.w2||22.5):n==="b"?t.hB||120:n==="m"?t.mid!=null?t.mid:(t.w2||22.5)+150:0;function wh(n,t){let e=[0,1,2].map(s=>zf((n.rf||[])[s],t,s)+(n.p[s]||0)),i=s=>[0,1,2].map(r=>t.at[r]*(s===e?1:0)+t.X[r]*s[0]+t.Y[r]*s[1]+t.Z[r]*s[2]);return{P:[0,1,2].map(s=>t.at[s]+t.X[s]*e[0]+t.Y[s]*e[1]+t.Z[s]*e[2]),D:i(n.d),R:i(n.r),p:e}}function If(n,t,e,i,s){let r=[n[0]-i.at[0],n[1]-i.at[1],n[2]-i.at[2]],o=f=>[bh(f,i.X),bh(f,i.Y),bh(f,i.Z)],a=o(r),l=[0,0,0];i.hw&&Math.abs(Math.abs(a[0])-i.hw)<4&&(l[0]=a[0]>0?"h+":"h-"),Math.abs(Math.abs(a[1])-(i.w2||22.5))<4&&(l[1]=a[1]>0?"w+":"w-"),i.mid!=null&&Math.abs(a[1]-i.mid)<4&&(l[1]="m"),i.hB&&Math.abs(a[2]-i.hB)<4&&(l[2]="b");let u=a.map((f,c)=>Math.round((f-zf(l[c],i,c))*10)/10),h=f=>f.map(c=>Math.round(c*1e5)/1e5);return Object.assign({p:u,rf:l.some(Boolean)?l:void 0,d:h(ya(o(t))),r:h(ya(o(e)))},s||{})}function Zv(n,t,e){let i=(n.it||[]).map(c=>({q:c,p:t.pr[c.pr]})).filter(c=>c.p),s=[],r=i.filter(c=>va.has(c.p.k)&&!(c.p.k==="klin"&&c.q.n>4)),o=i.filter(c=>c.p.k==="uhol"||c.p.k==="spojka"),a=i.filter(c=>c.p.k==="pod"||c.p.k==="mat"||c.p.k==="plat"),l=r.filter(c=>["kotva","tyc","skr"].includes(c.p.k)).reduce((c,d)=>c+d.q.n,0)||1,u=i.filter(c=>c.p.k==="klin"&&c.q.n>4).reduce((c,d)=>c+d.q.n,0),h=o.reduce((c,d)=>c+d.q.n,0);r.forEach(({q:c,p:d})=>{let m=Math.min(40,c.n),x=["kotva","tyc","skr"].includes(d.k)?a.map(g=>({pr:g.q.pr,n:Math.max(1,Math.round(g.q.n/l))})):void 0;for(let g=0;g<m;g++){if(e==="ul"&&["kotva","tyc","hmoz"].includes(d.k)){s.push({pr:c.pr,p:[(g-(m-1)/2)*60,0,0],rf:[0,"m",0],d:[0,0,-1],r:[1,0,0],acc:x});continue}let p=Math.max(25,(d.d||6)*5),_=m>2?Math.ceil(m/2):m,v=m>2?Math.floor(g/2):g,y=(v-(_-1)/2)*p,S=m>2?g%2?-10:10:0;e==="zv"?s.push({pr:c.pr,p:[y,0,0],rf:[0,"w-",0],d:[0,1,0],r:[0,0,1],acc:x,zvb:1}):e==="vv"?s.push({pr:c.pr,p:[0,S,40+y*0],rf:["h+",0,0],d:[-1,0,0],r:[0,0,1],acc:x}):s.push({pr:c.pr,p:[y,S,0],rf:[0,0,"b"],d:[0,0,-1],r:[1,0,0],acc:x})}});let f=0;return o.forEach(({q:c,p:d})=>{for(let m=0;m<c.n;m++){let x=f++%2?-1:1,g=Math.floor(m/2),p=d.w||55,_=(g-(Math.ceil(c.n/2)-1)/2)*(p+30)+(x<0?10:0),v=h?Math.round(u/h/2):4;e==="vv"?s.push({pr:c.pr,p:[0,0,20],rf:[0,x>0?"w+":"w-",0],d:[0,-x,0],r:[-1,0,0],kl:v}):s.push({pr:c.pr,p:[_,0,0],rf:[0,x>0?"w+":"w-",0],d:[0,-x,0],r:[0,0,1],kl:v})}}),i.filter(c=>c.p.k==="pas").forEach(({q:c,p:d})=>{for(let m=0;m<c.n;m++){let x=m%2?-1:1,g=Math.floor(m/2)*60,p=x>0?"w+":"w-",_=120,v=Math.max(40,(d.l||300)-_);s.push({pr:c.pr,p:[g,0,0],rf:[0,p,"b"],d:[0,-x,0],r:[0,0,-1],len:_}),s.push({pr:c.pr,p:[g,0,0],rf:[0,p,0],d:[0,0,-1],r:[0,x,0],len:v,sub:1})}}),i.filter(c=>c.p.k==="strm").forEach(({q:c})=>{for(let d=0;d<c.n;d++)s.push({pr:c.pr,p:[0,0,0],d:[1,0,0],r:[0,0,1]})}),i.filter(c=>c.p.k==="patka").forEach(({q:c})=>{for(let d=0;d<c.n;d++)s.push({pr:c.pr,p:[d*200,0,0],d:[0,0,-1],r:[1,0,0]})}),s}var Sh=(n,t,e)=>n.pc&&n.pc.length?n.pc:Zv(n,t,e||n.kd);function _a(n,t,e){let i=[];return Sh(n,e,t.kd).forEach(s=>{let r=e.pr[s.pr];if(!r)return;let{P:o,D:a,R:l}=wh(s,t);s.zvb&&t.kd==="zv"&&(o=[o[0]-t.Y[0]*(t.hB||30),o[1]-t.Y[1]*(t.hB||30),o[2]-t.Y[2]*(t.hB||30)]),i.push(...Eh(Mh(r,s,e),o,a,l))}),i}var Ht=n=>String(n??"").replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Ci=(n,t=0)=>n==null||!isFinite(n)?"\u2013":(Math.round(n*10**t)/10**t).toLocaleString("sk-SK",{minimumFractionDigits:t,maximumFractionDigits:t}),ct={zk:"",SP:{v:1,list:[]},on:!1,T:null,P:null,sel:null,msel:[],tab:"ty",flt:"",err:"",xray:!1},ba=0,Ch=null;function Ff(n){Ch=n}var Rh=n=>"lnsvz_bk_"+n,Kv=n=>{try{return JSON.parse(localStorage.getItem(Rh(n))||"null")}catch{return null}},Df=(n,t)=>{try{t?localStorage.setItem(Rh(n),JSON.stringify(t)):localStorage.removeItem(Rh(n))}catch{}};async function Bf(n){Object.assign(ct,{zk:n,SP:{v:1,list:[]},sel:null,msel:[],err:"",rev:0,ok:!1,auto:!1}),zi.length=nr.length=0,Pi=null;try{let t=await Ch({op:"sp_load",zk:n});t&&t.data&&Array.isArray(t.data.list)&&(ct.SP=t.data),ct.rev=t.rev||0,ct.ok=!0;let e=Kv(n);e&&e.rev===ct.rev&&Array.isArray(e.SP&&e.SP.list)&&JSON.stringify(e.SP)!==JSON.stringify(ct.SP)&&(ct.SP=e.SP,tr("Obnoven\xE9 neulo\u017Een\xE9 zmeny z tohto zariadenia"),li()),Pi=JSON.stringify(ct.SP.list||[])}catch(t){ct.err="Spoje sa nepodarilo na\u010D\xEDta\u0165: "+t.message+" \u2013 \xFApravy sa neulo\u017Eia, k\xFDm sa na\u010D\xEDtanie nepodar\xED."}}var Lf=0,Th=!1,Pi=null,zi=[],nr=[];function qv(){let n=JSON.stringify(ct.SP.list||[]);Pi!=null&&Pi!==n&&(zi.push(Pi),zi.length>80&&zi.shift(),nr.length=0),Pi=n}function Hf(){if(!zi.length)return!1;nr.push(JSON.stringify(ct.SP.list));let n=zi.pop();return ct.SP.list=JSON.parse(n),Pi=n,ct.sel=null,ct.msel=[],Ph(),!0}function Vf(){if(!nr.length)return!1;zi.push(JSON.stringify(ct.SP.list));let n=nr.pop();return ct.SP.list=JSON.parse(n),Pi=n,ct.sel=null,ct.msel=[],Ph(),!0}var Jv=()=>({u:zi.length,r:nr.length});function tr(n,t){ct.st=n,ct.stBad=!!t;try{window.dispatchEvent(new CustomEvent("lnsvz-status",{detail:{t:n,bad:!!t}}))}catch{}}function li(){qv(),Ph()}function Ph(){if(!ct.ok){tr("Spoje sa nena\u010D\xEDtali \u2013 zmena sa neulo\u017E\xED",!0);return}Df(ct.zk,{rev:ct.rev,SP:ct.SP,t:Date.now()}),tr("Uklad\xE1m\u2026"),clearTimeout(ba),ba=setTimeout(async function n(){if(Th){ba=setTimeout(n,300);return}let t=++Lf,e=ct.zk;Th=!0;try{let i=await Ch({op:"sp_save",zk:e,data:ct.SP,rev:ct.rev});if(e!==ct.zk)return;ct.rev=i.rev||ct.rev+1,t===Lf&&(Df(e,null),tr("Ulo\u017Een\xE9")),ct.err=""}catch(i){if(/zmenil|409/.test(i.message)){ct.ok=!1,ct.err=i.message,tr(i.message,!0);return}ct.err="Spoje sa zatia\u013E neulo\u017Eili ("+i.message+") \u2013 sk\xFA\u0161am znova, zmeny s\xFA z\xE1lohovan\xE9 v tomto zariaden\xED.",tr("Neulo\u017Een\xE9 \u2013 sk\xFA\u0161am znova",!0),ba=setTimeout(n,5e3)}finally{Th=!1}},400)}var er=()=>"s"+Date.now().toString(36)+Math.random().toString(36).slice(2,6),wa=(n,t=18)=>`<svg width="${t}" height="${t}" viewBox="-10 -10 20 20">${gh(n,0,0,7)}</svg>`,Ah=(n,t)=>(n.it||[]).map(e=>e.n+"\xD7 "+((t.pr[e.pr]||{}).sk||e.pr)).join(" + "),on=(n,t)=>[n[0]+t[0],n[1]+t[1],n[2]+t[2]],ci=(n,t)=>[n[0]-t[0],n[1]-t[1],n[2]-t[2]],Fe=(n,t)=>[n[0]*t,n[1]*t,n[2]*t],$e=(n,t)=>n[0]*t[0]+n[1]*t[1]+n[2]*t[2],Ur=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],In=n=>{let t=Math.hypot(...n)||1;return n.map(e=>e/t)},Or=(n,t,e)=>{let i=Math.cos(e),s=Math.sin(e),r=Ur(t,n),o=$e(t,n);return[0,1,2].map(a=>n[a]*i+r[a]*s+t[a]*o*(1-i))},Of=new WeakMap;function as(n,t){let e=Of.get(n);e||(e={},Of.set(n,e));let i=JSON.stringify(t);if(e[i]!==void 0)return e[i];let s=null;if(t.t==="m"){let r=n.sol[t.k],o=r&&r.members[t.mi];if(o){let a=o.V.map(m=>Ge(r,m)),l,u;if(o.axis)l=Ge(r,[o.axis[0],o.axis[1],0]),u=Ge(r,[o.axis[2],o.axis[3],0]);else{let m=[0,1],x=0;a.forEach((g,p)=>a.forEach((_,v)=>{let y=Math.hypot(...ci(_,g));y>x&&(x=y,m=[p,v])})),l=a[m[0]],u=a[m[1]]}let h=r.lie?r.lie.N:[r.n[0],r.n[1],0],f=In(ci(u,l)),c=In(Ur(h,f)),d=In(Ur(f,c));s={O:l,U:f,V:c,N:d,Vw:a,nm:`${r.tm} \xB7 pr\xFAt ${o.label}`}}}else if(t.t==="p"){let r=ga(n).find(o=>o.i===t.i);if(r){let o=In([r.B[0]-r.A[0],r.B[1]-r.A[1],0]),a=[0,0,1],l=In(Ur(a,o)),u=Math.hypot(r.B[0]-r.A[0],r.B[1]-r.A[1]),h=[r.A[0],r.A[1],r.top-(r.ph||45)];s={O:h,U:o,V:l,N:a,Vw:[[0,-r.hw,0],[u,r.hw,r.ph||45]].map(([f,c,d])=>on(on(on(h,Fe(o,f)),Fe(l,c)),Fe(a,d))),nm:"pom\xFArnica"}}}else if(t.t==="b"){let r=(n.pmr.layout.braces||[])[t.i];if(r){let o=ua(r,qs(n,r)),a=Math.hypot(...ci(r.b,r.a));s={O:r.a,U:o.X,V:o.H,N:o.T,Vw:[[0,-o.h/2,-o.t/2],[a,o.h/2,o.t/2]].map(([l,u,h])=>on(on(on(r.a,Fe(o.X,l)),Fe(o.H,u)),Fe(o.T,h))),nm:"zavetrenie"}}}if(s){let r=a=>{let l=ci(a,s.O);return[$e(l,s.U),$e(l,s.V),$e(l,s.N)]},o=s.Vw.map(r);s.B=[0,1,2].map(a=>[Math.min(...o.map(l=>l[a])),Math.max(...o.map(l=>l[a]))]),s.loc=r,s.w=a=>on(on(on(s.O,Fe(s.U,a[0])),Fe(s.V,a[1])),Fe(s.N,a[2])),s.wd=a=>on(on(Fe(s.U,a[0]),Fe(s.V,a[1])),Fe(s.N,a[2]))}return e[i]=s,s}var xe={U:0,V:1,N:2},Fr={U:["V","N"],V:["U","N"],N:["U","V"]},kh=(n,t=1)=>{let e=[0,0,0];return e[xe[n]]=t,e},Ea={U:"pozd\u013A\u017E",V:"naprie\u010D",N:"hr\xFAbka"};function Nr(n,t){let e=t.f[0],i=t.f[1]==="+"?1:-1,[s,r]=Fr[e],o=kh(e,i),a=kh(s),l=kh(r),u=i>0?n.B[xe[e]][1]:n.B[xe[e]][0],h=[0,0,0];h[xe[e]]=u-i*(t.e||0),h[xe[s]]=t.c1,h[xe[r]]=t.c2;let f=Fe(o,-1),c=t.rr?Fe(l,t.rr):l,d=(t.a1||0)*Math.PI/180,m=(t.a2||0)*Math.PI/180;return d&&(f=Or(f,l,d),c=Or(c,l,d)),m&&(f=Or(f,a,-m),c=Or(c,a,-m)),t.rot&&(c=Or(c,f,t.rot*Math.PI/180)),{p:h,d:In(f),r:In(c),nOut:o,e1:a,e2:l,k1:s,k2:r}}function Gf(n,t){let e=as(n,t.el);if(!e)return null;let i=Nr(e,t);return{P:e.w(i.p),D:In(e.wd(i.d)),R:In(e.wd(i.r)),F:e,q:i}}function Nf(n,t,e){let i=e.pr[t.pr],s=i&&Gf(n,t);return s?Eh(Mh(i,t,e),s.P,s.D,s.R):null}var Ma=new Map,rs=null;function Qv(n){let t={at:[0,0,0],X:[1,0,0],Y:[0,1,0],Z:[0,0,1],w2:22.5,hB:120,hw:72.5,kd:n==="*"?"ul":n},e=[];return t.kd==="vv"?(t.hw=22.5,e.push([0,45,-260,260,-80,200],[-380,0,-22.5,22.5,0,120])):t.kd==="zv"?(t.hB=30,t.hw=40,e.push([-300,300,-22.5,22.5,-60,60],[-300,300,-52.5,-22.5,-40,40])):e.push([-72.5,72.5,-280,280,-45,0],[-320,320,-22.5,22.5,0,120]),{c:t,W:e}}function t_(n,t){let e=n.id+"|"+JSON.stringify(n.pc||n.it)+"|"+n.kd;if(Ma.has(e))return Ma.get(e);try{rs||(rs=new Hs({antialias:!0,preserveDrawingBuffer:!0,alpha:!0}),rs.setPixelRatio(2),rs.setSize(150,104,!1));let i=new Vs;i.add(new Ws(16777215,9411238,1.7));let s=new Xs(16777215,1.2);s.position.set(-2,-3,4),i.add(s);let{c:r,W:o}=Qv(n.kd),a=new Ce({color:14861968,roughness:.8,transparent:!0,opacity:.55,depthWrite:!1}),l=new Hn({color:7035450,transparent:!0,opacity:.55});o.forEach(c=>{let d=new en((c[1]-c[0])/1e3,(c[3]-c[2])/1e3,(c[5]-c[4])/1e3);d.translate((c[0]+c[1])/2e3,(c[2]+c[3])/2e3,(c[4]+c[5])/2e3),r.kd==="zv"&&c===o[1]&&d.rotateY(-.5);let m=new me(d,a);m.renderOrder=2,i.add(m),i.add(new ii(new Zi(d),l))});let u={};_a(n,r,t).forEach(c=>{let d=u[c.m]||(u[c.m]=(Lr[c.m]||Lr.zinc)()),m=new me(c.g,d);m.renderOrder=1,i.add(m)});let h=new We(30,150/104,.01,20);h.up.set(0,0,1),h.position.set(r.kd==="vv"?-.42:-.33,-.52,.34),h.lookAt(r.kd==="vv"?-.06:0,0,.035),rs.setClearColor(0,0),rs.render(i,h);let f=rs.domElement.toDataURL("image/png");return i.traverse(c=>{c.geometry&&c.geometry.dispose()}),Object.values(u).forEach(c=>c.dispose()),a.dispose(),l.dispose(),Ma.set(e,f),f}catch{return Ma.set(e,""),""}}function $f(n){let{R:t,G:e,cam:i,dom:s,need:r}=n,o=xa(t),a=Object.fromEntries(o.map(U=>[U.key,U])),l=new un;e.add(l);let u=new un;e.add(u);let h=new un;e.add(h);let f=[],c=[],d=new Yi({visible:!1}),m=(U,Q)=>{let nt=Ge(U,Q);return[nt[0]/1e3,nt[1]/1e3,nt[2]/1e3]};t.sol.forEach((U,Q)=>U.members.forEach((nt,tt)=>{let _t=la(nt,U,m,0),j=new me(_t,d);j.userData.el={t:"m",k:Q,mi:tt},c.push(j)}));let x=(U,Q)=>{let nt=new en((U.B[0][1]-U.B[0][0])/1e3,(U.B[1][1]-U.B[1][0])/1e3,(U.B[2][1]-U.B[2][0])/1e3),tt=U.w([(U.B[0][0]+U.B[0][1])/2,(U.B[1][0]+U.B[1][1])/2,(U.B[2][0]+U.B[2][1])/2]),_t=new re().makeBasis(new it(...U.U),new it(...U.V),new it(...U.N));_t.setPosition(tt[0]/1e3,tt[1]/1e3,tt[2]/1e3),nt.applyMatrix4(_t);let j=new me(nt,d);j.userData.el=Q,c.push(j)};ga(t).forEach(U=>{let Q=as(t,{t:"p",i:U.i});Q&&x(Q,{t:"p",i:U.i})}),(t.pmr.layout.braces||[]).forEach((U,Q)=>{let nt=as(t,{t:"b",i:Q});nt&&nt.B[0][1]-nt.B[0][0]>=100&&x(nt,{t:"b",i:Q})}),c.forEach(U=>U.updateMatrixWorld(!0));let g=()=>Vn(),p=U=>U.children.slice().forEach(Q=>{if(U.remove(Q),Q.isGroup){p(Q);return}Q.geometry&&Q.geometry.dispose(),Q.material&&Q.material.dispose()}),_=U=>ct.sel===U||ct.msel.includes(U),v=(U,Q,nt)=>{let tt={};U.forEach(_t=>(tt[nt?"hl":_t.m]=tt[nt?"hl":_t.m]||[]).push(_t.g)),Object.entries(tt).forEach(([_t,j])=>{let K=Ai(j,!1);if(j.forEach(P=>P.dispose()),!K)return;let lt=new me(K,(Lr[_t]||Lr.zinc)());lt.userData.spid=Q,l.add(lt),f.push(lt)})};function y(){p(l),f=[];let U=g();ct.SP.list.forEach(Q=>{let nt=_(Q.id);if(Q.pr){let j=Nf(t,Q,U);j&&v(j,Q.id,nt);return}let tt=a[Q.key],_t=U.ty[Q.t];!tt||!_t||v(_a(_t,tt,U),Q.id,nt)}),r()}let S=document.createElement("div");S.className="vzk-sptip",S.style.display="none",s.parentNode.appendChild(S);let k=(U,Q)=>{if(!Q||!U){S.style.display="none";return}let nt=s.parentNode.getBoundingClientRect();S.innerHTML=Q,S.style.display="",S.style.left=U.clientX-nt.left+14+"px",S.style.top=U.clientY-nt.top+12+"px"},R=U=>{let Q=s.getBoundingClientRect(),nt=new ts;return nt.setFromCamera(new Pt((U.clientX-Q.left)/Q.width*2-1,-(U.clientY-Q.top)/Q.height*2+1),i),nt};function L(U,Q,nt){let tt=[],_t=xe[nt],j=Q.B[_t];if(tt.push([(j[0]+j[1])/2,"stred"],[j[0],"za\u010Diatok"],[j[1],"koniec"]),U.t==="m"&&nt==="U"){let K=t.sol[U.k],lt=t.byMark[K.tm];(K.plates||lt&&lt.plates||[]).forEach(P=>{if(!P.at)return;let X=Q.loc(Ge(K,[P.at[0],P.at[1],0]))[0];X>j[0]-5&&X<j[1]+5&&tt.push([X,"uzol"])}),o.forEach(P=>{if(P.k!==U.k)return;let X=Q.loc(P.at)[0];X<j[0]-5||X>j[1]+5||(tt.push([X,P.kd==="ul"?"os pom\xFArnice":P.kd==="zv"?"zavetrenie":"styk"]),P.kd==="ul"&&tt.push([X-P.hw,"l\xEDce pom\xFArnice"],[X+P.hw,"l\xEDce pom\xFArnice"]))})}if(U.t==="p"&&nt==="U"){let K=[];o.forEach(lt=>{if(lt.kd!=="ul"||!lt.key.endsWith(":"+U.i))return;let P=Q.loc(lt.at)[0];K.push(P),tt.push([P,"os v\xE4zn\xEDka"],[P-lt.w2,"l\xEDce v\xE4zn\xEDka"],[P+lt.w2,"l\xEDce v\xE4zn\xEDka"])}),K.sort((lt,P)=>lt-P).forEach((lt,P)=>{P&&lt-K[P-1]>100&&tt.push([(lt+K[P-1])/2,"stred medzi v\xE4zn\xEDkmi"])})}return tt}function w(U){let Q=R(U),nt=Q.intersectObjects(c,!1)[0];if(!nt)return null;let tt=nt.object.userData.el,_t=as(t,tt);if(!_t)return null;let j=[nt.point.x*1e3,nt.point.y*1e3,nt.point.z*1e3],K=nt.face?nt.face.normal.clone().transformDirection(nt.object.matrixWorld):new it(0,0,1),lt=[K.x,K.y,K.z],P=[$e(lt,_t.U),$e(lt,_t.V),$e(lt,_t.N)],X=[0,1,2].reduce((zt,Wt)=>Math.abs(P[Wt])>Math.abs(P[zt])?Wt:zt,0),z="UVN"[X],ft=z+(P[X]>0?"+":"-"),[pt,Tt]=Fr[z],bt=_t.loc(j),At=g().pr[ct.P]||{},Ct=Math.max(1.5,nt.distance*1e3*.014),H=_t.B[xe[pt]],C=_t.B[xe[Tt]],ut=[],Mt=Math.round(bt[xe[pt]]),St=Math.round(bt[xe[Tt]]),kt=1,Nt=null;L(tt,_t,pt).forEach(([zt,Wt])=>{let Z=Math.abs(bt[xe[pt]]-zt);Z<Ct&&(!Nt||Z<Nt.d)&&(Nt={u:zt,n:Wt,d:Z})}),Nt&&(Mt=Math.round(Nt.u*10)/10,ut.push(Nt.n));let Lt=(C[0]+C[1])/2;return Math.abs(bt[xe[Tt]]-Lt)<Ct&&(St=Math.round(Lt*10)/10,ut.push("stred")),(At.k==="uhol"||At.k==="spojka"||At.k==="pas"||At.k==="strm")&&(bt[xe[Tt]]-C[0]<C[1]-bt[xe[Tt]]?(St=C[0],kt=1):(St=C[1],kt=-1),ut.push("hrana")),{el:tt,F:_t,f:ft,c1:Mt,c2:St,rr:kt,k1:pt,k2:Tt,B1:H,B2:C,snap:ut}}function M(U){let Q=g().pr[ct.P]||{};return`<b>${Ht(Q.sk||"")}</b>${U.snap.length?' \xB7 <span class="sn">'+Ht(U.snap.join(", "))+"</span>":""}<br>${Ht(U.F.nm)} \xB7 ${Ea[U.k1]} ${Ci(U.c1-U.B1[0])} / ${Ci(U.B1[1]-U.c1)} \xB7 ${Ea[U.k2]} ${Ci(U.c2-U.B2[0])} / ${Ci(U.B2[1]-U.c2)}`}function O(U){if(p(u),!U){r();return}let Q={pr:ct.P,el:U.el,f:U.f,c1:U.c1,c2:U.c2,rr:U.rr},nt=Nf(t,Q,g());if(!nt)return;let tt=new Ce({color:15233804,transparent:!0,opacity:.8,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6});nt.forEach(pt=>u.add(new me(pt.g,tt)));let _t=U.F,j=Nr(_t,Q),K=_t.w(j.p),lt=In(_t.wd(j.e1)),P=In(_t.wd(j.e2)),X=U.B1,z=60,ft=[on(K,Fe(P,-z)),on(K,Fe(P,z)),_t.w(Object.assign([...j.p],{[xe[j.k1]]:X[0]})),_t.w(Object.assign([...j.p],{[xe[j.k1]]:X[1]}))].map(pt=>new it(pt[0]/1e3,pt[1]/1e3,pt[2]/1e3));u.add(new ii(new Ve().setFromPoints(ft),new Hn({color:15233804,depthTest:!1,transparent:!0,opacity:.7}))),r()}function A(U){let Q=g().ty[ct.T],nt=R(U),tt=nt.intersectObjects(c,!1)[0];if(!tt)return null;let _t=[tt.point.x*1e3,tt.point.y*1e3,tt.point.z*1e3],j=null;return o.forEach(K=>{if(Q&&Q.kd!=="*"&&Q.kd!==K.kd)return;let lt=Math.hypot(...ci(_t,on(K.at,Fe(K.Z,(K.hB||100)/2))));lt<700&&(!j||lt<j.d)&&(j={c:K,d:lt})}),j&&j.c}function D(U,Q){if(p(h),p(u),!U){r();return}let nt=g().ty[ct.T],tt=Q?o.filter(j=>ss(j)===ss(U)):[U],_t=new Ce({color:15233804,transparent:!0,opacity:.8,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6});tt.slice(0,60).forEach(j=>_a(nt,j,g()).forEach(K=>u.add(new me(K.g,_t)))),r()}let W=null;function N(U){if(ct.on){if(ct.P){W=w(U),O(W),k(U,W&&M(W)),s.style.cursor=W?"none":"crosshair";return}if(ct.T){let Q=A(U);W=Q,D(Q,U.shiftKey),k(U,Q?`<b>${Ht(ct.T)}</b> \xB7 ${Ht(Q.kd==="ul"?Q.tm+" na pom\xFArnici":Q.kd==="vv"?Q.tm+" na "+Q.host:"zavetrenie \xB7 "+Q.tm)}${U.shiftKey?" \xB7 v\u0161etky rovnak\xE9 ("+o.filter(nt=>ss(nt)===ss(Q)).length+")":""}`:""),s.style.cursor=Q?"copy":"crosshair";return}k(U,"")}}function T(){k(null,""),p(u),p(h),r()}function G(U,Q){(Q?o.filter(tt=>ss(tt)===ss(U)):[U]).forEach(tt=>{ct.SP.list.some(_t=>_t.key===tt.key&&_t.t===ct.T)||ct.SP.list.push({id:er(),t:ct.T,key:tt.key})}),li(),y(),n.changed&&n.changed()}function Y(U,Q){if(ct.on&&ct.P){let tt=w(U);if(tt){let _t=g().pr[ct.P]||{},j={id:er(),pr:ct.P,el:tt.el,f:tt.f,c1:tt.c1,c2:tt.c2};if(tt.rr!==1&&(j.rr=tt.rr),_t.k==="uhol"||_t.k==="spojka"){let K=tt.f[0]+(tt.f[1]==="+"?"-":"+"),lt=tt.F;lt.B[xe[tt.f[0]]][1]-lt.B[xe[tt.f[0]]][0]<80&&ct.SP.list.some(X=>X.pr&&JSON.stringify(X.el)===JSON.stringify(tt.el)&&X.f===K&&Math.abs(X.c1-j.c1)<12)&&(j.c1+=10)}ct.SP.list.push(j),ct.sel=j.id,ct.msel=[],li(),y(),n.changed&&n.changed()}return!0}if(ct.on&&ct.T){let tt=A(U);return tt&&G(tt,U.shiftKey),!0}let nt=Q.intersectObjects(f,!1)[0];if(nt){let tt=nt.object.userData.spid,_t=ct.SP.list.find(j=>j.id===tt);if(U.shiftKey&&_t&&_t.pr){let j=new Set(ct.msel);ct.sel&&(ct.SP.list.find(K=>K.id===ct.sel)||{}).pr&&j.add(ct.sel),j.has(tt)?j.delete(tt):j.add(tt),ct.msel=[...j],ct.sel=null}else ct.sel=tt,ct.msel=[];return ct.on=!0,y(),n.changed&&n.changed(),!0}return(ct.sel||ct.msel.length)&&(ct.sel=null,ct.msel=[],y(),n.changed&&n.changed()),!!ct.on}function J(U){if((U.ctrlKey||U.metaKey)&&(U.key==="z"||U.key==="Z"||U.key==="y"))return(U.key==="y"||U.shiftKey?Vf():Hf())&&(y(),n.changed&&n.changed()),!0;if(U.key==="Escape")return ct.P||ct.T?(ct.P=ct.T=null,T(),s.style.cursor="",n.changed&&n.changed(),!0):ct.sel||ct.msel.length?(ct.sel=null,ct.msel=[],y(),n.changed&&n.changed(),!0):!1;if((U.key==="Delete"||U.key==="Backspace")&&(ct.sel||ct.msel.length)){let nt=new Set([ct.sel,...ct.msel]);return ct.SP.list=ct.SP.list.filter(tt=>!nt.has(tt.id)),ct.sel=null,ct.msel=[],li(),y(),n.changed&&n.changed(),!0}let Q=ct.sel&&ct.SP.list.find(nt=>nt.id===ct.sel);if(!Q)return!1;if(Q.pr&&/^Arrow/.test(U.key)){let nt=U.shiftKey?10:1;return U.key==="ArrowLeft"&&(Q.c1-=nt),U.key==="ArrowRight"&&(Q.c1+=nt),U.key==="ArrowUp"&&(Q.c2+=nt),U.key==="ArrowDown"&&(Q.c2-=nt),li(),y(),n.changed&&n.changed(),!0}return!1}function st(U,Q,nt,tt){let _t=new it((U[0]-Q[0]*4)/1e3,(U[1]-Q[1]*4)/1e3,(U[2]-Q[2]*4)/1e3),K=new ts(_t,new it(...Q).normalize(),0,.03).intersectObjects(c,!1)[0];if(!K)return null;let lt=K.object.userData.el,P=as(t,lt);if(!P)return null;let X=K.face.normal.clone().transformDirection(K.object.matrixWorld),z=[$e([X.x,X.y,X.z],P.U),$e([X.x,X.y,X.z],P.V),$e([X.x,X.y,X.z],P.N)],ft=[0,1,2].reduce((zt,Wt)=>Math.abs(z[Wt])>Math.abs(z[zt])?Wt:zt,0),pt="UVN"[ft],Tt=pt+(z[ft]>0?"+":"-"),[bt,At]=Fr[pt],Ct=P.loc(U),H=Object.assign({id:er(),el:lt,f:Tt,c1:Math.round(Ct[xe[bt]]*10)/10,c2:Math.round(Ct[xe[At]]*10)/10},tt),C=[$e(Q,P.U),$e(Q,P.V),$e(Q,P.N)],ut=[$e(nt,P.U),$e(nt,P.V),$e(nt,P.N)],Mt=1/0,St=[0,0];for(let zt=-85;zt<=85;zt+=5)for(let Wt=-85;Wt<=85;Wt+=5){let Z=Nr(P,Object.assign({},H,{a1:zt,a2:Wt})),b=Math.hypot(...ci(Z.d,C));b<Mt&&(Mt=b,St=[zt,Wt])}for(let zt=2.5;zt>=.1;zt/=2){let Wt=!0;for(;Wt;){Wt=!1;for(let[Z,b]of[[zt,0],[-zt,0],[0,zt],[0,-zt]]){let E=[St[0]+Z,St[1]+b],I=Nr(P,Object.assign({},H,{a1:E[0],a2:E[1]})),F=Math.hypot(...ci(I.d,C));F<Mt-1e-9&&(Mt=F,St=E,Wt=!0)}}}Math.abs(St[0])>.05&&(H.a1=Math.round(St[0]*10)/10),Math.abs(St[1])>.05&&(H.a2=Math.round(St[1]*10)/10);let kt=Nr(P,H),Nt=Ur(kt.r,ut),Lt=Math.atan2($e(Nt,kt.d),$e(kt.r,ut))*180/Math.PI;return Math.abs(Lt)>.5&&(H.rot=Math.round(Lt*10)/10),H}function rt(U){let Q=ct.SP.list.find(K=>K.id===U),nt=g(),tt=Q&&nt.ty[Q.t],_t=Q&&a[Q.key];if(!tt||!_t)return 0;let j=[];return Sh(tt,nt,_t.kd).forEach(K=>{let{P:lt,D:P,R:X}=wh(K,_t);K.zvb&&_t.kd==="zv"&&(lt=ci(lt,Fe(_t.Y,_t.hB||30)));let z={pr:K.pr,g:{t:Q.t,key:Q.key}};K.acc&&(z.acc=K.acc),K.kl!=null&&(z.kl=K.kl),K.len&&(z.len=K.len),K.sub&&(z.sub=1);let ft=st(lt,P,X,z);ft&&j.push(ft)}),j.length?(ct.SP.list=ct.SP.list.filter(K=>K!==Q).concat(j),ct.sel=null,ct.msel=j.map(K=>K.id),li(),y(),j.length):0}function et(U){let Q=g(),nt=ct.SP.list.filter(X=>U.includes(X.id)&&X.pr),tt=nt.map(X=>({s:X,w:Gf(t,X)})).filter(X=>X.w);if(!tt.length)return null;let _t=Fe(tt.reduce((X,z)=>on(X,z.w.P),[0,0,0]),1/tt.length),j=null;if(o.forEach(X=>{let z=Math.hypot(...ci(_t,X.at));(!j||z<j.d)&&(j={c:X,d:z})}),!j||j.d>900)return null;let K=j.c,lt=tt.map(({s:X,w:z})=>If(z.P,z.D,z.R,K,Object.assign({pr:X.pr},X.acc?{acc:X.acc}:{},X.kl!=null?{kl:X.kl}:{},X.len?{len:X.len}:{},X.sub?{sub:1}:{}))),P={};return nt.forEach(X=>{if(X.sub)return;P[X.pr]=(P[X.pr]||0)+1,(X.acc||[]).forEach(ft=>{P[ft.pr]=(P[ft.pr]||0)+(ft.n||1)});let z=Q.pr[X.pr];if(z&&(z.k==="uhol"||z.k==="spojka")){let ft=X.kl!=null?X.kl:4,pt=Object.values(Q.pr).find(Tt=>Tt.k==="klin");pt&&ft&&(P[pt.id]=(P[pt.id]||0)+ft*2)}}),{c:K,pc:lt,it:Object.entries(P).map(([X,z])=>({pr:X,n:z})),grp:nt.find(X=>X.g)&&nt.find(X=>X.g).g}}function yt(U,Q){let nt=et(U);if(!nt)return null;let tt=Object.assign({id:Q.id,g:Q.g||Q.id[0]||"I",kd:nt.c.kd,sk:Q.sk||"",it:nt.it,pc:nt.pc});return yh(tt),ct.SP.list=ct.SP.list.filter(_t=>!U.includes(_t.id)),ct.SP.list.push({id:er(),t:tt.id,key:nt.c.key}),ct.msel=[],ct.sel=null,li(),y(),tt}return y(),{rebuild:y,move:N,leave:T,click:Y,key:J,explode:rt,asType:et,commitType:yt,setTool:(U,Q)=>{ct.P=U==="P"?Q:null,ct.T=U==="T"?Q:null,ct.sel=null,ct.msel=[],T(),s.style.cursor=Q?"crosshair":"",y()},C:o,byKey:a,R:t,dispose:()=>S.remove()}}var Uf=[["tht","THT skrutky"],["skr","Metrick\xE9 skrutky (svorn\xEDky)"],["klin","Klince"],["kotva","Kotvy"],["tyc","Z\xE1vitov\xE9 ty\u010De"],["hmoz","Hmo\u017Edinky"],["uhol","Uho\u013En\xEDky"],["spojka","Krokvov\xE9 spojky"],["pas","P\xE1sy"],["strm","Strmene a z\xE1vesy"],["patka","P\xE4tky"]],e_={ul:"na pom\xFArnici",vv:"v\xE4zn\xEDk na v\xE4zn\xEDku",zv:"zavetrenie","*":"kdeko\u013Evek"},Wf=[["ul|e","V\xE4zn\xEDk na pom\xFArnici \u2013 ulo\u017Eenie na konci"],["ul|m","V\xE4zn\xEDk na pom\xFArnici \u2013 stredn\xE1 podpora"],["vv","V\xE4zn\xEDk na v\xE4zn\xEDku"],["zv","Zavetrenie na v\xE4zn\xEDku"]],Sa=n=>n.kd==="ul"?"ul|"+(n.end?"e":"m"):n.kd;function n_(n){let t=new Set(ct.SP.list.filter(i=>i.t&&i.key).map(i=>i.key)),e={};return n.C.forEach(i=>{if(!t.has(i.key)){let s=Sa(i);e[s]=(e[s]||0)+1}}),{miss:e,n:Object.values(e).reduce((i,s)=>i+s,0),all:n.C.length}}function i_(n,t){let e=xh(),i={};return Wf.forEach(([s])=>{let r=s.split("|")[0],o={};ct.SP.list.forEach(u=>{if(!u.t)return;let h=n.byKey[u.key];h&&Sa(h)===s&&(o[u.t]=(o[u.t]||0)+1)});let a=Object.entries(o).sort((u,h)=>h[1]-u[1])[0],l=Qs(t).find(u=>u.kd===r);i[s]=e[s]&&t.ty[e[s]]?e[s]:a?a[0]:l?l.id:""}),i}function s_(n,t,e){let i=ct.SP.list.length,s=0,r=0;return n.C.forEach(o=>{let a=t[Sa(o)];if(!a)return;let l=ct.SP.list.filter(u=>u.t&&u.key===o.key);l.length&&e!=="all"||(l.length?(ct.SP.list=ct.SP.list.filter(u=>!(u.t&&u.key===o.key)),r++):s++,ct.SP.list.push({id:er(),t:a,key:o.key}))}),li(),{add:s,rep:r}}function Xf(n,t,e,i={}){let s=n.querySelector(".vzk-sppal");if(s&&s.remove(),!ct.on)return null;let r=Vn(),o=Qs(r),a=document.createElement("div");a.className="vzk-sppal";let l={};ct.SP.list.forEach(y=>{let S=y.t||y.pr;l[S]=(l[S]||0)+(y.n||1)});let u=new Set(t.C.map(y=>y.kd)),h=ct.sel&&ct.SP.list.find(y=>y.id===ct.sel),f=ct.flt.trim().toLowerCase(),c="";if(ct.msel.length){let y=t.asType(ct.msel),S=y&&y.grp,k=Qs(r),R=1;for(;r.ty["I"+String(R).padStart(2,"0")];)R++;let L=S?S.t:"I"+String(R).padStart(2,"0"),w=S&&r.ty[S.t];c=`<div class="selp"><div class="tt"><b>Vybrat\xE9 kusy: ${ct.msel.length}</b><span>${y?"miesto spoja: "+Ht(y.c.kd==="ul"?y.c.tm+" na pom\xFArnici":y.c.kd==="vv"?y.c.tm+" na "+y.c.host:"zavetrenie \xB7 "+y.c.tm):"kusy nie s\xFA pri mieste spoja"}</span></div>
      ${y?`<div class="g2"><label>K\xF3d typu<input data-nt="id" value="${Ht(L)}"></label><label>Skupina<select data-nt="g">${fa.map(([M,O])=>`<option value="${M}"${(w?w.g:"I")===M?" selected":""}>${M} \u2013 ${Ht(O)}</option>`).join("")}</select></label></div>
      <label class="wl">Popis (na\u010Do je spoj)<input data-nt="sk" value="${Ht(w?w.sk:"")}"></label>
      <div class="rw"><button class="pri" data-sp="mktype">${S?"Ulo\u017Ei\u0165 do typu "+Ht(S.t):"Ulo\u017Ei\u0165 ako typ spoja"}</button><button data-sp="desel">Zru\u0161i\u0165 v\xFDber</button></div>
      <div class="nn">Shift + klik = prida\u0165 / odobra\u0165 kus. Typ sa ulo\u017E\xED do spolo\u010Dnej datab\xE1zy a kusy sa nahradia spojom.</div>`:""}</div>`}else if(h&&h.pr){let y=as(t.R,h.el),S=r.pr[h.pr]||{};if(y){let[k,R]=Fr[h.f[0]],L=y.B[xe[k]],w=y.B[xe[R]],M=y.B[xe[h.f[0]]][1]-y.B[xe[h.f[0]]][0],O=(W,N,T)=>`<label>${N}<input data-spf="${W}" value="${Ci(T,Math.abs(T%1)>.05?1:0)}"></label>`,A=W=>Object.values(r.pr).filter(N=>N.k==="pod"||N.k==="mat"||N.k==="plat").filter(N=>N.k==="plat"||!S.d||N.d===S.d||N.id===W).map(N=>`<option value="${Ht(N.id)}"${N.id===W?" selected":""}>${Ht(N.sk)}</option>`).join(""),D=va.has(S.k)&&S.l?`<div class="nn">d\u013A\u017Eka ${S.l} mm \xB7 v dreve ${Ci(Math.min(S.l,M)-(h.e||0)>0?S.l-(h.e||0):0)} mm \xB7 hr\xFAbka prvku ${Ci(M)} mm${S.l>M?" (prech\xE1dza do \u010Fal\u0161ieho prvku "+Ci(S.l-M)+" mm)":""}</div>`:"";c=`<div class="selp"><div class="tt"><b>${Ht(S.sk||h.pr)}</b><span>${Ht(y.nm)}${h.g?" \xB7 z typu "+Ht(h.g.t):""}</span></div>
      <div class="g2">${O("o1",Ea[k]+" od za\u010Diatku",h.c1-L[0])}${O("k1","od konca",L[1]-h.c1)}${O("o2",Ea[R]+" od hrany",h.c2-w[0])}${O("k2","od druhej hrany",w[1]-h.c2)}
      ${O("a1","sklon pozd\u013A\u017E \xB0",h.a1||0)}${O("a2","sklon naprie\u010D \xB0",h.a2||0)}${O("rot","nato\u010Denie \xB0",h.rot||0)}${O("e","zapustenie mm",h.e||0)}</div>${D}
      ${["kotva","tyc","skr","hmoz","tht"].includes(S.k)?`<div class="acc"><div class="ah">Doplnky <button data-acc="add">\uFF0B doplnok</button></div>${(h.acc||[]).map((W,N)=>`<div class="ar"><select data-acci="${N}" data-k="pr">${A(W.pr)}</select><input data-acci="${N}" data-k="n" value="${W.n||1}" size="2">\xD7<button data-accdel="${N}">\u2715</button></div>`).join("")||'<div class="nn">podlo\u017Eka, matica, oce\u013Eov\xE1 plat\u0148a \u2013 pri hlave</div>'}</div>`:""}
      ${S.k==="uhol"||S.k==="spojka"?`<div class="g2">${O("kl","klince na rameno",h.kl!=null?h.kl:4)}</div>`:""}
      <div class="rw"><label>Prostriedok <select data-sp="pr">${Uf.flatMap(([W])=>Object.values(r.pr).filter(N=>N.k===W)).map(W=>`<option value="${Ht(W.id)}"${W.id===h.pr?" selected":""}>${Ht(W.sk)}</option>`).join("")}</select></label></div>
      <div class="rw"><button data-sp="dup" title="k\xF3pia o 30 mm \u010Falej">Kop\xEDrova\u0165</button><button data-sp="del" class="dg">Zmaza\u0165</button><span class="nn">\u0161\xEDpky 1 mm, Shift 10 mm \xB7 Shift + klik = viac kusov</span></div></div>`}}else if(h){let y=t.byKey[h.key],S=r.ty[h.t];c=`<div class="selp"><div class="tt"><b>Spoj ${Ht(h.t)}</b><span>${Ht(y?y.kd==="ul"?y.tm+" na pom\xFArnici":y.kd==="vv"?y.tm+" na "+y.host:"zavetrenie \xB7 "+y.tm:"miesto zaniklo")}${S?" \xB7 "+Ht(S.sk):""}</span></div>
      <div class="rw"><label>Typ <select data-sp="ty">${o.map(k=>`<option value="${Ht(k.id)}"${k.id===h.t?" selected":""}>${Ht(k.id)} ${Ht(k.sk)}</option>`).join("")}</select></label><label>\xD7 <input data-sp="n" value="${h.n||1}" size="2"></label></div>
      <div class="rw"><button data-sp="expl" title="rozlo\u017E\xED spoj na kusy \u2013 posu\u0148 ich, pridaj, uber a ulo\u017E sp\xE4\u0165 do typu">Upravi\u0165 kusy v 3D</button><button data-sp="del" class="dg">Zmaza\u0165</button></div></div>`}let d=()=>fa.map(([y,S])=>{let k=o.filter(R=>R.g===y&&(!f||(R.id+" "+R.sk+" "+Ah(R,r)).toLowerCase().includes(f)));return k.length?`<div class="gn">${wa(y,12)} ${Ht(S)}</div><div class="tiles">`+k.map(R=>{let L=R.kd!=="*"&&!u.has(R.kd),w=t_(R,r);return`<button class="tl${ct.T===R.id?" on":""}${L?" off":""}" data-spt="${Ht(R.id)}" title="${Ht(Ah(R,r)+`
`+(pa[R.kd]||""))}">${w?`<img src="${w}" alt="">`:'<i class="noim"></i>'}<b>${Ht(R.id)}${l[R.id]?`<em>${l[R.id]}</em>`:""}</b><span>${Ht(R.sk||Ah(R,r))}</span><small>${Ht(e_[R.kd]||"")}${R.pc?" \xB7 presn\xE9":""}</small></button>`}).join("")+"</div>":""}).join(""),m=()=>{let y=Object.values(r.pr).filter(S=>!Pf.has(S.k)&&(!f||S.sk.toLowerCase().includes(f)));return Uf.map(([S,k])=>{let R=y.filter(L=>L.k===S);return R.length?`<div class="gn">${Ht(k)}</div>`+R.map(L=>`<button class="ty${ct.P===L.id?" on":""}" data-spp="${Ht(L.id)}"><span>${Ht(L.sk)}</span>${l[L.id]?`<i>${l[L.id]}</i>`:""}</button>`).join(""):""}).join("")};a.innerHTML=`<div class="hd"><b>Spoje</b><span>${ct.SP.list.length}</span><label class="xr" title="prieh\u013Eadn\xE9 drevo \u2013 vidno h\u013Abku skrutiek a klincov"><input type="checkbox" data-sp="xray"${ct.xray?" checked":""}> prieh\u013Eadne</label><button data-sp="off" title="vypn\xFA\u0165 spoje">\u2715</button></div>
    ${(()=>{let y=n_(t),S=Jv();return`<div class="aut"><div class="cov${y.n?" miss":""}">${y.n?`Bez spoja: <b>${y.n}</b> z ${y.all} miest`:`V\u0161etk\xFDch ${y.all} miest m\xE1 spoj`}</div>
      <div class="rw"><button data-sp="auto" class="${ct.auto?"on":"pri"}">Navrhn\xFA\u0165 spoje automaticky</button><button data-sp="undo" title="Krok sp\xE4\u0165 (Ctrl+Z)"${S.u?"":" disabled"}>\u21B6</button><button data-sp="redo" title="Krok dopredu (Ctrl+Y)"${S.r?"":" disabled"}>\u21B7</button></div>
      ${ct.auto?(()=>{let k=i_(t,r),R=Qs(r);return`<div class="autp">${Wf.map(([L,w])=>{let M=L.split("|")[0],O=t.C.filter(A=>Sa(A)===L).length;return O?`<label>${Ht(w)} <i>${O} miest${y.miss[L]?" \xB7 "+y.miss[L]+" bez spoja":""}</i><select data-rule="${L}"><option value="">\u2014 ni\u010D \u2014</option>${R.filter(A=>A.kd===M||A.kd==="*").map(A=>`<option value="${Ht(A.id)}"${k[L]===A.id?" selected":""}>${Ht(A.id)} ${Ht(A.sk||"")}</option>`).join("")}</select></label>`:""}).join("")}
        <label class="ck"><input type="radio" name="am" value="empty" checked> doplni\u0165 len miesta bez spoja</label><label class="ck"><input type="radio" name="am" value="all"> nahradi\u0165 aj existuj\xFAce spoje</label>
        <div class="rw"><button class="pri" data-sp="autogo">Pou\u017Ei\u0165 na cel\xFA strechu</button><button data-sp="autox">Zavrie\u0165</button></div><div class="nn">V\xFDber sa zapam\xE4t\xE1 pre \u010Fal\u0161ie z\xE1kazky. V\xFDnimky potom uprav ru\u010Dne \u2013 krok sp\xE4\u0165 vr\xE1ti v\u0161etko naraz.</div></div>`})():""}</div>`})()}
    <div class="tb"><button data-sptab="ty" class="${ct.tab==="ty"?"on":""}">Typy spojov</button><button data-sptab="pr" class="${ct.tab==="pr"?"on":""}">Prostriedky</button></div>
    ${ct.P||ct.T?`<div class="hint">${ct.P?"Uk\xE1\u017E na plochu prvku \u2013 prichyt\xED sa na stred, uzol, os pom\xFArnice, konce. Klik = polo\u017Ei\u0165.":"Uk\xE1\u017E na prvok \u2013 uk\xE1\u017Ee sa spoj na najbli\u017E\u0161om mieste. Klik = polo\u017Ei\u0165, Shift = v\u0161etky rovnak\xE9."} Esc = koniec.</div>`:""}
    ${ct.msg?`<div class="hint err">${Ht(ct.msg)}</div>`:""}${c}
    <div class="lst"><input class="flt" data-sp="flt" placeholder="${ct.tab==="ty"?"h\u013Eada\u0165 typ (k\xF3d, popis, prostriedok)":"h\u013Eada\u0165 (napr. THT 8)"}" value="${Ht(ct.flt)}">${ct.tab==="ty"?d():m()}</div>
    <div class="ft"><button data-sp="db">Datab\xE1za spojov\u2026</button></div>`,n.appendChild(a),a.addEventListener("pointerdown",y=>y.stopPropagation()),a.addEventListener("keydown",y=>y.stopPropagation());let x=y=>a.querySelector(y),g=()=>{li(),t.rebuild(),e()};x('[data-sp="off"]').onclick=()=>{ct.on=!1,t.setTool(null),e()},x('[data-sp="auto"]').onclick=()=>{ct.auto=!ct.auto,e()};let p=x('[data-sp="undo"]'),_=x('[data-sp="redo"]');p.onclick=()=>{Hf()&&(t.rebuild(),e())},_.onclick=()=>{Vf()&&(t.rebuild(),e())},ct.auto&&(x('[data-sp="autox"]').onclick=()=>{ct.auto=!1,e()},x('[data-sp="autogo"]').onclick=()=>{let y={};a.querySelectorAll("[data-rule]").forEach(R=>{y[R.dataset.rule]=R.value});let S=(a.querySelector('input[name="am"]:checked')||{}).value||"empty";_f(Object.assign(xh(),y));let k=s_(t,y,S);ct.auto=!1,ct.msg="",t.rebuild(),e();try{window.dispatchEvent(new CustomEvent("lnsvz-status",{detail:{t:`Navrhnut\xE9: ${k.add} nov\xFDch spojov${k.rep?", "+k.rep+" nahraden\xFDch":""}`}}))}catch{}}),x('[data-sp="xray"]').onchange=y=>{ct.xray=y.target.checked,i.xray&&i.xray(ct.xray)},a.querySelectorAll("[data-sptab]").forEach(y=>y.onclick=()=>{ct.tab=y.dataset.sptab,ct.flt="",e()}),a.querySelectorAll("[data-spp]").forEach(y=>y.onclick=()=>{t.setTool("P",ct.P===y.dataset.spp?null:y.dataset.spp),e()}),a.querySelectorAll("[data-spt]").forEach(y=>y.onclick=()=>{t.setTool("T",ct.T===y.dataset.spt?null:y.dataset.spt),e()});let v=x('[data-sp="flt"]');if(v&&(v.oninput=()=>{ct.flt=v.value;let y=v.selectionStart;e();let S=n.querySelector('[data-sp="flt"]');S&&(S.focus(),S.setSelectionRange(y,y))}),x('[data-sp="db"]').onclick=()=>Zf(()=>{t.rebuild(),e()}),ct.msel.length){let y=x('[data-sp="mktype"]');y&&(y.onclick=()=>{let k=(x('[data-nt="id"]').value||"").trim().toUpperCase();if(!k)return;t.commitType(ct.msel,{id:k,g:x('[data-nt="g"]').value,sk:x('[data-nt="sk"]').value.trim()})&&(ct.tab="ty"),e()});let S=x('[data-sp="desel"]');S&&(S.onclick=()=>{ct.msel=[],t.rebuild(),e()})}if(h){let y=x('[data-sp="del"]');if(y&&(y.onclick=()=>{ct.SP.list=ct.SP.list.filter(S=>S!==h),ct.sel=null,g()}),h.pr){let S=as(t.R,h.el),[k,R]=Fr[h.f[0]],L=S.B[xe[k]],w=S.B[xe[R]],M=A=>+String(A).replace(",",".").replace(/\s/g,"");a.querySelectorAll("[data-spf]").forEach(A=>{A.onkeydown=D=>{D.key==="Enter"&&A.blur(),D.stopPropagation()},A.onchange=()=>{let D=M(A.value);if(!isFinite(D))return e();({o1:()=>{h.c1=L[0]+D},k1:()=>{h.c1=L[1]-D},o2:()=>{h.c2=w[0]+D},k2:()=>{h.c2=w[1]-D},a1:()=>{h.a1=D||void 0},a2:()=>{h.a2=D||void 0},rot:()=>{h.rot=D||void 0},e:()=>{h.e=D||void 0},kl:()=>{h.kl=Math.max(0,Math.round(D))}})[A.dataset.spf](),g()}}),x('[data-sp="pr"]').onchange=A=>{h.pr=A.target.value,g()},x('[data-sp="dup"]').onclick=()=>{let A=JSON.parse(JSON.stringify(h));A.id=er(),A.c1+=30,ct.SP.list.push(A),ct.sel=A.id,g()};let O=x('[data-acc="add"]');O&&(O.onclick=()=>{let A=r.pr[h.pr]||{},D=Object.values(r.pr).find(W=>W.k==="pod"&&W.d===A.d)||Object.values(r.pr).find(W=>W.k==="pod");h.acc=(h.acc||[]).concat([{pr:D.id,n:1}]),g()}),a.querySelectorAll("[data-acci]").forEach(A=>{A.onkeydown=D=>D.stopPropagation(),A.onchange=()=>{let D=h.acc[+A.dataset.acci];D&&(A.dataset.k==="n"?D.n=Math.max(1,Math.min(4,Math.round(M(A.value)||1))):D.pr=A.value,g())}}),a.querySelectorAll("[data-accdel]").forEach(A=>A.onclick=()=>{h.acc.splice(+A.dataset.accdel,1),h.acc.length||delete h.acc,g()})}else x('[data-sp="ty"]').onchange=S=>{h.t=S.target.value,g()},x('[data-sp="n"]').onchange=S=>{let k=Math.max(1,Math.round(+String(S.target.value).replace(",",".")||1));h.n=k>1?k:void 0,g()},x('[data-sp="expl"]').onclick=()=>{let S=t.explode(h.id);ct.msg=S?"":"Kusy tohto spoja sa nepodarilo priradi\u0165 k ploch\xE1m prvkov.",e()}}return a}function jf(n,t){let e=xa(n),i=Object.fromEntries(e.map(l=>[l.key,l])),s=Vn(),r=[],o={},a={};return ct.SP.list.forEach(l=>{if(l.pr)return;let u=i[l.key],h=s.ty[l.t];if(!u||!h)return;let f=Math.round(u.at[0]/50)+","+Math.round(u.at[1]/50),c=a[f]=(a[f]||0)+1,d=t*.32,m=(c-1)*d*2.6,x=[u.at[0]-u.X[0]*(d*1.6+m),u.at[1]-u.X[1]*(d*1.6+m)];r.push(`<g class="sps" data-spid="${Ht(l.id)}">${gh(h.g,x[0],-x[1],d,ct.sel===l.id?"#E8730C":null)}<text x="${(x[0]+d*1.2).toFixed(1)}" y="${(-x[1]-d*1.1).toFixed(1)}" font-size="${(t*.42).toFixed(0)}" fill="${mh[h.g]||"#333"}" stroke="#fff" stroke-width="${(t*.1).toFixed(0)}" paint-order="stroke">${Ht(l.t)}${l.n>1?" \xD7"+l.n:""}</text></g>`),o[l.t]=(o[l.t]||0)+(l.n||1)}),{svg:r.join(""),used:o}}function Yf(n){let t=Vn(),e=Object.keys(n).sort((i,s)=>i.localeCompare(s,"sk",{numeric:!0}));return e.length?`<div class="vzk-leg"><b>Spoje</b>${e.map(i=>{let s=t.ty[i];return`<div>${wa(s?s.g:"I",16)}<b>${Ht(i)}</b> ${n[i]}\xD7<span>${Ht(s?s.it.map(r=>r.n+"\xD7 "+((t.pr[r.pr]||{}).sk||r.pr)).join(" + "):"")}</span></div>`}).join("")}</div>`:""}function zh(n,t,e){let i=Vn(),s=Rf(ct.SP,i),r=xa(t),o=new Set(r.map(h=>h.key)),a=ct.SP.list.filter(h=>!h.pr&&!o.has(h.key)).length,l=Object.fromEntries(ma);n.innerHTML=`<div class="vzk-chk vzk-spv">${ct.SP.list.length?"":"<p>Zatia\u013E \u017Eiadne spoje. V <b>3D</b> zapni tla\u010Didlo <b>Spoje</b>, vyber prostriedok alebo typ spoja a klikni na prvok.</p>"}
    ${a?`<p class="err">${a} spojov stratilo miesto (strecha sa zmenila) \u2013 v 3D sa nezobrazia, vo v\xFDpise ost\xE1vaj\xFA.</p>`:""}
    <h3>V\xFDpis kovania a spojovacieho materi\xE1lu \u2013 mont\xE1\u017E</h3>
    <table class="vzk-tab"><thead><tr><th>Detail</th><th>Symbol</th><th class="r">Po\u010Det</th><th>Rozpis prostriedkov na 1 symbol</th></tr></thead><tbody>${s.mont.map(h=>`<tr><td><b>${Ht(h.t)}</b></td><td>${wa(h.ty?h.ty.g:"I")}</td><td class="r">${h.n}</td><td>${Ht(h.ty?h.ty.it.map(f=>f.n+"\xD7 "+((i.pr[f.pr]||{}).sk||f.pr)).join(" + "):"typ ch\xFDba v datab\xE1ze")}</td></tr>`).join("")||'<tr><td colspan="4">\u2013</td></tr>'}</tbody></table>
    ${s.loose.length?`<h3>Jednotlivo polo\u017Een\xE9 prostriedky</h3><table class="vzk-tab"><thead><tr><th>Polo\u017Eka</th><th class="r">Po\u010Det</th></tr></thead><tbody>${s.loose.map(h=>`<tr><td>${Ht(h.p.sk)}</td><td class="r">${h.n}</td></tr>`).join("")}</tbody></table>`:""}
    <h3>V\xFDpis kovania a spojovacieho materi\xE1lu \u2013 sklad</h3>
    <table class="vzk-tab"><thead><tr><th>Skupina</th><th>Polo\u017Eka</th><th>Polo\u017Eka (HU)</th><th class="r">Po\u010Det</th></tr></thead><tbody>${s.rows.map(h=>`<tr><td>${Ht(l[h.p.g]||h.p.g)}</td><td>${Ht(h.p.sk)}</td><td>${Ht(h.p.hu||"")}</td><td class="r">${h.n}</td></tr>`).join("")||'<tr><td colspan="4">\u2013</td></tr>'}
      ${s.plyn?`<tr><td>Doplnky</td><td>Plyn (n\xE1pl\u0148 na ${s.konv} konvexov, 1 n\xE1pl\u0148 / 1250 ks)</td><td>G\xE1z</td><td class="r">${s.plyn}</td></tr>`:""}</tbody></table>
    <p class="vzk-note"><button data-sp="db">Datab\xE1za spojov\u2026</button> \xB7 ${e?'<button data-sp="3d">Klada\u0165 spoje v 3D</button>':""}</p></div>`,n.querySelector('[data-sp="db"]').onclick=()=>Zf(()=>zh(n,t,e));let u=n.querySelector('[data-sp="3d"]');u&&(u.onclick=e)}var os="ty",fe=null;function Zf(n){let t=document.getElementById("vzk-spdb");t&&t.remove(),t=document.createElement("div"),t.id="vzk-spdb",t.className="vzk-ov",document.body.appendChild(t);let e=()=>{t.remove(),fe=null,n&&n()},i=()=>{let o=Vn(),a=Qs(o),l=Object.values(o.pr).sort((f,c)=>f.g.localeCompare(c.g)||f.sk.localeCompare(c.sk,"sk",{numeric:!0})),u=f=>l.map(c=>`<option value="${Ht(c.id)}"${c.id===f?" selected":""}>${Ht(c.sk)}</option>`).join(""),h=`<div class="vzk-dlg"><div class="hd"><b>Datab\xE1za spojov</b><span>spolo\u010Dn\xE1 pre v\u0161etky z\xE1kazky (\u0161abl\xF3na kancel\xE1rie)</span><button data-db="x">\u2715</button></div>
      <div class="tabs"><button data-dbt="ty" class="${os==="ty"?"on":""}">Typy spojov (${a.length})</button><button data-dbt="pr" class="${os==="pr"?"on":""}">Prostriedky (${l.length})</button></div><div class="bd">`;if(os==="ty")if(fe){let f=fe;h+=`<div class="ed"><div class="row"><label>K\xF3d <input data-e="id" value="${Ht(f.id)}" size="6"${f._old?" disabled":""}></label><label>Skupina <select data-e="g">${fa.map(([c,d])=>`<option value="${c}"${f.g===c?" selected":""}>${c} \u2013 ${Ht(d)}</option>`).join("")}</select></label>
          <label>Kladie sa <select data-e="kd">${Object.entries(pa).map(([c,d])=>`<option value="${c}"${f.kd===c?" selected":""}>${Ht(d)}</option>`).join("")}</select></label><label class="w">Popis <input data-e="sk" value="${Ht(f.sk||"")}"></label></div>
          <table class="vzk-tab"><thead><tr><th class="r">Po\u010Det na 1 symbol</th><th>Prostriedok</th><th></th></tr></thead><tbody>${f.it.map((c,d)=>`<tr><td class="r"><input data-ei="${d}" data-k="n" value="${c.n}" size="3"></td><td><select data-ei="${d}" data-k="pr">${u(c.pr)}</select></td><td><button data-eidel="${d}">\u2715</button></td></tr>`).join("")}</tbody></table>
          <div class="row"><button data-e="add">\uFF0B prostriedok</button></div>
          <p class="nn">Presn\xE9 kladenie ka\u017Ed\xE9ho kusu v 3D (editor detailu) pribudne v \u010Fal\u0161om kroku \u2013 zatia\u013E program kusy rozlo\u017E\xED s\xE1m pod\u013Ea skupiny a miesta spoja.</p>
          <div class="row"><button class="pri" data-e="save">Ulo\u017Ei\u0165</button><button data-e="cancel">Zru\u0161i\u0165</button>${f._old&&Sf(f.id)&&o.ty[f.id].own?'<button data-e="reset">P\xF4vodn\xE9 z katal\xF3gu</button>':""}${f._old?'<button data-e="del" class="dg">Zmaza\u0165 typ</button>':""}</div></div>`}else h+='<div class="row"><button class="pri" data-db="newty">\uFF0B Nov\xFD typ spoja</button><span class="nn">Klik na typ = upravi\u0165. Zmena plat\xED pre v\u0161etky z\xE1kazky.</span></div><table class="vzk-tab"><thead><tr><th>K\xF3d</th><th></th><th>Popis</th><th>Kladie sa</th><th>Prostriedky na 1 symbol</th></tr></thead><tbody>'+a.map(f=>`<tr data-dbty="${Ht(f.id)}" class="ck"><td><b>${Ht(f.id)}</b>${f.own?' <i class="own">upraven\xE9</i>':""}</td><td>${wa(f.g)}</td><td>${Ht(f.sk||"")}</td><td>${Ht(pa[f.kd]||"")}</td><td>${Ht(f.it.map(c=>c.n+"\xD7 "+((o.pr[c.pr]||{}).sk||c.pr)).join(" + "))}</td></tr>`).join("")+"</tbody></table>";else if(fe){let f=fe;h+=`<div class="ed"><div class="row"><label class="w">N\xE1zov SK <input data-e="sk" value="${Ht(f.sk||"")}"></label><label class="w">N\xE1zov HU <input data-e="hu" value="${Ht(f.hu||"")}"></label></div>
          <div class="row"><label>Skupina <select data-e="g">${ma.map(([c,d])=>`<option value="${c}"${f.g===c?" selected":""}>${Ht(d)}</option>`).join("")}</select></label><label>Tvar <select data-e="k">${vh.map(([c,d])=>`<option value="${c}"${f.k===c?" selected":""}>${Ht(d)}</option>`).join("")}</select></label>
          ${["d","l","a","b","w","h","t"].map(c=>`<label>${{d:"\xD8 d",l:"d\u013A\u017Eka l",a:"rameno a",b:"rameno b",w:"\u0161\xEDrka w",h:"v\xFD\u0161ka h",t:"hr\xFAbka t"}[c]} <input data-e="${c}" value="${f[c]??""}" size="4"></label>`).join("")}</div>
          <div class="row"><button class="pri" data-e="save">Ulo\u017Ei\u0165</button><button data-e="cancel">Zru\u0161i\u0165</button>${f._old?'<button data-e="del" class="dg">Zmaza\u0165</button>':""}</div></div>`}else h+='<div class="row"><button class="pri" data-db="newpr">\uFF0B Nov\xFD prostriedok</button><span class="nn">Rozmery v mm \u2013 pod\u013Ea nich sa kus kresl\xED v 3D.</span></div><table class="vzk-tab"><thead><tr><th>Skupina</th><th>N\xE1zov</th><th>N\xE1zov HU</th><th>Tvar</th><th>Rozmery</th></tr></thead><tbody>'+l.map(f=>`<tr data-dbpr="${Ht(f.id)}" class="ck"><td>${Ht((ma.find(c=>c[0]===f.g)||[0,f.g])[1])}</td><td>${Ht(f.sk)}${f.own?' <i class="own">upraven\xE9</i>':""}</td><td>${Ht(f.hu||"")}</td><td>${Ht((vh.find(c=>c[0]===f.k)||[0,f.k])[1])}</td><td>${["d","l","a","b","w","h","t"].filter(c=>f[c]!=null).map(c=>c+" "+f[c]).join(", ")}</td></tr>`).join("")+"</tbody></table>";t.innerHTML=h+"</div></div>",r()},s=o=>{let a=t.querySelector(`[data-e="${o}"]`);return a?a.value:void 0},r=()=>{t.querySelector('[data-db="x"]').onclick=e,t.onclick=h=>{h.target===t&&e()},t.querySelectorAll("[data-dbt]").forEach(h=>h.onclick=()=>{os=h.dataset.dbt,fe=null,i()});let o=t.querySelector('[data-db="newty"]');o&&(o.onclick=()=>{let h=Vn(),f=1;for(;h.ty["I"+String(f).padStart(2,"0")];)f++;fe={id:"I"+String(f).padStart(2,"0"),g:"I",kd:"*",sk:"",it:[{pr:"THT8-120",n:2}]},i()});let a=t.querySelector('[data-db="newpr"]');if(a&&(a.onclick=()=>{fe={id:"P"+Date.now().toString(36).toUpperCase(),sk:"",hu:"",g:"sp",k:"tht",d:8,l:120},i()}),t.querySelectorAll("[data-dbty]").forEach(h=>h.onclick=()=>{fe=Object.assign(JSON.parse(JSON.stringify(Vn().ty[h.dataset.dbty])),{_old:!0}),i()}),t.querySelectorAll("[data-dbpr]").forEach(h=>h.onclick=()=>{fe=Object.assign(JSON.parse(JSON.stringify(Vn().pr[h.dataset.dbpr])),{_old:!0}),i()}),!fe)return;let l=()=>{os==="ty"?(["id","g","kd","sk"].forEach(h=>{let f=s(h);f!=null&&(fe[h]=h==="id"?f.trim().toUpperCase():f)}),t.querySelectorAll("[data-ei]").forEach(h=>{let f=fe.it[+h.dataset.ei];f&&(f[h.dataset.k]=h.dataset.k==="n"?Math.max(0,Math.round(+String(h.value).replace(",",".")||0)):h.value)})):(["sk","hu","g","k"].forEach(h=>{fe[h]=s(h)}),["d","l","a","b","w","h","t"].forEach(h=>{let f=String(s(h)||"").replace(",",".").trim();f===""?delete fe[h]:fe[h]=+f}))},u=(h,f)=>{let c=t.querySelector(`[data-e="${h}"]`);c&&(c.onclick=f)};u("cancel",()=>{fe=null,i()}),u("add",()=>{l(),fe.it.push({pr:"THT8-120",n:1}),i()}),t.querySelectorAll("[data-eidel]").forEach(h=>h.onclick=()=>{l(),fe.it.splice(+h.dataset.eidel,1),i()}),u("save",()=>{if(l(),os==="ty"){if(!fe.id)return;let h=Object.assign({},fe);delete h._old,h.it=h.it.filter(f=>f.pr&&f.n>0),yh(h)}else{if(!fe.sk)return;let h=Object.assign({},fe);delete h._old,Mf(h)}fe=null,i()}),u("del",()=>{os==="ty"?bf(fe.id):Ef(fe.id),fe=null,i()}),u("reset",()=>{wf(fe.id),fe=null,i()})};i()}var Br=null;async function Kf(){return Br||(Br=await import("./pdf-RF4HLOC4.js"),Br.GlobalWorkerOptions.workerSrc=new URL("./pdf.worker.min.mjs",import.meta.url).href,Br)}var Me=n=>String(n??"").replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Xe=(n,t=0)=>n==null||!isFinite(n)?"\u2013":(Math.round(n*10**t)/10**t).toLocaleString("sk-SK",{minimumFractionDigits:t,maximumFractionDigits:t}),Ii=n=>[...new Set(n)],r_=[5,10,15,20,25,30,40,50,60,75,100,150,200],qf=n=>{let t=/^([A-Z]*)(\d*)/.exec(n||"");return(t[1]==="O"?0:t[1]==="U"?1:t[1]?3:2)*1e3+(+t[2]||0)};function Jf(n){let t=n.mem.filter(s=>!s.ply),e=n.S&&n.S.ply||1,i=[];return t.forEach(s=>{let r=i.find(o=>o.label===s.label);r||i.push(r={label:s.label,kind:s.kind||"",b:s.b,h:s.h,grade:s.grade||"",L:[],LC:[],bev:[],ang:[],n:0}),r.n+=e,r.L.push(Math.round(s.dim.len)),s.dim.lenC!=null&&r.LC.push(Math.round(s.dim.lenC)),(s.ukos||[]).forEach(o=>r.bev.push(Math.round(o.ang*10)/10)),(s.rez||[]).forEach(o=>r.ang.push(Math.round(o.ang*10)/10))}),i.sort((s,r)=>qf(s.label)-qf(r.label))}function o_(n){let t={};return(n.plates||[]).forEach(e=>{let i=(e.gauge||"")+" "+(e.type||"")+" "+Xe(e.w)+"\xD7"+Xe(e.l);t[i]=(t[i]||0)+2*(n.S&&n.S.ply||1)/(n.S&&n.S.ply||1)}),Object.entries(t).map(([e,i])=>({k:e,n:i}))}var Ih=(n,t,e,i)=>n.map(s=>(e+s[0]/t).toFixed(2)+","+(i-s[1]/t).toFixed(2)).join(" ");function a_(n,t,e={}){let r=n.mem.filter(P=>!P.ply),o=r.flatMap(P=>P.dim.out);if(!o.length)return"";let a=o.map(P=>P[0]),l=o.map(P=>P[1]),u=Math.min(...a),h=Math.max(...a),f=Math.min(...l),c=Math.max(...l),d=h-u,m=c-f,x={x:16,y:18,w:388,h:128},g=Math.max(d/x.w,m/x.h),p=r_.find(P=>P>=g)||Math.ceil(g),_=x.x+(x.w-d/p)/2-u/p,v=x.y+(x.h+m/p)/2+f/p+4,y=[],S=(P,X,z)=>`<line x1="${(_+P[0]/p).toFixed(2)}" y1="${(v-P[1]/p).toFixed(2)}" x2="${(_+X[0]/p).toFixed(2)}" y2="${(v-X[1]/p).toFixed(2)}" ${z}/>`,k=(P,X,z,ft="")=>`<text x="${(_+P[0]/p).toFixed(2)}" y="${(v-P[1]/p).toFixed(2)}" font-size="${z}" ${ft}>${Me(X)}</text>`;r.forEach(P=>y.push(`<polygon points="${Ih(P.dim.out,p,_,v)}" fill="#F3E6C9" stroke="#3A2E1E" stroke-width=".25"/>`));let R=o_(n),L={};R.forEach((P,X)=>{L[P.k]=X+1}),(n.plates||[]).forEach(P=>{let X=(P.a||0)*Math.PI/180,z=[Math.cos(X),Math.sin(X)],ft=[-z[1],z[0]],pt=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([Tt,bt])=>[P.at[0]+Tt*P.l/2*z[0]+bt*P.w/2*ft[0],P.at[1]+Tt*P.l/2*z[1]+bt*P.w/2*ft[1]]);y.push(`<polygon points="${Ih(pt,p,_,v)}" fill="#C9D1D7" fill-opacity=".85" stroke="#3E4A55" stroke-width=".2"/>`)}),r.forEach(P=>{let X=[P.dim.out.reduce((z,ft)=>z+ft[0],0)/P.dim.out.length,P.dim.out.reduce((z,ft)=>z+ft[1],0)/P.dim.out.length];y.push(`<text x="${(_+X[0]/p).toFixed(2)}" y="${(v-X[1]/p).toFixed(2)}" font-size="3" font-weight="700" text-anchor="middle" dominant-baseline="middle" fill="#14202A" stroke="#F3E6C9" stroke-width=".9" paint-order="stroke">${Me(P.label)}</text>`)});let w=P=>{let X=Ii(P.map(Math.round)).sort((ft,pt)=>ft-pt),z=[];return X.forEach(ft=>{(!z.length||ft-z[z.length-1]>=80)&&z.push(ft)}),z},M=n.plates||[],O=f+m*.25,A=c-m*.25,D=w(M.filter(P=>P.at[1]<=O).map(P=>P.at[0]).concat([u,h])),W=w(M.filter(P=>P.at[1]>O).map(P=>P.at[0])),N=f-7*p,T=f-13*p,G=(P,X,z,ft)=>S([P,z],[X,z],'stroke="#1F5FA8" stroke-width=".18"')+S([P,z-1.2*p],[P,z+1.2*p],'stroke="#1F5FA8" stroke-width=".18"')+S([X,z-1.2*p],[X,z+1.2*p],'stroke="#1F5FA8" stroke-width=".18"')+((X-P)/p>6?`<text x="${(_+(P+X)/2/p).toFixed(2)}" y="${(v-z/p-.8).toFixed(2)}" font-size="2.3" text-anchor="middle" fill="#1F5FA8">${Me(ft)}</text>`:"");for(let P=1;P<D.length;P++)y.push(G(D[P-1],D[P],N,Xe(D[P]-D[P-1])));if(W.length>1){let P=c+6*p,X=[u,...W,h].filter((z,ft,pt)=>!ft||z-pt[ft-1]>=80);for(let z=1;z<X.length;z++)y.push(G(X[z-1],X[z],P,Xe(X[z]-X[z-1])))}y.push(G(u,h,T,Xe(d)));let Y=u-8*p;y.push(S([Y,f],[Y,c],'stroke="#1F5FA8" stroke-width=".18"')+S([Y-1.2*p,f],[Y+1.2*p,f],'stroke="#1F5FA8" stroke-width=".18"')+S([Y-1.2*p,c],[Y+1.2*p,c],'stroke="#1F5FA8" stroke-width=".18"')),y.push(`<text x="${(_+Y/p-1).toFixed(2)}" y="${(v-(f+c)/2/p).toFixed(2)}" font-size="2.3" text-anchor="middle" fill="#1F5FA8" transform="rotate(-90 ${(_+Y/p-1).toFixed(2)} ${(v-(f+c)/2/p).toFixed(2)})">${Xe(m)}</text>`),(n.F.site||[]).forEach(P=>y.push(`<polygon points="${Ih(P,p,_,v)}" fill="none" stroke="#E07B00" stroke-width=".35" stroke-dasharray="1.5 .8"/>`));let J=Jf(n),st=160,rt=[["Poz.",14],["Druh",34],["Prierez",22],["Trieda",16],["ks",10],["Celkov\xE1",22],["Stredov\xE1",22],["Uhly rezov \xB0",58],["\xDAkos \xB0",30]],et=16,yt=rt.map(([P,X])=>{let z=`<text x="${et+1.2}" y="${st+3.6}" font-size="2.6" font-weight="700">${P}</text>`;return et+=X,z}).join(""),U=rt.reduce((P,X)=>P+X[1],0),Q=Math.min(4.6,(283-st-6)/Math.max(1,J.length+1)),nt=J.map((P,X)=>{let z=st+5.5+(X+1)*Q-1.2,ft=16,pt=[P.label,P.kind,(P.b||"\u2013")+"\xD7"+(P.h||"\u2013"),P.grade,P.n,Ii(P.L).map(Tt=>Xe(Tt)).join("/"),Ii(P.LC).map(Tt=>Xe(Tt)).join("/")||"\u2013",Ii(P.ang).sort((Tt,bt)=>Tt-bt).map(Tt=>Xe(Tt,1)).join(", "),Ii(P.bev).map(Tt=>Xe(Tt,1)).join(", ")||""];return(X%2?`<rect x="16" y="${(z-Q+1.3).toFixed(2)}" width="${U}" height="${Q.toFixed(2)}" fill="#F2F4F6"/>`:"")+pt.map((Tt,bt)=>{let At=`<text x="${(ft+1.2).toFixed(2)}" y="${z.toFixed(2)}" font-size="${Math.min(2.5,Q*.62).toFixed(2)}"${bt===0?' font-weight="700"':""}>${Me(String(Tt??""))}</text>`;return ft+=rt[bt][1],At}).join("")}).join("");y.push(`<rect x="16" y="${st}" width="${U}" height="5.5" fill="#E4E8EC"/>${yt}${nt}<rect x="16" y="${st}" width="${U}" height="${(5.5+J.length*Q+1).toFixed(2)}" fill="none" stroke="#3A4650" stroke-width=".25"/>`);let tt=16+U+8,_t=408-tt;y.push(`<rect x="${tt}" y="${st}" width="${_t}" height="5.5" fill="#E4E8EC"/><text x="${tt+1.2}" y="${st+3.6}" font-size="2.6" font-weight="700">Sty\u010Dn\xEDkov\xE9 dosky (obojstranne)</text><text x="${tt+_t-1.2}" y="${st+3.6}" font-size="2.6" font-weight="700" text-anchor="end">ks/v\xE4z.</text>`),R.forEach((P,X)=>y.push(`<text x="${tt+1.2}" y="${st+9.5+X*4.2}" font-size="2.5">${Me(P.k)}</text><text x="${tt+_t-1.2}" y="${st+9.5+X*4.2}" font-size="2.5" text-anchor="end">${P.n}</text>`)),y.push(`<rect x="${tt}" y="${st}" width="${_t}" height="${7+R.length*4.2}" fill="none" stroke="#3A4650" stroke-width=".25"/>`);let j=258,K=251,lt=(P,X,z,ft=j,pt=150)=>`<text x="${ft+2}" y="${K+P}" font-size="2" fill="#5D6873">${Me(X)}</text><text x="${ft+2}" y="${K+P+4.2}" font-size="3.2" font-weight="600">${Me(z)}</text>`;return y.push(`<rect x="${j}" y="${K}" width="150" height="34" fill="#fff" stroke="#1D2329" stroke-width=".4"/>
    <line x1="${j}" y1="${K+11}" x2="${j+150}" y2="${K+11}" stroke="#1D2329" stroke-width=".25"/><line x1="${j}" y1="${K+22.5}" x2="${j+150}" y2="${K+22.5}" stroke="#1D2329" stroke-width=".25"/>
    <line x1="${j+75}" y1="${K+11}" x2="${j+75}" y2="${K+34}" stroke="#1D2329" stroke-width=".25"/><line x1="${j+112}" y1="${K+11}" x2="${j+112}" y2="${K+34}" stroke="#1D2329" stroke-width=".25"/>
    <text x="${j+3}" y="${K+7.4}" font-size="5" font-weight="800" fill="#2F6B48">TECTUM</text><text x="${j+29}" y="${K+7.4}" font-size="5" font-weight="500" fill="#1D2329">NOVUM</text><text x="${j+147}" y="${K+4.5}" font-size="2" text-anchor="end" fill="#5D6873">V\xFDrobn\xFD v\xFDkres v\xE4zn\xEDka</text><text x="${j+147}" y="${K+9}" font-size="3.4" font-weight="700" text-anchor="end">${Me(e.zk||t.job||"")}${e.place?" \xB7 "+Me(e.place):""}</text>
    <text x="${j+2}" y="${K+14}" font-size="2" fill="#5D6873">Typ v\xE4zn\xEDka</text><text x="${j+2}" y="${K+20.5}" font-size="6" font-weight="800">${Me(n.mark)}</text><text x="${j+30}" y="${K+20.5}" font-size="3.4" font-weight="600">${n.count} ks${(n.S&&n.S.ply)>1?" \xB7 "+n.S.ply+"\xD7 vrstva":""}</text>
    <text x="${j+77}" y="${K+14}" font-size="2" fill="#5D6873">D\u013A\u017Eka \xD7 v\xFD\u0161ka</text><text x="${j+77}" y="${K+19.5}" font-size="3.2" font-weight="600">${Xe(d)} \xD7 ${Xe(m)}</text>
    <text x="${j+114}" y="${K+14}" font-size="2" fill="#5D6873">Mierka</text><text x="${j+114}" y="${K+19.5}" font-size="3.2" font-weight="600">1:${p}</text>
    <text x="${j+2}" y="${K+25.5}" font-size="2" fill="#5D6873">Projekt</text><text x="${j+2}" y="${K+31}" font-size="2.9" font-weight="600">${Me(String(e.title||t.meta&&(t.meta.TextValue0||"")||"").slice(0,44))}</text>
    <text x="${j+77}" y="${K+25.5}" font-size="2" fill="#5D6873">Vypracoval</text><text x="${j+77}" y="${K+31}" font-size="2.9" font-weight="600">${Me(e.by||"")}</text>
    <text x="${j+114}" y="${K+25.5}" font-size="2" fill="#5D6873">D\xE1tum \xB7 list</text><text x="${j+114}" y="${K+31}" font-size="2.9" font-weight="600">${Me(e.date||"")} \xB7 ${Me(e.page||"")}</text>`),`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 297" width="420mm" height="297mm" font-family="Arial, Helvetica, sans-serif"><rect x="0" y="0" width="420" height="297" fill="#fff"/><rect x="8" y="8" width="404" height="281" fill="none" stroke="#1D2329" stroke-width=".5"/>${y.join("")}</svg>`}function l_(n){let t=[];return n.types.forEach(e=>Jf(e).forEach(i=>{Ii(i.L).forEach(r=>{let o=i.L.filter(a=>a===r).length/Math.max(1,i.L.length)*i.n*e.count;t.push({sec:(i.b||0)+"\xD7"+(i.h||0),b:i.b||0,h:i.h||0,grade:i.grade,len:r,n:Math.round(o),typ:e.mark,pos:i.label,ang:Ii(i.ang).sort((a,l)=>a-l).map(a=>Xe(a,1)).join(", "),bev:Ii(i.bev).map(a=>Xe(a,1)).join(", ")})})})),t.sort((e,i)=>e.b-i.b||e.h-i.h||String(e.grade).localeCompare(String(i.grade))||i.len-e.len||e.typ.localeCompare(i.typ,"sk",{numeric:!0}))}function c_(n,t={}){let e=l_(n),i={};e.forEach(o=>{let a=o.sec+" "+o.grade;i[a]=(i[a]||0)+o.n*o.len/1e3});let s="",r=e.map(o=>{let a=o.sec+" "+o.grade,l=a!==s?`<tr class="h"><td colspan="7">${Me(o.sec)} mm \xB7 ${Me(o.grade||"")} \u2014 spolu ${Xe(i[a],1)} bm</td></tr>`:"";return s=a,l+`<tr><td>${Me(o.typ)}</td><td><b>${Me(o.pos)}</b></td><td class="r">${Xe(o.len)}</td><td class="r">${o.n}</td><td>${Me(o.ang)}</td><td>${Me(o.bev)}</td><td class="r">${Xe(o.n*o.len/1e3,2)}</td></tr>`}).join("");return`<div class="saw"><h1>Rezac\xED zoznam \xB7 ${Me(t.zk||n.job||"")}</h1><p>${Me(t.title||"")} \xB7 ${n.types.length} typov, ${n.types.reduce((o,a)=>o+a.count,0)} v\xE4zn\xEDkov \xB7 ${Me(t.date||"")}</p>
    <table><thead><tr><th>Typ</th><th>Poz.</th><th class="r">D\u013A\u017Eka mm</th><th class="r">ks</th><th>Uhly rezov \xB0</th><th>\xDAkos \xB0</th><th class="r">bm</th></tr></thead><tbody>${r}</tbody></table></div>`}function Qf(n,t,e={}){let i=n.types.filter(a=>!t||t.includes(a.mark)),s=i.length+(t?0:1),r=i.map((a,l)=>`<section class="pg">${a_(a,n,{...e,page:l+1+"/"+s})}</section>`).join("")+(t?"":`<section class="pg a4">${c_(n,e)}</section>`),o=window.open("","_blank");if(!o){alert("Prehliada\u010D zablokoval nov\xE9 okno \u2013 povo\u013E vyskakovacie okn\xE1 pre Tectum.");return}o.document.write(`<!doctype html><html lang="sk"><head><meta charset="utf-8"><title>V\xFDrobn\xE9 v\xFDkresy ${Me(e.zk||n.job||"")}</title><style>
    @page{size:A3 landscape;margin:0}html,body{margin:0;background:#888}.pg{width:420mm;height:297mm;margin:10px auto;background:#fff;page-break-after:always;overflow:hidden}.pg svg{display:block;width:420mm;height:297mm}.pg.a4{height:auto;overflow:visible;page-break-after:auto}
    .saw{padding:14mm 16mm;font:10pt Arial,sans-serif;color:#1d2329}.saw h1{font-size:16pt;margin:0 0 2mm}.saw p{margin:0 0 5mm;color:#5d6873}.saw table{width:100%;border-collapse:collapse;font-size:9pt}.saw th,.saw td{padding:1.2mm 2mm;border-bottom:.2mm solid #d5dbe0;text-align:left}.saw th{background:#e4e8ec}.saw .r{text-align:right}.saw tr.h td{background:#f1f4f2;font-weight:700;padding-top:2.4mm}
    @media print{html,body{background:#fff}.pg{margin:0}.bar{display:none}}.bar{position:sticky;top:0;background:#1d2329;color:#fff;padding:8px 14px;font:14px Arial;display:flex;gap:10px;align-items:center}.bar button{font:inherit;padding:6px 12px;border-radius:6px;border:0;cursor:pointer}</style></head>
    <body><div class="bar"><b>V\xFDrobn\xE9 v\xFDkresy ${Me(e.zk||n.job||"")}</b><span>${i.length} ${i.length===1?"list":"listov"}${t?"":" + rezac\xED zoznam"}</span><span style="flex:1"></span><button onclick="print()">Tla\u010Di\u0165 / ulo\u017Ei\u0165 PDF</button></div>${r}</body></html>`),o.document.close()}function tp(n,t){let e=["0","SECTION","2","ENTITIES"],i=n.types.filter(a=>!t||t.includes(a.mark)),s=0,r=(a,l,u,h)=>{e.push("0","POLYLINE","8",l,"66","1","70","1"),a.forEach(f=>e.push("0","VERTEX","8",l,"10",(f[0]+u).toFixed(2),"20",(f[1]+h).toFixed(2))),e.push("0","SEQEND","8",l)},o=(a,l,u,h,f,c)=>e.push("0","TEXT","8",h,"10",(a[0]+f).toFixed(2),"20",(a[1]+c).toFixed(2),"40",String(u),"1",String(l).normalize("NFD").replace(/[̀-ͯ]/g,""));return i.forEach(a=>{let l=a.mem.filter(p=>!p.ply),u=l.flatMap(p=>p.dim.out);if(!u.length)return;let h=u.map(p=>p[1]),f=u.map(p=>p[0]),c=Math.min(...h),d=Math.max(...h),m=Math.min(...f),x=s-c,g=-m;o([0,d+250],`${a.mark}  ${a.count} ks`,120,"POPIS",g+m,x),l.forEach(p=>{r(p.dim.out,"PRUTY",g,x);let _=[p.dim.out.reduce((v,y)=>v+y[0],0)/p.dim.out.length,p.dim.out.reduce((v,y)=>v+y[1],0)/p.dim.out.length];o([_[0]-30,_[1]-30],p.label,60,"POPIS",g,x)}),(a.plates||[]).forEach(p=>{let _=(p.a||0)*Math.PI/180,v=[Math.cos(_),Math.sin(_)],y=[-v[1],v[0]];r([[-1,-1],[1,-1],[1,1],[-1,1]].map(([S,k])=>[p.at[0]+S*p.l/2*v[0]+k*p.w/2*y[0],p.at[1]+S*p.l/2*v[1]+k*p.w/2*y[1]]),"DOSKY",g,x)}),s+=d-c+1200}),e.push("0","ENDSEC","0","EOF"),e.join(`\r
`)}function ep(n){let t=e=>e?[e.rel,e.t||0,e.s||0]:null;return{pmr:t(n.pmr),mxf:t(n.mxf),vv:t(n.vv),tl:t(n.tl)}}var Dh=(n,t)=>JSON.stringify(n||{})===JSON.stringify(t||{});function np(n){let t={};return n.types.forEach(e=>{let i={};e.mem.forEach(s=>{if(s.ply)return;let r=s.label||"?";(i[r]=i[r]||[]).push(Math.round(s.dim.len))}),Object.values(i).forEach(s=>s.sort((r,o)=>r-o)),t[e.mark]={n:e.count,span:Math.round(e.span),h:Math.round(e.height),mem:i,pl:(e.plates||[]).length}}),t}function ip(n,t){let e=[];return!n||!t||[...new Set([...Object.keys(n),...Object.keys(t)])].sort((s,r)=>s.localeCompare(r,"sk",{numeric:!0})).forEach(s=>{let r=n[s],o=t[s];if(!r){e.push(`nov\xFD typ ${s} (${o.n} ks)`);return}if(!o){e.push(`typ ${s} u\u017E nie je`);return}r.n!==o.n&&e.push(`${s}: po\u010Det ${r.n} \u2192 ${o.n} ks`),Math.abs(r.span-o.span)>1&&e.push(`${s}: d\u013A\u017Eka ${r.span} \u2192 ${o.span} mm`),Math.abs(r.h-o.h)>1&&e.push(`${s}: v\xFD\u0161ka ${r.h} \u2192 ${o.h} mm`),r.pl!==o.pl&&e.push(`${s}: sty\u010Dn\xEDkov\xE9 dosky ${r.pl} \u2192 ${o.pl}`),[...new Set([...Object.keys(r.mem),...Object.keys(o.mem)])].forEach(l=>{let u=(r.mem[l]||[]).join("/"),h=(o.mem[l]||[]).join("/");u!==h&&e.push(`${s} ${l}: ${u||"\u2014"} \u2192 ${h||"\u2014"} mm`)})}),e}async function sp(n){let t=await new Response(new Blob([JSON.stringify(n)]).stream().pipeThrough(new CompressionStream("gzip"))).arrayBuffer(),e=new Uint8Array(t),i="";for(let s=0;s<e.length;s+=32768)i+=String.fromCharCode.apply(null,e.subarray(s,s+32768));return btoa(i)}async function rp(n){let t=await new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip"))).text();return JSON.parse(t)}var ee=n=>String(n??"").replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),ap=n=>typeof n=="string"?n.split("/").map(t=>ze(+t)).join(" / "):ze(n),ze=(n,t=0)=>n==null||!isFinite(n)?"\u2013":(Math.round(n*10**t)/10**t).toLocaleString("sk-SK",{minimumFractionDigits:t,maximumFractionDigits:t}),Lh=n=>{try{return localStorage.getItem(n)||""}catch{return""}},Gr=(n,t)=>{try{localStorage.setItem(n,t)}catch{}},Hr="#1F5FA8",lp="#E9CF97",h_="#F4E6C2",hp="#3A2E1E",u_="#2E7D4F",Oh="#C62828",Ta="#E07B00",Rt={zk:Lh("lnsm_vzk"),busy:!1,msg:"",find:null,used:{},R:null,sel:null,view:Lh("lnsm_vzk_v")||"3d",err:"",brOn:(()=>{try{return JSON.parse(Lh("lnsm_vzk_br")||"{}")||{}}catch{return{}}})()},Nh=new WeakMap,cp=(n,t)=>(Nh.has(t)||Nh.set(t,qs(n,t)),Nh.get(t)),je=null,an=null;async function Vr(n,t){let e=await or("/vaz",{method:"POST",body:JSON.stringify(n)});if(t&&e.ok&&(e.headers.get("Content-Type")||"").startsWith("application/octet-stream"))return e.arrayBuffer();let i=await e.json().catch(()=>({error:"neplatn\xE1 odpove\u010F servera ("+e.status+")"}));if(i.error)throw new Error(i.error);return i}var Aa=n=>Vr({op:"file",p:n},!0);Ff(n=>Vr(n));function d_(n,t){let e=n.files||[],i=m=>m.rel.toLowerCase(),s=m=>m.slice().sort((x,g)=>g.t-x.t)[0]||null,r=m=>/(^|\/)0?5[_ ]/.test(m.rel),o=m=>/(^|\/)0?6[_ ]/.test(m.rel),a=e.filter(m=>/\.pmr$/i.test(m.rel)),l=a.filter(r);l.length&&(a=l);let u=a.filter(m=>/pamir/i.test(m.rel));u.length&&(a=u);let h=a.filter(m=>m.rel.split("/").pop().toUpperCase().replace(/\.PMR$/,"")===t),f=h.length?s(h):s(a),c=e.filter(o),d=c.filter(m=>/\.pdf$/i.test(m.rel));return{pmr:f,pmrAll:a,mxf:s(c.filter(m=>/\.mxf$/i.test(m.rel))),vv:s(d.filter(m=>/vyrob|výrob/i.test(m.rel.split("/").pop()))),tl:s(d.filter(m=>/trusslist/i.test(i(m))&&!/montaz/i.test(i(m)))),tlm:s(d.filter(m=>/trusslist.*montaz/i.test(i(m)))),vk:d.filter(m=>/výkres krovu|vykres krovu/i.test(m.rel)),v3d:s(d.filter(m=>/3d v[ýy]kres/i.test(m.rel))),plr:s(d.filter(m=>/plr/i.test(m.rel.split("/").pop()))),mat:s(c.filter(m=>/material.*\.xlsx$/i.test(i(m)))),laser:c.filter(m=>/laser\/.*\.dxf$/i.test(i(m)))}}var f_=[["find","H\u013Ead\xE1m z\xE1kazku v OneDrive"],["copy","Ulo\u017Een\xE1 k\xF3pia modelu"],["pmr","Pamir (.pmr) \u2013 tvar a rozmiestnenie"],["mxf","MXF \u2013 presn\xE9 tvary pr\xFAtov"],["vv","V\xFDrobn\xFD v\xFDkres \u2013 d\u013A\u017Eky a po\u010Dty"],["tl","TrussList \u2013 po\u010Dty kusov"],["build","Stavba modelu a kontrola"],["sp","Spoje z\xE1kazky"],["save","Uklad\xE1m k\xF3piu modelu"]];function p_(){Rt.steps=f_.map(([n,t])=>({k:n,n:t,st:"wait",t:"",f:0})),Rt.t0=Date.now()}function ce(n,t,e,i){let s=(Rt.steps||[]).find(r=>r.k===n);s&&(t&&(s.st=t),e!=null&&(s.t=e),s.f=i??(t==="ok"||t==="skip"?1:s.f),g_())}function m_(){let n=Rt.steps||[];return n.length?Math.round(n.reduce((t,e)=>t+(e.st==="ok"||e.st==="skip"||e.st==="err"?1:e.st==="run"?Math.min(.95,e.f||.15):0),0)/n.length*100):0}function Uh(){let n=Rt.steps||[],t=m_(),e={wait:'<i class="w"></i>',run:'<i class="r"></i>',ok:'<i class="o">\u2713</i>',skip:'<i class="s">\u2013</i>',err:'<i class="e">!</i>'};return`<div class="vzk-prog"><div class="vzk-pgh"><b>Na\u010D\xEDtavam z\xE1kazku ${ee(Rt.zk)}</b><span>${t} %</span></div><div class="vzk-pgb"><i style="width:${t}%"></i></div>
    <ul>${n.map(i=>`<li class="${i.st}">${e[i.st]}<span>${ee(i.n)}</span><small>${ee(i.t||"")}</small></li>`).join("")}</ul></div>`}function g_(){let n=je&&je.querySelector(".vzk-prog");n&&(n.outerHTML=Uh())}async function ir(n,t){if(n=String(n||"").replace(/\s+/g,"").toUpperCase(),!(!n||Rt.busy)){Object.assign(Rt,{zk:n,busy:!0,err:"",msg:"",R:null,sel:null,find:null,used:{},diff:null,fromCopy:!1,snapAt:""}),p_(),Gr("lnsm_vzk",n),hi();try{ce("find","run");let e=await Vr({op:"find",zk:n});if(!e.ok)throw new Error(e.msg||"Z\xE1kazka sa nena\u0161la.");let i=d_(e,n);if(Rt.find=e,Rt.used=i,!i.pmr)throw new Error("V prie\u010Dinku "+e.name+" sa nena\u0161iel projekt Pamiru (.pmr v 05_Statika).");ce("find","ok",e.name+" \xB7 "+(e.files||[]).length+" s\xFAborov");let s=ep(i),r=null;ce("copy","run");try{let m=await Vr({op:"model_get",dir:e.dir},!0);m instanceof ArrayBuffer&&(r=await rp(m))}catch(m){console.warn("k\xF3pia",m)}let o=[],a,l=null,u=null,h=null;if(r&&r.v===1&&Dh(r.fp,s)&&!t)ce("copy","ok","podklady sa nezmenili \u2013 model z k\xF3pie ("+String(r.at||"").slice(0,16).replace("T"," ")+")"),{pmr:a,mxf:l,vyr:u,tl:h}=r,Rt.fromCopy=!0,Rt.snapAt=r.at,["pmr","mxf","vv","tl"].forEach(m=>ce(m,"skip",i[m]?"z k\xF3pie":"nen\xE1jden\xE9"));else{if(ce("copy","ok",r?t?"na\u010D\xEDtavam znova z podkladov":"podklady sa zmenili \u2013 na\u010D\xEDtavam znova":"zatia\u013E nie je \u2013 vytvor\xEDm ju"),ce("pmr","run",i.pmr.rel),a=$d(await Gd(await Aa(i.pmr.p),m=>{let x=/(\d+)\s*\/\s*(\d+)/.exec(m);ce("pmr",null,i.pmr.rel+" \xB7 "+m,x?+x[1]/+x[2]:null)})),ce("pmr","ok",i.pmr.rel),i.mxf){ce("mxf","run",i.mxf.rel);try{l=nf(new TextDecoder("utf-8").decode(await Aa(i.mxf.p))),ce("mxf","ok",i.mxf.rel+" \xB7 "+(l.inst||[]).length+" kusov")}catch(m){o.push("MXF: "+m.message),ce("mxf","err",m.message)}}else ce("mxf","skip","nen\xE1jden\xE9 \u2013 tvary z .pmr");if(i.vv||i.tl){let m=await Kf();if(i.vv){ce("vv","run",i.vv.rel);try{u=af(await ch(m,await Aa(i.vv.p))),ce("vv","ok",i.vv.rel)}catch(x){o.push("v\xFDrobn\xFD v\xFDkres: "+x.message),ce("vv","err",x.message)}}else ce("vv","skip","nen\xE1jden\xFD");if(i.tl){ce("tl","run",i.tl.rel);try{h=lf(await ch(m,await Aa(i.tl.p))),ce("tl","ok",i.tl.rel)}catch(x){o.push("TrussList: "+x.message),ce("tl","err",x.message)}}else ce("tl","skip","nen\xE1jden\xFD")}else ce("vv","skip","nen\xE1jden\xFD"),ce("tl","skip","nen\xE1jden\xFD")}ce("build","run");let f=Rt.fromCopy?null:JSON.stringify({pmr:a,mxf:l,vyr:u,tl:h});Rt.R=xf({pmr:a,mxf:l,vyr:u,tl:h}),Rt.warn=o;let c=np(Rt.R),d=Rt.R.types.filter(m=>Rt.R.chk[m.mark].ok).length;if(ce("build","ok",Rt.R.types.length+" typov \xB7 "+Rt.R.types.reduce((m,x)=>m+x.count,0)+" ks \xB7 kontrola "+d+"/"+Rt.R.types.length),r&&!Rt.fromCopy&&r.sum){let m=ip(r.sum,c);Rt.diff={list:m,at:r.at,forced:!!t&&Dh(r.fp,s)}}if(ce("sp","run"),await Bf(n),ct.err?(o.push(ct.err),ce("sp","err",ct.err)):ce("sp","ok",(ct.SP.list||[]).length+" spojov"),Rt.fromCopy)ce("save","skip","netreba \u2013 k\xF3pia je aktu\xE1lna");else{ce("save","run");try{let m=await sp({v:1,at:new Date().toISOString(),zk:n,fp:s,sum:c,...JSON.parse(f)});await Vr({op:"model_put",dir:e.dir,data:m}),ce("save","ok","05_Statika/Tectum/model.json.gz"),Rt.snapAt=new Date().toISOString()}catch(m){ce("save","err",m.message),o.push("K\xF3piu modelu sa nepodarilo ulo\u017Ei\u0165: "+m.message)}}Rt.sel=null}catch(e){console.error(e),Rt.err=e.message||String(e),Rt.msg="";let i=(Rt.steps||[]).find(s=>s.st==="run");i&&(i.st="err",i.t=Rt.err)}Rt.busy=!1,hi()}}function up(n){je=n,hi()}function x_(){let n=Rt.used||{},t=(e,i,s)=>`<span class="vzk-chip${e?" ok":""}" title="${ee(e?Array.isArray(e)?e.map(r=>r.rel).join(`
`):e.rel:"nen\xE1jden\xE9")}">${e?"\u2713":"\u2013"} ${ee(i)}${s?" "+s:""}</span>`;return Rt.find?t(n.pmr,"Pamir .pmr")+t(n.mxf,"MXF")+t(n.vv,"v\xFDrobn\xFD v\xFDkres")+t(n.tl,"TrussList")+t(n.vk&&n.vk.length?n.vk:null,"v\xFDkres krovu")+t(n.v3d,"3D v\xFDkres")+t(n.mat,"materi\xE1l .xlsx")+t(n.laser&&n.laser.length?n.laser:null,"laser DXF",n.laser&&n.laser.length?"("+n.laser.length+")":""):""}function hi(){if(!je||!je.isConnected)return;let n=Rt.R,t=n&&Rt.sel?n.types.find(a=>a.mark===Rt.sel):null,e=`<div class="vzk-top"><label>Z\xE1kazkov\xE9 \u010D\xEDslo <input id="vzk-zk" value="${ee(Rt.zk)}" placeholder="napr. 25ZK004" autocomplete="off" spellcheck="false"></label>
    <button class="pri" id="vzk-go"${Rt.busy?" disabled":""}>Na\u010D\xEDta\u0165</button>
    ${Rt.find?`<span class="vzk-dir" title="${ee(Rt.find.dir)}">${ee(Rt.find.name)}</span>`:""}<span class="vzk-chips">${x_()}</span><span class="vzk-msg">${ee(Rt.msg)}</span></div>`,i="";if(Rt.err)i=`<div class="vzk-empty err">${ee(Rt.err)}</div>${Rt.steps?Uh():""}`;else if(!n&&Rt.busy&&Rt.steps)i=Uh();else if(!n)i=`<div class="vzk-empty">${Rt.busy?"Na\u010D\xEDtavam\u2026":"Zadaj z\xE1kazkov\xE9 \u010D\xEDslo a stla\u010D <b>Na\u010D\xEDta\u0165</b>. Program n\xE1jde prie\u010Dinok z\xE1kazky v OneDrive (pod\u013Ea projektu v Tectume), na\u010D\xEDta projekt Pamiru (05_Statika) a v\xFDrobn\xE9 podklady (06_V\xFDroba) a postav\xED strechu."}</div>`;else{let a=n.chk,l=n.types.filter(f=>a[f.mark].ok).length,u=n.types.map(f=>{let c=a[f.mark];return`<tr data-mk="${ee(f.mark)}" class="${Rt.sel===f.mark?"on":""}"><td><b>${ee(f.mark)}</b></td><td class="r">${f.count}</td><td class="r">${ze(f.span)}</td><td class="r">${ze(f.height)}</td>
      <td class="st ${c.ok?"ok":"bad"}" title="${ee(c.ok?"sed\xED s v\xFDrobn\xFDmi podkladmi":"nesed\xED \u2013 pozri Kontrolu")}">${c.ok?"\u2713":"\u2717"}</td></tr>`}).join(""),h=[["3d","3D"],["plan","P\xF4dorys"],["truss","V\xE4zn\xEDk"],["sp","V\xFDpis spojov"],["chk","Kontrola"]];i=`<div class="vzk-body"><aside class="vzk-side"><div class="vzk-ph">${ee(n.meta.TextValue0||"")} \xB7 ${ee(n.meta.TextValue1||"")}<small>${ee(n.job)} \xB7 Pamir ${ee(String(n.meta.ProgramVersionName||"").split(" ")[0])}</small></div>
        <table class="vzk-list"><thead><tr><th>V\xE4zn\xEDk</th><th class="r">ks</th><th class="r">d\u013A\u017Eka</th><th class="r">v\xFD\u0161ka</th><th title="kontrola s v\xFDrobn\xFDmi podkladmi">\u2713</th></tr></thead><tbody>${u}</tbody></table>
        <div class="vzk-sum">${n.types.reduce((f,c)=>f+c.count,0)} kusov \xB7 ${n.types.length} typov \xB7 kontrola ${l}/${n.types.length}${(Rt.warn||[]).length?'<br><span class="err">'+Rt.warn.map(ee).join("<br>")+"</span>":""}</div>
        <div class="vzk-src">${Rt.fromCopy?`<span>Model z ulo\u017Eenej k\xF3pie \xB7 ${ee(String(Rt.snapAt||"").slice(0,16).replace("T"," "))}</span>`:Rt.snapAt?"<span>K\xF3pia modelu ulo\u017Een\xE1 \xB7 05_Statika/Tectum</span>":""}<button id="vzk-reload" title="Na\u010D\xEDta\u0165 znova z .pmr, MXF a PDF a porovna\u0165 s k\xF3piou">Na\u010D\xEDta\u0165 znova z podkladov</button></div>
        ${Rt.diff?`<div class="vzk-diff${Rt.diff.list.length?" ch":""}"><b>${Rt.diff.list.length?Rt.diff.forced?"Na\u010D\xEDtan\xE9 znova \u2013 zmeny oproti k\xF3pii":"Podklady sa zmenili \u2013 zmeny v modeli":Rt.diff.forced?"Na\u010D\xEDtan\xE9 znova \u2013 model sa zhoduje s ulo\u017Eenou k\xF3piou":"Podklady sa zmenili, model je rovnak\xFD"}</b>${Rt.diff.list.length?`<ul>${Rt.diff.list.slice(0,40).map(f=>`<li>${ee(f)}</li>`).join("")}</ul>${Rt.diff.list.length>40?`<small>\u2026 a \u010Fal\u0161\xEDch ${Rt.diff.list.length-40}</small>`:""}<small>Skontroluj spoje na zmenen\xFDch v\xE4zn\xEDkoch.</small>`:""}</div>`:""}</aside>
      <main class="vzk-main"><div class="vzk-tabs">${h.map(([f,c])=>`<button data-v="${f}" class="${Rt.view===f?"on":""}">${c}</button>`).join("")}<span class="vzk-tt">${t?ee(t.mark)+" \u2013 "+t.count+" ks":""}</span><button class="vzk-sptg${ct.on?" on":""}" id="vzk-sptg" title="kladenie spojov v 3D">Spoje</button></div>
        <div class="vzk-view" id="vzk-view"></div></main></div>`}je.innerHTML=`<div class="vzk">${e}${i}</div>`;let s=je.querySelector("#vzk-zk");s.onkeydown=a=>{a.stopPropagation(),a.key==="Enter"&&ir(s.value)},je.querySelector("#vzk-go").onclick=()=>ir(s.value);let r=je.querySelector("#vzk-reload");if(r&&(r.onclick=()=>ir(Rt.zk,!0)),!n){Fh();return}je.querySelectorAll("[data-mk]").forEach(a=>a.onclick=()=>Ra(a.dataset.mk===Rt.sel?null:a.dataset.mk,!0));let o=je.querySelector("#vzk-sptg");o&&(o.onclick=()=>{ct.on=!ct.on,ct.on||(ct.P=ct.T=null),o.classList.toggle("on",ct.on),Rt.view!=="3d"?(Rt.view="3d",Gr("lnsm_vzk_v","3d"),hi()):an&&an.palDraw&&an.palDraw()}),je.querySelectorAll("[data-v]").forEach(a=>a.onclick=()=>{Rt.view=a.dataset.v,Gr("lnsm_vzk_v",Rt.view),Rt.view==="truss"&&!Rt.sel&&(Rt.sel=n.types[0].mark,Rt.autoSel=!0),Rt.view==="3d"&&Rt.autoSel&&(Rt.sel=null,Rt.autoSel=!1),hi()}),Rt.view==="truss"&&!Rt.sel&&(Rt.sel=n.types[0].mark,Rt.autoSel=!0),dp()}function Ra(n,t){if(Rt.sel=n,Rt.autoSel=!1,t&&Rt.view!=="truss"){je.querySelectorAll("[data-mk]").forEach(s=>s.classList.toggle("on",s.dataset.mk===n));let e=je.querySelector(".vzk-tt"),i=n&&Rt.R.types.find(s=>s.mark===n);e&&(e.textContent=i?i.mark+" \u2013 "+i.count+" ks":""),Rt.view==="3d"&&an?an.sel(n):dp()}else hi()}function dp(){let n=je.querySelector("#vzk-view");n&&(Rt.view!=="3d"&&Fh(),Rt.view==="3d"?v_(n):Rt.view==="plan"?b_(n):Rt.view==="truss"?M_(n):Rt.view==="sp"?zh(n,Rt.R,()=>{Rt.view="3d",Gr("lnsm_vzk_v","3d"),hi()}):E_(n))}var ls=null;function y_(){if(!ls){let n=document.createElement("canvas");n.width=n.height=256;let t=n.getContext("2d"),e=t.createImageData(256,256);for(let i=0;i<256*256;i++){let s=238+Math.floor((Math.random()+Math.random()-1)*9);e.data[i*4]=s,e.data[i*4+1]=s-1,e.data[i*4+2]=s-4,e.data[i*4+3]=255}t.putImageData(e,0,0),ls=new Go(n),ls.wrapS=ls.wrapT=Os,ls.repeat.set(1.5,1.5),ls.colorSpace=rn}return new Ce({color:16777215,emissive:2500134,map:ls,roughness:.95,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:2})}function Fh(){an&&(an.dispose(),an=null)}function v_(n){if(an&&an.box===n){an.sel(Rt.sel);return}Fh();let t=Rt.R,e=new Hs({antialias:!0,preserveDrawingBuffer:!0,logarithmicDepthBuffer:!0});e.setClearColor(15988215),n.appendChild(e.domElement);let i=new Vs,s=new We(35,1,.05,2e3);s.up.set(0,0,1),i.add(new Ws(16777215,10135218,1.6));let r=new Xs(16777215,1.4);r.position.set(-30,-40,60),i.add(r);let o=(N,T)=>{let G=Ge(N,T);return[G[0]/1e3,G[1]/1e3,G[2]/1e3]},a=new un;i.add(a);let l={},u={},h={};t.sol.forEach((N,T)=>{let G=t.byMark[N.tm];if(!G)return;N.members.forEach((st,rt)=>{(l[N.tm]=l[N.tm]||[]).push(la(st,N,o,rt+T*3)),(u[N.tm]=u[N.tm]||[]).push(Jd(st,N,o))});let Y=G.members.length&&G.members.every(st=>st.sd),J=Y?Math.max(...G.members.map(st=>st.depth))/2:0;(N.plates||G.plates||[]).forEach(st=>{st.at&&[-1,1].forEach(rt=>(h[N.tm]=h[N.tm]||[]).push(Y?tf(st,rt,N,o,J):Qd(st,rt,N,o)))})});let f=[];t.sol.forEach(N=>{let T=t.byMark[N.tm];!T||!T.site||T.site.forEach(G=>{let Y=new Ki(G.map(rt=>new Pt(rt[0],rt[1]))),J=new Gs(Y,{depth:2*N.w2+6,bevelEnabled:!1}),st=J.attributes.position;for(let rt=0;rt<st.count;rt++){let et=o(N,[st.getX(rt),st.getY(rt),st.getZ(rt)-N.w2-3]);st.setXYZ(rt,et[0],et[1],et[2])}J.computeVertexNormals(),f.push(J)})});let c=[],d={};if(Object.entries(l).forEach(([N,T])=>{let G=Ai(T,!1);if(T.forEach(et=>et.dispose()),!G)return;let Y=d[N]=new Ce({color:14861968,roughness:.78,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}),J=new me(G,Y);J.userData.mk=N,a.add(J),c.push(J);let st=u[N];if(st&&st.length){let et=Ai(st,!1);if(st.forEach(yt=>yt.dispose()),et){let yt=new ii(et,new Hn({color:4864548,transparent:!0,opacity:.45}));yt.userData.mkE=N,a.add(yt)}}let rt=h[N];if(rt&&rt.length){let et=Ai(rt,!1);rt.forEach(yt=>yt.dispose()),et&&a.add(new me(et,new Ce({color:12108232,roughness:.6,metalness:.25})))}}),f.length){let N=Ai(f,!1);f.forEach(T=>T.dispose()),a.add(new me(N,new Ce({color:16747008,emissive:6959104,transparent:!0,opacity:.55,depthWrite:!1})))}{let N=t.pmr.layout.walls||[],T=ef(N),G=N.map(et=>et.zb).filter(et=>et!=null),Y=G.length?G.sort((et,yt)=>G.filter(U=>U===yt).length-G.filter(U=>U===et).length)[0]:-3e3,J=(et,yt,U)=>{let Q=new Gs(new Ki(et.map(nt=>new Pt(nt[0]/1e3,nt[1]/1e3))),{depth:U,bevelEnabled:!1});return Q.translate(0,0,yt),Q},st=Math.max(0,...t.sol.flatMap(et=>et.members.flatMap(yt=>yt.V.map(U=>o(et,U)[2])))),rt=[];if(N.forEach((et,yt)=>{if(!et.poly||et.poly.length<3)return;let U=(et.zb!=null?et.zb:Y)/1e3;if(T.has(yt)){a.add(new me(J(et.poly,U,st+.5-U),new Ce({color:11885116,roughness:.9})));return}let Q=et.pl!=null||et.gap!=null,nt=Q?(et.ph||0)/1e3:.045,tt=((et.zt||0)-(Q&&et.gap||0))/1e3,_t=tt-(Q?nt:.045);if(a.add(new me(J(et.poly,U,Math.max(.05,_t-U)-.001),y_())),Q?et.pl>1&&!et.tp&&nt>0:et.sup){let j=et.poly,K=(Q?et.pl:et.pw||145)/2,lt=(z,ft)=>{let pt=[(z[0]+ft[0])/2,(z[1]+ft[1])/2],Tt=Math.hypot(ft[0]-z[0],ft[1]-z[1])||1,bt=[(ft[0]-z[0])/Tt,(ft[1]-z[1])/Tt];return[[pt[0]-bt[0]*K,pt[1]-bt[1]*K],[pt[0]+bt[0]*K,pt[1]+bt[1]*K]]},P=lt(j[0],j[1]),X=lt(j[3]||j[2],j[2]);rt.push(J([P[0],P[1],X[1],X[0]],_t,Q?nt:.045))}}),rt.length){let et=Ai(rt,!1);if(rt.forEach(yt=>yt.dispose()),et){let yt=new me(et,new Ce({color:13215339,roughness:.8}));yt.userData.pom=1,a.add(yt),a.add(new ii(new Zi(et,30),new Hn({color:5916208,transparent:!0,opacity:.5})))}}}let m={};if(ha.forEach(N=>{let T=new un;T.visible=Rt.brOn[N.k]!==!1,m[N.k]=T,a.add(T)}),(t.pmr.layout.braces||[]).forEach(N=>{let T=Math.hypot(N.b[0]-N.a[0],N.b[1]-N.a[1],N.b[2]-N.a[2]);if(T<100)return;let G=cp(t,N),Y=ua(N,G),J=et=>new it(et[0],et[1],et[2]),st=new en(T/1e3,Y.h/1e3,Y.t/1e3),rt=new re().makeBasis(J(Y.X),J(Y.H),J(Y.T));rt.setPosition((N.a[0]+N.b[0])/2e3,(N.a[1]+N.b[1])/2e3,(N.a[2]+N.b[2])/2e3),st.applyMatrix4(rt),m[G].add(new me(st,new Ce({color:ha.find(et=>et.k===G).col,roughness:.7})))}),(t.pmr.layout.braces||[]).length){let N={};(t.pmr.layout.braces||[]).forEach(G=>{let Y=cp(t,G);N[Y]=(N[Y]||0)+1});let T=document.createElement("div");T.className="vzk-brbar",T.innerHTML="<b>Zavetrenie</b>"+ha.filter(G=>N[G.k]).map(G=>`<label><input type="checkbox" data-br="${G.k}"${Rt.brOn[G.k]!==!1?" checked":""}><i style="background:${G.css}"></i>${G.n} <small>${N[G.k]}</small></label>`).join(""),n.appendChild(T),T.addEventListener("pointerdown",G=>G.stopPropagation()),T.querySelectorAll("[data-br]").forEach(G=>G.onchange=()=>{Rt.brOn[G.dataset.br]=G.checked,Gr("lnsm_vzk_br",JSON.stringify(Rt.brOn)),m[G.dataset.br].visible=G.checked,v=!0})}let x=new ni().setFromObject(a),g=x.getCenter(new it),p=x.getSize(new it).length(),_=new ia(s,e.domElement);_.mouseButtons={LEFT:zn.ROTATE,MIDDLE:zn.PAN,RIGHT:zn.PAN},_.rotateSpeed=.58,_.target.copy(g),s.position.set(g.x-p*.55,g.y-p*.85,g.z+p*.55),s.near=p/500,s.far=p*20,s.updateProjectionMatrix(),_.update();let v=!0,y=!0;_.addEventListener("change",()=>{v=!0});let S=()=>{let N=n.getBoundingClientRect();N.width<2||N.height<2||(e.setSize(N.width,N.height,!1),e.domElement.style.width=N.width+"px",e.domElement.style.height=N.height+"px",s.aspect=N.width/N.height,s.updateProjectionMatrix(),v=!0)},k=new ResizeObserver(S);k.observe(n),S();let R=()=>{if(y){if(!n.isConnected){W.dispose();return}v&&(v=!1,e.render(i,s)),requestAnimationFrame(R)}},L=$f({R:t,G:a,cam:s,dom:e.domElement,need:()=>{v=!0},changed:()=>O()}),w=()=>Object.values(d).concat(a.children.filter(N=>N.isMesh&&N.userData.pom).map(N=>N.material)),M=N=>{w().forEach(T=>{T.transparent=N,T.opacity=N?.3:1,T.depthWrite=!N,T.needsUpdate=!0}),v=!0},O=()=>{Xf(n,L,O,{xray:M});let N=je&&je.querySelector("#vzk-sptg");N&&N.classList.toggle("on",ct.on),ct.on||L.leave()};O(),e.domElement.addEventListener("pointermove",N=>L.move(N)),e.domElement.addEventListener("pointerleave",()=>L.leave());let A=N=>{n.isConnected&&(N.target&&/INPUT|SELECT|TEXTAREA/.test(N.target.tagName)||L.key(N)&&N.preventDefault())};window.addEventListener("keydown",A);let D=null;e.domElement.addEventListener("pointerdown",N=>{D=[N.clientX,N.clientY,N.button]}),e.domElement.addEventListener("pointerup",N=>{if(!D||D[2]!==0||Math.hypot(N.clientX-D[0],N.clientY-D[1])>4){D=null;return}D=null;let T=e.domElement.getBoundingClientRect(),G=new ts;if(G.setFromCamera(new Pt((N.clientX-T.left)/T.width*2-1,-(N.clientY-T.top)/T.height*2+1),s),L.click(N,G))return;let Y=G.intersectObjects(c,!1)[0];Ra(Y?Y.object.userData.mk:null,!0)});let W={box:n,scene:i,cam:s,renderer:e,need:()=>{v=!0},sel:N=>{Object.entries(d).forEach(([T,G])=>{let Y=N===T;G.color.set(Y?9286882:14861968),G.emissive.set(Y?666202:0),G.transparent=!!N&&!Y,G.opacity=N&&!Y?.5:1,G.depthWrite=!(N&&!Y),G.needsUpdate=!0}),v=!0},palDraw:O,dispose:()=>{y=!1,L.dispose(),window.removeEventListener("keydown",A),k.disconnect(),_.dispose(),i.traverse(N=>{N.geometry&&N.geometry.dispose(),N.material&&N.material.dispose()}),e.dispose(),e.domElement.parentNode&&e.domElement.remove(),an===W&&(an=null)}};W.spL=L,an=W,W.sel(Rt.sel),R()}var __=n=>`${(+n[0]).toFixed(1)},${(-n[1]).toFixed(1)}`,cs=(n,t)=>`<polygon points="${n.map(__).join(" ")}" ${t}/>`,Dn='vector-effect="non-scaling-stroke"';function fp(n,t){let e=t.slice(),i=()=>n.setAttribute("viewBox",e.map(a=>a.toFixed(1)).join(" ")),s=a=>{let l=n.getBoundingClientRect(),u=Math.max(e[2]/l.width,e[3]/l.height),h=(l.width*u-e[2])/2,f=(l.height*u-e[3])/2;return[e[0]-h+(a.clientX-l.left)*u,e[1]-f+(a.clientY-l.top)*u,u]};n.addEventListener("wheel",a=>{a.preventDefault();let[l,u]=s(a),h=Math.exp((a.deltaY>0?1:-1)*Math.min(.35,Math.abs(a.deltaY)/400));e=[l-(l-e[0])*h,u-(u-e[1])*h,e[2]*h,e[3]*h],i()},{passive:!1});let r=null,o=0;n.addEventListener("pointerdown",a=>{if(a.button!==1)return;a.preventDefault();let l=performance.now();if(l-o<400){e=t.slice(),i(),o=0;return}o=l,r={x:a.clientX,y:a.clientY,vb:e.slice(),s:s(a)[2]},n.setPointerCapture(a.pointerId)}),n.addEventListener("pointermove",a=>{r&&(e=[r.vb[0]-(a.clientX-r.x)*r.s,r.vb[1]-(a.clientY-r.y)*r.s,e[2],e[3]],i())}),n.addEventListener("pointerup",()=>{r=null}),i()}var pp=(n,t)=>{let e=n.map(o=>o[0]),i=n.map(o=>-o[1]),s=Math.min(...e)-t,r=Math.min(...i)-t;return[s,r,Math.max(...e)+t-s,Math.max(...i)+t-r]};function ka(n,t,e,i,s=u_,r){let o=[t[0]-n[0],t[1]-n[1]],a=Math.hypot(o[0],o[1]);if(a<1)return"";let l=[o[0]/a,o[1]/a],u=[-l[1],l[0]],h=[n[0]+u[0]*e,n[1]+u[1]*e],f=[t[0]+u[0]*e,t[1]+u[1]*e],c=i*.35,d=g=>`<line x1="${(g[0]-(l[0]+u[0])*c).toFixed(1)}" y1="${(-(g[1]-(l[1]+u[1])*c)).toFixed(1)}" x2="${(g[0]+(l[0]+u[0])*c).toFixed(1)}" y2="${(-(g[1]+(l[1]+u[1])*c)).toFixed(1)}" stroke="${s}" ${Dn}/>`,m=Math.atan2(-l[1],l[0])*180/Math.PI;m>90&&(m-=180),m<-90&&(m+=180);let x=[(h[0]+f[0])/2,(h[1]+f[1])/2];return`<g class="dm"><line x1="${h[0].toFixed(1)}" y1="${(-h[1]).toFixed(1)}" x2="${f[0].toFixed(1)}" y2="${(-f[1]).toFixed(1)}" stroke="${s}" ${Dn}/>${d(h)}${d(f)}
    <line x1="${n[0].toFixed(1)}" y1="${(-n[1]).toFixed(1)}" x2="${(h[0]+u[0]*c).toFixed(1)}" y2="${(-(h[1]+u[1]*c)).toFixed(1)}" stroke="${s}" stroke-opacity=".5" ${Dn}/><line x1="${t[0].toFixed(1)}" y1="${(-t[1]).toFixed(1)}" x2="${(f[0]+u[0]*c).toFixed(1)}" y2="${(-(f[1]+u[1]*c)).toFixed(1)}" stroke="${s}" stroke-opacity=".5" ${Dn}/>
    <text x="${x[0].toFixed(1)}" y="${(-x[1]).toFixed(1)}" dy="-0.3em" font-size="${i}" fill="${s}" text-anchor="middle" transform="rotate(${m.toFixed(2)} ${x[0].toFixed(1)} ${(-x[1]).toFixed(1)})">${ee(r??ze(a))}</text></g>`}function b_(n){let t=Rt.R,e=[],i=[];(t.pmr.layout.walls||[]).forEach(c=>{c.poly&&(i.push(cs(c.poly,`fill="#E7EAEE" stroke="#A8B0B8" ${Dn}`)),c.poly.forEach(d=>e.push(d)))});let s=t.sol.map(c=>({S:c,pl:oa(c),T:t.types.find(d=>d.mark===c.tm)})).filter(c=>c.pl&&c.pl.out&&c.pl.out.length>2);if(s.forEach(c=>c.pl.out.forEach(d=>e.push(d))),!e.length){n.innerHTML='<div class="vzk-empty">P\xF4dorys je pr\xE1zdny.</div>';return}let r=pp(e,1600),o=Math.max(120,Math.min(260,Math.max(r[2],r[3])/90));s.forEach(({S:c,pl:d,T:m})=>{let x=Rt.sel===c.tm,g=!!c.lie;g&&d.mem&&d.mem.forEach(p=>i.push(cs(p,`fill="${x?"#BFD5EE":"#F2D45C"}" stroke="${x?Hr:"#6B5A1E"}" stroke-width="${x?1.4:.7}" ${Dn}`))),i.push(`<g class="tr" data-mk="${ee(c.tm)}">${cs(d.out,`fill="${g?"none":x?"#BFD5EE":m&&m.brace?"#DDE6D2":h_}" fill-opacity="${g?0:.95}" stroke="${x?Hr:hp}" stroke-width="${x?1.6:.9}" ${Dn}`)}</g>`)}),s.forEach(({S:c,pl:d})=>{let m=[d.out.reduce((p,_)=>p+_[0],0)/d.out.length,d.out.reduce((p,_)=>p+_[1],0)/d.out.length];if(c.lie){let p=d.out.map(S=>(S[0]-m[0])*c.u[0]+(S[1]-m[1])*c.u[1]),_=Math.min(...p),v=Math.max(...p),y=_+(v-_)*.32;m=[m[0]+c.u[0]*y,m[1]+c.u[1]*y]}let x=Math.atan2(-c.u[1],c.u[0])*180/Math.PI;x>90&&(x-=180),x<=-90&&(x+=180);let g=c.lie?0:o*.15;i.push(`<text x="${(m[0]+c.n[0]*g).toFixed(1)}" y="${(-(m[1]+c.n[1]*g)).toFixed(1)}" font-size="${(o*.9).toFixed(0)}" fill="${Rt.sel===c.tm?Hr:"#1D2B30"}" font-weight="600" text-anchor="middle" dominant-baseline="middle" stroke="#fff" stroke-width="${(o*.25).toFixed(0)}" paint-order="stroke" transform="rotate(${x.toFixed(2)} ${(m[0]+c.n[0]*g).toFixed(1)} ${(-(m[1]+c.n[1]*g)).toFixed(1)})" pointer-events="none">${ee(c.tm)}</text>`)});let a=t.sol.filter(c=>!c.lie&&!(t.byMark[c.tm]||{}).brace),l={};a.forEach(c=>{let d=Math.round((Math.atan2(c.u[1],c.u[0])*180/Math.PI%180+180)%180);(l[d]=l[d]||[]).push(c)});let u=Object.values(l).sort((c,d)=>d.length-c.length)[0];if(u&&u.length>1){let c=u[0].u,d=[-c[1],c[0]],m=s.flatMap(A=>A.pl.out),x=Math.min(...m.map(A=>A[0]*c[0]+A[1]*c[1])),g=[...new Set(u.map(A=>Math.round((A.P0[0]*d[0]+A.P0[1]*d[1])*10)/10))].sort((A,D)=>A-D),p=A=>[d[0]*A+c[0]*(x-o*3),d[1]*A+c[1]*(x-o*3)],_=t.sol.filter(A=>A.lie).map(A=>oa(A).out).filter(Boolean).flat().map(A=>A[0]*d[0]+A[1]*d[1]),v=_.length?[Math.min(..._,g[0]),Math.max(..._,g[g.length-1])]:null,y=(t.pmr.layout.walls||[]).flatMap(A=>(A.poly||[]).map(D=>D[0]*d[0]+D[1]*d[1])),S=y.length?Math.min(...y):null,k=y.length?Math.max(...y):null,R=S!=null&&S<g[0]-1&&S>g[0]-1500&&k>g[g.length-1]+1&&k<g[g.length-1]+1500,L=(R?[S]:[]).concat(g,R?[k]:[]),w=v?v[0]:L[0],M=v?v[1]:L[L.length-1];for(let A=0;A+1<L.length;A++)i.push(ka(p(L[A+1]),p(L[A]),0,o*.8));let O=[w].concat(R?[S,k]:[],[M]).filter((A,D,W)=>!D||A-W[D-1]>1);for(let A=0;A+1<O.length;A++)i.push(ka(p(O[A+1]),p(O[A]),o*2.4,o*.9))}let h=jf(t,o);i.push(h.svg),n.innerHTML=`<svg class="vzk-svg" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">${i.join("")}</svg>${Yf(h.used)}<div class="vzk-hint">kolieskom pribl\xED\u017Ei\u0165 \xB7 stredn\xFDm tla\u010Didlom posun (dvojklik = cel\xE9) \xB7 klik na v\xE4zn\xEDk = v\xFDber</div>`;let f=n.querySelector("svg");fp(f,r),f.addEventListener("click",c=>{let d=c.target.closest("[data-mk]");Ra(d?d.dataset.mk:null,!0)})}function M_(n){let t=Rt.R,e=t.types.find(A=>A.mark===Rt.sel)||t.types[0];if(!e)return;let i=t.chk[e.mark],s=e.mem.filter(A=>!A.ply),r=s.flatMap(A=>A.dim.out);if(!r.length){n.innerHTML='<div class="vzk-empty">V\xE4zn\xEDk nem\xE1 pr\xFAty.</div>';return}let o=pp(r,600),a=Math.max(40,Math.min(150,Math.max(o[2],o[3])/55)),l=[];l.push(`<defs><pattern id="vzk-h" width="${a*.35}" height="${a*.35}" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="${a*.35}" stroke="${Oh}" stroke-width="${a*.05}"/></pattern><pattern id="vzk-sc" width="${a*.5}" height="${a*.5}" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V${a*.5}M0 0H${a*.5}" stroke="${Ta}" stroke-width="${a*.05}"/></pattern></defs>`),s.forEach(A=>{l.push(cs(A.dim.out,`fill="${lp}" stroke="${hp}" stroke-width="0.8" ${Dn}`))});let u=(A,D)=>{let W=A.dim;if(!A.flat)return(W.bev[D]||{}).P;let N=W.out,T=W.d,G=st=>st[0]*T[0]+st[1]*T[1],Y=(W.s0+W.s1)/2,J=null;return N.forEach((st,rt)=>{let et=N[(rt+1)%N.length],yt=Math.hypot(et[0]-st[0],et[1]-st[1]);if(yt<3)return;let U=Math.abs((et[0]-st[0])*T[0]+(et[1]-st[1])*T[1])/yt;if(U<.005||U>.995||((G(st)+G(et))/2<Y?0:1)!==A.ukos[D].end||J)return;let[nt,tt]=Math.abs(G(st)-Y)<Math.abs(G(et)-Y)?[st,et]:[et,st],_t=G(tt)-G(nt);J=[nt,tt,[tt[0]-T[0]*_t,tt[1]-T[1]*_t]]}),J},h=s.map(A=>{let D=A.dim.out,W=[D.reduce((N,T)=>N+T[0],0)/D.length,D.reduce((N,T)=>N+T[1],0)/D.length];return[W[0]-a*.8,W[1]-a*.6,W[0]+a*.8,W[1]+a*.6]}),f=A=>!h.some(D=>A[0]<D[2]&&A[2]>D[0]&&A[1]<D[3]&&A[3]>D[1]);s.forEach(A=>A.ukos.forEach((D,W)=>{let N=u(A,W);if(!N)return;l.push(cs(N,`fill="url(#vzk-h)" stroke="${Oh}" stroke-width="0.8" ${Dn}`));let T=[N.reduce((st,rt)=>st+rt[0],0)/N.length,N.reduce((st,rt)=>st+rt[1],0)/N.length],G="\xFAkos "+ze(D.ang,1)+"\xB0",Y=G.length*a*.62*.55,J=a*.62;for(let[st,rt]of[[0,1.1],[0,-1.5],[1,0],[-1,0],[0,2.2],[0,-2.6]]){let et=T[1]+rt*a,yt=T[0]+st*(Y/2+a*.4),U=[yt-Y/2,et-J*.2,yt+Y/2,et+J];if(f(U)){h.push(U),l.push(`<text x="${yt.toFixed(1)}" y="${(-et).toFixed(1)}" font-size="${J.toFixed(0)}" fill="${Oh}" text-anchor="middle" stroke="#fff" stroke-width="${(a*.16).toFixed(0)}" paint-order="stroke">${G}</text>`);break}}})),e.plates.forEach(A=>{let D=A.a*Math.PI/180,W=[Math.cos(D),Math.sin(D)],N=[-W[1],W[0]],T=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([G,Y])=>[A.at[0]+G*A.l/2*W[0]+Y*A.w/2*N[0],A.at[1]+G*A.l/2*W[1]+Y*A.w/2*N[1]]);l.push(`<g class="pl">${cs(T,`fill="#C9D1D7" fill-opacity=".75" stroke="#55606A" stroke-width="0.7" ${Dn}`)}<title>${ee(A.gauge+" "+A.type+" ("+ze(A.w)+" \xD7 "+ze(A.l)+")")}</title></g>`)});let c=(e.F.site||[]).map(A=>{let D=A.map(N=>N[0]),W=A.map(N=>N[1]);return{Q:A,x0:Math.min(...D),x1:Math.max(...D),y0:Math.min(...W),y1:Math.max(...W)}});c.forEach(A=>{l.push(cs(A.Q,`fill="url(#vzk-sc)" stroke="${Ta}" stroke-width="1.4" stroke-dasharray="6 3" ${Dn}`));let D="rez na stavbe "+ze(A.x1-A.x0),W=(A.x0+A.x1)/2,N=A.y0-a*1.3,T=[W-D.length*a*.3,N-a*.2,W+D.length*a*.3,N+a*.8];h.push(T),l.push(`<text x="${W.toFixed(1)}" y="${(-N).toFixed(1)}" font-size="${(a*.8).toFixed(0)}" fill="${Ta}" font-weight="600" text-anchor="middle" stroke="#fff" stroke-width="${(a*.16).toFixed(0)}" paint-order="stroke">${D}</text>`)}),s.forEach(A=>{let D=A.dim.out,W=[D.reduce((N,T)=>N+T[0],0)/D.length,D.reduce((N,T)=>N+T[1],0)/D.length];l.push(`<text x="${W[0].toFixed(1)}" y="${(-W[1]).toFixed(1)}" font-size="${a.toFixed(0)}" font-weight="600" fill="#1D2B30" text-anchor="middle" dominant-baseline="middle" stroke="${lp}" stroke-width="${(a*.3).toFixed(0)}" paint-order="stroke">${ee(A.label)}</text>`)});let d=r.map(A=>A[0]),m=r.map(A=>A[1]),x=Math.min(...d),g=Math.max(...d),p=Math.min(...m),_=Math.max(...m);l.push(ka([g,p],[x,p],a*3,a,Hr)),l.push(ka([x,p],[x,_],a*3,a,Hr));let v=[o[0]-a*4,o[1]-a*2,o[2]+a*6,o[3]+a*6],y={};(i.cut||[]).forEach(A=>{y[A.label]=A});let S=[];s.forEach(A=>{let D=S.find(W=>W.label===A.label);D||S.push(D={label:A.label,kind:A.kind,b:A.b,h:A.h,grade:A.grade,L:[],LC:[],bev:[],ang:[],n:0}),D.n++,D.L.push(Math.round(A.dim.len)),A.dim.lenC!=null&&D.LC.push(Math.round(A.dim.lenC)),A.ukos.forEach(W=>D.bev.push(W.ang)),A.rez.forEach(W=>D.ang.push(W.ang))});let k=A=>{let D=/^([A-Z]*)(\d*)/.exec(A);return(D[1]==="O"?0:D[1]==="U"?1:D[1]?3:2)*1e3+(+D[2]||0)};S.sort((A,D)=>k(A.label)-k(D.label));let R=A=>[...new Set(A)],L=S.map(A=>{let D=y[A.label];return`<tr class="${D?D.ok?"":"bad":""}"><td><b>${ee(A.label)}</b></td><td>${ee(A.kind||"")}</td><td>${A.b||"\u2013"} \xD7 ${A.h||"\u2013"}</td><td class="r">${A.n*(e.S&&e.S.ply||1)}</td><td class="r">${R(A.L).map(W=>ze(W)).join(" / ")}</td><td class="r">${R(A.LC).map(W=>ze(W)).join(" / ")||"\u2013"}</td>
    <td class="ang">${R(A.ang).sort((W,N)=>W-N).map(W=>ze(W,1)+"\xB0").join(", ")}</td><td class="uk">${R(A.bev).map(W=>ze(W,1)+"\xB0").join(", ")}</td><td class="r">${D&&D.pdf?ap(D.pdf.len)+(D.pdf.lenC?" / "+ap(D.pdf.lenC):""):"\u2013"}</td><td class="st ${D?D.ok?"ok":"bad":""}">${D?D.ok?"\u2713":"\u2717":""}</td></tr>`}).join(""),w={};e.plates.forEach(A=>{let D=A.gauge+" "+A.type+" ("+ze(A.w)+"\xD7"+ze(A.l)+")";w[D]=(w[D]||0)+2});let M=e.MX?"men\xE1 pr\xFAtov z MXF":s.some(A=>A.byPdf)?"men\xE1 pr\xFAtov pod\u013Ea po\u0159ezovej sch\xE9my":"men\xE1 pr\xFAtov odhadom (bez MXF a v\xFDrobn\xE9ho v\xFDkresu)";n.innerHTML=`<div class="vzk-tr"><div class="vzk-trd"><svg class="vzk-svg" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">${l.join("")}</svg>
      <div class="vzk-vv"><button data-vv="one">V\xFDrobn\xFD v\xFDkres ${ee(e.mark)}</button><button data-vv="all">V\u0161etky typy + rezac\xED zoznam</button><button data-vv="dxf">DXF</button></div><div class="vzk-hint">${ee(e.mark)} \xB7 ${e.count} ks \xB7 d\u013A\u017Eka ${ze(g-x)} \xB7 v\xFD\u0161ka ${ze(_-p)} mm \xB7 ${ee(M)} \xB7 \xFAkos = \u0161rafovan\xFD koniec (rez \u0161ikmo cez hr\xFAbku pr\xFAta)${c.length?' \xB7 <b style="color:'+Ta+'">rez na stavbe</b> = pr\xFAt ide z v\xFDroby v celku, oran\u017Eov\xE1 oblas\u0165 sa vyre\u017Ee a\u017E na stavbe ('+c.map(A=>ze(A.x1-A.x0)+" mm od "+ze(A.x0)).join(", ")+")":""}</div></div>
    <div class="vzk-trt"><table class="vzk-tab"><thead><tr><th>Pr\xFAt</th><th>Druh</th><th>Prierez</th><th class="r">ks/v\xE4z.</th><th class="r">Celkov\xE1</th><th class="r">Stredov\xE1</th><th>Uhly rezov</th><th>\xDAkos</th><th class="r">V\xFDrobn\xFD v\xFDkres</th><th></th></tr></thead><tbody>${L}</tbody></table>
      <table class="vzk-tab"><thead><tr><th>Sty\u010Dn\xEDkov\xE9 dosky (obojstranne)</th><th class="r">ks/v\xE4z.</th></tr></thead><tbody>${Object.entries(w).map(([A,D])=>`<tr><td>${ee(A)}</td><td class="r">${D}</td></tr>`).join("")||'<tr><td colspan="2">\u2013</td></tr>'}</tbody></table></div></div>`;let O=()=>({zk:Rt.zk,title:[t.meta.TextValue0,t.meta.TextValue1].filter(Boolean).join(" \xB7 "),date:new Date().toLocaleDateString("sk-SK"),by:(()=>{try{let A=parent&&parent.AUTH&&parent.AUTH.me;return A&&(A.name||A.login)||""}catch{return""}})()});n.querySelectorAll("[data-vv]").forEach(A=>A.onclick=()=>{let D=A.dataset.vv;if(D==="dxf"){let W=document.createElement("a");W.href=URL.createObjectURL(new Blob([tp(t)],{type:"application/dxf"})),W.download=Rt.zk+"_vazniky.dxf",W.click(),setTimeout(()=>URL.revokeObjectURL(W.href),4e3);return}Qf(t,D==="one"?[e.mark]:null,O())}),fp(n.querySelector("svg"),v)}function E_(n){let t=Rt.R,e=t.chk,i=Rt.used||{},s=t.types.map(r=>{let o=e[r.mark],a=o.cut.length,l=o.cut.filter(c=>c.ok).length,u=o.count,h=o.cut.filter(c=>!c.ok).map(c=>`${c.label}: ${c.miss==="pdf"?"nie je v po\u0159ezovej sch\xE9me":[c.okL===!1?"d\u013A\u017Eka "+(c.our.len||[]).join("/")+" \u2194 "+(c.pdf&&c.pdf.len):"",c.okC===!1?"stredov\xE1 "+(c.our.lenC||[]).join("/")+" \u2194 "+(c.pdf&&c.pdf.lenC):"",c.okN===!1?"po\u010Det "+c.our.n*1+" \u2194 "+(c.pdf&&c.pdf.total):"",c.okS===!1?"prierez":""].filter(Boolean).join(", ")}`),f=o.pmrDiff?`projekt .pmr \u2260 v\xFDroba: ${o.pmrDiff.n!==u.plan?"v .pmr "+o.pmrDiff.n+" ks":""}${o.pmrDiff.n!==u.plan&&o.pmrDiff.max>1.5?", ":""}${o.pmrDiff.max>1.5?"tvar inak a\u017E o "+ze(o.pmrDiff.max,0)+" mm":""}`:"";return o.mxf&&o.mxf.bad.forEach(c=>h.push(`MXF ${c.label}${c.bev?" (\xFAkos)":""}: ${ze(c.dev,1)} mm`)),o.plates&&!o.plates.ok&&h.push("dosky: "+o.plates.rows.filter(c=>c.our!==c.pdf).map(c=>c.k.replace("|"," ")+" "+c.our+"\u2194"+c.pdf).join(", ")),`<tr class="${o.ok?"":"bad"}" data-mk="${ee(r.mark)}"><td><b>${ee(r.mark)}</b></td><td class="r">${u.plan}</td><td class="r">${u.pdf??"\u2013"}</td><td class="r">${u.tl??"\u2013"}</td><td class="r">${t.useMx?"pod\u013Ea MXF":o.mxf?ze(o.mxf.max,1)+" mm":"\u2013"}</td><td class="r">${a?l+" / "+a:"\u2013"}</td>
      <td class="r">${o.plates?o.plates.ok?"\u2713":"\u2717":"\u2013"}</td><td class="r">${o.cut.length&&o.cut.every(c=>c.okA!==!1)?"\u2713":o.cut.length?"\u2717":"\u2013"}</td><td class="st ${o.ok?"ok":"bad"}">${o.ok?"\u2713":"\u2717"}</td><td class="ds">${h.map(ee).join("<br>")}${f?`${h.length?"<br>":""}<span class="vzk-inf">${ee(f)}</span>`:""}</td></tr>`}).join("");n.innerHTML=`<div class="vzk-chk">${t.useMx?"<p><b>V\xE4zn\xEDky s\xFA pod\u013Ea v\xFDroby (MXF)</b> \u2013 tvary, dosky a po\u010Dty presne ako sa vyrobia. Steny, pom\xFArnice a zavetrenie s\xFA z .pmr. Kde sa ulo\u017Een\xFD projekt .pmr l\xED\u0161i od v\xFDroby (neskor\u0161ie \xFApravy pred v\xFDrobou), je to uveden\xE9 sivo.</p>":""}<p>Strecha z <b>${ee(i.pmr?i.pmr.rel:"")}</b> porovnan\xE1 s v\xFDrobn\xFDmi podkladmi: ${i.mxf?"<b>MXF</b> (ka\u017Ed\xFD kus v priestore \u2013 v\u0161etky vrcholy pr\xFAtov aj \xFAkosy)":"MXF nie je"}, ${i.vv?"<b>v\xFDrobn\xFD v\xFDkres</b> (po\u0159ezov\xE9 sch\xE9ma \u2013 d\u013A\u017Eky, uhly, prierezy, po\u010Dty; v\xFDkaz \u2013 sty\u010Dn\xEDkov\xE9 dosky)":"v\xFDrobn\xFD v\xFDkres nie je"}, ${i.tl?"<b>TrussList</b> (po\u010Dty)":"TrussList nie je"}.</p>
    <table class="vzk-tab"><thead><tr><th>V\xE4zn\xEDk</th><th class="r">ks p\xF4dorys</th><th class="r">ks v\xFDkres</th><th class="r">ks TrussList</th><th class="r">MXF 3D max</th><th class="r">pr\xFAty sedia</th><th class="r">dosky</th><th class="r">uhly</th><th>\u2713</th><th>rozdiely</th></tr></thead><tbody>${s}</tbody></table>
    <p class="vzk-note">Tolerancia: d\u013A\u017Eky \xB11 mm (v\xFDkres zaokr\xFAh\u013Euje na mm), uhly \xB10,25\xB0, MXF 1,5 mm.</p></div>`,n.querySelectorAll("[data-mk]").forEach(r=>r.onclick=()=>{Rt.sel=r.dataset.mk,Rt.view="truss",hi()})}typeof window<"u"&&(window.__vaz={VZ:Rt,SPS:ct,v3:()=>an,load:ir,view:n=>{Rt.view=n,hi()},select:n=>Ra(n,!1)});var w_=document.getElementById("pg"),Bh=document.getElementById("vzst");window.addEventListener("lnsvz-status",n=>{Bh&&(Bh.textContent=n.detail.t,Bh.className=n.detail.bad?"bad":n.detail.t==="Ulo\u017Een\xE9"?"ok":"")});(async()=>{await Gh(),up(w_);let n=new URLSearchParams(location.search).get("zk");n&&ir(n)})();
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
