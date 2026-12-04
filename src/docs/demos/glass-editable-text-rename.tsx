import { HugeiconsIcon } from '@hugeicons/react'
import { Delete02Icon, Edit02Icon, MoreHorizontalIcon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassEditableText } from '@/components/liquid-glass/glass-editable-text'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'

// `editing` opens it from somewhere else: take Rename in the menu, and the whole name is marked, ready
// for another. The note under it has lines: Enter is a new one, ⌘ or Ctrl with Enter saves.
export default function Demo() {
  const [name, setName] = useState('Ferry to Naxos')
  const [renaming, setRenaming] = useState(false)
  return (
    <div className="flex min-h-[20rem] w-full max-w-sm flex-col gap-3 text-neutral-900 dark:text-white">
      <div className="flex items-center justify-between gap-4">
        <GlassEditableText as="h3" label="Name" required className="min-w-0 text-2xl leading-8 font-semibold tracking-tight" value={name} onSave={setName} editing={renaming} onEditingChange={setRenaming} />
        <GlassMenu>
          <GlassMenuTrigger aria-label={`More about ${name}`} className="h-10! w-10 px-0!">
            <HugeiconsIcon icon={MoreHorizontalIcon} />
          </GlassMenuTrigger>
          <GlassMenuContent align="end">
            <GlassMenuItem onSelect={() => setRenaming(true)}>
              <HugeiconsIcon icon={Edit02Icon} />
              Rename
            </GlassMenuItem>
            <GlassMenuItem destructive>
              <HugeiconsIcon icon={Delete02Icon} />
              Delete
            </GlassMenuItem>
          </GlassMenuContent>
        </GlassMenu>
      </div>
      <GlassEditableText
        as="p"
        multiline
        label="Note"
        placeholder="Add a note"
        className="text-[15px] leading-6 text-neutral-600 dark:text-neutral-400"
        defaultValue={'Leaves at 07:25 from gate E7.\nMateo has the tickets, Yuki the biscuits.'}
      />
    </div>
  )
}
