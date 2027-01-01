import {createContext,useContext,useState,useEffect,useRef,type ReactNode} from 'react'
import type {Data,Enquiry,Profile,Transaction,PaymentMode,Quote} from './types'
import {postTransaction,postPayment,balance} from './business'
import {requestExport} from './Exports'
export const money=(n:number)=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',minimumFractionDigits:0,maximumFractionDigits:2}).format(n)
export const isoDate=(diff=0)=>{const d=new Date();d.setDate(d.getDate()+diff);return new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,10)}
export const dateLabel=(s:string)=>s?new Date(s+'T00:00:00').toLocaleDateString('en-IN',{day:'numeric',month:'short'}):'—'
export const uid=()=>crypto.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2)
export const totalQuote=(q:Quote)=>q.items.reduce((s,i)=>s+i.qty*i.price,0)
const sampleEnquiries: Enquiry[]=[
{id:'e1',customer:'Aarav Patil',phone:'',product:'White sneakers · Size 9',value:1499,status:'Follow-up',reason:'Out of stock',date:isoDate(-1),followUp:isoDate(),notes:'Customer requested white colour.',consent:false},
{id:'e2',customer:'Sneha Deshmukh',phone:'',product:'Women’s walking shoes',value:2200,status:'New',reason:'Comparing options',date:isoDate(),followUp:isoDate(1),notes:'',consent:false},
{id:'e3',customer:'Vikram Joshi',phone:'',product:'Formal shoes · Black',value:1800,status:'Won',reason:'Other',date:isoDate(-2),followUp:'',notes:'',consent:false},
{id:'e4',customer:'Pratik Shinde',phone:'',product:'Sports shoes · Size 10',value:2499,status:'Lost',reason:'Size unavailable',date:isoDate(-3),followUp:'',notes:'',consent:false},
{id:'e5',customer:'Neha Pawar',phone:'',product:'Kids sandals',value:850,status:'Follow-up',reason:'Out of stock',date:isoDate(-4),followUp:isoDate(-1),notes:'',consent:false},
{id:'e6',customer:'Rohit More',phone:'',product:'Premium leather shoes',value:4200,status:'New',reason:'Price objection',date:isoDate(-5),followUp:isoDate(2),notes:'',consent:false},
{id:'e7',customer:'Priya Kale',phone:'',product:'Casual sneakers',value:1999,status:'Won',reason:'Other',date:isoDate(-6),followUp:'',notes:'',consent:false},
{id:'e8',customer:'Amol Jadhav',phone:'',product:'White sneakers · Size 9',value:1499,status:'Lost',reason:'Out of stock',date:isoDate(-7),followUp:'',notes:'',consent:false},
{id:'e9',customer:'Meera Kulkarni',phone:'',product:'Women’s walking shoes',value:2200,status:'Won',reason:'Other',date:isoDate(-8),followUp:'',notes:'',consent:false},
{id:'e10',customer:'Nikhil Patil',phone:'',product:'School shoes',value:1200,status:'Won',reason:'Other',date:isoDate(-10),followUp:'',notes:'',consent:false},
{id:'e11',customer:'Pooja More',phone:'',product:'Sports shoes · Size 10',value:2499,status:'Lost',reason:'Size unavailable',date:isoDate(-12),followUp:'',notes:'',consent:false},
{id:'e12',customer:'Kiran Kale',phone:'',product:'White sneakers · Size 9',value:1499,status:'Won',reason:'Other',date:isoDate(-14),followUp:'',notes:'',consent:false}
]
function sampleSales():Transaction[]{
 const examples=[{day:0,id:'s2',name:'Black formal shoes',qty:1,price:1800,cost:1000,partyId:'',partyName:'Walk-in'},{day:-1,id:'s1',name:'White sneakers',qty:1,price:1499,cost:850,partyId:'',partyName:'Walk-in'},{day:-2,id:'s2',name:'Black formal shoes',qty:1,price:1800,cost:1000,partyId:'c1',partyName:'Vikram Joshi'},{day:-3,id:'s4',name:'Kids sandals',qty:2,price:750,cost:420,partyId:'',partyName:'Walk-in'},{day:-5,id:'s1',name:'White sneakers',qty:2,price:1499,cost:850,partyId:'',partyName:'Walk-in'},{day:-6,id:'s1',name:'White sneakers',qty:1,price:1999,cost:850,partyId:'c2',partyName:'Priya Kale'},{day:-8,id:'s4',name:'Kids sandals',qty:1,price:850,cost:420,partyId:'',partyName:'Walk-in'},{day:-10,id:'s2',name:'Black formal shoes',qty:1,price:1200,cost:1000,partyId:'c4',partyName:'Nikhil Patil'}]
 return examples.map((x,i)=>({id:'DEMO-SALE-'+(i+1),kind:'Sale',date:isoDate(x.day),partyId:x.partyId,partyName:x.partyName,items:[{stockId:x.id,name:x.name,qty:x.qty,price:x.price,cost:x.cost}],discount:0,taxMode:'None',taxRate:0,paid:x.qty*x.price,paymentMode:'Cash',due:'',notes:'Fictional sample record — current stock is a separate opening snapshot.',businessName:'Mitra Footwear',businessCity:'Kopargaon, Maharashtra'}))
}
export const seedData=():Data=>({
enquiries:sampleEnquiries,
customers:[{id:'c1',name:'Vikram Joshi',phone:'',category:'Regular',lastPurchase:isoDate(-2),total:1800,consent:false,notes:''},{id:'c2',name:'Priya Kale',phone:'',category:'VIP',lastPurchase:isoDate(-6),total:8400,consent:false,notes:''},{id:'c3',name:'Meera Kulkarni',phone:'',category:'Regular',lastPurchase:isoDate(-93),total:4400,consent:false,notes:''},{id:'c4',name:'Nikhil Patil',phone:'',category:'New',lastPurchase:isoDate(-10),total:1200,consent:false,notes:''},{id:'c5',name:'Neha Pawar',phone:'',category:'Regular',lastPurchase:isoDate(-125),total:2750,consent:false,notes:''}],
quotes:[{id:'QT-1001',customer:'Aarav Patil',phone:'',items:[{name:'White sneakers',qty:2,price:1499}],date:isoDate(-1),validUntil:isoDate(6),status:'Sent',notes:'Collection from store.'},{id:'QT-1002',customer:'Rohit More',phone:'',items:[{name:'Premium leather shoes',qty:1,price:4200}],date:isoDate(-3),validUntil:isoDate(4),status:'Draft',notes:''},{id:'QT-1003',customer:'Vikram Joshi',phone:'',items:[{name:'Black formal shoes',qty:1,price:1800}],date:isoDate(-5),validUntil:isoDate(2),status:'Accepted',notes:''}],
stock:[{id:'s1',name:'White sneakers',category:'Casual',qty:2,cost:850,lastSold:isoDate(-3),reorder:5},{id:'s2',name:'Black formal shoes',category:'Formal',qty:18,cost:1000,lastSold:isoDate(-12),reorder:5},{id:'s3',name:'Blue running shoes',category:'Sports',qty:25,cost:1150,lastSold:isoDate(-105),reorder:6},{id:'s4',name:'Kids sandals',category:'Kids',qty:3,cost:420,lastSold:isoDate(-2),reorder:5},{id:'s5',name:'Brown boots',category:'Casual',qty:12,cost:1250,lastSold:isoDate(-83),reorder:4}],
notes:[{id:'n1',title:'Monsoon stock planning',category:'Seasonal knowledge',content:'Stock waterproof footwear before the monsoon. Review last year’s demand and check supplier lead times before ordering.',updated:isoDate(-3)},{id:'n2',title:'Customer service checklist',category:'Daily operations',content:'Greet customers, record their size and preference, offer alternatives when stock is unavailable, and ask permission before saving contact details.',updated:isoDate(-7)},{id:'n3',title:'Supplier negotiation tips',category:'Suppliers',content:'Compare unit price, delivery cost and replacement terms. Confirm the agreed rate in writing before placing an order.',updated:isoDate(-12)}],
profile:{owner:'Rajat',business:'Mitra Footwear',industry:'Footwear',city:'Kopargaon, Maharashtra',phone:'',email:'',language:'Hinglish',plan:'Demo',theme:'System',gstin:'',upi:'',referralCode:'MITRA-DEMO'},
suppliers:[{id:'sup1',name:'Sample Footwear Traders',phone:'',email:'',notes:'Sample wholesale supplier',consent:false,nextOrder:isoDate(2)}],
transactions:sampleSales(),ledger:[{id:'L-demo',partyId:'c1',partyName:'Vikram Joshi',kind:'Receivable',date:isoDate(-10),due:isoDate(-1),amount:1500,reference:'Sample opening balance',source:'Manual',payments:[{id:'p-demo',date:isoDate(-3),amount:500,mode:'Cash'}]}],impact:[{id:'impact-demo',date:isoDate(),category:'Supplier savings',amount:450,evidence:'Fictional sample: supplier price comparison, SAMPLE-01'}],referrals:[],activity:[isoDate()]})
const STORAGE='dukaanmitra-demo-v1'
export type Collection='enquiries'|'customers'|'quotes'|'stock'|'notes'|'suppliers'|'ledger'|'impact'|'referrals'
interface Store {cloud?:import("./workspaceCloud").Workspace;restore:(d:Data)=>void;data:Data; save:<K extends Collection>(key:K,item:Data[K][number])=>void; remove:(key:Collection,id:string)=>void; profile:(p:Profile)=>void; transact:(t:Transaction)=>void; receive:(id:string,amount:number,date:string,mode:PaymentMode)=>void; reset:()=>void; clear:()=>void; deleteProfile:()=>void; error:string}
const Context=createContext<Store|null>(null)
function load():Data{
 try{const p=JSON.parse(localStorage.getItem(STORAGE)||'null');if(p&&Array.isArray(p.enquiries)&&Array.isArray(p.customers)&&Array.isArray(p.quotes)&&Array.isArray(p.stock)&&Array.isArray(p.notes)&&p.profile){const arrays=['suppliers','transactions','ledger','impact','referrals','activity'];for(const k of arrays)if(!Array.isArray(p[k]))p[k]=[];return {...p,profile:{theme:'System',gstin:'',upi:'',referralCode:'MITRA-DEMO',...p.profile,plan:p.profile.plan==='Pro'?'Growth':p.profile.plan}}}}catch{}
 return seedData()
}
export function BusinessProvider({children,cloud}:{children:ReactNode;cloud?:import("./workspaceCloud").Workspace}){
 const [data,setData]=useState<Data>(()=>cloud?cloud.row.payload:load());const [error,setError]=useState('');const ref=useRef(data);ref.current=data
 function apply(fn:(d:Data)=>Data){const next=fn(ref.current);ref.current=next;setData(next);cloud?.update(next)}
 const [tick,refresh]=useState(0)
 useEffect(()=>{if(cloud){cloud.changed=()=>refresh(n=>n+1);return()=>{cloud.changed=()=>{}}}},[cloud])
 useEffect(()=>{if(cloud)return;try{localStorage.setItem(STORAGE,JSON.stringify(data));setError('')}catch{setError('Local storage is full or unavailable. Your latest changes may not survive a reload. Export your data.')}},[data])
 useEffect(()=>{if(cloud)return;const visit=()=>{const today=isoDate();if(!ref.current.activity.includes(today))apply(p=>({...p,activity:[...p.activity,today].slice(-365)}))};visit();const id=window.setInterval(visit,60000);return()=>window.clearInterval(id)},[])
 useEffect(()=>{const m=matchMedia('(prefers-color-scheme: dark)');const update=()=>{document.documentElement.dataset.theme=(data.profile.theme==='Dark'||(data.profile.theme!=='Light'&&m.matches))?'dark':'light';document.documentElement.lang=data.profile.language==='Hindi'?'hi':data.profile.language==='Marathi'?'mr':data.profile.language==='Hinglish'?'hi-Latn':'en'};update();m.addEventListener('change',update);return()=>m.removeEventListener('change',update)},[data.profile.theme,data.profile.language])
 function save<K extends Collection>(key:K,item:Data[K][number]){apply(p=>{const items=p[key] as {id:string}[];return {...p,[key]:items.some(x=>x.id===item.id)?items.map(x=>x.id===item.id?item:x):[item,...items]}})}
 function remove(key:Collection,id:string){apply(p=>{if((key==='customers'||key==='suppliers')&&p.ledger.some(e=>e.partyId===id&&balance(e)>0))throw Error('Settle outstanding balances before deleting this record.');return {...p,[key]:(p[key] as {id:string}[]).filter(x=>x.id!==id)}})}
 function deleteProfile(){if(cloud)return;const p=ref.current;const next:Data={...p,enquiries:[],customers:[],quotes:[],stock:[],notes:[],suppliers:[],transactions:[],ledger:[],impact:[],referrals:[],activity:[],profile:{owner:'',business:'',city:'',industry:'Other',phone:'',email:'',language:p.profile.language,theme:p.profile.theme,plan:'Demo',onboarded:false}};localStorage.setItem(STORAGE,JSON.stringify(next));apply(()=>next)}
 return <Context.Provider value={{cloud,restore:d=>{if(cloud)apply(()=>d)},data,save,remove,deleteProfile,profile:p=>apply(prev=>({...prev,profile:p})),transact:t=>apply(d=>postTransaction(d,t)),receive:(id,a,d,m)=>apply(p=>postPayment(p,id,a,d,m,uid())),reset:()=>!cloud&&apply(()=>seedData()),clear:()=>!cloud&&apply(p=>({...p,enquiries:[],customers:[],quotes:[],stock:[],notes:[],suppliers:[],transactions:[],ledger:[],impact:[],referrals:[],activity:[]})),error}}>{children}</Context.Provider>
}
export function useBusiness(){const s=useContext(Context);if(!s)throw Error('BusinessProvider missing');return s}
export function downloadFile(name:string,value:string,type='text/plain'){const url=URL.createObjectURL(new Blob([value],{type}));const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
export function csvExport(name:string,rows:object[]){requestExport(name,rows)}
export const age=(s:string)=>Math.max(0,Math.floor((Date.now()-new Date(s+'T00:00:00').getTime())/86400000))
