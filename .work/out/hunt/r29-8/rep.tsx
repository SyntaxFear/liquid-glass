import { useEffect, useState } from 'react'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormReset, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassStoryViewer, type GlassStoryPerson } from '@/components/liquid-glass/glass-story-viewer'
import { GlassActivityFeed, type GlassActivityEntry } from '@/components/liquid-glass/glass-activity-feed'
import { GlassNavbar, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassBanner } from '@/components/liquid-glass/glass-banner'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassScrollArea } from '@/components/liquid-glass/glass-scroll-area'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassGradientPicker } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
const w = window as any
const S = ['2026-10-19T07:00', '2026-10-19T12:15', '2026-10-19T18:30', '2026-10-21T07:00', '2026-10-21T18:30', '2026-11-03T09:00']
export const Book = () => { const [slots, set] = useState<any[]>(S), [v, setV] = useState<string | null>(null), [more, setMore] = useState<any>({}); Object.assign(w, { slots: set, val: setV, more: setMore, S }); w.v = v; return (
  <GlassForm className="grid w-[36rem] max-w-full gap-4" onSubmit={(x: any) => { w.sent = x }}><GlassField name="slot"><GlassFieldLabel>When</GlassFieldLabel><GlassBookingSlots required today="2026-10-16" slots={slots} value={v} onValueChange={(n) => { setV(n); w.onpick?.(n) }} className="w-full" {...more} /><GlassFieldError match="valueMissing">Choose a time.</GlassFieldError></GlassField><GlassField name="who"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput className="w-full" /></GlassField><GlassFormReset /><GlassFormSubmit>Book</GlassFormSubmit></GlassForm>) }
export const Kept = () => <GlassBookingSlots aria-label="When" today="2026-10-16" slots={S} min="2026-10-20" max="2026-10-31" defaultValue="2026-10-19T07:00" name="slot" />
export const Months = () => { const [m, setM] = useState('2026-10'), [busy, setBusy] = useState(false), [all, set] = useState(S.slice(0, 5)); return <GlassField name="slot"><GlassFieldLabel>When</GlassFieldLabel><GlassBookingSlots today="2026-10-16" min="2026-10-16" max="2027-03-31" slots={all} loading={busy} onMonthChange={(x) => { setM(x); setBusy(true); setTimeout(() => { set((a) => [...a, `${x}-05T09:00`, `${x}-05T10:00`]); setBusy(false) }, 300) }} /><p>{m}</p></GlassField> }

