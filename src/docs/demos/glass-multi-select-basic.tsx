import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'

const teams = ['Bookings', 'Design', 'Drivers', 'Finance', 'Guides', 'Kitchen', 'Legal', 'Support'].map((label) => ({ value: label.toLowerCase(), label }))

const COLS = 13
const ROWS = 13

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press the field and choose a few: each one becomes a chip, and when a line is full the glass grows
// by another. Then press Backspace: the last chip turns blue, and a second press takes it away.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[34rem] w-full max-w-xl items-start justify-center pt-8">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassField name="share" className="w-80">
        <GlassFieldLabel>Share with</GlassFieldLabel>
        <GlassMultiSelect options={teams} defaultValue={['bookings', 'guides']} placeholder="Add teams" selectAll className="w-full" />
      </GlassField>
    </div>
  )
}
