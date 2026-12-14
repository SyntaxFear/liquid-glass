import { HugeiconsIcon } from '@hugeicons/react'
import { Add01Icon, Calendar03Icon, FileExportIcon, LanguageCircleIcon, Moon02Icon, Ticket01Icon, UserAdd01Icon } from '@hugeicons/core-free-icons'

import { GlassCommand, type GlassCommandItem } from '@/components/liquid-glass/glass-command'

const items: GlassCommandItem[] = [
  { value: 'new-trip', label: 'New trip', group: 'Trips', icon: <HugeiconsIcon icon={Add01Icon} />, keywords: ['create'], shortcut: 'mod+shift+l' },
  { value: 'invite', label: 'Invite someone', group: 'Trips', icon: <HugeiconsIcon icon={UserAdd01Icon} />, keywords: ['share', 'friend'], shortcut: 'mod+i' },
  { value: 'bookings', label: 'Show bookings', group: 'Trips', icon: <HugeiconsIcon icon={Ticket01Icon} />, keywords: ['flights', 'hotels'] },
  { value: 'export', label: 'Export the plan', group: 'Trips', icon: <HugeiconsIcon icon={FileExportIcon} />, keywords: ['pdf', 'print'], shortcut: 'mod+shift+e' },
  {
    value: 'theme',
    label: 'Change theme',
    group: 'Settings',
    icon: <HugeiconsIcon icon={Moon02Icon} />,
    placeholder: 'Pick a theme',
    keywords: ['dark', 'light'],
    items: [
      { value: 'light', label: 'Light' },
      { value: 'dark', label: 'Dark' },
      { value: 'system', label: 'Same as the system' },
    ],
  },
  {
    value: 'week',
    label: 'Start the week on',
    group: 'Settings',
    icon: <HugeiconsIcon icon={Calendar03Icon} />,
    placeholder: 'Pick a day',
    items: [
      { value: 'monday', label: 'Monday' },
      { value: 'saturday', label: 'Saturday' },
      { value: 'sunday', label: 'Sunday' },
    ],
  },
  {
    value: 'language',
    label: 'Language',
    group: 'Settings',
    icon: <HugeiconsIcon icon={LanguageCircleIcon} />,
    placeholder: 'Pick a language',
    items: [
      { value: 'en', label: 'English' },
      { value: 'ka', label: 'Georgian', description: 'ქართული' },
      { value: 'es', label: 'Spanish', description: 'Español' },
    ],
  },
]

// Type "ex" or "ntr": the letters that match stand out, and the pane follows what is left of the list.
// ↑ and ↓ move, Enter runs the command. Choose Change theme and its page slides in; Backspace in the
// empty field goes back.
export default function Demo() {
  return (
    <div className="flex h-[30rem] w-full items-start justify-center">
      <GlassCommand items={items} className="w-full max-w-md" />
    </div>
  )
}
