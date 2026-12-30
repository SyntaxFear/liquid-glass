import { useState } from 'react'
import { GlassActivityFeed, type GlassActivityEntry } from '@/components/liquid-glass/glass-activity-feed'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassCard } from '@/components/liquid-glass/glass-card'
const say = (x: unknown) => void ((window as any).said ??= []).push(x)
const T = Date.UTC(2026, 9, 16, 12), p = (name: string, href?: string) => ({ name, href })
const five = ['Ana Beridze', 'Kwame Mensah', 'Yuki Ono', 'Lena Vogt', 'Mina Sato'].map((n) => p(n, '#' + n[0]))
const heart = <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21 3 11a5 5 0 0 1 9-5 5 5 0 0 1 9 5z" /></svg>
const items: GlassActivityEntry[] = [
  { id: '1', people: five, action: <>liked <a href="#plan" className="underline">Harbour plan</a></>, time: T, icon: heart, tone: 'red', unread: true },
  { id: '2', people: [p('Yuki Ono')], action: 'asks to come in', time: T - 36e5, body: <div className="flex gap-2"><GlassButton size="sm" onClick={() => say('yes')}>Accept</GlassButton><GlassButton size="sm" onClick={() => say('no')}>Decline</GlassButton></div> },
  { id: '3', people: [p('Lena')], action: 'turned it on', time: T - 40e5, body: <Switch label="Tell" onChange={(v) => say("sw" + v)} /> },
  { id: '4', people: [p('Kwame')], action: 'Donaudampfschifffahrtsgesellschaftskapitaensmuetzenabzeichen'.repeat(2), time: T - 9e7, body: 'Donaudampfschifffahrtsgesellschaftskapitaen'.repeat(3) },
  { id: '5', people: [p('Mina')], action: null, time: T - 9.1e7, body: '' },
  { id: '6', people: [p('Mina')], action: 0, icon: 0, body: 0 },
  { id: '7', people: [], action: ({ count }) => <>The plan was changed {count} time</>, time: T - 9.2e7, body: <GlassInput aria-label="Reply" placeholder="Reply" /> },
  { id: '8', people: [p('Ana')], action: 'wrote', time: T - 9.3e7, body: <GlassCard className="p-3">A card</GlassCard>, icon: '3' },
]
export function Slots() { return <div className="p-4 text-neutral-900 dark:text-white"><GlassActivityFeed aria-label="Activity" items={items} onLoadMore={() => say('more')} /></div> }
export function Hold() {
  const [list, set] = useState(items.slice(1)), [n, setN] = useState(0)
  return <div className="p-4 text-neutral-900 dark:text-white"><button id="add" onClick={() => { set([{ id: 'n' + n, people: [p('New ' + n)], action: 'came', time: T }, ...list]); setN(n + 1) }}>add</button>
    <div id="box" className="h-72 overflow-y-auto border p-4"><GlassActivityFeed aria-label="Activity" hold items={list} /></div></div>
}
