import { useEffect, useState, type ReactNode } from 'react'
import { useShortcut } from '@ui-sdk/react/shortcuts'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassCallAction, GlassCallControl, GlassCallControls } from '@/components/liquid-glass/glass-call-controls'
import { GlassTiltCard, GlassTiltLayer } from '@/components/liquid-glass/glass-tilt-card'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'
import { GlassSpotlightCard, GlassSpotlightGroup } from '@/components/liquid-glass/glass-spotlight-card'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassKbd } from '@/components/liquid-glass/glass-kbd'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import C1 from '@/docs/demos/glass-calculator-basic'
import C2 from '@/docs/demos/glass-calculator-field'
import C3 from '@/docs/demos/glass-calculator-tape'
import C4 from '@/docs/demos/glass-call-controls-basic'
import C5 from '@/docs/demos/glass-call-controls-incoming'
import C6 from '@/docs/demos/glass-tilt-card-basic'
import C7 from '@/docs/demos/glass-tilt-card-picture'
import F1 from '@/docs/demos/glass-flow-diagram-basic'
import F2 from '@/docs/demos/glass-flow-diagram-horizontal'
import F3 from '@/docs/demos/glass-shortcut-recorder-bare'
import F4 from '@/docs/demos/glass-shortcut-recorder-basic'
import F5 from '@/docs/demos/glass-shortcut-recorder-settings'
import F6 from '@/docs/demos/glass-transfer-list-basic'
import F7 from '@/docs/demos/glass-transfer-list-team'
import F8 from '@/docs/demos/glass-spotlight-card-basic'
import F9 from '@/docs/demos/glass-spotlight-card-glass'
export const DemosA = () => <div className="grid gap-6 justify-items-center"><C1 /><C2 /><C3 /><C4 /><C5 /><C6 /><C7 /></div>
export const DemosB = () => <div className="grid gap-6 justify-items-center"><F1 /><F2 /><F3 /><F4 /><F5 /><F6 /><F7 /><F8 /><F9 /></div>
const w = () => window as any
const kept = <T,>(key: string, first: T): [T, (v: T | ((was: T) => T)) => void] => {
  const [v, set] = useState<T>(() => JSON.parse(localStorage.getItem(key) ?? 'null') ?? first)
  useEffect(() => localStorage.setItem(key, JSON.stringify(v)), [v])
  return [v, set]
}
const Site = ({ title, children }: { title: string; children: ReactNode }) => (
  <div className="mx-auto max-w-3xl pb-24">
    <header className="flex items-center justify-between py-3"><strong>{title}</strong><GlassButton size="sm">Account</GlassButton></header>
    <h1 className="py-4 text-2xl font-semibold">{title}</h1>{children}
    <p className="py-6">Our opening hours are nine to six, every day but Sunday. Write to us when something is missing.</p>
    <footer className="py-6 text-sm opacity-70">© 2026 Harbour Hall</footer>
  </div>
)
export const Invoice = () => {
  const [sum, setSum] = kept<number | null>('sum', null)
  return (
    <Site title="Invoice"><form className="grid gap-3" onSubmit={(e) => { e.preventDefault(); w().sent = (w().sent ?? 0) + 1 }}>
      <label>For<GlassInput name="for" defaultValue="Boats" /></label>
      <GlassCalculator value={sum} onValueChange={setSum} onResult={(n, s) => (w().res = [n, s])} />
      <GlassPopover><GlassPopoverTrigger>Work out</GlassPopoverTrigger><GlassPopoverContent aria-label="Work out"><GlassCalculator size="sm" className="w-full" defaultValue={sum ?? 0} onResult={(n) => setSum(n)} /></GlassPopoverContent></GlassPopover>
      <p data-sum="">{String(sum)}</p><GlassButton type="submit">Send</GlassButton></form></Site>
  )
}
export const Meeting = () => {
  const [on, setOn] = useState(true), [muted, setMuted] = kept('muted', false), [hidden, setHidden] = useState(false), [shares, setShares] = useState(false), [began] = useState(() => Date.now() - 3_599_000)
  const [level, setLevel] = useState(0); useEffect(() => { const t = setInterval(() => setLevel(Math.random()), 120); return () => clearInterval(t) }, [])
  useShortcut('mod+d', () => setMuted((m) => !m))
  return (
    <Site title="Weekly meeting">
      <div className="relative h-96 overflow-hidden rounded-[28px] bg-[linear-gradient(120deg,#ffe9b0,#4d7ea8_60%,#1c2b3a)]">
        {on ? <GlassCallControls startedAt={began} className="absolute inset-x-0 bottom-6">
          <GlassCallControl kind="microphone" pressed={muted} onPressedChange={setMuted} level={level} shortcut="mod+d" />
          <GlassCallControl kind="camera" pressed={hidden} onPressedChange={setHidden} />
          <GlassCallControl kind="screen" pressed={shares} onPressedChange={async (v) => { await new Promise((r) => setTimeout(r, 150)); setShares(v) }} />
          <GlassCallControl kind="hand" /><GlassCallControl kind="captions" disabled />
          <GlassCallAction kind="leave" onAction={async () => { await new Promise((r) => setTimeout(r, 500)); setOn(false) }} />
        </GlassCallControls> : <p className="p-8 text-white">You have left. <GlassButton onClick={() => setOn(true)}>Join again</GlassButton></p>}
      </div><p data-say="">{[muted && 'muted', hidden && 'hidden', shares && 'shares'].filter(Boolean).join(' ')}</p>
    </Site>
  )
}
export const Trips = () => (
  <Site title="Trips"><div className="grid gap-5 sm:grid-cols-2">{['Porto', 'Batumi', 'Llanfairpwllgwyngyll', 'Oslo'].map((t, i) => (
    <a key={t} href={'#' + t} className="block rounded-[28px]"><GlassTiltCard className="h-56 w-full p-5" variant={i === 3 ? 'bare' : 'glass'} style={i === 3 ? { background: '#2f5d46', color: 'white' } : undefined}><GlassTiltLayer depth={40}><h3 className="text-xl font-semibold wrap-anywhere">{t}</h3></GlassTiltLayer><p>Three nights</p></GlassTiltCard></a>))}</div>
    <GlassTiltCard className="mt-5 p-5"><p>Book a table</p><GlassInput aria-label="Name" /><GlassButton onClick={() => (w().booked = (w().booked ?? 0) + 1)}>Book</GlassButton></GlassTiltCard></Site>
)
export const Flow = () => {
  const [more, setMore] = useState(false)
  const [active, setActive] = kept<string | null>('step', null)
  return (
    <Site title="Returns"><GlassFlowDiagram aria-label="A return" active={active} onActiveChange={setActive} nodes={[{ id: 'asks', label: 'Customer asks for a return', description: 'By letter, by telephone or in the shop.' }, { id: 'ok', label: 'Less than 30 days?' }, { id: 'money', label: 'Money back', tone: 'green' }, { id: 'no', label: 'Say no, kindly', tone: 'red' }]}
      data={[{ from: 'asks', to: 'ok' }, { from: 'ok', to: 'money', label: 'Yes' }, { from: 'ok', to: 'no', label: 'No' }, { from: 'no', to: 'asks', label: 'Asks again' }, ...(more ? [{ from: 'money', to: 'thanks' }, { from: 'thanks', to: 'asks' }] : [])]} />
      <GlassButton onClick={() => setMore(!more)}>More</GlassButton><p data-active="">{String(active)}</p></Site>
  )
}
const ACTIONS = ['Search', 'New note', 'Share']
export const Keys = () => {
  const [bound, setBound] = kept<Record<string, string>>('keys', { Search: 'mod+k', 'New note': 'alt+n', Share: '' })
  const [ran, setRan] = useState('')
  useShortcut(bound.Search, () => setRan((r) => r + 'S')); useShortcut(bound['New note'], () => setRan((r) => r + 'N')); useShortcut(bound.Share, () => setRan((r) => r + 'H'))
  return (
    <Site title="Shortcuts"><p data-ran="">{ran}</p><p>Search <GlassKbd keys={bound.Search} /></p>
      <GlassDialog><GlassDialogTrigger>Settings</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Shortcuts</GlassDialogTitle>
        {ACTIONS.map((a) => <div key={a} className="flex items-center justify-between gap-3 py-1"><span>{a}</span><GlassShortcutRecorder aria-label={a} className="w-44" placeholder="None" value={bound[a]} onValueChange={(k) => setBound((was) => ({ ...was, [a]: k }))} refuse={(k) => { const o = ACTIONS.find((x) => x !== a && bound[x] === k); return o && `Used by ${o}` }} /></div>)}
      </GlassDialogContent></GlassDialog></Site>
  )
}
const COLS = ['Name', 'City', 'Total', 'Paid on', 'Telephone number of the person who ordered', 'Country', 'Tax', 'Notes'].map((label) => ({ value: label, label }))
export const Columns = () => {
  const [cols, setCols] = kept<string[]>('cols', ['Name'])
  return <Site title="Report"><form onSubmit={(e) => { e.preventDefault(); w().got = new FormData(e.currentTarget).getAll('cols') }}><GlassTransferList aria-label="Columns of the report" name="cols" options={COLS} value={cols} onValueChange={setCols} filterable /><GlassButton type="submit" className="mt-4">Save</GlassButton></form><GlassPanel className="mt-4 p-4"><table><thead><tr>{cols.map((c) => <th key={c} className="p-1 text-start text-sm">{c}</th>)}</tr></thead></table></GlassPanel></Site>
}
export const Offers = () => (
  <Site title="Why us"><GlassSpotlightGroup className="grid gap-3 sm:grid-cols-3">{['Everywhere', 'Locked', 'Quick', 'Yours', 'Donaudampfschifffahrt'].map((t) => <GlassSpotlightCard key={t} className="p-5"><h3 className="font-semibold wrap-break-word"><a href={'#' + t} className="after:absolute after:inset-0">{t}</a></h3><p className="text-sm">What one reads about it in two lines or three.</p></GlassSpotlightCard>)}</GlassSpotlightGroup></Site>
)
