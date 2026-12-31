import { useState } from 'react'
import { GlassBrowserTabs, GlassBrowserTabsPanel, type GlassBrowserTab } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
const log = (s: any) => ((window as any).said ??= []).push(s)
export function Usage() {
  const [tabs, setTabs] = useState<GlassBrowserTab[]>([
    { value: 'trip', label: 'Trip to Lisbon' },
    { value: 'map', label: 'Map' },
  ])
  const [tab, setTab] = useState<string | null>('trip')
  return <GlassBrowserTabs
    aria-label="Open pages"
    items={tabs}
    onItemsChange={(x) => { log('i:' + x.map((t) => t.label).join()); setTabs(x) }}
    value={tab}
    onValueChange={(v) => { log('v:' + v); setTab(v) }}
    onAdd={() => {
      const value = crypto.randomUUID()
      setTabs((all) => [...all, { value, label: 'Untitled' }])
      setTab(value)
    }}
  >
    {tabs.map((page) => (
      <GlassBrowserTabsPanel key={page.value} value={page.value}>{page.label} words</GlassBrowserTabsPanel>
    ))}
  </GlassBrowserTabs>
}
// an editor: files, pinned, unsaved, asks
export function Editor() {
  const [tabs, setTabs] = useState<GlassBrowserTab[]>([
    { value: 'home', label: 'Home', pinned: true },
    { value: 'mail', label: 'Mail', pinned: true, closable: true, unsaved: true },
    { value: 'a.ts', label: 'a-very-long-name-of-a-file-that-is-cut.ts', icon: <svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="6" /></svg> },
    { value: 'b.ts', label: 'b.ts', unsaved: true },
    { value: 'c.ts', label: 'c.ts', loading: true, icon: <svg data-i="c" viewBox="0 0 16 16"><circle cx="8" cy="8" r="6" /></svg> },
    { value: 'd.ts', label: 'd.ts', closable: false },
  ])
  const [ask, setAsk] = useState<null | ((b: boolean) => void)>(null)
  return <><GlassBrowserTabs aria-label="Files" size="lg" items={tabs} onItemsChange={setTabs} defaultValue="b.ts" onValueChange={(v) => log('v:' + v)}
    labels={{ close: 'Schließen', unsaved: 'nicht gesichert', loading: 'lädt', closed: (l) => l + ' zu', moved: (l, p, t) => `${l} ${p}/${t}` }}
    onClose={(item) => item.unsaved ? new Promise<boolean>((yes) => setAsk(() => yes)) : true}>
    {tabs.map((t) => <GlassBrowserTabsPanel key={t.value} value={t.value} keepMounted><input aria-label={'in ' + t.label} /></GlassBrowserTabsPanel>)}
  </GlassBrowserTabs>
    <GlassDialog open={!!ask} onOpenChange={(o) => { if (!o) { ask?.(false); setAsk(null) } }}><GlassDialogContent><GlassDialogTitle>Discard?</GlassDialogTitle><GlassButton onClick={() => { ask?.(true); setAsk(null) }}>Discard</GlassButton><GlassButton onClick={() => { ask?.(false); setAsk(null) }}>Keep</GlassButton></GlassDialogContent></GlassDialog></>
}
export function Own() {
  const [n, set] = useState(1)
  const [items, setItems] = useState<GlassBrowserTab[]>([])
  return <><GlassBrowserTabs aria-label="Chats" items={items} onItemsChange={setItems} onValueChange={(v) => log('v:' + v)} onAdd={() => { set(n + 1); setTimeout(() => setItems((a) => [...a, { value: 'n' + n, label: 'Chat ' + n }]), 300) }}>{items.map((t) => <GlassBrowserTabsPanel key={t.value} value={t.value}>{t.label} here</GlassBrowserTabsPanel>)}</GlassBrowserTabs>{!items.length && <p>Nothing open</p>}</>
}
export function Keeps() {
  return <GlassBrowserTabs aria-label="Q" className="w-96" variant="plain" size="sm" sortable={false} defaultItems={[{ value: '1', label: 'One' }, { value: '2', label: 'Two' }, { value: '3', label: 'Three' }]} onItemsChange={(x) => log('i:' + x.map((t) => t.value).join())} onValueChange={(v) => log('v:' + v)}><GlassBrowserTabsPanel value="1">p1</GlassBrowserTabsPanel><GlassBrowserTabsPanel value="2">p2</GlassBrowserTabsPanel><GlassBrowserTabsPanel value="3">p3</GlassBrowserTabsPanel></GlassBrowserTabs>
}
export function Quotes() {
  const long = 'The oven went at six in the morning. We were open again by noon. '.repeat(5)
  return <div className="grid gap-4">
    <div className="grid gap-4 sm:grid-cols-3">
      <GlassTestimonial name="Ana Beridze" description="Bakery owner, Tbilisi" src="/people/ana.jpg" rating={5}>
        The oven went at six in the morning. We were open again by noon.
      </GlassTestimonial>
      <GlassTestimonial data-x="1" id="q2" name="Hana Mori" rating={4.5} lines={3} href="https://example.com/a" trailing="12 May 2026" description="Architect">{long}</GlassTestimonial>
      <GlassTestimonial name="Leo" avatar={null} variant="plate" ratingLabel={(v, m) => `${v} von ${m} Sternen`} rating={3} marks={false}>„Schön.“</GlassTestimonial>
    </div>
    <div className="rounded-3xl bg-[linear-gradient(120deg,#0a84ff,#ff375f)] p-8"><GlassTestimonial className="max-w-lg" size="lg" variant="glass" name="Mateo Silva" lines={2} moreLabel="Mehr" lessLabel="Weniger">{long}</GlassTestimonial></div>
    <div lang="de"><GlassTestimonial name="Grün" rating={null}>Hallo</GlassTestimonial></div>
  </div>
}
