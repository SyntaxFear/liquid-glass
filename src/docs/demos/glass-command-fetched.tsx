import { HugeiconsIcon } from '@hugeicons/react'
import { Ticket01Icon, UserAdd01Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassCommand, type GlassCommandItem } from '@/components/liquid-glass/glass-command'

const people = ['Amara Okafor', 'Diego Fuentes', 'Hana Suzuki', 'Leyla Demir', 'Nino Beridze', 'Omar Haddad', 'Sofia Lindgren', 'Tariq Aziz']

// Stands in for your server: it answers after half a second, and fails when the text is "error".
const findPeople = (query: string, signal: AbortSignal) =>
  new Promise<GlassCommandItem[]>((resolve, reject) => {
    const id = setTimeout(() => {
      if (query === 'error') return reject(new Error('No connection'))
      resolve(people.filter((name) => name.toLowerCase().includes(query.toLowerCase())).map((name) => ({ value: name, label: name, icon: <GlassAvatar name={name} size="xs" aria-hidden /> })))
    }, 500)
    signal.addEventListener('abort', () => clearTimeout(id))
  })

const items: GlassCommandItem[] = [
  { value: 'invite', label: 'Invite to the trip', icon: <HugeiconsIcon icon={UserAdd01Icon} />, placeholder: 'Search people', loadItems: findPeople },
  { value: 'bookings', label: 'Show bookings', icon: <HugeiconsIcon icon={Ticket01Icon} /> },
]

// Choose Invite to the trip: its page opens at once and the people on it are fetched, then again for
// what you type. Until the answer is there the pane keeps its height, and what still matches stays.
// Type "error" to see it fail; Retry, or Enter, asks again.
export default function Demo() {
  const [last, setLast] = useState('Nobody invited yet')
  return (
    <div className="flex h-[30rem] w-full max-w-md flex-col gap-4">
      <p className="text-center text-sm text-neutral-600 dark:text-neutral-400">{last}</p>
      <GlassCommand items={items} defaultPages={['invite']} onAction={(item) => setLast(item.value === 'bookings' ? 'Two flights and a hotel' : `${item.label} is invited`)} />
    </div>
  )
}
