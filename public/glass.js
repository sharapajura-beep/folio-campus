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
(()=>{var pe,qs,pl,ko,Va,Ma,Vs,ya,Ys,Ka,Ya,js,Jr=Symbol.for("pv"),Ea={},Sa=[],gl=/^m(i|n|o|s|text|space)$/,Ja=Array.isArray,Ks=Sa.slice,Ko=Object.assign;function jo(t){t&&t.parentNode&&t.remove()}function wa(t,e,o,a,s){var l={type:t,props:e,key:o,ref:a,__k:null,__:null,__b:0,__e:null,__c:null,constructor:Jr,__v:s||++qs,__i:-1,__u:0};return!s&&pe.vnode&&pe.vnode(l),l}function Mn(t){return t.children}function Co(t,e){this.props=t,this.context=e,this.__g=0}function Jo(t,e){if(e!=null){for(var o;e<t.__k.length;e++)if((o=t.__k[e])&&o.__e)return o.__e;if(typeof t.type!="function"||t.props.__P)return null}return t.__&&Jo(t.__,t.__i+1)}function ja(t){(8&t.__g||(t.__g|=8,ko.push(t),Ma++))&&Va==pe.debounceRendering||((Va=pe.debounceRendering)||queueMicrotask)(Js)}function Js(){try{for(var t,e,o,a,s,l,d,m=1;ko.length;)if(pe.__k&&pe.__k(),ko.length>m&&ko.sort(Vs),t=ko.shift(),m=ko.length,t&&8&t.__g&&(s=t.__P)&&(a=(e=t.__v).__e,l=[],d=[],(o=Ko({constructor:Jr},e)).__v=e.__v+1,pe.vnode&&pe.vnode(o),Qa(s,o,e,t.__n,s.namespaceURI,32&e.__u?[a]:null,l,a||Jo(e),32&e.__u,d),o.__v=e.__v,o.__.__k[o.__i]=o,ti(l,o,d),e.__=e.__e=null,o.__e!=a))for(;(o=o.__)&&o.__c&&!o.props.__P;)o.__e=null,o.__k.some(function(p){return p&&(o.__e=p.__e)})}finally{(Ma=ko.length)&&(Va||queueMicrotask)(Js)}}function Zs(t,e,o,a,s,l,d,m,p,x,f){var v,y,h,w,T,F,z,A=a.__k||Sa;for(Ja(e)||(e=[e]),p=bl(o,e,A,p,F=e.length),v=0;v<F;v++)(h=o.__k[v])!=null&&(y=~h.__i&&A[h.__i]||Ea,h.__i=v,z=Qa(t,h,y,s,l,d,m,p,x,f),w=h.__e,(y.ref!=h.ref||8&y.__u)&&(y.ref&&es(y.ref,null,h,y),h.ref&&f.push(h.ref,h.__c||w,h)),T=T||w,!(4&h.__u)||h.__v&&p&&p==y.__e&&typeof h.type=="function"?typeof h.type=="function"&&z!==void 0?p=z:w&&(p=w.nextSibling):p=Qs(h,p,t,!y.__v),y.__&&(y.__=y.__e=null),h.__u&=-21);return o.__e=T,p}function bl(t,e,o,a,s){var l,d,m,p,x,f,v,y,h,w=o.length,T=w,F=0,z=0,A=t.__k=Array(s);for(l=0;l<s;l++)(d=e[l])!=null&&typeof d!="boolean"&&typeof d!="function"?(typeof d!="object"||d.constructor===String?d=A[l]=wa(null,d):Ja(d)?d=A[l]=wa(Mn,{children:d}):d.constructor===Jr&&d.__b?d=A[l]=wa(d.type,d.props,d.key,d.ref,d.__v):A[l]=d,p=l+F,d.__=t,d.__b=t.__b+1,m=null,~(x=d.__i=xl(d,o,p,T))&&(T--,(m=o[x])&&(m.__u|=2)),m&&m.__v?(d.__u|=16,x==p-1?F--:x==p+1?F++:x!=p&&(x>p?F--:F++,z=1)):(~x||(s>w?F--:s<w&&F++),typeof d.type!="function"&&(d.__u|=4))):A[l]=null;if(z){for(f=[],v=[],l=0;l<s;l++)if((d=A[l])&&16&d.__u){for(F=0,y=f.length;F<y;)f[h=F+y>>1]<d.__i?F=h+1:y=h;f[F]=d.__i,v[l]=F+1}for(F=f.length;l--;)v[l]&&(v[l]==F?F--:A[l].__u|=4)}if(T)for(l=0;l<w;l++)!(m=o[l])||2&m.__u||(m.__e==a&&(a=Jo(m)),ts(m,m));return a}function Qs(t,e,o,a){var s,l,d,m,p;if(typeof t.type=="function"){if(t.props.__P)return e;if(s=t.__k)for(l=0;l<s.length;l++)(d=s[l])&&(d.__=t,e=Qs(d,e,o,!1));return e}for(e&&!e.parentNode&&(e=Jo(t))&&!e.parentNode&&(e=null),m=t.__e,p=e;p&&p.nodeType==8;)p=p.nextSibling;for(m!=p&&(!a&&o.moveBefore&&m.parentNode?o.moveBefore(m,e):o.insertBefore(m,e||null)),e=m;(e=e&&e.nextSibling)&&e.nodeType==8&&!e.data.startsWith("$s"););return e}function Za(t,e){return e=e||[],t!=null&&typeof t!="boolean"&&(Ja(t)?t.some(function(o){Za(o,e)}):e.push(t)),e}function xl(t,e,o,a){var s,l=t.key,d=t.type,m=e[o],p=m&&!(2&m.__u);if(m===null&&l==null||p&&l==m.key&&d==m.type)return o;if(a>(p?1:0)){for(s=o-1;s>=0;s--)if((m=e[s])&&!(2&m.__u)&&l==m.key&&d==m.type)return s;for(s=o+1;s<e.length;s++)if((m=e[s])&&!(2&m.__u)&&l==m.key&&d==m.type)return s}return-1}function $s(t,e,o){o==null&&(o=""),e[0]=="-"?t.setProperty(e,o):t[e]=o}function va(t,e,o,a,s){var l,d;if(e=="style")if(typeof o=="string")t.style.cssText=o;else{if(typeof a=="string"&&(t.style.cssText=a=""),a)for(e in a)o&&e in o||$s(t.style,e);if(o)for(e in o)a&&o[e]===a[e]||$s(t.style,e,o[e])}else if(e[0]=="o"&&e[1]=="n")typeof o!="function"&&(o=null),(t.__e||(t.__e={}))[e]=o,o&&typeof a=="function"||(d=Ya[e]||(Ya[e]=vl(e)),(t.__a||(t.__a={}))[e]=Ka,l=e!=(e=e.replace(Ys,"$1")),(e=e.slice(2))[0]<"a"&&(e=e.toLowerCase()),o?t.addEventListener(e,d,l):t.removeEventListener(e,d,l));else{if(s=="http://www.w3.org/2000/svg")e=e.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(e!="width"&&e!="height"&&e!="href"&&e!="list"&&e!="form"&&e!="tabIndex"&&e!="download"&&e!="rowSpan"&&e!="colSpan"&&e!="role"&&e!="popover"&&e in t)try{return void(t[e]=o??"")}catch{}if(typeof o=="function")return;o==null||o===!1&&e[4]!="-"?t.removeAttribute(e):t.setAttribute(e,e=="popover"&&o==1?"":o)}}function vl(t){return function(e){var o=this.__e;if(o){if(o=o[t],e[ya]==null)e[ya]=Ka++;else if(e[ya]<this.__a[t])return;return o(pe.event?pe.event(e):e)}}}function Qa(t,e,o,a,s,l,d,m,p,x){var f,v,y,h,w,T,F,z,A,K,V,me,S,H,R,J,ee,ie,te=e.type;if(e.constructor!==Jr)return null;128&o.__u&&(p=32&o.__u,f=o.__c.__z)&&(e.__u|=p,v=l=[],f.nodeType==8?m=_a(f,l):l.push(f),m=l[0]||m),(f=pe.__b)&&f(e);e:if(typeof te=="function"){y=d.length;try{if(z=e.props,A=(f=te.prototype)&&f.render,K=(f=te.contextType)&&a[f.__c],V=f?K?K.props.value:f.__:a,(h=o.__c)?(e.__c=h,2&h.__g&&(h.__g|=1)):(A?e.__c=h=new te(z,V):(e.__c=h=new Co(z,V),h.constructor=te,h.render=wl),K&&K.sub(h),h.state||(h.state={}),h.__n=a,h.__g|=8,h.__h=[],h.__k=[]),A&&(h.__s||(h.__s=h.state),te.getDerivedStateFromProps&&(h.__s==h.state&&(h.__s=Ko({},h.__s)),Ko(h.__s,te.getDerivedStateFromProps(z,h.__s)))),w=h.props,T=h.state,h.__v=e,o.__c){if(z!==w&&A&&!te.getDerivedStateFromProps&&h.componentWillReceiveProps&&h.componentWillReceiveProps(z,V),e.__v==o.__v&&!(8&h.__g)||!(4&h.__g)&&h.shouldComponentUpdate&&h.shouldComponentUpdate(z,h.__s,V)===!1){e.__v!=o.__v&&(h.props=z,h.state=h.__s,h.__g&=-9),e.__e=o.__e,e.__k=o.__k,e.__k.some(function(L){L&&(L.__=e)}),Sa.push.apply(h.__h,h.__k),h.__k=[],h.__h.length&&d.push(h),m=Jo(o);break e}h.componentWillUpdate&&h.componentWillUpdate(z,h.__s,V),A&&h.componentDidUpdate&&h.__h.push(function(){h.componentDidUpdate(w,T,F)})}else A&&!te.getDerivedStateFromProps&&h.componentWillMount&&h.componentWillMount(),A&&h.componentDidMount&&h.__h.push(h.componentDidMount);h.context=V,h.props=z,h.__P=t,h.__g&=-5,me=pe.__r,S=A?1:25;do h.__g&=-9,me&&me(e),f=h.render(h.props,h.state=h.__s,h.context);while(8&h.__g&&--S);A&&(Sa.push.apply(h.__h,h.__k),h.__k=[]),h.state=h.__s,h.getChildContext&&(a=Ko({},a,h.getChildContext())),A&&o.__c&&h.getSnapshotBeforeUpdate&&(F=h.getSnapshotBeforeUpdate(w,T)),H=f&&f.type===Mn&&f.key==null?f.props.children:f,z.__P&&(f=m,s=(t=z.__P).namespaceURI,p=l=null,o.props&&o.props.__P!=t&&(o.__k.some(function(L){L&&ts(L,L)}),o.__k=null),m=o.__k&&Jo(o,0)),m=Zs(t,H,e,o,a,s,l,d,m,p,x),z.__P&&(e.__e=null,m=f),e.__u&=-161,v&&v.some(jo),h.__h.length&&d.push(h),1&h.__g&&(h.__g&=-4)}catch(L){if(d.length=y,e.__v=null,p||l)if(L&&L.then){if(e.__u|=128|p,l){for(~(ee=l.indexOf(m||void 0))||(ee=l.length);(ie=l[ee-1])&&ie.nodeType==8;)ee--;for(;ee<l.length;ee++)if(ie=l[ee])if(l[ee]=null,R){if(ie==J)break}else{if(ie.nodeType!=8)break;ie.data.startsWith("$s")&&(J=_a(R=ie))}}if(!R){for(;m&&m.nodeType==8&&m.nextSibling;)m=m.nextSibling;R=m}(f=_a(R=e.__c.__z||(e.__c.__z=R)))?(e.__e=R,m=f):e.__e=m,m=m&&m.nextSibling}else l&&l.some(jo);else e.__e=o.__e;e.__k||(e.__k=o.__k||[]),e.__k.some(function(X){X&&(X.__=e)}),L&&L.then||ei(e),(f=o.__c)&&f.__v!=e&&((e.__c=f).__v=e),pe.__e(L,e,o)}}else m=e.__e=yl(o.__e,e,o,a,s,l,d,p,x,t);return(f=pe.diffed)&&f(e),m}function _a(t,e){if(t&&t.nodeType==8&&t.data.startsWith("$s"))for(var o=1;t=t.nextSibling;){if(t.nodeType==8){if(t.data.startsWith("$s"))o++;else if(t.data.startsWith("/$s")&&!--o)return t}e&&e.push(t)}}function ei(t){t&&(t.__c&&(t.__c.__g|=4),t.__k&&t.__k.some(ei))}function ti(t,e,o){for(var a=0;a<o.length;)es(o[a++],o[a++],o[a++]);pe.__c&&pe.__c(e,t),t.some(function(s){try{t=s.__h,s.__h=[],t.some(function(l){l.call(s)})}catch(l){pe.__e(l,s.__v)}})}function yl(t,e,o,a,s,l,d,m,p,x){var f,v,y,h,w,T,F,z,A=o.props||Ea,K=e.props,V=e.type;if(V=="svg"?s="http://www.w3.org/2000/svg":V=="math"?s="http://www.w3.org/1998/Math/MathML":s||(s="http://www.w3.org/1999/xhtml"),l){for(f=0;f<l.length;f++)if((w=l[f])&&(V?w.localName==V:w.nodeType==3)){t=w,l[f]=null;break}}if(!t){if(z=x.ownerDocument||document,!V)return z.createTextNode(K);t=z.createElementNS(s,V,K.is?K:x),m&&(pe.__m&&pe.__m(e,l),m=!1),l=null}if(V){if(x=V=="template"&&t.content||t,l=V=="textarea"&&K.defaultValue!=null?null:l&&Ks.call(x.childNodes),!m&&l)for(A={},f=0;f<t.attributes.length;f++)A[(w=t.attributes[f]).name]=w.value;for(f in A)w=A[f],f=="dangerouslySetInnerHTML"?y=w:f=="children"||f in K||f=="value"&&"defaultValue"in K||f=="checked"&&"defaultChecked"in K||va(t,f,null,w,s);for(f in K)w=K[f],f=="children"?h=w:f=="dangerouslySetInnerHTML"?v=w:f=="value"?T=w:f=="checked"?F=w:m&&typeof w!="function"||A[f]===w||va(t,f,w,A[f],s);v?(m||y&&(v.__html==y.__html||v.__html==t.innerHTML)||(t.innerHTML=v.__html),e.__k=[]):(y&&(t.textContent=""),(V=="foreignObject"||s=="http://www.w3.org/1998/Math/MathML"&&gl.test(V))&&(s="http://www.w3.org/1999/xhtml"),Zs(x,h,e,o,a,s,l,d,l?l[0]:o.__k&&Jo(o,0),m,p),l&&l.some(jo)),m&&V!="textarea"||(f="value",V=="progress"&&T==null?t.removeAttribute(f):T==null||T===t[f]&&(V!="progress"||T)||va(t,f,T,A[f],s),f="checked",F!=null&&F!=t[f]&&va(t,f,F,A[f],s))}else A===K||m&&t.data==K||(t.data=K);return t}function es(t,e,o,a){try{typeof t=="function"?e?e.__x=t(e)||1:a&&(a=a.__c||a.__e)&&(e=a.__x)&&(a.__x=null,typeof e=="function"?e():t(null)):t.current=e}catch(s){pe.__e(s,o)}}function ts(t,e,o){var a,s,l,d;if(pe.unmount&&pe.unmount(t),!(a=t.ref)||a.current&&a.current!=t.__e||es(a,null,e,t),a=t.__c){if(a.componentWillUnmount)try{a.componentWillUnmount()}catch(m){pe.__e(m,e)}a.__P=a.__n=null}if(a=t.__k)for(d=0;d<a.length;d++)a[d]&&ts(a[d],e,typeof t.type!="function"||o&&!t.props.__P);o||((a=t.__c)&&(a=a.__z)&&(s=_a(a,l=[]))&&(a==t.__e&&l.some(jo),jo(s),jo(a)),jo(t.__e)),t.__e=t.__c=t.__=null}function wl(t,e,o){return this.constructor(t,o)}function Ta(t,e){var o,a,s,l;pe.__&&pe.__(t,e),e.nodeType==9&&(e=e.documentElement),a=(o=t&&32&t.__u)?null:e.__k,e.__k=wa(Mn,{children:[t]}),s=[],l=[],Qa(e,e.__k,a||Ea,Ea,e.namespaceURI,a?null:e.firstChild?Ks.call(e.childNodes):null,s,a?a.__e:e.firstChild,o,l),ti(s,e.__k,l),e.__k.props.children=null}function Ra(t){function e(o){var a,s;return this.getChildContext||(a=new Set,(s={})[e.__c]=this,this.getChildContext=function(){return s},this.shouldComponentUpdate=function(l){this.props.value!=l.value&&a.forEach(function(d){d.__g|=4,ja(d)})},this.sub=function(l){a.add(l);var d=l.componentWillUnmount;l.componentWillUnmount=function(){a.delete(l),d&&d.call(l)}}),o.children}return e.__c="__cC"+js++,e.__=t,e.Provider=(e.Consumer=function(o,a){return o.children(a)}).contextType=e,e}pe={__e:function(t,e,o,a){for(var s,l,d;e=e.__;)if((s=e.__c)&&(e=s.__v)&&!(1&s.__g)){s.__g|=4;try{if((d=(l=s.constructor)&&l.getDerivedStateFromError)&&s.setState(l.getDerivedStateFromError(t)),s.componentDidCatch&&(s.componentDidCatch(t,a||{}),d=1),d&&8&s.__g)return void(s.__g|=2)}catch(m){t=m}}throw Ma=0,t}},qs=0,pl=function(t){return t!=null&&t.constructor===Jr},Co.prototype.setState=function(t,e){var o=this.__s;o&&o!=this.state||(o=this.__s=Ko({},this.state)),typeof t=="function"&&(t=t(Ko({},o),this.props)),t&&(Ko(o,t),this.__v&&(e&&this.__k.push(e),ja(this)))},Co.prototype.forceUpdate=function(t){this.__v&&(this.__g|=4,t&&this.__h.push(t),ja(this))},Co.prototype.render=Mn,ko=[],Ma=0,Vs=function(t,e){return t.__v.__b-e.__v.__b},ya=Symbol(),Ys=/(PointerCapture)$|Capture$/i,Ka=0,Ya={},js=0;function Ht(t,e,{omega:o,zeta:a},s){let l=t.x-e;if(a>.9995){let p=t.v+o*l,x=Math.exp(-o*s);t.x=e+(l+p*s)*x,t.v=(t.v-o*p*s)*x}else{let p=o*Math.sqrt(1-a*a),x=(t.v+a*o*l)/p,f=Math.exp(-a*o*s),v=Math.cos(p*s),y=Math.sin(p*s),h=(l*v+x*y)*f;t.x=e+h,t.v=f*p*(x*v-l*y)-a*o*h}let d=Math.max(1,Math.abs(e)),m=Math.abs(t.x-e)<5e-4*d&&Math.abs(t.v)<.005*d;return m&&(t.x=e,t.v=0),!m}var Zr={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},ge={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1,fade:600},os={...Zr,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},_l={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10},ni={...Zr,stack:3.5,hold:.5},_u={...os,stack:ni.stack,hold:ni.hold},Ft={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},En={press:{omega:16,zeta:.6},hoverX:{omega:17,zeta:.42},hoverY:{omega:12,zeta:.34},dropletOut:{omega:5,zeta:.72},dropletIn:{omega:13,zeta:.7},budBody:{omega:9,zeta:.6},budOut:{omega:10.8,zeta:.75},budIn:{omega:31.46,zeta:1},slide:{omega:14,zeta:.75},drag:{omega:40,zeta:.999}},Ge={on:!0,smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},qn={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function rs(t){return qn.on?Math.min(Math.max(qn.reach*t,qn.reachMin),Math.max(qn.reachMin,qn.reachMax)):0}var Dn={wait:.117,lead:.05,stagger:.02,from:.5,seed:.35,grown:.55,grownStep:.05,overshoot:.06,softness:.26},ns=new WeakSet;var ai=`[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}`;function oi(t,e,o=.55){return e>0?Math.sign(t)*e*(1-1/(Math.abs(t)*o/e+1)):0}var We=(t,e,o)=>t+(e-t)*o,q=(t,e=0,o=1)=>Math.max(e,Math.min(o,t)),Bn=(t,e,o)=>{let a=q((o-t)/(e-t));return a*a*(3-2*a)},Zo=(t,e,o)=>[We(t[0],e[0],o),We(t[1],e[1],o),We(t[2],e[2],o)],Qr=t=>`rgb(${Math.round(t[0]*255)} ${Math.round(t[1]*255)} ${Math.round(t[2]*255)})`,Ml=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t);function yr(t){for(let e=t;e;e=e.parentElement){let o=getComputedStyle(e).backgroundColor;if(Ml(o))return o}return getComputedStyle(document.documentElement).colorScheme.includes("dark")?"black":"white"}var wr=120,ri=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],El=`#version 300 es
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
`;function Rl(){let t=document.createElement("canvas"),e=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!e)return null;let o=(n,r)=>{let u=e.createShader(n);return u?(e.shaderSource(u,r),e.compileShader(u),u):null},a=e.getExtension("KHR_parallel_shader_compile"),s=o(e.VERTEX_SHADER,El);if(!s)return null;let l=0;e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(l),e.vertexAttribPointer(l,2,e.FLOAT,!1,0,0);let d=()=>{let n=document.createElement("canvas");return{canvas:n,ctx:n.getContext("2d")}},m=n=>{e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,n?e.LINEAR_MIPMAP_LINEAR:e.LINEAR)},p=n=>{let r=e.createTexture();return e.bindTexture(e.TEXTURE_2D,r),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),m(n),n&&e.generateMipmap(e.TEXTURE_2D),r},x={clear:d(),face:d()},f=(n,r,u,c)=>n.tex&&n.w===r&&n.h===u?(e.bindTexture(e.TEXTURE_2D,n.tex),!1):(n.tex&&e.deleteTexture(n.tex),n.tex=e.createTexture(),e.bindTexture(e.TEXTURE_2D,n.tex),m(c),e.texStorage2D(e.TEXTURE_2D,c?Math.floor(Math.log2(Math.max(r,u)))+1:1,e.RGBA8,r,u),n.w=r,n.h=u,!0),v=(n,r,u,c,g=u,b=x.clear)=>{let i=r.width,E=r.height;if(f(n,i,E,u)&&(c=null),c&&b.ctx){let M=Math.min(i,Math.max(b.canvas.width,c.w)),U=Math.min(E,Math.max(b.canvas.height,c.h));(b.canvas.width!==M||b.canvas.height!==U)&&(b.canvas.width=M,b.canvas.height=U),c={x:Math.min(c.x,i-M),y:Math.min(c.y,E-U),w:M,h:U};let Y=b.ctx;Y.globalCompositeOperation="copy",Y.imageSmoothingEnabled=!1,Y.drawImage(r,c.x,c.y,c.w,c.h,0,0,c.w,c.h),e.texSubImage2D(e.TEXTURE_2D,0,c.x,E-c.y-c.h,e.RGBA,e.UNSIGNED_BYTE,b.canvas)}else c=null,e.texSubImage2D(e.TEXTURE_2D,0,0,0,e.RGBA,e.UNSIGNED_BYTE,r);return g&&e.generateMipmap(e.TEXTURE_2D),c??null},y=d(),h=d();if(!y.ctx||!h.ctx)return null;let w=12,T=new Map,F=0,z=(n,r)=>{let u=d();return u.canvas.width=n,u.canvas.height=r,u},A=(n,r,u,c,g)=>{let b=`${n}x${r}|${u}x${c}`,i=T.get(b);if(!i){if(T.size>=w){let E="",M=1/0;for(let[Y,Q]of T)Q.used<M&&([E,M]=[Y,Q.used]);let U=T.get(E);for(let Y of U?[U.back,U.front]:[])Y&&(Y.canvas.width=Y.canvas.height=0);T.delete(E)}T.set(b,i={back:z(n,r),front:null,used:0,of:g})}return u&&!i.front&&(i.front=z(u,c)),i.used=++F,i},K={most:2},V=(n,r)=>{let u=n.refraction;if(!u||n.blob?.material||q(u.blurMix??1)<1)return 0;let c=Math.max(0,u.blur??0)*Math.min(1,Math.max(.05,n.tune?.frostEdge??1))*r;return c>0?q(Math.floor(Math.log2(c*.8)-.5),0,K.most):0},me=(n,r,u)=>{let c=n.refraction;return c.tab?!0:u||n.face||n.frame||(c.blur??0)>0||n.blob||(n.droplet?.r??0)>0||n.droplets?.length||(c.radial??0)>0||(c.bezel?.depth??0)>0?!1:Math.max(c.blurCenter,c.blurEdge)+Math.log2(Math.max(n.unit*r/2.27,.001))<-.01},S=new Map,H=d();if(!H.ctx)return null;let R=[],J=new Map,ee=.5,ie=new Set,te=.25,L=2,X=document.createElement("canvas"),Z=X.getContext("2d",{willReadFrequently:!0}),Me=n=>{if(!Z)return null;let r=Math.max(1,Math.round(n.width*te)),u=Math.max(1,Math.round(n.height*te));return(X.width<r||X.height<u)&&(X.width=Math.max(X.width,r),X.height=Math.max(X.height,u)),Z.globalCompositeOperation="copy",Z.imageSmoothingQuality="high",Z.drawImage(n,0,0,n.width,n.height,0,0,r,u),Z.getImageData(0,0,r,u).data},Pe=(n,r)=>{if(n.length!==r.length)return!0;for(let u=0;u<n.length;u++)if(Math.abs(n[u]-r[u])>L)return!0;return!1},le,oe=()=>{if(le!==void 0)return le;le=null;let n=o(e.FRAGMENT_SHADER,Sl),r=e.createProgram(),u=e.createFramebuffer();return!n||!r||!u?null:(e.attachShader(r,s),e.attachShader(r,n),e.bindAttribLocation(r,l,"a"),e.linkProgram(r),le={program:r,at:null,fbo:u,sure:!1})},Le=()=>{let n=oe();if(!n||n.sure)return!!n;if(e.getProgramParameter(n.program,e.LINK_STATUS)){e.useProgram(n.program),e.uniform1i(e.getUniformLocation(n.program,"uWas"),4),e.uniform1i(e.getUniformLocation(n.program,"uNext"),5),n.at=e.getUniformLocation(n.program,"uMix");let r={tex:null,w:0,h:0};e.activeTexture(e.TEXTURE5),f(r,1,1,!1),e.bindFramebuffer(e.FRAMEBUFFER,n.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,r.tex,0),n.sure=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;for(let u of[e.TEXTURE4,e.TEXTURE5])e.activeTexture(u),e.bindTexture(e.TEXTURE_2D,He.front);n.sure&&(e.viewport(0,0,1,1),e.drawArrays(e.TRIANGLES,0,3)),e.deleteTexture(r.tex),e.bindFramebuffer(e.FRAMEBUFFER,null),e.useProgram(Wt?.program??null)}return n.sure||(le=null),n.sure},ce=n=>{[n.pic,n.next]=[n.next,n.pic],n.since=0},W=(n,r)=>{if(!Le())return ce(n);let u=le;e.activeTexture(e.TEXTURE4),e.bindTexture(e.TEXTURE_2D,n.was.tex),e.activeTexture(e.TEXTURE5),e.bindTexture(e.TEXTURE_2D,n.next.tex),e.activeTexture(e.TEXTURE2),f(n.pic,n.w,n.h,!0),e.bindFramebuffer(e.FRAMEBUFFER,u.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n.pic.tex,0),e.viewport(0,0,n.w,n.h),e.useProgram(u.program),e.uniform4f(u.at,n.dx,n.dy,r,0),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.useProgram(Wt?.program??null),e.generateMipmap(e.TEXTURE_2D)},be=400,Fe=2e3,Ne=!1,Ie=!1,He={back:p(!0),front:p(!1)};for(let n of[e.TEXTURE1,e.TEXTURE2,e.TEXTURE3])e.activeTexture(n),e.bindTexture(e.TEXTURE_2D,He.front);let Xt=e.createTexture();e.activeTexture(e.TEXTURE6),e.bindTexture(e.TEXTURE_2D_ARRAY,Xt),e.texStorage3D(e.TEXTURE_2D_ARRAY,1,e.RGBA8,1,1,3),e.activeTexture(e.TEXTURE0);let D=120,P={reach:48,after:600};e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);let ue={area:15e4,sigma:5,texel:2.5,most:3},N={tex:null,fbo:null,w:0,h:0,broken:!1},ye=(n,r)=>{if(N.broken)return!1;if(N.tex&&N.w>=n&&N.h>=r)return!0;let u=Math.max(N.w,n),c=Math.max(N.h,r);N.tex&&e.deleteTexture(N.tex),N.tex=e.createTexture(),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,N.tex),m(!1),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,u,c);let g=!N.fbo;return N.fbo??=e.createFramebuffer(),e.bindFramebuffer(e.FRAMEBUFFER,N.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,N.tex,0),g&&(N.broken=e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE),e.bindFramebuffer(e.FRAMEBUFFER,null),N.w=u,N.h=c,!N.broken},$={face:1,tab:2,frame:4,bend:8,pass:16,drops:32,blob:64,near:128,lit:256},ae=["FACE","TAB","FRAME","BEND","PASS","DROPS","BLOB","NEAR","LIT"],Tt=511,ft=$.face|$.tab|$.frame,Xe=n=>a?n|(n&ft?$.face:$.lit)|(n&$.frame?$.lit:0)|(n&$.bend?$.pass:0):n&ft?Tt:Tt&~ft,At=$.drops|$.blob|$.near,st=new Map,nt=new Map,Wt=null,Pt=n=>{let r=0;for(;n;n&=n-1)r++;return r},Rt=n=>{let r=st.get(n);if(r)return r;let u=o(e.FRAGMENT_SHADER,Tl.replace(`
`,`
${ae.map((b,i)=>n&1<<i?`#define ${b}
`:"").join("")}`)),c=e.createProgram();if(!u||!c)return;e.attachShader(c,s),e.attachShader(c,u),e.bindAttribLocation(c,l,"a"),e.linkProgram(c);let g={parts:n,started:c,shader:u};return st.set(n,g),g},mn=n=>!a||!!e.getProgramParameter(n,a.COMPLETION_STATUS_KHR),dt=n=>n.ready!==void 0||mn(n.started),Fr=n=>{if(n.ready!==void 0)return n.ready;if(!e.getProgramParameter(n.started,e.LINK_STATUS))return e.isContextLost()||console.warn("[liquid-glass] shader failed to compile",[s,n.shader].map(u=>e.getShaderInfoLog(u)).join(" ")),n.ready=null;nt.clear();let r=n.started;return e.useProgram(r),e.uniform1i(e.getUniformLocation(r,"uBack"),0),e.uniform1i(e.getUniformLocation(r,"uFront"),1),e.uniform1i(e.getUniformLocation(r,"uAround"),2),e.uniform1i(e.getUniformLocation(r,"uFrostPic"),3),e.uniform1i(e.getUniformLocation(r,"uKeptPic"),6),Wt=n.ready={program:r,at:new Map,held:new Map,frostPassAt:e.getUniformLocation(r,"uFrostPass"),frostPassHeld:0,keptAt:e.getUniformLocation(r,"uKept"),reads:!1,origin:e.getUniformLocation(r,"uAt"),warm:!1}},$t=(n,r)=>{let u,c=1/0;for(let g of st.values()){if((g.parts&n)!==n||(g.parts^n)&$.face||!r(g))continue;let b=16*Pt(g.parts&~n&At)+Pt(g.parts&~n);b<c&&([u,c]=[g,b])}return u},Un=n=>(n.sync&&e.getSyncParameter(n.sync,e.SYNC_STATUS)===e.SIGNALED&&(e.deleteSync(n.sync),n.sync=null,nt.clear()),n.ready===null||!!n.ready?.warm&&!n.sync),Yn=n=>{let r=nt.get(n);if(r)return r;let u=$t(n,g=>!!g.ready&&Un(g))??$t(n,g=>!!g.ready);for(;!u?.ready&&(u=$t(n,g=>g.ready===void 0&&mn(g.started))??$t(n,g=>g.ready===void 0)??(st.has(n)?void 0:Rt(n)),!!u);)Fr(u);let c=u?.ready??(n&ft?Yn(Xe(n&~ft)):null);return c&&(nt.set(n,c),a&&rn(n)),c},ho=n=>{Wt!==n&&(Wt=n,e.useProgram(n.program))},k=(n,r)=>{let u=n.refraction,c=u&&!n.blob?.material?Math.max(0,u.blur??0)*Math.min(1,Math.max(.05,n.tune?.frostEdge??1))*r:0,g=c>=ue.sigma&&4*n.hx*n.hy*r*r>=ue.area?Math.min(ue.most,Math.floor(c/ue.texel)):0;return g>=2?g:0},zn=(n,r,u)=>{let c=n.refraction,g=0;n.face&&(g|=$.face),c?.tab&&(g|=$.tab),n.frame&&(g|=$.frame);let b=n.face?.bezel??0,i=b>0&&(n.face?.share??1)>=1;return!(i&&n.face?.kitLight===void 0)&&!(b>0&&(c?.tab?.lift??0)>0)&&(g|=$.lit),!i&&((c?.radial??0)>0||(c?.bezel?.depth??0)>0)&&(g|=$.bend),u&&(g|=$.pass),((n.droplet?.r??0)>0||n.droplets?.length)&&(g|=$.drops),n.blob&&(g|=$.blob),r&&(g|=$.near),Xe(g)},nn=[Tt,Tt&~ft],pn=new Set,mo=!1,kt=[],xe={wait:100,calm:1e3,most:4e3,last:2e3,tries:30,load:3e3},jn=0,rr=!1,ar=n=>!!$t(n,r=>r.ready!==null&&!(r.parts&~n&At)),po=n=>{let r=Fr(n);if(r){ho(r);for(let u of[e.TEXTURE2,e.TEXTURE1,e.TEXTURE0])e.activeTexture(u),e.bindTexture(e.TEXTURE_2D,He.front);e.viewport(0,0,1,1),e.drawArrays(e.TRIANGLES,0,3),n.sync=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0),e.flush(),r.warm=!0,nt.clear()}},Tn=0,Lo=0,sr=n=>{let{pointerType:r,buttons:u}=n;n.type==="pointermove"&&r==="mouse"&&!u?Lo=performance.now():Tn=performance.now()},Fo=["pointermove","pointerdown","touchmove","wheel","scroll","keydown"],go=n=>{for(let r of Fo)n?window.addEventListener(r,sr,{passive:!0,capture:!0}):window.removeEventListener(r,sr,{capture:!0})},gn=n=>nn.includes(n.parts),bo=0,Ar=()=>{let n=[...st.values()].filter(r=>r.sync||r.ready!==null&&!r.ready?.warm&&(bo<xe.tries||!gn(r)));return n.find(r=>r.sync)??n.find(r=>!gn(r)&&dt(r))??n.find(r=>!gn(r))??n[0]},bn=()=>a?nn.filter(n=>!st.has(n)):[],on=()=>[...it.keys()].some(n=>n.visible),Pr=!1,la=()=>!!document.getAnimations?.().some(n=>n.playState==="running"&&n.playbackRate!==0),Br,Kn=0,Dr=0,ir=!1,Bt=()=>{if(Be||on())return;if(jn){if(!rr||!kt.length)return;clearTimeout(jn)}jn=0;let n=Ar();if(n!==Br&&([Br,Kn]=[n,performance.now()]),ir!==!!n&&go(ir=!!n),!n&&!kt.length&&!bn().length)return;let r=()=>{if(jn=0,Be)return go(!1);if(on())return;if(document.hidden)return document.addEventListener("visibilitychange",Bt,{once:!0});le&&!le.sure&&mn(le.program)&&Le();let c=bn();if(kt.length){for(let g of kt.splice(0))ar(g)||Rt(g);e.flush()}else if(c.length&&[...st.values()].every(dt))c.forEach(Rt),e.flush();else{let g=performance.now(),b=Ar();if(b?.sync)Un(b);else if(b&&dt(b)){Dr||=g;let i=g-(gn(b)?Math.max(Tn,Lo):Tn)>xe.calm;i&&g-Kn>xe.calm&&!fn&&!la()?po(b):gn(b)?bo+=i?1:0:(i&&g-Kn>xe.most||!ur()&&g-Dr<xe.load&&!fn&&g-Tn>xe.wait)&&po(b)}}Bt()};rr=!kt.length&&!!n&&gn(n)&&!n.sync&&dt(n);let u=xe.calm+Math.max(Tn,Lo,Kn)-performance.now();jn=window.setTimeout(()=>{rr=!1,typeof requestIdleCallback=="function"?requestIdleCallback(r,{timeout:1e3}):r()},rr?u>0?u+xe.wait:xe.last:xe.wait)},rn=n=>{!kt.includes(n)&&!ar(n)&&kt.push(n),Bt()},Jn=n=>Xe(n.reduce((r,u)=>r|$[u],0)),lr=(n=["face","tab","lit"],r=!1)=>{let u=Jn(n);if(r)return rn(u);pn.add(u),!mo&&(mo=!0,queueMicrotask(()=>{mo=!1;let c=[...pn];if(pn.clear(),!Be){for(let g of[$.face,0]){let b=c.filter(E=>(E&$.face)===g),i=b.reduce((E,M)=>E|M,0);b.length&&!$t(i,E=>E.ready!==null)&&Rt(i)}ge.fade>0&&oe(),e.flush(),a&&c.forEach(rn),Bt()}}))},xn={most:2e4,after:5e3},it=new Map,Zn=new Map,Ao=!1,Qn=!1,Gr=n=>{n.type==="pointerdown"&&(Ao=!0);let r=n.target;if(r instanceof Node&&[...it.keys()].some(u=>ot(u)?.contains(r))&&(Qn=!0,ke()),Ao&&!it.size)for(let u of["pointerdown","keydown"])window.removeEventListener(u,Gr,{capture:!0})};for(let n of["pointerdown","keydown"])window.addEventListener(n,Gr,{passive:!0,capture:!0});let ur=()=>Ao||navigator.userActivation?.hasBeenActive!==!1,ua=n=>{if(!a||ur()||n.parts?.includes("frame"))return!1;let r=performance.getEntriesByType("navigation")[0];return!r?.loadEventEnd||performance.now()-r.loadEventEnd<xn.after},Po=n=>$t(n,r=>!!r.ready&&Un(r))??$t(n,r=>r.ready!==null),fe=n=>it.get(n)?.need??Jn(n.parts),cr=n=>{let r=Po(n);return!!r&&!Un(r)},Dt=()=>[...it.keys()].some(n=>n.visible&&cr(fe(n))),Ia=(n,r)=>{let u=it.get(n);return!u||!n.visible?!1:(u.since||=r||1,!Qn&&(cr(fe(n))||Dt())&&r-u.since<xn.most?!0:(it.delete(n),Zn.set(n,u),on()||Bt(),!1))},ca=(n,r)=>{let u=Zn.get(n);return!u||(Zn.delete(n),Qn||performance.now()-u.since>=xn.most)||(!Po(r)&&Rt(r)&&e.flush(),!cr(r)&&!Dt())?!1:(u.need=r,it.set(n,u),n.dirty=!0,ke(),!0)},fr=({at:n,program:r},u)=>(n.has(u)||n.set(u,e.getUniformLocation(r,u)),n.get(u)??null),vt=[],vn=[],ht=[],C=(n,r,u,c,g)=>{vn.push(n),ht.push(u===void 0?1:c===void 0?2:g===void 0?3:4),vt.push(r,u??0,c??0,g??0)},fa=n=>{let{held:r}=n;for(let u=0;u<vn.length;u++){let c=u*4,g=vt[c],b=vt[c+1],i=vt[c+2],E=vt[c+3],M=r.get(vn[u]);if(M&&M[0]===g&&M[1]===b&&M[2]===i&&M[3]===E)continue;M?[M[0],M[1],M[2],M[3]]=[g,b,i,E]:r.set(vn[u],M=[g,b,i,E]);let U=fr(n,vn[u]);U&&(ht[u]===1?e.uniform1f(U,g):ht[u]===2?e.uniform2f(U,g,b):ht[u]===3?e.uniform3f(U,g,b,i):e.uniform4f(U,g,b,i,E))}},Bo=new WeakMap,mt=new Set,Ke={step:256,most:2e6,side:2048,patience:12,rest:1e3,fit:64,spare:1/3},In=[],O={x:0,y:0,row:0},Ee=[],ve=0,Oe=0,$e=null,Ue=!1,lt=!1,yt=n=>{n.canvas.shows={}},qt=()=>{for(let{v:n,x:r,y:u,w:c,h:g,only:b}of In){delete n.canvas.settle,yt(n),n.ctx.clearRect(0,0,c,g);for(let i of b)n.ctx.drawImage(t,r+i.x,t.height-u-g+i.y,i.w,i.h,i.x,i.y,i.w,i.h)}In.length=0,O.x=O.y=O.row=0},Hn=(n,r)=>{Ue||=n>t.width||r>t.height,t.width!==n&&(t.width=n),t.height!==r&&(t.height=r)},Vt=(n,r=Ke.step)=>Math.ceil(n/r)*r,an=(n,r)=>Hn(Math.max(t.width,Vt(n)),Math.max(t.height,Vt(r))),Yt=(n,r=1,u=t.width,c=Ke.step)=>{let g=0,b=u;for(let U=0;U<n.length;U+=2)g+=n[U]*n[U+1]*r,b=Math.max(b,n[U]);b=Vt(Math.max(b,Math.min(Ke.side,Math.sqrt(g))),c);let i=0,E=0,M=0;for(let U=0;U<n.length*r;U+=2){let Y=U%n.length;i+n[Y]>b&&(E+=M,i=M=0),i+=n[Y],M=Math.max(M,n[Y+1])}return{w:b,h:Math.min(E+M,Ke.side,Math.floor(Ke.most/b/c)*c)}},dr=()=>{let n=[...mt].filter(c=>c.visible&&Bo.get(c)?.clear===!1).map(({canvas:c})=>({w:c.width,h:c.height,b:c.getBoundingClientRect()})),r=[],u=0;for(;n.length;){let c=n.splice(-1),g=0;for(let{w:b,h:i,b:E}of c){g+=b*i;for(let M=n.length;M--;){let U=n[M].b;U.left<E.right&&U.right>E.left&&U.top<E.bottom&&U.bottom>E.top&&c.push(...n.splice(M,1))}}g<=u||(u=g,r=c.flatMap(({w:b,h:i})=>[b+b%2,i+i%2]))}return r},yn=(n,r)=>{let u=n+n%2,c=r+r%2;if(Ee.push(u,c),O.x+u>t.width&&(O.y+=O.row,O.x=O.row=0),u>t.width||O.y+c>t.height){if(In.length&&(qt(),++ve>1&&!Ne)){let{w:b,h:i}=Yt(Ee,2);an(b,i)}O.x=O.y=O.row=0,an(u,c)}In.length||e.invalidateFramebuffer(e.FRAMEBUFFER,[e.COLOR]);let g={x:O.x,y:O.y};return O.x+=u,O.row=Math.max(O.row,c),g},hr=n=>{qt(),ve&&n&&($e=Yt(Ee)),Ue&&!n&&(lt=!0),Ue=!1,Oe=ve?Oe+1:0,$e&&Oe>=Ke.patience&&(an($e.w,$e.h),$e=null),ve=Ee.length=0},Gt=0,sn=()=>{if(Gt=0,Be||fn)return;let n=2,r=2,u=new Set;for(let{canvas:c}of mt)n=Math.max(n,c.width),r=Math.max(r,c.height),u.add(`${c.width}x${c.height}`);if(lt&&mt.size){let c=Yt(dr(),1,n,Ke.fit),g=Vt(Math.max(r,c.h),Ke.fit);(!(c.w<=t.width&&g<=t.height)||c.w*g<t.width*t.height*(1-Ke.spare))&&Hn(c.w,g)}else $e&&an($e.w,$e.h);$e=null,lt=Ue=!1,(!mt.size||t.width*t.height>Ke.most&&Vt(n)*Vt(r)<=Ke.most)&&Hn(Vt(n),Vt(r));for(let[c,g]of T)if(!u.has(g.of)){for(let b of[g.back,g.front])b&&(b.canvas.width=b.canvas.height=0);T.delete(c)}for(let[c,g]of S)Bo.get(c)?.clear&&(e.deleteTexture(g.back.tex),e.deleteTexture(g.front.tex),S.delete(c));for(let c of _e.keys())Lt(c);for(let c of J.values())if(!c.since)for(let g of[c.was,c.next])e.deleteTexture(g.tex),g.tex=null,g.w=g.h=0;if(!mt.size){for(let c of[x.clear,x.face,H])c.canvas.width=c.canvas.height=1;X.width=X.height=1,N.tex&&e.deleteTexture(N.tex),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,He.front),N.tex=null,N.w=N.h=0}},eo=()=>{Gt||(Gt=window.setTimeout(sn,Ke.rest))},jt=window.matchMedia("(prefers-reduced-motion: reduce)"),Be=!1,mr=document.createElement("canvas");mr.width=mr.height=1;let xo=mr.getContext("2d",{willReadFrequently:!0}),Ha=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,vo=new Map,Nr=n=>{if(!xo)return[1,1,1,1];let r=Ha.test(n)&&!/currentcolor/i.test(n),u=r?vo.get(n):void 0;if(u)return[u[0],u[1],u[2],u[3]];let c=document.createElement("span");c.style.color=n,document.body.appendChild(c);let g=getComputedStyle(c).color;c.remove(),xo.clearRect(0,0,1,1),xo.fillStyle=g,xo.fillRect(0,0,1,1);let[b,i,E,M]=xo.getImageData(0,0,1,1).data;return r&&(vo.size>400&&vo.clear(),vo.set(n,[b/255,i/255,E/255,M/255])),[b/255,i/255,E/255,M/255]},we={x:0,y:0,active:!1,moved:!1,slid:!1,mix:0},De={x:0,y:0,over:null,id:-1},Ct=new Map,Je=!1,ot=n=>n.canvas.parentElement,Or=n=>!!n.blob&&Math.abs(De.x-(n.sx-n.bodyX+n.blob.x))<=n.blob.hx&&Math.abs(De.y-(n.sy+n.blob.y))<=n.blob.hy,Ur=(n,r)=>{if((Math.abs(De.x-r.sx)>r.hx||Math.abs(De.y-r.sy)>r.hy)&&!Or(r))return!1;if(r.free)return!0;let u=ot(n);return!!u&&De.over instanceof Node&&u.contains(De.over)&&!u.matches(':disabled, [data-disabled], [aria-disabled="true"]')},da=n=>{let r=ot(n);for(let[u,c]of Ct){let g=ot(u);if(u!==n&&!c.free&&u.visible&&r&&g&&g!==r&&r.contains(g)&&Ur(u,c))return!1}return!0},ha=n=>{let r=Ct.get(n);return!r||n.follows||r.free||r.lent||r.press||r.key||we.mix>0||J.get(n)?.due?!1:!(De.over instanceof Node&&ot(n)?.contains(De.over))},Ze=(n,r,u)=>{let c=Ct.get(n);if(!c)return!1;let g=c.press||c.key,b=Ft.on&&g?Ft.press:0;if(u){let i=c.glow.x!==b;return c.glow.x=b,c.glow.v=0,i}return Ht(c.glow,b,g?{omega:2*Math.PI/Math.max(Ft.rise,.01),zeta:q(1-Ft.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(Ft.fade,.01),zeta:1},r)},Do=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",pt=new Map,gt=(n,r=!1)=>{if(r)return{...gt(n),..._l};if(n<=0)return Zr;if(n>=1)return os;let u={...Zr};for(let c of Object.keys(u))u[c]=We(Zr[c],os[c],n);return u},Go=(n,r,u,c,g,b=!1,i=!1)=>{let E=ot(n);if(!E)return null;let M=pt.get(n);M||pt.set(n,M={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});let U=E.getBoundingClientRect();M.glow.x<.08&&(M.spread.x=M.spread.v=0),M.x=r===void 0?0:q(r-(U.left+U.width/2),-U.width/2,U.width/2),M.y=u===void 0?0:q(u-(U.top+U.height/2),-U.height/2,U.height/2),M.choice=!!c,M.halo=b,M.brief=i,M.height=(c??g??E).offsetHeight,M.small=c?0:1-Bn(2,2.4,(g??E).offsetWidth/Math.max(M.height,1));let Y=gt(M.small,M.brief),Q=n.button===!0?1:n.flash??1;return M.level=Math.min(Math.max(M.glow.x,0)+(c?Y.select:Q),Y.stack*Q),M.hold=Y.hold,ke(),M},zr=(n,r,u)=>{let c=pt.get(n);if(!c)return!1;if(u){let U=c.glow.x!==0;return c.glow.x=c.glow.v=c.spread.x=c.spread.v=c.hold=0,U}let g=c.by!==-1||c.key||c.hold>0,b=c.hold>0;c.hold=Math.max(0,c.hold-r);let i=gt(c.small,c.brief),E=Ht(c.glow,g?c.level:0,{omega:g?i.riseSpeed:i.fadeSpeed,zeta:1},r),M=Ht(c.spread,g||c.glow.x>.004?1:0,{omega:i.spreadSpeed,zeta:1},r);return b||E||M&&c.glow.x>.004},Ir=n=>{let r=pt.get(n);if(!r||r.glow.x<=.004)return;let u=gt(r.small,r.brief),c=Math.max(.5,n.grow??1),g=q(r.spread.x),b=r.choice?u.selectReach+u.selectSpread*g:u.reach+u.spread*g;return{x:r.x/c,y:r.y/c,r:r.height*b,amount:Math.max(0,r.glow.x)*u.amount,blob:1,halo:r.halo?{around:"body",amount:u.halo}:void 0}},Kt=new Map,yo=n=>{let r=Kt.get(n);return r||Kt.set(n,r={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),r},wo=(n,r)=>{let u=n.getBoundingClientRect();return{x:u.left+u.width/2-r.x.x,y:u.top+u.height/2-r.y.x}},Hr=(n,r)=>{r.by=null,n.held=!1},Xr=(n,r,u)=>{let c=Kt.get(n);if(!c&&n.grow===void 0)return!1;let g=ot(n);if(!g)return!1;let b=c??yo(n);b.by&&(n.pull!==!0||!Ge.on)&&Hr(n,b);let i=1,E=1,M=!1;if(u)b.x.x=b.x.v=b.y.x=b.y.v=b.driftX=b.driftY=0;else if(b.by||b.x.x!==0||b.y.x!==0||b.x.v!==0||b.y.v!==0||b.driftX!==0||b.driftY!==0){let ne=Math.max(g.offsetWidth,1),et=Math.max(g.offsetHeight,1),Ae=Math.max(ne,et),qe=Ae<=Ge.smallUntil,Cn=0,zt=0,Te=b.by;if(Te){let de=wo(g,b),Wn=qe?Te.nowX-Te.x-(de.x-Te.cx):Te.nowX-q(Te.nowX,de.x-ne/2,de.x+ne/2),xr=qe?Te.nowY-Te.y-(de.y-Te.cy):Te.nowY-q(Te.nowY,de.y-et/2,de.y+et/2),So=qe?Ge.smallReach+Ge.smallReachPerPx*Ae:Math.min(Ge.reachMax,Ge.reach+Ge.reachPerPx*Ae);Cn=oi(Wn,So,Ge.resistance),zt=oi(xr,So,Ge.resistance),r>0&&(b.driftX+=((de.x-Te.lastX)/r-b.driftX)*Math.min(1,r*Ge.driftIn),b.driftY+=((de.y-Te.lastY)/r-b.driftY)*Math.min(1,r*Ge.driftIn)),Te.lastX=de.x,Te.lastY=de.y}else b.driftX=Math.abs(b.driftX)<1?0:b.driftX*Math.exp(-r*Ge.driftOut),b.driftY=Math.abs(b.driftY)<1?0:b.driftY*Math.exp(-r*Ge.driftOut);let Mt=Te?{omega:2*Math.PI/(Ge.follow+Ge.followPerPx*Te.size),zeta:1}:{omega:2*Math.PI/Ge.release,zeta:1-Ge.releaseBounce},at=Ht(b.x,Cn,Mt,r),Ln=Ht(b.y,zt,Mt,r),dn=qe?Ge.smallStretchMax:Ge.stretchMax,ro=(de,Wn,xr)=>Math.min(dn,Ge.stretch*Math.abs(de.x)/Wn+Ge.stretchPerSpeed*Math.abs(de.v)+Ge.stretchPerDrift*Math.abs(xr)),Wo=ro(b.x,ne,b.driftX),It=ro(b.y,et,b.driftY);i=(1+Wo)/Math.sqrt(1+It),E=(1+It)/Math.sqrt(1+Wo),M=!!Te||at||Ln||b.driftX!==0||b.driftY!==0}let U=Math.abs(b.x.x)>.01||Math.abs(b.y.x)>.01,Y=`${b.x.x.toFixed(3)}px`,Q=`${b.y.x.toFixed(3)}px`,G=U?b.own?`calc(${b.own[0]} + ${Y}) calc(${b.own[1]??"0px"} + ${Q})`:`${Y} ${Q}`:"",I=n.grow??1,B=Math.abs(i-1)<1e-4&&Math.abs(E-1)<1e-4,j=B?I===1?"":I.toFixed(4):`${(I*i).toFixed(5)} ${(I*E).toFixed(5)}`;(G!==b.moved||j!==b.scaled)&&(M=!0),G!==b.moved&&(g.style.translate=b.moved=G),j!==b.scaled&&(g.style.scale=b.scaled=j);let re=n.pulled??(n.pulled={x:0,y:0,sx:1,sy:1});return re.x=U?b.x.x:0,re.y=U?b.y.x:0,re.sx=B?1:i,re.sy=B?1:E,M},pr=n=>{let r=we.x-n.screenX,u=we.y-n.screenY,c=Math.hypot(r,u),g=n.cursorLight||n.face?.follow?we.mix:0;return{aim:g>0&&c>.5?Math.round(Math.atan2(u,r)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:g}},ma=(n,r)=>{let u=Ft.on&&r.pointerLight!==!1?q(n.glow.x):0;if(u<=0)return null;let c=.2126*r.surface[0]+.7152*r.surface[1]+.0722*r.surface[2],g=n.onBlob&&n.blob?Math.max(n.blob.hx,n.blob.hy):Math.max(r.hx,r.hy),b=q(Ft.size*2*g,Ft.sizeMin,Math.max(Ft.sizeMin,Ft.sizeMax));return[n.x,n.y,b,u*q(We(Ft.strengthDark,Ft.strength,Bn(.25,.6,c)))]},he=4,gr=Array.from({length:he},(n,r)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(u=>`${u}[${r}]`)),br=Array.from({length:he},(n,r)=>`uNearPair[${r}]`),to=gr[0].length*4+2,Wr=n=>n.refraction?n.strength*Math.max(0,n.tune?.mirror??1)*q((1-(n.face?.kitLight??n.refraction.frost))/.4):0,pa=n=>{let r=n.reflection?q(n.reflection.height*ge.reach,ge.reachMin,Math.max(ge.reachMin,ge.reachMax)):0;return{deep:Math.max(.01,ge.depth)*Math.max(1,Math.min(n.hx,n.hy,r||1/0)),reach:Wr(n)>0&&n.reflection?r:0,soft:Math.max(0,ge.soft)*r}},$r=28,qr=new Set,Jt=new Map,Vr=new Set,No=!1,Re=(n,r)=>{let u=ot(n);if(!u||!r||r.width<2||r.height<2)return null;let c=r.scale&&r.scale>0?r.scale:1,g=Math.max(0,Math.min(r.radius,r.hx-.5,r.hy-.5)),b=r.refraction?(r.band??0)*r.unit:0;return{v:n,m:r,host:u,g:c,sx:r.screenX,sy:r.screenY,x:r.screenX+r.bodyX*c,y:r.screenY,hx:Math.max(r.hx,.5*r.unit)*c,hy:Math.max(r.hy,.5*r.unit)*c,r:g*c,fr:Math.min(Math.max(g,b),Math.max(0,Math.min(r.hx,r.hy)-.5))*c,rest:wr*r.unit*c,du:r.unit*c}},Zt=n=>n.dialog===void 0?n.dialog=n.host.closest('dialog, [role="dialog"], [role="alertdialog"]'):n.dialog,Qe=n=>Number.parseInt(getComputedStyle(n).zIndex)||0,ln=(n,r,u,c,g)=>{let b=1/n.du,i=r.m,E=i.refraction,M=i.border?Math.max(0,i.borderWidth??1):0,U=i.border??i.color;g.push((r.x-n.sx)*b,(r.y-n.sy)*b,r.hx*b,r.hy*b),g.push(r.r*b,r.fr*b,Math.max(u*b,.001),Math.max(i.bevel,2)*r.du*b),g.push(i.color[0],i.color[1],i.color[2],E?q(E.frost):0),g.push(U[0],U[1],U[2],M>0?q(i.borderAlpha??1):0),g.push((E?.refract??0)*r.du*b,E?1:0,M*r.g*b,pr(i).aim),g.push(i.shadow*i.strength,i.shadowSoftness*r.du*b,i.shadowOffset*r.du*b,r.du*b);let Y=pa(i),Q=Wr(n.m);g.push(Y.deep*r.g*b,Y.reach*r.g*b,Y.soft*r.g*b,Q>0?Wr(i)/Q:0);let G=i.glow??Ir(r.v);G?g.push((r.sx+G.x*r.g-n.sx)*b,(r.sy+G.y*r.g-n.sy)*b,G.r*r.g*b,Math.max(0,G.amount)):g.push(0,0,1,0);let I=Ct.get(r.v),B=I?ma(I,i):null;B?g.push((r.sx+B[0]*r.g-n.sx)*b,(r.sy+B[1]*r.g-n.sy)*b,B[2]*r.g*b,B[3]):g.push(0,0,1,0);let[j,re]=[Qe(n.host),Qe(r.host)];g.push((j!==re?re>j:n.host.compareDocumentPosition(r.host)&Node.DOCUMENT_POSITION_FOLLOWING)?1:0,c)},un=n=>{let r=[],u=new Set;for(let i of mt){if(i.button!==!0||!i.visible)continue;u.add(i);let E=n.get(i);E===void 0&&n.set(i,E=i.lens(!1));let M=Re(i,E);M&&r.push(M)}Vr=u;let c=new Set,g=new Set,b=new Set;for(let i of r){let E=[];for(let I of r){if(I===i)continue;let B=rs(Math.min(i.rest,I.rest));if(B<=0)continue;let j=Math.max(Math.abs(I.x-i.x)-i.hx-I.hx,Math.abs(I.y-i.y)-i.hy-I.hy);if(j>=Math.max(B,$r)||Zt(i)!==Zt(I)||i.host.contains(I.host)||I.host.contains(i.host))continue;if(j<$r){let ne=zn(i.m,!0,!1);qr.has(ne)||(qr.add(ne),rn(ne))}let re=B*(1-Bn(.5,1,j/B));re>.05&&E.push({b:I,gap:j,k:re,join:(1-Bn(B/4,B/2,j))*q(qn.light)})}E.sort((I,B)=>I.gap-B.gap);let M=E.length?it.get(i.v):void 0;M&&(M.need=zn(i.m,!0,k(i.m,Math.min(window.devicePixelRatio||1,2))>0),!Po(M.need)&&Rt(M.need)&&e.flush());let U=[],Y=[];for(let{b:I,k:B,join:j}of E.slice(0,he))ln(i,I,B,j,U),Y.push(I.host);let Q=Jt.get(i.v);((Q?.length??0)!==U.length||U.some((I,B)=>I!==Q[B]))&&c.add(i.v),U.length?(Jt.set(i.v,U),b.add(i.v)):Jt.delete(i.v);let G=i.v.near??[];(G.length!==Y.length||Y.some(I=>!G.includes(I)))&&(i.v.near=Y.length?Y:void 0,g.add(i.v))}for(let i of[...Jt.keys()])b.has(i)||(Jt.delete(i),c.add(i));return{changed:c,regrouped:g}},cn={grain:32,most:.85},Rn=(n,r,u,c,g,b)=>{let i=r.refraction;if(!i?.part||b||i.tab||(i.blur??0)>0||(i.radial??0)>0||i.bezel&&i.bezel.depth>0||i.magnify<=-1||r.blob||r.droplet&&r.droplet.r>0||r.droplets?.length||n.button===!0&&qn.on&&Jt.get(n)?.length)return null;let E=r.unit,M=i.magnify>=0?1:1/(1+i.magnify),U=Math.max(r.hx,E/2)+2,Y=Math.max(r.hy,E/2)+2,Q=Math.abs(i.refract)*(1+.35*Math.abs(i.dispersion))*E,G=Math.log2(Math.max(E*u/2.27,.001)),I=Math.max(i.blurCenter,i.blurEdge)+G;if(r.face){let qe=Math.max(0,r.face.frost??0);Q=Math.max(Q,Math.max(16,Math.min(U,Y)/2)+2.5*qe),I=Math.max(I,Math.log2(Math.max(qe*.8*u,1))-.5,Math.max(G,0)+1.4)}let B=2**(Math.ceil(Math.max(I,0))+2)+4,j=(qe,Cn,zt)=>{let Te=Math.max(0,Math.floor(q(qe*u,0,zt)-B)),Mt=Math.min(zt,Math.ceil(q(Cn*u,0,zt)+B)),at=Math.min(zt,Math.ceil((Mt-Te)/cn.grain)*cn.grain);return[Math.max(0,Math.min(Te,zt-at)),at]},[re,ne]=j(r.cx+Math.min(0,M*(r.bodyX-U))-Q,r.cx+Math.max(0,M*(r.bodyX+U))+Q,c),[et,Ae]=j(r.cy-M*Y-Q,r.cy+M*Y+Q,g);return ne*Ae<cn.most*c*g?{x:re,y:et,w:ne,h:Ae}:null},Qt=(n,r)=>!n||!!r&&n.x<=r.x&&n.y<=r.y&&n.x+n.w>=r.x+r.w&&n.y+n.h>=r.y+r.h,rt={pad:3,most:.85},se=(n,r,u,c,g,b)=>{if(g||b||n.blob||n.droplet&&n.droplet.r>0||n.droplets?.length)return null;let i=n.unit,E=Math.max(n.hx/i,.5),M=Math.max(n.hy/i,.5),U=E,Y=M,Q=M;if(n.face){let Ae=(2.6*n.face.shadow.sigma+n.face.shadow.y+3)/i;U=E+Ae,Y=M+Ae,Q=M+Ae}if((!n.face||(n.face.share??1)<1)&&n.shadow*n.strength>0){let Ae=n.shadowSoftness,qe=n.shadowOffset;if(!(Ae>0)||!Number.isFinite(qe))return null;U=Math.max(U,E+1.5*Ae),Y=Math.max(Y,M+Math.max(0,Ae-qe,1.5*Ae-1.6*qe)),Q=Math.max(Q,M+Math.max(0,Ae+qe,1.5*Ae+1.6*qe))}let G=i*r,I=(n.cx+n.bodyX)/i,B=n.cy/i,j=Math.max(0,Math.floor((I-U)*G)-rt.pad),re=Math.min(u,Math.ceil((I+U)*G)+rt.pad),ne=Math.max(0,Math.floor((B-Y)*G)-rt.pad),et=Math.min(c,Math.ceil((B+Q)*G)+rt.pad);return re>j&&et>ne&&(re-j)*(et-ne)<rt.most*u*c?{x:j,y:ne,w:re-j,h:et-ne}:null},kn=(n,r,u)=>{let c=(g,b,i)=>q(Math.round(g*u),b,b+i);return n.map(g=>{let b=c(g.x,r.x,r.w),i=c(g.y,r.y,r.h);return{x:b,y:i,w:c(g.x+g.w,r.x,r.w)-b,h:c(g.y+g.h,r.y,r.h)-i}}).filter(g=>g.w>0&&g.h>0)},bt={after:3,most:25e5},_e=new Map,wt=e.createFramebuffer(),Nt=new Set(["uFaceAim","uLightDir","uLightMix","uGlow","uGlowHalo","uGlowBlob","uLight","uAroundBox","uAroundScale","uReach",...gr.flatMap(n=>n.filter(r=>/Glow|Light/.test(r)))]),no=new Set([...gr.flatMap(n=>n.filter(r=>/Look/.test(r)))]),wn=n=>{if(n.length!==vt.length)return!1;for(let r=0;r<vn.length;r++){let u=r*4;if(!(n[u]===vt[u]&&n[u+1]===vt[u+1]&&n[u+2]===vt[u+2]&&(n[u+3]===vt[u+3]||no.has(vn[r])))&&!Nt.has(vn[r]))return!1}return!0},Lt=n=>{let r=_e.get(n);r&&(e.bindFramebuffer(e.FRAMEBUFFER,wt),e.framebufferTextureLayer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,null,0,0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.activeTexture(e.TEXTURE6),e.bindTexture(e.TEXTURE_2D_ARRAY,Xt),e.deleteTexture(r.tex),_e.delete(n))},Se=(n,r,u,c,g,b)=>{let i=b>0||!!r.blob||(r.droplet?.r??0)>0||!!r.droplets?.length,E=Math.max(r.hx,r.unit/2),M=Math.max(r.hy,r.unit/2),U=re=>Math.max(0,2*Math.floor(re/2)-2),Y=i?0:U((r.cx+r.bodyX-E)*u),Q=i?0:U(g-(r.cy+M)*u),G=(i?c:Math.min(c,Math.ceil((r.cx+r.bodyX+E)*u)+2))-Y,I=(i?g:Math.min(g,Math.ceil(g-(r.cy-M)*u)+2))-Q;if(!(G>0&&I>0))return;let B=_e.get(n);if(B&&(B.w!==G||B.h!==I))Lt(n);else if(B)return B.x=Y,B.y=Q,B;let j=G*I;for(let re of _e.values())j+=re.w*re.h;if(!(j>bt.most))return B={tex:e.createTexture(),x:Y,y:Q,w:G,h:I,colours:0},e.activeTexture(e.TEXTURE6),e.bindTexture(e.TEXTURE_2D_ARRAY,B.tex),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texStorage3D(e.TEXTURE_2D_ARRAY,1,e.RGBA8,G,I,3),_e.set(n,B),B},_n=(n,r,u,c,g=!1,b=!1)=>{if(Be)return;n.canvas.settle&&qt();let i=c!==void 0?c:n.lens(r),E=Bo.get(n);if(E||Bo.set(n,E={sent:[],box:"",still:0}),!i||i.width<2||i.height<2){E.clear||(yt(n),n.ctx.clearRect(0,0,n.canvas.width,n.canvas.height)),E.clear=!0,E.sent.length=0;return}if(!n.parts&&!Qn&&on())return Qn=n.dirty=!0,ke();let M=Math.min(window.devicePixelRatio||1,2);if(Zn.has(n)&&ca(n,zn(i,n.button===!0&&!!Jt.get(n)?.length,k(i,M)>0)))return;let U=`${i.left}|${i.top}|${i.width}|${i.height}`;if(U!==E.box){E.box=U;let _=n.canvas.style;_.left=`${i.left}px`,_.top=`${i.top}px`,_.width=`${i.width}px`,_.height=`${i.height}px`}let Y=Math.max(2,Math.round(i.width*M)),Q=Math.max(2,Math.round(i.height*M));(n.canvas.width!==Y||n.canvas.height!==Q)&&(yt(n),n.canvas.width=Y,n.canvas.height=Q,E.sent.length=0);let G=i.unit,I=i.refraction,B=!0,j,re,ne=!1,et=!!I&&I.front!==!1&&I.paint.length>1,Ae=V(i,M),qe=I?.part?Rn(n,i,M,Y,Q,Ae):null;if(I){j=S.get(n),j||S.set(n,j={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null,levels:!1,near:-1/0});let _=performance.now(),Ye=j.w===Y&&j.h===Q&&j.skip===Ae,xt=Qt(j.held,qe);we.active&&Math.abs(we.x-i.screenX)<=i.width/2+P.reach&&Math.abs(we.y-i.screenY)<=i.height/2+P.reach&&(j.near=_);let tn=b&&_-j.near>P.after;if(B=!u&&Ye&&xt&&(g||tn||_-j.at<D),!B){let An=Ae?Math.max(2,Math.ceil(Y/2**Ae)):Y,Pn=Ae?Math.max(2,Math.ceil(Q/2**Ae)):Q,tt=A(An,Pn,et?Y:0,et?Q:0,`${Y}x${Q}`);tt.back.ctx.setTransform(1,0,0,1,0,0),tt.back.ctx.clearRect(0,0,An,Pn),Ae?tt.back.ctx.setTransform(An/i.width,0,0,Pn/i.height,0,0):tt.back.ctx.setTransform(M,0,0,M,0,0),et&&tt.front&&(tt.front.ctx.setTransform(1,0,0,1,0,0),tt.front.ctx.clearRect(0,0,Y,Q),tt.front.ctx.setTransform(M,0,0,M,0,0));let Kr=Ye&&xt&&(!et||!!j.front.tex&&j.front.w===Y&&j.front.h===Q),Yo=I.paint(tt.back.ctx,(tt.front??h).ctx,Kr);B=(Yo===!1||Yo==="same")&&Ye&&xt,Yo==="same"&&(j.at=_),B||(re=tt,ne=et&&!(Kr&&Yo==="back"),j.w=Y,j.h=Q,j.skip=Ae,j.at=_)}}vt.length=vn.length=ht.length=0;let Cn=I?q((1-(i.face?.kitLight??I.frost))/.4):0,zt=i.strength*Math.max(0,i.tune?.mirror??1)*Cn,Te=!!i.face&&i.face.kitLight===void 0,Mt=Te||zt>.001?i.reflection:void 0;if(r&&i.reflection&&!Mt){let _=J.get(n);_&&(_.due=!0)}let at,Ln=!1,dn,ro=-1;if(Mt){let _=J.get(n);_||(ge.fade>0&&oe(),J.set(n,_={pic:{tex:null,w:0,h:0},was:{tex:null,w:0,h:0},next:{tex:null,w:0,h:0},since:0,over:0,even:!1,dx:0,dy:0,glance:null,w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1})),dn=_;let Ye=_,xt=q(Mt.height*ge.reach,Te?84:ge.reachMin,Math.max(ge.reachMin,ge.reachMax,Te?84:0)),tn=Math.max(2,Math.ceil((i.width+2*xt)*ee)),An=Math.max(2,Math.ceil((i.height+2*xt)*ee)),Pn=performance.now();if((r||Mt.live&&u||_.w!==tn||_.h!==An||_.reach!==xt)&&(_.due=!0),!(_.due&&_.w&&n.around==="moving"&&!Mt.live)){if(_.due&&_.w&&Ne&&!Mt.live&&Pn-_.at<Fe)_.busy=!0;else if(_.due&&_.w&&Pn-_.at<be)_.timer||(_.timer=window.setTimeout(()=>{Ye.timer=0,J.get(n)===Ye&&(n.repaint=!0,ke())},be-(Pn-_.at)));else if(_.due){_.due=!1,(H.canvas.width!==tn||H.canvas.height!==An)&&(H.canvas.width=tn,H.canvas.height=An);let tt=H.ctx;tt.setTransform(1,0,0,1,0,0),tt.clearRect(0,0,tn,An),tt.setTransform(ee,0,0,ee,xt*ee,xt*ee),Mt.paint(tt,xt),at=_,_.since&&Pn-_.since>=_.over&&ce(_);let Kr=Math.max(0,Mt.live?Math.min(ge.fade,be):ge.fade),Yo=_.pic.tex!==null&&_.w===tn&&_.h===An&&_.reach===xt,qa=Kr>0?Me(H.canvas):null;Yo&&qa&&_.glance&&Pe(qa,_.glance)&&oe()?(Ln=!0,_.since=Pn,_.over=Kr,_.even=!!Mt.live,_.dx=(i.left-_.left)*ee/tn,_.dy=-(i.top-_.top)*ee/An):Yo||(_.since=0),_.glance=qa,_.w=tn,_.h=An,_.at=Pn,_.left=i.left,_.top=i.top,_.reach=xt,R.push(_),B=!1}}if(_.since){B=!1;let tt=(Pn-_.since)/_.over;ro=tt>=1?1:_.even?tt:.5-.5*Math.cos(Math.PI*tt),tt<1&&ie.add(n)}C("uAroundBox",(_.left-i.left-_.reach)/G,(_.top-i.top-_.reach)/G,_.w/ee/G,_.h/ee/G),C("uAroundScale",ee*G),C("uReach",xt/G)}else C("uAroundBox",0,0,1,1),C("uAroundScale",1),C("uReach",0);C("uTextured",I?1:0),C("uRefract",I?.refract??0),C("uMag",I?.magnify??0),C("uDisp",I?.dispersion??0),C("uBlurCenter",I?.blurCenter??0),C("uBlurEdge",I?.blurEdge??0),C("uBlurShift",Math.log2(Math.max(G*M/2.27,.001))),C("uFrost",I?.frost??0),C("uBackSkip",Ae),C("uFrostBlur",Math.max(0,I?.blur??0)/G),C("uFrostMix",q(I?.blurMix??1));let Wo=Math.max(0,I?.radial??0);C("uRadial",Wo&&Wo*window.innerWidth/G,Wo&&Wo*window.innerHeight/G);let It=I?.bezel&&I.bezel.depth>0?I.bezel:void 0;C("uBezel",It?It.depth/G:0,It?It.bend/G:0,It?q(It.zoom??1,.25,8):1,It?Math.max(0,It.split??0):0),C("uBezelShine",It?q(It.shine??0):0);let de=i.face;if(de||I?.tab||i.frame){let _=i.frame;C("uFrame",_?.shine??0,_?.sheen??0,_?.hairline??0,_?.hairlineCap??0),C("uFrameOn",q(_?.body??0),_?1:0),C("uTab",I?.tab?.lift??0,I?.tab?.size??0,I?.tab?.zoom??1,I?.tab?.dark?1:0),C("uFace",de?.lift??0,de?.gain??0,de?.curve??0,de?.saturation??0),C("uFaceBend",de?.bezel??0,de?.pull??0,q(de?.dim??0),de?.gamma??1),C("uFaceLight",de?.shine??0,de?.sheen??0,de?.hairline??0,de?.hairlineCap??0),C("uFaceMore",q(de?.share??1),Math.max(0,de?.frost??I?.blur??0)/G,Math.max(1,de?.spread??3)/G);let Ye=de?.tint;C("uFaceTint",Ye?.color[0]??0,Ye?.color[1]??0,Ye?.color[2]??0,q(Ye?.alpha??0)),C("uFaceMade",de?.split??0,de?.squircle?1:q(_?.body??0)),C("uFaceAim",de?.kitLight!==void 0?-1:(de?.follow??0)*pr(i).mix),C("uFaceCast",de?.shadow.y??0,de?.shadow.sigma??1,de?.shadow.alpha??0,I?.tab?.px??1)}C("uCssPx",1/G),C("uSize",Y,Q),C("uRoom",Math.max(0,i.room?.x??0)*M,Math.max(0,i.room?.top??0)*M),C("uUnit",G*M),C("uDevicePx",1/(G*M)),C("uCenter",i.cx/G,i.cy/G),C("uHalf",Math.max(i.hx/G,.5),Math.max(i.hy/G,.5));let Wn=Math.max(0,Math.min(i.radius,i.hx-.5,i.hy-.5)/G);C("uRadius",Wn);let xr=I?It?It.depth/G:i.band??0:0;C("uBand",xr);let So=_=>Math.min(Math.max(_,xr),Math.max(0,(Math.min(i.hx,i.hy)-.5)/G));C("uFieldRadius",So(Wn));let[As,Ps,Bs,Ds]=i.corners?i.corners.map(_=>Math.max(0,Math.min(_,i.hx-.5,i.hy-.5)/G)):[Wn,Wn,Wn,Wn];C("uCorners",As,Ps,Bs,Ds),C("uFieldCorners",So(As),So(Ps),So(Bs),So(Ds)),C("uBodyX",i.bodyX/G),C("uDrop",(i.droplet?.x??0)/G,(i.droplet?.r??0)/G,(i.droplet?.k??0)/G);let vr=i.droplets,Gs=vr?Math.min(ri.length,vr.length):0;C("uDropCount",Gs);for(let _=0;_<Gs;_++)C(ri[_],vr[_].x/G,vr[_].y/G,vr[_].r/G,vr[_].k/G);let Et=i.blob;C("uBlob",(Et?.x??0)/G,(Et?.y??0)/G,(Et?.hx??0)/G,(Et?.hy??0)/G),C("uBlobShape",(Et?.r??0)/G,(Et?.k??0)/G),C("uBlobNeck",(Et?.neck?.x??0)/G,(Et?.neck?.w??0)/G),C("uBlobFade",Et?.fade?.amount??0,Et?.fade?.reach??.5);let $n=Et?.material;C("uBlobMat",q($n?.frost??0),Math.max(0,$n?.blur??0)/G,Math.max(.05,$n?.bendCurve??1.6),.35*Math.max(.05,$n?.bendDepth??1)),C("uBlobLine",Math.max(0,$n?.borderWidth??0)/G,q($n?.borderAlpha??0),$n?1:0,q($n?.borderShade??1));let Xa=$n?.color??i.color;C("uBlobLook",Xa[0],Xa[1],Xa[2],Math.max(0,$n?.saturation??i.tune?.saturation??1)),C("uBevel",Math.max(i.bevel,2));let Fn=i.tune??{};C("uRim",.55*i.strength*(Fn.rim??1)),C("uCaustic",.08*i.strength*(Fn.caustic??1)),C("uInner",.1*i.strength*(Fn.inner??1)),C("uTopRefl",.3*i.strength*(Fn.reflection??1)),C("uTopBase",.02*i.strength*(Fn.reflection??1)),C("uRimWidth",Math.max(.05,Fn.rimWidth??1)),C("uFresnel",.02*(Fn.fresnel??1));let Ns=i.reflection?q(i.reflection.height*ge.reach,ge.reachMin,Math.max(ge.reachMin,ge.reachMax)):0,hl=Math.max(.01,ge.depth)*Math.max(1,Math.min(i.hx,i.hy,Ns||1/0))/G;C("uMirror",q(ge.line)*zt,ge.band*zt,hl,q(ge.dim)),C("uSoft",Math.max(0,ge.soft)*Ns/G);let Wa=Math.max(ge.near+ge.mid+ge.far,.001);C("uSeen",ge.near/Wa,ge.mid/Wa,ge.far/Wa,Math.max(0,ge.gain)),C("uBounce",Math.max(0,ge.bounce),q(ge.tint)*Cn),C("uFall",Math.max(.05,ge.fall)),C("uUnder",Math.max(0,ge.under),Math.max(ge.under+.001,ge.underFull)),C("uBendCurve",Math.max(.05,Fn.bendCurve??1.6)),C("uEdgeBand",.35*Math.max(.05,Fn.bendDepth??1)),C("uSaturation",Math.max(0,Fn.saturation??1)),C("uFrostEdge",Math.max(.05,Fn.frostEdge??1)),C("uShadow",i.shadow*i.strength),C("uShadowSoft",i.shadowSoftness),C("uShadowOffset",i.shadowOffset),C("uShadowFlush",i.shadowFlush?1:0),C("uSurface",...i.surface),C("uColor",...i.color),C("uEdgeClear",i.edgeClear),C("uBorder",...i.border??i.color);let $a=i.outline&&i.outline.alpha>0?Math.max(0,i.outline.width):0;C("uBorderWidth",i.border?(Math.max(0,i.borderWidth??1)+$a)/G:0),C("uOutline",...i.outline?.color??i.color,$a?q(i.outline.alpha):0),C("uOutlineWidth",$a/G),C("uBorderAlpha",q(i.borderAlpha??1));let{aim:Os,mix:ml}=pr(i);C("uLightDir",Math.cos(Os),Math.sin(Os)),C("uLightMix",ml);let ao=i.glow??Ir(n);C("uGlow",(ao?.x??0)/G,(ao?.y??0)/G,(ao?.r??0)/G,Math.max(0,ao?.amount??0)),C("uGlowHalo",ao?.halo?ao.halo.around==="blob"&&Et?2:1:0,q(ao?.halo?.amount??0)),C("uGlowBlob",q(ao?.blob??1));let ze=Ct.get(n),To=i.lightOf&&i.lightOf!==n?Ct.get(i.lightOf):void 0;if(ze&&(ze.lent=!!To),To)ze={...To,x:To.x+To.sx-To.bodyX-i.screenX,y:To.y+To.sy-i.screenY};else if(Ft.on&&i.pointerLight!==!1){if(!ze){let Ye=ot(n);ze={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!Ye&&getComputedStyle(Ye).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1,lent:!1},Ct.set(n,ze)}ze.sx=i.screenX+i.bodyX,ze.sy=i.screenY,ze.hx=i.hx,ze.hy=i.hy,ze.bodyX=i.bodyX,ze.blob=Et?{x:Et.x,y:Et.y,hx:Et.hx,hy:Et.hy}:null;let _=ze.press||De.id!==-1&&Ur(n,ze)&&da(n);_!==ze.press&&(Je=!0,_&&(ze.x=De.x-i.screenX,ze.y=De.y-i.screenY,ze.onBlob=Or(ze)&&(Math.abs(De.x-ze.sx)>ze.hx||Math.abs(De.y-ze.sy)>ze.hy))),ze.press=_}let jr=ze?ma(ze,i):null;jr?C("uLight",jr[0]/G,jr[1]/G,jr[2]/G,jr[3]):C("uLight",0,0,1,0);let Ro=n.button===!0&&qn.on?Jt.get(n):void 0,$o=Ro?Math.min(he,Ro.length/to):0;C("uNearCount",$o),$o&&C("uNearFade",Math.max(.01,qn.lightFade));for(let _=0;_<$o;_++){let Ye=gr[_];for(let xt=0;xt<Ye.length;xt++){let tn=_*to+xt*4;C(Ye[xt],Ro[tn],Ro[tn+1],Ro[tn+2],Ro[tn+3])}C(br[_],Ro[_*to+to-2],Ro[_*to+to-1])}for(let _ of i.shows??[])C("uShows",_.x,_.y,_.w,_.h);if(B&&E.sent.length===vt.length&&vt.every((_,Ye)=>_===E.sent[Ye]))return;E.still=!re&&i.face&&i.face.bezel>0&&(i.face.share??1)>=1&&!((I?.tab?.lift??0)>0)&&wn(E.sent)?E.still+1:0,E.sent=vt.slice(),E.clear=!1;let qo=yn(Y,Q);e.activeTexture(e.TEXTURE0);let xa=!!I&&!me(i,M,$o);j&&re?j.held=v(j.back,re.back.canvas,!0,qe,xa,i.face?x.face:x.clear):e.bindTexture(e.TEXTURE_2D,j?.back.tex??He.back),j?.back.tex&&(xa&&!re&&!j.levels&&(e.generateMipmap(e.TEXTURE_2D),E.still=0),(xa||re)&&(j.levels=xa)),e.activeTexture(e.TEXTURE1),j&&re?.front&&ne?v(j.front,re.front.canvas,!1):e.bindTexture(e.TEXTURE_2D,et&&j?.front.tex||He.front),at&&Ln?([at.pic,at.was]=[at.was,at.pic],e.activeTexture(e.TEXTURE5),v(at.next,H.canvas,!0)):at&&(e.activeTexture(at.since?e.TEXTURE5:e.TEXTURE2),v(at.since?at.next:at.pic,H.canvas,!0)),dn?.since&&(ro>=1?ce(dn):W(dn,ro)),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,dn?.pic.tex||He.back);let so=k(i,M),Us=so?Math.ceil(Y/so)+1:0,zs=so?Math.ceil(Q/so)+1:0,Is=so>0&&ye(Us,zs),Ve=Yn(zn(i,$o>0,Is));if(!Ve)return Xn(e.isContextLost()?void 0:null);ho(Ve),fa(Ve);let Hs=_e.get(n);Hs&&!E.still&&(Hs.colours=0);let en=E.still>=bt.after&&Ve.keptAt?Se(n,i,M,Y,Q,$o):void 0,Vo=en?.colours===3;if(Ve.reads&&!Vo&&(e.uniform3f(Ve.keptAt,0,0,0),Ve.reads=!1),Is&&!Vo){let _=1/(so*N.w),Ye=1/(so*N.h);e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,He.front),e.bindFramebuffer(e.FRAMEBUFFER,N.fbo),e.invalidateFramebuffer(e.FRAMEBUFFER,[e.COLOR_ATTACHMENT0]),e.viewport(0,0,Us,zs),e.uniform4f(Ve.frostPassAt,1,so,_,Ye),e.uniform2f(Ve.origin,0,0),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindTexture(e.TEXTURE_2D,N.tex),e.uniform4f(Ve.frostPassAt,2,so,_,Ye),Ve.frostPassHeld=2}else Ve.frostPassHeld&&(e.uniform4f(Ve.frostPassAt,0,1,0,0),Ve.frostPassHeld=0);en&&!Vo&&(e.activeTexture(e.TEXTURE6),e.bindTexture(e.TEXTURE_2D_ARRAY,Xt),e.bindFramebuffer(e.FRAMEBUFFER,wt),e.framebufferTextureLayer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,en.tex,0,en.colours++),e.viewport(-en.x,-en.y,Y,Q),e.uniform3f(Ve.keptAt,en.colours,en.x,en.y),e.uniform2f(Ve.origin,-en.x,-en.y),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),Ve.reads=!0),(Vo||Ve.reads)&&(Vo&&(e.activeTexture(e.TEXTURE6),e.bindTexture(e.TEXTURE_2D_ARRAY,en.tex)),e.uniform3f(Ve.keptAt,Vo?4:0,en?.x??0,en?.y??0),Ve.reads=Vo);let Xs=se(i,M,Y,Q,$o,!!ao?.halo)??{x:0,y:0,w:Y,h:Q},Ws=i.shows?kn(i.shows,Xs,M):[Xs];e.uniform2f(Ve.origin,qo.x,qo.y),e.viewport(qo.x,qo.y,Y,Q),e.enable(e.SCISSOR_TEST);for(let _ of Ws)e.scissor(qo.x+_.x,qo.y+Q-_.y-_.h,_.w,_.h),e.drawArrays(e.TRIANGLES,0,3);e.disable(e.SCISSOR_TEST),Ve.warm=!0,In.push({v:n,...qo,w:Y,h:Q,only:Ws}),n.canvas.settle=qt,n.drawn?.()},ut=new Set,_t=n=>{let r=!1;for(let u of[...ut])u(n)?r=!0:ut.delete(u);return r},Ot=!1,Oo=0,_o=n=>{let r=Oo?Math.min((n-Oo)/1e3,.03333333333333333):.016666666666666666;Oo=n,Ot=_t(r),Ot?requestAnimationFrame(_o):Oo=0},Uo=()=>{Ot||!ut.size||(Ot=!0,requestAnimationFrame(_o))},fn=0,zo=0,ga=n=>{if(fn=0,Be)return;for(let B of it.keys()){let j=B.visible?Po(fe(B)):void 0;j?.ready===void 0&&j&&dt(j)&&po(j)}Zn.clear();let r=zo?Math.min((n-zo)/1e3,1/30):1/60;zo=n;let u=jt.matches,c=we.active&&!u?1:0,g=we.mix;we.mix+=(c-we.mix)*Math.min(1,r*6),Math.abs(we.mix-c)<.002&&(we.mix=c);let b=we.moved||we.mix!==g,i=we.slid;we.moved=we.slid=!1;let E=we.mix!==c;Ne=Ie||E,_t(r)&&(E=Ne=!0);let M=qn.on;if(!M&&Jt.size){for(let B of Jt.keys())B.near=void 0,B.dirty=!0;Jt.clear()}let U=[],Y=!1,Q=!1,G=No;No=!1;for(let B of mt){if(it.size&&Ia(B,n)){B.visible&&(Q=!0);continue}let j=B.step(r,u),re=Xr(B,r,u),ne=j||re,et=Ze(B,r,u),Ae=zr(B,r,u),qe=et||Ae;(ne||qe)&&(E=Ne=!0);let Cn=M&&B.button===!0;Cn&&B.visible!==Vr.has(B)&&(G=!0);let zt=ie.delete(B);if(!B.visible)continue;let Te=B.repaint===!0;if(B.around==="changed"){let Ln=J.get(B);Ln&&Y?Q=!0:(B.around=void 0,Ln&&(Y=zt=Ln.due=!0))}let Mt=i&&!b&&ha(B),at=b||i&&!Mt;if(Mt&&Cn&&(G=!0),ne||qe||B.dirty||Te||at||zt){let Ln=!(ne||qe||B.dirty||Te||at),dn=B.dirty;B.dirty=!1,B.repaint=!1;let ro=!(ne||qe||dn||Te);if(Cn?U.push({v:B,refresh:dn,repaint:ne||dn||Te,kept:Ln,lightOnly:ro}):_n(B,dn,ne||dn||Te,void 0,Ln,ro),Be)return}}if(M&&(U.length||G)){let B=new Map;for(let ne of U)B.set(ne.v,ne.v.lens(ne.refresh));let{changed:j,regrouped:re}=un(B);for(let ne of U)_n(ne.v,ne.refresh,ne.repaint||re.has(ne.v),B.get(ne.v),ne.kept,ne.lightOnly&&!j.has(ne.v)&&!re.has(ne.v));for(let ne of j)ne.visible&&!it.has(ne)&&!U.some(et=>et.v===ne)&&_n(ne,!1,re.has(ne),B.get(ne))}if(hr(E),Je&&(E=!0),Je=!1,E)for(let B of R)B.busy=!0;if(R.length=0,Ie=E,E)ke();else{fn||(zo=0);let B=!1;for(let[j,re]of J)re.busy&&(re.busy=!1,re.due=!0,re.at=0,j.repaint=!0,B=!0);B&&ke()}(ie.size||Q)&&ke(),fn||eo();let I=it.size>0&&on();Pr&&!I&&Bt(),Pr=I},ke=()=>{!fn&&!Be&&(fn=requestAnimationFrame(ga))},Io=()=>{for(let n of mt)n.dirty=!0;ke()},Yr=120,Ce={at:0,timer:0,boxes:new Set,beside:new Set},Ut=()=>{let n=Yr-(performance.now()-Ce.at);if(n>1){Ce.timer=window.setTimeout(Ut,n);return}Ce.timer=0,Ce.boxes.clear();let r=!1;for(let u of Ce.beside)mt.has(u)&&(u.around="changed",r=!0);Ce.beside.clear(),r&&ke()};window.addEventListener("scroll",n=>{let r=n.target instanceof Element?n.target:null;if(!(!r||!J.size)){if(!Ce.boxes.has(r)){Ce.boxes.add(r);let u;for(let[c,g]of J){if(!c.visible||!g.w||Ce.beside.has(c)||r.contains(c.canvas))continue;u??=r.getBoundingClientRect();let b=c.canvas.getBoundingClientRect();u.right>b.left-g.reach&&u.left<b.right+g.reach&&u.bottom>b.top-g.reach&&u.top<b.bottom+g.reach&&(Ce.beside.add(c),c.around="moving")}}Ce.at=n.timeStamp,Ce.timer||(Ce.timer=window.setTimeout(Ut,Yr))}},{passive:!0,capture:!0}),window.addEventListener("pointermove",n=>{n.pointerType==="mouse"&&(we.x=n.clientX,we.y=n.clientY,we.active=!0,we.moved=!0,ke())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{we.active=!1,we.moved=!0,ke()}),window.addEventListener("pointerdown",n=>{if(!Ge.on||n.button!==0||jt.matches||!(n.target instanceof Node)||ns.has(n))return;let r=null,u=null;for(let b of mt){let i=ot(b);if(!(b.pull!==!0||!i||!i.contains(n.target)||i.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if(Kt.get(b)?.by)return;(!u||u.contains(i))&&(r=b,u=i)}}if(!r||!u)return;let c=yo(r);if(!c.moved){let b=getComputedStyle(u).translate;c.own=!b||b==="none"?null:b.split(" ")}let g=wo(u,c);c.by={id:n.pointerId,x:n.clientX,y:n.clientY,nowX:n.clientX,nowY:n.clientY,cx:g.x,cy:g.y,lastX:g.x,lastY:g.y,size:Math.max(u.offsetWidth,u.offsetHeight)},c.driftX=c.driftY=0,r.held=!0,ke()},{passive:!0,capture:!0}),window.addEventListener("pointermove",n=>{for(let r of Kt.values())r.by?.id===n.pointerId&&(r.by.nowX=n.clientX,r.by.nowY=n.clientY,ke())},{passive:!0,capture:!0});let Mo=n=>{for(let[r,u]of Kt)u.by?.id===n.pointerId&&(Hr(r,u),ke())};window.addEventListener("pointerup",Mo,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Mo,{passive:!0,capture:!0});let Eo=()=>{we.moved=!0,ke()};window.addEventListener("pointermove",n=>{!Ft.on||n.pointerId!==De.id||(De.x=n.clientX,De.y=n.clientY,De.over=n.target,we.slid=!0,ke())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",n=>{!Ft.on||n.button!==0||ns.has(n)||(De.x=n.clientX,De.y=n.clientY,De.over=n.target,De.id=n.pointerId,Eo())},{passive:!0,capture:!0});let ba=n=>{if(n.pointerId===De.id){De.id=-1,De.over=null;for(let r of Ct.values())r.press=!1;Eo()}};window.addEventListener("pointerup",ba,{passive:!0,capture:!0}),window.addEventListener("pointercancel",ba,{passive:!0,capture:!0}),window.addEventListener("pointerdown",n=>{if(n.button!==0||ns.has(n)||!(n.target instanceof Node))return;let r=n.target instanceof Element?n.target.closest(Do):null,u=r&&!r.matches('[data-disabled], [aria-disabled="true"]')?r:null,c=null,g=null;for(let i of mt){let E=ot(i);!E||E.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(i.button===!0||!!i.flash?!(i.pressArea??E).contains(n.target):!u||i.choices===!1||!i.visible||!E.contains(u))||(!g||g.contains(E))&&(c=i,g=E)}let b=c&&Go(c,n.clientX,n.clientY,c.button===!0||c.flash?void 0:u??void 0);b&&(b.by=n.pointerId)},{passive:!0,capture:!0});let Ho=n=>{for(let r of pt.values())r.by===n.pointerId&&(r.by=-1,ke())};window.addEventListener("pointerup",Ho,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Ho,{passive:!0,capture:!0});let Xo=n=>{if(n.key!==" "&&n.key!=="Enter")return;let r=n.type==="keydown";if(r&&n.repeat)return;if(!r){for(let E of pt.values())E.key=!1;return ke()}let u=document.activeElement;if(!u)return;let c=u.closest(Do),g=c&&!c.matches('[data-disabled], [aria-disabled="true"]')?c:null,b=null,i=null;for(let E of mt){let M=ot(E);if(!(!M||M.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(E.button===!0){if(!u.contains(E.canvas))continue;let U=Go(E);U&&(U.key=!0)}else g&&E.choices!==!1&&E.visible&&M.contains(g)&&(!i||i.contains(M))&&(b=E,i=M)}if(b&&g){let E=g.getBoundingClientRect(),M=Go(b,E.left+E.width/2,E.top+E.height/2,g);M&&(M.key=!0)}ke()};window.addEventListener("keydown",Xo,!0),window.addEventListener("keyup",Xo,!0),window.addEventListener("focusout",()=>{for(let n of pt.values())n.key=!1;ke()},!0);let oo=n=>{if(n.key!==" "&&n.key!=="Enter")return;let r=n.type==="keydown";if(r&&(!Ft.on||n.repeat))return;let u=document.activeElement;for(let[c,g]of Ct){let b=r&&!g.free&&!!u&&u.contains(c.canvas);b&&!g.key&&!g.press&&(g.x=g.bodyX,g.y=0),g.key=b}ke()};window.addEventListener("keydown",oo,!0),window.addEventListener("keyup",oo,!0),window.addEventListener("focusout",()=>{for(let n of Ct.values())n.key=!1;ke()},!0),new MutationObserver(Io).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(Io).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",Io),window.addEventListener("resize",Io,{passive:!0});let Xn=n=>{if(!Be){Be=!0;for(let{v:r}of In)delete r.canvas.settle;In.length=0;for(let r of mt)r.lost(),r.ctx.clearRect(0,0,r.canvas.width,r.canvas.height);for(let[r,u]of Kt){let c=ot(r);r.held=!1,c&&u.moved&&(c.style.translate=""),c&&u.scaled&&(c.style.scale="")}Kt.clear(),Uo(),ka=n}};t.addEventListener("webglcontextlost",()=>Xn(void 0));for(let n of kl.splice(0))lr(n,!0);return a||lr([]),{prepare:lr,add:n=>{mt.add(n),No=!0,n.parts&&(lr(n.parts),ua(n)&&it.set(n,{since:0})),ke()},remove:n=>{n.canvas.settle&&qt(),delete n.canvas.shows,mt.delete(n),eo(),it.delete(n)&&Bt(),Ct.delete(n),pt.delete(n),n.button===!0&&(No=!0,ke()),Jt.delete(n),Vr.delete(n),n.near=void 0;let r=Kt.get(n);if(r){Kt.delete(n),n.held=!1;let g=ot(n);g&&r.moved&&(g.style.translate=""),g&&r.scaled&&(g.style.scale="")}let u=J.get(n);u&&(J.delete(n),ie.delete(n),clearTimeout(u.timer),e.deleteTexture(u.pic.tex),e.deleteTexture(u.was.tex),e.deleteTexture(u.next.tex)),Lt(n);let c=S.get(n);c&&(S.delete(n),e.deleteTexture(c.back.tex),e.deleteTexture(c.front.tex))},wake:ke,light:(n,r)=>{n.button===!0||r?.press?Go(n,void 0,void 0,void 0,r?.on,r?.press===!0&&n.button!==!0,r?.brief):Go(n,void 0,void 0,r?.on??ot(n)??void 0,void 0,!1,r?.brief)},lit:n=>(pt.get(n)?.glow.x??0)>.004||(Ct.get(n)?.glow.x??0)>.004,drive:n=>(ut.add(n),Be?Uo():ke(),()=>{ut.delete(n)}),awaits:n=>[...it.keys()].some(r=>r.visible&&ot(r)===n),resolveColor:Nr}}var ka,kl=[];var as=t=>(t.settle?.(),t);function Qo(){return typeof window>"u"?null:(ka===void 0&&(ka=Rl()),ka)}var hi,io,si,Cl=Object.is,ss=0,mi=[],Ca=[],St=pe,ii=St.__r,li=St.diffed,ui=St.__c,ci=St.unmount;function ls(t){var e=hi++;St.__h&&St.__h(io,e,ss||t),ss=0;var o=io.__H||(io.__H={__:[],__h:[]});return o.__[e]||(o.__[e]={})}function er(t,e){var o=ls(3);!St.__s&&bi(o.__H,e)&&(o.__P=!0,o.__=t,o.u=e,io.__H.__h.push(o))}function Sn(t){return ss=5,pi(function(){return{current:t}},[])}function pi(t,e){var o=ls(7);return bi(o.__H,e)&&(o.__=t(),o.__H=e),o.__}function us(t){var e=io.context[t.__c],o=ls(9);return o.c=t,e?(o.__==null&&(o.__=!0,e.sub(io)),e.props.value):t.__}function gi(t){for(var e,o=[],a=function(){try{ea(e)}catch(s){t?St.__e(s,{__:(e=e.__P)&&e.__v}):(e.__c=function(){throw s},o.push(e))}};e=Ca.shift();)a();Ca=o}function Ll(){var t;do for(gi(1);t=mi.shift();){var e=t.__H;if(t.__P&&e)try{e.__h.some(ea),e.__h.some(is),e.__h=[]}catch(o){e.__h=[],St.__e(o,t.__v)}}while(Ca.length)}St.__k=gi,St.__r=function(t){ii&&ii(t);var e=t.__c,o=e.__H;o&&(io==e?e.__h=[]:(o.__h.some(ea),o.__h.some(is)),o.__h=[],o.__.some(function(a){a.__N&&(a.__=a.__N),a.u=a.__N=void 0})),io=e,hi=0},St.diffed=function(t){li&&li(t);var e=t.__c;e&&e.__H&&(e.__H.__h.length&&di(mi.push(e)),e.__H.__.some(function(o){o.u&&(o.__H=o.u)})),io=null},St.__c=function(t,e){e.some(function(o){try{o.__h.some(ea),o.__h=o.__h.filter(function(a){return!a.__||is(a)})}catch(a){o.__h=[function(){throw a}]}}),ui&&ui(t,e)},St.unmount=function(t){ci&&ci(t);var e,o,a=t.__c;a&&a.__H&&(a.__H.__.some(function(s){try{if(s.__P&&s.__c){if(o===void 0){for(o=t.__;o&&(!o.__c||!o.__c.__P);)o=o.__;o=o&&o.__c}s.__P=o,di(Ca.push(s))}else ea(s)}catch(l){e=l}}),a.__H=void 0,e&&St.__e(e,a.__v))};var fi=typeof requestAnimationFrame=="function";function Fl(t){var e=function(){clearTimeout(o),fi&&cancelAnimationFrame(a),setTimeout(t)},o=setTimeout(e,35),a=fi&&requestAnimationFrame(e)}function di(t){t!=1&&si==St.requestAnimationFrame||((si=St.requestAnimationFrame)||Fl)(Ll)}function ea(t){var e=t.__c;typeof e=="function"&&(t.__c=void 0,e())}function is(t){t.__c=t.__()}function bi(t,e){return!t||t.length!=e.length||e.some(function(o,a){return!Cl(o,t[a])})}var xi=Object.assign;var Gl=/^(-|f[lo].*[^se]$|g.{5,}[^ps]$|z|o[pr]|(W.{5})?[lL]i.*(t|mp)$|an|(bo|s).{4}Im|sca|m.{6}[ds]|ta|c.*[st]$|wido|ini|asp|fill|st)/;var Nl=Symbol.for("react.element"),Ol=/^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(?!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/,Ul=/[A-Z0-9]/g,zl=typeof document<"u";var Il=function(t){return/fil|che|rad/.test(t)};Co.prototype.isReactComponent=!0,["componentWillMount","componentWillReceiveProps","componentWillUpdate"].forEach(function(t){Object.defineProperty(Co.prototype,t,{configurable:!0,get:function(){return this["UNSAFE_"+t]},set:function(e){Object.defineProperty(this,t,{configurable:!0,writable:!0,value:e})}})});var vi=pe.event;pe.event=function(t){return vi&&(t=vi(t)),t.persist=function(){},t.isPropagationStopped=function(){return this.cancelBubble},t.isDefaultPrevented=function(){return this.defaultPrevented},t.nativeEvent=t};var Hl={configurable:!0,get:function(){return this.class}},yi=pe.vnode;pe.vnode=function(t){if(typeof t.type=="string")(function(a){var s=a.props,l=a.type,d={},m=l.indexOf("-")==-1;for(var p in s){var x=s[p];if(!(p=="value"&&"defaultValue"in s&&x==null||zl&&p=="children"&&l=="noscript"||p=="class"||p=="className")){if(p=="style"&&x&&x.constructor==Object){var f=void 0;for(var v in x)typeof x[v]!="number"||Gl.test(v)||(f||(f=x=xi({},x)),x[v]+="px")}else if(p=="defaultValue"&&"value"in s&&s.value==null)p="value";else if(p=="download"&&x===!0)x="";else if(p=="translate"&&x==="no")x=!1;else if(p[0]=="o"&&p[1]=="n"){var y=p.toLowerCase();y=="ondoubleclick"?p="ondblclick":y!="onchange"||l!="input"&&l!="textarea"||Il(s.type)?y=="onfocus"?p="onfocusin":y=="onblur"&&(p="onfocusout"):y=p="oninput",y=="oninput"&&d[p=y]&&(p="oninputCapture")}else m&&p!="children"&&Ol.test(p)?p=p.replace(Ul,"-$&").toLowerCase():x===null&&(x=void 0);d[p]=x}}l=="select"&&(function(h,w){var T=w.defaultValue!=null?w.defaultValue:w.multiple&&Array.isArray(w.value)?w.value:null;T!=null&&(w.value=Za(h.children).forEach(function(F){F.props.selected=w.multiple?T.indexOf(F.props.value)!=-1:T==F.props.value}))})(s,d),s.class&&!s.className?(d.class=s.class,Object.defineProperty(d,"className",Hl)):s.className&&(d.class=d.className=s.className),a.props=d})(t);else if(typeof t.type=="function"&&("ref"in t.props&&"prototype"in t.type&&t.type.prototype.render&&(t.ref=t.props.ref,delete t.props.ref),t.type.defaultProps)){var e=xi({},t.props);for(var o in t.type.defaultProps)e[o]===void 0&&(e[o]=t.type.defaultProps[o]);t.props=e}t.ref&&!("ref"in t.props)&&Object.defineProperty(t.props,"ref",{value:t.ref,configurable:!0,writable:!0}),t.$$typeof=Nl,yi&&yi(t)};var Xl=["TopLeft","TopRight","BottomRight","BottomLeft"];function wi(t,e,o){let a=t.borderRadius;if(a&&!a.includes("%")&&!a.includes(" ")&&!a.includes("/"))return Math.min(parseFloat(a)||0,e/2,o/2);let s=t.borderTopLeftRadius;return!s.includes("%")&&!s.includes(" ")&&s===t.borderTopRightRadius&&s===t.borderBottomRightRadius&&s===t.borderBottomLeftRadius?Math.min(parseFloat(s)||0,e/2,o/2):Xl.map(l=>{let[d="0",m=d]=t[`border${l}Radius`].split(" ");return{x:Math.max(0,tr(d,e)),y:Math.max(0,tr(m,o))}})}var Pi=t=>typeof t=="number"?t>0:t.some(e=>e.x>0&&e.y>0),Wl=(t,e)=>typeof t=="number"?Math.max(0,t-e):t.map(o=>({x:Math.max(0,o.x-e),y:Math.max(0,o.y-e)})),Tr=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t);function uo(t,e){let o=[],a=0,s=0;for(let l=0;l<t.length;l++){let d=t[l];d==="("?a++:d===")"?a--:d===e&&a===0&&(o.push(t.slice(s,l)),s=l+1)}return o.push(t.slice(s)),o.map(l=>l.trim()).filter(Boolean)}var tr=(t,e)=>t.endsWith("%")?e*parseFloat(t)/100:parseFloat(t)||0;function _r(t,e){if(!t)return e/2;let o=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(t);return o?e*Number(o[1])/100+(o[2]==="-"?-1:1)*Number(o[3]):/^-?[\d.]/.test(t)?tr(t,e):t==="left"||t==="top"?0:t==="right"||t==="bottom"?e:e/2}function ms(t,e,o){let[a,s,l,d]=uo(t," ");return d?[a==="right"?e-_r(s,e):_r(s,e),l==="bottom"?o-_r(d,o):_r(d,o)]:((a==="top"||a==="bottom"||s==="left"||s==="right")&&([a,s]=[s,a]),[_r(a,e),_r(s,o)])}var _i=new WeakMap;function Er(t,e=""){let o=_i.get(t);if(o&&o.key===e)return o.ok;let a=!1;try{let s=document.createElement("canvas");s.width=s.height=1;let l=s.getContext("2d",{willReadFrequently:!0});l&&(l.drawImage(t,0,0,1,1),l.getImageData(0,0,1,1),a=!0)}catch{}return _i.set(t,{key:e,ok:a}),a}var cs=new WeakMap;function ps(t,e){if(t.complete)return t.naturalWidth>0;if(!e)return!1;let o=cs.get(t);if(!o){let a=o=new Set;cs.set(t,a),t.addEventListener("load",()=>{cs.delete(t),a.forEach(s=>s())},{once:!0})}return o.add(e),!1}var $l=t=>{try{let e=new URL(t,location.href);return e.protocol==="data:"||e.protocol==="blob:"||e.origin===location.origin}catch{return!1}},La=new Map;function Bi(t){let e=La.get(t);return e||(La.size>200&&La.clear(),e=new Image,$l(t)||(e.crossOrigin="anonymous"),e.decoding="async",e.src=t,La.set(t,e)),e}function Mi(t,e,o,a,s,l,d){let m=d.objectFit,p=s.w,x=s.h;if(m!=="fill"){let h=Math.min(s.w/o,s.h/a),w=m==="cover"?Math.max(s.w/o,s.h/a):m==="none"?1:m==="scale-down"?Math.min(1,h):h;p=o*w,x=a*w}let[f,v]=ms(d.objectPosition,s.w-p,s.h-x),y=Pi(l)||p>s.w+.5||x>s.h+.5;y&&(t.save(),t.beginPath(),t.roundRect(s.x,s.y,s.w,s.h,l),t.clip()),t.drawImage(e,s.x+f,s.y+v,p,x),y&&t.restore()}var Ei=new WeakMap,Si=!1;function ql(t,e,o,a,s,l){if(Si)return;let d=`${o}|${l}|${Math.round(a.w)}x${Math.round(a.h)}`,m=Ei.get(e);if(!m||m.key!==d){let p=e.cloneNode(!0),x=[e,...e.querySelectorAll("*")],f=[p,...p.querySelectorAll("*")];x.forEach((y,h)=>{let w=getComputedStyle(y),T=f[h];T.removeAttribute("class"),T.style.fill=w.fill,T.style.stroke=w.stroke,T.style.animation="none"}),p.setAttribute("xmlns","http://www.w3.org/2000/svg"),p.setAttribute("width",String(a.w)),p.setAttribute("height",String(a.h)),p.style.color=o;let v=new Image;v.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(p))}`,m={key:d,image:v},Ei.set(e,m),e.querySelector(":not(g, path, circle, ellipse, rect, line, polyline, polygon, title)")||Ni.add(v)}ps(m.image,s)&&(Er(m.image)?t.drawImage(m.image,a.x,a.y,a.w,a.h):Si=!0)}function Ti(t,e){let o=[];for(let a of t){let s=uo(a," "),l=[];for(;s.length&&/^-?[\d.]+(%|px)$/.test(s[s.length-1]);)l.unshift(s.pop());if(!s.length)continue;let d=s.join(" ").replace(/currentcolor/gi,e);l.length||o.push({color:d,at:null,px:!1});for(let m of l)o.push({color:d,at:parseFloat(m),px:m.endsWith("px")})}return o.length>1?o:null}function Di(t,e){let o=/^url\((['"]?)(.*)\1\)$/.exec(t);if(o)return{kind:"url",src:o[2]};let a=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(t);if(!a)return null;let s=!!a[1],l=uo(a[3],","),d=l[0]??"",m=d.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),p=m===""&&d!=="";if(a[2]==="linear"){let w=Math.PI,T="",F=p;if(/^to\s/.test(m)){let A=/top/.test(m)?"t":/bottom/.test(m)?"b":"",K=/left/.test(m)?"l":/right/.test(m)?"r":"";A&&K?T=A+K:w={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[A||K]??Math.PI,F=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(m)){let A=parseFloat(m);w=m.endsWith("turn")?A*Math.PI*2:m.endsWith("grad")?A*Math.PI/200:m.endsWith("rad")?A:A*Math.PI/180,F=!0}let z=Ti(F?l.slice(1):l,e);return z&&{kind:"linear",repeating:s,stops:z,angle:w,corner:T}}let x=p||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(m),[f="",v="center"]=x?m.split(/\s*\bat\s+/):[],y=f.match(/-?[\d.]+(px|%)/g)??[],h=Ti(x?l.slice(1):l,e);return h&&{kind:"radial",repeating:s,stops:h,circle:/circle/.test(f)||y.length===1,extent:/(closest|farthest)-(side|corner)/.exec(f)?.[0]??"farthest-corner",size:y,at:v}}var Fa=new Map;function Vl(t){let e=t.backgroundImage,o=/currentcolor/i.test(e)?`${e}|${t.color}`:e,a=Fa.get(o);return a||(Fa.size>300&&Fa.clear(),a=uo(e,",").map(s=>Di(s,t.color)),Fa.set(o,a)),a}function Ri(t){let e=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(t);if(e)return`rgba(${e[1]}, ${e[2]}, ${e[3]}, 0)`;let o=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(t);return o?`${o[1]} / 0)`:t}function ki(t,e,o,a=1){let s=t.map(f=>f.at===null?null:f.px?f.at/Math.max(e,1e-6):f.at/100);s[0]===null&&(s[0]=0),s[s.length-1]===null&&(s[s.length-1]=1);for(let f=1;f<s.length;f++){if(s[f]===null){let v=f;for(;s[v]===null;)v++;let y=s[f-1],h=Math.max(s[v],y);for(let w=f;w<v;w++)s[w]=y+(h-y)*(w-f+1)/(v-f+1)}s[f]=Math.max(s[f],s[f-1])}let l=[];t.forEach((f,v)=>{let y=s[v],h=t[v-1],w=t[v+1],T=!Tr(f.color),F=T&&!!h&&Tr(h.color),z=T&&!!w&&Tr(w.color);F&&l.push([y,Ri(h.color)]),z&&l.push([y,Ri(w.color)]),!F&&!z&&l.push([y,f.color])});let d=l[0][0],m=l[l.length-1][0],p=m-d;if(o&&p>1e-4){let f=Math.floor(-d/p),v=Math.ceil((a-d)/p)-f;if(v>200)return null;let y=l;l=[];for(let h=f;h<f+v;h++)for(let[w,T]of y)l.push([w+h*p,T]);d+=f*p,m=d+v*p}let x=Math.max(m-d,.02/Math.max(e,1e-6));return{from:d,to:d+x,stops:l.map(([f,v])=>[Math.min(1,Math.max(0,(f-d)/x)),v])}}var Ci=(t,e)=>{for(let[o,a]of e)co(o),co(a),t.addColorStop(o,a)};function Gi(t,e,o,a){if(e.kind==="linear"){let w=e.angle;if(e.corner){let S=Math.atan2(a,o);w={tr:S,br:Math.PI-S,bl:Math.PI+S,tl:-S}[e.corner]??S}let T=Math.sin(w),F=Math.cos(w),z=Math.abs(o*T)+Math.abs(a*F),A=ki(e.stops,z,e.repeating);if(!A)return;let K=S=>o/2+T*z*(S-.5),V=S=>a/2-F*z*(S-.5),me=t.createLinearGradient(K(A.from),V(A.from),K(A.to),V(A.to));Ci(me,A.stops),t.fillStyle=me,t.fillRect(0,0,o,a);return}let[s,l]=ms(e.at,o,a),d=[Math.abs(s),Math.abs(o-s)],m=[Math.abs(l),Math.abs(a-l)],p=e.extent.startsWith("closest")?Math.min:Math.max,x=p(...d),f=p(...m);if(e.size.length?(x=tr(e.size[0],o),f=e.size[1]?tr(e.size[1],a):x):e.circle?x=f=e.extent.endsWith("corner")?Math.hypot(x,f):p(x,f):e.extent.endsWith("corner")&&(x*=Math.SQRT2,f*=Math.SQRT2),x<.01||f<.01)return;let v=ki(e.stops,x,e.repeating,Math.hypot(Math.max(...d)/x,Math.max(...m)/f));if(!v)return;let y=Math.max(0,x*v.from),h=t.createRadialGradient(0,0,y,0,0,Math.max(x*v.to,y+.001));Ci(h,v.stops),t.save(),t.translate(s,l),t.scale(1,f/x),t.fillStyle=h,t.fillRect(-s,-l*x/f,o,a*x/f),t.restore()}function Yl(t,e,o,a,s){let l=Vl(e),d=uo(e.backgroundSize,","),m=uo(e.backgroundPosition,","),p=uo(e.backgroundRepeat,",");for(let x=l.length-1;x>=0;x--){let f=l[x];if(!f)continue;let v=null,y=o.w,h=o.h;if(f.kind==="url"){if(v=Bi(f.src),!ps(v,s)||!Er(v))continue;y=v.naturalWidth,h=v.naturalHeight}let w=d[x%d.length]??"auto";if(w==="cover"||w==="contain"){let te=(w==="cover"?Math.max:Math.min)(o.w/y,o.h/h);y*=te,h*=te}else{let[te="auto",L="auto"]=uo(w," "),X=y/h;te!=="auto"&&(y=tr(te,o.w)),L!=="auto"&&(h=tr(L,o.h)),v&&te!=="auto"&&L==="auto"&&(h=y/X),v&&te==="auto"&&L!=="auto"&&(y=h*X)}if(!(y>=.5&&h>=.5))continue;let[T,F]=ms(m[x%m.length]??"0% 0%",o.w-y,o.h-h),z=p[x%p.length]??"repeat",[A,K=A]=z.split(" "),V=z!=="repeat-y"&&A!=="no-repeat",me=z!=="repeat-x"&&K!=="no-repeat",S=o.x+T,H=o.y+F,R=V?Math.floor((a.x-S)/y):0,J=V?Math.floor((a.x+a.w-S-.01)/y):0,ee=me?Math.floor((a.y-H)/h):0,ie=me?Math.floor((a.y+a.h-H-.01)/h):0;if(!((J-R+1)*(ie-ee+1)>400))try{for(let te=ee;te<=ie;te++)for(let L=R;L<=J;L++)t.save(),t.translate(S+L*y,H+te*h),v?t.drawImage(v,0,0,y,h):Gi(t,f,y,h),t.restore()}catch{t.restore()}}}var Sr,hs=t=>{t.restore(),Sr=void 0};function jl(t,e,o,a,s,l,d,m){let p=e.textContent??"",x=p.replace(/\s+/g," ").trim();if(!x)return;m.selectNodeContents(e);let f=[...m.getClientRects()].filter(V=>V.width>.5);if(!f.some(d))return;let v=o.textTransform;v==="uppercase"?x=x.toLocaleUpperCase(l):v==="lowercase"?x=x.toLocaleLowerCase(l):v==="capitalize"&&(x=x.replace(/(^|\s)(\S)/g,(V,me,S)=>me+S.toUpperCase()));let y=o.direction==="rtl";t.direction=y?"rtl":"ltr",t.textAlign="left",t.fillStyle=o.color,t.textBaseline="alphabetic";let h=`${o.fontStyle} ${o.fontWeight} ${o.fontSize} ${o.fontFamily}`,w=o.letterSpacing;if(Sr?.font!==h||Sr.spacing!==w){t.font=h,"letterSpacing"in t&&(t.letterSpacing=w==="normal"?"0px":w);let V=t.measureText("Hgİş");Sr={font:h,spacing:w,ascent:V.fontBoundingBoxAscent,descent:V.fontBoundingBoxDescent,space:t.measureText(" ").width}}let{ascent:T,descent:F,space:z}=Sr,A=x.split(" "),K=0;return f.forEach((V,me)=>{let S="";if(me===f.length-1)S=A.slice(K).join(" ");else for(;K<A.length;){let J=S?`${S} ${A[K]}`:A[K];if(S&&t.measureText(J).width>V.width+1)break;S=J,K++}if(!S||!d(V))return;let H=me===0&&!y&&/^\s/.test(p)&&V.width-t.measureText(S).width>z*.5?z:0,R=V.top-s+(V.height-(T+F))/2+T;t.fillText(S,V.left-a+H,R)}),f}var lo;function Kl(t,e,o,a){let s=t.getTransform(),l=s.a,d=s.d,m=Math.max(0,Math.floor(e.x*l+s.e)),p=Math.max(0,Math.floor(e.y*d+s.f)),x=Math.min(t.canvas.width,Math.ceil((e.x+e.w)*l+s.e))-m,f=Math.min(t.canvas.height,Math.ceil((e.y+e.h)*d+s.f))-p;if(x<1||f<1)return;let v=Math.ceil(a*l*3);lo??=document.createElement("canvas"),lo.width=x+2*v,lo.height=f+2*v;let y=lo.getContext("2d");y&&(y.imageSmoothingEnabled=!1,y.drawImage(t.canvas,m,p,x,f,v,v,x,f),y.drawImage(lo,v,v,1,f,0,v,v,f),y.drawImage(lo,v+x-1,v,1,f,v+x,v,v,f),y.drawImage(lo,0,v,x+2*v,1,0,0,x+2*v,v),y.drawImage(lo,0,v+f-1,x+2*v,1,0,v+f,x+2*v,v),t.save(),t.beginPath(),t.roundRect(e.x,e.y,e.w,e.h,o),t.clip(),t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.clearRect(m,p,x,f),t.filter=`blur(${a*l}px)`,t.drawImage(lo,m-v,p-v),t.restore())}function Jl(t,e){let o=t.maskImage||t.webkitMaskImage;if(!o||o==="none"||!o.includes("gradient(")||uo(o,",").length!==1)return null;let a=t.maskSize||"auto",s=t.maskPosition||"0% 0%";if(a!=="auto"&&a!=="auto auto"||!/^(0%|0px) (0%|0px)$/.test(s))return null;let d=/gradient\(\s*(to\s+(left|right)\s*,|(90|270|-90)deg)/.test(o)?e.w:e.h,m=o.replace(/calc\(\s*(-?[\d.]+)%\s*([+-])\s*([\d.]+)px\s*\)/g,(x,f,v,y)=>`${d*Number(f)/100+(v==="-"?-1:1)*Number(y)}px`);if(m.includes("calc("))return null;let p=Di(m,t.color);return p&&p.kind!=="url"?p:null}var Zl=[],fs=0;function Ql(t,e,o,a){let s=t.getTransform(),l=Math.max(0,Math.floor(e.x*s.a+s.e)),d=Math.max(0,Math.floor(e.y*s.d+s.f)),m=Math.min(t.canvas.width,Math.ceil((e.x+e.w)*s.a+s.e))-l,p=Math.min(t.canvas.height,Math.ceil((e.y+e.h)*s.d+s.f))-d;if(m<1||p<1)return;let x=Zl[fs]??=[document.createElement("canvas"),document.createElement("canvas")],f=x.map(h=>(h.width=m,h.height=p,h.getContext("2d"))),[v,y]=f;if(!v||!y)return void a();v.drawImage(t.canvas,l,d,m,p,0,0,m,p),t.save(),t.beginPath(),t.rect(e.x,e.y,e.w,e.h),t.clip(),fs++;try{a()}finally{fs--,hs(t)}y.drawImage(t.canvas,l,d,m,p,0,0,m,p);try{for(let[h,w]of[[v,"destination-out"],[y,"destination-in"]])h.globalCompositeOperation=w,h.setTransform(s.a,0,0,s.d,s.e-l+e.x*s.a,s.f-d+e.y*s.d),Gi(h,o,e.w,e.h),h.setTransform(1,0,0,1,0,0),h.globalCompositeOperation="source-over"}catch{return}t.save(),t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.filter="none",t.clearRect(l,d,m,p),t.drawImage(x[0],l,d),t.globalCompositeOperation="lighter",t.drawImage(x[1],l,d),t.restore()}var Vn,Rr=0,gs=!1,co=t=>{Vn&&(Vn[Rr]!==t&&(Vn[Rr]=t,gs=!1),Rr++)},Ni=new WeakSet,Li=t=>typeof t!="object"||t===null||Ni.has(t)?t:Array.isArray(t)?JSON.stringify(t):t instanceof CanvasGradient?"gradient":t.shows??NaN,Aa,eu;function tu(){let t={};for(let[e,{value:o,get:a,set:s}]of Object.entries(Object.getOwnPropertyDescriptors(CanvasRenderingContext2D.prototype)))typeof o=="function"?t[e]=(...l)=>{co(e);for(let d of l)co(Li(d));return o.apply(Aa,l)}:a&&Object.defineProperty(t,e,{get:()=>a.call(Aa),set:l=>{co(e),co(Li(l)),s?.call(Aa,l)}});return t}function Oi(t,e){return Vn&&(Vn.length=0),Aa=t,Vn=e,Rr=0,gs=!0,co(document.documentElement.lang),document.fonts?.forEach(o=>{co(o),co(o.status)}),eu??=tu()}function Ui(){let t=gs&&Vn?.length===Rr;return Vn&&(Vn.length=Rr),Vn=void 0,t}function nu(t,e,o){let a=e!=="static",s=(a||o)&&t.zIndex!=="auto"&&parseInt(t.zIndex,10)||0;return s?[s<0?0:3,s]:[a||t.opacity!=="1"||t.transform!=="none"||t.filter!=="none"||t.isolation==="isolate"||(t.backdropFilter||"none")!=="none"?2:1,0]}function ou(t,e){if(!t||t==="none")return null;let o=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(t);if(o){let T=new Path2D;return T.addPath(new Path2D(o[1]),new DOMMatrix().translate(e.x,e.y)),T}let a=/^inset\((.*)\)$/s.exec(t);if(!a)return null;let[s,l=""]=a[1].split(/\s+round\s+/),d=(T,F)=>T.endsWith("%")?parseFloat(T)/100*F:parseFloat(T)||0,m=s.trim().split(/\s+/),p=d(m[0],e.h),x=d(m[1]??m[0],e.w),f=d(m[2]??m[0],e.h),v=d(m[3]??m[1]??m[0],e.w),y=Math.max(0,e.w-v-x),h=Math.max(0,e.h-p-f),w=new Path2D;return w.roundRect(e.x+v,e.y+p,y,h,Math.min(l?d(l.trim().split(/\s+/)[0],Math.min(y,h)):0,y/2,h/2)),w}var ru=["Top","Right","Bottom","Left"],Mr=(t,e)=>[2*t[0]-e[0],2*t[1]-e[1]],Fi=t=>t.width<=0||t.height<=0||t.width<=1&&t.height<=1,ds;function au(t){if(ds?.of===t)return ds.is;let e;try{e=Intl.getCanonicalLocales(t)[0]}catch{}return ds={of:t,is:e},e}var Ai=4;function kr(t,e,o){let{origin:a,region:s,pinnedIn:l,skip:d,onStale:m,cacheKey:p=document.documentElement.className,found:x,seen:f}=o,v=a.left,y=a.top,h=[],w=S=>!s||S.right>s.left&&S.left<s.right&&S.bottom>s.top&&S.top<s.bottom,T=au(document.documentElement.lang),F=document.createRange();Sr=void 0;let z=S=>{let H=f?.get(S);if(H)return H.rect;let R=S.getBoundingClientRect();return f?.set(S,{rect:R}),R},A=S=>{let H=f?.get(S);return H?H.style??=getComputedStyle(S):getComputedStyle(S)},K=(S,H,R=!1,J=A(S),ee="",ie)=>{if(d?.(S))return;let te=J.display;if(te==="none"||J.visibility==="hidden")return;let L=H*Number(J.opacity);if(L<.01)return;if(ee==="fixed"||ee==="sticky"){h.push({element:S,opacity:H}),x?.pinned.push(S);return}let X=()=>{let oe=[];if(J.contentVisibility==="hidden")return;let Le=S instanceof HTMLDetailsElement&&!S.open?S.querySelector(":scope > summary"):void 0;for(let ce of S.childNodes){if(Le!==void 0&&ce!==Le)continue;if(!(ce instanceof Element)){ce.nodeType===Node.TEXT_NODE&&/\S/.test(ce.nodeValue??"")&&oe.push({node:ce,childStyle:null,position:"",layer:1,z:0});continue}let W=z(ce),be=Fi(W)||!w(W),Fe=W.width>0||W.height>0;if(be&&Fe&&!x)continue;let Ne=A(ce),Ie=Ne.position;be&&Ie!=="fixed"&&Ie!=="sticky"&&(Fe||Ne.display!=="contents")||oe.push({node:ce,childStyle:Ne,position:Ie,rect:W,layer:1,z:0})}if(oe.length>1){let ce=/flex|grid/.test(te);for(let W of oe)W.childStyle&&([W.layer,W.z]=nu(W.childStyle,W.position,ce));oe.sort((W,be)=>W.layer-be.layer||W.z-be.z)}for(let{node:ce,childStyle:W,position:be,rect:Fe}of oe)if(W)K(ce,L,!1,W,be,Fe);else{t.globalAlpha=L;let Ne=jl(t,ce,J,v,y,T,w,F),Ie=x?.within;Ie&&!x.text&&Ne&&Tr(J.color)&&(x.text=Ne.some(He=>Math.min(He.right,Ie.right)-Math.max(He.left,Ie.left)>Ai&&Math.min(He.bottom,Ie.bottom)-Math.max(He.top,Ie.top)>Ai))}};if(te==="contents"){X();return}let Z=ie??z(S);if(Fi(Z)||!w(Z))return;let Me=J.backgroundImage;if(x){if(R)x.touched=!0;else if(!x.loose){let oe=S.style;x.loose=J.animationName!=="none"||Me!=="none"&&J.backgroundAttachment.includes("fixed")||!!oe&&!!(oe.transform||oe.translate||oe.rotate||oe.scale)}}let Pe={x:Z.left-v,y:Z.top-y,w:Z.width,h:Z.height},le=ou(J.clipPath,Pe);le&&(t.save(),t.clip(le));try{let oe=Jl(J,Pe);oe?Ql(t,Pe,oe,()=>me(S,J,Me,Z,Pe,L,X,te==="inline")):me(S,J,Me,Z,Pe,L,X,te==="inline")}finally{le&&hs(t)}},V=(S,H,R,J)=>{let ee=S.backgroundColor,ie=Tr(ee),te=H!=="none",L=(ie||te)&&S.backgroundClip!=="text";if(L&&ie&&(t.beginPath(),t.roundRect(R.x,R.y,R.w,R.h,J()),t.fillStyle=ee,t.fill()),L&&te){let X={...R};s&&(X.x=Math.max(R.x,s.left-v),X.y=Math.max(R.y,s.top-y),X.w=Math.min(R.x+R.w,s.right-v)-X.x,X.h=Math.min(R.y+R.h,s.bottom-y)-X.y);let Z=S.backgroundAttachment.includes("fixed")?{x:-v,y:-y,w:innerWidth,h:innerHeight}:R;t.save(),t.beginPath(),t.roundRect(R.x,R.y,R.w,R.h,J()),t.clip(),Yl(t,S,Z,X,m),t.restore()}if(S.borderWidth!=="0px"){let X=ru.map(W=>({width:parseFloat(S[`border${W}Width`])||0,line:S[`border${W}Style`],color:S[`border${W}Color`]})),[Z,Me,Pe,le]=X.map(W=>W.width),oe=X.every(W=>W.width===Z&&W.line===X[0].line&&W.color===X[0].color),Le=[[R.x,R.y],[R.x+R.w,R.y],[R.x+R.w,R.y+R.h],[R.x,R.y+R.h]],ce=[[R.x+le,R.y+Z],[R.x+R.w-Me,R.y+Z],[R.x+R.w-Me,R.y+R.h-Pe],[R.x+le,R.y+R.h-Pe]];X.forEach(({width:W,line:be,color:Fe},Ne)=>{if(!(!(W>0)||be==="none"||!Tr(Fe)||oe&&Ne>0)){if(t.save(),t.beginPath(),oe)t.roundRect(R.x+W/2,R.y+W/2,R.w-W,R.h-W,Wl(J(),W/2));else{let[Ie,He,Xt,D]=[Le[Ne],Le[(Ne+1)%4],ce[(Ne+1)%4],ce[Ne]];Pi(J())&&(t.roundRect(R.x,R.y,R.w,R.h,J()),t.clip(),t.beginPath());for(let[N,ye]of[Mr(Ie,D),Mr(He,Xt),Mr(Xt,He),Mr(D,Ie)])t.lineTo(N,ye);t.clip(),t.beginPath();let P=[(Ie[0]+D[0])/2,(Ie[1]+D[1])/2],ue=[(He[0]+Xt[0])/2,(He[1]+Xt[1])/2];t.moveTo(...Mr(P,ue)),t.lineTo(...Mr(ue,P))}t.lineWidth=W,t.strokeStyle=Fe,t.setLineDash(be==="dashed"?[4,3]:[]),t.stroke(),t.restore()}})}},me=(S,H,R,J,ee,ie,te,L)=>{let X,Z=()=>X??=wi(H,J.width,J.height),Me=/blur\(([\d.]+)px\)/.exec(H.backdropFilter);Me&&Kl(t,ee,Z(),Number(Me[1])),t.globalAlpha=ie;let Pe=L?S.getClientRects():void 0;if(Pe&&Pe.length>1){let oe=(H.boxDecorationBreak||H.getPropertyValue("-webkit-box-decoration-break"))==="clone",Le=H.direction==="rtl",ce=0;for(let be of Pe)ce+=be.width;let W=0;for(let be of Pe){let Fe={x:be.left-v,y:be.top-y,w:be.width,h:be.height};t.save(),t.beginPath(),t.rect(Fe.x,Fe.y,Fe.w,Fe.h),t.clip(),oe||(Fe.x-=Le?ce-W-be.width:W,Fe.w=ce),W+=be.width;let Ne;V(H,R,Fe,()=>Ne??=wi(H,Fe.w,Fe.h)),t.restore()}}else V(H,R,ee,Z);if(S instanceof SVGSVGElement){ql(t,S,H.color,ee,m,p);return}if(S instanceof HTMLCanvasElement){S.settle?.(),S.width&&S.height&&Er(S)&&t.drawImage(S,ee.x,ee.y,ee.w,ee.h);return}if(S instanceof HTMLImageElement){let oe=S.currentSrc||S.src;if(!oe)return;let Le=S.complete&&S.naturalWidth&&Er(S,oe)?S:Bi(oe);ps(Le,m)&&Er(Le,oe)&&Mi(t,Le,Le.naturalWidth,Le.naturalHeight,ee,Z(),H);return}if(S instanceof HTMLVideoElement){S.readyState>=2&&S.videoWidth&&Er(S,S.currentSrc)&&Mi(t,S,S.videoWidth,S.videoHeight,ee,Z(),H);return}if(!S.firstChild)return;let le=S!==e&&H.overflow!=="visible"&&S!==document.body&&S!==document.documentElement;le&&(t.save(),t.beginPath(),t.roundRect(ee.x,ee.y,ee.w,ee.h,Z()),t.clip()),te(),le&&hs(t)};K(e,1);for(let S=0;S<h.length;S++){if(l){let H=z(h[S].element);if(!(H.right>l.left&&H.left<l.right&&H.bottom>l.top&&H.top<l.bottom))continue}K(h[S].element,h[S].opacity,!0)}t.globalAlpha=1}function ta(t,e,o,a,s){kr(t,e,{...s,origin:o,region:{left:o.left-a,top:o.top-a,right:o.left+o.width+a,bottom:o.top+o.height+a}})}var na={frosted:.29,clear:.55,hold:.35,fade:.5},bs={dim:.35,busy:.25,frost:3},zi={text:1.5,light:.5},xs={reading:.03,dim:.06,frost:1},Cr=16,Ii=384,oa=(t,e,o)=>{let a=Math.min(1,Math.max(0,(o-t)/(e-t)));return a*a*(3-2*a)},Hi=t=>oa(.1,.4,t.detail),hn;function Xi(t,e,o,a){hn===void 0&&(hn=document.createElement("canvas").getContext("2d",{willReadFrequently:!0}));let s=Math.max(2,Math.min(Ii,Math.round(e.w/o))),l=Math.max(2,Math.min(Ii,Math.round(e.h/o)));if(!hn)return null;(hn.canvas.width<s||hn.canvas.height<l)&&(hn.canvas.width=Math.max(hn.canvas.width,s),hn.canvas.height=Math.max(hn.canvas.height,l)),hn.fillStyle=a,hn.fillRect(0,0,s,l),hn.drawImage(t,e.x,e.y,e.w,e.h,0,0,s,l);let d;try{d=hn.getImageData(0,0,s,l).data}catch{return null}let m=(T,F)=>{let z=(Math.min(l-1,F)*s+Math.min(s-1,T))*4;return(.2126*d[z]+.7152*d[z+1]+.0722*d[z+2])/255},p=0,x=0,f=0,v=0;for(let T=0;T<Cr;T++)for(let F=0;F<Cr;F++){let z=Math.abs(Math.sin(F*12.9898+T*78.233)*43758.5453)%1,A=Math.abs(Math.sin(F*39.3468+T*11.135)*43758.5453)%1,K=Math.floor((F+z)/Cr*s),V=Math.floor((T+A)/Cr*l),me=m(K,V);v+=Math.abs((m(K+1,V)+m(K+2,V))/2-me)+Math.abs((m(K,V+1)+m(K,V+2))/2-me),p+=me,x+=me*me,f+=me>=.6?1:0}let y=Cr*Cr,h=Math.min(2,Math.max(1,1/o)),w=p/y;return{luma:w,contrast:Math.min(1,2*Math.sqrt(Math.max(0,x/y-w*w))),bright:f/y,detail:Math.min(1,2*v*h/y)}}var vs=t=>{let e=Hi(t);return{dim:bs.dim*oa(.3,.75,Math.max(t.luma,2*t.bright))+bs.busy*e*oa(.03,.2,t.bright),frost:bs.frost*e}},ys=(t,e)=>e==="light"?t.luma<.6||t.contrast>.32?"dark":"light":t.luma>.7&&t.contrast<.22?"light":"dark";function Wi(t,e){let o=null,a=null,s=e?"dark":"light",l=e?1:0,d=0,m=p=>{if(!o)return!0;if(!t)return Object.keys(p).some(v=>Math.abs(p[v]-o[v])>xs.reading);let[x,f]=[vs(o),vs(p)];return ys(p,s)!==ys(o,s)||Math.abs(f.dim-x.dim)>=xs.dim||Math.abs(f.frost-x.frost)>=xs.frost};return{read:p=>m(p)?(o=p,!0):!1,step:(p,x)=>{if(!o)return!1;let f=!a,v=!1;if(!a||x)a=o;else if(a!==o){let y=1-Math.exp(-Math.min(p,.1)/(t?na.clear:na.frosted)),h={...a};for(let w of Object.keys(h))h[w]+=(o[w]-h[w])*y;v=Object.keys(h).some(w=>Math.abs(h[w]-o[w])>.004),a=v?h:o}if(t){let y=ys(o,s);d=y===s?0:d+p,y!==s&&(f||x||d>=na.hold)&&(s=y,d=0);let h=s==="dark"?1:0;l=f||x?h:l<h?Math.min(h,l+p/na.fade):Math.max(h,l-p/na.fade),v||=l!==h||d>0}return v},tone:()=>t&&o?s:null,apply:(p,x=null)=>{if(!a)return;let f=Hi(a);if(t){let h=vs(a);p.frost=Math.max(p.frost??0,Math.round(h.frost/1.5)*1.5);let w=x?x==="light"?1:0:l;p.dim=h.dim*w*w*(3-2*w);return}let v=Math.round(f*12)/64;p.lift=p.lift*(1-v)+((x?x==="light":e)?0:v),p.gain*=1-v,p.curve*=1-v,p.saturation*=1-v;let y=a.luma*(1-f)*(1-oa(.1,.4,a.contrast));p.shadow={...p.shadow,alpha:Math.min(1,p.shadow.alpha*(1+zi.text*f)*(1-zi.light*oa(.6,.95,y)))}}}}var su=Symbol.for("pv"),iu=0;function Gn(t,e,o,a,s,l){e||(e={});var d,m,p=e;if("ref"in p&&typeof t!="function")for(m in p={},e)m=="ref"?d=e[m]:p[m]=e[m];var x={type:t,props:p,key:o,ref:d,__k:null,__:null,__b:0,__e:null,__c:null,constructor:su,__v:--iu,__i:-1,__u:0};return(s||l)&&(x.__source=s,x.__self=l),pe.vnode&&pe.vnode(x),x}var lu=Ra(null);function _s(t,e="liquid"){let o=us(lu);return t??o??e}var fo={frost:10,light:{gamma:1.4,lift:128/255,gain:.55,curve:.06,saturation:1.2,shine:.198,sheen:.099,hairline:.38,hairlineCap:.3},dark:{gamma:.8,lift:30/255,gain:.83,curve:.405,saturation:1.3,shine:.275,sheen:.0825,hairline:.46,hairlineCap:0},shadow:{control:{y:7,sigma:2.2,alpha:.012},panel:{y:8,sigma:12,alpha:.06},floating:{y:8,sigma:24,alpha:.12},floatingDark:{y:8,sigma:24,alpha:.18}}},ra={bezel:.36,pull:1.3,split:.22,light:{shine:.165,sheen:.099,hairline:.34,hairlineCap:.3},dark:{shine:.22,sheen:.0825,hairline:.34,hairlineCap:0}};function Ms(t,e){if(e<.45)return null;let o=.2126*t[0]+.7152*t[1]+.0722*t[2];return o<.52?"light":o>.78?"dark":null}function $i(t,e=1){let{shine:o,sheen:a,hairline:s,hairlineCap:l}=t?fo.dark:fo.light;return{shine:o,sheen:a,hairline:s,hairlineCap:l,body:e}}var ws={follow:1,shine:1.5,dark:{gain:.62,curve:.34}};function aa(t,e,o,a,s=!1,l=.5){let d=a?fo.dark:fo.light,m=Math.max(1,Math.min(e,o)),p=q((m-64)/96),{control:x,panel:f,floating:v,floatingDark:y}=fo.shadow,h=t==="hybrid",w=t==="clear",T=t==="frosted"?q(l)-.5:0,F=1-(a?.3:.5)*T;return{...T?{...d,lift:a?d.lift:q(d.lift*(1+.5*T)),gain:d.gain*F,curve:d.curve*F,saturation:d.saturation*(1-.4*T)}:d,...T?{frost:fo.frost*(1+.8*T)}:void 0,...w?{frost:0,lift:0,gain:1,curve:0,saturation:1,split:ra.split}:void 0,...h&&a?ws.dark:void 0,shine:d.shine*(h?ws.shine:1),...w?a?ra.dark:ra.light:void 0,dark:a,follow:h&&!a?ws.follow:void 0,...h&&a?{kitLight:.6,hairline:0}:void 0,bezel:Math.min(20,m*(w?ra.bezel:.25)),pull:Math.min(w?ra.pull:1,120/m),shadow:s?a?y:v:{y:We(x.y,f.y,p),sigma:We(x.sigma,f.sigma,p),alpha:We(x.alpha,f.alpha,p)}}}var qi=1.08,uu=1.04,Vi=.08,cu=6,fu=.25,Yi=new WeakMap;var Ts=new WeakMap,Da=(t,e,o,a)=>Ts.get(t)?.(e,o,a),sa={tint:.85,blur:3,in:14,out:7,after:500},du=200,ji=.16,Ki=.15,Pa={x:24,y:20},ia={amount:.5,in:30,out:5,even:4,back:12},Ba={after:120,apart:50},Ji=0,Zi=0;function hu(t,e){let o=()=>{let a=Math.max(Ji,Zi+Ba.after)-performance.now();if(a>0)return t(window.setTimeout(o,a));Ji=performance.now()+Ba.apart,t(0),e()};t(window.setTimeout(o,Ba.after))}var Es=24,Ss=128,mu=`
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
`;function Qi(){return Gn("style",{href:"liquid-glass",precedence:"default",children:mu})}function el({material:t="clear",droplet:e="none",tint:o,blur:a,backdrop:s,live:l=!1,slack:d=0,except:m,trigger:p,disabled:x=!1,swell:f=!0,flash:v=0,pulse:y,pulseHold:h,pull:w=!0,restHeight:T,optics:F,surface:z,darkSurface:A,look:K,floating:V=!1}){let me=_s(z==="clear"?void 0:z),S=z==="clear"?z:me,H=t==="clear"&&S!=="liquid"?S:null,R=H&&(A??H),J=H==="frosted"||H==="clear"?K:void 0,ee=J?.amount??.5,ie=J?.color??"",te=!!J?.adaptive,L=!!J,X=o??.6,Z=a??0,Me=!H&&o===void 0&&a===void 0&&F?.dark?.tint===void 0,Pe=Sn(null),le=Sn(e);le.current=e;let oe=Math.max(0,typeof d=="number"?d:d.x??0),Le=Math.max(0,typeof d=="number"?d:d.y??0),ce=typeof d=="object"&&!!d.fixedWidth,W=Sn({tint:X,blur:Z,covers:Me,optics:F,restHeight:T,surfaced:H,surfacedDark:R,floating:V,amount:ee,dye:ie,adaptive:te,squircle:L});W.current={tint:X,blur:Z,covers:Me,optics:F,restHeight:T,surfaced:H,surfacedDark:R,floating:V,amount:ee,dye:ie,adaptive:te,squircle:L};let be=Sn(null);er(()=>be.current?.(),[e,X,Z,Me,F,T,H,R,V,ee,ie,te,L]);let Fe=Sn(null),Ne=Sn(h);Ne.current=h;let Ie=Sn(null),He=Sn(e);er(()=>{let D=He.current;He.current=e,D!==e&&D!=="none"&&e!=="none"&&Ie.current?.()},[e]);let Xt=Sn(y);return er(()=>{Object.is(Xt.current,y)||(Xt.current=y,Fe.current?.())},[y]),er(()=>{let D=Pe.current,P=D?.parentElement,ue=D?.getContext("2d"),N=x?null:Qo();if(!D||!P||!ue||!N)return;let ye=t==="clear",$=0,ae=0,Tt=!1,ft=null,Xe=null,At=[1,1,1],st=[[1,1,1],[1,1,1]],nt=null,Wt=1,Pt=null,Rt=!1,mn,dt=1,Fr=!1,$t=!1,Un=!1,Yn=!1,ho=!1,k={canvas:document.createElement("canvas"),ctx:null,key:"",at:0,stale:!0,fill:"",notes:[],taken:0,others:0,changes:0,size:"",lx:0,ly:0,sx:0,sy:0,pinned:[],painted:[],pins:[],rigid:!1,ex:0,ey:0,a:1,d:1,e:0,f:0,box:{left:0,top:0,right:0,bottom:0},read:"",scrolled:!1,timer:0,near:void 0},zn={x:0,v:0},nn={x:0,v:0},pn={x:0,v:0},mo={x:1,v:0},kt={x:0,v:0},xe=[],jn=[],rr=(O,Ee,ve,Oe)=>{let $e=`${Ee.toFixed(1)}|${ve.toFixed(3)}|${Oe.toFixed(3)}`;if(jn[O]===$e)return;jn[O]=$e;let Ue=xe[O].el.style;Ue.setProperty("--glass-drop-x",`${Ee.toFixed(1)}px`),Ue.setProperty("--glass-drop-size",ve.toFixed(3)),Ue.setProperty("--glass-drop-out",Oe.toFixed(3))},ar=0,po=0,Tn=0,Lo=0,sr=[],Fo=0,go=0,gn=0,bo=!1,Ar=()=>{bo=!1,Yn?(nn.v+=Pa.x,pn.v+=Pa.y):gn=ji},bn=0,on=0,Pr="",la="",Br="",Kn=0,Dr=O=>{Pr!==O&&(Pr=O,O?P.style.setProperty("--glass-bend",O):P.style.removeProperty("--glass-bend"))},ir=()=>1+2*cu/Math.max($,1),Bt=0,rn=null,Jn=0,lr=O=>{O||rn===null?(clearTimeout(Jn),Jn=0,rn===null&&(Bt=O?1:0),rn!==(O?1:0)&&(O||rn!==null)&&(fe.dirty=!0),rn=O?1:0,O&&N.wake()):rn&&!Jn&&(Jn=window.setTimeout(()=>{Jn=0,rn=0,N.wake()},sa.after))},xn=null,it="",Zn=0,Ao=0,Qn=null,Gr="",ur=!1,ua=O=>{clearTimeout(Ao);let Ee=performance.now(),ve=Zn+du-Ee;if(ve>0){Ao=window.setTimeout(()=>ua(O),ve);return}Zn=Ee;let Oe=`${k.changes}|${O.x}|${O.y}|${$}|${ae}|${O.a}|${O.d}|${k.fill}`;xn&&Oe!==Gr&&(Gr=Oe,Qn=Xi(k.canvas,{x:O.x,y:O.y,w:$*O.a,h:ae*O.d},O.a,k.fill)),!(!Qn||!xn?.read(Qn))&&(ur=!0,fe.dirty=!0,N.wake())},Po=()=>{let O=mn&&Ms(mn.color,mn.alpha),Ee=O?O==="light"?"dark":"light":xn?.tone()??(Rt?"dark":"light");P.dataset.glassTone!==Ee&&(P.dataset.glassTone=Ee)},fe={canvas:D,ctx:ue,dirty:!0,visible:!1,button:f,flash:v,pull:w&&f,grow:1,step:(O,Ee)=>{let ve=rn??0,Oe=Bt!==ve;Oe&&(Bt+=(ve-Bt)*Math.min(1,O*(ve?sa.in:sa.out)),(Ee||Math.abs(ve-Bt)<.004)&&(Bt=ve,fe.dirty=!0));let $e=!!xn?.step(O,Ee);if(xn&&($e||ur)&&(Po(),fe.dirty=!0),ur=$e,Ee){zn.x=nn.x=pn.x=zn.v=nn.v=pn.v=0,kt.x=Tt&&le.current==="apart"?1:0,kt.v=0;for(let jt of sr)jt.x=kt.x,jt.v=0;return Fo=kt.x?0:1,on=Yn?1:0,go=gn=bn=0,bo=!1,Dr(""),mo.x=1,fe.grow=1,dt!==1&&(fe.dirty=!0),dt=1,!1}let Ue=go>0;go=Math.max(0,go-O);let lt=gn>0;gn=Math.max(0,gn-O);let yt=Yn||Ue||lt?1:0,qt=Un||f&&fe.held===!0||Ue,Hn=qt?Math.min(qi,ir()):yt?Math.min(uu,ir()):1,Vt=Ht(zn,qt?1:0,En.press,O),an=Ht(nn,yt,En.hoverX,O),Yt=Ht(pn,yt,En.hoverY,O),dr=Ht(mo,Hn,En.press,O),yn=le.current==="apart"&&fe.visible&&!Un,hr=xe.length>0,Gt=Tt?Ht(kt,yn?1:0,hr?yn?En.budBody:En.budIn:yn?En.dropletOut:En.dropletIn,O):!1;Lo=hr&&yn?Lo+O:0;for(let jt=0;jt<xe.length;jt++){let Be=yn&&Lo>=Dn.wait+(jt?Dn.lead+(jt-1)*Dn.stagger:0);(Ht(sr[jt]??={x:0,v:0},Be?1:0,Be?En.budOut:En.budIn,O)||yn&&!Be)&&(Gt=!0)}Fo=q(Fo+(yn?-1:1)*O*12),bo&&(yn||kt.x<Ki)&&Ar(),bn=q(bn+((Ue?1:0)-bn)*Math.min(1,O*(Ue?ia.in:ia.out))),!Ue&&bn<.004&&(bn=0),on=q(on+(yt-on)*Math.min(1,O*(yt>on?ia.even:ia.back)));let sn=bn*ia.amount*2*Vi;Dr(bn?`${(1+sn*(nn.x-on)*ae/Math.max($,1)).toFixed(4)} ${(1+sn*(pn.x-on)).toFixed(4)}`:""),fe.grow=mo.x;let eo=1-dt>.004;return dt=eo?dt+(1-dt)*Math.min(1,O*14):1,Vt||an||Yt||dr||Gt||Ue||lt||bo||bn>0||eo||Oe||$e||ye&&l&&fe.visible},lens:O=>{if(O){$=P.offsetWidth,ae=P.offsetHeight;let Re=getComputedStyle(P),Zt=se=>se.endsWith("%")?Math.min($,ae)*parseFloat(se)/100:parseFloat(se)||0,Qe=Zt(Re.borderTopLeftRadius);ft=Qe>=Math.min($,ae)/2-.5?null:Qe;let ln=[Qe,Zt(Re.borderTopRightRadius),Zt(Re.borderBottomRightRadius),Zt(Re.borderBottomLeftRadius)];Xe=ft!==null&&ln.some(se=>Math.abs(se-Qe)>.01)?ln:null;let un=Tt,cn=le.current==="none"?[]:[...P.children].filter(se=>se.hasAttribute("data-glass-drop"));Tt=cn.length>0;let Rn=cn.length===1?cn[0].dataset.glassDrop:"",Qt=Rn==="above"||Rn==="beside";xe=cn.length>1||Qt?cn.map(se=>({x:se.offsetLeft+P.clientLeft+se.offsetWidth/2-$/2,y:se.offsetTop+P.clientTop+se.offsetHeight/2-ae/2,r:se.offsetWidth/2,el:se})).sort((se,kn)=>se.x-kn.x).slice(0,4):[],jn.length=0,ar=xe.length>1?Math.max(0,$/2-(xe[0].x-xe[0].r-Math.max(0,xe[1].x-xe[1].r-xe[0].x-xe[0].r))):0,po=Rn==="above"?Math.max(0,-ae/2-(xe[0].y-xe[0].r)):0,Tn=Rn!=="beside"?0:xe[0].x<0?-Math.max(0,-$/2-(xe[0].x-xe[0].r)):Math.max(0,xe[0].x+xe[0].r-$/2),Tt!==un&&N.wake();let rt=N.resolveColor(yr(P.parentElement));if(At=[rt[0],rt[1],rt[2]],ye){let se=W.current.optics,kn=.2126*At[0]+.7152*At[1]+.0722*At[2],bt=se?.tintColor||getComputedStyle(P).getPropertyValue("--glass-tint").trim()||(kn>.5?"":se?.dark?.tintColor??""),_e=bt?N.resolveColor(bt):null,wt=_e?[_e[0],_e[1],_e[2]]:kn>.5?[1,1,1]:[0,0,0];Rt=(.2126*wt[0]+.7152*wt[1]+.0722*wt[2]>.5?"light":"dark")==="dark";let{dye:no,adaptive:wn,surfaced:Lt}=W.current,Se=no?N.resolveColor(no):null;mn=Se?{color:[Se[0],Se[1],Se[2]],alpha:Se[3]}:void 0;let _n=wn?`${Lt}:${Rt}`:"";_n!==it&&(it=_n,xn=_n?Wi(Lt==="clear",Rt):null,_n&&(k.stale=!0),Zn=0),Po(),st=[wt,wt];let ut=Rt?{...se,...se?.dark}:se,_t=ut?.borderColor&&(ut.borderAlpha??0)>0?N.resolveColor(ut.borderColor):null;nt=_t?[[_t[0],_t[1],_t[2]],[_t[0],_t[1],_t[2]]]:null,Wt=_t?q((ut?.borderAlpha??0)*_t[3]):1;let Ot=(ut?.outlineAlpha??0)>0?N.resolveColor(ut?.outlineColor||"#000000"):null;Pt=Ot?{color:[Ot[0],Ot[1],Ot[2]],alpha:q((ut?.outlineAlpha??0)*Ot[3])}:null,dt=1,$t=!0}else{let se="glassReady"in P.dataset,kn=P.style.transition;P.style.transition="none",se&&delete P.dataset.glassReady;let bt=getComputedStyle(P),_e=N.resolveColor(bt.backgroundColor),wt=bt.borderTopStyle==="solid"&&parseFloat(bt.borderTopWidth)||0,Nt=N.resolveColor(bt.borderTopColor),no=bt.backgroundImage!=="none"||bt.borderTopStyle!=="solid"&&bt.borderTopStyle!=="none";se&&(P.dataset.glassReady="",getComputedStyle(P).backgroundColor),P.style.transition=kn;let wn=Zo(At,[_e[0],_e[1],_e[2]],_e[3]),Lt=wt>0&&Nt[3]>.02?Zo(wn,[Nt[0],Nt[1],Nt[2]],Nt[3]):null;Fr=no||_e[3]<.02&&!Lt;let Se=$t?Zo(st[0],st[1],dt):wn,_n=$t&&nt?Zo(nt[0],nt[1],dt):Lt??wn,ut=$t&&(Se.some((_t,Ot)=>Math.abs(_t-wn[Ot])>.004)||!!nt!=!!Lt);st=[Se,wn],nt=Lt?[_n,Lt]:null,dt=ut?0:1,$t=!0,ut&&N.wake()}}if($<2||ae<2)return null;if(Fr)return ho&&(ho=!1,delete P.dataset.glassReady),null;let Ee=q(zn.x,-.12,1.15),ve=Math.max(.5,mo.x),Oe=We(1,Math.min(qi,ir()),Ee)/ve,$e=ae*Vi/ve,Ue=xe.length>0,lt=Tt?q(kt.x,0,Ue?1.2:1.06):0,yt=Ue?ar*lt:ae*(1+fu)*lt,qt=po*(1-lt),Hn=Math.abs(Tn)*(1-lt),Vt=Math.sign(Tn),an=Math.max(1,W.current.restHeight??ae),Yt=ae/2*Oe+$e*pn.x,dr=($/2-ae/2)*Oe+$e*We(nn.x-pn.x,nn.x*.5,Bn(0,.15,lt)),yn=Ue?Math.ceil((xe[xe.length-1].x-($/2-ar))*Dn.overshoot)+2:0,hr=Math.max($/2*Oe+$e*nn.x,!Ue&&lt>.001?dr+Yt:0),Gt=fe.pulled?.sx??1,sn=fe.pulled?.sy??1,eo=Kn>0?Kn:Gt===1&&sn===1?0:Math.max($,ae)<=Ge.smallUntil?Ge.smallStretchMax:Ge.stretchMax,jt=f?Math.ceil(rs(ae)/4)+3:0,Be=W.current.optics,mr=(Be?.shadow??1)>0,xo=(f?34:34*.6)*Math.max(.05,Be?.shadowSoftness??1)*1.5,Ha=((f?22:22*.5)*Math.max(0,Be?.shadowOffset??1)*1.6+xo)/wr,vo=mr&&(Be?.shadowSoftness??1)>1?Math.ceil(an*xo/wr)+8:0,Nr=Be?.bendMode!=="bezel"?0:Be.bendDepth===void 0?Math.min(.3*Math.min($,ae),36):q(Be.bendDepth)*Math.min($,ae)/2,we=Nr>0?{depth:Nr,bend:(Be?.refraction??2)*.5*Nr,zoom:Be?.zoom,split:.2*Math.max(0,Be?.dispersion??.6),shine:Be?.rimShine}:void 0,De=we&&we.bend<0?Math.ceil(-we.bend)+2:0,Ct=Rt?W.current.surfacedDark:W.current.surfaced,Je=Ct&&Ct!=="liquid"?aa(Ct,$,an,Rt,W.current.floating,W.current.amount):void 0;Je&&W.current.squircle&&(Je.squircle=!0,Je.tint=mn,xn?.apply(Je,mn&&Ms(mn.color,mn.alpha)));let ot=Je?Math.ceil(2.5*Math.max(fo.frost,Je.frost??0,Je.shadow.sigma))+2:0,Or=!Je&&Be?.frame?$i(Rt):void 0,Ur=Or?ce?14:26:0,da=Re=>Math.max(8,ot,Ur,Math.ceil(hr*(1+Re)-$/2+2),jt,yn,vo,De,Tn?Math.ceil(Math.abs(Tn))+10:0),ha=Re=>Math.max(10,ot,Ur,Math.ceil(Yt*(1+Re)-ae/2+2),jt,Math.ceil(vo/3),De,po?Math.ceil(po)+10:0),Ze=da(eo),Do=ha(eo),pt=Math.max(Je?ot+Je.shadow.y:mr?Math.round(an*Math.max(.8,Ha+.08)+4)+(vo?8:0):Do,De),gt=Do+(oe>0||Le>0?(Es-(Math.ceil(ae)+Do+pt)%Es)%Es:0),Go=eo?{x:Ze-da(0),top:Do-ha(0)}:void 0,zr=oe>0&&!ce?(Ss-(Math.ceil($)+2*Ze)%Ss)%Ss:0,Ir=`${Ze+$/2}px ${gt+ae/2}px`,Kt=Gt===1&&sn===1?"":`${(1/Gt).toFixed(6)} ${(1/sn).toFixed(6)}`;(Kt!==la||Kt&&Ir!==Br)&&(D.style.transformOrigin=Br=Ir,D.style.scale=la=Kt);let yo=P.getBoundingClientRect(),wo=q(zn.x),Hr=an/wr,Xr=We(wr*.42,62,wo),pr=ft===null?999:ft*(Yt/(ae/2)),ma=Xe?Xe.map(Re=>Re*(Yt/(ae/2))):void 0,{optics:he,covers:gr}=W.current,br=gr||Je?.kitLight!==void 0?Bt:0,to=br?We(W.current.tint,Math.max(W.current.tint,sa.tint),br):W.current.tint,Wr=br?We(W.current.blur,Math.max(W.current.blur,sa.blur),br):W.current.blur,pa=q(Rt?he?.dark?.tint??to:to);Je?.kitLight!==void 0&&(Je.kitLight=pa);let $r=Math.max(q(he?.light??1,0,3),1e-4),qr=ae*.34*sn*Bn(0,.15,lt)*(1-Bn(.8,1,lt)),Jt=Math.hypot(Yt*sn,yt*Oe*Gt/2)-Yt*sn,Vr=Ue?xe.flatMap((Re,Zt)=>{let Qe=Math.min(sr[Zt]?.x??0,1+Dn.overshoot),ln=We(Dn.seed,1,Bn(0,Math.min(1,Dn.grown+Zt*Dn.grownStep),Qe)),un=We(We(xe[0].x,Re.x,q(Dn.from)),Re.x,Qe);if(rr(Zt,un-Re.x,ln,q(Qe)),Qe<=.001)return[];let cn=an*Dn.softness*Bn(0,.15,Qe)*(1-Bn(.8,1,Qe));return[{x:un,y:Re.y+qt/2,r:Re.r*ln,k:cn*(1-.6*Fo)}]}):void 0,No=O?new Map:void 0;return{left:-Ze-P.clientLeft,top:-gt-P.clientTop,width:$+2*Ze+zr,height:ae+gt+pt,room:Go,unit:Hr,cx:Ze+$/2,cy:gt+ae/2-qt/2,hx:(($/2-yt/2)*Oe+$e*nn.x)*Gt+Hn/2,hy:Yt*sn+qt/2,radius:pr,corners:ma,bodyX:-yt/2*Oe*Gt+Vt*Hn/2,droplets:Vr,droplet:!Ue&&lt>.001?{x:dr*Gt,r:Yt*sn,k:We(qr,Math.min(qr,4*Jt),Fo)}:void 0,bevel:(ft===null?Xr:Math.min(Xr,pr/Hr*1.2))*Math.max(.05,he?.bevel??1),band:ft===null||Tt?void 0:Xr*.35*Math.max(.05,he?.bendDepth??1),face:Je,frame:Or,shadow:.12*We(.55,1,wo)*Math.max(0,he?.shadow??1)/$r,shadowSoftness:34*We(.6,1,wo)*Math.max(.05,he?.shadowSoftness??1),shadowOffset:22*We(.5,1,wo)*Math.max(0,he?.shadowOffset??1),shadowFlush:he?.shadowFlush,strength:$r,tune:he&&{rim:he.rim,rimWidth:he.rimWidth,fresnel:he.fresnel,inner:he.inner,reflection:he.reflection,caustic:he.caustic,mirror:he.mirror,bendCurve:he.bendCurve,bendDepth:he.bendDepth,saturation:he.saturation,frostEdge:he.frostEdge},color:Zo(st[0],st[1],dt),border:nt?Zo(nt[0],nt[1],dt):void 0,borderAlpha:ye?Wt:void 0,borderWidth:ye?he?.borderWidth:void 0,outline:ye&&Pt?{...Pt,width:Math.max(0,he?.outlineWidth??1)}:void 0,surface:At,edgeClear:.2,cursorLight:he?.cursorLight??!0,pointerLight:he?.pointerLight??!0,reflection:ye?{height:an,live:l,paint:(Re,Zt)=>{let Qe=P.getBoundingClientRect(),ln={left:Qe.left+(Qe.width-$)/2-Ze,top:Qe.top+(Qe.height-ae)/2-gt,width:$+2*Ze+zr,height:ae+gt+pt};ta(Re,(s?P.closest(s):null)??document.body,ln,Zt,{skip:un=>un===P||un.hasAttribute("data-glass-skip")||!!m&&un.matches(m),onStale:Dt,seen:No})}}:void 0,refraction:ye?{front:!1,paint:(Re,Zt,Qe)=>{Re.translate(Ze,gt);let ln=Qr(At),un=ln!==k.fill;k.fill=ln;let cn=(s?P.closest(s):null)??document.body,Rn=P.getBoundingClientRect(),Qt=Rn.left+(Rn.width-$)/2,rt=Rn.top+(Rn.height-ae)/2,se=Re.canvas,kn=`${se.width}:${se.height}:${Math.round(Qt*2)}:${Math.round(rt*2)}:${Math.round(scrollX)}:${Math.round(scrollY)}`,bt=performance.now();k.ctx||(k.ctx=k.canvas.getContext("2d"));let _e={left:Qt-Ze,top:rt-gt,right:Qt+$+Ze,bottom:rt+ae+pt},wt=Qt-k.lx+scrollX-k.sx,Nt=rt-k.ly+scrollY-k.sy,no=k.pinned.filter(Ce=>{let Ut=Ce.getBoundingClientRect();return Ut.width>0&&Ut.height>0&&Ut.right>_e.left&&Ut.left<_e.right&&Ut.bottom>_e.top&&Ut.top<_e.bottom}),wn=scrollX===k.sx&&scrollY===k.sy?no.every(Ce=>k.painted.includes(Ce)):k.rigid&&!no.length&&!k.pins.some(Ce=>Ce.right>wt-Ze&&Ce.left<wt+$+Ze&&Ce.bottom>Nt-gt&&Ce.top<Nt+ae+pt),Lt=!l&&wn&&k.size===`${se.width}:${se.height}`&&Math.abs(wt)<.05&&Math.abs(Nt)<.05,Se=Re.getTransform(),_n=kn!==k.key,ut=!l&&k.ex+k.ey>0&&wn&&Se.a===k.a&&Se.d===k.d&&wt-Ze>k.box.left-.05&&Nt-gt>k.box.top-.05&&wt+$+Ze<k.box.right+.05&&Nt+ae+pt<k.box.bottom+.05,_t=k.scrolled;k.scrolled=!1,k.near!==fe.near&&(k.near=fe.near,k.stale=!0);let Ot=bt-k.at>(l?12:120),Oo=Lt&&_t,_o=!1,Uo=!!k.ctx&&(k.stale||(ut?un:_n&&!Lt||Ot&&!Oo));if(clearTimeout(k.timer),k.timer=0,k.ctx&&Uo){k.stale=!1,k.key=kn,k.at=bt,k.size=`${se.width}:${se.height}`,k.lx=Qt,k.ly=rt,k.sx=scrollX,k.sy=scrollY;let Ce=l?0:oe,Ut=l?0:Le,Mo=Math.round(Ce*Se.a),Eo=Math.round(Ut*Se.d);k.ex=Mo,k.ey=Eo,k.a=Se.a,k.d=Se.d,k.e=Se.e,k.f=Se.f,k.box={left:-Ze-Ce,top:-gt-Ut,right:$+Ze+Ce,bottom:ae+pt+Ut};let ba={left:_e.left-Ce,top:_e.top-Ut,right:_e.right+Ce,bottom:_e.bottom+Ut};(k.canvas.width!==se.width+2*Mo||k.canvas.height!==se.height+2*Eo)&&(k.canvas.width=se.width+2*Mo,k.canvas.height=se.height+2*Eo);let Ho=k.others<4||k.taken%24<2;k.taken++,Ho||(k.notes.length=0);let Xo=Ho?Oi(k.ctx,k.notes):k.ctx;Xo.setTransform(1,0,0,1,0,0),Xo.clearRect(0,0,k.canvas.width,k.canvas.height),Xo.setTransform(Se.a,Se.b,Se.c,Se.d,Se.e+Mo,Se.f+Eo);let oo={pinned:[],touched:!1,loose:!1,text:!1,within:{left:Qt,top:rt,right:Qt+$,bottom:rt+ae}};kr(Xo,cn,{origin:{left:Qt,top:rt},region:ba,pinnedIn:_e,skip:Xn=>Xn===P||Xn.hasAttribute("data-glass-skip")||!!fe.near?.includes(Xn)||!!m&&Xn.matches(m),onStale:()=>{k.stale=!0,fe.dirty=!0,N.wake()},found:oo,seen:No}),_o=Ho&&Ui(),Ho&&(k.others=_o?0:k.others+1),_o||k.changes++,(W.current.covers||W.current.surfaced==="hybrid")&&lr(oo.text),xn&&ua({x:Se.e+Mo,y:Se.f+Eo,a:Se.a,d:Se.d}),k.pinned=oo.pinned,k.rigid=!oo.loose,k.painted=[],k.pins=[];for(let Xn of oo.touched?oo.pinned:[]){let n=Xn.getBoundingClientRect();n.width>0&&n.height>0&&n.right>_e.left&&n.left<_e.right&&n.bottom>_e.top&&n.top<_e.bottom&&(k.painted.push(Xn),k.pins.push({left:n.left-Qt,top:n.top-rt,right:n.right-Qt,bottom:n.bottom-rt}))}}let fn=ut&&!Uo,zo=fn?-Math.round(k.ex+k.a*wt+k.e-Se.e):-k.ex,ga=fn?-Math.round(k.ey+k.d*Nt+k.f-Se.f):-k.ey,ke=`${se.width}:${se.height}:${zo}:${ga}`,Io=ke!==k.read;k.read=ke;let Yr=un||Io||Uo&&!_o;return(Yr||!Qe)&&(Re.fillStyle=ln,Re.fillRect(-Ze,-gt,$+2*Ze+zr,ae+gt+pt),Re.save(),Re.setTransform(1,0,0,1,0,0),Re.drawImage(k.canvas,zo,ga),Re.restore()),(fn?!Lt||!_t&&bt-k.at>Ba.after:Oo&&Ot&&!Uo)&&hu(Ce=>k.timer=Ce,()=>{k.stale=!0,fe.repaint=!0,N.wake()}),fn&&Io&&(Zi=bt),Yr||_o&&"same"},refract:We(44,37,wo)*Math.max(0,he?.refraction??1),magnify:Math.max(0,he?.magnify??0),dispersion:Math.max(0,he?.dispersion??.12),blurCenter:Math.max(0,he?.clearBlur??.35),blurEdge:Math.max(0,he?.clearBlurEdge??2.2),frost:Je?0:pa,blur:Je?Je.frost??fo.frost:Wr,blurMix:he?.frostMix,radial:he?.bendMode==="radial"?.065*Math.max(0,he?.refraction??1):void 0,bezel:we}:void 0,screenX:yo.left+yo.width/2,screenY:yo.top+yo.height/2,scale:yo.width/Math.max($*Gt,.001)}},drawn:()=>{ho||(ho=!0,P.dataset.glassReady="")},lost:()=>{delete P.dataset.glassReady,ho||delete P.dataset.glassTone,fe.grow=1}},cr=()=>P.matches(":disabled, [aria-disabled='true']"),Dt=()=>{fe.dirty=!0,N.wake()};be.current=Dt,Ie.current=()=>{!f||P.matches(":disabled")||(Tt&&le.current==="merged"&&kt.x>=Ki?bo=!0:Ar(),Dt())},Fe.current=()=>{!f||P.matches(":disabled")||(Yn&&(nn.v+=Pa.x,pn.v+=Pa.y),go=Math.max(0,Ne.current??ji),N.light(fe),Dt())},Yi.set(P,()=>{N.light(fe),Dt()}),Ts.set(P,(O,Ee,ve)=>{Kn!==ve&&(fe.dirty=!0),Kn=ve,fe.pulled={x:0,y:0,sx:O,sy:Ee},fe.repaint=!0,N.wake()});let Ia=()=>{Yi.delete(P),Ts.delete(P)},ca=()=>{!f||cr()||(Un=!0,N.wake())},fr=()=>{Un=!1,N.wake()},vt=O=>{!f||O.pointerType!=="mouse"||cr()||(Yn=!0,Dt())},vn=()=>{Un=!1,Yn=!1,Dt()},ht=(p?P.closest(p):null)??P;ht!==P&&(fe.pressArea=ht),ht.addEventListener("pointerdown",ca),ht.addEventListener("pointerup",fr),ht.addEventListener("pointercancel",fr),ht.addEventListener("pointerenter",vt),ht.addEventListener("pointerleave",vn);let C=new IntersectionObserver(([O])=>{fe.visible=O.isIntersecting;let{width:Ee,height:ve}=O.boundingClientRect;ye&&fe.parts&&!fe.parts.includes("pass")&&Ee*ve*Math.min(window.devicePixelRatio||1,2)**2>=12e4&&N.prepare(fe.parts=[...fe.parts,"pass"]),Dt()});C.observe(P);let fa=new ResizeObserver(Dt);fa.observe(P),P.addEventListener("glass-measure",Dt);let Bo=new MutationObserver(Dt);Bo.observe(P,{childList:!0,attributes:!0,attributeFilter:["class","disabled","aria-pressed","aria-checked","aria-selected","aria-expanded","data-state"]});let mt=O=>{let Ee=O.target instanceof Element?O.target:null;if(!Ee)k.scrolled=!0;else if(Ee.contains(P))k.stale=!0;else{let ve=Ee.getBoundingClientRect(),Oe=D.getBoundingClientRect();if(!(ve.right>Oe.left&&ve.left<Oe.right&&ve.bottom>Oe.top&&ve.top<Oe.bottom))return}fe.repaint=!0,N.wake()};ye&&addEventListener("scroll",mt,{passive:!0,capture:!0});let Ke=[];if(ye){let{surfaced:O,surfacedDark:Ee,optics:ve,squircle:Oe,restHeight:$e}=W.current,Ue=!1;if(O==="hybrid"){let[qt,Hn,Vt]=N.resolveColor(yr(P.parentElement));Ue=.2126*qt+.7152*Hn+.0722*Vt<=.5}let lt=Ue?Ee:O,yt=!!lt&&lt!=="liquid";yt?Ke.push("face"):ve?.frame&&Ke.push("frame"),yt&&Ue&&Ke.push("lit"),!yt&&ve?.bendMode&&ve.bendMode!=="edge"&&Ke.push("bend"),(Oe||ve?.frame||ve?.bendMode||$e!==void 0)&&Ke.push("pass")}let In=le.current==="merged"&&!!P.querySelector(':scope > :is([data-glass-drop="beside"], [data-glass-drop="above"])');return fe.parts=le.current==="apart"||In?[...Ke,"drops"]:Ke,N.add(fe),le.current==="merged"&&!In&&N.prepare([...Ke,"drops"],!0),()=>{N.remove(fe),clearTimeout(k.timer),clearTimeout(Jn),clearTimeout(Ao),ue.clearRect(0,0,D.width,D.height),C.disconnect(),fa.disconnect(),P.removeEventListener("glass-measure",Dt),Bo.disconnect(),removeEventListener("scroll",mt,{capture:!0}),ht.removeEventListener("pointerdown",ca),ht.removeEventListener("pointerup",fr),ht.removeEventListener("pointercancel",fr),ht.removeEventListener("pointerenter",vt),ht.removeEventListener("pointerleave",vn),delete P.dataset.glassReady,delete P.dataset.glassTone,P.style.removeProperty("--glass-bend");for(let O of xe)for(let Ee of["--glass-drop-x","--glass-drop-size","--glass-drop-out"])O.el.style.removeProperty(Ee);D.style.scale="",be.current=null,Fe.current=null,Ie.current=null,Ia()}},[t,s,l,oe,Le,ce,m,p,x,f,v,w]),Gn(Mn,{children:[Gn(Qi,{}),Gn("canvas",{ref:Pe,"aria-hidden":!0,style:{position:"absolute",zIndex:-1,maxWidth:"none",pointerEvents:"none",width:0,height:0}})]})}var pu=80,fc=pu*1.35/120;var tl=new WeakMap;function nl(t,e,o,a,s,l,d,m){let p=tl.get(e);p||tl.set(e,p=new Map);let x=p.get(o);if(!x){let f=e.cloneNode(!0);f.removeAttribute("class"),f.setAttribute("xmlns","http://www.w3.org/2000/svg"),f.setAttribute("width",String(l)),f.setAttribute("height",String(d)),f.style.color=o,x=new Image,x.onload=m,x.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(f))}`,p.set(o,x)}x.complete&&x.naturalWidth&&t.drawImage(x,a,s,l,d)}var Ga=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t);function ol(t,e,o,a,s,l){let d=o.getBoundingClientRect(),m=document.createRange(),p=(f,v)=>{if(v!=="uppercase"&&v!=="lowercase")return f;let y;try{y=Intl.getCanonicalLocales(document.documentElement.lang)[0]}catch{}return v==="uppercase"?f.toLocaleUpperCase(y):f.toLocaleLowerCase(y)},x=f=>{if(f instanceof HTMLCanvasElement||f.hasAttribute("data-glass-highlight"))return;let v=getComputedStyle(f);if(v.display==="none"||v.visibility==="hidden")return;let y=f.getBoundingClientRect(),h=y.left-d.left,w=y.top-d.top;if(f instanceof SVGSVGElement){if(y.width<1||y.height<1)return;t&&nl(t,f,s(v.color),h,w,y.width,y.height,l),e&&nl(e,f,a,h,w,y.width,y.height,l);return}if(t&&v.display!=="contents"&&y.width>1&&y.height>1){let T=v.backgroundColor,F=v.borderTopStyle==="none"?0:parseFloat(v.borderTopWidth)||0,z=F>0?v.borderTopColor:"",A=Ga(T)||Ga(z)?Math.min(parseFloat(v.borderTopLeftRadius)||0,y.width/2,y.height/2):0;Ga(T)&&(t.beginPath(),t.roundRect(h,w,y.width,y.height,A),t.fillStyle=T,t.fill()),Ga(z)&&(t.beginPath(),t.roundRect(h+F/2,w+F/2,y.width-F,y.height-F,Math.max(0,A-F/2)),t.lineWidth=F,t.strokeStyle=z,t.stroke())}for(let T of f.childNodes)if(T instanceof Element)x(T);else if(T.nodeType===Node.TEXT_NODE&&T.textContent?.trim()){m.selectNodeContents(T);let F=m.getBoundingClientRect();if(F.width<1)continue;let z=p(T.textContent.trim(),v.textTransform);for(let A of[t,e]){if(!A)continue;A.font=`${v.fontStyle} ${v.fontWeight} ${v.fontSize} ${v.fontFamily}`,A.letterSpacing=v.letterSpacing==="normal"?"0px":v.letterSpacing,A.textAlign="left",A.textBaseline="alphabetic";let K=A.measureText(z);A.fillStyle=A===t?s(v.color):a,A.fillText(z,F.left-d.left,F.top-d.top+(F.height-K.fontBoundingBoxAscent-K.fontBoundingBoxDescent)/2+K.fontBoundingBoxAscent)}}};x(o)}var je={settle:{response:.4,damping:.85},follow:{response:.2,damping:.85},size:{response:.25,damping:1},lift:16,magnify:.16,rise:{response:.25,damping:1},fade:{response:.4,damping:1},hang:.22,near:8,pull:32};function rl(t,e){let o=Math.max(t,e),a=o<120,s=a?0:q((Math.min(t,e)-44)/116),l=a?0:q((o-44)/116);return{scale:o>0?1+(16-12*s)/o:1,threshold:a?2e3:6e3+18e3*s,hold:{response:.262+.052*l,damping:.625},release:{response:.4-.04*l,damping:.375+.225*l}}}var Nn=(t=0)=>({x:t,v:0}),On=(t,e,{response:o,damping:a},s,l=1)=>{let d=Ht(t,e,{omega:2*Math.PI/o,zeta:a},s);return!d||Math.abs(t.x-e)*l>=.01||Math.abs(t.v)*l>=.2?d:(t.x=e,t.v=0,!1)};function al(t,e,o){let a=q(t,e,o),s=(o-e)/3;return s>0?a+s*Math.tanh(.55*(t-a)/s):a}function gu(){let t=Nn(1),e=Nn(1),o=Nn(),a=null,s=0,l=0,d=!1,m=0,p={w:1,h:1,x:0,by:{response:.444,damping:.56}};return{width:t,height:e,drift:o,reset:()=>{a=null,d=!1,s=l=m=0,t.x=e.x=1,o.x=t.v=e.v=o.v=0,p={...p,w:1,h:1,x:0}},step(f,v,y,h){m+=f;let w=v+o.x*t.x;if(a===null||m>.05+1e-9)d=!1,a=w,s=l=m=0;else if(m>=.4/120){let ie=a+.3*(w-a),te=d?.3:1,L=s+te*((ie-a)/m-s);l+=te*((Math.abs(L)-Math.abs(s))/m-l),s=L,a=ie,d=!0,m=0}let T=On(t,p.w,p.by,f,y),F=On(e,p.h,p.by,f,h),z=On(o,p.x,p.by,f),A=q((Math.min(y,h)-37)/33),K=10+90*A,V=.9-.15*A,me=1.1+.05*A,S=Math.abs(l)<.001?0:l/(2e3+500*A),H=Math.min(me,1+K/y),R=Math.max(V,1-K/h),J=al(1+S*(H-1),Math.max(V,1-K/y),H),ee=al(1+S*(R-1),R,Math.min(me,1+K/h));return p={w:J,h:ee,x:(1-J)*y/2*(s<-.001?-1:1),by:{response:.444+.056*A,damping:.56+.34*A}},T||F||z||Math.abs(J-t.x)>1e-4||Math.abs(ee-e.x)>1e-4}}}function sl(t,e){let o=t,a=e,s=L=>o.slots[L]?.x??o.w/2,l=Nn(s(a)),d=Nn(o.slots[a]?.w??o.h),m=l.x,p=d.x,x=je.settle,f=Nn(),v=Nn(),y=!1,h=0,w=!1,T=!1,F=gu(),z=!1,A=rl(o.w,o.h),K=Nn(1),V=Nn(),me=Nn(),S=Nn(),H={grow:1,x:0,y:0,strain:0},R=null,J=L=>{let X=Z=>!!Z&&L>=Z.x-Z.w/2&&L<Z.x+Z.w/2;return X(o.slots[a])?a:o.slots.findIndex(X)},ee=L=>o.slots.reduce((X,Z,Me)=>Math.abs(Z.x-L)<Math.abs(s(X)-L)?Me:X,0),ie=(L,X,Z)=>{m=X,p=o.slots[L]?.w??p,x=Z},te=L=>{if(!R)return;let{from:X}=R,Z=(le,oe,Le)=>{let ce=le-oe,W=q(le,0,Le)-q(oe,0,Le);return Math.sign(ce)*Math.min(je.pull/Math.max(1,Le),(Math.abs(ce)-.75*Math.abs(W))/A.threshold)},Me=Z(L.x,X.x,o.w),Pe=Z(L.y,X.y,o.h);H={grow:A.scale,x:Me*o.w,y:Pe*o.h,strain:Math.abs(Me)-Math.abs(Pe)}};return{get selected(){return a},get held(){return!!R},get over(){return R?R.over:a},layout(L){o=L,A=rl(o.w,o.h),R||ie(a,s(a),je.settle)},rest(L){a=L,ie(L,s(L),je.settle),l.x=m,d.x=p,l.v=d.v=0},press(L){let X=J(L.x);return X<0||o.slots[X].off?!1:(T=w=!1,R={index:X,from:L,over:X,dragged:!1},te(L),ie(X,s(X),je.settle),y=!0,h=0,!0)},move(L){if(!R)return;let X=L.x-R.from.x,Z=J(L.x);if(R.over=Z>=0?Z:ee(L.x),te(L),X===0&&!R.dragged)return;R.dragged=!0;let Me=(o.slots[R.over]?.w??p)/2;ie(R.over,q(s(R.index)+X,Me,Math.max(Me,o.w-Me)),je.follow)},release(L){if(!R)return a;let{over:X}=R;return R=null,H={grow:1,x:0,y:0,strain:0},L&&o.slots[X]&&!o.slots[X].off&&(a=X),ie(a,s(a),je.settle),T=Math.abs(l.x-m)>=je.near,w=!T,a},select(L){R||L===a||(a=L,ie(L,s(L),je.settle))},step(L){let X=On(l,m,x,L),Z=On(d,p,je.size,L);T&&Math.abs(l.x-m)<je.near&&(T=!1,w=!0),h+=L,w&&h>=je.hang&&(y=w=!1);let Me=On(f,y?1:0,je.rise,L,je.lift),Pe=On(v,y?1:0,y?je.rise:je.fade,L,2),le=R?A.hold:A.release,oe=On(K,H.grow,le,L,o.w),Le=On(V,H.x,le,L),ce=On(me,H.y,le,L),W=On(S,H.strain,le,L,o.w),be=Math.max(.01,K.x+S.x),Fe=Math.max(.01,K.x-S.x);return y||Me||Pe||z?z=F.step(L,o.w/2+V.x*be+(l.x-o.w/2)*be,p+(y?je.lift:0),o.h-8+(y?je.lift:0)):F.reset(),{bar:{x:V.x*be,y:me.x*Fe,sx:be,sy:Fe},lens:{x:l.x+F.drift.x*F.width.x,w:(d.x+je.lift*f.x)*F.width.x,grow:je.lift*f.x,sy:F.height.x},up:q(v.x),size:f.x,moving:X||Z||Me||Pe||oe||Le||ce||W||z||T||w||!!R}}}}var Rs=80*1.35/120,ks=4;var Cs=.18,Lr=40,ct={x:12,top:20,bottom:44},il=.25;function ll(t,e,o){let a=o.getContext("2d"),s=Qo();if(!a||!s)return null;let l=window.matchMedia("(prefers-reduced-motion: reduce)"),d=()=>[...t.querySelectorAll("button")].filter(D=>D.offsetWidth),m=()=>d().findIndex(D=>D.classList.contains("on")),p=()=>({w:t.offsetWidth,h:t.offsetHeight,slots:d().map(D=>({x:D.offsetLeft+D.offsetWidth/2,w:D.offsetWidth+2*ks,off:D.matches(".launchCreate, :disabled")}))}),x=p(),f=sl(x,Math.max(0,m())),v=null,y=null,h=!1,w={canvas:document.createElement("canvas"),stale:!0},T={canvas:document.createElement("canvas"),stale:!0,shown:!1},F=[1,1,1],z="",A=()=>Math.min(window.devicePixelRatio||1,2),K=(D,P,ue)=>{let N=A();D.width=Math.max(1,Math.round(P*N)),D.height=Math.max(1,Math.round(ue*N));let ye=D.getContext("2d");return ye.setTransform(N,0,0,N,0,0),ye},V=()=>{let D=t.getBoundingClientRect();return{left:D.left+D.width/2-(v?.bar.x??0)-x.w/2,top:D.top+D.height/2-(v?.bar.y??0)-x.h/2}},me=()=>{w.stale=!1;let D=s.resolveColor(yr(t.parentElement));F=[D[0],D[1],D[2]];let P=ct.x+Lr,ue=ct.bottom+Lr,N=V(),ye=K(w.canvas,x.w+2*P,x.h+2*ue);ye.fillStyle=Qr(F),ye.fillRect(0,0,x.w+2*P,x.h+2*ue),kr(ye,document.body,{origin:{left:N.left-P,top:N.top-ue},region:{left:N.left-P,top:N.top-ue,right:N.left+x.w+P,bottom:N.top+x.h+ue},skip:$=>$===t||$.hasAttribute("data-glass-skip"),onStale:()=>{w.stale=!0,H()}})},S=()=>{T.stale=T.shown=!1;let D=getComputedStyle(e),P=D.color;z=D.backgroundColor;let ue=K(T.canvas,x.w,x.h),{translate:N,scale:ye}=t.style;t.style.translate=t.style.scale="",ol(ue,null,t,P,()=>P,()=>{T.stale=!0,H()}),t.style.translate=N,t.style.scale=ye},H=()=>{L.repaint=!0,s.wake()},R=()=>{for(let D of["left","right","top","bottom","width","height","opacity"])e.style.removeProperty(D)},J=()=>{y?.(),y=null,v=null,R(),t.style.translate=t.style.scale="",delete t.dataset.glassMoving,o.style.opacity="0",Da(t,1,1,Cs),L.dirty=!0,s.wake()},ee=D=>{let P=f.step(D);if(!P.moving)return J(),!1;v=P;let{bar:ue,lens:N,up:ye}=P;t.style.translate=`${ue.x.toFixed(3)}px ${ue.y.toFixed(3)}px`,t.style.scale=`${ue.sx.toFixed(5)} ${ue.sy.toFixed(5)}`,Da(t,ue.sx,ue.sy,Cs);let $=ie(P);return e.style.left=`${(N.x-N.w/2).toFixed(2)}px`,e.style.right="auto",e.style.top=`${((x.h-$)/2).toFixed(2)}px`,e.style.bottom="auto",e.style.width=`${N.w.toFixed(2)}px`,e.style.height=`${$.toFixed(2)}px`,e.style.opacity=(1-ye).toFixed(3),o.style.opacity=Math.min(1,ye/il).toFixed(3),ye>=il?t.dataset.glassMoving="":delete t.dataset.glassMoving,!0},ie=D=>(x.h-2*ks+D.lens.grow)*D.lens.sy,te=()=>{y??=s.drive(ee),s.wake()},L={canvas:o,ctx:a,dirty:!1,visible:!1,step:(D,P)=>(P&&v&&(f.release(!1),f.rest(Math.max(0,m())),J()),!!v),lens:()=>{let D=v;if(!D||D.up<.002)return null;let{bar:P,lens:ue,up:N}=D,ye=ie(D),$=(x.h-2*ks)/80,ae=x.w+2*ct.x,Tt=x.h+ct.top+ct.bottom,ft=V();return{left:-ct.x,top:-ct.top,width:ae,height:Tt,unit:$,cx:ct.x+ue.x,cy:ct.top+x.h/2,hx:ue.w/2,hy:ye/2,radius:999,bodyX:0,face:aa("frosted",ue.w,ye,t.dataset.glassTone==="dark"),bevel:62*Rs,shadow:.12,shadowSoftness:34*Rs,shadowOffset:22*Rs,cursorLight:!0,pointerLight:!0,strength:Math.max(N,1e-4),color:F,surface:F,edgeClear:0,refraction:{paint:(Xe,At,st)=>{w.stale&&me(),T.stale&&S(),Xe.translate(ct.x,ct.top);let{w:nt,h:Wt}=x;Xe.save(),Xe.translate(nt/2,Wt/2),Xe.scale(1/P.sx,1/P.sy),Xe.translate(-nt/2,-Wt/2),Xe.drawImage(w.canvas,-P.x-ct.x-Lr,-P.y-ct.bottom-Lr,nt+2*(ct.x+Lr),Wt+2*(ct.bottom+Lr));let Pt=t.querySelector(":scope > canvas");if(Pt&&Pt!==o&&Pt.width>1&&Xe.drawImage(as(Pt),parseFloat(Pt.style.left),parseFloat(Pt.style.top),parseFloat(Pt.style.width),parseFloat(Pt.style.height)),Xe.restore(),N<1&&(Xe.globalAlpha=1-N,Xe.fillStyle=z,Xe.beginPath(),Xe.roundRect(ue.x-ue.w/2,(Wt-ye)/2,ue.w,ye,Math.min(ue.w,ye)/2),Xe.fill(),Xe.globalAlpha=1),st&&T.shown)return"back";T.shown=!0,At.translate(ct.x,ct.top),At.drawImage(T.canvas,0,0,nt,Wt)},refract:0,magnify:0,dispersion:0,tab:{lift:Math.max(N,1e-4),size:D.size,zoom:1+je.magnify*D.size,dark:t.dataset.glassTone==="dark"},blurCenter:0,blurEdge:0,frost:0},reflection:{height:x.h,paint:(Xe,At)=>{ta(Xe,document.body,{left:ft.left-ct.x,top:ft.top-ct.top,width:ae,height:Tt},At,{skip:st=>st===o||st.hasAttribute("data-glass-skip"),onStale:H})}},screenX:ft.left+P.x+x.w/2+(ue.x-x.w/2)*P.sx,screenY:ft.top+P.y+x.h/2}},lost:()=>{h=!0,f.release(!1),J()}},X=D=>{if(!(D<0||f.held||D===f.selected)){if(h||l.matches||!L.visible){f.rest(D),v&&J();return}v||(x=p(),f.layout(x),f.rest(f.selected)),T.stale=!0,f.select(D),te()}},Z=-1,Me={left:0,top:0},Pe=-1/0,le=D=>({x:D.clientX-Me.left,y:D.clientY-Me.top}),oe=D=>{D.pointerId===Z&&(f.move(le(D)),te())},Le=()=>{Z=-1,removeEventListener("pointermove",oe),removeEventListener("pointerup",ce),removeEventListener("pointercancel",ce)},ce=D=>{if(D.pointerId!==Z)return;Le();let P=D.type==="pointerup",ue=f.release(P);if(te(),!P)return;Pe=performance.now();let N=d()[ue];N&&(N.click(),requestAnimationFrame(()=>X(m())))},W=D=>{t.dataset.glassPointed="",Z===-1&&(Pe=-1/0),!(D.button!==0||Z!==-1||h||l.matches||!L.visible)&&(v||(x=p(),f.layout(x),f.rest(Math.max(0,m()))),Me=V(),w.stale=T.stale=!0,f.press(le(D))&&(Z=D.pointerId,addEventListener("pointermove",oe),addEventListener("pointerup",ce),addEventListener("pointercancel",ce),te()))},be=D=>{!D.isTrusted||D.detail===0||performance.now()-Pe>500||(D.preventDefault(),D.stopPropagation())},Fe=()=>{delete t.dataset.glassPointed},Ne=D=>{Z!==-1&&D.preventDefault()},Ie=()=>{v&&(w.stale=!0,H())};t.addEventListener("pointerdown",W),addEventListener("keydown",Fe,{capture:!0}),t.addEventListener("click",be,{capture:!0}),t.addEventListener("dragstart",Ne),addEventListener("scroll",Ie,{passive:!0,capture:!0});let He=new IntersectionObserver(([D])=>{L.visible=D.isIntersecting});He.observe(t);let Xt=new ResizeObserver(()=>{t.offsetWidth===x.w&&t.offsetHeight===x.h||(x=p(),f.layout(x),w.stale=T.stale=!0,v||f.rest(f.selected))});return Xt.observe(t),s.add(L),s.prepare(["tab","lit"]),Da(t,1,1,Cs),{select:()=>X(m()),stop:()=>{Le(),J(),s.remove(L),He.disconnect(),Xt.disconnect(),t.removeEventListener("pointerdown",W),removeEventListener("keydown",Fe,{capture:!0}),t.removeEventListener("click",be,{capture:!0}),t.removeEventListener("dragstart",Ne),removeEventListener("scroll",Ie,{capture:!0})}}}var ul={tint:.85,blur:3},Ua=matchMedia("(max-width:810px)"),fl=matchMedia("(prefers-reduced-transparency:reduce),(prefers-contrast:more)"),bu=[{at:"#nav",when:()=>Ua.matches,props:{...ul,surface:"hybrid",floating:!0,swell:!1,flash:.25,slack:{x:40,y:40,fixedWidth:!0},optics:{pointerLight:!1}}},{at:"body:not(.new)>header",when:()=>!Ua.matches,props:{surface:"hybrid",darkSurface:"frosted",floating:!0,swell:!1}},{at:"body:not(.new)>header>div",when:()=>Ua.matches,props:{...ul,surface:"hybrid",floating:!0,swell:!1}}],xu={fill:"none",stroke:"currentColor","stroke-width":"1.7","stroke-linecap":"round","stroke-linejoin":"round"},vu=t=>{let e=[],o=a=>(e.includes(a)||e.push(a),t.prepend(...e),a);return{nodeType:1,namespaceURI:"http://www.w3.org/1999/xhtml",childNodes:e,ownerDocument:document,get firstChild(){return e[0]??null},insertBefore:o,appendChild:o,contains:a=>t.contains(a),removeChild(a){return e.splice(e.indexOf(a),1),a.remove(),a}}},or=new Map,za=null,nr=null,yu=t=>{let e=or.get(t);e&&(or.delete(t),Ta(null,e.root),t.removeAttribute("data-glass-host"),t.id==="nav"&&(za?.stop(),nr?.remove(),za=nr=null))};function Na(){let t=document.documentElement.hasAttribute("data-glass")&&!fl.matches&&!!Qo(),e=new Map;if(t)for(let{at:o,when:a,props:s}of bu){let l=document.querySelector(o);l&&a?.()!==!1&&!l.hasAttribute("hidden")&&l.childNodes.length&&e.set(l,s)}for(let[o,{first:a}]of or)(!e.has(o)||!a||a.parentNode!==o)&&yu(o);for(let[o,a]of e){if(or.has(o))continue;let s=vu(o);if(o.setAttribute("data-glass-host",""),Ta(Gn(el,{...a}),s),or.set(o,{root:s,first:o.querySelector(":scope>canvas")}),o.id==="nav"){nr=document.createElement("canvas"),nr.className="navLens",nr.ariaHidden="true",o.append(nr);for(let l of o.querySelectorAll("svg.i"))for(let[d,m]of Object.entries(xu))l.setAttribute(d,m);za=ll(o,document.getElementById("marker"),nr)}}za?.select()}var Ls=0,Fs=0,dl=()=>{Fs=0,or.size&&(document.body.dispatchEvent(new Event("scroll")),performance.now()<Ls&&(Fs=requestAnimationFrame(dl)))},Oa=t=>{or.size&&(Ls=Math.max(Ls,performance.now()+t),Fs||=requestAnimationFrame(dl))},cl=()=>{let t=document.getElementById("main");t&&(new MutationObserver(()=>Oa(700)).observe(t,{childList:!0,subtree:!0}),new ResizeObserver(()=>Oa(150)).observe(t),t.addEventListener("load",()=>Oa(150),!0)),addEventListener("pageshow",()=>Oa(150)),Ua.addEventListener("change",Na),fl.addEventListener("change",Na),Object.assign(window,{folioPanes:Na}),Na()};document.body?cl():addEventListener("DOMContentLoaded",cl);})();
