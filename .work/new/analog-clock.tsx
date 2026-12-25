import { useEffect, useRef, useState } from 'react'

import { GlassAnalogClock, type GlassAnalogClockProps } from '@/components/liquid-glass/glass-analog-clock'
import { GlassCard } from '@/components/liquid-glass/glass-card'

const W = () => window as Window & Record<string, unknown>

export const Basic = () => <GlassAnalogClock seconds aria-label="Local time" />
export const Many = () => (
  <div className="flex flex-wrap gap-4">
    {Array.from({ length: 60 }, (_, i) => (
      <GlassAnalogClock key={i} size="sm" variant="bare" label={`Place ${i + 1}`} at={Date.UTC(2026, 0, 1, i, i)} timeZone="UTC" />
    ))}
  </div>
)
export const Empty = () => <GlassAnalogClock at="nothing" label="Attic" />
export const Long = () => <GlassAnalogClock size="sm" label="Llanfairpwllgwyngyllgogerychwyrndrobwllllantysiliogogogoch railway station" />

/** Everything can be changed from the outside. */
export function Driven() {
  const [props, use] = useState<GlassAnalogClockProps>({ at: '2026-10-16T09:00Z', timeZone: 'UTC', seconds: true })
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    W().use = (more: GlassAnalogClockProps) => use((was) => ({ ...was, ...more }))
    W().ref = ref.current
  }, [])
  return <GlassAnalogClock ref={ref} id="mine" data-mine="1" style={{ marginTop: 7 }} className="self-start" {...props} />
}
export const Sizes = () => (
  <div className="flex flex-wrap items-end gap-4">
    <GlassAnalogClock size="sm" label="sm" seconds at="2026-10-16T10:09:36Z" timeZone="UTC" />
    <GlassAnalogClock size="md" label="md" seconds at="2026-10-16T10:09:36Z" timeZone="UTC" />
    <GlassAnalogClock label="lg" seconds at="2026-10-16T10:09:36Z" timeZone="UTC" />
    <GlassAnalogClock label="w-60" className="w-60" at="2026-10-16T10:09:36Z" timeZone="UTC" />
    <GlassAnalogClock label="w-fit" className="w-fit" at="2026-10-16T10:09:36Z" timeZone="UTC" />
    <GlassAnalogClock label="bare" variant="bare" color="#ff383c" seconds numerals={false} at="2026-10-16T10:09:36Z" timeZone="UTC" />
  </div>
)
export const Speech = () => (
  <div className="flex flex-wrap gap-4">
    <GlassAnalogClock label="ar" locale="ar-EG" at="2026-10-16T10:09:36Z" timeZone="UTC" />
    <GlassAnalogClock label="de" locale="de" at="2026-10-16T10:09:36Z" timeZone="UTC" />
    <GlassAnalogClock label="none" timeZone="Mars/Olympus" />
  </div>
)
export const OnCard = () => (
  <div className="flex gap-6 bg-[#0a84ff] p-6">
    <GlassCard className="p-5">
      <GlassAnalogClock seconds />
    </GlassCard>
    <GlassAnalogClock seconds />
  </div>
)
/** One far down the page. */
export const Below = () => (
  <div>
    <div className="h-[2000px]" />
    <GlassAnalogClock seconds />
  </div>
)
