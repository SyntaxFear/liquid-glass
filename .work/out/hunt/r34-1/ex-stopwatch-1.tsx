'use client'

import { useState } from 'react'

import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
import { GlassText } from '@/components/liquid-glass/glass-typography'

// On a panel of your own, in whole seconds that roll, and with no laps: the time that went into a task.
// It keeps nothing itself but tells you the time at every Stop.
export default function Demo() {
  const [spent, setSpent] = useState(5025000)
  return (
    <GlassPanel className="flex w-80 max-w-full flex-col gap-4 p-5">
      <div>
        <div className="text-[15px] font-semibold">Draw the invitation</div>
        <GlassText size="sm" tone="quiet">
          {Math.floor(spent / 60000)} minutes so far
        </GlassText>
      </div>
      <GlassStopwatch
        variant="plain"
        size="sm"
        precision={0}
        lappable={false}
        aria-label="Time on this task"
        defaultValue={spent}
        onRunningChange={(running, ms) => running || setSpent(ms)}
        onReset={() => setSpent(0)}
        className="w-full"
      />
    </GlassPanel>
  )
}
