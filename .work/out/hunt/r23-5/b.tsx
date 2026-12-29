import { useEffect, useRef, useState } from 'react'
import { GlassGradientPicker, GlassGradientPanel } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'
import { GlassPoll } from '@/components/liquid-glass/glass-poll'
import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'
import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassWeatherCard } from '@/components/liquid-glass/glass-weather-card'
import { GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'
import { GlassBarcodeScanner } from '@/components/liquid-glass/glass-barcode-scanner'
import { GlassItem } from '@/components/liquid-glass/glass-item'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassCard } from '@/components/liquid-glass/glass-card'

const w = (typeof window === 'undefined' ? {} : window) as any
const later = (ms: number) => new Promise((done) => setTimeout(done, ms))
const useTick = () => { const [n, set] = useState(0); useEffect(() => { const t = setInterval(() => set((n) => n + 1), 100); return () => clearInterval(t) }, []); return n }
type Row = { id: number; name: string }
const rows = (n: number, from = 0): Row[] => Array.from({ length: n }, (_, i) => ({ id: from + i, name: `Row ${from + i}` }))

/** Offset pages of a list that gets new entries: the last of a page comes again at the head of the next. */
export const Pages = () => { const [items, set] = useState(() => rows(20)); w.add = () => set((o) => [{ id: 9000 + o.length, name: 'New one' }, ...o]); return <GlassVirtualList aria-label="Orders" items={items} itemKey={(r) => r.id} className="h-80 w-72" onReachEnd={items.length < 100 ? async () => { await later(150); set((o) => [...o, ...rows(20, o[o.length - 1].id)]) } : undefined}>{(r, i) => <GlassItem title={r.name} meta={String(i)} />}</GlassVirtualList> }

export const SpaceTick = () => { useTick(); const [v, set] = useState('a'); return <GlassWorkspaceSwitcher workspaces={[{ value: 'a', name: 'Harbour' }, { value: 'b', name: 'Lantern' }, { value: 'c', name: 'Meadow' }]} value={v} onValueChange={(x) => set(x)} /> }

