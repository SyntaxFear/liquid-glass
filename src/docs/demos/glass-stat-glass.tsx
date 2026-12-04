import { HugeiconsIcon } from '@hugeicons/react'
import { DropletIcon, MountainIcon } from '@hugeicons/core-free-icons'

import { GlassStat, GlassStatGroup } from '@/components/liquid-glass/glass-stat'

// Over a picture the group lies on one pane of glass, and good or bad is a disc behind the arrow. Four
// figures: side by side where there is room, two and two on a phone, and the hairlines go where they are.
export default function Demo() {
  return (
    <div className="relative flex h-80 w-full max-w-2xl items-end overflow-hidden rounded-[28px] bg-[#7dd3fc] p-3">
      <div aria-hidden className="absolute top-8 right-20 size-20 rounded-full bg-[#fde68a]" />
      <div aria-hidden className="absolute -bottom-44 -left-10 size-96 rounded-full bg-[#0f766e]" />
      <div aria-hidden className="absolute -right-16 -bottom-56 size-[28rem] rounded-full bg-[#134e4a]" />
      <GlassStatGroup variant="glass" size="sm" aria-label="Yesterday on the trail" className="relative">
        <GlassStat label="Walked" value={18.4} format={{ style: 'unit', unit: 'kilometer' }} change={0.09} />
        <GlassStat icon={<HugeiconsIcon icon={MountainIcon} />} label="Climbed" value={940} format={{ style: 'unit', unit: 'meter' }} change={0.22} />
        <GlassStat icon={<HugeiconsIcon icon={DropletIcon} />} label="Water" value={1.8} format={{ style: 'unit', unit: 'liter' }} change={-0.14} />
        <GlassStat label="Resting pulse" value={58} change={-0.03} goodWhen="down" />
      </GlassStatGroup>
    </div>
  )
}
