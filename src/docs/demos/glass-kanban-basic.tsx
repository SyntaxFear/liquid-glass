import { useState } from 'react'

import { GlassKanban } from '@/components/liquid-glass/glass-kanban'

const columns = [
  { value: 'todo', label: 'To do' },
  { value: 'doing', label: 'Doing', limit: 2 },
  { value: 'done', label: 'Done' },
]
const start = [
  { value: 'ferry', label: 'Book the ferry', description: 'Friday, eight people, two bikes', column: 'todo' },
  { value: 'tents', label: 'Borrow the big tent', description: 'Kofi has one', column: 'todo' },
  { value: 'route', label: 'Draw the route', description: 'Not more than 20 km a day', column: 'todo' },
  { value: 'menu', label: 'Menu for the first night', description: 'Priya does not eat fish', column: 'doing' },
  { value: 'cabin', label: 'Ask about the cabin', column: 'doing' },
  { value: 'days', label: 'Agree on the days', description: '12 to 16 June', column: 'done' },
]

// Take a card and carry it over: it comes off the board as glass, leans as it goes, and the column it
// is over makes room and counts it already. A third card under Doing turns that count orange. From the
// keyboard: Tab to a card, Space, the arrow keys, Space. The arrow in a header folds its column.
export default function Demo() {
  const [cards, setCards] = useState(start)
  return (
    // The board runs from one side of the stage to the other (`data-bleed`: the site's stages drop their side padding for it).
    <div data-bleed className="w-full">
      <GlassKanban aria-label="Trip to the island" columns={columns} cards={cards} onCardsChange={setCards} className="h-[24rem]" listClassName="px-6 sm:px-8" />
    </div>
  )
}
