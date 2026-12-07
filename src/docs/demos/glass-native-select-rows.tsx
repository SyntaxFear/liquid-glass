import { useState } from 'react'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'

const roles = [
  { value: 'owner', label: 'Owner' },
  { value: 'editor', label: 'Can edit' },
  { value: 'viewer', label: 'Can view' },
  { value: 'guest', label: 'Guest' },
]

const team = [
  { name: 'Nino Kapanadze', role: 'owner' },
  { name: 'Kwame Mensah', role: 'editor' },
  { name: 'Yuki Tanaka', role: 'editor' },
  { name: 'Lucía Ortega', role: 'viewer' },
  { name: 'Tomasz Nowak', role: 'guest' },
]

// `variant="soft"` in every row: no glass of its own, so a long table costs nothing. Change a role with
// the keyboard: Tab goes from row to row, and ↑ and ↓ (or a letter) choose. The owner's cannot be changed.
export default function Demo() {
  const [chosen, setChosen] = useState<Record<string, string | null>>({})
  return (
    <GlassTable className="max-w-lg" aria-label="People on this board">
      <GlassTableHeader>
        <GlassTableRow>
          <GlassTableHead>Name</GlassTableHead>
          <GlassTableHead numeric>Role</GlassTableHead>
        </GlassTableRow>
      </GlassTableHeader>
      <GlassTableBody>
        {team.map(({ name, role }) => (
          <GlassTableRow key={name}>
            <GlassTableCell>
              <span className="flex items-center gap-2.5 font-medium">
                <GlassAvatar name={name} size="sm" aria-hidden />
                {name}
              </span>
            </GlassTableCell>
            <GlassTableCell numeric>
              <GlassNativeSelect
                variant="soft"
                size="sm"
                aria-label={`Role of ${name}`}
                options={role === 'owner' ? roles : roles.slice(1)}
                value={chosen[name] ?? role}
                onValueChange={(next) => setChosen({ ...chosen, [name]: next })}
                disabled={role === 'owner'}
              />
            </GlassTableCell>
          </GlassTableRow>
        ))}
      </GlassTableBody>
    </GlassTable>
  )
}
