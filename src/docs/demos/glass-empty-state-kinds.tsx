import { useState } from 'react'

import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassEmptyState, GlassEmptyStateAction, type GlassEmptyStateKind } from '@/components/liquid-glass/glass-empty-state'

const kinds = [
  { value: 'empty', label: 'Empty', title: 'No messages', text: 'When somebody writes to you, it is here.', action: 'Write one' },
  { value: 'search', label: 'Search', title: 'No stays in Omalo in January', text: 'The road is closed until May. Try another valley, or later dates.', action: 'Change the dates' },
  { value: 'error', label: 'Error', title: 'The list did not load', text: 'Something went wrong on our side. Your bookings are safe.', action: 'Try again' },
  { value: 'offline', label: 'Offline', title: 'You are offline', text: 'The tickets you have opened before are still in your bag.', action: 'Open the bag' },
  { value: 'done', label: 'Done', title: 'Everything is packed', text: 'Nothing is left on the list. The taxi comes at 6:40.', action: 'Show the list' },
] as const

// Five reasons to have nothing, each with its own mark and its own way of being said to a screen
// reader: a search that finds nothing is a status, an error interrupts.
export default function Demo() {
  const [kind, setKind] = useState<GlassEmptyStateKind>('search')
  const { title, text, action } = kinds.find(({ value }) => value === kind)!
  return (
    <div className="flex w-full flex-col items-center gap-2">
      <GlassTabs size="sm" options={kinds.map(({ value, label }) => ({ value, label }))} value={kind} onValueChange={setKind} aria-label="Why there is nothing" />
      <GlassEmptyState key={kind} kind={kind} title={title} actions={<GlassEmptyStateAction variant="quiet">{action}</GlassEmptyStateAction>}>
        {text}
      </GlassEmptyState>
    </div>
  )
}
