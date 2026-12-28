import test from 'node:test'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {readFileSync,readdirSync} from 'node:fs'
import app from '../lib/app.js'
import {policy} from '../lib/csp.js'
import {often,network} from '../lib/limit.js'
import {current,withPolicies} from '../scripts/headers.mjs'

const root=new URL('../',import.meta.url),read=f=>readFileSync(new URL(f,root),'utf8')
const sha=x=>"'sha256-"+createHash('sha256').update(x).digest('base64')+"'"

test('the app page allows only its own scripts',async()=>{
 const r=await app.fetch(new Request('https://folio-campus.vercel.app/')),html=await r.text(),csp=r.headers.get('content-security-policy')
 const rules=Object.fromEntries(csp.split('; ').map(x=>[x.split(' ')[0],x.split(' ').slice(1)]))
 assert.deepEqual(rules['default-src'],["'none'"]);assert.deepEqual(rules['base-uri'],["'none'"]);assert.deepEqual(rules['frame-ancestors'],["'none'"])
 for(const rule of ['connect-src','form-action','worker-src'])assert.deepEqual(rules[rule],["'self'"])
 assert(!rules['script-src'].some(x=>/unsafe|https?:|\*|data:|blob:/.test(x)))
 // Every inline script of the page has its fingerprint, and there are no others.
 const scripts=html.split('<script').slice(1).map(s=>[s.slice(0,s.indexOf('>')),s.slice(s.indexOf('>')+1,s.indexOf('</script>'))]).filter(([tag])=>!/src=|json/.test(tag))
 assert.equal(scripts.length,3)
 assert.deepEqual(rules['script-src'],["'self'",...scripts.map(([,body])=>sha(body))])
})

test('the static pages have current policies in vercel.json',async()=>{
 const config=await current()
 assert.deepEqual(config,await withPolicies(config),'run: node scripts/build-demo.mjs')
 const of=(source,key)=>config.headers.filter(r=>r.source===source).flatMap(r=>r.headers).find(h=>h.key===key)?.value
 for(const page of readdirSync(new URL('public/',root)).filter(f=>f.endsWith('.html')))assert.equal(of('/'+page,'Content-Security-Policy'),policy(read('public/'+page)),page)
 assert.equal(of('/','Content-Security-Policy'),of('/index.html','Content-Security-Policy'));assert.equal(of('/download','Content-Security-Policy'),of('/download.html','Content-Security-Policy'))
 assert.equal(of('/(.*)','X-Frame-Options'),'DENY');assert.equal(of('/(.*)','Cross-Origin-Opener-Policy'),'same-origin');assert.match(of('/(.*)','Permissions-Policy'),/camera=\(self\), microphone=\(\)/)
 assert.equal(of('/api/(.*)','Cross-Origin-Resource-Policy'),'same-origin')
})

test('pages have no code inside tags, which the policy would block',async()=>{
 const pages=[await (await app.fetch(new Request('https://folio-campus.vercel.app/'))).text(),...readdirSync(new URL('public/',root)).filter(f=>f.endsWith('.html')).map(f=>read('public/'+f))]
 for(const html of pages){
  assert.doesNotMatch(html,/<[a-z][^<>]*\son[a-z]+\s*=/i);assert.doesNotMatch(html,/href=["']?javascript:/i)
  assert.doesNotMatch(html,/\beval\(|new Function\(/)
 }
})

test('the counter in memory starts again with time and keeps addresses apart',t=>{
 let now=6e10;t.mock.method(Date,'now',()=>now)
 const full=often(2,60)
 assert.deepEqual([full('a'),full('a'),full('a'),full('b')],[false,false,true,false])
 now+=60000;assert.equal(full('a'),false)
 assert.equal(network('2001:db8:1:2::5'),network('2001:db8:1:2:a:b:c:d'));assert.notEqual(network('2001:db8:1:3::5'),network('2001:db8:1:2::5'));assert.equal(network('10.0.0.1'),'10.0.0.1')
})
