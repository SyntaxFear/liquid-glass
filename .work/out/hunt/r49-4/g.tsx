'use client'
import { Suspense, lazy, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassTabBar } from '@/components/liquid-glass/glass-tab-bar'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import * as mine from './scn'
const mods = (import.meta as any).glob('../../src/docs/demos/glass-{duration-picker,code-editor,scroll-progress,sign-in-buttons,org-chart,month-picker,product-card,drawing-canvas,seat-picker,masonry-grid,like-button,booking-slots,gradient-picker,address-input,magnifier}*.tsx') as Record<string, () => Promise<any>>
const made: Record<string, any> = {}
const get = (id: string) => (made[id] ??= id in mine ? (mine as any)[id] : lazy(mods[`../../src/docs/demos/${id}.tsx`] as any))
const w = globalThis as any
w.L ??= []; w.shut = []
const tabs = ['Home', 'Shop', 'You'].map((x) => ({ value: x, label: x, icon: <svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="6" fill="currentColor" /></svg> }))
const Lines = ({ n }: { n: number }) => <>{Array.from({ length: n }, (_, i) => <p key={i} className="py-3 text-sm">Line {i} of what the app says about it, long enough to go round once or so.</p>)}</>
export const All = () => {
  const [{ id, how }, set] = useState({ id: '', how: '' }); const [open, setOpen] = useState(false)
  w.show = (id: string, how: string) => { set({ id, how }); setOpen(true) }; w.hide = () => setOpen(false); w.again = () => setOpen(true)
  const told = (o: boolean, d: any) => { w.shut.push(o + ':' + (d?.reason ?? '')); setOpen(o) }
  const D = id ? get(id) : () => null
  const inside = <div data-inside=""><Suspense fallback="…"><D key={id + how} /></Suspense></div>
  return <><header className="bg-stage sticky top-0 z-30 flex h-14 items-center px-4 font-semibold">The app</header>
    <main className="px-4 pb-28">
    {how === 'Popover' && <GlassPopover open={open} onOpenChange={told}><GlassPopoverTrigger>Open</GlassPopoverTrigger><GlassPopoverContent className="max-h-[80dvh] overflow-auto">{inside}</GlassPopoverContent></GlassPopover>}
    <Lines n={6} />
    {how === 'Page' && inside}
    <GlassButton onClick={() => w.L.push('page button')}>Under it</GlassButton><Lines n={16} /></main>
    <div className="fixed inset-x-0 bottom-4 z-40 flex justify-center"><GlassTabBar items={tabs} aria-label="App" /></div>
    {how === 'Sheet' && <GlassSheet open={open} onOpenChange={told}><GlassSheetContent><GlassSheetTitle>T</GlassSheetTitle><GlassSheetBody>{inside}</GlassSheetBody></GlassSheetContent></GlassSheet>}
    {how === 'Bare' && <GlassSheet open={open} onOpenChange={told}><GlassSheetContent><GlassSheetTitle>T</GlassSheetTitle>{inside}</GlassSheetContent></GlassSheet>}
    {how === 'Dialog' && <GlassDialog open={open} onOpenChange={told}><GlassDialogContent><GlassDialogTitle>T</GlassDialogTitle><div className="-mx-2 min-h-0 overflow-y-auto px-2">{inside}</div></GlassDialogContent></GlassDialog>}
  </>
}
