import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Calendar03Icon, Camera01Icon, Location01Icon, MusicNote01Icon, Note01Icon, UserAdd01Icon } from '@hugeicons/core-free-icons'

import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'

const COLS = 13
const ROWS = 9

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

const KINDS = [
  { label: 'Photo', icon: Camera01Icon },
  { label: 'Note', icon: Note01Icon },
  { label: 'Place', icon: Location01Icon },
  { label: 'Date', icon: Calendar03Icon },
  { label: 'Song', icon: MusicNote01Icon },
  { label: 'Friend', icon: UserAdd01Icon },
]

// Press the plus, and the actions bud off it on all sides. Or press, pull towards one and let go: the
// one that is pointed at swells and says its name. Try it a second time without looking.
// Behind it is Popover's grid: plain DOM, fainter towards the edge.
export default function Demo() {
  const [last, setLast] = useState('')
  return (
    <div className="relative isolate flex h-[22rem] w-full max-w-xl items-center justify-center">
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
      <GlassRadialMenu label="Add" items={KINDS.map(({ label, icon }) => ({ label, icon: <HugeiconsIcon icon={icon} />, onSelect: () => setLast(label) }))} />
      <p role="status" className="absolute inset-x-0 bottom-3 text-center text-[13px] text-neutral-600 dark:text-neutral-400">
        {last && `${last} added`}
      </p>
    </div>
  )
}
