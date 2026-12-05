import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowLeft02Icon, ArrowRight02Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassListbox } from '@/components/liquid-glass/glass-listbox'

const columns = ['Arrival', 'Departure', 'Driver', 'Group size', 'Guide', 'Hotel', 'Language', 'Price', 'Status'].map((label) => ({ value: label, label }))

// Choose as in a file list: a press takes one, ⌘ or Ctrl adds, Shift takes all up to it (on a touch
// screen a tap adds). Then send them over to the other side.
export default function Demo() {
  const [shown, setShown] = useState(['Arrival', 'Guide', 'Status'])
  const [picked, setPicked] = useState<string[]>([])
  const inTable = picked.filter((c) => shown.includes(c))
  const outside = picked.filter((c) => !shown.includes(c))
  const pane = (label: string, own: typeof columns, chosen: string[]) => (
    <div className="flex w-full min-w-0 flex-col gap-2 sm:flex-1">
      <span className="px-5 text-sm font-medium text-neutral-900 dark:text-white">{label}</span>
      <GlassListbox aria-label={label} multiple options={own} value={chosen} onValueChange={setPicked} className="h-52 sm:h-72" />
    </div>
  )
  return (
    <div className="flex w-full max-w-lg flex-col items-center gap-3 sm:flex-row">
      {pane('Columns', columns.filter((c) => !shown.includes(c.value)), outside)}
      <div className="flex gap-2 sm:flex-col">
        <GlassButton aria-label="Show in the table" disabled={!outside.length} onClick={() => setShown([...shown, ...outside])} className="w-10 px-0!">
          <HugeiconsIcon icon={ArrowRight02Icon} className="max-sm:rotate-90 rtl:sm:-scale-x-100" />
        </GlassButton>
        <GlassButton aria-label="Take out of the table" disabled={!inTable.length} onClick={() => setShown(shown.filter((c) => !inTable.includes(c)))} className="w-10 px-0!">
          <HugeiconsIcon icon={ArrowLeft02Icon} className="max-sm:rotate-90 rtl:sm:-scale-x-100" />
        </GlassButton>
      </div>
      {pane('In the table', columns.filter((c) => shown.includes(c.value)), inTable)}
    </div>
  )
}
