'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { Rocket01Icon, SquareLock02Icon } from '@hugeicons/core-free-icons'

import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'

const done = () => {}

// `tone` is the colour that runs, `duration` how long it takes. With `iconOnly` the words are its name.
export default function Demo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <GlassHoldButton tone="blue" icon={<HugeiconsIcon icon={Rocket01Icon} />} successLabel="Lift-off" resetAfter={1600} duration={2000} onConfirm={done}>
        Hold to launch
      </GlassHoldButton>
      <GlassHoldButton tone="green" successLabel="Approved" resetAfter={1600} duration={800} onConfirm={done}>
        Hold to approve
      </GlassHoldButton>
      <GlassHoldButton tone="neutral" iconOnly icon={<HugeiconsIcon icon={SquareLock02Icon} />} resetAfter={1600} onConfirm={done}>
        Hold to lock
      </GlassHoldButton>
    </div>
  )
}
