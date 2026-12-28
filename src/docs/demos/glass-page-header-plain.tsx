import { useState } from 'react'

import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassPageHeader } from '@/components/liquid-glass/glass-page-header'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'

const guides = { Georgia: ['Nino', 'Davit'], Norway: ['Ingrid', 'Even', 'Sofie'], Japan: ['Haruka'] }
const all = Object.entries(guides).flatMap(([country, names]) => names.map((name) => ({ name, country })))

// It need not be the top of a window: with `sticky={false}` it is the heading of a part, with what
// can be done there beside it and the chips that narrow the list under it.
export default function Demo() {
  const [country, setCountry] = useState<string | null>(null)
  const shown = all.filter((guide) => !country || guide.country === country)
  return (
    <div className="w-full max-w-md">
      <GlassPageHeader level={3} sticky={false} title="Guides" description={`${shown.length} who will walk with you.`} actions={<GlassSoftButton size="lg">Add a guide</GlassSoftButton>} className="pb-4">
        <GlassChipGroup aria-label="Country">
          {Object.keys(guides).map((name) => (
            <GlassChip key={name} pressed={country === name} onPressedChange={(on) => setCountry(on ? name : null)}>
              {name}
            </GlassChip>
          ))}
        </GlassChipGroup>
      </GlassPageHeader>
      <GlassItemGroup aria-label="Guides">
        {shown.map(({ name, country }) => (
          <GlassItem key={name} title={name} description={country} />
        ))}
      </GlassItemGroup>
    </div>
  )
}
