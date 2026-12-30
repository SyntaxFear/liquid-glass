import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassDropdownMenu, GlassDropdownMenuContent, GlassDropdownMenuItem, GlassDropdownMenuTrigger } from '@/components/liquid-glass/glass-dropdown-menu'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassDialog, GlassDialogContent, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetContent, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
export const All = () => (
  <div className="flex gap-4 p-6">
    <GlassMenu><GlassMenuTrigger>Open</GlassMenuTrigger><GlassMenuContent aria-label="My own name"><GlassMenuItem>A</GlassMenuItem></GlassMenuContent></GlassMenu>
    <GlassDropdownMenu><GlassDropdownMenuTrigger>Open</GlassDropdownMenuTrigger><GlassDropdownMenuContent aria-label="My own name"><GlassDropdownMenuItem>A</GlassDropdownMenuItem></GlassDropdownMenuContent></GlassDropdownMenu>
    <GlassPopover><GlassPopoverTrigger>Open</GlassPopoverTrigger><GlassPopoverContent aria-label="My own name">A</GlassPopoverContent></GlassPopover>
    <GlassDialog><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent aria-label="My own name">A</GlassDialogContent></GlassDialog>
    <GlassSheet><GlassSheetTrigger>Open</GlassSheetTrigger><GlassSheetContent aria-label="My own name">A</GlassSheetContent></GlassSheet>
  </div>
)
