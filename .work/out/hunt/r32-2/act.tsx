import { useState } from 'react'
import { flushSync } from 'react-dom'
import { K, room } from './kit'
import { GlassCarousel, GlassCarouselControls, GlassCarouselItem, GlassCarouselSlides } from '@/components/liquid-glass/glass-carousel'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
const w = (typeof window === 'undefined' ? {} : window) as any
export const Act = () => {
  const [s, set] = useState<any>({}); w.put = (n: any) => flushSync(() => set(n)); w.K = K; w.room = room
  const { k, at = 'page', p = {}, bg } = s
  if (!k) return <p>none</p>
  const it = <div data-it="">{K[k](p)}</div>
  const b = 'min-h-screen p-4'
  if (at.startsWith('sheet-')) return <main className={b} style={{ background: bg }}><GlassSheet key={at}><GlassSheetTrigger>Go</GlassSheetTrigger><GlassSheetContent side={at.slice(6)}><GlassSheetTitle>Title</GlassSheetTitle><GlassSheetBody>{it}</GlassSheetBody></GlassSheetContent></GlassSheet></main>
  if (at === 'dialog') return <main className={b} style={{ background: bg }}><GlassDialog><GlassDialogTrigger>Go</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Title</GlassDialogTitle>{it}</GlassDialogContent></GlassDialog></main>
  if (at === 'popover') return <main className={b} style={{ background: bg }}><GlassPopover><GlassPopoverTrigger>Go</GlassPopoverTrigger><GlassPopoverContent className="w-88"><GlassPopoverTitle>Title</GlassPopoverTitle>{it}</GlassPopoverContent></GlassPopover></main>
  if (at === 'carousel') return <main className={b}><GlassCarousel aria-label="C" slideSize="340px"><GlassCarouselSlides>{[0, 1, 2].map((i) => <GlassCarouselItem key={i}>{i === 0 ? it : <div className="h-60 bg-neutral-300">{i}</div>}</GlassCarouselItem>)}</GlassCarouselSlides><GlassCarouselControls /></GlassCarousel></main>
  return <main className={b} style={{ background: bg }}>{it}</main>
}
