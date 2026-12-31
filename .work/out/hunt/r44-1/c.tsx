import { Suspense, lazy, startTransition, useDeferredValue, useEffect, useState } from 'react'
import { GlassStoryViewer, type GlassStoryPerson } from '@/components/liquid-glass/glass-story-viewer'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'
import { GlassCandlestickChart } from '@/components/liquid-glass/glass-candlestick-chart'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassShoppingCart } from '@/components/liquid-glass/glass-shopping-cart'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import SDemo from '@/docs/demos/glass-story-viewer-basic'
import FlDemo from '@/docs/demos/glass-flow-diagram-basic'
import TrDemo from '@/docs/demos/glass-treemap-basic'
import CaDemo from '@/docs/demos/glass-candlestick-chart-basic'
import ClDemo from '@/docs/demos/glass-analog-clock-places'
import FpDemo from '@/docs/demos/glass-flip-card-basic'
import CtDemo from '@/docs/demos/glass-shopping-cart-basic'
const W = window as any; W.log = []
const mode = () => W.mode ?? 'now'
const Burn = ({ of }: { of: unknown }) => { const t = performance.now(); while (performance.now() - t < (W.burn ?? 30)); return <i hidden>{String(of)}</i> }
export function useLate<T>(first: T, name = 'value') {
  const [v, set] = useState(first), d = useDeferredValue(v), shown = mode() === 'defer' ? d : v
  return [shown, (x: T) => { W.log.push([name, x]); const m = mode(); if (m === 'frame') requestAnimationFrame(() => set(x)); else if (m === 'trans') startTransition(() => set(x)); else if (m === 'ms') setTimeout(() => set(x), 120); else set(x) }] as const
}

