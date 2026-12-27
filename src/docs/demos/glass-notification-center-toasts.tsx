import { HugeiconsIcon } from '@hugeicons/react'
import { SentIcon } from '@hugeicons/core-free-icons'
import { useEffect, useRef, useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassNotificationBell, useToastNotifications } from '@/components/liquid-glass/glass-notification-center'
import { createToaster, GlassToaster } from '@/components/liquid-glass/glass-toast'

const COLS = 13
const ROWS = 9

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

const NEWS = [
  { title: 'Preview is ready', description: 'branch new-header', type: 'success', data: 'Website' },
  { title: 'Inès Moreau', description: 'The contract is signed.', type: 'default', data: 'Mail' },
  { title: 'The backup did not finish', description: 'It will try again tonight', type: 'warning', data: 'Storage' },
  { title: 'Hollis Grant', description: 'Photos from Saturday', type: 'default', data: 'Mail' },
] as const

// Press Send: a toast tells the news and goes by itself, and the bell keeps it and counts. Press the bell: it opens into
// what was said, and what one has seen there is read once it closes. Clear one while its toast still shows, and
// that goes too.
// The toaster here is the demo's own (`createToaster`); in an app, `useToastNotifications()` listens to `toast`.
// Behind them, only the Press demo's fine grid on the page's own colour, centred on the buttons:
// plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [toast] = useState(() => createToaster())
  const [news, setNews] = useToastNotifications({ toaster: toast, from: ({ data }) => ({ group: data as string }) })
  const count = useRef(0)
  // The toasts leave with the demo.
  useEffect(() => () => void toast.dismiss(), [toast])
  return (
    <div className="relative isolate flex h-[28rem] w-full max-w-xl items-start justify-center pt-20">
      <div aria-hidden className="absolute inset-x-0 top-26 -z-10 flex -translate-y-1/2 justify-center overflow-clip">
        <div className="grid shrink-0 grid-cols-[repeat(13,40px)]">
          {Array.from({ length: COLS * ROWS }, (_, i) => (
            <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
              <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
              <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
            </span>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-4">
        <GlassButton size="lg" icon={<HugeiconsIcon icon={SentIcon} />} iconPosition="start" onClick={() => toast(NEWS[count.current++ % NEWS.length])}>
          Send
        </GlassButton>
        <GlassNotificationBell size="lg" align="center" items={news} onItemsChange={setNews} />
      </div>
      <GlassToaster toaster={toast} />
    </div>
  )
}
