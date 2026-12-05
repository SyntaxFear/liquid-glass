import { useState } from 'react'

import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'

const people = [
  { id: 'ana', name: 'Ana Beridze', role: 'Guide, Kakheti' },
  { id: 'diego', name: 'Diego Morales', role: 'Driver' },
  { id: 'lena', name: 'Lena Fischer', role: 'Bookings' },
  { id: 'mei', name: 'Mei Chen', role: 'Guide, Svaneti' },
  { id: 'omar', name: 'Omar Haddad', role: 'Accounts' },
  { id: 'priya', name: 'Priya Nair', role: 'Bookings' },
  { id: 'tariq', name: 'Tariq Aziz', role: 'Driver' },
]

/** Stands in for your server: it takes a moment, and can be out of reach. */
function findPeople(query: string, signal: AbortSignal, online: boolean) {
  return new Promise<typeof people>((resolve, reject) => {
    const timer = setTimeout(() => (online ? resolve(people.filter((p) => `${p.name} ${p.role}`.toLowerCase().includes(query.toLowerCase()))) : reject(new Error('offline'))), 700)
    signal.addEventListener('abort', () => clearTimeout(timer))
  })
}

// The people are asked for as you type. Turn the connection off and type again: the list says that
// it failed and offers to try again, with a press on Retry or with Enter.
export default function Demo() {
  const [online, setOnline] = useState(true)
  return (
    <div className="flex h-[30rem] w-72 max-w-full flex-col gap-6">
      <Switch label="Connection" checked={online} onChange={setOnline} />
      <GlassField name="contact">
        <GlassFieldLabel>Who to ask</GlassFieldLabel>
        <GlassCombobox
          placeholder="Search the team"
          loadOptions={async (query, signal) => {
            const found = await findPeople(query, signal, online)
            return found.map((p) => ({ value: p.id, label: p.name, description: p.role, icon: <GlassAvatar size="sm" name={p.name} aria-hidden /> }))
          }}
          empty="Nobody by that name"
          errorLabel="No connection"
          className="w-full"
        />
      </GlassField>
    </div>
  )
}
