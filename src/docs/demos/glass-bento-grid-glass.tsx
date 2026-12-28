import { HugeiconsIcon } from '@hugeicons/react'
import { BatteryFullIcon, CloudIcon, MusicNote01Icon } from '@hugeicons/core-free-icons'

import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'

// Over a picture the tiles are GlassCards (`variant="glass"`). Three columns and lower rows, and the tall tile
// stands at the side.
export default function Demo() {
  return (
    <div className="relative isolate w-full max-w-xl py-6">
      <span aria-hidden className="absolute top-0 left-[4%] -z-10 size-56 rounded-full bg-[#0a84ff]" />
      <span aria-hidden className="absolute right-[6%] bottom-0 -z-10 size-60 rounded-full bg-[#ff9f0a]" />
      <GlassBentoGrid variant="glass" columns={3} rowHeight={136}>
        <GlassBentoTile across={2} title="Lisbon" description="Clear until the evening">
          <p className="text-[40px] leading-none font-light tracking-tight">24°</p>
        </GlassBentoTile>
        <GlassBentoTile down={2}>
          <div className="flex h-full flex-col justify-between gap-6">
            <HugeiconsIcon icon={MusicNote01Icon} className="size-6" />
            <div>
              <p className="text-[17px] leading-6 font-semibold">Night at the opera</p>
              <p className="text-sm opacity-70">Tonight, 20:30</p>
            </div>
          </div>
        </GlassBentoTile>
        <GlassBentoTile title="82%" description="Phone">
          <HugeiconsIcon icon={BatteryFullIcon} className="size-6" />
        </GlassBentoTile>
        <GlassBentoTile title="Backed up" description="An hour ago">
          <HugeiconsIcon icon={CloudIcon} className="size-6" />
        </GlassBentoTile>
      </GlassBentoGrid>
    </div>
  )
}
