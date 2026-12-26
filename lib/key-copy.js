// Vercel never shows these two keys again, and without them chats and the second factor cannot be read.
// The moderator may take a copy, but only the owner's computer holds the private key that opens it.
import {createCipheriv,publicEncrypt,randomBytes} from 'node:crypto'
const owner=`-----BEGIN PUBLIC KEY-----
MIICIjANBgkqhkiG9w0BAQEFAAOCAg8AMIICCgKCAgEA3uiXGS4jo/leE6VmrtNL
lNEz8qTThx8QMRCPddao18mJ498ISnGKR1+kp6SBYsXWEGDg9+0EZE5eJ8uJ7ITg
vIwQHSrZe4GDGsiVb3027i1UqzsU/F9AX/eeuLTwRu6GsSabl1bwjcgvCkrk1HgD
+uppIO5ptWXDMyhLpS6btQ3J0nQRhxjiYzl1QFMYsAiHn6QwEANd90/E+WyNDL0f
DummBaKQQuViyR+3OgChuDR4oyz2yN3MLsALrWl22ssVqvYzhr5OnUOp0rXl5DX5
XJC/L30IBzVQecC5gSPNbkf50WnYEdxjjknFDRkJcH4tA74l1Ds6coQlxjE53FVj
/R4pB5K4BQGwfoYQNX9uvUMWPrzJ7TP2QsFu59MDWxapHcxZf6NnxUsjsxT/xq3v
MrXCW5qC6wUFS0bHUw5ojfSqxrK5MswouQyjjhoQ1MZOqeEqtx3xmB+IytyGcxzY
Um9gwru5LE1dcQKKL6P2nTCHK7CRQMyc17MCTjDar3AY5uOLblbflO1ZLTKAQFyZ
KogfmDtP9KulY+qDdBmoZ75Oqq1fuf6GL6raeaX7FmF7ezuGu1Oc2EP5BgxYYn2V
AFWroDP8TacH12wp7Txtdz14F0UxjiW1+U7sF/LGCv7WwT074w9JkHhSJD3Gida/
dGa9LjW4IEgukJuJB+ihebUCAwEAAQ==
-----END PUBLIC KEY-----`
export function keyCopy(to=owner){
 const {FOLIO_TOTP_KEY,FOLIO_SESSION_KEY}=process.env
 const secret=randomBytes(32),iv=randomBytes(12),box=createCipheriv('aes-256-gcm',secret,iv)
 const text=Buffer.concat([box.update(JSON.stringify({FOLIO_TOTP_KEY,FOLIO_SESSION_KEY})),box.final()])
 const parts=[publicEncrypt({key:to,oaepHash:'sha256'},secret),iv,box.getAuthTag(),text]
 return ['FOLIO1',...parts.map(x=>x.toString('base64url'))].join('.')
}
