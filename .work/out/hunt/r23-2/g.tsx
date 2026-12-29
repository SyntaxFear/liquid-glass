import { useEffect, useState, type ReactNode } from 'react'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassGanttChart } from '@/components/liquid-glass/glass-gantt-chart'
import { GlassNotificationBell, GlassNotificationCenter } from '@/components/liquid-glass/glass-notification-center'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassTiltCard, GlassTiltLayer } from '@/components/liquid-glass/glass-tilt-card'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'
import { GlassQuickLook, GlassQuickLookItem } from '@/components/liquid-glass/glass-quick-look'
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'
import { GlassCommentThread, toCommentTree } from '@/components/liquid-glass/glass-comment-thread'
import { GlassViewer360 } from '@/components/liquid-glass/glass-viewer-360'

const w = (typeof window === 'undefined' ? {} : window) as any
const useTick = (ms = 100) => { const [n, set] = useState(0); useEffect(() => { const t = setInterval(() => set((n) => n + 1), ms); return () => clearInterval(t) }, [ms]); w.ticks = n; return n }
const svg = (i: number) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300"><rect width="300" height="300" fill="hsl(${i * 30} 60% 60%)"/><text x="100" y="180" font-size="90">${i}</text></svg>`)}`

export const Tz = () => { useTick(); const [v, set] = useState<string | null>('Europe/Berlin'); w.v = v; return <GlassTimeZonePicker aria-label="Zone" zones={['Europe/Berlin', 'Asia/Tokyo', 'Asia/Kolkata', 'America/New_York', 'Europe/London', 'Asia/Tbilisi']} suggested={['local', 'Asia/Tokyo']} value={v} onValueChange={(z) => set(z)} /> }
export const TzAll = () => { useTick(); return <GlassTimeZonePicker aria-label="Zone" defaultValue="local" onValueChange={(z) => (w.v = z)} /> }
export const Calc = () => { useTick(); const [v, set] = useState<number | null>(0); w.v = v; return <GlassCalculator value={v} onValueChange={(n) => set(n)} labels={{ calculator: 'Sum' }} /> }
export const Book = () => { useTick(); const [v, set] = useState<string | null>(null); w.v = v; return <GlassBookingSlots aria-label="Visit" today="2026-10-10" slots={['2026-10-16T09:00:00', '2026-10-16T09:30:00', { value: '2026-10-17T10:00', disabled: true }, '2026-10-20T10:00', '2026-10-16T13:00', '2026-10-16T18:00', '2026-10-16T18:00', '2026-11-03T08:00']} value={v} onValueChange={(s) => set(s)} onMonthChange={() => {}} /> }
export const Eq = () => { useTick(); const [v, set] = useState([0, 0, 0]); w.v = v; return <GlassEqualizer aria-label="EQ" bands={['Bass', 'Mid', 'Treble']} value={[...v]} onValueChange={(n) => set(n)} onValueCommit={(n) => (w.commits = [...(w.commits ?? []), n])} /> }
export const Funnel = () => { useTick(); return <GlassFunnelChart aria-label="Shop" data={[{ label: 'Visited', value: 12480 }, { label: 'Added', value: 3120 }, { label: 'Bought', value: 0 }]} format={(n: number) => `${n}`} onActiveChange={(i) => (w.active = i)} /> }
export const Gantt = () => { useTick(); const [t, set] = useState([{ value: 'roof', label: 'Roof', start: '2026-10-12', end: '2026-10-16', progress: 60 }, { value: 'walls', label: 'Walls', start: '2026-10-19', end: '2026-10-23', after: 'roof' }]); w.v = t; return <GlassGanttChart aria-label="House" tasks={t.map((x) => ({ ...x }))} onTasksChange={(n) => set(n as any)} /> }
const NEWS = [{ id: 'a', group: 'Mail', title: 'A mail', time: '2026-01-01T10:00:00Z' }, { id: 'b', group: 'Mail', title: 'B mail' }, { id: 'c', group: 'Days', title: 'C day' }, { id: 'd', group: 'Days', title: 'D day', onSelect: () => {} }]
export const News = () => { useTick(); const [t, set] = useState<any[]>(NEWS); w.v = t.map((x) => x.id + (x.read ? 'r' : '')).join(); return <GlassNotificationCenter items={t.map((x) => ({ ...x }))} onItemsChange={(n) => set([...n])} /> }
export const Bell = () => { useTick(); const [t, set] = useState<any[]>(NEWS); w.v = t.map((x) => x.id + (x.read ? 'r' : '')).join(); return <div className="flex justify-end"><GlassNotificationBell items={t.map((x) => ({ ...x }))} onItemsChange={(n) => set([...n])} /></div> }
export const Like = () => { useTick(); const [on, set] = useState(false); w.v = on; return <GlassLikeButton count={128} pressed={on} onPressedChange={(n) => set(n)} countLabel={(n) => `${n} hearts`} icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="8" /></svg>} /> }
export const Tilt = () => { useTick(); return <GlassTiltCard className="w-72 p-6" style={{ marginTop: 20 }}><GlassTiltLayer>Up</GlassTiltLayer><input aria-label="name" /></GlassTiltCard> }
export const Rec = () => { const n = useTick(); return <GlassReceipt title="Shop" items={[{ id: 'a', title: 'Mug', price: 24, quantity: 2 }]} adjustments={[{ label: 'Tax', amount: 0.1 + 0.2 }]} details={[{ label: 'Order', value: 'NP-1', copy: true }]} code="https://x.example/r/1">{n >= 0 && 'Thanks'}</GlassReceipt> }
export const Look = () => { useTick(); return <GlassQuickLook files={[{ name: 'a.svg', src: svg(1), size: 0 }, { name: 'b.txt', src: 'data:text/plain,hello there' }, { name: 'a very long name of a file without any end to it whatsoever.zip', size: 3e9, src: 'https://x.invalid/a.zip' }]} onIndexChange={(i) => (w.v = i)}><div className="flex"><GlassQuickLookItem index={0} /><GlassQuickLookItem index={1} /><GlassQuickLookItem index={2} /></div></GlassQuickLook> }
export const Sign = () => { useTick(); return <GlassSignInButtons onSignIn={(v) => { w.n = (w.n ?? 0) + 1; return new Promise((_, no) => setTimeout(() => no(new Error('x')), 500)) }} errorLabel={(e) => <b>Failed</b>}><GlassSignInButton value="a" icon={<i>i</i>}>With A</GlassSignInButton><GlassSignInButton value="b">With B</GlassSignInButton></GlassSignInButtons> }
export const Talk = () => { useTick(); const [list, set] = useState<any[]>([{ id: '1', parentId: null, author: 'Ada', body: 'One', time: '2026-01-01T10:00:00Z', mine: true, likes: 2 }, { id: '2', parentId: '1', author: 'Bo', body: 'Two', time: '2026-01-02T10:00:00Z', likes: 0 }]); return <GlassCommentThread aria-label="Comments" comments={toCommentTree(list)} onSend={async (body, to) => { await new Promise((r) => setTimeout(r, 200)); set((l) => [...l, { id: String(l.length + 1), parentId: to?.id ?? null, author: 'Me', body, mine: true, time: new Date().toISOString() }]) }} onLike={(c, liked) => set((l) => l.map((x) => x.id === c.id ? { ...x, liked, likes: x.likes + (liked ? 1 : -1) } : x))} onEdit={(c, body) => set((l) => l.map((x) => x.id === c.id ? { ...x, body, edited: true } : x))} onRemove={(c) => set((l) => l.filter((x) => x.id !== c.id))} /> }
export const View = () => { useTick(); const [v, set] = useState(0); w.v = v; return <GlassViewer360 alt="Chair" className="w-72" images={Array.from({ length: 12 }, (_, i) => svg(i))} value={v} onValueChange={(n) => set(n)} onValueCommit={(n) => (w.commits = [...(w.commits ?? []), n])} /> }
