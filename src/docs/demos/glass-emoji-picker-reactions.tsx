import { useState } from 'react'

import { GlassReactionBar } from '@/components/liquid-glass/glass-emoji-picker'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Move along the pill: the emoji under the pointer swells and the others make room, as in a dock. Under a
// finger, slide and lift it where you want. The + has all the others. The same one again takes it back.
export default function Demo() {
  const [mine, setMine] = useState<string | null>('❤️')
  return (
    <div className="relative isolate flex h-[32rem] w-full max-w-xl justify-center pt-6">
      <div aria-hidden className="absolute top-32 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <div className="flex h-fit w-80 max-w-full flex-col items-start gap-3">
        <GlassReactionBar value={mine} onValueChange={setMine} />
        <div className="relative rounded-[20px] rounded-ss-md bg-white px-4 py-3 text-[15px] leading-5 text-neutral-900 dark:bg-neutral-800 dark:text-white">
          We got the flat by the harbour. Keys on Friday, and there is room for all of you.
          {mine && <span className="absolute end-3 -bottom-4 grid h-7 place-items-center rounded-full border border-black/10 bg-white px-2 text-sm dark:border-white/15 dark:bg-neutral-700">{mine}</span>}
        </div>
      </div>
    </div>
  )
}
