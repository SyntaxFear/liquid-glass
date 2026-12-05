import { useState } from 'react'

import { GlassPromptInput, type GlassPromptCommand } from '@/components/liquid-glass/glass-prompt-input'

const people = [
  { value: 'ana', label: 'Ana Beridze', description: 'Mountain guide' },
  { value: 'kofi', label: 'Kofi Mensah', description: 'Cook' },
  { value: 'yuki', label: 'Yuki Tanaka', description: 'Photographer' },
]

// Type a slash at the start for what it can do, or an @ anywhere for who is coming: the list swells out of the
// box and narrows as you go on. The arrow keys and Enter choose, Escape leaves the letter as it is. /plan is
// written, /clear runs at once. What is sent says who was mentioned.
export default function Demo() {
  const [sent, setSent] = useState('')
  const commands: GlassPromptCommand[] = [
    { value: 'plan', label: '/plan', description: 'Make a plan, day by day' },
    { value: 'pack', label: '/pack', description: 'What to take along' },
    { value: 'clear', label: '/clear', description: 'Begin anew', onSelect: () => setSent('') },
  ]
  return (
    <div className="flex min-h-[24rem] w-full max-w-md flex-col justify-end gap-3">
      <p role="status" className="px-2 text-sm text-neutral-600 dark:text-neutral-400">
        {sent}
      </p>
      <GlassPromptInput placeholder="Type / or @" commands={commands} mentions={people} onSend={({ text, mentions }) => setSent(`${text}${mentions.length ? ` (to ${mentions.join(' and ')})` : ''}`)} />
    </div>
  )
}
