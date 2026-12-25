// @ts-nocheck
import * as React from 'react'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassPopover, GlassPopoverTrigger, GlassPopoverContent } from '@/components/liquid-glass/glass-popover'
import { GlassCarousel, GlassCarouselSlides, GlassCarouselItem, GlassCarouselControls } from '@/components/liquid-glass/glass-carousel'
const C = () => { const [i, set] = React.useState(0); return <div data-at={i}><GlassCarousel aria-label="Photos" className="w-full" onPageChange={(n) => set(n)}><GlassCarouselSlides>{['A', 'B', 'C', 'D'].map((x) => <GlassCarouselItem key={x}><div className="grid h-40 place-items-center rounded-2xl bg-blue-200 text-black">Photo {x}</div></GlassCarouselItem>)}</GlassCarouselSlides><GlassCarouselControls /></GlassCarousel></div> }
const W = {
  page: () => <div className="p-8"><C /></div>,
  dialog: () => <GlassDialog><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Room</GlassDialogTitle><C /></GlassDialogContent></GlassDialog>,
  sheet: () => <GlassSheet><GlassSheetTrigger>Open</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Room</GlassSheetTitle><C /></GlassSheetContent></GlassSheet>,
  popover: () => <GlassPopover><GlassPopoverTrigger>Open</GlassPopoverTrigger><GlassPopoverContent className="w-80"><C /></GlassPopoverContent></GlassPopover>,
}
export const Car = () => { const X = W[new URLSearchParams(location.search).get('at')]; return <X /> }
