import {BrandAvatar} from './Onboarding'
import {useMemo,useState} from 'react'
import {Link} from 'react-router-dom'
import {ArrowRight, TrendingUp, TrendingDown, Users, IndianRupee, Clock3, Target, Sparkles, ArrowUpRight, CalendarDays, ClipboardList, PackageSearch, Plus, FileText, MessageCircle, CheckCircle2, CircleAlert} from 'lucide-react'
import {AreaChart,Area,XAxis,YAxis,CartesianGrid,Tooltip,ResponsiveContainer,BarChart,Bar,Cell} from 'recharts'
import {useBusiness,money,isoDate,dateLabel,age} from './store'
import {Panel,Stat,Badge,SmallLink,Empty} from './components'
import {EnquiryEditor} from './Enquiries'
import {DashboardBusiness} from './Growth'
import {useT} from './i18n'
export function Dashboard(){const _ui=useT();
 const t=useT();const {data}=useBusiness();const [range,setRange]=useState('30');const [add,setAdd]=useState(false)
 const rows=data.enquiries.filter(e=>e.date>=isoDate(-Number(range)+1)&&e.date<=isoDate())
 const won=rows.filter(e=>e.status==='Won');const missed=rows.filter(e=>e.status==='Lost');const open=rows.filter(e=>e.status==='New'||e.status==='Follow-up')
 const due=data.enquiries.filter(e=>['New','Follow-up'].includes(e.status)&&e.followUp&&e.followUp<=isoDate()).sort((a,b)=>a.followUp.localeCompare(b.followUp))
 const winValue=won.reduce((s,e)=>s+e.value,0);const missValue=missed.reduce((s,e)=>s+e.value,0)
 const conversion=won.length+missed.length?Math.round(won.length/(won.length+missed.length)*100):0
 const chart=useMemo(()=>Array.from({length:Number(range)===7?7:6},(_,i)=>{const step=Number(range)===7?1:Math.ceil(Number(range)/6);const low=isoDate(-Number(range)+1+i*step),high=isoDate(Math.min(0,-Number(range)+i*step+step));const group=rows.filter(e=>e.date>=low&&e.date<=high);return {date:dateLabel(low),converted:group.filter(e=>e.status==='Won').reduce((s,e)=>s+e.value,0),potential:group.filter(e=>e.status!=='Won').reduce((s,e)=>s+e.value,0)}}),[range,data.enquiries])
 const demand=Object.entries(missed.reduce<Record<string,number>>((s,e)=>({...s,[e.reason]:(s[e.reason]||0)+e.value}),{})).sort((a,b)=>b[1]-a[1]);const top=demand[0]
 const recent=[...data.enquiries].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,5)
 const aging=data.stock.filter(s=>age(s.lastSold)>=90)
 return <>
 <div className="welcome"><div className="flex items-center gap-3 min-w-0"><BrandAvatar profile={data.profile} className="business-avatar-large"/><div className="min-w-0"><div className="eyebrow"><span className="green-dot"/> {t("YOUR BUSINESS AT A GLANCE")}</div><h1>{t("Good to see you")}, {data.profile.owner.split(' ')[0]}! <span className="wave">✳</span></h1><p>{data.profile.business} · {t("Monthly Impact Report")}</p></div></div><div className="flex flex-wrap items-center gap-3"><label className="date-select"><CalendarDays size={17}/><select aria-label={_ui("Report period")} value={range} onChange={e=>setRange(e.target.value)}><option value="7">{t("Last 7 days")}</option><option value="30">{t("Last 30 days")}</option><option value="90">{t("Last 90 days")}</option></select></label><button className="btn primary" onClick={()=>setAdd(true)}><Plus size={18}/> {t("Add enquiry")}</button></div></div>
 <DashboardBusiness/>
 <Panel title="Growth Studio" sub="Enquiries and conversion performance"><div className="p-4 stats-grid">
 <Stat label="Won enquiry value" value={money(winValue)} foot={won.length+' won enquiries in period'} icon={IndianRupee} color="green"/>
 <Stat label="Missed sales potential" value={money(missValue)} foot={missed.length+' lost enquiries in period'} icon={TrendingDown} color="red"/>
 <Stat label="Open enquiries" value={open.length} foot={money(open.reduce((s,e)=>s+e.value,0))+' potential value'} icon={Target} color="blue"/>
 <Stat label="Conversion rate" value={conversion+'%'} foot="Of closed enquiries" icon={TrendingUp} color="violet"/>
 </div></Panel>
 <div className="dashboard-grid">
 <Panel title="Sales opportunities" sub="Tracked enquiry values over time" action={<SmallLink to="/reports">{t('Detailed report')}</SmallLink>}>
 <div className="chart-top"><span><i className="legend-dot" style={{background:'#1768df'}}/>{_ui("Converted")}</span><span><i className="legend-dot" style={{background:'#23bb71'}}/>{_ui("Open / lost")}</span></div>
 <div className="h-[242px] min-w-0"><ResponsiveContainer width="100%" height="100%"><AreaChart data={chart} margin={{top:8,right:8,left:-13,bottom:0}}><defs><linearGradient id="areaBlue" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#2476ee" stopOpacity={.22}/><stop offset="100%" stopColor="#2476ee" stopOpacity={0}/></linearGradient><linearGradient id="areaGreen" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#23bb71" stopOpacity={.2}/><stop offset="100%" stopColor="#23bb71" stopOpacity={0}/></linearGradient></defs><CartesianGrid stroke="#edf0f5" vertical={false} strokeDasharray="4 4"/><XAxis dataKey="date" tickLine={false} axisLine={false} tick={{fontSize:11,fill:'#8390a4'}}/><YAxis tickLine={false} axisLine={false} tick={{fontSize:11,fill:'#8390a4'}} tickFormatter={v=>'₹'+(v>=1000?(v/1000)+'k':v)}/><Tooltip formatter={v=>money(Number(v))} contentStyle={{border:'1px solid #e3e9f2',borderRadius:12,fontSize:12}}/><Area type="monotone" dataKey="potential" stroke="#23bb71" strokeWidth={2} fill="url(#areaGreen)" name="Open / lost"/><Area type="monotone" dataKey="converted" stroke="#1768df" strokeWidth={2.5} fill="url(#areaBlue)" name="Converted"/></AreaChart></ResponsiveContainer></div>
 </Panel>
 <div className="insight-card"><div className="insight-top"><span className="spark-icon"><Sparkles size={21}/></span><span className="insight-tag">{_ui("BUSINESS INSIGHTS")}</span></div><h2>{_ui("Your next")}<br/>{_ui("smart move.")}</h2><p>{top?`Your biggest recorded missed opportunity is “${top[0]}”.`:_ui("Record lost enquiries to identify your biggest growth opportunities.")}</p>{top&&<div className="insight-value"><strong>{money(top[1])}</strong><span>{_ui("potential sale value")}</span></div>}<div className="insight-bottom"><span>{_ui("Based on your tracked data")}</span><Link to="/demand" className="btn insight-button">{_ui("Explore demand")+" "}<ArrowRight size={17}/></Link></div></div>
 </div>
 <div className="quick-actions"><Link to="/enquiries" className="quick"><span className="quick-icon blue"><ClipboardList size={21}/></span><div><strong>{t('Track enquiries')}</strong><small>{_ui("Capture every opportunity")}</small></div><ArrowUpRight size={17}/></Link><Link to="/quotations" className="quick"><span className="quick-icon green"><FileText size={21}/></span><div><strong>{t('Create quotation')}</strong><small>{_ui("Send a professional estimate")}</small></div><ArrowUpRight size={17}/></Link><Link to="/follow-ups" className="quick"><span className="quick-icon amber"><MessageCircle size={21}/></span><div><strong>{t('Follow up')}</strong><small>{due.length}{" "+_ui("customers due")}</small></div><ArrowUpRight size={17}/></Link><Link to="/stock" className="quick"><span className="quick-icon violet"><PackageSearch size={21}/></span><div><strong>{t('Stock health')}</strong><small>{aging.length}{" "+_ui("aged items")}</small></div><ArrowUpRight size={17}/></Link></div>
 <div className="dashboard-grid bottom-grid"><Panel title="Recent enquiries" sub="Keep every conversation moving" action={<SmallLink to="/enquiries">{t('View all')}</SmallLink>}>
 <div className="table-wrap"><table><thead><tr><th>{t('Customer / product')}</th><th>{t('Value')}</th><th>{t('Status')}</th><th>{t('Date')}</th></tr></thead><tbody>{recent.map(e=><tr key={e.id}><td><strong>{e.customer}</strong><small>{e.product}</small></td><td className="font-semibold">{money(e.value)}</td><td><Badge value={e.status}/></td><td className="text-slate-500">{dateLabel(e.date)}</td></tr>)}</tbody></table>{!recent.length&&<Empty/>}</div></Panel>
 <Panel title="Follow-up queue" sub="Your most important conversations" action={<span className="count-chip">{due.length}{" "+_ui("due")}</span>}>{due.length? <div className="follow-list">{due.slice(0,4).map(e=><Link key={e.id} to="/follow-ups" className="follow-row"><div className="avatar soft">{e.customer.slice(0,2).toUpperCase()}</div><div className="min-w-0 flex-1"><strong>{e.customer}</strong><small>{e.product}</small></div><span className="due-label"><Clock3 size={13}/>{e.followUp<isoDate()?_ui("Overdue"):_ui("Today")}</span></Link>)}</div>:<Empty label="You're all caught up" detail="No follow-ups due today."/>}<Link to="/follow-ups" className="btn secondary w-full mt-4">{t('Open follow-up queue')}<ArrowRight size={16}/></Link></Panel></div>
 {add&&<EnquiryEditor onClose={()=>setAdd(false)}/>}
 </>
}
