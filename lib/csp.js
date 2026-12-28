// The browser runs only the scripts written in the page itself and files of our own site.
// If somebody ever gets code into a text, a name or a picture, it stays without effect.
import {createHash} from 'node:crypto'
const inline=/<script(?![^>]*\s(?:src=|type="application\/json"))[^>]*>([\s\S]*?)<\/script>/g
export function policy(html){
 const own=[...html.matchAll(inline)].map(m=>" 'sha256-"+createHash('sha256').update(m[1]).digest('base64')+"'").join('')
 return "default-src 'none'; script-src 'self'"+own+"; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; media-src 'self' blob:; connect-src 'self'; manifest-src 'self'; worker-src 'self'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'"
}
