'use client'
import { Suspense, lazy, useState } from 'react'
import { GlassTabBar } from '@/components/liquid-glass/glass-tab-bar'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
const mods = (import.meta as any).glob('../../src/docs/demos/*.tsx') as Record<string, () => Promise<any>>
const made: Record<string, any> = {}
const get = (id: string) => (made[id] ??= lazy(mods[`../../src/docs/demos/${id}.tsx`] as any))
const w = globalThis as any; w.ids = Object.keys(mods).map((k) => k.split('/').pop()!.slice(0, -4)); w.shut = []; w.saved = 0
const tabs = ['Home', 'Search', 'Saved', 'Me'].map((l) => ({ value: l, label: l, icon: <b>{l[0]}</b> }))
export const App = () => { const [{ id, how }, set] = useState({ id: '', how: 'Page' }); const [open, setOpen] = useState(false); w.show = (id: string, how = 'Page') => { set({ id, how }); setOpen(true) }; w.hide = () => setOpen(false); const D = id ? get(id) : () => null
  const told = (o: boolean, d: any) => { w.shut.push(o + ':' + (d?.reason ?? '')); setOpen(o) }
  const inside = <div data-inside=""><Suspense fallback="…"><D key={id + how} /></Suspense><GlassButton data-save="" onClick={() => w.saved++}>Save it</GlassButton></div>
  return <><header className="sticky top-0 z-30 h-14 bg-white/90 p-4 dark:bg-black/80">App</header><main className="overflow-x-clip px-4 pb-28"><div className="h-[300px]">Above</div>{how === 'Page' && inside}<div className="h-[600px]">Below</div></main>
    <GlassSheet open={open && how === 'Sheet'} onOpenChange={told}><GlassSheetContent><GlassSheetTitle>T</GlassSheetTitle><GlassSheetBody>{how === 'Sheet' && inside}</GlassSheetBody></GlassSheetContent></GlassSheet>
    <GlassDialog open={open && how === 'Dialog'} onOpenChange={told}><GlassDialogContent><GlassDialogTitle>T</GlassDialogTitle><div className="-mx-2 min-h-0 overflow-auto px-2">{how === 'Dialog' && inside}</div></GlassDialogContent></GlassDialog>
    <div className="fixed inset-x-0 bottom-4 z-30 flex justify-center [@media(max-height:500px)]:hidden"><GlassTabBar items={tabs as any} aria-label="App" /></div></> }
