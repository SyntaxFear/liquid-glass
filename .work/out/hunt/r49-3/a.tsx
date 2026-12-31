'use client'
import { Suspense, lazy, useState } from 'react'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassNavbar, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassTabBar } from '@/components/liquid-glass/glass-tab-bar'
import { Glyph } from '@/components/liquid-glass/glass-parts'
import * as own from './own'
const mods = (import.meta as any).glob('../../src/docs/demos/*.tsx') as Record<string, () => Promise<any>>
const made: Record<string, any> = {}
const get = (id: string) => (made[id] ??= (own as any)[id] ?? lazy(mods[`../../src/docs/demos/${id}.tsx`] as any))
const w = globalThis as any; w.shut = []; w.heard = []
export const All = () => {
  const [{ id, how }, set] = useState({ id: '', how: 'Page' }); const [open, setOpen] = useState(false); const [tab, setTab] = useState('a')
  w.show = (id: string, how: string) => { set({ id, how }); setOpen(true) }; w.hide = () => setOpen(false); w.reopen = () => setOpen(true)
  const told = (o: boolean, d: any) => { w.shut.push(o + ':' + (d?.reason ?? '')); setOpen(o) }
  const D = id ? get(id) : () => null
  const inside = <div data-inside="" className={how === 'Page' ? '' : 'min-w-0'}><Suspense fallback="…"><D key={id + how} /></Suspense></div>
  return <div className="min-h-dvh"><GlassNavbar><GlassNavbarBrand href="#">Shop</GlassNavbarBrand></GlassNavbar>
    <main className="px-4 pt-4 pb-32"><p data-top="">First words of the page</p>{Array.from({ length: 6 }, (_, i) => <p key={i} className="my-4">Line {i} of what stands before it, long enough to be two lines on a phone of this width.</p>)}
    {how === 'Page' && inside}
    {Array.from({ length: 14 }, (_, i) => <p key={i} className="my-4">Line {i} of what comes after it, long enough to be two lines on a phone of this width.</p>)}</main>
    <div className="fixed inset-x-4 bottom-4 z-40 flex justify-center"><GlassTabBar aria-label="Main" value={tab} onValueChange={(v: any) => { w.heard.push('tab ' + v); setTab(v) }} items={[{ value: 'a', label: 'Home', icon: <Glyph name="search" /> }, { value: 'b', label: 'Saved', icon: <Glyph name="check" /> }, { value: 'c', label: 'Me', icon: <Glyph name="pencil" /> }] as any} /></div>
    {how === 'Sheet' && <GlassSheet open={open} onOpenChange={told}><GlassSheetContent><GlassSheetTitle>Title</GlassSheetTitle>{inside}</GlassSheetContent></GlassSheet>}
    {how === 'Body' && <GlassSheet open={open} onOpenChange={told}><GlassSheetContent><GlassSheetTitle>Title</GlassSheetTitle><GlassSheetBody>{inside}</GlassSheetBody></GlassSheetContent></GlassSheet>}
    {how === 'Dialog' && <GlassDialog open={open} onOpenChange={told}><GlassDialogContent><GlassDialogTitle>Title</GlassDialogTitle>{inside}</GlassDialogContent></GlassDialog>}
    {how === 'Popover' && <div className="fixed top-24 left-4"><GlassPopover open={open} onOpenChange={told}><GlassPopoverTrigger>Open</GlassPopoverTrigger><GlassPopoverContent className="max-h-[70dvh] w-[22rem] max-w-[calc(100vw-2rem)] overflow-auto">{inside}</GlassPopoverContent></GlassPopover></div>}
  </div>
}
