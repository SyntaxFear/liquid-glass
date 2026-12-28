import { useState } from 'react'

import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSeatPicker, type GlassSeat } from '@/components/liquid-glass/glass-seat-picker'

const tiers = [
  { id: 'stalls', label: 'Stalls', price: '$84', tone: 'orange' as const },
  { id: 'circle', label: 'Circle', price: '$56', tone: 'green' as const },
  { id: 'balcony', label: 'Balcony', price: '$32' },
]
const costs = { stalls: 84, circle: 56, balcony: 32 }
const tierOf = (row: string) => (row < 'C' ? 'stalls' : row < 'E' ? 'circle' : 'balcony')

/** `count` seats, numbered from left to right, with an aisle in the middle. */
const seats = (row: string, count: number): (GlassSeat | null)[] =>
  Array.from({ length: count + 1 }, (_, i) => (i === count / 2 ? null : { id: `${row}${i < count / 2 ? i + 1 : i}`, tier: tierOf(row) }))

// Rows of different lengths stand in the middle. `gap` leaves room before a row: a passage across. Each tier has its
// colour, its name and its price in the legend, and a screen reader says them with the seat.
const rows = [
  { label: 'A', seats: seats('A', 6) },
  { label: 'B', seats: seats('B', 8) },
  { label: 'C', seats: seats('C', 8), gap: true },
  { label: 'D', seats: seats('D', 8) },
  { label: 'E', seats: seats('E', 8), gap: true },
]
const taken = ['A3', 'A4', 'B1', 'B7', 'B8', 'C4', 'C5', 'D8', 'E2', 'E3']

export default function Demo() {
  const [picked, setPicked] = useState(['D3', 'D4'])
  const total = picked.reduce((sum, id) => sum + costs[tierOf(id)], 0)
  return (
    <GlassPanel className="flex w-full max-w-md flex-col gap-5 p-5">
      <GlassSeatPicker aria-label="Seats" rows={rows} tiers={tiers} taken={taken} value={picked} onValueChange={setPicked} />
      <p aria-live="polite" className="text-center text-sm font-medium tabular-nums">
        {picked.length ? `${picked.length} ${picked.length === 1 ? 'seat' : 'seats'}, $${total}` : 'No seat yet'}
      </p>
    </GlassPanel>
  )
}
