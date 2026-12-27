import { useEffect, useState, type ComponentProps } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Calendar03Icon, Camera01Icon, Delete02Icon, FavouriteIcon, Location01Icon, Mail01Icon, Note01Icon, Share01Icon } from '@hugeicons/core-free-icons'

import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassRadialMenu, type GlassRadialMenuItem } from '@/components/liquid-glass/glass-radial-menu'

const w = globalThis as unknown as Record<string, unknown> & { said: string[] }
const say = (what: string) => void (w.said = [...(w.said ?? []), what])
const ICONS = [Camera01Icon, Note01Icon, Location01Icon, Mail01Icon, Calendar03Icon, FavouriteIcon, Share01Icon, Delete02Icon]
const NAMES = ['Photo', 'Note', 'Place', 'Mail', 'Date', 'Like', 'Share', 'Delete']
const some = (n: number, off = -1): GlassRadialMenuItem[] => Array.from({ length: n }, (_, i) => ({ label: NAMES[i] ?? `Action ${i}`, icon: <HugeiconsIcon icon={ICONS[i % 8]} />, disabled: i === off, onSelect: () => say(NAMES[i] ?? `a${i}`) }))
const Said = (props: Partial<ComponentProps<typeof GlassRadialMenu>>) => <GlassRadialMenu label="Insert" items={some(5, 3)} onOpenChange={(o) => say(o ? 'open' : 'shut')} {...props} />

export const Basic = () => <div className="grid min-h-80 w-full place-items-center"><Said /></div>
export const Many = () => <div className="grid min-h-80 w-full place-items-center"><Said items={some(24)} /></div>
export const Empty = () => <div className="w-full"><Said items={[]} /></div>
export const Long = () => <div className="grid min-h-80 w-full place-items-center"><Said items={[...some(3), { label: 'Donaudampfschifffahrtsgesellschaftskapitaen und noch viel mehr als das', icon: 'D' }, { label: 'خريطة المدينة', icon: '🌊' }]} /></div>
/** `window.set(props)`. */
export function Any() {
  const [props, set] = useState<Partial<ComponentProps<typeof GlassRadialMenu>>>({})
  const [n, count] = useState(5)
  Object.assign(w, { set, count })
  return <div className="grid min-h-80 w-full place-items-center"><Said items={some(n)} {...props} /></div>
}
export const Corners = () => (
  <>
    {['fixed top-2 left-2', 'fixed top-2 right-2', 'fixed bottom-2 left-2', 'fixed right-2 bottom-2', 'fixed top-1/2 left-2', 'fixed top-1/2 right-2', 'fixed top-2 left-1/2', 'fixed bottom-2 left-1/2'].map((at) => <Said key={at} label={at} className={at} />)}
  </>
)
export const Boxed = () => <div className="mt-24 ml-24 h-60 w-60 overflow-hidden bg-black/10 p-2"><Said /></div>
export const Looks = () => (
  <div className="flex flex-wrap items-center gap-4">
    {(['sm', 'md', 'lg'] as const).map((size) => <GlassRadialMenu key={size} label={size} size={size} items={some(4)} />)}
    <GlassRadialMenu label="tinted" material="tinted" buttonClassName="bg-[#1e6ef4] text-white" items={some(4)} />
    <GlassRadialMenu label="off" disabled items={some(4)} />
    <GlassRadialMenu label="own" id="own" data-mine="yes" icon={<HugeiconsIcon icon={Share01Icon} />} items={some(3)} ref={(el) => { if (el) w.refs = ((w.refs as number) ?? 0) + 1; w.el = el }} />
  </div>
)
export function Held() {
  const [open, set] = useState(false)
  w.show = set
  return <div className="grid min-h-80 w-full place-items-center"><GlassRadialMenu label="Insert" items={some(5)} open={open} onOpenChange={(o) => { say(o ? 'open' : 'shut'); if (w.how !== 'no') setTimeout(() => set(o), (w.how as number) ?? 0) }} /></div>
}
export const InForm = () => <form className="grid min-h-80 w-full place-items-center" onSubmit={(event) => { event.preventDefault(); say('sent') }}><Said /></form>
export const InDialog = () => <GlassDialog defaultOpen onOpenChange={(o) => say(`dialog ${o}`)}><GlassDialogContent><GlassDialogTitle>Work</GlassDialogTitle><Said /></GlassDialogContent></GlassDialog>
export const Out = () => <div className="grid min-h-80 w-full place-items-center"><Said defaultOpen /></div>
export function Going() {
  const [on, setOn] = useState(true)
  useEffect(() => { w.there = setOn })
  return <div className="grid min-h-80 w-full place-items-center">{on && <Said />}</div>
}
export const Bright = () => <div className="grid min-h-80 w-full place-items-center bg-[#f1cf76]"><Said items={some(4)} /><GlassRadialMenu label="Tinted" material="tinted" items={some(2)} buttonClassName="bg-[#1e6ef4] text-white" /></div>
export const Scrolled = () => <div className="h-[1800px] w-full pt-60 text-center"><Said items={some(5)} /></div>
export const Below = () => <div className="h-[2400px] w-full pt-[1200px] text-center"><Said items={some(5)} defaultOpen /></div>
