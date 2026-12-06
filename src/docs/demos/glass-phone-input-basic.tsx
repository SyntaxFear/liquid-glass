import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'

const COLS = 13
const ROWS = 11

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press the flag and look for a country by its name or its code: the list swells out of the whole
// field. Write a number and it is grouped as it is written there; paste one that begins with + and
// the flag goes along.
// Behind it, only the Press demo's fine grid on the page's own colour: plain DOM, every cell draws its
// own top and left line, fainter towards the edge.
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
      <GlassField name="phone" className="w-80">
        <GlassFieldLabel>Phone</GlassFieldLabel>
        <GlassPhoneInput size="lg" defaultCountry="TR" defaultValue="+905321234567" className="w-full" />
      </GlassField>
    </div>
  )
}
