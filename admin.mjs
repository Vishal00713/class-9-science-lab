// Local admin service. No login material is included in the static site.
import {createServer} from 'node:http'
import {randomBytes,timingSafeEqual} from 'node:crypto'
import {readFile,writeFile,rename} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'
const root=fileURLToPath(new URL('.',import.meta.url))
const origin='http://127.0.0.1:8791'
const password=randomBytes(20).toString('base64url')
const auth=Buffer.from('Basic '+Buffer.from('admin:'+password).toString('base64'))
const files={'/':'index.html','/manage':'index.html','/three.js':'three.js','/lab.js':'lab.js','/practicals.js':'practicals.js','/render.js':'render.js','/catalog.json':'catalog.json'}
let busy=false,failures=0
setInterval(()=>failures=0,60000).unref()
createServer(async(req,res)=>{
function end(code,msg){res.writeHead(code);res.end(msg)}
res.setHeader('X-Content-Type-Options','nosniff')
res.setHeader('X-Frame-Options','DENY')
res.setHeader('Cache-Control','no-store')
if(req.headers.host!=='127.0.0.1:8791'||(req.headers.origin&&req.headers.origin!==origin))return end(403,'Request blocked')
if(!Object.hasOwn(files,req.url))return end(404,'Unknown path')
if(req.url==='/manage'){
 if(failures>=10)return end(429,'Try again in a minute')
 const token=Buffer.from(req.headers.authorization||'')
 if(token.length!==auth.length||!timingSafeEqual(token,auth)){
 if(token.length)failures++
 res.setHeader('WWW-Authenticate','Basic realm="Labspace local admin"')
 return end(401,'Administrator sign-in required')}
 if(req.method==='POST'){
 if(req.headers.origin!==origin||req.headers['content-type']!=='application/json')return end(403,'Invalid origin')
 if(busy)return end(409,'Retry later')
 busy=true
 try{let data=''
 req.setEncoding('utf8')
 for await(const part of req){data+=part;if(data.length>300000)return end(413,'Too large')}
 const {hidden,lessons}=JSON.parse(data)
 const valid=i=>Number.isInteger(i)&&i>=1&&i<=28
 if(!Array.isArray(hidden)||!hidden.every(valid)||new Set(hidden).size>=28||!Array.isArray(lessons)||!lessons.every(d=>valid(d.base)&&Array.isArray(d.text)&&d.text.length===6&&d.text.every(v=>typeof v==='string'&&v.length<3000&&v.trim())))return end(400,'Invalid catalogue')
 await writeFile(root+'catalog.json.tmp',JSON.stringify({hidden,lessons},null,2))
 await rename(root+'catalog.json.tmp',root+'catalog.json')
 return end(200,'Saved')
 }catch{return end(400,'Save failed')}finally{busy=false}
 }}
if(req.method!=='GET')return end(405,'Method not supported')
const name=files[req.url]
res.setHeader('Content-Type',name.endsWith('.js')?'text/javascript; charset=utf-8':name.endsWith('.json')?'application/json':'text/html; charset=utf-8')
try{end(200,await readFile(root+name))}catch{end(404,'File not found')}
}).listen(8791,'127.0.0.1',()=>{
console.log('Open '+origin+'/manage in a private browser window. Username admin. Temporary password '+password)
console.log('Close the private window and press Ctrl+C to end the session.')
})
