export type Status = 'New' | 'Follow-up' | 'Won' | 'Lost'
export type Reason = 'Out of stock' | 'Size unavailable' | 'Price objection' | 'Comparing options' | 'Other'
export type Language = 'English' | 'Hindi' | 'Marathi' | 'Hinglish'
export type Theme = 'Light' | 'Dark' | 'System'
export type Plan = 'Demo' | 'Starter' | 'Founder Growth' | 'Growth' | 'Pro'
export interface Enquiry { id: string; customer: string; phone: string; product: string; value: number; status: Status; reason: Reason; date: string; followUp: string; notes: string; consent: boolean }
export interface Customer {id:string; name:string; phone:string; category:string; lastPurchase:string; total:number; consent:boolean; notes:string; lastContact?:string;address?:string}
export interface QuoteItem {name:string; qty:number; price:number}
export interface Quote {id:string; customer:string; phone:string; items:QuoteItem[]; date:string; validUntil:string; status:'Draft'|'Sent'|'Accepted'|'Declined'; notes:string}
export interface Stock {id:string; name:string; category:string; qty:number; cost:number; lastSold:string; reorder:number; expiry?:string}
export interface Note {id:string; title:string; category:string; content:string; updated:string}
export interface Supplier {id:string; name:string; phone:string; email:string; notes:string; consent:boolean; nextOrder:string;address?:string}
export interface Profile {owner:string; business:string; industry:string; city:string; phone:string; email:string; language:Language; plan:Plan; theme?:Theme; gstin?:string; upi?:string; referralCode?:string; referredBy?:string;logo?:string;address?:string;businessCode?:string;onboarded?:boolean;billingPeriod?:1|12}
export type TaxMode = 'None'|'Intra-state'|'Inter-state'
export type PaymentMode = 'Cash'|'UPI'|'Bank'|'Credit'
export interface TransactionItem {stockId:string; name:string; qty:number; price:number; cost:number; hsn?:string}
export interface Transaction {id:string; kind:'Sale'|'Purchase'; date:string; partyId:string; partyName:string; items:TransactionItem[]; discount:number; taxMode:TaxMode; taxRate:number; paid:number; paymentMode:PaymentMode; due:string; notes:string; enquiryId?:string; gstin?:string; businessName?:string; businessCity?:string; businessGstin?:string;businessAddress?:string;businessLogo?:string;partyAddress?:string;partyPhone?:string;sourceBillNo?:string;attachmentId?:string;manual?:boolean;signatureLines?:boolean}
export interface LedgerEntry {id:string; partyId:string; partyName:string; kind:'Receivable'|'Payable'; date:string; due:string; amount:number; reference:string; source:'Manual'|'Sale'|'Purchase'; payments:{id:string; date:string; amount:number; mode:PaymentMode}[]}
export type ImpactCategory='Recovered enquiry profit'|'Supplier savings'|'Repeat customer profit'|'Avoided stock loss'|'Other verified benefit'
export interface ImpactEntry {id:string; date:string; category:ImpactCategory; amount:number; evidence:string}
export interface Referral {id:string; name:string; date:string; status:'Referred'|'Interested'|'Paid (demo)' ; notes:string}
export interface Data {enquiries:Enquiry[]; customers:Customer[]; quotes:Quote[]; stock:Stock[]; notes:Note[]; profile:Profile; suppliers:Supplier[]; transactions:Transaction[]; ledger:LedgerEntry[]; impact:ImpactEntry[]; referrals:Referral[]; activity:string[]}
