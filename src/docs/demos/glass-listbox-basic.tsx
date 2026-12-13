import { HugeiconsIcon } from '@hugeicons/react'
import { ArchiveIcon, Delete02Icon, InboxIcon, PencilEdit02Icon, SentIcon } from '@hugeicons/core-free-icons'

import { GlassListbox } from '@/components/liquid-glass/glass-listbox'

const folders = [
  { value: 'inbox', label: 'Inbox', icon: <HugeiconsIcon icon={InboxIcon} />, trailing: 12, group: 'Mail' },
  { value: 'drafts', label: 'Drafts', icon: <HugeiconsIcon icon={PencilEdit02Icon} />, trailing: 3, group: 'Mail' },
  { value: 'sent', label: 'Sent', icon: <HugeiconsIcon icon={SentIcon} />, group: 'Mail' },
  { value: 'archive', label: 'Archive', icon: <HugeiconsIcon icon={ArchiveIcon} />, group: 'Mail' },
  { value: 'trash', label: 'Trash', icon: <HugeiconsIcon icon={Delete02Icon} />, group: 'Mail' },
  { value: 'family', label: 'Family', group: 'Labels' },
  { value: 'invoices', label: 'Invoices', trailing: 1, group: 'Labels' },
  { value: 'school', label: 'School', group: 'Labels' },
  { value: 'trips', label: 'Trips', trailing: 4, group: 'Labels' },
]

// Press another folder: the highlight slides over to it. From the keyboard, the arrow keys choose as
// they go, and typing "tr" goes to Trash. Scroll, and the name of the group stays in sight.
export default function Demo() {
  return <GlassListbox aria-label="Folders" options={folders} defaultValue="inbox" className="h-[306px] w-64" />
}
