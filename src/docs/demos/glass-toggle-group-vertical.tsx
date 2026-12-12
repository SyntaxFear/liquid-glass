import { HugeiconsIcon } from '@hugeicons/react'
import { BicycleIcon, Building03Icon, Layers01Icon, TrafficLightIcon, Train01Icon, WalkingIcon } from '@hugeicons/core-free-icons'

import { GlassToggleGroup, GlassToggleGroupItem } from '@/components/liquid-glass/glass-toggle-group'

// Left: the layers of a map in a stack, and the map between them flat colour in plain DOM. Two that are
// next to each other and on are one shape, down the stack too. Right: words, in the three sizes; the
// last keeps one pressed (`deselectable={false}`).
export default function Demo() {
  return (
    <div className="flex w-full max-w-xl flex-wrap items-center justify-center gap-10">
      <div className="relative isolate h-64 w-72 overflow-hidden rounded-[28px] bg-[#dfe8d5] dark:bg-[#26301f]">
        <span aria-hidden className="absolute inset-y-0 left-[38%] -z-10 w-9 bg-[#f7d774] dark:bg-[#8a6d1d]" />
        <span aria-hidden className="absolute inset-x-0 top-[58%] -z-10 h-6 bg-[#f6f3ea] dark:bg-[#454a4d]" />
        <span aria-hidden className="absolute top-0 right-0 -z-10 h-[48%] w-[44%] rounded-bl-[64px] bg-[#8fc7e8] dark:bg-[#1d4a66]" />
        <span aria-hidden className="absolute bottom-6 left-6 -z-10 size-14 rounded-full bg-[#c9d8b8] dark:bg-[#35452b]" />
        <GlassToggleGroup multiple orientation="vertical" size="lg" aria-label="Layers" defaultValue={['transit', 'traffic']} className="absolute top-4 right-4">
          <GlassToggleGroupItem value="terrain" aria-label="Terrain" icon={<HugeiconsIcon icon={Layers01Icon} />} />
          <GlassToggleGroupItem value="transit" aria-label="Transit" icon={<HugeiconsIcon icon={Train01Icon} />} />
          <GlassToggleGroupItem value="traffic" aria-label="Traffic" icon={<HugeiconsIcon icon={TrafficLightIcon} />} />
          <GlassToggleGroupItem value="buildings" aria-label="Buildings" icon={<HugeiconsIcon icon={Building03Icon} />} />
        </GlassToggleGroup>
      </div>
      <div className="flex flex-col items-start gap-4">
        <GlassToggleGroup multiple size="sm" aria-label="Days" defaultValue={['tue', 'wed']} tone="green">
          <GlassToggleGroupItem value="mon">Mon</GlassToggleGroupItem>
          <GlassToggleGroupItem value="tue">Tue</GlassToggleGroupItem>
          <GlassToggleGroupItem value="wed">Wed</GlassToggleGroupItem>
        </GlassToggleGroup>
        <GlassToggleGroup aria-label="Seat" defaultValue="window">
          <GlassToggleGroupItem value="window">Window</GlassToggleGroupItem>
          <GlassToggleGroupItem value="aisle">Aisle</GlassToggleGroupItem>
        </GlassToggleGroup>
        <GlassToggleGroup size="lg" aria-label="Travel by" defaultValue="walk" deselectable={false} tone="neutral">
          <GlassToggleGroupItem value="walk" icon={<HugeiconsIcon icon={WalkingIcon} />}>
            Walk
          </GlassToggleGroupItem>
          <GlassToggleGroupItem value="cycle" icon={<HugeiconsIcon icon={BicycleIcon} />}>
            Cycle
          </GlassToggleGroupItem>
        </GlassToggleGroup>
      </div>
    </div>
  )
}
