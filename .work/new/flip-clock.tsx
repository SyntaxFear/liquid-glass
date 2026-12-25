import { useEffect, useRef, useState } from 'react'

import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassFlipClock, type GlassFlipClockProps } from '@/components/liquid-glass/glass-flip-clock'

const W = () => window as Window & Record<string, unknown>
const AT = { at: '2026-10-16T21:47:36Z', timeZone: 'UTC' }

export const Basic = () => <GlassFlipClock seconds aria-label="Local time" />
export const Many = () => (
  <div className="flex flex-wrap gap-4">
    {Array.from({ length: 40 }, (_, i) => (
      <GlassFlipClock key={i} size="sm" label={`Place ${i + 1}`} at={Date.UTC(2026, 0, 1, i, i)} timeZone="UTC" />
    ))}
  </div>
)
export const Empty = () => <GlassFlipClock at="nothing" label="Attic" />
export const Long = () => <GlassFlipClock size="sm" label="Llanfairpwllgwyngyllgogerychwyrndrobwllllantysiliogogogoch railway station" {...AT} />

/** Everything can be changed from the outside. */
export function Driven() {
  const [props, use] = useState<GlassFlipClockProps>({ at: '2026-10-16T09:00Z', timeZone: 'UTC', seconds: true })
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    W().use = (more: GlassFlipClockProps) => use((was) => ({ ...was, ...more }))
    W().ref = ref.current
  }, [])
  return <GlassFlipClock ref={ref} id="mine" data-mine="1" style={{ marginTop: 7 }} className="self-start" {...props} />
}
export const Sizes = () => (
  <div className="flex flex-col items-start gap-4">
    <GlassFlipClock size="sm" seconds {...AT} />
    <GlassFlipClock {...AT} label="md" />
    <GlassFlipClock size="lg" {...AT} hour12={false} />
    <GlassFlipClock className="w-60" {...AT} seconds />
    <GlassFlipClock className="w-fit" {...AT} />
    <GlassFlipClock className="w-full" {...AT} seconds />
  </div>
)
export const Speech = () => (
  <div className="flex flex-wrap gap-4">
    {['ar-EG', 'de', 'es', 'ko', 'zh-TW', 'hi'].map((locale) => (
      <GlassFlipClock key={locale} label={locale} locale={locale} {...AT} hour12={locale === 'es' || undefined} />
    ))}
    <GlassFlipClock label="none" timeZone="Mars/Olympus" />
  </div>
)
export function OnCard() {
  return (
    <div className="flex gap-6 bg-[#0a84ff] p-6">
      <GlassCard className="p-5">
        <GlassFlipClock seconds {...AT} />
      </GlassCard>
      <GlassFlipClock {...AT} />
    </div>
  )
}
/** Falling, stopped at a share of the way. */
export function Falling() {
  const [at, setAt] = useState('2026-10-16T09:58:36Z')
  useEffect(() => {
    const timer = setTimeout(() => setAt('2026-10-16T21:47:48Z'), 50)
    return () => clearTimeout(timer)
  }, [])
  const row = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!at.includes('21')) return
    const timer = setTimeout(() => [...row.current!.children].forEach((clock, i) => clock.getAnimations({ subtree: true }).forEach((a) => { a.pause(); a.currentTime = [150, 215, 245, 262, 285, 350][i] })), 40)
    return () => clearTimeout(timer)
  }, [at])
  return (
    <div ref={row} className="grid grid-cols-2 gap-4">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <GlassFlipClock key={i} seconds at={at} timeZone="UTC" />
      ))}
    </div>
  )
}
/** One far down the page. */
export const Below = () => (
  <div>
    <div className="h-[2000px]" />
    <GlassFlipClock seconds />
  </div>
)
