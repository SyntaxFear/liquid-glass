import { HugeiconsIcon } from '@hugeicons/react'
import { ArchiveIcon, Clock01Icon, Delete02Icon, MailOpenIcon } from '@hugeicons/core-free-icons'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassTooltip, GlassTooltipContent, GlassTooltipShortcut, GlassTooltipTrigger } from '@/components/liquid-glass/glass-tooltip'

const actions = [
  { label: 'Archive', shortcut: 'e', icon: ArchiveIcon },
  { label: 'Snooze', shortcut: 'h', icon: Clock01Icon },
  { label: 'Mark as unread', shortcut: 'shift+u', icon: MailOpenIcon },
  { label: 'Delete', shortcut: 'mod+backspace', icon: Delete02Icon },
]

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Rest the pointer on a button: its name grows out of it, a little past its size, then settled.
// Move along the row and each next name is there at once; Tab does the same from the keyboard.
// Behind them, only the Press demo's fine grid on the page's own colour, centred on the row: plain
// DOM, every cell draws its own top and left line, fainter towards the edge.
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
      {actions.map(({ label, shortcut, icon }) => (
        <GlassTooltip key={label} shortcut={shortcut} type="label">
          <GlassTooltipTrigger asChild>
            <GlassButton size="lg" className="w-12 !px-0" aria-label={label}>
              <HugeiconsIcon icon={icon} />
            </GlassButton>
          </GlassTooltipTrigger>
          <GlassTooltipContent>
            {label}
            <GlassTooltipShortcut />
          </GlassTooltipContent>
        </GlassTooltip>
      ))}
    </div>
  )
}
