import { Page, long } from './parts'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetClose, GlassSheetContent, GlassSheetDescription, GlassSheetFooter, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassPopover, GlassPopoverContent, GlassPopoverDescription, GlassPopoverTitle, GlassPopoverTrigger, GlassPopoverClose } from '@/components/liquid-glass/glass-popover'
import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'
import { GlassFloatingWindow } from '@/components/liquid-glass/glass-floating-window'
import { GlassTour } from '@/components/liquid-glass/glass-tour'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassBanner, GlassBannerAction } from '@/components/liquid-glass/glass-banner'
import { GlassTooltip, GlassTooltipContent, GlassTooltipTrigger } from '@/components/liquid-glass/glass-tooltip'
import { GlassHoverCard, GlassHoverCardContent, GlassHoverCardTrigger } from '@/components/liquid-glass/glass-hover-card'
import { useState } from 'react'
const q = new URLSearchParams(location.search)
const words = location.hash.includes('words') || document.documentElement.dataset.words === '1'
const file = words ? '“Spring launch”' : '“Quarterly_report_2024_final_version_for_the_board_v12_signed.pdf”'
const T = `Delete ${file}?`
const D = words ? long.repeat(5) : `It is in /Users/ana/Documents/Projects/2024/Quarterly/Reports/Final/Signed/Board and cannot be brought back.`
export default function Scene() {
  const [touring, setTouring] = useState(false); const [win, setWin] = useState(false)
  return (
    <><GlassBanner dismissible action={<GlassBannerAction>Read more about it</GlassBannerAction>}>{T} {words ? long : ''}</GlassBanner>
    <Page tall={false}>
      <GlassDialog><GlassDialogTrigger>Dialog</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>{T}</GlassDialogTitle><GlassDialogDescription>{D}</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose variant="solid">Delete</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
      <GlassDialog alert><GlassDialogTrigger>Alert</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>{T}</GlassDialogTitle><GlassDialogDescription>{D}</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose variant="destructive">Delete</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
      <GlassSheet><GlassSheetTrigger>Sheet</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>{T}</GlassSheetTitle><GlassSheetDescription>{D}</GlassSheetDescription><GlassSheetFooter><GlassSheetClose>Cancel</GlassSheetClose></GlassSheetFooter></GlassSheetContent></GlassSheet>
      <GlassPopover><GlassPopoverTrigger>Popover</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>{T}</GlassPopoverTitle><GlassPopoverDescription>{D}</GlassPopoverDescription><GlassPopoverClose>Done</GlassPopoverClose></GlassPopoverContent></GlassPopover>
      <GlassPopconfirm title={T} description={D} confirmLabel="Delete" cancelLabel="Keep" tone="red">Leave</GlassPopconfirm>
      <GlassPopconfirm asChild title={T} description={D} confirmLabel="Delete" cancelLabel="Keep" tone="red"><GlassButton>Row</GlassButton></GlassPopconfirm>
      <GlassTooltip type="description"><GlassTooltipTrigger>Tip</GlassTooltipTrigger><GlassTooltipContent>{T}</GlassTooltipContent></GlassTooltip>
      <GlassHoverCard><GlassHoverCardTrigger href="#x">Ana</GlassHoverCardTrigger><GlassHoverCardContent><p>{T}</p><p>{D}</p></GlassHoverCardContent></GlassHoverCard>
      <GlassButton onClick={() => setTouring(true)}>Tour</GlassButton>
      <GlassButton onClick={() => setWin(true)}>Window</GlassButton>
      <GlassButton onClick={() => toast.error(T, { description: D, action: { label: 'Try again' } })}>Toast</GlassButton>
      <GlassTour open={touring} onOpenChange={setTouring} steps={[{ target: '[data-flow]', title: T, content: D }, { title: 'End', content: D }]} />
      <GlassFloatingWindow open={win} onOpenChange={setWin} title={T} corner="bottom-end"><p>{D}</p></GlassFloatingWindow>
      <GlassToaster />
    </Page></>
  )
}
