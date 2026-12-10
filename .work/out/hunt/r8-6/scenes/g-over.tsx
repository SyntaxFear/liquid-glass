import { useState } from 'react'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { Board } from './board'
export default function S() { const [w, set] = useState(''); (window as any).which = set
  const p = (k: string) => ({ open: w === k, onOpenChange: (o: boolean) => set(o ? k : '') })
  return <div className="p-10 text-neutral-900 dark:text-white"><p className="max-w-xl">The night train leaves Tbilisi at nine and is by the sea before breakfast. Take the lower berth: the window is yours in the morning.</p>
  <GlassDialog {...p('dialog')}><GlassDialogContent className="w-[420px]"><GlassDialogTitle>Dialog</GlassDialogTitle><Board few /></GlassDialogContent></GlassDialog>
  <GlassSheet {...p('sheet')}><GlassSheetContent side="right"><GlassSheetTitle>Sheet</GlassSheetTitle><Board few /></GlassSheetContent></GlassSheet>
  <GlassPopover {...p('popover')}><GlassPopoverTrigger>Pop</GlassPopoverTrigger><GlassPopoverContent className="w-[360px] p-4"><Board few /></GlassPopoverContent></GlassPopover>
  <GlassCard className="mt-6 w-72 p-5"><GlassPopover {...p('popcard')}><GlassPopoverTrigger>Pop in card</GlassPopoverTrigger><GlassPopoverContent className="w-[360px] p-4"><Board few /></GlassPopoverContent></GlassPopover>
  <GlassDialog {...p('dialogcard')}><GlassDialogContent className="w-[420px]"><GlassDialogTitle>Dialog in card</GlassDialogTitle><GlassCard className="p-4"><Board few /></GlassCard></GlassDialogContent></GlassDialog></GlassCard>
  </div> }
