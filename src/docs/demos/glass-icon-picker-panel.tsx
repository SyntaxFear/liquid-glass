import { HugeiconsIcon } from '@hugeicons/react'
import { Book01Icon, Briefcase01Icon, Camera01Icon, CloudIcon, Coffee01Icon, Flag01Icon, Folder01Icon, GiftIcon, HeartIcon, Home01Icon, Key01Icon, Leaf01Icon, Mail01Icon, Medal01Icon, MoonIcon, MusicNote01Icon, Rocket01Icon, StarIcon, Sun01Icon, Ticket01Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassIconPanel, type GlassIcon } from '@/components/liquid-glass/glass-icon-picker'

const ICONS: GlassIcon[] = [
  { name: 'folder', icon: <HugeiconsIcon icon={Folder01Icon} /> },
  { name: 'briefcase', icon: <HugeiconsIcon icon={Briefcase01Icon} /> },
  { name: 'book', icon: <HugeiconsIcon icon={Book01Icon} /> },
  { name: 'home', icon: <HugeiconsIcon icon={Home01Icon} /> },
  { name: 'star', icon: <HugeiconsIcon icon={StarIcon} /> },
  { name: 'heart', icon: <HugeiconsIcon icon={HeartIcon} /> },
  { name: 'flag', icon: <HugeiconsIcon icon={Flag01Icon} /> },
  { name: 'camera', icon: <HugeiconsIcon icon={Camera01Icon} /> },
  { name: 'music-note', icon: <HugeiconsIcon icon={MusicNote01Icon} /> },
  { name: 'mail', icon: <HugeiconsIcon icon={Mail01Icon} /> },
  { name: 'key', icon: <HugeiconsIcon icon={Key01Icon} /> },
  { name: 'rocket', icon: <HugeiconsIcon icon={Rocket01Icon} /> },
  { name: 'coffee', icon: <HugeiconsIcon icon={Coffee01Icon} /> },
  { name: 'leaf', icon: <HugeiconsIcon icon={Leaf01Icon} /> },
  { name: 'sun', icon: <HugeiconsIcon icon={Sun01Icon} /> },
  { name: 'moon', icon: <HugeiconsIcon icon={MoonIcon} /> },
  { name: 'cloud', icon: <HugeiconsIcon icon={CloudIcon} /> },
  { name: 'gift', icon: <HugeiconsIcon icon={GiftIcon} /> },
  { name: 'medal', icon: <HugeiconsIcon icon={Medal01Icon} /> },
  { name: 'ticket', icon: <HugeiconsIcon icon={Ticket01Icon} /> },
]

// The pane alone, in the page. Twenty icons of one kind: no headings, no row of kinds, and it is no taller than they are.
export default function Demo() {
  const [icon, setIcon] = useState<string | null>('folder')
  return (
    <div className="flex w-full flex-col items-center gap-4">
      <div className="flex h-10 items-center gap-2 text-[15px] font-medium text-neutral-900 [&_svg]:size-5 dark:text-white">
        {ICONS.find((one) => one.name === icon)?.icon}
        Invoices
      </div>
      <GlassIconPanel icons={ICONS} value={icon} onValueChange={setIcon} />
    </div>
  )
}
