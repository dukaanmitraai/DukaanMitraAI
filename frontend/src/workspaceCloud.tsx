import {useEffect,useState,type ReactNode} from 'react'
import {Navigate,useLocation} from 'react-router-dom'
import {cloudClient} from './cloudAuth'
import {BusinessProvider,downloadFile,useBusiness,isoDate} from './store'
import {useT} from './i18n'
import type {Data} from './types'
import type {BillFile} from './files'

type Snapshot=Data & {photos:Omit<BillFile,'blob'>[]}
type Row={revision:number,payload:Snapshot}
const db=cloudClient!
const fields='revision,payload'
async function load(owner:string):Promise<Row|null>{
 const identity=await db.auth.getUser()
 const user=identity.data.user
 if(!user?.email_confirmed_at||user.is_anonymous||user.id!==owner)throw Error()
 const read=()=>db.from('dm_workspaces').select(fields).eq('user_id',owner).maybeSingle()
 const first=await read()
 if(first.error)throw first.error
 if(first.data)return first.data
 const {data:p,error}=await db.from('dm_customer_profiles').select('*').eq('user_id',owner).maybeSingle()
 if(error)throw error
 if(!p)return null
 const payload:Snapshot={customers:[],stock:[],notes:[],quotes:[],suppliers:[],transactions:[],ledger:[],impact:[],activity:[isoDate()],referrals:[],enquiries:[],photos:[],
 profile:{business:p.business_name,owner:p.owner_name,industry:p.category,city:p.city,phone:p.contact_phone,address:p.address,gstin:p.gstin,email:user.email||'',plan:'Demo',theme:'System',language:'Hinglish',onboarded:true}}
 const inserted=await db.from('dm_workspaces').insert({user_id:owner,payload}).select(fields).single()
 if(inserted.error?.code==='23505'){const retry=await read();if(retry.data)return retry.data}
 if(inserted.error)throw inserted.error
 return inserted.data
}
type Status='Saved to cloud'|'Saving…'|'Save failed'|'Newer version available'|'Conflicting edits'|'Checking connection'
export class Workspace {
 status:Status='Saved to cloud'
 changed=()=>{}
 pending?:Snapshot
 writing=false
 checking=false
 active=true
 constructor(public owner:string,public row:Row){}
 notify(status:Status){this.status=status;this.changed()}
 update(data:Data){
  if(!this.active)return
  this.pending=data as Snapshot
  if(this.status==='Newer version available'||this.status==='Conflicting edits'){this.notify('Conflicting edits');return}
  void this.flush()
 }
 async flush(){
  if(this.writing||!this.pending||!this.active||this.status==='Conflicting edits')return
  this.writing=true
  this.notify('Saving…')
  try{
   while(this.pending&&this.active){
    const payload:Snapshot=this.pending
    const revision:number=this.row.revision+1
    const {data,error}=await db.from('dm_workspaces').update({payload,revision}).eq('user_id',this.owner).eq('revision',revision-1).select('revision').maybeSingle()
    if(error)throw error
    if(!data){this.notify('Conflicting edits');return}
    this.row={revision,payload}
    if(this.pending===payload)this.pending=undefined
   }
   this.notify('Saved to cloud')
  }catch{this.notify('Save failed')}finally{this.writing=false}
 }
 async check(){
  if(this.pending||this.checking||document.hidden||!this.active)return
  this.checking=true
  try{
   const {data,error}=await db.from('dm_workspaces').select('revision').eq('user_id',this.owner).single()
   if(error)throw error
   if(!this.pending&&data.revision>this.row.revision)this.notify('Newer version available')
   else if(!this.pending&&this.status==='Checking connection')this.notify('Saved to cloud')
  }catch{if(!this.pending&&this.status==='Saved to cloud')this.notify('Checking connection')}
  finally{this.checking=false}
 }
}
async function logout(){
 const {error}=await db.auth.signOut({scope:'local'})
 if(error)alert('Sign out failed. Please retry.')
}
function Session({owner,children}:{owner:string,children:ReactNode}){
 const [workspace,set]=useState<Workspace|null>(),[failed,fail]=useState(false)
 const location=useLocation()
 useEffect(()=>{
  let alive=true
  load(owner).then(row=>{if(alive)set(row?new Workspace(owner,row):null)}).catch(()=>{if(alive)fail(true)})
  return()=>{alive=false}
 },[owner])
 useEffect(()=>{
  if(!workspace)return
  workspace.active=true
  const guard=(e:BeforeUnloadEvent)=>{if(workspace.pending){e.preventDefault();e.returnValue=true}}
  const pull=()=>void workspace.check()
  const online=()=>workspace.pending?void workspace.flush():pull()
  const interval=setInterval(pull,60000)
  window.addEventListener('focus',pull);window.addEventListener('online',online);window.addEventListener('beforeunload',guard)
  return()=>{workspace.active=false;clearInterval(interval);window.removeEventListener('focus',pull);window.removeEventListener('online',online);window.removeEventListener('beforeunload',guard)}
 },[workspace])
 if(failed)return <main className="legal-page"><p role="alert">Could not open your cloud records. Check your connection.</p><button className="btn primary" onClick={()=>window.location.reload()}>Retry</button> <button className="btn secondary" onClick={logout}>Sign out</button></main>
 if(workspace===undefined)return <p className="p-5" role="status">Opening cloud workspace…</p>
 if(!workspace)return <BusinessProvider>{['/signin','/privacy','/terms'].includes(location.pathname)?children:<Navigate to="/signin" replace/>}</BusinessProvider>
 return <BusinessProvider cloud={workspace}>{children}</BusinessProvider>
}
export function SessionGate({children}:{children:ReactNode}){
 const [id,set]=useState<string|null|undefined>(db?undefined:null)
 useEffect(()=>{
  if(!db)return
  const {data}=db.auth.onAuthStateChange((event,s)=>{
    if(event==='SIGNED_OUT')window.location.hash='/signin'
    set(s?.user.id||null)
  })
  return()=>data.subscription.unsubscribe()
 },[])
 if(id===undefined)return <p className="p-5" role="status">DukaanMitraAI…</p>
 return id?<Session key={id} owner={id}>{children}</Session>:<BusinessProvider>{children}</BusinessProvider>
}
export function SyncBar(){
 const {cloud:c,data}=useBusiness(),t=useT()
 if(!c)return null
 const problem=c.status==='Conflicting edits'||c.status==='Save failed'
 return <div className="demo-banner" style={{flexWrap:'wrap',gap:10,...(problem?{position:'sticky',top:'5rem',zIndex:10,background:'#762626',color:'white'}:{})}} role={problem?'alert':'status'}>
  <span><strong>{t('Cloud pilot')}</strong> · {t('Use test data only.')} · {t(c.status)} · v{c.row.revision}</span>
  {problem&&<><span>{t('Unsaved changes. Export before reloading.')}</span><button className="btn secondary compact" onClick={()=>downloadFile('unsaved.json',JSON.stringify(data),'application/json')}>{t('Export')}</button></>}
  {c.status==='Save failed'&&<button className="btn secondary compact" onClick={()=>c.flush()}>{t('Retry')}</button>}
  {['Newer version available','Conflicting edits','Checking connection'].includes(c.status)&&<button className="btn secondary compact" onClick={()=>window.location.reload()}>{t('Reload')}</button>}
  <a href="#/account">{t('Account & sign-in')}</a>
 </div>
}
export function Versions(){
 const {cloud:c,data,restore}=useBusiness(),t=useT()
 const [rows,set]=useState<{revision:number,saved_at:string}[]>([]),[error,fail]=useState(false)
 const rev=c?.row.revision
 useEffect(()=>{
  let active=true
  if(c)void db.from('dm_revisions').select('revision,saved_at').eq('user_id',c.owner).order('revision',{ascending:false}).then(r=>{if(active){set(r.data||[]);fail(!!r.error)}})
  return()=>{active=false}
 },[rev,c])
 if(!c)return null
 async function recover(n:number){
  if(!c||c.pending||!confirm(t('Replace current records with this version?')))return
  const r=await db.from('dm_revisions').select('payload').eq('user_id',c.owner).eq('revision',n).single()
  if(r.error||c.pending||rev!==c.row.revision){fail(true);return}
  restore(r.data.payload)
 }
 return <section className="panel p-5 space-y-4">
 <h2 className="font-bold">{data.profile.business}</h2>
 <p>{t('Cloud pilot')} · {t('Use test data only.')}</p>
 <div className="flex gap-3 flex-wrap"><a className="btn secondary" href="#/settings">{t('Settings')}</a>
 <button className="btn secondary" onClick={()=>downloadFile('workspace.json',JSON.stringify(data),'application/json')}>{t('Export')} JSON</button>
 <button className="btn primary" disabled={!!c.pending} onClick={logout}>{t('Sign out of cloud account')}</button></div>
 <h3 className="font-bold">{t('Previous versions')} · 5 max</h3>
 {error&&<p role="alert">{t('Reload')}</p>}
 {!rows.length&&!error&&<p>—</p>}
 {rows.map(r=><div key={r.revision} className="flex items-center justify-between gap-3 flex-wrap"><span>v{r.revision} · {new Date(r.saved_at).toLocaleString('en-IN')}</span><button className="btn secondary compact" disabled={!!c.pending||c.status!=='Saved to cloud'} onClick={()=>recover(r.revision)}>{t('Restore')}</button></div>)}
 </section>
}

