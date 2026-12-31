export type Business={id:string;name:string;category:string;city:string;owner:string;contact:string;joined:string;lastActive:string;plan:string;cycle:'Monthly'|'Yearly'|null;status:'Active'|'Expired'|'Demo'|'Cancelled';expires:string|null}
export type Payment={id:string;businessId:string;date:string;plan:string;cycle:'Monthly'|'Yearly';amountPaise:number;feePaise:number;refundPaise:number;taxPaise:number;status:'Captured'|'Failed'|'Pending'|'Refunded'}
export type Expense={id:string;date:string;category:string;amountPaise:number}
export type Ticket={id:string;businessId:string;opened:string;subject:string;status:'Open'|'Waiting'|'Closed';category:string}
export type SecurityEvent={id:string;at:string;kind:string;outcome:string;device:string}
export type Snapshot={asOf:string;businesses:Business[];payments:Payment[];expenses:Expense[];tickets:Ticket[];security:SecurityEvent[];system:{name:string;status:string;checkedAt:string|null}[];device:{name:string;status:string};founder:{claimed:number;limit:number};truncated?:boolean}
export const inr=(p:number)=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:2}).format(p/100)
export const date=(d:string|null)=>d?new Date(d.length===10?d+'T12:00:00':d).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'}):'—'
export function metrics(s:Snapshot,month:string){
 const payments=s.payments.filter(p=>p.date.startsWith(month)),captured=payments.filter(p=>p.status==='Captured'||p.status==='Refunded')
 const gross=captured.reduce((n,p)=>n+p.amountPaise,0),fees=captured.reduce((n,p)=>n+p.feePaise,0),refunds=captured.reduce((n,p)=>n+p.refundPaise,0),tax=captured.reduce((n,p)=>n+p.taxPaise,0)
 const expenses=s.expenses.filter(e=>e.date.startsWith(month)),cost=expenses.reduce((n,e)=>n+e.amountPaise,0)
 const active=s.businesses.filter(x=>x.status==='Active'&&x.expires&&x.expires>=s.asOf.slice(0,10))
 const upcoming=active.filter(b=>b.expires&&new Date(b.expires).getTime()-new Date(s.asOf.slice(0,10)).getTime()<=7*86400000)
 const inactive=active.filter(b=>!b.lastActive||new Date(s.asOf).getTime()-new Date(b.lastActive).getTime()>14*86400000)
 return {payments,captured,gross,fees,refunds,tax,cost,expenses,net:gross-fees-refunds-tax-cost,active,upcoming,inactive,newBusinesses:s.businesses.filter(b=>b.joined.startsWith(month)),tickets:s.tickets.filter(t=>t.status!=='Closed')}
}
