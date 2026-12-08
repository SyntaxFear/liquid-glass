import { useState } from 'react'

import { GlassSplitButton } from '@/components/liquid-glass/glass-split-button'

const ways = [
  { value: 'merge', label: 'Merge', description: 'Keep all six commits, and add one that joins them.' },
  { value: 'squash', label: 'Squash and merge', description: 'Put the six commits into one.' },
  { value: 'rebase', label: 'Rebase and merge', description: 'Put the six commits on top of main, one by one.' },
]

const wait = () => new Promise((done) => setTimeout(done, 1400))

// With `remember` the list only says what the button does: choose Squash and merge, and the button
// takes its name; nothing is merged until you press it. The glass is tinted here, and so is its list:
// a blue on which the small words of the list still read.
export default function Demo() {
  const [merged, setMerged] = useState('')
  return (
    <div className="flex h-[21rem] w-full max-w-md flex-col items-center gap-4 pt-10">
      <GlassSplitButton
        remember
        aria-label="Merge"
        material="tinted"
        className="bg-[#1763e0] text-white"
        actions={ways}
        pendingLabel="Merging"
        menuLabel="How to merge"
        onAction={async (value) => {
          await wait()
          setMerged(ways.find((way) => way.value === value)?.label ?? '')
        }}
      />
      <p className="text-sm text-neutral-600 dark:text-neutral-400">{merged ? `Done: ${merged}` : 'Amina approved these changes'}</p>
    </div>
  )
}
