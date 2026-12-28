import { HugeiconsIcon } from '@hugeicons/react'
import { Calendar03Icon, GitBranchIcon, Mail01Icon } from '@hugeicons/core-free-icons'

import { GlassNotificationCenter } from '@/components/liquid-glass/glass-notification-center'

const COLS = 13
const ROWS = 11

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

const ago = (minutes: number) => Date.now() - minutes * 60_000
const mail = <HugeiconsIcon icon={Mail01Icon} />
const calendar = <HugeiconsIcon icon={Calendar03Icon} />
const branch = <HugeiconsIcon icon={GitBranchIcon} />

const NEWS = [
  { id: 'contract', group: 'Mail', title: 'Inès Moreau', description: 'The contract is signed. Thank you both!', media: mail, time: ago(2) },
  { id: 'photos', group: 'Mail', title: 'Hollis Grant', description: 'Photos from Saturday', media: mail, time: ago(48) },
  { id: 'invoice', group: 'Mail', title: 'Studio North', description: 'Invoice 214 is ready', media: mail, time: ago(180), read: true },
  { id: 'train', group: 'Mail', title: 'Rail Europe', description: 'Your seats to Lyon', media: mail, time: ago(1500), read: true },
  { id: 'review', group: 'Calendar', title: 'Design review', description: 'In ten minutes, Room 2', media: calendar, time: ago(5) },
  { id: 'build', group: 'Website', title: 'Preview is ready', description: 'branch new-header', media: branch, time: ago(260), read: true },
]

// Two of Mail show, the rest is behind them: "2 more" unfolds it. Clear one from its three dots, or draw it aside
// under a finger; clear a group with its cross, or everything at the top. The dot says what is unread, and the
// same menu turns it.
// Behind it, only the Press demo's fine grid on the page's own colour, centred on the pane:
// plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex min-h-[34rem] w-full max-w-xl items-center justify-center">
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
      <GlassNotificationCenter defaultItems={NEWS} maxVisible={2} />
    </div>
  )
}
