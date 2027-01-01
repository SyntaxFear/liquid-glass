import { useState } from 'react'
import { GlassBrowserTabs, type GlassBrowserTab } from '@/components/liquid-glass/glass-browser-tabs'
const N = ['Mill Lane', 'Church Hill', 'Quay Side', 'Well Close', 'Long Acre', 'Tower Green', 'Orchard Way', 'Station Road', 'Harbour Street']
export const Row = () => { const [tabs, setTabs] = useState<GlassBrowserTab[]>(N.map((n) => ({ value: n, label: n }))), [tab, setTab] = useState<string | null>('Mill Lane')
  return <div className="w-[760px] max-w-full"><GlassBrowserTabs aria-label="Streets" items={tabs} onItemsChange={setTabs} value={tab} onValueChange={setTab} onAdd={() => { const v = 'n' + tabs.length; setTabs((a) => [...a, { value: v, label: 'Untitled' }]); setTab(v) }} /></div> }
export const Own = () => <div className="w-[760px] max-w-full"><GlassBrowserTabs aria-label="Streets" defaultItems={N.map((n) => ({ value: n, label: n }))} /></div>
