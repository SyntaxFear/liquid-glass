'use client'

import { useState } from 'react'

import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassFlipClock } from '@/components/liquid-glass/glass-flip-clock'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'

const PLACES = [
  { value: 'Europe/Lisbon', label: 'Lisbon' },
  { value: 'America/New_York', label: 'New York' },
  { value: 'Asia/Tokyo', label: 'Tokyo' },
]

// Over a picture the plates stand on a card of glass. Choose another place: only what is different there falls.
export default function Demo() {
  const [place, setPlace] = useState('Europe/Lisbon')
  return (
    <div className="flex w-full flex-col items-center gap-6">
      <div className="relative flex h-60 w-full max-w-md items-center justify-center overflow-hidden rounded-[28px] bg-[#1e3a8a] p-4">
        <div aria-hidden className="absolute top-6 left-10 size-14 rounded-full bg-[#fde68a]" />
        <div aria-hidden className="absolute -right-10 -bottom-32 size-72 rounded-full bg-[#7e22ce]" />
        <div aria-hidden className="absolute -bottom-40 -left-12 size-72 rounded-full bg-[#0f766e]" />
        <GlassCard className="p-5">
          <GlassFlipClock timeZone={place} hour12={false} label={PLACES.find(({ value }) => value === place)?.label} />
        </GlassCard>
      </div>
      <GlassTabs aria-label="Place" value={place} onValueChange={setPlace} options={PLACES} />
    </div>
  )
}
