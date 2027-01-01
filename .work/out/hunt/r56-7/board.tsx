'use client'
import { useEffect, useState } from 'react'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassBattery } from '@/components/liquid-glass/glass-battery'
import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCandlestickChart } from '@/components/liquid-glass/glass-candlestick-chart'
import { GlassCommentThread, toCommentTree } from '@/components/liquid-glass/glass-comment-thread'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { GlassHeatmap } from '@/components/liquid-glass/glass-heatmap'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassSankeyChart } from '@/components/liquid-glass/glass-sankey-chart'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassStoryViewer } from '@/components/liquid-glass/glass-story-viewer'
import { GlassTabBar } from '@/components/liquid-glass/glass-tab-bar'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const W = globalThis as any
const log = (s: string) => (W.L ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
const Icon = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={d} /></svg>
const HOUSE = <Icon d="M4 11l8-7 8 7v9H4zM10 20v-6h4v6" />, TALK = <Icon d="M4 5h16v11H10l-5 4v-4H4z" />, SUN = <Icon d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2v3M12 19v3M2 12h3M19 12h3" />
const pic = (c: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="720" height="1280" viewBox="0 0 90 160"><path fill="${c}" d="M0 0h90v160H0z"/><circle cx="45" cy="80" r="22" fill="#fff"/></svg>`)}`
const ago = (m: number) => Date.now() - m * 60000
/** A neighbourhood that shares its sun, its tools and its quarrels: everything on it goes on by itself. */
const FOLK = [{ id: 'a', name: 'Ana', what: 'The bakery', n: 31 }, { id: 'b', name: 'Bakar', what: 'The garage', n: 12 }, { id: 'c', name: 'Cira', what: 'The garden', n: 54 }, { id: 'd', name: 'Dato', what: 'The choir', n: 8 }]
export const App = () => {
  const [tab, setTab] = useState('street')
  const [t, setT] = useState(0)
  const [live, setLive] = useState(true)
  const [follow, setFollow] = useState(['c'])
  const [tiles, setTiles] = useState(['clock', 'folk', 'tools', 'post', 'power'])
  const [sort, setSort] = useState('new')
  const [notes, setNotes] = useState<any[]>([{ id: '1', author: 'Ana', time: ago(90), body: 'Who took the long ladder?', likes: 3 }, { id: '2', parentId: '1', author: 'Bakar', time: ago(80), body: 'It is in the garage.', likes: 9 }, { id: '3', author: 'Cira', time: ago(300), body: 'The plum trees are free for all on Sunday.', likes: 12 }, { id: '4', author: 'Me', mine: true, time: ago(20), body: 'I have a drill, from Friday on.', likes: 0 }])
  const [done, setDone] = useState<string[]>([])
  useEffect(() => { if (!live) return; const i = setInterval(() => setT((x) => x + 1), 1000); return () => clearInterval(i) }, [live])
  W.news = (parentId?: string) => setNotes((n) => [{ id: 'z' + n.length, parentId, author: 'Dato', time: Date.now(), body: 'Singing at eight, as always. ' + n.length, likes: 0 }, ...n])
  W.gone = (id: string) => setNotes((n) => n.filter((x) => x.id !== id))
  W.stop = () => setLive(false)
  const people = [...FOLK].sort((x, y) => +follow.includes(y.id) - +follow.includes(x.id) || y.n - x.n)
  const sorted = [...notes].sort((a, b) => (sort === 'new' ? b.time - a.time : (b.likes ?? 0) - (a.likes ?? 0)))
  const prices = Array.from({ length: 18 + Math.floor(t / 3) }, (_, i) => { const a = (k: number) => 20 + 6 * Math.sin(k / 3); const last = i === 17 + Math.floor(t / 3); const o = a(i), c = last ? a(i) + Math.sin(t) * 1.5 : a(i + 1); return { h: new Date(Date.UTC(2027, 0, 1, i)).toISOString(), open: o, close: c, high: Math.max(o, c) + 0.8, low: Math.min(o, c) - 0.7 } })
  const sun = 40 + Math.round(12 * Math.sin(t / 3))
  const flows = [{ from: 'Roofs', to: 'Street', value: sun }, { from: 'Grid', to: 'Street', value: Math.max(0, 60 - sun) || null }, { from: 'Street', to: 'Homes', value: 35 }, { from: 'Street', to: 'Cars', value: 10 }, { from: 'Street', to: 'Battery', value: Math.max(0, sun - 45) || null }]
  const tile = (k: string) => k === 'clock' ? <GlassBentoTile key={k} title={<h2>Quiet from ten</h2>}><GlassAnalogClock size="md" variant="bare" seconds aria-label="Now" /></GlassBentoTile>
    : k === 'folk' ? <GlassBentoTile key={k} across={2} title={<h2>Who does what</h2>}><GlassItemGroup aria-label="People">{people.map((p) => <GlassItem key={p.id} media={<GlassAvatar name={p.name} size="sm" aria-hidden />} title={p.name} description={`${p.what}, ${p.n + (follow.includes(p.id) ? 1 : 0)}`} actions={<GlassFollowButton variant="soft" icon={null} className="w-24" aria-label={`Join ${p.what}`} label="Join" pressedLabel="Joined" undoLabel="Leave" pressed={follow.includes(p.id)} onPressedChange={async (on) => { log(`join ${p.id} ${on}`); setFollow((f) => (on ? [...f, p.id] : f.filter((x) => x !== p.id))); await wait(300); if (p.id === 'b') { setFollow((f) => f.filter((x) => x !== 'b')); throw new Error('full') } }} />} />)}</GlassItemGroup></GlassBentoTile>
    : k === 'tools' ? <GlassBentoTile key={k} title={<h2>Cargo bike</h2>} description="Stands at Ana’s"><GlassBattery size="lg" value={Math.max(0, 23 - t)} label="42 km" /></GlassBentoTile>
    : k === 'post' ? <GlassBentoTile key={k} title={<h2>Pictures</h2>}><GlassStoryViewer duration={3} people={FOLK.slice(0, 2).map((p, i) => ({ id: p.id, name: p.name, stories: [{ id: p.id + 1, alt: 'A dot', caption: p.what, src: pic(['#0f766e', '#b45309'][i]) }] }))} /></GlassBentoTile>
    : <GlassBentoTile key={k} title={<h2>First steps</h2>}><GlassOnboardingChecklist variant="bare" level={3} title="New here?" value={done} onValueChange={setDone} steps={[{ value: 'hi', label: 'Say hello', action: <GlassSoftButton onClick={() => { setTab('talk'); setDone((d) => [...d, 'hi']) }}>Write</GlassSoftButton> }, { value: 'join', label: 'Join something' }]} /></GlassBentoTile>
  return <div className="relative isolate min-h-dvh overflow-clip"><span aria-hidden className="absolute -top-20 left-[10%] -z-10 size-96 rounded-full bg-[#0a84ff]" /><span aria-hidden className="absolute top-[30rem] right-0 -z-10 size-[30rem] rounded-full bg-[#ff9f0a]" />
    <main className="mx-auto max-w-4xl space-y-5 p-4 pb-32"><h1 className="text-2xl font-semibold">Plum Street</h1>
      {tab === 'street' && <><GlassBentoGrid variant="glass" columns={3}>{tiles.map(tile)}</GlassBentoGrid><div className="flex gap-2"><GlassButton onClick={() => setTiles((x) => x.slice(1))}>Fewer</GlassButton><GlassButton onClick={() => setTiles(['power', 'clock', 'folk', 'tools', 'post'])}>All, other order</GlassButton></div></>}
      {tab === 'sun' && <><h2 className="font-semibold">Power an hour, ct</h2><GlassCandlestickChart aria-label="Power" data={prices} x="h" format={{ maximumFractionDigits: 1 }} onActiveChange={(i) => log('h ' + i)} /><h2 className="font-semibold">Where it goes now</h2><GlassSankeyChart aria-label="Now" data={flows} format={(v) => `${v} kW`} onActiveChange={(i) => log('f ' + i)} /><GlassHeatmap aria-label="Sun by roof" rows={['Ana', 'Bakar', 'Cira']} columns={['8', '10', '12', '14', '16']} data={[0, 1, 2].map((r) => [0, 1, 2, 3, 4].map((c) => Math.round(20 + 15 * Math.sin(t / 4 + r + c))))} tone="orange" onActiveChange={(i) => log('r ' + JSON.stringify(i))} /></>}
      {tab === 'talk' && <><div className="w-44"><GlassSelect label="First" value={sort} onValueChange={(v: any) => setSort(v)} options={[{ value: 'new', label: 'The newest' }, { value: 'liked', label: 'The most liked' }]} /></div><GlassCommentThread aria-label="Talk" className="max-w-lg" comments={toCommentTree(sorted)} onSend={async (body, to) => { await wait(500); setNotes((n) => [...n, { id: 'm' + n.length, parentId: to?.id, author: 'Me', mine: true, time: Date.now(), body }]) }} onLike={({ id }, liked) => { log(`like ${id} ${liked}`); setNotes((n) => n.map((x) => (x.id === id ? { ...x, liked, likes: (x.likes ?? 0) + (liked ? 1 : -1) } : x))) }} onEdit={async ({ id }, body) => { await wait(300); setNotes((n) => n.map((x) => (x.id === id ? { ...x, body, edited: true } : x))) }} onRemove={({ id }) => { setNotes((n) => n.filter((x) => x.id !== id)); toast('Gone') }} /></>}
    </main>
    <GlassTabBar aria-label="Parts" value={tab} onValueChange={setTab} items={[{ value: 'street', label: 'Street', icon: HOUSE }, { value: 'sun', label: 'Sun', icon: SUN }, { value: 'talk', label: 'Talk', icon: TALK }]} className="fixed bottom-6 left-1/2 z-20 -translate-x-1/2" /><GlassToaster /></div>
}
