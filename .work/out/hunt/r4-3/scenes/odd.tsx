import { useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import * as D from '@/components/liquid-glass/glass-dialog'
import * as S from '@/components/liquid-glass/glass-sheet'
import * as P from '@/components/liquid-glass/glass-popover'
import * as T from '@/components/liquid-glass/glass-tooltip'
import { GlassAlert, GlassAlertAction } from '@/components/liquid-glass/glass-alert'
import { GlassBanner, GlassBannerAction } from '@/components/liquid-glass/glass-banner'
import { GlassActionBar } from '@/components/liquid-glass/glass-action-bar'
import { GlassToolbarButton } from '@/components/liquid-glass/glass-toolbar'
import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'
import { GlassFloatingWindow } from '@/components/liquid-glass/glass-floating-window'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const w = window as any
export default function Scene() {
  const [ban, setBan] = useState(false), [al, setAl] = useState(false), [n, setN] = useState(0), [win, setWin] = useState(false), [d, setD] = useState(false)
  Object.assign(w, { setBan, setAl, setN, setWin, setD })
  return <div className="flex flex-col gap-4 p-4">
    <header className="sticky top-0 z-10 h-10 bg-sky-700 px-3 text-white">Header</header>
    <GlassBanner open={ban} onOpenChange={setBan} action={<GlassBannerAction>Read</GlassBannerAction>} dismissible>We move the servers on Sunday</GlassBanner>
    <p data-after="ban">After the banner</p>
    <div className="grid grid-cols-2 gap-4"><div className="flex flex-col gap-3"><GlassAlert open={al} onOpenChange={setAl} tone="red" title="Not paid" dismissible actions={<GlassAlertAction>Again</GlassAlertAction>}>The card was refused by the bank.</GlassAlert><p data-after="al">After the alert in a grid cell</p></div>
      <div className="flex items-start gap-2"><GlassAlert tone="green" title="Saved" /><GlassSoftButton>Beside</GlassSoftButton></div></div>
    <GlassAlert tone="orange">Only words, no title</GlassAlert>
    <div className="flex flex-wrap items-center gap-2">
      <T.GlassTooltip><T.GlassTooltipTrigger asChild><GlassButton>Tip</GlassButton></T.GlassTooltipTrigger><T.GlassTooltipContent>A tooltip of a good many words, which goes on for a while and then some more</T.GlassTooltipContent></T.GlassTooltip>
      <P.GlassPopover><P.GlassPopoverTrigger className="w-full">Wide popover</P.GlassPopoverTrigger><P.GlassPopoverContent>Only text</P.GlassPopoverContent></P.GlassPopover>
      <P.GlassPopover><P.GlassPopoverTrigger>Empty popover</P.GlassPopoverTrigger><P.GlassPopoverContent /></P.GlassPopover>
      <GlassPopconfirm title="Remove?" className="w-40">Remove</GlassPopconfirm>
      <GlassButton onClick={() => setD(true)}>Dialog</GlassButton></div>
    <div className="w-72"><GlassActionBar open={n > 0} count={n} onClear={() => setN(0)}><GlassToolbarButton label="Archive" onSelect={() => {}} /><GlassToolbarButton label="Move" onSelect={() => {}} /><GlassToolbarButton label="Delete" onSelect={() => {}} /></GlassActionBar></div>
    <p data-after="n">After the bar</p>
    <GlassFloatingWindow open={win} onOpenChange={setWin} title="Notes" />
    <D.GlassDialog open={d} onOpenChange={setD}><D.GlassDialogContent className="w-80"><D.GlassDialogTitle>Edit the trip</D.GlassDialogTitle><GlassAlert open={al} tone="red" title="Not saved">No network.</GlassAlert><GlassBanner open={ban}>In the dialog</GlassBanner><GlassSoftButton onClick={() => toast('Said from the dialog', { action: { label: 'Undo' } } as never)}>Say</GlassSoftButton><GlassActionBar open={n > 0} count={n}><GlassToolbarButton label="Archive" onSelect={() => {}} /></GlassActionBar><D.GlassDialogFooter><D.GlassDialogClose>Close</D.GlassDialogClose></D.GlassDialogFooter></D.GlassDialogContent></D.GlassDialog>
    <GlassToaster /></div>
}
