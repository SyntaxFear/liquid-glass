import { GlassWeatherCard } from '@/components/liquid-glass/glass-weather-card'

// Now, the hours that follow, and three days: what your weather service sent, as it sent it. The hours that do
// not fit scroll sideways. Where rain may come, its chance stands under the sky.
export default function Demo() {
  return (
    <GlassWeatherCard
      place="Lisbon"
      temperature={16}
      condition="cloudy"
      high={19}
      low={12}
      hours={[
        { time: 'Now', temperature: 16, condition: 'cloudy' },
        { time: '2026-10-16T15:00', temperature: 17, condition: 'partly-cloudy' },
        { time: '2026-10-16T16:00', temperature: 19, condition: 'clear' },
        { time: '2026-10-16T17:00', temperature: 18, condition: 'cloudy' },
        { time: '2026-10-16T18:00', temperature: 16, condition: 'drizzle', rain: 0.3 },
        { time: '2026-10-16T19:00', temperature: 15, condition: 'rain', rain: 0.6 },
        { time: '2026-10-16T20:00', temperature: 14, condition: 'rain', rain: 0.8, night: true },
        { time: '2026-10-16T21:00', temperature: 13, condition: 'partly-cloudy', night: true },
        { time: '2026-10-16T22:00', temperature: 12, condition: 'clear', night: true },
      ]}
      days={[
        { date: 'Today', condition: 'cloudy', low: 12, high: 19 },
        { date: '2026-10-17', condition: 'rain', low: 11, high: 15, rain: 0.8 },
        { date: '2026-10-18', condition: 'clear', low: 13, high: 23 },
      ]}
    />
  )
}
