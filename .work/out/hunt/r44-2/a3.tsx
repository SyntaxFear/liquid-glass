import { lazy, Suspense, startTransition, useEffect, useState } from 'react'
import { GlassSankeyChart } from '@/components/liquid-glass/glass-sankey-chart'
import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'
import { GlassHotspot, GlassHotspots } from '@/components/liquid-glass/glass-hotspot'
import { GlassPopoverClose, GlassPopoverDescription, GlassPopoverTitle } from '@/components/liquid-glass/glass-popover'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { useLate } from '/home/user/liquid-glass/.work/out/hunt/r44-2/late'

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
export const D: any = {
  0: [],
  1: [{ from: 'Salary', to: 'Budget', value: 3200 }, { from: 'Flat', to: 'Budget', value: 900 }],
  2: [{ from: 'Salary', to: 'Budget', value: 3200 }, { from: 'Flat', to: 'Budget', value: 900 }, { from: 'Budget', to: 'Home', value: 1750 }, { from: 'Budget', to: 'Food', value: 780 }, { from: 'Home', to: 'Rent', value: 1300 }, { from: 'Home', to: 'Power', value: 450 }],
  3: [{ from: 'Salary', to: 'Budget', value: 1200 }, { from: 'Flat', to: 'Budget', value: 2900 }, { from: 'Budget', to: 'Home', value: 750 }, { from: 'Budget', to: 'Food', value: 1780 }, { from: 'Home', to: 'Rent', value: 300 }, { from: 'Home', to: 'Power', value: 450 }],
}
export const Sankey = () => {
  const [active, setActive] = useLate<string | number | null>(null)
  const [d, set] = useState(2)
  useEffect(() => void ((window as any).data = (n: number) => set(n)), [])
  return <div className="max-w-xl"><GlassSankeyChart aria-label="Month" data={D[d]} active={active} onActiveChange={setActive} /></div>
}
export const SankeyLazy = () => {
  const [C] = useState(() => lazy(async () => { await wait(700); return { default: GlassSankeyChart } }))
  const [d, set] = useState(0)
  useEffect(() => { setTimeout(() => set(1), 1000); setTimeout(() => set(2), 1250) }, [])
  return <Suspense fallback={<p>…</p>}><div className="max-w-xl"><C aria-label="Month" data={D[d]} /></div></Suspense>
}
export const SankeyTabs = () => {
  const [s, set] = useLate('2', 'tab')
  return <div className="flex max-w-xl flex-col gap-4"><GlassTabs aria-label="Season" size="sm" value={s} onValueChange={set} options={[{ value: '2', label: 'Spring' }, { value: '3', label: 'Summer' }, { value: '1', label: 'Short' }]} /><GlassSankeyChart aria-label="Month" data={D[s]} /></div>
}
const APPS = ['Mail', 'Calendar', 'Calls', 'Notes', 'People', 'Billing'].map((label, i) => ({ value: label.toLowerCase(), label, color: ['#1e6ef4', '#df2530', '#168529', '#b45309', '#7c3aed', undefined][i] }))
export const Apps = () => {
  const [v, set] = useLate('mail')
  const [open, setOpen] = useLate(false, 'open')
  return <div className="flex gap-4 pt-10 pl-40"><GlassAppSwitcher apps={APPS} value={v} onValueChange={set} open={open} onOpenChange={setOpen} align="center" /><p>{v}</p></div>
}
export const AppsLinks = () => {
  const [v, set] = useLate('mail')
  const [apps, setApps] = useState<any[]>([])
  useEffect(() => void ((window as any).apps = (n: number) => setApps(APPS.slice(0, n).map((a) => ({ ...a, href: '#' + a.value })))), [])
  return <div className="flex gap-4 pt-10 pl-40"><GlassAppSwitcher apps={apps} value={v} onValueChange={set}><p>All</p></GlassAppSwitcher><p id="now">{v}</p></div>
}
const doors = [{ id: 'bakery', x: 19, y: 34 }, { id: 'rooms', x: 51, y: 46 }, { id: 'books', x: 78, y: 53 }]
export const Spots = () => {
  const [open, setOpen] = useLate<string | null>(null, 'open')
  const [now, set] = useState<string | null>(null)
  const [src, setSrc] = useState<string>()
  useEffect(() => { setTimeout(() => setSrc(`data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800"><path fill="#6ad" d="M0 0h1200v800H0z"/><path fill="#a40" d="M0 400h1200v400H0z"/></svg>')}`), 1000) }, [])
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <GlassHotspots aria-label="Street">
        <img src={src} width={1200} height={800} alt="" className="h-auto w-full rounded-3xl" />
        {doors.map(({ id, x, y }, i) => (
          <GlassHotspot key={id} x={x} y={y} label={id} mark={i + 1} open={open === id} onOpenChange={(is) => (window as any).fn ? setOpen(is ? id : null) : startOr((f) => set(f))(is, id)}>
            <GlassPopoverTitle>{id}</GlassPopoverTitle><GlassPopoverDescription>Six rooms, the two at the top with a view.</GlassPopoverDescription><GlassPopoverClose>Done</GlassPopoverClose>
          </GlassHotspot>
        ))}
      </GlassHotspots>
      {doors.map(({ id }) => <GlassButton key={id} onClick={() => setOpen(id)}>{'Go ' + id}</GlassButton>)}
      {now}
    </div>
  )
}
const startOr = (_: any) => (_a: any, _b: any) => startTransition(() => {})
/** As the docs' second demo keeps it, answered in a transition. */
export const SpotsList = () => {
  const [open, set] = useState<string | null>(null)
  const put = (f: any) => { const m = (window as any).mode; m === 'transition' ? startTransition(() => set(f)) : m === 'raf' ? requestAnimationFrame(() => set(f)) : set(f) }
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <GlassHotspots aria-label="Street">
        <div className="aspect-[3/2] w-full rounded-3xl bg-[linear-gradient(#6ad_50%,#a40_50%)]" />
        {doors.map(({ id, x, y }, i) => (
          <GlassHotspot key={id} x={x} y={y} label={id} mark={i + 1} open={open === id} onOpenChange={(is) => put((now: any) => (is ? id : now === id ? null : now))}>
            <GlassPopoverTitle>{id}</GlassPopoverTitle><GlassPopoverDescription>Six rooms, the two at the top with a view.</GlassPopoverDescription><GlassPopoverClose>Done</GlassPopoverClose>
          </GlassHotspot>
        ))}
      </GlassHotspots>
      {doors.map(({ id }) => <GlassButton key={id} onClick={() => put(id)}>{'Go ' + id}</GlassButton>)}
    </div>
  )
}
export const SpotsFree = () => (
  <div className="max-w-md"><GlassHotspots aria-label="Street">
    <div className="aspect-[3/2] w-full rounded-3xl bg-[linear-gradient(#6ad_50%,#a40_50%)]" />
    {doors.map(({ id, x, y }) => <GlassHotspot key={id} x={x} y={y} label={id}><GlassPopoverTitle>{id}</GlassPopoverTitle><GlassPopoverDescription>Six rooms.</GlassPopoverDescription></GlassHotspot>)}
  </GlassHotspots></div>
)
