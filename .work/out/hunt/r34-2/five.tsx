import { useState } from 'react'
import { GlassCardInput } from '@/components/liquid-glass/glass-card-input'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'
const w = (typeof window === 'undefined' ? {} : window) as any
const log = (name: string) => (v?: any) => void (w['L_' + name] = [...(w['L_' + name] ?? []), v])
export const Card = () => {
  const [ready, set] = useState<any>(null)
  return <form onSubmit={(e) => { e.preventDefault(); log('sent')([...new FormData(e.currentTarget)]) }}><output id="r">{JSON.stringify(ready)}</output><GlassField><GlassFieldLabel>Card</GlassFieldLabel><GlassCardInput id="cn" data-x="1" autoFocus required className="w-full" onValueChange={(card, d) => { log('v')({ ...card, ...d }); set(d.complete ? card : null) }} onBlur={() => log('blur')(1)} /><GlassFieldError match="valueMissing">Enter your card.</GlassFieldError><GlassFieldError match="customError" /></GlassField><button>Pay</button><button type="reset">Reset</button></form>
}
export const Cards = () => (
  <form className="flex flex-col gap-3" onSubmit={(e) => { e.preventDefault(); log('sent')([...new FormData(e.currentTarget)]) }}>
    <GlassCardInput aria-label="A" size="sm" defaultValue={{ number: '6200 0000 0000 0000 003', expiry: '2034-12', cvc: '123' }} className="w-[280px]" name="card" />
    <GlassCardInput aria-label="B" size="lg" defaultValue={{ number: '4242-4242-4242-4242', expiry: '12/2034' }} className="w-[250px]" brands={['mastercard']} marks={{ visa: <b>VV</b> }} />
    <GlassCardInput aria-label="C" readOnly defaultValue={{ number: '378282246310005', expiry: '1234' }} labels={{ expiry: 'Bis', cvc: 'Code', cvcHint: 'XXX' }} marks={{ amex: <b>AX</b> }} />
    <GlassCardInput aria-label="D" disabled name="d" defaultValue={{ number: '4' }} />
    <div className="w-[25rem]"><GlassCardInput aria-label="E" className="w-full" /></div>
    <div className="w-[26.5rem]"><GlassCardInput aria-label="F" className="w-full" /></div>
    <button>Pay</button>
  </form>
)
const plans = [
  { value: 'solo', title: 'Solo', price: 0, unit: 'for good', features: ['1 seat', { label: 'Shared pages', included: false }], disabled: true },
  { value: 'team', title: 'Team', description: 'For a few', price: { month: 15, year: 12.5 }, originalPrice: { month: 15, year: 15 }, highlighted: true, badge: 'Most', featuresTitle: 'Everything in Solo, and', features: ['10 seats'], actionLabel: 'Take it' },
  { value: 'big', title: 'Big', price: null, priceLabel: "Let's talk", href: { year: '#y', month: '#m' } }, { value: 'x', title: 'X', price: 1200 },
]
export const Prices = () => <GlassPricingTable id="t" data-x="1" periods={[{ value: 'month', label: 'Monthly', unit: 'a month' }, { value: 'year', label: 'Yearly −20%', unit: 'a month, paid yearly' }]} defaultPeriod="year" onPeriodChange={log('p')} plans={plans} currentPlan="x" currentPeriod="month" currency="EUR" compare={[{ label: 'Head' }, { label: 'Seats', values: { solo: 1, team: true, big: false } }]}
  onChoose={(plan, period) => { log('c')([plan, period]); const n = (w.n = (w.n ?? 0) + 1); return new Promise((done, no) => setTimeout(() => (n === 1 ? no(new DOMException('', 'AbortError')) : n === 2 ? done(false) : n === 3 ? no(new Error('x')) : done(1)), 500)) }} />
export const PricesPlain = () => <GlassPricingTable variant="glass" plans={plans.slice(1).map((p) => ({ ...p, highlighted: false, price: 9 }))} onChoose={log('c')} />
