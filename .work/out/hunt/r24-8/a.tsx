import { useEffect, useRef, useState } from 'react'
import { GlassMap, type GlassMapHandle } from '@/components/liquid-glass/glass-map'
import { GlassMarquee } from '@/components/liquid-glass/glass-marquee'
import { GlassPoll } from '@/components/liquid-glass/glass-poll'
import { GlassBrowserTabs } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassWeatherCard } from '@/components/liquid-glass/glass-weather-card'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
import { GlassAlert } from '@/components/liquid-glass/glass-alert'
import { GlassItem } from '@/components/liquid-glass/glass-item'
import { GlassEmptyState } from '@/components/liquid-glass/glass-empty-state'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassLineChart } from '@/components/liquid-glass/glass-chart'
const w = globalThis as any
const say = (...a: any[]) => (w.log ??= []).push(a)
const Row = ({ n, children }: any) => <GlassMarquee aria-label={n} speed={0} data-row={n} pauseLabel={null}>{children}</GlassMarquee>
const cities = { place: 'Oslo', temperature: 4, condition: 'rain' as any }
export function Cards() {
  return <div className="grid gap-3 [grid-template-columns:minmax(0,1fr)]">
    <Row n="testimonial"><GlassTestimonial name="A">Good.</GlassTestimonial><GlassTestimonial name="B">Good, and a very long line of words that goes on for a while so that it has to be broken somewhere, or not.</GlassTestimonial></Row>
    <Row n="weather"><GlassWeatherCard {...(cities as any)} /></Row>
    <Row n="storage"><GlassStorageMeter label="Phone" max={100} data={[{ label: 'Photos', value: 40 }]} /></Row>
    <Row n="alert"><GlassAlert title="Hi">Text of it</GlassAlert></Row>
    <Row n="empty"><GlassEmptyState title="None" /></Row>
    <Row n="panel"><GlassPanel className="w-full p-4">x</GlassPanel></Row>
    <Row n="full max-w-sm"><div className="w-full max-w-sm bg-white p-2">Short</div></Row>
    <Row n="full sm:w-80"><div className="w-full bg-white p-2 sm:w-96">Short</div></Row>
    <Row n="hover"><div className="w-full bg-white p-2 [&_img]:w-10">Short</div></Row>
  </div>
}
const places = [{ id: 'a', label: 'A', lat: 41.6, lng: 44.6 }, { id: 'b', label: 'B', lat: 41.8, lng: 45 }, { id: 'c', label: 'C', lat: 42.3, lng: 42.7 }]
function useMap() { const ref = useRef<GlassMapHandle>(null); useEffect(() => { w.map = ref }, []); return ref }
/** Panel that opens by width; the chosen shop comes from the address. */
export function SideChosen() { const [o, set] = useState(false), ref = useMap(); return <><button onClick={() => set(!o)}>Map</button><div style={{ width: o ? 420 : 0, height: 400, transition: 'width .3s', overflow: 'hidden' }}><GlassMap ref={ref} aria-label="Shops" className="size-full" places={places} defaultSelected="b" /></div></> }
/** Places come from the server while it opens, or after. */
export function SideLate() { const [o, set] = useState(false), [p, setP] = useState<any[]>([]), ref = useMap(); useEffect(() => { w.places = () => setP(places) }, []); return <><button onClick={() => { set(!o); setTimeout(() => setP(places), 120) }}>Map</button><div style={{ width: o ? 420 : 0, height: 400, transition: 'width .3s', overflow: 'hidden' }}><GlassMap ref={ref} aria-label="Shops" className="size-full" places={p} /></div></> }
/** Beside filters. */
export function Filters() { const [f, set] = useState<string[] | null>(null), [h, setH] = useState(400), ref = useMap(); const [some, setSome] = useState(places); useEffect(() => { w.h = setH; w.f = (n: number) => setSome(places.slice(0, n)) }, []); void f; void set; return <div style={{ height: h }}><GlassMap ref={ref} aria-label="Shops" className="h-full" places={some} onValueChange={(v) => say('change', v)} onValueCommit={(v) => say('commit', v)} /></div> }
export function Mine() { const [v, set] = useState({ lat: 41.7, lng: 44.8, zoom: 11 }), [h, setH] = useState(400), ref = useMap(); useEffect(() => { w.h = setH; w.set = set }, []); w.v = v; return <div style={{ height: h }}><GlassMap ref={ref} aria-label="Shops" className="h-full" places={places} value={v} onValueChange={(x) => { say(x); set(x) }} /></div> }
export function MineStill() { const [h, setH] = useState(400), ref = useMap(); useEffect(() => { w.h = setH }, []); return <div style={{ height: h }}><GlassMap ref={ref} aria-label="Shops" className="h-full" places={places} defaultValue={{ lat: 41.7, lng: 44.8, zoom: 11 }} /></div> }
export function InDialog() { const ref = useMap(); return <GlassDialog defaultOpen><GlassDialogContent><GlassDialogTitle>Where</GlassDialogTitle><GlassMap ref={ref} places={places} defaultSelected="c" aria-label="Shops" className="h-72" /></GlassDialogContent></GlassDialog> }
export function ByMap() { const ref = useMap(); return <GlassMap ref={ref} places={places} defaultSelected="b" aria-label="Shops" className="h-72" /> }

