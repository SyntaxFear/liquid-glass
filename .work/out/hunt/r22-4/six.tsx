import { useState } from 'react'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassNotificationBell, GlassNotificationCenter } from '@/components/liquid-glass/glass-notification-center'
import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'
import { GlassUserMenu } from '@/components/liquid-glass/glass-user-menu'
import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'
import { GlassDock, GlassDockItem } from '@/components/liquid-glass/glass-dock'
import { GlassDynamicIsland } from '@/components/liquid-glass/glass-dynamic-island'
import { GlassControlButton, GlassControlCenter, GlassControlGroup, GlassControlSlider, GlassControlToggle } from '@/components/liquid-glass/glass-control-center'
import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'
import { GlassBrowserTabs, GlassBrowserTabsPanel } from '@/components/liquid-glass/glass-browser-tabs'
import { Glyph } from '@/components/liquid-glass/glass-parts'
const G = <Glyph name="check" />
const w = globalThis as any
const say = (x: string) => (w.said = [...(w.said ?? []), x])
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const news = (n: number) => Array.from({ length: n }, (_, i) => ({ id: 'n' + i, title: 'Message number ' + i, description: 'Some words that go on for a while, past the end of a line.', group: i % 2 ? 'Mail' : 'Builds', time: Date.now() - i * 6e5 }))
/** Every button of the list inside a form: none may send it but the user's own. */
export function InForm() {
  return <form onSubmit={(e) => { e.preventDefault(); say('sent') }} className="flex flex-wrap gap-2">
    <GlassLikeButton /><GlassFollowButton /><GlassHoldButton duration={300} onConfirm={() => say('held')}>Hold</GlassHoldButton><GlassDownloadButton label="Get" onDownload={() => new Blob(['x'])} filename="a.txt" />
    <GlassThemeSwitcher compact value="light" onValueChange={() => {}} /><GlassNotificationBell defaultItems={news(2)} /><GlassAppSwitcher apps={[{ name: 'Mail', href: '#m', icon: G }]} /><GlassUserMenu user={{ name: 'Ana' }} /><GlassWorkspaceSwitcher workspaces={[{ value: 'a', name: 'Harbour' }]} /><GlassRadialMenu label="Menu" items={[{ label: 'Pen', icon: G, onSelect: () => say('pen') }]} />
    <GlassBrowserTabs aria-label="t" defaultItems={[{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }]} onAdd={() => {}} />
    <GlassDock aria-label="d"><GlassDockItem label="Pin" icon={G} onClick={() => say('dock')} /></GlassDock>
    <GlassControlCenter aria-label="c"><GlassControlToggle label="Wifi" icon={G} /><GlassControlButton label="Torch" icon={G} /><GlassControlSlider label="Light" icon={G} defaultValue={50} /></GlassControlCenter>
    <GlassDynamicIsland activities={[{ id: 'a', label: 'Timer', leading: G, trailing: '4:32', content: <button type="button">Stop</button> }]} />
    <button>Send</button></form>
}
export function Phone() {
  const [tabs, setTabs] = useState(['Trip to Lisbon', 'Map of the town', 'Budget', 'Hotels near the sea', 'Flights', 'Notes'].map((label) => ({ value: label, label })))
  return <div className="flex flex-col gap-4">
    <div className="flex items-center gap-2"><GlassWorkspaceSwitcher workspaces={[{ value: 'a', name: 'Harbour and Sons Limited Company' }]} /><GlassAppSwitcher className="ms-auto" apps={Array.from({ length: 9 }, (_, i) => ({ name: 'App ' + i, href: '#' + i, icon: G }))} /><GlassNotificationBell defaultItems={news(12)} /><GlassUserMenu user={{ name: 'Ana Beridze', email: 'ana@example.com' }} onSignOut={() => say('out')} /></div>
    <GlassDynamicIsland activities={[{ id: 'a', label: 'Timer', leading: G, trailing: '4:32', content: <button onClick={() => say('stop')}>Stop it</button> }, { id: 'b', label: 'Song', leading: G, content: 'Song words' }]} />
    <GlassBrowserTabs aria-label="Pages" items={tabs} onItemsChange={(x) => { say('tabs' + x.length); setTabs(x) }} onAdd={() => setTabs((t) => [...t, { value: 'u' + t.length, label: 'Untitled' }])}>{tabs.map((t) => <GlassBrowserTabsPanel key={t.value} value={t.value}>panel {t.label}</GlassBrowserTabsPanel>)}</GlassBrowserTabs>
    <GlassControlCenter aria-label="Controls"><GlassControlGroup label="g"><GlassControlToggle label="Wifi" icon={G} onPressedChange={(x) => say('wifi' + x)} /><GlassControlToggle label="Blue" icon={G} /></GlassControlGroup><GlassControlSlider label="Light" icon={G} defaultValue={50} onValueCommit={(x) => say('c' + x)} /><GlassControlButton label="Torch" icon={G} onClick={() => say('torch')} /></GlassControlCenter>
    <div className="flex flex-wrap gap-2"><GlassLikeButton label="Like" count={999} onPressedChange={(x) => say('like' + x)} /><GlassFollowButton onPressedChange={(x) => say('follow' + x)} /><GlassHoldButton duration={400} onConfirm={() => say('held')}>Hold to delete</GlassHoldButton><GlassDownloadButton label="Get" filename="a.txt" onDownload={async ({ signal, progress }) => { say('go'); for (let i = 0; i < 20; i++) { await wait(100); if (signal.aborted) { say('aborted'); return } progress(i / 20) } return new Blob(['x']) }} /></div>
    <GlassDock aria-label="Dock">{Array.from({ length: 9 }, (_, i) => <GlassDockItem key={i} label={'App' + i} icon={G} onClick={() => say('dock' + i)} />)}</GlassDock>
    <div className="h-[900px]" /><GlassBackToTop /><GlassRadialMenu className="fixed bottom-4 start-4" label="More" items={['Pen', 'Ink', 'Cut', 'Bin'].map((label) => ({ label, icon: G, onSelect: () => say(label) }))} />
  </div>
}
export function Center() { return <GlassNotificationCenter defaultItems={news(9)} onItemsChange={(x: any) => say('left' + x.length)} /> }
