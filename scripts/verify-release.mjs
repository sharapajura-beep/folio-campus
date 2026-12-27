import {createHash} from 'node:crypto'
import {createReadStream} from 'node:fs'
import {readFile,stat} from 'node:fs/promises'
import {join} from 'node:path'

const installers=['Folio-Campus-Android.apk','Folio-Campus-Mac.dmg','Folio-Campus-Windows-Setup.exe']
const manifest='SHA256SUMS.txt'

// Only read the expected filenames. The downloaded manifest cannot select paths.
export async function verifyRelease(dir){
 const assets=JSON.parse(await readFile(join(dir,'assets.json'),'utf8'))
 const sums=new Map()
 for(const name of [manifest,...installers]){
  const matches=assets.filter(a=>a.name===name)
  if(matches.length!==1)throw Error('Missing or duplicate release asset: '+name)
  const file=join(dir,name),info=await stat(file)
  if(!info.isFile()||!info.size||info.size!==matches[0].size)throw Error('Invalid size: '+name)
  const hash=createHash('sha256')
  for await(const chunk of createReadStream(file))hash.update(chunk)
  const digest=hash.digest('hex')
  if('sha256:'+digest!==matches[0].digest)throw Error('GitHub digest mismatch: '+name)
  if(name!==manifest)sums.set(name,digest)
 }
 const lines=(await readFile(join(dir,manifest),'utf8')).trimEnd().split(/\r?\n/)
 for(const line of lines){
  const match=/^([a-fA-F0-9]{64}) [ *](.+)$/.exec(line)
  if(!match||!sums.has(match[2]))throw Error('Unexpected or duplicate entry in '+manifest)
  const [,digest,name]=match
  if(sums.get(name)!==digest.toLowerCase())throw Error('Manifest digest mismatch: '+name)
  sums.delete(name)
 }
 if(sums.size)throw Error('Missing checksum: '+[...sums.keys()].join(', '))
}

if(import.meta.main){
 await verifyRelease(process.argv[2])
 console.log('Release sizes and SHA-256 verified for Android, macOS and Windows')
}
