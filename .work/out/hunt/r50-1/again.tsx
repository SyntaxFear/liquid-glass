import { useMemo, useState } from 'react'
import { GlassQuickLook, GlassQuickLookItem } from '@/components/liquid-glass/glass-quick-look'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
const W: any = window
W.said ??= []
const B = (t: string, type = 'text/plain') => new Blob([t], { type })
export function Look() {
  const [gone, setGone] = useState<string[]>([])
  const all = useMemo(() => [
  { src: '/share.jpg', name: 'Harbour.jpg', size: 2_480_000, thumbnail: '/share.jpg' },
  { src: '/guide.pdf', name: 'Contract.pdf', size: 312_000 },
  { src: B('a,b\n1,2'), name: 'Costs.csv', size: 1_240 },
  { src: B('x'.repeat(50) + '\n<script>window.ran=1</script>' + 'line\n'.repeat(40000)), name: 'long.txt' },
  { src: B('<!doctype html><script>parent.ran=1;window.ran=1</script><h1>Hi</h1>'), name: 'page.html' },
  { src: B('zip'), name: 'all.zip', size: 99 },
  { name: 'plan.key', content: <p data-own="">My own view</p>, description: 'By Ana' },
  { name: 'later.txt' },
  { name: 'none.txt', src: '' },
  new File(['# Hello'], 'note.md', { type: 'text/markdown' }),
], [])
  const files = all.filter((f) => !gone.includes(f.name))
  return <GlassQuickLook files={files as any} onIndexChange={(i) => W.said.push(i)} onOpenChange={(o) => W.said.push(o)} labels={{ next: 'Weiter' }} actions={(f) => <GlassSoftButton size="lg" variant="bare" onClick={() => setGone((g) => [...g, f.name])}>Delete</GlassSoftButton>}>
  <div className="flex flex-wrap">{files.map((file, i) => (
    <GlassQuickLookItem key={file.name} index={i} />
  ))}</div>
</GlassQuickLook>
}
export const LookRow = () => <GlassQuickLook files={[{ name: 'Budget.csv', src: '/no.csv', size: 1200 }, { name: 'b.txt', src: B('two') }]} defaultIndex={1}><GlassItemGroup><GlassItem asChild title="Budget.csv"><GlassQuickLookItem index={0} /></GlassItem><GlassItem asChild title="b.txt"><GlassQuickLookItem index={1} /></GlassItem></GlassItemGroup></GlassQuickLook>
export const Watch = () => <GlassStopwatch aria-label="Run" onLapsChange={(l) => { W.laps = l }} onRunningChange={(r, ms) => W.said.push([r, ms])} onReset={() => W.said.push('reset')} />
export const WatchPlain = () => <div className="flex flex-col gap-6"><GlassStopwatch variant="plain" precision={0} lappable={false} defaultValue={3_725_000} onRunningChange={(running, ms) => running || W.said.push(ms)} onReset={() => W.said.push(0)} /><GlassStopwatch size="lg" precision={1} defaultValue={36_000_000} defaultLaps={[3000, 1000, 2000]} lapName={(n) => `Runde ${n}`} fastestLabel="Schnellste" startLabel="Los" locale="de" /><GlassStopwatch size="sm" disabled /></div>
export function WatchMine() { const [r, set] = useState(false); const [l, laps] = useState<number[]>([]); W.run = set; return <GlassStopwatch running={r} onRunningChange={set} laps={l} onLapsChange={(x) => { W.laps = x; laps(x) }} /> }
export const Funnel = () => <GlassFunnelChart
  aria-label="From a visit to a booking"
  data={[
    { label: 'Opened the page', value: 12400 },
    { label: 'Picked dates', value: 5180 },
    { label: 'Booked', value: 1240 },
  ]}
/>
export function FunnelAll() { const [k, set] = useState(1); W.k = set; return <GlassFunnelChart aria-label="Weg" tone="green" locale="de" xLabel="Schritt" valueLabel="Gäste" ofFirstLabel="Vom ersten" ofPreviousLabel="Vom vorigen" format={{ maximumFractionDigits: 0 }} onActiveChange={(a) => W.said.push(a)} data={[{ label: 'Besuch', value: 1000.4 * k }, { label: 'Auswahl', value: null }, { label: 'Kasse', value: 1500, tone: 'red' }, { label: 'Zahlung', value: 0 }, { label: 'Ein sehr langer Name für einen Schritt', value: 20 }]} /> }
export const FunnelNone = () => <GlassFunnelChart data={[{ label: 'a', value: null }]} empty="Leer" />
