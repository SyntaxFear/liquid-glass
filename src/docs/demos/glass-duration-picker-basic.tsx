import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'

const COLS = 13
const ROWS = 11

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

const presets = [
  { name: 'Eggs', value: 10 * 60000 },
  { name: 'Bread', value: 45 * 60000 },
  { name: 'Roast', value: 150 * 60000 },
]

// Flick a wheel and it glides on and lands on an entry; the minutes go round. The buttons set the whole
// of it, and both wheels turn there.
// Behind it, only the Press demo's fine grid on the page's own colour: plain DOM, every cell draws its
// own top and left line, fainter towards the edge.
export default function Demo() {
  const [time, setTime] = useState(45 * 60000)
  return (
    <div className="relative isolate flex min-h-[26rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <div className="flex flex-col items-center gap-5">
        <GlassPanel className="w-72 max-w-full p-5">
          <GlassDurationPicker aria-label="Cook for" step={5} value={time} onValueChange={setTime} className="w-full" />
        </GlassPanel>
        <div className="flex flex-wrap justify-center gap-2">
          {presets.map(({ name, value }) => (
            <GlassButton key={name} size="sm" surface="liquid" onClick={() => setTime(value)}>
              {name}
            </GlassButton>
          ))}
        </div>
      </div>
    </div>
  )
}
