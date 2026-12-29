import { useEffect, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Mail01Icon } from '@hugeicons/core-free-icons'
import { GlassBrowserTabs, GlassBrowserTabsPanel, type GlassBrowserTab } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
const w = globalThis as any, icon = <HugeiconsIcon icon={Mail01Icon} />
const say = (x: string) => (w.said = [...(w.said ?? []), x])
export function Usage() {
  const [tabs, setTabs] = useState<GlassBrowserTab[]>([{ value: 'trip', label: 'Trip to Lisbon' }, { value: 'map', label: 'Map' }])
  const [tab, setTab] = useState<string | null>('trip')
  w.tabs = tabs; w.setTabs = setTabs; w.tab = tab
  return (
    <GlassBrowserTabs aria-label="Open pages" items={tabs} onItemsChange={setTabs} value={tab} onValueChange={setTab}
      onAdd={() => { const value = Math.random().toString(36); setTabs((all) => [...all, { value, label: 'Untitled' }]); setTab(value) }}>
      {tabs.map((page) => <GlassBrowserTabsPanel key={page.value} value={page.value}><GlassInput aria-label="Title" value={page.label} onValueChange={(label) => setTabs((all) => all.map((x) => (x.value === page.value ? { ...x, label, unsaved: true } : x)))} /></GlassBrowserTabsPanel>)}
    </GlassBrowserTabs>
  )
}
export function Asks() {
  const [ask, setAsk] = useState<null | ((x: boolean) => void)>(null)
  const done = (x: boolean) => { ask?.(x); setAsk(null) }
  return (
    <div>
      <GlassBrowserTabs aria-label="Files" defaultItems={[{ value: 'a', label: 'a.ts', unsaved: true }, { value: 'b', label: 'b.ts' }, { value: 'c', label: 'c.ts' }]} onClose={(i) => i.unsaved ? new Promise<boolean>((r) => setAsk(() => r)) : true}>
        {['a', 'b', 'c'].map((x) => <GlassBrowserTabsPanel key={x} value={x} keepMounted><GlassInput aria-label={'in ' + x} /></GlassBrowserTabsPanel>)}
      </GlassBrowserTabs>
      <GlassDialog open={!!ask} onOpenChange={(o) => !o && done(false)}><GlassDialogContent><GlassDialogTitle>Save?</GlassDialogTitle><GlassButton onClick={() => done(true)}>Discard</GlassButton></GlassDialogContent></GlassDialog>
    </div>
  )
}
export function Loads() {
  const [t, setT] = useState<GlassBrowserTab[]>([])
  useEffect(() => { const x = setTimeout(() => setT(Array.from({ length: 12 }, (_, i) => ({ value: 'v' + i, label: 'Page number ' + i, pinned: i > 9, icon }))), 400); return () => clearTimeout(x) }, [])
  w.setTabs = setT
  return <><GlassBrowserTabs aria-label="One" items={t} onItemsChange={setT} onAdd={() => setT((a) => [...a, { value: 'n' + a.length, label: 'New' }])} /><GlassBrowserTabs aria-label="Two" className="mt-3 w-80" size="sm" items={t} onItemsChange={setT} /></>
}
export function Radial() {
  const [ask, setAsk] = useState(false); const [n, setN] = useState(3)
  w.setN = setN
  return (
    <div className="flex h-[600px] items-center justify-center">
      <GlassRadialMenu label="Add" items={[{ label: 'Photo', icon, onSelect: () => say('photo') }, { label: 'Note', icon, onSelect: () => setAsk(true) }, { label: 'Place', icon, onSelect: () => say('place') }, { label: 'Four', icon }, { label: 'Five', icon }].slice(0, n)} />
      <div className="fixed right-4 bottom-4"><GlassRadialMenu label="Corner" items={[{ label: 'Photo', icon, onSelect: () => say('cphoto') }, { label: 'Note', icon }, { label: 'Place', icon }]} /></div>
      <GlassDialog open={ask} onOpenChange={setAsk}><GlassDialogContent><GlassDialogTitle>Write</GlassDialogTitle><GlassInput aria-label="Note" /></GlassDialogContent></GlassDialog>
    </div>
  )
}
export function RadialIn() { return <div className="flex h-60 items-center justify-center"><GlassRadialMenu label="Add" size="md" items={[{ label: 'Photo', icon, onSelect: () => say('photo') }, { label: 'Note', icon }, { label: 'Place', icon }]} /></div> }
