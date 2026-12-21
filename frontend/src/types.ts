export type Status = 'New' | 'Follow-up' | 'Won' | 'Lost'
export type Reason = 'Out of stock' | 'Size unavailable' | 'Price objection' | 'Comparing options' | 'Other'
export interface Enquiry { id: string; customer: string; phone: string; product: string; value: number; status: Status; reason: Reason; date: string; followUp: string; notes: string; consent: boolean }
export interface Customer {id:string; name:string; phone:string; category:string; lastPurchase:string; total:number; consent:boolean; notes:string}
export interface QuoteItem {name:string; qty:number; price:number}
export interface Quote {id:string; customer:string; phone:string; items:QuoteItem[]; date:string; validUntil:string; status:'Draft'|'Sent'|'Accepted'|'Declined'; notes:string}
export interface Stock {id:string; name:string; category:string; qty:number; cost:number; lastSold:string; reorder:number}
export interface Note {id:string; title:string; category:string; content:string; updated:string}
export interface Profile {owner:string; business:string; industry:string; city:string; phone:string; email:string; language:'English'|'Hindi'|'Marathi'; plan:'Starter'|'Growth'|'Pro'}
export interface Data {enquiries:Enquiry[]; customers:Customer[]; quotes:Quote[]; stock:Stock[]; notes:Note[]; profile:Profile}
