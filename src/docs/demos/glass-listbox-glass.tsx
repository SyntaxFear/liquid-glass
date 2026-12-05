import { useState } from 'react'

import { GlassListbox } from '@/components/liquid-glass/glass-listbox'

const stops = [
  { value: 'pier', label: 'Pier 7', description: 'Every 15 min', trailing: '4 min', at: 'top-[12%] left-[92%]' },
  { value: 'market', label: 'Fish market', description: 'Every 15 min', trailing: '9 min', at: 'top-[calc(42%+6px)] left-[91%]' },
  { value: 'bridge', label: 'Old bridge', description: 'Every 30 min', trailing: '16 min', at: 'top-[78%] left-[calc(58%+6px)]' },
  { value: 'park', label: 'Botanic park', description: 'Weekends', trailing: '25 min', at: 'top-[90%] left-[24%]' },
]

// `variant="glass"` for a list that lies over something: a map, here in plain shapes. Choose a stop,
// and its mark on the map takes the colour.
export default function Demo() {
  const [stop, setStop] = useState<string | null>('market')
  return (
    <div className="relative isolate h-[26rem] w-full max-w-xl overflow-hidden rounded-3xl bg-sky-200 dark:bg-sky-950">
      <div aria-hidden className="absolute inset-0 -z-10">
        <span className="absolute -top-10 -left-10 h-64 w-72 rounded-[64px] bg-lime-100 dark:bg-emerald-950" />
        <span className="absolute top-1/2 left-10 h-72 w-80 rounded-[72px] bg-lime-100 dark:bg-emerald-950" />
        <span className="absolute top-0 left-[58%] h-full w-3 bg-neutral-50 dark:bg-sky-900" />
        <span className="absolute top-[42%] left-0 h-3 w-full bg-neutral-50 dark:bg-sky-900" />
        <span className="absolute top-16 left-20 size-24 rounded-full bg-orange-300 dark:bg-orange-800" />
        <span className="absolute top-72 left-32 h-10 w-40 rounded-2xl bg-rose-300 dark:bg-rose-900" />
        {stops.map(({ value, at }) => (
          <span key={value} className={`absolute size-5 -translate-1/2 rounded-full border-4 border-white transition-colors duration-150 ${at} ${value === stop ? 'bg-[#1e6ef4]' : 'bg-neutral-500'}`} />
        ))}
      </div>
      <GlassListbox aria-label="Stops" variant="glass" options={stops} value={stop} onValueChange={setStop} className="absolute top-6 left-6 w-64" />
    </div>
  )
}
