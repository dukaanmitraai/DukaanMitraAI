import assert from 'node:assert/strict'
import {plans,getPlan,annualSavings,monthlyPlanCost,formatFounderPrices} from '../src/pricing.ts'

assert.deepEqual(plans.map(({name,price,annual})=>[name,price,annual]),[
 ['Demo',0,0],['Starter',199,1999],['Founder Growth',399,3499],['Growth',549,5499]
])
assert.deepEqual(plans.map(annualSavings),[0,389,1289,1089])
assert.deepEqual(plans.map(p=>monthlyPlanCost(p.name,12)),[0,166.58,291.58,458.25])
assert.deepEqual(plans.map(p=>monthlyPlanCost(p.name,1)),[0,199,399,549])
assert.equal(getPlan('Pro').name,'Growth')
assert.equal(formatFounderPrices('{monthly} / {yearly}'),'₹399 / ₹3,499')
console.log('Pricing tests passed: all final prices, yearly discounts, monthly impact fees, migrated Pro and founder offer.')
