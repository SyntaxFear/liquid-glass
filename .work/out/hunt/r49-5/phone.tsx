import { lazy, Suspense, useState } from 'react'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassNavbar, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassTabBar } from '@/components/liquid-glass/glass-tab-bar'
const mods = (import.meta as any).glob(['../../src/docs/demos/glass-{app-switcher,virtual-list,bento-grid,font-picker,treemap,cascader,masked-input,language-switcher,theme-switcher,comment-thread,dynamic-island,icon-picker,radial-menu,world-clock,equalizer}-*.tsx']) as Record<string, () => Promise<any>>
const made: Record<string, any> = {}
const get = (id: string) => (made[id] ??= lazy(mods[`../../src/docs/demos/glass-${id}.tsx`] as any))
const w = globalThis as any; w.told = []; w.clicks = []
document.addEventListener('click', (e) => { const t = (e.target as any).closest?.('button,a,[role]'); w.clicks.push((t ? t.getAttribute('aria-label') || t.textContent : 'none').slice(0, 30)) }, true)
const D = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="8" /></svg>
/** The page of a phone app: a header that stays, a tab bar at the foot, content that scrolls; the demo in it or in a layer. */
export const App = () => {
  const [{ id, how }, set] = useState({ id: '', how: '' }); const [open, setOpen] = useState(false); const [tab, setTab] = useState('a')
  w.show = (id: string, how = '') => { set({ id, how }); setOpen(!!how) }; w.hide = () => setOpen(false)
  const told = (o: boolean, d: any) => { w.told.push(o + ':' + (d?.reason ?? '')); setOpen(o) }
  const C = id ? get(id) : () => null
  const inside = <div data-inside=""><Suspense fallback="…"><C key={id + how} /></Suspense></div>
  return <div className="min-h-dvh">
    <header className="fixed inset-x-2 top-2 z-30"><GlassNavbar><GlassNavbarBrand href="#">App</GlassNavbarBrand></GlassNavbar></header>
    <main className="flex flex-col gap-4 px-4 pt-24 pb-32 text-neutral-900 dark:text-white">
      {Array.from({ length: 5 }, (_, i) => <p key={i} data-fill="">Paragraph {i}. Words that stand in an ordinary page so that it scrolls under the finger, some lines of them.</p>)}
      {!how && inside}
      {Array.from({ length: 12 }, (_, i) => <p key={i}>After {i}. Words that stand in an ordinary page so that it scrolls under the finger, some lines of them.</p>)}
    </main>
    <div className="fixed inset-x-0 bottom-3 z-30 flex justify-center"><GlassTabBar aria-label="Main" value={tab} onValueChange={(v) => setTab(v as string)} items={[{ value: 'a', label: 'Home', icon: <D /> }, { value: 'b', label: 'Find', icon: <D /> }, { value: 'c', label: 'You', icon: <D /> }] as any} /></div>
    {how === 'Sheet' && <GlassSheet open={open} onOpenChange={told}><GlassSheetContent><GlassSheetTitle>Title</GlassSheetTitle><GlassSheetBody>{inside}</GlassSheetBody></GlassSheetContent></GlassSheet>}
    {how === 'Dialog' && <GlassDialog open={open} onOpenChange={told}><GlassDialogContent><GlassDialogTitle>Title</GlassDialogTitle>{inside}</GlassDialogContent></GlassDialog>}
    {how === 'Popover' && <GlassPopover open={open} onOpenChange={told}><GlassPopoverTrigger className="fixed top-24 left-4">Open</GlassPopoverTrigger><GlassPopoverContent>{inside}</GlassPopoverContent></GlassPopover>}
  </div>
}
/** The demo alone, for a picture in real glass. */
export const Bare = () => { const [id, set] = useState(''); w.show = (id: string) => set(id); const C = id ? get(id) : () => null; return <main className="flex flex-col items-center gap-3 px-4 py-6 text-neutral-900 dark:text-white"><div data-inside="" className="w-full"><Suspense fallback="…"><C key={id} /></Suspense></div><p>Words that stand under it.</p></main> }
