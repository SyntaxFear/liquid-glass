import { useState } from 'react'

import { GlassEmojiPanel } from '@/components/liquid-glass/glass-emoji-picker'

// The pane alone, in the page. Take a few: they are written over it, one after the other.
export default function Demo() {
  const [taken, setTaken] = useState<string[]>([])
  return (
    <div className="flex w-full flex-col items-center gap-4">
      <output className="h-8 text-2xl leading-8 text-neutral-900 dark:text-white">{taken.length ? taken.slice(-8).join(' ') : <span className="text-sm text-neutral-600 dark:text-neutral-400">Nothing taken yet</span>}</output>
      <GlassEmojiPanel onEmojiSelect={(emoji) => setTaken((before) => [...before, emoji])} />
    </div>
  )
}
