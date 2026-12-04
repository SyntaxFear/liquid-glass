import { useState } from 'react'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'

const people = ['Ana Beridze', 'Kofi Mensah', 'Yuki Tanaka', 'Mateo Silva', 'Priya Nair', 'Omar Haddad']

// Take someone off the list: the chip shrinks away and the ones after it slide into its place,
// from the next line too. Press several fast, or use Delete from the keyboard. Reset puts them back.
export default function Demo() {
  const [invited, setInvited] = useState(people)
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-neutral-900 dark:text-white">Invited, {invited.length}</p>
        <GlassButton size="sm" onClick={() => setInvited(people)} disabled={invited.length === people.length}>
          Reset
        </GlassButton>
      </div>
      <GlassChipGroup aria-label="Invited" className="min-h-[100px] content-start">
        {invited.map((name) => (
          <GlassChip key={name} icon={<GlassAvatar size="xs" name={name} aria-hidden />} onRemove={() => setInvited((was) => was.filter((other) => other !== name))}>
            {name}
          </GlassChip>
        ))}
      </GlassChipGroup>
    </div>
  )
}
