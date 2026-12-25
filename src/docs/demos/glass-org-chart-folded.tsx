import { useState } from 'react'

import { GlassOrgChart, type GlassOrgItem } from '@/components/liquid-glass/glass-org-chart'
import { Glyph } from '@/components/liquid-glass/glass-parts'

const team = (value: string, label: string, names: string[]): GlassOrgItem => ({
  value,
  label,
  description: 'Team',
  icon: <Glyph name="file" />,
  children: names.map((name) => ({ value: name, label: name })),
})

const items: GlassOrgItem[] = [
  {
    value: 'sofia',
    label: 'Sofia Marques',
    description: 'Editor in chief',
    children: [
      team('words', 'Words', ['Jonas Weber', 'Amara Diallo', 'Felix Braun']),
      team('pictures', 'Pictures', ['Mina Park', 'Leo Rossi']),
      { value: 'free', label: 'Open position', description: 'From May on', icon: <Glyph name="plus" /> },
    ],
  },
]

// Which teams are open is kept outside. Folded in, a team says how many it is.
export default function Demo() {
  const [open, setOpen] = useState(['sofia', 'pictures'])
  return <GlassOrgChart aria-label="The magazine" items={items} expanded={open} onExpandedChange={setOpen} />
}
