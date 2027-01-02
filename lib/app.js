import {scene} from './scene.js'
import {campusStrings} from './campus-strings.js'
import {art} from './art.js'
import style from './style.js'
import {chatApi,eraseChats,eventChat,inboxHeader} from './chats.js'
import {policy} from './csp.js'
import {planTrackOk} from './plans.js'
import {ALERTS,alertPlan,alertSet,alertsOf,editAlerts,lessonChanges,movesFor,noteMove} from './alerts.js'
export {send,cut,banned,digest,publicRef,inviteCode}
const OTP=(()=>{
//! otpauth 9.6.0 | (c) Héctor Molinero Fernández | MIT | https://github.com/hectorm/otpauth
//! noble-hashes 2.4.0 | (c) Paul Miller | MIT | https://github.com/paulmillr/noble-hashes
/// <reference types="./otpauth.d.ts" />
// @ts-nocheck
function t(t){return t instanceof Uint8Array||ArrayBuffer.isView(t)&&"Uint8Array"===t.constructor.name&&"BYTES_PER_ELEMENT"in t&&1===t.BYTES_PER_ELEMENT}const e=t=>t?`"${t}" `:"";function s(t,s=""){if("number"!=typeof t)throw new TypeError(e(s)+"expected number, got "+typeof t);if(!Number.isSafeInteger(t)||t<0)throw new RangeError(e(s)+"expected integer >= 0, got "+t);return t}function r(s,r,i=""){if(t(s)&&void 0===r)return s;const n=t(s),o=n?`length=${s.length}`:"type="+typeof s,h=e(i)+"expected Uint8Array, got "+o;if(!n)throw new TypeError(h);throw new RangeError(h)}const i=(t,e)=>{((t,e)=>{if(null===t||"object"!=typeof t||Array.isArray(t))throw new TypeError(("object"===e?"":`"${e}" `)+"expected object, got type="+typeof t)})(t,e);const s=Object.getPrototypeOf(t);if(s!==Object.prototype&&null!==s)throw new TypeError(`"${e}" expected plain object`);if(Object.hasOwn(t,"__proto__"))throw new TypeError(`"${e}.__proto__" is not allowed`)};function n(t,e=!0){if(t.destroyed)throw new Error("hash was destroyed");if(e&&t.finished)throw new Error("digest() was already called")}function o(t,e){r(t,void 0,"output");const s=e.outputLen;if(!(t.length>=s))throw new RangeError('"output" expected length >= '+s)}function h(t){return new Uint32Array(t.buffer,t.byteOffset,Math.floor(t.byteLength/4))}function a(...t){for(let e=0;e<t.length;e++)t[e].fill(0)}function c(t){return new DataView(t.buffer,t.byteOffset,t.byteLength)}function u(t,e){return t<<32-e|t>>>e}function l(t,e){return t<<e|t>>>32-e>>>0}function f(t){return t<<24&4278190080|t<<8&16711680|t>>>8&65280|t>>>24&255}const d=(()=>68===new Uint8Array(new Uint32Array([287454020]).buffer)[0])()?t=>t:function(t){for(let e=0;e<t.length;e++)t[e]=f(t[e]);return t};function b(t,e={}){if("function"!=typeof t)throw new TypeError('"hashCons" expected function, got type='+typeof t);e=function(t,e,s="opts"){return i(t,"defaults"),void 0!==e&&i(e,s),Object.assign(Object.create(null),t,e)}({},e,"info");const s=(e,s)=>t(s).update(e).digest(),r=t(void 0);return s.outputLen=r.outputLen,
s.blockLen=r.blockLen,s.canXOF=r.canXOF,s.create=e=>t(e),Object.assign(s,e),Object.freeze(s)}const p=t=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,t])});class g{update(t){return n(this),this.iHash.update(t),this}digestInto(t){n(this),o(t,this),this.finished=!0;const e=t.subarray(0,this.outputLen);this.iHash.digestInto(e),this.oHash.update(e),this.oHash.digestInto(e),this.destroy()}digest(){const t=new Uint8Array(this.oHash.outputLen);return this.digestInto(t),t}_cloneInto(t){t||(t=Object.create(Object.getPrototypeOf(this),{}));const{oHash:e,iHash:s,finished:r,destroyed:i,blockLen:n,outputLen:o,canXOF:h}=this;return t.finished=r,t.destroyed=i,t.blockLen=n,t.outputLen=o,t.canXOF=h,t.oHash=e._cloneInto(t.oHash),t.iHash=s._cloneInto(t.iHash),t}clone(){return this._cloneInto()}destroy(){this.destroyed=!0,this.oHash.destroy(),this.iHash.destroy()}constructor(t,e){if(this.canXOF=!1,this.finished=!1,this.destroyed=!1,function(t){if("function"!=typeof t||"function"!=typeof t.create)throw new TypeError("expected hash wrapped by utils.createHasher");if(s(t.outputLen),s(t.blockLen),t.outputLen<1||t.blockLen<1)throw new Error("hash blockLen / outputLen must be >= 1")}(t),r(e,void 0,"key"),this.iHash=t.create(),"function"!=typeof this.iHash.update)throw new Error("expected Hash instance");this.blockLen=this.iHash.blockLen,this.outputLen=this.iHash.outputLen;const i=this.blockLen,n=new Uint8Array(i);n.set(e.length>i?t.create().update(e).digest():e);for(let t=0;t<n.length;t++)n[t]^=54;this.iHash.update(n),this.oHash=t.create();for(let t=0;t<n.length;t++)n[t]^=106;this.oHash.update(n),a(n)}}const w=(()=>{const t=(t,e,s)=>new g(t,e).update(s).digest();return t.create=(t,e)=>new g(t,e),t})(),y=(()=>BigInt(2**32-1))(),m=BigInt(32);function x(t,e=!1){return e?{h:Number(t&y),l:Number(t>>m&y)}:{h:0|Number(t>>m&y),l:0|Number(t&y)}}function A(t,e=!1){const s=t.length;let r=new Uint32Array(s),i=new Uint32Array(s);for(let n=0;n<s;n++){const{h:s,l:o}=x(t[n],e);[r[n],i[n]]=[s,o]}return[r,i]}
const E=(t,e,s)=>t>>>s,H=(t,e,s)=>t<<32-s|e>>>s,L=(t,e,s)=>t>>>s|e<<32-s,I=(t,e,s)=>t<<32-s|e>>>s,O=(t,e,s)=>t<<64-s|e>>>s-32,C=(t,e,s)=>t>>>s-32|e<<64-s;function U(t,e,s,r){const i=(e>>>0)+(r>>>0);return{h:t+s+(i/2**32|0)|0,l:0|i}}const B=(t,e,s)=>(t>>>0)+(e>>>0)+(s>>>0),S=(t,e,s,r)=>e+s+r+(t/2**32|0)|0,v=(t,e,s,r)=>(t>>>0)+(e>>>0)+(s>>>0)+(r>>>0),F=(t,e,s,r,i)=>e+s+r+i+(t/2**32|0)|0,_=(t,e,s,r,i)=>(t>>>0)+(e>>>0)+(s>>>0)+(r>>>0)+(i>>>0),$=(t,e,s,r,i,n)=>e+s+r+i+n+(t/2**32|0)|0;function k(t,e,s){return t&e^~t&s}function D(t,e,s){return t&e^t&s^e&s}class T{update(t){n(this),r(t);const{view:e,buffer:s,blockLen:i}=this,o=t.length;let h=!1;for(let r=0;r<o;){const n=Math.min(i-this.pos,o-r);if(n===i){const e=c(t);for(;i<=o-r;r+=i)this.process(e,r);h=!0;continue}s.set(0===r&&n===o?t:t.subarray(r,r+n),this.pos),this.pos+=n,r+=n,this.pos===i&&(this.process(e,0),this.pos=0,h=!0)}return this.length+=t.length,h&&this.roundClean(),this}digestInto(t){n(this),o(t,this),this.finished=!0;const{buffer:e,view:s,blockLen:r,isLE:i}=this;let{pos:h}=this;e[h++]=128,e.fill(0,h),this.padOffset>r-h&&(this.process(s,0),e.fill(0)),function(t,e,s,r){const i=(t=>t/2**32|0)(s),n=(t=>t>>>0)(s);t.setUint32(e,r?n:i,r),t.setUint32(e+4,r?i:n,r)}(s,r-8,8*this.length,i),this.process(s,0),this.roundClean();const a=t===e?s:c(t),u=this.outputLen,l=u/4,f=this.get();if(u%4||l>f.length)throw new Error("invalid outputLen");for(let t=0;t<l;t++)a.setUint32(4*t,f[t],i)}digest(){const{buffer:t,outputLen:e}=this;this.digestInto(t);const s=t.slice(0,e);return this.destroy(),s}_cloneIntoMeta(t){const{buffer:e,length:s,finished:r,destroyed:i,pos:n}=this;return t.destroyed=i,t.finished=r,t.length=s,t.pos=n,n&&t.buffer.set(e),t}clone(){return this._cloneInto()}constructor(t,e,s,r){this.canXOF=!1,this.finished=!1,this.length=0,this.pos=0,this.destroyed=!1,this.blockLen=t,this.outputLen=e,this.padOffset=s,this.isLE=r,this.buffer=new Uint8Array(t),this.view=c(this.buffer)}}
const j=Uint32Array.from([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]),G=Uint32Array.from([3238371032,914150663,812702999,4144912697,4290775857,1750603025,1694076839,3204075428]),P=Uint32Array.from([3418070365,3238371032,1654270250,914150663,2438529370,812702999,355462360,4144912697,1731405415,4290775857,2394180231,1750603025,3675008525,1694076839,1203062813,3204075428]),X=Uint32Array.from([1779033703,4089235720,3144134277,2227873595,1013904242,4271175723,2773480762,1595750129,1359893119,2917565137,2600822924,725511199,528734635,4215389547,1541459225,327033209]),M=Uint32Array.from([1732584193,4023233417,2562383102,271733878,3285377520]),R=new Uint32Array(80);class N extends T{get(){const{A:t,B:e,C:s,D:r,E:i}=this;return[t,e,s,r,i]}set(t,e,s,r,i){this.A=0|t,this.B=0|e,this.C=0|s,this.D=0|r,this.E=0|i}_cloneInto(t){return(t||(t=new this.constructor)).set(...this.get()),this._cloneIntoMeta(t)}process(t,e){for(let s=0;s<16;s++,e+=4)R[s]=t.getUint32(e,!1);for(let t=16;t<80;t++)R[t]=l(R[t-3]^R[t-8]^R[t-14]^R[t-16],1);let{A:s,B:r,C:i,D:n,E:o}=this;for(let t=0;t<80;t++){let e,h;t<20?(e=k(r,i,n),h=1518500249):t<40?(e=r^i^n,h=1859775393):t<60?(e=D(r,i,n),h=2400959708):(e=r^i^n,h=3395469782);const a=l(s,5)+e+o+h+R[t]|0;o=n,n=i,i=l(r,30),r=s,s=a}s=s+this.A|0,r=r+this.B|0,i=i+this.C|0,n=n+this.D|0,o=o+this.E|0,this.set(s,r,i,n,o)}roundClean(){a(R)}destroy(){this.destroyed=!0,this.set(0,0,0,0,0),a(this.buffer)}constructor(){super(64,20,8,!1),this.A=0|M[0],this.B=0|M[1],this.C=0|M[2],this.D=0|M[3],this.E=0|M[4]}}
const Z=b(()=>new N),V=Uint32Array.from([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]),Y=new Uint32Array(64);class z extends T{get(){const{A:t,B:e,C:s,D:r,E:i,F:n,G:o,H:h}=this;return[t,e,s,r,i,n,o,h]}set(t,e,s,r,i,n,o,h){this.A=0|t,this.B=0|e,this.C=0|s,this.D=0|r,this.E=0|i,this.F=0|n,this.G=0|o,this.H=0|h}_cloneInto(t){return(t||(t=new this.constructor)).set(...this.get()),this._cloneIntoMeta(t)}process(t,e){for(let s=0;s<16;s++,e+=4)Y[s]=t.getUint32(e,!1);for(let t=16;t<64;t++){const e=Y[t-15],s=Y[t-2],r=u(e,7)^u(e,18)^e>>>3,i=u(s,17)^u(s,19)^s>>>10;Y[t]=i+Y[t-7]+r+Y[t-16]|0}let{A:s,B:r,C:i,D:n,E:o,F:h,G:a,H:c}=this;for(let t=0;t<64;t++){const e=c+(u(o,6)^u(o,11)^u(o,25))+k(o,h,a)+V[t]+Y[t]|0,l=(u(s,2)^u(s,13)^u(s,22))+D(s,r,i)|0;c=a,a=h,h=o,o=n+e|0,n=i,i=r,r=s,s=e+l|0}s=s+this.A|0,r=r+this.B|0,i=i+this.C|0,n=n+this.D|0,o=o+this.E|0,h=h+this.F|0,a=a+this.G|0,c=c+this.H|0,this.set(s,r,i,n,o,h,a,c)}roundClean(){a(Y)}destroy(){this.destroyed=!0,this.set(0,0,0,0,0,0,0,0),a(this.buffer)}constructor(t,e){super(64,t,8,!1),this.A=0,this.B=0,this.C=0,this.D=0,this.E=0,this.F=0,this.G=0,this.H=0,this.A=0|e[0],this.B=0|e[1],this.C=0|e[2],this.D=0|e[3],this.E=0|e[4],this.F=0|e[5],this.G=0|e[6],this.H=0|e[7]}}class J extends z{constructor(){super(32,j)}}class K extends z{constructor(){super(28,G)}}
const Q=(()=>A(["0x428a2f98d728ae22","0x7137449123ef65cd","0xb5c0fbcfec4d3b2f","0xe9b5dba58189dbbc","0x3956c25bf348b538","0x59f111f1b605d019","0x923f82a4af194f9b","0xab1c5ed5da6d8118","0xd807aa98a3030242","0x12835b0145706fbe","0x243185be4ee4b28c","0x550c7dc3d5ffb4e2","0x72be5d74f27b896f","0x80deb1fe3b1696b1","0x9bdc06a725c71235","0xc19bf174cf692694","0xe49b69c19ef14ad2","0xefbe4786384f25e3","0x0fc19dc68b8cd5b5","0x240ca1cc77ac9c65","0x2de92c6f592b0275","0x4a7484aa6ea6e483","0x5cb0a9dcbd41fbd4","0x76f988da831153b5","0x983e5152ee66dfab","0xa831c66d2db43210","0xb00327c898fb213f","0xbf597fc7beef0ee4","0xc6e00bf33da88fc2","0xd5a79147930aa725","0x06ca6351e003826f","0x142929670a0e6e70","0x27b70a8546d22ffc","0x2e1b21385c26c926","0x4d2c6dfc5ac42aed","0x53380d139d95b3df","0x650a73548baf63de","0x766a0abb3c77b2a8","0x81c2c92e47edaee6","0x92722c851482353b","0xa2bfe8a14cf10364","0xa81a664bbc423001","0xc24b8b70d0f89791","0xc76c51a30654be30","0xd192e819d6ef5218","0xd69906245565a910","0xf40e35855771202a","0x106aa07032bbd1b8","0x19a4c116b8d2d0c8","0x1e376c085141ab53","0x2748774cdf8eeb99","0x34b0bcb5e19b48a8","0x391c0cb3c5c95a63","0x4ed8aa4ae3418acb","0x5b9cca4f7763e373","0x682e6ff3d6b2b8a3","0x748f82ee5defb2fc","0x78a5636f43172f60","0x84c87814a1f0ab72","0x8cc702081a6439ec","0x90befffa23631e28","0xa4506cebde82bde9","0xbef9a3f7b2c67915","0xc67178f2e372532b","0xca273eceea26619c","0xd186b8c721c0c207","0xeada7dd6cde0eb1e","0xf57d4f7fee6ed178","0x06f067aa72176fba","0x0a637dc5a2c898a6","0x113f9804bef90dae","0x1b710b35131c471b","0x28db77f523047d84","0x32caab7b40c72493","0x3c9ebe0a15c9bebc","0x431d67c49c100d4c","0x4cc5d4becb3e42b6","0x597f299cfc657e2a","0x5fcb6fab3ad6faec","0x6c44198c4a475817"].map(t=>BigInt(t))))(),W=(()=>Q[0])(),q=(()=>Q[1])(),tt=new Uint32Array(80),et=new Uint32Array(80);class st extends T{get(){const{Ah:t,Al:e,Bh:s,Bl:r,Ch:i,Cl:n,Dh:o,Dl:h,Eh:a,El:c,Fh:u,Fl:l,Gh:f,Gl:d,Hh:b,Hl:p}=this;return[t,e,s,r,i,n,o,h,a,c,u,l,f,d,b,p]}set(t,e,s,r,i,n,o,h,a,c,u,l,f,d,b,p){this.Ah=0|t,this.Al=0|e,this.Bh=0|s,this.Bl=0|r,
this.Ch=0|i,this.Cl=0|n,this.Dh=0|o,this.Dl=0|h,this.Eh=0|a,this.El=0|c,this.Fh=0|u,this.Fl=0|l,this.Gh=0|f,this.Gl=0|d,this.Hh=0|b,this.Hl=0|p}_cloneInto(t){return(t||(t=new this.constructor)).set(...this.get()),this._cloneIntoMeta(t)}process(t,e){for(let s=0;s<16;s++,e+=4)tt[s]=t.getUint32(e),et[s]=t.getUint32(e+=4);for(let t=16;t<80;t++){const e=0|tt[t-15],s=0|et[t-15],r=L(e,s,1)^L(e,s,8)^E(e,0,7),i=I(e,s,1)^I(e,s,8)^H(e,s,7),n=0|tt[t-2],o=0|et[t-2],h=L(n,o,19)^O(n,o,61)^E(n,0,6),a=I(n,o,19)^C(n,o,61)^H(n,o,6),c=v(i,a,et[t-7],et[t-16]),u=F(c,r,h,tt[t-7],tt[t-16]);tt[t]=0|u,et[t]=0|c}let{Ah:s,Al:r,Bh:i,Bl:n,Ch:o,Cl:h,Dh:a,Dl:c,Eh:u,El:l,Fh:f,Fl:d,Gh:b,Gl:p,Hh:g,Hl:w}=this;for(let t=0;t<80;t++){const e=L(u,l,14)^L(u,l,18)^O(u,l,41),y=I(u,l,14)^I(u,l,18)^C(u,l,41),m=u&f^~u&b,x=_(w,y,l&d^~l&p,q[t],et[t]),A=$(x,g,e,m,W[t],tt[t]),E=0|x,H=L(s,r,28)^O(s,r,34)^O(s,r,39),v=I(s,r,28)^C(s,r,34)^C(s,r,39),F=s&i^s&o^i&o,k=r&n^r&h^n&h;g=0|b,w=0|p,b=0|f,p=0|d,f=0|u,d=0|l,({h:u,l}=U(0|a,0|c,0|A,0|E)),a=0|o,c=0|h,o=0|i,h=0|n,i=0|s,n=0|r;const D=B(E,v,k);s=S(D,A,H,F),r=0|D}({h:s,l:r}=U(0|this.Ah,0|this.Al,0|s,0|r)),({h:i,l:n}=U(0|this.Bh,0|this.Bl,0|i,0|n)),({h:o,l:h}=U(0|this.Ch,0|this.Cl,0|o,0|h)),({h:a,l:c}=U(0|this.Dh,0|this.Dl,0|a,0|c)),({h:u,l}=U(0|this.Eh,0|this.El,0|u,0|l)),({h:f,l:d}=U(0|this.Fh,0|this.Fl,0|f,0|d)),({h:b,l:p}=U(0|this.Gh,0|this.Gl,0|b,0|p)),({h:g,l:w}=U(0|this.Hh,0|this.Hl,0|g,0|w)),this.set(s,r,i,n,o,h,a,c,u,l,f,d,b,p,g,w)}roundClean(){a(tt,et)}destroy(){this.destroyed=!0,a(this.buffer),this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0)}constructor(t,e){super(128,t,16,!1),this.Ah=0,this.Al=0,this.Bh=0,this.Bl=0,this.Ch=0,this.Cl=0,this.Dh=0,this.Dl=0,this.Eh=0,this.El=0,this.Fh=0,this.Fl=0,this.Gh=0,this.Gl=0,this.Hh=0,this.Hl=0,this.Ah=0|e[0],this.Al=0|e[1],this.Bh=0|e[2],this.Bl=0|e[3],this.Ch=0|e[4],this.Cl=0|e[5],this.Dh=0|e[6],this.Dl=0|e[7],this.Eh=0|e[8],this.El=0|e[9],this.Fh=0|e[10],this.Fl=0|e[11],this.Gh=0|e[12],this.Gl=0|e[13],this.Hh=0|e[14],this.Hl=0|e[15]}}class rt extends st{constructor(){
super(64,X)}}class it extends st{constructor(){super(48,P)}}const nt=b(()=>new J,p(1)),ot=b(()=>new K,p(4)),ht=b(()=>new rt,p(3)),at=b(()=>new it,p(2)),ct=BigInt(0),ut=BigInt(1),lt=BigInt(2),ft=BigInt(7),dt=BigInt(256),bt=BigInt(113),pt=[],gt=[],wt=[];for(let t=0,e=ut,s=1,r=0;t<24;t++){[s,r]=[r,(2*s+3*r)%5],pt.push(2*(5*r+s)),gt.push((t+1)*(t+2)/2%64);let i=ct;for(let t=0;t<7;t++)e=(e<<ut^(e>>ft)*bt)%dt,e&lt&&(i^=ut<<(ut<<BigInt(t))-ut);wt.push(i)}const yt=A(wt,!0),mt=yt[0],xt=yt[1],At=(t,e,s)=>s>32?((t,e,s)=>e<<s-32|t>>>64-s)(t,e,s):((t,e,s)=>t<<s|e>>>32-s)(t,e,s),Et=(t,e,s)=>s>32?((t,e,s)=>t<<s-32|e>>>64-s)(t,e,s):((t,e,s)=>e<<s|t>>>32-s)(t,e,s),Ht=new Uint32Array(10);class Lt{clone(){return this._cloneInto()}keccak(){d(this.state32),function(t,e=24){if(!(t instanceof Uint32Array))throw new TypeError('"s" expected Uint32Array(50), got type='+typeof t);if(50!==t.length)throw new RangeError('"s" expected Uint32Array(50), got length='+t.length);if(s(e,"rounds"),e<1||e>24)throw new Error('"rounds" expected integer 1..24');for(let s=24-e;s<24;s++){for(let e=0;e<10;e++)Ht[e]=t[e]^t[e+10]^t[e+20]^t[e+30]^t[e+40];for(let e=0;e<10;e+=2){const s=(e+8)%10,r=(e+2)%10,i=Ht[r],n=Ht[r+1],o=At(i,n,1)^Ht[s],h=Et(i,n,1)^Ht[s+1];for(let s=0;s<50;s+=10)t[e+s]^=o,t[e+s+1]^=h}let e=t[2],r=t[3];for(let s=0;s<24;s++){const i=gt[s],n=At(e,r,i),o=Et(e,r,i),h=pt[s];e=t[h],r=t[h+1],t[h]=n,t[h+1]=o}for(let e=0;e<50;e+=10){const s=t[e],r=t[e+1],i=t[e+2],n=t[e+3];t[e]^=~t[e+2]&t[e+4],t[e+1]^=~t[e+3]&t[e+5],t[e+2]^=~t[e+4]&t[e+6],t[e+3]^=~t[e+5]&t[e+7],t[e+4]^=~t[e+6]&t[e+8],t[e+5]^=~t[e+7]&t[e+9],t[e+6]^=~t[e+8]&s,t[e+7]^=~t[e+9]&r,t[e+8]^=~s&i,t[e+9]^=~r&n}t[0]^=mt[s],t[1]^=xt[s]}a(Ht)}(this.state32,this.rounds),d(this.state32),this.posOut=0,this.pos=0}update(t){n(this),r(t);const{blockLen:e,state:s,state32:i}=this,o=t.length,a=e/4,c=e%4==0&&t.byteOffset%4==0&&o>=e?h(t):void 0;for(let r=0;r<o;){if(void 0!==c&&0===this.pos&&r%4==0&&o-r>=e){for(let t=0,e=r/4;t<a;t++)i[t]^=c[e+t];r+=e,this.pos=e,this.keccak();continue}
const n=Math.min(e-this.pos,o-r);for(let e=0;e<n;e++)s[this.pos++]^=t[r++];this.pos===e&&this.keccak()}return this}finish(){if(this.finished)return;this.finished=!0;const{state:t,suffix:e,pos:s,blockLen:r}=this;t[s]^=e,128&e&&s===r-1&&this.keccak(),t[r-1]^=128,this.keccak()}writeInto(t){n(this,!1),r(t),this.finish();const e=this.state,{blockLen:s}=this;for(let r=0,i=t.length;r<i;){this.posOut>=s&&this.keccak();const n=Math.min(s-this.posOut,i-r);t.set(e.subarray(this.posOut,this.posOut+n),r),this.posOut+=n,r+=n}return t}xofInto(t){if(!this.enableXOF)throw new Error("XOF is not enabled");return this.writeInto(t)}xof(t){return s(t),this.xofInto(new Uint8Array(t))}digestInto(t){if(o(t,this),this.finished)throw new Error("digest() was already called");this.writeInto(t.length===this.outputLen?t:t.subarray(0,this.outputLen)),this.destroy()}digest(){const t=new Uint8Array(this.outputLen);return this.digestInto(t),t}destroy(){this.destroyed=!0,a(this.state)}_cloneInto(t){const{blockLen:e,suffix:s,outputLen:r,rounds:i,enableXOF:n}=this;return t||(t=new Lt(e,s,r,n,i)),t.blockLen=e,t.state32.set(this.state32),t.pos=this.pos,t.posOut=this.posOut,t.finished=this.finished,t.rounds=i,t.suffix=s,t.outputLen=r,t.enableXOF=n,t.canXOF=this.canXOF,t.destroyed=this.destroyed,t}constructor(t,r,i,n=!1,o=24){if(this.pos=0,this.posOut=0,this.finished=!1,this.destroyed=!1,this.enableXOF=!1,s(t,"blockLen"),s(r,"suffix"),s(o,"rounds"),function(t,s=""){if("boolean"!=typeof t)throw new TypeError(e(s)+"expected boolean, got type="+typeof t)}(n,"enableXOF"),this.blockLen=t,this.suffix=r,this.outputLen=i,this.enableXOF=n,this.canXOF=n,this.rounds=o,s(i,"outputLen"),!(0<t&&t<200))throw new Error('"blockLen" must be 1..199');this.state=new Uint8Array(200),this.state32=h(this.state)}}const It=(t,e,s,r={})=>b(()=>new Lt(e,t,s),r),Ot=It(6,144,28,p(7)),Ct=It(6,136,32,p(8)),Ut=It(6,104,48,p(9)),Bt=It(6,72,64,p(10)),St=(()=>{if("object"==typeof globalThis)return globalThis;Object.defineProperty(Object.prototype,"__GLOBALTHIS__",{get(){return this},
configurable:!0});try{if("undefined"!=typeof __GLOBALTHIS__)return __GLOBALTHIS__}finally{delete Object.prototype.__GLOBALTHIS__}return"undefined"!=typeof self?self:"undefined"!=typeof window?window:"undefined"!=typeof global?global:void 0})(),vt={SHA1:Z,SHA224:ot,SHA256:nt,SHA384:at,SHA512:ht,"SHA3-224":Ot,"SHA3-256":Ct,"SHA3-384":Ut,"SHA3-512":Bt},Ft=t=>{switch(!0){case/^(?:SHA-?1|SSL3-SHA1)$/i.test(t):return"SHA1";case/^SHA(?:2?-)?224$/i.test(t):return"SHA224";case/^SHA(?:2?-)?256$/i.test(t):return"SHA256";case/^SHA(?:2?-)?384$/i.test(t):return"SHA384";case/^SHA(?:2?-)?512$/i.test(t):return"SHA512";case/^SHA3-224$/i.test(t):return"SHA3-224";case/^SHA3-256$/i.test(t):return"SHA3-256";case/^SHA3-384$/i.test(t):return"SHA3-384";case/^SHA3-512$/i.test(t):return"SHA3-512";default:throw new TypeError(`Unknown hash algorithm: ${t}`)}},_t=(t,e,s)=>{if(w){const r=vt[t]??vt[Ft(t)];return w(r,e,s)}throw new Error("Missing HMAC function")},$t="ABCDEFGHIJKLMNOPQRSTUVWXYZ234567",kt=t=>{let e=(t=t.replace(/ /g,"").toUpperCase()).length;for(;"="===t[e-1];)--e;e<t.length&&(t=t.substring(0,e));const s=new ArrayBuffer(5*t.length/8|0),r=new Uint8Array(s);let i=0,n=0,o=0;for(let e=0;e<t.length;e++){const s=$t.indexOf(t[e]);if(-1===s)throw new TypeError(`Invalid character found: ${t[e]}`);n=n<<5|s,i+=5,i>=8&&(i-=8,r[o++]=n>>>i)}return r},Dt=t=>{let e=0,s=0,r="";for(let i=0;i<t.length;i++)for(s=s<<8|t[i],e+=8;e>=5;)r+=$t[s>>>e-5&31],e-=5;return e>0&&(r+=$t[s<<5-e&31]),r},Tt="0123456789ABCDEF",jt=t=>{t=t.replace(/ /g,"").toUpperCase();const e=new ArrayBuffer(t.length/2),s=new Uint8Array(e);for(let e=0;e<t.length;e+=2){const r=Tt.indexOf(t[e]),i=Tt.indexOf(t[e+1]);if(-1===r||-1===i)throw new TypeError(`Invalid character found: ${t.substring(e,e+2)}`);s[e/2]=r<<4|i}return s},Gt=t=>{let e="";for(let s=0;s<t.length;s++){const r=t[s].toString(16);1===r.length&&(e+="0"),e+=r}return e.toUpperCase()},Pt=t=>{const e=new ArrayBuffer(t.length),s=new Uint8Array(e);for(let e=0;e<t.length;e++)s[e]=255&t.charCodeAt(e);return s},Xt=t=>{let e=""
;for(let s=0;s<t.length;s++)e+=String.fromCharCode(t[s]);return e},Mt=St.TextEncoder?new St.TextEncoder:null,Rt=St.TextDecoder?new St.TextDecoder:null,Nt=t=>{if(!Mt)throw new Error("Encoding API not available");return Mt.encode(t)},Zt=t=>{if(!Rt)throw new Error("Encoding API not available");return Rt.decode(t)};class Vt{static fromLatin1(t){return new Vt({buffer:Pt(t).buffer})}static fromUTF8(t){return new Vt({buffer:Nt(t).buffer})}static fromBase32(t){return new Vt({buffer:kt(t).buffer})}static fromHex(t){return new Vt({buffer:jt(t).buffer})}get buffer(){return this.bytes.buffer}get latin1(){return Object.defineProperty(this,"latin1",{enumerable:!0,writable:!1,configurable:!1,value:Xt(this.bytes)}),this.latin1}get utf8(){return Object.defineProperty(this,"utf8",{enumerable:!0,writable:!1,configurable:!1,value:Zt(this.bytes)}),this.utf8}get base32(){return Object.defineProperty(this,"base32",{enumerable:!0,writable:!1,configurable:!1,value:Dt(this.bytes)}),this.base32}get hex(){return Object.defineProperty(this,"hex",{enumerable:!0,writable:!1,configurable:!1,value:Gt(this.bytes)}),this.hex}constructor({buffer:t,size:e=20}={}){this.bytes=void 0===t?(t=>{if(St.crypto?.getRandomValues)return St.crypto.getRandomValues(new Uint8Array(t));throw new Error("Cryptography API not available")})(e):new Uint8Array(t),Object.defineProperty(this,"bytes",{enumerable:!0,writable:!1,configurable:!1,value:this.bytes})}}class Yt{static get defaults(){return{issuer:"",label:"OTPAuth",issuerInLabel:!0,algorithm:"SHA1",digits:6,counter:0,window:1}}static generate({secret:t,algorithm:e=Yt.defaults.algorithm,digits:s=Yt.defaults.digits,counter:r=Yt.defaults.counter,hmac:i=_t}){const n="string"==typeof t?Vt.fromBase32(t):t,o=(t=>{const e=new ArrayBuffer(8),s=new Uint8Array(e);let r=t;for(let t=7;t>=0&&0!==r;t--)s[t]=255&r,r-=s[t],r/=256;return s})(r),h=i(e,n.bytes,o);if(!h?.byteLength||h.byteLength<19)throw new TypeError("Return value must be at least 19 bytes");const a=15&h[h.byteLength-1]
;return(((127&h[a])<<24|(255&h[a+1])<<16|(255&h[a+2])<<8|255&h[a+3])%10**s).toString().padStart(s,"0")}generate({counter:t=this.counter++}={}){return Yt.generate({secret:this.secret,algorithm:this.algorithm,digits:this.digits,counter:t,hmac:this.hmac})}static validate({token:t,secret:e,algorithm:s,digits:r=Yt.defaults.digits,counter:i=Yt.defaults.counter,window:n=Yt.defaults.window,afterCounter:o,hmac:h=_t}){if("string"!=typeof t||t.length!==r||!/^\d+$/.test(t))return null;let a=null;const c=n=>{if(!(n>(o??-1/0)))return;const c=Yt.generate({secret:e,algorithm:s,digits:r,counter:n,hmac:h});((t,e)=>{{if(t.length!==e.length)throw new TypeError("Input strings must have the same length");let s=-1,r=0;for(;++s<t.length;)r|=t.charCodeAt(s)^e.charCodeAt(s);return 0===r}})(t,c)&&(a=n-i)};c(i);for(let t=1;t<=n&&null===a&&(c(i-t),null===a)&&(c(i+t),null===a);++t);return a}validate({token:t,counter:e=this.counter,window:s,afterCounter:r}){return Yt.validate({token:t,secret:this.secret,algorithm:this.algorithm,digits:this.digits,counter:e,window:s,afterCounter:r,hmac:this.hmac})}toString(){const t=encodeURIComponent;return"otpauth://hotp/"+(this.issuer.length>0?this.issuerInLabel?`${t(this.issuer)}:${t(this.label)}?issuer=${t(this.issuer)}&`:`${t(this.label)}?issuer=${t(this.issuer)}&`:`${t(this.label)}?`)+`secret=${t(this.secret.base32)}&`+`algorithm=${t(this.algorithm)}&`+`digits=${t(this.digits)}&`+`counter=${t(this.counter)}`}constructor({issuer:t=Yt.defaults.issuer,label:e=Yt.defaults.label,issuerInLabel:s=Yt.defaults.issuerInLabel,secret:r=new Vt,algorithm:i=Yt.defaults.algorithm,digits:n=Yt.defaults.digits,counter:o=Yt.defaults.counter,hmac:h}={}){this.issuer=t,this.label=e,this.issuerInLabel=s,this.secret="string"==typeof r?Vt.fromBase32(r):r,this.algorithm=h?i:Ft(i),this.digits=n,this.counter=o,this.hmac=h}}class zt{static get defaults(){return{issuer:"",label:"OTPAuth",issuerInLabel:!0,algorithm:"SHA1",digits:6,period:30,window:1}}static counter({period:t=zt.defaults.period,timestamp:e=Date.now()}={}){
return Math.floor(e/1e3/t)}counter({timestamp:t=Date.now()}={}){return zt.counter({period:this.period,timestamp:t})}static remaining({period:t=zt.defaults.period,timestamp:e=Date.now()}={}){return 1e3*t-e%(1e3*t)}remaining({timestamp:t=Date.now()}={}){return zt.remaining({period:this.period,timestamp:t})}static generate({secret:t,algorithm:e,digits:s,period:r=zt.defaults.period,timestamp:i=Date.now(),hmac:n}){return Yt.generate({secret:t,algorithm:e,digits:s,counter:zt.counter({period:r,timestamp:i}),hmac:n})}generate({timestamp:t=Date.now()}={}){return zt.generate({secret:this.secret,algorithm:this.algorithm,digits:this.digits,period:this.period,timestamp:t,hmac:this.hmac})}static validate({token:t,secret:e,algorithm:s,digits:r,period:i=zt.defaults.period,timestamp:n=Date.now(),window:o,afterCounter:h,hmac:a}){return Yt.validate({token:t,secret:e,algorithm:s,digits:r,counter:zt.counter({period:i,timestamp:n}),window:o,afterCounter:h,hmac:a})}validate({token:t,timestamp:e,window:s,afterCounter:r}){return zt.validate({token:t,secret:this.secret,algorithm:this.algorithm,digits:this.digits,period:this.period,timestamp:e,window:s,afterCounter:r,hmac:this.hmac})}toString(){const t=encodeURIComponent;return"otpauth://totp/"+(this.issuer.length>0?this.issuerInLabel?`${t(this.issuer)}:${t(this.label)}?issuer=${t(this.issuer)}&`:`${t(this.label)}?issuer=${t(this.issuer)}&`:`${t(this.label)}?`)+`secret=${t(this.secret.base32)}&`+`algorithm=${t(this.algorithm)}&`+`digits=${t(this.digits)}&`+`period=${t(this.period)}`}constructor({issuer:t=zt.defaults.issuer,label:e=zt.defaults.label,issuerInLabel:s=zt.defaults.issuerInLabel,secret:r=new Vt,algorithm:i=zt.defaults.algorithm,digits:n=zt.defaults.digits,period:o=zt.defaults.period,hmac:h}={}){this.issuer=t,this.label=e,this.issuerInLabel=s,this.secret="string"==typeof r?Vt.fromBase32(r):r,this.algorithm=h?i:Ft(i),this.digits=n,this.period=o,this.hmac=h}}
const Jt=/^otpauth:\/\/([ht]otp)\/(.+)\?([A-Z0-9.~_-]+=[^?&]*(?:&[A-Z0-9.~_-]+=[^?&]*)*)$/i,Kt=/[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:^|[^\uD800-\uDBFF])[\uDC00-\uDFFF]/,Qt=/^[2-7A-Z]{2,}=*$/i,Wt=/^SHA(?:1|224|256|384|512|3-224|3-256|3-384|3-512)$/i,qt=/^[A-Z0-9]+(?:[_-][A-Z0-9]+)*$/i,te=/^[+-]?\d+$/,ee=/^\+?[1-9]\d*$/;class se{static parse(t,{hmac:e}={}){let s;try{s=t.match(Jt)}catch(t){}if(!Array.isArray(s)||Kt.test(t))throw new URIError("Invalid URI format");const r=s[1].toLowerCase(),i=s[2].split(/(?::|%3A) *(.+)/i,2).map(decodeURIComponent),n=s[3].split("&").reduce((t,e)=>{const s=e.split(/=(.*)/,2).map(decodeURIComponent),r=s[0].toLowerCase(),i=s[1],n=t;return n[r]=i,n},{});let o;const h={};if("hotp"===r){o=Yt;const t=Number.parseInt(n.counter,10);if(void 0===n.counter||!te.test(n.counter)||!Number.isSafeInteger(t))throw new TypeError("Missing or invalid 'counter' parameter");h.counter=t}else{if("totp"!==r)throw new TypeError("Unknown OTP type");if(o=zt,void 0!==n.period){const t=Number.parseInt(n.period,10);if(!ee.test(n.period)||!Number.isSafeInteger(t))throw new TypeError("Invalid 'period' parameter");h.period=t}}if(void 0!==n.issuer&&(h.issuer=n.issuer),2===i.length?(h.label=i[1],void 0===h.issuer||""===h.issuer?h.issuer=i[0]:""===i[0]&&(h.issuerInLabel=!1)):(h.label=i[0],void 0!==h.issuer&&""!==h.issuer&&(h.issuerInLabel=!1)),void 0===n.secret||!Qt.test(n.secret))throw new TypeError("Missing or invalid 'secret' parameter");if(h.secret=n.secret,void 0!==n.algorithm){if(!(e?qt:Wt).test(n.algorithm))throw new TypeError("Invalid 'algorithm' parameter");h.algorithm=n.algorithm}if(void 0!==n.digits){const t=Number.parseInt(n.digits,10);if(!(ee.test(n.digits)&&t<=10))throw new TypeError("Invalid 'digits' parameter");h.digits=t}return void 0!==e&&(h.hmac=e),new o(h)}static stringify(t){if(t instanceof Yt||t instanceof zt)return t.toString();throw new TypeError("Invalid 'HOTP/TOTP' object")}}const re="9.6.0";
return {TOTP:zt,Secret:Vt}
})()
const makeQR=(()=>{
//---------------------------------------------------------------------
//
// QR Code Generator for JavaScript
//
// Copyright (c) 2009 Kazuhiko Arase
//
// URL: http://www.d-project.com/
//
// Licensed under the MIT license:
//  http://www.opensource.org/licenses/mit-license.php
//
// The word 'QR Code' is registered trademark of
// DENSO WAVE INCORPORATED
//  http://www.denso-wave.com/qrcode/faqpatent-e.html
//
//---------------------------------------------------------------------

//---------------------------------------------------------------------
// qrcode
//---------------------------------------------------------------------

/**
 * qrcode
 * @param typeNumber 1 to 40
 * @param errorCorrectionLevel 'L','M','Q','H'
 */
const qrcode = function(typeNumber, errorCorrectionLevel) {

  const PAD0 = 0xEC;
  const PAD1 = 0x11;

  let _typeNumber = typeNumber;
  const _errorCorrectionLevel = QRErrorCorrectionLevel[errorCorrectionLevel];
  let _modules = null;
  let _moduleCount = 0;
  let _dataCache = null;
  const _dataList = [];

  const _this = {};

  const makeImpl = function(test, maskPattern) {

    _moduleCount = _typeNumber * 4 + 17;
    _modules = function(moduleCount) {
      const modules = new Array(moduleCount);
      for (let row = 0; row < moduleCount; row += 1) {
        modules[row] = new Array(moduleCount);
        for (let col = 0; col < moduleCount; col += 1) {
          modules[row][col] = null;
        }
      }
      return modules;
    }(_moduleCount);

    setupPositionProbePattern(0, 0);
    setupPositionProbePattern(_moduleCount - 7, 0);
    setupPositionProbePattern(0, _moduleCount - 7);
    setupPositionAdjustPattern();
    setupTimingPattern();
    setupTypeInfo(test, maskPattern);

    if (_typeNumber >= 7) {
      setupTypeNumber(test);
    }

    if (_dataCache == null) {
      _dataCache = createData(_typeNumber, _errorCorrectionLevel, _dataList);
    }

    mapData(_dataCache, maskPattern);
  };

  const setupPositionProbePattern = function(row, col) {

    for (let r = -1; r <= 7; r += 1) {

      if (row + r <= -1 || _moduleCount <= row + r) continue;

      for (let c = -1; c <= 7; c += 1) {

        if (col + c <= -1 || _moduleCount <= col + c) continue;

        if ( (0 <= r && r <= 6 && (c == 0 || c == 6) )
            || (0 <= c && c <= 6 && (r == 0 || r == 6) )
            || (2 <= r && r <= 4 && 2 <= c && c <= 4) ) {
          _modules[row + r][col + c] = true;
        } else {
          _modules[row + r][col + c] = false;
        }
      }
    }
  };

  const getBestMaskPattern = function() {

    let minLostPoint = 0;
    let pattern = 0;

    for (let i = 0; i < 8; i += 1) {

      makeImpl(true, i);

      const lostPoint = QRUtil.getLostPoint(_this);

      if (i == 0 || minLostPoint > lostPoint) {
        minLostPoint = lostPoint;
        pattern = i;
      }
    }

    return pattern;
  };

  const setupTimingPattern = function() {

    for (let r = 8; r < _moduleCount - 8; r += 1) {
      if (_modules[r][6] != null) {
        continue;
      }
      _modules[r][6] = (r % 2 == 0);
    }

    for (let c = 8; c < _moduleCount - 8; c += 1) {
      if (_modules[6][c] != null) {
        continue;
      }
      _modules[6][c] = (c % 2 == 0);
    }
  };

  const setupPositionAdjustPattern = function() {

    const pos = QRUtil.getPatternPosition(_typeNumber);

    for (let i = 0; i < pos.length; i += 1) {

      for (let j = 0; j < pos.length; j += 1) {

        const row = pos[i];
        const col = pos[j];

        if (_modules[row][col] != null) {
          continue;
        }

        for (let r = -2; r <= 2; r += 1) {

          for (let c = -2; c <= 2; c += 1) {

            if (r == -2 || r == 2 || c == -2 || c == 2
                || (r == 0 && c == 0) ) {
              _modules[row + r][col + c] = true;
            } else {
              _modules[row + r][col + c] = false;
            }
          }
        }
      }
    }
  };

  const setupTypeNumber = function(test) {

    const bits = QRUtil.getBCHTypeNumber(_typeNumber);

    for (let i = 0; i < 18; i += 1) {
      const mod = (!test && ( (bits >> i) & 1) == 1);
      _modules[Math.floor(i / 3)][i % 3 + _moduleCount - 8 - 3] = mod;
    }

    for (let i = 0; i < 18; i += 1) {
      const mod = (!test && ( (bits >> i) & 1) == 1);
      _modules[i % 3 + _moduleCount - 8 - 3][Math.floor(i / 3)] = mod;
    }
  };

  const setupTypeInfo = function(test, maskPattern) {

    const data = (_errorCorrectionLevel << 3) | maskPattern;
    const bits = QRUtil.getBCHTypeInfo(data);

    // vertical
    for (let i = 0; i < 15; i += 1) {

      const mod = (!test && ( (bits >> i) & 1) == 1);

      if (i < 6) {
        _modules[i][8] = mod;
      } else if (i < 8) {
        _modules[i + 1][8] = mod;
      } else {
        _modules[_moduleCount - 15 + i][8] = mod;
      }
    }

    // horizontal
    for (let i = 0; i < 15; i += 1) {

      const mod = (!test && ( (bits >> i) & 1) == 1);

      if (i < 8) {
        _modules[8][_moduleCount - i - 1] = mod;
      } else if (i < 9) {
        _modules[8][15 - i - 1 + 1] = mod;
      } else {
        _modules[8][15 - i - 1] = mod;
      }
    }

    // fixed module
    _modules[_moduleCount - 8][8] = (!test);
  };

  const mapData = function(data, maskPattern) {

    let inc = -1;
    let row = _moduleCount - 1;
    let bitIndex = 7;
    let byteIndex = 0;
    const maskFunc = QRUtil.getMaskFunction(maskPattern);

    for (let col = _moduleCount - 1; col > 0; col -= 2) {

      if (col == 6) col -= 1;

      while (true) {

        for (let c = 0; c < 2; c += 1) {

          if (_modules[row][col - c] == null) {

            let dark = false;

            if (byteIndex < data.length) {
              dark = ( ( (data[byteIndex] >>> bitIndex) & 1) == 1);
            }

            const mask = maskFunc(row, col - c);

            if (mask) {
              dark = !dark;
            }

            _modules[row][col - c] = dark;
            bitIndex -= 1;

            if (bitIndex == -1) {
              byteIndex += 1;
              bitIndex = 7;
            }
          }
        }

        row += inc;

        if (row < 0 || _moduleCount <= row) {
          row -= inc;
          inc = -inc;
          break;
        }
      }
    }
  };

  const createBytes = function(buffer, rsBlocks) {

    let offset = 0;

    let maxDcCount = 0;
    let maxEcCount = 0;

    const dcdata = new Array(rsBlocks.length);
    const ecdata = new Array(rsBlocks.length);

    for (let r = 0; r < rsBlocks.length; r += 1) {

      const dcCount = rsBlocks[r].dataCount;
      const ecCount = rsBlocks[r].totalCount - dcCount;

      maxDcCount = Math.max(maxDcCount, dcCount);
      maxEcCount = Math.max(maxEcCount, ecCount);

      dcdata[r] = new Array(dcCount);

      for (let i = 0; i < dcdata[r].length; i += 1) {
        dcdata[r][i] = 0xff & buffer.getBuffer()[i + offset];
      }
      offset += dcCount;

      const rsPoly = QRUtil.getErrorCorrectPolynomial(ecCount);
      const rawPoly = qrPolynomial(dcdata[r], rsPoly.getLength() - 1);

      const modPoly = rawPoly.mod(rsPoly);
      ecdata[r] = new Array(rsPoly.getLength() - 1);
      for (let i = 0; i < ecdata[r].length; i += 1) {
        const modIndex = i + modPoly.getLength() - ecdata[r].length;
        ecdata[r][i] = (modIndex >= 0)? modPoly.getAt(modIndex) : 0;
      }
    }

    let totalCodeCount = 0;
    for (let i = 0; i < rsBlocks.length; i += 1) {
      totalCodeCount += rsBlocks[i].totalCount;
    }

    const data = new Array(totalCodeCount);
    let index = 0;

    for (let i = 0; i < maxDcCount; i += 1) {
      for (let r = 0; r < rsBlocks.length; r += 1) {
        if (i < dcdata[r].length) {
          data[index] = dcdata[r][i];
          index += 1;
        }
      }
    }

    for (let i = 0; i < maxEcCount; i += 1) {
      for (let r = 0; r < rsBlocks.length; r += 1) {
        if (i < ecdata[r].length) {
          data[index] = ecdata[r][i];
          index += 1;
        }
      }
    }

    return data;
  };

  const createData = function(typeNumber, errorCorrectionLevel, dataList) {

    const rsBlocks = QRRSBlock.getRSBlocks(typeNumber, errorCorrectionLevel);

    const buffer = qrBitBuffer();

    for (let i = 0; i < dataList.length; i += 1) {
      const data = dataList[i];
      buffer.put(data.getMode(), 4);
      buffer.put(data.getLength(), QRUtil.getLengthInBits(data.getMode(), typeNumber) );
      data.write(buffer);
    }

    // calc num max data.
    let totalDataCount = 0;
    for (let i = 0; i < rsBlocks.length; i += 1) {
      totalDataCount += rsBlocks[i].dataCount;
    }

    if (buffer.getLengthInBits() > totalDataCount * 8) {
      throw 'code length overflow. ('
        + buffer.getLengthInBits()
        + '>'
        + totalDataCount * 8
        + ')';
    }

    // end code
    if (buffer.getLengthInBits() + 4 <= totalDataCount * 8) {
      buffer.put(0, 4);
    }

    // padding
    while (buffer.getLengthInBits() % 8 != 0) {
      buffer.putBit(false);
    }

    // padding
    while (true) {

      if (buffer.getLengthInBits() >= totalDataCount * 8) {
        break;
      }
      buffer.put(PAD0, 8);

      if (buffer.getLengthInBits() >= totalDataCount * 8) {
        break;
      }
      buffer.put(PAD1, 8);
    }

    return createBytes(buffer, rsBlocks);
  };

  _this.addData = function(data, mode) {

    mode = mode || 'Byte';

    let newData = null;

    switch(mode) {
    case 'Numeric' :
      newData = qrNumber(data);
      break;
    case 'Alphanumeric' :
      newData = qrAlphaNum(data);
      break;
    case 'Byte' :
      newData = qr8BitByte(data);
      break;
    case 'Kanji' :
      newData = qrKanji(data);
      break;
    default :
      throw 'mode:' + mode;
    }

    _dataList.push(newData);
    _dataCache = null;
  };

  _this.isDark = function(row, col) {
    if (row < 0 || _moduleCount <= row || col < 0 || _moduleCount <= col) {
      throw row + ',' + col;
    }
    return _modules[row][col];
  };

  _this.getModuleCount = function() {
    return _moduleCount;
  };

  _this.make = function() {
    if (_typeNumber < 1) {
      let typeNumber = 1;

      for (; typeNumber < 40; typeNumber++) {
        const rsBlocks = QRRSBlock.getRSBlocks(typeNumber, _errorCorrectionLevel);
        const buffer = qrBitBuffer();

        for (let i = 0; i < _dataList.length; i++) {
          const data = _dataList[i];
          buffer.put(data.getMode(), 4);
          buffer.put(data.getLength(), QRUtil.getLengthInBits(data.getMode(), typeNumber) );
          data.write(buffer);
        }

        let totalDataCount = 0;
        for (let i = 0; i < rsBlocks.length; i++) {
          totalDataCount += rsBlocks[i].dataCount;
        }

        if (buffer.getLengthInBits() <= totalDataCount * 8) {
          break;
        }
      }

      _typeNumber = typeNumber;
    }

    makeImpl(false, getBestMaskPattern() );
  };

  _this.createTableTag = function(cellSize, margin) {

    cellSize = cellSize || 2;
    margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

    let qrHtml = '';

    qrHtml += '<table style="';
    qrHtml += ' border-width: 0px; border-style: none;';
    qrHtml += ' border-collapse: collapse;';
    qrHtml += ' padding: 0px; margin: ' + margin + 'px;';
    qrHtml += '">';
    qrHtml += '<tbody>';

    for (let r = 0; r < _this.getModuleCount(); r += 1) {

      qrHtml += '<tr>';

      for (let c = 0; c < _this.getModuleCount(); c += 1) {
        qrHtml += '<td style="';
        qrHtml += ' border-width: 0px; border-style: none;';
        qrHtml += ' border-collapse: collapse;';
        qrHtml += ' padding: 0px; margin: 0px;';
        qrHtml += ' width: ' + cellSize + 'px;';
        qrHtml += ' height: ' + cellSize + 'px;';
        qrHtml += ' background-color: ';
        qrHtml += _this.isDark(r, c)? '#000000' : '#ffffff';
        qrHtml += ';';
        qrHtml += '"/>';
      }

      qrHtml += '</tr>';
    }

    qrHtml += '</tbody>';
    qrHtml += '</table>';

    return qrHtml;
  };

  _this.createSvgTag = function(cellSize, margin, alt, title) {

    let opts = {};
    if (typeof arguments[0] == 'object') {
      // Called by options.
      opts = arguments[0];
      // overwrite cellSize and margin.
      cellSize = opts.cellSize;
      margin = opts.margin;
      alt = opts.alt;
      title = opts.title;
    }

    cellSize = cellSize || 2;
    margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

    // Compose alt property surrogate
    alt = (typeof alt === 'string') ? {text: alt} : alt || {};
    alt.text = alt.text || null;
    alt.id = (alt.text) ? alt.id || 'qrcode-description' : null;

    // Compose title property surrogate
    title = (typeof title === 'string') ? {text: title} : title || {};
    title.text = title.text || null;
    title.id = (title.text) ? title.id || 'qrcode-title' : null;

    const size = _this.getModuleCount() * cellSize + margin * 2;
    let c, mc, r, mr, qrSvg='', rect;

    rect = 'l' + cellSize + ',0 0,' + cellSize +
      ' -' + cellSize + ',0 0,-' + cellSize + 'z ';

    qrSvg += '<svg version="1.1" xmlns="http://www.w3.org/2000/svg"';
    qrSvg += !opts.scalable ? ' width="' + size + 'px" height="' + size + 'px"' : '';
    qrSvg += ' viewBox="0 0 ' + size + ' ' + size + '" ';
    qrSvg += ' preserveAspectRatio="xMinYMin meet"';
    qrSvg += (title.text || alt.text) ? ' role="img" aria-labelledby="' +
        escapeXml([title.id, alt.id].join(' ').trim() ) + '"' : '';
    qrSvg += '>';
    qrSvg += (title.text) ? '<title id="' + escapeXml(title.id) + '">' +
        escapeXml(title.text) + '</title>' : '';
    qrSvg += (alt.text) ? '<description id="' + escapeXml(alt.id) + '">' +
        escapeXml(alt.text) + '</description>' : '';
    qrSvg += '<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>';
    qrSvg += '<path d="';

    for (r = 0; r < _this.getModuleCount(); r += 1) {
      mr = r * cellSize + margin;
      for (c = 0; c < _this.getModuleCount(); c += 1) {
        if (_this.isDark(r, c) ) {
          mc = c*cellSize+margin;
          qrSvg += 'M' + mc + ',' + mr + rect;
        }
      }
    }

    qrSvg += '" stroke="transparent" fill="black"/>';
    qrSvg += '</svg>';

    return qrSvg;
  };

  _this.createDataURL = function(cellSize, margin) {

    cellSize = cellSize || 2;
    margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

    const size = _this.getModuleCount() * cellSize + margin * 2;
    const min = margin;
    const max = size - margin;

    return createDataURL(size, size, function(x, y) {
      if (min <= x && x < max && min <= y && y < max) {
        const c = Math.floor( (x - min) / cellSize);
        const r = Math.floor( (y - min) / cellSize);
        return _this.isDark(r, c)? 0 : 1;
      } else {
        return 1;
      }
    } );
  };

  _this.createImgTag = function(cellSize, margin, alt) {

    cellSize = cellSize || 2;
    margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

    const size = _this.getModuleCount() * cellSize + margin * 2;

    let img = '';
    img += '<img';
    img += '\u0020src="';
    img += _this.createDataURL(cellSize, margin);
    img += '"';
    img += '\u0020width="';
    img += size;
    img += '"';
    img += '\u0020height="';
    img += size;
    img += '"';
    if (alt) {
      img += '\u0020alt="';
      img += escapeXml(alt);
      img += '"';
    }
    img += '/>';

    return img;
  };

  const escapeXml = function(s) {
    let escaped = '';
    for (let i = 0; i < s.length; i += 1) {
      const c = s.charAt(i);
      switch(c) {
      case '<': escaped += '&lt;'; break;
      case '>': escaped += '&gt;'; break;
      case '&': escaped += '&amp;'; break;
      case '"': escaped += '&quot;'; break;
      default : escaped += c; break;
      }
    }
    return escaped;
  };

  const _createHalfASCII = function(margin) {
    const cellSize = 1;
    margin = (typeof margin == 'undefined')? cellSize * 2 : margin;

    const size = _this.getModuleCount() * cellSize + margin * 2;
    const min = margin;
    const max = size - margin;

    let y, x, r1, r2, p;

    const blocks = {
      '██': '█',
      '█ ': '▀',
      ' █': '▄',
      '  ': ' '
    };

    const blocksLastLineNoMargin = {
      '██': '▀',
      '█ ': '▀',
      ' █': ' ',
      '  ': ' '
    };

    let ascii = '';
    for (y = 0; y < size; y += 2) {
      r1 = Math.floor((y - min) / cellSize);
      r2 = Math.floor((y + 1 - min) / cellSize);
      for (x = 0; x < size; x += 1) {
        p = '█';

        if (min <= x && x < max && min <= y && y < max && _this.isDark(r1, Math.floor((x - min) / cellSize))) {
          p = ' ';
        }

        if (min <= x && x < max && min <= y+1 && y+1 < max && _this.isDark(r2, Math.floor((x - min) / cellSize))) {
          p += ' ';
        }
        else {
          p += '█';
        }

        // Output 2 characters per pixel, to create full square. 1 character per pixels gives only half width of square.
        ascii += (margin < 1 && y+1 >= max) ? blocksLastLineNoMargin[p] : blocks[p];
      }

      ascii += '\n';
    }

    if (size % 2 && margin > 0) {
      return ascii.substring(0, ascii.length - size - 1) + Array(size+1).join('▀');
    }

    return ascii.substring(0, ascii.length-1);
  };

  _this.createASCII = function(cellSize, margin) {
    cellSize = cellSize || 1;

    if (cellSize < 2) {
      return _createHalfASCII(margin);
    }

    cellSize -= 1;
    margin = (typeof margin == 'undefined')? cellSize * 2 : margin;

    const size = _this.getModuleCount() * cellSize + margin * 2;
    const min = margin;
    const max = size - margin;

    let y, x, r, p;

    const white = Array(cellSize+1).join('██');
    const black = Array(cellSize+1).join('  ');

    let ascii = '';
    let line = '';
    for (y = 0; y < size; y += 1) {
      r = Math.floor( (y - min) / cellSize);
      line = '';
      for (x = 0; x < size; x += 1) {
        p = 1;

        if (min <= x && x < max && min <= y && y < max && _this.isDark(r, Math.floor((x - min) / cellSize))) {
          p = 0;
        }

        // Output 2 characters per pixel, to create full square. 1 character per pixels gives only half width of square.
        line += p ? white : black;
      }

      for (r = 0; r < cellSize; r += 1) {
        ascii += line + '\n';
      }
    }

    return ascii.substring(0, ascii.length-1);
  };

  _this.renderTo2dContext = function(context, cellSize) {
    cellSize = cellSize || 2;
    const length = _this.getModuleCount();
    for (let row = 0; row < length; row++) {
      for (let col = 0; col < length; col++) {
        context.fillStyle = _this.isDark(row, col) ? 'black' : 'white';
        context.fillRect(col * cellSize, row * cellSize, cellSize, cellSize);
      }
    }
  }

  return _this;
};

//---------------------------------------------------------------------
// qrcode.stringToBytes
//---------------------------------------------------------------------

qrcode.stringToBytes = function(s) {
  const bytes = [];
  for (let i = 0; i < s.length; i += 1) {
    const c = s.charCodeAt(i);
    bytes.push(c & 0xff);
  }
  return bytes;
};

//---------------------------------------------------------------------
// qrcode.createStringToBytes
//---------------------------------------------------------------------

/**
 * @param unicodeData base64 string of byte array.
 * [16bit Unicode],[16bit Bytes], ...
 * @param numChars
 */
qrcode.createStringToBytes = function(unicodeData, numChars) {

  // create conversion map.

  const unicodeMap = function() {

    const bin = base64DecodeInputStream(unicodeData);
    const read = function() {
      const b = bin.read();
      if (b == -1) throw 'eof';
      return b;
    };

    let count = 0;
    const unicodeMap = {};
    while (true) {
      const b0 = bin.read();
      if (b0 == -1) break;
      const b1 = read();
      const b2 = read();
      const b3 = read();
      const k = String.fromCharCode( (b0 << 8) | b1);
      const v = (b2 << 8) | b3;
      unicodeMap[k] = v;
      count += 1;
    }
    if (count != numChars) {
      throw count + ' != ' + numChars;
    }

    return unicodeMap;
  }();

  const unknownChar = '?'.charCodeAt(0);

  return function(s) {
    const bytes = [];
    for (let i = 0; i < s.length; i += 1) {
      const c = s.charCodeAt(i);
      if (c < 128) {
        bytes.push(c);
      } else {
        const b = unicodeMap[s.charAt(i)];
        if (typeof b == 'number') {
          if ( (b & 0xff) == b) {
            // 1byte
            bytes.push(b);
          } else {
            // 2bytes
            bytes.push(b >>> 8);
            bytes.push(b & 0xff);
          }
        } else {
          bytes.push(unknownChar);
        }
      }
    }
    return bytes;
  };
};

//---------------------------------------------------------------------
// QRMode
//---------------------------------------------------------------------

const QRMode = {
  MODE_NUMBER :    1 << 0,
  MODE_ALPHA_NUM : 1 << 1,
  MODE_8BIT_BYTE : 1 << 2,
  MODE_KANJI :     1 << 3
};

//---------------------------------------------------------------------
// QRErrorCorrectionLevel
//---------------------------------------------------------------------

const QRErrorCorrectionLevel = {
  L : 1,
  M : 0,
  Q : 3,
  H : 2
};

//---------------------------------------------------------------------
// QRMaskPattern
//---------------------------------------------------------------------

const QRMaskPattern = {
  PATTERN000 : 0,
  PATTERN001 : 1,
  PATTERN010 : 2,
  PATTERN011 : 3,
  PATTERN100 : 4,
  PATTERN101 : 5,
  PATTERN110 : 6,
  PATTERN111 : 7
};

//---------------------------------------------------------------------
// QRUtil
//---------------------------------------------------------------------

const QRUtil = function() {

  const PATTERN_POSITION_TABLE = [
    [],
    [6, 18],
    [6, 22],
    [6, 26],
    [6, 30],
    [6, 34],
    [6, 22, 38],
    [6, 24, 42],
    [6, 26, 46],
    [6, 28, 50],
    [6, 30, 54],
    [6, 32, 58],
    [6, 34, 62],
    [6, 26, 46, 66],
    [6, 26, 48, 70],
    [6, 26, 50, 74],
    [6, 30, 54, 78],
    [6, 30, 56, 82],
    [6, 30, 58, 86],
    [6, 34, 62, 90],
    [6, 28, 50, 72, 94],
    [6, 26, 50, 74, 98],
    [6, 30, 54, 78, 102],
    [6, 28, 54, 80, 106],
    [6, 32, 58, 84, 110],
    [6, 30, 58, 86, 114],
    [6, 34, 62, 90, 118],
    [6, 26, 50, 74, 98, 122],
    [6, 30, 54, 78, 102, 126],
    [6, 26, 52, 78, 104, 130],
    [6, 30, 56, 82, 108, 134],
    [6, 34, 60, 86, 112, 138],
    [6, 30, 58, 86, 114, 142],
    [6, 34, 62, 90, 118, 146],
    [6, 30, 54, 78, 102, 126, 150],
    [6, 24, 50, 76, 102, 128, 154],
    [6, 28, 54, 80, 106, 132, 158],
    [6, 32, 58, 84, 110, 136, 162],
    [6, 26, 54, 82, 110, 138, 166],
    [6, 30, 58, 86, 114, 142, 170]
  ];
  const G15 = (1 << 10) | (1 << 8) | (1 << 5) | (1 << 4) | (1 << 2) | (1 << 1) | (1 << 0);
  const G18 = (1 << 12) | (1 << 11) | (1 << 10) | (1 << 9) | (1 << 8) | (1 << 5) | (1 << 2) | (1 << 0);
  const G15_MASK = (1 << 14) | (1 << 12) | (1 << 10) | (1 << 4) | (1 << 1);

  const _this = {};

  const getBCHDigit = function(data) {
    let digit = 0;
    while (data != 0) {
      digit += 1;
      data >>>= 1;
    }
    return digit;
  };

  _this.getBCHTypeInfo = function(data) {
    let d = data << 10;
    while (getBCHDigit(d) - getBCHDigit(G15) >= 0) {
      d ^= (G15 << (getBCHDigit(d) - getBCHDigit(G15) ) );
    }
    return ( (data << 10) | d) ^ G15_MASK;
  };

  _this.getBCHTypeNumber = function(data) {
    let d = data << 12;
    while (getBCHDigit(d) - getBCHDigit(G18) >= 0) {
      d ^= (G18 << (getBCHDigit(d) - getBCHDigit(G18) ) );
    }
    return (data << 12) | d;
  };

  _this.getPatternPosition = function(typeNumber) {
    return PATTERN_POSITION_TABLE[typeNumber - 1];
  };

  _this.getMaskFunction = function(maskPattern) {

    switch (maskPattern) {

    case QRMaskPattern.PATTERN000 :
      return function(i, j) { return (i + j) % 2 == 0; };
    case QRMaskPattern.PATTERN001 :
      return function(i, j) { return i % 2 == 0; };
    case QRMaskPattern.PATTERN010 :
      return function(i, j) { return j % 3 == 0; };
    case QRMaskPattern.PATTERN011 :
      return function(i, j) { return (i + j) % 3 == 0; };
    case QRMaskPattern.PATTERN100 :
      return function(i, j) { return (Math.floor(i / 2) + Math.floor(j / 3) ) % 2 == 0; };
    case QRMaskPattern.PATTERN101 :
      return function(i, j) { return (i * j) % 2 + (i * j) % 3 == 0; };
    case QRMaskPattern.PATTERN110 :
      return function(i, j) { return ( (i * j) % 2 + (i * j) % 3) % 2 == 0; };
    case QRMaskPattern.PATTERN111 :
      return function(i, j) { return ( (i * j) % 3 + (i + j) % 2) % 2 == 0; };

    default :
      throw 'bad maskPattern:' + maskPattern;
    }
  };

  _this.getErrorCorrectPolynomial = function(errorCorrectLength) {
    let a = qrPolynomial([1], 0);
    for (let i = 0; i < errorCorrectLength; i += 1) {
      a = a.multiply(qrPolynomial([1, QRMath.gexp(i)], 0) );
    }
    return a;
  };

  _this.getLengthInBits = function(mode, type) {

    if (1 <= type && type < 10) {

      // 1 - 9

      switch(mode) {
      case QRMode.MODE_NUMBER    : return 10;
      case QRMode.MODE_ALPHA_NUM : return 9;
      case QRMode.MODE_8BIT_BYTE : return 8;
      case QRMode.MODE_KANJI     : return 8;
      default :
        throw 'mode:' + mode;
      }

    } else if (type < 27) {

      // 10 - 26

      switch(mode) {
      case QRMode.MODE_NUMBER    : return 12;
      case QRMode.MODE_ALPHA_NUM : return 11;
      case QRMode.MODE_8BIT_BYTE : return 16;
      case QRMode.MODE_KANJI     : return 10;
      default :
        throw 'mode:' + mode;
      }

    } else if (type < 41) {

      // 27 - 40

      switch(mode) {
      case QRMode.MODE_NUMBER    : return 14;
      case QRMode.MODE_ALPHA_NUM : return 13;
      case QRMode.MODE_8BIT_BYTE : return 16;
      case QRMode.MODE_KANJI     : return 12;
      default :
        throw 'mode:' + mode;
      }

    } else {
      throw 'type:' + type;
    }
  };

  _this.getLostPoint = function(qrcode) {

    const moduleCount = qrcode.getModuleCount();

    let lostPoint = 0;

    // LEVEL1

    for (let row = 0; row < moduleCount; row += 1) {
      for (let col = 0; col < moduleCount; col += 1) {

        let sameCount = 0;
        const dark = qrcode.isDark(row, col);

        for (let r = -1; r <= 1; r += 1) {

          if (row + r < 0 || moduleCount <= row + r) {
            continue;
          }

          for (let c = -1; c <= 1; c += 1) {

            if (col + c < 0 || moduleCount <= col + c) {
              continue;
            }

            if (r == 0 && c == 0) {
              continue;
            }

            if (dark == qrcode.isDark(row + r, col + c) ) {
              sameCount += 1;
            }
          }
        }

        if (sameCount > 5) {
          lostPoint += (3 + sameCount - 5);
        }
      }
    };

    // LEVEL2

    for (let row = 0; row < moduleCount - 1; row += 1) {
      for (let col = 0; col < moduleCount - 1; col += 1) {
        let count = 0;
        if (qrcode.isDark(row, col) ) count += 1;
        if (qrcode.isDark(row + 1, col) ) count += 1;
        if (qrcode.isDark(row, col + 1) ) count += 1;
        if (qrcode.isDark(row + 1, col + 1) ) count += 1;
        if (count == 0 || count == 4) {
          lostPoint += 3;
        }
      }
    }

    // LEVEL3

    for (let row = 0; row < moduleCount; row += 1) {
      for (let col = 0; col < moduleCount - 6; col += 1) {
        if (qrcode.isDark(row, col)
            && !qrcode.isDark(row, col + 1)
            &&  qrcode.isDark(row, col + 2)
            &&  qrcode.isDark(row, col + 3)
            &&  qrcode.isDark(row, col + 4)
            && !qrcode.isDark(row, col + 5)
            &&  qrcode.isDark(row, col + 6) ) {
          lostPoint += 40;
        }
      }
    }

    for (let col = 0; col < moduleCount; col += 1) {
      for (let row = 0; row < moduleCount - 6; row += 1) {
        if (qrcode.isDark(row, col)
            && !qrcode.isDark(row + 1, col)
            &&  qrcode.isDark(row + 2, col)
            &&  qrcode.isDark(row + 3, col)
            &&  qrcode.isDark(row + 4, col)
            && !qrcode.isDark(row + 5, col)
            &&  qrcode.isDark(row + 6, col) ) {
          lostPoint += 40;
        }
      }
    }

    // LEVEL4

    let darkCount = 0;

    for (let col = 0; col < moduleCount; col += 1) {
      for (let row = 0; row < moduleCount; row += 1) {
        if (qrcode.isDark(row, col) ) {
          darkCount += 1;
        }
      }
    }

    const ratio = Math.abs(100 * darkCount / moduleCount / moduleCount - 50) / 5;
    lostPoint += ratio * 10;

    return lostPoint;
  };

  return _this;
}();

//---------------------------------------------------------------------
// QRMath
//---------------------------------------------------------------------

const QRMath = function() {

  const EXP_TABLE = new Array(256);
  const LOG_TABLE = new Array(256);

  // initialize tables
  for (let i = 0; i < 8; i += 1) {
    EXP_TABLE[i] = 1 << i;
  }
  for (let i = 8; i < 256; i += 1) {
    EXP_TABLE[i] = EXP_TABLE[i - 4]
      ^ EXP_TABLE[i - 5]
      ^ EXP_TABLE[i - 6]
      ^ EXP_TABLE[i - 8];
  }
  for (let i = 0; i < 255; i += 1) {
    LOG_TABLE[EXP_TABLE[i] ] = i;
  }

  const _this = {};

  _this.glog = function(n) {

    if (n < 1) {
      throw 'glog(' + n + ')';
    }

    return LOG_TABLE[n];
  };

  _this.gexp = function(n) {

    while (n < 0) {
      n += 255;
    }

    while (n >= 256) {
      n -= 255;
    }

    return EXP_TABLE[n];
  };

  return _this;
}();

//---------------------------------------------------------------------
// qrPolynomial
//---------------------------------------------------------------------

const qrPolynomial = function(num, shift) {

  if (typeof num.length == 'undefined') {
    throw num.length + '/' + shift;
  }

  const _num = function() {
    let offset = 0;
    while (offset < num.length && num[offset] == 0) {
      offset += 1;
    }
    const _num = new Array(num.length - offset + shift);
    for (let i = 0; i < num.length - offset; i += 1) {
      _num[i] = num[i + offset];
    }
    return _num;
  }();

  const _this = {};

  _this.getAt = function(index) {
    return _num[index];
  };

  _this.getLength = function() {
    return _num.length;
  };

  _this.multiply = function(e) {

    const num = new Array(_this.getLength() + e.getLength() - 1);

    for (let i = 0; i < _this.getLength(); i += 1) {
      for (let j = 0; j < e.getLength(); j += 1) {
        num[i + j] ^= QRMath.gexp(QRMath.glog(_this.getAt(i) ) + QRMath.glog(e.getAt(j) ) );
      }
    }

    return qrPolynomial(num, 0);
  };

  _this.mod = function(e) {

    if (_this.getLength() - e.getLength() < 0) {
      return _this;
    }

    const ratio = QRMath.glog(_this.getAt(0) ) - QRMath.glog(e.getAt(0) );

    const num = new Array(_this.getLength() );
    for (let i = 0; i < _this.getLength(); i += 1) {
      num[i] = _this.getAt(i);
    }

    for (let i = 0; i < e.getLength(); i += 1) {
      num[i] ^= QRMath.gexp(QRMath.glog(e.getAt(i) ) + ratio);
    }

    // recursive call
    return qrPolynomial(num, 0).mod(e);
  };

  return _this;
};

//---------------------------------------------------------------------
// QRRSBlock
//---------------------------------------------------------------------

const QRRSBlock = function() {

  const RS_BLOCK_TABLE = [

    // L
    // M
    // Q
    // H

    // 1
    [1, 26, 19],
    [1, 26, 16],
    [1, 26, 13],
    [1, 26, 9],

    // 2
    [1, 44, 34],
    [1, 44, 28],
    [1, 44, 22],
    [1, 44, 16],

    // 3
    [1, 70, 55],
    [1, 70, 44],
    [2, 35, 17],
    [2, 35, 13],

    // 4
    [1, 100, 80],
    [2, 50, 32],
    [2, 50, 24],
    [4, 25, 9],

    // 5
    [1, 134, 108],
    [2, 67, 43],
    [2, 33, 15, 2, 34, 16],
    [2, 33, 11, 2, 34, 12],

    // 6
    [2, 86, 68],
    [4, 43, 27],
    [4, 43, 19],
    [4, 43, 15],

    // 7
    [2, 98, 78],
    [4, 49, 31],
    [2, 32, 14, 4, 33, 15],
    [4, 39, 13, 1, 40, 14],

    // 8
    [2, 121, 97],
    [2, 60, 38, 2, 61, 39],
    [4, 40, 18, 2, 41, 19],
    [4, 40, 14, 2, 41, 15],

    // 9
    [2, 146, 116],
    [3, 58, 36, 2, 59, 37],
    [4, 36, 16, 4, 37, 17],
    [4, 36, 12, 4, 37, 13],

    // 10
    [2, 86, 68, 2, 87, 69],
    [4, 69, 43, 1, 70, 44],
    [6, 43, 19, 2, 44, 20],
    [6, 43, 15, 2, 44, 16],

    // 11
    [4, 101, 81],
    [1, 80, 50, 4, 81, 51],
    [4, 50, 22, 4, 51, 23],
    [3, 36, 12, 8, 37, 13],

    // 12
    [2, 116, 92, 2, 117, 93],
    [6, 58, 36, 2, 59, 37],
    [4, 46, 20, 6, 47, 21],
    [7, 42, 14, 4, 43, 15],

    // 13
    [4, 133, 107],
    [8, 59, 37, 1, 60, 38],
    [8, 44, 20, 4, 45, 21],
    [12, 33, 11, 4, 34, 12],

    // 14
    [3, 145, 115, 1, 146, 116],
    [4, 64, 40, 5, 65, 41],
    [11, 36, 16, 5, 37, 17],
    [11, 36, 12, 5, 37, 13],

    // 15
    [5, 109, 87, 1, 110, 88],
    [5, 65, 41, 5, 66, 42],
    [5, 54, 24, 7, 55, 25],
    [11, 36, 12, 7, 37, 13],

    // 16
    [5, 122, 98, 1, 123, 99],
    [7, 73, 45, 3, 74, 46],
    [15, 43, 19, 2, 44, 20],
    [3, 45, 15, 13, 46, 16],

    // 17
    [1, 135, 107, 5, 136, 108],
    [10, 74, 46, 1, 75, 47],
    [1, 50, 22, 15, 51, 23],
    [2, 42, 14, 17, 43, 15],

    // 18
    [5, 150, 120, 1, 151, 121],
    [9, 69, 43, 4, 70, 44],
    [17, 50, 22, 1, 51, 23],
    [2, 42, 14, 19, 43, 15],

    // 19
    [3, 141, 113, 4, 142, 114],
    [3, 70, 44, 11, 71, 45],
    [17, 47, 21, 4, 48, 22],
    [9, 39, 13, 16, 40, 14],

    // 20
    [3, 135, 107, 5, 136, 108],
    [3, 67, 41, 13, 68, 42],
    [15, 54, 24, 5, 55, 25],
    [15, 43, 15, 10, 44, 16],

    // 21
    [4, 144, 116, 4, 145, 117],
    [17, 68, 42],
    [17, 50, 22, 6, 51, 23],
    [19, 46, 16, 6, 47, 17],

    // 22
    [2, 139, 111, 7, 140, 112],
    [17, 74, 46],
    [7, 54, 24, 16, 55, 25],
    [34, 37, 13],

    // 23
    [4, 151, 121, 5, 152, 122],
    [4, 75, 47, 14, 76, 48],
    [11, 54, 24, 14, 55, 25],
    [16, 45, 15, 14, 46, 16],

    // 24
    [6, 147, 117, 4, 148, 118],
    [6, 73, 45, 14, 74, 46],
    [11, 54, 24, 16, 55, 25],
    [30, 46, 16, 2, 47, 17],

    // 25
    [8, 132, 106, 4, 133, 107],
    [8, 75, 47, 13, 76, 48],
    [7, 54, 24, 22, 55, 25],
    [22, 45, 15, 13, 46, 16],

    // 26
    [10, 142, 114, 2, 143, 115],
    [19, 74, 46, 4, 75, 47],
    [28, 50, 22, 6, 51, 23],
    [33, 46, 16, 4, 47, 17],

    // 27
    [8, 152, 122, 4, 153, 123],
    [22, 73, 45, 3, 74, 46],
    [8, 53, 23, 26, 54, 24],
    [12, 45, 15, 28, 46, 16],

    // 28
    [3, 147, 117, 10, 148, 118],
    [3, 73, 45, 23, 74, 46],
    [4, 54, 24, 31, 55, 25],
    [11, 45, 15, 31, 46, 16],

    // 29
    [7, 146, 116, 7, 147, 117],
    [21, 73, 45, 7, 74, 46],
    [1, 53, 23, 37, 54, 24],
    [19, 45, 15, 26, 46, 16],

    // 30
    [5, 145, 115, 10, 146, 116],
    [19, 75, 47, 10, 76, 48],
    [15, 54, 24, 25, 55, 25],
    [23, 45, 15, 25, 46, 16],

    // 31
    [13, 145, 115, 3, 146, 116],
    [2, 74, 46, 29, 75, 47],
    [42, 54, 24, 1, 55, 25],
    [23, 45, 15, 28, 46, 16],

    // 32
    [17, 145, 115],
    [10, 74, 46, 23, 75, 47],
    [10, 54, 24, 35, 55, 25],
    [19, 45, 15, 35, 46, 16],

    // 33
    [17, 145, 115, 1, 146, 116],
    [14, 74, 46, 21, 75, 47],
    [29, 54, 24, 19, 55, 25],
    [11, 45, 15, 46, 46, 16],

    // 34
    [13, 145, 115, 6, 146, 116],
    [14, 74, 46, 23, 75, 47],
    [44, 54, 24, 7, 55, 25],
    [59, 46, 16, 1, 47, 17],

    // 35
    [12, 151, 121, 7, 152, 122],
    [12, 75, 47, 26, 76, 48],
    [39, 54, 24, 14, 55, 25],
    [22, 45, 15, 41, 46, 16],

    // 36
    [6, 151, 121, 14, 152, 122],
    [6, 75, 47, 34, 76, 48],
    [46, 54, 24, 10, 55, 25],
    [2, 45, 15, 64, 46, 16],

    // 37
    [17, 152, 122, 4, 153, 123],
    [29, 74, 46, 14, 75, 47],
    [49, 54, 24, 10, 55, 25],
    [24, 45, 15, 46, 46, 16],

    // 38
    [4, 152, 122, 18, 153, 123],
    [13, 74, 46, 32, 75, 47],
    [48, 54, 24, 14, 55, 25],
    [42, 45, 15, 32, 46, 16],

    // 39
    [20, 147, 117, 4, 148, 118],
    [40, 75, 47, 7, 76, 48],
    [43, 54, 24, 22, 55, 25],
    [10, 45, 15, 67, 46, 16],

    // 40
    [19, 148, 118, 6, 149, 119],
    [18, 75, 47, 31, 76, 48],
    [34, 54, 24, 34, 55, 25],
    [20, 45, 15, 61, 46, 16]
  ];

  const qrRSBlock = function(totalCount, dataCount) {
    const _this = {};
    _this.totalCount = totalCount;
    _this.dataCount = dataCount;
    return _this;
  };

  const _this = {};

  const getRsBlockTable = function(typeNumber, errorCorrectionLevel) {

    switch(errorCorrectionLevel) {
    case QRErrorCorrectionLevel.L :
      return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 0];
    case QRErrorCorrectionLevel.M :
      return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 1];
    case QRErrorCorrectionLevel.Q :
      return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 2];
    case QRErrorCorrectionLevel.H :
      return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 3];
    default :
      return undefined;
    }
  };

  _this.getRSBlocks = function(typeNumber, errorCorrectionLevel) {

    const rsBlock = getRsBlockTable(typeNumber, errorCorrectionLevel);

    if (typeof rsBlock == 'undefined') {
      throw 'bad rs block @ typeNumber:' + typeNumber +
          '/errorCorrectionLevel:' + errorCorrectionLevel;
    }

    const length = rsBlock.length / 3;

    const list = [];

    for (let i = 0; i < length; i += 1) {

      const count = rsBlock[i * 3 + 0];
      const totalCount = rsBlock[i * 3 + 1];
      const dataCount = rsBlock[i * 3 + 2];

      for (let j = 0; j < count; j += 1) {
        list.push(qrRSBlock(totalCount, dataCount) );
      }
    }

    return list;
  };

  return _this;
}();

//---------------------------------------------------------------------
// qrBitBuffer
//---------------------------------------------------------------------

const qrBitBuffer = function() {

  const _buffer = [];
  let _length = 0;

  const _this = {};

  _this.getBuffer = function() {
    return _buffer;
  };

  _this.getAt = function(index) {
    const bufIndex = Math.floor(index / 8);
    return ( (_buffer[bufIndex] >>> (7 - index % 8) ) & 1) == 1;
  };

  _this.put = function(num, length) {
    for (let i = 0; i < length; i += 1) {
      _this.putBit( ( (num >>> (length - i - 1) ) & 1) == 1);
    }
  };

  _this.getLengthInBits = function() {
    return _length;
  };

  _this.putBit = function(bit) {

    const bufIndex = Math.floor(_length / 8);
    if (_buffer.length <= bufIndex) {
      _buffer.push(0);
    }

    if (bit) {
      _buffer[bufIndex] |= (0x80 >>> (_length % 8) );
    }

    _length += 1;
  };

  return _this;
};

//---------------------------------------------------------------------
// qrNumber
//---------------------------------------------------------------------

const qrNumber = function(data) {

  const _mode = QRMode.MODE_NUMBER;
  const _data = data;

  const _this = {};

  _this.getMode = function() {
    return _mode;
  };

  _this.getLength = function(buffer) {
    return _data.length;
  };

  _this.write = function(buffer) {

    const data = _data;

    let i = 0;

    while (i + 2 < data.length) {
      buffer.put(strToNum(data.substring(i, i + 3) ), 10);
      i += 3;
    }

    if (i < data.length) {
      if (data.length - i == 1) {
        buffer.put(strToNum(data.substring(i, i + 1) ), 4);
      } else if (data.length - i == 2) {
        buffer.put(strToNum(data.substring(i, i + 2) ), 7);
      }
    }
  };

  const strToNum = function(s) {
    let num = 0;
    for (let i = 0; i < s.length; i += 1) {
      num = num * 10 + chatToNum(s.charAt(i) );
    }
    return num;
  };

  const chatToNum = function(c) {
    if ('0' <= c && c <= '9') {
      return c.charCodeAt(0) - '0'.charCodeAt(0);
    }
    throw 'illegal char :' + c;
  };

  return _this;
};

//---------------------------------------------------------------------
// qrAlphaNum
//---------------------------------------------------------------------

const qrAlphaNum = function(data) {

  const _mode = QRMode.MODE_ALPHA_NUM;
  const _data = data;

  const _this = {};

  _this.getMode = function() {
    return _mode;
  };

  _this.getLength = function(buffer) {
    return _data.length;
  };

  _this.write = function(buffer) {

    const s = _data;

    let i = 0;

    while (i + 1 < s.length) {
      buffer.put(
        getCode(s.charAt(i) ) * 45 +
        getCode(s.charAt(i + 1) ), 11);
      i += 2;
    }

    if (i < s.length) {
      buffer.put(getCode(s.charAt(i) ), 6);
    }
  };

  const getCode = function(c) {

    if ('0' <= c && c <= '9') {
      return c.charCodeAt(0) - '0'.charCodeAt(0);
    } else if ('A' <= c && c <= 'Z') {
      return c.charCodeAt(0) - 'A'.charCodeAt(0) + 10;
    } else {
      switch (c) {
      case '\u0020' : return 36;
      case '$' : return 37;
      case '%' : return 38;
      case '*' : return 39;
      case '+' : return 40;
      case '-' : return 41;
      case '.' : return 42;
      case '/' : return 43;
      case ':' : return 44;
      default :
        throw 'illegal char :' + c;
      }
    }
  };

  return _this;
};

//---------------------------------------------------------------------
// qr8BitByte
//---------------------------------------------------------------------

const qr8BitByte = function(data) {

  const _mode = QRMode.MODE_8BIT_BYTE;
  const _data = data;
  const _bytes = qrcode.stringToBytes(data);

  const _this = {};

  _this.getMode = function() {
    return _mode;
  };

  _this.getLength = function(buffer) {
    return _bytes.length;
  };

  _this.write = function(buffer) {
    for (let i = 0; i < _bytes.length; i += 1) {
      buffer.put(_bytes[i], 8);
    }
  };

  return _this;
};

//---------------------------------------------------------------------
// qrKanji
//---------------------------------------------------------------------

const qrKanji = function(data) {

  const _mode = QRMode.MODE_KANJI;
  const _data = data;

  const stringToBytes = qrcode.stringToBytes;
  !function(c, code) {
    // self test for sjis support.
    const test = stringToBytes(c);
    if (test.length != 2 || ( (test[0] << 8) | test[1]) != code) {
      throw 'sjis not supported.';
    }
  }('\u53cb', 0x9746);

  const _bytes = stringToBytes(data);

  const _this = {};

  _this.getMode = function() {
    return _mode;
  };

  _this.getLength = function(buffer) {
    return ~~(_bytes.length / 2);
  };

  _this.write = function(buffer) {

    const data = _bytes;

    let i = 0;

    while (i + 1 < data.length) {

      let c = ( (0xff & data[i]) << 8) | (0xff & data[i + 1]);

      if (0x8140 <= c && c <= 0x9FFC) {
        c -= 0x8140;
      } else if (0xE040 <= c && c <= 0xEBBF) {
        c -= 0xC140;
      } else {
        throw 'illegal char at ' + (i + 1) + '/' + c;
      }

      c = ( (c >>> 8) & 0xff) * 0xC0 + (c & 0xff);

      buffer.put(c, 13);

      i += 2;
    }

    if (i < data.length) {
      throw 'illegal char at ' + (i + 1);
    }
  };

  return _this;
};

//=====================================================================
// GIF Support etc.
//

//---------------------------------------------------------------------
// byteArrayOutputStream
//---------------------------------------------------------------------

const byteArrayOutputStream = function() {

  const _bytes = [];

  const _this = {};

  _this.writeByte = function(b) {
    _bytes.push(b & 0xff);
  };

  _this.writeShort = function(i) {
    _this.writeByte(i);
    _this.writeByte(i >>> 8);
  };

  _this.writeBytes = function(b, off, len) {
    off = off || 0;
    len = len || b.length;
    for (let i = 0; i < len; i += 1) {
      _this.writeByte(b[i + off]);
    }
  };

  _this.writeString = function(s) {
    for (let i = 0; i < s.length; i += 1) {
      _this.writeByte(s.charCodeAt(i) );
    }
  };

  _this.toByteArray = function() {
    return _bytes;
  };

  _this.toString = function() {
    let s = '';
    s += '[';
    for (let i = 0; i < _bytes.length; i += 1) {
      if (i > 0) {
        s += ',';
      }
      s += _bytes[i];
    }
    s += ']';
    return s;
  };

  return _this;
};

//---------------------------------------------------------------------
// base64EncodeOutputStream
//---------------------------------------------------------------------

const base64EncodeOutputStream = function() {

  let _buffer = 0;
  let _buflen = 0;
  let _length = 0;
  let _base64 = '';

  const _this = {};

  const writeEncoded = function(b) {
    _base64 += String.fromCharCode(encode(b & 0x3f) );
  };

  const encode = function(n) {
    if (n < 0) {
      throw 'n:' + n;
    } else if (n < 26) {
      return 0x41 + n;
    } else if (n < 52) {
      return 0x61 + (n - 26);
    } else if (n < 62) {
      return 0x30 + (n - 52);
    } else if (n == 62) {
      return 0x2b;
    } else if (n == 63) {
      return 0x2f;
    } else {
      throw 'n:' + n;
    }
  };

  _this.writeByte = function(n) {

    _buffer = (_buffer << 8) | (n & 0xff);
    _buflen += 8;
    _length += 1;

    while (_buflen >= 6) {
      writeEncoded(_buffer >>> (_buflen - 6) );
      _buflen -= 6;
    }
  };

  _this.flush = function() {

    if (_buflen > 0) {
      writeEncoded(_buffer << (6 - _buflen) );
      _buffer = 0;
      _buflen = 0;
    }

    if (_length % 3 != 0) {
      // padding
      const padlen = 3 - _length % 3;
      for (let i = 0; i < padlen; i += 1) {
        _base64 += '=';
      }
    }
  };

  _this.toString = function() {
    return _base64;
  };

  return _this;
};

//---------------------------------------------------------------------
// base64DecodeInputStream
//---------------------------------------------------------------------

const base64DecodeInputStream = function(str) {

  const _str = str;
  let _pos = 0;
  let _buffer = 0;
  let _buflen = 0;

  const _this = {};

  _this.read = function() {

    while (_buflen < 8) {

      if (_pos >= _str.length) {
        if (_buflen == 0) {
          return -1;
        }
        throw 'unexpected end of file./' + _buflen;
      }

      const c = _str.charAt(_pos);
      _pos += 1;

      if (c == '=') {
        _buflen = 0;
        return -1;
      } else if (c.match(/^\s$/) ) {
        // ignore if whitespace.
        continue;
      }

      _buffer = (_buffer << 6) | decode(c.charCodeAt(0) );
      _buflen += 6;
    }

    const n = (_buffer >>> (_buflen - 8) ) & 0xff;
    _buflen -= 8;
    return n;
  };

  const decode = function(c) {
    if (0x41 <= c && c <= 0x5a) {
      return c - 0x41;
    } else if (0x61 <= c && c <= 0x7a) {
      return c - 0x61 + 26;
    } else if (0x30 <= c && c <= 0x39) {
      return c - 0x30 + 52;
    } else if (c == 0x2b) {
      return 62;
    } else if (c == 0x2f) {
      return 63;
    } else {
      throw 'c:' + c;
    }
  };

  return _this;
};

//---------------------------------------------------------------------
// gifImage (B/W)
//---------------------------------------------------------------------

const gifImage = function(width, height) {

  const _width = width;
  const _height = height;
  const _data = new Array(width * height);

  const _this = {};

  _this.setPixel = function(x, y, pixel) {
    _data[y * _width + x] = pixel;
  };

  _this.write = function(out) {

    //---------------------------------
    // GIF Signature

    out.writeString('GIF87a');

    //---------------------------------
    // Screen Descriptor

    out.writeShort(_width);
    out.writeShort(_height);

    out.writeByte(0x80); // 2bit
    out.writeByte(0);
    out.writeByte(0);

    //---------------------------------
    // Global Color Map

    // black
    out.writeByte(0x00);
    out.writeByte(0x00);
    out.writeByte(0x00);

    // white
    out.writeByte(0xff);
    out.writeByte(0xff);
    out.writeByte(0xff);

    //---------------------------------
    // Image Descriptor

    out.writeString(',');
    out.writeShort(0);
    out.writeShort(0);
    out.writeShort(_width);
    out.writeShort(_height);
    out.writeByte(0);

    //---------------------------------
    // Local Color Map

    //---------------------------------
    // Raster Data

    const lzwMinCodeSize = 2;
    const raster = getLZWRaster(lzwMinCodeSize);

    out.writeByte(lzwMinCodeSize);

    let offset = 0;

    while (raster.length - offset > 255) {
      out.writeByte(255);
      out.writeBytes(raster, offset, 255);
      offset += 255;
    }

    out.writeByte(raster.length - offset);
    out.writeBytes(raster, offset, raster.length - offset);
    out.writeByte(0x00);

    //---------------------------------
    // GIF Terminator
    out.writeString(';');
  };

  const bitOutputStream = function(out) {

    const _out = out;
    let _bitLength = 0;
    let _bitBuffer = 0;

    const _this = {};

    _this.write = function(data, length) {

      if ( (data >>> length) != 0) {
        throw 'length over';
      }

      while (_bitLength + length >= 8) {
        _out.writeByte(0xff & ( (data << _bitLength) | _bitBuffer) );
        length -= (8 - _bitLength);
        data >>>= (8 - _bitLength);
        _bitBuffer = 0;
        _bitLength = 0;
      }

      _bitBuffer = (data << _bitLength) | _bitBuffer;
      _bitLength = _bitLength + length;
    };

    _this.flush = function() {
      if (_bitLength > 0) {
        _out.writeByte(_bitBuffer);
      }
    };

    return _this;
  };

  const getLZWRaster = function(lzwMinCodeSize) {

    const clearCode = 1 << lzwMinCodeSize;
    const endCode = (1 << lzwMinCodeSize) + 1;
    let bitLength = lzwMinCodeSize + 1;

    // Setup LZWTable
    const table = lzwTable();

    for (let i = 0; i < clearCode; i += 1) {
      table.add(String.fromCharCode(i) );
    }
    table.add(String.fromCharCode(clearCode) );
    table.add(String.fromCharCode(endCode) );

    const byteOut = byteArrayOutputStream();
    const bitOut = bitOutputStream(byteOut);

    // clear code
    bitOut.write(clearCode, bitLength);

    let dataIndex = 0;

    let s = String.fromCharCode(_data[dataIndex]);
    dataIndex += 1;

    while (dataIndex < _data.length) {

      const c = String.fromCharCode(_data[dataIndex]);
      dataIndex += 1;

      if (table.contains(s + c) ) {

        s = s + c;

      } else {

        bitOut.write(table.indexOf(s), bitLength);

        if (table.size() < 0xfff) {

          if (table.size() == (1 << bitLength) ) {
            bitLength += 1;
          }

          table.add(s + c);
        }

        s = c;
      }
    }

    bitOut.write(table.indexOf(s), bitLength);

    // end code
    bitOut.write(endCode, bitLength);

    bitOut.flush();

    return byteOut.toByteArray();
  };

  const lzwTable = function() {

    const _map = {};
    let _size = 0;

    const _this = {};

    _this.add = function(key) {
      if (_this.contains(key) ) {
        throw 'dup key:' + key;
      }
      _map[key] = _size;
      _size += 1;
    };

    _this.size = function() {
      return _size;
    };

    _this.indexOf = function(key) {
      return _map[key];
    };

    _this.contains = function(key) {
      return typeof _map[key] != 'undefined';
    };

    return _this;
  };

  return _this;
};

const createDataURL = function(width, height, getPixel) {
  const gif = gifImage(width, height);
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      gif.setPixel(x, y, getPixel(x, y) );
    }
  }

  const b = byteArrayOutputStream();
  gif.write(b);

  const base64 = base64EncodeOutputStream();
  const bytes = b.toByteArray();
  for (let i = 0; i < bytes.length; i += 1) {
    base64.writeByte(bytes[i]);
  }
  base64.flush();

  return 'data:image/gif;base64,' + base64;
};


return qrcode
})()

const utf=new TextEncoder()
const un64=s=>Uint8Array.from(atob(s),x=>x.charCodeAt(0))
const as64=a=>btoa(String.fromCharCode(...new Uint8Array(a)))
const rand=n=>crypto.getRandomValues(new Uint8Array(n))
async function digest(s){return as64(await crypto.subtle.digest('SHA-256',utf.encode(s))).replaceAll('/','_')}
async function seal(env,id,value,open=false){
 const key=await crypto.subtle.importKey('raw',un64(env.FOLIO_TOTP_KEY),'AES-GCM',false,['encrypt','decrypt'])
 const iv=open?un64(value.iv):rand(12),params={name:'AES-GCM',iv,additionalData:utf.encode(id)}
 if(open)return new TextDecoder().decode(await crypto.subtle.decrypt(params,key,un64(value.data)))
 return {iv:as64(iv),data:as64(await crypto.subtle.encrypt(params,key,utf.encode(value)))}
}
async function gate(req,env,u,action){
 if(!u)return send({error:'login'},401)
 const db=env.BUCKET,id='factor/'+await digest(u),obj=await db.get(id),doc=obj?await obj.json():{}
 const now=Date.now(),ticket=req.headers.get('x-folio-ticket')||'',hash=await digest(ticket)
 const valid=!!ticket&&doc.sessions?.some(s=>s.until>now&&s.id===hash)
 const locked=!!doc.enabled&&!valid
 if(!action)return locked?send({error:'locked'},428):{enabled:!!doc.enabled}
 if(req.method!=='POST'||req.headers.get('x-folio')!=='1'||req.headers.get('origin')&&req.headers.get('origin')!==new URL(req.url).origin)return send({},403)
 const {op,code,proof}=await req.json()
 const save=async (next,out,status=200)=>await db.put(id,JSON.stringify(next),{onlyIf:obj?{etagMatches:obj.etag}:{etagDoesNotMatch:'*'}})?send(out,status):send({error:'retry'},409)
 // Every attempt is a write to the storage, and the free plan has few of them.
 if(op!=='lock'&&await env.CHATS?.hit('factor:'+u,86400)>40)return send({error:'wait'},429)
 if(op==='lock'&&valid){doc.sessions=doc.sessions.filter(s=>s.id!==hash);return save(doc,{})}
 if((doc.block||0)>now)return send({error:'wait'},429)
 if(op==='begin'&&!doc.enabled){
  if(!env.FOLIO_TOTP_KEY)return send({error:'config'},503)
  const secret=new OTP.Secret({size:20}),proof=crypto.randomUUID(),recovery=crypto.randomUUID().replaceAll('-','').toUpperCase()
  const otp=new OTP.TOTP({issuer:'Folio Campus',label:'Folio '+id.slice(7,13),secret})
  const qr=makeQR(0,'M');qr.addData(otp.toString());qr.make()
  return save({secret:await seal(env,id,secret.base32),until:now+600000,proof:await digest(proof),backup:await digest(recovery)},{secret:secret.base32,qr:qr.createSvgTag(4,12),proof,recovery})
 }
 if(op==='confirm'){
  if(doc.enabled||!doc.until||doc.until<now||doc.proof!==await digest(String(proof)))return send({error:'expired'},409)
 }else if(!doc.enabled||!['unlock','disable'].includes(op)||op==='disable'&&!valid)return send({error:'invalid'},403)
 const clean=String(code||'').replace(/[\s-]/g,'').toUpperCase()
 const backup=!!doc.enabled&&clean.length===32&&await digest(clean)===doc.backup
 const otp=new OTP.TOTP({secret:OTP.Secret.fromBase32(await seal(env,id,doc.secret,true))})
 const delta=/^\d{6}$/.test(clean)?otp.validate({token:clean,timestamp:now,window:1}):null
 const step=Math.floor(now/30000)+(delta||0)
 if(!backup&&(delta===null||step<=(doc.last||0))){
  doc.fail=(doc.fail||0)+1
  if(doc.fail>=5){doc.block=now+300000;doc.fail=0}
  return save(doc,{error:doc.block>now?'wait':delta===null?'invalid':'used'},doc.block>now?429:403)
 }
 if(op==='disable')return save({},{disabled:true})
 const key=as64(rand(32)),sessions=(doc.sessions||[]).filter(s=>s.until>now).slice(-5)
 sessions.push({id:await digest(key),until:now+8*3600000})
 return save({enabled:true,secret:doc.secret,backup:backup?null:doc.backup,last:backup?doc.last:step,sessions},{ticket:key,recovered:backup})
}
const handles={instagram:/^[a-z0-9._]{1,30}$/i,tiktok:/^[a-z0-9._]{1,24}$/i,facebook:/^[a-z0-9.]{1,60}$/i,snapchat:/^[a-z][a-z0-9._-]{2,14}$/i}
function socialLinks(values){
 const links={}
 for(const [key,re] of Object.entries(handles)){
  const value=String(values?.[key]||'').trim().replace(/^@/,'')
  if(!value)continue
  if(!re.test(value)||/^\.+$/.test(value))return null
  links[key]=value
 }
 return links
}
function jpeg(s){
 if(typeof s!=='string'||s.length>410000||!s.startsWith('data:image/jpeg;base64,'))return null
 try{
 const bytes=un64(s.slice(23))
 if(bytes.length>100&&bytes[0]===255&&bytes[1]===216&&bytes[2]===255&&bytes.at(-2)===255&&bytes.at(-1)===217)return bytes
 }catch{}
 return null
}
async function media(b,id,u){
 if(!/^[a-f0-9-]{36}$/.test(id))return send({},404)
 // Only members, and only pictures somebody shows now: guessing names must not use up the reads.
 if(u){
  const db=await b.get('pilot-v1.json').then(f=>f?.json())
  if(!db?.profiles?.[u]||db.banned?.[u]||!Object.values(db.profiles).some(p=>p.photo===id||p.cover===id)&&!db.stories?.some(s=>s.photo===id))return send({},404)
 }
 const file=await b.get('photos/'+id)
 if(!file||Number(file.customMetadata?.until||Infinity)<=Date.now())return send({},404)
 // The name is random and the picture never changes, so the browser keeps it for a week, a story only until it ends.
 const age=Math.floor(Math.min(604800,((Number(file.customMetadata?.until)||Infinity)-Date.now())/1000))
 return new Response(file.body,{headers:{'content-type':'image/jpeg','cache-control':'private,max-age='+age+',immutable','x-content-type-options':'nosniff'}})
}

const send=(d,s=200)=>Response.json(d,{status:s,headers:{"cache-control":"private,no-store"}})
const cut=(v,n)=>typeof v==="string"?v.trim().slice(0,n):""
const faculties={"PedF": "Pedagogická fakulta", "FF": "Filozofická fakulta", "FSV": "Fakulta sociálních věd", "PF": "Právnická fakulta", "MFF": "Matematicko-fyzikální fakulta", "PřF": "Přírodovědecká fakulta", "FHS": "Fakulta humanitních studií", "FTVS": "Fakulta tělesné výchovy a sportu", "1LF": "1. lékařská fakulta", "2LF": "2. lékařská fakulta", "3LF": "3. lékařská fakulta", "LFP": "Lékařská fakulta v Plzni", "LFHK": "Lékařská fakulta v Hradci Králové", "FaF": "Farmaceutická fakulta v Hradci Králové", "KTF": "Katolická teologická fakulta", "ETF": "Evangelická teologická fakulta", "HTF": "Husitská teologická fakulta"}
const cats=["study","events","market","life"]
// Word filter for everything people publish. It runs here, so texts are never sent to another service.
// It stops slurs, threats and sexual spam. Ordinary swearing and study topics such as medicine pass.
// Words are compared whole, without accents: "fagot" (bassoon), "Žid", "Niger" or "жидкий" must stay allowed.
const BANNED_WORDS=new RegExp('^(?:'+[
 'nigg(?:er|a|uh)[sz]?','faggots?','trann(?:y|ies)','wetbacks?','cunts?','whores?','kys',
 'negr(?:i|u|um)?','buzerant\\p{L}*','buzn(?:a|y|o|u|ou|am|ach|ami)','teplous\\p{L}*','cigos(?:i|e|u|um|ovi)?',
 'czarnuch\\p{L}*','ciapat(?:y|ych|e|ego)','neger[sn]?','kanaken?','schwuchteln?','fotzen?','hurens(?:ohn|ohne)','maricon(?:es)?','sudacas?','encules?','bougnoule?s?',
 'п[иі]д[оа]р\\p{L}*','п[иі]др\\p{L}{0,3}','педик(?:а|и|у|ов|ом|ам|ів)?','ниггер\\p{L}*','нігер(?:и|ів)','жид(?:а|ы|и|у|ов|ів|ам|ами|овк\\p{L}*|овск\\p{L}*)?','хач(?:и|еи)','чурк(?:а|и|у|ои|ам|ами)','хохл(?:ы|ов|ам|ами)','кацап(?:а|ы|и|ов|ів|ам|ами)?','черножоп\\p{L}*','узкоглаз\\p{L}*','шлюх\\p{L}*',
 'pornhub','xvideos','xnxx','xhamster','chaturbate','onlyfans','childporn'
].join('|')+')$','u')
const BANNED_PHRASES=new RegExp(' (?:'+[
 'kill your ?self','i(?: will| ll) kill you','gas the jews','heil hitler','sieg heil','child porn\\p{L}*','send (?:me )?nudes',
 'zabij se','zabiju te','zabijem ta','zabi sa','zabij sie','zabije cie','detsk\\p{L}* porn\\p{L}*','sex za penize','erotick\\p{L}* masaz\\p{L}*',
 'bring dich um','ich bringe? dich um','ich tote dich','tue toi','je vais te tuer','te voy a matar',
 'убеи себя','убеитесь','я тебя убью','убью тебя','вбии себе','я тебе вб ю','зиг хаиль','смерть (?:жидам|хохлам|москалям|кацапам)','детск\\p{L}* порн\\p{L}*','дитяч\\p{L}* порн\\p{L}*','интим услуг\\p{L}*','скинь нюдсы'
].join('|')+') ','u')
// Antonio Negri and Хохлов are surnames. Written with a small letter, or as "Negři", they are not.
const SURNAMES=/(?<![\p{L}\p{N}])(?:Negri|Хохлов)(?![\p{L}\p{N}\p{M}])/gu
const BANNED_ZH=/支那|黑鬼|操你妈|约炮|去死吧/
const LEET={0:'o',1:'i',3:'e',4:'a',5:'s','@':'a','$':'s','!':'i'}
const CYRILLIC={a:'а',b:'в',c:'с',e:'е',h:'н',i:'і',k:'к',m:'м',o:'о',p:'р',t:'т',x:'х',y:'у'}
const LATIN=Object.fromEntries(Object.entries(CYRILLIC).map(([a,b])=>[b,a]))
function banned(...texts){
 return texts.some(text=>{
  if(!text)return false
  if(BANNED_ZH.test(text))return true
  const plain=text.replace(SURNAMES,' ').normalize('NFKD').replace(/[\p{M}\u00ad\u200b-\u200f\u2060\ufeff]/gu,'').toLowerCase()
   .replace(/(?<=\p{L})[@$!](?=\p{L})/gu,c=>LEET[c])
   // "b a d" and "b.a.d" become one word.
   .replace(/(?<![\p{L}\p{N}])\p{L}(?:[\s.*_-]\p{L}){3,}(?![\p{L}\p{N}])/gu,s=>s.replace(/[^\p{L}]/gu,''))
  return [2,1].some(keep=>{
   const words=(plain.match(/[\p{L}\p{N}]+/gu)||[]).map(w=>(/\p{L}/u.test(w)?w.replace(/[01345]/g,c=>LEET[c]):w).replace(/(\p{L})\1{2,}/gu,(_,c)=>c.repeat(keep)))
   // Look-alike letters from the other alphabet do not help either.
   const spelled=w=>/[a-z]/.test(w)&&/[а-яіїєґ]/.test(w)?[w.replace(/[a-z]/g,c=>CYRILLIC[c]||c),w.replace(/[а-яі]/g,c=>LATIN[c]||c)]:[w]
   return words.some(w=>spelled(w).some(v=>BANNED_WORDS.test(v)))||BANNED_PHRASES.test(' '+words.join(' ')+' ')
  })
 })
}
// Blocking works both ways, but the admin still sees everyone. Anonymous posts are not affected:
// a post that disappears after blocking would reveal its author.
function barredFor(db,u){
 const barred=new Set([...db.blocks?.[u]||[],...Object.keys(db.banned||{})])
 if(process.env.FOLIO_ADMIN_ID===u)return barred
 for(const [id,list] of Object.entries(db.blocks||{}))if(list.includes(u))barred.add(id)
 return barred
}
// Usernames: small Latin letters, digits and "_". The name before the last change stays taken, so nobody can pose as its owner.
const nickRule=/^(?=.*[a-z])[a-z0-9_]{3,20}$/
const OWN_NICKS='admin administrator moderator mod folio foliocampus campus cuni univerzita karlova support podpora help system official'.split(' ')
const ROMAN={а:'a',б:'b',в:'v',г:'g',ґ:'g',д:'d',е:'e',ё:'e',є:'ie',ж:'zh',з:'z',и:'i',і:'i',ї:'i',й:'i',к:'k',л:'l',м:'m',н:'n',о:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ф:'f',х:'kh',ц:'ts',ч:'ch',ш:'sh',щ:'shch',ъ:'',ы:'y',ь:'',э:'e',ю:'iu',я:'ia',ł:'l',đ:'d',ø:'o',ß:'ss',æ:'ae'}
const badNick=n=>OWN_NICKS.includes(n.replace(/[_\d]/g,''))||banned(n,n.replace(/_/g,' '))
const nickTaken=(db,u,n)=>Object.entries(db.profiles).some(([id,p])=>id!==u&&(p.nick===n||p.was===n))
function freeNick(db,u,name){
 let base=Array.from(name.toLowerCase(),c=>ROMAN[c]??c).join('').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'_').replace(/^_|_$/g,'').slice(0,20).replace(/_$/,'')
 if(!nickRule.test(base)||badNick(base))base='student'
 for(let n=base;;n=base.slice(0,15)+'_'+(1000+rand(2).reduce((x,y)=>x*256+y)%9000))if(!nickTaken(db,u,n)&&(n!=='student'))return n
}
// Friends stand on both lists of db.friends. db.asks[u] holds the people who wait for the answer of u.
function part(db,a,b){
 for(const map of [db.friends,db.asks])for(const [who,id] of [[a,b],[b,a]])if(map?.[who]){
  map[who]=map[who].filter(x=>x!==id)
  if(!map[who].length)delete map[who]
 }
}
async function byRef(db,ref){for(const id of Object.keys(db.profiles))if(await publicRef(id)===ref)return id}
// The moderator hides everything a banned person wrote, also what they posted anonymously. Lifting the ban brings it back.
const shown=(db,barred,p)=>!db.banned?.[p.uid]&&(p.hidden||!barred.has(p.uid))
const inviteCode=v=>cut(v,40).toUpperCase().replace(/[^A-Z0-9]/g,'')
// No letters and digits that look alike.
const newCode=()=>Array.from(rand(8),n=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[n%32]).join('')
// With the server's key inside, nobody can work out whose profile this is from a Google or university number.
const publicRef=async id=>(await digest('public-profile:'+(process.env.FOLIO_SESSION_KEY||'')+id)).slice(0,24)
async function view(db,u,enabled,look){
 // While the pilot is closed, people without an invitation see only the form for their profile.
 const closed=!!db.invite&&!db.profiles[u]&&!(process.env.FOLIO_ADMIN_ID===u)
 if(closed)db={...db,posts:[],activities:[],stories:[],partners:[],banner:null}
 const authors=[],index=new Map()
 function author(id){
  if(!index.has(id)){
   const x=db.profiles[id]||{}
   index.set(id,authors.length)
   authors.push({name:db.names[id]||'',home:x.home,bio:x.bio||'',social:x.social||{},photo:x.photo||'',cover:x.cover||'',theme:x.theme||'',nick:x.nick||'',mine:u===id})
  }
  return index.get(id)
 }
 author(u)
 const admin=process.env.FOLIO_ADMIN_ID===u,barred=barredFor(db,u)
 const reports=(x,mine)=>({flagged:!mine&&!!x.flags?.includes(u),reports:admin?(x.flags||[]).length:0})
 const groups=new Set((db.activities||[]).filter(g=>g.kind==='group'&&g.members.includes(u)).map(g=>g.id))
 const result={enabled,closed,authors,activities:(db.activities||[]).filter(x=>!unseen(db,barred,x)&&(!x.groupId||admin||groups.has(x.groupId))).map(({id,uid,fac,title,place,details,kind,limit,start,members,flags,groupId,duration,course,semester,language,updated})=>({...reports({flags},uid===u),
  id,fac,title,place,details,kind,limit,start,groupId,duration,course,semester,language,updated,host:kind==='exam'?null:author(uid),mine:uid===u,joined:members.includes(u),count:members.length,people:members.includes(u)||admin&&kind!=='exam'?members.filter(id=>!barred.has(id)).map(author):[]
 })),stories:db.stories.filter(i=>i.until>Date.now()&&!barred.has(i.uid)).map(i=>({...reports(i,i.uid===u),id:i.id,at:i.at,until:i.until,photo:i.photo,text:i.text,who:author(i.uid),mine:i.uid===u})),partners:(db.partners||[]).filter(x=>x.until>Date.now()&&!barred.has(x.uid)).map(x=>({...reports(x,x.uid===u),id:x.id,code:x.code,term:x.term,topic:x.topic,language:x.language,format:x.format,at:x.at,until:x.until,who:author(x.uid),mine:x.uid===u})),moves:closed?[]:movesFor(db,u,barred).map(({id,at,title,start,place,gone})=>({id,at,title,start,place,gone})),profile:db.profiles[u]||null,admin,name:db.names[u]||"",banner:db.banner,posts:db.posts.filter(p=>shown(db,barred,p)).map(p=>({hidden:!!p.hidden,who:p.hidden?null:author(p.uid),score:p.likes.length-(p.down||[]).length,down:(p.down||[]).includes(u),
 poll:p.poll?.map(o=>({label:o.label,count:o.ids.length,mine:o.ids.includes(u)})),fac:p.fac||'PedF',id:p.id,cat:p.cat,at:p.at,text:p.text,by:p.hidden?'':db.names[p.uid],mine:p.uid===u,likes:p.likes.length,liked:p.likes.includes(u),saved:p.saves.includes(u),reports:admin?p.flags.length:0,flagged:p.flags.includes(u),eventId:p.eventId,cancelled:p.cancelled,edited:p.edited,multiple:p.multiple,comments:p.comments.filter(c=>p.hidden&&p.uid===c.uid||!barred.has(c.uid)).map(c=>({...reports(c,c.uid===u),id:c.id,at:c.at,unread:p.uid===u&&c.uid!==u&&!!c.at&&!c.read,who:p.hidden&&p.uid===c.uid?null:author(c.uid),by:p.hidden&&p.uid===c.uid?'':db.names[c.uid],text:c.text,mine:c.uid===u}))}))}
 // Nobody else sees whose friend a person is.
 const people=list=>closed?[]:(list||[]).filter(id=>db.profiles[id]&&!barred.has(id)).map(author)
 result.friends=people(db.friends?.[u]);result.asks=people(db.asks?.[u])
 result.asked=people(Object.keys(db.asks||{}).filter(id=>db.asks[id].includes(u)))
 if(admin)result.history=(db.history||[]).map(r=>({key:r.key,id:r.id,kind:r.kind,at:r.at,text:r.text,who:r.hidden?null:author(r.uid),count:r.flags.length}))
 if(admin)result.notes=(db.notes||[]).map(n=>({id:n.id,at:n.at,text:n.text,about:n.about,who:author(n.uid)}))
 if(look)result.met={who:author(look.id),near:look.near}
 await Promise.all([...index].map(async ([uid,i])=>{authors[i].ref=await publicRef(uid)}))
 if(admin){
  result.invite=db.invite||''
  // A name is missing if the ban came from an anonymous post. Then there must be no way to look it up.
  result.banned=Object.values(db.banned||{}).map(({key,name})=>({key,name:name||''}))
 }
 result.blocked=await Promise.all((db.blocks?.[u]||[]).map(async id=>({ref:await publicRef(id),name:db.names[id]||''})))
 return result
}
// An exam belongs to nobody: whoever adds the same course on the same day joins the exam that is already there.
const sameText=s=>String(s||'').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'')
const pragueDate=at=>new Date(at).toLocaleDateString('sv-SE',{timeZone:'Europe/Prague'})
const sameExam=(a,b)=>pragueDate(a.start)===pragueDate(b.start)&&(sameText(a.course)&&sameText(b.course)?sameText(a.course)===sameText(b.course):a.fac===b.fac&&sameText(a.title)===sameText(b.title))
// So a block between two people does not hide it, and it stays when the person who added it is gone.
const unseen=(db,barred,x)=>x.kind==='exam'?!!db.banned?.[x.uid]:barred.has(x.uid)
function passExams(db,u,except){
 for(const x of db.activities)if(x.kind==='exam'&&x.uid===u&&x.id!==except)x.uid=x.members.find(id=>id!==u)||u
}
// Posts leave the feed after 60 days, or 180 days if anyone bookmarked them.
const DAY=86400000,POSTS={life:60,savedLife:180,total:300,author:60,daily:10,bytes:3000000}
// What people write to the moderator about the app.
const NOTES={life:90,total:200,own:20}
// Requests for a study partner. Everyone in Folio sees them until their last day, then they are deleted.
const PARTNERS={own:10,total:400,days:[3,7,14,30],formats:['online','live','any'],languages:['cs','en','ru','uk','sk','de','es','fr','pl','zh']}
const termRule=/^20\d\d-[12]$/
// The code of a course in SIS, always written the same way. Courses without one have "own-…" in the credits.
const courseCode=v=>{
 const code=typeof v==='string'&&v.length<=60?v.normalize('NFC').replace(/\s/g,'').toUpperCase():''
 return /^[\p{L}\p{N}_#-]{2,40}$/u.test(code)&&!code.startsWith('OWN-')?code:''
}
const outdated=(p,now)=>now-p.at>(p.saves.length?POSTS.savedLife:POSTS.life)*DAY
const byteSize=s=>utf.encode(s).length
// Preserve the reported version when the author replaces it. Only the moderator
// sees the text, never an identity from a hidden post.
function keepReport(db,item,kind){
 if(!item.flags?.length)return
 const content=kind==='event'?[item.title,item.place,item.details,item.course,item.semester,item.language,item.start&&new Date(item.start).toISOString()].filter(Boolean):kind==='partner'?[item.topic,item.code]:[item.text,...(item.poll||[]).map(o=>o.label)]
 const row={key:crypto.randomUUID(),id:item.id,kind,uid:item.uid,hidden:!!item.hidden||item.kind==='exam',at:item.flagAt||Date.now(),flags:item.flags,text:content.join('\n')}
 db.history=[row,...db.history||[]].slice(0,100)
 item.flags=[];delete item.flagAt
}
// Free space by dropping the oldest post, unsaved ones first. Never touch the last 24 hours.
function dropOldest(db,now,keep){
 const old=db.posts.filter(p=>p.id!==keep&&!(now-p.at<DAY)).sort((a,b)=>!!a.saves.length-!!b.saves.length||(a.at||0)-(b.at||0))[0]
 if(old)db.posts=db.posts.filter(p=>p!==old)
 return !!old
}
async function eraseAccount(b,u,chats){
 let stored,removed
 for(let i=0;i<5&&!stored;i++){
  const obj=await b.get('pilot-v1.json')
  if(!obj)break
  if(obj.stale)throw Error('Feed unavailable')
  const db=await obj.json(),mine=db.profiles?.[u]||{},without=list=>(list||[]).filter(id=>id!==u)
  removed=[mine.photo,mine.cover,...(db.stories||[]).filter(s=>s.uid===u).map(s=>s.photo)].filter(Boolean)
  if(db.profiles)delete db.profiles[u]
  if(db.blocks){
   delete db.blocks[u]
   for(const [id,list] of Object.entries(db.blocks))db.blocks[id]=without(list)
  }
  for(const id of [...db.friends?.[u]||[],...db.asks?.[u]||[],...Object.keys(db.asks||{})])part(db,u,id)
  delete db.names[u]
  // A ban outlives the account, but without the name.
  if(db.banned?.[u])delete db.banned[u].name
  db.stories=(db.stories||[]).filter(s=>s.uid!==u)
  if(db.partners)db.partners=db.partners.filter(x=>x.uid!==u)
  if(db.notes)db.notes=db.notes.filter(n=>n.uid!==u)
  if(db.history)db.history=db.history.filter(r=>r.uid!==u).map(r=>({...r,flags:without(r.flags)})).filter(r=>r.flags.length)
  db.activities??=[]
  passExams(db,u)
  db.activities=db.activities.filter(x=>x.uid!==u)
  for(const x of db.activities)x.members=without(x.members)
  db.activities=db.activities.filter(x=>x.kind!=='exam'||x.members.length)
  for(const x of [...db.stories,...db.activities,...db.partners||[],...db.posts.flatMap(p=>p.comments)])if(x.flags)x.flags=without(x.flags)
  if(db.moves)db.moves=db.moves.filter(x=>x.uid!==u).map(x=>({...x,members:without(x.members)})).filter(x=>x.members.length)
  db.posts=db.posts.filter(p=>p.uid!==u)
  for(const p of db.posts){
   for(const key of ['likes','down','saves','flags'])if(p[key])p[key]=without(p[key])
   for(const option of p.poll||[])option.ids=without(option.ids)
   p.comments=p.comments.filter(c=>c.uid!==u)
  }
  stored=await b.put('pilot-v1.json',JSON.stringify(db),{onlyIf:{etagMatches:obj.etag},backup:true})
  if(!stored&&i===4)throw Error('Feed is busy')
 }
 if(chats)await eraseChats(chats,u)
 const id=await digest(u)
 await b.delete([...(removed||[]).map(k=>'photos/'+k),'libraries/'+id+'.json','libraries/lessons-'+id+'.json','libraries/credits-'+id+'.json','libraries/exams-'+id+'.json','libraries/semester-'+id+'.json','libraries/courses-'+id+'.json','libraries/tasks-'+id+'.json','libraries/alerts-'+id+'.json','factor/'+id])
}
async function accountApi(req,env,u){
 if(req.method!=='POST')return send({},405)
 if(req.headers.get('x-folio')!=='1'||!req.headers.get('content-type')?.startsWith('application/json')||req.headers.get('origin')&&req.headers.get('origin')!==new URL(req.url).origin)return send({},403)
 const {confirm}=await req.json().catch(()=>({}))
 if(confirm!==true)return send({},400)
 return env.deleteAccount(()=>eraseAccount(env.BUCKET,u,env.CHATS))
}
async function keysApi(req,env){
 if(req.method!=='POST')return send({},405)
 if(req.headers.get('x-folio')!=='1'||!req.headers.get('content-type')?.startsWith('application/json')||req.headers.get('origin')&&req.headers.get('origin')!==new URL(req.url).origin)return send({},403)
 const raw=await req.text()
 if(raw.length>65536)return send({},413)
 let a
 try{a=JSON.parse(raw)}catch{}
 return a?.op?env.keys(a):send({},400)
}
async function feed(req,b,u,enabled,chats,tell,bells){
 if(!u)return send({error:'login'},401)
 const write=req.method==="POST"
 if(!write&&req.method!=="GET")return send({},405)
 if(write&&(req.headers.get("x-folio")!=="1"||!req.headers.get("content-type")?.startsWith("application/json")||req.headers.get("origin")&&req.headers.get("origin")!==new URL(req.url).origin))return send({},403)
 let a={}
 if(write){let raw=await req.text();if(raw.length>430000)return send({},413);try{a=JSON.parse(raw)||{}}catch{return send({},400)}}
 // Every change saves the whole board again, so a script must not send them without end.
 if(write&&await chats?.hit('write:'+u,86400)>800)return send({error:'wait'},429)
 // Many guests may follow the same invitation at once. Stagger retries so they
 // do not all read and compete for the same version again.
 for(let i=0;i<14;i++){
  if(i)await new Promise(r=>setTimeout(r,Math.random()*Math.min(40*i,400)))
  const obj=await b.get('pilot-v1.json')
  if(write&&obj?.stale)return send({error:'service'},503)
  let db=obj?await obj.json():{owner:null,names:{},posts:[],banner:null}
  db.profiles??={}
  db.stories??=[]
  if(db.banned?.[u])return send({error:'banned'},403)
  const now=Date.now(),activities=db.activities||[]
  db.activities=activities.filter(v=>!v.start||v.start>now-DAY)
  const removed=[],expired=db.stories.filter(i=>i.until<=now)
  db.stories=db.stories.filter(i=>i.until>now)
  for(const story of expired)if(story.photo)removed.push(story.photo)
  const wanted=db.partners?.length||0
  if(wanted)db.partners=db.partners.filter(x=>x.until>now)
  const before=db.posts.length
  db.posts=db.posts.filter(p=>!outdated(p,now))
  const moves=db.moves?.length||0
  if(moves)db.moves=db.moves.filter(x=>now-x.at<ALERTS.keep)
  const notes=db.notes?.length||0
  if(notes)db.notes=db.notes.filter(n=>now-n.at<NOTES.life*DAY)
  const historySize=db.history?.length||0
  if(historySize)db.history=db.history.filter(r=>now-r.at<30*DAY)
  const cleaned=historySize>(db.history?.length||0)||db.activities.length<activities.length||db.posts.length<before||wanted>(db.partners?.length||0)||notes>(db.notes?.length||0)||moves>(db.moves?.length||0)
  let upload=null
  // What the chats of events have to know once the change is saved.
  const told=[],ring=new Set()
  let alarm=false,look
  const admin=process.env.FOLIO_ADMIN_ID===u
  if(write){
   const barred=barredFor(db,u)
   const p=db.posts.find(p=>p.id===a.id&&shown(db,barred,p)),name=cut(a.name,36),text=cut(a.text,2400)
   if(['post','editPost','comment'].includes(a.op)&&!text||a.op==="banner"&&!a.clear&&!cut(a.title,80))return send({error:'empty'},400)
   const published={editPost:[a.text],profile:[a.name,a.bio],organize:[a.title,a.place,a.details,a.course,a.semester,a.language],editActivity:[a.title,a.place,a.details,a.course,a.semester,a.language],story:[a.text],seek:[a.topic],comment:[a.text],post:[a.text,...Array.isArray(a.options)?a.options:[]]}
   if(Object.hasOwn(published,a.op)&&banned(...published[a.op].map(v=>cut(v,2400))))return send({error:'words'},422)
   if(a.op==="comment"&&p?.comments.length>=80)return send({error:'full'},429)
   if(a.op==="profile"&&name&&typeof a.home==='string'&&Object.hasOwn(faculties,a.home)&&Array.isArray(a.follow)){
     if(db.invite&&!db.profiles[u]&&!admin&&inviteCode(a.invite)!==db.invite){
      if(a.invite&&await chats?.hit('code:'+u,3600)>10)return send({error:'wait'},429)
      return send({error:'code'},403)
     }
     const old=db.profiles[u]||{},links=a.social===undefined?old.social||{}:socialLinks(a.social)
     if(!links)return send({error:'social'},400)
     let photo=old.photo||''
     if(a.photo!==undefined){
      if(a.photo){
       const bytes=jpeg(a.photo)
       if(!bytes||bytes.length>100000)return send({error:'photo'},400)
       photo=crypto.randomUUID();upload={bytes,id:photo}
      }else photo=''
      if(old.photo)removed.push(old.photo)
     }
     db.profiles[u]={nick:old.nick||freeNick(db,u,name),was:old.was||'',key:old.key||newCode(),photo,cover:old.cover||'',theme:old.theme||'',bio:a.bio===undefined?old.bio||'':cut(a.bio,240),social:links,home:a.home,follow:Object.keys(faculties).filter(k=>k!==a.home&&a.follow.includes(k))};db.names[u]=name
   }else if(!db.profiles[u])return send({},403)
   else if(a.op==='nick'||a.op==='card'){
    const me=db.profiles[u]
    if(a.op==='card'){
     me.nick||=freeNick(db,u,db.names[u]||'')
     if(!me.key||a.fresh===true)me.key=newCode()
    }else{
     const nick=cut(a.nick,40).replace(/^@/,'').toLowerCase()
     if(!nickRule.test(nick))return send({error:'nick'},400)
     if(badNick(nick))return send({error:'nickBad'},422)
     if(nickTaken(db,u,nick))return send({error:'taken'},409)
     if(nick!==me.nick){
      if(!i&&await chats?.hit('nick:'+u,86400)>6)return send({error:'wait'},429)
      me.was=me.nick||'';me.nick=nick
     }
    }
   }else if(a.op==='look'){
    // Finds the person from a link or a QR code. The code holds a secret key: whoever shows it agrees to become friends.
    if(!i&&await chats?.hit('look:'+u,3600)>150)return send({error:'wait'},429)
    const key=inviteCode(a.key),nick=cut(a.nick,40).toLowerCase(),find=test=>Object.keys(db.profiles).find(id=>test(db.profiles[id]))
    const owner=key&&find(x=>x.key===key),id=owner||nick&&(find(x=>x.nick===nick)||find(x=>x.was===nick))
    if(!id||barred.has(id))return send({error:'person'},404)
    look={id,near:!!owner}
   }else if(a.op==='befriend'||a.op==='unfriend'){
    const target=await byRef(db,a.ref),friends=db.friends??={},asks=db.asks??={}
    if(!target||target===u)return send({error:'person'},404)
    if(a.op==='unfriend')part(db,u,target)
    else if(barred.has(target))return send({error:'person'},404)
    else if(!friends[u]?.includes(target)){
     if(!i&&await chats?.hit('friend:'+u,86400)>80)return send({error:'wait'},429)
     const key=inviteCode(a.key)
     if(asks[u]?.includes(target)||key&&key===db.profiles[target].key){
      if([u,target].some(id=>friends[id]?.length>=1000))return send({error:'full'},409)
      part(db,u,target)
      for(const [who,id] of [[u,target],[target,u]])friends[who]=[...friends[who]||[],id]
     }else if(!asks[target]?.includes(u)){
      if(asks[target]?.length>=300)return send({error:'full'},409)
      asks[target]=[...asks[target]||[],u]
     }
    }
   }
   else if(a.op==='cover'){
    const owner=db.profiles[u]
    let cover='',theme=''
    if(a.file!==undefined){
     const bytes=jpeg(a.file)
     if(!bytes||bytes.length>305000)return send({error:'photo'},400)
     cover=crypto.randomUUID();upload={bytes,id:cover}
    }else{
     if(!['','sunset','waves','graphite'].includes(a.theme))return send({},400)
     theme=a.theme
    }
    if(owner.cover)removed.push(owner.cover)
    owner.cover=cover;owner.theme=theme
   }else if(a.op==='organize'||a.op==='editActivity'){
    const old=a.op==='editActivity'?db.activities.find(v=>v.id===a.id):null
    if(a.op==='editActivity'&&!old)return send({},404)
    if(old&&(old.uid!==u||old.kind==='exam'&&!old.members.includes(u)))return send({},403)
    if(old?.start&&old.start<=now)return send({},409)
    const title=cut(a.title,90),place=cut(a.place,150),details=cut(a.details,800),kind=old?old.kind:a.kind,exam=kind==='exam',limit=exam?500:Number(a.limit)
    const start=kind==='group'?null:Number(a.start)
    const groupId=old?old.groupId:a.groupId
    const parent=groupId&&db.activities.find(g=>g.kind==='group'&&g.id===groupId&&g.uid===u)
    if(groupId&&(!parent||kind!=='study'))return send({},403)
    const duration=start?Number(a.duration??old?.duration??60):null
    if(start&&(!Number.isInteger(duration)||duration<5||duration>1440))return send({},400)
    const extra={duration}
    for(const field of ['course','semester','language'])extra[field]=cut(a[field]??old?.[field]??parent?.[field],60)
    if(old&&old.start)old.duration??=60
    if(!['group','study','event','exam'].includes(kind)||!title||!place&&!exam||!Number.isInteger(limit)||limit<2||limit>500||
      (kind!=='group'&&(!Number.isSafeInteger(start)||start<=Date.now()||start>Date.now()+63072000000)))return send({},400)
    const fac=old?.fac||parent?.fac||db.profiles[u].home
    const twin=exam&&!(old?.members.length>1)&&db.activities.find(v=>v!==old&&v.kind==='exam'&&!unseen(db,barred,v)&&sameExam(v,{title,course:extra.course,fac,start}))
    if(twin){
     if(old){
      db.activities=db.activities.filter(v=>v!==old)
      for(const p of db.posts)if(p.eventId===old.id)p.cancelled=true
      told.push([old,u,'cancel'])
     }
     if(!twin.members.includes(u)){
      if(twin.members.length>=twin.limit)return send({error:'places'},409)
      twin.members.push(u)
      told.push([twin,u,'come'])
     }
    }else if(old){
     if(limit<old.members.length)return send({},409)
     // The others still take it on the day they signed up for.
     if(exam&&old.members.length>1&&pragueDate(old.start)!==pragueDate(start))return send({error:'examDay'},409)
     const next={title,start,place,limit,details,...extra},changed=Object.keys(next).filter(k=>(old[k]??'')!==(next[k]??''))
     if(changed.length){
      keepReport(db,old,'event')
      const changes=Object.fromEntries(changed.map(k=>[k,[old[k],next[k]]]))
      if(changed.includes('start')||changed.includes('place')){noteMove(db,{...old,...next},u,old);for(const id of old.members)ring.add(id)}
      Object.assign(old,next,{updated:now})
      told.push([parent||old,u,'edit',changed.join(),{changes,...parent?{session:old.id,subject:old.title}:{}}])
     }
    }else{
     // Exams are counted apart, so an exam period leaves room for groups and events.
     const alike=db.activities.filter(v=>(v.kind==='exam')===exam)
     if(alike.length>=300||alike.filter(v=>v.uid===u).length>=30)return send({},409)
     const created={id:crypto.randomUUID(),uid:u,fac,title,place,details,kind,limit,start,members:[u],...extra,...parent?{groupId}:{}}
     db.activities.unshift(created);ring.add(u)
     if(parent)told.push([parent,u,'session','',{session:created.id,subject:title,start,place}])
    }
   }else if(['attend','withdraw','cancelActivity'].includes(a.op)){
    const item=db.activities.find(v=>v.id===a.id)
    if(!item||unseen(db,barred,item))return send({},404)
    const parent=item.groupId&&db.activities.find(g=>g.id===item.groupId)
    if(item.groupId&&!parent?.members.includes(u)&&!(admin&&a.op==='cancelActivity'))return send({},404)
    if(a.op==='cancelActivity'){
     if(!admin&&(item.uid!==u||item.kind==='exam'))return send({},403)
     if(item.uid===u)for(const v of db.activities)if(v===item||v.groupId===item.id)keepReport(db,v,'event')
     for(const v of db.activities)if(v===item||v.groupId===item.id){noteMove(db,v,u,v,true);for(const id of v.members)ring.add(id)}
     db.activities=db.activities.filter(v=>v!==item&&v.groupId!==item.id)
     if(item.uid===u)for(const p of db.posts)if(p.eventId===item.id)p.cancelled=true
     if(!parent)told.push([item,u,item.uid!==u?'erase':item.kind==='group'?'archive':'cancel'])
     else if(item.uid===u)told.push([parent,u,'sessionCancelled','',{subject:item.title}])
    }else if(a.op==='withdraw'){
     if(item.uid===u&&item.kind!=='exam')return send({},403)
     item.members=item.members.filter(id=>id!==u)
     if(item.kind==='exam'&&!item.members.length){
      keepReport(db,item,'event')
      db.activities=db.activities.filter(v=>v!==item)
      for(const p of db.posts)if(p.eventId===item.id)p.cancelled=true
      told.push([item,u,'cancel'])
     }else if(!parent){
      for(const s of db.activities)if(s.groupId===item.id)s.members=s.members.filter(m=>m!==u)
      told.push([item,u,'gone'])
     }
    }else if(!item.members.includes(u)){
     if(item.start&&(item.kind==='exam'?pragueDate(item.start)<pragueDate(Date.now()):item.start<=Date.now()))return send({error:'started'},409)
     if(item.members.length>=item.limit)return send({error:'places'},409)
     item.members.push(u);ring.add(u)
     if(!parent)told.push([item,u,'come'])
    }
   }
   else if(a.op==='report'||a.op==='dismiss'){
    const post=()=>db.posts.find(x=>x.id===a.id&&shown(db,barred,x))
    const item=a.kind==='post'?post():a.kind==='comment'?post()?.comments.find(c=>c.id===a.cid):a.kind==='story'?db.stories.find(x=>x.id===a.id):a.kind==='event'?db.activities.find(x=>x.id===a.id):a.kind==='partner'?db.partners?.find(x=>x.id===a.id):null
    // An anonymous author's own comments stay visible after blocking, so they can be reported too.
    if(!item||unseen(db,barred,item)&&!(a.kind==='post'||a.kind==='comment'&&post().hidden&&post().uid===item.uid))return send({},404)
    if(a.op==='dismiss'){
     if(!admin)return send({},403)
     item.flags=[];delete item.flagAt
    }else{
     if(item.uid===u)return send({},403)
     item.flagAt??=now
     alarm=!item.flags?.includes(u)
     item.flags=item.flags?.includes(u)?item.flags.filter(id=>id!==u):[...item.flags||[],u]
    }
   }
   else if(a.op==='resolveCase'){
    if(!admin)return send({},403)
    db.history=(db.history||[]).filter(r=>r.key!==a.key)
   }
   else if(a.op==='feedback'){
    if(!text)return send({error:'empty'},400)
    const list=db.notes??=[]
    if(list.filter(n=>n.uid===u).length>=NOTES.own||!i&&await chats?.hit('note:'+u,86400)>10)return send({error:'wait'},429)
    list.unshift({id:crypto.randomUUID(),uid:u,at:now,text:text.slice(0,1000),about:cut(a.about,80)})
    // A full list makes room for what is new.
    list.length=Math.min(list.length,NOTES.total)
    alarm=true
   }
   else if(a.op==='noted'){
    if(!admin)return send({},403)
    db.notes=(db.notes||[]).filter(n=>n.id!==a.id)
   }
   else if(a.op==='invite'){
    if(!admin)return send({},403)
    // Every new code makes the old one useless.
    db.invite=a.on===true?newCode():''
   }
   else if(a.op==='ban'||a.op==='unban'){
    if(!admin)return send({},403)
    const list=db.banned??={}
    let target
    if(a.kind){
     // By what they wrote: this way the author of an anonymous post stays unknown even to the moderator.
     const post=db.posts.find(x=>x.id===a.id)
     target=(a.kind==='history'?db.history?.find(r=>r.key===a.id):a.kind==='post'?post:a.kind==='comment'?post?.comments.find(c=>c.id===a.cid):a.kind==='story'?db.stories.find(x=>x.id===a.id):a.kind==='event'?db.activities.find(x=>x.id===a.id):a.kind==='partner'?db.partners?.find(x=>x.id===a.id):null)?.uid
    }else if(a.op==='unban')target=Object.keys(list).find(id=>list[id].key===a.key)
    else for(const id of Object.keys(db.profiles))if(await publicRef(id)===a.ref){target=id;break}
    if(!target||target===u)return send({},404)
    if(a.op==='unban')delete list[target]
    // A second tap changes nothing. Otherwise it would add the name of an anonymous author.
    else if(!Object.hasOwn(list,target)){
     const post=a.kind==='post'||a.kind==='comment'?db.posts.find(x=>x.id===a.id):null,secret=post?.hidden&&post.uid===target||a.kind==='event'&&db.activities.some(x=>x.id===a.id&&x.kind==='exam')||a.kind==='history'&&db.history?.some(r=>r.key===a.id&&r.hidden)
     list[target]={at:now,key:crypto.randomUUID(),...secret?{}:{name:db.names[target]||''}}
     passExams(db,target,a.kind==='event'?a.id:'')
     for(const x of db.activities)if(x.uid!==target&&x.members.includes(target)){
      x.members=x.members.filter(id=>id!==target)
      if(!x.groupId)told.push([x,target,x.kind==='exam'&&!x.members.length?'cancel':'gone'])
     }
     db.activities=db.activities.filter(x=>x.kind!=='exam'||x.members.length||x.uid===target)
    }
   }
   else if(a.op==='block'||a.op==='unblock'){
    const list=(db.blocks??={})[u]??=[]
    let target
    for(const id of a.op==='block'?Object.keys(db.profiles):list)if(await publicRef(id)===a.ref){target=id;break}
    if(!target||target===u)return send({},404)
    db.blocks[u]=list.filter(id=>id!==target)
    if(a.op==='block'){
     if(list.length>=500)return send({error:'full'},409)
     db.blocks[u].push(target)
     part(db,u,target)
     // Neither side stays on the other's guest list.
     for(const x of db.activities)if(x.kind!=='exam'&&(x.uid===u||x.uid===target)){
      const guest=x.uid===u?target:u
      if(!x.members.includes(guest))continue
      x.members=x.members.filter(id=>id!==guest)
      if(!x.groupId)told.push([x,guest,'gone'])
     }
    }
    if(!db.blocks[u].length)delete db.blocks[u]
   }
   else if(a.op==='seek'){
    const list=db.partners??=[],code=courseCode(a.code),topic=cut(a.topic,160)
    if(!topic)return send({error:'empty'},400)
    if(!code||!termRule.test(a.term)||!PARTNERS.languages.includes(a.language)||!PARTNERS.formats.includes(a.format)||!PARTNERS.days.includes(a.days))return send({},400)
    // One request for a course: a new one takes the place of the old one.
    const old=list.find(x=>x.uid===u&&x.code===code&&x.term===a.term),next={topic,language:a.language,format:a.format,at:now,until:now+a.days*DAY}
    if(old){
     if(old.topic!==topic)keepReport(db,old,'partner')
     Object.assign(old,next)
    }else{
     if(list.length>=PARTNERS.total||list.filter(x=>x.uid===u).length>=PARTNERS.own)return send({error:'full'},409)
     list.unshift({id:crypto.randomUUID(),uid:u,code,term:a.term,...next})
    }
   }else if(a.op==='unseek'){
    const item=db.partners?.find(x=>x.id===a.id)
    if(!item)return send({},404)
    if(item.uid!==u&&!admin)return send({},403)
    if(item.uid===u)keepReport(db,item,'partner')
    db.partners=db.partners.filter(x=>x!==item)
   }
   else if(a.op==='story'){
    if(db.stories.filter(i=>i.uid===u).length>=10||db.stories.length>=250)return send({error:'full'},409)
    const at=Date.now(),until=at+86400000
    let photo=''
    if(a.photo){
     const bytes=jpeg(a.photo)
     if(!bytes)return send({error:'photo'},400)
     photo=crypto.randomUUID();upload={bytes,id:photo,until}
    }
    if(!photo&&!text)return send({error:'empty'},400)
    db.stories.unshift({id:crypto.randomUUID(),uid:u,at,until,photo,text:text.slice(0,240)})
   }else if(a.op==='unstory'){
    const story=db.stories.find(i=>i.id===a.id)
    if(!story||story.uid!==u&&!admin)return send({},403)
    if(story.photo)removed.push(story.photo)
    db.stories=db.stories.filter(i=>i!==story)
   }
   else if(a.op==="post"&&cats.includes(a.cat)&&text&&name){
    const own=db.posts.filter(v=>v.uid===u)
    if(own.filter(v=>now-v.at<DAY).length>=POSTS.daily)return send({error:'daily'},429)
    if(own.length>=POSTS.author)return send({error:'authorFull'},409)
    const meeting=a.eventId&&db.activities.find(x=>x.id===a.eventId)
    if(a.eventId){
     if(!meeting||meeting.uid!==u||meeting.groupId||a.hidden||a.cat!=='events')return send({},403)
     if(meeting.start&&meeting.start<=now)return send({error:'started'},409)
     if(own.some(p=>p.eventId===meeting.id))return send({error:'announced'},409)
    }
    while(db.posts.length>=POSTS.total)if(!dropOldest(db,now))return send({error:'feedFull'},409)
    let poll
    if(a.options!==undefined){
     if(!Array.isArray(a.options)||a.options.length<2||a.options.length>4)return send({},400)
     const values=a.options.map(x=>cut(x,80))
     if(values.includes('')||new Set(values.map(x=>x.toLowerCase())).size!==values.length)return send({},400)
     poll=values.map(label=>({label,ids:[]}))
    }
    db.posts.unshift({poll,...poll&&a.multiple===true?{multiple:true}:{},...meeting?{eventId:meeting.id}:{},hidden:a.hidden===true,id:crypto.randomUUID(),at:Date.now(),fac:db.profiles[u].home,uid:u,text,cat:a.cat,likes:[],saves:[],comments:[],flags:[]})
   }else if(a.op==="banner"){if(!admin)return send({},403)
    const href=cut(a.href,500),pic=cut(a.pic,420000)
    if((href&&!/^https:\/\/[^\s]+$/i.test(href))||(pic&&!/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(pic)))return send({},400)
    db.banner=a.clear?null:{title:cut(a.title,80),text:cut(a.text,145),href,pic}
   }else if(!p)return send({},404)
   else if(a.op==='editPost'){
    if(p.uid!==u)return send({},403)
    if(a.revision!==(p.edited||p.at))return send({error:'changed'},409)
    if(text!==p.text){keepReport(db,p,'post');p.text=text;p.edited=Math.max(now,(p.edited||p.at)+1)}
   }else if(a.op==='seenReplies'){
    if(p.uid!==u)return send({},403)
    if(!Array.isArray(a.ids)||a.ids.length>80)return send({},400)
    for(const c of p.comments)if(a.ids.includes(c.id))c.read=true
   }else if(a.op==='ballot'){
    if(!p.poll||!Number.isInteger(a.option)||!p.poll[a.option])return send({},400)
    const choice=p.poll[a.option],remove=p.multiple&&choice.ids.includes(u)
    for(const o of p.poll)if(!p.multiple||o===choice)o.ids=o.ids.filter(v=>v!==u)
    if(!remove)choice.ids.push(u)
   }else if(['likes','down'].includes(a.op)){
    p.down??=[]
    const clear=p[a.op].includes(u)
    p.likes=p.likes.filter(v=>v!==u);p.down=p.down.filter(v=>v!==u)
    if(!clear)p[a.op].push(u)
   }else if(["saves","flags"].includes(a.op)){
    const list=p[a.op];if(list.includes(u))list.splice(list.indexOf(u),1);else list.push(u)
    // Pages opened before 6.4.8 report posts this way.
    alarm=a.op==='flags'&&list.includes(u)
   }else if(a.op==="comment"&&text&&name&&p.comments.length<80){
    p.comments.push({uid:u,at:now,id:crypto.randomUUID(),text:text.slice(0,600)})
   }else if(a.op==="remove"&&(p.uid===u||admin)){
    if(p.uid===u)keepReport(db,p,'post')
    db.posts=db.posts.filter(x=>x!==p)
   }
   else if(a.op==="uncomment"&&p.comments.some(c=>c.id===a.cid&&(c.uid===u||admin)))p.comments=p.comments.filter(c=>c.id!==a.cid)
   else return send({},403)
  }
  let version=obj?.etag
  if(!obj||!obj.stale&&(write&&!look||expired.length||cleaned)){
   let raw=JSON.stringify(db)
   while(byteSize(raw)>POSTS.bytes){
    if(!dropOldest(db,now,a.id))return send({error:'feedFull'},409)
    raw=JSON.stringify(db)
   }
   // The free plan stops everything for a month after 2,000 writes, so photos have a limit for everybody together too.
   if(upload&&!i&&chats&&(await chats.hit('photo:'+u,86400)>20||await chats.hit('photos',86400)>150||await chats.hit('photos-month',2592000)>1200))return send({error:'photos'},429)
   if(upload)await b.put('photos/'+upload.id,upload.bytes,{customMetadata:upload.until?{until:String(upload.until)}:{}})
   const stored=await b.put('pilot-v1.json',raw,{onlyIf:obj?{etagMatches:obj.etag}:{etagDoesNotMatch:'*'}})
   if(!stored){
    if(upload)await b.delete('photos/'+upload.id)
    continue
   }
   version=stored.etag
   if(removed.length)await b.delete(removed.map(k=>'photos/'+k)).catch(()=>{})
   // The event itself is saved already, so a problem with chats must not look like a failure.
   if(alarm)await tell?.()
   if(chats)for(const news of told)await eventChat(chats,...news).catch(e=>console.error('event chat',e.name))
   if(ring.size)await bells?.tell(b,ring).catch(e=>console.error('tell',e.name))
  }
  const response=send(await view(db,u,enabled,look))
  if(version)response.headers.set('x-feed-version',version)
  return response
 }
 return send({},409)
}
async function shelfApi(req,b,u,chats){
 if(!u)return send({},401)
 const key='libraries/'+await digest(u)+'.json',write=req.method==='POST'
 if(!write&&req.method!=='GET')return send({},405)
 let a
 if(write){
  if(req.headers.get('x-folio')!=='1'||!req.headers.get('content-type')?.startsWith('application/json')||req.headers.get('origin')&&req.headers.get('origin')!==new URL(req.url).origin)return send({},403)
  const raw=await req.text()
  if(raw.length>16000)return send({},413)
  try{a=JSON.parse(raw)}catch{return send({},400)}
  if(!a?.op)return send({},400)
  // Only members may fill the storage.
  const people=await b.get('pilot-v1.json').then(f=>f?.json())
  if(people&&(!people.profiles?.[u]||people.banned?.[u]))return send({},403)
  if(await chats?.hit('shelf:'+u,86400)>300)return send({},429)
 }
 for(let retry=0;retry<5;retry++){
  const obj=await b.get(key)
  const db=obj?await obj.json():{folders:[],papers:[]}
  if(!write)return send(db)
  const name=cut(a.name,60).replace(/\s+/g,' '),folder=db.folders.find(f=>f.id===a.id)
  let newId
  if(a.op==='create'||a.op==='rename'||a.op==='save'&&name){
   if(!name)return send({},400)
   if(db.folders.some(f=>f.name.toLowerCase()===name.toLowerCase()&&(a.op!=='rename'||f!==folder)))return send({error:'duplicate'},409)
   if(a.op==='rename'){
    if(!folder)return send({},404)
    folder.name=name
   }else{
    if(db.folders.length>=100)return send({},413)
    newId=crypto.randomUUID()
    db.folders.unshift({id:newId,name})
   }
  }
  if(a.op==='drop'){
   if(!folder)return send({},404)
   db.folders=db.folders.filter(f=>f!==folder)
   for(const p of db.papers)p.folders=p.folders.filter(x=>x!==a.id)
  }else if(a.op==='forget'){
   db.papers=db.papers.filter(p=>p.key!==a.id)
  }else if(a.op==='save'){
   const v=a.paper||{},title=cut(v.title,1000),id=cut(v.id,512),doi=cut(v.doi,512).replace(/^https?:\/\/(?:dx\.)?doi\.org\//i,'')
   if(!title||(!id&&!doi)||!Array.isArray(a.folders)||a.folders.some(x=>!db.folders.some(f=>f.id===x)))return send({},400)
   const prev=db.papers.find(p=>(id&&p.id===id)||(doi&&p.doi.toLowerCase()===doi.toLowerCase()))
   if(!prev&&db.papers.length>=1000)return send({},413)
   const ids=[...new Set(newId?[...a.folders,newId]:a.folders)]
   if(prev){prev.folders=ids;prev.id||=id;prev.doi||=doi}
   else db.papers.unshift({key:crypto.randomUUID(),title,id,doi,author:cut(v.author,440),year:cut(String(v.year??''),20),folders:ids})
  }else if(!['create','rename'].includes(a.op))return send({},400)
  const raw=JSON.stringify(db)
  if(Buffer.byteLength(raw)>2800000)return send({},413)
  if(await b.put(key,raw,{onlyIf:obj?{etagMatches:obj.etag}:{etagDoesNotMatch:'*'}}))return send(db)
 }
 return send({},409)
}

// The timetable comes from SIS: Rozvrh NG → Můj rozvrh → Export gives everybody a private address for calendars.
// It holds only lessons, needs no password and is the one page of that module robots.txt allows. Others are refused.
const SIS={host:'is.cuni.cz',page:/^\/studium\/(?:eng\/)?rozvrhng\/roz_externi\.php$/,bytes:1500000,lessons:80,times:2000,langs:'en cs ru uk sk de es fr pl zh'.split(' ')}
function sisLink(text){
 let url
 try{url=new URL(cut(text,1000).replace(/^(?:webcals?|http):/i,'https:'))}catch{return ''}
 if(url.hostname!==SIS.host||url.port||!SIS.page.test(url.pathname)||!url.searchParams.get('auth_key'))return ''
 url.searchParams.set('format','ical')
 return 'https://'+SIS.host+url.pathname+'?'+url.searchParams
}
// One entry for every group of a course, with all its times: [start, minutes]. null: this is not a calendar from SIS.
function lessonsFrom(text){
 if(!/^\uFEFF?\s*BEGIN:VCALENDAR/.test(text)||!/^PRODID:.*\bSIS\b/m.test(text))return null
 const list=new Map(),time=v=>{
  const m=/^(\d{4})(\d\d)(\d\d)T(\d\d)(\d\d)(\d\d)Z$/.exec(v)
  return m?Date.UTC(m[1],m[2]-1,m[3],m[4],m[5],m[6]):NaN
 }
 let total=0
 for(const part of text.replace(/\r?\n[ \t]/g,'').split('BEGIN:VEVENT').slice(1)){
  const field={}
  for(const line of part.split(/\r?\n/)){
   const m=/^([A-Z-]+)(?:;[^:]*)?:(.*)$/.exec(line)
   if(m)field[m[1]]??=m[2].replace(/\\([\\;,nN])/g,(_,c)=>/n/i.test(c)?'\n':c).trim()
  }
  const start=time(field.DTSTART),length=Math.round((time(field.DTEND)-start)/60000)
  if(!(length>0&&length<=1440)||field.STATUS==='CANCELLED'||++total>SIS.times)continue
  // 26aJPM123x04_2461313@…: year, semester, course, p for a lecture or x for a seminar, its number and the day.
  // Other letters, such as y for a language class, still carry the course.
  const [,,course='',group='']=/^(?:[A-Z]{3})?(\d\d[ab])([A-Z0-9_]+?)([a-z])\d+_\d+@/.exec(field.UID)||[],kind=/[px]/.test(group)?group:''
  // "course, teachers, room and time" stand on lines of their own or behind semicolons.
  const about=field.DESCRIPTION||'',lines=(about.includes('\n')?about.split('\n'):about.split('; ')).map(s=>s.trim()).filter(Boolean)
  const title=about.includes('\n')?lines[0]:field.SUMMARY||course
  if(!title)continue
  const [,room='',street='',house='']=/^(.*?)(?: \((.*)\)| - (.*))?$/s.exec(field.LOCATION||'')||[]
  const x={title:cut(title,160),course:cut(course,30),kind,teacher:cut(lines.slice(1,-1).join(', '),200),room:cut(room,60),place:cut(street||house,120)}
  const key=JSON.stringify(x)
  if(!list.has(key)){
   if(list.size>=SIS.lessons)continue
   list.set(key,{...x,times:[]})
  }
  list.get(key).times.push([start,length])
 }
 for(const x of list.values())x.times.sort((a,b)=>a[0]-b[0])
 return [...list.values()]
}
async function askSis(link){
 // The address is a secret, so it never leads to another server and never gets into the logs.
 const res=await fetch(link,{redirect:'manual',signal:AbortSignal.timeout(8000)}).catch(()=>null)
 if(!res||res.status>=500||res.status===429)return {error:'sis'}
 // SIS sometimes asks servers to prove that they are a person. Folio does not go around that, and the link itself is still good.
 if(res.headers.get('location')?.includes('/riskcheck'))return {error:'sisWall'}
 const lessons=res.ok&&Number(res.headers.get('content-length')||0)<=SIS.bytes?lessonsFrom(await res.text().catch(()=>'')):null
 return lessons?{lessons}:{error:'sisLink'}
}
async function lessonsApi(req,b,u,chats,bells){
 if(!u)return send({},401)
 const name=await digest(u),key='libraries/lessons-'+name+'.json',write=req.method==='POST'
 if(!write&&req.method!=='GET')return send({},405)
 const answer=({link,push,...rest}={lessons:[]})=>send({...rest,linked:!!link})
 if(!write)return answer(await b.get(key).then(f=>f?.json()))
 if(req.headers.get('x-folio')!=='1'||!req.headers.get('content-type')?.startsWith('application/json')||req.headers.get('origin')&&req.headers.get('origin')!==new URL(req.url).origin)return send({},403)
 const raw=await req.text()
 if(raw.length>SIS.bytes)return send({error:'sisLink'},413)
 let a
 try{a=JSON.parse(raw)}catch{return send({},400)}
 if(!['link','file','renew','forget'].includes(a?.op))return send({},400)
 const people=await b.get('pilot-v1.json').then(f=>f?.json())
 if(!people?.profiles?.[u]||people.banned?.[u])return send({},403)
 if(await chats?.hit('lessons:'+u,86400)>40)return send({error:'wait'},429)
 if(a.op==='forget'){
  // Phones from before 7.10.0 are still written here. They stay, because exams and tasks need them too.
  await editAlerts(b,name,r=>r)
  await b.delete(key)
  await bells?.note(b,u)
  return answer()
 }
 const old=await b.get(key),saved=old&&await old.json()
 const link=a.op==='renew'?saved?.link:a.op==='link'?sisLink(a.link):''
 if(a.op==='renew'&&!link)return send({},404)
 if(a.op==='link'&&!link)return send({error:'sisLink'},400)
 const found=a.op==='file'?{lessons:lessonsFrom(cut(a.text,SIS.bytes))}:await askSis(link)
 if(!found.lessons&&a.op==='renew'&&found.error==='sisLink'&&!saved.broken)await b.put(key,JSON.stringify({...saved,broken:true}),{onlyIf:{etagMatches:old.etag}})
 if(!found.lessons)return send({error:found.error||'sisLink'},['sis','sisWall'].includes(found.error)?502:400)
 // Between semesters SIS may send nothing. What is already here then stays.
 if(!found.lessons.length&&!saved?.lessons.length)return send({error:'sisEmpty'},400)
 const next={lessons:found.lessons.length?found.lessons:saved.lessons,at:Date.now(),...link?{link}:{}}
 if(saved?.push)await editAlerts(b,name,r=>r)
 if(!await b.put(key,JSON.stringify(next),{onlyIf:old?{etagMatches:old.etag}:{etagDoesNotMatch:'*'}}))return send({error:'sis'},409)
 // The first timetable has nothing to be compared with.
 const changes=saved?.lessons.length&&found.lessons.length?lessonChanges(saved.lessons,next.lessons):[]
 if(changes.length)await editAlerts(b,name,r=>({...r,log:[...changes.map(x=>({id:crypto.randomUUID(),at:next.at,...x})),...r.log]}))
 await bells?.note(b,u)
 return answer(next)
}

// The journal of changes, when it was last read, and the phones that want reminders, each with its own choice.
async function alertsApi(req,b,u,chats,bells){
 if(!u)return send({},401)
 const name=await digest(u),write=req.method==='POST'
 if(!write&&req.method!=='GET')return send({},405)
 // The address of a phone is a secret. Every phone recognises itself by the end of its own.
 const answer=({push,log,seen})=>send({log,seen,...bells?.enabled()?{key:bells.key(),phones:push.map(p=>({end:p.endpoint.slice(-24),lang:p.lang,...alertSet(p.set||{kinds:['lessons']})}))}:{}})
 if(!write)return answer((await alertsOf(b,name)).record)
 if(req.headers.get('x-folio')!=='1'||!req.headers.get('content-type')?.startsWith('application/json')||req.headers.get('origin')&&req.headers.get('origin')!==new URL(req.url).origin)return send({},403)
 const raw=await req.text()
 if(raw.length>4000)return send({},413)
 let a
 try{a=JSON.parse(raw)}catch{return send({},400)}
 const phone=a?.op==='phone'&&bells?.enabled()?bells.device(a.sub||{}):null,set=alertSet(a?.set)
 if(!phone&&!(a?.op==='seen'&&Number.isSafeInteger(a.at))&&a?.op!=='clear')return send({error:'invalid'},400)
 const people=await b.get('pilot-v1.json').then(f=>f?.json())
 if(!people?.profiles?.[u]||people.banned?.[u])return send({},403)
 if(await chats?.hit('alerts:'+u,86400)>300)return send({error:'wait'},429)
 const next=await editAlerts(b,name,r=>{
  if(a.op==='clear')return {...r,log:[]}
  if(a.op==='seen')return {...r,seen:Math.max(r.seen,Math.min(a.at,Date.now()))}
  const push=r.push.filter(p=>p.endpoint!==phone.endpoint)
  if(set.kinds.length)push.push({...phone,lang:SIS.langs.includes(a.lang)?a.lang:'en',set})
  return {...r,push:push.slice(-ALERTS.phones)}
 })
 if(phone)await bells.note(b,u)
 return answer(next)
}

// An exam day can have several sittings. Only the day is shared with the board.
// Resolve a Prague clock reading without relying on the server's or phone's timezone.
// Reject gaps and ambiguous times at the two daylight-saving transitions.
const examClock=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Prague',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'})
function examInstant(value){
 if(typeof value!=='string'||!/^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(value))return null
 const ms=Date.parse(value+'Z')
 if(!Number.isFinite(ms))return null
 const choices=[ms-3600000,ms-7200000].filter(t=>{
  const parts=Object.fromEntries(examClock.formatToParts(t).map(p=>[p.type,p.value]))
  return parts.year+'-'+parts.month+'-'+parts.day+'T'+parts.hour+':'+parts.minute===value
 })
 return choices.length===1?choices[0]:null
}
function examRecord(a,prior){
 const title=cut(a.title,90),course=cut(a.course,60),place=cut(a.place,150)
 const {day,time='',duration=60,prep='',verified=false,topics=[]}=a
 if(typeof day!=='string'||typeof time!=='string'||typeof prep!=='string'||typeof verified!=='boolean'||!title||
    !Number.isInteger(duration)||duration<5||duration>720||!Array.isArray(topics)||topics.length>24||
    topics.some(t=>!cut(t?.text,120)||t.text.length>120||typeof t.done!=='boolean'))return null
 const last=examInstant(day+'T23:59'),at=time?examInstant(day+'T'+time):null,prepAt=prep?examInstant(prep):null
 if(!last||time&&!at||prep&&!prepAt)return null
 const until=last+59999,now=Date.now()
 if(until>now+63072000000||((at||until)<=now&&(prior?.day!==day||prior.time!==time))||prepAt&&(prepAt>=(at||until)||prepAt<=now&&prior?.prep!==prep))return null
 return {id:prior?.id||crypto.randomUUID(),rev:crypto.randomUUID(),title,course,place,day,time,at,until,duration,prep,prepAt,verified,
  topics:topics.map(t=>({text:t.text.trim(),done:t.done}))}
}
async function examsApi(req,b,u,chats,bells){
 const key='libraries/exams-'+await digest(u)+'.json',write=req.method==='POST'
 if(!write&&req.method!=='GET')return send({},405)
 if(write&&(req.headers.get('x-folio')!=='1'||!req.headers.get('content-type')?.startsWith('application/json')||
    req.headers.get('origin')&&req.headers.get('origin')!==new URL(req.url).origin))return send({},403)
 const people=await b.get('pilot-v1.json').then(f=>f?.json())
 if(!people?.profiles?.[u]||people.banned?.[u])return send({},403)
 if(!write)return send(await b.get(key).then(f=>f?.json())||{exams:[]})
 if(await chats?.hit('exams:'+u,86400)>300)return send({error:'wait'},429)
 const raw=await req.text()
 if(raw.length>16000)return send({},413)
 let a
 try{a=JSON.parse(raw)}catch{return send({},400)}
 if(!['save','remove'].includes(a?.op)||a.op==='remove'&&!a.id)return send({},400)
 // Merge independent changes, but never silently overwrite the same exam from another device.
 for(let i=0;i<5;i++){
  const old=await b.get(key),{exams}=old?await old.json():{exams:[]}
  const index=exams.findIndex(x=>x.id===a.id),prior=exams[index]
  if(a.id&&(!prior||prior.rev!==a.rev))return send({error:'changed'},409)
  if(a.op==='remove')exams.splice(index,1)
  else{
   const next=examRecord(a,prior)
   if(!next)return send({error:'invalid'},400)
   if(prior)exams[index]=next
   else if(exams.length>=60)return send({error:'full'},409)
   else exams.push(next)
  }
  if(await b.put(key,JSON.stringify({exams}),{onlyIf:old?{etagMatches:old.etag}:{etagDoesNotMatch:'*'}})){
   await bells?.note(b,u).catch(e=>console.error('note',e.name))
   return send({exams})
  }
 }
 return send({error:'changed'},409)
}

// Credits of one student: the chosen study plan, the goal and every course marked as running (1) or passed (2).
// Titles and credits are kept with the marks, so the sum stays right also when the plan changes or SIS is down.
const CREDITS={courses:300,bytes:400000,kinds:'BNMD',rows:2000,groups:60}
const wholeCredits=(v,min,max)=>Number.isInteger(v)&&v>=min&&v<=max
function planChoice(v){
 const id=cut(v?.id,40),name=cut(v?.name,200),from=wholeCredits(v?.from,1990,2100)?v.from:0
 return Object.hasOwn(faculties,String(v?.fac))&&v.kind?.length===1&&CREDITS.kinds.includes(v.kind)&&/^\w+$/.test(id)&&name?{fac:v.fac,kind:v.kind,id,name,from}:null
}
// A plan the student copied from SIS: groups of courses, read from the page by planOf in the browser.
function planGroups(v){
 if(!Array.isArray(v)||!v.length||v.length>CREDITS.groups)return null
 const code=s=>typeof s==='string'&&/^[\p{L}\p{N}_#-]{2,20}$/u.test(s)
 const groups=v.map(g=>({part:g?.part,name:cut(g?.name,160),min:g?.min,rows:Array.isArray(g?.rows)?g.rows.map(c=>Array.isArray(c)?[c[0],cut(c[1],200),c[2],cut(c[3],9),c[4],c[5],c[6]]:[]):[]}))
 const fits=groups.every(g=>[1,2,3].includes(g.part)&&wholeCredits(g.min,0,999)&&g.rows.length&&g.rows.every(([id,title,n,,term,off,swap])=>code(id)&&title&&wholeCredits(n,0,99)&&[1,2,3].includes(term)&&[0,1].includes(off)&&(swap===''||code(swap))))
 return fits&&groups.reduce((n,g)=>n+g.rows.length,0)<=CREDITS.rows?groups:null
}
async function creditsApi(req,b,u,chats){
 if(!u)return send({},401)
 const key='libraries/credits-'+await digest(u)+'.json',write=req.method==='POST',none={plan:null,goal:0,courses:[]}
 if(!write&&req.method!=='GET')return send({},405)
 if(!write)return send(await b.get(key).then(f=>f?.json())||none)
 if(req.headers.get('x-folio')!=='1'||!req.headers.get('content-type')?.startsWith('application/json')||req.headers.get('origin')&&req.headers.get('origin')!==new URL(req.url).origin)return send({},403)
 const raw=await req.text()
 if(raw.length>CREDITS.bytes)return send({},413)
 let a
 try{a=JSON.parse(raw)}catch{return send({},400)}
 const op=a?.op,plan=op==='plan'?planChoice(a.plan):null,groups=plan?.id==='own'&&a.groups!==undefined?planGroups(a.groups):undefined
 const trackSet=op==='track',track=a?.track
 const list=op==='save'&&Array.isArray(a.courses)&&a.courses.length<=CREDITS.courses?a.courses.map(c=>Array.isArray(c)?[cut(c[0],40),cut(c[1],200),c[2],c[3]]:[]):null
 if(op==='forget'){await b.delete(key);return send(none)}
 if(trackSet){if(track!==null&&typeof track!=='string')return send({},400)}
 else if(op==='plan'?a.plan!==null&&!plan||groups===null||!wholeCredits(a.goal,1,999)||track!==undefined&&track!==null&&!planTrackOk(plan?.id,track):!list||!list.every(([id,title,n,mark])=>id&&title&&wholeCredits(n,0,99)&&[0,1,2].includes(mark)))return send({},400)
 const people=await b.get('pilot-v1.json').then(f=>f?.json())
 if(!people?.profiles?.[u]||people.banned?.[u])return send({},403)
 if(await chats?.hit('credits:'+u,86400)>600)return send({error:'wait'},429)
 // A phone and a computer may save at the same moment. Each change is then added to what the other one saved.
 for(let i=0;i<5;i++){
  const old=await b.get(key),next=old?await old.json():{...none}
  if(list){
   const marks=new Map(next.courses.map(c=>[c[0],c]))
   for(const c of list)c[3]?marks.set(c[0],c):marks.delete(c[0])
   if(marks.size>CREDITS.courses)return send({error:'full'},400)
   next.courses=[...marks.values()]
  }else if(trackSet){
   if(track!==null&&!planTrackOk(next.plan?.id,track))return send({},400)
   if(track===null)delete next.track;else next.track=track
  }else{
   const copied=plan?.id==='own'?groups||next.groups:null
   if(plan?.id==='own'&&!copied)return send({},400)
   const keptTrack=plan?.id&&next.plan?.id===plan.id&&planTrackOk(plan.id,next.track)?next.track:null
   const nextTrack=track===undefined?keptTrack:track
   delete next.groups;delete next.track
   Object.assign(next,{plan,goal:a.goal},copied&&{groups:copied},nextTrack&&{track:nextTrack})
  }
  // A copied plan is long and does not change with a mark, so it is not sent back with every one.
  if(await b.put(key,JSON.stringify(next),{onlyIf:old?{etagMatches:old.etag}:{etagDoesNotMatch:'*'}}))return send(list||trackSet?{...next,groups:undefined}:next)
 }
 return send({error:'busy'},409)
}

// The plan of the coming semester: versions A and B, spare courses and busy hours. Each part has its own revision,
// so a change in one never touches the others. The timetable and the credits are not written here at all.
const SEMESTER={parts:['a','b','spare','busy'],items:20,slots:8,bytes:60000}
// A course: code or own-…, title, credits and weekly times [day 1–7, minute of the day, length]. No times means that they are not known yet.
function semesterList(v){
 if(!Array.isArray(v)||v.length>SEMESTER.items)return null
 const list=v.map(x=>({id:cut(x?.id,40),title:cut(x?.title,200),credits:x?.credits,slots:Array.isArray(x?.slots)?x.slots.map(s=>Array.isArray(s)?s.slice(0,3):[]):null}))
 const fits=list.every(x=>/^[\p{L}\p{N}_#-]{2,40}$/u.test(x.id)&&x.title&&wholeCredits(x.credits,0,99)&&x.slots?.length<=SEMESTER.slots&&
  x.slots.every(([day,at,n])=>wholeCredits(day,1,7)&&wholeCredits(at,0,1435)&&wholeCredits(n,5,720)&&at+n<=1440))
 return fits&&new Set(list.map(x=>x.id)).size===list.length?list:null
}
async function semesterApi(req,b,u,chats){
 if(!u)return send({},401)
 const key='libraries/semester-'+await digest(u)+'.json',write=req.method==='POST'
 const none=()=>({term:'',...Object.fromEntries(SEMESTER.parts.map(p=>[p,{rev:'',list:[]}]))})
 if(!write&&req.method!=='GET')return send({},405)
 if(!write)return send(await b.get(key).then(f=>f?.json())||none())
 if(req.headers.get('x-folio')!=='1'||!req.headers.get('content-type')?.startsWith('application/json')||req.headers.get('origin')&&req.headers.get('origin')!==new URL(req.url).origin)return send({},403)
 const raw=await req.text()
 if(raw.length>SEMESTER.bytes)return send({},413)
 let a
 try{a=JSON.parse(raw)}catch{return send({},400)}
 if(a?.op==='forget'){await b.delete(key);return send(none())}
 const list=a?.op==='save'&&SEMESTER.parts.includes(a.part)&&typeof a.rev==='string'&&typeof a.term==='string'&&/^20\d\d-[12]$/.test(a.term)?semesterList(a.list):null
 if(!list)return send({error:'invalid'},400)
 const people=await b.get('pilot-v1.json').then(f=>f?.json())
 if(!people?.profiles?.[u]||people.banned?.[u])return send({},403)
 if(await chats?.hit('semester:'+u,86400)>600)return send({error:'wait'},429)
 // Two devices may change different parts at once. The same part is never overwritten without being seen first.
 for(let i=0;i<5;i++){
  const old=await b.get(key),next=old?await old.json():none()
  if(next.term&&next.term!==a.term||next[a.part].rev!==a.rev)return send({error:'changed'},409)
  next.term=a.term;next[a.part]={rev:crypto.randomUUID(),list}
  if(await b.put(key,JSON.stringify(next),{onlyIf:old?{etagMatches:old.etag}:{etagDoesNotMatch:'*'}}))return send(next)
 }
 return send({error:'changed'},409)
}

// The course pages of one student: links they saved, and which code stands behind a name that came without one.
// Only this student sees them. Requests for a partner are public and live in the shared board instead.
const COURSES={links:20,courses:120,names:100,bytes:16000,total:200000}
function courseLinks(v){
 if(!Array.isArray(v)||v.length>COURSES.links)return null
 const list=v.map(x=>{
  const name=cut(x?.name,80),url=cut(x?.url,601)
  if(url.length>600||!/^https:\/\/[^\s]+$/i.test(url)||!URL.canParse(url))return null
  const to=new URL(url)
  return to.username||to.password?null:{name:name||to.hostname,url:to.href}
 })
 return list.every(Boolean)?list:null
}
async function coursesApi(req,b,u,chats){
 if(!u)return send({},401)
 const key='libraries/courses-'+await digest(u)+'.json',write=req.method==='POST',none=()=>({links:[],names:[]})
 if(!write&&req.method!=='GET')return send({},405)
 if(!write)return send(await b.get(key).then(f=>f?.json())||none())
 if(req.headers.get('x-folio')!=='1'||!req.headers.get('content-type')?.startsWith('application/json')||req.headers.get('origin')&&req.headers.get('origin')!==new URL(req.url).origin)return send({},403)
 const raw=await req.text()
 if(raw.length>COURSES.bytes)return send({},413)
 let a
 try{a=JSON.parse(raw)}catch{return send({},400)}
 if(a?.op==='forget'){await b.delete(key);return send(none())}
 const code=courseCode(a?.code),title=cut(a?.title,200),list=a?.op==='links'&&code&&termRule.test(a.term)&&typeof a.rev==='string'?courseLinks(a.list):null
 if(!list&&!(a?.op==='name'&&sameText(title)&&(code||a.code==='')))return send({error:'invalid'},400)
 const people=await b.get('pilot-v1.json').then(f=>f?.json())
 if(!people?.profiles?.[u]||people.banned?.[u])return send({},403)
 if(await chats?.hit('courses:'+u,86400)>300)return send({error:'wait'},429)
 for(let i=0;i<5;i++){
  const old=await b.get(key),next=old?await old.json():none()
  if(list){
   const at=next.links.findIndex(x=>x.term===a.term&&x.code===code),prior=next.links[at]
   // The links of a course are never overwritten without being seen first.
   if((prior?.rev||'')!==a.rev)return send({error:'changed'},409)
   if(prior)next.links.splice(at,1)
   if(list.length)next.links.push({term:a.term,code,rev:crypto.randomUUID(),list})
  }else{
   next.names=next.names.filter(x=>sameText(x.title)!==sameText(title))
   if(code)next.names.push({title,code})
  }
  const text=JSON.stringify(next)
  if(next.links.length>COURSES.courses||next.names.length>COURSES.names||byteSize(text)>COURSES.total)return send({error:'full'},409)
  if(await b.put(key,text,{onlyIf:old?{etagMatches:old.etag}:{etagDoesNotMatch:'*'}}))return send(next)
 }
 return send({error:'changed'},409)
}

// What one student has to hand in: a deadline, and apart from it the time they want to work on it.
// Days and hours are those of Prague, like in the timetable and the exams.
const TASKS={max:200,bytes:4000,sources:['','moodle','teams','email','sis','other']}
function taskRecord(a,prior){
 const title=cut(a.title,120),course=a.course?courseCode(a.course):'',{day,time='',work='',minutes=60,source='',done=false}=a
 if(typeof day!=='string'||typeof time!=='string'||typeof work!=='string'||!title||a.course&&!course||!wholeCredits(minutes,5,720)||!TASKS.sources.includes(source)||typeof done!=='boolean')return null
 const until=examInstant(day+'T'+(time||'23:59')),workAt=work?examInstant(work):null
 // The work has to begin before the deadline.
 if(!until||Math.abs(until-Date.now())>63072000000||work&&(!workAt||workAt>=until))return null
 return {id:prior?.id||crypto.randomUUID(),rev:crypto.randomUUID(),title,course,day,time,until,work,workAt,minutes,source,done}
}
async function tasksApi(req,b,u,chats,bells){
 if(!u)return send({},401)
 const key='libraries/tasks-'+await digest(u)+'.json',write=req.method==='POST'
 if(!write&&req.method!=='GET')return send({},405)
 if(!write)return send(await b.get(key).then(f=>f?.json())||{tasks:[]})
 if(req.headers.get('x-folio')!=='1'||!req.headers.get('content-type')?.startsWith('application/json')||req.headers.get('origin')&&req.headers.get('origin')!==new URL(req.url).origin)return send({},403)
 const raw=await req.text()
 if(raw.length>TASKS.bytes)return send({},413)
 let a
 try{a=JSON.parse(raw)}catch{return send({},400)}
 if(a?.op==='forget'){await b.delete(key);await bells?.note(b,u).catch(e=>console.error('note',e.name));return send({tasks:[]})}
 if(!['save','remove'].includes(a?.op)||a.op==='remove'&&!a.id)return send({error:'invalid'},400)
 const people=await b.get('pilot-v1.json').then(f=>f?.json())
 if(!people?.profiles?.[u]||people.banned?.[u])return send({},403)
 if(await chats?.hit('tasks:'+u,86400)>600)return send({error:'wait'},429)
 for(let i=0;i<5;i++){
  const old=await b.get(key),{tasks}=old?await old.json():{tasks:[]},index=tasks.findIndex(x=>x.id===a.id),prior=tasks[index]
  // The same task is never overwritten from another device without being seen first.
  if(a.id&&prior?.rev!==a.rev||a.id&&!prior)return send({error:'changed'},409)
  if(a.op==='remove')tasks.splice(index,1)
  else{
   const next=taskRecord(a,prior)
   if(!next)return send({error:'invalid'},400)
   if(prior)tasks[index]=next
   else if(tasks.length>=TASKS.max)return send({error:'full'},409)
   else tasks.push(next)
  }
  if(await b.put(key,JSON.stringify({tasks}),{onlyIf:old?{etagMatches:old.etag}:{etagDoesNotMatch:'*'}})){
   await bells?.note(b,u).catch(e=>console.error('note',e.name))
   return send({tasks})
  }
 }
 return send({error:'changed'},409)
}

const entities={amp:'&',lt:'<',gt:'>',quot:'"',apos:"'",nbsp:' '}
const plain=s=>s.replace(/&(?:#(\d{1,7})|#x([\da-f]{1,6})|(\w+));/gi,(all,dec,hex,name)=>{
 if(name)return Object.hasOwn(entities,name.toLowerCase())?entities[name.toLowerCase()]:all
 const code=dec?+dec:parseInt(hex,16)
 return code&&code<=0x10ffff?String.fromCodePoint(code):all
})
// Menus of the university canteens, from the public page of Koleje a menzy. That page has no official
// API, so everything is checked and an older copy is kept in case it fails. Nobody's data is sent there.
// The way to read it comes from github.com/kasnerz/troja-lunch (Apache-2.0).
const MENZA={site:'https://kam-septim-fe.is.cuni.cz/webcarecanteenapiweb',fresh:1200000,stale:43200000,retry:60000,days:7}
let menzaCopy={at:0,next:0,data:null},menzaBusy=null
async function readMenza(){
 const ask=async(path,opts)=>{
  const res=await fetch(MENZA.site+path,{...opts,signal:AbortSignal.timeout(5000)})
  if(!res.ok)throw Error('Canteens '+res.status)
  return res.json()
 }
 const {sessionToken}=await ask('/core/1.0/sessionStart',{method:'POST'})
 const opts={headers:{'X-SESSION-TOKEN':sessionToken}},list=(await ask('/canteen/1.0/canteenList',opts)).filter(c=>Number.isInteger(c.id))
 const day=n=>new Date(Date.now()+n*86400000).toLocaleDateString('sv-SE',{timeZone:'Europe/Prague'})
 const boards=await ask('/canteen/1.0/menuBoard?canteenIds='+list.map(c=>c.id)+'&from='+day(0)+'&to='+day(MENZA.days),opts)
 const price=v=>typeof v==='number'&&v>=0?v:null
 return {canteens:list.map(c=>({id:c.id,name:cut(c.name,80),menu:(boards.find(b=>b.canteenId===c.id)?.menu||[])
  .filter(m=>/^\d{4}-\d\d-\d\d$/.test(m.date)&&m.product?.name)
  .map(m=>({day:m.date,kind:cut(m.name,60),soup:m.group==='Polévka',dish:cut(m.product.name,200),price:price(m.price),
   student:price(m.otherPrices?.find(o=>o.categoryKey==='student')?.price),kcal:price(m.product.nutritionalInfo?.energy?.totalKcal),
   allergens:(m.product.allergens||[]).map(a=>[cut(a.shortName,4),cut(a.longName,80)])}))
  .sort((a,b)=>a.day.localeCompare(b.day)||b.soup-a.soup||a.kind.localeCompare(b.kind,'cs',{numeric:true}))}))
  .sort((a,b)=>a.name.localeCompare(b.name,'cs'))}
}
async function menza(){
 if(Date.now()>=menzaCopy.next)await (menzaBusy??=readMenza().then(data=>{
  const at=Date.now()
  menzaCopy={at,next:at+MENZA.fresh,data:{...data,updated:at}}
 }).catch(e=>{
  console.error('menza',e.name)
  menzaCopy.next=Date.now()+MENZA.retry
 }).finally(()=>{menzaBusy=null}))
 return menzaCopy.data&&Date.now()-menzaCopy.at<MENZA.stale?send(menzaCopy.data):send({error:'menza'},502)
}
// UKAŽ can be slow with a new query and sometimes never answers, so a second request
// goes out while the first one waits. If neither helps, Crossref answers instead.
const PAPERS={again:5000,backup:7000,ukaz:13000,end:15500,keep:600000},catalogue=new Map()
async function firstAnswer(read,backup){
 const timers=[],stop=new AbortController(),began=Date.now()
 const until=(ms,early)=>new Promise(ok=>{timers.push(setTimeout(ok,Math.max(0,ms-(Date.now()-began))));early?.catch(ok)})
 const late=ms=>until(ms).then(()=>{throw Error('slow')})
 try{
  const one=read(stop.signal),two=until(PAPERS.again,one).then(()=>read(stop.signal))
  const main=Promise.any([one,two]);main.catch(()=>{})
  const other=backup&&until(PAPERS.backup,main).then(()=>backup(stop.signal));other?.catch(()=>{})
  try{return await Promise.race([main,late(PAPERS.ukaz)])}
  catch(e){if(!other)throw e;return {...await Promise.race([other,late(PAPERS.end)]),instead:'cross'}}
 }finally{timers.forEach(clearTimeout);stop.abort()}
}
async function papers(url){
 if(url.searchParams.get('src')==='menza')return menza()
 const q=cut(url.searchParams.get("q"),160),src=url.searchParams.get("src")==="cross",page=Math.min(99,Math.max(0,parseInt(url.searchParams.get("page"))||0)),f=Number(url.searchParams.get("field"))||0
 if(!q||![0,1,2].includes(f))return send({},400)
 const suggest=url.searchParams.get('suggest')==='1'
 if(suggest&&q.length<3)return send({total:0,rows:[]})
 const key=[src,f,page,suggest,q.toLowerCase()].join(' '),kept=catalogue.get(key)
 if(kept&&Date.now()-kept.at<PAPERS.keep)return send(kept.data)
 const from=cross=>signal=>askCatalogue(cross,{q,f,page,suggest},signal)
 let data
 try{data=await firstAnswer(from(src),!src&&!suggest&&!page?from(true):null)}catch{return send({},502)}
 if(!data.instead){
  catalogue.delete(key);catalogue.set(key,{at:Date.now(),data})
  if(catalogue.size>100)catalogue.delete(catalogue.keys().next().value)
 }
 return send(data)
}
async function askCatalogue(src,{q,f,page,suggest},signal){
 const endpoint=src?'https://api.crossref.org/works?':'https://cuni.primo.exlibrisgroup.com/primaws/rest/pub/pnxs?'
 // Without skipDelivery UKAŽ also checks where each paper is available. That takes about 8 seconds instead of 1.
 const params=src?{['query.'+['bibliographic','title','author'][f]]:q,filter:'type:journal-article',rows:15}:{vid:'420CKIS_INST:UKAZ',tab:'Everything',scope:'MyInst_and_CI',inst:'420CKIS_INST',lang:'cs',q:['any','title','creator'][f]+',contains,'+q,qInclude:'facet_rtype,exact,articles',limit:15,skipDelivery:'Y'}
 if(suggest)params[src?'rows':'limit']=4
 params.offset=page*15
 const res=await fetch(endpoint+new URLSearchParams(params),{headers:{Accept:'application/json'},signal})
 if(!res.ok)throw Error('catalogue '+res.status)
 const z=await res.json(),one=x=>plain((x?.[0]||'').split('$$')[0].replace(/<[^>]*>/g,' '))
 if(src)return {total:z.message['total-results'],rows:z.message.items.map(x=>({title:one(x.title)||x.DOI,author:plain(x.author?.map(a=>a.family||a.name).slice(0,6).join(', ')||''),year:x.issued?.['date-parts']?.[0]?.[0],doi:x.DOI,summary:one([x.abstract])}))}
 return {total:z.info.total,rows:(z.docs||[]).map(({pnx:x})=>({id:one(x.control.recordid),title:one(x.display.title),author:one(x.display.creator),year:one(x.addata?.risdate),doi:one(x.addata?.doi),summary:one(x.display.description)}))}
}
// Open pages ask for news in short requests: 200 means something changed, 204 nothing new.
async function news(url,version){
 const since=url.searchParams.get('since')
 if(!since||since.length>256)return send({},400)
 // Pages opened before 6.3.0 ask again at once, so they have to wait here.
 if(!url.searchParams.has('quick'))await new Promise(r=>setTimeout(r,20000))
 return new Response(null,{status:await version()===since?204:200,headers:{'cache-control':'private,no-store'}})
}
export default {async fetch(req,env){
 const url=new URL(req.url),path=url.pathname
 try{
 if(['/feed','/changes','/papers','/factor','/sessions','/shelf','/lessons','/credits','/exams','/semester','/courses','/tasks','/alerts','/account','/chats','/keys','/me'].includes(path)||path.startsWith('/photo/')){
  const uid=req.headers.get("oai-authenticated-user-id")
  const access=await gate(req,env,uid,path==='/factor')
  if(access instanceof Response)return access
  // The unread count travels with the feed, so the badge needs no requests of its own.
  const badge=async pending=>{
   const res=await pending
   if(env.CHATS)await env.CHATS.inbox(uid).then(inbox=>res.headers.set('x-folio-chats',inboxHeader(inbox))).catch(()=>{})
   return res
  }
  if(path==='/changes')return req.method==='GET'?await badge(news(url,()=>env.BUCKET.feedVersion())):send({},405)
  if(path==='/chats')return req.method==='GET'&&url.searchParams.has('since')&&env.CHATS?await news(url,async()=>inboxHeader(await env.CHATS.inbox(uid)).split(':')[0]):await chatApi(req,env.CHATS,env.BUCKET,uid,env.tell)
  if(path==='/sessions')return await env.revokeOthers()
  if(path==='/account')return await accountApi(req,env,uid)
  if(path==='/keys')return await keysApi(req,env)
  if(path==='/me')return send({code:env.seat?.(url.searchParams.get('seat')||'')||''})
  if(path==='/shelf')return await shelfApi(req,env.BUCKET,uid,env.CHATS)
  if(path==='/lessons')return await lessonsApi(req,env.BUCKET,uid,env.CHATS,env.BELLS)
  if(path==='/alerts')return await alertsApi(req,env.BUCKET,uid,env.CHATS,env.BELLS)
  if(path==='/exams')return await examsApi(req,env.BUCKET,uid,env.CHATS,env.BELLS)
  if(path==='/credits')return await creditsApi(req,env.BUCKET,uid,env.CHATS)
  if(path==='/semester')return await semesterApi(req,env.BUCKET,uid,env.CHATS)
  if(path==='/courses')return await coursesApi(req,env.BUCKET,uid,env.CHATS)
  if(path==='/tasks')return await tasksApi(req,env.BUCKET,uid,env.CHATS,env.BELLS)
  if(path==='/feed')return await badge(feed(req,env.BUCKET,uid,access.enabled,env.CHATS,env.tell,env.BELLS))
  if(path==='/papers')return await papers(url)
  return await media(env.BUCKET,path.slice(7),uid)
 }
 if(path==='/manifest.webmanifest')return new Response(JSON.stringify({name:"Folio Campus",short_name:"Folio",start_url:'/',scope:'/',display:'standalone',background_color:'#ffffff',theme_color:'#bd1030',icons:[192,512].map(n=>({src:'/'+n+'.png?v=dialog1',sizes:n+'x'+n,type:'image/png'}))}),{headers:{'Content-Type':'application/manifest+json'}})
 if(path==='/sw.js')return new Response(`self.addEventListener('fetch',()=>{})
self.addEventListener('notificationclick',event=>{
 event.notification.close()
 const {chat,open:to}=event.notification.data||{},page=/^#(?:lessons|week|exams|changes|event\\/[\\w-]{1,40})$/.test(to)?to:''
 if(!page&&(!chat||!/^[a-zA-Z0-9_+=-]{1,48}$/.test(chat)))return
 // An open Folio window comes forward and opens the right page itself, so a draft in it is never lost.
 event.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(list=>{
  const open=list.find(c=>new URL(c.url).pathname==='/api/campus')
  if(!open)return self.clients.openWindow('/api/campus'+(page||'#chat/'+chat))
  open.postMessage(page?{open:page}:{chat})
  return open.focus()
 }))
})
// A reminder. A later one of the same thing takes the place of the earlier one.
self.addEventListener('push',event=>{
 let m
 try{m=event.data.json()}catch{return}
 const left=Math.round((m.start-Date.now())/60000)
 event.waitUntil(self.registration.showNotification(m.title,{body:[left>0&&m.soon.replace('{n}',left),m.body].filter(Boolean).join(' · '),tag:'folio-'+(m.tag||'lesson'),renotify:true,icon:'/192.png',data:{open:m.open||'#lessons'}}))
})`,{headers:{'Content-Type':'application/javascript'}})
 if(path in icons && typeof icons[path]==='string')return new Response(Uint8Array.from(atob(icons[path]),c=>c.charCodeAt(0)),{headers:{'Content-Type':'image/png'}})
 if(path!=='/')return new Response('404',{status:404})
 return new Response(html,{headers:{'content-type':'text/html;charset=utf-8','cache-control':'private,no-store','referrer-policy':'no-referrer','X-Content-Type-Options':'nosniff','content-security-policy':shield??=policy(html)}})
 }catch{return send({error:'service'},503)}
}}
const icons={"/32.png": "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", "/180.png": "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", "/192.png": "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", "/512.png": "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"}

const html=`<!doctype html><html lang="cs"><meta charset=utf-8><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>Folio Campus</title><link rel="icon" sizes="32x32" href="/32.png?v=dialog1"><link rel="apple-touch-icon" href="/180.png?v=dialog1"><link rel="manifest" href="/manifest.webmanifest?v=dialog1"><meta name="theme-color" content="#f5f4fb">
<script id="theme">(()=>{
 const system=window.matchMedia?.('(prefers-color-scheme: dark)')
 window.folioTheme=()=>{
  let choice='';try{choice=localStorage.folioTheme}catch{}
  const dark=choice==='dark'||choice!=='light'&&!!system?.matches
  document.documentElement.dataset.theme=dark?'dark':'light'
  document.querySelector('meta[name=theme-color]').content=dark?'#110f1c':'#f5f4fb'
 }
 folioTheme();system?.addEventListener?.('change',folioTheme)
})()</script>
<script id="glass">(window.folioGlass=()=>{let on='';try{on=localStorage.folioGlass}catch{}on=on==='1';document.documentElement.toggleAttribute('data-glass',on);if(window.folioPanes)folioPanes();else if(on&&!document.getElementById('glassKit')){const s=document.createElement('script');s.id='glassKit';s.src='/glass.js';document.head.append(s)}})()</script>
<style>${style}</style><body><header><div><img src="/192.png?v=dialog1" alt=""><b>Folio <span>Campus</span><small class=beta>Beta</small></b><nav id="nav"></nav><select class="push" aria-label="Language" id="lang"></select><button id="inbox" data-a="chats" hidden></button><button class="profile" id="profile"></button></div></header>
<main><section id="main"><div id="folioLaunch" role="status"><div class="brand"><img src="/192.png?v=dialog1" alt=""><b>Folio <span>Campus</span></b><i class="loadTrack" role="progressbar" aria-label="Folio Campus"></i></div>${scene()}</div></section><aside class="right" id="right"></aside></main><dialog id="modal"></dialog><div id="tug" aria-hidden="true"><svg class="i" viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.4-5.7M20 3v4h-4"/></svg></div><div role="status" id="note"></div>
<script type="application/json" id="campusStrings">${JSON.stringify(campusStrings).replaceAll('<','\\u003c')}</script><script type="application/json" id="emptyArt">${JSON.stringify(art).replaceAll('<','\\u003c')}</script><script>(${client.toString()})(${alertPlan.toString()})</script></body></html>`
let shield
function client(alertPlan){
const faculties={"PedF": "Pedagogická fakulta", "FF": "Filozofická fakulta", "FSV": "Fakulta sociálních věd", "PF": "Právnická fakulta", "MFF": "Matematicko-fyzikální fakulta", "PřF": "Přírodovědecká fakulta", "FHS": "Fakulta humanitních studií", "FTVS": "Fakulta tělesné výchovy a sportu", "1LF": "1. lékařská fakulta", "2LF": "2. lékařská fakulta", "3LF": "3. lékařská fakulta", "LFP": "Lékařská fakulta v Plzni", "LFHK": "Lékařská fakulta v Hradci Králové", "FaF": "Farmaceutická fakulta v Hradci Králové", "KTF": "Katolická teologická fakulta", "ETF": "Evangelická teologická fakulta", "HTF": "Husitská teologická fakulta"}

const $=s=>document.getElementById(s),esc=x=>String(x??'').replace(/[<>"'&]/g,c=>({'<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;','&':'&amp;'}[c]))
// The sign-in page keeps the event from an invitation link here.
const sharedPost=sessionStorage.getItem('folioPost')
if(sharedPost&&!$('demomode')){
 sessionStorage.removeItem('folioPost')
 if(!location.hash&&/^[a-f0-9-]{36}(?:\/[a-f0-9-]{36})?$/.test(sharedPost))history.replaceState(null,'',location.pathname+location.search+'#post/'+sharedPost)
}
const invitation=sessionStorage.getItem('folioEvent')
if(invitation&&!$('demomode')){
 sessionStorage.removeItem('folioEvent')
 if(!location.hash)history.replaceState(null,'',location.pathname+location.search+'#event/'+invitation)
}
// So does the person from a QR code.
const stranger=sessionStorage.getItem('folioFriend')
if(stranger&&!$('demomode')){
 sessionStorage.removeItem('folioFriend')
 if(!location.hash)history.replaceState(null,'',location.pathname+location.search+'#u/'+stranger)
}
// The code from an invitation link waits here until the profile is saved.
const seat=location.hash.match(/^#moderator\/([a-f0-9]{32})$/)?.[1]
if(seat){sessionStorage.setItem('folioSeat',seat);history.replaceState(null,'',location.pathname+location.search)}
const joining=location.hash.match(/^#join\/([\w-]{4,40})$/)?.[1]
if(joining){sessionStorage.setItem('folioJoin',joining);history.replaceState(null,'',location.pathname+location.search)}
let lang=localStorage.folioLang||navigator.language.split('-')[0],scope=localStorage.folioScope??'uk',tab=route(),cat='all',state,opened=new Set(),busy=false,timer,query='',page=0,field=0,src='uk',found=null,pending=false
const languages={cs:"Čeština",ru:"Русский",en:"English",uk:"Українська",sk:"Slovenčina",de:"Deutsch",es:"Español",fr:"Français",pl:"Polski",zh:"中文"}
const dict={"keys": ["Vše", "Studium", "Akce", "Bazar", "Na kampusu", "Studentský pilot", "Co se děje na fakultě?", "Najdi spolužáky, sdílej poznámky a plánuj společné akce.", "Více", "Po ruce", "Folio v mobilu", "Jak přidat aplikaci", "Neoficiální prototyp. Přístup je omezený. Nezveřejňuj citlivé údaje ani cizí práce bez souhlasu.", "Můj profil", "Nástěnka", "Knihovna", "Uložené", "Menu", "Napsat", "Nastavení", "Upravit profil", "Správa banneru", "Instalace", "Co chceš sdílet?", "Banner", "Obnovit", "Příspěvky uložíš ikonou záložky.", "Začni první diskuzi", "Zatím tu nikdo nepsal. Vyber námět a uprav ho podle sebe.", "Studijní skupina", "Pozvánka na akci", "Líbí se mi", "Komentáře", "Uložit", "Nahlásit", "Smazat", "Přidat komentář", "Téma, autor nebo DOI", "Hledat", "Všechna pole", "Název", "Autor", "Hledat na UKAŽ", "Zdroj není dostupný. Vyzkoušej druhý katalog.", "Výsledky", "Sdílet", "Vyhledej článek a sdílej odkaz s ostatními. Přístup k plným textům může vyžadovat přihlášení UK.", "Přihlášení vypršelo. Přihlas se znovu.", "Limit pilotu nebo souběžná změna.", "Nepodařilo se spojit se serverem. Zkus to znovu.", "Potvrdit", "Zkontroluj pole a obrázek.", "Přezdívka v komunitě", "Nový příspěvek", "Text příspěvku", "Uvidí ho všichni s přístupem k pilotu.", "Banner na nástěnce", "Nadpis", "Popis", "Obrázek do 10 MB", "Bez obrázku", "Obnovit původní", "Jméno se změní i u starších příspěvků.", "Přidat na plochu", "Sdílet → Přidat na plochu", "Menu → Přidat na plochu", "Aplikace → Nainstalovat tento web jako aplikaci", "Hledám parťáky na přípravu k zápočtu z ", "Zveme vás na ", "Komentář", "Opravdu smazat?", "Moje fakulty", "Vytvořit profil", "Domovská fakulta", "Vyber fakultu", "Příspěvky budou označeny tvou fakultou. Výběr není ověřen univerzitou.", "Sledovat další fakulty", "Uložit profil", "Zrušit", "Fakulty", "Moje odběry"], "en": ["All", "Study", "Events", "Marketplace", "Campus", "Student pilot", "What’s happening on campus?", "Find classmates, share notes and plan events.", "More", "Quick links", "Folio on mobile", "How to install", "Private, unofficial pilot. Do not share sensitive data or other people’s work without permission.", "My profile", "Feed", "Library", "Saved", "Menu", "Post", "Settings", "Edit profile", "Manage banner", "Install", "What’s on your mind?", "Banner", "Refresh", "Use the bookmark icon to save posts.", "Start a discussion", "No posts yet. Choose a prompt and make it your own.", "Study group", "Event invitation", "Like", "Comments", "Save", "Report", "Delete", "Add comment", "Topic, author or DOI", "Search", "All fields", "Title", "Author", "Search UKAŽ", "Source unavailable. Try the other catalogue.", "Results", "Share", "Find a paper and post its link. Full text may require a UK login.", "Your session has expired. Sign in again.", "Pilot limit or concurrent update.", "Unable to connect. Please try again.", "Confirm", "Check the fields and image.", "Display name", "New post", "Post text", "Everyone in the pilot can see this.", "Feed banner", "Headline", "Description", "Image up to 10 MB", "Remove image", "Restore default", "Names also change on earlier posts.", "Add to Home Screen", "Share → Add to Home Screen", "Menu → Add to Home Screen", "Apps → Install this site as an app", "Looking for study partners for ", "Join us for ", "Comment", "Delete permanently?", "My faculties", "Create profile", "Home faculty", "Choose a faculty", "Posts show your faculty. The university does not verify this choice.", "Follow other faculties", "Save profile", "Cancel", "Faculties", "Following"], "uk": ["Усі", "Навчання", "Події", "Барахолка", "Кампус", "Студентський пілот", "Що нового на факультеті?", "Знаходь одногрупників, ділися конспектами й плануй зустрічі.", "Докладніше", "Швидкі посилання", "Folio на телефоні", "Як встановити", "Закритий неофіційний прототип. Не публікуй особисті дані та чужі роботи без згоди.", "Мій профіль", "Стрічка", "Бібліотека", "Збережене", "Меню", "Допис", "Налаштування", "Редагувати профіль", "Керування банером", "Встановлення", "Чим хочеш поділитися?", "Банер", "Оновити", "Зберігай дописи за допомогою закладки.", "Почни обговорення", "Дописів ще немає. Обери шаблон і доповни його.", "Навчальна група", "Запрошення на подію", "Подобається", "Коментарі", "Зберегти", "Поскаржитися", "Видалити", "Додати коментар", "Тема, автор або DOI", "Пошук", "Усі поля", "Назва", "Автор", "Шукати в UKAŽ", "Джерело недоступне. Спробуй інший каталог.", "Результати", "Поділитися", "Знайди статтю і поділися посиланням. Для повного тексту може знадобитися вхід через UK.", "Сеанс завершився. Увійди знову.", "Ліміт пілота або одночасна зміна.", "Немає зв’язку. Спробуй ще раз.", "Підтвердити", "Перевір поля та зображення.", "Ім’я в спільноті", "Новий допис", "Текст допису", "Побачать усі учасники пілота.", "Банер у стрічці", "Заголовок", "Опис", "Зображення до 10 МБ", "Прибрати зображення", "Повернути стандартний", "Ім’я зміниться й у старих дописах.", "Додати на головний екран", "Поділитися → На початковий екран", "Меню → Додати на головний екран", "Програми → Встановити сайт як програму", "Шукаю компанію для підготовки до заліку з ", "Запрошуємо на ", "Коментар", "Видалити назавжди?", "Мої факультети", "Створити профіль", "Мій факультет", "Обери факультет", "У дописах буде вказано факультет. Університет не перевіряє вибір.", "Підписки на інші факультети", "Зберегти профіль", "Скасувати", "Факультети", "Мої підписки"], "sk": ["Všetko", "Štúdium", "Podujatia", "Bazár", "Kampus", "Študentský pilot", "Čo sa deje na fakulte?", "Nájdi spolužiakov, zdieľaj poznámky a plánuj podujatia.", "Viac", "Rýchle odkazy", "Folio v mobile", "Ako nainštalovať", "Neverejný neoficiálny prototyp. Nezverejňuj citlivé údaje ani cudzie práce bez súhlasu.", "Môj profil", "Nástenka", "Knižnica", "Uložené", "Menu", "Napísať", "Nastavenia", "Upraviť profil", "Správa bannera", "Inštalácia", "Čo chceš zdieľať?", "Banner", "Obnoviť", "Príspevky uložíš ikonou záložky.", "Začni diskusiu", "Zatiaľ tu nikto nepísal. Vyber a uprav si námet.", "Študijná skupina", "Pozvánka", "Páči sa mi", "Komentáre", "Uložiť", "Nahlásiť", "Vymazať", "Pridať komentár", "Téma, autor alebo DOI", "Hľadať", "Všetky polia", "Názov", "Autor", "Hľadať v UKAŽ", "Zdroj nie je dostupný. Skús druhý katalóg.", "Výsledky", "Zdieľať", "Vyhľadaj článok a zdieľaj odkaz. Celý text môže vyžadovať prihlásenie UK.", "Prihlásenie vypršalo. Prihlás sa znova.", "Limit pilotu alebo súbežná zmena.", "Spojenie zlyhalo. Skús to znova.", "Potvrdiť", "Skontroluj polia a obrázok.", "Prezývka", "Nový príspevok", "Text príspevku", "Uvidia ho všetci účastníci pilotu.", "Banner na nástenke", "Nadpis", "Popis", "Obrázok do 10 MB", "Odstrániť obrázok", "Obnoviť pôvodný", "Meno sa zmení aj pri starších príspevkoch.", "Pridať na plochu", "Zdieľať → Pridať na plochu", "Menu → Pridať na plochu", "Aplikácie → Nainštalovať ako aplikáciu", "Hľadám spolužiakov na prípravu na zápočet z ", "Pozývame vás na ", "Komentár", "Naozaj vymazať?", "Moje fakulty", "Vytvoriť profil", "Domovská fakulta", "Vyber fakultu", "Príspevky zobrazia tvoju fakultu. Univerzita výber neoveruje.", "Sledovať ďalšie fakulty", "Uložiť profil", "Zrušiť", "Fakulty", "Moje odbery"], "de": ["Alle", "Studium", "Veranstaltungen", "Marktplatz", "Campus", "Studentisches Pilotprojekt", "Was gibt’s Neues?", "Finde Mitstudierende, teile Notizen und plane Treffen.", "Mehr", "Direktlinks", "Folio mobil", "Installation", "Privater, inoffizieller Prototyp. Keine sensiblen Daten oder fremden Arbeiten ohne Erlaubnis teilen.", "Mein Profil", "Beiträge", "Bibliothek", "Gemerkt", "Menü", "Schreiben", "Einstellungen", "Profil bearbeiten", "Banner verwalten", "Installation", "Was möchtest du teilen?", "Banner", "Aktualisieren", "Speichere Beiträge mit dem Lesezeichen.", "Diskussion starten", "Noch keine Beiträge. Wähle eine Vorlage aus.", "Lerngruppe", "Einladung", "Gefällt mir", "Kommentare", "Speichern", "Melden", "Löschen", "Kommentieren", "Thema, Autor oder DOI", "Suchen", "Alle Felder", "Titel", "Autor", "In UKAŽ suchen", "Quelle nicht verfügbar. Probiere den anderen Katalog.", "Ergebnisse", "Teilen", "Suche Artikel und teile Links. Volltexte können eine UK-Anmeldung erfordern.", "Sitzung abgelaufen. Melde dich erneut an.", "Limit oder gleichzeitige Änderung.", "Keine Verbindung. Versuche es erneut.", "Bestätigen", "Prüfe Felder und Bild.", "Anzeigename", "Neuer Beitrag", "Nachricht", "Für alle Teilnehmenden sichtbar.", "Banner", "Titel", "Beschreibung", "Bild bis 10 MB", "Bild entfernen", "Standard wiederherstellen", "Auch ältere Beiträge zeigen den neuen Namen.", "Zum Startbildschirm", "Teilen → Zum Home-Bildschirm", "Menü → Zum Startbildschirm", "Apps → Diese Website als App installieren", "Suche Lernpartner für ", "Einladung zu ", "Kommentar", "Endgültig löschen?", "Meine Fakultäten", "Profil erstellen", "Heimatfakultät", "Fakultät auswählen", "Beiträge zeigen deine Fakultät. Die Universität prüft diese Angabe nicht.", "Weitere Fakultäten abonnieren", "Profil speichern", "Abbrechen", "Fakultäten", "Abonniert"], "es": ["Todo", "Estudios", "Eventos", "Mercado", "Campus", "Piloto estudiantil", "¿Qué pasa en la facultad?", "Conoce a tus compañeros, comparte apuntes y organiza actividades.", "Más", "Enlaces rápidos", "Folio móvil", "Cómo instalar", "Prototipo privado no oficial. No publiques datos sensibles ni trabajos ajenos sin permiso.", "Mi perfil", "Muro", "Biblioteca", "Guardados", "Menú", "Publicar", "Ajustes", "Editar perfil", "Gestionar banner", "Instalación", "¿Qué quieres compartir?", "Banner", "Actualizar", "Usa el marcador para guardar publicaciones.", "Inicia una conversación", "No hay publicaciones todavía. Elige una plantilla y edítala.", "Grupo de estudio", "Invitación", "Me gusta", "Comentarios", "Guardar", "Denunciar", "Eliminar", "Añadir comentario", "Tema, autor o DOI", "Buscar", "Todos los campos", "Título", "Autor", "Buscar en UKAŽ", "Fuente no disponible. Prueba el otro catálogo.", "Resultados", "Compartir", "Busca un artículo y comparte su enlace. El texto completo puede requerir acceso UK.", "La sesión ha caducado. Inicia sesión de nuevo.", "Límite del piloto o cambio simultáneo.", "Sin conexión. Inténtalo otra vez.", "Confirmar", "Revisa los campos y la imagen.", "Nombre visible", "Nueva publicación", "Texto", "Visible para todos los participantes.", "Banner del muro", "Título", "Descripción", "Imagen hasta 10 MB", "Quitar imagen", "Restaurar original", "El nombre cambiará en publicaciones anteriores.", "Añadir a inicio", "Compartir → Añadir a inicio", "Menú → Añadir a inicio", "Aplicaciones → Instalar este sitio como aplicación", "Busco compañeros para estudiar ", "Te invitamos a ", "Comentario", "¿Eliminar definitivamente?", "Mis facultades", "Crear perfil", "Mi facultad", "Elige una facultad", "Tus publicaciones mostrarán tu facultad. La universidad no verifica esta elección.", "Seguir otras facultades", "Guardar perfil", "Cancelar", "Facultades", "Siguiendo"], "fr": ["Tout", "Études", "Événements", "Marché", "Campus", "Projet étudiant", "Quoi de neuf à la fac ?", "Rencontre tes camarades, partage tes notes et organise des activités.", "Plus", "Liens utiles", "Folio mobile", "Installation", "Prototype privé non officiel. Ne publie pas de données sensibles ni de travaux sans autorisation.", "Mon profil", "Fil", "Bibliothèque", "Favoris", "Menu", "Publier", "Paramètres", "Modifier le profil", "Gérer la bannière", "Installation", "Que souhaites-tu partager ?", "Bannière", "Actualiser", "Utilise le marque-page pour enregistrer un message.", "Lance la discussion", "Aucune publication. Choisis un modèle et adapte-le.", "Groupe de travail", "Invitation", "J’aime", "Commentaires", "Enregistrer", "Signaler", "Supprimer", "Commenter", "Sujet, auteur ou DOI", "Chercher", "Tous les champs", "Titre", "Auteur", "Chercher sur UKAŽ", "Source indisponible. Essaie l’autre catalogue.", "Résultats", "Partager", "Recherche un article et partage son lien. Le texte intégral peut nécessiter un compte UK.", "Session expirée. Reconnecte-toi.", "Limite du pilote ou modification simultanée.", "Connexion impossible. Réessaie.", "Confirmer", "Vérifie les champs et l’image.", "Pseudo", "Nouvelle publication", "Texte", "Visible par les participants au projet.", "Bannière du fil", "Titre", "Description", "Image de 10 Mo maximum", "Retirer l’image", "Rétablir l’original", "Le nom changera aussi sur les anciens messages.", "Ajouter à l’accueil", "Partager → Sur l’écran d’accueil", "Menu → Ajouter à l’accueil", "Applications → Installer ce site comme application", "Je cherche des personnes pour réviser ", "Invitation à ", "Commentaire", "Supprimer définitivement ?", "Mes facultés", "Créer un profil", "Ma faculté", "Choisis une faculté", "Ta faculté figure sur tes messages. L’université ne vérifie pas ce choix.", "Suivre d’autres facultés", "Enregistrer", "Annuler", "Facultés", "Abonnements"], "pl": ["Wszystko", "Studia", "Wydarzenia", "Giełda", "Kampus", "Pilotaż studencki", "Co nowego na wydziale?", "Poznaj innych studentów, udostępniaj notatki i planuj spotkania.", "Więcej", "Przydatne linki", "Folio na telefonie", "Jak zainstalować", "Prywatny prototyp nieoficjalny. Nie publikuj danych wrażliwych ani cudzych prac bez zgody.", "Mój profil", "Tablica", "Biblioteka", "Zapisane", "Menu", "Napisz", "Ustawienia", "Edytuj profil", "Zarządzaj banerem", "Instalacja", "Co chcesz udostępnić?", "Baner", "Odśwież", "Zapisz post za pomocą zakładki.", "Rozpocznij dyskusję", "Brak postów. Wybierz szablon i uzupełnij go.", "Grupa naukowa", "Zaproszenie", "Lubię to", "Komentarze", "Zapisz", "Zgłoś", "Usuń", "Dodaj komentarz", "Temat, autor lub DOI", "Szukaj", "Wszystkie pola", "Tytuł", "Autor", "Szukaj w UKAŽ", "Źródło niedostępne. Spróbuj drugiego katalogu.", "Wyniki", "Udostępnij", "Znajdź artykuł i udostępnij link. Pełny tekst może wymagać logowania UK.", "Sesja wygasła. Zaloguj się ponownie.", "Limit pilotażu lub równoczesna zmiana.", "Brak połączenia. Spróbuj ponownie.", "Potwierdź", "Sprawdź pola i obraz.", "Pseudonim", "Nowy post", "Treść posta", "Widzą go wszyscy uczestnicy pilotażu.", "Baner tablicy", "Nagłówek", "Opis", "Obraz do 10 MB", "Usuń obraz", "Przywróć domyślny", "Nazwa zmieni się też przy starszych postach.", "Dodaj do ekranu głównego", "Udostępnij → Do ekranu głównego", "Menu → Dodaj do ekranu głównego", "Aplikacje → Zainstaluj jako aplikację", "Szukam osób do nauki do zaliczenia z ", "Zapraszamy na ", "Komentarz", "Usunąć na stałe?", "Moje wydziały", "Utwórz profil", "Mój wydział", "Wybierz wydział", "Posty zawierają nazwę wydziału. Uczelnia nie weryfikuje wyboru.", "Obserwuj inne wydziały", "Zapisz profil", "Anuluj", "Wydziały", "Obserwowane"], "zh": ["全部", "学习", "活动", "二手市场", "校园", "学生试点", "学院有什么新鲜事？", "认识同学、分享笔记、组织活动。", "更多", "常用链接", "手机版 Folio", "安装指南", "非官方内部试用版。请勿未经许可发布敏感信息或他人作品。", "我的资料", "动态", "图书馆", "收藏", "菜单", "发布", "设置", "编辑资料", "管理横幅", "安装", "想分享什么？", "横幅", "刷新", "点击书签图标收藏帖子。", "发起讨论", "还没有帖子。请选择模板并编辑。", "学习小组", "活动邀请", "喜欢", "评论", "收藏", "举报", "删除", "发表评论", "主题、作者或 DOI", "搜索", "所有字段", "标题", "作者", "在 UKAŽ 搜索", "该来源暂不可用，请尝试另一个目录。", "结果", "分享", "搜索论文并分享链接。阅读全文可能需要登录大学账号。", "登录已过期，请重新登录。", "试点容量已满或存在并发更改。", "连接失败，请重试。", "确认", "请检查输入内容和图片。", "昵称", "新帖子", "帖子内容", "所有试点参与者均可见。", "动态横幅", "标题", "描述", "图片不超过 10 MB", "删除图片", "恢复默认", "历史帖子的昵称也会更新。", "添加到主屏幕", "分享 → 添加到主屏幕", "菜单 → 添加到主屏幕", "应用 → 将此网站安装为应用", "寻找复习伙伴，科目为 ", "邀请你参加 ", "评论", "确认永久删除？", "我的学院", "创建资料", "所属学院", "请选择学院", "帖子会显示你的学院。大学不验证此选项。", "关注其他学院", "保存资料", "取消", "学院", "我的关注"]}
if(!Object.hasOwn(languages,lang))lang="en"
const strings=JSON.parse($('campusStrings').textContent)
const word=key=>strings[key][lang]||strings[key].en
const t=(cz,r)=>lang==='cs'?cz:lang==='ru'?r:dict[lang][dict.keys.indexOf(cz)]||cz
function languageNames(){
 const names={...languages}
 if(lang==='en')Object.assign(names,{ru:'Russian',uk:'Ukrainian'})
 if(lang==='cs')Object.assign(names,{ru:'Ruština',uk:'Ukrajinština'})
 $('lang').innerHTML=Object.entries(names).map(([k,v])=>'<option value="'+k+'">'+v+'</option>').join('')
$('lang').value=lang
}
languageNames()
const paths={columns:'M3 5H21V20H3ZM9 5V20M15 5V20M3 11H9M9 15H15M15 10H21',check:'M5 12.500L10 17.500L19 7',clock:'M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18M12 7V12L15.500 14.500',exam:'M5 3H15L19 7V21H5ZM15 3V7H19M8 14L11 17L16 11',bell:'M18 9a6 6 0 0 0-12 0c0 6-3 6-3 8h18c0-2-3-2-3-8M10 20a2 2 0 0 0 4 0',silent:'M3 3l18 18M6 9c0 6-3 6-3 8h14M9 4a6 6 0 0 1 9 5l1 5M10 20a2 2 0 0 0 4 0',attach:'M20 11 11 20a6 6 0 0 1-8-8L13 2a4 4 0 0 1 6 6L9 18a2 2 0 0 1-3-3L16 5',tack:'M9 3h10v2h-1l-1 6 3 3v1H8v-1l3-3-1-6H9zM14 15v7',send:'M12 15V3M7 8L12 3L17 8M5 12V19A2 2 0 0 0 7 21H17A2 2 0 0 0 19 19V12',menza:'M7 11V21M4 3V8A3 3 0 0 0 10 8V3M7 3V8M17 21V3Q13 6 13 14H17',folder:'M3 6A2 2 0 0 1 5 4H9L12 7H19A2 2 0 0 1 21 9V18A2 2 0 0 1 19 20H5A2 2 0 0 1 3 18Z',bubble:'M4 4H20A2 2 0 0 1 22 6V15A2 2 0 0 1 20 17H11L6 21V17H4A2 2 0 0 1 2 15V6A2 2 0 0 1 4 4Z',all:'M4 4H10V10H4ZM14 4H20V10H14ZM4 14H10V20H4ZM14 14H20V20H14Z',life:'M5 9H17V15A5 5 0 0 1 12 20H10A5 5 0 0 1 5 15ZM17 10H18.5A2.5 2.5 0 0 1 18.5 15H17M9 3V6M13 3V6',mine:'M14 8A4 4 0 1 1 6 8A4 4 0 1 1 14 8M2 21V19Q2 14 10 14Q12 14 13 14.5M14 19L17 22L22 16',x:'M6 6L18 18M18 6L6 18',search:'M18 10A8 8 0 1 1 2 10A8 8 0 1 1 18 10M16 16L22 22',marketBag:'M5 8H19L21 21H3ZM9 10V6A3 3 0 0 1 15 6V10',camera:'M3 7H7L9 4H15L17 7H21V20H3ZM16 13A4 4 0 1 1 8 13A4 4 0 1 1 16 13',account:'M16 8A4 4 0 1 1 8 8A4 4 0 1 1 16 8M4 21V19Q4 14 12 14T20 19V21Z',up:'M5 15L12 8L19 15',down:'M5 9L12 16L19 9',poll:'M4 20V12M12 20V4M20 20V9',pen:'M4 16L16 4L20 8L8 20H4ZM13 7L17 11',campus:'M3 5H21V21H3ZM7 3V7M17 3V7M3 10H21M8 15H11M14 15H16',event:'M2 6H22V10A2 2 0 0 0 22 14V18H2V14A2 2 0 0 0 2 10ZM15 6V18',study:'M2 5Q8 3 12 7Q16 3 22 5V20Q16 18 12 21Q8 18 2 20ZM12 7V21',group:'M3 21V18Q3 14 9 14T15 18V21M13 8A4 4 0 1 1 5 8A4 4 0 1 1 13 8M16 5Q22 8 16 11M18 15Q22 16 21 21',feed:"M3 10 12 3 21 10V21H15V14H9V21H3Z",saved:"M6 3H18V21L12 17 6 21Z",lib:"M3 4H9Q12 4 12 7Q12 4 15 4H21V19H15Q12 19 12 21Q12 19 9 19H3Z M12 7V21",add:"M4 12H20M12 4V20",heart:"M12 21 4 13C-3 5 7 0 12 7C17 0 27 5 20 13Z",chat:"M4 4H20V17H11L5 21V17H4Z",more:"M4 6H20M4 12H20M4 18H20",trash:"M4 6H20M9 6V3H15V6M6 6L7 21H17L18 6",flag:"M5 22V3H19L16 8 19 13H5",refresh:"M20 5V11H14M20 11A8 8 0 1 0 19 17"}
const icon=k=>`<svg class=i viewBox="0 0 24 24" aria-hidden=true><path d="${paths[k]}"/></svg>`
const star=(x,y,k=1)=>`<path class=twinkle d="M${x} ${y-8*k}l${2.4*k} ${5.6*k} ${5.6*k} ${2.4*k}-${5.6*k} ${2.4*k}-${2.4*k} ${5.6*k}-${2.4*k}-${5.6*k}-${5.6*k}-${2.4*k} ${5.6*k}-${2.4*k}z"/>`
const drawings={
 exam:'<g class=floatB opacity=".4"><rect x="16" y="10" width="42" height="54" rx="7" transform="rotate(-9 37 37)"/></g><g class=floatA><rect stroke="var(--line,var(--kb))" stroke-width="3" x="27" y="8" width="44" height="57" rx="7"/><path fill="none" stroke="var(--line,var(--kb))" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" d="M35 24l4 4 7-8M54 25h9M35 42l4 4 7-8M54 43h9M36 56h16"/></g>'+star(83,14,.8),
 group:'<g class=floatB opacity=".4"><circle cx="24" cy="30" r="10"/><path d="M6 64a18 19 0 0 1 36 0z"/><circle cx="72" cy="30" r="10"/><path d="M54 64a18 19 0 0 1 36 0z"/></g><g class=floatA stroke="var(--line,var(--kb))" stroke-width="4"><path d="M23 70a25 25 0 0 1 50 0z"/><circle cx="48" cy="27" r="14"/></g>',
 study:'<g class=floatA><path d="M48 24Q34 13 10 17V60Q34 56 48 67Z"/><path opacity=".5" d="M48 24Q62 13 86 17V60Q62 56 48 67Z"/><path fill="none" stroke="var(--line,var(--kb))" stroke-width="3" stroke-linecap="round" d="M19 29q11-1 20 4M19 40q11-1 20 4M58 33q9-5 19-4M58 44q9-5 19-4"/></g>'+star(66,9)+star(82,6,.55),
 event:'<g class=floatA><g transform="rotate(-9 48 40)"><path d="M12 20h72a5 5 0 0 1 5 5v8a7 7 0 0 0 0 14v8a5 5 0 0 1-5 5H12a5 5 0 0 1-5-5v-8a7 7 0 0 0 0-14v-8a5 5 0 0 1 5-5z"/><path fill="none" stroke="var(--line,var(--kb))" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 7" d="M64 27v28"/><path fill="var(--line,var(--kb))" d="M36 27l4 9 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z"/></g></g><g opacity=".5"><circle class=twinkle cx="12" cy="8" r="3"/><circle class=twinkle cx="88" cy="70" r="3"/></g>'+star(78,8,.7),
 chat:'<path class=floatB opacity=".4" d="M48 30h36a8 8 0 0 1 8 8v16a8 8 0 0 1-8 8h-2v9l-11-9H48a8 8 0 0 1-8-8V38a8 8 0 0 1 8-8z"/><g class=floatA><path stroke="var(--line,var(--kb))" stroke-width="3" d="M12 5h46a9 9 0 0 1 9 9v19a9 9 0 0 1-9 9H30L18 53V42h-6a9 9 0 0 1-9-9V14a9 9 0 0 1 9-9z"/><g class=typing fill="var(--line,var(--kb))"><circle cx="22" cy="24" r="4"/><circle cx="35" cy="24" r="4"/><circle cx="48" cy="24" r="4"/></g></g>',
 saved:'<rect class=floatB opacity=".4" x="14" y="14" width="54" height="46" rx="8" transform="rotate(-10 40 38)"/><g class=floatA><rect stroke="var(--line,var(--kb))" stroke-width="3" x="28" y="14" width="56" height="50" rx="8"/><path fill="none" stroke="var(--line,var(--kb))" stroke-width="4" stroke-linecap="round" d="M38 42h34M38 52h22"/><path fill="var(--line,var(--kb))" d="M60 13h14v22l-7-5-7 5z"/></g>',
 lib:'<rect opacity=".4" x="4" y="66" width="88" height="5" rx="2.5"/><rect x="14" y="20" width="14" height="44" rx="3"/><rect opacity=".6" x="31" y="10" width="13" height="54" rx="3"/><g class=lean><rect x="50" y="16" width="14" height="49" rx="3" transform="rotate(-13 57 64)"/></g><rect opacity=".6" x="70" y="26" width="14" height="38" rx="3"/><path stroke="var(--line,var(--kb))" stroke-width="3" d="M14 30h14M31 22h13M70 36h14"/>'+star(78,10,.8),
 market:'<g class=floatB opacity=".4"><path d="M58 30h26l4 36H54z"/></g><g class=floatA><path d="M16 24h44l5 43H11z"/><path fill="none" stroke="var(--kf)" stroke-width="4" stroke-linecap="round" d="M27 32v-12a11 11 0 0 1 22 0v12"/><path fill="none" stroke="var(--line,var(--kb))" stroke-width="4" stroke-linecap="round" d="M28 45q10 11 20 0"/></g>'+star(78,9)+star(90,19,.5),
 search:'<g class=floatA><circle cx="42" cy="32" r="20" fill="none" stroke="currentColor" stroke-width="8"/><path stroke="currentColor" stroke-width="9" stroke-linecap="round" d="M58 48l16 16"/></g>'+star(76,14)
}
const draw=k=>`<svg class=drawing viewBox="0 0 96 72" aria-hidden=true>${drawings[k]}</svg>`
// A person in a quiet moment instead of an icon: the screen is empty, not broken.
const people=JSON.parse($('emptyArt').textContent)
const blank=k=>`<span class="blank tone-${k}"><svg viewBox="0 0 640 480" aria-hidden=true>${people[k]||people.study}</svg></span>`
// Screen readers and voice control need the visible words too, not only the hint.
const btn=(a,label,k='',cls='',hint='')=>`<button type=button data-a="${a}" class="${cls}" title="${esc(hint||label)}" aria-label="${esc(hint&&label&&!hint.includes(label)?hint+': '+label:hint||label)}">${k?icon(k):''}${esc(label)}</button>`
const toggle=(on,html)=>html.replace('<button ','<button aria-pressed="'+!!on+'" ')
const link=(url,txt)=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(txt)}</a>`
const labels=()=>({all:t('Vše','Все'),study:t('Studium','Учёба'),events:t('Akce','События'),market:t('Bazar','Барахолка'),life:word('life')})

// Every topic has its own picture, in the filters and where nothing was found.
const topicIcons={all:'all',study:'study',events:'event',event:'event',market:'marketBag',life:'life',group:'group',mine:'mine',exam:'exam'}

const words={
 ru:'О себе|Загрузить фото|Убрать фото|Соцсети|Имя пользователя без @|История|Новая история|Фото или текст на 24 часа|Двухфакторная защита|Включить|Отключить|Заблокировать|Код из приложения или резервный код|Сканируй QR в приложении-аутентификаторе или введи ключ вручную. Сохрани одноразовый резервный код отдельно.|Резервный код|Неверный код или код уже использован. Попробуй новый.|Слишком много попыток. Подожди 5 минут.|Код из приложения|Видно участникам Folio|Фото до 10 МБ|Профиль|Укажи ник, а не адрес страницы|Следующая|Предыдущая',
 cs:'O mně|Nahrát fotku|Odebrat fotku|Sociální sítě|Uživatelské jméno bez @|Příběh|Nový příběh|Fotka nebo text na 24 hodin|Dvoufázové ověření|Zapnout|Vypnout|Zamknout|Kód z aplikace nebo záložní kód|Naskenuj QR v ověřovací aplikaci nebo zadej klíč ručně. Jednorázový záložní kód ulož zvlášť.|Záložní kód|Kód je neplatný nebo již použitý. Zkus nový.|Příliš mnoho pokusů. Počkej 5 minut.|Kód z aplikace|Viditelné pro účastníky Folio|Fotka do 10 MB|Profil|Zadej jméno místo adresy stránky|Další|Předchozí',
 uk:'Про мене|Завантажити фото|Прибрати фото|Соцмережі|Нік без @|Історія|Нова історія|Фото або текст на 24 години|Двофакторний захист|Увімкнути|Вимкнути|Заблокувати|Код із застосунку або резервний код|Відскануй QR у застосунку для автентифікації або введи ключ вручну. Збережи одноразовий резервний код окремо.|Резервний код|Невірний або використаний код. Спробуй новий.|Забагато спроб. Зачекай 5 хвилин.|Код із застосунку|Видно учасникам Folio|Фото до 10 МБ|Профіль|Введи нік замість адреси|Далі|Назад',
 en:'About me|Upload photo|Remove photo|Social links|Username without @|Story|New story|Photo or text for 24 hours|Two-factor authentication|Enable|Disable|Lock|Authenticator or recovery code|Scan the QR code in your authenticator app or enter the key manually. Store the one-time recovery code separately.|Recovery code|Invalid or previously used code. Try a new code.|Too many attempts. Wait 5 minutes.|Authenticator code|Visible to Folio members|Photo up to 10 MB|Profile|Enter a username, not a URL|Next|Previous',
 de:'Über mich|Foto hochladen|Foto entfernen|Soziale Medien|Nutzername ohne @|Story|Neue Story|Foto oder Text für 24 Stunden|Zwei-Faktor-Authentifizierung|Aktivieren|Deaktivieren|Sperren|App- oder Wiederherstellungscode|QR-Code in der Authenticator-App scannen oder Schlüssel eingeben. Einmaligen Ersatzcode getrennt aufbewahren.|Ersatzcode|Code ungültig oder bereits verwendet.|Zu viele Versuche. Warte 5 Minuten.|App-Code|Für Mitglieder sichtbar|Foto bis 10 MB|Profil|Nutzernamen statt URL eingeben|Weiter|Zurück',
 es:'Sobre mí|Subir foto|Quitar foto|Redes sociales|Usuario sin @|Historia|Nueva historia|Foto o texto durante 24 horas|Autenticación en dos pasos|Activar|Desactivar|Bloquear|Código de la aplicación o de recuperación|Escanea el QR con tu autenticador o introduce la clave. Guarda el código de recuperación de un solo uso por separado.|Código de recuperación|Código incorrecto o usado.|Demasiados intentos. Espera 5 minutos.|Código de la aplicación|Visible para miembros de Folio|Foto hasta 10 MB|Perfil|Escribe tu usuario sin URL|Siguiente|Anterior',
 fr:'À propos|Ajouter une photo|Retirer la photo|Réseaux sociaux|Pseudo sans @|Story|Nouvelle story|Photo ou texte pendant 24 h|Authentification à deux facteurs|Activer|Désactiver|Verrouiller|Code de l’application ou de secours|Scanne le QR dans ton application ou saisis la clé. Garde le code de secours à usage unique à part.|Code de secours|Code incorrect ou déjà utilisé.|Trop de tentatives. Attends 5 minutes.|Code de l’application|Visible par les membres|Photo de 10 Mo max.|Profil|Saisis ton pseudo sans URL|Suivant|Précédent',
 sk:'O mne|Nahrať fotku|Odstrániť fotku|Sociálne siete|Meno bez @|Príbeh|Nový príbeh|Fotka alebo text na 24 hodín|Dvojfaktorové overenie|Zapnúť|Vypnúť|Zamknúť|Kód z aplikácie alebo záložný kód|Naskenuj QR v aplikácii alebo zadaj kľúč ručne. Jednorazový záložný kód ulož osobitne.|Záložný kód|Neplatný alebo použitý kód.|Príliš veľa pokusov. Počkaj 5 minút.|Kód z aplikácie|Viditeľné pre členov Folio|Fotka do 10 MB|Profil|Zadaj meno bez URL|Ďalej|Späť',
 pl:'O mnie|Dodaj zdjęcie|Usuń zdjęcie|Media społecznościowe|Nazwa bez @|Relacja|Nowa relacja|Zdjęcie lub tekst na 24 godziny|Weryfikacja dwuetapowa|Włącz|Wyłącz|Zablokuj|Kod aplikacji lub kod zapasowy|Zeskanuj QR w aplikacji lub wpisz klucz. Zapisz osobno jednorazowy kod zapasowy.|Kod zapasowy|Nieprawidłowy lub użyty kod.|Za dużo prób. Odczekaj 5 minut.|Kod aplikacji|Widoczne dla uczestników|Zdjęcie do 10 MB|Profil|Podaj nazwę bez URL|Dalej|Wstecz',
 zh:'个人简介|上传照片|删除照片|社交账号|用户名（不含 @）|动态故事|新故事|照片或文字保留24小时|双重验证|开启|关闭|锁定|验证器或恢复码|用验证器扫描二维码或手动输入密钥。请单独保存一次性恢复码。|恢复码|验证码无效或已使用。|尝试次数过多，请等待5分钟。|验证器代码|Folio 成员可见|照片不超过10 MB|个人资料|请输入用户名，不要输入网址|下一个|上一个'
}
const w=i=>words[lang].split('|')[i]
// Simple drawings of our own, only to tell the networks apart.
const marks={
 instagram:'<rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="3.7"/><circle cx="16.6" cy="7.400" r=".9" fill="currentColor" stroke="none"/>',
 tiktok:'<path d="M13.500 4v10.800a3.700 3.700 0 1 1-3.700-3.700M13.500 4c.3 2.800 2.200 4.600 5 4.800"/>',
 facebook:'<path d="M16 4.500h-1.500a3.500 3.500 0 0 0-3.500 3.500v12M8 12h7"/>',
 snapchat:'<path d="M12 4c2.800 0 4.500 2 4.500 4.700v2.100l2 .8-1.700 1.700c.6 1.500 1.700 2.400 3.200 2.800-.7 1-1.900 1.200-3.100 1.400-.8 1.500-2 .9-3 1.300-.6.3-1.100 1-1.900 1s-1.300-.7-1.900-1c-1-.4-2.200.2-3-1.300-1.200-.2-2.400-.4-3.100-1.400 1.500-.4 2.600-1.300 3.200-2.800L5.500 11.600l2-.8V8.700C7.500 6 9.200 4 12 4Z"/>'
}
const socialMark=k=>`<span class="socialMark on-${k}"><svg viewBox="0 0 24 24" aria-hidden=true>${marks[k]}</svg></span>`
const networks={instagram:['Instagram','https://www.instagram.com/'],tiktok:['TikTok','https://www.tiktok.com/@'],facebook:['Facebook','https://www.facebook.com/'],snapchat:['Snapchat','https://www.snapchat.com/add/']}
let locked=false,expiry,storyTimer
const blobs=new Map(),asked=new Map()
function clearMedia(){for(const url of blobs.values())URL.revokeObjectURL(url);blobs.clear();asked.clear()}
function rememberDestination(){
 if(eventKey())sessionStorage.setItem('folioEvent',eventKey())
 if(personLink())sessionStorage.setItem('folioFriend',location.hash.slice(3))
 if(location.hash.startsWith('#post/'))sessionStorage.setItem('folioPost',location.hash.slice(6))
}
async function api(url,opts={}){
 const ticket=sessionStorage.getItem('folioProof')
 const res=await fetch('/api/campus?op=app&path='+encodeURIComponent(url),{...opts,headers:{...opts.headers,...(ticket?{'x-folio-ticket':ticket}:{})}})
 if(res.status===401&&url==='/feed'){rememberDestination();location.replace('/')}
 if(url==='/feed'||url.startsWith('/changes'))noteChats({url:'feed',headers:res.headers})
 if(res.status===428)lockUI()
 return res
}
async function loadPhotos(){
 const ids=new Set([...document.querySelectorAll('img[data-photo]')].map(img=>img.dataset.photo))
 for(const id of ids){
  if(!id)continue
  let url=blobs.get(id)
  if(!url){
   // The page changes often and every change comes here. A picture on its way is not asked for twice, a missing one waits a minute.
   if(asked.get(id)>Date.now())continue
   asked.set(id,Date.now()+60000)
   try{const response=await api('/photo/'+id);if(!response.ok)continue
   const blob=await response.blob();if(locked)continue
   url=URL.createObjectURL(blob);blobs.set(id,url);asked.delete(id)}catch{continue}
  }
  for(const img of document.querySelectorAll('img[data-photo="'+id+'"]'))if(img.src!==url)img.src=url
 }
}
const watchPhotos=new MutationObserver(()=>{if(!locked)loadPhotos()})
watchPhotos.observe(document.body,{childList:true,subtree:true})
window.addEventListener('online',()=>{asked.clear();if(!locked)loadPhotos()})
const pic=(id,cls='')=>`<img class="${cls}" alt="" ${id.startsWith('data:image/jpeg;base64,')?'src="'+esc(id)+'"':'data-photo="'+esc(id)+'"'}>`
const initials=n=>{const parts=(n||'UK').trim().split(/\s+/);return (parts.length>1?[parts[0],parts.at(-1)].map(x=>Array.from(x)[0]).join(''):Array.from(parts[0]).slice(0,2).join('')).toUpperCase()}
const avatar=(n,photo=state?.profile?.photo)=>`<span class="avatar shade${[...String(n||'')].reduce((a,c)=>a+c.codePointAt(0),0)%6}">${esc(initials(n))}${photo?pic(photo):''}</span>`
function author(i){
 const a=state.authors[i]
 return `<button type=button class=person data-a="person:${i}">${avatar(a.name,a.photo)}<b>${esc(a.name)}</b></button>`
}
// The start screen already holds the drawing of the bridge.
const bridgeArt=document.querySelector('#folioLaunch svg')?.outerHTML||''
const accountArt=`<div class=accountCover aria-hidden=true><svg viewBox="0 0 310 100" preserveAspectRatio="xMaxYMax slice"><circle cx="238" cy="57" r="44" fill="#f9d39c"/><path fill="#483364" d="M0 94L105 61L143 74L195 46L230 74L278 59L310 70V100H0Z"/><g fill="#1f254a"><path d="M113 100V75L150 57L188 75V100M188 100V56L201 38L215 56V100M219 100V72H310V100"/><path d="M197 45V31L201 12L205 31V45M228 70L267 51L306 70Z"/></g><path stroke="#f8c78c" stroke-width="6" stroke-dasharray="6 8" d="M128 81H183M128 94H183M228 82H310M228 95H310"/><circle cx="201" cy="61" r="5" fill="#f8c78c"/><path d="M198 100V78Q201 71 204 78V100" fill="#f8c78c"/></svg></div>`
const acctText={
 ru:'Публикации|Здесь пока нет публикаций|Эта подборка видна только тебе. В ленте у этих постов скрыто имя.|Профиль недоступен',
 uk:'Дописи|Тут ще немає дописів|Ця добірка доступна лише тобі. У стрічці ці дописи без імені.|Профіль недоступний',
 cs:'Příspěvky|Zatím žádné příspěvky|Tento seznam vidíš jen ty. Na nástěnce jsou příspěvky bez jména.|Profil není dostupný',
 en:'Posts|No posts yet|Only you can see this list. Your name is hidden on these posts in the feed.|Profile unavailable',
 sk:'Príspevky|Zatiaľ žiadne príspevky|Tento zoznam vidíš iba ty. Príspevky sú bez mena.|Profil nie je dostupný',
 de:'Beiträge|Noch keine Beiträge|Nur du siehst diese Liste. Im Feed steht kein Name dabei.|Profil nicht verfügbar',
 fr:'Publications|Aucune publication|Seul toi peux voir cette liste. Ton nom est masqué dans le fil.|Profil indisponible',
 es:'Publicaciones|Sin publicaciones|Solo tú ves esta lista. Tu nombre está oculto en el inicio.|Perfil no disponible',
 pl:'Posty|Brak postów|Tylko ty widzisz tę listę. Posty w aktualnościach są bez imienia.|Profil niedostępny',
 zh:'帖子|暂无帖子|只有你能看到此列表。这些帖子在动态中不显示你的名字。|个人资料不可用'
}
const ac=i=>acctText[lang].split('|')[i]
let privatePosts=false,fromAccount=false
function postKey(){return location.hash.startsWith('#post/')?location.hash.slice(6):''}
function eventKey(){return location.hash.startsWith('#event/')?location.hash.slice(7):''}
function route(){
 return location.hash==='#library'?'lib':location.hash==='#saved'?'saved':location.hash==='#campus'||location.hash==='#credits'||location.hash==='#exams'||location.hash==='#semester'||coursesOn()||weekOn()||changesOn()||eventKey()?'campus':location.hash==='#settings'?'more':location.hash==='#chats'||location.hash.startsWith('#chat/')?'chats':location.hash==='#profile'||/^#(student|u)[/]/.test(location.hash)?'account':'feed'
}
function visit(next,person='',topic='all',pals=false){
 // The tab that is already open leads back to the top of its page.
 if(next===tab&&!person&&topic===cat&&['feed','campus','lib','saved'].includes(next)&&!eventKey()&&!creditsOn()&&!examsOn()&&!semesterOn()&&!coursesOn()&&!weekOn()&&!changesOn()&&!postKey()&&scrollY>40)return scrollTo({top:0,behavior:reduce.matches?'instant':'smooth'})
 const hash=next==='lib'?'#library':next==='saved'?'#saved':next==='account'?person?'#student/'+person:'#profile':next==='more'?'#settings':next==='campus'?person==='exams'?'#exams':person==='credits'?'#credits':person==='semester'?'#semester':person==='courses'||person==='week'||person==='changes'||person.startsWith('course/')?'#'+person:person?'#event/'+person:'#campus':next==='chats'?person?'#chat/'+person:'#chats':next==='feed'&&person?'#post/'+person:''
 if(location.hash!==hash){spots.set(location.hash,scrollY);pressed.set(location.hash,document.activeElement?.dataset?.a||'');history.pushState(null,'',location.pathname+location.search+hash)}
 privatePosts=false;friendsOpen=pals;tab=next;cat=topic
 return turn(()=>{render();scrollTo(0,0)})
}
// Every page has its place: how deep it lies and, on the first level, where it stands from left to right.
// Going deeper brings the page from the right, going back takes it away again, like in other phone apps.
const rooms=['feed','campus','lib','saved','account','chats'],spots=new Map()
let stand=null,turned=0,quiet=false,ownMove=false
function place(){
 const deep=tab==='profile'?fromPrefs?2:1:tab==='more'?1:tab==='feed'&&postKey()||tab==='campus'&&(eventKey()||creditsOn()||examsOn()||semesterOn()||coursesOn()||weekOn()||changesOn())||tab==='chats'&&chatKey()||tab==='account'&&/^#(student|u)[/]/.test(location.hash)?3:0
 return {deep,n:rooms.indexOf(tab),key:tab+(deep===3?location.hash:'')}
}
// The pressed button went away with its page: the keyboard and the screen reader go on at the title of the new one,
// and on the way back at the button that was pressed.
const pressed=new Map()
let turning=false
function settle(back){
 if(modal.open||document.activeElement&&document.activeElement!==document.body)return
 const was=back&&pressed.get(location.hash),spot=was&&$('main').querySelector('[data-a="'+CSS.escape(was)+'"]')||headline()
 if(!spot)return
 if(!spot.dataset.a)spot.tabIndex=-1
 spot.focus({preventScroll:true})
}
function turn(go,back=false){
 const from=stand,to=place(),root=document.documentElement,draw=()=>{turning=true;let done;try{done=go()}finally{turning=false}if(from&&from.key!==to.key)settle(back);return done}
 if(!document.startViewTransition||reduce.matches||!state?.profile||!from||from.key===to.key)return draw()
 const id=++turned
 root.style.setProperty('--bar',document.querySelector('body>header').offsetHeight+'px')
 root.dataset.turn=to.deep>from.deep?'in':to.deep<from.deep?'out':to.deep?back?'out':'in':to.n>from.n?'right':'left'
 return document.startViewTransition(()=>{quiet=true;try{draw()}finally{quiet=false}}).finished.catch(()=>{}).finally(()=>{if(id===turned)delete root.dataset.turn})
}
// New content of the same page rises softly instead of jumping in.
function rise(list){
 if(reduce.matches)return
 ;[...list].slice(0,8).forEach((el,i)=>el.animate?.([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:320,delay:i*35,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'}))
}
// Another filter: the pill glides to it, its picture hops and the list comes in from that side.
function glide(bar,draw,list){
 const chosen=()=>document.querySelector(bar+' :is(.active,[aria-pressed=true])'),spot=b=>b&&{n:[...b.parentNode.children].indexOf(b),x:b.offsetLeft,w:b.offsetWidth}
 const from=spot(chosen())
 draw()
 const b=chosen(),to=spot(b)
 if(!b)return
 b.scrollIntoView?.({block:'nearest',inline:'center',behavior:reduce.matches?'instant':'smooth'})
 if(!from||from.n===to.n||reduce.matches||!b.animate)return
 const soft='cubic-bezier(.2,.8,.2,1)',side=to.n>from.n?1:-1
 b.animate([{left:from.x-to.x+'px',right:to.x+to.w-from.x-from.w+'px'},{left:0,right:0}],{duration:340,easing:soft,pseudoElement:'::before'})
 b.querySelector('.i')?.animate([{transform:'scale(.5) rotate('+-18*side+'deg)'},{transform:'none'}],{duration:460,easing:'cubic-bezier(.3,1.8,.5,1)'})
 ;[...document.querySelectorAll(list)].slice(0,8).forEach((el,i)=>el.animate([{opacity:0,transform:'translateX('+36*side+'px)'},{opacity:1,transform:'none'}],{duration:340,delay:i*30,easing:soft,fill:'backwards'}))
}
function accountIndex(){
 return location.hash.startsWith('#student/')?state.authors.findIndex(x=>x.ref===location.hash.slice(9)):personLink()?-1:0
}
function showPerson(i){
 const a=state.authors[i]
 if(!a)return
 if(modal.open)modal.close()
 visit('account',a.mine?'':a.ref)
}
const coverWords={
 ru:'Изменить обложку|Стандартная|Закат|Волны|Графит|Масштаб|Перетащи фото или используй стрелки, чтобы выбрать кадр.',
 cs:'Změnit obálku|Výchozí|Západ slunce|Vlny|Grafit|Přiblížení|Přesuň fotku tažením nebo šipkami.',
 uk:'Змінити обкладинку|Стандартна|Захід сонця|Хвилі|Графіт|Масштаб|Перетягни фото або скористайся стрілками.',
 en:'Edit cover|Default|Sunset|Waves|Graphite|Zoom|Drag the photo or use the arrow keys to frame it.',
 sk:'Zmeniť obálku|Predvolená|Západ slnka|Vlny|Grafit|Priblíženie|Posuň fotku potiahnutím alebo šípkami.',
 de:'Titelbild ändern|Standard|Sonnenuntergang|Wellen|Grafit|Zoom|Foto ziehen oder Pfeiltasten verwenden.',
 es:'Cambiar portada|Original|Atardecer|Olas|Grafito|Zoom|Arrastra la foto o usa las flechas.',
 fr:'Modifier la couverture|Par défaut|Crépuscule|Vagues|Graphite|Zoom|Fais glisser la photo ou utilise les flèches.',
 pl:'Zmień okładkę|Domyślna|Zachód słońca|Fale|Grafit|Powiększenie|Przeciągnij zdjęcie lub użyj strzałek.',
 zh:'修改封面|默认|日落|海浪|石墨|缩放|拖动照片或使用方向键调整。'
}
const cw=i=>(coverWords[lang]||coverWords.en).split('|')[i]
const coverTypes=['','sunset','waves','graphite']
function coverFace(a){
 if(a.cover)return `<div class="accountCover photoCover">${pic(a.cover)}</div>`
 if(a.theme&&coverTypes.includes(a.theme))return `<div aria-hidden=true class="accountCover cover-${a.theme}"></div>`
 return accountArt
}
function changeCover(){
 const profile=state.profile
 let image=null,choice=profile.cover?null:profile.theme||'',scale=1,x=0,y=0,drag=null,version=0
 popup(cw(0),`<div id=coverPreview>${coverFace(profile)}</div>
 <div id=cropTools hidden><small>${cw(6)}</small><label>${cw(5)}<input type=range id=zoomCover min=1 max=3 step=.01 value=1></label></div>
 <div class=coverTypes>${coverTypes.map((key,i)=>`<button type=button data-theme="${key}" aria-pressed="${choice===key}">${coverFace({theme:key})}<span>${cw(i+1)}</span></button>`).join('')}</div>
 <input id=coverFile type=file accept="image/jpeg,image/png,image/webp" hidden>
 <button type=button id=chooseCover class=soft>${icon('poster')}${w(1)}</button><small class=coverHint>JPG, PNG, WebP · ${w(19)}</small>`,()=>{
  if(choice===null)return
  if(choice!=='photo')return {op:'cover',theme:choice}
  for(const quality of [.91,.83,.72,.58,.42,.27]){
   const file=canvas.toDataURL('image/jpeg',quality)
   if(file.length<405000)return {op:'cover',file}
  }
  throw Error()
 })
 const form=$('dialogform'),preview=$('coverPreview'),tools=$('cropTools'),zoom=$('zoomCover'),picker=$('coverFile'),submit=form.querySelector('.primary'),canvas=document.createElement('canvas')
 const current=profile.cover?null:profile.theme||''
 submit.textContent=sw(5);submit.disabled=true
 canvas.width=1600;canvas.height=400;canvas.tabIndex=0;canvas.setAttribute('aria-label',cw(6))
 let ctx
 function draw(){
  if(!image)return
  ctx??=canvas.getContext('2d')
  const factor=Math.max(1600/image.width,400/image.height)*scale
  const width=image.width*factor,height=image.height*factor
  x=Math.max((1600-width)/2,Math.min((width-1600)/2,x))
  y=Math.max((400-height)/2,Math.min((height-400)/2,y))
  ctx.fillStyle='#fff';ctx.fillRect(0,0,1600,400);ctx.imageSmoothingQuality='high'
  ctx.drawImage(image,(1600-width)/2+x,(400-height)/2+y,width,height)
 }
 function choose(key){
  version++;choice=key;drag=null
  form.querySelector('#error').textContent=''
  for(const b of form.querySelectorAll('[data-theme]'))b.setAttribute('aria-pressed',String(b.dataset.theme===choice))
  tools.hidden=choice!=='photo'
  if(tools.hidden){image?.close();image=null;preview.innerHTML=coverFace({theme:choice})}
  else {preview.replaceChildren(canvas);zoom.value=scale=1;x=y=0;draw()}
  submit.disabled=choice===current
 }
 for(const b of form.querySelectorAll('[data-theme]'))b.onclick=()=>choose(b.dataset.theme)
 $('chooseCover').onclick=()=>picker.click()
 picker.onchange=async()=>{
  const file=picker.files[0];picker.value=''
  if(!file)return
  const token=++version
  submit.disabled=true
  try{
   if(file.size>10000000||!['image/png','image/jpeg','image/webp'].includes(file.type))throw Error()
   const bitmap=await createImageBitmap(file)
   if(token!==version||!form.isConnected||!modal.open){bitmap.close();return}
   image?.close();image=bitmap;choose('photo')
  }catch{
   if(token!==version||!form.isConnected)return
   form.querySelector('#error').textContent=t('Zkontroluj pole a obrázek.','Проверь поля и изображение.')+' JPG, PNG, WebP · '+w(19)
   submit.disabled=choice===current
  }
 }
 zoom.oninput=()=>{const ratio=+zoom.value/scale;x*=ratio;y*=ratio;scale=+zoom.value;draw()}
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag={id:e.pointerId,x:e.clientX,y:e.clientY}}
 canvas.onpointermove=e=>{
  if(!drag||drag.id!==e.pointerId)return
  x+=(e.clientX-drag.x)*1600/canvas.clientWidth;y+=(e.clientY-drag.y)*400/canvas.clientHeight
  drag.x=e.clientX;drag.y=e.clientY;draw()
 }
 canvas.onlostpointercapture=()=>{drag=null}
 canvas.onkeydown=e=>{
  const step={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key]
  if(step){e.preventDefault();x+=step[0]*15;y+=step[1]*15;draw()}
 }
 modal.addEventListener('close',()=>{version++;image?.close();image=null},{once:true})
}

const blockWords={
 ru:'Заблокировать|Вы перестанете видеть посты, комментарии, истории и события друг друга. Анонимные посты останутся: на них можно пожаловаться. Заблокировать|Пользователь заблокирован|Заблокированные|Разблокировать|Конфиденциальность|Политика конфиденциальности и правила|Связаться с нами',
 cs:'Zablokovat|Přestanete vidět příspěvky, komentáře, příběhy a akce toho druhého. Anonymní příspěvky zůstanou, můžeš je nahlásit. Zablokovat|Uživatel je zablokován|Zablokovaní|Odblokovat|Soukromí|Zásady ochrany osobních údajů a pravidla|Kontakt',
 uk:'Заблокувати|Ви перестанете бачити дописи, коментарі, історії та події одне одного. Анонімні дописи залишаться: на них можна поскаржитися. Заблокувати|Користувача заблоковано|Заблоковані|Розблокувати|Конфіденційність|Політика конфіденційності та правила|Зв’язатися з нами',
 en:'Block|You will stop seeing each other’s posts, comments, stories and events. Anonymous posts stay: you can report them. Block|User blocked|Blocked users|Unblock|Privacy|Privacy policy and rules|Contact us',
 sk:'Zablokovať|Prestanete vidieť príspevky, komentáre, príbehy a akcie toho druhého. Anonymné príspevky zostanú, môžeš ich nahlásiť. Zablokovať|Používateľ je zablokovaný|Zablokovaní|Odblokovať|Súkromie|Zásady ochrany osobných údajov a pravidlá|Kontakt',
 de:'Blockieren|Ihr seht dann keine Beiträge, Kommentare, Storys und Events mehr voneinander. Anonyme Beiträge bleiben: Du kannst sie melden. Blockieren|Nutzer blockiert|Blockierte Nutzer|Freigeben|Datenschutz|Datenschutzerklärung und Regeln|Kontakt',
 es:'Bloquear|Dejaréis de ver las publicaciones, comentarios, historias y eventos del otro. Las publicaciones anónimas se quedan: puedes denunciarlas. Bloquear|Usuario bloqueado|Usuarios bloqueados|Desbloquear|Privacidad|Política de privacidad y normas|Contacto',
 fr:'Bloquer|Vous ne verrez plus les publications, commentaires, stories et événements l’un de l’autre. Les publications anonymes restent : tu peux les signaler. Bloquer|Utilisateur bloqué|Utilisateurs bloqués|Débloquer|Confidentialité|Politique de confidentialité et règles|Nous contacter',
 pl:'Zablokuj|Przestaniecie widzieć swoje posty, komentarze, relacje i wydarzenia. Anonimowe posty zostaną: możesz je zgłosić. Zablokować|Użytkownik zablokowany|Zablokowani|Odblokuj|Prywatność|Polityka prywatności i zasady|Kontakt',
 zh:'屏蔽|你们将不再看到彼此的帖子、评论、动态和活动。匿名帖子仍会显示，你可以举报。确定屏蔽|已屏蔽该用户|已屏蔽的用户|取消屏蔽|隐私|隐私政策与规则|联系我们'
}
const wordsRefused={ru:'Текст нарушает правила сообщества: оскорбления, угрозы и сексуальный спам запрещены. Измени его и попробуй снова.',cs:'Text porušuje pravidla komunity: urážky, výhrůžky a sexuální spam jsou zakázané. Uprav ho a zkus to znovu.',uk:'Текст порушує правила спільноти: образи, погрози та сексуальний спам заборонені. Зміни його та спробуй ще раз.',sk:'Text porušuje pravidlá komunity: urážky, vyhrážky a sexuálny spam sú zakázané. Uprav ho a skús to znova.',de:'Der Text verstößt gegen die Regeln: Beleidigungen, Drohungen und sexueller Spam sind verboten. Ändere ihn und versuche es erneut.',es:'El texto incumple las normas: se prohíben los insultos, las amenazas y el spam sexual. Cámbialo e inténtalo de nuevo.',fr:'Ce texte enfreint les règles : insultes, menaces et spam sexuel sont interdits. Modifie-le et réessaie.',pl:'Tekst narusza zasady: obelgi, groźby i spam seksualny są zabronione. Zmień go i spróbuj ponownie.',zh:'内容违反社区规则：禁止侮辱、威胁和色情垃圾信息。请修改后重试。',en:'This text breaks the community rules: slurs, threats and sexual spam are not allowed. Change it and try again.'}
const reportSent={ru:'Жалоба отправлена',cs:'Nahlášeno',uk:'Скаргу надіслано',sk:'Nahlásené',de:'Gemeldet',es:'Denunciado',fr:'Signalé',pl:'Zgłoszono',zh:'已举报',en:'Reported'}
const reportBack={ru:'Жалоба отозвана',cs:'Nahlášení zrušeno',uk:'Скаргу відкликано',sk:'Nahlásenie zrušené',de:'Meldung zurückgezogen',es:'Denuncia retirada',fr:'Signalement retiré',pl:'Zgłoszenie wycofane',zh:'已撤回举报',en:'Report withdrawn'}
const reportButton=(kind,x,id,cid,cls='',text=true)=>{
 if(x.mine)return ''
 const label=x.flagged?reportSent[lang]||reportSent.en:t('Nahlásit','Пожаловаться')
 return btn('report:'+kind+':'+id+(cid?':'+cid:''),text?label:x.reports||'','flag',cls+(x.flagged?' danger':''),label)
}
const judgeWords={ru:'Жалобы|Пост|Комментарий|История|Событие|Отклонить|Жалоб нет',cs:'Nahlášení|Příspěvek|Komentář|Příběh|Akce|Zamítnout|Žádná nahlášení',uk:'Скарги|Допис|Коментар|Історія|Подія|Відхилити|Скарг немає',en:'Reports|Post|Comment|Story|Event|Dismiss|No reports',sk:'Nahlásenia|Príspevok|Komentár|Príbeh|Akcia|Zamietnuť|Žiadne nahlásenia',de:'Meldungen|Beitrag|Kommentar|Story|Event|Ablehnen|Keine Meldungen',es:'Denuncias|Publicación|Comentario|Historia|Evento|Descartar|Sin denuncias',fr:'Signalements|Publication|Commentaire|Story|Événement|Rejeter|Aucun signalement',pl:'Zgłoszenia|Post|Komentarz|Relacja|Wydarzenie|Odrzuć|Brak zgłoszeń',zh:'举报|帖子|评论|动态|活动|驳回|暂无举报'}
const jw=i=>(judgeWords[lang]||judgeWords.en).split('|')[i]
const reported=()=>[
 ...(state.history||[]).map(r=>({kind:'history',n:r.kind==='post'?1:4,id:r.key,text:r.text,at:r.at,x:{who:r.who,reports:r.count}})),
 ...state.posts.flatMap(p=>[{kind:'post',n:1,op:'remove',x:p,id:p.id,text:p.text},...p.comments.map(c=>({kind:'comment',n:2,op:'uncomment',x:c,id:p.id,cid:c.id,text:c.text}))]),
 ...state.stories.map(x=>({kind:'story',n:3,op:'unstory',x,id:x.id,text:x.text,photo:x.photo})),
 ...state.activities.map(x=>({kind:'event',n:4,op:'cancelActivity',x,id:x.id,text:[x.title,x.place,x.details].filter(Boolean).join('\n')})),
 ...(state.partners||[]).map(x=>({kind:'partner',n:4,op:'unseek',x,id:x.id,text:[x.topic,x.code].join('\n')}))
].filter(r=>r.x.reports).sort((a,b)=>b.x.reports-a.x.reports)
// People tell the moderator what is broken or missing, without leaving Folio.
const noteWords={
 ru:'Что-то не так или есть идея?|Напиши, это сразу увидит модератор|Что случилось и чего ты ждал(а)?|Вместе с текстом отправим|Спасибо! Сообщение получено.|Ты здесь среди первых|Если что-то сломалось или непонятно, напиши. Это очень помогает.|Написать|Отзывы|Пока ничего нет|Готово|Понятно',
 cs:'Něco nefunguje, nebo máš nápad?|Napiš, moderátor to hned uvidí|Co se stalo a co jsi čekal(a)?|Spolu s textem pošleme|Díky! Zpráva dorazila.|Jsi tu mezi prvními|Když něco nefunguje nebo není jasné, napiš. Moc to pomáhá.|Napsat|Zpětná vazba|Zatím nic|Hotovo|Rozumím',
 uk:'Щось не так або є ідея?|Напиши, модератор одразу це побачить|Що сталося і чого ти очікував(-ла)?|Разом із текстом надішлемо|Дякуємо! Повідомлення отримано.|Ти тут серед перших|Якщо щось зламалося або незрозуміло, напиши. Це дуже допомагає.|Написати|Відгуки|Поки нічого немає|Готово|Зрозуміло',
 en:'Something wrong, or an idea?|Write to us, the moderator sees it right away|What happened, and what did you expect?|Sent along with your text|Thank you! We got your message.|You are one of the first here|If something breaks or feels unclear, tell us. It helps a lot.|Tell us|Feedback|Nothing yet|Done|Got it',
 sk:'Niečo nefunguje alebo máš nápad?|Napíš, moderátor to hneď uvidí|Čo sa stalo a čo si čakal(a)?|Spolu s textom pošleme|Vďaka! Správa prišla.|Si tu medzi prvými|Ak niečo nefunguje alebo nie je jasné, napíš. Veľmi to pomáha.|Napísať|Spätná väzba|Zatiaľ nič|Hotovo|Rozumiem',
 de:'Stimmt etwas nicht, oder hast du eine Idee?|Schreib uns, die Moderation sieht es sofort|Was ist passiert, und was hast du erwartet?|Mit dem Text senden wir|Danke! Deine Nachricht ist da.|Du gehörst hier zu den Ersten|Wenn etwas nicht klappt oder unklar ist, schreib uns. Das hilft sehr.|Schreiben|Feedback|Noch nichts|Erledigt|Alles klar',
 es:'¿Algo va mal o tienes una idea?|Escríbenos, la moderación lo ve enseguida|¿Qué ha pasado y qué esperabas?|Junto con el texto enviamos|¡Gracias! Hemos recibido tu mensaje.|Estás entre los primeros|Si algo falla o no queda claro, escríbenos. Ayuda mucho.|Escribir|Comentarios|Aún no hay nada|Hecho|Entendido',
 fr:'Un problème ou une idée ?|Écris-nous, la modération le voit tout de suite|Que s’est-il passé, et à quoi t’attendais-tu ?|Envoyé avec ton texte|Merci ! Ton message est arrivé.|Tu es parmi les premiers ici|Si quelque chose ne marche pas ou n’est pas clair, écris-nous. Ça aide beaucoup.|Écrire|Retours|Rien pour l’instant|Terminé|Compris',
 pl:'Coś nie działa albo masz pomysł?|Napisz, moderator od razu to zobaczy|Co się stało i czego się spodziewasz?|Razem z tekstem wyślemy|Dzięki! Wiadomość dotarła.|Jesteś tu wśród pierwszych|Jeśli coś nie działa lub jest niejasne, napisz. To bardzo pomaga.|Napisz|Opinie|Na razie nic|Gotowe|Rozumiem',
 zh:'遇到问题或有想法？|写给我们，管理员会马上看到|发生了什么？你原本期待什么？|将随文字一起发送|谢谢！我们已收到。|你是这里的第一批用户|如果有什么出错或不清楚，请告诉我们，这很有帮助。|告诉我们|反馈|暂无内容|完成|知道了'
}
const nw=i=>(noteWords[lang]||noteWords.en).split('|')[i]
const inApp=()=>!!window.__TAURI_INTERNALS__||/; wv\)/.test(navigator.userAgent)||!!navigator.standalone||matchMedia('(display-mode: standalone)').matches
function device(){
 const a=navigator.userAgent,touch=navigator.maxTouchPoints>1
 const os=/iPhone/.test(a)?'iPhone':/iPad/.test(a)||/Macintosh/.test(a)&&touch?'iPad':/Android/.test(a)?'Android':/Windows/.test(a)?'Windows':/Macintosh/.test(a)?'Mac':/Linux/.test(a)?'Linux':''
 const by=inApp()?'Folio':/Edg/.test(a)?'Edge':/Firefox|FxiOS/.test(a)?'Firefox':/Chrome|CriOS/.test(a)?'Chrome':/Safari/.test(a)?'Safari':''
 return [os,by,innerWidth+'×'+innerHeight].filter(Boolean).join(' · ')
}
function writeNote(){
 const about=device()
 popup(nw(0),`<label>${nw(2)}<textarea name=text required maxlength=1000 rows=5></textarea></label><small>${nw(3)}: ${esc(about)}</small><button class=primary>${im(15)}</button>`)
 modal.dataset.draft='1'
 $('dialogform').onsubmit=async e=>{
  e.preventDefault()
  const button=e.target.querySelector('.primary'),field=e.target.elements.text
  if(!field.value.trim()){field.value='';field.reportValidity();return}
  button.disabled=true
  if(await refresh({op:'feedback',text:field.value,about})){modal.close();toast(nw(4))}
  button.disabled=false
 }
 $('dialogform').elements.text.focus()
}
function noteList(){
 popup(nw(8),(state.notes||[]).map(n=>`<div class=reply><div class=row>${author(n.who)}<small class=push>${relative(n.at)}</small></div><p>${esc(n.text)}</p><div class=noteMore><small>${esc(n.about)}</small><div class="row tools">${btn('noted:'+n.id,nw(10),'','soft')}</div></div></div>`).join('')||`<p>${nw(9)}</p>`)
}
// Once, for people who have just come.
function hello(){
 if(!shares()||localStorage.folioHello||!localStorage.folioParticipated&&!state.activities.some(x=>x.joined)&&!state.posts.some(x=>x.mine||x.saved||x.comments.some(c=>c.mine)))return ''
 return `<div class="box helloCard">${draw('chat')}<div><h3>${nw(5)}</h3><p>${nw(6)}</p></div>${btn('hello','','x','helloAway',nw(11))}<div class=row>${btn('feedback',nw(7),'','primary')}${/iPhone|Android/.test(navigator.userAgent)&&!inApp()?btn('install',t('Přidat na plochu','Добавить на экран'),'','soft'):''}</div></div>`
}
function reportList(){
 popup(jw(0),reported().map(r=>{
  const who=r.kind==='event'?r.x.host:r.x.who,key=r.kind+':'+r.id+(r.cid?'/'+r.cid:'')
  return `<div class=reply><div class=row><b>${r.kind==='partner'?word('partner'):jw(r.n)} · ${r.x.reports}</b><small>${who===null?masked():esc(state.authors[who].name)}</small></div>${r.photo?pic(r.photo):''}${r.at?`<small>${word('prior')} · ${eventDate(r.at)}</small>`:''}<p>${esc(r.text)}</p><div class="row tools">${btn('dismiss:'+key,jw(5),'','soft')}${r.kind==='history'?'':btn('punish:'+key,t('Smazat','Удалить'),'trash','danger')}${r.x.mine?'':btn('ban:'+key,gw(5),'ban','danger')}</div></div>`
 }).join('')+chatReports.map(r=>`<div class=reply><div class=row><b>${im(40)} · ${r.count}</b><small>${esc(named(r.who))}</small></div><p>${esc(r.text)}</p><div class="row tools">${btn('dismiss:im:'+r.id+'/'+r.n,jw(5),'','soft')}${btn('punish:im:'+r.id+'/'+r.n,t('Smazat','Удалить'),'trash','danger')}${r.who?.ref&&!r.who.mine?btn('ban:ref:'+r.who.ref,gw(5),'ban','danger'):''}</div></div>`).join('')||`<p>${jw(6)}</p>`)
}
// The moderator's tools: closing the pilot with a code and closing accounts.
const guardWords={
 ru:'Приглашения|Вход открыт для всех|Войти можно только по этой ссылке или коду. Кто уже внутри, остаётся.|Включить вход по приглашению|Новый код|Закрыть аккаунт|Человек больше не сможет пользоваться Folio, а всё, что он написал, скроется. Это можно отменить в настройках. Закрыть аккаунт?|Аккаунт закрыт|Закрытые аккаунты|Открыть снова|Автор анонимного поста|Открыть вход для всех|Старая ссылка перестанет работать. Продолжить?|Ссылка скопирована|Код приглашения|Folio пока открыт только по приглашениям. Код пришлёт тот, кто тебя позвал.|Код не подошёл. Проверь его или попроси новый.|Слишком много попыток. Попробуй позже.|На сегодня лимит фото исчерпан. Попробуй завтра.|Доступ закрыт|Модератор закрыл этот аккаунт за нарушение правил. Если это ошибка, напиши нам:',
 cs:'Pozvánky|Vstup je otevřený všem|Vstoupit jde jen s tímto odkazem nebo kódem. Kdo už je uvnitř, zůstává.|Zapnout vstup na pozvánku|Nový kód|Uzavřít účet|Člověk už nebude moct používat Folio a všechno, co napsal, se skryje. V nastavení to jde vrátit. Uzavřít účet?|Účet je uzavřen|Uzavřené účty|Znovu otevřít|Autor anonymního příspěvku|Otevřít vstup všem|Starý odkaz přestane fungovat. Pokračovat?|Odkaz je zkopírovaný|Kód pozvánky|Folio je zatím jen na pozvánky. Kód ti pošle ten, kdo tě pozval.|Kód nesedí. Zkontroluj ho nebo si řekni o nový.|Příliš mnoho pokusů. Zkus to později.|Dnešní limit fotek je vyčerpaný. Zkus to zítra.|Přístup je uzavřen|Moderátor uzavřel tento účet kvůli porušení pravidel. Pokud jde o omyl, napiš nám:',
 uk:'Запрошення|Вхід відкритий для всіх|Увійти можна лише за цим посиланням або кодом. Хто вже всередині, залишається.|Увімкнути вхід за запрошенням|Новий код|Закрити акаунт|Людина більше не зможе користуватися Folio, а все, що вона написала, сховається. Це можна скасувати в налаштуваннях. Закрити акаунт?|Акаунт закрито|Закриті акаунти|Відкрити знову|Автор анонімного допису|Відкрити вхід для всіх|Старе посилання перестане працювати. Продовжити?|Посилання скопійовано|Код запрошення|Folio поки відкритий лише за запрошеннями. Код надішле той, хто тебе покликав.|Код не підійшов. Перевір його або попроси новий.|Забагато спроб. Спробуй пізніше.|На сьогодні ліміт фото вичерпано. Спробуй завтра.|Доступ закрито|Модератор закрив цей акаунт через порушення правил. Якщо це помилка, напиши нам:',
 en:'Invitations|Anyone can join|People can join only with this link or code. Those already inside stay.|Turn on invitations|New code|Close account|This person will no longer be able to use Folio, and everything they wrote will be hidden. You can undo it in settings. Close the account?|Account closed|Closed accounts|Open again|Author of an anonymous post|Let anyone join|The old link will stop working. Continue?|Link copied|Invitation code|Folio is open by invitation only for now. The person who invited you has the code.|This code does not work. Check it or ask for a new one.|Too many attempts. Try again later.|The photo limit for today is used up. Try again tomorrow.|Access closed|A moderator closed this account for breaking the rules. If this is a mistake, write to us:',
 sk:'Pozvánky|Vstup je otvorený pre všetkých|Vstúpiť sa dá len s týmto odkazom alebo kódom. Kto je už vnútri, zostáva.|Zapnúť vstup na pozvánku|Nový kód|Zatvoriť účet|Človek už nebude môcť používať Folio a všetko, čo napísal, sa skryje. V nastaveniach sa to dá vrátiť. Zatvoriť účet?|Účet je zatvorený|Zatvorené účty|Znova otvoriť|Autor anonymného príspevku|Otvoriť vstup všetkým|Starý odkaz prestane fungovať. Pokračovať?|Odkaz je skopírovaný|Kód pozvánky|Folio je zatiaľ len na pozvánky. Kód ti pošle ten, kto ťa pozval.|Kód nesedí. Skontroluj ho alebo si vypýtaj nový.|Príliš veľa pokusov. Skús to neskôr.|Dnešný limit fotiek je vyčerpaný. Skús to zajtra.|Prístup je zatvorený|Moderátor zatvoril tento účet pre porušenie pravidiel. Ak ide o omyl, napíš nám:',
 de:'Einladungen|Alle können beitreten|Nur mit diesem Link oder Code kann man beitreten. Wer schon dabei ist, bleibt.|Einladungen einschalten|Neuer Code|Konto schließen|Diese Person kann Folio nicht mehr nutzen, und alles, was sie geschrieben hat, wird ausgeblendet. In den Einstellungen kannst du das rückgängig machen. Konto schließen?|Konto geschlossen|Geschlossene Konten|Wieder öffnen|Autor eines anonymen Beitrags|Für alle öffnen|Der alte Link funktioniert dann nicht mehr. Fortfahren?|Link kopiert|Einladungscode|Folio gibt es vorerst nur mit Einladung. Den Code bekommst du von der Person, die dich eingeladen hat.|Dieser Code funktioniert nicht. Prüfe ihn oder bitte um einen neuen.|Zu viele Versuche. Versuch es später noch einmal.|Das Fotolimit für heute ist erreicht. Versuch es morgen wieder.|Zugang geschlossen|Ein Moderator hat dieses Konto wegen Regelverstößen geschlossen. Falls das ein Irrtum ist, schreib uns:',
 es:'Invitaciones|Cualquiera puede entrar|Solo se puede entrar con este enlace o código. Quien ya está dentro se queda.|Activar las invitaciones|Código nuevo|Cerrar la cuenta|Esta persona ya no podrá usar Folio y todo lo que escribió quedará oculto. Puedes deshacerlo en los ajustes. ¿Cerrar la cuenta?|Cuenta cerrada|Cuentas cerradas|Volver a abrir|Autor de una publicación anónima|Abrir la entrada a todos|El enlace anterior dejará de funcionar. ¿Continuar?|Enlace copiado|Código de invitación|Por ahora solo se entra en Folio con invitación. El código te lo da quien te invitó.|Este código no funciona. Revísalo o pide uno nuevo.|Demasiados intentos. Prueba más tarde.|Se ha agotado el límite de fotos de hoy. Prueba mañana.|Acceso cerrado|Un moderador cerró esta cuenta por incumplir las normas. Si es un error, escríbenos:',
 fr:'Invitations|Tout le monde peut entrer|On ne peut entrer qu’avec ce lien ou ce code. Ceux qui sont déjà là restent.|Activer les invitations|Nouveau code|Fermer le compte|Cette personne ne pourra plus utiliser Folio et tout ce qu’elle a écrit sera masqué. Tu peux annuler cela dans les réglages. Fermer le compte ?|Compte fermé|Comptes fermés|Rouvrir|Auteur d’une publication anonyme|Ouvrir à tout le monde|L’ancien lien ne marchera plus. Continuer ?|Lien copié|Code d’invitation|Pour l’instant, on entre dans Folio sur invitation. Le code vient de la personne qui t’a invité.|Ce code ne marche pas. Vérifie-le ou demande-en un nouveau.|Trop d’essais. Réessaie plus tard.|La limite de photos du jour est atteinte. Réessaie demain.|Accès fermé|Un modérateur a fermé ce compte pour non-respect des règles. Si c’est une erreur, écris-nous :',
 pl:'Zaproszenia|Każdy może dołączyć|Wejść można tylko z tym linkiem lub kodem. Kto już jest w środku, zostaje.|Włącz zaproszenia|Nowy kod|Zamknij konto|Ta osoba nie będzie mogła korzystać z Folio, a wszystko, co napisała, zostanie ukryte. Można to cofnąć w ustawieniach. Zamknąć konto?|Konto zamknięte|Zamknięte konta|Otwórz ponownie|Autor anonimowego posta|Otwórz wstęp dla wszystkich|Stary link przestanie działać. Kontynuować?|Link skopiowany|Kod zaproszenia|Do Folio na razie wchodzi się tylko z zaproszeniem. Kod wyśle ci osoba, która cię zaprosiła.|Ten kod nie działa. Sprawdź go albo poproś o nowy.|Za dużo prób. Spróbuj później.|Dzisiejszy limit zdjęć jest wyczerpany. Spróbuj jutro.|Dostęp zamknięty|Moderator zamknął to konto za łamanie zasad. Jeśli to pomyłka, napisz do nas:',
 zh:'邀请|所有人都可以加入|只有通过此链接或邀请码才能加入。已加入的人不受影响。|开启邀请制|新邀请码|封禁账号|此人将无法继续使用 Folio，其发布的所有内容都会隐藏。你可以在设置中撤销。确定封禁该账号吗？|账号已封禁|已封禁的账号|重新开放|匿名帖子的作者|对所有人开放|旧链接将失效。继续吗？|链接已复制|邀请码|Folio 目前仅限受邀者加入。邀请你的人会给你邀请码。|邀请码无效。请检查或索取新的邀请码。|尝试次数过多，请稍后再试。|今天的照片上传额度已用完，请明天再试。|访问已关闭|管理员因违反规则封禁了此账号。如有误判，请联系我们：'
}
const gw=i=>(guardWords[lang]||guardWords.en).split('|')[i]
async function banPerson(what){
 if(await ask(gw(6),gw(5))&&await refresh({op:'ban',...what})){toast(gw(7));return true}
}
function bannedList(){
 popup(gw(8),(state.banned||[]).map(x=>`<div class="row blockedRow"><b>${esc(x.name||gw(10))}</b>${btn('unban:'+x.key,gw(9),'','soft push')}</div>`).join('')||`<p>${jw(6)}</p>`)
}
const joinLink=()=>'https://folio-campus.vercel.app/#join/'+state.invite
function inviteBox(){
 popup(gw(0),state.invite?`<p>${gw(2)}</p><label>${gw(14)}<input readonly value="${esc(state.invite)}"></label><input readonly value="${esc(joinLink())}" aria-label="${gw(0)}"><div class="row tools">${btn('invites:share',t('Sdílet','Поделиться'),'send','primary')}${btn('invites:new',gw(4),'','soft')}${btn('invites:off',gw(11),'','danger')}</div>`:`<p>${gw(1)}</p>${btn('invites:on',gw(3),'','primary')}`)
}
async function invites(what){
 if(what==='share'){
  try{
   if(navigator.share)return await navigator.share({title:'Folio Campus',url:joinLink()})
   await navigator.clipboard.writeText(joinLink());toast(gw(13))
  }catch{}
  return
 }
 if(what==='new'&&!await ask(gw(12),gw(4),'',false))return
 if(what&&!await refresh({op:'invite',on:what!=='off'}))return
 inviteBox()
}
// Reports must not wait until the moderator happens to open the settings.
let chatReportsAt=0
const alarms=()=>state?.admin&&!locked?reported().length+chatReports.length+(state.notes?.length||0):0
function watchReports(){
 if(!state?.admin||!chatsOn||Date.now()-chatReportsAt<300000)return
 chatReportsAt=Date.now()
 loadChatReports()
}
// What the number on the profile button is about. A tap on the button leads straight there.
const waiting=()=>alarms()?reported().length+chatReports.length?'reports':'notes':$('profile').dataset.a!=='more'&&state?.asks?.length?'asks':''
// A counter hops only when its number changes, not each time a page opens.
function counter(button,n){
 const hop=button.dataset.count!==String(n)
 button.dataset.count=n
 return `<span class="badge${hop?' hop':''}">${n>99?'99+':n}</span>`
}
function paintAlarm(){
 const button=$('profile'),n=alarms()+(button.dataset.a==='more'?0:state?.asks?.length||0),about=waiting()
 button.querySelector('.badge')?.remove()
 button.title=button.title.split(' · ')[0]+(n?' · '+(about==='reports'?jw(0):about==='notes'?nw(8):fw(16))+' · '+n:'')
 if(n)button.insertAdjacentHTML('beforeend',counter(button,n))
 else delete button.dataset.count
}
// A long secret text in a window, with a button that copies it.
function offerCopy(title,about,value){
 popup(title,`<p>${about}</p><input readonly value="${esc(value)}" aria-label="${title}"><button class=primary>${copyText(2)}</button>`)
 $('dialogform').onsubmit=async e=>{
  e.preventDefault()
  try{await navigator.clipboard.writeText(value);modal.close();toast(copyText(3))}catch{modal.querySelector('input')?.select()}
 }
}
// The copy is encrypted for the owner's computer, so the text itself may travel anywhere.
const copyWords={
 ru:'Копия серверных ключей|Зашифрована, открыть её можно только на Mac владельца|Скопировать|Скопировано|Стать модератором|Скопируй код своего аккаунта и пришли его разработчику.',
 cs:'Kopie serverových klíčů|Zašifrovaná, otevře ji jen Mac majitele|Zkopírovat|Zkopírováno|Stát se moderátorem|Zkopíruj kód svého účtu a pošli ho vývojáři.',
 uk:'Копія серверних ключів|Зашифрована, відкрити її можна лише на Mac власника|Скопіювати|Скопійовано|Стати модератором|Скопіюй код свого акаунта й надішли його розробнику.',
 en:"Copy of the server keys|Encrypted, only the owner's Mac can open it|Copy|Copied|Become the moderator|Copy the code of your account and send it to the developer.",
 sk:'Kópia serverových kľúčov|Zašifrovaná, otvorí ju len Mac majiteľa|Kopírovať|Skopírované|Stať sa moderátorom|Skopíruj kód svojho účtu a pošli ho vývojárovi.',
 de:'Kopie der Serverschlüssel|Verschlüsselt, nur der Mac des Besitzers kann sie öffnen|Kopieren|Kopiert|Moderator werden|Kopiere den Code deines Kontos und schick ihn dem Entwickler.',
 es:'Copia de las claves del servidor|Cifrada, solo la abre el Mac del propietario|Copiar|Copiado|Ser moderador|Copia el código de tu cuenta y envíaselo al desarrollador.',
 fr:'Copie des clés du serveur|Chiffrée, seul le Mac du propriétaire peut l’ouvrir|Copier|Copié|Devenir modérateur|Copie le code de ton compte et envoie-le au développeur.',
 pl:'Kopia kluczy serwera|Zaszyfrowana, otworzy ją tylko Mac właściciela|Kopiuj|Skopiowano|Zostań moderatorem|Skopiuj kod swojego konta i wyślij go twórcy aplikacji.',
 zh:'服务器密钥备份|已加密，只有所有者的 Mac 能打开|复制|已复制|成为管理员|复制你的账号代码并发送给开发者。'
}
const copyText=i=>(copyWords[lang]||copyWords.en).split('|')[i]
async function serverCopy(){
 try{offerCopy(copyText(0),copyText(1),(await keyCall({op:'copy'})).copy)}
 catch{locked||toast(t('Nepodařilo se spojit se serverem. Zkus to znovu.','Нет связи с сервером. Попробуй ещё раз.'))}
}
// Only the owner's secret link opens this window, and only until there is a moderator.
async function takeSeat(){
 const secret=sessionStorage.getItem('folioSeat')
 if(!secret||locked)return
 sessionStorage.removeItem('folioSeat')
 try{
  const res=await api('/me?seat='+secret)
  if(!res.ok)throw Error()
  const {code}=await res.json()
  if(code)offerCopy(copyText(4),copyText(5),code)
 }catch{sessionStorage.setItem('folioSeat',secret)}
}
const exitForm=()=>`<form class="prefLogout unlockExit" method=post action="/api/campus?op=logout"><button type=submit>${pref(5)}</button></form>`
function bannedUI(){
 // Without the proof of the second factor the account could not be deleted here.
 const proof=sessionStorage.getItem('folioProof')
 lockUI()
 if(proof)sessionStorage.setItem('folioProof',proof)
 $('main').innerHTML=`<div class=box id=closed><h2>${gw(19)}</h2><p>${gw(20)} <a href="mailto:${contact}">${contact}</a></p><button type=button class=danger id=eraseClosed>${rw(0)}</button></div>${exitForm()}`
 $('eraseClosed').onclick=deleteAccount
}
// Another passkey is the way back if a phone with the first one gets lost.
const keyWords={
 ru:'Запасной ключ доступа|Если потеряешь телефон, сможешь войти с другого устройства|Сохрани второй ключ на другом устройстве или в другом менеджере паролей. С ним откроется этот же аккаунт.|Добавить ключ|Запасной ключ сохранён|На этом устройстве ключ уже есть. Выбери другое: например, телефон по QR-коду.|Не удалось сохранить ключ. Попробуй ещё раз в Safari или Chrome.|Удалить этот ключ? Войти с ним больше не получится.|Ключ|Пока ни одного ключа: ты входишь через Google.|Больше пяти ключей добавить нельзя.',
 cs:'Záložní přístupový klíč|Když ztratíš telefon, přihlásíš se z jiného zařízení|Ulož si druhý klíč do jiného zařízení nebo jiného správce hesel. Otevře stejný účet.|Přidat klíč|Záložní klíč je uložený|Na tomto zařízení už klíč máš. Vyber jiné, třeba telefon přes QR kód.|Klíč se nepodařilo uložit. Zkus to znovu v Safari nebo Chrome.|Odebrat tento klíč? Už se s ním nepřihlásíš.|Klíč|Zatím žádný klíč: přihlašuješ se přes Google.|Víc než pět klíčů přidat nejde.',
 uk:'Запасний ключ доступу|Якщо загубиш телефон, зможеш увійти з іншого пристрою|Збережи другий ключ на іншому пристрої або в іншому менеджері паролів. Він відкриє цей самий акаунт.|Додати ключ|Запасний ключ збережено|На цьому пристрої ключ уже є. Вибери інший: наприклад, телефон через QR-код.|Не вдалося зберегти ключ. Спробуй ще раз у Safari або Chrome.|Прибрати цей ключ? Увійти з ним більше не вийде.|Ключ|Поки жодного ключа: ти входиш через Google.|Більше п’яти ключів додати не можна.',
 en:'Backup passkey|If you lose your phone, you can sign in from another device|Save a second passkey on another device or in another password manager. It opens this same account.|Add a passkey|Backup passkey saved|This device already has a passkey. Choose another one, such as a phone with the QR code.|The passkey was not saved. Try again in Safari or Chrome.|Remove this passkey? You will not be able to sign in with it.|Passkey|No passkey yet: you sign in with Google.|You can have at most five passkeys.',
 sk:'Záložný prístupový kľúč|Ak stratíš telefón, prihlásiš sa z iného zariadenia|Ulož si druhý kľúč do iného zariadenia alebo iného správcu hesiel. Otvorí ten istý účet.|Pridať kľúč|Záložný kľúč je uložený|Na tomto zariadení už kľúč máš. Vyber iné, napríklad telefón cez QR kód.|Kľúč sa nepodarilo uložiť. Skús to znova v Safari alebo Chrome.|Odobrať tento kľúč? Už sa s ním neprihlásiš.|Kľúč|Zatiaľ žiadny kľúč: prihlasuješ sa cez Google.|Viac ako päť kľúčov sa pridať nedá.',
 de:'Ersatz-Passkey|Wenn du dein Handy verlierst, kommst du mit einem anderen Gerät rein|Speichere einen zweiten Passkey auf einem anderen Gerät oder in einem anderen Passwortmanager. Er öffnet dasselbe Konto.|Passkey hinzufügen|Ersatz-Passkey gespeichert|Auf diesem Gerät gibt es schon einen Passkey. Nimm ein anderes, zum Beispiel ein Handy über den QR-Code.|Der Passkey wurde nicht gespeichert. Versuch es in Safari oder Chrome noch einmal.|Diesen Passkey entfernen? Du kannst dich dann nicht mehr damit anmelden.|Passkey|Noch kein Passkey: Du meldest dich mit Google an.|Mehr als fünf Passkeys sind nicht möglich.',
 es:'Llave de acceso de reserva|Si pierdes el móvil, podrás entrar desde otro dispositivo|Guarda una segunda llave en otro dispositivo o en otro gestor de contraseñas. Abre esta misma cuenta.|Añadir una llave|Llave de reserva guardada|Este dispositivo ya tiene una llave. Elige otro, por ejemplo un móvil con el código QR.|No se ha guardado la llave. Prueba otra vez en Safari o Chrome.|¿Quitar esta llave? Ya no podrás entrar con ella.|Llave|Aún no hay llaves: entras con Google.|Puedes tener cinco llaves como máximo.',
 fr:'Clé d’accès de secours|Si tu perds ton téléphone, tu pourras te connecter depuis un autre appareil|Enregistre une deuxième clé sur un autre appareil ou dans un autre gestionnaire de mots de passe. Elle ouvre ce même compte.|Ajouter une clé|Clé de secours enregistrée|Cet appareil a déjà une clé. Choisis-en un autre, par exemple un téléphone avec le QR code.|La clé n’a pas été enregistrée. Réessaie dans Safari ou Chrome.|Retirer cette clé ? Tu ne pourras plus te connecter avec elle.|Clé|Pas encore de clé : tu te connectes avec Google.|Cinq clés au maximum.',
 pl:'Zapasowy klucz dostępu|Jeśli zgubisz telefon, zalogujesz się z innego urządzenia|Zapisz drugi klucz na innym urządzeniu lub w innym menedżerze haseł. Otworzy to samo konto.|Dodaj klucz|Zapasowy klucz zapisany|To urządzenie ma już klucz. Wybierz inne, na przykład telefon przez kod QR.|Nie udało się zapisać klucza. Spróbuj ponownie w Safari lub Chrome.|Usunąć ten klucz? Nie zalogujesz się już za jego pomocą.|Klucz|Nie masz jeszcze klucza: logujesz się przez Google.|Możesz mieć najwyżej pięć kluczy.',
 zh:'备用通行密钥|手机丢失时，可以用其他设备登录|在另一台设备或另一个密码管理器中保存第二个通行密钥，它会打开同一个账号。|添加通行密钥|备用通行密钥已保存|此设备已有通行密钥。请选择其他设备，例如用手机扫描二维码。|通行密钥未保存。请在 Safari 或 Chrome 中重试。|要移除此通行密钥吗？之后将无法用它登录。|通行密钥|还没有通行密钥：你使用 Google 登录。|最多可以有五个通行密钥。'
}
const kw=i=>(keyWords[lang]||keyWords.en).split('|')[i]
// Passkeys do not work inside our own apps, where sign-in happens in the browser.
const canAddKey=()=>!!window.PublicKeyCredential&&!shell
async function keyCall(data){
 const res=await api('/keys',{method:'POST',headers:{'Content-Type':'application/json','X-Folio':'1'},body:JSON.stringify(data)})
 const v=await res.json().catch(()=>({}))
 if(!res.ok)throw Object.assign(Error(res.status),{why:v.error})
 return v
}
async function keysBox(v){
 try{v??=await keyCall({op:'list'})}catch{return locked||toast(t('Nepodařilo se spojit se serverem. Zkus to znovu.','Нет связи с сервером. Попробуй ещё раз.'))}
 popup(kw(0),`<p>${kw(2)}</p>${v.keys.map((k,i)=>`<div class="row blockedRow"><b>${kw(8)} ${i+1}${k.at?' · '+new Date(k.at).toLocaleDateString(lang):''}</b>${v.last?'':btn('dropKey:'+k.key,im(28),'','soft push')}</div>`).join('')||`<p class=muted>${kw(9)}</p>`}<button class=primary>${kw(3)}</button>`)
 $('dialogform').onsubmit=async e=>{
  e.preventDefault()
  const button=e.currentTarget.querySelector('.primary')
  if(button.disabled)return
  button.disabled=true;$('error').textContent=''
  try{
   if(!window.SimpleWebAuthnBrowser)await new Promise((ok,no)=>{const s=document.createElement('script');s.src='/passkey.js';s.onload=ok;s.onerror=no;document.head.append(s)})
   const response=await SimpleWebAuthnBrowser.startRegistration({optionsJSON:await keyCall({op:'start'})})
   const next=await keyCall({op:'finish',response})
   modal.close();await keysBox(next);toast(kw(4))
  }catch(err){
   if($('error'))$('error').textContent=err.why==='full'?kw(10):err.why==='wait'?gw(17):err.name==='InvalidStateError'?kw(5):kw(6)
   button.disabled=false
  }
 }
}
async function dropKey(key){
 if(!await ask(kw(7),t('Smazat','Удалить')))return
 try{const v=await keyCall({op:'drop',key});modal.close();await keysBox(v)}catch{toast(kw(6))}
}
// Our apps say their version in the name of the browser. The oldest one that still works well:
const shell=(window.folioShell?'FolioApp/'+window.folioShell:navigator.userAgent).match(/FolioApp\/(\d+)\.(\d+)\.(\d+)/)?.slice(1).map(Number),wanted=[7,6,1]
const outdatedShell=()=>{if(!shell)return false;for(let i=0;i<3;i++)if(shell[i]!==wanted[i])return shell[i]<wanted[i];return false}
const downloads='https://github.com/sharapajura-beep/folio-campus/releases/latest/download/Folio-Campus-'
const updateWords={ru:'Вышла новая версия приложения|Скачать',cs:'Je tu nová verze aplikace|Stáhnout',uk:'Вийшла нова версія застосунку|Завантажити',en:'A new version of the app is out|Download',sk:'Je tu nová verzia aplikácie|Stiahnuť',de:'Eine neue Version der App ist da|Laden',es:'Hay una versión nueva de la aplicación|Descargar',fr:'Une nouvelle version de l’appli est disponible|Télécharger',pl:'Jest nowa wersja aplikacji|Pobierz',zh:'应用有新版本|下载'}
const uw=i=>(updateWords[lang]||updateWords.en).split('|')[i]
const appFile=()=>/Android/.test(navigator.userAgent)?'Android.apk':/Windows/.test(navigator.userAgent)?'Windows-Setup.exe':/Macintosh/.test(navigator.userAgent)&&!(navigator.maxTouchPoints>1)?'Mac.dmg':''
const updateRow=()=>outdatedShell()&&appFile()?`<div class="prefCard updateCard"><a class=prefRow href="${downloads}${appFile()}" target=_blank rel="noopener noreferrer"><span class=prefIcon>${icon('device')}</span><span class=prefText>${uw(0)}<small>${uw(1)}</small></span>${icon('arrow')}</a></div>`:''
async function judge(op,kind,key){
 if(kind==='history'){if(await refresh({op:'resolveCase',key}))reportList();return}
 if(kind==='im'){
  const [id,n]=key.split('/')
  if(op==='punish'&&!await ask(t('Opravdu smazat?','Удалить безвозвратно?'),t('Smazat','Удалить')))return
  await loadChatReports({op:'judge',id,n:+n,remove:op==='punish'})
  return reportList()
 }
 const [id,cid]=key.split('/'),row=reported().find(r=>r.kind===kind&&r.id===id&&r.cid===cid)
 if(!row)return reportList()
 if(op==='punish'&&!await ask(t('Opravdu smazat?','Удалить безвозвратно?'),t('Smazat','Удалить')))return
 if(await refresh(op==='punish'?{op:row.op,id,cid}:{op,kind,id,cid}))reportList()
}
// Private and group chats. "im:" buttons lead here.
const chatWords={
 ru:'Сообщения|Написать|Новая группа|Найти человека по имени|Введи хотя бы 3 буквы|Никого не нашли|Пока нет сообщений|Напиши однокурснику или собери группу.|Запросы|Приглашает в группу|Принять|Отклонить|Запрос отправлен. Переписка начнётся, когда человек его примет.|Хочет написать тебе. Пока не примешь, больше сообщений не придёт.|Сообщение|Отправить|Показать ранние|создаёт группу|теперь в группе|выходит из группы|меняет название:|Название группы|Участники|Приглашены|Пригласить|Выйти из группы|Удалить группу|Группа и вся переписка исчезнут у всех. Продолжить?|Убрать|Удалить сообщение у всех?|Пожаловаться на сообщение? Модератор увидит только его.|Чат недоступен|Слишком много сообщений. Подожди немного.|Удалённый профиль|Сегодня|Вчера|Первое сообщение придёт как запрос.|Назад|О группе|Выбери хотя бы одного человека|Чат|Переименовать|Больше места нет: в группе до 50 человек.|Сообщения видят только участники чата. Они хранятся зашифрованно, но это не сквозное шифрование.|Ты|Выйти из этой группы?',
 cs:'Zprávy|Napsat|Nová skupina|Najít člověka podle jména|Zadej aspoň 3 písmena|Nikoho jsme nenašli|Zatím žádné zprávy|Napiš spolužákovi nebo založ skupinu.|Žádosti|Zve tě do skupiny|Přijmout|Odmítnout|Žádost odeslána. Konverzace začne, až ji druhá strana přijme.|Chce ti napsat. Dokud žádost nepřijmeš, další zprávy nepřijdou.|Zpráva|Odeslat|Zobrazit starší|zakládá skupinu|je teď ve skupině|odchází ze skupiny|mění název:|Název skupiny|Členové|Pozvaní|Pozvat|Opustit skupinu|Smazat skupinu|Skupina i všechny zprávy zmizí všem. Pokračovat?|Odebrat|Smazat zprávu všem?|Nahlásit zprávu? Moderátor uvidí jen ji.|Chat není dostupný|Příliš mnoho zpráv. Chvíli počkej.|Smazaný profil|Dnes|Včera|První zpráva přijde jako žádost.|Zpět|O skupině|Vyber aspoň jednoho člověka|Chat|Přejmenovat|Skupina je plná: může mít až 50 lidí.|Zprávy vidí jen účastníci chatu. Ukládáme je zašifrované, ale nejde o koncové šifrování.|Ty|Opustit tuto skupinu?',
 uk:'Повідомлення|Написати|Нова група|Знайти людину за ім’ям|Введи щонайменше 3 літери|Нікого не знайшли|Поки немає повідомлень|Напиши однокурснику або створи групу.|Запити|Запрошує до групи|Прийняти|Відхилити|Запит надіслано. Листування почнеться, коли людина його прийме.|Хоче написати тобі. Поки не приймеш, інших повідомлень не буде.|Повідомлення|Надіслати|Показати раніші|створює групу|тепер у групі|виходить із групи|змінює назву:|Назва групи|Учасники|Запрошені|Запросити|Вийти з групи|Видалити групу|Група й усе листування зникнуть у всіх. Продовжити?|Прибрати|Видалити повідомлення в усіх?|Поскаржитися на повідомлення? Модератор побачить лише його.|Чат недоступний|Забагато повідомлень. Зачекай трохи.|Видалений профіль|Сьогодні|Учора|Перше повідомлення надійде як запит.|Назад|Про групу|Вибери щонайменше одну людину|Чат|Перейменувати|Місць більше немає: у групі до 50 людей.|Повідомлення бачать лише учасники чату. Вони зберігаються зашифрованими, але це не наскрізне шифрування.|Ти|Вийти з цієї групи?',
 en:'Messages|Message|New group|Find a person by name|Type at least 3 letters|Nobody found|No messages yet|Write to a classmate or start a group.|Requests|Invites you to a group|Accept|Decline|Request sent. The chat starts once they accept it.|Wants to message you. They cannot write more until you accept.|Message|Send|Show earlier|started the group|joined the group|left the group|renamed the group:|Group name|Members|Invited|Invite|Leave group|Delete group|The group and all its messages will disappear for everyone. Continue?|Remove|Delete this message for everyone?|Report this message? The moderator will see only this message.|Chat unavailable|Too many messages. Wait a little.|Deleted profile|Today|Yesterday|Your first message arrives as a request.|Back|About the group|Choose at least one person|Chat|Rename|The group is full: up to 50 people.|Only people in the chat see its messages. They are stored encrypted, but this is not end-to-end encryption.|You|Leave this group?',
 sk:'Správy|Napísať|Nová skupina|Nájsť človeka podľa mena|Zadaj aspoň 3 písmená|Nikoho sme nenašli|Zatiaľ žiadne správy|Napíš spolužiakovi alebo založ skupinu.|Žiadosti|Pozýva ťa do skupiny|Prijať|Odmietnuť|Žiadosť odoslaná. Konverzácia sa začne, keď ju druhá strana prijme.|Chce ti napísať. Kým žiadosť neprijmeš, ďalšie správy neprídu.|Správa|Odoslať|Zobraziť staršie|zakladá skupinu|je teraz v skupine|odchádza zo skupiny|mení názov:|Názov skupiny|Členovia|Pozvaní|Pozvať|Opustiť skupinu|Zmazať skupinu|Skupina aj všetky správy zmiznú všetkým. Pokračovať?|Odobrať|Zmazať správu všetkým?|Nahlásiť správu? Moderátor uvidí len ju.|Čet nie je dostupný|Príliš veľa správ. Chvíľu počkaj.|Zmazaný profil|Dnes|Včera|Prvá správa príde ako žiadosť.|Späť|O skupine|Vyber aspoň jedného človeka|Čet|Premenovať|Skupina je plná: môže mať najviac 50 ľudí.|Správy vidia len účastníci četu. Ukladáme ich zašifrované, ale nejde o koncové šifrovanie.|Ty|Opustiť túto skupinu?',
 de:'Nachrichten|Schreiben|Neue Gruppe|Person nach Namen suchen|Gib mindestens 3 Buchstaben ein|Niemand gefunden|Noch keine Nachrichten|Schreib jemandem oder gründe eine Gruppe.|Anfragen|Lädt dich in eine Gruppe ein|Annehmen|Ablehnen|Anfrage gesendet. Der Chat beginnt, sobald sie angenommen wird.|Möchte dir schreiben. Weitere Nachrichten kommen erst, wenn du annimmst.|Nachricht|Senden|Ältere anzeigen|hat die Gruppe gegründet|ist jetzt in der Gruppe|hat die Gruppe verlassen|hat die Gruppe umbenannt:|Gruppenname|Mitglieder|Eingeladen|Einladen|Gruppe verlassen|Gruppe löschen|Die Gruppe und alle Nachrichten verschwinden für alle. Fortfahren?|Entfernen|Nachricht für alle löschen?|Nachricht melden? Der Moderator sieht nur diese eine.|Chat nicht verfügbar|Zu viele Nachrichten. Warte einen Moment.|Gelöschtes Profil|Heute|Gestern|Deine erste Nachricht kommt als Anfrage an.|Zurück|Über die Gruppe|Wähle mindestens eine Person|Chat|Umbenennen|Die Gruppe ist voll: höchstens 50 Personen.|Nur wer im Chat ist, sieht die Nachrichten. Sie werden verschlüsselt gespeichert, aber nicht Ende-zu-Ende verschlüsselt.|Du|Diese Gruppe verlassen?',
 es:'Mensajes|Escribir|Grupo nuevo|Buscar a una persona por su nombre|Escribe al menos 3 letras|No se ha encontrado a nadie|Aún no hay mensajes|Escribe a alguien o crea un grupo.|Solicitudes|Te invita a un grupo|Aceptar|Rechazar|Solicitud enviada. El chat empezará cuando la acepten.|Quiere escribirte. No podrá enviar más mensajes hasta que aceptes.|Mensaje|Enviar|Ver anteriores|ha creado el grupo|se ha unido al grupo|ha salido del grupo|ha cambiado el nombre:|Nombre del grupo|Miembros|Invitados|Invitar|Salir del grupo|Eliminar el grupo|El grupo y todos sus mensajes desaparecerán para todos. ¿Continuar?|Quitar|¿Eliminar este mensaje para todos?|¿Denunciar este mensaje? El moderador solo verá este.|Chat no disponible|Demasiados mensajes. Espera un poco.|Perfil eliminado|Hoy|Ayer|Tu primer mensaje llega como solicitud.|Atrás|Sobre el grupo|Elige al menos a una persona|Chat|Cambiar el nombre|El grupo está lleno: 50 personas como máximo.|Solo quienes están en el chat ven los mensajes. Se guardan cifrados, pero no es un cifrado de extremo a extremo.|Tú|¿Salir de este grupo?',
 fr:'Messages|Écrire|Nouveau groupe|Trouver quelqu’un par son nom|Tape au moins 3 lettres|Aucun résultat|Pas encore de messages|Écris à quelqu’un ou crée un groupe.|Demandes|T’invite dans un groupe|Accepter|Refuser|Demande envoyée. La discussion commence dès qu’elle est acceptée.|Veut t’écrire. Les autres messages n’arriveront qu’une fois la demande acceptée.|Message|Envoyer|Voir les précédents|a créé le groupe|a rejoint le groupe|a quitté le groupe|a renommé le groupe :|Nom du groupe|Membres|Invités|Inviter|Quitter le groupe|Supprimer le groupe|Le groupe et tous ses messages disparaîtront pour tout le monde. Continuer ?|Retirer|Supprimer ce message pour tout le monde ?|Signaler ce message ? Le modérateur ne verra que celui-ci.|Discussion indisponible|Trop de messages. Attends un peu.|Profil supprimé|Aujourd’hui|Hier|Ton premier message arrive comme une demande.|Retour|À propos du groupe|Choisis au moins une personne|Discussion|Renommer|Le groupe est complet : 50 personnes au maximum.|Seules les personnes de la discussion voient les messages. Ils sont stockés chiffrés, mais pas de bout en bout.|Toi|Quitter ce groupe ?',
 pl:'Wiadomości|Napisz|Nowa grupa|Znajdź osobę po nazwie|Wpisz co najmniej 3 litery|Nikogo nie znaleziono|Nie ma jeszcze wiadomości|Napisz do kogoś albo załóż grupę.|Prośby|Zaprasza cię do grupy|Przyjmij|Odrzuć|Prośba wysłana. Rozmowa zacznie się, gdy zostanie przyjęta.|Chce do ciebie napisać. Kolejne wiadomości przyjdą dopiero, gdy przyjmiesz prośbę.|Wiadomość|Wyślij|Pokaż starsze|zakłada grupę|jest teraz w grupie|opuszcza grupę|zmienia nazwę:|Nazwa grupy|Członkowie|Zaproszeni|Zaproś|Opuść grupę|Usuń grupę|Grupa i wszystkie wiadomości znikną dla wszystkich. Kontynuować?|Usuń|Usunąć tę wiadomość dla wszystkich?|Zgłosić tę wiadomość? Moderator zobaczy tylko ją.|Czat niedostępny|Za dużo wiadomości. Poczekaj chwilę.|Usunięty profil|Dzisiaj|Wczoraj|Pierwsza wiadomość przyjdzie jako prośba.|Wstecz|O grupie|Wybierz co najmniej jedną osobę|Czat|Zmień nazwę|Grupa jest pełna: najwyżej 50 osób.|Wiadomości widzą tylko osoby na czacie. Są przechowywane zaszyfrowane, ale nie jest to szyfrowanie end-to-end.|Ty|Opuścić tę grupę?',
 zh:'消息|发消息|新建群组|按名字找人|请至少输入 3 个字母|没有找到任何人|还没有消息|给同学发消息，或新建一个群组。|请求|邀请你加入群组|接受|拒绝|请求已发送。对方接受后即可开始聊天。|想给你发消息。接受之前，对方无法继续发送。|消息|发送|显示更早的消息|创建了群组|加入了群组|退出了群组|修改了群名：|群组名称|成员|已邀请|邀请|退出群组|删除群组|群组及所有消息将对所有人消失。继续吗？|移除|要为所有人删除此消息吗？|要举报此消息吗？管理员只会看到这一条。|聊天不可用|消息太多，请稍等。|已删除的用户|今天|昨天|你的第一条消息会以请求的形式送达。|返回|关于群组|请至少选择一个人|聊天|重命名|群组已满：最多 50 人。|只有聊天成员能看到消息。消息以加密方式存储，但并非端到端加密。|你|要退出此群组吗？'
}
const im=i=>(chatWords[lang]||chatWords.en).split('|')[i]
// How often an open page asks for news, in milliseconds. A page nobody touches for 5 minutes asks four times less.
const pace={feed:15000,chats:15000,talk:4000}
let touched=Date.now()
for(const name of ['pointerdown','keydown','scroll','focus'])window.addEventListener(name,()=>{
 const slept=Date.now()-touched>60000
 touched=Date.now()
 if(slept){planWatch();planChats()}
},{passive:true,capture:true})
// The page is redrawn often, and that must not put off a question that is already planned for an earlier time.
const sooner=(due,delay)=>due>Date.now()&&due<=Date.now()+delay
let watchDue=0,chatDue=0
// An open chat asks often while people write or read, then half as often after a minute and rarely after three.
let lively=0
const rest=what=>{
 const idle=Date.now()-Math.max(touched,what==='talk'?lively:0)
 if(what==='feed'&&modal.open&&modal.classList.contains('qrModal'))what='talk'
 return pace[what]*(idle>(what==='talk'?180000:300000)?4:what==='talk'&&idle>60000?2:1)
}
let chatsOn=false,unread=0,chatVersion='',chatPeople=[],chatList=null,talk=null,talkKey=null,talkError=false,chatWait,chatTimer,chatDelay=1000,chatTurn=0,chatShown=0,chatReports=[]
const known=new Map(),drafts=new Map()
const chatKey=()=>location.hash.startsWith('#chat/')?location.hash.slice(6):''
const chatLive=()=>chatsOn&&!locked&&!!state?.profile&&tab==='chats'&&!document.hidden&&navigator.onLine!==false
const named=a=>a?.name||im(33)
// Notifications are opt-in per account and browser. No message content goes on the lock screen.
const supportsAlerts=()=>shares()&&chatsOn&&!!state?.profile&&!locked&&typeof window.Notification?.requestPermission==='function'
const alertKey=()=> 'folioAlerts.'+state.authors[0].ref
const alertsOn=()=>supportsAlerts()&&Notification.permission==='granted'&&localStorage.getItem(alertKey())==='1'
const muted=id=>localStorage.getItem(alertKey()+'.'+id)==='1'
let alertTimer,alertVersion='',checkingAlerts=false,hiddenAt=0
const alertTimes=new Map()
const fromAlert=(id,page)=>{if(modal.open||edited())return;if(typeof page==='string'&&shares()&&state?.profile&&!locked)openRemind(page);else if(typeof id==='string'&&supportsAlerts())openTalk(id)}
async function showAlert(c){
 const options={tag:'folio-'+c.id,body:word(c.last?.event?'eventChange':'newMessage'),icon:'/192.png',data:{chat:c.id}}
 try{
  const worker=await navigator.serviceWorker?.getRegistration?.()
  if(!alertsOn()||muted(c.id))return
  if(worker?.showNotification)return await worker.showNotification('Folio Campus',options)
  const n=new Notification('Folio Campus',options)
  n.onclick=()=>{n.close();window.focus();fromAlert(c.id)}
 }catch{}
}
async function checkAlerts(version){
 if(checkingAlerts||!alertsOn()||version&&version===alertVersion)return
 checkingAlerts=true
 try{
  if(!version&&alertVersion){
   const r=await api('/chats?quick=1&since='+encodeURIComponent(alertVersion),{signal:AbortSignal.timeout(20000)})
   if(r.status!==200)return
  }
  const v=await chatCall({op:'list'},true)
  if(!ok(v)||!alertsOn())return
  for(const c of v.chats){
   if(alertVersion&&c.unread&&c.last&&!c.last.mine&&!muted(c.id)&&c.at>(alertTimes.get(c.id)||0)&&(document.hidden||chatKey()!==c.id))showAlert(c)
   alertTimes.set(c.id,c.at)
  }
  alertVersion=chatVersion
 }catch{}finally{checkingAlerts=false}
}
function planAlerts(){
 clearTimeout(alertTimer)
 if(!alertsOn())return
 if(!alertVersion)checkAlerts()
 alertTimer=setTimeout(()=>{
  if(navigator.onLine!==false&&!livePage()&&!chatLive())checkAlerts()
  planAlerts()
 // The free database counts requests, so a window left in the background asks less often after ten minutes.
 },document.hidden&&Date.now()-hiddenAt>600000?300000:60000)
}
async function switchAlerts(e){
 const input=e.target,on=input.checked
 input.disabled=true
 try{
  if(on&&await Notification.requestPermission()!=='granted'){input.checked=false;toast(word('alertDenied'));return}
  if(!supportsAlerts())return
  if(on)localStorage.setItem(alertKey(),'1')
  else localStorage.removeItem(alertKey())
  alertVersion='';alertTimes.clear();planAlerts()
 }catch{input.checked=false;toast(word('alertDenied'))}finally{input.disabled=false}
}
function clearChats(){
 clearTimeout(alertTimer);alertVersion='';alertTimes.clear()
 chatWait?.abort();clearTimeout(chatTimer);chatDue=0;chatTurn++
 chatVersion='';unread=0;chatPeople=[];chatList=talk=talkKey=null;chatReports=[];known.clear();drafts.clear();paintInbox()
}
function noteChats(res){
 const header=res.headers.get('x-folio-chats')
 if(!header||locked)return
 const [version,count]=header.split(':')
 chatsOn=true;unread=+count
 if(alertsOn()&&version!==alertVersion)queueMicrotask(()=>checkAlerts(version))
 // Our own change makes the running wait out of date, so it starts again at once.
 if(res.url!=='feed'&&version!==chatVersion){chatVersion=version;chatWait?.abort()}
 paintInbox()
}
function paintInbox(){
 const b=$('inbox')
 b.hidden=!chatsOn||locked||!state?.profile
 if(b.hidden)return
 b.title=im(0)+(unread?' · '+unread:'');b.setAttribute('aria-label',b.title);b.setAttribute('aria-current',tab==='chats'?'page':'false')
 const face=icon('bubble')+'<span class=name>'+im(0)+'</span>'+(unread?counter(b,unread):'')
 if(b.face!==face){b.innerHTML=face;b.face=face}
 if(!unread)delete b.dataset.count
}
async function chatCall(data,quiet){
 const turn=chatTurn
 try{
  const res=await api('/chats',{method:'POST',headers:{'Content-Type':'application/json','X-Folio':'1'},body:JSON.stringify(data)})
  if(res.status===428||turn!==chatTurn)return null
  if(res.status===401){location.replace('/');return null}
  const v=await res.json().catch(()=>({}))
  if(turn!==chatTurn)return null
  if(!res.ok){
   if(!quiet)say(v.error==='upload'?word('fileLimit'):v.error==='files'?word('fileDaily'):v.error==='words'?wordsRefused[lang]||wordsRefused.en:v.error==='wait'?im(12):v.error==='full'&&data.op!=='write'?im(42):v.error==='people'?im(39):res.status===429?im(32):res.status===404?im(31):t('Nepodařilo se spojit se serverem. Zkus to znovu.','Нет связи с сервером. Попробуй ещё раз.'))
   return {failed:res.status}
  }
  noteChats(res)
  for(const p of v.people||[])if(p.ref&&p.name)known.set(p.ref,p)
  return v
 }catch{
  if(!quiet&&turn===chatTurn)say(t('Nepodařilo se spojit se serverem. Zkus to znovu.','Нет связи с сервером. Попробуй ещё раз.'))
  return {failed:0}
 }
}
function say(text){if(modal.open&&$('error'))$('error').textContent=text;else toast(text)}
const ok=v=>v&&v.failed===undefined
const chatTime=at=>new Date(at).toLocaleTimeString(lang,{hour:'2-digit',minute:'2-digit'})
const sameDay=(a,b)=>new Date(a).toDateString()===new Date(b).toDateString()
const chatDay=at=>sameDay(at,Date.now())?im(34):sameDay(at,Date.now()-86400000)?im(35):new Date(at).toLocaleDateString(lang,{day:'numeric',month:'long'})
const eventDate=at=>new Date(at).toLocaleString(lang,{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit',...new Date(at).getFullYear()===new Date().getFullYear()?{}:{year:'numeric'}})
const nearDate=at=>{
 const day=new Date();day.setDate(day.getDate()+1)
 return sameDay(at,Date.now())||sameDay(at,day)?(sameDay(at,day)?ew(7):im(34))+', '+chatTime(at):eventDate(at)
}
const minutes=n=>new Intl.NumberFormat(lang,{style:'unit',unit:'minute',unitDisplay:'short'}).format(n)
function eventText(e,text,update){
 const subject=update?.subject||''
 if(e==='session')return [word('planned')+' '+subject,eventDate(update.start)+' · '+update.place].join('\n')
 if(e==='sessionCancelled')return subject+' · '+word('cancelled')
 if(e==='archive')return word('archived')
 if(e!=='edit')return ({made:im(17),join:im(18),left:im(19),name:im(20)+' '+text,come:ew(9),gone:ew(10),cancel:ew(12)})[e]||text
 const show=(k,v)=>!v?'—':k==='start'?eventDate(v):k==='duration'?minutes(v):v
 const labels={title:msg(16),place:msg(17),start:msg(18),limit:msg(19),details:msg(20),course:word('course'),language:word('language'),semester:word('semester'),duration:word('duration')}
 const lines=text.split(',').map(k=>{
  // A long description only says that it changed; the new text is on the page of the event.
  const values=k==='details'?null:update?.changes?.[k]
  return (labels[k]||k)+(values?': '+values.map(v=>show(k,v)).join(' → '):'')
 })
 return ew(11)+' '+(update?[subject,...lines].filter(Boolean).join('\n'):lines.join(', '))
}
const groupFace=c=>`<span class="avatar groupFace">${icon(c.event?'event':'group')}</span>`
function chatsPage(){
 const key=chatKey()
 document.body.classList.toggle('inChat',!!key)
 clearTimeout(expiry)
 if(!key){
  talk=talkKey=null
  paintChats()
 }else{
  if(talkKey!==key){talk=null;talkKey=key;talkError=false}
  paintTalk(true)
 }
 loadChats()
}
async function loadChats(){
 const key=chatKey()
 if(tab!=='chats')return
 if(!chatsOn){$('main').innerHTML='<div class=box>'+im(31)+'</div>';return}
 const fresh=key.startsWith('new/'),shown=chatShown
 const v=await chatCall(!key?{op:'list'}:fresh?{op:'with',ref:key.slice(4)}:{op:'open',id:key},true)
 if(!v||tab!=='chats'||chatKey()!==key)return
 // Something newer is on the screen already, so this answer may be old: ask again.
 if(shown!==chatShown)return loadChats()
 if(!ok(v)){
  if(v.failed===404&&key){talk=null;talkError=true;paintTalk(true)}
  else if(!talk&&!chatList)$('main').innerHTML=`<div class=box>${t('Nepodařilo se spojit se serverem. Zkus to znovu.','Нет связи с сервером. Попробуй ещё раз.')} ${btn('im:reload',t('Obnovit','Обновить'))}</div>`
  planChats(5000);return
 }
 if(!key){chatPeople=v.people;chatList=v.chats;paintChats()}
 else showTalk(v)
 planChats()
}
// Puts the answer of any chat request on the screen.
function showTalk(v,paint=true){
 chatShown++
 if(v.chat){
  let old=talk?.id===v.chat.id?talk:null
  const person=(list,i)=>list[i]
  // After a long sleep there may be messages between the old and the new part, so load earlier ones again.
  if(old?.messages.length&&v.chat.messages[0]?.n>old.messages.at(-1).n+1)old=null
  const plain=m=>({...m,who:person(v.people,m.who)})
  const next={...v.chat,pinned:v.chat.pinned&&plain(v.chat.pinned),who:person(v.people,v.chat.who),messages:v.chat.messages.map(plain),members:v.chat.members.map(i=>v.people[i]),invited:v.chat.invited.map(i=>v.people[i]),early:old?.early||[]}
  if(old?.early.length){
   // Messages that moved to a page since the last look would otherwise disappear.
   const first=next.messages[0]?.n??Infinity,seen=new Set(old.early.map(m=>m.n))
   next.early=[...old.early,...old.messages.filter(m=>m.n<first&&!seen.has(m.n))]
   next.older=old.older
  }
  talk=next
  if(talkKey!==talk.id){drafts.delete(talkKey);talkKey=talk.id;history.replaceState(null,'',location.pathname+location.search+'#chat/'+talk.id)}
 }else talk={id:'',kind:'direct',state:'new',who:v.people[v.who],messages:[],early:[],older:-1,members:[],invited:[]}
 if(paint)paintTalk()
}
function paintChats(){
 const rows=chatList||[],asks=rows.filter(c=>c.state==='request'||c.state==='invite'),open=rows.filter(c=>!asks.includes(c))
 const row=c=>{
  const p=chatPeople[c.who],group=c.kind==='group',last=c.last
  const text=c.state==='invite'?named(p)+' · '+im(9):last?(last.mine?im(44)+': ':group?named(chatPeople[last.who])+(last.event?' ':': '):'')+(last.event?eventText(last.event,last.text,last.update):last.text):''
  return `<button type=button class="talkRow${c.unread?' fresh':''}" data-a="im:go:${esc(c.id)}">${group?groupFace(c):avatar(named(p),p.photo)}<span class=talkText><b>${esc(group?c.name:named(p))}</b><small>${esc(text)}</small></span><span class=talkSide><small>${sameDay(c.at,Date.now())?chatTime(c.at):new Date(c.at).toLocaleDateString(lang,{day:'numeric',month:'numeric'})}</small>${c.unread?'<span class=badge>'+c.unread+'</span>':''}</span></button>`
 }
 $('main').innerHTML=`<div class="row chatsTop"><h2>${im(0)}</h2>${btn('im:group','','group','soft push',im(2))}${btn('im:find','','pen','primary',im(1))}</div>
 ${asks.length?`<h3>${im(8)}</h3><div class=talkList>${asks.map(row).join('')}</div>`:''}
 ${open.length?`${asks.length?'<h3>'+im(0)+'</h3>':''}<div class=talkList>${open.map(row).join('')}</div>`:chatList&&!asks.length?`<div class=blankUser>${blank('chat')}<h3>${im(6)}</h3><p>${im(7)}</p>${btn('im:find',im(1),'pen','primary')}</div>`:chatList?'':`<div class="talkList ghosts" role=progressbar>${'<div class=talkRow><i></i><span><i></i><i></i></span></div>'.repeat(4)}</div>`}
 <small class=chatNote>${im(43)}</small>`
}
function attachmentLink(m){
 if(!m.file)return ''
 if(m.file.until<=Date.now())return `<small>${word('unavailable')}</small>`
 return btn('im:file:'+m.n,m.file.name+' · '+Math.ceil(m.file.size/1000)+' KB','attach','fileLink')
}
function pinnedRow(){
 const m=talk.pinned
 return m?`<div class=pinRow><div><small>${word('pinned')} · ${esc(named(m.who))}</small>${rich(m.text)}${attachmentLink(m)}</div>${talk.mine?btn('im:pin:0','','x','only',word('unpin')):''}</div>`:''
}
async function downloadFile(id,n){
 const result=await chatCall({op:'file',id,n})
 if(!ok(result)||talkKey!==id)return
 const data=Uint8Array.from(atob(result.data),c=>c.charCodeAt(0)),{name}=result
 if(savesFiles()){
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([data],{type:'application/octet-stream'}))
  a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
  return
 }
 // The apps cannot save a file themselves: a picture opens here, anything else goes through the system's own menu.
 const type={pdf:'application/pdf',png:'image/png',jpg:'image/jpeg'}[name.split('.').pop()]
 const file=new File([data],name,{type})
 if(type!=='application/pdf'){
  const url=URL.createObjectURL(file)
  popup(esc(name),`<img class=filePicture src="${url}" alt="${esc(name)}">`)
  modal.addEventListener('close',()=>URL.revokeObjectURL(url),{once:true})
  return
 }
 if(navigator.canShare?.({files:[file]}))try{return await navigator.share({files:[file]})}catch(e){if(e.name==='AbortError')return}
 say(word('fileBrowser'))
}
function attachFile(){
 const id=talk.id
 popup(word('file'),`<p>${word('to')} · <b>${esc(talk.kind==='group'?talk.name:named(talk.who))}</b></p>
 <small>${word('fileLimit')} ${talk.kind==='group'?word('history'):''}</small>
 <label>${word('file')}<input type=file name=file required accept=".png,.jpg,.jpeg,.pdf"></label><small id=fileSize></small>
 <textarea name=text rows=2 maxlength=1000 placeholder="${im(14)}" aria-label="${im(14)}"></textarea><button class=primary>${im(15)}</button>`)
 const f=$('dialogform'),pick=f.elements.file,send=f.querySelector('.primary')
 send.disabled=true
 pick.onchange=()=>{
  const size=pick.files[0]?.size||0
  send.disabled=!size||size>1000000
  $('fileSize').textContent=Math.ceil(size/1000)+' KB / 1000 KB'
 }
 f.onsubmit=async e=>{
  e.preventDefault()
  const file=pick.files[0]
  if(!file||send.disabled||talkKey!==id)return
  send.disabled=true
  try{
   const data=await new Promise((resolve,reject)=>{
    const reader=new FileReader()
    reader.onload=()=>resolve(reader.result.split(',')[1]);reader.onerror=reject;reader.readAsDataURL(file)
   })
   if(!f.isConnected||!modal.open||id!==talkKey)return
   const v=await chatCall({op:'send',id,text:f.elements.text.value,upload:{name:file.name,data}})
   if(ok(v)&&talkKey===id){if(f.isConnected)modal.close();showTalk(v)}
  }catch{say(word('fileLimit'))}finally{send.disabled=false}
 }
}
function talkMessages(){
 let day='',who=null
 return [...talk.early,...talk.messages].map(m=>{
  const date=sameDay(m.at,day||0)?'':`<div class=talkDay>${chatDay(m.at)}</div>`,same=!date&&who===m.who.ref
  day=m.at;who=m.event?null:m.who.ref
  if(m.event)return date+`<div class=talkEvent>${esc(named(m.who))} ${esc(eventText(m.event,m.text,m.update))}${talk.event&&['edit','session'].includes(m.event)?btn('event:'+(m.update?.session||talk.id),ew(8),'campus'):''}</div>`
  const pinned=talk.pinned?.n===m.n
  const pin=talk.kind==='group'&&talk.mine?btn('im:pin:'+(pinned?0:m.n),'','tack','tool',word(pinned?'unpin':'pinMessage')):''
  const tool=m.mine?btn('im:unsend:'+m.n,'','trash','tool',t('Smazat','Удалить')):talk.state==='new'?'':btn('im:report:'+m.n,'','flag','tool'+(m.flagged?' danger':''),m.flagged?reportSent[lang]||reportSent.en:t('Nahlásit','Пожаловаться'))
  return date+`<div class="bubble${m.mine?' mine':''}${same?' same':''}">${talk.kind==='group'&&!m.mine&&!same?`<button type=button class=from data-a="im:person:${esc(m.who.ref)}">${esc(named(m.who))}</button>`:''}<div class=line><p>${m.text===m.file?.name?'':rich(m.text)}${attachmentLink(m)}<small>${chatTime(m.at)}</small></p>${pin}${tool}</div></div>`
 }).join('')
}
function talkFoot(){
 const c=talk
 if(c.state==='request'||c.state==='invite')return `<div class=askBox><p>${c.state==='invite'?esc(named(c.who))+' · '+im(9):im(13)}</p><div class=row>${btn('im:decline',im(11),'','soft')}${btn('im:accept',im(10),'','primary')}</div></div>`
 if(c.state==='asked')return `<p class=askBox>${im(12)}</p>`
 return `<form id=say>${c.state==='new'&&!isFriend(c.who?.ref)?'<small>'+im(36)+'</small>':''}<div class=row>${c.state==='open'&&shares()?btn('im:attach','','attach','only',word('file')):''}<textarea name=text rows=1 maxlength=1000 placeholder="${im(14)}" aria-label="${im(14)}" enterkeyhint=send></textarea>${btn('im:send','','plane','primary',im(15))}</div></form>`
}
function paintTalk(whole){
 if(talkError){
  $('main').innerHTML=`<div class=talk><div class="row talkTop">${btn('im:list','','arrow','back',im(37))}<b>${im(31)}</b></div></div>`;return
 }
 if(!talk){$('main').innerHTML=`<div class=talk><div class="row talkTop">${btn('im:list','','arrow','back',im(37))}</div><div class=chatWait><i class=loadTrack role=progressbar></i></div></div>`;return}
 const group=talk.kind==='group',title=group?talk.name:named(talk.who),box=$('talkLog')
 const top=`${btn('im:list','','arrow','back',im(37))}<button type=button class=talkName data-a="${talk.event?'event:'+esc(talk.id):group?talk.state==='open'?'im:about':'im:none':'im:person:'+esc(talk.who.ref)}"${group?' title="'+(talk.event?ew(8):im(38))+'"':''}>${group?groupFace(talk):avatar(title,talk.who.photo)}<span><b>${esc(title)}</b>${group?'<small>'+im(22)+': '+talk.count+'</small>':talk.who.home?'<small>'+esc(faculties[talk.who.home])+'</small>':''}</span></button>`
 const alertButton=alertsOn()&&talk.id?btn('im:mute','',muted(talk.id)?'silent':'bell','only',word(muted(talk.id)?'unmute':'mute')):''
 const list=(talk.older>=0?`<div class=chatWait>${btn('im:older',im(16),'','soft')}</div>`:'')+talkMessages()
 const mode=talk.id+talk.state+lang
 if(whole||!box||box.dataset.mode!==mode&&box.dataset.mode){
  const field=$('say')?.elements.text,focus=field&&field===document.activeElement
  $('main').innerHTML=`<div class=talk><div class="row talkTop">${top}${alertButton}</div><div id=pinBox>${pinnedRow()}</div><div id=talkLog role=log aria-live=polite>${list}</div><div id=talkFoot>${talkFoot()}</div></div>`
  $('talkLog').dataset.mode=mode
  setupSay(focus)
  $('talkLog').scrollTop=$('talkLog').scrollHeight
  return
 }
 // Only the messages change, so the text being typed and the keyboard stay as they are.
 const low=box.scrollHeight-box.scrollTop-box.clientHeight<90
 document.querySelector('.talkTop').innerHTML=top+alertButton
 $('pinBox').innerHTML=pinnedRow()
 if(box.innerHTML!==list){
  const before=box.querySelectorAll('.bubble').length
  box.innerHTML=list;if(low)box.scrollTop=box.scrollHeight
  const rows=box.querySelectorAll('.bubble')
  if(low&&rows.length===before+1&&!reduce.matches)rows[before].animate?.([{opacity:0,transform:'translateY(14px) scale(.94)'},{opacity:1,transform:'none'}],{duration:320,easing:'cubic-bezier(.3,1.6,.5,1)'})
 }
 box.dataset.mode=mode
}
function setupSay(focus){
 const f=$('say')
 if(!f)return
 const field=f.elements.text,key=talkKey
 const grow=()=>{field.style.height='auto';field.style.height=Math.min(field.scrollHeight,140)+'px'}
 field.value=drafts.get(key)||''
 field.oninput=()=>{drafts.set(key,field.value);grow()}
 // Enter sends on a computer. On a phone it stays a new line.
 field.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&matchMedia('(hover: hover)').matches){e.preventDefault();sendMessage()}}
 f.onsubmit=e=>{e.preventDefault();sendMessage()}
 if(focus)field.focus({preventScroll:true})
 grow()
}
let sending=false
async function sendMessage(){
 const f=$('say'),field=f?.elements.text,text=field?.value.trim(),key=talkKey
 if(!text||sending||!talk)return
 sending=true;f.classList.add('sending')
 const v=await chatCall(talk.id?{op:'send',id:talk.id,text}:{op:'write',ref:talk.who.ref,text})
 sending=false;$('say')?.classList.remove('sending')
 if(!ok(v)){if(v?.failed===409)loadChats();return}
 drafts.delete(key)
 if(tab!=='chats'||talkKey!==key)return
 const now=$('say')?.elements.text
 // Text typed while the message was on its way stays.
 if(now){if(now.value.trim()===text){now.value='';now.style.height='auto'}else drafts.set(v.chat.id,now.value)}
 showTalk(v);$('talkLog').scrollTop=$('talkLog').scrollHeight
 planChats()
}
function planChats(delay=rest(chatKey()?'talk':'chats')){
 if(chatLive()&&sooner(chatDue,delay))return
 clearTimeout(chatTimer);chatDue=0
 if(!chatLive()){chatWait?.abort();return}
 if(!chatWait&&chatVersion){chatTimer=setTimeout(watchChats,delay);chatDue=Date.now()+delay}
}
async function watchChats(){
 chatDue=0
 if(!chatLive()||chatWait)return
 const ctrl=new AbortController(),since=chatVersion,turn=chatTurn
 chatWait=ctrl
 const limit=setTimeout(()=>ctrl.abort(),32000)
 let changed=false,delay
 try{
  const res=await api('/chats?quick=1&since='+encodeURIComponent(since),{signal:ctrl.signal})
  if(res.status===401)return location.replace('/')
  if(res.status===428)return
  if(!res.ok)throw Error('watch')
  changed=res.status===200&&since===chatVersion;chatDelay=1000
 }catch{if(!ctrl.signal.aborted){delay=chatDelay+Math.random()*500;chatDelay=Math.min(300000,chatDelay*2)}}
 finally{
  clearTimeout(limit);chatWait=null
  if(changed)lively=Date.now()
  if(turn===chatTurn)changed&&chatLive()?loadChats():planChats(delay)
 }
}
function resumeChats(){if(chatLive()){chatWait?.abort();loadChats()}else planChats()}
document.addEventListener('visibilitychange',resumeChats)
document.addEventListener('visibilitychange',()=>{hiddenAt=document.hidden?Date.now():0;planAlerts()})
window.addEventListener('online',resumeChats)
window.addEventListener('offline',()=>planChats())
window.addEventListener('pagehide',()=>{clearTimeout(chatTimer);chatDue=0;chatWait?.abort()})
window.addEventListener('pageshow',e=>{if(e.persisted)resumeChats()})
// The keyboard covers the bottom of the page, so the chat takes only the visible part.
// Phone browsers also push that part down without a change of size, so the chat follows both.
const eye=window.visualViewport
function follow(){
 // Two fingers enlarge the page. That is no keyboard.
 if(!eye||eye.scale>1.01)return
 const root=document.documentElement
 root.style.setProperty('--seen',eye.height+'px')
 root.style.setProperty('--away',Math.max(0,eye.offsetTop)+'px')
 root.toggleAttribute('data-keys',innerHeight-eye.height>120)
}
eye?.addEventListener('resize',()=>{
 if(tab==='chats'&&$('talkLog'))scrollTo(0,0)
 follow()
 if(tab==='chats'&&$('talkLog'))$('talkLog').scrollTop=$('talkLog').scrollHeight
})
eye?.addEventListener('scroll',follow)
// Some browsers report the size before the keyboard has finished moving.
for(const name of ['focusin','focusout'])document.addEventListener(name,e=>{if(e.target.closest?.('#say'))setTimeout(follow,400)})
// Finds people by name. "many" keeps a list of chosen people for a group.
function pickPeople(title,many,done,extra=''){
 const chosen=new Map()
 let found=[],wait,turn=0
 popup(title,`${extra}<label>${im(3)}<input id=findPeople type=search maxlength=36 autocomplete=off></label>${many?'<div id=chosen class=row></div>':''}<div id=found><p class=muted>${im(4)}</p></div>${many?'<button class=primary>'+(extra?im(2):im(24))+'</button>':''}`)
 const field=$('findPeople'),box=$('found')
 const paint=()=>{
  if(many)$('chosen').innerHTML=[...chosen.values()].map(p=>`<button type=button class=soft data-pick="${esc(p.ref)}">${esc(p.name)} ×</button>`).join('')
  if(field.value.trim().length<3)box.innerHTML=`<p class=muted>${im(4)}</p>`
  else box.innerHTML=found.filter(p=>!chosen.has(p.ref)).map(p=>`<button type=button class=talkRow data-pick="${esc(p.ref)}">${avatar(p.name,p.photo)}<span class=talkText><b>${esc(p.name)}</b><small>${esc([at(p),p.home].filter(Boolean).join(' · '))}</small></span></button>`).join('')||(found.length?'':`<p class=muted>${im(5)}</p>`)
 }
 field.oninput=()=>{
  clearTimeout(wait);const now=++turn
  if(field.value.trim().length<3){found=[];return paint()}
  wait=setTimeout(async()=>{
   const v=await chatCall({op:'find',q:field.value})
   if(now!==turn||!ok(v)||$('findPeople')!==field)return
   found=v.found.map(i=>v.people[i]);$('error').textContent='';paint()
  },350)
 }
 $('dialogform').onclick=e=>{
  const ref=e.target.closest('[data-pick]')?.dataset.pick
  if(!ref)return
  if(!many)return done(ref)
  if(chosen.has(ref))chosen.delete(ref)
  else if(chosen.size<49)chosen.set(ref,found.find(p=>p.ref===ref))
  field.value='';found=[];turn++;paint();field.focus()
 }
 $('dialogform').onsubmit=async e=>{
  e.preventDefault()
  if(!many)return
  if(!chosen.size){$('error').textContent=im(39);return}
  const button=e.target.querySelector('.primary');button.disabled=true
  await done([...chosen.keys()],new FormData(e.target).get('name'))
  button.disabled=false
 }
 ;(many&&extra?$('dialogform').elements.namedItem('name'):field).focus()
}
function openTalk(key){if(modal.open)modal.close();visit('chats',key)}
function aboutGroup(){
 const row=(p,asked)=>`<div class="row blockedRow">${avatar(named(p),p.photo)}<b>${esc(named(p))}</b>${talk.mine&&!p.mine?btn('im:kick:'+p.ref,im(28),'','push danger'):''}</div>`
 popup(esc(talk.name),`${talk.mine?`<div class=row>${btn('im:invite',im(24),'add','soft')}${btn('im:rename',im(41),'pen','soft')}</div>`:''}<h3>${im(22)} · ${talk.members.length}</h3>${talk.members.map(p=>row(p)).join('')}${talk.invited.length?`<h3>${im(23)} · ${talk.invited.length}</h3>${talk.invited.map(p=>row(p)).join('')}`:''}<div class="row groupEnd">${btn('im:leave',im(25),'','danger')}${talk.mine?btn('im:drop',im(26),'trash','danger'):''}</div>`)
}
async function chatAction(sub,arg){
 const id=talk?.id
 if(sub==='none')return
 if(sub==='list')return visit('chats')
 if(sub==='reload')return chatsPage()
 if(sub==='go')return openTalk(arg)
 if(sub==='to')return openTalk('new/'+arg)
 if(sub==='send')return sendMessage()
 if(sub==='find')return pickPeople(im(1),false,ref=>openTalk('new/'+ref))
 if(sub==='group')return pickPeople(im(2),true,async(refs,name)=>{
  const v=await chatCall({op:'group',name,refs})
  if(ok(v))openTalk(v.chat.id)
 },`<label>${im(21)}<input name=name required maxlength=60 pattern=".*\\S.*"></label>`)
 if(sub==='person'){
  const p=known.get(arg)
  if(!p)return
  let i=state.authors.findIndex(a=>a.ref===arg)
  if(i<0)i=state.authors.push(p)-1
  return showPerson(i)
 }
 if(!talk)return
 if(sub==='mute'&&alertsOn()){
  if(muted(id))localStorage.removeItem(alertKey()+'.'+id)
  else localStorage.setItem(alertKey()+'.'+id,'1')
  return paintTalk()
 }
 if(sub==='attach')return attachFile()
 if(sub==='file')return downloadFile(id,+arg)
 if(sub==='pin'){
  const v=await chatCall({op:'pin',id,n:+arg||null})
  if(ok(v)&&talk?.id===id)showTalk(v)
  return
 }
 if(sub==='about')return aboutGroup()
 if(sub==='invite')return pickPeople(im(24),true,async refs=>{
  const v=await chatCall({op:'invite',id,refs})
  if(ok(v)){modal.close();showTalk(v)}
 })
 if(sub==='rename'){
  popup(im(41),`<label>${im(21)}<input name=name required maxlength=60 pattern=".*\\S.*" value="${esc(talk.name)}"></label><button class=primary>${t('Potvrdit','Подтвердить')}</button>`)
  $('dialogform').onsubmit=async e=>{
   e.preventDefault()
   const v=await chatCall({op:'rename',id,name:new FormData(e.target).get('name')})
   if(ok(v)){modal.close();showTalk(v)}
  }
  return
 }
 if(sub==='kick'){
  const v=await chatCall({op:'kick',id,ref:arg})
  if(ok(v)){showTalk(v);aboutGroup()}
  return
 }
 if(sub==='older'){
  const box=$('talkLog'),height=box.scrollHeight,v=await chatCall({op:'older',id,page:talk.older})
  if(!ok(v)||talk?.id!==id)return
  const seen=new Set([...talk.early,...talk.messages].map(m=>m.n))
  talk.early=[...v.messages.filter(m=>!seen.has(m.n)).map(m=>({...m,who:v.people[m.who]})),...talk.early];talk.older=v.older
  paintTalk();$('talkLog').scrollTop=$('talkLog').scrollHeight-height
  return
 }
 if(sub==='unsend'||sub==='report'){
  const n=+arg,m=[...talk.early,...talk.messages].find(m=>m.n===n)
  if(!m||m.flagged||!await ask(im(sub==='unsend'?29:30),sub==='unsend'?t('Smazat','Удалить'):t('Nahlásit','Пожаловаться')))return
  if(!ok(await chatCall({op:sub,id,n}))||talk?.id!==id)return
  if(sub==='report'){m.flagged=true;toast(reportSent[lang]||reportSent.en)}
  else{
   if(talk.pinned?.n===n)delete talk.pinned
   for(const k of ['early','messages'])talk[k]=talk[k].filter(m=>m.n!==n)
  }
  return paintTalk()
 }
 if(sub==='accept'){const v=await chatCall({op:'accept',id});if(ok(v))showTalk(v);return}
 if(sub==='leave'&&!await ask(im(45),im(25))||sub==='drop'&&!await ask(im(27),im(26)))return
 if(['decline','leave','drop'].includes(sub)&&ok(await chatCall({op:sub,id}))){if(modal.open)modal.close();chatList=null;visit('chats')}
}
// Reported messages join the admin's list of reports.
async function loadChatReports(data={op:'reports'}){
 if(!state?.admin||!chatsOn)return
 const v=await chatCall(data,data.op==='reports')
 if(!ok(v))return
 chatReports=v.reports.map(r=>({...r,who:v.people[r.who]}))
 const row=document.querySelector('[data-a=reports] small')
 if(row)row.textContent=reported().length+chatReports.length
 paintAlarm()
}

const bw=i=>(blockWords[lang]||blockWords.en).split('|')[i]
const contact='sharapajura@icloud.com'
async function blockPerson(i){
 const a=state.authors[i]
 if(modal.open)modal.close()
 if(!a||a.mine||!await ask(bw(1)+' '+a.name+'?',bw(0)))return
 if(await refresh({op:'block',ref:a.ref})){visit('feed');toast(bw(2))}
}
function blockedList(){
 popup(bw(3),state.blocked.map(x=>`<div class="row blockedRow">${avatar(x.name,'')}<b>${esc(x.name)}</b>${btn('unblock:'+x.ref,bw(4),'','soft push')}</div>`).join(''))
}
// Friends, usernames and personal QR codes.
Object.assign(paths,{
 qr:'M4 4H10V10H4ZM14 4H20V10H14ZM4 14H10V20H4ZM14 14H16V16H14ZM20 14V16M18 18V20H20M14 20V19',
 scan:'M3 8V5A2 2 0 0 1 5 3H8M16 3H19A2 2 0 0 1 21 5V8M21 16V19A2 2 0 0 1 19 21H16M8 21H5A2 2 0 0 1 3 19V16M6 12H18',
 befriend:'M13 8A4 4 0 1 1 5 8A4 4 0 1 1 13 8M2 20A7 7 0 0 1 16 20M19 8V14M16 11H22',
 people:'M13 8A4 4 0 1 1 5 8A4 4 0 1 1 13 8M2 20A7 7 0 0 1 16 20M16 4.5A4 4 0 0 1 16 11.5M18.5 14.5A7 7 0 0 1 22 20',
 check:'M5 13L10 18L19 7',at:'M16 12A4 4 0 1 1 8 12A4 4 0 1 1 16 12M16 8V13A2.5 2.5 0 0 0 21 13V12A9 9 0 1 0 17 19.5'
})
const friendWords={
 ru:'Добавить в друзья|Запрос отправлен|Принять|Отклонить|Друзья|Убрать из друзей?|Мой QR-код|Наведи камеру телефона на код. Откроется твой профиль с кнопкой «Добавить в друзья».|Поделиться|Сменить код|Старый код перестанет работать. Продолжить?|Сканировать|Имя пользователя|От 3 до 20 символов: латинские буквы, цифры и _|Это имя уже занято|Это имя взять нельзя|Хотят дружить|Пока нет друзей|Покажи однокурснику свой QR-код или найди его по имени.|Теперь вы друзья|Найти людей|Наведи камеру на QR-код из Folio|Камера недоступна. Наведи на код обычную камеру телефона.|Это не код из Folio|Ссылка скопирована|Отменить запрос?|Это личный код этого человека: вы сразу станете друзьями.|Хочет дружить с тобой',
 cs:'Přidat do přátel|Žádost odeslána|Přijmout|Odmítnout|Přátelé|Odebrat z přátel?|Můj QR kód|Namiř na kód foťák telefonu. Otevře se tvůj profil s tlačítkem „Přidat do přátel“.|Sdílet|Změnit kód|Starý kód přestane fungovat. Pokračovat?|Naskenovat|Uživatelské jméno|3 až 20 znaků: písmena bez háčků a čárek, číslice a _|Tohle jméno už někdo má|Tohle jméno si vzít nejde|Chtějí se přátelit|Zatím žádní přátelé|Ukaž spolužákovi svůj QR kód nebo ho najdi podle jména.|Teď jste přátelé|Najít lidi|Namiř foťák na QR kód z Folia|Foťák není dostupný. Namiř na kód běžný foťák telefonu.|Tohle není kód z Folia|Odkaz je zkopírovaný|Zrušit žádost?|Máš kód přímo od téhle osoby, takže budete přátelé hned.|Chce se s tebou přátelit',
 uk:'Додати в друзі|Запит надіслано|Прийняти|Відхилити|Друзі|Прибрати з друзів?|Мій QR-код|Наведи камеру телефона на код. Відкриється твій профіль із кнопкою «Додати в друзі».|Поділитися|Змінити код|Старий код перестане працювати. Продовжити?|Сканувати|Ім’я користувача|Від 3 до 20 символів: латинські літери, цифри та _|Це ім’я вже зайняте|Це ім’я взяти не можна|Хочуть дружити|Поки немає друзів|Покажи однокурснику свій QR-код або знайди його за ім’ям.|Тепер ви друзі|Знайти людей|Наведи камеру на QR-код із Folio|Камера недоступна. Наведи на код звичайну камеру телефона.|Це не код із Folio|Посилання скопійовано|Скасувати запит?|Цей код показала сама людина, тож ви одразу станете друзями.|Хоче дружити з тобою',
 en:'Add friend|Request sent|Accept|Decline|Friends|Remove from friends?|My QR code|Point a phone camera at the code. Your profile opens with an “Add friend” button.|Share|Change code|The old code will stop working. Continue?|Scan|Username|3 to 20 characters: Latin letters, digits and _|This username is taken|This username is not available|Want to be friends|No friends yet|Show a classmate your QR code or find them by name.|You are friends now|Find people|Point the camera at a QR code from Folio|The camera is not available. Use your phone’s own camera app instead.|This is not a Folio code|Link copied|Cancel the request?|You have this person’s own code, so you become friends right away.|Wants to be your friend',
 sk:'Pridať do priateľov|Žiadosť odoslaná|Prijať|Odmietnuť|Priatelia|Odobrať z priateľov?|Môj QR kód|Namier na kód fotoaparát telefónu. Otvorí sa tvoj profil s tlačidlom „Pridať do priateľov“.|Zdieľať|Zmeniť kód|Starý kód prestane fungovať. Pokračovať?|Naskenovať|Používateľské meno|3 až 20 znakov: písmená bez diakritiky, číslice a _|Toto meno už niekto má|Toto meno sa nedá použiť|Chcú sa priateliť|Zatiaľ žiadni priatelia|Ukáž spolužiakovi svoj QR kód alebo ho nájdi podľa mena.|Teraz ste priatelia|Nájsť ľudí|Namier fotoaparát na QR kód z Folia|Fotoaparát nie je dostupný. Namier na kód bežný fotoaparát telefónu.|Toto nie je kód z Folia|Odkaz je skopírovaný|Zrušiť žiadosť?|Máš kód priamo od tejto osoby, takže budete priatelia hneď.|Chce sa s tebou priateliť',
 de:'Als Freund hinzufügen|Anfrage gesendet|Annehmen|Ablehnen|Freunde|Aus Freunden entfernen?|Mein QR-Code|Richte eine Handykamera auf den Code. Dein Profil öffnet sich mit dem Button „Als Freund hinzufügen“.|Teilen|Code ändern|Der alte Code funktioniert dann nicht mehr. Fortfahren?|Scannen|Nutzername|3 bis 20 Zeichen: lateinische Buchstaben, Ziffern und _|Dieser Name ist schon vergeben|Dieser Name ist nicht verfügbar|Möchten befreundet sein|Noch keine Freunde|Zeig deinen QR-Code oder such jemanden nach Namen.|Ihr seid jetzt befreundet|Leute finden|Richte die Kamera auf einen QR-Code aus Folio|Die Kamera ist nicht verfügbar. Nimm die normale Kamera-App deines Handys.|Das ist kein Code aus Folio|Link kopiert|Anfrage zurückziehen?|Du hast den Code direkt von dieser Person, ihr seid also sofort befreundet.|Möchte mit dir befreundet sein',
 es:'Añadir a amigos|Solicitud enviada|Aceptar|Rechazar|Amigos|¿Quitar de amigos?|Mi código QR|Apunta al código con la cámara del móvil. Se abrirá tu perfil con el botón «Añadir a amigos».|Compartir|Cambiar código|El código anterior dejará de funcionar. ¿Continuar?|Escanear|Nombre de usuario|De 3 a 20 caracteres: letras latinas, cifras y _|Este nombre ya está ocupado|Este nombre no está disponible|Quieren ser tus amigos|Aún no hay amigos|Enseña tu código QR o busca a alguien por su nombre.|Ya sois amigos|Buscar gente|Apunta la cámara a un código QR de Folio|La cámara no está disponible. Usa la cámara normal del móvil.|Este código no es de Folio|Enlace copiado|¿Cancelar la solicitud?|Tienes el código de esta persona, así que seréis amigos al instante.|Quiere ser tu amigo o amiga',
 fr:'Ajouter en ami|Demande envoyée|Accepter|Refuser|Amis|Retirer de tes amis ?|Mon QR code|Vise le code avec l’appareil photo du téléphone. Ton profil s’ouvre avec le bouton « Ajouter en ami ».|Partager|Changer le code|L’ancien code ne marchera plus. Continuer ?|Scanner|Nom d’utilisateur|3 à 20 caractères : lettres latines, chiffres et _|Ce nom est déjà pris|Ce nom n’est pas disponible|Veulent être amis|Pas encore d’amis|Montre ton QR code ou cherche quelqu’un par son nom.|Vous êtes amis|Trouver des gens|Vise un QR code de Folio|L’appareil photo n’est pas disponible. Utilise celui du téléphone.|Ce n’est pas un code Folio|Lien copié|Annuler la demande ?|Tu as le code de cette personne : vous serez amis tout de suite.|Veut devenir ton ami(e)',
 pl:'Dodaj do znajomych|Zaproszenie wysłane|Przyjmij|Odrzuć|Znajomi|Usunąć ze znajomych?|Mój kod QR|Skieruj na kod aparat telefonu. Otworzy się twój profil z przyciskiem „Dodaj do znajomych”.|Udostępnij|Zmień kod|Stary kod przestanie działać. Kontynuować?|Skanuj|Nazwa użytkownika|Od 3 do 20 znaków: litery łacińskie, cyfry i _|Ta nazwa jest już zajęta|Tej nazwy nie można użyć|Chcą cię dodać|Nie masz jeszcze znajomych|Pokaż komuś swój kod QR albo znajdź go po nazwie.|Jesteście znajomymi|Znajdź ludzi|Skieruj aparat na kod QR z Folio|Aparat jest niedostępny. Użyj zwykłego aparatu w telefonie.|To nie jest kod z Folio|Link skopiowany|Cofnąć zaproszenie?|Masz kod od tej osoby, więc od razu będziecie znajomymi.|Chce dodać cię do znajomych',
 zh:'加为好友|请求已发送|接受|拒绝|好友|要删除好友吗？|我的二维码|用手机相机对准二维码，即可打开你的个人资料和“加为好友”按钮。|分享|更换二维码|旧二维码将失效。继续吗？|扫一扫|用户名|3 到 20 个字符：拉丁字母、数字和 _|用户名已被占用|该用户名不可用|想加你为好友|还没有好友|向同学展示你的二维码，或按名字查找。|你们已成为好友|找人|将相机对准 Folio 二维码|相机不可用，请使用手机自带相机。|这不是 Folio 的二维码|链接已复制|要取消请求吗？|这是对方本人的二维码，可以立即成为好友。|想加你为好友'
}
const fw=i=>(friendWords[lang]||friendWords.en).split('|')[i]
const at=a=>a?.nick?'@'+a.nick:''
// The secret key from a scanned code waits here until "Add friend" is tapped.
const near=new Map()
let friendsOpen=false
const personLink=(text=location.hash)=>text.match(/#u\/([a-z0-9_]{3,20})(?:\/([A-Z0-9]{8}))?$/i)
const isFriend=ref=>!!state?.friends?.some(i=>state.authors[i].ref===ref)
let meeting=false,meetFailed=false
async function meet(){
 if(location.hash==='#lessons'&&state?.profile){
  history.replaceState(null,'',location.pathname+location.search)
  if(!modal.open)openRemind(lastRung())
  return
 }
 const m=personLink()
 if(!m||!state?.profile||meeting)return
 meeting=true
 if(meetFailed){meetFailed=false;render()}
 const found=await refresh({op:'look',nick:m[1],key:m[2]}),now=personLink()
 meeting=false
 if(!now||!state)return
 if(now[0]!==m[0])return meet()
 // Without a connection the code waits on this page. Only the server knows that a person does not exist.
 if(!found&&trouble!=='person'){meetFailed=true;tab='account';return render()}
 const met=found&&state.met,a=met&&state.authors[met.who]
 if(a&&!a.mine){known.set(a.ref,a);if(met.near)near.set(a.ref,m[2])}
 tab='account'
 history.replaceState(null,'',location.pathname+location.search+(a?.mine?'#profile':'#student/'+(a?a.ref:'unknown')))
 render()
 if(met?.near&&!a.mine&&!isFriend(a.ref))document.querySelector('.bond .primary')?.classList.add('beckon')
}
window.addEventListener('online',meet)
function bond(i,a){
 const write=chatsOn?btn('im:to:'+a.ref,im(1),'bubble','soft writeUser'):''
 if(state.friends.includes(i))return `<div class="row bond">${write?write.replace('soft writeUser','primary writeUser'):''}${btn('unfriend:'+i,fw(4),'check','soft')}</div>`
 if(state.asks.includes(i))return `<p class=bondNote>${icon('people')}${fw(27)}</p><div class="row bond">${btn('befriend:'+i,fw(2),'check','primary')}${btn('refuse:'+i,fw(3),'','soft')}${chatsOn?btn('im:to:'+a.ref,'','bubble','soft only',im(1)):''}</div>`
 if(state.asked.includes(i)&&!near.has(a.ref))return `<div class="row bond">${btn('unask:'+i,fw(1),'check','soft')}${write}</div>`
 return `${near.has(a.ref)?`<p class=bondNote>${icon('qr')}${fw(26)}</p>`:''}<div class="row bond">${btn('befriend:'+i,fw(0),'befriend','primary')}${write}</div>`
}
async function friendAction(op,i){
 const a=state.authors[i]
 if(!a||(op==='unfriend'||op==='unask')&&!await ask(fw(op==='unask'?25:5)+(op==='unfriend'?' '+a.name:''),bare(fw(op==='unask'?25:5)),op==='unask'?im(37):''))return
 const key=near.get(a.ref),done=await refresh({op:op==='befriend'?op:'unfriend',ref:a.ref,...key?{key}:{}})
 if(!done)return
 near.delete(a.ref)
 if(op==='befriend'&&!isFriend(a.ref)){render();toast(fw(1))}
}
function friendList(){
 const row=(i,buttons)=>{const a=state.authors[i];return `<div class=friendRow><button type=button class=person data-a="person:${i}">${avatar(a.name,a.photo)}<span class=talkText><b>${esc(a.name)}</b><small>${esc([at(a),a.home].filter(Boolean).join(' · '))}</small></span></button>${buttons(a)}</div>`}
 const {friends,asks,asked}=state,box=(list,buttons)=>list.length?`<div class="box friendBox">${list.map(i=>row(i,buttons)).join('')}</div>`:''
 const sorted=[...friends].sort((x,y)=>state.authors[x].name.localeCompare(state.authors[y].name,lang))
 return `<div class=friendTools>${btn('myCode',fw(6),'qr','primary')}${canScan()?btn('scan',fw(11),'scan','soft'):''}${chatsOn?btn('findFriend',fw(20),'search','soft'):''}</div>
 ${asks.length?`<h3>${fw(16)} · ${asks.length}</h3>`:''}${box(asks,a=>{const i=state.authors.indexOf(a);return btn('befriend:'+i,fw(2),'','primary')+btn('refuse:'+i,'','cross','soft only',fw(3))})}
 ${friends.length&&(asks.length||asked.length)?`<h3>${fw(4)} · ${friends.length}</h3>`:''}${box(sorted,a=>chatsOn?btn('im:to:'+a.ref,'','bubble','soft only',im(1)):'')}
 ${asked.length?`<h3>${fw(1)} · ${asked.length}</h3>`:''}${box(asked,a=>btn('unask:'+state.authors.indexOf(a),'','cross','soft only',fw(25)))}
 ${friends.length||asks.length||asked.length?'':`<div class=blankUser>${blank('group')}<h3>${fw(17)}</h3><p>${fw(18)}</p></div>`}`
}
// Both people see this, also the one who only shows the code.
function friendParty(a){
 popup(fw(19),`<div class=partyFaces>${avatar(state.name)}<i>${icon('check')}</i>${avatar(a.name,a.photo)}</div><p class=partyName><b>${esc(a.name)}</b><small>${esc([at(a),a.home].filter(Boolean).join(' · '))}</small></p>${chatsOn?btn('im:to:'+a.ref,im(1),'bubble','primary'):''}`)
 modal.classList.add('partyModal')
}
function newFriend(old,a){
 if(!old?.friends)return
 const before=new Set(old.friends.map(i=>old.authors[i].ref)),i=state.friends.find(i=>!before.has(state.authors[i].ref))
 if(i===undefined)return
 const p=state.authors[i],showing=modal.classList.contains('qrModal')&&modal.open
 if(a?.op==='befriend'||showing){if(modal.open)modal.close();friendParty(p)}
 else toast(fw(19)+': '+p.name)
}
// A QR code of version 6 with the correction level Q: 41 dots a side, up to 74 characters. A quarter may be covered, so the logo fits in.
function qrCode(text){
 const size=41,data=[...new TextEncoder().encode(text)],bits=[]
 if(data.length>74)throw Error('Too long for the code')
 const put=(v,n)=>{for(let i=n-1;i>=0;i--)bits.push(v>>i&1)}
 put(4,4);put(data.length,8);for(const v of data)put(v,8)
 put(0,Math.min(4,608-bits.length));while(bits.length%8)bits.push(0)
 const words=[];for(let i=0;i<bits.length;i+=8)words.push(parseInt(bits.slice(i,i+8).join(''),2))
 for(let v=236;words.length<76;v^=253)words.push(v)
 // Reed and Solomon: four blocks of 19 words get 24 words of correction each.
 const exp=[],log=[];for(let i=0,x=1;i<255;i++){exp[i]=x;log[x]=i;x<<=1;if(x>255)x^=285}
 const times=(a,b)=>a&&b?exp[(log[a]+log[b])%255]:0
 let maker=[1];for(let i=0;i<24;i++)maker=[...maker,0].map((v,k)=>v^(k?times(maker[k-1],exp[i]):0))
 const blocks=[0,1,2,3].map(b=>words.slice(b*19,b*19+19)),fixes=blocks.map(block=>{
  const rest=[...block,...Array(24).fill(0)]
  for(let i=0;i<19;i++){const top=rest[i];if(top)maker.forEach((v,k)=>{rest[i+k]^=times(v,top)})}
  return rest.slice(19)
 })
 const stream=[];for(let i=0;i<19;i++)for(const b of blocks)stream.push(b[i]);for(let i=0;i<24;i++)for(const b of fixes)stream.push(b[i])
 const grid=Array.from({length:size},()=>Array(size).fill(0)),fixed=grid.map(r=>r.map(()=>false))
 const set=(y,x,v)=>{if(y>=0&&x>=0&&y<size&&x<size){grid[y][x]=+v;fixed[y][x]=true}}
 for(const [y,x] of [[3,3],[3,size-4],[size-4,3]])for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++){const d=Math.max(Math.abs(i),Math.abs(j));set(y+i,x+j,d!==2&&d!==4)}
 for(let i=8;i<size-8;i++){set(6,i,i%2===0);set(i,6,i%2===0)}
 for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)set(34+i,34+j,Math.max(Math.abs(i),Math.abs(j))!==1)
 const about=mask=>{
  const v=3<<3|mask;let rest=v;for(let i=0;i<10;i++)rest=rest<<1^(rest>>9)*1335
  const code=(v<<10|rest)^21522,bit=i=>code>>i&1
  for(let i=0;i<=5;i++)set(i,8,bit(i))
  set(7,8,bit(6));set(8,8,bit(7));set(8,7,bit(8));for(let i=9;i<15;i++)set(8,14-i,bit(i))
  for(let i=0;i<8;i++)set(8,size-1-i,bit(i));for(let i=8;i<15;i++)set(size-15+i,8,bit(i))
  set(size-8,8,1)
 }
 about(0)
 let n=0
 for(let right=size-1;right>0;right-=2){
  if(right===6)right=5
  for(let k=0;k<size;k++)for(const x of [right,right-1]){
   const y=(right+1&2)===0?size-1-k:k
   if(!fixed[y][x]){grid[y][x]=n<1376?stream[n>>3]>>7-(n&7)&1:0;n++}
  }
 }
 const masks=[(y,x)=>(y+x)%2,y=>y%2,(y,x)=>x%3,(y,x)=>(y+x)%3,(y,x)=>((y>>1)+Math.floor(x/3))%2,(y,x)=>y*x%2+y*x%3,(y,x)=>(y*x%2+y*x%3)%2,(y,x)=>((y+x)%2+y*x%3)%2]
 let best,least=Infinity
 masks.forEach((test,mask)=>{
  about(mask)
  const g=grid.map((r,y)=>r.map((v,x)=>fixed[y][x]?v:v^(test(y,x)===0?1:0)))
  let bad=0
  for(const lines of [g,g[0].map((_,x)=>g.map(r=>r[x]))])for(const line of lines)for(const run of line.join('').match(/0+|1+/g))if(run.length>4)bad+=run.length-2
  for(let y=1;y<size;y++)for(let x=1;x<size;x++)if(g[y][x]===g[y-1][x]&&g[y][x]===g[y][x-1]&&g[y][x]===g[y-1][x-1])bad+=3
  if(bad<least){least=bad;best=g}
 })
 return best
}
function qrSvg(text){
 const g=qrCode(text),size=g.length,corner=(y,x)=>(y<7||y>=size-7)&&x<7||y<7&&x>=size-7,middle=(y,x)=>Math.abs(y-20)<5&&Math.abs(x-20)<5
 let dots=''
 g.forEach((r,y)=>{for(let x=0;x<size;x++){
  const free=k=>r[k]&&!corner(y,k)&&!middle(y,k)
  if(!free(x))continue
  let end=x;while(end+1<size&&free(end+1))end++
  dots+=`<rect x="${x+.04}" y="${y+.06}" width="${end-x+.92}" height=".88" rx=".44"/>`;x=end
 }})
 const eyes=[[0,0],[size-7,0],[0,size-7]].map(([x,y])=>`<path fill-rule="evenodd" d="M${x+2} ${y}h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2zm0 1a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1z"/><rect x="${x+2}" y="${y+2}" width="3" height="3" rx=".9"/>`).join('')
 return `<svg class=qr viewBox="0 0 ${size} ${size}" role=img aria-label="${fw(6)}"><defs><linearGradient id=qrInk x1=0 y1=0 x2=1 y2=1><stop stop-color="#3a2aa0"/><stop offset=1 stop-color="#a81240"/></linearGradient></defs><g fill="url(#qrInk)">${dots}${eyes}</g></svg>`
}
// People of the demo live only in this browser, so its code leads to the demo itself.
const codeLink=()=>shares()?location.origin+'/#u/'+state.profile.nick+'/'+state.profile.key:'https://folio-campus.vercel.app/demo.html'
async function myCode(sub){
 if(sub==='share'){
  const url=shares()?location.origin+'/#u/'+state.profile.nick:codeLink()
  if(navigator.share&&matchMedia('(hover: none)').matches)try{return await navigator.share({title:'Folio Campus · @'+state.profile.nick,url})}catch(e){if(e.name==='AbortError')return}
  try{await navigator.clipboard.writeText(url);toast(fw(24))}catch{offerCopy(fw(6),esc(fw(7)),url)}
  return
 }
 if(sub==='new'&&!await ask(fw(10),fw(9),'',false))return
 if((sub==='new'||!state.profile.key||!state.profile.nick)&&!await refresh({op:'card',fresh:sub==='new'}))return
 popup(fw(6),`<div class=qrCard><div class=qrPaper>${qrSvg(codeLink())}<img src="/192.png?v=dialog1" alt=""></div><b>${esc(state.name)}</b>${btn('nick','@'+state.profile.nick,'pen','qrNick',fw(12))}</div><p class=qrHelp>${word('qrConsent')}</p><div class="row qrTools">${btn('myCode:share',word('shareProfile'),'send','primary')}${canScan()?btn('scan',fw(11),'scan','soft'):''}</div>${btn('myCode:new',fw(9),'','quiet')}`)
 modal.classList.add('qrModal')
 planWatch()
}
function editNick(){
 const back=modal.classList.contains('qrModal')
 popup(fw(12),`<label class=nickField>${fw(12)}<span><i>@</i><input name=nick required minlength=3 maxlength=20 pattern="[A-Za-z0-9_]{3,20}" autocapitalize=none autocomplete=off spellcheck=false value="${esc(state.profile.nick||'')}"></span></label><small>${fw(13)}</small><button class=primary>${t('Potvrdit','Подтвердить')}</button>`)
 $('dialogform').onsubmit=async e=>{
  e.preventDefault()
  const button=e.target.querySelector('.primary');button.disabled=true
  if(await refresh({op:'nick',nick:new FormData(e.target).get('nick')})){modal.close();if(back)myCode()}
  button.disabled=false
 }
 const field=$('dialogform').elements.nick
 field.focus();field.setSelectionRange?.(99,99)
}
// The camera inside Folio. The phone's own camera works as well.
const canScan=()=>shares()&&!!navigator.mediaDevices?.getUserMedia
async function scanCode(){
 popup(fw(11),`<div class=scanView><video muted playsinline></video><i></i></div><p class=qrHelp>${fw(21)}</p>`)
 modal.classList.add('scanModal')
 const video=modal.querySelector('video'),box=$('dialogform')
 let stream
 const live=()=>modal.open&&$('dialogform')===box
 try{
  stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'},width:{ideal:1280}},audio:false})
  if(!live())return
  video.srcObject=stream;await video.play()
  const read=await codeReader()
  let told=''
  while(live()){
   const text=await read(video)
   if(text&&live()){
    const m=text.startsWith(location.origin+'/')&&personLink(text)
    if(m){navigator.vibrate?.(30);modal.close();history.pushState(null,'',location.pathname+location.search+m[0]);tab='account';render();return meet()}
    if(text!==told){told=text;$('error').textContent=fw(23)}
   }
   await new Promise(ok=>setTimeout(ok,140))
  }
 }catch{if(live()){modal.querySelector('.scanView').hidden=true;modal.querySelector('.qrHelp').textContent=fw(22)}}
 finally{for(const track of stream?.getTracks()||[])track.stop()}
}
async function codeReader(){
 if(window.BarcodeDetector&&(await BarcodeDetector.getSupportedFormats().catch(()=>[])).includes('qr_code')){
  const reader=new BarcodeDetector({formats:['qr_code']})
  return async video=>(await reader.detect(video).catch(()=>[]))[0]?.rawValue||''
 }
 // iPhones have no reader for pages, so this one loads only when it is needed.
 if(!window.jsQR)await new Promise((ok,fail)=>{const s=document.createElement('script');s.src='/jsqr.js';s.onload=ok;s.onerror=fail;document.head.append(s)})
 const c=document.createElement('canvas'),g=c.getContext('2d',{willReadFrequently:true})
 return async video=>{
  const k=Math.min(1,640/Math.max(video.videoWidth,video.videoHeight,1))
  c.width=Math.max(1,video.videoWidth*k);c.height=Math.max(1,video.videoHeight*k);g.drawImage(video,0,0,c.width,c.height)
  const {data}=g.getImageData(0,0,c.width,c.height)
  return window.jsQR(data,c.width,c.height,{inversionAttempts:'dontInvert'})?.data||''
 }
}
function accountPage(){
 clearTimeout(expiry)
 const i=accountIndex(),a=state.authors[i]
 if(!a&&personLink()&&meetFailed){$('main').innerHTML=`<div class=blankUser>${blank('search')}<h2>${t('Nepodařilo se spojit se serverem. Zkus to znovu.','Нет связи с сервером. Попробуй ещё раз.')}</h2>${btn('meet',t('Obnovit','Обновить'),'refresh','primary')}</div>`;return}
 if(!a&&personLink()){$('main').innerHTML='<div class="box ghosts" aria-hidden=true>'+'<i></i><p></p>'.repeat(3)+'</div>';return}
 if(!a){$('main').innerHTML=`<div class=blankUser>${blank('search')}<h2>${ac(3)}</h2>${btn('feed',t('Nástěnka','Лента'),'feed','soft')}</div>`;return}
 const posts=state.posts.filter(p=>!p.hidden&&p.who===i)
 const mine=a.mine,anonymous=mine?state.posts.filter(p=>p.mine&&p.hidden):[],hidden=mine&&privatePosts,pals=mine&&friendsOpen
 const visible=(hidden?anonymous:posts).sort((a,b)=>b.at-a.at)
 const contacts=Object.entries(networks).map(([k,[label,base]])=>a.social[k]?`<a class=netLink href="${esc(base+encodeURIComponent(a.social[k]))}" target="_blank" rel="noopener noreferrer">${socialMark(k)}<span><b>${label}</b><small>@${esc(a.social[k])}</small></span></a>`:'').join('')
 const story=state.stories.find(s=>s.who===i&&s.until>Date.now())
 const face=avatar(a.name,a.photo)
 $('main').innerHTML=`<div class=userPanel><div class=coverWrap>${coverFace(a)}${mine?btn('changeCover',cw(0),'poster','coverChange'):''}</div>
 <div class=userInfo>
 <div class="row userActions">${story?'<button class=liveFace data-a="watch:'+story.id+'" aria-label="'+esc(w(5))+'">'+face+'</button>':face}
 ${mine?btn('myCode','','qr','push editUser codeButton',fw(6))+btn('profile',t('Upravit profil','Изменить профиль'),'pen','editUser'):btn('block:'+i,bw(0),'ban','push blockUser')}</div>
 <h1>${esc(a.name)}</h1>
 ${mine?btn('nick',at(a)||'@'+fw(12),'pen','userNick',fw(12)):a.nick?'<div class=userNick>'+esc(at(a))+'</div>':''}
 <div class=userFaculty title="${esc(faculties[a.home])}">${icon('cap')}${esc(a.home)}</div>
 ${a.bio?'<p class=bio>'+esc(a.bio)+'</p>':''}
 ${contacts?'<div class=userLinks>'+contacts+'</div>':''}
 ${mine?'':bond(i,a)}
 ${state.admin&&!mine?btn('banUser:'+i,gw(5),'ban','danger closeUser'):''}
 </div></div>
 <div class=userTabs>${mine?btn('myPosts:public',ac(0)+' · '+posts.length,'',hidden||pals?'':'current')+btn('myPosts:friends',fw(4)+' · '+state.friends.length+(state.asks.length?' · '+fw(16)+' '+state.asks.length:''),'',pals?'current':'')+btn('myPosts:private',tr(7)+' · '+anonymous.length,'',hidden?'current':'')+btn('create','','pen','primary push',t('Nový příspěvek','Новая публикация')):'<h3>'+ac(0)+' · '+posts.length+'</h3>'}</div>
 ${hidden?'<p class=onlyMe>'+icon('shield')+ac(2)+'</p>':''}
 ${pals?friendList():visible.map(card).join('')||`<div class=blankUser>${blank('me')}<h3>${ac(1)}</h3>${mine?btn('create',t('Nový příspěvek','Новая публикация'),'add','soft'):''}</div>`}`
}
async function readPhoto(file){
 if(!file?.size||file.size>10000000||!['image/png','image/jpeg','image/webp'].includes(file.type))throw Error()
 return createImageBitmap(file)
}
// Draws a part of a picture onto a new canvas, the longer side at most this long.
function cutOut(im,[x,y,w,h],most,flip){
 const scale=Math.min(1,most/Math.max(w,h)),c=document.createElement('canvas')
 c.width=Math.max(1,Math.round(w*scale));c.height=Math.max(1,Math.round(h*scale))
 const g=c.getContext('2d');g.fillStyle='white';g.fillRect(0,0,c.width,c.height)
 if(flip){g.translate(c.width,0);g.scale(-1,1)}
 g.drawImage(im,x,y,w,h,0,0,c.width,c.height)
 return c
}
async function compress(file){
 const im=await readPhoto(file),size=Math.min(im.width,im.height)
 const c=cutOut(im,[(im.width-size)/2,(im.height-size)/2,size,size],360);im.close()
 for(const q of [.86,.72,.56,.4,.25]){
  const data=c.toDataURL('image/jpeg',q)
  if(data.length<130000)return data
 }
 throw Error()
}
// A story is a tall 9:16 frame. This is the part of a photo that fills it; x and y are percent, 50 is the middle.
function storyCrop(w,h,x=50,y=50){
 const sw=Math.min(w,h*9/16),sh=Math.min(h,w*16/9)
 return [(w-sw)*x/100,(h-sh)*y/100,sw,sh]
}
const filebox=`<input id=portrait hidden type=file accept="image/jpeg,image/png,image/webp">`
function profileFields(temp,faculty){
 const info=state.profile||{}
 return `<div class="row photoedit"><div id=sample></div><div>${filebox}${btn('pick',w(1),'','soft')}${btn('clearphoto',w(2),'','danger')}<small>${w(19)}</small></div></div>${nickname()}${faculty}<label>${w(0)}<span id=length class=muted></span><textarea rows=3 maxlength=240 name=bio>${esc(temp?.bio??info.bio)}</textarea></label><small>${w(18)}</small><details id=socials ${temp?.showLinks?'open':''}><summary>${w(3)}</summary><small>${w(4)}</small>${Object.entries(networks).map(([k,[label]])=>`<label class=handle><span class=handleName>${socialMark(k)}${label}</span><input type=text name="${k}" autocapitalize=none autocomplete=off spellcheck=false maxlength=61 placeholder="@" value="${esc(temp?.social[k]??info.social?.[k])}"></label>`).join('')}</details>`
}
const handles={instagram:/^[a-z0-9._]{1,30}$/i,tiktok:/^[a-z0-9._]{1,24}$/i,facebook:/^[a-z0-9.]{1,60}$/i,snapchat:/^[a-z][a-z0-9._-]{2,14}$/i}
function socials(f){return Object.fromEntries(Object.keys(networks).map(k=>[k,f.elements.namedItem(k).value.trim().replace(/^@/,'')]))}
function portrait(f,temp){
 f.newPhoto=temp?.newPhoto
 const show=()=>{
  const data=f.newPhoto??state.profile?.photo
  $('sample').innerHTML=avatar(f.elements.namedItem('name').value,data)
  f.querySelector('[data-a=clearphoto]').hidden=!data
 }
 show()
 const field=f.elements.bio
 field.oninput=()=>{$('length').textContent=field.value.length+'/240'};field.oninput()
 f.elements.namedItem('name').oninput=show
 const pick=$('portrait')
 f.querySelector('[data-a=pick]').onclick=()=>pick.click()
 f.querySelector('[data-a=clearphoto]').onclick=()=>{f.newPhoto='';pick.value='';show()}
 pick.onchange=async()=>{
  if(!pick.files.length)return
  const save=f.querySelector('.primary');save.disabled=true
  try{f.newPhoto=await compress(pick.files[0]);if(f.isConnected){show();$('error').textContent=''}}
  catch{toast(w(19)+' · JPG, PNG, WebP')}
  finally{save.disabled=false;pick.value=''}
 }
}
// Stories already watched keep a quiet ring.
let seen=new Set();try{seen=new Set(JSON.parse(localStorage.folioSeen||'[]'))}catch{}
function markSeen(id){
 seen.add(id);localStorage.folioSeen=JSON.stringify([...seen].slice(-100))
 const who=state.stories.find(i=>i.id===id)?.who
 if(!state.stories.some(i=>i.who===who&&i.until>Date.now()&&!seen.has(i.id)))document.querySelector('.stories [data-who="'+who+'"] .ring')?.classList.add('seen')
}
function stories(list){
 const current=state.stories.filter(i=>i.until>Date.now()&&(i.mine||list.includes(state.authors[i.who].home)))
 return `<div class=stories><button data-a="story"><span class=newstory>${icon('add')}</span>${esc(w(5))}</button>${current.filter((i,n)=>current.findIndex(j=>j.who===i.who)===n).map(first=>{const group=current.filter(i=>i.who===first.who),i=group.find(j=>!seen.has(j.id))||first,a=state.authors[i.who];return `<button data-who="${i.who}" data-a="watch:${i.id}" title="${esc(a.name)}"><span class="ring${seen.has(i.id)?' seen':''}">${avatar(a.name,a.photo)}</span><span>${esc(a.name.trim().split(/\s+/)[0])}</span></button>`}).join('')}</div>`
}
const studioStrings={
 ru:'Галерея|Камера|Снять фото|Сменить камеру|Текст|Перетащи фото сюда|Выбрать фото|Добавить подпись|Открываю камеру…|Камера недоступна. Выбери фото или нажми «Камера» для системной съёмки.|Заменить фото|Предпросмотр|Во весь кадр|Фото целиком',
 uk:'Галерея|Камера|Зняти фото|Змінити камеру|Текст|Перетягни фото сюди|Вибрати фото|Додати підпис|Відкриваю камеру…|Камера недоступна. Вибери фото або натисни «Камера».|Замінити фото|Перегляд|На весь кадр|Фото повністю',
 cs:'Galerie|Fotoaparát|Vyfotit|Otočit kameru|Text|Přetáhni fotku sem|Vybrat fotku|Přidat popisek|Spouštím kameru…|Kamera není dostupná. Vyber fotku nebo zkus fotoaparát telefonu.|Změnit fotku|Náhled|Vyplnit celý snímek|Celá fotka',
 en:'Gallery|Camera|Take photo|Flip camera|Text|Drop a photo here|Choose photo|Add a caption|Starting camera…|Camera unavailable. Pick a photo or tap Camera to use your device camera.|Replace photo|Preview|Fill the frame|Whole photo',
 sk:'Galéria|Fotoaparát|Odfotiť|Otočiť kameru|Text|Presuň sem fotku|Vybrať fotku|Pridať popis|Spúšťam kameru…|Vyber fotku alebo použi fotoaparát telefónu.|Zmeniť fotku|Náhľad|Vyplniť celý záber|Celá fotka',
 de:'Galerie|Kamera|Foto aufnehmen|Kamera wechseln|Text|Foto hier ablegen|Foto wählen|Bildunterschrift|Kamera startet…|Foto auswählen oder Gerätekamera nutzen.|Foto ersetzen|Vorschau|Bild füllen|Ganzes Foto',
 es:'Galería|Cámara|Tomar foto|Girar cámara|Texto|Arrastra una foto aquí|Elegir foto|Añadir texto|Abriendo cámara…|Elige una foto o usa la cámara del dispositivo.|Cambiar foto|Vista previa|Llenar el cuadro|Foto completa',
 fr:'Galerie|Caméra|Prendre une photo|Changer de caméra|Texte|Dépose une photo ici|Choisir une photo|Ajouter une légende|Ouverture…|Choisis une photo ou utilise la caméra du téléphone.|Remplacer|Aperçu|Remplir le cadre|Photo entière',
 pl:'Galeria|Aparat|Zrób zdjęcie|Zmień aparat|Tekst|Przeciągnij zdjęcie tutaj|Wybierz zdjęcie|Dodaj opis|Uruchamianie…|Wybierz zdjęcie lub użyj aparatu telefonu.|Zmień zdjęcie|Podgląd|Wypełnij kadr|Całe zdjęcie',
 zh:'相册|相机|拍照|切换摄像头|文字|拖放照片|选择照片|添加说明|启动相机…|请选择照片或使用手机相机。|更换照片|预览|填满画面|完整照片'
}
function composeStory(){
 const s=i=>(studioStrings[lang]||studioStrings.en).split('|')[i]
 const phone=matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints>0&&matchMedia('(max-width:900px)').matches||/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)
 let source=null,fill=false,at={x:50,y:50},selfie=false,stream=null,serial=0,mode='edit',front=false,native=!navigator.mediaDevices?.getUserMedia,busy=false
 popup(w(6),`<input hidden type=file id=storyGallery accept="image/jpeg,image/png,image/webp"><input hidden type=file id=storyLens accept="image/*" capture="environment">
 <div class=storyStudio>
 <div class=studioFrame><div id=storyStage aria-label="${s(11)}">
 <div class=studioSky>${accountArt}</div>
 <video id=storyVideo autoplay muted playsinline hidden></video><img id=storyHaze class=haze alt="" hidden><img id=storyImage alt="" draggable=false hidden>
 <button type=button id=storyFill hidden>${icon('frame')}</button>
 <div class=studioBy><div></div><span>${avatar(state.name)}${esc(state.name)}</span></div>
 <div id=storyWords></div>
 <div id=liveTools hidden><button type=button id=storyText>${s(4)}</button><button type=button id=snapStory aria-label="${s(2)}" disabled></button><button type=button id=storyFlip aria-label="${s(3)}">${icon('refresh')}</button></div>
 </div></div>
 <div class=studioControls>
 <div class=studioInputs>
 <button type=button id=storyPick>${icon('poster')}<span>${phone?s(0):s(6)}</span></button>
 <button type=button id=storyCamera ${phone?'':'hidden'}>${icon('camera')}${s(1)}</button>
 <button type=button id=storyRemove hidden title="${w(2)}" aria-label="${w(2)}">${icon('trash')}</button>
 </div>
 <small id=storyHint role=status></small>
 <div id=storyWriting><label for=storyCaption>${s(7)}</label><textarea id=storyCaption rows=3 maxlength=240 placeholder="${w(7)}"></textarea><div id=storyCount>0 / 240</div></div>
 <small class=studioAudience>${icon('globe')}${w(18)} · 24 h</small>
 <button id=sendStory class=primary disabled>${tr(15)}${icon('arrow')}</button>
 </div></div>`)
 modal.classList.add('studioModal')
 const f=$('dialogform'),stage=$('storyStage'),video=$('storyVideo'),img=$('storyImage'),haze=$('storyHaze'),filler=$('storyFill'),caption=$('storyCaption'),send=$('sendStory'),gallery=$('storyGallery'),lens=$('storyLens'),hint=$('storyHint'),err=$('error'),snap=$('snapStory'),pick=$('storyPick'),cam=$('storyCamera')
 f.classList.toggle('touchStudio',phone)
 const alive=()=>f.isConnected&&modal.open&&!locked
 function stop(){
  serial++
  if(stream)stream.getTracks().forEach(track=>track.stop())
  stream=null;video.srcObject=null;snap.disabled=true
 }
 function paint(){
  const live=mode==='live',waiting=mode==='loading',editing=mode==='edit'
  f.classList.toggle('shooting',live)
  stage.classList.toggle('still',!!source&&!live)
  stage.classList.toggle('filled',fill)
  video.hidden=!live;img.hidden=haze.hidden=live||!source
  // A photo that already has the shape of the frame has nothing to choose.
  filler.hidden=img.hidden||Math.abs(source.width/source.height*16/9-1)<.02
  filler.title=s(fill?13:12);filler.setAttribute('aria-label',filler.title);filler.setAttribute('aria-pressed',fill)
  img.style.objectPosition=at.x+'% '+at.y+'%'
  $('liveTools').hidden=!live
  $('storyWriting').hidden=live;send.hidden=live
  $('storyRemove').hidden=!source||live
  snap.disabled=!stream||!video.videoWidth
  pick.querySelector('span').textContent=phone?s(0):source?s(10):s(6)
  cam.hidden=!phone||live
  $('storyWords').textContent=live?'':caption.value
  $('storyCount').textContent=caption.value.length+' / 240'
  send.disabled=busy||!editing||(!source&&!caption.value.trim())
  pick.disabled=busy;cam.disabled=busy;$('storyRemove').disabled=busy;caption.disabled=busy
  if(waiting)hint.textContent='…'
 }
 // A tall photo fills the frame at once, a wide one is shown whole.
 function use(canvas){
  source=canvas;at={x:50,y:50};fill=!!source&&source.width/source.height<=.8
  for(const el of [img,haze])if(source)el.src=source.toDataURL('image/jpeg',.9);else el.removeAttribute('src')
  edit()
 }
 function edit(message=''){
  stop();mode='edit'
  hint.textContent=message||(!phone&&!source?s(5)+' · ':'')+w(19)
  paint()
 }
 function fail(){native=true;edit(s(9))}
 async function camera(){
  stop();err.textContent=''
  if(native){edit(s(9));return}
  const job=serial
  mode='live';hint.textContent=s(8);paint()
  try{
   const next=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:front?'user':'environment'},width:{ideal:1920},height:{ideal:1080}},audio:false})
   if(job!==serial||!alive()||document.hidden){next.getTracks().forEach(track=>track.stop());return}
   stream=next
   const track=stream.getVideoTracks()[0]
   track.onended=()=>{if(job===serial)fail()}
   // People know their own face from a mirror, so a selfie looks the same way, and so does the photo.
   selfie=(track.getSettings?.().facingMode||(front?'user':''))==='user'
   video.classList.toggle('selfie',selfie)
   video.srcObject=stream
   await video.play()
   if(job!==serial||!alive())return
   hint.textContent='';paint()
  }catch{if(job===serial&&alive())fail()}
 }
 video.onloadedmetadata=()=>{snap.disabled=!stream||!video.videoWidth}
 snap.onclick=()=>{
  if(!stream||!video.videoWidth||!video.videoHeight)return
  try{
   // What was seen in the frame is what is taken.
   use(cutOut(video,storyCrop(video.videoWidth,video.videoHeight),1920,selfie))
  }catch{fail()}
 }
 $('storyFlip').onclick=()=>{front=!front;camera()}
 $('storyText').onclick=()=>{edit();caption.focus()}
 $('storyRemove').onclick=()=>{err.textContent='';use(null)}
 filler.onclick=()=>{fill=!fill;paint()}
 // A photo that fills the frame can be moved to choose what is seen.
 let drag=null
 const move=(dx,dy)=>{
  const box=stage.getBoundingClientRect(),k=Math.max(box.width/source.width,box.height/source.height),spare={x:source.width*k-box.width,y:source.height*k-box.height}
  for(const [side,by] of [['x',dx],['y',dy]])if(spare[side]>1)at[side]=Math.max(0,Math.min(100,at[side]-by/spare[side]*100))
  img.style.objectPosition=at.x+'% '+at.y+'%'
 }
 img.onpointerdown=e=>{if(fill){drag={id:e.pointerId,x:e.clientX,y:e.clientY};img.setPointerCapture?.(e.pointerId)}}
 img.onpointermove=e=>{if(drag?.id===e.pointerId){move(e.clientX-drag.x,e.clientY-drag.y);drag.x=e.clientX;drag.y=e.clientY}}
 img.onlostpointercapture=img.onpointercancel=()=>{drag=null}
 filler.onkeydown=e=>{const to={ArrowLeft:[16,0],ArrowRight:[-16,0],ArrowUp:[0,16],ArrowDown:[0,-16]}[e.key];if(fill&&to){e.preventDefault();move(...to)}}
 cam.onclick=()=>{if(native)lens.click();else camera()}
 pick.onclick=()=>{if(mode==='live')edit();gallery.click()}
 async function load(file){
  if(!file||busy)return
  stop();const job=serial;mode='loading';err.textContent='';paint()
  try{
   const im=await readPhoto(file)
   if(job!==serial||!alive())return im.close()
   const whole=cutOut(im,[0,0,im.width,im.height],1920);im.close();use(whole)
  }catch{if(job===serial&&alive()){edit();err.textContent=t('Zkontroluj pole a obrázek.','Проверь поля и изображение.')+' JPG, PNG, WebP · '+w(19)}}
 }
 for(const field of [gallery,lens])field.onchange=()=>{const file=field.files[0];field.value='';load(file)}
 f.ondragover=e=>{e.preventDefault();f.classList.add('fileOver')}
 f.ondragleave=e=>{if(!f.contains(e.relatedTarget))f.classList.remove('fileOver')}
 f.ondrop=e=>{e.preventDefault();f.classList.remove('fileOver');load(e.dataTransfer?.files?.[0])}
 caption.oninput=paint
 f.onsubmit=async e=>{
  e.preventDefault()
  if(busy||mode!=='edit'||(!source&&!caption.value.trim()))return
  busy=true;err.textContent='';paint()
  let photo=''
  try{if(source)photo=storyJPEG(cutOut(source,fill?storyCrop(source.width,source.height,at.x,at.y):[0,0,source.width,source.height],1600))}
  catch{busy=false;paint();err.textContent=t('Zkontroluj pole a obrázek.','Проверь поля и изображение.');return}
  const ok=await refresh({op:'story',text:caption.value.trim(),photo})
  if(ok&&alive())modal.close()
  else if(alive()){busy=false;paint()}
 }
 function pause(){if(mode==='live')edit()}
 function visibility(){if(document.hidden)pause()}
 function cleanup(){
  stop();source=null;document.removeEventListener('visibilitychange',visibility)
  window.removeEventListener('pagehide',pause);modal.classList.remove('studioModal')
 }
 document.addEventListener('visibilitychange',visibility)
 window.addEventListener('pagehide',pause)
 modal.addEventListener('close',cleanup,{once:true})
 edit()
 if(phone){if(native){edit(s(9));lens.click()}else camera()}
}
function storyJPEG(c){
 for(const q of [.9,.78,.62,.44,.28,.18]){
  const data=c.toDataURL('image/jpeg',q)
  if(data.length<405000)return data
 }
 throw Error()
}
function showStory(id){
 const row=Array.from(document.querySelectorAll('.stories button[data-a^="watch:"]')).flatMap(b=>state.stories.filter(i=>i.who===Number(b.dataset.who)&&i.until>Date.now()).map(i=>i.id)),list=row.includes(id)?row:[id],i=list.indexOf(id)
 const item=state.stories.find(s=>s.id===id&&s.until>Date.now())
 if(!item){modal.close();render();return}
 clearTimeout(storyTimer)
 const a=state.authors[item.who],shade=[...a.name].reduce((n,c)=>n+c.codePointAt(0),0)%4
 popup(w(5),`<div class=storyBars aria-hidden=true>${list.map((x,n)=>`<i class="${n<i?'past':n===i?'now':''}"></i>`).join('')}</div>
 <div class="row storyBy">${author(item.who)}<small>${relative(item.at)}</small></div>
 <div class="storyview sky${shade} ${item.photo?'withpic':''}">${item.photo?pic(item.photo,'haze')+pic(item.photo):''}${item.text?'<p>'+esc(item.text)+'</p>':''}</div>
 ${i>0?btn('watch:'+list[i-1],'','arrow','storyTap prior',w(23)):''}${i<list.length-1?btn('watch:'+list[i+1],'','arrow','storyTap',w(22)):''}
 <div class="row storyTools">${reportButton('story',item,id,'','push')}${item.mine||state.admin?btn('unstory:'+id,'','trash',item.mine?'push':'',t('Smazat','Удалить')):''}</div>`)
 modal.classList.add('storyModal')
 if(window.CSS?.escape)markSeen(id)
 // The bar on top fills up and turns the page. Holding a finger on the story stops it.
 const stage=$('dialogform')
 let held=0
 stage.onpointerdown=()=>{held=Date.now();stage.classList.add('held')}
 stage.onpointerup=stage.onpointercancel=stage.onpointerleave=()=>stage.classList.remove('held')
 stage.addEventListener('click',e=>{if(e.target.closest('.storyTap')&&held&&Date.now()-held>350){e.stopPropagation();e.preventDefault()}},true)
 stage.querySelector('.now')?.addEventListener('animationend',()=>i<list.length-1?showStory(list[i+1]):modal.close())
 modal.onkeydown=e=>{const to=e.key==='ArrowRight'?i+1:e.key==='ArrowLeft'?i-1:-1;if(modal.querySelector('.storyview')&&list[to])showStory(list[to])}
 storyTimer=setTimeout(()=>{if(modal.querySelector('.storyview'))modal.close();if(tab==='feed'&&!locked)render()},item.until-Date.now())
}


let timeoutId
const codeInput=setup=>`<label>${w(setup?17:12)}<input name=code autocomplete=one-time-code required maxlength=50 ${setup?'inputmode=numeric pattern="[0-9]{6}"':''}></label>`
const prefLabels={
 ru:'Аккаунт|Язык приложения|Безопасность|Включена|Выключена|Выйти из аккаунта|Приложение|Код из приложения при входе|Назад к настройкам',
 uk:'Обліковий запис|Мова застосунку|Безпека|Увімкнено|Вимкнено|Вийти з акаунта|Застосунок|Код із застосунку під час входу|До налаштувань',
 cs:'Účet|Jazyk aplikace|Zabezpečení|Zapnuto|Vypnuto|Odhlásit se|Aplikace|Kód z aplikace při přihlášení|Zpět do nastavení',
 en:'Account|App language|Security|On|Off|Sign out|Application|Authenticator code at sign-in|Back to settings',
 sk:'Účet|Jazyk aplikácie|Zabezpečenie|Zapnuté|Vypnuté|Odhlásiť sa|Aplikácia|Kód z aplikácie pri prihlásení|Späť na nastavenia',
 de:'Konto|Sprache|Sicherheit|Aktiv|Inaktiv|Abmelden|App|Code aus der Authenticator-App|Zurück zu Einstellungen',
 fr:'Compte|Langue|Sécurité|Activée|Désactivée|Se déconnecter|Application|Code de connexion par application|Retour aux paramètres',
 es:'Cuenta|Idioma|Seguridad|Activada|Desactivada|Cerrar sesión|Aplicación|Código de acceso de la aplicación|Volver a ajustes',
 pl:'Konto|Język aplikacji|Bezpieczeństwo|Włączone|Wyłączone|Wyloguj się|Aplikacja|Kod z aplikacji przy logowaniu|Wróć do ustawień',
 zh:'账户|语言|安全|已开启|已关闭|退出登录|应用|登录时使用身份验证器验证码|返回设置'
}
const pref=i=>prefLabels[lang].split('|')[i]
const glassLabels={
 ru:'Жидкое стекло|Прозрачное меню и окна, как на новых iPhone',cs:'Tekuté sklo|Průhledné menu a okna jako na nových iPhonech',uk:'Рідке скло|Прозоре меню й вікна, як на нових iPhone',en:'Liquid glass|See-through menu and windows, like on new iPhones',
 sk:'Tekuté sklo|Priehľadné menu a okná ako na nových iPhonoch',de:'Flüssiges Glas|Durchsichtiges Menü und Fenster wie auf neuen iPhones',fr:'Verre liquide|Menu et fenêtres transparents, comme sur les nouveaux iPhone',es:'Cristal líquido|Menú y ventanas transparentes, como en los iPhone nuevos',pl:'Płynne szkło|Przezroczyste menu i okna jak w nowych iPhone’ach',zh:'液态玻璃|透明的菜单和窗口，与新款 iPhone 相似'
}
const themeLabels={
 ru:'Оформление|Как в системе|Светлое|Тёмное',cs:'Vzhled|Podle systému|Světlý|Tmavý',uk:'Оформлення|Як у системі|Світле|Темне',en:'Appearance|System|Light|Dark',
 sk:'Vzhľad|Podľa systému|Svetlý|Tmavý',de:'Darstellung|System|Hell|Dunkel',fr:'Apparence|Système|Clair|Sombre',es:'Apariencia|Sistema|Claro|Oscuro',pl:'Wygląd|Systemowy|Jasny|Ciemny',zh:'外观|跟随系统|浅色|深色'
}
const removeWords={
 ru:'Удалить аккаунт|Навсегда удалятся твой профиль, посты вместе с комментариями под ними, твои комментарии, голоса, истории, события и библиотека. Восстановить их нельзя.|Понимаю, что это навсегда|Удалить навсегда|Аккаунт не удалён. Попробуй ещё раз.',
 cs:'Smazat účet|Trvale se smaže tvůj profil, příspěvky i s komentáři pod nimi, tvoje komentáře, hlasy, příběhy, akce a knihovna. Obnovit je nelze.|Rozumím, že je to natrvalo|Trvale smazat|Účet se nepodařilo smazat. Zkus to znovu.',
 uk:'Видалити акаунт|Назавжди видаляться твій профіль, дописи разом із коментарями під ними, твої коментарі, голоси, історії, події та бібліотека. Відновити їх неможливо.|Розумію, що це назавжди|Видалити назавжди|Акаунт не видалено. Спробуй ще раз.',
 en:'Delete account|This permanently deletes your profile, your posts and the comments under them, your own comments, votes, stories, events and library. They cannot be restored.|I understand this is permanent|Delete permanently|Your account was not deleted. Try again.',
 sk:'Zmazať účet|Natrvalo sa zmaže tvoj profil, príspevky aj s komentármi pod nimi, tvoje komentáre, hlasy, príbehy, akcie a knižnica. Obnoviť ich nemožno.|Rozumiem, že je to natrvalo|Natrvalo zmazať|Účet sa nepodarilo zmazať. Skús to znova.',
 de:'Konto löschen|Dein Profil, deine Beiträge samt Kommentaren darunter, deine eigenen Kommentare, Stimmen, Storys, Events und deine Bibliothek werden endgültig gelöscht. Sie lassen sich nicht wiederherstellen.|Ich verstehe, dass das endgültig ist|Endgültig löschen|Das Konto wurde nicht gelöscht. Versuch es noch einmal.',
 es:'Eliminar la cuenta|Se eliminarán para siempre tu perfil, tus publicaciones con sus comentarios, tus propios comentarios, votos, historias, eventos y tu biblioteca. No se pueden recuperar.|Entiendo que es para siempre|Eliminar para siempre|No se ha eliminado la cuenta. Prueba otra vez.',
 fr:'Supprimer le compte|Ton profil, tes publications avec leurs commentaires, tes propres commentaires, votes, stories, événements et ta bibliothèque seront supprimés pour toujours. Impossible de les récupérer.|Je comprends que c’est définitif|Supprimer définitivement|Le compte n’a pas été supprimé. Réessaie.',
 pl:'Usuń konto|Na zawsze znikną twój profil, posty z komentarzami pod nimi, twoje komentarze, głosy, relacje, wydarzenia i biblioteka. Nie da się ich przywrócić.|Rozumiem, że to na zawsze|Usuń na zawsze|Nie udało się usunąć konta. Spróbuj ponownie.',
 zh:'删除账号|你的个人资料、帖子及其下的评论、你自己的评论、投票、动态、活动和文献库将被永久删除，且无法恢复。|我明白这是永久性的|永久删除|账号未能删除，请重试。'
}
const rw=i=>(removeWords[lang]||removeWords.en).split('|')[i]
function deleteAccount(){
 popup(rw(0),`<p>${rw(1)}</p><label class=toggleLine><input type=checkbox required name=sure>${rw(2)}</label><button class=primary>${rw(3)}</button>`)
 $('dialogform').onsubmit=async e=>{
  e.preventDefault()
  const button=e.currentTarget.querySelector('.primary')
  if(button.disabled)return
  button.disabled=true;$('error').textContent='';watchController?.abort()
  try{
   const result=await api('/account',{method:'POST',headers:{'content-type':'application/json','x-folio':'1'},body:JSON.stringify({confirm:true})})
   if(!result.ok||!(await result.json()).ok)throw Error()
   sessionStorage.removeItem('folioProof')
   localStorage.removeItem(sisLinkKey())
   leaveAccount()
  }catch{if($('error'))$('error').textContent=rw(4);button.disabled=false}
 }
}
function leaveAccount(){location.replace('/')}
let fromPrefs=false
Object.assign(paths,{
 cross:'M6 6L18 18M18 6L6 18',dots:'M5 12H5.01M12 12H12.01M19 12H19.01',
 pin:'M12 21.500Q5 14.500 5 9.500A7 7 0 0 1 19 9.500Q19 14.500 12 21.500ZM14.500 9.500A2.500 2.500 0 1 1 9.500 9.500A2.500 2.500 0 1 1 14.500 9.500',plane:'M4 12L20 4L15 20L11.500 13ZM11.500 13L20 4',
 drop:'M12 3Q19 11 19 15A7 7 0 0 1 5 15Q5 11 12 3ZM9 15A3 3 0 0 0 12 18',
 arrow:'M9 5L16 12L9 19',outward:'M6 18L18 6M7 6H18V17',
 campusLight:'M20 14.5A8.5 8.5 0 1 1 9.5 4A7 7 0 0 0 20 14.5Z',
 globe:'M21 12A9 9 0 1 1 3 12A9 9 0 1 1 21 12M3 12H21M12 3C6 8 6 16 12 21C18 16 18 8 12 3',
 cap:'M2 9L12 4L22 9L12 14ZM6 11V17Q12 21 18 17V11M22 9V16',
 chain:'M10 14L14 10M8 11L5 14A4 4 0 0 0 11 20L14 17M10 7L13 4A4 4 0 0 1 19 10L16 13',
 shield:'M12 2L21 6V11Q21 18 12 22Q3 18 3 11V6ZM8 12L11 15L16 9',
 device:'M7 2H17Q19 2 19 4V20Q19 22 17 22H7Q5 22 5 20V4Q5 2 7 2M11 18H13',
 exit:'M10 3H4V21H10M9 12H22M17 7L22 12L17 17',
 ban:'M21 12A9 9 0 1 1 3 12A9 9 0 1 1 21 12M5.6 5.6L18.4 18.4',letter:'M3 5H21V19H3ZM3 6L12 13L21 6',
 frame:'M4 9V4H9M15 4H20V9M20 15V20H15M9 20H4V15',
 poster:'M3 5H21V19H3ZM3 17L9 11L14 16L17 13L21 17M15 9H16'
})
function preferences(){
 const p=state.profile
 const row=(action,key,title,detail='')=>`<button type=button data-a="${action}" class=prefRow><span class=prefIcon>${icon(key)}</span><span class=prefText>${esc(title)}${detail?'<small>'+esc(detail)+'</small>':''}</span>${icon('arrow')}</button>`
 const external=[['SIS','https://is.cuni.cz/studium/'],['Moodle','https://dl1.cuni.cz/'],['UKAŽ','https://ukaz.cuni.cz/'],['Univerzita Karlova','https://cuni.cz/']]
 return `<h2>${t('Nastavení','Настройки')}</h2>${updateRow()}<div class=prefGrid>
 <div class="prefCard accountCard">
 ${coverFace(p)}
 <button type=button data-a=profile class=accountBody>${avatar(state.name)}<span><b>${esc(state.name)}</b><small>${t('Upravit profil','Изменить профиль')}</small></span>${icon('arrow')}</button></div>
 <div class=prefOptions>
 <h3>${pref(0)}</h3><div class=prefCard>
 ${row('nick','at',fw(12),p.nick?'@'+p.nick:'')}
 ${row('myCode','qr',fw(6))}
 ${row('prefEdit:options','cap',t('Fakulty','Факультеты'),[p.home,...p.follow].join(' · '))}
 ${row('prefEdit:socials','chain',w(3),Object.keys(networks).filter(k=>p.social?.[k]).map(k=>networks[k][0]).join(' · '))}
 </div>
 <h3>${pref(2)}</h3><div class=prefCard>
 <div class="prefRow protection"><span class=prefIcon>${icon('shield')}</span><div class=prefText>${w(8)}<small>${pref(7)}</small></div><span class="securityState ${state.enabled?'secure':''}">${pref(state.enabled?3:4)}</span></div>
 <div class=securityButtons>${state.enabled?btn('lock',w(11),'','soft')+btn('disable',w(10),'','danger'):btn('begin',w(9),'','soft')}</div>
 ${canAddKey()?row('keys','chain',kw(0),kw(1)):''}
 ${row('revokeOthers','device',sessionText(0),sessionText(1))}
 </div>
 <h3>${pref(6)}</h3><div class=prefCard>
 <label class=prefRow><span class=prefIcon>${icon('globe')}</span><span class=prefText>${pref(1)}</span><select id=prefLang>${$('lang').innerHTML}</select></label>
 <label class="prefRow themeRow"><span class=prefIcon>${icon('campusLight')}</span><span class=prefText>${themeLabels[lang].split('|')[0]}</span><select id=prefTheme>${['','light','dark'].map((v,i)=>`<option value="${v}">${themeLabels[lang].split('|')[i+1]}</option>`).join('')}</select></label>
 ${supportsAlerts()?`<label class="prefRow glassRow"><span class=prefIcon>${icon('bell')}</span><span class=prefText>${word('alerts')}<small>${word('alertHint')}</small></span><input type=checkbox role=switch class=switch id=prefAlerts ${alertsOn()?'checked':''}></label>`:''}
 <label class="prefRow glassRow"><span class=prefIcon>${icon('drop')}</span><span class=prefText>${glassLabels[lang].split('|')[0]}<small>${glassLabels[lang].split('|')[1]}</small></span><input type=checkbox role=switch class=switch id=prefGlass></label>
 ${row('install','device',t('Jak přidat aplikaci','Как установить'))}
 ${state.admin?row('notes','bubble',nw(8),String(state.notes?.length||0)):''}
 ${state.admin?row('reports','flag',jw(0),String(reported().length+chatReports.length)):''}
 ${state.admin?row('invites','group',gw(0),state.invite||gw(1)):''}
 ${state.admin&&state.banned?.length?row('closedList','ban',gw(8),String(state.banned.length)):''}
 ${state.admin?row('serverCopy','shield',copyText(0),copyText(1)):''}
 ${state.admin?row('banner','poster',t('Správa banneru','Управление баннером')):''}
 </div>
 ${shares()?`<div class="prefCard noteCard">${row('feedback','bubble',nw(0),nw(1))}</div>`:''}
 <h3>${bw(5)}</h3><div class=prefCard>
 ${state.blocked?.length?row('blocked','ban',bw(3),String(state.blocked.length)):''}
 <a class=prefRow href="https://folio-campus.vercel.app/privacy.html?lang=${lang}"><span class=prefIcon>${icon('shield')}</span><span class=prefText>${bw(6)}</span>${icon('arrow')}</a>
 <a class=prefRow href="mailto:${contact}"><span class=prefIcon>${icon('letter')}</span><span class=prefText>${bw(7)}<small>${contact}</small></span>${icon('arrow')}</a>
 </div></div>
 <div class=prefLinks><h3>${t('Po ruce','Быстрые ссылки')}</h3><div class=prefCard>${external.map(([title,url])=>`<a href="${url}" rel="noopener noreferrer" target="_blank">${title}${icon('outward')}</a>`).join('')}</div></div>
 <div class="prefCard prefOut"><form class=prefLogout method=post action="/api/campus?op=logout"><button type=submit>${pref(5)}</button></form>
 ${btn('deleteAccount',rw(0),'','prefDelete')}</div>
 </div><small class=prefNote>${t('Neoficiální prototyp. Přístup je omezený. Nezveřejňuj citlivé údaje ani cizí práce bez souhlasu.','Неофициальный закрытый прототип. Не публикуй личные данные и чужие работы без разрешения.')}</small>`
}

const unlockHints={
 ru:'Открой приложение-аутентификатор и введи текущие 6 цифр для Folio Campus. Каждый код действует один раз.',
 cs:'Otevři ověřovací aplikaci a zadej aktuálních 6 číslic pro Folio Campus. Každý kód platí jen jednou.',
 uk:'Відкрий застосунок-автентифікатор і введи поточні 6 цифр для Folio Campus. Кожен код діє один раз.',
 en:'Open your authenticator app and enter the current 6 digits for Folio Campus. Each code works once.',
 sk:'Otvor overovaciu aplikáciu a zadaj aktuálnych 6 číslic pre Folio Campus. Každý kód platí len raz.',
 de:'Öffne deine Authenticator-App und gib die aktuellen 6 Ziffern für Folio Campus ein. Jeder Code gilt nur einmal.',
 es:'Abre tu aplicación de autenticación y escribe los 6 dígitos actuales de Folio Campus. Cada código sirve una sola vez.',
 fr:'Ouvre ton application d’authentification et saisis les 6 chiffres actuels pour Folio Campus. Chaque code ne sert qu’une fois.',
 pl:'Otwórz aplikację uwierzytelniającą i wpisz aktualne 6 cyfr dla Folio Campus. Każdy kod działa tylko raz.',
 zh:'打开身份验证器应用，输入 Folio Campus 当前的 6 位数字。每个验证码只能使用一次。'
}
function lockUI(){
 watchController?.abort();clearChats()
 examTurn++;myExams=[];examAsked=examFailed=examReady=false
 forgetCredits();forgetSemester();forgetCourses();forgetTasks();forgetJournal();lessonsTurn++;lessons=null;lessonsAsked=false
 shelfSession++;shelf=null;shelfMode='all';shelfBusy=shelfError=false;closeHints();recent=[];catalogCache.clear();query=""
 document.body.classList.remove('preferences','editProfile','userPage','social','chats','inChat');locked=true;state=null;found=null;clearMedia();sessionStorage.removeItem('folioProof')
 modal.close();modal.replaceChildren()
 document.body.classList.add('new');$('nav').replaceChildren();priorNav=''
 $('right').replaceChildren();$('profile').replaceChildren()
 $('main').innerHTML=`<form id=unlock><h2>${w(8)}</h2><p class=muted>${unlockHints[lang]||unlockHints.en}</p>${codeInput(false)}<p id=error role=alert></p><button class=primary>${t('Potvrdit','Подтвердить')}</button></form>${exitForm()}`
 $('unlock').elements.code.focus()
 $('unlock').onsubmit=async e=>{
  e.preventDefault()
  // A second click would send the same one-time code again and show an error.
  const button=e.target.querySelector('.primary')
  if(button.disabled)return
  button.disabled=true;$('error').textContent=''
  await factor('unlock',new FormData(e.target).get('code'))
  button.disabled=false
 }
}
async function factor(op,code,proof){
 try{
 const res=await api('/factor',{method:'POST',headers:{'x-folio':'1','content-type':'application/json'},body:JSON.stringify({op,code,proof})})
 const v=await res.json()
 if(!res.ok){
 const msg=res.status===429?w(16):res.status>=500||v.error==='retry'?t('Nepodařilo se spojit se serverem. Zkus to znovu.','Нет связи с сервером. Попробуй ещё раз.'):w(15)
 if($('error'))$('error').textContent=msg;else toast(msg)
 return
 }
 if(op==='begin'){
  popup(w(8),`<p>${w(13)}</p><div class=qr>${v.qr}</div><code>${esc(v.secret)}</code><strong>${w(14)}</strong><code>${esc(v.recovery)}</code>${codeInput(true)}<button class=primary>${w(9)}</button>`)
  $('dialogform').onsubmit=e=>{e.preventDefault();factor('confirm',new FormData(e.target).get('code'),v.proof)}
  return
 }
 if(op==='lock')return lockUI()
 if(v.ticket){
  sessionStorage.setItem('folioProof',v.ticket)
  const until=Date.now()+8*3600000
  sessionStorage.setItem('proofUntil',String(until));scheduleLock()
 }else sessionStorage.removeItem('folioProof')
 const entering=op==='unlock'
 modal.close();locked=false
  // A link to a post, an event or a person has to survive the question for the code.
  const linked=entering&&(postKey()||eventKey()||personLink()||location.hash==='#lessons')
  tab=linked?route():entering?'feed':'more';history.replaceState(null,'',location.pathname+location.search+(linked?location.hash:entering?'':'#settings'));state=null
 await refresh()
 if(v.recovered)toast(w(14)+' · 0')
 }catch{const message=t('Nepodařilo se spojit se serverem. Zkus to znovu.','Нет связи с сервером. Попробуй ещё раз.');if($('error'))$('error').textContent=message;else toast(message)}
}
function scheduleLock(){
 clearTimeout(timeoutId)
 if(sessionStorage.getItem('folioProof'))timeoutId=setTimeout(()=>{if(sessionStorage.getItem('folioProof'))lockUI()},Math.max(0,+sessionStorage.getItem('proofUntil')-Date.now()))
}
scheduleLock()


// A question in the look of the app. The browser's own window stays for browsers that cannot animate it.
const canLeave=!!window.CSS?.supports?.('transition-behavior','allow-discrete')
// The button says what will happen, not just "Confirm". When the deed itself is a cancellation, the way out is called "Back".
const bare=s=>s.replace(/^¿|\s*[?？]$/g,'')
function ask(text,deed,back,erase=true){
 if(!canLeave)return Promise.resolve(confirm(text))
 return new Promise(done=>{
  const box=document.createElement('dialog');box.className='asking';box.setAttribute('role','alertdialog');box.setAttribute('aria-labelledby','askText')
  box.innerHTML=`<p id=askText>${esc(text)}</p><div class=row><button type=button class=soft autofocus>${esc(back||t('Zrušit','Отменить'))}</button><button type=button class="yes${erase?' erase':''}">${esc(deed)}</button></div>`
  document.body.append(box);gentle(box)
  const [no,yes]=box.querySelectorAll('button')
  no.onclick=()=>box.close();yes.onclick=()=>box.close('yes')
  box.onclick=e=>{if(e.target===box)box.close()}
  box.onclose=()=>{done(box.returnValue==='yes');setTimeout(()=>box.remove(),300)}
  box.showModal()
 })
}
// The new colours spread from the switch like ink.
function spreadTheme(from){
 const box=from.getBoundingClientRect(),root=document.documentElement
 if(!document.startViewTransition||reduce.matches)return window.folioTheme?.()
 root.style.setProperty('--x',box.left+box.width/2+'px');root.style.setProperty('--y',box.top+box.height/2+'px')
 root.classList.add('inking')
 document.startViewTransition(()=>window.folioTheme()).finished.finally(()=>root.classList.remove('inking'))
}
// Text follows the size chosen in the settings of an iPhone (Dynamic Type). Android and computers do it by themselves.
function textSize(){
 if(!window.CSS?.supports?.('font','-apple-system-body')||!CSS.supports('-webkit-touch-callout','none'))return
 const probe=document.createElement('i')
 probe.style.cssText='position:absolute;font:-apple-system-body;-webkit-text-size-adjust:100%'
 document.body.append(probe)
 const size=parseFloat(getComputedStyle(probe).fontSize)/17||1
 probe.remove()
 document.documentElement.style.webkitTextSizeAdjust=Math.round(Math.min(1.35,Math.max(.85,size))*100)+'%'
 document.documentElement.toggleAttribute('data-big',size>1.15)
}
textSize();document.addEventListener('visibilitychange',()=>{if(!document.hidden)textSize()})
// A longer message stays longer. One that can be taken back waits for the hand to reach it, and does not leave from under it.
let takeBack=null
function toast(s,undo){
 const note=$('note'),held=()=>note.matches(':focus-within')||matchMedia('(hover:hover)').matches&&note.matches(':hover')
 const leave=()=>{if(undo&&held())timer=setTimeout(leave,1500);else{note.textContent='';takeBack=null}}
 clearTimeout(timer);takeBack=undo||null
 note.textContent=s
 if(undo)note.insertAdjacentHTML('beforeend',btn('undo',word('undo')))
 timer=setTimeout(leave,undo?8000:Math.min(9000,Math.max(3800,1500+String(s).length*65)))
}
function banner(){
 const b=state.banner
 if(!b)return ""
 return `<div class="hero ${b?.pic?'custom':''}">${b?.pic?'<img alt="" src="'+esc(b.pic)+'">':''}<div class=words><div class=caps>${t('Studentský pilot','Студенческий пилот')} · ${state.profile?.home||'UK'}</div><h1>${esc(b?.title||t('Co se děje na fakultě?','Что нового на факультете?'))}</h1><p>${esc(b?.text||t('Najdi spolužáky, sdílej poznámky a plánuj společné akce.','Ищи одногруппников, делись конспектами и планируй встречи.'))}</p>${b?.href?link(b.href,t('Více','Подробнее')):''}</div></div>`
}
function links(){
 return `<div class="box links"><h3>${t('Po ruce','Быстрые ссылки')}</h3>${link('https://is.cuni.cz/studium/','SIS')+link('https://dl1.cuni.cz/','Moodle')+link('https://ukaz.cuni.cz/','UKAŽ')+link('https://cuni.cz/','UK')}</div>${tab==='more'?'':`<div class="box side"><h3>${t('Folio v mobilu','Folio на телефоне')}</h3>${btn('install',t('Jak přidat aplikaci','Как установить'),'add')}</div>`}<small>${t('Neoficiální prototyp. Přístup je omezený. Nezveřejňuj citlivé údaje ani cizí práce bez souhlasu.','Неофициальный закрытый прототип. Не публикуй личные данные и чужие работы без разрешения.')}</small>`
}

function sessionText(i){
 return ({
 ru:['Завершить все другие сеансы','Этот браузер останется в аккаунте','На других устройствах потребуется снова войти в Folio. Продолжить?','Другие сеансы завершены','Не удалось подтвердить выход. Обнови страницу.'],
 cs:['Ukončit ostatní relace','Tento prohlížeč zůstane přihlášen','Ostatní zařízení se budou muset znovu přihlásit. Pokračovat?','Ostatní relace byly ukončeny','Odhlášení nelze ověřit. Obnov stránku.'],
 uk:['Завершити всі інші сеанси','Цей браузер залишиться в акаунті','На інших пристроях потрібно буде увійти знову. Продовжити?','Інші сеанси завершено','Не вдалося перевірити вихід. Онови сторінку.'],
 sk:['Ukončiť ostatné relácie','Tento prehliadač zostane prihlásený','Ostatné zariadenia sa budú musieť znova prihlásiť. Pokračovať?','Ostatné relácie boli ukončené','Odhlásenie sa nedá overiť. Obnov stránku.'],
 de:['Alle anderen Sitzungen beenden','Dieser Browser bleibt angemeldet','Andere Geräte müssen sich neu anmelden. Fortfahren?','Andere Sitzungen beendet','Die Abmeldung ließ sich nicht prüfen. Lade die Seite neu.'],
 es:['Cerrar las demás sesiones','Este navegador seguirá dentro','Los demás dispositivos tendrán que volver a entrar. ¿Continuar?','Las demás sesiones se han cerrado','No se ha podido comprobar el cierre. Recarga la página.'],
 fr:['Fermer les autres sessions','Ce navigateur reste connecté','Les autres appareils devront se reconnecter. Continuer ?','Autres sessions fermées','Impossible de vérifier la déconnexion. Recharge la page.'],
 pl:['Zakończ pozostałe sesje','Ta przeglądarka zostanie zalogowana','Pozostałe urządzenia będą musiały zalogować się ponownie. Kontynuować?','Pozostałe sesje zakończone','Nie udało się potwierdzić wylogowania. Odśwież stronę.'],
 zh:['结束其他所有会话','此浏览器保持登录','其他设备需要重新登录。继续吗？','其他会话已结束','无法确认退出。请刷新页面。']
 }[lang]||['End all other sessions','Stay signed in on this browser','Other devices will need to sign in again. Continue?','Other sessions ended','Could not verify sign-out. Reload the page.'])[i]
}
async function endOthers(){
 const button=document.querySelector('[data-a="revokeOthers"]')
 if(!button||button.disabled||!await ask(sessionText(2),sessionText(0)))return
 button.disabled=true
 try{
  const result=await api('/sessions',{method:'POST',headers:{'X-Folio':'1'}})
  if(result.status===428)return
  if(!result.ok||!(await result.json()).ok)throw Error()
  const check=await fetch('/api/campus?op=status',{cache:'no-store'})
  if(!check.ok||!(await check.json()).signedIn)throw Error()
  toast(sessionText(3))
  // The other devices have lost their reminders too, and this one keeps them.
  if(journal?.phones){journal.phones=[];syncBells()}
 }catch{toast(sessionText(4))}finally{button.disabled=false}
}
function settings(temp){
 const home=temp?temp.home:state.profile?.home||'',follow=temp?.follow||state.profile?.follow||[]
 $('main').innerHTML=`${state.profile?'':`<div class=welcome><div class=caps>Univerzita Karlova</div><h1>${t('Co se děje na fakultě?','Что нового на факультете?')}</h1><p>${t('Najdi spolužáky, sdílej poznámky a plánuj společné akce.','Ищи одногруппников, делись конспектами и планируй встречи.')}</p>${sceneArt}</div>`}<form id=settings class=box><h2>${state.profile?t('Můj profil','Мой профиль'):t('Vytvořit profil','Создать профиль')}</h2>${state.closed?`<label>${gw(14)}<input name=invite required maxlength=40 autocomplete=off autocapitalize=characters spellcheck=false value="${esc(temp?.invite??sessionStorage.getItem('folioJoin'))}"></label><small class=inviteHint>${gw(15)}</small>`:''}${profileFields(temp,`<label>${t('Domovská fakulta','Мой факультет')}<select name=home required><option value="">${t('Vyber fakultu','Выбери факультет')}</option>${Object.entries(faculties).map(([k,v])=>`<option value="${k}" ${home===k?'selected':''}>${k} · ${v}</option>`).join('')}</select></label><p class=muted>${t('Příspěvky budou označeny tvou fakultou. Výběr není ověřen univerzitou.','У поста будет метка твоего факультета. Университет не проверяет этот выбор.')}</p>`)}<details id=options><summary>${t('Sledovat další fakulty','Подписки на другие факультеты')}<span id=count></span></summary><div id=follow>${Object.entries(faculties).map(([k,v])=>`<label class=school><input type=checkbox name=follow value="${k}" ${follow.includes(k)?'checked':''}><b>${k}</b> ${v}</label>`).join('')}</div></details><div class="row stick"><button class=primary>${t('Uložit profil','Сохранить профиль')}</button>${state.profile?btn(fromPrefs?'more':fromAccount?'account':'feed',t('Zrušit','Отмена')):''}</div><div id=error role=alert></div></form>${!state.profile&&shares()?`<div class=joinExit><a href="/demo.html">${word('demo')}</a>${exitForm()}</div>`:''}`
 const f=$('settings')
 if(!state.profile){
  const fold=document.createElement('details')
  fold.className='optionalProfile';fold.innerHTML='<summary>'+word('later')+'</summary>'
  const photo=f.querySelector('.photoedit'),bio=f.elements.bio.closest('label')
  f.querySelector('.stick').before(fold)
  fold.append(photo,bio,bio.nextElementSibling,$('socials'),$('options'))
  fold.open=!!(temp?.expanded||temp?.showLinks||temp?.bio||temp?.photo)
 }
 if(state.profile&&fromPrefs)f.insertAdjacentHTML('beforebegin',btn('more',pref(8),'arrow','backPrefs'))
 if(temp)f.elements.namedItem("name").value=temp.name
 portrait(f,temp)
 f.elements.namedItem("home").onchange=()=>{for(const n of f.querySelectorAll('input[type=checkbox]')){n.disabled=n.value===f.elements.namedItem("home").value;n.parentElement.style.display=n.disabled?'none':'flex'}}
 const updateCount=()=>{$('count').textContent=new FormData(f).getAll("follow").length}
 f.elements.namedItem("home").onchange();updateCount();f.onchange=updateCount
 if(temp?.expanded)$('options').open=true
 f.onsubmit=async e=>{e.preventDefault();const d=new FormData(f);const social=socials(f)
 for(const [k,v] of Object.entries(social))if(v&&(!handles[k].test(v)||/^\.+$/.test(v))){const opt=f.querySelector('.optionalProfile');if(opt)opt.open=true;$('socials').open=true;f.elements.namedItem(k).focus();$('error').textContent=w(21);return}
 if(await refresh({op:'profile',photo:f.newPhoto,bio:d.get('bio'),social,name:d.get('name'),home:d.get('home'),follow:d.getAll('follow'),...state.closed?{invite:d.get('invite')}:{}})){sessionStorage.removeItem('folioJoin');personLink()?(tab='account',render(),meet()):eventKey()?visit('campus',eventKey()):postKey()?visit('feed',postKey()):visit(fromPrefs?'more':fromAccount?'account':'feed')}}
}
let ranking='new',feedQuery=''
const feedWords={
 ru:'В тренде|Новые|Топ|Опрос|Пост|Скрыть имя|Профиль скроется в этом посте и твоих ответах под ним. Факультет останется виден. Сервер хранит автора.|Без имени|Поддержать|Против|Голосов|Вариант|Добавь минимум два разных варианта.|Здесь пока тихо|Начни обсуждение или задай вопрос студентам.|Опубликовать|Спросить у студентов|Скоро на кампусе|Все группы и события|Мои факультеты|Сейчас|Весь университет|Моя история',
 cs:'Trendy|Nové|Top|Anketa|Příspěvek|Skrýt jméno|Profil skryjeme u příspěvku a tvých odpovědí pod ním. Fakulta zůstane viditelná. Server ukládá autora.|Bez jména|Pro|Proti|Hlasů|Možnost|Zadej alespoň dvě různé možnosti.|Zatím je tu ticho|Začni diskuzi nebo se zeptej ostatních.|Zveřejnit|Zeptat se studentů|Brzy na kampusu|Všechny skupiny a akce|Moje fakulty|Teď|Celá univerzita|Můj příběh',
 uk:'У тренді|Нові|Топ|Опитування|Допис|Приховати ім’я|Профіль приховано в дописі й твоїх відповідях під ним. Факультет видно. Сервер зберігає автора.|Без імені|За|Проти|Голосів|Варіант|Додай щонайменше два різні варіанти.|Тут поки тихо|Почни обговорення або запитай студентів.|Опублікувати|Запитати студентів|Незабаром|Усі групи й події|Мої факультети|Зараз|Весь університет|Моя історія',
 en:'Trending|New|Top|Poll|Post|Hide my name|Your profile is hidden on this post and your replies here. Your faculty stays visible. The server keeps an author record.|Unnamed student|Upvote|Downvote|Votes|Option|Enter at least two different options.|No posts yet|Start a discussion or ask other students a question.|Publish|Ask students|Coming up|All groups and events|My faculties|Now|Whole university|My story',
 sk:'Trendy|Nové|Top|Anketa|Príspevok|Skryť meno|Profil skryjeme pri príspevku a tvojich odpovediach pod ním. Fakulta zostane viditeľná. Server ukladá autora.|Bez mena|Za|Proti|Hlasov|Možnosť|Zadaj aspoň dve rôzne možnosti.|Zatiaľ je tu ticho|Začni diskusiu alebo sa opýtaj ostatných.|Zverejniť|Opýtať sa študentov|Čoskoro na kampuse|Všetky skupiny a akcie|Moje fakulty|Teraz|Celá univerzita|Môj príbeh',
 de:'Trends|Neu|Top|Umfrage|Beitrag|Namen verbergen|Dein Profil ist bei diesem Beitrag und deinen Antworten darunter verborgen. Die Fakultät bleibt sichtbar. Der Server speichert den Autor.|Ohne Namen|Dafür|Dagegen|Stimmen|Option|Gib mindestens zwei verschiedene Optionen ein.|Hier ist es noch ruhig|Starte eine Diskussion oder frag die anderen.|Veröffentlichen|Studierende fragen|Demnächst|Alle Gruppen und Events|Meine Fakultäten|Jetzt|Ganze Universität|Meine Story',
 es:'Tendencias|Nuevas|Top|Encuesta|Publicación|Ocultar mi nombre|Tu perfil no aparece en esta publicación ni en tus respuestas. La facultad sigue visible. El servidor guarda al autor.|Sin nombre|A favor|En contra|Votos|Opción|Escribe al menos dos opciones distintas.|Aquí aún no hay nada|Empieza una conversación o pregunta a los demás.|Publicar|Preguntar a estudiantes|Próximamente|Todos los grupos y eventos|Mis facultades|Ahora|Toda la universidad|Mi historia',
 fr:'Tendances|Nouveau|Top|Sondage|Publication|Masquer mon nom|Ton profil est masqué sur cette publication et sur tes réponses. Ta faculté reste visible. Le serveur garde l’auteur.|Sans nom|Pour|Contre|Votes|Option|Saisis au moins deux options différentes.|C’est encore calme ici|Lance une discussion ou pose une question aux autres.|Publier|Demander aux étudiants|Bientôt|Tous les groupes et événements|Mes facultés|Maintenant|Toute l’université|Ma story',
 pl:'Na czasie|Nowe|Top|Ankieta|Post|Ukryj imię|Profil będzie ukryty przy tym poście i twoich odpowiedziach pod nim. Wydział zostanie widoczny. Serwer przechowuje autora.|Bez imienia|Za|Przeciw|Głosów|Opcja|Wpisz co najmniej dwie różne opcje.|Na razie cisza|Zacznij dyskusję albo zapytaj innych.|Opublikuj|Zapytaj studentów|Wkrótce|Wszystkie grupy i wydarzenia|Moje wydziały|Teraz|Cały uniwersytet|Moja relacja',
 zh:'热门|最新|最佳|投票|帖子|隐藏名字|此帖子及你在其下的回复不会显示你的个人资料。院系仍然可见。服务器会保留作者记录。|匿名同学|赞成|反对|票数|选项|请至少输入两个不同的选项。|这里还很安静|发起讨论，或向同学提问。|发布|问问同学|即将开始|所有小组和活动|我的院系|刚刚|整个大学|我的动态'
}
const retention=i=>({
 ru:['Пост удалится через 60 дней, а если его сохранят в закладки, через 180.','Можно публиковать до 10 постов в день. Попробуй завтра.'],
 cs:['Příspěvek se smaže po 60 dnech, uložený po 180 dnech.','Denní limit je 10 příspěvků. Zkus to zítra.'],
 uk:['Допис видалиться через 60 днів, а якщо його збережуть, через 180.','Можна публікувати до 10 дописів на день. Спробуй завтра.'],
 sk:['Príspevok sa zmaže po 60 dňoch, uložený po 180 dňoch.','Denný limit je 10 príspevkov. Skús to zajtra.'],
 de:['Beiträge werden nach 60 Tagen gelöscht, gespeicherte nach 180.','Du kannst 10 Beiträge am Tag veröffentlichen. Versuch es morgen wieder.'],
 es:['La publicación se elimina a los 60 días, o a los 180 si alguien la guarda.','Puedes publicar 10 veces al día. Prueba mañana.'],
 fr:['La publication est supprimée après 60 jours, ou 180 si quelqu’un l’enregistre.','Tu peux publier 10 fois par jour. Réessaie demain.'],
 pl:['Post zniknie po 60 dniach, a zapisany przez kogoś po 180.','Możesz dodać 10 postów dziennie. Spróbuj jutro.'],
 zh:['帖子会在 60 天后删除；如有人收藏，则为 180 天。','每天最多发布 10 个帖子，请明天再试。']
}[lang]||['Posts are deleted after 60 days, or after 180 if someone saves them.','You can publish 10 posts a day. Try again tomorrow.'])[i]
const tr=i=>(feedWords[lang]||feedWords.en).split('|')[i]
function relative(at){
 const m=Math.floor((Date.now()-at)/60000),fmt=new Intl.RelativeTimeFormat(lang,{style:'short'})
 return m<1?tr(20):m<60?fmt.format(-m,'minute'):m<1440&&sameDay(at,Date.now())||m<360?fmt.format(-Math.floor(m/60),'hour'):past(at)
}
// "Yesterday", then "3 days ago", then a short date. The year appears only when it is another one.
function past(at){
 const d=new Date(at),now=new Date(),days=Math.round((new Date(now).setHours(0,0,0,0)-new Date(at).setHours(0,0,0,0))/86400000)
 return days<7?new Intl.RelativeTimeFormat(lang,{numeric:'auto'}).format(-days,'day'):d.toLocaleDateString(lang,{day:'numeric',month:'short',...d.getFullYear()===now.getFullYear()?{}:{year:'numeric'}})
}
function sortFeed(rows){
 const now=Date.now(),heat=p=>(1+Math.max(0,p.score)+p.comments.length*1.6+(p.poll||[]).reduce((a,v)=>a+v.count,0)*.5)/(2+Math.max(0,now-p.at)/3600000)**1.25
 rows.sort((a,b)=>(ranking==='top'?b.score-a.score:ranking==='hot'?heat(b)-heat(a):0)||b.at-a.at)
}
function masked(){return `<span class="person mask">${avatar('?', '')}<b>${tr(7)}</b></span>`}
function pollFields(on){
 return `<label class=toggleLine><input id=usePoll type=checkbox ${on?'checked':''}>${tr(3)}</label><div id=optionsBlock ${on?'':'hidden'}><label class=toggleLine><input type=checkbox name=multiple>${word('multiple')}</label>${[0,1,2,3].map(i=>`<input maxlength=80 name=answer${i} placeholder="${tr(11)} ${i+1}" aria-label="${tr(11)} ${i+1}">`).join('')}</div><label class=toggleLine><input type=checkbox name=mask>${tr(5)}</label><small class=privacyNote>${shares()?tr(6):word('local')}</small>`
}
function pollView(p){
 if(!p.poll)return ''
 const n=p.poll.reduce((sum,o)=>sum+o.count,0),show=p.mine||p.poll.some(o=>o.mine)
 return `<div class=pollView>${p.multiple?'<small>'+word('timePoll')+'</small>':''}${p.poll.map((o,i)=>{
 const pct=show&&n?Math.round(o.count*100/n):0
 return `<button data-a="ballot:${p.id}:${i}" aria-pressed="${o.mine}" style="--pct:${pct}%"><span>${o.mine?'✓ ':''}${esc(o.label)}</span>${show?'<b>'+(p.multiple?o.count:pct+'%')+'</b>':''}</button>`
 }).join('')}<small>${tr(10)} · ${n}</small></div>`
}
function votes(p){
 return `<div class=voteBar>${toggle(p.liked,btn('likes:'+p.id,'','up',p.liked?'voted':'',tr(8)))}<b class=score>${p.score}</b>${toggle(p.down,btn('down:'+p.id,'','down',p.down?'voted':'',tr(9)))}</div>`
}
function sideFeed(){
 const events=state.activities.filter(x=>x.start>Date.now()&&x.kind!=='exam').sort((a,b)=>a.start-b.start).slice(0,3)
 return `<div class="box agenda"><h3>${events.length?tr(17):msg(1)}</h3>${events.map(x=>`<button data-a="event:${x.id}"><span class="stamp ${x.kind}"><strong>${new Date(x.start).getDate()}</strong>${new Date(x.start).toLocaleString(lang,{month:'short'})}</span><span>${esc(eventName(x))}<small>${new Date(x.start).toLocaleString(lang,{weekday:'short',hour:'2-digit',minute:'2-digit'})}</small></span></button>`).join('')}${btn('campus',tr(18),'campus','soft')}</div>`
}
// The sky over the bridge follows the time of day.
function sky(){
 const h=new Date().getHours()
 document.documentElement.dataset.sky=h<6||h>20?'night':h<10?'dawn':h<16?'day':'dusk'
}
function repliesToMe(){
 return state.posts.filter(p=>p.mine).flatMap(p=>p.comments.filter(c=>!c.mine).map(c=>({p,c})))
}
function repliesPanel(){
 const rows=repliesToMe().sort((a,b)=>Number(b.c.unread)-Number(a.c.unread)||(b.c.at||0)-(a.c.at||0))
 popup(word('replies'),rows.length?`<div class=replyList>${rows.map(({p,c})=>`<button type=button data-a="readReply:${p.id}:${c.id}" class="${c.unread?'foundReply':''}"><small>${c.unread?'● ':''}${esc(p.text.slice(0,84))}</small><b>${esc(c.text)}</b>${c.at?'<small>'+relative(c.at)+'</small>':''}</button>`).join('')}</div>`:`<p>${word('noReplies')}</p>`)
}
function readReplies(p){
 if(!p?.mine)return
 const ids=p.comments.filter(c=>c.unread).map(c=>c.id)
 if(ids.length)refresh({op:'seenReplies',id:p.id,ids})
}
function today(){
 const mine=state.activities.filter(x=>x.joined&&x.start&&!examPassed(x)).sort((a,b)=>a.start-b.start),next=mine.find(x=>x.kind!=='exam'),exam=mine.find(x=>x.kind==='exam')
 const n=repliesToMe().filter(r=>r.c.unread).length
 const place=menus?.find(c=>c.id===Number(localStorage.folioMenza))
 const soon=nextLesson(),talkTo=x=>chatsOn?btn('im:go:'+(x.groupId||x.id),'','bubble','soft only',im(40)):''
 const line=(k,a,title,note,more='',cls='')=>`<div class="dayRow ${cls}"><button type=button data-a="${a}">${icon(k)}<span><small>${esc(note)}</small><b>${esc(title)}</b></span></button>${more}</div>`
 return `<section class=dayLine><div class=dayTop><b>${word('today')}</b>${btn('menza',place?.name||mz(0),'menza')}${btn('replies',word('repliesShort')+(n?' · '+n:''),'bubble',n?'marked':'',word('replies'))}</div>
 ${soon?line('clock','lessons',soon.x.title,lessonWhen(soon)+(soon.x.room?' · '+soon.x.room:''),'','lessonsHome tone-life'):''}
 ${next?line('campus','event:'+next.id,next.title,nearDate(next.start),talkTo(next),'tone-event'):line('group','myFaculty',msg(1),state.profile.home,'','tone-event'+(soon?' spare':''))}
 ${exam?line('exam','event:'+exam.id,exam.title,word('exam')+' '+examDistance(exam),talkTo(exam),'examLine tone-exam'):''}${examReminder()}</section>`
}
// A computer has room for the whole day of classes beside the feed, a phone for the next one above it.
function lessonsSide(){
 const now=Date.now(),soon=nextLesson()
 if(!soon)return ''
 return `<div class="box agenda lessonsSide"><h3>${word('lessons')} · ${lessonDayName(soon.day)}</h3>${lessonTimes().filter(l=>l.day===soon.day&&l.end>now).map(l=>`<button type=button data-a=lessons class="${l.at<=now?'now':''}">${lessonFace(l,now)}</button>`).join('')}${btn('lessons',word('lessonsAll'),'clock','soft')}</div>`
}
function matchesPost(p,term){
 if(!term)return true
 const x=p.eventId&&state.activities.find(a=>a.id===p.eventId)
 return normal([p.text,p.fac,faculties[p.fac],x?.title,x?.course,x?.place,x?.semester,...p.comments.map(c=>c.text),...(p.poll||[]).map(o=>o.label)].join(' ')).includes(term)
}
let feedRows=[]
function resultsFeed(){
 const term=normal(feedQuery.trim())
 return feedRows.filter(p=>matchesPost(p,term)).map(p=>card(p,term)).join('')||(term?`<div class=firstPost>${blank('search')}<h3>${savedLabel(5)}</h3>${btn('clearFeed',savedLabel(6),'refresh','soft')}${scope!=='uk'?btn('everywhere',tr(21),'','soft'):''}</div>`:emptyFeed())
}
function discussion(tabs){
 const [id,cid]=postKey().split('/'),p=state.posts.find(x=>x.id===id)
 const back=btn('feed',tabs.feed,'arrow','back')
 if(!p)return back+`<div class=quietBoard>${blank('search')}<h3>${word('unavailable')}</h3></div>`
 const missing=cid&&!p.comments.some(c=>c.id===cid)
 const key=postKey()
 queueMicrotask(()=>{
  if(tab!=='feed'||key!==postKey())return
  const el=document.querySelector('[data-reply].foundReply')
  if(el&&location.hash!==focusedPost){el.scrollIntoView?.({block:'center'});focusedPost=location.hash}
  readReplies(p)
 })
 return back+(missing?`<p role=status>${word('unavailable')}</p>`:'')+card(p)
}
let focusedPost=''
function front(list){
 const current=scope==='uk'?Object.keys(faculties):scope?[scope]:list
 return `<div class=feedHead>${bridgeArt}<div class=feedTools><h2>${t('Nástěnka','Лента')}</h2>${switcher()}${state.admin?btn('banner',t('Banner','Баннер')):''}${btn('reload','','refresh','',t('Obnovit','Обновить'))}</div></div>
 <div class=publish><div class=row>${avatar(state.name)}${btn('create',t('Co chceš sdílet?','Чем хочешь поделиться?'),'pen','writeHere')}</div><div class=quick>${btn('poll',tr(3),'poll')}${btn('story',w(5),'add')}${btn('campus',msg(1),'campus')}</div></div>
 ${today()}
 ${hello()}${banner()}${state.stories.some(x=>x.until>Date.now()&&(x.mine||current.includes(state.authors[x.who].home)))?stories(current):''}
 <div class="boardSearch feedSearch">${icon('search')}<input type=search id=feedSearch enterkeyhint=search value="${esc(feedQuery)}" placeholder="${word('searchFeed')}" aria-label="${word('searchFeed')}"></div>
 <div class=feedBar><select id=order aria-label="${[0,1,2].map(tr).join(' / ')}">${['hot','new','top'].map((k,i)=>`<option value=${k} ${ranking===k?'selected':''}>${tr(i)}</option>`).join('')}</select>
 <div class=chips>${Object.entries(labels()).map(([k,v])=>toggle(cat===k,btn('cat:'+k,v,topicIcons[k],cat===k?'active':''))).join('')}</div></div>`
}
function emptyFeed(){
 // Quiet at one faculty does not mean quiet everywhere.
 const elsewhere=scope!=='uk'&&state.posts.some(p=>cat==='all'||p.cat===cat)
 return `<div class=firstPost>${blank({study:'study',events:'event',market:'market'}[cat]||'chat')}<h3>${tr(13)}</h3><p>${tr(14)}</p>${btn('create',tr(16),'pen','primary')}${elsewhere?btn('everywhere',tr(21),'','soft'):''}</div>`
}

function switcher(){
 const list=[state.profile.home,...state.profile.follow]
 return `<div class="row choose"><select id=scope aria-label="${t('Fakulty','Факультеты')}"><option value="uk" ${scope==='uk'?'selected':''}>Univerzita Karlova</option><option value="" ${!scope?'selected':''}>${tr(19)} · ${list.length}</option>${list.map(k=>`<option value="${k}" ${scope===k?'selected':''}>${k} · ${faculties[k]}</option>`).join('')}</select>${btn('profile',t('Fakulty','Факультеты'),'cap')}</div>`
}
document.addEventListener('change',e=>{if(e.target.id==='order'){ranking=e.target.value;render();$('order')?.focus()}if(e.target.id==='scope'){scope=localStorage.folioScope=e.target.value;render();$('scope')?.focus({preventScroll:true})}})
let lastView='',freshTimer,priorNav='',held=null,taps=0
// A tap answers at once and the server hears about it a moment later. If it refuses, the old numbers return.
async function tap(a){
 const p=state.posts.find(p=>p.id===a.id)
 if(!p)return refresh(a)
 const before=JSON.stringify(state),score=String(p.score)
 if(a.op==='saves')p.saved=!p.saved
 else if(a.op==='ballot')p.poll.forEach((o,i)=>{const mine=p.multiple?i===a.option?!o.mine:o.mine:i===a.option;o.count+=mine-o.mine;o.mine=mine})
 else{
  const up=a.op==='likes'&&!p.liked,down=a.op==='down'&&!p.down
  p.likes+=up-p.liked;p.score+=up-p.liked-(down-p.down);p.liked=up;p.down=down
 }
 // The post under the finger stays where it is, even if its new place would be higher.
 held={view:lastView,ids:[...document.querySelectorAll('#main article[data-post]')].map(el=>el.dataset.post)}
 taps++;render();celebrate(a);roll(a.id,score)
 if(a.op==='saves'&&!p.saved)toast(word('undoSaved'),()=>tap(a))
 const done=await refresh(a,false,true)
 taps--
 if(!done&&!taps&&state&&!locked){state=JSON.parse(before);render();refresh()}
}
// Only the digits that changed turn over, like on a counter.
function roll(id,from){
 const b=document.querySelector('article[data-post="'+id+'"] .score'),to=b?.textContent
 if(!b||from===to||reduce.matches)return
 const old=from.padStart(to.length),way=+to>+from?'up':'down'
 b.innerHTML=[...to].map((c,i)=>c===old[i]?c:`<span class="digit ${way}"><i aria-hidden=true>${old[i]}</i><i>${c}</i></span>`).join('')
}
let lastScroll=0
window.addEventListener('scroll',()=>{
 const y=Math.max(0,window.scrollY)
 if(Math.abs(y-lastScroll)<8)return
 document.body.classList.toggle('scrolledDown',y>lastScroll&&y>80)
 lastScroll=y
},{passive:true})
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
// The title of a page is its main heading, whatever tag it has.
// In the app there is no button of a browser that loads the page again: the page is pulled down by its top.
let tug=null
const tugs=()=>inApp()&&state?.profile&&!locked&&!modal.open&&['feed','campus','saved'].includes(tab)
document.documentElement.classList.toggle('pulls',inApp())
addEventListener('touchstart',e=>{
 tug=e.touches.length===1&&scrollY<=0&&!$('tug').classList.contains('busy')&&tugs()?{x:e.touches[0].clientX,y:e.touches[0].clientY,d:0}:null
},{passive:true})
addEventListener('touchmove',e=>{
 if(!tug)return
 const x=e.touches[0].clientX-tug.x,y=e.touches[0].clientY-tug.y
 // The first move decides: sideways belongs to the stories and filters, upwards to the page.
 if(e.touches.length>1||!tug.d&&(y<0||Math.abs(x)>y)&&Math.hypot(x,y)>6||scrollY>0)return drop(false)
 if(y<8)return
 tug.d=Math.min(96,(y-8)*.5)
 const box=$('tug');box.className='on'+(tug.d>=64?' ready':'');box.style.setProperty('--d',tug.d+'px');box.style.setProperty('--n',tug.d)
},{passive:true})
async function drop(go){
 const box=$('tug'),far=tug?.d||0
 tug=null
 if(!go||far<64||!tugs()){box.className='';return}
 box.className='on ready busy'
 navigator.vibrate?.(8)
 // Long enough to be seen, even when the answer comes at once.
 await Promise.all([refresh(),new Promise(ok=>setTimeout(ok,600))])
 box.className=''
}
for(const end of ['touchend','touchcancel'])addEventListener(end,()=>{if(tug)drop(end==='touchend')},{passive:true})
const headline=()=>$('main').querySelector('h1,h2')||$('main').querySelector('h3')
new MutationObserver(()=>{const title=headline();if(title&&title.tagName!=='H1'&&!title.hasAttribute('aria-level'))title.setAttribute('aria-level','1')}).observe($('main'),{childList:true,subtree:true})
let choice='all',needle=''
const copyBoard={
 cs:'Kampus|Skupiny a akce|Najdi spolužáky napříč fakultami nebo uspořádej vlastní setkání.|Studijní skupina|Společné učení|Akce|Pravidelná příprava a projekty|Domluv místo a čas na učení|Přednáška, sport nebo výlet|Na univerzitě|Hledat podle tématu, místa či fakulty|Vše|Skupiny|Učení|Akce|Moje|Název|Místo nebo online odkaz|Datum a čas|Kapacita včetně tebe|Popis|Vytvořit|Přidat se|Přihlásit se|Odejít|Odhlásit se|Zrušit|Obsazeno|Po začátku|Účastníci|Zatím tu nic není. Vytvoř první setkání nahoře.|Žádné výsledky|Zvol budoucí čas.|Viditelné pro všechny studenty v aplikaci. Čas je místní.|Zrušit pro všechny?|Zkontroluj kapacitu a dostupnost.|Organizuje',
 ru:'Кампус|Группы и события|Собери команду для проекта, найди компанию для подготовки или организуй встречу.|Учебная группа|Совместная учёба|Событие|Для курса, проекта или регулярных занятий|Назначь время и место для подготовки|Лекция, турнир или прогулка по Праге|В университете|Поиск по теме, месту или факультету|Все|Группы|Учёба|События|Мои|Название|Место или ссылка на встречу|Дата и время|Мест, включая тебя|Описание|Создать|Вступить|Записаться|Выйти|Отменить запись|Отменить|Мест нет|Уже началось|Участники|Пока здесь пусто. Выбери формат выше и пригласи однокурсников.|Ничего не найдено|Выбери время в будущем.|Видно всем студентам в приложении. Время местное.|Отменить для всех участников?|Проверь доступность и количество мест.|Организатор',
 uk:'Кампус|Групи й події|Знайди команду для проєкту, готуйся до іспитів або організуй зустріч.|Навчальна група|Спільне навчання|Подія|Для курсу, проєкту чи регулярних занять|Вибери час і місце для підготовки|Лекція, турнір або прогулянка|В університеті|Пошук за темою, місцем чи факультетом|Усі|Групи|Навчання|Події|Мої|Назва|Місце або посилання|Дата й час|Місць, включно з тобою|Опис|Створити|Вступити|Записатися|Вийти|Скасувати запис|Скасувати|Місць немає|Уже почалося|Учасники|Поки порожньо. Вибери формат вище.|Нічого не знайдено|Вибери майбутній час.|Видно всім студентам у застосунку. Час місцевий.|Скасувати для всіх?|Перевір наявність місць.|Організатор',
 en:'Campus|Groups & events|Find a project team, study together or host an event across faculties.|Study group|Study session|Event|A course, a project or a weekly group|Set a time and place to revise together|A talk, a tournament or a city walk|Around campus|Search by topic, place or faculty|All|Groups|Study|Events|Mine|Title|Location or meeting link|Date and time|Capacity including you|Description|Create|Join group|Sign up|Leave|Withdraw|Cancel|Full|Started|Participants|Nothing scheduled yet. Choose a format above to get started.|No matches|Choose a future time.|Visible to all students in the app. Times are local.|Cancel for everyone?|Check availability and capacity.|Hosted by',
 sk:'Kampus|Skupiny a akcie|Nájdi spolužiakov naprieč fakultami alebo usporiadaj vlastné stretnutie.|Študijná skupina|Spoločné učenie|Akcia|Pravidelná príprava a projekty|Dohodni miesto a čas na učenie|Prednáška, šport alebo výlet|Na univerzite|Hľadať podľa témy, miesta či fakulty|Všetko|Skupiny|Učenie|Akcie|Moje|Názov|Miesto alebo online odkaz|Dátum a čas|Kapacita vrátane teba|Popis|Vytvoriť|Pridať sa|Prihlásiť sa|Odísť|Odhlásiť sa|Zrušiť|Obsadené|Po začiatku|Účastníci|Zatiaľ tu nič nie je. Vytvor prvé stretnutie hore.|Žiadne výsledky|Zvoľ budúci čas.|Viditeľné pre všetkých študentov v aplikácii. Čas je miestny.|Zrušiť pre všetkých?|Skontroluj kapacitu a dostupnosť.|Organizuje',
 de:'Campus|Gruppen und Events|Finde Leute aus allen Fakultäten oder organisiere ein eigenes Treffen.|Lerngruppe|Gemeinsam lernen|Event|Regelmäßiges Lernen und Projekte|Ort und Zeit zum Lernen ausmachen|Vortrag, Sport oder Ausflug|An der Uni|Nach Thema, Ort oder Fakultät suchen|Alle|Gruppen|Lernen|Events|Meine|Titel|Ort oder Online-Link|Datum und Uhrzeit|Plätze mit dir|Beschreibung|Erstellen|Beitreten|Anmelden|Verlassen|Abmelden|Absagen|Voll|Hat begonnen|Teilnehmende|Noch nichts geplant. Erstelle oben das erste Treffen.|Keine Treffer|Wähle eine Zeit in der Zukunft.|Für alle Studierenden in der App sichtbar. Die Zeiten sind Ortszeit.|Für alle absagen?|Prüfe Plätze und Verfügbarkeit.|Organisiert von',
 es:'Campus|Grupos y eventos|Encuentra gente de otras facultades u organiza tu propio encuentro.|Grupo de estudio|Estudiar juntos|Evento|Una asignatura, un proyecto o un grupo semanal|Queda en un sitio y una hora para estudiar|Una charla, deporte o una excursión|En la universidad|Buscar por tema, lugar o facultad|Todo|Grupos|Estudio|Eventos|Míos|Título|Lugar o enlace en línea|Fecha y hora|Plazas contándote a ti|Descripción|Crear|Unirse|Apuntarse|Salir|Desapuntarse|Cancelar|Completo|Ya ha empezado|Participantes|Aún no hay nada. Crea el primer encuentro arriba.|Sin resultados|Elige una hora futura.|Visible para todos los estudiantes de la aplicación. La hora es local.|¿Cancelar para todos?|Revisa las plazas y la disponibilidad.|Organiza',
 fr:'Campus|Groupes et événements|Trouve des gens de toutes les facultés ou organise ta propre rencontre.|Groupe d’étude|Réviser ensemble|Événement|Un cours, un projet ou un groupe régulier|Choisis un lieu et une heure pour réviser|Une conférence, du sport ou une sortie|À l’université|Chercher par sujet, lieu ou faculté|Tout|Groupes|Révisions|Événements|Les miens|Titre|Lieu ou lien en ligne|Date et heure|Places, toi compris|Description|Créer|Rejoindre|S’inscrire|Quitter|Se désinscrire|Annuler|Complet|Déjà commencé|Participants|Rien de prévu pour l’instant. Crée la première rencontre ci-dessus.|Aucun résultat|Choisis une heure à venir.|Visible par tous les étudiants de l’appli. L’heure est locale.|Annuler pour tout le monde ?|Vérifie les places et la disponibilité.|Organisé par',
 pl:'Kampus|Grupy i wydarzenia|Znajdź ludzi z różnych wydziałów albo zorganizuj własne spotkanie.|Grupa do nauki|Wspólna nauka|Wydarzenie|Regularna nauka i projekty|Ustal miejsce i czas nauki|Wykład, sport albo wycieczka|Na uczelni|Szukaj tematu, miejsca lub wydziału|Wszystko|Grupy|Nauka|Wydarzenia|Moje|Nazwa|Miejsce lub link online|Data i godzina|Liczba miejsc razem z tobą|Opis|Utwórz|Dołącz|Zapisz się|Opuść|Wypisz się|Odwołaj|Brak miejsc|Już trwa|Uczestnicy|Na razie nic tu nie ma. Utwórz pierwsze spotkanie powyżej.|Brak wyników|Wybierz przyszły termin.|Widoczne dla wszystkich studentów w aplikacji. Czas jest lokalny.|Odwołać dla wszystkich?|Sprawdź liczbę miejsc i dostępność.|Organizuje',
 zh:'校园|小组和活动|结识各院系的同学，或组织自己的聚会。|学习小组|一起学习|活动|课程、项目或定期小组|约好一起学习的时间和地点|讲座、运动或出游|在校园里|按主题、地点或院系搜索|全部|小组|学习|活动|我的|标题|地点或线上链接|日期和时间|人数上限（包括你）|说明|创建|加入|报名|退出|取消报名|取消|已满|已开始|参与者|还没有安排。在上方创建第一个聚会吧。|没有结果|请选择将来的时间。|应用内所有学生可见。时间为当地时间。|要为所有人取消吗？|请检查名额和可用情况。|组织者'
}
const msg=i=>(copyBoard[lang]||copyBoard.en).split('|')[i]
const menzaWords={
 cs:'Menza|Co dnes uvaří univerzitní menzy|Vyber menzu|Student|Ostatní|Alergeny|Jídelníček zatím není|Menza ho ještě nezveřejnila nebo má zavřeno, třeba o prázdninách.|Jídelníček se nepodařilo načíst.|Zkusit znovu|Do kalendáře|Google Kalendář|Apple, Outlook a další (soubor .ics)|V kalendáři bude akce trvat hodinu. Délku si tam můžeš upravit.|Zdroj: Koleje a menzy UK',
 ru:'Менза|Что сегодня готовят университетские столовые|Выбери мензу|Студент|Остальные|Аллергены|Меню пока нет|Менза ещё не опубликовала его или закрыта, например на каникулах.|Не удалось загрузить меню.|Повторить|В календарь|Google Календарь|Apple, Outlook и другие (файл .ics)|В календаре событие займёт один час. Время можно изменить там.|Источник: Koleje a menzy UK',
 uk:'Менза|Що сьогодні готують університетські їдальні|Обери мензу|Студент|Інші|Алергени|Меню поки немає|Менза ще не опублікувала його або зачинена, наприклад на канікулах.|Не вдалося завантажити меню.|Повторити|До календаря|Google Календар|Apple, Outlook та інші (файл .ics)|У календарі подія триватиме годину. Тривалість можна змінити там.|Джерело: Koleje a menzy UK',
 en:'Canteens|What the university canteens serve today|Choose a canteen|Student|Others|Allergens|No menu yet|The canteen has not published it or is closed, for example during holidays.|Could not load the menu.|Try again|Add to calendar|Google Calendar|Apple, Outlook and others (.ics file)|The event will take one hour in your calendar. You can change that there.|Source: Koleje a menzy UK',
 sk:'Menza|Čo dnes varia univerzitné menzy|Vyber menzu|Študent|Ostatní|Alergény|Jedálny lístok zatiaľ nie je|Menza ho ešte nezverejnila alebo má zatvorené, napríklad cez prázdniny.|Jedálny lístok sa nepodarilo načítať.|Skúsiť znova|Do kalendára|Google Kalendár|Apple, Outlook a ďalšie (súbor .ics)|V kalendári bude akcia trvať hodinu. Dĺžku si tam môžeš upraviť.|Zdroj: Koleje a menzy UK',
 de:'Mensa|Was die Uni-Mensen heute kochen|Mensa wählen|Studierende|Andere|Allergene|Noch kein Speiseplan|Die Mensa hat ihn noch nicht veröffentlicht oder ist geschlossen, etwa in den Ferien.|Speiseplan konnte nicht geladen werden.|Erneut versuchen|In den Kalender|Google Kalender|Apple, Outlook und andere (.ics-Datei)|Im Kalender dauert der Termin eine Stunde. Du kannst das dort ändern.|Quelle: Koleje a menzy UK',
 es:'Comedor|Qué sirven hoy los comedores universitarios|Elige un comedor|Estudiante|Otros|Alérgenos|Aún no hay menú|El comedor no lo ha publicado o está cerrado, por ejemplo en vacaciones.|No se pudo cargar el menú.|Reintentar|Al calendario|Google Calendar|Apple, Outlook y otros (archivo .ics)|En el calendario el evento durará una hora. Puedes cambiarlo allí.|Fuente: Koleje a menzy UK',
 fr:'Restos U|Au menu des restaurants universitaires|Choisis un restaurant|Étudiant|Autres|Allergènes|Pas encore de menu|Le restaurant ne l’a pas publié ou est fermé, par exemple pendant les vacances.|Impossible de charger le menu.|Réessayer|Ajouter au calendrier|Google Agenda|Apple, Outlook et autres (fichier .ics)|L’événement durera une heure dans ton calendrier. Tu peux le modifier là-bas.|Source : Koleje a menzy UK',
 pl:'Stołówka|Co dziś gotują uczelniane stołówki|Wybierz stołówkę|Student|Pozostali|Alergeny|Nie ma jeszcze menu|Stołówka go nie opublikowała albo jest zamknięta, na przykład w ferie.|Nie udało się wczytać menu.|Spróbuj ponownie|Do kalendarza|Kalendarz Google|Apple, Outlook i inne (plik .ics)|W kalendarzu wydarzenie potrwa godzinę. Możesz to tam zmienić.|Źródło: Koleje a menzy UK',
 zh:'食堂|今日大学食堂菜单|选择食堂|学生|其他人|过敏原|暂无菜单|食堂尚未公布菜单，或因假期等原因关闭。|无法加载菜单。|重试|添加到日历|Google 日历|Apple、Outlook 等（.ics 文件）|日历中的活动时长为一小时，可在日历中修改。|来源：Koleje a menzy UK'
}
const mz=i=>(menzaWords[lang]||menzaWords.en).split('|')[i]
let menus=null,menzaDay='',menuUpdated=0
const pragueDay=()=>new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Prague'})
async function openMenza(){
 popup(mz(0),`<div id=menzaBody>${catalogWait(mz(1))}</div>`)
 const body=$('menzaBody')
 try{
  const res=await api('/papers?src=menza'),data=res.ok?await res.json():null
  if(!Array.isArray(data?.canteens)||!data.canteens.length)throw Error()
  menus=data.canteens;menuUpdated=data.updated;menzaDay=pragueDay()
 }catch{
  if(body.isConnected)body.innerHTML=`<p>${mz(8)}</p>${btn('menza',mz(9),'refresh','soft')}`
  return
 }
 if(body.isConnected)paintMenza()
}
function paintMenza(){
 const saved=Number(localStorage.folioMenza),place=menus.find(c=>c.id===saved)||menus.find(c=>c.menu.length)||menus[0]
 const days=[...new Set(place.menu.map(m=>m.day))]
 const available=days.includes(menzaDay)
 const shownDays=[...new Set([pragueDay(),menzaDay,...days.filter(d=>d>=pragueDay())])].sort()
 const date=d=>new Date(d+'T12:00Z').toLocaleDateString(lang,{weekday:'short',day:'numeric',month:'numeric',timeZone:'UTC'})
 const money=n=>n.toLocaleString(lang,{style:'currency',currency:'CZK',currencyDisplay:'narrowSymbol',minimumFractionDigits:0,maximumFractionDigits:2})
 const cost=(n,label)=>n===null?'':`<span><small>${label}</small> ${money(n)}</span>`
 $('menzaBody').innerHTML=`<label>${mz(2)}<select id=menzaPlace>${menus.map(c=>`<option value=${c.id} ${c===place?'selected':''}>${esc(c.name)}</option>`).join('')}</select></label>
 ${days.length?`<div class=boardTabs>${shownDays.map(d=>`<button type=button data-a="menzaDay:${d}" aria-pressed="${d===menzaDay}">${d===pragueDay()?im(34):date(d)}</button>`).join('')}</div>
 ${available?'':`<div class=noMenu><h3>${date(menzaDay)} · ${mz(6)}</h3><p>${mz(7)}</p></div>`}<ul class=dishes>${place.menu.filter(m=>m.day===menzaDay).map(m=>`<li><div><small lang=cs>${esc(m.kind)}</small><b lang=cs>${esc(m.dish)}</b><small>${[m.kcal===null?'':Math.round(m.kcal)+' kcal',m.allergens.length?`${mz(5)}: `+m.allergens.map(([n,name])=>`<abbr title="${esc(name)}">${esc(n)}</abbr>`).join(', '):''].filter(Boolean).join(' · ')}</small></div><div class=cost>${m.student===m.price?cost(m.price,''):cost(m.student,mz(3))+cost(m.price,mz(4))}</div></li>`).join('')}</ul>`
 :`<div class=noMenu><h3>${mz(6)}</h3><p>${mz(7)}</p></div>`}
 <small>${menuUpdated?word('updated')+' · '+new Date(menuUpdated).toLocaleString(lang,{timeZone:'Europe/Prague',dateStyle:'short',timeStyle:'short'})+' · ':''}${link('https://kam-septim-fe.is.cuni.cz/menu?view=day&canteen='+place.id,mz(14))}</small>`
 $('menzaPlace').onchange=e=>{localStorage.folioMenza=e.target.value;paintMenza();$('menzaPlace').focus()}
}
// The timetable. Classes happen in Prague, so their days and hours are shown in Prague time everywhere.
let lessons=null,lessonsTurn=0,lessonsAsked=false,lessonsLine=Promise.resolve(),lessonDay=''
const pragueDays=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Prague'})
const lessonHour=at=>new Date(at).toLocaleTimeString(lang,{hour:'2-digit',minute:'2-digit',hourCycle:'h23',timeZone:'Europe/Prague'})
const dayAfter=(d,n)=>new Date(Date.parse(d+'T12:00Z')+n*86400000).toISOString().slice(0,10)
const mondayOf=d=>dayAfter(d,-(new Date(d+'T12:00Z').getUTCDay()+6)%7)
const lessonTimes=()=>(lessons?.lessons||[]).flatMap((x,i)=>x.times.map(([at,n])=>({x,i,at,end:at+n*60000,day:pragueDays.format(at)}))).sort((a,b)=>a.at-b.at||a.i-b.i)
const nextLesson=()=>lessonTimes().find(l=>l.end>Date.now())
const lessonError=e=>e==='wait'?w(16):word({sisLink:'lessonsBad',sisEmpty:'lessonsEmpty',sisWall:'lessonsWall'}[e]||'lessonsDown')
// Requests go one after another. The answer is the name of the problem, or nothing if all is well.
function lessonsCall(data){
 const turn=lessonsTurn
 return lessonsLine=lessonsLine.then(async()=>{
  try{
   if(turn!==lessonsTurn)return 'gone'
   const res=await api('/lessons',data?{method:'POST',headers:{'Content-Type':'application/json','X-Folio':'1'},body:JSON.stringify(data)}:{}),v=await res.json()
   if(turn!==lessonsTurn||locked)return 'gone'
   if(!res.ok||!Array.isArray(v.lessons)){
    if(data?.op==='renew'&&lessons)Object.assign(lessons,v.error==='sisLink'?{broken:true}:v.error==='sisWall'?{wall:true}:{})
    return v.error||'sis'
   }
   lessons=v
   syncSoon()
   // The server has compared the old timetable with the new one.
   if(data&&journalAsked)loadJournal()
  }catch{return 'sis'}
 })
}
// Once after the start, and at most twice a day SIS is asked for changes.
async function startLessons(){
 lessonsAsked=true
 if(await lessonsCall()||!lessons.lessons.length)return
 showLessons()
 if(!ownSisLink()){
  if(!lessons.linked||Date.now()-(localStorage.folioSisAsked||0)<43200000)return
  localStorage.folioSisAsked=Date.now()
 }
 if(Date.now()-lessons.at>43200000&&!await renewLessons())showLessons()
}
// Our own apps load the calendar of SIS themselves, like any calendar app on that phone or computer.
// SIS lets them in, and the private link never leaves the device.
const sisApp=()=>shares()&&!!state?.profile&&(!!window.folioSis||/ FolioSis\b/.test(navigator.userAgent))
const sisLinkKey=()=>'folioSisLink.'+state.authors[0].ref
const ownSisLink=()=>sisApp()?localStorage.getItem(sisLinkKey()):null
function sisAddress(text){
 try{
  const url=new URL(text.match(/(?:webcals?|https?):\/\/\S+/i)[0].replace(/^\w+:/,'https:'))
  if(url.host!=='is.cuni.cz'||!/^\/studium\/(?:eng\/)?rozvrhng\/roz_externi\.php$/.test(url.pathname)||!url.searchParams.get('auth_key'))return ''
  url.searchParams.set('format','ical')
  return 'https://is.cuni.cz'+url.pathname+'?'+url.searchParams
 }catch{return ''}
}
async function bringLessons(address){
 const turn=lessonsTurn,key=sisLinkKey(),text=await askApp('/timetable?link='+encodeURIComponent(address),'folioSis',40000)
 if(turn!==lessonsTurn||locked)return 'gone'
 if(typeof text!=='string')return 'sis'
 const failed=await lessonsCall({op:'file',text})
 if(!failed)localStorage.setItem(key,address)
 return failed
}
async function renewLessons(){
 const own=ownSisLink()
 if(!own)return lessonsCall({op:'renew'})
 const failed=await bringLessons(own)
 if(failed==='sisLink'){
  localStorage.removeItem(sisLinkKey())
  if(lessons)lessons.broken=true
 }
 return failed
}
function showLessons(){
 if($('lessonsBody'))steady(paintLessons)
 else if(!modal.open&&['feed','campus'].includes(tab)&&!document.activeElement?.matches('input,textarea,select'))render()
}
async function openLessons(){
 const before=lessons
 lessonDay=''
 popup(word('lessons'),`<div id=lessonsBody>${catalogWait(word('lessonsHint'))}</div>`)
 // A new timetable has to appear on the page under this window too.
 modal.addEventListener('close',()=>{if(lessons!==before&&!locked&&['feed','campus'].includes(tab))render()},{once:true})
 const body=$('lessonsBody')
 await lessonsLine
 const failed=!lessons&&await lessonsCall()
 if(!body.isConnected)return
 if(failed)body.innerHTML=`<p>${esc(lessonError(failed))}</p>${btn('lessons',mz(9),'refresh','soft')}`
 else paintLessons()
}
function lessonForm(){
 const body=$('lessonsBody'),form=$('dialogform')
 // The demo has no server that could ask SIS, so it takes only the file.
 const online=shares(),steps=word(online?'lessonsLinkSteps':'lessonsSteps').split('/')
 body.innerHTML=`<ol class=steps>${steps.map((s,i)=>`<li>${i?esc(s):link('https://is.cuni.cz/studium/',s)}</li>`).join('')}</ol>
 ${online?`<label>${word('lessonsLink')}<input name=link inputmode=url autocomplete=off autocapitalize=off autocorrect=off spellcheck=false maxlength=1000 placeholder="https://is.cuni.cz/…"></label><button class=primary>${word('lessonsAdd')}</button><div id=lessonWall hidden></div>`:''}
 <label class=lessonFile>${word(online?'lessonsOrFile':'lessonsFile')}<input type=file accept=".ics,text/calendar"></label>${online&&!sisApp()?updateRow():''}<small class=historyNote>${word('lessonsPrivate')}</small>`
 const busy=on=>{for(const field of body.querySelectorAll('input,button'))field.disabled=on}
 const add=async data=>{
  $('error').textContent='';busy(true)
  const address=data.link,own=address&&sisApp(),failed=await (own?bringLessons(address):lessonsCall(data))
  if(!body.isConnected||failed==='gone')return
  busy(false)
  if(failed&&address&&!own&&failed!=='sisLink'&&failed!=='wait'){
   // The same link opens in the browser of the student: the file downloads and takes one more tap.
   const wall=$('lessonWall')
   wall.hidden=false;wall.className='lessonAlert'
   wall.innerHTML=`<p>${word('lessonsWall')}</p>${link(address,word('lessonsGet'))}`
  }else if(failed)$('error').textContent=lessonError(failed)
  else{lessonDay='';paintLessons();$('popupTitle').focus()}
 }
 form.onsubmit=e=>{
  e.preventDefault()
  if(!online)return
  const address=sisAddress(form.elements.link.value)
  if(address)add({op:'link',link:address})
  else $('error').textContent=lessonError('sisLink')
 }
 body.querySelector('[type=file]').onchange=async e=>{
  const file=e.target.files[0]
  if(!file)return
  if(file.size>1400000){$('error').textContent=lessonError('sisLink');return}
  add({op:'file',text:await file.text()})
 }
}
function paintLessons(){
 const body=$('lessonsBody')
 if(!body||!lessons)return
 if($('error'))$('error').textContent=''
 if(!lessons.lessons.length)return lessonForm()
 const all=lessonTimes(),now=Date.now(),today=pragueDay(),ahead=all.find(l=>l.end>now)
 lessonDay||=ahead?.day||today
 const monday=mondayOf(lessonDay),sunday=dayAfter(monday,6),taught=new Set(all.map(l=>l.day))
 // The arrows skip weeks without classes, such as Christmas.
 const last=all.findLast(l=>l.day<monday),prev=last&&all.find(l=>l.day>=mondayOf(last.day)).day,next=all.find(l=>l.day>sunday)?.day
 const date=(d,opts)=>new Date(d+'T12:00Z').toLocaleDateString(lang,{...opts,timeZone:'UTC'})
 const days=[0,1,2,3,4,5,6].map(n=>dayAfter(monday,n)).filter((d,n)=>n<5||taught.has(d)||d===lessonDay)
 const arrow=(to,cls,label)=>`<button type=button class="only ${cls}" data-a="lessonDay:${to||''}" title="${word(label)}" aria-label="${word(label)}" ${to?'':'disabled'}>${icon('arrow')}</button>`
 const list=all.filter(l=>l.day===lessonDay)
 body.innerHTML=`${lessons.broken||lessons.wall?`<div class=lessonAlert><p>${word(lessons.broken?'lessonsBroken':'lessonsWall')}</p>${btn('lessonForm',word('lessonsAdd'),'','soft')}</div>`:''}
 <div class=weekLine>${arrow(prev,'back','weekBefore')}<b>${date(monday,{day:'numeric',month:'short'})} – ${date(sunday,{day:'numeric',month:'short'})}</b>${arrow(next,'','weekAfter')}</div>
 <div class="boardTabs weekDays">${days.map(d=>`<button type=button data-a="lessonDay:${d}" aria-pressed="${d===lessonDay}" class="${taught.has(d)?'':'free'}">${d===today?im(34):date(d,{weekday:'short',day:'numeric'})}</button>`).join('')}</div>
 ${list.length?`<ul class=lessonList>${list.map(l=>lessonRow(l,now)).join('')}</ul>`:`<div class=noMenu><h3>${word('lessonsFree')}</h3>${ahead?btn('lessonDay:'+ahead.day,word('lessonNext')+' · '+date(ahead.day,{weekday:'short',day:'numeric',month:'numeric'}),'campus','soft'):`<p>${word('lessonsOver')}</p>`}</div>`}
 ${bellRow()}
 <div class=lessonFoot><small>${word('updated')} · ${new Date(lessons.at).toLocaleString(lang,{dateStyle:'short',timeStyle:'short'})}</small>${ownSisLink()||lessons.linked&&!lessons.broken?btn('renewLessons',word('lessonsRenew'),'refresh'):btn('lessonForm',word('lessonsRenew'),'refresh')}${btn('dropLessons','','trash','danger',word('lessonsDrop'))}</div>`
 if($('lessonBells'))$('lessonBells').onchange=switchBells
}
// Reminders. A phone gets them from its browser also when Folio is closed; our own phone apps get a list
// of the next ones and ring by themselves, even without a connection. Every device has its own choice.
const remindKinds=['lessons','exams','tasks','meetings']
const bellFlag=()=>'folioBells.'+state.authors[0].ref
const bellApp=()=>!!window.folioBells||/ FolioBells\b/.test(navigator.userAgent)
const bellWay=()=>!shares()||!state?.profile?'':bellApp()?'app':shell?'none':journal?.key&&'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window?'web'
 :!navigator.standalone&&(/iPhone|iPad/.test(navigator.userAgent)||/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1)?'home':'none'
function remindSet(){
 let v
 try{v=JSON.parse(localStorage.getItem(bellFlag()))}catch{}
 // Before 7.10.0 there were only reminders of classes, and "1" meant that they are on.
 return {kinds:v===1?['lessons']:remindKinds.filter(k=>v?.kinds?.includes(k)),from:Number.isInteger(v?.from)?v.from:1320,to:Number.isInteger(v?.to)?v.to:420}
}
const bellsOn=()=>remindSet().kinds.length>0&&(bellWay()!=='web'||Notification.permission==='granted')
const remindOn=kind=>bellsOn()&&remindSet().kinds.includes(kind)
const remindNo=way=>`<div class="prefRow lessonBell"><span class=prefIcon>${icon('bell')}</span><span class=prefText>${word('remindTitle')}<small>${word(way==='home'?'bellsHome':'bellsNone')}</small></span>${way==='home'?btn('install','','arrow','only',word('bellsHome')):''}</div>`
function bellRow(){
 const way=bellWay()
 if(!way)return ''
 if(way==='app'||way==='web')return `<label class="prefRow glassRow lessonBell"><span class=prefIcon>${icon('bell')}</span><span class=prefText>${word('bells')}</span><input type=checkbox role=switch class=switch id=lessonBells ${remindOn('lessons')?'checked':''}></label>${btn('changes',word('remindAll'),'bell','soft remindMore')}`
 return remindNo(way)
}
const remindReady=({kinds})=>kinds.every(k=>k==='lessons'?!!lessons:k==='exams'?examReady:k==='tasks'?tasksReady:!!state)
const remindPlan=set=>alertPlan({lessons:lessons?.lessons,exams:myExams,tasks,meetings:state.activities.filter(x=>x.joined&&x.start&&x.kind!=='exam')},set,word,lang,Date.now())
// Our apps listen to a few addresses and answer with an event. One question at a time: a second address would cancel the first.
let appLine=Promise.resolve(),toldList='',syncTimer
const askApp=(address,event,wait)=>appLine=appLine.then(()=>new Promise(done=>{
 const answer=e=>{clearTimeout(late);window.removeEventListener(event,answer);done(e?.detail)},late=setTimeout(answer,wait)
 window.addEventListener(event,answer)
 location.assign(address)
}))
// iPhone keeps 64 waiting notifications at most, so it gets the next sixty every time Folio opens.
async function tellApp(set){
 const plan=set.kinds.length?remindPlan(set).slice(0,window.folioBells?60:300):[],list=JSON.stringify(plan.map(b=>[b.at,b.start,b.title.slice(0,400),b.soon,b.body.slice(0,400)||'Folio']))
 if(list===toldList)return true
 if(await askApp('/reminders?list='+encodeURIComponent(list),'folioBells',120000)!==true)return false
 toldList=list
 // The app says only that a reminder was tapped. This list tells which page belongs to it.
 const now=Date.now()
 localStorage.folioRung=JSON.stringify([...rung().filter(([at])=>at<=now&&at>now-43200000),...plan.map(b=>[b.at,b.open])])
 return true
}
function rung(){try{return JSON.parse(localStorage.folioRung)||[]}catch{return []}}
function lastRung(){
 const now=Date.now()
 return bellApp()&&rung().filter(([at])=>at<=now+1000&&at>now-43200000).sort((a,b)=>b[0]-a[0])[0]?.[1]||'#lessons'
}
function openRemind(to){
 if(to==='#week')return weekAction('week')
 if(to==='#exams')return examAction('exams')
 if(to==='#changes')return changesAction('changes')
 const id=/^#event\/([\w-]{1,40})$/.exec(to)?.[1]
 if(!id)return openLessons()
 visit('campus',id);refresh()
}
const bellWorker=async()=>await navigator.serviceWorker.getRegistration()||navigator.serviceWorker.register('/sw.js')
const bellCall=(sub,set)=>journalCall({op:'phone',set,lang,sub:sub.toJSON()})
async function subscribe(){
 const push=(await bellWorker()).pushManager,key=Uint8Array.from(atob(journal.key.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))
 let sub=await push.getSubscription()
 const old=sub?.options?.applicationServerKey
 if(old&&String(new Uint8Array(old))!==String(key)){await sub.unsubscribe();sub=null}
 return sub||push.subscribe({userVisibleOnly:true,applicationServerKey:key})
}
// Saves the choice of this device. The answer is what went wrong, or nothing.
async function setRemind(set){
 const on=set.kinds.length>0,save=()=>localStorage.setItem(bellFlag(),JSON.stringify(set))
 try{
  if(bellWay()==='app'){
   if(!remindReady(set))await Promise.all([lessons||lessonsCall(),examReady||examsCall(),tasksReady||tasksCall()])
   if(!remindReady(set))return word('bellsFailed')
   if(!await tellApp(set)&&on)return word('bellsDenied')
  }else if(on||bellsOn()){
   if(on&&await Notification.requestPermission()!=='granted')return word('alertDenied')
   const sub=on?await subscribe():await (await bellWorker()).pushManager.getSubscription(),problem=sub&&await bellCall(sub,set)
   if(problem)return problem==='gone'?'':problem==='wait'?w(16):word('bellsFailed')
   if(!on)await sub?.unsubscribe()
  }
  save()
  return ''
 }catch{return word('bellsFailed')}
}
async function switchRemind(input,kind){
 const on=input.checked,set=remindSet(),known=bellsOn()?set.kinds:[],held=document.activeElement===input
 input.disabled=true
 const failed=await setRemind({...set,kinds:remindKinds.filter(k=>k===kind?on:known.includes(k))})
 input.disabled=false
 if(failed){input.checked=!on;toast(failed)}
 // A switch that is off for a moment loses the keyboard focus, and the page may have been drawn again meanwhile.
 if(held&&(!document.activeElement||document.activeElement===document.body))(input.isConnected?input:document.querySelector(`[data-remind="${kind}"]`))?.focus({preventScroll:true})
}
const switchBells=e=>switchRemind(e.target,'lessons')
// After every change of what the reminders depend on, of the language or of the notification service of the browser.
function syncSoon(){clearTimeout(syncTimer);syncTimer=setTimeout(syncBells,600)}
async function syncBells(){
 const way=bellWay(),set=way&&remindSet()
 if(way!=='app'&&way!=='web')return
 try{
  // A half of the list would take the other half away from the phone, so it waits until everything is here.
  if(way==='app')return void(bellsOn()&&!edited()&&remindReady(set)&&await tellApp(set))
  if(!journal.phones)return
  if(!bellsOn()){
   // Somebody else used this browser before. Their classes must not appear here.
   const sub=Notification.permission==='granted'&&await (await navigator.serviceWorker.getRegistration())?.pushManager.getSubscription()
   return void(sub&&!journal.phones.some(p=>p.end===sub.endpoint.slice(-24))&&await sub.unsubscribe())
  }
  const sub=await subscribe(),mine=journal.phones.find(p=>p.end===sub.endpoint.slice(-24))
  if(!mine||mine.lang!==lang||mine.from!==set.from||mine.to!==set.to||mine.kinds.join()!==set.kinds.join())await bellCall(sub,set)
 }catch{}
}
// Whoever signs out here gets no more reminders here. Our own apps do the same by themselves.
document.addEventListener('submit',e=>{
 const form=e.target.closest?.('.prefLogout')
 if(!form||!state?.profile||bellWay()!=='web'||!bellsOn())return
 e.preventDefault()
 localStorage.removeItem(bellFlag())
 const off=bellWorker().then(w=>w.pushManager.getSubscription()).then(sub=>sub?.unsubscribe()).catch(()=>{})
 Promise.race([off,new Promise(done=>setTimeout(done,2000))]).then(()=>form.submit())
})
function lessonFace({x,at,end},now){
 const kind=x.kind==='p'?word('lecture'):x.kind==='x'?word('seminar'):''
 return `<span class=when><b>${lessonHour(at)}</b><small>${lessonHour(end)}</small></span><span class=what><strong>${esc(x.title)}</strong><small>${[at<=now&&end>now?word('lessonNow'):'',x.room,kind].filter(Boolean).map(esc).join(' · ')}</small></span>`
}
// From a class the way leads to people: who has the exam, which groups there are, and adding both without typing.
function lessonRow(l,now){
 const {x,i,at,end}=l,probe={id:'',title:x.title,course:x.course,fac:state.profile.home}
 const near=state.activities.filter(v=>!v.groupId&&(v.kind==='group'||!examPassed(v))&&sameCourse(v,probe)).sort((a,b)=>(a.start||0)-(b.start||0))
 return `<li class="${end<=now?'past':at<=now?'now':''}"><details><summary>${lessonFace(l,now)}${icon('arrow')}</summary>
 <div class=lessonMore>${x.teacher?`<div>${icon('account')}<span>${esc(x.teacher)}</span></div>`:''}${x.place?`<div>${icon('pin')}<span>${esc([x.room,x.place].filter(Boolean).join(', '))}</span></div>`:''}${x.course?`<div>${icon('study')}<span>${esc(x.course)}</span></div>`:''}
 ${near.length?`<div class=sessionList>${near.map(v=>btn('event:'+v.id,(v.start?boardDate(v)+' · ':'')+kindName(v.kind)+' · '+msg(29)+': '+v.count,v.kind==='exam'?'exam':'group','soft')).join('')}</div>`:''}
 <div class="row wrap">${near.some(v=>v.kind==='exam'&&v.joined)?'':btn('lessonExam:'+i,word('examTake'),'exam','soft')}${near.some(v=>v.kind==='group')?'':btn('lessonGroup:'+i,msg(3),'group','soft')}${courseWay(x.title,codeOf(x.course),courseTerm(l.day))}</div></div></details></li>`
}
const lessonDayName=day=>day===pragueDay()?im(34):day===dayAfter(pragueDay(),1)?ew(7):new Date(day+'T12:00Z').toLocaleDateString(lang,{weekday:'short',day:'numeric',month:'numeric',timeZone:'UTC'})
const lessonWhen=l=>l.at<=Date.now()?word('lessonNow'):lessonDayName(l.day)+', '+lessonHour(l.at)
const lessonLine=l=>lessonWhen(l)+' · '+[l.x.title,l.x.room].filter(Boolean).join(' · ')
async function lessonAction(op,id){
 const x=lessons?.lessons[id],probe=x&&{title:x.title.slice(0,90),course:x.course}
 if(op==='lessonDay'){lessonDay=id;return steady(paintLessons)}
 if(op==='lessonForm')return lessonForm()
 if(op==='lessonExam')return x&&planExam(null,probe)
 if(op==='lessonGroup')return x&&plan('group',null,null,'',probe)
 if(op==='dropLessons'){
  if(!await ask(word('lessonsDropAsk'),word('lessonsDrop')))return
  const failed=await lessonsCall({op:'forget'})
  if(failed)return failed!=='gone'&&toast(lessonError(failed))
  localStorage.removeItem(sisLinkKey())
  if(modal.open)modal.close()
  return render()
 }
 const button=document.querySelector('[data-a=renewLessons]')
 if(button)button.disabled=true
 const failed=await renewLessons()
 if(failed==='gone')return
 if($('lessonsBody'))steady(paintLessons)
 toast(failed?lessonError(failed):word('updated'))
}
// Credits. The marks belong to the student. The study plan comes with Folio, or the student copies it from SIS.
// A mark: code, title, credits, and 1 for a course that is running or 2 for one that is passed.
let credits=null,creditsTurn=0,creditsFailed='',creditsAsked=false,creditShow='all',creditFind='',creditSetup=null,creditTimer,creditsLine=Promise.resolve()
const creditOpen=new Set(['1']),creditAll=new Set(),creditChanges=new Map(),planPages=new Map()
const creditsOn=()=>location.hash==='#credits'
// Where SIS lists the study plans of a faculty and a degree. The student opens the page, not our server.
const sisFaculty={KTF:11260,ETF:11270,HTF:11280,PF:11220,'1LF':11110,'2LF':11130,'3LF':11120,LFP:11140,LFHK:11150,FaF:11160,FF:11210,'PřF':11310,MFF:11320,PedF:11410,FSV:11230,FTVS:11510,FHS:11240}
const sisCatalog=()=>'https://is.cuni.cz/studium/'+(['cs','sk'].includes(lang)?'':'eng/')+'predmety/'
const sisPlans=(fac,kind)=>sisCatalog()+'index.php?'+new URLSearchParams({do:'prohl',fak:sisFaculty[fac],druh:kind,obor_mode:'text',obor:'',platny:'0',b:'Zobrazit'})
const creditKinds={B:180,N:120,M:300,D:240}
const creditUnit=n=>word('creditsUnit').replace('{n}',n)
function creditKind(k){
 const years=new Intl.NumberFormat(lang,{style:'unit',unit:'year',unitDisplay:'long'})
 return k==='B'?'Bc.':k==='D'?'Ph.D.':'Mgr. · '+(k==='N'?years.format(2):years.formatRange?.(5,6)||years.format(5))
}
function forgetCredits(){creditsTurn++;clearTimeout(creditTimer);creditChanges.clear();credits=creditSetup=null;creditsAsked=false;creditsFailed=creditFind='';creditShow='all'}
function creditsCall(data){
 const turn=creditsTurn
 return creditsLine=creditsLine.then(async()=>{
  try{
   if(turn!==creditsTurn)return 'gone'
   const res=await api('/credits',data?{method:'POST',keepalive:data.op==='save'&&data.courses.length<150,headers:{'Content-Type':'application/json','X-Folio':'1'},body:JSON.stringify(data)}:{}),v=await res.json()
   if(turn!==creditsTurn||locked)return 'gone'
   if(!res.ok||!Array.isArray(v.courses))return v.error||'sis'
   if((data?.op==='save'||data?.op==='track')&&credits?.groups)v.groups=credits.groups
   credits=v
  }catch{return turn===creditsTurn?'sis':'gone'}
 })
}
async function loadCredits(){
 creditsAsked=true
 creditsFailed=await creditsCall()||''
 if(creditsFailed!=='gone')paintCredits()
}
// What is saved and what has been tapped since then.
function creditMarks(){
 const marks=new Map((credits?.courses||[]).map(c=>[c[0],c]))
 for(const [id,c] of creditChanges)c[3]?marks.set(id,c):marks.delete(id)
 return marks
}
// Several taps in a row travel to the server together.
function markCourse(c){
 creditChanges.set(c[0],c)
 clearTimeout(creditTimer);creditTimer=setTimeout(saveCredits,1200)
}
async function saveCredits(){
 clearTimeout(creditTimer)
 const sent=[...creditChanges.values()].slice(0,300)
 if(!sent.length)return
 const failed=await creditsCall({op:'save',courses:sent})
 if(failed==='gone')return
 for(const c of sent)if(creditChanges.get(c[0])===c)creditChanges.delete(c[0])
 if(failed){toast(failed==='wait'?w(16):word('creditsLost'));paintCredits()}
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)saveCredits()})
// Every plan that comes with Folio is asked for once. While it is on its way, it has neither data nor failed.
function planPage(ask){
 const key=new URLSearchParams({src:'plans',...ask}).toString()
 let page=planPages.get(key)
 if(!page){
  page={key};planPages.set(key,page)
  page.wait=fetch('/api/papers?'+key).then(async r=>{const v=await r.json();if(!r.ok||!(v.plans||v.groups))throw Error();page.data=v}).catch(()=>{page.failed=true}).then(paintCredits)
 }
 return page
}
// What did not load is asked for again at the next step.
function planAgain(){for(const [key,page] of planPages)if(page.failed)planPages.delete(key)}
const myPlan=()=>credits?.plan?credits.plan.id==='own'?{data:{groups:credits.groups||[]}}:planPage({id:credits.plan.id}):null
const planRows=()=>(myPlan()?.data?.groups||[]).flatMap(g=>g.rows)
// The page is drawn again after every tap, but the text field someone is typing in keeps the cursor.
function paintCredits(){
 if(semesterOn())return paintSemester()
 if(coursesOn())return paintCourses()
 if(!creditsOn()||tab!=='campus'||locked||!state?.profile)return
 const at=document.activeElement,id=at?.id,spot=at?.selectionStart
 steady(creditsPage)
 if(!id||at.isConnected||!$(id))return
 $(id).focus({preventScroll:true})
 if(spot!=null)$(id).setSelectionRange?.(spot,spot)
}
function creditsPage(){
 if(!credits&&!creditsAsked)loadCredits()
 const ready=credits&&(credits.plan||credits.goal)&&!creditSetup
 $('main').innerHTML=`${btn('campus',msg(0),'arrow','back')}<div class=bookmarkHead><h2>${word('credits')}</h2></div>
 <small class=bookmarkPrivate>${icon('account')}${savedLabel(0)}</small>${credits?ready?creditView():creditForm():creditsFailed?`<div class=quietBoard><p>${word('creditsDown')}</p>${btn('creditAgain',mz(9),'refresh','soft')}</div>`:catalogWait(word('creditsHint'))}`
 if($('creditFind'))$('creditFind').oninput=e=>{creditFind=e.target.value;$('creditRows').innerHTML=creditRows()}
 if($('creditFac'))$('creditFac').onchange=e=>{creditSetup.fac=e.target.value;planAgain();paintCredits()}
 if(!$('creditPaste'))return
 $('creditPaste').onpaste=e=>{
  const page=e.clipboardData
  if(page){e.preventDefault();copiedPlan(page.getData('text/html'),page.getData('text/plain'))}
 }
 // Some keyboards put the copied text straight into the field.
 $('creditPaste').oninput=e=>{if(e.target.value.trim())copiedPlan('',e.target.value)}
}
// First steps: faculty and degree, then a plan that comes with Folio or a page copied from SIS.
function creditForm(){
 const s=creditSetup??={fac:credits.plan?.fac||state.profile.home,kind:credits.plan?.kind||'B'}
 const page=planPage({fac:s.fac,kind:s.kind}),ready=page.data?.plans||[]
 return `<section class="box creditSetup"><h3>${word('creditsStudy')}</h3>
 <select id=creditFac aria-label="${t('Domovská fakulta','Мой факультет')}">${Object.entries(faculties).map(([k,v])=>`<option value="${k}" ${s.fac===k?'selected':''}>${k} · ${v}</option>`).join('')}</select>
 <div class="boardTabs picks">${Object.keys(creditKinds).map(k=>`<button type=button data-a="creditKind:${k}" aria-pressed="${s.kind===k}">${creditKind(k)}</button>`).join('')}</div>
 ${ready.length?`<div class=creditPick>${ready.map(p=>`<button type=button data-a="creditTake:${p.id}"><span>${esc(p.name)}<small>${p.from}</small></span>${icon('arrow')}</button>`).join('')}</div><h3>${word('creditsElse')}</h3>`:''}
 <ol class=steps>${word('creditsSteps').split('/').map((x,i)=>`<li>${i?esc(x):link(sisPlans(s.fac,s.kind),x)}</li>`).join('')}</ol>
 <textarea id=creditPaste rows=2 autocomplete=off spellcheck=false aria-label="${word('creditsPaste')}" placeholder="${word('creditsPaste')}"></textarea>
 <p id=creditBad role=alert></p><small class=historyNote>${word('sisEasier')}</small>
 <div class="row wrap creditFoot">${credits.goal?btn('creditBack',t('Zrušit','Отмена')):''}${btn('creditFree',word('creditsFree'),'','soft')}</div></section>`
}
// The page of a study plan as it was copied in SIS. Only its table of courses is read and leaves the device,
// not the rest of the page, which may show who is signed in. A phone sometimes copies plain text without the table.
function planOf(html,text){
 const clean=s=>s.replace(/\s+/g,' ').trim(),doc=new DOMParser().parseFromString(html||'','text/html'),lines=(text||'').split(/\r?\n/)
 const rows=[...doc.querySelectorAll('tr')].filter(r=>!r.querySelector('tr')).map(r=>[...r.cells].map(c=>clean(c.textContent)))
 for(const table of [rows,lines.map(l=>l.split('\t').map(clean))]){
  const groups=planTable(table)
  if(!groups.length)continue
  const [,name='',from]=[...[...doc.querySelectorAll('h1')].map(h=>h.textContent),...lines].map(s=>/^(.+?) ?\((?:platnost od|valid since) (\d{4})/.exec(clean(s))).find(Boolean)||[]
  return {name:name.slice(0,200),from:Number(from)||0,groups}
 }
 return null
}
// Compulsory (1), elective (2) and optional (3) courses in their groups.
// A course: code, title, credits, recommended year, semester (1 winter, 2 summer, 3 both), 1 if it is not taught now, the course it replaces.
function planTable(rows){
 const at=rows.findIndex(r=>r.length>8&&r.some(c=>/^(?:kód|code)$/i.test(c))&&r.some(c=>/kredit|credit/i.test(c)))
 if(at<0)return []
 const code=/^([\p{L}\p{N}_#-]{2,20})((?: \p{Lu})*)$/u,column=x=>rows[at].findIndex(c=>x.test(c))-rows[at].findIndex(c=>/^(?:kód|code)$/i.test(c))
 const credits=column(/kredit|credit/i),swap=column(/^(?:záměnnost|interchang)/i),groups=[]
 let part=0,group=null
 for(const cells of rows.slice(at+1)){
  const line=cells.filter(Boolean).join(' ')
  if(cells.length<9){
   if(/^(?:státní zkoušky|final exams)/i.test(line))break
   const kind=/^(?:povinný|obligatory) (?:předmět|course)$/i.test(line)?1:cells.length===1&&/^(?:povinně volitelný|obligatory with alternative|elective)/i.test(line)?2:/^(?:volitelný|optional) (?:předmět|course)$/i.test(line)?3:0
   if(kind){part=kind;group=null}
   else if(line&&part){
    const least=/\([^()]*minimum[^()]*?: ?(\d+)/i.exec(line)?.[1]
    group={part,name:line.replace(/\s*\([^()]*minimum[^()]*\)/i,'').replace(/,[\s\d,]*$/,'').slice(0,160),min:Math.min(999,Number(least)||0),rows:[]}
    groups.push(group)
   }
   continue
  }
  // Some tables start with an empty column, others do not, so everything is counted from the code.
  const first=cells.slice(0,2).findIndex(c=>code.test(c)),cell=n=>cells[first+n]||''
  if(!part||first<0||!cell(1))continue
  if(!group){group={part,name:'',min:0,rows:[]};groups.push(group)}
  // A letter behind the code: Z or C is a cancelled course, N one that is not taught now.
  const [,id,flags]=code.exec(cells[first]),gone=/ [ZC]/.test(flags),term=(/zimn|winter/i.test(cell(3))?1:0)+(/letn|summer/i.test(cell(3))?2:0)
  group.rows.push([id,cell(1).slice(0,200),Math.min(99,parseInt(cell(credits))||0),(cell(2).match(/\d+/g)||[]).join('–').slice(0,9),term||3,flags?1:0,swap<0?'':cell(swap),gone])
 }
 // Old codes and courses recognised from abroad stand for a course that is in the plan already.
 const known=new Set(groups.flatMap(g=>g.rows.map(r=>r[0])))
 for(const g of groups)g.rows=g.rows.filter(r=>!(known.has(r[6])&&(r[7]||/^X\d{6,}$/.test(r[0])))).map(r=>[...r.slice(0,6),known.has(r[6])?r[6]:''])
 return groups.filter(g=>g.rows.length)
}
function copiedPlan(html,text){
 const plan=planOf(html,text)
 if(plan)return takePlan({id:'own',name:plan.name||creditSetup.fac+' · '+creditKind(creditSetup.kind),from:plan.from},plan.groups)
 $('creditPaste').value='';$('creditBad').textContent=word('creditsBad')
}
const creditSum=(marks,mark)=>[...marks.values()].reduce((n,c)=>n+(c[3]===mark?c[2]:0),0)
const creditModTitle=id=>({comp:word('creditsMain'),'1a':word('creditsMod1a'),'1b':word('creditsMod1b'),'1c':word('creditsMod1c'),'2':word('creditsMod2'),choice:word('creditsChoice')}[id]||id)
function creditReport(data,marks,trackId,goal){
 const groups=data?.groups||[],rules=data?.rules?.verified?data.rules:null
 const tracks=rules?.tracks||[],track=tracks.find(x=>x.id===trackId)||null
 const commonNeed=id=>tracks.length&&tracks.every(x=>x.need[id]===tracks[0].need[id])?tracks[0].need[id]||0:0
 const courseMeta=new Map(),seen=new Set(),swapPairs=[],conflictKeys=new Set(),conflicts=[]
 const addConflict=(a,b,kind)=>{
  const key=[a,b].sort().join('\0')
  if(conflictKeys.has(key))return
  conflictKeys.add(key);conflicts.push({a,b,kind})
 }
 // A course appearing in multiple groups counts in the first one only; totals sum unique marked codes.
 const doneTotal=[...marks.values()].reduce((n,c)=>n+(c[3]===2?c[2]:0),0)
 const nowTotal=[...marks.values()].reduce((n,c)=>n+(c[3]===1?c[2]:0),0)
 const grouped=groups.map((g,i)=>{
  const own=g.rows.filter(r=>!seen.has(r[0])&&seen.add(r[0]))
  const mod=rules?.modules.find(m=>m.group===i)||null
  const modId=mod?.id||'g-'+i
  for(const r of g.rows){
   if(r[6])swapPairs.push([r[0],r[6]])
   if(!courseMeta.has(r[0]))courseMeta.set(r[0],{moduleId:modId,groupIndex:i,countsToChoice:!!(track&&mod&&!(track.need[mod.id]>0))})
  }
  const rawDone=own.reduce((n,r)=>n+(marks.get(r[0])?.[3]===2?marks.get(r[0])[2]:0),0)
  const rawNow=own.reduce((n,r)=>n+(marks.get(r[0])?.[3]===1?marks.get(r[0])[2]:0),0)
  return {g,i,mod,modId,rawDone,rawNow}
 })
 if(rules?.incompat)for(const [a,bad] of Object.entries(rules.incompat))if(marks.has(a))for(const b of bad)if(marks.has(b))addConflict(a,b,'incompat')
 for(const [a,b] of swapPairs)if(marks.has(a)&&marks.has(b))addConflict(a,b,'swap')
 const otherDone=[...marks.values()].reduce((n,c)=>n+(!seen.has(c[0])&&c[3]===2?c[2]:0),0)
 const otherNow=[...marks.values()].reduce((n,c)=>n+(!seen.has(c[0])&&c[3]===1?c[2]:0),0)
 const items=[]
 let choiceDone=otherDone,choiceNow=otherNow
 for(const {g,i,mod,modId,rawDone,rawNow} of grouped){
  if(rules&&mod){
   const isSpec=commonNeed(mod.id)===0&&tracks.some(x=>(x.need[mod.id]||0)>0)
   const need=track?track.need[mod.id]||0:commonNeed(mod.id)
   const overflowDone=need>0?Math.max(0,rawDone-need):rawDone
   const overflowNow=need>0?Math.max(0,rawDone+rawNow-need)-overflowDone:rawNow
   if(track){choiceDone+=overflowDone;choiceNow+=overflowNow}
   const left=Math.max(0,need-rawDone),leftAfterNow=Math.max(0,need-rawDone-rawNow)
   const status=!track&&isSpec?'pick':need===0?'info':rawDone>=need?'met':rawDone+rawNow>=need?'track':'short'
   items.push({id:modId,code:mod.code,groupIndex:i,name:g.name,need,done:rawDone,now:rawNow,overflowDone,overflowNow,left,leftAfterNow,status})
  }else if(g.min>0){
   const need=g.min,left=Math.max(0,need-rawDone),leftAfterNow=Math.max(0,need-rawDone-rawNow)
   const status=rawDone>=need?'met':rawDone+rawNow>=need?'track':'short'
   items.push({id:modId,code:'',groupIndex:i,name:g.name,need,done:rawDone,now:rawNow,overflowDone:0,overflowNow:0,left,leftAfterNow,status})
  }
 }
 if(rules){
  const need=track?track.need.choice:0
  const left=Math.max(0,need-choiceDone),leftAfterNow=Math.max(0,need-choiceDone-choiceNow)
  const status=!track?'pick':choiceDone>=need?'met':choiceDone+choiceNow>=need?'track':'short'
  items.push({id:'choice',code:'',groupIndex:-1,name:'',need,done:choiceDone,now:choiceNow,overflowDone:0,overflowNow:0,left,leftAfterNow,status})
 }
 const required=items.filter(x=>x.need>0)
 const totalNeed=rules?rules.total:goal
 const shortCount=required.filter(x=>x.done<x.need).length
 const allMet=!!(rules&&track&&!conflicts.length&&doneTotal>=rules.total&&shortCount===0)
 const onTrackAll=!!(rules&&track&&!conflicts.length&&!allMet&&doneTotal+nowTotal>=rules.total&&required.every(x=>x.done+x.now>=x.need))
 return {verified:!!rules,track,tracks,source:rules?.source||'',year:rules?.year||'',totalNeed,doneTotal,nowTotal,goalDiffers:!!(rules&&goal!==rules.total),items,courseMeta,conflicts,allMet,onTrackAll,shortCount}
}
function creditReqs(report,data,extraCount){
 if(!credits.plan||!data)return ''
 const conflicts=report.conflicts.length?`<div class="creditFlag warn" role="alert">${word('creditsConflict').replace('{x}',esc(report.conflicts.map(c=>c.a+' / '+c.b).join(', ')))}</div>`:''
 const row=item=>{
  const title=item.name&&!report.verified?item.name:creditModTitle(item.id)
  const pct=n=>item.need>0?Math.min(100,n/item.need*100):0
  const nums=item.need>0?`${item.done}${item.now?' + '+item.now:''} / ${creditUnit(item.need)}`:`${item.done}${item.now?' + '+item.now:''} ${word('creditsUnit').replace('{n}','').trim()}`
  const notes=[]
  if(item.status==='met')notes.push(word('creditsMet'))
  else if(item.status==='track')notes.push(word('creditsOnTrack')+' · '+word('creditsNeedMore').replace('{n}',item.left))
  else if(item.status==='short'){
   notes.push(word('creditsNeedMore').replace('{n}',item.left))
   if(item.now>0)notes.push(word('creditsAfterNow').replace('{n}',item.leftAfterNow))
  }else if(item.status==='info'&&report.track)notes.push(word('creditsOptionalFor'))
  if(item.id==='choice'&&report.track)notes.push(word('creditsChoiceNote'))
  if(item.need>0&&(item.overflowDone>0||item.overflowNow>0))notes.push(word('creditsToChoice').replace('{n}',item.overflowDone+(item.overflowNow?' (+'+item.overflowNow+')':'')))
  const jumpKey=item.groupIndex>=0?report.verified?item.id==='comp'?'1':'m-'+item.id:String(data.groups[item.groupIndex]?.part||''):extraCount?'own':report.items.find(x=>x.need===0&&x.groupIndex>=0)?'m-'+report.items.find(x=>x.need===0&&x.groupIndex>=0).id:''
  const inner=`<div class=creditReqHead><strong>${esc(title)}${item.code?` <small>${esc(item.code)}</small>`:''}</strong><span class=creditReqNum>${esc(nums)}</span></div>${item.need>0?`<div class="creditBar thin" aria-hidden=true><i style="width:${pct(item.done)}%"></i><i class=now style="width:${Math.min(100-pct(item.done),pct(item.now))}%"></i></div>`:''}${notes.length?`<small class=creditReqSub>${esc(notes.join(' · '))}</small>`:''}`
  return jumpKey?`<button type=button class="creditReqItem s-${item.status}" data-a="creditJump:${jumpKey}">${inner}</button>`:`<div class="creditReqItem s-${item.status}">${inner}</div>`
 }
 if(!report.verified){
  return `<section class="box creditReqs unverified"><div class=creditReqTop><strong>${word('creditsUnverified')}</strong> ${link(sisCatalog(),'SIS')}</div>${conflicts}${report.items.length?`<div class=creditReqList>${report.items.map(row).join('')}</div>`:''}</section>`
 }
 const banner=!report.track?`<div class="creditFlag pick">${word('creditsTrackPick')}</div>`:report.allMet?`<div class="creditFlag ok">${icon('check')} ${word('creditsAllMet')}</div>`:report.onTrackAll?`<div class="creditFlag track">${icon('clock')} ${word('creditsOnTrack')}</div>`:report.shortCount?`<div class="creditFlag warn">${word('creditsCheckLeft').replace('{n}',report.shortCount)}</div>`:''
 return `<section class="box creditReqs"><div class=creditReqTop><h3>${word('creditsTrack')}</h3>${link(report.source,word('creditsRuleSource'))}</div>
 <div class="boardTabs creditTracks" role="group" aria-label="${word('creditsTrack')}">${report.tracks.map(x=>`<button type=button data-a="creditTrack:${x.id}" aria-pressed="${report.track?.id===x.id}">${esc(x.name)}</button>`).join('')}</div>
 ${banner}${conflicts}${report.goalDiffers?`<small class=creditModNote>${word('creditsGoalDiff').replace('{n}',report.totalNeed).replace('{x}',credits.goal)}</small>`:''}
 <div class=creditReqList>${report.items.map(row).join('')}</div>
 <small class=creditModNote>${word('creditsRuleNote').replace('{x}',report.year)} ${link(report.source,'FSV Karolinka')}</small></section>`
}
function creditView(){
 const marks=creditMarks(),done=creditSum(marks,2),now=creditSum(marks,1),goal=credits.goal,part=n=>Math.min(100,n/goal*100)
 const page=myPlan(),fact=(mark,label,n)=>`<span class=m${mark}><b>${n}</b>${label}</span>`
 const report=page?.data?creditReport(page.data,marks,credits.track,goal):null
 const extraCount=page?.data?[...marks.values()].filter(c=>!report.courseMeta.has(c[0])).length:0
 return `<section class="box creditTotal"><div class=creditHead><p><b>${done}</b> / ${creditUnit(goal)}</p>${btn('creditEdit','','pen','only',word('creditsEdit'))}</div>
 <div class=creditBar aria-hidden=true><i style="width:${part(done)}%"></i><i class=now style="width:${Math.min(100-part(done),part(now))}%"></i></div>
 <div class=creditFacts>${fact(2,word('creditsDone'),done)}${fact(1,word('creditsNow'),now)}${fact(0,word('creditsLeft'),Math.max(0,goal-done-now))}</div>
 ${credits.plan?`<small>${esc([credits.plan.name,credits.plan.from].filter(Boolean).join(' · '))}</small>`:''}</section>
 ${report?creditReqs(report,page.data,extraCount):''}
 <div class=creditTools><div class=boardSearch>${icon('search')}<input id=creditFind type=search enterkeyhint=search autocomplete=off aria-label="${word('creditsFind')}" placeholder="${word('creditsFind')}" value="${esc(creditFind)}"></div>${btn('creditOwn','','add','only soft',word('creditsOwn'))}</div>
 <div class=boardTabs>${[['all',msg(11)],['now',word('creditsNow')],['done',word('creditsDone')]].map(([k,v])=>`<button type=button data-a="creditShow:${k}" aria-pressed="${creditShow===k}">${v}</button>`).join('')}</div>
 ${page?.failed?`<div class="box creditAlert"><p>${word('creditsDown')}</p>${btn('creditAgain',mz(9),'refresh','soft')}</div>`:''}<div id=creditRows>${page&&!page.data&&!page.failed?catalogWait(word('creditsLoading')):creditRows(report)}</div>
 <small class=historyNote>${word('creditsNote')} ${link(sisCatalog(),'SIS')}</small>`
}
// The timetable knows a course by the same code as the plan.
function creditRow([id,title,n,year,term,off,swap],marks,modTag=''){
 const mark=marks.get(id)?.[3]||0,own=id.startsWith('own-')
 const facts=[own?'':id,creditUnit(n),year&&word('creditsYear').replace('{n}',year),term===1?word('creditsWinter'):term===2?word('creditsSummer'):'',off?word('creditsPaused'):'',swap&&word('creditsInstead').replace('{x}',swap),modTag]
 const tick=(m,k,label)=>`<button type=button class="tick m${m}" data-a="creditMark:${m}:${esc(id)}" aria-pressed="${mark===m}" title="${label}" aria-label="${label}: ${esc(title)}">${icon(k)}</button>`
 return `<li class="${off&&!mark?'off':''}"><span><strong><button type=button class=courseName data-a="${courseTo(title,codeOf(id),courseTermFor(codeOf(id)||codeNamed(title)))}" title="${esc(word('coursesPage'))}">${esc(title)}</button></strong><small>${facts.filter(Boolean).map(esc).join(' · ')}</small></span>${own?btn('creditMark:0:'+id,'','trash','tick',word('creditsRemove')):''}${tick(1,'clock',word('creditsNow'))}${tick(2,'check',word('creditsDone'))}</li>`
}
function creditRows(report){
 const marks=creditMarks(),data=myPlan()?.data,groups=data?.groups||[],known=new Map(groups.flatMap(g=>g.rows).map(r=>[r[0],r])),rowOf=c=>known.get(c[0])||c.slice(0,3)
 const info=report||(data?creditReport(data,marks,credits.track,credits.goal):null)
 const list=(rows,key,showMeta=false)=>{
  const shown=!key||creditAll.has(key)?rows:rows.slice(0,25)
  const tagOf=id=>{
   if(!showMeta||!info?.verified)return ''
   const meta=info.courseMeta.get(id)
   return meta?creditModTitle(meta.moduleId)+(meta.countsToChoice?' → '+word('creditsChoice'):''):word('creditsOther')+' → '+word('creditsChoice')
  }
  return `<ul class=creditList>${shown.map(r=>creditRow(r,marks,tagOf(r[0]))).join('')}</ul>${rows.length>shown.length?btn('creditMore:'+key,word('creditsMore')+' · '+(rows.length-shown.length),'','soft'):''}`
 }
 const nothing=text=>`<div class=quietBoard><p>${text}</p></div>`,find=normal(creditFind.trim()),chosen={now:1,done:2}[creditShow]
 const extra=[...marks.values()].filter(c=>!known.has(c[0]))
 if(find||chosen){
  const from=chosen?[...marks.values()].filter(c=>c[3]===chosen).map(rowOf):[...known.values(),...extra.map(rowOf)]
  const rows=from.filter(r=>!find||normal(r[0]+' '+r[1]).includes(find))
  return rows.length?`<div class=box>${list(rows,find?'':'marked',true)}</div>`:nothing(find?word('creditsMissing'):word('creditsEmpty'))
 }
 // A course that is in two groups counts in the first of them.
 const seen=new Set(),order=(a,b)=>a[5]-b[5]||(parseInt(a[3])||9)-(parseInt(b[3])||9)||a[4]-b[4]||a[1].localeCompare(b[1],lang)
 const section=(key,title,sum,body)=>`<details class="box creditPart" data-part="${key}" ${creditOpen.has(key)?'open':''}><summary><strong>${title}</strong><small>${sum}</small>${icon('arrow')}</summary>${creditOpen.has(key)?body():''}</details>`
 if(info?.verified){
  return info.items.filter(x=>x.groupIndex>=0).map(item=>{
   const g=groups[item.groupIndex],key=item.id==='comp'?'1':'m-'+item.id
   const sum=item.need>0?`${item.done}${item.now?'+'+item.now:''} / ${item.need}`:info.track?`${item.done}${item.now?'+'+item.now:''} · ${word('creditsChoice')}`:`${item.done}${item.now?'+'+item.now:''}`
   const note=info.track&&item.need===0?`<p class=creditModNote>${word('creditsOptionalFor')}</p>`:item.need>0&&(item.overflowDone>0||item.overflowNow>0)?`<p class=creditModNote>${word('creditsToChoice').replace('{n}',item.overflowDone+(item.overflowNow?' (+'+item.overflowNow+')':''))}</p>`:''
   const label=`${esc(creditModTitle(item.id))}${item.code?` <span class=creditCode>${esc(item.code)}</span>`:''}`
   return section(key,label,esc(sum),()=>note+list([...g.rows].sort(order),''))
  }).join('')+(extra.length?section('own',word('creditsOther'),creditSum(new Map(extra.map(c=>[c[0],c])),2),()=>list(extra.map(rowOf),'')):'')||nothing(word('creditsEmpty'))
 }
 const parts=[1,2,3].map(p=>({p,groups:groups.filter(g=>g.part===p).map(g=>{
  const own=g.rows.filter(r=>!seen.has(r[0])&&seen.add(r[0]))
  return {...g,rows:[...g.rows].sort(order),done:own.reduce((n,r)=>n+(marks.get(r[0])?.[3]===2?marks.get(r[0])[2]:0),0)}
 })})).filter(x=>x.groups.length)
 return parts.map(({p,groups})=>{
  const done=groups.reduce((n,g)=>n+g.done,0),need=p===1?groups.flatMap(g=>g.rows).filter(r=>!r[6]).reduce((n,r)=>n+r[2],0):p===2?groups.reduce((n,g)=>n+g.min,0):0
  return section(String(p),word(['creditsMain','creditsPick','creditsOpen'][p-1]),need?done+' / '+need:done,()=>groups.map((g,i)=>`${g.name?`<h4>${esc(g.name)}${g.min?`<small>${g.done} / ${g.min}</small>`:''}</h4>`:''}${list(g.rows,p===1?'':p+'-'+i)}`).join(''))
 }).join('')+(extra.length?section('own',word('creditsOther'),creditSum(new Map(extra.map(c=>[c[0],c])),2),()=>list(extra.map(rowOf),'')):'')||nothing(word('creditsEmpty'))
}
document.addEventListener('toggle',e=>{
 const key=e.target.dataset?.part
 if(!key||e.target.open===creditOpen.has(key))return
 e.target.open?creditOpen.add(key):creditOpen.delete(key)
 if(e.target.open)paintCredits()
},true)
async function takePlan(p,groups){
 const {fac,kind}=creditSetup,long=['1LF','2LF','3LF','LFP','LFHK'].includes(fac)&&!/zub|dent/i.test(p?.name||'')
 const goal=credits.goal&&credits.plan?.kind===kind?credits.goal:kind==='M'&&long?360:creditKinds[kind]
 for(const b of document.querySelectorAll('.creditSetup :is(button,textarea,select)'))b.disabled=true
 const failed=await creditsCall({op:'plan',plan:p?{fac,kind,id:p.id,name:p.name,from:p.from}:null,goal,...groups&&{groups}})
 if(failed==='gone')return
 if(failed){toast(failed==='wait'?w(16):word('creditsLost'));return paintCredits()}
 creditSetup=null;creditFind='';creditShow='all'
 paintCredits();scrollTo(0,0)
 if(!p)return
 // Whoever has the timetable here need not look for the courses of this semester.
 await myPlan().wait
 const running=new Set((lessons?.lessons||[]).filter(x=>x.course&&x.times.at(-1)?.[0]>Date.now()-60*86400000).map(x=>x.course)),marks=creditMarks()
 const found=planRows().filter((r,i,all)=>running.has(r[0])&&!marks.has(r[0])&&all.findIndex(x=>x[0]===r[0])===i)
 for(const r of found)markCourse([...r.slice(0,3),1])
 if(found.length){paintCredits();toast(word('creditsFound'))}
}
function creditDialog(title,body,save){
 popup(title,body+`<button class=primary>${t('Uložit','Сохранить')}</button>`)
 $('dialogform').onsubmit=e=>{e.preventDefault();save(e.currentTarget.elements)}
}
async function creditAction(op,id,cid){
 if(op==='creditAgain'){
  planAgain()
  if(!credits){creditsAsked=false;creditsFailed=''}
  return paintCredits()
 }
 if(!credits)return
 if(op==='creditMore'){creditAll.add(id);return paintCredits()}
 if(op==='creditShow'){creditShow=id;return paintCredits()}
 if(op==='creditJump'){
  creditFind='';creditShow='all';creditOpen.add(id);paintCredits()
  const node=document.querySelector(`.creditPart[data-part="${id}"]`)
  node?.scrollIntoView?.({behavior:reduce.matches?'instant':'smooth',block:'start'})
  node?.querySelector('summary')?.focus?.({preventScroll:true})
  return
 }
 if(op==='creditTrack'){
  const prev=credits.track
  if(prev===id)return
  credits={...credits,track:id};paintCredits()
  const failed=await creditsCall({op:'track',track:id})
  if(failed==='gone')return
  if(failed){
   if(credits.track===id){if(prev)credits={...credits,track:prev};else delete credits.track}
   toast(failed==='wait'?w(16):word('creditsLost'));paintCredits()
  }
  return
 }
 if(op==='creditMark'){
  const marks=creditMarks(),known=planRows().find(r=>r[0]===cid),old=marks.get(cid),mark=+id,c=known||old
  if(!c||!known&&old[3]===mark)return
  markCourse([...c.slice(0,3),old?.[3]===mark?0:mark])
  return paintCredits()
 }
 if(op==='creditOwn')return creditDialog(word('creditsOwn'),`<label>${word('creditsTitle')}<input name=title required maxlength=200 autocomplete=off></label><label>${word('credits')}<input name=count type=number inputmode=numeric required min=0 max=99 value=3></label><div class=creditState><label><input type=radio name=mark value=1 checked> ${word('creditsNow')}</label><label><input type=radio name=mark value=2> ${word('creditsDone')}</label></div>`,f=>{
  const title=f.title.value.trim(),n=Math.round(Number(f.count.value))
  if(!title)return
  markCourse(['own-'+crypto.randomUUID().slice(0,8),title,n,+f.mark.value])
  creditOpen.add('own');modal.close();paintCredits()
 })
 if(op==='creditEdit')return creditDialog(word('creditsEdit'),`<label>${word('creditsGoal')}<input name=goal type=number inputmode=numeric required min=1 max=999 value="${credits.goal}"></label><div class="row wrap creditFoot">${btn('creditPlan',word('creditsChange'),'study','soft')}${btn('creditDrop',word('creditsDrop'),'trash','danger')}</div>`,async f=>{
  const failed=await creditsCall({op:'plan',plan:credits.plan,goal:Math.round(Number(f.goal.value))})
  if(failed==='gone')return
  if(failed)return toast(failed==='wait'?w(16):word('creditsLost'))
  modal.close();paintCredits()
 })
 if(op==='creditPlan'){modal.close();creditSetup={fac:credits.plan?.fac||state.profile.home,kind:credits.plan?.kind||'B'};paintCredits();return scrollTo(0,0)}
 if(op==='creditDrop'){
  if(!await ask(word('creditsDropAsk'),word('creditsDrop')))return
  clearTimeout(creditTimer);creditChanges.clear()
  const failed=await creditsCall({op:'forget'})
  if(failed)return failed!=='gone'&&toast(word('creditsLost'))
  creditSetup=null
  if(modal.open)modal.close()
  return paintCredits()
 }
 if(op==='creditBack'){creditSetup=null;return paintCredits()}
 if(op==='creditFree')return takePlan(null)
 if(!creditSetup)return
 if(op==='creditKind'){creditSetup.kind=id;planAgain();return paintCredits()}
 if(op==='creditTake'){const p=planPage({fac:creditSetup.fac,kind:creditSetup.kind}).data?.plans.find(p=>p.id===id);return p&&takePlan(p)}
}
// The semester planner: versions A and B of the coming semester, spare courses and busy hours, all entered by the student.
// It only reads the credits and the SIS timetable, so nothing tried out here can change them.
let semester=null,semesterTurn=0,semesterAsked=false,semesterFailed=false,semesterTab='a',semesterPicking=null,semesterFind='',semesterLine=Promise.resolve()
const semesterOn=()=>location.hash==='#semester'
function forgetSemester(){semesterTurn++;semester=semesterPicking=null;semesterAsked=semesterFailed=false;semesterTab='a';semesterFind=''}
// Dates of registration, copied by hand from the pages of the faculty. Hours are those of Prague.
const enrolments=[{fac:'FSV',term:'2026-2',checked:'2027-01-02',rows:[
 ['B','2027-02-02T11:00','2027-02-28T23:59','https://fsv.cuni.cz/en/study/forms-manuals-and-regulations/academic-calendar'],
 ['N','2027-02-02T10:00','2027-02-28T23:59','https://fsv.cuni.cz/en/study/forms-manuals-and-regulations/academic-calendar'],
 ['','2027-02-04T11:00','2027-02-28T23:59','https://fsv.cuni.cz/en/exchange/info-exchange-students/academic-information/course-registration']]}]
// A term is the year in which the academic year begins, and 1 for winter or 2 for summer.
// Winter is planned from June, summer from November.
function semesterTerm(day=pragueDay()){
 const [y,m]=day.split('-').map(Number)
 return m>=11?y+'-2':m>=6?y+'-1':y-1+'-2'
}
const semesterName=term=>{
 const [y,s]=term.split('-').map(Number)
 return word(s===1?'semesterWinter':'semesterSummer').replace('{x}',y+'/'+String(y+1).slice(2))
}
const semesterNow=()=>semester?.term||semesterTerm()
const semesterPart=p=>semester?.[p]?.list||[]
const semesterDay=(day,weekday='short')=>new Date(Date.UTC(2024,0,day)).toLocaleDateString(lang,{weekday,timeZone:'UTC'})
const clock=n=>String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0')
const slotName=([day,at,n],weekday)=>semesterDay(day,weekday)+' '+clock(at)+'–'+clock(at+n)
const hoursName=(n,unitDisplay='short')=>[[Math.floor(n/60),'hour'],[n%60,'minute']].filter(([v])=>v).map(([v,unit])=>new Intl.NumberFormat(lang,{style:'unit',unit,unitDisplay}).format(v)).join(' ')||'0'
const semesterCode=x=>x.id.startsWith('own-')?'':x.id
const sisCourse=id=>sisCatalog()+'index.php?'+new URLSearchParams({do:'predmet',kod:id})
// One version on its own: what overlaps, the free time between classes, and what has no time yet.
function semesterReport(list,busy){
 const flat=(rows,taken)=>rows.flatMap(x=>x.slots.map(([day,at,n])=>({x,day,at,end:at+n,taken})))
 const all=[...flat(list,false),...flat(busy,true)].sort((a,b)=>a.day-b.day||a.at-b.at||a.end-b.end),clashes=[],gaps=[]
 for(const [i,a] of all.entries())for(const b of all.slice(i+1)){
  if(b.day!==a.day||b.at>=a.end)break
  if(!a.taken||!b.taken)clashes.push([a,b])
 }
 const classes=all.filter(s=>!s.taken),days=new Set(classes.map(s=>s.day))
 for(const day of days){
  let end=0
  for(const s of classes.filter(s=>s.day===day)){
   if(end&&s.at-end>=30)gaps.push({day,at:end,end:s.at})
   end=Math.max(end,s.end)
  }
 }
 return {all,clashes,gaps,days:days.size,gap:gaps.reduce((n,g)=>n+g.end-g.at,0),credits:list.reduce((n,x)=>n+x.credits,0),unknown:list.filter(x=>!x.slots.length)}
}
// What a course would overlap with in a version. Null if its time is not known.
function semesterClashes(x,list,busy){
 if(!x.slots.length)return null
 const own=semesterReport([...list.filter(y=>y.id!==x.id),x],busy).clashes.filter(c=>c.some(s=>s.x===x))
 return [...new Set(own.map(([a,b])=>a.x===x?b.x:a.x))]
}
// The marks of the student with a version added as running. What is passed stays passed.
function semesterMarks(list){
 const marks=creditMarks()
 for(const x of list)if(marks.get(x.id)?.[3]!==2)marks.set(x.id,[x.id,x.title,x.credits,1])
 return marks
}
const semesterForecast=list=>credits?.goal?creditReport(myPlan()?.data||{groups:[]},semesterMarks(list),credits.track,credits.goal):null
const semesterModule=(id,report)=>{
 const meta=report?.courseMeta.get(id)
 return !meta?'':report.verified?creditModTitle(meta.moduleId):myPlan()?.data?.groups[meta.groupIndex]?.name||word(['creditsMain','creditsPick','creditsOpen'][(myPlan()?.data?.groups[meta.groupIndex]?.part||1)-1])
}
// The times that SIS really gave, by weekday. A single moved class does not count when the others repeat.
function semesterSis(list,term){
 const [y,s]=term.split('-').map(Number),from=Date.parse(s===1?y+'-09-15':y+1+'-02-01'),to=Date.parse(s===1?y+1+'-02-01':y+1+'-07-01')
 const real=[]
 for(const l of lessons?.lessons||[]){
  const found=new Map()
  for(const [at,n] of l.times)if(at>=from&&at<to){
   const [day,hour]=new Date(at).toLocaleString('sv-SE',{timeZone:'Europe/Prague'}).split(' '),[h,m]=hour.split(':').map(Number)
   const slot=[(new Date(day+'T12:00Z').getUTCDay()+6)%7+1,h*60+m,n],old=found.get(slot+'')
   found.set(slot+'',{slot,n:(old?.n||0)+1})
  }
  const often=[...found.values()].filter(f=>f.n>1),slots=(often.length?often:[...found.values()]).map(f=>f.slot)
  if(!slots.length)continue
  const same=real.find(r=>sameCourse({...r,fac:''},{course:l.course,title:l.title,fac:''}))
  if(same)same.slots.push(...slots);else real.push({course:l.course,title:l.title,slots})
 }
 if(!real.length)return null
 const pairs=list.map(x=>[x,real.find(r=>sameCourse({course:semesterCode(x),title:x.title,fac:''},{...r,fac:''}))]),starts=slots=>[...new Set(slots.map(([day,at])=>day*1440+at))].sort((a,b)=>a-b)+''
 return {same:pairs.filter(([x,r])=>r&&starts(x.slots)===starts(r.slots)).map(([x])=>x),other:pairs.filter(([x,r])=>r&&starts(x.slots)!==starts(r.slots)),
  missing:pairs.filter(([,r])=>!r).map(([x])=>x),extra:real.filter(r=>!pairs.some(p=>p[1]===r))}
}
function semesterCall(data){
 const turn=semesterTurn
 return semesterLine=semesterLine.then(async()=>{
  try{
   if(turn!==semesterTurn||locked)return 'gone'
   const res=await api('/semester',data?{method:'POST',headers:{'Content-Type':'application/json','X-Folio':'1'},body:JSON.stringify(data())}:{}),v=await res.json()
   if(turn!==semesterTurn||locked)return 'gone'
   if(!res.ok||!v.a)return v.error||'failed'
   semester=v
  }catch{return turn===semesterTurn?'failed':'gone'}
 })
}
async function loadSemester(){
 semesterAsked=true
 const failed=await semesterCall()
 if(failed==='gone')return
 semesterFailed=!!failed;paintSemester()
}
const semesterProblem=e=>e==='wait'?w(16):word({changed:'semesterChanged',invalid:'semesterWrong'}[e]||'creditsLost')
// The change is made from the newest list, and the server refuses it if another device was faster.
async function semesterSave(part,change){
 const failed=await semesterCall(()=>{
  const list=change(semesterPart(part).map(x=>({...x})))
  return {op:'save',term:semesterNow(),part,rev:semester[part].rev,list}
 })
 if(failed==='changed'){await semesterCall();paintSemester()}
 else if(!failed)paintSemester()
 return failed
}
function paintSemester(){if(coursesOn())return paintCourses();if(semesterOn()&&tab==='campus'&&!locked&&state?.profile)steady(semesterPage)}
function semesterPage(){
 if(!semester&&!semesterAsked)loadSemester()
 if(!credits&&!creditsAsked)loadCredits()
 const head=`${btn('campus',msg(0),'arrow','back')}<div class=bookmarkHead><h2>${word('semesterTitle')}</h2></div><small class=bookmarkPrivate>${icon('account')}${savedLabel(0)}</small>`
 if(!semester){$('main').innerHTML=head+(semesterFailed?`<div class=quietBoard><p>${word('semesterDown')}</p>${btn('semesterReload',mz(9),'refresh','soft')}</div>`:catalogWait(word('semesterHint')));return}
 const old=semester.term&&semester.term<semesterTerm(),list=semesterPart(semesterTab)
 $('main').innerHTML=`${head}<div class=semesterTop><strong>${esc(semesterName(semesterNow()))}</strong><small>${word('semesterDraft').split('SIS').map(esc).join(link(sisCatalog(),'SIS'))}</small></div>
 ${old?`<div class="creditFlag track semesterOld"><span>${word('semesterOld')}</span>${btn('semesterForget',word('semesterNew'),'refresh','soft')}</div>`:''}
 <div class="boardTabs segments" role=group aria-label="${word('semesterTitle')}">${[['a',word('semesterPlan').replace('{x}','A')],['b',word('semesterPlan').replace('{x}','B')],['compare',word('semesterCompare')]].map(([k,v])=>`<button type=button data-a="semesterTab:${k}" aria-pressed="${semesterTab===k}">${v}</button>`).join('')}</div>
 ${semesterTab==='compare'?semesterCompare():semesterVersion(semesterTab)}
 ${semesterTab==='compare'?'':semesterExtra('spare')+semesterExtra('busy')+(list.length?semesterGoals(semesterForecast(list),list)+semesterReal(list):'')}
 ${semesterEnrol()}
 ${semester.term?`<div class="row semesterFoot">${btn('semesterForget',word('semesterDrop'),'trash','danger')}</div>`:''}`
}
function semesterVersion(part){
 const list=semesterPart(part),busy=semesterPart('busy'),add=btn('semesterAdd:'+part,word('creditsOwn'),'add','primary')
 if(!list.length)return `<section class="box semesterStart"><p>${word(part==='b'&&semesterPart('a').length?'semesterStartB':'semesterStart')}</p><div class="row wrap">${part==='b'&&semesterPart('a').length?btn('semesterCopy',word('semesterCopy'),'','primary'):''}${part==='b'&&semesterPart('a').length?btn('semesterAdd:b',word('creditsOwn'),'add','soft'):add}</div></section>`
 const v=semesterReport(list,busy),forecast=semesterForecast(list),fact=(n,label,cls='')=>`<span class="${cls}"><b>${esc(n)}</b>${label}</span>`
 const known=v.all.some(s=>!s.taken)
 return `<section class=semesterFacts>${fact(v.credits,word('credits'))}${fact(known?v.clashes.length:'–',word('semesterClash'),v.clashes.length?'bad':'')}${fact(known?hoursName(v.gap,'narrow'):'–',word('semesterGaps'))}${fact(known?v.days:'–',word('semesterDays'))}</section>
 ${v.clashes.length?`<div class="creditFlag warn semesterAlert"><ul>${v.clashes.map(([a,b])=>`<li>${esc(semesterDay(b.day,'long')+' '+clock(b.at)+'–'+clock(Math.min(a.end,b.end)))} · ${esc(a.x.title)} × ${esc(b.x.title)}</li>`).join('')}</ul></div>`:known?`<div class="creditFlag ok">${icon('check')} ${word('semesterClear')}</div>`:''}
 ${v.unknown.length?`<div class="creditFlag track">${icon('clock')}<span>${word('semesterUnsure')} ${esc(v.unknown.map(x=>x.title).join(', '))}</span></div>`:''}
 ${known?semesterWeek(v,part):''}
 <section class=box><div class=semesterHead><h3>${word('semesterCourses')}</h3>${btn('semesterAdd:'+part,word('creditsOwn'),'add','soft')}</div><ul class=semesterList>${list.map(x=>semesterRow(x,part,forecast)).join('')}</ul></section>`
}
// Overlapping classes stand side by side.
function semesterLanes(rows){
 const out=[];let group=[],ends=[],last=0
 const close=()=>{for(const g of group)g.of=ends.length;group=[];ends=[]}
 for(const s of rows){
  if(s.at>=last)close()
  const free=ends.findIndex(e=>e<=s.at),lane=free<0?ends.length:free,row={s,lane,of:1}
  ends[lane]=s.end;last=Math.max(last,s.end);group.push(row);out.push(row)
 }
 close()
 return out
}
function semesterWeek(v,part){
 const from=Math.min(8,Math.floor(Math.min(...v.all.map(s=>s.at))/60)),to=Math.max(18,Math.ceil(Math.max(...v.all.map(s=>s.end))/60)),whole=(to-from)*60
 const spot=(at,end)=>`top:${(at-from*60)/whole*100}%;height:${(end-at)/whole*100}%`,clash=new Set(v.clashes.flat())
 const days=Array.from({length:Math.max(5,...v.all.map(s=>s.day))},(_,i)=>i+1)
 const block=({s,lane,of},day)=>{
  const bad=clash.has(s),code=semesterCode(s.x)
  return `<button type=button data-a="semesterEdit:${s.taken?'busy':part}:${esc(s.x.id)}" class="${s.taken?'taken':bad?'bad':''}" ${of>1?'data-tight':''} style="${spot(s.at,s.end)};left:${lane/of*100}%;width:${100/of}%" aria-label="${esc([slotName([day,s.at,s.end-s.at],'long'),s.x.title,bad?word('semesterClash'):''].filter(Boolean).join(' · '))}" title="${esc(s.x.title)}"><b>${esc(s.taken||!code?s.x.title:code)}</b><small>${clock(s.at)}</small></button>`
 }
 return `<section class="box semesterWeek" style="--hours:${to-from}"><div class=weekHours aria-hidden=true>${Array.from({length:to-from},(_,i)=>`<span>${from+i}</span>`).join('')}</div>${days.map(day=>`<div class=weekDay role=group aria-label="${esc(semesterDay(day,'long'))}"><strong aria-hidden=true>${esc(semesterDay(day))}</strong><div>${v.gaps.filter(g=>g.day===day).map(g=>`<i role=img style="${spot(g.at,g.end)}" aria-label="${esc(word('semesterGaps')+' · '+slotName([day,g.at,g.end-g.at],'long'))}">${esc(hoursName(g.end-g.at,'narrow'))}</i>`).join('')}${semesterLanes(v.all.filter(s=>s.day===day)).map(b=>block(b,day)).join('')}</div></div>`).join('')}</section>`
}
const semesterTag=(kind,text)=>`<span class="semesterTag ${kind}">${kind==='ok'?icon('check'):''}${esc(text)}</span>`
const semesterFacts=(x,report)=>[semesterCode(x),creditUnit(x.credits),semesterModule(x.id,report)].filter(Boolean).join(' · ')
const semesterTimes=x=>x.slots.map(s=>slotName(s)).join(', ')
function semesterRow(x,part,report){
 const clash=semesterClashes(x,semesterPart(part),semesterPart('busy')),row=planRows().find(r=>r[0]===x.id),off=row&&(row[5]||!(row[4]&semesterNow().slice(-1)))
 return `<li><div><strong><button type=button class=courseName data-a="${courseTo(x.title,codeOf(x.id),semesterNow())}" title="${esc(word('coursesPage'))}">${esc(x.title)}</button></strong><small>${esc(semesterFacts(x,report))}</small>${x.slots.length?`<small class=semesterWhen>${esc(semesterTimes(x))}</small>`:''}
 <div class=semesterTags>${clash?clash.map(y=>semesterTag('bad',word('semesterClashWith').replace('{x}',y.title))).join(''):semesterTag('wait',word('semesterNoTime'))}${creditMarks().get(x.id)?.[3]===2?semesterTag('wait',word('semesterPassed')):''}${off?semesterTag('wait',word('semesterOff')):''}</div></div>
 <div class=semesterDo>${btn('semesterSwap:'+part+':'+x.id,word('semesterSwap'),'refresh','soft',word('semesterSwap')+': '+x.title)}${btn('semesterEdit:'+part+':'+x.id,'','pen','tick',ew(3)+': '+x.title)}${btn('semesterRemove:'+part+':'+x.id,'','trash','tick',word('creditsRemove')+': '+x.title)}</div></li>`
}
// Requirements of the study plan after this semester, if everything running and planned is passed.
function semesterGoals(report,list){
 if(!credits)return ''
 if(!report)return `<section class="box semesterGoals"><h3>${word('semesterAfter')}</h3><p>${word('semesterNoPlan')}</p>${btn('credits',word('credits'),'cap','soft')}</section>`
 const mine=new Set(list.map(x=>x.id)),items=report.items.filter(x=>x.need>0),conflicts=report.conflicts.filter(c=>mine.has(c.a)||mine.has(c.b))
 const row=(title,done,now,need)=>{
  const left=Math.max(0,need-done-now),pct=n=>Math.min(100,n/need*100)
  return `<div class="creditReqItem ${done>=need?'s-met':''}"><div class=creditReqHead><strong>${esc(title)}</strong><span class=creditReqNum>${done}${now?' + '+now:''} / ${need}</span></div><div class="creditBar thin" aria-hidden=true><i style="width:${pct(done)}%"></i><i class=now style="width:${Math.min(100-pct(done),pct(now))}%"></i></div><small class=creditReqSub>${done>=need?word('creditsMet'):left?word('creditsNeedMore').replace('{n}',left):word('semesterEnough')}</small></div>`
 }
 return `<section class="box semesterGoals"><h3>${word('semesterAfter')}</h3><small>${word('semesterAfterNote')}</small>
 ${conflicts.length?`<div class="creditFlag warn">${word('creditsConflict').replace('{x}',esc(conflicts.map(c=>c.a+' / '+c.b).join(', ')))}</div>`:''}
 ${report.tracks.length&&!report.track?`<div class="creditFlag pick">${word('creditsTrackPick')} ${btn('credits',word('credits'),'cap','soft')}</div>`:''}
 <div class=creditReqList>${row(word('semesterTotal'),report.doneTotal,report.nowTotal,report.totalNeed)}${items.map(x=>row(x.name&&!report.verified?x.name:creditModTitle(x.id),x.done,x.now,x.need)).join('')}</div>${report.verified||!credits.plan?'':`<small>${word('creditsUnverified')}</small>`}</section>`
}
function semesterReal(list){
 const real=semesterSis(list,semesterNow()),line=(title,text,kind)=>`<li><div><strong>${esc(title)}</strong><div class=semesterTags>${semesterTag(kind,text)}</div></div></li>`
 const times=slots=>slots.map(s=>slotName(s)).join(', ')
 return `<section class="box semesterReal"><h3>${word('semesterSis')}</h3>${real?`<ul class=semesterList>${real.same.map(x=>line(x.title,word('semesterSisSame'),'ok')).join('')}${real.other.map(([x,r])=>line(x.title,word('semesterSisOther').replace('{x}',times(r.slots)),'wait')).join('')}${real.missing.map(x=>line(x.title,word('semesterSisMissing'),'bad')).join('')}${real.extra.map(r=>line(r.title,word('semesterSisExtra').replace('{x}',times(r.slots)),'wait')).join('')}</ul>`:`<p>${word('semesterSisNone')}</p>`}${btn('lessons',word('lessons'),'clock','soft')}</section>`
}
function semesterExtra(part){
 const list=semesterPart(part),busy=part==='busy',other=semesterTab,report=semesterForecast(semesterPart(other))
 const row=x=>{
  const clash=busy?[]:semesterClashes(x,semesterPart(other),semesterPart('busy')),inside=!busy&&semesterPart(other).some(y=>y.id===x.id)
  return `<li><div><strong>${esc(x.title)}</strong>${busy?'':`<small>${esc(semesterFacts(x,report))}</small>`}${x.slots.length?`<small class=semesterWhen>${esc(semesterTimes(x))}</small>`:''}${busy?'':`<div class=semesterTags>${inside?semesterTag('ok',word('semesterInside').replace('{x}',other.toUpperCase())):!clash?semesterTag('wait',word('semesterNoTime')):clash.length?clash.map(y=>semesterTag('bad',word('semesterClashWith').replace('{x}',y.title))).join(''):semesterTag('ok',word('semesterFits'))}</div>`}</div>
  <div class=semesterDo>${btn('semesterEdit:'+part+':'+x.id,'','pen','tick',ew(3)+': '+x.title)}${btn('semesterRemove:'+part+':'+x.id,'','trash','tick',word('creditsRemove')+': '+x.title)}</div></li>`
 }
 return `<section class="box semesterMore"><div class=semesterHead><h3>${word(busy?'semesterBusy':'semesterSpare')}</h3>${btn('semesterAdd:'+part,word(busy?'semesterAddBusy':'creditsOwn'),'add','soft')}</div>${list.length?`<ul class=semesterList>${list.map(row).join('')}</ul>`:`<small>${word(busy?'semesterBusyHint':'semesterSpareHint')}</small>`}</section>`
}
function semesterEnrol(){
 const fac=credits?.plan?.fac||state.profile.home,kind=credits?.plan?.kind,found=enrolments.find(e=>e.fac===fac&&e.term===semesterNow())
 const day=at=>new Date(at+'Z').toLocaleString(lang,{timeZone:'UTC',day:'numeric',month:'long',hour:'2-digit',minute:'2-digit',hourCycle:'h23'})
 return `<section class="box semesterEnrol"><h3>${word('semesterEnrol')} · ${fac}</h3>${found?`<small>${esc(semesterName(found.term))} · ${word('semesterPrague')}</small><ul>${found.rows.map(([k,from,to,url])=>`<li class="${k&&k===kind?'mine':''}"><strong>${k?creditKind(k):word('semesterExchange')}</strong><span>${esc(day(from))} – ${esc(day(to))}</span>${link(url,new URL(url).host)}</li>`).join('')}</ul><small>${word('semesterChecked').replace('{x}',new Date(found.checked+'T12:00Z').toLocaleDateString(lang,{day:'numeric',month:'numeric',year:'numeric',timeZone:'UTC'}))}</small>`:`<p>${word('semesterEnrolNone')}</p>`}</section>`
}
function semesterCompare(){
 const lists=['a','b'].map(semesterPart)
 if(!lists.every(l=>l.length))return `<section class="box semesterStart"><p>${word('semesterCompareEmpty')}</p></section>`
 const [a,b]=lists.map(l=>semesterReport(l,semesterPart('busy'))),[fa,fb]=lists.map(semesterForecast)
 // Less is better everywhere except for the credits, where the student decides.
 const row=(title,x,y,show=String,judge=true)=>`<tr><th scope=row>${esc(title)}</th>${[[x,y],[y,x]].map(([v,w])=>`<td class="${judge&&v<w?'better':''}">${judge&&v<w?icon('check'):''}${esc(show(v))}</td>`).join('')}</tr>`
 const left=x=>Math.max(0,x.need-x.done-x.now),only=(own,others,name)=>{
  const rows=own.filter(x=>!others.some(y=>y.id===x.id))
  return rows.length?`<h4>${word('semesterOnly').replace('{x}',name)}</h4><ul class=semesterList>${rows.map(x=>`<li><div><strong>${esc(x.title)}</strong><small>${esc([semesterFacts(x,fa),semesterTimes(x)||word('semesterNoTime')].join(' · '))}</small></div></li>`).join('')}</ul>`:''
 }
 return `<section class=box><table class=semesterTable><thead><tr><td></td><th scope=col>${word('semesterPlan').replace('{x}','A')}</th><th scope=col>${word('semesterPlan').replace('{x}','B')}</th></tr></thead><tbody>
 ${row(word('credits'),a.credits,b.credits,String,false)}${row(word('semesterClash'),a.clashes.length,b.clashes.length)}${row(word('semesterGaps'),a.gap,b.gap,n=>hoursName(n))}${row(word('semesterDays'),a.days,b.days)}${row(word('semesterNoTime'),a.unknown.length,b.unknown.length)}
 ${fa?`<tr><th colspan=3 scope=colgroup>${word('semesterAfter')} · ${word('creditsLeft')}</th></tr>`+fa.items.filter(x=>x.need>0).map(x=>row((x.name&&!fa.verified?x.name:creditModTitle(x.id)),left(x),left(fb.items.find(y=>y.id===x.id)),n=>n?String(n):'✓')).join(''):''}</tbody></table>
 ${only(lists[0],lists[1],'A')}${only(lists[1],lists[0],'B')}</section>`
}
// Courses to choose from. For a replacement those of the same module come first, then those whose time fits.
function semesterChoices(){
 const {part,replace}=semesterPicking,list=semesterPart(part).filter(x=>x.id!==replace),busy=semesterPart('busy'),marks=creditMarks(),data=myPlan()?.data
 const report=semesterForecast(list),s=+semesterNow().slice(-1),swaps=data?.rules?.incompat||{},have=new Set([...list.map(x=>x.id),...[...marks.values()].filter(c=>c[3]===2).map(c=>c[0])])
 // Times typed for a spare course or for the other version need not be typed again.
 const known=new Map(['a','b','spare'].flatMap(p=>semesterPart(p)).filter(x=>x.slots.length).map(x=>[x.id,x])),spare=new Map(semesterPart('spare').map(x=>[x.id,x]))
 const home=report?.courseMeta.get(replace)?.moduleId,rows=new Map(planRows().filter(r=>!r[5]&&r[4]&s).map(r=>[r[0],r]))
 if(part!=='spare')for(const x of spare.values())if(!rows.has(x.id))rows.set(x.id,[x.id,x.title,x.credits,'',3,0,''])
 return [...rows.values()].filter(r=>!have.has(r[0])&&r[0]!==replace).map(r=>{
  const x={id:r[0],title:r[1],credits:r[2],slots:known.get(r[0])?.slots||[]},clash=semesterClashes(x,list,busy)
  const twins=[...have].filter(id=>swaps[id]?.includes(x.id)||swaps[x.id]?.includes(id)||r[6]===id||rows.get(id)?.[6]===x.id)
  const same=!!home&&report.courseMeta.get(x.id)?.moduleId===home
  return {x,clash,twins,same,spare:spare.has(x.id),rank:(twins.length?1000:0)+(replace&&!same?100:0)+(clash?clash.length?50:-10:0)-(spare.has(x.id)?5:0)+(report?.courseMeta.get(x.id)?.groupIndex||0)/10}
 }).sort((a,b)=>a.rank-b.rank||a.x.title.localeCompare(b.x.title,lang))
}
function semesterPicks(){
 const find=normal(semesterFind.trim()),all=semesterChoices().filter(c=>!find||normal(c.x.id+' '+c.x.title).includes(find)),report=semesterForecast([])
 return all.length?`<div class=semesterPick>${all.slice(0,30).map(({x,clash,twins,same,spare})=>`<button type=button data-a="semesterPick:${esc(x.id)}"><strong>${esc(x.title)}</strong><small>${esc(semesterFacts(x,report))}</small><span class=semesterTags>${same?semesterTag('ok',word('semesterSame')):''}${spare?semesterTag('ok',word('semesterSpared')):''}${clash?clash.length?clash.map(y=>semesterTag('bad',word('semesterClashWith').replace('{x}',y.title))).join(''):semesterTag('ok',word('semesterFits')+' · '+semesterTimes(x)):semesterPicking.replace?semesterTag('wait',word('semesterNoTime')):''}${twins.length?semesterTag('bad',word('semesterTwin').replace('{x}',twins.join(', '))):''}</span></button>`).join('')}</div>${all.length>30?`<small>${word('semesterFindMore')}</small>`:''}`:`<p>${word(find?'creditsMissing':!credits?.plan?'semesterNoPlan':myPlan().data?'creditsEmpty':myPlan().failed?'creditsDown':'creditsLoading')}</p>`
}
function semesterPicker(part,replace=''){
 semesterPicking={part,replace};semesterFind=''
 const old=semesterPart(part).find(x=>x.id===replace)
 popup(old?word('semesterSwap'):word('creditsOwn'),`${old?`<p>${esc(old.title)}</p>`:''}<div class=boardSearch>${icon('search')}<input id=semesterFind type=search enterkeyhint=search autocomplete=off aria-label="${word('creditsFind')}" placeholder="${word('creditsFind')}"></div>${btn('semesterOwn',word('semesterOther'),'add','soft')}<div id=semesterRows aria-live=polite>${semesterPicks()}</div>`)
 $('semesterFind').oninput=e=>{semesterFind=e.target.value;$('semesterRows').innerHTML=semesterPicks()}
 $('dialogform').onsubmit=e=>e.preventDefault()
}
function semesterForm(part,x,replace=''){
 const busy=part==='busy',own=!busy&&(!x||!planRows().some(r=>r[0]===x.id)),report=semesterForecast([])
 const row=([day,at,n]=[1,null,80])=>`<div class=semesterSlot><label>${word('semesterDay')}<select name=day>${[1,2,3,4,5,6,7].map(d=>`<option value=${d} ${d===day?'selected':''}>${esc(semesterDay(d,'long'))}</option>`).join('')}</select></label><label>${word('semesterFrom')}<input type=time name=at required value="${at==null?'':clock(at)}"></label><label>${word('duration')}<input type=number name=n inputmode=numeric min=5 max=720 required value=${n}></label><button type=button class=tick title="${word('creditsRemove')}" aria-label="${word('creditsRemove')}">${icon('trash')}</button></div>`
 popup(busy?word('semesterBusy'):x?esc(x.title):word('semesterOther'),`${busy||own?`<label>${word(busy?'semesterBusyName':'creditsTitle')}<input name=title required maxlength=${busy?60:200} autocomplete=off value="${esc(x?.title)}"></label>`:`<p><small>${esc(semesterFacts(x,report))}</small></p>`}
 ${own?`<label>${word('examCode')}<input name=code maxlength=20 autocomplete=off autocapitalize=characters value="${esc(x&&semesterCode(x))}"></label><label>${word('credits')}<input name=count type=number inputmode=numeric required min=0 max=99 value="${x?.credits??3}"></label>`:''}
 <h3>${word('semesterTimesHead')} · ${word('semesterPrague')}</h3><div id=semesterSlots>${(x?.slots.length?x.slots:busy?[undefined]:[]).map(s=>row(s)).join('')}</div><button type=button id=semesterSlotAdd class=soft>${icon('add')}${word('semesterAddTime')}</button>
 ${busy?'':`<small class=semesterTip>${word('semesterTimesHint')} ${x&&semesterCode(x)?link(sisCourse(x.id),'SIS'):link(sisCatalog(),'SIS')}</small>`}<div id=semesterCheck role=status></div>`,async v=>{
  const slots=read(),title=busy||own?v.title.trim():x.title,code=own?v.code.trim().replace(/\s+/g,'').toUpperCase():''
  if(!slots||busy&&!slots.length||code&&!/^[\p{L}\p{N}_#-]{2,20}$/u.test(code)){$('error').textContent=word('semesterWrong');return}
  const id=code||(x&&(!own||x.id.startsWith('own-'))?x.id:'own-'+crypto.randomUUID().slice(0,8)),next={id,title,credits:busy?0:own?Math.round(Number(v.count)):x.credits,slots}
  const out=replace||x?.id,rest=semesterPart(part).filter(y=>y.id!==out)
  if(rest.some(y=>y.id===id)){$('error').textContent=word('semesterTwice');return}
  if(rest.length>=20){$('error').textContent=word('semesterFull');return}
  const failed=await semesterSave(part,list=>{const i=list.findIndex(y=>y.id===out);i<0?list.push(next):list[i]=next;return list})
  if(failed==='gone'||!form.isConnected||!modal.open)return
  if(failed){$('error').textContent=semesterProblem(failed);return}
  modal.close()
 })
 const form=$('dialogform'),box=$('semesterSlots')
 const read=()=>{
  const rows=[...box.children].map(r=>{const f=k=>r.querySelector('[name='+k+']').value,[h,m]=f('at').split(':').map(Number);return [+f('day'),f('at')?h*60+m:-1,Math.round(+f('n'))]})
  return rows.every(([,at,n])=>at>=0&&n>=5&&n<=720&&at+n<=1440)?rows.sort((a,b)=>a[0]-b[0]||a[1]-b[1]):null
 }
 // The answer is there while the time is being typed.
 const check=()=>{
  $('semesterSlotAdd').hidden=box.children.length>=8
  if(busy)return
  const slots=read(),target=part==='spare'?semesterTab==='b'?'b':'a':part,clash=slots&&semesterClashes({id:x?.id||'own-',title:'',credits:0,slots},semesterPart(target).filter(y=>y.id!==replace),semesterPart('busy'))
  $('semesterCheck').innerHTML=!box.children.length?semesterTag('wait',word('semesterNoTime')):!clash?'':clash.length?clash.map(y=>semesterTag('bad',word('semesterClashWith').replace('{x}',y.title))).join(''):semesterTag('ok',word('semesterFits'))
 }
 $('semesterSlotAdd').onclick=()=>{box.insertAdjacentHTML('beforeend',row());box.lastElementChild.querySelector('select').focus();check()}
 box.onclick=e=>{const drop=e.target.closest('.tick');if(drop){drop.parentElement.remove();$('semesterSlotAdd').hidden=false;$('semesterSlotAdd').focus();check()}}
 form.addEventListener('input',check);check()
}
async function semesterAction(op,id,cid){
 if(op==='semester'){if(semesterFailed)semesterAsked=semesterFailed=false;return visit('campus','semester')}
 if(op==='semesterReload'){semesterAsked=semesterFailed=false;planAgain();return paintSemester()}
 if(!semester)return
 if(op==='semesterTab')return glide('.segments',()=>{semesterTab=id;paintSemester()},'.segments~*')
 if(op==='semesterAdd')return id==='busy'?semesterForm('busy'):semesterPicker(id)
 if(op==='semesterSwap')return semesterPicker(id,cid)
 if(op==='semesterOwn')return semesterPicking&&semesterForm(semesterPicking.part,null,semesterPicking.replace)
 if(op==='semesterPick'){const found=semesterPicking&&semesterChoices().find(c=>c.x.id===id);return found&&semesterForm(semesterPicking.part,found.x,semesterPicking.replace)}
 const x=semesterPart(id).find(x=>x.id===cid)
 if(op==='semesterEdit')return x&&semesterForm(id,x)
 let failed
 if(op==='semesterCopy')failed=await semesterSave('b',()=>semesterPart('a'))
 else if(op==='semesterRemove'){
  if(!x||!await ask(x.title,word('creditsRemove')))return
  failed=await semesterSave(id,list=>list.filter(y=>y.id!==cid))
 }else if(op==='semesterForget'){
  if(!await ask(word('semesterDropAsk'),word('semesterDrop')))return
  failed=await semesterCall(()=>({op:'forget'}))
  if(!failed){semesterTab='a';paintSemester()}
 }
 if(failed&&failed!=='gone')toast(semesterProblem(failed))
}
// My courses: one page for a course in one semester, whichever way the student comes to it.
// Two courses are the same only if their codes are. A name without a code is joined to a code by the student.
let courseData=null,courseTurn=0,courseAsked=false,courseFailed=false,courseLine=Promise.resolve(),coursesTerm=''
const courseAt=()=>{
 const m=/^#course\/(20\d\d-[12])\/([^/]+)$/.exec(location.hash)
 try{const code=m&&codeOf(decodeURIComponent(m[2]));return code?{term:m[1],code}:null}catch{return null}
}
function coursesOn(){return location.hash==='#courses'||location.hash.startsWith('#course/')}
function forgetCourses(){courseTurn++;courseData=null;courseAsked=courseFailed=false;coursesTerm=''}
const codeOf=v=>{
 const code=String(v||'').normalize('NFC').replace(/\s/g,'').toUpperCase()
 return /^[\p{L}\p{N}_#-]{2,40}$/u.test(code)&&!code.startsWith('OWN-')?code:''
}
const plainName=v=>normal(v||'').replace(/[^\p{L}\p{N}]/gu,'')
const codeNamed=title=>courseData?.names.find(n=>plainName(n.title)===plainName(title))?.code||''
// People type anything as the course of a group or an exam. Only what looks like a code counts as one.
const typedCode=x=>{const code=codeOf(x.course);return /^\p{L}{0,6}\d/u.test(code)?code:codeNamed(x.title)}
// The semester a day of classes belongs to.
function courseTerm(day=pragueDay()){
 const [y,m,d]=day.split('-').map(Number)
 return m>9||m===9&&d>=15?y+'-1':m===1?y-1+'-1':y-1+'-2'
}
const termAfter=term=>{const [y,s]=term.split('-').map(Number);return s===1?y+'-2':y+1+'-1'}
// Exams go on after the classes end: in February for the winter, in September for the summer.
const termHas=(term,day)=>{const [y,s]=term.split('-').map(Number);return s===1?day>=y+'-09-15'&&day<y+1+'-03-01':day>=y+1+'-02-01'&&day<y+1+'-10-01'}
const courseRow=code=>planRows().find(r=>codeOf(r[0])===code)
// From the study plan there is no date, so the timetable decides, then the semester in which the course is taught.
function courseTermFor(code){
 const now=courseTerm(),next=termAfter(now),taught=new Set(lessonTimes().filter(l=>(codeOf(l.x.course)||codeNamed(l.x.title))===code).map(l=>courseTerm(l.day)))
 if(code&&taught.has(now))return now
 if(code&&taught.has(next))return next
 const bits=code&&courseRow(code)?.[4]||3
 return bits&now.slice(-1)?now:next
}
const courseTo=(title,code,term)=>(code||=codeNamed(title))?'course:'+term+':'+code:'courseAsk:'+term+':'+encodeURIComponent(title.toWellFormed?.()??title)
const courseWay=(title,code,term)=>btn(courseTo(title,code,term),word('coursesPage'),'saved','soft')
const livePartners=(term,code)=>(state.partners||[]).filter(p=>p.term===term&&p.code===code&&p.until>Date.now())
const courseLinksOf=(term,code)=>courseData?.links.find(x=>x.term===term&&x.code===code)
function courseCall(data){
 const turn=courseTurn
 return courseLine=courseLine.then(async()=>{
  try{
   if(turn!==courseTurn||locked)return 'gone'
   const res=await api('/courses',data?{method:'POST',headers:{'Content-Type':'application/json','X-Folio':'1'},body:JSON.stringify(data)}:{}),v=await res.json()
   if(turn!==courseTurn||locked)return 'gone'
   if(!res.ok||!Array.isArray(v.links))return v.error||'failed'
   courseData=v
  }catch{return turn===courseTurn?'failed':'gone'}
 })
}
async function loadCourses(){
 courseAsked=true
 const failed=await courseCall()
 if(failed==='gone')return
 courseFailed=!!failed;paintCourses()
}
const courseProblem=e=>e==='wait'?w(16):word({changed:'semesterChanged',invalid:'coursesLinkBad',full:'coursesFull'}[e]||'creditsLost')
function paintCourses(){if(coursesOn()&&tab==='campus'&&!locked&&state?.profile)steady(coursesPage)}
// Everything Folio knows about the courses of a semester: the timetable, running credits, plan A, exams, links and requests.
function coursesOf(term){
 const found=new Map(),loose=new Map(),now=courseTerm()
 const add=(title,code)=>{
  code||=codeNamed(title)
  if(!code){if(plainName(title))loose.set(plainName(title),title)}
  else if(title&&title!==code||!found.has(code))found.set(code,found.get(code)||title||'')
 }
 for(const l of lessonTimes())if(courseTerm(l.day)===term)add(l.x.title,codeOf(l.x.course))
 for(const [id,title,,mark] of creditMarks().values())if(mark===1){
  const code=codeOf(id),bits=courseRow(code)?.[4]||3
  if((bits&now.slice(-1)?now:termAfter(now))===term)add(title,code)
 }
 if(semester?.term===term)for(const x of semesterPart('a'))add(x.title,codeOf(x.id))
 for(const p of myExams)if(termHas(term,p.day)&&courseTerm(p.day)===term)add(p.title,typedCode(p))
 for(const x of [...courseData?.links||[],...(state.partners||[]).filter(p=>p.mine&&p.until>Date.now())])if(x.term===term)add('',x.code)
 return {list:[...found].map(([code,title])=>({code,title:title||courseTitle(term,code)})).sort((a,b)=>a.title.localeCompare(b.title,lang)),loose:[...loose.values()]}
}
function courseTitle(term,code){
 const same=x=>codeOf(x.course)===code
 return lessonTimes().find(l=>same(l.x)&&courseTerm(l.day)===term)?.x.title||courseRow(code)?.[1]||[...creditMarks().values()].find(c=>codeOf(c[0])===code)?.[1]||
  ['a','b','spare'].flatMap(semesterPart).find(x=>codeOf(x.id)===code)?.title||lessons?.lessons.find(same)?.title||myExams.find(p=>typedCode(p)===code)?.title||courseData?.names.find(n=>n.code===code)?.title||code
}
const courseClass=(term,code)=>lessonTimes().find(l=>l.end>Date.now()&&courseTerm(l.day)===term&&(codeOf(l.x.course)||codeNamed(l.x.title))===code)
const courseExams=(term,code)=>myExams.filter(p=>examEnd(p)>Date.now()&&termHas(term,p.day)&&typedCode(p)===code)
const classLine=l=>[l.at<=Date.now()?word('lessonNow'):lessonDayName(l.day)+', '+lessonHour(l.at),l.x.room].filter(Boolean).join(' · ')
const courseTabs=(term,to)=>{
 const now=courseTerm(),terms=[...new Set([now,termAfter(now),term])].sort()
 return `<div class="boardTabs segments" role=group aria-label="${word('semester')}">${terms.map(v=>`<button type=button data-a="${to(v)}" aria-pressed="${v===term}">${esc(semesterName(v))}</button>`).join('')}</div>`
}
// A course keeps its colour everywhere, so it is found without reading.
const shadeOf=code=>[...code].reduce((n,c)=>(n*31+c.codePointAt(0))%6,0)
const courseLetters=title=>{const words=title.match(/[\p{L}\p{N}]+/gu)||['?'],long=words.filter(x=>x.length>2);return (long.length>1?long[0][0]+long[1][0]:[...words[0]].slice(0,2).join('')).toLocaleUpperCase(lang)}
function coursesPage(){
 if(!courseData&&!courseAsked)loadCourses()
 if(!credits&&!creditsAsked)loadCredits()
 if(!semester&&!semesterAsked)loadSemester()
 const at=courseAt(),head=(back,title)=>`${btn(back,back==='campus'?msg(0):word('courses'),'arrow','back')}<div class=bookmarkHead><h2>${esc(title)}</h2></div>`
 if(!courseData){$('main').innerHTML=head('campus',word('courses'))+(courseFailed?`<div class=quietBoard><p>${word('coursesDown')}</p>${btn('courseReload',mz(9),'refresh','soft')}</div>`:catalogWait(word('coursesHint')));return}
 if(at)return coursePage(at,head)
 const term=coursesTerm||courseTerm(),{list,loose}=coursesOf(term)
 const row=x=>{
  const next=courseClass(term,x.code),exam=courseExams(term,x.code)[0],wanted=livePartners(term,x.code).filter(p=>!p.mine).length
  return `<button type=button class="menzaCard hubRow courseCard" data-a="course:${term}:${x.code}"><span class="courseMark shade${shadeOf(x.code)}" aria-hidden=true>${esc(courseLetters(x.title))}</span><span><strong>${esc(x.title)}</strong><small>${esc([x.title===x.code?'':x.code,next&&classLine(next)].filter(Boolean).join(' · '))}</small>${exam||wanted?`<span class=semesterTags>${exam?semesterTag('wait',word('exam')+' · '+lessonDayName(exam.day)):''}${wanted?semesterTag('open',word('partnerCount').replace('{n}',wanted)):''}</span>`:''}</span>${icon('arrow')}</button>`
 }
 $('main').innerHTML=`${head('campus',word('courses'))}<small class=bookmarkPrivate>${icon('account')}${savedLabel(0)}</small>
 ${courseTabs(term,v=>'coursesTerm:'+v)}
 ${list.length?`<div class="box hubList">${list.map(row).join('')}</div>`:''}
 ${loose.length?`<section class="box courseLoose"><h3>${word('coursesNoCode')}</h3><ul class=semesterList>${loose.map(title=>`<li><div><strong>${esc(title)}</strong></div>${btn(courseTo(title,'',term),word('coursesPick'),'','soft')}</li>`).join('')}</ul></section>`:''}
 ${list.length||loose.length?'':`<div class=quietBoard>${blank('study')}<p>${word('coursesNone')}</p><div class="row wrap courseStart">${btn('lessons',word('lessons'),'clock','primary')}${btn('credits',word('credits'),'cap','soft')}</div></div>`}`
}
const partnerLanguage=code=>{try{const name=new Intl.DisplayNames([lang],{type:'language'}).of(code);return name[0].toLocaleUpperCase(lang)+name.slice(1)}catch{return code.toUpperCase()}}
const partnerFormat=k=>word({online:'partnerOnline',live:'partnerLive'}[k]||'partnerAny')
function partnerCard(p){
 const ref=state.authors[p.who].ref
 return `<li class=partner><div>${p.mine?`<strong>${word('partnerMine')}</strong>`:author(p.who)}<p>${esc(p.topic)}</p><div class=semesterTags>${semesterTag('plain',partnerLanguage(p.language))}${semesterTag('plain',partnerFormat(p.format))}${semesterTag('plain',word('partnerUntil').replace('{x}',eventDate(p.until)))}</div>
 <div class="row wrap">${p.mine?btn('seek',ew(3),'pen','soft')+btn('unseek:'+p.id,word('partnerDrop'),'trash','danger'):(chatsOn&&ref?btn('im:to:'+ref,im(1),'bubble','primary'):'')+reportButton('partner',p,p.id,'','',false)}</div></div></li>`
}
function coursePage({term,code},head){
 const title=courseTitle(term,code),row=courseRow(code),mark=[...creditMarks().values()].find(c=>codeOf(c[0])===code),next=courseClass(term,code),exams=courseExams(term,code)
 const n=row?.[2]??mark?.[2],people=livePartners(term,code).sort((a,b)=>b.mine-a.mine||b.at-a.at),links=courseLinksOf(term,code)?.list||[]
 const groups=state.activities.filter(x=>!x.groupId&&typedCode(x)===code&&(x.kind==='group'||!examPassed(x)&&termHas(term,pragueDays.format(x.start)))).sort((a,b)=>(a.start||0)-(b.start||0))
 const joined=groups.find(x=>x.kind==='group'&&x.joined)
 // The same name without a code may be this course or another one. Only the student can tell.
 const bare=x=>!typedCode(x)&&plainName(x.title)===plainName(title),alike=title!==code&&!codeNamed(title)&&(state.activities.some(x=>!x.groupId&&x.fac===state.profile.home&&bare(x))||myExams.some(bare))
 const tied=courseData.names.filter(x=>x.code===code),line=(k,html)=>`<div class=courseLine>${icon(k)}<span>${html}</span></div>`
 $('main').innerHTML=`${head('courses',title)}<small class=bookmarkPrivate>${esc([title===code?'':code,Number.isInteger(n)&&creditUnit(n),mark&&word(mark[3]===2?'creditsDone':'creditsNow')].filter(Boolean).join(' · '))}</small>
 ${courseTabs(term,v=>'course:'+v+':'+code)}
 <section class="box courseBox">${line('clock',next?`<b>${esc(classLine(next))}</b>${next.x.teacher?`<small>${esc(next.x.teacher)}</small>`:''}`:word(lessons?.lessons.length?'coursesNoClass':'coursesNoTimetable'))}
 ${exams.map(p=>line('exam',`<b>${esc(examLabel(p))}</b>${p.verified?'':`<small>${word('examMaybe')}</small>`}`)).join('')}
 <div class="row wrap">${btn('lessons',word('lessons'),'clock','soft')}${exams.length?btn('exams',word('examPlanner'),'exam','soft'):btn('courseExam',word('examTake'),'exam','soft')}</div></section>
 <section class="box courseBox"><div class=semesterHead><h3>${word('tasks')}</h3>${btn('taskAdd:'+code,word('taskAdd'),'add','soft')}</div>${courseTasks(term,code)}</section>
 <section class="box courseBox"><div class=semesterHead><h3>${word('coursesLinks')}</h3>${btn('courseLink',word('coursesAddLink'),'add','soft')}</div><small>${word('coursesLinksHint')}</small>
 ${links.length?`<ul class=semesterList>${links.map((x,i)=>`<li><div>${link(x.url,x.name)}${x.name===new URL(x.url).hostname?'':`<small>${esc(new URL(x.url).hostname)}</small>`}</div>${btn('courseLinkDrop:'+i,'','trash','tick',word('creditsRemove')+': '+x.name)}</li>`).join('')}</ul>`:''}
 <div class="calendarLinks courseFind">${link('https://dl1.cuni.cz/course/search.php?'+new URLSearchParams({search:code}),word('coursesMoodle'))}${link(sisCourse(code),word('coursesInSis'))}</div></section>
 <section class="box courseBox"><div class=semesterHead><h3>${word('partners')}</h3>${people.some(p=>p.mine)?'':btn('seek',word('partner'),'add','primary')}</div>
 ${people.length?`<ul class=semesterList>${people.map(partnerCard).join('')}</ul>`:`<p>${word('partnersNone')}</p>`}</section>
 <section class="box courseBox"><div class=semesterHead><h3>${word('coursesGroups')}</h3>${btn('courseGroup',msg(21),'add','soft')}</div>
 ${groups.length?`<div class=sessionList>${groups.map(v=>btn('event:'+v.id,[v.start&&boardDate(v),kindName(v.kind),v.kind==='exam'?'':v.title,v.semester,msg(29)+': '+v.count].filter(Boolean).join(' · '),v.kind==='exam'?'exam':'group','soft')).join('')}</div>`:`<p>${word('coursesGroupsNone')}</p>`}
 ${shares()&&(joined||!people.some(p=>!p.mine))?`<div class=row>${btn('courseInvite',word('coursesInvite'),'send','soft')}</div>`:''}</section>
 ${alike?`<section class="box courseBox"><p>${esc(word('coursesAlike').replace('{x}',title))}</p><div class=row>${btn('courseSame',word('coursesSame'),'check','soft')}</div></section>`:''}
 ${tied.length?`<section class="box courseBox"><ul class=semesterList>${tied.map((x,i)=>`<li><div><small>${esc(word('coursesTied').replace('{x}',x.title))}</small></div>${btn('courseUntie:'+i,word('coursesUntie'),'','soft',word('coursesUntie')+': '+x.title)}</li>`).join('')}</ul></section>`:''}
 ${courseData.links.length||courseData.names.length?`<div class="row semesterFoot">${btn('courseForget',word('coursesDrop'),'trash','danger')}</div>`:''}`
}
function askCourse(title,term){
 const known=new Map()
 for(const [code,name] of [...planRows().map(r=>[r[0],r[1]]),...[...creditMarks().values()],...(lessons?.lessons||[]).map(x=>[x.course,x.title]),...['a','b','spare'].flatMap(semesterPart).map(x=>[x.id,x.title])])if(codeOf(code))known.set(codeOf(code),name)
 popup(word('coursesPick'),`<p>${esc(word('coursesPickHint').replace('{x}',title))}</p><label>${word('coursesCode')}<input name=code required maxlength=60 list=knownCourses autocomplete=off autocapitalize=characters></label>
 <datalist id=knownCourses>${[...known].map(([code,name])=>`<option value="${esc(code)}">${esc(name)}</option>`).join('')}</datalist>`,async v=>{
  const code=codeOf(v.code),form=$('dialogform')
  if(!code||!/\d/.test(code)){$('error').textContent=word('coursesBadCode');return}
  const failed=await courseCall({op:'name',title,code})
  if(failed==='gone'||!form.isConnected)return
  if(failed){$('error').textContent=courseProblem(failed);return}
  modal.close();visit('campus','course/'+term+'/'+encodeURIComponent(code))
 })
}
function addCourseLink({term,code}){
 popup(word('coursesAddLink'),`<small class=planHint>${word('coursesLinksHint')}</small><label>${word('coursesUrl')}<input name=url type=url required maxlength=600 placeholder="https://" autocomplete=off autocapitalize=none></label><label>${word('coursesLinkName')}<input name=name maxlength=80 placeholder="Moodle"></label>`,async v=>{
  const form=$('dialogform'),old=courseLinksOf(term,code)
  if(!/^https:\/\/\S+$/i.test(v.url.trim())){$('error').textContent=word('coursesLinkBad');return}
  if(old?.list.length>=20){$('error').textContent=word('coursesFull');return}
  const failed=await courseCall({op:'links',term,code,rev:old?.rev||'',list:[...old?.list||[],{name:v.name,url:v.url.trim()}]})
  if(failed==='changed')await courseCall()
  if(failed==='gone'||!form.isConnected)return
  if(failed){$('error').textContent=courseProblem(failed);return}
  modal.close();paintCourses()
 })
}
function seekPartner({term,code}){
 const old=livePartners(term,code).find(p=>p.mine),option=(v,label,on)=>`<option value="${v}"${on?' selected':''}>${esc(label)}</option>`
 const days=new Intl.NumberFormat(lang,{style:'unit',unit:'day',unitDisplay:'long'}),own=['cs','en','ru','uk','sk','de','es','fr','pl','zh']
 popup(word('partner'),`<p class=planHint>${word('partnerPublic')}</p><small>${esc([courseTitle(term,code),code,semesterName(term)].join(' · '))}</small>
 <label>${word('partnerTopic')}<textarea name=topic required maxlength=160 rows=2>${esc(old?.topic)}</textarea></label>
 <label>${word('partnerLanguage')}<select name=language>${own.map(k=>option(k,partnerLanguage(k),k===(old?.language||lang))).join('')}</select></label>
 <label>${word('partnerFormat')}<select name=format>${['any','live','online'].map(k=>option(k,partnerFormat(k),k===old?.format)).join('')}</select></label>
 <label>${word('partnerDays')}<select name=days>${[3,7,14,30].map(n=>option(n,days.format(n),n===14)).join('')}</select></label>`,v=>({op:'seek',term,code,topic:v.topic,language:v.language,format:v.format,days:Number(v.days)}))
 $('dialogform').querySelector('.primary').textContent=word('partnerPublish')
}
async function courseAction(op,id,cid){
 if(op==='courses'){if(modal.open)modal.close();if(courseFailed)courseAsked=courseFailed=false;return visit('campus','courses')}
 if(op==='course'){if(modal.open)modal.close();return visit('campus','course/'+id+'/'+encodeURIComponent(cid))}
 if(op==='coursesTerm')return glide('.segments',()=>{coursesTerm=id;paintCourses()},'.segments~*')
 if(op==='courseReload'){courseAsked=courseFailed=false;return paintCourses()}
 if(op==='courseAsk'){
  // The name may have been joined to a code before, on another page.
  if(!courseData){const failed=await courseCall();if(failed)return failed!=='gone'&&toast(word('coursesDown'))}
  const title=decodeURIComponent(cid),code=codeNamed(title)
  if(modal.open)modal.close()
  return code?visit('campus','course/'+id+'/'+encodeURIComponent(code)):askCourse(title,id)
 }
 const at=courseAt()
 if(!at||!courseData)return
 const {term,code}=at,title=courseTitle(term,code),sample={title:title.slice(0,90),course:code,semester:semesterName(term)}
 if(op==='courseExam')return planExam(null,sample)
 if(op==='courseGroup')return plan('group',null,null,'',sample)
 if(op==='courseInvite'){
  const group=state.activities.find(x=>x.kind==='group'&&x.joined&&typedCode(x)===code)
  return group?shareEvent(group):plan('group',null,null,'',sample)
 }
 if(op==='courseLink')return addCourseLink(at)
 if(op==='seek')return seekPartner(at)
 if(op==='unseek'){if(await ask(word('partnerDropAsk'),word('partnerDrop')))await refresh({op,id});return}
 let data
 if(op==='courseSame')data={op:'name',title,code}
 else if(op==='courseUntie'){const tied=courseData.names.filter(x=>x.code===code)[id];data=tied&&{op:'name',title:tied.title,code:''}}
 else if(op==='courseLinkDrop'){const old=courseLinksOf(term,code);data=old?.list[id]&&{op:'links',term,code,rev:old.rev,list:old.list.filter((_,i)=>i!==+id)}}
 else if(op==='courseForget'&&await ask(word('coursesDropAsk'),word('coursesDrop')))data={op:'forget'}
 if(!data)return
 const failed=await courseCall(data)
 if(failed==='gone')return
 if(failed==='changed')await courseCall()
 paintCourses()
 if(failed)toast(courseProblem(failed))
}
// My week: classes, own exams, meetings and tasks of seven days on one page. Only the tasks are kept here,
// the rest is read from where it belongs, so nothing in the timetable or in a group can change.
let tasks=[],tasksTurn=0,tasksAsked=false,tasksReady=false,tasksFailed=false,tasksLine=Promise.resolve(),weekStep=0,weekSlots=[]
function weekOn(){return location.hash==='#week'}
function forgetTasks(){tasksTurn++;tasks=[];tasksAsked=tasksReady=tasksFailed=false;weekStep=0;weekSlots=[]}
function tasksCall(data){
 const turn=tasksTurn
 return tasksLine=tasksLine.then(async()=>{
  try{
   if(turn!==tasksTurn||locked)return 'gone'
   const res=await api('/tasks',data?{method:'POST',headers:{'Content-Type':'application/json','X-Folio':'1'},body:JSON.stringify(data)}:{}),v=await res.json()
   if(turn!==tasksTurn||locked)return 'gone'
   if(!res.ok||!Array.isArray(v.tasks))return v.error||'failed'
   tasks=v.tasks;tasksReady=true;tasksFailed=false;scheduleBoundary();syncSoon()
  }catch{return turn===tasksTurn?'failed':'gone'}
 })
}
async function loadTasks(){
 tasksAsked=true
 const failed=await tasksCall()
 if(failed==='gone')return
 tasksFailed=!!failed;paintWeek()
}
const taskProblem=e=>e==='wait'?w(16):word({changed:'semesterChanged',invalid:'taskWrong',full:'taskFull'}[e]||'creditsLost')
function paintWeek(){if(tab==='campus'&&!locked&&state?.profile&&(weekOn()||coursesOn()||location.hash==='#campus'&&!document.activeElement?.matches('input')))steady(board)}
async function saveTask(data){
 const failed=await tasksCall(data)
 if(failed==='changed')await tasksCall()
 if(failed!=='gone')paintWeek()
 return failed
}
const taskNext=()=>{const x=tasks.filter(x=>!x.done&&x.until>Date.now()).sort((a,b)=>a.until-b.until)[0];return x&&lessonDayName(x.day)+' · '+x.title}
const pragueMinute=at=>{const [h,m]=lessonHour(at).split(':').map(Number);return h*60+m}
const taskSource=k=>({moodle:'Moodle',teams:'Teams',sis:'SIS'})[k]||(k==='email'?word('taskEmail'):k==='other'?word('taskOther'):'')
const taskDue=x=>word('taskDue').replace('{x}',[lessonDayName(x.day),x.time].filter(Boolean).join(', '))
// Everything with a beginning and an end, in Prague days and minutes.
function weekBusy(){
 const out=[],add=(at,n,x)=>{const from=pragueMinute(at);out.push({...x,at,end:at+n*60000,day:pragueDays.format(at),from,to:from+n})}
 for(const l of lessonTimes())add(l.at,(l.end-l.at)/60000,{kind:'class',x:l.x,title:l.x.title})
 for(const p of myExams){
  if(p.at)add(p.at,p.duration,{kind:'exam',x:p,title:p.title})
  if(p.prepAt)add(p.prepAt,60,{kind:'prep',x:p,title:p.title})
 }
 for(const x of state.activities)if(x.joined&&x.start&&x.kind!=='exam')add(x.start,x.duration||60,{kind:'meeting',x,title:x.title})
 for(const x of tasks)if(x.workAt&&!x.done)add(x.workAt,x.minutes,{kind:'work',x,title:x.title})
 return out.sort((a,b)=>a.at-b.at||a.end-b.end)
}
const weekClashes=(s,busy)=>[...new Set(busy.filter(b=>b!==s&&b.x!==s.x&&b.at<s.end&&s.at<b.end).map(b=>b.title))]
// Free time before a deadline: one offer a day, in the evening if there is room, otherwise earlier.
function freeSlots(need,until,skip){
 const now=Date.now(),today=pragueDay(),last=pragueDays.format(until),busy=weekBusy().filter(b=>!skip(b)),found=[]
 for(let i=0;i<14&&found.length<6;i++){
  const day=dayAfter(today,i)
  if(day>last)break
  const taken=busy.filter(b=>b.day===day),floor=day===today?Math.ceil((pragueMinute(now)+10)/30)*30:0,roof=day===last?pragueMinute(until):1440
  const fit=(from,to)=>{
   let at=Math.max(from,floor)
   for(const b of taken){if(b.to<=at)continue;if(b.from>=at+need)break;at=Math.ceil(b.to/15)*15}
   return at+need<=Math.min(to,roof)?at:null
  }
  const at=fit(1020,1320)??fit(540,1320)
  if(at!==null)found.push({day,at,start:day+'T'+clock(at)})
 }
 return found
}
function taskTags(x,late){
 return `<div class=semesterTags>${semesterTag(late?'bad':'wait',taskDue(x))}${x.course?semesterTag('plain',x.course):''}${x.source?semesterTag('plain',taskSource(x.source)):''}</div>`
}
const taskTick=x=>`<button type=button class="tick m2 taskTick" data-a="taskDone:${x.id}" aria-pressed="${x.done}" title="${esc(word('taskDone'))}" aria-label="${esc(word('taskDone')+': '+x.title)}">${icon('check')}</button>`
function taskRow(x){
 const late=!x.done&&x.until<=Date.now()
 return `<li class="weekRow task${x.done?' done':''}">${taskTick(x)}<div><strong>${esc(x.title)}</strong>${taskTags(x,late)}${x.done?'':`<div class="row wrap">${late?'':btn('weekWhen:task:'+x.id,x.work?word('weekMove'):word('weekWhen'),'clock','soft',(x.work?word('weekMove'):word('weekWhen'))+': '+x.title)}${btn('taskEdit:'+x.id,'','pen','soft only',ew(3)+': '+x.title)}</div>`}</div></li>`
}
function courseTasks(term,code){
 const list=tasks.filter(x=>x.course===code&&termHas(term,x.day)).sort((a,b)=>a.done-b.done||a.until-b.until)
 return list.length?`<ul class=weekList>${list.map(taskRow).join('')}</ul>`:`<p>${word(tasksReady?'tasksNone':tasksFailed?'tasksDown':'creditsLoading')}</p>`
}
function weekPage(){
 if(!tasksAsked)loadTasks()
 if(!courseData&&!courseAsked)loadCourses()
 const today=pragueDay(),first=dayAfter(today,weekStep*7),days=Array.from({length:7},(_,i)=>dayAfter(first,i)),busy=weekBusy(),now=Date.now()
 const date=d=>new Date(d+'T12:00Z').toLocaleDateString(lang,{day:'numeric',month:'short',timeZone:'UTC'}),arrow=(to,cls,label)=>`<button type=button class="only ${cls}" data-a="weekGo:${to}" title="${word(label)}" aria-label="${word(label)}">${icon('arrow')}</button>`
 const late=weekStep===0?tasks.filter(x=>!x.done&&x.until<=now&&x.day<today).sort((a,b)=>a.until-b.until):[]
 const row=s=>{
  const {kind,x}=s,clash=kind==='class'?[]:weekClashes(s,busy),label={class:x.kind==='p'?word('lecture'):x.kind==='x'?word('seminar'):'',exam:word('exam'),prep:word('weekPrep'),meeting:x.kind&&kindName(x.kind)||'',work:word('weekWork')}[kind]
  const to={class:()=>courseTo(x.title,codeOf(x.course),courseTerm(s.day)),exam:()=>'exams',prep:()=>'weekWhen:exam:'+x.id,meeting:()=>'event:'+x.id,work:()=>'weekWhen:task:'+x.id}[kind]()
  return `<li class="weekRow ${kind}${s.end<=now?' past':''}"><span class=when><b>${lessonHour(s.at)}</b><small>${lessonHour(s.end)}</small></span><div><button type=button class=courseName data-a="${to}"><strong>${esc(s.title)}</strong></button><small>${esc([s.at<=now&&s.end>now?word('lessonNow'):'',label,kind==='class'?x.room:kind==='exam'||kind==='meeting'?x.place:kind==='work'?taskDue(x):''].filter(Boolean).join(' · '))}</small>${clash.length?`<div class=semesterTags>${semesterTag('bad',word('semesterClashWith').replace('{x}',clash.join(', ')))}</div>`:''}</div></li>`
 }
 // An exam without a known hour belongs to the whole day.
 const whole=p=>`<li class="weekRow exam"><span class=when>${icon('exam')}</span><div><button type=button class=courseName data-a=exams><strong>${esc(p.title)}</strong></button><small>${esc([word('exam'),word('examUnknown')].join(' · '))}</small></div></li>`
 const shown=day=>day===today||day===dayAfter(today,1)?lessonDayName(day)+' · '+date(day):new Date(day+'T12:00Z').toLocaleDateString(lang,{weekday:'long',day:'numeric',month:'short',timeZone:'UTC'})
 // Seven days at a glance: a dot for every kind of thing that waits there.
 const cell=day=>{
  const kinds=[...new Set([...busy.filter(s=>s.day===day).map(s=>s.kind==='prep'?'work':s.kind),...myExams.some(p=>!p.at&&p.day===day)?['exam']:[],...tasks.some(x=>x.day===day&&!x.done)?['due']:[]])]
  return `<button type=button data-a="weekDay:${day}" class="${day===today?'today':day<today?'past':''}"${day===today?' aria-current=date':''} aria-label="${esc(shown(day))}"><small>${esc(new Date(day+'T12:00Z').toLocaleDateString(lang,{weekday:'short',timeZone:'UTC'}))}</small><b>${Number(day.slice(8))}</b><span class=dots7>${kinds.map(k=>`<span class=${k}></span>`).join('')}</span></button>`
 }
 const body=days.map(day=>{
  const open=busy.filter(s=>s.day===day).map(row),exams=myExams.filter(p=>!p.at&&p.day===day).map(whole),due=tasks.filter(x=>x.day===day).sort((a,b)=>a.done-b.done||a.until-b.until).map(taskRow),all=[...exams,...open,...due]
  const noPrep=myExams.filter(p=>p.day===day&&!p.prepAt&&examOrder(p)>now)
  return `<section class="${all.length||noPrep.length?'box ':'free '}weekBox${day===today?' today':''}" id="day-${day}"><h3>${esc(shown(day))}</h3>
  ${all.length?`<ul class=weekList>${all.join('')}</ul>`:`<small>${word('weekFree')}</small>`}
  ${noPrep.map(p=>btn('weekWhen:exam:'+p.id,word('weekPrepWhen').replace('{x}',p.title),'clock','soft')).join('')}</section>`
 }).join('')
 $('main').innerHTML=`${btn('campus',msg(0),'arrow','back')}<div class=bookmarkHead><h2>${word('week')}</h2>${btn('taskAdd','','add','primary only',word('taskAdd'))}</div><small class=bookmarkPrivate>${icon('account')}${savedLabel(0)}</small>
 <section class="box weekStrip"><div class=weekLine>${arrow(weekStep-1,'back','weekEarlier')}<b>${date(days[0])} – ${date(days[6])}</b>${arrow(weekStep+1,'','weekLater')}</div><div class=weekCells>${days.map(cell).join('')}</div></section>${weekStep?`<div class="row weekBack">${btn('weekGo:0',im(34),'campus','soft')}</div>`:''}
 ${changesNews()?`<div class="row weekNews">${btn('changes',changesNews(),'bell','soft')}</div>`:''}
 ${tasksFailed?`<div class="creditFlag track"><span>${word('tasksDown')}</span>${btn('weekReload',mz(9),'refresh','soft')}</div>`:''}
 ${late.length?`<section class="box weekBox"><h3>${word('weekLate')}</h3><ul class=weekList>${late.map(taskRow).join('')}</ul></section>`:''}
 ${body}
 ${tasks.some(x=>!x.done)?'':`<div class="row weekAdd">${btn('taskAdd',word('taskAdd'),'add','soft')}</div>`}
 ${lessons&&!lessons.lessons.length?`<div class="box weekBox"><small>${word('lessonsHint')}</small>${btn('lessons',word('lessonsAdd'),'clock','soft')}</div>`:''}
 ${tasks.length?`<div class="row semesterFoot">${btn('taskForget',word('taskForget'),'trash','danger')}</div>`:''}`
}
// When to do it: free time found in the week, or a time of one's own.
function askWhen(kind,x){
 const exam=kind==='exam',until=exam?examOrder(x):x.until,need=exam?60:x.minutes,current=exam?x.prep:x.work
 weekSlots=freeSlots(need,until,b=>b.x===x&&['work','prep'].includes(b.kind))
 popup(word(exam?'weekPrep':'weekWork'),`<p><b>${esc(x.title)}</b><br><small>${esc(exam?examLabel(x):taskDue(x))} · ${minutes(need)}</small></p>
 ${weekSlots.length?`<small>${word('weekSlots')}</small><div class=weekSlots>${weekSlots.map((s,i)=>btn('weekSlot:'+i,lessonDayName(s.day)+' · '+clock(s.at)+'–'+clock(s.at+need),'clock','soft')).join('')}</div>`:`<p>${word('weekNoSlots')}</p>`}
 <label>${word('weekOwn')}<input type=datetime-local name=at required value="${esc(current)}"></label>${current?btn('weekUnset',word('weekUnset'),'trash','danger'):''}`,v=>setWhen(kind,x,v.at))
 $('dialogform').when=v=>setWhen(kind,x,v)
}
async function setWhen(kind,x,at){
 const form=$('dialogform'),exam=kind==='exam'
 const failed=exam?await examsCall({...x,op:'save',prep:at}):await saveTask({...x,op:'save',work:at})
 if(failed==='gone'||!form.isConnected)return
 if(failed){$('error').textContent=failed==='invalid'?word('weekWrong'):exam?examProblem(failed):taskProblem(failed);return}
 modal.close();paintWeek()
}
function taskForm(x,course=''){
 const now=courseTerm(),known=new Map([now,termAfter(now)].flatMap(t=>coursesOf(t).list.map(c=>[c.code,c.title]))),code=x?.course||course
 popup(x?ew(3):word('taskAdd'),`<label>${word('taskTitle')}<input name=title required maxlength=120 value="${esc(x?.title)}"></label>
 <div class=taskTwo><label>${word('taskDay')}<input type=date name=day required value="${x?.day||''}"></label><label>${word('taskTime')}<input type=time name=time value="${x?.time||''}"></label></div>
 <label>${word('examCode')}<input name=course maxlength=60 list=taskCourses autocomplete=off autocapitalize=characters value="${esc(code)}"></label><datalist id=taskCourses>${[...known].map(([k,t])=>`<option value="${esc(k)}">${esc(t)}</option>`).join('')}</datalist>
 <label>${word('taskMinutes')}<input type=number name=minutes required min=5 max=720 value="${x?.minutes||60}"></label>
 <label>${word('taskSource')}<select name=source>${['','moodle','teams','email','sis','other'].map(k=>`<option value="${k}"${k===(x?.source||'')?' selected':''}>${esc(taskSource(k)||word('taskNoSource'))}</option>`).join('')}</select></label>
 ${x?btn('taskRemove:'+x.id,word('creditsRemove'),'trash','danger'):`<small>${word('taskLater')}</small>`}`,async v=>{
  const form=$('dialogform'),typed=v.course.trim(),byName=[...known].find(([,t])=>plainName(t)===plainName(typed))?.[0],course=typed?byName||codeOf(typed):''
  if(typed&&!course){$('error').textContent=word('coursesBadCode');return}
  const before=new Set(tasks.map(t=>t.id)),failed=await saveTask({...x,op:'save',title:v.title,day:v.day,time:v.time,course,minutes:Number(v.minutes),source:v.source,work:x?.work&&x.work<v.day+'T'+(v.time||'23:59')?x.work:''})
  if(failed==='gone'||!form.isConnected)return
  if(failed){$('error').textContent=taskProblem(failed);return}
  modal.close()
  const made=!x&&tasks.find(t=>!before.has(t.id))
  if(made&&made.until>Date.now())askWhen('task',made)
 })
}
async function weekAction(op,id,cid){
 if(op==='week'){if(modal.open)modal.close();weekStep=0;visit('campus','week');loadTasks();return loadExams()}
 if(op==='weekGo'){weekStep=Math.max(-52,Math.min(104,+id||0));steady(weekPage);return}
 if(op==='weekDay'){
  const box=$('day-'+id)
  box?.scrollIntoView?.({block:'start',behavior:reduce.matches?'instant':'smooth'})
  if(!reduce.matches)box?.animate?.([{transform:'none'},{transform:'scale(1.02)',offset:.4},{transform:'none'}],{duration:420,delay:160,easing:'ease-out'})
  return
 }
 if(op==='weekReload')return loadTasks()
 if(op==='weekWhen'){const x=(id==='exam'?myExams:tasks).find(x=>x.id===cid);return x&&askWhen(id,x)}
 if(op==='weekSlot')return weekSlots[id]&&$('dialogform').when?.(weekSlots[id].start)
 if(op==='weekUnset')return $('dialogform').when?.('')
 if(op==='taskAdd')return taskForm(null,id||'')
 const x=tasks.find(x=>x.id===id)
 if(op==='taskEdit')return x&&taskForm(x)
 let data
 if(op==='taskDone')data=x&&{...x,op:'save',done:!x.done}
 else if(op==='taskRemove')data=x&&{op:'remove',id,rev:x.rev}
 else if(op==='taskForget'&&await ask(word('taskForgetAsk'),word('taskForget')))data={op:'forget'}
 if(!data)return
 const failed=await saveTask(data)
 if(failed)return failed!=='gone'&&toast(taskProblem(failed))
 if(data.op!=='remove')return
 if(modal.open)modal.close()
 toast(word('undoTask'),async()=>{
  const failed=await saveTask({...x,op:'save',id:undefined,rev:undefined})
  if(failed&&failed!=='gone')toast(taskProblem(failed))
 })
}
// What has changed: the timetable after a new export from SIS, and meetings after the host saved them.
let journal=null,journalTurn=0,journalAsked=false,journalLine=Promise.resolve(),changesSeen=null
function changesOn(){return location.hash==='#changes'}
function forgetJournal(){journalTurn++;journal=null;journalAsked=false;changesSeen=null;toldList='';clearTimeout(syncTimer)}
function journalCall(data){
 const turn=journalTurn
 return journalLine=journalLine.then(async()=>{
  try{
   if(turn!==journalTurn||locked)return 'gone'
   const res=await api('/alerts',data?{method:'POST',headers:{'Content-Type':'application/json','X-Folio':'1'},body:JSON.stringify(data)}:{}),v=await res.json()
   if(turn!==journalTurn||locked)return 'gone'
   if(!res.ok||!Array.isArray(v.log))return v.error||'failed'
   journal=v
   if(data?.op!=='phone')syncSoon()
  }catch{return turn===journalTurn?'failed':'gone'}
 })
}
async function loadJournal(){
 journalAsked=true
 if(await journalCall())return
 if($('lessonsBody')&&lessons?.lessons.length)steady(paintLessons)
 paintChanges()
}
function paintChanges(){if(tab==='campus'&&!locked&&state?.profile&&!document.activeElement?.matches('input[type=time],#findActivity')&&(changesOn()||weekOn()||location.hash==='#campus'))steady(board)}
const changeList=()=>[...(journal?.log||[]).map(x=>({...x,sis:true})),...(state.moves||[]).map(x=>({...x,type:x.gone?'gone':'meet'}))].sort((a,b)=>b.at-a.at)
// Until the journal has come, nobody knows what was read already.
const changesFresh=()=>journal?changeList().filter(x=>x.at>journal.seen):[]
const changesNews=()=>{const n=changesFresh().length;return n?word('changesNew').replace('{n}',n):''}
function changeRow(x,since){
 const day=at=>new Date(at).toLocaleDateString(lang,{day:'numeric',month:'short',timeZone:'Europe/Prague'}),weekday=at=>new Date(at).toLocaleDateString(lang,{weekday:'short',timeZone:'Europe/Prague'})
 const spot=t=>t&&[x.n>1?weekday(t[0]):weekday(t[0])+', '+day(t[0]),lessonHour(t[0])+'–'+lessonHour(t[0]+t[1]*60000),t[2]].filter(Boolean).join(' · ')
 const date=at=>at?weekday(at)+', '+day(at)+' · '+lessonHour(at):''
 let old,now,label,open
 if(x.sis){
  old=spot(x.was);now=spot(x.is);open=courseTo(x.title,codeOf(x.code),courseTerm(pragueDays.format((x.is||x.was)[0])))
  label=word(x.type==='moved'?x.was[0]===x.is[0]&&x.was[1]===x.is[1]?'changeRoom':'changeTime':x.type==='added'?'changeAdded':x.type==='dropped'?'changeDropped':x.type==='off'?'changeOff':'changeExtra')
 }else{
  const same=x.start[0]===x.start[1],place=x.place[0]===x.place[1]
  old=[!same||x.gone?date(x.start[0]):'',!place||x.gone?x.place[0]:''].filter(Boolean).join(' · ')
  now=x.gone?'':[same?'':date(x.start[1]),place?'':x.place[1]].filter(Boolean).join(' · ')
  label=word(x.gone?'changeGone':'eventChange');open=!x.gone&&state.activities.some(v=>v.id===x.id)?'event:'+x.id:''
 }
 const kind=x.sis?x.kind==='p'?word('lecture'):x.kind==='x'?word('seminar'):'':''
 const title=`<strong>${esc(x.title)}</strong>`,stamp=new Date(x.at).toLocaleString(lang,{dateStyle:'medium',timeStyle:'short'})
 return `<li class="weekRow changeRow${x.at>since?' fresh':''}"><span class=changeMark>${icon(x.sis?'clock':'event')}</span><div>${open?`<button type=button class=courseName data-a="${esc(open)}">${title}</button>`:title}
 <small>${esc([label,kind].filter(Boolean).join(' · '))}</small>
 <p>${old?`<s><span class=sr>${word('changeWas')}: </span>${esc(old)}</s>`:''}${now?`<b><span class=sr>${word('changeIs')}: </span>${esc(now)}</b>`:''}</p>
 <small>${esc([x.n>1?word('changeWeekly').replace('{d}',day((x.is||x.was)[0])).replace('{n}',x.n):'',(x.sis?'SIS':'Folio')+', '+stamp].filter(Boolean).join(' · '))}</small></div></li>`
}
function remindBox(){
 const way=bellWay()
 if(!way)return ''
 if(way!=='app'&&way!=='web')return `<section class="box remindBox">${remindNo(way)}</section>`
 const {from,to}=remindSet(),row=(kind,name,sign)=>`<label class="prefRow"><span class=prefIcon>${icon(sign)}</span><span class=prefText>${word(name)}<small>${word(name+'Hint')}</small></span><input type=checkbox role=switch class=switch data-remind=${kind} ${remindOn(kind)?'checked':''}></label>`
 return `<section class="box remindBox"><h3>${word('remindTitle')}</h3>${row('lessons','remindLessons','clock')}${row('exams','remindExams','exam')}${row('tasks','remindTasks','check')}${row('meetings','remindMeetings','event')}
 <div class=quietHours><b>${word('quietTitle')}</b><div class=taskTwo><label>${word('quietFrom')}<input type=time id=quietFrom value="${clock(from)}"></label><label>${word('quietTo')}<input type=time id=quietTo value="${clock(to)}"></label></div><small>${word('quietHint')}</small></div>${way==='app'?`<small>${word('remindApp')}</small>`:''}</section>`
}
function changesPage(){
 if(!journalAsked)loadJournal()
 const list=changeList(),held=document.activeElement?.dataset?.remind
 // What was new when the page opened stays marked until it is left.
 if(journal)changesSeen??=journal.seen
 $('main').innerHTML=`${btn('campus',msg(0),'arrow','back')}<div class=bookmarkHead><h2>${word('changes')}</h2></div><small class=bookmarkPrivate>${icon('account')}${savedLabel(0)}</small>
 <section class="box weekBox"><h3>${word('changesList')}</h3>${list.length?`<ul class=weekList>${list.map(x=>changeRow(x,changesSeen??Infinity)).join('')}</ul>${journal?.log.length?btn('changesClear',word('changesClear'),'trash','danger'):''}`:`<p>${word('changesNone')}</p>${lessons&&!lessons.lessons.length?btn('lessons',word('lessonsAdd'),'clock','soft'):''}`}</section>
 ${remindBox()}`
 for(const input of document.querySelectorAll('[data-remind]'))input.onchange=()=>switchRemind(input,input.dataset.remind)
 for(const id of ['quietFrom','quietTo'])if($(id))$(id).onchange=quietChange
 if(held)document.querySelector(`[data-remind="${held}"]`)?.focus({preventScroll:true})
 if(changesFresh().length)journalCall({op:'seen',at:list[0].at})
}
async function quietChange(){
 const read=id=>{const [h,m]=$(id).value.split(':').map(Number);return h*60+m},from=read('quietFrom'),to=read('quietTo')
 if(!Number.isInteger(from)||!Number.isInteger(to))return
 const set=remindSet(),failed=await setRemind({...set,kinds:bellsOn()?set.kinds:[],from,to})
 if(failed)toast(failed)
}
async function changesAction(op){
 if(op==='changes'){if(modal.open)modal.close();changesSeen=null;visit('campus','changes');return loadJournal()}
 if(!await ask(word('changesClearAsk'),word('changesClear')))return
 const failed=await journalCall({op:'clear'})
 if(failed&&failed!=='gone')return toast(failed==='wait'?w(16):word('creditsLost'))
 paintChanges()
}
// The .ics format allows 75 bytes in a line; longer lines go on after a space.
function calendarFile(x,from,to){
 const text=v=>String(v||'').replace(/\\/g,'\\\\').replace(/\r?\n/g,'\\n').replace(/[,;]/g,'\\$&')
 const fold=line=>{
  let out='',size=0
  for(const c of line){
   const n=new TextEncoder().encode(c).length
   if(size+n>74){out+='\r\n ';size=1}
   out+=c;size+=n
  }
  return out
 }
 return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Folio Campus//EN','BEGIN:VEVENT','UID:'+x.id+'@folio-campus.vercel.app','DTSTAMP:'+calendarTime(Date.now()),
  'DTSTART:'+from,'DTEND:'+to,'SUMMARY:'+text(eventName(x)),'LOCATION:'+text(x.place),'DESCRIPTION:'+text(x.details),...eventAddress(x)?['URL:'+eventAddress(x)]:[],'END:VEVENT','END:VCALENDAR'].map(fold).join('\r\n')+'\r\n'
}
const eventAddress=x=>!x.private&&shares()?location.origin+'/#event/'+x.id:''
const calendarTime=at=>new Date(at).toISOString().replace(/[-:]|\.\d+/g,'')
// The apps and pages opened from the Home Screen cannot save files, only full browsers can.
const savesFiles=()=>!window.__TAURI_INTERNALS__&&!/; wv\)/.test(navigator.userAgent)&&/Safari|Firefox/.test(navigator.userAgent)&&!navigator.standalone
function addToCalendar(x){
 if(!x?.start||x.start<=Date.now())return render()
 const from=calendarTime(x.start),to=calendarTime(x.start+(x.duration||60)*60000)
 const google='https://calendar.google.com/calendar/render?'+new URLSearchParams({action:'TEMPLATE',text:eventName(x),dates:from+'/'+to,location:x.place,details:[x.details,eventAddress(x)].filter(Boolean).join('\n')})
 const file=savesFiles()?URL.createObjectURL(new Blob([calendarFile(x,from,to)],{type:'text/calendar;charset=utf-8'})):''
 popup(mz(10),`<p><b>${esc(x.title)}</b><br><small>${new Date(x.start).toLocaleString(lang,{dateStyle:'full',timeStyle:'short',...x.private?{timeZone:'Europe/Prague'}:{}})}</small></p><div class=calendarLinks>${link(google,mz(11))}${file?`<a href="${file}" download="folio.ics">${esc(mz(12))}</a>`:''}</div><small>${minutes(x.duration||60)} · ${word('calHint')}</small>`)
 if(file)modal.addEventListener('close',()=>setTimeout(()=>URL.revokeObjectURL(file),60000),{once:true})
}
const eventWords={
 ru:'Поделиться|Ссылка скопирована|Скопируй ссылку и отправь друзьям|Изменить|Событие недоступно|Оно закончилось, его отменили или организатор скрыт для тебя.|Все группы и события|Завтра|Открыть событие|теперь участвует|больше не участвует|меняет:|отменяет встречу. Чат остаётся.|UKAŽ сейчас не отвечает, поэтому здесь результаты из Crossref.|Изменения увидят все участники.|Чат участников',
 cs:'Sdílet|Odkaz zkopírován|Zkopíruj odkaz a pošli ho přátelům|Upravit|Akce není dostupná|Skončila, byla zrušena nebo je pro tebe její pořadatel skrytý.|Všechny skupiny a akce|Zítra|Otevřít akci|se účastní|se už neúčastní|mění:|ruší setkání. Chat zůstává.|UKAŽ teď neodpovídá, proto tu jsou výsledky z Crossref.|Změny uvidí všichni účastníci.|Chat účastníků',
 uk:'Поділитися|Посилання скопійовано|Скопіюй посилання й надішли друзям|Змінити|Подія недоступна|Вона закінчилася, її скасували або організатор прихований для тебе.|Усі групи й події|Завтра|Відкрити подію|тепер бере участь|більше не бере участі|змінює:|скасовує зустріч. Чат залишається.|UKAŽ зараз не відповідає, тому тут результати з Crossref.|Зміни побачать усі учасники.|Чат учасників',
 en:'Share|Link copied|Copy the link and send it to friends|Edit|Event unavailable|It is over, was cancelled, or its host is hidden from you.|All groups and events|Tomorrow|Open the event|is taking part|is no longer taking part|changed:|cancelled the meeting. The chat stays.|UKAŽ is not responding right now, so these results come from Crossref.|Everyone taking part will see the changes.|Participants’ chat',
 sk:'Zdieľať|Odkaz skopírovaný|Skopíruj odkaz a pošli ho priateľom|Upraviť|Akcia nie je dostupná|Skončila sa, bola zrušená alebo je pre teba jej organizátor skrytý.|Všetky skupiny a akcie|Zajtra|Otvoriť akciu|sa zúčastňuje|sa už nezúčastňuje|mení:|ruší stretnutie. Chat zostáva.|UKAŽ teraz neodpovedá, preto sú tu výsledky z Crossref.|Zmeny uvidia všetci účastníci.|Chat účastníkov',
 de:'Teilen|Link kopiert|Kopiere den Link und schick ihn Freunden|Bearbeiten|Event nicht verfügbar|Es ist vorbei, wurde abgesagt oder die Person dahinter ist für dich ausgeblendet.|Alle Gruppen und Events|Morgen|Event öffnen|nimmt teil|nimmt nicht mehr teil|hat geändert:|hat das Treffen abgesagt. Der Chat bleibt.|UKAŽ antwortet gerade nicht, deshalb kommen diese Ergebnisse von Crossref.|Alle Teilnehmenden sehen die Änderungen.|Chat der Teilnehmenden',
 es:'Compartir|Enlace copiado|Copia el enlace y envíalo a tus amigos|Editar|Evento no disponible|Ya terminó, se canceló o quien lo organiza está oculto para ti.|Todos los grupos y eventos|Mañana|Abrir el evento|participa|ya no participa|ha cambiado:|ha cancelado el encuentro. El chat sigue abierto.|UKAŽ no responde ahora, por eso los resultados son de Crossref.|Todos los participantes verán los cambios.|Chat de participantes',
 fr:'Partager|Lien copié|Copie le lien et envoie-le à tes amis|Modifier|Événement indisponible|Il est terminé, a été annulé ou son organisateur est masqué pour toi.|Tous les groupes et événements|Demain|Ouvrir l’événement|participe|ne participe plus|a modifié :|a annulé la rencontre. Le chat reste ouvert.|UKAŽ ne répond pas pour le moment, voici donc les résultats de Crossref.|Tous les participants verront les changements.|Chat des participants',
 pl:'Udostępnij|Link skopiowany|Skopiuj link i wyślij znajomym|Edytuj|Wydarzenie niedostępne|Skończyło się, zostało odwołane albo jego organizator jest dla ciebie ukryty.|Wszystkie grupy i wydarzenia|Jutro|Otwórz wydarzenie|bierze udział|już nie bierze udziału|zmienia:|odwołuje spotkanie. Czat zostaje.|UKAŽ teraz nie odpowiada, dlatego widzisz wyniki z Crossref.|Zmiany zobaczą wszyscy uczestnicy.|Czat uczestników',
 zh:'分享|链接已复制|复制链接并发给朋友|编辑|活动不可用|活动已结束、已取消，或你无法查看其发起人。|所有小组和活动|明天|打开活动|已参加|不再参加|修改了：|取消了活动，聊天仍会保留。|UKAŽ 暂时没有响应，以下是 Crossref 的结果。|所有参与者都会看到更改。|参与者聊天'
}
const ew=i=>(eventWords[lang]||eventWords.en).split('|')[i]
const kinds=['group','study','event'],filters=['all','exam',...kinds,'mine']
const kindName=k=>k==='exam'?word('exam'):msg(3+kinds.indexOf(k))
const kindTab=k=>k==='exam'?word('exams'):msg(11+['all',...kinds,'mine'].indexOf(k))
const eventName=x=>x.kind==='exam'?word('exam')+' · '+x.title:x.title
const sameCourse=(a,b)=>{
 const plain=v=>normal(v||'').replace(/[^\p{L}\p{N}]/gu,'')
 return plain(a.course)&&plain(b.course)?plain(a.course)===plain(b.course):a.fac===b.fac&&plain(a.title)===plain(b.title)
}
const examsOf=x=>state.activities.filter(v=>v.kind==='exam'&&v.id!==x.id&&!examPassed(v)&&sameCourse(v,x)).sort((a,b)=>a.start-b.start)
// Events of the demo live only in this browser, so a link to them would lead nowhere.
const shares=()=>!$('demomode')
async function shareEvent(x){
 const url=eventAddress(x)
 if(navigator.share&&matchMedia('(hover: none)').matches){
  try{await navigator.share({title:eventName(x),text:eventName(x)+(x.start?' · '+(x.kind==='exam'?boardDate(x):new Date(x.start).toLocaleString(lang,{dateStyle:'medium',timeStyle:'short'})):''),url});return}
  catch(e){if(e.name==='AbortError')return}
 }
 try{await navigator.clipboard.writeText(url);toast(ew(1))}
 catch{
  popup(ew(0),`<label>${ew(2)}<input readonly value="${esc(url)}"></label>`)
  modal.querySelector('input').select()
 }
}
const dayTitle=at=>sameDay(at,Date.now())?im(34):sameDay(at,new Date().setDate(new Date().getDate()+1))?ew(7):new Date(at).toLocaleDateString(lang,{weekday:'long',day:'numeric',month:'long',...new Date(at).getFullYear()===new Date().getFullYear()?{}:{year:'numeric'}})
// In the list a card stays short. The event's own page (whole) has everything.
function activityCard(x,whole){
 const d=x.start&&new Date(x.start),group=x.kind==='group',exam=x.kind==='exam',full=x.count>=x.limit,started=d&&examPassed(x)
 const control=x.mine&&!exam?'':x.joined?whole?btn('withdraw:'+x.id,exam?word('examLeave'):msg(group?24:25)):'':started||full?`<small>${msg(started?28:27)}</small>`:btn('attend:'+x.id,exam?word('examToo'):msg(group?22:23),'','primary')
 const place=/^https:\/\/[^\s]+$/i.test(x.place)?`<a target="_blank" rel="noopener noreferrer" href="${esc(x.place)}">${esc(x.place)}</a>`:esc(x.place)
 const stamp=!d?icon('group'):exam?`<strong>${pragueDays.format(x.start).slice(-2)}</strong>${d.toLocaleString(lang,{month:'short',timeZone:'Europe/Prague'})}`:whole||started?`<strong>${d.getDate()}</strong>${d.toLocaleString(lang,{month:'short'})}`:`<strong class=hour>${d.toLocaleTimeString(lang,{hour:'2-digit',minute:'2-digit',hourCycle:'h23'})}</strong>`
 const when=d&&started&&!exam?' · '+d.toLocaleString(lang,{dateStyle:'medium',timeStyle:'short'}):''
 const talkTo=chatsOn&&x.joined?btn('im:go:'+(x.groupId||x.id),whole?im(40):'','bubble',whole?'soft':'soft only',ew(15)):'',share=shares()?btn('shareEvent:'+x.id,whole?ew(0):'','send',whole?'soft':'soft only',ew(0)):''
 const crowd=`${x.joined&&!whole?'✓ ':''}${msg(29)} · ${x.count}${exam?'':' / '+x.limit}`
 const faces=x.people.length?x.people:exam?[]:[x.host],stack=!faces.length?'':`<span class=stack aria-hidden=true>${faces.slice(0,4).map(i=>avatar(state.authors[i].name,state.authors[i].photo)).join('')}</span>`
 const people=whole&&x.people.length?`<div class=guests><small>${crowd}</small><div class=row>${x.people.map(i=>author(i)).join('')}</div></div>`:`<span class=crowd>${stack}<small>${crowd}</small></span>`
 const host=exam?'':esc(state.authors[x.host].name),fact=(k,body)=>`<div>${icon(k)}<span>${body}</span></div>`
 const kind=[kindName(x.kind),x.course,x.semester,x.language].filter(Boolean).join(' · ')
 const sessions=whole&&group&&x.joined?state.activities.filter(s=>s.groupId===x.id).sort((a,b)=>a.start-b.start):[]
 const others=whole&&exam?examsOf(x):[],sitting=whole&&exam&&mySitting(x)
 const related=sessions.map(s=>btn('event:'+s.id,eventDate(s.start)+' · '+s.title,'campus','soft')).join('')
 if(whole)return `<article class="activity whole"><div class="eventCover ${x.kind}">${draw(x.kind)}<div class="stamp ${x.kind}">${stamp}</div></div><div class=eventBody><small>${x.fac} · ${esc(kind)}</small><h3>${esc(x.title)}</h3>
 <div class=facts>${d?fact('campus',esc((exam?boardDate(x):d.toLocaleString(lang,{weekday:'long',day:'numeric',month:'long',hour:'2-digit',minute:'2-digit',...d.getFullYear()===new Date().getFullYear()?{}:{year:'numeric'}}))+' · '+(exam?examDistance(x):minutes(x.duration||60)))):''}${x.place?fact('pin',exam?word('examOldRoom')+' · '+place:place):''}${exam?'':fact('account',msg(36)+' · '+host)}</div>
 <p>${rich(x.details)}</p>
 ${x.updated?`<small>${word('updated')} · ${eventDate(x.updated)}</small>`:''}
 ${x.groupId?btn('event:'+x.groupId,msg(3),'group','soft'):''}
 ${related?`<div class=sessionList>${related}</div>`:''}
 ${exam&&!started?`<div class=examPending>${sitting?btn('exams',word('examPlanner')+' · '+examLabel(sitting),'exam','soft'):btn('examFor:'+x.id,x.joined?word('examCheck'):word('examAdd'),'clock','soft')}</div>`:''}
 ${exam&&!x.joined?`<small class=historyNote>${word('examNote')}</small>`:''}
 ${others.length?`<div class=sessionList><small>${word('examDates')}</small>${others.map(v=>btn('event:'+v.id,boardDate(v)+' · '+msg(29)+': '+v.count,'exam','soft')).join('')}</div>`:''}
 ${chatsOn?`<small class=historyNote>${word('history')}</small>`:''}</div>${people}<div class=manage>${control||'<span></span>'}${talkTo}${share}${d&&!started&&!exam?btn('calendar:'+x.id,mz(10),'campus'):''}${x.mine&&!started&&!exam?btn('editEvent:'+x.id,ew(3),'pen'):''}${x.mine&&group?btn('schedule:'+x.id,word('nextSession'),'add','primary'):''}${x.mine&&!started&&!x.groupId&&(!exam||x.joined)?btn('announce:'+x.id,state.posts.some(p=>p.eventId===x.id)?word('announced'):word('announce'),'feed'):''}${reportButton('event',x,x.id)}${x.mine&&!exam||state.admin?btn('cancelActivity:'+x.id,group&&x.mine?word('archive'):msg(26),'trash'):''}</div></article>`
 return `<article class=activity><div class="stamp ${x.kind}">${stamp}</div><div><small>${x.fac} · ${esc(kind)}${when}</small><h3><button type=button data-a="event:${x.id}">${esc(x.title)}</button></h3><div class=facts>${exam&&!started?fact('campus',esc(examDistance(x))):''}${x.place?fact('pin',exam?word('examOldRoom')+' · '+place:place):''}${exam?'':fact('account',host)}</div>${x.details?`<p>${esc(x.details)}</p>`:''}</div><div class=manage>${people}${talkTo}${share}${control}</div></article>`
}
function eventPage(){
 const x=state.activities.find(x=>x.id===eventKey())
 $('main').innerHTML=`${btn('campus',ew(6),'arrow','back')}${x?activityCard(x,true):`<div class=quietBoard>${blank('event')}<h3>${ew(4)}</h3><p>${ew(5)}</p></div>`}`
}
function board(){
 if(eventKey())return eventPage()
 if(examsOn())return examPage()
 if(creditsOn())return creditsPage()
 if(semesterOn())return semesterPage()
 if(coursesOn())return coursesPage()
 if(weekOn())return weekPage()
 if(changesOn())return changesPage()
 const soon=nextLesson()
 const row=([a,k,title,note])=>`<button type=button class="menzaCard hubRow" data-a=${a}>${icon(k)}<span><strong>${title}</strong><small>${esc(note)}</small></span>${icon('arrow')}</button>`
 const days=[['week','campus',word('week'),taskNext()||word('weekHint')],['lessons','clock',word('lessons'),soon?lessonLine(soon):word('lessonsHint')],
  ['exams','exam',word('examPlanner'),myExams.find(p=>examEnd(p)>Date.now())?.title||word('examAdd')],['changes','bell',word('changes'),changesNews()||word('changesHint')],['menza','menza',mz(0),mz(1)]]
 const study=[['courses','study',word('courses'),word('coursesHint')],['semester','columns',word('semesterTitle'),semester?.term?semesterName(semester.term):word('semesterHint')],
  ['credits','cap',word('credits'),credits?.goal?creditSum(creditMarks(),2)+' / '+creditUnit(credits.goal):word('creditsHint')]]
 $('main').innerHTML=`<div class=bookmarkHead><h2>${msg(0)}</h2></div>
 <div class=hub><div class="box hubList">${days.map(row).join('')}</div><div class="box hubList">${study.map(row).join('')}</div></div>
 <div class="bookmarkHead boardHead"><h3>${msg(1)}</h3>${state.activities.length?`<b>${state.activities.length}</b>`:''}</div>
 <div class=launchers><button data-a="plan:exam" title="${esc(word('examHint'))}">${draw('exam')}<strong>${word('examTake')}</strong><small>${word('examHint')}</small></button>${kinds.map((k,i)=>`<button data-a="plan:${k}" title="${esc(msg(6+i))}">${draw(k)}<strong>${msg(3+i)}</strong><small>${msg(6+i)}</small></button>`).join('')}</div>
 <div class=boardSearch>${icon('search')}<input id=findActivity type=search enterkeyhint=search aria-label="${msg(10)}" placeholder="${({ru:'Тема, место или факультет',cs:'Téma, místo či fakulta',uk:'Тема, місце або факультет',en:'Topic, place or faculty',de:'Thema, Ort oder Fakultät',es:'Tema, lugar o facultad',fr:'Sujet, lieu ou faculté',pl:'Temat, miejsce lub wydział',sk:'Téma, miesto či fakulta',zh:'主题、地点或院系'})[lang]||msg(10)}" value="${esc(needle)}"></div>
 <div class=boardTabs>${filters.map(v=>`<button data-a="filterBoard:${v}" aria-pressed="${choice===v}">${icon(topicIcons[v])}${kindTab(v)}</button>`).join('')}</div><div id=resultsBoard aria-live=polite></div>`
 $('findActivity').oninput=e=>{needle=e.target.value;listBoard()}
 listBoard()
}
function listBoard(){
 const term=needle.trim(),words=x=>[x.title,x.place,x.details,x.course,x.language,x.semester,x.fac,faculties[x.fac],state.authors[x.host]?.name,x.kind==='exam'?word('exam'):''].join(' ')
 // "FF" is a faculty, not two letters of "coffee".
 const fits=Object.hasOwn(faculties,term)?x=>words(x).split(/[^\p{L}\p{N}]+/u).includes(term):x=>normal(words(x)).includes(normal(term))
 const items=state.activities.filter(x=>(choice==='all'||(choice==='mine'?x.joined:x.kind===choice))&&fits(x)).sort((a,b)=>(a.start||Infinity)-(b.start||Infinity))
 // Coming events by day, then regular groups, then what has begun.
 const days=new Map()
 for(const past of [false,true])for(const x of items)if((!!x.start&&examPassed(x))===past){
  const title=past?msg(28):x.kind==='exam'?boardDate(x):x.start?dayTitle(x.start):msg(12)
  days.set(title,[...days.get(title)||[],x])
 }
 $('resultsBoard').innerHTML=[...days].map(([title,list])=>`<h3 class=dayTitle>${esc(title)}</h3>`+list.map(x=>activityCard(x)).join('')).join('')||`<div class=quietBoard>${blank(needle.trim()?'search':[...kinds,'exam'].includes(choice)?choice:'event')}${needle.trim()||choice!=='all'?`<h3>${msg(31)}</h3>${btn('resetBoard',savedLabel(6),'refresh','soft')}`:`<h3>${msg(1)}</h3><p>${msg(30)}</p>`}</div>`
}
// My exams live outside the shared board. Changing a sitting never edits a group or joins one.
let myExams=[],examAsked=false,examFailed=false,examReady=false,examTurn=0,examLine=Promise.resolve()
const examsOn=()=>location.hash==='#exams'
const examOrder=x=>x.at||x.until
const examEnd=x=>x.at?x.at+x.duration*60000:x.until
const examDayLabel=day=>new Date(day+'T12:00Z').toLocaleDateString(lang,{weekday:'short',day:'numeric',month:'short',year:'numeric',timeZone:'UTC'})
const boardDate=x=>x.kind==='exam'?examDayLabel(pragueDays.format(x.start)):eventDate(x.start)
const examPassed=x=>x.kind==='exam'?pragueDays.format(x.start)<pragueDay():x.start<=Date.now()
const examDistance=x=>new Intl.RelativeTimeFormat(lang,{numeric:'auto'}).format((Date.parse(pragueDays.format(x.start))-Date.parse(pragueDay()))/86400000,'day')
const examMatches=(p,x)=>x.kind==='exam'&&sameCourse({course:p.course,title:p.title,fac:state.profile.home},x)&&p.day===pragueDays.format(x.start)
const mySitting=x=>myExams.find(p=>examMatches(p,x))
const studyGroup=p=>state.activities.find(x=>examMatches(p,x))
const examLabel=p=>[examDayLabel(p.day),p.time,p.place].filter(Boolean).join(' · ')
const examProblem=e=>word(({invalid:'examInvalid',changed:'examChanged',full:'examLimit'})[e]||'creditsLost')
function examsCall(change){
 const turn=examTurn
 return examLine=examLine.then(async()=>{
  if(locked||turn!==examTurn)return 'gone'
  try{
   const r=await api('/exams',change?{method:'POST',headers:{'X-Folio':'1','Content-Type':'application/json'},body:JSON.stringify(change)}:{})
   const data=await r.json()
   if(locked||turn!==examTurn)return 'gone'
   if(!r.ok||!Array.isArray(data.exams))return data.error||'failed'
   myExams=data.exams.sort((a,b)=>examOrder(a)-examOrder(b))
   examFailed=false;examReady=true;syncSoon()
  }catch{return 'failed'}
 })
}
async function loadExams(){
 examAsked=true
 const error=await examsCall()
 if(error==='gone')return
 examFailed=!!error
 if(state?.profile&&((tab==='campus'&&!$('findActivity')?.matches(':focus'))||(tab==='feed'&&canPaint()&&(myExams.length||document.querySelector('.examReminder')))))render()
}
const examMoments=p=>[p.prepAt,p.prepAt&&p.prepAt+3600000,p.at&&p.at-1800000,p.at,examEnd(p)]
function examCue(p,now){
 if(p.at&&now>=p.at-1800000&&now<p.at)return word('examSoon')
 if(p.prepAt&&now>=p.prepAt&&now<p.prepAt+3600000&&now<examOrder(p))return word('examStudyNow')
 return ''
}
function examReminder(){
 const now=Date.now(),due=myExams.filter(p=>examCue(p,now))
 const show=due.length?due:myExams.filter(p=>examOrder(p)>now).slice(0,1)
 return show.map(p=>{
  const cue=examCue(p,now)
  return `<div class="examReminder${cue?' due':''}">${btn('exams',[cue,p.title,examLabel(p)].filter(Boolean).join(' · '),cue?'bell':'exam')}</div>`
 }).join('')
}
function examCard(p){
 const group=studyGroup(p),now=Date.now(),past=examEnd(p)<=now,cue=examCue(p,now)
 const conflicts=myExams.filter(other=>other!==p&&p.at&&other.at&&p.at<examEnd(other)&&other.at<examEnd(p))
 const done=p.topics.filter(t=>t.done).length
 const tasks=p.topics.map((t,i)=>toggle(t.done,btn('examTopic:'+p.id+':'+i,t.text,t.done?'check':'' ,'topicTick'))).join('')
 return `<article class="box sitting${past?' past':''}">
 <div class="row"><span class="stamp exam"><strong>${p.day.slice(-2)}</strong>${new Date(p.day+'T12:00Z').toLocaleString(lang,{month:'short',timeZone:'UTC'})}</span>
 <div><small>${esc([p.course,word(p.verified?'examVerified':'examMaybe')].filter(Boolean).join(' · '))}</small><h3>${esc(p.title)}</h3></div></div>
 <div class=examWhen>${icon('clock')}<strong>${esc(examLabel(p))}</strong>${p.time?`<small>${minutes(p.duration)}</small>`:''}</div>
 ${cue?`<p class=examCue role=status>${icon('bell')}${cue}</p>`:''}
 ${conflicts.length?`<p class=examClash>${word('examOverlap')} · ${esc(conflicts.map(x=>x.title+' '+x.time).join(', '))}</p>`:''}
 ${p.prepAt?`<small>${word('examPrep')} · ${esc(examDayLabel(p.prep.slice(0,10)))} · ${p.prep.slice(11)}</small>`:''}
 ${tasks?`<div class=examTopics><div class=row><progress value="${done}" max="${p.topics.length}" aria-label="${word('examTopics')}"></progress><small>${done} / ${p.topics.length}</small></div>${tasks}</div>`:''}
 <div class="row wrap">${btn('examEdit:'+p.id,p.time?ew(3):word('examCheck'),'pen','soft')}
 ${group?btn('event:'+group.id,word('exam')+' · '+msg(29)+' '+group.count,'group','soft'):past?'':btn('examJoin:'+p.id,word('examGroup'),'group','soft')}
 ${p.at>now?btn('examCalendar:'+p.id,mz(10),'campus'):''}
 ${btn('examRemove:'+p.id,'','trash','only danger push',word('creditsRemove'))}</div></article>`
}
function examPage(){
 const groups=state.activities.filter(x=>x.kind==='exam'&&x.joined&&!examPassed(x)&&!mySitting(x)).sort((a,b)=>a.start-b.start)
 const upcoming=myExams.filter(x=>examEnd(x)>Date.now()),past=myExams.filter(x=>!upcoming.includes(x)).reverse()
 $('main').innerHTML=`${btn('campus',msg(0),'arrow','back')}
 <div class=bookmarkHead><h2>${word('examPlanner')}</h2>${btn('examReload','','refresh','only',word('examReload'))}</div>
 <div class="box examIntro">${!myExams.length&&!groups.length?draw('exam'):''}<small>${examAdvice()}</small>${btn('examAdd',word('examAdd'),'add','primary')}</div>
 ${examFailed?btn('examReload',word('examReload'),'refresh','soft'):''}
 ${upcoming.map(examCard).join('')}
 ${groups.map(x=>`<div class="box examPending"><strong>${esc(x.title)}</strong><small>${esc(boardDate(x))}</small>${btn('examFor:'+x.id,word('examCheck'),'clock','soft')}</div>`).join('')}
 ${past.length?`<details><summary>${msg(28)} · ${past.length}</summary>${past.map(examCard).join('')}</details>`:''}`
}
const examAdvice=()=>esc(word('examPrivate')).replace('SIS',link('https://is.cuni.cz/studium/'+(['cs','sk'].includes(lang)?'':'eng/'),'SIS'))
async function joinExam(p){
 // Only the course and Prague day go to the board. The day closes at midnight.
 const existing=studyGroup(p)
 if(!existing?.joined&&!await refresh({op:'organize',kind:'exam',title:p.title,course:p.course,start:p.until}))return
 const x=studyGroup(p)
 if(x?.joined){
  if(existing||x.count>1)toast(word('examHere'))
  visit('campus',x.id)
  return true
 }
}
async function examAction(op,id,index){
 if(op==='exams'){visit('campus','exams');return loadExams()}
 if(op==='examReload')return loadExams()
 if(op==='examAdd')return planExam(null,null,false)
 if(op==='examFor'){
  const group=state.activities.find(x=>x.id===id)
  if(group)return planExam(mySitting(group),group,false)
  return
 }
 const p=myExams.find(x=>x.id===id)
 if(!p)return
 if(op==='examEdit')return planExam(p,p,false)
 if(op==='examCalendar')return addToCalendar({...p,kind:'exam',start:p.at,details:'',private:true})
 if(op==='examJoin'){
  if(await ask(word('examShared')+' · '+word('examNote'),word('examGroup'),im(37),false))return joinExam(p)
  return
 }
 let change
 if(op==='examRemove'){
  if(!await ask(word('examRemove'),word('creditsRemove')))return
  change={op:'remove',id,rev:p.rev}
 }else if(op==='examTopic'){
  change={...p,op:'save',topics:p.topics.map((t,i)=>i===+index?{...t,done:!t.done}:t)}
 }else return
 const error=await examsCall(change)
 if(error==='gone')return
 if(error){toast(examProblem(error));if(error==='changed')loadExams()}
 else render()
}
function planExam(p,given=p,share=true){
 const day=p?.day||(given?.start?pragueDays.format(given.start):'')
 const known=[...new Map([...state.activities.filter(v=>v.kind==='exam'),...(lessons?.lessons||[])].map(v=>[v.title,v])).values()]
 const checked=on=>on?' checked':''
 popup(p?ew(3):word('examPlanner'),`<small class=planHint>${examAdvice()}</small>
 <label>${word('examTitle')}<input name=title required maxlength=90 list=knownExams autocomplete=off value="${esc(given?.title)}"></label>
 <datalist id=knownExams>${known.map(v=>`<option value="${esc(v.title)}">${esc(v.course)}</option>`).join('')}</datalist>
 <label>${word('examCode')}<input name=course maxlength=60 autocomplete=off autocapitalize=characters value="${esc(given?.course)}"></label>
 ${share?`<label class=row><input type=checkbox name=share checked>${word('examGroup')}</label><small>${word('examShared')}. ${word('examNote')}</small>
 <label><span id=examStamp>${word('examTime')}</span><input type=datetime-local required name=start></label>
 <label class=row><input type=checkbox name=unknown>${word('examUnknown')}</label>`:
 `<label>${word('examDate')}<input type=date required name=start value="${day}"></label>
 <label>${word('examSlot')}<input type=time name=time value="${p?.time||''}"></label>`}
 <label>${word('examDuration')}<input type=number min=5 max=720 required name=duration value="${p?.duration||60}"></label>
 <label>${word('examRoom')}<input name=place maxlength=150 value="${esc(p?.place)}"></label>
 <label class=row><input type=checkbox name=verified${checked(p?.verified)}>${word('examVerified')}</label>
 <label>${word('examPrep')}<input type=datetime-local name=prep value="${esc(p?.prep)}"></label>
 <label>${word('examTopics')}<textarea name=topics maxlength=2903 rows=3>${esc((p?.topics||[]).map(t=>t.text).join('\n'))}</textarea></label>`,async v=>{
  const [day,time=v.time||'']=v.start.split('T')
  const done=(p?.topics||[]).filter(t=>t.done).map(t=>t.text)
  const topics=v.topics.split('\n').map(s=>s.trim()).filter(Boolean).map(text=>{
   const i=done.indexOf(text)
   if(i>=0)done.splice(i,1)
   return {text,done:i>=0}
  })
  const record={op:'save',id:p?.id,rev:p?.rev,title:v.title,course:v.course,day,time,duration:Number(v.duration||60),verified:!!v.verified,place:v.place,prep:v.prep,topics}
  const error=await examsCall(record)
  if(error==='gone'||!form.isConnected||!modal.open)return
  if(error){$('error').textContent=examProblem(error);return}
  modal.close()
  if(v.share){
   const saved=myExams.find(x=>x.day===day&&x.time===time&&x.title===v.title.trim()&&x.course===v.course.trim())
   if(saved&&await joinExam(saved))return
  }
  visit('campus','exams')
 })
 const form=$('dialogform'),fields=form.elements
 fields.title.onchange=()=>{const same=known.find(v=>v.title===fields.title.value.trim());if(same&&!fields.course.value)fields.course.value=same.course||''}
 const duration=()=>{fields.duration.disabled=fields.duration.parentElement.hidden=share?fields.unknown.checked:!fields.time.value}
 duration()
 form.oninput=e=>{
  if(['start','time','unknown','course','title'].includes(e.target.name))fields.verified.checked=false
  if(e.target===fields.time)duration()
 }
 if(share)fields.unknown.onchange=()=>{
  const only=fields.unknown.checked,start=fields.start
  const date=start.value.slice(0,10)
  start.type=only?'date':'datetime-local'
  if(only)start.value=date
  $('examStamp').textContent=word(only?'examDate':'examTime')
  duration()
 }
}
function plan(kind,x,group=null,prefill='',given=null){
 if(kind==='exam')return planExam(null,x)
 const sample=x||group||given
 const metadata=['course','semester','language'].map(k=>`<label>${word(k)}<input name=${k} maxlength=60 value="${esc(sample?.[k])}"></label>`).join('')
 const restricted=group||x?.groupId
 const local=x?.start?new Date(x.start-new Date(x.start).getTimezoneOffset()*60000).toISOString().slice(0,16):''
 popup(x?ew(3):msg(3+kinds.indexOf(kind)),`<small class=planHint>${restricted?word('membersOnly'):x?ew(14):msg(33)}</small><label>${msg(16)}<input name=title required maxlength=90 value="${esc(sample?.title||prefill.slice(0,90))}"></label>${kind==='group'?'':`<label>${msg(18)}<input type=datetime-local required name=start value="${local}"></label><label>${word('duration')}<input type=number min=5 max=1440 name=duration required value="${x?.duration||60}"></label>`}<label>${msg(17)}<input required name=place maxlength=150 value="${esc(sample?.place)}"></label><label>${msg(19)}<input type=number inputmode=numeric name=limit required min=${Math.max(2,x?.count||0)} max=500 value="${sample?.limit||(kind==='event'?50:8)}"></label><label>${msg(20)}<textarea maxlength=800 name=details>${esc(x?.details||prefill)}</textarea></label><details class=optionalProfile${sample?.course||sample?.language||sample?.semester?' open':''}><summary>${word('course')} · ${word('semester')} · ${word('language')}</summary>${metadata}</details>`,v=>{
 const start=kind==='group'?null:x&&v.start===local?x.start:new Date(v.start).getTime()
 if(kind!=='group'&&!(start>Date.now())){$('error').textContent=msg(32);return}
 return x?{...v,op:'editActivity',id:x.id,start}:{...v,op:'organize',kind,start,groupId:group?.id}
 })
 if(!x)$('dialogform').querySelector('.primary').textContent=msg(21)
}

function enter(){
 const target=state.profile?tab:'join',view=[target,cat,ranking,scope,['chats','campus'].includes(tab)&&location.hash].join()
 // Cards slide in only when another page or filter opens, not on every update.
 stand=place()
 if(view===lastView)return
 const same=lastView.split(',')[0]===target&&!['chats','campus'].includes(tab)
 lastView=view
 // The page already glides in, or only its list has changed.
 if(quiet)return
 if(same)return queueMicrotask(()=>rise($('main').querySelectorAll('article')))
 $('main').classList.add('fresh')
 clearTimeout(freshTimer);freshTimer=setTimeout(()=>$('main').classList.remove('fresh'),900)
}
function mark(){
 const bar=$('marker'),n=[...$('nav').querySelectorAll('button:not(.launchCreate)')].findIndex(b=>b.classList.contains('on'))
 if(!bar)return
 bar.hidden=n<0
 if(n<0)return
 const moved=bar.style.getPropertyValue('--n')
 bar.style.setProperty('--n',n);bar.style.setProperty('--m',n<2?n:n+1);bar.dataset.n=n
 // The highlight stretches on its way like a drop of water.
 if(moved&&moved!==String(n)&&!reduce.matches&&!$('nav').dataset.glassReady)bar.animate?.([{scale:'1'},{scale:innerWidth>810?'.94 1.3':'1.25 .82',offset:.35},{scale:'1'}],{duration:420,easing:'ease-out'})
}
// A short answer to a tap: the new button jumps after the page is drawn again.
function celebrate(a){
 if(!a?.id)return
 const name=a.op==='ballot'?'ballot:'+a.id+':'+a.option:a.op+':'+a.id
 const b=[...document.querySelectorAll('[data-a]')].find(x=>x.dataset.a===name)
 b?.classList.add('pop');b?.closest('.pollView')?.classList.add('grow')
}
// A page is drawn again after every tap, but the keyboard stays on the button it was on.
function steady(draw){
 const at=document.activeElement,same=()=>[...document.querySelectorAll('[data-a="'+CSS.escape(at.dataset.a)+'"]')]
 const n=at?.dataset?.a?same().indexOf(at):-1,bonded=!!at?.closest?.('.bond'),title=!!at?.matches?.('#main :is(h1,h2,h3)')
 draw()
 if(title&&!turning&&!at.isConnected)return settle()
 if(n<0||at.isConnected||document.activeElement&&document.activeElement!==document.body)return
 (same()[n]||bonded&&document.querySelector('.bond button'))?.focus?.({preventScroll:true})
}
let boundaryTimer,boundary=0
function refreshTime(){
 if(!state?.profile||locked||!boundary||Date.now()<boundary)return
 if(modal.open||document.hidden||document.activeElement?.matches('input,textarea,select')){
  clearTimeout(boundaryTimer);boundaryTimer=setTimeout(refreshTime,1500);return
 }
 render()
}
function scheduleBoundary(){
 clearTimeout(boundaryTimer)
 const next=new Date()
 next.setHours(24,0,0,0)
 const now=Date.now()
 boundary=Math.min(+next,...[...state.activities.map(x=>x.start),...(state.partners||[]).map(x=>x.until),...tasks.flatMap(x=>[x.until,x.workAt]),...myExams.flatMap(examMoments),...lessonTimes().flatMap(l=>[l.at,l.end])].filter(at=>at>now))
 boundaryTimer=setTimeout(refreshTime,Math.max(1,boundary-now+10))
}
document.addEventListener('visibilitychange',refreshTime)
document.addEventListener('visibilitychange',()=>{
 if(!document.hidden&&!locked&&state?.profile&&navigator.onLine!==false&&['campus','feed'].includes(tab)){loadExams();loadTasks()}
})
function render(){steady(drawPage)}
function drawPage(){
 planWatch();planChats();paintInbox();planAlerts()
 if(locked)return
 closeHints();closeHints=()=>{}
 const oldSearch=$('search'),draft=oldSearch&&!oldSearch.elements.q.disabled&&!pending&&tab==='lib'?new FormData(oldSearch):null
 const chips=document.querySelector('.chips'),scroll=chips?.scrollLeft||0

 document.documentElement.lang=lang
 $('lang').value=lang
 if(!state)return
 sky()
 if(state.profile){scheduleBoundary();if(!lessonsAsked)startLessons();if(!examAsked)loadExams();if(!tasksAsked)loadTasks();if(!journalAsked)loadJournal()}
 $('profile').title=t('Můj profil','Мой профиль');$('profile').setAttribute('aria-label',$('profile').title+(state.name?': '+state.name:''))
 let face='<span style="display:contents" aria-hidden=true>'+avatar(state.name)+'</span>'+'<span class=name>'+esc(state.name||t('Můj profil','Мой профиль'))+'</span>'
 const tabs={feed:t('Nástěnka','Лента'),campus:msg(0),lib:t('Knihovna','Библиотека'),saved:t('Uložené','Закладки'),account:w(20)}
 const myPage=!!state.profile&&tab==='account'&&state.authors[accountIndex()]?.mine
 $('profile').dataset.a=myPage?'more':'account'
 if(myPage){
  $('profile').title=t('Nastavení','Настройки')
  $('profile').setAttribute('aria-label',$('profile').title)
  face=icon('more')+'<span class=name>'+$('profile').title+'</span>'
 }
 // Written only when it changes: the glass lies in the same button.
 if($('profile').face!==face){$('profile').innerHTML=face;$('profile').face=face}
 paintAlarm()
 document.body.classList.toggle('feedView',!!state.profile&&tab==='feed')
 document.body.classList.toggle('userPage',!!state.profile&&tab==='account')
 document.body.classList.toggle('social',!!state.profile&&['feed','account','saved','lib','campus','chats'].includes(tab))
 document.body.classList.toggle('chats',!!state.profile&&tab==='chats')
 if(tab!=='chats')document.body.classList.remove('inChat')
 document.body.classList.toggle('preferences',!!state.profile&&tab==='more')
 document.body.classList.toggle('editProfile',!!state.profile&&tab==='profile')
 document.body.classList.toggle('board',!!state.profile&&tab==='campus')
 document.body.classList.toggle('new',!state.profile)
 if(priorNav!==lang){
  const all=Object.entries(tabs).map(([k,v])=>btn(k,v,k))
  // On a phone the plus stands in the middle and the profile is the picture at the top.
  all.splice(2,0,btn('launchCreate','','add','launchCreate',t('Nový příspěvek','Новая публикация')))
  $('nav').innerHTML=all.join('')+'<i id=marker aria-hidden=true></i>'
  priorNav=lang
 }
 for(const b of $('nav').querySelectorAll('button:not(.launchCreate)')){
  const on=b.dataset.a===((tab==='more'||tab==='profile')?'account':tab)
  b.classList.toggle('on',on);b.setAttribute('aria-current',on?'page':'false')
 }
 mark()
 window.folioPanes?.()
 enter()
 $('right').innerHTML=tab==='chats'&&location.hash.length>7?'':(tab==='feed'&&state.profile?lessonsSide()+sideFeed():'')+links()
 if(!state.profile||tab==='profile'){settings();return}
 if(tab==='feed'&&postKey()){$('main').innerHTML=discussion(tabs);return}
 focusedPost=''
 if(tab==='account')return accountPage()
 if(tab==='more'){
  clearTimeout(expiry);$('main').innerHTML=btn('account',t('Můj profil','Мой профиль'),'arrow','returnAccount')+preferences()
  $('prefLang').value=lang
  $('prefTheme').value=['light','dark'].includes(localStorage.folioTheme)?localStorage.folioTheme:''
  $('prefTheme').onchange=e=>{localStorage.folioTheme=e.target.value;spreadTheme(e.target)}
  if($('prefAlerts'))$('prefAlerts').onchange=switchAlerts
  $('prefGlass').checked=document.documentElement.hasAttribute('data-glass')
  $('prefGlass').onchange=e=>{localStorage.folioGlass=e.target.checked?'1':'';window.folioGlass()}
  $('prefLang').onchange=e=>{$('lang').value=e.target.value;$('lang').onchange();$('prefLang')?.focus()}
  return
 }
 if(tab==='campus')return board()
 if(tab==='chats')return chatsPage()
 const list=[state.profile.home,...state.profile.follow]
 if(scope&&scope!=='uk'&&!list.includes(scope))scope='uk'
 
 const post=state.posts.filter(p=>tab==='saved'?p.saved:(scope==='uk'||(scope?p.fac===scope:list.includes(p.fac)))&&(cat==='all'||p.cat===cat))
 if(tab==='feed'){
  sortFeed(post)
  if(held?.view===lastView)post.sort((a,b)=>held.ids.indexOf(a.id)-held.ids.indexOf(b.id))
  else held=null
  feedRows=post
 }
 $('main').innerHTML=tab==='lib'?library(): tab==='saved'?bookmarks(post,tabs):front(list)+'<div id=feedResults>'+resultsFeed()+'</div>'
 clearTimeout(expiry)
 if(tab==='feed'&&state.stories.length)expiry=setTimeout(()=>{if(!locked&&state&&tab==='feed')render()},Math.max(1,Math.min(...state.stories.filter(i=>i.until>Date.now()).map(i=>i.until-Date.now()),86400000)+20))
 const next=document.querySelector('.chips')
 if(next)next.scrollLeft=scroll
 if(draft&&$('search'))for(const [k,v] of draft)$('search').elements.namedItem(k).value=v
 if(tab==='lib'&&$('search')){
  if(!pending)attachHints($('search'))
  paintShelf()
  if(!shelf&&!shelfBusy&&!shelfError)shelfRequest()
 }

}
const savedWords={
 ru:'Видно только тебе|Сохрани на потом|Нажми на значок закладки под постом, чтобы вернуться к нему здесь.|Выбери тему в ленте|Поиск по тексту или факультету|Ничего не найдено|Сбросить фильтры|Убрать из закладок',
 cs:'Vidíš jen ty|Ulož si příspěvky na později|Klepni na záložku pod příspěvkem a najdeš ho tady.|Vyber téma na nástěnce|Hledat text nebo fakultu|Nic nenalezeno|Zrušit filtry|Odebrat z uložených',
 en:'Only you can see this|Save it for later|Tap the bookmark under a post to find it here.|Explore feed topics|Search by text or faculty|No matches|Clear filters|Remove bookmark',
 uk:'Бачиш тільки ти|Збережи на потім|Натисни закладку під дописом, щоб знайти його тут.|Обери тему у стрічці|Пошук за текстом або факультетом|Нічого не знайдено|Скинути фільтри|Вилучити із закладок',
 sk:'Vidíš iba ty|Ulož si na neskôr|Ťukni na záložku pod príspevkom a nájdeš ho tu.|Vyber tému na nástenke|Hľadať text alebo fakultu|Nič sa nenašlo|Zrušiť filtre|Odstrániť z uložených',
 de:'Nur für dich sichtbar|Für später speichern|Tippe unter einem Beitrag auf das Lesezeichen, um ihn hier zu finden.|Themen im Feed|Text oder Fakultät suchen|Keine Treffer|Filter zurücksetzen|Lesezeichen entfernen',
 es:'Solo tú puedes verlo|Guarda para después|Pulsa el marcador bajo una publicación para encontrarla aquí.|Explora por tema|Buscar por texto o facultad|Sin resultados|Quitar filtros|Quitar marcador',
 fr:'Visible par toi uniquement|Garde pour plus tard|Appuie sur le signet sous une publication pour la retrouver ici.|Explorer par thème|Texte ou faculté|Aucun résultat|Effacer les filtres|Retirer le signet',
 pl:'Widoczne tylko dla Ciebie|Zapisz na później|Kliknij zakładkę pod wpisem, aby znaleźć go tutaj.|Wybierz temat|Szukaj tekstu lub wydziału|Brak wyników|Wyczyść filtry|Usuń zakładkę',
 zh:'仅自己可见|收藏帖子|点击帖子下方的书签，即可在此查看。|浏览动态主题|搜索文字或院系|未找到结果|清除筛选|取消收藏'
}
const savedLabel=i=>(savedWords[lang]||savedWords.en).split('|')[i]
let savedQuery='',savedTopic='all'
function bookmarks(rows,tabs){
 const head=`<div class=bookmarkHead><h2>${tabs.saved}</h2>${rows.length?`<b>${rows.length}</b>`:''}</div><small class=bookmarkPrivate><svg class=i viewBox="0 0 24 24" aria-hidden=true><rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>${word('savedPosts')} · ${savedLabel(0)}</small>${shares()?'<small class=retentionNote>'+word('retention')+'</small>':''}`
 if(!rows.length){
  savedQuery='';savedTopic='all'
  return head+`<section class=bookmarkIntro>${blank('saved')}<h3>${savedLabel(1)}</h3><p>${savedLabel(2)}</p>${btn('feed',tabs.feed,'feed','soft')}</section>
  <h3 class=topicTitle>${savedLabel(3)}</h3><div class=topicGrid>${Object.entries(labels()).slice(1).map(([k,v])=>btn('discover:'+k,v,topicIcons[k])).join('')}</div>`
 }
 const counts=Object.entries(labels()).map(([k,v])=>[k,v,k==='all'?rows.length:rows.filter(p=>p.cat===k).length]).filter(x=>x[2])
 if(!counts.some(([k])=>k===savedTopic))savedTopic='all'
 return head+`<input type=search enterkeyhint=search id=bookmarkSearch value="${esc(savedQuery)}" placeholder="${savedLabel(4)}" aria-label="${savedLabel(4)}">
 <div class=chips>${counts.map(([k,v,n])=>btn('savedTopic:'+k,v+' · '+n,topicIcons[k],savedTopic===k?'active':'')).join('')}</div><div id=bookmarkList>${bookmarkResults(rows)}</div>`
}
function bookmarkResults(rows){
 const term=normal(savedQuery.trim())
 return rows.filter(p=>(savedTopic==='all'||p.cat===savedTopic)&&matchesPost(p,term)).map(p=>card(p,term)).join('')||
 `<div class=firstPost>${blank('search')}<h3>${savedLabel(5)}</h3>${btn('clearSaved',savedLabel(6),'refresh','soft')}</div>`
}
document.addEventListener('input',e=>{
 if(e.target.id==='feedSearch'){
  feedQuery=e.target.value
  $('feedResults').innerHTML=resultsFeed()
  loadPhotos()
  return
 }
 if(e.target.id!=='bookmarkSearch')return
 savedQuery=e.target.value
 $('bookmarkList').innerHTML=bookmarkResults(state.posts.filter(p=>p.saved))
 loadPhotos()
})
function rich(text){
 return String(text||'').split(/(https?:\/\/[^\s]+)/gi).map(v=>/^https?:\/\//i.test(v)?webLink(v):esc(v)).join('')
}
function webLink(v){
 let url=v.replace(/[.,;:!?'"»”“]+$/,'')
 if(!url.includes('('))url=url.replace(/[)\].,;:!?'"»”“]+$/,'')
 return link(url,url)+esc(v.slice(url.length))
}
function linkedEvent(p){
 if(!p.eventId)return ''
 const x=state.activities.find(x=>x.id===p.eventId)
 if(!x)return `<small class=linkedMeeting>${word(p.cancelled?'cancelled':'unavailable')}</small>`
 const started=x.start&&examPassed(x),full=x.count>=x.limit
 return `<div class=linkedMeeting><button type=button data-a="event:${x.id}">${x.start?`<span class="stamp ${x.kind}" aria-hidden=true><strong>${new Date(x.start).getDate()}</strong>${new Date(x.start).toLocaleString(lang,{month:'short'})}</span>`:icon('campus')}<span><b>${esc(eventName(x))}</b><small>${[x.start&&boardDate(x),esc(x.place),x.kind==='exam'?msg(29)+' · '+x.count:x.count+'/'+x.limit].filter(Boolean).join(' · ')}${x.updated?' · '+word('updated'):''}</small></span></button>
 ${started||full&&!x.joined?'<small>'+msg(started?28:27)+'</small>':x.joined?chatsOn?btn('im:go:'+x.id,im(40),'bubble','soft'):'✓':btn('attend:'+x.id,x.kind==='exam'?word('examToo'):msg(x.kind==='group'?22:23),'','primary')}</div>`
}
function card(p,term=''){
 const id=p.id,target=postKey().split('/')[1],match=c=>typeof term==='string'&&term&&normal(c.text).includes(term)
 const show=opened.has(id)||postKey().split('/')[0]===id||p.comments.some(match)
 return `<article class=box data-post="${esc(id)}"><div class=who><div>${p.hidden?masked():author(p.who)}<small class=meta>${p.fac} · ${relative(p.at)}${p.edited?' · '+word('updated'):''}</small></div><span class="tag push ${p.cat}">${labels()[p.cat]}</span>${btn('postMenu:'+id,p.reports||'','dots',p.flagged?'dots danger':'dots',t('Více','Подробнее'))}</div><div class=post>${rich(p.text)}</div>${linkedEvent(p)}${pollView(p)}<div class="row foot">${votes(p)+btn('chat:'+id,p.comments.length||'','chat',show?'marked':'',t('Komentáře','Комментарии'))+btn('saves:'+id,'','saved',p.saved?'push marked':'push',p.saved?savedLabel(7):t('Uložit','Сохранить'))}</div>${show?`<div class="replies${justOpened===id?' unfold':''}">`+p.comments.map(c=>`<div data-reply="${esc(c.id)}" class="reply${c.id===target||match(c)?' foundReply':''}"><div class=row>${c.who===null?masked():author(c.who)}${shares()?btn('copyPost:'+id+':'+c.id,'','send','push',word('copyLink')):''}${reportButton('comment',c,id,c.id,'',false)}${state.admin||c.mine?btn('uncomment:'+id+':'+c.id,'','trash',c.mine&&!shares()?'push':'',t('Smazat','Удалить')):''}</div><p>${rich(c.text)}</p></div>`).join('')+`<form class="row replyForm" data-id="${esc(id)}">${avatar(state.name)}<textarea name=text rows=1 required maxlength=600 placeholder="${t('Přidat komentář','Комментировать')}" aria-label="${t('Přidat komentář','Комментировать')}">${esc(replies.get(id)||'')}</textarea>${btn('sendReply','','plane','primary',t('Přidat komentář','Комментировать')).replace('type=button','type=submit')}</form></div>`:''}</article>`
}
let justOpened=''
const replies=new Map()
document.addEventListener('input',e=>{const f=e.target.closest?.('.replyForm');if(f)replies.set(f.dataset.id,e.target.value)})
document.addEventListener('keydown',e=>{
 const f=e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&e.target.closest?.('.replyForm')
 if(f&&matchMedia('(hover: hover)').matches){e.preventDefault();f.requestSubmit()}
})
async function reply(f){
 const id=f.dataset.id,text=f.elements.text.value.trim(),button=f.querySelector('.primary')
 if(!text||button.disabled)return
 button.disabled=true
 if(await refresh({op:'comment',id,text,name:state.name})){replies.delete(id);render();if(document.activeElement===document.body)document.querySelector('[data-a="chat:'+CSS.escape(id)+'"]')?.focus({preventScroll:true})}
 else button.disabled=false
}
// What can be done with a post besides voting lives behind the three dots.
function postMenu(p){
 const a=p.hidden?null:state.authors[p.who]
 popup(esc(a?.name||tr(7)),`<div class=createMenu>${p.mine?btn('editPost:'+p.id,word('editPost'),'pen'):''}${shares()?btn('copyPost:'+p.id,word('copyLink'),'send'):''}${!p.mine?btn('report:post:'+p.id,p.flagged?reportSent[lang]||reportSent.en:t('Nahlásit','Пожаловаться'),'flag',p.flagged?'danger':''):''}${a&&!p.mine?btn('block:'+p.who,bw(0),'ban'):''}${state.admin||p.mine?btn('remove:'+p.id,t('Smazat','Удалить'),'trash','danger'):''}</div>`)
}
const base='https://cuni.primo.exlibrisgroup.com/discovery/'
const lookupLabels={
 cs:'Nedávné|Téma|Hledám články…|Žádné rychlé shody. Zkus celé hledání.|Návrhy nejsou dostupné. Zkus celé hledání.|Návrhy hledání|Všechny výsledky|Autor',
 ru:'Недавнее|Тема|Ищу статьи…|Нет быстрых совпадений. Попробуй полный поиск.|Подсказки недоступны. Попробуй полный поиск.|Подсказки поиска|Все результаты|Автор',
 uk:'Нещодавно|Тема|Шукаю статті…|Немає збігів. Спробуй повний пошук.|Підказки недоступні. Спробуй повний пошук.|Підказки пошуку|Усі результати|Автор',
 en:'Recent|Topic|Finding articles…|No quick matches. Try a full search.|Suggestions unavailable. Try a full search.|Search suggestions|All results|Author',
 sk:'Nedávne|Téma|Hľadám články…|Bez zhôd. Skús celé hľadanie.|Návrhy nie sú dostupné.|Návrhy|Všetky výsledky|Autor',
 de:'Zuletzt|Thema|Suche Artikel…|Keine Vorschläge. Starte die Suche.|Vorschläge nicht verfügbar.|Suchvorschläge|Alle Ergebnisse|Autor',
 es:'Reciente|Tema|Buscando artículos…|Sin coincidencias rápidas.|Sugerencias no disponibles.|Sugerencias|Todos los resultados|Autor',
 fr:'Récent|Sujet|Recherche en cours…|Aucune suggestion.|Suggestions indisponibles.|Suggestions|Tous les résultats|Auteur',
 pl:'Ostatnie|Temat|Szukam artykułów…|Brak podpowiedzi.|Podpowiedzi niedostępne.|Podpowiedzi|Wszystkie wyniki|Autor',
 zh:'最近搜索|主题|正在查找文章…|没有匹配项，请尝试完整搜索。|暂时无法提供建议。|搜索建议|全部结果|作者'
}
const hintLabel=i=>(lookupLabels[lang]||lookupLabels.en).split('|')[i]
const topics=('lingvistika|aplikovaná lingvistika|český jazyk|ruský jazyk|anglický jazyk|výuka cizích jazyků|pedagogika|pedagogická psychologie|speciální pedagogika|psychologie|inkluzivní vzdělávání|didaktika|umělá inteligence|literatura|fonetika|morfologie|dějiny Ruska|Karlova univerzita|právo|medicína|ekonomie|linguistics|applied linguistics|English language teaching|language acquisition|Russian literature|Russian language|English phonetics|education|educational psychology|inclusive education|artificial intelligence|machine learning|social media|mental health|climate change|Charles University|public health|international law|лингвистика|прикладная лингвистика|русский язык|русская литература|русская фонетика|русская грамматика|английский язык|методика преподавания|педагогика|психология|история России|искусственный интеллект|лінгвістика|педагогіка|психологія|українська мова|англійська мова').split('|')
const writers='Jan Amos Komenský|Lev Vygotsky|Лев Выготский|Ferdinand de Saussure|Roman Jakobson|František Čermák|Jiří Černý|Noam Chomsky|Jan Průcha|Jean Piaget|Александр Пушкин|Лев Толстой'.split('|')
let recent=[],closeHints=()=>{}
const catalogCache=new Map(),normal=x=>x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
function remember(q,src,field){
 recent=[{q,src,field},...recent.filter(x=>x.src!==src||x.field!==field||normal(x.q)!==normal(q))].slice(0,12)
}
function attachHints(form){
 const input=form.elements.q,menu=$('catalogMenu'),items=$('catalogItems'),status=$('catalogStatus')
 let timer,controller,revision=0,active=-1,rows=[],composing=false
 function close(){
  revision++;clearTimeout(timer);controller?.abort();active=-1;rows=[]
  input.setAttribute('aria-expanded','false');input.removeAttribute('aria-activedescendant');menu.hidden=true;items.replaceChildren();status.textContent=''
 }
 closeHints=close
 function draw(message){
  status.textContent=message
  menu.hidden=!rows.length&&!message
  input.setAttribute('aria-expanded',String(!menu.hidden))
  items.innerHTML=rows.map((x,i)=>`<div role=option id="hint-${i}" aria-selected="${i===active}" data-index="${i}"><span><b>${esc(x.q)}</b>${x.meta?'<small>'+esc(x.meta)+'</small>':''}</span><small>${esc(x.label)}</small></div>`).join('')
 }
 function choose(i){
  const x=rows[i];if(!x)return
  close()
  if(!x.record){input.value=x.q;form.requestSubmit();return}
  query=input.value.trim();field=+form.elements.field.value;src=form.elements.src.value;page=0
  shelfMode='results';remember(query,src,field);found={single:true,total:1,rows:[x.record]};render()
  $('search').nextElementSibling?.focus({preventScroll:true})
 }
 function update(){
  close()
  const q=input.value.trim(),key=normal(q),f=+form.elements.field.value,source=form.elements.src.value,token=revision
  if(!q||composing||pending||locked)return
  const suggestions=recent.filter(x=>x.src===source&&x.field===f&&normal(x.q).includes(key)).map(x=>({q:x.q,label:hintLabel(0)}))
  if(f!==1){
   const pool=f===2?writers:topics
   const matches=pool.filter(x=>normal(x).includes(key)).sort((a,b)=>Number(normal(b).startsWith(key))-Number(normal(a).startsWith(key)))
   for(const v of matches)if(!suggestions.some(x=>normal(x.q)===normal(v)))suggestions.push({q:v,label:hintLabel(f===2?7:1)})
  }
  rows=suggestions.slice(0,3)
  if(q.length<3){draw('');return}
  const cacheKey=JSON.stringify([source,f,q.toLowerCase()])
  function finish(data){
   if(token!==revision)return
   const seen=new Set()
   for(const x of data){
    if(!x.title||seen.has(x.title))continue
    seen.add(x.title)
    rows.push({q:x.title,record:x,label:source==='uk'?'UKAŽ':'Crossref',meta:[x.author,x.year].filter(Boolean).join(' · ')})
   }
   draw(rows.length?'':hintLabel(3))
  }
  if(catalogCache.has(cacheKey))return finish(catalogCache.get(cacheKey))
  draw(hintLabel(2))
  timer=setTimeout(async()=>{
   controller=new AbortController()
   try{
    const response=await api('/papers?'+new URLSearchParams({q,src:source,field:f,suggest:1}),{signal:controller.signal})
    if(!response.ok)throw Error()
    const result=await response.json()
    if(token!==revision)return
    if(catalogCache.size>=24)catalogCache.delete(catalogCache.keys().next().value)
    catalogCache.set(cacheKey,result.rows);finish(result.rows)
   }catch{if(token===revision)draw(hintLabel(4))}
  },320)
 }
 input.oncompositionstart=()=>{composing=true;close()}
 input.oncompositionend=()=>{composing=false;update()}
 input.oninput=update;input.onfocus=update
 input.onclick=()=>{if(menu.hidden)update()}
 input.onblur=close
 form.onchange=e=>{if(e.target!==input&&input.value.trim())input.focus()}
 items.onpointerdown=e=>{if(e.pointerType==='mouse')e.preventDefault()}
 items.onmousedown=e=>e.preventDefault()
 items.onclick=e=>{const el=e.target.closest('[data-index]');if(el)choose(+el.dataset.index)}
 input.onkeydown=e=>{
  if(e.isComposing||composing)return
  if(e.key==='Escape'&&!menu.hidden){e.preventDefault();close();return}
  if(e.key==='Enter'&&active>=0){e.preventDefault();choose(active);return}
  if(!['ArrowDown','ArrowUp'].includes(e.key))return
  if(menu.hidden)update()
  if(!rows.length)return
  e.preventDefault()
  active=active<0?(e.key==='ArrowDown'?0:rows.length-1):(active+(e.key==='ArrowDown'?1:-1)+rows.length)%rows.length
  for(const item of items.children)item.setAttribute('aria-selected',String(+item.dataset.index===active))
  input.setAttribute('aria-activedescendant','hint-'+active)
  items.children[active].scrollIntoView?.({block:'nearest'})
 }
}

const shelfWords={
 ru:'Моя литература|Вся литература|Без папки|Новая папка|Название папки|Сохранить|Сохранено|В папку|Переименовать|Удалить папку|Статьи останутся во «Всей литературе». Удалить папку?|Убрать из библиотеки|Убрать статью из всех папок и библиотеки?|Такая папка уже есть|Не удалось обновить библиотеку|Повторить|Здесь пока нет статей|Найди статью выше и нажми «Сохранить».|Результаты поиска|Выбери папки или просто сохрани статью в библиотеку.|Лимит библиотеки достигнут|Папки|Создать|Изменить папки|Название, автор или DOI',
 cs:'Moje literatura|Všechny články|Bez složky|Nová složka|Název složky|Uložit|Uloženo|Do složky|Přejmenovat|Smazat složku|Články zůstanou v knihovně. Smazat složku?|Odebrat z knihovny|Odebrat článek ze všech složek a knihovny?|Složka už existuje|Knihovnu se nepodařilo aktualizovat|Zkusit znovu|Zatím žádné články|Najdi článek výše a klikni na Uložit.|Výsledky hledání|Vyber složky nebo ulož článek bez složky.|Knihovna je plná|Složky|Vytvořit|Upravit složky|Název, autor nebo DOI',
 uk:'Моя література|Уся література|Без папки|Нова папка|Назва папки|Зберегти|Збережено|У папку|Перейменувати|Видалити папку|Статті залишаться в бібліотеці. Видалити папку?|Прибрати з бібліотеки|Прибрати статтю з усіх папок і бібліотеки?|Папка вже існує|Не вдалося оновити бібліотеку|Повторити|Тут ще немає статей|Знайди статтю вище й натисни «Зберегти».|Результати пошуку|Вибери папки або збережи статтю без папки.|Досягнуто ліміту|Папки|Створити|Змінити папки|Назва, автор або DOI',
 en:'My library|All papers|Unfiled|New folder|Folder name|Save|Saved|Add to folder|Rename|Delete folder|Papers will stay in your library. Delete folder?|Remove from library|Remove this paper from your library and all folders?|Folder already exists|Could not update library|Retry|No papers here yet|Find a paper above and press Save.|Search results|Choose folders or save directly to your library.|Library limit reached|Folders|Create|Edit folders|Title, author or DOI',
 sk:'Moja literatúra|Všetky články|Bez priečinka|Nový priečinok|Názov priečinka|Uložiť|Uložené|Do priečinka|Premenovať|Zmazať priečinok|Články zostanú v knižnici. Zmazať priečinok?|Odobrať z knižnice|Odobrať článok zo všetkých priečinkov a knižnice?|Priečinok už existuje|Knižnicu sa nepodarilo aktualizovať|Skúsiť znova|Zatiaľ žiadne články|Nájdi článok vyššie a klikni na Uložiť.|Výsledky hľadania|Vyber priečinky alebo ulož článok bez priečinka.|Knižnica je plná|Priečinky|Vytvoriť|Upraviť priečinky|Názov, autor alebo DOI',
 de:'Meine Literatur|Alle Artikel|Ohne Ordner|Neuer Ordner|Ordnername|Speichern|Gespeichert|In Ordner|Umbenennen|Ordner löschen|Die Artikel bleiben in der Bibliothek. Ordner löschen?|Aus der Bibliothek entfernen|Artikel aus allen Ordnern und der Bibliothek entfernen?|Diesen Ordner gibt es schon|Die Bibliothek konnte nicht aktualisiert werden|Noch einmal versuchen|Noch keine Artikel|Such oben einen Artikel und tippe auf Speichern.|Suchergebnisse|Wähle Ordner oder speichere ohne Ordner.|Die Bibliothek ist voll|Ordner|Erstellen|Ordner bearbeiten|Titel, Autor oder DOI',
 es:'Mi biblioteca|Todos los artículos|Sin carpeta|Carpeta nueva|Nombre de la carpeta|Guardar|Guardado|A una carpeta|Cambiar el nombre|Eliminar la carpeta|Los artículos seguirán en la biblioteca. ¿Eliminar la carpeta?|Quitar de la biblioteca|¿Quitar el artículo de todas las carpetas y de la biblioteca?|La carpeta ya existe|No se ha podido actualizar la biblioteca|Reintentar|Aún no hay artículos|Busca un artículo arriba y pulsa Guardar.|Resultados de la búsqueda|Elige carpetas o guarda el artículo sin carpeta.|La biblioteca está llena|Carpetas|Crear|Editar carpetas|Título, autor o DOI',
 fr:'Ma bibliothèque|Tous les articles|Sans dossier|Nouveau dossier|Nom du dossier|Enregistrer|Enregistré|Dans un dossier|Renommer|Supprimer le dossier|Les articles restent dans la bibliothèque. Supprimer le dossier ?|Retirer de la bibliothèque|Retirer l’article de tous les dossiers et de la bibliothèque ?|Ce dossier existe déjà|Impossible de mettre à jour la bibliothèque|Réessayer|Pas encore d’articles|Trouve un article ci-dessus et appuie sur Enregistrer.|Résultats de la recherche|Choisis des dossiers ou enregistre sans dossier.|La bibliothèque est pleine|Dossiers|Créer|Modifier les dossiers|Titre, auteur ou DOI',
 pl:'Moja literatura|Wszystkie artykuły|Bez folderu|Nowy folder|Nazwa folderu|Zapisz|Zapisano|Do folderu|Zmień nazwę|Usuń folder|Artykuły zostaną w bibliotece. Usunąć folder?|Usuń z biblioteki|Usunąć artykuł ze wszystkich folderów i biblioteki?|Taki folder już istnieje|Nie udało się zaktualizować biblioteki|Spróbuj ponownie|Nie ma jeszcze artykułów|Znajdź artykuł powyżej i kliknij Zapisz.|Wyniki wyszukiwania|Wybierz foldery albo zapisz artykuł bez folderu.|Biblioteka jest pełna|Foldery|Utwórz|Edytuj foldery|Tytuł, autor lub DOI',
 zh:'我的文献|全部文献|未归类|新建文件夹|文件夹名称|保存|已保存|加入文件夹|重命名|删除文件夹|文献会保留在文献库中。要删除文件夹吗？|从文献库移除|要从所有文件夹和文献库中移除这篇文献吗？|文件夹已存在|无法更新文献库|重试|还没有文献|在上方找到文献并点击“保存”。|搜索结果|选择文件夹，或直接保存。|文献库已满|文件夹|创建|编辑文件夹|标题、作者或 DOI'
}
const sw=i=>(shelfWords[lang]||shelfWords.en).split('|')[i]
let shelf=null,shelfMode='all',shelfBusy=false,shelfError=false,shelfSession=0
function savedItem(x){
 const doi=(x.doi||'').replace(/^https?:\/\/(?:dx\.)?doi\.org\//i,'').toLowerCase()
 return shelf?.papers.find(p=>x.id&&x.id===p.id||doi&&doi===p.doi.toLowerCase())
}
async function shelfRequest(data){
 if(shelfBusy)return false
 const session=shelfSession
 shelfBusy=true;shelfError=false
 try{
  const response=await api('/shelf',data?{method:'POST',headers:{'Content-Type':'application/json','X-Folio':'1'},body:JSON.stringify(data)}:{})
  const result=await response.json()
  if(session!==shelfSession||locked)return false
  if(!response.ok||!Array.isArray(result.papers)||!Array.isArray(result.folders))throw Error(result.error==='duplicate'?13:response.status===413?20:14)
  shelf=result
  return true
 }catch(e){
  if(session!==shelfSession||locked)return false
  shelfError=true
  const message=sw([13,20].includes(+e.message)?+e.message:14)
  if(modal.open&&$('error'))$('error').textContent=message
  else toast(message)
  return false
 }finally{
  if(session===shelfSession){shelfBusy=false;paintShelf()}
 }
}
function subset(id){return shelf.papers.filter(p=>id==='all'||(id==='loose'?!p.folders.length:p.folders.includes(id)))}
function catalogWait(label){
 return `<div class=catalogWait role=status>${esc(label)}<i class=loadTrack aria-hidden=true></i></div>`
}
function paintShelf(){
 const area=$('shelf'),results=$('paperResults')
 if(!area||!results||locked||tab!=='lib')return
 if(!shelf){area.innerHTML=shelfError?btn('retryShelf',sw(15),'refresh'):catalogWait(sw(0));return}
 const current=shelf.folders.find(f=>f.id===shelfMode)
 if(!current&&!['all','loose','results'].includes(shelfMode))shelfMode='all'
 const folderList=[{name:sw(1),id:'all'},{name:sw(2),id:'loose'},...shelf.folders]
 const active=shelfMode==='results'
 results.hidden=!active
 const title=current?.name||sw(shelfMode==='loose'?2:1)
 $('paperCount').textContent=shelf.papers.length
 $('paperCount').hidden=!shelf.papers.length
 const switcher=found||pending?`<div class=shelfSwitch><button data-a="openFolder:all" aria-pressed="${!active}">${sw(0)}</button><button data-a="openFolder:results" aria-pressed="${active}">${t('Výsledky','Результаты')}</button></div>`:''
 area.innerHTML=switcher+(active?'':`<div class="row shelfTop"><h3>${sw(0)}</h3>${btn('newFolder',sw(3),'add','push soft')}</div>
 <div class=folders>${folderList.map(f=>`<button data-a="openFolder:${f.id}" aria-pressed="${shelfMode===f.id}" title="${esc(f.name)}">${icon('folder')}<span>${subset(f.id).length}</span><b>${esc(f.name)}</b></button>`).join('')}</div>
 <div class="row wrap shelfTitle" ${!current&&!subset(shelfMode).length?'hidden':''}><h3>${esc(title)}</h3>${current?btn('renameFolder',sw(8),'pen','push')+btn('dropFolder','','trash','danger',sw(9)):''}</div><div id=readingList></div>`)
 if(!active){
  const papers=subset(shelfMode)
  $('readingList').innerHTML=(papers.length>1?`<input type=search enterkeyhint=search id=bookFilter placeholder="${sw(24)}" aria-label="${sw(24)}">`:'')+'<div id=bookRows></div>'
  const show=q=>{
   const list=papers.filter(x=>normal([x.title,x.author,x.doi].join(' ')).includes(normal(q.trim())))
   $('bookRows').innerHTML=list.map(x=>paperCard(x,x.key,true)).join('')||`<div class=emptyBooks>${blank(q?'search':'lib')}<h3>${q?msg(31):sw(16)}</h3>${q?btn('clearBookFilter',savedLabel(6),'refresh','soft'):'<p>'+sw(17)+'</p>'+btn('focusCatalog',t('Hledat','Искать'),'search','soft')}</div>`
  }
  show('')
  if($('bookFilter'))$('bookFilter').oninput=e=>show(e.target.value)
 }
 results.querySelectorAll('[data-save]').forEach(node=>{const i=+node.dataset.save;node.innerHTML=saveControl(found.rows[i],i)})
}
function saveControl(x,i){
 const saved=savedItem(x)
 return btn('filePaper:'+i,sw(saved?6:5),'saved',saved?'marked':'soft')
}
function paperUrl(x){
 return x.id?base+'fulldisplay?'+new URLSearchParams({vid:'420CKIS_INST:UKAZ',docid:x.id,context:x.id.startsWith('cdi_')?'PC':'L',tab:'Everything',search_scope:'MyInst_and_CI'}):base+'search?vid=420CKIS_INST:UKAZ&query=any,contains,'+encodeURIComponent(x.doi||x.title)
}
// Only the public citation leaves the private shelf.
function sharePaper(x){
 if(!x)return
 const url=x.doi?'https://doi.org/'+encodeURI(x.doi):paperUrl(x)
 const text=x.title.slice(0,Math.max(0,999-url.length))+'\n'+url
 popup(t('Sdílet','Поделиться'),`<p>${esc(x.title)}</p><div class=createMenu>${btn('paperCopy',word('copyLink'),'send')}${chatsOn?btn('paperChat',word('sendChat'),'bubble'):''}${btn('paperPost',word('announce'),'feed')}</div>`)
 const f=$('dialogform')
 f.onclick=e=>{
  const action=e.target.closest('button')?.dataset.a
  if(!action)return
  e.stopPropagation()
  if(action==='paperCopy')offerCopy(word('copyLink'),esc(x.title),url)
  if(action==='paperPost')create('study',text)
  if(action==='paperChat')chooseChat(text)
 }
}
async function chooseChat(text){
 const f=$('dialogform'),v=await chatCall({op:'list'})
 if(!ok(v)||!modal.open||!f.isConnected)return
 const rows=v.chats.filter(c=>c.state==='open').map(c=>({id:c.id,name:c.kind==='group'?c.name+' · '+c.count:named(v.people[c.who]),group:c.kind==='group'}))
 for(const x of state.activities)if(x.joined&&!x.groupId&&!rows.some(r=>r.id===x.id))rows.push({id:x.id,name:x.title+' · '+x.count,group:true,lazy:true})
 if(!rows.length)return popup(word('sendChat'),`<p>${word('noChats')}</p>`)
 popup(word('sendChat'),`<label>${word('to')}<select name=recipient required><option value="">—</option>${rows.map((r,i)=>`<option value="${i}">${esc(r.name)}</option>`).join('')}</select></label><small id=chatAudience hidden>${word('history')}</small><p class=paperPreview>${rich(text)}</p><button class=primary>${im(15)}</button>`)
 const box=$('dialogform'),pick=box.elements.recipient,button=box.querySelector('.primary')
 pick.onchange=()=>{$('chatAudience').hidden=!rows[pick.value]?.group}
 box.onsubmit=async e=>{
  e.preventDefault()
  const r=rows[pick.value]
  if(!r||button.disabled)return
  button.disabled=pick.disabled=true
  try{
   if(r.lazy&&!ok(await chatCall({op:'open',id:r.id})))return
   if(!box.isConnected||!modal.open)return
   const sent=await chatCall({op:'send',id:r.id,text})
   if(ok(sent)&&box.isConnected&&modal.open)openTalk(r.id)
  }finally{button.disabled=pick.disabled=false}
 }
}
function paperCard(x,i,stored=false){
 const href=paperUrl(x)
 return `<div class=paperCard><h3>${esc(x.title)}</h3><p class=muted>${esc([x.author,x.year].filter(Boolean).join(' · '))}</p>${x.summary?'<details><summary>Abstract</summary>'+esc(x.summary)+'</details>':''}
 ${stored?'<div class=folderTags>'+shelf.folders.filter(f=>x.folders.includes(f.id)).map(f=>btn('openFolder:'+f.id,f.name)).join('')+'</div>':''}
 <div class="row wrap">${link(href,'UKAŽ')} ${x.doi?link('https://doi.org/'+encodeURI(x.doi),'DOI'):''}
 ${stored?btn('editPaper:'+i,sw(23),'folder','push soft paperFolders')+btn('forgetPaper:'+i,'','trash','danger',sw(11)):`<span class=push data-save="${i}">${saveControl(x,i)}</span>`}${btn((stored?'shareSaved:':'share:')+i,'','send','',t('Sdílet','Поделиться'))}</div></div>`
}
function shelfDialog(x,folder){
 const old=x&&savedItem(x)
 const input=`<label>${sw(x?3:4)}<input name=folderName maxlength=60 value="${esc(folder?.name||'')}" ${x?'':'required'}></label>`
 popup(sw(x?old?23:5:folder?8:3),x?`<p><b>${esc(x.title)}</b></p><small>${sw(19)}</small><div class=folderChoices>${shelf.folders.map(f=>`<label><input type=checkbox name=pick value="${f.id}" ${old?.folders.includes(f.id)?'checked':''}>${esc(f.name)}</label>`).join('')}</div>`+input:input,async values=>{
  const form=$('dialogform'),name=values.folderName.trim()
  const data=x?{op:'save',paper:{title:x.title,id:x.id,doi:x.doi,year:x.year,author:x.author},folders:new FormData(form).getAll('pick'),name}:{op:folder?'rename':'create',id:folder?.id,name}
  if(await shelfRequest(data)){
   if(!x&&!folder){shelfMode=shelf.folders[0].id;paintShelf()}
   if($('dialogform')===form)modal.close()
   toast(x?sw(6):name)
  }
 })
 $('dialogform').querySelector('.primary').textContent=sw(!x&&!folder?22:5)
 if(!x)$('dialogform').elements.folderName.focus()
}
async function shelfAction(op,id){
 if(op==='retryShelf'){shelfError=false;paintShelf();return shelfRequest()}
 if(shelfBusy||!shelf){if(!shelfBusy)await shelfRequest();if(!shelf||shelfBusy)return}
 if(op==='openFolder'){shelfMode=id;steady(paintShelf);return}
 if(op==='newFolder')return shelfDialog()
 if(op==='renameFolder')return shelfDialog(null,shelf.folders.find(f=>f.id===shelfMode))
 if(op==='filePaper')return shelfDialog(found.rows[id])
 if(op==='editPaper')return shelfDialog(shelf.papers.find(x=>x.key===id))
 if(op==='dropFolder'&&await ask(sw(10),sw(9)))await shelfRequest({op:'drop',id:shelfMode})
 if(op==='forgetPaper'){
  const x=shelf.papers.find(x=>x.key===id)
  if(x&&await shelfRequest({op:'forget',id}))toast(word('undoPaper'),()=>shelfRequest({op:'save',paper:{title:x.title,id:x.id,doi:x.doi,year:x.year,author:x.author},folders:x.folders.filter(id=>shelf.folders.some(f=>f.id===id))}))
 }
}

function library(){
 const uk=base+'search?'+new URLSearchParams({vid:'420CKIS_INST:UKAZ',tab:'Everything',search_scope:'MyInst_and_CI',query:['any','title','creator'][field]+',contains,'+query,facet:'rtype,include,articles,1'})
 return `<div class=bookmarkHead><h2>${t('Knihovna','Библиотека')}</h2><b id=paperCount hidden></b></div><small class=bookmarkPrivate>${icon('lib')} ${word('papers')} · UKAŽ · Crossref</small><form id=search class=box><div class="row queryRow"><input role=combobox enterkeyhint=search autocomplete=off aria-label="${t('Téma, autor nebo DOI','Тема, автор или DOI')}" aria-autocomplete=list aria-controls=catalogItems aria-expanded=false required ${pending?"disabled":""} name=q maxlength=160 value="${esc(query)}" placeholder="${t('Téma, autor nebo DOI','Тема, автор или DOI')}"><button class=primary aria-label="${t('Hledat','Искать')}" ${pending?'disabled':''}>${icon('search')}<span>${t('Hledat','Искать')}</span></button><div id=catalogMenu hidden><div id=catalogItems role=listbox aria-label="${hintLabel(5)}"></div><div id=catalogStatus role=status></div></div></div><div class=row><select ${pending?"disabled":""} name=field aria-label="${t('Všechna pole','Все поля')}">${[t('Všechna pole','Все поля'),t('Název','Название'),t('Autor','Автор')].map((x,i)=>'<option value='+i+(i===field?' selected':'')+'>'+x+'</option>').join('')}</select><select ${pending?"disabled":""} name=src aria-label="UKAŽ / Crossref"><option value=uk>UKAŽ</option><option value=cross ${src==='cross'?'selected':''}>Crossref</option></select></div></form><div id=shelf></div><div id=paperResults>${query?link(uk,t('Hledat na UKAŽ','Искать в UKAŽ')):''}${pending?catalogWait(hintLabel(2)):found?.error?`<p>${t('Zdroj není dostupný. Vyzkoušej druhý katalog.','Источник не ответил. Выбери другой каталог.')}</p>`:found?(found.instead?`<p class=instead><span>${ew(13)}</span>${btn('askAgain',mz(9),'refresh','soft')}</p>`:'')+(found.single?btn('allPapers',hintLabel(6),'','soft'):`<div class=row>${t('Výsledky','Результаты')} · ${found.total}<span class=push></span>${page?btn('prev','←'):''} ${page+1} ${(page+1)*15<found.total&&page<99?btn('next','→'):''}</div>`)+found.rows.map((x,i)=>paperCard(x,i)).join(''):''}</div>`
}
async function search(){
 if(pending)return
 shelfMode='results';pending=true;render()
 try{const r=await api('/papers?'+new URLSearchParams({q:query,page,src,field}));found=r.ok?await r.json():{error:true}}catch{found={error:true}}
 // UKAŽ did not answer and Crossref did, so the next pages come from there too.
 if(found.instead)src=found.instead

 pending=false;if(!locked&&tab==='lib')render()
}
let feedVersion='',watchController,watchTimer,watchDelay=1000,needsSync=false
function livePage(){
 return !locked&&state?.profile&&['feed','campus','account','saved','lib'].includes(tab)&&!document.hidden&&navigator.onLine!==false
}
function canPaint(){
 return livePage()&&(!modal.open||modal.classList.contains('qrModal'))&&!$('settings')&&!document.activeElement?.matches('input,textarea,select,[contenteditable=true]')&&!window.getSelection()?.toString()
}
function planWatch(delay=needsSync?600:rest('feed')){
 if(livePage()&&sooner(watchDue,delay))return
 clearTimeout(watchTimer);watchDue=0
 if(!livePage()){watchController?.abort();return}
 if(!watchController&&feedVersion){watchTimer=setTimeout(watchChanges,delay);watchDue=Date.now()+delay}
}
async function watchChanges(){
 watchDue=0
 if(!livePage()||watchController||!feedVersion)return
 if(needsSync&&(!canPaint()||busy))return planWatch(600)
 const ctrl=new AbortController(),since=feedVersion
 watchController=ctrl
 const timeout=setTimeout(()=>ctrl.abort(),32000)
 let delay
 try{
  if(!needsSync){
   const res=await api('/changes?quick=1&since='+encodeURIComponent(since),{signal:ctrl.signal})
   if(res.status===401){rememberDestination();location.replace('/');return}
   if(res.status===428)return
   if(!res.ok)throw Error('watch')
   if(res.status===200&&since===feedVersion)needsSync=true
  }
  if(needsSync&&canPaint()&&!busy){
   if(!await refresh(null,true))throw Error('sync')
  }
  watchDelay=1000
 }catch{
  // The next question compares versions again, so the whole feed is not downloaded after every failure.
  if(livePage()){
   delay=watchDelay+Math.random()*500
   watchDelay=Math.min(300000,watchDelay*2)
  }
 }finally{
  clearTimeout(timeout)
  watchController=null
  planWatch(delay)
 }
}
function resumeFeed(){
 if(livePage()){needsSync=true;watchController?.abort()}
 planWatch()
}
document.addEventListener('visibilitychange',resumeFeed)
window.addEventListener('online',resumeFeed)
window.addEventListener('offline',()=>planWatch())
window.addEventListener('pagehide',()=>{clearTimeout(watchTimer);watchDue=0;watchController?.abort()})
window.addEventListener('pageshow',e=>{if(e.persisted)resumeFeed()})
// Why the last request failed.
let trouble=''
async function refresh(a,background=false,soft=false){
 if(busy){
  if(!a)return false
  await busy
  if(busy)return refresh(a,false,soft)
 }
 let release;busy=new Promise(ok=>release=ok)
 trouble=''
 try{
 const r=await api('/feed',a?{method:'POST',headers:{'Content-Type':'application/json','X-Folio':'1'},body:JSON.stringify(a)}:{})
 if(r.status===428)return false
 if(!r.ok){
  const why=(await r.json().catch(()=>({}))).error
  if(why==='banned'){bannedUI();return false}
  throw Object.assign(Error(r.status),{why})
 }
 const fresh=await r.json()
 if(background&&!canPaint())return true
 if(!a&&state&&$('settings'))return true
 feedVersion=r.headers.get('x-feed-version')||''
 needsSync=false
 // People known only from chats keep their page open and their photo loaded.
 for(const x of fresh.blocked||[])known.delete(x.ref)
 const page=location.hash.startsWith('#student/')&&known.get(location.hash.slice(9))
 if(page&&!fresh.authors.some(x=>x.ref===page.ref))fresh.authors.push(page)
 const keep=new Set([...fresh.authors,...fresh.stories,...known.values()].flatMap(i=>[i.photo,i.cover]))
 for(const [id,url] of blobs)if(!keep.has(id)){URL.revokeObjectURL(url);blobs.delete(id)}
 if((!a||soft)&&state&&JSON.stringify(state)===JSON.stringify(fresh))return true
 // Another tap is already on its way, so this answer is older than the screen.
 if(soft&&taps>1)return true
 const anchor=background&&scrollY>100&&[...document.querySelectorAll('article[data-post]')].find(el=>el.getBoundingClientRect().bottom>90)
 const top=anchor&&anchor.getBoundingClientRect().top
 const old=state
 if(['post','comment','organize','attend','befriend'].includes(a?.op))localStorage.folioParticipated='1'
 state=fresh;render();if(!soft)celebrate(a);newFriend(old,a);if(!a&&(personLink()||location.hash==='#lessons'))meet();watchReports();takeSeat()
 if(anchor){
  const next=document.querySelector('article[data-post="'+CSS.escape(anchor.dataset.post)+'"]')
  if(next)window.scrollBy(0,next.getBoundingClientRect().top-top)
 }
 return true
 }catch(e){
 trouble=e.why||e.message
 // The page of a scanned code says itself what went wrong.
 if(background||a?.op==='look')return false
 const s={full:a?.op==='seek'&&word('partnerFull'),authorFull:word('authorFull'),feedFull:word('feedFull'),changed:word('changed'),announced:word('announced'),examDay:word('examDay'),started:msg(28),places:msg(27),code:gw(16),wait:gw(17),photos:gw(18),nick:fw(13),nickBad:fw(15),taken:fw(14),person:ac(3)}[e.why]||(e.message==='422'?wordsRefused[lang]||wordsRefused.en:e.message==='429'&&a?.op==='post'?retention(1):e.message==='409'&&['attend','organize','editActivity'].includes(a?.op)?msg(35):e.message==='429'&&a?.op==='comment'?( {cs:'Limit komentářů',ru:'Достигнут лимит комментариев',uk:'Досягнуто ліміту коментарів',de:'Kommentarlimit erreicht',fr:'Limite de commentaires atteinte',es:'Límite de comentarios alcanzado',pl:'Limit komentarzy',sk:'Limit komentárov',zh:'已达到评论上限'}[lang]||'Comment limit reached')+' (80)': ['400' ,'403','404','413'].includes(e.message)?t('Zkontroluj pole a obrázek.','Проверь поля и изображение.'):e.message==='401'?t('Přihlášení vypršelo. Přihlas se znovu.','Сеанс истёк. Войди снова.'):e.message==='409'?t('Limit pilotu nebo souběžná změna.','Лимит пилота или одновременное изменение.'):t('Nepodařilo se spojit se serverem. Zkus to znovu.','Нет связи с сервером. Попробуй ещё раз.'))
 if(!state)$('main').innerHTML=`<div class=box>${s} ${btn('reload',t('Obnovit','Обновить'))}</div>`
 const place=$('error')
 if(place&&(modal.open||!modal.contains(place)))place.textContent=s;else toast(s)
 if(e.why==='code')$('settings')?.elements.invite?.focus()
 return false
 }finally{busy=false;release();planWatch()}
}
const modal=$('modal')
// Safari takes a closed window off the screen at once. There a still copy of it plays the way out.
const partsAlone=!!window.CSS?.supports&&!CSS.supports('overlay','auto')
function part(box){
 if(!box.open||reduce.matches||!box.animate)return
 const at=box.getBoundingClientRect(),shade=document.createElement('div'),copy=box.cloneNode(true)
 const menu=box.matches('.quickMenu')&&copy.querySelector('form'),sheet=innerWidth<=600&&!box.matches('.studioModal,.asking,.quickMenu')
 shade.className='parting';shade.inert=true;shade.setAttribute('aria-hidden','true')
 shade.style.background=getComputedStyle(box,'::backdrop').backgroundColor
 Object.assign(copy.style,{position:'fixed',margin:0,inset:'auto',left:at.x+'px',top:at.y+'px',width:at.width+'px',height:at.height+'px',maxWidth:'none',maxHeight:'none',transform:'none'})
 shade.append(copy);document.body.append(shade);copy.scrollTop=box.scrollTop
 const go={duration:260,easing:'cubic-bezier(.32,.72,0,1)',fill:'forwards'}
 shade.animate({backgroundColor:'transparent'},go)
 if(menu)menu.animate({transform:'scale(.4)',opacity:0},go)
 copy.animate(sheet?{transform:`translateY(${innerHeight-at.y}px)`}:{opacity:0,transform:menu?'none':'translateY(10px) scale(.98)'},go)
 setTimeout(()=>shade.remove(),280)
}
function gentle(box){
 if(!partsAlone)return
 const shut=box.close
 box.close=(...a)=>{part(box);shut.apply(box,a)}
}
gentle(modal)
const sceneArt=document.querySelector('#folioLaunch>svg')?.outerHTML||''
// The window leaves with a movement, so its content waits until it is gone.
function emptyModal(){if(!modal.open){modal.replaceChildren();modal.className='';modal.onkeydown=null}}
modal.addEventListener('close',()=>{modal.dataset.draft='';clearTimeout(storyTimer);if(canLeave&&!reduce.matches)setTimeout(emptyModal,280);else emptyModal()})
modal.addEventListener('click',e=>{if(e.target===modal&&!modal.querySelector('textarea,input'))modal.close()})
// A half-written text does not vanish with one careless swipe.
const draftWords={
 ru:'Удалить черновик? Текст не сохранится.|Удалить черновик|Продолжить',
 cs:'Zahodit koncept? Text se neuloží.|Zahodit koncept|Pokračovat v psaní',
 uk:'Видалити чернетку? Текст не збережеться.|Видалити чернетку|Писати далі',
 en:'Discard this draft? The text will not be saved.|Discard draft|Keep writing',
 sk:'Zahodiť koncept? Text sa neuloží.|Zahodiť koncept|Písať ďalej',
 de:'Entwurf verwerfen? Der Text wird nicht gespeichert.|Entwurf verwerfen|Weiterschreiben',
 es:'¿Descartar el borrador? El texto no se guardará.|Descartar borrador|Seguir escribiendo',
 fr:'Supprimer ce brouillon ? Le texte ne sera pas enregistré.|Supprimer le brouillon|Continuer',
 pl:'Odrzucić szkic? Tekst nie zostanie zapisany.|Odrzuć szkic|Pisz dalej',
 zh:'放弃草稿？文字不会保存。|放弃草稿|继续编辑'
}
const unsaved=()=>modal.open&&modal.dataset.draft==='1'&&[...modal.querySelectorAll('textarea,input:not([type=radio],[type=checkbox],[type=file],[type=search],[readonly])')].some(f=>f.value.trim()&&f.value!==f.defaultValue)
async function leaveModal(){
 if(unsaved()&&!await ask(...(draftWords[lang]||draftWords.en).split('|')))return
 modal.close()
}
// The same care for a profile that was changed but not saved yet.
const editWords={
 ru:'Выйти без сохранения? Изменения профиля пропадут.|Не сохранять|Продолжить',
 cs:'Odejít bez uložení? Změny v profilu se ztratí.|Neukládat|Pokračovat v úpravách',
 uk:'Вийти без збереження? Зміни профілю пропадуть.|Не зберігати|Продовжити',
 en:'Leave without saving? Your profile changes will be lost.|Don’t save|Keep editing',
 sk:'Odísť bez uloženia? Zmeny v profile sa stratia.|Neuložiť|Pokračovať v úpravách',
 de:'Ohne Speichern verlassen? Die Änderungen am Profil gehen verloren.|Nicht speichern|Weiter bearbeiten',
 es:'¿Salir sin guardar? Se perderán los cambios del perfil.|No guardar|Seguir editando',
 fr:'Quitter sans enregistrer ? Les changements du profil seront perdus.|Ne pas enregistrer|Continuer',
 pl:'Wyjść bez zapisywania? Zmiany w profilu przepadną.|Nie zapisuj|Edytuj dalej',
 zh:'不保存就离开？个人资料的更改会丢失。|不保存|继续编辑'
}
const leaving=['feed','campus','exams','credits','semester','courses','course','week','saved','lib','account','more','chats','event','person','launchCreate']
function edited(){
 const f=$('settings')
 if(!f||!state?.profile)return false
 return f.dataset.edited==='1'||f.newPhoto!==undefined||[...f.elements].some(x=>x.type==='checkbox'?x.checked!==x.defaultChecked:x.matches('select')?[...x.options].some(o=>o.selected!==o.defaultSelected):x.matches('input,textarea')&&x.type!=='file'&&x.value!==x.defaultValue)
}
const dropEdits=()=>ask(...editWords[lang].split('|'))
addEventListener('beforeunload',e=>{if(unsaved()||edited())e.preventDefault()})
modal.addEventListener('cancel',e=>{if(unsaved()){e.preventDefault();leaveModal()}})
// On a phone the window can be pulled down by its title or thrown away with a quick swipe.
let pull=null
modal.addEventListener('pointerdown',e=>{
 if(innerWidth>600||!(e.target===modal||e.target.closest('dialog>.row:first-child,.storyview'))||e.target.closest('button')||modal.matches('.studioModal,.quickMenu'))return
 pull={y:e.clientY,at:Date.now(),d:0,id:e.pointerId}
})
modal.addEventListener('pointermove',e=>{
 if(pull?.id!==e.pointerId)return
 pull.d=Math.max(0,e.clientY-pull.y)
 if(pull.d>6){modal.setPointerCapture?.(e.pointerId);modal.style.transition='none';modal.style.transform=`translateY(${pull.d}px)`}
})
for(const end of ['pointerup','pointercancel'])modal.addEventListener(end,()=>{
 if(!pull)return
 const gone=end==='pointerup'&&(pull.d>120||pull.d>30&&pull.d/(Date.now()-pull.at)>.6)
 pull=null
 if(gone)leaveModal()
 modal.style.transition=modal.style.transform=''
})
function mediaPick(name,hint){
 const caption=({cs:'Přidat fotku',ru:'Добавить фото',en:'Add photo',uk:'Додати фото',sk:'Pridať fotku',de:'Foto hinzufügen',es:'Añadir foto',fr:'Ajouter une photo',pl:'Dodaj zdjęcie',zh:'添加照片'})[lang]
 return `<label class=mediaPick><svg viewBox="0 0 24 24" aria-hidden=true><rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="9" cy="9" r="2"/><path d="M3 17l5-4 4 3 4-5 5 5"/></svg><span>${caption}<small aria-live=polite>${hint}</small></span><input type=file name="${name}" aria-label="${caption}" accept="image/png,image/jpeg,image/webp"></label>`
}
const closeButton=label=>`<button type=button data-a=close class=push title="${label}" aria-label="${label}">${icon('cross')}</button>`
function popup(title,body,save){
 modal.className='';modal.dataset.draft=save?'1':''
 modal.innerHTML=`<div class=row><h2 tabindex=-1 autofocus>${title}</h2>${closeButton(({cs:'Zavřít',ru:'Закрыть',uk:'Закрити',sk:'Zavrieť',de:'Schließen',es:'Cerrar',fr:'Fermer',pl:'Zamknij',zh:'关闭'})[lang]||'Close')}</div><form id=dialogform>${body}<p id=error></p>${save?'<button class=primary>'+t('Uložit','Сохранить')+'</button>':''}</form>`
 for(const input of modal.querySelectorAll('.mediaPick input')){
  const label=input.parentElement.querySelector('small'),hint=label.textContent
  input.addEventListener('change',()=>{label.textContent=input.files[0]?.name||hint})
 }
 modal.setAttribute('aria-labelledby','popupTitle')
 modal.querySelector('h2').id='popupTitle'
 modal.showModal()
 $('dialogform').onsubmit=async e=>{
 e.preventDefault();if(!save)return
 const f=e.currentTarget,button=f.querySelector('.primary')
 for(const field of f.querySelectorAll('textarea[required],input[required]')){if(!field.value.trim()){field.value='';field.reportValidity();return}}
 button.disabled=true
 try{const values=Object.fromEntries(new FormData(f))
 const a=await save(values);if(a&&await refresh(a)){modal.close();if(a.op==='organize'){
  choice='mine';needle=''
  if(eventKey()||tab!=='campus')visit('campus',state.activities.find(x=>x.mine)?.id)
  else{board();$('findActivity')?.scrollIntoView?.({block:'center'})}
 }if(a.op==='post'){feedQuery='';ranking='new';if(scope&&scope!==state.profile.home)scope='uk';if(tab==='account'){friendsOpen=false;privatePosts=!!a.hidden;render();scrollTo(0,0)}else{if(tab==='feed'&&!postKey()){cat='all';render()}visit('feed')}}}}
 catch{$('error').textContent=t('Zkontroluj pole a obrázek.','Проверь поля и изображение.')}
 finally{button.disabled=false}
 }
}
function nickname(){return `<label>${t('Přezdívka v komunitě','Имя в сообществе')}<input name=name maxlength=36 required pattern=".*\\S.*" value="${esc(state.name)}"></label>`}
function create(category,text='',poll=false,meeting=null){
 popup(t('Nový příspěvek','Новая публикация'),`<p><b>${state.profile.home} · ${faculties[state.profile.home]}</b></p>${meeting?`<input type=hidden name=cat value=events><strong>${esc(eventName(meeting))}</strong><small>${[meeting.start&&boardDate(meeting),esc(meeting.place),word('hostVisible')].filter(Boolean).join(' · ')}</small>`:`<div class=topics role=radiogroup>${Object.entries(labels()).slice(1).map(([k,v],i)=>`<label class="topic tone-${k}"><input type=radio name=cat value=${k} ${category===k||!i?'checked':''}>${v}</label>`).join('')}</div><div id=offerPlan hidden>${btn('convertEvent',word('withSignup'),'campus','soft')}<small>${word('hostVisible')}</small></div>`}<label>${t('Text příspěvku','Текст поста')}<textarea required name=text maxlength=2400>${esc(text)}</textarea></label>${meeting?'':pollFields(poll)}<small>${shares()?t('Uvidí ho všichni s přístupem k pilotu.','Увидят все участники пилота.')+' '+word('retention'):word('local')}</small>`,v=>{
 const options=[v.answer0,v.answer1,v.answer2,v.answer3].map(x=>(x||'').trim()).filter(Boolean)
 if($('usePoll')?.checked&&(options.length<2||new Set(options.map(x=>x.toLowerCase())).size!==options.length)){$('error').textContent=tr(12);return}
 return {name:state.name,op:'post',text:v.text,cat:v.cat,hidden:v.mask==='on',eventId:meeting?.id,multiple:v.multiple==='on',options:$('usePoll')?.checked?options:undefined}
 })
 if(!meeting){
  const form=$('dialogform')
  form.onchange=form.oninput=()=>{
   $('optionsBlock').hidden=!$('usePoll').checked
   $('offerPlan').hidden=form.elements.cat.value!=='events'||$('usePoll').checked||form.elements.text.value.length>800||form.elements.mask.checked
  }
  form.onchange()
 }
 $('dialogform').querySelector('.primary').textContent=tr(15)
}
async function image(file){
 if(file.size>10000000)throw Error()
 const im=await createImageBitmap(file),c=document.createElement('canvas'),s=Math.min(1,1200/im.width,720/im.height)
 c.width=im.width*s;c.height=im.height*s;c.getContext('2d').drawImage(im,0,0,c.width,c.height);im.close()
 for(let n of [.83,.65,.42,.25]){const data=c.toDataURL('image/jpeg',n);if(data.length<415000)return data}throw Error()
}
function editBanner(){
 const b=state.banner||{}
 popup(t('Banner na nástěnce','Баннер в ленте'),`<label>${t('Nadpis','Заголовок')}<input name=title required maxlength=80 value="${esc(b.title)}"></label><label>${t('Popis','Описание')}<input name=text maxlength=145 value="${esc(b.text)}"></label><label>URL · https://<input type=url name=href pattern="https://.+" maxlength=500 value="${esc(b.href)}"></label>${mediaPick('file',t('Obrázek do 10 MB','Изображение до 10 МБ'))}${b.pic?'<label><input style="width:auto" type=checkbox name=drop> '+t('Bez obrázku','Убрать картинку')+'</label>':''}${state.banner?btn('reset',t('Obnovit původní','Вернуть стандартный'),'','danger'):''}`,async v=>({op:'banner',title:v.title,text:v.text,href:v.href,pic:v.drop?'':v.file.size?await image(v.file):b.pic||''}))
}
$('profile').dataset.a='account'
$('lang').onchange=()=>{
 const f=$('settings'),old=f?{invite:f.elements.invite?.value,newPhoto:f.newPhoto,bio:f.elements.bio.value,social:socials(f),showLinks:$('socials').open,expanded:$('options').open,home:f.elements.namedItem("home").value,name:f.elements.namedItem("name").value,follow:new FormData(f).getAll("follow")}:null,touched=edited()
 lang=$('lang').value;localStorage.folioLang=lang;languageNames();document.documentElement.lang=lang;$('note').textContent='';if(locked)return lockUI();render()
 if(old){settings(old);if(touched)$('settings').dataset.edited='1'}
}
const exitWords={ru:'Выйти из аккаунта на этом устройстве?',cs:'Odhlásit se na tomto zařízení?',uk:'Вийти з акаунта на цьому пристрої?',en:'Sign out on this device?',sk:'Odhlásiť sa na tomto zariadení?',de:'Auf diesem Gerät abmelden?',es:'¿Cerrar la sesión en este dispositivo?',fr:'Se déconnecter sur cet appareil ?',pl:'Wylogować się na tym urządzeniu?',zh:'要在此设备上退出登录吗？'}
document.addEventListener('submit',async e=>{
 if(e.target.matches?.('.replyForm')){e.preventDefault();return reply(e.target)}
 if(e.target.matches?.('form.prefLogout')){
  e.preventDefault()
  const {action}=e.target
  if(state&&!await ask(exitWords[lang],pref(5)))return
  if(!state?.profile)rememberDestination()
  // The private link of SIS leaves together with its owner.
  else localStorage.removeItem(sisLinkKey())
  const label=({cs:'Odhlašování z účtu…',ru:'Выход из аккаунта…',uk:'Вихід з акаунта…',en:'Signing out…',sk:'Odhlasovanie z účtu…',de:'Abmeldung läuft…',es:'Cerrando sesión…',fr:'Déconnexion…',pl:'Wylogowywanie…',zh:'正在退出登录…'})[lang]
  watchController?.abort()
  sessionStorage.removeItem('folioProof')
  document.body.innerHTML=`<div id="folioLaunch" role="status"><div class="brand"><img src="/192.png?v=dialog1" alt=""><b>Folio <span>Campus</span></b><p style="margin:12px 0 0;color:var(--accent);font-weight:600">${label}</p><i class="loadTrack" role="progressbar" aria-label="${label}"></i></div>${sceneArt}</div>`
  fetch(action,{method:'POST',credentials:'same-origin',headers:{accept:'application/json'}}).finally(()=>location.replace('/'))
  return
 }
 if(e.target.id!=='search')return
 e.preventDefault();if(pending)return;if(!e.target.elements.q.value.trim()){e.target.elements.q.value='';e.target.reportValidity();return}
 const f=new FormData(e.target);query=f.get('q').trim();field=+f.get('field');src=f.get('src');page=0;remember(query,src,field);search()
})
document.addEventListener('click',async e=>{
 const action=e.target.closest('[data-a]')?.dataset.a;if(!action)return
 const [op,id,cid]=action.split(':')
 if(op==='reload'){held=null;if(state?.profile&&tab==='feed')render();return refresh()}
 if(op==='close')return leaveModal()
 if(op==='undo'){const back=takeBack;toast('');back?.();return settle()}
 if(!state)return
 if(op==='resetDemo'&&!shares()){
  if(await ask(word('resetCheck'),word('resetDemo'))){const res=await api('/reset',{method:'POST'});if(res.ok)leaveAccount()}
  return
 }
 if(!state.profile&&op!=='install')return
 if(leaving.includes(op)&&edited()&&!await dropEdits())return
 if(['openFolder','newFolder','renameFolder','dropFolder','editPaper','forgetPaper','filePaper','retryShelf'].includes(op))return shelfAction(op,id)
 if(op==='discover'){scope='uk';visit('feed','',id);return}
 if(op==='everywhere'){scope=localStorage.folioScope='uk';render();return}
 if(op==='focusCatalog'){$('search').elements.q.focus();$('search').elements.q.select();return}
 if(op==='clearBookFilter'){const field=$('bookFilter');field.value='';field.dispatchEvent(new Event('input'));field.focus();return}
 if(op==='myFaculty'){choice='all';needle=state.profile.home;return visit('campus')}
 if(op==='replies')return repliesPanel()
 if(op==='readReply'){modal.close();return visit('feed',id+'/'+cid)}
 if(op==='clearFeed'){feedQuery='';cat='all';render();$('feedSearch')?.focus();return}
 if(op==='clearSaved'){savedQuery='';savedTopic='all';render();$('bookmarkSearch')?.focus();return}
 if(op==='savedTopic')return glide('.chips',()=>{savedTopic=id;render()},'#bookmarkList>*')
 if(op==='launchCreate'){
  popup(t('Nový příspěvek','Новая публикация'),`<div class=createMenu>${btn('create',t('Text příspěvku','Текст поста'),'pen')}${btn('poll',tr(3),'poll')}${btn('story',w(5),'camera')}${btn('plan:exam',word('examTake'),'exam')}${btn('campus',msg(1),'campus')}</div>`)
  modal.classList.add('quickMenu')
  return
 }
 if(e.target.closest('.createMenu')){
  if(op==='campus')modal.close()
  else queueMicrotask(()=>{modal.scrollTop=0;modal.querySelector('textarea[name=text], [data-a=close]')?.focus({preventScroll:true})})
 }
 if(op==='poll')return create(cat,'',true)
 if(op==='ballot')return tap({op,id,option:Number(cid)})
 if(['likes','down','saves'].includes(op))return tap({op,id})
 if(op==='sendReply')return
 if(op==='announce'){
  const prior=state.posts.find(p=>p.eventId===id)
  if(prior)return visit('feed',prior.id)
  const x=state.activities.find(x=>x.id===id)
  if(x)return create('events',word('joinUs'),false,x)
  return
 }
 if(op==='convertEvent')return plan('event',null,null,$('dialogform').elements.text.value)
 if(op==='editPost'){
  const p=state.posts.find(p=>p.id===id&&p.mine)
  if(p)popup(word('editPost'),`<label>${t('Text příspěvku','Текст поста')}<textarea name=text maxlength=2400 required>${esc(p.text)}</textarea></label>`,v=>({op:'editPost',id,text:v.text,revision:p.edited||p.at}))
  return
 }
 if(op==='copyPost')return offerCopy(word('copyLink'),t('Uvidí ho všichni s přístupem k pilotu.','Увидят все участники пилота.'),location.origin+'/#post/'+id+(cid?'/'+cid:''))
 if(op==='postMenu')return postMenu(state.posts.find(p=>p.id===id))
 if(op==='remove')modal.close()
 if(op==='plan')return plan(id)
 if(op==='schedule')return plan('study',null,state.activities.find(x=>x.id===id))
 if(op==='event'){if(modal.open)modal.close();visit('campus',id);refresh();return}
 if(['befriend','unfriend','refuse','unask'].includes(op))return friendAction(op,+id)
 if(op==='meet')return meet()
 if(op==='myCode')return myCode(id)
 if(op==='nick')return editNick()
 if(op==='scan')return scanCode()
 if(op==='findFriend')return pickPeople(fw(20),false,ref=>chatAction('person',ref))
 if(op==='shareEvent')return shareEvent(state.activities.find(x=>x.id===id))
 if(op==='editEvent'){const x=state.activities.find(x=>x.id===id);return plan(x.kind,x)}
 if(op==='menza')return openMenza()
 if(op==='lessons')return openLessons()
 if(op.startsWith('exam'))return examAction(op,id,cid)
 if(op==='credits')return visit('campus','credits')
 if(op.startsWith('semester'))return semesterAction(op,id,cid)
 if(op.startsWith('course')||op==='seek'||op==='unseek')return courseAction(op,id,cid)
 if(op.startsWith('credit'))return creditAction(op,id,cid)
 if(op.startsWith('week')||op.startsWith('task'))return weekAction(op,id,cid)
 if(op.startsWith('changes'))return changesAction(op)
 if(['lessonDay','lessonForm','lessonExam','lessonGroup','renewLessons','dropLessons'].includes(op))return lessonAction(op,id)
 if(op==='menzaDay'){menzaDay=id;return steady(paintMenza)}
 if(op==='calendar')return addToCalendar(state.activities.find(x=>x.id===id))
 if(op==='resetBoard'){choice='all';needle='';board();$('findActivity').focus();return}
 if(op==='filterBoard'){
  return glide('.boardTabs',()=>{
   choice=id
   for(const button of document.querySelectorAll('.boardTabs button'))button.setAttribute('aria-pressed',String(button.dataset.a===action))
   listBoard()
  },'#resultsBoard>*')
 }
 if(['attend','withdraw','cancelActivity'].includes(op)){
  const meeting=state.activities.find(x=>x.id===id)
  if(op==='cancelActivity'){
   const archive=meeting?.kind==='group'&&meeting.mine
   if(!await ask(archive?word('archiveHint'):msg(34),archive?word('archive'):bare(msg(34)),im(37)))return
  }
  if(op==='attend'&&meeting?.start&&examPassed(meeting)){render();toast(msg(28));return}
  if(!await refresh({op,id})){await refresh();render()}
  return
 }
 if(op==='changeCover'&&tab==='account'&&state.authors[accountIndex()]?.mine)return changeCover()
 if(op==='myPosts'){privatePosts=id==='private';friendsOpen=id==='friends';steady(accountPage);return rise(document.querySelectorAll('.userTabs~*'))}
 if(['feed','campus','saved','lib','account','more','chats'].includes(op)){if(op==='lib'&&tab!=='lib'&&shelf&&!shelfBusy)shelfRequest();
  const about=e.target.closest('#profile')?waiting():'',shown=visit(op,'','all',about==='asks')
  if(tab==='account'||tab==='campus'||tab==='feed'||tab==='saved')refresh()
  const loaded=(tab==='more'||about==='reports')&&loadChatReports()
  if(about!=='reports'&&about!=='notes')return
  await Promise.all([shown,loaded])
  if(tab===op&&!modal.open)about==='notes'?noteList():reportList()
  return
 }
 if(op==='im')return chatAction(id,cid)
 if(op==='prefEdit'){
  fromPrefs=true;fromAccount=false;tab='profile'
  return turn(()=>{
   render()
   const block=$(id)
   block.open=true;block.querySelector('summary').focus({preventScroll:true})
   block.scrollIntoView?.({block:'center',behavior:'instant'})
  })
 }
 if(op==='profile'){fromAccount=tab==='account';fromPrefs=tab==='more';if(location.hash==='#campus'||eventKey())history.pushState(null,'',location.pathname+location.search);tab='profile';return turn(()=>{render();scrollTo(0,0)})}
 if(op==='person')return showPerson(+id)
 if(op==='editself'){fromPrefs=false;if(location.hash==='#campus'||eventKey())history.pushState(null,'',location.pathname+location.search);modal.close();tab='profile';return turn(()=>{render();scrollTo(0,0)})}
 if(op==='story')return composeStory()
 if(op==='watch')return showStory(id)
 if(op==='unstory'){if(await ask(t('Opravdu smazat?','Удалить безвозвратно?'),t('Smazat','Удалить'))&&await refresh({op,id}))modal.close();return}
 if(op==='begin'||op==='lock')return factor(op)
 if(op==='disable'){
  popup(w(10)+' · 2FA',codeInput(false)+`<button class=primary>${w(10)}</button>`)
  $('dialogform').onsubmit=e=>{e.preventDefault();factor('disable',new FormData(e.target).get('code'))}
  return
 }
 if(['pick','clearphoto'].includes(op))return
 if(op==='revokeOthers')return endOthers()
 if(op==='deleteAccount')return deleteAccount()
 if(op==='block')return blockPerson(+id)
 if(op==='blocked')return blockedList()
 if(op==='keys')return keysBox()
 if(op==='serverCopy')return serverCopy()
 if(op==='dropKey')return dropKey(id)
 if(op==='invites')return invites(id)
 if(op==='closedList')return bannedList()
 if(op==='unban'){if(await refresh({op,key:id}))state.banned?.length?bannedList():modal.close();return}
 if(op==='banUser'){const a=state.authors[+id];if(a&&await banPerson({ref:a.ref}))visit('feed');return}
 if(op==='ban'){
  const [item,sub]=(cid||'').split('/')
  if(await banPerson(id==='ref'?{ref:cid}:{kind:id,id:item,cid:sub})){await loadChatReports();reportList()}
  return
 }
 if(op==='feedback')return writeNote()
 if(op==='notes')return noteList()
 if(op==='noted'){if(await refresh({op,id}))noteList();return}
 if(op==='hello'){localStorage.folioHello='1';render();return}
 if(op==='reports')return loadChatReports().then(reportList)
 if(op==='dismiss'||op==='punish')return judge(op,id,cid)
 if(op==='report'){
  const story=id==='story',sub=action.split(':')[3]
  if(id==='post')modal.close()
  if(await refresh({op,kind:id,id:cid,cid:sub})){
   if(story)showStory(cid)
   const post=state.posts.find(x=>x.id===cid),row=story?null:id==='event'?state.activities.find(x=>x.id===cid):id==='partner'?state.partners.find(x=>x.id===cid):id==='post'?post:post?.comments.find(c=>c.id===sub)
   if(row)toast((row.flagged?reportSent:reportBack)[lang])
  }
  return
 }
 if(op==='unblock'){if(await refresh({op,ref:id}))state.blocked.length?blockedList():modal.close();return}
 if(op==='banner')return editBanner()
 if(op==='reset'){if(await refresh({op:'banner',clear:true}))modal.close();return}
 if(op==='install')return popup(t('Přidat na plochu','Добавить на экран'),`<div class=appLinks>${[['Android','Android.apk'],['Mac','Mac.dmg'],['Windows','Windows-Setup.exe']].map(([name,file])=>`<a class=soft href="${downloads}${file}" target=_blank rel="noopener noreferrer">${icon('device')}${name}</a>`).join('')}</div><b>iPhone · Safari</b><p>${t('Sdílet → Přidat na plochu','Поделиться → На экран «Домой»')}</p><b>Android · Chrome</b><p>${t('Menu → Přidat na plochu','Меню → Добавить на главный экран')}</p><b>Windows · Edge</b><p>${t('Aplikace → Nainstalovat tento web jako aplikaci','Приложения → Установить этот сайт как приложение')}</p><input readonly value="${esc(location.origin)}">`)
 if(op==='cat')return glide('.chips',()=>{cat=id;render()},'.feedBar~*')
 if(op==='create')return create(cat)
 if(op==='idea')return create(id,id==='study'?t('Hledám parťáky na přípravu k zápočtu z ','Ищу компанию для подготовки к зачёту по '):t('Zveme vás na ','Приглашаем на '))
 if(op==='askAgain'){src='uk';page=0;return search()}
 if(op==='allPapers'){page=0;return search()}
 if(op==='share'||op==='shareSaved')return sharePaper(op==='share'?found.rows[id]:shelf.papers.find(x=>x.key===id))
 if(op==='next'||op==='prev'){if(!pending)page+=op==='next'?1:-1;scrollTo(0,0);return search()}
 if(op==='chat'){if(postKey())return document.querySelector('.replyForm textarea')?.focus();justOpened='';if(opened.has(id))opened.delete(id);else{opened.add(id);justOpened=id;readReplies(state.posts.find(p=>p.id===id))}render();if(justOpened)document.querySelector('article[data-post="'+CSS.escape(id)+'"] .replyForm')?.scrollIntoView?.({block:'nearest',behavior:reduce.matches?'auto':'smooth'});justOpened='';return}
 if(['remove','uncomment'].includes(op)&&!await ask(t('Opravdu smazat?','Удалить безвозвратно?'),t('Smazat','Удалить')))return
 await refresh({op,id,cid})
})
// On iPhone a pressed button answers to the finger only when the page listens to touches.
addEventListener('touchstart',()=>{},{passive:true})
// A swipe back in the browser already moves the page, so it is not moved twice.
window.addEventListener('popstate',e=>{ownMove=!!e.hasUAVisualTransition})
// The browser would move the old page to the scroll of the new one before the glide starts.
history.scrollRestoration='manual'
let letGo=false
window.addEventListener('hashchange',async e=>{
 if(!state?.profile)return
 const draft=unsaved()
 if(!letGo&&e.oldURL&&(draft||edited())){
  // The address returns to the page with the text, and the person decides.
  history.pushState(null,'',e.oldURL);ownMove=false
  if(draft)await leaveModal()
  if(draft?!modal.open:await dropEdits()){letGo=true;history.back()}
  return
 }
 letGo=false
 if(e.oldURL)spots.set(new URL(e.oldURL).hash,scrollY)
 tab=route();privatePosts=friendsOpen=false;if(modal.open)modal.close()
 const draw=()=>{render();scrollTo(0,spots.get(location.hash)||0);meet()}
 ownMove?draw():turn(draw,true)
 ownMove=false
})
navigator.serviceWorker?.addEventListener?.('message',e=>fromAlert(e.data?.chat,e.data?.lessons?'#lessons':e.data?.open))
// The app bundles remove the next line, so it stays a single line.
if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js').catch(()=>{})
refresh()
setInterval(()=>{if(canPaint()&&!busy)refresh(null,true)},180000)
}

