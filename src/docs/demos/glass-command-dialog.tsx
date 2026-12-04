import { HugeiconsIcon } from '@hugeicons/react'
import { Add01Icon, FileExportIcon, Search01Icon, Ticket01Icon, UserAdd01Icon, Wallet01Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassCommandDialog, type GlassCommandItem } from '@/components/liquid-glass/glass-command'
import { GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassKbd } from '@/components/liquid-glass/glass-kbd'

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

const items: GlassCommandItem[] = [
  { value: 'new-trip', label: 'New trip', group: 'Trips', icon: <HugeiconsIcon icon={Add01Icon} /> },
  { value: 'invite', label: 'Invite someone', group: 'Trips', icon: <HugeiconsIcon icon={UserAdd01Icon} /> },
  { value: 'bookings', label: 'Show bookings', group: 'Trips', icon: <HugeiconsIcon icon={Ticket01Icon} /> },
  { value: 'split', label: 'Split the costs', description: 'Between everyone on the trip', group: 'Money', icon: <HugeiconsIcon icon={Wallet01Icon} /> },
  { value: 'export', label: 'Export the plan', description: 'Takes a moment', group: 'Money', icon: <HugeiconsIcon icon={FileExportIcon} />, onSelect: () => wait(1500) },
]

// Press ⌘K (Ctrl K elsewhere), or the button: the pane falls in with the caret in its field. Run a
// command and it goes; open it again and that command stands on top, under Recent. "Export the plan"
// returns a Promise: its row is busy until it settles, and the pane waits for it.
export default function Demo() {
  const [recent, setRecent] = useState<string[]>([])
  return (
    <div className="flex h-60 items-center justify-center">
      <GlassCommandDialog
        items={items}
        recent={recent}
        onAction={(item) => setRecent((last) => [item.value, ...last.filter((value) => value !== item.value)].slice(0, 2))}
      >
        <GlassDialogTrigger size="lg" icon={<HugeiconsIcon icon={Search01Icon} />} iconPosition="start">
          Search commands <GlassKbd keys="mod+k" size="sm" className="ms-2" />
        </GlassDialogTrigger>
      </GlassCommandDialog>
    </div>
  )
}