const po = ['a', 'b', 'c', 'none'].map((v) => ({ value: v, label: v, votes: 3 }))
export function Polls() {
  const [a, setA] = useState<string[]>([]), [b, setB] = useState<string[]>([]), [c, setC] = useState<string[]>(['a'])
  w.a = a; w.b = b; w.c = c
  return <div className="grid w-80 gap-4">
    <GlassPoll aria-label="Max" question="Max" multiple options={po} value={a} onValueChange={(v: string[]) => { say(v); if (v.length <= 2) setA(v) }} />
    <GlassPoll aria-label="None" question="None" multiple options={po} value={b} onValueChange={(v: string[]) => setTimeout(() => setB(v.at(-1) === 'none' ? ['none'] : v.filter((x) => x !== 'none')), 200)} />
    <GlassPoll aria-label="Own" question="Own" multiple options={po} defaultValue={['a']} onValueChange={(v: string[]) => setC(v)} />
  </div>
}
const files = Array.from({ length: 24 }, (_, i) => ({ value: `f${i}`, label: `File number ${i}.ts` }))
export function Tabs() {
  const [items, set] = useState<any[]>(files), [v, setV] = useState('f3'), [wide, setW] = useState(600)
  useEffect(() => { w.wide = setW; w.setV = setV }, [])
  return <div style={{ width: wide }}><GlassBrowserTabs aria-label="Files" items={items} value={v} onValueChange={setV} onReorder={set as any} onAdd={() => { const n = { value: `n${items.length}`, label: `New ${items.length}` }; set([...items, n]); setV(n.value) }} /></div>
}
export function Deck() {
  const [cards, set] = useState(['A', 'B', 'C', 'D', 'E']), [i, setI] = useState(0)
  useEffect(() => { w.late = (n: number) => setTimeout(() => setI(n), 150) }, [])
  return <GlassCardStack aria-label="Deck" className="max-w-72" value={i} onValueChange={(n) => { say(n); set((c) => c.slice(1)); setI(0) }}>{cards.map((c) => <article key={c} className="h-32">Card {c}</article>)}</GlassCardStack>
}
export function DeckLate() {
  const [i, setI] = useState(0), [extra, setX] = useState<string[]>([])
  useEffect(() => { w.extra = () => setX(['New']) }, [])
  return <GlassCardStack aria-label="Deck" className="max-w-72" value={i} onValueChange={(n) => { say(n); setTimeout(() => setI(n), 200) }}>{[...extra, 'A', 'B', 'C', 'D', 'E'].map((c) => <article key={c} className="h-32">Card {c}</article>)}</GlassCardStack>
}
const o = ['Strawberry', 'Bosnia and Herzegovina', 'Saint Vincent and the Grenadines', 'Same day delivery']
export const Wheels = () => <div className="grid w-96 gap-3 p-2" style={{ background: 'linear-gradient(90deg,#f2b5a7,#4d7ea8)' }}>
  <GlassWheelPicker aria-label="1" options={o} defaultValue={o[2]} /><GlassWheelPicker aria-label="2" options={['1', '2', '3', '4', '5', '6', '7']} defaultValue="3" /><GlassPanel className="p-3"><GlassWheelPicker aria-label="3" options={o} defaultValue={o[1]} /></GlassPanel><GlassWheelPicker aria-label="4" options={o} disabled defaultValue={o[1]} /></div>
const hours = Array.from({ length: 24 }, (_, i) => ({ time: `${i}`, temperature: i, condition: 'rain' as any }))
export const Weather = () => <div className="grid gap-3">{[24, 2].map((n) => <div key={n} className="grid gap-3">
  <div data-w={`row ${n}`} className="flex gap-3"><GlassWeatherCard {...(cities as any)} hours={hours.slice(0, n)} /></div>
  <div data-w={`fit ${n}`} className="w-fit"><GlassWeatherCard {...(cities as any)} hours={hours.slice(0, n)} /></div>
  <div data-w={`flex-1 ${n}`} className="flex gap-3">{[1, 2].map((k) => <div key={k} className="flex-1"><GlassWeatherCard {...(cities as any)} hours={hours.slice(0, n)} /></div>)}</div>
  <div data-w={`narrow ${n}`} className="w-52"><GlassWeatherCard {...(cities as any)} hours={hours.slice(0, n)} /></div>
  <div data-w={`max ${n}`} className="w-[600px]"><GlassWeatherCard {...(cities as any)} className="max-w-none" hours={hours.slice(0, n)} /></div>
</div>)}</div>
export function Busy() {
  const [n, set] = useState(0); useEffect(() => { const t = setInterval(() => set((x) => x + 1), 100); return () => clearInterval(t) }, [])
  return <div data-n={n}><GlassLineChart aria-label="Sales" data={[1, 2, 3].map((d) => ({ day: new Date(2026, 9, d), sales: String(d * 10) })) as any} x="day" series={[{ key: 'sales', label: 'Sales' }] as any} /></div>
}
