import { useEffect, useState } from 'react'
import { createToaster, GlassToaster } from '@/components/liquid-glass/glass-toast'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassTabBar } from '@/components/liquid-glass/glass-tab-bar'
import { GlassMenu, GlassMenuTrigger, GlassMenuContent, GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassSheet, GlassSheetTrigger, GlassSheetContent, GlassSheetTitle, GlassSheetFooter, GlassSheetClose } from '@/components/liquid-glass/glass-sheet'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassRating } from '@/components/liquid-glass/glass-rating'
import { GlassChip } from '@/components/liquid-glass/glass-chip'
import { GlassCodeBlock } from '@/components/liquid-glass/glass-code-block'
import { GlassNavbar, GlassNavbarBrand, GlassNavbarActions, GlassNavbarAction } from '@/components/liquid-glass/glass-navbar'
const at = new URLSearchParams(location.search).get('at')!
const toast = createToaster({ duration: Infinity })
const say: any = {
  both: () => toast('Message archived', { cancel: { label: 'Later' }, action: { label: 'Undo' } }),
  bothtype: () => toast.warning('Your session ends soon', { description: 'Sign in again to keep your work.', cancel: { label: 'Not now' }, action: { label: 'Sign in' } }),
  one: () => toast.success('Saved', { action: { label: 'View changes' } }),
  upd: () => toast.info('Update ready', { description: 'Version 2.4 is here.', action: { label: 'Restart now' } }),
}
export function Say() { useEffect(() => { const t = setTimeout(say[at], 300); return () => clearTimeout(t) }, []); return <div className="h-96"><GlassToaster toaster={toast} gather={false} /></div> }
const Dot = () => <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="8" cy="8" r="6" /></svg>
const items = ['Home', 'Search', 'Library'].map((x) => ({ value: x, label: x, icon: <Dot /> }))
export function Bar() {
  return <div className="p-4"><div className="grid grid-cols-3 gap-2">{Array.from({ length: 30 }, (_, i) => <div key={i} className="h-24 rounded-xl" style={{ background: ['#f97316', '#22c55e', '#3b82f6', '#e11d48'][i % 4] }} />)}</div>
    {at !== 'static' && <div className="fixed inset-x-4 bottom-4 flex justify-center"><GlassTabBar items={items} aria-label="Main" /></div>}
    {at === 'menu' && <div className="fixed right-6 bottom-28"><GlassMenu><GlassMenuTrigger>More</GlassMenuTrigger><GlassMenuContent side="bottom">{['One', 'Two', 'Three', 'Four'].map((x) => <GlassMenuItem key={x}>{x}</GlassMenuItem>)}</GlassMenuContent></GlassMenu></div>}
    {at === 'sheet' && <div className="fixed top-4 left-4"><GlassSheet><GlassSheetTrigger>More</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Filter</GlassSheetTitle><p>Words</p><GlassSheetFooter><GlassSheetClose>Done</GlassSheetClose></GlassSheetFooter></GlassSheetContent></GlassSheet></div>}
    {at === 'over' && <div className="fixed right-10 bottom-8 z-50"><GlassButton size="lg">Play</GlassButton></div>}
    {at === 'static' && <><div className="fixed top-10 left-8 w-[320px]"><GlassCard className="p-4"><p className="mb-3">A card</p><GlassTabBar items={items} aria-label="In card" /></GlassCard></div><div className="fixed top-72 left-8 w-[320px] rounded-3xl bg-neutral-900 p-4 text-white"><p className="mb-3">A dark frame</p><GlassTabBar items={items} aria-label="In frame" /></div></>}
  </div>
}
const LONG = ['Overview', 'Integrations', 'Notifications', 'Billing'].map((x) => ({ value: x, label: x }))
export function Changing() {
  const [n, set] = useState(3), [v, sv] = useState<string | null>('Overview')
  return <div className="p-6">{[['four', 4], ['one', 1], ['none', 0], ['three', 3]].map(([w, k]: any) => <button key={w} onClick={() => set(k)}>{w}&nbsp;</button>)}<div className="mt-4 w-[300px]"><GlassTabs aria-label="ch" options={LONG.slice(0, n)} value={v} onValueChange={sv} /></div></div>
}
export function Nav() {
  const [v, s] = useState('Overview')
  return <div className="min-h-[200vh]"><GlassNavbar><GlassNavbarBrand>Acme</GlassNavbarBrand><GlassTabs aria-label="nav" options={LONG.slice(0, 3)} value={v} onValueChange={s} /><GlassNavbarActions><GlassNavbarAction variant="solid">Sign in</GlassNavbarAction></GlassNavbarActions></GlassNavbar><main id="main" className="p-6"><GlassCodeBlock files={['page.tsx', 'a-very-long-component-name.tsx', 'styles.css'].map((name) => ({ name, code: 'const a = 1' }))} /></main></div>
}
const DAY = '2026-12-10'
export function Values() {
  // no: refuses · late: answers after 400 ms · opt: `?? undefined`
  const [d, sd] = useState<any>(DAY), [t, st] = useState<any>('09:30'), [c, sc] = useState<any>('ada'), [r, sr] = useState<any>(3), [k, sk] = useState(true)
  const by = (set: any) => (x: any) => { (window as any).said = [...((window as any).said ?? []), x]; if (at === 'late') setTimeout(() => set(x), 400); else if (at === 'yes') set(x); else if (at === 'opt') set(x ?? undefined) }
  return <form className="flex w-80 flex-col items-start gap-4 p-6">
    <GlassDatePicker aria-label="Day" name="day" value={d} onValueChange={by(sd)} /><GlassTimePicker aria-label="Time" name="time" value={t} onValueChange={by(st)} />
    <GlassCombobox aria-label="Who" name="who" options={[{ value: 'ada', label: 'Ada' }, { value: 'ben', label: 'Ben' }]} value={c} onValueChange={by(sc)} />
    <GlassRating aria-label="Stars" name="stars" value={r} onValueChange={by(sr)} /><GlassChip pressed={k} onPressedChange={by(sk)}>Wifi</GlassChip><button type="reset">reset</button></form>
}
