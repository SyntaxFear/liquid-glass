import { useEffect, useRef, useState } from 'react'
import { useShortcut } from '@ui-sdk/react/shortcuts'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { GlassSlideToConfirm } from '@/components/liquid-glass/glass-slide-to-confirm'
import { GlassContextMenu, GlassContextMenuContent, GlassContextMenuTrigger } from '@/components/liquid-glass/glass-context-menu'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassCopyButton } from '@/components/liquid-glass/glass-copy-button'
import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'
import { GlassCommandDialog } from '@/components/liquid-glass/glass-command'
import { GlassFloatingWindow } from '@/components/liquid-glass/glass-floating-window'
import { GlassKbd } from '@/components/liquid-glass/glass-kbd'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassToggle } from '@/components/liquid-glass/glass-toggle'
import { GlassFlipClock } from '@/components/liquid-glass/glass-flip-clock'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { GlassStoryViewer } from '@/components/liquid-glass/glass-story-viewer'
import { GlassReactionBar } from '@/components/liquid-glass/glass-emoji-picker'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassDataTable } from '@/components/liquid-glass/glass-data-table'
import { GlassResizableHandle, GlassResizablePanel, GlassResizablePanels } from '@/components/liquid-glass/glass-resizable-panels'
import { applyFilters, GlassFilters, type GlassFilter, type GlassFilterField } from '@/components/liquid-glass/glass-filters'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
const log = (...a: any[]) => void ((window as any).heard ??= []).push(a)

/** At the door: a ticket one slides to use, gives back through its own menu, copies the number of. */
export function Door() {
  const [st, setSt] = useState<'valid' | 'used' | 'cancelled'>('valid')
  return <GlassContextMenu><GlassContextMenuTrigger role="group" tabIndex={0} aria-label="Your ticket" className="w-full max-w-lg">
    <GlassTicket title="Night of the Tides" description="Harbour Hall, main floor" status={st} number="NT-48213" code="https://harbourhall.example/t/48213" details={[{ label: 'Date', value: '14 Feb' }, { label: 'Doors', value: '19:30' }, { label: 'Seat', value: 'C 12' }]}>
      <div className="flex flex-col gap-2">
        <GlassSlideToConfirm size="sm" disabled={st !== 'valid'} resetAfter={800} onConfirm={async () => { log('use'); await new Promise((r) => setTimeout(r, 400)); setSt('used') }}>Slide at the door</GlassSlideToConfirm>
        <div className="flex gap-2"><GlassCopyButton variant="soft" size="sm" value={() => { log('copy'); return 'NT-48213' }} /><GlassPopconfirm size="sm" tone="red" title="Give it back?" confirmLabel="Give back" cancelLabel="Keep" disabled={st !== 'valid'} onConfirm={() => { log('back'); setSt('cancelled') }}>Return</GlassPopconfirm></div>
      </div>
    </GlassTicket></GlassContextMenuTrigger>
    <GlassContextMenuContent><GlassMenuItem value="copy" onSelect={() => log('menu copy')}>Copy number</GlassMenuItem><GlassMenuItem value="undo" disabled={st === 'valid'} onSelect={() => { log('undo'); setSt('valid') }}>Make it valid again</GlassMenuItem></GlassContextMenuContent>
  </GlassContextMenu>
}

/** Settings in a window over the page: the keys that open the palette, that pin the window; what is recorded is used at once. */
export function Keys() {
  const [bound, setBound] = useState<Record<string, string>>({ Palette: 'mod+k', Pin: 'mod+j' }); const [pin, setPin] = useState(false); const [open, setOpen] = useState(true); const [note, setNote] = useState('')
  useShortcut(bound.Pin || 'mod+f12', () => { log('pin'); setPin((x) => !x) })
  const rec = (n: string, o: string) => <div className="flex items-center gap-2"><span className="w-16">{n}</span><GlassShortcutRecorder aria-label={n} className="w-44" value={bound[n]} onRecordingChange={(r) => log(n, 'rec', r)} refuse={(k) => bound[o] === k && `Used by ${o}`} onValueChange={(k) => { log(n, k); setBound((b) => ({ ...b, [n]: k })) }} /></div>
  return <div className="flex flex-col items-start gap-3">
    <GlassInput aria-label="Note" value={note} onValueChange={setNote} />
    <GlassCommandDialog shortcut={bound.Palette || undefined} onOpenChange={(o) => log('palette', o)} items={[{ value: 'pin', label: 'Pin the window', shortcut: bound.Pin, onSelect: () => { log('pinned'); setPin(true) } }, { value: 'show', label: 'Show settings', onSelect: () => setOpen(true) }]} />
    <p>Open with <GlassKbd keys={bound.Palette} /></p><GlassToggle pressed={pin} onPressedChange={setPin}>Pinned</GlassToggle>
    <GlassFloatingWindow title="Shortcuts" open={open} onOpenChange={(o) => { log('window', o); setOpen(o) }} width={320} height={220}><div className="flex flex-col gap-3 p-3">{rec('Palette', 'Pin')}{rec('Pin', 'Palette')}
      <GlassPopconfirm title="Back to ours?" confirmLabel="Yes" cancelLabel="No" onConfirm={() => setBound({ Palette: 'mod+k', Pin: 'mod+j' })}>Defaults</GlassPopconfirm></div></GlassFloatingWindow>
  </div>
}

