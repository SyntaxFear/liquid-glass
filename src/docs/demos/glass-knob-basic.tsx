import { useState } from 'react'

import { GlassKnob } from '@/components/liquid-glass/glass-knob'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Hold the disc and drag up or down: it swells over its ring, whose colour runs along inside its rim, and
// turns. Go past an end and it gives a little, then comes back. Shift makes it ten times finer, and a
// double press puts back 40.
// Behind it, only the Press demo's fine grid on the page's own colour, centred on the knob: plain DOM,
// every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [volume, setVolume] = useState(40)
  return (
    <div className="relative isolate flex h-[18rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassKnob size="lg" aria-label="Volume" value={volume} defaultValue={40} onValueChange={setVolume} />
    </div>
  )
}
