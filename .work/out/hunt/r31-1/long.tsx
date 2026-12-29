import { useEffect, useState } from 'react'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
import { GlassFollowButton, createToggleController } from '@/components/liquid-glass/glass-follow-button'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassTiltCard, GlassTiltLayer } from '@/components/liquid-glass/glass-tilt-card'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
const Back = () => <><span aria-hidden className="absolute top-0 left-10 -z-10 size-52 rounded-full bg-[#0a84ff]" /><span aria-hidden className="absolute top-40 left-72 -z-10 size-60 rounded-full bg-[#ff9f0a]" /></>
// An exhibition's wall: a card that turns by itself, a loyalty card in a sheet, the follow list with a filter
export const Glass = () => {
  const [f, setF] = useState(false)
  return <main className="relative isolate flex flex-wrap gap-5 p-6"><Back />
    <GlassFlipCard aria-label="Coupon" flipped={f} onFlippedChange={setF} className="h-52 w-72 p-5" front={<h3 className="pe-8 text-xl font-semibold">Tenth coffee free</h3>} back={<div className="pe-8"><p>Show this at the bar</p><p className="mt-3 font-mono text-2xl">CAFE-10</p></div>} />
    <GlassTiltCard className="h-52 w-72 p-5"><GlassTiltLayer depth={50}><h3 className="text-xl font-semibold">Gold member</h3></GlassTiltLayer><p>Since 2019</p></GlassTiltCard>
    <GlassNumberKeypad type="phone" letters /><div className="flex flex-col gap-3"><GlassFollowButton aria-label="Follow A" /><GlassFollowButton aria-label="Follow B" defaultPressed /><GlassFollowButton aria-label="Follow C" iconOnly tone="neutral" /></div>
    <GlassPanel className="w-96 p-4"><GlassFlowDiagram aria-label="Return" defaultActive="Paid back?" data={[{ from: 'Parcel arrives', to: 'Paid back?' }, { from: 'Paid back?', to: 'Done', label: 'Yes' }, { from: 'Paid back?', to: 'Ask support', label: 'No' }, { from: 'Ask support', to: 'Paid back?' }]} /></GlassPanel></main>
}
// Turned by a clock of the page while a visitor reads
export const Clocked = () => {
  const [f, setF] = useState(false)
  useEffect(() => { const t = setInterval(() => setF((x) => !x), 700); return () => clearInterval(t) }, [])
  return <main className="p-6"><GlassFlipCard aria-label="Ad" flipped={f} onFlippedChange={setF} className="h-40 w-60 p-5" front={<p>Front</p>} back={<p>Back</p>} /></main>
}
const all = ['Ana', 'Luka', 'Nino', 'Emre', 'Mia']
export const Following = () => {
  const [on, setOn] = useState<string[]>(['Ana', 'Nino', 'Mia']), [tab, setTab] = useState('all')
  return <main className="w-96 p-4"><GlassTabs aria-label="Who" value={tab} onValueChange={setTab} options={[{ value: 'all', label: 'All' }, { value: 'mine', label: 'Following' }]} />
    <ul className="mt-3">{all.filter((n) => tab === 'all' || on.includes(n)).map((n) => <li key={n} className="flex justify-between p-2"><span data-name="">{n}</span><GlassFollowButton variant="soft" size="sm" aria-label={`Follow ${n}`} pressed={on.includes(n)} onPressedChange={(p) => setOn((o) => (p ? [...o, n] : o.filter((x) => x !== n)))} /></li>)}</ul><p data-on="">{on.join()}</p></main>
}
const ctl = createToggleController()
export const Keys = () => { const [v, setV] = useState(''), [n, setN] = useState(0), [off, setOff] = useState(false); return <main className="p-4"><GlassFollowButton controller={ctl} aria-label="Follow x" onPressedChange={() => setN((x) => x + 1)} /><GlassButton onClick={() => ctl.toggle?.()}>From afar</GlassButton><span data-n="">{n}</span><output data-v="">{v}</output><GlassNumberKeypad maxLength={4} value={v} onValueChange={setV} disabled={off} onComplete={() => { setOff(true); setTimeout(() => { setOff(false); setV('') }, 800) }} /></main> }
export const Long = () => <main className="p-4"><GlassSheet><GlassSheetTrigger>How it goes</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>How a repair goes</GlassSheetTitle><GlassFlowDiagram aria-label="Repair" data={[...Array.from({ length: 11 }, (_, i) => ({ from: `Step ${i + 1}`, to: `Step ${i + 2}` })), { from: 'Step 4', to: 'Step 2', label: 'Not found' }, { from: 'Step 6', to: 'Step 12', label: 'Given up' }]} /></GlassSheetContent></GlassSheet></main>
export const Off = () => { const [t, setT] = useState('a'); return <main className="p-4"><GlassTabs aria-label="t" value={t} onValueChange={setT} options={[{ value: 'a', label: 'Words' }, { value: 'b', label: 'Drawing' }]} /><div hidden={t !== 'a'}>Words</div><div hidden={t !== 'b'}><GlassFlowDiagram aria-label="x" orientation="horizontal" data={[{ from: 'Write', to: 'Read' }, { from: 'Read', to: 'Send' }]} /><GlassTiltCard className="mt-4 w-60 p-5">Hi</GlassTiltCard><GlassFlipCard aria-label="Q" className="mt-4 w-60 p-5" front="Q" back="A" /></div></main> }
