import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useShortcut } from '@ui-sdk/react/shortcuts'
import { GlassFontPicker } from '@/components/liquid-glass/glass-font-picker'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
import { GlassCandlestickChart } from '@/components/liquid-glass/glass-candlestick-chart'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'
const w = globalThis as any
/** A parent that draws anew ten times a second. */
export function useBusy() { const [n, set] = useState(0); useEffect(() => { const t = setInterval(() => set((n) => n + 1), 100); return () => clearInterval(t) }, []); return n }
const Hide = ({ children }: { children: ReactNode }) => { const [h, set] = useState(false); useEffect(() => { w.hide = set }, []); return <div style={h ? { display: 'none' } : undefined}>{children}</div> }

export function Font() {
  const n = useBusy(); const [f, set] = useState<string | null>('Lora 7')
  return <div className="w-72" data-n={n}><GlassFontPicker aria-label="Font" fonts={Array.from({ length: 300 }, (_, i) => ({ family: `${['Inter', 'Lora', 'Noto'][i % 3]} ${i}`, category: ['Sans', 'Serif', 'Mono'][i % 3] }))} loadFont={(x) => { (w.asked ??= []).push(x); return Promise.resolve() }} suggested={['Lora 1']} value={f} onValueChange={(v) => set(v)} /></div>
}
export function FontLate() {
  const [fonts, set] = useState<any[]>([]); const [f, setF] = useState<string | null>('lora'); useEffect(() => { w.fonts = set }, [])
  return <div className="w-72"><GlassFontPicker aria-label="Font" fonts={fonts} value={f} onValueChange={setF} /></div>
}
export function Rec() {
  const n = useBusy(); const [k, set] = useState('mod+k'); const [on, setOn] = useState(false)
  useShortcut(k, () => { w.ran = (w.ran ?? 0) + 1 })
  return <Hide><div className="w-72" data-n={n} data-on={on}><GlassShortcutRecorder aria-label="Open" value={k} onValueChange={(x) => set(x)} refuse={(x) => (x === 'mod+j' ? 'Used by Jobs' : null)} onRecordingChange={(r) => setOn(r)} labels={{ press: 'Press now' }} /></div></Hide>
}
export function Watch() {
  const n = useBusy(); const [laps, setLaps] = useState<number[]>([])
  return <Hide><div data-n={n}><GlassStopwatch laps={[...laps]} onLapsChange={(l) => { w.laps = l; setLaps(l) }} lapName={(l) => `Lap ${l}`} onRunningChange={(r, ms) => { (w.runs ??= []).push([r, ms]) }} /></div></Hide>
}
export function Watch0() { return <GlassStopwatch precision={0} variant="plain" defaultRunning defaultValue={3595000} defaultLaps={[60000, 60000, 3000]} /> }
export function Seats() {
  const n = useBusy(); const [v, set] = useState<string[]>([])
  return <div className="w-60" data-n={n}><GlassSeatPicker aria-label="Seats" rows={'ABCDE'.split('').map((l) => ({ label: l, seats: [1, 2, null, 3, 4, 5, 6, 7, 8].map((s) => (s === null ? null : { id: l + s, tier: s < 3 ? 'x' : undefined })) }))} tiers={[{ id: 'x', label: 'Box', price: '$40', tone: 'green' }]} taken={['A3']} max={4} value={[...v]} onValueChange={(x) => { w.v = x; set(x) }} /></div>
}
const row = (i: number, d: number) => ({ day: new Date(Date.UTC(2026, 9, 1 + i)).toISOString().slice(0, 10), open: 200 + i, high: 210 + i, low: 190 + i, close: 205 + i - (i % 3) * 5 + d })
export function Candle() {
  const n = useBusy()
  return <div className="w-[600px]"><GlassCandlestickChart aria-label="Price" data={Array.from({ length: 22 }, (_, i) => row(i, i === 21 ? n % 7 : 0))} x="day" xFormat={undefined} format={{ style: 'currency', currency: 'USD' }} onActiveChange={(a) => { (w.act ??= []).push(a) }} /></div>
}
export function CandleOdd() {
  const [d, set] = useState<any[]>([]); useEffect(() => { w.data = set }, [])
  return <div className="w-[600px]"><GlassCandlestickChart aria-label="Price" data={d} x="t" /></div>
}
export function Words() {
  const n = useBusy()
  return <div className="w-[600px]" data-n={n}><GlassWordCloud aria-label="Said" data={['quiet', 'breakfast', 'garden', 'sea', 'warm'].map((label, i) => ({ label, value: 60 - i * 10 }))} onActiveChange={(a) => { (w.act ??= []).push(a) }} /></div>
}
export function WordsOdd() {
  const [d, set] = useState<any[]>([]); useEffect(() => { w.data = set }, [])
  return <div className="w-60"><GlassWordCloud aria-label="Said" data={d} /></div>
}
export function SeatsSmall() { return <GlassSeatPicker aria-label="Seats" defaultValue={['A1']} rows={[{ label: 'A', seats: ['A1', 'A2'] }]} /> }
