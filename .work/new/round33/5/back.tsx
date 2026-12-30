import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'
const w = (typeof window === 'undefined' ? {} : window) as any
const plans = [{ value: 'solo', title: 'Solo', price: { month: 5, year: 4 } }, { value: 'team', title: 'Team', price: { month: 15, year: 12 }, highlighted: true }, { value: 'studio', title: 'Studio', price: 40 }]
const periods = [{ value: 'month', label: 'Monthly' }, { value: 'year', label: 'Yearly' }]
/** The checkout is a page of the payment service's: its call goes there and never comes back (as Stripe's own does). */
export function Pay() {
  const q = typeof location === 'undefined' ? '' : location.search
  if (q.includes('paid')) return <p>Payment page</p>
  return <GlassPricingTable plans={plans} periods={periods} onChoose={(plan, period) => { (w.asked ??= []).push(`${plan} ${period}`); if (q.includes('stay')) return new Promise(() => {}); location.href = location.href + '&paid=1'; return q.includes('hang') ? new Promise(() => {}) : Promise.resolve() }} />
}
