import { useEffect, useState } from 'react'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassDateReel } from '@/components/liquid-glass/glass-date-reel'
import { GlassFlipClock } from '@/components/liquid-glass/glass-flip-clock'
import { GlassNumberTicker } from '@/components/liquid-glass/glass-number-ticker'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassStat } from '@/components/liquid-glass/glass-stat'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassWorldClock } from '@/components/liquid-glass/glass-world-clock'
const w = (typeof window === 'undefined' ? {} : window) as any
const log = (n: string) => (...v: unknown[]) => void (w[n] = [...(w[n] ?? []), v])

/** Kept over a reload, as the page says. */
export const Saved = () => {
  const [spent] = useState(() => Number(localStorage.getItem('spent') ?? 0))
  const [laps, setLaps] = useState<number[]>(() => JSON.parse(localStorage.getItem('laps') ?? '[]'))
  return <GlassStopwatch aria-label="Run" defaultValue={spent} laps={laps} onLapsChange={(l) => { setLaps(l); localStorage.setItem('laps', JSON.stringify(l)) }} onRunningChange={(r, ms) => r || localStorage.setItem('spent', String(ms))} onReset={() => localStorage.setItem('spent', '0')} />
}
/** Two tasks of which one runs at a time, kept by the page; each with a card's own title. */
export const Tasks = () => {
  const [on, setOn] = useState<string | null>(null); const [list, setList] = useState(['Draw', 'Write'])
  return <div className="flex w-80 flex-col gap-3">{list.map((t) => <GlassPanel key={t} className="p-4"><b>{t}</b><GlassStopwatch variant="plain" size="sm" precision={0} lappable={false} aria-label={t} running={on === t} onRunningChange={(r, ms) => { log('t')(t, r, Math.round(ms / 100)); setOn(r ? t : null) }} className="w-full" /></GlassPanel>)}<GlassButton onClick={() => setList(list.slice(1))}>Drop first</GlassButton></div>
}
export const TabsOf = () => <GlassTabs items={[{ value: 'a', label: 'Clock', content: <GlassWorldClock aria-label="x" cities={[{ timeZone: 'Asia/Tokyo' }]} /> }, { value: 'b', label: 'Stopwatch', content: <GlassStopwatch aria-label="Run" /> }] as any} />
/** The world clock of a phone: add and take away. */
export const World = () => {
  const [cities, set] = useState([{ timeZone: 'America/New_York' }, { timeZone: 'Asia/Kolkata', name: 'Mumbai' }, { timeZone: 'Pacific/Auckland' }, { timeZone: 'Asia/Kathmandu' }])
  const [add, setAdd] = useState<string | null>(null)
  return <div className="flex max-w-sm flex-col gap-3"><GlassWorldClock aria-label="Our offices" cities={cities} onRemove={(c) => { log('gone')(c); set((l) => l.filter((o) => o !== c)) }} />
    <GlassButton onClick={() => set((l) => [...l, { timeZone: 'Europe/Paris' }])}>Add Paris</GlassButton><GlassButton onClick={() => set((l) => [...l].reverse())}>Turn</GlassButton><GlassWorldClock aria-label="Second" seconds hour12={false} size="lg" cities={cities} /></div>
}
export const Clocks = () => <div className="flex flex-wrap items-start gap-5">
  <GlassAnalogClock seconds aria-label="Local time" /><GlassAnalogClock label="Tokyo" timeZone="Asia/Tokyo" size="md" /><GlassAnalogClock at="2026-10-16T09:00Z" className="w-52" />
  <GlassFlipClock seconds aria-label="Local time" /><GlassFlipClock label="Tokyo" timeZone="Asia/Tokyo" hour12={false} /></div>
export const Wide = () => <div className="w-full max-w-md"><GlassFlipClock className="w-full" /><GlassFlipClock seconds className="w-full" locale="ar-EG" /><GlassFlipClock size="sm" seconds locale="ko" /></div>
/** `at` moved by the user, in both clocks. */
export const Moved = () => { const [h, set] = useState(9); w.hour = set; const at = Date.UTC(2026, 9, 16, h); return <div className="flex gap-4"><GlassAnalogClock at={at} timeZone="UTC" /><GlassFlipClock at={at} timeZone="UTC" hour12={false} /><GlassWorldClock className="w-60" at={at} home="UTC" cities={[{ timeZone: 'UTC', name: 'x' }]} /></div> }
export const Beside = () => <div className="flex max-w-4xl flex-wrap items-start gap-4"><GlassStopwatch aria-label="Run" defaultValue={134370} defaultLaps={[40000, 38000, 45000]} /><GlassCard className="p-5"><GlassStopwatch variant="plain" size="lg" defaultValue={3734370} /></GlassCard><GlassWorldClock className="w-72" aria-label="o" cities={[{ timeZone: 'America/New_York' }, { timeZone: 'Asia/Kolkata', name: 'Mumbai' }]} onRemove={() => {}} /><GlassAnalogClock seconds label="Here" /><GlassFlipClock label="Here" /><GlassStat label="Runs" value={12} /><GlassNumberTicker value={12345} /></div>
