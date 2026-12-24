import { Fragment, useEffect, useState } from 'react'

import { GlassBentoGrid, GlassBentoTile, type GlassBentoGridProps, type GlassBentoTileProps } from '@/components/liquid-glass/glass-bento-grid'

type Tile = Pick<GlassBentoTileProps, 'across' | 'down'>
type W = Window & { set?: (tiles: Tile[]) => void; use?: (o: GlassBentoGridProps) => void; el?: unknown; tile?: unknown }
const w = () => window as W

export const Basic = () => (
  <GlassBentoGrid>
    <GlassBentoTile across={2} down={2} title={<h3>Porto</h3>} description="Three nights" media={<div className="absolute inset-0 bg-[#0f3d86]" />} />
    <GlassBentoTile title="One" />
    <GlassBentoTile title="Two">
      <button>A button</button>
    </GlassBentoTile>
    <GlassBentoTile across={2} title="Three" />
  </GlassBentoGrid>
)
export const Many = () => (
  <GlassBentoGrid columns={3} rowHeight={80}>
    {Array.from({ length: 40 }, (_, i) => (
      <GlassBentoTile key={i} across={i % 5 ? 1 : 2} title={i} />
    ))}
  </GlassBentoGrid>
)
export const Empty = () => (
  <>
    <GlassBentoGrid>
      <GlassBentoTile />
    </GlassBentoGrid>
    <GlassBentoGrid />
  </>
)
export const Long = () => (
  <GlassBentoGrid>
    <GlassBentoTile title="Donaudampfschifffahrtsgesellschaftskapitänskajütentürschlüsselloch" description="مدينة تبليسي" />
    <GlassBentoTile title="Much" description={'A great deal to say about it. '.repeat(20)} media={<div className="size-full bg-[#0f3d86]" />} />
    <GlassBentoTile>{'And more of it. '.repeat(20)}</GlassBentoTile>
  </GlassBentoGrid>
)
const Wrapped = (props: Tile) => (
  <Fragment>
    <GlassBentoTile {...props} title="In a component of its own" />
  </Fragment>
)
/** `set` says which tiles there are. The last one stands in a component of its own. */
export function Driven() {
  const [tiles, set] = useState<Tile[]>([{}])
  const [more, use] = useState<GlassBentoGridProps>({})
  useEffect(() => void Object.assign(w(), { set, use }), [])
  return (
    <GlassBentoGrid ref={(el) => void (w().el = el)} id="mine" style={{ marginTop: 7 }} rowHeight={60} {...more}>
      {tiles.map((tile, i) => (i === tiles.length - 1 ? <Wrapped key="last" {...tile} /> : <GlassBentoTile key={i} ref={i ? undefined : (el) => void (w().tile = el)} data-n={i} title={i} {...tile} />))}
    </GlassBentoGrid>
  )
}
export const Room = () => (
  <GlassBentoGrid className="gap-6" rowHeight={NaN}>
    <GlassBentoTile className="rounded-[8px] p-2 sm:px-10" title="Close" media={<img alt="A plan" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='900' height='900'/%3E" />} />
    <GlassBentoTile media={<div className="size-full bg-[#0f3d86]" />} />
  </GlassBentoGrid>
)
export const Glass = () => (
  <GlassBentoGrid variant="glass">
    <GlassBentoTile title="One" description="On glass" />
    <GlassBentoTile title="Two" />
  </GlassBentoGrid>
)
