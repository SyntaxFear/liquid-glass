import { useEffect, useRef, useState } from 'react'

import { GlassBattery, type GlassBatteryProps } from '@/components/liquid-glass/glass-battery'
import { GlassCard } from '@/components/liquid-glass/glass-card'

const W = () => window as Window & Record<string, unknown>

export const Basic = () => <GlassBattery size="lg" value={64} label="Phone" />
export const Many = () => (
  <div className="flex flex-wrap gap-4">
    {Array.from({ length: 200 }, (_, i) => (
      <GlassBattery key={i} value={i % 101} charging={i % 7 === 0} aria-label={`Sensor ${i + 1}`} />
    ))}
  </div>
)
export const Empty = () => <GlassBattery size="lg" value={null} label="Keyboard" />
export const Long = () => <GlassBattery size="md" value={42} label="The battery of the reading lamp that stands on the desk in the library beside the window" />

/** Everything can be changed from the outside. */
export function Driven() {
  const [props, use] = useState<GlassBatteryProps>({ value: 64, size: 'md', label: 'Phone' })
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    W().use = (more: GlassBatteryProps) => use((was) => ({ ...was, ...more }))
    W().ref = ref.current
  }, [])
  return <GlassBattery ref={ref} id="mine" data-mine="1" style={{ marginTop: 7 }} className="self-start" {...props} />
}
const LEVELS = [100, 64, 20, 6, 1, 0]
export const Sizes = () => (
  <div className="grid grid-cols-6 items-center gap-x-4 gap-y-3">
    {(['sm', 'md'] as const).flatMap((size) => [false, true].flatMap((charging) => LEVELS.map((value) => <GlassBattery key={`${size}${value}${charging}`} {...{ size, value, charging }} aria-label="Phone" />)))}
    {LEVELS.slice(0, 6).map((value, i) => (
      <GlassBattery key={value} size="lg" value={value} charging={i === 1 || i === 3 || i === 5} label={i % 2 ? 'Phone' : undefined} aria-label="Phone" />
    ))}
    <GlassBattery size="lg" tube={false} value={64} charging label="No tube" />
    <GlassBattery size="lg" value={null} label="None" />
  </div>
)
export const OnCard = () => (
  <div className="flex gap-6 bg-[#0a84ff] p-6">
    <GlassCard className="flex flex-col items-center gap-3 p-5">
      <GlassBattery size="lg" value={64} charging aria-label="Phone" />
      <GlassBattery value={12} label="Watch" />
    </GlassCard>
    <GlassBattery size="lg" value={12} aria-label="Watch" />
  </div>
)
export const Glass = () => {
  const [value, set] = useState(20)
  const [charging, plug] = useState(false)
  useEffect(() => {
    W().set = set
    W().plug = plug
  }, [])
  return <GlassBattery size="lg" value={value} charging={charging} label="Phone" />
}
