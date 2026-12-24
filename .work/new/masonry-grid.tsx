import { useEffect, useState } from 'react'

import { GlassMasonryGrid, type GlassMasonryGridProps } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'

type W = Window & { set?: (heights: number[]) => void; use?: (o: GlassMasonryGridProps) => void; el?: unknown; refs?: number }
const w = () => window as W

export const Basic = () => (
  <GlassMasonryGrid>
    <GlassPanel className="p-5">Porto</GlassPanel>
    <GlassPanel className="p-5">
      Three nights
      <br />
      and two trains
    </GlassPanel>
    <GlassPanel className="p-5">
      <button>A button</button>
    </GlassPanel>
  </GlassMasonryGrid>
)
export const Many = () => (
  <GlassMasonryGrid columnWidth={90}>
    {Array.from({ length: 60 }, (_, i) => (
      <GlassPanel key={i} className="p-3" style={{ height: 50 + ((i * 37) % 90) }}>
        {i}
      </GlassPanel>
    ))}
  </GlassMasonryGrid>
)
export const Long = () => (
  <GlassMasonryGrid>
    <GlassPanel className="p-5 wrap-anywhere">Donaudampfschifffahrtsgesellschaftskapitänskajütentürschlüsselloch مدينة تبليسي</GlassPanel>
    <GlassPanel className="p-5">{'A great deal to say about it. '.repeat(30)}</GlassPanel>
    <GlassPanel className="p-5">{'A great deal to say about it. '.repeat(3)}</GlassPanel>
  </GlassMasonryGrid>
)
/** `set` gives the heights, one for each. Their keys are their first places, so what is taken away is known. */
export function Driven() {
  const [heights, set] = useState([100, 40, 80, 50, 60])
  const [more, use] = useState<GlassMasonryGridProps>({})
  useEffect(() => void Object.assign(w(), { set, use }), [])
  return (
    <div className="p-4">
      <GlassMasonryGrid ref={(el) => void (el && (w().el = el))} id="mine" data-mine="" columnWidth={200} className="gap-x-4 gap-y-2.5" {...more}>
        <span className="absolute size-3" />
        {heights.map((height, i) =>
          height < 0 ? null : (
            <div key={i} data-n={i} tabIndex={0} className="bg-[#0f3d86]/30" style={{ height }}>
              {i}
            </div>
          ),
        )}
      </GlassMasonryGrid>
    </div>
  )
}
export const Late = () => (
  <GlassMasonryGrid columnWidth={200}>
    {[120, 300, 60, 90].map((h, i) => (
      <img key={i} data-n={i} alt="" className="block w-full" data-late={h} />
    ))}
  </GlassMasonryGrid>
)
export const Crowd = () => (
  <GlassMasonryGrid columnWidth={90}>
    {Array.from({ length: 1000 }, (_, i) => (
      <div key={i} data-n={i} style={{ height: 30 + ((i * 53) % 110) }}>
        {i}
      </div>
    ))}
  </GlassMasonryGrid>
)
