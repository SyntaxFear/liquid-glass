import { useState } from 'react'

import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'

// Six rows with two aisles: `null` is a place without a seat.
const rows = ['A', 'B', 'C', 'D', 'E', 'F'].map((label) => ({
  label,
  seats: [1, 2, null, 3, 4, 5, 6, null, 7, 8].map((n) => (n ? `${label}${n}` : null)),
}))
const taken = ['A4', 'A5', 'B1', 'B2', 'C5', 'C6', 'D3', 'E7', 'E8', 'F1']

// Press a seat to take it, and again to give it back. With the keyboard the arrow keys go in all four directions.
// With `max` a seat too many gives a small shake.
export default function Demo() {
  const [seats, setSeats] = useState(['C3', 'C4'])
  return (
    <GlassCard className="flex w-full max-w-lg flex-col gap-5 rounded-[32px] p-5">
      <GlassSeatPicker aria-label="Seats" stage="Screen" rows={rows} taken={taken} max={4} value={seats} onValueChange={setSeats} />
      <GlassSoftButton size="xl" variant="solid" disabled={!seats.length} className="w-full">
        {seats.length ? `Reserve ${[...seats].sort().join(', ')}` : 'Pick a seat'}
      </GlassSoftButton>
    </GlassCard>
  )
}
