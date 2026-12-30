'use client'

import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'

const plans = [
  { value: 'hobby', title: 'Hobby', price: 4, unit: 'a month' },
  { value: 'shop', title: 'Shop', price: 19, unit: 'a month', highlighted: true },
  { value: 'chain', title: 'Chain', price: null, priceLabel: "Let's talk", href: '#contact', actionLabel: 'Write to us' },
]

const compare = [
  { label: 'Products', values: { hobby: 25, shop: '1,000', chain: 'No limit' } },
  { label: 'Shops', values: { hobby: 1, shop: 3, chain: 'No limit' } },
  { label: 'Selling' },
  { label: 'Coupons', values: { hobby: false, shop: true, chain: true } },
  { label: 'Your own receipts', values: { hobby: false, shop: true, chain: true } },
  { label: 'A till for each shop', values: { hobby: false, shop: false, chain: true } },
]

// What each plan has, line by line, in a GlassTable under them. `currentPlan` is the one somebody has.
export default function Demo() {
  return <GlassPricingTable plans={plans} compare={compare} currentPlan="hobby" onChoose={() => {}} className="max-w-3xl" />
}
