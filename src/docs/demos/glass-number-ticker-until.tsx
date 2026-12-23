import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassNumberTicker } from '@/components/liquid-glass/glass-number-ticker'

const DAY = 86_400_000

// Down to a time: the digits of each cell roll back as the seconds go. Press the button for one that is
// ten seconds away, and see what `onEnd` does. Under it the same on one pane of glass, over a picture.
export default function Demo() {
  const [until, setUntil] = useState(() => Date.now() + 12 * DAY + 5 * 3_600_000 + 150_000)
  const [soon, setSoon] = useState(() => Date.now() + 4 * 3_600_000 + 90_000)
  const [open, setOpen] = useState(false)
  return (
    <div className="flex w-full flex-col items-center gap-8">
      <div className="flex flex-col items-center gap-4">
        <p role="status" className="text-sm font-medium text-neutral-900 dark:text-white">
          {open ? 'Booking is open' : 'Booking for the summer opens in'}
        </p>
        <GlassNumberTicker until={until} onEnd={() => setOpen(true)} />
        <GlassButton
          size="sm"
          onClick={() => {
            setOpen(false)
            setUntil(Date.now() + 10_000)
          }}
        >
          Ten seconds
        </GlassButton>
      </div>
      <div className="relative flex h-56 w-full max-w-md items-end justify-center overflow-hidden rounded-[28px] bg-[#1e3a8a] p-4">
        <div aria-hidden className="absolute top-6 left-10 size-14 rounded-full bg-[#fde68a]" />
        <div aria-hidden className="absolute -right-10 -bottom-32 size-72 rounded-full bg-[#7e22ce]" />
        <div aria-hidden className="absolute -bottom-40 -left-12 size-72 rounded-full bg-[#0f766e]" />
        <GlassNumberTicker variant="glass" until={soon} units={['hours', 'minutes', 'seconds']} onEnd={() => setSoon(Date.now() + 4 * 3_600_000)} aria-label="Until the night train leaves" />
      </div>
    </div>
  )
}