const H = ['#c33', '#2a2', '#33c', '#c80', '#828', '#088']
const pic = (c: string, t: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="360" height="640"><rect width="360" height="640" fill="${c}"/><text x="60" y="330" font-size="60" fill="white">${t}</text></svg>`)}`
const one = (name: string, i: number, k = 2): GlassStoryPerson => ({ id: name, name, stories: Array.from({ length: k }, (_, j) => ({ id: name + j, src: pic(H[(i + j) % 6], name + j), alt: name + ' ' + j })) })
w.one = one
const base = ['Ana', 'Ben', 'Cy', 'Dan'].map((n, i) => one(n, i))
const Story = ({ mode }: { mode: 'sort' | 'plain' }) => {
  const [people, set] = useState(base), [seen, setSeen] = useState<string[]>([]), [person, setPerson] = useState('')
  w.set = set
  const marked = people.map((p) => ({ ...p, stories: p.stories.map((s) => ({ ...s, seen: seen.includes(s.id!) })) }))
  const list = mode === 'sort' ? [...marked].sort((a, b) => +a.stories.every((s) => s.seen) - +b.stories.every((s) => s.seen)) : marked
  const ours = new URLSearchParams(location.search).has('own') ? { person, onPersonChange: setPerson } : {}
  return <div><GlassStoryViewer people={list} duration={+(new URLSearchParams(location.search).get('ms') ?? 0) || 60} {...ours} onSeen={(s) => { w.seen = [...(w.seen ?? []), s.id]; setSeen((x) => [...x, s.id!]) }} onOpenChange={(o, d: any) => { w.log = [...(w.log ?? []), [o, d?.reason]] }} /></div>
}
export const Sorted = () => <Story mode="sort" />
export const Plain = () => <Story mode="plain" />

const make = (i: number): GlassActivityEntry => ({ id: `${i}`, people: [{ name: `Person ${i}` }], action: 'fed the otters', time: Date.now() - (60 - i) * 36e5 })
const useFeed = () => { const [items, set] = useState(() => Array.from({ length: 40 }, (_, i) => make(40 - i))); useEffect(() => { w.fresh = () => set((all) => [make(all.length + 1), ...all]) }, []); return <GlassActivityFeed aria-label="Activity" hold items={items} /> }
const Keep = () => <style>{'html { scroll-padding-top: 5rem !important }'}</style>
export const FeedSheet = () => <><Keep /><GlassNavbar><GlassNavbarBrand href="#">H</GlassNavbarBrand></GlassNavbar><GlassSheet defaultOpen><GlassSheetContent><GlassSheetTitle>News</GlassSheetTitle><GlassSheetBody data-box="">{useFeed()}</GlassSheetBody></GlassSheetContent></GlassSheet></>
export const FeedArea = () => <><Keep /><GlassNavbar><GlassNavbarBrand href="#">H</GlassNavbarBrand></GlassNavbar><main className="p-6"><GlassScrollArea className="h-96" contentClassName="p-4">{useFeed()}</GlassScrollArea></main></>
export const FeedTabs = () => { const feed = useFeed(), [t, set] = useState('a'); return <><Keep /><GlassNavbar><GlassNavbarBrand href="#">H</GlassNavbarBrand></GlassNavbar><main className="mx-auto max-w-xl p-6"><GlassTabs aria-label="x" value={t} onValueChange={set} options={[{ value: 'a', label: 'Mail' }, { value: 'b', label: 'Feed' }]} /><div hidden={t !== 'b'}>{feed}</div></main></> }
export const FeedLate = () => { const feed = useFeed(), [bar, set] = useState(false); w.bar = set; return <>{bar && <Keep />}<GlassNavbar><GlassNavbarBrand href="#">H</GlassNavbarBrand></GlassNavbar><main className="mx-auto max-w-xl p-6">{feed}</main></> }

export const Resets = () => { const [xy, setXy] = useState({ x: -4, y: 3 }), [eq, setEq] = useState([3, 0, 0, 0, 0, 0]), [g, setG] = useState('linear-gradient(90deg, #ff2d55, #6155f5)'), [s, setS] = useState<string[]>(['A1']); w.now = { xy, eq, g, s }; const on = (n: string, f: any) => (v: any) => { (w.calls ??= []).push(n); const late = new URLSearchParams(location.search).get('late'); if (late) setTimeout(() => f(v), +late); else f(v) }
  return <form className="flex w-80 flex-col gap-4"><GlassXYPad aria-label="p" value={xy} defaultValue={{ x: 0, y: 0 }} onValueChange={on('xy', setXy)} onValueCommit={() => (w.calls ??= []).push('commit xy')} x={{ label: 'B', min: -10, max: 10, name: 'x' }} y={{ label: 'F', min: -10, max: 10, name: 'y' }} /><GlassEqualizer aria-label="e" name="eq" value={eq} defaultValue={[0, 0, 0, 0, 0, 0]} onValueChange={on('eq', setEq)} onValueCommit={() => (w.calls ??= []).push('commit eq')} /><GlassGradientPicker aria-label="g" name="g" value={g} defaultValue="linear-gradient(90deg, #000000, #ffffff)" onValueChange={on('g', setG)} onValueCommit={() => (w.calls ??= []).push('commit g')} /><GlassSeatPicker aria-label="s" name="s" rows={[{ label: 'A', seats: ['A1', 'A2'] }]} value={s} defaultValue={['A2']} onValueChange={on('s', setS)} /><button type="reset">Reset</button></form> }
