import { useEffect, useState } from 'react'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCascader, type GlassCascaderOption } from '@/components/liquid-glass/glass-cascader'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFooter, GlassFooterActions, GlassFooterBrand, GlassFooterEnd, GlassFooterGroup, GlassFooterLink, GlassFooterLinks } from '@/components/liquid-glass/glass-footer'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassItem } from '@/components/liquid-glass/glass-item'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassViewer360 } from '@/components/liquid-glass/glass-viewer-360'
import { createVirtualListController, GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'

const w = (typeof window === 'undefined' ? {} : window) as any
const log = (n: string, v: unknown) => void (w['L' + n] = [...(w['L' + n] ?? []), v])
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))

export const Code = () => {
  const [text, setText] = useState('{\n  "radius": 12\n}')
  let problems: { line: number; message: string }[] = []
  try { JSON.parse(text) } catch (e) { problems = [{ line: 1, message: String((e as Error).message) }] }
  w.text = text
  return (
    <form onSubmit={(e) => { e.preventDefault(); log('sent', [...new FormData(e.currentTarget)]) }}>
      <GlassCodeEditor title="theme.json" lang="json" name="theme" value={text} onValueChange={setText} problems={problems} />
      <button type="button" onClick={() => { try { setText(JSON.stringify(JSON.parse(text), null, 2)) } catch {} }}>Format</button>
      <GlassCodeEditor aria-label="Query" name="query" lang="sql" rows={6} defaultValue="" placeholder="select 1" />
      <button>Send</button><button type="reset">Reset</button>
    </form>
  )
}
export const CodeDialog = () => (
  <GlassDialog><GlassDialogTrigger asChild><GlassButton>Edit</GlassButton></GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Edit</GlassDialogTitle><GlassCodeEditor aria-label="Code" lang="ts" defaultValue={'const a = 1\n'.repeat(60)} maxRows={8} /></GlassDialogContent></GlassDialog>
)
export const Gauges = () => {
  const [v, setV] = useState<number | null>(null)
  w.setV = setV
  const zones = [{ from: 0, label: 'Low', tone: 'green' as const }, { from: 60, label: 'Busy', tone: 'orange' as const }, { from: 85, label: 'High', tone: 'red' as const }]
  return <div className="flex gap-6"><GlassGauge label="Processor" value={v} zones={zones} target={80} showRange format={(x) => `${Math.round(x)}%`} /><GlassGauge size="lg" label="Money" value={v === null ? null : v * 12345.678} max={2e6} format={{ style: 'currency', currency: 'EUR' }} /><GlassGauge size="sm" tube={false} aria-label="Plain" value={v} /></div>
}
export const Foot = () => {
  const [n, setN] = useState(0)
  return (
    <div className="flex min-h-dvh flex-col"><main className="p-4"><button onClick={() => setN(n + 1)}>n{n}</button></main>
      <GlassFooter className="mt-auto">
        <GlassFooterBrand href="#/" description="Slow travel, since 2014.">Wayfare</GlassFooterBrand>
        <GlassFooterLinks>{['Company', 'Help', 'Places'].map((t) => <GlassFooterGroup key={t} title={t}>{['About', 'Jobs', 'Press'].map((l) => <GlassFooterLink key={l} href={`#/${t}/${l}`} current={l === 'Jobs' && t === 'Company'}>{l}</GlassFooterLink>)}</GlassFooterGroup>)}</GlassFooterLinks>
        <GlassFooterEnd>© {2026} Wayfare<GlassFooterLink href="#/terms">Terms</GlassFooterLink><GlassFooterActions><GlassSoftButton>English</GlassSoftButton></GlassFooterActions></GlassFooterEnd>
      </GlassFooter></div>
  )
}
const photo = (i: number) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><rect width="200" height="200" fill="hsl(${i * 10} 70% 60%)"/><text x="60" y="110" font-size="50">${i}</text></svg>`)}`
const photos = Array.from({ length: 36 }, (_, i) => photo(i))
export const View = () => {
  const [v, setV] = useState(0)
  w.v = v
  return <div className="w-80"><GlassViewer360 images={photos} alt="A chair" value={v} onValueChange={setV} onValueCommit={(x) => log('commit', x)} /><div className="flex gap-1">{[0, 90, 180, 270].map((a) => <button key={a} onClick={() => setV(a)}>at{a}</button>)}</div></div>
}
const free = (month: string) => Array.from({ length: 28 }, (_, d) => d + 1).filter((d) => d % 3 === 0).flatMap((d) => ['09:00', '09:30', '14:00', '18:30'].map((t, i) => ({ value: `${month}-${String(d).padStart(2, '0')}T${t}`, disabled: i === 1 })))
export const Book = () => {
  const [slots, setSlots] = useState(free('2026-10'))
  const [loading, setLoading] = useState(false)
  const [slot, setSlot] = useState<string | null>(null)
  w.slot = slot
  return (
    <form onSubmit={(e) => { e.preventDefault(); log('sent', [...new FormData(e.currentTarget)]) }}>
      <GlassField name="visit"><GlassFieldLabel>Visit</GlassFieldLabel>
        <GlassBookingSlots required today="2026-10-02" min="2026-10-02" slots={slots} loading={loading} value={slot} onValueChange={(v) => { log('slot', v); setSlot(v) }} onMonthChange={async (m) => { log('month', m); if (slots.some((s) => s.value.startsWith(m))) return; setLoading(true); await wait(500); setSlots((s) => [...s, ...free(m)]); setLoading(false) }}>Lisbon time</GlassBookingSlots>
        <GlassFieldError match="valueMissing">Choose a time.</GlassFieldError></GlassField>
      <button>Send</button>
    </form>
  )
}
const world: GlassCascaderOption[] = [{ value: 'eu', label: 'Europe', children: [] }, { value: 'as', label: 'Asia', children: [] }, { value: 'moon', label: 'Moon' }]
const names: Record<string, [string, string][]> = { eu: [['pt', 'Portugal'], ['ge', 'Georgia']], as: [['jp', 'Japan']], pt: [['lis', 'Lisbon'], ['opo', 'Porto']], ge: [['tbs', 'Tbilisi']], jp: [['tyo', 'Tokyo']] }
export const Places = () => {
  const [v, setV] = useState<string[] | null>(['eu', 'pt', 'lis'])
  w.way = v
  return (
    <form onSubmit={(e) => { e.preventDefault(); log('sent', [...new FormData(e.currentTarget)]) }} className="flex gap-2">
      <GlassCascader aria-label="Place" name="place" search="Find" options={world} value={v} onValueChange={(n, o) => { log('way', o.map((x) => x.label).join('/')); setV(n) }} loadChildren={async (o) => { log('load', o.value); await wait(250); return (names[o.value] ?? []).map(([value, label]) => ({ value, label, children: names[value] ? [] : undefined })) }} />
      <GlassInput aria-label="Beside" /><button>Send</button>
    </form>
  )
}
export const Rows = () => {
  const all = Array.from({ length: 500 }, (_, i) => ({ id: i, name: `Order ${i}` }))
  const [q, setQ] = useState('')
  const [gone, setGone] = useState<number[]>([])
  const [list] = useState(() => createVirtualListController())
  useEffect(() => list.scrollTo(0, { align: 'start' }), [q, list])
  const items = all.filter((x) => x.name.includes(q) && !gone.includes(x.id))
  return (
    <div className="max-w-sm"><GlassInput aria-label="Search" value={q} onValueChange={setQ} /><button onClick={() => list.scrollTo(300, { align: 'center' })}>to300</button>
      <GlassVirtualList aria-label="Orders" items={items} itemKey={(x) => x.id} controller={list} className="h-96">{(x) => <GlassItem title={x.name} actions={<GlassSoftButton onClick={() => setGone((g) => [...g, x.id])}>Remove</GlassSoftButton>} />}</GlassVirtualList><output id="n">{items.length}</output></div>
  )
}
export const More = () => {
  const [items, setItems] = useState<number[]>([])
  const [page, setPage] = useState(0)
  return <GlassVirtualList aria-label="Feed" className="h-80 max-w-sm" items={items} onReachEnd={page < 4 ? async () => { log('ask', page); await wait(200); setItems((x) => [...x, ...Array.from({ length: 20 }, (_, i) => x.length + i)]); setPage((p) => p + 1) } : undefined}>{(x) => <div className="p-3">Post {x}</div>}</GlassVirtualList>
}
export const Likes = () => {
  const [a, setA] = useState({ liked: false, likes: 999 })
  return (
    <div className="flex items-center gap-2">
      <GlassLikeButton label="Like A" count={a.likes} pressed={a.liked} onPressedChange={(liked) => setA((s) => ({ liked, likes: s.likes + (liked ? 1 : -1) }))} />
      <GlassLikeButton label="Like B" count={41} onPressedChange={async () => { await wait(300); throw new Error('no') }} onPressError={() => log('err', 1)} />
      <GlassLikeButton label="Like C" count={0} variant="soft" showLabel /><GlassButton>Beside</GlassButton><GlassLikeButton label="Like D" />
    </div>
  )
}
export const Eq = () => {
  const [v, setV] = useState([0, 0, 0, 0, 0, 0])
  w.eq = v
  return (
    <form onSubmit={(e) => { e.preventDefault(); log('sent', [...new FormData(e.currentTarget)]) }}>
      <GlassEqualizer aria-label="Equalizer" name="g" value={v} onValueChange={setV} onValueCommit={(x) => log('commit', x.join())} />
      <button type="button" onClick={() => setV([6, 4, 0, 0, 2, 3])}>Rock</button><button>Send</button>
    </form>
  )
}
