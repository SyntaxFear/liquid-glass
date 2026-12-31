import { useRef, useState } from 'react'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassCard } from '@/components/liquid-glass/glass-card'
const W = window as any
const Z = [{ from: 85, label: 'Too much', tone: 'red' as const }, { from: 0, label: 'Normal', tone: 'green' as const }, { from: 60, label: 'Busy', color: 'rebeccapurple' }]
const eur = { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 } as const
export const All = () => <div className="grid grid-cols-2 place-items-center gap-6 p-4 sm:grid-cols-6">
  {([null, undefined, 0, 59.999, 60, 85, 100, 140, -20, NaN] as any[]).map((v, i) => <GlassGauge key={i} label={`v ${v}`} value={v} zones={Z} target={80} />)}
  <GlassGauge aria-label="own" size="sm" value={5} min={-40} max={40} showRange target={0} targetLabel="Freezing" format={{ style: 'unit', unit: 'celsius' }} />
  <GlassGauge label="Percent" size="lg" value={15} min={10} max={20} showRange format={{ style: 'percent' }} />
  <GlassGauge label="Money" size="lg" value={1234567} max={2000000} showRange format={eur} locale="de" />
  <GlassGauge label="Money sm" size="sm" value={1234567} max={2000000} showRange format={eur} locale="de" />
  <GlassGauge label="Function" value={72} format={(v) => `${v} bpm`} showRange tube={false} color="#be185d" target={90} />
  <GlassGauge label="Hidden" value={72} showValue={false} />
  <GlassGauge label="Children" size="lg" value={72}><b>A</b><small>unit</small></GlassGauge>
  <GlassGauge label="Empty" value={null} emptyLabel="Keine Daten" tube={false} zones={Z} showRange />
  <GlassGauge label="Arabic" value={42} locale="ar-EG" showRange className="mine" id="gid" />
  <GlassGauge label="min=max" value={5} min={5} max={5} target={5} />
  <GlassGauge label="many zones" value={7} max={10} zones={Array.from({ length: 11 }, (_, i) => ({ from: i, label: `Z${i}` }))} />
  <GlassGauge label={<i>Donaudampfschifffahrtsgesellschaft and a long name</i>} value={33.333333} zones={[{ from: 50, label: 'High' }]} />
</div>
export function G1() { const [p, set] = useState<any>({ value: 10 }); const r = useRef<HTMLDivElement>(null); W.set = set; W.R = r; return <div className="p-10"><GlassGauge ref={r} id="g" label="Load" value={0} zones={Z} data-x="1" {...p} /></div> }
export const Clocks = () => { const AT = '2026-10-16T09:00:20Z'; return <div className="grid grid-cols-2 place-items-center gap-6 p-4 sm:grid-cols-5">
  <GlassAnalogClock at={AT} timeZone="Asia/Tokyo" label="Tokyo" seconds />
  <GlassAnalogClock at={new Date(AT)} timeZone="Europe/Berlin" size="md" label="Berlin" seconds color="crimson" aria-label="Berlin time" />
  <GlassAnalogClock at={+new Date(AT)} timeZone="UTC" size="sm" label="UTC" numerals />
  <GlassAnalogClock at={AT} timeZone="Mars/Base" label="Mars" emptyLabel="Keine Zeit" />
  <GlassAnalogClock at="nonsense" size="sm" />
  <GlassAnalogClock at={AT} timeZone="UTC" numerals={false} variant="bare" label="bare" seconds />
  <GlassAnalogClock at={AT} timeZone="UTC" locale="ar-EG" className="w-52" label="ar" />
  <GlassAnalogClock at={AT} timeZone="UTC" locale="de" size="md" numerals seconds />
  <GlassCard className="p-6"><GlassAnalogClock at={AT} timeZone="UTC" variant="bare" seconds label="card" /></GlassCard>
  <GlassAnalogClock seconds aria-label="Local time" id="now" />
</div> }
export function C1() { const [p, set] = useState<any>({}); const r = useRef<HTMLDivElement>(null); W.set = set; W.R = r; return <div className="p-10"><GlassAnalogClock ref={r} id="c" data-x="1" at="2026-10-16T09:00Z" timeZone="UTC" {...p} /></div> }
