import {useEffect,useMemo,useState} from 'react'
import {CalendarDays,ArrowLeft,ChevronDown,Download,Receipt,ShoppingCart,Wallet,TrendingUp} from 'lucide-react'
import {Link,useSearchParams} from 'react-router-dom'
import {PageHeader,Panel,Stat,Notice,Empty,SearchBox,ExportButton} from './components'
import {useBusiness,isoDate,money,csvExport} from './store'
import {useT} from './i18n'
import {categories,historyRows,historySummary,inRange,validRange,routeCategory,type DateRange,type FileMeta,type HistoryCategory,type HistoryRow} from './history'
import {usePhotos} from './workspaceCloud'
import {getBillFile as getLocal,listBillFiles as listLocal} from './files'
import {saveDownload} from './Exports'
import {totals} from './business'

export function HistoryLink({path}:{path:string}){
 const t=useT(),category=routeCategory[path]
 if(!category)return null
 return <div className="history-shortcut"><div><CalendarDays size={19}/><span><strong>{t('Date-wise business history')}</strong><small>{t('Find records from any saved date')}</small></span></div><Link className="btn secondary compact" to={'/history?category='+encodeURIComponent(category)+'&back='+encodeURIComponent(path)}><CalendarDays size={16}/>{t('Open calendar')}</Link></div>
}
function initialRange():DateRange{
 try{const p=JSON.parse(sessionStorage.getItem('dm-history-range')||'null');if(p&&typeof p.from==='string'&&typeof p.to==='string'&&validRange(p))return p}catch{}
 return {from:isoDate(),to:isoDate()}
}
function displayDate(date:string){return new Date(date+'T12:00:00').toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'})}
function Detail({row}:{row:HistoryRow}){
 const t=useT(),[error,setError]=useState('')
 const getBillFile=usePhotos()?.get??getLocal
 async function download(){
  try{const f=await getBillFile(row.fileId!);if(!f)throw Error('The original image is no longer stored.');saveDownload(f.blob,f.name);setError('')}catch(e){setError(String(e instanceof Error?e.message:e))}
 }
 const r=row.transaction
 return <div className="history-detail">
 <p className="break-words">{row.detail}</p>
 {r&&<><div className="table-wrap"><table><thead><tr>{['Product','Quantity','Price','Total'].map(x=><th key={x}>{t(x)}</th>)}</tr></thead><tbody>{r.items.map((i,n)=><tr key={n}><td data-label={t('Product')}>{i.name}</td><td data-label={t('Quantity')}>{i.qty}</td><td data-label={t('Price')}>{money(i.price)}</td><td data-label={t('Total')}>{money(i.price*i.qty)}</td></tr>)}</tbody></table></div><div className="history-summary-list"><span>{t('Subtotal')} <strong>{money(totals(r).subtotal)}</strong></span><span>{t('GST')} <strong>{money(totals(r).tax)}</strong></span><span>{t('Total')} <strong>{money(totals(r).total)}</strong></span><span>{t('Paid at billing')} <strong>{money(r.paid)}</strong></span></div>{r.notes&&<p>{r.notes}</p>}</>}
 {row.fileId&&<button className="btn secondary compact" onClick={download}><Download size={16}/>{t('Download original bill')}</button>}{error&&<Notice>{error}</Notice>}
 <Link className="small-link" to={row.path}>{t('Open related module')}</Link>
 </div>
}
export function History(){
 const t=useT(),{data}=useBusiness(),[params,setParams]=useSearchParams()
 const cat=categories.includes(params.get('category') as HistoryCategory)?params.get('category') as HistoryCategory:'All'
 const back=params.get('back')||'/dashboard'
 const [range,setRange]=useState(initialRange),[single,setSingle]=useState(()=>initialRange().from===initialRange().to&&!!initialRange().from),[query,setQuery]=useState(''),[files,setFiles]=useState<FileMeta[]>([]),[fileError,setFileError]=useState(false),[expanded,setExpanded]=useState(''),[limit,setLimit]=useState(50)
 const listBillFiles=usePhotos()?.list??listLocal
 useEffect(()=>{let alive=true;listBillFiles().then(items=>{if(alive)setFiles(items.map(f=>({id:f.id,name:f.name,date:new Date(f.created).toLocaleDateString('sv-SE')})))}).catch(()=>{if(alive)setFileError(true)});return()=>{alive=false}},[])
 useEffect(()=>{try{sessionStorage.setItem('dm-history-range',JSON.stringify(range))}catch{};setLimit(50);setExpanded('')},[range.from,range.to,cat,query])
 const all=useMemo(()=>historyRows(data,files),[data,files])
 const rows=useMemo(()=>validRange(range)?all.filter(r=>inRange(r.date,range)&&(cat==='All'||r.categories.includes(cat))&&[r.type,t(r.type),r.party,r.reference,r.detail].join(' ').toLowerCase().includes(query.trim().toLowerCase())):[],[all,range,cat,query,t])
 const summary=historySummary(rows)
 const sumCards=cat==='All'?[{label:'Sales billed',value:summary.sales,icon:Receipt},{label:'Purchases billed',value:summary.purchases,icon:ShoppingCart},{label:'Payments received',value:summary.received,icon:Wallet},{label:'Payments sent',value:summary.sent,icon:Wallet}]:cat==='GST'?[{label:'Recorded output GST',value:summary.gstSales,icon:Receipt},{label:'Recorded purchase GST',value:summary.gstPurchases,icon:ShoppingCart}]:cat==='Sale'?[{label:'Sales billed',value:summary.sales,icon:Receipt}]:cat==='Purchase'?[{label:'Purchases billed',value:summary.purchases,icon:ShoppingCart}]:cat==='Payments'?[{label:'Payments received',value:summary.received,icon:Wallet},{label:'Payments sent',value:summary.sent,icon:Wallet}]:cat==='Impact'?[{label:'Verified benefits entered',value:summary.benefits,icon:TrendingUp}]:[]
 function preset(type:'today'|'month'|'all'){const today=isoDate();setSingle(type==='today');setRange(type==='today'?{from:today,to:today}:type==='month'?{from:today.slice(0,7)+'-01',to:today}:{from:'',to:''})}
 function exportRows(){csvExport('business-history-'+(range.from||'all')+'-'+(range.to||'all'),rows.map(r=>({Date:r.date,Type:r.type,Party:r.party,Reference:r.reference,Details:r.detail,Amount:r.amount??'',GST:r.transaction?totals(r.transaction).tax:'',PaidAtBilling:r.transaction?.paid??'',Products:r.transaction?.items.map(i=>i.name+' × '+i.qty+' @ '+i.price+' = '+i.qty*i.price).join('; ')??'',PartyAddress:r.transaction?.partyAddress??'',PartyPhone:r.transaction?.partyPhone??''})))}
 return <><PageHeader title="Date-wise business history" description="Find recorded business activity by date, date range, customer, supplier, product or reference."><Link to={routeCategory[back]?back:'/dashboard'} className="btn secondary"><ArrowLeft size={16}/>{t('Back to module')}</Link><ExportButton onClick={exportRows}/></PageHeader>
 <Panel className="history-controls" title="Calendar">
 <div className="flex flex-wrap gap-2 px-4 pt-3"><button className="btn secondary compact" onClick={()=>preset('today')}>{t('Today')}</button><button className="btn secondary compact" onClick={()=>preset('month')}>{t('This month')}</button><button className="btn secondary compact" onClick={()=>preset('all')}>{t('All dates')}</button></div>
 <div className="history-fields"><label>{t('Date selection')}<select className="input-control" value={single?'day':'range'} onChange={e=>{const isDay=e.target.value==='day';setSingle(isDay);if(isDay){const date=range.from||range.to||isoDate();setRange({from:date,to:date})}}}><option value="day">{t('Single date')}</option><option value="range">{t('Date range')}</option></select></label>
 {single?<label>{t('Date')}<input type="date" className="input-control" aria-label={t('Date')} value={range.from} onChange={e=>setRange({from:e.target.value,to:e.target.value})}/></label>:<><label>{t('From date')}<input className="input-control" type="date" value={range.from} onChange={e=>setRange(r=>({...r,from:e.target.value}))}/></label><label>{t('To date')}<input className="input-control" type="date" value={range.to} onChange={e=>setRange(r=>({...r,to:e.target.value}))}/></label></>}
 <label>{t('Business module')}<select className="input-control" value={cat} onChange={e=>setParams({category:e.target.value,back})}>{categories.map(c=><option key={c} value={c}>{t(c)}</option>)}</select></label>
 </div><div className="px-4 pb-4"><SearchBox value={query} onChange={setQuery} placeholder="Search party, product or reference"/></div>
 {!validRange(range)&&<div className="px-4 pb-3"><Notice>{t('From date must be on or before the to date.')}</Notice></div>}</Panel>
 {sumCards.length>0&&<div className="history-stats">{sumCards.map(x=><Stat key={x.label} label={x.label} value={money(x.value)} icon={x.icon}/>)}</div>}
 <Notice>{t('Amounts are recorded bill totals, not profit. Payment entries exclude amounts paid at billing. Latest statuses and notes are shown; historical stock snapshots and deleted records are not reconstructed.')}</Notice>
 {fileError&&<Notice>{t('Bill file storage is unavailable. Other records are still shown.')}</Notice>}
 <Panel title="Recorded activity" sub={rows.length+' '+t('matching records')}>
 {!rows.length?<Empty label="No records for this selection" detail="Choose another date, range or business module."/>:<div className="history-items">{rows.slice(0,limit).map(row=><article key={row.id} className="history-item"><button type="button" className="history-record" aria-expanded={expanded===row.id} onClick={()=>setExpanded(expanded===row.id?'':row.id)}><span className="history-date"><CalendarDays size={16}/>{displayDate(row.date)}</span><span className="history-main"><strong>{t(row.type)}{row.party?' · '+row.party:''}</strong><small>{row.reference} · {row.detail}</small></span>{row.amount!==null&&<strong className="history-amount">{money(row.amount)}</strong>}<ChevronDown size={18} className={expanded===row.id?'rotate-180':''}/></button>{expanded===row.id&&<Detail row={row}/>}</article>)}
 {rows.length>limit&&<button className="btn secondary mx-4 my-3" onClick={()=>setLimit(n=>n+50)}>{t('Show more records')}</button>}</div>}</Panel></>
}
