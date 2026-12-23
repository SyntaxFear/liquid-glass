import { useState } from 'react'

import { GlassTimeline } from '@/components/liquid-glass/glass-timeline'
import { GlassButton } from '@/components/liquid-glass/glass-button'

const stages = [
  { id: 'plan', title: 'Drawn', timeLabel: 'March', body: 'Four floors, one garden' },
  { id: 'ground', title: 'Ground broken', timeLabel: 'May' },
  { id: 'frame', title: 'Frame up', timeLabel: 'August', body: 'Larch from Tusheti' },
  { id: 'roof', title: 'Roof on', timeLabel: 'October' },
  { id: 'keys', title: 'Keys', timeLabel: 'December', body: 'Ten families move in' },
]

// Side by side, in a row that scrolls where it does not fit and fades out where there is more. Press
// Next: the line goes on from where it is, and the dot turns as it gets there.
export default function Demo() {
  const [at, setAt] = useState(1)
  return (
    <div className="flex w-full max-w-2xl flex-col items-start gap-6">
      <GlassTimeline orientation="horizontal" size="sm" aria-label="The house" items={stages.map((stage, i) => ({ ...stage, active: i === at }))} className="text-neutral-900 dark:text-white" />
      <GlassButton size="sm" onClick={() => setAt((at + 1) % stages.length)}>
        {at === stages.length - 1 ? 'From the start' : 'Next'}
      </GlassButton>
    </div>
  )
}
