import { useState } from 'react'
import { GlassBrowserTabs, type GlassBrowserTab } from '@/components/liquid-glass/glass-browser-tabs'
/** Eleven pages, the last one seen; no value of ours. */
export const Tabs = () => <GlassBrowserTabs aria-label="Pages" defaultItems={Array.from({ length: 11 }, (_, i) => ({ value: `${i}`, label: `Page ${i}` }))} defaultValue="10" onAdd={() => {}} />
export function Yours() {
  const [tabs, setTabs] = useState<GlassBrowserTab[]>(Array.from({ length: 11 }, (_, i) => ({ value: `${i}`, label: `Page ${i}` }))), [tab, setTab] = useState<string | null>('10')
  return <GlassBrowserTabs aria-label="Pages" items={tabs} onItemsChange={setTabs} value={tab} onValueChange={setTab} />
}
