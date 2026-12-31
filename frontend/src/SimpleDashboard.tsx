import {Link} from 'react-router-dom'
import {Receipt,ShoppingCart,Wallet,Package,Users,CalendarDays,ArrowRight,AlertTriangle,ChartNoAxesCombined,Plus,ScanLine,HelpCircle} from 'lucide-react'
import {useBusiness,isoDate,money,dateLabel} from './store'
import {balance,sumRecords} from './business'
import {Panel,Stat} from './components'
import {ActionList} from './Growth'
import {BrandAvatar} from './Onboarding'
import {useT} from './i18n'
export function SimpleDashboard({onAdvanced}:{onAdvanced:()=>void}){
 const t=useT(),{data}=useBusiness(),today=isoDate()
 const sales=data.transactions.filter(r=>r.kind==='Sale'&&r.date===today)
 const due=data.ledger.filter(r=>r.kind==='Receivable').reduce((sum,r)=>sum+balance(r),0)
 const low=data.stock.filter(x=>x.qty<=x.reorder).length
 const shortcuts=[
 {name:'New bill',detail:'Record a sale',path:'/sales?new=1',icon:Receipt,color:'blue'},
 {name:'Add purchase',detail:'Record a purchase',path:'/purchases?new=1',icon:ShoppingCart,color:'green'},
 {name:'Udhari',detail:'Record or collect payments',path:'/udhari',icon:Wallet,color:'amber'},
 {name:'Inventory',detail:'Check or update stock',path:'/stock',icon:Package,color:'violet'},
 {name:'Customers',detail:'Find customer details',path:'/customers',icon:Users,color:'green'},
 {name:'Bill files & manual billing',detail:'Save a bill photo',path:'/scan',icon:ScanLine,color:'blue'}]
 return <div className="simple-dashboard">
 <div className="welcome simple-welcome"><div className="flex items-center gap-3 min-w-0"><BrandAvatar profile={data.profile} className="business-avatar-large"/><div className="min-w-0"><h1>{t('Good to see you')}, {data.profile.owner.split(' ')[0]}!</h1><p>{data.profile.business} · {dateLabel(today)}</p></div></div><Link className="btn secondary" to="/history"><CalendarDays size={17}/>{t('Business history')}</Link></div>
 <div className="simple-stats stats-grid three"><Stat label="Today's sales" value={money(sumRecords(sales).net)} icon={Receipt} color="green" foot="Before GST"/><Stat label="Pending udhari" value={money(due)} icon={Wallet} color="amber"/><Stat label="Low stock" value={low} icon={AlertTriangle} color="red"/></div>
 <Panel title="What would you like to do?"><div className="simple-actions">{shortcuts.map(({name,detail,path,icon:I,color})=><Link className="simple-action" to={path} key={path}><span className={'stat-icon '+color}><I size={23}/></span><span><strong>{t(name)}</strong><small>{t(detail)}</small></span><ArrowRight size={17}/></Link>)}</div></Panel>
 <Panel title="Today's action list" sub="Do the important things first." action={<Link className="small-link" to="/actions">{t('View all')}<ArrowRight size={15}/></Link>}><ActionList limit={3}/></Panel>
 <div className="simple-more"><Link className="simple-action" to="/impact"><span className="stat-icon green"><ChartNoAxesCombined size={22}/></span><span><strong>{t('Monthly Impact Report')}</strong><small>{t('See verified business benefits')}</small></span><ArrowRight size={17}/></Link><Link className="simple-action" to="/retention"><span className="stat-icon blue"><Users size={22}/></span><span><strong>{t('Customer retention')}</strong><small>{t('Reconnect with customers')}</small></span><ArrowRight size={17}/></Link><Link className="simple-action" to="/reports"><span className="stat-icon violet"><ChartNoAxesCombined size={22}/></span><span><strong>{t('Reports & Score')}</strong><small>{t('See business performance')}</small></span><ArrowRight size={17}/></Link></div>
 <div className="simple-bottom"><Link to="/help" className="btn secondary"><HelpCircle size={17}/>{t('Help & support')}</Link><button className="btn secondary" onClick={onAdvanced}>{t('Switch to Advanced mode')}<ArrowRight size={16}/></button></div>
 </div>
}
