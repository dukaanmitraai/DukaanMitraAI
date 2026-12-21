import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
const root='dist'
function walk(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(x=>x.isDirectory()?walk(path.join(dir,x.name)):[path.join(dir,x.name)])}
const files=walk(root).filter(x=>!x.endsWith('sw.js')&&!x.endsWith('_redirects'))
const revision=crypto.createHash('sha256');for(const file of files.sort())revision.update(fs.readFileSync(file))
const cache='dukaanmitra-'+revision.digest('hex').slice(0,12)
const urls=['./',...files.map(x=>'./'+path.relative(root,x).replaceAll('\\','/'))]
fs.writeFileSync(path.join(root,'sw.js'),`const CACHE=${JSON.stringify(cache)};
const ASSETS=${JSON.stringify(urls)};
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('dukaanmitra-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',event=>{const request=event.request; if(request.method!=='GET'||new URL(request.url).origin!==self.location.origin)return;
if(request.mode==='navigate'){event.respondWith(fetch(request).catch(()=>caches.match(new URL('./index.html',self.registration.scope).href)));return;}
if(!ASSETS.some(asset=>new URL(asset,self.registration.scope).href===request.url))return;
event.respondWith(caches.match(request).then(cached=>cached||fetch(request)));});
`)
console.log('Generated offline app shell:',cache)
