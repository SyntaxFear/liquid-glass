import { useState } from 'react'
import { GlassBrowserTabs, GlassBrowserTabsPanel, type GlassBrowserTab } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassTable, GlassTableBody, GlassTableRow, GlassTableCell } from '@/components/liquid-glass/glass-table'
const w = window as any
const say = (s: string) => (w.said ??= []).push(s)
const make = (n: number, k = 't') => Array.from({ length: n }, (_, i) => ({ value: k + i, label: `Chat ${i + 1}` }))
/** A support desk: a list of customers opens tabs; each has a note that stays; a message of a new one comes in. */
export function Desk() {
  const [tabs, setTabs] = useState<GlassBrowserTab[]>([{ value: 'inbox', label: 'Inbox', pinned: true }, ...make(2)])
  const [tab, setTab] = useState<string | null>('inbox')
  w.setTabs = setTabs; w.setTab = setTab; w.tabs = tabs; w.tab = tab
  const open = (i: number) => { const value = 't' + i; setTabs((all) => all.some((t) => t.value === value) ? all : [...all, { value, label: `Chat ${i + 1}` }]); setTab(value) }
  return <GlassPanel className="mx-auto flex max-w-3xl flex-col gap-3 p-3">
    <GlassBrowserTabs variant="plain" aria-label="Chats" items={tabs} onItemsChange={(n) => { say('items ' + n.map((x) => x.value)); setTabs(n) }} value={tab} onValueChange={(v) => { say('value ' + v); setTab(v) }} onClose={(t) => { if (t.value === 't1') return Promise.resolve(false) }}>
      {tabs.map((t) => <GlassBrowserTabsPanel key={t.value} value={t.value} keepMounted className="p-2">{t.value === 'inbox' ? <GlassTable><GlassTableBody>{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <GlassTableRow key={i}><GlassTableCell><button onClick={() => open(i)}>Open {i + 1}</button></GlassTableCell></GlassTableRow>)}</GlassTableBody></GlassTable> : <GlassTextarea aria-label={'Note ' + t.label} defaultValue="" />}</GlassBrowserTabsPanel>)}
    </GlassBrowserTabs>
  </GlassPanel>
}
export function Two() {
  return <div className="space-y-4"><GlassBrowserTabs aria-label="Left" defaultItems={make(4)} onAdd={() => {}} /><GlassDialog><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent className="w-96"><GlassDialogTitle>More</GlassDialogTitle><GlassBrowserTabs variant="plain" size="sm" aria-label="Right" defaultItems={make(5)} onAdd={() => {}}><GlassBrowserTabsPanel value="t1">One</GlassBrowserTabsPanel></GlassBrowserTabs></GlassDialogContent></GlassDialog></div>
}
