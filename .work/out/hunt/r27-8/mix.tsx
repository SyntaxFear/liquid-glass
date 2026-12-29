import { useState } from 'react'
import { GlassItem, GlassItemGroup, GlassItemAction } from '@/components/liquid-glass/glass-item'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassMenu, GlassMenuTrigger, GlassMenuContent, GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassKanban } from '@/components/liquid-glass/glass-kanban'
import { GlassBrowserTabs, type GlassBrowserTab } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassAskButton } from '@/components/liquid-glass/glass-ask-button'
import { GlassDynamicIsland } from '@/components/liquid-glass/glass-dynamic-island'
const w = window as any
const sw = [{ label: 'Archive', icon: <b>A</b>, onSelect: () => {} }, { label: 'Delete', icon: <b>D</b>, tone: 'red' as const, onSelect: () => {} }]
const Rows = ({ s, sel, ...r }: any) => <GlassItemGroup aria-label="Rows" {...r}><GlassItem title="First" description="The jeep leaves at six" onClick={() => {}} selected={sel ? false : undefined} swipeActions={s} /><GlassItem title="Middle" meta="9:41" selected={sel ? true : undefined} onClick={() => {}} swipeActions={s} /><GlassItem title="Last" href="#x" actions={<GlassItemAction>Open</GlassItemAction>} selected={sel ? false : undefined} swipeActions={s} /></GlassItemGroup>
export const Items = () => <div className="grid grid-cols-3 gap-6">
  <Rows /><Rows s={sw} /><Rows sel s={sw} /><Rows variant="bare" /><Rows variant="bare" s={sw} /><GlassPanel className="p-1.5"><Rows variant="bare" s={sw} /></GlassPanel>
  <GlassCard className="p-1.5"><GlassItem title="Alone on a card" description="With words" onClick={() => {}} /></GlassCard><GlassItem title="Alone" className="rounded-[28px] bg-black/5" onClick={() => {}} swipeActions={sw} /><GlassItem title="Alone, plain" onClick={() => {}} /></div>
export const Tabs = () => {
  const [tabs, setTabs] = useState<GlassBrowserTab[]>(Array.from({ length: 9 }, (_, i) => ({ value: `${i}`, label: `Page ${i}` }))), [tab, setTab] = useState<string | null>('8')
  w.tabs = setTabs; w.tab = setTab
  return <><GlassBrowserTabs aria-label="Pages" items={tabs} onItemsChange={setTabs} value={tab} onValueChange={setTab} onAdd={() => {}} /><Board /></>
}
const Board = () => { const [n, count] = useState(6), [cards, set] = useState<any[]>([{ value: 'x', label: 'Card', column: 'a' }]); w.cols = count; return <GlassKanban aria-label="Board" columns={'abcdefgh'.split('').slice(0, n).map((value) => ({ value, label: `Column ${value}` }))} cards={cards} onCardsChange={set} className="h-60" /> }
export const Keys = () => {
  const [pin, set] = useState(''), [off, turn] = useState(false), [t, text] = useState('')
  const all = (v: string) => { set(v); if (v.length === 4) { turn(true); setTimeout(() => { turn(false); set('') }, 300) } }
  return <div className="flex flex-col gap-6"><output>{pin}</output><GlassNumberKeypad value={pin} onValueChange={all} maxLength={4} disabled={off} /><GlassCalculator /><GlassInput id="t" aria-label="Text" value={t} onValueChange={text} /><GlassVirtualKeyboard value={t} onValueChange={text} /></div>
}
/** The page says it is done before the answer is there, and takes it back. */
export const Ask = () => {
  const [done, set] = useState(false), [q, setQ] = useState(0)
  const p = { pendingLabel: 'Adding', successLabel: 'Added', errorLabel: 'Failed' }
  const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
  return <div className="flex flex-col items-start gap-3"><GlassAskButton {...p} label="Early yes" done={done} onAsk={async () => { set(true); await wait(500); set(false); return false }} />
    <GlassAskButton {...p} label="Toggle" done={q === 1} onAsk={async () => { await wait(300); setQ(1); setTimeout(() => setQ(0), 600) }} />
    <GlassAskButton {...p} label="Late yes" done={q === 5} onAsk={async () => { setQ(5); await wait(100); setQ(0); await wait(900) }} /></div>
}
export const Island = () => {
  const [n, set] = useState(1); w.island = set
  const A = { id: 'a', label: 'Timer', icon: <b>T</b>, leading: 'Timer', trailing: '4:21', content: <p>Four minutes to go</p> }, B = { id: 'b', label: 'Call', icon: <b>C</b>, leading: <b>C</b>, title: 'Ann', trailing: '0:12', content: <p>Ann is calling</p> }
  return <div className="relative h-80 overflow-hidden rounded-2xl"><div className="absolute inset-0 grid grid-cols-12 text-[13px] font-bold">{Array.from({ length: 240 }, (_, i) => <span key={i} style={{ background: ['#f43', '#3a6', '#38f', '#fc3', '#fff', '#222'][(i * 7) % 6] }}>word {i}</span>)}</div><div className="absolute inset-x-0 top-10 flex justify-center"><GlassDynamicIsland activities={(n === 0 ? [] : n === 1 ? [A] : [B, A]) as any} /></div></div>
}
