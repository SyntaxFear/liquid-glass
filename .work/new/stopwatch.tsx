import { useState } from 'react'

import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'

const w = (typeof window === 'undefined' ? {} : window) as any
const log = (name: string) => (...v: unknown[]) => void (w[name] = [...(w[name] ?? []), v.length > 1 ? v : v[0]])

export const Basic = () => <GlassStopwatch aria-label="Run" onRunningChange={log('ran')} onLapsChange={log('laps')} onReset={log('reset')} />
export const Many = () => <GlassStopwatch aria-label="Run" defaultValue={3600000} defaultLaps={Array.from({ length: 200 }, (_, i) => 1000 + ((i * 7919) % 5000))} />
export const Long = () => <GlassStopwatch aria-label="Run" defaultValue={123 * 3600000 + 754320} startLabel="Zeitmessung fortsetzen" resetLabel="Alles zurücksetzen" lapName={(n) => `Donaudampfschifffahrtsrunde ${n}`} defaultLaps={[1000, 90000000, 5000]} />
export const Hours = () => (
  <>
    <GlassStopwatch aria-label="a" defaultValue={3599500} defaultRunning />
    <GlassStopwatch aria-label="b" defaultValue={3600000 * 25 + 61230} size="sm" />
    <GlassStopwatch aria-label="c" defaultValue={-5} size="lg" />
    <GlassStopwatch aria-label="d" defaultValue={NaN} defaultLaps={[NaN, 5, -3]} />
    <GlassStopwatch aria-label="e" defaultValue={61239} precision={1} />
  </>
)
export const Seconds = () => <GlassStopwatch aria-label="Run" precision={0} defaultValue={8000} />
export const Refusing = () => <GlassStopwatch aria-label="Run" running={false} laps={[1000]} defaultValue={2000} onRunningChange={log('ran')} onLapsChange={log('laps')} />
export const RefusingStop = () => <GlassStopwatch aria-label="Run" running laps={[100]} onRunningChange={log('ran')} onLapsChange={log('laps')} />
export const Late = () => {
  const [running, set] = useState(false)
  const [laps, setLaps] = useState<number[]>([])
  w.run = set
  return <GlassStopwatch aria-label="Run" running={running} laps={laps} onRunningChange={(r, ms) => (log('ran')(r, ms), setTimeout(() => set(r), 300))} onLapsChange={(l) => (log('laps')(l), setTimeout(() => setLaps(l), 80))} />
}
export const Off = () => {
  const [there, set] = useState(true)
  const [n, again] = useState(0)
  w.there = set
  w.again = () => again((x) => x + 1)
  return (
    <>
      <GlassStopwatch aria-label="Off" disabled defaultValue={5000} />
      {there && <GlassStopwatch aria-label="On" defaultRunning lapName={(i) => `Lap ${i}${n ? '' : ''}`} />}
      <div style={{ height: 3000 }} />
      <GlassStopwatch aria-label="Far" defaultRunning />
    </>
  )
}
export const Own = () => <GlassStopwatch ref={(el) => void (w.root = el)} id="mine" data-mine="1" title="Mine" aria-label="Run" className="w-96 p-8" lappable={false} onClick={() => log('clicks')(1)} startLabel="Go" stopLabel="Halt" resetLabel="Zero" />
export const Speech = () => <GlassStopwatch aria-label="Run" locale="ar-EG" defaultValue={134370} defaultLaps={[1000, 5000, 3000]} />
export const InDialog = () => (
  <GlassDialog defaultOpen>
    <GlassDialogContent>
      <GlassDialogTitle>Time it</GlassDialogTitle>
      <GlassStopwatch variant="plain" aria-label="Run" className="w-full" />
    </GlassDialogContent>
  </GlassDialog>
)
export const InForm = () => (
  <form
    onSubmit={(e) => {
      e.preventDefault()
      log('sent')(1)
    }}
  >
    <GlassStopwatch aria-label="Run" />
  </form>
)
