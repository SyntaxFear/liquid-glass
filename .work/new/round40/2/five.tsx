import { useState } from 'react'
import { GlassVirtualList, createVirtualListController } from '@/components/liquid-glass/glass-virtual-list'
import { GlassItem } from '@/components/liquid-glass/glass-item'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'
import { GlassBrowserTabs, GlassBrowserTabsPanel } from '@/components/liquid-glass/glass-browser-tabs'
const w = () => window as any
const ctl = createVirtualListController()
export const List = () => { const [l, set] = useState(Array.from({ length: 500 }, (_, i) => i)); w().set = set; w().ctl = ctl; return <div className="p-4"><button onClick={() => ctl.scrollTo(l.length - 1)}>Go</button><GlassVirtualList aria-label="P" controller={ctl} itemKey={(n) => n} items={l} className="h-96">{(n) => <GlassItem title={'Row ' + n} description={n % 7 ? undefined : 'More words '.repeat(12)} onClick={() => (w().hit ??= []).push(n)} />}</GlassVirtualList></div> }
export const More = () => { const [n, set] = useState(30); return <div className="p-4"><GlassVirtualList aria-label="M" items={Array.from({ length: n }, (_, i) => i)} onReachEnd={n < 90 ? () => new Promise<void>((r) => setTimeout(() => { set((x) => x + 30); r() }, 200)) : undefined}>{(i) => <GlassItem title={'Row ' + i} />}</GlassVirtualList></div> }
export const Tabs = () => { const [t, set] = useState(Array.from({ length: w().many ?? 9 }, (_, i) => ({ value: 't' + i, label: 'Page ' + i }))), [v, sv] = useState<string | null>('t0'); w().tabs = set; w().t = t.map((x) => x.value).join(); w().v = v; return <div className="p-4"><GlassBrowserTabs className={w().cls ?? ''} aria-label="T" items={t} onItemsChange={set} value={v} onValueChange={(x) => { sv(x); (w().vs ??= []).push(x) }} onAdd={() => { const x = 'n' + t.length; set([...t, { value: x, label: 'New ' + t.length }]); sv(x) }}>{t.map((x) => <GlassBrowserTabsPanel key={x.value} value={x.value}>Panel {x.label}</GlassBrowserTabsPanel>)}</GlassBrowserTabs></div> }
export const Own = () => <div className="p-4"><GlassBrowserTabs aria-label="T" defaultItems={[{ value: 'a', label: 'Only' }]} onValueChange={(x) => (w().vs ??= []).push(x)} onAdd={() => {}} /></div>
export const Pad = () => <div className="p-6"><GlassXYPad aria-label="A" onValueChange={(v) => (w().a = v)} onValueCommit={(v) => (w().ac ??= []).push(v)} /></div>
