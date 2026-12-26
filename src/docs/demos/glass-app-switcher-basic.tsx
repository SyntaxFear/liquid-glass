import { HugeiconsIcon } from '@hugeicons/react'
import { Calendar03Icon, CreditCardIcon, Mail01Icon, Note01Icon, UserGroupIcon, Video01Icon } from '@hugeicons/core-free-icons'

import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'

const COLS = 13
const ROWS = 9

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

const APPS = [
  { value: 'mail', label: 'Mail', icon: <HugeiconsIcon icon={Mail01Icon} />, color: '#1e6ef4' },
  { value: 'calendar', label: 'Calendar', icon: <HugeiconsIcon icon={Calendar03Icon} />, color: '#df2530' },
  { value: 'calls', label: 'Calls', icon: <HugeiconsIcon icon={Video01Icon} />, color: '#168529' },
  { value: 'notes', label: 'Notes', icon: <HugeiconsIcon icon={Note01Icon} />, color: '#b45309' },
  { value: 'people', label: 'People', icon: <HugeiconsIcon icon={UserGroupIcon} />, color: '#7c3aed' },
  { value: 'billing', label: 'Billing', icon: <HugeiconsIcon icon={CreditCardIcon} /> },
]

// Press the nine dots: the button's glass swells into the pane, and the app that is open is marked. The
// arrow keys go in all four directions. Give an app an `href` and it is a link.
// Behind it is Popover's grid: plain DOM, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[22rem] w-full max-w-xl items-start justify-center pt-12">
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
      <GlassAppSwitcher apps={APPS} defaultValue="mail" align="center" size="lg" />
    </div>
  )
}
