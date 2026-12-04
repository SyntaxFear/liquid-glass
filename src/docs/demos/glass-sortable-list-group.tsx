import { useState } from 'react'

import { GlassSortableGroup, GlassSortableList } from '@/components/liquid-glass/glass-sortable-list'

const start = {
  left: [
    { value: 'passports', label: 'Passports' },
    { value: 'charger', label: 'Phone charger' },
    { value: 'coat', label: 'Rain coat' },
    { value: 'book', label: 'A long book' },
  ],
  packed: [
    { value: 'socks', label: 'Six pairs of socks' },
    { value: 'soap', label: 'Soap' },
  ],
}

// Take something from one list to the other: the panel it comes into grows for it and the one it leaves
// closes behind it. From the keyboard, once a row is lifted, ← and → take it across (↑ and ↓ where the
// lists stand one over the other).
export default function Demo() {
  const [lists, setLists] = useState(start)
  return (
    <div className="grid min-h-80 w-full max-w-lg content-start gap-6 sm:grid-cols-2 sm:gap-4">
      <GlassSortableGroup lists={lists} onListsChange={setLists}>
        {(['left', 'packed'] as const).map((name) => (
          <section key={name} className="flex flex-col gap-2">
            <h3 id={name} className="px-5 text-[13px] font-medium text-neutral-600 dark:text-neutral-400">
              {name === 'left' ? 'To pack' : 'In the bag'}
            </h3>
            <GlassSortableList name={name} aria-labelledby={name} empty={name === 'left' ? 'All packed' : 'Nothing yet'} />
          </section>
        ))}
      </GlassSortableGroup>
    </div>
  )
}
