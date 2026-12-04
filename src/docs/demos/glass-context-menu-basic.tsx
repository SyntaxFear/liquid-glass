import { HugeiconsIcon } from '@hugeicons/react'
import { Copy01Icon, Delete02Icon, FolderInputIcon, PencilEdit01Icon, Share08Icon } from '@hugeicons/core-free-icons'

import { GlassContextMenu, GlassContextMenuContent, GlassContextMenuTrigger } from '@/components/liquid-glass/glass-context-menu'
import { GlassMenuItem, GlassMenuSeparator, GlassMenuSub, GlassMenuSubContent, GlassMenuSubTrigger } from '@/components/liquid-glass/glass-menu'

// Press the right button anywhere on the card (on a touch screen, press and hold): the glass grows out
// of that very point, down, or up where there is no room, and the card is washed while its menu is out.
// Press another point and it comes again from there. With the keyboard: Tab, then Shift+F10.
export default function Demo() {
  return (
    <div className="flex h-[26rem] w-full items-center justify-center">
      <GlassContextMenu>
        <GlassContextMenuTrigger role="group" tabIndex={0} aria-label="Kazbegi, day 3" className="h-60 w-full max-w-md overflow-hidden rounded-[28px] bg-sky-200 dark:bg-sky-950">
          {/* A picture in flat shapes: the sky, two mountains, the hut on the hill. */}
          <svg aria-hidden viewBox="0 0 448 240" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full">
            <circle cx="350" cy="62" r="24" className="fill-amber-300 dark:fill-amber-100" />
            <path d="M-20 240 130 66l64 72 42-40 150 142z" className="fill-slate-500 dark:fill-slate-600" />
            <path d="m130 66 38 43-22 14-16-12-20 16-13-10z" className="fill-white dark:fill-slate-200" />
            <path d="M-20 196c100-34 200-36 300-2s150 20 190 8v60H-20z" className="fill-emerald-700 dark:fill-emerald-900" />
            <path d="M300 176h28v26h-28zm-5 0 19-17 19 17z" className="fill-orange-700 dark:fill-orange-400" />
          </svg>
          <p className="absolute bottom-4 left-5 bg-emerald-700 text-[15px] font-medium text-white dark:bg-emerald-900">Kazbegi, day 3</p>
        </GlassContextMenuTrigger>
        <GlassContextMenuContent>
          <GlassMenuItem>
            <HugeiconsIcon icon={PencilEdit01Icon} />
            Rename
          </GlassMenuItem>
          <GlassMenuItem>
            <HugeiconsIcon icon={Copy01Icon} />
            Copy
          </GlassMenuItem>
          <GlassMenuItem>
            <HugeiconsIcon icon={Share08Icon} />
            Share
          </GlassMenuItem>
          <GlassMenuSub>
            <GlassMenuSubTrigger>
              <HugeiconsIcon icon={FolderInputIcon} />
              Move to
            </GlassMenuSubTrigger>
            <GlassMenuSubContent>
              <GlassMenuItem>Georgia</GlassMenuItem>
              <GlassMenuItem>Favourites</GlassMenuItem>
              <GlassMenuItem>New album…</GlassMenuItem>
            </GlassMenuSubContent>
          </GlassMenuSub>
          <GlassMenuSeparator />
          <GlassMenuItem destructive>
            <HugeiconsIcon icon={Delete02Icon} />
            Delete
          </GlassMenuItem>
        </GlassContextMenuContent>
      </GlassContextMenu>
    </div>
  )
}
