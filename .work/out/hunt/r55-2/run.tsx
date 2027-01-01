// A running club: where to run on Sunday (a poll), songs to run to, the pulse, the kilometres as a map, the race with its fee, bib and coupon.
import { useEffect, useRef, useState } from 'react'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCardInput } from '@/components/liquid-glass/glass-card-input'
import { GlassConfetti } from '@/components/liquid-glass/glass-confetti'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { Glyph } from '@/components/liquid-glass/glass-parts'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'
import { GlassPoll } from '@/components/liquid-glass/glass-poll'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassProgressCircle } from '@/components/liquid-glass/glass-progress-circle'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
import { GlassTabBar } from '@/components/liquid-glass/glass-tab-bar'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'
const w = globalThis as any; w.heard = []
const say = (...a: unknown[]) => w.heard.push(a.map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).join(' '))
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
function hush(seconds: number) { const rate = 8000, size = Math.floor(seconds * rate), v = new DataView(new ArrayBuffer(44 + size)); [0x52494646, 36 + size, 0x57415645, 0x666d7420, 16, 0x10001, rate, rate, 0x80001, 0x64617461, size].forEach((x, i) => v.setUint32(i * 4, x, x < 0x50000000)); for (let i = 0; i < size; i++) v.setUint8(44 + i, 128); return URL.createObjectURL(new Blob([v], { type: 'audio/wav' })) }
const SONGS = [['a', 'Gravel', 'The Lanes', 2.4], ['b', 'Second Wind', 'The Lanes', 2.4], ['c', 'Uphill, Both Ways (the long version)', 'Nia Brandt', 90], ['d', 'Gone file', 'Nobody', 30]] as const
const KM: Record<string, { label: string; children: { label: string; value: number }[] }[] | null> = {
  may: [{ label: 'Sundays', children: [{ label: 'River loop', value: 42 }, { label: 'Quarry', value: 21 }] }, { label: 'Evenings', children: [{ label: 'Track', value: 24 }, { label: 'Park', value: 9 }, { label: 'Home from work', value: 31 }] }, { label: 'Races', children: [{ label: 'Ten at Holm', value: 10 }] }],
  june: [{ label: 'Sundays', children: [{ label: 'River loop', value: 14 }] }, { label: 'Evenings', children: [{ label: 'Track', value: 36 }] }],
  july: [],
}
const G = (d: string) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d={d} /></svg>
const shirt = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><path fill="#dbe8d8" d="M0 0h200v200H0z"/><path fill="#1f6f54" d="M60 50h80l30 30-20 20-12-10v70H62V90l-12 10-20-20z"/></svg>')
export function App() {
  const [tab, setTab] = useState('sunday'), [vote, setVote] = useState<string | null>(null), votes = useRef(0), [late, setLate] = useState(0), [ended, setEnded] = useState(false)
  const [src, setSrc] = useState<string[]>([]), [ids, setIds] = useState<string[]>(SONGS.map((s) => s[0])), [pulse, setPulse] = useState<number | null>(null), [running, setRunning] = useState(false)
  const [month, setMonth] = useState('may'), [km, setKm] = useState<string | null>(null), [read, setRead] = useState<number | null>(null)
  const [pay, setPay] = useState(false), [bib, setBib] = useState<string | null>(null), [off, setOff] = useState(false), [sheet, setSheet] = useState(false), [done, setDone] = useState(40), pays = useRef(0), [clips, setClips] = useState(true)
  useEffect(() => { const a = SONGS.map((s) => (s[0] === 'd' ? '/gone.wav' : hush(s[3]))); setSrc(a); return () => a.forEach((u) => URL.revokeObjectURL(u)) }, [])
  useEffect(() => { const t = setInterval(() => setLate((n) => n + 1), 2000); return () => clearInterval(t) }, [])
  useEffect(() => { if (!running) return setPulse(null); let n = 96; const t = setInterval(() => setPulse((n += 9) > 185 ? (n = 120) : n), 700); return () => clearInterval(t) }, [running])
  useEffect(() => { setKm(null); const t = setTimeout(() => setKm(month), 500); return () => clearTimeout(t) }, [month])
  const ask = async (v: string) => { say('vote', v); const was = vote; setVote(v); await wait(500); if (votes.current++ === 1) { setVote(was); toast('The club did not hear you. Your vote is as before.') } }
  const go = done >= 100
  return <div className="min-h-dvh bg-white pb-28 text-neutral-900 dark:bg-[#101113] dark:text-white">
    <div className="mx-auto flex max-w-3xl flex-col gap-5 p-4"><h1 className="text-2xl font-semibold">Brook Lane Runners</h1>
      {tab === 'sunday' && <div className="grid items-start gap-4 md:grid-cols-2">
        <GlassPoll question="Where do we run on Sunday?" className="w-full" value={vote} onValueChange={ask} ended={ended} options={[{ value: 'river', label: 'Along the river', votes: 12 + Math.floor(late / 2) }, { value: 'quarry', label: 'Up to the quarry and back', votes: 7 }, { value: 'track', label: 'Track', votes: 0 }]} note={ended ? 'Ended' : 'Until Friday'} />
        <GlassPanel className="flex items-center justify-around gap-4 p-5"><GlassAnalogClock size="md" variant="bare" at="2026-06-14T08:30Z" timeZone="UTC" label="We start" /><div className="flex flex-col items-start gap-2"><GlassButton size="sm" onClick={() => setEnded(!ended)}>{ended ? 'Open the vote' : 'End the vote'}</GlassButton><GlassSoftButton onClick={() => setSheet(true)}>Run now</GlassSoftButton></div></GlassPanel>
        <GlassPoll multiple question="What can you bring?" className="w-full md:col-span-2" voters={11} options={[{ value: 'tea', label: 'Tea', votes: 4 }, { value: 'cake', label: 'Cake', votes: 2 }, { value: 'car', label: 'A car with four seats', votes: 1, disabled: true }]} onValueChange={(v) => say('bring', v)} /></div>}
      {tab === 'km' && <><div className="flex flex-wrap items-center gap-3"><GlassSelect label="Month" value={month} onValueChange={(v) => setMonth(v!)} options={[{ value: 'may', label: 'May' }, { value: 'june', label: 'June' }, { value: 'july', label: 'July' }]} /><span aria-live="polite">{km ? `${(KM[km] ?? []).flatMap((g) => g.children).reduce((a, c) => a + c.value, 0)} km` : 'Counting'}</span></div>
        <GlassTreemap aria-label="Kilometres" data={km ? KM[km]! : []} valueLabel="Run" format={{ style: 'unit', unit: 'kilometer' }} height={280} active={read} onActiveChange={(i) => { say('read', i); setRead(i) }} empty={km ? 'You rested' : 'Counting'} />
        <div className="flex flex-wrap items-center gap-6"><GlassConfetti active={go}><GlassProgressCircle size="lg" celebrate value={Math.min(100, done)} label={<span role="status">{go ? 'A hundred!' : 'To a hundred'}</span>} /></GlassConfetti><GlassButton onClick={() => setDone((d) => (d >= 100 ? 0 : d + 20))}>{go ? 'Start anew' : 'I ran 20'}</GlassButton></div></>}
      {tab === 'race' && <><div className="grid items-start gap-4 md:grid-cols-[1fr_16rem]"><div className="flex flex-col gap-4">{bib ? <GlassTicket title="Ten at Holm" description="Start by the church" details={[{ label: 'Bib', value: bib }, { label: 'Wave', value: 'B' }, { label: 'Start', value: '10:05' }]} number={bib} code={`https://holm.example/${bib}`} /> : <GlassPanel className="flex flex-col items-start gap-3 p-5"><p>Ten kilometres, 21 June, {off ? '8' : '16'} pounds.</p><GlassButton onClick={() => setPay(true)}>Sign up</GlassButton></GlassPanel>}
          <GlassCoupon offer="Half price" title="For members" code="BROOK" onApply={() => wait(300)} applied={off} onAppliedChange={setOff} /></div>
        <GlassProductCard title="Club shirt" price={28} originalPrice={off ? 34 : undefined} currency="GBP" media={<img src={shirt} alt="A green shirt" />} onAdd={() => wait(400)} /></div>
        <GlassStorageMeter label="Clips of our races" max={5e9} data={clips ? [{ label: 'Holm, 2025', value: 2.1e9 }, { label: 'Quarry', value: 1.2e9 }, { label: 'Start line', value: 2e7 }] : [{ label: 'Quarry', value: 1.2e9 }]} /><GlassSoftButton className="self-start" onClick={() => setClips(!clips)}>{clips ? 'Delete last year' : 'Bring it back'}</GlassSoftButton></>}
    </div>
    <GlassTabBar aria-label="Sections" value={tab} onValueChange={setTab} className="fixed bottom-4 left-1/2 z-30 -translate-x-1/2" items={[{ value: 'sunday', label: 'Sunday', icon: G('M4 6h16v12H4z') }, { value: 'km', label: 'Kilometres', icon: G('M4 18l6-9 4 5 6-9') }, { value: 'race', label: 'Race', icon: G('M6 21V4h12l-3 4 3 4H6') }]} />
    <GlassSheet open={sheet} onOpenChange={(o) => { setSheet(o); if (!o) setRunning(false) }}><GlassSheetContent><GlassSheetTitle>Running</GlassSheetTitle><GlassSheetBody><div className="flex flex-col gap-4">
      <div className="flex items-center justify-around gap-3"><GlassGauge label="Pulse" size="lg" min={40} max={200} value={pulse} showRange target={150} zones={[{ from: 40, label: 'Easy', tone: 'green' }, { from: 130, label: 'Steady', tone: 'orange' }, { from: 165, label: 'Hard', tone: 'red' }]} /><div className="flex flex-col gap-2"><GlassButton onClick={() => setRunning(!running)}>{running ? 'Stop' : 'Start'}</GlassButton></div></div>
      <GlassPlaylist title="To run to" className="h-80 w-full" tracks={ids.map((id) => { const i = SONGS.findIndex((s) => s[0] === id), s = SONGS[i]; return { id, title: s[1], artist: s[2], src: src[i] ?? '', duration: s[3] } })} onValueChange={(v) => say('song', v)} trackActions={({ id }) => [{ label: 'Remove', icon: <Glyph name="trash" />, tone: 'red', onSelect: () => setIds((a) => a.filter((x) => x !== id)) }]} /></div></GlassSheetBody></GlassSheetContent></GlassSheet>
    <GlassDialog open={pay} onOpenChange={setPay}><GlassDialogContent><GlassDialogTitle>Ten at Holm</GlassDialogTitle><GlassForm onSubmit={async (v: Record<string, unknown>) => { say('sent', v); await wait(600); if (pays.current++ < 1) throw new Error('till'); setBib('B-214'); setPay(false); toast('You are in') }}>
      <GlassField name="who"><GlassFieldLabel>Name on the bib</GlassFieldLabel><GlassInput required className="w-full" /><GlassFieldError match="valueMissing">Write a name.</GlassFieldError></GlassField>
      <GlassField name="card"><GlassFieldLabel>Card</GlassFieldLabel><GlassCardInput required name="card" brands={['visa', 'mastercard']} className="w-full" /><GlassFieldError match="valueMissing">Enter your card.</GlassFieldError><GlassFieldError match="customError" /></GlassField>
      <GlassPoll name="shirt" required question="Which shirt?" results="ended" options={[{ value: 's', label: 'Small', votes: 0 }, { value: 'l', label: 'Large', votes: 0 }]} votesLabel={() => 'One each'} />
      <div className="flex items-center gap-3"><GlassFormMessage failed="The till did not answer." /><GlassFormSubmit className="ms-auto">Pay {off ? 8 : 16} pounds</GlassFormSubmit></div></GlassForm></GlassDialogContent></GlassDialog>
    <GlassToaster /></div>
}
