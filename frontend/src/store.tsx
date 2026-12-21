import {createContext,useContext,useState,useEffect,type ReactNode} from 'react'
import type {Data,Enquiry,Customer,Quote,Stock,Note,Profile} from './types'
export const money=(n:number)=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(n)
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
export const seedData=():Data=>({
enquiries:sampleEnquiries,
customers:[{id:'c1',name:'Vikram Joshi',phone:'',category:'Regular',lastPurchase:isoDate(-2),total:1800,consent:false,notes:''},{id:'c2',name:'Priya Kale',phone:'',category:'VIP',lastPurchase:isoDate(-6),total:8400,consent:false,notes:''},{id:'c3',name:'Meera Kulkarni',phone:'',category:'Regular',lastPurchase:isoDate(-93),total:4400,consent:false,notes:''},{id:'c4',name:'Nikhil Patil',phone:'',category:'New',lastPurchase:isoDate(-10),total:1200,consent:false,notes:''},{id:'c5',name:'Neha Pawar',phone:'',category:'Regular',lastPurchase:isoDate(-125),total:2750,consent:false,notes:''}],
quotes:[{id:'QT-1001',customer:'Aarav Patil',phone:'',items:[{name:'White sneakers',qty:2,price:1499}],date:isoDate(-1),validUntil:isoDate(6),status:'Sent',notes:'Collection from store.'},{id:'QT-1002',customer:'Rohit More',phone:'',items:[{name:'Premium leather shoes',qty:1,price:4200}],date:isoDate(-3),validUntil:isoDate(4),status:'Draft',notes:''},{id:'QT-1003',customer:'Vikram Joshi',phone:'',items:[{name:'Black formal shoes',qty:1,price:1800}],date:isoDate(-5),validUntil:isoDate(2),status:'Accepted',notes:''}],
stock:[{id:'s1',name:'White sneakers',category:'Casual',qty:2,cost:850,lastSold:isoDate(-3),reorder:5},{id:'s2',name:'Black formal shoes',category:'Formal',qty:18,cost:1000,lastSold:isoDate(-12),reorder:5},{id:'s3',name:'Blue running shoes',category:'Sports',qty:25,cost:1150,lastSold:isoDate(-105),reorder:6},{id:'s4',name:'Kids sandals',category:'Kids',qty:3,cost:420,lastSold:isoDate(-2),reorder:5},{id:'s5',name:'Brown boots',category:'Casual',qty:12,cost:1250,lastSold:isoDate(-83),reorder:4}],
notes:[{id:'n1',title:'Monsoon stock planning',category:'Seasonal knowledge',content:'Stock waterproof footwear before the monsoon. Review last year’s demand and check supplier lead times before ordering.',updated:isoDate(-3)},{id:'n2',title:'Customer service checklist',category:'Daily operations',content:'Greet customers, record their size and preference, offer alternatives when stock is unavailable, and ask permission before saving contact details.',updated:isoDate(-7)},{id:'n3',title:'Supplier negotiation tips',category:'Suppliers',content:'Compare unit price, delivery cost and replacement terms. Confirm the agreed rate in writing before placing an order.',updated:isoDate(-12)}],
profile:{owner:'Rajat',business:'Mitra Footwear',industry:'Footwear',city:'Kopargaon, Maharashtra',phone:'',email:'',language:'English',plan:'Growth'}})
const STORAGE='dukaanmitra-demo-v1'
export type Collection='enquiries'|'customers'|'quotes'|'stock'|'notes'
type Entry=Enquiry|Customer|Quote|Stock|Note
interface Store {data:Data; save:<K extends Collection>(key:K,item:Data[K][number])=>void; remove:(key:Collection,id:string)=>void; profile:(p:Profile)=>void; reset:()=>void; clear:()=>void; error:string}
const Context=createContext<Store|null>(null)
function load():Data{try{const parsed=JSON.parse(localStorage.getItem(STORAGE)||'null');if(parsed&&Array.isArray(parsed.enquiries)&&Array.isArray(parsed.customers)&&Array.isArray(parsed.quotes)&&Array.isArray(parsed.stock)&&Array.isArray(parsed.notes)&&parsed.profile)return parsed}catch{}return seedData()}
export function BusinessProvider({children}:{children:ReactNode}){
  const [data,setData]=useState(load);const [error,setError]=useState('')
  useEffect(()=>{try{localStorage.setItem(STORAGE,JSON.stringify(data));setError('')}catch{setError('Local storage is full or unavailable. Your latest changes may not survive a reload. Export your data.')}},[data])
  function save<K extends Collection>(key:K,item:Data[K][number]){setData(p=>{const items=p[key] as Entry[];return {...p,[key]:items.some(x=>x.id===item.id)?items.map(x=>x.id===item.id?item:x):[item,...items]}})}
  return <Context.Provider value={{data,save,remove:(key,id)=>setData(p=>({...p,[key]:(p[key] as Entry[]).filter(x=>x.id!==id)})),profile:p=>setData(prev=>({...prev,profile:p})),reset:()=>setData(seedData()),clear:()=>setData(p=>({...p,enquiries:[],customers:[],quotes:[],stock:[],notes:[]})),error}}>{children}</Context.Provider>
}
export function useBusiness(){const s=useContext(Context);if(!s)throw Error('BusinessProvider missing');return s}
export function downloadFile(name:string,value:string,type='text/plain'){const url=URL.createObjectURL(new Blob([value],{type}));const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
export function csvExport(name:string,rows:object[]){if(!rows.length)return;const keys=Object.keys(rows[0]);const safe=(x:unknown)=>{let s=String(x??'');if(/^[=+\-@\t\r]/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"'};downloadFile(name+'.csv',[keys.map(safe).join(','),...rows.map(row=>keys.map(key=>safe((row as Record<string,unknown>)[key])).join(','))].join('\n'),'text/csv;charset=utf-8')}
export const age=(s:string)=>Math.max(0,Math.floor((Date.now()-new Date(s+'T00:00:00').getTime())/86400000))
