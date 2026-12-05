import { HugeiconsIcon } from '@hugeicons/react'
import { ArchiveIcon, Clock01Icon, Delete02Icon, Flag02Icon, MailOpenIcon, Tag01Icon, UserAdd01Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassToolbar, GlassToolbarButton, GlassToolbarGroup, GlassToolbarMenu } from '@/components/liquid-glass/glass-toolbar'

// Drag the slider: the window gets narrower, and the groups fold into the three dots, the least
// important first (`priority`). Archive and Delete go last. The bar is `plain`: a row along the top of
// what it is for, each group a body by itself, and the dots' glass is what grows into the menu.
export default function Demo() {
  const [width, setWidth] = useState(100)
  return (
    <div className="flex min-h-[26rem] w-full max-w-xl flex-col items-center gap-6">
      {/* kit-ok: a window, with bars of glass at its top */}
      <div className="flex-1 self-start overflow-hidden rounded-[20px] border border-black/10 bg-white dark:border-white/12 dark:bg-[#1c1d20]" style={{ width: `${width}%` }}>
        <GlassToolbar variant="plain" aria-label="Message" className="bg-sky-300 px-3 pt-3 pb-8 dark:bg-sky-900">
          <GlassToolbarGroup priority={3} label="Message">
            <GlassToolbarButton label="Archive" icon={<HugeiconsIcon icon={ArchiveIcon} />} showLabel shortcut="e" />
            <GlassToolbarButton label="Delete" icon={<HugeiconsIcon icon={Delete02Icon} />} shortcut="mod+backspace" destructive />
          </GlassToolbarGroup>
          <GlassToolbarGroup priority={1} label="Later">
            <GlassToolbarButton label="Snooze" icon={<HugeiconsIcon icon={Clock01Icon} />} shortcut="h" />
            <GlassToolbarButton label="Mark as unread" icon={<HugeiconsIcon icon={MailOpenIcon} />} shortcut="shift+u" />
            <GlassToolbarButton label="Flag" icon={<HugeiconsIcon icon={Flag02Icon} />} />
          </GlassToolbarGroup>
          <GlassToolbarMenu priority={2} label="Label" icon={<HugeiconsIcon icon={Tag01Icon} />} showLabel>
            <GlassMenuItem>Travel</GlassMenuItem>
            <GlassMenuItem>Receipts</GlassMenuItem>
            <GlassMenuItem>Family</GlassMenuItem>
          </GlassToolbarMenu>
          <GlassToolbarGroup label="Share" className="ms-auto">
            <GlassToolbarButton label="Invite" icon={<HugeiconsIcon icon={UserAdd01Icon} />} showLabel />
          </GlassToolbarGroup>
        </GlassToolbar>
        <div className="p-5 text-neutral-900 dark:text-white">
          <p className="text-[15px] font-medium">Keys for the flat</p>
          <p className="mt-1 text-sm text-pretty text-neutral-600 dark:text-neutral-400">Come any time after four. The keys are with Nino in the shop downstairs, and the heating takes an hour to notice you.</p>
        </div>
      </div>
      <div className="w-full max-w-64">
        <RangeSlider label="Width" showValue={false} min={52} max={100} value={width} onChange={setWidth} />
      </div>
    </div>
  )
}
