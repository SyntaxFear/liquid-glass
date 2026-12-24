import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassNumberTicker } from '@/components/liquid-glass/glass-number-ticker'

// It counts up as it comes into view: each digit rolls on a drum of its own to its place, one after the
// other from the start, and lands there on a spring. Nothing beside it moves, since it has the room of its
// final width from the first. A new `key` has it count again.
export default function Demo() {
  const [turn, setTurn] = useState(0)
  return (
    <div className="flex flex-col items-center gap-8 text-center">
      <p className="text-neutral-900 dark:text-white">
        <GlassNumberTicker key={turn} value={12480} suffix={<span className="ms-2 text-2xl font-medium tracking-normal text-neutral-600 dark:text-neutral-400">nights</span>} className="text-6xl font-semibold tracking-tight" />
        <span className="mt-2 block text-sm text-neutral-600 dark:text-neutral-400">slept in the mountains, one hut at a time</span>
      </p>
      <GlassButton size="sm" onClick={() => setTurn(turn + 1)}>Count again</GlassButton>
    </div>
  )
}
