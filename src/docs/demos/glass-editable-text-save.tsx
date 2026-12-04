import { useState } from 'react'

import { GlassEditableText } from '@/components/liquid-glass/glass-editable-text'

const start = [
  { id: 1, name: 'Tickets', count: 4 },
  { id: 2, name: 'Places to stay', count: 7 },
  { id: 3, name: 'Packing', count: 12 },
]

/** What your server would do: it takes a moment, and refuses a name that is there already. */
const rename = (names: string[], next: string) =>
  new Promise<void>((done, refuse) => setTimeout(() => (names.includes(next) ? refuse(new Error(`There is a “${next}” already`)) : done()), 1200))

// Rename a list: the new name is there at once, and a spinner turns until the server has it. Now call one
// “Packing”: it is refused, the old name comes back with a shake, and the message says why. Press it again
// and what you wrote is still in the field.
export default function Demo() {
  const [lists, setLists] = useState(start)
  return (
    <ul className="flex w-full max-w-xs flex-col gap-5 text-neutral-900 dark:text-white">
      {lists.map(({ id, name, count }) => (
        <li key={id} className="flex items-baseline justify-between gap-4">
          <GlassEditableText
            label="List name"
            required
            className="min-w-0 text-lg leading-7 font-medium"
            value={name}
            onSave={async (next) => {
              await rename(lists.filter((list) => list.id !== id).map((list) => list.name), next)
              setLists((was) => was.map((list) => (list.id === id ? { ...list, name: next } : list)))
            }}
            errorLabel={(error) => (error as Error).message}
          />
          <span className="text-sm text-neutral-600 tabular-nums dark:text-neutral-400">{count}</span>
        </li>
      ))}
    </ul>
  )
}
