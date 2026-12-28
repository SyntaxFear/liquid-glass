import { useEffect, useState } from 'react'

import { GlassSpotlightCard, GlassSpotlightGroup, type GlassSpotlightCardProps } from '@/components/liquid-glass/glass-spotlight-card'

type W = Window & { use?: (o: object) => void; el?: unknown; box?: unknown; heard?: string[]; show?: (n: number) => void }
const w = () => window as W

export const Basic = () => (
  <GlassSpotlightCard className="p-5">
    <h3>Porto</h3>
    <p>Three nights</p>
  </GlassSpotlightCard>
)
export const Many = () => (
  <GlassSpotlightGroup className="flex flex-wrap gap-3">
    {Array.from({ length: 12 }, (_, i) => (
      <GlassSpotlightCard key={i} className="size-32 p-4">
        {i}
      </GlassSpotlightCard>
    ))}
  </GlassSpotlightGroup>
)
export const Empty = () => (
  <>
    <GlassSpotlightCard className="min-h-20 p-5" />
    <GlassSpotlightGroup />
  </>
)
export const Long = () => (
  <GlassSpotlightCard className="p-5">
    <p className="wrap-anywhere">Donaudampfschifffahrtsgesellschaftskapitänskajütentürschlüsselloch مدينة تبليسي</p>
    <p>{'A great deal to say about it. '.repeat(30)}</p>
  </GlassSpotlightCard>
)
/** Alone; everything can be changed with `use`. */
export function Driven() {
  const [more, use] = useState<GlassSpotlightCardProps>({})
  useEffect(() => void Object.assign(w(), { use, heard: [] }), [])
  return (
    <div className="mx-auto w-72 pt-10 pb-[1200px]">
      <GlassSpotlightCard ref={(el) => void (w().el = el)} id="mine" data-mine="" style={{ marginTop: 7 }} className="h-56 p-5" onPointerMove={() => w().heard?.push('move')} {...more}>
        <button onClick={() => w().heard?.push('button')}>A button</button>
        <input aria-label="Name" />
      </GlassSpotlightCard>
    </div>
  )
}
/** Three in a row, 12 px apart, each 200 px wide; `show` says how many there are. */
export function Row() {
  const [count, show] = useState(3)
  useEffect(() => void Object.assign(w(), { show }), [])
  return (
    <div className="p-10">
      <GlassSpotlightGroup ref={(el) => void (w().box = el)} id="group" reach={100} className="flex w-max gap-3">
        {Array.from({ length: count }, (_, i) => (
          <div key={i}>
            <GlassSpotlightCard className="h-40 w-50 p-4">{i}</GlassSpotlightCard>
          </div>
        ))}
      </GlassSpotlightGroup>
    </div>
  )
}
export const Scaled = () => (
  <div className="origin-top-left scale-50 p-10">
    <GlassSpotlightCard variant="glass" reach={NaN} className="h-40 w-60 p-4" />
    <GlassSpotlightCard reach={-4} className="h-40 w-60 p-4" />
  </div>
)
export const Crowd = () => (
  <GlassSpotlightGroup className="grid grid-cols-10 gap-2">
    {Array.from({ length: 300 }, (_, i) => (
      <GlassSpotlightCard key={i} className="h-16 p-2">
        {i}
      </GlassSpotlightCard>
    ))}
  </GlassSpotlightGroup>
)
