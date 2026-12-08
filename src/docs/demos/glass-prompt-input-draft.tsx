import { useState } from 'react'

import { GlassPromptInput } from '@/components/liquid-glass/glass-prompt-input'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'

const talks = ['Kazbek', 'Budget', 'Kofi']

// Write something and go to another conversation: each has a draft of its own, kept in this browser under its
// `storageKey`. Come back, or load the page again, and it is still there; sent, it is gone.
export default function Demo() {
  const [talk, setTalk] = useState('Kazbek')
  return (
    <div className="flex min-h-[16rem] w-full max-w-md flex-col items-center justify-end gap-6">
      <GlassTabs aria-label="Conversation" options={talks.map((name) => ({ value: name, label: name }))} value={talk} onValueChange={setTalk} />
      <GlassPromptInput placeholder={`Write in ${talk}`} storageKey={`liquid-glass-draft:${talk}`} />
    </div>
  )
}
