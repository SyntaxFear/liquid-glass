import { useState } from 'react'
import { GlassSpotlightCard, GlassSpotlightGroup } from '@/components/liquid-glass/glass-spotlight-card'
import { GlassItem } from '@/components/liquid-glass/glass-item'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { createVirtualListController, GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'
import A from '@/docs/demos/glass-spotlight-card-basic'
import B from '@/docs/demos/glass-spotlight-card-glass'
import C from '@/docs/demos/glass-virtual-list-basic'
import D from '@/docs/demos/glass-virtual-list-more'
const W = () => window as any
export const SpotDemos = () => <div className="flex flex-col gap-8"><A /><B /></div>
export const ListDemos = () => <div className="flex flex-col gap-8"><C /><D /></div>
export function Spot() { const [o, set] = useState<any>({}); W().set = (x: any) => set((a: any) => ({ ...a, ...x }))
  return <div className="p-6"><GlassSpotlightGroup className="grid grid-cols-2 gap-3" id="g" ref={(e) => { W().g = e }} {...o.group}>
    <GlassSpotlightCard className="p-5" id="a" onClick={() => { W().hit = 1 }} {...o.a}>Everywhere</GlassSpotlightCard><GlassSpotlightCard className="h-40 p-5" id="b" ref={(e) => { W().b = e }} {...o.b}>Locked</GlassSpotlightCard></GlassSpotlightGroup>
    <GlassSpotlightCard id="c" className="mt-40 w-60 rounded-lg p-3" reach={60}>Alone</GlassSpotlightCard></div> }
const orders = Array.from({ length: 5000 }, (_, i) => ({ id: i, name: `Order ${i + 1}`, number: `#${i + 1}` }))
/** The page's code. */
export function List() { const [list] = useState(createVirtualListController); W().list = list; const [o, set] = useState<any>({}); W().set = (x: any) => set((a: any) => ({ ...a, ...x })); W().orders = orders; W().log ??= []
  return <><GlassVirtualList id="l" data-k="1" ref={(e) => { W().el = e }} aria-label="Orders" controller={list} items={orders} rowProps={(order, i) => ({ 'data-id': order.id, className: i % 2 ? 'odd' : '', onClick: () => W().log.push(order.id) })} {...o}>{(order: any) => <GlassItem title={order.name} meta={order.number} />}</GlassVirtualList>
  <GlassSoftButton onClick={() => list.scrollTo(4999, { align: 'center' })}>To number 5000</GlassSoftButton></> }
export const ListVar = () => <div className="grid gap-6 md:grid-cols-4">
  {(['fade', 'blur', 'line', 'none'] as const).map((e, i) => <GlassVirtualList key={e} aria-label={e} items={orders} edges={e} variant={i % 2 ? 'bare' : 'panel'} className="h-64 rounded-xl" contentClassName={i > 1 ? 'px-6 py-2' : ''} estimatedSize={20}>{(o) => <GlassItem title={o.name} description={o.id % 3 ? undefined : 'With a line under it'} />}</GlassVirtualList>)}
  <GlassVirtualList aria-label="n" items={[]}>{() => null}</GlassVirtualList><GlassVirtualList aria-label="e" items={[]} className="h-40" empty={<b className="m-auto">Mine</b>}>{() => null}</GlassVirtualList><GlassVirtualList aria-label="w" items={[]} className="h-40" onReachEnd={() => new Promise(() => {})} loadingLabel="Lädt">{() => null}</GlassVirtualList><GlassVirtualList aria-label="p" items={orders.slice(0, 2)}>{(o) => <p className="px-4 py-2">{o.name}</p>}</GlassVirtualList></div>
