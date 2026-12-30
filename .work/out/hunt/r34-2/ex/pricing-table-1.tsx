'use client'

import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms))

const periods = [
  { value: 'month', label: 'Monthly', unit: 'a month' },
  { value: 'year', label: 'Yearly −20%', unit: 'a month, paid yearly' },
]

const plans = [
  {
    value: 'solo',
    title: 'Solo',
    description: 'For one person and their notes.',
    price: 0,
    unit: 'for good',
    features: ['1 seat', '3 notebooks', { label: 'Shared pages', included: false }],
  },
  {
    value: 'team',
    title: 'Team',
    description: 'For people who write together.',
    price: { month: 15, year: 12 },
    originalPrice: { year: 15 },
    highlighted: true,
    badge: 'Most taken',
    features: ['10 seats', 'As many notebooks as you like', 'Shared pages'],
  },
  {
    value: 'studio',
    title: 'Studio',
    description: 'For a whole company.',
    price: { month: 45, year: 36 },
    originalPrice: { year: 45 },
    features: ['50 seats', 'Everything in Team', 'Your own address'],
  },
]

// Choose another period and the prices roll to it. The button waits for the Promise it is given,
// and no other plan can be taken until it has its answer.
export default function Demo() {
  return <GlassPricingTable plans={plans} periods={periods} defaultPeriod="month" onChoose={() => wait(1200)} className="max-w-3xl" />
}