/** A launch: the day is picked, a slider moves it by minutes, seconds are a toggle; the clock floats in a window one can size. */
export function Launch() {
  const [at, setAt] = useState<string | null>('2030-06-01T10:00'); const [by, setBy] = useState(0); const [sec, setSec] = useState(true)
  const when = at ? new Date(new Date(at).getTime() + by * 60000) : undefined
  return <div className="flex flex-col items-start gap-3">
    <GlassDatePicker aria-label="Launch" withTime value={at} onValueChange={(v) => { log('at', v); setAt(v) }} />
    <div className="w-72"><RangeSlider label="Later by" min={0} max={120} value={by} onChange={(v: number) => setBy(v)} /></div>
    <GlassToggle pressed={sec} onPressedChange={setSec}>Seconds</GlassToggle>
    <GlassFloatingWindow title="Launch" width={340} height={200}><div className="p-3"><GlassFlipClock at={when} seconds={sec} className="w-full" label={at ? 'Until the launch' : 'Now'} /></div></GlassFloatingWindow>
    <output data-v="">{when ? when.toISOString() : 'none'}</output>
  </div>
}
export function Soon() { const [t, setT] = useState(() => Date.now() + 4000); return <div className="flex w-80 flex-col gap-3"><GlassFlipClock at={t} className="w-full" label="Until it opens" /><GlassButton onClick={() => setT(Date.now() + 63000)}>A minute more</GlassButton></div> }

const pic = (c: string, d = '') => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="720" height="1280" viewBox="0 0 90 160"><path fill="${c}" d="M0 0h90v160H0z"/>${d}<circle cx="45" cy="60" r="20" fill="#fff"/></svg>`)}`
const first = [{ id: 'nino', name: 'Nino', stories: [{ id: 'n1', src: pic('#2f6f8f'), alt: 'Bay', caption: 'In the bay' }, { id: 'n2', src: pic('#c8402f'), alt: 'Boat' }] }, { id: 'you', name: 'You', stories: [{ id: 'y1', src: pic('#24304f'), alt: 'Lamp' }, { id: 'y2', src: pic('#1f9d55'), alt: 'Hill' }] }]
/** Reactions to a friend's story, your own can be deleted. */
export function Friends() {
  const [people, setPeople] = useState(first); const [r, setR] = useState<Record<string, string | null>>({}); const [open, setOpen] = useState(false)
  return <div className="flex flex-col gap-3"><GlassStoryViewer people={people} duration={2.5} open={open} onOpenChange={(o) => { log('open', o); setOpen(o) }} onSeen={(s) => log('seen', s.id)} onPersonChange={(id) => log('person', id)}
    actions={(p, s) => p.id === 'you' ? <GlassPopconfirm tone="red" title="Delete this story?" confirmLabel="Delete" cancelLabel="Keep" onConfirm={() => { log('delete', s.id); setPeople((l) => l.map((x) => (x.id === p.id ? { ...x, stories: x.stories.filter((y) => y.id !== s.id) } : x)).filter((x) => x.stories.length)) }}>Delete</GlassPopconfirm>
      : <GlassReactionBar size="md" value={r[s.id!] ?? null} onValueChange={(v) => { log('react', s.id, v); setR((x) => ({ ...x, [s.id!]: v })) }} />} />
    <output data-v="">{JSON.stringify(r)}</output></div>
}

type Row = { id: string; step: string; n: number; source: string }
const raw: Row[] = ['Search', 'Mail', 'Ads'].flatMap((source, s) => ['Visits', 'Basket', 'Address', 'Paid'].map((step, i) => ({ id: source + step, step, source, n: Math.round([9000, 4200, 2600, 1900][i] / (s + 1)) })))
const fields: GlassFilterField<Row>[] = [{ id: 'source', label: 'Source', type: 'options', options: ['Search', 'Mail', 'Ads'].map((v) => ({ value: v, label: v })) }]
/** Sales: a filter over a funnel and its table side by side, a row pressed reads the funnel. */
export function Sales() {
  const [f, setF] = useState<GlassFilter[]>([]); const [on, setOn] = useState<number | null>(null)
  const rows = applyFilters(raw, f, fields); const data = ['Visits', 'Basket', 'Address', 'Paid'].map((label) => ({ label, value: rows.filter((r) => r.step === label).reduce((a, r) => a + r.n, 0) }))
  return <div className="flex w-full max-w-4xl flex-col gap-3"><GlassFilters aria-label="Filter sales" fields={fields} value={f} onValueChange={setF} />
    <GlassPanel className="h-[26rem]"><GlassResizablePanels><GlassResizablePanel defaultSize={55} minSize="140px" collapsible><div className="h-full overflow-auto p-4"><GlassFunnelChart aria-label="Checkout" data={data} active={on} onActiveChange={(i) => { log('active', i); setOn(i) }} /></div></GlassResizablePanel><GlassResizableHandle label="Resize the chart" />
      <GlassResizablePanel minSize={20}><div className="h-full overflow-auto p-4"><GlassDataTable aria-label="Steps" selectable selected={on === null ? [] : [String(on)]} onSelectedChange={(s) => setOn(s.length ? +s.at(-1)! : null)} rowId={(_, i) => String(i)} data={data} columns={[{ accessor: 'label', header: 'Step' }, { accessor: 'value', header: 'People', align: 'end' }]} /></div></GlassResizablePanel></GlassResizablePanels></GlassPanel>
    <output data-v="">{String(on)}</output></div>
}
