import { useRef, useState } from 'react'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassCarousel, GlassCarouselSlides, GlassCarouselItem, GlassCarouselControls, GlassCarouselIndicators } from '@/components/liquid-glass/glass-carousel'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassTiltCard, GlassTiltLayer } from '@/components/liquid-glass/glass-tilt-card'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { GlassQrCode } from '@/components/liquid-glass/glass-qr-code'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger, GlassPopoverTitle } from '@/components/liquid-glass/glass-popover'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassSelect } from '@/components/liquid-glass/glass-select'

// Museum quiz: flip cards in a carousel (visitor on a phone swipes; must not flip), a team grid with a mail link and select on the back
export const Quiz = () => (
  <main className="p-4"><GlassCarousel aria-label="Quiz" slideSize="80cqw" height="280px" className="w-full max-w-md">
    <GlassCarouselSlides>{['Amphora', 'Lamp', 'Coin'].map((n) => <GlassCarouselItem key={n}>
      <GlassFlipCard aria-label={n} className="h-60 w-full p-5" front={<h3 className="pe-8" data-f={n}>{n}</h3>} back={<p className="pe-8">About 400 BC, {n}</p>} /></GlassCarouselItem>)}</GlassCarouselSlides>
    <GlassCarouselControls><GlassCarouselIndicators /></GlassCarouselControls>
  </GlassCarousel></main>)
export const Team = () => {
  const [q, setQ] = useState('')
  const people = ['Ana', 'Luka', 'Nino', 'Emre']
  return <main className="p-4"><GlassInput aria-label="Find" value={q} onChange={(e: any) => setQ(e.target.value)} />
    <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">{people.filter((p) => p.toLowerCase().includes(q)).map((p) => <GlassFlipCard key={p} aria-label={p} className="h-52 p-4" front={<div className="pe-8"><GlassAvatar name={p} /><h3>{p}</h3></div>}
      back={<div className="flex flex-col gap-2 pe-8"><a href={'#' + p}>Write to {p}</a><GlassSelect label="Role" options={[{ value: 'a', label: 'Reader' }, { value: 'b', label: 'Editor' }]} /><GlassPopover><GlassPopoverTrigger>More</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>Since May</GlassPopoverTitle><p>Words in a popover</p></GlassPopoverContent></GlassPopover></div>} />)}</div></main>
}
// A developer's editor of a flow: ways added and removed, a side panel for the step that is read
export const Builder = () => {
  const [ways, setWays] = useState([{ from: 'Order', to: 'Check' }, { from: 'Check', to: 'Pack', label: 'Yes' }, { from: 'Check', to: 'Refund', label: 'No' }] as { from: string; to: string; label?: string }[])
  const [at, setAt] = useState<string | null>(null)
  const [f, setF] = useState(''), [t, setT] = useState('')
  return <main className="grid gap-4 p-4 sm:grid-cols-[1fr_16rem]"><GlassFlowDiagram aria-label="Order" data={ways} active={at} onActiveChange={setAt} />
    <GlassPanel className="flex flex-col gap-2 p-4"><p data-at="">{at ?? 'nothing'}</p>
      <GlassInput aria-label="From" value={f} onChange={(e: any) => setF(e.target.value)} /><GlassInput aria-label="To" value={t} onChange={(e: any) => setT(e.target.value)} />
      <GlassSoftButton onClick={() => { setWays((w) => [...w, { from: f, to: t }]); setF(''); setT('') }}>Add</GlassSoftButton>
      <GlassSoftButton disabled={!at} onClick={() => { setWays((w) => w.filter((x) => x.from !== at && x.to !== at)); setAt(null) }}>Remove step</GlassSoftButton>
      <GlassSoftButton onClick={() => setWays([])}>Clear</GlassSoftButton></GlassPanel></main>
}
// Follow asks to sign in first; and a profile with its count
export const Profile = () => {
  const [me, setMe] = useState(false), [ask, setAsk] = useState(false), [on, setOn] = useState(false)
  return <main className="p-4"><p data-n="">{1200 + (on ? 1 : 0)} followers</p>
    <GlassFollowButton aria-label="Follow Ana" pressed={on} onPressedChange={(next, d) => { if (!me) { d.cancel(); setAsk(true); return } setOn(next) }} />
    <GlassFollowButton className="ms-4" variant="soft" aria-label="Follow Emre" onPressedChange={(_n, d) => { if (!me) { d.cancel(); setAsk(true) } }} />
    <GlassDialog open={ask} onOpenChange={setAsk}><GlassDialogContent><GlassDialogTitle>Sign in first</GlassDialogTitle><GlassButton onClick={() => { setMe(true); setAsk(false); setOn(true) }}>Sign in</GlassButton></GlassDialogContent></GlassDialog></main>
}
// One pad for two amounts, the one that is chosen
export const Exchange = () => {
  const [at, setAt] = useState('pay'), [v, setV] = useState<Record<string, string>>({ pay: '', tip: '' })
  return <main className="grid w-80 gap-4 p-4"><GlassTabs aria-label="Which" value={at} onValueChange={setAt} options={[{ value: 'pay', label: 'Pay' }, { value: 'tip', label: 'Tip' }]} />
    <output data-pay="">{v.pay}</output><output data-tip="">{v.tip}</output>
    <GlassNumberKeypad type="decimal" value={v[at]} onValueChange={(x) => setV((o) => ({ ...o, [at]: x }))} labels={{ pad: 'Amount' }} /></main>
}
// A phone in a dialog: dial, call in the corner
export const Dial = () => {
  const [n, setN] = useState(''), [called, setC] = useState('')
  return <main className="p-4"><GlassDialog><GlassDialogTrigger>Dial</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Dial</GlassDialogTitle><output data-n="">{n}</output><output data-c="">{called}</output>
    <GlassNumberKeypad size="lg" letters value={n} onValueChange={setN} corner={<GlassSoftButton size="lg" iconOnly aria-label="Call" onClick={() => setC(n)}>C</GlassSoftButton>} /></GlassDialogContent></GlassDialog></main>
}
// A member's card with a code, a copy button, a checkbox, a popover
export const Member = () => {
  const [ok, setOk] = useState(false), [n, setN] = useState(0)
  return <main className="p-6"><GlassTiltCard className="w-80 p-5"><GlassTiltLayer depth={40}><h3>Harbour Club</h3></GlassTiltLayer><GlassQrCode value="https://club.example/m/1" className="w-24" />
    <Checkbox label="Show at the door" checked={ok} onChange={setOk} />
    <GlassTiltLayer depth={30} className="flex gap-2"><GlassSoftButton onClick={() => setN((x) => x + 1)}>Copy {n}</GlassSoftButton><GlassPopover><GlassPopoverTrigger>Benefits</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>Benefits</GlassPopoverTitle><p>Two coffees</p></GlassPopoverContent></GlassPopover></GlassTiltLayer></GlassTiltCard>
    <div className="mt-6 grid grid-cols-3 gap-3">{[1, 2, 3].map((i) => <a key={i} href={'#c' + i}><GlassTiltCard variant="bare" className="h-40 bg-[#0a84ff] p-4 text-white">Card {i}</GlassTiltCard></a>)}</div></main>
}
