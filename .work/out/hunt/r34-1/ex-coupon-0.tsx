'use client'

import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'

const wait = () => new Promise((resolve) => setTimeout(resolve, 900))

// Copy the code, or press Apply: it waits for the shop, says Applied and stays so. The second one has seen its
// last day: it says so, and cannot be taken.
export default function Demo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <GlassCoupon offer="20% off" title="Your first order" description="On everything but gift cards" code="HELLO20" expires="2099-01-31" onApply={wait} />
      <GlassCoupon offer="$5 off" title="Autumn days" description="From $40" code="LEAVES5" expires="2026-11-30" onApply={wait} />
    </div>
  )
}
