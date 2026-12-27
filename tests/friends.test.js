import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createHmac,randomUUID} from 'node:crypto'
import {JSDOM} from 'jsdom'
import './redis-mock.mjs'
import api from '../api/campus.js'
import app from '../lib/app.js'
import {bucket} from '../lib/storage.js'

const origin='https://folio-campus.vercel.app',files=new Map()
Object.assign(process.env,{FOLIO_SESSION_KEY:randomUUID(),FOLIO_TOTP_KEY:Buffer.alloc(32,1).toString('base64'),BLOB_READ_WRITE_TOKEN:'mock',FOLIO_ADMIN_ID:'boss'})
bucket.get=async k=>files.get(k)??null
bucket.put=async(k,body)=>{const file={etag:randomUUID(),body,json:async()=>JSON.parse(body)};files.set(k,file);return file}
bucket.delete=async()=>{}
const session=uid=>{const raw=Buffer.from(JSON.stringify({uid,exp:Date.now()+3600000})).toString('base64url');return '__Host-folio='+raw+'.'+createHmac('sha256',process.env.FOLIO_SESSION_KEY).update('folio'+raw).digest('base64url')}
const call=(uid,body,path='/feed')=>api.fetch(new Request(origin+'/api/campus?op=app&path='+encodeURIComponent(path),{method:body?'POST':'GET',headers:{cookie:session(uid),origin,'x-folio':'1','content-type':'application/json'},body:body?JSON.stringify(body):undefined}))
const run=async(uid,body,path)=>{const r=await call(uid,body,path);assert.equal(r.status,200,JSON.stringify(body));return r.json()}
const fails=async(uid,body,status,error)=>{const r=await call(uid,body);assert.equal(r.status,status,JSON.stringify(body));if(error)assert.equal((await r.json()).error,error)}
const db=()=>JSON.parse(files.get('pilot-v1.json').body)
const join=(uid,name=uid)=>run(uid,{op:'profile',name,home:'FF',follow:[]})
const mine=async uid=>(await run(uid)).profile
const names=(s,list)=>s[list].map(i=>s.authors[i].name)
const ref=async(from,nick)=>{const s=await run(from,{op:'look',nick});return s.authors[s.met.who].ref}
const nap=ms=>new Promise(r=>setTimeout(r,ms))

