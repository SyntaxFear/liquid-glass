import { useState } from 'react'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassBrowserTabs, type GlassBrowserTab } from '@/components/liquid-glass/glass-browser-tabs'
export function Part() { return <><GlassThemeSwitcher /><div id="part"><GlassThemeSwitcher target="#part" label="Part" /></div></> }
export function Same() { const [tabs, set] = useState<GlassBrowserTab[]>(['a', 'b', 'c'].map((value) => ({ value, label: 'Untitled' }))); return <GlassBrowserTabs aria-label="Open pages" items={tabs} onItemsChange={set} /> }
