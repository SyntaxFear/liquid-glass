import { useState } from 'react'
import { GlassCalendar } from '@/components/liquid-glass/glass-calendar'
import { GlassEventCalendar } from '@/components/liquid-glass/glass-event-calendar'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { weekNumber } from '@/components/liquid-glass/glass-dates'
const w = window as any
w.weekNumber = weekNumber
const C = ({ id, ...p }: any) => { const [v, set] = useState(p.start ?? null); return <div data-c={id} className="flex flex-col gap-2"><GlassCalendar {...p} value={v} onValueChange={(x: any) => { w.last = x; set(x) }} /><output>{JSON.stringify(v)}</output></div> }
const Wrap = ({ children }: any) => <div className="flex flex-wrap gap-4">{children}</div>
function Ev({ from = '2026-10-23', ...p }: any) {
  const [ev, set] = useState<any[]>([{ value: 'a', label: 'Night shift', start: '2026-10-25T01:30', end: '2026-10-25T03:30' }, { value: 'b', label: 'Stand-up', start: '2026-10-26T09:00', end: '2026-10-26T09:30', tone: 'green' }, { value: 'c', label: 'Trip', start: '2026-10-24', end: '2026-10-26', tone: 'orange' }, { value: 'd', label: 'Over midnight', start: '2026-10-22T23:00', end: '2026-10-23T01:00' }])
  w.ev = ev
  return <GlassEventCalendar className="h-[30rem] w-full" events={ev} onEventsChange={set} defaultDate="2026-10-25" weekStartsOn={1} onCreate={(s: any) => ({ value: 'n' + ev.length, label: 'New', ...s })} {...p} />
}
export default {
  leap: () => <Wrap><C id="leap" locale="en-US" start="2028-02-29" weekNumbers weekStartsOn={6} /><C id="w53" locale="en-GB" start="2027-01-01" weekNumbers /></Wrap>,
  mm: () => <Wrap><C id="mm" locale="en-US" start="2026-10-15" min="2026-10-10" max="2026-10-20" /><C id="mr" mode="range" locale="en-US" start={['2026-10-12', '2026-10-14']} min="2026-10-10" max="2026-11-20" months={2} /></Wrap>,
  ar: () => <Wrap><C id="ar" locale="ar-EG" start="2028-02-29" weekNumbers /><C id="fa" mode="range" locale="fa-IR" start={['2026-10-12', '2026-10-21']} /></Wrap>,
  ends: () => <Wrap><C id="y1" locale="en-US" start="0001-01-03" weekNumbers /><C id="y9999" locale="en-US" start="9999-12-30" weekNumbers /></Wrap>,
  ev: () => <Ev />,
  evsat: () => <Ev weekStartsOn={6} locale="ar-EG" />,
  pick: () => <GlassDatePicker aria-label="d" locale="en-US" defaultValue="2027-02-28" min="2026-02-10" max="2028-02-29" onValueChange={(v: any) => (w.last = v)} />,
}
