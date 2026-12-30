'use client'

import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'

const plans = [
  { value: 'day', title: 'Day pass', description: 'The wall and the showers.', price: 14, unit: 'a day', features: ['Shoes to borrow', 'Open until ten'] },
  { value: 'member', title: 'Member', description: 'Come as often as you like.', price: 49, unit: 'a month', highlighted: true, features: ['Shoes to borrow', 'A locker of your own', 'Two friends a month'] },
]

// Over a picture of yours each plan is a card of glass.
export default function Demo() {
  return (
    <div className="relative flex w-full max-w-2xl justify-center overflow-clip rounded-[20px] bg-[#2b7a99] px-4 py-8">
      <span aria-hidden className="absolute -start-12 top-6 size-60 rounded-full bg-[#f2c14e]" />
      <span aria-hidden className="absolute -end-10 -bottom-14 size-64 rounded-full bg-[#e4573d]" />
      <span aria-hidden className="absolute start-1/2 -top-12 size-40 rounded-full bg-[#5b3f86]" />
      <GlassPricingTable variant="glass" plans={plans} onChoose={() => {}} className="relative max-w-lg" />
    </div>
  )
}
