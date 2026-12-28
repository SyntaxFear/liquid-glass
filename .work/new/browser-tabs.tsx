import { useEffect, useState } from 'react'
import { GlassBrowserTabs, GlassBrowserTabsPanel, type GlassBrowserTab } from '@/components/liquid-glass/glass-browser-tabs'
import { Glyph } from '@/components/liquid-glass/glass-parts'

const w = (typeof window === 'undefined' ? {} : window) as unknown as Record<string, unknown>
const say = (what: string) => ((w.said ??= []) as string[]).push(what)
const icon = <Glyph name="file" />
const FOUR: GlassBrowserTab[] = [
  { value: 'notes', label: 'Trip notes', icon },
  { value: 'budget', label: 'Budget', icon },
  { value: 'photos', label: 'Photos', icon, unsaved: true },
  { value: 'map', label: 'Map of the old town and its harbour', icon },
]
const many = (n: number) => Array.from({ length: n }, (_, i) => ({ value: `t${i}`, label: `Page ${i + 1}`, icon }))

export function Basic() {
  return (
    <div className="w-full min-w-0">
      <GlassBrowserTabs aria-label="Open files" defaultItems={FOUR} onAdd={() => say('add')} onValueChange={(v) => say(`value ${v}`)} onItemsChange={(all) => say(`items ${all.map((one) => one.value).join(' ')}`)}>
        <GlassBrowserTabsPanel value="notes" className="p-4">Notes here</GlassBrowserTabsPanel>
        <GlassBrowserTabsPanel value="budget" className="p-4">Budget here</GlassBrowserTabsPanel>
      </GlassBrowserTabs>
    </div>
  )
}
export function Many() {
  return <div className="w-full min-w-0"><GlassBrowserTabs aria-label="Pages" defaultItems={many(30)} defaultValue="t12" onAdd={() => {}} /></div>
}
export function Empty() {
  return <div className="w-full min-w-0"><GlassBrowserTabs aria-label="Pages" defaultItems={[]} onAdd={() => say('add')} /></div>
}
export function Long() {
  return <div className="w-full min-w-0"><GlassBrowserTabs aria-label="Pages" defaultItems={[{ value: 'a b', label: 'Donaudampfschifffahrtsgesellschaftskapitaen'.repeat(3) }, { value: 'c', label: 'خريطة المدينة القديمة ومينائها الكبير' }]} /></div>
}
/** Yours, with a delay or a refusal: `window.how` is ms, or 'no'. */
function Yours({ start = FOUR as GlassBrowserTab[], first = 'notes' as string | null, ...rest }) {
  const [items, setItems] = useState(start)
  const [value, setValue] = useState<string | null>(first)
  useEffect(() => { w.put = setItems; w.choose = setValue })
  const later = (run: () => void) => (w.how === 'no' ? undefined : w.how ? void setTimeout(run, w.how as number) : run())
  return (
    <GlassBrowserTabs
      aria-label="Open files" items={items} value={value}
      onItemsChange={(all) => { say(`items ${all.map((one) => one.value).join(' ')}`); later(() => setItems(all)) }}
      onValueChange={(v) => { say(`value ${v}`); later(() => setValue(v)) }}
      onAdd={() => { const v = `new${items.length}`; setItems((all) => [...all, { value: v, label: 'New tab' }]); setValue(v) }}
      {...rest}
    />
  )
}
export const Held = () => <Yours />
export const Asked = () => <Yours onClose={(item: GlassBrowserTab) => { say(`close ${item.value}`); return item.unsaved ? new Promise((done) => { w.answer = done }) : undefined }} />
export const Pinned = () => <Yours start={[{ value: 'a', label: 'Alpha', icon }, { value: 'mail', label: 'Mail', icon, pinned: true, unsaved: true }, { value: 'b', label: 'Beta', loading: true }, { value: 'cal', label: 'Calendar', pinned: true }, { value: 'c', label: 'Gamma', closable: false }]} first="a" />
export const Fixed = () => <Yours sortable={false} />
export function Looks() {
  return (
    <div className="flex w-full min-w-0 flex-col gap-4">
      {(['sm', 'md', 'lg'] as const).map((size) => <GlassBrowserTabs key={size} size={size} aria-label={size} defaultItems={FOUR} onAdd={() => {}} />)}
      <GlassBrowserTabs variant="plain" aria-label="plain" defaultItems={FOUR.map((one, i) => ({ ...one, pinned: i === 0, loading: i === 1 }))} defaultValue="budget" onAdd={() => {}} />
      <GlassBrowserTabs aria-label="none" id="own" data-mine="yes" className="w-80" ref={(el) => { if (el) w.refs = ((w.refs as number) ?? 0) + 1 }} defaultItems={many(2)} defaultValue={null} />
    </div>
  )
}
export function Going() {
  const [on, setOn] = useState(true)
  useEffect(() => { w.show = setOn })
  return on ? <Basic /> : null
}
export const InForm = () => <form onSubmit={(event) => { event.preventDefault(); say('sent') }}><GlassBrowserTabs aria-label="Pages" defaultItems={FOUR} onAdd={() => {}} /></form>
/** The items are yours, and what is seen is the row's own. */
export function Half() {
  const [items, setItems] = useState<GlassBrowserTab[]>([])
  useEffect(() => { w.put = setItems })
  return <div className="w-full min-w-0"><GlassBrowserTabs aria-label="Pages" items={items} onItemsChange={setItems} onValueChange={(v) => say(`value ${v}`)} onAdd={() => setItems((all) => [...all, { value: `n${all.length}`, label: `New ${all.length}` }])} /></div>
}
