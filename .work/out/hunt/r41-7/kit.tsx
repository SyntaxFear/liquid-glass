import { useState } from 'react'
import { flushSync } from 'react-dom'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassMap } from '@/components/liquid-glass/glass-map'
import { GlassAddressInput } from '@/components/liquid-glass/glass-address-input'
import { GlassWorldClock } from '@/components/liquid-glass/glass-world-clock'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
import { GlassQuickLook, GlassQuickLookItem } from '@/components/liquid-glass/glass-quick-look'
import { GlassActivityFeed } from '@/components/liquid-glass/glass-activity-feed'
import { GlassGanttChart } from '@/components/liquid-glass/glass-gantt-chart'
import { GlassBarcodeScanner } from '@/components/liquid-glass/glass-barcode-scanner'
import { GlassHeatmap, GlassHeatmapDays } from '@/components/liquid-glass/glass-heatmap'
const places = [{ id: 'old-town', label: 'Old Town', lat: 41.6934, lng: 44.8015, detail: 'Open until 20:00' }, { id: 'station', label: 'Main Station', lat: 41.7215, lng: 44.7985 }]
const ways = [{ from: 'Order', to: 'In stock?' }, { from: 'In stock?', to: 'Pack', label: 'Yes' }, { from: 'In stock?', to: 'Reorder', label: 'No' }, { from: 'Reorder', to: 'In stock?' }]
const tasks = [{ value: 'roof', label: 'Roof', start: '2026-10-12', end: '2026-10-16', progress: 60 }, { value: 'walls', label: 'Walls', start: '2026-10-19', end: '2026-10-23', after: 'roof' }]
const files = [{ src: 'data:text/plain,hello', name: 'Costs.txt', size: 1240 }]
const cities = [{ timeZone: 'America/New_York' }, { timeZone: 'Asia/Kolkata', name: 'Mumbai' }]
const items = [{ id: '2', people: [{ name: 'Yuki Ono' }], action: 'moved Boat list to Done', time: '2026-12-24T08:02' }, { id: '1', people: [{ name: 'Ana Beridze' }], action: 'liked Harbour plan', group: 'like harbour', time: '2026-12-24T07:40' }]
const days = Array.from({ length: 60 }, (_, i) => ({ date: new Date(Date.UTC(2026, 8, 1 + i)).toISOString().slice(0, 10), value: i % 7 }))
export const all: any = {
  equalizer: (c: string) => <GlassEqualizer aria-label="Equalizer" className={c} />,
  map: (c: string) => <GlassMap aria-label="Our shops" places={places} className={c} />,
  address: (c: string) => <GlassAddressInput legend="Shipping address" defaultValue={{ country: 'US' }} className={c} />,
  clock: (c: string) => <GlassWorldClock aria-label="Our offices" cities={cities} className={c} />,
  clockbare: (c: string) => <GlassWorldClock variant="bare" aria-label="Our offices" cities={cities} className={c} />,
  like: (c: string) => <GlassLikeButton count={128} className={c} />,
  likeicon: (c: string) => <GlassLikeButton className={c} />,
  likesoft: (c: string) => <GlassLikeButton variant="soft" count={12} className={c} />,
  flow: (c: string) => <GlassFlowDiagram aria-label="An order" data={ways} className={c} />,
  flowh: (c: string) => <GlassFlowDiagram orientation="horizontal" aria-label="An order" data={ways} className={c} />,
  quick: (c: string) => <GlassQuickLook files={files}><GlassQuickLookItem index={0} className={c} /></GlassQuickLook>,
  feed: (c: string) => <GlassActivityFeed aria-label="Activity" items={items} className={c} />,
  gantt: (c: string) => <GlassGanttChart aria-label="The house" tasks={tasks} now="2026-10-14" className={c} />,
  scanner: (c: string) => <GlassBarcodeScanner onScan={() => {}} className={c} />,
  heat: (c: string) => <GlassHeatmap aria-label="Guests" rows={['Mon', 'Tue', 'Wed']} columns={['9:00', '10:00', '11:00']} data={[[4, 12, 30], [0, 9, 22], [null, null, 18]]} className={c} />,
  days: (c: string) => <GlassHeatmapDays aria-label="Runs" data={days} missing={0} className={c} />,
}
const refs: any = {
  ref: (c: string) => <div className={c}><div className="h-40">plain</div></div>,
  ref80: (c: string) => <div className={`${/(^|\s)(w-|size-)/.test(c) ? '' : 'w-80'} ${c}`}><div className="h-40" /></div>,
  refbtn: (c: string) => <button className={`[:where(&)]:inline-flex h-10 px-9 ${c}`}>b</button>,
}
const PLACES: any = { block: '', row: 'flex gap-3', center: 'flex flex-col items-center gap-3', col: 'flex flex-col gap-3', grid: 'grid sm:grid-cols-2 gap-3', space: 'space-y-4', divide: 'divide-y', kids: 'flex gap-2 [&>*]:rounded-xl *:flex-1', prose: 'prose' }
export const One = () => {
  const [s, set] = useState({ c: '', at: 'block' }); (window as any).put = (c: string, at: string) => flushSync(() => set({ c, at }))
  const T = s.at === 'cell'
  return <div>{Object.entries({ ...all, ...refs }).map(([k, f]: any) => <section key={k} data-k={k} className={`relative mb-6 ${PLACES[s.at] ?? ''}`}>{T ? <table className="w-full"><tbody><tr><td data-host="">{f(s.c)}</td><td className="w-20">x</td></tr></tbody></table> : s.at === 'list' ? <ul className="space-y-3 [&>li]:p-2"><li data-host="">{f(s.c)}</li></ul> : <>{f(s.c)}<span data-beside="" className={s.at === 'row' ? 'shrink-0' : ''}>beside</span></>}</section>)}</div>
}
export const CLASSES = ['', 'mx-4 md:mx-0', 'fixed inset-x-4 md:static', 'fixed inset-x-4 bottom-4 md:static', 'md:absolute', 'absolute md:static', 'sm:hidden', 'max-md:hidden', 'hidden md:block', 'hidden md:flex', 'w-full md:w-1/2', 'md:w-1/2', 'inset-x-0 mx-auto absolute', 'absolute inset-0', 'max-md:fixed max-md:inset-x-4', 'md:absolute md:inset-x-4 md:top-0', 'max-w-sm mx-auto', 'mx-auto', 'mt-6 ml-4', 'px-4', 'w-fit', 'sticky top-0', 'max-md:w-full', '-mx-4 md:mx-0', 'mx-4', 'w-[calc(100%-2rem)] mx-4','md:max-w-sm','lg:col-span-2','-mx-6','-mx-4 sm:mx-0','-ml-4 md:ml-0','mx-4 sm:mx-6','max-w-full','w-screen','max-md:absolute max-md:inset-0','flex-1','flex-1 min-w-0','md:flex-1','h-64','md:h-96','md:mx-6','sm:ml-4','max-md:-mx-4','mx-auto md:mx-6']
;(window as any).C = CLASSES
