import { useState } from 'react'

import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassCard } from '@/components/liquid-glass/glass-card'

const DAY = Date.UTC(2026, 9, 16)
const PLACES = [
  { label: 'London', timeZone: 'Europe/London' },
  { label: 'New York', timeZone: 'America/New_York' },
  { label: 'Tokyo', timeZone: 'Asia/Tokyo' },
]

// Drag the slider: `at` is a moment of yours, and the hands of all three go to it, each the shorter way
// round. On a card of your own a clock is `bare`: the card is the glass.
export default function Demo() {
  const [minutes, setMinutes] = useState(9 * 60)
  return (
    <GlassCard className="flex w-96 max-w-full flex-col gap-6 p-5">
      <div className="grid grid-cols-3 justify-items-center gap-2">
        {PLACES.map((place) => (
          <GlassAnalogClock key={place.label} {...place} at={DAY + (minutes - 60) * 60_000} size="md" variant="bare" />
        ))}
      </div>
      <RangeSlider label="Call" value={minutes} onChange={setMinutes} min={0} max={1435} step={5} format={(value) => `${Math.floor(value / 60)}:${String(value % 60).padStart(2, '0')} in London`} startIcon="none" endIcon="none" showValue={false} />
    </GlassCard>
  )
}
