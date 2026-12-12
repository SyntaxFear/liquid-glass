import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { FerryBoatIcon } from '@hugeicons/core-free-icons'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCollapsible, GlassCollapsibleContent, GlassCollapsibleTrigger } from '@/components/liquid-glass/glass-collapsible'

const boats = [
  { at: '09:10', to: 'Büyükada' },
  { at: '10:40', to: 'Heybeliada' },
  { at: '12:05', to: 'Büyükada' },
  { at: '14:30', to: 'Burgazada' },
  { at: '17:15', to: 'Kınalıada' },
]

const Boat = ({ at, to }: { at: string; to: string }) => (
  <li className="flex h-11 items-center gap-3 px-3.5">
    <HugeiconsIcon icon={FerryBoatIcon} size={18} className="opacity-60" />
    <span className="font-medium">{to}</span>
    <span className="ms-auto text-neutral-600 tabular-nums dark:text-neutral-400">{at}</span>
  </li>
)

// The trigger can be a button of yours (`asChild`), and stand after what it shows. `open` is kept here,
// so that the button can say what it does next. The glass goes with the edge that pushes it down.
export default function Demo() {
  const [open, setOpen] = useState(false)
  return (
    <GlassCollapsible open={open} onOpenChange={setOpen} className="flex h-72 w-full max-w-sm flex-col text-sm text-neutral-900 dark:text-white">
      <ul>{boats.slice(0, 2).map((boat) => <Boat key={boat.at} {...boat} />)}</ul>
      <GlassCollapsibleContent className="p-0">
        <ul>{boats.slice(2).map((boat) => <Boat key={boat.at} {...boat} />)}</ul>
      </GlassCollapsibleContent>
      <GlassCollapsibleTrigger asChild>
        <GlassButton size="sm" className="mt-3 self-center">
          {open ? 'Fewer boats' : 'All of today'}
        </GlassButton>
      </GlassCollapsibleTrigger>
    </GlassCollapsible>
  )
}
