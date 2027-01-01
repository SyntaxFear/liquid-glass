// A pharmacy's counter: who is behind it, what comes in by its code, what is picked up, and what was done.
import { useEffect, useRef, useState } from 'react'
import { GlassTabBar, GlassTabBarPanel } from '@/components/liquid-glass/glass-tab-bar'
import { GlassBarcodeScanner, type GlassBarcodeDetector } from '@/components/liquid-glass/glass-barcode-scanner'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { maskText } from '@/components/liquid-glass/glass-mask'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassActivityFeed, type GlassActivityEntry } from '@/components/liquid-glass/glass-activity-feed'
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { GlassShareSheet, GlassShareSheetActions, GlassShareSheetContent, GlassShareSheetCopy, GlassShareSheetRow, GlassShareSheetTarget, GlassShareSheetTrigger } from '@/components/liquid-glass/glass-share-sheet'
import { GlassMap } from '@/components/liquid-glass/glass-map'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const say = (s: string) => ((window as any).said ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
const I = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
const GOODS: Record<string, string> = { '4006381333931': 'Cough syrup', '5901234123457': 'Plasters', '9780201379624': 'Eye drops' }
const MASK = ['#############']
/** A drawn picture for the camera: a box whose code changes. */
function useBox(on: boolean) {
  const [stream, setStream] = useState<MediaStream>(), code = useRef<string | null>(null)
  useEffect(() => { if (!on) return; const c = Object.assign(document.createElement('canvas'), { width: 960, height: 720 }), x = c.getContext('2d')!; let n = 0; const draw = () => { const s = Math.floor(n++ / 22), i = s % 4; code.current = i < 3 ? Object.keys(GOODS)[i] : null; x.fillStyle = '#556'; x.fillRect(0, 0, 960, 720); if (code.current) { x.fillStyle = ['#c8553d', '#6a8d3b', '#3d7ea6'][i]; x.fillRect(260, 160, 440, 400); x.fillStyle = '#fff'; x.fillRect(330, 300, 300, 130); x.fillStyle = '#111'; for (let k = 0; k < 40; k++) if (k % 3) x.fillRect(340 + k * 7, 310, 4, 110) } }; draw(); const t = setInterval(draw, 100); const m = c.captureStream(); setStream(m); return () => { clearInterval(t); m.getTracks().forEach((t) => t.stop()); setStream(undefined) } }, [on])
  const detector: GlassBarcodeDetector = { detect: async () => (code.current ? [{ rawValue: code.current, format: 'ean_13', boundingBox: { x: 330, y: 300, width: 300, height: 130 } }] : []) }
  return { stream, detector }
}
type Stock = { code: string; n: number; until: string | null }
export function App() {
  const [who, setWho] = useState<string | null>(null), [err, setErr] = useState<string | null>(null), [tab, setTab] = useState<'in' | 'out' | 'log' | 'else'>('in')
  const [cam, setCam] = useState(false), { stream, detector } = useBox(cam), [code, setCode] = useState(''), [many, setMany] = useState(false), [until, setUntil] = useState<string | null>(null), [stock, setStock] = useState<Stock[]>([])
  const [slip, setSlip] = useState<'valid' | 'used' | 'expired'>('valid'), [filter, setFilter] = useState<'all' | 'mine'>('all'), [older, setOlder] = useState(false), [sel, setSel] = useState<string | null>(null), [one, setOne] = useState<Stock | null>(null)
  const [log, setLog] = useState<GlassActivityEntry[]>(() => Array.from({ length: 5 }, (_, i) => ({ id: 'a' + i, people: [{ name: ['Mara Klein', 'Yusuf Demir', 'Lea Roth'][i % 3] }], action: 'handed out a parcel', time: Date.now() - (i + 1) * 47 * 6e4, group: i < 3 ? 'p' : undefined, body: i === 3 ? 'She asks for the leaflet in French.' : undefined })))
  useEffect(() => { const t = setInterval(() => setLog((l) => [{ id: 'z' + l.length, people: [{ name: 'Lea Roth' }], action: 'took a call', time: Date.now() }, ...l]), 7000); return () => clearInterval(t) }, [])
  const add = (s: Stock) => { setStock((l) => [s, ...l.filter((x) => x.code !== s.code || x.until !== s.until)]); setLog((l) => [{ id: 'm' + l.length, people: [{ name: 'Mara Klein' }], action: `booked in ${s.n} ${GOODS[s.code]}`, time: Date.now() }, ...l]) }
  if (!who) return <main className="grid min-h-dvh place-items-center p-4 text-neutral-900 dark:text-white"><GlassPanel className="w-full max-w-sm p-6"><h1 className="mb-5 text-center text-[22px] font-semibold">Who is at the counter?</h1><GlassSignInButtons layout="stack" size="md" last="key" error={err} onSignIn={async (w) => { await wait(700); if (w === 'phone') return setErr('This phone is not known. Ask Mara.'); setErr(null); setWho('Mara Klein') }}><GlassSignInButton value="key" icon={<I d="M8 15a4 4 0 1 1 3-6l9 0v4h-3v3h-3v-3" />}>Key card</GlassSignInButton><GlassSignInButton value="phone" icon={<I d="M8 3h8v18H8z" />}>Phone</GlassSignInButton></GlassSignInButtons></GlassPanel></main>
  return (
    <div className="min-h-dvh pb-28 text-neutral-900 dark:text-white">
      <GlassTabBar aria-label="Counter" value={tab} onValueChange={setTab} className="fixed bottom-4 left-1/2 z-10 -translate-x-1/2" items={[{ value: 'in', label: 'In', icon: <I d="M12 4v12m-5-5 5 5 5-5M5 20h14" /> }, { value: 'out', label: 'Out', icon: <I d="M4 7h16v4a2 2 0 0 0 0 3v4H4v-4a2 2 0 0 0 0-3z" /> }, { value: 'log', label: 'Log', icon: <I d="M5 6h14M5 12h14M5 18h9" /> }, { value: 'else', label: 'Else', icon: <I d="M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11" /> }]}>
        <GlassTabBarPanel value="in"><main className="mx-auto flex max-w-3xl flex-col gap-5 p-4"><h1 className="text-2xl font-semibold">Goods in</h1><div className="grid gap-5 md:grid-cols-2">
          <div className="flex flex-col gap-3"><GlassBarcodeScanner active={cam} onActiveChange={(a) => { say('cam ' + a); setCam(a) }} stream={stream} detector={detector} continuous={many} manual={false} onScan={({ value }) => { say('scan ' + value); setCode(value); if (many) add({ code: value, n: 1, until: null }) }} /><Switch label="One after the other" checked={many} onChange={setMany} /></div>
          <GlassForm onSubmit={async (v: any) => { say(JSON.stringify(v)); await wait(600); if (!GOODS[v.code]) return { code: 'Nothing here has this code.' }; add({ code: v.code, n: +v.n, until: v.until }); setCode(''); setUntil(null) }}>
            <GlassField name="code"><GlassFieldLabel>Code</GlassFieldLabel><GlassMaskedInput required mask={MASK} value={code} onValueChange={setCode} className="w-full" /><GlassFieldHint>{GOODS[code] ?? 'Scan it or type it.'}</GlassFieldHint><GlassFieldError match="valueMissing">Scan something first.</GlassFieldError></GlassField>
            <GlassField name="until"><GlassFieldLabel>Good until</GlassFieldLabel><GlassMonthPicker required today="2027-01-01" min="2027-02" value={until} onValueChange={setUntil} className="w-full" /><GlassFieldError match="valueMissing">It is on the box.</GlassFieldError></GlassField>
            <GlassField name="n"><GlassFieldLabel>How many</GlassFieldLabel><GlassNumberInput defaultValue={1} min={1} max={99} /></GlassField>
            <div className="flex items-center gap-3"><GlassFormMessage sent="Booked in." className="ps-4" /><GlassFormSubmit successLabel="Booked" pendingLabel="Booking" className="ms-auto">Book in</GlassFormSubmit></div></GlassForm></div>
          {stock.length > 0 && <GlassItemGroup aria-label="Booked in">{stock.map((s) => <GlassItem key={s.code + s.until} title={GOODS[s.code] ?? s.code} description={`${maskText('# ###### ######', s.code)}${s.until ? `, until ${s.until}` : ''}`} meta={`${s.n}`} onClick={() => setOne(s)} />)}</GlassItemGroup>}</main></GlassTabBarPanel>
        <GlassTabBarPanel value="out"><main className="mx-auto flex max-w-lg flex-col gap-5 p-4"><div className="flex items-center gap-3"><h1 className="flex-1 text-2xl font-semibold">To be picked up</h1><GlassSelect label="Slip" value={slip} onValueChange={(v) => setSlip(v as any)} options={[{ value: 'valid', label: 'Waiting' }, { value: 'used', label: 'Handed out' }, { value: 'expired', label: 'Too late' }]} /></div>
          <GlassTicket title="Parcel for Mrs Oliveira da Silva" description="Ready from 14:00" details={[{ label: 'Shelf', value: 'C 4' }, { label: 'Things', value: '3' }, { label: 'To pay', value: '€12.40' }]} code="https://ph.example/p/881" number="PH-0881" status={slip} labels={{ used: 'Handed out', expired: 'Sent back' }}><GlassShareSheet><GlassShareSheetTrigger asChild><GlassSoftButton>Tell her</GlassSoftButton></GlassShareSheetTrigger><GlassShareSheetContent title="Your parcel is ready" url="https://ph.example/p/881" text="Shelf C 4"><GlassShareSheetRow label="Ways"><GlassShareSheetTarget label="Message" icon={<I d="M4 5h16v11H9l-5 4z" />} color="#168529" onSelect={async () => { await wait(500); setSlip('valid'); toast('She knows') }} /><GlassShareSheetTarget label="Mail" icon={<I d="M4 6h16v12H4z" />} color="#1e6ef4" disabled /><GlassShareSheetTarget label="Call" icon={<I d="M6 4h4l2 5-3 2a10 10 0 0 0 4 4l2-3 5 2v4C12 20 4 12 6 4" />} color="#976a13" href="tel:+495551234" /></GlassShareSheetRow><GlassShareSheetActions><GlassShareSheetCopy value="PH-0881" label="Copy the number" /></GlassShareSheetActions></GlassShareSheetContent></GlassShareSheet></GlassTicket></main></GlassTabBarPanel>
        <GlassTabBarPanel value="log"><main className="mx-auto flex max-w-lg flex-col gap-5 p-4"><div className="flex items-center gap-3"><h1 className="flex-1 text-2xl font-semibold">Log</h1><GlassTabs size="sm" aria-label="Whose" value={filter} onValueChange={setFilter} options={[{ value: 'all', label: 'All' }, { value: 'mine', label: 'Mine' }]} /></div>
          <GlassActivityFeed key={filter} aria-label="Log" size="sm" hold groupByDay={false} items={log.filter((l) => filter === 'all' || l.people[0].name === 'Mara Klein')} onLoadMore={older ? undefined : async () => { await wait(700); setLog((l) => [...l, ...Array.from({ length: 4 }, (_, i) => ({ id: 'o' + i, people: [{ name: 'Yusuf Demir' }], action: `opened box ${i}`, time: Date.now() - (i + 30) * 36e5 }))]); setOlder(true) }} /></main></GlassTabBarPanel>
        <GlassTabBarPanel value="else"><main className="mx-auto flex max-w-2xl flex-col gap-5 p-4"><div className="flex items-center gap-4"><h1 className="flex-1 text-2xl font-semibold">Open elsewhere</h1><GlassAnalogClock size="md" label="Berlin" timeZone="Europe/Berlin" /></div>
          <GlassMap aria-label="Other pharmacies" places={[{ id: 'n', label: 'North', lat: 52.55, lng: 13.38, detail: 'Until 22:00' }, { id: 's', label: 'South', lat: 52.47, lng: 13.42, detail: 'All night', color: '#168529' }, { id: 'e', label: 'East', lat: 52.51, lng: 13.5, detail: 'Until 20:00' }]} shapes={[{ kind: 'line', label: 'The river', color: '#4487a5', width: 6, points: [[52.53, 13.3], [52.52, 13.38], [52.49, 13.45], [52.45, 13.55]] }]} selected={sel} onSelectedChange={(s) => { say('map ' + s); setSel(s) }} className="h-80" />
          <div className="flex gap-2">{['n', 's', 'e'].map((k) => <GlassButton key={k} size="sm" onClick={() => setSel(k)}>{{ n: 'North', s: 'South', e: 'East' }[k]}</GlassButton>)}</div></main></GlassTabBarPanel>
      </GlassTabBar>
      <GlassSheet open={!!one} onOpenChange={(o) => { if (!o) setOne(null) }}><GlassSheetContent><GlassSheetTitle>{one ? GOODS[one.code] : ''}</GlassSheetTitle><GlassSheetBody><div className="flex flex-col gap-4 pb-4"><GlassField><GlassFieldLabel>Good until</GlassFieldLabel><GlassMonthPicker today="2027-01-01" min="2027-02" value={one?.until ?? null} onValueChange={(m) => { say('until ' + m); setStock((l) => l.map((x) => (x === one ? { ...x, until: m } : x))); setOne((o) => o && { ...o, until: m }) }} className="w-full" /></GlassField><GlassField><GlassFieldLabel>Batch</GlassFieldLabel><GlassMaskedInput mask="LOT-@@-###" uppercase literals onValueChange={(v, d) => say(`lot ${v} ${d.complete}`)} className="w-full" /></GlassField></div></GlassSheetBody></GlassSheetContent></GlassSheet>
      <GlassToaster />
    </div>
  )
}
