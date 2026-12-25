import { useState } from 'react'

import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassWorldClock, type GlassWorldClockCity } from '@/components/liquid-glass/glass-world-clock'

const w = (typeof window === 'undefined' ? {} : window) as any
const log = (name: string) => (v: unknown) => void (w[name] = [...(w[name] ?? []), v])
const of = (...zones: string[]) => zones.map((timeZone) => ({ timeZone }))
const FOUR = of('Europe/Lisbon', 'America/New_York', 'Asia/Kolkata', 'Asia/Tokyo')

export const Basic = () => {
  const [cities, set] = useState<GlassWorldClockCity[]>(FOUR)
  return <GlassWorldClock aria-label="Offices" home="Europe/Lisbon" cities={cities} onRemove={(c) => (log('gone')(c.timeZone), set((all) => all.filter((x) => x !== c)))} />
}
/** A parent that keeps it. */
export const Refusing = () => <GlassWorldClock aria-label="Offices" cities={FOUR} onRemove={(c) => log('gone')(c.timeZone)} removeLabel="Weg" moreLabel="Mehr" />
export const Seconds = () => <GlassWorldClock aria-label="Offices" seconds hour12={false} cities={FOUR} />
/** The moment is the test's. */
export const At = () => {
  const [at, set] = useState<any>('2026-10-16T09:00Z')
  const [more, setMore] = useState<any>({})
  w.at = set
  w.more = setMore
  return <GlassWorldClock aria-label="Offices" home="Europe/Lisbon" at={at} cities={of('Europe/Lisbon', 'America/New_York', 'Asia/Kathmandu', 'Pacific/Kiritimati', 'Pacific/Pago_Pago', 'America/Argentina/Buenos_Aires', 'UTC')} {...more} />
}
/** No such zone, the same one twice, two names in one zone, none. */
export const Wrong = () => (
  <>
    <GlassWorldClock aria-label="a" at={0} home="Mars/Olympus" cities={[...of('Mars/Olympus', '', 'Asia/Tokyo', 'Asia/Tokyo'), { timeZone: 'Asia/Tokyo', name: 'Osaka' }]} />
    <GlassWorldClock aria-label="b" cities={[]} />
    <GlassWorldClock aria-label="c" at="soon" cities={FOUR} />
  </>
)
export const Many = () => <GlassWorldClock aria-label="Offices" cities={Intl.supportedValuesOf('timeZone').slice(0, 200).map((timeZone) => ({ timeZone }))} />
export const Long = () => (
  <div style={{ width: 280 }}>
    <GlassWorldClock aria-label="Offices" seconds onRemove={() => {}} sameLabel="keinerlei Unterschied" at={0} home="Europe/Berlin" cities={[{ timeZone: 'Europe/Berlin', name: 'Donaudampfschifffahrtsgesellschaft am Hauptbahnhof' }, { timeZone: 'Asia/Kolkata', name: 'Llanfairpwllgwyngyllgogerychwyrndrobwllllantysiliogogogoch' }]} />
  </div>
)
export const Sizes = () => (
  <>
    {(['sm', 'md', 'lg'] as const).map((size) => (
      <GlassWorldClock key={size} aria-label={size} size={size} at={0} home="UTC" cities={FOUR} />
    ))}
  </>
)
export const Speech = () => (
  <>
    <GlassWorldClock aria-label="ar" locale="ar-EG" at="2026-10-16T09:05Z" home="UTC" cities={FOUR} />
    <GlassWorldClock aria-label="zh" locale="zh-TW" at="2026-10-16T09:05Z" home="UTC" cities={FOUR} />
    <GlassWorldClock aria-label="de" locale="de" at="2026-10-16T09:05Z" home="UTC" cities={FOUR} />
  </>
)
export const Own = () => <GlassWorldClock id="mine" data-mine="1" title="Mine" aria-label="Offices" className="w-80 rounded-2xl" at={0} cities={FOUR} />
export const OnCard = () => (
  <GlassCard className="w-80 p-3">
    <GlassWorldClock variant="bare" aria-label="Offices" cities={FOUR} />
  </GlassCard>
)
export const InDialog = () => (
  <GlassDialog defaultOpen>
    <GlassDialogContent>
      <GlassDialogTitle>Offices</GlassDialogTitle>
      <GlassWorldClock variant="bare" aria-label="Offices" cities={FOUR} onRemove={() => {}} />
    </GlassDialogContent>
  </GlassDialog>
)
/** Beside a mouse: a time of four signs and one of five. */
export const Narrow = () => (
  <>
    {[280, 300, 312, 340, 384].map((width) => (
      <div key={width} style={{ width }}>
        <GlassWorldClock aria-label={`${width}`} at="2026-10-16T09:05Z" home="UTC" onRemove={() => {}} cities={of('UTC', 'Europe/London', 'America/New_York', 'Asia/Tokyo', 'Asia/Kolkata')} />
      </div>
    ))}
  </>
)
