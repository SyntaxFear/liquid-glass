'use client'
// Every demo of the docs in a sheet, a dialog or a popover: is a press on any of its controls ever taken for one outside?
import { Suspense, useState } from 'react'
import { lazy } from 'react'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassSheet, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
const mods = (import.meta as any).glob('../../src/docs/demos/*.tsx') as Record<string, () => Promise<any>>
const made: Record<string, any> = {}
const get = (id: string) => (made[id] ??= lazy(mods[`../../src/docs/demos/${id}.tsx`] as any))
const w = globalThis as any; w.ids = Object.keys(mods).map((k) => k.split('/').pop()!.slice(0, -4)); w.shut = []
export const All = () => {
  const [{ id, how }, set] = useState({ id: '', how: 'Sheet' }); const [open, setOpen] = useState(false)
  w.show = (id: string, how: string) => { set({ id, how }); setOpen(true) }; w.hide = () => setOpen(false)
  const told = (o: boolean, d: any) => { w.shut.push(o + ':' + (d?.reason ?? '')); setOpen(o) }
  const D = id ? get(id) : () => null
  const inside = <div data-inside=""><Suspense fallback="…"><D key={id + how} /></Suspense></div>
  return <main className="p-4"><p>Page</p>
    {how === 'Sheet' && <GlassSheet open={open} onOpenChange={told}><GlassSheetContent><GlassSheetTitle>T</GlassSheetTitle>{inside}</GlassSheetContent></GlassSheet>}
    {how === 'Dialog' && <GlassDialog open={open} onOpenChange={told}><GlassDialogContent><GlassDialogTitle>T</GlassDialogTitle>{inside}</GlassDialogContent></GlassDialog>}
    {how === 'Popover' && <GlassPopover open={open} onOpenChange={told}><GlassPopoverTrigger>Open</GlassPopoverTrigger><GlassPopoverContent className="max-h-[80dvh] overflow-auto">{inside}</GlassPopoverContent></GlassPopover>}
  </main>
}
