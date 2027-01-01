'use client'
import { useEffect, useRef, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassIconPanel, GlassIconPicker } from '@/components/liquid-glass/glass-icon-picker'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { GlassShareSheet, GlassShareSheetAction, GlassShareSheetActions, GlassShareSheetContent, GlassShareSheetCopy, GlassShareSheetRow, GlassShareSheetTarget, GlassShareSheetTrigger } from '@/components/liquid-glass/glass-share-sheet'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabBar } from '@/components/liquid-glass/glass-tab-bar'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassTiltCard, GlassTiltLayer } from '@/components/liquid-glass/glass-tilt-card'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'
import { GlassViewer360 } from '@/components/liquid-glass/glass-viewer-360'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'

const W = globalThis as any
const log = (s: string) => (W.L ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
const Icon = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={d} /></svg>
const four = (n: number) => [n & 255, (n >> 8) & 255, (n >> 16) & 255, n >> 24]
const quiet = (seconds: number) => { const size = Math.round(seconds * 8000), b = [82, 73, 70, 70, ...four(36 + size), 87, 65, 86, 69, 102, 109, 116, 32, ...four(16), 1, 0, 1, 0, ...four(8000), ...four(8000), 1, 0, 8, 0, 100, 97, 116, 97, ...four(size), ...Array(size).fill(128)]; let s = ''; for (const c of b) s += String.fromCharCode(c); return `data:audio/wav;base64,${btoa(s)}` }
const round = (colour: string, n: number) => Array.from({ length: n }, (_, i) => { const t = (i * 2 * Math.PI) / n; return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 400 300"><path fill="#0b3a5b" d="M0 0h400v300H0z"/><ellipse cx="200" cy="150" rx="${30 + 110 * Math.abs(Math.cos(t))}" ry="60" fill="${colour}"/><circle cx="${200 + 90 * Math.cos(t)}" cy="140" r="${Math.sin(t) >= 0 ? 8 : 0}" fill="#fff"/></svg>`)}` })
const KINDS = [
  { id: 'ray', name: 'Spotted ray', colour: '#e0a33a', depth: 40, size: 1.8, sides: 36, marks: [6, 4, 9, 3, 5], life: [{ from: 'Egg', to: 'Pup' }, { from: 'Pup', to: 'Ray' }, { from: 'Ray', to: 'Egg', label: 'Spring' }] },
  { id: 'puffer', name: 'Pufferfish', colour: '#f5d442', depth: 15, size: 0.4, sides: 24, marks: [2, 9, 5, 8, 10], life: [{ from: 'Egg', to: 'Larva' }, { from: 'Larva', to: 'Eaten', label: 'Most' }, { from: 'Larva', to: 'Fry', label: 'A few' }, { from: 'Fry', to: 'Puffer' }, { from: 'Puffer', to: 'Egg' }] },
  { id: 'whale', name: 'Humpback whale', colour: '#8fa6b8', depth: 180, size: 14, sides: 48, marks: [8, 7, 10, 2, 9], life: [{ from: 'Calf', to: 'Whale' }, { from: 'Whale', to: 'Calf' }] },
  { id: 'ghost', name: 'Ghost shark', colour: '#c8c8d8', depth: 950, size: 1.1, sides: 0, marks: [4, 3, 3, 6, 7], life: [] },
]
const BADGES = ['sun', 'drop', 'star', 'moon', 'anchor', 'wave', 'shell', 'boat'].map((name, i) => ({ name, icon: <Icon d={['M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2v2M12 20v2M2 12h2M20 12h2', 'M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z', 'm12 4 2.4 5 5.6.7-4 3.800 1 5.500-5-2.700-5 2.700 1-5.500-4-3.800 5.600-.700z', 'M19 14A8 8 0 0 1 10 5a8 8 0 1 0 9 9z', 'M12 8v12M5 14a7 7 0 0 0 14 0M12 4v4', 'M2 14c4-6 6 6 10 0s6 6 10 0', 'M12 20 4 10a8 6 0 0 1 16 0z', 'M4 16h16l-3 4H7zM12 4v10l6-2z'][i]} /> }))
const DAYS = ['Monday feeding', 'Tuesday divers', 'Wednesday rays', 'Thursday night', 'Friday quiz', 'Saturday seals', 'Sunday opening'].map((d) => ({ value: d.split(' ')[0], label: d }))
let sent = 0
export const App = () => {
  const [at, setAt] = useState<any>('sea')
  const [id, setId] = useState<string | null>(null)
  const [step, setStep] = useState<string | null>(null)
  const [hot, setHot] = useState<number | null>(null)
  const [files, setFiles] = useState<string[]>([])
  const [badge, setBadge] = useState<string | null>('wave')
  const [days, setDays] = useState<string[]>(['Friday'])
  const [name, setName] = useState('')
  const [code, setCode] = useState('')
  const [tries, setTries] = useState(1)
  const [paid, setPaid] = useState<any>(null)
  const [mail, setMail] = useState(false)
  const email = useRef<HTMLInputElement>(null)
  const kind = KINDS.find((k) => k.id === id)
  useEffect(() => { setFiles([quiet(4), quiet(6), quiet(5)]) }, [])
  const look = (k: string | null) => { log('kind ' + k); setId(k); setStep(null) }
  return <div className="min-h-dvh"><main className="mx-auto max-w-5xl space-y-6 p-4 pb-40">
    {at === 'sea' && !kind && <>
      <div className="flex flex-wrap items-center gap-4"><h1 className="me-auto text-3xl font-semibold">Who lives here?</h1><GlassCombobox aria-label="Find an animal" placeholder="Find an animal" options={KINDS.map((k) => ({ value: k.id, label: k.name }))} value={id} onValueChange={(v: any) => v && look(v)} className="w-72" /></div>
      <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">{KINDS.map((k) => <li key={k.id}><button type="button" className="block w-full text-start" onClick={() => look(k.id)}><GlassTiltCard className="flex h-44 flex-col justify-end p-5"><GlassTiltLayer depth={50} className="absolute end-5 top-5 size-14 rounded-full"><span className="block size-full rounded-full" style={{ background: k.colour }} /></GlassTiltLayer><GlassTiltLayer depth={25} className="text-lg font-semibold">{k.name}</GlassTiltLayer><span className="text-sm opacity-70">{k.depth} m down</span></GlassTiltCard></button></li>)}</ul>
      <GlassVirtualKeyboard size="sm" className="mx-auto max-sm:hidden" /></>}
    {at === 'sea' && kind && <>
      <div className="flex items-center gap-3"><GlassSoftButton onClick={() => look(null)}>Back</GlassSoftButton><h1 className="me-auto text-2xl font-semibold">{kind.name}</h1>
        <GlassShareSheet><GlassShareSheetTrigger>Take it home</GlassShareSheetTrigger><GlassShareSheetContent title={kind.name} description="Its pictures and its song" url={`/sea/${kind.id}`} image={round(kind.colour, 24)[0]}><GlassShareSheetRow label="Where to">{['Phone', 'Printer', 'School', 'Grandmother and grandfather', 'Class 4b', 'Museum', 'Class 5a'].map((n) => <GlassShareSheetTarget key={n} label={n} onSelect={async () => { await wait(400); if (n === 'Printer') throw new Error('paper'); log('to ' + n) }} />)}</GlassShareSheetRow><GlassShareSheetActions><GlassShareSheetCopy /><GlassShareSheetAction label="By mail" onSelect={() => { setMail(true) }} /></GlassShareSheetActions></GlassShareSheetContent></GlassShareSheet></div>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2"><GlassPanel className="p-4"><GlassViewer360 key={kind.id} alt={kind.name} images={round(kind.colour, kind.sides)} ratio={4 / 3} autoPlay duration={6} onValueCommit={(v) => log('rest ' + Math.round(v))} /></GlassPanel>
        <GlassPanel className="space-y-3 p-4"><h2 className="font-semibold">Its life</h2><GlassFlowDiagram aria-label={`Life of the ${kind.name}`} orientation="horizontal" data={kind.life} active={step} onActiveChange={(s) => { log('life ' + s); setStep(s) }} empty="Nobody knows" /><h2 className="font-semibold">What it is like</h2><GlassRadarChart aria-label={`What the ${kind.name} is like`} data={['Calm', 'Shy', 'Large', 'Quick', 'Clever'].map((of, i) => ({ of, v: kind.marks[i] }))} x="of" series={[{ key: 'v', label: kind.name }]} max={10} height={220} /></GlassPanel></div>
      <GlassPanel className="p-4"><GlassScatterPlot aria-label="Animals by depth and length" data={KINDS} x="depth" xLabel="Depth, m" y="size" yLabel="Length, m" label="name" active={hot ?? KINDS.indexOf(kind)} onActiveChange={setHot} /><GlassButton className="mt-3" disabled={hot === null || KINDS[hot].id === id} onClick={() => look(KINDS[hot!].id)}>Go there</GlassButton></GlassPanel></>}
    {at === 'hear' && <GlassPlaylist tracks={KINDS.slice(0, 3).map((k, i) => ({ id: k.id, title: k.name, artist: `${k.depth} m`, src: files[i] ?? '', cover: <span className="block size-full" style={{ background: k.colour }} /> }))} title="Songs of the sea" defaultRepeat="all" speeds={[1, 2]} trackActions={(t) => [{ label: 'See it', onSelect: () => { look(t.id); setAt('sea') } }]} onValueChange={(v) => log('song ' + v)} className="mx-auto w-full max-w-md" />}
    {at === 'join' && (paid ? <div className="flex flex-col items-center gap-5"><GlassReceipt title="Harbour Aquarium" details={[{ label: 'For', value: paid.name }, { label: 'Code', value: paid.code || 'None', copy: true }]} items={[...paid.days.map((d: string) => ({ id: d, title: d, price: 12, quantity: paid.n })), { id: 'badge', title: 'Badge', description: paid.badge, price: 0 }]} adjustments={paid.code ? [{ label: 'Voucher', amount: -5 }] : undefined} payments={[{ label: 'Card', amount: paid.days.length * 12 * paid.n - (paid.code ? 5 : 0) }]} code="https://aquarium.example/t/88">See you there.</GlassReceipt><div className="flex gap-3"><GlassSoftButton onClick={() => setPaid(null)}>Change it</GlassSoftButton><GlassSoftButton onClick={() => { setPaid(null); setName(''); setCode(''); setDays(['Friday']); setTries((t) => t + 1) }}>New visitor</GlassSoftButton></div></div>
      : <GlassForm key={tries} className="mx-auto max-w-2xl space-y-4" onSubmit={async (v: any) => { log(JSON.stringify(v)); await wait(500); if (sent++ === 0) return { code: 'This voucher was used.' } as any; setPaid({ name, code, days, badge, n: v.n ?? 1 }) }}>
        <div className="grid gap-4 sm:grid-cols-3"><GlassField name="who"><GlassFieldLabel>Name on the badge</GlassFieldLabel><GlassInput inputMode="none" required maxLength={12} value={name} onChange={(e: any) => setName(e.target.value)} className="w-full" /><GlassFieldError /></GlassField><GlassField name="code"><GlassFieldLabel>Voucher</GlassFieldLabel><GlassMaskedInput inputMode="none" mask="SEA-@@##" uppercase value={code} onValueChange={setCode} className="w-full" /><GlassFieldError /></GlassField><GlassField name="n"><GlassFieldLabel>People</GlassFieldLabel><GlassNumberInput inputMode="none" min={1} max={20} defaultValue={2} className="w-full" /></GlassField></div>
        <GlassField name="days"><GlassFieldLabel>Evenings</GlassFieldLabel><GlassTransferList options={DAYS} value={days} onValueChange={setDays} filterable required size="sm" className="h-96 sm:h-60" /><GlassFieldError match="valueMissing">One evening at least.</GlassFieldError></GlassField>
        <GlassField name="badge"><GlassFieldLabel>Your badge</GlassFieldLabel><GlassIconPanel icons={BADGES} value={badge} onValueChange={(b) => { log('badge ' + b); setBadge(b) }} className="w-full" /></GlassField>
        <GlassField name="wish"><GlassFieldLabel>A wish</GlassFieldLabel><GlassTextarea inputMode="none" rows={2} className="w-full" /></GlassField>
        <GlassFormMessage /><GlassFormSubmit className="w-full">Buy</GlassFormSubmit><GlassVirtualKeyboard listen className="w-full" extra={['-']} labels={{ enter: 'done' }} /></GlassForm>)}
  </main>
    <GlassTabBar className="fixed inset-x-0 bottom-4 z-20 mx-auto w-fit" aria-label="Aquarium" value={at} onValueChange={(v: any) => { log('at ' + v); setAt(v) }} items={[{ value: 'sea', label: 'Sea', icon: <Icon d="M2 14c4-6 6 6 10 0s6 6 10 0" /> }, { value: 'hear', label: 'Hear', icon: <Icon d="M4 13a8 8 0 0 1 16 0v6h-4v-6M4 13v6h4v-6" /> }, { value: 'join', label: 'Evenings', icon: <Icon d="M19 14A8 8 0 0 1 10 5a8 8 0 1 0 9 9z" /> }] as any} />
    <GlassDialog open={mail} onOpenChange={setMail}><GlassDialogContent><GlassDialogTitle>Send {kind?.name} by mail</GlassDialogTitle><GlassForm className="space-y-4" onSubmit={async (v: any) => { log(JSON.stringify(v)); await wait(300); setMail(false); toast.success('On its way') }}><GlassField name="email"><GlassFieldLabel>Your address</GlassFieldLabel><GlassInput ref={email} type="email" required inputMode="none" className="w-full" /><GlassFieldError /></GlassField><GlassVirtualKeyboard target={email} size="sm" extra={['@', '.com']} className="w-full" /><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassFormSubmit>Send</GlassFormSubmit></GlassDialogFooter></GlassForm></GlassDialogContent></GlassDialog>
    <GlassToaster /></div>
}
