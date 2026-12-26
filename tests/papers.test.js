import test from 'node:test'
import assert from 'node:assert/strict'
import catalog from '../api/papers.js'
const uk=title=>Response.json({info:{total:1},docs:[{pnx:{control:{recordid:['1']},display:{title:[title]},addata:{}}}]})
const cross=()=>Response.json({message:{'total-results':7,items:[{title:['From Crossref'],DOI:'10.1/x'}]}})
const hang=signal=>new Promise((_,no)=>signal.addEventListener('abort',()=>no(Error('aborted'))))
const ask=async q=>{const r=await catalog.fetch(new Request('https://folio-campus.vercel.app/api/papers?'+q));return [r.status,await r.json()]}
const real=globalThis.fetch
let calls=[]
const site=answer=>{
 calls=[]
 // The request passes an asynchronous access check before it starts the timers.
 // Wait for the first fetch so a slow CI worker cannot advance the clock too soon.
 const started=Promise.withResolvers()
 globalThis.fetch=(url,o)=>{
  started.resolve()
  const name=url.includes('crossref')?'cross':'uk'
  if(name==='uk')assert.equal(new URL(url).searchParams.get('skipDelivery'),'Y')
  calls.push(name)
  return answer(name,calls.filter(c=>c===name).length,o.signal)
 }
 return started.promise
}
// Passes virtual time in steps, so that promises between the timers can finish.
async function pass(t,ms){for(let i=0;i<ms;i+=250){t.mock.timers.tick(250);for(let k=0;k<20;k++)await null;await new Promise(r=>setImmediate(r))}}
test.afterEach(()=>{globalThis.fetch=real})

test('a second request helps when the first one hangs, and the answer is kept',async t=>{
 t.mock.timers.enable({apis:['setTimeout','Date']})
 const started=site((name,n,signal)=>n===1?hang(signal):Promise.resolve(uk('Second')))
 const answer=ask('q=one');await started;await pass(t,5500)
 const [status,data]=await answer
 assert.equal(status,200);assert.equal(data.rows[0].title,'Second');assert.deepEqual(calls,['uk','uk'])
 assert.equal((await ask('q=ONE'))[1].rows[0].title,'Second');assert.equal(calls.length,2)
})
test('a quick failure is repeated at once',async()=>{
 site((name,n)=>Promise.resolve(n===1?new Response('',{status:500}):uk('Again')))
 assert.equal((await ask('q=two'))[1].rows[0].title,'Again')
})
test('Crossref answers when UKAŽ is silent, and within the time the apps wait',async t=>{
 t.mock.timers.enable({apis:['setTimeout','Date']})
 const started=site((name,n,signal)=>name==='uk'?hang(signal):Promise.resolve(cross()))
 let done;const answer=ask('q=three').then(v=>done=v)
 await started;await pass(t,12000);assert.equal(done,undefined,'UKAŽ gets its time first')
 await pass(t,2500);await answer
 assert.equal(done[0],200);assert.equal(done[1].instead,'cross');assert.equal(done[1].rows[0].title,'From Crossref')
 site(()=>Promise.resolve(uk('Back')))
 assert.equal((await ask('q=three'))[1].rows[0].title,'Back','the substitute is not kept')
})
test('hints, later pages and Crossref itself get no substitute',async()=>{
 site(()=>Promise.resolve(new Response('',{status:500})))
 for(const q of ['q=four&suggest=1','q=four&page=1','q=four&src=cross'])assert.equal((await ask(q))[0],502)
 assert.equal(calls.filter(c=>c==='cross').length,2)
})
