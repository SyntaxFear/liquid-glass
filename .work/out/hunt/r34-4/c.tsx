import { useState } from 'react'
import { GlassStoryViewer } from '@/components/liquid-glass/glass-story-viewer'
import { GlassGradientPicker, GlassGradientPanel, parseGradient, formatGradient } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassDynamicIsland } from '@/components/liquid-glass/glass-dynamic-island'
import { GlassBrowserTabs, GlassBrowserTabsPanel } from '@/components/liquid-glass/glass-browser-tabs'
const w: any = typeof window === 'undefined' ? {} : window
const tell = (...a: any[]) => void (w.told ??= []).push(a)
const useMore = () => { const [o, set] = useState<any>({}); w.use = set; return o }
const pic = (c: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="720" height="1280"><rect width="720" height="1280" fill="${c}"/><circle cx="360" cy="600" r="200" fill="#fff"/></svg>`)}`
const people = [
  { id: 'a', name: 'Ana Lee', stories: [{ id: '1', src: pic('#2f6f8f'), alt: 'One', when: '2h', caption: 'First words', seen: true }, { id: '2', src: pic('#c8402f'), alt: 'Two', duration: 0.6 }, { id: '3', src: pic('#3f7a62'), alt: 'Three', seen: false }] },
  { id: 'n', name: 'Nobody', stories: [] },
  { id: 'b', name: 'Ben', stories: [{ src: pic('#7a4419'), alt: 'Four', seen: true }] },
]
export function Stories() {
  const o = useMore()
  return <><button id="elsewhere">x</button><GlassStoryViewer id="row" data-x="1" style={{ marginTop: 7 }} className="w-60" people={people as any} onSeen={(s, p) => tell('seen', p.id, s.id ?? 'src')} onPersonChange={(id) => tell('person', id)} onOpenChange={(open, d: any) => { tell('open', open, d.reason); if (w.halt) d.cancel() }} actions={(p, s) => <button id="act" onClick={() => tell('act', p.id, s.alt)}>Like {s.alt}</button>} {...o} /></>
}
export function Grad() {
  const o = useMore()
  w.parse = parseGradient; w.format = formatGradient
  const { panel, field, kids, ...r } = o
  const P: any = panel ? GlassGradientPanel : GlassGradientPicker
  const it = <P id="g" data-x="1" name="cover" onValueChange={(v: string) => tell('change', v)} onValueCommit={(v: string) => tell('commit', v)} {...(panel ? {} : { onOpenChange: (v: boolean) => tell('open', v) })} {...r} />
  return <div className="p-10"><form id="f" onSubmit={(e) => { e.preventDefault(); tell('sent', [...new FormData(e.currentTarget)].join()) }}>{field ? <GlassField><GlassFieldLabel>Poster</GlassFieldLabel>{it}</GlassField> : it}<button type="reset">Reset</button><button>Send</button></form></div>
}
const A = (id: string, more: any = {}) => ({ id, label: 'L ' + id, leading: <svg data-lead={id} width="16" height="16"><rect width="16" height="16" /></svg>, trailing: 't-' + id, content: <div>Story {id} <button>In {id}</button></div>, ...more })
export function Isle() {
  const o = useMore(); const { ids = ['x', 'y', 'z'], more = {}, ...r } = o
  return <div className="relative h-96 w-96"><input id="field" /><button id="under" className="absolute top-20 left-0 h-12 w-10" onClick={() => tell('under')}>u</button><GlassDynamicIsland id="isle" data-x="1" className="absolute inset-x-0 top-20 z-40" activities={ids.map((id: string) => A(id, more[id]))} onExpandedChange={(id) => tell('exp', id)} {...r} /></div>
}
export function Tabs() {
  const o = useMore(); const { list = ['Trip to Lisbon', 'Map'], ...r } = o
  const [tabs, setTabs] = useState<any[]>(list.map((l: string, i: number) => ({ value: 'v' + i, label: l })))
  const [tab, setTab] = useState<string | null>('v0'); const [n, setN] = useState(0)
  w.setTabs = setTabs
  return <div className="w-[600px] p-4"><GlassBrowserTabs id="bt" data-x="1" aria-label="Open pages" items={tabs} onItemsChange={setTabs} value={tab} onValueChange={(v) => { tell('value', v); setTab(v) }} onAdd={() => { const value = 'n' + n; setN(n + 1); setTabs((all) => [...all, { value, label: 'Untitled' }]); setTab(value) }} {...r}>
    {tabs.map((p) => <GlassBrowserTabsPanel key={p.value} value={p.value} keepMounted={r.keep}><input aria-label={'in ' + p.value} />{p.label}</GlassBrowserTabsPanel>)}
  </GlassBrowserTabs></div>
}
export function TabsOwn() {
  const o = useMore(); const { items = [], ...r } = o
  return <div className="w-[600px] p-4"><GlassBrowserTabs id="bt" aria-label="Own" defaultItems={[{ value: 'p', label: 'Pinned page', pinned: true, unsaved: true }, { value: 'l', label: 'Loads', loading: true }, { value: 'u', label: 'Unsaved one', unsaved: true }, { value: 'c', label: 'Stays', closable: false }, { value: 'long', label: 'A very long name of a page that cannot fit in its tab' }]} onItemsChange={(i) => tell('items', i.map((x) => x.value).join())} onValueChange={(v) => tell('value', v)} {...r} /></div>
}