const COL = ['#c96f4a', '#2f6f8f', '#3f7a62', '#5b4a8a', '#b8860b']
const pic = (n: number) => `/pic/${n}.svg`
const PEOPLE: GlassStoryPerson[] = ['ana', 'ben', 'cleo', 'dan'].map((id, k) => ({ id, name: id[0].toUpperCase() + id.slice(1), stories: Array.from({ length: 3 }, (_, i) => ({ id: `${id}${i + 1}`, src: pic(k * 3 + i), alt: `${id} ${i + 1}`, caption: `Words of ${id}${i + 1}` })) }))
export function Story() {
  const [who, set] = useLate<string>('ana', 'person'), [open, setOpen] = useLate(false, 'open')
  return <main className="p-6"><GlassStoryViewer people={PEOPLE} person={who} onPersonChange={set} open={open} onOpenChange={setOpen} duration={W.dur ?? 30} onSeen={(s) => W.log.push(['seen', s.id])} /><Burn of={who} /></main>
}
export const StoryOwn = () => <main className="p-6"><GlassStoryViewer people={PEOPLE} duration={W.dur ?? 30} onSeen={(s) => W.log.push(['seen', s.id])} onOpenChange={(o) => W.log.push(['open', o])} /></main>
const F1 = [{ from: 'ask', to: 'free' }, { from: 'free', to: 'offer', label: 'Yes' }, { from: 'free', to: 'other', label: 'No' }, { from: 'other', to: 'free', label: 'Try these' }], F2 = [...F1, { from: 'offer', to: 'answer' }, { from: 'answer', to: 'booked', label: 'Yes' }, { from: 'answer', to: 'bye', label: 'No' }]
const T1 = [{ label: 'House', children: [{ label: 'Rent', value: 1150 }, { label: 'Power', value: 140 }] }], T2 = [...T1, { label: 'Food', children: [{ label: 'Market', value: 420 }, { label: 'Coffee', value: 64 }] }]
const C2 = Array.from({ length: 24 }, (_, i) => ({ day: `2026-03-${String(i + 1).padStart(2, '0')}`, open: 100 + i, high: 108 + i, low: 95 + i, close: 100 + i + (i % 3 ? 4 : -3) })), C1 = C2.slice(0, 9)
export function Charts() {
  const [n, setN] = useState(0); W.setN = setN
  useEffect(() => { if (W.auto === false) return; const a = setTimeout(() => setN(1), 900), b = setTimeout(() => setN(2), 1500); return () => { clearTimeout(a); clearTimeout(b) } }, [])
  const [f, setF] = useLate<any>(null, 'flow'), [t, setT] = useLate<any>(null, 'tree'), [c, setC] = useLate<any>(null, 'candle')
  const flow = [[], F1, F2][n], tree = [[], T1, T2][n], can = [[], C1, C2][n]
  return <main className="grid max-w-xl gap-8 p-6"><GlassFlowDiagram id="flow" aria-label="Flow" data={flow} nodes={[{ id: 'ask', label: 'A guest asks', description: 'By letter' }]} active={f} onActiveChange={setF} /><GlassTreemap id="tree" aria-label="Tree" height={220} data={tree} active={t} onActiveChange={setT} /><GlassCandlestickChart id="candle" aria-label="Prices" height={200} data={can as any} x="day" active={c} onActiveChange={setC} /><Burn of={`${f}${t}${c}`} /></main>
}
export function Flip() {
  const [on, set] = useLate(false, 'flip'); W.v = on
  return <main className="p-6"><GlassFlipCard id="flip" className="h-52 w-72 p-5" flipped={on} onFlippedChange={set} front={<div>Front <input aria-label="name" /></div>} back={<div>Back<GlassSoftButton onClick={() => W.log.push('inner')}>Inner</GlassSoftButton></div>} /><Burn of={on} /></main>
}
export function Clock() {
  const [on, set] = useState(true), [at, setAt] = useState<any>(undefined); Object.assign(W, { setAt, showClock: set })
  return <main className="grid justify-items-start gap-6 p-6">{on && <GlassAnalogClock seconds aria-label="Now" at={at} timeZone="Asia/Tbilisi" label="Tbilisi" />}<GlassAnalogClock variant="bare" size="md" label="Here" /></main>
}
const THINGS = [{ id: 'a', title: 'Blue mug', price: 18, quantity: 1 }, { id: 'b', title: 'Tea towel', price: 9.5, quantity: 2, max: 9 }, { id: 'c', title: 'Bowl', price: 24, quantity: 1 }]
export function Cart() {
  const [items, set] = useLate<any[]>(THINGS, 'items'), [now, setNow] = useState(THINGS); W.v = items
  const put = (f: (all: any[]) => any[]) => setNow((was) => { const next = f(was); return next })
  useEffect(() => { if (now !== THINGS) set(now) }, [now])
  return <main className="max-w-md p-6"><GlassShoppingCart items={items} onQuantityChange={(id, q) => { W.log.push([id, q]); put((all) => all.map((x) => x.id === id ? { ...x, quantity: q } : x)) }} onRemove={(id) => { W.log.push(['remove', id]); return W.slowRemove ? new Promise<void>((r) => setTimeout(() => { put((all) => all.filter((x) => x.id !== id)); r() }, 800)) : put((all) => all.filter((x) => x.id !== id)) }} adjustments={[{ id: 's', label: 'Shipping', amount: 5 } as any]} onCheckout={() => new Promise((r) => setTimeout(() => { W.log.push('paid'); r(undefined) }, 900))} /><Burn of={items.length} /></main>
}
export const Demos1 = () => <main className="grid justify-items-center gap-8 p-6"><SDemo /><FlDemo /><TrDemo /></main>
export const Demos2 = () => <main className="grid justify-items-center gap-8 p-6"><CaDemo /><ClDemo /><FpDemo /><CtDemo /></main>
const Rest = () => <><Charts /><Clock /></>
const LazyRest = lazy(() => new Promise<any>((r) => setTimeout(() => r({ default: Rest }), 600)))
export const LazyAll = () => <Suspense fallback="wait"><LazyRest /></Suspense>
