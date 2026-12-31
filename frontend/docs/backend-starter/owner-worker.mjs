// Deployment starter: all owner assets and APIs guarded; no live secrets.
const reply=(body,status=200,type='text/plain; charset=utf-8')=>new Response(body,{status,headers:{'Content-Type':type,'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff','X-Frame-Options':'DENY','Referrer-Policy':'no-referrer','Content-Security-Policy':"default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; frame-ancestors 'none'; object-src 'none'; base-uri 'none'; form-action 'self'",'X-Robots-Tag':'noindex, nofollow'}})
const decode=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))
const json=s=>JSON.parse(new TextDecoder().decode(decode(s)))
export const certificateOK=(tls,expected)=>typeof expected==='string'&&/^[a-f0-9]{64}$/i.test(expected)&&tls?.certPresented==='1'&&tls.certVerified==='SUCCESS'&&tls.certRevoked==='0'&&typeof tls.certFingerprintSHA256==='string'&&tls.certFingerprintSHA256.toLowerCase()===expected.toLowerCase()
export async function verifyAccess(token,env,fetcher=fetch,now=Math.floor(Date.now()/1000)){
 try{
 if(!token||token.length>12000||!/^https:\/\/[a-z0-9-]+\.cloudflareaccess\.com$/.test(env.ACCESS_ISSUER||'')||!env.ACCESS_AUD||!env.OWNER_SUB)return false
 const pieces=token.split('.');if(pieces.length!==3)return false
 const [a,b,s]=pieces,h=json(a),c=json(b)
 if(h.alg!=='RS256'||typeof h.kid!=='string'||c.iss!==env.ACCESS_ISSUER||!Array.isArray(c.aud)||!c.aud.includes(env.ACCESS_AUD)||c.sub!==env.OWNER_SUB||!Number.isFinite(c.exp)||c.exp<=now||!Number.isFinite(c.iat)||c.iat>now+30||now-c.iat>3600||(c.nbf!==undefined&&(!Number.isFinite(c.nbf)||c.nbf>now)))return false
 const result=await fetcher(env.ACCESS_ISSUER+'/cdn-cgi/access/certs',{headers:{Accept:'application/json'}});if(!result.ok)return false
 const keys=await result.json(),jwk=keys.keys?.find(k=>k.kid===h.kid&&k.kty==='RSA');if(!jwk)return false
 const key=await crypto.subtle.importKey('jwk',jwk,{name:'RSASSA-PKCS1-v1_5',hash:'SHA-256'},false,['verify'])
 return await crypto.subtle.verify('RSASSA-PKCS1-v1_5',key,decode(s),new TextEncoder().encode(a+'.'+b))
 }catch{return false}
}
export default {async fetch(request,env){
 const url=new URL(request.url)
 if(!env.OWNER_HOST||url.hostname!==env.OWNER_HOST||url.protocol!=='https:')return reply('Not found',404)
 if(!certificateOK(request.cf?.tlsClientAuth,env.LAPTOP_CERT_SHA256)){console.warn('owner_access_denied: certificate');return reply('Access denied',403)}
 if(!(await verifyAccess(request.headers.get('Cf-Access-Jwt-Assertion'),env))){console.warn('owner_access_denied: identity');return reply('Access denied',403)}
 if(request.method!=='GET'&&request.method!=='HEAD')return reply('Method not allowed',405)
 if(url.pathname==='/api/admin/overview'){
 if(!env.SUPABASE_URL||!env.SUPABASE_SERVICE_ROLE_KEY||!/^https:\/\/[a-z0-9]+\.supabase\.co$/.test(env.SUPABASE_URL))return reply('Backend unavailable',503)
 try{const r=await fetch(env.SUPABASE_URL+'/rest/v1/rpc/dm_owner_snapshot',{method:'POST',headers:{apikey:env.SUPABASE_SERVICE_ROLE_KEY,Authorization:'Bearer '+env.SUPABASE_SERVICE_ROLE_KEY,'Content-Type':'application/json'},body:'{}'});if(!r.ok)return reply('Backend unavailable',503);return reply(await r.text(),200,'application/json; charset=utf-8')}catch{return reply('Backend unavailable',503)}
 }
 if(url.pathname.startsWith('/api/'))return reply('Not found',404)
 if(!env.ASSETS)return reply('Owner build missing',503)
 const asset=await env.ASSETS.fetch(request)
 const headers=new Headers(asset.headers);for(const [k,v] of reply('').headers)if(k!=='content-type')headers.set(k,v);return new Response(asset.body,{status:asset.status,headers})
}}
