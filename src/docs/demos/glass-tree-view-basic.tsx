import { HugeiconsIcon } from '@hugeicons/react'
import { File01Icon, Folder01Icon, FolderOpenIcon, Image01Icon, Pdf01Icon } from '@hugeicons/core-free-icons'

import { GlassTreeView } from '@/components/liquid-glass/glass-tree-view'

const folder = { icon: <HugeiconsIcon icon={Folder01Icon} />, openIcon: <HugeiconsIcon icon={FolderOpenIcon} /> }
const pdf = <HugeiconsIcon icon={Pdf01Icon} />
const image = <HugeiconsIcon icon={Image01Icon} />
const text = <HugeiconsIcon icon={File01Icon} />

const files = [
  {
    value: 'lisbon',
    label: 'Lisbon',
    ...folder,
    children: [
      {
        value: 'tickets',
        label: 'Tickets',
        ...folder,
        children: [
          { value: 'outbound', label: 'Outbound.pdf', icon: pdf },
          { value: 'return', label: 'Return.pdf', icon: pdf },
        ],
      },
      {
        value: 'photos',
        label: 'Photos',
        ...folder,
        trailing: 3,
        children: [
          { value: 'tram', label: 'Tram 28.jpg', icon: image },
          { value: 'pier', label: 'Pier at dusk.jpg', icon: image },
          { value: 'tiles', label: 'Blue tiles.jpg', icon: image },
        ],
      },
      { value: 'packing', label: 'Packing list.md', icon: text },
    ],
  },
  {
    value: 'porto',
    label: 'Porto',
    ...folder,
    children: [
      { value: 'cellars', label: 'Cellars to visit.md', icon: text },
      { value: 'bridge', label: 'Bridge.jpg', icon: image },
    ],
  },
  { value: 'budget', label: 'Budget.md', icon: text },
]

// Press a folder: its chevron turns, what is in it comes out from under it, and the highlight slides
// over. From the keyboard, ↑ and ↓ go from row to row, → opens a folder and ← shuts it, and typing
// "bu" goes to Budget.
export default function Demo() {
  return <GlassTreeView aria-label="Trips" items={files} defaultExpanded={['lisbon', 'tickets']} defaultValue="outbound" className="h-88 w-64" />
}
