import { useState } from 'react'

import { GlassRating } from '@/components/liquid-glass/glass-rating'

const words = ['Tap a star', 'Would not go again', 'Not for me', 'It was fine', 'Very good', 'One of the best']

// Move along the stars and they fill up to the pointer. Press one: it swells and settles, and a light
// runs over the ones before it. Press the same one again to take the score away. With the keyboard, Tab
// goes to the row and the arrow keys give a star more or less.
export default function Demo() {
  const [stars, setStars] = useState<number | null>(4)
  return (
    <div className="flex flex-col items-center gap-3">
      <span className="text-[17px] font-semibold text-neutral-900 dark:text-white">How was the night train?</span>
      <GlassRating size="lg" aria-label="The night train" value={stars} onValueChange={setStars} />
      <span aria-live="polite" className="text-sm text-neutral-600 dark:text-neutral-400">
        {words[stars ?? 0]}
      </span>
    </div>
  )
}