// Keep only metadata in the versioned document. Download originals on demand.
export function usePhotos(){
 const {cloud,restore}=useBusiness()
 if(!cloud)return null
 const c=cloud
 const current=()=>c.pending??c.row.payload
 const bucket=db.storage.from('dm-bills')
 const path=(id:string)=>{
  if(!/^[a-zA-Z0-9-]+$/.test(id)||!c.active)throw Error('Invalid photo')
  return c.owner+'/'+id
 }
 return {
  list:async()=>current().photos.map(meta=>({...meta,blob:new Blob()})),
  get:async(id:string)=>{
   const file=current().photos.find(f=>f.id===id)
   if(!file)throw Error('Photo missing')
   const result=await bucket.download(path(id))
   if(result.error)throw Error('Could not download photo')
   return {...file,blob:result.data}
  },
  put:async({blob,...meta}:BillFile)=>{
   if(!current().photos.some(f=>f.id===meta.id)){
    const result=await bucket.upload(path(meta.id),blob,{contentType:blob.type,cacheControl:'0'})
    if(result.error)throw result.error
   }
   if(c.active)restore({...current(),photos:[meta,...current().photos.filter(f=>f.id!==meta.id)]} as Snapshot)
  },
  remove:async(id:string)=>{
   if(current().transactions.some(t=>t.attachmentId===id))throw Error('Linked photo')
   restore({...current(),photos:current().photos.filter(f=>f.id!==id)} as Snapshot)
  }
 }
}
