import { useEffect, useState } from 'react'

import { GlassTiltCard, GlassTiltLayer, type GlassTiltCardProps } from '@/components/liquid-glass/glass-tilt-card'

type W = Window & { use?: (o: object) => void; el?: unknown; heard?: string[]; over?: (on: boolean) => void }
const w = () => window as W

export const Basic = () => (
  <GlassTiltCard className="p-5">
    <h3>Porto</h3>
    <GlassTiltLayer>Three nights</GlassTiltLayer>
  </GlassTiltCard>
)
export const Many = () => (
  <div className="flex flex-wrap gap-3">
    {Array.from({ length: 12 }, (_, i) => (
      <GlassTiltCard key={i} className="size-32 p-4">
        {i}
      </GlassTiltCard>
    ))}
  </div>
)
export const Empty = () => <GlassTiltCard className="min-h-20 p-5" />
export const Long = () => (
  <GlassTiltCard className="p-5">
    <p className="wrap-anywhere">Donaudampfschifffahrtsgesellschaftskapitänskajütentürschlüsselloch مدينة تبليسي</p>
    <p>{'A great deal to say about it. '.repeat(30)}</p>
  </GlassTiltCard>
)
/** Everything can be changed with `use`; `over` lays a pane over it. */
export function Driven() {
  const [more, use] = useState<GlassTiltCardProps>({})
  const [covered, over] = useState(false)
  useEffect(() => void Object.assign(w(), { use, over, heard: [] }), [])
  return (
    <div className="mx-auto w-72 pt-10 pb-[1200px]">
      <GlassTiltCard
        ref={(el) => void (w().el = el)}
        id="mine"
        data-mine=""
        style={{ marginTop: 7 }}
        aria-label="Trip"
        className="h-56 p-5"
        onPointerEnter={() => w().heard?.push('enter')}
        onClick={() => w().heard?.push('click')}
        {...more}
      >
        <GlassTiltLayer depth={100} data-layer="" className="w-20">
          Above
        </GlassTiltLayer>
        <button onClick={() => w().heard?.push('button')}>A button</button>
        <input aria-label="Name" />
      </GlassTiltCard>
      {covered && <div className="fixed inset-0 z-50" />}
    </div>
  )
}
/** At the very edge of the page, where whatever comes forward makes it wider. */
export const Edge = () => (
  <GlassTiltCard tilt={20} className="h-56 w-full p-5">
    Wide
  </GlassTiltCard>
)
export const Odd = () => (
  <>
    <GlassTiltCard tilt={NaN} className="h-40 w-60 p-5" />
    <GlassTiltCard tilt={-5} className="h-40 w-60 p-5" />
    <GlassTiltCard tilt={900} variant="bare" className="h-40 w-60" />
  </>
)
/** A link round the card has the whole place, wherever the card has drawn back to. */
export const Linked = () => (
  <a href="#there" className="m-10 block w-80">
    <GlassTiltCard tilt={20} className="h-56 p-5">
      Go
    </GlassTiltCard>
  </a>
)
