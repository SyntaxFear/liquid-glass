import { useState } from 'react'

import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'

const stays = [
  { name: 'Harbour House', has: ['By the water', 'Breakfast', 'Parking'] },
  { name: 'Pine Lodge', has: ['Dogs welcome', 'Parking', 'Fireplace'] },
  { name: 'The Old Mill', has: ['By the water', 'Dogs welcome', 'Breakfast', 'Fireplace'] },
  { name: 'Studio Nine', has: ['Breakfast', 'Late check-in'] },
  { name: 'Cliff Cabin', has: ['By the water', 'Dogs welcome', 'Late check-in', 'Parking'] },
]
const filters = ['By the water', 'Dogs welcome', 'Breakfast', 'Parking', 'Fireplace', 'Late check-in']

// Press a few: each fills with blue as its check draws in, and the stays below are the ones that
// have them all. The word steps aside for the check, so the chip keeps its width and the row never
// breaks anew. From the keyboard the row is one stop: Tab, then the arrow keys and Space.
export default function Demo() {
  const [chosen, setChosen] = useState(['By the water'])
  const found = stays.filter((stay) => chosen.every((filter) => stay.has.includes(filter)))
  return (
    <div className="flex w-full max-w-sm flex-col gap-5">
      <GlassChipGroup aria-label="Filter the stays" size="lg">
        {filters.map((filter) => (
          <GlassChip key={filter} pressed={chosen.includes(filter)} onPressedChange={(on) => setChosen((was) => (on ? [...was, filter] : was.filter((other) => other !== filter)))}>
            {filter}
          </GlassChip>
        ))}
      </GlassChipGroup>
      <div className="min-h-16 text-sm leading-5" aria-live="polite">
        <p className="font-medium text-neutral-900 dark:text-white">
          {found.length} of {stays.length} stays
        </p>
        <p className="mt-0.5 text-neutral-600 dark:text-neutral-400">{found.map((stay) => stay.name).join(', ') || 'None has all of these.'}</p>
      </div>
    </div>
  )
}
