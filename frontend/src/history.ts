import type {Data,Transaction} from './types'
import {totals,round} from './business'

export type HistoryCategory='All'|'Sale'|'Purchase'|'Payments'|'Enquiries'|'Follow-ups'|'Quotations'|'Customers'|'Suppliers'|'Inventory'|'GST'|'Impact'|'Knowledge'|'Bill files'|'Referrals'
export const categories:HistoryCategory[]=['All','Sale','Purchase','Payments','Enquiries','Follow-ups','Quotations','Customers','Suppliers','Inventory','GST','Impact','Knowledge','Bill files','Referrals']
export type DateRange={from:string;to:string}
export const validRange=({from,to}:DateRange)=>!from||!to||from<=to
export const inRange=(date:string,{from,to}:DateRange)=>Boolean(date)&&(!from||date>=from)&&(!to||date<=to)
export type FileMeta={id:string;name:string;date:string}
export type HistoryRow={id:string;date:string;type:string;party:string;reference:string;detail:string;amount:number|null;categories:HistoryCategory[];transaction?:Transaction;fileId?:string;path:string}
export const routeCategory:Record<string,HistoryCategory>={'/dashboard':'All','/actions':'All','/sales':'Sale','/purchases':'Purchase','/udhari':'Payments','/customers':'Customers','/stock':'Inventory','/suppliers':'Suppliers','/gst':'GST','/enquiries':'Enquiries','/demand':'Enquiries','/follow-ups':'Follow-ups','/quotations':'Quotations','/retention':'Customers','/knowledge':'Knowledge','/forecast':'Sale','/impact':'Impact','/reports':'All','/scan':'Bill files','/referrals':'Referrals'}
export function historyRows(data:Data,files:FileMeta[]):HistoryRow[]{
 const out:HistoryRow[]=[]
 for(const r of data.transactions){
  const t=totals(r)
  const cats:HistoryCategory[]=[r.kind,...(r.items.some(i=>i.stockId)?['Inventory' as const]:[]),r.kind==='Sale'?'Customers':'Suppliers',...(r.taxMode!=='None'?['GST' as const]:[])]
  out.push({id:'txn-'+r.id,date:r.date,type:r.kind,party:r.partyName,reference:r.id,detail:r.items.map(i=>i.name+' × '+i.qty).join('; '),amount:t.total,categories:cats,transaction:r,path:r.kind==='Sale'?'/sales':'/purchases'})
 }
 for(const e of data.ledger){
  if(e.source==='Manual')out.push({id:'opening-'+e.id,date:e.date,type:'Opening balance',party:e.partyName,reference:e.reference||e.id,detail:e.kind,amount:e.amount,categories:['Payments',e.kind==='Receivable'?'Customers':'Suppliers'],path:'/udhari'})
  for(const p of e.payments)out.push({id:'payment-'+e.id+'-'+p.id,date:p.date,type:e.kind==='Receivable'?'Payment received':'Payment sent',party:e.partyName,reference:e.reference||e.id,detail:p.mode,amount:p.amount,categories:['Payments',e.kind==='Receivable'?'Customers':'Suppliers'],path:'/udhari'})
 }
 for(const e of data.enquiries){
  out.push({id:'enquiry-'+e.id,date:e.date,type:'Enquiry',party:e.customer,reference:e.id,detail:e.product+' · '+e.status+' (current)',amount:e.value,categories:['Enquiries','Customers'],path:'/enquiries'})
  if(e.followUp)out.push({id:'follow-'+e.id,date:e.followUp,type:'Scheduled follow-up',party:e.customer,reference:e.id,detail:e.product+' · '+e.status+' (current)',amount:null,categories:['Follow-ups','Customers'],path:'/follow-ups'})
 }
 for(const q of data.quotes)out.push({id:'quote-'+q.id,date:q.date,type:'Quotation',party:q.customer,reference:q.id,detail:q.items.map(i=>i.name+' × '+i.qty).join('; ')+' · '+q.status+' (current)',amount:round(q.items.reduce((s,i)=>s+i.qty*i.price,0)),categories:['Quotations','Customers'],path:'/quotations'})
 for(const c of data.customers)if(c.lastContact)out.push({id:'contact-'+c.id,date:c.lastContact,type:'Last recorded contact',party:c.name,reference:c.id,detail:c.category+' (current)',amount:null,categories:['Customers','Follow-ups'],path:'/customers'})
 for(const e of data.impact)out.push({id:'impact-'+e.id,date:e.date,type:'Verified benefit entry',party:'',reference:e.id,detail:e.category+' · '+e.evidence,amount:e.amount,categories:['Impact'],path:'/impact'})
 for(const n of data.notes)out.push({id:'note-'+n.id,date:n.updated,type:'Knowledge last updated',party:'',reference:n.title,detail:n.category+' · '+n.content,amount:null,categories:['Knowledge'],path:'/knowledge'})
 for(const r of data.referrals)out.push({id:'ref-'+r.id,date:r.date,type:'Referral',party:r.name,reference:r.id,detail:r.status+' (current) · '+r.notes,amount:null,categories:['Referrals'],path:'/referrals'})
 for(const f of files)out.push({id:'file-'+f.id,date:f.date,type:'Bill photo saved',party:'',reference:f.name,detail:'Original attached image',amount:null,categories:['Bill files'],fileId:f.id,path:'/scan'})
 return out.filter(r=>r.date).sort((a,b)=>b.date.localeCompare(a.date)||a.id.localeCompare(b.id))
}
export function historySummary(rows:HistoryRow[]){
 const sum=(type:string)=>round(rows.filter(x=>x.type===type).reduce((s,r)=>s+(r.amount??0),0))
 return {sales:sum('Sale'),purchases:sum('Purchase'),received:sum('Payment received'),sent:sum('Payment sent'),benefits:sum('Verified benefit entry'),gstSales:round(rows.filter(r=>r.transaction?.kind==='Sale').reduce((s,r)=>s+totals(r.transaction!).tax,0)),gstPurchases:round(rows.filter(r=>r.transaction?.kind==='Purchase').reduce((s,r)=>s+totals(r.transaction!).tax,0))}
}
