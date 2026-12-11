import { useState } from 'react'

import { GlassEmptyState, GlassEmptyStateAction } from '@/components/liquid-glass/glass-empty-state'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'

const people = ['Ana Beridze', 'Mateo Silva', 'Ngozi Adeyemi', 'Yuki Tanaka']

// In a list: `size="sm"` is plain, takes the colour of the text around it and is no wider than it has
// to be. Write something that nobody is called, then clear it from there.
export default function Demo() {
  const [text, setText] = useState('Omar')
  const found = people.filter((name) => name.toLowerCase().includes(text.trim().toLowerCase()))
  return (
    <div className="flex w-full max-w-xs flex-col gap-3 text-neutral-900 dark:text-white">
      <GlassInput value={text} onValueChange={setText} placeholder="Find a guest" aria-label="Find a guest" className="w-full" />
      <GlassPanel className="flex h-49 flex-col px-4 text-sm">
        {found.length ? (
          <ul>
            {found.map((name) => (
              <li key={name} className="flex h-12 items-center border-b border-current/15 font-medium last:border-0">
                {name}
              </li>
            ))}
          </ul>
        ) : (
          <GlassEmptyState size="sm" kind="search" className="flex-1" title={`Nobody is called ${text}`} actions={<GlassEmptyStateAction variant="quiet" onClick={() => setText('')}>Show everybody</GlassEmptyStateAction>}>
            Only the guests of this trip are here.
          </GlassEmptyState>
        )}
      </GlassPanel>
    </div>
  )
}
