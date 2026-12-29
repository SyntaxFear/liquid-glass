import { useState } from 'react'
import { GlassBrowserTabs, GlassBrowserTabsPanel, type GlassBrowserTab } from '@/components/liquid-glass/glass-browser-tabs'
const ten = ['Trip to Lisbon', 'Map of the town', 'Budget', 'Hotels near the sea', 'Flights', 'Notes'].map((label) => ({ value: label, label }))
export function Usage() {
  const [tabs, setTabs] = useState<GlassBrowserTab[]>(ten); const [tab, setTab] = useState<string | null>(ten[0].value)
  return <><GlassBrowserTabs aria-label="Pages" items={tabs} onItemsChange={setTabs} value={tab} onValueChange={setTab} onAdd={() => { const value = crypto.randomUUID(); setTabs((a) => [...a, { value, label: 'Untitled' }]); setTab(value) }}>{tabs.map((t) => <GlassBrowserTabsPanel key={t.value} value={t.value}>panel {t.label}</GlassBrowserTabsPanel>)}</GlassBrowserTabs><button onClick={() => setTab('Notes')}>go notes</button><button onClick={() => setTab('Trip to Lisbon')}>go trip</button></>
}
export function Own() {
  const [tabs, setTabs] = useState<GlassBrowserTab[]>(ten)
  return <GlassBrowserTabs aria-label="Pages" items={tabs} onItemsChange={setTabs} onAdd={() => setTabs((a) => [...a, { value: 'u' + a.length, label: 'Untitled' }])} />
}
