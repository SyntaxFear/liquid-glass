import { HugeiconsIcon } from '@hugeicons/react'
import { Airplane01Icon, BedIcon, Bus01Icon, Coffee01Icon, FuelStationIcon, PencilEdit02Icon, Restaurant01Icon, Ticket01Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'

const known = [
  { value: 'flights', label: 'Flights', icon: <HugeiconsIcon icon={Airplane01Icon} />, group: 'On the way' },
  { value: 'fuel', label: 'Fuel', icon: <HugeiconsIcon icon={FuelStationIcon} />, group: 'On the way' },
  { value: 'transfer', label: 'Transfer', icon: <HugeiconsIcon icon={Bus01Icon} />, group: 'On the way' },
  { value: 'coffee', label: 'Coffee', icon: <HugeiconsIcon icon={Coffee01Icon} />, group: 'There' },
  { value: 'dinner', label: 'Dinner', icon: <HugeiconsIcon icon={Restaurant01Icon} />, group: 'There' },
  { value: 'hotel', label: 'Hotel', icon: <HugeiconsIcon icon={BedIcon} />, group: 'There' },
  { value: 'tickets', label: 'Tickets', icon: <HugeiconsIcon icon={Ticket01Icon} />, group: 'There', disabled: true },
]

// Type a word that is not in the list, "Parking": the row at its end takes it as it is. Put it
// among the options, and it is there the next time.
export default function Demo() {
  const [value, setValue] = useState<string | null>('hotel')
  const [own, setOwn] = useState<string[]>([])
  const options = [...known, ...own.map((word) => ({ value: word, label: word, icon: <HugeiconsIcon icon={PencilEdit02Icon} />, group: 'Yours' }))]
  return (
    <div className="flex h-[28rem] w-full items-start justify-center">
      <GlassCombobox
        aria-label="Kind of expense"
        options={options}
        value={value}
        onValueChange={(next) => {
          setValue(next)
          if (next && !options.some((o) => o.value === next)) setOwn([...own, next])
        }}
        allowCustom
        placeholder="Kind of expense"
      />
    </div>
  )
}
