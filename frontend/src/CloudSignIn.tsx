import {useEffect,useRef,useState,type FormEvent} from 'react'
import type {User} from '@supabase/supabase-js'
import {Link,useNavigate} from 'react-router-dom'
import {ArrowLeft,ArrowRight,CheckCircle2,Cloud,LogOut,Mail,ShieldCheck,Store,UserRound} from 'lucide-react'
import {cloudClient,authConfig,cloudRedirect,turnstileSiteKey} from './cloudAuth'
import {Field,Logo,Notice,Panel} from './components'
import {useT} from './i18n'
import {SupportContact} from './Onboarding'
type CloudProfile={business_name:string;owner_name:string;category:string;city:string;contact_phone:string;address:string;gstin:string}
const emptyProfile:CloudProfile={business_name:'',owner_name:'',category:'',city:'',contact_phone:'',address:'',gstin:''}
const PROFILE_FIELDS='business_name,owner_name,category,city,contact_phone,address,gstin'
type TSWidget={render:(el:HTMLElement,opts:Record<string,unknown>)=>string;remove:(id:string)=>void}
declare global{interface Window{turnstile?:TSWidget}}
let scriptPromise:Promise<TSWidget>|undefined
function loadTurnstile(){
 if(window.turnstile)return Promise.resolve(window.turnstile)
 if(!scriptPromise)scriptPromise=new Promise((resolve,reject)=>{
   const script=document.createElement('script');script.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';script.async=true
   script.onload=()=>window.turnstile?resolve(window.turnstile):reject(new Error('Captcha unavailable'))
   script.onerror=()=>{script.remove();scriptPromise=undefined;reject(new Error('Captcha unavailable'))}
   document.head.appendChild(script)
 })
 return scriptPromise
}
function Challenge({onToken,attempt}:{onToken:(token:string)=>void;attempt:number}){
 const host=useRef<HTMLDivElement>(null),[failed,setFailed]=useState(false);const t=useT()
 const callback=useRef(onToken);callback.current=onToken
 useEffect(()=>{let active=true;let widget:string|undefined;let api:TSWidget|undefined;callback.current('');setFailed(false)
 loadTurnstile().then(value=>{if(!active||!host.current)return;api=value;widget=api.render(host.current,{sitekey:turnstileSiteKey,theme:'auto',callback:(token:string)=>callback.current(token),'expired-callback':()=>callback.current(''),'error-callback':()=>{callback.current('');setFailed(true)}})}).catch(()=>{if(active)setFailed(true)})
 return()=>{active=false;if(widget&&api)api.remove(widget)}
 },[attempt])
 return <div className="cloud-challenge"><div ref={host}/>{failed&&<p role="alert" className="error-text">{t('Security check unavailable. Reload or use Google Sign-in.')}</p>}</div>
}
function useCloudIdentity(){
 const [user,setUser]=useState<User|null>(null),[checking,setChecking]=useState(!!cloudClient),[failure,setFailure]=useState(false)
 useEffect(()=>{
   if(!cloudClient)return
   const client=cloudClient;let active=true;let ver=0;let timer:ReturnType<typeof setTimeout>|undefined
   const check=async()=>{
     const i=++ver
     setChecking(true);setFailure(false)
     const {data,error}=await client.auth.getSession()
     if(!active||i!==ver)return
     if(error){setUser(null);setFailure(true);setChecking(false);return}
     if(!data.session){setUser(null);setChecking(false);return}
     const result=await client.auth.getUser()
     if(!active||i!==ver)return
     const verified=!result.error&&result.data.user?.email&&result.data.user.email_confirmed_at&&!result.data.user.is_anonymous
     setUser(verified?result.data.user:null)
     setFailure(!verified);setChecking(false)
   }
   const {data:{subscription}}=client.auth.onAuthStateChange((event)=>{
     // Do not call another Supabase method inside the auth callback.
     // Clear prior identity immediately when an account changes or signs out.
     if(event==='SIGNED_OUT'){++ver;clearTimeout(timer);setUser(null);setFailure(false);setChecking(false);return}
     if(event==='TOKEN_REFRESHED')return
     if(event==='SIGNED_IN'){setUser(null)}
     clearTimeout(timer);timer=setTimeout(()=>void check().catch(()=>{if(active){setUser(null);setFailure(true);setChecking(false)}}),0)
   })
   void check().catch(()=>{if(active){setUser(null);setFailure(true);setChecking(false)}})
   return()=>{active=false;++ver;clearTimeout(timer);subscription.unsubscribe()}
 },[])
 return {user,checking,failure}
}
function CloudAccount({user}:{user:User}){
 const t=useT()
 const [form,setForm]=useState<CloudProfile>(emptyProfile),[loading,setLoading]=useState(true),[existing,setExisting]=useState(false),[busy,setBusy]=useState(false),[error,setError]=useState(''),[saved,setSaved]=useState(false)
 useEffect(()=>{let active=true
   cloudClient!.from('dm_customer_profiles').select(PROFILE_FIELDS).eq('user_id',user.id).maybeSingle().then(({data,error})=>{
      if(!active)return
      if(error)setError('Could not load cloud profile. Please reload and try again.')
      else if(data){setForm(data as CloudProfile);setExisting(true)}
      setLoading(false)
   },()=>{if(active){setError('Could not load cloud profile. Please reload and try again.');setLoading(false)}})
   return()=>{active=false}
 },[user.id])
 async function save(e:FormEvent){e.preventDefault();setError('');setSaved(false);setBusy(true)
   try{
     const payload=Object.fromEntries(Object.entries(form).map(([k,v])=>[k,v.trim()])) as CloudProfile
     const query=existing?cloudClient!.from('dm_customer_profiles').update(payload).eq('user_id',user.id):cloudClient!.from('dm_customer_profiles').insert({...payload,user_id:user.id})
     const {data,error}=await query.select(PROFILE_FIELDS).single();if(error||!data)throw Error('save failed')
     setForm(data as CloudProfile);setExisting(true);setSaved(true)
   }catch{setError('Could not save cloud profile. Please try again.')}finally{setBusy(false)}
 }
 async function signOut(){setBusy(true);try{const {error}=await cloudClient!.auth.signOut({scope:'local'});if(error)throw error}catch{setError('Could not sign out. Please try again.');setBusy(false)}}
 const text=(key:keyof CloudProfile,value:string)=>{setForm({...form,[key]:value});setSaved(false)}
 return <Panel title="Your cloud account" sub="Your verified sign-in and private business profile.">
  <div className="p-5 space-y-4">
   <div className="cloud-identity"><span className="stat-icon green"><ShieldCheck size={22}/></span><div className="min-w-0"><strong className="break-all">{user.email}</strong><small className="muted block">{t('Signed in with a verified account')}</small></div></div>
   <Notice>{t('Cloud profile pilot only. Billing, stock, transactions, file backup and subscription payments are not connected to this account yet. Do not enter real accounting records in the local demo.')}</Notice>
   {loading?<p role="status">{t('Loading your cloud profile…')}</p>:<form className="space-y-3" onSubmit={save}>
     <div className="form-grid !p-0">
      <Field label="Business name"><input required maxLength={140} value={form.business_name} onChange={e=>text('business_name',e.target.value)}/></Field>
      <Field label="Owner name"><input required maxLength={100} value={form.owner_name} onChange={e=>text('owner_name',e.target.value)}/></Field>
      <Field label="Business category"><input required maxLength={100} value={form.category} onChange={e=>text('category',e.target.value)}/></Field>
      <Field label="City / town"><input required maxLength={120} value={form.city} onChange={e=>text('city',e.target.value)}/></Field>
      <Field label="Contact phone (not verified)"><input type="tel" maxLength={20} pattern="[+0-9 ()-]*" value={form.contact_phone} onChange={e=>text('contact_phone',e.target.value)}/></Field>
      <Field label="GST number (optional)"><input maxLength={15} value={form.gstin} onChange={e=>text('gstin',e.target.value.toUpperCase())}/></Field>
      <Field label="Full store address" wide><textarea rows={2} maxLength={500} value={form.address} onChange={e=>text('address',e.target.value)}/></Field>
     </div>
     <button className="btn primary w-full" disabled={busy||error==='Could not load cloud profile. Please reload and try again.'}><Cloud size={17}/>{t('Save cloud profile')}</button>
    </form>}
   {saved&&<div className="cloud-success" role="status"><CheckCircle2 size={18}/>{t('Business profile saved securely in your account.')}</div>}
   {error&&<p className="error-text" role="alert">{t(error)}</p>}
   <button className="btn secondary w-full" disabled={busy} onClick={signOut}><LogOut size={17}/>{t('Sign out of cloud account')}</button>
   <p className="muted text-sm">{t('For cloud account deletion, contact support. Financial records in your local demo are separate.')}</p>
  </div>
 </Panel>
}
export function CloudSignIn(){
 const t=useT(),navigate=useNavigate();const{user,checking,failure}=useCloudIdentity()
 const [email,setEmail]=useState(''),[sentTo,setSentTo]=useState(''),[code,setCode]=useState(''),[busy,setBusy]=useState(false),[message,setMessage]=useState(''),[error,setError]=useState(''),[challenge,setChallenge]=useState(''),[attempt,setAttempt]=useState(0),[nextSend,setNextSend]=useState(0),[now,setNow]=useState(Date.now())
 useEffect(()=>{const id=setInterval(()=>setNow(Date.now()),1000);return()=>clearInterval(id)},[])
 const google=!!cloudClient&&authConfig.google,emailEnabled=!!cloudClient&&authConfig.email
 async function googleLogin(){if(!google)return;setBusy(true);setError('');try{const {error}=await cloudClient!.auth.signInWithOAuth({provider:'google',options:{redirectTo:cloudRedirect()}});if(error)throw error}catch{setError('Google sign-in could not start. Please try again.');setBusy(false)}}
 async function sendCode(e:FormEvent){e.preventDefault();if(!emailEnabled||!challenge||Date.now()<nextSend)return
   const address=email.trim().toLowerCase();setBusy(true);setError('');setMessage('')
   try{const {error}=await cloudClient!.auth.signInWithOtp({email:address,options:{shouldCreateUser:true,captchaToken:challenge,emailRedirectTo:cloudRedirect()}})
    if(error)throw error
    setSentTo(address);setCode('');setMessage('Check your inbox for the login code.');setNextSend(Date.now()+60000);setNow(Date.now())
   }catch{setError('Could not send a login code. Check the email or try again later.');setNextSend(Date.now()+60000);setNow(Date.now())}finally{setBusy(false);setChallenge('');setAttempt(n=>n+1)}
 }
 async function verify(e:FormEvent){e.preventDefault();if(!emailEnabled||!/^\d{6}$/.test(code)||!sentTo)return
    setBusy(true);setError('');try{const{data,error}=await cloudClient!.auth.verifyOtp({email:sentTo,token:code,type:'email'});if(error||!data.session)throw Error('invalid code');setCode('');setMessage('')}catch{setError('Code invalid or expired. Check the code or request a new one.')}finally{setBusy(false)}
 }
 return <div className="cloud-auth-page"><div className="motion-bg" aria-hidden="true"/><div className="cloud-auth-wrap"><div className="cloud-auth-top"><Logo large/><Link className="small-link" to="/home"><ArrowLeft size={15}/>{t('Public website')}</Link></div>
  {checking?<Panel title="Checking secure sign-in"><div className="p-5" role="status">{t('Please wait…')}</div></Panel>:user?<CloudAccount user={user} key={user.id}/>:<Panel title="Welcome to DukaanMitraAI" sub="Sign in without SMS charges.">
    <div className="p-5 space-y-4">
      {failure&&<Notice>{t('Could not verify your session. Please sign in again.')}</Notice>}
      {!google&&!emailEnabled&&<Notice>{t('Cloud sign-in is prepared but not activated yet. Provider configuration is pending. No email or OTP is collected in this demo.')}</Notice>}
      <button disabled={busy||!google} className="btn secondary cloud-google w-full" onClick={googleLogin}><span className="google-g" aria-hidden="true">G</span>{t('Continue with Google')}<ArrowRight size={16}/></button>
      <div className="cloud-auth-divider"><span>{t('OR')}</span></div>
      <form className="space-y-3" onSubmit={sendCode}>
       <Field label="Email address"><input type="email" autoComplete="email" maxLength={254} value={email} disabled={busy||!emailEnabled} placeholder="you@example.com" required onChange={e=>{setEmail(e.target.value);setSentTo('');setCode('');setMessage('')}}/></Field>
       {emailEnabled&&<Challenge onToken={setChallenge} attempt={attempt}/>}
       <button className="btn primary w-full" disabled={!emailEnabled||!challenge||busy||now<nextSend}><Mail size={17}/>{t(sentTo?'Resend email code':'Get login code on email')}{now<nextSend&&' ('+Math.ceil((nextSend-now)/1000)+'s)'}</button>
      </form>
      {sentTo&&<form className="space-y-3" onSubmit={verify}><Notice>{t('Check your inbox for the login code.')} <strong className="break-all">{sentTo}</strong></Notice><Field label="Six-digit email code"><input autoComplete="one-time-code" inputMode="numeric" pattern="[0-9]{6}" maxLength={6} value={code} required onChange={e=>setCode(e.target.value.replace(/\D/g,'').slice(0,6))}/></Field><button className="btn primary w-full" disabled={busy||code.length!==6}><ShieldCheck size={17}/>{t('Verify email code')}</button></form>}
      {message&&!sentTo&&<p role="status">{t(message)}</p>}{error&&<p className="error-text" role="alert">{t(error)}</p>}
      <small className="muted">{t('Google or email confirms your account, not your mobile number. No SMS is sent.')}</small>
    </div>
  </Panel>}
  <Panel title="Explore without signing in"><div className="p-5 space-y-3"><p className="muted">{t('Use fictional demo data only. Your local demo is not synced to a cloud account.')}</p><button className="btn secondary w-full" onClick={()=>{localStorage.removeItem('dukaanmitra-local-signed-out');navigate('/dashboard')}}><UserRound size={17}/>{t('Resume local demo')}</button><Link to="/start" className="btn secondary w-full"><Store size={17}/>{t('Set up business profile')}</Link></div></Panel>
  <SupportContact/>
 </div></div>
}
