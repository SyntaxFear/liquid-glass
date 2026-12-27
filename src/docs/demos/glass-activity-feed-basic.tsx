import { Comment01Icon, FavouriteIcon, ImageAdd01Icon, Task01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'

import { GlassActivityFeed, type GlassActivityEntry } from '@/components/liquid-glass/glass-activity-feed'
import { GlassChip } from '@/components/liquid-glass/glass-chip'

const HOUR = 36e5
const now = Date.now()
const link = 'py-0.5 font-medium underline decoration-current/30 underline-offset-2 hover:decoration-current'
const like = (id: string, name: string, hours: number): GlassActivityEntry => ({
  id,
  people: [{ name }],
  action: (
    <>
      liked <a className={link} href="#harbour">Harbour plan</a>
    </>
  ),
  time: now - hours * HOUR,
  icon: <HugeiconsIcon icon={FavouriteIcon} strokeWidth={3} />,
  tone: 'red',
  group: 'like harbour',
})

const ITEMS: GlassActivityEntry[] = [
  {
    id: 'comment',
    people: [{ name: 'Kwame Mensah' }],
    action: (
      <>
        commented on <a className={link} href="#harbour">Harbour plan</a>
      </>
    ),
    time: now - 0.4 * HOUR,
    icon: <HugeiconsIcon icon={Comment01Icon} strokeWidth={3} />,
    tone: 'blue',
    body: 'Could the ferry stop on the north side? It is out of the wind there.',
    unread: true,
  },
  like('l1', 'Ana Beridze', 1),
  like('l2', 'Priya Raman', 2),
  like('l3', 'Jonas Weber', 2.5),
  like('l4', 'Amara Osei', 3),
  like('l5', 'Tomás Oliveira', 3.2),
  {
    id: 'done',
    people: [{ name: 'Yuki Ono' }],
    action: (
      <>
        moved Boat list to <GlassChip size="sm">Done</GlassChip>
      </>
    ),
    time: now - 26 * HOUR,
    icon: <HugeiconsIcon icon={Task01Icon} strokeWidth={3} />,
    tone: 'green',
  },
  {
    id: 'photos',
    people: [{ name: 'Mina Sato' }, { name: 'Ana Beridze' }],
    action: 'added 12 photos',
    time: now - 28 * HOUR,
    icon: <HugeiconsIcon icon={ImageAdd01Icon} strokeWidth={3} />,
  },
]
const COLS = 13
const ROWS = 14

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}
// Five people liked the same plan, one after another: that is one entry, and 3 others unfolds them. Point at an
// hour for the whole date. Behind them, only the Press demo's fine grid on the page's own colour: plain DOM, every
// cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex min-h-[34rem] w-full max-w-xl justify-center py-10">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassActivityFeed aria-label="Activity" className="max-w-110 text-neutral-900 dark:text-white" items={ITEMS} />
    </div>
  )
}
