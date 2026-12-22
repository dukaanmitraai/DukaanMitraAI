import type {Plan} from './types'
export type PlanInfo={name:Plan;price:number;annual:number;desc:string;features:string[];future?:boolean}
const starter=['Smart billing and sales','Purchase and supplier management','Udhari and payment tracking','Basic inventory and GST records','Digital business card','Manual WhatsApp sharing','Basic reports']
const growth=['Everything in Starter','Business Action Centre & Impact Report','DemandRadar & QuotePilot','StockRescue & BusinessDNA','Retention and statistical forecasting','Bill photo archive & manual entry','Advanced reports and business score']
export const plans:PlanInfo[]=[
 {name:'Demo',price:0,annual:0,desc:'Free demo',features:['7-day sample-data demo','Explore all local modules','Samples only; no real account']},
 {name:'Starter',price:199,annual:1999,desc:'Daily business management',features:starter},
 {name:'Founder Growth',price:299,annual:2999,desc:'Limited first 50 businesses',features:['12-month price protection','Initial setup assistance',...growth]},
 {name:'Growth',price:399,annual:3999,desc:'Business management and growth',features:growth}
]
