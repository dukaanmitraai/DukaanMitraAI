import {createClient} from '@supabase/supabase-js'
const url=import.meta.env.VITE_SUPABASE_URL||''
const key=import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY||''
export const turnstileSiteKey=import.meta.env.VITE_TURNSTILE_SITE_KEY||''
export const authConfig={
 google:import.meta.env.VITE_AUTH_GOOGLE_ENABLED==='true',
 email:import.meta.env.VITE_AUTH_EMAIL_ENABLED==='true'&&!!turnstileSiteKey,
}
export function validAuthConfig(url:string,key:string){
 try{const u=new URL(url);return u.protocol==='https:'&&/^[a-z0-9]+\.supabase\.co$/.test(u.hostname)&&u.pathname==='/'&&!u.search&&!u.hash&&!u.port&&!u.username&&!u.password&&/^sb_publishable_[A-Za-z0-9_-]+$/.test(key)}catch{return false}
}
export const cloudClient=validAuthConfig(url,key)&& (authConfig.google||authConfig.email)
 ?createClient(url,key,{auth:{flowType:'pkce',detectSessionInUrl:true,persistSession:true,autoRefreshToken:true,storage:window.sessionStorage,storageKey:'dm-cloud-auth-v1'}}):null
// The only permitted OAuth return location is the current app origin, not a supplied redirect.
export const cloudRedirect=()=>new URL('/',window.location.origin).href
