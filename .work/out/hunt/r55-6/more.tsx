'use client'
import { useEffect, useRef, useState } from 'react'
import { GlassBrowserTabs, GlassBrowserTabsPanel, type GlassBrowserTab } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { createVirtualListController, GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'
const W = globalThis as any, log = (s: string) => (W.L ??= []).push(s)
/** A neighbourhood's board: a tab per street, pages that load and then take their name, a menu that goes to one out of sight, a talk in each. */
const STREETS = ['Mill Lane', 'Harbour Street', 'Church Hill', 'Station Road', 'Long Acre', 'Orchard Way', 'Quay Side', 'Tower Green', 'Well Close']
type Msg = { id: number; text: string; mine?: boolean }
const Talk = ({ street }: { street: string }) => {
  const [msgs, setMsgs] = useState<Msg[]>(() => Array.from({ length: 300 }, (_, i) => ({ id: i, text: i % 5 ? `${street}: message ${i + 1}` : `${street}: message ${i + 1}, a long one about the bins, which were not taken on Monday, nor on Tuesday, and about the lamp by the gate that has been out since the storm.` })))
  const [text, setText] = useState(''), [list] = useState(createVirtualListController), first = useRef(-1)
  useEffect(() => list.scrollTo(msgs.length - 1, { align: 'end' }), [msgs.length, list])
  return <div className="space-y-3 pt-4"><GlassVirtualList aria-label={`Talk in ${street}`} items={msgs} itemKey={(m) => m.id} controller={list} estimatedSize={60} className="h-80">{(m) => <div className={`flex p-1.5 ${m.mine ? 'justify-end' : ''}`}><p className="max-w-[75%] rounded-2xl bg-current/10 px-3.5 py-2 text-[15px]">{m.text}</p></div>}</GlassVirtualList>
    <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); if (!text) return; setMsgs((a) => [...a, { id: 1000 + a.length, text, mine: true }]); setText(''); setTimeout(() => setMsgs((a) => [...a, { id: 2000 + a.length, text: 'Thank you, I will look. '.repeat(8) }]), 500) }}><GlassInput aria-label="Message" value={text} onChange={(e: any) => setText(e.target.value)} className="min-w-0 flex-1" /><GlassSoftButton type="submit" size="lg">Send</GlassSoftButton><GlassSoftButton size="lg" onClick={() => setMsgs((a) => [...Array.from({ length: 50 }, () => ({ id: first.current--, text: 'An older one' })), ...a.slice()])}>Older</GlassSoftButton></form></div>
}
export const Streets = () => {
  const [tabs, setTabs] = useState<GlassBrowserTab[]>([{ value: 'home', label: 'Home', icon: <span>⌂</span>, pinned: true }]), [tab, setTab] = useState<string | null>('home')
  const openOne = (s: string) => { if (!tabs.some((t) => t.value === s)) { setTabs((a) => [...a, { value: s, label: 'Loading', loading: true }]); setTimeout(() => setTabs((a) => a.map((t) => (t.value === s ? { ...t, label: s, loading: false } : t))), 700) } setTab(s) }
  return <GlassPanel className="p-4"><div className="flex items-center gap-2"><GlassBrowserTabs variant="plain" aria-label="Streets" className="min-w-0 flex-1" items={tabs} onItemsChange={(t) => { log(t.map((x) => x.value).join()); setTabs(t) }} value={tab} onValueChange={(v) => { log('tab ' + v); setTab(v) }} /><GlassMenu><GlassMenuTrigger>All</GlassMenuTrigger><GlassMenuContent align="end">{STREETS.map((s) => <GlassMenuItem key={s} onSelect={() => openOne(s)}>{s}</GlassMenuItem>)}</GlassMenuContent></GlassMenu></div>
    <div key={tab ?? ''}>{tab === 'home' ? <p className="pt-4">Choose a street.</p> : tab && <Talk street={tab} />}</div></GlassPanel>
}
