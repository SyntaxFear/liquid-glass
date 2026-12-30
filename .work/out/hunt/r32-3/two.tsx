import { useEffect, useState } from 'react'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassActivityFeed } from '@/components/liquid-glass/glass-activity-feed'
import { GlassViewer360 } from '@/components/liquid-glass/glass-viewer-360'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassControlCenter, GlassControlSlider, GlassControlToggle } from '@/components/liquid-glass/glass-control-center'
import { GlassConfetti } from '@/components/liquid-glass/glass-confetti'
import { GlassCandlestickChart } from '@/components/liquid-glass/glass-candlestick-chart'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { GlassFontPicker } from '@/components/liquid-glass/glass-font-picker'
import { GlassPageHeader, GlassPageHeaderBack } from '@/components/liquid-glass/glass-page-header'
import { GlassCardInput } from '@/components/liquid-glass/glass-card-input'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassButton } from '@/components/liquid-glass/glass-button'

const photo = (i: number, hue: number) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="rgb(${i * 10},${hue},200)"/></svg>`)}`
const w = window as any
const log = (name: string) => (...a: any[]) => void (w.calls ??= []).push([name, ...a.map((x) => (x && typeof x === 'object' && !Array.isArray(x) && 'reason' in x ? 'd' : x))])
/** One component; `give(props)` changes any of its props in one render. With `hold` the page keeps `key` from `on`. */
const drive = (C: any, first: any, keep?: [string, string]) => () => {
  const [props, set] = useState<any>(first)
  useEffect(() => { w.give = (more: any) => set((was: any) => ({ ...was, ...(typeof more === 'function' ? more(was) : more) })) }, [])
  const held = keep && !props.free ? { [keep[1]]: (v: any, d: any) => { log(keep[1])(v, d); if (!w.refuse) set((was: any) => ({ ...was, [keep[0]]: v })) } } : {}
  const { free: _, ...rest } = props
  return <C {...rest} {...held} />
}
w.kit = { photo }
w.days = (n: number, base = 200) => Array.from({ length: n }, (_, i) => ({ day: `2026-10-${String(i + 1).padStart(2, '0')}`, open: base + i, high: base + i + 5, low: base + i - 4, close: base + i + (i % 2 ? 3 : -3) }))
w.pts = (n: number, g = 2, more = 0) => Array.from({ length: n }, (_, i) => ({ name: 'P' + i, km: i + 1 + more, price: 100 + i * 10, n: i + 1, place: 'g' + (i % g) }))
w.photos = (n: number, hue: number) => Array.from({ length: n }, (_, i) => photo(i, hue))
w.feed = (ids: string[]) => ids.map((id, i) => ({ id, people: [{ name: 'N ' + id }], action: 'did ' + id, time: Date.now() - (i + 1) * 6e5 }))
export const Flip = drive(GlassFlipCard, { 'aria-label': 'C', className: 'h-40 w-60 p-5', flipped: false, front: 'F1', back: 'B1' }, ['flipped', 'onFlippedChange'])
export const Feed = drive(GlassActivityFeed, { hold: true, items: w.feed(['c', 'b', 'a']) })
export const Viewer = drive(GlassViewer360, { alt: 'A', images: w.photos(24, 50), value: 0, className: 'w-60', onValueCommit: log('commit') }, ['value', 'onValueChange'])
export const Editor = drive(GlassCodeEditor, { 'aria-label': 'E', lang: 'json', value: '{\n  "a": 1\n}', className: 'w-96' }, ['value', 'onValueChange'])
const Center = ({ slider, toggle, onS, onT, onC }: any) => <GlassControlCenter aria-label="c"><GlassControlSlider label="S" icon={<svg viewBox="0 0 9 9" />} {...slider} onValueChange={onS} onValueCommit={onC} /><GlassControlToggle columns={2} label="T" {...toggle} onPressedChange={onT} /></GlassControlCenter>
export const Control = () => { const [s, setS] = useState<any>({ slider: { value: 20 }, toggle: { pressed: false } }); w.give = (m: any) => setS((o: any) => ({ slider: { ...o.slider, ...m.slider }, toggle: { ...o.toggle, ...m.toggle } })); return <Center {...s} onS={(v: number) => { log('s')(v); if (!w.refuse) setS((o: any) => ({ ...o, slider: { ...o.slider, value: v } })) }} onT={(v: boolean) => { log('t')(v); if (!w.refuse) setS((o: any) => ({ ...o, toggle: { ...o.toggle, pressed: v } })) }} onC={log('c')} /> }
export const Confetti = drive(({ kids, ...r }: any) => <GlassConfetti {...r} onEnd={log('end')}>{kids && <GlassButton>Out</GlassButton>}</GlassConfetti>, { active: false })
export const Candle = drive(GlassCandlestickChart, { 'aria-label': 'K', x: 'day', data: w.days(20), active: null, className: 'w-[500px]' }, ['active', 'onActiveChange'])
export const Scatter = drive(GlassScatterPlot, { 'aria-label': 'P', x: 'km', y: 'price', label: 'name', group: 'place', data: w.pts(12), active: null, className: 'w-[500px]' }, ['active', 'onActiveChange'])
export const Font = drive(GlassFontPicker, { 'aria-label': 'Font', value: 'Georgia', className: 'w-72' }, ['value', 'onValueChange'])
export const Head = drive((p: any) => <div className="max-w-xl"><GlassPageHeader back={p.back && <GlassPageHeaderBack href="#x">{p.back}</GlassPageHeaderBack>} actions={p.act && <GlassButton size="md">{p.act}</GlassButton>} {...p.head} title={p.title} /><div style={{ height: 2000 }}>Words</div></div>, { title: 'One', back: 'Trips', act: 'Book', head: { description: 'About it' } })
export const Card = drive(GlassCardInput, { 'aria-label': 'Card', value: { number: '4242', expiry: '', cvc: '' } }, ['value', 'onValueChange'])
export const Gauge = drive(GlassGauge, { label: 'G', value: 50, showRange: true, zones: [{ from: 0, label: 'Low' }, { from: 60, label: 'High', tone: 'red' }] })
export const Radar = drive(GlassRadarChart, { 'aria-label': 'R', x: 'of', data: ['a', 'b', 'c', 'd', 'e'].map((of, i) => ({ of, x: i + 3, y: 9 - i })), series: [{ key: 'x', label: 'X' }], active: null, className: 'w-[500px]' }, ['active', 'onActiveChange'])
export const Funnel = drive(GlassFunnelChart, { 'aria-label': 'F', data: [100, 60, 30, 10].map((value, i) => ({ label: 's' + i, value })), active: null, className: 'w-[500px]' }, ['active', 'onActiveChange'])
export const Theme = drive(GlassThemeSwitcher, { value: 'system', showLabel: true }, ['value', 'onValueChange'])
