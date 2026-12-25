import { Inside, Page, long } from './parts'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetFooter, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'
import { GlassLightbox, GlassLightboxImage } from '@/components/liquid-glass/glass-lightbox'
import { GlassFloatingWindow } from '@/components/liquid-glass/glass-floating-window'
import { GlassTour } from '@/components/liquid-glass/glass-tour'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassTopLoadingBar, createLoadingBar } from '@/components/liquid-glass/glass-top-loading-bar'
import { useState } from 'react'
const bar = createLoadingBar()
const pic = (c: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1500" height="1000"><rect width="1500" height="1000" fill="${c}"/><circle cx="700" cy="500" r="300" fill="#fff8"/></svg>`)}`
export default function Scene() {
  const q = new URLSearchParams(location.search); const has = (s: string) => location.hash.includes(s) || q.get('x')?.includes(s)
  const [touring, setTouring] = useState(false); const [win, setWin] = useState(false)
  return (
    <Page tall={!location.hash.includes('short')}>
      <GlassDialog><GlassDialogTrigger>Dialog</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Edit the trip</GlassDialogTitle><GlassDialogDescription>Everything about it.</GlassDialogDescription><Inside where="dialog" /><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose variant="solid">Save</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
      <GlassSheet><GlassSheetTrigger>Sheet</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Sheet title</GlassSheetTitle><Inside where="sheet" /><GlassSheetFooter><GlassSheetClose>Cancel</GlassSheetClose></GlassSheetFooter></GlassSheetContent></GlassSheet>
      <GlassSheet side="right"><GlassSheetTrigger>Side</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Side title</GlassSheetTitle><GlassSheetBody><Inside where="side" />{Array.from({length:12},(_, i)=><p key={i} className="my-3">{long}</p>)}</GlassSheetBody><GlassSheetFooter><GlassSheetClose>Cancel</GlassSheetClose></GlassSheetFooter></GlassSheetContent></GlassSheet>
      <GlassPopover><GlassPopoverTrigger>Popover</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>Popover title</GlassPopoverTitle><Inside where="popover" /></GlassPopoverContent></GlassPopover>
      <GlassPopconfirm title="Leave this trip?" confirmLabel="Leave" cancelLabel="Stay" onConfirm={() => {}}>Leave</GlassPopconfirm>
      <GlassDialog alert><GlassDialogTrigger>Alert</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Empty the trash?</GlassDialogTitle><GlassDialogDescription>It cannot be undone.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose variant="destructive">Empty</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
      <GlassDialog><GlassDialogTrigger>LongDialog</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Long one</GlassDialogTitle><GlassDialogDescription>{long.repeat(18)}</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
      <GlassButton onClick={() => setTouring(true)}>Tour</GlassButton>
      <GlassButton onClick={() => setWin(true)}>Window</GlassButton>
      <GlassButton onClick={() => toast('Page says', { description: 'Hello' })}>Toast</GlassButton>
      <GlassButton onClick={() => void bar.track(new Promise((d) => setTimeout(d, 4000)))}>Load</GlassButton>
      <GlassTour open={touring} onOpenChange={setTouring} steps={[{ target: '[data-flow]', title: 'Here', content: 'The colours.' }, { target: '#deep', title: 'Below', content: 'Far down.' }, { title: 'End', content: long.repeat(16) }]} />
      <GlassLightbox actions={() => <button onClick={() => toast('From lightbox')} aria-label="say">say</button>}><div className="grid w-60 grid-cols-2 gap-2"><GlassLightboxImage src={pic('#c33')} alt="red one" caption="Red" /><GlassLightboxImage src={pic('#36c')} alt="blue one" caption={long.repeat(6)} /></div></GlassLightbox>
      <div id="deep" className="mt-[900px] h-16 w-60 rounded-xl bg-sky-500" />
      <GlassFloatingWindow open={win} onOpenChange={setWin} title="Notes" corner="bottom-end" width={280}><Inside where="window" /></GlassFloatingWindow>
      <GlassTopLoadingBar controller={bar} />
      <GlassToaster />
    </Page>
  )
}
