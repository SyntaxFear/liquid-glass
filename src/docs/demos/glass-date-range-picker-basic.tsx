import { useState } from 'react'

import { GlassDateRangePicker, type GlassDateRange } from '@/components/liquid-glass/glass-date-range-picker'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'

const COLS = 15
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press the calendar, then the first day, and move: a band stretches from it to the pointer, and the field
// and the count of nights say how far. Press the last day and it is chosen. Or type both dates.
// On a phone there is one month, and it comes up in a sheet.
// Behind it, only the Press demo's fine grid on the page's own colour, centred on the field: plain DOM,
// every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [stay, setStay] = useState<GlassDateRange | null>(null)
  return (
    <div className="flex h-[34rem] w-full max-w-[38rem] justify-center pt-20">
      <div className="relative isolate h-fit w-[22rem] max-w-full">
        <div aria-hidden className="absolute top-[calc(50%+14px)] left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(15,40px)]">
          {Array.from({ length: COLS * ROWS }, (_, i) => (
            <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
              <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
              <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
            </span>
          ))}
        </div>
        <GlassField name="stay">
          <GlassFieldLabel>Your stay</GlassFieldLabel>
          <GlassDateRangePicker value={stay} onValueChange={setStay} nights size="lg" className="w-full" />
        </GlassField>
      </div>
    </div>
  )
}
