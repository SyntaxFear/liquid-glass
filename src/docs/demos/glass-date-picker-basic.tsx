import { addDays, startOfWeek } from '@ui-sdk/react/date'

import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'

const presets = [
  { label: 'Tomorrow', value: (today: string) => addDays(today, 1) },
  { label: 'Next Monday', value: (today: string) => addDays(startOfWeek(today, 1), 7) },
]

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Type a date: a part that is full goes on to the next, and ↑ and ↓ step it. Or press the calendar: it
// swells out of the field, on a neck that stretches and snaps; choose a day and it goes back in.
// Behind it, only the Press demo's fine grid on the page's own colour, centred on the field: plain DOM,
// every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="flex h-[36rem] w-full max-w-xl justify-center pt-20">
      <div className="relative isolate h-fit w-72 max-w-full">
        <div aria-hidden className="absolute top-[calc(50%+14px)] left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
          {Array.from({ length: COLS * ROWS }, (_, i) => (
            <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
              <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
              <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
            </span>
          ))}
        </div>
        <GlassField name="due">
          <GlassFieldLabel>Due</GlassFieldLabel>
          <GlassDatePicker presets={presets} size="lg" className="w-full" />
        </GlassField>
      </div>
    </div>
  )
}
