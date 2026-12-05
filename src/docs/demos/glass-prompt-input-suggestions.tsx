import { useState } from 'react'

import { GlassPromptInput } from '@/components/liquid-glass/glass-prompt-input'

const suggestions = [
  { label: 'Three days in Svaneti', text: 'Plan three days in Svaneti for two people who like to walk, but not all day.' },
  { label: 'What to pack for October', text: 'What should I pack for the mountains in October?' },
  { label: 'Dinner for eight', text: 'Find a place in Tbilisi with a table for eight on Friday at ' },
]

// What one might ask, over the box for as long as it is empty. A press writes the whole of it, so that it can
// still be changed, and the chips fold away; empty the box and they are back.
export default function Demo() {
  const [asked, setAsked] = useState('')
  return (
    <div className="flex min-h-[20rem] w-full max-w-xl flex-col items-start justify-center gap-5 text-neutral-900 dark:text-white">
      <p className="px-1 text-[22px] leading-7 font-semibold text-balance">{asked ? 'And after that?' : 'Good evening, Yuki. Where to?'}</p>
      <GlassPromptInput placeholder="Ask about your trip" suggestions={suggestions} onSend={({ text }) => setAsked(text)} />
    </div>
  )
}
