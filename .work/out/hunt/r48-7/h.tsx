import { GlassContextMenu, GlassContextMenuContent, GlassContextMenuTrigger } from '@/components/liquid-glass/glass-context-menu'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
/** A row with a menu of its own, on the page and in each kind of layer. */
export function Hold() { return <div className="p-8"><GlassContextMenu><GlassContextMenuTrigger><p data-k="plain" className="h-20 w-60 bg-neutral-300 p-5">Some words</p></GlassContextMenuTrigger><GlassContextMenuContent><GlassMenuItem>Rename</GlassMenuItem><GlassMenuItem>Delete</GlassMenuItem></GlassContextMenuContent></GlassContextMenu></div> }
export const HoldDialog = () => <GlassDialog><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Files</GlassDialogTitle><Hold /></GlassDialogContent></GlassDialog>
export const HoldSheet = () => <GlassSheet><GlassSheetTrigger>Open</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Files</GlassSheetTitle><GlassSheetBody><Hold /></GlassSheetBody></GlassSheetContent></GlassSheet>
export const HoldPopover = () => <GlassPopover><GlassPopoverTrigger>Open</GlassPopoverTrigger><GlassPopoverContent><Hold /></GlassPopoverContent></GlassPopover>
import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'
const Dot = () => <svg viewBox="0 0 16 16" fill="currentColor"><circle cx="8" cy="8" r="6" /></svg>
export const RadialDialog = () => <GlassDialog><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Files</GlassDialogTitle><div className="grid h-60 place-items-center"><GlassRadialMenu label="More" items={[{ label: 'One', icon: <Dot />, onSelect: () => {} }, { label: 'Two', icon: <Dot />, onSelect: () => {} }, { label: 'Three', icon: <Dot />, onSelect: () => {} }]} /></div></GlassDialogContent></GlassDialog>
