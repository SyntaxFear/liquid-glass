import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'
import { GlassSheet, GlassSheetClose, GlassSheetContent, GlassSheetDescription, GlassSheetFooter, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
const long = Array(120).fill('A station warns once when the wind goes over its number.').join(' ')
export const Pop = () => <GlassPopover><GlassPopoverTrigger>Open</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>Rules</GlassPopoverTitle><p>{long}</p></GlassPopoverContent></GlassPopover>
export const Confirm = () => <GlassPopconfirm title="Rules" description={long} onConfirm={() => {}}>Open</GlassPopconfirm>
export const Dialog = () => <GlassDialog><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Rules</GlassDialogTitle><GlassDialogDescription>{long}</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>No</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
export const Sheet = () => <GlassSheet><GlassSheetTrigger>Open</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Rules</GlassSheetTitle><GlassSheetDescription>{long}</GlassSheetDescription><GlassSheetFooter><GlassSheetClose>No</GlassSheetClose></GlassSheetFooter></GlassSheetContent></GlassSheet>
