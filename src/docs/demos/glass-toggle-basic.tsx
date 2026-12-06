import { HugeiconsIcon } from '@hugeicons/react'
import { MicIcon, MicOff01Icon, PinIcon, StarIcon } from '@hugeicons/core-free-icons'

import { GlassToggle } from '@/components/liquid-glass/glass-toggle'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press one near its edge: the colour runs in from that point, and the outline of the icon fills.
// Press it again somewhere else, and it runs out there.
// Behind them, the Press demo's fine grid on the page's own colour, centred on the row: plain DOM,
// every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[18rem] w-full max-w-xl items-center justify-center gap-3">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassToggle size="lg" defaultPressed icon={<HugeiconsIcon icon={PinIcon} />} pressedIcon={<HugeiconsIcon icon={PinIcon} className="fill-current" />}>
        Pin
      </GlassToggle>
      <GlassToggle size="lg" aria-label="Favourite" icon={<HugeiconsIcon icon={StarIcon} />} pressedIcon={<HugeiconsIcon icon={StarIcon} className="fill-current" />} />
      <GlassToggle size="lg" tone="red" icon={<HugeiconsIcon icon={MicIcon} />} pressedIcon={<HugeiconsIcon icon={MicOff01Icon} />}>
        Mute
      </GlassToggle>
    </div>
  )
}
