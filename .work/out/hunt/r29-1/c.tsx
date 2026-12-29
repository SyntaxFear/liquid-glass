import { useState } from 'react'
import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCarousel, GlassCarouselItem, GlassCarouselSlides } from '@/components/liquid-glass/glass-carousel'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { GlassJoystick } from '@/components/liquid-glass/glass-joystick'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { toast, GlassToaster } from '@/components/liquid-glass/glass-toast'
const w = globalThis as any; w.log = []; const L = (s: string) => w.log.push(s)
const wait = (ms: number) => new Promise<void>((y) => setTimeout(y, ms))
export const Flow = () => {
  const [at, setAt] = useState<string | null>(null), [few, setFew] = useState(false), [de, setDe] = useState(false), [side, setSide] = useState(false)
  const n = (x: string) => (de ? { Ask: 'Frage', Build: 'Bau', Test: 'Probe', Ship: 'Fertig' }[x]! : x)
  return <main className="flex flex-col items-start gap-4 p-4"><div className="flex flex-wrap gap-2"><GlassButton onClick={() => setFew(!few)}>Fewer</GlassButton><GlassButton onClick={() => setDe(!de)}>DE</GlassButton><GlassButton onClick={() => setSide(!side)}>Side</GlassButton></div><GlassFlowDiagram aria-label="Way" className="w-full" orientation={side ? 'horizontal' : 'vertical'} active={at} onActiveChange={(a) => { L('at ' + a); setAt(a) }} data={[{ from: 'Ask', to: 'Build' }, { from: 'Build', to: 'Test' }, ...(few ? [] : [{ from: 'Test', to: 'Ship', label: 'yes' }, { from: 'Test', to: 'Build', label: 'no' }])]} nodes={['Ask', 'Build', 'Test', 'Ship'].map((id) => ({ id, label: n(id) }))} /><p id="at">{at ?? '-'}</p><GlassButton id="after">after</GlassButton></main>
}
export const Scatter = () => {
  const [some, setSome] = useState(true), [n, setN] = useState(0)
  const data = Array.from({ length: some ? 12 : 3 }, (_, i) => ({ km: i + 1 + n, m: (i * 37) % 90, who: i % 2 ? 'Ana' : 'Ben', name: 'Walk ' + i }))
  return <main className="flex flex-col items-start gap-4 p-4"><div className="flex gap-2"><GlassButton onClick={() => setSome(!some)}>Fewer</GlassButton><GlassButton onClick={() => setN(n + 5)}>Move</GlassButton></div><GlassCarousel aria-label="Charts" className="w-full max-w-lg"><GlassCarouselSlides><GlassCarouselItem><GlassScatterPlot aria-label="Walks" className="w-full" data={data} x="km" y="m" label="name" group="who" xLabel="Kilometres" yLabel="Metres" /></GlassCarouselItem><GlassCarouselItem><GlassJoystick aria-label="Drive" onValueChange={(v) => L('joy ' + (Math.abs(v.x) + Math.abs(v.y) > 0))} /></GlassCarouselItem></GlassCarouselSlides></GlassCarousel><GlassButton id="after">after</GlassButton></main>
}
export const Joy = () => {
  const [off, setOff] = useState(false), [ask, setAsk] = useState(false), [axis, setAxis] = useState<'both' | 'x'>('both'), [n, setN] = useState(0), [v, setV] = useState('0,0')
  const mode = new URLSearchParams(location.search).get('mode')
  return <main className="flex min-h-[1500px] flex-col items-start gap-4 p-4"><GlassJoystick aria-label="Drive" disabled={off} axis={axis} onValueChange={(x) => { setV(`${x.x.toFixed(1)},${x.y.toFixed(1)}`); setN(n + 1); if (Math.hypot(x.x, x.y) > 0.8) { if (mode === 'ask') setAsk(true); if (mode === 'off') setOff(true); if (mode === 'axis') setAxis('x') } }} /><p id="v">{v}</p><GlassButton onClick={() => setOff(!off)}>Off</GlassButton><GlassDialog open={ask} onOpenChange={setAsk}><GlassDialogContent><GlassDialogTitle>Wall ahead</GlassDialogTitle><GlassDialogFooter><GlassDialogClose>Fine</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog></main>
}
export const Folk = () => {
  const [on, setOn] = useState<string[]>(['Ana', 'Cleo']), [only, setOnly] = useState(false), [ask, setAsk] = useState<string | null>(null)
  const set = (n: string, v: boolean) => setOn((x) => (v ? [...x, n] : x.filter((y) => y !== n)))
  const names = ['Ana', 'Ben', 'Cleo', 'Dan'].filter((n) => !only || on.includes(n))
  return <main className="flex flex-col items-start gap-4 p-4"><GlassButton onClick={() => setOnly(!only)}>Only mine</GlassButton>{names.map((n) => <div key={n} className="flex items-center gap-3"><span className="w-16">{n}</span><GlassFollowButton variant="soft" aria-label={'Follow ' + n} pressed={on.includes(n)} onPressError={() => toast.error('Not now')} onPressedChange={async (v) => { L(n + ' ' + v); if (n === 'Cleo' && !v) { setAsk(n); return } await wait(300); if (n === 'Dan') throw new Error('no'); set(n, v) }} /></div>)}<GlassDialog open={!!ask} onOpenChange={(o) => !o && setAsk(null)}><GlassDialogContent><GlassDialogTitle>Unfollow {ask}?</GlassDialogTitle><GlassDialogFooter><GlassDialogClose>No</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => set(ask!, false)}>Yes</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog><GlassButton id="after">after</GlassButton><GlassToaster /></main>
}
const Ask = ({ n, yes, verb }: { n: string; yes: () => void; verb: string }) => <GlassDialog><GlassDialogTrigger asChild><GlassSoftButton size="sm">{verb + ' ' + n}</GlassSoftButton></GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>{verb} {n}?</GlassDialogTitle><GlassDialogFooter><GlassDialogClose>No</GlassDialogClose><GlassDialogClose variant="solid" onClick={yes}>Yes</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
export const Things = () => {
  const [t, setT] = useState<'valid' | 'used' | 'cancelled'>('valid'), [tiles, setTiles] = useState(['A', 'B', 'C', 'D', 'E']), [cards, setCards] = useState(['X', 'Y', 'Z']), [open, setOpen] = useState<string[]>([])
  return <main className="flex flex-col items-start gap-4 p-4"><GlassTicket title="Train" description="To Batumi" code="ABC-123" number="ABC 123" status={t} details={[{ label: 'Seat', value: '12' }]}><Ask n="ticket" verb="Cancel" yes={() => { L('cancel'); setT('cancelled') }} /></GlassTicket>
    <GlassButton onClick={() => { setTiles([...tiles].reverse()); setCards([...cards].reverse()) }}>Turn round</GlassButton><GlassBentoGrid className="w-full max-w-2xl">{tiles.map((n, i) => <GlassBentoTile key={n} across={i === 0 ? 2 : 1} title={'Tile ' + n}><Ask n={'tile ' + n} verb="Drop" yes={() => { L('drop ' + n); setTiles((x) => x.filter((y) => y !== n)) }} /></GlassBentoTile>)}</GlassBentoGrid>
    <div className="flex flex-wrap gap-3">{cards.map((n) => <GlassFlipCard key={n} data-card={n} className="h-40 w-48" flipped={open.includes(n)} onFlippedChange={(f) => { L(n + ' ' + f); setOpen((x) => (f ? [...x, n] : x.filter((y) => y !== n))) }} front={<b>Front {n}</b>} back={<div><b>Back {n}</b><Ask n={'card ' + n} verb="Drop" yes={() => { L('drop ' + n); setCards((x) => x.filter((y) => y !== n)) }} /></div>} />)}</div><GlassButton id="after">after</GlassButton></main>
}
