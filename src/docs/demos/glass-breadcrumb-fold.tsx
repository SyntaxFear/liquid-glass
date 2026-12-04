import { useState } from 'react'

import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { GlassBreadcrumb, GlassBreadcrumbItem } from '@/components/liquid-glass/glass-breadcrumb'

const levels = ['Home', 'Clients', 'Studio Amara', 'Photos']

// Drag the slider: the panel gets narrower, and the levels fold one by one from the top, never the
// first or the last. The second trail shows three at the most (`maxItems`), however much room it has.
export default function Demo() {
  const [width, setWidth] = useState(92)
  return (
    <div className="flex w-full min-h-[13rem] max-w-lg flex-col items-center justify-center gap-8">
      <div className="flex flex-col gap-1 rounded-[20px] border border-black/10 bg-white p-4 dark:border-white/15 dark:bg-neutral-900" style={{ width: `${width}%` }}>
        {[undefined, 3].map((most) => (
          <GlassBreadcrumb key={most ?? 'all'} aria-label={most ? 'At most three' : 'As many as fit'} maxItems={most}>
            {levels.map((name) => (
              <GlassBreadcrumbItem key={name} href={`#${name.toLowerCase().replace(/ /g, '-')}`}>
                {name}
              </GlassBreadcrumbItem>
            ))}
            <GlassBreadcrumbItem>Cover</GlassBreadcrumbItem>
          </GlassBreadcrumb>
        ))}
      </div>
      <div className="w-full max-w-64">
        <RangeSlider label="Width" showValue={false} min={45} max={100} value={width} onChange={setWidth} />
      </div>
    </div>
  )
}
