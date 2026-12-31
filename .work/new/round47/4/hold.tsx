'use client'
// A deletion in a sheet, a dialog and a popover that fails the first time: held again with a finger, what is around it stays.
import { useRef } from 'react'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
const w = globalThis as any; w.L = []
const Del = ({ variant }: { variant?: 'glass' | 'soft' }) => {
  const n = useRef(0)
  return <GlassHoldButton variant={variant ?? 'soft'} duration={500} errorLabel="Did not work" pendingLabel="Deleting" successLabel="Deleted" onConfirm={async () => { w.L.push('confirm'); await new Promise((r) => setTimeout(r, 300)); if (!n.current++) throw new Error('offline') }}>Hold to delete</GlassHoldButton>
}
export const Sheet = () => <GlassSheet><GlassSheetTrigger>Open</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Delete it?</GlassSheetTitle><Del /></GlassSheetContent></GlassSheet>
export const Dialog = () => <GlassDialog><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Delete it?</GlassDialogTitle><Del variant="glass" /></GlassDialogContent></GlassDialog>
export const Popover = () => <GlassPopover><GlassPopoverTrigger>Open</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>Delete it?</GlassPopoverTitle><Del /></GlassPopoverContent></GlassPopover>
