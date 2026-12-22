import type {Data,Transaction,LedgerEntry,PaymentMode} from './types'
export const round=(n:number)=>Math.round((n+Number.EPSILON)*100)/100
export const finite=(n:number)=>Number.isFinite(n)&&n>=0
export function totals(t:Pick<Transaction,'items'|'discount'|'taxRate'|'taxMode'>){
 const subtotal=round(t.items.reduce((a,i)=>a+i.qty*i.price,0))
 const discount=round(subtotal*t.discount/100)
 const net=round(subtotal-discount)
 const rawTax=t.taxMode==='None'?0:net*t.taxRate/100
 const cgst=t.taxMode==='Intra-state'?round(rawTax/2):0
 const sgst=cgst,igst=t.taxMode==='Inter-state'?round(rawTax):0
 const tax=round(cgst+sgst+igst),total=round(net+tax)
 const cost=round(t.items.reduce((a,i)=>a+i.qty*i.cost,0))
 return {subtotal,discount,net,cgst,sgst,igst,tax,total,cost,gross:round(net-cost)}
}
export const balance=(e:LedgerEntry)=>round(e.amount-e.payments.reduce((s,p)=>s+p.amount,0))
export function postTransaction(data:Data,t:Transaction):Data{
 if(data.transactions.some(x=>x.id===t.id))throw Error('This transaction was already recorded.')
 if(!t.date||!t.items.length||!finite(t.discount)||t.discount>100||!finite(t.taxRate)||t.taxRate>100||!finite(t.paid))throw Error('Check the transaction details.')
 if(t.manual&&!t.partyId&&t.partyName.trim()){
  const id='PARTY-'+t.id
  if(t.kind==='Sale')data={...data,customers:[{id,name:t.partyName.trim(),phone:t.partyPhone||'',address:t.partyAddress||'',category:'New',lastPurchase:'',total:0,consent:false,notes:''},...data.customers]}
  else data={...data,suppliers:[{id,name:t.partyName.trim(),phone:t.partyPhone||'',address:t.partyAddress||'',email:'',notes:'',consent:false,nextOrder:''},...data.suppliers]}
  t={...t,partyId:id}
 }
 const party=t.kind==='Sale'?data.customers.find(x=>x.id===t.partyId):data.suppliers.find(x=>x.id===t.partyId)
 if(t.kind==='Purchase'&&!party)throw Error('Select a supplier.')
 if(t.partyId&&!party)throw Error('Select an existing customer or supplier.')
 const stock=data.stock.map(x=>({...x}))
 const items=t.items.map(i=>{
  const product=stock.find(s=>s.id===i.stockId)
  if(!Number.isFinite(i.qty)||i.qty<=0||!finite(i.price)||(!t.manual&&!Number.isInteger(i.qty)))throw Error('Enter a valid quantity and price.')
  if(!product&&t.manual&&!i.stockId&&i.name.trim()&&finite(i.cost))return {...i,name:i.name.trim(),cost:t.kind==='Purchase'?i.price:i.cost}
  if(!product)throw Error('Select a product.')
  if(t.kind==='Sale'&&product.qty<i.qty)throw Error('Not enough stock: '+product.name)
  const item={...i,name:product.name,cost:t.kind==='Sale'?product.cost:i.price}
  if(t.kind==='Sale'){product.qty-=i.qty;if(t.date>product.lastSold)product.lastSold=t.date}
  else{const costAfterDiscount=i.price*(1-t.discount/100);product.cost=round((product.qty*product.cost+i.qty*costAfterDiscount)/(product.qty+i.qty));product.qty+=i.qty}
  return item
 })
 const record={...t,items,partyName:party?.name||'Walk-in',businessName:data.profile.business,businessCity:data.profile.city,businessGstin:data.profile.gstin||'',businessAddress:data.profile.address||data.profile.city,businessLogo:data.profile.logo,partyAddress:t.partyAddress||party?.address||'',partyPhone:t.partyPhone||party?.phone||''}
 const sum=totals(record)
 if(!finite(sum.total)||t.paid>sum.total)throw Error('Payment cannot exceed the total.')
 const due=round(sum.total-t.paid)
 if(due>0&&(!party||!t.due||t.due<t.date))throw Error('Credit requires a customer or supplier and a valid due date.')
 const ledger:LedgerEntry[]=due>0?[{id:'L-'+t.id,partyId:t.partyId,partyName:record.partyName,kind:t.kind==='Sale'?'Receivable':'Payable',date:t.date,due:t.due,amount:due,reference:t.id,source:t.kind,payments:[]},...data.ledger]:data.ledger
 const customers=t.kind==='Sale'&&party?data.customers.map(c=>c.id===t.partyId?{...c,lastPurchase:t.date>c.lastPurchase?t.date:c.lastPurchase,total:round(c.total+sum.total)}:c):data.customers
 const enquiries=t.kind==='Sale'&&t.enquiryId?data.enquiries.map(e=>e.id===t.enquiryId?{...e,status:'Won' as const,followUp:''}:e):data.enquiries
 return {...data,stock,customers,enquiries,transactions:[record,...data.transactions],ledger}
}
export function postPayment(data:Data,id:string,amount:number,date:string,mode:PaymentMode,paymentId:string):Data{
 const e=data.ledger.find(x=>x.id===id)
 if(!e||!date||date<e.date||!finite(amount)||amount<=0||amount>balance(e)||mode==='Credit')throw Error('Enter a positive payment no greater than the outstanding balance.')
 if(e.payments.some(p=>p.id===paymentId))throw Error('This payment was already recorded.')
 return {...data,ledger:data.ledger.map(x=>x.id===id?{...x,payments:[...x.payments,{id:paymentId,date,amount:round(amount),mode}]}:x)}
}
export function sumRecords(records:Transaction[]){return records.reduce((s,r)=>{const t=totals(r);return {net:round(s.net+t.net),tax:round(s.tax+t.tax),total:round(s.total+t.total),gross:round(s.gross+t.gross),cgst:round(s.cgst+t.cgst),sgst:round(s.sgst+t.sgst),igst:round(s.igst+t.igst)}},{net:0,tax:0,total:0,gross:0,cgst:0,sgst:0,igst:0})}
export function dateShift(date:string,days:number){const d=new Date(date+'T12:00:00');d.setDate(d.getDate()+days);return new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,10)}
export function daysBetween(a:string,b:string){if(!a||!b)return 0;return Math.round((Date.parse(b+'T00:00:00Z')-Date.parse(a+'T00:00:00Z'))/86400000)}
export type BusinessAction={id:string;title:string;detail:string;path:string;severity:'urgent'|'attention'|'opportunity';amount?:number}
export function businessActions(data:Data,today:string):BusinessAction[]{
 const out:BusinessAction[]=[]
 data.stock.forEach(s=>{
  if(s.qty<=s.reorder)out.push({id:'stock-'+s.id,title:'Low stock',detail:s.name+' · '+s.qty+' / '+s.reorder,path:'/stock',severity:'urgent'})
  if(s.qty>0&&s.expiry&&s.expiry<=dateShift(today,30))out.push({id:'expiry-'+s.id,title:'Expiry alert',detail:s.name+' · '+s.expiry,path:'/stock',severity:'urgent'})
  if(s.qty>0&&daysBetween(s.lastSold,today)>=90)out.push({id:'aged-'+s.id,title:'Slow-moving stock',detail:s.name,path:'/stock',severity:'attention',amount:round(s.qty*s.cost)})
 })
 data.ledger.filter(e=>balance(e)>0&&e.due&&e.due<=today).forEach(e=>out.push({id:e.id,title:e.kind==='Receivable'?'Payment recovery':'Supplier payment',detail:e.partyName+' · '+e.due,path:'/udhari',severity:'urgent',amount:balance(e)}))
 data.enquiries.filter(e=>['New','Follow-up'].includes(e.status)&&e.followUp&&e.followUp<=today).forEach(e=>out.push({id:e.id,title:'Enquiry follow-up',detail:e.customer+' · '+e.product,path:'/follow-ups',severity:'opportunity',amount:e.value}))
 data.quotes.filter(q=>q.status==='Sent').forEach(q=>out.push({id:q.id,title:'Quotation follow-up',detail:q.customer+' · '+q.id,path:'/quotations',severity:'opportunity'}))
 data.customers.filter(c=>daysBetween(c.lastPurchase,today)>=30&&(!c.lastContact||daysBetween(c.lastContact,today)>=7)).forEach(c=>out.push({id:'customer-'+c.id,title:'Reconnect with customer',detail:c.name+' · '+daysBetween(c.lastPurchase,today)+' d',path:'/retention',severity:'opportunity'}))
 data.suppliers.filter(s=>s.nextOrder&&s.nextOrder<=today).forEach(s=>out.push({id:s.id,title:'Purchase reminder',detail:s.name+' · '+s.nextOrder,path:'/suppliers',severity:'attention'}))
 const order={urgent:0,attention:1,opportunity:2}
 return out.sort((a,b)=>order[a.severity]-order[b.severity])
}
