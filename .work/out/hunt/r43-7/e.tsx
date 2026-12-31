import { useRef, useState } from 'react'
import { GlassActivityFeed, type GlassActivityEntry } from '@/components/liquid-glass/glass-activity-feed'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { Glyph } from '@/components/liquid-glass/glass-parts'
const w = (typeof window === 'undefined' ? {} : window) as any
const log = (name: string) => (...v: unknown[]) => void (w[name] = [...(w[name] ?? []), v])
const P = ['Ana Beridze', 'Yuki Ono', 'Mateo Silva', 'Lea Roth', 'Tom Hill'].map((name) => ({ name, href: name.startsWith('Y') ? '#yuki' : undefined }))
const now = Date.now(), H = 3600e3
const items: GlassActivityEntry[] = [
  { id: '9', people: [P[1]], action: <>moved <a href="#b">Boat list</a> to Done</>, time: now - 60e3, icon: <Glyph name="check" />, tone: 'green', unread: true },
  { id: '8', people: P.slice(0, 2), action: 'liked Harbour plan', group: 'like', time: new Date(now - H) }, { id: '7', people: P.slice(1, 5), action: 'liked Harbour plan', group: 'like', time: now - 2 * H, unread: true },
  { id: '6', people: P.slice(0, 3), action: ({ who, count }) => <>{who} haben {count} Fotos hinzugefügt</>, group: 'p', time: new Date(now - 26 * H).toISOString(), body: 'A quiet line of words' }, { id: '5', people: P.slice(0, 1), action: 'x', group: 'p', time: now - 27 * H },
  { id: '4', people: [P[3]], action: 'has no time', body: <GlassButton size="sm">Answer</GlassButton>, icon: <Glyph name="search" /> }, { id: '3', people: [{ name: 'Old One', src: '/none.jpg' }], action: 'began', time: '2024-02-29' }]
export const Feed = () => { const [o, set] = useState<any>({}); const [l, sl] = useState(items); w.set = set; w.add = (n: number) => sl((a) => [...Array.from({ length: n }, (_, i) => ({ id: `n${a.length + i}`, people: [P[4]], action: `new ${a.length + i}`, time: Date.now() })), ...a]); w.items = sl
  return <GlassActivityFeed aria-label="Activity" id="feed" data-k="z" items={l} {...o} onLoadMore={o.more ? () => { log('more')(); return new Promise<void>((r) => setTimeout(() => { sl((a) => [...a, { id: 'old', people: [P[0]], action: 'older', time: '2023-01-01' }]); r() }, 300)) } : undefined} /> }
export const FeedVar = () => <div className="flex flex-col gap-6">{(['sm', 'lg'] as const).map((s) => <GlassActivityFeed key={s} size={s} aria-label={s} items={items.slice(0, 5)} groupByDay={s === 'sm'} onLoadMore={() => {}} />)}</div>
const d = [{ label: 'Opened the page', value: 12400 }, { label: 'Picked dates', value: 5180.4, tone: 'orange' as const }, { label: 'Paid', value: null }, { label: 'Booked', value: 1240, color: '#7e22ce' }]
export const Funnel = () => { const [o, set] = useState<any>({}); w.set = set; const ref = useRef<any>(null); w.ref = ref
  return <GlassFunnelChart ref={ref} aria-label="Way" id="fun" data-k="z" data={d} onActiveChange={log('act')} {...o} /> }
export const FunnelVar = () => <div className="flex flex-col gap-6"><GlassFunnelChart aria-label="a" data={d} tone="green" defaultActive={1} format={{ maximumFractionDigits: 0 }} /><GlassFunnelChart aria-label="b" data={d} color="#db2777" height={150} shares={false} format={(v) => `${Math.round(v)} P`} defaultActive={0} /><GlassFunnelChart aria-label="c" data={[]} empty={<b>None at all</b>} /></div>
