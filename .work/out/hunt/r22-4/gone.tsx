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
function InForm() {
  return <form onSubmit={(e) => { e.preventDefault(); say('sent') }} className="flex flex-wrap gap-2">
    <GlassLikeButton /><GlassFollowButton /><GlassHoldButton duration={300} onConfirm={() => say('held')}>Hold</GlassHoldButton><GlassDownloadButton label="Get" onDownload={() => new Blob(['x'])} filename="a.txt" />
    <GlassThemeSwitcher compact value="light" onValueChange={() => {}} /><GlassNotificationBell defaultItems={news(2)} /><GlassAppSwitcher apps={[{ name: 'Mail', href: '#m', icon: G }]} /><GlassUserMenu user={{ name: 'Ana' }} /><GlassWorkspaceSwitcher workspaces={[{ value: 'a', name: 'Harbour' }]} /><GlassRadialMenu label="Menu" items={[{ label: 'Pen', icon: G, onSelect: () => say('pen') }]} />
    <GlassBrowserTabs aria-label="t" defaultItems={[{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }]} onAdd={() => {}} />
    <GlassDock aria-label="d"><GlassDockItem label="Pin" icon={G} onClick={() => say('dock')} /></GlassDock>
    <GlassControlCenter aria-label="c"><GlassControlToggle label="Wifi" icon={G} /><GlassControlButton label="Torch" icon={G} /><GlassControlSlider label="Light" icon={G} defaultValue={50} /></GlassControlCenter>
    <GlassDynamicIsland activities={[{ id: 'a', label: 'Timer', leading: G, trailing: '4:32', content: <button type="button">Stop</button> }]} />
    <button>Send</button></form>
}
export function All() { const [on, setOn] = useState(true); w.go = setOn; return <><button onClick={() => say('page')}>Page</button>{on && <InForm />}</> }
/** A list whose rows change under their buttons (the same key, another person). */
export function Row() {
  const [n, setN] = useState(1); const [on, setOn] = useState(true); w.go = setOn; w.setN = setN
  const [f, setF] = useState<Record<number, boolean>>({ 2: true })
  return <div className="flex flex-wrap gap-2"><button onClick={() => say('page')}>Page</button><b>{n}</b>{on && <><GlassFollowButton pressed={!!f[n]} onPressedChange={async (x) => { await wait(500); setF((a) => ({ ...a, [n]: x })) }} /><GlassLikeButton label="Like" count={n * 10} pressed={!!f[n]} onPressedChange={async (x) => { await wait(500); setF((a) => ({ ...a, [n]: x })) }} />
    <GlassHoldButton duration={600} onConfirm={async () => { await wait(300); say('held' + n) }}>Hold it</GlassHoldButton><GlassDownloadButton label="Get" filename="a.txt" onDownload={async ({ signal }) => { signal.addEventListener('abort', () => say('abort')); await wait(1500); return new Blob(['x']) }} /></>}</div>
}
