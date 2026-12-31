'use client'
import { Suspense, useState, lazy } from 'react'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassSheet, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassPageHeader } from '@/components/liquid-glass/glass-page-header'
import { GlassTabBar } from '@/components/liquid-glass/glass-tab-bar'
const mods = (import.meta as any).glob('../../src/docs/demos/*.tsx') as Record<string, () => Promise<any>>
const made: Record<string, any> = {}
const get = (id: string) => (made[id] ??= lazy(mods[`../../src/docs/demos/${id}.tsx`] as any))
const w = globalThis as any; w.shut = []; w.L = []
export const All = () => {
  const [{ id, how }, set] = useState({ id: '', how: 'Sheet' }); const [open, setOpen] = useState(false)
  w.show = (id: string, how: string) => { set({ id, how }); setOpen(true) }; w.hide = () => setOpen(false)
  const told = (o: boolean, d: any) => { w.shut.push(o + ':' + (d?.reason ?? '')); setOpen(o) }
  const D = id ? get(id) : () => null
  const inside = <div data-inside=""><Suspense fallback="…"><D key={id + how} /></Suspense></div>
  const [tab, setTab] = useState('home')
  if (how === 'App') return <div className="min-h-dvh"><main className="px-4 pb-28"><GlassPageHeader title="Trip" description="An app on a phone." /><p>Some words above it, as a page has them.</p>{inside}<div className="mt-4 grid gap-3">{Array.from({ length: 12 }, (_, i) => <div key={i} className="h-24 rounded-2xl bg-black/5 p-4">Row {i + 1}</div>)}</div></main>
    <div className="fixed inset-x-0 bottom-0 flex justify-center p-4"><GlassTabBar aria-label="Sections" value={tab} onValueChange={setTab} items={[{value:'home',label:'Home',icon:<b>H</b>},{value:'find',label:'Find',icon:<b>F</b>},{value:'me',label:'Me',icon:<b>M</b>}]} /></div></div>
  return <main className="p-4"><p>Page</p><div className="h-[1200px]" />
    {how === 'Sheet' && <GlassSheet open={open} onOpenChange={told}><GlassSheetContent><GlassSheetTitle>Title</GlassSheetTitle>{inside}</GlassSheetContent></GlassSheet>}
    {how === 'Dialog' && <GlassDialog open={open} onOpenChange={told}><GlassDialogContent><GlassDialogTitle>Title</GlassDialogTitle>{inside}</GlassDialogContent></GlassDialog>}
    {how === 'Popover' && <div className="fixed top-4 left-4"><GlassPopover open={open} onOpenChange={told}><GlassPopoverTrigger>Open</GlassPopoverTrigger><GlassPopoverContent className="max-h-[80dvh] overflow-auto">{inside}</GlassPopoverContent></GlassPopover></div>}
  </main>
}
