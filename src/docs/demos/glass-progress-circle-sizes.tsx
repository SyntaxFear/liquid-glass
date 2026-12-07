import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass'
import { GlassProgressCircle } from '@/components/liquid-glass/glass-progress-circle'

const maps = [
  { name: 'Svaneti', size: '148 MB', got: 100 },
  { name: 'Kazbegi', size: '92 MB', got: 71 },
  { name: 'Lagodekhi', size: '64 MB', got: 18 },
  { name: 'Tusheti', size: '120 MB', got: null },
]
const steps = ['Bag', 'Tent', 'Stove', 'Food', 'Map']

// The two small sizes are plain rings, for rows and lines of text; the last map has not begun, so its
// ring runs. Beneath them a ring in five pieces, for work that goes in steps: press Next and one more
// fills, and the last one brings a check.
export default function Demo() {
  const [packed, setPacked] = useState(2)
  return (
    <div className="flex w-full max-w-xs flex-col gap-8">
      <ul className="text-sm text-neutral-900 dark:text-white">
        {maps.map(({ name, size, got }) => (
          <li key={name} className="flex h-12 items-center gap-3 border-b border-black/10 last:border-0 dark:border-white/15">
            <span className="flex-1 font-medium">{name}</span>
            <span className="text-neutral-600 tabular-nums dark:text-neutral-400">{size}</span>
            <GlassProgressCircle size="xs" celebrate value={got ?? 0} indeterminate={got === null} aria-label={`Map of ${name}`} />
          </li>
        ))}
      </ul>
      <div className="flex items-center gap-4">
        <GlassProgressCircle value={packed} max={steps.length} segments={steps.length} celebrate format={(value) => `${value}/${steps.length}`} aria-label="Packed" />
        <p className="flex-1 text-sm">
          <span className="block font-medium text-neutral-900 dark:text-white">{packed === steps.length ? 'All packed' : steps[packed]}</span>
          <span className="text-neutral-600 dark:text-neutral-400">{packed === steps.length ? 'See you at the trailhead' : `Step ${packed + 1} of ${steps.length}`}</span>
        </p>
        <GlassButton size="sm" onClick={() => setPacked(packed === steps.length ? 0 : packed + 1)}>
          {packed === steps.length ? 'Unpack' : 'Next'}
        </GlassButton>
      </div>
    </div>
  )
}
