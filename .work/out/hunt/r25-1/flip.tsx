import { useEffect, useState } from 'react'
import { GlassFlipClock, type GlassFlipClockSize } from '@/components/liquid-glass/glass-flip-clock'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
/** A station: the time comes from the station's own server, once a second, a little late. */
export const Station = () => {
  const [at, set] = useState<number | null>(null), [h, sh] = useState(true), [s, ss] = useState(true), [size, z] = useState<GlassFlipClockSize>('md'), [place, sp] = useState('Asia/Tokyo')
  useEffect(() => { let n = Date.UTC(2026, 11, 31, 14, 59, 50), t = setInterval(() => { n += 1000; const v = n; setTimeout(() => set(v), 150) }, 1000); return () => clearInterval(t) }, [])
  return <main className="flex flex-col items-start gap-4 p-6">
    <Switch label="AM and PM" checked={h} onChange={sh} /><Switch label="Seconds" checked={s} onChange={ss} />
    <GlassTabs aria-label="Size" value={size} onValueChange={z} options={[{ value: 'sm', label: 'Small' }, { value: 'md', label: 'Medium' }, { value: 'lg', label: 'Large' }]} />
    <GlassTabs aria-label="Place" value={place} onValueChange={sp} options={[{ value: 'Asia/Tokyo', label: 'Tokyo' }, { value: 'America/New_York', label: 'New York' }]} />
    <div data-c="">{at ? <GlassFlipClock at={at} timeZone={place} hour12={h} seconds={s} size={size} label="Platform 4" /> : 'Waiting'}</div></main>
}
