import test from 'node:test'
import assert from 'node:assert/strict'
import {createHmac,randomUUID} from 'node:crypto'
import api from '../api/campus.js'
import {bucket} from '../lib/storage.js'

const origin='https://folio-campus.vercel.app',files=new Map()
Object.assign(process.env,{FOLIO_SESSION_KEY:randomUUID(),FOLIO_TOTP_KEY:Buffer.alloc(32,1).toString('base64'),BLOB_READ_WRITE_TOKEN:'mock',FOLIO_ADMIN_ID:'boss'})
bucket.get=async k=>files.get(k)??null
bucket.put=async(k,body)=>{const file={etag:randomUUID(),body,json:async()=>JSON.parse(body)};files.set(k,file);return file}
bucket.delete=async()=>{}
const raw=Buffer.from(JSON.stringify({uid:'alice',exp:Date.now()+3600000})).toString('base64url')
const cookie='__Host-folio='+raw+'.'+createHmac('sha256',process.env.FOLIO_SESSION_KEY).update('folio'+raw).digest('base64url')
const call=async body=>api.fetch(new Request(origin+'/api/campus?op=app&path=/feed',{method:'POST',headers:{cookie,origin,'x-folio':'1','content-type':'application/json'},body:JSON.stringify(body)}))
const profile={op:'profile',name:'Alice',home:'FF',follow:[]},post={op:'post',name:'Alice',cat:'life',text:'hello'}
const db=()=>JSON.parse(files.get('pilot-v1.json').body)
const fresh=async()=>{files.clear();assert.equal((await call(profile)).status,200)}
const comment=async text=>{const id=db().posts[0].id;const r=await call({op:'comment',id,name:'Alice',text});if(r.status===200)await call({op:'uncomment',id,cid:db().posts[0].comments[0].id});return r.status}

test('slurs, threats and spam are refused, also when disguised',async()=>{
 await fresh();await call(post)
 for(const text of ['you faggot','NIGGER','niggggger','n1gger','n i g g e r','nіgger','f@ggot','ty buzerante','Zabij se!','zabiju tě','Пидор','пид0р','пидооор','п.и.д.о.р','пидop','підор','убей себя','Я тебя убью','вбий себе','kill yourself','sieg heil','Hurensohn','支那人','see pornhub.com','fag\u200bgot','negři','ti negri','хохлов не пускать'])assert.equal(await comment(text),422,text)
})

test('ordinary words, swearing and study topics pass',async()=>{
 await fresh();await call(post)
 for(const text of ['Hraju na fagot','Žid a křesťan ve středověku','Niger, Nigeria a Montenegro','Negroni v pátek','жидкий азот','ожидание','педикюр','Хохлома','Khachik, Хачик','pedály na kolo','le train a du retard','anální fisura, sexuologie','sexual health seminar','porn and society seminar','rasismus a genocida','tento test mě zabije','kurva, to je těžké','блин, хуёвый экзамен','učebna 1488, 3. patro','https://doi.org/10.1000/xyz123','Нигер и Нигерия','A B C D E','užij si to','我想去图书馆','Hardt a Negri: Impérium','Antonio Negri, Empire','Лекция: проф. Хохлов'])assert.equal(await comment(text),200,text)
})

test('the filter covers every public text and saves nothing',async()=>{
 await fresh();const before=files.get('pilot-v1.json').body,bad='faggot'
 const event={op:'organize',kind:'study',title:'T',place:'P',details:'D',limit:5,start:Date.now()+1e8}
 for(const body of [{...profile,name:bad},{...profile,bio:bad},{...post,text:bad},{...post,options:['ok',bad]},{op:'story',text:bad},{...event,title:bad},{...event,place:bad},{...event,details:bad}]){
  const r=await call(body);assert.equal(r.status,422);assert.deepEqual(await r.json(),{error:'words'})
 }
 assert.equal(files.get('pilot-v1.json').body,before)
 assert.equal((await call(event)).status,200)
})
