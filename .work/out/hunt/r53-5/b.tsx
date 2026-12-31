import { useEffect, useState } from 'react'
import { GlassActivityFeed, type GlassActivityEntry } from '@/components/liquid-glass/glass-activity-feed'
import { GlassBrowserTabs, GlassBrowserTabsPanel, type GlassBrowserTab } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassGradientPicker, GlassGradientPanel } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
/** A heading over the feed, as on every page that has one. */
export function Feed() {
  const [items, setItems] = useState<GlassActivityEntry[]>([{ id: 'a', people: [{ name: 'Tom Hale' }], action: 'opened the plan', time: Date.now() - 6e5 }])
  useEffect(() => { const t = setTimeout(() => setItems((x) => [{ id: 'b', people: [{ name: 'Yuki Ono' }], action: 'moved the boats', time: Date.now() }, ...x]), 600); return () => clearTimeout(t) }, [])
  return <div className="p-4 pt-60"><GlassPanel className="flex flex-col gap-4 p-5"><h2 className="text-lg font-semibold">What happened in the project</h2><GlassActivityFeed aria-label="Project" hold items={[...items, ...Array.from({ length: 30 }, (_, i) => ({ id: `o${i}`, people: [{ name: 'Ana' }], action: `did number ${i}`, time: Date.now() - 1e6 * (i + 2) }))]} /></GlassPanel></div>
}
/** Written in the page, and shut by its cross. */
export function Tabs() {
  const [tabs, setTabs] = useState<GlassBrowserTab[]>([{ value: 'a', label: 'One' }, { value: 'b', label: 'Two' }, { value: 'c', label: 'Three' }]); const [tab, setTab] = useState<string | null>('b')
  return <GlassBrowserTabs aria-label="Pages" items={tabs} onItemsChange={setTabs} value={tab} onValueChange={setTab}>{tabs.map((t) => <GlassBrowserTabsPanel key={t.value} value={t.value} className="pt-4"><GlassInput aria-label={`In ${t.label}`} /></GlassBrowserTabsPanel>)}</GlassBrowserTabs>
}
export function Angle() { return <div className="flex flex-col gap-4 p-4"><GlassGradientPicker aria-label="Cover" defaultValue="linear-gradient(135deg, #0f9d58, #c6f6d5)" /><GlassGradientPanel aria-label="In the page" defaultValue="linear-gradient(225deg, #0f9d58, #c6f6d5)" /></div> }
