import { HugeiconsIcon } from '@hugeicons/react'
import { DropletIcon, MountainIcon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassProgressCircle } from '@/components/liquid-glass/glass-progress-circle'

// Three goals of one day on the trail, one ring in another under a single pane of glass, with an icon in
// the middle. Drink a glass of water and the innermost ring goes on. The list beside them says which is
// which: colour alone would not.
export default function Demo() {
  const [glasses, setGlasses] = useState(5)
  const goals = [
    { label: 'Steps', value: 14200, max: 18000, color: '#3291FF', text: '14,200 of 18,000' },
    { label: 'Climb', value: 640, max: 900, color: '#34c759', text: '640 of 900 m' },
    { label: 'Water', value: glasses, max: 8, color: '#ff8d28', text: `${glasses} of 8 glasses` },
  ]
  return (
    <div className="flex flex-col items-center gap-7">
      <div className="flex items-center gap-7">
        <GlassProgressCircle size="lg" aria-label="Today on the trail" rings={goals}>
          <HugeiconsIcon icon={MountainIcon} className="size-5" />
        </GlassProgressCircle>
        <ul className="flex flex-col gap-2.5 text-[13px] leading-5">
          {goals.map(({ label, color, text }) => (
            <li key={label} className="flex items-center gap-2.5">
              {/* They must match the rings' colours */}
              <span className="size-2 rounded-full" style={{ background: color }} />
              <span className="font-medium text-neutral-900 dark:text-white">{label}</span>
              <span className="text-neutral-600 tabular-nums dark:text-neutral-400">{text}</span>
            </li>
          ))}
        </ul>
      </div>
      <GlassButton icon={<HugeiconsIcon icon={DropletIcon} />} iconPosition="start" onClick={() => setGlasses(glasses === 8 ? 0 : glasses + 1)}>
        {glasses === 8 ? 'Start again' : 'Drink a glass'}
      </GlassButton>
    </div>
  )
}
