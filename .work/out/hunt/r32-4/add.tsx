import { useState } from 'react'
import { GlassBrowserTabs, type GlassBrowserTab } from '@/components/liquid-glass/glass-browser-tabs'
export const Add = () => { const [items, set] = useState<GlassBrowserTab[]>(['Trip notes', 'Budget', 'Photos', 'Map'].map((l) => ({ value: l, label: l }))); const [v, setV] = useState<string | null>('Budget'); return <main className="p-4"><GlassBrowserTabs aria-label="x" items={items} value={v} onItemsChange={set} onValueChange={setV} onAdd={() => { const n = 'n' + items.length; set([...items, { value: n, label: 'New tab' }]); setV(n) }} /></main> }
