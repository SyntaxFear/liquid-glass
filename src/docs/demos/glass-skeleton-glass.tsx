import { useEffect, useState } from 'react'

import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassSkeleton } from '@/components/liquid-glass/glass-skeleton'

const facts = [
  { name: 'Distance', value: '12.4 km', after: 1600 },
  { name: 'Climb', value: '840 m', after: 2600 },
  { name: 'Time', value: '5 h 20 min', after: 4000 },
]

// On glass, each number a skeleton of its own: it takes the colour of the text on the card, light or
// dark, and is as tall as the number that will stand there, so the card keeps its size as they
// come one after another. The map over them waits for good.
export default function Demo() {
  const [passed, setPassed] = useState(0)
  useEffect(() => {
    const timers = facts.map(({ after }) => setTimeout(() => setPassed(after), after))
    return () => timers.forEach(clearTimeout)
  }, [])
  return (
    <div className="relative grid w-full max-w-md place-items-center overflow-hidden rounded-3xl bg-[#174833] px-4 py-12">
      <div aria-hidden className="absolute inset-0">
        <span className="absolute -top-8 -left-8 size-44 rounded-full bg-[#ffd60a]" />
        <span className="absolute -right-6 bottom-6 size-52 rounded-full bg-[#0a5fd6]" />
        <span className="absolute -bottom-4 left-16 h-14 w-40 rounded-t-full bg-[#f2f0e6]" />
      </div>
      <GlassCard className="w-full max-w-72 p-4">
        <GlassSkeleton shape="block" label="Loading the map" className="h-28 rounded-[12px]" />
        <dl className="mt-4 flex flex-col gap-1.5 text-sm">
          {facts.map(({ name, value, after }) => (
            <div key={name} className="flex justify-between gap-4">
              <dt className="opacity-70">{name}</dt>
              <dd className="w-20 text-end font-semibold tabular-nums">
                <GlassSkeleton loading={passed < after}>{value}</GlassSkeleton>
              </dd>
            </div>
          ))}
        </dl>
      </GlassCard>
    </div>
  )
}
