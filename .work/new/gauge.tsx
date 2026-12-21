import { useEffect, useRef, useState } from 'react'

import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassProgressCircle } from '@/components/liquid-glass/glass-progress-circle'

type W = Window & { set?: (v: number | null | undefined) => void; use?: (o: object) => void; ref?: HTMLElement | null }
const w = () => window as W
const zones = [
  { from: 0, label: 'Normal', tone: 'green' as const },
  { from: 60, label: 'Warm', tone: 'orange' as const },
  { from: 85, label: 'Hot', tone: 'red' as const },
]

export const Basic = () => <GlassGauge label="Humidity" value={46} />
export const Many = () => (
  <div className="flex flex-wrap gap-4">
    {Array.from({ length: 200 }, (_, i) => (
      <GlassGauge key={i} size="sm" tube={false} label={`Sensor ${i + 1}`} value={(i * 37) % 101} zones={zones} />
    ))}
  </div>
)
export const Empty = () => <GlassGauge label="Attic" value={null} emptyLabel="Not heard from" zones={zones} showRange />
export const Long = () => <GlassGauge label="Donaudampfschifffahrtsgesellschaftskapitänskajütentemperatur" value={1234567.891} max={2e6} showRange zones={[{ from: 0, label: 'Unbeschreiblichaußergewöhnlichhochtemperiert' }]} />

/** Everything can be changed from the outside. */
export function Driven() {
  const [value, set] = useState<number | null | undefined>(20)
  const [more, use] = useState<object>({})
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    Object.assign(w(), { set, use })
    w().ref = ref.current
  }, [])
  return <GlassGauge ref={ref} size="lg" id="mine" data-mine="" style={{ marginTop: 7 }} className="self-start" label="Core" value={value} zones={zones} target={80} showRange {...more} />
}
export const Own = () => (
  <div className="flex w-40 gap-4">
    <GlassGauge value={50} aria-label="Load" className="flex-1" />
    <GlassGauge value={50} label="Load">
      <b>GPU</b>
    </GlassGauge>
  </div>
)
export const Words = () => (
  <div className="flex gap-4">
    <GlassGauge size="sm" value={50} label="Way" format={(value) => `${value} kilometres`} />
    <GlassGauge value={50} label="Way" format={(value) => `${value} kilometres in all`} />
    <GlassGauge value={50} label="Way" format={(value) => `${value}.12 km`} />
  </div>
)
/** The ring the Gauge borrows from, in steps. */
export function Steps() {
  const [value, set] = useState(1)
  useEffect(() => void Object.assign(w(), { set }), [])
  return <GlassProgressCircle size="lg" tube={false} value={value} max={5} segments={5} showValue={false} aria-label="Steps" />
}
