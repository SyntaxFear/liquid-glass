'use client'

import { useState } from 'react'

import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassWorldClock } from '@/components/liquid-glass/glass-world-clock'

const DAY = Date.UTC(2026, 9, 16)
const CITIES = [{ timeZone: 'Europe/London' }, { timeZone: 'America/Los_Angeles' }, { timeZone: 'Australia/Sydney' }]

// When is everyone awake? `at` is a moment of yours: here the slider's, by London's clock (an hour ahead of
// UTC in October), so every place moves with it and says which day it is there.
export default function Demo() {
  const [minutes, setMinutes] = useState(9 * 60)
  return (
    <GlassCard className="flex w-96 max-w-full flex-col gap-4 p-5">
      <RangeSlider label="Call on October 16" value={minutes} onChange={setMinutes} min={0} max={1425} step={15} format={(value) => `${Math.floor(value / 60)}:${String(value % 60).padStart(2, '0')} in London`} startIcon="none" endIcon="none" showValue={false} />
      <GlassWorldClock variant="bare" aria-label="The call in each place" at={DAY + (minutes - 60) * 60000} home="Europe/London" cities={CITIES} className="-mx-3.5 -mb-2 w-[calc(100%+1.75rem)] p-0" />
    </GlassCard>
  )
}
