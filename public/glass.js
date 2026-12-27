/*!
Liquid glass of Folio Campus. Drawn by the glass kit of Bilal Abdullah Gürşen
(https://github.com/bilalgursen/liquid-glass, commit 2107a38). The frosted surface and the motion
of the menu's lens come from Liquid Glass by moerat (https://github.com/unzoid/liquid-glass).
Runs on Preact (https://preactjs.com, MIT, Copyright (c) 2015-present Jason Miller).

MIT License

Copyright (c) 2026 Bilal Abdullah Gürşen

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

Copyright (c) 2026 Glass HQ
Copyright (c) 2026 unzoid
Copyright (c) 2026 ktiays (UiUi)
Copyright (c) 2025-2026 ktiays (IPR)
Copyright (c) 2024-Present ktiays (Respring)
*/
(()=>{var be,qs,pl,Ro,Va,Ma,Vs,ya,Ys,Ka,Ya,js,Jr=Symbol.for("pv"),Ea={},Sa=[],gl=/^m(i|n|o|s|text|space)$/,Ja=Array.isArray,Ks=Sa.slice,Ko=Object.assign;function jo(t){t&&t.parentNode&&t.remove()}function wa(t,e,o,a,s){var l={type:t,props:e,key:o,ref:a,__k:null,__:null,__b:0,__e:null,__c:null,constructor:Jr,__v:s||++qs,__i:-1,__u:0};return!s&&be.vnode&&be.vnode(l),l}function Mn(t){return t.children}function Co(t,e){this.props=t,this.context=e,this.__g=0}function Jo(t,e){if(e!=null){for(var o;e<t.__k.length;e++)if((o=t.__k[e])&&o.__e)return o.__e;if(typeof t.type!="function"||t.props.__P)return null}return t.__&&Jo(t.__,t.__i+1)}function ja(t){(8&t.__g||(t.__g|=8,Ro.push(t),Ma++))&&Va==be.debounceRendering||((Va=be.debounceRendering)||queueMicrotask)(Js)}function Js(){try{for(var t,e,o,a,s,l,d,m=1;Ro.length;)if(be.__k&&be.__k(),Ro.length>m&&Ro.sort(Vs),t=Ro.shift(),m=Ro.length,t&&8&t.__g&&(s=t.__P)&&(a=(e=t.__v).__e,l=[],d=[],(o=Ko({constructor:Jr},e)).__v=e.__v+1,be.vnode&&be.vnode(o),Qa(s,o,e,t.__n,s.namespaceURI,32&e.__u?[a]:null,l,a||Jo(e),32&e.__u,d),o.__v=e.__v,o.__.__k[o.__i]=o,ti(l,o,d),e.__=e.__e=null,o.__e!=a))for(;(o=o.__)&&o.__c&&!o.props.__P;)o.__e=null,o.__k.some(function(p){return p&&(o.__e=p.__e)})}finally{(Ma=Ro.length)&&(Va||queueMicrotask)(Js)}}function Zs(t,e,o,a,s,l,d,m,p,x,f){var v,y,h,w,T,L,I,A=a.__k||Sa;for(Ja(e)||(e=[e]),p=bl(o,e,A,p,L=e.length),v=0;v<L;v++)(h=o.__k[v])!=null&&(y=~h.__i&&A[h.__i]||Ea,h.__i=v,I=Qa(t,h,y,s,l,d,m,p,x,f),w=h.__e,(y.ref!=h.ref||8&y.__u)&&(y.ref&&es(y.ref,null,h,y),h.ref&&f.push(h.ref,h.__c||w,h)),T=T||w,!(4&h.__u)||h.__v&&p&&p==y.__e&&typeof h.type=="function"?typeof h.type=="function"&&I!==void 0?p=I:w&&(p=w.nextSibling):p=Qs(h,p,t,!y.__v),y.__&&(y.__=y.__e=null),h.__u&=-21);return o.__e=T,p}function bl(t,e,o,a,s){var l,d,m,p,x,f,v,y,h,w=o.length,T=w,L=0,I=0,A=t.__k=Array(s);for(l=0;l<s;l++)(d=e[l])!=null&&typeof d!="boolean"&&typeof d!="function"?(typeof d!="object"||d.constructor===String?d=A[l]=wa(null,d):Ja(d)?d=A[l]=wa(Mn,{children:d}):d.constructor===Jr&&d.__b?d=A[l]=wa(d.type,d.props,d.key,d.ref,d.__v):A[l]=d,p=l+L,d.__=t,d.__b=t.__b+1,m=null,~(x=d.__i=xl(d,o,p,T))&&(T--,(m=o[x])&&(m.__u|=2)),m&&m.__v?(d.__u|=16,x==p-1?L--:x==p+1?L++:x!=p&&(x>p?L--:L++,I=1)):(~x||(s>w?L--:s<w&&L++),typeof d.type!="function"&&(d.__u|=4))):A[l]=null;if(I){for(f=[],v=[],l=0;l<s;l++)if((d=A[l])&&16&d.__u){for(L=0,y=f.length;L<y;)f[h=L+y>>1]<d.__i?L=h+1:y=h;f[L]=d.__i,v[l]=L+1}for(L=f.length;l--;)v[l]&&(v[l]==L?L--:A[l].__u|=4)}if(T)for(l=0;l<w;l++)!(m=o[l])||2&m.__u||(m.__e==a&&(a=Jo(m)),ts(m,m));return a}function Qs(t,e,o,a){var s,l,d,m,p;if(typeof t.type=="function"){if(t.props.__P)return e;if(s=t.__k)for(l=0;l<s.length;l++)(d=s[l])&&(d.__=t,e=Qs(d,e,o,!1));return e}for(e&&!e.parentNode&&(e=Jo(t))&&!e.parentNode&&(e=null),m=t.__e,p=e;p&&p.nodeType==8;)p=p.nextSibling;for(m!=p&&(!a&&o.moveBefore&&m.parentNode?o.moveBefore(m,e):o.insertBefore(m,e||null)),e=m;(e=e&&e.nextSibling)&&e.nodeType==8&&!e.data.startsWith("$s"););return e}function Za(t,e){return e=e||[],t!=null&&typeof t!="boolean"&&(Ja(t)?t.some(function(o){Za(o,e)}):e.push(t)),e}function xl(t,e,o,a){var s,l=t.key,d=t.type,m=e[o],p=m&&!(2&m.__u);if(m===null&&l==null||p&&l==m.key&&d==m.type)return o;if(a>(p?1:0)){for(s=o-1;s>=0;s--)if((m=e[s])&&!(2&m.__u)&&l==m.key&&d==m.type)return s;for(s=o+1;s<e.length;s++)if((m=e[s])&&!(2&m.__u)&&l==m.key&&d==m.type)return s}return-1}function $s(t,e,o){o==null&&(o=""),e[0]=="-"?t.setProperty(e,o):t[e]=o}function va(t,e,o,a,s){var l,d;if(e=="style")if(typeof o=="string")t.style.cssText=o;else{if(typeof a=="string"&&(t.style.cssText=a=""),a)for(e in a)o&&e in o||$s(t.style,e);if(o)for(e in o)a&&o[e]===a[e]||$s(t.style,e,o[e])}else if(e[0]=="o"&&e[1]=="n")typeof o!="function"&&(o=null),(t.__e||(t.__e={}))[e]=o,o&&typeof a=="function"||(d=Ya[e]||(Ya[e]=vl(e)),(t.__a||(t.__a={}))[e]=Ka,l=e!=(e=e.replace(Ys,"$1")),(e=e.slice(2))[0]<"a"&&(e=e.toLowerCase()),o?t.addEventListener(e,d,l):t.removeEventListener(e,d,l));else{if(s=="http://www.w3.org/2000/svg")e=e.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(e!="width"&&e!="height"&&e!="href"&&e!="list"&&e!="form"&&e!="tabIndex"&&e!="download"&&e!="rowSpan"&&e!="colSpan"&&e!="role"&&e!="popover"&&e in t)try{return void(t[e]=o??"")}catch{}if(typeof o=="function")return;o==null||o===!1&&e[4]!="-"?t.removeAttribute(e):t.setAttribute(e,e=="popover"&&o==1?"":o)}}function vl(t){return function(e){var o=this.__e;if(o){if(o=o[t],e[ya]==null)e[ya]=Ka++;else if(e[ya]<this.__a[t])return;return o(be.event?be.event(e):e)}}}function Qa(t,e,o,a,s,l,d,m,p,x){var f,v,y,h,w,T,L,I,A,j,V,ge,te,_,U,D,K,$,oe=e.type;if(e.constructor!==Jr)return null;128&o.__u&&(p=32&o.__u,f=o.__c.__z)&&(e.__u|=p,v=l=[],f.nodeType==8?m=_a(f,l):l.push(f),m=l[0]||m),(f=be.__b)&&f(e);e:if(typeof oe=="function"){y=d.length;try{if(I=e.props,A=(f=oe.prototype)&&f.render,j=(f=oe.contextType)&&a[f.__c],V=f?j?j.props.value:f.__:a,(h=o.__c)?(e.__c=h,2&h.__g&&(h.__g|=1)):(A?e.__c=h=new oe(I,V):(e.__c=h=new Co(I,V),h.constructor=oe,h.render=wl),j&&j.sub(h),h.state||(h.state={}),h.__n=a,h.__g|=8,h.__h=[],h.__k=[]),A&&(h.__s||(h.__s=h.state),oe.getDerivedStateFromProps&&(h.__s==h.state&&(h.__s=Ko({},h.__s)),Ko(h.__s,oe.getDerivedStateFromProps(I,h.__s)))),w=h.props,T=h.state,h.__v=e,o.__c){if(I!==w&&A&&!oe.getDerivedStateFromProps&&h.componentWillReceiveProps&&h.componentWillReceiveProps(I,V),e.__v==o.__v&&!(8&h.__g)||!(4&h.__g)&&h.shouldComponentUpdate&&h.shouldComponentUpdate(I,h.__s,V)===!1){e.__v!=o.__v&&(h.props=I,h.state=h.__s,h.__g&=-9),e.__e=o.__e,e.__k=o.__k,e.__k.some(function(C){C&&(C.__=e)}),Sa.push.apply(h.__h,h.__k),h.__k=[],h.__h.length&&d.push(h),m=Jo(o);break e}h.componentWillUpdate&&h.componentWillUpdate(I,h.__s,V),A&&h.componentDidUpdate&&h.__h.push(function(){h.componentDidUpdate(w,T,L)})}else A&&!oe.getDerivedStateFromProps&&h.componentWillMount&&h.componentWillMount(),A&&h.componentDidMount&&h.__h.push(h.componentDidMount);h.context=V,h.props=I,h.__P=t,h.__g&=-5,ge=be.__r,te=A?1:25;do h.__g&=-9,ge&&ge(e),f=h.render(h.props,h.state=h.__s,h.context);while(8&h.__g&&--te);A&&(Sa.push.apply(h.__h,h.__k),h.__k=[]),h.state=h.__s,h.getChildContext&&(a=Ko({},a,h.getChildContext())),A&&o.__c&&h.getSnapshotBeforeUpdate&&(L=h.getSnapshotBeforeUpdate(w,T)),_=f&&f.type===Mn&&f.key==null?f.props.children:f,I.__P&&(f=m,s=(t=I.__P).namespaceURI,p=l=null,o.props&&o.props.__P!=t&&(o.__k.some(function(C){C&&ts(C,C)}),o.__k=null),m=o.__k&&Jo(o,0)),m=Zs(t,_,e,o,a,s,l,d,m,p,x),I.__P&&(e.__e=null,m=f),e.__u&=-161,v&&v.some(jo),h.__h.length&&d.push(h),1&h.__g&&(h.__g&=-4)}catch(C){if(d.length=y,e.__v=null,p||l)if(C&&C.then){if(e.__u|=128|p,l){for(~(K=l.indexOf(m||void 0))||(K=l.length);($=l[K-1])&&$.nodeType==8;)K--;for(;K<l.length;K++)if($=l[K])if(l[K]=null,U){if($==D)break}else{if($.nodeType!=8)break;$.data.startsWith("$s")&&(D=_a(U=$))}}if(!U){for(;m&&m.nodeType==8&&m.nextSibling;)m=m.nextSibling;U=m}(f=_a(U=e.__c.__z||(e.__c.__z=U)))?(e.__e=U,m=f):e.__e=m,m=m&&m.nextSibling}else l&&l.some(jo);else e.__e=o.__e;e.__k||(e.__k=o.__k||[]),e.__k.some(function(J){J&&(J.__=e)}),C&&C.then||ei(e),(f=o.__c)&&f.__v!=e&&((e.__c=f).__v=e),be.__e(C,e,o)}}else m=e.__e=yl(o.__e,e,o,a,s,l,d,p,x,t);return(f=be.diffed)&&f(e),m}function _a(t,e){if(t&&t.nodeType==8&&t.data.startsWith("$s"))for(var o=1;t=t.nextSibling;){if(t.nodeType==8){if(t.data.startsWith("$s"))o++;else if(t.data.startsWith("/$s")&&!--o)return t}e&&e.push(t)}}function ei(t){t&&(t.__c&&(t.__c.__g|=4),t.__k&&t.__k.some(ei))}function ti(t,e,o){for(var a=0;a<o.length;)es(o[a++],o[a++],o[a++]);be.__c&&be.__c(e,t),t.some(function(s){try{t=s.__h,s.__h=[],t.some(function(l){l.call(s)})}catch(l){be.__e(l,s.__v)}})}function yl(t,e,o,a,s,l,d,m,p,x){var f,v,y,h,w,T,L,I,A=o.props||Ea,j=e.props,V=e.type;if(V=="svg"?s="http://www.w3.org/2000/svg":V=="math"?s="http://www.w3.org/1998/Math/MathML":s||(s="http://www.w3.org/1999/xhtml"),l){for(f=0;f<l.length;f++)if((w=l[f])&&(V?w.localName==V:w.nodeType==3)){t=w,l[f]=null;break}}if(!t){if(I=x.ownerDocument||document,!V)return I.createTextNode(j);t=I.createElementNS(s,V,j.is?j:x),m&&(be.__m&&be.__m(e,l),m=!1),l=null}if(V){if(x=V=="template"&&t.content||t,l=V=="textarea"&&j.defaultValue!=null?null:l&&Ks.call(x.childNodes),!m&&l)for(A={},f=0;f<t.attributes.length;f++)A[(w=t.attributes[f]).name]=w.value;for(f in A)w=A[f],f=="dangerouslySetInnerHTML"?y=w:f=="children"||f in j||f=="value"&&"defaultValue"in j||f=="checked"&&"defaultChecked"in j||va(t,f,null,w,s);for(f in j)w=j[f],f=="children"?h=w:f=="dangerouslySetInnerHTML"?v=w:f=="value"?T=w:f=="checked"?L=w:m&&typeof w!="function"||A[f]===w||va(t,f,w,A[f],s);v?(m||y&&(v.__html==y.__html||v.__html==t.innerHTML)||(t.innerHTML=v.__html),e.__k=[]):(y&&(t.textContent=""),(V=="foreignObject"||s=="http://www.w3.org/1998/Math/MathML"&&gl.test(V))&&(s="http://www.w3.org/1999/xhtml"),Zs(x,h,e,o,a,s,l,d,l?l[0]:o.__k&&Jo(o,0),m,p),l&&l.some(jo)),m&&V!="textarea"||(f="value",V=="progress"&&T==null?t.removeAttribute(f):T==null||T===t[f]&&(V!="progress"||T)||va(t,f,T,A[f],s),f="checked",L!=null&&L!=t[f]&&va(t,f,L,A[f],s))}else A===j||m&&t.data==j||(t.data=j);return t}function es(t,e,o,a){try{typeof t=="function"?e?e.__x=t(e)||1:a&&(a=a.__c||a.__e)&&(e=a.__x)&&(a.__x=null,typeof e=="function"?e():t(null)):t.current=e}catch(s){be.__e(s,o)}}function ts(t,e,o){var a,s,l,d;if(be.unmount&&be.unmount(t),!(a=t.ref)||a.current&&a.current!=t.__e||es(a,null,e,t),a=t.__c){if(a.componentWillUnmount)try{a.componentWillUnmount()}catch(m){be.__e(m,e)}a.__P=a.__n=null}if(a=t.__k)for(d=0;d<a.length;d++)a[d]&&ts(a[d],e,typeof t.type!="function"||o&&!t.props.__P);o||((a=t.__c)&&(a=a.__z)&&(s=_a(a,l=[]))&&(a==t.__e&&l.some(jo),jo(s),jo(a)),jo(t.__e)),t.__e=t.__c=t.__=null}function wl(t,e,o){return this.constructor(t,o)}function Ta(t,e){var o,a,s,l;be.__&&be.__(t,e),e.nodeType==9&&(e=e.documentElement),a=(o=t&&32&t.__u)?null:e.__k,e.__k=wa(Mn,{children:[t]}),s=[],l=[],Qa(e,e.__k,a||Ea,Ea,e.namespaceURI,a?null:e.firstChild?Ks.call(e.childNodes):null,s,a?a.__e:e.firstChild,o,l),ti(s,e.__k,l),e.__k.props.children=null}function ka(t){function e(o){var a,s;return this.getChildContext||(a=new Set,(s={})[e.__c]=this,this.getChildContext=function(){return s},this.shouldComponentUpdate=function(l){this.props.value!=l.value&&a.forEach(function(d){d.__g|=4,ja(d)})},this.sub=function(l){a.add(l);var d=l.componentWillUnmount;l.componentWillUnmount=function(){a.delete(l),d&&d.call(l)}}),o.children}return e.__c="__cC"+js++,e.__=t,e.Provider=(e.Consumer=function(o,a){return o.children(a)}).contextType=e,e}be={__e:function(t,e,o,a){for(var s,l,d;e=e.__;)if((s=e.__c)&&(e=s.__v)&&!(1&s.__g)){s.__g|=4;try{if((d=(l=s.constructor)&&l.getDerivedStateFromError)&&s.setState(l.getDerivedStateFromError(t)),s.componentDidCatch&&(s.componentDidCatch(t,a||{}),d=1),d&&8&s.__g)return void(s.__g|=2)}catch(m){t=m}}throw Ma=0,t}},qs=0,pl=function(t){return t!=null&&t.constructor===Jr},Co.prototype.setState=function(t,e){var o=this.__s;o&&o!=this.state||(o=this.__s=Ko({},this.state)),typeof t=="function"&&(t=t(Ko({},o),this.props)),t&&(Ko(o,t),this.__v&&(e&&this.__k.push(e),ja(this)))},Co.prototype.forceUpdate=function(t){this.__v&&(this.__g|=4,t&&this.__h.push(t),ja(this))},Co.prototype.render=Mn,Ro=[],Ma=0,Vs=function(t,e){return t.__v.__b-e.__v.__b},ya=Symbol(),Ys=/(PointerCapture)$|Capture$/i,Ka=0,Ya={},js=0;function Xt(t,e,{omega:o,zeta:a},s){let l=t.x-e;if(a>.9995){let p=t.v+o*l,x=Math.exp(-o*s);t.x=e+(l+p*s)*x,t.v=(t.v-o*p*s)*x}else{let p=o*Math.sqrt(1-a*a),x=(t.v+a*o*l)/p,f=Math.exp(-a*o*s),v=Math.cos(p*s),y=Math.sin(p*s),h=(l*v+x*y)*f;t.x=e+h,t.v=f*p*(x*v-l*y)-a*o*h}let d=Math.max(1,Math.abs(e)),m=Math.abs(t.x-e)<5e-4*d&&Math.abs(t.v)<.005*d;return m&&(t.x=e,t.v=0),!m}var Zr={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},xe={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1,fade:600},os={...Zr,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},_l={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10},ni={...Zr,stack:3.5,hold:.5},_u={...os,stack:ni.stack,hold:ni.hold},At={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},En={press:{omega:16,zeta:.6},hoverX:{omega:17,zeta:.42},hoverY:{omega:12,zeta:.34},dropletOut:{omega:5,zeta:.72},dropletIn:{omega:13,zeta:.7},budBody:{omega:9,zeta:.6},budOut:{omega:10.8,zeta:.75},budIn:{omega:31.46,zeta:1},slide:{omega:14,zeta:.75},drag:{omega:40,zeta:.999}},Oe={on:!0,smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},qn={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function rs(t){return qn.on?Math.min(Math.max(qn.reach*t,qn.reachMin),Math.max(qn.reachMin,qn.reachMax)):0}var Dn={wait:.117,lead:.05,stagger:.02,from:.5,seed:.35,grown:.55,grownStep:.05,overshoot:.06,softness:.26},ns=new WeakSet;var ai=`[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}`;function oi(t,e,o=.55){return e>0?Math.sign(t)*e*(1-1/(Math.abs(t)*o/e+1)):0}var Xe=(t,e,o)=>t+(e-t)*o,W=(t,e=0,o=1)=>Math.max(e,Math.min(o,t)),Bn=(t,e,o)=>{let a=W((o-t)/(e-t));return a*a*(3-2*a)},Zo=(t,e,o)=>[Xe(t[0],e[0],o),Xe(t[1],e[1],o),Xe(t[2],e[2],o)],Qr=t=>`rgb(${Math.round(t[0]*255)} ${Math.round(t[1]*255)} ${Math.round(t[2]*255)})`,Ml=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t);function wr(t){for(let e=t;e;e=e.parentElement){let o=getComputedStyle(e).backgroundColor;if(Ml(o))return o}return getComputedStyle(document.documentElement).colorScheme.includes("dark")?"black":"white"}var _r=120,ri=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],El=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,Sl=`#version 300 es
precision highp float;
uniform sampler2D uWas, uNext;
uniform vec4 uMix;
out vec4 o;
void main() {
  vec2 st = gl_FragCoord.xy / vec2(textureSize(uNext, 0)) + uMix.xy;
  o = mix(textureLod(uWas, st, 0.0), texelFetch(uNext, ivec2(gl_FragCoord.xy), 0), uMix.z);
}
`,Tl=`#version 300 es
precision highp float;
uniform vec2 uSize, uCenter, uHalf, uLightDir, uRoom;
uniform vec2 uAt;
uniform float uUnit, uDevicePx, uRadius, uBevel, uBodyX, uBand, uFieldRadius;
uniform vec4 uCorners, uFieldCorners;
#ifdef DROPS
uniform vec3 uDrop;
uniform vec4 uDrops[4];
uniform float uDropCount;
#endif
uniform float uNever;
uniform vec4 uBlob;
uniform vec2 uBlobShape, uBlobNeck, uBlobFade;
uniform vec4 uBlobLine;
uniform float uRim, uCaustic, uInner, uTopRefl, uTopBase, uRimWidth, uFresnel;
uniform float uShadow, uShadowSoft, uShadowOffset, uShadowFlush;
uniform float uLightMix, uEdgeClear;
uniform vec3 uSurface, uColor, uBorder;
uniform float uBorderWidth, uBorderAlpha;
uniform vec4 uOutline;
uniform float uOutlineWidth;
uniform sampler2D uBack, uFront;
uniform float uTextured, uRefract, uMag, uDisp, uBlurCenter, uBlurEdge, uBlurShift, uFrost, uFrostBlur, uFrostMix;
uniform float uFrostEdge, uSaturation, uBendCurve, uEdgeBand;
#ifdef BEND
uniform vec2 uRadial;
uniform vec4 uBezel;
#else
const vec2 uRadial = vec2(0.0);
const vec4 uBezel = vec4(0.0);
#endif
uniform float uBezelShine;
#ifdef FACE
#ifdef TAB
uniform vec4 uTab;
#else
const vec4 uTab = vec4(0.0, 0.0, 1.0, 0.0);
#endif
uniform vec4 uFace, uFaceBend, uFaceLight, uFaceCast;
uniform float uFaceAim;
uniform vec3 uFaceMore;
uniform vec4 uFaceTint;
uniform vec2 uFaceMade;
uniform vec4 uFrame;
uniform vec2 uFrameOn;
uniform vec3 uKept;
uniform highp sampler2DArray uKeptPic;
#endif
uniform vec4 uGlow;
uniform vec2 uGlowHalo;
uniform float uGlowBlob;
uniform vec4 uLight;
uniform vec4 uBlobMat;
uniform vec4 uBlobLook;
uniform sampler2D uFrostPic;
#ifdef PASS
uniform vec4 uFrostPass;
#else
const vec4 uFrostPass = vec4(0.0);
#endif
uniform float uBackSkip;
uniform float uCssPx;
uniform sampler2D uAround;
uniform vec4 uAroundBox;
uniform float uAroundScale, uReach;
uniform vec4 uMirror, uSeen;
uniform vec2 uBounce;
uniform float uFall, uSoft;
uniform vec2 uUnder;
uniform float uNearCount;
uniform vec4 uNear[4], uNearShape[4], uNearTint[4], uNearLine[4], uNearLook[4], uNearShade[4], uNearMirror[4], uNearGlow[4], uNearLight[4];
uniform vec2 uNearPair[4];
uniform float uNearFade;
out vec4 outColor;

vec2 toUv(vec2 d) {
  vec2 q = d * uUnit;
  return clamp(vec2(q.x / uSize.x, 1.0 - q.y / uSize.y), vec2(0.0005), vec2(0.9995));
}
vec3 backdrop(vec2 st, float lod) {
  vec4 c = textureLod(uBack, st, max(lod - uBackSkip, 0.0));
  return c.rgb + (1.0 - c.a) * uSurface;
}
vec3 around(vec2 d, float spread) {
  vec2 st = clamp((d - uAroundBox.xy) / uAroundBox.zw, vec2(0.002), vec2(0.998));
  vec4 c = textureLod(uAround, vec2(st.x, 1.0 - st.y), log2(max(spread * uAroundScale, 1.0)));
  return c.rgb + (1.0 - c.a) * uSurface;
}
#ifdef FACE
float tabProfile(float within, float band) {
  float t = clamp(within / max(band, 1e-4), 0.0, 1.0);
  return 1.0 - sqrt(t * (2.0 - t));
}
float faceCover(float d, float px) {
  return 1.0 - smoothstep(-0.8 * px, 0.8 * px, d);
}
float faceLine(float d, float width, float px) {
  float line = 7.0 * (faceCover(d - width * 0.173, px) + faceCover(d - width * 0.827, px)) + 16.0 * faceCover(d - width * 0.5, px);
  return max(line / 30.0 - faceCover(d, px), 0.0);
}
float faceEdge(float x) {
  float a = abs(x) * 0.70710678;
  float t = 1.0 + a * (0.278393 + a * (0.230389 + a * (0.000972 + a * 0.078108)));
  float t2 = t * t;
  return 0.5 * (1.0 + sign(x) * (1.0 - 1.0 / (t2 * t2)));
}
float faceLuma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
vec3 faceFinish(vec3 seen, vec2 n, float d, float px, vec2 light, float follow) {
  if (d <= -18.0 || follow < 0.0) return seen;
  float depth = max(-d, 0.0);
  vec2 from = normalize(mix(vec2(0.0, -1.0), uLightDir, follow) + vec2(1e-4, 0.0));
  float facing = follow > 0.0 ? dot(n, from) : -n.y;
  float flank = 1.0 - abs(facing);
  float bump = depth < 7.0 ? smoothstep(0.0, 7.0, depth) : 1.0 - smoothstep(7.0, 18.0, depth);
  seen *= 1.0 - 0.019 * (max(facing, 0.0) * bump + flank * (1.0 - smoothstep(5.0, 17.0, depth)));
  float shine = abs(facing * facing * facing);
  shine *= mix(1.0, facing > 0.0 ? 2.8 : 0.6, follow);
  seen += (1.0 - seen) * light.y * shine * max(1.0 - depth / 6.0, 0.0);
  return min(seen + light.x * shine * faceLine(-d, 1.02, px) / max(faceCover(d, px), 1e-4), vec3(1.0));
}
float faceHairline(vec3 page, vec2 n, float d, float px, vec2 dark) {
  return faceLine(d, 0.85, px) * min(dark.x * mix(dark.y, 1.0, 1.0 - abs(n.y)) / max(faceLuma(page), 0.35), 0.9);
}
vec3 tabField(vec2 p, vec2 h) {
  float r = min(h.x, h.y);
  vec2 v = p - clamp(p, r - h, h - r);
  float l = length(v);
  return vec3(l > 1e-4 ? v / l : vec2(0.0, -1.0), l - r);
}
vec2 tabUv(vec2 p) {
  return toUv(uCenter + vec2(uBodyX, 0.0) + p * uCssPx * uFaceCast.w);
}
vec3 tabSeen(vec2 p, vec2 h) {
  vec3 f = tabField(p, h);
  if (f.z >= 0.0) return backdrop(tabUv(p), 0.0);
  float within = -f.z;
  float size = 2.0 * min(h.x, h.y);
  float inner = min(60.0, 0.15 * size) * uTab.x * tabProfile(within, min(0.1 * size, 20.0) * uTab.x);
  float below = 9.0 * uTab.y * tabProfile(within + inner, 36.0);
  vec3 ground = backdrop(tabUv(p + f.xy * (below * uTab.x - inner)), 0.0);
  float material = 0.2 * size * uTab.x * tabProfile(within, 0.16 * size);
  float content = 17.5 * uTab.x * tabProfile(within + material, 11.2);
  vec4 label = textureLod(uFront, tabUv((p - f.xy * (material + content)) / max(uTab.z, 1e-3)), 0.0);
  label.rgb = min(label.rgb + label.a * uTab.w * 0.62 * max(ground - 0.06, 0.0), vec3(label.a));
  return label.rgb + ground * (1.0 - label.a);
}
vec3 tabLens(vec2 p) {
  vec2 h = uHalf / (uCssPx * uFaceCast.w);
  float px = uDevicePx / (uCssPx * uFaceCast.w);
  vec3 f = tabField(p, h);
  vec2 n = f.xy;
  float depth = max(-f.z, 0.0);
  vec3 seen = tabSeen(p, h);
  if (depth < 14.0) {
    vec2 way = mat2(-0.258819, 0.965926, 0.965926, 0.258819) * n * (2.0 * min(h.x, h.y) * uTab.x / 57.0);
    vec3 w1 = tabSeen(p + way, h);
    vec3 c1 = tabSeen(p - way, h);
    vec3 w2 = tabSeen(p + 2.0 * way, h);
    vec3 c2 = tabSeen(p - 2.0 * way, h);
    vec3 w3 = tabSeen(p + 3.0 * way, h);
    vec3 c3 = tabSeen(p - 3.0 * way, h);
    vec3 parted = vec3(
      (w1.r + 2.0 * w2.r + 3.0 * w3.r) / 6.0,
      (3.0 * seen.g + 2.0 * (w1.g + c1.g) + w2.g + c2.g) / 9.0,
      (c1.b + 2.0 * c2.b + 3.0 * c3.b) / 6.0);
    seen = mix(seen, parted, (1.0 - depth / 14.0) * smoothstep(0.0, px, depth) * uTab.x);
  }
  return seen;
}
vec4 tabFace(vec2 p) {
  vec2 h = uHalf / uCssPx;
  float px = uDevicePx / uCssPx;
  vec3 f = tabField(p, h);
  vec2 n = f.xy;
  float d = f.z;
  float cover = faceCover(d, px);
  float dark = 0.0;
  if (cover < 1.0) {
    float sigma = mix(1.0, 3.0, uTab.x);
    float drop = tabField(p - vec2(0.0, 8.0), h).z;
    dark = 0.1 * uTab.x * (faceEdge((drop + 4.0) / sigma) - faceEdge(drop / sigma));
    dark += min((1.45 + 0.6 * abs(n.y)) * faceHairline(backdrop(toUv(uCenter + vec2(uBodyX, 0.0) + p * uCssPx), 0.0), n, d, px, uFaceLight.zw), 0.95) * uTab.x * (1.0 - dark);
  }
  if (cover <= 0.0) return vec4(0.0, 0.0, 0.0, dark);
  vec3 seen = tabLens(p / uFaceCast.w);
  float depth = max(-d, 0.0);
  float weight = uTab.x * (1.0 - smoothstep(0.16, 0.4, depth / min(h.x, h.y)));
  if (weight > 0.0) {
    vec3 lit = faceFinish(seen, n, d, px, uFaceLight.xy, uFaceAim);
    lit *= 1.0 - min(faceLine(-d, px * 0.9, px) / max(cover, 1e-4), 1.0) * mix(0.16, 0.07 * (1.0 - abs(n.y)), uTab.w);
    seen = mix(seen, lit, weight);
  }
  return vec4(seen * cover, cover + dark * (1.0 - cover));
}
#endif
vec3 frosted(vec2 p, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    float w = exp(-0.5 * r * r / (sigma * sigma));
    sum += backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod) * w;
    total += w;
  }
  return sum / total;
}
vec3 bent(vec2 p, vec2 bend, float split, float lod) {
  return vec3(
    backdrop(toUv(p + bend * (1.0 + split)), lod).r,
    backdrop(toUv(p + bend), lod).g,
    backdrop(toUv(p + bend * (1.0 - split)), lod).b);
}
float roundRect(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
#ifdef FACE
vec2 squircleTurn(float s, float psi) {
  float from = 1.5707963 - 0.7853982 * s;
  if (s < 1e-3 || psi <= from) return vec2(1.0, 0.0);
  float span = 1.5707963 + atan(s) - from;
  float root = sqrt(1.0 + s * s);
  float m1 = s * root * span;
  float k1 = s * s * (-0.76417 + s * (0.00658 + s * (1.63745 - 0.77474 * s)));
  float k2 = s * s * (0.29963 + s * (-0.15395 + s * (0.60184 + 0.57503 * s)));
  float u = clamp((psi - from) / span, 0.0, 1.0);
  float v = 1.0 - u;
  float bump = u * u * v * v;
  float bumps = 2.0 * u * v * v - 2.0 * u * u * v;
  float at = 1.0 + u * u * ((3.0 - 2.0 * u) * (root - 1.0) + (u - 1.0) * m1) + k1 * bump + k2 * bump * u;
  float slope = u * (6.0 * v * (root - 1.0) + (3.0 * u - 2.0) * m1) + k1 * bumps + k2 * (bumps * u + bump);
  return vec2(at, slope / span);
}
float squircle(vec2 p, vec2 b, float r, float much) {
  r = min(r, min(b.x, b.y));
  vec2 q = abs(p) - b + r;
  float edge = max(q.x, q.y) - r;
  if (r < 1e-3) return edge;
  vec2 s = clamp(b / r - 1.0, 0.0, 0.8125 * much);
  float span = length(q);
  if (span < 1e-4 || q.y < -s.y * q.x || q.x < -s.x * q.y) return edge;
  float phi = atan(q.y, q.x);
  bool top = phi > 0.7853982;
  vec2 turn = squircleTurn(top ? s.x : s.y, top ? phi : 1.5707963 - phi);
  float slope = turn.y / turn.x;
  return max((span - r * turn.x) * inversesqrt(1.0 + slope * slope), edge);
}
#endif
float bodyRect(vec2 p, vec4 r) {
#ifdef FACE
  if (uFaceMade.y > 0.0) return squircle(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z), uFaceMade.y);
#endif
  return roundRect(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z));
}
float melt(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (a - b) / k, 0.0, 1.0);
  return mix(a, b, h) - k * h * (1.0 - h);
}
float bodyShape(vec2 p) {
  float body = bodyRect(p - vec2(uBodyX, 0.0), uCorners);
#ifdef DROPS
  if (uDrop.y > 0.0) {
    float d = length(p - vec2(uDrop.x, 0.0)) - uDrop.y;
    float k = max(uDrop.z, 1e-3);
    float h = clamp(0.5 + 0.5 * (d - body) / k, 0.0, 1.0);
    body = mix(d, body, h) - k * h * (1.0 - h);
  }
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uDropCount) break;
    body = melt(length(p - uDrops[i].xy) - uDrops[i].z, body, max(uDrops[i].w, 1e-3));
  }
#endif
  return body;
}
float blobRect(vec2 p) {
#ifdef FACE
  if (uFrameOn.y > 0.0) return squircle(p - uBlob.xy, uBlob.zw, uBlobShape.x, 1.0);
#endif
  return roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x);
}
float blobSoft(vec2 p) {
  float k = uBlobShape.y;
  if (uBlobNeck.y > 0.0) {
    float n = (p.x - uBlobNeck.x) / uBlobNeck.y;
    k *= exp(0.2 - sqrt(n * n + 0.04));
  }
  if (uBlobFade.x > 0.0) {
    float back = smoothstep(-uHalf.y, -uHalf.y + 2.0 * uHalf.y * max(uBlobFade.y, 0.01), p.y * sign(uBlob.y));
    k *= mix(1.0, back, uBlobFade.x);
  }
  return max(k, 1e-3);
}
float selfShape(vec2 p) {
  float s = bodyShape(p);
#ifdef BLOB
  if (uBlobShape.y <= 0.0) return s;
  return melt(blobRect(p), s, blobSoft(p));
#else
  return s;
#endif
}
float nearBox(int i, vec2 p) {
  return roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].x);
}
float shape(vec2 p) {
  float s = selfShape(p);
#if defined(NEAR) || defined(BLOB)
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    s = melt(nearBox(i, p), s, max(uNearShape[i].z, 1e-3));
  }
#else
  if (uNever > 0.0) s = min(s, length(p) - uNever);
#endif
  return s;
}
float caster(vec2 p) {
  return uBlobShape.y > 0.0 && uBlobLine.z > 0.5 ? bodyShape(p) : shape(p);
}
float field(vec2 p) {
  float f = bodyRect(p - vec2(uBodyX, 0.0), uFieldCorners);
#ifdef BLOB
  if (uBlobShape.y > 0.0) f = melt(blobRect(p), f, blobSoft(p));
#endif
#ifdef NEAR
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    f = melt(roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].y), f, max(uNearShape[i].z, 1e-3));
  }
#endif
  return f;
}
float dim(float k) { return pow(clamp(k, 0.0, 1.0), 1.0 / 2.2); }
vec3 dim(vec3 k) { return pow(clamp(k, 0.0, 1.0), vec3(1.0 / 2.2)); }
float height(vec2 p, float bevel) {
  float t = pow(clamp(-shape(p) / bevel, 0.0, 1.0), 1.0 / 1.4);
  return sqrt(1.0 - (1.0 - t) * (1.0 - t));
}
float radialRatio(float d) {
  return clamp(1.0 - abs(d) / (min(uHalf.x, uHalf.y) * uEdgeBand / 0.35), 0.0, 1.0);
}
vec2 radialBend(vec2 q, float d) {
  vec2 c = q - vec2(uBodyX, 0.0);
  float k = pow(radialRatio(d), uBendCurve) * smoothstep(1.5 * uCssPx, -0.5 * uCssPx, d);
  return -c / max(length(c), 1e-4) * k * uRadial;
}
vec3 frostedRadial(vec2 q, float dq, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    vec2 t = q + r * vec2(cos(a), sin(a));
    float dt = shape(t);
    float w = exp(-0.5 * r * r / (sigma * sigma)) * step(dt, 0.0);
    sum += backdrop(toUv(uCenter + t + radialBend(t, dt)), lod) * w;
    total += w;
  }
  return total > 1e-4 ? sum / total : backdrop(toUv(uCenter + q + radialBend(q, dq)), lod);
}
float frostDeep(float d) {
  if (uFrostPass.x < 1.5) return 0.0;
  float band = 4.0 * uFrostPass.y * uDevicePx;
  return 1.0 - smoothstep(-band, -0.5 * band, d);
}
vec3 frostPicture() {
  return texture(uFrostPic, (gl_FragCoord.xy - uAt) * uFrostPass.zw).rgb;
}

#ifdef FACE
vec4 spelled(float x) {
  highp uint bits = floatBitsToUint(x);
  return vec4(uvec4(bits, bits >> 8, bits >> 16, bits >> 24) & 255u) / 255.0;
}
float kept(int colour) {
  highp uvec4 b = uvec4(texelFetch(uKeptPic, ivec3(ivec2(gl_FragCoord.xy - uAt - uKept.yz), colour), 0) * 255.0 + 0.5);
  return uintBitsToFloat(b.x | b.y << 8 | b.z << 16 | b.w << 24);
}
vec3 faceFrost(vec2 p, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    float w = exp(-0.5 * r * r / (sigma * sigma));
    sum += pow(max(backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod), vec3(0.0)), vec3(uFaceBend.w)) * w;
    total += w;
  }
  return pow(sum / total, vec3(1.0 / uFaceBend.w));
}
vec3 faceGlass(vec3 frost, vec2 local, vec2 n, float d) {
  float px = uDevicePx / uCssPx;
  float dist = d / uCssPx;
  float within = max(-dist, 0.0);
  float halfMin = min(uHalf.x, uHalf.y) / uCssPx;
  float luma = faceLuma(frost);
  float most = max(max(frost.r, frost.g), frost.b);
  float chroma = most - min(min(frost.r, frost.g), frost.b);
  float saturation = uFace.w * (1.0 - 0.38 * smoothstep(0.12, 0.72, chroma));
  vec3 seen = uFace.x > 0.0 ? clamp(vec3(uFace.x + luma * (uFace.y - uFace.z * luma)) + (frost - luma) * saturation, 0.0, 1.0) : frost;
  if (within < 1.0 && uFace.x > 0.0) {
    float outer = max(16.0, halfMin * 0.5) * tabProfile(within, max(16.0, halfMin * 0.4));
    seen = mix(seen, faceFrost(uCenter + local + n * outer * uCssPx, uFaceMore.y), 0.6 * (1.0 - within));
  }
  if (uFaceTint.a > 0.0) seen = mix(seen, clamp(uFaceTint.rgb * (0.75 + 0.5 * faceLuma(seen)), 0.0, 1.0), uFaceTint.a);
  vec3 lit = faceFinish(seen, n, dist, px, uFaceLight.xy, uFaceAim);
  bool crisp = uFaceMore.y <= 0.0;
  float reach = min(crisp ? 5.0 : 12.0, 0.6 * halfMin);
  if (within < reach && uFaceAim >= 0.0) {
    float wash = 1.0 - within / reach;
    vec2 edge = uCenter + local - n * d;
    vec2 ray = n * 60.0 * uCssPx;
    float soft = uFaceMore.y * 1.6;
    vec3 nearby;
    if (crisp) {
      vec2 side = vec2(-ray.y, ray.x) * 0.1;
      nearby = 0.24 * around(edge + ray * 0.24 - side, 0.0) + 0.22 * around(edge + ray * 0.4 + side, 0.0) + 0.2 * around(edge + ray * 0.57, 0.0) + 0.18 * around(edge + ray * 0.76 - side, 0.0) + 0.16 * around(edge + ray * 0.98 + side, 0.0);
    } else {
      vec3 far = around(edge + ray, soft);
      nearby = max(0.42 * around(edge + ray * 0.33, soft) + 0.34 * around(edge + ray * 0.66, soft) + 0.24 * far, 0.62 * far);
    }
    float hue = max(max(nearby.r, nearby.g), nearby.b) - min(min(nearby.r, nearby.g), nearby.b);
    if (hue > 0.008) {
      vec3 delta = max(nearby - around(edge, soft), vec3(0.0));
      float peak = max(max(delta.r, delta.g), delta.b);
      if (peak > 0.0) {
        float bevel = faceLine(-dist, 1.2, px) / max(faceCover(dist, px), 1e-4);
        vec2 off = (local - n * d - vec2(uBodyX, 0.0)) / uHalf;
        float glint = 1.0 - smoothstep(0.0, 0.75, abs(dot(off, vec2(-n.y, n.x))));
        lit += (1.0 - lit) * delta * (crisp ? 0.55 : inversesqrt(0.05 + peak)) * smoothstep(0.008, 0.075, hue) * (0.3 * wash * wash + (0.66 + 0.2 * glint) * bevel);
      }
    }
  }
  return lit;
}
#endif
void main() {
  bool pre = uFrostPass.x > 0.5 && uFrostPass.x < 1.5;
  vec2 fc = gl_FragCoord.xy - uAt;
  if (pre) fc *= uFrostPass.y;
  float frostReach = pre ? 1.0 + 2.0 * uFrostPass.y * uDevicePx : 1.0;
  vec2 px = vec2(fc.x, uSize.y - fc.y);
  vec2 local = px / uUnit - uCenter;
  float dist = shape(local);
#ifdef FACE
  bool faced = uFaceBend.x > 0.0;
  bool blends = faced && uFaceMore.x < 1.0;
  if (faced && uTab.x > 0.0) {
    outColor = pre ? vec4(0.0) : tabFace((local - vec2(uBodyX, 0.0)) / uCssPx);
    return;
  }
#endif

  float side = -1.0;
  float share = 1.0;
  float mine = dist;
  float nearTotal = 1.0;
  float nearT[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float nearD[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float scale = 1.0;
  float bevel = uBevel;
  float refract = uRefract;
  float blurShift = uBlurShift;
  float shadowAmount = uShadow;
  float shadowSoft = uShadowSoft;
  float shadowOffset = uShadowOffset;
  float ny = local.y / uHalf.y;
  float nx = (local.x - uBodyX) / uHalf.x;
  float ly = local.y;
  vec2 lightDir = uLightDir;
  vec3 lineColor = uBorder;
  float lineAlpha = step(1e-4, uBorderWidth) * uBorderAlpha;
  float lineWidth = uBorderWidth;
  vec3 mirrorShape = vec3(uMirror.z, uReach, uSoft);
  float glowNear = 0.0;
  float lightNear = 0.0;
  float ownLight = 1.0;
  if (uNearCount > 0.0) {
    mine = selfShape(local);
    float nearest = 1e9;
    float sumScale = 1.0;
    float sumBevel = uBevel;
    float sumRefract = uRefract;
    vec3 sumShadow = vec3(uShadow, uShadowSoft, uShadowOffset);
    vec3 sumPlace = vec3(ny, nx, ly);
    vec2 sumDir = uLightDir;
    vec3 sumLine = uBorder * lineAlpha;
    float sumAlpha = lineAlpha;
    float sumWidth = uBorderWidth * lineAlpha;
    vec3 sumMirror = mirrorShape;
    float apartAll = 0.0;
    float glowJoined = 0.0;
    float lightJoined = 0.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float d = nearBox(i, local);
      nearD[i] = d;
      nearest = min(nearest, d);
      float t = clamp(0.5 + (mine - d) / max(uNearShape[i].z, 1e-3), 0.0, 1.0);
      nearT[i] = t;
      float r = t / max(1.0 - t, 1e-4);
      nearTotal += r;
      vec4 n = uNear[i];
      sumScale += r * uNearShade[i].w;
      sumBevel += r * uNearShape[i].w;
      sumRefract += r * uNearLook[i].x;
      sumShadow += r * uNearShade[i].xyz;
      sumPlace += r * vec3((local.y - n.y) / n.w, (local.x - n.x) / n.z, local.y - n.y);
      sumDir += r * vec2(cos(uNearLook[i].w), sin(uNearLook[i].w));
      float a = uNearLine[i].w;
      sumLine += r * a * uNearLine[i].rgb;
      sumAlpha += r * a;
      sumWidth += r * a * uNearLook[i].z;
      sumMirror += r * uNearMirror[i].xyz;
      float join = uNearPair[i].y * exp(-max(d - mine, 0.0) / max(uHalf.y * uNearFade, 0.5));
      float apart = r * (1.0 - join);
      apartAll += apart;
      vec2 gd = (local - uNearGlow[i].xy) / max(uNearGlow[i].z, 1.0);
      float glow = uNearGlow[i].w * exp(-dot(gd, gd));
      float light = uNearLight[i].w * max(1.0 - length(local - uNearLight[i].xy) / max(uNearLight[i].z, 1e-3), 0.0);
      glowNear += apart * glow;
      lightNear += apart * light;
      glowJoined += join * glow;
      lightJoined += join * light;
    }
    side = mine - nearest;
    share = clamp(0.5 - side / (4.0 * uDevicePx), 0.0, 1.0);
    scale = sumScale / nearTotal;
    bevel = sumBevel / nearTotal;
    refract = sumRefract / nearTotal;
    blurShift = uBlurShift + log2(max(scale, 1e-3));
    shadowAmount = sumShadow.x / nearTotal;
    shadowSoft = sumShadow.y / nearTotal;
    shadowOffset = sumShadow.z / nearTotal;
    ny = sumPlace.x / nearTotal;
    nx = sumPlace.y / nearTotal;
    ly = sumPlace.z / nearTotal;
    if (dot(sumDir, sumDir) > 1e-6) lightDir = normalize(sumDir);
    lineAlpha = sumAlpha / nearTotal;
    if (sumAlpha > 1e-4) {
      lineColor = sumLine / sumAlpha;
      lineWidth = sumWidth / sumAlpha;
    }
    mirrorShape = sumMirror / nearTotal;
    glowNear = glowNear / nearTotal + glowJoined;
    lightNear = lightNear / nearTotal + lightJoined;
    ownLight = 1.0 - apartAll / nearTotal;
  }

  float aa = max(fwidth(dist), 1e-4);
#ifdef FACE
  if (faced && !blends) aa = 0.8 * uDevicePx;
#endif
  float mask = 1.0 - smoothstep(-aa, aa, dist);
  float cover = 1.0;
#ifdef NEAR
  if (uNearCount > 0.0) {
    float fade = 4.0 * uCssPx;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float s = mine - nearD[i];
      if (uNearPair[i].x > 0.5) cover *= step(s, fade + 2.0 * uDevicePx);
      else cover *= smoothstep(fade, -fade, s);
    }
  }
#else
  if (uNever > 0.0) cover *= uNever;
#endif
  bool bare = !pre && mask * cover < 1.0;

  float border = min(min(px.x - uRoom.x, px.y - uRoom.y), min(uSize.x - px.x - uRoom.x, uSize.y - px.y));
  float stacked = 0.0;
#ifdef NEAR
  if (bare && uNearCount > 0.0) {
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      vec4 n = uNear[i];
      float gapX = abs(n.x - uBodyX) - uHalf.x - n.z;
      float gapY = abs(n.y) - uHalf.y - n.w;
      stacked = max(stacked, smoothstep(0.0, 1.0, (gapY - gapX) / max(min(uHalf.y, n.w), 1e-3)));
    }
  }
#endif
  float sh = 0.0;
  bool shaded = bare && (uShadow > 0.0 || uNearCount > 0.0);
#ifdef FACE
  if (faced && !blends) shaded = false;
#endif
  if (shaded) {
    float vFade = smoothstep(-0.1, 0.9, ny) * 0.92 + 0.08;
    float outside = mix(smoothstep(-4.0 * scale, 14.0 * scale, dist), 1.0, uShadowFlush);
    float near = 1.0 - smoothstep(-6.0 * scale, shadowSoft, caster(local - vec2(0.0, shadowOffset)));
    float far = 1.0 - smoothstep(-10.0 * scale, shadowSoft * 1.5, caster(local - vec2(0.0, shadowOffset * 1.6)));
    sh = clamp((near + far) * shadowAmount * vFade * outside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
    if (stacked > 0.0) {
      bool alone = uBlobShape.y > 0.0 && uBlobLine.z > 0.5;
      vec2 nearAt = local - vec2(0.0, uShadowOffset);
      vec2 farAt = local - vec2(0.0, uShadowOffset * 1.6);
      float ownNear = 1.0 - smoothstep(-6.0, uShadowSoft, alone ? bodyShape(nearAt) : selfShape(nearAt));
      float ownFar = 1.0 - smoothstep(-10.0, uShadowSoft * 1.5, alone ? bodyShape(farAt) : selfShape(farAt));
      float ownFade = smoothstep(-0.1, 0.9, local.y / uHalf.y) * 0.92 + 0.08;
      float ownOutside = mix(smoothstep(-4.0, 14.0, mine), 1.0, uShadowFlush);
      float own = clamp((ownNear + ownFar) * uShadow * ownFade * ownOutside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
      sh = mix(sh, own, stacked);
    }
  }
  vec4 outsideCol = vec4(0.0, 0.0, 0.0, 1.0 - dim(1.0 - sh));
#ifdef FACE
  if (faced && bare) {
    float shade = uFaceCast.z * (1.0 - faceEdge(caster(local - vec2(0.0, uFaceCast.x * uCssPx)) / (uFaceCast.y * uCssPx)));
    float d = dist / uCssPx;
    if (d < 2.5 && uFaceLight.z > 0.0) {
      float e = 0.5 * uCssPx;
      vec2 n = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);
      shade += (1.0 - shade) * faceHairline(backdrop(toUv(uCenter + local), 0.0), n, d, uDevicePx / uCssPx, uFaceLight.zw);
    }
    outsideCol = mix(outsideCol, vec4(0.0, 0.0, 0.0, shade), uFaceMore.x);
  }
  float frameHere = uFrameOn.y > 0.0 ? max(uFrameOn.x, uBlobShape.y > 0.0 ? smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners)) : 0.0) : 0.0;
  vec2 frameOut = vec2(0.0, -1.0);
#ifdef FRAME
  if (frameHere > 0.0 && dist > -18.0 * uCssPx && dist < 2.5 * uCssPx) {
    float e = 0.5 * uCssPx;
    frameOut = normalize(vec2(shape(local + vec2(e, 0.0)) - shape(local - vec2(e, 0.0)), shape(local + vec2(0.0, e)) - shape(local - vec2(0.0, e))) + 1e-6);
    float line = frameHere * faceHairline(backdrop(toUv(uCenter + local), 0.0), frameOut, dist / uCssPx, uDevicePx / uCssPx, uFrame.zw);
    outsideCol = vec4(0.0, 0.0, 0.0, line) + outsideCol * (1.0 - line);
  }
#endif
#endif

  float glowAt = 0.0;
  if (uGlow.w > 0.0) {
    vec2 gd = (local - uGlow.xy) / max(uGlow.z, 1.0);
    glowAt = uGlow.w * exp(-dot(gd, gd));
    if (uGlowHalo.x > 0.5) {
      float edgeDist = uGlowHalo.x > 1.5 ? roundRect(local - uBlob.xy, uBlob.zw, uBlobShape.x) : bodyRect(local - vec2(uBodyX, 0.0), uCorners);
      float halo = glowAt * uGlowHalo.y * exp(-max(edgeDist, 0.0) / 28.0) * smoothstep(0.0, 14.0, border);
      float pageL = max(dot(uSurface, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
      float pageMax = max(max(uSurface.r, uSurface.g), uSurface.b);
      float cover = clamp((pow(pageL, 1.0 / (1.0 + halo)) / pageL - 1.0) * pageMax / max(1.0 - pageMax, 1e-3), 0.0, 1.0);
      outsideCol = vec4(uSurface / max(pageMax, 1e-3) * cover, cover + outsideCol.a * (1.0 - cover));
    }
  }

  if (uNearCount > 0.0) {
    outsideCol *= stacked > 0.0 ? mix(share, 1.0, stacked) : share;
    if (cover <= 0.0 && !pre) {
      outColor = outsideCol * (1.0 - mask);
      return;
    }
  }
  if (mask <= 0.0 && !pre) {
    outColor = outsideCol;
    return;
  }

#ifdef FACE
  vec3 faceBody = vec3(0.0);
  float faceShare = blends ? uFaceMore.x * (uBlobShape.y > 0.0 ? 1.0 - smoothstep(-2.0, uFaceMore.z, bodyRect(local - vec2(uBodyX, 0.0), uCorners)) : 1.0) : 1.0;
  if (faced && faceShare > 0.0 && !(pre && blends)) {
    float e = 0.5 * uCssPx;
    vec2 n = normalize(vec2(shape(local + vec2(e, 0.0)) - shape(local - vec2(e, 0.0)), shape(local + vec2(0.0, e)) - shape(local - vec2(0.0, e))) + 1e-6);
    float halfMin = min(uHalf.x, uHalf.y);
    float pull = halfMin * uFaceBend.y * tabProfile(max(-dist, 0.0), clamp(uFaceBend.x * uCssPx, uCssPx, halfMin));
    float deep = pre || blends ? 0.0 : frostDeep(dist);
    vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
    if (uKept.x > 3.5) frost = vec3(kept(0), kept(1), kept(2));
    else if (deep < 1.0) {
      vec2 at = uCenter + local;
      vec3 here = uFaceMore.y > 0.0 ? faceFrost(at - n * pull, uFaceMore.y) : backdrop(toUv(at - n * pull), 0.0);
      float parted = uFaceMade.x * pull / max(halfMin * uFaceBend.y, 1e-3);
      if (parted > 0.001) {
        vec2 red = at - n * pull * (1.0 - parted);
        vec2 blue = at - n * pull * (1.0 + parted);
        here.r = uFaceMore.y > 0.0 ? faceFrost(red, uFaceMore.y).r : backdrop(toUv(red), 0.0).r;
        here.b = uFaceMore.y > 0.0 ? faceFrost(blue, uFaceMore.y).b : backdrop(toUv(blue), 0.0).b;
      }
      frost = mix(here, frost, deep);
    }
    if (pre) {
      outColor = vec4(frost, 1.0);
      return;
    }
    if (uKept.x > 0.5 && uKept.x < 3.5) {
      outColor = spelled(uKept.x < 1.5 ? frost.r : uKept.x < 2.5 ? frost.g : frost.b);
      return;
    }
    vec3 face = faceGlass(frost * (1.0 - uFaceBend.z), local, n, dist);
    faceBody = face;
    if (uFaceAim >= 0.0) {
      float glow = glowAt;
      if (uNearCount > 0.0) glow = glow * ownLight + glowNear;
      float faceL = max(faceLuma(face), 1e-4);
      face *= pow(faceL, 1.0 / (1.0 + glow)) / faceL;
      float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;
      if (uNearCount > 0.0) white = white * ownLight + lightNear;
      face = mix(face, vec3(1.0), min(white, 1.0));
#ifdef LIT
      if (!blends) {
        outColor = mix(outsideCol, vec4(clamp(face, 0.0, 1.0), 1.0), mask * cover);
        return;
      }
      faceBody = face;
#else
      outColor = mix(outsideCol, vec4(clamp(face, 0.0, 1.0), 1.0), mask * cover);
      return;
#endif
    }
  }
#endif

#ifdef LIT
  float lit = 1.0;
  if (uBlobShape.y > 0.0) lit = 1.0 - smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners));
  float own = (1.0 - lit) * uBlobLine.z;
  float frostCover = mix(uFrost, uBlobMat.x, own);
  float frostBlur = mix(uFrostBlur, uBlobMat.y, own);
  float bendCurve = mix(uBendCurve, uBlobMat.z, own);
  float edgeBand = mix(uEdgeBand, uBlobMat.w, own);

  float e = 1.25 * scale;
  float h = height(local, bevel);
  vec2 grad = vec2(height(local + vec2(e, 0.0), bevel) - h, height(local + vec2(0.0, e), bevel) - h) / e;
  vec3 normal = normalize(vec3(-grad * 42.0 * scale, 1.0));
  float depth = clamp(1.0 - h, 0.0, 1.0);
  float edge = 1.0 - smoothstep(0.0, bevel * edgeBand, -dist);
  vec2 dir = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);

  vec3 glass;
#ifdef FACE
  if (faced && !blends) {
    glass = faceBody;
  } else if (uTab.x > 0.0) {
    glass = tabLens((local - vec2(uBodyX, 0.0)) / (uCssPx * uFaceCast.w));
  } else
#endif
  if (uTextured > 0.5 && uBezel.x > 0.0) {
    float fd = field(local);
    vec2 way = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
    float x = clamp(-dist / uBezel.x, 0.0, 1.0);
    float pull = uBezel.y * (1.0 - sqrt((2.0 - x) * x));
    vec2 middle = uCenter + vec2(uBodyX, 0.0);
    vec2 base = middle + (local - vec2(uBodyX, 0.0)) / uBezel.z - way * pull;
    vec2 spread = way * pull * uBezel.w;
    bool split = dot(spread, spread) * uUnit * uUnit >= 0.04;
    if (frostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) {
        vec3 here = split
          ? vec3(frosted(base + spread * 0.7778, frostBlur).r, frosted(base, frostBlur).g, frosted(base - spread * 0.7778, frostBlur).b)
          : frosted(base, frostBlur);
        frost = mix(here, frost, deep);
      }
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = frost;
    } else if (split) {
      float wide = max(log2(max(length(spread) * uUnit / 3.0, 1.0)), 0.0);
      vec3 a = backdrop(toUv(base + spread), wide);
      vec3 b = backdrop(toUv(base + spread * 0.6667), wide);
      vec3 c = backdrop(toUv(base + spread * 0.3333), wide);
      vec3 d = backdrop(toUv(base), wide);
      vec3 f = backdrop(toUv(base - spread * 0.3333), wide);
      vec3 g = backdrop(toUv(base - spread * 0.6667), wide);
      vec3 k = backdrop(toUv(base - spread), wide);
      glass = vec3(
        (a.r + b.r * 0.6667 + c.r * 0.3333) * 0.5,
        (b.g * 0.3333 + c.g * 0.6667 + d.g + f.g * 0.6667 + g.g * 0.3333) / 3.0,
        (f.b * 0.3333 + g.b * 0.6667 + k.b) * 0.5);
    } else {
      glass = backdrop(toUv(base), 0.0);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5 && (uRadial.x > 0.0 || uRadial.y > 0.0)) {
    float ratio = radialRatio(dist);
    float sharpLod = max(uBlurShift, 0.0);
    if (uFrostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frostedRadial(local, dist, uFrostBlur * mix(1.0, uFrostEdge, pow(ratio, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod), frost, uFrostMix) : frost;
    } else {
      glass = bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5) {
    float bendEdge = edge;
    vec2 bendDir = dir;
    if (uBand > 0.0) {
      float fd = field(local);
      bendDir = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
      bendEdge = 1.0 - smoothstep(0.0, uBand, -fd);
    }
    vec2 magnified = local / (uMag * h + 1.0);
    vec2 bend = -bendDir * refract * pow(bendEdge, bendCurve);
    float split = uDisp * 0.35 * (1.0 - own);
    float lod = max(mix(uBlurCenter, uBlurEdge, pow(bendEdge, 1.3)) + blurShift, 0.0);
    vec2 at = uCenter + magnified;
    if (frostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frosted(at + bend, frostBlur * mix(1.0, uFrostEdge, pow(bendEdge, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(at, bend, split, lod), frost, uFrostMix) : frost;
    } else {
      glass = bent(at, bend, split, lod);
    }
    float vivid = mix(uSaturation, uBlobLook.w, own);
    if (vivid != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, vivid), 0.0);
  } else {
    glass = mix(uSurface, uColor, 1.0 - edge * uEdgeClear);
  }

  if (pre) {
    outColor = vec4(0.0);
    return;
  }

  float top = ((1.0 - smoothstep(-0.05, 0.75, ny)) * (1.0 - nx * 0.12) * uTopRefl * 0.6 + uTopBase) * lit;
  vec3 topDim = dim(1.0 - vec3(1.0, 1.0, 0.72) * top);
  glass *= topDim;
  vec3 seenThrough = glass;

  glass = mix(glass, mix(uColor, uBlobLook.rgb, own), frostCover * step(0.5, uTextured));
#ifdef FACE
  if (blends && uFaceAim < 0.0) glass = mix(glass, faceBody, faceShare);
#endif
  float mirrorShare = 1.0;
#ifdef NEAR
  if (uNearCount > 0.0) {
    vec3 sumLook = glass;
    float sumW = 1.0;
    float sumMirrors = 1.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      bool clearNear = uNearLook[i].y > 0.5;
      float t = clearNear == (uTextured > 0.5) ? nearT[i] : (clearNear ? 0.0 : min(1.0, 2.0 * nearT[i]));
      float w = t / max(1.0 - t, 1e-4);
      vec3 look = clearNear ? mix(seenThrough, uNearTint[i].rgb, uNearTint[i].a) : mix(uSurface, uNearTint[i].rgb, 1.0 - edge * uEdgeClear) * topDim;
      sumLook += w * look;
      sumW += w;
      sumMirrors += w * uNearMirror[i].w;
    }
    glass = sumLook / sumW;
    mirrorShare = sumMirrors / sumW;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      mirrorShare *= 1.0 - 4.0 * nearT[i] * (1.0 - nearT[i]);
    }
  }
#endif

  float up = clamp(-dir.y, 0.0, 1.0);
  float right = clamp(dir.x, 0.0, 1.0);
  float left = clamp(-dir.x, 0.0, 1.0);
  float down = clamp(dir.y, 0.0, 1.0);
  float inner = uInner * lit;
  float innerBand = smoothstep(bevel * -0.19, bevel * -0.024, dist);
  glass *= dim(1.0 - innerBand * (up + left * 0.6 + right * 0.3 + down * 0.15) * inner * 2.2);
  float deepBand = smoothstep(bevel * -0.73, bevel * -0.13, dist);
  glass *= dim(1.0 - deepBand * left * inner * 2.0);
  float hx = (dist + bevel * 0.45) / (bevel * 0.26);
  float ring = exp(-hx * hx);
  glass *= dim(1.0 - ring * (right * 0.9 + up * 0.5 + left * 0.4 + down * 0.3) * inner * 1.5);

  float fresnel = pow(clamp(1.0 - normal.z, 0.0, 1.0), 6.0);
  float rimW = max(uDevicePx * 1.1, scale) * uRimWidth;
  float rimLine = 1.0 - smoothstep(0.0, rimW * 1.6, abs(dist + rimW * 1.8));
  float fall = exp(-(ly / (30.0 * scale)) * (ly / (30.0 * scale)));
  float studio = right * right * fall * 0.9 + down * down * 0.2 + left * left * 0.55;
  float lightCos = dot(dir, lightDir);
  float facing = clamp(lightCos, 0.0, 1.0);
  float away = clamp(-lightCos, 0.0, 1.0);
  float aimed = facing * facing * 0.9 + away * away * 0.55;
  float lean = uLightMix * 0.4;
  float rimDir = mix(studio, aimed, lean);
  float front = mix(right, facing, lean);
  float back = mix(left, away, lean);
  float into = clamp(-dist / mirrorShape.x, 0.0, 1.0);
  float look = mirrorShape.y * (1.0 - into);
  vec2 rimAt = uCenter + local - dir * dist;
  vec2 across = vec2(-dir.y, dir.x) * mirrorShape.z * 0.7;
  bool mirrors = uMirror.x + uMirror.y > 0.0 && into < 1.0;
  float inside = min(uHalf.x, uHalf.y);
  vec3 seen = vec3(0.0);
  vec3 under = mirrors ? vec3(0.0) : uSurface;
  for (int i = 0; i < 3; i++) {
    float ahead = look * (0.4 + 0.3 * float(i));
    vec2 at = rimAt + dir * ahead;
    seen += (around(at, mirrorShape.z) * 0.4 + around(at + across, mirrorShape.z) * 0.3 + around(at - across, mirrorShape.z) * 0.3) * uSeen[i];
    if (mirrors) {
      vec2 below = rimAt - dir * min(ahead, inside);
      under += (around(below, mirrorShape.z) * 0.4 + around(below + across, mirrorShape.z) * 0.3 + around(below - across, mirrorShape.z) * 0.3) * uSeen[i];
    }
  }
  vec3 lies = abs(under - uSurface);
  under = mix(uSurface, under, smoothstep(uUnder.x, uUnder.y, max(max(lies.r, lies.g), lies.b)));
  float seenMax = max(max(seen.r, seen.g), seen.b);
  vec3 bounce = mix(vec3(1.0), seen / max(seenMax, 1e-3), smoothstep(0.08, 0.5, seenMax) * uBounce.y);
  vec3 rimCol = mix(vec3(1.0), bounce, down * 0.6);
  rimCol = mix(rimCol, bounce * uBounce.x, back * 0.85);
  glass += rimCol * (rimLine * rimDir * uRim + fresnel * front * uFresnel * step(0.001, uRim)) * lit;

  vec3 differs = (seen - under) * uSeen.w;
  float much = max(max(abs(differs.r), abs(differs.g)), abs(differs.b));
  vec3 hue = differs / max(much, 1e-4);
  much = min(much, 1.0);
  float band = pow(1.0 - into, uFall) * uMirror.y * smoothstep(0.0, rimW * 1.8, -dist);
  float mirror = min(lit * max(rimLine * uMirror.x, band), 1.0) * much * mirrorShare;
  glass *= 1.0 - max(-hue, 0.0) * mirror * uMirror.w;
  glass += max(clamp(under + hue, 0.0, 1.0) - glass, 0.0) * mirror;

  float glassL = max(dot(glass, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
  float glowHere = glowAt * mix(uGlowBlob, 1.0, lit);
  if (uNearCount > 0.0) glowHere = glowHere * ownLight + glowNear;
  glass *= pow(glassL, 1.0 / (1.0 + glowHere)) / glassL;

  float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;
  if (uNearCount > 0.0) white = white * ownLight + lightNear;
  if (white > 0.0) glass = mix(glass, vec3(1.0), min(white, 1.0));

  glass += vec3(1.0, 0.92, 0.86) * smoothstep(0.72, 0.98, depth) * down * uCaustic * lit;

  glass = mix(glass, lineColor, smoothstep(-lineWidth - aa, -lineWidth + aa, dist) * lineAlpha);
  if (uOutlineWidth > 0.0) glass = mix(glass, uOutline.rgb, smoothstep(-uOutlineWidth - aa, -uOutlineWidth + aa, dist) * uOutline.a);
  if (uBezelShine > 0.0) {
    float toLight = abs(dir.x + dir.y);
    float along = max(-dist, 0.0) / (1.22 * uCssPx * sqrt(max(1.0, toLight)));
    if (along < 1.0) glass = mix(glass, vec3(1.0), uBezelShine * pow(min(1.0, toLight), 1.5) * (1.0 - pow(along, 1.5)));
  }
  glass = mix(glass, vec3(uBlobLine.w), smoothstep(-uBlobLine.x - aa, -uBlobLine.x + aa, dist) * uBlobLine.y * own);
#ifdef FACE
  if (frameHere > 0.0 && dist > -18.0 * uCssPx) {
    float px = uDevicePx / uCssPx;
    float d = dist / uCssPx;
    vec3 framed = faceFinish(clamp(glass, 0.0, 1.0), frameOut, d, px, uFrame.xy, 0.0);
    if (d > -12.0) {
      float wash = 1.0 + min(d, 0.0) / 12.0;
      vec2 edge = uCenter + local - frameOut * dist;
      vec2 ray = frameOut * 24.0 * uCssPx;
      float lod = log2(max(12.0 * uCssPx * uUnit, 1.0));
      vec3 nearby = 0.4 * backdrop(toUv(edge + ray * 0.33), lod) + 0.35 * backdrop(toUv(edge + ray * 0.66), lod) + 0.25 * backdrop(toUv(edge + ray), lod);
      vec3 delta = max(nearby - backdrop(toUv(edge), lod), vec3(0.0));
      float peak = max(max(delta.r, delta.g), delta.b);
      float hue = max(max(nearby.r, nearby.g), nearby.b) - min(min(nearby.r, nearby.g), nearby.b);
      if (peak > 0.0 && hue > 0.008) {
        float bevel = faceLine(-d, 1.2, px) / max(faceCover(d, px), 1e-4);
        framed += (1.0 - framed) * delta * inversesqrt(0.05 + peak) * smoothstep(0.008, 0.075, hue) * (0.3 * wash * wash + 0.76 * bevel);
      }
    }
    glass = mix(glass, framed, frameHere);
  }
  if (blends && uFaceAim >= 0.0) glass = mix(glass, faceBody, faceShare);
#endif
  vec4 col = mix(outsideCol, vec4(clamp(glass, 0.0, 1.0), 1.0), mask * cover);
  vec4 fg = texture(uFront, (gl_FragCoord.xy - uAt) / uSize) * mask * cover * uFrost * step(0.5, uTextured);
  outColor = fg + col * (1.0 - fg.a);
#endif
}
`;function kl(){let t=document.createElement("canvas"),e=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!e)return null;let o=(n,r)=>{let u=e.createShader(n);return u?(e.shaderSource(u,r),e.compileShader(u),u):null},a=e.getExtension("KHR_parallel_shader_compile"),s=o(e.VERTEX_SHADER,El);if(!s)return null;let l=0;e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(l),e.vertexAttribPointer(l,2,e.FLOAT,!1,0,0);let d=()=>{let n=document.createElement("canvas");return{canvas:n,ctx:n.getContext("2d")}},m=n=>{e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,n?e.LINEAR_MIPMAP_LINEAR:e.LINEAR)},p=n=>{let r=e.createTexture();return e.bindTexture(e.TEXTURE_2D,r),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),m(n),n&&e.generateMipmap(e.TEXTURE_2D),r},x={clear:d(),face:d()},f=(n,r,u,c)=>n.tex&&n.w===r&&n.h===u?(e.bindTexture(e.TEXTURE_2D,n.tex),!1):(n.tex&&e.deleteTexture(n.tex),n.tex=e.createTexture(),e.bindTexture(e.TEXTURE_2D,n.tex),m(c),e.texStorage2D(e.TEXTURE_2D,c?Math.floor(Math.log2(Math.max(r,u)))+1:1,e.RGBA8,r,u),n.w=r,n.h=u,!0),v=(n,r,u,c,g=u,b=x.clear)=>{let i=r.width,S=r.height;if(f(n,i,S,u)&&(c=null),c&&b.ctx){let E=Math.min(i,Math.max(b.canvas.width,c.w)),z=Math.min(S,Math.max(b.canvas.height,c.h));(b.canvas.width!==E||b.canvas.height!==z)&&(b.canvas.width=E,b.canvas.height=z),c={x:Math.min(c.x,i-E),y:Math.min(c.y,S-z),w:E,h:z};let q=b.ctx;q.globalCompositeOperation="copy",q.imageSmoothingEnabled=!1,q.drawImage(r,c.x,c.y,c.w,c.h,0,0,c.w,c.h),e.texSubImage2D(e.TEXTURE_2D,0,c.x,S-c.y-c.h,e.RGBA,e.UNSIGNED_BYTE,b.canvas)}else c=null,e.texSubImage2D(e.TEXTURE_2D,0,0,0,e.RGBA,e.UNSIGNED_BYTE,r);return g&&e.generateMipmap(e.TEXTURE_2D),c??null},y=d(),h=d();if(!y.ctx||!h.ctx)return null;let w=12,T=new Map,L=0,I=(n,r)=>{let u=d();return u.canvas.width=n,u.canvas.height=r,u},A=(n,r,u,c,g)=>{let b=`${n}x${r}|${u}x${c}`,i=T.get(b);if(!i){if(T.size>=w){let S="",E=1/0;for(let[q,Z]of T)Z.used<E&&([S,E]=[q,Z.used]);let z=T.get(S);for(let q of z?[z.back,z.front]:[])q&&(q.canvas.width=q.canvas.height=0);T.delete(S)}T.set(b,i={back:I(n,r),front:null,used:0,of:g})}return u&&!i.front&&(i.front=I(u,c)),i.used=++L,i},j={most:2},V=(n,r)=>{let u=n.refraction;if(!u||n.blob?.material||W(u.blurMix??1)<1)return 0;let c=Math.max(0,u.blur??0)*Math.min(1,Math.max(.05,n.tune?.frostEdge??1))*r;return c>0?W(Math.floor(Math.log2(c*.8)-.5),0,j.most):0},ge=(n,r,u)=>{let c=n.refraction;return c.tab?!0:u||n.face||n.frame||(c.blur??0)>0||n.blob||(n.droplet?.r??0)>0||n.droplets?.length||(c.radial??0)>0||(c.bezel?.depth??0)>0?!1:Math.max(c.blurCenter,c.blurEdge)+Math.log2(Math.max(n.unit*r/2.27,.001))<-.01},te=new Map,_=d();if(!_.ctx)return null;let U=[],D=new Map,K=.5,$=new Set,oe=.25,C=2,J=document.createElement("canvas"),ae=J.getContext("2d",{willReadFrequently:!0}),Q=n=>{if(!ae)return null;let r=Math.max(1,Math.round(n.width*oe)),u=Math.max(1,Math.round(n.height*oe));return(J.width<r||J.height<u)&&(J.width=Math.max(J.width,r),J.height=Math.max(J.height,u)),ae.globalCompositeOperation="copy",ae.imageSmoothingQuality="high",ae.drawImage(n,0,0,n.width,n.height,0,0,r,u),ae.getImageData(0,0,r,u).data},Ge=(n,r)=>{if(n.length!==r.length)return!0;for(let u=0;u<n.length;u++)if(Math.abs(n[u]-r[u])>C)return!0;return!1},se,Ne=()=>{if(se!==void 0)return se;se=null;let n=o(e.FRAGMENT_SHADER,Sl),r=e.createProgram(),u=e.createFramebuffer();return!n||!r||!u?null:(e.attachShader(r,s),e.attachShader(r,n),e.bindAttribLocation(r,l,"a"),e.linkProgram(r),se={program:r,at:null,fbo:u,sure:!1})},le=()=>{let n=Ne();if(!n||n.sure)return!!n;if(e.getProgramParameter(n.program,e.LINK_STATUS)){e.useProgram(n.program),e.uniform1i(e.getUniformLocation(n.program,"uWas"),4),e.uniform1i(e.getUniformLocation(n.program,"uNext"),5),n.at=e.getUniformLocation(n.program,"uMix");let r={tex:null,w:0,h:0};e.activeTexture(e.TEXTURE5),f(r,1,1,!1),e.bindFramebuffer(e.FRAMEBUFFER,n.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,r.tex,0),n.sure=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;for(let u of[e.TEXTURE4,e.TEXTURE5])e.activeTexture(u),e.bindTexture(e.TEXTURE_2D,Re.front);n.sure&&(e.viewport(0,0,1,1),e.drawArrays(e.TRIANGLES,0,3)),e.deleteTexture(r.tex),e.bindFramebuffer(e.FRAMEBUFFER,null),e.useProgram(Wt?.program??null)}return n.sure||(se=null),n.sure},Ee=n=>{[n.pic,n.next]=[n.next,n.pic],n.since=0},ee=(n,r)=>{if(!le())return Ee(n);let u=se;e.activeTexture(e.TEXTURE4),e.bindTexture(e.TEXTURE_2D,n.was.tex),e.activeTexture(e.TEXTURE5),e.bindTexture(e.TEXTURE_2D,n.next.tex),e.activeTexture(e.TEXTURE2),f(n.pic,n.w,n.h,!0),e.bindFramebuffer(e.FRAMEBUFFER,u.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n.pic.tex,0),e.viewport(0,0,n.w,n.h),e.useProgram(u.program),e.uniform4f(u.at,n.dx,n.dy,r,0),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.useProgram(Wt?.program??null),e.generateMipmap(e.TEXTURE_2D)},fe=400,re=2e3,Ae=!1,je=!1,Re={back:p(!0),front:p(!1)};for(let n of[e.TEXTURE1,e.TEXTURE2,e.TEXTURE3])e.activeTexture(n),e.bindTexture(e.TEXTURE_2D,Re.front);let st=e.createTexture();e.activeTexture(e.TEXTURE6),e.bindTexture(e.TEXTURE_2D_ARRAY,st),e.texStorage3D(e.TEXTURE_2D_ARRAY,1,e.RGBA8,1,1,3),e.activeTexture(e.TEXTURE0);let B=120,F={reach:48,after:600};e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);let ue={area:15e4,sigma:5,texel:2.5,most:3},G={tex:null,fbo:null,w:0,h:0,broken:!1},we=(n,r)=>{if(G.broken)return!1;if(G.tex&&G.w>=n&&G.h>=r)return!0;let u=Math.max(G.w,n),c=Math.max(G.h,r);G.tex&&e.deleteTexture(G.tex),G.tex=e.createTexture(),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,G.tex),m(!1),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,u,c);let g=!G.fbo;return G.fbo??=e.createFramebuffer(),e.bindFramebuffer(e.FRAMEBUFFER,G.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,G.tex,0),g&&(G.broken=e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE),e.bindFramebuffer(e.FRAMEBUFFER,null),G.w=u,G.h=c,!G.broken},X={face:1,tab:2,frame:4,bend:8,pass:16,drops:32,blob:64,near:128,lit:256},ie=["FACE","TAB","FRAME","BEND","PASS","DROPS","BLOB","NEAR","LIT"],kt=511,dt=X.face|X.tab|X.frame,He=n=>a?n|(n&dt?X.face:X.lit)|(n&X.frame?X.lit:0)|(n&X.bend?X.pass:0):n&dt?kt:kt&~dt,Pt=X.drops|X.blob|X.near,it=new Map,nt=new Map,Wt=null,Bt=n=>{let r=0;for(;n;n&=n-1)r++;return r},Rt=n=>{let r=it.get(n);if(r)return r;let u=o(e.FRAGMENT_SHADER,Tl.replace(`
`,`
${ie.map((b,i)=>n&1<<i?`#define ${b}
`:"").join("")}`)),c=e.createProgram();if(!u||!c)return;e.attachShader(c,s),e.attachShader(c,u),e.bindAttribLocation(c,l,"a"),e.linkProgram(c);let g={parts:n,started:c,shader:u};return it.set(n,g),g},mn=n=>!a||!!e.getProgramParameter(n,a.COMPLETION_STATUS_KHR),ht=n=>n.ready!==void 0||mn(n.started),Fr=n=>{if(n.ready!==void 0)return n.ready;if(!e.getProgramParameter(n.started,e.LINK_STATUS))return e.isContextLost()||console.warn("[liquid-glass] shader failed to compile",[s,n.shader].map(u=>e.getShaderInfoLog(u)).join(" ")),n.ready=null;nt.clear();let r=n.started;return e.useProgram(r),e.uniform1i(e.getUniformLocation(r,"uBack"),0),e.uniform1i(e.getUniformLocation(r,"uFront"),1),e.uniform1i(e.getUniformLocation(r,"uAround"),2),e.uniform1i(e.getUniformLocation(r,"uFrostPic"),3),e.uniform1i(e.getUniformLocation(r,"uKeptPic"),6),Wt=n.ready={program:r,at:new Map,held:new Map,frostPassAt:e.getUniformLocation(r,"uFrostPass"),frostPassHeld:0,keptAt:e.getUniformLocation(r,"uKept"),reads:!1,origin:e.getUniformLocation(r,"uAt"),warm:!1}},$t=(n,r)=>{let u,c=1/0;for(let g of it.values()){if((g.parts&n)!==n||(g.parts^n)&X.face||!r(g))continue;let b=16*Bt(g.parts&~n&Pt)+Bt(g.parts&~n);b<c&&([u,c]=[g,b])}return u},Un=n=>(n.sync&&e.getSyncParameter(n.sync,e.SYNC_STATUS)===e.SIGNALED&&(e.deleteSync(n.sync),n.sync=null,nt.clear()),n.ready===null||!!n.ready?.warm&&!n.sync),Yn=n=>{let r=nt.get(n);if(r)return r;let u=$t(n,g=>!!g.ready&&Un(g))??$t(n,g=>!!g.ready);for(;!u?.ready&&(u=$t(n,g=>g.ready===void 0&&mn(g.started))??$t(n,g=>g.ready===void 0)??(it.has(n)?void 0:Rt(n)),!!u);)Fr(u);let c=u?.ready??(n&dt?Yn(He(n&~dt)):null);return c&&(nt.set(n,c),a&&rn(n)),c},ho=n=>{Wt!==n&&(Wt=n,e.useProgram(n.program))},k=(n,r)=>{let u=n.refraction,c=u&&!n.blob?.material?Math.max(0,u.blur??0)*Math.min(1,Math.max(.05,n.tune?.frostEdge??1))*r:0,g=c>=ue.sigma&&4*n.hx*n.hy*r*r>=ue.area?Math.min(ue.most,Math.floor(c/ue.texel)):0;return g>=2?g:0},zn=(n,r,u)=>{let c=n.refraction,g=0;n.face&&(g|=X.face),c?.tab&&(g|=X.tab),n.frame&&(g|=X.frame);let b=n.face?.bezel??0,i=b>0&&(n.face?.share??1)>=1;return!(i&&n.face?.kitLight===void 0)&&!(b>0&&(c?.tab?.lift??0)>0)&&(g|=X.lit),!i&&((c?.radial??0)>0||(c?.bezel?.depth??0)>0)&&(g|=X.bend),u&&(g|=X.pass),((n.droplet?.r??0)>0||n.droplets?.length)&&(g|=X.drops),n.blob&&(g|=X.blob),r&&(g|=X.near),He(g)},nn=[kt,kt&~dt],pn=new Set,mo=!1,Ct=[],ve={wait:100,calm:1e3,most:4e3,last:2e3,tries:30,load:3e3},jn=0,ar=!1,sr=n=>!!$t(n,r=>r.ready!==null&&!(r.parts&~n&Pt)),po=n=>{let r=Fr(n);if(r){ho(r);for(let u of[e.TEXTURE2,e.TEXTURE1,e.TEXTURE0])e.activeTexture(u),e.bindTexture(e.TEXTURE_2D,Re.front);e.viewport(0,0,1,1),e.drawArrays(e.TRIANGLES,0,3),n.sync=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0),e.flush(),r.warm=!0,nt.clear()}},Tn=0,Lo=0,ir=n=>{let{pointerType:r,buttons:u}=n;n.type==="pointermove"&&r==="mouse"&&!u?Lo=performance.now():Tn=performance.now()},Fo=["pointermove","pointerdown","touchmove","wheel","scroll","keydown"],go=n=>{for(let r of Fo)n?window.addEventListener(r,ir,{passive:!0,capture:!0}):window.removeEventListener(r,ir,{capture:!0})},gn=n=>nn.includes(n.parts),bo=0,Ar=()=>{let n=[...it.values()].filter(r=>r.sync||r.ready!==null&&!r.ready?.warm&&(bo<ve.tries||!gn(r)));return n.find(r=>r.sync)??n.find(r=>!gn(r)&&ht(r))??n.find(r=>!gn(r))??n[0]},bn=()=>a?nn.filter(n=>!it.has(n)):[],on=()=>[...lt.keys()].some(n=>n.visible),Pr=!1,la=()=>!!document.getAnimations?.().some(n=>n.playState==="running"&&n.playbackRate!==0),Br,Kn=0,Dr=0,lr=!1,Dt=()=>{if(Be||on())return;if(jn){if(!ar||!Ct.length)return;clearTimeout(jn)}jn=0;let n=Ar();if(n!==Br&&([Br,Kn]=[n,performance.now()]),lr!==!!n&&go(lr=!!n),!n&&!Ct.length&&!bn().length)return;let r=()=>{if(jn=0,Be)return go(!1);if(on())return;if(document.hidden)return document.addEventListener("visibilitychange",Dt,{once:!0});se&&!se.sure&&mn(se.program)&&le();let c=bn();if(Ct.length){for(let g of Ct.splice(0))sr(g)||Rt(g);e.flush()}else if(c.length&&[...it.values()].every(ht))c.forEach(Rt),e.flush();else{let g=performance.now(),b=Ar();if(b?.sync)Un(b);else if(b&&ht(b)){Dr||=g;let i=g-(gn(b)?Math.max(Tn,Lo):Tn)>ve.calm;i&&g-Kn>ve.calm&&!fn&&!la()?po(b):gn(b)?bo+=i?1:0:(i&&g-Kn>ve.most||!cr()&&g-Dr<ve.load&&!fn&&g-Tn>ve.wait)&&po(b)}}Dt()};ar=!Ct.length&&!!n&&gn(n)&&!n.sync&&ht(n);let u=ve.calm+Math.max(Tn,Lo,Kn)-performance.now();jn=window.setTimeout(()=>{ar=!1,typeof requestIdleCallback=="function"?requestIdleCallback(r,{timeout:1e3}):r()},ar?u>0?u+ve.wait:ve.last:ve.wait)},rn=n=>{!Ct.includes(n)&&!sr(n)&&Ct.push(n),Dt()},Jn=n=>He(n.reduce((r,u)=>r|X[u],0)),ur=(n=["face","tab","lit"],r=!1)=>{let u=Jn(n);if(r)return rn(u);pn.add(u),!mo&&(mo=!0,queueMicrotask(()=>{mo=!1;let c=[...pn];if(pn.clear(),!Be){for(let g of[X.face,0]){let b=c.filter(S=>(S&X.face)===g),i=b.reduce((S,E)=>S|E,0);b.length&&!$t(i,S=>S.ready!==null)&&Rt(i)}xe.fade>0&&Ne(),e.flush(),a&&c.forEach(rn),Dt()}}))},xn={most:2e4,after:5e3},lt=new Map,Zn=new Map,Ao=!1,Qn=!1,Gr=n=>{n.type==="pointerdown"&&(Ao=!0);let r=n.target;if(r instanceof Node&&[...lt.keys()].some(u=>ot(u)?.contains(r))&&(Qn=!0,Le()),Ao&&!lt.size)for(let u of["pointerdown","keydown"])window.removeEventListener(u,Gr,{capture:!0})};for(let n of["pointerdown","keydown"])window.addEventListener(n,Gr,{passive:!0,capture:!0});let cr=()=>Ao||navigator.userActivation?.hasBeenActive!==!1,ua=n=>{if(!a||cr()||n.parts?.includes("frame"))return!1;let r=performance.getEntriesByType("navigation")[0];return!r?.loadEventEnd||performance.now()-r.loadEventEnd<xn.after},Po=n=>$t(n,r=>!!r.ready&&Un(r))??$t(n,r=>r.ready!==null),he=n=>lt.get(n)?.need??Jn(n.parts),fr=n=>{let r=Po(n);return!!r&&!Un(r)},Gt=()=>[...lt.keys()].some(n=>n.visible&&fr(he(n))),Ia=(n,r)=>{let u=lt.get(n);return!u||!n.visible?!1:(u.since||=r||1,!Qn&&(fr(he(n))||Gt())&&r-u.since<xn.most?!0:(lt.delete(n),Zn.set(n,u),on()||Dt(),!1))},ca=(n,r)=>{let u=Zn.get(n);return!u||(Zn.delete(n),Qn||performance.now()-u.since>=xn.most)||(!Po(r)&&Rt(r)&&e.flush(),!fr(r)&&!Gt())?!1:(u.need=r,lt.set(n,u),n.dirty=!0,Le(),!0)},dr=({at:n,program:r},u)=>(n.has(u)||n.set(u,e.getUniformLocation(r,u)),n.get(u)??null),yt=[],vn=[],mt=[],R=(n,r,u,c,g)=>{vn.push(n),mt.push(u===void 0?1:c===void 0?2:g===void 0?3:4),yt.push(r,u??0,c??0,g??0)},fa=n=>{let{held:r}=n;for(let u=0;u<vn.length;u++){let c=u*4,g=yt[c],b=yt[c+1],i=yt[c+2],S=yt[c+3],E=r.get(vn[u]);if(E&&E[0]===g&&E[1]===b&&E[2]===i&&E[3]===S)continue;E?[E[0],E[1],E[2],E[3]]=[g,b,i,S]:r.set(vn[u],E=[g,b,i,S]);let z=dr(n,vn[u]);z&&(mt[u]===1?e.uniform1f(z,g):mt[u]===2?e.uniform2f(z,g,b):mt[u]===3?e.uniform3f(z,g,b,i):e.uniform4f(z,g,b,i,S))}},Bo=new WeakMap,pt=new Set,Ke={step:256,most:2e6,side:2048,patience:12,rest:1e3,fit:64,spare:1/3},In=[],O={x:0,y:0,row:0},Se=[],ye=0,Ue=0,We=null,ze=!1,ut=!1,wt=n=>{n.canvas.shows={}},qt=()=>{for(let{v:n,x:r,y:u,w:c,h:g,only:b}of In){delete n.canvas.settle,wt(n),n.ctx.clearRect(0,0,c,g);for(let i of b)n.ctx.drawImage(t,r+i.x,t.height-u-g+i.y,i.w,i.h,i.x,i.y,i.w,i.h)}In.length=0,O.x=O.y=O.row=0},Hn=(n,r)=>{ze||=n>t.width||r>t.height,t.width!==n&&(t.width=n),t.height!==r&&(t.height=r)},Vt=(n,r=Ke.step)=>Math.ceil(n/r)*r,an=(n,r)=>Hn(Math.max(t.width,Vt(n)),Math.max(t.height,Vt(r))),Yt=(n,r=1,u=t.width,c=Ke.step)=>{let g=0,b=u;for(let z=0;z<n.length;z+=2)g+=n[z]*n[z+1]*r,b=Math.max(b,n[z]);b=Vt(Math.max(b,Math.min(Ke.side,Math.sqrt(g))),c);let i=0,S=0,E=0;for(let z=0;z<n.length*r;z+=2){let q=z%n.length;i+n[q]>b&&(S+=E,i=E=0),i+=n[q],E=Math.max(E,n[q+1])}return{w:b,h:Math.min(S+E,Ke.side,Math.floor(Ke.most/b/c)*c)}},hr=()=>{let n=[...pt].filter(c=>c.visible&&Bo.get(c)?.clear===!1).map(({canvas:c})=>({w:c.width,h:c.height,b:c.getBoundingClientRect()})),r=[],u=0;for(;n.length;){let c=n.splice(-1),g=0;for(let{w:b,h:i,b:S}of c){g+=b*i;for(let E=n.length;E--;){let z=n[E].b;z.left<S.right&&z.right>S.left&&z.top<S.bottom&&z.bottom>S.top&&c.push(...n.splice(E,1))}}g<=u||(u=g,r=c.flatMap(({w:b,h:i})=>[b+b%2,i+i%2]))}return r},yn=(n,r)=>{let u=n+n%2,c=r+r%2;if(Se.push(u,c),O.x+u>t.width&&(O.y+=O.row,O.x=O.row=0),u>t.width||O.y+c>t.height){if(In.length&&(qt(),++ye>1&&!Ae)){let{w:b,h:i}=Yt(Se,2);an(b,i)}O.x=O.y=O.row=0,an(u,c)}In.length||e.invalidateFramebuffer(e.FRAMEBUFFER,[e.COLOR]);let g={x:O.x,y:O.y};return O.x+=u,O.row=Math.max(O.row,c),g},mr=n=>{qt(),ye&&n&&(We=Yt(Se)),ze&&!n&&(ut=!0),ze=!1,Ue=ye?Ue+1:0,We&&Ue>=Ke.patience&&(an(We.w,We.h),We=null),ye=Se.length=0},Nt=0,sn=()=>{if(Nt=0,Be||fn)return;let n=2,r=2,u=new Set;for(let{canvas:c}of pt)n=Math.max(n,c.width),r=Math.max(r,c.height),u.add(`${c.width}x${c.height}`);if(ut&&pt.size){let c=Yt(hr(),1,n,Ke.fit),g=Vt(Math.max(r,c.h),Ke.fit);(!(c.w<=t.width&&g<=t.height)||c.w*g<t.width*t.height*(1-Ke.spare))&&Hn(c.w,g)}else We&&an(We.w,We.h);We=null,ut=ze=!1,(!pt.size||t.width*t.height>Ke.most&&Vt(n)*Vt(r)<=Ke.most)&&Hn(Vt(n),Vt(r));for(let[c,g]of T)if(!u.has(g.of)){for(let b of[g.back,g.front])b&&(b.canvas.width=b.canvas.height=0);T.delete(c)}for(let[c,g]of te)Bo.get(c)?.clear&&(e.deleteTexture(g.back.tex),e.deleteTexture(g.front.tex),te.delete(c));for(let c of Me.keys())Ft(c);for(let c of D.values())if(!c.since)for(let g of[c.was,c.next])e.deleteTexture(g.tex),g.tex=null,g.w=g.h=0;if(!pt.size){for(let c of[x.clear,x.face,_])c.canvas.width=c.canvas.height=1;J.width=J.height=1,G.tex&&e.deleteTexture(G.tex),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,Re.front),G.tex=null,G.w=G.h=0}},eo=()=>{Nt||(Nt=window.setTimeout(sn,Ke.rest))},jt=window.matchMedia("(prefers-reduced-motion: reduce)"),Be=!1,pr=document.createElement("canvas");pr.width=pr.height=1;let xo=pr.getContext("2d",{willReadFrequently:!0}),Ha=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,vo=new Map,Nr=n=>{if(!xo)return[1,1,1,1];let r=Ha.test(n)&&!/currentcolor/i.test(n),u=r?vo.get(n):void 0;if(u)return[u[0],u[1],u[2],u[3]];let c=document.createElement("span");c.style.color=n,document.body.appendChild(c);let g=getComputedStyle(c).color;c.remove(),xo.clearRect(0,0,1,1),xo.fillStyle=g,xo.fillRect(0,0,1,1);let[b,i,S,E]=xo.getImageData(0,0,1,1).data;return r&&(vo.size>400&&vo.clear(),vo.set(n,[b/255,i/255,S/255,E/255])),[b/255,i/255,S/255,E/255]},_e={x:0,y:0,active:!1,moved:!1,slid:!1,mix:0},De={x:0,y:0,over:null,id:-1},Lt=new Map,Je=!1,ot=n=>n.canvas.parentElement,Or=n=>!!n.blob&&Math.abs(De.x-(n.sx-n.bodyX+n.blob.x))<=n.blob.hx&&Math.abs(De.y-(n.sy+n.blob.y))<=n.blob.hy,Ur=(n,r)=>{if((Math.abs(De.x-r.sx)>r.hx||Math.abs(De.y-r.sy)>r.hy)&&!Or(r))return!1;if(r.free)return!0;let u=ot(n);return!!u&&De.over instanceof Node&&u.contains(De.over)&&!u.matches(':disabled, [data-disabled], [aria-disabled="true"]')},da=n=>{let r=ot(n);for(let[u,c]of Lt){let g=ot(u);if(u!==n&&!c.free&&u.visible&&r&&g&&g!==r&&r.contains(g)&&Ur(u,c))return!1}return!0},ha=n=>{let r=Lt.get(n);return!r||n.follows||r.free||r.lent||r.press||r.key||_e.mix>0||D.get(n)?.due?!1:!(De.over instanceof Node&&ot(n)?.contains(De.over))},Ze=(n,r,u)=>{let c=Lt.get(n);if(!c)return!1;let g=c.press||c.key,b=At.on&&g?At.press:0;if(u){let i=c.glow.x!==b;return c.glow.x=b,c.glow.v=0,i}return Xt(c.glow,b,g?{omega:2*Math.PI/Math.max(At.rise,.01),zeta:W(1-At.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(At.fade,.01),zeta:1},r)},Do=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",gt=new Map,bt=(n,r=!1)=>{if(r)return{...bt(n),..._l};if(n<=0)return Zr;if(n>=1)return os;let u={...Zr};for(let c of Object.keys(u))u[c]=Xe(Zr[c],os[c],n);return u},Go=(n,r,u,c,g,b=!1,i=!1)=>{let S=ot(n);if(!S)return null;let E=gt.get(n);E||gt.set(n,E={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});let z=S.getBoundingClientRect();E.glow.x<.08&&(E.spread.x=E.spread.v=0),E.x=r===void 0?0:W(r-(z.left+z.width/2),-z.width/2,z.width/2),E.y=u===void 0?0:W(u-(z.top+z.height/2),-z.height/2,z.height/2),E.choice=!!c,E.halo=b,E.brief=i,E.height=(c??g??S).offsetHeight,E.small=c?0:1-Bn(2,2.4,(g??S).offsetWidth/Math.max(E.height,1));let q=bt(E.small,E.brief),Z=n.button===!0?1:n.flash??1;return E.level=Math.min(Math.max(E.glow.x,0)+(c?q.select:Z),q.stack*Z),E.hold=q.hold,Le(),E},zr=(n,r,u)=>{let c=gt.get(n);if(!c)return!1;if(u){let z=c.glow.x!==0;return c.glow.x=c.glow.v=c.spread.x=c.spread.v=c.hold=0,z}let g=c.by!==-1||c.key||c.hold>0,b=c.hold>0;c.hold=Math.max(0,c.hold-r);let i=bt(c.small,c.brief),S=Xt(c.glow,g?c.level:0,{omega:g?i.riseSpeed:i.fadeSpeed,zeta:1},r),E=Xt(c.spread,g||c.glow.x>.004?1:0,{omega:i.spreadSpeed,zeta:1},r);return b||S||E&&c.glow.x>.004},Ir=n=>{let r=gt.get(n);if(!r||r.glow.x<=.004)return;let u=bt(r.small,r.brief),c=Math.max(.5,n.grow??1),g=W(r.spread.x),b=r.choice?u.selectReach+u.selectSpread*g:u.reach+u.spread*g;return{x:r.x/c,y:r.y/c,r:r.height*b,amount:Math.max(0,r.glow.x)*u.amount,blob:1,halo:r.halo?{around:"body",amount:u.halo}:void 0}},Kt=new Map,yo=n=>{let r=Kt.get(n);return r||Kt.set(n,r={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),r},wo=(n,r)=>{let u=n.getBoundingClientRect();return{x:u.left+u.width/2-r.x.x,y:u.top+u.height/2-r.y.x}},Hr=(n,r)=>{r.by=null,n.held=!1},Xr=(n,r,u)=>{let c=Kt.get(n);if(!c&&n.grow===void 0)return!1;let g=ot(n);if(!g)return!1;let b=c??yo(n);b.by&&(n.pull!==!0||!Oe.on)&&Hr(n,b);let i=1,S=1,E=!1;if(u)b.x.x=b.x.v=b.y.x=b.y.v=b.driftX=b.driftY=0;else if(b.by||b.x.x!==0||b.y.x!==0||b.x.v!==0||b.y.v!==0||b.driftX!==0||b.driftY!==0){let ne=Math.max(g.offsetWidth,1),et=Math.max(g.offsetHeight,1),Pe=Math.max(ne,et),$e=Pe<=Oe.smallUntil,Cn=0,It=0,ke=b.by;if(ke){let me=wo(g,b),Wn=$e?ke.nowX-ke.x-(me.x-ke.cx):ke.nowX-W(ke.nowX,me.x-ne/2,me.x+ne/2),vr=$e?ke.nowY-ke.y-(me.y-ke.cy):ke.nowY-W(ke.nowY,me.y-et/2,me.y+et/2),So=$e?Oe.smallReach+Oe.smallReachPerPx*Pe:Math.min(Oe.reachMax,Oe.reach+Oe.reachPerPx*Pe);Cn=oi(Wn,So,Oe.resistance),It=oi(vr,So,Oe.resistance),r>0&&(b.driftX+=((me.x-ke.lastX)/r-b.driftX)*Math.min(1,r*Oe.driftIn),b.driftY+=((me.y-ke.lastY)/r-b.driftY)*Math.min(1,r*Oe.driftIn)),ke.lastX=me.x,ke.lastY=me.y}else b.driftX=Math.abs(b.driftX)<1?0:b.driftX*Math.exp(-r*Oe.driftOut),b.driftY=Math.abs(b.driftY)<1?0:b.driftY*Math.exp(-r*Oe.driftOut);let Et=ke?{omega:2*Math.PI/(Oe.follow+Oe.followPerPx*ke.size),zeta:1}:{omega:2*Math.PI/Oe.release,zeta:1-Oe.releaseBounce},at=Xt(b.x,Cn,Et,r),Ln=Xt(b.y,It,Et,r),dn=$e?Oe.smallStretchMax:Oe.stretchMax,ro=(me,Wn,vr)=>Math.min(dn,Oe.stretch*Math.abs(me.x)/Wn+Oe.stretchPerSpeed*Math.abs(me.v)+Oe.stretchPerDrift*Math.abs(vr)),Wo=ro(b.x,ne,b.driftX),Ht=ro(b.y,et,b.driftY);i=(1+Wo)/Math.sqrt(1+Ht),S=(1+Ht)/Math.sqrt(1+Wo),E=!!ke||at||Ln||b.driftX!==0||b.driftY!==0}let z=Math.abs(b.x.x)>.01||Math.abs(b.y.x)>.01,q=`${b.x.x.toFixed(3)}px`,Z=`${b.y.x.toFixed(3)}px`,N=z?b.own?`calc(${b.own[0]} + ${q}) calc(${b.own[1]??"0px"} + ${Z})`:`${q} ${Z}`:"",H=n.grow??1,P=Math.abs(i-1)<1e-4&&Math.abs(S-1)<1e-4,Y=P?H===1?"":H.toFixed(4):`${(H*i).toFixed(5)} ${(H*S).toFixed(5)}`;(N!==b.moved||Y!==b.scaled)&&(E=!0),N!==b.moved&&(g.style.translate=b.moved=N),Y!==b.scaled&&(g.style.scale=b.scaled=Y);let ce=n.pulled??(n.pulled={x:0,y:0,sx:1,sy:1});return ce.x=z?b.x.x:0,ce.y=z?b.y.x:0,ce.sx=P?1:i,ce.sy=P?1:S,E},gr=n=>{let r=_e.x-n.screenX,u=_e.y-n.screenY,c=Math.hypot(r,u),g=n.cursorLight||n.face?.follow?_e.mix:0;return{aim:g>0&&c>.5?Math.round(Math.atan2(u,r)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:g}},ma=(n,r)=>{let u=At.on&&r.pointerLight!==!1?W(n.glow.x):0;if(u<=0)return null;let c=.2126*r.surface[0]+.7152*r.surface[1]+.0722*r.surface[2],g=n.onBlob&&n.blob?Math.max(n.blob.hx,n.blob.hy):Math.max(r.hx,r.hy),b=W(At.size*2*g,At.sizeMin,Math.max(At.sizeMin,At.sizeMax));return[n.x,n.y,b,u*W(Xe(At.strengthDark,At.strength,Bn(.25,.6,c)))]},pe=4,br=Array.from({length:pe},(n,r)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(u=>`${u}[${r}]`)),xr=Array.from({length:pe},(n,r)=>`uNearPair[${r}]`),to=br[0].length*4+2,Wr=n=>n.refraction?n.strength*Math.max(0,n.tune?.mirror??1)*W((1-(n.face?.kitLight??n.refraction.frost))/.4):0,pa=n=>{let r=n.reflection?W(n.reflection.height*xe.reach,xe.reachMin,Math.max(xe.reachMin,xe.reachMax)):0;return{deep:Math.max(.01,xe.depth)*Math.max(1,Math.min(n.hx,n.hy,r||1/0)),reach:Wr(n)>0&&n.reflection?r:0,soft:Math.max(0,xe.soft)*r}},$r=28,qr=new Set,Jt=new Map,Vr=new Set,No=!1,Ce=(n,r)=>{let u=ot(n);if(!u||!r||r.width<2||r.height<2)return null;let c=r.scale&&r.scale>0?r.scale:1,g=Math.max(0,Math.min(r.radius,r.hx-.5,r.hy-.5)),b=r.refraction?(r.band??0)*r.unit:0;return{v:n,m:r,host:u,g:c,sx:r.screenX,sy:r.screenY,x:r.screenX+r.bodyX*c,y:r.screenY,hx:Math.max(r.hx,.5*r.unit)*c,hy:Math.max(r.hy,.5*r.unit)*c,r:g*c,fr:Math.min(Math.max(g,b),Math.max(0,Math.min(r.hx,r.hy)-.5))*c,rest:_r*r.unit*c,du:r.unit*c}},Zt=n=>n.dialog===void 0?n.dialog=n.host.closest('dialog, [role="dialog"], [role="alertdialog"]'):n.dialog,Qe=n=>Number.parseInt(getComputedStyle(n).zIndex)||0,ln=(n,r,u,c,g)=>{let b=1/n.du,i=r.m,S=i.refraction,E=i.border?Math.max(0,i.borderWidth??1):0,z=i.border??i.color;g.push((r.x-n.sx)*b,(r.y-n.sy)*b,r.hx*b,r.hy*b),g.push(r.r*b,r.fr*b,Math.max(u*b,.001),Math.max(i.bevel,2)*r.du*b),g.push(i.color[0],i.color[1],i.color[2],S?W(S.frost):0),g.push(z[0],z[1],z[2],E>0?W(i.borderAlpha??1):0),g.push((S?.refract??0)*r.du*b,S?1:0,E*r.g*b,gr(i).aim),g.push(i.shadow*i.strength,i.shadowSoftness*r.du*b,i.shadowOffset*r.du*b,r.du*b);let q=pa(i),Z=Wr(n.m);g.push(q.deep*r.g*b,q.reach*r.g*b,q.soft*r.g*b,Z>0?Wr(i)/Z:0);let N=i.glow??Ir(r.v);N?g.push((r.sx+N.x*r.g-n.sx)*b,(r.sy+N.y*r.g-n.sy)*b,N.r*r.g*b,Math.max(0,N.amount)):g.push(0,0,1,0);let H=Lt.get(r.v),P=H?ma(H,i):null;P?g.push((r.sx+P[0]*r.g-n.sx)*b,(r.sy+P[1]*r.g-n.sy)*b,P[2]*r.g*b,P[3]):g.push(0,0,1,0);let[Y,ce]=[Qe(n.host),Qe(r.host)];g.push((Y!==ce?ce>Y:n.host.compareDocumentPosition(r.host)&Node.DOCUMENT_POSITION_FOLLOWING)?1:0,c)},un=n=>{let r=[],u=new Set;for(let i of pt){if(i.button!==!0||!i.visible)continue;u.add(i);let S=n.get(i);S===void 0&&n.set(i,S=i.lens(!1));let E=Ce(i,S);E&&r.push(E)}Vr=u;let c=new Set,g=new Set,b=new Set;for(let i of r){let S=[];for(let H of r){if(H===i)continue;let P=rs(Math.min(i.rest,H.rest));if(P<=0)continue;let Y=Math.max(Math.abs(H.x-i.x)-i.hx-H.hx,Math.abs(H.y-i.y)-i.hy-H.hy);if(Y>=Math.max(P,$r)||Zt(i)!==Zt(H)||i.host.contains(H.host)||H.host.contains(i.host))continue;if(Y<$r){let ne=zn(i.m,!0,!1);qr.has(ne)||(qr.add(ne),rn(ne))}let ce=P*(1-Bn(.5,1,Y/P));ce>.05&&S.push({b:H,gap:Y,k:ce,join:(1-Bn(P/4,P/2,Y))*W(qn.light)})}S.sort((H,P)=>H.gap-P.gap);let E=S.length?lt.get(i.v):void 0;E&&(E.need=zn(i.m,!0,k(i.m,Math.min(window.devicePixelRatio||1,2))>0),!Po(E.need)&&Rt(E.need)&&e.flush());let z=[],q=[];for(let{b:H,k:P,join:Y}of S.slice(0,pe))ln(i,H,P,Y,z),q.push(H.host);let Z=Jt.get(i.v);((Z?.length??0)!==z.length||z.some((H,P)=>H!==Z[P]))&&c.add(i.v),z.length?(Jt.set(i.v,z),b.add(i.v)):Jt.delete(i.v);let N=i.v.near??[];(N.length!==q.length||q.some(H=>!N.includes(H)))&&(i.v.near=q.length?q:void 0,g.add(i.v))}for(let i of[...Jt.keys()])b.has(i)||(Jt.delete(i),c.add(i));return{changed:c,regrouped:g}},cn={grain:32,most:.85},kn=(n,r,u,c,g,b)=>{let i=r.refraction;if(!i?.part||b||i.tab||(i.blur??0)>0||(i.radial??0)>0||i.bezel&&i.bezel.depth>0||i.magnify<=-1||r.blob||r.droplet&&r.droplet.r>0||r.droplets?.length||n.button===!0&&qn.on&&Jt.get(n)?.length)return null;let S=r.unit,E=i.magnify>=0?1:1/(1+i.magnify),z=Math.max(r.hx,S/2)+2,q=Math.max(r.hy,S/2)+2,Z=Math.abs(i.refract)*(1+.35*Math.abs(i.dispersion))*S,N=Math.log2(Math.max(S*u/2.27,.001)),H=Math.max(i.blurCenter,i.blurEdge)+N;if(r.face){let $e=Math.max(0,r.face.frost??0);Z=Math.max(Z,Math.max(16,Math.min(z,q)/2)+2.5*$e),H=Math.max(H,Math.log2(Math.max($e*.8*u,1))-.5,Math.max(N,0)+1.4)}let P=2**(Math.ceil(Math.max(H,0))+2)+4,Y=($e,Cn,It)=>{let ke=Math.max(0,Math.floor(W($e*u,0,It)-P)),Et=Math.min(It,Math.ceil(W(Cn*u,0,It)+P)),at=Math.min(It,Math.ceil((Et-ke)/cn.grain)*cn.grain);return[Math.max(0,Math.min(ke,It-at)),at]},[ce,ne]=Y(r.cx+Math.min(0,E*(r.bodyX-z))-Z,r.cx+Math.max(0,E*(r.bodyX+z))+Z,c),[et,Pe]=Y(r.cy-E*q-Z,r.cy+E*q+Z,g);return ne*Pe<cn.most*c*g?{x:ce,y:et,w:ne,h:Pe}:null},Qt=(n,r)=>!n||!!r&&n.x<=r.x&&n.y<=r.y&&n.x+n.w>=r.x+r.w&&n.y+n.h>=r.y+r.h,rt={pad:3,most:.85},de=(n,r,u,c,g,b)=>{if(g||b||n.blob||n.droplet&&n.droplet.r>0||n.droplets?.length)return null;let i=n.unit,S=Math.max(n.hx/i,.5),E=Math.max(n.hy/i,.5),z=S,q=E,Z=E;if(n.face){let Pe=(2.6*n.face.shadow.sigma+n.face.shadow.y+3)/i;z=S+Pe,q=E+Pe,Z=E+Pe}if((!n.face||(n.face.share??1)<1)&&n.shadow*n.strength>0){let Pe=n.shadowSoftness,$e=n.shadowOffset;if(!(Pe>0)||!Number.isFinite($e))return null;z=Math.max(z,S+1.5*Pe),q=Math.max(q,E+Math.max(0,Pe-$e,1.5*Pe-1.6*$e)),Z=Math.max(Z,E+Math.max(0,Pe+$e,1.5*Pe+1.6*$e))}let N=i*r,H=(n.cx+n.bodyX)/i,P=n.cy/i,Y=Math.max(0,Math.floor((H-z)*N)-rt.pad),ce=Math.min(u,Math.ceil((H+z)*N)+rt.pad),ne=Math.max(0,Math.floor((P-q)*N)-rt.pad),et=Math.min(c,Math.ceil((P+Z)*N)+rt.pad);return ce>Y&&et>ne&&(ce-Y)*(et-ne)<rt.most*u*c?{x:Y,y:ne,w:ce-Y,h:et-ne}:null},Rn=(n,r,u)=>{let c=(g,b,i)=>W(Math.round(g*u),b,b+i);return n.map(g=>{let b=c(g.x,r.x,r.w),i=c(g.y,r.y,r.h);return{x:b,y:i,w:c(g.x+g.w,r.x,r.w)-b,h:c(g.y+g.h,r.y,r.h)-i}}).filter(g=>g.w>0&&g.h>0)},xt={after:3,most:25e5},Me=new Map,_t=e.createFramebuffer(),Ot=new Set(["uFaceAim","uLightDir","uLightMix","uGlow","uGlowHalo","uGlowBlob","uLight","uAroundBox","uAroundScale","uReach",...br.flatMap(n=>n.filter(r=>/Glow|Light/.test(r)))]),no=new Set([...br.flatMap(n=>n.filter(r=>/Look/.test(r)))]),wn=n=>{if(n.length!==yt.length)return!1;for(let r=0;r<vn.length;r++){let u=r*4;if(!(n[u]===yt[u]&&n[u+1]===yt[u+1]&&n[u+2]===yt[u+2]&&(n[u+3]===yt[u+3]||no.has(vn[r])))&&!Ot.has(vn[r]))return!1}return!0},Ft=n=>{let r=Me.get(n);r&&(e.bindFramebuffer(e.FRAMEBUFFER,_t),e.framebufferTextureLayer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,null,0,0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.activeTexture(e.TEXTURE6),e.bindTexture(e.TEXTURE_2D_ARRAY,st),e.deleteTexture(r.tex),Me.delete(n))},Te=(n,r,u,c,g,b)=>{let i=b>0||!!r.blob||(r.droplet?.r??0)>0||!!r.droplets?.length,S=Math.max(r.hx,r.unit/2),E=Math.max(r.hy,r.unit/2),z=ce=>Math.max(0,2*Math.floor(ce/2)-2),q=i?0:z((r.cx+r.bodyX-S)*u),Z=i?0:z(g-(r.cy+E)*u),N=(i?c:Math.min(c,Math.ceil((r.cx+r.bodyX+S)*u)+2))-q,H=(i?g:Math.min(g,Math.ceil(g-(r.cy-E)*u)+2))-Z;if(!(N>0&&H>0))return;let P=Me.get(n);if(P&&(P.w!==N||P.h!==H))Ft(n);else if(P)return P.x=q,P.y=Z,P;let Y=N*H;for(let ce of Me.values())Y+=ce.w*ce.h;if(!(Y>xt.most))return P={tex:e.createTexture(),x:q,y:Z,w:N,h:H,colours:0},e.activeTexture(e.TEXTURE6),e.bindTexture(e.TEXTURE_2D_ARRAY,P.tex),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texStorage3D(e.TEXTURE_2D_ARRAY,1,e.RGBA8,N,H,3),Me.set(n,P),P},_n=(n,r,u,c,g=!1,b=!1)=>{if(Be)return;n.canvas.settle&&qt();let i=c!==void 0?c:n.lens(r),S=Bo.get(n);if(S||Bo.set(n,S={sent:[],box:"",still:0}),!i||i.width<2||i.height<2){S.clear||(wt(n),n.ctx.clearRect(0,0,n.canvas.width,n.canvas.height)),S.clear=!0,S.sent.length=0;return}if(!n.parts&&!Qn&&on())return Qn=n.dirty=!0,Le();let E=Math.min(window.devicePixelRatio||1,2);if(Zn.has(n)&&ca(n,zn(i,n.button===!0&&!!Jt.get(n)?.length,k(i,E)>0)))return;let z=`${i.left}|${i.top}|${i.width}|${i.height}`;if(z!==S.box){S.box=z;let M=n.canvas.style;M.left=`${i.left}px`,M.top=`${i.top}px`,M.width=`${i.width}px`,M.height=`${i.height}px`}let q=Math.max(2,Math.round(i.width*E)),Z=Math.max(2,Math.round(i.height*E));(n.canvas.width!==q||n.canvas.height!==Z)&&(wt(n),n.canvas.width=q,n.canvas.height=Z,S.sent.length=0);let N=i.unit,H=i.refraction,P=!0,Y,ce,ne=!1,et=!!H&&H.front!==!1&&H.paint.length>1,Pe=V(i,E),$e=H?.part?kn(n,i,E,q,Z,Pe):null;if(H){Y=te.get(n),Y||te.set(n,Y={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null,levels:!1,near:-1/0});let M=performance.now(),Ve=Y.w===q&&Y.h===Z&&Y.skip===Pe,vt=Qt(Y.held,$e);_e.active&&Math.abs(_e.x-i.screenX)<=i.width/2+F.reach&&Math.abs(_e.y-i.screenY)<=i.height/2+F.reach&&(Y.near=M);let tn=b&&M-Y.near>F.after;if(P=!u&&Ve&&vt&&(g||tn||M-Y.at<B),!P){let An=Pe?Math.max(2,Math.ceil(q/2**Pe)):q,Pn=Pe?Math.max(2,Math.ceil(Z/2**Pe)):Z,tt=A(An,Pn,et?q:0,et?Z:0,`${q}x${Z}`);tt.back.ctx.setTransform(1,0,0,1,0,0),tt.back.ctx.clearRect(0,0,An,Pn),Pe?tt.back.ctx.setTransform(An/i.width,0,0,Pn/i.height,0,0):tt.back.ctx.setTransform(E,0,0,E,0,0),et&&tt.front&&(tt.front.ctx.setTransform(1,0,0,1,0,0),tt.front.ctx.clearRect(0,0,q,Z),tt.front.ctx.setTransform(E,0,0,E,0,0));let Kr=Ve&&vt&&(!et||!!Y.front.tex&&Y.front.w===q&&Y.front.h===Z),Yo=H.paint(tt.back.ctx,(tt.front??h).ctx,Kr);P=(Yo===!1||Yo==="same")&&Ve&&vt,Yo==="same"&&(Y.at=M),P||(ce=tt,ne=et&&!(Kr&&Yo==="back"),Y.w=q,Y.h=Z,Y.skip=Pe,Y.at=M)}}yt.length=vn.length=mt.length=0;let Cn=H?W((1-(i.face?.kitLight??H.frost))/.4):0,It=i.strength*Math.max(0,i.tune?.mirror??1)*Cn,ke=!!i.face&&i.face.kitLight===void 0,Et=ke||It>.001?i.reflection:void 0;if(r&&i.reflection&&!Et){let M=D.get(n);M&&(M.due=!0)}let at,Ln=!1,dn,ro=-1;if(Et){let M=D.get(n);M||(xe.fade>0&&Ne(),D.set(n,M={pic:{tex:null,w:0,h:0},was:{tex:null,w:0,h:0},next:{tex:null,w:0,h:0},since:0,over:0,even:!1,dx:0,dy:0,glance:null,w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1})),dn=M;let Ve=M,vt=W(Et.height*xe.reach,ke?84:xe.reachMin,Math.max(xe.reachMin,xe.reachMax,ke?84:0)),tn=Math.max(2,Math.ceil((i.width+2*vt)*K)),An=Math.max(2,Math.ceil((i.height+2*vt)*K)),Pn=performance.now();if((r||Et.live&&u||M.w!==tn||M.h!==An||M.reach!==vt)&&(M.due=!0),!(M.due&&M.w&&n.around==="moving"&&!Et.live)){if(M.due&&M.w&&Ae&&!Et.live&&Pn-M.at<re)M.busy=!0;else if(M.due&&M.w&&Pn-M.at<fe)M.timer||(M.timer=window.setTimeout(()=>{Ve.timer=0,D.get(n)===Ve&&(n.repaint=!0,Le())},fe-(Pn-M.at)));else if(M.due){M.due=!1,(_.canvas.width!==tn||_.canvas.height!==An)&&(_.canvas.width=tn,_.canvas.height=An);let tt=_.ctx;tt.setTransform(1,0,0,1,0,0),tt.clearRect(0,0,tn,An),tt.setTransform(K,0,0,K,vt*K,vt*K),Et.paint(tt,vt),at=M,M.since&&Pn-M.since>=M.over&&Ee(M);let Kr=Math.max(0,Et.live?Math.min(xe.fade,fe):xe.fade),Yo=M.pic.tex!==null&&M.w===tn&&M.h===An&&M.reach===vt,qa=Kr>0?Q(_.canvas):null;Yo&&qa&&M.glance&&Ge(qa,M.glance)&&Ne()?(Ln=!0,M.since=Pn,M.over=Kr,M.even=!!Et.live,M.dx=(i.left-M.left)*K/tn,M.dy=-(i.top-M.top)*K/An):Yo||(M.since=0),M.glance=qa,M.w=tn,M.h=An,M.at=Pn,M.left=i.left,M.top=i.top,M.reach=vt,U.push(M),P=!1}}if(M.since){P=!1;let tt=(Pn-M.since)/M.over;ro=tt>=1?1:M.even?tt:.5-.5*Math.cos(Math.PI*tt),tt<1&&$.add(n)}R("uAroundBox",(M.left-i.left-M.reach)/N,(M.top-i.top-M.reach)/N,M.w/K/N,M.h/K/N),R("uAroundScale",K*N),R("uReach",vt/N)}else R("uAroundBox",0,0,1,1),R("uAroundScale",1),R("uReach",0);R("uTextured",H?1:0),R("uRefract",H?.refract??0),R("uMag",H?.magnify??0),R("uDisp",H?.dispersion??0),R("uBlurCenter",H?.blurCenter??0),R("uBlurEdge",H?.blurEdge??0),R("uBlurShift",Math.log2(Math.max(N*E/2.27,.001))),R("uFrost",H?.frost??0),R("uBackSkip",Pe),R("uFrostBlur",Math.max(0,H?.blur??0)/N),R("uFrostMix",W(H?.blurMix??1));let Wo=Math.max(0,H?.radial??0);R("uRadial",Wo&&Wo*window.innerWidth/N,Wo&&Wo*window.innerHeight/N);let Ht=H?.bezel&&H.bezel.depth>0?H.bezel:void 0;R("uBezel",Ht?Ht.depth/N:0,Ht?Ht.bend/N:0,Ht?W(Ht.zoom??1,.25,8):1,Ht?Math.max(0,Ht.split??0):0),R("uBezelShine",Ht?W(Ht.shine??0):0);let me=i.face;if(me||H?.tab||i.frame){let M=i.frame;R("uFrame",M?.shine??0,M?.sheen??0,M?.hairline??0,M?.hairlineCap??0),R("uFrameOn",W(M?.body??0),M?1:0),R("uTab",H?.tab?.lift??0,H?.tab?.size??0,H?.tab?.zoom??1,H?.tab?.dark?1:0),R("uFace",me?.lift??0,me?.gain??0,me?.curve??0,me?.saturation??0),R("uFaceBend",me?.bezel??0,me?.pull??0,W(me?.dim??0),me?.gamma??1),R("uFaceLight",me?.shine??0,me?.sheen??0,me?.hairline??0,me?.hairlineCap??0),R("uFaceMore",W(me?.share??1),Math.max(0,me?.frost??H?.blur??0)/N,Math.max(1,me?.spread??3)/N);let Ve=me?.tint;R("uFaceTint",Ve?.color[0]??0,Ve?.color[1]??0,Ve?.color[2]??0,W(Ve?.alpha??0)),R("uFaceMade",me?.split??0,me?.squircle?1:W(M?.body??0)),R("uFaceAim",me?.kitLight!==void 0?-1:(me?.follow??0)*gr(i).mix),R("uFaceCast",me?.shadow.y??0,me?.shadow.sigma??1,me?.shadow.alpha??0,H?.tab?.px??1)}R("uCssPx",1/N),R("uSize",q,Z),R("uRoom",Math.max(0,i.room?.x??0)*E,Math.max(0,i.room?.top??0)*E),R("uUnit",N*E),R("uDevicePx",1/(N*E)),R("uCenter",i.cx/N,i.cy/N),R("uHalf",Math.max(i.hx/N,.5),Math.max(i.hy/N,.5));let Wn=Math.max(0,Math.min(i.radius,i.hx-.5,i.hy-.5)/N);R("uRadius",Wn);let vr=H?Ht?Ht.depth/N:i.band??0:0;R("uBand",vr);let So=M=>Math.min(Math.max(M,vr),Math.max(0,(Math.min(i.hx,i.hy)-.5)/N));R("uFieldRadius",So(Wn));let[As,Ps,Bs,Ds]=i.corners?i.corners.map(M=>Math.max(0,Math.min(M,i.hx-.5,i.hy-.5)/N)):[Wn,Wn,Wn,Wn];R("uCorners",As,Ps,Bs,Ds),R("uFieldCorners",So(As),So(Ps),So(Bs),So(Ds)),R("uBodyX",i.bodyX/N),R("uDrop",(i.droplet?.x??0)/N,(i.droplet?.r??0)/N,(i.droplet?.k??0)/N);let yr=i.droplets,Gs=yr?Math.min(ri.length,yr.length):0;R("uDropCount",Gs);for(let M=0;M<Gs;M++)R(ri[M],yr[M].x/N,yr[M].y/N,yr[M].r/N,yr[M].k/N);let St=i.blob;R("uBlob",(St?.x??0)/N,(St?.y??0)/N,(St?.hx??0)/N,(St?.hy??0)/N),R("uBlobShape",(St?.r??0)/N,(St?.k??0)/N),R("uBlobNeck",(St?.neck?.x??0)/N,(St?.neck?.w??0)/N),R("uBlobFade",St?.fade?.amount??0,St?.fade?.reach??.5);let $n=St?.material;R("uBlobMat",W($n?.frost??0),Math.max(0,$n?.blur??0)/N,Math.max(.05,$n?.bendCurve??1.6),.35*Math.max(.05,$n?.bendDepth??1)),R("uBlobLine",Math.max(0,$n?.borderWidth??0)/N,W($n?.borderAlpha??0),$n?1:0,W($n?.borderShade??1));let Xa=$n?.color??i.color;R("uBlobLook",Xa[0],Xa[1],Xa[2],Math.max(0,$n?.saturation??i.tune?.saturation??1)),R("uBevel",Math.max(i.bevel,2));let Fn=i.tune??{};R("uRim",.55*i.strength*(Fn.rim??1)),R("uCaustic",.08*i.strength*(Fn.caustic??1)),R("uInner",.1*i.strength*(Fn.inner??1)),R("uTopRefl",.3*i.strength*(Fn.reflection??1)),R("uTopBase",.02*i.strength*(Fn.reflection??1)),R("uRimWidth",Math.max(.05,Fn.rimWidth??1)),R("uFresnel",.02*(Fn.fresnel??1));let Ns=i.reflection?W(i.reflection.height*xe.reach,xe.reachMin,Math.max(xe.reachMin,xe.reachMax)):0,hl=Math.max(.01,xe.depth)*Math.max(1,Math.min(i.hx,i.hy,Ns||1/0))/N;R("uMirror",W(xe.line)*It,xe.band*It,hl,W(xe.dim)),R("uSoft",Math.max(0,xe.soft)*Ns/N);let Wa=Math.max(xe.near+xe.mid+xe.far,.001);R("uSeen",xe.near/Wa,xe.mid/Wa,xe.far/Wa,Math.max(0,xe.gain)),R("uBounce",Math.max(0,xe.bounce),W(xe.tint)*Cn),R("uFall",Math.max(.05,xe.fall)),R("uUnder",Math.max(0,xe.under),Math.max(xe.under+.001,xe.underFull)),R("uBendCurve",Math.max(.05,Fn.bendCurve??1.6)),R("uEdgeBand",.35*Math.max(.05,Fn.bendDepth??1)),R("uSaturation",Math.max(0,Fn.saturation??1)),R("uFrostEdge",Math.max(.05,Fn.frostEdge??1)),R("uShadow",i.shadow*i.strength),R("uShadowSoft",i.shadowSoftness),R("uShadowOffset",i.shadowOffset),R("uShadowFlush",i.shadowFlush?1:0),R("uSurface",...i.surface),R("uColor",...i.color),R("uEdgeClear",i.edgeClear),R("uBorder",...i.border??i.color);let $a=i.outline&&i.outline.alpha>0?Math.max(0,i.outline.width):0;R("uBorderWidth",i.border?(Math.max(0,i.borderWidth??1)+$a)/N:0),R("uOutline",...i.outline?.color??i.color,$a?W(i.outline.alpha):0),R("uOutlineWidth",$a/N),R("uBorderAlpha",W(i.borderAlpha??1));let{aim:Os,mix:ml}=gr(i);R("uLightDir",Math.cos(Os),Math.sin(Os)),R("uLightMix",ml);let ao=i.glow??Ir(n);R("uGlow",(ao?.x??0)/N,(ao?.y??0)/N,(ao?.r??0)/N,Math.max(0,ao?.amount??0)),R("uGlowHalo",ao?.halo?ao.halo.around==="blob"&&St?2:1:0,W(ao?.halo?.amount??0)),R("uGlowBlob",W(ao?.blob??1));let Ie=Lt.get(n),To=i.lightOf&&i.lightOf!==n?Lt.get(i.lightOf):void 0;if(Ie&&(Ie.lent=!!To),To)Ie={...To,x:To.x+To.sx-To.bodyX-i.screenX,y:To.y+To.sy-i.screenY};else if(At.on&&i.pointerLight!==!1){if(!Ie){let Ve=ot(n);Ie={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!Ve&&getComputedStyle(Ve).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1,lent:!1},Lt.set(n,Ie)}Ie.sx=i.screenX+i.bodyX,Ie.sy=i.screenY,Ie.hx=i.hx,Ie.hy=i.hy,Ie.bodyX=i.bodyX,Ie.blob=St?{x:St.x,y:St.y,hx:St.hx,hy:St.hy}:null;let M=Ie.press||De.id!==-1&&Ur(n,Ie)&&da(n);M!==Ie.press&&(Je=!0,M&&(Ie.x=De.x-i.screenX,Ie.y=De.y-i.screenY,Ie.onBlob=Or(Ie)&&(Math.abs(De.x-Ie.sx)>Ie.hx||Math.abs(De.y-Ie.sy)>Ie.hy))),Ie.press=M}let jr=Ie?ma(Ie,i):null;jr?R("uLight",jr[0]/N,jr[1]/N,jr[2]/N,jr[3]):R("uLight",0,0,1,0);let ko=n.button===!0&&qn.on?Jt.get(n):void 0,$o=ko?Math.min(pe,ko.length/to):0;R("uNearCount",$o),$o&&R("uNearFade",Math.max(.01,qn.lightFade));for(let M=0;M<$o;M++){let Ve=br[M];for(let vt=0;vt<Ve.length;vt++){let tn=M*to+vt*4;R(Ve[vt],ko[tn],ko[tn+1],ko[tn+2],ko[tn+3])}R(xr[M],ko[M*to+to-2],ko[M*to+to-1])}for(let M of i.shows??[])R("uShows",M.x,M.y,M.w,M.h);if(P&&S.sent.length===yt.length&&yt.every((M,Ve)=>M===S.sent[Ve]))return;S.still=!ce&&i.face&&i.face.bezel>0&&(i.face.share??1)>=1&&!((H?.tab?.lift??0)>0)&&wn(S.sent)?S.still+1:0,S.sent=yt.slice(),S.clear=!1;let qo=yn(q,Z);e.activeTexture(e.TEXTURE0);let xa=!!H&&!ge(i,E,$o);Y&&ce?Y.held=v(Y.back,ce.back.canvas,!0,$e,xa,i.face?x.face:x.clear):e.bindTexture(e.TEXTURE_2D,Y?.back.tex??Re.back),Y?.back.tex&&(xa&&!ce&&!Y.levels&&(e.generateMipmap(e.TEXTURE_2D),S.still=0),(xa||ce)&&(Y.levels=xa)),e.activeTexture(e.TEXTURE1),Y&&ce?.front&&ne?v(Y.front,ce.front.canvas,!1):e.bindTexture(e.TEXTURE_2D,et&&Y?.front.tex||Re.front),at&&Ln?([at.pic,at.was]=[at.was,at.pic],e.activeTexture(e.TEXTURE5),v(at.next,_.canvas,!0)):at&&(e.activeTexture(at.since?e.TEXTURE5:e.TEXTURE2),v(at.since?at.next:at.pic,_.canvas,!0)),dn?.since&&(ro>=1?Ee(dn):ee(dn,ro)),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,dn?.pic.tex||Re.back);let so=k(i,E),Us=so?Math.ceil(q/so)+1:0,zs=so?Math.ceil(Z/so)+1:0,Is=so>0&&we(Us,zs),qe=Yn(zn(i,$o>0,Is));if(!qe)return Xn(e.isContextLost()?void 0:null);ho(qe),fa(qe);let Hs=Me.get(n);Hs&&!S.still&&(Hs.colours=0);let en=S.still>=xt.after&&qe.keptAt?Te(n,i,E,q,Z,$o):void 0,Vo=en?.colours===3;if(qe.reads&&!Vo&&(e.uniform3f(qe.keptAt,0,0,0),qe.reads=!1),Is&&!Vo){let M=1/(so*G.w),Ve=1/(so*G.h);e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,Re.front),e.bindFramebuffer(e.FRAMEBUFFER,G.fbo),e.invalidateFramebuffer(e.FRAMEBUFFER,[e.COLOR_ATTACHMENT0]),e.viewport(0,0,Us,zs),e.uniform4f(qe.frostPassAt,1,so,M,Ve),e.uniform2f(qe.origin,0,0),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindTexture(e.TEXTURE_2D,G.tex),e.uniform4f(qe.frostPassAt,2,so,M,Ve),qe.frostPassHeld=2}else qe.frostPassHeld&&(e.uniform4f(qe.frostPassAt,0,1,0,0),qe.frostPassHeld=0);en&&!Vo&&(e.activeTexture(e.TEXTURE6),e.bindTexture(e.TEXTURE_2D_ARRAY,st),e.bindFramebuffer(e.FRAMEBUFFER,_t),e.framebufferTextureLayer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,en.tex,0,en.colours++),e.viewport(-en.x,-en.y,q,Z),e.uniform3f(qe.keptAt,en.colours,en.x,en.y),e.uniform2f(qe.origin,-en.x,-en.y),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),qe.reads=!0),(Vo||qe.reads)&&(Vo&&(e.activeTexture(e.TEXTURE6),e.bindTexture(e.TEXTURE_2D_ARRAY,en.tex)),e.uniform3f(qe.keptAt,Vo?4:0,en?.x??0,en?.y??0),qe.reads=Vo);let Xs=de(i,E,q,Z,$o,!!ao?.halo)??{x:0,y:0,w:q,h:Z},Ws=i.shows?Rn(i.shows,Xs,E):[Xs];e.uniform2f(qe.origin,qo.x,qo.y),e.viewport(qo.x,qo.y,q,Z),e.enable(e.SCISSOR_TEST);for(let M of Ws)e.scissor(qo.x+M.x,qo.y+Z-M.y-M.h,M.w,M.h),e.drawArrays(e.TRIANGLES,0,3);e.disable(e.SCISSOR_TEST),qe.warm=!0,In.push({v:n,...qo,w:q,h:Z,only:Ws}),n.canvas.settle=qt,n.drawn?.()},ct=new Set,Mt=n=>{let r=!1;for(let u of[...ct])u(n)?r=!0:ct.delete(u);return r},Ut=!1,Oo=0,_o=n=>{let r=Oo?Math.min((n-Oo)/1e3,.03333333333333333):.016666666666666666;Oo=n,Ut=Mt(r),Ut?requestAnimationFrame(_o):Oo=0},Uo=()=>{Ut||!ct.size||(Ut=!0,requestAnimationFrame(_o))},fn=0,zo=0,ga=n=>{if(fn=0,Be)return;for(let P of lt.keys()){let Y=P.visible?Po(he(P)):void 0;Y?.ready===void 0&&Y&&ht(Y)&&po(Y)}Zn.clear();let r=zo?Math.min((n-zo)/1e3,1/30):1/60;zo=n;let u=jt.matches,c=_e.active&&!u?1:0,g=_e.mix;_e.mix+=(c-_e.mix)*Math.min(1,r*6),Math.abs(_e.mix-c)<.002&&(_e.mix=c);let b=_e.moved||_e.mix!==g,i=_e.slid;_e.moved=_e.slid=!1;let S=_e.mix!==c;Ae=je||S,Mt(r)&&(S=Ae=!0);let E=qn.on;if(!E&&Jt.size){for(let P of Jt.keys())P.near=void 0,P.dirty=!0;Jt.clear()}let z=[],q=!1,Z=!1,N=No;No=!1;for(let P of pt){if(lt.size&&Ia(P,n)){P.visible&&(Z=!0);continue}let Y=P.step(r,u),ce=Xr(P,r,u),ne=Y||ce,et=Ze(P,r,u),Pe=zr(P,r,u),$e=et||Pe;(ne||$e)&&(S=Ae=!0);let Cn=E&&P.button===!0;Cn&&P.visible!==Vr.has(P)&&(N=!0);let It=$.delete(P);if(!P.visible)continue;let ke=P.repaint===!0;if(P.around==="changed"){let Ln=D.get(P);Ln&&q?Z=!0:(P.around=void 0,Ln&&(q=It=Ln.due=!0))}let Et=i&&!b&&ha(P),at=b||i&&!Et;if(Et&&Cn&&(N=!0),ne||$e||P.dirty||ke||at||It){let Ln=!(ne||$e||P.dirty||ke||at),dn=P.dirty;P.dirty=!1,P.repaint=!1;let ro=!(ne||$e||dn||ke);if(Cn?z.push({v:P,refresh:dn,repaint:ne||dn||ke,kept:Ln,lightOnly:ro}):_n(P,dn,ne||dn||ke,void 0,Ln,ro),Be)return}}if(E&&(z.length||N)){let P=new Map;for(let ne of z)P.set(ne.v,ne.v.lens(ne.refresh));let{changed:Y,regrouped:ce}=un(P);for(let ne of z)_n(ne.v,ne.refresh,ne.repaint||ce.has(ne.v),P.get(ne.v),ne.kept,ne.lightOnly&&!Y.has(ne.v)&&!ce.has(ne.v));for(let ne of Y)ne.visible&&!lt.has(ne)&&!z.some(et=>et.v===ne)&&_n(ne,!1,ce.has(ne),P.get(ne))}if(mr(S),Je&&(S=!0),Je=!1,S)for(let P of U)P.busy=!0;if(U.length=0,je=S,S)Le();else{fn||(zo=0);let P=!1;for(let[Y,ce]of D)ce.busy&&(ce.busy=!1,ce.due=!0,ce.at=0,Y.repaint=!0,P=!0);P&&Le()}($.size||Z)&&Le(),fn||eo();let H=lt.size>0&&on();Pr&&!H&&Dt(),Pr=H},Le=()=>{!fn&&!Be&&(fn=requestAnimationFrame(ga))},Io=()=>{for(let n of pt)n.dirty=!0;Le()},Yr=120,Fe={at:0,timer:0,boxes:new Set,beside:new Set},zt=()=>{let n=Yr-(performance.now()-Fe.at);if(n>1){Fe.timer=window.setTimeout(zt,n);return}Fe.timer=0,Fe.boxes.clear();let r=!1;for(let u of Fe.beside)pt.has(u)&&(u.around="changed",r=!0);Fe.beside.clear(),r&&Le()};window.addEventListener("scroll",n=>{let r=n.target instanceof Element?n.target:null;if(!(!r||!D.size)){if(!Fe.boxes.has(r)){Fe.boxes.add(r);let u;for(let[c,g]of D){if(!c.visible||!g.w||Fe.beside.has(c)||r.contains(c.canvas))continue;u??=r.getBoundingClientRect();let b=c.canvas.getBoundingClientRect();u.right>b.left-g.reach&&u.left<b.right+g.reach&&u.bottom>b.top-g.reach&&u.top<b.bottom+g.reach&&(Fe.beside.add(c),c.around="moving")}}Fe.at=n.timeStamp,Fe.timer||(Fe.timer=window.setTimeout(zt,Yr))}},{passive:!0,capture:!0}),window.addEventListener("pointermove",n=>{n.pointerType==="mouse"&&(_e.x=n.clientX,_e.y=n.clientY,_e.active=!0,_e.moved=!0,Le())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{_e.active=!1,_e.moved=!0,Le()}),window.addEventListener("pointerdown",n=>{if(!Oe.on||n.button!==0||jt.matches||!(n.target instanceof Node)||ns.has(n))return;let r=null,u=null;for(let b of pt){let i=ot(b);if(!(b.pull!==!0||!i||!i.contains(n.target)||i.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if(Kt.get(b)?.by)return;(!u||u.contains(i))&&(r=b,u=i)}}if(!r||!u)return;let c=yo(r);if(!c.moved){let b=getComputedStyle(u).translate;c.own=!b||b==="none"?null:b.split(" ")}let g=wo(u,c);c.by={id:n.pointerId,x:n.clientX,y:n.clientY,nowX:n.clientX,nowY:n.clientY,cx:g.x,cy:g.y,lastX:g.x,lastY:g.y,size:Math.max(u.offsetWidth,u.offsetHeight)},c.driftX=c.driftY=0,r.held=!0,Le()},{passive:!0,capture:!0}),window.addEventListener("pointermove",n=>{for(let r of Kt.values())r.by?.id===n.pointerId&&(r.by.nowX=n.clientX,r.by.nowY=n.clientY,Le())},{passive:!0,capture:!0});let Mo=n=>{for(let[r,u]of Kt)u.by?.id===n.pointerId&&(Hr(r,u),Le())};window.addEventListener("pointerup",Mo,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Mo,{passive:!0,capture:!0});let Eo=()=>{_e.moved=!0,Le()};window.addEventListener("pointermove",n=>{!At.on||n.pointerId!==De.id||(De.x=n.clientX,De.y=n.clientY,De.over=n.target,_e.slid=!0,Le())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",n=>{!At.on||n.button!==0||ns.has(n)||(De.x=n.clientX,De.y=n.clientY,De.over=n.target,De.id=n.pointerId,Eo())},{passive:!0,capture:!0});let ba=n=>{if(n.pointerId===De.id){De.id=-1,De.over=null;for(let r of Lt.values())r.press=!1;Eo()}};window.addEventListener("pointerup",ba,{passive:!0,capture:!0}),window.addEventListener("pointercancel",ba,{passive:!0,capture:!0}),window.addEventListener("pointerdown",n=>{if(n.button!==0||ns.has(n)||!(n.target instanceof Node))return;let r=n.target instanceof Element?n.target.closest(Do):null,u=r&&!r.matches('[data-disabled], [aria-disabled="true"]')?r:null,c=null,g=null;for(let i of pt){let S=ot(i);!S||S.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(i.button===!0||!!i.flash?!(i.pressArea??S).contains(n.target):!u||i.choices===!1||!i.visible||!S.contains(u))||(!g||g.contains(S))&&(c=i,g=S)}let b=c&&Go(c,n.clientX,n.clientY,c.button===!0||c.flash?void 0:u??void 0);b&&(b.by=n.pointerId)},{passive:!0,capture:!0});let Ho=n=>{for(let r of gt.values())r.by===n.pointerId&&(r.by=-1,Le())};window.addEventListener("pointerup",Ho,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Ho,{passive:!0,capture:!0});let Xo=n=>{if(n.key!==" "&&n.key!=="Enter")return;let r=n.type==="keydown";if(r&&n.repeat)return;if(!r){for(let S of gt.values())S.key=!1;return Le()}let u=document.activeElement;if(!u)return;let c=u.closest(Do),g=c&&!c.matches('[data-disabled], [aria-disabled="true"]')?c:null,b=null,i=null;for(let S of pt){let E=ot(S);if(!(!E||E.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(S.button===!0){if(!u.contains(S.canvas))continue;let z=Go(S);z&&(z.key=!0)}else g&&S.choices!==!1&&S.visible&&E.contains(g)&&(!i||i.contains(E))&&(b=S,i=E)}if(b&&g){let S=g.getBoundingClientRect(),E=Go(b,S.left+S.width/2,S.top+S.height/2,g);E&&(E.key=!0)}Le()};window.addEventListener("keydown",Xo,!0),window.addEventListener("keyup",Xo,!0),window.addEventListener("focusout",()=>{for(let n of gt.values())n.key=!1;Le()},!0);let oo=n=>{if(n.key!==" "&&n.key!=="Enter")return;let r=n.type==="keydown";if(r&&(!At.on||n.repeat))return;let u=document.activeElement;for(let[c,g]of Lt){let b=r&&!g.free&&!!u&&u.contains(c.canvas);b&&!g.key&&!g.press&&(g.x=g.bodyX,g.y=0),g.key=b}Le()};window.addEventListener("keydown",oo,!0),window.addEventListener("keyup",oo,!0),window.addEventListener("focusout",()=>{for(let n of Lt.values())n.key=!1;Le()},!0),new MutationObserver(Io).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(Io).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",Io),window.addEventListener("resize",Io,{passive:!0});let Xn=n=>{if(!Be){Be=!0;for(let{v:r}of In)delete r.canvas.settle;In.length=0;for(let r of pt)r.lost(),r.ctx.clearRect(0,0,r.canvas.width,r.canvas.height);for(let[r,u]of Kt){let c=ot(r);r.held=!1,c&&u.moved&&(c.style.translate=""),c&&u.scaled&&(c.style.scale="")}Kt.clear(),Uo(),Ra=n}};t.addEventListener("webglcontextlost",()=>Xn(void 0));for(let n of Rl.splice(0))ur(n,!0);return a||ur([]),{prepare:ur,add:n=>{pt.add(n),No=!0,n.parts&&(ur(n.parts),ua(n)&&lt.set(n,{since:0})),Le()},remove:n=>{n.canvas.settle&&qt(),delete n.canvas.shows,pt.delete(n),eo(),lt.delete(n)&&Dt(),Lt.delete(n),gt.delete(n),n.button===!0&&(No=!0,Le()),Jt.delete(n),Vr.delete(n),n.near=void 0;let r=Kt.get(n);if(r){Kt.delete(n),n.held=!1;let g=ot(n);g&&r.moved&&(g.style.translate=""),g&&r.scaled&&(g.style.scale="")}let u=D.get(n);u&&(D.delete(n),$.delete(n),clearTimeout(u.timer),e.deleteTexture(u.pic.tex),e.deleteTexture(u.was.tex),e.deleteTexture(u.next.tex)),Ft(n);let c=te.get(n);c&&(te.delete(n),e.deleteTexture(c.back.tex),e.deleteTexture(c.front.tex))},wake:Le,light:(n,r)=>{n.button===!0||r?.press?Go(n,void 0,void 0,void 0,r?.on,r?.press===!0&&n.button!==!0,r?.brief):Go(n,void 0,void 0,r?.on??ot(n)??void 0,void 0,!1,r?.brief)},lit:n=>(gt.get(n)?.glow.x??0)>.004||(Lt.get(n)?.glow.x??0)>.004,drive:n=>(ct.add(n),Be?Uo():Le(),()=>{ct.delete(n)}),awaits:n=>[...lt.keys()].some(r=>r.visible&&ot(r)===n),resolveColor:Nr}}var Ra,Rl=[];var as=t=>(t.settle?.(),t);function Qo(){return typeof window>"u"?null:(Ra===void 0&&(Ra=kl()),Ra)}var hi,io,si,Cl=Object.is,ss=0,mi=[],Ca=[],Tt=be,ii=Tt.__r,li=Tt.diffed,ui=Tt.__c,ci=Tt.unmount;function ls(t){var e=hi++;Tt.__h&&Tt.__h(io,e,ss||t),ss=0;var o=io.__H||(io.__H={__:[],__h:[]});return o.__[e]||(o.__[e]={})}function er(t,e){var o=ls(3);!Tt.__s&&bi(o.__H,e)&&(o.__P=!0,o.__=t,o.u=e,io.__H.__h.push(o))}function Sn(t){return ss=5,pi(function(){return{current:t}},[])}function pi(t,e){var o=ls(7);return bi(o.__H,e)&&(o.__=t(),o.__H=e),o.__}function us(t){var e=io.context[t.__c],o=ls(9);return o.c=t,e?(o.__==null&&(o.__=!0,e.sub(io)),e.props.value):t.__}function gi(t){for(var e,o=[],a=function(){try{ea(e)}catch(s){t?Tt.__e(s,{__:(e=e.__P)&&e.__v}):(e.__c=function(){throw s},o.push(e))}};e=Ca.shift();)a();Ca=o}function Ll(){var t;do for(gi(1);t=mi.shift();){var e=t.__H;if(t.__P&&e)try{e.__h.some(ea),e.__h.some(is),e.__h=[]}catch(o){e.__h=[],Tt.__e(o,t.__v)}}while(Ca.length)}Tt.__k=gi,Tt.__r=function(t){ii&&ii(t);var e=t.__c,o=e.__H;o&&(io==e?e.__h=[]:(o.__h.some(ea),o.__h.some(is)),o.__h=[],o.__.some(function(a){a.__N&&(a.__=a.__N),a.u=a.__N=void 0})),io=e,hi=0},Tt.diffed=function(t){li&&li(t);var e=t.__c;e&&e.__H&&(e.__H.__h.length&&di(mi.push(e)),e.__H.__.some(function(o){o.u&&(o.__H=o.u)})),io=null},Tt.__c=function(t,e){e.some(function(o){try{o.__h.some(ea),o.__h=o.__h.filter(function(a){return!a.__||is(a)})}catch(a){o.__h=[function(){throw a}]}}),ui&&ui(t,e)},Tt.unmount=function(t){ci&&ci(t);var e,o,a=t.__c;a&&a.__H&&(a.__H.__.some(function(s){try{if(s.__P&&s.__c){if(o===void 0){for(o=t.__;o&&(!o.__c||!o.__c.__P);)o=o.__;o=o&&o.__c}s.__P=o,di(Ca.push(s))}else ea(s)}catch(l){e=l}}),a.__H=void 0,e&&Tt.__e(e,a.__v))};var fi=typeof requestAnimationFrame=="function";function Fl(t){var e=function(){clearTimeout(o),fi&&cancelAnimationFrame(a),setTimeout(t)},o=setTimeout(e,35),a=fi&&requestAnimationFrame(e)}function di(t){t!=1&&si==Tt.requestAnimationFrame||((si=Tt.requestAnimationFrame)||Fl)(Ll)}function ea(t){var e=t.__c;typeof e=="function"&&(t.__c=void 0,e())}function is(t){t.__c=t.__()}function bi(t,e){return!t||t.length!=e.length||e.some(function(o,a){return!Cl(o,t[a])})}var xi=Object.assign;var Gl=/^(-|f[lo].*[^se]$|g.{5,}[^ps]$|z|o[pr]|(W.{5})?[lL]i.*(t|mp)$|an|(bo|s).{4}Im|sca|m.{6}[ds]|ta|c.*[st]$|wido|ini|asp|fill|st)/;var Nl=Symbol.for("react.element"),Ol=/^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(?!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/,Ul=/[A-Z0-9]/g,zl=typeof document<"u";var Il=function(t){return/fil|che|rad/.test(t)};Co.prototype.isReactComponent=!0,["componentWillMount","componentWillReceiveProps","componentWillUpdate"].forEach(function(t){Object.defineProperty(Co.prototype,t,{configurable:!0,get:function(){return this["UNSAFE_"+t]},set:function(e){Object.defineProperty(this,t,{configurable:!0,writable:!0,value:e})}})});var vi=be.event;be.event=function(t){return vi&&(t=vi(t)),t.persist=function(){},t.isPropagationStopped=function(){return this.cancelBubble},t.isDefaultPrevented=function(){return this.defaultPrevented},t.nativeEvent=t};var Hl={configurable:!0,get:function(){return this.class}},yi=be.vnode;be.vnode=function(t){if(typeof t.type=="string")(function(a){var s=a.props,l=a.type,d={},m=l.indexOf("-")==-1;for(var p in s){var x=s[p];if(!(p=="value"&&"defaultValue"in s&&x==null||zl&&p=="children"&&l=="noscript"||p=="class"||p=="className")){if(p=="style"&&x&&x.constructor==Object){var f=void 0;for(var v in x)typeof x[v]!="number"||Gl.test(v)||(f||(f=x=xi({},x)),x[v]+="px")}else if(p=="defaultValue"&&"value"in s&&s.value==null)p="value";else if(p=="download"&&x===!0)x="";else if(p=="translate"&&x==="no")x=!1;else if(p[0]=="o"&&p[1]=="n"){var y=p.toLowerCase();y=="ondoubleclick"?p="ondblclick":y!="onchange"||l!="input"&&l!="textarea"||Il(s.type)?y=="onfocus"?p="onfocusin":y=="onblur"&&(p="onfocusout"):y=p="oninput",y=="oninput"&&d[p=y]&&(p="oninputCapture")}else m&&p!="children"&&Ol.test(p)?p=p.replace(Ul,"-$&").toLowerCase():x===null&&(x=void 0);d[p]=x}}l=="select"&&(function(h,w){var T=w.defaultValue!=null?w.defaultValue:w.multiple&&Array.isArray(w.value)?w.value:null;T!=null&&(w.value=Za(h.children).forEach(function(L){L.props.selected=w.multiple?T.indexOf(L.props.value)!=-1:T==L.props.value}))})(s,d),s.class&&!s.className?(d.class=s.class,Object.defineProperty(d,"className",Hl)):s.className&&(d.class=d.className=s.className),a.props=d})(t);else if(typeof t.type=="function"&&("ref"in t.props&&"prototype"in t.type&&t.type.prototype.render&&(t.ref=t.props.ref,delete t.props.ref),t.type.defaultProps)){var e=xi({},t.props);for(var o in t.type.defaultProps)e[o]===void 0&&(e[o]=t.type.defaultProps[o]);t.props=e}t.ref&&!("ref"in t.props)&&Object.defineProperty(t.props,"ref",{value:t.ref,configurable:!0,writable:!0}),t.$$typeof=Nl,yi&&yi(t)};var Xl=["TopLeft","TopRight","BottomRight","BottomLeft"];function wi(t,e,o){let a=t.borderRadius;if(a&&!a.includes("%")&&!a.includes(" ")&&!a.includes("/"))return Math.min(parseFloat(a)||0,e/2,o/2);let s=t.borderTopLeftRadius;return!s.includes("%")&&!s.includes(" ")&&s===t.borderTopRightRadius&&s===t.borderBottomRightRadius&&s===t.borderBottomLeftRadius?Math.min(parseFloat(s)||0,e/2,o/2):Xl.map(l=>{let[d="0",m=d]=t[`border${l}Radius`].split(" ");return{x:Math.max(0,nr(d,e)),y:Math.max(0,nr(m,o))}})}var Pi=t=>typeof t=="number"?t>0:t.some(e=>e.x>0&&e.y>0),Wl=(t,e)=>typeof t=="number"?Math.max(0,t-e):t.map(o=>({x:Math.max(0,o.x-e),y:Math.max(0,o.y-e)})),tr=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t);function uo(t,e){let o=[],a=0,s=0;for(let l=0;l<t.length;l++){let d=t[l];d==="("?a++:d===")"?a--:d===e&&a===0&&(o.push(t.slice(s,l)),s=l+1)}return o.push(t.slice(s)),o.map(l=>l.trim()).filter(Boolean)}var nr=(t,e)=>t.endsWith("%")?e*parseFloat(t)/100:parseFloat(t)||0;function Mr(t,e){if(!t)return e/2;let o=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(t);return o?e*Number(o[1])/100+(o[2]==="-"?-1:1)*Number(o[3]):/^-?[\d.]/.test(t)?nr(t,e):t==="left"||t==="top"?0:t==="right"||t==="bottom"?e:e/2}function ms(t,e,o){let[a,s,l,d]=uo(t," ");return d?[a==="right"?e-Mr(s,e):Mr(s,e),l==="bottom"?o-Mr(d,o):Mr(d,o)]:((a==="top"||a==="bottom"||s==="left"||s==="right")&&([a,s]=[s,a]),[Mr(a,e),Mr(s,o)])}var _i=new WeakMap;function Sr(t,e=""){let o=_i.get(t);if(o&&o.key===e)return o.ok;let a=!1;try{let s=document.createElement("canvas");s.width=s.height=1;let l=s.getContext("2d",{willReadFrequently:!0});l&&(l.drawImage(t,0,0,1,1),l.getImageData(0,0,1,1),a=!0)}catch{}return _i.set(t,{key:e,ok:a}),a}var cs=new WeakMap;function ps(t,e){if(t.complete)return t.naturalWidth>0;if(!e)return!1;let o=cs.get(t);if(!o){let a=o=new Set;cs.set(t,a),t.addEventListener("load",()=>{cs.delete(t),a.forEach(s=>s())},{once:!0})}return o.add(e),!1}var $l=t=>{try{let e=new URL(t,location.href);return e.protocol==="data:"||e.protocol==="blob:"||e.origin===location.origin}catch{return!1}},La=new Map;function Bi(t){let e=La.get(t);return e||(La.size>200&&La.clear(),e=new Image,$l(t)||(e.crossOrigin="anonymous"),e.decoding="async",e.src=t,La.set(t,e)),e}function Mi(t,e,o,a,s,l,d){let m=d.objectFit,p=s.w,x=s.h;if(m!=="fill"){let h=Math.min(s.w/o,s.h/a),w=m==="cover"?Math.max(s.w/o,s.h/a):m==="none"?1:m==="scale-down"?Math.min(1,h):h;p=o*w,x=a*w}let[f,v]=ms(d.objectPosition,s.w-p,s.h-x),y=Pi(l)||p>s.w+.5||x>s.h+.5;y&&(t.save(),t.beginPath(),t.roundRect(s.x,s.y,s.w,s.h,l),t.clip()),t.drawImage(e,s.x+f,s.y+v,p,x),y&&t.restore()}var Ei=new WeakMap,Si=!1;function ql(t,e,o,a,s,l){if(Si)return;let d=`${o}|${l}|${Math.round(a.w)}x${Math.round(a.h)}`,m=Ei.get(e);if(!m||m.key!==d){let p=e.cloneNode(!0),x=[e,...e.querySelectorAll("*")],f=[p,...p.querySelectorAll("*")];x.forEach((y,h)=>{let w=getComputedStyle(y),T=f[h];T.removeAttribute("class"),T.style.fill=w.fill,T.style.stroke=w.stroke,T.style.animation="none"}),p.setAttribute("xmlns","http://www.w3.org/2000/svg"),p.setAttribute("width",String(a.w)),p.setAttribute("height",String(a.h)),p.style.color=o;let v=new Image;v.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(p))}`,m={key:d,image:v},Ei.set(e,m),e.querySelector(":not(g, path, circle, ellipse, rect, line, polyline, polygon, title)")||Ni.add(v)}ps(m.image,s)&&(Sr(m.image)?t.drawImage(m.image,a.x,a.y,a.w,a.h):Si=!0)}function Ti(t,e){let o=[];for(let a of t){let s=uo(a," "),l=[];for(;s.length&&/^-?[\d.]+(%|px)$/.test(s[s.length-1]);)l.unshift(s.pop());if(!s.length)continue;let d=s.join(" ").replace(/currentcolor/gi,e);l.length||o.push({color:d,at:null,px:!1});for(let m of l)o.push({color:d,at:parseFloat(m),px:m.endsWith("px")})}return o.length>1?o:null}function Di(t,e){let o=/^url\((['"]?)(.*)\1\)$/.exec(t);if(o)return{kind:"url",src:o[2]};let a=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(t);if(!a)return null;let s=!!a[1],l=uo(a[3],","),d=l[0]??"",m=d.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),p=m===""&&d!=="";if(a[2]==="linear"){let w=Math.PI,T="",L=p;if(/^to\s/.test(m)){let A=/top/.test(m)?"t":/bottom/.test(m)?"b":"",j=/left/.test(m)?"l":/right/.test(m)?"r":"";A&&j?T=A+j:w={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[A||j]??Math.PI,L=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(m)){let A=parseFloat(m);w=m.endsWith("turn")?A*Math.PI*2:m.endsWith("grad")?A*Math.PI/200:m.endsWith("rad")?A:A*Math.PI/180,L=!0}let I=Ti(L?l.slice(1):l,e);return I&&{kind:"linear",repeating:s,stops:I,angle:w,corner:T}}let x=p||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(m),[f="",v="center"]=x?m.split(/\s*\bat\s+/):[],y=f.match(/-?[\d.]+(px|%)/g)??[],h=Ti(x?l.slice(1):l,e);return h&&{kind:"radial",repeating:s,stops:h,circle:/circle/.test(f)||y.length===1,extent:/(closest|farthest)-(side|corner)/.exec(f)?.[0]??"farthest-corner",size:y,at:v}}var Fa=new Map;function Vl(t){let e=t.backgroundImage,o=/currentcolor/i.test(e)?`${e}|${t.color}`:e,a=Fa.get(o);return a||(Fa.size>300&&Fa.clear(),a=uo(e,",").map(s=>Di(s,t.color)),Fa.set(o,a)),a}function ki(t){let e=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(t);if(e)return`rgba(${e[1]}, ${e[2]}, ${e[3]}, 0)`;let o=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(t);return o?`${o[1]} / 0)`:t}function Ri(t,e,o,a=1){let s=t.map(f=>f.at===null?null:f.px?f.at/Math.max(e,1e-6):f.at/100);s[0]===null&&(s[0]=0),s[s.length-1]===null&&(s[s.length-1]=1);for(let f=1;f<s.length;f++){if(s[f]===null){let v=f;for(;s[v]===null;)v++;let y=s[f-1],h=Math.max(s[v],y);for(let w=f;w<v;w++)s[w]=y+(h-y)*(w-f+1)/(v-f+1)}s[f]=Math.max(s[f],s[f-1])}let l=[];t.forEach((f,v)=>{let y=s[v],h=t[v-1],w=t[v+1],T=!tr(f.color),L=T&&!!h&&tr(h.color),I=T&&!!w&&tr(w.color);L&&l.push([y,ki(h.color)]),I&&l.push([y,ki(w.color)]),!L&&!I&&l.push([y,f.color])});let d=l[0][0],m=l[l.length-1][0],p=m-d;if(o&&p>1e-4){let f=Math.floor(-d/p),v=Math.ceil((a-d)/p)-f;if(v>200)return null;let y=l;l=[];for(let h=f;h<f+v;h++)for(let[w,T]of y)l.push([w+h*p,T]);d+=f*p,m=d+v*p}let x=Math.max(m-d,.02/Math.max(e,1e-6));return{from:d,to:d+x,stops:l.map(([f,v])=>[Math.min(1,Math.max(0,(f-d)/x)),v])}}var Ci=(t,e)=>{for(let[o,a]of e)co(o),co(a),t.addColorStop(o,a)};function Gi(t,e,o,a){if(e.kind==="linear"){let w=e.angle;if(e.corner){let te=Math.atan2(a,o);w={tr:te,br:Math.PI-te,bl:Math.PI+te,tl:-te}[e.corner]??te}let T=Math.sin(w),L=Math.cos(w),I=Math.abs(o*T)+Math.abs(a*L),A=Ri(e.stops,I,e.repeating);if(!A)return;let j=te=>o/2+T*I*(te-.5),V=te=>a/2-L*I*(te-.5),ge=t.createLinearGradient(j(A.from),V(A.from),j(A.to),V(A.to));Ci(ge,A.stops),t.fillStyle=ge,t.fillRect(0,0,o,a);return}let[s,l]=ms(e.at,o,a),d=[Math.abs(s),Math.abs(o-s)],m=[Math.abs(l),Math.abs(a-l)],p=e.extent.startsWith("closest")?Math.min:Math.max,x=p(...d),f=p(...m);if(e.size.length?(x=nr(e.size[0],o),f=e.size[1]?nr(e.size[1],a):x):e.circle?x=f=e.extent.endsWith("corner")?Math.hypot(x,f):p(x,f):e.extent.endsWith("corner")&&(x*=Math.SQRT2,f*=Math.SQRT2),x<.01||f<.01)return;let v=Ri(e.stops,x,e.repeating,Math.hypot(Math.max(...d)/x,Math.max(...m)/f));if(!v)return;let y=Math.max(0,x*v.from),h=t.createRadialGradient(0,0,y,0,0,Math.max(x*v.to,y+.001));Ci(h,v.stops),t.save(),t.translate(s,l),t.scale(1,f/x),t.fillStyle=h,t.fillRect(-s,-l*x/f,o,a*x/f),t.restore()}function Yl(t,e,o,a,s){let l=Vl(e),d=uo(e.backgroundSize,","),m=uo(e.backgroundPosition,","),p=uo(e.backgroundRepeat,",");for(let x=l.length-1;x>=0;x--){let f=l[x];if(!f)continue;let v=null,y=o.w,h=o.h;if(f.kind==="url"){if(v=Bi(f.src),!ps(v,s)||!Sr(v))continue;y=v.naturalWidth,h=v.naturalHeight}let w=d[x%d.length]??"auto";if(w==="cover"||w==="contain"){let oe=(w==="cover"?Math.max:Math.min)(o.w/y,o.h/h);y*=oe,h*=oe}else{let[oe="auto",C="auto"]=uo(w," "),J=y/h;oe!=="auto"&&(y=nr(oe,o.w)),C!=="auto"&&(h=nr(C,o.h)),v&&oe!=="auto"&&C==="auto"&&(h=y/J),v&&oe==="auto"&&C!=="auto"&&(y=h*J)}if(!(y>=.5&&h>=.5))continue;let[T,L]=ms(m[x%m.length]??"0% 0%",o.w-y,o.h-h),I=p[x%p.length]??"repeat",[A,j=A]=I.split(" "),V=I!=="repeat-y"&&A!=="no-repeat",ge=I!=="repeat-x"&&j!=="no-repeat",te=o.x+T,_=o.y+L,U=V?Math.floor((a.x-te)/y):0,D=V?Math.floor((a.x+a.w-te-.01)/y):0,K=ge?Math.floor((a.y-_)/h):0,$=ge?Math.floor((a.y+a.h-_-.01)/h):0;if(!((D-U+1)*($-K+1)>400))try{for(let oe=K;oe<=$;oe++)for(let C=U;C<=D;C++)t.save(),t.translate(te+C*y,_+oe*h),v?t.drawImage(v,0,0,y,h):Gi(t,f,y,h),t.restore()}catch{t.restore()}}}var Tr,hs=t=>{t.restore(),Tr=void 0};function jl(t,e,o,a,s,l,d,m){let p=e.textContent??"",x=p.replace(/\s+/g," ").trim();if(!x)return;m.selectNodeContents(e);let f=[...m.getClientRects()].filter(V=>V.width>.5);if(!f.some(d))return;let v=o.textTransform;v==="uppercase"?x=x.toLocaleUpperCase(l):v==="lowercase"?x=x.toLocaleLowerCase(l):v==="capitalize"&&(x=x.replace(/(^|\s)(\S)/g,(V,ge,te)=>ge+te.toUpperCase()));let y=o.direction==="rtl";t.direction=y?"rtl":"ltr",t.textAlign="left",t.fillStyle=o.color,t.textBaseline="alphabetic";let h=`${o.fontStyle} ${o.fontWeight} ${o.fontSize} ${o.fontFamily}`,w=o.letterSpacing;if(Tr?.font!==h||Tr.spacing!==w){t.font=h,"letterSpacing"in t&&(t.letterSpacing=w==="normal"?"0px":w);let V=t.measureText("Hgİş");Tr={font:h,spacing:w,ascent:V.fontBoundingBoxAscent,descent:V.fontBoundingBoxDescent,space:t.measureText(" ").width}}let{ascent:T,descent:L,space:I}=Tr,A=x.split(" "),j=0;return f.forEach((V,ge)=>{let te="";if(ge===f.length-1)te=A.slice(j).join(" ");else for(;j<A.length;){let D=te?`${te} ${A[j]}`:A[j];if(te&&t.measureText(D).width>V.width+1)break;te=D,j++}if(!te||!d(V))return;let _=ge===0&&!y&&/^\s/.test(p)&&V.width-t.measureText(te).width>I*.5?I:0,U=V.top-s+(V.height-(T+L))/2+T;t.fillText(te,V.left-a+_,U)}),f}var lo;function Kl(t,e,o,a){let s=t.getTransform(),l=s.a,d=s.d,m=Math.max(0,Math.floor(e.x*l+s.e)),p=Math.max(0,Math.floor(e.y*d+s.f)),x=Math.min(t.canvas.width,Math.ceil((e.x+e.w)*l+s.e))-m,f=Math.min(t.canvas.height,Math.ceil((e.y+e.h)*d+s.f))-p;if(x<1||f<1)return;let v=Math.ceil(a*l*3);lo??=document.createElement("canvas"),lo.width=x+2*v,lo.height=f+2*v;let y=lo.getContext("2d");y&&(y.imageSmoothingEnabled=!1,y.drawImage(t.canvas,m,p,x,f,v,v,x,f),y.drawImage(lo,v,v,1,f,0,v,v,f),y.drawImage(lo,v+x-1,v,1,f,v+x,v,v,f),y.drawImage(lo,0,v,x+2*v,1,0,0,x+2*v,v),y.drawImage(lo,0,v+f-1,x+2*v,1,0,v+f,x+2*v,v),t.save(),t.beginPath(),t.roundRect(e.x,e.y,e.w,e.h,o),t.clip(),t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.clearRect(m,p,x,f),t.filter=`blur(${a*l}px)`,t.drawImage(lo,m-v,p-v),t.restore())}function Jl(t,e){let o=t.maskImage||t.webkitMaskImage;if(!o||o==="none"||!o.includes("gradient(")||uo(o,",").length!==1)return null;let a=t.maskSize||"auto",s=t.maskPosition||"0% 0%";if(a!=="auto"&&a!=="auto auto"||!/^(0%|0px) (0%|0px)$/.test(s))return null;let d=/gradient\(\s*(to\s+(left|right)\s*,|(90|270|-90)deg)/.test(o)?e.w:e.h,m=o.replace(/calc\(\s*(-?[\d.]+)%\s*([+-])\s*([\d.]+)px\s*\)/g,(x,f,v,y)=>`${d*Number(f)/100+(v==="-"?-1:1)*Number(y)}px`);if(m.includes("calc("))return null;let p=Di(m,t.color);return p&&p.kind!=="url"?p:null}var Zl=[],fs=0;function Ql(t,e,o,a){let s=t.getTransform(),l=Math.max(0,Math.floor(e.x*s.a+s.e)),d=Math.max(0,Math.floor(e.y*s.d+s.f)),m=Math.min(t.canvas.width,Math.ceil((e.x+e.w)*s.a+s.e))-l,p=Math.min(t.canvas.height,Math.ceil((e.y+e.h)*s.d+s.f))-d;if(m<1||p<1)return;let x=Zl[fs]??=[document.createElement("canvas"),document.createElement("canvas")],f=x.map(h=>(h.width=m,h.height=p,h.getContext("2d"))),[v,y]=f;if(!v||!y)return void a();v.drawImage(t.canvas,l,d,m,p,0,0,m,p),t.save(),t.beginPath(),t.rect(e.x,e.y,e.w,e.h),t.clip(),fs++;try{a()}finally{fs--,hs(t)}y.drawImage(t.canvas,l,d,m,p,0,0,m,p);try{for(let[h,w]of[[v,"destination-out"],[y,"destination-in"]])h.globalCompositeOperation=w,h.setTransform(s.a,0,0,s.d,s.e-l+e.x*s.a,s.f-d+e.y*s.d),Gi(h,o,e.w,e.h),h.setTransform(1,0,0,1,0,0),h.globalCompositeOperation="source-over"}catch{return}t.save(),t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.filter="none",t.clearRect(l,d,m,p),t.drawImage(x[0],l,d),t.globalCompositeOperation="lighter",t.drawImage(x[1],l,d),t.restore()}var Vn,kr=0,gs=!1,co=t=>{Vn&&(Vn[kr]!==t&&(Vn[kr]=t,gs=!1),kr++)},Ni=new WeakSet,Li=t=>typeof t!="object"||t===null||Ni.has(t)?t:Array.isArray(t)?JSON.stringify(t):t instanceof CanvasGradient?"gradient":t.shows??NaN,Aa,eu;function tu(){let t={};for(let[e,{value:o,get:a,set:s}]of Object.entries(Object.getOwnPropertyDescriptors(CanvasRenderingContext2D.prototype)))typeof o=="function"?t[e]=(...l)=>{co(e);for(let d of l)co(Li(d));return o.apply(Aa,l)}:a&&Object.defineProperty(t,e,{get:()=>a.call(Aa),set:l=>{co(e),co(Li(l)),s?.call(Aa,l)}});return t}function Oi(t,e){return Vn&&(Vn.length=0),Aa=t,Vn=e,kr=0,gs=!0,co(document.documentElement.lang),document.fonts?.forEach(o=>{co(o),co(o.status)}),eu??=tu()}function Ui(){let t=gs&&Vn?.length===kr;return Vn&&(Vn.length=kr),Vn=void 0,t}function nu(t,e,o){let a=e!=="static",s=(a||o)&&t.zIndex!=="auto"&&parseInt(t.zIndex,10)||0;return s?[s<0?0:3,s]:[a||t.opacity!=="1"||t.transform!=="none"||t.filter!=="none"||t.isolation==="isolate"||(t.backdropFilter||"none")!=="none"?2:1,0]}function ou(t,e){if(!t||t==="none")return null;let o=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(t);if(o){let T=new Path2D;return T.addPath(new Path2D(o[1]),new DOMMatrix().translate(e.x,e.y)),T}let a=/^inset\((.*)\)$/s.exec(t);if(!a)return null;let[s,l=""]=a[1].split(/\s+round\s+/),d=(T,L)=>T.endsWith("%")?parseFloat(T)/100*L:parseFloat(T)||0,m=s.trim().split(/\s+/),p=d(m[0],e.h),x=d(m[1]??m[0],e.w),f=d(m[2]??m[0],e.h),v=d(m[3]??m[1]??m[0],e.w),y=Math.max(0,e.w-v-x),h=Math.max(0,e.h-p-f),w=new Path2D;return w.roundRect(e.x+v,e.y+p,y,h,Math.min(l?d(l.trim().split(/\s+/)[0],Math.min(y,h)):0,y/2,h/2)),w}var ru=["Top","Right","Bottom","Left"],Er=(t,e)=>[2*t[0]-e[0],2*t[1]-e[1]],Fi=t=>t.width<=0||t.height<=0||t.width<=1&&t.height<=1,ds;function au(t){if(ds?.of===t)return ds.is;let e;try{e=Intl.getCanonicalLocales(t)[0]}catch{}return ds={of:t,is:e},e}var Ai=4;function Rr(t,e,o){let{origin:a,region:s,pinnedIn:l,skip:d,onStale:m,cacheKey:p=document.documentElement.className,found:x,seen:f}=o,v=a.left,y=a.top,h=[],w=_=>!s||_.right>s.left&&_.left<s.right&&_.bottom>s.top&&_.top<s.bottom,T=au(document.documentElement.lang),L=document.createRange();Tr=void 0;let I=_=>{let U=f?.get(_);if(U)return U.rect;let D=_.getBoundingClientRect();return f?.set(_,{rect:D}),D},A=_=>{let U=f?.get(_);return U?U.style??=getComputedStyle(_):getComputedStyle(_)},j=(_,U,D=!1,K=A(_),$="",oe)=>{if(d?.(_))return;let C=K.display;if(C==="none"||K.visibility==="hidden")return;let J=U*Number(K.opacity);if(J<.01)return;if($==="fixed"||$==="sticky"){h.push({element:_,opacity:U}),x?.pinned.push(_);return}let ae=()=>{let le=[];if(K.contentVisibility==="hidden")return;let Ee=_ instanceof HTMLDetailsElement&&!_.open?_.querySelector(":scope > summary"):void 0;for(let ee of _.childNodes){if(Ee!==void 0&&ee!==Ee)continue;if(!(ee instanceof Element)){ee.nodeType===Node.TEXT_NODE&&/\S/.test(ee.nodeValue??"")&&le.push({node:ee,childStyle:null,position:"",layer:1,z:0});continue}let fe=I(ee),re=Fi(fe)||!w(fe),Ae=fe.width>0||fe.height>0;if(re&&Ae&&!x)continue;let je=A(ee),Re=je.position;re&&Re!=="fixed"&&Re!=="sticky"&&(Ae||je.display!=="contents")||le.push({node:ee,childStyle:je,position:Re,rect:fe,layer:1,z:0})}if(le.length>1){let ee=/flex|grid/.test(C);for(let fe of le)fe.childStyle&&([fe.layer,fe.z]=nu(fe.childStyle,fe.position,ee));le.sort((fe,re)=>fe.layer-re.layer||fe.z-re.z)}for(let{node:ee,childStyle:fe,position:re,rect:Ae}of le)if(fe)j(ee,J,!1,fe,re,Ae);else{t.globalAlpha=J;let je=jl(t,ee,K,v,y,T,w,L),Re=x?.within;Re&&!x.text&&je&&tr(K.color)&&(x.text=je.some(st=>Math.min(st.right,Re.right)-Math.max(st.left,Re.left)>Ai&&Math.min(st.bottom,Re.bottom)-Math.max(st.top,Re.top)>Ai))}};if(C==="contents"){ae();return}let Q=oe??I(_);if(Fi(Q)||!w(Q))return;let Ge=K.backgroundImage;if(x){if(D)x.touched=!0;else if(!x.loose){let le=_.style;x.loose=K.animationName!=="none"||Ge!=="none"&&K.backgroundAttachment.includes("fixed")||!!le&&!!(le.transform||le.translate||le.rotate||le.scale)}}let se={x:Q.left-v,y:Q.top-y,w:Q.width,h:Q.height},Ne=ou(K.clipPath,se);Ne&&(t.save(),t.clip(Ne));try{let le=Jl(K,se);le?Ql(t,se,le,()=>te(_,K,Ge,Q,se,J,ae,C==="inline")):te(_,K,Ge,Q,se,J,ae,C==="inline")}finally{Ne&&hs(t)}},V=_=>{let U=getComputedStyle(document.documentElement);if(U.backgroundImage!=="none"||tr(U.backgroundColor))return _;let D=Math.min(_.x,-v),K=Math.min(_.y,-y);return{x:D,y:K,w:Math.max(_.x+_.w,innerWidth-v)-D,h:Math.max(_.y+_.h,innerHeight-y)-K}},ge=(_,U,D,K,$=D)=>{let oe=_.backgroundColor,C=tr(oe),J=U!=="none",ae=(C||J)&&_.backgroundClip!=="text";if(ae&&C&&(t.beginPath(),t.roundRect($.x,$.y,$.w,$.h,K()),t.fillStyle=oe,t.fill()),ae&&J){let Q={...$};s&&(Q.x=Math.max($.x,s.left-v),Q.y=Math.max($.y,s.top-y),Q.w=Math.min($.x+$.w,s.right-v)-Q.x,Q.h=Math.min($.y+$.h,s.bottom-y)-Q.y);let Ge=_.backgroundAttachment.includes("fixed")?{x:-v,y:-y,w:innerWidth,h:innerHeight}:D;t.save(),t.beginPath(),t.roundRect($.x,$.y,$.w,$.h,K()),t.clip(),Yl(t,_,Ge,Q,m),t.restore()}if(_.borderWidth!=="0px"){let Q=ru.map(re=>({width:parseFloat(_[`border${re}Width`])||0,line:_[`border${re}Style`],color:_[`border${re}Color`]})),[Ge,se,Ne,le]=Q.map(re=>re.width),Ee=Q.every(re=>re.width===Ge&&re.line===Q[0].line&&re.color===Q[0].color),ee=[[D.x,D.y],[D.x+D.w,D.y],[D.x+D.w,D.y+D.h],[D.x,D.y+D.h]],fe=[[D.x+le,D.y+Ge],[D.x+D.w-se,D.y+Ge],[D.x+D.w-se,D.y+D.h-Ne],[D.x+le,D.y+D.h-Ne]];Q.forEach(({width:re,line:Ae,color:je},Re)=>{if(!(!(re>0)||Ae==="none"||!tr(je)||Ee&&Re>0)){if(t.save(),t.beginPath(),Ee)t.roundRect(D.x+re/2,D.y+re/2,D.w-re,D.h-re,Wl(K(),re/2));else{let[st,B,F,ue]=[ee[Re],ee[(Re+1)%4],fe[(Re+1)%4],fe[Re]];Pi(K())&&(t.roundRect(D.x,D.y,D.w,D.h,K()),t.clip(),t.beginPath());for(let[X,ie]of[Er(st,ue),Er(B,F),Er(F,B),Er(ue,st)])t.lineTo(X,ie);t.clip(),t.beginPath();let G=[(st[0]+ue[0])/2,(st[1]+ue[1])/2],we=[(B[0]+F[0])/2,(B[1]+F[1])/2];t.moveTo(...Er(G,we)),t.lineTo(...Er(we,G))}t.lineWidth=re,t.strokeStyle=je,t.setLineDash(Ae==="dashed"?[4,3]:[]),t.stroke(),t.restore()}})}},te=(_,U,D,K,$,oe,C,J)=>{let ae,Q=()=>ae??=wi(U,K.width,K.height),Ge=/blur\(([\d.]+)px\)/.exec(U.backdropFilter);Ge&&Kl(t,$,Q(),Number(Ge[1])),t.globalAlpha=oe;let se=J?_.getClientRects():void 0;if(se&&se.length>1){let le=(U.boxDecorationBreak||U.getPropertyValue("-webkit-box-decoration-break"))==="clone",Ee=U.direction==="rtl",ee=0;for(let re of se)ee+=re.width;let fe=0;for(let re of se){let Ae={x:re.left-v,y:re.top-y,w:re.width,h:re.height};t.save(),t.beginPath(),t.rect(Ae.x,Ae.y,Ae.w,Ae.h),t.clip(),le||(Ae.x-=Ee?ee-fe-re.width:fe,Ae.w=ee),fe+=re.width;let je;ge(U,D,Ae,()=>je??=wi(U,Ae.w,Ae.h)),t.restore()}}else ge(U,D,$,Q,_===document.body?V($):$);if(_ instanceof SVGSVGElement){ql(t,_,U.color,$,m,p);return}if(_ instanceof HTMLCanvasElement){_.settle?.(),_.width&&_.height&&Sr(_)&&t.drawImage(_,$.x,$.y,$.w,$.h);return}if(_ instanceof HTMLImageElement){let le=_.currentSrc||_.src;if(!le)return;let Ee=_.complete&&_.naturalWidth&&Sr(_,le)?_:Bi(le);ps(Ee,m)&&Sr(Ee,le)&&Mi(t,Ee,Ee.naturalWidth,Ee.naturalHeight,$,Q(),U);return}if(_ instanceof HTMLVideoElement){_.readyState>=2&&_.videoWidth&&Sr(_,_.currentSrc)&&Mi(t,_,_.videoWidth,_.videoHeight,$,Q(),U);return}if(!_.firstChild)return;let Ne=_!==e&&U.overflow!=="visible"&&_!==document.body&&_!==document.documentElement;Ne&&(t.save(),t.beginPath(),t.roundRect($.x,$.y,$.w,$.h,Q()),t.clip()),C(),Ne&&hs(t)};j(e,1);for(let _=0;_<h.length;_++){if(l){let U=I(h[_].element);if(!(U.right>l.left&&U.left<l.right&&U.bottom>l.top&&U.top<l.bottom))continue}j(h[_].element,h[_].opacity,!0)}t.globalAlpha=1}function ta(t,e,o,a,s){Rr(t,e,{...s,origin:o,region:{left:o.left-a,top:o.top-a,right:o.left+o.width+a,bottom:o.top+o.height+a}})}var na={frosted:.29,clear:.55,hold:.35,fade:.5},bs={dim:.35,busy:.25,frost:3},zi={text:1.5,light:.5},xs={reading:.03,dim:.06,frost:1},Cr=16,Ii=384,oa=(t,e,o)=>{let a=Math.min(1,Math.max(0,(o-t)/(e-t)));return a*a*(3-2*a)},Hi=t=>oa(.1,.4,t.detail),hn;function Xi(t,e,o,a){hn===void 0&&(hn=document.createElement("canvas").getContext("2d",{willReadFrequently:!0}));let s=Math.max(2,Math.min(Ii,Math.round(e.w/o))),l=Math.max(2,Math.min(Ii,Math.round(e.h/o)));if(!hn)return null;(hn.canvas.width<s||hn.canvas.height<l)&&(hn.canvas.width=Math.max(hn.canvas.width,s),hn.canvas.height=Math.max(hn.canvas.height,l)),hn.fillStyle=a,hn.fillRect(0,0,s,l),hn.drawImage(t,e.x,e.y,e.w,e.h,0,0,s,l);let d;try{d=hn.getImageData(0,0,s,l).data}catch{return null}let m=(T,L)=>{let I=(Math.min(l-1,L)*s+Math.min(s-1,T))*4;return(.2126*d[I]+.7152*d[I+1]+.0722*d[I+2])/255},p=0,x=0,f=0,v=0;for(let T=0;T<Cr;T++)for(let L=0;L<Cr;L++){let I=Math.abs(Math.sin(L*12.9898+T*78.233)*43758.5453)%1,A=Math.abs(Math.sin(L*39.3468+T*11.135)*43758.5453)%1,j=Math.floor((L+I)/Cr*s),V=Math.floor((T+A)/Cr*l),ge=m(j,V);v+=Math.abs((m(j+1,V)+m(j+2,V))/2-ge)+Math.abs((m(j,V+1)+m(j,V+2))/2-ge),p+=ge,x+=ge*ge,f+=ge>=.6?1:0}let y=Cr*Cr,h=Math.min(2,Math.max(1,1/o)),w=p/y;return{luma:w,contrast:Math.min(1,2*Math.sqrt(Math.max(0,x/y-w*w))),bright:f/y,detail:Math.min(1,2*v*h/y)}}var vs=t=>{let e=Hi(t);return{dim:bs.dim*oa(.3,.75,Math.max(t.luma,2*t.bright))+bs.busy*e*oa(.03,.2,t.bright),frost:bs.frost*e}},ys=(t,e)=>e==="light"?t.luma<.6||t.contrast>.32?"dark":"light":t.luma>.7&&t.contrast<.22?"light":"dark";function Wi(t,e){let o=null,a=null,s=e?"dark":"light",l=e?1:0,d=0,m=p=>{if(!o)return!0;if(!t)return Object.keys(p).some(v=>Math.abs(p[v]-o[v])>xs.reading);let[x,f]=[vs(o),vs(p)];return ys(p,s)!==ys(o,s)||Math.abs(f.dim-x.dim)>=xs.dim||Math.abs(f.frost-x.frost)>=xs.frost};return{read:p=>m(p)?(o=p,!0):!1,step:(p,x)=>{if(!o)return!1;let f=!a,v=!1;if(!a||x)a=o;else if(a!==o){let y=1-Math.exp(-Math.min(p,.1)/(t?na.clear:na.frosted)),h={...a};for(let w of Object.keys(h))h[w]+=(o[w]-h[w])*y;v=Object.keys(h).some(w=>Math.abs(h[w]-o[w])>.004),a=v?h:o}if(t){let y=ys(o,s);d=y===s?0:d+p,y!==s&&(f||x||d>=na.hold)&&(s=y,d=0);let h=s==="dark"?1:0;l=f||x?h:l<h?Math.min(h,l+p/na.fade):Math.max(h,l-p/na.fade),v||=l!==h||d>0}return v},tone:()=>t&&o?s:null,apply:(p,x=null)=>{if(!a)return;let f=Hi(a);if(t){let h=vs(a);p.frost=Math.max(p.frost??0,Math.round(h.frost/1.5)*1.5);let w=x?x==="light"?1:0:l;p.dim=h.dim*w*w*(3-2*w);return}let v=Math.round(f*12)/64;p.lift=p.lift*(1-v)+((x?x==="light":e)?0:v),p.gain*=1-v,p.curve*=1-v,p.saturation*=1-v;let y=a.luma*(1-f)*(1-oa(.1,.4,a.contrast));p.shadow={...p.shadow,alpha:Math.min(1,p.shadow.alpha*(1+zi.text*f)*(1-zi.light*oa(.6,.95,y)))}}}}var su=Symbol.for("pv"),iu=0;function Gn(t,e,o,a,s,l){e||(e={});var d,m,p=e;if("ref"in p&&typeof t!="function")for(m in p={},e)m=="ref"?d=e[m]:p[m]=e[m];var x={type:t,props:p,key:o,ref:d,__k:null,__:null,__b:0,__e:null,__c:null,constructor:su,__v:--iu,__i:-1,__u:0};return(s||l)&&(x.__source=s,x.__self=l),be.vnode&&be.vnode(x),x}var lu=ka(null);function _s(t,e="liquid"){let o=us(lu);return t??o??e}var fo={frost:10,light:{gamma:1.4,lift:128/255,gain:.55,curve:.06,saturation:1.2,shine:.198,sheen:.099,hairline:.38,hairlineCap:.3},dark:{gamma:.8,lift:30/255,gain:.83,curve:.405,saturation:1.3,shine:.275,sheen:.0825,hairline:.46,hairlineCap:0},shadow:{control:{y:7,sigma:2.2,alpha:.012},panel:{y:8,sigma:12,alpha:.06},floating:{y:8,sigma:24,alpha:.12},floatingDark:{y:8,sigma:24,alpha:.18}}},ra={bezel:.36,pull:1.3,split:.22,light:{shine:.165,sheen:.099,hairline:.34,hairlineCap:.3},dark:{shine:.22,sheen:.0825,hairline:.34,hairlineCap:0}};function Ms(t,e){if(e<.45)return null;let o=.2126*t[0]+.7152*t[1]+.0722*t[2];return o<.52?"light":o>.78?"dark":null}function $i(t,e=1){let{shine:o,sheen:a,hairline:s,hairlineCap:l}=t?fo.dark:fo.light;return{shine:o,sheen:a,hairline:s,hairlineCap:l,body:e}}var ws={follow:1,shine:1.5,dark:{gain:.62,curve:.34}};function aa(t,e,o,a,s=!1,l=.5){let d=a?fo.dark:fo.light,m=Math.max(1,Math.min(e,o)),p=W((m-64)/96),{control:x,panel:f,floating:v,floatingDark:y}=fo.shadow,h=t==="hybrid",w=t==="clear",T=t==="frosted"?W(l)-.5:0,L=1-(a?.3:.5)*T;return{...T?{...d,lift:a?d.lift:W(d.lift*(1+.5*T)),gain:d.gain*L,curve:d.curve*L,saturation:d.saturation*(1-.4*T)}:d,...T?{frost:fo.frost*(1+.8*T)}:void 0,...w?{frost:0,lift:0,gain:1,curve:0,saturation:1,split:ra.split}:void 0,...h&&a?ws.dark:void 0,shine:d.shine*(h?ws.shine:1),...w?a?ra.dark:ra.light:void 0,dark:a,follow:h&&!a?ws.follow:void 0,...h&&a?{kitLight:.6,hairline:0}:void 0,bezel:Math.min(20,m*(w?ra.bezel:.25)),pull:Math.min(w?ra.pull:1,120/m),shadow:s?a?y:v:{y:Xe(x.y,f.y,p),sigma:Xe(x.sigma,f.sigma,p),alpha:Xe(x.alpha,f.alpha,p)}}}var qi=1.08,uu=1.04,Vi=.08,cu=6,fu=.25,Yi=new WeakMap;var Ts=new WeakMap,Da=(t,e,o,a)=>Ts.get(t)?.(e,o,a),sa={tint:.85,blur:3,in:14,out:7,after:500},du=200,ji=.16,Ki=.15,Pa={x:24,y:20},ia={amount:.5,in:30,out:5,even:4,back:12},Ba={after:120,apart:50},Ji=0,Zi=0;function hu(t,e){let o=()=>{let a=Math.max(Ji,Zi+Ba.after)-performance.now();if(a>0)return t(window.setTimeout(o,a));Ji=performance.now()+Ba.apart,t(0),e()};t(window.setTimeout(o,Ba.after))}var Es=24,Ss=128,mu=`
${ai}
/* Layered, so a utility class on the host (absolute, fixed) still wins over relative. */
@layer components{:where([data-glass-host]){position:relative;isolation:isolate}}
/* Unlayered on purpose: once the glass draws, it must beat the host's own fill utilities. */
/* No grey flash on a tap: the glass answers the press itself. */
[data-glass-host],[data-glass-anchor]{-webkit-tap-highlight-color:transparent}
[data-glass-host][data-glass-ready]{background:transparent!important;border-color:transparent!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
/* Focus as an outline: the reset above clears box-shadow, focus rings included, and forced colors draws no shadows. Unlayered, so it beats a host's outline-none. */
[data-glass-host]:focus-visible{outline:2px solid #3291FF;outline-offset:2px}
@keyframes glass-marquee{to{transform:translateX(-50%)}}
[data-glass-marquee]{animation:glass-marquee var(--glass-marquee-duration,5s) linear infinite}
/* Swapped labels and icons rise from a soft blur; a check draws itself in. */
@keyframes glass-in{from{opacity:0;filter:blur(3px);transform:translateY(4px)}}
[data-glass-in]{animation:glass-in var(--glass-swap-time,.38s) var(--glass-swap-ease,cubic-bezier(.2,.8,.2,1)) both}
/* What a button says changes letter by letter, each letter out of a blur and the dark (GlassSwap). */
@keyframes glass-letter{from{opacity:0;filter:blur(10px) brightness(0)}}
[data-glass-letter]{animation:glass-letter var(--glass-letter-time,.4s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-c,0) * .01s)}
@keyframes glass-draw{from{stroke-dashoffset:25}}
[data-glass-draw]{stroke-dasharray:25;animation:glass-draw .42s cubic-bezier(.65,0,.35,1) .12s both}
@keyframes glass-spin{to{transform:rotate(1turn)}}
[data-glass-spin]{animation:glass-spin .8s linear infinite}
[data-glass-ready] [data-glass-fallback]{visibility:hidden}
/* A hidden fallback stops moving too. Its marquee ran on unseen, on the main thread, and made the browser work out the page's layers again on every frame of anything else on the page. */
[data-glass-ready] [data-glass-fallback] [data-glass-marquee]{animation:none}
/* Reduced motion keeps what is not movement: a swap fades, a spinner breathes instead of turning. */
@keyframes glass-fade{from{opacity:0}}
@keyframes glass-breathe{50%{opacity:.35}}
@media (prefers-reduced-motion:reduce){[data-glass-marquee],[data-glass-draw]{animation:none}[data-glass-in],[data-glass-letter]{animation:glass-fade .15s ease-out both}[data-glass-spin]{animation:glass-breathe 1.6s ease-in-out infinite}}
`;function Qi(){return Gn("style",{href:"liquid-glass",precedence:"default",children:mu})}function el({material:t="clear",droplet:e="none",tint:o,blur:a,backdrop:s,live:l=!1,slack:d=0,except:m,trigger:p,disabled:x=!1,swell:f=!0,flash:v=0,pulse:y,pulseHold:h,pull:w=!0,restHeight:T,optics:L,surface:I,darkSurface:A,look:j,floating:V=!1}){let ge=_s(I==="clear"?void 0:I),te=I==="clear"?I:ge,_=t==="clear"&&te!=="liquid"?te:null,U=_&&(A??_),D=_==="frosted"||_==="clear"?j:void 0,K=D?.amount??.5,$=D?.color??"",oe=!!D?.adaptive,C=!!D,J=o??.6,ae=a??0,Q=!_&&o===void 0&&a===void 0&&L?.dark?.tint===void 0,Ge=Sn(null),se=Sn(e);se.current=e;let Ne=Math.max(0,typeof d=="number"?d:d.x??0),le=Math.max(0,typeof d=="number"?d:d.y??0),Ee=typeof d=="object"&&!!d.fixedWidth,ee=Sn({tint:J,blur:ae,covers:Q,optics:L,restHeight:T,surfaced:_,surfacedDark:U,floating:V,amount:K,dye:$,adaptive:oe,squircle:C});ee.current={tint:J,blur:ae,covers:Q,optics:L,restHeight:T,surfaced:_,surfacedDark:U,floating:V,amount:K,dye:$,adaptive:oe,squircle:C};let fe=Sn(null);er(()=>fe.current?.(),[e,J,ae,Q,L,T,_,U,V,K,$,oe,C]);let re=Sn(null),Ae=Sn(h);Ae.current=h;let je=Sn(null),Re=Sn(e);er(()=>{let B=Re.current;Re.current=e,B!==e&&B!=="none"&&e!=="none"&&je.current?.()},[e]);let st=Sn(y);return er(()=>{Object.is(st.current,y)||(st.current=y,re.current?.())},[y]),er(()=>{let B=Ge.current,F=B?.parentElement,ue=B?.getContext("2d"),G=x?null:Qo();if(!B||!F||!ue||!G)return;let we=t==="clear",X=0,ie=0,kt=!1,dt=null,He=null,Pt=[1,1,1],it=[[1,1,1],[1,1,1]],nt=null,Wt=1,Bt=null,Rt=!1,mn,ht=1,Fr=!1,$t=!1,Un=!1,Yn=!1,ho=!1,k={canvas:document.createElement("canvas"),ctx:null,key:"",at:0,stale:!0,fill:"",notes:[],taken:0,others:0,changes:0,size:"",lx:0,ly:0,sx:0,sy:0,pinned:[],painted:[],pins:[],rigid:!1,ex:0,ey:0,a:1,d:1,e:0,f:0,box:{left:0,top:0,right:0,bottom:0},read:"",scrolled:!1,timer:0,near:void 0},zn={x:0,v:0},nn={x:0,v:0},pn={x:0,v:0},mo={x:1,v:0},Ct={x:0,v:0},ve=[],jn=[],ar=(O,Se,ye,Ue)=>{let We=`${Se.toFixed(1)}|${ye.toFixed(3)}|${Ue.toFixed(3)}`;if(jn[O]===We)return;jn[O]=We;let ze=ve[O].el.style;ze.setProperty("--glass-drop-x",`${Se.toFixed(1)}px`),ze.setProperty("--glass-drop-size",ye.toFixed(3)),ze.setProperty("--glass-drop-out",Ue.toFixed(3))},sr=0,po=0,Tn=0,Lo=0,ir=[],Fo=0,go=0,gn=0,bo=!1,Ar=()=>{bo=!1,Yn?(nn.v+=Pa.x,pn.v+=Pa.y):gn=ji},bn=0,on=0,Pr="",la="",Br="",Kn=0,Dr=O=>{Pr!==O&&(Pr=O,O?F.style.setProperty("--glass-bend",O):F.style.removeProperty("--glass-bend"))},lr=()=>1+2*cu/Math.max(X,1),Dt=0,rn=null,Jn=0,ur=O=>{O||rn===null?(clearTimeout(Jn),Jn=0,rn===null&&(Dt=O?1:0),rn!==(O?1:0)&&(O||rn!==null)&&(he.dirty=!0),rn=O?1:0,O&&G.wake()):rn&&!Jn&&(Jn=window.setTimeout(()=>{Jn=0,rn=0,G.wake()},sa.after))},xn=null,lt="",Zn=0,Ao=0,Qn=null,Gr="",cr=!1,ua=O=>{clearTimeout(Ao);let Se=performance.now(),ye=Zn+du-Se;if(ye>0){Ao=window.setTimeout(()=>ua(O),ye);return}Zn=Se;let Ue=`${k.changes}|${O.x}|${O.y}|${X}|${ie}|${O.a}|${O.d}|${k.fill}`;xn&&Ue!==Gr&&(Gr=Ue,Qn=Xi(k.canvas,{x:O.x,y:O.y,w:X*O.a,h:ie*O.d},O.a,k.fill)),!(!Qn||!xn?.read(Qn))&&(cr=!0,he.dirty=!0,G.wake())},Po=()=>{let O=mn&&Ms(mn.color,mn.alpha),Se=O?O==="light"?"dark":"light":xn?.tone()??(Rt?"dark":"light");F.dataset.glassTone!==Se&&(F.dataset.glassTone=Se)},he={canvas:B,ctx:ue,dirty:!0,visible:!1,button:f,flash:v,pull:w&&f,grow:1,step:(O,Se)=>{let ye=rn??0,Ue=Dt!==ye;Ue&&(Dt+=(ye-Dt)*Math.min(1,O*(ye?sa.in:sa.out)),(Se||Math.abs(ye-Dt)<.004)&&(Dt=ye,he.dirty=!0));let We=!!xn?.step(O,Se);if(xn&&(We||cr)&&(Po(),he.dirty=!0),cr=We,Se){zn.x=nn.x=pn.x=zn.v=nn.v=pn.v=0,Ct.x=kt&&se.current==="apart"?1:0,Ct.v=0;for(let jt of ir)jt.x=Ct.x,jt.v=0;return Fo=Ct.x?0:1,on=Yn?1:0,go=gn=bn=0,bo=!1,Dr(""),mo.x=1,he.grow=1,ht!==1&&(he.dirty=!0),ht=1,!1}let ze=go>0;go=Math.max(0,go-O);let ut=gn>0;gn=Math.max(0,gn-O);let wt=Yn||ze||ut?1:0,qt=Un||f&&he.held===!0||ze,Hn=qt?Math.min(qi,lr()):wt?Math.min(uu,lr()):1,Vt=Xt(zn,qt?1:0,En.press,O),an=Xt(nn,wt,En.hoverX,O),Yt=Xt(pn,wt,En.hoverY,O),hr=Xt(mo,Hn,En.press,O),yn=se.current==="apart"&&he.visible&&!Un,mr=ve.length>0,Nt=kt?Xt(Ct,yn?1:0,mr?yn?En.budBody:En.budIn:yn?En.dropletOut:En.dropletIn,O):!1;Lo=mr&&yn?Lo+O:0;for(let jt=0;jt<ve.length;jt++){let Be=yn&&Lo>=Dn.wait+(jt?Dn.lead+(jt-1)*Dn.stagger:0);(Xt(ir[jt]??={x:0,v:0},Be?1:0,Be?En.budOut:En.budIn,O)||yn&&!Be)&&(Nt=!0)}Fo=W(Fo+(yn?-1:1)*O*12),bo&&(yn||Ct.x<Ki)&&Ar(),bn=W(bn+((ze?1:0)-bn)*Math.min(1,O*(ze?ia.in:ia.out))),!ze&&bn<.004&&(bn=0),on=W(on+(wt-on)*Math.min(1,O*(wt>on?ia.even:ia.back)));let sn=bn*ia.amount*2*Vi;Dr(bn?`${(1+sn*(nn.x-on)*ie/Math.max(X,1)).toFixed(4)} ${(1+sn*(pn.x-on)).toFixed(4)}`:""),he.grow=mo.x;let eo=1-ht>.004;return ht=eo?ht+(1-ht)*Math.min(1,O*14):1,Vt||an||Yt||hr||Nt||ze||ut||bo||bn>0||eo||Ue||We||we&&l&&he.visible},lens:O=>{if(O){X=F.offsetWidth,ie=F.offsetHeight;let Ce=getComputedStyle(F),Zt=de=>de.endsWith("%")?Math.min(X,ie)*parseFloat(de)/100:parseFloat(de)||0,Qe=Zt(Ce.borderTopLeftRadius);dt=Qe>=Math.min(X,ie)/2-.5?null:Qe;let ln=[Qe,Zt(Ce.borderTopRightRadius),Zt(Ce.borderBottomRightRadius),Zt(Ce.borderBottomLeftRadius)];He=dt!==null&&ln.some(de=>Math.abs(de-Qe)>.01)?ln:null;let un=kt,cn=se.current==="none"?[]:[...F.children].filter(de=>de.hasAttribute("data-glass-drop"));kt=cn.length>0;let kn=cn.length===1?cn[0].dataset.glassDrop:"",Qt=kn==="above"||kn==="beside";ve=cn.length>1||Qt?cn.map(de=>({x:de.offsetLeft+F.clientLeft+de.offsetWidth/2-X/2,y:de.offsetTop+F.clientTop+de.offsetHeight/2-ie/2,r:de.offsetWidth/2,el:de})).sort((de,Rn)=>de.x-Rn.x).slice(0,4):[],jn.length=0,sr=ve.length>1?Math.max(0,X/2-(ve[0].x-ve[0].r-Math.max(0,ve[1].x-ve[1].r-ve[0].x-ve[0].r))):0,po=kn==="above"?Math.max(0,-ie/2-(ve[0].y-ve[0].r)):0,Tn=kn!=="beside"?0:ve[0].x<0?-Math.max(0,-X/2-(ve[0].x-ve[0].r)):Math.max(0,ve[0].x+ve[0].r-X/2),kt!==un&&G.wake();let rt=G.resolveColor(wr(F.parentElement));if(Pt=[rt[0],rt[1],rt[2]],we){let de=ee.current.optics,Rn=.2126*Pt[0]+.7152*Pt[1]+.0722*Pt[2],xt=de?.tintColor||getComputedStyle(F).getPropertyValue("--glass-tint").trim()||(Rn>.5?"":de?.dark?.tintColor??""),Me=xt?G.resolveColor(xt):null,_t=Me?[Me[0],Me[1],Me[2]]:Rn>.5?[1,1,1]:[0,0,0];Rt=(.2126*_t[0]+.7152*_t[1]+.0722*_t[2]>.5?"light":"dark")==="dark";let{dye:no,adaptive:wn,surfaced:Ft}=ee.current,Te=no?G.resolveColor(no):null;mn=Te?{color:[Te[0],Te[1],Te[2]],alpha:Te[3]}:void 0;let _n=wn?`${Ft}:${Rt}`:"";_n!==lt&&(lt=_n,xn=_n?Wi(Ft==="clear",Rt):null,_n&&(k.stale=!0),Zn=0),Po(),it=[_t,_t];let ct=Rt?{...de,...de?.dark}:de,Mt=ct?.borderColor&&(ct.borderAlpha??0)>0?G.resolveColor(ct.borderColor):null;nt=Mt?[[Mt[0],Mt[1],Mt[2]],[Mt[0],Mt[1],Mt[2]]]:null,Wt=Mt?W((ct?.borderAlpha??0)*Mt[3]):1;let Ut=(ct?.outlineAlpha??0)>0?G.resolveColor(ct?.outlineColor||"#000000"):null;Bt=Ut?{color:[Ut[0],Ut[1],Ut[2]],alpha:W((ct?.outlineAlpha??0)*Ut[3])}:null,ht=1,$t=!0}else{let de="glassReady"in F.dataset,Rn=F.style.transition;F.style.transition="none",de&&delete F.dataset.glassReady;let xt=getComputedStyle(F),Me=G.resolveColor(xt.backgroundColor),_t=xt.borderTopStyle==="solid"&&parseFloat(xt.borderTopWidth)||0,Ot=G.resolveColor(xt.borderTopColor),no=xt.backgroundImage!=="none"||xt.borderTopStyle!=="solid"&&xt.borderTopStyle!=="none";de&&(F.dataset.glassReady="",getComputedStyle(F).backgroundColor),F.style.transition=Rn;let wn=Zo(Pt,[Me[0],Me[1],Me[2]],Me[3]),Ft=_t>0&&Ot[3]>.02?Zo(wn,[Ot[0],Ot[1],Ot[2]],Ot[3]):null;Fr=no||Me[3]<.02&&!Ft;let Te=$t?Zo(it[0],it[1],ht):wn,_n=$t&&nt?Zo(nt[0],nt[1],ht):Ft??wn,ct=$t&&(Te.some((Mt,Ut)=>Math.abs(Mt-wn[Ut])>.004)||!!nt!=!!Ft);it=[Te,wn],nt=Ft?[_n,Ft]:null,ht=ct?0:1,$t=!0,ct&&G.wake()}}if(X<2||ie<2)return null;if(Fr)return ho&&(ho=!1,delete F.dataset.glassReady),null;let Se=W(zn.x,-.12,1.15),ye=Math.max(.5,mo.x),Ue=Xe(1,Math.min(qi,lr()),Se)/ye,We=ie*Vi/ye,ze=ve.length>0,ut=kt?W(Ct.x,0,ze?1.2:1.06):0,wt=ze?sr*ut:ie*(1+fu)*ut,qt=po*(1-ut),Hn=Math.abs(Tn)*(1-ut),Vt=Math.sign(Tn),an=Math.max(1,ee.current.restHeight??ie),Yt=ie/2*Ue+We*pn.x,hr=(X/2-ie/2)*Ue+We*Xe(nn.x-pn.x,nn.x*.5,Bn(0,.15,ut)),yn=ze?Math.ceil((ve[ve.length-1].x-(X/2-sr))*Dn.overshoot)+2:0,mr=Math.max(X/2*Ue+We*nn.x,!ze&&ut>.001?hr+Yt:0),Nt=he.pulled?.sx??1,sn=he.pulled?.sy??1,eo=Kn>0?Kn:Nt===1&&sn===1?0:Math.max(X,ie)<=Oe.smallUntil?Oe.smallStretchMax:Oe.stretchMax,jt=f?Math.ceil(rs(ie)/4)+3:0,Be=ee.current.optics,pr=(Be?.shadow??1)>0,xo=(f?34:34*.6)*Math.max(.05,Be?.shadowSoftness??1)*1.5,Ha=((f?22:22*.5)*Math.max(0,Be?.shadowOffset??1)*1.6+xo)/_r,vo=pr&&(Be?.shadowSoftness??1)>1?Math.ceil(an*xo/_r)+8:0,Nr=Be?.bendMode!=="bezel"?0:Be.bendDepth===void 0?Math.min(.3*Math.min(X,ie),36):W(Be.bendDepth)*Math.min(X,ie)/2,_e=Nr>0?{depth:Nr,bend:(Be?.refraction??2)*.5*Nr,zoom:Be?.zoom,split:.2*Math.max(0,Be?.dispersion??.6),shine:Be?.rimShine}:void 0,De=_e&&_e.bend<0?Math.ceil(-_e.bend)+2:0,Lt=Rt?ee.current.surfacedDark:ee.current.surfaced,Je=Lt&&Lt!=="liquid"?aa(Lt,X,an,Rt,ee.current.floating,ee.current.amount):void 0;Je&&ee.current.squircle&&(Je.squircle=!0,Je.tint=mn,xn?.apply(Je,mn&&Ms(mn.color,mn.alpha)));let ot=Je?Math.ceil(2.5*Math.max(fo.frost,Je.frost??0,Je.shadow.sigma))+2:0,Or=!Je&&Be?.frame?$i(Rt):void 0,Ur=Or?Ee?14:26:0,da=Ce=>Math.max(8,ot,Ur,Math.ceil(mr*(1+Ce)-X/2+2),jt,yn,vo,De,Tn?Math.ceil(Math.abs(Tn))+10:0),ha=Ce=>Math.max(10,ot,Ur,Math.ceil(Yt*(1+Ce)-ie/2+2),jt,Math.ceil(vo/3),De,po?Math.ceil(po)+10:0),Ze=da(eo),Do=ha(eo),gt=Math.max(Je?ot+Je.shadow.y:pr?Math.round(an*Math.max(.8,Ha+.08)+4)+(vo?8:0):Do,De),bt=Do+(Ne>0||le>0?(Es-(Math.ceil(ie)+Do+gt)%Es)%Es:0),Go=eo?{x:Ze-da(0),top:Do-ha(0)}:void 0,zr=Ne>0&&!Ee?(Ss-(Math.ceil(X)+2*Ze)%Ss)%Ss:0,Ir=`${Ze+X/2}px ${bt+ie/2}px`,Kt=Nt===1&&sn===1?"":`${(1/Nt).toFixed(6)} ${(1/sn).toFixed(6)}`;(Kt!==la||Kt&&Ir!==Br)&&(B.style.transformOrigin=Br=Ir,B.style.scale=la=Kt);let yo=F.getBoundingClientRect(),wo=W(zn.x),Hr=an/_r,Xr=Xe(_r*.42,62,wo),gr=dt===null?999:dt*(Yt/(ie/2)),ma=He?He.map(Ce=>Ce*(Yt/(ie/2))):void 0,{optics:pe,covers:br}=ee.current,xr=br||Je?.kitLight!==void 0?Dt:0,to=xr?Xe(ee.current.tint,Math.max(ee.current.tint,sa.tint),xr):ee.current.tint,Wr=xr?Xe(ee.current.blur,Math.max(ee.current.blur,sa.blur),xr):ee.current.blur,pa=W(Rt?pe?.dark?.tint??to:to);Je?.kitLight!==void 0&&(Je.kitLight=pa);let $r=Math.max(W(pe?.light??1,0,3),1e-4),qr=ie*.34*sn*Bn(0,.15,ut)*(1-Bn(.8,1,ut)),Jt=Math.hypot(Yt*sn,wt*Ue*Nt/2)-Yt*sn,Vr=ze?ve.flatMap((Ce,Zt)=>{let Qe=Math.min(ir[Zt]?.x??0,1+Dn.overshoot),ln=Xe(Dn.seed,1,Bn(0,Math.min(1,Dn.grown+Zt*Dn.grownStep),Qe)),un=Xe(Xe(ve[0].x,Ce.x,W(Dn.from)),Ce.x,Qe);if(ar(Zt,un-Ce.x,ln,W(Qe)),Qe<=.001)return[];let cn=an*Dn.softness*Bn(0,.15,Qe)*(1-Bn(.8,1,Qe));return[{x:un,y:Ce.y+qt/2,r:Ce.r*ln,k:cn*(1-.6*Fo)}]}):void 0,No=O?new Map:void 0;return{left:-Ze-F.clientLeft,top:-bt-F.clientTop,width:X+2*Ze+zr,height:ie+bt+gt,room:Go,unit:Hr,cx:Ze+X/2,cy:bt+ie/2-qt/2,hx:((X/2-wt/2)*Ue+We*nn.x)*Nt+Hn/2,hy:Yt*sn+qt/2,radius:gr,corners:ma,bodyX:-wt/2*Ue*Nt+Vt*Hn/2,droplets:Vr,droplet:!ze&&ut>.001?{x:hr*Nt,r:Yt*sn,k:Xe(qr,Math.min(qr,4*Jt),Fo)}:void 0,bevel:(dt===null?Xr:Math.min(Xr,gr/Hr*1.2))*Math.max(.05,pe?.bevel??1),band:dt===null||kt?void 0:Xr*.35*Math.max(.05,pe?.bendDepth??1),face:Je,frame:Or,shadow:.12*Xe(.55,1,wo)*Math.max(0,pe?.shadow??1)/$r,shadowSoftness:34*Xe(.6,1,wo)*Math.max(.05,pe?.shadowSoftness??1),shadowOffset:22*Xe(.5,1,wo)*Math.max(0,pe?.shadowOffset??1),shadowFlush:pe?.shadowFlush,strength:$r,tune:pe&&{rim:pe.rim,rimWidth:pe.rimWidth,fresnel:pe.fresnel,inner:pe.inner,reflection:pe.reflection,caustic:pe.caustic,mirror:pe.mirror,bendCurve:pe.bendCurve,bendDepth:pe.bendDepth,saturation:pe.saturation,frostEdge:pe.frostEdge},color:Zo(it[0],it[1],ht),border:nt?Zo(nt[0],nt[1],ht):void 0,borderAlpha:we?Wt:void 0,borderWidth:we?pe?.borderWidth:void 0,outline:we&&Bt?{...Bt,width:Math.max(0,pe?.outlineWidth??1)}:void 0,surface:Pt,edgeClear:.2,cursorLight:pe?.cursorLight??!0,pointerLight:pe?.pointerLight??!0,reflection:we?{height:an,live:l,paint:(Ce,Zt)=>{let Qe=F.getBoundingClientRect(),ln={left:Qe.left+(Qe.width-X)/2-Ze,top:Qe.top+(Qe.height-ie)/2-bt,width:X+2*Ze+zr,height:ie+bt+gt};ta(Ce,(s?F.closest(s):null)??document.body,ln,Zt,{skip:un=>un===F||un.hasAttribute("data-glass-skip")||!!m&&un.matches(m),onStale:Gt,seen:No})}}:void 0,refraction:we?{front:!1,paint:(Ce,Zt,Qe)=>{Ce.translate(Ze,bt);let ln=Qr(Pt),un=ln!==k.fill;k.fill=ln;let cn=(s?F.closest(s):null)??document.body,kn=F.getBoundingClientRect(),Qt=kn.left+(kn.width-X)/2,rt=kn.top+(kn.height-ie)/2,de=Ce.canvas,Rn=`${de.width}:${de.height}:${Math.round(Qt*2)}:${Math.round(rt*2)}:${Math.round(scrollX)}:${Math.round(scrollY)}`,xt=performance.now();k.ctx||(k.ctx=k.canvas.getContext("2d"));let Me={left:Qt-Ze,top:rt-bt,right:Qt+X+Ze,bottom:rt+ie+gt},_t=Qt-k.lx+scrollX-k.sx,Ot=rt-k.ly+scrollY-k.sy,no=k.pinned.filter(Fe=>{let zt=Fe.getBoundingClientRect();return zt.width>0&&zt.height>0&&zt.right>Me.left&&zt.left<Me.right&&zt.bottom>Me.top&&zt.top<Me.bottom}),wn=scrollX===k.sx&&scrollY===k.sy?no.every(Fe=>k.painted.includes(Fe)):k.rigid&&!no.length&&!k.pins.some(Fe=>Fe.right>_t-Ze&&Fe.left<_t+X+Ze&&Fe.bottom>Ot-bt&&Fe.top<Ot+ie+gt),Ft=!l&&wn&&k.size===`${de.width}:${de.height}`&&Math.abs(_t)<.05&&Math.abs(Ot)<.05,Te=Ce.getTransform(),_n=Rn!==k.key,ct=!l&&k.ex+k.ey>0&&wn&&Te.a===k.a&&Te.d===k.d&&_t-Ze>k.box.left-.05&&Ot-bt>k.box.top-.05&&_t+X+Ze<k.box.right+.05&&Ot+ie+gt<k.box.bottom+.05,Mt=k.scrolled;k.scrolled=!1,k.near!==he.near&&(k.near=he.near,k.stale=!0);let Ut=xt-k.at>(l?12:120),Oo=Ft&&Mt,_o=!1,Uo=!!k.ctx&&(k.stale||(ct?un:_n&&!Ft||Ut&&!Oo));if(clearTimeout(k.timer),k.timer=0,k.ctx&&Uo){k.stale=!1,k.key=Rn,k.at=xt,k.size=`${de.width}:${de.height}`,k.lx=Qt,k.ly=rt,k.sx=scrollX,k.sy=scrollY;let Fe=l?0:Ne,zt=l?0:le,Mo=Math.round(Fe*Te.a),Eo=Math.round(zt*Te.d);k.ex=Mo,k.ey=Eo,k.a=Te.a,k.d=Te.d,k.e=Te.e,k.f=Te.f,k.box={left:-Ze-Fe,top:-bt-zt,right:X+Ze+Fe,bottom:ie+gt+zt};let ba={left:Me.left-Fe,top:Me.top-zt,right:Me.right+Fe,bottom:Me.bottom+zt};(k.canvas.width!==de.width+2*Mo||k.canvas.height!==de.height+2*Eo)&&(k.canvas.width=de.width+2*Mo,k.canvas.height=de.height+2*Eo);let Ho=k.others<4||k.taken%24<2;k.taken++,Ho||(k.notes.length=0);let Xo=Ho?Oi(k.ctx,k.notes):k.ctx;Xo.setTransform(1,0,0,1,0,0),Xo.clearRect(0,0,k.canvas.width,k.canvas.height),Xo.setTransform(Te.a,Te.b,Te.c,Te.d,Te.e+Mo,Te.f+Eo);let oo={pinned:[],touched:!1,loose:!1,text:!1,within:{left:Qt,top:rt,right:Qt+X,bottom:rt+ie}};Rr(Xo,cn,{origin:{left:Qt,top:rt},region:ba,pinnedIn:Me,skip:Xn=>Xn===F||Xn.hasAttribute("data-glass-skip")||!!he.near?.includes(Xn)||!!m&&Xn.matches(m),onStale:()=>{k.stale=!0,he.dirty=!0,G.wake()},found:oo,seen:No}),_o=Ho&&Ui(),Ho&&(k.others=_o?0:k.others+1),_o||k.changes++,(ee.current.covers||ee.current.surfaced==="hybrid")&&ur(oo.text),xn&&ua({x:Te.e+Mo,y:Te.f+Eo,a:Te.a,d:Te.d}),k.pinned=oo.pinned,k.rigid=!oo.loose,k.painted=[],k.pins=[];for(let Xn of oo.touched?oo.pinned:[]){let n=Xn.getBoundingClientRect();n.width>0&&n.height>0&&n.right>Me.left&&n.left<Me.right&&n.bottom>Me.top&&n.top<Me.bottom&&(k.painted.push(Xn),k.pins.push({left:n.left-Qt,top:n.top-rt,right:n.right-Qt,bottom:n.bottom-rt}))}}let fn=ct&&!Uo,zo=fn?-Math.round(k.ex+k.a*_t+k.e-Te.e):-k.ex,ga=fn?-Math.round(k.ey+k.d*Ot+k.f-Te.f):-k.ey,Le=`${de.width}:${de.height}:${zo}:${ga}`,Io=Le!==k.read;k.read=Le;let Yr=un||Io||Uo&&!_o;return(Yr||!Qe)&&(Ce.fillStyle=ln,Ce.fillRect(-Ze,-bt,X+2*Ze+zr,ie+bt+gt),Ce.save(),Ce.setTransform(1,0,0,1,0,0),Ce.drawImage(k.canvas,zo,ga),Ce.restore()),(fn?!Ft||!Mt&&xt-k.at>Ba.after:Oo&&Ut&&!Uo)&&hu(Fe=>k.timer=Fe,()=>{k.stale=!0,he.repaint=!0,G.wake()}),fn&&Io&&(Zi=xt),Yr||_o&&"same"},refract:Xe(44,37,wo)*Math.max(0,pe?.refraction??1),magnify:Math.max(0,pe?.magnify??0),dispersion:Math.max(0,pe?.dispersion??.12),blurCenter:Math.max(0,pe?.clearBlur??.35),blurEdge:Math.max(0,pe?.clearBlurEdge??2.2),frost:Je?0:pa,blur:Je?Je.frost??fo.frost:Wr,blurMix:pe?.frostMix,radial:pe?.bendMode==="radial"?.065*Math.max(0,pe?.refraction??1):void 0,bezel:_e}:void 0,screenX:yo.left+yo.width/2,screenY:yo.top+yo.height/2,scale:yo.width/Math.max(X*Nt,.001)}},drawn:()=>{ho||(ho=!0,F.dataset.glassReady="")},lost:()=>{delete F.dataset.glassReady,ho||delete F.dataset.glassTone,he.grow=1}},fr=()=>F.matches(":disabled, [aria-disabled='true']"),Gt=()=>{he.dirty=!0,G.wake()};fe.current=Gt,je.current=()=>{!f||F.matches(":disabled")||(kt&&se.current==="merged"&&Ct.x>=Ki?bo=!0:Ar(),Gt())},re.current=()=>{!f||F.matches(":disabled")||(Yn&&(nn.v+=Pa.x,pn.v+=Pa.y),go=Math.max(0,Ae.current??ji),G.light(he),Gt())},Yi.set(F,()=>{G.light(he),Gt()}),Ts.set(F,(O,Se,ye)=>{Kn!==ye&&(he.dirty=!0),Kn=ye,he.pulled={x:0,y:0,sx:O,sy:Se},he.repaint=!0,G.wake()});let Ia=()=>{Yi.delete(F),Ts.delete(F)},ca=()=>{!f||fr()||(Un=!0,G.wake())},dr=()=>{Un=!1,G.wake()},yt=O=>{!f||O.pointerType!=="mouse"||fr()||(Yn=!0,Gt())},vn=()=>{Un=!1,Yn=!1,Gt()},mt=(p?F.closest(p):null)??F;mt!==F&&(he.pressArea=mt),mt.addEventListener("pointerdown",ca),mt.addEventListener("pointerup",dr),mt.addEventListener("pointercancel",dr),mt.addEventListener("pointerenter",yt),mt.addEventListener("pointerleave",vn);let R=new IntersectionObserver(([O])=>{he.visible=O.isIntersecting;let{width:Se,height:ye}=O.boundingClientRect;we&&he.parts&&!he.parts.includes("pass")&&Se*ye*Math.min(window.devicePixelRatio||1,2)**2>=12e4&&G.prepare(he.parts=[...he.parts,"pass"]),Gt()});R.observe(F);let fa=new ResizeObserver(Gt);fa.observe(F),F.addEventListener("glass-measure",Gt);let Bo=new MutationObserver(Gt);Bo.observe(F,{childList:!0,attributes:!0,attributeFilter:["class","disabled","aria-pressed","aria-checked","aria-selected","aria-expanded","data-state"]});let pt=O=>{let Se=O.target instanceof Element?O.target:null;if(!Se)k.scrolled=!0;else if(Se.contains(F))k.stale=!0;else{let ye=Se.getBoundingClientRect(),Ue=B.getBoundingClientRect();if(!(ye.right>Ue.left&&ye.left<Ue.right&&ye.bottom>Ue.top&&ye.top<Ue.bottom))return}he.repaint=!0,G.wake()};we&&addEventListener("scroll",pt,{passive:!0,capture:!0});let Ke=[];if(we){let{surfaced:O,surfacedDark:Se,optics:ye,squircle:Ue,restHeight:We}=ee.current,ze=!1;if(O==="hybrid"){let[qt,Hn,Vt]=G.resolveColor(wr(F.parentElement));ze=.2126*qt+.7152*Hn+.0722*Vt<=.5}let ut=ze?Se:O,wt=!!ut&&ut!=="liquid";wt?Ke.push("face"):ye?.frame&&Ke.push("frame"),wt&&ze&&Ke.push("lit"),!wt&&ye?.bendMode&&ye.bendMode!=="edge"&&Ke.push("bend"),(Ue||ye?.frame||ye?.bendMode||We!==void 0)&&Ke.push("pass")}let In=se.current==="merged"&&!!F.querySelector(':scope > :is([data-glass-drop="beside"], [data-glass-drop="above"])');return he.parts=se.current==="apart"||In?[...Ke,"drops"]:Ke,G.add(he),se.current==="merged"&&!In&&G.prepare([...Ke,"drops"],!0),()=>{G.remove(he),clearTimeout(k.timer),clearTimeout(Jn),clearTimeout(Ao),ue.clearRect(0,0,B.width,B.height),R.disconnect(),fa.disconnect(),F.removeEventListener("glass-measure",Gt),Bo.disconnect(),removeEventListener("scroll",pt,{capture:!0}),mt.removeEventListener("pointerdown",ca),mt.removeEventListener("pointerup",dr),mt.removeEventListener("pointercancel",dr),mt.removeEventListener("pointerenter",yt),mt.removeEventListener("pointerleave",vn),delete F.dataset.glassReady,delete F.dataset.glassTone,F.style.removeProperty("--glass-bend");for(let O of ve)for(let Se of["--glass-drop-x","--glass-drop-size","--glass-drop-out"])O.el.style.removeProperty(Se);B.style.scale="",fe.current=null,re.current=null,je.current=null,Ia()}},[t,s,l,Ne,le,Ee,m,p,x,f,v,w]),Gn(Mn,{children:[Gn(Qi,{}),Gn("canvas",{ref:Ge,"aria-hidden":!0,style:{position:"absolute",zIndex:-1,maxWidth:"none",pointerEvents:"none",width:0,height:0}})]})}var pu=80,fc=pu*1.35/120;var tl=new WeakMap;function nl(t,e,o,a,s,l,d,m){let p=tl.get(e);p||tl.set(e,p=new Map);let x=p.get(o);if(!x){let f=e.cloneNode(!0);f.removeAttribute("class"),f.setAttribute("xmlns","http://www.w3.org/2000/svg"),f.setAttribute("width",String(l)),f.setAttribute("height",String(d)),f.style.color=o,x=new Image,x.onload=m,x.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(f))}`,p.set(o,x)}x.complete&&x.naturalWidth&&t.drawImage(x,a,s,l,d)}var Ga=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t);function ol(t,e,o,a,s,l){let d=o.getBoundingClientRect(),m=document.createRange(),p=(f,v)=>{if(v!=="uppercase"&&v!=="lowercase")return f;let y;try{y=Intl.getCanonicalLocales(document.documentElement.lang)[0]}catch{}return v==="uppercase"?f.toLocaleUpperCase(y):f.toLocaleLowerCase(y)},x=f=>{if(f instanceof HTMLCanvasElement||f.hasAttribute("data-glass-highlight"))return;let v=getComputedStyle(f);if(v.display==="none"||v.visibility==="hidden")return;let y=f.getBoundingClientRect(),h=y.left-d.left,w=y.top-d.top;if(f instanceof SVGSVGElement){if(y.width<1||y.height<1)return;t&&nl(t,f,s(v.color),h,w,y.width,y.height,l),e&&nl(e,f,a,h,w,y.width,y.height,l);return}if(t&&v.display!=="contents"&&y.width>1&&y.height>1){let T=v.backgroundColor,L=v.borderTopStyle==="none"?0:parseFloat(v.borderTopWidth)||0,I=L>0?v.borderTopColor:"",A=Ga(T)||Ga(I)?Math.min(parseFloat(v.borderTopLeftRadius)||0,y.width/2,y.height/2):0;Ga(T)&&(t.beginPath(),t.roundRect(h,w,y.width,y.height,A),t.fillStyle=T,t.fill()),Ga(I)&&(t.beginPath(),t.roundRect(h+L/2,w+L/2,y.width-L,y.height-L,Math.max(0,A-L/2)),t.lineWidth=L,t.strokeStyle=I,t.stroke())}for(let T of f.childNodes)if(T instanceof Element)x(T);else if(T.nodeType===Node.TEXT_NODE&&T.textContent?.trim()){m.selectNodeContents(T);let L=m.getBoundingClientRect();if(L.width<1)continue;let I=p(T.textContent.trim(),v.textTransform);for(let A of[t,e]){if(!A)continue;A.font=`${v.fontStyle} ${v.fontWeight} ${v.fontSize} ${v.fontFamily}`,A.letterSpacing=v.letterSpacing==="normal"?"0px":v.letterSpacing,A.textAlign="left",A.textBaseline="alphabetic";let j=A.measureText(I);A.fillStyle=A===t?s(v.color):a,A.fillText(I,L.left-d.left,L.top-d.top+(L.height-j.fontBoundingBoxAscent-j.fontBoundingBoxDescent)/2+j.fontBoundingBoxAscent)}}};x(o)}var Ye={settle:{response:.4,damping:.85},follow:{response:.2,damping:.85},size:{response:.25,damping:1},lift:16,magnify:.16,rise:{response:.25,damping:1},fade:{response:.4,damping:1},hang:.22,near:8,pull:32};function rl(t,e){let o=Math.max(t,e),a=o<120,s=a?0:W((Math.min(t,e)-44)/116),l=a?0:W((o-44)/116);return{scale:o>0?1+(16-12*s)/o:1,threshold:a?2e3:6e3+18e3*s,hold:{response:.262+.052*l,damping:.625},release:{response:.4-.04*l,damping:.375+.225*l}}}var Nn=(t=0)=>({x:t,v:0}),On=(t,e,{response:o,damping:a},s,l=1)=>{let d=Xt(t,e,{omega:2*Math.PI/o,zeta:a},s);return!d||Math.abs(t.x-e)*l>=.01||Math.abs(t.v)*l>=.2?d:(t.x=e,t.v=0,!1)};function al(t,e,o){let a=W(t,e,o),s=(o-e)/3;return s>0?a+s*Math.tanh(.55*(t-a)/s):a}function gu(){let t=Nn(1),e=Nn(1),o=Nn(),a=null,s=0,l=0,d=!1,m=0,p={w:1,h:1,x:0,by:{response:.444,damping:.56}};return{width:t,height:e,drift:o,reset:()=>{a=null,d=!1,s=l=m=0,t.x=e.x=1,o.x=t.v=e.v=o.v=0,p={...p,w:1,h:1,x:0}},step(f,v,y,h){m+=f;let w=v+o.x*t.x;if(a===null||m>.05+1e-9)d=!1,a=w,s=l=m=0;else if(m>=.4/120){let $=a+.3*(w-a),oe=d?.3:1,C=s+oe*(($-a)/m-s);l+=oe*((Math.abs(C)-Math.abs(s))/m-l),s=C,a=$,d=!0,m=0}let T=On(t,p.w,p.by,f,y),L=On(e,p.h,p.by,f,h),I=On(o,p.x,p.by,f),A=W((Math.min(y,h)-37)/33),j=10+90*A,V=.9-.15*A,ge=1.1+.05*A,te=Math.abs(l)<.001?0:l/(2e3+500*A),_=Math.min(ge,1+j/y),U=Math.max(V,1-j/h),D=al(1+te*(_-1),Math.max(V,1-j/y),_),K=al(1+te*(U-1),U,Math.min(ge,1+j/h));return p={w:D,h:K,x:(1-D)*y/2*(s<-.001?-1:1),by:{response:.444+.056*A,damping:.56+.34*A}},T||L||I||Math.abs(D-t.x)>1e-4||Math.abs(K-e.x)>1e-4}}}function sl(t,e){let o=t,a=e,s=C=>o.slots[C]?.x??o.w/2,l=Nn(s(a)),d=Nn(o.slots[a]?.w??o.h),m=l.x,p=d.x,x=Ye.settle,f=Nn(),v=Nn(),y=!1,h=0,w=!1,T=!1,L=gu(),I=!1,A=rl(o.w,o.h),j=Nn(1),V=Nn(),ge=Nn(),te=Nn(),_={grow:1,x:0,y:0,strain:0},U=null,D=C=>{let J=ae=>!!ae&&C>=ae.x-ae.w/2&&C<ae.x+ae.w/2;return J(o.slots[a])?a:o.slots.findIndex(J)},K=C=>o.slots.reduce((J,ae,Q)=>Math.abs(ae.x-C)<Math.abs(s(J)-C)?Q:J,0),$=(C,J,ae)=>{m=J,p=o.slots[C]?.w??p,x=ae},oe=C=>{if(!U)return;let{from:J}=U,ae=(se,Ne,le)=>{let Ee=se-Ne,ee=W(se,0,le)-W(Ne,0,le);return Math.sign(Ee)*Math.min(Ye.pull/Math.max(1,le),(Math.abs(Ee)-.75*Math.abs(ee))/A.threshold)},Q=ae(C.x,J.x,o.w),Ge=ae(C.y,J.y,o.h);_={grow:A.scale,x:Q*o.w,y:Ge*o.h,strain:Math.abs(Q)-Math.abs(Ge)}};return{get selected(){return a},get held(){return!!U},get over(){return U?U.over:a},layout(C){o=C,A=rl(o.w,o.h),U||$(a,s(a),Ye.settle)},rest(C){a=C,$(C,s(C),Ye.settle),l.x=m,d.x=p,l.v=d.v=0},press(C){let J=D(C.x);return J<0||o.slots[J].off?!1:(T=w=!1,U={index:J,from:C,over:J,dragged:!1},oe(C),$(J,s(J),Ye.settle),y=!0,h=0,!0)},move(C){if(!U)return;let J=C.x-U.from.x,ae=D(C.x);if(U.over=ae>=0?ae:K(C.x),oe(C),J===0&&!U.dragged)return;U.dragged=!0;let Q=(o.slots[U.over]?.w??p)/2;$(U.over,W(s(U.index)+J,Q,Math.max(Q,o.w-Q)),Ye.follow)},release(C){if(!U)return a;let{over:J}=U;return U=null,_={grow:1,x:0,y:0,strain:0},C&&o.slots[J]&&!o.slots[J].off&&(a=J),$(a,s(a),Ye.settle),T=Math.abs(l.x-m)>=Ye.near,w=!T,a},select(C){U||C===a||(a=C,$(C,s(C),Ye.settle))},step(C){let J=On(l,m,x,C),ae=On(d,p,Ye.size,C);T&&Math.abs(l.x-m)<Ye.near&&(T=!1,w=!0),h+=C,w&&h>=Ye.hang&&(y=w=!1);let Q=On(f,y?1:0,Ye.rise,C,Ye.lift),Ge=On(v,y?1:0,y?Ye.rise:Ye.fade,C,2),se=U?A.hold:A.release,Ne=On(j,_.grow,se,C,o.w),le=On(V,_.x,se,C),Ee=On(ge,_.y,se,C),ee=On(te,_.strain,se,C,o.w),fe=Math.max(.01,j.x+te.x),re=Math.max(.01,j.x-te.x);return y||Q||Ge||I?I=L.step(C,o.w/2+V.x*fe+(l.x-o.w/2)*fe,p+(y?Ye.lift:0),o.h-8+(y?Ye.lift:0)):L.reset(),{bar:{x:V.x*fe,y:ge.x*re,sx:fe,sy:re},lens:{x:l.x+L.drift.x*L.width.x,w:(d.x+Ye.lift*f.x)*L.width.x,grow:Ye.lift*f.x,sy:L.height.x},up:W(v.x),size:f.x,moving:J||ae||Q||Ge||Ne||le||Ee||ee||I||T||w||!!U}}}}var ks=80*1.35/120,Rs=4;var Cs=.18,Lr=40,ft={x:12,top:20,bottom:44},il=.25;function ll(t,e,o){let a=o.getContext("2d"),s=Qo();if(!a||!s)return null;let l=window.matchMedia("(prefers-reduced-motion: reduce)"),d=()=>[...t.querySelectorAll("button")].filter(B=>B.offsetWidth),m=()=>d().findIndex(B=>B.classList.contains("on")),p=()=>({w:t.offsetWidth,h:t.offsetHeight,slots:d().map(B=>({x:B.offsetLeft+B.offsetWidth/2,w:B.offsetWidth+2*Rs,off:B.matches(".launchCreate, :disabled")}))}),x=p(),f=sl(x,Math.max(0,m())),v=null,y=null,h=!1,w={canvas:document.createElement("canvas"),stale:!0},T={canvas:document.createElement("canvas"),stale:!0,shown:!1},L=[1,1,1],I="",A=()=>Math.min(window.devicePixelRatio||1,2),j=(B,F,ue)=>{let G=A();B.width=Math.max(1,Math.round(F*G)),B.height=Math.max(1,Math.round(ue*G));let we=B.getContext("2d");return we.setTransform(G,0,0,G,0,0),we},V=()=>{let B=t.getBoundingClientRect();return{left:B.left+B.width/2-(v?.bar.x??0)-x.w/2,top:B.top+B.height/2-(v?.bar.y??0)-x.h/2}},ge=()=>{w.stale=!1;let B=s.resolveColor(wr(t.parentElement));L=[B[0],B[1],B[2]];let F=ft.x+Lr,ue=ft.bottom+Lr,G=V(),we=j(w.canvas,x.w+2*F,x.h+2*ue);we.fillStyle=Qr(L),we.fillRect(0,0,x.w+2*F,x.h+2*ue),Rr(we,document.body,{origin:{left:G.left-F,top:G.top-ue},region:{left:G.left-F,top:G.top-ue,right:G.left+x.w+F,bottom:G.top+x.h+ue},skip:X=>X===t||X.hasAttribute("data-glass-skip"),onStale:()=>{w.stale=!0,_()}})},te=()=>{T.stale=T.shown=!1;let B=getComputedStyle(e),F=B.color;I=B.backgroundColor;let ue=j(T.canvas,x.w,x.h),{translate:G,scale:we}=t.style;t.style.translate=t.style.scale="",ol(ue,null,t,F,()=>F,()=>{T.stale=!0,_()}),t.style.translate=G,t.style.scale=we},_=()=>{C.repaint=!0,s.wake()},U=()=>{for(let B of["left","right","top","bottom","width","height","opacity"])e.style.removeProperty(B)},D=()=>{y?.(),y=null,v=null,U(),t.style.translate=t.style.scale="",delete t.dataset.glassMoving,o.style.opacity="0",Da(t,1,1,Cs),C.dirty=!0,s.wake()},K=B=>{let F=f.step(B);if(!F.moving)return D(),!1;v=F;let{bar:ue,lens:G,up:we}=F;t.style.translate=`${ue.x.toFixed(3)}px ${ue.y.toFixed(3)}px`,t.style.scale=`${ue.sx.toFixed(5)} ${ue.sy.toFixed(5)}`,Da(t,ue.sx,ue.sy,Cs);let X=$(F);return e.style.left=`${(G.x-G.w/2).toFixed(2)}px`,e.style.right="auto",e.style.top=`${((x.h-X)/2).toFixed(2)}px`,e.style.bottom="auto",e.style.width=`${G.w.toFixed(2)}px`,e.style.height=`${X.toFixed(2)}px`,e.style.opacity=(1-we).toFixed(3),o.style.opacity=Math.min(1,we/il).toFixed(3),we>=il?t.dataset.glassMoving="":delete t.dataset.glassMoving,!0},$=B=>(x.h-2*Rs+B.lens.grow)*B.lens.sy,oe=()=>{y??=s.drive(K),s.wake()},C={canvas:o,ctx:a,dirty:!1,visible:!1,step:(B,F)=>(F&&v&&(f.release(!1),f.rest(Math.max(0,m())),D()),!!v),lens:()=>{let B=v;if(!B||B.up<.002)return null;let{bar:F,lens:ue,up:G}=B,we=$(B),X=(x.h-2*Rs)/80,ie=x.w+2*ft.x,kt=x.h+ft.top+ft.bottom,dt=V();return{left:-ft.x,top:-ft.top,width:ie,height:kt,unit:X,cx:ft.x+ue.x,cy:ft.top+x.h/2,hx:ue.w/2,hy:we/2,radius:999,bodyX:0,face:aa("frosted",ue.w,we,t.dataset.glassTone==="dark"),bevel:62*ks,shadow:.12,shadowSoftness:34*ks,shadowOffset:22*ks,cursorLight:!0,pointerLight:!0,strength:Math.max(G,1e-4),color:L,surface:L,edgeClear:0,refraction:{paint:(He,Pt,it)=>{w.stale&&ge(),T.stale&&te(),He.translate(ft.x,ft.top);let{w:nt,h:Wt}=x;He.save(),He.translate(nt/2,Wt/2),He.scale(1/F.sx,1/F.sy),He.translate(-nt/2,-Wt/2),He.drawImage(w.canvas,-F.x-ft.x-Lr,-F.y-ft.bottom-Lr,nt+2*(ft.x+Lr),Wt+2*(ft.bottom+Lr));let Bt=t.querySelector(":scope > canvas");if(Bt&&Bt!==o&&Bt.width>1&&He.drawImage(as(Bt),parseFloat(Bt.style.left),parseFloat(Bt.style.top),parseFloat(Bt.style.width),parseFloat(Bt.style.height)),He.restore(),G<1&&(He.globalAlpha=1-G,He.fillStyle=I,He.beginPath(),He.roundRect(ue.x-ue.w/2,(Wt-we)/2,ue.w,we,Math.min(ue.w,we)/2),He.fill(),He.globalAlpha=1),it&&T.shown)return"back";T.shown=!0,Pt.translate(ft.x,ft.top),Pt.drawImage(T.canvas,0,0,nt,Wt)},refract:0,magnify:0,dispersion:0,tab:{lift:Math.max(G,1e-4),size:B.size,zoom:1+Ye.magnify*B.size,dark:t.dataset.glassTone==="dark"},blurCenter:0,blurEdge:0,frost:0},reflection:{height:x.h,paint:(He,Pt)=>{ta(He,document.body,{left:dt.left-ft.x,top:dt.top-ft.top,width:ie,height:kt},Pt,{skip:it=>it===o||it.hasAttribute("data-glass-skip"),onStale:_})}},screenX:dt.left+F.x+x.w/2+(ue.x-x.w/2)*F.sx,screenY:dt.top+F.y+x.h/2}},lost:()=>{h=!0,f.release(!1),D()}},J=B=>{if(!(B<0||f.held||B===f.selected)){if(h||l.matches||!C.visible){f.rest(B),v&&D();return}v||(x=p(),f.layout(x),f.rest(f.selected)),T.stale=!0,f.select(B),oe()}},ae=-1,Q={left:0,top:0},Ge=-1/0,se=B=>({x:B.clientX-Q.left,y:B.clientY-Q.top}),Ne=B=>{B.pointerId===ae&&(f.move(se(B)),oe())},le=()=>{ae=-1,removeEventListener("pointermove",Ne),removeEventListener("pointerup",Ee),removeEventListener("pointercancel",Ee)},Ee=B=>{if(B.pointerId!==ae)return;le();let F=B.type==="pointerup",ue=f.release(F);if(oe(),!F)return;Ge=performance.now();let G=d()[ue];G&&(G.click(),requestAnimationFrame(()=>J(m())))},ee=B=>{t.dataset.glassPointed="",ae===-1&&(Ge=-1/0),!(B.button!==0||ae!==-1||h||l.matches||!C.visible)&&(v||(x=p(),f.layout(x),f.rest(Math.max(0,m()))),Q=V(),w.stale=T.stale=!0,f.press(se(B))&&(ae=B.pointerId,addEventListener("pointermove",Ne),addEventListener("pointerup",Ee),addEventListener("pointercancel",Ee),oe()))},fe=B=>{!B.isTrusted||B.detail===0||performance.now()-Ge>500||(B.preventDefault(),B.stopPropagation())},re=()=>{delete t.dataset.glassPointed},Ae=B=>{ae!==-1&&B.preventDefault()},je=()=>{v&&(w.stale=!0,_())};t.addEventListener("pointerdown",ee),addEventListener("keydown",re,{capture:!0}),t.addEventListener("click",fe,{capture:!0}),t.addEventListener("dragstart",Ae),addEventListener("scroll",je,{passive:!0,capture:!0});let Re=new IntersectionObserver(([B])=>{C.visible=B.isIntersecting});Re.observe(t);let st=new ResizeObserver(()=>{t.offsetWidth===x.w&&t.offsetHeight===x.h||(x=p(),f.layout(x),w.stale=T.stale=!0,v||f.rest(f.selected))});return st.observe(t),s.add(C),s.prepare(["tab","lit"]),Da(t,1,1,Cs),{select:()=>J(m()),stop:()=>{le(),D(),s.remove(C),Re.disconnect(),st.disconnect(),t.removeEventListener("pointerdown",ee),removeEventListener("keydown",re,{capture:!0}),t.removeEventListener("click",fe,{capture:!0}),t.removeEventListener("dragstart",Ae),removeEventListener("scroll",je,{capture:!0})}}}var ul={tint:.85,blur:3},Ua=matchMedia("(max-width:810px)"),fl=matchMedia("(prefers-reduced-transparency:reduce),(prefers-contrast:more)"),bu=[{at:"#nav",when:()=>Ua.matches,props:{...ul,surface:"hybrid",floating:!0,swell:!1,flash:.25,slack:{x:40,y:40,fixedWidth:!0},optics:{pointerLight:!1}}},{at:"body:not(.new)>header",when:()=>!Ua.matches,props:{surface:"hybrid",darkSurface:"frosted",floating:!0,swell:!1}},{at:"body:not(.new)>header>div",when:()=>Ua.matches,props:{...ul,surface:"hybrid",floating:!0,swell:!1}}],xu={fill:"none",stroke:"currentColor","stroke-width":"1.7","stroke-linecap":"round","stroke-linejoin":"round"},vu=t=>{let e=[],o=a=>(e.includes(a)||e.push(a),t.prepend(...e),a);return{nodeType:1,namespaceURI:"http://www.w3.org/1999/xhtml",childNodes:e,ownerDocument:document,get firstChild(){return e[0]??null},insertBefore:o,appendChild:o,contains:a=>t.contains(a),removeChild(a){return e.splice(e.indexOf(a),1),a.remove(),a}}},rr=new Map,za=null,or=null,yu=t=>{let e=rr.get(t);e&&(rr.delete(t),Ta(null,e.root),t.removeAttribute("data-glass-host"),t.id==="nav"&&(za?.stop(),or?.remove(),za=or=null))};function Na(){let t=document.documentElement.hasAttribute("data-glass")&&!fl.matches&&!!Qo(),e=new Map;if(t)for(let{at:o,when:a,props:s}of bu){let l=document.querySelector(o);l&&a?.()!==!1&&!l.hasAttribute("hidden")&&l.childNodes.length&&e.set(l,s)}for(let[o,{first:a}]of rr)(!e.has(o)||!a||a.parentNode!==o)&&yu(o);for(let[o,a]of e){if(rr.has(o))continue;let s=vu(o);if(o.setAttribute("data-glass-host",""),Ta(Gn(el,{...a}),s),rr.set(o,{root:s,first:o.querySelector(":scope>canvas")}),o.id==="nav"){or=document.createElement("canvas"),or.className="navLens",or.ariaHidden="true",o.append(or);for(let l of o.querySelectorAll("svg.i"))for(let[d,m]of Object.entries(xu))l.setAttribute(d,m);za=ll(o,document.getElementById("marker"),or)}}za?.select()}var Ls=0,Fs=0,dl=()=>{Fs=0,rr.size&&(document.body.dispatchEvent(new Event("scroll")),performance.now()<Ls&&(Fs=requestAnimationFrame(dl)))},Oa=t=>{rr.size&&(Ls=Math.max(Ls,performance.now()+t),Fs||=requestAnimationFrame(dl))},cl=()=>{let t=document.getElementById("main");t&&(new MutationObserver(()=>Oa(700)).observe(t,{childList:!0,subtree:!0}),new ResizeObserver(()=>Oa(150)).observe(t),t.addEventListener("load",()=>Oa(150),!0)),addEventListener("pageshow",()=>Oa(150)),Ua.addEventListener("change",Na),fl.addEventListener("change",Na),Object.assign(window,{folioPanes:Na}),Na()};document.body?cl():addEventListener("DOMContentLoaded",cl);})();
