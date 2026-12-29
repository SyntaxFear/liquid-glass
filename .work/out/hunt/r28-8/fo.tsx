import { useState } from 'react'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'
import { GlassNotificationCenter } from '@/components/liquid-glass/glass-notification-center'
import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'
import { GlassShoppingCart } from '@/components/liquid-glass/glass-shopping-cart'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassSortableList } from '@/components/liquid-glass/glass-sortable-list'
import { GlassWorldClock } from '@/components/liquid-glass/glass-world-clock'
const w = window as any
const N = ['alpha', 'bravo', 'carol', 'delta', 'echo']
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
export const Items = () => { const [a, set] = useState(N); w.drop = (n: string) => set((x) => x.filter((y) => y !== n)); w.first = (n: string) => set((x) => [n, ...x.filter((y) => y !== n)]); return <GlassItemGroup aria-label="Tasks">{a.map((n) => <GlassItem key={n} title={n} onClick={() => {}} actions={<GlassSoftButton aria-label={'done ' + n} onClick={() => w.drop(n)}>Done</GlassSoftButton>} swipeActions={[{ label: 'Pin', onSelect: () => w.first(n) }, { label: 'Delete', tone: 'red', onSelect: () => w.drop(n) }, { label: 'Slow', onSelect: async () => { await wait(300); w.drop(n) } }]} />)}</GlassItemGroup> }
export const Two = () => { const [done, set] = useState<string[]>(['echo']); const flip = (n: string) => set((d) => d.includes(n) ? d.filter((x) => x !== n) : [n, ...d]); const L = ({ of, label }: any) => null; void L; const part = (list: string[], label: string) => <section><h3>{label}</h3><GlassItemGroup aria-label={label}>{list.map((n) => <GlassItem key={n} title={n} onClick={() => flip(n)} />)}</GlassItemGroup></section>; return <div>{part(N.filter((n) => !done.includes(n)), 'Open')}{part(done, 'Done')}</div> }
export const Cart = () => { const [a, set] = useState<any[]>(N.map((n, i) => ({ id: n, title: n, price: 5 + i, quantity: 1 }))); w.drop = (n: string) => set((x) => x.filter((y) => y.id !== n)); return <GlassShoppingCart items={a} onRemove={(id) => w.drop(id)} onQuantityChange={(id, q) => set((x) => x.map((y) => y.id === id ? { ...y, quantity: q } : y))} onCheckout={() => {}} /> }
const news = N.map((n, i) => ({ id: n, group: i < 3 ? 'Mail' : 'Web', title: n, description: 'about ' + n, time: 1e12 + i }))
export const News = () => { const [a, set] = useState<any[]>(news); w.drop = (n: string) => set((x) => x.filter((y) => y.id !== n)); return <GlassNotificationCenter items={a} onItemsChange={set as any} maxVisible={2} /> }
export const Clock = () => { const [a, set] = useState([{ timeZone: 'America/New_York' }, { timeZone: 'Europe/Lisbon' }, { timeZone: 'Asia/Tokyo' }]); return <GlassWorldClock aria-label="Offices" cities={a} onRemove={(g: any) => set((x) => x.filter((c) => c !== g))} /> }
export const Board = () => { const [a, set] = useState(N.map((n, i) => ({ id: n, name: n, score: 500 - i * 50, onSelect: () => {} }))); w.score = (id: string, score: number) => set((x) => x.map((y) => y.id === id ? { ...y, score } : y)); w.drop = (n: string) => set((x) => x.filter((y) => y.id !== n)); return <GlassLeaderboard aria-label="Week" podium max={4} items={a} /> }
export const Songs = () => { const [a, set] = useState(N.map((n) => ({ id: n, title: n, artist: 'x', src: '', duration: 60 }))); w.drop = (n: string) => set((x) => x.filter((y) => y.id !== n)); w.first = (n: string) => set((x) => [...x.filter((y) => y.id === n), ...x.filter((y) => y.id !== n)]); return <GlassPlaylist tracks={a} title="Mix" /> }
export const Sort = () => { const [a, set] = useState(N.map((n) => ({ id: n, name: n }))); w.drop = (n: string) => set((x) => x.filter((y) => y.id !== n)); return <GlassSortableList aria-label="Order" items={a as any} onItemsChange={set as any} renderItem={(it: any) => <GlassItem title={it.name} actions={<GlassSoftButton aria-label={'remove ' + it.id} onClick={() => w.drop(it.id)}>x</GlassSoftButton>} />} /> }
