import { useState } from 'react'

import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassToggleGroup, GlassToggleGroupItem } from '@/components/liquid-glass/glass-toggle-group'

const work = { idle: 12, export: 71, render: 94 }

// Give the computer more to do: the ring runs to the new load on the spring of Progress, and the number
// rolls. The ring is parted where a zone begins; as the load comes into the next one the colour changes, and
// so does the word under the name.
export default function Demo() {
  const [doing, setDoing] = useState<keyof typeof work>('export')
  return (
    <div className="flex flex-col items-center gap-6">
      <GlassGauge
        size="lg"
        label="Processor"
        value={work[doing]}
        format={(value) => `${value}%`}
        showRange
        zones={[
          { from: 0, label: 'Normal', tone: 'green' },
          { from: 60, label: 'Busy', tone: 'orange' },
          { from: 85, label: 'Too much', tone: 'red' },
        ]}
      />
      <GlassToggleGroup deselectable={false} aria-label="What it does" value={doing} onValueChange={(next) => next && setDoing(next)}>
        <GlassToggleGroupItem value="idle">Idle</GlassToggleGroupItem>
        <GlassToggleGroupItem value="export">Export</GlassToggleGroupItem>
        <GlassToggleGroupItem value="render">Render</GlassToggleGroupItem>
      </GlassToggleGroup>
    </div>
  )
}
