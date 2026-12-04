import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowDown01Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassDropdownMenu, GlassDropdownMenuContent, GlassDropdownMenuItem, GlassDropdownMenuTrigger } from '@/components/liquid-glass/glass-dropdown-menu'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassInputGroup, GlassInputGroupButton, GlassInputGroupInput } from '@/components/liquid-glass/glass-input-group'

const units = [
  { short: 'kg', name: 'Kilograms' },
  { short: 'lb', name: 'Pounds' },
  { short: 'st', name: 'Stones' },
]

// Press the unit: the list swells out of the whole field, on a neck that stretches and snaps. The
// GlassDropdownMenu goes around the group, and its trigger on the button.
export default function Demo() {
  const [unit, setUnit] = useState(units[0])
  return (
    <div className="flex h-72 w-64 max-w-full items-start">
      <GlassField name="weight">
        <GlassFieldLabel>Weight of the parcel</GlassFieldLabel>
        <GlassDropdownMenu>
          <GlassInputGroup size="lg" className="w-full">
            <GlassInputGroupInput inputMode="decimal" defaultValue="4.2" />
            <GlassDropdownMenuTrigger asChild>
              <GlassInputGroupButton aria-label={`Unit: ${unit.name}`}>
                {unit.short}
                <HugeiconsIcon icon={ArrowDown01Icon} />
              </GlassInputGroupButton>
            </GlassDropdownMenuTrigger>
          </GlassInputGroup>
          <GlassDropdownMenuContent align="end">
            {units.map((u) => (
              <GlassDropdownMenuItem key={u.short} onSelect={() => setUnit(u)}>
                {u.name}
              </GlassDropdownMenuItem>
            ))}
          </GlassDropdownMenuContent>
        </GlassDropdownMenu>
      </GlassField>
    </div>
  )
}