export const Clock = () => { useTick(); return <div className="flex gap-4"><GlassAnalogClock seconds /><GlassAnalogClock label="Tokyo" timeZone="Asia/Tokyo" size="md" /><GlassAnalogClock at="2026-10-16T09:00Z" timeZone="UTC" size="sm" /><GlassAnalogClock at="nonsense" /><GlassAnalogClock timeZone="Mars/Base" size="sm" /><GlassAnalogClock variant="bare" locale="ar-EG" /></div> }
export const Storage = () => { useTick(); const [s, set] = useState(0); w.s = set; return <div className="w-96"><GlassStorageMeter label="Disk" max={128e9} data={s === 0 ? [] : [{ label: 'Photos', value: 41e9 }, { label: 'Apps', value: 22e9 }, { label: 'Photos', value: 6e9 }, { label: 'Zero', value: 0 }, { label: 'Donaudampfschifffahrtsgesellschaftskapitänsmütze', value: 1 }, ...(s === 2 ? [{ label: 'Neu', value: 60e9 }] : [])]} /></div> }
export const Tree = () => { useTick(); const [s, set] = useState(0); w.s = set; return <div className="w-[600px]"><GlassTreemap aria-label="Disk" format={(n) => `${n} GB`} data={s === 1 ? [] : [{ label: 'Photos', children: [{ label: 'Summer', value: 42 }, { label: 'Winter', value: s === 2 ? 60 : 18 }] }, { label: 'Music', children: [{ label: 'Albums', value: 21 }, { label: 'Albums', value: 5 }] }, { label: 'Null', value: null }]} /></div> }
export const Vote = () => { useTick(); const [v, set] = useState<string | null>(null); return <GlassPoll question="Where?" className="w-80" options={[{ value: 'lake', label: 'At the lake', votes: 20 }, { value: 'park', label: 'In the park', votes: 13 }, { value: 'x', label: 'Null', votes: null as any }]} value={v} onValueChange={(x) => { (w.votes ??= []).push(x); setTimeout(() => set(x), 400) }} /> }
export const VoteMany = () => { const [v, set] = useState<string[]>([]); return <GlassPoll multiple question="When?" className="w-80" options={['Mo', 'Tu', 'We', 'Th'].map((x) => ({ value: x, label: x, votes: 3 }))} voters={5} value={v} onValueChange={(x) => { w.last = x; setTimeout(() => set(x), 250) }} /> }
export const Down = () => { useTick(); const [n, set] = useState(0); return <div className="grid gap-3"><p>{n} done</p><GlassDownloadButton onDownload={async ({ signal, progress }) => { w.signal = signal; for (let i = 0; i <= 10; i++) { await later(80); progress(i / 10) } }} onDownloaded={() => set((n) => n + 1)} /><GlassDownloadButton label="Bad" onDownload={async () => { await later(50); throw new Error('no') }} onDownloadError={() => {}} /><GlassDownloadButton label="File" href="data:text/plain,hello" filename="a.txt" variant="soft" iconOnly /></div> }
export const Masonry = () => { useTick(); const [l, set] = useState(() => rows(9)); w.l = set; w.rows = rows; return <GlassMasonryGrid className="w-[700px]">{l.map((r) => <GlassPanel key={r.id} data-id={r.id} className="p-3" style={{ minHeight: 60 + (r.id * 37) % 120 }}>{r.name}</GlassPanel>)}</GlassMasonryGrid> }
const days = ['2026-10-16', '2026-10-17', 'Today', '2026-13-45']
export const Weather = () => { useTick(); const [t, set] = useState<number | null>(null); w.temp = set; return <div className="flex gap-4"><GlassWeatherCard place="Tbilisi" temperature={t} condition="rain" high={18.6} low={-0.4} hours={[{ time: 'Now', temperature: 12, condition: 'clear', night: true }, { time: '2026-10-16T00:00', temperature: 12, condition: 'rain', rain: 0.004 }, { time: '2026-10-16T15:00:00+04:00', temperature: null, condition: 'snow', rain: 40 }, { time: '2026-10-16T16:30', temperature: -12, condition: 'tornado' as any }]} days={days.map((date, i) => ({ date, condition: 'cloudy', high: 10 + i, low: i === 2 ? null : i }))} note="Now" /><GlassWeatherCard place="Leer" temperature={0} condition="clear" /></div> }
export const Grad = () => { useTick(); const [v, set] = useState('linear-gradient(to right, red, rgb(0 0 255 / .5) 40%, lime)'); w.v = v; return <div className="flex gap-6"><GlassGradientPicker aria-label="Cover" value={v} onValueChange={(x) => set(x)} onValueCommit={(x) => { (w.c ??= []).push(x) }} presets={['linear-gradient(45deg, #000, #fff)']} /></div> }
export const GradPanel = () => { useTick(); const [v, set] = useState<string>('linear-gradient(90deg, #ff0000 0%, #0000ff 100%)'); w.v = v; return <GlassGradientPanel aria-label="Cover" value={v} onValueChange={(x) => { setTimeout(() => set(x), 60) }} onValueCommit={(x) => { (w.c ??= []).push(x) }} /> }

/** A drawn picture in place of the camera, and a reader that sees a code in it. */
const useCam = () => { const [s, set] = useState<MediaStream>(); useEffect(() => { const c = document.createElement('canvas'); c.width = 640; c.height = 480; const x = c.getContext('2d')!; let i = 0; const t = setInterval(() => { x.fillStyle = i++ % 2 ? '#777' : '#888'; x.fillRect(0, 0, 640, 480) }, 50); set(c.captureStream(20)); return () => clearInterval(t) }, []); return s }
const reader = { detect: async () => { w.looks = (w.looks ?? 0) + 1; return w.code ? [{ rawValue: w.code, format: 'ean_13', boundingBox: { x: 270, y: 200, width: 100, height: 60 } }] : [] } }
export const Scan = () => { useTick(); const s = useCam(); const [got, set] = useState<string[]>([]); return <div className="w-80">{s && <GlassBarcodeScanner stream={s} detector={() => reader} onScan={({ value, typed }) => { set((o) => [...o, value + (typed ? ' typed' : '')]); w.got = (w.got ?? 0) + 1 }} />}<p id="got">{got.join()}</p></div> }
export const ScanHide = () => { const s = useCam(); const [on, set] = useState(true); return <div className="w-80"><button onClick={() => set(!on)}>toggle</button><div style={{ display: on ? 'block' : 'none' }}>{s && <GlassBarcodeScanner continuous stream={s} detector={reader} onScan={({ value }) => { (w.codes ??= []).push(value) }} />}</div></div> }
