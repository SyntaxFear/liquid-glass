import { HugeiconsIcon } from '@hugeicons/react'
import { Moon02Icon } from '@hugeicons/core-free-icons'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassSeparator } from '@/components/liquid-glass/glass-separator'

const people = [
  { name: 'Lena Fischer', note: 'Arrives at 14:20' },
  { name: 'Tariq Aziz', note: 'Arrives at 16:05' },
  { name: 'Mei Chen', note: 'Arrives at 23:40' },
]

// In a list the line starts where the text does: a margin of your own (`ms-11`) does that. Only for
// the eye here (`decorative`), since a screen reader already knows it is a list. An icon can stand
// in the middle as a word can.
export default function Demo() {
  return (
    <ul className="flex w-full max-w-72 flex-col gap-3 text-sm text-neutral-900 dark:text-white">
      {people.map(({ name, note }, i) => (
        <li key={name} className="flex flex-col gap-3">
          {i === 1 && <GlassSeparator decorative className="ms-11" />}
          {i === 2 && (
            <GlassSeparator decorative>
              <HugeiconsIcon icon={Moon02Icon} />
            </GlassSeparator>
          )}
          <span className="flex items-center gap-3 leading-5">
            <GlassAvatar name={name} aria-hidden />
            <span>
              <span className="block font-medium">{name}</span>
              <span className="block text-neutral-600 dark:text-neutral-400">{note}</span>
            </span>
          </span>
        </li>
      ))}
    </ul>
  )
}
