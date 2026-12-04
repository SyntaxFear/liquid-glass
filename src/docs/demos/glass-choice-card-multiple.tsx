import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassChoiceCard, GlassChoiceCardGroup } from '@/components/liquid-glass/glass-choice-card'

const extras = [
  { value: 'guide', title: 'A guide', price: 90, description: 'All day, in English or Georgian.', parts: ['Up to six people', 'Knows the snow'] },
  { value: 'horse', title: 'A horse', price: 60, description: 'For the bags, or for tired legs.', parts: ['Carries 60 kg', 'With its owner'] },
  { value: 'lunch', title: 'Lunch at the hut', price: 18, description: 'Khachapuri, soup and tea at noon.', parts: ['Without meat too'] },
  { value: 'drone', title: 'A drone', price: 40, description: 'Not flying until the wind drops.', parts: ['Back on Saturday'], disabled: true },
]

// With `multiple` the wells are Checkbox's and every chosen card keeps an edge of its own: Tab goes from
// card to card, Space adds and takes away. What is in each is a list under the words (`children`).
export default function Demo() {
  const [chosen, setChosen] = useState<string[]>(['guide'])
  const total = extras.reduce((sum, { value, price }) => sum + (chosen.includes(value) ? price : 0), 0)
  return (
    <div className="flex w-full max-w-xl flex-col gap-4">
      <GlassChoiceCardGroup multiple aria-label="Extras for the walk" name="extras" value={chosen} onValueChange={setChosen}>
        {extras.map(({ value, title, price, description, parts, disabled }) => (
          <GlassChoiceCard key={value} value={value} title={title} trailing={`$${price}`} description={description} disabled={disabled}>
            <ul className="mt-3 list-disc space-y-1 ps-4 text-[13px] leading-5">
              {parts.map((part) => (
                <li key={part}>{part}</li>
              ))}
            </ul>
          </GlassChoiceCard>
        ))}
      </GlassChoiceCardGroup>
      <div className="flex items-center justify-between gap-4 ps-4">
        <span aria-live="polite" className="text-sm font-medium text-neutral-900 tabular-nums dark:text-white">
          ${total} more
        </span>
        <GlassButton material="tinted" className="bg-[#007AFF] text-white dark:bg-[#0A84FF]">
          Add to the trip
        </GlassButton>
      </div>
    </div>
  )
}
