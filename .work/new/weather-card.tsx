import { useEffect, useRef, useState } from 'react'

import { GlassWeatherCard, type GlassWeather, type GlassWeatherCardProps } from '@/components/liquid-glass/glass-weather-card'

const W = () => window as Window & Record<string, unknown>
const SKIES: GlassWeather[] = ['clear', 'partly-cloudy', 'cloudy', 'fog', 'drizzle', 'rain', 'snow', 'storm', 'wind']
const two = (n: number) => String(n).padStart(2, '0')
const HOURS = Array.from({ length: 12 }, (_, i) => ({ time: i ? `2026-10-16T${two(14 + i > 23 ? 14 + i - 24 : 14 + i)}:00` : 'Now', temperature: 16 + Math.round(3 * Math.sin(i / 2)), condition: SKIES[i % 9], night: i > 5, rain: i > 3 && i < 7 ? i / 10 : 0 }))
const DAYS = [
  { date: 'Today', condition: 'cloudy' as const, high: 19, low: 12 },
  { date: '2026-10-17', condition: 'rain' as const, high: 15, low: 11, rain: 0.8 },
  { date: '2026-10-18', condition: 'partly-cloudy' as const, high: 18, low: 9 },
  { date: '2026-10-19', condition: 'clear' as const, high: 23, low: 13 },
]
const NOW = { place: 'Lisbon', temperature: 16, condition: 'cloudy' as const, high: 19, low: 12 }

export const Basic = () => <GlassWeatherCard {...NOW} hours={HOURS} days={DAYS} note="Updated at 14:05" />
export const Many = () => (
  <div className="grid w-full grid-cols-[repeat(auto-fill,minmax(min(100%,11rem),1fr))] gap-4">
    {SKIES.flatMap((condition) => [false, true].map((night) => <GlassWeatherCard key={condition + night} place={condition} temperature={night ? -4 : 21} condition={condition} night={night} high={24} low={-6} />))}
    <GlassWeatherCard {...NOW} hours={Array.from({ length: 48 }, (_, i) => HOURS[i % 12])} days={Array.from({ length: 14 }, (_, i) => DAYS[i % 4])} />
  </div>
)
export const Empty = () => <GlassWeatherCard place="Lisbon" temperature={null} condition="cloudy" />
export const Long = () => (
  <GlassWeatherCard
    {...NOW}
    place="Llanfairpwllgwyngyllgogerychwyrndrobwllllantysiliogogogoch"
    conditionLabels={{ cloudy: 'Overcast with occasional showers later in the afternoon' }}
    hours={HOURS.slice(0, 3)}
    days={[{ ...DAYS[0], date: 'The day after tomorrow' }, ...DAYS.slice(1)]}
    note="From the weather station on the roof of the school, looked up at five minutes past two in the afternoon"
  />
)
/** Everything can be changed from the outside. */
export function Driven() {
  const [props, use] = useState<GlassWeatherCardProps>({ ...NOW, hours: HOURS, days: DAYS })
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    W().use = (more: GlassWeatherCardProps) => use((was) => ({ ...was, ...more }))
    W().ref = ref.current
  }, [])
  return <GlassWeatherCard ref={ref} id="mine" data-mine="1" style={{ marginTop: 7 }} {...props} />
}
export const OnPicture = () => (
  <div className="relative flex gap-4 bg-[#38bdf8] p-8">
    <span className="absolute top-4 left-40 size-40 rounded-full bg-[#fde047]" />
    <span className="absolute -bottom-4 left-4 h-24 w-96 rounded-full bg-[#14532d]" />
    <GlassWeatherCard variant="glass" {...NOW} hours={HOURS} days={DAYS} note="Updated at 14:05" />
  </div>
)
export const Narrow = () => (
  <div className="flex flex-wrap items-start gap-4">
    {['w-24', 'w-36', 'w-44', 'w-56'].map((width) => (
      <GlassWeatherCard key={width} className={width} {...NOW} temperature={-14} condition="storm" hours={HOURS} days={DAYS} />
    ))}
  </div>
)
