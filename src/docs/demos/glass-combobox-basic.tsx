import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'

const airports = [
  { value: 'AMS', label: 'Amsterdam', description: 'AMS, Schiphol' },
  { value: 'ATH', label: 'Athens', description: 'ATH, Eleftherios Venizelos' },
  { value: 'BCN', label: 'Barcelona', description: 'BCN, El Prat' },
  { value: 'CPH', label: 'Copenhagen', description: 'CPH, Kastrup' },
  { value: 'DUB', label: 'Dublin', description: 'DUB, Collinstown' },
  { value: 'IST', label: 'İstanbul', description: 'IST, Arnavutköy' },
  { value: 'LIS', label: 'Lisbon', description: 'LIS, Humberto Delgado' },
  { value: 'OSL', label: 'Oslo', description: 'OSL, Gardermoen' },
  { value: 'TBS', label: 'Tbilisi', description: 'TBS, Shota Rustaveli' },
  { value: 'VIE', label: 'Vienna', description: 'VIE, Schwechat' },
]

const COLS = 13
const ROWS = 13

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press the field and the whole list swells out of it. Type "lis": the letters that match stand
// out, in a name or in the line under it, and Enter takes the first. The cross that has pinched off
// the field's end empties it.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[30rem] w-full max-w-xl items-start justify-center pt-8">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassField name="to" className="w-72">
        <GlassFieldLabel>Flying to</GlassFieldLabel>
        <GlassCombobox size="lg" options={airports} placeholder="City or airport" empty="No airport found" clearLabel="Clear airport" className="w-full" />
      </GlassField>
    </div>
  )
}
