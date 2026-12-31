import { useEffect, useState } from 'react'
import { GlassAddressInput } from '@/components/liquid-glass/glass-address-input'
import { GlassNotificationBell, useToastNotifications } from '@/components/liquid-glass/glass-notification-center'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
import { createToaster, GlassToaster } from '@/components/liquid-glass/glass-toast'
import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassTiltCard } from '@/components/liquid-glass/glass-tilt-card'
const W = () => window as any
const log = (...a: any[]) => { (W().heard ??= []).push(a) }
const mine = createToaster()
export function Bell() {
  const [news, setNews] = useToastNotifications({ toaster: mine, limit: 4, defaultItems: [{ id: 'old', title: 'Old', group: 'Mail' }], from: ({ title, data }) => (title === 'Secret' ? null : { group: (data as string) ?? 'Mail', href: title === 'Goes' ? '#goes' : undefined }) })
  const [open, setOpen] = useState(false)
  useEffect(() => void Object.assign(W(), { mine, news, setOpen }))
  return <div className="p-6 ps-[400px]"><GlassNotificationBell items={news} onItemsChange={setNews} open={open} onOpenChange={(o) => { log('open', o); setOpen(o) }} /><GlassToaster toaster={mine} /></div>
}
export function Own() {
  const [space, set] = useState('a')
  const [open, setOpen] = useState(false)
  return <div className="p-6 pb-96"><button onClick={() => setOpen(true)}>Open it</button><GlassWorkspaceSwitcher open={open} onOpenChange={setOpen} workspaces={[{ value: 'a', name: 'Alpha' }, { value: 'b', name: 'Beta' }, { value: 'c', name: 'Gamma' }]} value={space} onValueChange={async (x) => { await new Promise((r) => setTimeout(r, 500)); if (x === 'c') throw 0; set(x) }} /></div>
}
export function Points() {
  const [far, setFar] = useState(false)
  useEffect(() => void Object.assign(W(), { setFar }))
  const data = [{ id: 'A', a: 10, b: far ? 90 : 20, c: 4, k: 'x' }, { id: 'B', a: 40, b: 50, c: 1, k: 'y' }]
  return <div className="p-6"><GlassScatterPlot aria-label="P" data={far ? [...data].reverse() : data} x="a" y="b" size="c" label="id" group="k" groups={[{ key: 'y', label: 'Ypsilon', tone: 'green' }, { key: 'x', label: 'Ix', color: 'rgb(1, 2, 3)' }]} max={30} xMax={20}>{({ left, right, y }) => <path data-line="" d={`M${left} ${y(50)}H${right}`} stroke="red" />}</GlassScatterPlot></div>
}
export const Street = () => <form className="p-6 pb-96" onSubmit={(e) => { e.preventDefault(); log('sent', new FormData(e.currentTarget).get('s.line1')) }}><GlassAddressInput aria-label="Ship" name="s" loadOptions={async () => [{ value: '1', label: 'Main 1' }]} /><button>Go</button></form>
export const Line = () => <div><GlassScrollProgress /><div className="h-[3000px]" /></div>
export const Grid = () => <div className="p-4"><GlassMasonryGrid role="list" columnWidth={200}>{Array.from({ length: 9 }, (_, i) => <p role="listitem" key={i} style={{ height: 50 + ((i * 37) % 90) }}>{i}</p>)}</GlassMasonryGrid><GlassTiltCard className="mt-4 w-72 p-5">Server</GlassTiltCard></div>
