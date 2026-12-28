// Writes the security headers of the static pages into vercel.json. The build of the demo calls it,
// and a test compares the result, so a changed script never stays without its fingerprint.
import {readFile,writeFile} from 'node:fs/promises'
import {policy} from '../lib/csp.js'
const root=new URL('../',import.meta.url),file=new URL('vercel.json',root)
const pages={'/':'index','/index.html':'index','/demo.html':'demo','/download':'download','/download.html':'download','/privacy.html':'privacy','/android.html':'android'}
export async function withPolicies(config){
 const headers=config.headers.filter(rule=>!rule.headers.some(h=>h.key==='Content-Security-Policy'))
 for(const [source,name] of Object.entries(pages)){
  const html=await readFile(new URL('public/'+name+'.html',root),'utf8')
  headers.push({source,headers:[{key:'Content-Security-Policy',value:policy(html)}]})
 }
 return {...config,headers}
}
export const current=async()=>JSON.parse(await readFile(file,'utf8'))
export const update=async()=>writeFile(file,JSON.stringify(await withPolicies(await current()))+'\n')
