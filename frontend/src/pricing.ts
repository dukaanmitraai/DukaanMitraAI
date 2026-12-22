import type {Plan} from './types'
export type PlanInfo={name:Plan;price:number;annual:number;desc:string;features:string[];future?:boolean}
const starter=['Smart billing and sales','Purchase and supplier management','Udhari and payment tracking','Basic inventory and GST records','Digital business card','Manual WhatsApp sharing','Basic reports']
const growth=['Everything in Starter','Business Action Centre & Impact Report','DemandRadar & QuotePilot','StockRescue & BusinessDNA','Retention and statistical forecasting','Bill photo archive & manual entry','Advanced reports and business score']
export const plans:PlanInfo[]=[
 {name:'Demo',price:0,annual:0,desc:'Free demo',features:['7-day sample-data demo','Explore all local modules','Samples only; no real account']},
 {name:'Starter',price:199,annual:1999,desc:'Daily business management',features:starter},
 {name:'Founder Growth',price:399,annual:3499,desc:'Limited first 50 businesses',features:['12-month price protection','Initial setup assistance',...growth]},
 {name:'Growth',price:549,annual:5499,desc:'Business management and growth',features:growth}
]

// Single pricing catalog shared by public pricing, demo plans, referrals and reports.
export const getPlan=(name:Plan):PlanInfo=>plans.find(p=>p.name===(name==='Pro'?'Growth':name))??plans[0]
export const annualSavings=(plan:PlanInfo)=>plan.price*12-plan.annual
export const monthlyPlanCost=(name:Plan,billingPeriod?:number)=>{
 const plan=getPlan(name)
 return billingPeriod===12?Math.round(plan.annual/12*100)/100:plan.price
}
export function formatFounderPrices(template:string){
 const plan=getPlan('Founder Growth')
 const money=(n:number)=>'₹'+n.toLocaleString('en-IN')
 return template.replaceAll('{monthly}',money(plan.price)).replaceAll('{yearly}',money(plan.annual))
}
