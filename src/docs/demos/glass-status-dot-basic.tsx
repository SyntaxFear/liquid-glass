import { GlassStatusDot } from '@/components/liquid-glass/glass-status-dot'

const services = [
  { name: 'Bookings', tone: 'green', label: 'Operational', note: '99.98%' },
  { name: 'Payments', tone: 'orange', label: 'Slow', note: '99.71%' },
  { name: 'Website', tone: 'blue', label: 'Deploying', note: '100%', live: true },
  { name: 'Messages', tone: 'red', label: 'Down', note: '97.20%', live: true },
  { name: 'Old app', tone: 'neutral', label: 'Switched off', note: '' },
] as const

// Five states, each in a dot and a word. The two that go on right now have a ring that grows out of the
// dot every two seconds and fades; under reduced motion it stands still round it.
export default function Demo() {
  return (
    <ul className="w-full max-w-sm rounded-[20px] border border-black/10 bg-white text-sm text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white">
      {services.map(({ name, tone, label, note, ...service }) => (
        <li key={name} className="flex h-12 items-center gap-4 border-b border-black/10 px-4 last:border-0 dark:border-white/12">
          <span className="w-20 font-medium">{name}</span>
          <GlassStatusDot tone={tone} label={label} pulse={'live' in service} className="flex-1" />
          <span className="text-neutral-600 tabular-nums dark:text-neutral-400">{note}</span>
        </li>
      ))}
    </ul>
  )
}
