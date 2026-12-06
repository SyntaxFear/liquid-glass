import { HugeiconsIcon } from '@hugeicons/react'
import { Building03Icon, Coffee01Icon, FerryBoatIcon, Restaurant01Icon, Sun03Icon, Train01Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassSortableList } from '@/components/liquid-glass/glass-sortable-list'

const day = [
  { value: 'cafe', label: 'Café on the square', icon: <HugeiconsIcon icon={Coffee01Icon} />, trailing: '30 min' },
  { value: 'tram', label: 'Tram 28', icon: <HugeiconsIcon icon={Train01Icon} />, trailing: '25 min' },
  { value: 'tiles', label: 'Tile museum', icon: <HugeiconsIcon icon={Building03Icon} />, trailing: '1 h' },
  { value: 'market', label: 'Fish market', icon: <HugeiconsIcon icon={Restaurant01Icon} />, trailing: '45 min' },
  { value: 'ferry', label: 'Ferry to Cacilhas', icon: <HugeiconsIcon icon={FerryBoatIcon} />, trailing: '20 min' },
  { value: 'sunset', label: 'Sunset at the pier', icon: <HugeiconsIcon icon={Sun03Icon} />, trailing: '1 h' },
]

// Take a stop by its grip: it rises as a pane of glass, the others make room, and it settles where you
// let it go. On a phone, rest a finger on the grip first. From the keyboard: Tab to a grip, Space, the
// arrow keys, Space again; Escape puts it back.
export default function Demo() {
  const [stops, setStops] = useState(day)
  return <GlassSortableList aria-label="Stops of the day" items={stops} onItemsChange={setStops} className="max-w-80" />
}
