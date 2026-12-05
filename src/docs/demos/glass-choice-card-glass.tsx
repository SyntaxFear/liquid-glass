import { useState } from 'react'

import { GlassChoiceCard, GlassChoiceCardGroup } from '@/components/liquid-glass/glass-choice-card'

const walks = [
  { value: 'dawn', title: 'At dawn', trailing: '05:40', description: 'Cold, and nobody else on the path.' },
  { value: 'dusk', title: 'At dusk', trailing: '19:20', description: 'Warm stones, and a lamp for the way back.' },
]

// `variant="glass"` for cards that lie over a picture, here a valley in plain shapes: the sun stands
// where it will at the hour that is chosen.
export default function Demo() {
  const [walk, setWalk] = useState<string | null>('dawn')
  const at = (value: string) => `absolute size-24 rounded-full transition-opacity duration-150 ${walk === value ? '' : 'opacity-0'}`
  return (
    <div className="relative isolate flex h-[26rem] w-full max-w-xl items-end overflow-hidden rounded-3xl bg-orange-200 p-5 dark:bg-indigo-950">
      <div aria-hidden className="absolute inset-0 -z-10">
        <span className={`top-16 left-12 bg-amber-50 dark:bg-orange-100 ${at('dawn')}`} />
        <span className={`top-20 right-14 bg-orange-500 dark:bg-orange-600 ${at('dusk')}`} />
        <span className="absolute -right-16 -bottom-40 size-[28rem] rounded-full bg-lime-600 dark:bg-lime-950" />
        <span className="absolute -bottom-56 -left-28 size-[30rem] rounded-full bg-emerald-700 dark:bg-emerald-950" />
        <span className="absolute right-24 bottom-52 h-12 w-3 rounded-full bg-emerald-900 dark:bg-emerald-800" />
        <span className="absolute right-16 bottom-48 h-16 w-4 rounded-full bg-emerald-900 dark:bg-emerald-800" />
      </div>
      <GlassChoiceCardGroup aria-label="When to walk" variant="glass" value={walk} onValueChange={setWalk}>
        {walks.map((one) => (
          <GlassChoiceCard key={one.value} {...one} />
        ))}
      </GlassChoiceCardGroup>
    </div>
  )
}
