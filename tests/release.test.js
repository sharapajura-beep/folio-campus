import test from 'node:test'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {mkdtemp,rm,writeFile} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {verifyRelease} from '../scripts/verify-release.mjs'

const names=['Folio-Campus-Android.apk','Folio-Campus-Mac.dmg','Folio-Campus-Windows-Setup.exe']
const sha=body=>createHash('sha256').update(body).digest('hex')
async function fixture(t){
 const dir=await mkdtemp(join(tmpdir(),'folio-assets-'))
 t.after(()=>rm(dir,{recursive:true,force:true}))
 const write=(name,body)=>writeFile(join(dir,name),body)
 const lines=names.map(name=>sha(name)+'  '+name)
 const asset=(name,body)=>({name,size:Buffer.byteLength(body),digest:'sha256:'+sha(body)})
 const files=names.map(name=>asset(name,name))
 for(const name of names)await write(name,name)
 async function manifest(rows){
  const text=rows.join('\r\n')+'\r\n'
  await write('SHA256SUMS.txt',text)
  await write('assets.json',JSON.stringify([...files,asset('SHA256SUMS.txt',text)]))
 }
 await manifest(lines)
 return {dir,write,lines,manifest}
}

test('the release needs three complete installers matching the GitHub metadata',async t=>{
 const {dir,write}=await fixture(t)
 await verifyRelease(dir)
 await write(names[0],'')
 await assert.rejects(verifyRelease(dir),/Invalid size: .*Android/)
 await write(names[0],names[0].toLowerCase())
 await assert.rejects(verifyRelease(dir),/GitHub digest mismatch: .*Android/)
 await write(names[0],names[0])
 await rm(join(dir,names[1]))
 await assert.rejects(verifyRelease(dir),/ENOENT.*Mac/)
})

test('the checksum list must match all three files exactly once',async t=>{
 const {dir,lines,manifest}=await fixture(t)
 await manifest(lines.slice(0,2))
 await assert.rejects(verifyRelease(dir),/Missing checksum: .*Windows/)
 await manifest([...lines,lines[2]])
 await assert.rejects(verifyRelease(dir),/duplicate/)
 await manifest([...lines,sha('x')+'  ../x'])
 await assert.rejects(verifyRelease(dir),/Unexpected/)
 await manifest([lines[0],sha('other')+'  '+names[1],lines[2]])
 await assert.rejects(verifyRelease(dir),/Manifest digest mismatch: .*Mac/)
})
