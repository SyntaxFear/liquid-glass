import { useState } from 'react'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassHotspots, GlassHotspot } from '@/components/liquid-glass/glass-hotspot'
import { GlassShoppingCart } from '@/components/liquid-glass/glass-shopping-cart'
import { GlassDynamicIsland } from '@/components/liquid-glass/glass-dynamic-island'
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'
import { GlassIconPicker, GlassIconPanel } from '@/components/liquid-glass/glass-icon-picker'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { ICONS } from './kit'
const W = window as any; W.log = []; const log = (...a: any[]) => W.log.push(a)
const Z = [{ from: 0, label: 'Low' }, { from: 60, label: 'Warm', tone: 'orange' as const }, { from: 100, label: 'Full', tone: 'red' as const }]
export const Gauges = () => <div className="flex flex-wrap gap-6">{[0, 1, 59, 60, 99, 100, 101, -5].map((v) => <GlassGauge key={v} label={`${v}`} value={v} zones={Z} target={100} showRange />)}<GlassGauge label="flat" value={5} min={5} max={5} showRange /><GlassGauge label="none" value={null} zones={Z} target={0} /><GlassGauge size="lg" label="big" value={1234567} max={2000000} /><GlassGauge size="sm" label="°" value={-40} min={-40} max={50} format={(v) => `${v}°`} /></div>
export const Spots = () => { const [l, set] = useState([[0, 0], [100, 0], [0, 100], [100, 100], [50, 50]]); W.set = set; return <GlassHotspots className="max-w-md"><div style={{ height: 260, background: '#486' }} />{l.map(([x, y]) => <GlassHotspot key={`${x} ${y}`} x={x} y={y} label={`P${x} ${y}`}><p>Card {x} {y} with some words in it to read.</p><button onClick={() => set((o) => o.filter((q) => q[0] !== x || q[1] !== y))}>Take away</button></GlassHotspot>)}</GlassHotspots> }
const T = 'Enamel mug,Linen apron,Oak board,Wool blanket,Clay bowl'.split(',')
export const Cart = () => { const [items, set] = useState(T.map((title, i) => ({ id: 'i' + i, title, price: 10 + i, quantity: 1, min: 1, max: 3 }))); W.set = set; W.items = items; return <GlassShoppingCart className={new URLSearchParams(location.search).get('dir') === 'ltr' ? 'max-h-80 w-80' : 'w-80'} items={items} onQuantityChange={(id, quantity) => { log(id, quantity); set((l) => l.map((x) => x.id === id ? { ...x, quantity } : x)) }} onRemove={(id) => { log('rm', id); set((l) => l.filter((x) => x.id !== id)) }} onCheckout={() => { log('pay') }} /> }
const A = (id: string, t?: string) => ({ id, label: id, leading: <i>●</i>, trailing: t, content: <div className="p-4"><button onClick={() => W.set((l: any) => l.filter((x: any) => x.id !== id))}>End {id}</button></div> })
export const Isle = () => { const [l, set] = useState<any[]>([A('one', '4:32'), A('two'), A('three', 'Bergen')]); W.set = set; W.A = A; return <><button>before</button><GlassDynamicIsland className="fixed inset-x-0 top-4" activities={l} onExpandedChange={(v) => log(v)} /></> }
export const Voices = () => <div className="grid gap-4 sm:grid-cols-3">{['Good.', 'It does what it says and nothing more than that, which after ten years of tools is a great deal.', 'Bon'].map((t, i) => <GlassTestimonial key={i} name={['A', 'Maximiliane Oberhuber-Schwarzenegger', 'Bo Li'][i]} rating={[0, 5, 0.5][i]} lines={i === 1 ? 2 : i === 0 ? 1 : undefined} trailing={i === 1 ? '3 May' : undefined}>{t}</GlassTestimonial>)}</div>
export const Pops = () => <div className="grid justify-items-end gap-4"><GlassIconPicker aria-label="Icon" icons={ICONS} defaultValue="pen" /><GlassMonthPicker aria-label="Month" defaultValue="2026-12" today="2026-12-30" /></div>
export const Narrow = () => <div className="flex gap-6"><GlassIconPanel icons={ICONS} defaultValue="sun" className="w-64" /><GlassIconPanel icons={ICONS} defaultValue="sun" className="w-60" /><GlassIconPanel icons={ICONS} className="p-6" /></div>
