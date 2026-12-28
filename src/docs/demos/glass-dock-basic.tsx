import { HugeiconsIcon } from '@hugeicons/react'
import { Calendar03Icon, Camera01Icon, Delete02Icon, Mail01Icon, MusicNote03Icon, Note01Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassDock, GlassDockItem, GlassDockSeparator } from '@/components/liquid-glass/glass-dock'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Move the pointer along the row: the icon under it grows and its neighbours with it. Press Notes,
// which takes a moment to start: it hops until it is open, and then has its dot.
// Behind the dock, the Press demo's fine grid on the page's own colour, centred on it: plain DOM,
// every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [notes, setNotes] = useState(false)
  const start = async () => {
    if (!notes) await new Promise((done) => setTimeout(done, 1600))
    setNotes(true)
  }
  return (
    <div className="relative isolate flex h-[18rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute inset-x-0 top-1/2 -z-10 flex -translate-y-1/2 justify-center overflow-clip">
        <div className="grid shrink-0 grid-cols-[repeat(13,40px)]">
          {Array.from({ length: COLS * ROWS }, (_, i) => (
            <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
              <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
              <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
            </span>
          ))}
        </div>
      </div>
      <GlassDock aria-label="Apps">
        <GlassDockItem label="Mail" icon={<HugeiconsIcon icon={Mail01Icon} />} badge={3} running />
        <GlassDockItem label="Calendar" icon={<HugeiconsIcon icon={Calendar03Icon} />} running />
        <GlassDockItem label="Notes" icon={<HugeiconsIcon icon={Note01Icon} />} running={notes} onSelect={start} />
        <GlassDockItem label="Music" icon={<HugeiconsIcon icon={MusicNote03Icon} />} />
        <GlassDockItem label="Camera" icon={<HugeiconsIcon icon={Camera01Icon} />} />
        <GlassDockSeparator />
        <GlassDockItem label="Bin" icon={<HugeiconsIcon icon={Delete02Icon} />} />
      </GlassDock>
    </div>
  )
}
