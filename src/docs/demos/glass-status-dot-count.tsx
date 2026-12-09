import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassStatusDot } from '@/components/liquid-glass/glass-status-dot'

// How many are in a state, in place of the dot. Close one: it leaves the orange count and rolls into the
// green one. The words around them tell a screen reader, as a status, what has changed.
export default function Demo() {
  const [open, setOpen] = useState(4)
  return (
    <div className="flex flex-col items-center gap-7">
      <div role="status" className="flex gap-6 text-neutral-900 dark:text-white">
        <GlassStatusDot tone="orange" count={open} label="Open" />
        <GlassStatusDot tone="green" count={128 - open} max={999} label="Closed" />
        <GlassStatusDot tone="neutral" count={0} label="Waiting" />
      </div>
      <GlassButton onClick={() => setOpen(open ? open - 1 : 4)}>{open ? 'Close one' : 'Open them again'}</GlassButton>
    </div>
  )
}
