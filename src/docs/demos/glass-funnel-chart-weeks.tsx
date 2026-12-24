import { useState } from 'react'

import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'

const WEEKS = {
  before: [
    { label: 'Invited', value: 860 },
    { label: 'Opened the letter', value: 512 },
    { label: 'Answered', value: 148, tone: 'orange' as const },
    { label: 'Came', value: 131 },
  ],
  after: [
    { label: 'Invited', value: 840 },
    { label: 'Opened the letter', value: 596 },
    { label: 'Answered', value: 402 },
    { label: 'Came', value: 344 },
  ],
}

// The step that loses the most has a colour of its own: the one place where a second colour says something.
// Change it: every bar goes over into its new width, and its numbers with it.
export default function Demo() {
  const [shown, setShown] = useState<'before' | 'after'>('before')
  return (
    <div className="flex w-full max-w-xl flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-[17px] leading-6 font-semibold">Summer party</h3>
        <GlassTabs
          aria-label="Letter"
          size="sm"
          value={shown}
          onValueChange={setShown}
          options={[
            { value: 'before', label: 'Old letter' },
            { value: 'after', label: 'New letter' },
          ]}
        />
      </div>
      <GlassFunnelChart aria-label="Summer party, from the invitation to the door" data={WEEKS[shown]} xLabel="Step" valueLabel="People" height={200} />
    </div>
  )
}