test('a person without a username gets one together with the QR code',async()=>{
 // A feed written before 6.4 knows no friends.
 await bucket.put('pilot-v1.json',JSON.stringify({owner:null,names:{old:'Old Timer'},profiles:{old:{home:'FF',follow:[]}},posts:[],activities:[],stories:[],banner:null}))
 assert.deepEqual((await run('old')).friends,[])
 assert.equal((await run('old')).authors[0].nick,'')
 const {profile}=await run('old',{op:'card'});assert.equal(profile.nick,'old_timer')
 assert.equal((await run('old',{op:'card'})).profile.key,profile.key);assert.notEqual((await run('old',{op:'card',fresh:true})).profile.key,profile.key)
})
test('everybody gets a username of their own and can change it',async()=>{
 for(const [uid,name,nick] of [['n1','Žofie Příhodová','zofie_prihodova'],['n2','Юрий Щукин','iurii_shchukin'],['n3','Łukasz Größe','lukasz_grosse'],['n4','Žofie Příhodová',/^zofie_prihodova?_\d{4}$/],['n5','小明',/^student_\d{4}$/],['n6','admin',/^student_\d{4}$/]]){
  const {profile}=await join(uid,name)
  typeof nick==='string'?assert.equal(profile.nick,nick):assert.match(profile.nick,nick)
  assert.match(profile.key,/^[A-Z2-9]{8}$/)
 }
 const before=await mine('n1')
 await join('n1','Another Name');assert.deepEqual([(await mine('n1')).nick,(await mine('n1')).key],[before.nick,before.key],'saving the profile keeps both')
 for(const nick of ['ab','a b c','ž_novak','1234','x'.repeat(21),'a.b.c',null,{}])await fails('n1',{op:'nick',nick},400,'nick')
 for(const nick of ['admin','Folio_','mod_3r4tor'.replace('3r4','era')])await fails('n1',{op:'nick',nick},422,'nickBad')
 await fails('n1',{op:'nick',nick:'iurii_shchukin'},409,'taken')
 assert.equal((await run('n1',{op:'nick',nick:' @Zofka_7 '})).profile.nick,'zofka_7')
 await fails('n2',{op:'nick',nick:before.nick},409,'taken')
 assert.equal(await ref('n2',before.nick),await ref('n2','zofka_7'),'an old link still finds the person')
 const seen=await run('n2',{op:'look',nick:'zofka_7'})
 assert(!JSON.stringify(seen).includes(before.key),'the key of the QR code is only for its owner')
 await fails('n2',{op:'look',nick:'nobody'},404,'person')
 await fails('stranger',{op:'look',nick:'zofka_7'},403)
})
test('friends by request, by QR code, and never without consent',async()=>{
 for(const uid of ['ann','bob','cat','dan'])await join(uid)
 const bob=await ref('ann','bob'),ann=await ref('bob','ann'),version=async(...a)=>(await call(...a)).headers.get('x-feed-version'),feed=await version('ann')
 assert.equal(await version('ann',{op:'look',nick:'bob'}),feed,'looking writes nothing')
 let s=await run('ann',{op:'befriend',ref:bob,key:'WRONGKEY'});assert.deepEqual([names(s,'friends'),names(s,'asked')],[[],['bob']])
 await run('ann',{op:'befriend',ref:bob});s=await run('bob');assert.deepEqual([names(s,'friends'),names(s,'asks')],[[],['ann']])
 assert.deepEqual([(await run('cat')).friends,(await run('cat')).asks],[[],[]])
 s=await run('bob',{op:'befriend',ref:ann});assert.deepEqual([names(s,'friends'),names(s,'asks')],[['ann'],[]])
 assert.deepEqual(names(await run('ann'),'friends'),['bob'])
 // Declining and taking a request back.
 await run('cat',{op:'befriend',ref:ann});await run('ann',{op:'unfriend',ref:await ref('ann','cat')});assert.deepEqual([(await run('ann')).asks,(await run('cat')).asked],[[],[]])
 // Whoever shows the code has agreed already.
 const {key}=await mine('cat');s=await run('dan',{op:'look',nick:'whatever',key});assert.deepEqual([s.authors[s.met.who].name,s.met.near],['cat',true])
 s=await run('dan',{op:'befriend',ref:s.authors[s.met.who].ref,key});assert.deepEqual(names(s,'friends'),['cat']);assert.deepEqual(names(await run('cat'),'friends'),['dan'])
 await run('cat',{op:'card',fresh:true});s=await run('ann',{op:'look',nick:'cat',key});assert.equal(s.met.near,false,'a changed code no longer counts')
 await fails('ann',{op:'befriend',ref:(await run('ann')).authors[0].ref},404);await fails('ann',{op:'befriend',ref:'x'},404)
 // Friends write without a request, others still ask.
 const talk=await run('ann',{op:'write',ref:bob,text:'hi'},'/chats');assert.equal(talk.chat.state,'open')
 assert.equal((await run('bob',{op:'open',id:talk.chat.id},'/chats')).chat.state,'open')
 assert.equal((await run('ann',{op:'write',ref:await ref('ann','dan'),text:'hi'},'/chats')).chat.state,'asked')
 assert.deepEqual((await run('ann',{op:'find',q:'@bob'},'/chats')).people.map(p=>p.nick),['bob'])
 // Blocking ends a friendship and hides the person.
 await run('bob',{op:'block',ref:ann});assert.deepEqual((await run('ann')).friends,[]);await fails('ann',{op:'look',nick:'bob'},404);await fails('ann',{op:'befriend',ref:bob},404)
 await run('bob',{op:'unblock',ref:ann});assert.deepEqual((await run('ann')).friends,[])
 // A deleted account leaves nothing behind.
 await run('ann',{op:'befriend',ref:await ref('ann','cat')});await run('dan',{confirm:true},'/account')
 const left=db();assert.deepEqual([left.friends,left.asks],[{},{cat:['ann']}])
 await run('ann',{confirm:true},'/account');assert.deepEqual(db().asks,{})
})
const page=async(uid,t,{path='/api/campus',lang='en',friend}={})=>{
 const home=path.startsWith('/#'),html=home?readFileSync(new URL('../public/index.html',import.meta.url),'utf8'):await (await app.fetch(new Request(origin+'/'))).text()
 const dom=new JSDOM(html,{runScripts:'dangerously',url:origin+path,pretendToBeVisual:true,beforeParse(w){
  w.scrollTo=()=>{};w.localStorage.folioLang=lang;if(friend)w.sessionStorage.folioFriend=friend;w.matchMedia=()=>({matches:true});w.Element.prototype.getAnimations=()=>[]
  w.TextEncoder=TextEncoder
  w.HTMLDialogElement.prototype.showModal=function(){this.open=true;if(this.className==='asking')this.querySelector('.yes').click()};w.HTMLDialogElement.prototype.close=function(v){this.open=false;if(v)this.returnValue=v;this.dispatchEvent(new w.Event('close'))}
  w.fetch=async(url,o={})=>{const u=new URL(url,origin),p=u.searchParams.get('path');return p?p.includes('since')?new Response(null,{status:204}):call(uid,o.body&&JSON.parse(o.body),p):Response.json({signedIn:false,providers:[]})}
 }})
 t.after(()=>dom.window.close())
 const doc=dom.window.document,$=s=>doc.querySelector(s);await nap(home?60:260)
 return {w:dom.window,$,text:()=>$('#main').textContent,click:async a=>{const b=$(`[data-a^="${a}"]`);assert(b,a);b.click();await nap(150)}}
}
test('a scanned code leads through the sign-in to the profile and one tap makes friends',async t=>{
 await join('eva','Eva');await join('filip','Filip');const {nick,key}=await mine('eva'),code=nick+'/'+key
 const guest=await page('filip',t,{path:'/#u/'+code});assert.equal(guest.w.sessionStorage.folioFriend,code);assert.match(guest.$('#invited').textContent,/QR code/)
 const f=await page('filip',t,{friend:code})
 assert.match(f.text(),/Eva/);assert.match(f.w.location.hash,/^#student\//);assert(!f.w.location.href.includes(key));assert.match(f.text(),/right away/)
 await f.click('befriend:');assert.match(f.$('#modal').textContent,/You are friends now/);assert(f.$('[data-a^="unfriend:"]'))
 await f.click('close');await f.click('account');await f.click('myPosts:friends');assert.match(f.$('.friendBox').textContent,/Eva/)
 await f.click('person:'+(await run('filip')).friends[0]);await f.click('unfriend:');assert.deepEqual((await run('eva')).friends,[])
 const lost=await page('filip',t,{path:'/api/campus#u/nobody_here'});assert.match(lost.text(),/Profile unavailable/)
 const own=await page('eva',t,{path:'/api/campus#u/'+code});assert.equal(own.w.location.hash,'#profile')
 await own.click('nick');const form=own.$('#dialogform');form.elements.nick.value='filip';await form.onsubmit({preventDefault(){},target:form});assert.match(own.$('#error').textContent,/taken/)
 form.elements.nick.value='eva_n';await form.onsubmit({preventDefault(){},target:form});assert.match(own.text(),/@eva_n/)
})
test('requests show a number, and the drawn QR code can be read back',async t=>{
 await join('gita','Gita');await join('hugo','Hugo');await run('hugo',{op:'befriend',ref:await ref('hugo','gita')})
 const g=await page('gita',t);assert.equal(g.$('#profile .badge').textContent,'1')
 await g.click('account');await g.click('myPosts:friends');await g.click('befriend:');assert.equal((await run('hugo')).friends.length,1)
 await g.click('close');await g.click('myCode');assert(g.$('.qr'))
 const source=await (await app.fetch(new Request(origin+'/'))).text(),from=source.indexOf('function qrCode(text){')
 const qrCode=new Function(source.slice(from,source.indexOf('\nfunction qrSvg',from))+';return qrCode')(),self={};new Function('self','module','exports','define',readFileSync(new URL('../public/jsqr.js',import.meta.url),'utf8')).call(self,self);const jsQR=self.jsQR
 for(const text of [origin+'/#u/abc',origin+'/#u/gita/'+(await mine('gita')).key,origin+'/#u/'+'w'.repeat(20)+'/ABCDEFGH','x'.repeat(74)]){
  const grid=qrCode(text),k=4,side=(41+8)*k,pixels=new Uint8ClampedArray(side*side*4).fill(255)
  for(let y=0;y<side;y++)for(let x=0;x<side;x++){const r=Math.floor(y/k)-4,c=Math.floor(x/k)-4;if(grid[r]?.[c]&&!(Math.abs(r-20)<5&&Math.abs(c-20)<5))pixels.fill(0,(y*side+x)*4,(y*side+x)*4+3)}
  assert.equal(jsQR(pixels,side,side)?.data,text)
 }
 assert.throws(()=>qrCode('x'.repeat(75)))
})
