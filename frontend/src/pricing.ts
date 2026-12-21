import type {Plan} from './types'
export type PlanInfo={name:Plan;price:number;desc:string;features:string[];future?:boolean}
const starter=['Smart billing and sales','Purchase and supplier management','Udhari and payment tracking','Basic inventory and GST records','Digital business card','Manual WhatsApp sharing','Basic reports']
const growth=['Everything in Starter','Business Action Centre & Impact Report','DemandRadar & QuotePilot','StockRescue & BusinessDNA','Retention and statistical forecasting','Local bill scanner beta','Advanced reports and business score']
export const plans:PlanInfo[]=[
 {name:'Demo',price:0,desc:'Free demo',features:['7-day sample-data demo','Explore all local modules','Samples only; no real account']},
 {name:'Starter',price:199,desc:'Daily business management',features:starter},
 {name:'Founder Growth',price:299,desc:'Limited first 50 businesses',features:['12-month price protection','Initial setup assistance',...growth]},
 {name:'Growth',price:399,desc:'Business management and growth',features:growth},
 {name:'Pro',price:699,desc:'Coming later',features:['Everything in Growth','Multi-branch management','Staff permissions','Priority support'],future:true}
]
