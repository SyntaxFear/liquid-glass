'use client'

import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassConfetti } from '@/components/liquid-glass/glass-confetti'
import { GlassProgressCircle } from '@/components/liquid-glass/glass-progress-circle'

// Put money aside until the goal is reached: as the ring closes, `active` turns true and it is thrown out of it.
// The words under the ring say it too, for whoever does not see the paper.
export default function Demo() {
  const [saved, setSaved] = useState(60)
  const reached = saved === 100
  return (
    <div className="flex flex-col items-center gap-6">
      <GlassConfetti active={reached}>
        <GlassProgressCircle size="lg" celebrate value={saved} label={<span role="status">{reached ? 'Goal reached' : 'For the bicycle'}</span>} />
      </GlassConfetti>
      <GlassButton onClick={() => setSaved(reached ? 0 : saved + 20)}>{reached ? 'Start over' : 'Put 20 aside'}</GlassButton>
    </div>
  )
}
